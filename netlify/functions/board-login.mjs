import { checkPassword, cookie, json, password } from '../lib/auth.mjs';

export default async req => {
  if (!password()) return json({ error: 'not-set-up' }, 503);
  const body = await req.json().catch(() => ({}));
  if (!checkPassword(body?.password ?? '')) return json({ error: 'wrong' }, 401);
  return json({ ok: true }, 200, { 'set-cookie': cookie() });
};

export const config = {
  path: '/api/board/login',
  method: 'POST',
  rateLimit: { windowLimit: 8, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
