/* 3. diyar: ALTIN BOZKIR. Tek büyük çayır (a1-a4 istenen sırayla), rüzgâr yolları, hortumcuklar, taş kahraman ve taş atlar. Sahibi: b_bozkir. Nesneler: src/dekor_bozkir.js */
(function () {
  'use strict';
  var PI = Math.PI, sin = Math.sin, cos = Math.cos, OGE = window.ZEMIN && ZEMIN.oge && ZEMIN.oge.bozkir;
  /* ---------- yer ---------- */
  var ALAN = [
    { ad: 'cayir', tur: 'elips', x: 0, z: -41, rx: 31, rz: 27, y: .4, dalga: .8 }, { ad: 'a0', tur: 'elips', x: 0, z: 0, rx: 8, rz: 6, y: 0, dalga: .5, patika: 2.2 },
    { ad: 'a1', tur: 'elips', x: -17, z: -28, rx: 6.8, rz: 6.6, y: .4, dalga: .5, patika: 1.1 }, { ad: 'a2', tur: 'elips', x: 16, z: -30, rx: 6.8, rz: 6.6, y: .4, dalga: .5, patika: 1.1 }, { ad: 'a3', tur: 'elips', x: -15, z: -54, rx: 6.8, rz: 6.6, y: .4, dalga: .5, patika: 1.1 }, { ad: 'a4', tur: 'elips', x: 16, z: -55, rx: 6.8, rz: 6.6, y: .4, dalga: .5, patika: 1.1 },
    { ad: 'g1', tur: 'elips', x: 37, z: -66, rx: 5, rz: 4.5, y: .4, dalga: .35, patika: 1.6 }, { ad: 'fn', tur: 'elips', x: 0, z: -76, rx: 6, rz: 5, y: .8, dalga: .35, patika: 1.4 }, { ad: 'a5', tur: 'elips', x: 0, z: -94, rx: 9.6, rz: 7.2, y: 1.4, dalga: .5, patika: 1.7 },
    { ad: 'dev', tur: 'elips', x: 0, z: -119, rx: 10.4, rz: 10, y: 1.4, dalga: .15, patika: .9 }, { ad: 'beden', tur: 'elips', x: 0, z: -139, rx: 17, rz: 8.6, y: 1.4, dalga: .3, gizli: true }
  ];
  var DV = { x: 0, z: -119, r: 8.5 };
  function alan(ad) { for (var i = 0; i < ALAN.length; i++) if (ALAN[i].ad === ad) return ALAN[i]; }
  var KOY = [], ISIK = [], SIC = '#ffd080', PEM = '#ff9a7a', MAV = '#a8d8ff', GUN = '#fff0b0';
  /* k(tür, alan, saat yönünde derece (0 kuzey, 90 doğu), kenardan dışarı u, seçenek) */
  function k(tur, ad, der, d, o) { var a = alan(ad), q = der * PI / 180, s = sin(q), c = cos(q), R = 1 / Math.hypot(s / a.rx, c / a.rz) + d; KOY.push([tur, a.x + s * R, a.z - c * R, Object.assign({ yon: -q * .7 * (c > -.2 ? 1 : -1) }, o)]); }
  function n(tur, x, z, o) { KOY.push([tur, x, z, Object.assign({ yon: 0 }, o)]); }
  function i(x, z, r, renk, guc) { ISIK.push({ x: x, z: z, r: r, renk: renk, guc: guc, hale: 0 }); }
  var RY = -.18; // bayraklar hep aynı yöne uçar (yel yolu yönü)

  /* a0: göç yolu; kervan ve ilk bayrak */
  k('z_araba', 'a0', -58, 1.6, { yon: .35 }); k('z_bayrak', 'a0', 34, .5, { no: 0, yon: RY }); k('z_balya', 'a0', 84, .8, { no: 1, yon: .4 }); k('z_tas', 'a0', -22, .9, { no: 1, yon: .2, boy: .9 }); k('z_agac', 'a0', 62, 3.2, { no: 0, yon: .1 }); k('z_gelincik', 'a0', 60, .3, { boy: 1.3 }); k('z_gelincik', 'a0', 72, .1, { boy: 1.1 }); k('z_gelincik', 'a0', -86, .3, { boy: 1.2 }); i(-1, -1, 6, GUN, .45);
  /* çayırın ortası: ottan beline kadar çıkmış taş kahraman (yol1 çizimi buradan) */
  n('z_kahraman', 0, -36.9, { boy: 1.1 }); [[-3.4, -35.4], [3.5, -35.2], [-4.2, -36.6], [4.3, -36.8], [-3.7, -38.2], [3.9, -38.4], [-5.2, -35.2], [5.3, -35.6]].forEach(function (q, m) { n('z_gelincik', q[0], q[1], { boy: 1.15 + (m % 3) * .15 }); }); i(0, -35, 5.5, GUN, .75); i(0, -33, 5, SIC, .4);
  /* a1: taş çember, hasat sarmalı */
  [[-26, 0], [-4, 1], [18, 0], [42, 1], [-88, 1]].forEach(function (q) { k('z_tas', 'a1', q[0], .5, { no: q[1], boy: 1.12, yon: -q[0] * PI / 180 * .5 }); }); k('z_bayrak', 'a1', 100, .7, { no: 1, yon: RY }); k('z_gelincik', 'a1', -30, .1, { boy: 1.2 }); k('z_gelincik', 'a1', 24, .1, { boy: 1.1 }); k('z_agac', 'a1', -96, 2.0, { no: 1, yon: .2 }); i(-17, -28, 7, GUN, .5); i(-17, -34.6, 4, SIC, .55);
  /* a2: gelincik tarlası ve göçebe çadırı */
  k('z_cadir', 'a2', 24, 2.3, { yon: -.45, boy: 1.12 }); k('z_can', 'a2', 78, .7, { no: 0, yon: .1 }); k('z_balya', 'a2', 52, .9, { no: 0, yon: -.8 }); k('z_araba', 'a2', 98, 2.0, { yon: -.9, boy: .9 }); [-6, 6, 14, -40, -52, 52, 80].forEach(function (d, m) { k('z_gelincik', 'a2', d, .2 + (m % 2) * .5, { boy: 1.2 + (m % 3) * .2 }); }); i(16, -30, 7, '#ffd8a8', .5); i(18.6, -36.8, 4.4, PEM, .75);
  /* a3: uzanmış taş el (sandık avucunda) ve rüzgâr çanları */
  n('z_el', -15.4, -62.2, { yon: .12, boy: 1.1 }); k('z_can', 'a3', -44, .8, { no: 1, yon: .2 }); k('z_can', 'a3', 46, .9, { no: 0, yon: -.2 }); k('z_tas', 'a3', -78, .7, { no: 0, yon: .5 }); k('z_gelincik', 'a3', -20, .3, { boy: 1.2 }); k('z_gelincik', 'a3', 26, .3, { boy: 1.1 }); k('z_gelincik', 'a3', 70, .3, { boy: 1.2 }); i(-15, -54, 7, GUN, .45); i(-15.4, -62, 4.6, '#ffe8a0', .8);
  /* a4: devrilmiş baş, hasat yeri */
  k('z_bas', 'a4', -6, 2.7, { yon: .1, boy: .95 }); k('z_balya', 'a4', 34, 1.0, { no: 1, yon: -.3 }); k('z_balya', 'a4', 96, 1.0, { no: 0, yon: -1.0 }); k('z_bayrak', 'a4', 62, .8, { no: 0, yon: RY }); k('z_gelincik', 'a4', -34, .3, { boy: 1.3 }); k('z_gelincik', 'a4', 16, .3, { boy: 1.2 });  i(16, -55, 7, GUN, .45); i(15, -63.6, 4.6, SIC, .7);
  /* her alanın kendi çiçek kuşağı: a1 ak-krem, a2 gelincik, a3 mavi peygamber çiçeği, a4 ve ötesi ayçiçeği */
  function kusak(ad, tur, adim, o) { for (var d = 8, m = 0; d < 360; d += adim, m++) { if (o.yalniz && !o.yalniz(d)) continue; k(tur, ad, d + (m * 7 % 5), -.35 + (m * 5 % 7) * .16, { no: m, boy: o.boy * (.85 + (m * 3 % 5) * .08), kati: 0, renk: o.renk ? o.renk[m % o.renk.length] : null, yon: tur === 'z_aycicek' ? ((m * 5 % 7) - 3) * .07 : m * 1.7 }); } }
  var KUZEY = function (d) { return d < 100 || d > 260; };
  kusak('a1', 'cicek', 11, { boy: 1.5, renk: ['#fff8ec', '#ffffff', '#ffe9b0'] }); kusak('a2', 'z_gelincik', 12, { boy: 1.35 }); kusak('a3', 'cicek', 9, { boy: 1.6, renk: ['#7fa4ff', '#a4c0ff', '#8f94ff'] }); kusak('a4', 'z_aycicek', 17, { boy: 1.05, yalniz: KUZEY }); kusak('a4', 'cicek', 14, { boy: 1.4, renk: ['#fff8ec', '#ffb070'] }); kusak('fn', 'z_aycicek', 22, { boy: 1.05, yalniz: KUZEY }); kusak('a5', 'z_aycicek', 16, { boy: 1.1, yalniz: KUZEY }); kusak('a5', 'z_gelincik', 15, { boy: 1.2 }); kusak('dev', 'cicek', 9, { boy: 1.5, renk: ['#fff8ec', '#a4c0ff', '#ffc0a0'], yalniz: function (d) { return d > 40 && d < 320; } }); kusak('g1', 'cicek', 14, { boy: 1.5, renk: ['#a4c0ff', '#e0c8ff'] }); kusak('a0', 'z_aycicek', 24, { boy: 1, yalniz: KUZEY });
  /* gölet: kervanın su başı */
  [[-6.6, -.4], [6.2, .6], [-4.4, -2.7], [4.9, -2.4]].forEach(function (q, m) { n('kaya', 21.4 + q[0] * .72, -45 + q[1], { boy: .5 + m * .07, kati: 0 }); });
  /* g1: gizli köşe. Ottan bir yavru at heykeli */
  k('z_at', 'g1', 8, 2.0, { yon: -.2, boy: .62 }); k('z_can', 'g1', -58, .6, { no: 1, yon: .3 }); [-24, 34, 60, -84].forEach(function (d) { k('z_gelincik', 'g1', d, .2, { boy: 1.35 }); }); i(37, -66.6, 5, MAV, .7); i(37, -70, 3.6, SIC, .7);
  /* çıkış ve fn: iki yanda taş atlar, dinlenme feneri */
  n('z_at', 6.4, -80.6, { yon: -.4, boy: 1.0 }); n('z_at', -6.2, -80.8, { yon: .4, boy: 1.0 }); k('z_agac', 'fn', -78, 2.4, { no: 0, yon: .2 }); k('z_gelincik', 'fn', 40, .2, { boy: 1.3 }); k('z_gelincik', 'fn', -34, .2, { boy: 1.2 }); k('z_balya', 'fn', 62, .5, { no: 0, yon: -.6 }); i(0, -76, 6, SIC, .75);
  /* a5: atlı kahramanların bekçi yeri */
  k('z_kahraman', 'a5', -34, 1.7, { yon: .35, boy: .92 }); k('z_kahraman', 'a5', 34, 1.7, { yon: -.35, boy: .92 }); k('z_bayrak', 'a5', -66, .7, { no: 0, yon: RY }); k('z_bayrak', 'a5', 60, .7, { no: 1, yon: RY }); k('z_tas', 'a5', -88, .8, { no: 0, yon: .6 }); k('z_tas', 'a5', 86, .8, { no: 1, yon: -.6 }); k('z_gelincik', 'a5', -24, .3, { boy: 1.3 }); k('z_gelincik', 'a5', 25, .3, { boy: 1.3 }); k('z_gelincik', 'a5', 60, .3, { boy: 1.1 }); i(0, -94, 8.5, GUN, .5); i(-7.4, -100.4, 4, SIC, .6); i(7.4, -100.4, 4, SIC, .6);
  /* dev: açık çayır; kuzeyi boş, yanlarda iki büyük taş at, güneyde alçak ot */
  n('z_at', 13.8, -123.4, { yon: -.75, boy: 1.05 }); n('z_at', -13.8, -123.4, { yon: .75, boy: 1.05 }); [[-13.2, -112.6], [13.2, -112.6]].forEach(function (q, m) { n('z_bayrak', q[0], q[1], { no: m, yon: RY }); }); [[-12.2, -118], [12.2, -118.4], [-12.6, -125.4], [12.5, -125.8], [-11.5, -127.3]].forEach(function (q) { n('z_gelincik', q[0], q[1], { boy: 1.3 }); }); i(0, -119, 10, GUN, .55); i(0, -133, 9, '#c8b8ff', .3);

  [['a0', '#8c8470'], ['a1', '#8e8668'], ['a2', '#9a8476'], ['a3', '#80887c'], ['a4', '#90806a'], ['g1', '#7c84a0'], ['fn', '#94826c'], ['a5', '#928070'], ['dev', '#868088']].forEach(function (q) { alan(q[0]).ton = q[1]; });

  /* yel yolları: bir düzende, rüzgârın yönünde (batıdan doğuya) ve kuzeye çıkan */
  var YEL = [{ nok: [[-12, -38.6], [-7.5, -34.6], [-2, -32.4], [3.5, -32.6], [8.4, -31.4]], en: 2.6 }, { nok: [[-9, -57.4], [-4, -60.6], [1.5, -61.2], [6.5, -58.8], [9.6, -56.6]], en: 2.6 }, { nok: [[11.4, -35.4], [10.2, -39.6], [10.6, -44.4], [12.6, -49.4]], en: 2.4 }, { nok: [[0, -80.4], [1.2, -83.6], [.4, -88]], en: 2.6 }];

  var HARITA = {
    tema: 'bozkir', tohum: 33, sinir: [-33, -138, 43, 7], alanlar: ALAN.map(function (a) { return Object.assign({}, a); }),
    yollar: [{ nok: [[0, 1], [.6, -6], [-.8, -12], [0, -20], [0, -30]], en: 4.4 }, { nok: [[0, -20], [-5, -24.5], [-10, -26.6], [-17, -28]], en: 4.2 }, { nok: [[0, -20], [5, -25], [9.6, -28.2], [16, -30]], en: 4.2 }, { nok: [[-10, -30.6], [-4.8, -31.8], [4, -32], [10, -31]], en: 4 },
      { nok: [[-17, -28], [-23.2, -33.6], [-22.8, -44], [-15, -54]], en: 4.2 }, { nok: [[16, -30], [10.4, -36.6], [10.8, -46], [16, -55]], en: 4.2 }, { nok: [[-15, -54], [-7.4, -58.6], [0, -60], [7.6, -58.8], [16, -55]], en: 4.2 }, { nok: [[0, -59], [.4, -65], [0, -70], [0, -76]], en: 4.4 },
      { nok: [[16, -55], [25, -58.6], [31.6, -63.2], [37, -66]], en: 2.8, iz: .06 }, { nok: [[0, -76], [1.2, -82], [.4, -88], [0, -94]], en: 4.4 }, { nok: [[0, -94], [-1.2, -102.6], [0, -108], [0, -119]], en: 4.6 }],
    delik: [{ x: 21.4, z: -45, rx: 4.0, rz: 2.3, tur: 'su', dalga: .5 }], kopru: [],
    boya: { ana: ['#efbf56', '#dca344'], leke: '#f6d474', yol: ['#f8e2ac', '#eecb8c'], kenar: '#f6e4b0', yamac: ['#a8707c', '#e4ac84'] }, dis: { tur: 'otdeniz', yuk: 1.15, y: -3, renk: '#a8662a' },
    temaEk: { yerEk: OGE ? OGE.yerEk({ desen: [[-17, -28, 6.4, 'sarmal', 3, 1.15], [16, -30, 6.2, 'cicek', 0, 0, '#ffd2b0', '#d08c74'], [-15, -54, 6.2, 'gunes', 0, 0, '#ffe08a', '#cc9444'], [16, -55, 6.2, 'halka'], [0, -94, 7.0, 'sarmal', 5, .8], [0, -119, 9.6, 'sarmal', 4, .95], [37, -66, 3.6, 'gunes', 0, 0, '#a8c8f0', '#8a8cc8']] }) : undefined, ort: '#fff0dc', golge: '#6c78b8', golge2: '#7a80bc', sis: '#a8662a', sis2: '#ffc870', parla: '#fff0a8', murekkep: '#40203c', isikRenk: '#ffe0a0', isikGuc: .5, haleGuc: .4, benek: .16, huzme: 0, su: ['#6fd8dc', '#2f86b0', '#f8fff0'],
      p: { kaya1: '#8c6a7c', kaya2: '#d8b0a0', kayaUst: '#dca848', kayaUst2: '#ffe08c', ot: ['#c48a38', '#ffe894'], egrelti: ['#a88840', '#ecd878'], govde1: '#7a4a50', govde2: '#c88c64', yaprak: ['#c4683c', '#ffc458'], cicek: ['#ff6a4a', '#fff4e0', '#ff9a5a'], tas1: '#94889c', tas2: '#efe2d2', altin: '#e09834', altin2: '#ffe084', yoltas1: '#d8bc94', yoltas2: '#f8e8c4', yosun: '#a89840', yosun2: '#dcc860', dokuntu: ['#ff7a4c', '#ffd45c', '#fff0c0'] } },
    acik: [[0, -119, 11.4], [0, -139, 15.5], [-12, -139, 9], [12, -139, 9], [0, -133, 11], [-15.4, -62, 3.1]], isiklar: ISIK, koy: KOY,
    leke: [{ tur: 'otlar', sik: .12, boy: [1.2, 2.0], yol: .3 }, { tur: 'cakil', sik: .015, boy: [.7, 1] }],
    toz: [{ tur: 'yaprak', renk: '#fff8dc', renk2: '#ffc890', sayi: 22, boy: .07, hiz: [1.9, .05, .5] }, { tur: 'isik', renk: '#fff0b0', sayi: 26, boy: .045, hiz: [.9, .05, .1] }],
    serp: [
      { tur: ['z_ot', 'z_ot', 'z_ot', 'kaya'], sik: .85, d: [.5, 8], boy: [.95, 1.45], ara: .5, kati: 0, duz: 0, renk: ['#ffffff', '#ffe8b8', '#ffd8a0'] },   // dışarıda ot denizi
      { tur: ['z_agac', 'kaya', 'kaya'], sik: .02, d: [2.5, 9], boy: [.9, 1.4], ara: 2, kati: 0, duz: 0, alcak: 'kaya' },
      { tur: 'z_ot', sik: .9, d: [-.7, .6], boy: [.7, 1.0], ara: .34, kati: 0, duz: 0, yol: .25 },
      { tur: 'z_ot', sik: MV.pc ? 2.2 : 1.8, d: [-99, .3], boy: [.55, .8], ara: .3, kati: 0, duz: 0, yol: .1, yolda: -1.0, renk: ['#ffffff', '#fff0c8'] },   // yolun ve alanların saçaklı kenarı
      { tur: 'z_ot', sik: MV.pc ? 1.7 : 1.4, d: [-99, -.6], boy: [.55, .9], ara: .4, kati: 0, duz: 0, yol: .9, oba: .33, obaBoy: .22, renk: ['#ffffff', '#fff0c8', '#ffdca8'] },   // çayırın içinde öbek öbek
      { tur: 'z_gelincik', sik: .8, d: [-99, .4], boy: [.75, 1.15], ara: .3, kati: 0, duz: 0, yol: .15, oba: .57, obaBoy: .15 },
      { tur: 'ot', sik: .5, d: [-99, .3], boy: [.6, 1.0], yol: .05, oba: .42 }, { tur: 'cicek', sik: .5, d: [-99, .2], boy: [.7, 1.0], yol: .2, oba: .52, renk: ['#8fb4ff', '#fff8ec', '#7fa0ff'] },
      { tur: ['kaya', 'z_ot', 'z_ot'], sik: 1.5, kiyi: [.1, .75], boy: [.3, .6], ara: .4, kati: 0, duz: 0 }, { tur: 'nilufer', sik: .3, su: [.6, 3], boy: [.8, 1.2], duz: 0 }]
  };
  /* oynanan yerin güneyine düşüp onu kapatacak yüksek süs konmaz (çayırın boş otu sayılmaz; orada noktalı saydamlık yeter) */
  var BOY = { z_kahraman: [4.0, 1.9], z_at: [3.9, 1.4], z_bas: [3.3, 1.7], z_can: [3.0, .9], z_bayrak: [3.6, .4], z_cadir: [3.2, 1.8], z_aycicek: [1.4, .3], z_tas: [2.2, .5], z_araba: [2.5, 1.5], z_agac: [3.6, 1.7], z_balya: [1.4, .8], z_el: [1.6, 2] };
  function icer(x, z) { var j, m, a, N = HARITA.yollar; for (j = 1; j < ALAN.length; j++) { a = ALAN[j]; if (!a.gizli && Math.hypot((x - a.x) / (a.rx - .4), (z - a.z) / (a.rz - .4)) < 1) return true; } for (j = 0; j < N.length; j++) for (m = 0; m + 1 < N[j].nok.length; m++) { var p = N[j].nok[m], q = N[j].nok[m + 1], vx = q[0] - p[0], vz = q[1] - p[1], t = Math.max(0, Math.min(1, ((x - p[0]) * vx + (z - p[1]) * vz) / (vx * vx + vz * vz))); if (Math.hypot(x - p[0] - vx * t, z - p[1] - vz * t) < N[j].en / 2 - .3) return true; } return false; }
  function yolda(x, z) { var N = HARITA.yollar; for (var j = 0; j < N.length; j++) for (var m = 0; m + 1 < N[j].nok.length; m++) { var p = N[j].nok[m], q = N[j].nok[m + 1], vx = q[0] - p[0], vz = q[1] - p[1], t = Math.max(0, Math.min(1, ((x - p[0]) * vx + (z - p[1]) * vz) / (vx * vx + vz * vz))); if (Math.hypot(x - p[0] - vx * t, z - p[1] - vz * t) < N[j].en / 2 - .2) return true; } return false; }
  function kapar(e) { var B = BOY[e[0]]; if (!B) return 0; var s = e[3] && e[3].boy || 1, H = (B[0] * s - .35) * .72, w = B[1] * s, d, t = 0; for (d = .3; d < H; d += .3) if (icer(e[1] - w, e[2] - d) || icer(e[1], e[2] - d) || icer(e[1] + w, e[2] - d)) t += .3; return t; }
  var ATLA = []; HARITA.koy = KOY.filter(function (e) { if (/gelincik|cicek/.test(e[0]) && yolda(e[1], e[2])) return false; var u = kapar(e); if (u <= .95) return true; ATLA.push(e[0] + ' ' + e[1].toFixed(0) + ',' + e[2].toFixed(0) + ' (' + u.toFixed(1) + ')'); return false; });

  /* ---------- oyun ---------- */
  var S = null, AK = { x: 0, z: 0 }, KV = { x: 0, z: 0 };
  function yelIt(o, r, hiz, dt) { KV.x = AK.x * hiz * dt; KV.z = AK.z * hiz * dt; DUNYA.kaydir(o, r, KV); }

  BOLUM.tanim('bozkir', {
    sira: 3, yoldas: 'kartal', dev: 'yelhan', muzik: 'bozkir', hava: 'ot', renk: { perde: '#a8662a', gok: '#c98a48', sis: null, isik: '#ffe8bc', golge: '#4a3a7c' },
    harita: HARITA, basla: { x: 0, z: 1.4, yon: PI }, devAlani: DV, devKapi: { x: 0, z: -106.4, yon: 0, en: 4.6 },
    yol: [{ x: 0, z: -29, r: 5.8, n: 1, cx: 0, cz: -33.5 }, { x: 0, z: -62.5, r: 6.2, n: 2, cx: 0, cz: -65 }, { x: 0, z: -104.2, r: 3, n: 3, cx: 0, cz: -107 }],
    alanlar: [
      { ad: 'a0', x: 0, z: -3.2, r: 3.4, dalga: [[['cekir', 1]]] },
      { ad: 'a1', x: -17, z: -28, r: 5.6, grup: 'cayir', dalga: [[['cekir', 1]], [['cekir', 3]], [['cekir', 4]]] },
      { ad: 'a2', x: 16, z: -30, r: 5.6, grup: 'cayir', dalga: [[['samancik', 1]], [['cekir', 2], ['samancik', 1]], [['cekir', 2], ['samancik', 2]]] },
      { ad: 'a3', x: -15, z: -54, r: 5.6, grup: 'cayir', dalga: [[['davulcu', 1]], [['samancik', 2], ['davulcu', 1]], [['cekir', 3], ['davulcu', 1]]] },
      { ad: 'a4', x: 16, z: -55, r: 5.6, grup: 'cayir', dalga: [[['cekir', 3], ['davulcu', 1]], [['samancik', 2], ['cekir', 1]], [['cekir', 2], ['samancik', 1], ['davulcu', 1]]] },
      { ad: 'fn', x: 0, z: -76, r: 3.6, dinlen: true },
      { ad: 'a5', x: 0, z: -94, r: 6.8, dalga: [[['samancik', 2], ['davulcu', 1]], [['cekir', 3], ['samancik', 1]]], seckin: 'samancik' }],
    sandiklar: [{ x: -15.4, z: -62.0, tur: 'gumus', icerik: 'ruzgarbas' }, { x: 21.4, z: -59.6, tur: 'tahta', icerik: null }, { x: 37, z: -67.2, tur: 'gizli', icerik: null }],
    comlekler: [[-2.6, -1.2], [-3.3, -.4], [3.6, -2.0], [-23.0, -24.6], [-22.4, -23.6], [10.6, -34.6], [11.4, -35.4], [22.2, -26.2], [-21.0, -50.4], [-20.4, -58.6], [-9.6, -49.6], [10.4, -50.4], [22.6, -52.4], [23.0, -53.4], [4.2, -78.2], [-8.6, -92.2], [-8.0, -91.0], [8.8, -96.2], [-7.2, -115.4], [-6.6, -114.4], [7.2, -121.8], [6.8, -122.9]],
    fenerler: [[-2.6, -77.6]],
    kur: async function (b) {
      S = { b: b, hort: [], ruz: 0, yel: null, golge: null, kapi: null, acildi: false, uy: 0, izT: 0 };
      if (OGE) { S.yel = OGE.yelYolu({ grup: b.grup, yollar: YEL }); await MV.nefes(0); S.hort.push(OGE.hortumcuk({ grup: b.grup, x: -1, z: -49.6, rx: 6.4, rz: 3.0, faz: 0, hiz: .36 })); S.hort.push(OGE.hortumcuk({ grup: b.grup, x: 0, z: -25.4, rx: 7.4, rz: 2.4, faz: 3, hiz: .32 })); S.golge = OGE.golge({ grup: b.grup });
        /* koruyucuya yaklaştıkça artan mor pırıltılı sis tülleri (yolun kenarında, alanın ortası açık); uyanışta altına döner */
        if (OGE.tul) { var L = []; [[-6.4, -84.6, 2.4, .45], [7.0, -87.0, 2.4, .45], [-11.6, -98.6, 3.0, .6], [11.8, -99.4, 3.0, .6], [-5.6, -104.6, 2.6, .65], [5.8, -105.4, 2.6, .65], [-13.4, -114.6, 3.4, .75], [13.6, -115.4, 3.4, .75], [-14.6, -122.0, 3.4, .8], [14.8, -122.6, 3.4, .8], [-12.6, -129.6, 3.8, .85], [12.8, -130.2, 3.8, .85], [-6.6, -132.6, 3.8, .85], [0, -133.8, 4.0, .85], [6.8, -133.0, 3.8, .85], [-3.4, -137.6, 4.2, .8], [4.2, -138.0, 4.2, .8]].forEach(function (q, m) { L.push([q[0] * .93, DUNYA.y(q[0], q[1]) + .9, q[1], q[2] * 1.6, (m % 3 - 1) * .2, q[3] * 1.9]); }); b.grup.add(S.tul = OGE.tul(L)); } }
      /* taş elin parmakları (avucun içi açık) */
      [[-17.7, -64.1], [-16.4, -64.7], [-15.1, -64.8], [-13.9, -64.4]].forEach(function (q) { DUNYA.engel({ x: q[0], z: q[1], r: .5 }); }); DUNYA.engel({ x: -18.4, z: -61.8, r: .55 });
      /* çayırın dört köşesi bitmeden kuzey geçidi kapalı */
      if (window.DEKOR && DEKOR.kapi && !(KAYIP.bayrak && KAYIP.bayrak.kapisiz)) S.kapi = DEKOR.kapi({ x: 0, z: -69.8, yon: 0, en: 4.6 });
    },
    basla_f: function (b) { if (S) this.kapiBak(b); },
    kapiBak: function (b) { if (!S || S.acildi || !S.kapi) return; for (var j = 0; j < b.alanlar.length; j++) if (b.alanlar[j].a.grup === 'cayir' && !b.alanlar[j].bitti) return; S.acildi = true; S.kapi.ac(); },
    guncelle: function (b, dt) {
      if (!S) return; var O = OYUNCU, j;
      if (!S.acildi && (S.kb = (S.kb || 0) - dt) < 0) { S.kb = .5; this.kapiBak(b); }
      if (S.golge) S.golge.guncelle(dt); for (j = 0; j < S.hort.length; j++) S.hort[j].guncelle(dt);
      if (S.yel) { var g = O.durum === 'serbest' && O.hiz > .6 ? S.yel.ic(O.x, O.z, AK) : 0, yn = g ? sin(O.yon) * AK.x + cos(O.yon) * AK.z : 0; S.uy += ((g && yn > -.2 ? g : 0) - S.uy) * Math.min(1, dt * 6);
        if (g > .5 && !S.yelD && !(KAYIP.bayrak && KAYIP.bayrak.atla) && b.evre !== 'savas' && window.ANLATICI && ANLATICI.dikkat) { S.yelD = 1; ANLATICI.dikkat('yel_ders'); }
        if (S.uy > .05 && g) { yelIt(O, O.r || .38, O.hiz * .7 * S.uy * Math.max(0, .35 + .65 * yn), dt); if (window.SES && SES.surekli) SES.surekli('ruzgar', { guc: .35 * S.uy, hiz: 1.2 }); if ((S.izT -= dt) < 0 && window.EFEKT && EFEKT.toz) { S.izT = .12; EFEKT.toz({ x: O.x, y: O.y + .15, z: O.z }, { n: 1, boy: .2 }); } }
        if (window.DUSMAN) { var D = DUSMAN.canli || []; for (j = 0; j < D.length; j++) { var d = D[j]; g = S.yel.ic(d.x, d.z, AK); if (g) yelIt(d, d.r || .5, 3.6 * g, dt); } } }
      if (S.renkT >= 0 && S.tul) { S.sol = Math.min(1, (S.sol || 0) + dt / 9); S.tul.material.uniforms.uAltin.value = Math.min(1, S.renkT * 1.4); S.tul.material.uniforms.uSol.value = S.sol * .5; }
      if (S.renkT >= 0 && S.hal < 4) { var u = S.hal; S.hal += dt * 1.6; if ((!u || Math.floor(u) !== Math.floor(S.hal)) && window.EFEKT && EFEKT.halka) EFEKT.halka({ x: DV.x, y: 1.7, z: DV.z - 5 }, { renk: '#ffe08a', boy: 7 + Math.floor(S.hal) * 5, yatik: true, yumusak: 1, sure: 1.1 }); }
      if (S.renkT >= 0 && S.renkT < 1) { S.renkT = Math.min(1, S.renkT + dt / 2.5); if (window.SAHNE && SAHNE.sahne.background && SAHNE.sahne.background.lerpColors) SAHNE.sahne.background.lerpColors(S.c0, S.c1, S.renkT); if (window.ZEMIN) ZEMIN.U.uOdak.value = .1 + .12 * sin(S.renkT * PI); }
    },
    alanBitti: function (b) { this.kapiBak(b); },
    uyandi: function () { if (S && !(S.renkT >= 0)) { S.renkT = 0; S.hal = 0; S.c0 = new THREE.Color('#c98a48'); S.c1 = new THREE.Color('#ffd070'); } },
    bosalt: function () { if (S && S.golge) S.golge.bitir(); S = null; }, bilgi: function () { return S ? { gecit: S.acildi, yel: +S.uy.toFixed(2), atlanan: ATLA } : {}; }
  });
  OLAY.on('uyanis', function (v) { if (v && v.diyar === 'bozkir' && v.evre === 'isaret' && BOLUM.tanimlar.bozkir) BOLUM.tanimlar.bozkir.uyandi(); });
})();
