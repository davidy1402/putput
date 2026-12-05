// Deployment settings. The anon key is public by design: data is protected by Row Level Security
// (see supabase/setup.sql), not by hiding this key. Forking? Replace these with YOUR OWN Supabase project.
window.PUTPUT_CONFIG = {
  supabaseUrl: 'https://fdfpyryqncdtkawbcrxw.supabase.co',
  supabaseAnonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZkZnB5cnlxbmNkdGthd2Jjcnh3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODUzMDk0NTksImV4cCI6MjEwMDg4NTQ1OX0.qIbcBJ0r51jW9A4VmzMx2i6qAdQssf44T1bJsL36yxI',
  pushRelayUrl: '',     // optional: your Cloudflare Worker URL for lock-screen reminders
  vapidPublicKey: ''    // optional: public key from `npx web-push generate-vapid-keys`
};
