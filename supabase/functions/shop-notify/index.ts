// Sends a push notification to every phone that turned notifications on,
// except the phone that made the change. Only a signed-in family login may call it:
// the caller's access token is checked with Supabase Auth before anything is sent.
// Deployed with verify_jwt off because the check happens here.
// Keys: the function makes its own VAPID key pair the first time and keeps it in the
// push_keys table (row level security on, no grants, so only the service role reads it).
// The app asks for the public half with { action: 'key' } before a phone subscribes.
import webpush from 'npm:web-push@3.6.7';
import { createClient } from 'npm:@supabase/supabase-js@2';

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status, headers: { ...cors, 'Content-Type': 'application/json' } });

let publicKey = '';
async function setKeys(sb: ReturnType<typeof createClient>) {
  if (publicKey) return;
  const read = () => sb.from('push_keys').select('public_key,private_key').eq('id', 1).maybeSingle();
  let { data } = await read();
  if (!data) {
    const k = webpush.generateVAPIDKeys();
    await sb.from('push_keys').upsert({ id: 1, public_key: k.publicKey, private_key: k.privateKey }, { onConflict: 'id', ignoreDuplicates: true });
    ({ data } = await read());   // another call may have won the race: use whatever is stored
  }
  if (!data) throw new Error('VAPID keys missing');
  webpush.setVapidDetails('mailto:shopping-list@example.invalid', data.public_key, data.private_key);
  publicKey = data.public_key;
}

Deno.serve(async req => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (req.method !== 'POST') return json({ error: 'POST only' }, 405);
  const auth = req.headers.get('Authorization') ?? '';
  const sb = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } });
  const token = auth.replace(/^Bearer /, '');
  const { data: { user } } = token ? await sb.auth.getUser(token) : { data: { user: null } };
  if (!user) return json({ error: 'sign in first' }, 401);

  try { await setKeys(sb); } catch (e) { return json({ error: String(e) }, 500); }
  const { title, body, device, tag, action } = await req.json().catch(() => ({}));
  if (action === 'key') return json({ key: publicKey });
  if (!title) return json({ error: 'title needed' }, 400);
  const { data: subs, error } = await sb.from('push_subs').select('endpoint,sub,device');
  if (error) return json({ error: error.message }, 500);

  const payload = JSON.stringify({ title: String(title).slice(0, 80), body: String(body ?? '').slice(0, 240), tag: tag || 'shop' });
  let sent = 0;
  await Promise.all((subs ?? []).filter(s => s.device !== device).map(async s => {
    try { await webpush.sendNotification(s.sub, payload, { TTL: 6 * 3600, urgency: 'normal' }); sent++; }
    catch (e) {
      const code = (e as { statusCode?: number }).statusCode;
      if (code === 404 || code === 410) await sb.from('push_subs').delete().eq('endpoint', s.endpoint);   // phone unsubscribed
    }
  }));
  return json({ sent });
});
