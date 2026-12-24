// djolibarestaurant.net is served by Cloudflare Pages; the menu board's data and
// sign-in run on the Netlify copy of this site. This passes /api/board through.
const ORIGIN = 'https://preeminent-flan-cba84f.netlify.app';

export async function onRequest({ request }) {
  const { pathname } = new URL(request.url);
  if (pathname !== '/api/board' && pathname !== '/api/board/login') return new Response('Not found', { status: 404 });
  const headers = new Headers();
  for (const h of ['content-type', 'cookie']) if (request.headers.has(h)) headers.set(h, request.headers.get(h));
  const body = ['GET', 'HEAD'].includes(request.method) ? undefined : await request.text();
  return fetch(ORIGIN + pathname, { method: request.method, headers, body, redirect: 'manual' });
}
