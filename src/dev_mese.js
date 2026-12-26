/* Koruyucu Koca Meşe (MESE.olustur): yalnız görünüş ve hareket; karşılaşması dev_mese_2.js'te. Sahibi: k_mese.
   MESE.olustur(o) → h. o: {dugum:[0,1,4] yalnız bu düğümler görünür (verilmezse beşi de), golge:false}. Ön yüz +z; taban y=0; boy ≈12, en ≈12 birim (Feza 1). Her kare h.guncelle(dt,t) çağır; yüz ve yaylar için KUKLA.canlan da akmalı (oyunda kendiliğinden).
   h.grup · h.hedef(ad,{x,y,z}) yerel konum, yayla gider. ad: bas elL elR ayakL ayakR kalca (null verilirse pozun hedefine döner)
   h.poz(ad, sure?) sure: harekete ayrılan süre (sn), verilmezse pozun kendi süresi. h.pozAd, h.pozT (poz başlayalı geçen süre)
     dur · uyku · uyanis (esner, gerinir, kendisi dur'a geçer) · dinle (şaşkın, elini kulağına koyar) · yuru (yerinde adım; grup'u sen yürüt, h.yuruHiz=1)
     saldiri1 KÖK ADIMI: _hazir sağ kök ayağını kaldırır, _vur yere basar (yer: nokta 'vurus1')
     saldiri2 DAL SÜPÜRME: _hazir sol dalını yana açar, _vur önünü soldan sağa süpürür
     saldiri3 KÖK ÇAĞIRMA: _hazir iki dalını göğe kaldırır, _vur iki eliyle yere vurur (kökler oradan çıkar: 'vurus3')
       'saldiri1' yazarsan ikisini arka arkaya oynar: ilk %62 hazırlık, sonra vuruş (sure toplamdır, 1.9 sn)
     sersem (zayıf an: çöker, dalları yere serilir; dugum0-1 yere yakın) · uzanL / uzanR (o dalını Feza'nın önüne uzatır, düğümü yere iner) · comel (tacını eğer: dugum2-4 alçalır)
     gidik (gıdıklanır, kıkırdar) · hapsir (içine çeker, hapşırır, yapraklar uçar; 2.2 sn, hapşırık %52'de, sonra dur)
     hatirla · egil · sevin · kopru (dallarını ileri uzatıp köprü olur, 10. diyar)
   h.goz(k) 0 kapalı..1 iri açık (null: poza bırak) · h.bak(x,y,z) dünya noktasına bakar (bak() bırakır) · h.agiz(k) konuşurken 0..1 (null bırakır)
   h.sis(k) mor pırıltılı unutma sisi · h.isikla(k) altın hatırlama ışığı · h.fener(k) fener parlaklığı 0..1 (kendiliğinden 1) · h.silkele(g) taç ve dallar titrer (isabet alınca)
   h.dugum(i,k) sis düğümü: 1 düğümlü..0 çözülmüş (yumuşak geçer) · h.dugumVur(i) düğüm parlayıp titrer · h.dugumSay = 5
   h.nokta(ad, hedefVektör?) → dünya konumu: dugum0 (sol dal) dugum1 (sağ dal) dugum2 (tacın solu) dugum3 (tacın sağı) dugum4 (alnının üstü) bas yuz agiz burun tac sakal gogus elL elR ayakL ayakR omuzL omuzR dirsekL dirsekR vurus1 vurus3
   h.parca: kuklanın kemikleri (bas, tac, fener0.., kus0..) · h.kk kukla · h.sifirla() · h.bosalt() */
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
  const V = (x, y, z) => new THREE.Vector3(x, y, z), C = r => new THREE.Color(r), PI = Math.PI, kis = MV.kis, yum = (a, b, x) => { x = kis((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
  const REN = { kabuk: '#9a6a45', koyu: '#74492f', acik: '#b98556', yuz: '#c4925f', burun: '#cf9566', yosun: '#86bd48', yosun2: '#5f9a3c', yosun3: '#b4d862', altin: '#ffcf55', altin2: '#c98a24' };
  const YAP = ['#2f8a3c', '#46a23e', '#62b540', '#86c945', '#b3d94c', '#f0c64a'].map(C);
  /* dinlenme yerleri */
  const KAL = V(0, 2.0, 0), ORT = V(0, 3.9, 0), BAS = V(0, 5.9, 0), OMUZ = V(1.7, 4.7, .1), DIR = V(3.35, 3.75, .3), EL = V(4.35, 2.35, 1.7), BUT = V(.95, 2.3, 0), AYAK = V(1.75, .55, .75);
  const NN = n => MV.pc ? n : Math.round(n * .8), Y1 = [1, -1];
  const DUG = [{ b: 'dirsekL', y: [3.95, 3.75, 1.35], r: .62 }, { b: 'dirsekR', y: [-3.95, 3.75, 1.35], r: .62 }, { b: 'tacL', y: [3.8, 8.95, 1.4], r: .74 }, { b: 'tacR', y: [-3.8, 9.05, 1.4], r: .74 }, { b: 'tac', y: [.1, 10.0, 1.45], r: .70 }];
  const FEN = [[2.45, 8.15, 1.15, .75, 'tacL', .40], [-2.5, 8.2, 1.15, .95, 'tacR', .42], [4.0, 7.45, .7, .85, 'tacL', .38], [-4.1, 7.5, .7, .6, 'tacR', .36], [5.3, 7.5, -.2, .7, 'tacL', .33], [-5.3, 7.5, -.2, .9, 'tacR', .34]];
  const KUS = [[1.95, 10.55, .35, 'tac', '#4fb4ea', '#ffe9b0', .55], [-1.75, 10.85, .15, 'tac', '#ffcb3f', '#fff3cf', .6], [-4.75, 9.15, -.3, 'tacR', '#ff8d6b', '#ffe6cf', .5]];

  /* kemik ağırlığı: f(x,y,z) → {ad: pay} */
  function agirlik(g, adlar, f) { const p = g.attributes.position, n = p.count, I = new Uint8Array(n * 4), W = new Float32Array(n * 4); for (let i = 0; i < n; i++) { const w = f(p.getX(i), p.getY(i), p.getZ(i)); for (let j = 0; j < Math.min(4, adlar.length); j++) { I[i * 4 + j] = j; W[i * 4 + j] = w[j] || 0; } } g.setAttribute('skinIndex', new THREE.BufferAttribute(I, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(W, 4)); g.userData.kemik = adlar; return g; }
  /* aynalı eş (x → -x), kemik adları L → R */
  function ayna(g) { const y = g.clone(); ['position', 'normal'].forEach(a => { const p = y.attributes[a]; for (let i = 0; i < p.count; i++) p.setX(i, -p.getX(i)); }); if (y.attributes.dn) y.deleteAttribute('dn'); const X = y.index.array; for (let i = 0; i < X.length; i += 3) { const t = X[i]; X[i] = X[i + 1]; X[i + 1] = t; } y.userData = { kemik: (g.userData.kemik || []).map(a => a.replace(/L$/, 'R')) }; return y; }
  const iki = (g, e) => [Object.assign({ g }, e), Object.assign({ g: ayna(g) }, e)];
  /* meşe yaprakları: verilen yüzeye serpilir; dıştaki kiremit gibi, güneşe bakanı açık renkli */
  function yapraklar(yuzey, say, boy, R, o = {}) {
    const p = yuzey.attributes.position, nr = yuzey.attributes.normal, X = yuzey.index.array, si = yuzey.attributes.skinIndex, sw = yuzey.attributes.skinWeight, A = [], a = V(), b = V(), c = V(), e = V(), n = V(), d = V(), s = V(), q = V(), k = C('#fff'); let top = 0;
    for (let i = 0; i < X.length; i += 3) { a.fromBufferAttribute(p, X[i]); b.fromBufferAttribute(p, X[i + 1]); c.fromBufferAttribute(p, X[i + 2]); n.fromBufferAttribute(nr, X[i]); const gor = n.z * .62 + n.y * .78 < -.35 ? .12 : 1; top += b.sub(a).cross(c.sub(a)).length() * gor; A.push(top); }
    const T = [0, .20, .34, .55, .70, .88, 1], G = [.03, .30, .16, .40, .22, .27, .02], P = [], N = [], U = [], K = [], I = [], SI = [], SW = [];
    for (let y = 0; y < say; y++) {
      const h = (y + R()) / say * top; let lo = 0, hi = A.length - 1; while (lo < hi) { const m = lo + hi >> 1; A[m] < h ? lo = m + 1 : hi = m; } const i0 = X[lo * 3], i1 = X[lo * 3 + 1], i2 = X[lo * 3 + 2]; let u = R(), v = R(); if (u + v > 1) { u = 1 - u; v = 1 - v; }
      q.fromBufferAttribute(p, i0); e.fromBufferAttribute(p, i1).sub(q).multiplyScalar(u); a.fromBufferAttribute(p, i2).sub(q).multiplyScalar(v); q.add(e).add(a); n.fromBufferAttribute(nr, i0);
      d.set((R() - .5) * 1.5, -.85, .55 + (R() - .5)).addScaledVector(n, -d.dot(n)); if (d.lengthSq() < .05) d.set(n.y, -n.x, .2); d.normalize(); s.crossVectors(d, n).normalize(); const L = boy * (.75 + R() * .6), kal = .30 + R() * .35, t0 = P.length / 3;
      const is = kis((q.y - (o.y0 ?? 6.5)) / (o.yb ?? 5) * .55 + n.y * .38 + (R() - .5) * .55 + .12, 0, .999), ci = is * 4; k.copy(YAP[Math.floor(ci)]).lerp(YAP[Math.floor(ci) + 1], ci % 1); if (R() < .05) k.copy(YAP[5]);
      T.forEach((t, j) => [-1, 0, 1].forEach(w => { const g = G[j] * L * 1.05 * w, yk = kal * Math.sin(t * 1.9) * L * .8 + (w ? .07 * L : 0) + .03; P.push(q.x + d.x * (t - .35) * L + s.x * g + n.x * yk, q.y + d.y * (t - .35) * L + s.y * g + n.y * yk, q.z + d.z * (t - .35) * L + s.z * g + n.z * yk); const bn = a.copy(n).addScaledVector(d, .35 * (t - .5)).addScaledVector(s, w * .28).normalize(); N.push(bn.x, bn.y, bn.z); U.push(w * .95, t); K.push(k.r, k.g, k.b); for (let m = 0; m < 4; m++) { SI.push(si ? si.getComponent(i0, m) : 0); SW.push(sw ? sw.getComponent(i0, m) : m ? 0 : 1); } }));
      for (let j = 0; j < T.length - 1; j++) for (let w = 0; w < 2; w++) { const m = t0 + j * 3 + w; I.push(m, m + 1, m + 3, m + 1, m + 4, m + 3); }
    }
    const g = new THREE.BufferGeometry(), f = (x, n) => new THREE.Float32BufferAttribute(x, n); g.setAttribute('position', f(P, 3)); g.setAttribute('normal', f(N, 3)); g.setAttribute('uv', f(U, 2)); g.setAttribute('color', f(K, 3)); g.setAttribute('skinIndex', new THREE.Uint8BufferAttribute(SI, 4)); g.setAttribute('skinWeight', f(SW, 4)); g.setIndex(I); g.userData.kemik = yuzey.userData.kemik;
    a.fromBufferAttribute(g.attributes.position, 0); b.fromBufferAttribute(g.attributes.position, 3).sub(a); c.fromBufferAttribute(g.attributes.position, 1).sub(a); if (b.cross(c).dot(n.fromBufferAttribute(g.attributes.normal, 0)) < 0) for (let i = 0; i < I.length; i += 3) { const t = g.index.array[i]; g.index.array[i] = g.index.array[i + 1]; g.index.array[i + 1] = t; } return g;
  }

  function parcalar() {
    const P = [], R = MV.rasgele(4711), r = REN, on = (x, y, z) => yum(.2, 1.1, z) * yum(4.4, 5.0, y) * (1 - yum(7.1, 7.7, y)) * (1 - yum(1.2, 1.8, Math.abs(x)));
    /* gövde ve yüz tek yumuşak parça; kabuk olukları gerçek kabartma */
    const gov = SEKIL.hamur([
      { top: [0, 2.0, 0], r: [1.75, 1.15, 1.45], renk: r.koyu }, { kap: [[0, 2.4, 0], [0, 5.6, -.05]], r0: 1.55, r1: 1.75, renk: r.kabuk }, { top: [0, 6.15, 0], r: [1.98, 1.75, 1.62], renk: r.kabuk }, { kap: [[0, 6.6, -.35], [0, 8.6, -1.1]], r0: 1.5, r1: 1.1, renk: r.kabuk },
      { top: [1.55, 4.75, .05], r: [.95, .85, .85], renk: r.kabuk, cift: true }, { kap: [[1.0, 7.0, -.3], [2.3, 8.3, -.7]], r0: .8, r1: .55, renk: r.koyu, cift: true },
      { top: [.86, 5.55, 1.22], r: [.62, .50, .50], renk: r.yuz, cift: true }, { top: [.74, 7.18, .74], r: [.82, .28, .42], don: [-.5, 0, -.22], renk: r.acik, cift: true }, { top: [0, 5.0, 1.15], r: [1.05, .62, .72], renk: r.yuz }, { top: [0, 6.1, 1.2], r: [.3, .5, .42], renk: r.yuz, k: .3 },
      { boya: true, top: [0, 6.0, 1.7], r: [1.42, 1.25, .9], renk: r.yuz, sert: .05 },
      { top: [0, 5.72, 1.98], r: [.50, .42, .46], renk: r.burun, k: .2 }, { top: [.34, 5.62, 1.82], r: [.27, .25, .27], renk: r.burun, k: .14, cift: true }
    ], { k: .5, n: NN(46), f: (e, x, y, z) => { const a = Math.atan2(x, z), m = 1 - on(x, y, z); return e * .92 + m * (.075 * Math.sin(a * 10 + 1.4 * Math.sin(y * .9) + .6 * Math.sin(y * 2.3 + a * 3)) + .03 * Math.sin(a * 23 + y * 1.1)); } });
    { const p = gov.attributes.position, u = gov.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, Math.atan2(p.getX(i), p.getZ(i)) * 1.8, p.getY(i)); }
    agirlik(gov, ['t0', 't1', 'bas'], (x, y) => { const a = yum(2.1, 3.7, y), b = yum(3.9, 5.2, y); return [1 - a, a * (1 - b), a * b]; });
    P.push({ ad: 't0', mil: KAL.toArray() }, { ad: 't1', mil: ORT.toArray() }, { ad: 'bas', mil: BAS.toArray(), g: [{ g: gov, tur: 'kabuk' }] });
    /* yosun kaşlar, bıyık, sakal: üst üste binen yumuşak tutamlar */
    const bas = P[2].g;
    Y1.forEach((s, i) => bas.push({ g: SEKIL.hamur([{ top: [.28 * s, 7.30, 1.46], r: [.24, .17, .20] }, { top: [.60 * s, 7.36, 1.44], r: [.32, .20, .22] }, { top: [.97 * s, 7.24, 1.32], r: [.30, .19, .22] }, { top: [1.28 * s, 6.98, 1.18], r: [.24, .16, .2] }, { kap: [[1.30 * s, 6.98, 1.2], [1.58 * s, 6.70, 1.12]], r0: .15, r1: .05 }].map((t, j) => Object.assign(t, { renk: j % 2 ? r.yosun3 : r.yosun, kemik: 'kas' + i })), { k: .16, n: NN(18) }), tur: 'boya', cizgi: .8 }));
    const sak = SEKIL.hamur([
      { top: [0, 4.10, 1.62], r: [1.05, .46, .55], renk: r.yosun }, { top: [1.05, 4.75, 1.18], r: [.45, .62, .45], renk: r.yosun2, cift: true }, { kap: [[1.30, 5.3, .95], [1.15, 4.8, 1.1]], r0: .22, r1: .36, renk: r.yosun2, cift: true },
      ...[[0, 1.75, .50, 0], [.52, 2.1, .44, 1], [-.50, 2.25, .44, 1], [.98, 2.75, .36, 2], [-1.0, 2.6, .37, 2], [1.36, 3.55, .27, 0], [-1.38, 3.45, .27, 0]].map(([x, y, q, c]) => ({ kap: [[x * .85, 3.95, 1.72 - Math.abs(x) * .25], [x * 1.05, y, 1.98 - Math.abs(x) * .28]], r0: q, r1: q * .26, renk: [r.yosun3, r.yosun, r.yosun2][c] })),
      ...[[.26, 2.9, .30], [-.28, 2.95, .30], [.75, 3.4, .27], [-.76, 3.4, .27]].map(([x, y, q]) => ({ kap: [[x, 3.95, 2.02 - Math.abs(x) * .2], [x * 1.1, y, 2.26 - Math.abs(x) * .3]], r0: q, r1: q * .3, renk: r.yosun3 }))
    ], { k: .13, n: NN(38), gecis: .8 });
    agirlik(sak, ['bas', 'sakal', 'sakalU'], (x, y) => { const a = yum(4.9, 4.1, y) , b = yum(3.6, 2.3, y); return [1 - a, a * (1 - b), a * b]; });
    P.push({ ad: 'sakal', ust: 'bas', mil: [0, 4.6, 1.6], yay: { sert: 60, sonum: 7, uc: [0, -1.6, .2], sallan: .035, hiz: 1.3 }, g: [{ g: sak, tur: 'boya' }, { g: SEKIL.hamur([{ kap: [[.15, 5.36, 2.14], [.62, 5.24, 2.02]], r0: .15, r1: .19 }, { kap: [[.62, 5.24, 2.02], [1.18, 5.14, 1.66]], r0: .19, r1: .13 }, { kap: [[1.18, 5.14, 1.66], [1.52, 5.42, 1.42]], r0: .13, r1: .04 }].map(t => Object.assign(t, { renk: r.yosun3, kemik: 'bas', tekKemik: true, cift: true })), { k: .12, n: NN(24) }), tur: 'boya', cizgi: .8 },
      ...[[.5, 2.75, 2.28, '#fff2b8'], [-.35, 3.25, 2.42, '#ffd0e4'], [-.85, 3.0, 2.02, '#fff2b8']].map(q => ({ g: cicek(q[3]), konum: [q[0], q[1], q[2]], donme: [.9, 0, 0], olcek: .24, tur: 'boya', cizgi: .5 }))] }, { ad: 'sakalU', ust: 'sakal', mil: [0, 3.2, 1.9], yay: { sert: 40, sonum: 5, uc: [0, -1.3, .1], sallan: .06, hiz: 1.6 } });
    /* taç: üç salınan öbek, üstüne yapraklar; dallar öbeklere girer */
    const B = [[0, 9.5, -1.4, 2.05, 'tac'], [1.75, 9.5, -1.0, 1.6, 'tac'], [-1.85, 9.6, -1.1, 1.65, 'tac'], [.35, 10.9, -1.7, 1.45, 'tac'], [-1.0, 10.7, -1.9, 1.35, 'tac'], [0, 8.8, -2.9, 1.7, 'tac'], [3.35, 9.1, -.9, 1.5, 'tacL'], [-3.4, 9.2, -.8, 1.45, 'tacR'], [4.75, 8.3, -.8, 1.2, 'tacL'], [-4.8, 8.35, -.8, 1.25, 'tacR'], [2.6, 10.3, -1.6, 1.15, 'tacL'], [-2.9, 10.3, -1.5, 1.1, 'tacR'], [2.6, 8.2, -2.5, 1.5, 'tacL'], [-2.6, 8.2, -2.5, 1.5, 'tacR'], [.95, 8.75, .15, .82, 'tac'], [-.95, 8.85, .15, .85, 'tac'], [0, 9.1, .3, .8, 'tac'], [2.25, 8.65, .25, .85, 'tacL'], [-2.3, 8.7, .25, .85, 'tacR']];
    const tac = SEKIL.hamur(B.map((b, i) => ({ top: [b[0], b[1], b[2]], r: [b[3], b[3] * .86, b[3]], renk: i % 3 ? '#2f7d3a' : '#28703a', kemik: b[4] })), { k: .30, n: NN(26) });
    P.push({ ad: 'tac', ust: 'bas', mil: [0, 7.6, -.6], yay: { sert: 70, sonum: 6, uc: [0, 2.4, 0], sallan: .022, hiz: 1.1, guc: .7 }, g: [{ g: tac, tur: 'kumas' }, { g: yapraklar(tac, MV.pc ? 1150 : 640, MV.pc ? .86 : 1.05, R), tur: 'yaprak', cizgi: 0 }] });
    Y1.forEach((s, i) => { const a = i ? 'R' : 'L'; P.push({ ad: 'tac' + a, ust: 'tac', mil: [1.9 * s, 8.3, -.7], yay: { sert: 55, sonum: 5, uc: [2.4 * s, .5, 0], sallan: .04, hiz: 1.35 + i * .2 }, g: [{ g: SEKIL.boru([[1.7 * s, 7.8, -.5], [2.9 * s, 8.0, .25], [4.0 * s, 7.75, .35], [5.25 * s, 7.75, -.15]], .50, .13, { seg: 12 }), renk: r.koyu, tur: 'kabuk' }, { g: SEKIL.boru([[3.0 * s, 8.0, .25], [3.35 * s, 8.5, .75], [3.75 * s, 8.65, 1.0]], .24, .10, { seg: 7, kes: 7 }), renk: r.kabuk, tur: 'kabuk' }] }); });
    /* fenerler */
    FEN.forEach((f, i) => { const q = f[5], y = -f[3]; P.push({ ad: 'fener' + i, ust: f[4], mil: [f[0], f[1], f[2]], yerel: true, yay: { sert: 34, sonum: 2.6, uc: [0, -1.1, 0], sallan: .07, hiz: 1.5 + i * .13 }, g: [
      { g: SEKIL.boru([[0, .25, -.1], [0, y * .5, 0], [0, y, 0]], .035, .035, { seg: 4, kes: 5 }), renk: '#6b4326', tur: 'boya', cizgi: .5 }, { g: SEKIL.tombul([[0, -1.05], [.55, -.9], [.92, -.35], [.86, .3], [.5, .72], [0, .8]], 12), konum: [0, y - q, 0], olcek: q, renk: ['#ff9a2e', '#ffd257', '#fff6c0', '#ffd968'], tur: 'isik', cizgi: 1 },
      { g: SEKIL.tombul([[0, .62], [.72, .62], [.62, .85], [.25, 1.12], [0, 1.2]], 10), konum: [0, y - q, 0], olcek: q, renk: [r.altin2, r.altin], tur: 'metal', cizgi: .8 }, { g: SEKIL.halka(.93, .075, { seg: 14, kes: 5 }), konum: [0, y - q * 1.15, 0], donme: [PI / 2, 0, 0], olcek: q, renk: r.altin, tur: 'metal', cizgi: .5 }, { g: SEKIL.koni(.24, .5, { kes: 7, seg: 3 }), konum: [0, y - q * 1.95, 0], donme: [PI, 0, 0], olcek: q, renk: r.altin, tur: 'metal', cizgi: .5 }] }); });
    /* yuvalar ve tombul kuşlar */
    KUS.forEach((k, i) => { const q = k[6], K = (x, y, z) => [k[0] + x * q, k[1] + y * q, k[2] + z * q]; P.push({ ad: 'yuva' + i, ust: k[3], mil: K(0, 0, 0), g: [{ g: SEKIL.tombul([[0, -.45], [.75, -.38], [1.18, .05], [1.12, .30], [.85, .22], [.6, .0], [0, -.05]], 14), konum: K(0, 0, 0), olcek: q, renk: ['#6e4426', '#b57d43', '#d9a860'], tur: 'tahta' }, ...[0, 1, 2, 3, 4].map(j => ({ g: SEKIL.boru([[-.5, 0, 0], [0, .10, .05], [.5, -.02, 0]], .05, .03, { seg: 4, kes: 5 }), konum: K(Math.sin(j * 1.3) * 1.08, .22, Math.cos(j * 1.3) * 1.08), donme: [0, j * 1.3, (j % 2 ? .3 : -.3)], olcek: q, renk: '#e0b46e', tur: 'boya', cizgi: .5 }))] },
      { ad: 'kus' + i, ust: 'yuva' + i, mil: K(0, .1, 0), g: [{ g: SEKIL.hamur([{ top: [0, .45, 0], r: [.62, .58, .62], renk: k[4] }, { top: [0, 1.0, .10], r: [.50, .46, .48], renk: k[4] }, { boya: true, top: [0, .45, .55], r: [.42, .50, .4], renk: k[5], sert: .8 }, { kap: [[0, .45, -.5], [0, .75, -1.05]], r0: .24, r1: .12, renk: k[4] }, { top: [.60, .50, -.05], r: [.16, .34, .40], renk: k[4], cift: true }], { k: .14, n: NN(14) }), konum: K(0, 0, 0), olcek: q, tur: 'boya' }, { g: SEKIL.koni(.13, .30, { kes: 7, seg: 3 }), konum: K(0, .95, .52), donme: [1.45, 0, 0], olcek: q, renk: '#ff9d2e', tur: 'parlak', cizgi: .6 },
        { g: SEKIL.top(.115, { seg: 8 }), konum: K(.24, 1.12, .47), olcek: q, renk: '#20112e', tur: 'duz', cizgi: 0, cift: false }, { g: SEKIL.top(.115, { seg: 8 }), konum: K(-.24, 1.12, .47), olcek: q, renk: '#20112e', tur: 'duz', cizgi: 0 }, { g: SEKIL.top(.045, { seg: 6 }), konum: K(.27, 1.17, .57), olcek: q, renk: '#ffffff', tur: 'duz', cizgi: 0 }, { g: SEKIL.top(.045, { seg: 6 }), konum: K(-.21, 1.17, .57), olcek: q, renk: '#ffffff', tur: 'duz', cizgi: 0 }, { g: SEKIL.yaprak(.22, .42, .9, { seg: 4, kes: 5 }), konum: K(0, 1.4, .05), donme: [-.5, 0, 0], olcek: q, renk: k[4], tur: 'boya', cizgi: .5 }] }); });
    /* kollar: kalın dal, budaklar, yaprak ve yosun; eller dal parmaklı */
    const kol = SEKIL.boru([[1.2, 4.95, .0], OMUZ, [2.5, 4.35, .15], DIR, [3.9, 3.05, .95], EL], .6, .4, { seg: 20, kes: 11, uc: .03, r: t => .82 - .40 * Math.pow(t, .7) + .07 * Math.exp(-Math.pow((t - .56) / .07, 2)) + .03 * Math.sin(t * 34) });
    const yol = DIR.clone().sub(OMUZ).normalize(), yol2 = EL.clone().sub(DIR).normalize(), kf = (x, y, z) => { const a = yum(-.65, .65, (x - DIR.x) * (yol.x + yol2.x) / 2 + (y - DIR.y) * (yol.y + yol2.y) / 2 + (z - DIR.z) * (yol.z + yol2.z) / 2), b = yum(-.45, .15, (x - EL.x) * yol2.x + (y - EL.y) * yol2.y + (z - EL.z) * yol2.z); return [1 - a, a * (1 - b), a * b]; }; agirlik(kol, ['omuzL', 'dirsekL', 'elL'], kf);
    const yosK = agirlik(SEKIL.hamur([{ top: [1.95, 5.30, .1], r: [.85, .34, .72], don: [0, 0, -.45], renk: r.yosun }, { top: [1.6, 5.05, .72], r: [.30, .42, .22], renk: r.yosun2 }, { top: [2.35, 4.85, .68], r: [.24, .44, .2], renk: r.yosun2 }, { top: [3.45, 4.25, .3], r: [.42, .22, .40], don: [0, 0, -.5], renk: r.yosun3 }, { kap: [[3.0, 3.7, .75], [3.0, 2.95, .8]], r0: .16, r1: .04, renk: r.yosun2 }, { kap: [[2.7, 3.95, .7], [2.72, 3.4, .75]], r0: .14, r1: .04, renk: r.yosun }], { k: .16, n: NN(22) }), ['omuzL', 'dirsekL', 'elL'], kf);
    const tut = agirlik(SEKIL.hamur([{ top: [2.15, 5.65, -.35], r: .62 }, { top: [2.75, 5.35, -.45], r: .46 }, { top: [1.7, 5.85, -.55], r: .5 }, { top: [3.75, 4.35, -.15], r: .36 }].map(t => Object.assign(t, { renk: '#2f7d3a' })), { k: .2, n: NN(13) }), ['omuzL', 'dirsekL', 'elL'], kf);
    const av = SEKIL.hamur([{ top: [EL.x, EL.y, EL.z + .18], r: [.58, .42, .56], renk: r.kabuk }, { top: [EL.x, EL.y + .05, EL.z - .25], r: .42, renk: r.kabuk }, { kap: [[EL.x - .42, EL.y, EL.z + .1], [EL.x - .85, EL.y - .08, EL.z + .55]], r0: .22, r1: .13, renk: r.acik }], { k: .2, n: NN(15) }); agirlik(av, ['elL'], () => [1]);
    const par = SEKIL.hamur([[-.34, 0, .95], [.02, .04, 1.10], [.38, 0, .92]].flatMap(([x, y, z]) => [{ kap: [[EL.x + x * .9, EL.y, EL.z + .45], [EL.x + x * 1.25, EL.y + .06, EL.z + z]], r0: .21, r1: .18, renk: r.kabuk }, { kap: [[EL.x + x * 1.25, EL.y + .06, EL.z + z], [EL.x + x * 1.35, EL.y - .22, EL.z + z + .42]], r0: .18, r1: .09, renk: r.acik }]), { k: .07, n: NN(18) }); agirlik(par, ['parmakL'], () => [1]);
    const omz = [...iki(kol, { tur: 'kabuk', renk: r.kabuk }), ...iki(yosK, { tur: 'boya' }), ...iki(tut, { tur: 'boya' }), ...iki(yapraklar(tut, MV.pc ? 90 : 60, .62, R, { y0: 4, yb: 3 }), { tur: 'yaprak', cizgi: 0 }), ...iki(av, { tur: 'kabuk' }), ...iki(par, { tur: 'kabuk' })];
    /* mantarlar sağ omuzda, minik filiz sol elde */
    const man = (x, y, z, b, c) => [{ g: SEKIL.tombul([[.0, 0], [.2, .02], [.15, .35], [.13, .6], [0, .62]], 9), konum: [x, y, z], olcek: b, renk: '#fff0d2', tur: 'boya' }, { g: SEKIL.tombul([[0, .50], [.42, .46], [.55, .58], [.42, .85], [.18, 1.0], [0, 1.02]], 12), konum: [x, y, z], olcek: b, renk: c, tur: 'parlak' }, ...[[.22, .92, .18], [-.2, .92, .2], [0, .82, .42]].map(q => ({ g: SEKIL.top(.085, { seg: 7, y: .6 }), konum: [x + q[0] * b, y + q[1] * b, z + q[2] * b], olcek: b, renk: '#fff8e4', tur: 'duz', cizgi: 0 }))];
    Y1.forEach((s, i) => { const a = i ? 'R' : 'L', m = v => [v.x * s, v.y, v.z]; P.push({ ad: 'omuz' + a, mil: m(OMUZ), g: i ? [...man(-2.0, 5.5, .45, .8, ['#ff9a5a', '#ff6f5e']), ...man(-2.55, 5.2, .5, .55, ['#ffb65a', '#ff8a4e'])] : omz }, { ad: 'dirsek' + a, mil: m(DIR) }, { ad: 'el' + a, mil: m(EL) }, { ad: 'parmak' + a, ust: 'el' + a, mil: [EL.x * s, EL.y, EL.z + .45] }); });
    /* kök ayaklar */
    const bac = agirlik(SEKIL.boru([[.75, 2.75, -.05], BUT, [1.45, 1.45, .3], AYAK, [1.78, .30, .85]], 1, .8, { seg: 12, kes: 12, uc: .04, r: t => 1.02 - .30 * Math.sin(PI * Math.min(1, t * 1.15)) - .06 * t + .03 * Math.sin(t * 25) }), ['butL', 'ayakL'], (x, y) => { const a = yum(1.85, .95, y); return [1 - a, a]; });
    const kok = [[.15, 1.75, .30], [.75, 1.55, .26], [-.50, 1.55, .27], [1.55, 1.45, .25], [2.6, 1.25, .24], [-2.2, 1.15, .22]].map(([a, L, q], i) => { const d = V(Math.sin(a), 0, Math.cos(a)), y = V(d.z, 0, -d.x), s = i % 2 ? .22 : -.22, N = (t, h, k) => [AYAK.x + d.x * L * t + y.x * k, h, AYAK.z + d.z * L * t + y.z * k]; return agirlik(SEKIL.boru([N(.05, .75, 0), N(.42, .52, s * .3), N(.75, .22, s), N(1.02, .16, s * .4), N(1.25, .22, -s * .6)], q * 1.45, q * .35, { seg: 10, kes: 8 }), ['ayakL'], () => [1]); });
    const but = [...iki(bac, { tur: 'kabuk', renk: [r.koyu, r.kabuk] }), ...kok.flatMap(g => iki(g, { tur: 'kabuk', renk: r.kabuk })), ...iki(agirlik(SEKIL.hamur([{ top: [1.8, .95, 1.15], r: [.62, .26, .42], don: [.6, 0, 0], renk: r.yosun }, { top: [2.35, .72, 1.05], r: [.34, .2, .3], renk: r.yosun3 }, { top: [1.2, .72, 1.2], r: [.3, .18, .28], renk: r.yosun2 }], { k: .15, n: NN(16) }), ['ayakL'], () => [1]), { tur: 'boya' })];
    Y1.forEach((s, i) => { const a = i ? 'R' : 'L'; P.push({ ad: 'but' + a, mil: [BUT.x * s, BUT.y, BUT.z], g: i ? undefined : but }, { ad: 'ayak' + a, mil: [AYAK.x * s, AYAK.y, AYAK.z], g: i ? undefined : man(2.55, .62, .9, .62, ['#ffb65a', '#ff8a4e']) }); });
    P.forEach(p => { if (!p.g) delete p.g; }); return P;
  }
  function cicek(renk) { const L = []; for (let i = 0; i < 5; i++) L.push({ top: [Math.sin(i * 1.2566) * .55, 0, Math.cos(i * 1.2566) * .55], r: [.38, .18, .38], renk }); L.push({ top: [0, .12, 0], r: [.28, .2, .28], renk: '#ffb52e' }); return SEKIL.hamur(L, { k: .06, n: NN(12), golge: .4 }); }

  /* ikinci dereceden yay: ağırlık ve sarkma hissi */
  const a1 = V(), a2 = V(), a3 = V(), a4 = V(), t1 = V(), c0 = V(), c1 = V(), c2 = V(), c3 = V(), YUK = V(0, 1, 0), q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), QB = new THREE.Quaternion(), e1 = new THREE.Euler(), m1 = new THREE.Matrix4(), m2 = new THREE.Matrix4(), m3 = new THREE.Matrix4(), TEK = V(1, 1, 1);
  class Yay3 { constructor(v, f, s) { this.p = v.clone(); this.h = v.clone(); this.v = V(); this.f = f; this.s = s; }
    adim(dt, kat) { const w = this.f * (kat || 1) * 2 * PI, n = Math.max(1, Math.ceil(dt * w / .5)), d = dt / n; for (let i = 0; i < n; i++) { this.v.addScaledVector(a1.copy(this.h).sub(this.p), w * w * d).multiplyScalar(Math.exp(-2 * this.s * w * d)); this.p.addScaledVector(this.v, d); } } }
  class Yay1 { constructor(x, f, s) { this.p = this.h = x; this.v = 0; this.f = f; this.s = s; } adim(dt) { const w = this.f * 2 * PI, n = Math.max(1, Math.ceil(dt * w / .5)), d = dt / n; for (let i = 0; i < n; i++) { this.v = (this.v + (this.h - this.p) * w * w * d) * Math.exp(-2 * this.s * w * d); this.p += this.v * d; } } }
  function bez(o, t) { const u = 1 - t; return o.set(0, 0, 0).addScaledVector(c0, u * u * u).addScaledVector(c1, 3 * u * u * t).addScaledVector(c2, 3 * u * t * t).addScaledVector(c3, t * t * t); }
  function bezT(o, t) { const u = 1 - t; return o.set(0, 0, 0).addScaledVector(c0, -3 * u * u).addScaledVector(c1, 3 * u * u - 6 * u * t).addScaledVector(c2, 6 * u * t - 3 * t * t).addScaledVector(c3, 3 * t * t).normalize(); }

  /* ---------- pozlar ----------  kl: kalça kayması · b: baş yeri · d: baş dönüşü [öne, yana dön, yana yat] · L R: eller · aL aR: ayaklar · eL eR: el bileği · pr: parmak kıvrımı · tc: taç kabarması · f: hız (Hz) · nf: nefes · hal/kap/kirp/ag/gul/kas/mut: yüz */
  const DUR = { kl: [0, 0, 0], b: [0, 5.9, .05], d: [-.14, 0, 0], L: [4.3, 2.35, 1.75], R: [-4.3, 2.35, 1.75], aL: AYAK.toArray(), aR: [-AYAK.x, AYAK.y, AYAK.z], eL: 0, eR: 0, pr: .25, tc: 0, f: 1.4, nf: 1, hal: 'dur', kap: .48, gul: .8, kas: .35 };
  const p_ = (o, u) => Object.assign({}, u || DUR, o);
  const POZ = {
    dur: DUR,
    uyku: p_({ kl: [0, -.75, 0], b: [.12, 4.75, .55], d: [-.06, .05, .13], L: [4.0, .75, 2.5], R: [-4.0, .75, 2.4], pr: .5, tc: -.05, f: .7, nf: 2.2, kap: .6, kirp: 1, ag: .16, gul: .5 }),
    uyanis: { sure: 3.6, adim: [[0, p_({ kl: [0, -.5, 0], b: [0, 5.0, .4], d: [-.05, 0, -.06], L: [4.1, .9, 2.4], R: [-4.1, .9, 2.4], f: 1.2, kap: .5, kas: .6, ag: 0 })], [.22, p_({ b: [0, 6.25, -.35], d: [-.34, 0, .05], L: [5.4, 8.0, .9], R: [-5.4, 8.2, .9], eL: -.8, eR: -.8, pr: -.3, tc: .07, f: 1.0, kap: .6, kirp: .85, ag: .95, gul: .2, kas: .8 })], [.66, p_({ kap: 0, sas: .5, kas: .9, ag: .2, f: 1.5 })], [1, 'dur']] },
    dinle: p_({ b: [-.35, 5.95, .35], d: [-.12, -.12, .17], R: [-2.75, 6.1, 1.7], eR: -.9, L: [4.0, 2.7, 2.0], pr: .1, f: 1.5, kap: 0, sas: .55, kas: .9, ag: .22, gul: .3 }),
    yuru: p_({ yuru: true, f: 2.2 }),
    saldiri1_hazir: p_({ kl: [.55, .05, -.1], b: [.75, 6.05, -.45], d: [-.22, -.08, -.12], aR: [-2.2, 4.0, 3.1], L: [5.0, 3.6, .6], R: [-4.8, 4.9, .3], pr: 0, f: 1.7, kap: 0, kas: .8, ag: .35, gul: .6 }),
    saldiri1_vur: p_({ kl: [-.3, -.35, .45], b: [-.35, 5.45, 1.0], d: [-.04, 0, .06], aR: [-1.85, .5, 3.0], L: [4.7, 2.6, 2.0], R: [-4.7, 2.0, 2.0], f: 4.2, tc: -.06, kap: 0, kas: 1, ag: .55, gul: .8 }),
    saldiri2_hazir: p_({ kl: [.2, 0, -.1], b: [.45, 5.9, -.25], d: [-.16, .34, -.10], L: [6.1, 4.7, -.4], eL: -.4, R: [-3.6, 2.9, 2.2], pr: -.2, f: 1.6, kap: 0, kas: .7, ag: .3, gul: .7 }),
    saldiri2_vur: { sure: .75, adim: [[0, p_({ kl: [0, -.2, .2], b: [.2, 5.6, .7], d: [-.05, .15, 0], L: [4.9, 1.15, 4.3], R: [-4.3, 3.0, .6], eL: .1, pr: 0, f: 4.0, kap: 0, kas: 1, ag: .5, gul: .9 })], [.4, p_({ kl: [-.25, -.2, .2], b: [-.45, 5.55, .75], d: [-.05, -.30, .08], L: [-1.9, 1.15, 5.2], R: [-4.6, 3.4, 0], eL: .1, pr: 0, f: 3.6, kap: 0, kas: 1, ag: .5, gul: .9 })]] },
    saldiri3_hazir: p_({ b: [0, 6.2, -.55], d: [-.30, 0, 0], L: [4.6, 9.3, 1.7], R: [-4.6, 9.3, 1.7], eL: -1.0, eR: -1.0, pr: -.2, tc: .08, f: 1.6, kap: 0, kas: .9, ag: .45, gul: .7 }),
    saldiri3_vur: p_({ kl: [0, -.55, .35], b: [0, 4.95, 1.35], d: [-.12, 0, 0], L: [2.75, .55, 4.4], R: [-2.75, .55, 4.4], eL: .1, eR: .1, pr: 0, tc: -.08, f: 4.2, kap: 0, kas: 1, ag: .6, gul: .8 }),
    sersem: p_({ kl: [0, -1.15, -.2], b: [.3, 4.45, .85], d: [-.12, .08, .15], L: [4.3, .6, 3.3], R: [-4.5, .6, 2.9], aL: [2.35, .75, 1.7], aR: [-2.35, .75, 1.7], pr: .1, tc: -.06, f: 1.7, nf: 1.8, hal: 'sersem', sars: .07, kas: .9, ag: .35, gul: .35 }),
    uzanL: p_({ kl: [.1, -.5, .1], b: [.35, 5.2, .8], d: [-.10, .16, -.10], L: [3.0, .55, 5.2], eL: .05, pr: -.3, f: 1.4, kap: 0, kas: 1, gul: .9 }), uzanR: p_({ kl: [-.1, -.5, .1], b: [-.35, 5.2, .8], d: [-.10, -.16, .10], R: [-3.0, .55, 5.2], eR: .05, pr: -.3, f: 1.4, kap: 0, kas: 1, gul: .9 }),
    comel: p_({ kl: [0, -1.3, 0], b: [0, 4.0, 1.9], d: [-.16, 0, .05], L: [4.2, .6, 3.0], R: [-4.2, .6, 3.0], aL: [2.2, .7, 1.2], aR: [-2.2, .7, 1.2], f: 1.2, kap: 0, kas: 1, gul: .8 }),
    gidik: p_({ gidik: true, b: [.1, 5.7, .35], d: [-.2, 0, 0], L: [2.3, 3.3, 3.0], R: [-2.3, 3.0, 3.0], eL: -.3, eR: -.3, pr: .5, tc: .03, f: 2.6, mut: 1, kas: .9, ag: .85, gul: 1 }),
    hapsir: { sure: 2.2, adim: [[0, p_({ b: [0, 6.15, -.4], d: [-.36, 0, .04], L: [4.6, 3.4, 1.4], R: [-4.6, 3.4, 1.4], pr: -.2, tc: .06, f: 1.3, kap: .6, kas: 1, ag: .6, gul: .2 })], [.52, p_({ silk: 2.2, kl: [0, -.3, .2], b: [0, 5.2, 1.25], d: [.06, 0, 0], L: [4.9, 2.2, .6], R: [-4.9, 2.2, .6], tc: -.05, f: 4.5, kirp: 1, kas: .8, ag: .95, gul: .5 })], [.72, p_({ kap: .2, kas: .9, ag: .2, sas: .3, f: 1.6 })], [1, 'dur']] },
    hatirla: p_({ b: [0, 6.1, -.15], d: [-.26, 0, .04], L: [1.45, 3.55, 3.0], R: [-1.45, 3.35, 3.0], eL: -.7, eR: -.7, pr: .2, tc: .06, f: 1.0, nf: 1.6, kap: 0, sas: .35, kas: 1, ag: .25, gul: 1 }),
    egil: p_({ kl: [0, -.7, -.2], b: [0, 4.45, 2.0], d: [-.04, 0, 0], R: [-1.35, 3.0, 3.35], eR: -.5, L: [4.6, 1.5, 1.0], pr: .3, f: .95, mut: 1, kap: 0, kas: .6, gul: 1 }),
    sevin: p_({ sevin: true, b: [0, 6.1, .0], d: [-.2, 0, 0], L: [4.6, 8.2, 1.7], R: [-4.6, 8.2, 1.7], eL: -.9, eR: -.9, pr: -.2, tc: .05, f: 2.4, mut: 1, kas: .8, ag: .7, gul: 1 }),
    kopru: p_({ kl: [0, -.9, .4], b: [0, 4.5, 2.0], d: [-.22, 0, 0], L: [1.55, .55, 6.6], R: [-1.55, .55, 6.6], eL: 0, eR: 0, pr: -.3, aL: [2.2, .55, .2], aR: [-2.2, .55, .2], f: 1.1, kap: 0, kas: 1, gul: 1 })
  };
  [['saldiri1', 1.9], ['saldiri2', 2.0], ['saldiri3', 2.1]].forEach(([a, s]) => { const v = POZ[a + '_vur']; POZ[a] = { sure: s, adim: [[0, POZ[a + '_hazir']]].concat(v.adim ? v.adim.map(([t, q]) => [.62 + t * .38, q]) : [[.62, v]]) }; });

  /* ---------- ışık zerreleri: fener haleleri, ateşböcekleri, sis, altın tozu, yaprak (tek çizim) ---------- */
  const NF = 6, NB = 10, NSI = 16, NSP = 26, NAL = 30, NPA = 44, NDU = 5, NHA = 5, NZ = NDU + NHA + NF + NB + NSI + NSP + NAL + NPA;
  function zerreler() {
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); const Y = new THREE.InstancedBufferAttribute(new Float32Array(NZ * 4), 4), K = new THREE.InstancedBufferAttribute(new Float32Array(NZ * 4), 4), B = new THREE.InstancedBufferAttribute(new Float32Array(NZ * 2), 2); [Y, K, B].forEach(a => a.setUsage(THREE.DynamicDrawUsage)); g.setAttribute('aY', Y); g.setAttribute('aK', K); g.setAttribute('aB', B); g.instanceCount = NZ;
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendEquation: THREE.AddEquation, premultipliedAlpha: true,
      vertexShader: 'attribute vec4 aY,aK; attribute vec2 aB; varying vec2 q; varying vec4 k; varying float b; void main(){ k=aK; b=aB.x; float s=sin(aB.y),c=cos(aB.y); q=position.xy; vec4 v=modelViewMatrix*vec4(aY.xyz,1.); v.xy+=vec2(q.x*c-q.y*s,q.x*s+q.y*c)*aY.w; v.z+=.35; gl_Position=aK.a<.004?vec4(2.,2.,2.,1.):projectionMatrix*v; }',
      fragmentShader: `varying vec2 q; varying vec4 k; varying float b; void main(){ float r=length(q), a, e=0.; vec3 c=k.rgb;
        if(b<.5){ a=pow(max(0.,1.-r),2.2); e=1.; } else if(b<1.5){ float s=max(0.,1.-abs(q.x)*9.*(.25+abs(q.y)))*max(0.,1.-abs(q.y))+max(0.,1.-abs(q.y)*9.*(.25+abs(q.x)))*max(0.,1.-abs(q.x)); a=min(1.,s*.8+pow(max(0.,1.-r),4.)*1.3); e=.85; c=mix(c,vec3(1.),pow(max(0.,1.-r*2.2),2.)); }
        else if(b<2.5){ float an=atan(q.y,q.x); a=smoothstep(1.,.15,r)*(.72+.28*sin(an*2.+r*7.)); e=0.; c=mix(c*.85,c*1.25,smoothstep(-.6,.7,q.y)); }
        else { float w=.42*sqrt(max(0.,1.-q.x*q.x))*(1.+.25*sin(q.x*14.)); a=smoothstep(w,w-.12,abs(q.y)); c*=.8+.35*step(0.,q.y); }
        a*=k.a; gl_FragColor=vec4(c,1.); 
        #include <colorspace_fragment>
        gl_FragColor=vec4(gl_FragColor.rgb*a,a*(1.-e)); }` });
    const n = new THREE.Mesh(g, m); n.frustumCulled = false; n.renderOrder = 6; n.name = 'zerre'; return { n, Y: Y.array, K: K.array, B: B.array, yaz(i, x, y, z, s, r, g, b, a, t, d) { const j = i * 4; this.Y[j] = x; this.Y[j + 1] = y; this.Y[j + 2] = z; this.Y[j + 3] = s; this.K[j] = r; this.K[j + 1] = g; this.K[j + 2] = b; this.K[j + 3] = a; this.B[i * 2] = t; this.B[i * 2 + 1] = d || 0; }, sun() { Y.needsUpdate = K.needsUpdate = B.needsUpdate = true; } };
  }
  /* ---------- sis düğümleri: mor, ışıltılı kurdele düğümü (tek çizim) ---------- */
  function dugumler(uZa) {
    const g = new THREE.TorusKnotGeometry(.62, .185, MV.pc ? 80 : 52, MV.pc ? 9 : 7, 2, 3), A = new THREE.InstancedBufferAttribute(new Float32Array(DUG.length * 2), 2); A.setUsage(THREE.DynamicDrawUsage); g.setAttribute('aD', A);
    const m = new THREE.ShaderMaterial({ uniforms: { uZa }, vertexShader: 'attribute vec2 aD; varying vec3 n,g,p; varying vec2 d,u; uniform float uZa; void main(){ d=aD; u=uv; p=position; vec3 q=position+normal*(.035*sin(uv.x*40.-uZa*4.)+.30*(1.-aD.x)); vec4 v=modelViewMatrix*instanceMatrix*vec4(q,1.); n=normalize(mat3(modelViewMatrix)*mat3(instanceMatrix)*normal); g=normalize(-v.xyz); gl_Position=projectionMatrix*v; }',
      fragmentShader: `varying vec3 n,g,p; varying vec2 d,u; uniform float uZa; float hs(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); } float gr(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y); }
        void main(){ vec3 N=normalize(n); float ce=1.-d.x, z=gr(p.xy*4.+p.z*3.); if(z<ce*1.05-.02) discard; float f=1.-max(dot(N,g),0.), l=dot(N,vec3(-.48,.70,.53));
          vec3 c=mix(vec3(.19,.065,.50),vec3(.44,.20,.86),smoothstep(-.35,.25,l)); c=mix(c,vec3(.72,.48,1.),smoothstep(.45,.62,l)); float s=fract(u.x*6.-uZa*.35+u.y); c=mix(c,vec3(.96,.62,1.),smoothstep(.0,.12,s)*smoothstep(.34,.2,s)*.65); c+=vec3(.55,.32,.95)*pow(f,2.4)*.9; float y=step(.965,hs(floor(p.xy*14.)+floor(p.z*14.)))*(.5+.5*sin(uZa*5.+p.x*30.)); c+=y*.8; c=mix(c,vec3(1.,.78,.30),smoothstep(.16,.0,z-ce*1.05)*step(.02,ce)); c=mix(c,vec3(1.,.95,1.),d.y*.75); gl_FragColor=vec4(c,1.);
          #include <colorspace_fragment>
        }` });
    const n = new THREE.InstancedMesh(g, m, DUG.length); n.frustumCulled = false; n.name = 'dugum'; n.instanceMatrix.setUsage(THREE.DynamicDrawUsage); return { n, A };
  }

  const MESE = window.MESE = { REN, POZLAR: Object.keys(POZ), DUGUM: DUG.length,
    olustur(o = {}) {
      const u = { uIsi: { value: 0 }, uSis: { value: 0 }, uFen: { value: 1 }, uZa: { value: 0 } };
      const kk = KUKLA.kur({ ad: 'mese', parcalar, u, kontur: 5, isl: .12, nefes: 0, nefesKemik: 't1',
        desen: `float ym=0.; if(id>12.5&&id<13.5){ ym=smoothstep(.35,1.2,p.z)*smoothstep(4.4,5.,p.y)*(1.-smoothstep(7.,7.6,p.y))*(1.-smoothstep(1.15,1.75,abs(p.x))); c=mix(c,w0*(.95+.10*l1),ym*.8);
            if(ym>.01){ float gd=gr(vec2(p.x*9.+gr(p.xy*2.)*1.6,p.y*1.3+4.)); c=mix(c,c*vec3(.80,.72,.74),smoothstep(.60,.72,gd)*ym*.5*(1.-smoothstep(1.72,1.9,p.z))); vec2 eg=vec2(abs(p.x)-.70,p.y-6.36); float er=length(eg*vec2(.92,1.)), alt=smoothstep(-.12,-.34,eg.y); float kr=(1.-smoothstep(.0,.030,abs(er-.69)))*.75+(1.-smoothstep(.0,.026,abs(er-.81)))*.5; c=mix(c,c*vec3(.60,.50,.56),kr*alt*ym*smoothstep(.36,.52,abs(p.x))); }
            float yo=smoothstep(.45,.95,vNo.y+(l1-.5)*.7)*(1.-ym)*mix(.45,1.,smoothstep(2.6,3.6,p.y)); c=mix(c,mix(R(88.,142.,58.),R(152.,196.,82.),smoothstep(.3,.7,l2)),yo*.85);
            if(uIsi>.01){ float da=gr(vec2(u.x*1.9+gr(p.xy*1.3)*1.5,u.y*.6+p.z*.3)), dm=1.-smoothstep(.03,.13,abs(da-.5)); float ak=.72+.28*sin(p.y*1.5-uZa*3.+l1*5.); float d2=dm*ak*uIsi*(1.-ym); c=mix(c,R(255.,218.,104.),d2); duz=max(duz,d2*.9); } }
          if(id>1.5&&id<2.5){ c*=mix(.42,1.08,uFen); c=mix(c,R(150.,120.,190.),(1.-uFen)*.5); }
          if(uIsi>.01){ c=mix(c,min(c*vec3(1.55,1.28,.78)+vec3(.10,.055,0.),1.),uIsi*.65*(1.-ym*.4)); }
          if(uSis>.01){ float sn=gr(p.xy*.5+vec2(uZa*.10,-uZa*.16))*.6+gr(p.zy*.8-uZa*.12)*.4; sn=smoothstep(.62-uSis*.34,.86-uSis*.30,sn)*uSis; c=mix(c,mix(R(118.,84.,190.),R(196.,160.,246.),l1),sn*mix(.62,.30,ym)); float pr=step(.985,hs(floor(p.xy*5.)+floor(p.z*5.)*3.)); c=mix(c,vec3(1.,.9,1.),pr*sn*(.5+.5*sin(uZa*4.+p.x*9.+p.y*7.))); }`,
        yuz: { ust: 'bas', goz: [[.72, 6.44, 1.60], .52], acik: .02, egim: .80, iris: '#c98a2c', irisBoy: .74, ten: '#b9834f', kas: false, tur: 'saf', cukur: .72, ag: [0, 4.80, 1.9], agEn: .60, agEgim: .35, yanak: [[1.0, 5.62, 1.66], .52], yanakRenk: '#f08a68', gulus: .75 } });
      const p = kk.p, grup = new THREE.Group(), Z = zerreler(), D = dugumler(u.uZa), S = {}, HD = {}, uy = kk.u; grup.name = 'mese'; grup.add(kk.grup, D.n, Z.n);
      const golge = new THREE.Mesh(new THREE.CircleGeometry(1, 28).rotateX(-PI / 2), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: 'varying vec2 q; void main(){ q=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying vec2 q; void main(){ gl_FragColor=vec4(.05,.03,.12,.46*(1.-smoothstep(.45,1.,length(q)))); }' })); golge.position.y = .03; golge.renderOrder = 1; if (o.golge !== false) grup.add(golge);
      const Y3 = { bas: new Yay3(BAS, 1.4, .72), elL: new Yay3(EL, 1.6, .62), elR: new Yay3(V(-EL.x, EL.y, EL.z), 1.6, .62), ayakL: new Yay3(AYAK, 2.2, .85), ayakR: new Yay3(V(-AYAK.x, AYAK.y, AYAK.z), 2.2, .85), kalca: new Yay3(V(), 1.5, .75) }, Y = { dx: new Yay1(-.14, 1.3, .65), dy: new Yay1(0, 1.3, .65), dz: new Yay1(0, 1.2, .6), eL: new Yay1(0, 2, .6), eR: new Yay1(0, 2, .6), pr: new Yay1(.25, 2.4, .6), tc: new Yay1(0, 2, .32), ez: new Yay1(0, 2.4, .3) }, K3 = Object.keys(Y3), K1 = Object.keys(Y);
      const kol = {}, bac = {}; ['L', 'R'].forEach((s, i) => { const k = i ? -1 : 1, m = v => V(v.x * k, v.y, v.z), om = m(OMUZ), di = m(DIR), el = m(EL), bu = m(BUT), ay = m(AYAK); kol[s] = { k, om, t0: di.clone().sub(om).normalize(), t1: el.clone().sub(di).normalize(), oB: om.clone().sub(BAS), oT: om.clone().sub(ORT) }; bac[s] = { k, b: bu.clone().sub(KAL), t0: ay.clone().sub(bu).normalize() }; });
      const MIL = {}; kk.ag.skeleton.bones.forEach((b, i) => { const e = kk.ag.skeleton.boneInverses[i].elements; MIL[b.name] = V(-e[12], -e[13], -e[14]); });
      const ilkD = i => !o.dugum || o.dugum.indexOf(i) >= 0 ? 1 : 0, dg = DUG.map((d, i) => ({ i, y: V(...d.y).sub(MIL[d.b]), kem: p[d.b], r: d.r, k: ilkD(i), h: ilkD(i), vur: 0, p: V(...d.y), f: i * 1.7 })), pa = []; for (let i = 0; i < NPA; i++) pa.push({ o: 9, s: 1, x: V(), v: V(), r: 1, g: 1, b: 1, b0: .2, t: 1, d: 0, w: 0, ag: 0 }); let pi = 0;
      const NOK = { bas: ['bas', BAS.clone().add(V(0, .4, .5))], yuz: ['bas', V(0, 5.9, 2.2)], agiz: ['bas', V(0, 5.0, 2.2)], burun: ['bas', V(0, 5.95, 2.4)], tac: ['tac', V(0, 10.6, -.6)], sakal: ['sakal', V(0, 3.4, 2.2)], gogus: ['t1', V(0, 3.9, 1.9)], elL: ['elL', EL], elR: ['elR', V(-EL.x, EL.y, EL.z)], ayakL: ['ayakL', AYAK], ayakR: ['ayakR', V(-AYAK.x, AYAK.y, AYAK.z)], omuzL: ['omuzL', V(OMUZ.x, 5.5, .1)], omuzR: ['omuzR', V(-OMUZ.x, 5.5, .1)], dirsekL: ['dirsekL', DIR], dirsekR: ['dirsekR', V(-DIR.x, DIR.y, DIR.z)] }; for (const a in NOK) NOK[a][1] = NOK[a][1].clone().sub(MIL[NOK[a][0]]);
      const SAB = { vurus1: V(-1.85, 0, 3.7), vurus3: V(0, 0, 5.0) }, rnd = Math.random;
      let ak = DUR, sir = null, sirI = 0, ps = 1, T = 0, kf = 1, gz = null, bk = false, bh = V(), byaw = 0, bpit = 0, agz = null, sisH = 0, isH = 0, fnH = 1, faz = 0, cik = 0, sars = 0;
      function at(x, v, r, g, b, boy, tur, sure, ag) { const z = pa[pi = (pi + 1) % NPA]; z.x.copy(x); z.v.copy(v); z.r = r; z.g = g; z.b = b; z.b0 = boy; z.t = tur; z.s = sure; z.o = 0; z.d = rnd() * 6; z.w = (rnd() - .5) * 6; z.ag = ag; }
      function giy(q) { ak = q; kk.yuz.hal(q.hal || 'dur'); if (q.kas !== undefined) kk.yuz.kas(q.kas); if (q.gul !== undefined) kk.yuz.gulus(q.gul); if (q.sas !== undefined) kk.yuz.saskin(q.sas); if (q.mut !== undefined) kk.yuz.mutlu(q.mut); yuzle(); if (q.silk) h.silkele(q.silk); }
      function yuzle() { kk.yuz.kirp(gz === null ? ak.kirp || 0 : gz < .98 ? 1 - gz : 0).kapak(gz === null ? Math.max(ak.sas || ak.mut ? 0 : .20, ak.kap || 0) : gz >= .98 ? 0 : .1); kk.yuz.agiz(agz === null ? ak.ag || 0 : agz); if (gz !== null && ak.mut) kk.yuz.mutlu(0); }
      const h = { grup, kk, parca: p, pozAd: 'dur', pozT: 0, yuruHiz: 1, dugumSay: DUG.length, Y3, Y,
        poz(ad, sure) { const q = POZ[ad]; if (!q) return h; h.pozAd = ad; h.pozT = 0; ps = 1; kf = 1; sir = null; if (q.adim) { sir = q; sirI = 0; ps = sure || q.sure; kf = kis(q.sure / ps, .5, 2.5); giy(q.adim[0][1]); } else { if (sure) kf = kis(.75 / sure / q.f, .3, 4); giy(q); } return h; },
        hedef(ad, v) { if (!Y3[ad]) return h; if (v) { (HD[ad] = HD[ad] || V()).set(v.x, v.y, v.z); HD[ad].var = true; } else if (HD[ad]) HD[ad].var = false; return h; },
        goz(k) { gz = k == null ? null : kis(k, 0, 1); yuzle(); return h; }, agiz(k) { agz = k == null ? null : k; yuzle(); return h; },
        bak(x, y, z) { bk = x !== undefined && x !== null; if (bk) bh.set(x, y, z); return h; },
        sis(k) { sisH = kis(k, 0, 1); return h; }, isikla(k) { isH = kis(k, 0, 1); return h; }, fener(k) { fnH = kis(k, 0, 1); return h; },
        silkele(g = 1) { Y.tc.v += 1.4 * g; Y.ez.v += .5 * g; Y.dz.v += (rnd() - .5) * .8 * g; sars = Math.min(1, sars + .5 * g); for (let i = 0; i < 7 * g; i++) { a1.set((rnd() - .5) * 8, 8 + rnd() * 2, .5 + rnd()).add(a2.copy(Y3.bas.p).sub(BAS)); const s = rnd(); at(a1, a2.set((rnd() - .5) * 2.4, 1 + rnd() * 1.5, .8 + rnd() * 1.6), .20 + s * .5, .48 + s * .15, .06, .20 + rnd() * .1, 3, 2.2, -2.6); } return h; },
        dugum(i, k) { const d = dg[i]; if (!d) return h; if (k < .5 && d.h >= .5) for (let j = 0; j < 12; j++) { const a = j / 12 * 2 * PI, al = j % 3; at(d.p, a2.set(Math.cos(a) * (1.4 + rnd()), Math.sin(a) * (1.4 + rnd()) + 1, .8 + rnd()), al ? 1 : .72, al ? .72 : .45, al ? .22 : 1, .26 + rnd() * .2, 1, 1.1 + rnd() * .5, .4); } d.h = kis(k, 0, 1); return h; },
        dugumVur(i) { const d = dg[i]; if (!d) return h; d.vur = 1; for (let j = 0; j < 5; j++) at(d.p, a2.set((rnd() - .5) * 4, rnd() * 3, 1 + rnd() * 2), .78, .5, 1, .2 + rnd() * .15, 1, .7, -1); return h; },
        nokta(ad, c = V()) { const m = /^dugum(\d)$/.exec(ad); if (m && dg[m[1]]) { const d = dg[m[1]]; d.kem.updateWorldMatrix(true, false); return c.copy(d.y).applyMatrix4(d.kem.matrixWorld); } grup.updateWorldMatrix(true, false); if (SAB[ad]) return c.copy(SAB[ad]).applyMatrix4(grup.matrixWorld); const n = NOK[ad] || NOK.bas; p[n[0]].updateWorldMatrix(true, false); return c.copy(n[1]).applyMatrix4(p[n[0]].matrixWorld); },
        sifirla() { for (const a in HD) HD[a].var = false; gz = agz = null; bk = false; sisH = isH = 0; fnH = 1; dg.forEach(d => { d.k = d.h = ilkD(d.i); d.vur = 0; }); pa.forEach(z => { z.o = 9; }); h.poz('dur'); return h; },
        bosalt() { kk.bosalt(); grup.removeFromParent(); [D.n, Z.n, golge].forEach(n => { n.geometry.dispose(); n.material.dispose(); }); }, guncelle };
      function hed(ad, L, y, x, yy, z) { const v = HD[ad]; if (v && v.var) y.h.copy(v); else y.h.set(L[0] + (x || 0), L[1] + (yy || 0), L[2] + (z || 0)); }
      function guncelle(dt) {
        dt = Math.min(dt, .1); T += dt; h.pozT += dt; cik += dt; if (sir) { while (sirI + 1 < sir.adim.length && h.pozT >= sir.adim[sirI + 1][0] * ps) { sirI++; const q = sir.adim[sirI][1]; if (typeof q === 'string') { h.poz(q); break; } giy(q); } }
        const q = ak, nf = Math.sin(T * (q.nf > 1.5 ? 1.15 : 1.5)), nn = nf * q.nf; let kx = 0, ky = 0, lz = 0, rz = 0, ly = 0, ry = 0, az = 0, bz = 0, ay = 0, by = 0, bx = 0, dz = 0;
        if (q.yuru) { faz += dt * 2 * PI * .62 * h.yuruHiz; const s = Math.sin(faz), c = Math.cos(faz); az = s * 1.0; bz = -s * 1.0; ay = Math.max(0, c) * .85; by = Math.max(0, -c) * .85; kx = -c * .38; ky = .12 * Math.abs(s) * -1; bx = -c * .5; dz = c * .07; lz = -s * 1.1; rz = s * 1.1; ly = .25 * Math.abs(s); ry = ly; }
        if (q.sevin) { faz += dt * 2 * PI * 1.05; const s = Math.sin(faz), a = Math.abs(s); ky = a * .5 - .25; kx = s * .3; ay = Math.max(0, s) * .7; by = Math.max(0, -s) * .7; bx = s * .45; dz = -s * .10; ly = s * 1.1; ry = -s * 1.1; }
        if (q.gidik) { const s = Math.sin(T * 15); ky = Math.abs(s) * .16; bx = Math.sin(T * 5.2) * .35; dz = Math.sin(T * 5.2 + .6) * .09; lz = s * .22; rz = -s * .22; ay = Math.max(0, Math.sin(T * 9)) * .45; by = Math.max(0, -Math.sin(T * 9)) * .45; }
        if (q.sars) { bx = Math.sin(T * 2.4) * .3; dz = Math.sin(T * 2.4 + .8) * q.sars; }
        hed('kalca', q.kl, Y3.kalca, kx, ky + nn * .02, 0); hed('bas', q.b, Y3.bas, bx + Math.sin(T * .7) * .07, ky + nn * .06, 0); hed('elL', q.L, Y3.elL, Math.sin(T * .9) * .08, ly + nn * .07, lz); hed('elR', q.R, Y3.elR, Math.sin(T * .8 + 1) * .08, ry + nn * .07, rz); hed('ayakL', q.aL, Y3.ayakL, 0, ay, az); hed('ayakR', q.aR, Y3.ayakR, 0, by, bz);
        const fk = q.f * kf; Y3.kalca.f = fk; Y3.bas.f = fk * .85; Y3.elL.f = Y3.elR.f = fk * 1.1; Y3.ayakL.f = Y3.ayakR.f = Math.max(2, fk * 1.2);
        /* bakış */
        let yw = 0, pt = 0; if (bk) { grup.updateWorldMatrix(true, false); a1.copy(bh); grup.worldToLocal(a1).sub(Y3.bas.p); yw = kis(Math.atan2(a1.x, Math.max(.5, a1.z)), -1.1, 1.1); pt = Math.atan2(a1.y, Math.hypot(a1.x, a1.z)); }
        byaw += (yw - byaw) * Math.min(1, dt * 5); bpit += (pt - bpit) * Math.min(1, dt * 5); kk.yuz.bak(bk ? byaw * 1.1 : Math.sin(T * .37) * .25, bk ? kis(bpit * .9 - .1, -.75, .75) : -.12);
        Y.dx.h = q.d[0]; Y.dy.h = q.d[1] + byaw * .32; Y.dz.h = q.d[2] + dz; Y.eL.h = q.eL; Y.eR.h = q.eR; Y.pr.h = q.pr + Math.sin(T * 1.1) * .06; Y.tc.h = q.tc; Y.dx.f = Y.dy.f = Y.dz.f = kis(fk * .85, .7, 3);
        K3.forEach(a => Y3[a].adim(dt)); K1.forEach(a => Y[a].adim(dt)); sars *= Math.exp(-dt * 5);
        ['ayakL', 'ayakR'].forEach(a => { if (Y3[a].p.y < .5) { Y3[a].p.y = .5; if (Y3[a].v.y < 0) Y3[a].v.y = 0; } }); ['elL', 'elR'].forEach(a => { if (Y3[a].p.y < .42) { Y3[a].p.y = .42; if (Y3[a].v.y < -4) { sars = Math.min(1, sars + .5); Y.tc.v += .9; } Y3[a].v.y *= -.12; } });
        /* gövde eğrisi */
        const tit = sars * Math.sin(T * 46) * .05; c0.copy(KAL).add(Y3.kalca.p); c3.copy(Y3.bas.p); c3.x += tit; e1.set(Y.dx.p + nn * .012, Y.dy.p, Y.dz.p + tit * .4, 'YXZ'); QB.setFromEuler(e1); const L = c0.distanceTo(c3); c1.copy(c0).addScaledVector(YUK, L * .34); c2.set(0, -1, 0).applyQuaternion(QB).multiplyScalar(L * .32).add(c3);
        p.t0.position.copy(c0); bezT(t1, .05); p.t0.quaternion.setFromUnitVectors(YUK, t1).slerp(q2.identity(), .4); bez(p.t1.position, .5); bezT(t1, .5); p.t1.quaternion.setFromUnitVectors(YUK, t1); q1.setFromAxisAngle(YUK, Y.dy.p * .45); p.t1.quaternion.multiply(q1); const sk = kis(1 + (3.9 - L) * .10, .94, 1.16), ns = 1 + nn * .012; p.t1.scale.set(sk * ns, 1, sk * ns); p.t0.scale.set(1 + (sk - 1) * .5, 1, 1 + (sk - 1) * .5);
        p.bas.position.copy(c3); p.bas.quaternion.copy(QB); p.bas.scale.set(1 + nn * .006, 1 - nn * .004, 1 + nn * .006); const tc = Y.tc.p; p.tac.scale.set(1 + tc + nn * .008, 1 + tc * .6 - Y.ez.p * .2, 1 + tc + nn * .008); p.tacL.rotation.z = tc * .9 + nf * .012; p.tacR.rotation.z = -tc * .9 - nf * .012;
        /* kollar ve bacaklar: omuz ile el arası uzayıp bükülür */
        for (const s in kol) { const c = kol[s], el = Y3['el' + s].p, om = a2.copy(c.oB).applyQuaternion(p.bas.quaternion).add(p.bas.position).lerp(a3.copy(c.oT).applyQuaternion(p.t1.quaternion).add(p.t1.position), .5), lg = om.distanceTo(el), dv = a4.copy(om).lerp(el, .5), sp = kis(1.35 - lg * .22, .1, 1.1); dv.x += c.k * (.30 + sp * .75); { let y_ = kis((el.y - om.y + .9) / 1.8, 0, 1); y_ = y_ * y_ * (3 - 2 * y_); dv.y += (.25 + .15 * sp) * (1 - y_) - .55 * sp * y_; } /* el omuz hizasını geçerken dirsek bir karede yer değiştirmez */ dv.z -= .15; p['omuz' + s].position.copy(om); p['dirsek' + s].position.copy(dv); t1.copy(dv).sub(om).normalize(); p['omuz' + s].quaternion.setFromUnitVectors(c.t0, t1); t1.copy(el).sub(dv).normalize(); p['dirsek' + s].quaternion.setFromUnitVectors(c.t1, t1); const e = p['el' + s]; e.position.copy(el); e.quaternion.copy(p['dirsek' + s].quaternion).slerp(q2.identity(), .45); q1.setFromAxisAngle(a1.set(1, 0, 0), Y['e' + s].p); e.quaternion.multiply(q1); p['parmak' + s].rotation.x = Y.pr.p; }
        for (const s in bac) { const c = bac[s], ay_ = Y3['ayak' + s].p, bt = a2.copy(c.b).applyQuaternion(p.t0.quaternion).add(p.t0.position); p['but' + s].position.copy(bt); t1.copy(ay_).sub(bt).normalize(); p['but' + s].quaternion.setFromUnitVectors(c.t0, t1); const f = p['ayak' + s]; f.position.copy(ay_); const kal = kis((ay_.y - .55) * .5, 0, 1); f.rotation.set(-kal * .85, 0, c.k * kal * .1); }
        /* kuşlar */
        for (let i = 0; i < KUS.length; i++) { const z = (T * .8 + i * 2.1) % 5, hp = z < 1.2 ? Math.abs(Math.sin(z / 1.2 * PI * 3)) * .22 : 0; const b = p['kus' + i]; b.position.copy(b.userData.ilk); b.position.y += hp * (q.nf > 2 ? .15 : 1) + (q.sevin ? Math.abs(Math.sin(T * 7 + i)) * .35 : 0); b.rotation.set(0, Math.sin(T * .55 + i * 2) * .7, Math.sin(T * 1.3 + i) * .06); }
        /* ışıklar */
        const yk = (a, b, v) => a + (b - a) * Math.min(1, dt * v); u.uZa.value = T; u.uSis.value = yk(u.uSis.value, sisH, 2.2); u.uIsi.value = yk(u.uIsi.value, isH, 2.0); u.uFen.value = yk(u.uFen.value, fnH, 3);
        golge.position.set(Y3.kalca.p.x * .5, .03, .2); golge.scale.set(5.6, 1, 4.3);
        grup.updateMatrixWorld(true); m1.copy(grup.matrixWorld).invert(); zerre(dt);
      }
      function zerre(dt) {
        const si = u.uSis.value, is = u.uIsi.value, fn = u.uFen.value, B = Y3.bas.p; let n = 0;
        dg.forEach((d, i) => { d.k += (d.h - d.k) * Math.min(1, dt * 3.4); if (Math.abs(d.h - d.k) < .004) d.k = d.h; d.vur = Math.max(0, d.vur - dt * 4); m2.multiplyMatrices(m1, d.kem.matrixWorld); d.p.copy(d.y).applyMatrix4(m2); const s = d.k < .004 ? 0 : d.r * (1 + .06 * Math.sin(T * 2.2 + d.f) + .25 * d.vur + .35 * (1 - d.k)); q1.setFromEuler(e1.set(-.45 + Math.sin(T * .8 + d.f) * .2, Math.sin(T * .6 + d.f) * .25, T * .5 + d.f + d.vur * Math.sin(T * 40) * .3)); D.n.setMatrixAt(i, m3.compose(d.p, q1, a1.setScalar(s))); D.A.array[i * 2] = d.k; D.A.array[i * 2 + 1] = d.vur; }); D.n.instanceMatrix.needsUpdate = D.A.needsUpdate = true; D.n.visible = dg.some(d => d.k > .003);
        dg.forEach(d => Z.yaz(n++, d.p.x, d.p.y, d.p.z - .3, d.r * (2.1 + .15 * Math.sin(T * 1.7 + d.f)), .30, .11, .66, .42 * d.k, 2, T * .5 + d.f)); for (let i = 0; i < NHA; i++) { const a = i * 1.2566 + T * .12; Z.yaz(n++, B.x + Math.cos(a) * 3.6, 5.6 + Math.sin(a) * 3.4, -.8, 5.2 + .4 * Math.sin(T * 1.6 + i), 1, .66, .20, .34 * is, 0); } for (let i = 0; i < NF; i++) { m2.multiplyMatrices(m1, p['fener' + i].matrixWorld); a1.set(0, -FEN[i][3] - FEN[i][5], .1).applyMatrix4(m2); const t = 1 + .08 * Math.sin(T * 5 + i * 2.4) + .05 * Math.sin(T * 11 + i); Z.yaz(n++, a1.x, a1.y, a1.z, (1.35 + is * .7) * t, 1, .60, .20, .62 * fn * t, 0); }
        for (let i = 0; i < NB; i++) { const a = T * (.16 + i % 3 * .05) + i * 2.4, r = 3.2 + (i * 1.7 % 2.6); Z.yaz(n++, Math.cos(a) * r, 3.6 + (i * 1.31 % 6) + Math.sin(T * .7 + i) * .6, 1.2 + Math.sin(a) * r * .55, .30, 1, .85, .35, Math.max(0, .35 + .65 * Math.sin(T * 1.8 + i * 1.9)) * fn, 0); }
        for (let i = 0; i < NSI; i++) { const a = i * 2.399 + T * .13 * (i % 2 ? 1 : -1), y = 1.0 + (i * .73 % 1) * 9.5, r = 2.6 + (y > 7 ? 1.7 : .4) + Math.sin(T * .5 + i) * .4, on = Math.abs(y - 5.9) < 1.6 ? 1 : 0; Z.yaz(n++, B.x * .6 + (on ? Math.sign(Math.cos(a) || 1) * (r + .6) : Math.cos(a) * r), y * B.y / 5.9, .9 + Math.abs(Math.sin(a)) * 1.6, 1.2 + (i % 4) * .30, .36, .19, .74, .42 * si, 2, T * .2 * (i % 2 ? 1 : -1) + i); }
        for (let i = 0; i < NSP; i++) { const e = (T * .22 + i * .7549) % 1, a = i * 2.399 + T * .2; Z.yaz(n++, Math.cos(a) * 4.2, 1 + e * 10, 1.4 + Math.sin(a * 1.3) * 1.8, .16 + .1 * (i % 3), .86, .62, 1, si * Math.sin(PI * e) * (.5 + .5 * Math.sin(T * 5 + i * 2)), 1, i); }
        for (let i = 0; i < NAL; i++) { const e = (T * .30 + i * .7549) % 1, a = i * 2.399 + e * 2.6, r = 3.4 + (i % 5) * .55; Z.yaz(n++, Math.cos(a) * r, .4 + e * 11.5, .6 + Math.sin(a) * r * .6 + .8, .34 + .13 * (i % 4), 1, .74, .22, is * Math.sin(PI * e) * (.65 + .35 * Math.sin(T * 7 + i * 3)), 1, T * .6 + i); }
        for (let i = 0; i < NPA; i++) { const z = pa[i]; if (z.o >= z.s) { Z.yaz(n++, 0, 0, 0, 0, 0, 0, 0, 0, 0); continue; } z.o += dt; z.v.y += z.ag * dt; z.v.multiplyScalar(Math.exp(-dt * (z.t === 3 ? 1.1 : 1.8))); z.x.addScaledVector(z.v, dt); if (z.t === 3) z.x.x += Math.sin(T * 3 + z.d) * dt * .8; z.d += z.w * dt * (z.t === 3 ? .5 : .2); const e = z.o / z.s; Z.yaz(n++, z.x.x, z.x.y, z.x.z, z.b0 * (z.t === 3 ? 1 : 1.2 - .7 * e), z.r, z.g, z.b, Math.min(1, (1 - e) * 2.5), z.t, z.d); }
        Z.sun();
      }
      giy(DUR); K3.forEach(a => { Y3[a].p.copy(Y3[a].h); }); guncelle(0); return h;
    } };
})();
