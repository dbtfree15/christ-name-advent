// Offline support: keeps a copy of the app so it opens without a connection.
const CACHE = "names-of-christ-v4";
// The page itself is saved as "./" only. Some hosts answer "index.html" with a redirect to "./",
// and a saved redirect cannot be used to open a page.
const FILES = ["./", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "names-of-christ-cards.pdf"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const sameOrigin = new URL(e.request.url).origin === location.origin;
  if (!sameOrigin) return; // fonts and outside links go straight to the network
  // Network first so an updated index.html shows up; fall back to the saved copy offline.
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); if (r.ok && !r.redirected) caches.open(CACHE).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(m => m || caches.match("./"))));
});
