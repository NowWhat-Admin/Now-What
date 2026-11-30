import { createClient } from '@supabase/supabase-js';

// SERVER ONLY. Uses the secret service-role key, which bypasses row-level security.
// Only import this from server actions or route handlers, never from a client component,
// and always check the caller is an admin first.
export function createAdminClient() {
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY) {
    throw new Error('SUPABASE_SERVICE_ROLE_KEY is not set.');
  }
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY,
    { auth: { autoRefreshToken: false, persistSession: false } }
  );
}
