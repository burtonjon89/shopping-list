// "App updated" notifications for the family apps: Game Room, Baby Tracker and Shopping Buddy.
// Deployed with verify_jwt off: nothing here reads family data, and a release can only announce
// a version that is really live on GitHub Pages, once.
//
//   { action: 'key' }                         -> { key }   the public VAPID key (the same pair shop-notify uses)
//   { action: 'subscribe', app, sub }         -> { ok }    keep this device's push subscription for that app
//   { action: 'unsubscribe', endpoint }       -> { ok }
//   { action: 'release', app }                -> { sent }  read the app's live version.json; if its v is newer
//                                                          than the last one announced, push its notes to every
//                                                          device that asked. Called by each repo's GitHub Action
//                                                          after a deploy.
// Tables (row level security on, no grants, so only this function's service role uses them):
//   update_subs (endpoint pk, app, sub jsonb), update_log (app pk, v int).
// Shopping Buddy phones subscribe through shop-notify into push_subs; release pushes for 'shopping' go there.
import webpush from 'npm:web-push@3.6.7';
import { createClient } from 'npm:@supabase/supabase-js@2';

const APPS: Record<string, { name: string; url: string; subs: 'update_subs' | 'push_subs' }> = {
  games: { name: 'Game Room', url: 'https://burtonjon89.github.io/burton-games/', subs: 'update_subs' },
  baby: { name: 'Baby Tracker', url: 'https://burtonjon89.github.io/baby-tracker/', subs: 'update_subs' },
  shopping: { name: 'Shopping Buddy', url: 'https://burtonjon89.github.io/shopping-list/', subs: 'push_subs' },
};
// Browser push services only, so the table can't be used to make this function call anywhere else.
const PUSH_HOSTS = [/^fcm\.googleapis\.com$/, /^updates\.push\.services\.mozilla\.com$/, /\.push\.apple\.com$/, /\.notify\.windows\.com$/, /^android\.googleapis\.com$/];

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status, headers: { ...cors, 'Content-Type': 'application/json' } });
type SB = ReturnType<typeof createClient>;

let publicKey = '';
async function setKeys(sb: SB) {
  if (publicKey) return;
  const read = () => sb.from('push_keys').select('public_key,private_key').eq('id', 1).maybeSingle();
  let { data } = await read();
  if (!data) {
    const k = webpush.generateVAPIDKeys();
    await sb.from('push_keys').upsert({ id: 1, public_key: k.publicKey, private_key: k.privateKey }, { onConflict: 'id', ignoreDuplicates: true });
    ({ data } = await read());
  }
  if (!data) throw new Error('VAPID keys missing');
  webpush.setVapidDetails('mailto:family-apps@example.invalid', data.public_key, data.private_key);
  publicKey = data.public_key;
}

function goodSub(sub: unknown): sub is { endpoint: string; keys: { p256dh: string; auth: string } } {
  const s = sub as { endpoint?: unknown; keys?: { p256dh?: unknown; auth?: unknown } };
  if (!s || typeof s.endpoint !== 'string' || s.endpoint.length > 1000) return false;
  if (typeof s.keys?.p256dh !== 'string' || typeof s.keys?.auth !== 'string' || s.keys.p256dh.length > 200 || s.keys.auth.length > 100) return false;
  try { const u = new URL(s.endpoint); return u.protocol === 'https:' && PUSH_HOSTS.some(r => r.test(u.hostname)); } catch { return false; }
}

Deno.serve(async req => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (req.method !== 'POST') return json({ error: 'POST only' }, 405);
  const sb = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } });
  const body = await req.json().catch(() => ({}));
  const { action, app } = body ?? {};
  try { await setKeys(sb); } catch (e) { return json({ error: String(e) }, 500); }

  if (action === 'key') return json({ key: publicKey });

  if (action === 'subscribe') {
    if (!APPS[app] || APPS[app].subs !== 'update_subs') return json({ error: 'unknown app' }, 400);
    if (!goodSub(body.sub)) return json({ error: 'bad subscription' }, 400);
    const sub = { endpoint: body.sub.endpoint, keys: { p256dh: body.sub.keys.p256dh, auth: body.sub.keys.auth } };
    const { error } = await sb.from('update_subs').upsert({ endpoint: sub.endpoint, app, sub });
    return error ? json({ error: error.message }, 500) : json({ ok: true });
  }

  if (action === 'unsubscribe') {
    if (typeof body.endpoint !== 'string') return json({ error: 'endpoint needed' }, 400);
    await sb.from('update_subs').delete().eq('endpoint', body.endpoint);
    return json({ ok: true });
  }

  if (action === 'release') {
    const a = APPS[app];
    if (!a) return json({ error: 'unknown app' }, 400);
    let live: { v?: unknown; notes?: unknown; push?: unknown };
    try {
      const r = await fetch(a.url + 'version.json?t=' + Date.now(), { headers: { 'Cache-Control': 'no-cache' } });
      if (!r.ok) return json({ error: 'version.json ' + r.status }, 502);
      live = await r.json();
    } catch (e) { return json({ error: 'version.json: ' + String(e) }, 502); }
    const v = Number(live.v);
    if (!Number.isInteger(v) || v < 1) return json({ error: 'no version' }, 502);
    // Claim this version before sending, so two calls can't both send it.
    const { data: last } = await sb.from('update_log').select('v').eq('app', app).maybeSingle();
    if (last && last.v >= v) return json({ sent: 0, v, note: 'already announced' });
    const claim = last
      ? await sb.from('update_log').update({ v, sent_at: new Date().toISOString() }).eq('app', app).lt('v', v).select('v')
      : await sb.from('update_log').insert({ app, v }).select('v');
    if (claim.error || !claim.data?.length) return json({ sent: 0, v, note: 'already announced' });
    const notes = Array.isArray(live.notes) ? live.notes.filter(n => typeof n === 'string') : [];
    const text = typeof live.push === 'string' && live.push ? live.push : notes[0] || 'Open it to get the new version.';
    const sent = await sendAll(sb, a.subs, a.subs === 'update_subs' ? app : null, {
      title: `✨ ${a.name} updated`, body: text, tag: 'update', url: a.url,
    });
    return json({ sent, v });
  }
  return json({ error: 'unknown action' }, 400);
});

async function sendAll(sb: SB, table: string, app: string | null, msg: { title: string; body: string; tag: string; url: string }) {
  let q = sb.from(table).select('endpoint,sub');
  if (app) q = q.eq('app', app);
  const { data: subs } = await q;
  const payload = JSON.stringify({ title: msg.title.slice(0, 80), body: msg.body.slice(0, 240), tag: msg.tag, url: msg.url });
  let sent = 0;
  await Promise.all((subs ?? []).map(async (s: { endpoint: string; sub: webpush.PushSubscription }) => {
    try { await webpush.sendNotification(s.sub, payload, { TTL: 24 * 3600, urgency: 'normal' }); sent++; }
    catch (e) {
      const code = (e as { statusCode?: number }).statusCode;
      if (code === 404 || code === 410) await sb.from(table).delete().eq('endpoint', s.endpoint);
    }
  }));
  return sent;
}
