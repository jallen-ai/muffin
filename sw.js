// Keeps every Muffin game on the iPad so they all open without internet.
// Each page is fetched fresh when online, so updates arrive on the next open.
const CACHE = 'muffin';
// The home page and every game. A new game needs its folder here, or it opens without internet as nothing at all.
const PAGES = ['', 'mice/', 'hoops/'].map((p) => self.registration.scope + p);
async function refresh(PAGE) {
  const cache = await caches.open(CACHE);
  const page = await fetch(PAGE, { cache: 'no-store' });
  if (!page.ok) return page;
  const html = await page.clone().text();
  const files = [...new Set([...html.matchAll(/(?:src|href)="(\.\/[^"]+)"/g)].map((m) => new URL(m[1], PAGE).href))];
  const have = new Set((await cache.keys()).map((r) => r.url));
  await cache.addAll(files.filter((f) => !have.has(f)));
  await cache.put(PAGE, page.clone());
  // The Set above matters: asking the cache for the same file twice makes the whole save fail.
  // Clear out only this page's own old files, never another game's.
  const mine = (u) => PAGES.filter((p) => u.startsWith(p)).sort((a, b) => b.length - a.length)[0] === PAGE;
  for (const old of have) if (mine(old) && old !== PAGE && !files.includes(old)) await cache.delete(old);
  return page;
}
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(Promise.all(PAGES.map(refresh))); });
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
// The home page asks who is in charge. The helper from before the home page does not answer.
self.addEventListener('message', (e) => e.ports[0]?.postMessage('home'));
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  if (e.request.mode === 'navigate') {
    const PAGE = PAGES.find((p) => p === url.origin + url.pathname.replace(/index\.html$/, ''));
    if (!PAGE) return;
    // A very slow connection should not leave her looking at a blank screen.
    const slow = new Promise((_, no) => setTimeout(() => no(new Error('slow')), 4000));
    e.respondWith(Promise.race([refresh(PAGE), slow]).catch(async () => (await caches.match(PAGE)) ?? fetch(e.request)));
  } else e.respondWith(caches.match(e.request, { ignoreVary: true }).then((hit) => hit ?? fetch(e.request)));
});
