/* 5. diyar: Kor Dağı. Sarmal yükselen teraslar, lav ırmakları, buz çiçekleri. Süsler: dekor_kor.js. Sahibi: b_kor. */
(function () {
  'use strict';
  if (!window.BOLUM && !window.KOR_TANIM) window.KOR_TANIM = {};
  const cicek = [[-8.4, -32.2], [-13.4, -32.4], [-17.3, -28.3], [1.6, -58.2], [11.6, -61.6], [-21.9, -26.4]], goz = [[-5.4, -53.4, 'a5'], [.6, -54.0, 'a5'], [18.6, -66, 'a6'], [13.2, -66.6, 'a6']];
  const E = (ad, x, z, rx, rz, y) => ({ ad, tur: 'elips', x, z, rx, rz, y, dalga: .28 });
  const harita = {
    tema: 'kor', tohum: 11, sinir: [-30, -94, 31, 6],
    alanlar: [E('a0', 0, 0, 5.6, 4.4, 0), E('a1', 13, -9, 7, 6, .8), E('a2', 22, -24, 7, 6, 1.8), E('a3', 8, -36, 8, 6, 2.8), E('a4', -10, -30, 8, 6, 3.4), E('g1', -25, -25, 4, 3.8, 3.4), E('fener', -16, -46, 4.4, 4.2, 4), E('a5', -2, -56, 8, 6, 4.8), E('a6', 15, -64, 7, 6, 5.6), E('dev', 0, -84, 8, 7.6, 6.4)],
    yollar: [{ nok: [[0, 0], [5, -1.2], [9, -5.5], [13, -9]], en: 3.4, basamak: 1 }, { nok: [[13, -9], [19.4, -12], [22.8, -17.4], [22, -24]], en: 3.4 }, { nok: [[22, -24], [18.6, -31], [13, -35], [8, -36]], en: 3.4, basamak: 1 }, { nok: [[8, -36], [2, -38], [-4, -34.5], [-10, -30]], en: 3.4 }, { nok: [[-10, -30], [-17, -28.4], [-25, -25]], en: 3.6, iz: .1 }, { nok: [[-10, -30], [-15, -36], [-17, -41], [-16, -46]], en: 3.2, basamak: 1 }, { nok: [[-16, -46], [-11, -50.4], [-7, -54], [-2, -56]], en: 3.2 }, { nok: [[-2, -56], [5, -61], [10, -64], [15, -64]], en: 3.4, basamak: 1 }, { nok: [[15, -64], [12.4, -71], [5.4, -75.4], [0, -84]], en: 3.8 }],
    delik: [
      { nok: [[24.0, -14.35], [21.7, -15.25], [19.4, -16.2]], en: 1.9, tur: 'lav', y: .95 }, { x: 26.4, z: -26.6, rx: 1.9, rz: 1.3, tur: 'lav' }, { x: 3.2, z: -32.6, rx: 1.7, rz: 1.2, tur: 'lav' },
      { nok: [[-20.6, -33], [-19.6, -30], [-19.4, -27], [-21, -21.5]], en: 2.1, tur: 'lav', y: 3.12 }, { x: -11.2, z: -34.5, rx: 1.2, rz: .8, tur: 'lav' }, { x: 4.6, z: -56.4, rx: 1.3, rz: 1.0, tur: 'lav' }, { x: -7.6, z: -59, rx: 1.5, rz: 1.0, tur: 'lav' }, { x: 19.6, z: -61, rx: 1.5, rz: 1.0, tur: 'lav' },
      { nok: [[7.1, -71.3], [8.6, -73.6], [10.1, -75.9]], en: 2.2, tur: 'lav', y: 5.75 }, { x: 0, z: -96, rx: 13, rz: 6, tur: 'lav', y: 6.1 }],
    kopru: [{ nok: [[20.5, -13.2, 1.26], [22.9, -17.3, 1.62]], en: 2.5, kavis: .3 }, { nok: [[11.0, -72.2, 6.0], [6.1, -75.0, 6.26]], en: 2.8, kavis: .35 }],
    acik: [[20.9, -13.9, 1], [21.7, -15.25, 1.1], [22.5, -16.6, 1], [10.2, -72.6, 1.1], [8.6, -73.6, 1.2], [6.9, -74.5, 1.1], [-21.9, -26.4, 1], [-2.4, -91, 2], [0, -91.4, 2], [2.4, -91, 2], [-8.4, -32.2, 1], [-13.4, -32.4, 1], [-17.3, -28.3, 1], [1.6, -58.2, 1], [11.6, -61.6, 1]].concat(goz.map(g => [g[0], g[1], 1.1])),
    isiklar: [
      { x: -3.4, z: -2.9, tur: 'korcanak' }, { x: 3.4, z: -3.6, tur: 'korcanak' }, { x: 8.2, z: -11.6, tur: 'demirfener' }, { x: 17.4, z: -13.0, tur: 'korcanak', r: 4 }, { x: 24.8, z: -18.6, tur: 'demirfener' }, { x: 18.4, z: -28, tur: 'korcanak' }, { x: 12.6, z: -40.2, tur: 'korcanak' }, { x: 4.0, z: -40.8, tur: 'demirfener' },
      { x: -8, z: -35.2, tur: 'korcanak' }, { x: -13.2, z: -39, tur: 'demirfener' }, { x: -20.2, z: -43.6, tur: 'demirfener' }, { x: -9, z: -53.4, tur: 'demirfener' }, { x: -5, z: -61.2, tur: 'korcanak' }, { x: 7, z: -65, tur: 'demirfener' }, { x: 15.8, z: -70.2, tur: 'korcanak', r: 3.4 },
      { x: -6.6, z: -80.6, tur: 'korcanak', r: 5 }, { x: 6.8, z: -80.8, tur: 'korcanak', r: 5 }, { x: 0, z: -90.6, r: 7, guc: 1.1, hale: 0, renk: '#ff7a2a' }, { x: -25, z: -26.6, r: 4, renk: '#6ae0ff', guc: .8 }].concat(cicek.map(c => ({ x: c[0], z: c[1], r: 2.6, renk: '#5ad0ff', guc: .5, hale: 1 }))),
    koy: [
      ['ocakbaca', -4.9, -1.6, { yon: .5 }], ['ors', -3.9, 1.5, { yon: .5 }], ['akcaagac', 1.0, -5.2, { boy: 1.1, no: 0 }], ['sancak', 5.6, -4.0, { yon: -.2, no: 0 }], ['komurarabasi', 4.2, 1.9, { yon: -.5 }],
      ['ejderheykel', 7.4, -7.0, { yon: .3, no: 1 }], ['ejderyuva', 17.6, -5.8, { yon: .3 }], ['akcaagac', 11, -15.4, { boy: 1.15, no: 1 }], ['kbazalt', 14.6, -15.8, { boy: 1 }], ['ejderbas', 18.6, -9.6, { yon: -.9, boy: .9 }],
      ['ejderheykel', 18.7, -15.2, { yon: 1.0, no: 0, boy: 1.0 }], ['ejderheykel', 24.6, -16.4, { yon: -.6, no: 1, boy: 1.0 }],
      ['ocakbaca', 27.4, -29.0, { yon: -.4, no: 1 }], ['akcaagac', 21.2, -30.6, { boy: 1.15, no: 2 }], ['kbazalt', 24.6, -30.6, { boy: .95 }], ['sancak', 17, -27.0, { yon: .3, no: 1 }], ['tutendelik', 27.2, -21.2],
      ['ejderbas', 8.6, -42.4, { boy: 1.05, yon: 0 }], ['akcaagac', 15.0, -39.6, { boy: 1.1, no: 1 }], ['komurarabasi', 13.6, -33.4, { yon: .6 }], ['akcaagac', 1.6, -42, { boy: 1.05, no: 0 }], ['sancak', 6.0, -41.8, { no: 0 }], ['sancak', 11.2, -41.6, { no: 0 }],
      ['kbazalt', -10.6, -36.4, { boy: 1.05 }], ['akcaagac', -5.0, -36.2, { boy: 1.1, no: 2 }], ['tutendelik', -3.4, -28.2], ['ejderheykel', -16.8, -33.4, { yon: .5, no: 0 }], ['ejderyuva', -26.6, -27.4], ['akcaagac', -28.4, -26.4, { boy: 1, no: 0 }], ['obsidyen', -22.8, -27.6, { boy: 1.2 }], ['kbazalt', -24.4, -29.4, { boy: 1 }],
      ['akcaagac', -19.8, -48.4, { boy: 1.1, no: 1 }], ['ors', -19.3, -45.6, { yon: .7 }], ['ocakbaca', -16.6, -50.4, { yon: .1 }],
      ['ejderheykel', -8.4, -56, { yon: .8, no: 1 }], ['ejderbas', -1.0, -62.5, { boy: 1.05, yon: .15 }], ['akcaagac', 3.2, -63.4, { boy: 1.05, no: 2 }], ['kbazalt', -5.4, -62.6, { boy: 1 }], ['sancak', 5.2, -57.0, { yon: -.5, no: 1 }],
      ['ocakbaca', 19.4, -68.4, { yon: -.4 }], ['akcaagac', 16.4, -70.4, { boy: 1.1, no: 0 }], ['ejderyuva', 20.4, -64.8], ['komurarabasi', 10.2, -59.4, { yon: .4 }], ['kbazalt', 22.4, -66.8, { boy: 1.05 }],
      ['ejderheykel', 12.8, -73.9, { yon: .1, no: 0, boy: 1.05 }], ['ejderheykel', 9.4, -70.2, { yon: .2, no: 1, boy: 1.05 }], 
      ['devhalka', 0, -84, { yon: 0, no: 0 }], ['ejderheykel', -7.8, -85, { yon: 1.1, no: 1, boy: 1.2 }], ['ejderheykel', 7.9, -85, { yon: -1.1, no: 0, boy: 1.2 }], ['kbazalt', -10.6, -89.6, { boy: 1.35, y: 5.0 }], ['kbazalt', 10.6, -89.6, { boy: 1.35, y: 5.0 }], ['kbazalt', -13, -94, { boy: 1.7, y: 5.2 }], ['kbazalt', 13, -94, { boy: 1.7, y: 5.2 }], ['sancak', -6.8, -78.4, { yon: .4, no: 0 }], ['sancak', 6.8, -78.0, { yon: -.4, no: 0 }]]
  };
  /* ---------- lav gözleri: turuncu işaret dolar, fışkırır; düşmana da vurur ---------- */
  let G = [], ders = {}, el = null, elT = 0, istek = null;
  function gozKur(b) { G = goz.map((g, i) => { const m = DUNYA.nesne('tutendelik'); m.position.set(g[0], DUNYA.y(g[0], g[1]) - .06, g[1]); m.scale.set(.95, .6, .95); b.grup.add(m); return { x: g[0], z: g[1], y: m.position.y, alan: g[2], t: 3 + i * 2.6 % 5, is: null, m }; }); }
  function gozler(b, dt) {
    for (let i = 0; i < G.length; i++) { const g = G[i]; if (b.alan !== g.alan || b.evre !== 'savas') { if (g.is) { g.is.bitir(true); g.is = null; } g.t = Math.max(g.t, 2.5 + i % 2 * 3); g.m.scale.y = .6; continue; }
      const once = g.t; g.t -= dt; if (g.t <= 1.5 && once > 1.5 && window.ISARET) { g.is = ISARET.goster({ tur: 'daire', x: g.x, z: g.z, r: 1.5, anlam: 'kac', sure: 1.5, dolar: true }); if (window.SES) SES.cal('lavFokurda', { guc: .5, x: g.x }); }
      g.m.scale.y = .6 + (g.t < 1.5 ? .22 * Math.sin(g.t * 24) * (1 - g.t / 1.5) + .2 * (1 - g.t / 1.5) : 0);
      if (g.t <= 0) { g.t = 7 + b.rnd() * 3; g.is = null; const p = { x: g.x, y: g.y + .3, z: g.z }; if (window.EFEKT) { EFEKT.patla(p, { tur: 'lav', boy: 1 }); } if (window.SES) SES.cal('lav', { guc: .8, x: g.x }); if (KAMERA.it) KAMERA.it(2, .1); if (window.SAVAS) SAVAS.vur({ kaynak: g, takim: 'dost', bicim: { tur: 'daire', x: g.x, z: g.z, r: 1.5 }, guc: 24, itme: 6, sersem: 1.2, ozellik: 'ates' }); const O = OYUNCU, dx = O.x - g.x, dz = O.z - g.z; if (Math.hypot(dx, dz) < 1.5 + O.r * .5) O.vurul({ guc: 1, yon: Math.atan2(dx, dz), itme: 6, kaynak: null }); } }
  }
  /* ---------- ilk karşılaşma: söz ve gösteren el aynı anda ---------- */
  function ogret(b, k, x, z, bitti) { if (b.atla || ders[k] || window.KAYIT && KAYIT.ders && MV.q && MV.q.has('atla')) return; ders[k] = 1; if (window.DERS) { istek = { ad: k.replace('_ders', ''), soz: k, yer: () => ({ x, z, r: .5 }), halka: .95, bekle: true, sn: 16, ok: bitti }; return; } if (window.ANLATICI) (ANLATICI.dikkat || ANLATICI.soyle).call(ANLATICI, k); if (window.ISARET) { if (el) el.e.bitir(); const h = ISARET.goster({ tur: 'halka', x, z, r: .95, en: .16, anlam: 'git' }); el = { e: { bitir() { h.bitir(); this.i.bitir(); }, i: ISARET.el(x, z, { tur: 'vur', hedef: { x, z } }) }, bitti, t: 0 }; } }
  function kurDeco(b) { cicek.forEach((c, i) => { const q = KOR.buzCicek(b, c[0], c[1], { r: i === 5 ? 4.8 : i === 2 ? 3.9 : 3.2 }); if (q) b['cicek' + i] = q; }); gozKur(b); }
  BOLUM.tanim('kor', {
    sira: 5, yoldas: 'hala', dev: 'harli', muzik: 'kor', renk: { perde: '#8a2c34', gok: '#e8501f', sis: null, isik: '#ffe6d4', golge: '#4a2a5c' }, hava: null, harita,
    basla: { x: -1, z: 1, yon: 2.4 }, devAlani: { x: 0, z: -84, r: 7 }, devKapi: { x: 2.9, z: -77.4, yon: -.45, en: 3.4 },
    alanlar: [
      { ad: 'a1', x: 13, z: -9, r: 5, dalga: [[['korcuk', 2]], [['korcuk', 4]], [['korcuk', 4]]] },
      { ad: 'a2', x: 22, z: -24, r: 5, dalga: [[['yavruejder', 1]], [['yavruejder', 2], ['korcuk', 2]], [['yavruejder', 2], ['korcuk', 3]]] },
      { ad: 'a3', x: 8, z: -36, r: 5.4, dalga: [[['firinkap', 1]], [['yavruejder', 3]], [['firinkap', 1], ['korcuk', 4]]] },
      { ad: 'a4', x: -10, z: -30, r: 5.4, dalga: [[['korcuk', 4]], [['yavruejder', 2], ['firinkap', 1]], [['*yavruejder', 1], ['korcuk', 4]]] },
      { ad: 'fener', x: -16, z: -46, r: 3.4, dinlen: true },
      { ad: 'a5', x: -2, z: -56, r: 5.4, dalga: [[['yavruejder', 2], ['korcuk', 3]], [['firinkap', 2], ['korcuk', 2]], [['firinkap', 1], ['yavruejder', 3]]] },
      { ad: 'a6', x: 15, z: -64, r: 5, dalga: [[['firinkap', 1], ['korcuk', 2]], [['yavruejder', 3], ['korcuk', 1]], [['yavruejder', 1], ['korcuk', 2]]], seckin: 'firinkap', kapi: { x: 13.2, z: -69.8, yon: 0.35, en: 3.8 } }, { ad: 'pusu', x: 9.3, z: -72.8, r: 2, dalga: [[['yavruejder', 1]]] }],
    sandiklar: [{ x: 11.8, z: -39.4, tur: 'tahta' }, { x: -25, z: -25.4, tur: 'gizli' }, { x: -5.6, z: -59.6, tur: 'gumus' }, { x: 10.0, z: -66.6, tur: 'altin' }, { x: 11.9, z: -66.2, tur: 'tahta' }],
    comlekler: [[2.6, -2.2], [3.3, -1.7], [8.6, -9.2], [16.8, -11.2], [17.5, -10.7], [23.6, -19.4], [18.0, -25.4], [18.9, -30.0], [19.7, -29.6], [2.6, -35.2], [-1.4, -37.8], [-14.6, -36.6], [-23.4, -23.6], [-22.8, -24.4], [-11.0, -49.2], [-11.8, -49.9], [5.4, -59.8], [6.3, -60.0], [20.6, -62.9], [12.0, -68.2], [-11.2, -51.4], [-10.4, -52], [-9.6, -52.5]],
    fenerler: [[-16.8, -46.8], [17.2, -67.9]],
    async kur(b) { ders = {}; el = istek = null; KOR.lavBoya(); const km = b.kemer = DUNYA.nesne('ejderkemer'); if (km) { km.position.set(2.9, DUNYA.y(2.9, -77.4), -77.4); km.rotation.y = -.45; km.scale.setScalar(1.1); b.kemerY = km.position.y; b.kemerT = 0; b.grup.add(km); } kurDeco(b); await MV.nefes(); },
    guncelle(b, dt) {
      KOR.guncelle(dt); gozler(b, dt); const O = OYUNCU;
      if (b.kemer && b.kemer.visible && (b.evre === 'dev' || b.evre === 'bitti')) { b.kemerT += dt / 1.3; const k = Math.min(1, b.kemerT); b.kemer.position.y = b.kemerY - 5 * k * k; if (k >= 1) b.kemer.visible = false; }   // savaşta Feza'yı örtmesin: yere gömülür
      if (istek && window.DERS && window.DERS.ver(istek)) istek = null;
      if (b.lavBak && window.DERS) for (const g of G) if (g.is && b.alan === g.alan && g.t < 1.45 && g.t > 1) { const O = OYUNCU, l = Math.hypot(O.x - g.x, O.z - g.z) || 1, kx = (O.x - g.x) / l, kz = (O.z - g.z) / l; if (l < 5 && window.DERS.ver({ ad: 'lav', soz: 'lav_ders', tur: 'yuru', halka: .8, sn: 7, bekle: true, yer: () => O, hedef: () => ({ x: g.x + kx * 3.6, z: g.z + kz * 3.6 }), yavas: () => g.is ? .35 : 0, ok: () => !g.is && Math.hypot(O.x - g.x, O.z - g.z) > 1.6 })) { b.lavBak = 0; break; } }
      if (el) { el.t += dt; if (el.bitti() || el.t > 14) { el.e.bitir(); el = null; } }
      if (b.evre === 'gez' && b.cicek2 && !b.cicek2.say && !ders.gizli && Math.hypot(O.x + 14.6, O.z + 29) < 2.2) { ders.gizli = 1; ogret(b, 'buzcicek_ders', cicek[2][0], cicek[2][1], () => b.cicek2.say > 0); }
    },
    alanBasla(b, ad) {
      if (ad === 'a4' && b.cicek0) ogret(b, 'buzcicek_ders', cicek[0][0], cicek[0][1], () => b.cicek0.say > 0);
      if (ad === 'a5' && !ders.lav_ders) { ders.lav_ders = 1; if (window.DERS) b.lavBak = 1; else if (window.ANLATICI && !(MV.q && MV.q.has('atla'))) (ANLATICI.dikkat || ANLATICI.soyle).call(ANLATICI, 'lav_ders'); G.forEach(g => { if (g.alan === 'a5') g.t = g === G[0] ? 3.2 : 7.2; }); }
    },
    alanBitti() { istek = null; if (el) { el.e.bitir(); el = null; } }, bosalt() { KOR.bosalt(); G = []; el = null; }, bilgi(b) { return { cicek: KOR.cicekler.map(c => c.say) }; }
  });
})();
