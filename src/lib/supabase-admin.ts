import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/** Cliente con la clave secreta. Solo para código de servidor. */
export function supabaseAdmin(): SupabaseClient | null {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}
