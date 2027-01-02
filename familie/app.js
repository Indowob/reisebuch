"use strict";
let I = null;

/* ---------- Tiere: ein Bild für jeden, der mitliest ----------
   Jedes Tier ist eine kleine Zeichnung (100 × 100), rund ausgeschnitten wird per CSS. [Name, Satz, Hintergrund, Zeichnung] */
const TIERE = (() => {
  const T = "#1d2529", beide = s => `${s}<g transform="translate(100 0) scale(-1 1)">${s}</g>`;
  const kreis = (x, y, r, f, mehr = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${mehr}/>`, oval = (x, y, a, b, f, mehr = "") => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${mehr}/>`;
  const form = (d, f, mehr = "") => `<path d="${d}" fill="${f}" ${mehr}/>`, strich = (d, f = T, w = 2.2, mehr = "") => `<path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${mehr}/>`;
  const auge = (x, y, r = 3.6) => kreis(x, y, r, T) + kreis(x + r * .34, y - r * .36, r * .36, "#fff"), augen = (d, y, r) => auge(50 - d, y, r) + auge(50 + d, y, r);
  const mund = (y, b = 7, f = T) => strich(`M${50 - b} ${y}q${b} ${b} ${2 * b} 0`, f), wangen = (d, y, f = "#ff7f6b") => oval(50 - d, y, 4.6, 3, f, 'opacity=".45"') + oval(50 + d, y, 4.6, 3, f, 'opacity=".45"');
  const rumpf = f => form("M10 106c0-22 16-32 40-32s40 10 40 32z", f);
  const bluete = (x, y, g, f = "#fff", m = "#ffc83d") => `<g transform="translate(${x} ${y}) scale(${g})">${[0, 72, 144, 216, 288].map(w => `<ellipse cx="0" cy="-4.600" rx="3.200" ry="4.600" fill="${f}" transform="rotate(${w})"/>`).join("")}<circle r="2.400" fill="${m}"/></g>`;
  const hemd = (f, blume, mitte = "#fff") => rumpf(f) + [[22, 92, .8], [34, 83, .7], [33, 97, .65], [78, 92, .8], [66, 83, .7], [68, 97, .65]].map(([x, y, g]) => bluete(x, y, g, blume, mitte)).join("") + form("M40 74l10 15 10-15c-6-2-14-2-20 0z", "#fff", 'opacity=".9"') + form("M39 73l-5 6 9 7 7 3zM61 73l5 6-9 7-7 3z", f, 'stroke="rgba(0,0,0,.18)" stroke-width="1"');
  const sonnenbrille = (y, d = 11, f = T, glas = "#33424a") => strich(`M${50 - d - 9} ${y - 3}h${2 * d + 18}`, f, 3) + [-1, 1].map(s => `<rect x="${50 + s * d - 8.5}" y="${y - 5}" width="17" height="12.500" rx="5.500" fill="${glas}" stroke="${f}" stroke-width="2"/>` + strich(`M${50 + s * d - 3.5} ${y - 1}l-2 4`, "#fff", 1.800, 'opacity=".75"')).join("");
  const strohhut = (y, band = "#e5533d") => oval(50, y, 28, 6.500, "#e3b75f") + form(`M34 ${y - 1}c0-16 6-19 16-19s16 3 16 19c-8 4-24 4-32 0z`, "#f2cf83") + form(`M34 ${y - 5}c9 4 23 4 32 0v5c-8 4-24 4-32 0z`, band) + oval(50, y + 1.500, 28, 5.500, "#f2cf83", `clip-path="inset(50% 0 0 0)"`);
  const kette = () => [[24, 82], [31, 87.500], [40, 91], [50, 92.500], [60, 91], [69, 87.500], [76, 82]].map(([x, y], i) => bluete(x, y, .95, ["#ff7fa5", "#fff", "#ffb648"][i % 3], i % 3 === 2 ? "#e5533d" : "#ffc83d")).join("");
  return {
    elefant: ["Elefant", "Vergisst keinen einzigen Reisetag.", "#bfe5ea", hemd("#2c7fb8", "#ffe08a", "#e5533d") + beide(form("M34 34C14 14 1 30 4 47c2 15 16 21 30 13z", "#8ea2b2") + form("M31 38C18 25 9 34 11 47c2 9 11 13 20 8z", "#efb9bf")) + form("M50 21c16 0 24 11 24 25S64 70 50 70 26 60 26 46s8-25 24-25z", "#a9bac7")
      + strich("M50 54c0 16 1 27 11 28 9 1 11-6 10-12", "#a9bac7", 12) + strich("M45 63.500q5 2 10 0M46 71.500q5 1 10-1.500M52.500 81q3-3 4.500-7M63.500 87q0-5-.5-9", "#8ea2b2", 1.600) + augen(13, 45, 3.800) + wangen(17, 53) + strohhut(28)],
    tiger: ["Tiger", "Schaut nur ganz zufällig vorbei.", "#cdeac0", oval(50, 73, 12, 9, "#dd8430") + hemd("#d9483b", "#fff", "#ffc83d") + beide(kreis(29, 27, 9, "#f2933a") + kreis(29, 28, 5, "#fff3e2")) + oval(50, 46, 27, 25, "#f59d45") + beide(oval(33, 58, 9, 8, "#fff3e2")) + strich("M50 23v9M42 25l2 7M58 25l-2 7", T, 3.400) + beide(strich("M24.500 42l7 2M24 50l7 0M26.500 58l6-2", T, 3)) + beide(oval(43.500, 60, 8.500, 6.500, "#fff3e2"))
      + form("M45.500 52.500h9q0 4.500-4.500 5.500-4.500-1-4.500-5.500z", "#e8637a") + strich("M50 58v3M43 61.500q3.500 4 7 0 3.500 4 7 0") + sonnenbrille(43)],
    gibbon: ["Gibbon", "Hängt am liebsten mit uns ab.", "#d8efc6", strich("M-2 7q50 7 104-2", "#6aa84f", 4) + form("M14 8q-8 3-9 11 9-1 9-11zM88 7q9 2 11 10-10 0-11-10z", "#7dbb5f") + strich("M76 88C96 70 90 36 84 12", "#7a5943", 9.500) + kreis(84, 10, 6.500, "#f7ecd9") + strich("M80 7v6M84 5.500v7M88 7v6", "#dcc9ab", 1.300) + oval(48, 73, 11, 9, "#64422f") + rumpf("#16919c") + strich("M14 94q36 10 72 0", "#ffe08a", 4) + strich("M37 77q13 9 26 0", "#0f737c", 3)
      + kreis(48, 46, 25, "#7a5943") + form("M48 27c14 0 20 9 20 20S59 67 48 67 28 58 28 47s6-20 20-20z", "#f7ecd9") + form("M40 34c5-2 11-2 16 0 8 1 10 12 6 17-1 8-7 12-14 12s-13-4-14-12c-4-5-2-16 6-17z", "#a87c64") + `<g transform="translate(-2 0)">${kreis(42, 44, 5, "#fff") + kreis(58, 44, 5, "#fff") + auge(42.500, 44.500, 3.200) + auge(57.500, 44.500, 3.200) + strich("M48 51.500h.1M52 51.500h.1", T, 2) + mund(55, 6)}</g>`
      + strich("M22 46C20 12 76 12 74 46", "#22303a", 4.500) + `<rect x="16" y="38" width="10" height="18" rx="5" fill="#ff6b4a"/><rect x="70" y="38" width="10" height="18" rx="5" fill="#ff6b4a"/>`],
    nashornvogel: ["Nashornvogel", "Schaut erst mal von oben.", "#c6e6f2", form("M6 106c0-26 14-34 36-34s34 12 34 34z", "#2b3338") + form("M26 52c-3 16-2 24 2 32 8 5 22 5 29-1 3-8 2-20-1-31z", "#f7e6a8") + kreis(41, 42, 20, "#2b3338") + form("M52 33C72 27 92 42 92 68 82 54 70 51 54 52z", "#f8bd3f") + form("M54 50c12-1 22 2 29 9-10-1-19 2-28 0z", "#e79a2b") + form("M36 25C46 8 78 11 84 42c-10-8-21-10-31-6-6-5-12-8-17-11z", "#f28a2e") + form("M41 24c9-10 27-8 33 3-10-4-22-4-33-3z", "#ffb257")
      + kreis(44, 40, 6.200, "#fff") + auge(45, 40, 4) + strich("M35 32q6-5 13-2", "#2b3338", 0) + form("M20 74c12 9 32 9 42 0l3 8c-14 10-34 10-48 0z", "#d9483b") + form("M24 82l-7 18 9-3 6 7 2-20z", "#c03a2f")],
    gecko: ["Gecko", "Klebt förmlich an der App.", "#e3d6f4", form("M22 106c0-24 10-36 28-36s28 12 28 36z", "#5f9f97") + oval(50, 96, 15, 20, "#d7ecd9") + form("M50 27c20 0 33 9 33 22S68 73 50 73 17 62 17 49s13-22 33-22z", "#6fb3aa") + [[30, 60, 2.600], [24, 51, 2.200], [37, 66, 2], [70, 60, 2.600], [76, 51, 2.200], [63, 66, 2], [44, 46, 1.800], [57, 47, 1.800]].map(([x, y, r]) => kreis(x, y, r, "#f0873a")).join("") + form("M32 30c1-15 9-20 18-20s17 5 18 20c-10-4-26-4-36 0z", "#7a4fb5") + form("M42 27c4-6 12-6 16 0-5-1-11-1-16 0z", "#e3d6f4") + strich("M32 30c10-4 26-4 36 0", "#5f3b93", 3)
      + beide(kreis(28, 38, 10.500, "#6fb3aa") + kreis(28, 38, 8.200, "#ffd34d") + oval(28.500, 38, 2.800, 6, T) + kreis(30, 35, 1.700, "#fff")) + strich("M29 57q21 13 42 0") + strich("M47.500 52h.1M52.500 52h.1", T, 2) + beide([[-6, -6], [0, -9], [6.500, -8], [11, -3]].map(([x, y]) => strich(`M19 88L${19 + x * 1.200} ${88 + y * 1.300}`, "#6fb3aa", 4.800) + kreis(19 + x * 1.300, 88 + y * 1.400, 4, "#a5dcd4")).join("") + kreis(19, 89, 6.500, "#6fb3aa") + strich("M19 92l4 14", "#6fb3aa", 8))],
    bueffel: ["Wasserbüffel", "Lässt sich durch nichts aus der Ruhe bringen.", "#dcefb5", rumpf("#565e69") + beide(form("M35 36C16 38 0 26 6 6c6 13 16 18 32 18z", "#d9c7a5") + strich("M10 17l4-3M16 24l3-4", "#b8a27c", 1.800) + form("M28 42C16 38 10 44 10 50c8 3 15 2 20-2z", "#565e69") + form("M26 44c-6-1-10 1-12 4 5 1 9 1 13-2z", "#d99ba0")) + form("M50 26c16 0 23 9 23 21 0 14-7 30-23 30S27 61 27 47c0-12 7-21 23-21z", "#6b7480") + oval(50, 66, 18, 12, "#99a2ac") + beide(oval(43, 63, 2.600, 3.200, "#4a515a")) + mund(69, 7, "#3a4048") + augen(12.500, 46, 3.700) + wangen(17, 54)
      + form("M22 31L50 6l28 25c-14 6-42 6-56 0z", "#edc66b") + strich("M30 30L50 8l20 22M42 33l8-24 8 24", "#c99a3f", 1.300) + strich("M22 31c14 6 42 6 56 0", "#c99a3f", 2) + kette()],
    schildkroete: ["Meeresschildkröte", "Kommt ganz in Ruhe ans Ziel.", "#a9e2ea", form("M4 84C4 62 24 50 50 50s46 12 46 34v22H4z", "#4d7f45") + strich("M22 62l8 14-10 16M78 62l-8 14 10 16M30 76h40", "#79ab62", 2.500) + form("M28 106c0-18 8-28 22-28s22 10 22 28z", "#f3e2a9") + strich("M34 90h32M33 99h34", "#d9c17c", 1.800) + beide(form("M26 84C12 84 4 92 2 106h20z", "#8cc07a")) + oval(50, 46, 24, 26, "#97cb84") + [[50, 24, 5], [40, 27, 3.600], [60, 27, 3.600]].map(([x, y, r]) => oval(x, y, r, r * .75, "#6fa85e")).join("") + mund(61, 8) + wangen(17, 60)
      + `<rect x="24" y="33" width="52" height="22" rx="10.500" fill="#dff6fb" stroke="#ff5f7e" stroke-width="4.500"/>` + augen(11.500, 44.500, 4) + form("M46 55q4-7 8 0z", "#ff5f7e") + strich("M32 38l-3 6", "#fff", 2.400) + strich("M79 62V16", "#ffd34d", 5.500) + strich("M79 62q-1 7-13 4", "#ffd34d", 4) + strich("M79 16v8", "#ff5f7e", 5.500)],
    clownfisch: ["Clownfisch", "Bringt alle zum Lachen.", "#9bdcec", [[14, 24, 3], [20, 13, 2], [87, 30, 2.600], [82, 17, 1.800]].map(([x, y, r]) => kreis(x, y, r, "#fff", 'opacity=".7"')).join("") + beide(form("M26 60C10 46 2 56 4 70c2 10 14 12 24 4z", "#f4821f") + form("M26 62C15 53 8 59 9 68c5 6 12 6 18 2z", "#ffb15c")) + form("M50 20c22 0 33 16 33 37S70 98 50 98 17 78 17 57s11-37 33-37z", "#f4821f")
      + beide(form("M31 25c-9 8-14 19-14 32 0 14 5 26 14 34 3-10-4-20-4-34s7-22 4-32z", "#fff", `stroke="${T}" stroke-width="2"`)) + beide(kreis(40, 48, 7.500, "#fff") + auge(41, 48.500, 4.800)) + form("M36 62c8 6 20 6 28 0-1 11-7 16-14 16s-13-5-14-16z", "#8f2f1c") + form("M43 73c4-4 10-4 14 0-2 4-5 5-7 5s-5-1-7-5z", "#ff8f8f") + kreis(50, 57, 4.500, "#e5332a") + form("M38 25L52 0l11 24c-8 4-17 4-25 1z", "#7a4fb5") + kreis(52, 2, 4, "#ffd34d") + [[47, 17], [55, 20], [52, 11]].map(([x, y]) => kreis(x, y, 1.900, "#ffd34d")).join("")],
    katze: ["Siamkatze", "Elegant und immer neugierig.", "#f9d4dd", rumpf("#17808c") + form("M38 74c3 9 21 9 24 0-7-3-17-3-24 0z", "#f4e7d2") + [[33, 78], [37.500, 83], [43.500, 86.500], [50, 88], [56.500, 86.500], [62.500, 83], [67, 78]].map(([x, y]) => kreis(x, y, 3, "#fff")).join("") + beide(form("M26 42L24 14l21 13z", "#5c443c") + form("M29 34l-1-13 11 7z", "#e6a0a5")) + oval(50, 48, 27, 23, "#f6ead6") + form("M50 38c10 0 17 8 17 17S59 70 50 70s-17-6-17-15 7-17 17-17z", "#7a5b4e")
      + beide(form("M28 47c3-8 13-8 17 0-4 6-13 6-17 0z", "#fff") + kreis(37, 46.500, 4.600, "#3aa0dd") + oval(37, 46.500, 1.700, 3.800, T) + kreis(38.400, 44.800, 1.300, "#fff") + strich("M28 47c3-8 13-8 17 0", T, 2.200) + strich("M28 47l-4-3", T, 2)) + form("M46.500 54.500h7q0 3.500-3.500 4.500-3.500-1-3.500-4.500z", "#f2a7ac") + strich("M50 59v2.500M44 62q3 3.500 6 0 3 3.500 6 0", "#2d1f1a") + beide(strich("M32 58l-15-2M32 62l-14 3", "#a08a78", 1.400)) + bluete(69, 35, 1.250, "#fff", "#ffb02e")],
    krabbe: ["Krabbe", "Geht gern eigene Wege.", "#fdeabf", form("M0 84q25-7 50-2t50-3v27H0z", "#f2cf8a") + beide(strich("M26 76L12 82 9 92M30 82l-10 8-2 10M36 86l-6 10", "#c93a28", 4.500) + strich("M25 62C12 60 9 52 12 44", "#e8523c", 7)) + form("M12 47C-1 43-2 25 9 18c0 7 2 10 6 12 1-5 3-9 8-12 7 10 2 27-11 29z", "#e8523c") + form("M88 47c13-4 14-22 3-29 0 7-2 10-6 12-1-5-3-9-8-12-7 10-2 27 11 29z", "#e8523c") + beide(strich("M40 50V34", "#e8523c", 5) + kreis(40, 30, 9, "#fff", 'stroke="#e8523c" stroke-width="3"') + auge(41, 31, 4.600))
      + form("M50 46c20 0 31 9 31 20S68 88 50 88 19 78 19 66s11-20 31-20z", "#f0614a") + [[32, 55, 2], [38, 51.500, 1.500], [68, 55, 2], [62, 51.500, 1.500]].map(([x, y, r]) => kreis(x, y, r, "#ff9c84")).join("") + form("M39 66c7 3 15 3 22 0-1 8-6 11-11 11s-10-3-11-11z", "#8f2418") + form("M41 67c6 2 12 2 18 0l-1 3c-5 1-11 1-16 0z", "#fff") + wangen(21, 67, "#b3261a") + form("M43 92l7-4 7 4v-9l-7 4-7-4z", "#1f7f8c") + kreis(50, 87.500, 2.300, "#ffd34d")],
    delfin: ["Delfin", "Schwimmt immer vorneweg.", "#ffe0a8", oval(50, 74, 13, 9, "#4b8db6") + rumpf("#fff") + `<clipPath id="tier-delfin"><path d="M10 106c0-22 16-32 40-32s40 10 40 32z"/></clipPath><g clip-path="url(#tier-delfin)">${[80, 88, 96].map(y => strich(`M0 ${y}q50 7 100 0`, "#24508a", 3.600)).join("")}</g>` + form("M50 20c17 0 26 12 26 27S66 74 50 74 24 62 24 47s9-27 26-27z", "#5fa3cc") + form("M28 60c4 9 12 14 22 14s18-5 22-14c-10 4-34 4-44 0z", "#e6f3f8") + form("M50 47c11 0 19 4 19 10 0 7-8 12-19 12s-19-5-19-12c0-6 8-10 19-10z", "#86c0e0") + form("M32 59c7 5 29 5 36 0-2 7-9 11-18 11s-16-4-18-11z", "#e6f3f8") + strich("M31 57c6 7 32 7 38 0", "#24425a", 2.200) + strich("M44 51.500h.1M56 51.500h.1", "#24425a", 2)
      + augen(16, 42, 3.900) + wangen(22, 51) + form("M27 25C22 8 38 5 50 5s28 3 23 20c-14-4-32-4-46 0z", "#fff") + form("M28 24c14-4 30-4 44 0l-1 7c-13-4-29-4-42 0z", "#1e3250") + form("M30 30c12-4 28-4 40 0-5 6-35 6-40 0z", T) + strich("M50 11v8M46.500 13h7M45 16.500q5 5 10 0", "#e0a526", 1.800)],
    walhai: ["Walhai", "Ein ganz großer, sanfter Riese.", "#8ed6e4", form("M50 2l9 26H41z", "#416f8c") + beide(form("M20 70C6 76 0 90 0 104l26-10z", "#416f8c")) + form("M16 106c0-30 10-44 34-44s34 14 34 44z", "#4d80a0") + form("M50 22c28 0 43 12 43 27S76 76 50 76 7 64 7 49s15-27 43-27z", "#4d80a0") + form("M12 58c22 9 54 9 76 0-5 12-20 18-38 18s-33-6-38-18z", "#e3f0f4") + form("M14 55c20 8 52 8 72 0-4 11-20 15-36 15s-32-4-36-15z", "#24425a") + form("M20 58c18 5 42 5 60 0l-3 4c-16 4-38 4-54 0z", "#fff")
      + [[50, 29, 2.200], [41, 32, 1.800], [59, 32, 1.800], [33, 36, 2.200], [67, 36, 2.200], [50, 37, 1.800], [42, 41, 2], [58, 41, 2], [25, 42, 1.700], [75, 42, 1.700], [50, 45, 2], [35, 46, 1.600], [65, 46, 1.600]].map(([x, y, r]) => kreis(x, y, r, "#d5ebf2")).join("") + beide(kreis(18, 46, 5.600, "#fff") + auge(18.500, 46, 3.700)) + kette()],
    otter: ["Otter", "Für jeden Spaß zu haben.", "#c9ebdf", form("M14 106c0-27 14-38 36-38s36 11 36 38z", "#8a5f42") + form("M34 106c0-18 5-28 16-28s16 10 16 28z", "#f0dcc0") + beide(kreis(26, 32, 7, "#8a5f42") + kreis(26.500, 33, 3.800, "#5f3f2b")) + oval(50, 45, 27, 25, "#9a6c4c") + form("M50 46c13 0 21 5 21 12S62 70 50 70s-21-5-21-12 8-12 21-12z", "#f3e1c7") + form("M50 27q-8-8-4-15 2 5 5 6-1-5 3-8 2 9-4 17z", "#9a6c4c") + augen(13, 42, 4.200) + form("M44 48h12q0 6-6 7.500-6-1.500-6-7.500z", T) + strich("M50 55v3M42 58.500q4 5 8 0 4 5 8 0") + form("M46.500 62h7v4q-3.500 1.500-7 0z", "#fff") + beide(strich("M33 56l-16-3M33 60l-15 3", "#6b4a34", 1.300)) + wangen(20, 50)
      + `<ellipse cx="50" cy="92" rx="37" ry="10" fill="none" stroke="#fff" stroke-width="12"/><ellipse cx="50" cy="92" rx="37" ry="10" fill="none" stroke="#e5452f" stroke-width="12" stroke-dasharray="19 19" stroke-dashoffset="9"/>` + beide(oval(25, 86, 6.500, 5, "#9a6c4c") + strich("M22 84v4M25.500 83.500v4.500M29 84v4", "#6b4a34", 1.200))],
    lori: ["Plumplori", "Sieht alles, auch nachts.", "#36497c", [[14, 30, 1.400], [24, 14, 1.800], [84, 48, 1.400], [90, 34, 1.200], [10, 52, 1.100]].map(([x, y, r]) => kreis(x, y, r, "#ffe9a8")).join("") + form("M84 8a10 10 0 1 0 8 15 8.500 8.500 0 0 1-8-15z", "#ffe08a") + rumpf("#8fc3e8") + [[24, 90], [38, 84], [62, 84], [76, 90], [34, 98], [66, 98], [50, 95]].map(([x, y]) => kreis(x, y, 2.200, "#fff")).join("") + form("M39 74l11 9 11-9c-6-2-16-2-22 0z", "#f4e3c8") + beide(kreis(24, 36, 7.500, "#b98d66") + kreis(24.500, 37, 4, "#e9c3a5")) + oval(50, 48, 28, 25, "#d4ab82")
      + form("M50 26c4 8 4 18 3 27h-6c-1-9-1-19 3-27z", "#fbf1df") + beide(form("M44 46c1 9-4 15-11 15S22 55 23 46c1-10 8-16 13-15 5 2 7 8 8 15z", "#6b4833") + kreis(34, 47, 8.800, "#e08f2c") + kreis(34, 47, 6.200, T) + kreis(36.500, 44, 2.300, "#fff") + kreis(32, 50, 1.100, "#fff")) + oval(50, 60, 9, 7, "#fbf1df") + form("M47 55.500h6q0 3-3 4-3-1-3-4z", "#5a3a2c") + mund(61.500, 4.500, "#5a3a2c") + form("M26 31C30 10 52 4 74 16c6 4 9 10 10 17-7-5-12-6-16-5 2 2 3 3 4 5-14-9-32-10-46-2z", "#8b6fd6") + strich("M36 20q3 2 4 6M47 12.500q4 4 4 11M60 11.500q3 6 2 13M71 15q0 5-2 10", "#c9b8f5", 3.200) + strich("M25 32C40 23 60 24 74 33", "#c9b8f5", 5.500) + kreis(85, 36, 5, "#ffd34d")],
    faultier: ["Faultier", "Kommt auch an, nur etwas später.", "#d5f0da", form("M60 12q9-9 19-7-3 10-19 7zM30 13q-8-10-18-9 2 11 18 9z", "#6fb56a") + strich("M-3 11q52 9 106-1", "#7c5a3b", 7.500) + beide(strich("M25 88C6 68 8 36 20 17", "#8a6b50", 11.500) + strich("M14.500 15V5.500M20 14.500V4.500M25.500 15V5.500", "#efe2c8", 2.800)) + rumpf("#8a6b50") + form("M26 106c0-18 8-26 24-26s24 8 24 26z", "#f2a13c") + strich("M37 81l-3-8M63 81l3-8", "#f2a13c", 4.500)
      + kreis(50, 49, 26, "#a3825f") + strich("M44 24l-3-6M50 23v-7M56 24l3-6", "#a3825f", 3.500) + oval(50, 54, 20.500, 17.500, "#f5e8cf") + beide(form("M46 50c-3-6-12-7-19 1 1 7 11 9 18 5z", "#6b4d38") + kreis(38.500, 52, 4, T) + kreis(39.800, 53.200, 1.300, "#fff") + form("M33.500 51.500c1-5 9-5 10 0z", "#8a6650")) + oval(50, 58.500, 4.800, 3.200, T) + strich("M39 62.500q11 9 22 0", T, 2.300) + wangen(17, 62)
      + form("M26 39c5-9 43-9 48 0 2 6-3 9-10 8-6-1-9-4-14-4s-8 3-14 4c-7 1-12-2-10-8z", "#6a5bd0") + beide(strich("M33 40q4 4 8 0", "#e5defb", 1.900)) + strich("M25 41l-2 3M75 41l2 3", "#4c3fa8", 3)],
    pfau: ["Pfau", "Liebt den großen Auftritt.", "#fde6c4", [-84, -63, -42, -21, 0, 21, 42, 63, 84].map(w => `<g transform="rotate(${w} 50 74)">${oval(50, 26, 10.500, 27, "#1f9a7c") + oval(50, 16, 7, 9.500, "#e9b93a") + oval(50, 16.500, 4.700, 6.500, "#2f6fd0") + oval(50, 17.500, 2.300, 3.300, "#14284f")}</g>`).join("") + form("M22 106c0-14 10-20 15-28 3-6 2-14 2-22h22c0 8-1 16 2 22 5 8 15 14 15 28z", "#2a63c4") + strich("M50 32V21M44 33l-4-10M56 33l4-10", "#14284f", 1.800) + [[50, 19], [39.500, 21.500], [60.500, 21.500]].map(([x, y]) => kreis(x, y, 3, "#2ec4b6")).join("") + oval(50, 46, 16.500, 17, "#2f6fd0")
      + form("M43.500 50.500h13L50 62z", "#f4b63d") + strich("M44 51.500h12", "#d1912a", 1.400) + [-1, 1].map(s => `<path transform="translate(${50 + s * 8.200} 43)" d="M0 7.500C-9-.5-7-7-3.500-7-1.500-7-.5-5.500 0-4.500.5-5.500 1.500-7 3.500-7 7-7 9-.5 0 7.500z" fill="#ff4f86" stroke="#fff" stroke-width="1.500"/>`).join("") + strich("M49 40.500h2", "#fff", 1.800) + strich("M40 41l-1.500 2M56.500 41l-1.500 2", "#fff", 1.600, 'opacity=".8"') + [[37, 73], [41.500, 77.500], [47, 80], [53, 80], [58.500, 77.500], [63, 73]].map(([x, y]) => kreis(x, y, 2.700, "#ffd34d")).join("")],
    baer: ["Malaienbär", "Findet immer das Süßeste.", "#ffd6ae", oval(50, 72, 13, 9, "#3d332f") + rumpf("#3d332f") + form("M28 80c4 13 40 13 44 0-5 5-12 7-22 7s-17-2-22-7z", "#f4b04e") + beide(kreis(28, 27, 9, "#3d332f") + kreis(28.500, 28, 5, "#7a5c4b")) + oval(50, 45, 27, 25, "#4a3e39") + form("M50 40c12 0 20 8 20 17S61 71 50 71s-20-5-20-14 8-17 20-17z", "#e9bf8f") + beide(kreis(38.500, 41, 5.200, "#e9bf8f") + auge(39, 41, 3.700)) + oval(50, 51, 6.500, 4.500, T) + kreis(48, 49.500, 1.300, "#fff") + strich("M50 55v4M42 59q4 5 8 0 4 5 8 0") + wangen(17, 58) + bluete(31, 27, 1.150, "#ff7fa5")
      + strich("M57 84l8-22 7-2", "#e5533d", 3) + form("M36 82h28c1 12-5 20-14 20s-15-8-14-20z", "#8a5a34") + oval(50, 82, 14, 4.500, "#fff6e6") + strich("M57 82l3-8", "#e5533d", 3) + beide(oval(33, 91, 7, 6.500, "#4a3e39"))]
  };
})();
const tierBild = (t, klasse = "") => TIERE[t] ? `<span class="tier${klasse}" style="background:${TIERE[t][2]}"><svg viewBox="0 0 100 100" role="img" aria-label="${TIERE[t][0]}">${TIERE[t][3]}</svg></span>` : "";
const PERSON = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8.200" r="4.200"/><path d="M4 21c0-4.600 3.500-7.500 8-7.500s8 2.900 8 7.500z"/></svg>';
/* Dschungelbühne fürs Treppchen: Palmwedel, Fackeln, Glühwürmchen, dahinter drehen sich Lichtstrahlen */
const BUEHNE = (() => {
  const wedel = (x, y, w, g, f, n = 11) => { let d = ""; for (let i = 1; i <= n; i++) { const t = i / n, X = 120 * t, Y = -34 * Math.sin(t * 2.2), l = 46 * Math.sin(Math.PI * (.18 + t * .78)) + 6; for (const o of [-1, 1]) { const ex = X + l * .62, ey = Y + o * l * .8 + 6; d += `M${X.toFixed(1)} ${Y.toFixed(1)}Q${(X + l * .5).toFixed(1)} ${(Y + o * l * .22).toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}Q${(X + l * .1).toFixed(1)} ${(Y + o * l * .52).toFixed(1)} ${(X - 7).toFixed(1)} ${Y.toFixed(1)}z`; } } return `<path d="${d}" fill="${f}" transform="translate(${x} ${y}) rotate(${w}) scale(${g})"/>`; };
  const blatt = (x, y, w, g, f, r) => `<g transform="translate(${x} ${y}) rotate(${w}) scale(${g})"><path d="M0 0C-30-26-30-76 0-112 30-76 30-26 0 0z" fill="${f}"/><path d="M0 0V-104M0-22l-17-13M0-22l17-13M0-44l-20-15M0-44l20-15M0-66l-16-13M0-66l16-13" stroke="${r}" stroke-width="1.600" fill="none" stroke-linecap="round"/></g>`;
  const beide = t => `<g>${t}</g><g class="rechts" transform="translate(360 0) scale(-1 1)">${t}</g>`;
  const flamme = (k, f, d) => `<g class="lodert ${k}"><path d="${d}" fill="${f}"/></g>`;
  const fackel = `<g transform="translate(-5 -46) scale(.85)"><circle class="schein" cx="40" cy="276" r="62" fill="url(#fackel-schein)"/><path d="M33 540l3-232h8l3 232z" fill="#6b4526"/>${[[34, 0], [45, 1], [39, 2]].map(([x, n]) => `<circle class="sprueh g${n}" cx="${x}" cy="270" r="1.900" fill="#ffc65a"/>`).join("")}${flamme("l1", "#ff6a14", "M40 240c5 15 19 24 16 42-1 13-8 20-16 20s-16-7-16-19c0-10 7-14 8-25 4 3 6 7 5 12 4-8 6-18 3-30z") + flamme("l2", "#ffa12b", "M41 256c2 11 12 16 10 29-1 11-5 17-11 17s-12-6-12-15c0-8 6-11 7-19 3 3 4 5 4 9 2-6 3-13 2-21z") + flamme("l3", "#ffe38a", "M40 275c1 7 7 10 6 18 0 6-3 9-6 9s-7-3-7-8 4-7 4-11c2 1 2 3 2 5 1-4 1-8 1-13z")}<path d="M29 300h22l-4 16H33z" fill="#8d5f36"/><path d="M31 305h18M33 311h14" stroke="#c99a5b" stroke-width="2"/></g>`;
  return { hinten: `<svg class="kulisse" viewBox="0 0 360 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 250q30-44 66-22 20-44 62-18 30-34 66-4 40-30 66 4 34-22 52 16 30-20 48 12v162H0z" fill="#0c3a30" opacity=".75"/><path d="M0 300q44-36 84-10 36-30 82-6 50-28 92 4 52-24 102 10v102H0z" fill="#0a2e25"/></svg>`,
    vorn: `<svg class="kulisse vorn" viewBox="0 0 360 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><radialGradient id="fackel-schein"><stop offset="0" stop-color="#ffb13b" stop-opacity=".65"/><stop offset="1" stop-color="#ffb13b" stop-opacity="0"/></radialGradient></defs>${beide(fackel + blatt(6, 412, -24, .95, "#14573a", "#2f8a58") + blatt(30, 416, 14, .62, "#2b8a55", "#5cc283") + blatt(-4, 408, 30, .8, "#1d6b46", "#43a56c"))}</svg><svg class="kulisse oben" viewBox="0 0 360 170" preserveAspectRatio="xMidYMin meet" aria-hidden="true">${beide([wedel(-20, 62, 12, .72, "#14573a"), wedel(-18, 22, 30, .86, "#1d6b46"), wedel(-6, -16, 58, .72, "#2b8a55")].map((w, n) => `<g class="wiegt w${n}">${w}</g>`).join(""))}</svg>` };
})();
const KRONE = '<svg class="krone" viewBox="0 0 80 60" aria-hidden="true"><defs><linearGradient id="krone-gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0a8"/><stop offset=".5" stop-color="#ffc93a"/><stop offset="1" stop-color="#d98a12"/></linearGradient><linearGradient id="krone-schiller"><stop offset="0" stop-color="#ff5fa8" stop-opacity="0"/><stop offset=".2" stop-color="#ff5fa8"/><stop offset=".4" stop-color="#ffe45c"/><stop offset=".6" stop-color="#4fe0c8"/><stop offset=".8" stop-color="#7a7bff"/><stop offset="1" stop-color="#7a7bff" stop-opacity="0"/></linearGradient><linearGradient id="krone-blitz"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><clipPath id="krone-form"><path d="M9 50L3 17l17 13L40 4l20 26 17-13-6 33zM8 47h64v9H8z"/></clipPath></defs><path d="M9 50L3 17l17 13L40 4l20 26 17-13-6 33z" fill="url(#krone-gold)" stroke="#a8660a" stroke-width="2" stroke-linejoin="round"/><path d="M8 47h64v9H8z" fill="url(#krone-gold)" stroke="#a8660a" stroke-width="2" stroke-linejoin="round"/><g clip-path="url(#krone-form)"><rect class="schiller" x="-90" y="0" width="120" height="60" fill="url(#krone-schiller)"/><rect class="blitz" x="-34" y="-10" width="26" height="80" fill="url(#krone-blitz)"/></g><circle cx="40" cy="5" r="4.500" fill="#ff4f5e"/><circle cx="4" cy="17" r="3.800" fill="#35c7b5"/><circle cx="76" cy="17" r="3.800" fill="#35c7b5"/><path d="M40 27l7 9-7 9-7-9z" fill="#ff4f5e"/><circle cx="22" cy="39" r="3.500" fill="#35c7b5"/><circle cx="58" cy="39" r="3.500" fill="#35c7b5"/>' + [[40, 4, 9], [76, 16, 7], [5, 17, 6], [44, 33, 6]].map(([x, y, r], n) => `<g transform="translate(${x} ${y})"><path class="glitzer t${n}" d="M0-${r}Q${r * .14} ${-r * .14} ${r} 0 ${r * .14} ${r * .14} 0 ${r} ${-r * .14} ${r * .14}-${r} 0 ${-r * .14} ${-r * .14} 0-${r}z" fill="#fff"/></g>`).join("") + '</svg>';
const LORBEER = `<svg class="lorbeer" viewBox="0 0 150 130" aria-hidden="true">${[0, 1].map(s => `<g${s ? ' transform="translate(150 0) scale(-1 1)"' : ""}>${[[62, 120, -78], [43, 113, -55], [27, 100, -36], [16, 83, -18], [11, 64, 0], [13, 45, 16], [21, 28, 32]].map(([x, y, w]) => `<g transform="translate(${x} ${y}) rotate(${w})"><path d="M0 0C-9-6-10-15-5-22 1-16 3-8 0 0z" fill="#ffd257"/><path d="M0 0C7-4 12-11 11-19 4-16 0-9 0 0z" fill="#e3a124"/></g>`).join("")}</g>`).join("")}</svg>`;
/* Das Treppchen, in beiden Apps gleich. Bei Gleichstand stehen alle gleich hoch, mit derselben Zahl und Krone (Klasse wie1, wie2). auf: höchstens drei Leute, der Erste zuerst; mein: eigene Stufe oder -1 */
function treppchen(auf, mein, ansage) {
  const tier = x => TIERE[x?.a]?.[0], rang = auf.map((x, n) => tier(x) ? `Platz ${x.platz || n + 1}: ${tier(x)}` : "").filter(Boolean).join(", ");
  const tritt = n => { const x = auf[n], rang = x?.platz || n + 1, geteilt = n && rang < n + 1 ? ` wie${rang}` : ""; return `<div class="tritt s${n + 1}${geteilt}${x ? "" : " leer"}${mein === n ? " ich" : ""}">${x ? `<span class="wer">${n === 0 ? LORBEER : ""}<span class="bildnis">${tierBild(x.a) || PERSON}</span>${rang === 1 ? KRONE : ""}${mein === n ? '<i class="du">Du</i>' : ""}</span>` : ""}<div class="block"><b>${rang}</b><small>${h(tier(x) || "").replace("Meeresschild", "Meeres&shy;schild")}</small></div></div>`; };
  return `<div class="buehne" role="img" aria-label="${h(ansage)}${rang ? `. ${rang}` : ""}">${BUEHNE.hinten}<i class="strahlen"></i>${BUEHNE.vorn}${[1, 2, 3, 4, 5, 6, 7].map(n => `<i class="funke f${n}"></i>`).join("")}<div class="banner"><i class="glanz"></i><span>King of Travel</span></div><div class="podest">${tritt(1)}${tritt(0)}${tritt(2)}</div></div>`;
}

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
/* Der Kopf schimmert in der Farbe des Ortes, um den es auf der Seite geht: der gezeigte Tag, die gezeigte Station, sonst dort, wo wir heute sind */
function ortFaerben() {
  const [, s, a] = location.hash.split("/"), tag = I.tage.find(t => t.d === a) || I.tage.find(t => t.d === datum(jetzt())), id = s === "orte" && ortVon(a) ? a : tag?.ort;
  document.documentElement.style.setProperty("--ort", id ? `var(--o-${nummer(id)})` : "var(--wasser)");
}
/* Wetter am Ort, klein oben rechts auf der heutigen Seite. Open-Meteo braucht keine Anmeldung und bekommt nur die gerundeten Koordinaten des Ortes.
   Höchstens alle 30 Minuten, nach drei Stunden ohne neue Angabe verschwindet das Zeichen lieber, als etwas Altes zu behaupten */
const WOLKE = '<path d="M7.500 18.500h9.300a3.900 3.900 0 0 0 .5-7.770 5.600 5.600 0 0 0-10.700-1.300A4.600 4.600 0 0 0 7.500 18.500z"/>', WETTER = {
  sonne: '<circle cx="12" cy="12" r="4.300"/><path d="M12 2.800v2.300M12 18.900v2.300M2.800 12h2.300M18.900 12h2.300M5.500 5.500l1.600 1.600M16.900 16.900l1.600 1.600M18.500 5.500l-1.600 1.600M7.100 16.900l-1.600 1.600"/>', mond: '<path d="M19.500 14.300A8 8 0 0 1 9.700 4.500a8 8 0 1 0 9.800 9.800z"/>',
  heiter: '<path d="M8.300 6.200V4.400M3.900 8.100L2.600 6.800M12.700 8.100L14 6.800M4.700 12.800a4 4 0 0 1 6.600-4.200"/><path d="M8.700 19.500h8.300a3.500 3.500 0 0 0 .4-6.970 5 5 0 0 0-9.500-1.100A4.100 4.100 0 0 0 8.700 19.500z"/>', wolken: WOLKE, nebel: '<path d="M4 8.500h16M6.500 12.500h11M4 16.500h16"/>',
  regen: '<g transform="translate(0 -3)">' + WOLKE + '</g><path d="M8.500 18.300l-1 2.400M12.500 18.300l-1 2.400M16.500 18.300l-1 2.400"/>', gewitter: '<g transform="translate(0 -3)">' + WOLKE + '</g><path d="M12.800 13.500l-2.600 4h3.300l-2 3.800"/>' };
const wetterArt = (c, tag) => c === 0 ? tag ? ["sonne", "sonnig"] : ["mond", "klar"] : c <= 2 ? tag ? ["heiter", "leicht bewölkt"] : ["mond", "leicht bewölkt"] : c === 45 || c === 48 ? ["nebel", "neblig"] : c >= 95 ? ["gewitter", "Gewitter"] : c >= 51 && c <= 67 ? ["regen", c < 60 ? "Nieselregen" : "Regen"] : c >= 80 && c <= 82 ? ["regen", "Schauer"] : ["wolken", "bewölkt"];
const wetterOrt = () => ortVon(I.tage.find(t => t.d === datum(jetzt()))?.ort);
function wetterZeichen() {
  const o = wetterOrt(), w = speicher.lies("wetter"); if (!o || w?.o !== o.id || !isFinite(w.g) || Math.abs(Date.now() - w.t) > 3 * STD) return "";
  const [art, wort] = wetterArt(w.c, w.tag); return `<span class="ecke" role="img" aria-label="Wetter in ${h(o.name)} gerade: ${Math.round(w.g)} Grad, ${wort}"><svg viewBox="0 0 24 24" aria-hidden="true">${WETTER[art]}</svg>${Math.round(w.g)}°</span>`;
}
function wetterZeigen() { const K = $(".kopf[data-wetter]"); if (!K) return; const neu = ohneFehler(wetterZeichen); if (K.zeichen === neu) return; K.zeichen = neu; K.querySelector(".ecke")?.remove(); K.insertAdjacentHTML("beforeend", neu); }
let wetterZuletzt = 0;
async function wetterHolen() {
  const o = wetterOrt(), w = speicher.lies("wetter"); if (!o || document.hidden || window.VORSCHAU || (w?.o === o.id && Math.abs(Date.now() - w.t) < 30 * MIN) || Date.now() - wetterZuletzt < 5 * MIN) return; wetterZuletzt = Date.now();
  const ab = new AbortController(), ende = setTimeout(() => ab.abort(), 9000);
  try {
    const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${o.lat.toFixed(2)}&longitude=${o.lon.toFixed(2)}&current=temperature_2m,weather_code,is_day`, { signal: ab.signal, credentials: "omit", referrerPolicy: "no-referrer" }), c = r.ok && (await r.json()).current;
    if (c && isFinite(c.temperature_2m)) { speicher.setz("wetter", { o: o.id, t: Date.now(), g: c.temperature_2m, c: c.weather_code, tag: c.is_day }); wetterZeigen(); }
  } catch { /* ohne Netz eben ohne Wetter */ } finally { clearTimeout(ende); }
}
setInterval(() => { if (I) { ohneFehler(wetterZeigen); wetterHolen(); } }, 60000); document.addEventListener("visibilitychange", () => { if (I) wetterHolen(); });
const karteLink = q => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}${I.karten?.[q] ? "&query_place_id=" + I.karten[q] : ""}`;
const extern = u => /^https?:/.test(u);
/* Tickets sind Dokumente, keine Links: Blatt-Zeichen und kleines PDF-Etikett */
const BLATT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2.750h8L18.500 7.250V21.250H6zM13.750 3v4.500h4.500M9 12.500h6.500M9 16.500h6.500"/></svg>';
const verweis = (text, ziel, klasse = "") => ziel.startsWith("#/ticket/") ? `<a class="ticket" href="${h(ziel)}">${BLATT}<span>${h(text)}</span><small>PDF</small></a>` : `<a${klasse ? ` class="${klasse}"` : ""} href="${h(ziel)}"${extern(ziel) ? ' target="_blank" rel="noopener noreferrer"' : ""}>${h(text)}</a>`;
const kLink = q => q ? verweis("Karte", karteLink(q)) : "";
/* Übergänge wie in iPhone-Apps: Eine Ebene tiefer schiebt sich die neue Seite von rechts über die alte, zurück gleitet sie nach rechts hinaus.
   Auf gleicher Ebene (Leiste unten, Tage oben) wird nur kurz übergeblendet. Die angetippte Zeile bleibt dabei markiert, beim Zurück verblasst die Markierung.
   Beim Wischen bewegt das Gerät die Seite selbst. Ältere Geräte wechseln ohne Bewegung. */
/* Was nur schmückt, darf nie die Seite aufhalten: bei einem Fehler fehlt dann eben nur dieses Stück */
const ohneFehler = (tu, sonst = "") => { try { return tu(); } catch (f) { console.warn(f); return sonst; } };
let richtung = "";
const ohneBewegung = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
function wohin(l) {
  if (l.getAttribute("href") === location.hash) return ""; if (l.classList.contains("zurueck")) return "zurueck"; if (l.closest(".leiste, .tage")) return "gleich";
  l.dataset.gedrueckt = ""; return "tiefer";
}
function mitUebergang(zeichnen, alt = "") {
  const malen = () => { zeichnen(); ohneFehler(karteLeben); ohneFehler(kartenWink); ohneFehler(flammenAn); };
  const r = richtung; richtung = ""; if (!r || !document.startViewTransition || document.hidden || ohneBewegung()) return malen();
  let gemalt = false; const einmal = () => { if (gemalt) return; gemalt = true; malen(); if (r === "zurueck") document.querySelectorAll("main .liste>li>a").forEach(a => { if (a.getAttribute("href") === alt) a.dataset.war = ""; }); };
  document.documentElement.dataset.weg = r; const u = document.startViewTransition(einmal); u.ready.catch(() => { }); u.finished.catch(() => { });
  setTimeout(() => { if (!gemalt) { u.skipTransition(); einmal(); } }, 250);                 // die Seite erscheint auch dann, wenn das Gerät gerade nichts bewegt
}
/* Offenes Fenster (großes Foto, Beschriften …): Ein Finger darf nicht die Seite dahinter verschieben. Erlaubt bleiben zwei Finger, ein vergrößertes Bild, Videoregler und Fenster, die selbst scrollen. Achtung: scrollHeight zählt auch überstehenden Schmuck (::before) mit, darum zählt nur, was wirklich scrollen darf */
document.addEventListener("touchmove", e => {
  const D = document.querySelector("dialog[open]"); if (!D || e.touches.length > 1 || visualViewport?.scale > 1.05 || !e.cancelable) return; const in_ = e.target.closest?.("dialog[open]");
  if (in_ && (e.target.closest("video, input, textarea, select") || (getComputedStyle(in_).overflowY !== "hidden" && in_.scrollHeight > in_.clientHeight + 1))) return; e.preventDefault();
}, { passive: false });
document.addEventListener("touchstart", () => { }, { passive: true });                  // sonst zeigt das iPhone gedrückte Zeilen nicht an
/* ---------- Reisefieber ----------
   Jeder Reisetag, an dem jemand die Familien-App öffnet, bringt den Balken weiter, egal ob die Tage aufeinander folgen. Gezählt wird nach der Uhr zu Hause.
   Der Rettungsring schenkt einmal einen verpassten Tag. Punkte fürs Treppchen: 10 je Reisetag, 1 je Daumen. Feste Punkte statt Anteile (bis 02.01.2027): Anteile fielen jede Nacht und mit jedem neuen Foto, obwohl niemand etwas falsch gemacht hatte.
   Wer gleich viele Punkte hat, teilt sich den Platz. Mehrere Geräte mit demselben Vornamen sind eine Person. Reisende stehen außer Konkurrenz, auch in ihrer eigenen Ansicht. */
const heimDatum = () => new URLSearchParams(location.search).get("zeit")?.slice(0, 10) || new Intl.DateTimeFormat("sv-SE", { timeZone: I.meta.zone_vor }).format(new Date());
const reistMit = n => I.fieber.reisende.includes(n.trim().toLowerCase().split(/\s+/)[0]);
const TAGPUNKTE = 10;
function fieberListe(alle, fotos, heute = heimDatum()) {
  const erster = I.tage[0].d, letzter = I.tage.at(-1).d, bisher = I.tage.filter(t => t.d <= heute).map(t => t.d), da = new Set(fotos), leute = {};
  for (const e of Object.values(alle || {})) {
    const g = e?.[2]; if (typeof g?.n !== "string" || !Array.isArray(g.d)) continue; const k = g.n.trim().toLowerCase(), x = leute[k] ||= { k, n: g.n, z: 0, tage: new Set(), h: new Set(), geraete: new Set(), push: false };
    x.z = Math.max(x.z, e[1]); g.d.forEach(d => x.tage.add(d)); (Array.isArray(g.h) ? g.h : []).forEach(i => { if (da.has(i)) x.h.add(i); }); x.geraete.add(g.g); x.push ||= !!g.s; x.a ||= g.a;
  }
  const l = Object.values(leute).map(x => {
    const d = bisher.filter(t => x.tage.has(t)), fehlt = bisher.filter(t => t < heute && !x.tage.has(t)).length, ring = d.length > 0 && fehlt > 0, f = d.length + (ring ? 1 : 0);
    return { ...x, d, ring, f, p: f ? TAGPUNKTE * f + x.h.size : 0, reist: reistMit(x.k), platz: 0 };
  });
  const wer = l.filter(x => !x.reist && x.p > 0).sort((a, b) => b.p - a.p || b.f - a.f); wer.forEach((x, n) => { x.platz = n && x.p === wer[n - 1].p ? wer[n - 1].platz : n + 1; });
  return l.sort((a, b) => (a.platz || 99) - (b.platz || 99) || b.z - a.z);
}
const abzeichenVon = f => I.fieber.abzeichen.filter(([n]) => n <= f).at(-1);
/* Die Flamme: Glut in der Spur, vorn eine lodernde Flamme mit weißglühendem Kern, dahinter kleine Flammen, Funkenflug und Lichtschein. Beim Öffnen wandert sie von links bis zum erreichten Tag.
   Gemalt aus vorbereiteten Lichtpunkten (FLAMMENBILD, von heiß nach kalt). Die Teilchen ziehen zur Mitte und schwanken mit der Höhe, daraus entsteht die spitze, züngelnde Form. data-kraft: Größe */
const FLAMMENBILD = ["255,250,222", "255,212,92", "255,132,26", "226,52,12"].map(f => { let c; return () => { if (!c) { c = document.createElement("canvas"); c.width = c.height = 64; const g = c.getContext("2d"), v = g.createRadialGradient(32, 32, 0, 32, 32, 32); v.addColorStop(0, `rgba(${f},.95)`); v.addColorStop(.4, `rgba(${f},.42)`); v.addColorStop(1, `rgba(${f},0)`); g.fillStyle = v; g.fillRect(0, 0, 64, 64); } return c; }; });
function flamme(C) {
  const ziel = Math.max(0, Math.min(1, +C.dataset.anteil)), g = C.getContext("2d"), still = ohneBewegung(), K = (+C.dataset.kraft || 1) * (.92 + .3 * ziel); let B = 0, H = 0, los = 0, zuvor = 0, vorn = 0, hinten = 0, funken = 0; const L = [], SPUR = 11, RAND = 16, zufall = (a, b) => a + Math.random() * (b - a);                     // RAND: Platz links und rechts, damit das Feuer nicht abgeschnitten wird
  const masse = () => { const d = Math.min(2, devicePixelRatio || 1), b = C.clientWidth, h = C.clientHeight; if (b !== B || h !== H) { B = b; H = h; C.width = b * d; C.height = h * d; g.setTransform(d, 0, 0, d, RAND * d, 0); } };
  const spur = (b, farbe) => { g.fillStyle = farbe; g.beginPath(); if (g.roundRect) g.roundRect(0, H - SPUR - 2, Math.max(SPUR, b), SPUR, SPUR / 2); else g.rect(0, H - SPUR - 2, Math.max(SPUR, b), SPUR); g.fill(); };
  const punkt = (n, x, y, r, hoch, alpha) => { g.globalAlpha = Math.max(0, Math.min(1, alpha)); g.drawImage(FLAMMENBILD[n](), x - r, y - r * hoch, r * 2, r * 2 * hoch); };
  function bild(t) {
    if (!C.isConnected) return; const lage = C.getBoundingClientRect(); if (los && (lage.bottom < 0 || lage.top > innerHeight)) { zuvor = t; return requestAnimationFrame(bild); }      // nicht im Bild: Akku schonen
    masse(); if (!los) los = zuvor = t; const dt = Math.min(50, t - zuvor) / 16.7; zuvor = t; const auf = still ? 1 : Math.min(1, (t - los) / 1700), voll = B - 2 * RAND, weit = ziel * voll * (1 - (1 - auf) ** 3);
    g.globalCompositeOperation = "source-over"; g.globalAlpha = 1; g.clearRect(-RAND, 0, B, H); spur(voll, "rgba(255,255,255,.13)");
    if (weit > 2) {
      const v = g.createLinearGradient(0, 0, weit, 0), boden = H - SPUR + 1, s = t / 1000, boe = 1 + .16 * Math.sin(s * 2.3) + .11 * Math.sin(s * 5.1 + 1) + .07 * Math.sin(s * 11.7), fuss = Math.max(7 * K, weit - 4);                 // boe: mal lodert es höher, mal duckt es sich
      v.addColorStop(0, "#8c2408"); v.addColorStop(.55, "#e2500f"); v.addColorStop(.9, "#ffa726"); v.addColorStop(1, "#ffe9a0"); spur(weit, v); g.globalCompositeOperation = "lighter";
      punkt(2, fuss, boden - 14 * K, 50 * K * (.9 + .12 * boe), 1, .2 * boe); punkt(1, fuss, boden - 6 * K, 24 * K, .8, .2 * boe);
      for (vorn += dt * 3; vorn >= 1; vorn--) { const z = Math.random(), m = fuss + (z < .56 ? 0 : z < .79 ? -8.5 : 8) * K, neben = z < .56 ? 1 : .66; L.push({ art: 0, m, x: m + (Math.random() + Math.random() - 1) * 12 * K * neben, y: boden + zufall(-1, 4), r: zufall(6.5, 11.5) * K * (.45 + .55 * neben), v: zufall(1.25, 2.35) * K * boe * neben, a: 0, e: zufall(24, 43), w: zufall(0, 6.3), q: z < .56 ? 0 : z < .79 ? 2.1 : 4.2 }); }          // eine große Zunge, zwei kleine daneben
      for (hinten += dt * Math.min(3.2, weit / 42); hinten >= 1; hinten--) { const x = Math.random() * weit, n = (x / weit) ** 1.4; L.push({ art: 1, m: x, x, y: boden + zufall(0, 4), r: zufall(4, 8) * (.55 + .6 * n) * K, v: zufall(.4, 1) * (.5 + .8 * n) * K, a: 0, e: zufall(14, 28) * (.7 + .5 * n), w: zufall(0, 6.3) }); }
      if (Math.random() < .085 * dt * boe) L.push({ art: 2, m: fuss, x: fuss + zufall(-7, 7) * K, y: boden - zufall(8, 26) * K, r: zufall(.8, 1.7), v: zufall(1.3, 2.6), a: 0, e: zufall(34, 70), w: zufall(0, 6.3), z: zufall(-.35, .6) });
      for (let i = L.length - 1; i >= 0; i--) {
        const p = L[i]; p.a += dt; if (p.a >= p.e) { L.splice(i, 1); continue; } const u = p.a / p.e; p.y -= p.v * dt * (p.art === 2 ? 1 - u * .5 : .75 + .7 * u);
        if (p.art === 2) { p.x += (p.z + Math.sin(p.w + p.a / 6) * .45) * dt; g.globalAlpha = (1 - u) * .95; g.fillStyle = u < .5 ? "#ffe7a6" : "#ff9a3c"; g.beginPath(); g.arc(p.x, p.y, p.r * (1 - u * .4), 0, 6.3); g.fill(); continue; }
        const h = (boden - p.y) / (40 * K), wehen = Math.sin(s * 6.2 - h * 3.1 + (p.art ? p.w : p.q)) * 6.5 * K * h * h + Math.sin(s * 13 + p.w) * 1.1 * h, mitte = p.m + (p.x - p.m) * (1 - u) ** .85, r = p.r * (1 - u) ** .62 * (u < .1 ? .6 + u * 4 : 1);
        punkt(u < .09 && !p.art ? 0 : u < .3 ? 1 : u < .7 ? 2 : 3, mitte + (p.art ? wehen * .4 : wehen), p.y, r, 1.45, (u < .1 ? u / .1 : (1 - u) ** .7) * (p.art ? .5 : .36));
      }
      g.globalAlpha = 1;
    }
    if (still && t - los > 900) return; requestAnimationFrame(bild);
  }
  requestAnimationFrame(bild);
}
const mitBild = s => h(s).replace(/^(\p{Extended_Pictographic}\S*) /u, '<i class="davor">$1</i>');
const flammenAn = () => document.querySelectorAll("canvas.flamme:not([data-an])").forEach(c => { c.dataset.an = ""; flamme(c); });
const flammenBalken = (f, gross = "", kraft = 1) => `<div class="glut${gross}"><canvas class="flamme" data-kraft="${kraft}" data-anteil="${(f / I.tage.length).toFixed(4)}" role="img" aria-label="${f} von ${I.tage.length} Tagen"></canvas><div class="marken">${I.fieber.abzeichen.map(([n, bild, name]) => `<span class="${f >= n ? "da" : "zu"}${f === n ? " neu" : ""}" style="left:${(n / I.tage.length * 100).toFixed(2)}%" title="${f >= n ? h(name) : "Noch geheim"}"><i>${f >= n ? bild : SCHLOSS}</i></span>`).join("")}</div></div>`;
const SCHLOSS = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.500" width="14" height="10" rx="2.200"/><path d="M8 10.500V7.500a4 4 0 0 1 8 0v3"/></svg>';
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
/* Videos auf dem iPhone: In Apps vom Home-Bildschirm bleibt seit iOS 26 beim ersten Start manchmal das Standbild stehen (WebKit 300990), bis jemand im Video springt. Diesen Sprung macht die App deshalb nach jedem ersten Start selbst, um drei Hundertstel zurück und damit unsichtbar. Kommen danach keine neuen Bilder an, springt sie noch bis zu zweimal ganz an den Anfang. */
function filmPflegen(v) {
  let bilder = 0, mal = 0; const zaehlt = !!v.requestVideoFrameCallback, zaehl = () => { bilder++; if (v.isConnected) v.requestVideoFrameCallback(zaehl); }; if (zaehlt) v.requestVideoFrameCallback(zaehl);
  const stups = () => { mal++; v.removeAttribute("poster"); v.currentTime = mal > 1 ? 0 : Math.max(0, v.currentTime - .03); const da = bilder; if (zaehlt && mal < 3) setTimeout(() => { if (v.isConnected && !v.paused && !v.ended && bilder - da < 3) stups(); }, 1000); };
  const los = () => { if (v.paused || v.currentTime < .05) return; v.removeEventListener("timeupdate", los); stups(); }; v.addEventListener("timeupdate", los);
  v.addEventListener("playing", () => setTimeout(() => { if (!mal && v.isConnected && !v.paused && !v.ended) { v.removeEventListener("timeupdate", los); stups(); } }, 1200), { once: true });                  // auch die Zeit steht
}

function kartenMass() {
  const [l0, l1, b0, b1] = I.karte.rahmen, W = 760, f = W / (l1 - l0), c = 1 / Math.cos(7.85 * Math.PI / 180);
  return { W, H: (b1 - b0) * f * c, x: l => (l - l0) * f, y: b => (b1 - b) * f * c };
}
/* Glatte Linie durch Punkte. Dieselbe Formel zeichnet die Linie und setzt das Boot darauf */
const kurvenStueck = (p, i) => { const a = p[i - 1] || p[i], b = p[i], q = p[i + 1], e = p[i + 2] || q; return [b, [0, 1].map(k => b[k] + (q[k] - a[k]) / 6), [0, 1].map(k => q[k] - (e[k] - b[k]) / 6), q]; };
function aufKurve(p, a, b, t) {
  if (b <= a) return p[a]; const l = []; for (let i = a; i < b; i++) l.push(Math.hypot(p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1]));
  let rest = Math.min(1, Math.max(0, t)) * l.reduce((x, y) => x + y, 0), i = 0; while (i < l.length - 1 && rest > l[i]) rest -= l[i++];
  const u = Math.min(1, rest / (l[i] || 1)), k = kurvenStueck(p, a + i), v = 1 - u; return [0, 1].map(n => v ** 3 * k[0][n] + 3 * v * v * u * k[1][n] + 3 * v * u * u * k[2][n] + u ** 3 * k[3][n]);
}
function landkarte() {
  const K = I.karte, { W, H, x, y } = kartenMass(), X = l => x(l).toFixed(1), Y = b => y(b).toFixed(1);
  const weich = p => p.map((a, i) => { const q = p[(i + 1) % p.length]; return `${i ? "Q" : "M" + X((a[0] + p.at(-1)[0]) / 2) + " " + Y((a[1] + p.at(-1)[1]) / 2) + "Q"}${X(a[0])} ${Y(a[1])} ${X((a[0] + q[0]) / 2)} ${Y((a[1] + q[1]) / 2)}`; }).join("") + "Z";
  const kurve = p => `M${X(p[0][0])} ${Y(p[0][1])}` + p.slice(1).map((_, i) => { const [, c, d, q] = kurvenStueck(p, i); return `C${X(c[0])} ${Y(c[1])} ${X(d[0])} ${Y(d[1])} ${X(q[0])} ${Y(q[1])}`; }).join("");
  const funkeln = [[60, 520], [130, 470], [96, 610], [210, 560], [250, 650], [40, 420], [330, 600], [175, 640], [300, 520], [400, 560]];
  return `<svg class="landkarte" viewBox="0 0 ${W} ${H.toFixed(0)}" role="img" aria-label="Vereinfachte Karte der Route">
    ${K.land.map(p => `<path d="${weich(p)}" fill="var(--land)"/>`).join("")}
    <g id="nacht" opacity="0"><rect width="${W}" height="${H.toFixed(0)}" fill="#010910" opacity=".5"/>${funkeln.map(([a, b], i) => `<circle cx="${a}" cy="${b}" r="${i % 3 ? 2 : 3}" fill="#fff" opacity="${i % 2 ? .5 : .85}"/>`).join("")}<path d="M112 536a30 30 0 1 0 32 40a24 24 0 0 1-32-40z" fill="#ffe9a8"/></g>
    <g id="anreise" hidden></g>
    ${K.beschriftung.map(([t, a, b]) => `<text x="${X(a)}" y="${Y(b)}" text-anchor="middle" font-size="21" fill="var(--auf-panel2)" style="font-weight:500">${h(t)}</text>`).join("")}
    ${K.ziele.map(([t, a, b]) => `<circle cx="${X(a)}" cy="${Y(b)}" r="4" fill="var(--auf-panel2)"/><text x="${+X(a) + 10}" y="${+Y(b) + 7}" font-size="20" fill="var(--auf-panel2)" style="font-weight:500">${h(t)}</text>`).join("")}
    ${K.route.map((p, i) => `<path d="${kurve(p)}" fill="none" stroke="var(--panel2)" stroke-width="9"/><path class="etappenweg" d="${kurve(p)}" fill="none" stroke="var(--o-${i + 2})" stroke-width="5" stroke-linecap="round"/>`).join("")}
    ${I.orte.map((o, i) => { const L = K.schild[o.id]; return `<a href="#/orte/${o.id}" style="--n:${i}"><circle class="ortpunkt" cx="${X(o.lon)}" cy="${Y(o.lat)}" r="17" fill="var(--auf-panel)" stroke="var(--o-${i + 1})" stroke-width="6"/><text x="${X(o.lon)}" y="${+Y(o.lat) + 7}" text-anchor="middle" font-size="20" fill="#0b3b47">${i + 1}</text>
      <text class="ortname" data-ort="${o.id}" x="${+X(o.lon) + L[0]}" y="${+Y(o.lat) + L[1]}" text-anchor="${L[2]}" font-size="28" fill="var(--auf-panel)" stroke="var(--panel2)" stroke-width="6" paint-order="stroke">${h(o.name)}</text></a>`; }).join("")}
    <g id="leben" role="button" aria-label="Was laut Plan gerade passiert" hidden><circle class="puls" r="34"/><g class="bild"><circle class="knopf" r="31"/><text class="zeichen" y="14" text-anchor="middle" font-size="40"></text></g><circle class="punkt" r="12"/><g class="spruch"><rect rx="17"/><text font-size="27"></text></g></g></svg>`;
}
/* ---------- Was laut Plan gerade passiert ----------
   Keine Ortung: Uhrzeit und Tagesplan (inhalt_karte.py). Selbst eingetragene Punkte gehen vor, abgesagte fallen weg. */
let planAenderung = () => ({ aus: [], eigene: [] });                                   // jede App setzt hier ihren Weg zu den Änderungen ein
const minuten = z => { const m = /^(\d\d):(\d\d)$/.exec(z || ""); return m ? +m[1] * 60 + +m[2] : -1; };
/* Solange das Symbol außerhalb der Karte wäre (Anreise, Heimreise, zu Hause), bekommt die Karte oben einen Streifen mit den Halten. Das Symbol steht dort am Halt oder wandert mit */
const HALT_X = [70, 238, 690], HALT_Y = -74;
function anreise(l, ms) {
  const A = I.karte.anreise, d = datum(ms), m = ms % TAGMS / MIN, draussen = d < I.tage[0].d || d > I.tage.at(-1).d, amRand = l && l.p[0] === I.karte.rand[0] && l.p[1] === I.karte.rand[1]; if (!A || !l) return null;
  const s = draussen ? [0, 0, 0] : A.stuecke[d]?.filter(([ab]) => m >= ab).at(-1); if (!s || s[1] === null || (d === I.tage.at(-1).d && !amRand)) return null;
  const [, a, b] = s, teil = a === b ? 0 : l.teil ?? lage(ms, true)?.teil ?? .5; return { a, b, x: HALT_X[a] + (HALT_X[b] - HALT_X[a]) * teil, faehrt: a !== b, zurueck: d >= I.tage.at(-1).d, daheim: draussen };
}
function anreiseZeichnen(w) {
  const G = $("#anreise"), V = $(".landkarte"), [, , W, H] = V.getAttribute("viewBox").split(" ").map(Number), hoch = V.dataset.h ||= H, box = w ? `0 -140 ${W} ${+hoch + 140}` : `0 0 ${W} ${hoch}`;
  if (V.getAttribute("viewBox") !== box) V.setAttribute("viewBox", box); G.toggleAttribute("hidden", !w); if (!w) return;
  const start = HALT_X[w.zurueck ? 2 : 0], halt = (t, i) => { const an = !w.faehrt && i === w.a; return `<circle cx="${HALT_X[i]}" cy="${HALT_Y}" r="${an ? 11 : 8}" class="${an ? "an" : ""}"/><text x="${HALT_X[i]}" y="${HALT_Y + 46}" text-anchor="middle" font-size="27" class="${an ? "an" : ""}">${h(!i && w.daheim ? "Zuhause" : t)}</text>`; };
  const html = `<defs><linearGradient id="anreise-himmel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#17505f"/><stop offset=".6" stop-color="#124452"/><stop offset="1" stop-color="#124452" stop-opacity="0"/></linearGradient><radialGradient id="anreise-schein"><stop offset="0" stop-color="#ffe6a8" stop-opacity=".55"/><stop offset="1" stop-color="#ffe6a8" stop-opacity="0"/></radialGradient></defs><rect y="-140" width="${W}" height="222" fill="url(#anreise-himmel)"/>
    <path d="M${HALT_X[0]} ${HALT_Y}H${HALT_X[2]}" class="offen"/><path d="M${start} ${HALT_Y}H${w.x.toFixed(1)}" class="weg"/>${I.karte.anreise.halte.map(halt).join("")}<circle cx="${w.x.toFixed(1)}" cy="${w.faehrt ? HALT_Y : HALT_Y - 26}" r="54" fill="url(#anreise-schein)" class="schein"/>`;
  if (G.dataset.ist !== html) { G.dataset.ist = html; G.innerHTML = html; }
}
function lage(ms = jetzt(), nurPlan = false) {
  const K = I.karte, d = datum(ms), m = Math.floor(ms % TAGMS / MIN), n = I.tage.findIndex(t => t.d === d), tag = I.tage[n];
  if (!tag) { const vor = Math.round((zeitMs(I.tage[0].d) - zeitMs(d)) / TAGMS); return vor < 0 ? { art: "haus", text: "Wieder zu Hause", p: K.rand } : vor <= 3 ? { art: "koffer", text: vor === 1 ? "Die Koffer werden gepackt" : "Die Koffer stehen bereit", p: K.rand } : null; }
  const heimflug = n === I.tage.length - 1 && !new URLSearchParams(location.search).has("zeit") && Date.now() > Date.parse(I.meta.zone_bis), liste = n === I.tage.length - 1 && !heimflug && m < 630 ? K.morgen : K.leben[d];
  const [alt, neu, wechsel] = K.heim[d], heim = m < wechsel ? alt : neu, A = planAenderung(d), eigen = A.eigene.filter(([z]) => m >= minuten(z) && m < minuten(z) + 90).at(-1);
  if (eigen && !nurPlan) return { art: "eigen", text: eigen[1], p: heim, plan: true };
  const e = liste.find(([v, b]) => m >= v && m < b && !A.aus.some(z => Math.abs(minuten(z) - v) <= 20));
  if (e) {
    const [v, b, art, text, pts, a, z] = e, flugHin = n === 0 && b === 1440, noch = flugHin ? 1080 - m + 490 : b - m, dauer = flugHin || (n === 1 && v === 0 && art === "flug") ? 1080 - K.leben[I.tage[0].d].at(-1)[0] + 490 : b - v;      // der Hinflug geht über Mitternacht
    return { art, text, teil: Math.min(1, Math.max(0, 1 - noch / dauer)), p: aufKurve(pts, a, z, (ms % TAGMS / MIN - v) / (b - v)), plan: true, faehrt: z > a, noch: z > a || art === "flug" ? noch : 0 };
  }
  if (m >= 1410 || m < 450) { const t = m < 720 ? tag : I.tage[n + 1]; return { art: "schlafen", text: "Schlafenszeit", dazu: t ? `${m < 720 ? "Heute" : "Morgen"}: ${t.titel}` : "", p: heim }; }
  const o = I.orte.find(o => o.lon === heim[0]); return { art: "", text: o ? `${o.name.startsWith("Koh") ? "Auf" : "In"} ${o.name}` : "Unterwegs", p: heim, plan: true };
}
const nochText = m => m >= 90 ? `noch etwa ${Math.round(m / 60)} Stunden` : `noch etwa ${Math.max(5, Math.round(m / 5) * 5)} Minuten`;
function karteLeben() {
  const G = $("#leben"); if (!G) return; const ms = jetzt(), l = lage(ms), K = I.karte, Z = $("#lage"), { x, y } = kartenMass(), d = datum(ms), erster = I.tage[0].d, letzter = I.tage.at(-1).d;
  if (!l) anreiseZeichnen(null); G.toggleAttribute("hidden", !l); G.onclick ||= () => { getippt("bild"); spruchZeigen(); };      // eigener Empfänger: Tippen auf Gezeichnetes meldet das iPhone sonst nicht
   if (Z) Z.hidden = !l; if (!l) return;
  const w = anreise(l, ms); anreiseZeichnen(w); G.classList.toggle("amweg", !!w); G.dataset.richtung = w?.faehrt && l.art === "flug" ? (w.b > w.a ? "hin" : "her") : "";
  G.style.transform = w ? `translate(${w.x.toFixed(1)}px,${w.faehrt ? HALT_Y : HALT_Y - 30}px)` : `translate(${x(l.p[0]).toFixed(1)}px,${y(l.p[1]).toFixed(1)}px)`; const bild = l.art === "eigen" ? "📍" : K.arten[l.art]?.[0] || "", T = G.querySelector(".zeichen"); if (T.textContent !== bild) T.textContent = bild;
  G.dataset.art = l.art; G.classList.toggle("nurpunkt", !bild); G.classList.toggle("faehrt", !!l.faehrt);
  const thai = thaiMs(ms), t = thai % TAGMS / MIN, [auf, unter] = (K.sonne[datum(thai)] || ["06:41", "18:24"]).map(minuten), hell = Math.min(1, Math.max(0, Math.min((t - auf + 25) / 50, (unter + 25 - t) / 50))), reise = d >= erster && d <= letzter;
  document.querySelectorAll(".ortname").forEach(t => {                                  // der Name weicht dem Symbol aus
    const o = ortVon(t.dataset.ort), nah = bild && Math.hypot(x(o.lon) - x(l.p[0]), y(o.lat) - y(l.p[1])) < 36, a = t.getAttribute("text-anchor"); t.style.transform = !nah ? "" : a === "middle" ? "translateY(-20px)" : a === "end" ? "translateX(-14px)" : K.schild[o.id][1] > 40 ? "translateY(8px)" : "translateX(14px)";
  });
  $("#nacht").setAttribute("opacity", reise ? (1 - hell).toFixed(2) : 0);
  document.querySelectorAll(".etappenweg").forEach((w, i) => { const o = I.orte[i + 1]; w.classList.toggle("kommt", reise && (d < o.von || (d === o.von && ms % TAGMS / MIN < K.heim[d][2]))); });
  const text = `${l.plan ? '<span class="leise klein">Laut Plan gerade</span>' : ""}<b>${h(l.text)}</b><span class="leise klein">${[l.noch ? nochText(l.noch) : "", l.dazu || "", reise ? `${uhr(thai)} Uhr in Thailand` : ""].filter(Boolean).map(h).join(" · ")}</span>`; if (Z && Z.innerHTML !== text) Z.innerHTML = text;
}
const thaiMs = (ms = jetzt()) => { const d = datum(ms), im = d > I.tage[0].d && (d < I.tage.at(-1).d || (d === I.tage.at(-1).d && (new URLSearchParams(location.search).has("zeit") ? ms % TAGMS < 10.5 * STD : Date.now() < Date.parse(I.meta.zone_bis)))); return im ? ms : ms + 6 * STD; };      // vor und nach der Reise geht die App nach der Uhr zu Hause
const lageZeile = () => `<p class="lage" id="lage" hidden></p>`;
setInterval(() => { if (!document.hidden) ohneFehler(karteLeben); }, 20000);
/* Zeigt beim Öffnen, dass die Karte auf Antippen reagiert: Die Orte hüpfen kurz der Reihe nach, dann sagt das Symbol von selbst seinen Spruch.
   Der Spruch hört auf, sobald jemand selbst getippt hat, spätestens nach fünf Mal. Das Hüpfen kommt danach noch einmal bei jedem Öffnen der App, auf allen Geräten gleich */
let zuletztGewinkt = 0;
function kartenWink() {
  const K = $(".landkarte"), w = speicher.lies("wink") || {}, kennt = (w.n || 0) >= 5 || !!(w.ort && w.bild); if (!K || document.hidden || Date.now() - zuletztGewinkt < 90000 || (kennt && zuletztGewinkt)) return;
  zuletztGewinkt = Date.now(); K.classList.add("winkt"); if (kennt) return; speicher.setz("wink", { ...w, n: (w.n || 0) + 1 });
  if (!w.bild) setTimeout(() => { if (K.isConnected) ohneFehler(spruchZeigen); }, 2000);
}
const getippt = wo => speicher.setz("wink", { ...speicher.lies("wink"), [wo]: 1 });
addEventListener("click", e => { if (e.target.closest?.(".landkarte a")) getippt("ort"); });
function spruchZeigen() {                                                              // ein Spruch zum Symbol, verschwindet von selbst
  const G = $("#leben"); if (!G) return; const s = I.karte.arten[G.dataset.art]?.[1] || (G.dataset.art === "eigen" ? "Spontan dazugekommen!" : "Genau hier!"), S = G.querySelector(".spruch text"), B = G.querySelector(".spruch rect")
  const px = parseFloat(G.style.transform.slice(10)); S.setAttribute("text-anchor", px < 210 ? "start" : px > 550 ? "end" : "middle"); S.setAttribute("x", px < 210 ? Math.max(-24, 24 - px) : px > 550 ? Math.min(24, 736 - px) : 0); S.setAttribute("y", parseFloat(G.style.transform.split(",")[1]) < 100 ? 74 : -54);
  S.textContent = s; const b = S.getBBox(); Object.entries({ x: b.x - 15, y: b.y - 7, width: b.width + 30, height: b.height + 14 }).forEach(([k, v]) => B.setAttribute(k, v.toFixed(1))); G.classList.remove("sagt"); void G.getBoundingClientRect(); G.classList.add("sagt"); clearTimeout(spruchZeigen.weg); spruchZeigen.weg = setTimeout(() => G.classList.remove("sagt"), 2900);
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
    <div style="height:18px"></div>${landkarte()}${lageZeile()}<p class="klein leise" style="margin-top:8px">Vereinfacht gezeichnet. Ein Tipp auf einen Ort öffnet die Tipps dazu. Auch das Symbol lässt sich antippen.</p>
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
/* Eine Fassung liegt immer vollständig im Speicher. Gibt es online eine neue, wird sie geladen und die Seite neu geöffnet. Nachgesehen wird beim Öffnen, beim Zurückholen
   aus dem Hintergrund, sobald wieder Netz da ist und sonst alle fünf Minuten. Klappt es nicht, gleich noch einmal. Ist gerade ein Foto groß offen oder ein Text halb fertig, wartet das Neuladen so lange. */
let neuWartet = false;
function neuLaden() {
  const f = document.activeElement; if (!neuWartet || document.hidden || (f?.matches("input:not([type=checkbox]), textarea") && f.value) || halbfertig() || Math.abs(Date.now() - (speicher.lies("neu") || 0)) < 30000) return;
  speicher.setz("neu", Date.now()); neuWartet = false; location.reload();
}
function neueFassung() {
  navigator.storage?.persist?.().catch(() => { });                                    // Anmeldung und Fotos nicht von selbst aufräumen lassen
  const sw = navigator.serviceWorker; if (!sw) return;
  let vorher = !!sw.controller, naechste = 0, gut = 0, laeuft = 0;
  sw.addEventListener("controllerchange", () => { neuWartet = vorher; vorher = true; neuLaden(); });
  sw.addEventListener("message", e => { if (e.data?.lebt) e.ports[0]?.postMessage(1); });   // Diese Seite lädt sich selbst neu, sobald es passt
  const pruefen = async () => {
    if (document.hidden) return; neuLaden(); if (Date.now() - laeuft < 25000) return; laeuft = Date.now();          // hängt eine Anfrage, geht es nach 25 Sekunden trotzdem weiter
    try {
      if (I?.fassung) {                                                               // Der Wechsel kann im Hintergrund passiert sein, ohne dass diese Seite davon erfuhr: Dann fehlt ihr eigenes Lager
        const da = (await caches.keys()).filter(k => k.startsWith(I.fassung.slice(0, -14)) && /^\d{14}$/.test(k.slice(-14))); if (da.length && !da.includes(I.fassung)) { neuWartet = true; neuLaden(); }
      }
      if (Date.now() >= naechste && navigator.onLine !== false) {
        naechste = Date.now() + 10000; const r = await sw.register("sw.js", { updateViaCache: "none" }); await r.update(); gut = Date.now(); naechste = gut + (r.installing || r.waiting ? 30000 : 300000);
      }
    } catch { /* kein Netz: in zehn Sekunden noch einmal */ }
    laeuft = 0;
  };
  const gleich = () => { if (document.hidden) return; if (Date.now() - gut > 30000) naechste = 0; pruefen(); };
  pruefen(); setInterval(pruefen, 5000); document.addEventListener("visibilitychange", gleich); addEventListener("pageshow", gleich); addEventListener("online", gleich);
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
{ const u = new URL(location.href); if (u.searchParams.has("neu")) { u.searchParams.delete("neu"); history.replaceState(history.state, "", u); } }      // Kennung vom Neuladen nach einem Update wieder aus der Adresse nehmen
const LEER = { eintraege: [], aus: [], fotos: [] };
let T = LEER;                                                                       // was die Reisenden zuletzt eingetragen haben
const tagVon = d => I.tage.find(t => t.d === d);
planAenderung = d => ({ aus: tagVon(d).programm.filter(p => T.aus.includes(p.i)).map(p => p.z), eigene: T.eintraege.filter(e => e.d === d && minuten(e.z) >= 0).map(e => [e.z, e.t]) });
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
/* Was die Reisenden gelöscht haben, verschwindet auch aus dem Speicher dieses Geräts */
async function aufraeumen() {
  try { const da = new Set(T.fotos.map(f => f.i)), lager = await caches.open("familienfotos"); for (const r of await lager.keys()) if (!da.has(r.url.split("/").pop().split(".")[0])) await lager.delete(r); } catch { /* beim nächsten Mal */ }
}
let holt = false, veraltet = false;                                                   // veraltet: Neues kam, während ein Foto groß offen war
async function tagebuchHolen() {
  const A = I.tagebuch; if (!A || holt) return; holt = true;
  try {
    let text = null, r = await holen(A.ort, { Accept: "application/vnd.github+json" }).catch(() => null);
    if (r?.ok) text = atob((await r.json()).content.replace(/\s/g, ""));
    else if (!r || r.status === 403 || r.status === 429) { r = await holen(A.roh + "tagebuch.json"); if (r.ok) text = await r.text(); }
    if (text) { const neu = sauber(await auspacken(A, text)); if (!speicher.lies("gesehen")) speicher.setz("gesehen", neu.fotos.map(f => f.i));     // erster Besuch: ab hier zählt Neues
      if (JSON.stringify(neu) !== JSON.stringify(T)) { T = neu; speicher.setz("tagebuch", neu); aufraeumen(); if ($("dialog[open]")) veraltet = true; else neuZeichnen(); } }
  } catch { /* kein Netz: der letzte Stand bleibt stehen */ }
  holt = false;
}

/* ---------- Wer mitliest: einmal nach dem Vornamen fragen, beim Öffnen melden, höchstens alle zehn Minuten ----------
   Der Zugang dafür reicht nur bis zu dieser einen Liste. Ein Eintrag je Gerät: [1, letzter Besuch, {n: Vorname, g: Gerät, d: Besuchstage, s: Zustelladresse für Mitteilungen, h: Fotos mit Daumen hoch, v: Fassung der App, a: Tier}] */
const zu64 = u => { let s = ""; u.forEach(x => { s += String.fromCharCode(x); }); return btoa(s); };
async function einpacken(A, o) {
  const iv = crypto.getRandomValues(new Uint8Array(12)), k = await crypto.subtle.importKey("raw", b64(A.geheim), "AES-GCM", false, ["encrypt"]);
  return btoa(JSON.stringify({ iv: zu64(iv), daten: zu64(new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, k, new TextEncoder().encode(JSON.stringify(o))))) }));
}
const geraet = () => { const a = navigator.userAgent; return /iPhone/.test(a) ? "iPhone" : /iPad/.test(a) || (/Macintosh/.test(a) && navigator.maxTouchPoints > 1) ? "iPad" : /Android/.test(a) ? "Android-Gerät" : "Computer"; };
let gast = null, meldet = false;
function namenFragen(weiter) {
  document.body.innerHTML = `<main class="schloss"><h1>Wer liest mit?</h1><form><p>Tragt einmal euren Vornamen ein. Dann sehen wir, wer hier mitliest, wann und auf welchem Gerät, und wem ein Foto gefällt. Deinen Namen sehen nur wir beide. Du bekommst ein Reisetier, und nur das sehen die anderen auf dem Treppchen.</p><label for="name">Vorname<input id="name" type="text" autocomplete="given-name" autocapitalize="words" maxlength="40" required></label><p class="fehler" role="alert"></p><button class="knopf">Weiter</button></form></main>`;
  $("form").addEventListener("submit", e => {
    e.preventDefault(); const n = $("#name").value.trim().replace(/\s+/g, " "); if (!n) { $(".fehler").textContent = "Bitte einen Vornamen eintragen."; return; }
    gast = { i: "g" + zu64(crypto.getRandomValues(new Uint8Array(9))).replace(/\W/g, "x"), n }; speicher.setz("gast", gast); weiter();
  });
}
/* Jeder Vorname bekommt zufällig ein Tier, das noch niemand hat. Auf allen Geräten dasselbe, auch nach einer neuen Anmeldung */
function tierWaehlen(alle) {
  const k = n => String(n || "").trim().toLowerCase(), ich = k(gast.n), l = Object.values(alle).map(e => e?.[2] || {}).filter(g => TIERE[g.a]), mein = l.find(g => k(g.n) === ich)?.a, weg = new Set(l.map(g => g.a));
  if (mein) return mein; if (TIERE[gast.a] && !weg.has(gast.a)) return gast.a;
  const namen = Object.keys(TIERE), frei = namen.filter(t => !weg.has(t)), topf = frei.length ? frei : namen; return topf[Math.floor(Math.random() * topf.length)];
}
/* Stand der Runde fürs Treppchen: ohne Namen gemerkt, nur mit Tier, der eigene Eintrag ist gekennzeichnet. Nur wer selbst mitreist, sieht auch die Namen, wie in unserer App */
let rundeZuletzt = 0, rundeZeit = 0;
function rundeMerken(alle) {
  rundeZuletzt = rundeZeit = Date.now(); const k = n => String(n || "").trim().toLowerCase(), ich = k(gast.n), offen = reistMit(ich), nr = {};
  const stumm = Object.values(alle).map(e => e?.[2] || {}).filter(g => k(g.n) && (k(g.n) === ich || !reistMit(g.n))).map(g => [k(g.n) === ich ? "ich" : offen ? g.n.trim() : nr[k(g.n)] ||= "p" + (Object.keys(nr).length + 1), g.d, g.h || [], g.a]);
  if (JSON.stringify(stumm) !== JSON.stringify(speicher.lies("runde"))) speicher.setz("runde", stumm); rundeZeigen();
}
async function rundeHolen() {                                                          // höchstens einmal je Minute, solange die App offen ist
  const A = I.gaeste; if (!A || !gast || Date.now() - rundeZuletzt < 55000) return; rundeZuletzt = Date.now();
  try { const r = await holen(A.ort, { Accept: "application/vnd.github+json", Authorization: "Bearer " + A.marke }); if (r.ok) rundeMerken(await auspacken(A, atob((await r.json()).content.replace(/\s/g, "")))); } catch { /* der letzte Stand bleibt */ }
}
/* Nur austauschen, was sich geändert hat: Flamme und Bühne laufen dabei weiter */
function rundeZeigen() {
  if (!I) return; const f = ohneFehler(fieberStand, null), Z = $(".zumtreppchen"), K = $(".fieber.knapp"); if (!f) return;
  const neu = (E, html) => { if (!E) return; const t = document.createElement("template"); t.innerHTML = html; if (E.innerHTML !== t.innerHTML) { const auf = !!E.querySelector("details[open]"); E.innerHTML = html; const d = E.querySelector("details"); if (d) d.open = auf; } };
  if (K && !Z && ohneFehler(() => zumTreppchen(f)) && !$("dialog[open]")) return neuZeichnen(); neu(Z, ohneFehler(() => zumTreppchen(f)));
  if ($("#podest-oben")) { const [oben, unten] = ohneFehler(() => podest(f), ["", ""]); neu($("#podest-oben"), oben); neu($("#podest-unten"), unten); }
}
/* Eigener Stand, Rest nur als Plätze. Der heutige Besuch zählt sofort, auch ohne Netz. Wer mitreist, hat eine Flamme, aber keinen Platz */
function fieberStand() {
  if (!gast || !I.fieber) return null; const heute = heimDatum(), ich = gast.n.trim().toLowerCase(), alle = {};
  (speicher.lies("runde") || []).forEach(([n, d, l, a], i) => { if (n !== "reist") alle[i] = [1, 0, { n: n === "ich" ? ich : n, d, h: l, a }]; }); alle.selbst = [1, 0, { n: ich, d: [...(gast.d || []), heute], h: gast.h || [], a: gast.a }];
  const l = fieberListe(alle, T.fotos.map(f => f.i), heute), x = l.find(x => x.k === ich), bisher = I.tage.filter(t => t.d <= heute).length, vorher = x.d.filter(d => d < heute).at(-1);
  return { ...x, bisher, luecke: vorher && x.d.includes(heute) ? Math.round((zeitMs(heute) - zeitMs(vorher)) / TAGMS) - 1 : 0, runde: l.filter(y => y.platz).sort((a, b) => a.platz - b.platz || (b.k === ich) - (a.k === ich)) };      // bei Gleichstand steht man selbst vorn
}
async function gastMelden() {
  const A = I.gaeste, heute = heimDatum(); if (!A || !gast || meldet) return;
  if (!gast.d?.includes(heute)) { gast.d = [...(gast.d || []), heute]; speicher.setz("gast", gast); }                // auch auf dem Gerät: ein Besuch ohne Netz wird beim nächsten Mal nachgetragen
  const v = I.fassung?.slice(-14); if (gast.m === heute && gast.v === v && Math.abs(Date.now() - (gast.t || 0)) < 600000) return rundeHolen(); meldet = true;
  const kopf = { Accept: "application/vnd.github+json", Authorization: "Bearer " + A.marke };
  try {
    for (let mal = 0; mal < 5; mal++) {
      const r = await holen(A.ort, kopf); let alle = {}, sha;
      if (r.ok) { const j = await r.json(); sha = j.sha; alle = await auspacken(A, atob(j.content.replace(/\s/g, ""))); } else if (r.status !== 404) break;
      const stand = JSON.stringify([gast.s, gast.h]), da = alle[gast.i]?.[2], tier = tierWaehlen(alle); alle[gast.i] = [1, Date.now(), { n: gast.n, g: geraet(), d: [...new Set([...(da?.d || []), ...(gast.d || []), heute])].sort(), ...(gast.s ? { s: gast.s } : {}), ...(gast.h?.length ? { h: gast.h } : {}), ...(v ? { v } : {}), a: tier }];
      const w = await holen(A.ort, kopf, { method: "PUT", body: JSON.stringify({ message: "Besuch", content: await einpacken(A, alle), ...(sha ? { sha } : {}) }) });
      if (w.ok && JSON.stringify([gast.s, gast.h]) !== stand) continue;                   // inzwischen Mitteilungen umgestellt oder Daumen gehoben: noch einmal
      if (w.ok) { const neu = gast.a !== tier; gast.a = tier; gast.m = heute; gast.v = v; gast.t = Date.now(); speicher.setz("gast", gast); if (neu && I && $(".gruss") && !$("dialog[open]")) { neuZeichnen(); huepfen(); } ohneFehler(() => rundeMerken(alle)); break; }
      if (w.status !== 409 && w.status !== 422) break;
      await new Promise(ok => setTimeout(ok, 300 + Math.random() * 900));                // ein anderes Gerät war schneller: neu holen
    }
  } catch { /* kein Netz: beim nächsten Nachsehen */ }
  meldet = false;
}

/* ---------- Mitteilungen ----------
   Auf iPhone und iPad gehen sie nur, wenn die App als Symbol auf dem Home-Bildschirm liegt, und überall nur nach einem Antippen. Die Adresse des Geräts (s) steht verschlüsselt in der Gästeliste.
   Gefragt wird mit einer kleinen Karte auf der Startseite. Nach „Später“ kommt sie in drei Tagen wieder, nach dem dritten Mal nie mehr. Dann bleibt die Zeile ganz unten. */
const alsApp = () => navigator.standalone === true || matchMedia("(display-mode:standalone)").matches;
const pushGeht = () => !!(I.push && I.gaeste && gast && (alsApp() || geraet() === "Android-Gerät") && "PushManager" in window && "Notification" in window && navigator.serviceWorker);
const nurMitSymbol = () => !!(I.push && I.gaeste && gast && !alsApp() && /^iP/.test(geraet()));
const pushAn = () => !!gast?.s && pushGeht() && Notification.permission === "granted";
const abgelehnt = () => gast.nein ?? (gast.spaeter ? 1 : 0), fragtNoch = () => abgelehnt() < 3 && Math.abs(Date.now() - (gast.spaeter > 1 ? gast.spaeter : 0)) > 3 * TAGMS;      // spaeter war früher nur 1, ohne Zeitpunkt
let pushText = "", pushNeu = false;
const TEILEN = '<svg viewBox="0 0 24 24" role="img" aria-label="Teilen"><path d="M12 15V3.500M8 7l4-4 4 4M8.500 10.500H6V21h12V10.500h-2.500"/></svg>';
const GLOCKE = '<svg class="glocke" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.500a6 6 0 0 0-6 6c0 5-2 6.500-2 7.500h16c0-1-2-2.500-2-7.500a6 6 0 0 0-6-6zM10 20a2.200 2.200 0 0 0 4 0"/></svg>';
function pushFrage() {
  const karte = (titel, text, mehr = "", auf = "") => `<div class="karte bescheid">${GLOCKE}<div><h3>${titel}</h3><p>${text}</p>${mehr}</div>${auf}</div>`;
  if (pushNeu && pushAn()) return karte("Geschafft!", "Ab jetzt sagen wir dir Bescheid.");
  const art = pushAn() ? "" : pushGeht() ? (Notification.permission === "denied" ? "gesperrt" : "an") : nurMitSymbol() ? "symbol" : ""; if (!art || !fragtNoch()) return "";
  const neu = ungesehen(), titel = neu.length === 1 ? `Ein neues ${neu[0].m ? "Video" : "Foto"}, und keiner sagt Bescheid?` : neu.length ? `Neue ${arten(neu)}, und keiner sagt Bescheid?` : "Sollen wir dir Bescheid geben?", spaeter = '<button type="button" class="link" data-push="spaeter">Später</button>';
  const schritte = l => `<ol class="schritte" hidden>${l.map(x => `<li>${x}</li>`).join("")}</ol>`, text = `Dein ${geraet().replace(/^And.*/, "Handy")} meldet dir neue Fotos, nachts nie. Ausschalten geht jederzeit.`;
  if (art === "an") return karte(titel, text, `${pushText ? `<p class="fehler" role="alert">${h(pushText)}</p>` : ""}<div class="tun"><button type="button" class="link an" data-push="an">Einschalten</button>${spaeter}</div>`);
  return karte(titel, text, `<div class="tun"><button type="button" class="link an" data-push="zeigen" aria-expanded="false">So geht es</button>${spaeter}</div>`, schritte(art === "gesperrt"
    ? ["Einstellungen des Geräts öffnen", "„Mitteilungen“, dann „Thailand 2027“ antippen", "„Mitteilungen erlauben“ einschalten"]
    : [`„Teilen“ ${TEILEN} antippen, oft im Menü direkt neben der Adresse`, "„Zum Home-Bildschirm“ wählen, notfalls erst „Mehr anzeigen“, dann „Hinzufügen“", "Über das neue Symbol öffnen, mit Passwort und demselben Vornamen anmelden, „Einschalten“ antippen"]));
}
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
    if (art === "spaeter") { gast.nein = abgelehnt() + 1; gast.spaeter = Date.now(); speicher.setz("gast", gast); }
    else if (art === "aus") { const r = await navigator.serviceWorker.ready; await (await r.pushManager.getSubscription())?.unsubscribe(); gast.nein = 3; gast.spaeter = Date.now(); pushMerken(null); }
    else if (await Notification.requestPermission() === "granted") { pushMerken(await hoechstens(pushAbo(), 25000)); pushNeu = true; addEventListener("hashchange", () => { pushNeu = false; }, { once: true }); }
  } catch { pushText = "Das hat gerade nicht geklappt. Bitte später noch einmal versuchen."; }
  neuZeichnen(); if (pushNeu) huepfen();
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
const fotoLaden = img => { img.onload = () => img.closest("figure").classList.toggle("hochkant", img.naturalHeight > img.naturalWidth); fotoAdresse(img.dataset.foto).then(a => { img.src = a; }).catch(() => { img.closest("button").classList.add("fehlt"); }); };
const punkte = d => [...tagVon(d).programm.filter(p => !T.aus.includes(p.i)), ...T.eintraege.filter(e => e.d === d).map(e => ({ i: e.i, z: e.z || "", t: e.t, eigen: true, de: deutscheZeit(d, e.z || "") }))].sort((a, b) => rang(a.z) - rang(b.z));
const zeitText = z => /^\d\d:\d\d$/.test(z) ? z + " Uhr" : z;
/* Fotos eines Tages nach Programmpunkten, in der Reihenfolge des Tages. Ohne Punkt stehen sie am Schluss. */
function gruppen(d) {
  const l = T.fotos.filter(f => f.d === d), P = punkte(d), da = new Set(P.map(p => p.i));
  return [...P.map(p => ({ p, l: l.filter(f => f.p === p.i) })), { p: null, l: l.filter(f => !da.has(f.p)) }].filter(g => g.l.length);
}
const fotosZu = p => T.fotos.filter(f => f.p && f.p === p.i);
const alleFotos = () => I.tage.flatMap(t => gruppen(t.d).flatMap(g => g.l.map(f => ({ ...f, punkt: g.p }))));
/* Fotos stehen als Mosaik nebeneinander: alle auf einen Blick, nichts versteckt sich hinter einem Wisch. Der Text liegt im Bild, darum bekommt ein Foto mit Text möglichst einen breiten Platz.
   Die Reihenfolge bleibt immer die des Tages. Reihen: weit = 1 Bild, zwei, drei, links/rechts = ein großes und daneben zwei kleine übereinander. Gewählt wird die Aufteilung mit den wenigsten Nachteilen.
   eng: im Tagesplan, dort ist die Spalte schmal; gezeigt werden höchstens vier, das vierte sagt dann, wie viele es noch sind */
const MOSAIK = [["weit", 1, 4, []], ["zwei", 2, 2, []], ["drei", 3, 1.5, [0, 1, 2]], ["links", 3, 2, [1, 2]], ["rechts", 3, 2.05, [0, 1]]];
function mosaikPlan(last, eng) {                                                          // last: wie schlecht ein Bild auf eine kleine Kachel passt, 0 = gut
  const gross = x => x === "links" || x === "rechts", best = [[0, []]];
  for (let bis = 1; bis <= last.length; bis++) for (const [art, n, preis, schmal] of MOSAIK) {
    const ab = bis - n; if (ab < 0) continue; const [bisher, reihen] = best[ab];
    const summe = bisher + preis + (gross(art) ? (ab ? (gross(reihen.at(-1)) ? .8 : 0) : -.7) : 0) + schmal.reduce((x, k) => x + last[ab + k], 0);
    if (!best[bis] || summe < best[bis][0] - 1e-9) best[bis] = [summe, [...reihen, art]];
  }
  return best[last.length][1];
}
function fotoRaster(alle, { mitText = true, eng = false } = {}) {
  if (!alle.length) return ""; const l = eng ? alle.slice(0, 4) : alle, mehr = alle.length - l.length ? alle.length - 3 : 0;
  const bild = (f, k) => { const rest = mehr && k === 3, neu = neuDa.has(f.i);
    return `<figure${neu ? ' class="neu"' : ""}><button type="button"${rest ? "" : filmMarke(f.m)} data-gross="${h(f.i)}" aria-label="${rest ? `Noch ${mehr} weitere ansehen` : `${neu ? "Neu: " : ""}${h(f.b || (f.m ? "Video vom " : "Foto vom ") + langDatum(f.d))}, ${f.m ? "ansehen" : "groß ansehen"}`}"><img data-foto="${h(f.i)}" alt=""></button>${rest ? `<span class="nochmehr" aria-hidden="true">+${mehr}</span>` : `${mitText && f.b ? `<figcaption${f.m ? ' class="amfilm"' : ""}><span>${h(f.b)}</span></figcaption>` : ""}${daumenKlein(f.i)}`}</figure>`; };
  if (l.length === 1) return `<div class="mosaik allein">${bild(l[0], 0)}</div>`;
  let k = 0; return `<div class="mosaik${eng ? " eng" : ""}">${mosaikPlan(l.map((f, i) => { const t = mitText && f.b; return mehr && i === 3 ? 0 : f.m && (t || eng) ? 5 : t ? (eng ? 5 : 1.5) : 0; }), eng).map(art => { const n = MOSAIK.find(m => m[0] === art)[1], r = l.slice(k, k + n).map((f, i) => bild(f, k + i)).join(""); k += n; return `<div class="mr-${art}">${r}</div>`; }).join("")}</div>`;
}

/* Daumen hoch: ein Antippen, noch eins nimmt ihn zurück. Steht im eigenen Eintrag der Gästeliste, nur die Reisenden sehen, von wem er kommt. Ohne Netz geht er beim nächsten Nachsehen raus */
const DAUMEN = '<svg class="daumen" viewBox="0 0 24 24" aria-hidden="true"><path d="M7.500 10.800 11.300 3.200c1.700 0 2.700 1.100 2.700 2.700v3.300h4.600c1.400 0 2.400 1.200 2.100 2.600l-1.300 6.500c-.2 1-1.100 1.700-2.100 1.700H7.500zM3.300 10.800h4.200V20H3.300z"/></svg>';
const daumenKnopf = id => { if (!I.gaeste || !gast) return ""; const an = !!gast.h?.includes(id); return `<button type="button" class="mag" data-daumen="${h(id)}" aria-pressed="${an}">${DAUMEN}<span>${an ? "Gefällt dir" : "Gefällt mir"}</span></button>`; };
const daumenKlein = id => !I.gaeste || !gast ? "" : `<button type="button" class="magklein" data-daumen="${h(id)}" aria-pressed="${!!gast.h?.includes(id)}" aria-label="Gefällt mir">${DAUMEN}</button>`;
let daumenWarten = 0;
function daumenKlick(b) {
  const id = b.dataset.daumen, an = !gast.h?.includes(id); gast.h = an ? [...(gast.h || []), id] : gast.h.filter(x => x !== id); delete gast.m; speicher.setz("gast", gast);
  document.querySelectorAll(`[data-daumen="${CSS.escape(id)}"]`).forEach(x => { x.setAttribute("aria-pressed", an); const t = x.querySelector("span"); if (t) t.textContent = an ? "Gefällt dir" : "Gefällt mir"; }); ohneFehler(rundeZeigen); clearTimeout(daumenWarten); daumenWarten = setTimeout(gastMelden, 1200);
}
/* Ein Foto groß: Beschriftung darunter, weiter mit Pfeil, Wischen oder Tastatur.
   Nach oben oder unten wegschieben schließt: Das Bild folgt dem Finger und wird kleiner, dahinter kommt die Seite zum Vorschein. Weit genug oder schnell genug gezogen geht es zu, sonst federt es zurück. So muss niemand das Kreuz oben in der Ecke erreichen */
function grossFenster() {
  const D = document.createElement("dialog"); let von = null; D.className = "gross"; D.tabIndex = -1; document.body.append(D);
  const blaettern = weiter => D.querySelector(weiter ? "[data-weiter]" : "[data-zurueck]").click();
  visualViewport?.addEventListener("resize", () => D.classList.toggle("nah", visualViewport.scale > 1.05));
  let weg = "", oben = false, seit = 0, zuletzt = [0, 0, 0];                                                     // weg: in welche Richtung diese Berührung geht. zuletzt: Strecke, Zeitpunkt, Tempo
  const stellen = y => { const k = Math.min(1, Math.abs(y) / innerHeight); D.style.transform = y ? `translateY(${y.toFixed(1)}px) scale(${(1 - k * .16).toFixed(4)})` : ""; D.style.borderRadius = y ? "26px" : ""; D.style.setProperty("--dunkel", (1 - Math.min(1, k * 1.7)).toFixed(3)); };
  const zurueck = () => { const ab = D.style.transform; stellen(0); if (ab && !ohneBewegung()) D.animate({ transform: [ab, "none"], borderRadius: ["26px", "0px"] }, { duration: 260, easing: "cubic-bezier(.2,.9,.3,1)" }); };
  const hinaus = async y => {
    if (!ohneBewegung()) { const a = D.animate({ transform: [D.style.transform, `translateY(${Math.sign(y) * innerHeight}px) scale(.84)`] }, { duration: Math.max(140, 260 * (1 - Math.abs(y) / innerHeight)), easing: "ease-out", fill: "forwards" }); D.style.setProperty("--dunkel", 0); await Promise.race([a.finished.catch(() => { }), new Promise(ok => setTimeout(ok, 400))]); D.close(); a.cancel(); } else D.close();
    stellen(0); speicher.setz("gewischt", 9);                                             // kennt die Geste, der Hinweis kommt nicht mehr
  };
  D.addEventListener("touchstart", e => {
    if (e.touches.length > 1 && weg === "zu") zurueck(); weg = ""; const V = e.target.closest("video")?.getBoundingClientRect(), x = e.touches[0].clientX, y = e.touches[0].clientY;
    von = e.touches.length === 1 && !(visualViewport?.scale > 1.05) ? [x, y, !!V && y > V.bottom - 90, !!V] : null; seit = e.timeStamp; zuletzt = [0, seit, 0];                    // unten im Video liegen dessen eigene Regler
  }, { passive: true });
  D.addEventListener("touchmove", e => {
    if (!von || e.touches.length > 1) return; const x = e.touches[0].clientX - von[0], y = e.touches[0].clientY - von[1];
    if (!weg) { if (Math.hypot(x, y) < 9) return; weg = Math.abs(y) > 1.2 * Math.abs(x) && !von[2] ? "zu" : "quer"; oben = y < 0; }
    if (weg !== "zu") return; const zug = Math.max(0, (oben ? -y : y) - 9), dt = e.timeStamp - zuletzt[1]; if (dt > 0) zuletzt = [zug, e.timeStamp, (zug - zuletzt[0]) / dt]; stellen(oben ? -zug : zug);
  }, { passive: true });
  D.addEventListener("touchend", e => {
    if (!von) return; const x = e.changedTouches[0].clientX - von[0], y = e.changedTouches[0].clientY - von[1], film = von[3]; von = null;
    if (weg === "zu") { const [zug, , tempo] = zuletzt, schnitt = zug / Math.max(1, e.timeStamp - seit); return tempo > -.25 && (zug > innerHeight * .16 || (zug > 30 && Math.max(tempo, schnitt) > .4)) ? hinaus(oben ? -zug : zug) : zurueck(); }      // wer wieder zurückschiebt, will nicht schließen
    if (!film && Math.abs(x) > 45 && Math.abs(x) > 1.5 * Math.abs(y)) blaettern(x < 0);
  });
  D.addEventListener("touchcancel", () => { if (weg === "zu") zurueck(); von = null; weg = ""; });
  D.addEventListener("keydown", e => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); blaettern(e.key === "ArrowRight"); } });
  D.addEventListener("close", () => { D.querySelector("video")?.pause(); zahlNeu(); if (veraltet) { veraltet = false; neuZeichnen(); } });
  return D;
}
function grossZeigen(id) {
  const l = alleFotos(), i = l.findIndex(f => f.i === id); if (i < 0) return; if (speicher.lies("gesehen")) alsGesehen([id]);
  const D = $("dialog.gross") || grossFenster(), f = l[i], ort = ortVon(tagVon(f.d).ort), wann = [langDatum(f.d), f.punkt?.z && zeitText(f.punkt.z)].filter(Boolean).join(", ");
  const titel = f.b || f.punkt?.t || wann, dazu = [f.b && f.punkt?.t, titel !== wann && wann, ort?.name].filter(Boolean).join(" · ").replace(/(\d\.) (?=[A-Z])/g, "$1\u00a0").replace(/ Uhr/g, "\u00a0Uhr");
  const pfeil = (n, name, text, zeichen) => `<button type="button" data-${name} data-gross="${h(l[n]?.i || "")}"${l[n] ? "" : " disabled"} aria-label="${text}">${zeichen}</button>`;
  D.innerHTML = `${f.m ? `<video controls playsinline aria-label="${h(titel)}"></video>` : `<img alt="${h(titel)}">`}<div class="unter"><p class="titel">${h(titel)}</p>${dazu ? `<p>${h(dazu)}</p>` : ""}${f.m ? '<p class="laden" role="status">Video wird geladen …</p>' : ""}</div><div class="leiste2">${daumenKnopf(id)}<div class="blaettern">${pfeil(i - 1, "zurueck", "Voriges Bild", "‹")}<span>${i + 1} von ${l.length}</span>${pfeil(i + 1, "weiter", "Nächstes Bild", "›")}</div></div><button type="button" class="zu" data-zu aria-label="Schließen">×</button><span class="griff" aria-hidden="true">${(speicher.lies("gewischt") || 0) > 5 || !("ontouchstart" in window) ? "" : "<small>Nach oben oder unten wischen schließt</small>"}</span>`;
  const bild = D.querySelector("img, video"); if (!bilder.has(id)) D.style.removeProperty("--bild");
  fotoAdresse(id).then(a => { bild[f.m ? "poster" : "src"] = a; if (bild.isConnected) D.style.setProperty("--bild", `url("${a}")`); }).catch(() => { if (!f.m) D.querySelector(".titel").textContent = "Dieses Foto lässt sich gerade nicht laden."; });
  if (f.m) { const s = D.querySelector(".laden"); videoAdresse(id, f.m[0], n => { s.textContent = `Video wird geladen … ${n} %`; }).then(a => { s.remove(); if (bild.isConnected && D.open) { filmPflegen(bild); bild.src = a; bild.play().catch(() => { }); } }).catch(() => { s.textContent = "Das Video lässt sich gerade nicht laden."; }); }
  [l[i + 1], l[i - 1]].forEach(n => { if (n) fotoAdresse(n.i).catch(() => { }); });          // Nachbarn schon holen, damit Blättern nicht wartet
  if (!D.open) { D.showModal(); speicher.setz("gewischt", (speicher.lies("gewischt") || 0) + 1); } D.focus();                                                // Fokus aufs Fenster: kein Rahmen um den Pfeil, Pfeiltasten gehen weiter
}

/* ---------- Seiten ---------- */
/* Wie in unserer App: Der Link oben links führt dorthin zurück, wo man herkam. Das feste Ziel gilt nur ohne Vorgänger */
const seitenName = ziel => { const [, s = "heute", a] = ziel.split("/"); return s === "fieber" ? "Reisefieber" : s === "heute" ? (tagVon(a) ? kurzDatum(a) : "Heute") : s === "orte" && ortVon(a) ? ortVon(a).name : WEGE.find(w => w[0] === s)?.[1] || "Zurück"; };
const zurueckLink = fest => { const v = fest && history.state?.von; return !fest ? "" : `<a class="zurueck" href="${h(v || fest[1])}"${v ? " data-zurueck" : ""}>‹ ${h(v ? seitenName(v) : fest[0])}</a>`; };
/* dazu: auf den Tagesseiten, macht den Kopf knapp; die Reise steht vorn, das Tier spricht darunter */
const kopf = (titel, text = "", zurueck = null, ueber = "", dazu = null) => `<header class="kopf${dazu ? " knapp" : ""}"${dazu ? " data-wetter" : ""}><div class="breite">${zurueckLink(zurueck)}${ueber ? `<p class="ueber">${h(ueber)}</p>` : ""}<h1>${h(titel)}</h1>${text ? `<p>${h(text)}</p>` : ""}${dazu || ""}</div></header>`;
/* Persönliche Begrüßung auf der Startseite: bei jedem Besuch anders, nach der Uhr des Geräts, dem Tier, dem Ort und dem, was gerade läuft. Antippen bringt je Besuch drei weitere Sprüche, höchstens acht am Tag: So entdeckt man bis zum Ende der Reise fast alle, kann sie aber nicht durchblättern.
   Gemerkt wird: n = wievielter, t = wann, g = Gruß, s = Spruch, w = vorgestelltes Tier, tipp = Tipps in diesem Besuch, tag = [Tag, Tipps an diesem Tag], alt = zuletzt gezeigte */
function spruchNeu(getippt) {
  const S = I.sprueche, v = speicher.lies("spruch") || { n: 0, alt: [] }, T = TIERE[gast.a], zieh = l => { const frei = (l || []).filter(x => !v.alt.includes(x) && !(getippt && x.startsWith("Tipp auf"))); return frei[Math.floor(Math.random() * frei.length)]; };
  if (T && v.w !== gast.a) { v.w = gast.a; v.s = `Dein Reisetier: ${T[0]}. ${T[1]}`; }                         // neues Tier: erst einmal vorstellen
  else {
    const l = ohneFehler(lage, null), ort = tagVon(datum(jetzt()))?.ort, quellen = [S.tiere[gast.a], S.wissen, S.lage[l?.art], S.spass, S.orte[ort], S.wissen], n = v.n++;
    let s; for (let k = 0; k < quellen.length && !s; k++) s = zieh(quellen[(n + k) % quellen.length]); if (!s) { v.alt = v.alt.slice(-15); s = zieh(S.spass) || S.spass[0]; } v.s = s; v.alt = [...v.alt, s].slice(-70);
  }
  const heute = heimDatum(); v.tipp = getippt ? (v.tipp || 0) + 1 : 0; if (v.tag?.[0] !== heute) v.tag = [heute, 0]; if (getippt) v.tag[1]++; if (!getippt || !v.g) { const h = new Date().getHours(), G = S.gruesse, l = [...(h >= 5 && h < 11 ? G.morgen : h >= 11 && h < 18 ? G.tag : h >= 18 && h < 23 ? G.abend : G.nacht), ...(h >= 5 && h < 23 ? G.immer : [])].filter(x => x !== v.g); v.g = l[Math.floor(Math.random() * l.length)]; v.t = Date.now(); }
  speicher.setz("spruch", v); return v;
}
/* Punkte wie beim Schreiben im Chat: Das Tier hat noch etwas zu sagen. Sie sind immer da und blinken immer, fehlende Punkte hält man für einen Fehler.
   Ist der Vorrat für diesen Besuch oder für heute erzählt, sagt das Tier es beim Antippen selbst.
   Sie leuchten langsam nacheinander auf. Gezeichnet wird Bild für Bild wie die Flamme, nicht per CSS: So bleiben sie nach Wischen oder App-Wechsel nicht stehen */
const spruchRest = v => Math.max(0, Math.min(3 - (v.tipp || 0), v.tag?.[0] === heimDatum() ? 8 - v.tag[1] : 8)), PUNKTE = '<i class="punkte" aria-hidden="true"><u></u><u></u><u></u></i>';
const pause = (v, alt) => { const P = I.sprueche.pause, l = (v.tag?.[0] === heimDatum() && v.tag[1] >= 8 ? P.morgen : P.spaeter).filter(x => x !== alt); return l[Math.floor(Math.random() * l.length)]; };
let punkteZuletzt = -1e9;                                  // noch nie, auch in den ersten Sekunden nach dem Öffnen
function punkteAn() {
  if (ohneBewegung() || performance.now() - punkteZuletzt < 1500) return;              // läuft schon
  const weich = x => x * x * (3 - 2 * x), bild = t => {
    const P = $(".punkte"); if (!P) { punkteZuletzt = -1e9; return; } punkteZuletzt = performance.now();
    [...P.children].forEach((u, k) => { const x = ((t / 3300 - k / 6) % 1 + 1) % 1, v = x < .22 ? weich(x / .22) : x < .34 ? 1 : x < .62 ? weich((.62 - x) / .28) : 0; u.style.opacity = (.25 + .75 * v).toFixed(3); u.style.transform = `scale(${(.82 + .36 * v).toFixed(3)})`; });
    requestAnimationFrame(bild);
  };
  punkteZuletzt = performance.now(); requestAnimationFrame(bild);
}
function begruessung() {
  if (!gast || !I.sprueche) return ""; let v = speicher.lies("spruch"); if (!v?.g || Math.abs(Date.now() - v.t) > 20 * MIN || (TIERE[gast.a] && v.w !== gast.a)) v = spruchNeu(); const T = TIERE[gast.a];
  return `<button type="button" class="gruss" data-spruch><span class="blase"><b>${h(v.g.replace("{n}", gast.n))}</b>${PUNKTE}<span class="satz">${h(v.s)}</span><svg class="zipfel" viewBox="0 0 16 18" aria-hidden="true"><path d="M0 1C3 8 8 12 16 13 10 18 3 17 0 14z"/></svg></span>${T ? tierBild(gast.a) : ""}</button>`;
}
const huepfen = () => { const t = $(".gruss .tier"); if (t && !ohneBewegung()) t.animate({ transform: ["none", "translateY(-9px) rotate(-7deg)", "none", "translateY(-3px) rotate(3deg)", "none"] }, { duration: 560, easing: "ease-out" }); };
const leiste = (d, heute) => `<nav class="tage" aria-label="Tage">${I.tage.map(t => { const x = new Date(zeitMs(t.d)); return `<a href="#/heute/${t.d}" style="${farbe(t.ort)}"${t.d === d ? ' aria-current="date"' : ""}${t.d === heute ? ' class="heute"' : ""}>${TAG[x.getUTCDay()]}<b>${x.getUTCDate()}</b></a>`; }).join("")}</nav>`;
const nachrichten = d => punkte(d).filter(p => p.eigen && !p.z).map(p => `<div class="notiz"><small>Nachricht von uns</small><p>${h(p.t)}</p>${fotoRaster(fotosZu(p))}</div>`).join("");
const imPlan = d => punkte(d).filter(p => !p.eigen || p.z);
function laeuftGerade(d) {
  const n = jetzt(); let a = -1; if (d !== datum(n)) return a;
  imPlan(d).forEach((p, i) => { const z = p.z.replace(/^ca\. |^bis /, ""), t = /^\d\d:\d\d$/.test(z) ? zeitMs(d + " " + z) : Infinity; if (t <= n && !(p.eigen && n - t > 90 * MIN)) a = i; });
  return a;
}
const NADEL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21.500c4.500-5 6.800-8.500 6.800-11.700a6.800 6.800 0 0 0-13.600 0c0 3.200 2.300 6.700 6.800 11.700z"/><circle cx="12" cy="9.800" r="2.400"/></svg>';
function programm(tag) {
  const l = imPlan(tag.d), aktiv = laeuftGerade(tag.d);
  if (!l.length) return `<p class="leise">Der Plan für diesen Tag ändert sich gerade. Sobald es etwas Neues gibt, steht es hier.</p>`;
  return `<ol class="ablauf" data-tag="${tag.d}">${l.map((p, i) => { const fest = /^\d\d:\d\d$/.test(p.z); return `<li class="${p.eigen ? "eigen" : ""}${i === aktiv ? " jetzt" : ""}"${i === aktiv ? ' aria-current="time"' : ""}><time>${h(p.z)}${fest ? `<small>${p.de ? "deutsche Zeit" : `bei euch ${beiEuch(p.z)}`}</small>` : ""}</time><div>${p.eigen ? '<small class="marke ja">von uns ergänzt</small>' : ""}<h3>${h(p.t)}</h3>${p.x ? `<p>${h(p.x)}</p>` : ""}${p.l ? `<div class="fuss">${verweis(p.l[0], p.l[1])}</div>` : ""}${fotoRaster(fotosZu(p), { eng: true })}</div>${p.k ? `<a class="nadel" href="${h(karteLink(p.k))}" target="_blank" rel="noopener noreferrer" aria-label="Karte: ${h(p.t)}">${NADEL}Karte</a>` : ""}</li>`; }).join("")}</ol>`;
}
function seiteTag(arg) {
  const heute = datum(jetzt()), erster = I.tage[0].d, letzter = I.tage.at(-1).d, vorher = heute < erster, nachher = heute > letzter;
  if (!tagVon(arg) && (vorher || nachher)) return vorher ? seiteVorher(heute) : seiteNachher();
  const tag = tagVon(arg) || tagVon(heute), ort = ortVon(tag.ort), da = new Set(punkte(tag.d).map(p => p.i)), fotos = T.fotos.filter(f => f.d === tag.d && !da.has(f.p));
  return `${kopf(tag.titel, tag.text, null, `${langDatum(tag.d)}${ort ? ", " + ort.name : ""}`, tag.d === heute ? ohneFehler(begruessung) : "")}${leiste(tag.d, heute)}<main class="breite">
    ${tag.d === heute ? ohneFehler(lageKarte) + ohneFehler(fieberKarte) + pushFrage() : ""}${nachrichten(tag.d)}${tag.d === heute ? ohneFehler(neueFotos) : ""}<div class="spalten"><div><h2>${tag.d === heute ? "Heute" : tag.d < heute ? "Das war geplant" : "Geplant"}</h2>${programm(tag)}</div>
    <div>${fotos.length ? `<h2>${arten(fotos)} vom Tag</h2>${fotoRaster(fotos)}` : ""}
    ${ort ? `<h2>Hier schlafen wir</h2><div class="karte"><h3>${h(ort.hotel ? ort.hotel[0] : "Steht noch nicht fest")}</h3><p class="leise">${h(ort.name)}, ${spanne(ort)}</p>${ort.hotel ? `<p class="fuss">${kLink(ort.hotel[1])}</p>` : ""}</div><p class="fuss">${verweis(`Was es ${ort.name.startsWith("Koh") ? "auf" : "in"} ${ort.name} alles gibt`, "#/orte/" + ort.id)}</p>` : ""}</div></div>${tag.d === heute ? pushZeile() : ""}</main>`;
}
/* Was mit der Uhr geht, läuft auch in einer offenen App weiter: Karte, Programmpunkt und Anrede */
function mitDerUhr() {
  if (document.hidden) return; const neu = (alt, html) => { if (!alt || !html) return; const t = document.createElement("template"); t.innerHTML = html; if (t.content.firstElementChild && !alt.isEqualNode(t.content.firstElementChild)) alt.replaceWith(t.content.firstElementChild); };
  const G = $("main .gerade"); if (G) { const t = document.createElement("template"); t.innerHTML = ohneFehler(() => lageKarte(G.getAttribute("href"))); const g = t.content.firstElementChild, w = G.querySelector(".worte"), n = g?.querySelector(".worte"); if (g && (!n || g.dataset.bild !== G.dataset.bild)) G.replaceWith(g); else if (n && !w.isEqualNode(n)) w.replaceWith(n); drehenAn(); }
  neu($(".gruss"), $(".gruss") && ohneFehler(begruessung)); if ($(".punkte")) punkteAn();
  const A = $(".ablauf[data-tag]"); if (!A) return; const a = laeuftGerade(A.dataset.tag);
  [...A.children].forEach((li, i) => { li.classList.toggle("jetzt", i === a); if (i === a) li.setAttribute("aria-current", "time"); else li.removeAttribute("aria-current"); });
}
/* „Laut Plan gerade“ als kleine Bühne: Lampe, Lichtkegel, darin dreht sich das Symbol in 14 Sekunden einmal um sich selbst. Darunter, wie weit der Programmpunkt ist */
const SPOT = '<svg class="licht" viewBox="0 0 104 88" aria-hidden="true"><defs><linearGradient id="spot-strahl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff1cc" stop-opacity=".62"/><stop offset=".55" stop-color="#ffe9b8" stop-opacity=".2"/><stop offset="1" stop-color="#ffe9b8" stop-opacity=".1"/></linearGradient><radialGradient id="spot-boden"><stop offset="0" stop-color="#fff0c8" stop-opacity=".62"/><stop offset=".55" stop-color="#ffe6ae" stop-opacity=".26"/><stop offset="1" stop-color="#ffe6ae" stop-opacity="0"/></radialGradient><filter id="spot-weich" x="-20%" y="-10%" width="140%" height="120%"><feGaussianBlur stdDeviation="2.200"/></filter><filter id="spot-weicher" x="-20%" y="-10%" width="140%" height="120%"><feGaussianBlur stdDeviation="4"/></filter></defs><path d="M46 5h12l33 66c-9 9-69 9-78 0z" fill="url(#spot-strahl)" opacity=".6" filter="url(#spot-weicher)"/><path d="M48 5h8l23 67c-8 6-46 6-54 0z" fill="url(#spot-strahl)" filter="url(#spot-weich)"/><ellipse cx="52" cy="73" rx="40" ry="9.500" fill="url(#spot-boden)"/><path d="M42 0h20l2.500 5.500q-12.500 3-25 0z" fill="#04181e"/><ellipse cx="52" cy="6" rx="10" ry="1.700" fill="#fff6df"/></svg>';
function lageKarte(ziel = "#/reise") {
  const l = lage(); if (!l) return uhrzeile(); const bild = l.art === "eigen" ? "📍" : I.karte.arten[l.art]?.[0] || "📍", seite = `<span class="dreht">${Array.from({ length: 13 }, (_, k) => `<i style="transform:translateZ(${((k - 6) * .4).toFixed(1)}px)">${bild}</i>`).join("")}</span>`;
  const fest = s => s.replace(/ /g, "\u00a0"), zeile = [l.noch ? fest(nochText(l.noch).replace("etwa ", "").replace("Minuten", "Min.").replace("Stunden", "Std.")) : "", l.dazu || "", fest(`Thailand ${uhr(thaiMs())} Uhr`)].filter(Boolean).map(h).join(" · ");          // umgebrochen wird nur zwischen den Angaben
  return `<a class="gerade" href="${ziel}" data-bild="${bild}" data-dreht="${drehArt(l.art)}"><span class="szene" aria-hidden="true">${SPOT}${seite}${seite}</span><span class="worte"><small class="live">${l.plan ? "Laut Plan gerade" : "Gerade"}</small><b>${h(l.text)}</b><small>${zeile}</small>${l.plan && l.teil >= 0 ? `<span class="fortschritt" aria-hidden="true"><i style="width:${Math.max(3, l.teil * 100).toFixed(1)}%"></i></span>` : ""}</span></a>`;
}
/* Die Drehung läuft Bild für Bild wie Flamme und Punkte. Die Symbole sind flache Bilder, darum bewegt sich jedes so, wie es seine Form verträgt:
   voll   von der Seite gesehen (Boot, Roller, Koffer …): ganz herum. Genau von der Seite nie schmaler als ein Sechstel
   rund   Baum und Nadel: ganz herum, aber die Breite bleibt
   wiegt  alles andere (Tasse mit Henkel, Gesichter, Taxi mit Schrift, Bild …): dreht sich nur sanft hin und her und behält so seine Form */
const DREHT = { rund: ["baum", "eigen", ""], voll: ["boot", "schiff", "roller", "wandern", "bueffel", "koffer", "bummeln"] }, drehArt = art => DREHT.rund.includes(art) ? "rund" : DREHT.voll.includes(art) ? "voll" : "wiegt";
const drehStellung = (art, t) => {                                                      // [Winkel vorn, Winkel hinten, Deckkraft vorn, Deckkraft hinten]
  const weich = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }; if (art === "wiegt") return [30 * Math.sin(t / 5000 * Math.PI), 0, 1, 0];
  const w = t / 7000 * Math.PI, d = w - .3 * Math.sin(2 * w), c = Math.cos(d), k = art === "rund" ? .93 : .167, phi = Math.acos(Math.min(1, Math.sqrt(c * c + k * k * (1 - c * c)))) * 180 / Math.PI * (Math.sin(d) < 0 ? -1 : 1);
  return art === "rund" ? [phi, 180 - phi, weich((c + .55) / .6), weich((.55 - c) / .6)] : [phi, 180 - phi, weich(1 + c / .16), weich(1 - c / .16)];      // beim Überblenden ist immer eine Seite ganz deckend
};
let drehtZuletzt = -1e9;
function drehenAn() {
  if (ohneBewegung() || performance.now() - drehtZuletzt < 1500) return;
  const bild = t => {
    const [v, r] = document.querySelectorAll(".gerade .dreht"); if (!r) { drehtZuletzt = -1e9; return; } drehtZuletzt = performance.now(); const [a, b, x, y] = drehStellung(v.closest(".gerade").dataset.dreht, t);
    [[v, a, x], [r, b, y]].forEach(([s, grad, da]) => { s.style.transform = `rotateY(${grad.toFixed(2)}deg)`; if (s.da === da) return; s.da = da; s.style.visibility = da ? "visible" : "hidden"; for (const i of s.children) i.style.opacity = da; });
    requestAnimationFrame(bild);
  };
  drehtZuletzt = performance.now(); requestAnimationFrame(bild);
}
/* Reisefieber: Karte auf der Startseite, Einzelheiten beim Antippen */
function fieberText(f) {
  const a = abzeichenVon(f.f), n = I.fieber.abzeichen.find(([t]) => t > f.f), heute = heimDatum();
  if (!f.bisher) return ["Bald geht es los", "Ab dem 1. Januar bringt jeder Tag, an dem du hier reinschaust, die Flamme ein Stück weiter."];
  if (heute > I.tage.at(-1).d) return [a ? `${a[1]} ${a[2]}` : "Danke!", f.platz && f.runde.length > 1 ? `Endstand: Platz ${f.platz}. Danke fürs Mitreisen!` : "Danke fürs Mitreisen!"];
  if (f.luecke >= 3) return [`🥀 Du warst ${f.luecke === 7 ? "eine Woche" : `${f.luecke} Tage`} nicht da`, "Unsere Palme ließ schon die Blätter hängen. Schön, dass du wieder reinschaust!"];
  if (f.f >= I.tage.length) return [`${a[1]} Freigeschaltet: ${a[2]}!`, "Alle Tage dabei. Mehr geht nicht!"];
  return [a ? `${a[1]} ${a[0] === f.f ? `Freigeschaltet: ${a[2]}!` : `Dein Abzeichen: ${a[2]}`}` : "Dein Reisefieber", n ? `${n[0] - f.f === 1 ? "Schau morgen wieder rein, dann lüftet sich das nächste Geheimnis." : `Noch ${n[0] - f.f} Tage reinschauen, dann lüftet sich das nächste Geheimnis.`} Tipp: ${n[3]}` : "", f.ring && f.d.length < f.bisher ? "🛟 Der Rettungsring hat dir einen verpassten Tag geschenkt." : ""];
}
/* Auf der Startseite nur eine Zeile, alles Weitere steht auf der Reisefieber-Seite */
const jedenTag = l => l[Math.max(0, I.tage.findIndex(t => t.d === heimDatum())) % l.length];
function fieberZeile(f) {
  const n = I.fieber.abzeichen.find(([t]) => t > f.f), rest = n && n[0] - f.f, a = abzeichenVon(f.f);
  if (!f.bisher) return "Ab dem 1. Januar lodert hier deine Flamme.";
  if (heimDatum() > I.tage.at(-1).d) return f.platz && f.runde.length > 1 ? `Endstand: Platz ${f.platz}. Danke fürs Mitreisen!` : "Danke fürs Mitreisen!";
  if (f.luecke >= 3) return "Da bist du ja wieder! Die Flamme jubelt.";
  if (!n) return "Alle Tage dabei. Du bist unschlagbar!"; if (f.bisher > 1 && a?.[0] === f.f) return `Neues Abzeichen: ${a[2]}. Stark!`;
  return jedenTag(rest === 1 ? ["Morgen knackt ein Schloss. Nicht verpassen!", "Einmal schlafen, dann knackt das Schloss!", "Morgen lüftet sich ein Geheimnis!"] : ["Täglich reinschauen, Schlösser knacken!", `Noch ${rest} Tage, dann knackt ein Schloss!`, `In ${rest} Tagen lüftet sich ein Geheimnis!`]);
}
const wieHeisst = x => /^p\d+$/.test(x.n) ? TIERE[x.a]?.[0] || "Jemand" : x.n;                   // Namen gibt es nur für Reisende und erst nach dem ersten Nachsehen
const punkteText = n => `${n} ${n === 1 ? "Punkt" : "Punkte"}`;
/* Abstand in einem Satz: nach vorn, zum Nächsten oder gleichauf */
function abstand(R, i) {
  const ich = R[i], gleich = R.filter(x => x.platz === ich.platz).length - 1, vor = R.filter(x => x.p > ich.p).at(-1), nach = R.find(x => x.p < ich.p);
  return vor ? `Noch ${punkteText(vor.p - ich.p)} bis Platz ${vor.platz}` : gleich ? `Gleichauf mit ${gleich === 1 ? "einem Tier" : `${gleich} Tieren`}` : nach ? `${punkteText(ich.p - nach.p)} Vorsprung` : "Ganz allein an der Spitze";
}
/* Zeile auf der Startseite: kleines Treppchen, daneben der eigene Platz. Wer mitreist, sieht dort, wer vorn liegt */
function zumTreppchen(f) {
  const R = f.runde, i = f.reist ? -1 : R.findIndex(x => x.k === f.k), klein = n => R[n] ? `<i class="m${Math.min(n + 1, R[n].platz)}">${R[n].platz > 1 ? "" : KRONE}${tierBild(R[n].a) || `<span class="tier grau">${PERSON}</span>`}<u></u></i>` : ""; if (R.length < (f.reist ? 1 : 2)) return "";
  const vorn = R.filter(x => x.platz === 1), [titel, text] = f.reist ? ["Siegertreppchen", `Vorn: ${wieHeisst(vorn[0])}${vorn.length === 2 ? ` und ${wieHeisst(vorn[1])}` : vorn.length > 2 ? ` und ${vorn.length - 1} weitere` : ""}`] : [`Platz ${R[i].platz} · ${punkteText(R[i].p)}`, abstand(R, i)];
  return `<span class="mini" aria-hidden="true">${klein(1)}${klein(0)}${klein(2)}</span><span class="stand"><b>${h(titel)}</b><small>${h(text)}</small></span>`;
}
/* Die ganze Karte führt zur Reisefieber-Seite, dort kommt gleich nach der Flamme das Treppchen. Der Pfeil sitzt auf der Kante, weil er für beides gilt */
function fieberKarte() {
  const f = fieberStand(); if (!f) return ""; const Z = ohneFehler(() => zumTreppchen(f));
  return `<a class="fieber knapp" href="#/fieber"><span class="hin"><span class="oben"><b>Dein Reisefieber</b><small>${f.bisher ? `${f.f} von ${I.tage.length} Tagen` : ""}</small></span><small class="zeile">${h(fieberZeile(f))}</small>${flammenBalken(f.f, "", 1.15)}</span>${Z ? `<span class="zumtreppchen">${Z}</span>` : ""}<span class="weiter" aria-hidden="true"><svg viewBox="0 0 20 20"><path d="M7 3.500l6.500 6.500L7 16.500"/></svg></span></a>`;
}
/* Ein neues Abzeichen bekommt einen Auftritt: Das Schloss wackelt und springt auf, das Abzeichen ploppt groß heraus, Konfetti, dann fliegt es an seinen Platz in der Leiste.
   Je Abzeichen nur einmal. Antippen kürzt ab. Liegt neben dem body, damit ein Neuzeichnen der Seite nicht stört */
let feiert = false;
function konfetti(C, ab) {
  const d = Math.min(2, devicePixelRatio || 1), B = C.width = innerWidth * d, H = C.height = innerHeight * d, g = C.getContext("2d"), L = [], FARBEN = ["#ffb13b", "#ff6b4a", "#2ba3b2", "#ffe08a", "#f0f8f7", "#ee7fac", "#58c98b"];
  const wurf = (x, y, n, mitte, breite, kraft) => { for (let i = 0; i < n; i++) { const w = mitte + (Math.random() - .5) * breite, v = kraft * (.35 + Math.random() * .75) * d; L.push({ x: x * B, y: y * H, vx: Math.cos(w) * v, vy: Math.sin(w) * v, w: Math.random() * 6.3, dw: (Math.random() - .5) * .3, k: Math.random() * 6.3, dk: .1 + Math.random() * .2, g: (5 + Math.random() * 6) * d, f: FARBEN[i % FARBEN.length], a: i % 4 }); } };
  wurf(.5, .4, 110, -Math.PI / 2, Math.PI * 2, 13); setTimeout(() => wurf(0, .9, 60, -1.1, .6, 21), 240); setTimeout(() => wurf(1, .9, 60, -2.04, .6, 21), 380);
  let zuvor = performance.now(); const von = zuvor; (function bild(t) {
    const s = Math.min(3, (t - zuvor) / 16.7); zuvor = t; g.clearRect(0, 0, B, H);
    for (const p of L) {
      p.vx *= .985 ** s; p.vy = p.vy * .985 ** s + .17 * d * s; p.x += p.vx * s; p.y += p.vy * s; p.w += p.dw * s; p.k += p.dk * s; if (p.y > H + 20) continue;
      g.save(); g.translate(p.x + Math.sin(p.k * .7) * 3 * d, p.y); g.rotate(p.w); g.scale(1, Math.cos(p.k)); g.globalAlpha = Math.max(0, Math.min(1, (4600 - (t - von)) / 900)); g.fillStyle = p.f;
      if (p.a === 0) { g.beginPath(); g.arc(0, 0, p.g * .5, 0, 7); g.fill(); } else if (p.a === 1) g.fillRect(-p.g * .22, -p.g, p.g * .44, p.g * 2); else g.fillRect(-p.g * .6, -p.g * .4, p.g * 1.2, p.g * .8); g.restore();
    }
    if (t - von < 4600) requestAnimationFrame(bild); else ab();
  })(zuvor);
}
async function feiern() {
  const f = fieberStand(), a = f?.bisher ? abzeichenVon(f.f) : null, karte = $(".fieber.knapp"); if (!a || feiert || !karte || document.hidden || $("dialog[open]") || heimDatum() > I.tage.at(-1).d || !I.fieber.feier || a[0] <= (speicher.lies("gefeiert") || 0)) return;
  speicher.setz("gefeiert", a[0]); if (ohneBewegung()) return; feiert = true; const R = document.documentElement, E = document.createElement("div"); E.className = "feier"; E.setAttribute("role", "status");
  E.innerHTML = `<canvas></canvas><div class="auftritt"><span class="orden-gross"><i class="riegel">${SCHLOSS}</i><i class="bild">${a[1]}</i></span><small>Neues Abzeichen</small><b>${h(a[2])}</b></div>`; R.append(E); R.classList.add("feiert");
  let weiter; const getippt = new Promise(r => { weiter = r; }), warte = ms => Promise.race([new Promise(r => setTimeout(r, ms)), getippt]), q = s => E.querySelector(s), O = q(".orden-gross"), fest = { fill: "forwards" }, feder = "cubic-bezier(.2,1.6,.4,1)"; E.addEventListener("click", weiter);
  try {
    E.animate({ opacity: [0, 1] }, { duration: 260 }); O.animate({ transform: ["scale(.3)", "scale(.72)"] }, { duration: 320, easing: feder, ...fest }); await warte(420);
    q(".riegel").animate({ transform: [0, -14, 13, -12, 11, -8, 6, 0].map((w, i) => `rotate(${w}deg) scale(${1 + i * .03})`) }, { duration: 620 }); await warte(620);
    O.classList.add("offen"); konfetti(q("canvas"), () => E.remove());
    O.animate({ transform: ["scale(.72)", "scale(1.32)", "scale(.94)", "scale(1)"], offset: [0, .38, .7, 1] }, { duration: 720, easing: "ease-out", ...fest }); q(".bild").animate({ transform: ["scale(0) rotate(-40deg)", "scale(1.25) rotate(8deg)", "scale(1) rotate(0)"] }, { duration: 620, easing: "ease-out", ...fest });
    q("small").animate({ opacity: [0, 1], transform: ["translateY(14px)", "none"] }, { duration: 380, delay: 260, easing: "ease-out", ...fest }); q("b").animate({ opacity: [0, 1], transform: ["translateY(18px) scale(.9)", "none"] }, { duration: 460, delay: 360, easing: feder, ...fest }); await warte(2500);
    const z = ($(".marken .neu") || [...document.querySelectorAll(".marken .da")].at(-1))?.getBoundingClientRect(), v = O.getBoundingClientRect(), da = z && z.top > 0 && z.bottom < innerHeight; [q("small"), q("b")].forEach(x => x.animate({ opacity: [1, 0] }, { duration: 200, ...fest })); E.classList.add("geht");
    await O.animate({ transform: ["none", da ? `translate(${(z.left + z.width / 2 - v.left - v.width / 2).toFixed(1)}px,${(z.top + z.height / 2 - v.top - v.height / 2).toFixed(1)}px) scale(${(z.width / v.width).toFixed(3)})` : "scale(.2)"], opacity: [1, da ? 1 : 0] }, { duration: 620, easing: "cubic-bezier(.6,-.1,.4,1)", ...fest }).finished;
  } catch { /* dann eben ohne Auftritt */ }
  O.style.visibility = "hidden"; R.classList.remove("feiert"); feiert = false; ($(".marken .neu") || [...document.querySelectorAll(".marken .da")].at(-1))?.animate({ transform: ["scale(1)", "scale(1.5)", "scale(1)"] }, { duration: 420, easing: "ease-out" }); setTimeout(() => E.remove(), 4000);
}
/* [Bühne, darunter: Satz und Rangliste]. Die Liste zeigt die Nachbarn: wer vor einem steht und wer dahinter, aufgeklappt alle */
function podest(f) {
  const R = f.runde, i = f.reist ? -1 : R.findIndex(x => x.k === f.k), ich = R[i]; if (R.length < (f.reist ? 1 : 2)) return ["", `<p class="leise">${f.bisher ? "Sobald noch jemand mitliest, geht hier das Rennen los." : "Ab dem 1. Januar geht hier das Rennen los."}</p>`];
  const tier = x => TIERE[x.a]?.[0] || "Noch ohne Tier", zeile = (x, n) => `<li${n === i ? ' class="ich" aria-current="true"' : ""}><b>${x.platz}</b>${tierBild(x.a) || `<span class="tier grau">${PERSON}</span>`}<span>${n === i ? `Du<small>${h(tier(x))}</small>` : f.reist ? `${h(wieHeisst(x))}<small>${h(tier(x))}</small>` : h(tier(x))}</span><em>${punkteText(x.p)}</em></li>`, liste = R.map(zeile), ab = Math.max(0, Math.min(i - 1, R.length - 3));
  const vorn = R.filter(x => x.platz === 1), platz = ich?.platz, n = R.length, satz = f.reist ? vorn.length === 1 ? `Die Krone trägt ${wieHeisst(vorn[0])}` : `Die Krone teilen sich ${vorn.length < 4 ? `${vorn.slice(0, -1).map(wieHeisst).join(", ")} und ${wieHeisst(vorn.at(-1))}` : `${vorn.length} Leute`}`
    : jedenTag(platz === 1 ? vorn.length > 1 ? ["Du teilst dir die Krone!", "Kopf an Kopf um die Krone!"] : ["Die Krone gehört dir!", "Der Dschungel verneigt sich!", "Schöne Aussicht da oben, oder?"] : platz <= 3 ? [`Platz ${platz}: Die Krone wackelt schon!`, `Platz ${platz}: Fast ganz oben!`, `Platz ${platz}: Der Thron ist in Sicht!`] : [`Platz ${platz} von ${n}: Da geht noch was!`, `Platz ${platz} von ${n}: Leise anschleichen!`, `Platz ${platz} von ${n}: Anlauf nehmen!`]);
  return [treppchen(R.slice(0, 3), i, f.reist ? "Treppchen der Daheimgebliebenen" : `Du stehst auf Platz ${platz} von ${n}`), `<p class="mitte-text"><b>${h(satz)}</b><span class="leise">${f.reist ? "Ihr beide reist außer Konkurrenz mit." : `${abstand(R, i)}.`}</span></p>
    <ol class="rang">${liste.slice(ab, ab + 3).join("")}</ol>${n > 3 ? `<div class="rubriken"><details class="reihe"><summary><span class="mitte"><b>Alle ${n} Plätze</b></span></summary><div class="innen"><ol class="rang">${liste.join("")}</ol></div></details></div>` : ""}${rundeZeit ? `<p class="leise klein mitte-text">Aktualisiert sich jede Minute, zuletzt um ${new Date(rundeZeit).toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" })} Uhr</p>` : ""}`];
}
function seiteFieber() {
  const f = ohneFehler(fieberStand, null); if (!f) return seiteTag(); const [titel, text, ring] = fieberText(f), foto = T.fotos.length;
  return `${kopf("Dein Reisefieber", f.bisher ? `An ${f.f} von ${I.tage.length} Reisetagen dabei` : "Ab dem 1. Januar zählt jeder Tag.", ["Heute", "#/heute"])}<main class="breite"><p class="vorweg">An jedem Reisetag, an dem du hier reinschaust, wächst deine Flamme und du sammelst Abzeichen. Alle, die mitlesen, haben ihre eigene Flamme.</p><div class="fieber still">${flammenBalken(f.f, " hoch", 1.3)}<span class="unten"><b>${mitBild(titel)}</b><small>${mitBild(text)}</small>${ring ? `<small>${mitBild(ring)}</small>` : ""}</span></div>
    <h2>Siegertreppchen</h2>${ohneFehler(() => { const [oben, unten] = podest(f); return `<div id="podest-oben">${oben}</div><div id="podest-unten">${unten}</div>`; })}
    <h2>Deine Abzeichen</h2><ul class="orden-liste">${I.fieber.abzeichen.map(([n, bild, name]) => `<li class="${f.f >= n ? "da" : "zu"}"><i>${f.f >= n ? bild : SCHLOSS}</i><b>${f.f >= n ? h(name) : "Geheim"}</b><small>${n === 1 ? "1 Tag dabei" : f.f >= n ? `${n} Tage dabei` : `ab ${n} Tagen`}</small></li>`).join("")}</ul>
    <div class="rubriken" style="margin-top:22px"><details class="reihe"><summary><span class="mitte"><b>So wird gezählt</b><small>Tage, Daumen und der Rettungsring</small></span></summary><div class="innen"><p>Jeder Reisetag, an dem du die App öffnest, bringt die Flamme weiter. Die Tage müssen nicht aufeinander folgen.</p><p>Der Rettungsring 🛟 schenkt dir einmal einen verpassten Tag.</p><p>Fürs Treppchen bringt jeder dieser Tage ${TAGPUNKTE} Punkte und jeder Daumen für eins unserer Fotos 1 Punkt. Bisher hast du ${f.h.size} von ${foto} ${foto === 1 ? "Foto" : "Fotos"} einen Daumen gegeben. Punkte verfallen nicht, auch nicht über Nacht. Wer gleich viele hat, teilt sich den Platz.</p><p class="leise">Die anderen sehen nur dein Reisetier, nicht deinen Namen.${f.reist ? " Ihr beide steht nicht auf dem Treppchen und seht hier auch die Namen." : ""}</p></div></details></div></main>`;
}
/* Noch nicht angesehene Fotos, die neuesten drei */
const neueFotos = () => { const l = ungesehen(); return l.length ? `<h2 class="mit-alle">${l.length === 1 ? "Neu angekommen" : `${medien(l)} neu`}${l.length > 3 ? '<a href="#/fotos">Alle ansehen</a>' : ""}</h2>${fotoRaster(l.slice(-3).reverse())}` : ""; };
const uhrzeile = () => `<p class="uhrzeile">In Thailand ist jetzt <b id="thaizeit">${h(thaiJetzt())} Uhr</b>.</p>`;
const WEGE = [["heute", "Heute", "Was wir an einem Tag vorhaben. Oben könnt ihr jeden Tag antippen."], ["reise", "Reiseplan", "Alle Stationen und Tage, mit Karte."], ["fotos", "Fotos & Videos", "Alles von unterwegs, nach Tagen und Erlebnissen geordnet."], ["orte", "Sehenswertes", "Was es an unseren Stationen noch alles gibt."]];
function seiteVorher(heute) {
  const n = Math.round((zeitMs(I.tage[0].d) - zeitMs(heute)) / TAGMS);
  return `${kopf(n === 1 ? "Morgen geht es los" : `Noch ${n} Tage`, I.meta.gruss, null, "Schön, dass ihr dabei seid", ohneFehler(begruessung))}${leiste("", heute)}<main class="breite">${ohneFehler(lageKarte)}${ohneFehler(fieberKarte)}${pushFrage()}
    <h2>So findet ihr euch zurecht</h2><ul class="liste">${WEGE.map(([z, t, x]) => `<li><a href="#/${z === "heute" ? "heute/" + I.tage[0].d : z}"><span class="mitte"><b>${t}</b><span class="leise">${x}</span></span></a></li>`).join("")}</ul>
    <p class="leise" style="margin-top:18px">Pläne können sich unterwegs ändern. Was wir neu eintragen, erscheint hier von selbst.</p>${pushZeile()}</main>`;
}
const seiteNachher = () => `${kopf("Wir sind wieder da", "Danke, dass ihr mitgereist seid.", null, "", ohneFehler(begruessung))}${leiste("", "")}<main class="breite">${ohneFehler(fieberKarte)}${T.fotos.length ? `<h2>${arten(T.fotos)} der Reise</h2>${alben()}` : `<p style="margin-top:22px">${verweis("Zum Reiseplan", "#/reise")}</p>`}</main>`;
function seiteReise() {
  const zeile = t => `<li><a href="#/heute/${t.d}"><span class="mitte tagesreihe"><span class="leise tab">${kurzDatum(t.d)}</span><b>${h(t.titel)}</b></span></a></li>`;
  return `${kopf("Reiseplan", "Sechs Orte in neunzehn Tagen. Tippt auf einen Tag, um mehr zu sehen.")}<div class="baender" aria-hidden="true">${I.orte.map(o => `<i style="${farbe(o.id)};flex:${o.naechte}"></i>`).join("")}</div><main class="breite spalten karte-links"><div><div style="height:18px"></div>${landkarte()}${ohneFehler(() => lageKarte("#/heute"))}<p class="klein leise" style="margin-top:10px">Tippt auf einen Ort, um zu sehen, was es dort gibt. Auch das Symbol lässt sich antippen.</p></div>
    <div><section class="etappe" style="--b:var(--o-0)"><h2><span class="band"></span>Anreise</h2><ul class="liste">${I.tage.filter(t => !t.ort).map(zeile).join("")}</ul></section>
    ${I.orte.map(o => `<section class="etappe" style="${farbe(o.id)}"><h2><a href="#/orte/${o.id}"><span class="band"></span>${h(o.name)}</a></h2><p>${h(o.satz)}</p><p class="leise"><span class="tab">${spanne(o)}</span>${o.hotel ? `, ${h(o.hotel[0])}` : ""}</p><ul class="liste">${I.tage.filter(t => t.ort === o.id).map(zeile).join("")}</ul></section>`).join("")}</div></main>`;
}
/* Fotoseite: je Tag ein Album, darin je Programmpunkt eine Gruppe. Ein einzelnes Bild steht neben seinem Text. */
function gruppe({ p, l }) {
  const allein = l.length === 1, text = allein && l[0].b;
  return `<div class="gruppe${allein ? " allein" : ""}"><div class="text">${p?.z ? `<time>${h(zeitText(p.z))}</time>` : ""}<h3>${h(p ? p.t : "Unterwegs")}</h3>${text ? `<p>${h(text)}</p>` : ""}</div>${fotoRaster(l, { mitText: !allein })}</div>`;
}
const albumTage = () => I.tage.filter(t => T.fotos.some(f => f.d === t.d)).reverse();
const alben = () => albumTage().map(t => `<section class="album" id="album-${t.d}" style="${farbe(t.ort)}"><header><h2>${h(langDatum(t.d).replace(/^(..)[a-z]+,/, "$1,"))}</h2><p>${h(ortVon(t.ort)?.name || "Anreise")}</p><a href="#/heute/${t.d}">Tagesplan</a></header>${gruppen(t.d).map(gruppe).join("")}</section>`).join("");
function seiteFotos() {
  const tage = albumTage(), n = T.fotos.length;
  const sprung = tage.length > 1 ? `<nav class="tage" aria-label="Zu einem Tag springen">${tage.map(t => { const x = new Date(zeitMs(t.d)); return `<a href="#/fotos" data-album="${t.d}" style="${farbe(t.ort)}">${TAG[x.getUTCDay()]}<b>${x.getUTCDate()}</b></a>`; }).join("")}</nav>` : "";
  return `${kopf("Fotos & Videos", n ? `${medien(T.fotos)} von unterwegs${tage.length > 1 ? ", die neuesten Tage oben" : ""}. ${T.fotos.some(f => f.m) ? "Zum Ansehen" : "Zum Vergrößern"} antippen.` : "")}${sprung}<main class="breite">${alben() || `<p style="margin-top:24px">Noch ist hier nichts zu sehen. Sobald wir Fotos oder Videos hochladen, erscheinen sie hier.</p>`}</main>`;
}
const ART = { Strand: "Strände", Ausflug: "Ausflüge", Aussicht: "Schöne Aussichten", Essen: "Essen und Trinken", Abend: "Am Abend" };
const kurzName = e => e.name.split(",")[0];
const vorschau = l => { const n = l.map(kurzName); return n.length > 3 ? `${n[0]}, ${n[1]} und ${n.length - 2} weitere` : n.length > 1 ? `${n.slice(0, -1).join(", ")} und ${n.at(-1)}` : n[0]; };
const orteListe = () => `${kopf("Sehenswertes", "Was es an unseren Stationen noch alles gibt.")}<main class="breite"><div style="height:10px"></div><ul class="liste stationen">${I.orte.map(o => `<li style="${farbe(o.id)}"><a href="#/orte/${o.id}"><span class="mitte"><b>${h(o.name)}</b><span class="leise">${h(o.lockt)}</span></span></a></li>`).join("")}</ul></main>`;
function seiteOrte(id) {
  const o = ortVon(id); if (!o) return orteListe();
  const stelle = e => { const t = tagVon(e.tage[0]), i = t?.programm.findIndex(p => p.k === e.karte) ?? -1; return i >= 0 ? i + 11 : t?.titel === kurzName(e) ? 10 : 99; };      // am selben Tag in der Reihenfolge des Tagesplans
  const rang = e => e.oft ? "0" : e.tage.length ? e.tage[0] + stelle(e) : "9";
  const fest = o.tipps.filter(e => e.plan).sort((a, b) => rang(a).localeCompare(rang(b))), rest = o.tipps.filter(e => !e.plan), bilderHier = alleFotos().filter(f => tagVon(f.d).ort === id);
  const wann = e => e.oft ? "immer wieder" : e.tage.length ? kurzDatum(e.tage[0]) : "vielleicht";
  const tipp = e => `<li><h3>${h(e.name)}</h3>${e.plan ? `<p><span class="marke ja">Haben wir vor, ${wann(e)}</span></p>` : ""}<p>${h(e.text)}</p><p class="fuss">${kLink(e.karte)}${e.plan && e.tage.length ? verweis("Tagesplan", "#/heute/" + e.tage[0]) : ""}</p></li>`;
  const gruppe = ([k, titel]) => { const vor = fest.filter(e => e.kat === k), l = [...vor, ...rest.filter(e => e.kat === k)]; return l.length ? `<details class="reihe rubrik"><summary><span class="mitte"><b>${titel}</b><small>${h(vorschau(l))}</small>${vor.length ? `<small class="ja">${vor.length === l.length ? (l.length === 1 ? "Haben wir vor" : "Haben wir alles vor") : `${vor.length} davon haben wir vor`}</small>` : ""}</span></summary><ul class="raster tipps">${l.map(tipp).join("")}</ul>${l.length > 2 ? `<button type="button" class="link zuklappen" data-zuklappen>${titel} zuklappen</button>` : ""}</details>` : ""; };
  return `${kopf(o.name, o.satz, ["Sehenswertes", "#/orte"], spanne(o))}<div class="baender" aria-hidden="true"><i style="${farbe(id)};flex:1"></i></div><main class="breite" style="${farbe(id)}">
    ${bilderHier.length ? `<h2>Unsere Fotos von hier</h2>${fotoRaster(bilderHier.slice(-3).reverse())}${bilderHier.length > 3 ? `<p class="fuss">${verweis(`Alle ${medien(T.fotos)} ansehen`, "#/fotos")}</p>` : ""}` : ""}
    <h2>Das gibt es hier</h2><p class="leise">Was wir vorhaben, ist <span class="marke ja">grün</span> markiert.</p><div class="rubriken">${Object.entries(ART).map(gruppe).join("")}</div></main>`;
}

/* ---------- Navigation ---------- */
const SYM = {
  heute: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.6M12 18.9v2.6M2.5 12h2.6M18.900 12h2.600M5.300 5.300l1.800 1.800M16.900 16.900l1.800 1.800M18.700 5.300l-1.800 1.800M7.100 16.900l-1.800 1.800"/>',
  reise: '<circle cx="6" cy="18.500" r="2.600"/><circle cx="18" cy="5.500" r="2.600"/><path d="M8.600 18.500H15a3.300 3.300 0 0 0 0-6.600H9a3.200 3.200 0 0 1 0-6.400h6.400"/>',
  fotos: '<path d="M4 7.500h3.500L9 5h6l1.500 2.500H20v11.500H4z"/><circle cx="12" cy="13" r="3.500"/>',
  orte: '<path d="M12 3.200l2.700 5.500 6.100.900-4.400 4.300 1 6.100L12 17.100l-5.400 2.900 1-6.100-4.400-4.300 6.100-.900z"/>',
};
const SEITEN = { fieber: seiteFieber, heute: seiteTag, reise: seiteReise, fotos: seiteFotos, orte: seiteOrte };
let gezeichnet = "", hoch = false;
function zeigen(ev) {
  const war = ev && history.state;                       // gesetzt: über Zurück hierher gekommen, dann dieselbe Stelle zeigen
  if (ev && !war) history.replaceState(hoch ? {} : { von: new URL(ev.oldURL).hash || "#/heute" }, "");
  hoch = false; mitUebergang(() => malen(ev, war), ev && new URL(ev.oldURL).hash);
}
function malen(ev, war) {
  wunschMerkenWennDa(); ohneFehler(ortFaerben);
  const [, s = "heute", arg] = (location.hash || "#/heute").split("/"), seite = SEITEN[s] ? s : "heute"; gezeichnet = datum(jetzt()) + heimDatum();
  if (seite !== "fotos" || ev) neuDa = new Set(); if (seite === "fotos") { ungesehen().forEach(f => neuDa.add(f.i)); alsGesehen(); } const neu = ungesehen().length;
  document.body.innerHTML = `${SEITEN[seite](arg)}<nav class="leiste" aria-label="Bereiche"><div>${WEGE.map(([id, t]) => `<a href="#/${id}"${id === seite || (id === "heute" && seite === "fieber") ? ' aria-current="page"' : ""}${id === "fotos" && neu ? ` aria-label="${h(t)}, ${neu} neu"` : ""}><span class="sym"><svg viewBox="0 0 24 24" aria-hidden="true">${SYM[id]}</svg>${id === "fotos" && neu ? `<i>${neu > 99 ? "99+" : neu}</i>` : ""}</span>${h(t)}</a>`).join("")}</div></nav>`;
  if (war?.auf) document.querySelectorAll("details").forEach((d, i) => { d.open = !!war.auf[i]; });
  if (ev) scrollTo(0, war?.y || 0);
  const t = $(".tage [aria-current]"); if (t) t.parentElement.scrollLeft = t.offsetLeft - t.parentElement.clientWidth / 2 + 25;
  ohneFehler(wetterZeigen); wetterHolen(); if (seite === "heute") { punkteAn(); drehenAn(); setTimeout(() => feiern().catch(() => { }), 700); }
  document.querySelectorAll("img[data-foto]").forEach(i => waechter ? waechter.observe(i) : fotoLaden(i)); wunschErfuellen();
}
let wunsch = null;
function zahlNeu() { const n = ungesehen().length, i = $(".leiste .sym i"); if (i) { const k = i.closest("a"); if (n) { i.textContent = n > 99 ? "99+" : n; k.setAttribute("aria-label", `Fotos & Videos, ${n} neu`); } else { i.remove(); k.removeAttribute("aria-label"); } } }     // nach dem Ansehen eines einzelnen Bildes
/* Sprung aus einer Mitteilung: „#/heute/<Tag>/<Foto>“ öffnet das Foto groß über seinem Tag, „#/fotos/<Foto>“ zeigt die Fotoseite an dieser Stelle.
   Das neue Foto ist beim Öffnen oft noch nicht geladen: Der Wunsch bleibt bis zu 20 Sekunden offen und wird erfüllt, sobald es da ist */
function wunschMerken() { const [, s, a, b] = location.hash.split("/"), id = s === "heute" ? b : s === "fotos" ? a : ""; wunsch = id ? { id, gross: s === "heute", bis: Date.now() + 20000 } : null; if (id) history.replaceState(history.state, "", `${location.search}#/${s}${s === "heute" && a ? "/" + a : ""}`); }
const wunschMerkenWennDa = () => { if (/^#\/(heute\/[^/]+|fotos)\/f[a-z0-9]+$/.test(location.hash)) wunschMerken(); };
function wunschErfuellen() {
  if (!wunsch) return; if (Date.now() > wunsch.bis) { wunsch = null; return; } if (!T.fotos.some(f => f.i === wunsch.id)) return; const { id, gross } = wunsch; wunsch = null;
  setTimeout(() => { const K = document.querySelector(`button[data-gross="${CSS.escape(id)}"]`); K?.closest("figure")?.scrollIntoView({ block: "center" }); if (gross) grossZeigen(id); else K?.animate?.({ transform: ["none", "scale(1.05)", "none"] }, { duration: 620, delay: 250, easing: "ease-in-out" }); }, 60);
}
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
  if ("spruch" in b.dataset) {
    const v = speicher.lies("spruch") || {}, W = b.querySelector(".satz"), satz = spruchRest(v) ? spruchNeu(true).s : pause(v, W.textContent);
    W.textContent = satz; if (!ohneBewegung()) W.animate({ opacity: [0, 1] }, { duration: 420, easing: "ease-out" }); return huepfen();
  }
  if (b.dataset.daumen) return daumenKlick(b);
  if (b.dataset.gross) grossZeigen(b.dataset.gross);
  if ("zu" in b.dataset) b.closest("dialog").close();
  if (b.dataset.push === "zeigen") { const S = b.closest(".bescheid").querySelector(".schritte"); S.hidden = !S.hidden; b.setAttribute("aria-expanded", !S.hidden); return; }
  if (b.dataset.push) { b.disabled = true; if (b.dataset.push === "an") b.textContent = "Einen Moment …"; pushKlick(b.dataset.push); }
});
function los(inhalt) {
  I = inhalt; document.title = I.meta.titel; gast = gast || speicher.lies("gast"); if (I.gaeste && !gast) return namenFragen(() => los(inhalt));
  T = sauber(window.VORSCHAU_TAGEBUCH || speicher.lies("tagebuch"));
  history.scrollRestoration = "manual"; addEventListener("hashchange", zeigen); zeigen(); tagebuchHolen(); gastMelden(); pushPruefen();
  navigator.serviceWorker?.addEventListener("message", e => { if (!e.data?.ziel) return; if ($("dialog[open]")) $("dialog[open]").close(); location.hash = e.data.ziel; tagebuchHolen(); });
  const nachsehen = () => { if (document.hidden) return; if (datum(jetzt()) + heimDatum() !== gezeichnet && !$("dialog[open]") && !$("#name")) neuZeichnen(); tagebuchHolen(); gastMelden(); };
  document.addEventListener("visibilitychange", nachsehen); addEventListener("online", nachsehen); setInterval(nachsehen, 150000);
  setInterval(() => { if (!document.hidden) rundeHolen(); }, 60000);
  setInterval(() => { const z = $("#thaizeit"); if (z && !document.hidden) z.textContent = thaiJetzt() + " Uhr"; ohneFehler(mitDerUhr); }, 15000); document.addEventListener("visibilitychange", () => ohneFehler(mitDerUhr));
}
starten();
