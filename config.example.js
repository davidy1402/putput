// Template. Copy to config.js and fill in YOUR OWN Supabase project.
// The anon key is public by design (data is protected by Row Level Security, see supabase/setup.sql).
window.PUTPUT_CONFIG = {
  supabaseUrl: '',      // https://<project-ref>.supabase.co
  supabaseAnonKey: '',  // Supabase -> Project Settings -> API -> anon public key
  pushRelayUrl: '',     // optional: your Cloudflare Worker URL for lock-screen reminders
  vapidPublicKey: ''    // optional: public key from `npx web-push generate-vapid-keys`
};
