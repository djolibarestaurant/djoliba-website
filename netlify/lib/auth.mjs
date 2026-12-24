// The editor password lives only in the Netlify environment variable BOARD_PASSWORD.
import { createHash, createHmac, timingSafeEqual } from 'node:crypto';

const DAYS = 30;
export const password = () => {
  const p = process.env.BOARD_PASSWORD || '';
  return p.length >= 10 ? p : null; // shorter ones are treated as not set
};
const same = (a, b) => {
  const h = x => createHash('sha256').update(String(x)).digest();
  return timingSafeEqual(h(a), h(b));
};
const sign = exp => createHmac('sha256', password()).update('board:' + exp).digest('hex');

export const checkPassword = p => !!password() && same(p, password());
export const cookie = () => {
  const exp = Date.now() + DAYS * 864e5;
  return `board=${exp}.${sign(exp)}; Path=/api/board; Max-Age=${DAYS * 86400}; HttpOnly; Secure; SameSite=Strict`;
};
export const signedIn = req => {
  if (!password()) return false;
  const [exp, sig] = (/(?:^|;\s*)board=([^;]+)/.exec(req.headers.get('cookie') || '')?.[1] || '').split('.');
  return !!sig && Number(exp) > Date.now() && same(sig, sign(exp));
};
export const json = (body, status = 200, headers = {}) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', ...headers } });
