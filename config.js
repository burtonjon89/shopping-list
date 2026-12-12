// Your Supabase project's URL and publishable key (Supabase dashboard -> Connect,
// or Settings -> API Keys). Neither is a secret: only signed-in accounts can read
// or change the list, because of the table's row level security policies.
// While this is null, the list is saved on each phone only.
export const supabaseConfig = { url: 'https://mjkezdkerunupkzxwycq.supabase.co', key: 'sb_publishable_VmHC9OX33YEa8C7IwQ4tMA_FmBuMee3' };
// Shares the Baby Tracker's Supabase project and family login; the list lives in its own shop_docs table.
// For local tests, set it to null.
// Public half of the push notification key pair (the private half is a Supabase function secret).
export const vapidPublicKey = 'BHIKWPMioYEtQitdsVXOVScccuOjTjJAlgzvsyxJ_wKuoZCIyt2mrX6bMcq-jjmTtYlkhHUqVD43wkQZgr2W6qo';
