/* 6. diyar: BULUT KALELERİ. Yerleşim, yol, alanlar, zıpzıp bulutlar, rüzgâr gülleri, Vuu'nun silueti, yavru balina, unutma sisi. Görünüş: dekor_bulut.js. Sahibi: b_bulut. */
(function () {
  'use strict';
  /* zor kip: alana fazladan dalga; okunurken bakılır, ayar oyun ortasında değişebilir */
  function zorDalga(a, ek) { var n = a.dalga, z = n.concat(ek); Object.defineProperty(a, 'dalga', { get: function () { return window.ZORLUK && ZORLUK.zorMu ? z : n; }, enumerable: true, configurable: true }); return a; }
  const PI = Math.PI, sin = Math.sin, cos = Math.cos, hyp = Math.hypot, kis = MV.kis, W = window.ZEMIN && ZEMIN.BULUT;
  const A = {
    a0: { x: 0, z: 0, rx: 7, rz: 6, y: 0 }, a1: { x: 21, z: -16, rx: 8.5, rz: 8, y: 1 }, a2: { x: -4, z: -34, rx: 9, rz: 8, y: 2 }, a3: { x: 23, z: -52, rx: 9.5, rz: 8, y: 3 }, g1: { x: 47, z: -45, rx: 5, rz: 5, y: 3.6 },
    a4: { x: -5, z: -70, rx: 9.5, rz: 8.5, y: 4 }, fn: { x: -29, z: -82, rx: 6, rz: 5.5, y: 4.6 }, a5: { x: -6, z: -101, rx: 10, rz: 8, y: 5.4 }, dev: { x: 20, z: -123, rx: 9.3, rz: 9.3, y: 6.4 } };
  const TON = { a1: '#86a0b4', a2: '#a08cb0', a3: '#b08c84', g1: '#8c84bc', a4: '#8c96b4', fn: '#b49478', a5: '#a488a8', dev: '#9490b8' };
  const ic = (a, x, z) => [A[a].x + x * A[a].rx, A[a].z + z * A[a].rz], K3 = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t];
  /* der: 0 kuzey, 90 doğu; d kenardan dışarı */
  const ken = (a, der, d) => { const q = der * PI / 180, s = sin(q), c = cos(q), R = 1 / hyp(s / A[a].rx, c / A[a].rz) + d; return [A[a].x + s * R, A[a].z - c * R]; };
  const KP = [[[2.7, -39.6], [15.3, -47.3]], [[-13.2, -74.2], [-23.8, -79.5]]];
  const YOL = [
    { nok: [[0, 0], [6.6, -2.6], [10.6, -8.2], [14.6, -12.6], [21, -16]], en: 4.4 }, { nok: [[21, -16], [16.4, -22.6], [9, -24.4], [3, -28.6], [-4, -34]], en: 4.4 },
    { nok: [[-4, -34], [0, -37.4], KP[0][0]], en: 4 }, { nok: [KP[0][1], [18.6, -49.4], [23, -52]], en: 4 }, { nok: [[23, -52], [17.4, -59.6], [9.6, -61], [3.4, -65.4], [-5, -70]], en: 4.4 },
    { nok: [[-5, -70], [-10, -72.6], KP[1][0]], en: 4 }, { nok: [KP[1][1], [-26, -80.6], [-29, -82]], en: 3.8 }, { nok: [[-29, -82], [-27.4, -90], [-19.6, -94], [-13.6, -98.6], [-6, -101]], en: 4.4 }, { nok: [[-6, -101], [3.4, -103.4], [9.4, -109.6], [12.8, -116.4], [20, -123]], en: 4.6 }];
  /* öteki adaya uçuran (altın) ve olduğu yerde zıplatan (mavi) bulutlar */
  const q1 = ic('a1', -.30, -.74), q2 = ic('a2', .66, .30), q3 = ic('a3', .80, .12), q4 = ic('g1', -.66, .06);
  const ZIP = [{ x: q1[0], z: q1[1], hx: q2[0] - 1.6, hz: q2[1] - .6, k: 'a1' }, { x: q3[0], z: q3[1], hx: q4[0] + 2.2, hz: q4[1] + .9, k: 'a3' }, { x: q4[0], z: q4[1], hx: q3[0] - 2.4, hz: q3[1] - .4, k: 'a3' }]
    .concat([['a3', -.56, -.10], ['a3', .30, .60], ['a4', .60, .30], ['a4', -.50, -.44], ['a5', -.62, .30], ['a5', .50, -.46]].map(q => { const p = ic(q[0], q[1], q[2]); return { x: p[0], z: p[1] }; }));
  const GUL = [['a2', .74, -.42, -1.15], ['a4', .72, -.50, -.95], ['a5', -.76, -.40, 1.05]].map(q => { const p = ic(q[0], q[1], q[2]); return { ada: q[0], x: p[0], z: p[1], yon: q[3] }; });
  const CES = ic('a2', -.40, -.45);
  const kp = (a, tur, L) => L.map(q => { const p = ken(a, q[0], q[1]); return [tur, p[0], p[1], q[2] || {}]; });
  const KOY = [].concat(
    kp('a0', 'l_agac', [[-62, .1, { no: 0, boy: 1.1, yon: 0 }], [58, .3, { no: 2, boy: .95, yon: 0 }]]), kp('a0', 'l_koltuk', [[-96, -1.2, { no: 0, boy: .95, yon: .7 }]]),
    kp('a1', 'l_agac', [[52, .1, { no: 1, boy: 1.1, yon: 0 }], [74, .2, { no: 0, boy: .9, yon: 0 }]]), kp('a1', 'l_koltuk', [[34, -.9, { no: 1, boy: 1, yon: -.4 }]]),
    kp('a2', 'l_agac', [[-70, .2, { no: 2, boy: 1.05, yon: 0 }], [20, .3, { no: 0, boy: 1.05, yon: 0 }]]), kp('a3', 'l_agac', [[-66, .2, { no: 0, boy: 1, yon: 0 }], [70, .3, { no: 1, boy: 1, yon: 0 }]]),
    kp('g1', 'l_agac', [[-20, .1, { no: 1, boy: 1.1, yon: 0 }], [58, .1, { no: 2, boy: .9, yon: 0 }]]), kp('g1', 'l_koltuk', [[20, -1.2, { no: 0, boy: 1.15, yon: -.2 }]]),
    kp('a4', 'l_agac', [[-68, .3, { no: 1, boy: 1.05, yon: 0 }], [14, .3, { no: 2, boy: 1, yon: 0 }]]), kp('a4', 'l_koltuk', [[72, -.7, { no: 0, boy: .95, yon: -.9 }]]),
    kp('fn', 'l_agac', [[-40, .2, { no: 0, boy: 1.25, yon: 0 }], [44, .2, { no: 2, boy: 1.05, yon: 0 }]]), kp('fn', 'l_koltuk', [[-88, -1, { no: 1, boy: 1, yon: .8 }]]),
    kp('a5', 'l_agac', [[-58, .3, { no: 0, boy: 1.1, yon: 0 }], [62, .3, { no: 1, boy: 1, yon: 0 }]]));
  const ACIK = [].concat(ZIP.map(z => [z.x, z.z, 1.5]), GUL.map(v => [v.x, v.z, 1.2]), [[A.dev.x, A.dev.z, 8.6], [CES[0], CES[1], 2.6], [A.dev.x, A.dev.z - 11, 9], [A.dev.x - 11, A.dev.z - 14, 7], [A.dev.x + 11, A.dev.z - 14, 7]]);
  KP.forEach(k => { for (let i = 0; i <= 6; i++) ACIK.push([k[0][0] + (k[1][0] - k[0][0]) * i / 6, k[0][1] + (k[1][1] - k[0][1]) * i / 6, 2.3]); });
  ['a0', 'a3', 'a4', 'a5', 'fn'].forEach(k => ACIK.push([A[k].x, A[k].z, A[k].rz * .72]));
  const ISIK = [['a0', 0, -.1, 6, '#ffe0a0', .5], ['a1', .3, .3, 5.5, '#a4d4ff', .45], ['a1', -.4, -.4, 5, '#ffd0b0', .5], ['a2', -.4, -.4, 6, '#ffc0d8', .55], ['a2', .5, .3, 5, '#ffe4b0', .45], ['a3', 0, -.5, 7, '#ffd890', .6], ['a3', -.6, .4, 4.6, '#c8b0ff', .45], ['g1', 0, 0, 5, '#d0a8ff', .7], ['a4', 0, 0, 6, '#ffe8a8', .5], ['a4', .7, -.4, 5, '#a8c8ff', .5], ['fn', 0, -.1, 5.5, '#ffc070', .85], ['a5', 0, 0, 7, '#ffd0c0', .5], ['a5', -.6, -.3, 5, '#b8c8ff', .5], ['dev', 0, 0, 9, '#ffe8c4', .25], ['dev', -.7, .3, 5, '#c8a4ff', .5], ['dev', .7, .3, 5, '#c8a4ff', .5]].map(q => { const p = ic(q[0], q[1], q[2]); return { x: p[0], z: p[1], r: q[3], renk: q[4], guc: q[5], hale: 0 }; });

  let S = null;
  const yari = (a, x, z, o) => { const p = ic(a, x, z); return Object.assign({ x: p[0], z: p[1] }, o); };
  const tanim = {
    sira: 6, yoldas: 'kartal', dev: 'vuu', muzik: 'bulut', hava: null,
    renk: { perde: '#5a78c8', gok: '#8fc8ff', sis: null, isik: '#ffe6c8', golge: '#7a68b8' },
    harita: { tema: 'bulut', tohum: 26, sinir: [-37, -149, 53, 8], temaEk: W ? { yerUst: W.yerUst, yerEk: W.yerEk(A) } : {},
      alanlar: Object.keys(A).map(k => Object.assign({ ad: k, tur: 'elips', dalga: k === 'dev' ? .12 : .4, ton: TON[k] }, A[k])), yollar: YOL.map(y => Object.assign({ dalga: .22 }, y)), kopru: KP.map(k => ({ nok: k, en: 3.7, kavis: .9, tahta: W ? 0 : 1 })), koy: KOY, acik: ACIK, isiklar: ISIK },
    basla: { x: -2.4, z: 1.6, yon: 2.3 }, devAlani: { x: A.dev.x, z: A.dev.z, r: 8.5 }, devKapi: { x: 7.6, z: -107.6, yon: 2.45, en: 4.8 },
    yol: [{ x: 9, z: -24.4, r: 3, n: 1 }, { x: 9.6, z: -61, r: 3, n: 2 }, { x: 11, z: -112.6, r: 3, n: 3 }],
    alanlar: [
      { ad: 'a0', x: 2.6, z: -1.2, r: 3, dalga: [[['simsekcik', 1]]] },
      { ad: 'a1', x: A.a1.x, z: A.a1.z, r: 6, kapi: { x: 14.6, z: -23.6, yon: -2.0, en: 4.6 }, dalga: [[['simsekcik', 2]], [['simsekcik', 3]], [['simsekcik', 5]]] },
      { ad: 'a2', x: A.a2.x, z: A.a2.z, r: 6, kapi: { x: 2.4, z: -39.2, yon: 2.12, en: 4.2 }, dalga: [[['ufuruk', 1]], [['simsekcik', 3], ['ufuruk', 1]], [['simsekcik', 2], ['ufuruk', 3]]] },
      { ad: 'a3', x: A.a3.x, z: A.a3.z, r: 6, kapi: { x: 17.2, z: -59.6, yon: -2.2, en: 4.6 }, dalga: [[['koyun', 2]], [['ufuruk', 2], ['koyun', 2]], [['simsekcik', 3], ['koyun', 2]], [['ufuruk', 2], ['koyun', 2], ['simsekcik', 1]]] },
      zorDalga({ ad: 'a4', x: A.a4.x, z: A.a4.z, r: 6, kapi: { x: -13.2, z: -74.1, yon: -2.03, en: 4.2 }, dalga: [[['simsekcik', 3], ['koyun', 1]], [['ufuruk', 2], ['ucurtmacik', 3]], [['simsekcik', 2], ['ufuruk', 1], ['koyun', 1], ['ucurtmacik', 2]]] }, [[['koyun', 2], ['ucurtmacik', 3]]]),
      { ad: 'fn', x: A.fn.x, z: A.fn.z, r: 4, dinlen: true, dalga: [] },
      zorDalga({ ad: 'a5', x: A.a5.x, z: A.a5.z, r: 6.4, dalga: [[['ufuruk', 2], ['koyun', 3]], [['simsekcik', 4], ['ucurtmacik', 1]], [['ufuruk', 2], ['ucurtmacik', 2]]], seckin: 'ufuruk' }, [[['koyun', 1], ['ufuruk', 2], ['simsekcik', 2]]])],
    sandiklar: [yari('a3', .10, -.66, { tur: 'altin', icerik: 'bulutz' }), yari('g1', .20, -.40, { tur: 'gizli', icerik: null }), yari('a5', .16, -.70, { tur: 'gumus', icerik: null })],
    comlekler: [['a0', .52, -.42], ['a0', .62, -.26], ['a1', -.60, .56], ['a1', -.70, .42], ['a1', .74, -.30], ['a2', .30, .78], ['a2', .16, .84], ['a2', -.80, .20], ['a3', .52, -.60], ['a3', .64, -.48], ['a3', -.30, .80], ['g1', .56, .40], ['g1', .40, .56], ['a4', -.80, .12], ['a4', -.76, .28], ['a4', .26, .80], ['fn', -.50, .52], ['fn', -.34, .64], ['a5', .74, .30], ['a5', .66, .46], ['a5', -.20, .82], ['dev', -.80, .40], ['dev', -.72, .52], ['dev', .80, .40], ['dev', .72, .52]].map(q => ic(q[0], q[1], q[2])),
    fenerler: [ic('fn', .02, -.40)],

    async kur(b) {
      S = Object.assign(b, { uclar: [], parasut: [], guller: [], zipler: [], zipSay: 0, gulSay: 0, altin: -1, vuuT: 14, vuuYon: 1 }); if (!W) return; const T0 = performance.now(), g = b.grup, C = W.yeni(16), r = C.r, FL = W.FL;
      if (DUNYA.W && DUNYA.W.deniz) DUNYA.W.deniz.visible = false; b.deniz = W.bulutDeniz(); g.add(b.deniz); b.vuuS = W.vuuSiluet(); g.add(b.vuuS);
      const kule = (a, der, d, o) => { const p = ken(a, der, d); C.kule(p[0], p[1], Object.assign({ y: A[a].y }, o)); return p; };
      const surYay = (a, d0, d1, n, d, o) => { for (let i = 0; i < n; i++) { const p = ken(a, d0 + (d1 - d0) * i / n, d), q = ken(a, d0 + (d1 - d0) * (i + 1) / n, d); C.sur(p, q, Object.assign({ y: A[a].y, sancak: i % 2 ? undefined : (i / 2 + (o && o.s || 0)) % 3 }, o)); } };
      const bay = (a, der, d, h, renk, o) => { const p = ken(a, der, d); C.bayrak(p[0], p[1], h, renk, o); };
      /* a0: karşılama kapısı (kuzeybatı süs), iki kule arasında alçak sur */
      kule('a0', -34, .7, { h: 2.7, renk: 0, R: 1.0, dip: 3 }); kule('a0', 24, .8, { h: 2.1, renk: 1, R: .9, dip: 3 }); surYay('a0', -25, 15, 3, .55, { h: .95 }); C.firildakBahce(...ic('a0', -.66, .55), 4, .8); bay('a0', 100, .1, 2.4, 0, { boy: 1.4 });
      await MV.nefes(0);
      /* a1: yıldız uçurtma kulesi */
      { const p = kule('a1', 8, 1.2, { h: 2.6, renk: 2, R: 1.15, dip: 3 }); C.yildizUcurtma(p[0] + 3.6, A.a1.y + 5.4, p[1] + .6, 1.25, [p[0], A.a1.y + 5.4, p[1]]); surYay('a1', 18, 44, 2, .6, { h: .8, s: 1 }); C.firildakBahce(...ic('a1', .84, .30), 5, .8); C.firildakBahce(...ic('a1', -.82, .02), 4, .7); }
      /* a2: bulut çeşmesi ve gökkuşağı */
      C.cesme(CES[0], CES[1], 1.12); C.kusak(CES[0] + .3, A.a2.y - .2, CES[1] - 3.6, 4.3, .12); kule('a2', 44, 1.0, { h: 2.4, renk: 1, R: 1.0, dip: 3 }); surYay('a2', 24, 38, 1, .7, { h: .9, s: 2 }); bay('a2', -88, .1, 2.6, 2, { boy: 1.5 });
      await MV.nefes(0);
      /* a3: büyük kale (imza) */
      kule('a3', -30, 1.6, { h: 3.0, renk: 1, R: 1.1, dip: 4 }); kule('a3', -9, 2.3, { h: 4.6, renk: 0, R: 1.45, dip: 4 }); kule('a3', 17, 2.0, { h: 3.7, renk: 2, R: 1.2, dip: 4 }); kule('a3', 40, 1.4, { h: 2.6, renk: 1, R: 1.0, dip: 4 }); surYay('a3', -26, -14, 1, 1.4, { h: 1.7, s: 0 }); surYay('a3', -4, 13, 1, 1.5, { h: 2.0, s: 1 }); surYay('a3', 21, 36, 1, 1.4, { h: 1.6, s: 2 }); bay('a3', 88, .1, 2.6, 0, { boy: 1.4 });
      /* g1: yavru balinanın yuvası */
      C.kusak(A.g1.x + .4, A.g1.y - .6, A.g1.z - 6.3, 3.6, 0); C.firildakBahce(...ic('g1', .72, -.10), 4, .6); await MV.nefes(0);
      /* a4: zincirle bağlı değirmen adası */
      { const p = kule('a4', 34, 1.1, { h: 2.5, renk: 0, R: 1.05, dip: 3 }), u = [A.a4.x + 13.4, A.a4.y + .6, A.a4.z - 9.2]; C.kaleAda(u[0], u[1], u[2], 2.1, { tip: 2, renk: 1, yon: -.1 }); C.zincir([p[0] + 1, A.a4.y + 1.7, p[1] + .2], [u[0] - 2.6, u[1] - .5, u[2] + .4], 1.35); surYay('a4', -34, 4, 3, .8, { h: .95, s: 1 }); kule('a4', -40, .9, { h: 2.0, renk: 2, R: .9, dip: 3 }); C.firildakBahce(...ic('a4', -.86, -.18), 4, .7); }
      /* fn: fener adası */
      { const p = ken('fn', -14, .5); C.kule(p[0], p[1], { y: A.fn.y, h: 1.9, renk: 1, R: .9, dip: 3 }); const a = ken('fn', 30, .5), q = C.direk(a[0], a[1], 2.8, { y: A.fn.y }), e = [p[0] + .8, A.fn.y + 2.3, p[1] + .3]; C.flamaIp(e, q, { sark: .5, w: .3, h: .38 }); C.firildakBahce(...ic('fn', .80, .30), 4, .6); } await MV.nefes(0);
      /* a5: seçkinin kalesi: hilal sur */
      kule('a5', -46, 1.0, { h: 2.5, renk: 2, R: 1.05, dip: 4 }); kule('a5', -16, 1.6, { h: 3.4, renk: 0, R: 1.2, dip: 4 }); kule('a5', 16, 1.6, { h: 3.4, renk: 0, R: 1.2, dip: 4 }); kule('a5', 46, 1.0, { h: 2.5, renk: 2, R: 1.05, dip: 4 }); surYay('a5', -40, -21, 2, 1.0, { h: 1.3 }); surYay('a5', -10, 10, 1, 1.4, { h: 1.8, s: 1 }); surYay('a5', 21, 40, 2, 1.0, { h: 1.3 }); { const p = ken('a5', 0, 2.6); C.yildizUcurtma(p[0], A.a5.y + 5.2, p[1], 1.35, [ken('a5', -16, 1.6)[0], A.a5.y + 6.2, ken('a5', -16, 1.6)[1]], '#ff9ab0'); }
      /* dev: kuzey boş; yalnız yanlarda bayraklı alçak kuleler */
      kule('dev', -84, 1.2, { h: 1.7, renk: 0, R: .9, dip: 5 }); kule('dev', 84, 1.2, { h: 1.7, renk: 1, R: .9, dip: 5 }); surYay('dev', -112, -92, 1, .7, { h: .7, s: 0 }); surYay('dev', 92, 112, 1, .7, { h: .7, s: 1 }); await MV.nefes(0);
      /* gökkuşağı köprüleri */
      KP.forEach(k => C.gokkusagi(k[0], k[1], 3.7));
      /* gök: yüzen kaleler, bulutlar */
      const s = tanim.harita.sinir, D = MV.pc, devB = (x, z) => Math.abs(x - A.dev.x) < 17 && z < A.dev.z - 7;
      [[-13, -2.2, -9, 1.9, 2, 0], [12.5, -2.8, 6.4, 1.5, 1, 1], [33.5, -1.4, -8, 1.8, 1, 2], [-17.5, -.6, -25, 2.0, 2, 1], [11, -1.0, -33, 1.5, 3, 0], [35, -.4, -31, 2.1, 2, 0], [6, .2, -52, 2.0, 1, 1], [-19, .8, -47, 1.8, 3, 0], [37, .4, -62, 1.9, 1, 2], [-21, 1.4, -64, 1.9, 2, 0], [12, 1.0, -77, 2.1, 2, 2], [-9, 1.4, -86, 1.6, 3, 0], [-40, 2, -74, 1.8, 1, 0], [-33, 2.4, -99, 2.0, 2, 1], [10.6, 2.0, -93, 1.9, 1, 1], [-8, 2.6, -117, 2.0, 2, 0], [36, 3.0, -109, 1.8, 1, 0], [22, 2.0, -104, 1.7, 3, 0], [4, 3.2, -131, 1.6, 1, 2], [38, 3.2, -131, 1.6, 1, 1]].forEach(q => C.kaleAda(q[0], q[1], q[2], q[3], { tip: q[4], renk: q[5] })); await MV.nefes(0);
      [[-11.5, .8, -17, 1.2], [31, 1.6, -40, 1.15], [-18, 3, -90, 1.15]].forEach((q, i) => C.balon(q[0], q[1], q[2], { boy: q[3], renk: [['#ff9ab0', '#fff1e6'], ['#8fc4ff', '#fff1e6'], ['#ffc94a', '#fff1e6']][i] }));
      /* ada etekleri: kabarık bulut kuşakları */
      for (const k in A) { const a = A[k], L = Math.round((a.rx + a.rz) * (D ? 1.15 : .8)); for (let i = 0; i < L; i++) { const q = i / L * 2 * PI + r() * .25, R = 2.2 + r() * 1.1, x = a.x + cos(q) * (a.rx + R), z = a.z + sin(q) * (a.rz + R); if (DUNYA.mesafe(x, z) > -1.7 || k === 'dev' && sin(q) < -.3) continue; C.bulut(x, a.y - 3.2 - r() * .8, z, 1.1 + r() * .7); } await MV.nefes(); }
      for (let i = 0; i < (D ? 90 : 46); i++) { const x = s[0] - 8 + r() * (s[2] - s[0] + 16), z = s[1] - 2 + r() * (s[3] - s[1] + 10); if (DUNYA.mesafe(x, z) < -4.5) C.bulut(x, devB(x, z) ? -1 - r() * 2 : -4.5 - r() * 4, z, 1.4 + r() * 1.3, { gez: 1.5 }); }
      await MV.nefes(0); C.bitir(g); b.susUcgen = C.ucgen; await MV.nefes(0);
      W.zipzip(b, ZIP); GUL.forEach(f => b.guller.push(W.gul(b, f)));
      b.yavru = W.yavru(); { const p = ic('g1', -.05, -.25); b.yv = { x: p[0], z: p[1], t: 0, sev: 0 }; b.yavru.position.set(p[0], A.g1.y, p[1]); b.yavru.rotation.y = -.5; g.add(b.yavru); }
      /* unutma sisi: a4'ten sonra başlar, koruyucuya yaklaştıkça artar */
      const L = [], sis = (x, z, boy, guc) => L.push([x, DUNYA.y(x, z) + .5, z, boy, guc]); [['a4', .75, -.7, 3, .3], ['a4', -.8, .6, 3, .3], ['fn', -.8, -.6, 3, .4], ['fn', .8, .7, 3, .35], ['a5', -.85, .5, 3.6, .5], ['a5', .9, -.4, 3.6, .55], ['a5', .2, .95, 3.4, .45], ['a5', -.3, -.95, 3.6, .5]].forEach(q => { const p = ic(q[0], q[1], q[2]); sis(p[0], p[1], q[3], q[4]); }); [[3, -101.4], [6.6, -107.4], [12.6, -110.4], [10.6, -117], [15.4, -114.6]].forEach((p, i) => sis(p[0], p[1], 3.2, .5 + i * .06)); for (let i = 0; i < 9; i++) { const p = ken('dev', 40 + i * 35, .2); sis(p[0], p[1], 4, .75); }
      for (let i = 0; i < 6; i++) L.push([A.dev.x - 13 + i * 5.2, A.dev.y - 2.4, A.dev.z - 12 - (i % 3) * 4, 6, .6]); b.sis = W.sisTul(L); g.add(b.sis); b.kurSn = performance.now() - T0;
    },
    guncelle(b, dt) {
      if (!W || !b.deniz) return; const O = OYUNCU, m = KAMERA.merkez, yz = (O.y || 0); b.deniz.position.x = m.x; b.deniz.position.z = m.z - 9;
      W.zipAdim(b, dt); for (let i = 0; i < b.guller.length; i++) W.gulAdim(b, b.guller[i], dt); W.ucAdim(b, dt);
      /* Vuu: yolun altından ağır ağır geçer; yol1'de hemen gelir. Koruyucu alanında çekilir (gerçeği orada). */
      const v = b.vuuS, u = v.material.uniforms.uA; if (!b.vuuY1 && hyp(O.x - 9, O.z + 24.4) < 4.5) { /* yol1: köprünün altındaki açıklıktan belirgin geçer */ b.vuuY1 = 1; b.vuuO = 1; b.vuuG = 0; v.visible = true; u.value = 0; v.position.set(27, A.a2.y - 6, -32); if (DUNYA.golge) DUNYA.golge({ tur: 'balina', x: 21, z: -17, hx: -2.3, hz: -1.35, boy: 6.2, guc: .85, sn: 11 }); v.rotation.y = Math.atan2(-2.1, -1.0); if (window.SES && SES.cal) SES.cal('ruzgar', { guc: .35, hiz: .5 }); }
      if (b.evre === 'dev' || b.evre === 'bitti') { u.value = Math.max(0, u.value - dt); v.visible = u.value > 0; }
      else if (b.vuuO) { b.vuuG += dt; const t = b.vuuG / 11; u.value = kis(Math.min(t * 7, (1 - t) * 6), 0, 1); v.position.x -= 2.1 * dt; v.position.z -= 1.0 * dt; if (t >= 1) { b.vuuO = 0; v.visible = false; b.vuuT = 16; } }
      else if (v.visible) { b.vuuG += dt; const t = b.vuuG / 15, s = b.vuuYon; u.value = kis(Math.min(t * 6, (1 - t) * 6), 0, 1); v.position.x += s * 2.35 * dt; v.position.z += -1.25 * dt + (m.z - b.vuuMz) * .8; v.position.x += (m.x - b.vuuMx) * .8; b.vuuMx = m.x; b.vuuMz = m.z; v.rotation.y = Math.atan2(s * 2.35, -1.25) + sin(b.t * .4) * .08; if (t >= 1) { v.visible = false; b.vuuT = 16; b.vuuYon = -s; } }
      else if ((b.vuuT -= dt) <= 0) { b.vuuG = 0; v.visible = true; u.value = 0; b.vuuMx = m.x; b.vuuMz = m.z; const s = b.vuuYon, y = yz - 7.5; v.position.set(m.x - s * 16, y, m.z - 1 + 7); if (window.SES && SES.cal) SES.cal('ruzgar', { guc: .35, hiz: .5 }); }
      /* yavru balina: Feza gelince uyanır, çevresinde bir tur yüzer, sevinir */
      const y = b.yv; if (y && b.yavru) { const uz = hyp(O.x - y.x, O.z - y.z), Y = b.yavru; if (uz < 3.4 && O.durum === 'serbest' && !y.sev) { y.sev = 1; y.t = 0; if (window.SES && SES.cal) SES.cal('kalp', { guc: .7, hiz: .8 }); if (window.EFEKT && EFEKT.kalp) EFEKT.kalp({ x: y.x, y: A.g1.y + 1.4, z: y.z }, { n: 4 }); }
        if (y.sev) { y.t += dt; const k = kis(y.t / .8, 0, 1), a = y.t * 1.25; Y.position.set(y.x + sin(a) * 2.1 * k, A.g1.y + .3 + 1.0 * k + sin(y.t * 2.2) * .18, y.z + (1 - cos(a)) * -1.2 * k + .6 * k); Y.rotation.y = a + PI / 2; Y.rotation.z = -.18 * k; } else { Y.position.y = A.g1.y + .04 + sin(b.t * 1.6) * .04; Y.scale.set(1 + sin(b.t * 1.6) * .015, 1 + sin(b.t * 1.6) * .03, 1); } }
      /* dersler */
      if (window.DERS && DERS.ver) { if (b.evre === 'savas' && b.alan === 'a3' && !b.zipD && (b.zipB = (b.zipB || 0) + dt) > 2) { const z = b.zipler[3]; if (DERS.ver({ ad: 'zipla', soz: 'zipla_ders', yer: () => z, halka: 1.3, bekle: true, sn: 14, ok: () => b.zipSay > 0 })) b.zipD = 1; } if (b.evre === 'savas' && b.alan === 'a2' && !b.gulD && (b.gulB = (b.gulB || 0) + dt) > 6) { const f = b.guller[0]; if (DERS.ver({ ad: 'firildak', soz: 'firildak_ders', yer: () => f, halka: 1.35, bekle: true, sn: 14, ok: () => b.gulSay > 0 })) b.gulD = 1; } }
      /* uyanış: sis altına döner, bütün gök ısınır */
      if (b.altin >= 0 && b.altin < 1) { b.altin = Math.min(1, b.altin + dt / 2.5); const k = b.altin, U = ZEMIN.U; b.sis.material.uniforms.uAlt.value = k; b.sis.material.uniforms.uG.value = 1 - .55 * k; b.deniz.material.uniforms.uAlt.value = k; if (!b.ort0) { b.ort0 = U.uOrt.value.clone(); b.sis0 = U.uSis.value.clone(); b.ort1 = new THREE.Color('#fff0c8'); b.sis1 = new THREE.Color('#ffe2c4'); } U.uOrt.value.lerpColors(b.ort0, b.ort1, k); U.uSis.value.lerpColors(b.sis0, b.sis1, k); }
    },
    alanBasla() { }, alanBitti() { },
    bosalt(b) { if (window.KAMERA && b.ucus > 0) KAMERA.cerceve(null); (b.guller || []).forEach(v => window.SAVAS && SAVAS.cikar && SAVAS.cikar(v)); (b.uclar || []).forEach(u => { if (u.d) { u.d._uc = null; u.d = null; } }); S = null; },
    bilgi(b) { return { zip: b.zipSay, gul: b.gulSay, sus: Math.round(b.susUcgen || 0), kurSn: Math.round(b.kurSn || 0) }; }
  };
  if (window.OLAY) { const alt = () => { if (S && S.altin < 0) S.altin = 0; }; OLAY.on('uyanis', v => { if (v && v.diyar === 'bulut' && v.evre === 'goz') alt(); }); OLAY.on('dev', v => { if (v && v.evre === 'son') alt(); }); }
  BOLUM.tanim('bulut', tanim);
})();
