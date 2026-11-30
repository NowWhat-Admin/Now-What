'use server';

import { headers } from 'next/headers';
import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';

// Sends an invitation email. Only admins may call this.
export async function inviteMember(prevState, formData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: 'You are not signed in.' };

  const { data: me } = await supabase.from('profiles').select('role, is_active').eq('id', user.id).single();
  if (!me || me.role !== 'admin' || !me.is_active) {
    return { error: 'Only admins can invite members.' };
  }

  const fullName = String(formData.get('full_name') || '').trim();
  const email = String(formData.get('email') || '').trim().toLowerCase();
  const role = formData.get('role') === 'admin' ? 'admin' : 'member';

  if (!fullName || !email) return { error: 'Please enter a name and an email address.' };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: 'That email address doesn’t look right.' };

  const h = await headers();
  const host = h.get('x-forwarded-host') || h.get('host');
  const proto = h.get('x-forwarded-proto') || 'https';
  const origin = `${proto}://${host}`;

  let admin;
  try {
    admin = createAdminClient();
  } catch {
    return { error: 'Invitations aren’t set up yet: the SUPABASE_SERVICE_ROLE_KEY setting is missing in Vercel.' };
  }

  const { data, error } = await admin.auth.admin.inviteUserByEmail(email, {
    data: { full_name: fullName },
    redirectTo: `${origin}/auth/confirm`,
  });

  if (error) {
    if (/already been registered|already registered|exists/i.test(error.message)) {
      return { error: `${email} already has an account.` };
    }
    return { error: `Couldn’t send the invitation: ${error.message}` };
  }

  if (role === 'admin' && data?.user?.id) {
    await admin.from('profiles').update({ role: 'admin' }).eq('id', data.user.id);
  }

  await admin.from('activity_log').insert({
    actor_id: user.id,
    user_id: data?.user?.id ?? null,
    action: 'invited',
    details: { email, role },
  });

  revalidatePath('/admin');
  return { ok: `Invitation sent to ${email}.` };
}
