const SUPABASE_URL = "https://hizwtzwgmxkfpkynbnhg.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_rV7x94OYMd5mR25E94Oh2w_qw7zDWtJ";

if (!window.supabase || typeof window.supabase.createClient !== "function") {
  console.error("Supabase SDK load nahi hua.");
}

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY,
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  }
);
