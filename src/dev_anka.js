/* ZÜMRÜDÜANKA: beden, yüz, hareket (ANKA.olustur) ve düşen ışık tüyü (ANKA.tuy). Savaşı dev_anka_2.js'te. Sahibi: k_anka.
   h = ANKA.olustur({poz?}) → { grup, guncelle(dt,t), poz(ad,sure?), hedef(ad,{x,y,z}|null), goz(0..1), bak(x,y,z) dünya (boş: serbest), sis(0..1), isikla(0..1), nokta(ad, çıktı?) → dünya konumu, parca, bitti(ad): süreli poz bitince çağrılır (sen yaz), bosalt() }
     Boyu ~11, kanat açıklığı ~23 birim (Feza=1 ölçüsünde; grup.scale ile büyütülebilir); yüzü +z'ye bakar. gokkusagi'da iki katı (h.S.boy.p anlık büyüklük).
     hedef: 'bas' 'kanatL' 'kanatR' 'kuyrukL' 'kuyrukR' 'kuyruk' (gövdeye göre yerel konum; yayla gider, null bırakır)
     nokta: bas gaga tac gogus kalp sirt kanatL kanatR bilekL bilekR kuyrukL kuyrukR ayakL ayakR top (ışık topuyken hepsi topu verir)
     L = +x (ekranın sağı).
   Pozlar: kul (gri tüy yığını) · dogus (tüyler tek tek tutuşur, sure sn, sonunda normal; h.dogus(sn) aynısı, h.tutus(k) elle) · normal · uyku · uyanis → dinle · dinle (şaşkın)
     saldiri1 = hazir1 (kanatlar yukarı) → vur1 (tüy yağmuru savurur) · saldiri2 = hazir2 → vur2 (kanat rüzgârı) · saldiri3 = hazir3 → vur3 (kuyruk ırmağı süpürür); hazirN / vurN ayrı ayrı da çağrılır
     yavru (avuca sığan tombul civciv, boyu ~1; ardından gokkusagi) · sersem (zayıf an) · hatirla · egil · sevin · ucus · isikTopu (altın topa küçülür) · gokkusagi (iki kat büyük, gökkuşağı renginde yeniden doğar)
   ANKA.tuy() → t: { grup (sahneye ekle), dus(x,z,sn,yükseklik,yerY) süzülerek düşer ve saplanır, sapla(x,z,yerY) hemen yerde, topla({x,y,z} canlı hedef, sn) uçup erir, guncelle(dt,t), durum: dus|yerde|topla|bitti, saplandi(t), bitti(t), birak() }. 2 çizim. */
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
  const V = (x, y, z) => new THREE.Vector3(x, y, z), PI = Math.PI, kis = MV.kis, yum = MV.yum, sin = Math.sin, cos = Math.cos, max = Math.max, min = Math.min, C = r => new THREE.Color(r);
  const REN = { zum: '#17c48a', zumKoyu: '#0a7f63', zumAcik: '#5ff0b4', nane: '#c9ffe0', turk: '#0fa5a0', altin: '#ffd04a', altin2: '#f09a22', krem: '#fff1c4', ates: '#ff8a2e', gul: '#ff5566', gece: '#1c2f7a' };
  const KM = V(0, 2.3, 0), BAS0 = V(0, 10.05, .55), GOG0 = V(0, 4.35, .42), OMZ = V(1.0, 4.35, -.15), TACY = .98, NB = 13, NK = 7, EGIK = .70, sT = sin(EGIK), cT = cos(EGIK), DIK = V(0, sT, cT), YUKK = V(0, cT, -sT);
  const E2 = [2.1, .55], W2 = [4.8, 1.60], F2 = [6.3, 2.85];            // kanat düzleminde dirsek, bilek, parmak ucu (omuzdan)
  const KAT = [-1.75, 3.1, -3.7], NET = [KAT[0], KAT[0] + KAT[1], KAT[0] + KAT[1] + KAT[2]];
  /* kuyruk: iki yana lir gibi açılan ırmak (dinlenme) ve uçarken arkada akan hâli */
  const KUY0 = [[.35, 2.5, -1.0], [1.7, 2.0, -1.9], [3.5, .95, -1.3], [4.7, .42, .9], [4.4, .34, 3.2], [5.6, .34, 5.4], [8.2, .40, 5.9]].map(a => V(...a));
  const KUY1 = [[.35, 2.4, -1.0], [1.5, 1.5, -1.5], [3.0, .2, -.9], [4.0, -1.1, .8], [4.3, -2.0, 2.9], [5.4, -2.6, 4.9], [7.6, -2.8, 6.0]].map(a => V(...a)); // havadayken iki yandan aşağı süzülür
  const KUY2 = [[.35, 2.6, -1.0], [1.9, 2.0, -1.2], [3.9, 1.3, .4], [5.4, 1.2, 2.4], [7.0, 1.6, 3.8], [8.9, 2.4, 3.9], [10.7, 3.4, 2.9]].map(a => V(...a)); // sevinçte iki yana geniş açılır
  const a1 = V(), a2 = V(), a3 = V(), a4 = V(), t1 = V(), q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), e1 = new THREE.Euler(), c0 = V(), c1 = V(), c2 = V(), c3 = V(), XE = V(1, 0, 0), YE = V(0, 1, 0), tR = C('#fff');
  const NN = n => MV.pc ? n : Math.round(n * .8);
  function bez(o, t) { const u = 1 - t; return o.set(0, 0, 0).addScaledVector(c0, u * u * u).addScaledVector(c1, 3 * u * u * t).addScaledVector(c2, 3 * u * t * t).addScaledVector(c3, t * t * t); }
  function bezT(o, t) { const u = 1 - t; return o.set(0, 0, 0).addScaledVector(c0, -3 * u * u).addScaledVector(c1, 3 * u * u - 6 * u * t).addScaledVector(c2, 6 * u * t - 3 * t * t).addScaledVector(c3, 3 * t * t).normalize(); }
  /* kuğu boynu */
  function boyunEgri(gog, bas, qb) { const L = gog.distanceTo(bas); c0.copy(gog); c3.set(0, -.30, -.30).applyQuaternion(qb).add(bas); c1.copy(gog).add(a4.set(.34 * L, .34 * L, .16 * L)); c2.set(-.40 * L, -.26 * L, -.16 * L).applyQuaternion(qb).add(c3); }
  /* tek parça boyun: ağırlıklar dört kemiğe yumuşak yayılır (kübik B eğrisi), hangi duruşta olursa olsun boğum yapmaz */
  function boyunBoru(kr) {
    boyunEgri(GOG0, BAS0, q1.identity()); const A = c0.clone(), B = c1.clone(), D = c2.clone(), F = c3.clone(), nok = t => { c0.copy(A); c1.copy(B); c2.copy(D); c3.copy(F); return bez(V(), t); }, m = kr.length - 1, yr = t => { const x = kis(t, 0, 1) * m, i = min(m - 1, Math.floor(x)), f = x - i, g = j => kr[kis(j, 0, m)]; return g(i) + .5 * f * (g(i + 1) - g(i - 1) + f * (2 * g(i - 1) - 5 * g(i) + 4 * g(i + 1) - g(i + 2) + f * (3 * (g(i) - g(i + 1)) + g(i + 2) - g(i - 1)))); };
    const g = SEKIL.supur(MV.pc ? 44 : 34, MV.pc ? 18 : 14, nok, yr, yr, { x: V(1, 0, 0) }), p = g.attributes.position, n = p.count, SI = new Uint8Array(n * 4), SW = new Float32Array(n * 4), K = new Float32Array(n * 3), OR = [], v = V(), c = C('#fff'), r0 = C(REN.zum), r1 = C('#14b38e'), r2 = C(REN.turk); for (let i = 0; i <= 96; i++) OR.push(nok(i / 96));
    for (let i = 0; i < n; i++) { v.fromBufferAttribute(p, i); let e = 0, u = 1e9; for (let j = 0; j <= 96; j++) { const q = v.distanceToSquared(OR[j]); if (q < u) { u = q; e = j; } } const t = e / 96, x = t * (NB - 1), k = Math.floor(x), f = x - k, W = [(1 - f) ** 3 / 6, (3 * f ** 3 - 6 * f * f + 4) / 6, (-3 * f ** 3 + 3 * f * f + 3 * f + 1) / 6, f ** 3 / 6]; for (let j = 0; j < 4; j++) { SI[i * 4 + j] = kis(k - 1 + j, 0, NB - 1); SW[i * 4 + j] = W[j]; } c.copy(r0).lerp(r1, yum(.1, .45, t)).lerp(r2, yum(.45, .85, t)); K[i * 3] = c.r; K[i * 3 + 1] = c.g; K[i * 3 + 2] = c.b; }
    g.setAttribute('skinIndex', new THREE.BufferAttribute(SI, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(SW, 4)); g.setAttribute('color', new THREE.BufferAttribute(K, 3)); g.userData.kemik = Array.from({ length: NB }, (_, i) => 'boyun' + i); return g;
  }
  class Yay1 { constructor(x, f, s) { this.p = this.h = x; this.v = 0; this.f = f || 1.7; this.s = s || .75; }
    adim(dt) { const w = this.f * 2 * PI, n = max(1, Math.ceil(dt * w / .5)), d = dt / n; for (let i = 0; i < n; i++) { this.v = (this.v + (this.h - this.p) * w * w * d) * Math.exp(-2 * this.s * w * d); this.p += this.v * d; } } simdi(x) { if (x !== undefined) this.h = x; this.p = this.h; this.v = 0; } }

  /* ---------- tüy: kökten +y'ye, yassı mercek kesit. uv: x -1..1 enine, y 0..1 boyuna ---------- */
  function tuyG(L, w, o = {}) {
    const n = (o.n || 8) + 2, P = [], N = [], U = [], I = [], th = o.kalin || .05, eg = o.egri || 0, kv = o.kiv || 0, bi = o.uc || .72;
    for (let i = 0; i <= n; i++) { const t = 1 - Math.pow(1 - i / n, 1.55), x = eg * t * t * L, y = L * t, z = kv * t * t * L, tx = 2 * eg * t, l = Math.hypot(tx, 1), hw = w * .5 * Math.pow(sin(PI * Math.pow(.03 + t * .965, bi)), .72) * yum(-.05, .22, t) + .012, nx = 1 / l, ny = -tx / l, zz = -2 * kv * t, k = th * (1.1 - .8 * t);
      [[-1, 0], [0, 1], [1, 0], [0, -1]].forEach(([a, b]) => { P.push(x + nx * hw * a, y + ny * hw * a, z + k * b); const q = V(a * .9, zz * (b || .3), b || .25).normalize(); N.push(q.x, q.y, q.z); U.push(a, t); }); }
    for (let i = 0; i < n; i++) for (let j = 0; j < 4; j++) { const a = i * 4 + j, b = i * 4 + (j + 1) % 4; I.push(a, b, a + 4, b, b + 4, a + 4); } I.push(0, 2, 1, 0, 3, 2); const s = n * 4; I.push(s, s + 1, s + 2, s, s + 2, s + 3);
    const g = new THREE.BufferGeometry(), f = (a, k) => new THREE.Float32BufferAttribute(a, k); g.setAttribute('position', f(P, 3)); g.setAttribute('normal', f(N, 3)); g.setAttribute('uv', f(U, 2)); g.setIndex(I); return g;
  }
  const gecis = (L, D) => { const R = D.map(d => [d[0], C(d[1])]); return (x, y, z, a, b, c, r) => { const t = kis(y / L, 0, 1); let i = 0; while (i < R.length - 2 && t > R[i + 1][0]) i++; r.copy(R[i][1]).lerp(R[i + 1][1], kis((t - R[i][0]) / (R[i + 1][0] - R[i][0]), 0, 1)); }; };
  const BOYA = {
    ucus: [[0, '#0a8a68'], [.30, '#1bd394'], [.50, '#8fe860'], [.64, '#ffd84e'], [.84, '#ff8f2e'], [1, '#ff4f66']],
    kol: [[0, '#08756c'], [.42, '#13b59a'], [.72, '#5fe39a'], [.88, '#ffdc5c'], [1, '#ff9c30']],
    orta: [[0, '#0a7f63'], [.55, '#1ccf92'], [.84, '#8df5b8'], [1, '#ffe27a']],
    ust: [[0, '#0fa07a'], [.6, '#4fecae'], [1, '#d8ffe0']],
    altin: [[0, '#e08a1c'], [.5, '#ffc53a'], [1, '#fff0a8']],
    gogus: [[0, '#ff7a2e'], [.5, '#ffb23c'], [1, '#ffe99a']],
    gogus2: [[0, '#0c9a70'], [.5, '#2fdc9c'], [1, '#ffe78a']]
  };
  /* ---------- parçalar ---------- */
  let TABLO = null; // tüy çizelgesi: sal özniteliği = sıra+1
  function parcalar() {
    const P = [], R = REN, T = TABLO = [], H = (x, y, z) => [BAS0.x + x, BAS0.y + y, BAS0.z + z], H3 = (x, y, z) => V(...H(x, y, z));
    const tuy = (L, w, boya, M, ord, ek, o) => { const p = V().setFromMatrixPosition(M); T.push(Object.assign({ p, ord, ang: 0, sal: 1, yan: 0 }, ek)); return { g: tuyG(L, w, o), M, sal: T.length, renk: gecis(L, BOYA[boya]), tur: 'duz', cizgi: L > 2.6 ? .7 : L > 1.6 ? .3 : 0 }; };
    P.push({ ad: 'kok', mil: KM.toArray() });
    /* gövde: göğsü öne dolgun, beli ince damla */
    const gv = { ad: 'govde', ust: 'kok', mil: [0, 3.2, 0], g: [{ tur: 'tuy', g: (() => { const g = SEKIL.hamur([{ top: [0, 3.15, .12], r: [1.42, 1.42, 1.32], renk: R.zum }, { top: [0, 4.05, .40], r: [1.08, 1.05, .98], renk: R.zum }, { top: [0, 2.6, -.75], r: [.95, .85, 1.15], renk: R.zumKoyu }, { boya: true, top: [0, 3.2, 1.25], r: [.95, 1.5, .8], renk: '#ffb347', sert: .1 }], { k: .6, n: NN(20) }); return g; })() }] };
    /* göğüs tüyleri: sıra sıra, aşağı bakar */
    for (let s = 0; s < 7; s++) { const n = 11 - (s & 1), y = 2.15 + s * .46; for (let i = 0; i < n; i++) { const a = (i - (n - 1) / 2) * .30, ry = kis(1 - Math.pow((y - 3.05) / 1.95, 2), .05, 1), r = Math.sqrt(ry) * 1.50, z = cos(a) * r + (y > 3.4 ? .22 : .08), x = sin(a) * r * 1.02, M = new THREE.Matrix4().compose(V(x, y + .25, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(PI - .14 - (y - 2.9) * .34, 0, 0)).premultiply(new THREE.Quaternion().setFromAxisAngle(YE, a)), V(1, 1, -1)); gv.g.push(tuy(.95, .62, s > 1 ? 'gogus2' : 'gogus', M, .08 + (6 - s) * .022 + Math.abs(a) * .03, { sal: .3 }, { n: 5, kiv: -.10 })); } }
    /* omuz yakası: boynun dibini saran iki sıra */
    [[4.72, .52, 13, 1.25], [4.98, .20, 11, 1.1]].forEach(([y, r, n, L], s) => { for (let i = 0; i < n; i++) { const a = (i + s * .5) / n * 2 * PI, M = new THREE.Matrix4().compose(V(sin(a) * r, y, .40 + cos(a) * r), new THREE.Quaternion().setFromAxisAngle(YE, a).multiply(new THREE.Quaternion().setFromAxisAngle(XE, PI - .85)), V(1, 1, -1)); gv.g.push(tuy(L, .62, s ? 'orta' : 'gogus2', M, .14, { sal: .3 }, { n: 5, kiv: -.22 })); } });
    /* bel ve kuyruk sokumu tüyleri */
    for (let i = 0; i < 9; i++) { const a = (i - 4) * .42, M = new THREE.Matrix4().compose(V(sin(a) * .75, 2.9 - Math.abs(a) * .15, -.75 - cos(a) * .35), new THREE.Quaternion().setFromEuler(new THREE.Euler(-2.0, 0, -a * .55, 'YXZ')), V(1, 1, 1)); gv.g.push(tuy(1.9 - Math.abs(a) * .3, .72, i % 2 ? 'kol' : 'orta', M, .30, { sal: .5 }, { n: 6 })); }
    P.push(gv);
    /* boyun */
    const nk = [], ta = []; boyunEgri(GOG0, BAS0, q1.identity()); for (let i = 0; i < NB; i++) { nk.push(bez(V(), i / (NB - 1))); ta.push(bezT(V(), i / (NB - 1))); }
    const kr = [.92, .66, .48, .38, .32, .29, .28]; for (let i = 0; i < NB; i++) P.push({ ad: 'boyun' + i, ust: 'kok', mil: nk[i].toArray(), g: [] });
    const BP = i => P.find(p => p.ad === 'boyun' + i); BP(0).g.push({ g: boyunBoru(kr), tur: 'tuy', renk: '#ffffff' });
    /* boyun yakaları: üç halka ince tüy */
    [[0, 14, 1.2, .58, .92, 'gogus2'], [1, 13, .95, .44, .64, 'orta'], [2, 11, .72, .32, .44, 'ust']].forEach(([b0, n, L, w, r, bo], s) => { const b = b0 * 2; for (let i = 0; i < n; i++) { const a = (i / n) * 2 * PI + s * .2, qy = new THREE.Quaternion().setFromUnitVectors(YE, ta[b]), M = new THREE.Matrix4().compose(V(sin(a) * r * .92, .10, cos(a) * r * .92).applyQuaternion(qy).add(nk[b]), qy.clone().multiply(new THREE.Quaternion().setFromAxisAngle(YE, a)).multiply(new THREE.Quaternion().setFromAxisAngle(XE, PI - .52)), V(1, 1, -1)); BP(b).g.push(tuy(L, w, bo, M, .16 + s * .04, { sal: .4 }, { n: 5, kiv: -.14 })); } });
    /* baş: küçük damla; ince kavisli gaga, göz ucundan geriye akan altın sürme */
    P.push({ ad: 'bas', ust: 'kok', mil: BAS0.toArray(), g: [
      { tur: 'boya', g: SEKIL.hamur([{ top: H(0, .06, 0), r: [.56, .52, .60], renk: R.zum }, { top: H(0, .02, .42), r: [.36, .32, .40], renk: R.zumAcik }, { top: H(0, .10, -.45), r: [.34, .34, .42], renk: R.turk }, { boya: true, top: H(0, .50, .10), r: [.26, .30, .70], renk: R.turk, sert: .2 }], { k: .30, n: NN(24) }) },
      { g: SEKIL.boru([H(0, .03, .66), H(0, .05, .98), H(0, -.05, 1.26), H(0, -.24, 1.42)], .17, .02, { seg: 10, kes: 9, r: t => .175 * Math.pow(1 - t, .8) + .014, yassi: .9 }), renk: R.altin, tur: 'parlak', cizgi: .6 },
      { g: SEKIL.boru([H(.50, .03, .44), H(.565, .10, .22), H(.575, .20, 0)], .05, .008, { seg: 9, kes: 6 }), renk: R.altin, tur: 'parlak', cizgi: .3, cift: true },
      ...[0, 1].map(i => ({ g: SEKIL.boru([H(.50 + i * .06, .22 - i * .08, .50 - i * .10), H(.62 + i * .08, .33 - i * .08, .48 - i * .12), H(.71 + i * .10, .47 - i * .08, .42 - i * .14)], .026, .007, { seg: 5, kes: 5 }), renk: '#0b4a46', tur: 'boya', cizgi: 0, cift: true })),
      { g: SEKIL.top(.085, { seg: 9, y: 1.5, z: .6 }), konum: H(0, .46, .44), donme: [-.7, 0, 0], renk: '#ffe58a', tur: 'isik', cizgi: .4 }] });
    P.push({ ad: 'gaga', ust: 'bas', mil: H(0, -.08, .55), g: [{ g: SEKIL.boru([H(0, -.09, .62), H(0, -.10, .90), H(0, -.18, 1.10)], .11, .02, { seg: 6, kes: 8, yassi: .5 }), renk: R.altin2, tur: 'parlak', cizgi: .4 }] });
    /* sorguç: tavus gibi ince uzun saplar, ucunda yaprakçık; geriye ve yana akar */
    P.push({ ad: 'sorguc', ust: 'bas', mil: H(0, .46, -.25), yay: { sert: 38, sonum: 4, uc: [0, 1.4, -1.4], sallan: .07, hiz: 1.4 }, g: [-3, -2, -1, 0, 1, 2, 3].map(i => { const a = i * .27, b = 1 - Math.abs(i) * .09, M = new THREE.Matrix4().compose(H3(i * .05, .46 - Math.abs(i) * .03, -.28), new THREE.Quaternion().setFromEuler(new THREE.Euler(-.50, 0, -a, 'ZXY')), V(1, 1, 1)); return tuy(3.5 * b, .40, i % 2 ? 'orta' : 'ucus', M, .34, { sal: .7 }, { n: 12, kiv: -.20, egri: i * .075, uc: 3.2, kalin: .035 }); }) });
    /* ışık tacı: başın üstünde süzülen halka ve yedi alev damlası */
    P.push({ ad: 'tac', ust: 'bas', mil: H(0, TACY, -.10), g: [{ g: SEKIL.halka(.52, .030, { seg: 26, kes: 6 }), konum: H(0, TACY, -.10), donme: [PI / 2, 0, 0], renk: '#fff0a0', tur: 'isik', cizgi: .4 }, ...[0, 1, 2, 3, 4, 5, 6].map(i => { const a = i / 7 * 2 * PI; return { g: SEKIL.tombul([[0, 0], [.085, .08], [.065, .20], [.02, .34], [0, .42]], 7), konum: H(sin(a) * .52, TACY - .01, -.10 + cos(a) * .52), renk: ['#ffb13a', '#ffe06a', '#fffbe0'], tur: 'isik', cizgi: .4 }; })] });
    /* bacaklar */
    ['L', 'R'].forEach((s, i) => { const k = i ? -1 : 1, X = .60 * k; P.push({ ad: 'bacak' + s, mil: [X, 2.3, .15], g: [{ g: SEKIL.tombul([[0, 1.15], [.34, 1.35], [.52, 1.85], [.46, 2.4], [0, 2.6]], 12), konum: [X, 0, .15], renk: ['#ffb23c', R.zum], tur: 'tuy' }, { g: SEKIL.boru([[X, 1.4, .15], [X, .7, .05], [X, .12, .22]], .13, .11, { seg: 6, kes: 7 }), renk: R.altin2, tur: 'parlak' }, ...[-.55, 0, .55, PI].map(a => ({ g: SEKIL.boru([[X, .13, .22], [X + sin(a) * .30, .15, .22 + cos(a) * .30], [X + sin(a) * .55, .07, .22 + cos(a) * (a > 3 ? .42 : .58)]], .11, .06, { seg: 5, kes: 6 }), renk: R.altin, tur: 'parlak', cizgi: .7 }))] }); });
    /* kanatlar: el, ön kol, kol; üç kat örtü */
    ['L', 'R'].forEach((s, i) => {
      const k = i ? -1 : 1, B = new THREE.Matrix4().makeBasis(XE, YUKK, DIK).setPosition(OMZ); if (k < 0) B.premultiply(new THREE.Matrix4().makeScale(-1, 1, 1)); const yer = (x, y, z) => V(x, y, z || 0).applyMatrix4(B).toArray();
      const pr = [{ ad: 'kanat' + s, ust: 'kok', mil: yer(0, 0), g: [] }, { ad: 'kanatu' + s, ust: 'kanat' + s, mil: yer(...E2), g: [] }, { ad: 'kanate' + s, ust: 'kanatu' + s, mil: yer(...W2), g: [] }]; P.push(...pr);
      const koy = (b, x, y, z, der, L, w, boya, ord, o) => { const M = B.clone().multiply(new THREE.Matrix4().makeTranslation(x, y, z)).multiply(new THREE.Matrix4().makeRotationZ((der - 90) * PI / 180)), ang = (-90 * PI / 180 - der * PI / 180 - NET[b]); pr[b].g.push(tuy(L, w, boya, M, ord, { ang: ang * .92, yan: k, sal: L / 5 }, o)); };
      const kar = (a, b, t) => a + (b - a) * t;
      for (let j = 0; j < 11; j++) { const t = j / 10, de = kar(70, -36, t), L = 6.4 - 1.5 * t - .5 * Math.pow(1 - t, 3); koy(2, kar(F2[0], W2[0], t), kar(F2[1], W2[1] - .1, t), -.02 - (t < .5 ? j : 10 - j) * .012 + j * .006, de, L, .92, 'ucus', .62 + (1 - t) * .16, { n: 11, egri: -.20 + .12 * t, kiv: .05, uc: .85 }); }
      for (let j = 0; j < 10; j++) { const t = j / 9; koy(1, kar(W2[0], E2[0], t), kar(W2[1], E2[1], t) - .05, .02 + j * .008, kar(-41, -80, t), kar(4.7, 3.7, t), 1.12, 'kol', .52 + (1 - t) * .1, { n: 9, egri: -.06, kiv: .05 }); }
      for (let j = 0; j < 6; j++) { const t = j / 5; koy(0, kar(E2[0], .1, t), kar(E2[1], .05, t), .09 + j * .008, kar(-82, -98, t), kar(3.6, 2.7, t), 1.0, 'kol', .42 + (1 - t) * .08, { n: 8, kiv: .05 }); }
      for (let j = 0; j < 9; j++) { const t = j / 8; koy(2, kar(F2[0], W2[0], t), kar(F2[1], W2[1], t), .12 + j * .008, kar(62, -38, t), 3.0 + .3 * sin(PI * t), .88, 'orta', .48 + (1 - t) * .1, { n: 7, egri: -.12, kiv: .05 }); }
      for (let j = 0; j < 10; j++) { const t = j / 9; koy(1, kar(W2[0], E2[0], t), kar(W2[1], E2[1], t), .20 + j * .008, kar(-42, -82, t), kar(2.35, 2.1, t), .85, 'orta', .38 + (1 - t) * .1, { n: 7, kiv: .05 }); }
      for (let j = 0; j < 6; j++) { const t = j / 5; koy(0, kar(E2[0], .1, t), kar(E2[1], .1, t), .26 + j * .008, kar(-86, -98, t), 1.95, .85, 'orta', .30 + (1 - t) * .08, { n: 6, kiv: .05 }); }
      for (let j = 0; j < 8; j++) { const t = j / 7; koy(2, kar(F2[0] + .05, W2[0], t), kar(F2[1] + .05, W2[1] + .1, t), .28 + j * .008, kar(54, -40, t), 1.5, .66, 'ust', .36 + (1 - t) * .1, { n: 5, kiv: .05 }); }
      for (let j = 0; j < 10; j++) { const t = j / 9; koy(1, kar(W2[0], E2[0], t), kar(W2[1], E2[1], t) + .1, .34 + j * .008, kar(-44, -82, t), 1.25, .66, 'ust', .28 + (1 - t) * .1, { n: 5, kiv: .05 }); }
      for (let j = 0; j < 7; j++) { const t = j / 6; koy(0, kar(E2[0], .1, t), kar(E2[1], .15, t) + .05, .40 + j * .008, kar(-84, -98, t), 1.15, .66, 'ust', .2 + (1 - t) * .08, { n: 5, kiv: .05 }); }
      /* ön kenar: altın pullar */
      [[0, [0, .1], E2, 5], [1, E2, W2, 7], [2, W2, F2, 4]].forEach(([b, A, Z, n]) => { for (let j = 0; j < n; j++) { const t = (j + .3) / n, ya = Math.atan2(Z[1] - A[1], Z[0] - A[0]) * 180 / PI; koy(b, kar(A[0], Z[0], t), kar(A[1], Z[1], t) + .22, .60 + j * .006, ya - 42, 1.05, .56, 'altin', .22 + b * .12, { n: 5, kiv: .04 }); } });
      const kol = SEKIL.hamur([{ kap: [yer(0, 0, .05), yer(E2[0], E2[1], .1)], r0: .50, r1: .34, renk: R.zum, kemik: 'kanat' + s }, { kap: [yer(E2[0], E2[1], .1), yer(W2[0], W2[1], .1)], r0: .34, r1: .25, renk: R.zum, kemik: 'kanatu' + s }, { kap: [yer(W2[0], W2[1], .1), yer(F2[0], F2[1], .1)], r0: .25, r1: .16, renk: R.altin, kemik: 'kanate' + s }], { k: .2, n: NN(22) }); pr[0].g.push({ g: kol, tur: 'tuy' });
      /* kuyruk zinciri: dört uzun tüy */
      const K = KUY0.map(p => V(p.x * k, p.y, p.z)), eg = new THREE.CatmullRomCurve3(K, false, 'centripetal'), kb = []; for (let j = 0; j < NK; j++) { kb.push({ ad: 'ku' + s + j, mil: K[j].toArray(), g: [] }); } P.push(...kb);
      [[0, 1, 1.0], [-1.25, .92, .86], [1.15, .84, .86], [-.75, .70, .72], [.7, .60, .70]].forEach(([yan, boy, en], j) => { const e = serit(eg, yan * k, boy, en, s, .05 * j); T.push({ kuyruk: e.orta, ord: .70 + j * .07, sal: .8, yan: 2, ang: 0 }); kb[0].g.push({ g: e.g, sal: T.length, renk: '#ffffff', tur: 'duz', cizgi: .7 }); });
    });
    P.forEach(p => { if (!p.g || !p.g.length) delete p.g; }); return P;
  }
  /* kuyruk tüyü: eğri boyunca, ucunda yıldız gözü olan yassı şerit; kemik ağırlığı zincire yayılır */
  function serit(eg, yan, boy, en, s, yuk) {
    const n = MV.pc ? 44 : 34, P = [], N = [], U = [], I = [], SI = [], SW = [], O = [], p = V(), T = V(), x = V(), y = V(), ad = []; for (let j = 0; j < NK; j++) ad.push('ku' + s + j);
    const merkez = t => { const u = t * boy; eg.getPoint(u, p); eg.getTangent(u, T); x.crossVectors(T, a1.set(0, 1, .25)).normalize(); y.crossVectors(x, T).normalize(); if (y.y < 0) { y.negate(); x.negate(); } const sg = T.z * yan < 0 ? 1 : 1; p.addScaledVector(x, yan * sg * t * (1.25 - .35 * t) * (1 + .10 * sin(t * 7))); p.y += yuk; return p; };
    for (let i = 0; i <= n; i++) { const t = i / n; merkez(t); O.push(p.clone()); const g = .24 + .22 * t, go = Math.exp(-Math.pow((t - .885) / .062, 2)), hw = en * (g + .42 * go) * (t > .93 ? Math.sqrt(max(0, 1 - Math.pow((t - .93) / .07, 2))) : 1) * yum(-.05, .10, t) + .012, th = .05;
      [[-1, 0], [0, 1], [1, 0], [0, -1]].forEach(([a, b]) => { P.push(p.x + x.x * hw * a + y.x * th * b, p.y + x.y * hw * a + y.y * th * b, p.z + x.z * hw * a + y.z * th * b); a2.copy(x).multiplyScalar(a * .8).addScaledVector(y, b || .4).normalize(); N.push(a2.x, a2.y, a2.z); U.push(a, t); const f = t * boy * (NK - 1), k = min(NK - 2, Math.floor(f)); SI.push(k, k + 1, 0, 0); SW.push(1 - (f - k), f - k, 0, 0); }); }
    for (let i = 0; i < n; i++) for (let j = 0; j < 4; j++) { const a = i * 4 + j, b = i * 4 + (j + 1) % 4; I.push(a, a + 4, b, b, a + 4, b + 4); }
    /* yüz yönü: üst yüz yukarı baksın */
    { const q = (a, b, c) => { a1.fromArray(P, a * 3); a2.fromArray(P, b * 3).sub(a1); a3.fromArray(P, c * 3).sub(a1); a2.cross(a3); return a2.x * N[a * 3] + a2.y * N[a * 3 + 1] + a2.z * N[a * 3 + 2]; }; let t = 0; for (let i = 24; i < 120; i += 3) t += q(I[i], I[i + 1], I[i + 2]); if (t < 0) for (let i = 0; i < I.length; i += 3) { const a = I[i + 1]; I[i + 1] = I[i + 2]; I[i + 2] = a; } }
    const g = new THREE.BufferGeometry(), f = (a, k) => new THREE.Float32BufferAttribute(a, k); g.setAttribute('position', f(P, 3)); g.setAttribute('normal', f(N, 3)); g.setAttribute('uv', f(U, 2)); g.setAttribute('skinIndex', new THREE.Uint8BufferAttribute(SI, 4)); g.setAttribute('skinWeight', f(SW, 4)); g.setIndex(I); g.userData.kemik = ad;
    return { g, orta: t => { const q = kis(t, 0, 1) * n, i = min(n - 1, Math.floor(q)); return a1.copy(O[i]).lerp(O[i + 1], q - i); } };
  }
  /* ---------- tüy öznitelikleri: tuyP (dönme yeri, sıra), tuyK (katlanma açısı | kuyrukta t, evre, salınım, yan) ---------- */
  function oznitelik(g, tablo) {
    const s = g.attributes.sal, uv = g.attributes.uv, n = s.count, A = new Float32Array(n * 4), B = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) { const k = Math.round(s.getX(i)) - 1, j = i * 4; if (k < 0) { A[j + 3] = -1; continue; } const t = tablo[k], p = t.kuyruk ? t.kuyruk(uv.getY(i)) : t.p; A[j] = p.x; A[j + 1] = p.y; A[j + 2] = p.z; A[j + 3] = t.ord; B[j] = t.kuyruk ? uv.getY(i) : t.ang * (t.yan < 0 ? -1 : 1); B[j + 1] = (k * 2.399) % 6.283; B[j + 2] = t.sal; B[j + 3] = t.yan; }
    return { tuyP: new THREE.BufferAttribute(A, 4), tuyK: new THREE.BufferAttribute(B, 4) };
  }
  const VBAS = `attribute vec4 tuyP,tuyK; uniform float uDog,uKatL,uKatR,uTz,uEsin; varying vec4 vTu;\n`;
  const VGOV = tip => `#include <begin_vertex>
    { float o=tuyP.w, a=o<0.?clamp(uDog*2.6-.2,0.,1.):clamp((uDog*1.25-o)/.25,0.,1.); vTu=vec4(a,0.,o,tuyK.w>1.5?1.:0.);
      ${tip === 'yigin' ? `if(o<0.){ transformed*=1.-smoothstep(.05,.45,uDog); a=0.; if(uDog>.45) transformed=vec3(0.,-500.,0.); } else { vec3 d=transformed-tuyP.xyz; a=clamp((uDog*1.6-o)/.45,0.,1.); vTu.x=a; float yk=a*a, w=yk*2.6+tuyK.y*.1, sc=1.-smoothstep(.55,1.,a); float cs=cos(w),sn=sin(w); vec3 pv=tuyP.xyz; pv.xz=mat2(cs,sn,-sn,cs)*pv.xz*(1.+yk*.8); pv.y+=yk*5.5; d.yz=mat2(cos(w*2.),sin(w*2.),-sin(w*2.),cos(w*2.))*d.yz; transformed=sc<.02?vec3(0.,-500.,0.):pv+d*sc; }`
      : `if(o>=0.){ vec3 d=transformed-tuyP.xyz; float s;
        if(tuyK.w>1.5){ s=smoothstep(0.,.12,a*1.13-tuyK.x); }
        else { float L=length(d); vTu.y=L; s=a<=0.?0.:1.-pow(1.-a,3.)*(1.-a*1.6); float g=tuyK.x*(tuyK.w>0.?uKatL:uKatR); if(tuyK.w!=0.){ vec3 N=vec3(0.,${sT.toFixed(5)},${cT.toFixed(5)}); float cs=cos(g),sn=sin(g); d=d*cs+cross(N,d)*sn+N*dot(N,d)*(1.-cs); d+=N*sin(uTz*2.1-L*.75+tuyK.y*.25)*L*L*.0075*uEsin; } else d*=1.+.03*sin(uTz*2.+tuyK.y); }
        transformed=tuyP.xyz+d*s; if(s<.02) transformed=vec3(0.,-500.,0.); }`} }`;
  function yama(m, u, tip) { const es = m.onBeforeCompile, ak = m.customProgramCacheKey, bo = m.side !== THREE.BackSide; m.onBeforeCompile = (s, c) => { es.call(m, s, c); Object.assign(s.uniforms, u); s.vertexShader = VBAS + s.vertexShader.replace('#include <begin_vertex>', VGOV(tip)); if (bo) s.fragmentShader = 'varying vec4 vTu;\n' + s.fragmentShader.replace('mix(1.18-uKap*1.05,', 'mix(1.0-uKap*.95,').replace('-.20*q.x*q.x, al=mix(-1.25+uGul*.22,', '-.62*q.x*q.x-.04*q.x*sd, al=mix(-.92+uGul*.14,').replace('+.16*q.x*q.x;', '+.50*q.x*q.x;').replace('step(us,1.1)', '1.'); }; m.customProgramCacheKey = () => 'anka' + tip + ak.call(m); m.needsUpdate = true; }
  /* renk: tüy dokusu, yıldızlı kuyruk, tutuşma, gökkuşağı, altın parlama, unutma sisi */
  const DESEN = `
    float fa=vTu.x, ax=abs(u.x), vv=u.y, tu=step(10.5,id)*step(id,11.5);
    if(tu>.5&&vTu.w<.5){ c*=mix(.74,1.05,smoothstep(0.,.45,vv)); float br=abs(fract(vv*10.-ax*1.7)-.5); c=mix(c,c*vec3(.70,.70,.80),(1.-smoothstep(.05,.20,br))*.42*smoothstep(.12,.3,ax)); c=mix(c,min(c*1.45+vec3(.16,.13,.05),1.),(1.-smoothstep(.05,.11,ax))*(1.-vv*.8)*.9); c=mix(c,min(c*1.3+vec3(.12,.10,.04),1.),smoothstep(.62,.95,ax)*.75); c*=1.-.38*smoothstep(.86,1.,ax)*(1.-vv*.5); isl=.10; duz=.25; }
    if(vTu.w>.5){ float ak=vv*9.-uTz*.55, n1=gr(vec2(u.x*1.6+3.,ak)); vec3 ir=mix(R(8,120,118),R(34,58,170),smoothstep(.25,.75,n1)); ir=mix(ir,R(92,52,190),smoothstep(.55,.95,gr(vec2(u.x*1.3+9.,ak*.6+4.)))*.8); ir=mix(ir,R(40,225,190),(1.-smoothstep(.0,.16,abs(n1-.52)))*.55);
      vec2 hc=vec2(u.x*2.5+2.5,vv*46.-uTz*1.1), hi=floor(hc), hf=fract(hc)-.5; float rs=hs(hi+7.); hf-=(vec2(hs(hi),hs(hi+3.))-.5)*.5; float yl=step(.38,rs)*(1.-smoothstep(.03,.30,length(hf*vec2(1.,.8))))*(.6+.4*sin(uTz*4.+rs*40.)); ir+=vec3(1.,.96,.78)*yl*1.3;
      ir=mix(ir,R(255,208,84),smoothstep(.80,.92,ax)); c=mix(R(20,190,140),ir,smoothstep(.02,.14,vv));
      vec2 gq=vec2(u.x*1.02,(vv-.885)*11.5); float ge=length(gq); if(vv>.76){ c=mix(c,R(255,196,64),1.-ks(1.0,ge)); c=mix(c,R(255,120,60),1.-ks(.82,ge)); c=mix(c,R(28,214,160),1.-ks(.66,ge)); c=mix(c,R(30,44,140),1.-ks(.46,ge)); float yk4=sqrt(abs(gq.x)*.95)+sqrt(abs(gq.y)*.75), nb=.92+.08*sin(uTz*2.2+vTu.z*30.); c=mix(c,R(120,150,255),(1.-smoothstep(.0,.44,ge))*.55); c=mix(c,vec3(1.,.97,.80),1.-smoothstep(.50*nb,.66*nb,yk4)); c=mix(c,vec3(1.),1.-smoothstep(.02,.12,ge)); }
      duz=.8; isl=0.; }
    if(uGok>.01&&(id<.5||id>6.5)&&(id<11.5)){ float hu=length(p-vec3(0.,4.2,0.))*.105-uTz*.10+vTu.z*.10; vec3 rn=clamp(abs(fract(hu+vec3(0.,.667,.333))*6.-3.)-1.,0.,1.); rn=mix(vec3(dot(rn,vec3(.3,.5,.2))),rn,.86); rn=rn*rn*.9+.08; float lu=clamp(dot(c,vec3(.3,.55,.15)),0.,1.); c=mix(c,rn*(.45+.95*lu)+vec3(.16)*lu,uGok*.90); duz=max(duz,.35*uGok); }
    { float ds=length(p-vec3(0.,4.,.5)); c+=vec3(1.,.62,.20)*tu*(1.-vTu.w)*smoothstep(.55,1.,vv)*uIsi*(.16+.12*sin(uTz*2.4-ds*.8)); }
    if(uSol>.005){ float ls=dot(c,vec3(.3,.5,.2)); c=mix(c,vec3(.62,.60,.56)*(.55+.75*ls)+c*.18,uSol*.72); }
    if(uAlt>.005){ float dl=.5+.5*sin(p.y*1.6+p.x*.35-uTz*5.); c=mix(c,c*1.15+vec3(.55,.34,.06)*dl,uAlt); c=mix(c,vec3(1.,.74,.20),uAlt*dl*.38); duz=max(duz,uAlt*.5); }
    if(fa<.999){ float yn=fa*1.55-tu*vv*.5, lu=dot(c,vec3(.3,.5,.2)); vec3 ku=vec3(.23,.215,.27)*(.65+1.1*lu); float kr=smoothstep(.02,.30,yn)*(1.-smoothstep(.62,1.02,yn)); c=mix(ku,c,smoothstep(.25,.75,yn)); c=mix(c,mix(vec3(1.,.40,.08),vec3(1.,.90,.45),smoothstep(.25,.7,yn)),kr); duz=max(duz,kr); }
    if(uSisK>.005){ float n2=gr(p.xy*.55+vec2(uTz*.12,-uTz*.09)+p.z*.3)*.65+gr(p.xy*1.5-uTz*.15)*.35; c=mix(c,mix(R(112,84,176),R(206,178,240),n2),uSisK*smoothstep(.12,.62,n2+uSisK*.28)*.86); vec2 pc=floor(p.xy*3.2), pf=fract(p.xy*3.2)-.5; float pr=hs(pc); c+=vec3(1.,.86,1.)*step(.80,pr)*(1.-smoothstep(.02,.22,length(pf)))*max(0.,sin(uTz*2.6+pr*60.))*uSisK*.9; }`;

  /* ---------- ışıltı: tek çizimde üç ışık yuvarlağı (arka hale, taç, top) ---------- */
  function haleYap(u, arka) { // arka: yer çizildikten sonra, bedenden önce boyanır (yere girip kesilmesin)
    const P = [], K = []; for (let i = arka ? 0 : 1; i < (arka ? 1 : 3); i++) [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]].forEach(a => { P.push(a[0], a[1], 0); K.push(i); }); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('no', new THREE.Float32BufferAttribute(K, 1));
    const m = new THREE.ShaderMaterial({ transparent: !arka, depthTest: !arka, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: u, vertexShader: `attribute float no; uniform vec4 uYer[3]; uniform vec3 uGeri; varying vec2 q; varying float n; void main(){ int i=int(no+.5); vec4 y=uYer[i]; float b=length(modelMatrix[1].xyz); vec4 m=modelViewMatrix*vec4(y.xyz,1.); q=position.xy; n=no; m.xyz+=vec3(position.xy*y.w*b,0.); m.xyz+=normalize(m.xyz)*(i==0?uGeri.x:i==1?uGeri.y:uGeri.z)*b; gl_Position=projectionMatrix*m; }`,
      fragmentShader: `uniform vec3 uGuc; uniform float uTz,uGok; varying vec2 q; varying float n; void main(){ float r=length(q); if(r>1.) discard; float a=atan(q.y,q.x), d=1.-r; vec3 c; if(n<.5){ float is=.55+.45*sin(a*9.+uTz*.35)*sin(a*5.-uTz*.22); vec3 g=clamp(abs(fract(r*1.1-uTz*.08+vec3(0.,.667,.333))*6.-3.)-1.,0.,1.); c=mix(mix(vec3(1.,.55,.16),vec3(.25,.95,.62),smoothstep(.15,.75,r)),g,uGok*.7)*(d*d*(.35+.65*is))*uGuc.x; } else if(n<1.5) c=vec3(1.,.80,.36)*(pow(d,2.2)*.8+(1.-smoothstep(.0,.06,abs(r-.52)))*.22)*uGuc.y; else c=vec3(1.,.74,.30)*(pow(d,1.7)+.25*d*max(0.,sin(a*8.+uTz)))*uGuc.z; gl_FragColor=vec4(c,1.); }` });
    const a = new THREE.Mesh(g, m); a.frustumCulled = false; a.renderOrder = arka ? 1 : 6; return a;
  }
  /* yıldız tozu: tek nokta ağı. 0-109 kuyruk ırmağı, 110-179 yükselen köz, 180-199 taç */
  const NY = 200;
  function yildizYap(u) {
    const g = new THREE.BufferGeometry(), A = new Float32Array(NY * 3), B = new Float32Array(NY * 3), R = MV.rasgele(41); for (let i = 0; i < NY; i++) { B[i * 3] = R(); B[i * 3 + 1] = i < 110 ? 0 : i < 180 ? 1 : 2; B[i * 3 + 2] = R(); } g.setAttribute('position', new THREE.BufferAttribute(A, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('ek', new THREE.BufferAttribute(B, 3));
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: u, vertexShader: `attribute vec3 ek; uniform float uTz,uPx,uGok; uniform vec3 uYil; varying vec3 r; void main(){ vec4 m=modelViewMatrix*vec4(position,1.); float g=ek.y<.5?uYil.x:ek.y<1.5?uYil.y:uYil.z, b=length(modelMatrix[1].xyz), pr=.45+.55*sin(uTz*(2.+ek.x*3.)+ek.z*40.); r=(ek.y<.5?mix(vec3(.62,.95,1.),vec3(1.,.93,.62),ek.x):ek.y<1.5?mix(vec3(1.,.62,.20),vec3(1.,.90,.50),ek.x):vec3(1.,.92,.60)); r=mix(r,.35+.65*clamp(abs(fract(ek.z+uTz*.1+vec3(0.,.667,.333))*6.-3.)-1.,0.,1.),uGok*.8)*max(pr,0.)*min(g,1.); gl_Position=projectionMatrix*m; gl_PointSize=g<.01?0.:(.20+.34*ek.z)*b*uPx/-m.z*(.6+.4*pr); }`,
      fragmentShader: `varying vec3 r; void main(){ vec2 q=gl_PointCoord*2.-1.; float d=length(q), y=max(0.,1.-d), k=max(0.,1.-abs(q.x*q.y)*22.)*y; gl_FragColor=vec4(r*(y*y*y*1.2+k*k*.7),1.); }` });
    const a = new THREE.Points(g, m); a.frustumCulled = false; a.renderOrder = 7; return a;
  }
  function topYap(u) { const m = new THREE.ShaderMaterial({ uniforms: u, vertexShader: 'varying vec3 n,p; void main(){ n=normalize(normalMatrix*normal); p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: `uniform float uTz,uGok; varying vec3 n,p; ${MV.GLSL} void main(){ float f=1.-max(n.z,0.), w=gr(p.xy*2.4+vec2(p.z*1.7-uTz*.7,uTz*.9))*.65+gr(p.yz*4.6-uTz*.8+p.x)*.35; vec3 c=mix(vec3(1.,.80,.30),vec3(1.,.40,.05),smoothstep(.15,.95,f)); c=mix(c,vec3(1.,.27,.04),smoothstep(.50,.72,w)*.55); c=mix(c,vec3(1.,.97,.70),smoothstep(.58,.80,1.-w)*.9); vec3 g=clamp(abs(fract(p.y*.4-uTz*.15+vec3(0.,.667,.333))*6.-3.)-1.,0.,1.); c=mix(c,g*.6+.4,uGok*.6*f); gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
    }` }); return new THREE.Mesh(new THREE.SphereGeometry(1, 28, 20), m); }
  /* sönmüş tüy yığını */
  let YIG = null;
  function yiginYap(u) {
    if (!YIG) {
      const R = MV.rasgele(77), T = [], L = [{ g: SEKIL.hamur([{ top: [0, .05, 0], r: [1.55, .85, 1.4], renk: '#8d879a' }, { top: [.2, .30, -.1], r: [1.0, .75, .9], renk: '#a19bb0' }], { k: .5, n: 14 }), tur: 'boya' }], n = 96, ad = ['ucus', 'kol', 'orta', 'altin'];
      for (let i = 0; i < n; i++) { const f = Math.sqrt((i + .5) / n), a = i * 2.39996, r = f * 2.35, y = 1.28 * Math.sqrt(max(0, 1 - f * f * .96)) + .06, eg = kis(f * 1.05, .1, 1.12), yo = V(sin(a) * cos(eg), -sin(eg), cos(a) * cos(eg)), no = V(sin(a) * sin(eg), cos(eg), cos(a) * sin(eg)), sp = (R() - .5) * 1.5; yo.applyAxisAngle(no, sp); no.applyAxisAngle(yo, (R() - .5) * .5); const x = V().crossVectors(yo, no), Lb = 1.15 + R() * .9, M = new THREE.Matrix4().makeBasis(x, yo, no).setPosition(sin(a) * r * .82, y + R() * .12, cos(a) * r * .78 ); T.push({ p: V().setFromMatrixPosition(M), ord: kis(.10 + (1 - f) * .55 + R() * .22, 0, 1), ang: 0, sal: 1, yan: 0 }); L.push({ g: tuyG(Lb, .62 + R() * .2, { n: 6, kiv: -.12 + R() * .2, egri: (R() - .5) * .25 }), M, sal: i + 1, renk: gecis(Lb, BOYA[ad[i % 4]]), tur: 'duz', cizgi: .7 }); }
      const g = SEKIL.birlestir(L), o = oznitelik(g, T), cg = SEKIL.cizgiGeo(g); [g, cg].forEach(q => { q.setAttribute('tuyP', o.tuyP); q.setAttribute('tuyK', o.tuyK); }); YIG = { g, cg };
    }
    const m = SEKIL.malzeme({ yeni: true, u: u.renk, isl: .15, desen: DESEN + ' if(vTu.z<0.){ c=mix(c*.8,vec3(1.,.56,.18),uKor*smoothstep(.45,1.2,p.y)*.75); } else c=mix(c,vec3(1.,.55,.18),uKor*(1.-smoothstep(.0,.45,vv))*(1.-smoothstep(.2,1.5,length(p.xz)))*.7);' }), k = SEKIL.cizgi(3.5, { yeni: true }); yama(m, u.sekil, 'yigin'); yama(k, u.sekil, 'yigin'); const G = new THREE.Group(), a = new THREE.Mesh(YIG.g, m), b = new THREE.Mesh(YIG.cg, k); a.frustumCulled = b.frustumCulled = false; b.name = 'kontur'; G.add(a, b); return G;
  }

  /* ---------- yavru: yumurta biçimli, tombul, ince tüylü civciv (boyu ~.95) ---------- */
  function civciv() {
    const P = [], ince = (L, w, x, y, z, rx, ry, rz, boya) => ({ g: tuyG(L, w, { n: 4, kiv: .12, kalin: .02 }), konum: [x, y, z], donme: [rx, ry, rz], renk: boya, tur: 'boya', cizgi: 0 }), pus = [];
    for (let s = 1; s < 4; s++) for (let i = 0; i < 11; i++) { const a = (i + (s & 1) * .5) / 11 * 2 * PI, y = .24 + s * .095, r = [.31, .365, .365, .335][s]; if (cos(a) > .25) continue; const M = new THREE.Matrix4().makeRotationY(a).multiply(new THREE.Matrix4().makeTranslation(0, y + .05, r * .94)).multiply(new THREE.Matrix4().makeRotationX(PI - .30)); pus.push({ g: tuyG(.13, .12, { n: 3, kiv: -.5, kalin: .02 }), M, renk: s < 2 ? (cos(a) > .3 ? '#f3f3c4' : '#a0ecca') : (cos(a) > .5 ? '#d2f7da' : '#8fe8c2'), tur: 'boya', cizgi: 0 }); }
    P.push({ ad: 'govde', mil: [0, .12, 0], g: [{ tur: 'tuy', g: SEKIL.hamur([{ top: [0, .33, 0], r: [.39, .31, .36], renk: '#9becc9' }, { top: [0, .64, .02], r: [.285, .28, .275], renk: '#7fe3bb' }, { boya: true, top: [0, .32, .34], r: [.27, .26, .22], renk: '#fff3cc', sert: .15 }, { boya: true, top: [0, .57, .32], r: [.24, .13, .16], renk: '#d9fbe6', sert: .1 }], { k: .22, n: NN(24) }) }, ...pus,
      { g: SEKIL.koni(.052, .13, { egri: .45, kes: 8 }), konum: [0, .575, .285], donme: [PI / 2 + .1, 0, 0], renk: ['#ff9d2a', '#ffd04a'], tur: 'parlak', cizgi: .5 },
      { g: SEKIL.top(.05, { seg: 8, y: .6, z: .5 }), konum: [.215, .535, .215], donme: [0, .7, 0], renk: '#ffb0a0', tur: 'boya', cizgi: 0, cift: true }] });
    P.push({ ad: 'sorguc', ust: 'govde', mil: [0, .88, 0], yay: { sert: 60, sonum: 4, uc: [0, .3, 0], sallan: .10, hiz: 2.4 }, g: [{ g: SEKIL.boru([[0, .86, -.02], [-.05, 1.06, -.05], [.02, 1.22, -.05], [.15, 1.20, -.03], [.16, 1.08, -.02], [.08, 1.07, -.02]], .034, .014, { seg: 18, kes: 7 }), renk: ['#35d79d', '#ffd04a', '#ff9a3c'], tur: 'parlak', cizgi: .5 }] });
    ['L', 'R'].forEach((y, i) => { const k = i ? -1 : 1; P.push({ ad: 'kanat' + y, ust: 'govde', mil: [.33 * k, .46, 0], g: [0, 1, 2].map(j => ({ g: tuyG(.34 - j * .05, .17, { n: 6, kiv: .10, kalin: .03 }), M: new THREE.Matrix4().makeScale(k, 1, 1).multiply(new THREE.Matrix4().makeTranslation(.34, .50 - j * .015, .10 - j * .05)).multiply(new THREE.Matrix4().makeRotationY(.55)).multiply(new THREE.Matrix4().makeRotationZ(-PI + .95 - j * .28)), renk: j ? '#4fd9a4' : '#ffd668', tur: 'boya', cizgi: .4 })) }, { ad: 'ayak' + y, mil: [.13 * k, .1, .05], g: [{ g: SEKIL.boru([[.13 * k, .14, .02], [.13 * k, .03, .05]], .03, .028, { seg: 3, kes: 6 }), renk: '#ffa030', tur: 'parlak', cizgi: .4 }, ...[-.5, 0, .5].map(a => ({ g: SEKIL.boru([[.13 * k, .03, .05], [.13 * k + sin(a) * .11, .02, .05 + cos(a) * .12]], .028, .018, { seg: 3, kes: 6 }), renk: '#ffb53c', tur: 'parlak', cizgi: .4 }))] }); });
    return P;
  }

  /* ---------- pozlar: yalnız sıradan duruştan (S0) farklı olanlar yazılır. adım listesi: [saniye, {…}] ---------- */
  const S0 = { kat: .0, kal: 0, sup: 0, carp: .05, hz: .42, yan: 0, y: 0, x: 0, z: 0, egim: 0, don: 0, bx: 0, by: 0, bz: 0, bp: .50, bd: 0, br: 0, gaga: 0, ku1: 0, ku2: 0, kuS: 1, isi: .55, topu: 0, gok: 0, boy: 1, dog: 1, goz: 1, tac: 1, kor: 0, sol: 0, yav: 0 };
  const FR = { yav: 1.3, kat: 1.1, kal: 1.25, sup: 1.6, y: 1.2, egim: 1.1, bx: 1.3, by: 1.2, bz: 1.2, bp: 1.7, bd: 1.6, br: 1.5, topu: 1.3, boy: 1.2, ku1: .6, ku2: .7, gaga: 4, goz: 3, gok: 1.4, hz: 2, carp: 1.6 };
  const POZ = {
    normal: { hal: 'dur' },
    kul: { hal: 'uykulu', aninda: { dog: 0 }, dog: 0, kat: 1, tac: 0, isi: 0, kor: .55, goz: 0, by: -4.6, bz: .3, y: -1.2 },
    uyku: { hal: 'uykulu', kat: 1, y: -1.45, by: -4.1, bz: 1.5, bp: .42, br: .22, goz: 0, isi: .12, tac: .35, carp: .015, hz: .25, kuS: .3 },
    uyanis: { hal: 'uykulu', sure: 2.6, sonra: 'dinle', adim: [[0, { kat: 1, y: -1.0, by: -2.8, bz: .9, bp: .3, goz: .5, isi: .3 }], [1.0, { kat: 0, kal: -.25, sup: .3, y: -.3, by: -.8, bp: .45, goz: 1, hal: 'saskin', isi: .5 }], [1.8, { kal: .15, sup: 0, y: 0, by: .1, bp: .5, isi: .8, hal: 'mutlu' }]] },
    dinle: { hal: 'saskin', kal: -.22, sup: .22, br: .30, bp: .48, bd: .2, bz: .35, by: -.3, isi: .4 },
    hazir1: { hal: 'saskin', kat: 0, kal: .42, sup: -.42, y: .3, by: .25, bp: .5, isi: 1.1, gaga: .2, carp: .03 },
    vur1: { hal: 'dur', sure: 1.1, sonra: 'normal', kal: -.40, sup: .62, y: -.15, by: -.5, bz: .7, bp: .28, gaga: .7, isi: 1.4, carp: 0 },
    hazir2: { hal: 'mutlu', kal: .1, sup: -.75, y: .1, egim: -.16, bz: -.4, bp: .35, isi: .9 },
    vur2: { hal: 'dur', sure: 1.4, sonra: 'normal', kal: .05, sup: .85, carp: .32, hz: 2.2, egim: .22, bz: .5, bp: .35, gaga: .4, isi: 1.1 },
    hazir3: { hal: 'mutlu', kal: .2, y: -.3, ku2: 1, don: -.35, bp: .3, isi: .9 },
    vur3: { hal: 'dur', sure: 1.3, sonra: 'normal', ku2: 0, don: .5, kuS: 3, bp: .3, isi: 1.1, gaga: .3 },
    sersem: { hal: 'sersem', kal: -.42, sup: .30, y: -1.0, by: -2.9, bz: 1.9, bp: .50, br: .16, gaga: .25, isi: .15, tac: .8, carp: .02, sal: 1 },
    hatirla: { hal: 'mutlu', kal: .30, sup: -.10, y: .5, by: .45, bp: .55, gaga: .25, isi: 1.5, carp: .07, hz: .6, altin: 1 },
    egil: { hal: 'sevinc', sup: .10, kal: .02, y: -.95, egim: .22, by: -3.6, bz: 2.9, bp: .50, isi: .9, carp: .015 },
    sevin: { hal: 'sevinc', kal: .28, carp: .24, hz: 1.7, y: .55, by: .2, bp: .5, gaga: .45, ku2: .9, isi: 1.4, zip: 1 },
    ucus: { hal: 'mutlu', y: 3.4, egim: .30, kal: .06, carp: .50, hz: .95, bz: .5, by: -.6, bp: .50, ku1: 1, isi: 1, kuS: 1.4 },
    yavru: { hal: 'mutlu', yav: 1, kat: 0, tac: 0, isi: .10, carp: .02 },
    isikTopu: { hal: 'mutlu', kat: 1, topu: 1, isi: 1.5, bp: .2, by: -1, carp: 0 },
    gokkusagi: { hal: 'mutlu', boy: 2, gok: 1, kal: .30, sup: -.12, y: .35, bp: .5, by: .3, isi: 1.4, ku2: .55, carp: .10, hz: .5, gaga: .15 }
  };
  Object.assign(POZ, { saldiri1: { sure: .95, hal: 'saskin', kal: .42, sup: -.42, y: .3, by: .25, bp: .5, isi: 1.1, sonra: 'vur1' }, saldiri2: Object.assign({}, POZ.hazir2, { sure: .95, sonra: 'vur2' }), saldiri3: Object.assign({}, POZ.hazir3, { sure: .95, sonra: 'vur3' }), sasir: POZ.dinle });

  /* ---------- ışık tüyü ---------- */
  let TG = null; const tuyB = [];
  function tuyKur() {
    const U = { uTz: { value: 0 } }; const g = SEKIL.birlestir([{ g: tuyG(1.75, .78, { n: 14, egri: .13, kiv: .10, kalin: .06, uc: .62 }), konum: [0, .32, 0], renk: '#ffffff', tur: 'duz' }, { g: SEKIL.boru([[0, -.05, 0], [0, .2, 0], [.005, .5, .005]], .03, .045, { seg: 4, kes: 6 }), renk: '#fff3c0', tur: 'isik' }]);
    const m = new THREE.ShaderMaterial({ uniforms: U, side: THREE.DoubleSide, vertexShader: 'attribute vec3 color; varying vec2 u; varying vec3 n; varying float w; uniform float uTz; void main(){ u=vec2(uv.x-floor(uv.x/100.)*100.-50.,uv.y); w=floor(uv.x/100.); n=normalize(normalMatrix*normal); vec3 p=position; p.z+=sin(uTz*2.6+modelMatrix[3].x*3.)*p.y*p.y*.03; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }',
      fragmentShader: `uniform float uTz; varying vec2 u; varying vec3 n; varying float w; ${MV.GLSL} void main(){ vec3 c=vec3(1.,.9,.55); if(w>10.5){ float v=u.y, a=abs(u.x); c=mix(R(24,214,150),R(150,240,110),smoothstep(.05,.35,v)); c=mix(c,R(255,220,90),smoothstep(.32,.58,v)); c=mix(c,R(255,140,52),smoothstep(.62,.95,v)); float b=abs(fract(v*12.-a*1.6-uTz*.4)-.5); c=mix(c,c*.72,(1.-smoothstep(.05,.18,b))*.5*smoothstep(.1,.3,a)); c=mix(c,vec3(1.,.98,.80),1.-smoothstep(.06,.14,a)); c=mix(c,vec3(1.,.95,.62),smoothstep(.62,.80,a)*(1.-smoothstep(.86,.93,a))); c=mix(c,R(150,72,20),smoothstep(.90,.97,a)); float s=fract(v*.8-uTz*.35); c+=vec3(.5,.42,.22)*smoothstep(.0,.08,s)*(1.-smoothstep(.08,.25,s)); } c*=.88+.16*abs(n.z); gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
      }` });
    /* tek ek ağ: arkadaki ışık yuvarlağı (kameraya döner) + yerdeki ince halka */
    const P = [], K = []; [0, 1].forEach(k => [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]].forEach(a => { P.push(a[0], a[1], 0); K.push(k); })); const hg = new THREE.BufferGeometry(); hg.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); hg.setAttribute('no', new THREE.Float32BufferAttribute(K, 1));
    const hm = () => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uTz: U.uTz, uYer: { value: 0 }, uYk: { value: 0 }, uG: { value: 1 } }, vertexShader: 'attribute float no; uniform float uYer,uYk; varying vec2 q; varying float k; void main(){ q=position.xy; k=no; vec4 m; if(no<.5){ m=modelViewMatrix*vec4(0.,1.1+uYk,0.,1.); m.xy+=position.xy*1.45; m.z-=.5; } else m=modelViewMatrix*vec4(position.x*1.15,.05,position.y*1.15,1.); gl_Position=projectionMatrix*m; }',
      fragmentShader: 'uniform float uTz,uYer,uG; varying vec2 q; varying float k; void main(){ float r=length(q); if(r>1.) discard; float d=1.-r; vec3 c=k<.5?vec3(1.,.72,.28)*d*d*(.42+.08*sin(uTz*3.)):vec3(1.,.82,.36)*uYer*(d*d*.40+(1.-smoothstep(.0,.05,abs(r-(.55+.30*fract(uTz*.45)))))*(1.-fract(uTz*.45))*.40); gl_FragColor=vec4(c*uG,1.); }' });
    TG = { g, m, hg, hm, U };
  }
  function tuy() {
    if (!TG) tuyKur(); const G = tuyB.pop() || (() => { const grup = new THREE.Group(), t = new THREE.Mesh(TG.g, TG.m), a = new THREE.Mesh(TG.hg, TG.hm()); a.renderOrder = 5; a.frustumCulled = t.frustumCulled = false; grup.add(t, a); return { grup, t, a }; })();
    const o = { grup: G.grup, durum: 'bekle', x: 0, y: 0, z: 0, yer: 0, k: 0, s: 1, f: 0, hed: null };
    const sekil = () => { G.a.material.uniforms.uYk.value = G.t.position.y; };
    o.dus = (x, z, sn = 1.6, y0 = 9, yer = 0) => { Object.assign(o, { durum: 'dus', x, z, sn, y0, yer, k: 0, f: (x * 1.7 + z * 2.3) % 6.28 }); G.grup.position.set(x, yer, z); G.grup.visible = true; G.grup.scale.setScalar(1); G.a.material.uniforms.uYer.value = 0; G.a.material.uniforms.uG.value = 1; o.guncelle(0); return o; };
    o.sapla = (x, z, yer = 0) => { o.dus(x, z, 1, 1, yer); o.durum = 'yerde'; o.k = 1; o.guncelle(0); return o; };
    /* hedefe (nesne, her kare okunur; dünya konumu) uçar ve erir */
    o.topla = (hed, sn = .55) => { if (o.durum !== 'yerde' && o.durum !== 'dus') return o; o.durum = 'topla'; o.hed = hed; o.ts = sn; o.k = 0; o.bx = G.grup.position.x; o.by = G.grup.position.y + G.t.position.y; o.bz = G.grup.position.z; G.t.position.set(0, 0, 0); return o; };
    o.birak = () => { G.grup.removeFromParent(); G.grup.visible = false; o.durum = 'bitti'; tuyB.push(G); };
    o.guncelle = (dt, tt) => { TG.U.uTz.value = tt !== undefined ? tt : ANKA.t += 0; const t = G.t;
      if (o.durum === 'dus') { o.k = min(1, o.k + dt / o.sn); const k = o.k, kal = 1 - k, sl = min(1, kal * 2.2); t.position.set(sin(k * 9 + o.f) * 1.1 * sl, o.y0 * kal * (1 - .25 * k), cos(k * 7 + o.f) * .5 * sl); t.rotation.set(-.35 + PI * .0, k * 5 * sl, sin(k * 9 + o.f + 1.2) * .75 * sl); if (k >= 1) { o.durum = 'yerde'; o.f2 = 0; if (o.saplandi) o.saplandi(o); } }
      else if (o.durum === 'yerde') { o.f2 = (o.f2 || 0) + dt; const e = Math.exp(-5 * o.f2), a = G.a.material.uniforms; t.position.set(0, -.12, 0); t.rotation.set(-.42, sin(o.f) * .55, sin(o.f2 * 26) * .22 * e + sin(o.f2 * 1.6 + o.f) * .05); a.uYer.value = MV.yak(a.uYer.value, 1, 6, dt || .2); }
      else if (o.durum === 'topla') { o.k = min(1, o.k + dt / o.ts); const k = o.k * o.k * (3 - 2 * o.k), h = o.hed; G.a.material.uniforms.uYer.value = 0; G.grup.position.set(o.bx + (h.x - o.bx) * k, o.by + (h.y - o.by) * k + sin(PI * k) * 1.3, o.bz + (h.z - o.bz) * k); G.grup.scale.setScalar(1 - .75 * k); t.rotation.y += dt * 14; if (o.k >= 1) { o.durum = 'bitti'; if (o.bitti) o.bitti(o); o.birak(); } }
      sekil(); return o; };
    G.grup.visible = false; return o;
  }

  const ANKA = window.ANKA = { REN, BAS0, POZ: Object.keys(POZ), t: 0, tuy,
    olustur(o = {}) {
      const uTz = { value: 0 }, uGok = { value: 0 }, uIsi = { value: .5 }, uAlt = { value: 0 }, uSisK = { value: 0 }, uKor = { value: 0 }, uSol = { value: 0 }, uDog = { value: 1 }, uKatL = { value: 0 }, uKatR = { value: 0 }, uEsin = { value: 1 };
      const RU = { uTz, uGok, uIsi, uAlt, uSisK, uKor, uSol }, SU = { uDog, uKatL, uKatR, uTz, uEsin };
      const kk = KUKLA.kur({ ad: 'anka', parcalar, u: RU, kontur: 3.6, isl: .25, nefes: .7, nefesKemik: 'govde', desen: DESEN,
        yuz: { ust: 'bas', goz: [[.36, BAS0.y + .10, BAS0.z + .46], .295], acik: .46, egim: .34, iris: '#ff9d1e', irisBoy: .86, ten: '#2fd6a0', kas: false, tur: 'yuvarlak', cukur: .72 } });
      { const g = kk.ag.geometry; if (!ANKA._oz) ANKA._oz = oznitelik(g, TABLO); [g, kk.cizgi.geometry].forEach(q => { if (!q.attributes.tuyP) { q.setAttribute('tuyP', ANKA._oz.tuyP); q.setAttribute('tuyK', ANKA._oz.tuyK); } }); }
      yama(kk.ag.material, SU, 'kus'); yama(kk.cizgi.material, SU, 'kus'); kk.ag.frustumCulled = kk.cizgi.frustumCulled = false;
      const grup = new THREE.Group(), ic = new THREE.Group(), p = kk.p; grup.name = 'anka'; grup.add(ic); ic.add(kk.grup);
      const uYer = { value: [new THREE.Vector4(0, 4.6, -1, 11), new THREE.Vector4(0, 8.4, 1.6, 2.1), new THREE.Vector4(0, 3, 0, 4)] }, uGuc = { value: V(.5, 1, 0) }, hu = { uYer, uGuc, uTz, uGok, uGeri: { value: V(0, 1.2, -2.6) } }, hale = haleYap(hu), arka = haleYap(hu, true);
      let cv2 = null; const civ = () => { if (cv2) return cv2; cv2 = KUKLA.kur({ ad: 'anka_yavru', parcalar: civciv, kontur: 2.2, isl: .15, nefes: 1.6, yuz: { ust: 'govde', goz: [[.135, .665, .235], .118], acik: .34, egim: .40, iris: '#ff9d1e', irisBoy: .88, ten: '#7fe3bb', kas: false, tur: 'yuvarlak', cukur: .7 } }); cv2.ag.renderOrder = cv2.cizgi.renderOrder = 2; cv2.ag.frustumCulled = cv2.cizgi.frustumCulled = false; ic.add(cv2.grup); h.parca.yavru = cv2; return cv2; };
      const uPx = { value: 800 }, uYil = { value: V(1, 1, 1) }, yil = yildizYap({ uTz, uPx, uYil, uGok }), top = topYap({ uTz, uGok }), yig = yiginYap({ renk: RU, sekil: SU }); top.visible = false; ic.add(arka, hale, yil, top, yig); [kk.ag, kk.cizgi, top].concat(yig.children).forEach(m => { m.renderOrder = 2; });
      const S = {}, AD = Object.keys(S0); AD.forEach(a => { S[a] = new Yay1(S0[a], FR[a] || 1.4, a === 'topu' || a === 'dog' ? 1 : .78); }); S.boy.s = .62; S.goz.s = 1;
      const HED = {}, kuP = { L: [], R: [] }, kuT = { L: [], R: [] }, kuD = { L: [], R: [] }, nt = []; boyunEgri(GOG0, BAS0, q1.identity()); for (let i = 0; i < NB; i++) nt.push(bezT(V(), i / (NB - 1)));
      [['L', 1], ['R', -1]].forEach(([s, k]) => { for (let i = 0; i < NK; i++) { kuP[s].push(V(KUY0[i].x * k, KUY0[i].y, KUY0[i].z)); kuT[s].push(V()); kuD[s].push(V()); } for (let i = 0; i < NK; i++) kuD[s][i].copy(kuP[s][min(NK - 1, i + 1)]).sub(kuP[s][max(0, i - 1)]).normalize(); });
      const BZ = V(), sonYer = V(), hiz = V(), bakH = { x: 0, y: 0, var: false }, h = { grup, parca: { kukla: kk, p, ic, hale, arka, yildiz: yil, top, yigin: yig }, S, kk, t: 0, ad: 'normal', pt: 0 };
      let P = POZ.normal, ps = 0, zam = null, faz = 0, sersK = 0, zipK = 0, altH = 0, altK = 0, sisH = 0, gozK = 1, dogus = null, ilk = true, adimNo = -1; const cv = V(), ob = V(), gog = V(), qh = new THREE.Quaternion();
      function yaz(L) { for (const a in L) if (S[a]) S[a].h = L[a]; if (L.hal) yh(L.hal); }
      function yh(a) { kk.yuz.hal(a); if (a === 'dur') kk.yuz.kas(.45).gulus(.6); }
      h.poz = (ad, sure) => {
        if (ad === 'dogus') { h.dogus(sure || 4.5); return h; } const Y = POZ[ad]; if (!Y) return h; dogus = null; const kulden = S.dog.h < .5 && ad !== 'kul'; h.ad = ad; P = Y; h.pt = 0; adimNo = -1; ps = sure || Y.sure || 0; yh(Y.hal || 'dur');
        for (const a of AD) S[a].h = Y[a] !== undefined ? Y[a] : S0[a]; if (ad === 'gokkusagi' && S.topu.p > .5) { S.boy.p = .5; S.topu.f = 2.2; } else S.topu.f = FR.topu; if (Y.aninda) for (const a in Y.aninda) if (a !== 'boy') S[a].simdi(Y.aninda[a]);
        if (kulden) { S.dog.simdi(1); } altH = Y.altin || 0; return h; };
      /* tüy tüy tutuşup doğar; sn sonunda normal duruşa geçer (h.bitti('dogus')) */
      h.dogus = (sn = 4.5) => { h.poz('kul'); h.ad = 'dogus'; dogus = { t: 0, sn }; return h; };
      h.tutus = k => { S.dog.simdi(kis(k, 0, 1)); return h; };                              // elle: 0 kül … 1 bütün tüyler
      h.hedef = (ad, v) => { if (!v) delete HED[ad]; else (HED[ad] = HED[ad] || V()).set(v.x, v.y, v.z); return h; };
      h.goz = k => { gozK = k == null ? 1 : kis(k, 0, 1); return h; }; h.sis = k => { sisH = kis(k, 0, 1); return h; }; h.isikla = k => { altK = kis(k, 0, 1); return h; };
      h.bak = (x, y, z) => { if (x == null) { bakH.var = false; return h; } p.bas.getWorldPosition(BZ); const s = grup.rotation.y, dx = x - BZ.x, dz = z - BZ.z, lx = dx * cos(s) - dz * sin(s), lz = dx * sin(s) + dz * cos(s), u = Math.hypot(lx, lz) || 1; bakH.var = true; bakH.x = kis(Math.atan2(lx, max(.3, lz)), -1, 1); bakH.y = kis(Math.atan2(y - BZ.y, u), -.9, .5); return h; };
      const OF = { bas: ['bas', 0, 0, 0], gaga: ['bas', 0, -.2, 1.4], tac: ['tac', 0, 0, 0], gogus: ['govde', 0, .7, 1.5], kalp: ['govde', 0, .5, .9], sirt: ['govde', 0, 1.0, -1.1], kanatL: ['kanateL', 3.2, 1.6, -1.2], kanatR: ['kanateR', -3.2, 1.6, -1.2], bilekL: ['kanateL', 0, 0, 0], bilekR: ['kanateR', 0, 0, 0], kuyrukL: ['kuL6', 0, 0, 0], kuyrukR: ['kuR6', 0, 0, 0], ayakL: ['bacakL', 0, -2.2, .1], ayakR: ['bacakR', 0, -2.2, .1] };
      h.nokta = (ad, c) => { c = c || V(); if (ad === 'top' || S.topu.p > .6) return top.getWorldPosition(c); const f = OF[ad] || OF.gogus, b = S.yav.p > .6 && cv2 ? cv2.p.govde : p[f[0]]; if (cv2 && b === cv2.p.govde) return cv2.p.govde.localToWorld(c.set(0, ad === 'bas' || ad === 'tac' || ad === 'gaga' ? .55 : .25, 0)); b.updateWorldMatrix(true, false); return c.set(f[1], f[2], f[3]).applyMatrix4(b.matrixWorld); };
      h.bosalt = () => { kk.bosalt(); if (cv2) cv2.bosalt(); grup.removeFromParent(); yig.children.forEach(m => m.material.dispose()); [arka, hale, yil, top].forEach(m => { m.material.dispose(); m.geometry.dispose(); }); };
      h.guncelle = (dt, tt) => {
        h.t += dt; h.pt += dt; ANKA.t = max(ANKA.t, h.t); uTz.value = h.t % 1000; if (!dt && !ilk) return; ilk = false;
        if (dogus) { dogus.t += dt; const k = kis(dogus.t / dogus.sn, 0, 1); S.dog.simdi(k); S.kor.h = .55 + .45 * yum(0, .15, k); if (k > .12) { S.tac.h = yum(.75, 1, k); S.kat.h = 1 - yum(.10, .32, k); S.by.h = -4.6 * (1 - yum(.2, .55, k)); S.y.h = -1.2 * (1 - yum(.2, .5, k)); S.goz.h = yum(.55, .65, k); S.isi.h = 1.3; S.kal.h = .40 * yum(.45, .85, k); S.bp.h = .55; if (k > .55) kk.yuz.hal('mutlu'); } if (k >= 1) { dogus = null; h.poz('normal'); h.ad = 'normal'; if (h.bitti) h.bitti('dogus'); } }
        else if (P.adim) { let i = adimNo; while (i + 1 < P.adim.length && h.pt >= P.adim[i + 1][0]) i++; if (i !== adimNo) { adimNo = i; yaz(P.adim[i][1]); } }
        if (ps && h.pt >= ps && !dogus) { const b = h.ad, s = P.sonra; ps = 0; h.poz(s || 'normal'); if (h.bitti) h.bitti(b); }
        for (let i = 0; i < AD.length; i++) S[AD[i]].adim(dt);
        const s = S, tz = h.t, dg = kis(s.dog.p, 0, 1); faz += dt * max(.05, s.hz.p) * 2 * PI; sersK = MV.yak(sersK, P.sal ? 1 : 0, 3, dt); zipK = MV.yak(zipK, P.zip ? 1 : 0, 3, dt); uDog.value = dg; uGok.value = kis(s.gok.p, 0, 1); uIsi.value = max(0, s.isi.p); uKor.value = kis(s.kor.p + .12 * sin(tz * 2.2) * s.kor.p, 0, 1); uSol.value = kis(s.sol.p, 0, 1); uAlt.value = MV.yak(uAlt.value, max(altK, altH * .42 * (.75 + .25 * sin(tz * 2))), 3, dt); uSisK.value = MV.yak(uSisK.value, sisH, 2.5, dt); uEsin.value = 1 + s.carp.p * 2;
        /* gövde */
        const cr = sin(faz), hav = kis(s.y.p / 1.5, 0, 1), gy = s.y.p + sin(tz * 1.5) * .05 + (-cr * s.carp.p * (.4 + hav * .9)) + zipK * Math.abs(sin(tz * 4.2)) * .55; const kb = p.kok; kb.position.set(s.x.p, KM.y + gy, s.z.p); kb.rotation.set(s.egim.p, s.don.p * .5, sersK * sin(tz * 1.9) * .07, 'YXZ');
        /* baş ve boyun */
        const B = p.bas; ob.set(s.bx.p + sersK * sin(tz * 1.9) * .35, s.by.p, s.bz.p); if (HED.bas) { ob.copy(HED.bas); ob.sub(BAS0); ob.y -= gy; } if (cv.x !== cv.x) cv.set(0, 0, 0); cv.lerp(ob, 1 - Math.exp(-7 * dt)); B.position.copy(BAS0).sub(KM).add(cv); B.position.x += sin(tz * .7) * .08; B.position.y += sin(tz * 1.5 - .7) * .07;
        const byw = bakH.var ? bakH.x * .75 : (.16 + sin(tz * .45) * .14) * (1 - s.gok.p * .5); h._by = MV.yak(h._by || 0, byw, 5, dt); h._bp = MV.yak(h._bp || 0, bakH.var ? kis(bakH.y * .35 + .1, -.18, .2) : 0, 5, dt); kk.yuz.bak(bakH.var ? kis(bakH.x * 1.3 - h._by, -1, 1) : sin(tz * .45) * .3, bakH.var ? kis(bakH.y * 1.4 + .1, -1, .6) : .1);
        e1.set(-(s.bp.p + h._bp) - s.egim.p * .8 + sin(tz * 1.5) * .02, s.bd.p + h._by - s.don.p * .5, s.br.p + sersK * sin(tz * 1.9 + .8) * .14 + sin(tz * .8) * .025, 'YXZ'); qh.setFromEuler(e1); B.quaternion.copy(qh); 
        gog.copy(GOG0).sub(KM); boyunEgri(gog, B.position, qh); for (let i = 0; i < NB; i++) { const b = p['boyun' + i], t = i / (NB - 1); bez(b.position, t); bezT(t1, t); b.quaternion.setFromUnitVectors(nt[i], t1); }
        p.gaga.rotation.x = max(0, s.gaga.p) * .55; p.tac.position.y = TACY + sin(tz * 1.7) * .05; p.tac.rotation.y = tz * .5; p.tac.scale.setScalar(max(.001, kis(s.tac.p, 0, 1.2)));
        kk.yuz.kirp(1 - kis(min(gozK, s.goz.p), 0, 1));
        /* bacaklar */
        const ust = kis((s.y.p - .35) * 1.2, 0, 1); for (let i = 0; i < 2; i++) { const b = p[i ? 'bacakR' : 'bacakL'], k = i ? -1 : 1; b.position.set(.60 * k + s.x.p, 2.3 + gy, .15 + s.z.p); b.scale.y = ust > 0 ? 1 : kis((2.3 + gy) / 2.3, .3, 1.15); b.rotation.set(ust * .9 + (ust > .01 ? sin(tz * 3 + i) * .08 : 0), 0, 0); }
        /* kanatlar */
        const kt = kis(s.kat.p, -.05, 1.05); uKatL.value = uKatR.value = kt; for (let i = 0; i < 2; i++) { const k = i ? -1 : 1, y = i ? 'R' : 'L'; let kal = s.kal.p + sin(faz - .3) * s.carp.p * .55 * (1 - kt) + sersK * sin(tz * 1.9) * .05 * k, sup = s.sup.p + cr * s.carp.p * .85 * (1 - kt); const H = HED['kanat' + y];
          if (H) { a1.copy(H).sub(OMZ); a1.x = H.x * k - OMZ.x; a1.y -= gy; const X = max(.4, a1.x), Y = a1.dot(YUKK), Z = a1.dot(DIK); kal = kis(Math.atan2(Y, X) - .45, -1.1, .8); sup = kis(Math.atan2(Z, X), -.7, 1.2); } h['_k' + y] = kal = MV.yak(h['_k' + y] ?? kal, kal, H ? 9 : 40, dt); h['_s' + y] = sup = MV.yak(h['_s' + y] ?? sup, sup, H ? 9 : 40, dt);
          const ge = sin(faz - .9) * s.carp.p * (1 - kt), gg = sin(faz - 1.6) * s.carp.p * (1 - kt); q1.setFromAxisAngle(DIK, k * (kal + kt * KAT[0])); q2.setFromAxisAngle(YUKK, -k * (sup * .75 + kt * .10)); p['kanat' + y].quaternion.copy(q1).multiply(q2);
          q1.setFromAxisAngle(DIK, k * (kt * KAT[1] + kal * .10)); q2.setFromAxisAngle(YUKK, -k * (sup * .35 * (1 - kt) + ge * .8)); p['kanatu' + y].quaternion.copy(q2).multiply(q1); q1.setFromAxisAngle(DIK, k * (kt * KAT[2] + kal * .12)); q2.setFromAxisAngle(YUKK, -k * (sup * .25 * (1 - kt) + gg * .95)); p['kanate' + y].quaternion.copy(q2).multiply(q1); }
        /* kuyruk ırmağı: hedef eğriye dalgayla akar, gövde yürüyünce arkada kalır */
        a2.copy(grup.position); hiz.copy(a2).sub(sonYer).divideScalar(max(dt, 1e-3)); sonYer.copy(a2); if (hiz.lengthSq() > 900) hiz.set(0, 0, 0); hiz.applyAxisAngle(YE, -grup.rotation.y);
        const u1 = kis(s.ku1.p, 0, 1), u2 = kis(s.ku2.p, 0, 1) * (1 - u1), sl = s.kuS.p; for (let i = 0; i < 2; i++) { const k = i ? -1 : 1, y = i ? 'R' : 'L', L = kuP[y], H = HED['kuyruk' + y] || HED.kuyruk; for (let j = 0; j < NK; j++) { const t = j / (NK - 1), A = KUY0[j], Bq = KUY1[j], Cq = KUY2[j], u0 = 1 - u1 - u2; a1.set(A.x * u0 + Bq.x * u1 + Cq.x * u2, A.y * u0 + Bq.y * u1 + Cq.y * u2, A.z * u0 + Bq.z * u1 + Cq.z * u2); a1.x *= k; const d = sin(tz * 1.25 - j * .85 + i * .9); a1.x += d * .24 * t * sl; a1.z += cos(tz * .9 - j * .7 + i) * .20 * t * sl; a1.y += max(0, d) * .22 * t * (u0 > .5 ? .8 : 1.4) * sl + gy * (1 - t) * (1 - u1) + gy * u1;
            a1.x += s.x.p; a1.z += s.z.p; if (s.don.p) { a1.applyAxisAngle(YE, s.don.p * (.3 + t * .6)); } if (H) a1.lerp(H, t * t); a1.addScaledVector(hiz, -.10 * t); if (a1.y < .3) a1.y = .3; L[j].lerp(a1, 1 - Math.exp(-(11 - 6 * t) * dt)); }
          for (let j = 0; j < NK; j++) { const b = p['ku' + y + j]; t1.copy(L[min(NK - 1, j + 1)]).sub(L[max(0, j - 1)]).normalize(); b.position.copy(L[j]); b.quaternion.setFromUnitVectors(kuD[y][j], t1); } }
        /* küçülme, büyüme, doğuş */
        const tp = kis(s.topu.p, 0, 1), dk = dg >= 1 ? 1 : .22 + .78 * yum(.05, .5, dg), oy = 3.0 + sin(tz * 2) * .15; ic.scale.setScalar(max(.05, s.boy.p)); const yv = kis(s.yav.p, 0, 1), ks = max(.02, (1 - tp * .97) * dk * (1 - yum(0, .62, yv) * .98)); kk.grup.scale.setScalar(ks); kk.grup.position.y = tp * oy * (1 - .5 * (1 - tp)); kk.grup.visible = tp < .985 && dg > .05 && yv < .62; kk.renk('#ffe9a0', max(yum(.12, .75, tp), yum(.15, .6, yv)));
        if (yv > .4 || cv2) { const c = civ(), b = yum(.5, .85, yv) * (1 - tp); c.grup.visible = b > .01; if (b > .01) { const zp = Math.pow(max(0, sin(tz * 2.1)), 6), kp = c.p; c.grup.scale.setScalar(max(.01, b)); c.grup.position.set(0, zp * .10, 0); kp.govde.rotation.set(-.42, h._by * .8, sin(tz * 1.4) * .08); kp.kanatL.rotation.z = .15 + zp * .9 + .06 * sin(tz * 5); kp.kanatR.rotation.z = -kp.kanatL.rotation.z; c.yuz.hal('mutlu').kirp(1 - gozK).bak(bakH.var ? bakH.x : sin(tz * .7) * .4, .2); c.renk('#fff0b0', 1 - yum(.6, 1, yv)); } }
        const tk = yum(.45, 1, tp); top.visible = tk > .01; top.position.set(0, oy, 0); top.rotation.y = tz * .6; top.scale.setScalar(max(.01, tk * (1.2 + .06 * sin(tz * 5)))); yig.visible = dg < .93;
        /* ışıklar */
        const G = uGuc.value, Yr = uYer.value, gn = dg * (1 - tk) * (1 - yv); Yr[0].set(kb.position.x, 4.6 + gy, -.8, 12.5 * (.35 + .65 * gn)); G.x = (.16 + .30 * s.isi.p + .35 * uAlt.value) * gn * (1 - .6 * uSisK.value) + (dg < 1 ? yum(.1, .5, dg) * .35 : 0); a1.set(0, TACY, -.10).applyQuaternion(qh).add(B.position).add(a2.set(0, 0, 0)); a1.applyEuler(kb.rotation).add(kb.position).multiplyScalar(ks); a1.y += kk.grup.position.y; Yr[1].set(a1.x, a1.y, a1.z, 1.45 * ks); G.y = (yv > .3 ? 0 : 1) * kis(s.tac.p, 0, 1) * (.65 + .15 * sin(tz * 3)) * (1 - tk) * (1 - .7 * uSisK.value) * (dg > .7 ? 1 : 0); if (dg < .5 && !tk) { Yr[2].set(0, .9, 0, 3.4); G.z = uKor.value * .42 * (1 - yum(.3, .5, dg)); } else { Yr[2].set(0, oy, 0, 4.6); G.z = tk * (.34 + .06 * sin(tz * 5)); }
        const Pz = yil.geometry.attributes.position, E = yil.geometry.attributes.ek.array, dA = Pz.array; uPx.value = (MV.boy || 800) * min(window.devicePixelRatio || 1, MV.pc ? 3 : 2) * .5 / Math.tan(SAHNE.kamera.fov * PI / 360); uYil.value.set(yum(.75, 1, dg) * (1 - tp) * (yv > .3 ? 0 : 1), dg < 1 ? yum(.03, .2, dg) : kis(s.isi.p, 0, 1), G.y > 0 ? 1 : 0);
        for (let i = 0; i < NY; i++) { const r = E[i * 3], r2 = E[i * 3 + 2], j = i * 3; if (i < 110) { const y = i & 1 ? kuP.R : kuP.L, t = (r + tz * (.05 + r2 * .05)) % 1, f = t * (NK - 1), q = min(NK - 2, Math.floor(f)), w = f - q, A = y[q], C2 = y[q + 1], ya = (r2 - .5) * (1 + 2.6 * t); dA[j] = (A.x + (C2.x - A.x) * w + ya * .8) * ks; dA[j + 1] = (A.y + (C2.y - A.y) * w + .18 + .5 * Math.abs(sin(i * 2.3 + tz * .8)) * t) * ks; dA[j + 2] = (A.z + (C2.z - A.z) * w + ya * .5) * ks; }
          else if (i < 180) { const t = (r + tz * (.10 + r2 * .10)) % 1, a = i * 2.4 + t * 2.2, R0 = tk > .3 ? 2.6 * (1 - t) : (1.4 + r2 * 5.5) * (yv > .3 ? .35 : 1) * (dg < 1 ? .35 + .65 * dg : 1); dA[j] = sin(a) * R0; dA[j + 1] = tk > .3 ? oy + cos(a * 1.3) * R0 : .3 + t * (7.5 + r2 * 3); dA[j + 2] = tk > .3 ? cos(a) * R0 : cos(a) * R0 * .55; }
          else { const a = r * 6.283 + tz * (.6 + r2), R1 = .6 + r2 * .5; dA[j] = Yr[1].x + sin(a) * R1 * ks; dA[j + 1] = Yr[1].y + (.25 + sin(tz * 1.3 + i) * .4) * ks; dA[j + 2] = Yr[1].z + cos(a) * R1 * ks; } } Pz.needsUpdate = true;
      };
      cv.set(0, 0, 0); h.guncelle(0, 0); if (o.poz) h.poz(o.poz); return h;
    } };
})();
