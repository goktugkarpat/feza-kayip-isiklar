/* Kral Vırak: görünüş (kurbağa kral, dil, kütük, pofmantar, minik kurbağa, gölet). Davranış: dev_virak_2.js. Sahibi: d_virak. */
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
  const S = SEKIL, V = (x, y, z) => new THREE.Vector3(x, y, z), PI = Math.PI, sin = Math.sin, cos = Math.cos, kis = MV.kis;
  const YES = '#58c24c', KOYU = '#2f9150', ACIK = '#a5e05a', KREM = '#fff0b4';

  /* ---------- kral ---------- */
  function tac(k, R = .46) { // sivri uçlu, toplu altın taç; tabanı y=0
    const L = [{ g: S.tombul([[R * .98, 0], [R * 1.06, .05], [R, .13], [R * 1.02, .28], [R * .9, .28], [R * .88, .02]], 18, { keskin: true }), renk: ['#e8951c', '#ffd23e'], tur: 'metal' }, { g: S.halka(R * 1.03, .055, { seg: 20, kes: 6 }), donme: [PI / 2, 0, 0], konum: [0, .05, 0], renk: '#ffe27a', tur: 'metal' }, { g: S.top(R * .86, { y: .55, seg: 14 }), konum: [0, .16, 0], renk: ['#a8283f', '#ff5f6d'], tur: 'kumas' }];
    for (let i = 0; i < 5; i++) { const a = i / 5 * 2 * PI + PI * .5, x = cos(a) * R, z = sin(a) * R; L.push({ g: S.koni(.17, .42, { kes: 8, seg: 4, uc: .3 }), konum: [x, .2, z], donme: [sin(a) * .22, 0, -cos(a) * .22], renk: ['#f0a424', '#ffe05a'], tur: 'metal' }, { g: S.top(.095, { seg: 10 }), konum: [x * 1.2, .66, z * 1.2], renk: i % 2 ? '#7fe3ff' : '#ff6fa0', tur: 'parlak' }); }
    return L.map(e => Object.assign(e, { konum: (e.konum || [0, 0, 0]).map(q => q * k), olcek: k }));
  }
  function nilufer() { // sırtta pelerin gibi duran çentikli nilüfer yaprağı
    const g = new THREE.SphereGeometry(1, 36, 30), p = g.attributes.position; for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), z = p.getZ(i); const a = Math.atan2(x, y), r = Math.hypot(x, y), c = Math.min(1, Math.abs(Math.abs(a) - PI) / .20), q = r * (.55 + .45 * c) * (1 + .03 * sin(a * 9)); x = sin(a) * q * 1.62; y = cos(a) * q * 1.42; z = z * .055; z += x * x * .30 + y * y * .10 + r * r * .06 * cos(a * 6); p.setXYZ(i, x, y, z); } g.computeVertexNormals();
    return { g, tur: 'boya', renk: (x, y, z, nx, ny, nz, c) => { const a = Math.atan2(x, y), r = Math.hypot(x / 1.62, y / 1.42), d = Math.abs(((a / (2 * PI) * 12 + 12.5) % 1) - .5); c.set('#1f7f5e').lerp(new THREE.Color('#46b97c'), kis(r * 1.1, 0, 1)); if (d < .09) c.lerp(new THREE.Color('#a6e89a'), .75 * (1 - r * .4)); if (r > .9) c.lerp(new THREE.Color('#ff9ec0'), .75); } };
  }
  function nilCicek(k) { const L = []; for (let s = 0; s < 3; s++) for (let i = 0; i < 7 - s; i++) { const a = (i + s * .5) / (7 - s) * 2 * PI; L.push({ g: S.yaprak(.30, .52 - s * .08, -.7, { seg: 5, kes: 6, kalin: .25 }), M: new THREE.Matrix4().makeRotationY(a).multiply(new THREE.Matrix4().makeRotationX(1.25 - s * .42)).premultiply(new THREE.Matrix4().makeScale(k, k, k)), renk: ['#ff6fa8', '#ffd3e4'], cizgi: .7 }); } L.push({ g: S.top(.13 * k, { seg: 10 }), konum: [0, .13 * k, 0], renk: '#ffd23e', tur: 'parlak' }); return L; }
  const govdeRenk = (kreme, y) => kreme;
  function kral(o = {}) {
    const u = { uIsik: { value: .5 }, uIz: { value: 0 } };
    const kk = KUKLA.kur({
      ad: 'dev_virak', kontur: 4.2, isl: .55, nefes: 1.3, nefesKemik: 'govde', u,
      desen: `{ vec3 d=(p-vec3(0.,1.10,1.6))/vec3(1.0,.86,.9); float e=length(d); float st=.5+.5*sin(atan(d.y,d.x)*7.+uIz*2.); float g=(1.-smoothstep(.25,1.05,e+st*.16))*uIsik; if(id<1.5&&vNo.z>0.){ c=mix(c,vec3(1.,.50,.045),g*.85); float yz=.5+.5*cos(atan(d.x,d.y)*5.+uIz*.6); float ys=e-.20-.26*yz*yz; c=mix(c,vec3(1.,.93,.42),(1.-ks(0.,ys))*min(1.,uIsik*1.3)); duz=max(duz,g*.85);} }`,
      parcalar: () => {
        const ayak = [{ g: S.hamur([{ top: [1.62, .76, -.22], r: [.66, .78, .98], renk: YES, kemik: 'bacak' }, { kap: [[1.82, .42, -.55], [1.88, .30, .50]], r0: .34, r1: .26, renk: KOYU, kemik: 'bacak' }, { top: [1.90, .17, .82], r: [.36, .16, .34], renk: ACIK, kemik: 'bacak', k: .2 },
          ...[-.42, 0, .42].map(a => ({ kap: [[1.90, .16, .86], [1.90 + sin(a + .2) * .62, .13, .86 + cos(a + .2) * .60]], r0: .12, r1: .17, renk: ACIK, kemik: 'bacak', k: .14 })), { boya: [1.94, 1.12, .12], r: [.30, .22, .34], renk: '#8fe06a', sert: .4 }, { boya: [2.2, .72, -.35], r: [.14, .2, .2], renk: KOYU, sert: .7 }], { k: .2, n: MV.pc ? 22 : 17, gecis: .35 }), tur: 'parlak' }];
        const kol = [{ g: S.hamur([{ kap: [[1.26, 1.46, .74], [1.52, .84, 1.24]], r0: .36, r1: .29, renk: YES }, { kap: [[1.52, .84, 1.24], [1.32, .30, 1.66]], r0: .29, r1: .24, renk: YES }, { top: [1.30, .20, 1.76], r: [.28, .17, .27], renk: ACIK }, ...[-.7, 0, .7].map(a => ({ kap: [[1.30, .18, 1.78], [1.30 + sin(a) * .46, .15, 1.78 + cos(a) * .44]], r0: .11, r1: .17, renk: ACIK, k: .1 }))], { k: .16, n: MV.pc ? 20 : 15, gecis: .35 }), tur: 'parlak' }];
        return [
          { ad: 'kok', mil: [0, 0, 0] }, { ad: 'govde', ust: 'kok', mil: [0, .55, 0], g: [{ tur: 'parlak', g: S.hamur([
            { top: [0, 1.32, -.16], r: [1.72, 1.24, 1.38], renk: YES, kemik: 'govde' }, { top: [0, 1.14, .56], r: [1.50, 1.06, 1.10], renk: KREM, kemik: 'karin', k: .34 },
            { top: [0, 2.44, .10], r: [1.52, .86, 1.22], renk: YES, kemik: 'bas', k: .3 }, { top: [0, 2.10, .66], r: [1.30, .46, .80], renk: '#d8f07a', kemik: 'bas', k: .26 }, { top: [0, 1.72, .92], r: [.82, .34, .62], renk: '#f3f3a0', kemik: 'girtlak', k: .3 },
            { top: [.80, 3.20, .30], r: [.56, .56, .54], renk: YES, kemik: 'bas', tekKemik: true, cift: true, k: .24 }, { top: [1.22, 2.18, .62], r: [.42, .40, .46], renk: '#8ddb58', kemik: 'yanak', cift: true, k: .3 },
            { boya: [1.36, 2.24, .92], r: [.30, .24, .28], cift: true, renk: '#ff9a94', sert: .2 }, { boya: [0, 3.0, -.62], r: [.36, .3, .34], renk: KOYU, sert: .75 }, { boya: [.62, 2.72, -.95], r: [.30, .24, .3], renk: KOYU, sert: .75 }, { boya: [-.80, 2.58, -.85], r: [.22, .2, .3], renk: KOYU, sert: .75 }, { boya: [1.42, 1.72, -.25], r: [.26, .3, .28], cift: true, renk: KOYU, sert: .75 }, { boya: [0, 3.05, .30], r: [.24, .3, .5], renk: '#86d95a', sert: .2 },
            { boya: [.17, 2.72, 1.13], r: [.055, .075, .14], cift: true, renk: '#1d5a3c', sert: .95 }], { k: .24, n: MV.pc ? 32 : 27, gecis: .22, golge: 1 }) }] },
          { ad: 'karin', ust: 'govde', mil: [0, 1.0, .3] }, { ad: 'bas', ust: 'govde', mil: [0, 1.95, 0] }, { ad: 'girtlak', ust: 'bas', mil: [0, 1.80, .6] }, { ad: 'yanak', ust: 'bas', cift: true, mil: [1.0, 2.18, .5] },
          { ad: 'bacak', ust: 'kok', cift: true, mil: [1.45, .55, -.2], g: ayak }, { ad: 'kol', ust: 'govde', cift: true, mil: [1.24, 1.46, .68], g: kol },
          { ad: 'tac', ust: 'bas', mil: [0, 3.16, -.02], yay: { uc: [0, .7, 0], sert: 130, sonum: 7, guc: 1.1 }, g: S.birlestir(tac(1.18)), yerel: true },
          { ad: 'pelerin', ust: 'govde', mil: [0, 2.35, -1.05], yay: { uc: [0, -1.4, -.4], sert: 60, sonum: 6, guc: 1.2, sallan: .05 }, g: [Object.assign(nilufer(), { konum: [0, 1.62, -1.60], donme: [-.20, PI, 0] }), ...nilCicek(1.15).map(e => { const M = new THREE.Matrix4().makeTranslation(-1.18, 2.02, -.72).multiply(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(-.5, 0, .75))); e.M ? e.M.premultiply(M) : (e.M = M.clone().multiply(new THREE.Matrix4().makeTranslation(...e.konum))); return e; })] }];
      },
      yuz: { ust: 'bas', goz: [[.82, 3.24, .56], .50], egim: .42, acik: .16, ag: [0, 2.16, 1.36], agEgim: .30, agEn: 1.06, gulus: .5, tur: 'huysuz', iris: '#ffb01e', irisBoy: .64, ten: '#7fd458', kasRenk: '#1f6b46', kasKalin: 1.15, kasYuk: .02 }
    });
    // tac: yerel parça tabanı milde
    kk.u.uIsik = u.uIsik; return kk;
  }

  /* ---------- minik kurbağa ---------- */
  function minik() {
    return KUKLA.kur({ ad: 'vir_minik', kontur: 2.6, isl: .5, parcalar: () => [
      { ad: 'kok', mil: [0, 0, 0] }, { ad: 'govde', ust: 'kok', mil: [0, .1, 0], g: [{ tur: 'parlak', g: S.hamur([{ top: [0, .34, 0], r: [.40, .31, .36], renk: '#8fdf5a' }, { top: [0, .27, .16], r: [.30, .22, .24], renk: KREM }, { top: [.20, .62, .08], r: .15, cift: true, renk: '#8fdf5a' }, { boya: [.32, .38, .22], r: .09, cift: true, renk: '#ff9a94', sert: .3 }, { kap: [[.34, .16, -.08], [.44, .07, .24]], r0: .13, r1: .08, cift: true, renk: '#4fb04c' }], { k: .1, n: MV.pc ? 15 : 12, gecis: .3 }) }] }],
      yuz: { ust: 'govde', goz: [[.21, .645, .145], .145], egim: .4, acik: .14, ag: [0, .36, .34], agEn: .24, gulus: .9, tur: 'yuvarlak', iris: '#ffb01e', ten: '#a5e86a' } });
  }

  /* ---------- dil: 20 kemikli lastik ---------- */
  const N = 20;
  function dil() {
    const kes = 10, P = [], NN = [], U = [], I = [], SI = [], SW = [], ad = []; for (let i = 0; i < N; i++) ad.push('d' + i);
    const M = (N - 1) * 2; for (let i = 0; i <= M; i++) { const z = i / 2, a = Math.min(N - 1, Math.floor(z)), f = z - a; for (let j = 0; j <= kes; j++) { const q = j / kes * 2 * PI; P.push(cos(q) * .30, sin(q) * .19, z); NN.push(cos(q), sin(q) * 1.4, 0); U.push(cos(q), z * .6); SI.push(a, Math.min(N - 1, a + 1), 0, 0); SW.push(1 - f, f, 0, 0); } }
    for (let i = 0; i < M; i++) for (let j = 0; j < kes; j++) { const a = i * (kes + 1) + j, b = a + kes + 1; I.push(a, a + 1, b, b, a + 1, b + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(NN, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setAttribute('skinIndex', new THREE.Uint8BufferAttribute(SI, 4)); g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(SW, 4)); g.setIndex(I); g.userData.kemik = ad;
    const uc = S.hamur([{ top: [0, 0, N - 1 + .18], r: [.60, .34, .56], renk: '#ff7f98' }, { top: [.24, .02, N - 1 + .52], r: [.30, .24, .28], cift: true, renk: '#ff8fa6' }], { k: .2, n: 14 });
    const kk = KUKLA.kur({ ad: 'vir_dil', kontur: 3.6, isl: .9, nefes: 0, parcalar: () => ad.map((a, i) => ({ ad: a, mil: [0, 0, i], g: i === 0 ? [{ g, renk: (x, y, z, nx, ny, nz, c) => c.set(ny > .55 && Math.abs(nx) < .55 ? '#ffa3b4' : '#f4607e'), tur: 'parlak' }] : i === N - 1 ? [{ g: uc, tur: 'parlak' }] : undefined })) });
    [kk.ag, kk.cizgi].forEach(m => { m.frustumCulled = false; }); const B = ad.map(a => kk.p[a]), X = ad.map(() => V(0, 0, 0)), M4 = new THREE.Matrix4(), T = V(), UP = V(0, 1, 0), sx = V(), sy = V();
    kk.grup.visible = false; let sars = 0, sv = 0, zt = 0;
    kk.X = X; kk.titre = k => { sv += k; };
    /* noktalar X[] dolunca kemikleri yerleştirir */
    kk.yaz = (kal = 1) => { for (let i = 0; i < N; i++) { T.copy(X[Math.min(N - 1, i + 1)]).sub(X[Math.max(0, i - 1)]); if (T.lengthSq() < 1e-6) T.set(0, 0, 1); T.normalize(); sx.copy(UP).cross(T); if (sx.lengthSq() < .01) sx.set(1, 0, 0); sx.normalize(); sy.copy(T).cross(sx); M4.makeBasis(sx, sy, T); B[i].position.copy(X[i]); B[i].quaternion.setFromRotationMatrix(M4); const k = i === N - 1 ? 1 : kal * (1 + .35 * Math.pow(i / N, 6)); B[i].scale.set(k, k, 1); } };
    /* a → b lastik; sark: ortası sarkar (u), boing titreşimi kendi yayında */
    kk.ger = (a, b, sark, dt, kal) => { zt += dt; sv += (-sars * 420 - sv * 7) * dt; sars += sv * dt; const n = kis(sars, -1, 1), dx = b.x - a.x, dz = b.z - a.z, L = Math.hypot(dx, dz) || 1, nx = dz / L, nz = -dx / L; for (let i = 0; i < N; i++) { const t = i / (N - 1), w = sin(PI * t), w3 = sin(3 * PI * t), y = n * (w * .55 + w3 * .25); X[i].set(a.x + dx * t + nx * y, a.y + (b.y - a.y) * t - sark * 4 * t * (1 - t) + n * w * .22, a.z + dz * t + nz * y); } kk.yaz(kal === undefined ? kis(1.25 - L * .055, .72, 1.2) : kal); };
    /* gövdeye yumak gibi dolan: k 0..1 ne kadarı dolandı, d.yon dönüş */
    kk.dolan = (m, r, h, k, faz) => { for (let i = 0; i < N; i++) { const t = i / (N - 1) * k, a = t * 2.6 * 2 * PI + faz, rr = r * (.86 + .20 * sin(PI * t)); X[i].set(m.x + sin(a) * rr, m.y + h * (.30 + .42 * t) + .1 * sin(a * 2), m.z + cos(a) * rr); } kk.yaz(1.15); };
    return kk;
  }

  /* ---------- sahne parçaları ---------- */
  let KG = null, MG = null;
  function kutuk() {
    if (!KG) { const L = [{ g: S.tombul([[.0, 0], [.98, 0], [.86, .16], [.76, .5], [.78, .92], [.84, 1.06], [.80, 1.12]], 20, { keskin: false }), renk: ['#5a3a34', '#8a5a40', '#a8744c'], tur: 'kabuk' }, { g: S.tombul([[.80, 1.10], [.74, 1.16], [.0, 1.17]], 22, { keskin: true }), renk: '#f2cf94', tur: 'boya' }];
      [.60, .40, .20].forEach(r => L.push({ g: S.halka(r, .022, { seg: 24, kes: 5 }), donme: [PI / 2, 0, 0], konum: [.03, 1.172, .02], renk: '#b87a48', cizgi: 0 }));
      for (let i = 0; i < 5; i++) { const a = i / 5 * 2 * PI + .4; L.push({ g: S.boru([[cos(a) * .66, .34, sin(a) * .66], [cos(a) * .98, .13, sin(a) * .98], [cos(a) * 1.28, .02, sin(a) * 1.28]], .22, .08, { kes: 7 }), renk: ['#5a3a34', '#8a5a40'], tur: 'kabuk' }); }
      [[.5, .7], [-2.2, .55], [2.4, .8]].forEach(([a, r]) => L.push({ g: S.top(.34 * r + .1, { y: .42, seg: 12 }), konum: [cos(a) * .74, 1.10, sin(a) * .74], renk: ['#4f9a4a', '#9ad85c'] }));
      [[1.9, .55, .20], [2.3, .34, .14], [-.4, .5, .17]].forEach(([a, y, r]) => L.push({ g: S.tombul([[0, -.02], [r, 0], [r * .8, r * .5], [0, r * .75]], 12), konum: [cos(a) * .84, y, sin(a) * .84], renk: ['#ff8a5a', '#ffc46a'], tur: 'parlak' }));
      L.push({ g: S.boru([[-.3, 1.1, -.2], [-.34, 1.4, -.22], [-.24, 1.6, -.2]], .05, .03, { kes: 6 }), renk: '#6fae4c' }, { g: S.yaprak(.26, .42, .8), konum: [-.24, 1.56, -.2], donme: [.5, .9, 0], renk: ['#5cbf4c', '#c4ee6a'], tur: 'yaprak' }, { g: S.yaprak(.22, .34, .8), konum: [-.25, 1.55, -.2], donme: [.6, -1.6, 0], renk: ['#5cbf4c', '#c4ee6a'], tur: 'yaprak' }); KG = S.birlestir(L); }
    return S.ag(KG, { kalin: 3.6 });
  }
  function mantar() {
    if (!MG) { const pr = [[.30, .88], [.84, .80], [.94, .94], [.84, 1.24], [.52, 1.50], [0, 1.60]], L = [{ g: S.tombul([[0, 0], [.46, 0], [.50, .24], [.38, .60], [.40, .95], [0, .98]], 16), renk: ['#e6c59c', '#fff6e0'] }, { g: S.halka(.44, .10, { kes: 7 }), donme: [PI / 2, 0, 0], konum: [0, .70, 0], renk: '#ffe9c4' }, { g: S.tombul(pr, 24), renk: ['#c4283c', '#ff4b4f', '#ff7a5c'], tur: 'parlak' }];
      [[0, 1.60, 0, .24]].concat([0, 1, 2, 3, 4, 5].map(i => { const a = i / 6 * 2 * PI + .5, ust = i % 2; return ust ? [sin(a) * .60, 1.45, cos(a) * .60, .17] : [sin(a) * .87, 1.17, cos(a) * .87, .19]; })).forEach(([x, y, z, r]) => { const n = V(x, (y - .95) * 1.1, z).normalize(); L.push({ g: S.top(r, { z: .34, seg: 12 }), M: new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromUnitVectors(V(0, 0, 1), n), V(1, 1, 1)), renk: '#fff4e2', cizgi: .5 }); }); MG = S.birlestir(L); }
    return S.ag(MG, { kalin: 3.4 });
  }
  function golet(R) { // suyun kendisi: tek düz ağ; kıyı lekesi + halkalar
    const g = new THREE.Group(), m = new THREE.Mesh(new THREE.CircleGeometry(R * 1.14, 48).rotateX(-PI / 2), MV.boya({ isl: 0, saydam: true, u: { uSu: S.uT, uSR: { value: R } }, desen: `float a=atan(p.z,p.x), q=length(p.xz)/uSR+.05*sin(a*5.+1.)+.03*sin(a*9.); if(q>1.1) discard; vec3 su=mix(R(38,120,132),R(92,190,176),smoothstep(.2,1.,q)+.25*(gr(p.xz*1.3+uSu*.25)-.5)); float hl=abs(fract(q*2.6-uSu*.22)-.5); su=mix(su,R(190,240,220),(1.-ks(.045,hl))*.55*smoothstep(1.,.3,q)); c=mix(su,R(96,74,82),ks(.93,q)); c=mix(c,R(222,250,232),(1.-ks(.022,abs(q-.92)))); duz=1.;` })); m.position.y = .035; m.renderOrder = -1; g.add(m);
    const L = []; [[-.62, .30, .55], [.66, .42, .44], [.55, -.55, .5], [-.5, -.6, .38], [-.05, .74, .34]].forEach(([x, z, r], i) => { const y = new THREE.SphereGeometry(1, 22, 8), p = y.attributes.position; for (let k = 0; k < p.count; k++) { const a = Math.atan2(p.getX(k), p.getZ(k)), c = Math.min(1, Math.abs(a) / .3); p.setX(k, p.getX(k) * (.35 + .65 * c)); p.setZ(k, p.getZ(k) * (.35 + .65 * c)); } L.push({ g: y, olcek: [r, .06, r], konum: [x * R, .09, z * R], donme: [0, i * 1.9, 0], renk: ['#2f9a5c', '#7fd46a'] }); if (i % 2 === 0) nilCicek(.62).forEach(e => { const T = new THREE.Matrix4().makeTranslation(x * R, .14, z * R); if (!e.M) e.M = new THREE.Matrix4().makeTranslation(...e.konum); e.M.premultiply(T); L.push(e); }); });
    g.add(S.ag(L, { kalin: 2.6 })); return g;
  }
  window.VIRAK = { kral, minik, dil, kutuk, mantar, golet, N };
})();
