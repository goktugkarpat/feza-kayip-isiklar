/* Koca Meşe karşılaşması: "Düğümü çöz". Sahibi: s_mese. Beden: dev_mese.js (MESE.olustur).
   Kök uzanır (yana kaç) → yatan köke iki kez vur → gıdıklanır, dalını indirir → mor düğümü çöz. 1: sol dal · 2: iki kök, dal süpürme, sağ dalın üstüne sıçra · 3: kökler basamak olur, tepedeki düğüm.
   Palamut yağmuru: yerde kalan palamuda vurunca burnuna uçar, hapşırır, düğüm biraz gevşer. d.h beden olarak kalır (uyanis.js kullanır). */
(function () {
  'use strict';
  const PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, hyp = Math.hypot, kis = MV.kis, kar = MV.kar, sar = SAVAS.sar, V3 = () => new THREE.Vector3();
  const OLC = 1, GERI = 5.9, KBOY = 9, KEN = 1.4, BOY = 8.4, DUG = [0, 1, 4], POZU = ['uzanL', 'uzanR', 'comel'], GID = .95, w1 = V3(), w2 = V3(), P = { x: 0, y: 0, z: 0 }, HD = { x: 0, y: 0, z: 0 }, SI = sin(55 * PI / 180), CO = cos(55 * PI / 180);
  const E = (ad, o) => { if (window.EFEKT && EFEKT[ad]) EFEKT[ad](P, o); }, yer = (x, y, z) => { P.x = x; P.y = y; P.z = z; return P; }, ses = (a, o) => SAVAS.ses(a, o), yum = t => (t = kis(t, 0, 1), t * t * (3 - 2 * t)), geriTas = t => { t = kis(t, 0, 1) - 1; return 1 + 2.2 * t * t * t + 1.2 * t * t; };
  /* üç basamak (bedene göre): x, yükseklik, z */
  const BAS = [[-3.3, 1.6, 7.1], [-4.9, 3.3, 5.6], [-4.4, 5.2, 3.7]];

  /* emek: uğraşan (yürüyen ya da vuran) çocuk bir evrede uzun kalırsa yardım 0..1 usulca büyür; hiçbir şey yapmayana büyümez */
  const EMEK = { s: 0, b: 9, k: 0, e: 0 };
  function emekAdim(d, dt) {
    if (!/^(gez|uyari|saldiri|acik|zayif)$/.test(d.durum)) return; if (EMEK.e !== d.evre) { EMEK.s = EMEK.e && EMEK.s > 42 ? 14 : 0; EMEK.e = d.evre; }
    const g = window.GIRDI && GIRDI.yurume; EMEK.b = g && g.guc > .25 || OYUNCU.vurus ? 0 : EMEK.b + dt; if (EMEK.b < 2.5) EMEK.s += dt; if (!ZORLUK.yardim()) EMEK.s = 0; EMEK.k = kis((EMEK.s - 24) / 18, 0, 1);
  }
  const emekSil = () => { EMEK.s = EMEK.k = EMEK.e = 0; EMEK.b = 9; };
  /* ---------- kök: tek boru, her kare yola göre bükülür ---------- */
  function kokYap() {
    const S = window.SEKIL, r = t => .60 - .34 * t + .05 * sin(t * 31), dal = (t, y, u, q) => S.boru([[0, 0, t * KBOY], [y * .55, .12, t * KBOY + u * .5], [y, .05, t * KBOY + u]], q, q * .35, { seg: 6, kes: 7 });
    const g = S.ag([{ g: S.boru([[0, 0, 0], [0, 0, 3], [0, 0, 6], [0, 0, KBOY]], .5, .2, { seg: 40, kes: 11, r, uc: .05 }), renk: ['#6b4550', '#a87858', '#c99a70'], tur: 'kabuk' }, { g: dal(.32, 1.15, 1.0, .24), renk: '#a87858', tur: 'kabuk' }, { g: dal(.55, -1.05, .9, .2), renk: '#a87858', tur: 'kabuk' }, { g: dal(.76, .8, .8, .16), renk: '#c99a70', tur: 'kabuk' },
      ...[[.14, .1, .30], [.40, -.12, .26], [.63, .1, .22]].map(([t, x, b]) => ({ g: S.top(1, { seg: 9 }), renk: ['#3f7f48', '#7fb552'], tur: 'boya', konum: [x, r(t) * .82, t * KBOY], olcek: [b * 1.5, b * .6, b * 2.2] })), { g: S.top(.17, { seg: 9 }), renk: ['#7dd66a', '#d8f59a'], tur: 'yaprak', konum: [.12, .25, KBOY * .97], olcek: [.7, .35, 1.6] }], { kalin: 3.2 });
    const L = []; g.traverse(m => { if (!m.isMesh) return; m.frustumCulled = false; const a = m.geometry.attributes; if (L.some(q => q.p === a.position)) return; a.position.setUsage(THREE.DynamicDrawUsage); a.normal && a.normal.setUsage(THREE.DynamicDrawUsage); L.push({ p: a.position, n: a.normal, p0: a.position.array.slice(), n0: a.normal && a.normal.array.slice() }); });
    g.visible = false; return { g, L, hal: 0, t: 0, x: 0, z: 0, y: 0, boy: KBOY, yon: 0, sal: 0, kv: 0, bx: 0, bz: 0, h: 1, yo: 0, bg: 0 };
  }
  const Y2 = { y: 0, z: 0, x: 0 };
  /* yolun s (0..1) noktası; hal 1 yer altında kabarma · 2 fırlama · 3 yatma · 4 çekilme · 5 basamak */
  function yolN(k, s) {
    if (k.hal === 5) { const a = PI * s; Y2.x = 0; Y2.z = -cos(a) * 1.05; Y2.y = -.7 + (k.h + .35) * Math.pow(sin(a), .55) * k.bg; return Y2; }
    const z = s * k.boy; Y2.z = z; Y2.x = .38 * sin(s * 7.5 + k.yo) * s * (k.hal === 1 ? .4 : 1) + k.sal * .25 * sin(s * 9 - k.t * 26) * s;
    if (k.hal === 1) { const u = s - k.kab; Y2.y = -.82 + .72 * Math.exp(-u * u * 60) + .10 * sin(k.t * 22 + s * 20); return Y2; }
    const yat = .20 + .62 * Math.pow(sin(PI * min(1, s * 1.02)), 2) * (.6 + .4 * sin(s * 11 + k.yo)) + (s > .84 ? (s - .84) * (s - .84) * 34 : 0) + (s < .12 ? (.12 - s) * 4 : 0) + k.sal * .22 * abs(sin(s * 8 - k.t * 22));
    if (k.hal === 2) { const u = s - k.t / .26; Y2.y = yat + 1.7 * Math.exp(-u * u * 22) * (1 - k.t / .4); return Y2; }
    Y2.y = yat + .16 * Math.exp(-k.t * 5) * sin(k.t * 30) * s; if (k.hal === 4) Y2.y -= yum(k.t / .55) * 1.6; return Y2;
  }
  function kokCiz(k) {
    const G = k.hal === 2 ? min(1, k.t / .24) : 1, N = 46, X = kokCiz.X || (kokCiz.X = new Float32Array((N + 1) * 3)); for (let i = 0; i <= N; i++) { yolN(k, i / N * G); X[i * 3] = Y2.x; X[i * 3 + 1] = Y2.y; X[i * 3 + 2] = Y2.z; }
    for (let j = 0; j < k.L.length; j++) {
      const q = k.L[j], p = q.p.array, n = q.n && q.n.array, p0 = q.p0, n0 = q.n0;
      for (let i = 0; i < p.length; i += 3) {
        const f = kis(p0[i + 2] / KBOY, 0, .9999) * N, a = f | 0, t = f - a, b = a * 3, x = X[b] + (X[b + 3] - X[b]) * t, y = X[b + 1] + (X[b + 4] - X[b + 1]) * t, z = X[b + 2] + (X[b + 5] - X[b + 2]) * t; let ty = X[b + 4] - X[b + 1], tz = X[b + 5] - X[b + 2]; const l = hyp(ty, tz) || 1; ty /= l; tz /= l;
        const u = p0[i + 1]; p[i] = x + p0[i]; p[i + 1] = y + u * tz; p[i + 2] = z - u * ty; if (n) { n[i] = n0[i]; n[i + 1] = n0[i + 1] * tz + n0[i + 2] * ty; n[i + 2] = -n0[i + 1] * ty + n0[i + 2] * tz; }
      }
      q.p.needsUpdate = true; if (n) q.n.needsUpdate = true;
    }
    k.g.position.set(k.x, k.y, k.z); k.g.rotation.y = k.yon;
  }
  function kokHal(k, hal) { k.hal = hal; k.t = 0; k.g.visible = hal > 0; }
  /* yatan kökün Feza'ya en yakın noktası (dip dışında her yeri olur) */
  function kokYakin(k, o) { const s = sin(k.yon), c = cos(k.yon), t = kis(((OYUNCU.x - k.x) * s + (OYUNCU.z - k.z) * c) / k.boy, .34, .95); o.x = k.x + s * t * k.boy; o.z = k.z + c * t * k.boy; return o; }

  /* ---------- palamut ---------- */
  function palamutYap() { const S = window.SEKIL; const g = S.ag([{ g: S.top(.44, { y: 1.18 }), renk: ['#c98238', '#f2bd62'], tur: 'parlak', konum: [0, .42, 0] }, { g: S.tombul([[.50, .62], [.53, .76], [.40, .98], [.16, 1.08], [0, 1.1]], 18), renk: ['#7c5138', '#a8734a'], tur: 'kabuk' }, { g: S.boru([[0, 1.02, 0], [.05, 1.2, 0], [.16, 1.32, 0]], .08, .06, { seg: 4 }), renk: '#7c5138', tur: 'kabuk' }], { kalin: 3 }); g.visible = false; return g; }
  function palamutBirak(d, q) { q.hal = 0; q.g.visible = false; q.v.dokunulmaz = true; if (q.isr) { q.isr.bitir(); q.isr = null; } if (window.EFEKT && EFEKT.golge) EFEKT.golge('mp' + q.i, q.x, q.z, 0); }
  function palamutAt(d, q, x, z, sure) { const a = d.alan, ux = x - a.x, uz = z - a.z, u = hyp(ux, uz), m = a.r - 1.2; if (u > m) { x = a.x + ux / u * m; z = a.z + uz / u * m; } z = max(z, d.z + 5); q.hal = 1; q.t = 0; q.sn = sure; q.x = x; q.z = z; q.g.visible = true; q.omur = 0; q.isr = window.ISARET && ISARET.goster({ tur: 'daire', x, z, r: 1.05, anlam: 'kac', sure, dolar: true }); }
  function palamutVur(d, q, o) {
    if (q.hal !== 2 || o.yoldas) return false; const v = d.veri; q.hal = 3; q.t = 0; q.x0 = q.x; q.z0 = q.z; q.v.dokunulmaz = true; v.palVur++; ses('vurAhsap', { guc: 1, hiz: 1.3 }); ses('savur', { guc: .6, hiz: 1.5 }); yer(q.x, d.y + .6, q.z); E('kivilcim', { n: 9, boy: .7, renk: '#ffd23a' }); return true;
  }
  function palamutAdim(d, dt) {
    const v = d.veri; for (let i = 0; i < v.pal.length; i++) {
      const q = v.pal[i], g = q.g; if (!q.hal) continue; q.t += dt; let gl = .5;
      if (q.hal === 1) { const k = min(1, q.t / q.sn), h = 10.5 * (1 - k * k); g.position.set(q.x, d.y + h, q.z); g.rotation.set(q.t * 5, q.i, q.t * 3); g.scale.setScalar(1.15); gl = .25 + .3 * k; if (k >= 1) { q.hal = 2; q.t = 0; q.don = MV.rnd() * 6; q.hx = (MV.rnd() - .5) * 1.4; if (q.isr) { q.isr.bitir(); q.isr = null; } d.vurKutu({ bicim: { tur: 'daire', x: q.x, z: q.z, r: 1.0 }, itme: 1 }); q.v.dokunulmaz = false; yer(q.x, d.y + .15, q.z); E('toz', { n: 7, boy: .5 }); E('yaprak', { n: 4 }); ses('vurAhsap', { guc: .7, hiz: .8, ara: .04 }); } }
      else if (q.hal === 2) { const zp = q.t < .7 ? abs(sin(q.t / .35 * PI)) * .7 * (1 - q.t / .7) : 0; q.x += q.hx * dt * Math.exp(-q.t * 1.2); HD.x = q.x; HD.z = q.z; d.icerde(HD, .8); q.x = HD.x; q.don += dt * q.hx * Math.exp(-q.t * 1.2) * 2; const pr = 1.12 + .08 * sin(q.t * 7 + q.i); g.position.set(q.x, d.y + .05 + zp, q.z); g.rotation.set(1.1 + .16 * sin(q.t * 5 + q.i), q.don, .2 * sin(q.t * 4)); g.scale.setScalar(pr * min(1, (q.sure2 - q.t) * 3)); q.v.x = q.x; q.v.z = q.z; q.v.y = d.y; if (q.t > .5 && (q.pirT = (q.pirT || 0) - dt) < 0) { q.pirT = .4; yer(q.x + (MV.rnd() - .5) * .7, d.y + 1, q.z); E('kivilcim', { n: 1, boy: .3, renk: '#ffe27a' }); } if (q.t >= q.sure2) palamutBirak(d, q); }
      else if (q.hal === 3) { const k = min(1, q.t / .62); d.h.nokta('burun', w1); g.position.set(kar(q.x0, w1.x, k), kar(d.y + .5, w1.y, k) + 4 * 1.6 * k * (1 - k), kar(q.z0, w1.z + .2, k)); g.rotation.set(q.t * 17, 0, q.t * 11); yer(g.position.x, g.position.y, g.position.z); if (Math.floor(q.t * 30) !== q.iz) { q.iz = Math.floor(q.t * 30); E('kivilcim', { n: 1, boy: .35, renk: '#ffd23a' }); } if (k >= 1) { if (v.burun || !hapsir(d, q)) { palamutBirak(d, q); yer(w1.x, w1.y, w1.z); E('patla', { boy: .8, renk: '#ffd98a', n: 8 }); ses('sek', { guc: .7, hiz: .8 }); d.h.silkele(.6); } } gl = .3; }
      else if (q.hal === 4) { d.h.nokta('burun', w1); const tt = q.t < 1.0 ? sin(q.t * 22) * .05 : 0; g.position.set(w1.x + tt, w1.y - .25, w1.z + .22); g.rotation.set(1.3, 0, tt * 3); g.scale.setScalar(.72); if (q.t > v.hapT) { q.hal = 5; q.t = 0; q.x0 = w1.x; q.z0 = w1.z; q.y0 = w1.y; hapsirik(d); } }
      else if (q.hal === 5) { const k = q.t / .9; g.position.set(q.x0 + 5 * k, q.y0 + 5 * k - 9 * k * k, q.z0 + 11 * k); g.rotation.set(q.t * 20, q.t * 9, 0); if (k >= 1) palamutBirak(d, q); }
      if (q.hal && q.hal < 4 && window.EFEKT && EFEKT.golge) EFEKT.golge('mp' + q.i, g.position.x, g.position.z, gl);
    }
  }
  /* palamut burnuna kondu: şaşı bakar, içine çeker, HAPŞU */
  function hapsir(d, q) { const v = d.veri; if (!/^(gez|acik)$/.test(d.durum) || v.ustte || d.s && d.s.ad !== 'palamut') return false; v.burun = q; v.hapT = 1.14; q.hal = 4; q.t = 0; v.poz(d, 'hapsir', 2.2); ses('sek', { guc: .8, hiz: 1.4 }); d.h.nokta('burun', w1); d.h.bak(w1.x, w1.y, w1.z + 1.5); if (d.durum === 'acik') d.acikSn = max(d.acikSn, d.t + 2.5); else d.bekle(2.5); return true; }
  function hapsirik(d) {
    const v = d.veri; v.burun = null; v.hapSay++; v.bakF = 0; ses('puf', { guc: 1, hiz: .7 }); ses('ruzgar', { guc: .9, hiz: 1.3 }); d.h.silkele(1.6); d.h.nokta('agiz', w1); for (let i = 0; i < 4; i++) { yer(w1.x + (i - 1.5) * .8, w1.y - i * .3, w1.z + 1 + i * .7); E('yaprak', { n: 9, boy: 1 }); E('puf', { boy: .7, renk: '#f2e8ff' }); }
    KAMERA.it && KAMERA.it(5, .18); const u = d.hedef.uzaklik; if (u < 8 && OYUNCU.durum === 'serbest') OYUNCU.geri(d.hedef.yon, 7); gevset(d, v.hpMax * .12);
  }

  /* ---------- düğüm ---------- */
  function gevset(d, g) { const v = d.veri, i = DUG[d.evre - 1]; if (v.hp <= 0) return; v.hp = max(d.durum === 'zayif' ? 0 : 1, v.hp - g); d.h.dugumVur(i); d.h.dugum(i, .64 + .36 * v.hp / v.hpMax); d.h.nokta('dugum' + i, w1); yer(w1.x, w1.y, w1.z); E('sis', { boy: .9, n: 3 }); canYaz(d); }
  function canYaz(d) { const v = d.veri; d.can = max(d.evre >= 3 && v.hp <= 0 ? 0 : .5, d.canMax * (1 - (d.evre - 1 + 1 - v.hp / v.hpMax) / 3)); }
  function dugumVur(d, o) {
    const v = d.veri, i = DUG[d.evre - 1]; if (d.durum !== 'zayif' || !v.acikD) return false; if (o.yoldas) { d.h.dugumVur(i); return true; } const T = window.ESYA && ESYA.toplam && ESYA.toplam(), g = kis(o.guc / (T && T.guc || 10), .5, 2.4) * (1 + (d.evre === 3 ? 3 : 1.6) * EMEK.k); v.hp -= g; v.vurdu++; d.h.dugumVur(i); canYaz(d);
    ses('sek', { guc: .5, hiz: 1 + .5 * (1 - v.hp / v.hpMax), ara: .03 }); const y = d.h.Y3 && d.h.Y3[d.evre === 1 ? 'elL' : d.evre === 2 ? 'elR' : 'bas']; if (y) { y.v.y -= d.evre === 3 ? 1.1 : 2.6; y.v.x += (v.vurdu % 2 ? 1 : -1) * (d.evre === 3 ? 2.2 : 1); }
    d.h.nokta('dugum' + i, w1); yer(w1.x, w1.y, w1.z); E('sis', { boy: .8, n: 2 }); if (v.vurdu % 3 === 0) ses('gulme', { guc: .35, hiz: .7, ara: .5 });
    if (v.hp <= 1) coz(d); else d.h.dugum(i, .64 + .36 * v.hp / v.hpMax); return true;
  }
  /* düğüm açıldı: ip çözülür, ışık kaçar, yüzüne ve Feza'nın fenerine uçar */
  function coz(d) {
    const v = d.veri, i = DUG[d.evre - 1]; v.hp = 0; canYaz(d); v.acikD = false; d.h.dugum(i, 0); d.h.nokta('dugum' + i, w1); yer(w1.x, w1.y, w1.z); E('sisCoz', { boy: 1.9 }); E('altin', { boy: 1.6, n: 26 }); E('halka', { boy: 2.8, renk: '#ffe58a', sure: .5 }); if (window.EFEKT && EFEKT.topla) { d.h.nokta('yuz', w2); HD.x = w2.x; HD.y = w2.y; HD.z = w2.z; EFEKT.topla(P, { x: w2.x, y: w2.y, z: w2.z }, { n: 16, renk: '#ffd65a', sure: .9 }); }
    ses('dugum', { guc: 1 }); ses('seviye', { guc: .8, hiz: .9 }); d.h.sis([.66, .33, 0][d.evre - 1]); v.sis = [.66, .33, 0][d.evre - 1]; d.boy = BOY; d.evreBitir();
  }

  /* ---------- Feza'nın sıçrayışları: dalın, basamağın, başın üstünde durur ---------- */
  function hop(d, i, sn, yay) { const v = d.veri; yerN(d, i, w1); v.hop = { i, t: 0, sn: sn || .55, y0: OYUNCU.y, yay: yay || 1.3 }; v.ustte = 0; OYUNCU.tasi({ x: w1.x, z: w1.z, yay: 0, sn: v.hop.sn, anim: 'yuvarlan', bitince() { const H = v.hop; v.hop = null; if (H && H.i > 0) { v.ustte = H.i; v.ustT = 0; yerN(d, H.i, w1); yer(w1.x, w1.y, w1.z); E('toz', { n: 6, boy: .5 }); if (H.i === 4 || H.i === 9) { d.zayifSn = d.t + (H.i === 4 ? 6.5 : 5.2) + 2.5 * EMEK.k; E('altin', { boy: .9, n: 10 }); } else { const k = v.kok[H.i - 1]; if (k) k.kv = -1; } ses('vurAhsap', { guc: .7, hiz: 1 + .12 * H.i }); } } }); ses('zipla', { guc: .9, hiz: 1 + .08 * i }); }
  /* i: 1-3 basamak, 4 başının üstü, 9 sağ dalın üstü, 0 yere iniş */
  function yerN(d, i, o) {
    const v = d.veri; if (i === 0) { o.set(d.x + (v.inX || 0), d.y, d.z + 9); return o; } if (i < 4) { const b = BAS[i - 1]; return o.set(d.x + b[0] * OLC, d.y + b[1] * OLC + (v.kok[i - 1].bas || 0), d.z + b[2] * OLC); }
    if (i === 9) { d.h.nokta('dugum1', o); d.h.nokta('elR', w2); o.lerp(w2, .55); o.x += .15; o.y = max(o.y + .25, d.y + .7); o.z += .25; return o; } d.h.nokta('dugum4', o); o.x -= .95; o.y -= .55; o.z += .35; return o;
  }
  function indir(d, x) { const v = d.veri; if (!v.ustte && !v.hop) return; v.inX = x === undefined ? 1 : x; v.hop = null; v.ustte = 0; hop(d, 0, .75, 2.2); }
  function ustAdim(d, dt) {
    const v = d.veri, O = OYUNCU, z = d.durum === 'zayif'; if (v.hop && O.durum !== 'tasin') v.hop = null;
    if (v.hop) { const H = v.hop; H.t += dt; const k = min(1, H.t / H.sn); yerN(d, H.i, w2); O.y = kar(H.y0, H.i ? w2.y : d.y, k) + 4 * H.yay * k * (1 - k); if (O.k) O.k.grup.position.y = O.y; }
    else if (v.ustte) {
      if (/dusuk|tasin/.test(O.durum)) { v.ustte = 0; return; } v.ustT += dt; yerN(d, v.ustte, w2); O.x = w2.x; O.z = w2.z; O.y = w2.y; O.vx = O.vz = 0; if (v.ustte >= 4 && O.durum === 'serbest') { d.h.nokta('dugum' + DUG[d.evre - 1], w1); O.yon += sar(Math.atan2(w1.x - O.x, w1.z - O.z) - O.yon) * min(1, dt * 10); } if (O.k) { O.k.grup.position.set(O.x, O.y, O.z); O.k.grup.rotation.y = O.yon; }
      if (!z) return indir(d, 1.5); if (v.ustte < 4) { const g = GIRDI.yurume, T = GIRDI.tus && GIRDI.tus.kilic; if (v.ustT > .16 && (g && g.guc > .3 || T && T.basili) || v.ustT > 1.3) hop(d, v.ustte + 1, .5, 1.1); }
    } else if (z && v.gidT <= 0 && /serbest|vurus/.test(O.durum)) { const i = d.evre === 2 ? 9 : d.evre === 3 && v.basamak ? 1 : 0; if (i) { yerN(d, i, w1); if (hyp(O.x - w1.x, O.z - w1.z) < (i === 9 ? 1.9 : 1.75) + 3.2 * EMEK.k || EMEK.k >= .8 && d.t > GID + 2 && O.hiz > 1) hop(d, i); } }
  }

  /* ---------- zayıf an: gıdıklandı ---------- */
  function gidikla(d) {
    const v = d.veri; v.gid = 0; v.acSay++; v.acE++; if (v.acSay === 1 && d.evre === 1) v.di = 0; d.basardi(); d.zayif(GID + (d.evre === 3 ? 9.5 : 5.8) + 2.5 * EMEK.k, { kat: 1 }); if (d._halka) { d._halka.bitir(); d._halka = null; } v.gidT = GID; v.acikD = false; v.poz(d, 'gidik'); ses('gulme', { guc: 1, hiz: .62 }); ses('s_mese', { guc: .8, hiz: 1.2 }); d.h.silkele(1.2); d.h.nokta('yuz', w1); yer(w1.x, w1.y + 1, w1.z); E('kalp', { n: 3 }); v.kok.forEach(k => { if (k.hal === 3) kokHal(k, 4); }); v.isi = 0;
    if (v.acSay <= 2) d.soyle('mese_zayif', { oncelik: 2 });
  }
  function dalIndir(d) {
    const v = d.veri; v.acikD = true; v.vurE = v.vurdu; v.poz(d, POZU[d.evre - 1]); ses('savur', { guc: .7, hiz: .5 }); if (d.evre === 3) { v.basamak = 1; BAS.forEach((b, i) => { const k = v.kok[i]; kokHal(k, 5); k.x = d.x + b[0] * OLC; k.z = d.z + b[2] * OLC; k.y = d.y; k.yon = PI / 2 + [.25, -.35, .15][i]; k.h = b[1] * OLC; k.bg = 0; k.gec = i * .16; yer(k.x, d.y + .1, k.z); E('toz', { n: 9, boy: .7 }); }); ses('gumm', { guc: .8 }); d.sarsinti(4); }
    if (d.yardimDuzey >= 2 && window.YOLDAS && YOLDAS.simdi && YOLDAS.emir) v.isi = .7;
  }
  function zayifAdim(d, dt) {
    const v = d.veri, i = DUG[d.evre - 1]; if (v.gidT > 0) { v.gidT -= dt; if (v.gidT <= 0) dalIndir(d); return; }
    if (d.t > d.zayifSn - .12 && (v.ustte || v.hop)) indir(d, 1.2);
    /* Pırıl düğümü ısıtır: yarısı gevşer (Feza bu evrede en az bir kez vurduysa) */
    if (v.isi > 0 && (v.isi -= dt) <= 0 && v.vurdu > 0 && YOLDAS.simdi) { d.h.nokta('dugum' + i, w1); const y = YOLDAS.simdi; if (window.EFEKT && EFEKT.topla) EFEKT.topla({ x: y.x, y: y.y + 1, z: y.z }, { x: w1.x, y: w1.y, z: w1.z }, { n: 14, renk: '#ffb65a', sure: .5 }); v.hp = max(1.5, v.hp * .55); d.h.dugum(i, .64 + .36 * v.hp / v.hpMax); canYaz(d); ses('kivilcim', { guc: .8 }); }
  }

  /* ---------- saldırılar ---------- */
  function sirada(ad) { return d => { const v = d.veri, L = DIZI[d.evre - 1], a = v.acSay || d.evre > 1 ? L : L0; return a[v.di % a.length] === ad; }; }
  const L0 = ['kok'], DIZI = [['palamut', 'kok', 'kok'], ['supurme', 'kok', 'palamut', 'kok'], ['supurme', 'palamut', 'kok', 'supurme', 'kok']];
  /* kök uzanırken dallardan birkaç palamut da düşer: kaçılacak yer daralır (ilk evrede normalde yok) */
  function eslik(d) {
    const v = d.veri, z = ZORLUK.zorMu, n = v.acSay || z ? [z ? 1 : 0, z ? 3 : 1, z ? 4 : 2][d.evre - 1] : 0, f = d.rnd() * 6; let k = 0;
    for (let i = 0; i < v.pal.length && k < n; i++) { const q = v.pal[i]; if (q.hal) continue; const a = f + k / n * 2 * PI, u = 1.9 + d.rnd() * 1.2; q.sure2 = 4.2; palamutAt(d, q, OYUNCU.x + sin(a) * u, OYUNCU.z + cos(a) * u, d.uyariSn + .12 + k * .12); k++; } if (k) d.h.silkele(.9);
  }
  /* silkelenen dallardan kozalakçıklar atlar: Feza yalnız ağaca bakamaz. Gıdıklanma ve düğüm sırasında uslu dururlar */
  function kozalakDok(d, n) {
    if (!window.DUSMAN || !DUSMAN.tanimi('kozalak')) return; const v = d.veri, a = d.alan; let var_ = 0; for (const e of DUSMAN.canli) if (e.tur === 'kozalak') var_++; n = min(n, 4 - var_); if (n < 1) return; d.h.silkele(1.3); d.h.nokta('tac', w1); yer(w1.x, w1.y - 1, w1.z + 1); E('yaprak', { n: 12, boy: 1.2 });
    for (let i = 0; i < n; i++) { const s = (i + v.yan) % 2 ? 1 : -1, e = DUSMAN.cagir('kozalak', a.x + s * (4.2 + d.rnd()), a.z + .5 + d.rnd() * 2.5 - (i > 1 ? 2 : 0), { uyanik: true }); if (e) e.kosT = 1.6 + i * .8; } v.yan++;
  }
  const uslu = () => { const L = DUSMAN.canli; for (let i = 0; i < L.length; i++) L[i].kosT = max(L[i].kosT, .6); };
  const uzat = d => { d.uyariSn += (d.yardimDuzey >= 1 ? .2 : 0) + .5 * EMEK.k; d.veri.di++; };
  function kokKur(d, k, ayak, sap) { d.h.nokta('ayak' + ayak, w1); k.x = w1.x; k.z = min(w1.z + .7, d.z + 3.6); k.y = d.y; k.sap = sap; k.boy = kis(hyp(OYUNCU.x - k.x, OYUNCU.z - k.z) + 1.4, KBOY, 14.5);  k.yo = d.rnd() * 6; k.sal = 0; k.kab = 0; kokHal(k, 1); }
  const KOK = {
    ad: 'kok', menzil: [0, 99], don: 0, uyari: 1.2, kilit: .55, sure: .42, acik: 3, ara: .5, bekle: 0, ses: 's_mese', kosul: sirada('kok'),
    basla(d) {
      const v = d.veri, n = v.nK = d.evre === 1 ? 1 : 2; uzat(d); if (d.evre === 1 && !v.acSay) d.uyariSn += .35; v.poz(d, 'saldiri1_hazir'); const sag = OYUNCU.x < d.x ? 'R' : 'L';
      for (let i = 0; i < n; i++) { const k = v.kok[i]; kokKur(d, k, i ? (sag === 'R' ? 'L' : 'R') : sag, 0); k.yon = Math.atan2(OYUNCU.x - k.x, OYUNCU.z - k.z); k.isr = window.ISARET && ISARET.goster({ tur: 'cizgi', x: k.x, z: k.z, yon: k.yon, boy: k.boy, en: KEN, anlam: 'kac', sure: d.uyariSn, dolar: true }); }
      eslik(d); if (!v.dersV) { v.dersV = 1; const k = v.kok[0]; HD.x = OYUNCU.x + (OYUNCU.x > d.x ? -2.4 : 2.4); HD.z = OYUNCU.z; d.ders('mese_ders', { el: { x: HD.x, z: HD.z }, tur: 'yuru', sn: 4, ok: () => k.hal === 3 && !v.kokDeg }); }
    },
    uyar(d, p, dt) { const v = d.veri; for (let i = 0; i < v.nK; i++) { const k = v.kok[i], h = Math.atan2(OYUNCU.x - k.x, OYUNCU.z - k.z); if (!d.kilitli) k.yon = kis(sar(k.yon + kis(sar(h - k.yon), -3 * dt, 3 * dt)), -1.05, 1.05); if (!d.kilitli) k.boy = kis(hyp(OYUNCU.x - k.x, OYUNCU.z - k.z) + 1.4, KBOY, 14.5); if (k.isr) { k.isr.boy = k.boy; k.isr.x = k.x; k.isr.z = k.z; k.isr.yon = k.yon; } k.kab = p * 1.02; const s = p * k.boy; if (Math.floor(p * 9) !== k.toz) { k.toz = Math.floor(p * 9); yer(k.x + sin(k.yon) * s, d.y + .1, k.z + cos(k.yon) * s); E('toz', { n: 5, boy: .5 }); ses('adim', { guc: .6, hiz: .5, ara: .05 }); } } },
    yap(d, p) {
      const v = d.veri; if (d.ilk) { v.kokDeg = 0; v.gidK = 0; v.poz(d, 'saldiri1_vur'); d.sarsinti(5); ses('savur', { guc: 1, hiz: .55 }); ses('vurAhsap', { guc: .9, hiz: .6 }); for (let i = 0; i < v.nK; i++) { const k = v.kok[i]; if (k.isr) { k.isr.bitir(); k.isr = null; } kokHal(k, 2); for (let j = 1; j < 5; j++) { yer(k.x + sin(k.yon) * j * 2, d.y + .2, k.z + cos(k.yon) * j * 2); E('toz', { n: 5, boy: .6 }); if (j % 2) E('yaprak', { n: 4 }); } } }
      if (p > .25 && !v.kokDeg) for (let i = 0; i < v.nK; i++) { const k = v.kok[i]; if (d.vurKutu({ bicim: { tur: 'cizgi', x: k.x, z: k.z, yon: k.yon, boy: k.boy, en: KEN }, itme: 1.6 }) > 0) v.kokDeg = 1; }
      if (p >= 1) { for (let i = 0; i < v.nK; i++) kokHal(v.kok[i], 3); d.s.acik = d.evre === 1 && !v.acSay ? 3.8 : d.evre === 1 ? 3.2 : 2.8; v.poz(d, 'dinle'); v.kokYat = 1; }
    },
    acikta() { }, bitir(d) { const v = d.veri; v.kokYat = 0; v.kok.forEach(k => { if (k.isr) { k.isr.bitir(); k.isr = null; } if (k.hal === 1) kokHal(k, 0); else if (k.hal === 2 || k.hal === 3) kokHal(k, 4); }); }
  };
  function kokVur(d, k, o) {
    const v = d.veri; if (k.hal !== 3 || d.durum !== 'acik') return false; k.sal = 1; if (o.yoldas) return true; v.gid++; v.gidK = 1; ses('gulme', { guc: .7, hiz: .75 + .15 * v.gid, ara: .1 }); d.h.silkele(.7); d.h.nokta('yuz', w1); yer(w1.x, w1.y, w1.z); E('yaprak', { n: 5 }); if (v.gid >= (EMEK.k > .5 ? 1 : 2)) gidikla(d); else { v.poz(d, 'gidik'); d.acikSn = max(d.acikSn, d.t + 1.8); } return true;
  }
  /* dal süpürme: önündeki yarım alan; hilal boyunca soldan sağa yaprak dalgası */
  const SR = 9.1, SA = 1.12;
  const SUPUR = {
    ad: 'supurme', menzil: [0, 99], don: 0, uyari: 1.45, kilit: .9, sure: .72, acik: 1.1, ara: .4, bekle: 0, ses: 's_mese', kosul: sirada('supurme'), isaret: d => ({ tur: 'yay', x: d.x, z: d.z, yon: 0, r: SR, aci: SA * 2, sabit: true }),
    basla(d) { uzat(d); d.veri.poz(d, 'saldiri2_hazir'); d.veri.supD = 0; HD.x = 7.4; HD.y = 5.2; HD.z = 1.2; d.h.hedef('elL', HD); }, uyar(d, p) { if (Math.floor(p * 6) !== d.veri.dal) { d.veri.dal = Math.floor(p * 6); d.h.silkele(.25); } if (d._isr) { d._isr.x = d.x; d._isr.z = d.z; d._isr.yon = 0; } },
    yap(d, p) {
      const v = d.veri; if (d.ilk) { v.poz(d, 'saldiri2_vur', .72); ses('ruzgar', { guc: 1, hiz: 1.1 }); ses('savur', { guc: 1, hiz: .5 }); d.sarsinti(4); v.dal = -1; } const a = kar(SA, -SA, yum(p * 1.05)), hr = 7.0; HD.x = sin(a) * hr; HD.y = 1.0; HD.z = cos(a) * hr; d.h.hedef('elL', HD);
      const n = Math.floor(p * 13); if (n !== v.dal) { v.dal = n; for (let j = 0; j < 3; j++) { const u = SR * (.55 + .2 * j); yer(d.x + sin(a) * u, d.y + .5 + .3 * j, d.z + cos(a) * u); E('yaprak', { n: 4, boy: .9 }); if (j) E('toz', { n: 2, boy: .6 }); } }
      if (!v.supD && d.hedef.uzaklik < SR && abs(sar(d.hedef.yon - a)) < .22) { v.supD = 1; d.vurKutu({ bicim: { tur: 'daire', x: OYUNCU.x, z: OYUNCU.z, r: .6 }, itme: 3 }); if (OYUNCU.durum === 'saskin') OYUNCU.geri(-.5 * a, 13); } if (p >= 1) d.h.hedef('elL', null);
    },
    acikta(d) { if (d.t < .05) d.veri.poz(d, 'dinle'); }, bitir(d) { d.h.hedef('elL', null); }
  };
  const PALAMUT = {
    ad: 'palamut', menzil: [0, 99], don: 0, uyari: 1.2, kilit: 1, sure: .12, acik: 4, ara: .4, bekle: 0, ses: 's_mese', kosul: sirada('palamut'),
    basla(d) { const v = d.veri, n = [3, 4, 5][d.evre - 1]; uzat(d); v.poz(d, 'saldiri3_hazir'); d.h.silkele(1.4); ses('ruzgar', { guc: .5, hiz: 1.6 }); const f = d.rnd() * 6; for (let i = 0; i < n; i++) { const q = v.pal[i]; if (q.hal) palamutBirak(d, q); const a = f + i / (n - 1) * 2 * PI, u = i ? 2.7 + d.rnd() * 1.0 : 0; q.sure2 = 5.2; palamutAt(d, q, OYUNCU.x + sin(a) * u, OYUNCU.z + cos(a) * u, d.uyariSn + i * .09); } },
    uyar(d, p) { if (Math.floor(p * 5) !== d.veri.dal) { d.veri.dal = Math.floor(p * 5); d.h.silkele(.5); } }, yap(d) { if (d.ilk) d.veri.poz(d, 'dinle'); }, acikta(d) { const v = d.veri; if (!v.burun && d.t > .8 && !v.pal.some(q => q.hal > 0 && q.hal < 5)) d.acikSn = min(d.acikSn, d.t + (d.h.pozAd === 'hapsir' ? .7 : .05)); }
  };

  /* ---------- işaretler: ne yapılacağı tek altın halkayla görünür ---------- */
  function isaretAdim(d, dt) {
    const v = d.veri; let x = 0, z = 0, r = 0, h = 0; if (d.durum === 'acik' && v.kokYat && v.kok[0].hal === 3) { let en = 1e9, kk = null; for (let i = 0; i < v.nK; i++) { const k = v.kok[i], s = .74 * k.boy, X = k.x + sin(k.yon) * s, Z = k.z + cos(k.yon) * s, u = hyp(X - OYUNCU.x, Z - OYUNCU.z); if (u < en) { en = u; kk = k; x = X; z = Z; } } if (kk) { r = 1.15; h = 1; } }
    else if (d.durum === 'zayif' && v.gidT <= 0 && v.acikD && !v.ustte && !v.hop) { if (d.evre === 1) { d.h.nokta('dugum0', w1); x = w1.x; z = w1.z + .7; r = 1.5 + EMEK.k; } else { yerN(d, d.evre === 2 ? 9 : 1, w1); x = w1.x; z = w1.z; r = 1.5 + 3.2 * EMEK.k; } h = 2; }
    if (h && !v.isr && window.ISARET) v.isr = ISARET.goster({ tur: 'halka', x, z, r, en: .3, anlam: 'deger' }); else if (!h && v.isr) { v.isr.bitir(); v.isr = null; } if (v.isr) { v.isr.x = x; v.isr.z = z; v.isr.r = r; }
    /* havadaki altın halka: sıradaki basamak ve tepedeki düğüm */
    const H = v.halka; let g = 0; if (d.durum === 'zayif' && v.gidT <= 0 && v.acikD) { if (d.evre === 3 && v.ustte !== 4 && !(v.hop && v.hop.i === 4)) { const i = v.hop ? min(4, v.hop.i + 1) : v.ustte ? v.ustte + 1 : 1; if (i < 4) { yerN(d, i, w1); w1.y += .12; g = 1; H.rotation.x = -PI / 2; H.scale.setScalar(.95 + .1 * sin(ZAMAN.t * 7)); } } if (!g) { d.h.nokta('dugum' + DUG[d.evre - 1], w1); w1.z += .3; g = 1; H.rotation.x = -55 * PI / 180; H.scale.setScalar(1.25 + .12 * sin(ZAMAN.t * 7)); } H.position.copy(w1); }
    v.hG = MV.kar(v.hG || 0, g, min(1, dt * 9)); H.visible = v.hG > .03; H.material.opacity = v.hG * .95; H.rotation.z += dt * 1.2;
    if (window.EFEKT && EFEKT.sisSar && v.hp > 0 && !/bekle|bitti|bitiris/.test(d.durum)) { d.h.nokta('dugum' + DUG[d.evre - 1], w1); yer(w1.x, w1.y, w1.z); EFEKT.sisSar('mese', P, 1.0, .55 * v.hp / v.hpMax); }
  }

  /* ---------- kamera: yüz üst üçte birde, Feza altta ---------- */
  function kamera(d, dt) {
    const v = d.veri; if ((v.kamT = (v.kamT || 0) - dt) > 0) return; v.kamT = .12; if (!KAMERA.cerceve || /bitti|bekle|dostluk/.test(d.durum)) return; const O = OYUNCU, yh = v.ustte === 4 || v.hop && v.hop.i > 2 ? 12.2 : d.durum === 'gelis' ? 11.6 : v.burun ? 11.2 : 10.5, us = yh * CO - (d.z + 2) * SI, al = d.durum === 'gelis' && d.t < d.gelisSn - .7 ? us - 10 : (O.y - d.y) * CO - O.z * SI - .2, dik = innerWidth < innerHeight, ust = dik ? .25 : innerHeight < 500 ? .33 : .37, boy = kis((us - al) / (ust + .36), dik ? 17 : 14, dik ? 23 : 21.4); let q = us - boy * ust; if (q - al > boy * .42) q = al + boy * .42;
    let dx = d.x + (O.x - d.x) * (dik ? .72 : .5) + (innerHeight < 500 ? 4 : 0); if (dik && d.durum === 'zayif' && v.acikD) { d.h.nokta('dugum' + DUG[d.evre - 1], w1); dx = d.evre === 3 ? d.x - 1.3 + (O.x - d.x) * .15 : (O.x + w1.x) / 2; }   /* dik ekranda basamaklar da görünsün */
    KAMERA.cerceve({ x: dx, z: (.55 * CO - q) / SI, y: d.y, boy, sure: .85 }); v.kamA = 1;
  }

  /* ---------- tanım ---------- */
  function temiz(d) { const v = d.veri; v.pal.forEach(q => palamutBirak(d, q)); v.kok.forEach(k => { if (k.isr) { k.isr.bitir(); k.isr = null; } if (k.hal === 5) k.dus = 1; else if (k.hal === 1) kokHal(k, 0); else if (k.hal && k.hal < 4) kokHal(k, 4); }); v.basamak = 0; v.kokYat = 0; v.burun = null; d.h.hedef('elL', null); if (v.isr) { v.isr.bitir(); v.isr = null; } }
  const evre = n => ({
    bit: [.667, .334, 0][n - 1], sayili: true, saldirilar: [KOK, SUPUR, PALAMUT], basla(d) { const v = d.veri; v.hpMax = v.hp = (KAYIP.bayrak.bitir ? 2 : [28, 38, 48][n - 1]) * (ZORLUK.can ? ZORLUK.can() : 1); v.dokT = n > 1 ? 1.2 : 1e9; v.yan = n; v.di = 0; v.gid = 0; v.acE = 0; v.vurdu = 0; v.isi = 0; v.yarT = 6; v.acikD = false; v.gidT = 0; for (let i = 0; i < 3; i++) d.h.dugum(DUG[i], i < n - 1 ? 0 : 1); v.sis = [1, .66, .33][n - 1]; d.h.sis(v.sis); v.poz(d, 'dur'); canYaz(d); if (n === 1) d.araT = .5; },
    guncelle(d, dt) {
      const v = d.veri; if (d.durum === 'zayif') { zayifAdim(d, dt); uslu(); } else { if ((v.dokT -= dt) <= 0 && d.durum === 'gez') { const z = ZORLUK.zorMu; v.dokT = z ? 15 : 24; kozalakDok(d, (n > 2 ? 2 : 1) + (z ? 1 : 0)); } if (v.acikD || v.basamak) { v.acikD = false; v.gidT = 0; if (v.basamak) { v.basamak = 0; v.kok.forEach(k => { if (k.hal === 5) k.dus = 1; }); } v.poz(d, 'dur'); } }
      /* son çare: Pırıl gıdıklar, dal iner (Feza yine kendisi çözer) */
      if (d.durum !== 'zayif' && v.yarT > 0) v.yarT -= dt; if (EMEK.k >= .6) v.yarT = min(v.yarT, 5); if ((d.yardimDuzey >= 3 || EMEK.k >= .6) && d.durum === 'gez' && v.yarT <= 0) { v.yarT = 15; gidikla(d); const y = window.YOLDAS && YOLDAS.simdi; if (y) { yer(y.x, y.y + 1, y.z); E('altin', { boy: .8, n: 10 }); } }
    },
    gecis: { sure: 2.3, f(d, p) { const v = d.veri; if (!v.gc) { v.gc = 1; temiz(d); indir(d, n === 1 ? 0 : 1.6); v.poz(d, 'gidik'); d.h.silkele(1.6); } if (p > .28 && v.gc < 2) { v.gc = 2; v.poz(d, 'sevin'); ses('gulme', { guc: .8, hiz: .6 }); d.h.nokta('tac', w1); yer(w1.x, w1.y, w1.z); E('yaprak', { n: 16, boy: 1.4 }); if (d.h.isikla) d.h.isikla(.35); } if (p > .8 && v.gc < 3) { v.gc = 3; v.poz(d, 'dinle'); d.h.isikla(0); } if (p >= 1) v.gc = 0; } }
  });
  if (!window.DEV) return;
  DEV.tanim('mese', {
    ad: 'Koca Meşe', can: 420, r: 2.7, boy: 8.4, hiz: 1, renk: '#a87858', muzik: 'dev_orman', serbest: true, sozler: { gelis: 'mese_gel', ders: 'mese_ders', zayif: 'mese_zayif', evre2: 'mese_2', evre3: 'mese_3' },
    async kur(d) {
      const v = d.veri; let h = null; if (window.MESE) { h = await MESE.olustur({ dugum: DUG }); if (h && h.hazir && h.hazir.then) await h.hazir; } if (!h) { MV.eksik.push('MESE'); return; } d.h = h; h.grup.scale.setScalar(OLC); d.grup.add(h.grup);
      v.kok = [0, 1, 2].map(() => kokYap()); v.pal = [0, 1, 2, 3, 4].map(i => ({ i, g: palamutYap(), hal: 0, x: 0, z: 0, sure2: 5 })); v.kok.forEach(k => { d.sahneGrup.add(k.g); kokHal(k, 0); }); v.pal.forEach(q => d.sahneGrup.add(q.g));
      v.halka = new THREE.Mesh(new THREE.TorusGeometry(.95, .075, 8, 40), new THREE.MeshBasicMaterial({ color: '#ffd23a', transparent: true, opacity: 0, depthWrite: false })); v.halka.visible = false; v.halka.renderOrder = 7; d.sahneGrup.add(v.halka);
      const hedefV = (o) => Object.assign({ takim: 'dusman', devMi: true, cubuksuz: true, gecilir: true, sabit: true, agir: 1, can: 1e9, canMax: 1e9, dokunulmaz: true, durum: 'zayif' }, o);
      v.kok.forEach((k, i) => { k.v = hedefV({ tur: 'mese_kok', r: .75, boy: 1, renkVur: '#ffd98a', vurul: o => kokVur(d, k, o) }); }); v.dv = hedefV({ tur: 'mese_dugum', r: 1.0, boy: 1.6, renkVur: '#d9a8ff', vurul: o => dugumVur(d, o) }); v.pal.forEach(q => { q.v = hedefV({ tur: 'palamut', takim: 'nesne', devMi: false, r: .6, boy: 1, durum: '', renkVur: '#ffd98a', vurul: o => palamutVur(d, q, o) }); });
      v.poz = (d, ad, sn) => { if (d.h.pozAd !== ad || sn) d.h.poz(ad, sn); };
    },
    sahne(d) {
      const v = d.veri, a = d.alan; if (!d.h) return; d.x = d.evi.x = a.x; d.z = d.evi.z = a.z - GERI; d.y = v.yA = SAVAS.yerY(a.x, a.z); d.yon = 0; d.nisansiz = true; Object.assign(v, { hp: 1, hpMax: 1, di: 0, gid: 0, gidT: 0, acSay: 0, acE: 0, vurdu: 0, palVur: 0, hapSay: 0, acikD: false, basamak: 0, ustte: 0, hop: null, burun: null, kokYat: 0, dersV: 0, gc: 0, bt: 0, gl: 0, nK: 1, isi: 0, sis: 1, kamT: 0, hG: 0 });
      emekSil(); d.h.sifirla(); d.h.sis(1); d.h.fener(.15); d.h.poz('uyku'); v.kok.forEach(k => { kokHal(k, 0); SAVAS.ekle(k.v); k.v.dokunulmaz = true; }); SAVAS.ekle(v.dv); v.dv.dokunulmaz = true; v.pal.forEach(q => { palamutBirak(d, q); SAVAS.ekle(q.v); q.v.dokunulmaz = true; });
    },
    /* Pırıl "ağaca" yaslanır; ağaç esner, yaprak yağar, iki göz açılır, yeniden dalar */
    gelis: { sure: 4.2, f(d, p) {
      const v = d.veri, T = p * d.gelisSn; if (!d.h) return; if (v.gl < 1) { v.gl = 1; if (window.YOLDAS && YOLDAS.simdi && YOLDAS.emir && d.gelisSn > 2) YOLDAS.emir('git', { x: d.x + 2.6, z: d.z + 4.2, yon: 0, sure: 3.4 }); } if (d.gelisSn < 2) { if (v.gl < 5) { v.gl = 5; v.poz(d, 'uyanis', 1.2); d.h.fener(1); } return; }
      if (T > .9 && v.gl < 2) { v.gl = 2; v.poz(d, 'uyanis', 3.2); d.h.fener(1); ses('s_mese', { guc: 1 }); ses('homur', { guc: .5, hiz: .5 }); d.sarsinti(4); } if (T > 1.5 && v.gl < 3) { v.gl = 3; d.h.silkele(2); d.h.nokta('tac', w1); for (let i = -2; i < 3; i++) { yer(w1.x + i * 1.6, w1.y - 1, w1.z + 1.5); E('yaprak', { n: 9, boy: 1.2 }); } ses('ruzgar', { guc: .6 }); } if (T > 2.9 && v.gl < 4) { v.gl = 4; d.h.goz(1); ses('esya', { guc: .5 }); if (window.YOLDAS && YOLDAS.simdi && YOLDAS.emir) YOLDAS.emir('anim', { ad: 'sasir', sure: 1 }); } if (T > 3.7 && v.gl < 5) { v.gl = 5; d.h.goz(null); if (window.YOLDAS && YOLDAS.simdi && YOLDAS.emir) YOLDAS.emir('izle'); }
    } },
    evreler: [evre(1), evre(2), evre(3)], pay: d => d.durum === 'gelis' ? 1 : d.pay(),
    gez(d) { const v = d.veri; if (!d.h) return; if (!v.burun && d.h.pozAd !== 'dur' && d.h.pozAd !== 'uyanis' && d.t > .15) v.poz(d, 'dur'); },
    /* gövdeye vurmak: tınk + yaprak; düğüm çözülmeden ilerlemez */
    vuruldu(d, o) { if (!d.h) return true; o.guc = 0; d.ezik = max(d.ezik, .12); d.h.silkele(.4); return true; },
    canlan(d, dt) {
      const v = d.veri, h = d.h; if (!h) return; emekAdim(d, dt); d.boy = d.durum === 'zayif' ? 60 : BOY; d.y = v.yA; d.grup.position.y = d.y; if (!v.burun) { if (/bitiris|dostluk|bitti/.test(d.durum)) h.bak(OYUNCU.x, OYUNCU.y + 1, OYUNCU.z); else h.bak(OYUNCU.x, OYUNCU.y + 1, OYUNCU.z); } h.guncelle(dt, ZAMAN.t); if (d.durum === 'bekle' || d.durum === 'bitti') { v.halka.visible = false; return; }
      v.kok.forEach((k, i) => { if (k.hal) { k.t += dt; k.sal = max(0, k.sal - dt * 1.7); if (k.hal === 4 && k.t > .6) kokHal(k, 0); if (k.hal === 5) { if (k.dus) { k.bg = max(0, k.bg - dt * 2.4); if (k.bg <= 0) { k.dus = 0; kokHal(k, 0); } } else k.bg = geriTas((k.t - k.gec) / .5) * (k.t > k.gec ? 1 : 0); k.kv += (-(k.bas || 0) * 160 - k.kv * 9) * dt; k.bas = (k.bas || 0) + k.kv * dt * 4; k.bas = kis(k.bas, -.3, .3); } if (k.hal) kokCiz(k); }
        const aktif = k.hal === 3 && d.durum === 'acik' && i < v.nK; k.v.dokunulmaz = !aktif; if (aktif) { kokYakin(k, k.v); k.v.y = d.y; } });
      palamutAdim(d, dt); ustAdim(d, dt); const dv = v.dv; dv.dokunulmaz = !(d.durum === 'zayif' && v.acikD && v.gidT <= 0 && h.pozT > .35 && (d.evre !== 3 || v.ustte === 4)); if (!dv.dokunulmaz) { h.nokta('dugum' + DUG[d.evre - 1], w1); dv.x = w1.x; dv.z = w1.z; dv.y = w1.y - .8; dv.r = (d.evre === 1 ? 1.15 : 1.3) + EMEK.k; }
      isaretAdim(d, dt); kamera(d, dt);
    },
    yardim(d, n) { if (n >= 2) d.veri.yarT = min(d.veri.yarT || 6, 5); },
    bitiris: { sure: 2, f(d, p) { const v = d.veri, h = d.h; if (!h) return; if (!v.bt) { v.bt = 1; temiz(d); indir(d, 1.8); h.sis(0); h.isikla(1); v.poz(d, 'hatirla'); h.silkele(1.5); ses('sisAc', { guc: 1 }); h.nokta('yuz', w1); yer(w1.x, w1.y, w1.z); if (window.EFEKT && EFEKT.buyuk) EFEKT.buyuk('uyanis', P, { boy: 1.6 }); } if (p > .5 && v.bt < 2) { v.bt = 2; h.goz(1); h.nokta('tac', w1); yer(w1.x, w1.y, w1.z); E('altin', { boy: 2.4, n: 30 }); E('yaprak', { n: 14, boy: 1.4 }); } } },
    dostluk: { sure: .05, f() { } },
    bosalt(d) { const v = d.veri; if (!d.h) return; v.kok.forEach(k => { if (k.isr) k.isr.bitir(); SAVAS.cikar(k.v); }); v.pal.forEach(q => { if (q.isr) q.isr.bitir(); SAVAS.cikar(q.v); if (window.EFEKT && EFEKT.golge) EFEKT.golge('mp' + q.i, null); }); SAVAS.cikar(v.dv); if (v.isr) v.isr.bitir(); if (KAMERA.cerceve && v.kamA) KAMERA.cerceve(null); if (MV.birak) MV.birak(d.sahneGrup); if (d.h.grup.parent === d.grup) d.h.bosalt(); d.h = null; },
    bilgi(d) { const v = d.veri; return { hp: +(v.hp || 0).toFixed(1), hpMax: v.hpMax, gid: v.gid, emek: +EMEK.k.toFixed(2), acSay: v.acSay, hapsir: v.hapSay, ustte: v.ustte, poz: d.h && d.h.pozAd }; },
    /* deneme oyuncusu: yatan köke, sonra düğüme; yerde palamut varsa ona */
    oto(d) {
      const v = d.veri, O = OYUNCU; if (d.durum === 'acik' && v.kokYat) { let en = 1e9, h = null; for (let i = 0; i < v.nK; i++) { const k = v.kok[i], u = hyp(k.v.x - O.x, k.v.z - O.z); if (k.hal === 3 && u < en) { en = u; h = k; } } if (h) return { x: en > 1.4 ? h.v.x : null, z: h.v.z, vur: en < 2.3, yakin: .2 }; }
      if (d.durum === 'zayif') { if (v.ustte || v.hop) return { x: null, vur: true }; if (v.gidT > 0) return { x: d.x, z: d.z + 6.5, vur: false }; if (d.evre === 1) { const u = hyp(v.dv.x - O.x, v.dv.z - O.z) - v.dv.r; return v.dv.dokunulmaz ? { x: null, vur: false } : { x: u > 1 ? v.dv.x : null, z: v.dv.z, vur: u < 1.7, yakin: .2 }; } yerN(d, d.evre === 2 ? 9 : 1, w1); return { x: w1.x, z: w1.z, vur: false, yakin: .2 }; }
      for (let i = 0; i < v.pal.length; i++) { const q = v.pal[i]; if (q.hal === 2) { const u = hyp(q.x - O.x, q.z - O.z); return { x: u > 1.2 ? q.x : null, z: q.z, vur: u < 1.9, yakin: .2 }; } } return { x: d.x + (O.x > d.x ? 1.5 : -1.5), z: d.z + 8.2, vur: false, yakin: 1 };
    }
  });
})();
