import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  "https://tckozosvkpihnoppzgua.supabase.co";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

let cachedClient: SupabaseClient | null = null;

/**
 * Returns true when a public Supabase anon key is configured in the environment.
 * Secret / service-role keys are never used or exposed here.
 */
export function isSupabaseConfigured(): boolean {
  return Boolean(
    supabaseUrl &&
      supabaseAnonKey &&
      supabaseAnonKey.trim().length > 0 &&
      !supabaseAnonKey.includes("your-anon-key")
  );
}

/**
 * Returns a reusable Supabase browser/server-safe client using only public credentials.
 * Returns null if NEXT_PUBLIC_SUPABASE_ANON_KEY is not configured.
 */
export function getSupabaseClient(): SupabaseClient | null {
  if (!isSupabaseConfigured()) {
    return null;
  }

  if (!cachedClient) {
    cachedClient = createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });
  }

  return cachedClient;
}
