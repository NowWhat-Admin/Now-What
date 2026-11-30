# Now What?

The Now What? website: public pages, invitation-only passwordless sign-in, and a members
area with an admin view. Built with Next.js, hosted on Vercel, with Supabase for the
database, sign-in and file storage.

## What's in this first version (phase 1–3)

- Public home page and privacy page in the Now What? branding
- Sign in with a one-time email link or code (no passwords, invitation only)
- Member dashboard (placeholders for tasks and the questionnaire, which come next)
- Admin area: see everyone and send invitations
- The full database (profiles, questionnaire, task lists, progress, notes, activity log),
  with row-level security so members only ever see their own data

## One-time setup

### 1. Supabase: create the database

1. Open your Supabase project → **SQL Editor** → **New query**.
2. Paste the whole of [`supabase/schema.sql`](supabase/schema.sql) and click **Run**.
   You should see "Success. No rows returned".

### 2. Supabase: sign-in settings

1. **Authentication → Sign In / Providers**: make sure **Email** is enabled, and turn
   **Allow new users to sign up** OFF (invitation only).
2. **Authentication → Emails → Templates**: paste in the two templates from
   [`supabase/email-templates.md`](supabase/email-templates.md).
3. **Authentication → URL Configuration** (after step 3 gives you a web address):
   - **Site URL**: your Vercel address, e.g. `https://now-what.vercel.app`
   - **Redirect URLs**: add `https://now-what.vercel.app/**`

### 3. Vercel: put the site online

1. In Vercel, **Add New → Project**, and import the `Now-What` GitHub repository.
2. Before clicking Deploy, open **Environment Variables** and add the three settings listed
   in [`.env.example`](.env.example). Copy the values from Supabase → **Project Settings → API**.
   The service-role / secret key must only ever go here, never in code or chat.
3. Click **Deploy**. Vercel gives you a temporary address like `now-what.vercel.app`.
4. Go back and finish step 2.3 with that address.

### 4. Make yourself the first admin

1. Supabase → **Authentication → Users → Add user → Send invitation**, using your own email.
2. Accept the invitation from your inbox. You'll land on the dashboard as a member.
3. Supabase → **SQL Editor**, run (with your email):
   ```sql
   update public.profiles set role = 'admin' where email = 'you@example.com';
   ```
4. Refresh the site: you'll see the **Admin** link. From now on, invite people from the
   admin page.

## Good to know

- Supabase's built-in email sender is limited to a few emails an hour and is for testing
  only. Before real users join, we'll connect Resend so emails come from `now-what.co.uk`.
- Every change pushed to GitHub redeploys the site automatically.
