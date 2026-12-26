/* 4. diyar: DAĞALTI ŞEHRİ (Baba; koruyucu: Gümgüm). Mor taş saraylar uçurumun üstünde; altta ışıklı şehir. Yerleşim, boya, ışık, alanlar, dev kapı, maden arabası, şarkı kristalleri, uyanış rengi. Sahibi: b_dagalti. Nesneler: src/dekor_dagalti.js */
(function () {
  'use strict';
  const PI = Math.PI, sin = Math.sin, cos = Math.cos, hyp = Math.hypot, N_ = window.ZEMIN && ZEMIN.dagalti;
  const MAV = '#62ecf4', PEM = '#ff94dc', SAR = '#ffe58a', SIC = '#ffc88a', BUZ = '#a8f4ff', MOR = '#b99cff';
  /* x, z, rx, rz, y */
  const A = { a0: [0, 0, 7, 6, 0], a1: [0, -20, 9, 7.5, 0], s1: [13.5, -31.5, 3.6, 3.2, 0], a2: [0, -44, 11, 10, -.6], a3: [-28, -46, 9, 8, .6], a4: [28, -46, 9, 8, .6], fn: [0, -67, 6, 5, -.6], g1: [23, -78, 5, 4.5, -.6], a5: [0, -86, 10, 8, -1.2], dev: [0, -112, 10, 9.4, -1.8] };
  const TON = { a0: '#988c84', a1: '#8c8c94', s1: '#7c98a0', a2: '#948c98', a3: '#a08098', a4: '#7494a0', fn: '#a09078', g1: '#a89874', a5: '#a88878', dev: '#8c88a4' };
  const YOL = [
    { nok: [[0, 0], [.8, -6], [-.8, -13], [0, -20]], en: 4.4 }, { nok: [[0, -20], [-1.6, -26.5], [1.4, -34], [0, -44]], en: 4.4 },
    { nok: [[0, -44], [-13, -43.6], [-19, -46.4], [-28, -46]], en: 4.2 }, { nok: [[0, -44], [13, -46.6], [19, -43.8], [28, -46]], en: 4.2 },
    { nok: [[0, -44], [0, -56], [0, -67]], en: 4.6 }, { nok: [[0, -67], [1.2, -73], [0, -86]], en: 4.4 }, { nok: [[0, -86], [-1, -95], [0, -112]], en: 4.6 }];
  const KOP = [{ a: [1.2, -30.8], b: [10.6, -31.4], en: 2.5 }, { a: [9.1, -83.8], b: [18.9, -79.8], en: 2.5 }];
  const KAP = { x: 0, z: -57.4 };
  const koy = [], isik = [], acik = [];
  /* ışık köprülerinin üstünde ve ağzında süs bitmesin */
  for (const k of KOP) for (let i = 0; i <= 12; i++) { const u = i / 12 * 1.2 - .1; acik.push([k.a[0] + (k.b[0] - k.a[0]) * u, k.a[1] + (k.b[1] - k.a[1]) * u, 1.7]); }
  /* saat yönünde değil, matematik açısı: 0 doğu, 90 kuzey, 180 batı, 270 güney; pay kenardan dışarı */
  const kn = (ad, aci, pay = .6) => { const a = A[ad], q = aci * PI / 180, s = sin(q), c = cos(q), R = 1 / hyp(c / a[2], s / a[3]) + pay; return [a[0] + c * R, a[1] - s * R]; };
  const K = (tur, ad, aci, pay, o = {}) => { const [x, z] = kn(ad, aci, pay); koy.push([tur, x, z, Object.assign({ yon: 0, y: A[ad][4] }, o)]); return [x, z]; };
  const I = (x, z, r, renk, guc, o) => isik.push(Object.assign({ x, z, r, renk, guc }, o));
  /* ışıklı kristal öbeği + yere düşen rengi */
  const KR = (ad, aci, pay, renk, boy = 1, o = {}) => { const [x, z] = K(o.tur || 'd_kristal', ad, aci, pay, Object.assign({ renk, boy, yon: (aci * .7) % 1 - .5 }, o)), a = A[ad]; I(x + (a[0] - x) * .16, z + (a[1] - z) * .16 + .2, 2.8 + 1.8 * boy, renk, o.guc || .62, { y: a[4] + 1.0 * boy }); };

  /* ---- a0: şehrin eşiği. Kemer, iki usta heykeli ---- */
  koy.push(['d_kemer', .3, -8.6, { yon: 0, y: 0, boy: 1 }]);
  K('d_heykel', 'a0', 143, 2.6, { no: 0, yon: .45, boy: .95 }); K('d_heykel', 'a0', 37, 2.6, { no: 1, yon: -.45, boy: .95 }); KR('a0', 168, .3, PEM, .8); KR('a0', 12, .3, MAV, .8); K('d_lamba', 'a0', 118, -.5); K('d_lamba', 'a0', 62, -.5);
  /* ---- a1: cüce sokağı ---- */
  K('d_ev', 'a1', 140, 2.0, { no: 0, yon: .3 }); K('d_ev', 'a1', 116, 2.2, { no: 1, yon: .2, boy: 1.05 }); K('d_ev', 'a1', 164, 2.0, { no: 1, yon: .7, boy: .92 }); K('d_ev', 'a1', 33, 2.0, { no: 0, yon: -.5, boy: .95 }); K('d_lamba', 'a1', 116, -.5); K('d_lamba', 'a1', 64, -.5); K('d_bayrak', 'a1', 182, .4, { renk: '#e0609a', yon: .3 }); K('d_bayrak', 'a1', 12, .4, { renk: '#48a8dc', yon: -.3 }); KR('a1', 192, .3, SAR, .7); KR('a1', 348, .3, PEM, .7);
  /* ---- şarkı adacığı ---- */
  K('d_jeod', 's1', 80, .9, { renk: PEM, boy: .85 }); KR('s1', 20, .4, MAV, .9); KR('s1', 140, .5, PEM, .75); I(13.5, -31.5, 4.4, BUZ, .55, { hale: 0 });
  /* ---- a2: büyük salon ---- */
  for (const [q, o] of [[152, 0], [128, 0], [108, 0], [72, 0], [52, 0], [28, 0]]) K('d_sutun', 'a2', q, .75, { boy: 1.05 });
  K('d_heykel', 'a2', 140, 3.6, { no: 1, yon: .4, boy: 1.25 }); K('d_heykel', 'a2', 40, 3.6, { no: 0, yon: -.4, boy: 1.25 }); K('d_bayrak', 'a2', 118, .3, { renk: '#e0609a', yon: .15, boy: 1.1 }); K('d_bayrak', 'a2', 62, .3, { renk: '#48a8dc', yon: -.15, boy: 1.1 }); K('d_lamba', 'a2', 205, -.5, { boy: .85 }); K('d_lamba', 'a2', 335, -.5, { boy: .85 }); KR('a2', 218, .3, MAV, .6); KR('a2', 322, .3, PEM, .6);
  /* ---- a3: kristal ağaçlar bahçesi ---- */
  K('d_agac', 'a3', 92, 1.0, { no: 0, boy: 1.35 }); K('d_agac', 'a3', 138, .9, { no: 1, boy: 1.1 }); K('d_agac', 'a3', 46, .9, { no: 1, boy: 1.05 }); K('d_agac', 'a3', 176, .8, { no: 0, boy: .95 }); I(-28, -52.4, 6, PEM, .7); I(-34, -50.6, 4.6, MAV, .6); I(-22, -51, 4.6, MAV, .55); KR('a3', 116, .3, SAR, .85); KR('a3', 68, .3, MAV, .85); KR('a3', 205, .3, PEM, .65); KR('a3', 336, .3, MAV, .6); K('d_lamba', 'a3', 156, -.5);
  /* ---- a4: çark salonu, raylı maden ---- */
  K('d_sutun', 'a4', 118, .8, { boy: .95 }); K('d_sutun', 'a4', 62, .8, { boy: .95 }); K('d_devkristal', 'a4', 140, 1.2, { renk: MAV, boy: 1.0 }); K('d_devkristal', 'a4', 40, 1.2, { renk: SAR, boy: 1.05 }); I(21.6, -51.6, 5, MAV, .65); I(34.4, -51.6, 5, SAR, .6); KR('a4', 8, .4, PEM, .9); K('d_bayrak', 'a4', 160, .4, { renk: '#f0a848', yon: .4 }); K('d_lamba', 'a4', 104, -.45); K('d_lamba', 'a4', 76, -.45); KR('a4', 212, .3, MAV, .6); KR('a4', 328, .3, SAR, .6);
  /* ---- fn: aslanlı çeşme ---- */
  K('d_aslan', 'fn', 137, .7, { yon: .5, boy: 1.0 }); I(-4, -70, 4.6, MAV, .7); K('d_agac', 'fn', 38, .9, { no: 0, boy: .9 }); I(4.6, -70, 4.6, PEM, .6); K('d_lamba', 'fn', 178, -.4); K('d_lamba', 'fn', 2, -.4);
  /* ---- g1: hazine jeodu ---- */
  K('d_jeod', 'g1', 90, .6, { renk: SAR, boy: 1.25 }); KR('g1', 30, .3, PEM, 1.0); KR('g1', 124, .4, MAV, 1.0); KR('g1', 215, .2, MOR, .6); KR('g1', 325, .2, SAR, .6); I(23, -78, 6, SAR, .6, { hale: 0 });
  /* ---- a5: demirhane ---- */
  K('d_firin', 'a5', 124, 1.2, { boy: 1.25, yon: .3 }); I(-5, -90.6, 6.4, '#ff9a4c', .85); K('d_cekic', 'a5', 60, .9, { boy: 1.1, yon: -.35 }); K('d_ors', 'a5', 107, -1.0, { boy: 1.05, yon: .3 }); K('d_sutun', 'a5', 158, .75, { boy: .95 }); K('d_sutun', 'a5', 34, .75, { boy: .95 }); K('d_bayrak', 'a5', 76, .3, { renk: '#f07848', yon: -.1 }); K('d_lamba', 'a5', 170, -.5); K('d_lamba', 'a5', 46, -.5); KR('a5', 206, .3, SAR, .65); KR('a5', 318, .3, PEM, .65);
  /* ---- dev alanı: kenarda sütun ve kristal, kuzeyi bomboş (beden yeri) ---- */
  K('d_sutun', 'dev', 172, .9, { boy: .9 }); K('d_sutun', 'dev', 8, .9, { boy: .9 }); K('d_sutun', 'dev', 198, .9, { boy: .8 }); K('d_sutun', 'dev', 342, .9, { boy: .8 }); KR('dev', 185, .4, PEM, .9); KR('dev', 355, .4, MAV, .9); KR('dev', 216, .3, MOR, .6); KR('dev', 324, .3, SAR, .6);
  /* her salonun kendi geniş ışığı */
  for (const [ad, r, c, g] of [['a0', 8, '#ffd8a0', .5], ['a1', 9, '#ffcf9a', .5], ['a2', 11.5, '#ffe2b4', .5], ['a3', 9, '#ffb4e4', .46], ['a4', 9, '#a4ecff', .46], ['fn', 6.5, '#ffd8a0', .5], ['a5', 9.5, '#ffb888', .5], ['dev', 11, '#d4c4ff', .55]]) I(A[ad][0], A[ad][1] - .8, r, c, g, { hale: 0 });

  /* ---------- kıyı: korkuluk + uçuruma bakan saray cepheleri (yol ağızları açık) ---------- */
  const egri = N => { const C = new THREE.CatmullRomCurve3(N.map(p => new THREE.Vector3(p[0], 0, p[1]))), L = [], n = Math.ceil(C.getLength() / .3); for (let i = 0; i <= n; i++) { const p = C.getPointAt(i / n); L.push([p.x, p.z]); } return L; };
  const EG = YOL.map(y => egri(y.nok)), yolda = (x, z, pay, j0) => { for (let j = 0; j < EG.length; j++) if (j !== j0) { const e = YOL[j].en / 2 + pay; for (const p of EG[j]) if (hyp(p[0] - x, p[1] - z) < e) return true; } for (const k of KOP) for (let i = -2; i <= 12; i++) { const u = i / 10; if (hyp(k.a[0] + (k.b[0] - k.a[0]) * u - x, k.a[1] + (k.b[1] - k.a[1]) * u - z) < k.en / 2 + pay + .35) return true; } return false; };
  const alanda = (x, z, pay) => { for (const a in A) { const q = A[a]; if (hyp((x - q[0]) / (q[2] + pay), (z - q[1]) / (q[3] + pay)) < 1) return true; } return false; };
  const kiyi = (tur, x, z, nx, nz, d, ix, iz, dy) => koy.push([tur, x + nx * d, z + nz * d, { yon: Math.atan2(nx, nz), no: 0, renk: '#ffffff', get y() { return DUNYA.y(ix, iz) + dy; } }]);
  const dizi = (P, ad_, d, f) => { let s = ad_ / 2; for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], l = hyp(b[0] - a[0], b[1] - a[1]); while (s <= l) { const t = s / l; f(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, (b[0] - a[0]) / l, (b[1] - a[1]) / l); s += ad_; } s -= l; } };
  for (const ad in A) { const a = A[ad], P = []; for (let i = 0; i <= 160; i++) { const q = i / 160 * 2 * PI; P.push([a[0] + cos(q) * (a[2] + .3), a[1] + sin(q) * (a[3] + .3)]); }
    dizi(P, 1.53, 0, (x, z, tx, tz) => { if (!yolda(x, z, .55)) kiyi('d_korkuluk', x, z, tz, -tx, .1, x + (a[0] - x) * .2, z + (a[1] - z) * .2, 0); });
    dizi(P, 3.15, 0, (x, z, tx, tz) => { if (-tx > -.25 && !yolda(x, z, 1.5)) kiyi('d_cephe', x, z, tz, -tx, 1.02, x + (a[0] - x) * .2, z + (a[1] - z) * .2, -5.04); }); }
  EG.forEach((L, j) => { for (const s of [-1, 1]) { dizi(L, 1.53, 0, (x, z, tx, tz) => { const nx = -tz * s, nz = tx * s, d = YOL[j].en / 2 + .3, X = x + nx * d, Z = z + nz * d; if (alanda(X, Z, .35) || yolda(X, Z, -.1, j) || KOP.some(k => hyp(k.a[0] + 1 - X, k.a[1] - Z) < 2.3) || Math.abs(X - KAP.x) < 3.4 && Math.abs(Z - KAP.z) < 1.4) return; kiyi('d_korkuluk', X, Z, nx, nz, 0, x, z, 0); });
    dizi(L, 3.15, 0, (x, z, tx, tz) => { const nx = -tz * s, nz = tx * s, d = YOL[j].en / 2 + 1.3, X = x + nx * d, Z = z + nz * d; if (nz < .4 || alanda(X, Z, .9)) return; kiyi('d_cephe', X, Z, nx, nz, 0, x, z, -5.04); }); } });

  /* ---------- uçurumdaki şehir: kuleler, kubbeler, evler, asma köprüler ---------- */
  const DIP = -9.4; { const r = MV.rasgele(404), G = [], uzak = (x, z) => { let d = 99; for (const a in A) { const q = A[a]; d = Math.min(d, (hyp((x - q[0]) / q[2], (z - q[1]) / q[3]) - 1) * Math.min(q[2], q[3])); } EG.forEach((L, j) => { for (let i = 0; i < L.length; i += 3) d = Math.min(d, hyp(L[i][0] - x, L[i][1] - z) - YOL[j].en / 2); }); return d; };
    for (const [x, z, b] of [[-13, -9, 1.1], [14, -14, 1.15], [-17, -31, 1.2], [21, -30, 1], [-13, -61, 1.25], [13.5, -62, 1.1], [-19, -80, 1.2], [15, -97, 1.1], [-17, -101, 1], [36, -66, 1.1], [-33, -65, 1.1]]) { koy.push(['d_kubbe', x, z, { y: DIP, yon: 0, boy: b, renk: null }]); G.push([x, z, 3.4 * b]); }
    for (const [x, z, y] of [[-14, -20, -4.6], [15, -23.5, -5], [-14, -54.6, -4.6], [15, -55.4, -5], [-16, -72, -5], [17, -90, -5.2]]) { koy.push(['d_asma', x, z, { y, yon: (r() - .5) * .3, boy: 1 }]); G.push([x - 5, z, 1.6], [x + 5, z, 1.6]); }
    for (let z = -134; z < 12; z += 3.7) for (let x = -44; x < 45; x += 3.9) { const X = x + r() * 2.6, Z = z + r() * 2.4, q = r(), b = .72 + r() * .5, d = uzak(X, Z), bed = Math.abs(X) < 17 && Z < -118; if (d < 3.6 || G.some(g => hyp(g[0] - X, g[1] - Z) < g[2] + 1.3) || r() < .24) continue; const kule = q < .36 && !bed && d > 4; koy.push([kule ? 'd_kule' : 'd_evler', X, Z, { y: DIP + (kule ? 0 : 0), yon: (r() - .5) * .5, boy: kule ? b : b * 1.15, sy: kule ? .8 + r() * .45 : 1, renk: null }]); G.push([X, Z, 1.5]); } }

  const D = ad => { const a = A[ad]; return { ad, tur: 'elips', ton: TON[ad], x: a[0], z: a[1], rx: a[2], rz: a[3], y: a[4], dalga: 0 }; };
  const DES = N_ ? N_.yer([[0, 0, 3.4, 8, '#7fc8e0'], [0, -20, 4.4, 10, '#e08ab4'], [0, -44, 6.6, 16, '#7fc8e0'], [-28, -46, 4.6, 6, '#e08ac8'], [28, -46, 3.6, 12, '#e8b060'], [0, -67, 2.9, 8, '#7fc8e0'], [23, -78, 2.6, 6, '#f0c860'], [0, -86, 4.8, 12, '#ee9a5c'], [0, -112, 7.6, 14, '#a48cf0'], [13.5, -31.5, 1.7, 6, '#e08ac8']], [[-4.4, 1.6, .5, '#ffb878'], [-6, -21.6, .45, '#ffb070'], [6, -18.4, -.45, '#7fd8ff'], [-8.6, -43.4, .5, '#ff9ad0'], [8.6, -43.4, -.5, '#7fd8ff'], [-7.4, -48.8, .5, '#ffb878'], [7.4, -48.8, -.5, '#ffb878'], [-33.4, -45.4, .5, '#8fe0ff'], [-23.6, -49.6, -.3, '#ff9ad8'], [-.2, -69.4, 0, '#ffc080'], [-6.6, -85.2, .5, '#ff9a58'], [6.6, -88, -.45, '#ffc070'], [-7, -114.6, .5, '#c8a0ff'], [7, -114.6, -.5, '#8fd8ff']]) : { ust: '', ek: '' };
  const HARITA = {
    tema: 'dagalti', tohum: 44, sinir: [-41, -131, 41, 9], alanlar: Object.keys(A).map(D), yollar: YOL.map(y => ({ nok: y.nok, en: y.en, dalga: 0, iz: .22 })), delik: [], acik,
    kopru: KOP.map(k => ({ nok: [k.a, k.b], en: k.en, kavis: .35, tahta: 0 })),
    boya: { ana: ['#7f78ac', '#696296'], leke: '#8f7fb8', yol: ['#c9b48f', '#b5a184'], kenar: '#e6c684', yamac: ['#4a4288', '#8579c8'] },
    dis: { tur: 'gece', y: -8, dudak: .3, renk: '#241f5a', renk2: '#4a3c9a' },
    temaEk: {
      yerUst: DES.ust, yerEk: DES.ek, sisY: [-3.5, -15], ort: '#e8dcff', golge: '#6a58b4', golge2: '#6e5cba', sis: '#241f5a', sis2: '#4a3c9a', parla: '#c8f4ff', murekkep: '#211447', isikRenk: SIC, isikGuc: .8, haleGuc: .75, benek: .14, huzme: 0, huzmeRenk: '#ffe4b8', huzmeGuc: .13, odak: .16, su: ['#6ce4f0', '#2a5cb0', '#ffffff'],
      p: { kaya1: '#4a4288', kaya2: '#8579c8', kayaUst: null, ot: ['#5a5cb0', '#8cdce4'], govde1: '#5e3a4c', govde2: '#b9805c', yaprak: ['#5a5cb0', '#8cdce4'], cicek: ['#ff94dc', '#62ecf4', '#ffe58a'], mantar: [['#3c8cf0', '#a4fcff', '#8cdcff'], ['#d05ce0', '#ffd0ff', '#ff9ce8'], ['#f0943c', '#fff0b8', '#ffc868']], mantarIsi: .4, kristal: [['#2494d0', '#8cf8ff'], ['#d040a8', '#ffc0ec'], ['#e09a30', '#fff0a4']], tas1: '#5f56a2', tas2: '#b0a6e4', altin: '#c88a34', altin2: '#ffe09a', yoltas1: '#8a80b8', yoltas2: '#c4bce4', yosun: '#7870b0', yosun2: '#8c88c4', dokuntu: ['#62ecf4', '#ff94dc', '#ffe58a'] } },
    koy, isiklar: isik,
    huzme: [[-3, -3.4, 1.7, 8], [4, -23, 1.8, 8], [-6, -48, 2.2, 9], [6, -49, 2, 9], [-29, -49, 2, 8], [26, -49, 1.9, 8], [2, -69, 1.6, 7], [23, -79, 1.7, 7], [4, -89, 2, 8], [-5, -116, 2.4, 9], [6, -115, 2.2, 9]],
    toz: [{ tur: 'isik', renk: '#b4f6ff', renk2: '#ffc0ec', sayi: 70, boy: .055, hiz: [.05, .12, 0] }],
    leke: [{ tur: 'catlak', sik: .012, boy: [1.2, 1.9], oba: .5 }],
    serp: [{ tur: 'd_filiz', sik: .45, d: [-.75, -.3], boy: [.8, 1.4], ara: .8, duz: 0, kati: 0, oba: .5, yol: .5, renk: [MAV, PEM, SAR, MOR] }]
  };

  /* ---------- oyun ---------- */
  let S = null; const atla = () => KAYIP.bayrak.atla;
  const DUS = { cincin: 'cincin_ders', tasbebek: 'tasbebek_ders', takir2: 'takir2_ders', yarasacik: 'yarasacik_ders' };
  /* uyanış: mor sis perdesi altın ışığa döner (2,5 sn) */
  const RENK = { sis: [new THREE.Color('#241f5a'), new THREE.Color('#9a6638')], ort: [new THREE.Color('#e8dcff'), new THREE.Color('#fff0b8')], gol: [new THREE.Color('#6e5cba'), new THREE.Color('#b87f86')] };
  function renkle(k) { const U = window.ZEMIN && ZEMIN.U; if (!U) return; U.uSis.value.copy(RENK.sis[0]).lerp(RENK.sis[1], k); U.uOrt.value.copy(RENK.ort[0]).lerp(RENK.ort[1], k); U.uGol.value.copy(RENK.gol[0]).lerp(RENK.gol[1], k); if (S && S.dip) S.dip.uniforms.uAlt.value = k; }
  if (window.OLAY) OLAY.on('uyanis', v => { if (S && v && v.diyar === 'dagalti' && (v.evre === 'goz' || v.evre === 'basla') && S.uyan < 0) S.uyan = 0; });
  const elips = (cx, cz, rx, rz, n = 16) => { const L = []; for (let i = 0; i < n; i++) { const a = i / n * 2 * PI; L.push([cx + cos(a) * rx, cz + sin(a) * rz]); } return L; };
  function dersBit() { const d = S && S.d; if (!d) return; S.d = null; if (d.el) d.el.bitir(); if (window.ANLATICI && ANLATICI.dersBitti) ANLATICI.dersBitti(); }
  function ders(k, yer, bitti, sn) { if (!S || S.gor[k] || atla()) return; S.gor[k] = 1; if (window.KAYIT && KAYIT.ders && KAYIT.ders(k) > 2) return; dersBit(); if (window.ANLATICI) ANLATICI.dikkat ? ANLATICI.dikkat(k) : ANLATICI.soyle(k); const y = yer(); S.d = { yer, bitti, t: sn || 7, el: window.ISARET && ISARET.el ? ISARET.el(y.x, y.z, { tur: 'vur', y: y.y }) : null }; }

  BOLUM.tanim('dagalti', {
    sira: 4, yoldas: 'baba', dev: 'gumgum', muzik: 'dagalti', hava: 'toz', renk: { perde: '#3a2f78', gok: '#241f5a', sis: null, isik: '#fff0e4', golge: '#3a2a6c' },
    harita: HARITA, basla: { x: 0, z: 1.5, yon: PI }, devAlani: { x: 0, z: -112, r: 8.5 }, devKapi: { x: -.7, z: -97.4, yon: 0, en: 4.6 },
    yol: [{ x: 0, z: -31, r: 3, n: 1 }, { x: 0, z: -60.6, r: 2.8, n: 2 }, { x: -.6, z: -99, r: 3, n: 3 }],
    alanlar: [
      { ad: 'giris', x: 0, z: -1.2, r: 3.4, dalga: [[['cincin', 1]]] },
      { ad: 'a1', x: 0, z: -20, r: 6.4, dalga: [[['cincin', 2]], [['cincin', 3]], [['cincin', 4]]] },
      { ad: 'a2', x: 0, z: -44, r: 7.6, dalga: [[['tasbebek', 1]], [['cincin', 2], ['tasbebek', 1]], [['cincin', 2], ['tasbebek', 2]]] },
      { ad: 'a3', x: -28, z: -46, r: 6.4, dalga: [[['takir2', 2]], [['tasbebek', 2], ['takir2', 1]], [['cincin', 2], ['takir2', 2]]] },
      { ad: 'a4', x: 28, z: -46, r: 6.4, dalga: [[['cincin', 3], ['takir2', 1]], [['tasbebek', 2], ['yarasacik', 2]], [['cincin', 2], ['tasbebek', 1], ['takir2', 1], ['yarasacik', 1]]] },
      { ad: 'fn', x: 0, z: -67, r: 3.8, dinlen: true },
      { ad: 'a5', x: 0, z: -86, r: 6.8, dalga: [[['tasbebek', 2], ['takir2', 2]], [['cincin', 3], ['yarasacik', 1]]], seckin: 'tasbebek' }],
    sandiklar: [{ x: -33.2, z: -49.2, tur: 'gumus', icerik: 'esya' }, { x: 33.4, z: -49.4, tur: 'tahta' }, { x: 14.4, z: -33, tur: 'tahta' }, { x: 24.2, z: -79.8, tur: 'gizli' }],
    comlekler: [[-2.6, -1.8], [-3.4, -1.1], [3.2, -2], [4, -1.2], [-6.4, -17.6], [-6.8, -18.6], [6.6, -21.8], [-8, -40], [-8.6, -41], [8.2, -39.6], [-24, -41.4], [-23, -40.9], [-34, -43.6], [33.6, -42], [34.2, -43], [-3.8, -64.6], [3.6, -64.4], [4.3, -65.2], [-7.4, -83.4], [-7.8, -84.4], [7.2, -88.6], [20, -76.6], [26, -76.2], [15.4, -30.2], [-6.6, -107.2], [-7.4, -108.2], [6.8, -107.4], [7.5, -108.4]],
    fenerler: [[3.4, -68.6]],
    async kur(b) {
      const g = b.grup; S = { b, gor: {}, d: null, cark: [], araba: [], sarki: [], kapi: null, uyan: -1, goster: 0 }; if (!N_) return; const ekle = iz => { g.add(iz.grup); return iz; };
      if (DUNYA.W && DUNYA.W.deniz) { DUNYA.W.deniz.material.dispose(); S.dip = DUNYA.W.deniz.material = N_.sehir(); } renkle(0); await MV.nefes();
      const don = ekle(N_.ray(elips(28, -46, 6.3, 5.4), { kapali: true })); await MV.nefes(); const r2 = ekle(N_.ray([[-6.6, -80.6], [-2, -79.9], [3, -80.2], [7, -81.6]])); await MV.nefes();
      const ar = (iz, s, bas, son) => { const a = N_.araba(iz, { s, bas, son, itildi: () => { if (S && S.d && S.d.araba) dersBit(); } }); g.add(a.grup); S.araba.push(a); return a; }; S.ana = ar(don, don.boy * .28); ar(r2, .9, .9); await MV.nefes();
      S.kapi = N_.kapi(KAP.x, KAP.z); g.add(S.kapi.grup); await MV.nefes();
      S.sarki.push(ekle(N_.sarki({ kristal: [[1.0, -33.4]], a: KOP[0].a, b: KOP[0].b, en: 2.3 })), ekle(N_.sarki({ kristal: [[7.6, -86.6], [19.6, -77.4]], a: KOP[1].a, b: KOP[1].b, en: 2.3 }))); await MV.nefes();
      for (const [x, y, z, s, h, e] of [[-9.6, -3.2, -10.5, 1.5, .4], [-12.4, -4, -7.2, 1.0, -.6], [10.4, -3.4, -11.4, 1.3, -.42], [-13.6, -3.0, -52.6, 1.5, .36], [14.6, -3, -53.4, 1.6, -.34], [28, 1.4, -56.4, 1.7, .3, -.12], [31.4, 2.4, -57.0, .95, -.54, -.12], [24.4, 2.2, -56.8, .9, -.57, -.12], [-9.4, -3.4, -73.8, 1.4, .42], [9.6, -3.2, -72.4, 1.4, -.4], [-13.6, -3.4, -92.4, 1.6, .34], [12.8, -3.6, -94.6, 1.2, -.44], [-15.4, -3.4, -106, 1.7, .3], [15.6, -3.4, -106, 1.7, -.3]]) { const c = N_.cark(x, y, z, s, h, e); g.add(c); S.cark.push(c); }
      const by = KAYIP.bayrak; if (by.dev || by.alan === 'fn' || by.alan === 'a5') S.kapi.hemenAc();
    },
    alanBasla(b, ad) {
      if (!S) return; if (ad === 'a4' && S.ana) { const a = S.ana; if (window.DERS && window.DERS.ver) S.istek = { ad: 'araba', soz: 'araba_ders', yer: () => ({ x: a.x, z: a.z, y: a.y + .7, r: .9 }), halka: 1.25, bekle: true, sn: 16, ok: () => a.gidiyor || a.tur > 0 }; else { ders('araba_ders', () => ({ x: a.x, z: a.z, y: a.y + 1.3 }), () => a.gidiyor || a.tur > 0, 9); if (S.d) S.d.araba = 1; } }
    },
    alanBitti(b, ad) { if (!S) return; dersBit(); if (S.kapi && !S.kapi.acik) { if (ad === 'a3') { S.goster = 2.2; S.yak = [0, .7]; } if (ad === 'a4') { S.goster = 2.2; S.yak = [1, .7]; } } },
    guncelle(b, dt) {
      if (!S) return; for (const a of S.araba) a.guncelle(dt); for (const c of S.cark) c.rotation.z += dt * c.userData.hiz; if (S.kapi) S.kapi.guncelle(dt); for (const s of S.sarki) s.guncelle(dt);
      if (S.uyan >= 0 && S.uyan < 2.5) { S.uyan = Math.min(2.5, S.uyan + dt); renkle(MV.yum(0, 2.5, S.uyan)); }
      /* kapıya kısa bakış: kristal gözler yanar; ikisi de yanınca kanatlar açılır */
      if (S.goster > 0) { if (!S.bakis) { S.bakis = 1; KAMERA.cerceve({ x: KAP.x, z: KAP.z + .4, boy: 11, sure: .6 }); if (OYUNCU.kilitle) OYUNCU.kilitle(true); } S.goster -= dt; if (S.yak && (S.yak[1] -= dt) <= 0) { const i = S.yak[0]; S.yak = null; S.kapi.yak(i); if (S.kapi.goz[0] && S.kapi.goz[1]) S.goster += 1.6; } if (S.goster <= 0) { S.bakis = 0; KAMERA.cerceve(null); if (OYUNCU.kilitle) OYUNCU.kilitle(false); } }
      if (S.istek && b.evre === 'savas' && window.DERS && window.DERS.ver(S.istek)) S.istek = null;
      if (!window.DERS && b.evre === 'savas' && !S.d && window.DUSMAN) for (const d of DUSMAN.canli) if (DUS[d.tur] && !S.gor[DUS[d.tur]]) { ders(DUS[d.tur], () => ({ x: d.x, z: d.z, y: (d.y || 0) + (d.boy || 1) * .5 }), () => d.can < d.canMax || d.can <= 0, 7); break; }
      const q = S.d; if (q) { q.t -= dt; const y = q.yer(); if (q.el) { q.el.x = y.x; q.el.z = y.z; q.el.y = y.y; } if (q.t <= 0 || q.bitti()) dersBit(); }
    },
    bosalt() { if (S) { dersBit(); for (const a of S.araba) a.bitir(); for (const s of S.sarki) s.bitir(); if (S.bakis) { KAMERA.cerceve(null); if (OYUNCU.kilitle) OYUNCU.kilitle(false); } if (N_) N_.birak(); } S = null; },
    bilgi() { return S ? { gozler: S.kapi && S.kapi.goz, araba: S.araba.map(a => a.tur), kopru: S.sarki.map(s => s.acik) } : {}; }
  });
})();
