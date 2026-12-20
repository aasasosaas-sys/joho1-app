// 表示を速くする: キャッシュにあれば即座に返し、裏で最新版を取りに行って更新（stale-while-revalidate）。
// 開発中（localhost）は通信優先。版を上げると古いキャッシュを消す。
const V = "202612201417";
const CACHE = "joho1-" + V;
const DEV = ["localhost", "127.0.0.1"].includes(location.hostname);
self.addEventListener("install", e => { self.skipWaiting(); });
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("joho1-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  const net = fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(ca => ca.put(e.request, c)); } return r; });
  if (DEV) { e.respondWith(net.catch(() => caches.match(e.request).then(r => r || Response.error()))); return; }
  e.respondWith(caches.match(e.request).then(hit => {
    if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
    return net.catch(() => Response.error());
  }));
});
