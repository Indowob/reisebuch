"use strict";
let I = null;
const $ = s => document.querySelector(s);
const h = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const TAG = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"];
const TAGL = ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"];
const MON = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
const MIN = 60000, STD = 3600000, TAGMS = 86400000;

/* Zeiten: alles als "naive" Ortszeit in UTC-Millisekunden */
const zeitMs = s => { const [d, u = "00:00"] = s.split(" "); const [y, m, t] = d.split("-").map(Number); const [a, b] = u.split(":").map(Number); return Date.UTC(y, m - 1, t, a, b); };
const uhr = ms => new Date(ms).toISOString().slice(11, 16);
const datum = ms => new Date(ms).toISOString().slice(0, 10);
const kurzDatum = d => { const x = new Date(zeitMs(d)); return `${TAG[x.getUTCDay()]} ${x.getUTCDate()}.${x.getUTCMonth() + 1}.`; };
const langDatum = d => { const x = new Date(zeitMs(d)); return `${TAGL[x.getUTCDay()]}, ${x.getUTCDate()}. ${MON[x.getUTCMonth()]}`; };
function jetzt() {
  const t = new URLSearchParams(location.search).get("zeit");
  if (t) return zeitMs(t.replace("T", " "));
  const zone = Date.now() < Date.parse(I.meta.zone_ab) || Date.now() > Date.parse(I.meta.zone_bis) ? I.meta.zone_vor : I.meta.zone;     // bis zum Hinflug und ab dem Rückflug zählt die Uhr zu Hause
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: zone, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date()).map(x => [x.type, x.value]));
  return Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute);
}


const speicher = {
  lies(k) { try { return JSON.parse(localStorage.getItem("fam:" + k)); } catch { return null; } },
  setz(k, v) { try { localStorage.setItem("fam:" + k, JSON.stringify(v)); } catch { /* privat */ } },
};


const ortVon = id => I.orte.find(o => o.id === id);
const nummer = id => I.orte.findIndex(o => o.id === id) + 1;   // Farbe je Ort nach Reihenfolge
const farbe = id => `--b:var(--o-${nummer(id)})`;
const karteLink = q => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}${I.karten?.[q] ? "&query_place_id=" + I.karten[q] : ""}`;
const extern = u => /^https?:/.test(u);
/* Tickets sind Dokumente, keine Links: Blatt-Zeichen und kleines PDF-Etikett */
const BLATT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2.750h8L18.500 7.250V21.250H6zM13.750 3v4.500h4.500M9 12.500h6.500M9 16.500h6.500"/></svg>';
const verweis = (text, ziel, klasse = "") => ziel.startsWith("#/ticket/") ? `<a class="ticket" href="${h(ziel)}">${BLATT}<span>${h(text)}</span><small>PDF</small></a>` : `<a${klasse ? ` class="${klasse}"` : ""} href="${h(ziel)}"${extern(ziel) ? ' target="_blank" rel="noopener noreferrer"' : ""}>${h(text)}</a>`;
const kLink = q => q ? verweis("Karte", karteLink(q)) : "";
/* Übergänge wie in iPhone-Apps: Eine Ebene tiefer schiebt sich die neue Seite von rechts über die alte, zurück gleitet sie nach rechts hinaus.
   Auf gleicher Ebene (Leiste unten, Tage oben) wird nur kurz übergeblendet. Die angetippte Zeile bleibt dabei markiert, beim Zurück verblasst die Markierung.
   Beim Wischen bewegt das Gerät die Seite selbst. Ältere Geräte wechseln ohne Bewegung. */
let richtung = "";
const ohneBewegung = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
function wohin(l) {
  if (l.getAttribute("href") === location.hash) return ""; if (l.classList.contains("zurueck")) return "zurueck"; if (l.closest(".leiste, .tage")) return "gleich";
  l.dataset.gedrueckt = ""; return "tiefer";
}
function mitUebergang(malen, alt = "") {
  const r = richtung; richtung = ""; if (!r || !document.startViewTransition || document.hidden || ohneBewegung()) return malen();
  let gemalt = false; const einmal = () => { if (gemalt) return; gemalt = true; malen(); if (r === "zurueck") document.querySelectorAll("main .liste>li>a").forEach(a => { if (a.getAttribute("href") === alt) a.dataset.war = ""; }); };
  document.documentElement.dataset.weg = r; const u = document.startViewTransition(einmal); u.ready.catch(() => { }); u.finished.catch(() => { });
  setTimeout(() => { if (!gemalt) { u.skipTransition(); einmal(); } }, 250);                 // die Seite erscheint auch dann, wenn das Gerät gerade nichts bewegt
}
document.addEventListener("touchstart", () => { }, { passive: true });                  // sonst zeigt das iPhone gedrückte Zeilen nicht an
/* Aufklappen und Zuklappen gleitet, statt zu springen */
function klappen(d, auf) {
  if (ohneBewegung() || !d.animate) { d.open = auf; return; }
  const zu = () => d.offsetHeight - d.clientHeight + d.querySelector("summary").offsetHeight; if (auf) d.open = true;
  const voll = d.offsetHeight, klein = zu(), von = auf ? klein : voll, bis = auf ? voll : klein; d.dataset.klappt = auf ? "auf" : "zu";
  const a = d.animate([{ height: von + "px" }, { height: bis + "px" }], { duration: Math.min(300, 170 + Math.abs(voll - klein) / 8), easing: "cubic-bezier(.25,.7,.3,1)" });
  const fertig = () => { clearTimeout(t); a.onfinish = null; if (!auf) d.open = false; delete d.dataset.klappt; a.cancel(); }, t = setTimeout(fertig, 450); a.onfinish = fertig;
}
addEventListener("click", e => {
  const s = e.target.closest("summary"), d = s?.parentElement; if (!d || e.defaultPrevented) return;
  e.preventDefault(); if (!d.dataset.klappt) klappen(d, !d.open);
});

function landkarte() {
  const K = I.karte, [l0, l1, b0, b1] = K.rahmen, W = 760, f = W / (l1 - l0), c = 1 / Math.cos(7.85 * Math.PI / 180), H = (b1 - b0) * f * c;
  const X = l => ((l - l0) * f).toFixed(1), Y = b => ((b1 - b) * f * c).toFixed(1);
  const weich = p => p.map((a, i) => { const q = p[(i + 1) % p.length]; return `${i ? "Q" : "M" + X((a[0] + p.at(-1)[0]) / 2) + " " + Y((a[1] + p.at(-1)[1]) / 2) + "Q"}${X(a[0])} ${Y(a[1])} ${X((a[0] + q[0]) / 2)} ${Y((a[1] + q[1]) / 2)}`; }).join("") + "Z";
  const kurve = p => { let s = `M${X(p[0][0])} ${Y(p[0][1])}`; for (let i = 0; i < p.length - 1; i++) { const a = p[i - 1] || p[i], b = p[i], q = p[i + 1], e = p[i + 2] || q; s += `C${X(b[0] + (q[0] - a[0]) / 6)} ${Y(b[1] + (q[1] - a[1]) / 6)} ${X(q[0] - (e[0] - b[0]) / 6)} ${Y(q[1] - (e[1] - b[1]) / 6)} ${X(q[0])} ${Y(q[1])}`; } return s; };
  const hier = I.tage.find(t => t.d === datum(jetzt()))?.ort;
  return `<svg class="landkarte" viewBox="0 0 ${W} ${H.toFixed(0)}" role="img" aria-label="Vereinfachte Karte der Route">
    ${K.land.map(p => `<path d="${weich(p)}" fill="var(--land)"/>`).join("")}
    ${K.beschriftung.map(([t, a, b]) => `<text x="${X(a)}" y="${Y(b)}" text-anchor="middle" font-size="21" fill="var(--auf-panel2)" style="font-weight:500">${h(t)}</text>`).join("")}
    ${K.ziele.map(([t, a, b]) => `<circle cx="${X(a)}" cy="${Y(b)}" r="4" fill="var(--auf-panel2)"/><text x="${+X(a) + 10}" y="${+Y(b) + 7}" font-size="20" fill="var(--auf-panel2)" style="font-weight:500">${h(t)}</text>`).join("")}
    ${K.route.map((p, i) => `<path d="${kurve(p)}" fill="none" stroke="var(--panel2)" stroke-width="9"/><path d="${kurve(p)}" fill="none" stroke="var(--o-${i + 2})" stroke-width="5" stroke-linecap="round"/>`).join("")}
    ${I.orte.map((o, i) => { const L = K.schild[o.id]; const da = o.id === hier; return `<a href="#/orte/${o.id}">${da ? `<circle cx="${X(o.lon)}" cy="${Y(o.lat)}" r="31" fill="var(--auf-panel)" opacity=".28"/>` : ""}<circle cx="${X(o.lon)}" cy="${Y(o.lat)}" r="${da ? 21 : 17}" fill="var(${da ? `--o-${i + 1}` : "--auf-panel"})" stroke="var(${da ? "--auf-panel" : `--o-${i + 1}`})" stroke-width="${da ? 4 : 6}"/><text x="${X(o.lon)}" y="${+Y(o.lat) + 7}" text-anchor="middle" font-size="20" fill="${da ? "#fff" : "#0b3b47"}">${i + 1}</text>
      <text x="${+X(o.lon) + L[0]}" y="${+Y(o.lat) + L[1]}" text-anchor="${L[2]}" font-size="28" fill="var(--auf-panel)" stroke="var(--panel2)" stroke-width="6" paint-order="stroke">${h(o.name)}</text></a>`; }).join("")}</svg>`;
}

const spanne = o => `${kurzDatum(o.von)} bis ${kurzDatum(o.bis)}, ${o.naechte} ${o.naechte === 1 ? "Nacht" : "Nächte"}`;

function seiteRoute() {
  const zeile = t => `<li><a href="#/heute/${t.d}"><span class="mitte tagesreihe"><span class="leise tab">${kurzDatum(t.d)}</span><b>${h(t.titel)}</b></span></a></li>`;
  const etappe = (o, i) => {
    const hotel = I.buchungen.find(b => b.art === "Hotel" && b.ort === o.id), f = I.fahrten.find(f => f.d === o.bis);
    return `<section class="etappe" style="${farbe(o.id)}"><h2><span class="band"></span>${h(o.name)}</h2><p class="leise"><span class="tab">${spanne(o)}</span>${hotel ? `, ${h(hotel.titel)}` : ""}</p>
      <ul class="liste">${I.tage.filter(t => t.ort === o.id).map(zeile).join("")}</ul><p class="fuss">${verweis("Tipps für " + o.name, "#/orte/" + o.id)}${f ? verweis(`Weiter nach ${f.nach}`, "#/fahrten/" + f.id) : ""}</p></section>`;
  };
  return `${kopf("Überblick", "Wo seid ihr wann, und wo schlaft ihr?")}${baender()}<main class="breite">
    <div style="height:18px"></div>${landkarte()}<p class="klein leise" style="margin-top:8px">Vereinfacht gezeichnet. Ein Tipp auf einen Ort öffnet die Tipps dazu.</p>
    <section class="etappe" style="--b:var(--o-0)"><h2><span class="band"></span>Anreise</h2><ul class="liste">${I.tage.filter(t => !t.ort).map(zeile).join("")}</ul></section>${I.orte.map(etappe).join("")}</main>`;
}
/* Sterne nach Zahl der Quellen, Gegenstimmen abgezogen: drei ab zehn, zwei ab sechs, einer ab drei */
const sterne = e => { const n = saldo(e); return n >= 10 ? 3 : n >= 6 ? 2 : n >= 3 ? 1 : 0; };
const sternBild = n => n ? `<span class="sterne" role="img" aria-label="${n === 1 ? "ein Stern" : n + " Sterne"}">${"★".repeat(n)}</span> ` : "";
const nachSternen = l => [...l].sort((a, b) => sterne(b) - sterne(a) || saldo(b) - saldo(a) || wert(b) - wert(a) || (a.min || 99) - (b.min || 99));

const b64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
const db = () => new Promise((ok, nein) => { const r = indexedDB.open("familie", 1); r.onupgradeneeded = () => r.result.createObjectStore("s"); r.onsuccess = () => ok(r.result); r.onerror = () => nein(r.error); });
const dbTu = async (art, tu) => { const d = await db(); return new Promise((ok, nein) => { const r = tu(d.transaction("s", art).objectStore("s")); r.onsuccess = () => ok(r.result); r.onerror = () => nein(r.error); }); };
const schluesselLoeschen = () => dbTu("readwrite", s => s.delete("k")).catch(() => { });
async function schluesselAus(pw, D) {
  const roh = await crypto.subtle.importKey("raw", new TextEncoder().encode(pw.normalize("NFC")), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey({ name: "PBKDF2", hash: "SHA-256", salt: b64(D.salz), iterations: D.runden }, roh, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
}
const oeffnen = async (k, D) => JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: b64(D.iv) }, k, b64(D.daten))));
function schloss(D) {
  document.body.innerHTML = `<main class="schloss"><h1>Thailand 2027</h1><form><label for="pw">Passwort<input id="pw" type="password" autocomplete="current-password" required></label>
    <label style="display:flex;gap:12px;align-items:center" class="haken merken"><input id="merken" type="checkbox" checked><span>Auf diesem Gerät angemeldet bleiben</span></label><p class="fehler" role="alert"></p><button class="knopf">Öffnen</button></form></main>`;
  $("form").addEventListener("submit", async e => {
    e.preventDefault(); const f = $(".fehler"), k = $(".knopf"); f.textContent = ""; k.disabled = true; k.textContent = "Einen Moment …";
    try {
      const s = await schluesselAus($("#pw").value, D); const inhalt = await oeffnen(s, D);
      if ($("#merken").checked) await dbTu("readwrite", x => x.put(s, "k")).catch(() => { });
      los(inhalt);
    } catch { f.textContent = "Das Passwort stimmt nicht."; k.disabled = false; k.textContent = "Öffnen"; $("#pw").select(); }
  });
}
/* Halb ausgefüllte Formulare und offene Fenster gehen nicht durch neues Laden oder Zeichnen verloren */
let nimmtAuf = 0;                                                                   // Fotos, die gerade vorbereitet werden. Steht hier, weil auch die Familien-App halbfertig() benutzt
const halbfertig = () => !!($("form.buch input[name=b]")?.value || $("form.eintrag input[name=t]")?.value || $(".auswahl :is(img, video)") || nimmtAuf || $("form.aendern") || $("dialog[open]"));
/* Eine Fassung liegt immer vollständig im Speicher. Gibt es online eine neue, wird sie geladen und die Seite einmal neu geöffnet. */
function neueFassung() {
  navigator.storage?.persist?.().catch(() => { });                                    // Anmeldung und Fotos nicht von selbst aufräumen lassen
  const sw = navigator.serviceWorker; if (!sw) return;
  let vorher = !!sw.controller, zuletzt = Date.now();
  sw.addEventListener("controllerchange", () => { const f = document.activeElement; if (vorher && !(f?.matches("input:not([type=checkbox])") && f.value) && !halbfertig()) location.reload(); vorher = true; });
  sw.register("sw.js", { updateViaCache: "none" }).then(r => document.addEventListener("visibilitychange", () => {
    if (!document.hidden && Date.now() - zuletzt > 600000) { zuletzt = Date.now(); r.update().catch(() => { }); }
  })).catch(() => { });
}

async function starten() {
  if (window.VORSCHAU) return los(window.VORSCHAU);
  neueFassung();
  let D; try { D = await (await fetch("daten.json", { cache: "no-cache" })).json(); } catch { document.body.innerHTML = '<main class="schloss"><h1>Keine Verbindung</h1><p>Die Seite wurde auf diesem Gerät noch nicht geladen. Bitte einmal mit Internet öffnen.</p></main>'; return; }
  const k = await dbTu("readonly", s => s.get("k")).catch(() => null);
  if (k) { const inhalt = await oeffnen(k, D).catch(() => null); if (inhalt) return los(inhalt); }          // passt er nicht, bleibt er liegen: vielleicht war nur die Datei unvollständig
  schloss(D);
}

/* ---------- Familien-App: nur lesen. Der Code ist öffentlich und enthält keine Reisedaten. ----------
   Gemeinsame Bausteine (Zeit, Karte, Schloss) setzt bauen.py aus app.js davor. */
const LEER = { eintraege: [], aus: [], fotos: [] };
let T = LEER;                                                                       // was die Reisenden zuletzt eingetragen haben
const tagVon = d => I.tage.find(t => t.d === d);
const deutscheZeit = (d, z) => d === I.tage[0].d || (d === I.tage.at(-1).d && z >= "16:00");
const rang = z => { const m = /^(\d\d):(\d\d)$/.exec(z || ""); return m ? +m[1] * 60 + +m[2] : { vormittags: 540, mittags: 720, nachmittags: 870, abends: 1170 }[z] ?? -1; };
const beiEuch = z => uhr((rang(z) + 18 * 60) % 1440 * MIN);                          // Thailand ist im Winter sechs Stunden voraus
const thaiJetzt = () => new Intl.DateTimeFormat("de-DE", { timeZone: I.meta.zone, weekday: "long", hour: "2-digit", minute: "2-digit" }).format(new Date());

/* ---------- Tagebuch holen: kommt verschlüsselt aus der Ablage ---------- */
const auspacken = async (A, text) => oeffnen(await crypto.subtle.importKey("raw", b64(A.geheim), "AES-GCM", false, ["decrypt"]), JSON.parse(text));
function sauber(o) {
  const tag = d => I.tage.some(t => t.d === d), l = x => Array.isArray(x) ? x : [];
  return { eintraege: l(o?.eintraege).filter(e => e && tag(e.d) && typeof e.t === "string"), aus: l(o?.aus).filter(p => /^[0-9a-f]{8}$/.test(p)), fotos: l(o?.fotos).filter(f => f && tag(f.d) && /^[a-z0-9]+$/i.test(f.i)).map(f => ({ ...f, b: typeof f.b === "string" ? f.b : "", m: Array.isArray(f.m) && f.m[0] > 0 && f.m[0] < 100 && f.m[1] > 0 ? [+f.m[0], +f.m[1]] : null })) };
}
const holen = async (u, kopf = {}, mehr = {}) => { const ab = new AbortController(), t = setTimeout(() => ab.abort(), 12000); try { return await fetch(u, { headers: kopf, cache: "no-store", signal: ab.signal, ...mehr }); } finally { clearTimeout(t); } };
let holt = false, veraltet = false;                                                   // veraltet: Neues kam, während ein Foto groß offen war
async function tagebuchHolen() {
  const A = I.tagebuch; if (!A || holt) return; holt = true;
  try {
    let text = null, r = await holen(A.ort, { Accept: "application/vnd.github+json" }).catch(() => null);
    if (r?.ok) text = atob((await r.json()).content.replace(/\s/g, ""));
    else if (!r || r.status === 403 || r.status === 429) { r = await holen(A.roh + "tagebuch.json"); if (r.ok) text = await r.text(); }
    if (text) { const neu = sauber(await auspacken(A, text)); if (!speicher.lies("gesehen")) speicher.setz("gesehen", neu.fotos.map(f => f.i));     // erster Besuch: ab hier zählt Neues
      if (JSON.stringify(neu) !== JSON.stringify(T)) { T = neu; speicher.setz("tagebuch", neu); if ($("dialog[open]")) veraltet = true; else neuZeichnen(); } }
  } catch { /* kein Netz: der letzte Stand bleibt stehen */ }
  holt = false;
}

/* ---------- Wer mitliest: einmal nach dem Vornamen fragen, höchstens einmal am Tag melden ----------
   Der Zugang dafür reicht nur bis zu dieser einen Liste. Ein Eintrag je Gerät: [1, letzter Besuch, {n: Vorname, g: Gerät, d: Besuchstage, s: Zustelladresse für Mitteilungen, h: Fotos mit Daumen hoch}] */
const zu64 = u => { let s = ""; u.forEach(x => { s += String.fromCharCode(x); }); return btoa(s); };
async function einpacken(A, o) {
  const iv = crypto.getRandomValues(new Uint8Array(12)), k = await crypto.subtle.importKey("raw", b64(A.geheim), "AES-GCM", false, ["encrypt"]);
  return btoa(JSON.stringify({ iv: zu64(iv), daten: zu64(new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, k, new TextEncoder().encode(JSON.stringify(o))))) }));
}
const geraet = () => { const a = navigator.userAgent; return /iPhone/.test(a) ? "iPhone" : /iPad/.test(a) || (/Macintosh/.test(a) && navigator.maxTouchPoints > 1) ? "iPad" : /Android/.test(a) ? "Android-Gerät" : "Computer"; };
let gast = null, meldet = false;
function namenFragen(weiter) {
  document.body.innerHTML = `<main class="schloss"><h1>Wer liest mit?</h1><form><p>Tragt einmal euren Vornamen ein. Dann sehen wir, wer hier mitliest, wann und auf welchem Gerät, und wem ein Foto gefällt. Das sehen nur wir beide.</p><label for="name">Vorname<input id="name" type="text" autocomplete="given-name" autocapitalize="words" maxlength="40" required></label><p class="fehler" role="alert"></p><button class="knopf">Weiter</button></form></main>`;
  $("form").addEventListener("submit", e => {
    e.preventDefault(); const n = $("#name").value.trim().replace(/\s+/g, " "); if (!n) { $(".fehler").textContent = "Bitte einen Vornamen eintragen."; return; }
    gast = { i: "g" + zu64(crypto.getRandomValues(new Uint8Array(9))).replace(/\W/g, "x"), n }; speicher.setz("gast", gast); weiter();
  });
}
async function gastMelden() {
  const A = I.gaeste, heute = datum(jetzt()); if (!A || !gast || meldet || gast.m === heute) return; meldet = true;
  const kopf = { Accept: "application/vnd.github+json", Authorization: "Bearer " + A.marke };
  try {
    for (let v = 0; v < 5; v++) {
      const r = await holen(A.ort, kopf); let alle = {}, sha;
      if (r.ok) { const j = await r.json(); sha = j.sha; alle = await auspacken(A, atob(j.content.replace(/\s/g, ""))); } else if (r.status !== 404) break;
      const stand = JSON.stringify([gast.s, gast.h]), da = alle[gast.i]?.[2]; alle[gast.i] = [1, Date.now(), { n: gast.n, g: geraet(), d: [...new Set([...(da?.d || []), heute])], ...(gast.s ? { s: gast.s } : {}), ...(gast.h?.length ? { h: gast.h } : {}) }];
      const w = await holen(A.ort, kopf, { method: "PUT", body: JSON.stringify({ message: "Besuch", content: await einpacken(A, alle), ...(sha ? { sha } : {}) }) });
      if (w.ok && JSON.stringify([gast.s, gast.h]) !== stand) continue;                   // inzwischen Mitteilungen umgestellt oder Daumen gehoben: noch einmal
      if (w.ok) { gast.m = heute; speicher.setz("gast", gast); break; }
      if (w.status !== 409 && w.status !== 422) break;
      await new Promise(ok => setTimeout(ok, 300 + Math.random() * 900));                // ein anderes Gerät war schneller: neu holen
    }
  } catch { /* kein Netz: beim nächsten Nachsehen */ }
  meldet = false;
}

/* ---------- Mitteilungen ----------
   Gehen nur, wenn die App als Symbol auf dem Home-Bildschirm liegt, und nur nach einem Antippen. Die Adresse des Geräts (s) steht verschlüsselt in der Gästeliste. */
const alsApp = () => navigator.standalone === true || matchMedia("(display-mode:standalone)").matches;
const pushGeht = () => !!(I.push && I.gaeste && gast && alsApp() && "PushManager" in window && "Notification" in window && navigator.serviceWorker);
const pushAn = () => !!gast?.s && Notification.permission === "granted";
let pushText = "";
const pushFrage = () => !pushGeht() || pushAn() || gast.spaeter || Notification.permission === "denied" ? "" : `<div class="karte bescheid"><h3>Sollen wir euch Bescheid geben?</h3><p>Dann bekommt ihr eine Mitteilung, wenn es neue Fotos, Videos oder Nachrichten gibt.</p><p class="fehler" role="alert">${h(pushText)}</p><button type="button" class="knopf" data-push="an">Mitteilungen einschalten</button><button type="button" class="link" data-push="spaeter">Nicht jetzt</button></div>`;
function pushZeile() {
  if (!pushGeht() || pushFrage()) return "";
  const [satz, art, knopf] = pushAn() ? ["Mitteilungen sind auf diesem Gerät eingeschaltet.", "aus", "Ausschalten"] : Notification.permission === "denied" ? ["Mitteilungen sind gesperrt. Erlauben könnt ihr sie in den Einstellungen des Geräts unter „Mitteilungen“, „Thailand 2027“."] : ["Mitteilungen sind aus.", "an", "Einschalten"];
  return `<p class="leise klein bescheid-zeile">${satz} ${pushText ? `<b role="alert">${h(pushText)}</b> ` : ""}${art ? `<button type="button" class="link" data-push="${art}">${knopf}</button>` : ""}</p>`;
}
const hoechstens = (p, ms) => Promise.race([p, new Promise((_, nein) => setTimeout(() => nein(new Error("dauert zu lange")), ms))]);
const pushAbo = async () => { const r = await navigator.serviceWorker.ready; return r.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64((I.push + "=").replace(/-/g, "+").replace(/_/g, "/")) }); };
function pushMerken(abo) {                                                             // sofort melden, nicht erst morgen
  const j = abo?.toJSON(), s = j ? [j.endpoint, j.keys.p256dh, j.keys.auth] : null; if (JSON.stringify(s) === JSON.stringify(gast.s || null)) return;
  if (s) gast.s = s; else delete gast.s; delete gast.m; speicher.setz("gast", gast); gastMelden();
}
async function pushKlick(art) {
  pushText = "";
  try {
    if (art === "spaeter") { gast.spaeter = 1; speicher.setz("gast", gast); }
    else if (art === "aus") { const r = await navigator.serviceWorker.ready; await (await r.pushManager.getSubscription())?.unsubscribe(); gast.spaeter = 1; pushMerken(null); }
    else if (await Notification.requestPermission() === "granted") pushMerken(await hoechstens(pushAbo(), 25000));
  } catch { pushText = "Das hat gerade nicht geklappt. Bitte später noch einmal versuchen."; }
  neuZeichnen();
}
async function pushPruefen() {                                                         // Adresse kann sich ändern, Erlaubnis kann entzogen werden
  if (!pushGeht() || !gast.s) return;
  try { const r = await navigator.serviceWorker.ready; pushMerken(Notification.permission === "granted" ? await r.pushManager.getSubscription() || await pushAbo() : null); } catch { /* beim nächsten Öffnen */ }
}

/* ---------- Fotos: erst laden, wenn sie ins Bild kommen, und danach auf dem Gerät behalten ---------- */
const bilder = new Map();
async function fotoAdresse(id) {
  if (bilder.has(id)) return bilder.get(id);
  const f = T.fotos.find(f => f.i === id); if (f?.v) return f.v;                       // nur in der Vorschau
  const A = I.tagebuch, u = `${A.roh}fotos/${id}.bin`, lager = await caches.open("familienfotos").catch(() => null);
  let r = await lager?.match(u);
  if (!r) { r = await fetch(u); if (!r.ok) throw new Error("Foto fehlt"); await lager?.put(u, r.clone()).catch(() => { }); }
  const roh = new Uint8Array(await r.arrayBuffer()), k = await crypto.subtle.importKey("raw", b64(A.geheim), "AES-GCM", false, ["decrypt"]);
  const a = URL.createObjectURL(new Blob([await crypto.subtle.decrypt({ name: "AES-GCM", iv: roh.slice(0, 12) }, k, roh.slice(12))], { type: "image/jpeg" }));
  bilder.set(id, a); return a;
}
/* Videos liegen in mehreren Teilen. Geholt werden sie erst beim Antippen, danach bleiben sie auf dem Gerät. */
const filme = new Map();
async function videoAdresse(id, teile, melde) {
  if (filme.has(id)) return filme.get(id);
  const A = I.tagebuch, lager = await caches.open("familienfotos").catch(() => null), k = await crypto.subtle.importKey("raw", b64(A.geheim), "AES-GCM", false, ["decrypt"]), l = [];
  for (let i = 1; i <= teile; i++) {
    melde(Math.round((i - 1) / teile * 100)); const u = `${A.roh}fotos/${id}.${i}.bin`; let r = await lager?.match(u);
    if (!r) { r = await fetch(u); if (!r.ok) throw new Error("Teil fehlt"); await lager?.put(u, r.clone()).catch(() => { }); }
    const roh = new Uint8Array(await r.arrayBuffer()); l.push(await crypto.subtle.decrypt({ name: "AES-GCM", iv: roh.slice(0, 12) }, k, roh.slice(12)));
  }
  const a = URL.createObjectURL(new Blob(l, { type: "video/mp4" })); filme.set(id, a); return a;
}
const videoZeit = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`, filmMarke = m => m ? ` data-film="${videoZeit(m[1])}"` : "";
const medien = l => { const v = l.filter(x => x.m).length, f = l.length - v; return [f && (f === 1 ? "Ein Foto" : f + " Fotos"), v && (v === 1 ? (f ? "ein Video" : "Ein Video") : v + " Videos")].filter(Boolean).join(" und "); };
const arten = l => l.every(x => x.m) ? (l.length === 1 ? "Video" : "Videos") : l.some(x => x.m) ? "Fotos und Videos" : l.length === 1 ? "Foto" : "Fotos";
/* Was seit dem letzten Besuch der Seite dazukam: Zahl am Menüpunkt, dort ein kleines „neu“ am Bild. Beim allerersten Mal gilt nichts als neu. */
let neuDa = new Set();
const ungesehen = () => { const g = speicher.lies("gesehen"); return g ? T.fotos.filter(f => !g.includes(f.i)) : []; };
const alsGesehen = (ids = T.fotos.map(f => f.i)) => { const g = speicher.lies("gesehen") || []; if (!speicher.lies("gesehen") || ids.some(i => !g.includes(i))) speicher.setz("gesehen", [...new Set([...g, ...ids])]); };
const waechter = "IntersectionObserver" in window ? new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) { waechter.unobserve(e.target); fotoLaden(e.target); } }), { rootMargin: "400px" }) : null;
const fotoLaden = img => { img.onload = () => img.closest("button").classList.toggle("hoch", img.naturalHeight > img.naturalWidth); fotoAdresse(img.dataset.foto).then(a => { img.src = a; }).catch(() => { img.closest("button").classList.add("fehlt"); }); };
const punkte = d => [...tagVon(d).programm.filter(p => !T.aus.includes(p.i)), ...T.eintraege.filter(e => e.d === d).map(e => ({ i: e.i, z: e.z || "", t: e.t, eigen: true, de: deutscheZeit(d, e.z || "") }))].sort((a, b) => rang(a.z) - rang(b.z));
const zeitText = z => /^\d\d:\d\d$/.test(z) ? z + " Uhr" : z;
/* Fotos eines Tages nach Programmpunkten, in der Reihenfolge des Tages. Ohne Punkt stehen sie am Schluss. */
function gruppen(d) {
  const l = T.fotos.filter(f => f.d === d), P = punkte(d), da = new Set(P.map(p => p.i));
  return [...P.map(p => ({ p, l: l.filter(f => f.p === p.i) })), { p: null, l: l.filter(f => !da.has(f.p)) }].filter(g => g.l.length);
}
const fotosZu = p => T.fotos.filter(f => f.p && f.p === p.i);
const alleFotos = () => I.tage.flatMap(t => gruppen(t.d).flatMap(g => g.l.map(f => ({ ...f, punkt: g.p }))));
const fotoRaster = (l, mitText = true) => l.length ? `<div class="fotos${["", " eins", " zwei"][l.length] || ""}">${l.map(f => `<figure${neuDa.has(f.i) ? ' class="neu"' : ""}><button type="button"${filmMarke(f.m)} data-gross="${h(f.i)}" aria-label="${neuDa.has(f.i) ? "Neu: " : ""}${h(f.b || (f.m ? "Video vom " : "Foto vom ") + langDatum(f.d))}, ${f.m ? "ansehen" : "groß ansehen"}"><img data-foto="${h(f.i)}" alt=""></button>${mitText && f.b ? `<figcaption>${h(f.b)}</figcaption>` : ""}</figure>`).join("")}</div>` : "";

/* Daumen hoch: ein Antippen, noch eins nimmt ihn zurück. Steht im eigenen Eintrag der Gästeliste, nur die Reisenden sehen, von wem er kommt. Ohne Netz geht er beim nächsten Nachsehen raus */
const DAUMEN = '<svg class="daumen" viewBox="0 0 24 24" aria-hidden="true"><path d="M7.500 10.800 11.300 3.200c1.700 0 2.700 1.100 2.700 2.700v3.300h4.600c1.400 0 2.400 1.200 2.100 2.600l-1.300 6.500c-.2 1-1.100 1.700-2.100 1.700H7.500zM3.300 10.800h4.200V20H3.300z"/></svg>';
const daumenKnopf = id => { if (!I.gaeste || !gast) return ""; const an = !!gast.h?.includes(id); return `<button type="button" class="mag" data-daumen="${h(id)}" aria-pressed="${an}">${DAUMEN}<span>${an ? "Gefällt dir" : "Gefällt mir"}</span></button>`; };
let daumenWarten = 0;
function daumenKlick(b) {
  const id = b.dataset.daumen, an = !gast.h?.includes(id); gast.h = an ? [...(gast.h || []), id] : gast.h.filter(x => x !== id); delete gast.m; speicher.setz("gast", gast);
  b.setAttribute("aria-pressed", an); b.querySelector("span").textContent = an ? "Gefällt dir" : "Gefällt mir"; clearTimeout(daumenWarten); daumenWarten = setTimeout(gastMelden, 1200);
}
/* Ein Foto groß: Beschriftung darunter, weiter mit Pfeil, Wischen oder Tastatur */
function grossFenster() {
  const D = document.createElement("dialog"); let von = null; D.className = "gross"; D.tabIndex = -1; document.body.append(D);
  const blaettern = weiter => D.querySelector(weiter ? "[data-weiter]" : "[data-zurueck]").click();
  D.addEventListener("touchstart", e => { von = e.touches.length === 1 && !e.target.closest("video") && !(visualViewport?.scale > 1.05) ? [e.touches[0].clientX, e.touches[0].clientY] : null; }, { passive: true });
  D.addEventListener("touchend", e => { if (!von) return; const x = e.changedTouches[0].clientX - von[0], y = e.changedTouches[0].clientY - von[1]; von = null; if (Math.abs(x) > 45 && Math.abs(x) > 1.5 * Math.abs(y)) blaettern(x < 0); });
  D.addEventListener("keydown", e => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); blaettern(e.key === "ArrowRight"); } });
  D.addEventListener("close", () => { D.querySelector("video")?.pause(); zahlNeu(); if (veraltet) { veraltet = false; neuZeichnen(); } });
  return D;
}
function grossZeigen(id) {
  const l = alleFotos(), i = l.findIndex(f => f.i === id); if (i < 0) return; if (speicher.lies("gesehen")) alsGesehen([id]);
  const D = $("dialog.gross") || grossFenster(), f = l[i], ort = ortVon(tagVon(f.d).ort), wann = [langDatum(f.d), f.punkt?.z && zeitText(f.punkt.z)].filter(Boolean).join(", ");
  const titel = f.b || f.punkt?.t || wann, dazu = [f.b && f.punkt?.t, titel !== wann && wann, ort?.name].filter(Boolean).join(" · ").replace(/(\d\.) (?=[A-Z])/g, "$1\u00a0").replace(/ Uhr/g, "\u00a0Uhr");
  const pfeil = (n, name, text, zeichen) => `<button type="button" data-${name} data-gross="${h(l[n]?.i || "")}"${l[n] ? "" : " disabled"} aria-label="${text}">${zeichen}</button>`;
  D.innerHTML = `${f.m ? `<video controls playsinline aria-label="${h(titel)}"></video>` : `<img alt="${h(titel)}">`}<div class="unter"><p class="titel">${h(titel)}</p>${dazu ? `<p>${h(dazu)}</p>` : ""}${f.m ? '<p class="laden" role="status">Video wird geladen …</p>' : ""}${daumenKnopf(id)}</div><div class="leiste2">${pfeil(i - 1, "zurueck", "Voriges Bild", "‹")}<span>${i + 1} von ${l.length}</span>${pfeil(i + 1, "weiter", "Nächstes Bild", "›")}</div><button type="button" class="zu" data-zu aria-label="Schließen">×</button>`;
  const bild = D.querySelector("img, video"); fotoAdresse(id).then(a => { bild[f.m ? "poster" : "src"] = a; }).catch(() => { if (!f.m) D.querySelector(".titel").textContent = "Dieses Foto lässt sich gerade nicht laden."; });
  if (f.m) { const s = D.querySelector(".laden"); videoAdresse(id, f.m[0], n => { s.textContent = `Video wird geladen … ${n} %`; }).then(a => { s.remove(); if (bild.isConnected && D.open) { bild.src = a; bild.play().catch(() => { }); } }).catch(() => { s.textContent = "Das Video lässt sich gerade nicht laden."; }); }
  [l[i + 1], l[i - 1]].forEach(n => { if (n) fotoAdresse(n.i).catch(() => { }); });          // Nachbarn schon holen, damit Blättern nicht wartet
  if (!D.open) D.showModal(); D.focus();                                                // Fokus aufs Fenster: kein Rahmen um den Pfeil, Pfeiltasten gehen weiter
}

/* ---------- Seiten ---------- */
/* Wie in unserer App: Der Link oben links führt dorthin zurück, wo man herkam. Das feste Ziel gilt nur ohne Vorgänger */
const seitenName = ziel => { const [, s = "heute", a] = ziel.split("/"); return s === "heute" ? (tagVon(a) ? kurzDatum(a) : "Heute") : s === "orte" && ortVon(a) ? ortVon(a).name : WEGE.find(w => w[0] === s)?.[1] || "Zurück"; };
const zurueckLink = fest => { const v = fest && history.state?.von; return !fest ? "" : `<a class="zurueck" href="${h(v || fest[1])}"${v ? " data-zurueck" : ""}>‹ ${h(v ? seitenName(v) : fest[0])}</a>`; };
const kopf = (titel, text = "", zurueck = null, ueber = "") => `<header class="kopf"><div class="breite">${zurueckLink(zurueck)}${ueber ? `<p class="ueber">${h(ueber)}</p>` : ""}<h1>${h(titel)}</h1>${text ? `<p>${h(text)}</p>` : ""}</div></header>`;
const leiste = (d, heute) => `<nav class="tage" aria-label="Tage">${I.tage.map(t => { const x = new Date(zeitMs(t.d)); return `<a href="#/heute/${t.d}" style="${farbe(t.ort)}"${t.d === d ? ' aria-current="date"' : ""}${t.d === heute ? ' class="heute"' : ""}>${TAG[x.getUTCDay()]}<b>${x.getUTCDate()}</b></a>`; }).join("")}</nav>`;
const nachrichten = d => punkte(d).filter(p => p.eigen && !p.z).map(p => `<div class="notiz"><p>${h(p.t)}</p>${fotoRaster(fotosZu(p))}</div>`).join("");
function programm(tag) {
  const l = punkte(tag.d).filter(p => !p.eigen || p.z);
  if (!l.length) return `<p class="leise">Der Plan für diesen Tag ändert sich gerade. Sobald es etwas Neues gibt, steht es hier.</p>`;
  return `<ol class="ablauf">${l.map(p => { const fest = /^\d\d:\d\d$/.test(p.z); return `<li${p.eigen ? ' class="eigen"' : ""}><time>${h(p.z)}${fest ? `<small>${p.de ? "deutsche Zeit" : `bei euch ${beiEuch(p.z)}`}</small>` : ""}</time><div>${p.eigen ? '<small class="marke ja">von uns ergänzt</small>' : ""}<h3>${h(p.t)}</h3>${p.x ? `<p>${h(p.x)}</p>` : ""}${p.k || p.l ? `<div class="fuss">${kLink(p.k)}${p.l ? verweis(p.l[0], p.l[1]) : ""}</div>` : ""}${fotoRaster(fotosZu(p))}</div></li>`; }).join("")}</ol>`;
}
function seiteTag(arg) {
  const heute = datum(jetzt()), erster = I.tage[0].d, letzter = I.tage.at(-1).d, vorher = heute < erster, nachher = heute > letzter;
  if (!tagVon(arg) && (vorher || nachher)) return vorher ? seiteVorher(heute) : seiteNachher();
  const tag = tagVon(arg) || tagVon(heute), ort = ortVon(tag.ort), da = new Set(punkte(tag.d).map(p => p.i)), fotos = T.fotos.filter(f => f.d === tag.d && !da.has(f.p));
  return `${kopf(tag.titel, tag.text, null, `${langDatum(tag.d)}${ort ? ", " + ort.name : ""}`)}${leiste(tag.d, heute)}<main class="breite">
    ${tag.d === heute ? uhrzeile() + pushFrage() : ""}${nachrichten(tag.d)}<div class="spalten"><div><h2>${tag.d === heute ? "Heute" : tag.d < heute ? "Das war geplant" : "Geplant"}</h2>${programm(tag)}</div>
    <div>${fotos.length ? `<h2>${arten(fotos)} vom Tag</h2>${fotoRaster(fotos)}` : ""}
    ${ort ? `<h2>Hier schlafen wir</h2><div class="karte"><h3>${h(ort.hotel ? ort.hotel[0] : "Steht noch nicht fest")}</h3><p class="leise">${h(ort.name)}, ${spanne(ort)}</p>${ort.hotel ? `<p class="fuss">${kLink(ort.hotel[1])}</p>` : ""}</div><p class="fuss">${verweis(`Was es ${ort.name.startsWith("Koh") ? "auf" : "in"} ${ort.name} alles gibt`, "#/orte/" + ort.id)}</p>` : ""}</div></div>${tag.d === heute ? pushZeile() : ""}</main>`;
}
const uhrzeile = () => `<p class="uhrzeile">In Thailand ist jetzt <b id="thaizeit">${h(thaiJetzt())} Uhr</b>.</p>`;
const WEGE = [["heute", "Heute", "Was wir an einem Tag vorhaben. Oben könnt ihr jeden Tag antippen."], ["reise", "Reiseplan", "Alle Stationen und Tage, mit Karte."], ["fotos", "Fotos & Videos", "Alles von unterwegs, nach Tagen und Erlebnissen geordnet."], ["orte", "Sehenswertes", "Was es an unseren Stationen noch alles gibt."]];
function seiteVorher(heute) {
  const n = Math.round((zeitMs(I.tage[0].d) - zeitMs(heute)) / TAGMS);
  return `${kopf(n === 1 ? "Morgen geht es los" : `Noch ${n} Tage`, I.meta.gruss, null, "Schön, dass ihr dabei seid")}${leiste("", heute)}<main class="breite">${uhrzeile()}${pushFrage()}
    <h2>So findet ihr euch zurecht</h2><ul class="liste">${WEGE.map(([z, t, x]) => `<li><a href="#/${z === "heute" ? "heute/" + I.tage[0].d : z}"><span class="mitte"><b>${t}</b><span class="leise">${x}</span></span></a></li>`).join("")}</ul>
    <p class="leise" style="margin-top:18px">Pläne können sich unterwegs ändern. Was wir neu eintragen, erscheint hier von selbst.</p>${pushZeile()}</main>`;
}
const seiteNachher = () => `${kopf("Wir sind wieder da", "Danke, dass ihr mitgereist seid.")}${leiste("", "")}<main class="breite">${T.fotos.length ? `<h2>${arten(T.fotos)} der Reise</h2>${alben()}` : `<p style="margin-top:22px">${verweis("Zum Reiseplan", "#/reise")}</p>`}</main>`;
function seiteReise() {
  const da = ortVon(tagVon(datum(jetzt()))?.ort), zeile = t => `<li><a href="#/heute/${t.d}"><span class="mitte tagesreihe"><span class="leise tab">${kurzDatum(t.d)}</span><b>${h(t.titel)}</b></span></a></li>`;
  return `${kopf("Reiseplan", "Sechs Orte in neunzehn Tagen. Tippt auf einen Tag, um mehr zu sehen.")}<div class="baender" aria-hidden="true">${I.orte.map(o => `<i style="${farbe(o.id)};flex:${o.naechte}"></i>`).join("")}</div><main class="breite spalten karte-links"><div><div style="height:18px"></div>${landkarte()}<p class="klein leise" style="margin-top:8px">${da ? `Gerade sind wir ${da.name.startsWith("Koh") ? "auf" : "in"} ${h(da.name)}, das ist der ausgefüllte Punkt. ` : ""}Tippt auf einen Ort, um zu sehen, was es dort gibt.</p></div>
    <div><section class="etappe" style="--b:var(--o-0)"><h2><span class="band"></span>Anreise</h2><ul class="liste">${I.tage.filter(t => !t.ort).map(zeile).join("")}</ul></section>
    ${I.orte.map(o => `<section class="etappe" style="${farbe(o.id)}"><h2><a href="#/orte/${o.id}"><span class="band"></span>${h(o.name)}</a></h2><p>${h(o.satz)}</p><p class="leise"><span class="tab">${spanne(o)}</span>${o.hotel ? `, ${h(o.hotel[0])}` : ""}</p><ul class="liste">${I.tage.filter(t => t.ort === o.id).map(zeile).join("")}</ul></section>`).join("")}</div></main>`;
}
/* Fotoseite: je Tag ein Album, darin je Programmpunkt eine Gruppe. Ein einzelnes Bild steht neben seinem Text. */
function gruppe({ p, l }) {
  const allein = l.length === 1, text = allein && l[0].b;
  return `<div class="gruppe${allein ? " allein" : ""}"><div class="text">${p?.z ? `<time>${h(zeitText(p.z))}</time>` : ""}<h3>${h(p ? p.t : "Unterwegs")}</h3>${text ? `<p>${h(text)}</p>` : ""}</div>${fotoRaster(l, !allein)}</div>`;
}
const albumTage = () => I.tage.filter(t => T.fotos.some(f => f.d === t.d)).reverse();
const alben = () => albumTage().map(t => `<section class="album" id="album-${t.d}" style="${farbe(t.ort)}"><header><h2>${h(langDatum(t.d))}</h2><p><span class="band"></span>${h(ortVon(t.ort)?.name || "Anreise")}<a href="#/heute/${t.d}">Tagesplan</a></p></header>${gruppen(t.d).map(gruppe).join("")}</section>`).join("");
function seiteFotos() {
  const tage = albumTage(), n = T.fotos.length;
  const sprung = tage.length > 1 ? `<nav class="tage" aria-label="Zu einem Tag springen">${tage.map(t => { const x = new Date(zeitMs(t.d)); return `<a href="#/fotos" data-album="${t.d}" style="${farbe(t.ort)}">${TAG[x.getUTCDay()]}<b>${x.getUTCDate()}</b></a>`; }).join("")}</nav>` : "";
  return `${kopf("Fotos & Videos", n ? `${medien(T.fotos)} von unterwegs${tage.length > 1 ? ", die neuesten Tage oben" : ""}. ${T.fotos.some(f => f.m) ? "Zum Ansehen" : "Zum Vergrößern"} antippen.` : "")}${sprung}<main class="breite">${alben() || `<p style="margin-top:24px">Noch ist hier nichts zu sehen. Sobald wir Fotos oder Videos hochladen, erscheinen sie hier.</p>`}</main>`;
}
const ART = { Strand: "Strände", Ausflug: "Ausflüge", Aussicht: "Schöne Aussichten", Essen: "Essen und Trinken", Abend: "Am Abend" };
const kurzName = e => e.name.split(",")[0];
const vorschau = l => { const n = l.map(kurzName); return n.length > 3 ? `${n[0]}, ${n[1]} und ${n.length - 2} weitere` : n.length > 1 ? `${n.slice(0, -1).join(", ")} und ${n.at(-1)}` : n[0]; };
const orteListe = () => `${kopf("Sehenswertes", "Was es an unseren Stationen noch alles gibt.")}<main class="breite"><div style="height:10px"></div><ul class="liste">${I.orte.map(o => `<li><a href="#/orte/${o.id}"><span class="band" style="${farbe(o.id)};margin:0;height:52px;width:8px"></span><span class="mitte"><b>${h(o.name)}</b><span class="leise">${h(o.lockt)}</span></span></a></li>`).join("")}</ul></main>`;
function seiteOrte(id) {
  const o = ortVon(id); if (!o) return orteListe();
  const stelle = e => { const t = tagVon(e.tage[0]), i = t?.programm.findIndex(p => p.k === e.karte) ?? -1; return i >= 0 ? i + 11 : t?.titel === kurzName(e) ? 10 : 99; };      // am selben Tag in der Reihenfolge des Tagesplans
  const rang = e => e.oft ? "0" : e.tage.length ? e.tage[0] + stelle(e) : "9";
  const fest = o.tipps.filter(e => e.plan).sort((a, b) => rang(a).localeCompare(rang(b))), rest = o.tipps.filter(e => !e.plan), bilderHier = alleFotos().filter(f => tagVon(f.d).ort === id);
  const wann = e => e.oft ? "immer wieder" : e.tage.length ? kurzDatum(e.tage[0]) : "vielleicht";
  const tipp = e => `<li><h3>${h(e.name)}</h3>${e.plan ? `<p><span class="marke ja">Haben wir vor, ${wann(e)}</span></p>` : ""}<p>${h(e.text)}</p><p class="fuss">${kLink(e.karte)}${e.plan && e.tage.length ? verweis("Tagesplan", "#/heute/" + e.tage[0]) : ""}</p></li>`;
  const gruppe = ([k, titel]) => { const vor = fest.filter(e => e.kat === k), l = [...vor, ...rest.filter(e => e.kat === k)]; return l.length ? `<details class="reihe rubrik"><summary><span class="mitte"><b>${titel}</b><small>${h(vorschau(l))}</small>${vor.length ? `<small class="ja">${vor.length === l.length ? (l.length === 1 ? "Haben wir vor" : "Haben wir alles vor") : `${vor.length} davon haben wir vor`}</small>` : ""}</span></summary><ul class="raster tipps">${l.map(tipp).join("")}</ul>${l.length > 2 ? `<button type="button" class="link zuklappen" data-zuklappen>${titel} zuklappen</button>` : ""}</details>` : ""; };
  return `${kopf(o.name, o.satz, ["Sehenswertes", "#/orte"], spanne(o))}<div class="baender" aria-hidden="true"><i style="${farbe(id)};flex:1"></i></div><main class="breite" style="${farbe(id)}">
    ${bilderHier.length ? `<h2>Unsere Fotos von hier</h2>${fotoRaster(bilderHier.slice(-3).reverse(), false)}${bilderHier.length > 3 ? `<p class="fuss">${verweis(`Alle ${medien(T.fotos)} ansehen`, "#/fotos")}</p>` : ""}` : ""}
    <h2>Das gibt es hier</h2><p class="leise">Was wir vorhaben, ist <span class="marke ja">grün</span> markiert.</p><div class="gruppe-auf">${Object.entries(ART).map(gruppe).join("")}</div></main>`;
}

/* ---------- Navigation ---------- */
const SYM = {
  heute: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.6M12 18.9v2.6M2.5 12h2.6M18.900 12h2.600M5.300 5.300l1.800 1.800M16.900 16.900l1.800 1.800M18.700 5.300l-1.800 1.800M7.100 16.900l-1.800 1.800"/>',
  reise: '<circle cx="6" cy="18.500" r="2.600"/><circle cx="18" cy="5.500" r="2.600"/><path d="M8.600 18.500H15a3.300 3.300 0 0 0 0-6.600H9a3.200 3.200 0 0 1 0-6.400h6.400"/>',
  fotos: '<path d="M4 7.500h3.500L9 5h6l1.500 2.500H20v11.500H4z"/><circle cx="12" cy="13" r="3.500"/>',
  orte: '<path d="M12 3.200l2.700 5.500 6.100.900-4.400 4.300 1 6.100L12 17.100l-5.400 2.900 1-6.100-4.400-4.300 6.100-.900z"/>',
};
const SEITEN = { heute: seiteTag, reise: seiteReise, fotos: seiteFotos, orte: seiteOrte };
let gezeichnet = "", hoch = false;
function zeigen(ev) {
  const war = ev && history.state;                       // gesetzt: über Zurück hierher gekommen, dann dieselbe Stelle zeigen
  if (ev && !war) history.replaceState(hoch ? {} : { von: new URL(ev.oldURL).hash || "#/heute" }, "");
  hoch = false; mitUebergang(() => malen(ev, war), ev && new URL(ev.oldURL).hash);
}
function malen(ev, war) {
  const [, s = "heute", arg] = (location.hash || "#/heute").split("/"), seite = SEITEN[s] ? s : "heute"; gezeichnet = datum(jetzt());
  if (seite !== "fotos" || ev) neuDa = new Set(); if (seite === "fotos") { ungesehen().forEach(f => neuDa.add(f.i)); alsGesehen(); } const neu = ungesehen().length;
  document.body.innerHTML = `${SEITEN[seite](arg)}<nav class="leiste" aria-label="Bereiche"><div>${WEGE.map(([id, t]) => `<a href="#/${id}"${id === seite ? ' aria-current="page"' : ""}${id === "fotos" && neu ? ` aria-label="${h(t)}, ${neu} neu"` : ""}><span class="sym"><svg viewBox="0 0 24 24" aria-hidden="true">${SYM[id]}</svg>${id === "fotos" && neu ? `<i>${neu > 99 ? "99+" : neu}</i>` : ""}</span>${h(t)}</a>`).join("")}</div></nav>`;
  if (war?.auf) document.querySelectorAll("details").forEach((d, i) => { d.open = !!war.auf[i]; });
  if (ev) scrollTo(0, war?.y || 0);
  const t = $(".tage [aria-current]"); if (t) t.parentElement.scrollLeft = t.offsetLeft - t.parentElement.clientWidth / 2 + 25;
  document.querySelectorAll("img[data-foto]").forEach(i => waechter ? waechter.observe(i) : fotoLaden(i));
}
function zahlNeu() { const n = ungesehen().length, i = $(".leiste .sym i"); if (i) { const k = i.closest("a"); if (n) { i.textContent = n > 99 ? "99+" : n; k.setAttribute("aria-label", `Fotos & Videos, ${n} neu`); } else { i.remove(); k.removeAttribute("aria-label"); } } }     // nach dem Ansehen eines einzelnen Bildes
function neuZeichnen() {
  const y = scrollY, offen = [...document.querySelectorAll("details")].map(d => d.open); zeigen();
  document.querySelectorAll("details").forEach((d, i) => { d.open = !!offen[i]; }); scrollTo(0, y);
}
addEventListener("click", e => {
  const a = e.target.closest("a[data-album]"); if (a) { e.preventDefault(); document.getElementById("album-" + a.dataset.album)?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" }); return; }
  const l = e.target.closest('a[href^="#/"]');
  if (l) { if ("zurueck" in l.dataset) { e.preventDefault(); richtung = "zurueck"; return history.back(); } richtung = wohin(l); hoch = l.classList.contains("zurueck"); history.replaceState({ ...history.state, y: scrollY, auf: [...document.querySelectorAll("details")].map(d => d.open) }, ""); return; }
  const b = e.target.closest("button"); if (!b) return;
  if ("zuklappen" in b.dataset) { const d = b.closest("details"); if (d.getBoundingClientRect().top < 0) d.scrollIntoView(); klappen(d, false); d.querySelector("summary").focus({ preventScroll: true }); return; }
  if (b.dataset.daumen) return daumenKlick(b);
  if (b.dataset.gross) grossZeigen(b.dataset.gross);
  if ("zu" in b.dataset) b.closest("dialog").close();
  if (b.dataset.push) { b.disabled = true; if (b.dataset.push === "an") b.textContent = "Einen Moment …"; pushKlick(b.dataset.push); }
});
function los(inhalt) {
  I = inhalt; document.title = I.meta.titel; gast = gast || speicher.lies("gast"); if (I.gaeste && !gast) return namenFragen(() => los(inhalt));
  T = sauber(window.VORSCHAU_TAGEBUCH || speicher.lies("tagebuch"));
  history.scrollRestoration = "manual"; addEventListener("hashchange", zeigen); zeigen(); tagebuchHolen(); gastMelden(); pushPruefen();
  navigator.serviceWorker?.addEventListener("message", e => { if (!e.data?.ziel) return; if ($("dialog[open]")) $("dialog[open]").close(); location.hash = e.data.ziel; tagebuchHolen(); });
  const nachsehen = () => { if (document.hidden) return; if (datum(jetzt()) !== gezeichnet) neuZeichnen(); tagebuchHolen(); gastMelden(); };
  document.addEventListener("visibilitychange", nachsehen); addEventListener("online", nachsehen); setInterval(nachsehen, 150000);
  setInterval(() => { const z = $("#thaizeit"); if (z && !document.hidden) z.textContent = thaiJetzt() + " Uhr"; }, 15000);
}
starten();
