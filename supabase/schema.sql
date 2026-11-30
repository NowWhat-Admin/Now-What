-- Now What? database setup
-- Run this ONCE in Supabase → SQL Editor → New query → paste → Run.
-- Row-level security (RLS) is switched on for every table: members can only
-- see their own rows, admins can see everything.

-- ---------------------------------------------------------------------------
-- Profiles: one row per person, created automatically when they're invited.
-- ---------------------------------------------------------------------------
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  full_name text,
  mobile text,
  role text not null default 'member' check (role in ('member', 'admin')),
  is_active boolean not null default true,
  questionnaire_submitted_at timestamptz,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

-- Is the signed-in person an admin? (security definer so it can read profiles
-- without tripping over the profiles table's own policies.)
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin' and is_active
  );
$$;

create policy "Members read their own profile"
  on public.profiles for select
  using (id = auth.uid());

create policy "Admins read all profiles"
  on public.profiles for select
  using (public.is_admin());

create policy "Admins update profiles"
  on public.profiles for update
  using (public.is_admin())
  with check (public.is_admin());

-- Create a profile whenever a new user is invited.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, new.raw_user_meta_data ->> 'full_name');
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------------
-- Welcome questionnaire: answers saved as a draft until submitted.
-- ---------------------------------------------------------------------------
create table public.questionnaire_responses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.profiles (id) on delete cascade,
  answers jsonb not null default '{}'::jsonb,
  status text not null default 'draft' check (status in ('draft', 'submitted')),
  submitted_at timestamptz,
  updated_at timestamptz not null default now()
);

alter table public.questionnaire_responses enable row level security;

create policy "Members read their own answers"
  on public.questionnaire_responses for select
  using (user_id = auth.uid());

create policy "Members create their own answers"
  on public.questionnaire_responses for insert
  with check (user_id = auth.uid());

create policy "Members update their own answers"
  on public.questionnaire_responses for update
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

create policy "Admins read all answers"
  on public.questionnaire_responses for select
  using (public.is_admin());

-- Every save is kept, so admins can see what changed and when.
create table public.questionnaire_history (
  id bigint generated always as identity primary key,
  response_id uuid not null references public.questionnaire_responses (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  answers jsonb not null,
  status text not null,
  saved_at timestamptz not null default now()
);

alter table public.questionnaire_history enable row level security;

create policy "Admins read questionnaire history"
  on public.questionnaire_history for select
  using (public.is_admin());

create or replace function public.log_questionnaire_change()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.questionnaire_history (response_id, user_id, answers, status)
  values (new.id, new.user_id, new.answers, new.status);
  return new;
end;
$$;

create trigger on_questionnaire_saved
  after insert or update on public.questionnaire_responses
  for each row execute function public.log_questionnaire_change();

-- ---------------------------------------------------------------------------
-- Task list templates (the small number of static lists admins assign).
-- ---------------------------------------------------------------------------
create table public.task_lists (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  created_at timestamptz not null default now()
);

create table public.task_sections (
  id uuid primary key default gen_random_uuid(),
  task_list_id uuid not null references public.task_lists (id) on delete cascade,
  name text not null,
  position int not null default 0
);

create table public.tasks (
  id uuid primary key default gen_random_uuid(),
  section_id uuid not null references public.task_sections (id) on delete cascade,
  title text not null,
  completion_type text not null default 'tick' check (completion_type in ('tick', 'text')),
  due_offset_days int,                -- days after the list is assigned
  notify_on_completion boolean not null default false,
  notify_emails text[] not null default '{}',
  position int not null default 0
);

alter table public.task_lists enable row level security;
alter table public.task_sections enable row level security;
alter table public.tasks enable row level security;

create policy "Signed-in people read task lists" on public.task_lists
  for select to authenticated using (true);
create policy "Admins manage task lists" on public.task_lists
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Signed-in people read sections" on public.task_sections
  for select to authenticated using (true);
create policy "Admins manage sections" on public.task_sections
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Signed-in people read tasks" on public.tasks
  for select to authenticated using (true);
create policy "Admins manage tasks" on public.tasks
  for all using (public.is_admin()) with check (public.is_admin());

-- ---------------------------------------------------------------------------
-- A member's own copy of an assigned list, and their progress on each task.
-- ---------------------------------------------------------------------------
create table public.assignments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  task_list_id uuid not null references public.task_lists (id) on delete restrict,
  assigned_by uuid references public.profiles (id),
  assigned_at timestamptz not null default now(),
  unique (user_id, task_list_id)
);

create table public.user_tasks (
  id uuid primary key default gen_random_uuid(),
  assignment_id uuid not null references public.assignments (id) on delete cascade,
  task_id uuid not null references public.tasks (id) on delete restrict,
  user_id uuid not null references public.profiles (id) on delete cascade,
  due_date date,
  status text not null default 'not_started'
    check (status in ('not_started', 'in_progress', 'complete')),
  update_text text,
  completed_at timestamptz,
  completed_by uuid references public.profiles (id),
  unique (assignment_id, task_id)
);

create table public.task_notes (
  id uuid primary key default gen_random_uuid(),
  user_task_id uuid not null references public.user_tasks (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  author_id uuid not null references public.profiles (id),
  body text not null,
  created_at timestamptz not null default now()
);

alter table public.assignments enable row level security;
alter table public.user_tasks enable row level security;
alter table public.task_notes enable row level security;

create policy "Members read their own assignments" on public.assignments
  for select using (user_id = auth.uid());
create policy "Admins manage assignments" on public.assignments
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Members read their own tasks" on public.user_tasks
  for select using (user_id = auth.uid());
create policy "Members update their own tasks" on public.user_tasks
  for update using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "Admins manage all tasks" on public.user_tasks
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Members read notes on their tasks" on public.task_notes
  for select using (user_id = auth.uid());
create policy "Members add notes to their tasks" on public.task_notes
  for insert with check (user_id = auth.uid() and author_id = auth.uid());
create policy "Admins manage all notes" on public.task_notes
  for all using (public.is_admin()) with check (public.is_admin());

-- ---------------------------------------------------------------------------
-- Activity log: who did what, for audit. Written by the server.
-- ---------------------------------------------------------------------------
create table public.activity_log (
  id bigint generated always as identity primary key,
  actor_id uuid references public.profiles (id),
  user_id uuid references public.profiles (id) on delete cascade,
  action text not null,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.activity_log enable row level security;

create policy "Admins read the activity log" on public.activity_log
  for select using (public.is_admin());
