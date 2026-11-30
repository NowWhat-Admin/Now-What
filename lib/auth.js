import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

// Returns { supabase, user, profile } for the signed-in person,
// or sends them to the sign-in page if they aren't signed in.
export async function requireMember() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect('/signin');

  const { data: profile } = await supabase
    .from('profiles')
    .select('id, email, full_name, role, is_active, questionnaire_submitted_at')
    .eq('id', user.id)
    .single();

  if (!profile || !profile.is_active) {
    await supabase.auth.signOut();
    redirect('/signin');
  }

  return { supabase, user, profile };
}

// Same as requireMember, but only lets admins through.
export async function requireAdmin() {
  const result = await requireMember();
  if (result.profile.role !== 'admin') redirect('/dashboard');
  return result;
}
