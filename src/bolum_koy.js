/* 2. diyar: Köpüklü Koy. Yerleşim, alanlar, gelgit, su çekilince açılan gizli yol, dersler. Görünüş: dekor_koy.js. Sahibi: b_koy. */
(function () {
  'use strict';
  if (!window.BOLUM) return;
  const DY = -.38, PI = Math.PI, hyp = Math.hypot, kis = MV.kis, P = { x: 0, y: 0, z: 0 };
  /* gelgitin süpürdüğü alçak alanlar: kuzeyden güneye; kaya = arkası (güneyi) kuru kalan siper */
  const GELGIT = { a4: { x: 68, z: 1, rx: 9.5, rz: 6.6, kaya: [[63.4, -.9], [69.2, 1.2], [73.4, -1.6]] }, a5: { x: 96, z: 1, rx: 8.6, rz: 6.4, kaya: [[92.2, -.6], [99.2, .9]] } };
  const KOVUK = { x: 44.6, z: -17.6, r: 6.4 };                       // gizli köşenin su altındaki yolu
  const G = { d: null, bek: 9, t: 0, z: 0, ad: null, k: null, ex: 0, is: [], islak: new Set(), n: 0, uy: 0 };
  let deniz = null, marti = null, yunus = null, engel = null, kuru = 0, kuruyor = false, ders = null, dersN = {}, dersBek = 0, gizli = false;

  /* deste: iskele ve güverteyi sıra sıra ayrı tahtalarla döşer */
  function deste(L, x0, x1, z0, z1, y, tohum) { const r = MV.rasgele(tohum); for (let z = z0 + .18, s = 0; z < z1; z += .372, s++) for (let x = x0 - (s % 3) * .82; x < x1; x += 2.62) { const a = Math.max(x0, x), b = Math.min(x1, x + 2.55); if (b - a < .35) continue; const no = Math.floor(r() * 4), en = 2.55 + no * .12; const ag = r(), dal = Math.sin(z * .9 + x * .35) * .5 + Math.sin(x * .8 - z * .4) * .5; L.push(['koy_deste', (a + b) / 2, z, { renk: ag < .05 ? '#d6ece4' : ag < .10 ? '#ffd9cc' : dal > .35 ? '#fffaf0' : dal < -.4 ? '#e2cfd0' : '#f6eae0', no, yon: (r() - .5) * .008, sx: (b - a) / en, y: y - .04 + (r() - .5) * .02, kati: 0 }]); } }
  const KOY_ = [];
  const ko = (ad, x, z, o) => KOY_.push([ad, x, z, o || {}]);
  /* başlangıç: palmiyeli kumsal, kum kale, kayık */
  ko('koy_palmiye', -4.9, -3.2, { no: 0, boy: 1.15 }); ko('koy_palmiye', -3.4, -4.6, { no: 1 }); ko('koy_kumkale', 3.0, -3.4, { yon: .1, boy: 1.05 }); ko('koy_kayik', -5.7, 1.6, { no: 0, yon: .5 }); ko('koy_lamba', 5.4, -4.1, { yon: 0 }); ko('koy_sise', -2.0, 3.5, { yon: .6 }); ko('koy_sarmal', -.4, -5.9, { no: 0, boy: 1.0, yon: .15 });
  /* a1: dev kabuklar, mercanlar */
  ko('koy_sarmal', 10.0, -10.0, { no: 2, boy: 1.25, yon: -.1 }); ko('koy_tarak', 13.2, -10.1, { no: 0, boy: 1.35, yon: .1 }); ko('koy_mercan', 16.4, -9.7, { no: 1, boy: 1.3 }); ko('koy_palmiye', 18.6, -9.1, { no: 2, boy: 1.1 }); ko('koy_palmiye', 7.4, -8.6, { no: 1, boy: 1.05 }); ko('koy_yelpaze', 15.0, -10.6, { no: 1, boy: 1.35 }); ko('koy_boru', 20.9, -6.2, { no: 2, boy: 1 }); ko('koy_beyin', 8.3, .9, { no: 0, boy: .75 }); ko('koy_capa', 19.0, 1.0, { yon: -.4, boy: .62 });
  /* a2: plaj, şemsiyeler, ağ */
  ko('koy_semsiye', 26.6, -4.0, { no: 0, yon: .2 }); ko('koy_semsiye', 31.6, -5.0, { no: 1, yon: -.25 }); ko('koy_ag', 36.0, -4.0, { yon: -.3 }); ko('koy_palmiye', 24.0, -4.6, { no: 0, boy: 1.15 }); ko('koy_kumkale', 29.1, -4.4, { boy: .85 }); ko('koy_kayik', 38.7, 6.6, { no: 1, yon: 2.2, boy: .85 }); ko('koy_hindistan', 24.6, -2.3); ko('koy_tarak', 24.0, 6.7, { no: 1, boy: .7 }); ko('koy_mercan', 39.3, 2.4, { no: 3, boy: .85 }); ko('koy_sarmal', 33.9, -6.0, { no: 1, boy: 1.1, yon: .1 });
  /* a3: iskele: babalar, fıçılar, ağ; suda ayaklar */
  for (const x of [42.2, 45.0, 51.6, 54.6, 57.2]) ko('koy_baba', x, -12.55, { no: x > 50 ? 1 : 0, y: .8, kati: 1 }); for (const x of [43.6, 46.8, 50.0, 53.2]) { ko('koy_direk', x, -1.05, { no: 0, boy: .9, y: -.35 }); } ko('koy_fici', 53.6, -13.1, { no: 1, y: .8 }); ko('koy_fici', 41.9, -11.4, { no: 0, y: .8 }); ko('koy_lamba', 57.3, -10.6, { y: .8, yon: PI }); ko('koy_lamba', 48.9, -12.6, { y: .8, yon: .2 }); ko('koy_ag', 55.0, -15.0, { y: -.3, yon: .1, boy: 1.3 }); ko('koy_samandira', 40.0, -14.2, { no: 0, y: -.35 }); ko('koy_samandira', 60.4, -8.4, { no: 1, y: -.35 }); ko('koy_samandira', 47.0, 2.6, { no: 1, y: -.35 });
  /* g1: mercan kemerin altındaki kuytu */
  ko('koy_kemer', 45.4, -15.7, { yon: .22, boy: 1.05 }); ko('koy_sarmal', 40.6, -25.3, { no: 2, boy: 1.35, yon: .2 }); ko('koy_mercan', 45.6, -25.2, { no: 0, boy: 1.5 }); ko('koy_boru', 47.2, -23.2, { no: 0, boy: 1.2 }); ko('koy_yelpaze', 43.4, -26.2, { no: 2, boy: 1.6 }); ko('koy_beyin', 38.7, -22.8, { no: 1, boy: 1.1 }); ko('koy_tarak', 47.0, -20.4, { no: 2, boy: 1 }); ko('koy_sise', 40.9, -20.2);
  /* a4: gelgit düzlüğü */
  ko('koy_sarmal', 62.6, -7.3, { no: 1, boy: 1.35, yon: .1 }); ko('koy_yelpaze', 66.0, -7.4, { no: 0, boy: 1.5 }); ko('koy_boru', 69.4, -7.6, { no: 1, boy: 1.4 }); ko('koy_mercan', 72.0, -7.0, { no: 2, boy: 1.5 }); ko('koy_beyin', 59.4, -5.6, { no: 2, boy: 1 }); ko('koy_capa', 77.0, 4.4, { boy: .6, yon: .3 }); ko('koy_tarak', 60.0, 5.6, { no: 0, boy: .7 });
  /* dinlenme: deniz feneri */
  ko('koy_denizfeneri', 81.6, -14.3, { yon: .1, boy: 1.05 }); ko('koy_palmiye', 86.2, -13.0, { no: 1, boy: 1.05 }); ko('koy_tarak', 78.4, -12.7, { no: 1, boy: 1 }); ko('koy_hindistan', 85.0, -11.7); ko('koy_fici', 77.6, -11.0, { no: 0, boy: .9 });
  /* a5 */
  ko('koy_ag', 96.6, -6.6, { yon: .06, boy: 1.15 }); ko('koy_palmiye', 91.8, -6.8, { no: 2, boy: 1.1 }); ko('koy_kayik', 102.0, -5.4, { no: 0, yon: -.8 }); ko('koy_top', 88.4, 4.4, { yon: .8, boy: .8 }); ko('koy_mercan', 99.4, -6.8, { no: 0, boy: 1.35 }); ko('koy_sarmal', 90.9, -5.9, { no: 0, boy: 1.0, yon: .3 }); ko('koy_beyin', 104.6, 3.2, { no: 0, boy: .8 }); ko('koy_semsiye', 94.2, -6.6, { no: 1 });
  /* a6: gemi güvertesinin üstü */
  ko('koy_top', 114.6, -14.6, { y: 1, yon: .15 }); ko('koy_fici', 117.9, -14.2, { y: 1, no: 1 }); ko('koy_fici', 105.9, -6.7, { y: 1, no: 0, boy: .7 }); ko('koy_capa', 110.2, -14.9, { y: 1.05, boy: .7, yon: .2 });
  /* dev alanı: at nalı gibi süslü, ortası boş kumsal */
  ko('koy_sarmal', 126.6, -12.6, { no: 0, boy: 1.7, yon: .25 }); ko('koy_yelpaze', 129.8, -12.4, { no: 1, boy: 1.8 }); ko('koy_mercan', 132.4, -12.2, { no: 0, boy: 1.7 }); ko('koy_sarmal', 135.8, -11.4, { no: 2, boy: 1.6, yon: -.3 }); ko('koy_boru', 138.6, -9.0, { no: 1, boy: 1.5 }); ko('koy_palmiye', 139.6, -7.2, { no: 0, boy: 1.2 }); ko('koy_palmiye', 123.0, -10.8, { no: 1, boy: 1.15 }); ko('koy_beyin', 139.6, -2.4, { no: 1, boy: 1 }); ko('koy_beyin', 120.4, 1.8, { no: 0, boy: .8 }); ko('koy_tarak', 139.2, 1.6, { no: 1, boy: .8 }); ko('koy_lamba', 124.6, -11.4, { yon: 0 }); ko('koy_lamba', 137.4, -10.6, { yon: PI }); ko('koy_capa', 122.0, 4.4, { boy: .55 });
  /* siper kayaları */
  for (const k in GELGIT) GELGIT[k].kaya.forEach((q, i) => { ko('kaya', q[0], q[1], { no: i, boy: 1.15, sy: 1.35 }); ko('koy_beyin', q[0] + .95, q[1] + .1, { no: i, boy: .42, kati: 0 }); });
  deste(KOY_, 41.4, 58.2, -12.9, -1.3, .8, 3); deste(KOY_, 104.8, 120.2, -15.6, -5.4, 1.0, 8); ko('koy_gul', 49.6, -7.0, { y: .8, yon: .12, boy: 1 }); ko('koy_gul', 112.4, -10.2, { y: 1.0, yon: -.1, boy: 1.05 }); ko('koy_halat', 43.6, -3.4, { y: .8, no: 0 }); ko('koy_halat', 56.0, -9.4, { y: .8, no: 1, boy: .85 }); ko('koy_halat', 106.8, -7.2, { y: 1.0, no: 1 }); ko('koy_halat', 118.2, -12.8, { y: 1.0, no: 0, boy: .9 });
  /* denizde uzak kayalıklar */
  [[4, -12.5, 1.1], [22.6, -11.5, 1.25], [30.5, -13, 1.4], [51, -20, 1.5], [57, -17.5, 1.0], [63.5, -14.5, 1.5], [73, -15.5, 1.2], [92, -13.5, 1.35], [100.5, -14.8, 1.2], [36.5, -17.5, 1.0], [131, -18.5, 1.6], [-9.5, -6, 1.2]].forEach((q, i) => ko('sarp', q[0], q[1], { no: i % 3, boy: q[2], y: -.9 }));
  [[8, 7.8], [18.6, 8.6], [49, 5.6], [56.5, 7.0], [83, 6.4], [109, 1.5], [115, 1.0]].forEach((q, i) => ko('kaya', q[0], q[1], { no: i % 3, boy: .95, y: -.75 }));

  BOLUM.tanim('koy', {
    sira: 2, yoldas: 'bilbo', dev: 'kabuk', muzik: 'koy', renk: { perde: '#1b7fae', gok: '#1f86b4', isik: '#fffaf0', golge: '#4a3a7c' },
    harita: {
      tema: 'koy', tohum: 22, sinir: [-8, -25, 141, 9], dis: { tur: 'su', y: DY, renk: '#1f86b4', egim: 3.1 },
      alanlar: [{ ad: 'a0', tur: 'elips', x: 0, z: 0, rx: 5.8, rz: 4.6, y: .6 }, { ad: 'a1', tur: 'elips', x: 14, z: -4, rx: 7.2, rz: 5.4, y: .4 }, { ad: 'a2', tur: 'elips', x: 31, z: 2.4, rx: 7.6, rz: 6.0, y: .05 }, { ad: 'g1', tur: 'elips', x: 43, z: -22, rx: 4.2, rz: 3.2, y: .15 },
        { ad: 'a4', tur: 'elips', x: 68, z: 1, rx: 9.5, rz: 6.6, y: 0 }, { ad: 'dinlenme', tur: 'elips', x: 82, z: -9.4, rx: 4.8, rz: 4, y: 1 }, { ad: 'a5', tur: 'elips', x: 96, z: 1, rx: 8.6, rz: 6.4, y: .15 }, { ad: 'dev', tur: 'elips', x: 130, z: -3, rx: 8.9, rz: 8.2, y: 0, dalga: .12 }],
      yollar: [{ nok: [[0, 0], [5, -.6], [9, -3], [14, -4]], en: 3.6 }, { nok: [[45.8, -12.2, .55], [45.2, -14.5, -.35], [44.6, -17.4, -.62], [43.6, -20.4, .1]], en: 3.0, iz: .1 }, { nok: [[72, -2.4], [77, -5.6], [82, -9]], en: 3.4 }, { nok: [[82, -9], [87, -6.4], [91, -2.4], [94, 0]], en: 3.4 }],
      delik: [{ x: 62.2, z: 4.7, rx: 1.5, rz: .95 }, { x: 74.6, z: 3.3, rx: 1.25, rz: .85 }, { x: 66.6, z: -4.3, rx: 1.5, rz: .7 }, { x: 101.6, z: 2.6, rx: 1.2, rz: .9 }, { x: 25.9, z: 5.9, rx: 1.3, rz: .8 }],
      kopru: [{ nok: [[19.4, -3.4, .42], [25.6, .2, .08]], en: 2.7, kavis: .5 }, { nok: [[36.4, -.6, .05], [42.4, -5.0, .82]], en: 3.0, kavis: .1 }, { nok: [[57.6, -5.4, .82], [62.8, -1.8, .02]], en: 3.0, kavis: .1 }, { nok: [[101.8, -2.6, .15], [106.0, -6.8, 1.02]], en: 2.8, kavis: .1 }, { nok: [[118.8, -8.4, 1.02], [124.4, -5.4, .02]], en: 2.9, kavis: .1 }, { nok: [[41.3, -7.1, .8], [58.3, -7.1, .8]], en: 11.4, kavis: 0, tahta: 0 }, { nok: [[104.7, -10.5, 1], [120.3, -10.5, 1]], en: 10.2, kavis: 0, tahta: 0 }],
      koy: KOY_, acik: [[130, -3, 8.6], [68, 1, 5.6], [96, 1, 4.8], [31, 2.4, 4.6], [14, -4, 4], [82, -8.6, 3], [45, -15, 2.6]], huzme: [[-3, -3, 1.6, 7], [17, -8, 1.6, 7], [64, -5.5, 1.8, 8], [80, -11, 1.5, 7], [126, -10, 1.9, 8], [43, -23, 1.7, 8]]
    },
    basla: { x: -1.6, z: .6, yon: PI / 2 }, devAlani: { x: 130, z: -3, r: 7 },
    alanlar: [
      { ad: 'a1', x: 14, z: -4, r: 5, dalga: [[['kiskac', 1]], [['kiskac', 2]], [['kiskac', 3]]] },
      { ad: 'a2', x: 31, z: 2.4, r: 5.2, dalga: [[['balonbalik', 2]], [['balonbalik', 3]], [['kiskac', 2], ['balonbalik', 2]]] },
      { ad: 'a3', x: 49.8, z: -7, r: 5.4, dalga: [[['papagan', 1]], [['papagan', 2], ['kiskac', 1]], [['papagan', 2], ['kiskac', 2]], [['kiskac', 2], ['balonbalik', 2]]] },
      { ad: 'a4', x: 68, z: 1, r: 6, dalga: [[['balonbalik', 3]], [['kiskac', 2], ['papagan', 2]], [['*papagan', 1], ['balonbalik', 2]]] },
      { ad: 'dinlenme', x: 82, z: -9, r: 3.6, dinlen: true, soz: 'fener1' },
      { ad: 'a5', x: 96, z: 1, r: 5.6, dalga: [[['kiskac', 1], ['balonbalik', 2]], [['papagan', 2], ['kiskac', 1], ['balonbalik', 1]], [['kiskac', 2], ['papagan', 2]]], seckin: 'balonbalik' },
      { ad: 'a6', x: 112.4, z: -10.5, r: 4.6, dalga: [[['balonbalik', 3], ['papagan', 1]], [['papagan', 2], ['kiskac', 1]], [['kiskac', 1], ['balonbalik', 1]]], seckin: 'kiskac' }, { ad: 'pusu', x: 118.4, z: -8, r: 2, dalga: [[['papagan', 1]]] }],
    sandiklar: [{ x: 49.8, z: -11.6, tur: 'tahta' }, { x: 42.6, z: -23.2, tur: 'gizli' }, { x: 98.4, z: -3.9, tur: 'gumus' }, { x: 112.4, z: -14.0, tur: 'altin' }, { x: 115.7, z: -10.7, tur: 'tahta' }],
    comlekler: [[2.6, 2.4], [3.4, 1.9], [4.6, -2.4], [21.3, 1.4], [25.4, 3.4], [25.8, 4.3], [36.4, 4.6], [43.2, -3.2], [44.1, -2.7], [56.6, -11.4], [60.6, 1.6], [75.6, 2.4], [84.9, -7.6], [79.3, -7.6], [90.2, -1.6], [103.2, 1.6], [106.0, -13.6], [118.6, -6.6], [85.4, -6.2], [86.2, -5.6]], fenerler: [[82, -11.2]],
    devKapi: { x: 121.6, z: -6.9, yon: 1.08, en: 2.9 },
    async kur(b) {
      const S = window.KOY; Object.assign(G, { d: null, bek: 9, t: 0, ad: null, n: 0, uy: 0 }); G.is.length = 0; G.islak.clear(); kuru = 0; kuruyor = false; ders = null; dersN = {}; dersBek = 0; gizli = false; if (!S) return;
      S.kumKur({ golge: [[-1.4, -1.3, 2.7, .2], [10.4, -5.4, 2.7, .9], [17.6, -6.0, 2.5, .4], [27.0, -.8, 2.7, 1.1], [35.6, 3.4, 2.5, .3], [73.6, .2, 2.5, .5], [92.4, -2.8, 2.7, .8], [85.0, -9.9, 2.3, .1], [135.0, -6.6, 3.1, .6], [125.2, -7.0, 2.7, .2]],
        iz: [[-4.2, 1.9, 4.6, -1.4], [10, -1.2, 18.4, -5.2], [26.6, 3.9, 36, .4], [64.2, 3.6, 73.4, -1.4], [91, 3.2, 100.4, -.6], [125, -5.2, 134, 1.2]],
        resim: [[15.4, -1.5, 1.0, 0], [30.0, 4.9, 1.15, 1], [32.8, -.7, 1.1, 3], [67.2, 4.3, 1.15, 2], [96.2, 2.9, 1.15, 3], [127.4, .2, 1.2, 0], [133.0, -6.4, 1.1, 2], [2.2, .9, .8, 1]] });
      deniz = S.denizKur(b, { y: DY, koy: [KOVUK.x, KOVUK.z, KOVUK.r] }); await MV.nefes(0); S.gemi(b, 104.8, 120.2, -15.6, -5.4, 1.0); await MV.nefes(0); G.d = S.dalgaKur(b, 24); marti = S.martiKur(b, [[42.2, -12.55, 1.78, .4], [57.2, -12.55, 2.0, -.4], [13.2, -9.75, 1.72, .2], [82.6, -13.3, 1.35, -.2], [4.4, -11.9, 1.4, .3], [128.6, -11.0, .15, 0]]); await MV.nefes(0); if (window.SEKIL && SEKIL.hamur) yunus = S.yunusKur(b, DY);
      engel = DUNYA.engel({ x: 45.4, z: -14.5, en: 3.8, der: 1.6, yon: .2 }, { alcak: true });     // su çekilene dek kapalı
    },
    guncelle(b, dt) {
      if (!deniz) return; if (marti) marti.guncelle(dt); if (yunus) yunus.guncelle(dt);
      if (kuruyor && kuru < 1) { kuru = Math.min(1, kuru + dt / 3.2); deniz.uKoy.value.w = MV.yum(0, 1, kuru); if (kuru >= 1 && engel) { engel.ac(true); } }
      if (kuru >= 1 && !gizli && hyp(OYUNCU.x - 43, OYUNCU.z + 22) < 3.4) { gizli = true; b.soyle('gizli1'); }
      gelgit(b, dt); dersler(b, dt);
    },
    alanBasla(b, ad) { if (GELGIT[ad]) { G.ad = ad; G.k = GELGIT[ad]; G.bek = ad === 'a4' ? 7 : 11; G.hal = 0; } },
    alanBitti(b, ad) {
      if (G.ad === ad && !G.hal) G.ad = null;
      if (ad === 'a3' && !kuruyor) { kuruyor = true; if (window.SES) SES.cal('su', { guc: .8 }); if (window.KAMERA && !KAYIP.bayrak.atla) { KAMERA.cerceve({ x: 45.2, z: -14.6, boy: 9.6, sure: .9 }); b.kamT = 3.4; } if (window.ISARET) ISARET.goster({ tur: 'halka', x: 45.2, z: -13.2, r: 1.1, anlam: 'deger', sure: 9 }); }
    },
    bosalt() { G.is.forEach(i => i.bitir(true)); G.is.length = 0; if (deniz) deniz.uH.value.dispose(); if (ders) ders.bitir(); deniz = marti = yunus = engel = ders = null; G.ad = null; G.d = null; },
    bilgi() { return { gelgit: G.n, kuru: +kuru.toFixed(2) }; }
  });

  /* ---------- gelgit: 2.5 sn uyarı (deniz çekilir, köpük çizgisi, siperlerin arkasında altın halka) → dalga → çekilme ---------- */
  function siper(o) { for (const q of G.k.kaya) { const dz = o.z - q[1]; if (dz > -.2 && dz < 2.7 && Math.abs(o.x - q[0]) < 1.25 + (o.r || .4) * .4) return true; } return false; }
  function gelgit(b, dt) {
    if (b.kamT > 0 && (b.kamT -= dt) <= 0 && window.KAMERA) KAMERA.cerceve(null);
    const u = deniz.uSev; if (!G.ad) { u.value += (0 - u.value) * Math.min(1, dt * 1.5); return; }
    const k = G.k, O = OYUNCU, d = G.d; G.t += dt;
    if (!G.hal) { u.value += (0 - u.value) * Math.min(1, dt * 1.5); if (b.evre !== 'savas') { G.ad = null; return; } if (window.DERS && window.DERS.mesgul) G.bek = Math.max(G.bek, 1); if ((G.bek -= dt) <= 0) {
      G.hal = 1; G.t = 0; G.n++; if (window.SES) { SES.cal('dalga', { guc: .7 }); SES.cal('uyari', { guc: .6 }); } if (window.ISARET) { k.kaya.forEach(q => G.is.push(ISARET.goster({ tur: 'halka', x: q[0], z: q[1] + 1.55, r: .95, anlam: 'git' }))); G.is.push(ISARET.goster({ tur: 'cizgi', x: k.x, z: k.z - k.rz + .3, yon: 0, boy: .8, en: k.rx * 1.6, anlam: 'kac', sure: 2.5, dolar: true })); }
      if (G.n <= 2 && !KAYIP.bayrak.atla) { b.soyle('gelgit_ders'); let en = 1e9, s = k.kaya[0]; k.kaya.forEach(q => { const m = hyp(q[0] - O.x, q[1] + 1.5 - O.z); if (m < en) { en = m; s = q; } }); if (window.ISARET) G.el = ISARET.el(O.x, O.z, { tur: 'yuru', hedef: { x: s[0], z: s[1] + 1.55 }, sure: 6 }); }
    } return; }
    if (G.hal < 3 && G.el) { if (siper(O)) { G.el.bitir(); G.el = null; } else { const m = G.el; m.x = O.x + (m.hedef.x - O.x) * .2; m.z = O.z + (m.hedef.z - O.z) * .2; } }
    if (G.hal === 1) { if (G.n <= 2 && !KAYIP.bayrak.atla && G.t < 2.2) ZAMAN.yavas(.5, .1); u.value = -.16 * MV.yum(0, 1.2, G.t) + .05 * Math.max(0, G.t - 1.6); if (d) { d.visible = G.t > 1.2; d.position.set(k.x, DY + .1, k.z - k.rz - 6.5 + 2.4 * MV.yum(1.2, 2.5, G.t)); d.material.uniforms.uB.value = .15 + .85 * MV.yum(1.2, 2.5, G.t); } if (G.t >= 2.5) { G.hal = 2; G.t = 0; G.z = k.z - k.rz - 4.1; G.islak.clear(); if (window.KAMERA) KAMERA.it(4, .18); if (window.SES) SES.cal('dalga', { guc: 1 }); } return; }
    if (G.hal === 2) {
      G.z += 7.6 * dt; u.value = .22; const y = DUNYA.y(k.x, kis(G.z, k.z - 4, k.z + 4)), on = G.z + .9; if (d) { d.position.set(k.x, Math.max(DY + .1, y - .04), G.z); d.material.uniforms.uB.value = 1 - MV.yum(k.z + k.rz - 1.5, k.z + k.rz + 2.6, G.z); }
      G.ex -= dt; if (G.ex <= 0 && window.EFEKT) { G.ex = .16; P.x = k.x + (MV.rnd() - .5) * k.rx * 1.9; P.z = on; P.y = y + .3; EFEKT.patla(P, { tur: 'su', n: 2, boy: .3 }); }
      if (!G.islak.has(O) && on > O.z - .3 && on < O.z + 1.6) { G.islak.add(O); if (Math.abs(O.x - k.x) < k.rx + 2 && !siper(O) && (O.durum === 'serbest' || O.durum === 'vurus')) { const q = DUNYA.yakinBos(O.x, Math.min(O.z + 4, k.z + k.rz - .9), .5); P.x = O.x; P.y = O.y + .6; P.z = O.z; if (window.EFEKT) EFEKT.patla(P, { tur: 'su', n: 14, boy: .7 }); if (window.SES) SES.cal('su', { guc: .8 }); O.tasi && O.tasi({ x: q.x, z: q.z, yay: .5, sn: .62 }); } else if (siper(O) && window.EFEKT) { P.x = O.x; P.y = O.y + 1; P.z = O.z - 1.2; EFEKT.patla(P, { tur: 'su', n: 10, boy: .6 }); } }
      const L = DUSMAN.canli || []; for (let i = L.length; i--;) { const e = L[i]; if (G.islak.has(e) || on < e.z - .3 || on > e.z + 2.2 || e.durum === 'dogus') continue; G.islak.add(e); if (siper(e) || (e.y || 0) > 1.6 + y) continue; P.x = e.x; P.y = (e.y || 0) + .5; P.z = e.z; if (window.EFEKT) EFEKT.patla(P, { tur: 'su', n: 8, boy: .55 }); e.vurul && e.vurul({ guc: 0, yon: 0, itme: 4, sersem: 2.5, agir: true, kaynak: null, ortam: true }); }
      if (G.z > k.z + k.rz + 2.8) { G.hal = 3; G.t = 0; if (d) d.visible = false; G.is.forEach(i => i.bitir()); G.is.length = 0; if (G.el) { G.el.bitir(); G.el = null; } }
      return;
    }
    u.value += (0 - u.value) * Math.min(1, dt * 1.2); if (G.t > 1.2) { G.hal = 0; G.bek = 18; }
  }
  /* ---------- ilk karşılaşma: söz ve gösteren el aynı anda; el yaratığı izler ---------- */
  function dersler(b, dt) {
    if (ders) { ders.t += dt; const d = ders.d; if (ders.t > 6 || d.can <= 0 || d.durum === 'yenildi') { ders.el && ders.el.bitir(); ders = null; dersBek = 1.5; } else if (ders.el) { const a = d.tur === 'kiskac' ? d.yon + PI : 0, q = d.tur === 'kiskac' ? 1.3 : 0; ders.el.x = d.x + Math.sin(a) * q; ders.el.z = d.z + Math.cos(a) * q; } return; }
    if (window.DERS || b.evre !== 'savas' || KAYIP.bayrak.atla || (dersBek -= dt) > 0 || G.hal) return; const L = DUSMAN.canli || [];
    for (const d of L) { if (dersN[d.tur] || !/^(kiskac|balonbalik|papagan)$/.test(d.tur) || d.durum === 'dogus' || d.durum === 'yenildi') continue; dersN[d.tur] = 1; const s = window.ANLATICI && ANLATICI.dikkat ? ANLATICI.dikkat(d.tur + '_ders') : (b.soyle(d.tur + '_ders'), true); if (s === false) continue; ders = { d, t: 0, el: window.ISARET && ISARET.el ? ISARET.el(d.x, d.z, { tur: 'vur', sure: 6 }) : null }; return; }
  }
})();
