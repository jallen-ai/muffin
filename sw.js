// Keeps a copy of the game on the iPad so it opens without internet.
// The page itself is fetched fresh when online, so updates arrive on the next open.
const CACHE = 'muffin';
// The game's own address. It may sit in a folder, such as name.github.io/muffin/, next to other sites it must not touch.
const HOME = self.registration.scope;

async function refresh() {
  const cache = await caches.open(CACHE);
  const page = await fetch(HOME, { cache: 'no-store' });
  if (!page.ok) return page;
  const html = await page.clone().text();
  // The Set matters: asking the cache for the same file twice makes the whole save fail.
  const files = [...new Set([...html.matchAll(/(?:src|href)="(\.\/[^"]+)"/g)].map((m) => new URL(m[1], HOME).href))];
  const have = new Set((await cache.keys()).map((r) => r.url));
  // Save the new files first, and only then the page that needs them.
  await cache.addAll(files.filter((f) => !have.has(f)));
  await cache.put(HOME, page.clone());
  for (const old of have) if (old !== HOME && !files.includes(old)) await cache.delete(old);
  return page;
}

self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(refresh()); });
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  if (e.request.mode === 'navigate') {
    // A very slow connection should not leave her looking at a blank screen.
    const slow = new Promise((_, no) => setTimeout(() => no(new Error('slow')), 4000));
    e.respondWith(Promise.race([refresh(), slow]).catch(async () => (await caches.match(HOME)) ?? fetch(e.request)));
  } else {
    e.respondWith(caches.match(e.request, { ignoreVary: true }).then((hit) => hit ?? fetch(e.request)));
  }
});
