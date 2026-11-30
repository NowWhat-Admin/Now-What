import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

// The sign-in and invitation emails link here. We check the one-time token,
// start the session, and send the person on to their dashboard.
export async function GET(request) {
  const { searchParams, origin } = new URL(request.url);
  const tokenHash = searchParams.get('token_hash');
  const type = searchParams.get('type');
  const code = searchParams.get('code');

  const supabase = await createClient();
  let error = null;

  if (tokenHash && type) {
    ({ error } = await supabase.auth.verifyOtp({ type, token_hash: tokenHash }));
  } else if (code) {
    ({ error } = await supabase.auth.exchangeCodeForSession(code));
  } else {
    error = new Error('Missing token');
  }

  if (error) {
    return NextResponse.redirect(`${origin}/signin?error=link`);
  }
  return NextResponse.redirect(`${origin}/dashboard`);
}
