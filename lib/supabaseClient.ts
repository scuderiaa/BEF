import { createClient } from '@supabase/supabase-js';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL as string;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY as string;

if (!url || !anonKey) {
  // In dev, we still export a client — runtime will fail if env is missing.
  // Keep this file simple; errors are handled when requests run in browser.
}

export const supabase = createClient(url, anonKey);
