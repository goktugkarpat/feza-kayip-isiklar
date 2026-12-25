/* 3. diyar: Kristal Ocak (Baba; dev: Kral Takır). Yerleşim, süsler, raylar, maden arabaları, yüz kapısı, gizli köşe, dersler. Sahibi: b_ocak */
(function () {
  'use strict';
  const PI = Math.PI, sin = Math.sin, cos = Math.cos, MV_ = '#58e6f2', PB = '#ff7fd0', SR = '#ffcf5a', MR = '#b48cff';
  const A = { b0: [0, 0, 5, 4, 0], a1: [0, -14, 7, 6, 0], a2: [0, -31, 9, 8, -.6], a3: [-20, -34, 7, 6, 0], a4: [20, -30, 7, 6, 0], fn: [0, -47, 4, 3.4, -.5], a5: [12, -58, 8, 6.2, -.8], g1: [28, -55, 3.6, 3.4, -.8], a6: [-6, -70, 7, 6, -1.2], dev: [0, -90, 8.6, 8, -1.6] };
  /* alanın kenarında bir nokta: aci 0 doğu, 90 kuzey (yukarı), 180 batı, 270 güney; pay sınırdan dışarı */
  const kn = (ad, aci, pay = .6) => { const a = A[ad], q = aci * PI / 180; return [a[0] + cos(q) * (a[2] + pay), a[1] - sin(q) * (a[3] + pay)]; };
  const koy = [], isik = [];
  const K = (tur, ad, aci, pay, o = {}) => { const [x, z] = kn(ad, aci, pay); koy.push([tur, x, z, Object.assign({ yon: 0 }, o)]); return [x, z]; };
  /* ışıklı kristal: nesne + zemine düşen renkli ışık */
  const KR = (ad, aci, pay, renk, boy = 1, o = {}) => { const [x, z] = K(o.tur || (boy > 1.05 ? 'ocKrDev' : 'ocKr'), ad, aci, pay, Object.assign({ renk, boy, yon: (aci * .7) % 1 - .5 }, o)); isik.push({ x: x + (A[ad][0] - x) * .14, z: z + (A[ad][1] - z) * .14 + .3, y: (o.y || 0) + 1.1 * boy, r: 2.6 + 1.9 * boy, renk, guc: o.guc || .72 }); };

  /* ---- başlangıç: madenin girişi, ray buradan başlar ---- */
  K('ocTunel', 'b0', 152, .7, { boy: 1 }); K('ocYuz', 'b0', 62, 1.6, { boy: 1.0, no: 1, renk: '#ffe4f0', yon: -.35 }); KR('b0', 12, .5, PB, .85); KR('b0', 112, 1.0, MV_, 1.0); K('ocLamba', 'b0', 58, -.3, { yon: PI }); K('ocKasa', 'b0', 188, .1, { no: 0, yon: .3 }); K('ocFici', 'b0', 208, .1, { no: 0 });
  /* ---- a1: kazı alanı ---- */
  K('ocYuz', 'a1', 128, 1.0, { boy: .85, no: 0, renk: '#e4ecff', yon: .25 }); KR('a1', 104, 1.3, MV_, 1.2, { no: 0 }); K('ocVinc', 'a1', 52, .5, { boy: 1.05, yon: PI * .86 }); KR('a1', 30, .7, PB, 1.0); KR('a1', 168, .5, SR, .9); K('ocGeod', 'a1', 4, .7, { renk: PB, boy: 1.0, yon: -.5 }); K('ocBayrak', 'a1', 78, .3, { renk: '#d04a86' }); K('ocLamba', 'a1', 118, -.35); K('ocFici', 'a1', 40, -.3, { no: 1 }); K('ocYuzk', 'a1', 200, .5, { no: 1, renk: '#ffd8b8', boy: .9, yon: .4 }); KR('a1', 330, .4, MV_, .6); KR('a1', 214, .5, PB, .55);
  koy.push(['ocDestek', .9, -5.4, { yon: 0 }]);
  /* ---- a2: göbek, dönen ray, yüz kapısı ---- */
  koy.push(['ocKemer', .7, -19.7, { yon: 0 }], ['ocLamba', -10.6, -36.1, {}], ['ocLamba', 10.4, -33.1, { yon: PI }], ['ocBayrak', -12.2, -36.0, { renk: '#e09a3c' }], ['ocBayrak', 12.2, -33.1, { renk: '#35a89a' }]);
  for (const [a, r, c, q] of [['a5', 8, '#ff9a5c', .34], ['a4', 7.5, '#4cd8e0', .26], ['a3', 7.5, '#ffc88c', .26], ['a6', 7.5, '#ff9ad0', .22], ['a1', 6.5, '#ffd0a0', .22], ['b0', 5.5, '#ffc890', .3]]) isik.push({ x: A[a][0], z: A[a][1], r, renk: c, guc: q, hale: 0 });
  KR('a2', 132, .9, MV_, 1.35, { no: 1 }); KR('a2', 48, .9, PB, 1.35, { no: 0 }); K('ocBayrak', 'a2', 113, .0, { renk: '#4a8ee0' }); K('ocBayrak', 'a2', 67, .0, { renk: '#d04a86' }); K('ocGeod', 'a2', 156, .5, { renk: SR, yon: .5 }); K('ocDikit', 'a2', 24, .8, { boy: 1.1 }); KR('a2', 212, .5, PB, .8); KR('a2', 328, .5, SR, .8); K('ocLamba', 'a2', 146, -.4); K('ocLamba', 'a2', 34, -.4, { yon: PI }); K('ocYuzk', 'a2', 340, .8, { no: 0, renk: '#cfe4ff' });
  /* ---- a3: uyuyan yüzler salonu ---- */
  K('ocYuz', 'a3', 58, .9, { boy: 1.15, no: 1, renk: '#ffd0c0' }); K('ocYuz', 'a3', 90, 1.1, { boy: 1.45, no: 0, renk: '#d4e8ff' }); K('ocYuz', 'a3', 122, .9, { boy: 1.1, no: 1, renk: '#d8f4c8', yon: .3 }); KR('a3', 146, .7, PB, 1.15); KR('a3', 176, .7, MV_, .95); K('ocYuzk', 'a3', 198, .4, { no: 1, renk: '#fff0b0' }); K('ocYuzk', 'a3', 216, .6, { no: 0, renk: '#ffc8d8', boy: .85 }); KR('a3', 34, .5, SR, .9); K('ocLamba', 'a3', 106, -.6); K('ocFici', 'a3', 74, -.2, { no: 0 }); KR('a3', 316, .4, MV_, .6); K('ocBayrak', 'a3', 160, .1, { renk: '#e09a3c' });
  /* ---- a4: kristal bahçesi ---- */
  KR('a4', 92, 1.4, MV_, 1.6, { no: 1 }); KR('a4', 62, .9, PB, 1.25, { no: 0 }); KR('a4', 122, .9, SR, 1.15); K('ocGeod', 'a4', 38, .6, { renk: MV_, boy: 1.25, yon: -.4 }); K('ocGeod', 'a4', 146, .4, { renk: PB, boy: .95, yon: .4 }); KR('a4', 12, .6, MR, .95); K('ocVinc', 'a4', 344, 1.0, { yon: PI, boy: .9 }); K('ocLamba', 'a4', 76, -.6, { yon: PI }); K('ocKasa', 'a4', 356, -.1, { no: 1, yon: -.3 }); KR('a4', 214, .4, PB, .6); K('ocDikit', 'a4', 24, 1.6, { boy: 1.3 });
  /* ---- dinlenme ---- */
  KR('fn', 142, .7, PB, .9); KR('fn', 104, 1.0, MV_, 1.1, { no: 1 }); K('ocYuzk', 'fn', 160, .4, { no: 1, renk: '#ffe0b0' }); K('ocDikit', 'fn', 190, .7, { boy: .9 }); K('ocBayrak', 'fn', 76, .3, { renk: '#e09a3c' });
  /* ---- a5: demirhane ---- */
  K('ocFirin', 'a5', 97, 1.0, { boy: 1.15, kati: 1 }); isik.push({ x: 11.2, z: -62.1, y: .8, r: 5.5, renk: '#ff7a2c', guc: .8 }); K('ocOrs', 'a5', 62, -.5, { boy: 1.1, yon: .3 }); K('ocKasa', 'a5', 46, .3, { no: 1 }); KR('a5', 74, 1.1, PB, 1.15); KR('a5', 200, 1.0, MV_, 1.2); K('ocBayrak', 'a5', 112, .4, { renk: '#d04a86' }); K('ocArabaK', 'a5', 330, -.2, { yon: .6 }); KR('a5', 222, .4, MV_, .7); KR('a5', 352, .5, SR, .7); K('ocYuzk', 'a5', 306, .5, { renk: '#cfe4ff', no: 0, boy: .8 }); K('ocLamba', 'a5', 150, -.4);
  /* ---- gizli köşe: kristal mağara ---- */
  KR('g1', 88, .5, SR, 1.35, { no: 1, guc: 1 }); KR('g1', 40, .4, PB, 1.0); KR('g1', 136, .4, MV_, 1.0); K('ocGeod', 'g1', 8, .3, { renk: SR, yon: -.6 }); KR('g1', 320, .3, MR, .6); KR('g1', 220, .3, SR, .6);
  /* ---- a6: seçkinin tahtı ---- */
  K('ocYuz', 'a6', 112, .9, { boy: 1.35, no: 1, renk: '#ffd0e4', yon: .15 }); K('ocYuz', 'a6', 66, .9, { boy: 1.35, no: 1, renk: '#c8f0ff', yon: -.15 }); KR('a6', 140, .8, MV_, 1.2); KR('a6', 40, .8, SR, 1.1); K('ocBayrak', 'a6', 128, .0, { renk: '#4a8ee0' }); K('ocBayrak', 'a6', 52, .0, { renk: '#e09a3c' }); KR('a6', 176, .6, PB, 1.0); K('ocDikit', 'a6', 196, .8); K('ocLamba', 'a6', 150, -.5); K('ocLamba', 'a6', 20, -.4, { yon: PI }); K('ocFici', 'a6', 342, .1, { no: 1 }); KR('a6', 226, .4, MR, .6);
  koy.push(['ocKemer', -4.2, -78.4, { yon: 0 }]);
  /* ---- dev alanı: raylı salon; ortası bomboş ---- */
  for (const [q, c, s, n] of [[50, '#ff9a8c', 1.25, 0], [72, '#8cc4ff', 1.5, 0], [108, '#ffe08a', 1.5, 0], [130, '#a8e89a', 1.25, 0]]) K('ocYuz', 'dev', q, .75, { renk: c, boy: s, no: n, yon: (90 - q) * -.008 });
  KR('dev', 90, 1.4, SR, 1.7, { no: 1, guc: 1 }); KR('dev', 152, 1.2, MV_, 1.3); KR('dev', 28, 1.2, PB, 1.3); KR('dev', 176, .9, PB, 1.0); KR('dev', 4, .9, MV_, 1.0); K('ocBayrak', 'dev', 142, .7, { renk: '#d04a86' }); K('ocBayrak', 'dev', 38, .7, { renk: '#4a8ee0' }); K('ocLamba', 'dev', 160, .1); K('ocLamba', 'dev', 20, .1, { yon: PI }); K('ocYuzk', 'dev', 200, .8, { no: 1, renk: '#ffd8b8' }); K('ocYuzk', 'dev', 340, .8, { no: 0, renk: '#d8c8ff' }); KR('dev', 218, .6, MR, .6); KR('dev', 322, .6, SR, .6);
  isik.push({ x: 0, z: -90, r: 8, renk: '#ffe0b0', guc: .32, hale: 0 });

  const elips = (cx, cz, rx, rz, n = 14) => { const L = []; for (let i = 0; i < n; i++) { const a = i / n * 2 * PI; L.push([cx + cos(a) * rx, cz + sin(a) * rz]); } return L; };
  const TON = { a1: '#7c96a4', a2: '#a89480', a3: '#ac8498', a4: '#6c9ca4', fn: '#a89470', a5: '#ac9080', g1: '#ac9c68', a6: '#848cb0', dev: '#a49094' };   // her odanın ışığı ayrı
  const D = (ad, x) => Object.assign({ ad, tur: 'elips', ton: TON[ad], x: A[ad][0], z: A[ad][1], rx: A[ad][2], rz: A[ad][3], y: A[ad][4], dalga: .3 }, x);
  const TUM = ['b0', 'a1', 'a2', 'a3', 'a4', 'fn', 'a5', 'g1', 'a6', 'dev'], KRENK = ['#58e6f2', '#8a9cff', '#ff7fd0', '#58e6f2', '#c89cff', '#ff9ad8', '#ffd890'];

  let S = null; // bölümün canlı parçaları
  const atla = () => KAYIP.bayrak.atla, soyle = k => { if (window.ANLATICI) ANLATICI.dikkat ? ANLATICI.dikkat(k) : ANLATICI.soyle(k); };
  /* ilk karşılaşma dersi: söz + gösteren el + altın halka aynı anda; çocuk yapınca biter */
  function ders(k, yer, bitti, sn = 7, vur = true) { if (!S || S.gor[k] || atla()) return; S.gor[k] = 1; if (window.KAYIT && KAYIT.ders && KAYIT.ders(k) > 2) return; dersBit(); soyle(k); const y = yer(); S.d = { yer, bitti, t: sn, el: window.ISARET && ISARET.el ? ISARET.el(y.x, y.z, { tur: vur ? 'vur' : 'yuru', y: y.y, hedef: y.hedef }) : null, h: window.ISARET && y.halka ? ISARET.goster({ tur: 'halka', x: y.x, z: y.z, r: y.halka, en: .22, anlam: 'git' }) : null }; }
  function dersBit() { const d = S && S.d; if (!d) return; S.d = null; if (d.el) d.el.bitir(); if (d.h) d.h.bitir(); if (window.ANLATICI && ANLATICI.dersBitti) ANLATICI.dersBitti(); }
  const DUS = { takir2: 'takir2_ders', yarasacik: 'yarasacik_ders', kostebek: 'kostebek_ders' };

  BOLUM.tanim('ocak', {
    sira: 3, yoldas: 'baba', dev: 'takir', muzik: 'ocak', hava: 'toz', renk: { perde: '#3a2a72', gok: '#120d2c', sis: null, isik: '#fff0e0', golge: '#3a2a6c' },
    harita: {
      tema: 'ocak', tohum: 12, sinir: [-29, -100, 33, 5], alanlar: TUM.map(a => D(a, a === 'dev' ? { dalga: .15 } : null)),
      yollar: [{ nok: [[0, 0], [1.2, -7], [0, -14]], en: 3.5 }, { nok: [[0, -14], [1.4, -21.5], [0, -31]], en: 3.5 }, { nok: [[0, -31], [-10, -33.6], [-20, -34]], en: 3.3 }, { nok: [[0, -31], [10, -30.7], [20, -30]], en: 3.3 }, { nok: [[0, -31], [0, -38], [0, -47]], en: 3.4 }, { nok: [[0, -47], [5, -51.4], [12, -58]], en: 3.3 }, { nok: [[12, -58], [20, -56], [28, -55]], en: 2.9 }, { nok: [[12, -58], [3, -65], [-6, -70]], en: 3.4 }, { nok: [[-6, -70], [-4.4, -78], [-3, -83.4]], en: 3.6 }],
      delik: [{ nok: [[11, -46.5], [7.6, -48.6], [4.2, -52], [1, -55], [-3, -57.5]], en: 1.8, tur: 'su' }, { x: -4.6, z: -17, rx: 1.7, rz: 1.1, tur: 'su' }, { x: 23.4, z: -33, rx: 1.9, rz: 1.2, tur: 'su' }, { x: -24.6, z: -31.4, rx: 1.3, rz: .9, tur: 'su' }],
      kopru: [{ nok: [[3.9, -49.7], [7.6, -53.4]], en: 2.5 }],
      dis: { tur: 'kaya', yuk: 3.2, y: -3 }, acik: [[0, -90, 7.8], [0, -40.6, 3.4], [21.8, -55.6, 1.6]],
      koy, isiklar: isik,
      boya: { ana: ['#8c80a8', '#776c9e'], leke: '#a08cac', yol: ['#9c7a68', '#b48f78'] }, temaEk: { odak: .34, ort: '#e2d4f4', isikGuc: .95, haleGuc: .7, huzme: 0, p: { mantar: [['#3c8cf0', '#a4fcff', '#8cdcff'], ['#d05ce0', '#ffd0ff', '#ff9ce8'], ['#f0943c', '#fff0b8', '#ffc868']], mantarIsi: .4, kayaUst: null } },
      huzme: [[-3, -11.5, 1.5, 7], [4.5, -33, 1.8, 7], [-18, -36, 1.8, 7], [22, -31, 1.6, 7], [14, -59, 1.8, 7], [28, -55, 1.6, 7], [-5, -71, 1.6, 7]],
      toz: [{ tur: 'isik', renk: '#a4f4ff', renk2: '#ffb4ec', sayi: 80, boy: .055, hiz: [.05, .12, 0] }],
      leke: [{ tur: 'catlak', sik: .07, boy: [1.4, 2.4], oba: .45 }, { tur: 'cakil', sik: .10, boy: [.8, 1.3] }, { tur: 'yosun', sik: .08, boy: [1.6, 2.8], yol: .3 }],
      serp: [
        { tur: ['ocSarp', 'ocSarp', 'ocDikit'], sik: .26, d: [1.7, 7], boy: [.9, 1.5], ara: 1.1, alcak: 'kaya', duz: 0, kati: 0 },
        { tur: ['ocKrDev'], sik: .05, d: [2.2, 6], boy: [.8, 1.2], ara: 1.2, alcak: 'ocKr', duz: 0, kati: 0, renk: KRENK },
        { tur: ['ocKr', 'ocDikit', 'ocKr', 'kaya'], sik: .42, d: [.3, 3.4], boy: [.55, 1.0], ara: .75, alcak: 'ocFiliz', kati: 0, duz: 0, renk: KRENK },
        { tur: 'kaya', sik: .7, d: [-.05, 1.2], boy: [.35, .75], ara: .6, kati: 0, duz: 0 },
        { tur: 'ocFiliz', sik: .8, d: [-.7, .9], boy: [.7, 1.4], ara: .4, duz: 0, oba: .42, renk: KRENK, yol: .1 },
        { tur: 'mantar', sik: .5, d: [-.9, .6], boy: [.7, 1.2], ara: .4, kati: 0, duz: 0, oba: .5, yol: .2 },
        { tur: ['kaya', 'ocFiliz'], sik: 1.6, kiyi: [.15, .6], boy: [.25, .5], ara: .42, duz: 0, kati: 0 },
        { tur: 'cakil', sik: .5, d: [-1.3, .2], boy: [.7, 1.2], yol: .1 }]
    },
    basla: { x: 0, z: 1, yon: PI }, devAlani: { x: 0, z: -90, r: 7 }, devKapi: { x: -4.4, z: -77.2, yon: 0, en: 3.6 },
    alanlar: [
      { ad: 'a1', x: 0, z: -14, r: 5.2, dalga: [[['takir2', 1]], [['takir2', 3]], [['takir2', 2], ['yarasacik', 1]]] },
      { ad: 'a2', x: 0, z: -31, r: 6.4, dalga: [[['takir2', 3]], [['yarasacik', 3], ['takir2', 1]], [['takir2', 2], ['yarasacik', 2]]] },
      { ad: 'a3', x: -20, z: -34, r: 5.4, dalga: [[['kostebek', 1]], [['kostebek', 2], ['yarasacik', 2]], [['takir2', 2], ['kostebek', 1]]] },
      { ad: 'a4', x: 20, z: -30, r: 5.4, dalga: [[['yarasacik', 3]], [['takir2', 2], ['yarasacik', 2]], [['*kostebek', 1], ['yarasacik', 2]]] },
      { ad: 'fn', x: 0, z: -47, r: 3, dinlen: true },
      { ad: 'a5', x: 12, z: -58, r: 5.8, dalga: [[['takir2', 2], ['kostebek', 1], ['yarasacik', 1]], [['kostebek', 2], ['yarasacik', 2], ['takir2', 1]], [['takir2', 2], ['kostebek', 2]]] },
      { ad: 'a6', x: -6, z: -70, r: 5.4, dalga: [[['yarasacik', 3], ['takir2', 1]], [['takir2', 2], ['kostebek', 1]], [['kostebek', 1], ['yarasacik', 1]]], seckin: 'takir2' }, { ad: 'pusu', x: -4.8, z: -75.4, r: 2, dalga: [[['kostebek', 1]]] }],
    sandiklar: [{ x: -23.6, z: -37.4, tur: 'tahta' }, { x: 24.4, z: -28.2, tur: 'gumus' }, { x: 28.4, z: -56.6, tur: 'gizli', icerik: 'fenerasa' }, { x: 17.8, z: -60.4, tur: 'tahta' }, { x: -7.8, z: -73.3, tur: 'tahta' }],
    comlekler: [[-2.6, -2.4], [-1.9, -3.0], [3.1, -2.2], [-4.6, -10.9], [4.9, -17.4], [5.5, -16.6], [2.6, -23.6], [-7.0, -27.0], [7.2, -26.6], [-15.4, -31.2], [-16, -37.8], [15.4, -26.8], [16.4, -34.2], [-2.8, -47.2], [17.6, -55], [26, -53.2], [30.2, -54.2], [-10.8, -67], [-.6, -72.6], [-6.4, -80.6], [-7.0, -79.6], [6.4, -54.9], [5.7, -55.6], [7.1, -55.5]],
    fenerler: [[-1.8, -48.2], [-1.4, -66.8]],
    async kur(b) {
      const g = b.grup, O = window.OCAK; S = { b, gor: {}, d: null, peek: 0, cark: [], araba: [], kapi: null, catlak: null }; if (!O) return; const ekle = iz => { g.add(iz.grup); return iz; };
      const r1 = ekle(O.ray([[-4.4, -2.6], [-2.4, -1.0], [.2, -1.6], [1.1, -6], [.6, -10], [-.4, -14], [.9, -19], [1.2, -23]])); await MV.nefes();
      const don = ekle(O.ray(elips(0, -31, 6.1, 4.9, 16), { kapali: true })); await MV.nefes();
      const r3 = ekle(O.ray([[-25.4, -36.6], [-20, -36.2], [-15, -34.6], [-10, -33.4], [-7.6, -32.8]])), r4 = ekle(O.ray([[7.6, -30.6], [11, -30.6], [16, -29.4], [21, -27.8], [25.2, -28.6]])); await MV.nefes();
      const r5 = ekle(O.ray([[5.6, -59.4], [9, -57.4], [13, -56.8], [17, -57.4], [19, -58.6]])), r6 = ekle(O.ray([[-11.6, -72.6], [-7, -72.4], [-3, -71.2], [0, -69.2]])); await MV.nefes();
      const ar = (iz, s, bas, son) => { const a = O.araba(iz, { s, bas, son, itildi: () => { if (S && S.d && S.d.araba) dersBit(); } }); g.add(a.grup); S.araba.push(a); return a; };
      S.ana = ar(don, don.boy * .30); /* bas, son: araba geçitlerin içinde duramaz */ ar(r3, 7, .7, 10); ar(r4, 11, 8.6); ar(r5, 3.8, 3.8); ar(r6, 1.2, .7, 7); await MV.nefes();
      S.kapi = O.yuzKapi(0, -40.7); g.add(S.kapi.grup); await MV.nefes();
      const m = O.mozaik(5.2); m.position.set(0, DUNYA.y(0, -90) - .43, -90); g.add(m); const m2 = O.mozaik(4.3); m2.position.set(0, DUNYA.y(0, -31) - .43, -31); g.add(m2); await MV.nefes();
      S.catlak = O.catlak(21.6, -55.6, PI / 2 - .15, () => { b.izAkit(28, -55, 3); }); g.add(S.catlak.grup);
      for (const [x, y, z, s, h] of [[-5.9, 2.6, -21.6, 1.05, .5], [-4.0, 1.2, -21.2, .62, -.82], [18.6, 1.6, -65.0, 1.0, -.45], [-13.8, 1.1, -75.2, .9, .5]]) { const c = O.cark(x, y, z, s, h); g.add(c); S.cark.push(c); }
      const by = KAYIP.bayrak, n = ['a1', 'a2', 'a3', 'a4', 'fn', 'a5', 'a6'].indexOf(by.alan || ''); if (n > 3 || by.dev) { S.kapi.hemenAc(); }
    },
    alanBasla(b, ad) {
      if (!S) return; if (ad === 'a2' && S.ana) { const a = S.ana; if (window.DERS) { S.istek = { ad: 'araba', soz: 'araba_ders', yer: () => ({ x: a.x, z: a.z, y: a.y + .7, r: .9 }), halka: 1.25, bekle: true, sn: 16, ok: () => a.gidiyor || a.tur > 0 }; return; } ders('araba_ders', () => ({ x: a.x, z: a.z, y: a.y + 1.3, halka: 1.25 }), () => a.gidiyor || a.tur > 0, 9); if (S.d) S.d.araba = 1; }
    },
    alanBitti(b, ad) {
      if (!S) return; dersBit(); const k = S.kapi; if (!k) return; if (ad === 'a2') { S.goster = 2.6; if (!atla()) b.soyle('ocak_kapi'); } if (ad === 'a3') { S.goster = 2.2; S.yak = [0, .7]; } if (ad === 'a4') { S.goster = 2.2; S.yak = [1, .7]; }
      if (ad === 'a5' && S.catlak && !S.catlak.acik && window.EFEKT) S.parla = 0;
    },
    guncelle(b, dt) {
      if (!S) return; for (const a of S.araba) a.guncelle(dt); for (const c of S.cark) c.rotation.z += dt * c.userData.hiz; if (S.kapi) S.kapi.guncelle(dt); if (S.catlak) S.catlak.guncelle(dt);
      /* kapıya kısa bakış: göz yanar, ağız açılır */
      if (S.goster > 0) { if (!S.bakis) { S.bakis = 1; KAMERA.cerceve({ x: 0, z: -39.2, boy: 9.5, sure: .6 }); if (OYUNCU.kilitle) OYUNCU.kilitle(true); } S.goster -= dt; if (S.yak && (S.yak[1] -= dt) <= 0) { const i = S.yak[0]; S.yak = null; S.kapi.yak(i); if (S.kapi.goz[0] && S.kapi.goz[1]) S.goster += 1.3; } if (S.goster <= 0) { S.bakis = 0; KAMERA.cerceve(null); if (OYUNCU.kilitle) OYUNCU.kilitle(false); } }
      if (S.istek && b.evre === 'savas' && window.DERS.ver(S.istek)) S.istek = null;
      /* yeni tür ilk göründüğünde ders */
      if (!window.DERS && b.evre === 'savas' && !S.d && window.DUSMAN) for (const d of DUSMAN.canli) if (DUS[d.tur] && !S.gor[DUS[d.tur]]) { ders(DUS[d.tur], () => ({ x: d.x, z: d.z, y: (d.y || 0) + (d.boy || 1) * .5 }), () => d.can < d.canMax || d.can <= 0, 7); break; }
      const q = S.d; if (q) { q.t -= dt; const y = q.yer(); if (q.el) { q.el.x = y.x; q.el.z = y.z; q.el.y = y.y; } if (q.h) { q.h.x = y.x; q.h.z = y.z; } if (q.t <= 0 || q.bitti()) dersBit(); }
      /* gizli kristal arada ışıldar */
      if (S.catlak && !S.catlak.acik && window.EFEKT && EFEKT.kivilcim) { S.parla = (S.parla || 0) - dt; if (S.parla <= 0) { S.parla = 1.1; if (Math.hypot(OYUNCU.x - 21.6, OYUNCU.z + 55.6) < 13) EFEKT.kivilcim(new THREE.Vector3(21.3, DUNYA.y(21.3, -55.6) + .5 + b.rnd(), -55.2), { renk: '#ffe08a', n: 4 }); } }
    },
    bosalt() { if (S) { dersBit(); for (const a of S.araba) a.bitir(); if (S.catlak && window.SAVAS && SAVAS.cikar) SAVAS.cikar(S.catlak.nesne); if (S.bakis) KAMERA.cerceve(null); } S = null; },
    bilgi() { return S ? { gozler: S.kapi && S.kapi.goz, araba: S.araba.map(a => [a.tur, a.devirdi || 0]), gizli: !!(S.catlak && S.catlak.acik) } : {}; }
  });
})();
