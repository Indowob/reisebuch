/* Offline: Jede Fassung liegt vollständig in einem eigenen Lager, alte und neue Dateien werden nie gemischt */
const LAGER = "rb-20270101134042", DATEIEN = ["./", "index.html", "app.js", "stil.css", "daten.json", "manifest.webmanifest", "icon-180.png", "icon-512.png", "t2.bin", "t12.bin", "t11.bin", "t1.bin", "t3.bin", "t5.bin", "t6.bin", "t7.bin", "t4.bin", "t8.bin", "t13.bin", "t9.bin", "t10.bin"];
self.addEventListener("install", e => e.waitUntil(caches.open(LAGER).then(c => c.addAll(DATEIEN.map(d => new Request(d, { cache: d.endsWith(".bin") ? "no-cache" : "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("rb-") && x !== LAGER).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  e.respondWith(caches.open(LAGER).then(l => l.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
