// Sends a push notification to every phone that turned notifications on,
// except the phone that made the change. Only a signed-in family login may call it:
// the caller's access token is checked with Supabase Auth before anything is sent.
// Deployed with verify_jwt off because the check happens here.
// Secrets: VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY (set once in Supabase).
import webpush from 'npm:web-push@3.6.7';
import { createClient } from 'npm:@supabase/supabase-js@2';

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status, headers: { ...cors, 'Content-Type': 'application/json' } });

webpush.setVapidDetails('mailto:shopping-list@example.invalid', Deno.env.get('VAPID_PUBLIC_KEY')!, Deno.env.get('VAPID_PRIVATE_KEY')!);

Deno.serve(async req => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (req.method !== 'POST') return json({ error: 'POST only' }, 405);
  const auth = req.headers.get('Authorization') ?? '';
  const sb = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } });
  const token = auth.replace(/^Bearer /, '');
  const { data: { user } } = token ? await sb.auth.getUser(token) : { data: { user: null } };
  if (!user) return json({ error: 'sign in first' }, 401);

  const { title, body, device, tag } = await req.json().catch(() => ({}));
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
