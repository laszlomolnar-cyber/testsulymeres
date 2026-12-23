// Hálózat először, gyorsítótár tartaléknak: neten mindig a legújabb változat indul, net nélkül az utolsó letöltött.
// A mérésekhez (localStorage) ez a fájl nem nyúl.
const CACHE = "testsuly-app";
const FILES = ["./", "manifest.webmanifest", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" }))))); });
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope)) return;
  const key = e.request.mode === "navigate" ? "./" : e.request;
  const net = fetch(e.request.url, { cache: "no-store" }).then(async r => {
    if (r.ok) await (await caches.open(CACHE)).put(key, r.clone());
    return r;
  });
  const cached = () => caches.open(CACHE).then(c => c.match(key));
  e.waitUntil(net.catch(() => {}));
  e.respondWith(Promise.race([
    net.then(async r => r.ok ? r : (await cached()) || r),
    new Promise(ok => setTimeout(ok, 3000)).then(cached).then(r => r || net),   // lassú netnél nem várakoztat
  ]).catch(async () => (await cached()) || Response.error()));
});
