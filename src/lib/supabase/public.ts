import { createClient } from "@supabase/supabase-js";

/**
 * Cookieless, anonymous Supabase client for public catalogue reads.
 *
 * It never touches cookies(), so routes that use it can be statically
 * rendered and revalidated (ISR). Access is the anonymous role, so RLS
 * still limits reads to published rows. Never use it for user-specific
 * data: use the cookie-based client in ./server for that.
 */
export function createPublicClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
    },
  );
}
