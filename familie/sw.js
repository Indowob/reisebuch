/* Offline: Jede Fassung liegt vollständig in einem eigenen Lager, alte und neue Dateien werden nie gemischt */
const LAGER = "fam-20270102150121", DATEIEN = ["./", "index.html", "app.js", "stil.css", "daten.json", "manifest.webmanifest", "icon-180.png", "icon-512.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(LAGER).then(c => c.addAll(DATEIEN.map(d => new Request(d, { cache: d.endsWith(".bin") ? "no-cache" : "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("fam-") && x !== LAGER).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  e.respondWith(caches.open(LAGER).then(l => l.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
/* Mitteilungen: Der Text kommt verschlüsselt und wird erst auf dem Gerät lesbar. Ein Tipp darauf öffnet die passende Seite. */
self.addEventListener("push", e => { let m = {}; try { m = e.data.json(); } catch { /* ohne Text */ } e.waitUntil(self.registration.showNotification(m.t || "Thailand 2027", { body: m.x || "Es gibt etwas Neues.", icon: "icon-180.png", data: { ziel: m.z || "#/heute" } })); });
self.addEventListener("notificationclick", e => {
  e.notification.close(); const ziel = e.notification.data?.ziel || "#/heute", hier = self.registration.scope;
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(async l => { const c = l.find(c => c.url.startsWith(hier)); if (!c) return self.clients.openWindow(hier + ziel); await c.focus().catch(() => { }); c.postMessage({ ziel }); }));
});
/* Nach dem Wechsel auf eine neue Fassung: Offene Seiten, die nicht antworten, stammen aus einer alten Fassung und könnten hängen bleiben. Sie werden von hier aus neu geladen. Nicht auf navigate() warten: Das Neuladen beginnt erst, wenn dieser Schritt fertig ist, sonst warten beide aufeinander. Die Adresse muss sich ändern: Safari springt bei gleicher Adresse mit # nur innerhalb der Seite */
self.addEventListener("activate", e => e.waitUntil(self.clients.claim().then(() => self.clients.matchAll({ type: "window" })).then(l => Promise.all(l.filter(c => c.url.startsWith(self.registration.scope)).map(async c => {
  const lebt = await new Promise(ok => { const k = new MessageChannel(); k.port1.onmessage = () => ok(true); setTimeout(() => ok(false), 1500); c.postMessage({ lebt: 1 }, [k.port2]); }); if (lebt) return; const u = new URL(c.url); u.searchParams.set("neu", Date.now()); c.navigate(u.href).catch(() => { });
}))).catch(() => { })));
