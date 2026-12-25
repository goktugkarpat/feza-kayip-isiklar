/* Kral Takır'ın görünüşü: dört taş kafa, minik Kral, ray ve maden arabası. Davranış: dev_takir_2.js. Sahibi: d_takir. */
/* Altı devin ortağı (tek bölümlük pakette tek dev yüklenir, bu yüzden her dev dosyasının başında aynısı durur; ilk yüklenen geçerli).
   adim(d): takılana gizli yardım. 40 sn ilerleme yoksa (ya da dövüş çok uzadıysa) dev kendi hatasıyla açılır: tanim.kendi(d); o sırada ilk isabet büyük pay götürür. Vurmayana işlemez, iyi oynayanda hiç açılmaz.
      seyrek(kökler): Feza bu parçaların arkasında kalınca önündeki yer noktalı seyrelir (SEKIL.feza) · el(d): düğmelerde en çok bir gösteren el; zayıf anda kılıç, öteki zamanda iksir */
window.DEVORTAK = window.DEVORTAK || (function () {
  'use strict';
  const YENI = new WeakMap(), VAR = 'varying vec3 vOnde;\n', ANA = /void main\s*\(\s*(void)?\s*\)\s*\{/; let say = 0;
  const TEST = 'if(uFeza.w>.5&&vOnde.z>uFeza.z+.7){ vec2 oq=(vOnde.xy/vOnde.z-uFeza.xy/uFeza.z)*uFeza.z; float ok=1.-smoothstep(.8,1.5,length(oq*vec2(1.,.8))); ivec2 oi=ivec2(gl_FragCoord.xy)&3; float ob=float((oi.x*2+oi.y*7+((oi.x&oi.y)*5))&7)/8.; if(ok*.78>ob+.03) discard; }';
  function sar(m) {
    const es = m.onBeforeCompile, ak = m.customProgramCacheKey; m.onBeforeCompile = function (s, c) { es.call(m, s, c); if (s.vertexShader.indexOf('#include <project_vertex>') < 0 || !ANA.test(s.fragmentShader)) return; s.uniforms.uFeza = SEKIL.feza; s.vertexShader = VAR + s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\nvOnde=mvPosition.xyz;'); s.fragmentShader = (/uniform vec4 uFeza;/.test(s.fragmentShader) ? '' : 'uniform vec4 uFeza;\n') + VAR + s.fragmentShader.replace(ANA, a => a + TEST); };
    m.customProgramCacheKey = () => 'devOnde' + ak.call(m); m.needsUpdate = true; YENI.set(m, m); return m;
  }
  /* kuklanın boyası kendinindir; ötekiler ortak olabilir: kopyası alınır (yer ve dekor seyrelmesin) */
  function malz(m, kendi) { let y = YENI.get(m); if (y) return y; if (m.isShaderMaterial) return m; if (kendi) return sar(m); const ud = m.userData; m.userData = {}; y = m.clone(); m.userData = y.userData = ud; y.onBeforeCompile = m.onBeforeCompile; y.customProgramCacheKey = m.customProgramCacheKey; YENI.set(m, y); return sar(y); }
  const K = { d: null };
  function indir(d, p) { const L = d.tanim.evreler, taban = (L[d.evre - 1].bit || 0) * d.canMax; d.can = Math.max(taban, d.can - p * d.canMax); if (d.evre < L.length) { if (d.can <= taban + .5) d.evreBitir(); } else d.can = Math.max(.5, d.can); }
  function yardim(d) {
    const t = d.toplamSure || 0, u = OYUNCU, y = 1 - d.pay(); if (K.d !== d || t < K.son) Object.assign(K, { d, y: 0, t, z: t, vt: -99, v: null, ac: 0, ic: 0, vur: 0, can: d.can }); K.son = t;
    if (!/^(gez|uyari|saldiri|acik|zayif)$/.test(d.durum)) { K.t = K.z = t; K.can = d.can; K.ac = K.ic = 0; return; }
    if (y > K.y + .05) { K.y = y; K.t = t; } const vr = u.vurus || u.yetenekte; if (vr && vr !== K.v) { K.v = vr; K.vt = t; }
    const geri = t > 60 && y < (t - 45) / (190 * (1 + .25 * (ZORLUK.kademe - 1)));
    if (d.durum === 'zayif') { if (!K.ic) { K.ic = 1; K.vur = 0; K.can = d.can; } K.z = t; if (d.can < K.can - .0001 && !K.vur && (geri || K.ac) && t - K.vt < 2) { K.vur = 1; indir(d, t > 140 ? .34 : .17); } K.can = d.can; return; }
    if (K.ic) K.ic = K.ac = 0;
    if ((t - K.t > 40 && t - K.z > 12 || geri && t - K.z > 16) && t - K.vt < 6 && d.tanim.kendi && d.tanim.kendi(d)) { K.ac = 1; K.z = t; }
  }
  return {
    /* yetenek isabeti (o.buyu): zayıf anda tek isabet devin en çok %6'sı, öteki zamanda can eksiltmez */
    buyu(d, o) { if (o.buyu) o.guc = d.durum === 'zayif' ? Math.min(o.guc, d.canMax * .06 / (d.zayifKat || 1)) : .001; },
    adim(d) { this.el(d); yardim(d); },
    seyrek(L) { L.forEach(g => g && g.traverse(o => { if (o.isMesh && o.material) o.material = Array.isArray(o.material) ? o.material.map(m => malz(m, o.isSkinnedMesh)) : malz(o.material, o.isSkinnedMesh); })); },
    el(d) {
      if (++say % 4 || !window.ARAYUZ || !ARAYUZ.kok) return; const L = ARAYUZ.kok.querySelectorAll('.ar-el,.dr-el'); if (!L.length) return; const zayif = d.durum === 'zayif', yerde = window.ISARET && ISARET.eller.length > 0; let bir = null, i;
      if (!yerde) { for (i = 0; i < L.length && !bir; i++) if (L[i].parentNode.classList.contains(zayif ? 'ar-kilic' : 'ar-iksir')) bir = L[i]; for (i = 0; i < L.length && !bir; i++) if (!zayif || !L[i].parentNode.classList.contains('ar-iksir')) bir = L[i]; }
      for (i = 0; i < L.length; i++) L[i].style.visibility = L[i] === bir ? '' : 'hidden';
    }
  };
})();
(function () {
  'use strict';
  if (!window.SEKIL || !window.KUKLA) return;
  const S = SEKIL, PI = Math.PI, mx = Math.max, ab = Math.abs, hy = Math.hypot, BOY = .98;
  /* yuvarlatılmış, hafif şişkin taş blok */
  function blok(x, y, z, a, b, c, r, bom) { const k = 1 + (bom || .10) * (1 - Math.min(1, (y / b) * (y / b))); x /= k; z /= k; const qx = ab(x) - a + r, qy = ab(y) - b + r, qz = ab(z) - c + r; return hy(mx(qx, 0), mx(qy, 0), mx(qz, 0)) + Math.min(mx(qx, qy, qz), 0) - r; }
  const kes = (d, x, y, z, nx, ny, nz, m) => -S.kolay(-d, -((x * nx + y * ny + z * nz) - m), .07);   // yontulmuş köşe
  /* ortak kafa gövdesi: kaş çıkıntısı, göz çukurları, burun, alt dudak. Model merkezi = kafanın ortası, +z yüz */
  function kafaG(o) {
    const L = [{ top: [0, 0, 0], r: [1.06, .48, .86], renk: o.renk }].concat(o.ek || []);
    return S.hamur(L.concat(o.boya || []), { n: o.n || 17, k: .16, gecis: .35, golge: 1.15, f(e, x, y, z) {
      let d = blok(x, y, z, 1.0, .46, .80, .24, o.bom); d = kes(d, x, y, z, .72, .60, .35, 1.10); d = kes(d, x, y, z, -.80, .30, .52, 1.13); d = kes(d, x, y, z, .62, -.62, .48, 1.09); d = kes(d, x, y, z, -.60, -.70, .38, 1.02);
      d = S.kolay(d, e, .14); return d;
    } });
  }
  const TUR = {
    kirmizi: { ad: 'Homur', renk: '#ea5f4b', koyu: '#a8323a', acik: '#ff9a72', yuz: { goz: [[.45, .15, .80], .29], ag: [0, -.17, 1.0], agEn: .50, tur: 'huysuz', dis: 'iki', iris: '#7a2a12', kasRenk: '#6e2030', kasKalin: 1.9, kasEn: 1.25, ten: '#d24c40', gulus: -.6 },
      ek: [{ kap: [[.5, .36, .60], [.12, .24, .82]], r0: .15, r1: .13, cift: true, renk: '#c94743', k: .1 }, { top: [0, -.24, .72], r: [.66, .22, .32], renk: '#f47a5c', k: .14 }, { top: [0, .04, .90], r: [.15, .13, .16], renk: '#ff8a68', k: .08 }] },
    mavi: { ad: 'Püf', renk: '#5db4f2', koyu: '#2f6fc4', acik: '#b9ecff', yuz: { goz: [[.42, .17, .79], .28], ag: [0, -.20, .96], agEn: .20, tur: 'saf', iris: '#1c4fa8', kasRenk: '#e8fbff', kasKalin: 1.4, ten: '#4aa0e2', gulus: 0, yanak: [[.74, -.14, .82], .24], yanakRenk: '#ff9ad0' },
      ek: [{ top: [.70, -.14, .56], r: [.44, .36, .40], cift: true, renk: '#7ccaff', k: .14 }, { top: [0, -.20, .82], r: [.24, .19, .20], renk: '#8fd8ff', k: .12 }, { top: [0, .0, .88], r: [.11, .09, .12], renk: '#a8e4ff', k: .08 }] },
    sari: { ad: 'Fırfır', renk: '#fbc83a', koyu: '#d8842a', acik: '#fff0a0', bom: .16, yuz: { goz: [[.42, .16, .80], .31], ag: [0, -.20, 1.0], agEn: .46, tur: 'saf', dis: true, iris: '#b0480e', kasRenk: '#b85a1a', kasKalin: 1.3, ten: '#eeb02e', gulus: .9, yanak: [[.76, -.16, .74], .2], yanakRenk: '#ff7a4a' },
      ek: [{ top: [0, -.22, .70], r: [.60, .22, .32], renk: '#ffdc6a', k: .16 }, { top: [0, .02, .92], r: [.13, .10, .14], renk: '#ff9a3a', k: .08 }] },
    yesil: { ad: 'Eğik', renk: '#7dcb58', koyu: '#3c8a4c', acik: '#d2f58a', yuz: { goz: [[.44, .16, .80], .28], ag: [.06, -.20, 1.0], agEn: .44, tur: 'uykulu', iris: '#2c6a2a', kasRenk: '#3a7a3c', kasKalin: 1.7, kasEn: 1.15, ten: '#66b44a', gulus: .1, dis: true },
      ek: [{ top: [0, .04, .92], r: [.20, .13, .16], renk: '#96dc6a', k: .1 }, { top: [.04, -.26, .72], r: [.60, .20, .31], renk: '#92d868', k: .12 }] }
  };
  function sarmal(cx, cy, cz, r, s) { const L = []; for (let i = 0; i <= 14; i++) { const a = i / 14 * PI * 3.2, q = r * (1 - i / 16); L.push([cx + s * Math.cos(a) * q, cy + Math.sin(a) * q, cz + (r - q) * .12]); } return S.boru(L, .045, .03, { seg: 20, kes: 5 }); }
  function parcalar(ad) {
    const t = TUR[ad], P = [{ ad: 'govde', mil: [0, 0, 0], g: [{ g: kafaG(t), tur: 'tas' }] }], G = P[0].g, ek = (g, renk, o) => G.push(Object.assign({ g, renk }, o));
    if (ad === 'kirmizi') { // kalın boynuz, ateşli çatlak
      P.push({ ad: 'kulak', cift: true, ust: 'govde', mil: [.92, .1, 0], g: [{ g: S.boru([[.86, .02, .05], [1.22, .06, .12], [1.42, .30, .24], [1.40, .56, .34]], .24, .05, { seg: 9, kes: 9 }), renk: ['#c9503c', '#ffd9a0', '#fff3d4'], tur: 'boya' }, { g: S.halka(.23, .055, { seg: 12, kes: 6 }), konum: [1.08, .05, .09], donme: [0, PI / 2 - .2, 0], renk: '#8c2c38', tur: 'boya' }] });
      ek(S.boru([[-.95, .30, .52], [-.78, .16, .72], [-.86, .02, .78], [-.72, -.12, .82]], .035, .02, { seg: 8, kes: 5 }), '#ffd05a', { tur: 'isik', cizgi: 0 });
    } else if (ad === 'mavi') { // buz kulaklar, kar kenarı
      P.push({ ad: 'kulak', cift: true, ust: 'govde', mil: [.95, .05, 0], g: [[.62, .30, -.95, 0], [.44, .22, -1.45, .22], [.42, .2, -.5, -.18]].map(k => ({ g: S.kristal(k[1] * .62, k[0] * 1.15), konum: [.92, .05 + (k[2] + .95) * -.35, k[3]], donme: [0, 0, k[2]], renk: ['#6fd0ff', '#f0feff'], tur: 'kristal' })) });
      ek(S.boru([[-.80, .40, .60], [-.3, .45, .72], [.3, .45, .72], [.80, .40, .60]], .12, .12, { seg: 10, kes: 7, yassi: .8 }), '#f4fdff', { tur: 'kar' }); ek(S.halka(.17, .065, { seg: 14, kes: 7 }), '#c4f0ff', { konum: [0, -.20, .99], olcek: [1.1, .9, 1], tur: 'parlak' });
    } else if (ad === 'sari') { // pervane kanatları, yanak sarmalı
      P.push({ ad: 'kulak', cift: true, ust: 'govde', mil: [.95, 0, 0], g: [0, 1].map(i => ({ g: S.yaprak(.62, .92, .5, { kalin: .28, seg: 6, kes: 7 }), konum: [.90, i ? -.12 : .14, i ? -.38 : .16], donme: [i ? .5 : -.4, 0, -PI / 2 + (i ? -.12 : .30)], renk: i ? ['#ff9a3a', '#ffd98a'] : ['#ff7a3a', '#fff0b0'], tur: 'boya' })) });
      [1, -1].forEach(s => ek(sarmal(s * .80, -.12, .80, .17, s), '#e8622e', { cizgi: 0, tur: 'duz' }));
    } else { // yosun, filiz, mantar
      P.push({ ad: 'kulak', cift: true, ust: 'govde', mil: [.96, .1, 0], g: [0, 1, 2].map(i => ({ g: S.yaprak(.34, .72 - i * .12, .9, { kalin: .16 }), konum: [.90, .16 - i * .16, .1 - i * .14], donme: [.2, 0, -1.0 - i * .45], renk: ['#4a9a3c', '#bff06a'], tur: 'yaprak' })) });
      [[-.72, .42, .50, .30], [-.95, .22, .42, .22], [.66, .43, .56, .24]].forEach(k => ek(S.top(k[3], { seg: 10, y: .42 }), '#4fa348', { konum: [k[0], k[1], k[2]], tur: 'tuy' }));
      [[.82, .30, .62, .17], [.98, .10, .56, .12]].forEach(k => { ek(S.boru([[k[0], k[1] - .06, k[2] - .08], [k[0] + .03, k[1] + k[3] * .7, k[2] + .1]], k[3] * .42, k[3] * .36, { seg: 5, kes: 6 }), '#fff2dc'); ek(S.top(k[3], { seg: 12, y: .72 }), ['#e2486a', '#ff8a96'], { konum: [k[0] + .03, k[1] + k[3] * .85, k[2] + .1], donme: [.35, 0, -.2], tur: 'parlak' }); });
    }
    return P;
  }
  function kafa(ad) { const t = TUR[ad]; const kk = KUKLA.kur({ ad: 'takir_' + ad, parcalar: () => parcalar(ad), yuz: Object.assign({ acik: .12, egim: .36, agEgim: .5, cukur: .6 }, t.yuz), kontur: 3.2, nefes: .5 }); ['kulakL', 'kulakR'].forEach((k, i) => kk.yay(k, { uc: [i ? -.5 : .5, .2, 0], sert: 130, sonum: 7, guc: .8 })); kk.turu = ad; return kk; }

  /* ---------- Kral: fildişi taş, bıyık, koca taç, kürk yakalı pelerin, minik kol ve ayak ---------- */
  function kralP() {
    const TEN = '#ffe9cf', g = S.hamur([{ top: [0, .52, 0], r: [.56, .46, .46], renk: TEN }, { top: [0, .26, .04], r: [.50, .26, .42], renk: '#ffdcbc' }, { top: [0, .50, .46], r: [.13, .11, .13], renk: '#ff9f9a', k: .06 }, { top: [0, .22, .30], r: [.26, .13, .18], renk: '#ffe3c6', k: .1 }], { n: 17, k: .16, golge: 1.05, f(e, x, y, z) { let d = blok(x, y - .48, z, .54, .42, .42, .22, .12); d = kes(d, x, y - .48, z, .74, .58, .34, .66); d = kes(d, x, y - .48, z, -.70, -.5, .5, .62); return S.kolay(d, e, .1); } });
    const biyik = [1, -1].map(s => ({ g: S.boru([[s * .03, .40, .52], [s * .22, .35, .53], [s * .42, .38, .47], [s * .55, .54, .42], [s * .47, .63, .42]], .105, .03, { seg: 11, kes: 8 }), renk: '#7a3f8e', tur: 'boya' }));
    const uc = []; for (let i = 0; i < 6; i++) { const a = i / 6 * 2 * PI + PI / 6; uc.push({ g: S.koni(.13, .36, { kes: 7, seg: 4, uc: .25 }), konum: [Math.sin(a) * .34, 1.10, Math.cos(a) * .34], donme: [Math.cos(a) * .22, 0, -Math.sin(a) * .22], renk: ['#ffb524', '#ffe676'], tur: 'metal' }, { g: S.top(.075, { seg: 8 }), konum: [Math.sin(a) * .43, 1.49, Math.cos(a) * .43], renk: i % 2 ? '#ff5a9a' : '#59e6ff', tur: 'parlak', cizgi: .7 }); }
    return [{ ad: 'govde', mil: [0, 0, 0], g: [{ g, tur: 'tas' }] },
      { ad: 'biyik', ust: 'govde', mil: [0, .40, .5], g: biyik },
      { ad: 'tac', ust: 'govde', mil: [0, .90, 0], g: [{ g: S.tombul([[.0, .86], [.38, .86], [.42, .92], [.40, 1.02], [.43, 1.14], [.40, 1.18], [0, 1.16]], 18), renk: ['#e8941c', '#ffd84a'], tur: 'metal' }, { g: S.halka(.415, .06, { seg: 18, kes: 7 }), konum: [0, .92, 0], donme: [PI / 2, 0, 0], renk: '#fff4e6', tur: 'tuy' }, { g: S.top(.30, { seg: 10, y: .9 }), konum: [0, 1.20, 0], renk: ['#c22a6a', '#ff5a9a'], tur: 'kumas' }, { g: S.kristal(.13, .34, { kenar: 6 }), konum: [0, .94, .40], donme: [.12, 0, 0], renk: ['#59f0ff', '#ffffff'], tur: 'isik', cizgi: .9 }].concat(uc) },
      { ad: 'pelerin', ust: 'govde', mil: [0, .55, -.30], g: [{ g: S.hamur([{ top: [0, .42, -.40], r: [.60, .34, .16], renk: '#e2387e' }, { top: [0, .12, -.56], r: [.72, .16, .22], renk: '#c42a6c' }], { n: 10, k: .3 }), tur: 'kumas' }, { g: S.boru([[-.72, .06, -.50], [-.35, .02, -.74], [.35, .02, -.74], [.72, .06, -.50]], .09, .09, { seg: 9, kes: 7 }), renk: '#fff6ea', tur: 'tuy' }] },
      { ad: 'kol', cift: true, ust: 'govde', mil: [.54, .42, .06], g: [{ g: S.boru([[.50, .42, .06], [.68, .34, .12], [.74, .22, .20]], .085, .075, { seg: 6, kes: 7 }), renk: '#f4cda6', tur: 'tas' }, { g: S.top(.135, { seg: 10 }), konum: [.76, .17, .23], renk: '#fff2e0', tur: 'boya' }] },
      { ad: 'ayak', cift: true, ust: 'govde', mil: [.24, .10, .05], g: [{ g: S.top(.19, { seg: 10, y: .62, z: 1.35 }), konum: [.25, .09, .16], renk: '#e6a878', tur: 'tas' }] }];
  }
  function kral() { const kk = KUKLA.kur({ ad: 'takir_kral', parcalar: kralP, yuz: { goz: [[.215, .665, .40], .165], ag: [0, .245, .50], agEn: .19, acik: .14, egim: .36, agEgim: .1, tur: 'kurnaz', iris: '#8a2ad0', kasRenk: '#7a3f8e', kasKalin: 1.7, ten: '#f2cfae', dis: true, gulus: .5, yanak: [[.42, .40, .40], .13], yanakRenk: '#ff8f9a' }, kontur: 3, nefes: .9 }); kk.yay('tac', { uc: [0, .5, 0], sert: 150, sonum: 6, guc: .5 }); kk.yay('pelerin', { uc: [0, -.5, -.2], sert: 70, sonum: 5, guc: .9 }); return kk; }

  /* ---------- ray + maden arabası ---------- */
  function ray(boy) { const L = [], n = Math.round(boy / .92); for (let i = 0; i < n; i++) L.push({ g: S.kutu(.42, .12, 1.62, .05), konum: [-boy / 2 + (i + .5) * boy / n, .035, 0], donme: [0, Math.sin(i * 7.3) * .07, 0], renk: i % 3 ? '#9a7462' : '#86624f', tur: 'tahta', cizgi: .7 }); [-.5, .5].forEach(z => L.push({ g: S.kutu(boy, .12, .13, .04), konum: [0, .15, z], renk: '#a9b6d6', tur: 'metal', cizgi: .8 }));
    [-1, 1].forEach(s => L.push({ g: S.kutu(.34, .55, 1.5, .12), konum: [s * (boy / 2 + .1), .34, 0], renk: '#b0503c', tur: 'tahta' }, { g: S.top(.17, { seg: 10 }), konum: [s * (boy / 2 - .1), .42, -.45], renk: '#ffc93a', tur: 'metal' }, { g: S.top(.17, { seg: 10 }), konum: [s * (boy / 2 - .1), .42, .45], renk: '#ffc93a', tur: 'metal' })); return S.ag(L, { kalin: 2.4 }); }
  function araba() {
    const teker = S.birlestir([{ g: S.tombul([[0, -.07], [.24, -.07], [.27, 0], [.24, .07], [0, .07]], 16), donme: [PI / 2, 0, 0], renk: '#59648c', tur: 'metal' }, { g: S.top(.09, { seg: 8 }), renk: '#ffc93a', tur: 'metal' }]), tk = { a: [], g: teker }, G = new THREE.Group(), kr = ['#58e6f2', '#ff7fd0', '#ffe07a', '#9f8bff'], L = [];
    L.push({ g: S.hamur([{ top: [0, .72, 0], r: [.80, .46, .60], renk: '#d9673c' }], { n: 17, f(e, x, y, z) { const k = 1 + (y - .3) * .30; let d = blok(x / k, y - .74, z / k, .74, .42, .52, .14, .04); const ic = blok(x / k, y - 1.06, z / k, .60, .42, .39, .1, 0); return mx(d, -ic); } }), tur: 'tahta' });
    [.42, 1.10].forEach((y, i) => { const a = .70 + i * .16, b = .50 + i * .11; L.push({ g: S.boru([[-a+.12, y, -b], [0, y, -b], [a-.12, y, -b], [a, y, -b+.12], [a, y, 0], [a, y, b-.12], [a-.12, y, b], [0, y, b], [-a+.12, y, b], [-a, y, b-.12], [-a, y, 0], [-a, y, -b+.12]], .06, .06, { kapali: true, seg: 26, kes: 5 }), renk: '#ffc93a', tur: 'metal' }); });
    [[-.38, .12, .34, .8, .25], [.0, -.1, .36, .95, -.05], [.38, .14, .30, .75, -.35], [.2, -.22, .26, .6, -.6], [-.2, .28, .24, .6, .1]].forEach((k, i) => L.push({ g: S.kristal(k[2] * .8, k[3]), konum: [k[0], .72, k[1]], donme: [k[1] * .8, i, k[4]], renk: [kr[i % 4], kr[i % 4]], tur: 'kristal' }));
    L.push({ g: S.top(.17, { seg: 10 }), konum: [.92, .74, 0], renk: '#fff3a8', tur: 'isik' }, { g: S.top(.17, { seg: 10 }), konum: [-.92, .74, 0], renk: '#fff3a8', tur: 'isik' });
    [[-.46, .56], [.46, .56], [-.46, -.56], [.46, -.56]].forEach(k => L.push({ g: teker.clone(), konum: [k[0], .28, k[1]] , renk: k[1] > 0 ? '#59648c' : '#59648c', tur: 'metal' }));
    const m = S.ag(L, { kalin: 3 }); G.add(m); return { grup: G, ic: m, teker: tk };
  }
  window.TAKIR = { BOY, TUR, kafa, kral, ray, araba };
})();
