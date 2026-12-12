# Shopping List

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
- Light / Dark / match phone. Keeps the screen on while you're mid-shop.

## Files
- `index.html`: the app. `aisles.js`: aisles and the words that place items in them.
- `sync.js`: Supabase sign-in and sync with an on-phone copy and an outbox (same design as the Baby Tracker).
- `config.js`: Supabase URL and publishable key. `null` keeps everything on the one phone (handy for testing).
- `sw.js`, `manifest.webmanifest`, `icons/`: install and offline. Bump `CACHE` in `sw.js` whenever app files change.
- `vendor/`: the Supabase JS client and the DM Sans font, bundled so the app needs no CDN.

## Data
One table, `shop_docs` (path primary key, `data` jsonb). Paths: `items/<id>`, `usual/<slug>` (things you've bought before,
with dates and a staple flag), `meta/aisles`, `meta/shopday`. It sits in the Baby Tracker's Supabase project and uses the same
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
