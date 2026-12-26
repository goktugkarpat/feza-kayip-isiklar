/* 7. diyar: KAYIP KÜTÜPHANE. Kalp salonunun çevresinde yükselen sarmal; uçurumlar kitap dolu raf, yollar halı. Nesneler: src/dekor_kitap.js. Sahibi: b_kitap */
(function () {
  'use strict';
  /* zor kip: alana fazladan dalga; okunurken bakılır, ayar oyun ortasında değişebilir */
  function zorDalga(a, ek) { var n = a.dalga, z = n.concat(ek); Object.defineProperty(a, 'dalga', { get: function () { return window.ZORLUK && ZORLUK.zorMu ? z : n; }, enumerable: true, configurable: true }); return a; }
  var PI = Math.PI, sin = Math.sin, cos = Math.cos, hyp = Math.hypot, G = window.ZEMIN ? ZEMIN.g3 : function () { return 'vec3(1.)'; };
  /* ---------- yer ---------- */
  var ALAN = [['a0', 0, 0, 7, 6, 0], ['a1', 23, -13, 9, 8, .8], ['a2', 41, -36, 9, 8, 1.6], ['a3', 39, -63, 9, 8, 2.4], ['a4', 13, -84, 10, 8, 3.2], ['fn', -13, -80, 6, 5, 3.8], ['g1', -43, -72, 5, 4.5, 4.4], ['a5', -31, -57, 9, 8, 4.4], ['dev', 4, -42, 9.2, 9, 5], ['beden', 4, -59.5, 15.5, 8.6, 5]].map(function (q) { return { ad: q[0], tur: 'elips', x: q[1], z: q[2], rx: q[3], rz: q[4], y: q[5], dalga: .05 }; });
  var DV = { x: 4, z: -42, r: 8.5 };
  function alan(ad) { for (var i = 0; i < ALAN.length; i++) if (ALAN[i].ad === ad) return ALAN[i]; }
  var YOL = [{ nok: [[0, -1], [7, -2.6], [14, -7.6], [23, -13]], en: 4.2 }, { nok: [[23, -13], [32.4, -16.4], [38.4, -24], [41, -36]], en: 4.2 }, { nok: [[41, -36], [45, -44], [44.4, -53], [39, -63]], en: 4.2 }, { nok: [[39, -63], [34, -73], [25.6, -80], [13, -84]], en: 4.2 },
    { nok: [[13, -84], [4, -85.4], [-4.6, -82], [-13, -80]], en: 4.2 }, { nok: [[-13, -80], [-22, -77.6], [-28.6, -70], [-31, -57]], en: 4.2 }, { nok: [[-31, -57], [-23, -50.6], [-13, -45.4], [4, -42]], en: 4.6 }];
  YOL.forEach(function (y) { y.dalga = .05; y.iz = .10; var C = new THREE.CatmullRomCurve3(y.nok.map(function (p) { return new THREE.Vector3(p[0], 0, p[1]); })); y.P = C.getSpacedPoints(80); });
  function ic(a, x, z, pay) { return hyp((x - a.x) / (a.rx + pay), (z - a.z) / (a.rz + pay)) < 1; }
  function yolU(x, z) { var e = 99; YOL.forEach(function (y) { for (var i = 0; i < y.P.length; i++) { var d = hyp(y.P[i].x - x, y.P[i].z - z) - y.en / 2; if (d < e) e = d; } }); return e; }
  /* alandan çıkan yolun kapı yeri */
  function kapi(no, ad, d, giris) { var a = alan(ad), y = YOL[no], P = y.P, i; if (giris) { for (i = P.length - 1; i > 1 && ic(a, P[i].x, P[i].z, d); i--); } else for (i = 0; i < P.length - 2 && ic(a, P[i].x, P[i].z, d); i++); var q = P[i], n = P[i + 1]; return { x: q.x, z: q.z, yon: Math.atan2(n.x - q.x, n.z - q.z), en: y.en - .2 }; }
  var KP = { a: [-35.4, -62.6], b: [-40.7, -69.2] };

  /* ---------- süs yerleşimi ---------- */
  var KOY = [], ISIK = [], TUL = [], RAF = [];
  var SIC = '#ffcf80', AY = '#8fb0ff', PEM = '#ff9ab0', YES = '#7fe0c8', MOR = '#c48aff';
  function k(tur, ad, der, d, o) { var a = alan(ad), q = der * PI / 180, s = sin(q), c = cos(q), R = 1 / hyp(s / a.rx, c / a.rz) + d, x = a.x + s * R, z = a.z - c * R; KOY.push([tur, x, z, Object.assign({ yon: -q * (c > -.2 ? .8 : 0) }, o)]); if (/raf|acik/.test(tur)) RAF.push([x, z, (o && o.boy || 1) * (tur === 'k_raf' ? (o && o.no === 1 ? 2.3 : 3.5) : 2.3)]); }
  function i(x, z, r, renk, guc, o) { ISIK.push(Object.assign({ x: x, z: z, r: r, renk: renk, guc: guc || .5 }, o)); }
  var T = '%';
  /* a0: okuma köşesi (ilk vuruş yeri) */
  k('k_raf', 'a0', -18, .95, { no: 2 }); k('k_lamba', 'a0', -62, .5, { no: 0 }); k('k_yigin', 'a0', -80, .3, { no: 2, yon: .9 }); k('k_kure', 'a0', 34, .8); k('k_yigin', 'a0', 108, .3, { no: 0 }); k('k_yigin', 'a0', -118, .3, { no: 1 });
  /* a1: imza dev açık kitap, kâğıt orman */
  k('k_acik', 'a1', -14, 1.5, { no: 0, boy: 1.12 }); k('k_raf', 'a1', 38, .9, { no: 1 }); k('k_lamba', 'a1', -46, .5, { no: 1 }); k('k_yigin', 'a1', -64, .3, { no: 1 }); k('k_hokka', 'a1', 14, .9, { no: 0, boy: .9 }); k('k_lamba', 'a1', 66, .4, { no: 0 }); k('k_yigin', 'a1', 84, .3, { no: 0 }); k('k_yigin', 'a1', 140, .2, { no: 0, boy: .8 }); k('k_yigin', 'a1', -128, .2, { no: 0, boy: .8 });
  /* a2: harita odası: küre, masa, pencere rafı */
  k('k_raf', 'a2', -24, .9, { no: 2, boy: 1.05 }); k('k_kure', 'a2', 6, 1.0, { boy: 1.35 }); k('k_masa', 'a2', 88, .5, { yon: -1.3 }); k('k_lamba', 'a2', 64, .6, { no: 0 }); k('k_lamba', 'a2', -66, .5, { no: 1 }); k('k_yigin', 'a2', 28, .5, { no: 1 }); k('k_basamak', 'a2', -92, .5, { yon: 1.4 }); k('k_yigin', 'a2', 132, .2, { no: 0, boy: .85 }); k('k_yigin', 'a2', -134, .2, { no: 0, boy: .8 });
  /* a3: dev sayfa salonu, deniz kitabı */
  k('k_acik', 'a3', 14, 1.6, { no: 1, boy: 1.12 }); k('k_aslan', 'a3', -80, .7, { no: 0, yon: 1.1 }); k('k_kure', 'a3', -98, .8); k('k_lamba', 'a3', 48, .6, { no: 1 }); k('k_lamba', 'a3', -56, .4, { no: 0 }); k('k_yigin', 'a3', 66, .3, { no: 1 }); k('k_hokka', 'a3', 36, .9, { no: 1 }); k('k_yigin', 'a3', 96, .4, { no: 2, yon: -1.2 }); k('k_yigin', 'a3', 142, .2, { no: 0, boy: .8 }); k('k_yigin', 'a3', -130, .2, { no: 0, boy: .85 });
  /* a4: büyük okuma salonu: üç raf yan yana, aslan masa */
  k('k_raf', 'a4', -32, .9, { no: 0 }); k('k_raf', 'a4', 32, .9, { no: 0 }); k('k_kure', 'a4', 0, 1.2, { boy: 1.5 }); k('k_lamba', 'a4', -13, .5, { no: 0, boy: .95 }); k('k_lamba', 'a4', 13, .5, { no: 1, boy: .95 }); k('k_lamba', 'a4', 62, .6, { no: 0 }); k('k_yigin', 'a4', -58, .4, { no: 1 }); k('k_yigin', 'a4', 118, .5, { no: 1 }); k('k_yigin', 'a4', 160, .3, { no: 0, boy: .8 }); k('k_yigin', 'a4', -128, .2, { no: 1, boy: .8 });
  /* fn: masal köşesi, yavru aslan */
  k('k_aslan', 'fn', 24, .9, { no: 0, boy: 1.15 }); k('k_raf', 'fn', -28, .9, { no: 1 }); k('k_yigin', 'fn', 52, .5, { no: 2, yon: -.7 }); k('k_lamba', 'fn', 0, .6, { no: 1 }); k('k_yigin', 'fn', 160, .3, { no: 0, boy: .8 });
  /* g1: gizli masal odası: şato kitabı */
  k('k_acik', 'g1', -4, 1.4, { no: 2, boy: 1 }); k('k_lamba', 'g1', -66, .4, { no: 0 }); k('k_aslan', 'g1', 58, .6, { no: 1, boy: .9 }); k('k_yigin', 'g1', -104, .2, { no: 0 });
  /* a5: şövalyeler kitabı */
  k('k_acik', 'a5', 52, 1.7, { no: 2, boy: 1.05, yon: -.45 }); k('k_lamba', 'a5', 84, .5, { no: 0 }); k('k_aslan', 'a5', -88, .7, { no: 1, yon: 1.1 }); k('k_kure', 'a5', -108, .8, { boy: 1.1 }); k('k_lamba', 'a5', -64, .4, { no: 1 }); k('k_yigin', 'a5', 150, .2, { no: 0, boy: .85 }); k('k_yigin', 'a5', -126, .2, { no: 1, boy: .85 });
  /* yol boyları: lamba, yığın, yavru aslan çifti (kalp salonunun kapısı) */
  function yan(no, t, s, d, tur, o) { var y = YOL[no], P = y.P, j = Math.round(t * 80), p = P[Math.min(79, j)], q = P[Math.min(80, j + 1)], l = hyp(q.x - p.x, q.z - p.z) || 1, nx = -(q.z - p.z) / l, nz = (q.x - p.x) / l, u = (y.en / 2 + d) * s; KOY.push([tur, p.x + nx * u, p.z + nz * u, Object.assign({}, o)]); }
  yan(0, .5, 1, .6, 'k_yigin', { no: 0, boy: .8 }); yan(0, .42, -1, .5, 'k_lamba', { no: 1, boy: .9 }); yan(1, .55, -1, .5, 'k_lamba', { no: 0, boy: .9 }); yan(2, .5, -1, .5, 'k_lamba', { no: 1, boy: .9 }); yan(3, .52, 1, .5, 'k_lamba', { no: 0, boy: .9 }); yan(4, .5, 1, .5, 'k_lamba', { no: 1, boy: .9 }); yan(5, .5, 1, .5, 'k_lamba', { no: 0, boy: .9 });
  yan(6, .34, -1, .55, 'k_lamba', { no: 0 }); yan(6, .5, -1, .6, 'k_aslan', { no: 0, yon: .3 }); yan(6, .62, -1, .55, 'k_lamba', { no: 1 });
  /* kalp salonu: güney kenarı alçak */
  [[-62, 0], [62, 1]].forEach(function (q) { k('k_sancak', 'dev', q[0], .9, { no: q[1], yon: -q[0] / 180 }); }); k('k_yigin', 'dev', 100, .4, { no: 0 }); k('k_yigin', 'dev', 142, .3, { no: 0, boy: .8 }); k('k_yigin', 'dev', -142, .3, { no: 0, boy: .8 });
  [[-62, .8, 0], [62, .8, 1], [-34, 1.4, 0], [34, 1.4, 1], [0, 1.6, 0]].forEach(function (q) { k('k_raf', 'beden', q[0], q[1], { no: q[2] ? 0 : 2, boy: 1.25 }); });
  /* boşluktan yükselen kuleler: tepeleri komşu yerin altında ya da kuzeyi boş */
  var KULE = [[10.6, -14.4, -7.6, 0], [31, -26.6, -7.4, 1], [29.6, -43, -6.2, 0], [51.4, -26, -7, 0], [52.8, -50, -6, 1], [25.4, -66.6, -6.6, 1], [47.2, -76, -5, 0], [-12, -66.6, -4.6, 1], [-20, -87.6, -4, 0], [-41, -46.6, -4, 1], [-15.6, -9, -7.8, 1], [-19, -36, -4.6, 0], [17.6, -26.4, -7, 1], [-9, -30.4, -4.4, 1], [8, 8.6, -9.4, 0]];
  KULE.forEach(function (q, n) { KOY.push(['k_kule', q[0], q[1], { y: q[2], no: q[3], yon: n * 1.3, boy: 1 + (n % 3) * .08, kati: 0 }]); });

  /* ışık havuzları: sıcak lamba, serin ay ışığı */
  [['a0', SIC], ['a1', SIC], ['a2', '#ffd9a0'], ['a3', '#a8c8ff'], ['a4', SIC], ['fn', '#ffc0a0'], ['g1', '#c8a8ff'], ['a5', '#ffc890'], ['dev', '#ffe0a0']].forEach(function (q) { var a = alan(q[0]); i(a.x, a.z, a.rx * 1.25, q[1], .34, { hale: 0 }); i(a.x + a.rx * .45, a.z - a.rz * .35, 4.4, AY, .24, { hale: 0 }); });
  i(20.6, -20, 4, YES, .4); i(42, -70, 4.4, '#8fc8ff', .4); i(-26.6, -64, 4, '#c8a8ff', .4); i(4, -58, 11, SIC, .4, { hale: 0 });

  /* yüksek süs Feza'yı ve yaramazları örtmesin (güneyde kalan alçalır ya da kalkar) */
  var BOY = { k_raf: [3.3, 3.2], k_lamba: [3, .9], k_acik: [2.9, 2.1], k_kure: [2.4, .9], k_hokka: [3, .9], k_yigin: [1.2, .6], k_basamak: [1.6, 1.3], k_masa: [1.7, 1.2], k_aslan: [2.1, .8], k_sancak: [3.6, .7] };
  function icer(x, z) { for (var j = 0; j < ALAN.length; j++) if (ALAN[j].ad !== 'beden' && ic(ALAN[j], x, z, -.3)) return true; return yolU(x, z) < -.3; }
  function kapar(e) { var b = BOY[e[0]]; if (!b) return 0; var s = e[3].boy || 1, H = ((e[0] === 'k_raf' && e[3].no === 1 ? 2.3 : b[0]) * s - .35) * .75, w = b[1] * s * .8, n = 0; for (var d = .3; d < H; d += .3) if (icer(e[1] - w, e[2] - d) || icer(e[1], e[2] - d) || icer(e[1] + w, e[2] - d)) n += .3; return n; }
  var ATLA = []; KOY = KOY.filter(function (e) { if (e[0] === 'k_kule') return true; if (icer(e[1], e[2]) && yolU(e[1], e[2]) < .15) { ATLA.push('yolda ' + e[0] + ' ' + e[1].toFixed(0) + ',' + e[2].toFixed(0)); return false; } if (kapar(e) <= .9) return true; ATLA.push(e[0] + ' ' + e[1].toFixed(0) + ',' + e[2].toFixed(0)); if (/raf|acik|sancak/.test(e[0])) return false; e[0] = 'k_yigin'; e[3] = { no: 0, boy: .75, yon: e[3].yon }; return true; });
  RAF = RAF.filter(function (q) { return KOY.some(function (e) { return e[1] === q[0] && e[2] === q[1]; }); });

  /* korkuluklar: alan ve yol kenarı boyunca */
  function kork(x, z, yon, sx) { for (var j = 0; j < RAF.length; j++) if (hyp(RAF[j][0] - x, RAF[j][1] - z) < RAF[j][2]) return; if (KOY.some(function (e) { return e[0] !== 'k_kule' && e[0] !== 'k_korkuluk' && hyp(e[1] - x, e[2] - z) < .75; })) return; if (hyp(x - KP.a[0], z - KP.a[1]) < 1.9 || hyp(x - KP.b[0], z - KP.b[1]) < 1.9) return; KOY.push(['k_korkuluk', x, z, { yon: yon, sx: sx, kati: 0 }]); }
  ALAN.forEach(function (a) { if (a.ad === 'beden') return; var P = [], n = 220, top = 0, j; for (j = 0; j <= n; j++) { var t = j / n * 2 * PI; P.push([a.x + cos(t) * (a.rx + .42), a.z + sin(t) * (a.rz + .42)]); if (j) top += hyp(P[j][0] - P[j - 1][0], P[j][1] - P[j - 1][1]); } var m = Math.round(top / 1.3), ad = top / m, u = 0, s = 0; for (j = 1; j <= n; j++) { u += hyp(P[j][0] - P[j - 1][0], P[j][1] - P[j - 1][1]); if (u >= (s + .5) * ad) { s++; var x = P[j][0], z = P[j][1]; if (yolU(x, z) < .75 || ALAN.some(function (b) { return b !== a && ic(b, x, z, .4); })) continue; kork(x, z, -Math.atan2(P[j][1] - P[j - 1][1], P[j][0] - P[j - 1][0]), ad / 1.3); } } });
  YOL.forEach(function (y) { [-1, 1].forEach(function (s) { var Q = y.P.map(function (p, j) { var q = y.P[Math.min(80, j + 1)], o = y.P[Math.max(0, j - 1)], l = hyp(q.x - o.x, q.z - o.z); return [p.x - (q.z - o.z) / l * s * (y.en / 2 + .42), p.z + (q.x - o.x) / l * s * (y.en / 2 + .42)]; }), u = 0, n = .6; for (var j = 1; j < Q.length; j++) { u += hyp(Q[j][0] - Q[j - 1][0], Q[j][1] - Q[j - 1][1]); if (u < n) continue; n += 1.3; var x = Q[j][0], z = Q[j][1]; if (ALAN.some(function (a) { return ic(a, x, z, .75); }) || yolU(x, z) < .3) continue; kork(x, z, -Math.atan2(Q[j][1] - Q[j - 1][1], Q[j][0] - Q[j - 1][0]), 1); } }); });

  function temiz(P, ben) { return P.map(function (p) { var x = p[0], z = p[1], k = 0; ALAN.forEach(function (a) { if (a !== ben && ic(a, x, z, 1.04)) k = 1; }); YOL.forEach(function (y) { if (y === ben || k) return; for (var i = 0; i < y.P.length; i++) if (hyp(y.P[i].x - x, y.P[i].z - z) < y.en / 2 + 1.02) { k = 1; return; } }); return k ? null : p; }); }
  function KENAR() { var K = []; ALAN.forEach(function (a) { var P = [], n = Math.round(6.3 * a.rx / .62); for (var j = 0; j <= n; j++) { var t = j / n * 2 * PI; P.push([a.x + cos(t) * (a.rx + 1.1), a.z + sin(t) * (a.rz + 1.1)]); } P = temiz(P, a); P.kapali = 1; P.yon = 1; K.push(P); }); YOL.forEach(function (y) { [-1, 1].forEach(function (s) { var P = []; for (var j = 0; j <= 80; j += 2) { var p = y.P[j], q = y.P[Math.min(80, j + 1)], o = y.P[Math.max(0, j - 1)], l = hyp(q.x - o.x, q.z - o.z); P.push([p.x - (q.z - o.z) / l * s * (y.en / 2 + 1.1), p.z + (q.x - o.x) / l * s * (y.en / 2 + 1.1)]); } P = temiz(P, y); P.yon = -s; K.push(P); }); }); return K; }

  /* mor sis tülleri: kalp salonuna yaklaştıkça artar */
  [[45, -52, .20], [30, -77, .24], [8, -78, .24], [-5, -84, .26], [-24, -76, .3], [-29, -69, .3], [-25, -52, .36], [-19, -48, .4], [-12, -44.6, .42], [-6, -47, .44], [-5, -37, .42], [12, -36, .42], [14, -47, .44], [4, -51, .4], [-6, -57, .5], [4, -60, .5], [14, -57, .5]].forEach(function (q, n) { TUL.push([q[0], 3.6 + (n > 5 ? 2 : 0), q[1], 3.2 + n % 3, q[2] * .62]); });

  /* ---------- yer boyası: balıksırtı ahşap, halı yol, yuvarlak salon halıları, kitap dolu uçurum ---------- */
  var HALI = [['a0', '#2f7f7a', '#e0a040'], ['a1', '#a83f52', '#ffd98a'], ['a2', '#3f5aa0', '#ffd98a'], ['a3', '#2f6f86', '#ffe2b0'], ['a4', '#a83f52', '#ffd98a'], ['fn', '#c8664a', '#ffe2b0'], ['g1', '#6c4394', '#ffd98a'], ['a5', '#3f7f78', '#ffd98a'], ['dev', '#8a2f4f', '#ffd98a']];
  var UST = '';
  var EK = `{ if(dd>1.12) discard;
      vec2 r=mat2(.7071,.7071,-.7071,.7071)*w; float en=.46; vec2 g=r/en; float m=mod(floor(g.x)-floor(g.y),6.); vec2 id; float ul,uk; if(m<3.){ id=vec2(floor(g.x)-m,floor(g.y)); ul=g.x-id.x; uk=fract(g.y); } else { m=mod(floor(g.y)-floor(g.x)-1.,6.); id=vec2(floor(g.x),floor(g.y)-m)+77.; ul=g.y-id.y+77.; uk=fract(g.x); }
      float h=dh(id); vec3 a1=${G('#b9835a')}, a2=${G('#9a6648')}; vec3 k=mix(a2,a1,h); k*=.90+.22*texture2D(uFir,(m<3.&&mod(floor(g.x)-floor(g.y),6.)<3.?vec2(r.y,r.x*.10):vec2(r.x,r.y*.10))*.9+h).g; k=mix(k,k*1.14,smoothstep(.10,.16,uk)*smoothstep(.30,.22,uk)*.6); float dr=min(min(uk,1.-uk),min(ul,3.-ul)); k*=mix(.66,1.,smoothstep(.015,.055,dr)); k*=.93+.16*f1.r; c=k;
      float ke=dd+b*.04; c=mix(c,${G('#7a4a42')}*(.9+.25*f2.b),smoothstep(-.62,-.58,ke)*smoothstep(-.02,-.06,ke)); c=mix(c,${G('#ffd98a')}*.95,smoothstep(.035,.015,abs(ke+.60))+smoothstep(.03,.012,abs(ke+.10))); c=mix(c,${G('#8a5a52')}*(.85+.3*f2.g),smoothstep(-.03,.03,ke));
      vec3 hr=vec3(0.),ha=vec3(0.); float hl=-1.;
      { float y2=yd+b*.03; hr=${G('#a83f52')}; if(y2<0.){ vec3 q=hr*(.84+.30*f2.g); vec2 z=fract(w*mat2(.7071,.7071,-.7071,.7071)/1.15)-.5; float zd=abs(z.x)+abs(z.y); q=mix(q,${G('#c85a62')},smoothstep(.20,.16,zd)*.75); q=mix(q,${G('#ffd98a')},smoothstep(.06,.03,zd)*.8); q=mix(q,${G('#7a2a44')},smoothstep(-.52,-.48,y2)); q=mix(q,${G('#ffd98a')},smoothstep(.05,.025,abs(y2+.50))+smoothstep(.07,.045,abs(y2+.09))*.95+smoothstep(.03,.012,abs(y2+.30))*.6); c=q; } else c=mix(c,c*vec3(.62,.54,.70),smoothstep(.34,.0,y2)*.7); }
      vec2 q; float l,R,u; ` + HALI.map(function (h, n) { var a = alan(h[0]), R = Math.min(a.rx, a.rz) * (h[0] === 'dev' ? .80 : .66), kol = h[0] === 'dev' ? 16 : 8 + n % 3 * 2; return `q=w-vec2(${a.x.toFixed(2)},${a.z.toFixed(2)}); l=length(q)+b*.03; R=${R.toFixed(2)}; if(l<R+.4&&abs(vW.y-${a.y.toFixed(1)})<1.){ c=mix(c,c*vec3(.62,.54,.70),smoothstep(R+.38,R,l)*.7); if(l<R){ u=atan(q.y,q.x); vec3 A=${G(h[1])}, Y=${G(h[2])}; float p=cos(u*${kol}.); vec3 z=A*(.84+.30*f2.g); z=mix(z,A*.66,smoothstep(R*.80-.03,R*.80+.03,l)); z=mix(z,mix(A,Y,.45),smoothstep(.04,-.04,l-R*(.60+.10*p))*.55); z=mix(z,A*.80,smoothstep(.04,-.04,l-R*(.50+.09*p))); z=mix(z,Y,smoothstep(.055,.03,abs(l-R*(.60+.10*p)))*.85); z=mix(z,Y,smoothstep(.06,.035,abs(l-R*.80))+smoothstep(.09,.06,abs(l-R+.10))); float ny=length(vec2(fract(u*${(kol * 3)}./6.28318)-.5,(l-R*.89)*${(kol * 3 / 6.283 / (R * .89)).toFixed(3)}*.0+ (l-R*.89)*2.2)); z=mix(z,Y,smoothstep(.22,.16,ny)*.8); ` + (h[0] === 'dev' ? `/* bilge göz */ float gz=abs(q.y)-1.55*(1.-q.x*q.x/8.4); z=mix(z,Y,smoothstep(.10,.05,abs(gz))*step(abs(q.x),2.95)); if(gz<0.&&abs(q.x)<2.9){ z=mix(z,${G('#fff0cc')}*(.9+.15*f2.g),smoothstep(0.,-.08,gz)); float o=length(q); z=mix(z,${G('#3f9f94')}*(.8+.4*f2.g),smoothstep(1.22,1.18,o)); z=mix(z,Y,smoothstep(.06,.03,abs(o-1.2))); z=mix(z,${G('#4a2348')},smoothstep(.62,.58,o)); z=mix(z,vec3(1.),smoothstep(.22,.18,length(q-vec2(-.34,-.36)))); }` : `float o=length(q); float ys=.5+.5*cos(u*5.+1.57); z=mix(z,Y,smoothstep(.05,-.05,o-R*(.10+.17*ys*ys))*.9); z=mix(z,A*.7,smoothstep(.03,-.03,o-R*.07));`) + ` c=z; } }`; }).join('\n') + `
      /* üstten geçen kitapların yumuşak gölgesi */ for(int j=0;j<3;j++){ float J=float(j); vec2 o=vec2(mod(uT*(1.1+J*.3)+J*37.+w.y*.0,34.)-17.,sin(uT*.23+J*2.)*4.); vec2 z=w-uOy.xz-o; z.x=mod(z.x+uOy.x+17.,34.)-17.; float kn=.5+.5*sin(uT*5.+J*2.); vec2 z2=vec2(abs(z.y),z.x); float gd=max(z2.x-(.55+.4*kn),abs(z2.y+z2.x*.25)-.42); c*=1.-.17*smoothstep(.30,-.18,gd); }
    }`;

  var HARITA = {
    tema: 'kitap', tohum: 7, sinir: [-49, -94, 52, 9], alanlar: ALAN, yollar: YOL.map(function (y) { return { nok: y.nok, en: y.en, dalga: y.dalga, iz: y.iz }; }), delik: [], kopru: [{ nok: [KP.a, KP.b], en: 2.4, kavis: .001, tahta: 0 }],
    boya: { ana: ['#b9835a', '#9a6648'], leke: '#a87450', yol: ['#a83f52', '#8f3348'], kenar: '#ffd98a', yamac: ['#5a3550', '#7f4f68'], kare: 0 }, dis: { tur: 'bosluk', y: -8, renk: '#3a2348', renk2: '#5a3a60', dudak: 2.2 },
    temaEk: { yerUst: UST, yerEk: EK, ort: '#f2dcc8', golge: '#7a5f9c', golge2: '#8466a4', sis: '#3a2348', sis2: '#5a3a60', sisY: [-2.6, -9.5], parla: '#ffe6b0', murekkep: '#35183a', isikRenk: SIC, isikGuc: .62, haleGuc: .8, benek: .16, huzme: 0, huzmeRenk: '#b8ccff', huzmeGuc: .15, odak: .12, su: ['#6fdcd0', '#2f7fa0', '#f4fff4'],
      p: { kaya1: '#5a3550', kaya2: '#7f4f68', kayaUst: null, ot: ['#4d8a70', '#b8d99a'], egrelti: ['#3f8a7c', '#a8dcb8'], govde1: '#7a4a42', govde2: '#c08a62', yaprak: ['#3f8278', '#a6d7a6'], cicek: ['#ff9ac0', '#fff0c8', '#ffc85a'], tas1: '#8a6478', tas2: '#e0c4bc', altin: '#e8a840', altin2: '#ffe29a', yoltas1: '#b0988c', yoltas2: '#ecd9ba', yosun: '#a87450', yosun2: '#b9835a', dokuntu: ['#fff2d4', '#ecd3a2'], kitap: ['#3fa89a', '#d8604a', '#5a7ad0', '#e0a040'], vazo: '#3f7fa8', vazo2: '#a8e0ec' } },
    isiklar: ISIK, koy: KOY, leke: [], acik: [[-13, -80, 1.8]], toz: [{ tur: 'isik', renk: '#ffe2a0', renk2: '#ffd070', sayi: 54, boy: .055, hiz: [.12, .08, .04] }],
    serp: [{ tur: 'k_kagit', sik: .075, d: [-3.2, -.5], boy: [.8, 1.1], ara: .8, kati: 0 }, { tur: 'k_kagit', sik: .02, d: [-99, -3], boy: [.7, 1], ara: .8, kati: 0 }],
    huzme: [['a0', 20], ['a1', 30], ['a2', -8], ['a2', 40], ['a3', -24], ['a3', 34], ['a4', -20], ['a4', 24], ['fn', -10], ['g1', 20], ['a5', -20], ['a5', 40], ['dev', -40], ['dev', 40]].map(function (q, n) { var a = alan(q[0]), g = q[1] * PI / 180; return [a.x + sin(g) * a.rx * .7, a.z - cos(g) * a.rz * .7, 1.3 + n % 3 * .4, 8]; })
  };

  /* ---------- oyun ---------- */
  var S = null, D = { A: 'kitapcik', B: 'murekkep', C: 'kart', D: 'supurge' };
  function dalga(m) { return m.split('|').map(function (w) { return w.trim().split(' ').map(function (q) { return [D[q[0]], +q[1]]; }); }); }
  function sesVar(a) { return window.SOZLER && (SOZLER[a] || SOZLER.metin && SOZLER.metin[a]); }
  BOLUM.tanim('kitap', {
    sira: 7, yoldas: 'bilbo', dev: 'yele', muzik: 'kitap', hava: 'sayfa', renk: { perde: '#5a2f3f', gok: '#3a2348', sis: null, isik: '#ffe4bc', golge: '#4a2a6c' },
    harita: HARITA, basla: { x: 0, z: 2, yon: PI }, devAlani: DV, devKapi: kapi(6, 'dev', 1.6, true),
    yol: [{ x: 36.6, z: -20.6, r: 3.2, n: 1 }, { x: 30, z: -77.6, r: 3.2, n: 2 }, { x: -18.4, z: -47.8, r: 3.2, n: 3 }],
    alanlar: [
      { ad: 'a0', x: 0, z: -.6, r: 5, kapi: kapi(0, 'a0', .5), dalga: dalga('A1') },
      zorDalga({ ad: 'a1', x: 23, z: -13, r: 6.4, kapi: kapi(1, 'a1', .5), dalga: dalga('A2|A3|A4') }, dalga('A3 B2')),
      { ad: 'a2', x: 41, z: -36, r: 6.4, kapi: kapi(2, 'a2', .5), dalga: dalga('B2|A2 B2|A4|A2 B3') },
      { ad: 'a3', x: 39, z: -63, r: 6.4, kapi: kapi(3, 'a3', .5), dalga: dalga('C2|B2 C2|A3 B1|A2 C3|B2 C2') },
      zorDalga({ ad: 'a4', x: 13, z: -84, r: 6.8, kapi: kapi(4, 'a4', .5), dalga: dalga('A3 C2|B3 D2|A2 B2 C1 D1') }, dalga('B2 C2 D2')),
      { ad: 'fn', x: -13, z: -80, r: 4, dinlen: true },
      zorDalga({ ad: 'a5', x: -31, z: -57, r: 6.6, dalga: dalga('B2 C3|A4 D1|A3 D2|B2 D2'), seckin: 'murekkep' }, dalga('A2 C2 D2'))],
    sandiklar: [{ x: 45.2, z: -60.4, tur: 'gumus', icerik: 'yildiz' }, { x: 6.6, z: -80, tur: 'tahta', icerik: null }, { x: -43.4, z: -72.6, tur: 'gizli', icerik: null }],
    comlekler: [[-3.4, 1.6], [-4.1, .8], [3.6, 2.4], [17.2, -9.8], [16.6, -10.7], [28.6, -8.6], [29.4, -9.3], [35, -39.8], [34.6, -38.8], [47, -32.6], [33, -66.6], [32.6, -65.6], [33.6, -58.4], [20.4, -81.6], [20.8, -86.4], [5.4, -87.4], [6.1, -88.2], [-9.6, -82.8], [-36.8, -53], [-37.4, -54], [-25, -61.4], [-2.4, -37.6], [-1.6, -36.8], [10.4, -37], [9.6, -36.2], [-26.4, -52.4]],
    fenerler: [[-13, -81.2]],
    kur: async function (b) {
      var A = window.ZEMIN && ZEMIN.kitapArac; S = { b: b, mer: [], al: -1, sel: null, ders: 0, engel: null };
      if (DUNYA.engel) { DUNYA.engel({ x: 4, z: -59.6, en: 34, der: 16.8 }, { sabit: 1 }); S.engel = DUNYA.engel({ x: (KP.a[0] + KP.b[0]) / 2 - .4, z: (KP.a[1] + KP.b[1]) / 2 - .5, r: 2.3 }); }
      if (!A || DUNYA.yedek) return; if (DUNYA.W && DUNYA.W.deniz) DUNYA.W.deniz.visible = false;
      S.duvar = A.duvar(KENAR(), -10, b.grup); S.dip = A.dip(4, -42, -9.6, b.grup); S.tul = A.tul(TUL, b.grup); await MV.nefes(0);
      A.suru([{ x: 12, y: -2.4, z: -24, r: 8, n: 12, hiz: .22 }, { x: 24, y: 1.2, z: -52, r: 7, n: 12, hiz: -.2 }, { x: 52, y: 3.8, z: -48, r: 6, n: 7, hiz: .24, faz: 1 }, { x: 1, y: 2, z: -72, r: 7, n: 10, hiz: .2 }, { x: -17, y: 2.6, z: -63, r: 6, n: 10, hiz: -.24 }, { x: -14, y: 1, z: -26, r: 8, n: 10, hiz: .18 }, { x: -12, y: 1, z: -8, r: 6, n: 7, hiz: .26 }, { x: 4, y: 9.4, z: -58, r: 9, n: 14, hiz: .2 }, { x: 30, y: 2.4, z: -2, r: 7, n: 7, hiz: -.2 }], b.grup); await MV.nefes(0);
      [[13.6, -20.6, -8.6, 1], [27.6, -34.6, -8, 1.05], [47.6, -22, -8, 1], [50, -57.6, -6.6, 1], [22.6, -73, -7, 1.05], [2, -73.4, -5.6, 1], [-17.4, -69, -5.4, 1.05], [-21, -42.6, -5, 1], [-9, -14, -9, 1], [-39.6, -80.6, -4.6, .9]].forEach(function (q, n) { var m = A.merdiven(q[0], q[1], q[2], q[3], b.grup); m.userData.hz = n & 1 ? .22 : -.22; S.mer.push(m); }); await MV.nefes(0);
      S.sayfa = [A.sayfa({ x: 36.4, z: -61.4, no: 1, grup: b.grup }), A.sayfa({ x: 14.6, z: -85.6, no: 2, grup: b.grup })]; S.kopru = A.kopru(KP.a[0], KP.a[1], KP.b[0], KP.b[1], 4.4, 4.4, b.grup);
      S.sayfa.push(A.sayfa({ x: -34.2, z: -59.8, yon: .55, no: 0, boy: .82, grup: b.grup, cevrildi: function () { if (!S || S.kopru.t >= 0) return; S.kopru.ac(); S.kopEng = .9; } }));
    },
    guncelle: function (b, dt) {
      if (!S) return; if (!MV.pc) for (var kn = 0; kn < b.alanlar.length; kn++) { var kq = b.alanlar[kn].kapi; if (kq && kq.grup) kq.grup.visible = hyp(kq.x - KAMERA.merkez.x, kq.z - KAMERA.merkez.z) < 24; }   // iPad: uzaktaki kapılar çizilmez
      for (var j = 0; j < S.mer.length; j++) { var mr = S.mer[j]; mr.rotation.y += mr.userData.hz * dt; if (!MV.pc) mr.visible = hyp(mr.position.x - KAMERA.merkez.x, mr.position.z - KAMERA.merkez.z) < 26; } if (S.kopru) S.kopru.guncelle(dt); if (S.kopEng > 0 && (S.kopEng -= dt) <= 0) S.engel.ac(true);
      if (S.al >= 0 && S.al < 1) { S.al = Math.min(1, S.al + dt / 2.5); var t = S.al * S.al * (3 - 2 * S.al); if (S.dip) S.dip.material.uniforms.uAl.value = t; if (S.tul) S.tul.altin(t); if (window.ZEMIN) ZEMIN.U.uOrt.value.set('#f2dcc8').lerp(S.c || (S.c = new THREE.Color('#fff0cc')), t); }
      if (!S.ders && S.sayfa && b.evre === 'savas' && b.alan === 'a3' && (S.bek = (S.bek || 0) + dt) > 1.6) { var P = S.sayfa[0]; S.ders = 1; if (P.kac) return; if (window.DERS && DERS.ver) DERS.ver({ ad: 'sayfa', soz: 'sayfa_ders', yer: function () { return P; }, halka: 1.4, bekle: true, sn: 12, ok: function () { return P.kac > 0; } }); else if (!KAYIP.bayrak.atla) b.soyle('sayfa_ders'); }
    },
    alanBasla: function () { }, alanBitti: function () { }, bosalt: function () { if (window.ZEMIN && ZEMIN.kitapArac) ZEMIN.kitapArac.temizle(); S = null; },
    altin: function () { if (S && S.al < 0) S.al = 0; }, bilgi: function () { return S ? { sayfa: (S.sayfa || []).map(function (p) { return p.kac; }), kopru: S.kopru ? S.kopru.t : -1, atla: ATLA } : {}; }
  });
  if (window.OLAY) OLAY.on('uyanis', function (v) { if (S && v && v.diyar === 'kitap' && (v.evre === 'goz' || v.evre === 'isaret') && S.al < 0) S.al = 0; });
})();
