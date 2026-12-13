# Shopping Buddy

The family shopping list as a phone app (PWA). Everyone signed in sees the same list and changes show up live.
It works offline and catches up when back online.

Live at https://burtonjon89.github.io/shopping-list/ (GitHub Pages from `main`, root folder). On a phone, open it and use
**Share → Add to Home Screen** (iPhone, Safari) or **⋮ → Install app** (Android, Chrome).

## What it does
- Type an item ("2 milk", "eggs x2", or "milk, bread, eggs" for several) and it drops into the right aisle.
- Aisles follow a typical Australian supermarket walk (fruit & veg first, fridge and freezer last). Reorder them in ⚙️ Settings to match your store; the order is shared.
- Tap the circle to tick an item into the trolley; **Clear** empties the trolley (with Undo).
- **Start next week's list** offers your ⭐ staples and the regulars that are due again, based on how often you buy them.
- 📅 opens Google Calendar with a shop event (the list goes in the event) or a weekly shop-day reminder. No Google sign-in is needed.
- 🔔 Push notifications: when someone adds things (one message per burst, e.g. "Jon added Milk, Bread and 3 more") or finishes the shop. Turn on per phone in ⚙️ Settings. iPhones need the app added to the Home Screen first.
- 🍽️ **Meals**: plan the week's dinners from a shared recipe book (25 starter dinners, including 7 high-protein homemade ones; edit or add your own), then add all the ingredients in one go. Pantry basics start unticked and the same ingredient from two dinners is merged.
- 🛒 **I'm at the shops**: tells the other phones, and things added from home while you shop show up marked NEW (their notification comes after 3 seconds instead of 20).
- 💰 **Spend**: after "Done" at the shops, type the receipt total. Shows this week against an optional weekly budget, this month, and the last 8 weeks.
- 📷 Item photos (shrunk on the phone, kept per item name so they come back every week) and 🏷️ "only if on special" (type "nut butter if on special", or tick it on the item; remembered for next time).
- 📷 Barcode scan (Chrome on Android's built-in reader): looks the product up in the family's past scans, then [Open Food Facts](https://world.openfoodfacts.org); names you fix are remembered (`barcode/<code>`). You can also type the number.
- Light / Dark / match phone. Keeps the screen on while you're mid-shop.

## Files
- `index.html`: the app. `aisles.js`: aisles and the words that place items in them.
- `sync.js`: Supabase sign-in and sync with an on-phone copy and an outbox (same design as the Baby Tracker).
- `config.js`: Supabase URL and publishable key. `null` keeps everything on the one phone (handy for testing).
- `sw.js`, `manifest.webmanifest`, `icons/`: install and offline. Bump `CACHE` in `sw.js` whenever app files change.
- `vendor/`: the Supabase JS client and the DM Sans font, bundled so the app needs no CDN.

## Data
One table, `shop_docs` (path primary key, `data` jsonb). Paths: `items/<id>`, `usual/<slug>` (things you've bought before,
with dates and staple/special flags), `photo/<slug>`, `recipe/<id>`, `plan/<yyyy-mm-dd>`, `spend/<id>`, `meta/aisles`,
`meta/shopday`, `meta/shopping`, `meta/budget`, `meta/recipes` ({seeded, v}: bump RECIPES_V in recipes.js to add new starter recipes to phones that already have recipes). It sits in the Baby Tracker's Supabase project and uses the same
family login:

```sql
create table public.shop_docs (
  path text primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.shop_docs enable row level security;
grant select, insert, update, delete on public.shop_docs to authenticated;
create policy "family read"   on public.shop_docs for select to authenticated using (true);
create policy "family add"    on public.shop_docs for insert to authenticated with check (true);
create policy "family change" on public.shop_docs for update to authenticated using (true) with check (true);
create policy "family delete" on public.shop_docs for delete to authenticated using (true);
alter publication supabase_realtime add table public.shop_docs;
```

### Notifications
`push_subs` holds each phone's push subscription; the `shop-notify` Supabase Edge Function (`supabase/functions/shop-notify`,
deployed with verify_jwt off because it checks the caller's login itself) sends to every phone except the sender's.
The function makes its own VAPID key pair on first use and keeps it in the `push_keys` table (row level security on,
no grants, so only its service role reads it). Phones fetch the public half from the function before subscribing.
To change keys, delete the row: phones then need to turn notifications off and on again.

```sql
create table public.push_subs (
  endpoint text primary key,
  sub jsonb not null,
  device text,
  name text,
  created_at timestamptz not null default now()
);
alter table public.push_subs enable row level security;
grant select, insert, update, delete on public.push_subs to authenticated;
create policy "family subs" on public.push_subs for all to authenticated using (true) with check (true);

create table public.push_keys (id int primary key, public_key text not null, private_key text not null,
  release_token text not null default gen_random_uuid()::text);
alter table public.push_keys enable row level security;
revoke all on public.push_keys from anon, authenticated;
```

### Releasing an update
1. Bump `APP_VERSION` in `index.html`, `v` (and the notes) in `version.json`, and `CACHE` in `sw.js`.
2. Merge to `main`. Open apps show an "updated, Reload" bar; the first open after updating shows What's new.
3. The **Announce update** GitHub Action (`.github/workflows/announce-update.yml`) runs when `version.json` changes on
   `main`. It waits until GitHub Pages serves the new version, then calls the `app-updates` function, which pushes
   "✨ Shopping Buddy updated" with the first note (or a `"push"` text in `version.json`) to every phone with
   notifications on. Each version is sent once (`update_log` table), so re-running the Action is harmless.

### Update notifications for all the family apps
`supabase/functions/app-updates` (deployed with verify_jwt off) does this for Game Room (`games`), the Baby Tracker (`baby`)
and Shopping Buddy (`shopping`). It uses the same VAPID keys as `shop-notify`. Game Room and Baby Tracker devices
subscribe through it into `update_subs`; Shopping Buddy's release pushes go to the phones in `push_subs`.

```sql
create table public.update_subs (endpoint text primary key, app text not null, sub jsonb not null,
  created_at timestamptz not null default now());
alter table public.update_subs enable row level security;
revoke all on public.update_subs from anon, authenticated;
create table public.update_log (app text primary key, v int not null, sent_at timestamptz not null default now());
alter table public.update_log enable row level security;
revoke all on public.update_log from anon, authenticated;
```
