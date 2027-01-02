"use strict";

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
/* Reise-App: zeigt entschlüsselte Inhalte an. Dieser Code ist öffentlich und enthält keine Reisedaten. */
let I = null;                       // Inhalte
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
  lies(k) { try { return JSON.parse(localStorage.getItem("rb:" + k)); } catch { return null; } },
  setz(k, v) { try { localStorage.setItem("rb:" + k, JSON.stringify(v)); } catch { /* privat */ } },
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
const ruf = n => n ? `<a href="tel:${h(n)}">Anrufen</a>` : "";
const HALT = { fest: "gebucht", vorab: "vorher buchen", vortag: "vor Ort am Vortag kaufen", online: "online buchen", vorort: "vor Ort klären", angefragt: "angefragt", option: "wenn ihr mögt" };

/* ---------- Gezeiten ---------- */
function pegel(liste, t) {                      // Kosinus zwischen Hoch- und Niedrigwasser
  let a, b;
  for (let i = 0; i < liste.length; i++) { if (liste[i].t <= t) a = liste[i]; else { b = liste[i]; break; } }
  const HALB = 6.21 * STD;
  if (!a) a = { t: b.t - HALB, h: (liste.find(x => x.typ !== b.typ) || b).h };
  if (!b) b = { t: a.t + HALB, h: ([...liste].reverse().find(x => x.typ !== a.typ) || a).h };
  const u = Math.min(1, Math.max(0, (t - a.t) / (b.t - a.t)));
  return a.h + (b.h - a.h) * (1 - Math.cos(Math.PI * u)) / 2;
}
const gez = ort => (I.gezeiten[ort] || []).map(([z, m, typ]) => ({ t: zeitMs(z), h: m, typ }));
const hoehe = m => 142 - (m + .5) / 3.65 * 112;     // Meter -> Bildhöhe, unten bleibt Platz für die Ebbe-Zeiten
const m1 = x => x.toFixed(1).replace(".", ",");

function gezeitenBild(tag) {
  const liste = gez(tag.ort); if (!liste.length) return "";
  const start = zeitMs(tag.d), ende = start + TAGMS, W = 720, H = 176, U = 142;
  const x = t => (t - start) / TAGMS * W, y = hoehe;
  const [auf, unter] = I.sonne[tag.d].map(z => zeitMs(tag.d + " " + z));
  let p = ""; for (let i = 0; i <= 144; i++) { const t = start + i * 10 * MIN; p += `${i ? "L" : "M"}${x(t).toFixed(1)} ${y(pegel(liste, t)).toFixed(1)}`; }
  const heute = liste.filter(e => e.t >= start && e.t < ende);
  const marken = heute.map(e => {
    const X = x(e.t), Y = y(e.h), hoch = e.typ === "H", anker = X < 44 ? "start" : X > W - 44 ? "end" : "middle";
    return `<circle cx="${X}" cy="${Y}" r="5" fill="var(--auf-panel)" stroke="var(--panel)" stroke-width="2"/>
      <text x="${anker === "start" ? Math.max(X - 6, 0) : anker === "end" ? Math.min(X + 6, W) : X}" y="${hoch ? Y - 14 : Y + 30}" text-anchor="${anker}" fill="var(--auf-panel)" font-size="23" font-weight="700" font-family="var(--schmal)">${uhr(e.t)}</text>`;
  }).join("");
  const n = jetzt(), live = n >= start && n < ende;
  const naechste = liste.find(e => e.t > n);
  const satz = heute.map(e => `${e.typ === "H" ? "Flut" : "Ebbe"} ${uhr(e.t)}`).join(", ");
  const lage = live && naechste ? `<b>Jetzt ${m1(pegel(liste, n))} Meter, ${naechste.typ === "H" ? "steigt" : "fällt"} bis ${uhr(naechste.t)}.</b> ` : "";
  const hub = Math.max(...heute.map(e => e.h)) - Math.min(...heute.map(e => e.h));
  const art = hub > 1.9 ? "Bei Ebbe liegt der Strand weit frei." : hub < 1.2 ? "Ebbe und Flut unterscheiden sich wenig." : "";
  return `<figure class="flut"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Wasserstand am ${h(langDatum(tag.d))}: ${satz}" data-tag="${tag.d}">
    <rect x="${x(auf)}" y="0" width="${x(unter) - x(auf)}" height="${U}" fill="var(--panel2)"/>
    <path d="${p}L${W} ${U}L0 ${U}Z" fill="var(--wasser)" opacity=".5"/><path d="${p}" fill="none" stroke="var(--wasser)" stroke-width="3"/>
    ${[6, 12, 18].map(s => `<text x="${s / 24 * W}" y="${H - 8}" text-anchor="middle" fill="var(--auf-panel2)" font-size="20">${s} Uhr</text>`).join("")}
    ${live ? `<line x1="${x(n)}" x2="${x(n)}" y1="0" y2="${U}" stroke="var(--auf-panel)" stroke-width="2"/><circle cx="${x(n)}" cy="${y(pegel(liste, n))}" r="8" fill="var(--auf-panel)"/>` : ""}
    ${marken}<g class="zeiger" visibility="hidden"><line y1="0" y2="${U}" stroke="var(--auf-panel)" stroke-width="2" stroke-dasharray="4 4"/><circle r="7" fill="var(--auf-panel)"/></g></svg>
    <figcaption>${lage}Sonne ${uhr(auf)} bis ${uhr(unter)}. <span class="ablesen">${art}</span></figcaption></figure>`;
}
function gezeitenZeiger() {
  const s = $(".flut svg"); if (!s) return;
  const tag = I.tage.find(t => t.d === s.dataset.tag), liste = gez(tag.ort), g = s.querySelector(".zeiger"), aus = s.parentElement.querySelector(".ablesen"), alt = aus.textContent;
  const zeig = e => {
    const r = s.getBoundingClientRect(), a = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), t = zeitMs(tag.d) + a * TAGMS, m = pegel(liste, t);
    g.setAttribute("visibility", "visible"); g.querySelector("line").setAttribute("x1", a * 720); g.querySelector("line").setAttribute("x2", a * 720);
    g.querySelector("circle").setAttribute("cx", a * 720); g.querySelector("circle").setAttribute("cy", hoehe(m));
    aus.innerHTML = `Um ${uhr(t)}: <b>${m1(m)} Meter</b>`;
  };
  s.addEventListener("pointerdown", zeig); s.addEventListener("pointermove", zeig);
  s.addEventListener("pointerleave", () => { g.setAttribute("visibility", "hidden"); aus.textContent = alt; });
}

/* ---------- Bausteine ---------- */
const baender = () => `<div class="baender" aria-hidden="true">${I.orte.map(o => `<i style="${farbe(o.id)};flex:${o.naechte}"></i>`).join("")}</div>`;
/* Der Link oben links führt dorthin zurück, wo man herkam (wie das Wischen). Nur ohne Vorgänger, etwa aus dem Kalender geöffnet, gilt das feste Ziel */
const seitenName = ziel => {
  const [, s = "heute", a] = ziel.split("/"), feste = { ticket: "Ticket", tauchen: "Tauchen", buchungen: "Buchungen", praktisch: "Praktisch", notfall: "Notfall", finanzen: "Finanzen", gaeste: "Fankurve", fotos: "Unsere Fotos", packen: "Vorher" };
  return s === "heute" ? (a === "vorher" ? "Vorher" : I.tage.some(t => t.d === a) ? kurzDatum(a) : "Heute") : s === "orte" && ortVon(a) ? ortVon(a).name : feste[s] || NAV.find(n => n[0] === s)?.[1] || "Zurück";
};
const zurueckLink = fest => { const v = fest && history.state?.von; return !fest ? "" : `<a class="zurueck" href="${h(v || fest[1])}"${v ? " data-zurueck" : ""}>‹ ${h(v ? seitenName(v) : fest[0])}</a>`; };
const kopf = (titel, text = "", mehr = "", zurueck = null) => `<header class="kopf"><div class="breite">${zurueckLink(zurueck)}<h1>${h(titel)}</h1>${text ? `<p>${h(text)}</p>` : ""}${mehr}</div></header>`;
/* Gemeinsamer Stand: je Eintrag [an, Zeitpunkt], bei eigenen Punkten dazu {t: Text, l: Liste} oder {w: 1} für gelöscht. Vorgegebene Punkte stehen nur dann hier, wenn sie abgehakt, geändert (t) oder gelöscht (w) sind.
   Der jüngere Stand gewinnt, auf jedem Gerät gleich. Das gilt für alle Listen: Aufgaben, Packliste und Tauchen. */
const GETEILT = "aufgaben", TEXTMAX = 160;
const geteilt = () => {
  const alt = speicher.lies(GETEILT) || {}, st = speicher.lies("geteilt") || {};
  for (const [id, an] of Object.entries(alt)) if (!st[id] && an) st[id] = [1, 1];   // Haken aus der Zeit vor dem Abgleich
  return st;
};
const setzGeteilt = (id, wert) => { const st = geteilt(); if (st[id]?.[1] >= wert[1]) wert[1] = st[id][1] + 1; st[id] = wert; speicher.setz("geteilt", st); abgleichBald(); };
const hakenStand = () => Object.fromEntries(Object.entries(geteilt()).map(([id, [an]]) => [id, !!an]));
const eigene = liste => Object.entries(geteilt()).filter(([, e]) => e[2] && !e[2].w && e[2].l === liste).sort(([a], [b]) => a < b ? -1 : 1).map(([id, e]) => [id, String(e[2].t).slice(0, TEXTMAX)]);
const LISTEN = {};                                                                  // sichtbare Listen, damit der Abgleich sie nachzeichnen kann
let bearbeitet = "", offen = "";                                                    // Liste und Punkt, die gerade geändert werden
const geloescht = id => !!geteilt()[id]?.[2]?.w;
const vorgaben = l => { const st = geteilt(); return l.filter(([id]) => !st[id]?.[2]?.w).map(([id, t, ...mehr]) => [id, String(st[id]?.[2]?.t || t).slice(0, TEXTMAX), ...mehr]); };
function hakenInnen(schluessel) {
  const { eintraege, liste } = LISTEN[schluessel], st = hakenStand(), text = (t, klein) => `<span>${h(t)}${klein ? `<small>${h(klein)}</small>` : ""}</span>`;
  const zeile = ([id, t, klein], art) => bearbeitet !== schluessel
    ? `<li><label><input type="checkbox" data-haken data-id="${h(id)}"${st[id] ? " checked" : ""}>${text(t, klein)}</label></li>`
    : offen === id ? `<li><form class="neu aendern" data-id="${h(id)}"><input type="text" maxlength="${TEXTMAX}" value="${h(t)}" aria-label="Punkt ändern" enterkeyhint="done" autocomplete="off"><button class="knopf">Sichern</button></form></li>`
    : `<li><button type="button" class="punkt" data-aendern="${h(id)}" aria-label="${h(t)} ändern">${text(t, klein)}</button><button type="button" class="weg" data-${art}="${h(id)}" aria-label="${h(t)} löschen">×</button></li>`;
  return vorgaben(eintraege).map(e => zeile(e, "raushaken")).join("") + (liste ? eigene(liste).map(e => zeile(e, "weg")).join("") : "");
}
/* Unter jeder Liste: „Bearbeiten“ macht die Texte antippbar und zeigt die Kreuze zum Löschen, „Fertig“ beendet das */
function listenTun(schluessel) {
  const { eintraege, liste } = LISTEN[schluessel], weg = eintraege.filter(([id]) => geloescht(id)), n = weg.length, voll = vorgaben(eintraege).length + eigene(liste).length;
  if (bearbeitet === schluessel) return `<span class="hilfe">Text antippen, um ihn zu ändern.</span><button type="button" class="link" data-bearbeiten="">Fertig</button>${n ? `<details class="weggelegt"><summary>${n === 1 ? "Ein gelöschter Punkt" : `${n} gelöschte Punkte`}</summary><ul>${weg.map(([id, t]) => `<li><span>${h(geteilt()[id][2].t || t)}</span><button type="button" class="link" data-zurueckhaken="${h(id)}" aria-label="${h(t)} zurückholen">Zurückholen</button></li>`).join("")}</ul></details>` : ""}`;
  return voll || n ? `<button type="button" class="link" data-bearbeiten="${h(schluessel)}">Bearbeiten</button>` : "";
}
const listenName = (eintraege, liste) => `${liste}|${eintraege[0]?.[0] ?? ""}`;
const haken = (eintraege, liste = "") => {
  const s = listenName(eintraege, liste); LISTEN[s] = { eintraege, liste };
  return `<ul class="haken" data-schluessel="${h(s)}">${hakenInnen(s)}</ul>${liste ? `<div class="listen-tun"><button type="button" class="link neu" data-neu="${h(liste)}">Punkt hinzufügen</button><span data-tun="${h(s)}">${listenTun(s)}</span></div>` : ""}`;
};
const zahlText = s => { const { eintraege, liste } = LISTEN[s], st = hakenStand(), l = [...vorgaben(eintraege), ...(liste ? eigene(liste) : [])], n = l.filter(e => st[e[0]]).length; return !l.length ? "noch leer" : n === l.length ? "fertig" : `${n} von ${l.length}`; };
const hakenBlock = (titel, eintraege, liste = "", hinweis = "") => { const innen = haken(eintraege, liste), s = listenName(eintraege, liste); return `<details class="planb" data-auf="${h(titel)}"><summary><span><small data-zahl="${h(s)}">${zahlText(s)}</small>${h(titel)}</span></summary><div class="innen">${hinweis ? `<p class="leise klein">${h(hinweis)}</p>` : ""}${innen}</div></details>`; };
const packStand = () => { const st = hakenStand(), l = [...I.packliste.flatMap(([id, , p]) => [...vorgaben(p), ...eigene("packen-" + id)]), ...eigene("packen")], n = l.filter(e => st[e[0]]).length; return n === l.length ? "Alles eingepackt." : `${n} von ${l.length} eingepackt.`; };
const offeneAufgaben = () => { const st = hakenStand(), n = [...vorgaben(I.aufgaben), ...eigene(GETEILT)].filter(a => !st[a[0]]).length; return !n ? "Alles erledigt." : n === 1 ? "Eine Sache ist vor dem Abflug noch zu erledigen." : `${n} Dinge sind vor dem Abflug noch zu erledigen.`; };
const ABGLEICH = { wartet: "Gilt für beide Handys.", ok: "Gilt für beide Handys. Abgeglichen.", netz: "Gilt für beide Handys. Gerade kein Netz, wird nachgeholt.", fehler: "Der Abgleich klappt gerade nicht. Änderungen bleiben vorerst auf diesem Gerät." };
let abgleichStand = "wartet";
const punkteListe = (l, id = "") => `<ul class="hinweise" style="${farbe(id)}">${l.map(x => `<li>${h(x)}</li>`).join("")}</ul>`;
const nr = t => t.replace(/[^\d+]/g, "");

/* Tickets liegen verschlüsselt neben der App und gehen deshalb auch ohne Internet auf */
const ticketKnopf = b => I.tickets?.namen[b.ticket] ? verweis(b.art === "Boot" || b.art === "Event" ? "Ticket" : "Buchung", "#/ticket/" + b.ticket) : "";
const ticketListe = () => !I.tickets ? "" : `<details class="planb" data-name="tickets"><summary>Alle Tickets und Nachweise (${I.tickets.folge.length})</summary><div class="innen"><ul class="ticketliste">${I.tickets.folge.map(t => `<li>${verweis(I.tickets.namen[t], "#/ticket/" + t)}</li>`).join("")}</ul></div></details>`;
let ticketDatei = null;
const seiteTicket = id => {
  const n = I.tickets?.namen[id];
  return `${kopf(n || "Ticket", n ? "Geht auch ohne Internet. Mit zwei Fingern vergrößern." : "Dieses Ticket ist hier nicht hinterlegt.", "", ["Buchungen", "#/buchungen"])}<main class="breite">${n ? `<div id="ticket" data-id="${h(id)}"><p class="leise" role="status">Einen Moment …</p></div><p class="ticketfuss"><button type="button" class="knopf" data-teilen hidden>PDF sichern oder teilen</button></p>` : ""}</main>`;
};
async function ticketZeigen() {
  const T = $("#ticket"); ticketDatei = null; if (!T) return;
  const id = T.dataset.id, name = I.tickets.namen[id];
  try {
    const r = await fetch(id + ".bin"); if (!r.ok) throw new Error("fehlt");
    const roh = new Uint8Array(await r.arrayBuffer()), d = JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: roh.slice(0, 12) }, await ablageSchluessel(I.tickets), roh.slice(12))));
    if (!T.isConnected) return;
    T.innerHTML = d.seiten.map((s, i) => `<img class="ticketseite" alt="${h(name)}, Seite ${i + 1} von ${d.seiten.length}" src="data:image/jpeg;base64,${s}">`).join("");
    ticketDatei = new File([b64(d.pdf)], name.replace(/[^\wäöüÄÖÜß -]/g, "") + ".pdf", { type: "application/pdf" }); $("[data-teilen]").hidden = false;
  } catch { if (T.isConnected) T.innerHTML = '<p role="alert">Das Ticket ließ sich nicht laden. Bitte einmal mit Internet öffnen, danach geht es auch ohne.</p>'; }
}
async function ticketTeilen() {
  if (!ticketDatei) return;
  if (navigator.canShare?.({ files: [ticketDatei] })) return navigator.share({ files: [ticketDatei] }).catch(() => { });
  const a = document.createElement("a"); a.href = URL.createObjectURL(ticketDatei); a.download = ticketDatei.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000);
}
function buchungKarte(b, auf = false) {
  const st = { gebucht: "gebucht", offen: "noch nicht gebucht", angefragt: "angefragt, wartet auf Antwort" }[b.status];
  return `<details class="planb buchung" style="${farbe(b.ort)}"${auf === true ? " open" : ""}><summary><span><b class="titel">${h(b.titel)}</b><small><span class="marke ${b.status === "gebucht" ? "fest" : "offen"}">${st}</span> · <span class="tab">${h(b.zeit)}</span></small></span></summary><div class="innen">
    <dl>${b.nr ? `<dt>Nummer</dt><dd class="tab">${h(b.nr)}</dd>` : ""}${b.details.map(([a, c]) => `<dt>${h(a)}</dt><dd>${a === "WhatsApp" ? `<a href="https://wa.me/${nr(c).slice(1)}">${h(c)}</a>` : a === "E-Mail" ? `<a href="mailto:${h(c)}">${h(c)}</a>` : h(c)}</dd>`).join("")}</dl>
    <p class="fuss">${ticketKnopf(b)}${ruf(b.tel)}${kLink(b.karte)}${b.link ? verweis(b.link[0], b.link[1]) : ""}</p></div></details>`;
}
const ST = { offen: ["noch nicht gebucht", "offen"], vorort: ["vor Ort", ""], vortag: ["am Vortag kaufen", ""], online: ["online buchen", "offen"], gebucht: ["gebucht", "fest"] };
const wahlVon = f => f.optionen.find(x => x.empf);
const dauerText = m => m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? " " + String(m % 60).padStart(2, "0") : ""}`;
/* Vergleich je Fahrt: Abfahrt am Hotel, Dauer und Preis von Hotel zu Hotel, Unterschied zu unserer Wahl */
const preisVon = o => h(o.gesamt ? "etwa " + o.gesamt : o.preis);
const fahrtVergleich = f => { const o = wahlVon(f); return !o.tuer ? "" : `<table class="vergleich"><tr><th>Verbindung</th><th>Hotel ab</th><th>Dauer</th><th>Preis</th></tr>${f.optionen.map(x => { const d = x.tuer - o.tuer; return `<tr${x === o ? ' class="fav"' : ""}><td>${x === o ? "★ " : ""}${h(x.name)}</td><td>${h(x.ab || "frei")}</td><td>${dauerText(x.tuer)}${x === o ? "" : `<small>${d ? `${dauerText(Math.abs(d))} ${d < 0 ? "kürzer" : "länger"}` : "gleich lang"}</small>`}</td><td>${h(x.gesamt)}</td></tr>`; }).join("")}</table><p class="klein leise">Von Hotel zu Hotel mit Zubringer und Warten, geschätzt. Preise für zwei.</p>`; };
const fahrtKarte = f => { const o = wahlVon(f), [t, k] = ST[f.status]; return `<article class="karte"><h3>${h(f.von)} nach ${h(f.nach)}</h3><p>${h(o.name)}, ${h(o.zeit)}. ${o.tuer ? `Von Hotel zu Hotel etwa ${dauerText(o.tuer)}` : `Dauer ${h(o.dauer)}`}, ${preisVon(o)} für zwei. <span class="marke ${k}">${t}</span></p><p class="fuss">${verweis("Alle Möglichkeiten", "#/fahrten/" + f.id)}</p></article>`; };
/* Eine Fahrt = eine Zeile mit unserer Wahl. Alles Weitere erst beim Antippen. */
function fahrtReihe(f) {
  const o = wahlVon(f), [t, k] = ST[f.status], andere = f.optionen.filter(x => x !== o), daten = x => `<p class="klein leise"><span class="tab">${h(x.zeit)}</span>, reine Fahrzeit ${h(x.dauer)}</p>${x.text ? `<p>${h(x.text)}</p>` : ""}${x.link ? `<p class="fuss">${verweis("Zeiten und Preise ansehen", x.link)}</p>` : ""}`;
  return `<details class="reihe fahrt" id="${f.id}"><summary><span class="tab leise wann">${kurzDatum(f.d)}</span><span class="mitte"><b>${h(f.von)} → ${h(f.nach)}</b><small>${h(o.name)}, ${h(o.zeit)}</small><small><span class="preis">${preisVon(o)}</span> · ${o.tuer ? dauerText(o.tuer) : h(o.dauer)} · <span class="marke ${k}">${t}</span></small></span></summary><div class="innen">
    ${fahrtVergleich(f)}<h4>★ Unsere Wahl: ${h(o.name)}</h4>${daten(o)}<p>${h(f.fazit)}</p>
    ${f.kauf ? `<h4>Ticket</h4><p>${h(f.kauf)}</p>` : ""}${f.danach ? `<h4>Danach</h4><p>${h(f.danach)}</p>` : ""}<h4>Wenn etwas ausfällt</h4><p>${h(f.planb)}</p>
    ${andere.length ? `<details class="reihe rest"><summary><span class="mitte"><small>${andere.length === 1 ? "Eine andere Möglichkeit" : `${andere.length} andere Möglichkeiten`}</small></span></summary><div class="innen">${andere.map(x => `<div class="option"><div class="oben"><h3>${h(x.name)}</h3><span class="preis">${h(x.preis)}</span></div>${daten(x)}</div>`).join("")}</div></details>` : ""}</div></details>`;
}

/* ---------- Seiten ---------- */
/* Unterwegs: eigene Punkte von der Startliste und von vergangenen Tagen, die noch keinen Haken haben */
function nochOffen(d) {
  const st = hakenStand(), l = [GETEILT, ...I.tage.map(t => "tag:" + t.d).filter(t => t < "tag:" + d)].flatMap(eigene).filter(([id]) => !st[id]);
  return l.length ? `<h2>Noch offen</h2><div class="karte">${haken(l)}</div>` : "";
}
const tagLeiste = (d, heute) => `<nav class="tage" aria-label="Tage"><a href="#/heute/vorher"${d === "vorher" ? ' aria-current="page"' : ""}>Vorher<b aria-hidden="true">✓</b></a>${I.tage.map(t => { const x = new Date(zeitMs(t.d)); return `<a href="#/heute/${t.d}" style="${farbe(t.ort)}"${t.d === d ? ' aria-current="date"' : ""}${t.d === heute ? ' class="heute"' : ""}>${TAG[x.getUTCDay()]}<b>${x.getUTCDate()}</b></a>`; }).join("")}</nav>`;
/* Vor der Abreise: alles zum Erledigen und Packen an einer Stelle */
function seiteVorher() {
  const heute = datum(jetzt()), tage = Math.round((zeitMs(I.tage[0].d) - zeitMs(heute)) / TAGMS);
  return `<header class="kopf"><div class="breite" style="padding-bottom:10px"><p style="margin:0 0 4px">Vor dem Abflug</p><h1>${tage > 1 ? `Noch ${tage} Tage` : tage === 1 ? "Morgen geht es los" : "Vorher"}</h1><p>Erledigen und packen, alles an einer Stelle.</p></div></header>${tagLeiste("vorher", heute)}
  <main class="breite">
    <h2>Erledigen</h2><div class="karte"><p id="offen">${offeneAufgaben()}</p>${haken(I.aufgaben.map(([id, t, f, , w]) => [id, t, `${f}, ${w}`]), GETEILT)}${I.abgleich ? `<p class="leise abgleich" id="abgleich" role="status">${ABGLEICH[abgleichStand]}</p>` : ""}</div>
    <h2>Packen</h2><p class="leise">Eine Liste für euch beide: Hakt erst ab, wenn es für beide im Gepäck ist. <span id="gepackt">${packStand()}</span></p>
    ${I.packliste.map(([id, t, l, x]) => hakenBlock(t, l, "packen-" + id, x)).join("")}${hakenBlock("Eigene Sachen", [], "packen")}
    <h2>Fürs Tauchen</h2>${hakenBlock("Vor dem Kurs", I.tauchen.checkliste, "tauchen")}
    <p class="fuss" style="margin-top:14px">${verweis("Zum Reisetag, " + kurzDatum(I.tage[0].d), "#/heute/" + I.tage[0].d)}</p></main>`;
}
/* Welcher Programmpunkt läuft gerade? -1 = keiner */
function laufend(tag, n) {
  let aktiv = -1; if (tag.d !== datum(n)) return aktiv;
  tag.programm.forEach((p, i) => { const z = p.z.replace(/^ca\. |^bis /, ""); if (/^\d\d:\d\d$/.test(z) && zeitMs(tag.d + " " + z) <= n) aktiv = i; });
  return aktiv;
}
/* Ein Programmpunkt. Links Uhrzeit und darunter die Karte, rechts alles andere. Was vorbei ist, steht nur noch mit Titel da und lässt sich aufklappen */
const NADEL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21.500c4.500-5 6.800-8.500 6.800-11.700a6.800 6.800 0 0 0-13.600 0c0 3.200 2.300 6.700 6.800 11.700z"/><circle cx="12" cy="9.800" r="2.400"/></svg>';
function programmZeile(d, p, kamera, jetztDran, vorbei) {
  const stand = p.a ? `<span class="marke m-${p.a}">${HALT[p.a]}</span>` : "", innen = `${p.los ? `<p class="los">${h(p.los)}</p>` : ""}${p.x || stand ? `<p>${[stand, h(p.x || "")].filter(Boolean).join(" · ")}</p>` : ""}${p.l ? `<div class="fuss">${verweis(p.l[0], p.l[1])}</div>` : ""}`;
  return `<li class="${[jetztDran && "jetzt", vorbei && "vorbei", kamera && "mitfoto"].filter(Boolean).join(" ")}"><div class="wann"><time${/^\d/.test(p.z) ? "" : " data-wort"}>${h(p.z)}</time>${p.k ? `<a class="nadel" href="${h(karteLink(p.k))}" target="_blank" rel="noopener noreferrer" aria-label="Karte: ${h(p.t)}">${NADEL}Karte</a>` : ""}</div><div>${kamera ? kameraKnopf(d, p) : ""}${vorbei && innen ? `<details class="war"><summary><h3>${h(p.t)}</h3></summary>${innen}</details>` : `<h3>${h(p.t)}</h3>${innen}`}${kamera ? `<div class="punktfotos" data-punktfotos="${h(p.z)}"></div>` : ""}</div></li>`;
}
function seiteHeute(arg) {
  const n = jetzt(), heute = datum(n), erster = I.tage[0].d, letzter = I.tage.at(-1).d, vorher = heute < erster;
  if (arg === "vorher" || (vorher && !I.tage.some(t => t.d === arg))) return seiteVorher();
  const d = arg && I.tage.some(t => t.d === arg) ? arg : heute > letzter ? letzter : heute;
  const tag = I.tage.find(t => t.d === d), ort = ortVon(tag.ort), aktiv = laufend(tag, n), leiste = tagLeiste(d, heute), kamera = !!I.familie && d <= heute;          // Fotos gibt es nur für heute und vergangene Tage
  const kopfzeile = `${langDatum(d)}${ort ? ", " + ort.name : ""}`;
  const hotel = I.buchungen.find(b => b.art === "Hotel" && b.ort === tag.ort), fahrt = I.fahrten.find(f => f.d === d) || (d === heute || vorher ? I.fahrten.find(f => f.d > d) : null);
  return `<header class="kopf"${d === heute ? " data-wetter" : ""}><div class="breite" style="padding-bottom:10px"><p style="margin:0 0 4px">${h(kopfzeile)}</p><h1>${h(tag.titel)}</h1><p>${h(tag.kurz)}</p>${gezeitenBild(tag)}</div></header>${leiste}
  <main class="breite">
    ${!vorher && d === heute ? nochOffen(d) : ""}
    <h2 class="nurton">${d === heute ? "Heute" : "Ablauf"}</h2>
    <ol class="ablauf eng">${tag.programm.map((p, i) => programmZeile(d, p, kamera, i === aktiv, d < heute || (d === heute && i < aktiv))).join("")}</ol>
    ${tag.planb ? `<details class="planb" style="${farbe(tag.ort)}"><summary><span><small>Plan B, ${h(tag.planb.wert)}</small>${h(tag.planb.titel)}</span></summary><div class="innen"><p>${h(tag.planb.text)}</p><ol class="hinweise">${tag.planb.punkte.map(([a, b, k]) => `<li><b>${h(a)}</b>, ${h(b)} ${kLink(k)}</li>`).join("")}</ol></div></details>` : ""}
    ${tag.wetter ? `<p class="leise wetter">${h(tag.wetter)}</p>` : ""}
    <h2>Daran denken</h2><div class="karte">${tag.beachten.length ? punkteListe(tag.beachten, tag.ort) : ""}${haken([], "tag:" + d)}</div>
    ${I.familie ? familieBlock(d) : ""}
    ${hotel ? `<h2>Unterkunft</h2>${buchungKarte(hotel, d === ort.von)}` : ""}
    ${fahrt ? `<h2>${fahrt.d === d ? "Fahrt" : `Nächste Fahrt, ${h(kurzDatum(fahrt.d))}`}</h2>${fahrtKarte(fahrt)}` : ""}
    ${ort ? `<p class="fuss">${ortTage(ort).includes(d) ? verweis("Was an diesem Tag noch geht", `#/orte/${ort.id}/${d}`) : ""}${verweis("Alle Tipps für " + ort.name, "#/orte/" + ort.id)}</p>` : ""}
  </main>`;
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
const tippOrte = () => `<ul class="liste stationen">${I.orte.map(o => `<li style="${farbe(o.id)}"><a href="#/orte/${o.id}"><span class="mitte"><b>${h(o.name)}</b><span class="leise tab">${spanne(o)}${I.tage.some(t => t.ort === o.id && t.d === datum(jetzt())) ? ', <span class="marke ja">hier seid ihr gerade</span>' : ""}</span><span class="leise">${nachSternen(o.empfehlungen.filter(e => e.plan !== "nein")).slice(0, 3).map(e => h(kurzName(e))).join(", ")}</span></span></a></li>`).join("")}</ul>`;
const grundlage = () => `<p><b>Quellen.</b> Vor der Reise habe ich Videos, Blogs und Foren ausgewertet und gezählt, wer etwas empfiehlt und wer abrät. ★★★ heißt: mindestens zehn Quellen raten dazu, ★★ sechs, ★ drei. Gegenstimmen sind abgezogen. Einige Lokale und Cafés kenne ich nur über Google-Bewertungen, dort steht dann die Note.</p>
  <p><b>Lücken.</b> Vollständig ist das nicht. Was niemand erwähnt hat oder ganz neu ist, fehlt. ${h(I.meta.methode)}</p>`;
const seiteOrte = () => `${kopf("Tipps", "Was in jeder Gegend am häufigsten empfohlen wird.")}${baender()}<main class="breite"><div style="height:18px"></div>${tippOrte()}
  <details class="planb" style="margin-top:26px"><summary>Worauf die Tipps beruhen</summary><div class="innen">${grundlage()}</div></details></main>`;

const urteil = k => { const w = { ja: "Ja", opt: "Vielleicht", nein: "Auslassen" }[k.plan], m = t => `<span class="marke ${k.plan}">${t}</span>`; return k.urteil.startsWith(w) ? m(w) + h(k.urteil.slice(w.length)) : m(w + ".") + " " + h(k.urteil); };
/* Rang: Empfehlungen minus doppelt gezählte Gegenstimmen, dazu die Google-Note (bei wenigen Bewertungen etwas weniger) */
function wert(e) {
  const [, n, z] = (e.google || "").match(/^([\d,]+) \(([\d.]+)\)/) || [], note = n ? +n.replace(",", ".") : 0;
  const g = note >= 4.8 ? 4 : note >= 4.6 ? 3 : note >= 4.4 ? 2 : 0;
  return (e.pro || 0) - 2 * (e.contra || 0) + (g && +z.replace(/\./g, "") < 300 ? g - 1 : g);
}
const ortTage = o => { const t = I.tage.filter(t => t.ort === o.id).map(t => t.d).filter(d => d !== I.tage.at(-1).d); if (o.empfehlungen.some(e => e.tage.includes(o.bis))) t.push(o.bis); return t.length > 1 ? t : []; };
let wahl = { ort: "", tag: "alle" };
const kurzName = e => e.name.split(/[,:]/)[0];
const saldo = e => (e.pro || 0) - (e.contra || 0);
const RUBRIKEN = [["Strand", "Strände"], ["Aussicht", "Aussichten"], ["Essen", "Essen und Cafés"], ["Ausflug", "Ausflüge"], ["Abend", "Am Abend"]];
const stimmen = e => [e.pro ? `${e.pro === 1 ? "Eine Quelle empfiehlt" : `${e.pro} Quellen empfehlen`} es${e.contra ? `, ${e.contra === 1 ? "eine rät" : `${e.contra} raten`} ab` : ""}.` : e.contra ? `${e.contra === 1 ? "Eine Quelle rät" : `${e.contra} Quellen raten`} ab.` : e.google ? "Nur über Google gefunden." : "", e.google ? `Google ${h(e.google)}.` : ""].filter(Boolean).join(" ");
const belegt = e => e.pro ? `${e.pro} ${e.pro === 1 ? "Quelle" : "Quellen"}${e.contra ? `, ${e.contra} dagegen` : ""}` : e.google ? `Google ${h(e.google.split(" ")[0])}` : "";
const tippReihe = e => `<details class="reihe"><summary><span class="mitte"><b>${h(e.name)}</b><small>${sternBild(sterne(e))}${[e.min ? `${e.min} min` : "", e.plan === "ja" ? `<span class="marke ja">im Plan${e.wann && e.wann !== "täglich" ? ` ${h(e.wann)}` : ""}</span>` : belegt(e)].filter(Boolean).join(" · ")}</small></span></summary><div class="innen"><p>${h(e.text)}</p>${e.vorbehalt ? `<p class="leise">${h(e.vorbehalt)}</p>` : ""}<p class="klein leise">${[e.min ? `${e.min} Minuten mit dem Roller.` : "", stimmen(e)].filter(Boolean).join(" ")}</p>${e.karte ? `<p class="fuss">${kLink(e.karte)}</p>` : ""}</div></details>`;
const ZEIGEN = 3;                                                                   // je Thema gleich zu sehen, der Rest beim Antippen
const thema = (titel, l) => { const mehr = l.slice(ZEIGEN); return !l.length ? "" : `<section class="thema"><h2>${titel}</h2><div class="rubriken">${l.slice(0, mehr.length === 1 ? ZEIGEN + 1 : ZEIGEN).map(tippReihe).join("")}${mehr.length > 1 ? `<details class="reihe rest"><summary><span class="mitte"><small>${mehr.length} weitere${mehr.some(e => e.plan === "ja") ? `, <span class="marke ja">${mehr.filter(e => e.plan === "ja").length} im Plan</span>` : ""}</small></span></summary><div class="innen">${mehr.map(tippReihe).join("")}</div></details>` : ""}</div></section>`; };
/* Roller mieten und Sport: je Ort die beste Wahl zuerst, danach Alternativen */
const VORORT = [["Roller", "roller", "Roller mieten"], ["Sport", "sport", "Sport und Fitness"]];
const vorOrtKarte = l => `<div class="option"><div class="oben"><h3>${h(l.name)}</h3><span class="preis">${h(l.preis)}</span></div>${l.empf ? '<p><span class="marke ja">Empfehlung</span></p>' : ""}<p class="klein leise">${h(l.weg)}. Google ${h(l.note)}</p><p>${h(l.text)}</p><p class="fuss">${kLink(l.karte)}${l.wa ? verweis("WhatsApp", "https://wa.me/" + nr(l.tel).slice(1)) : ruf(l.tel)}${l.link ? verweis("Website", l.link) : ""}</p></div>`;
const vorOrt = v => `<p>${h(v.text)}</p>${v.laeden.map(vorOrtKarte).join("")}${v.meiden ? `<p class="leise meiden"><b>Lieber meiden.</b> ${h(v.meiden)}</p>` : ""}`;
/* Eine Liste je Thema, das Meistempfohlene oben. Was im Plan steht, ist darin grün markiert */
const aufzaehlung = l => l.length > 1 ? `${l.slice(0, -1).join(", ")} und ${l.at(-1)}` : l[0];
function tippListe(o) {
  const { tag } = wahl, T = tag !== "alle" ? I.tage.find(t => t.d === tag) : null;
  const passt = e => !T || e.tage.includes(tag) || (!e.tage.length && (!o.kurz[tag] || /Abend|Essen/.test(e.kat) || (e.min && e.min <= 15)));
  const alle = o.empfehlungen.filter(e => e.plan !== "nein"), l = nachSternen(alle.filter(passt)), weg = alle.length - l.length;
  return `${T ? `<p class="tagzeile leise">Passend zu ${kurzDatum(tag)} ${h(T.titel)}. ${h(o.kurz[tag] || "")} ${verweis("Tagesplan", "#/heute/" + tag)}</p>` : `<p class="tagzeile leise">${sternBild(3)}empfehlen mindestens zehn Quellen, ${sternBild(2)}sechs, ${sternBild(1)}drei.</p>`}
    ${RUBRIKEN.map(([k, t]) => thema(t, l.filter(e => e.kat === k))).join("")}
    ${weg ? `<p class="leise klein" style="margin-top:14px">${weg === 1 ? "Ein weiterer Tipp passt" : `${weg} weitere Tipps passen`} besser an einem anderen Tag.</p>` : ""}`;
}
function seiteOrt(id, tag) {
  const o = ortVon(id); if (!o) return seiteOrte();
  const tage = ortTage(o), heute = datum(jetzt());
  if (wahl.ort !== id) wahl = { ort: id, tag: tage.includes(heute) ? heute : "alle" };
  if (tag && tage.includes(tag)) wahl.tag = tag;
  const i = I.orte.indexOf(o), vor = I.orte[i + 1], tauchen = I.tauchen.orte.find(x => x.ort === id), gemietet = I.buchungen.filter(b => b.art === "Roller" && b.ort === id), aus = o.empfehlungen.filter(e => e.plan === "nein");
  const mehr = (titel, innen) => `<details><summary>${titel}</summary><div class="innen">${innen}</div></details>`;
  return `${kopf(o.name, `${spanne(o)}. ${o.satz}`, "", ["Tipps", "#/orte"])}<div class="baender" aria-hidden="true"><i style="${farbe(id)};flex:1"></i></div>
  <main class="breite" style="${farbe(id)}"><div id="umkreis" style="height:16px"></div>
    ${tage.length ? `<label class="tagwahl">Zeigen für <select id="tagwahl">${["alle", ...tage].map(t => `<option value="${t}"${t === wahl.tag ? " selected" : ""}>${t === "alle" ? "alle Tage" : `${h(kurzDatum(t))} ${h(I.tage.find(x => x.d === t).titel)}`}</option>`).join("")}</select></label>` : ""}
    <div id="tipps">${tippListe(o)}</div>
    <div class="rubriken" style="margin-top:30px"><details class="reihe wissen"><summary><span class="mitte"><b>Gut zu wissen</b><small>${aufzaehlung([...(o.vorort ? VORORT.filter(([, k]) => o.vorort[k]).map(([k]) => k) : []), "Preise", "Klassiker", "Quellen"])}</small></span></summary><div class="innen">
    ${o.vorort ? VORORT.filter(([, k]) => o.vorort[k]).map(([, k, t]) => `<details id="v-${k}"><summary>${t}</summary><div class="innen">${k === "roller" ? gemietet.map(b => buchungKarte(b)).join("") : ""}${vorOrt(o.vorort[k])}</div></details>`).join("") : ""}
    ${mehr("Über " + h(o.name), `${o.intro.map(p => `<p>${h(p)}</p>`).join("")}<p>${h(o.lage)}</p><p>${h(o.roller)}</p>${tauchen ? `<p class="fuss">${verweis(`Tauchen: ${tauchen.label}`, "#/tauchen/" + id)}</p>` : ""}`)}
    ${o.klassiker.length ? mehr(`Klassiker im Für und Wider (${o.klassiker.length})`, o.klassiker.map(k => `<article class="streit"><h3>${h(k.name)}</h3><dl><dt>Dafür</dt><dd>${h(k.dafuer)}</dd><dt>Dagegen</dt><dd>${h(k.dagegen)}</dd></dl><p class="urteil">${urteil(k)}</p></article>`).join("") + (aus.length ? `<h4>Lieber auslassen</h4>${aus.map(tippReihe).join("")}` : "")) : ""}
    ${mehr("Worauf ihr achten solltet", `<ul class="hinweise">${o.fallen.map(([a, b]) => `<li><b>${h(a)}.</b> ${h(b)}</li>`).join("")}</ul>`)}
    ${mehr("Preise", `<table class="preise">${o.preise.map(([a, b, c]) => `<tr><td>${h(a)}</td><td>${h(b)}<small>${h(c)}</small></td></tr>`).join("")}</table>`)}
    ${mehr(`Worauf die Tipps beruhen (${o.quellen.length} Quellen)`, `${grundlage()}<p style="margin-top:14px"><b>Wo sich die Quellen widersprechen</b></p>${punkteListe(o.widersprueche, id)}<ul class="quellen" style="margin-top:14px">${o.quellen.map(q => `<li>${verweis(q[1] + ": " + q[2], q[4])} <span class="leise">${h(q[0])}, ${h(q[3])}</span></li>`).join("")}</ul>`)}
    </div></details></div>
    ${vor ? `<p class="fuss" style="margin-top:14px">${verweis("Tipps für " + vor.name, "#/orte/" + vor.id)}</p>` : ""}</main>`;
}
const flugReihe = f => `<a class="reihe fahrt" href="#/heute/${f.d}"><span class="tab leise wann">${kurzDatum(f.d)}</span><span class="mitte"><b>${h(f.von)} → ${h(f.nach)}</b><small>${h(f.text)}</small><small><span class="marke fest">gebucht</span></small></span></a>`;
const seiteFahrten = () => `${kopf("Fahrten", "Preis für euch beide, Dauer von Hotel zu Hotel. Antippen zeigt Ticket, Alternativen und Plan B.")}<main class="breite"><div style="height:10px"></div>
  <div class="rubriken">${flugReihe(I.fluege[0])}${I.fahrten.map(fahrtReihe).join("")}${flugReihe(I.fluege[1])}</div>
  <h2>Tickets kaufen</h2><div class="karte"><p>${h(I.fahrthinweis)}</p></div></main>`;

function seiteTauchen() {
  const T = I.tauchen, z = l => `<dl>${l.map(([a, b]) => `<dt>${h(a)}</dt><dd>${h(b)}</dd>`).join("")}</dl>`;
  return `${kopf("Tauchen", T.satz, "", ["Mehr", "#/mehr"])}<main class="breite"><h2>Der Kurs</h2><div class="warnung"><p><b>${h(T.status.titel)}.</b> ${h(T.status.text)}</p></div><div class="karte">${z(T.kurs)}</div>
    <p class="fuss">${verweis("Checkliste vor dem Kurs", "#/heute/vorher")}</p>
    <h2>${h(T.dritter.titel)}</h2><div class="warnung"><p><b>${h(T.dritter.stand)}.</b> ${h(T.dritter.text)}</p></div>
    <div class="karte">${T.dritter.schulen.map((s, i) => `<div class="option"${i ? "" : ' style="border:0;padding-top:0"'}><div class="oben"><h3>${h(s.name)}</h3><span class="preis">${h(s.preis)}</span></div>${s.empf ? '<p><span class="marke ja">Erste Wahl</span></p>' : ""}<p class="klein leise">${h(s.eck)}</p><p>${h(s.text)}</p><p class="klein leise">${h(s.storno)}</p><p class="fuss">${verweis("WhatsApp mit fertigem Text", `https://wa.me/${s.tel}?text=${encodeURIComponent(T.dritter.anfrage)}`)}${verweis("Website", s.link)}</p></div>`).join("")}<div class="option"><p class="leise">${h(T.dritter.hinweis)}</p></div></div>
    ${T.dritter.details.map(([t, l]) => `<details class="planb"><summary><span>${h(t)}</span></summary><div class="innen">${punkteListe(l)}</div></details>`).join("")}
    <h2>Tauchplätze je Ort</h2><p>${h(T.fazit)}</p>${T.orte.map(o => `<details class="planb" id="t-${o.ort}" style="${farbe(o.ort)}"${o.urteil === "nein" ? "" : " open"}><summary><span><small><span class="marke ${o.urteil}">${h(o.label)}</span></small>${h(ortVon(o.ort).name)}</span></summary><div class="innen"><p>${h(o.text)}</p>${o.plaetze.map(([n, e, d, w]) => `<div class="option"><div class="oben"><h3>${h(n)}</h3><span class="leise klein">${h(e)}</span></div><p class="klein leise">${h(d)}</p><p>${h(w)}</p></div>`).join("")}</div></details>`).join("")}
    <h2>Reserve, falls es nicht klappt</h2><div class="karte">${T.reserve.map(([n, p, t], i) => `<div class="option"${i ? "" : ' style="border:0;padding-top:0"'}><div class="oben"><h3>${h(n)}</h3><span class="preis">${h(p)}</span></div><p>${h(t)}</p></div>`).join("")}</div>
    <h2>Regeln</h2><div class="karte">${punkteListe(T.regeln)}</div><div class="rubriken"><details><summary>Quellen (${T.quellen.length})</summary><div class="innen"><ul class="quellen">${T.quellen.map(([n, a, u]) => `<li>${verweis(n, u)} <span class="leise">${h(a)}</span></li>`).join("")}</ul></div></details></div></main>`;
}
const TAUSCH = '<svg class="zeig" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9h13.500M15 5.500L18.500 9 15 12.500M19 15H5.500M9 11.500L5.500 15 9 18.500"/></svg>';
const rechner = () => `<div class="rechner"><label>Baht<input id="thb" inputmode="decimal" value="1000" autocomplete="off"></label><span aria-hidden="true">=</span><label>Euro<input id="eur" inputmode="decimal" value="${(1000 / I.meta.kurs).toFixed(2).replace(".", ",")}" autocomplete="off"></label></div>
  <div class="schnellwahl" role="group" aria-label="Betrag in Baht wählen">${[100, 500, 1000, 5000].map(n => `<button type="button" data-baht="${n}">${n.toLocaleString("de-DE")}</button>`).join("")}</div>`;
const notfall = () => `<div class="karte"><dl>${I.notfall.map(([a, b, l, x]) => `<dt>${h(a)}</dt><dd>${l ? `<a href="${h(l)}"><b class="tab">${h(b)}</b></a>` : h(b)}${x ? `<br><span class="klein leise">${h(x)}</span>` : ""}</dd>`).join("")}</dl><p class="fuss" style="margin-top:6px">${verweis("Krankenhaus in der Nähe suchen", karteLink("hospital"))}</p></div>`;
const seitePraktisch = () => `${kopf("Praktisch", "Geld, Netz, Roller, Regeln.", "", ["Mehr", "#/mehr"])}<main class="breite"><h2>Nachschlagen</h2><div class="rubriken">${I.praktisch.map(p => `<details id="${p.id}"><summary>${h(p.titel)}</summary><div class="innen">${punkteListe(p.punkte)}</div></details>`).join("")}</div><h2>Notfall</h2>${notfall()}</main>`;
const seiteNotfall = () => `${kopf("Notfall", "Bei Verletzungen zuerst 1669, danach die Versicherung.", "", ["Mehr", "#/mehr"])}<main class="breite"><div style="height:18px"></div>${notfall()}
  <h2>Eure Unterkünfte</h2><div class="karte"><dl>${I.buchungen.filter(b => b.art === "Hotel" && b.tel).map(b => `<dt>${h(ortVon(b.ort).name)}</dt><dd>${h(b.titel)}<br><a href="tel:${h(b.tel)}">${h(b.tel)}</a></dd>`).join("")}</dl></div></main>`;
const seiteBuchungen = () => `${kopf("Buchungen", "Antippen zeigt Nummer, Zeiten und Adresse. PINs stehen nur in den Bestätigungsmails.", "", ["Mehr", "#/mehr"])}<main class="breite"><div style="height:18px"></div>${ticketListe()}${I.buchungen.map(b => buchungKarte(b)).join("")}</main>`;
/* ---------- Für die Familie ----------
   Einträge im gemeinsamen Stand: v = e (Eintrag mit Uhrzeit z und Text t), f (Foto), p (geplanter Punkt p findet nicht statt).
   Ein Foto merkt sich in p, zu welchem Punkt es gehört, und in b seine Beschriftung.
   Ein Video ist ein Foto (sein Standbild) mit m = [Anzahl der Teile, Sekunden]. Die Teile liegen daneben als <id>.1.bin, <id>.2.bin …
   Unsere App schickt daraus eine eigene, verschlüsselte Fassung an die Familien-App. Die liest nur. */
const familienListe = (v, d) => Object.entries(geteilt()).filter(([, e]) => e[2]?.v === v && !e[2].w && (!d || e[2].d === d)).map(([id, e]) => ({ id, an: !!e[0], ...e[2] })).sort((a, b) => (a.d + (a.z || "") + a.id) < (b.d + (b.z || "") + b.id) ? -1 : 1);
let warteschlange = [];                                                             // Fotos und Videos, die noch auf Netz warten
const videoZeit = s => `${Math.floor(Math.round(s) / 60)}:${String(Math.round(s) % 60).padStart(2, "0")}`, filmMarke = m => m ? ` data-film="${videoZeit(m[1])}"` : "";
const istVideo = d => /^video\//.test(d.type) || /\.(mov|mp4|m4v)$/i.test(d.name);
const medien = l => { const v = l.filter(x => x.m).length, f = l.length - v; return [f && (f === 1 ? "Ein Foto" : f + " Fotos"), v && (v === 1 ? (f ? "ein Video" : "Ein Video") : v + " Videos")].filter(Boolean).join(" und "); };
planAenderung = d => !I.familie ? { aus: [], eigene: [] } : { aus: (I.familie.plan[d] || []).filter(p => geteilt()["p" + p.id]?.[0]).map(p => p.z), eigene: familienListe("e", d).filter(e => minuten(e.z) >= 0).map(e => [e.z, e.t]) };
const familieMin = z => { const m = /^(\d\d):(\d\d)$/.exec(z || ""); return m ? m[1] * 60 + +m[2] : -1; };
/* Geplante und eigene Punkte in einer Liste, sortiert wie bei der Familie: ohne Uhrzeit ist es eine Nachricht und steht ganz oben */
const familienPunkte = d => { const st = geteilt(); return [...(I.familie.plan[d] || []).map(p => ({ ...p, plan: true, raus: !!st["p" + p.id]?.[0] })), ...familienListe("e", d).map(e => ({ id: e.id, z: e.z, t: e.t, r: familieMin(e.z) }))].sort((a, b) => a.r - b.r); };
const DAUMEN = '<svg class="daumen" viewBox="0 0 24 24" aria-hidden="true"><path d="M7.500 10.800 11.300 3.200c1.700 0 2.700 1.100 2.700 2.700v3.300h4.600c1.400 0 2.400 1.200 2.100 2.600l-1.300 6.500c-.2 1-1.100 1.700-2.100 1.700H7.500zM3.300 10.800h4.200V20H3.300z"/></svg>';
/* Vornamen aus der Gästeliste, die bei diesem Foto den Daumen gehoben haben. Mehrere Geräte einer Person zählen einmal */
const gefaellt = id => [...new Map(Object.values(speicher.lies("gaeste") || {}).filter(e => Array.isArray(e?.[2]?.h) && e[2].h.includes(id) && typeof e[2].n === "string").map(e => [e[2].n.toLowerCase(), e[2].n])).values()];
const gefaelltZeile = id => { const l = gefaellt(id); return l.length ? `<small class="gefaellt">${DAUMEN}${h(aufzaehlung(l))}</small>` : ""; };
/* Kacheln: Antippen ordnet zu oder beschriftet, das × löscht. Auf der Tagesseite und unter „Unsere Fotos“ gleich */
const kacheln = m => m.length ? `<div class="fotos">${m.map(x => `<span${x.laedt ? ' class="laedt"' : ""}><button type="button"${x.laedt ? " disabled" : ""}${filmMarke(x.m)} data-bild="${h(x.id)}" aria-label="${h(x.b || (x.m ? "Video" : "Foto"))}${x.laedt ? " wird hochgeladen" : ": zuordnen oder beschriften"}"><img data-foto="${h(x.id)}" alt=""></button><button type="button" class="ab" data-${x.laedt ? "verwerfen" : "weg"}="${h(x.id)}" aria-label="${x.m ? "Video" : "Foto"} löschen"><i>×</i></button>${x.laedt ? "<small>noch nicht oben</small>" : ""}${x.b ? `<small>${h(x.b)}</small>` : ""}${gefaelltZeile(x.id)}</span>`).join("")}</div>` : "";
const nochNichtOben = (d, da) => warteschlange.filter(q => (!d || q.d === d) && !da.some(x => x.id === q.id)).map(q => ({ ...q, laedt: true }));
function familieInnen(d) {
  const l = familienPunkte(d), da = familienListe("f", d), f = [...da, ...nochNichtOben(d, da)], drin = new Set(l.filter(p => !p.raus).map(p => p.id)), rest = f.filter(x => !drin.has(x.p)), w = warteschlange.filter(q => q.d === d);
  const knopf = (art, p, text) => `<button type="button" class="link" data-${art}="${h(p.id)}" aria-label="${h(p.t)}: ${text}">${text}</button>`;
  return `<ul class="punkte">${l.map(p => `<li data-p="${h(p.id)}"${p.raus ? ' class="raus"' : ""}><time class="tab">${h(p.z)}</time><div><b>${h(p.t)}</b>${p.raus ? "<small>Sieht die Familie nicht mehr.</small>" : p.plan ? "" : `<small>${p.z ? "von euch ergänzt" : "Nachricht von euch, steht ganz oben"}</small>`}<div class="tun">${p.raus ? knopf("rein", p, "Zurückholen") : knopf("punkt", p, "Foto/Video") + (p.plan ? knopf("raus", p, "Findet nicht statt") : knopf("weg", p, "Löschen"))}</div>${p.raus ? "" : kacheln(f.filter(x => x.p === p.id))}</div></li>`).join("")}</ul>
    ${rest.length ? `<div class="rest"><b>Ohne bestimmten Punkt</b>${kacheln(rest)}</div>` : ""}${f.length ? `<p class="leise klein">Falsches Bild? Das × löscht es, auch bei der Familie. Ein Tipp aufs Bild ordnet es einem Punkt zu oder gibt ihm eine Beschriftung. ${verweis("Alle Fotos der Reise", "#/fotos")}</p>` : ""}${w.length ? `<p class="leise klein">${medien(w)} ${w.length === 1 ? "ist" : "sind"} noch nicht hochgeladen. Das passiert von selbst, sobald Netz da ist.</p>` : ""}`;
}
const familieZahl = d => { const e = familienListe("e", d).length, f = familienListe("f", d); return [e && `${e} ${e === 1 ? "eigener Punkt" : "eigene Punkte"}`, f.length && medien(f).replace("Ein ", "1 ").replace("ein ", "1 ")].filter(Boolean).join(", ") || "Tag anpassen, Fotos und Videos zeigen"; };
const STAND = "Nach dem Auswählen könnt ihr etwas dazuschreiben. Schneller geht es oben im Plan: Kamera am Programmpunkt antippen.";
const familieBlock = d => `<details class="planb kasten" id="familie" data-tag="${d}"><summary><span><small id="familie-zahl">${familieZahl(d)}</small>Für die Familie</span></summary><div class="innen"><label class="knopf hoch">Fotos oder Videos auswählen<input type="file" accept="image/*,video/*" multiple data-fotos="${d}"></label><p class="leise klein" id="familie-stand" role="status">${STAND}</p>
  <h3>Das sieht die Familie an diesem Tag</h3><div id="familie-innen">${familieInnen(d)}</div>
  <details class="eigen"><summary>Eigenen Punkt oder Nachricht schreiben</summary><form class="ausgabe eintrag"><div class="zeitpaar"><label>Was macht ihr?<input name="t" type="text" maxlength="${TEXTMAX}" autocomplete="off" placeholder="z. B. Bootstour"></label><label>Uhrzeit<input name="z" type="time"></label></div><p class="leise klein">Ohne Uhrzeit steht der Text als Nachricht ganz oben.</p><div class="fotos auswahl" id="auswahl"></div><label class="knopf zweit"><span>Foto oder Video dazu</span><input type="file" name="fotos" accept="image/*,video/*" multiple></label><p class="fehler" role="alert"></p><button class="knopf">Speichern</button></form></details></div></details>`;
/* Für einen neuen Punkt gewählte Fotos: sofort zu sehen, gespeichert werden sie mit dem Punkt */
let auswahl = [];
function auswahlZeigen() {
  const A = $("#auswahl"), n = auswahl.length; if (!A) return;
  A.innerHTML = auswahl.map((x, i) => `<span>${istVideo(x.d) ? `<video src="${x.a}#t=0.1" muted playsinline preload="metadata" aria-label="Ausgewähltes Video"></video>` : `<img src="${x.a}" alt="Ausgewähltes Foto">`}<button type="button" class="ab" data-ab="${i}" aria-label="Nicht verwenden"><i>×</i></button></span>`).join("") + (n ? `<p class="leise klein">Noch nicht hochgeladen. ${n === 1 ? "Das Bild geht" : "Die Bilder gehen"} erst mit „Speichern“ zur Familie.</p>` : "");
  const f = A.closest("form"); f.querySelector(".zweit span").textContent = n ? "Noch etwas dazu" : "Foto oder Video dazu"; f.querySelector(".knopf:not(.zweit)").textContent = n ? `Mit ${n === 1 ? (istVideo(auswahl[0].d) ? "Video" : "Foto") : n + (auswahl.some(x => istVideo(x.d)) ? " Bildern" : " Fotos")} speichern` : "Speichern";
}
const auswahlLeeren = () => { auswahl.forEach(x => URL.revokeObjectURL(x.a)); auswahl = []; auswahlZeigen(); };
const familieMelden = (s, gut = false) => { const p = $("#familie-stand"); melder(!p || p.closest("details:not([open])") ? s : "", gut); if (p) { p.textContent = s || (p.dataset.sonst ?? STAND); p.classList.toggle("gut", gut); } };
/* Bilder erst holen, wenn sie ins Bild kommen, und danach auf dem Gerät behalten: spart unterwegs Datenvolumen */
const bildHolen = i => fotoAdresse(i.dataset.foto).then(a => { i.src = a; }).catch(() => { });
const bildWaechter = "IntersectionObserver" in window ? new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) { bildWaechter.unobserve(e.target); bildHolen(e.target); } }), { rootMargin: "300px" }) : null;
const bilderLaden = K => K.querySelectorAll("img[data-foto]:not([src])").forEach(i => bilder.has(i.dataset.foto) || !bildWaechter ? bildHolen(i) : bildWaechter.observe(i));
/* Alle Bilder der Reise, die neuesten Tage oben */
function bilderInnen() {
  const da = familienListe("f"), alle = [...da, ...nochNichtOben("", da)]; if (!alle.length) return `<p>Noch ist nichts hochgeladen. Tippt dafür im Tagesplan auf die Kamera neben einem Programmpunkt.</p>`;
  return I.tage.filter(t => alle.some(x => x.d === t.d)).reverse().map(t => `<section class="bildertag" style="${farbe(t.ort)}"><h2>${h(kurzDatum(t.d))} ${h(t.titel)}</h2>${kacheln(alle.filter(x => x.d === t.d))}<p class="fuss">${verweis("Zum Tag", "#/heute/" + t.d)}</p></section>`).join("");
}
const seiteBilder = () => `${kopf("Unsere Fotos", "Alles, was die Familie sieht. Das × löscht ein Bild, auch bei der Familie. Ein Tipp aufs Bild ändert Beschriftung und Zuordnung.", "", ["Mehr", "#/mehr"])}<main class="breite"><p class="klein" id="familie-stand" role="status" data-sonst=""></p><div id="bilder" class="kasten">${bilderInnen()}</div></main>`;
function familieZeigen() {
  punktFotosZeigen();
  const B = $("#bilder"); if (B) { const neu = bilderInnen(); if (B.dataset.bild !== neu) { B.innerHTML = neu; B.dataset.bild = neu; } bilderLaden(B); }
  const D = $("#familie"); if (!D) return; const d = D.dataset.tag, neu = familieInnen(d), F = $("#familie-innen");
  if (F.dataset.bild !== neu) { F.innerHTML = neu; F.dataset.bild = neu; $("#familie-zahl").textContent = familieZahl(d); }
  bilderLaden(F);
}

/* Ein Foto antippen: zuordnen, beschriften, löschen */
function fotoBearbeiten(id) {
  const x = geteilt()[id]?.[2]; if (x?.v !== "f") return;
  const D = document.createElement("dialog"), P = familienPunkte(x.d).filter(p => !p.raus); D.className = "fotodialog"; D.tabIndex = -1;
  D.innerHTML = `<form class="ausgabe foto" data-id="${h(id)}">${x.m ? `<video controls playsinline aria-label="Das ausgewählte Video"></video><p class="leise klein" role="status">Video wird geladen …</p>` : '<img alt="Das ausgewählte Foto">'}<label>Gehört zu<select name="p"><option value="">keinem bestimmten Punkt</option>${P.map(p => `<option value="${h(p.id)}"${p.id === x.p ? " selected" : ""}>${h([p.z, p.t].filter(Boolean).join(" "))}</option>`).join("")}</select></label>
    <label>Beschriftung, freiwillig<input name="b" type="text" maxlength="${TEXTMAX}" autocomplete="off" placeholder="z. B. Abendessen am Strand" value="${h(x.b || "")}"></label><button class="knopf">Speichern</button><div class="paar"><button type="button" class="link rot" data-weg="${h(id)}">${x.m ? "Video" : "Foto"} löschen</button><button type="button" class="link" data-zu>Abbrechen</button></div></form>`;
  D.addEventListener("close", () => D.remove()); document.body.append(D); D.showModal(); D.focus(); const V = D.querySelector("video"); fotoAdresse(id).then(a => { if (V) V.poster = a; else D.querySelector("img").src = a; }).catch(() => { });
  if (V) { const s = D.querySelector("[role=status]"); videoAdresse(id, x.m[0], n => { s.textContent = `Video wird geladen … ${n} %`; }).then(a => { s.remove(); filmPflegen(V); V.src = a; }).catch(() => { s.textContent = "Das Video lässt sich gerade nicht laden."; }); }
}

/* Foto direkt am Programmpunkt: Kamera antippen, auswählen, etwas dazuschreiben, posten. o = Uhrzeit unseres Programmpunkts, damit das Bild in unserem Plan genau dort steht.
   Die Familie hat weniger Punkte als wir: Passt keiner genau, gehört das Bild zum letzten davor */
const KAMERA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7.500h3.500L9 5h6l1.500 2.500H20v11.500H4z"/><circle cx="12" cy="13" r="3.500"/></svg>';
const kameraKnopf = (d, p) => `<label class="kamera">${KAMERA}<input type="file" accept="image/*,video/*" multiple data-fotos="${d}" data-o="${h(p.z)}" aria-label="Foto oder Video posten: ${h(p.t)}"></label>`;
function familienPunktZu(d, z) {
  const L = (I.familie.plan[d] || []).filter(p => !geteilt()["p" + p.id]?.[0]), gleich = L.find(p => p.z === z); if (gleich) return gleich.id;
  let t = -1; for (const p of I.tage.find(x => x.d === d)?.programm || []) { const m = /(\d\d):(\d\d)/.exec(p.z); if (m) t = m[1] * 60 + +m[2]; if (p.z === z) break; }
  return L.filter(p => p.r >= 0 && p.r <= t).at(-1)?.id || "";
}
function punktFotosZeigen() {
  const K = document.querySelectorAll("[data-punktfotos]"); if (!K.length || !I.familie) return; const d = K[0].closest("main").querySelector("#familie")?.dataset.tag, da = familienListe("f", d), alle = [...da, ...nochNichtOben(d, da)], plan = I.familie.plan[d] || [];
  K.forEach(k => {
    const l = alle.filter(x => (x.o ?? plan.find(p => p.id === x.p)?.z) === k.dataset.punktfotos), n = l.length, neu = l.slice(0, n > 5 ? 4 : 5).map(x => `<button type="button"${x.laedt ? ' class="laedt" disabled' : ""}${filmMarke(x.m)} data-bild="${h(x.id)}" aria-label="${h(x.b || (x.m ? "Video" : "Foto"))}${x.laedt ? " wird hochgeladen" : ": ansehen oder ändern"}"><img data-foto="${h(x.id)}" alt=""></button>`).join("") + (n > 5 ? `<a href="#/fotos" aria-label="Alle Fotos">+${n - 4}</a>` : "");
    if (k.dataset.bild === neu) return; k.innerHTML = neu; k.dataset.bild = neu; bilderLaden(k);
  });
}
/* Meldung am unteren Rand, wenn der Bereich „Für die Familie“ gerade zugeklappt ist */
let melderUhr = 0, melderAlt = ["", 0];
function melder(s, gut) {
  clearTimeout(melderUhr); const laeuft = /…$|%$/.test(s), zeigen = () => {
    let M = $("#melder"); if (!M) { M = document.createElement("div"); M.id = "melder"; M.setAttribute("role", "status"); document.documentElement.append(M); }
    M.textContent = s; M.classList.toggle("gut", !!gut); if (!laeuft) melderUhr = setTimeout(() => M.remove(), gut ? 4500 : 7000);
  };
  if (!s || (!laeuft && !gut && s === melderAlt[0] && Date.now() - melderAlt[1] < 600000)) return $("#melder")?.remove();      // ohne Netz wird oft neu versucht: dieselbe Meldung nur alle zehn Minuten
  if (laeuft && !$("#melder")) { melderUhr = setTimeout(zeigen, 500); return; } if (!laeuft && !gut) melderAlt = [s, Date.now()]; zeigen();
}
/* Vor dem Hochladen: je Bild ein Satz dazu, freiwillig. Erst „Posten“ schickt etwas ab */
function fotosPosten(dateien, d, p = "", o) {
  const D = document.createElement("dialog"), P = familienPunkte(d).filter(x => !x.raus); let l = dateien.map(x => ({ x, a: URL.createObjectURL(x), b: "" })); D.className = "fotodialog bildpost"; D.tabIndex = -1;
  const bild = y => istVideo(y.x) ? `<video src="${y.a}#t=0.1" muted playsinline preload="metadata" aria-label="Ausgewähltes Video"></video>` : `<img src="${y.a}" alt="Ausgewähltes Foto">`, wort = () => l.length === 1 ? (istVideo(l[0].x) ? "Video" : "Foto") : `${l.length} ${l.some(y => istVideo(y.x)) ? "Bilder" : "Fotos"}`;
  const zeichnen = () => {
    D.querySelector(".bildstapel").className = `bildstapel${l.length === 1 ? " einzeln" : ""}`;
    D.querySelector(".bildstapel").innerHTML = l.map((y, i) => `<div>${bild(y)}<label><span>${l.length === 1 ? "Etwas dazuschreiben, freiwillig" : `Zu Bild ${i + 1}, freiwillig`}</span><input name="b${i}" data-nr="${i}" type="text" maxlength="${TEXTMAX}" autocomplete="off" enterkeyhint="done" placeholder="z. B. Was für ein Ausblick!" value="${h(y.b)}"></label>${l.length > 1 ? `<button type="button" class="ab" data-raus-nr="${i}" aria-label="Bild ${i + 1} nicht posten"><i>×</i></button>` : ""}</div>`).join("");
    D.querySelector(".ab-die-post").textContent = `${wort()} posten`;
  };
  D.innerHTML = `<form class="ausgabe foto-neu"><div class="bildstapel"></div><label>Gehört zu<select name="p"><option value="">keinem bestimmten Punkt</option>${P.map(x => `<option value="${h(x.id)}"${x.id === p ? " selected" : ""}>${h([x.z, x.t].filter(Boolean).join(" "))}</option>`).join("")}</select></label><button class="knopf ab-die-post"></button><div class="paar"><span class="leise klein">Das sieht die Familie.</span><button type="button" class="link" data-zu>Abbrechen</button></div></form>`;
  zeichnen();
  D.addEventListener("input", e => { if (e.target.dataset.nr) l[+e.target.dataset.nr].b = e.target.value; });
  D.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.dataset.nr) { e.preventDefault(); e.target.blur(); } });                  // „Fertig“ auf der Tastatur schickt noch nichts ab
  D.addEventListener("click", e => { const b = e.target.closest("[data-raus-nr]"); if (!b) return; e.stopPropagation(); URL.revokeObjectURL(l.splice(+b.dataset.rausNr, 1)[0].a); zeichnen(); });
  D.querySelector("form").addEventListener("submit", e => { e.preventDefault(); e.stopPropagation(); const wohin = D.querySelector("select").value, raus = l; l = []; D.close(); fotosAufnehmen(raus.map(y => y.x), d, wohin, raus.map(y => y.b.trim().slice(0, TEXTMAX)), wohin === p ? o : undefined); raus.forEach(y => URL.revokeObjectURL(y.a)); });
  D.addEventListener("close", () => { l.forEach(y => URL.revokeObjectURL(y.a)); D.remove(); }); document.body.append(D); D.showModal(); D.focus();
}

/* Fotos: verkleinern (dabei fallen Ort und Aufnahmedaten weg), verschlüsseln, in die Warteschlange, hochladen */
const fotoDb = () => new Promise((ok, nein) => { const r = indexedDB.open("reisebuch-fotos", 2); r.onupgradeneeded = () => { for (const n of ["q", "t"]) if (!r.result.objectStoreNames.contains(n)) r.result.createObjectStore(n, { keyPath: "id" }); }; r.onsuccess = () => ok(r.result); r.onerror = () => nein(r.error); });
const fotoTu = async (art, tu, wo = "q") => { const d = await fotoDb(); return new Promise((ok, nein) => { const r = tu(d.transaction(wo, art).objectStore(wo));     // q: Bilder, t: Teile der Videos
    r.onsuccess = () => { ok(r.result); d.close(); }; r.onerror = () => { nein(r.error); d.close(); }; }); };
const schlangeLesen = async () => { warteschlange = (await fotoTu("readonly", s => s.getAll()).catch(() => [])).map(({ id, d, p, m, b, o }) => ({ id, d, p, m, b, o })); };
const bilder = new Map(), filme = new Map(), TEIL = 5e6;
async function verkleinert(datei) {
  const b = await createImageBitmap(datei, { imageOrientation: "from-image" }), f = Math.min(1, 1600 / Math.max(b.width, b.height)), c = document.createElement("canvas");
  c.width = Math.round(b.width * f); c.height = Math.round(b.height * f); c.getContext("2d").drawImage(b, 0, 0, c.width, c.height); b.close?.();
  return new Promise((ok, nein) => c.toBlob(x => x ? ok(x) : nein(new Error("Bild")), "image/jpeg", .8));
}
const verschlossen = async daten => { const iv = crypto.getRandomValues(new Uint8Array(12)), geheim = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await ablageSchluessel(I.familie), daten)), roh = new Uint8Array(12 + geheim.length); roh.set(iv); roh.set(geheim, 12); return roh; };
const geoeffnet = async roh => crypto.subtle.decrypt({ name: "AES-GCM", iv: roh.slice(0, 12) }, await ablageSchluessel(I.familie), roh.slice(12));
async function fotosAufnehmen(dateien, d, p = "", texte = [], o) {
  let n = 0, fehl = 0, grund = ""; nimmtAuf++;
  for (const [nr, datei] of dateien.entries()) {
    const film = istVideo(datei), was = `${film ? "Video" : "Foto"}${dateien.length > 1 ? ` (${++n} von ${dateien.length})` : ""}`; familieMelden(`${was} wird vorbereitet …`);
    try {
      const id = "f" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); let blob, m;
      if (film) {
        const v = await videoKlein(datei, a => familieMelden(`${was} wird verkleinert: ${a} %. Bitte die App so lange offen lassen.`)), teile = Math.ceil(v.daten.length / TEIL); blob = v.bild; m = [teile, Math.max(1, Math.round(v.sekunden))];
        for (let i = 1; i <= teile; i++) { const roh = await verschlossen(v.daten.subarray((i - 1) * TEIL, i * TEIL)); await fotoTu("readwrite", s => s.put({ id: `${id}.${i}`, roh }), "t"); }
        filme.set(id, URL.createObjectURL(new Blob([v.daten], { type: "video/mp4" })));
      } else blob = await verkleinert(datei);
      const roh = await verschlossen(await blob.arrayBuffer());
      await fotoTu("readwrite", s => s.put({ id, d, p, roh, ...(m ? { m } : {}), ...(texte[nr] ? { b: texte[nr] } : {}), ...(o ? { o } : {}) })); bilder.set(id, URL.createObjectURL(blob));
    } catch (e) { if (e.klar) grund = e.message; else fehl++; }
  }
  nimmtAuf--; await schlangeLesen(); familieZeigen(); familieMelden(""); await fotosSenden();
  const text = [grund, fehl && (fehl === 1 ? "Eine Datei ließ sich nicht lesen." : `${fehl} Dateien ließen sich nicht lesen.`)].filter(Boolean).join(" ");
  if (text) familieMelden(`${text} ${$("#familie-stand")?.textContent || ""}`.trim());
}
const verworfen = new Set();                                                          // gelöscht, bevor es hochgeladen war
async function fotoVerwerfen(id) {
  const x = warteschlange.find(q => q.id === id); if (!x || !confirm(`${x.m ? "Dieses Video" : "Dieses Foto"} löschen und nicht hochladen?`)) return;
  verworfen.add(id); for (let i = 1; i <= (x.m?.[0] || 0); i++) await fotoTu("readwrite", s => s.delete(`${id}.${i}`), "t").catch(() => { });
  await fotoTu("readwrite", s => s.delete(id)).catch(() => { }); await schlangeLesen();
  if (geteilt()[id]?.[2]?.v === "f") { fotoLoeschen(id, x.m?.[0]); setzGeteilt(id, [0, Date.now(), { w: 1 }]); }      // war in diesem Augenblick doch schon oben
  hakenZeigen(); familieMelden("Gelöscht, es wird nicht hochgeladen.");
}
let sendetFotos = false;
const familieRuf = async (pfad, mehr = {}, art = "") => { const ab = new AbortController(), t = setTimeout(() => ab.abort(), mehr.body?.length > 1e6 ? 180000 : 60000); try { return await fetch(I.familie.api + pfad, { cache: "no-store", signal: ab.signal, ...mehr, headers: { Accept: `application/vnd.github${art}+json`, Authorization: "Bearer " + I.familie.marke } }); } finally { clearTimeout(t); } };
async function fotosSenden() {
  if (!I.familie || sendetFotos || !warteschlange.length) return; sendetFotos = true; const oben = [];
  try {
    while (warteschlange.length) {
      const { id } = warteschlange[0], q = await fotoTu("readonly", s => s.get(id)); if (!q) { await schlangeLesen(); continue; }
      const hoch = async (name, roh) => {
        for (;;) {
          const r = await familieRuf(`fotos/${name}.bin`, { method: "PUT", body: JSON.stringify({ message: "Foto", content: zu64(roh) }) }); if (r.ok || r.status === 422) return;     // 422: war schon da
          if (r.status !== 409) throw new Error("Antwort " + r.status); await new Promise(ok => setTimeout(ok, 800 + Math.random() * 1200));
        }
      };
      const laeuft = `${medien(warteschlange)} ${warteschlange.length === 1 ? "wird" : "werden"} hochgeladen`; familieMelden(laeuft + " …");
      for (let i = 1; i <= (q.m?.[0] || 0); i++) {                                          // jeder Teil einzeln: nach einem Abbruch geht es beim nächsten weiter
        const t = await fotoTu("readonly", s => s.get(`${id}.${i}`), "t"); if (!t) continue;
        if (verworfen.has(id)) break; familieMelden(`${laeuft}: ${Math.round((i - 1) / q.m[0] * 100)} %`); await hoch(t.id, t.roh); await fotoTu("readwrite", s => s.delete(t.id), "t");
      }
      if (!verworfen.has(id)) await hoch(id, q.roh);
      if (verworfen.has(id)) { await fotoLoeschen(id, q.m?.[0]); await schlangeLesen(); continue; }
      oben.push(q);
      setzGeteilt(id, [0, Date.now(), { v: "f", d: q.d, ...(q.p ? { p: q.p } : {}), ...(q.b ? { b: q.b } : {}), ...(q.m ? { m: q.m } : {}), ...(q.o ? { o: q.o } : {}) }]); await fotoTu("readwrite", s => s.delete(id)); await schlangeLesen(); familieZeigen();
    }
    familieMelden(oben.length ? `✓ ${medien(oben)} ${oben.length === 1 ? "ist" : "sind"} hochgeladen. Die Familie sieht das in wenigen Minuten.` : "", !!oben.length);
  } catch (f) { familieMelden(/^Antwort/.test(f.message) ? "Das Hochladen klappt gerade nicht. Alles bleibt gespeichert." : "Gerade kein Netz. Hochgeladen wird später von selbst."); familieZeigen(); }
  sendetFotos = false;
}
async function fotoAdresse(id) {
  if (bilder.has(id)) return bilder.get(id);
  const q = warteschlange.some(x => x.id === id) && await fotoTu("readonly", s => s.get(id)).catch(() => null); let roh = q?.roh;     // noch nicht hochgeladen: vom Gerät
  if (!roh) {
    const u = `${I.familie.roh}fotos/${id}.bin`, lager = await caches.open("familienfotos").catch(() => null); let r = await lager?.match(u);
    if (!r) { r = await fetch(u); if (!r.ok) throw new Error("Foto fehlt"); await lager?.put(u, r.clone()).catch(() => { }); }
    roh = new Uint8Array(await r.arrayBuffer());
  }
  const a = URL.createObjectURL(new Blob([await geoeffnet(roh)], { type: "image/jpeg" }));
  bilder.set(id, a); return a;
}
async function videoAdresse(id, teile, melde) {
  if (filme.has(id)) return filme.get(id); const l = [];
  for (let i = 1; i <= teile; i++) { melde?.(Math.round((i - 1) / teile * 100)); const r = await fetch(`${I.familie.roh}fotos/${id}.${i}.bin`); if (!r.ok) throw new Error("Teil fehlt"); l.push(await geoeffnet(new Uint8Array(await r.arrayBuffer()))); }
  const a = URL.createObjectURL(new Blob(l, { type: "video/mp4" })); filme.set(id, a); return a;
}
async function fotoLoeschen(id, teile = 0) {
  caches.open("familienfotos").then(l => l.delete(`${I.familie.roh}fotos/${id}.bin`)).catch(() => { });
  for (const n of [id, ...Array.from({ length: teile }, (_, i) => `${id}.${i + 1}`)]) {
    try { const r = await familieRuf(`fotos/${n}.bin`, {}, ".object"); if (r.ok) await familieRuf(`fotos/${n}.bin`, { method: "DELETE", body: JSON.stringify({ message: "Foto weg", sha: (await r.json()).sha }) }); } catch { /* in der Familien-App ist es trotzdem weg */ }
  }
}

/* Fassung für die Familien-App: nur nach einem gelungenen Abgleich senden, sonst könnte ein alter Stand einen neuen überschreiben */
const familienStand = () => ({ eintraege: familienListe("e").map(({ id, d, z, t }) => ({ i: id, d, z: z || "", t })), aus: familienListe("p").filter(a => a.an).map(a => a.p), fotos: familienListe("f").map(({ id, d, p, b, m }) => ({ i: id, d, ...(p ? { p } : {}), ...(b ? { b } : {}), ...(m ? { m } : {}) })) });
let sendetStand = false, familieGeprueft = false;
async function familieSenden() {
  if (!I.familie || sendetStand || abgleichStand !== "ok") return;
  const bild = familienStand(), s = JSON.stringify(bild); if (familieGeprueft && speicher.lies("familie") === s) return;
  sendetStand = true;
  try {
    for (let v = 0; v < 4; v++) {
      const r = await familieRuf("tagebuch.json"); let sha, fern = "";
      if (r.ok) { const j = await r.json(); sha = j.sha; fern = await oeffnen(await ablageSchluessel(I.familie), JSON.parse(atob(j.content.replace(/\s/g, "")))).then(JSON.stringify).catch(() => ""); }
      else if (r.status !== 404) break;
      if (fern === s || (!sha && !bild.eintraege.length && !bild.aus.length && !bild.fotos.length)) { speicher.setz("familie", s); familieGeprueft = true; break; }
      const w = await familieRuf("tagebuch.json", { method: "PUT", body: JSON.stringify({ message: "Stand", content: await einpacken(I.familie, bild), ...(sha ? { sha } : {}) }) });
      if (w.ok) { speicher.setz("familie", s); familieGeprueft = true; break; }
      if (w.status !== 409 && w.status !== 422) break;
      await new Promise(ok => setTimeout(ok, 500 + Math.random() * 1000));
    }
  } catch { /* beim nächsten Abgleich wieder */ }
  sendetStand = false;
}

/* ---------- Finanzen ----------
   Beträge in Cent. z = womit bezahlt: 0 oder 1 = Person, 2 = gemeinsames Bargeld. f = für wen: "b" beide, "0"/"1" nur diese Person.
   k = "bar": Bargeld abgehoben, "r": Geld zurückgezahlt. x = schon ausgeglichen, zählt nur zu den Gesamtausgaben.
   Buchungen aus der Zahlungsliste heißen z1, z2 …; wer sie ändert oder löscht, legt einen eigenen Eintrag gleichen Namens darüber. */
const geld = c => (c / 100).toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: "always" }) + "\u00a0€";
function geldZahl(s) {                                                             // 1.234,56 und 1,234.56 und 25,000 (Beleg aus Thailand); alles Unklare ist ungültig
  s = String(s ?? "").replace(/thb|baht|฿|eur|euro|€/gi, "").replace(/[\s\u00a0\u202f']/g, "").replace(/[.,][-–]*$/, "");
  const m = /^(\d{1,3}(?:\.\d{3})+|\d+)(?:,(\d{1,2}))?$/.exec(s) || /^(\d{1,3}(?:,\d{3})+|\d+)(?:\.(\d{1,2}))?$/.exec(s), v = m ? +(m[1].replace(/\D/g, "") + "." + (m[2] || 0)) : NaN;
  return v > 0 && v < 1e7 && !/^0\d{2,}$/.test(m[1].replace(/\D/g, "")) ? v : NaN;
}
const ausListe = id => /^z\d+$/.test(id), geldGueltig = e => !!e?.g && !e.w && Number.isFinite(e.c) && e.c > 0 && [0, 1, 2].includes(e.z);
function geldNorm(e) {                                                              // ältere Einträge kannten nur b, a, r und s
  const [f, k, x] = { a: [String(1 - e.z)], s: ["b", "", 1], r: [String(1 - e.z), "r"] }[e.f] || [["b", "0", "1"].includes(e.f) ? e.f : "b", e.k, e.x];
  return { ...e, f, k: k || "", x: !!x, t: String(e.t || "Ohne Namen").slice(0, 80) };
}
function alleAusgaben() {
  const st = geteilt(), fest = [...I.finanzen.posten, ...I.finanzen.erledigt.map(p => ({ ...p, x: 1 }))].map(p => ({ ...p, id: "z" + p.n }));
  return [...fest.flatMap(p => { const e = st[p.id]?.[2]; return !e?.g ? [p] : e.w ? [] : geldGueltig(e) ? [{ ...e, id: p.id }] : [p]; }),
    ...Object.entries(st).filter(([id, e]) => !ausListe(id) && geldGueltig(e[2])).map(([id, e]) => ({ ...e[2], id }))].map(geldNorm);
}
const geloeschteListe = () => Object.entries(geteilt()).filter(([id, e]) => ausListe(id) && e[2]?.g && e[2].w).map(([id]) => id);
function bilanz(l) {
  const bezahlt = [0, 0], teil = [0, 0]; let doppelt = 0, fertig = 0, bar = 0;                      // doppelter Saldo, damit halbe Cent nicht verloren gehen
  for (const e of l) {
    if (e.k !== "r") [0, 1].forEach(i => { teil[i] += e.z === 2 ? (e.f === "b" ? 0 : +e.f === i ? e.c : -e.c) : e.f === "b" ? e.c : +e.f === i ? 2 * e.c : 0; });   // was auf jeden entfällt, ebenfalls doppelt
    if (e.z === 2) { bar += e.c; if (e.f !== "b") doppelt += e.f === "0" ? -e.c : e.c; continue; }   // das Bargeld gehört beiden: die andere Hälfte wird gutgeschrieben
    const s = e.z ? -1 : 1;
    if (e.k === "r") { doppelt += 2 * s * e.c; continue; }
    if (e.x || +e.f === e.z) { fertig += e.c; continue; }
    bezahlt[e.z] += e.c; doppelt += s * e.c * (e.f === "b" ? 1 : 2);
  }
  return { bezahlt, fertig, bar, teil: teil.map(x => Math.round(x / 2)), gleich: Math.abs(teil[0] - teil[1]) <= 2, gesamt: bezahlt[0] + bezahlt[1] + fertig, offen: Math.abs(doppelt) <= 2 ? 0 : Math.round(Math.abs(doppelt) / 2), schuldner: doppelt > 0 ? 1 : 0 };   // ein Rundungscent zählt als quitt
}
const schuldSatz = B => { const P = I.finanzen.personen; return B.offen ? `${P[B.schuldner]} schuldet ${P[1 - B.schuldner]}` : "Ihr seid quitt"; };
const schuldInnen = () => { const B = bilanz(alleAusgaben()); return `<span>${h(schuldSatz(B))}</span>${B.offen ? `<strong class="tab">${geld(B.offen)}</strong>` : ""}`; };
/* Bezahlt minus eigener Anteil, je Person eine Spalte. Der Anteil wird so gerundet, dass jede Spalte auf den Cent aufgeht. */
function abrechnung(l, B) {
  const s = B.schuldner, r = [0, 1].map(i => l.reduce((x, e) => e.k !== "r" ? x : e.z === i ? x + e.c : x - e.c, 0)), anteil = [0, 0];   // r: gegeben minus bekommen
  anteil[s] = B.offen + B.bezahlt[s] + r[s]; anteil[1 - s] = B.bezahlt[0] + B.bezahlt[1] - anteil[s];
  return { r, anteil };
}
const NEUESTE = 5;
function geldInnen() {
  const P = I.finanzen.personen, l = alleAusgaben(), B = bilanz(l), A = abrechnung(l, B), datumKurz = d => /^\d{4}-\d\d-\d\d$/.test(d || "") ? `${d.slice(8)}.${d.slice(5, 7)}.` : "";
  const neuZuerst = (a, b) => (b.d || "0") < (a.d || "0") ? -1 : (b.d || "0") > (a.d || "0") ? 1 : b.id < a.id ? -1 : b.id > a.id ? 1 : 0;
  const zeile = e => `<li><span class="mitte"><b>${h(e.t)}</b><small>${[e.k === "r" ? `${h(P[e.z])} an ${h(P[1 - e.z])}` : e.z === 2 ? "aus unserem Bargeld" : h(P[e.z]), datumKurz(e.d), h(e.o), e.k !== "r" && e.f !== "b" ? `nur für ${h(P[+e.f])}` : "", e.x ? "schon erledigt" : "", h(e.s)].filter(Boolean).join(" · ")}</small></span><span class="rechts"><span class="preis tab">${geld(e.c)}</span><button type="button" class="link" data-geld="${h(e.id)}" aria-label="${h(e.t)} ändern oder löschen">ändern</button></span></li>`;
  const liste = m => `<ul class="posten">${m.map(zeile).join("")}</ul>`, spalten = (name, f, klasse = "") => `<tr${klasse}><th scope="row">${name}</th>${[0, 1].map(i => `<td class="tab">${f(i)}</td>`).join("")}</tr>`;
  const weg = geloeschteListe().length, alle = l.sort(neuZuerst), alt = alle.slice(NEUESTE), selbst = l.some(e => e.z !== 2 && !e.x && +e.f === e.z);
  return `<h2>Abrechnung</h2><div class="karte"><table class="abrechnung"><thead><tr><td></td>${P.map(n => `<th scope="col">${h(n)}</th>`).join("")}</tr></thead><tbody>
    ${spalten("Bezahlt", i => geld(B.bezahlt[i]))}${spalten("Eigener Anteil", i => geld(A.anteil[i]))}
    ${A.r[0] ? spalten("Ausgleich", i => `<small>${A.r[i] > 0 ? "gegeben" : "bekommen"}</small>${geld(Math.abs(A.r[i]))}`) : ""}
    ${spalten("Offen", i => B.offen ? `<small>${i === B.schuldner ? "zahlt noch" : "bekommt noch"}</small>${geld(B.offen)}` : "nichts", ' class="ergebnis"')}</tbody></table>
    <p class="leise klein">Zusammen habt ihr bisher ${geld(B.gesamt)} ausgegeben, ${B.gleich ? `etwa ${geld(Math.round(B.gesamt / 2))} pro Person` : `davon ${geld(B.teil[0])} für ${h(P[0])} und ${geld(B.teil[1])} für ${h(P[1])}`}.${B.fertig ? ` ${geld(B.fertig)} davon sind schon erledigt${selbst ? " oder waren nur für einen selbst" : ""} und werden nicht verrechnet.` : ""}</p></div>
    <h2>Alle Einträge</h2><div class="karte">${alle.length ? liste(alle.slice(0, NEUESTE)) : "<p>Noch nichts eingetragen.</p>"}</div>
    ${alt.length ? `<details class="planb" data-name="alt"><summary>Ältere Einträge (${alt.length})</summary><div class="innen">${liste(alt)}</div></details>` : ""}${weg ? `<p class="zurueckholen"><button type="button" class="link" data-buch-zurueck>${weg === 1 ? "Eine gelöschte Buchung" : `${weg} gelöschte Buchungen`} wiederherstellen</button></p>` : ""}`;
}
/* Eintragen und Ändern: ein Formular, das nur fragt, was für die gewählte Art nötig ist */
let buch = null, buchMeldung = "";
const buchNeu = () => { const v = speicher.lies("ausgabe") || {}; return { id: "", art: "aus", t: "", b: "", w: v.w === "EUR" ? "EUR" : "THB", z: v.z === 1 ? 1 : 0, f: "b", x: false, d: "", o: "" }; };
const zahlText2 = v => v.toLocaleString("de-DE", { maximumFractionDigits: 2, useGrouping: "always" });
function buchAus(e) { const b = zahlText2(e.m || e.c / 100), w = e.m && e.u === "THB" ? "THB" : "EUR"; return { alt: { b, w, c: e.c }, id: e.id, art: e.k || "aus", t: e.t, b, w, z: e.z, f: e.f, x: e.x, d: e.d || "", o: e.m ? "" : e.o || "" }; }
function buchEintrag() {
  const b = buch, v = geldZahl(b.b), art = b.art, z = +b.z, f = art === "r" ? String(1 - z) : art === "bar" ? "b" : b.f;
  return { t: art === "bar" ? "Bargeld abgehoben" : art === "r" ? "Ausgleich" : b.t.trim(), v, c: isNaN(v) ? 0 : b.alt && b.alt.b === b.b && b.alt.w === b.w ? b.alt.c : Math.round((b.w === "THB" ? v / I.meta.kurs : v) * 100 + 1e-7), z, f, k: art === "aus" ? "" : art, x: b.x && buchMitX() };
}
const buchMitX = () => buch.art !== "r" && +buch.z !== 2 && !(buch.art === "aus" && buch.f === String(buch.z));
function buchFolge() {
  const P = I.finanzen.personen, e = buchEintrag(), a = P[e.z], n = P[1 - e.z], halb = e.c ? `: ${geld(Math.round(e.c / 2))}` : "", ganz = e.c ? `: ${geld(e.c)}` : "";
  const satz = e.x ? "Zählt zu euren Ausgaben, wird aber nicht mehr verrechnet."
    : e.k === "r" ? `${a} begleicht Schulden bei ${n}${ganz}.`
    : e.z === 2 ? (e.f === "b" ? "Nichts zu verrechnen, das Bargeld gehört euch schon je zur Hälfte. Eintragen müsst ihr das nur, wenn ihr es in der Übersicht sehen wollt." : `${P[+e.f]} zahlt das allein. ${P[1 - e.f]} gehörte die Hälfte des Geldes und bekommt sie gutgeschrieben${halb}.` + (alleAusgaben().some(q => q.k === "bar" && q.id !== buch.id) ? "" : " Tragt dazu auch die Abhebung ein, sonst fehlt sie in der Rechnung."))
    : e.k === "bar" ? `${n} übernimmt die Hälfte${halb}. Was ihr davon gemeinsam bezahlt, müsst ihr nicht mehr eintragen.`
    : e.f === "b" ? `${n} übernimmt die Hälfte${halb}.` : e.f === String(e.z) ? `${a} hat das für sich selbst bezahlt. An den Schulden ändert sich nichts.` : `${n} übernimmt alles${ganz}.`;
  if (!e.c) return h(satz);
  const B = bilanz([...alleAusgaben().filter(q => q.id !== buch.id), e]);
  return `${h(satz)}<br><b>Danach: ${h(schuldSatz(B))}${B.offen ? ` ${geld(B.offen)}` : ""}.</b>`;
}
function buchInnen() {
  const P = I.finanzen.personen, b = buch, aus = b.art === "aus";
  const wahl = (name, frage, l) => `<div class="feld" role="group" aria-label="${frage}"><span class="frage">${frage}</span><div class="wahl">${l.map(([k, t]) => `<button type="button" data-buch="${name}" data-wert="${k}" aria-pressed="${String(b[name]) === k}">${h(t)}</button>`).join("")}</div></div>`;
  const meldung = buchMeldung; buchMeldung = "";
  return `<h2>${b.id ? "Eintrag ändern" : "Neuer Eintrag"}</h2>${meldung ? `<p class="gespeichert" role="status">${h(meldung)}</p>` : ""}<form class="ausgabe buch karte">
    ${wahl("art", "Was tragt ihr ein?", [["aus", "Ausgabe"], ["bar", "Abhebung"], ["r", "Ausgleich"]])}
    <p class="leise klein buch-hilfe">${{ aus: "Einer von euch hat etwas gekauft, gebucht oder bezahlt.", bar: "Bargeld vom Automaten, das ihr zusammen ausgebt.", r: "Einer gibt dem anderen Geld, um Schulden zu begleichen, bar, per PayPal oder Überweisung." + (b.vor ? " Der offene Betrag ist schon eingetragen." : "") }[b.art]}</p>
    ${aus ? `<label>Wofür?<input name="t" type="text" maxlength="80" autocomplete="off" placeholder="z. B. Abendessen" value="${h(b.t)}"></label>` : ""}
    <div class="betrag"><label>Betrag<input name="b" type="text" inputmode="decimal" autocomplete="off" placeholder="0,00" value="${h(b.b)}"></label><div class="wahl" role="group" aria-label="Währung">${[["THB", "Baht"], ["EUR", "Euro"]].map(([k, t]) => `<button type="button" data-buch="w" data-wert="${k}" aria-pressed="${b.w === k}">${t}</button>`).join("")}</div></div>
    ${wahl("z", aus ? "Wessen Geld?" : b.art === "bar" ? "Von wessen Konto?" : "Wer gibt das Geld?", [["0", P[0]], ["1", P[1]], ...(aus ? [["2", "Unser Bargeld"]] : [])])}
    ${aus ? wahl("f", "Für wen?", [["b", "Uns beide"], ["0", "Nur " + P[0]], ["1", "Nur " + P[1]]]) : ""}
    ${buchMitX() ? `<ul class="haken merken"><li><label><input type="checkbox" id="buch-x"${b.x ? " checked" : ""}><span>Schon erledigt, z. B. per PayPal erstattet</span></label></li></ul>` : ""}
    <p class="folge" id="buch-folge" role="status">${buchFolge()}</p><p class="fehler" role="alert"></p>
    <button class="knopf">Speichern</button>${b.id ? '<div class="paar"><button type="button" class="link" data-buch="loeschen">Eintrag löschen</button><button type="button" class="link" data-buch="abbrechen">Abbrechen</button></div>' : ""}</form>`;
}
function buchZeigen(hin) { const B = $("#buch"); if (!B) return; B.innerHTML = buchInnen(); if (hin) B.scrollIntoView({ block: "start" }); }
function buchFertig(text = "") { buch = buchNeu(); buchMeldung = text; document.activeElement?.blur(); buchZeigen(); hakenZeigen(); scrollTo(0, 0); }
function buchKlick(b) {
  const { buch: name, wert } = b.dataset;
  if (name === "abbrechen") return buchFertig();
  if (name === "loeschen") { if (confirm(`„${buch.t}“ ${I.abgleich ? "für euch beide " : ""}löschen?`)) { setzGeteilt(buch.id, [0, Date.now(), ausListe(buch.id) ? { g: 1, w: 1 } : { w: 1 }]); buchFertig(`Gelöscht: ${buch.t || "Eintrag"}.`); } return; }
  buch[name] = name === "z" ? +wert : wert; if (buch.art !== "aus" && buch.z === 2) buch.z = 0;
  if (name === "art") {                                                             // Ausgleich: offenen Betrag vorschlagen, beim Wechsel wieder entfernen
    const B = bilanz(alleAusgaben().filter(q => q.id !== buch.id)), vorschlag = zahlText2(B.offen / 100);
    if (wert === "r" && !buch.b && B.offen) Object.assign(buch, { vor: { w: buch.w, z: buch.z, b: vorschlag }, b: vorschlag, w: "EUR", z: B.schuldner });
    else if (wert !== "r" && buch.vor) Object.assign(buch, buch.b === buch.vor.b || !buch.b ? { ...buch.vor, b: "" } : {}, { vor: null });
  }
  buchZeigen(); [...document.querySelectorAll(`[data-buch="${name}"]`)].find(q => q.dataset.wert === wert)?.focus({ preventScroll: true });
}
function buchSpeichern(form) {
  const e = buchEintrag(), fehler = form.querySelector(".fehler");
  fehler.textContent = !e.t ? "Bitte kurz eintragen, wofür." : isNaN(e.v) ? "Bitte nur einen Betrag eintragen, zum Beispiel 350 oder 12,50." : e.c < 1 ? "Der Betrag ist kleiner als ein Cent." : ""; if (fehler.textContent) return;
  if (e.k !== "r") speicher.setz("ausgabe", { w: buch.w, z: e.z });
  setzGeteilt(buch.id || "g" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), [0, Date.now(), { g: 1, t: e.t.slice(0, 80), c: e.c, z: e.z, f: e.f, ...(e.k ? { k: e.k } : {}), ...(e.x ? { x: 1 } : {}), d: buch.d || datum(jetzt()), o: buch.w === "THB" ? zahlText2(e.v) + " THB" : buch.o, m: e.v, u: buch.w }]);
  buchFertig(`Gespeichert: ${e.t.slice(0, 80)}, ${geld(e.c)}.`);
}
function seiteFinanzen() {
  buch ||= buchNeu(); const P = I.finanzen.personen, bald = alleAusgaben().filter(e => /abgebucht/.test(e.s));
  return `${kopf("Finanzen", "", `<p class="schuld" id="schuld">${schuldInnen()}</p>`, ["Mehr", "#/mehr"])}<main class="breite"><div id="buch">${buchInnen()}</div><div id="kasse">${geldInnen()}</div>
  ${I.abgleich ? `<p class="leise abgleich" id="abgleich" role="status">${ABGLEICH[abgleichStand]}</p>` : ""}
  <details class="planb" style="margin-top:22px" data-name="regeln"><summary>So wird gerechnet</summary><div class="innen"><ul class="hinweise"><li><b>Offen</b> ist, was jeder bezahlt hat, minus seinen eigenen Anteil. Gemeinsame Ausgaben teilt ihr je zur Hälfte.</li><li><b>Unser Bargeld:</b> Die Abhebung wird einmal geteilt, danach gehört euch jeder Schein zur Hälfte. Gemeinsames Essen davon müsst ihr nicht eintragen. Kauft einer davon etwas nur für sich, tragt es mit „Unser Bargeld“ und „Nur ${h(P[0])}“ oder „Nur ${h(P[1])}“ ein.</li><li><b>Ausgleich</b> tragt ihr ein, wenn einer dem anderen Schulden zurückzahlt. Das ist keine neue Ausgabe.</li><li><b>Schon erledigt</b> heißt: Diese eine Ausgabe ist zwischen euch geklärt, zum Beispiel gleich per PayPal erstattet. Sie zählt zu euren Ausgaben, wird aber nicht mehr verrechnet.</li><li>Baht rechnet die App mit ${String(I.meta.kurs).replace(".", ",")} THB je Euro um. Kennt ihr den Betrag vom Konto, tragt lieber den in Euro ein.</li>${bald.length ? `<li>Schon eingerechnet, obwohl noch nicht abgebucht: ${bald.map(e => `${h(e.t)}, ${geld(e.c)}`).join("; ")}.</li>` : ""}<li>Die Buchungen bis ${h(I.finanzen.stand)} stammen aus eurer Zahlungsliste. Auch sie lassen sich ändern oder löschen.</li></ul></div></details></main>`;
}

/* ---------- Mehr ----------
   Kacheln mit aktueller Angabe. Reihenfolge für den Daumen: Auf dem iPhone ist unten am besten zu erreichen, darum steht das Geld (Ausgaben, Umrechner) direkt über der Leiste, nach oben wird es seltener.
   Ganz oben der Notfall, weil man ihn dort zuerst sieht. Was man unterwegs kaum noch braucht, kommt nach dem Umrechner */
const WEGSYM = { notfall: '<path d="M12 21s-7.500-3.800-7.500-9.800V5.800L12 3l7.500 2.800v5.400c0 6-7.500 9.800-7.500 9.800z"/><path d="M12 8.300v6M9 11.300h6"/>', praktisch: '<circle cx="12" cy="12" r="8.800"/><path d="M15.700 8.300l-2.200 5.200-5.200 2.200 2.200-5.200z"/>', gaeste: '<path d="M8 4h8v5.500a4 4 0 0 1-8 0zM8 5.500H4.500c0 3 1.400 4.800 3.800 5.200M16 5.500h3.500c0 3-1.400 4.800-3.800 5.200M12 13.500V17M8.500 20.300h7M10 17h4v3.300h-4z"/>',
  fotos: '<rect x="3.500" y="5" width="17" height="14" rx="2.800"/><circle cx="8.800" cy="9.800" r="1.500"/><path d="M4 17.300l4.800-4.300 3.400 2.600 3.600-3.300 4.700 4.200"/>', finanzen: '<path d="M4 7v10a2 2 0 0 0 2 2h12.500a1.500 1.500 0 0 0 1.500-1.500v-8A1.500 1.500 0 0 0 18.500 8H5.300A1.300 1.300 0 0 1 4 6.700 1.700 1.700 0 0 1 5.700 5H17"/><path d="M16.300 13.500h.01" stroke-width="2.600"/>' };
const wegSym = k => `<svg class="zeig" viewBox="0 0 24 24" aria-hidden="true">${WEGSYM[k] || SYM[k]}</svg>`;
const tagWort = (d, n = jetzt()) => d === datum(n) ? "heute" : d === datum(n + TAGMS) ? "morgen" : kurzDatum(d);
/* Alle Daten in einer Zeitangabe wie „Di 05.01. 15:00 bis Sa 09.01.“, mit Uhrzeit, falls sie direkt dabeisteht */
const datenAus = z => [...z.matchAll(/(\d\d)\.(\d\d)\.(?: (?:ab )?(\d\d:\d\d))?/g)].map(m => ({ d: `${I.tage[0].d.slice(0, 4)}-${m[2]}-${m[1]}`, u: m[3] || "" }));
function naechsteBuchung(n = jetzt()) {                                                 // was als Nächstes beginnt. Ohne Uhrzeit gilt es den ganzen Tag
  const l = I.buchungen.filter(b => b.art !== "Parken").map(b => ({ b, ...datenAus(b.zeit)[0] })).filter(x => x.d).map(x => ({ ...x, ms: zeitMs(`${x.d} ${x.u || "23:59"}`) })).filter(x => x.ms >= n).sort((x, y) => x.ms - y.ms)[0];
  return l ? `${{ Event: "Konzert", Tauchen: "Tauchkurs" }[l.b.art] || l.b.art}, ${tagWort(l.d, n)}${l.u ? " " + l.u : ""}` : "Flüge, Hotels, Roller";
}
function tauchStand(n = jetzt()) { const l = datenAus(I.buchungen.find(b => b.art === "Tauchen")?.zeit || "").map(x => x.d), heute = datum(n); return !l.length || heute > l.at(-1) ? "Plätze und Regeln" : heute < l[0] ? `Kurs ab ${kurzDatum(l[0])}` : "Heute ist Kurstag"; }
function mehrNetz() {
  const kachel = (ziel, titel, text, dazu = "") => `<a href="#/${ziel}"${ziel === "notfall" ? ' class="not"' : ""}>${wegSym(ziel)}${dazu}<span><b>${titel}</b><small>${h(text)}</small></span></a>`, fans = I.gaeste ? ohneFehler(gaesteStand, []).filter(x => x.platz) : [], vorn = fans.filter(x => x.platz === 1).map(x => x.n), bilder_ = I.familie ? familienListe("f") : [], B = bilanz(alleAusgaben());
  return `<div class="wegnetz">${kachel("notfall", "Notfall", "Nummern, Hotels")}${kachel("praktisch", "Praktisch", "Geld, Netz, Regeln")}${kachel("tauchen", "Tauchen", ohneFehler(tauchStand))}${kachel("buchungen", "Buchungen", ohneFehler(naechsteBuchung))}
    ${I.gaeste ? kachel("gaeste", "Fankurve", vorn.length ? `Vorn: ${vorn.length > 2 ? `${vorn[0]} und ${vorn.length - 1} weitere` : vorn.join(" und ")}` : "Wer mitliest", fans.length ? `<span class="koepfe" aria-hidden="true">${fans.slice(0, 3).map(x => tierBild(x.a)).join("")}</span>` : "") : ""}${I.familie ? kachel("fotos", "Unsere Fotos", bilder_.length ? `${bilder_.length} ${bilder_.length === 1 ? "Bild" : "Bilder"}` : "Noch keine", bilder_.length ? `<span class="vorschau" aria-hidden="true"><img data-foto="${h(bilder_.at(-1).id)}" alt=""></span>` : "") : ""}</div>
    <a class="geldzeile" href="#/finanzen">${wegSym("finanzen")}<span><b>Finanzen</b><small>${h(schuldSatz(B))}</small></span>${B.offen ? `<strong class="tab">${geld(B.offen)}</strong>` : ""}</a>`;
}
function mehrZeigen() { const K = $("#mehr-netz"); if (!K) return; const neu = ohneFehler(mehrNetz); if (K.bild !== neu) { K.bild = neu; K.innerHTML = neu; } bilderLaden(K); }
const heimUhr = () => new URLSearchParams(location.search).has("zeit") ? uhr(jetzt() - 6 * STD) : new Date().toLocaleTimeString("de-DE", { timeZone: I.meta.zone_vor, hour: "2-digit", minute: "2-digit" });
setInterval(() => { const z = $("#heimzeit"); if (z && !document.hidden) z.textContent = heimUhr(); }, 5000);
function seiteMehr() {
  const m = document.documentElement.dataset.modus || "auto";
  return `<header class="kopf"><div class="breite"><h1>Mehr</h1></div><span class="ecke"><small>Zu Hause</small><span id="heimzeit">${heimUhr()}</span></span></header><main class="breite mehr"><div id="mehr-netz"></div><div class="umrechner"><div class="umkopf">${TAUSCH}<b>Umrechner</b><small>1 € = ${String(I.meta.kurs).replace(".", ",")} Baht</small></div>${rechner()}</div>
    <h2>Seltener gebraucht</h2><ul class="liste"><li><a href="#/heute/vorher"><span class="mitte"><b>Vorher</b><span class="leise">Offene To-dos und Packliste</span></span></a></li></ul>
    <details class="planb"><summary>Wo finde ich was?</summary><div class="innen"><dl><dt>Heute</dt><dd>Der Plan für einen Tag, mit Gezeiten und Plan B. Ganz links steht „Vorher“ mit To-dos und Packliste.</dd><dt>Überblick</dt><dd>Die ganze Reise auf einen Blick: Karte, Orte, Hotels, Tage.</dd><dt>Tipps</dt><dd>Was sich an einem Ort lohnt, wenn ihr Ideen sucht.</dd><dt>Fahrten</dt><dd>Wie ihr zum nächsten Ort kommt und wo ihr Tickets kauft.</dd><dt>Mehr</dt><dd>Umrechner, Finanzen, Fotos, Buchungen und alles zum Nachschlagen.</dd></dl></div></details>
    <h2>Darstellung</h2><div class="wahl" role="group" aria-label="Darstellung">${[["auto", "Wie das Gerät"], ["hell", "Hell"], ["dunkel", "Dunkel"]].map(([k, t]) => `<button type="button" data-modus="${k}" aria-pressed="${k === m}">${t}</button>`).join("")}</div>
    <h2>Über diese Seite</h2><p class="leise">Stand ${h(I.meta.stand)}. Funktioniert auch ohne Netz, sobald sie einmal geöffnet war. Gezeiten haben eine Unsicherheit von 20 bis 30 Minuten.</p>${window.VORSCHAU ? "" : '<p><button type="button" class="link" id="sperren">Auf diesem Gerät sperren</button></p>'}</main>`;
}

/* ---------- Wer die App der Familie öffnet ----------
   Je Gerät ein Eintrag [1, letzter Besuch, {n: Vorname, g: Gerät, d: Besuchstage, s: Adresse für Mitteilungen, v: Fassung der App, a: Tier}], geschrieben von der Familien-App.
   Derselbe Vorname auf mehreren Geräten ist eine Person. */
let gaesteFehler = false;
const gastZeit = ms => {                                                              // „vor 12 Minuten“, sonst Tag und Uhrzeit nach der Uhr zu Hause
  const z = { timeZone: I.meta.zone_vor }, f = x => new Date(x).toLocaleDateString("de-DE", { ...z, weekday: "short", day: "numeric", month: "numeric" }), m = Math.round((Date.now() - ms) / 60000), u = new Date(ms).toLocaleTimeString("de-DE", { ...z, hour: "2-digit", minute: "2-digit" });
  return m < 3 ? "gerade eben" : m < 60 ? `vor ${m} Minuten` : `${f(ms) === f(Date.now()) ? "heute" : f(ms) === f(Date.now() - 864e5) ? "gestern" : f(ms)} um ${u} Uhr`;
};
const gaesteStand = () => fieberListe(speicher.lies("gaeste"), I.familie ? familienListe("f").map(f => f.id) : []);
function gaesteInnen() {
  const da = speicher.lies("gaeste"), alle = gaesteStand(), l = alle.filter(x => !x.reist), n = I.tage.filter(t => t.d <= heimDatum()).length, neu = I.fassung?.slice(-14);
  const seine = x => Object.values(da || {}).filter(e => e?.[2]?.n?.trim().toLowerCase() === x.k);
  const alt = x => { const j = {}; seine(x).forEach(e => { if (!(j[e[2].g]?.[1] > e[1])) j[e[2].g] = e; }); return neu ? Object.keys(j).filter(g => !(j[g][2].v >= neu)).sort() : []; };     // Einträge früherer Anmeldungen zählen nicht: je Geräteart gilt der jüngste
  const zeile = x => { const A = alt(x); const a = abzeichenVon(x.f); return `<li class="fan"><div class="figur">${tierBild(x.a) || '<span class="tier leer">?</span>'}${x.platz ? `<b class="platz${x.platz <= 3 ? " p" + x.platz : ""}">${x.platz}</b>` : ""}</div><div><h3>${h(x.n)}${a ? ` <span class="orden">${a[1]} ${h(a[2])}</span>` : ""}</h3>${n ? `<div class="minibalken"><i style="width:${(x.f / I.tage.length * 100).toFixed(1)}%"></i></div><p class="leise klein">${x.d.length} von ${n} ${n === 1 ? "Tag" : "Tagen"} da${x.ring ? " plus Rettungsring" : ""}, ${x.h.size} Daumen, ${x.p} Punkte</p>` : ""}<p class="leise klein">Zuletzt online: <b>${h(gastZeit(x.z))}</b>, ${h([...x.geraete].sort().join(" und "))}${x.push ? ", Mitteilungen an" : ""}</p>${neu ? `<p class="leise klein">${A.length ? `Neueste Fassung kommt beim nächsten Öffnen: ${h(A.join(" und "))}` : "Neueste Fassung ✓"}</p>` : ""}</div></li>`; };
  const vorn = l.filter(x => x.platz), erste = vorn.filter(x => x.platz === 1), namen = erste.map(x => x.n);
  const buehne = vorn.length ? `${treppchen(vorn.slice(0, 3), -1, "Treppchen der Daheimgebliebenen")}<p class="mitte-text"><b>${namen.length === 1 ? `Die Krone trägt ${h(namen[0])}` : namen.length < 4 ? `Die Krone teilen sich ${h(namen.slice(0, -1).join(", "))} und ${h(namen.at(-1))}` : `Die Krone teilen sich ${namen.length} Leute`}</b><span class="leise">${erste[0].p} Punkte. Ihr beide seid außer Konkurrenz.</span></p><div style="height:22px"></div>` : "";
  return `${buehne}${l.length ? `<ul class="fans">${l.map(zeile).join("")}</ul>` : `<p>${da ? "Bisher hat noch niemand die App geöffnet." : gaesteFehler ? "" : "Einen Moment …"}</p>`}${gaesteFehler ? '<p class="leise klein">Gerade keine Verbindung. Neuere Besuche fehlen hier vielleicht.</p>' : ""}`;
}
function gaesteZeigen() {
  const G = $("#gaeste"); if (!G) return; const V = document.createElement("template"); V.innerHTML = ohneFehler(gaesteInnen); const alt = G.querySelector(".buehne"), neu = V.content.querySelector(".buehne"), bild = neu?.outerHTML || "";
  if (alt && neu && G.bild === bild) { while (alt.nextSibling) alt.nextSibling.remove(); neu.remove(); G.append(V.content); } else G.replaceChildren(V.content); G.bild = bild;
}
setInterval(() => { if (I?.gaeste && !document.hidden && $("#gaeste, #mehr-netz")) gaesteHolen(); }, 60000);
async function gaesteHolen() {
  const A = I.gaeste; if (!A) return;
  try {
    const r = await fetch(A.ort, { headers: { Accept: "application/vnd.github+json", Authorization: "Bearer " + A.marke }, cache: "no-store" });
    if (!r.ok && r.status !== 404) throw new Error("Antwort " + r.status);
    speicher.setz("gaeste", r.ok ? await auspacken(A, (await r.json()).content) : {}); gaesteFehler = false;
  } catch { gaesteFehler = true; }
  gaesteZeigen(); mehrZeigen(); familieZeigen();
}
let gaesteZuletzt = 0;                                                              // neue Daumen nachsehen, höchstens einmal je Minute
function daumenHolen() { if (!I?.gaeste || document.hidden || !$("#familie") || Date.now() - gaesteZuletzt < 60000) return; gaesteZuletzt = Date.now(); gaesteHolen(); }
function seiteGaeste() {
  gaesteHolen();
  return `${kopf("Fankurve", "Wer zu Hause wie oft mitreist.", "", ["Mehr", "#/mehr"])}<main class="breite"><div style="height:18px"></div><div id="gaeste">${ohneFehler(gaesteInnen)}</div><p class="leise klein" style="margin-top:18px">Punkte: ${TAGPUNKTE} für jeden Reisetag, an dem jemand da war, und 1 für jeden Daumen. Wer gleich viele hat, teilt sich den Platz. Die Familie sieht auf dem Treppchen nur die Tiere, ohne Namen. Diese Seite aktualisiert sich jede Minute.</p><p class="leise klein">„Zuletzt online“ ist auf zehn Minuten genau, Uhrzeiten nach deutscher Zeit.</p><p class="leise klein">Die neueste Fassung kommt von selbst, sobald jemand die App mit Internet öffnet.</p></main>`;
}

/* ---------- Navigation ---------- */
const SYM = {
  heute: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.6M12 18.9v2.6M2.5 12h2.6M18.9 12h2.6M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M18.7 5.3l-1.8 1.8M7.1 16.9l-1.8 1.8"/>',
  route: '<circle cx="6" cy="18.5" r="2.6"/><circle cx="18" cy="5.5" r="2.6"/><path d="M8.6 18.5H15a3.3 3.3 0 0 0 0-6.6H9a3.2 3.2 0 0 1 0-6.4h6.4"/>',
  orte: '<path d="M12 3.200l2.700 5.500 6.100.900-4.400 4.300 1 6.100L12 17.100l-5.400 2.900 1-6.100-4.400-4.300 6.100-.900z"/>',
  fahrten: '<path d="M3 14.500h18l-2.600 5H6.200L3 14.500zM12 14.500V3.500l6 7.500h-6M9 14.500V7l-4 7.500"/>',
  tauchen: '<path d="M3 7.500h15v5a3 3 0 0 1-3 3h-1.600l-2.900-2.900-2.900 2.900H6a3 3 0 0 1-3-3v-5zM21 3.500V16a4 4 0 0 1-4 4h-2"/>',
  buchungen: '<path d="M4 6.500h16v3.700a2 2 0 0 0 0 3.800v3.700H4V14a2 2 0 0 0 0-3.800V6.500zM14 7v10.500" />',
  praktisch: '<path d="M4 19.500V6a2 2 0 0 1 2-2h13v13.500H6a2 2 0 0 0-2 2zm0 0a1.500 1.500 0 0 0 1.500 1.500H19"/>',
  mehr: '<path d="M4 7h16M4 12h16M4 17h16"/>',
};
const NAV = [["heute", "Heute"], ["route", "Überblick"], ["orte", "Tipps"], ["fahrten", "Fahrten"], ["tauchen", "Tauchen", "nur-breit"], ["buchungen", "Buchungen", "nur-breit"], ["praktisch", "Praktisch", "nur-breit"], ["mehr", "Mehr"]];
const SEITEN = { heute: seiteHeute, route: seiteRoute, orte: (a, b) => a ? seiteOrt(a, b) : seiteOrte(), fahrten: seiteFahrten, tauchen: seiteTauchen, praktisch: seitePraktisch, notfall: seiteNotfall, finanzen: seiteFinanzen, buchungen: seiteBuchungen, ticket: seiteTicket, packen: seiteVorher, fotos: () => I.familie ? seiteBilder() : seiteMehr(), gaeste: () => I.gaeste ? seiteGaeste() : seiteMehr(), mehr: seiteMehr };
let gezeichnet = 0, hoch = false;                        // hoch: über das feste Ziel oben links geöffnet, dann nicht zurück zur Unterseite führen
function zeigen(ev) {
  const war = ev && history.state;                       // gesetzt: über Zurück oder Vor hierher gekommen, sonst neu geöffnet
  if (ev && !war) history.replaceState(hoch ? {} : { von: new URL(ev.oldURL).hash || "#/heute" }, "");
  hoch = false; mitUebergang(() => malen(ev, war), ev && new URL(ev.oldURL).hash);
}
function malen(ev, war) {
  if (ev) bearbeitet = offen = "";
  gezeichnet = jetzt(); ohneFehler(ortFaerben);
  const [, s = "heute", arg, arg2] = (location.hash || "#/heute").split("/"), seite = SEITEN[s] ? s : "heute";
  const breit = matchMedia("(min-width:900px)").matches, aktiv = NAV.some(n => n[0] === seite && (breit || !n[2])) ? seite : "mehr";
  document.body.innerHTML = `${SEITEN[seite](arg, arg2)}<nav class="leiste" aria-label="Bereiche"><div>${NAV.map(([id, t, k]) => `<a href="#/${id}"${k ? ` class="${k}"` : ""}${id === aktiv ? ' aria-current="page"' : ""}><svg viewBox="0 0 24 24" aria-hidden="true">${SYM[id]}</svg>${t}</a>`).join("")}</div></nav>`;
  const el = seite === "fahrten" && arg ? document.getElementById(arg) : seite === "tauchen" && arg ? document.getElementById("t-" + arg) : seite === "orte" && arg2 && ev ? document.getElementById("v-" + arg2) || $("#umkreis") : null;
  if (war?.auf) document.querySelectorAll("details:not(.war)").forEach((d, i) => { d.open = !!war.auf[i]; });
  if (war) scrollTo(0, war.y || 0); else if (el) { for (let d = el.closest("details"); d; d = d.parentElement.closest("details")) d.open = true; el.scrollIntoView(); } else if (ev) scrollTo(0, 0);
  auswahl = []; familieZeigen(); ticketZeigen(); daumenHolen(); ohneFehler(wetterZeigen); wetterHolen(); if (seite === "mehr") { mehrZeigen(); if (I.gaeste && Date.now() - gaesteZuletzt > 60000) { gaesteZuletzt = Date.now(); gaesteHolen(); } }
  const t = $(".tage [aria-current]"); if (t) t.parentElement.scrollLeft = t.offsetLeft - t.parentElement.clientWidth / 2 + 25;
  gezeitenZeiger();
}
/* Bleibt die App offen oder kommt sie aus dem Hintergrund: neuer Tag oder neue Uhrzeit, dann neu zeichnen */
function auffrischen() {
  if (document.hidden || !I) return;
  const n = jetzt(), neuerTag = datum(n) !== datum(gezeichnet), tag = I.tage.find(t => t.d === datum(n)), heuteSeite = /^(#\/heute.*)?$/.test(location.hash);
  if (!neuerTag && !(heuteSeite && tag && laufend(tag, n) !== laufend(tag, gezeichnet))) return;
  if (document.activeElement?.matches("input:not([type=checkbox])") || halbfertig()) return;
  const y = scrollY, l = $(".tage")?.scrollLeft, offen = [...document.querySelectorAll("details:not(.war)")].map(d => d.open);
  zeigen(); if (!neuerTag) document.querySelectorAll("details:not(.war)").forEach((d, i) => { d.open = !!offen[i]; });
  scrollTo(0, y); if (l !== undefined && $(".tage") && !neuerTag) $(".tage").scrollLeft = l;
}
document.addEventListener("visibilitychange", auffrischen); document.addEventListener("visibilitychange", daumenHolen); addEventListener("pageshow", auffrischen); setInterval(auffrischen, 60000);
addEventListener("change", e => {
  const c = e.target;
  if (c.name === "fotos") { auswahl.push(...[...c.files].map(d => ({ d, a: URL.createObjectURL(d) }))); c.value = ""; auswahlZeigen(); return; }
  if (c.dataset.fotos) { const l = [...c.files], p = c.dataset.fuer; c.value = ""; delete c.dataset.fuer; if (l.length) fotosPosten(l, c.dataset.fotos, c.dataset.o ? familienPunktZu(c.dataset.fotos, c.dataset.o) : p, c.dataset.o); return; }
  if (c.id === "buch-x") { buch.x = c.checked; $("#buch-folge").innerHTML = buchFolge(); return; }
  if (c.id === "tagwahl") { wahl.tag = c.value; $("#tipps").innerHTML = tippListe(ortVon(wahl.ort)); return; }
  if (!("haken" in c.dataset)) return;
  const id = c.dataset.id, alt = geteilt()[id]; setzGeteilt(id, [c.checked ? 1 : 0, Date.now(), ...(alt?.[2] ? [alt[2]] : [])]);
  hakenZeigen();
});
/* Umrechner: Antippen markiert den Betrag, man tippt also gleich den neuen */
addEventListener("focusin", e => { if (e.target.matches?.(".rechner input")) setTimeout(() => e.target.setSelectionRange(0, e.target.value.length), 30); });
addEventListener("input", e => {
  if (e.target.form?.matches("form.buch") && ["t", "b"].includes(e.target.name)) { buch[e.target.name] = e.target.value; $("#buch-folge").innerHTML = buchFolge(); return; }
  if (!I) return; const zahl = geldZahl, fmt = v => isFinite(v) ? v.toFixed(2).replace(".", ",") : "";
  if (e.target.id === "thb") $("#eur").value = fmt(zahl(e.target.value) / I.meta.kurs);
  if (e.target.id === "eur") $("#thb").value = isFinite(zahl(e.target.value)) ? Math.round(zahl(e.target.value) * I.meta.kurs) : "";
});
addEventListener("click", e => {
  const l = e.target.closest('a[href^="#/"]'); if (!l || !I) return;
  if ("zurueck" in l.dataset) { e.preventDefault(); richtung = "zurueck"; return history.back(); }
  richtung = wohin(l); hoch = l.classList.contains("zurueck");
  history.replaceState({ ...history.state, y: scrollY, auf: [...document.querySelectorAll("details:not(.war)")].map(d => d.open) }, "");      // Stelle merken, damit man beim Zurück wieder dort landet
});
addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  if ("bearbeiten" in b.dataset) { const s = b.dataset.bearbeiten || bearbeitet, f = $("form.aendern"); if (f) punktSichern(f); bearbeitet = b.dataset.bearbeiten; offen = ""; hakenZeigen(); [...document.querySelectorAll("[data-tun]")].find(x => x.dataset.tun === s)?.querySelector("button")?.focus({ preventScroll: true }); return; }
  if (b.dataset.aendern) { const f = $("form.aendern"); if (f) punktSichern(f); offen = b.dataset.aendern; hakenZeigen(); const i = $("form.aendern input"); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } return; }
  if (b.dataset.raushaken) { const t = geteilt()[b.dataset.raushaken]?.[2]?.t; setzGeteilt(b.dataset.raushaken, [0, Date.now(), { ...(t ? { t } : {}), w: 1 }]); return hakenZeigen(); }
  if (b.dataset.zurueckhaken) { const id = b.dataset.zurueckhaken, t = geteilt()[id][2].t; setzGeteilt(id, [0, Date.now(), ...(t ? [{ t }] : [])]); return hakenZeigen(); }
  if (b.dataset.ab) { URL.revokeObjectURL(auswahl[+b.dataset.ab].a); auswahl.splice(+b.dataset.ab, 1); return auswahlZeigen(); }
  if (b.dataset.verwerfen) return fotoVerwerfen(b.dataset.verwerfen);
  if (b.dataset.bild) return fotoBearbeiten(b.dataset.bild);
  if ("teilen" in b.dataset) return ticketTeilen();
  if ("zu" in b.dataset) return b.closest("dialog").close();
  if (b.dataset.punkt) { const i = $("#familie input[data-fotos]"); i.dataset.fuer = b.dataset.punkt; i.click(); return; }
  if (b.dataset.raus || b.dataset.rein) { const p = b.dataset.raus || b.dataset.rein; setzGeteilt("p" + p, [b.dataset.raus ? 1 : 0, Date.now(), { v: "p", d: b.closest("#familie").dataset.tag, p }]); hakenZeigen(); $(`#familie [data-${b.dataset.raus ? "rein" : "raus"}="${p}"]`)?.focus({ preventScroll: true }); return; }
  if (b.dataset.buch) return buchKlick(b);
  if (b.dataset.geld) { const g = alleAusgaben().find(q => q.id === b.dataset.geld); if (g) { buch = buchAus(g); buchZeigen(true); } return; }
  if ("buchZurueck" in b.dataset) { geloeschteListe().forEach(id => setzGeteilt(id, [0, Date.now(), { p: 1 }])); return zeigen(); }
  if (b.dataset.neu) {
    b.outerHTML = `<form class="neu" data-liste="${h(b.dataset.neu)}"><input type="text" maxlength="${TEXTMAX}" placeholder="Was ist zu tun?" aria-label="Eigener Punkt" enterkeyhint="done" autocomplete="off"><button class="knopf">Hinzufügen</button></form>`;
    $(`form.neu[data-liste="${b.dataset.neu}"] input`).focus();
  }
  if (b.dataset.weg) { const e = geteilt()[b.dataset.weg]; if (e?.[2] && confirm(`${e[2].v === "f" ? (e[2].m ? "Dieses Video" : "Dieses Foto") : `„${e[2].t}“`} ${e[2].v ? "auch bei der Familie " : I.abgleich ? "für euch beide " : ""}löschen?`)) { if (e[2].v === "f") fotoLoeschen(b.dataset.weg, e[2].m?.[0]); setzGeteilt(b.dataset.weg, [0, Date.now(), { w: 1 }]); b.closest("dialog")?.close(); hakenZeigen(); if (e[2].v === "f") familieMelden("Gelöscht. Bei der Familie verschwindet es in wenigen Minuten."); } }
  if (b.dataset.baht) { $("#thb").value = b.dataset.baht; $("#thb").dispatchEvent(new Event("input", { bubbles: true })); return; }
  if (b.dataset.modus) { modus(b.dataset.modus); speicher.setz("modus", b.dataset.modus); zeigen(); }
  if (b.id === "sperren") schluesselLoeschen().then(() => location.reload());
});
/* Neuen Text sichern. Haken und Liste bleiben. Leer oder wie vorgegeben: Der ursprüngliche Text gilt wieder. */
function punktSichern(f) {
  const id = f.dataset.id, neu = f.querySelector("input").value.trim().slice(0, TEXTMAX), alt = geteilt()[id], l = Object.values(LISTEN).flatMap(x => x.eintraege), vor = l.find(x => x[0] === id)?.[1]; offen = "";
  if (alt?.[2]?.l) { if (neu && neu !== alt[2].t) setzGeteilt(id, [alt[0], Date.now(), { ...alt[2], t: neu }]); }
  else if (vor !== undefined && neu !== (alt?.[2]?.t || vor)) setzGeteilt(id, [alt?.[0] || 0, Date.now(), ...(neu && neu !== vor ? [{ t: neu }] : [])]);
}
addEventListener("submit", e => {
  const f = e.target;
  if (f.matches("form.aendern")) { e.preventDefault(); punktSichern(f); f.querySelector("input").blur(); return hakenZeigen(); }
  if (f.matches("form.foto")) {
    e.preventDefault(); const id = f.dataset.id, x = geteilt()[id]?.[2], p = f.elements.p.value, b = f.elements.b.value.trim();
    if (x?.v === "f") setzGeteilt(id, [0, Date.now(), { v: "f", d: x.d, ...(p ? { p } : {}), ...(b ? { b: b.slice(0, TEXTMAX) } : {}), ...(x.m ? { m: x.m } : {}), ...(x.o && p === (x.p || "") ? { o: x.o } : {}) }]);
    f.closest("dialog").close(); hakenZeigen(); return;
  }
  if (f.matches("form.eintrag")) {
    e.preventDefault(); const t = f.elements.t.value.trim(), z = f.elements.z.value, d = f.closest("#familie").dataset.tag, fehler = f.querySelector(".fehler");
    fehler.textContent = t ? "" : "Bitte kurz eintragen, was ihr macht."; if (!t) return;
    const id = "v" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), fotos = auswahl.map(x => x.d);
    setzGeteilt(id, [0, Date.now(), { v: "e", d, t: t.slice(0, TEXTMAX), z: /^\d\d:\d\d$/.test(z) ? z : "" }]);
    f.reset(); auswahlLeeren(); document.activeElement?.blur(); f.closest("details.eigen").open = false; hakenZeigen(); familieMelden("✓ Gespeichert. Die Familie sieht es in wenigen Minuten.", true);
    const L = $(`#familie li[data-p="${id}"]`); if (L) { L.dataset.frisch = ""; L.scrollIntoView({ block: "center", behavior: ohneBewegung() ? "auto" : "smooth" }); }
    if (fotos.length) fotosAufnehmen(fotos, d, id); return;
  }
  if (f.matches("form.buch")) { e.preventDefault(); return buchSpeichern(f); }
  if (!f.matches("form.neu")) return; e.preventDefault();
  const i = f.querySelector("input"), t = i.value.trim(); if (!t) return i.focus();
  setzGeteilt("e" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), [0, Date.now(), { t: t.slice(0, TEXTMAX), l: f.dataset.liste }]);
  i.value = ""; hakenZeigen(); i.focus();
});
function modus(m) { if (m === "auto" || !m) delete document.documentElement.dataset.modus; else document.documentElement.dataset.modus = m; }

/* ---------- Abgleich der gemeinsamen Haken ---------- */
function hakenZeigen() {
  const o = $("#offen"), a = $("#abgleich"), aktiv = document.activeElement?.dataset?.id;
  document.querySelectorAll("ul[data-schluessel]").forEach(u => {
    if (u.querySelector("form.aendern input:focus")) return;                         // gerade wird getippt
    const neu = document.createElement("ul"); neu.innerHTML = hakenInnen(u.dataset.schluessel);
    const bild = x => [...x.children].map(li => { const c = li.querySelector("[data-haken]"); return c ? c.dataset.id + (x === neu ? c.defaultChecked : c.checked) + li.textContent : "x" + li.textContent; }).join();
    if (bild(neu) !== bild(u)) { u.replaceChildren(...neu.childNodes); if (aktiv) [...u.querySelectorAll("input")].find(c => c.dataset.id === aktiv)?.focus(); }
  });
  mehrZeigen(); const G = $("#kasse"); if (G) { const neu = geldInnen(); if (G.dataset.bild !== neu) { const name = d => d.dataset.name, auf = [...G.querySelectorAll("details[open]")].map(name); G.innerHTML = neu; G.dataset.bild = neu; G.querySelectorAll("details:not(.war)").forEach(d => { d.open = auf.includes(name(d)); }); } const F = $("#buch-folge"); if (F) F.innerHTML = buchFolge(); $("#schuld").innerHTML = schuldInnen(); }
  document.querySelectorAll("[data-tun]").forEach(x => { const neu = listenTun(x.dataset.tun); if (x.dataset.bild !== neu) { const auf = x.querySelector("details")?.open; x.innerHTML = neu; x.dataset.bild = neu; if (auf && x.querySelector("details")) x.querySelector("details").open = true; } });
  document.querySelectorAll("[data-zahl]").forEach(z => { z.textContent = zahlText(z.dataset.zahl); });
  familieZeigen();
  if (o) o.textContent = offeneAufgaben();
  if ($("#gepackt")) $("#gepackt").textContent = packStand();
  if (a && a.textContent !== ABGLEICH[abgleichStand]) a.textContent = ABGLEICH[abgleichStand];
}
const gleich = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const gueltig = o => Object.fromEntries(Object.entries(o || {}).filter(([, e]) => Array.isArray(e) && typeof e[1] === "number"));
/* Die Ablage bekommt nur Verschlüsseltes zu sehen */
const zu64 = u => { let s = ""; u.forEach(x => { s += String.fromCharCode(x); }); return btoa(s); };
const ablageSchluessel = A => crypto.subtle.importKey("raw", b64(A.geheim), "AES-GCM", false, ["encrypt", "decrypt"]);
async function einpacken(A, o) { const iv = crypto.getRandomValues(new Uint8Array(12)); return btoa(JSON.stringify({ iv: zu64(iv), daten: zu64(new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await ablageSchluessel(A), new TextEncoder().encode(JSON.stringify(o))))) })); }
const auspacken = async (A, s) => gueltig(await oeffnen(await ablageSchluessel(A), JSON.parse(atob(s.replace(/\s/g, "")))));
const juenger = (a, b) => !a ? b : !b ? a : a[1] !== b[1] ? (a[1] > b[1] ? a : b) : a[0] >= b[0] ? a : b;
let laeuft = false, nochmal = false, wecker = 0;
const abgleichBald = () => { clearTimeout(wecker); wecker = setTimeout(abgleichen, 400); };
async function abgleichen() {
  const A = I && I.abgleich; if (!A) return;
  if (laeuft) { nochmal = true; return; }
  laeuft = true;
  const kopfdaten = { Accept: "application/vnd.github+json", Authorization: "Bearer " + A.marke };
  const ruf = async (mehr = {}) => { const ab = new AbortController(), t = setTimeout(() => ab.abort(), 12000); try { return await fetch(A.ort, { headers: kopfdaten, cache: "no-store", signal: ab.signal, ...mehr }); } finally { clearTimeout(t); } };
  try {
    let fertig = false;
    for (let v = 0; v < 5 && !fertig; v++) {
      const r = await ruf(); let fern = {}, sha;
      if (r.ok) { const j = await r.json(); sha = j.sha; fern = await auspacken(A, j.content).catch(() => ({})); }
      else if (r.status !== 404) throw new Error("Antwort " + r.status);
      const hier = geteilt(), neu = {};                            // erst jetzt lesen: vielleicht wurde inzwischen getippt
      for (const id of new Set([...Object.keys(hier), ...Object.keys(fern)])) neu[id] = juenger(hier[id], fern[id]);
      const ids = Object.keys(neu);
      if (ids.some(id => !gleich(neu[id], hier[id]))) speicher.setz("geteilt", neu);
      if (!ids.some(id => !gleich(neu[id], fern[id]))) { fertig = true; break; }
      const w = await ruf({ method: "PUT", body: JSON.stringify({ message: "Haken", content: await einpacken(A, neu), ...(sha ? { sha } : {}) }) });
      if (w.ok) fertig = true;
      else if (w.status !== 409 && w.status !== 422) throw new Error("Antwort " + w.status);
      else await new Promise(ok => setTimeout(ok, 300 + Math.random() * 900));   // das andere Handy war schneller: neu holen
    }
    abgleichStand = fertig ? "ok" : "fehler";
  } catch (f) { abgleichStand = /^Antwort/.test(f.message) ? "fehler" : "netz"; }
  laeuft = false; hakenZeigen(); familieSenden(); fotosSenden();
  if (nochmal) { nochmal = false; abgleichBald(); }
}
function abgleichStarten() {
  if (!I.abgleich) return;
  abgleichen();
  addEventListener("online", abgleichBald); addEventListener("pageshow", abgleichBald);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) abgleichBald(); });
  setInterval(() => { if (!document.hidden) abgleichen(); }, 30000);
}

/* ---------- Schloss: AES-GCM, Schlüssel aus dem Passwort (PBKDF2) ---------- */
const b64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
const db = () => new Promise((ok, nein) => { const r = indexedDB.open("reisebuch", 1); r.onupgradeneeded = () => r.result.createObjectStore("s"); r.onsuccess = () => ok(r.result); r.onerror = () => nein(r.error); });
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
function los(inhalt) { I = inhalt; history.scrollRestoration = "manual"; document.title = inhalt.meta.titel + " " + inhalt.meta.jahr; addEventListener("hashchange", zeigen); zeigen(); if (I.familie) schlangeLesen().then(familieZeigen); abgleichStarten(); }
(async () => {
  modus(speicher.lies("modus"));
  if (window.VORSCHAU) return los(window.VORSCHAU);
  neueFassung();
  let D; try { D = await (await fetch("daten.json", { cache: "no-cache" })).json(); } catch { document.body.innerHTML = '<main class="schloss"><h1>Keine Verbindung</h1><p>Die Seite wurde auf diesem Gerät noch nicht geladen. Bitte einmal mit Internet öffnen.</p></main>'; return; }
  const k = await dbTu("readonly", s => s.get("k")).catch(() => null);
  if (k) { const inhalt = await oeffnen(k, D).catch(() => null); if (inhalt) return los(inhalt); }          // passt er nicht, bleibt er liegen: vielleicht war nur die Datei unvollständig
  schloss(D);
})();

/* ---------- Videos verkleinern ----------
   Läuft ganz auf dem Gerät, ohne fremde Bausteine: MP4 oder MOV lesen, Bilder mit WebCodecs auf höchstens 1920 Punkte (Full HD) und 30 Bilder
   je Sekunde bringen, den Ton (AAC) unverändert übernehmen, neue MP4 schreiben. Ort und Aufnahmedaten fallen dabei weg.
   Nur Funktionen, keine Konstanten auf oberster Ebene: Diese Datei hängt bauen.py hinten an app.js an. */
function videoFehler(t) { const f = new Error(t); f.klar = true; return f; }        // klar: Der Text ist für uns geschrieben und wird angezeigt

/* Inhaltsverzeichnis einer MP4/MOV lesen. Die Datei selbst bleibt auf dem Gerät liegen, geholt werden nur die nötigen Stücke. */
async function mp4Lesen(datei) {
  const stueck = async (a, b) => new DataView(await datei.slice(a, b).arrayBuffer()), typ = (v, i) => String.fromCharCode(v.getUint8(i), v.getUint8(i + 1), v.getUint8(i + 2), v.getUint8(i + 3));
  let M = null;
  for (let o = 0; o + 8 <= datei.size && !M;) {
    const k = await stueck(o, Math.min(o + 16, datei.size)); let n = k.getUint32(0), kopf = 8;
    if (n === 1) { n = Number(k.getBigUint64(8)); kopf = 16; } else if (n === 0) n = datei.size - o;
    if (n < kopf) break;
    if (typ(k, 4) === "moov") M = await stueck(o + kopf, o + n);
    o += n;
  }
  if (!M) throw new Error("kein MP4");
  const u32 = i => M.getUint32(i), i32 = i => M.getInt32(i), u64 = i => Number(M.getBigUint64(i));
  const kinder = (a, b) => { const l = []; while (a + 8 <= b) { let n = u32(a), k = 8; if (n === 1) { n = u64(a + 8); k = 16; } else if (n === 0) n = b - a; if (n < k || a + n > b) break; l.push({ t: typ(M, a + 4), a: a + k, b: a + n, von: a }); a += n; } return l; };
  const such = (l, ...weg) => { let x; for (const t of weg) { x = l.find(k => k.t === t); if (!x) return null; l = kinder(x.a, x.b); } return x; };
  const oben = kinder(0, M.byteLength), mvhd = such(oben, "mvhd"), filmTakt = u32(mvhd.a + (M.getUint8(mvhd.a) ? 20 : 12));
  const spuren = oben.filter(k => k.t === "trak").map(k => {
    const l = kinder(k.a, k.b), tkhd = such(l, "tkhd"), mdhd = such(l, "mdia", "mdhd"), hdlr = such(l, "mdia", "hdlr"), stbl = such(l, "mdia", "minf", "stbl"); if (!stbl || !hdlr || !mdhd || !["vide", "soun"].includes(typ(M, hdlr.a + 8))) return null;
    const T = kinder(stbl.a, stbl.b), tab = t => T.find(x => x.t === t), m = tkhd.a + (M.getUint8(tkhd.a) ? 52 : 40), takt = u32(mdhd.a + (M.getUint8(mdhd.a) ? 20 : 12)), art = typ(M, hdlr.a + 8);
    const s = { art, takt, drehung: (Math.round(Math.atan2(i32(m + 4), i32(m)) / Math.PI * 2) * 90 + 360) % 360 };
    /* Zeitverschiebung und Ende aus der Schnittliste. Mehrere Schnitte (selten) werden nicht nachgebildet. */
    let leer = 0; const el = such(l, "edts", "elst"), schnitte = [];
    if (el) { const v = M.getUint8(el.a), n = u32(el.a + 4), g = v ? 20 : 12; for (let i = 0; i < n; i++) { const o = el.a + 8 + i * g, d = v ? u64(o) : u32(o), z = v ? Number(M.getBigInt64(o + 8)) : i32(o + 4); if (z < 0) leer += d; else schnitte.push([d, z]); } }
    s.start = leer / filmTakt - (schnitte.length === 1 ? schnitte[0][1] / takt : 0); s.ende = schnitte.length === 1 && schnitte[0][0] ? (leer + schnitte[0][0]) / filmTakt : Infinity;
    const e = tab("stsd").a + 8, codec = typ(M, e + 4), eb = e + u32(e);
    if (art === "vide") {
      s.b = M.getUint16(e + 32); s.h = M.getUint16(e + 34); const innen = kinder(e + 86, eb), avc = innen.find(x => x.t === "avcC"), hvc = innen.find(x => x.t === "hvcC"), hex = n => n.toString(16).padStart(2, "0"), c = avc || hvc;
      if (avc) s.codec = "avc1." + hex(M.getUint8(avc.a + 1)) + hex(M.getUint8(avc.a + 2)) + hex(M.getUint8(avc.a + 3));
      if (hvc) {
        const p = M.getUint8(hvc.a + 1); let r = u32(hvc.a + 2), um = 0; for (let i = 0; i < 32; i++) { um = (um << 1 | r & 1) >>> 0; r >>>= 1; }
        const g = []; for (let i = 0; i < 6; i++) g.push(M.getUint8(hvc.a + 6 + i)); while (g.length && !g.at(-1)) g.pop();
        s.codec = `hvc1.${["", "A", "B", "C"][p >> 6]}${p & 31}.${um.toString(16).toUpperCase()}.${p & 32 ? "H" : "L"}${M.getUint8(hvc.a + 12)}${g.map(x => "." + x.toString(16).toUpperCase()).join("")}`;
      }
      if (c) s.beschreibung = new Uint8Array(M.buffer.slice(M.byteOffset + c.a, M.byteOffset + c.b));
    } else if (art === "soun" && codec === "mp4a") {
      const v = M.getUint16(e + 16), innen = kinder(e + [36, 52, 72][v], eb), wave = innen.find(x => x.t === "wave"), es = innen.find(x => x.t === "esds") || wave && kinder(wave.a, wave.b).find(x => x.t === "esds");
      s.kanaele = v === 2 ? 2 : M.getUint16(e + 24); s.rate = v === 2 ? takt : M.getUint16(e + 32); if (es) s.esds = new Uint8Array(M.buffer.slice(M.byteOffset + es.a, M.byteOffset + es.b));
    }
    /* Wo liegt welches Bild, wann ist es dran */
    const sz = tab("stsz"), fest = u32(sz.a + 4), n = u32(sz.a + 8), P = Array.from({ length: n }, (_, i) => ({ n: fest || u32(sz.a + 12 + i * 4), k: false }));
    const co = tab("stco") || tab("co64"), lang = co.t === "co64", nk = u32(co.a + 4), sc = tab("stsc"), ns = u32(sc.a + 4);
    for (let q = 0, i = 0, j = 0; q < nk && i < n; q++) { while (j + 1 < ns && u32(sc.a + 8 + (j + 1) * 12) <= q + 1) j++; let o = lang ? u64(co.a + 8 + q * 8) : u32(co.a + 8 + q * 4); for (let z = u32(sc.a + 12 + j * 12); z > 0 && i < n; z--, i++) { P[i].o = o; o += P[i].n; } }
    const lauf = (t, setz) => { const x = tab(t); if (!x) return; let i = 0; for (let q = 0, m = u32(x.a + 4); q < m; q++) for (let z = u32(x.a + 8 + q * 8); z > 0 && i < n; z--) setz(P[i++], x.a + 12 + q * 8); };
    let zeit = 0; lauf("stts", (p, o) => { p.dts = p.pts = zeit; zeit += p.d = u32(o); }); lauf("ctts", (p, o) => { p.pts += i32(o); });
    const ss = tab("stss"); if (ss) for (let i = 0, m = u32(ss.a + 4); i < m; i++) P[u32(ss.a + 8 + i * 4) - 1].k = true; else P.forEach(p => { p.k = true; });
    s.proben = P.filter(p => p.o !== undefined && p.d !== undefined); s.dauer = zeit / takt; return s;
  }).filter(Boolean);
  let block = null, ab = 0;                                                         // immer ein paar MB auf einmal holen, einzelne Bilder wären zu langsam
  const holen = async p => { if (!block || p.o < ab || p.o + p.n > ab + block.length) { ab = p.o; block = new Uint8Array(await datei.slice(ab, ab + Math.max(p.n, 4e6)).arrayBuffer()); } return block.slice(p.o - ab, p.o - ab + p.n); };
  return { bild: spuren.find(s => s.art === "vide" && s.codec), ton: spuren.find(s => s.art === "soun" && s.esds), holen };
}

/* Fertige Bilder und Töne in eine neue MP4 packen, das Verzeichnis steht vorn */
function mp4Schreiben({ b, h, avcC, bilder, ton, dauer }) {
  const w32 = n => [n >>> 24 & 255, n >>> 16 & 255, n >>> 8 & 255, n & 255], w16 = n => [n >> 8 & 255, n & 255], nul = n => new Array(n).fill(0), wort = s => [...s].map(c => c.charCodeAt(0));
  const kette = l => { const r = new Uint8Array(l.reduce((s, x) => s + x.length, 0)); let i = 0; for (const x of l) { r.set(x, i); i += x.length; } return r; };
  const kiste = (t, ...l) => { const i = kette(l); return kette([w32(i.length + 8), wort(t), i]); }, liste = l => kette([nul(4), w32(l.length), ...l]);
  const TAKT = 90000, FILM = 1000, matrix = [0x10000, 0, 0, 0, 0x10000, 0, 0, 0, 0x40000000].flatMap(w32), lang = Math.round(dauer * FILM), t0 = Math.min(...bilder.map(x => x.t));
  const pts = bilder.map(x => Math.round((x.t - t0) * .09)), dts = [...pts].sort((x, y) => x - y), ende = Math.max(dts.at(-1) + 3000, Math.round(dauer * TAKT));
  const spuren = [{ takt: TAKT, art: "vide", P: bilder.map((x, i) => ({ daten: x.daten, k: x.k, d: (dts[i + 1] ?? ende) - dts[i], c: pts[i] - dts[i], s: dts[i] / TAKT })) }];
  if (ton) spuren.push({ takt: ton.takt, art: "soun", start: ton.start, P: ton.P });
  /* Je Sekunde ein Stück Bild und ein Stück Ton, damit beim Abspielen nicht gesprungen werden muss */
  const folge = []; spuren.forEach((s, i) => { let letzte = -1; s.stuecke = []; s.P.forEach(p => { const z = Math.max(0, Math.floor(p.s)); if (z !== letzte) { letzte = z; const c = { z, i, P: [] }; s.stuecke.push(c); folge.push(c); } s.stuecke.at(-1).P.push(p); }); });
  folge.sort((x, y) => x.z - y.z || x.i - y.i); let o = 0; for (const c of folge) { c.o = o; for (const p of c.P) o += p.daten.length; }
  const lauf = l => { const r = []; for (const x of l) { if (r.length && r.at(-1)[1] === x) r.at(-1)[0]++; else r.push([1, x]); } return liste(r.map(([n, x]) => [...w32(n), ...w32(x)])); };
  const spur = (s, i, basis) => {
    const v = s.art === "vide", mitte = s.P.reduce((x, p) => x + p.d, 0), sc = []; s.stuecke.forEach((c, q) => { if (!sc.length || sc.at(-1)[1] !== c.P.length) sc.push([q + 1, c.P.length]); });
    const eintrag = v ? kiste("avc1", nul(6), w16(1), nul(16), w16(b), w16(h), w32(0x480000), w32(0x480000), nul(4), w16(1), nul(32), w16(24), w16(65535), kiste("avcC", avcC)) : kiste("mp4a", nul(6), w16(1), nul(8), w16(ton.kanaele), w16(16), nul(4), w16(ton.rate), w16(0), kiste("esds", ton.esds));
    const start = s.start || 0, schnitt = start < 0 ? [[lang, Math.round(-start * s.takt)]] : start > 0 ? [[Math.round(start * FILM), -1], [Math.max(0, lang - Math.round(start * FILM)), 0]] : null;
    return kiste("trak", kiste("tkhd", w32(7), nul(8), w32(i + 1), nul(4), w32(lang), nul(12), w16(v ? 0 : 256), nul(2), matrix, w32(v ? b * 65536 : 0), w32(v ? h * 65536 : 0)),
      ...(schnitt ? [kiste("edts", kiste("elst", liste(schnitt.map(([d, z]) => [...w32(d), ...w32(z), 0, 1, 0, 0]))))] : []),
      kiste("mdia", kiste("mdhd", nul(12), w32(s.takt), w32(mitte), w16(0x55c4), nul(2)), kiste("hdlr", nul(8), wort(s.art), nul(13)),
        kiste("minf", v ? kiste("vmhd", w32(1), nul(8)) : kiste("smhd", nul(8)), kiste("dinf", kiste("dref", liste([kiste("url ", w32(1))]))),
          kiste("stbl", kiste("stsd", liste([eintrag])), kiste("stts", lauf(s.P.map(p => p.d))), ...(s.P.some(p => p.c) ? [kiste("ctts", (l => { l[0] = 1; return l; })(lauf(s.P.map(p => p.c))))] : []),
            kiste("stsc", liste(sc.map(([q, n]) => [...w32(q), ...w32(n), ...w32(1)]))), kiste("stsz", nul(8), w32(s.P.length), s.P.flatMap(p => w32(p.daten.length))), kiste("stco", liste(s.stuecke.map(c => w32(basis + c.o)))),
            ...(v ? [kiste("stss", liste(s.P.flatMap((p, q) => p.k ? [w32(q + 1)] : [])))] : [])))));
  };
  const kopf = kiste("ftyp", wort("isom"), w32(512), wort("isomiso2avc1mp41")), moov = basis => kiste("moov", kiste("mvhd", nul(12), w32(FILM), w32(lang), w32(65536), w16(256), nul(10), matrix, nul(24), w32(spuren.length + 1)), ...spuren.map((s, i) => spur(s, i, basis)));
  return kette([kopf, moov(kopf.length + moov(0).length + 8), w32(o + 8), wort("mdat"), ...folge.flatMap(c => c.P.map(p => p.daten))]);
}

/* Standbild für die Übersicht aus einem Video, das der Browser selbst abspielen kann (nur für den Notweg) */
async function videoBild(datei) {
  const v = document.createElement("video"), a = URL.createObjectURL(datei); v.muted = true; v.playsInline = true; v.preload = "auto";
  try {
    const warte = (t, los) => new Promise((ok, nein) => { const z = setTimeout(() => nein(new Error("Bild")), 15000); v.addEventListener(t, () => { clearTimeout(z); ok(); }, { once: true }); v.addEventListener("error", () => { clearTimeout(z); nein(new Error("Bild")); }, { once: true }); los(); });
    await warte("loadeddata", () => { v.src = a; v.play().catch(() => { }); }); v.pause(); await warte("seeked", () => { v.currentTime = Math.min(.5, v.duration / 3); });
    const f = Math.min(1, 1280 / Math.max(v.videoWidth, v.videoHeight)), c = document.createElement("canvas"); c.width = Math.round(v.videoWidth * f); c.height = Math.round(v.videoHeight * f); c.getContext("2d").drawImage(v, 0, 0, c.width, c.height);
    return { sekunden: v.duration, bild: await new Promise((ok, nein) => c.toBlob(x => x ? ok(x) : nein(new Error("Bild")), "image/jpeg", .8)) };
  } finally { v.removeAttribute("src"); v.load(); URL.revokeObjectURL(a); }
}

/* Manche Geräte melden eine Verdichtungsart als möglich und liefern dann nichts. Deshalb jede kurz mit 24 Bildern ausprobieren (der Simulator stockt erst nach vier). */
async function schreiberFinden(b, h) {
  for (const [codec, latencyMode] of [["avc1.640028", "quality"], ["avc1.4d0028", "quality"], ["avc1.42e028", "quality"], ["avc1.42e028", "realtime"]]) {
    const k = { codec, width: b, height: h, bitrate: Math.round(b * h * 2.7), framerate: 30, latencyMode, avc: { format: "avc" } }; let n = 0, E = null;
    try {
      if (!(await VideoEncoder.isConfigSupported(k)).supported) continue;
      E = new VideoEncoder({ output: () => { n++; }, error: () => { } }); E.configure(k); const c = document.createElement("canvas"); c.width = b; c.height = h; const z = c.getContext("2d");
      for (let i = 0; i < 24; i++) { z.fillStyle = `hsl(${i * 15},70%,50%)`; z.fillRect(0, 0, b, h); const v = new VideoFrame(c, { timestamp: i * 33333 }); E.encode(v, { keyFrame: !i }); v.close(); }
      await Promise.race([E.flush(), new Promise(ok => setTimeout(ok, 2500))]); if (n >= 20) return k;
    } catch { /* nächste Art */ } finally { if (E && E.state !== "closed") E.close(); }
  }
  throw new Error("Format");
}
async function videoWandeln(datei, melde, HOECHSTENS) {
  const F = await mp4Lesen(datei), V = F.bild; if (!V || !V.proben.length) throw new Error("kein Bild");
  const dauer = Math.min(V.dauer + Math.min(0, V.start), V.ende); if (dauer > HOECHSTENS + 1) throw videoFehler(`Das Video dauert ${videoZeit(dauer)} Minuten, möglich sind ${videoZeit(HOECHSTENS)}. Bitte in der Fotos-App kürzen und noch einmal wählen.`);
  const quer = V.drehung % 180 === 0, qb = quer ? V.b : V.h, qh = quer ? V.h : V.b, mass = k => { const f = Math.min(1, k / Math.max(qb, qh)); return [Math.round(qb * f / 2) * 2, Math.round(qh * f / 2) * 2]; }; let [B, H] = mass(1920);
  const lesen = { codec: V.codec, codedWidth: V.b, codedHeight: V.h, description: V.beschreibung }; if (!(await VideoDecoder.isConfigSupported(lesen)).supported) throw new Error("Format");
  const schreiben = await schreiberFinden(B, H).catch(() => { [B, H] = mass(1280); return schreiberFinden(B, H); });      // Full HD, sonst die kleinere Fassung
  const neu = f => { const c = document.createElement("canvas"); c.width = Math.round(B * f); c.height = Math.round(H * f); return c; }, flaeche = neu(1), z = flaeche.getContext("2d", { alpha: false }), vorn = neu(Math.min(1, 1280 / Math.max(B, H))), bilder = []; let avcC = null, fehler = null, letztes = -1e9, schluessel = -1e9, vornDa = false;
  const E = new VideoEncoder({ output: (s, m) => { if (m?.decoderConfig?.description && !avcC) { const d = m.decoderConfig.description; avcC = new Uint8Array(ArrayBuffer.isView(d) ? d.buffer.slice(d.byteOffset, d.byteOffset + d.byteLength) : d.slice(0)); } const daten = new Uint8Array(s.byteLength); s.copyTo(daten); bilder.push({ t: s.timestamp, k: s.type === "key", daten }); }, error: e => { fehler = e; } });
  const D = new VideoDecoder({ output: b => {
    try {
      const t = b.timestamp; if (fehler || t < 0 || t >= dauer * 1e6 || t < letztes + 29300) return; letztes = t;        // höchstens 30 Bilder je Sekunde
      z.setTransform(1, 0, 0, 1, 0, 0); z.translate(B / 2, H / 2); z.rotate(V.drehung * Math.PI / 180); const br = quer ? B : H, ho = quer ? H : B; z.drawImage(b, -br / 2, -ho / 2, br, ho);
      if (!vornDa) { vorn.getContext("2d").drawImage(flaeche, 0, 0, vorn.width, vorn.height); vornDa = t >= Math.min(5e5, dauer * 3e5); }
      const n = new VideoFrame(flaeche, { timestamp: t }), k = t >= schluessel + 2e6; if (k) schluessel = t; E.encode(n, { keyFrame: k }); n.close();
    } catch (e) { fehler = fehler || e; } finally { b.close(); }
  }, error: e => { fehler = e; } });
  const pause = () => new Promise(ok => setTimeout(ok, 4));
  try {
    E.configure(schreiben); D.configure(lesen); let i = 0;
    for (const p of V.proben) {
      const t = p.pts / V.takt + V.start; if (p.dts / V.takt + V.start > dauer + 1) break;
      const daten = await F.holen(p); let ab = performance.now(), stand = D.decodeQueueSize + E.encodeQueueSize;
      while (!fehler && (D.decodeQueueSize > 8 || E.encodeQueueSize > 8)) { await pause(); const n = D.decodeQueueSize + E.encodeQueueSize; if (n !== stand || document.hidden) { stand = n; ab = performance.now(); } else if (performance.now() - ab > 20000) throw new Error("hängt"); }
      if (fehler) throw fehler;
      D.decode(new EncodedVideoChunk({ type: p.k ? "key" : "delta", timestamp: Math.round(t * 1e6), data: daten })); if (++i % 15 === 0) melde?.(Math.min(99, Math.round(i / V.proben.length * 100)));
    }
    await D.flush(); await E.flush(); if (fehler) throw fehler; if (!bilder.length || !avcC) throw new Error("leer");
  } finally { for (const x of [D, E]) if (x.state !== "closed") x.close(); }
  let ton = null; const A = F.ton;
  if (A) {
    const wann = p => p.dts / A.takt + A.start, wahl = A.proben.filter(p => wann(p) + p.d / A.takt > -.05 && wann(p) < Math.min(dauer, A.ende)), P = [];
    for (const p of wahl) P.push({ daten: await F.holen(p), d: p.d, c: 0, s: wann(p), k: true });
    if (P.length) ton = { ...A, start: P[0].s, P };
  }
  return { daten: mp4Schreiben({ b: B, h: H, avcC, bilder, ton, dauer }), sekunden: dauer, bild: await new Promise((ok, nein) => vorn.toBlob(x => x ? ok(x) : nein(new Error("Bild")), "image/jpeg", .8)) };
}
/* Der eine Einstieg: verkleinern, und wenn das auf diesem Gerät nicht geht, ein kleines Video so nehmen, wie es ist */
async function videoKlein(datei, melde) {
  const HOECHSTENS = 120, wach = await navigator.wakeLock?.request("screen").catch(() => null);
  try { return await videoWandeln(datei, melde, HOECHSTENS); }
  catch (e) {
    if (e.klar) throw e; if (datei.size > 40e6) throw videoFehler("Dieses Video lässt sich hier nicht verkleinern und ist zu groß. Bitte in der Fotos-App kürzen und noch einmal wählen.");
    const b = await videoBild(datei).catch(() => { throw videoFehler("Dieses Video lässt sich hier nicht öffnen."); });
    if (b.sekunden > HOECHSTENS + 1) throw videoFehler(`Das Video dauert ${videoZeit(b.sekunden)} Minuten, möglich sind ${videoZeit(HOECHSTENS)}. Bitte in der Fotos-App kürzen und noch einmal wählen.`);
    return { ...b, daten: new Uint8Array(await datei.arrayBuffer()) };
  } finally { wach?.release().catch(() => { }); }
}
