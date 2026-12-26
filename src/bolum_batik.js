/* 2. diyar: BATIK KRALLIK. Gün batımı turkuazında sedef adalar; altında ışıklı batık şehir. Yerleşim, alanlar, gelgit, çanlar, açılan gizli yol. Nesneler: dekor_batik.js. Sahibi: b_batik. */
(function () {
  'use strict';
  if (!window.BOLUM || !window.ZEMIN || !window.BATIK) return;
  const DY = -.5, PI = Math.PI, sin = Math.sin, cos = Math.cos, hyp = Math.hypot, S = BATIK, P = { x: 0, y: 0, z: 0 };
  /* ---------- yer ---------- */
  const ALAN = [
    { ad: 'a0', x: 0, z: 0, rx: 7, rz: 6, y: .9 }, { ad: 'a1', x: 22, z: -6, rx: 9, rz: 8, y: 0 }, { ad: 'a2', x: 44, z: 5, rx: 9, rz: 8, y: 0 }, { ad: 'a3', x: 66, z: -9, rx: 9.5, rz: 8, y: 1.2 }, { ad: 'g1', x: 56, z: -31, rx: 5, rz: 4.5, y: .4 },
    { ad: 'a4', x: 88, z: -2, rx: 10, rz: 8.5, y: 0 }, { ad: 'fn', x: 108, z: -14, rx: 6, rz: 5, y: 1.3 }, { ad: 'a5', x: 98, z: -36, rx: 9.5, rz: 8, y: .4 }, { ad: 'dev', x: 120, z: -58, rx: 10, rz: 9.6, y: 0, dalga: .12 }];
  ALAN.forEach(a => { a.tur = 'elips'; a.dalga = a.dalga ?? .3; });
  const alan = ad => ALAN.find(a => a.ad === ad), DV = { x: 120, z: -58, r: 8.5 };
  const YOL = [{ nok: [[22, -6], [30, -4.6], [36.4, .8], [44, 5]], en: 4.4 }, { nok: [[66, -9], [74, -7.2], [80, -4.6], [88, -2]], en: 4.6 }, { nok: [[108, -14], [106, -21], [102.4, -28], [98, -36]], en: 4.4 }, { nok: [[98, -36], [104.6, -41], [109.6, -48.6], [120, -58]], en: 4.6 }, { nok: [[63.6, -15.2, 1.1], [62, -18.6, -.78], [59.2, -23.6, -.80], [57, -28.6, .32]], en: 3.0, iz: 0 }];
  const KOPRU = [[5.4, -.8, .9, 15.4, -4.2, 0, .35], [50, .2, 0, 58.8, -5.0, 1.2, .15], [95.0, -6.6, 0, 103.6, -11.7, 1.3, .15]];
  const KUR = { a2: [[39.4, 8.2], [48.8, 8.0], [43.2, .1]], a4: [[82.9, 1.9], [88.8, -7.1], [93.6, 1.0]] };     // yüksek taşlar
  const GIZ = [[62.4, -17.4], [57.4, -27.6]];
  /* ---------- süs ---------- */
  const KOY = [], ISIK = [], DENIZDE = [], GUN = '#ffd9a0', PEM = '#ffab9c', TUR = '#8ff0dc', MOR = '#d0a4ff';
  const ko = (t, x, z, o) => KOY.push([t, x, z, o || {}]);
  /* k(tür, alan, saat yönünde derece (0 = kuzey), kenardan dışarı u, seçenek) */
  function k(tur, ad, der, d, o) { const a = alan(ad), q = der * PI / 180, s = sin(q), c = cos(q), R = 1 / hyp(s / a.rx, c / a.rz) + d; ko(tur, a.x + s * R, a.z - c * R, Object.assign({ yon: -q * .7 * (c > -.2 ? 1 : -1) }, o)); }
  /* denizde: tabanı derinde duran yapı, çevresinde köpük halkası */
  function de(tur, x, z, y, r, o) { ko(tur, x, z, Object.assign({ y, kati: 0 }, o)); DENIZDE.push([x, z, r]); }
  function i(x, z, r, renk, guc, o) { ISIK.push(Object.assign({ x, z, r, renk, guc }, o)); }
  /* a0: varış. Kayık, lambalar, uzakta kule */
  de('w_kayik', -4.6, 8.9, -.95, 1.6, { yon: -.25, boy: .5 }); de('w_kule', -5.4, -10.2, -4.4, 1.9, { no: 0, yon: .3, yat: .05, boy: .92 }); de('w_kule', 7.6, -11.4, -5.2, 1.9, { no: 1, yon: -.4, yat: -.06, boy: .84 }); k('w_lamba', 'a0', 52, -.6, { yon: 0 }); k('w_lamba', 'a0', -50, -.5, { yon: 0 }); k('w_mercan', 'a0', -72, .0, { no: 0 }); k('w_mercan', 'a0', -22, .1, { no: 2 }); k('w_sutun', 'a0', 12, -.3, { no: 1 }); k('w_mercan', 'a0', 130, -.1, { no: 1, boy: .6 });
  /* a1: kemerli su kapısı, mozaik yıldız */
  k('w_kapi', 'a1', 0, -1.1, { yon: 0, boy: 1.05 }); k('w_sutun', 'a1', -46, -.3, { no: 0 }); k('w_sutun', 'a1', 44, -.3, { no: 1, yon: .4 }); k('w_mercan', 'a1', -64, -.2, { no: 0, boy: 1.2 }); k('w_mercan', 'a1', 62, .1, { no: 1, boy: 1.15 }); k('w_mercan', 'a1', 30, .0, { no: 2 }); k('w_lamba', 'a1', -28, -.6); k('w_mercan', 'a1', 150, -.1, { no: 0, boy: .55 }); k('w_mercan', 'a1', -140, -.1, { no: 1, boy: .55 });
  de('w_kule', 12.4, -19.4, -4.9, 1.9, { no: 1, yon: .5, yat: .07, boy: .95 }); de('w_kule', 28.8, -21.6, -5.0, 2.0, { no: 0, yon: -.2, yat: -.03 });
  /* a2: mercan bahçesi */
  k('w_mercan', 'a2', -34, .0, { no: 0, boy: 1.55 }); k('w_mercan', 'a2', -22, .5, { no: 2, boy: 1.6 }); k('w_mercan', 'a2', -10, .1, { no: 1, boy: 1.4 }); k('w_mercan', 'a2', 24, .1, { no: 0, boy: 1.3 }); k('w_mercan', 'a2', 34, .4, { no: 2, boy: 1.35 }); k('w_lamba', 'a2', 8, -.3); k('w_mercan', 'a2', 84, .0, { no: 1, boy: 1 }); k('w_mercan', 'a2', 128, .0, { no: 2, boy: .6 }); k('w_mercan', 'a2', -110, .0, { no: 0, boy: .7 }); k('w_sutun', 'a2', 100, -.2, { no: 1, boy: .9 }); de('w_kule', 47.6, -13.4, -5.4, 1.9, { no: 0, yon: .1, yat: .06, boy: .9 });
  /* a3: gülen deniz atı */
  k('w_denizati', 'a3', 7, -.9, { yon: -.05, boy: 1.08 }); k('w_sutun', 'a3', 46, -.2, { no: 0 }); k('w_lamba', 'a3', 33, -.4); k('w_mercan', 'a3', -44, .1, { no: 1, boy: 1.2 }); k('w_mercan', 'a3', 60, .1, { no: 0, boy: 1.2 }); k('w_mercan', 'a3', -4, .2, { no: 2, boy: 1.1 }); k('w_mercan', 'a3', 140, .0, { no: 1, boy: .6 }); de('w_kule', 74.6, -23.2, -4.8, 1.9, { no: 1, yon: -.5, yat: -.07 });
  /* g1: inci bahçesi */
  k('w_taht', 'g1', 24, .3, { yon: -.2, boy: .62 }); k('w_mercan', 'g1', -36, .1, { no: 2, boy: 1.3 }); k('w_mercan', 'g1', -62, .1, { no: 0, boy: 1.2 }); k('w_mercan', 'g1', 62, .1, { no: 1, boy: 1.1 }); k('w_lamba', 'g1', -10, .0); i(56, -31.5, 5, MOR, .55); i(56, -31, 3, TUR, .4);
  /* a4: çan kulesi ve dev çapa */
  k('w_cankule', 'a4', -32, -.9, { yon: .2, boy: 1.0 }); k('w_capa', 'a4', 27, .2, { yon: -.35, boy: .95 }); k('w_mercan', 'a4', -46, .0, { no: 1, boy: 1.25 }); k('w_mercan', 'a4', 10, .3, { no: 0, boy: 1.2 }); k('w_lamba', 'a4', -4, -.1); k('w_sutun', 'a4', 84, -.2, { no: 0, boy: .9 }); k('w_mercan', 'a4', 100, .0, { no: 2, boy: .8 }); k('w_mercan', 'a4', 150, .0, { no: 0, boy: .6 }); k('w_mercan', 'a4', -128, .0, { no: 1, boy: .65 }); de('w_kule', 80.4, -19.6, -4.8, 1.9, { no: 0, yon: .3, yat: .08, boy: .95 });
  /* fn: istiridye taht */
  k('w_taht', 'fn', 36, -.3, { yon: -.3, boy: 1.05 }); k('w_mercan', 'fn', -34, .0, { no: 0, boy: 1.1 }); k('w_mercan', 'fn', 72, .0, { no: 2, boy: 1.1 }); k('w_lamba', 'fn', 84, -.3); k('w_mercan', 'fn', 150, .0, { no: 1, boy: .6 }); de('w_kule', 118.4, -20.4, -4.8, 1.9, { no: 1, yon: -.4, yat: -.05, boy: .95 });
  /* a5: eğik büyük kule */
  de('w_kule', 97.4, -49.6, -4.4, 2.5, { no: 0, yon: .2, yat: .19, boy: 1.24 }); k('w_sutun', 'a5', -40, -.2, { no: 0 }); k('w_sutun', 'a5', 36, -.2, { no: 0 }); k('w_sutun', 'a5', -66, -.3, { no: 1 }); k('w_mercan', 'a5', -22, .1, { no: 0, boy: 1.35 }); k('w_mercan', 'a5', 18, .1, { no: 1, boy: 1.25 }); k('w_mercan', 'a5', 52, .1, { no: 2, boy: 1.2 }); k('w_lamba', 'a5', -8, -.3); k('w_mercan', 'a5', -140, .0, { no: 1, boy: .65 }); de('w_kule', 84.4, -45.6, -5.2, 1.9, { no: 1, yon: .5, yat: .05, boy: .92 });
  /* dev: iki yanda çan kuleleri; kuzeydeki 30×16 u boş */
  ko('w_cankule', 107.4, -57.6, { y: -.35, yon: .5, boy: .95, kati: 0 }); ko('w_cankule', 132.6, -57.6, { y: -.35, yon: -.5, boy: .95, kati: 0 }); DENIZDE.push([107.4, -57.6, 1.6], [132.6, -57.6, 1.6]); k('w_lamba', 'dev', 66, -.2); k('w_lamba', 'dev', -66, -.2); k('w_mercan', 'dev', 84, .1, { no: 0, boy: 1.1 }); k('w_mercan', 'dev', -84, .1, { no: 2, boy: 1.1 }); k('w_mercan', 'dev', 128, .1, { no: 1, boy: .7 }); k('w_mercan', 'dev', 156, .1, { no: 0, boy: .5 }); de('w_kule', 102.0, -66.4, -5.0, 1.9, { no: 1, yon: .4, yat: .05 }); de('w_kule', 138.0, -66.4, -5.0, 1.9, { no: 0, yon: -.4, yat: -.05 });
  /* yarı batmış kuleler: yalnız tepeleri sudan çıkar; güneyde kıyıdan uzak durur, hiçbir yeri örtmez */
  [[-9.6, 3.6, -8.6, 0, .16], [9.8, 5.6, -9.4, 1, -.18], [13.4, 7.4, -10.2, 0, .1], [31.6, 7.4, -9.0, 0, -.2], [29.4, 4.0, -10.6, 1, .12], [35.4, 14.2, -9.2, 1, .1], [55.6, 6.4, -9.0, 1, .2], [58.4, 4.0, -10.6, 0, -.1], [52.0, -9.6, -7.6, 0, .1], [75.4, 3.4, -9.0, 0, .17], [77.2, 6.6, -10.4, 1, -.1], [101.0, 3.8, -8.8, 1, -.18], [98.8, -15.2, -8.4, 0, .12], [100.4, -20.8, -9.8, 1, .1], [111.4, -26.6, -8.0, 1, -.14], [113.2, -31.6, -9.4, 0, .1], [111.2, -39.6, -8.8, 0, -.2], [100.8, -51.0, -8.2, 1, .1], [48.4, -31.0, -8.4, 1, -.15], [64.4, -28.2, -8.2, 0, .14], [70.6, -21.2, -8.8, 1, .1], [15.8, 5.6, -9.8, 1, .15], [86.0, 11.4, -9.4, 0, .12]].forEach((q, n) => de('w_kule', q[0], q[1], (q[3] ? -6.9 : -8.3) + (n * 7 % 5 - 2) * .22, q[3] ? 1.72 : 1.5, { no: q[3], yat: q[4], yon: (n % 5 - 2) * .3, boy: .92 }));
  /* yüksek taşlar */
  for (const a in KUR) KUR[a].forEach(q => { ko('w_kursu', q[0], q[1], { yon: 0, y: -.14, kati: 0 }); i(q[0], q[1], 2.8, GUN, .28, { hale: 0 }); });
  /* köprü dilimleri */
  const KP = KOPRU.map(q => { const dx = q[3] - q[0], dz = q[4] - q[1], L = hyp(dx, dz), n = Math.round(L / 2.02), yon = Math.atan2(dx, dz), Y = t => q[2] + (q[5] - q[2]) * t + sin(t * PI) * q[6] + .06; for (let j = 0; j < n; j++) { const t = (j + .5) / n, e = Math.atan2(Y((j + 1) / n) - Y(j / n), L / n); ko('w_kopru', q[0] + dx * t, q[1] + dz * t, { y: Y(t) - 1, yon, egik: -e, kati: 0, sz: L / n / 2.0 }); } return { nok: [[q[0], q[1], q[2]], [q[3], q[4], q[5]]], en: 4.4, kavis: q[6], tahta: 0 }; });
  /* geniş ışık havuzları */
  [['a0', '#ffd9a8', .34], ['a1', '#ffc8a8', .34], ['a2', '#ffd6a0', .34], ['a3', '#a8f0e0', .30], ['a4', '#ffd0a0', .34], ['fn', '#ffb8c8', .36], ['a5', '#e8b8ff', .32], ['dev', '#ffdca0', .34]].forEach(q => { const a = alan(q[0]); i(a.x - 1.5, a.z - 1, a.rx * 1.15, q[1], q[2], { hale: 0 }); });
  /* ---------- batık şehir: karadan uzak her yerde, derinde ---------- */
  const cizgiU = (x, z, a, b) => { const vx = b[0] - a[0], vz = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * vx + (z - a[1]) * vz) / (vx * vx + vz * vz))); return hyp(x - a[0] - vx * t, z - a[1] - vz * t); };
  function kara(x, z) { let m = 99; ALAN.forEach(a => { const h = hyp((x - a.x) / a.rx, (z - a.z) / a.rz); m = Math.min(m, (h - 1) * Math.min(a.rx, a.rz)); }); YOL.forEach(y => { for (let j = 0; j + 1 < y.nok.length; j++) m = Math.min(m, cizgiU(x, z, y.nok[j], y.nok[j + 1]) - y.en / 2); }); return m; }
  (() => { const r = MV.rasgele(29), A = 5.6; let n = 0; for (let z = -82; z < 22; z += A) for (let x = -16; x < 146; x += A) { const px = x + (r() - .5) * 2.6, pz = z + (r() - .5) * 2.6, no = Math.floor(r() * 4), d = kara(px, pz), y = -5.6 + r() * .9, q = r(); if (d < 3.3 || d > 17 || DENIZDE.some(o => hyp(o[0] - px, o[1] - pz) < 3.4)) continue; ko('w_batik', px, pz, { no, y, boy: 1.0 + r() * .35, yon: (q - .5) * .9, kati: 0 }); if (++n % 3 === 0) i(px, pz + 1, 3.2, '#ffc46a', .8, { y: -1.6 }); } })();
  /* minik ada: yol1'in kuzeyinde, kıpırdar */
  const ADA = { x: 33.4, z: -10.6 }; DENIZDE.push([ADA.x, ADA.z, 3.1]);

  /* ---------- harita ---------- */
  const MOZ = [[22, -6, 4.0, 0], [66, -8.6, 3.4, 1], [88, -1.6, 3.6, 0], [98, -35.6, 4.0, 1], [120, -58, 7.2, 2], [0, .2, 2.6, 3], [56, -30.8, 2.2, 3], [44, 5, 3.0, 3]];
  const HARITA = {
    tema: 'batik', tohum: 23, sinir: [-8, -68, 132, 14], alanlar: ALAN.concat([].concat(...Object.keys(KUR).map(a => KUR[a].map(q => ({ tur: 'elips', x: q[0], z: q[1], rx: 1.75, rz: 1.75, y: 1.1, dalga: 0 }))))), yollar: YOL, kopru: KP, delik: [],
    boya: { ana: ['#f3e2cb', '#e4cdc4'], leke: '#f4e6d2', yol: ['#f6deb4', '#ecc0a4'], kenar: '#c8dcd0', yamac: ['#2f6a86', '#7fb0b0'] }, dis: { tur: 'bosluk', y: -5, renk: '#14607a', renk2: '#2a8c9c', dudak: .8 }, delikTur: 'bosluk',
    temaEk: { yerUst: S.YER_UST, yerEk: S.yerEk(MOZ), ort: '#fff0e2', golge: '#8078b8', golge2: '#8a7cbc', sis: '#14607a', sis2: '#2a8c9c', sisY: [-1, -8.6], parla: '#ffe6c8', murekkep: '#35265c', isikRenk: '#ffd9a0', isikGuc: .62, haleGuc: .5, benek: .30, huzme: 0, huzmeRenk: '#ffd0a4', huzmeGuc: .09, su: ['#3fd0cf', '#1f7fa8', '#fff4e4'], odak: .10,
      p: { kaya1: '#5a7f9a', kaya2: '#d8c4c0', kayaUst: '#5cae9c', kayaUst2: '#b4e6b8', ot: ['#3f948c', '#c4ecac'], egrelti: ['#3f948c', '#c4ecac'], govde1: '#8a5a5c', govde2: '#e0b48c', yaprak: ['#3c9c8c', '#b4e8a4'], cicek: ['#ff9ab0', '#fff0c8', '#c8a4ff'], mantar: [['#e8687c', '#ffd0b8']], tas1: '#c398ac', tas2: '#fff0de', altin: '#f0b040', altin2: '#ffe6a0', yoltas1: '#d8b4a4', yoltas2: '#fff0d8', yosun: '#a8c4b4', yosun2: '#c8dcc0', dokuntu: ['#ff9a8c', '#fff0dc', '#b08af0', '#7fd8cc'] } },
    koy: KOY, isiklar: ISIK, acik: [[DV.x, DV.z, 8.8], [22, -6, 6], [44, 5, 5], [66, -9, 6], [88, -2, 6], [98, -36, 6], [108, -14, 3.4]],
    leke: [{ tur: 'cakil', sik: .02, boy: [.7, 1.1] }, { tur: 'yosun', sik: .03, boy: [1.4, 2.2], d: [-1.6, -.3], yol: .3 }], toz: [{ tur: 'isik', renk: '#fff0d0', renk2: '#bff6ff', sayi: 44, boy: .055, hiz: [.18, .10, .03] }],
    serp: [{ tur: ['w_mercan', 'kaya', 'w_mercan'], sik: .10, d: [-.5, .4], boy: [.55, .95], ara: 1.2, kati: 0, duz: 0, yol: .6, alcak: 'w_ot' }, { tur: ['w_ot'], sik: .42, d: [-1.0, .35], boy: [.6, 1.0], ara: .4, kati: 0, duz: 0, yol: .3, oba: .42 }, { tur: ['w_minik'], sik: .12, d: [-1.8, .2], boy: [.8, 1.2], ara: .5, kati: 0 }, { tur: 'cakil', sik: .16, d: [-1.2, .5], boy: [.7, 1.2], kati: 0, duz: 0 }],
    huzme: [[-6, -9, 1.6, 8], [5, -7, 1.4, 8], [16, -13.6, 1.8, 9], [27, -14, 1.5, 8], [40, -4, 1.8, 9], [49, -4, 1.4, 8], [71, -17.4, 1.9, 9], [83, -11, 1.7, 9], [94, -10.6, 1.5, 8], [110, -20, 1.8, 8], [92, -44.4, 1.8, 9], [103, -44.4, 1.6, 9], [56, -36.4, 1.9, 8], [111, -67, 2, 9], [129, -67, 2, 9]]
  };
  /* güneyde kalıp oynanan yeri örtecek yüksek süs: alçağıyla değişir (kaydı BILGI'de) */
  const BOY = { w_kule: [12.4, 1.8], w_kapi: [6.2, 4.2], w_cankule: [8.4, 1.5], w_taht: [2.7, 1.9], w_denizati: [5, 1.2], w_kayik: [5, 2.4], w_capa: [3.6, 1.4], w_sutun: [3.3, .6], w_lamba: [2.3, .4], w_mercan: [1.5, .6] }, ATLA = [];
  const icer = (x, z) => ALAN.some(a => hyp((x - a.x) / (a.rx - .4), (z - a.z) / (a.rz - .4)) < 1) || YOL.some(y => { for (let j = 0; j + 1 < y.nok.length; j++) if (cizgiU(x, z, y.nok[j], y.nok[j + 1]) < y.en / 2 - .3) return true; return false; }) || KOPRU.some(q => cizgiU(x, z, [q[0], q[1]], [q[3], q[4]]) < 1.9);
  HARITA.koy = KOY.filter(e => { const q = BOY[e[0]]; if (!q || e[0] === 'w_kapi') return true; const s = e[3].boy || 1, y0 = e[3].y ?? 0, H = (q[0] * s + Math.min(0, y0) - .35) * .74, w = q[1] * s * .6; let n = 0; for (let d = .4; d < H; d += .3) if (icer(e[1] - w, e[2] - d) || icer(e[1] + w, e[2] - d)) n += .3; if (n <= .9) return true; ATLA.push(e[0] + ' ' + e[1].toFixed(0) + ',' + e[2].toFixed(0) + ' ' + n.toFixed(1)); return false; });

  /* ---------- oyun ---------- */
  const G = { hal: 0, bek: 9, t: 0, z: 0, ad: null, a: null, is: [], islak: new Set(), n: 0, ex: 0, el: null };
  let deniz = null, sis = null, dl = null, ada = null, yavru = null, engel = null, kuru = 0, kuruyor = false, gizli = 0, alt = 0, altin = false, canD = 0, T = 0, no = 0, gom = null;
  const yum = MV.yum, atla = () => !!(KAYIP.bayrak && KAYIP.bayrak.atla), YP = { x: 57.6, z: -32.2 };
  function sisListe() { const L = []; const h = (ad, n, guc, dis, R0) => { const a = alan(ad), r = MV.rasgele(ad.length * 31 + a.x | 0); for (let j = 0; j < n; j++) { const q = (j + r() * .6) / n * 2 * PI; L.push([a.x + cos(q) * (a.rx + dis), a.z + sin(q) * (a.rz + dis), R0 * (.8 + r() * .5), guc * (.75 + r() * .4), .35 + a.y + r() * .4]); } }; h('a3', 3, .35, .8, 2.6); h('a4', 4, .45, .8, 2.8); h('fn', 2, .5, .6, 2.4); h('a5', 6, .75, .6, 3.0); h('dev', 9, 1.0, .9, 3.2); [[105.6, -45.4], [111.6, -46.6], [107, -52]].forEach(q => L.push([q[0], q[1], 2.8, .9, .7])); return L; }

  BOLUM.tanim('batik', {
    sira: 2, yoldas: 'bilbo', dev: 'ada', muzik: 'batik', hava: 'kabarcik', renk: { perde: '#14607a', gok: '#14607a', isik: '#ffe6d0', golge: '#4a3a7c' },
    harita: HARITA, basla: { x: -1.6, z: 1.0, yon: PI / 2 }, devAlani: DV,
    yol: [{ x: 33.4, z: -1.6, r: 3.2, n: 1, cx: 33.6, cz: -5.6 }, { x: 77, z: -6, r: 3.2, n: 2 }, { x: 107.4, z: -45.0, r: 3.2, n: 3 }],
    alanlar: [
      { ad: 'a0', x: 1.2, z: .4, r: 2.4, dalga: [[['salyan', 1]]] },
      { ad: 'a1', x: 22, z: -6, r: 6.2, dalga: [[['salyan', 1]], [['salyan', 3]], [['salyan', 4]]] },
      { ad: 'a2', x: 44, z: 5, r: 6.2, dalga: [[['baloncu', 1]], [['salyan', 2], ['baloncu', 1]], [['salyan', 2], ['baloncu', 2]]] },
      { ad: 'a3', x: 66, z: -9, r: 6.4, dalga: [[['kiskac', 1]], [['baloncu', 2], ['kiskac', 1]], [['salyan', 2], ['kiskac', 2]]] },
      { ad: 'a4', x: 88, z: -2, r: 6.8, dalga: [[['salyan', 3], ['kiskac', 1]], [['baloncu', 2], ['balonbalik', 2]], [['salyan', 2], ['baloncu', 1], ['kiskac', 1], ['balonbalik', 1]]] },
      { ad: 'fn', x: 108, z: -14, r: 4.0, dinlen: true },
      { ad: 'a5', x: 98, z: -36, r: 6.4, dalga: [[['baloncu', 2], ['kiskac', 2]], [['salyan', 3], ['balonbalik', 1]]], seckin: 'salyan' }],
    sandiklar: [{ x: 70.6, z: -13.2, tur: 'tahta' }, { x: 53.6, z: -33.0, tur: 'gizli' }, { x: 92.6, z: -40.2, tur: 'gumus' }],
    comlekler: [[3.4, 2.4], [4.2, 1.7], [-3.4, -2.4], [16.6, -9.8], [17.4, -10.5], [28.0, -2.0], [37.6, 6.2], [50.0, 3.2], [50.6, 4.1], [60.2, -12.6], [72.6, -5.6], [81.0, -6.8], [95.4, -3.0], [96.0, -2.2], [111.6, -11.8], [92.0, -32.0], [92.8, -31.2], [103.8, -39.4], [113.2, -54.0], [126.8, -54.0]],
    fenerler: [[104.8, -15.4]],
    async kur(b) {
      Object.assign(G, { hal: 0, bek: 9, t: 0, ad: null, a: null, n: 0, el: null }); G.is.length = 0; G.islak.clear(); kuru = 0; kuruyor = false; gizli = 0; alt = 0; altin = false; canD = 0; T = 0; const no_ = ++no;
      deniz = S.denizKur(b, { y: DY, nesne: DENIZDE, yol: GIZ }); await MV.nefes(0); if (no_ !== no) return;
      S.balikKur(b, [[12, 9, 3.4], [33, 12, 3.8], [56, 8, 3.4], [38, -20, 4], [70, 6, 3.4], [90, 14, 3.6], [100, 2, 3], [86, -24, 4], [112, -28, 3.6], [90, -52, 3.4], [120, -44, 3.2], [46, -26, 3.4], [-12, 4, 3.4]]); sis = S.sisKur(b, sisListe()); dl = S.dalgaKur(b, 25);
      ada = DUNYA.nesne('w_ada'); ada.position.set(ADA.x, DY - .1, ADA.z); b.grup.add(ada); yavru = DUNYA.nesne('w_yavru'); yavru.position.set(YP.x, DUNYA.y(YP.x, YP.z), YP.z); yavru.scale.setScalar(1.15); b.grup.add(yavru); await MV.nefes(0); if (no_ !== no) return;
      [[39.0, -.9], [71.6, -4.2], [79.6, .2], [96.4, .8], [92.8, -37.6]].forEach(q => S.canKoy({ x: q[0], z: q[1], grup: b.grup, vurunca: cekil }));
      engel = DUNYA.engel({ x: 62.6, z: -17.2, en: 4.2, der: 1.4, yon: .35 }, { alcak: true });     // su çekilene dek kapalı
    },
    guncelle(b, dt) {
      if (!deniz) return; T += dt; ada.position.y = DY - .1 + .10 * sin(T * .7) + .16 * Math.max(0, sin(T * .23)) ** 8; ada.rotation.z = .028 * sin(T * .5); ada.rotation.x = .02 * sin(T * .37 + 1);
      if (kuruyor && kuru < 1) { kuru = Math.min(1, kuru + dt / 3); deniz.uKuru.value = yum(0, 1, kuru); if (kuru >= 1 && engel) engel.ac(true); }
      yavruAdim(b, dt); gomuluAdim(b, dt); if (b.kamT > 0 && (b.kamT -= dt) <= 0 && window.KAMERA) KAMERA.cerceve(null);
      if (altin && alt < 1) { alt = Math.min(1, alt + dt / 2.5); const q = yum(0, 1, alt); sis.uAlt.value = q; deniz.uAlt.value = q; }
      gelgit(b, dt);
      if (!canD && window.DERS && b.evre === 'savas' && b.alan === 'a3' && b.dalgaNo > 1 && (DUSMAN.canli || []).length) { const c = S.canlar[1]; if (c && c.n) canD = 1; else if (c && DERS.ver({ ad: 'can', soz: 'can_ders', yer: () => c, halka: 1.2, bekle: true, sn: 12, ok: () => c.n > 0 })) canD = 1; }
    },
    alanBasla(b, ad) { if (KUR[ad]) { G.ad = ad; G.a = alan(ad); G.bek = ad === 'a2' ? 9 : 8; G.hal = 0; } },
    alanBitti(b, ad) {
      if (G.ad === ad && !G.hal) G.ad = null;
      if (ad === 'a3' && !kuruyor) { kuruyor = true; if (window.SES) SES.cal('su', { guc: .8 }); if (window.KAMERA && KAMERA.cerceve && !atla()) { KAMERA.cerceve({ x: 60.8, z: -21, boy: 11, sure: .9 }); b.kamT = 2.8; } if (window.ISARET) ISARET.goster({ tur: 'halka', x: 63.2, z: -15.6, r: 1.1, anlam: 'deger', sure: 9 }); }
    },
    bosalt() { no++; G.is.forEach(q => q.bitir(true)); G.is.length = 0; if (G.el) G.el.bitir(); G.el = null; if (deniz) deniz.uH.value.dispose(); S.temizle(); deniz = sis = dl = ada = yavru = engel = null; if (gom && gom.il) gom.il.kaldir(); gom = null; G.ad = null; },
    bilgi() { return { gelgit: G.n, kuru: +kuru.toFixed(2), can: S.canlar.map(c => c.n) }; }
  });
  OLAY.on('uyanis', v => { if (deniz && v && (!v.diyar || v.diyar === 'batik')) altin = true; });

  /* gizli köşenin sürprizi: yavru kaplumbağa seni görünce zıplar, el sallar gibi sallanır */
  function yavruAdim(b, dt) { const O = OYUNCU, m = hyp(O.x - YP.x, O.z - YP.z), y = DUNYA.y(YP.x, YP.z); if (m < 4.6) { if (!gizli) { gizli = .01; if (window.SES) SES.cal('minik', { x: YP.x }); if (window.EFEKT) EFEKT.altin ? EFEKT.altin({ x: YP.x, y: y + .8, z: YP.z }, { n: 10 }) : 0; b.soyle('gizli1'); } gizli += dt; const a = Math.atan2(O.x - YP.x, O.z - YP.z), f = Math.atan2(sin(a - yavru.rotation.y), cos(a - yavru.rotation.y)); yavru.rotation.y += f * Math.min(1, dt * 5); yavru.position.y = y + Math.abs(sin(gizli * 5)) * .42 * Math.exp(-Math.max(0, gizli - 2.4)); yavru.rotation.z = .14 * sin(gizli * 7); } else { yavru.position.y = y; yavru.rotation.z = .03 * sin(T * 1.3); } }

  /* gizli köşenin sandığı kuma gömülü: Bilbo koklar, kazar, sandık kumdan yükselir. Bilbo gecikirse Feza sandığa varınca kendiliğinden çıkar */
  function gomuluAdim(b, dt) {
    const c = b.sandiklar && b.sandiklar[1]; if (!c || !c.grup) return;
    if (!gom) { gom = { y: c.grup.position.y, u: c.acik ? 1 : 0, kaz: !!c.acik, il: null }; if (!gom.kaz && window.YOLDAS && YOLDAS.ilgi) { SAVAS.yakin(c.x, c.z, 1, 'nesne').forEach(v => { if (v.tur === 'sandik') v._yoldas = true; }); gom.il = YOLDAS.ilgi({ x: c.x, z: c.z, r: .8, gomulu: true, bitti: () => !gom || gom.kaz, ac: gomCik }); } }
    if (!gom.kaz && (c.acik || hyp(OYUNCU.x - c.x, OYUNCU.z - c.z) < 1.7)) gomCik();
    if (gom.kaz && gom.u < 1) gom.u = Math.min(1, gom.u + dt / .55);
    const q = gom.u, k = 1 - q; c.grup.position.y = gom.y - .62 * k * k + .3 * sin(q * PI) * q;
  }
  function gomCik() { if (!gom || gom.kaz) return; gom.kaz = true; if (window.SES) SES.cal('minik'); if (window.EFEKT && EFEKT.altin) EFEKT.altin({ x: 53.6, y: gom.y + .5, z: -33 }, { n: 12 }); }

  /* ---------- gelgit: 22 sn'de bir; 2,5 sn uyarı (yüksek taşlarda altın halka) → dalga → çekilme. Kalp gitmez, yalnız iter ---------- */
  const yuksek = o => KUR[G.ad].some(q => hyp(o.x - q[0], o.z - q[1]) < 1.95);
  function temizIs() { G.is.forEach(q => q.bitir()); G.is.length = 0; if (G.el) { G.el.bitir(); G.el = null; } }
  function cekil() { if (G.hal === 1 || G.hal === 2) { G.hal = 4; G.t = 0; temizIs(); if (window.SES) SES.cal('su', { guc: .8 }); } else if (!G.hal) G.bek = Math.max(G.bek, 12); }   // çan dalgayı geri gönderir
  function gelgit(b, dt) {
    if (!G.ad || !dl) return; const a = G.a, O = OYUNCU, d = dl.dalga, f = dl.film, u = dl.u; G.t += dt;
    if (!G.hal) { if (b.evre !== 'savas') { G.ad = null; return; } if (window.DERS && window.DERS.mesgul) G.bek = Math.max(G.bek, 1); if ((G.bek -= dt) <= 0) {
      G.hal = 1; G.t = 0; G.n++; G.z = a.z - a.rz - 8; if (window.SES) { SES.cal('dalga', { guc: .7 }); SES.cal('uyari', { guc: .6 }); } if (window.ISARET) KUR[G.ad].forEach(q => G.is.push(ISARET.goster({ tur: 'halka', x: q[0], z: q[1], r: 1.75, anlam: 'git' })));
      if (window.YOLDAS && YOLDAS.emir) { let en = 1e9, s = null; KUR[G.ad].forEach(q => { const m = hyp(q[0] - O.x, q[1] - O.z); if (m < en) { en = m; s = q; } }); YOLDAS.emir('uyar', { x: s[0] + .8, z: s[1] - .5, sure: 2.4 }); }
      if (G.n <= 2 && !atla()) { b.soyle('gelgit_ders'); let en = 1e9, s = null; KUR[G.ad].forEach(q => { const m = hyp(q[0] - O.x, q[1] - O.z); if (m < en) { en = m; s = q; } }); if (window.ISARET && ISARET.el) G.el = ISARET.el(O.x, O.z, { tur: 'yuru', hedef: { x: s[0], z: s[1] }, sure: 6 }); }
    } return; }
    if (G.hal < 3 && G.el) { if (yuksek(O)) { G.el.bitir(); G.el = null; } else { const m = G.el; m.x = O.x + (m.hedef.x - O.x) * .2; m.z = O.z + (m.hedef.z - O.z) * .2; } }
    if (G.hal === 1) { const q = yum(.6, 2.5, G.t); G.z = a.z - a.rz - 7.5 + 3.2 * q; d.visible = G.t > .6; d.position.set(a.x, DY + .1, G.z); d.material.uniforms.uB.value = .15 + .85 * q; if (G.t >= 2.5) { G.hal = 2; G.t = 0; G.islak.clear(); f.visible = true; f.position.set(a.x, a.y + .07, a.z); f.scale.set(a.rx * 2 + 4, 1, a.rz * 2 + 4); u.uM.value.set(a.x, a.z, a.rx, a.rz); u.uP.value = 1; if (window.KAMERA && KAMERA.it) KAMERA.it(4, .18); if (window.SES) SES.cal('dalga', { guc: 1 }); } return; }
    if (G.hal === 2) {
      G.z += 7.4 * dt; const on = G.z + .9; u.uZ.value = on; d.position.set(a.x, Math.max(DY + .1, G.z > a.z - a.rz - .6 ? a.y - .04 : DY + .1), G.z); d.material.uniforms.uB.value = 1 - yum(a.z + a.rz - 1.5, a.z + a.rz + 2.6, G.z);
      if ((G.ex -= dt) <= 0 && window.EFEKT) { G.ex = .16; P.x = a.x + (MV.rnd() - .5) * a.rx * 1.8; P.z = on; P.y = a.y + .3; EFEKT.patla(P, { tur: 'su', n: 2, boy: .3 }); }
      if (!G.islak.has(O) && on > O.z - .3 && on < O.z + 1.6) { G.islak.add(O); if (hyp((O.x - a.x) / (a.rx + 1.5), (O.z - a.z) / (a.rz + 1.5)) < 1) { P.x = O.x; P.y = O.y + .6; P.z = O.z; if (yuksek(O)) { P.z -= 1.4; EFEKT.patla(P, { tur: 'su', n: 10, boy: .6 }); } else if (O.durum === 'serbest' || O.durum === 'vurus') { const q = DUNYA.yakinBos(O.x, Math.min(O.z + 4, a.z + a.rz - .9), .5); EFEKT.patla(P, { tur: 'su', n: 14, boy: .7 }); if (window.SES) SES.cal('su', { guc: .8 }); O.tasi && O.tasi({ x: q.x, z: q.z, yay: .5, sn: .62 }); } } }
      const L = DUSMAN.canli || []; for (let j = L.length; j--;) { const e = L[j]; if (G.islak.has(e) || on < e.z - .3 || on > e.z + 2.2 || e.durum === 'dogus' || e.durum === 'yenildi') continue; G.islak.add(e); if (yuksek(e) || (e.ucusY || 0) > 1.6) continue; P.x = e.x; P.y = (e.y || 0) + .5; P.z = e.z; EFEKT.patla(P, { tur: 'su', n: 8, boy: .55 }); e.sersemlet && e.sersemlet(2); e.iz = (e.iz || 0) + 5; }
      if (G.z > a.z + a.rz + 2.8) { G.hal = 3; G.t = 0; d.visible = false; temizIs(); } return;
    }
    if (G.hal === 4) { G.z -= 9 * dt; u.uZ.value = G.z + .9; d.position.z = G.z; d.material.uniforms.uB.value = Math.max(0, 1 - G.t / .9); u.uP.value = Math.max(0, 1 - G.t / 1.1); if (G.t > 1.1) { d.visible = f.visible = false; G.hal = 0; G.bek = 22; } return; }
    u.uP.value = Math.max(0, 1 - G.t / 2.2); if (G.t > 2.2) { f.visible = false; G.hal = 0; G.bek = 17; }
  }
  BATIK.HARITA = HARITA; BATIK.atla = ATLA;
})();
