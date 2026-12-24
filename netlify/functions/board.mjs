// GET: what the TV shows (public). PUT: one change from the editor (signed in only).
import { getStore } from '../lib/blobs.mjs';
import { json, password, signedIn } from '../lib/auth.mjs';

const EMPTY = { items: {}, settings: {} };

function clean(b) {
  if (b?.settings) {
    const secs = Math.round(Number(b.settings.seconds));
    return { settings: { seconds: Math.min(60, Math.max(5, secs || 14)), note: String(b.settings.note ?? '').slice(0, 80) } };
  }
  const id = Number(b?.id), i = b?.item, price = Number(i?.price), name = String(i?.name ?? '').trim().slice(0, 60);
  if (!Number.isInteger(id) || id < 1 || id > 999 || !name || !(price >= 0 && price < 10000)) return null;
  return { id: 'i' + id, item: { name, price: Math.round(price * 100) / 100, sold: !!i.sold, hide: !!i.hide } };
}

export default async (req, context) => {
  // Previews get their own data, so testing never changes the live TV.
  const live = (context.deploy?.context ?? 'production') === 'production';
  const store = getStore({ name: live ? 'menu-board' : 'menu-board-test', consistency: 'strong' });

  if (req.method === 'GET') {
    const state = (await store.get('state', { type: 'json' })) ?? EMPTY;
    return json({ ...state, signedIn: signedIn(req), setUp: !!password() });
  }
  if (!signedIn(req)) return json({ error: 'sign-in' }, 401);
  const c = clean(await req.json().catch(() => null));
  if (!c) return json({ error: 'bad-change' }, 400);

  for (let n = 0; n < 5; n++) {
    const now = await store.getWithMetadata('state', { type: 'json' });
    const s = now?.data ?? EMPTY;
    const next = c.settings ? { ...s, settings: c.settings } : { ...s, items: { ...s.items, [c.id]: c.item } };
    const { modified } = await store.setJSON('state', next, now ? { onlyIfMatch: now.etag } : { onlyIfNew: true });
    if (modified) return json({ ok: true });
  }
  return json({ error: 'busy' }, 409);
};

export const config = { path: '/api/board', method: ['GET', 'PUT'] };
