/* 6. diyar: ŞAPKALI KALE. Yerleşim, odalar, ışık, armağan kutuları, ilk karşılaşma dersleri. Sahibi: b_kale. Nesneler: src/dekor_kale.js */
(function () {
  'use strict';
  const PI = Math.PI, sin = Math.sin, cos = Math.cos, hyp = Math.hypot;
  /* ---------- yer ---------- */
  const e = (ad, x, z, rx, rz, y) => ({ ad, tur: 'elips', x, z, rx, rz, y, dalga: .08 });
  const ALAN = [e('a0', 0, 0, 5.4, 4.4, 0), e('a1', 0, -14, 8.2, 6.2, .4), e('a2', 17, -22, 7.4, 6.2, 1.2), e('a3', 17, -39, 7.4, 6.2, 1.2), e('g1', 31, -39, 4, 3.8, 1.2), e('a4', 0, -44, 9, 7, 2), e('fener', -16, -44, 4.2, 4, 2), e('a5', -14, -60, 8.2, 6.3, 2.8), e('a6', 3, -71, 7.6, 6.2, 3.6), e('dev', 3, -91, 8.4, 8, 3.6)];
  const y = (nok, en, o) => Object.assign({ nok, en, dalga: .05 }, o);
  const YOL = { a0: y([[0, 0], [0, -7], [0, -14]], 3.2), a1: y([[0, -14], [7, -15.4], [11.5, -19.5], [17, -22]], 3.2), a2: y([[17, -22], [18.2, -30], [17, -39]], 3.2), a3: y([[17, -39], [9, -40.5], [0, -44]], 3.2), g1: y([[17, -39], [31, -39]], 2.6, { iz: 0 }), a4: y([[0, -44], [-16, -44]], 3.2), fener: y([[-16, -44], [-17, -52], [-14, -60]], 3.2), a5: y([[-14, -60], [-5, -65], [3, -71]], 3.2), a6: y([[3, -71], [3, -81], [3, -91]], 3.4) };
  const YL = Object.values(YOL), al = ad => ALAN.find(a => a.ad === ad), DV = { x: 3, z: -91, r: 7 };
  const yolU = (x, z) => { let m = 1e9; for (const q of YL) for (let i = 0; i + 1 < q.nok.length; i++) { const a = q.nok[i], b = q.nok[i + 1], vx = b[0] - a[0], vz = b[1] - a[1], t = MV.kis(((x - a[0]) * vx + (z - a[1]) * vz) / (vx * vx + vz * vz), 0, 1); m = Math.min(m, hyp(x - a[0] - vx * t, z - a[1] - vz * t) - q.en / 2); } return m; };
  const icU = (x, z, h) => ALAN.some(a => a !== h && hyp((x - a.x) / (a.rx + .4), (z - a.z) / (a.rz + .4)) < 1);
  const KOY = [], ISIK = [], CAN = { mum: [], kitap: [], kart: [], goz: [], tavsan: [] };
  /* yer(alan, saat yönünde derece: 0 kuzey 90 doğu, kenardan dışarı u) */
  function yer(ad, der, d) { const a = al(ad), q = der * PI / 180, s = sin(q), c = cos(q), R = 1 / hyp(s / a.rx, c / a.rz) + d; const nx = s / a.rx, nz = -c / a.rz, l = hyp(nx, nz); return { x: a.x + s * R, z: a.z - c * R, yon: Math.atan2(-nx / l, -nz / l), a }; }
  function k(tur, ad, der, d, o) { o = o || {}; const p = yer(ad, der, d), disari = d > .15; let yo = p.yon; if (Math.abs(der) < 100) yo *= .8; KOY.push([tur, p.x, p.z, Object.assign({ yon: yo }, disari ? { y: p.a.y + (o.alt || 0), kati: 0 } : null, o)]); return p; }
  const i = (x, z, r, renk, guc, o) => ISIK.push(Object.assign({ x, z, r, renk, guc: guc || .8, hale: 0 }, o));
  /* arka duvar: kapıları ve yolları kendisi atlar */
  let dn = 0; const DESEN = [0, 1, 3, 0, 2, 1, 0, 3];
  function duvar(ad, bas, son, L) { const a = al(ad); let q = bas, n = 0; while (q <= son) { const p = yer(ad, q, .75); if (yolU(p.x, p.z) > 1.55 && !icU(p.x, p.z, a)) { const no = L ? L[n % L.length] : DESEN[dn++ % 8]; if (no != null) { const w = k('k_duvar', ad, q, .75, { no, boy: 1 }), yo = w.yon * (Math.abs(q) < 100 ? .8 : 1); if (no === 1) for (const s of [-.13, .13]) CAN.goz.push({ x: w.x + cos(yo) * s + sin(yo) * .58, y: a.y + 1.53, z: w.z - sin(yo) * s + cos(yo) * .58 }); if (no === 0) i(w.x + sin(yo) * 1.5, w.z + cos(yo) * 1.5, 2.9, '#ffb050', .8); } } n++; const s = sin(q * PI / 180), c = cos(q * PI / 180), g = hyp(c * a.rx, s * a.rz) + .8; q += 3.75 / g * 180 / PI; } }
  function korkuluk(ad, bas, son) { const a = al(ad); let q = bas; while (q <= son) { const p = yer(ad, q, .12); if (yolU(p.x, p.z) > .75 && !icU(p.x, p.z, a)) k('k_korkuluk', ad, q, .16, { yon: p.yon, y: a.y - .06 }); const s = sin(q * PI / 180), c = cos(q * PI / 180); q += 1.86 / (hyp(c * a.rx, s * a.rz) + .1) * 180 / PI; } }
  /* arkasındaki (kuzeyindeki) yürünen yeri örtmeyecek en yüksek tepe */
  const tavan = (x, z, r) => { let t = 99; for (let dz = 0; dz < 15; dz += .5) for (let dx = -r; dx <= r; dx += r / 2) { const X = x + dx, Z0 = z - dz; let h = null; for (const a of ALAN) if (hyp((X - a.x) / a.rx, (Z0 - a.z) / a.rz) < 1) h = a.y; if (h == null && yolU(X, Z0) < 0) h = 1.2; if (h != null) t = Math.min(t, h + dz * .9 - .6); } return t; };
  const BEKLE = [], dik = (tur, x, z, no, boy, alt, H, r) => BEKLE.push(() => { const y0 = Math.min(alt, tavan(x, z, r * boy) - H * boy); if (y0 + H * boy > -2.5) KOY.push([tur, x, z, { no, boy, yon: (x * 7 % 1) * .4 - .2, y: y0, kati: 0 }]); });
  const kule = (x, z, no, boy, alt) => dik('k_kule', x, z, no, boy || 1, alt == null ? -1 : alt, (5.4 + no * .7) * 1.74, 1.9);
  const ada = (x, z, no, boy, yy) => dik('k_ada', x, z, no, boy || 1, yy == null ? -1.6 : yy, 3.9, 1.6);
  const mumlar = (ad, L) => L.forEach(([der, d, h]) => { const p = yer(ad, der, d); CAN.mum.push({ x: p.x, z: p.z, y: p.a.y + h, b: 1.15 }); });
  const saksi = (ad, der, d, no, renk) => { const p = k('k_saksi', ad, der, d, { no, y: al(ad).y }); CAN.tavsan.push({ x: p.x, z: p.z, y: p.a.y + .60, tur: 'saksi', b: .82, yon: p.yon * .5, renk: renk || '#fff4ea' }); };
  const SIC = '#ffc470', MOR = '#b48cff', MAV = '#74b4ff', PEM = '#ff8cb8', YES = '#7cf0b0';

  /* a0: köprübaşı; ilk bakışta kocaman eğri kapı ve kuleler */
  k('k_kemer', 'a0', 0, .9, { yon: 0, boy: 1 }); kule(-6.4, -7.2, 0, 1); kule(6.6, -7.6, 1, .95); kule(-9.6, -2, 2, .8, -2); k('k_mum', 'a0', -44, -.35, { no: 1 }); k('k_mum', 'a0', 44, -.35, { no: 1 }); k('k_satranc', 'a0', -78, -.4, { no: 2 }); k('k_sapka', 'a0', 80, .0, { no: 1, y: 0 }); saksi('a0', 108, -.2, 0); saksi('a0', -108, -.2, 1); korkuluk('a0', 58, 302); ada(9.5, 1.5, 1, 1, -2.2); ada(-9, 5, 0, .9, -2.4);
  i(0, -1, 5.4, SIC, .55); i(0, -7, 3, SIC, .35);
  /* a1: satranç avlusu */
  duvar('a1', -78, 60, [0, 3, 1, 0, 2, 1, 0]); k('k_satranc', 'a1', -34, -.7, { no: 0, boy: 1.15 }); k('k_satranc', 'a1', -62, -.55, { no: 1, boy: 1.1 }); k('k_satranc', 'a1', 14, -.7, { no: 3, boy: 1.1 }); k('k_satranc', 'a1', -100, -.45, { no: 2, boy: 1.1 }); k('k_satranc', 'a1', 118, -.4, { no: 2 }); k('k_zirh', 'a1', -14, -.55, {}); k('k_mum', 'a1', 38, -.5, { no: 0 }); k('k_mum', 'a1', -82, -.3, { no: 1 }); k('k_devkart', 'a1', 62, -.3, { no: 1 }); saksi('a1', -118, -.3, 0); saksi('a1', 134, -.3, 1, '#d8c8ff'); korkuluk('a1', 96, 262); kule(-11, -20, 1, 1.05); kule(5.5, -24.5, 0, 1.0); kule(-12.4, -9, 2, .85, -2); ada(12.5, -9.5, 1, 1.1, -1.6);
  mumlar('a1', [[-50, .3, 3.0], [-24, .2, 3.3], [2, .2, 2.9], [26, .2, 3.3]]); i(0, -14, 7, SIC, .5); i(-5, -17.4, 3.5, MAV, .4); i(5.4, -12, 3.2, PEM, .3); CAN.kart.push({ x: 5.8, z: -19.4, y: 2.9, r: .8, f: 0, b: 1 }, { x: -7.4, z: -18.6, y: 3.2, r: .7, f: 2, b: .9, renk: '#ffe8f4' });
  /* a2: kütüphane */
  duvar('a2', -62, 100, [0, null, 0, null, 0, 1, 0]); k('k_kitaplik', 'a2', -40, .1, { no: 0, y: 1.2 }); k('k_kitaplik', 'a2', -12, .0, { no: 1, y: 1.2 }); k('k_kitaplik', 'a2', 42, .0, { no: 0, y: 1.2 }); k('k_kitaplik', 'a2', 72, .0, { no: 1, y: 1.2 }); k('k_kure', 'a2', 98, -.8, { boy: 1.05 }); k('k_kitap', 'a2', -62, -.6, { no: 2 }); k('k_kitap', 'a2', 56, -1.0, { no: 1 }); k('k_kitap', 'a2', 128, -.5, { no: 0 }); k('k_kitap', 'a2', -26, -1.0, { no: 0, boy: .9 }); k('k_merdiven', 'a2', -84, .9, { y: 1.2, yon: .3 }); k('k_mum', 'a2', 118, -.4, { no: 0 }); k('k_saat', 'a2', 24, .1, { y: 1.2, boy: .95 }); saksi('a2', 148, -.3, 1); korkuluk('a2', 108, 285); kule(27, -29, 2, 1.05, 0); kule(8, -30.4, 1, 1.1, 0); kule(27.6, -17, 0, .9, -1.4); ada(23, -11.5, 0, 1.1, -1.4);
  i(17, -22, 6.2, SIC, .55); i(14, -26, 3.4, SIC, .5); i(21.4, -25, 3.4, SIC, .5); i(23, -20, 3, MAV, .4); mumlar('a2', [[-24, .2, 3.6], [58, .2, 3.6], [88, .2, 3.2]]);
  CAN.kitap.push({ x: 14, z: -27.6, y: 4.0, r: 1.5, f: 0, h: 1, renk: '#e0508c' }, { x: 20.8, z: -27.2, y: 3.8, r: 1.3, f: 2, h: -1.2, renk: '#6c90f4' }, { x: 23.6, z: -23.4, y: 3.7, r: 1, f: 4, h: .9, renk: '#58d0b8' }, { x: 10.4, z: -25, y: 3.8, r: 1, f: 5, h: 1.1, renk: '#ffb050' });
  /* a3: mutfak */
  duvar('a3', -58, 62, [2, 0, null, 0, 1, 0]); k('k_ocak', 'a3', -4, .55, { y: 1.2 }); k('k_kazan', 'a3', 40, -.75, { boy: 1.05, isikRenk: YES }); k('k_sofra', 'a3', -46, -.8, { boy: 1 }); k('k_sise', 'a3', 62, -.4, { no: 0 }); k('k_sise', 'a3', 22, -.3, { no: 1 }); k('k_sise', 'a3', -24, -.4, { no: 2 }); k('k_sofra', 'a3', 124, -.9, { boy: .85 }); k('k_mum', 'a3', -100, -.35, { no: 1 }); k('k_zirh', 'a3', -70, -.2, { y: 1.2 }); saksi('a3', 145, -.2, 0, '#ffe0c8'); korkuluk('a3', 104, 256); kule(24, -48, 0, 1.0, 0); kule(9.5, -48.5, 2, 1.0, 0); kule(30, -30.5, 1, .8, -3.5);
  i(17, -43.4, 4.4, '#ff9c50', .6); i(17, -39, 6, SIC, .48); i(21.6, -42, 3.4, YES, .6); mumlar('a3', [[-34, .3, 3.0], [22, .3, 3.2], [52, .3, 2.9]]); CAN.kart.push({ x: 13.4, z: -44.6, y: 3.2, r: .6, f: 1, b: .8 });
  /* g1: tablonun arkasındaki gizli oda */
  duvar('g1', -70, 80, [3, 0, 2, 3]); k('k_sapka', 'g1', 40, -.5, { no: 2 }); k('k_ayna', 'g1', -36, -.4, {}); k('k_kitap', 'g1', 84, -.4, { no: 2 }); k('k_sise', 'g1', 116, -.3, { no: 1 }); saksi('g1', -100, -.3, 1, '#ffd0e8'); korkuluk('g1', 108, 250); kule(37.6, -44, 2, .95, -.6); i(31, -39, 4.4, MOR, .75); i(31, -41, 3, SIC, .5); mumlar('g1', [[-14, .2, 3], [20, .2, 3.2]]);
  /* a4: balo salonu (girdaplı döşeme) */
  duvar('a4', -62, 66, [2, 0, 1, 2, 0, 2, 1]); k('k_piyano', 'a4', 44, -1.1, { boy: 1 }); k('k_sutun', 'a4', -48, -.35, {}); k('k_sutun', 'a4', -20, -.35, {}); k('k_sutun', 'a4', 18, -.35, {}); k('k_sutun', 'a4', 62, .0, { y: 2 }); k('k_ayna', 'a4', -34, -.3, { boy: 1.05 }); k('k_mum', 'a4', 0, -.4, { no: 0, boy: 1.1 }); k('k_saat', 'a4', 31, .1, { y: 2 }); k('k_mum', 'a4', 116, -.4, { no: 0 }); k('k_mum', 'a4', -116, -.4, { no: 0 }); k('k_sutun', 'a4', -68, -.1, {}); k('k_sapka', 'a4', 134, -.4, { no: 0, boy: .9 }); saksi('a4', -136, -.3, 0); saksi('a4', 152, -.3, 1, '#d8c8ff'); korkuluk('a4', 98, 262); kule(-9.4, -51.6, 1, 1.05, .8); kule(8.8, -53.4, 0, 1.1, .8); kule(11.5, -34, 2, .75, -3.6); ada(-7, -34, 1, 1.2, -1.2);
  i(0, -44, 7.5, SIC, .55); i(-6, -48, 3.5, PEM, .4); i(5.6, -48.4, 3.5, MAV, .4); mumlar('a4', [[-54, .1, 3.7], [-40, .1, 3.2], [-26, .1, 3.8], [-12, .1, 3.3], [8, .1, 3.8], [24, .1, 3.4], [40, .1, 3.8], [54, .1, 3.3]]);
  /* fener: dinlenme */
  duvar('fener', -60, 64, [0, 3, 1, 0]); k('k_kitap', 'fener', -70, -.4, { no: 1 }); k('k_kure', 'fener', 46, -.5, { boy: .85 }); k('k_devkart', 'fener', -112, -.2, { no: 2, boy: .85 }); saksi('fener', 128, -.2, 0); korkuluk('fener', 104, 290); kule(-22.6, -48.6, 2, 1, .4); kule(-23.4, -40, 0, .8, -1.4); i(-16, -44, 4.6, SIC, .7);
  /* a5: oyuncak odası */
  duvar('a5', -84, 78, [0, 3, 1, 0, 2, 3, 0]); k('k_ayi', 'a5', -30, -.75, { boy: 1.15 }); k('k_at', 'a5', 26, -.8, { yon: -.35, boy: 1.05 }); k('k_kup', 'a5', -58, -.7, { no: 1, boy: 1.05 }); k('k_kup', 'a5', 116, -.5, { no: 0 }); k('k_davul', 'a5', 6, -.6, { no: 0 }); k('k_davul', 'a5', -86, -.4, { no: 1, boy: .9 }); k('k_kartkule', 'a5', 52, -.3, { no: 0 }); k('k_top', 'a5', -10, -.7, { no: 0 }); k('k_top', 'a5', 82, -.3, { no: 1, boy: 1.1 }); k('k_top', 'a5', -118, -.5, { no: 2 }); k('k_devkart', 'a5', -104, -.1, { no: 3 }); k('k_mum', 'a5', 100, -.3, { no: 1 }); korkuluk('a5', 104, 262); kule(-24.4, -66, 0, 1.05, 1.4); kule(-10.4, -74.5, 1, 1.0, 1.4); kule(-25, -55, 2, .85, -1); ada(-3.6, -55.5, 1, 1.1, -.4);
  i(-14, -60, 6.6, SIC, .55); i(-18, -63.6, 3.4, PEM, .45); i(-10, -63.6, 3.4, YES, .4); i(-20, -58, 3, MAV, .4); mumlar('a5', [[-44, .2, 3.4], [-18, .2, 3.1], [14, .2, 3.4], [40, .2, 3.0]]); CAN.kart.push({ x: -9.2, z: -66.4, y: 4.6, r: 1, f: 3, b: 1.05 }, { x: -13, z: -66.8, y: 3.6, r: .8, f: 5, b: .9, renk: '#fff0c8' });
  /* a6: taht odası, seçkin */
  duvar('a6', -92, 92, [0, 2, 1, 3, 3, 1, 2, 0]); k('k_zirh', 'a6', -24, -.4, { boy: 1.1 }); k('k_zirh', 'a6', 24, -.4, { boy: 1.1 }); k('k_kartkule', 'a6', 54, -.4, { no: 1, boy: 1.05 }); k('k_sapka', 'a6', -50, -.6, { no: 1, boy: 1.15 }); k('k_satranc', 'a6', -76, -.4, { no: 3, boy: 1.15 }); k('k_satranc', 'a6', 80, -.4, { no: 0, boy: 1.15 }); k('k_mum', 'a6', -108, -.4, { no: 0 }); k('k_mum', 'a6', 108, -.4, { no: 0 }); saksi('a6', 132, -.3, 0); korkuluk('a6', 100, 262); kule(-6.6, -80, 2, 1.05, 2.2); kule(12.6, -78, 0, 1.05, 2.2); kule(13.4, -66, 1, .85, 0); i(3, -71, 6.4, SIC, .55); i(-1.6, -75, 3.4, PEM, .5); i(7.6, -75, 3.4, MOR, .5); mumlar('a6', [[-38, .2, 3.4], [-14, .3, 3.7], [14, .3, 3.7], [38, .2, 3.4]]);
  /* dev: tiyatro. Arkada kadife perde, yanlarda ışıldak ve dev kartlar, önde/yanda koltuklarda tavşan seyirciler */
  [[-64, 1], [-46, 0], [-28, 0], [-10, 0], [10, 0], [28, 0], [46, 0], [64, 1]].forEach(([d, no]) => { const p = yer('dev', d, 1.2); KOY.push(['k_perde', p.x, p.z, { no, yon: p.yon * .92, y: 3.6, sx: 1.2, boy: 1.05, kati: 0, golge: 0 }]); });
  [[-38, .4], [0, .0], [38, .4]].forEach(([d]) => { const p = yer('dev', d, .75); KOY.push(['k_perde', p.x, p.z, { no: 2, yon: p.yon * .92, y: 6.9, boy: d ? .95 : 1.05, kati: 0 }]); });
  k('k_isildak', 'dev', -82, .9, { y: 3.4, boy: 1.25, yon: 1.4 }); k('k_isildak', 'dev', 82, .9, { y: 3.4, boy: 1.25, yon: -1.4 }); k('k_sutun', 'dev', -73, .8, { y: 3.4, boy: 1.15 }); k('k_sutun', 'dev', 73, .8, { y: 3.4, boy: 1.15 }); k('k_sapka', 'dev', -94, 1.1, { no: 1, y: 3.3, boy: 1.1 }); k('k_devkart', 'dev', 95, 1.1, { no: 1, y: 3.3 });
  [104, 118, 132, 146, 214, 228, 242, 256].forEach((d, n) => { const p = yer('dev', d, 1.35), yo = Math.atan2(DV.x - p.x, DV.z - p.z), q = 3.6 - .55; if (yolU(p.x, p.z) < .6) return; KOY.push(['k_koltuk', p.x, p.z, { yon: yo + PI, y: q, kati: 0 }]); CAN.tavsan.push({ x: p.x + sin(yo) * .1, z: p.z + cos(yo) * .1, y: q - .02, yon: yo, b: .95, tur: 'koltuk', renk: ['#fff4ea', '#e8c0a0', '#d0c4ff', '#ffd0e4'][n % 4] }); });
  i(3, -91, 7.8, '#ffe0a0', .8); i(-1, -96.6, 4, PEM, .5); i(7, -96.6, 4, PEM, .5); [[-90, 14.5, 0, 2], [90, 14.5, 1, 2], [-60, 17, 2, 2], [60, 17, 0, 2]].forEach(([d, u, no, al2]) => { const q = d * PI / 180; kule(DV.x + sin(q) * u, DV.z - cos(q) * u, no, 1.05, al2 - 1); });

  BEKLE.forEach(f => f());
  const cikis = (ad, yol) => { const a = al(ad), n = yol.nok; for (let j = 0; j + 1 < n.length; j++) for (let t = 0; t <= 1; t += .02) { const x = n[j][0] + (n[j + 1][0] - n[j][0]) * t, z = n[j][1] + (n[j + 1][1] - n[j][1]) * t; if (hyp((x - a.x) / (a.rx + .5), (z - a.z) / (a.rz + .5)) >= 1) return { x, z, yon: Math.atan2(n[j][0] - n[j + 1][0], n[j][1] - n[j + 1][1]), en: yol.en }; } return null; };
  /* ---------- armağan kutuları: vurunca vuruş yönünde uçar, düşmanı devirir, açılınca sürpriz ---------- */
  const KUTU = [['a4', -4.6, -41], ['a4', 4.4, -40.6], ['a4', -3.4, -46.4], ['a4', 3.6, -46.8], ['a5', -18.4, -58.4], ['a5', -10, -57.6], ['a5', -13.6, -62.6], ['a6', -.6, -68.4], ['a6', 6.8, -68.6], ['a3', 13.4, -36.6], ['fener', -18, -42.4]], KR = ['#e8508c', '#4c78e8', '#30b89c', '#ff9040', '#9c60e8'];
  const p0 = { x: 0, y: 0, z: 0 }, sar = a => Math.atan2(sin(a), cos(a));
  function kutular(b) {
    b.kutu = KUTU.map(([ad, x, z], n) => { const v = { takim: 'nesne', tur: 'armagan', x, z, y: DUNYA.y(x, z), r: .5, boy: 1, can: 1, canMax: 1, sabit: true, cubuksuz: true, mermiGecer: true, renkVur: KR[n % 5], ses: 'vurAhsap', q: { ad, x, z, y: DUNYA.y(x, z), renk: KR[n % 5], b: 1, d: 0, n } }; v.vurul = o => { if (o.yoldas) return false; firlat(b, v, o); return true; }; if (window.SAVAS) SAVAS.ekle(v); return v; });
    b.kutuS = { L: b.kutu.map(v => v.q) };
  }
  function firlat(b, v, o) {
    const q = v.q; let yon = o.yon || 0, en = 9, D = window.DUSMAN && DUSMAN.canli || []; for (const d of D) { if (d.can <= 0) continue; const u = hyp(d.x - v.x, d.z - v.z), a = Math.abs(sar(Math.atan2(d.x - v.x, d.z - v.z) - (o.yon || 0))); if (a < .7 && u < en) { en = u; yon = Math.atan2(d.x - v.x, d.z - v.z); } }
    v.can = 0; v.dokunulmaz = true; q.gizli = 1; q.bek = 9; b.kutuVur = (b.kutuVur || 0) + 1; const g = b.ucan.pop() || ucanKutu(); g.scale.setScalar(1);
    SAVAS.mermi({ x: v.x, y: v.y + .5, z: v.z, yon, hiz: 9, r: .55, takim: 'dost', guc: 62, itme: 2.4, sersem: 1.8, agir: true, omur: 1.15, kaynak: window.OYUNCU, gorunus: g, renk: q.renk, sesi: 'sandik', bitince(x, z) { SAHNE.sahne.remove(g); if (BOLUM.simdi === b) { b.ucan.push(g); ac(b, x, z, q); } } });
  }
  function ucanKutu() { const g = new THREE.Group(), a = new THREE.Mesh(KALE.geo('kutu'), KALE.malz()); a.position.y = -.45; g.add(a); g.userData.k = a; return g; }
  function ac(b, x, z, q) {
    p0.x = x; p0.z = z; p0.y = DUNYA.y(x, z) + .6; const E = window.EFEKT; if (E) { if (E.konfeti) E.konfeti(p0, { n: 26 }); E.patla(p0, { tur: 'yildiz', renk: q.renk, boy: 1.1, n: 12 }); E.halka(p0, { yatik: true, boy: 2.5, renk: '#ffe48c', sure: .35 }); }
    SAVAS.vur({ kaynak: window.OYUNCU, takim: 'dost', bicim: { tur: 'daire', x, z, r: 2.5 }, guc: 8, itme: 1, sersem: 1.8, agir: true }); if (window.SES) SES.cal('konfeti', { guc: .7 }); const c = b.sira = ((b.sira || 0) + 1) % 3;
    if (c === 0 && OYUNCU.can < OYUNCU.canMax && OYUNCU.iyi) { OYUNCU.iyi(1); if (E && E.kalp) E.kalp(p0); } else if (c === 1 && b.tavS) { const t = b.tavS[(b.tavN = (b.tavN || 0) + 1) % b.tavS.length]; t.x = x; t.z = z; t.y = DUNYA.y(x, z); t.gizli = 0; t.sn = 3.2; t.kac = Math.atan2(x - OYUNCU.x, z - OYUNCU.z); } else if (window.GANIMET && GANIMET.sac) GANIMET.sac({ x, z, kaynak: 'comlek', bolum: 'kale' });
    OLAY.emit('armagan', { x, z });
  }
  const o3 = new THREE.Object3D(), rk = new THREE.Color();
  function kutuKare(b, dt) {
    const M = b.kutuM; let n = 0; for (const v of b.kutu) { const q = v.q; if (q.gizli) { q.bek -= dt; if (q.bek <= 0 && hyp(OYUNCU.x - q.x, OYUNCU.z - q.z) > 1.5) { q.gizli = 0; q.d = 0; v.can = 1; v.dokunulmaz = false; } else continue; } q.d = Math.min(1, q.d + dt * 2.4); const s = q.d < 1 ? MV.kis(q.d * 1.25 - .25 * Math.max(0, q.d - .6) * 2.5, 0, 1.1) : 1, h = Math.pow(Math.max(0, sin(b.t * 2.2 + q.n * 1.9)), 14); if (window.KAMERA && !KAMERA.gorunur(q.x, q.z, 1.5)) continue;
      o3.position.set(q.x, q.y + h * .16, q.z); o3.rotation.set(0, q.n * .7 + h * .12, sin(b.t * 22) * h * .06); o3.scale.set(s * (1 - h * .06), s * (1 + h * .10), s * (1 - h * .06)); o3.updateMatrix(); M.setMatrixAt(n, o3.matrix); M.setColorAt(n, rk.set(q.renk)); n++; if (window.EFEKT && EFEKT.golge) EFEKT.golge('ak' + q.n, q.x, q.z, .62); }
    M.count = n; M.visible = n > 0; M.instanceMatrix.needsUpdate = true; if (M.instanceColor) M.instanceColor.needsUpdate = true;
  }
  /* ---------- ilk karşılaşma dersleri: söz + gösteren el aynı anda ---------- */
  const DERS = { a1: ['kart_ders', 'kart'], a2: ['supurge_ders', 'supurge'], a3: ['kukla2_ders', 'kukla2'], a4: ['armagan_ders', null] };
  function dersBasla(b, ad) { const d = DERS[ad]; if (!d || window.DERS && d[1] && ad !== 'a4' || KAYIP.bayrak && KAYIP.bayrak.atla || window.KAYIT && KAYIT.ders && KAYIT.ders(d[0]) > 2) return; b.ders = { soz: d[0], tur: d[1], t: 0, sn: 5.5, el: null, bek: .9 }; }
  function dersKare(b, dt) {
    if (window.DERS) { if (b.alan === 'a4' && b.evre === 'savas' && !b.armD && b.kutu) { let h = null, en = 7.5; for (const v of b.kutu) { if (v.can <= 0) continue; const u = hyp(v.x - OYUNCU.x, v.z - OYUNCU.z); if (u < en) { en = u; h = v; } } if (h && window.DERS.ver({ ad: 'armagan', soz: 'armagan_ders', yer: () => h, halka: 1.1, bekle: true, sn: 16, ok: () => (b.kutuVur || 0) > 0 || h.can <= 0 })) b.armD = 1; } return; }
    const d = b.ders; if (!d) return; d.t += dt; if (d.t < d.bek) return; let h = null, en = 1e9; const L = d.tur ? window.DUSMAN && DUSMAN.canli || [] : b.kutu; for (const v of L) { if (v.can <= 0 || d.tur && v.tur !== d.tur) continue; const u = hyp(v.x - OYUNCU.x, v.z - OYUNCU.z) + (!d.tur && v.z > OYUNCU.z ? 5 : 0) - (d.hed === v ? 2 : 0); if (u < en) { en = u; h = v; } } d.hed = h;
    if (!d.basladi) { if (!h) { if (d.t > 5) b.ders = null; return; } d.basladi = 1; d.t = d.bek; if (window.ANLATICI) ANLATICI.dikkat ? ANLATICI.dikkat(d.soz) : ANLATICI.soyle(d.soz); if (window.ISARET && ISARET.el) d.el = ISARET.el(h.x, h.z, { tur: 'vur' }); if (window.ARAYUZ && ARAYUZ.parlat) ARAYUZ.parlat('kilic'); }
    if (d.el && h) { d.el.x = h.x; d.el.z = h.z; if (!d.tur) { /* kutudan düşmana giden altın oklar */ const H = SAVAS.hedef(h.x, h.z, 0, 8, 6.3); if (H && !d.yol && window.ISARET) d.yol = ISARET.goster({ tur: 'yol', x: h.x, z: h.z, yon: Math.atan2(H.x - h.x, H.z - h.z), boy: 2.6, en: .8, anlam: 'git' }); } }
    if (d.t > d.sn + d.bek || !h) { if (d.el) d.el.bitir(); if (d.yol) d.yol.bitir(); if (window.ANLATICI && ANLATICI.dersBitti) ANLATICI.dersBitti(); b.ders = null; }
  }

  const TAB = { x: 25.3, z: -39 };
  BOLUM.tanim('kale', {
    sira: 6, yoldas: 'piril', dev: 'hokus', muzik: 'kale', renk: { perde: '#2a1f66', gok: '#141035', isik: '#e4e0ff', golge: '#2a1f66' },
    harita: { tema: 'sapkali', tohum: 6, sinir: [-23, -99.6, 35.5, 5], alanlar: ALAN, yollar: YL, dis: { tur: 'gece', y: -4.2, renk: '#141035', renk2: '#2c2468' }, koy: KOY, isiklar: ISIK, acik: [[3, -91, 9]] },
    basla: { x: 0, z: 1.6, yon: PI }, devAlani: DV, devKapi: { x: 3, z: -80.2, yon: 0, en: 3.6 },
    alanlar: [
      { ad: 'a1', x: 0, z: -14, r: 5.2, kapi: cikis('a1', YOL.a1), dalga: [[['kart', 1]], [['kart', 3]], [['kart', 5]]] },
      { ad: 'a2', x: 17, z: -22, r: 5, kapi: cikis('a2', YOL.a2), dalga: [[['supurge', 1]], [['supurge', 1], ['kart', 3]], [['supurge', 2], ['kart', 3]]] },
      { ad: 'a3', x: 17, z: -39, r: 5, kapi: cikis('a3', YOL.a3), dalga: [[['kukla2', 1]], [['kukla2', 1], ['kart', 3]], [['kukla2', 1], ['supurge', 2], ['kart', 2]]] },
      { ad: 'a4', x: 0, z: -44, r: 6, kapi: cikis('a4', YOL.a4), dalga: [[['kart', 5]], [['supurge', 2], ['kart', 3]], [['*supurge', 1], ['kart', 3]]] },
      { ad: 'fener', x: -16, z: -44, r: 3, dinlen: true },
      { ad: 'a5', x: -14, z: -60, r: 5.4, kapi: cikis('a5', YOL.a5), dalga: [[['kukla2', 2], ['supurge', 1]], [['kart', 5], ['kukla2', 1]], [['supurge', 2], ['kukla2', 2], ['kart', 2]]] },
      { ad: 'a6', x: 3, z: -71, r: 5, dalga: [[['kart', 3], ['supurge', 1]], [['kukla2', 1], ['supurge', 1], ['kart', 3]], [['kart', 2], ['supurge', 1]]], seckin: 'kukla2' },
      { ad: 'pusu', x: 3, z: -76.6, r: 2, dalga: [[['kukla2', 1]]] }
    ],
    sandiklar: [{ x: 20.6, z: -36, tur: 'tahta', icerik: null }, { x: 31, z: -40.4, tur: 'gizli', icerik: null }, { x: -5.6, z: -40, tur: 'gumus', icerik: null }, { x: -19.4, z: -57.6, tur: 'tahta', icerik: null }, { x: 7.4, z: -73.6, tur: 'altin', icerik: null }, { x: 1, z: -73.6, tur: 'tahta' }],
    comlekler: [[-2.6, -1.4], [2.7, -1.2], [-1.4, -6.6], [1.2, -8.6], [9.2, -16.4], [10.4, -17.6], [16.9, -29.6], [19.2, -31.2], [22, -36.6], [9.4, -41.8], [8.4, -39.6], [-10.6, -45], [-10.9, -43], [-16, -50.8], [-18, -52.6], [-5.4, -64], [-4, -66.6], [2.2, -78], [4, -79], [-18, -51.2], [1.5, -84], [0.5, -84]].map(q => ({ x: q[0], z: q[1], tur: 0 })), fenerler: [[-16, -46.2], [6.2, -76.2]],
    async kur(b) {
      b.ucan = []; if (window.KALE) {
        KALE.yerDeseni(ALAN); await MV.nefes(0); b.tavS = [0, 1, 2].map(n => ({ x: 0, z: 0, y: 0, gizli: 1, tur: 'kosan', b: .9, renk: ['#fff4ea', '#ffd0e4', '#d0c4ff'][n] })); const L = Object.assign({ sinir: [-23, -99.6, 35.5, 5] }, CAN); L.tavsan = CAN.tavsan.map(o => Object.assign({}, o)).concat(b.tavS); b.canli = KALE.canli(L, b.grup); await MV.nefes(0);
        kutular(b); b.kutuM = new THREE.InstancedMesh(KALE.geo('kutu'), KALE.malz(), KUTU.length); b.kutuM.frustumCulled = false; b.kutuM.instanceMatrix.setUsage(THREE.DynamicDrawUsage); b.kutuM.setColorAt(0, rk.set('#fff')); b.grup.add(b.kutuM); for (let n = 0; n < 3; n++) b.ucan.push(ucanKutu());
      }
      if (window.DEKOR && DEKOR.catlakDuvar) b.gizli = DEKOR.catlakDuvar({ x: TAB.x, z: TAB.z, yon: -PI / 2, en: 2.9 });
    },
    guncelle(b, dt) {
      if (b.canli) KALE.canlan(b.canli, b.t, OYUNCU.x, OYUNCU.z); if (b.kutuM) kutuKare(b, dt); dersKare(b, dt); if (window.KALE && KALE.alkis > 0) KALE.alkis -= dt;
      if (b.tavS) for (const t of b.tavS) if (!t.gizli) { t.sn -= dt; t.kac += sin(b.t * 3) * dt; t.x += sin(t.kac) * 2.4 * dt; t.z += cos(t.kac) * 2.4 * dt; DUNYA.it(t, .25); t.y = DUNYA.y(t.x, t.z); t.yon = t.kac; t.b = .9 * Math.min(1, t.sn * 2); if (t.sn <= 0) { t.gizli = 1; if (window.EFEKT) { p0.x = t.x; p0.y = t.y + .4; p0.z = t.z; EFEKT.puf(p0, { renk: '#ffe8f4' }); } } }
    },
    alanBasla(b, ad) { dersBasla(b, ad); }, alanBitti(b, ad) { if (b.ders) b.ders.sn = 0; if (window.KALE) KALE.alkis = 2; },
    bosalt(b) { if (b.kutu && window.SAVAS) b.kutu.forEach(v => SAVAS.cikar(v)); b.kutu = null; b.canli = null; },
    bilgi(b) { return { kutuVur: b.kutuVur || 0 }; }
  });
  if (window.OLAY) OLAY.on('dev', () => { if (window.KALE) KALE.alkis = 2.5; });
})();
