/* Ejderha Harlı: beden, yüz, yay gibi hareket (HARLI.olustur). Savaşı dev_harli_2.js'te. Sahibi: d_harli.
   Bütün büyük parçalar (baş, eller, kuyruk ucu) hedefe YAYLA gider; boyun, kollar, kuyruk aradaki eğriyi kendileri izler (uzar, bükülür). */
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
  const V = (x, y, z) => new THREE.Vector3(x, y, z), PI = Math.PI, kis = MV.kis;
  const REN = { al: '#f0453f', koyu: '#c4264a', acik: '#ff7a55', karin: '#ffdf9a', karin2: '#ffbf6a', altin: '#ffc93c', altin2: '#e88a1c', zar: '#ff9a3c', zar2: '#b8328c', dik: '#ffb02e', mor: '#7a2468' };
  const BAS0 = V(0, 3.1, 2.4), GOG0 = V(0, 1.75, .35), EL0 = V(2.75, .35, 2.95), OMUZ = V(1.75, 1.35, .7), KU0 = V(-4.3, -1.2, .2), RAK0 = V(-4.7, 3.2, .7), NB = 5, NK = 6;
  const a1 = V(), a2 = V(), a3 = V(), a4 = V(), t1 = V(), q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), YUK = V(0, 1, 0), e1 = new THREE.Euler();
  function bez(o, a, b, c, d, t) { const u = 1 - t; return o.set(0, 0, 0).addScaledVector(a, u * u * u).addScaledVector(b, 3 * u * u * t).addScaledVector(c, 3 * u * t * t).addScaledVector(d, t * t * t); }
  function bezT(o, a, b, c, d, t) { const u = 1 - t; return o.set(0, 0, 0).addScaledVector(a, -3 * u * u).addScaledVector(b, 3 * u * u - 6 * u * t).addScaledVector(c, 6 * u * t - 3 * t * t).addScaledVector(d, 3 * t * t).normalize(); }
  /* boyun eğrisi: göğüsten yukarı çıkar, başın arkasından girer */
  const c0 = V(), c1 = V(), c2 = V(), c3 = V();
  function boyunEgri(gog, bas, qb) { const L = gog.distanceTo(bas); c0.copy(gog); c3.set(0, -.28, -.62).applyQuaternion(qb).add(bas); c1.copy(gog).add(a4.set(0, .42 * L, -.18 * L)); c2.set(0, -.10, -1).applyQuaternion(qb).multiplyScalar(.34 * L).add(c3); }
  function kuyrukEgri(kok, uc, yon) { const L = kok.distanceTo(uc); c0.copy(kok); c3.copy(uc); c1.copy(kok).add(a4.set((kok.x < 0 ? -1 : 1) * .35, .55 * L, -.25)); c2.copy(uc).addScaledVector(yon, -.36 * L); }

  const NN = n => MV.pc ? n : Math.round(n * .72);
  function parcalar() {
    const P = [], H = (x, y, z) => [BAS0.x + x, BAS0.y + y, BAS0.z + z], kem = [], R = REN;
    const govde = SEKIL.hamur([
      { top: [0, -.2, -.3], r: [2.15, 1.75, 1.75], renk: R.al, kemik: 'govde' }, { top: [0, 1.0, .1], r: [1.55, 1.25, 1.25], renk: R.al, kemik: 'govde' }, { top: [1.35, 1.2, .35], r: .75, renk: R.al, kemik: 'govde', cift: true, tekKemik: true },
      { boya: true, top: [0, 1.9, -1.4], r: [1.5, 1.6, 1.0], renk: R.koyu, sert: .1 }], { k: .7, n: NN(24) });
    govde.userData.kemik = govde.userData.kemik.map(() => 'govde'); P.push({ ad: 'govde', mil: [0, 0, 0], g: [
      { g: govde, tur: 'pul' },
      { g: SEKIL.hamur([{ top: [0, -.15, .55], r: [1.5, 1.45, 1.3], renk: R.karin }, { top: [0, 1.15, .62], r: [1.0, 1.0, .95], renk: R.karin }], { k: .6, n: NN(16) }), tur: 'sirt', cizgi: .6 },
      { g: SEKIL.koni(.36, .95, { egri: -.5 }), konum: [0, 1.7, -1.05], donme: [-.75, 0, 0], renk: [R.altin2, R.altin], tur: 'parlak' }, { g: SEKIL.koni(.36, .9, { egri: -.5 }), konum: [0, 1.0, -1.5], donme: [-1.1, 0, 0], renk: [R.altin2, R.altin], tur: 'parlak' }] });
    /* boyun */
    const qb = q1.identity(), nk = []; boyunEgri(GOG0, BAS0, qb); for (let i = 0; i < NB; i++) nk.push(bez(V(), c0, c1, c2, c3, i / (NB - 1))); const ta = nk.map((_, i) => bezT(V(), c0, c1, c2, c3, i / (NB - 1)));
    const kr = [1.0, .86, .78, .74, .72], L1 = [], L2 = [];
    for (let i = 0; i < NB; i++) { P.push({ ad: 'boyun' + i, mil: nk[i].toArray() }); }
    for (let i = 0; i < NB; i++) { const n = nk[i], b = nk[Math.min(NB - 1, i + 1)], f = t1.crossVectors(V(1, 0, 0), ta[i]).normalize(), o = n.clone().addScaledVector(f, .20); if (i < NB - 1) L1.push({ kap: [n.toArray(), b.clone().lerp(n, .15).toArray()], r0: kr[i], r1: kr[i + 1], renk: i % 2 ? R.al : R.al, kemik: 'boyun' + i }); L2.push({ top: o.toArray(), r: kr[i] * .92, renk: R.karin, kemik: 'boyun' + i }); }
    P[1].g = [{ g: SEKIL.hamur(L1, { k: .5, n: NN(22) }), tur: 'pul' }, { g: SEKIL.hamur(L2, { k: .5, n: NN(20), golge: .6 }), tur: 'sirt', cizgi: .5 }];
    for (let i = 1; i < NB; i++) { const f = t1.crossVectors(V(1, 0, 0), ta[i]).normalize(), o = nk[i].clone().addScaledVector(f, -kr[i] * .86); (P[1 + i].g = P[1 + i].g || []).push({ g: SEKIL.koni(.30 - i * .02, .72, { egri: -.4 }), konum: o.toArray(), donme: [Math.atan2(-f.z, -f.y) , 0, 0], renk: [R.altin2, R.altin], tur: 'parlak' }); }
    /* baş */
    const bas = SEKIL.hamur([
      { top: H(0, .12, -.15), r: [1.16, .98, 1.0], renk: R.al, kemik: 'bas' }, { top: H(.50, .52, .30), r: [.60, .50, .55], renk: R.al, kemik: 'bas', cift: true, tekKemik: true },
      { top: H(0, -.16, .95), r: [.90, .50, .85], renk: R.acik, kemik: 'bas' }, { top: H(0, -.08, 1.55), r: [.80, .42, .50], renk: R.acik, kemik: 'bas' }, { top: H(.42, .12, 1.72), r: [.34, .30, .34], renk: R.acik, kemik: 'bas', cift: true, tekKemik: true },
      { top: H(.86, -.28, .42), r: [.46, .46, .52], renk: R.acik, kemik: 'yanak', cift: true },
      { oy: true, top: H(.46, .22, 2.02), r: [.13, .11, .14], cift: true, tekKemik: true }, { boya: true, top: H(.46, .22, 2.0), r: [.18, .16, .22], renk: '#6a1230', sert: .9, cift: true, tekKemik: true },
      { boya: true, top: H(0, 1.1, -.5), r: [.5, .55, 1.0], renk: R.koyu, sert: .15 }], { k: .34, n: NN(40) });
    P.push({ ad: 'bas', mil: BAS0.toArray(), g: [
      { g: bas, tur: 'pul' },
      { g: SEKIL.top(1, { seg: 16 }), konum: H(0, -.42, .85), olcek: [.80, .22, .95], renk: '#5a0f30', tur: 'duz', cizgi: 0 },
      { g: SEKIL.koni(.13, .34, { karin: .1 }), konum: H(.46, -.44, 1.62), donme: [PI, 0, 0], renk: '#fff8e6', tur: 'parlak', cizgi: .7, cift: true },
      { g: SEKIL.boru([H(.62, .72, -.35), H(.98, 1.28, -.75), H(1.22, 1.75, -.62), H(1.18, 2.18, -.18)], .30, .06, { seg: 14 }), renk: [R.altin2, R.altin, '#fff0a0'], tur: 'metal', cift: true },
      { g: SEKIL.halka(.30, .085, { seg: 14 }), konum: H(.72, .90, -.48), donme: [1.0, .1, -.5], renk: '#ff7a2a', tur: 'parlak', cift: true },
      { g: SEKIL.koni(.26, .72, { egri: -.5 }), konum: H(0, .98, -.05), donme: [-.35, 0, 0], renk: [R.altin2, R.altin], tur: 'parlak' }, { g: SEKIL.koni(.26, .66, { egri: -.5 }), konum: H(0, .85, -.62), donme: [-.85, 0, 0], renk: [R.altin2, R.altin], tur: 'parlak' },
      ...[0, 1, 2].map(i => ({ g: SEKIL.boru([H(.78 + i * .08, .92 - i * .13, .72 - i * .05), H(.96 + i * .10, 1.06 - i * .11, .84 - i * .05), H(1.04 + i * .13, 1.25 - i * .13, .82 - i * .08)], .05, .015, { seg: 5, kes: 5 }), renk: '#3a0f33', tur: 'boya', cizgi: 0, cift: true })) ] });
    ['L', 'R'].forEach((s, i) => { const k = i ? -1 : 1; P.push({ ad: 'yanak' + s, ust: 'bas', mil: H(.86 * k, -.28, .42) }); });
    P.push({ ad: 'cene', ust: 'bas', mil: H(0, -.38, .05), g: [
      { g: SEKIL.hamur([{ top: H(0, -.62, .70), r: [.74, .27, .80], renk: R.karin }, { top: H(0, -.60, 1.30), r: [.58, .23, .42], renk: R.karin }, { boya: true, top: H(0, -.36, .95), r: [.62, .17, .92], renk: '#7a1238', sert: .9 }], { k: .3, n: NN(16) }), tur: 'boya' },
      { g: SEKIL.top(1, { seg: 12 }), konum: H(0, -.40, 1.02), olcek: [.42, .13, .66], renk: ['#ff6a86', '#ff9aa6'], tur: 'parlak', cizgi: .5 },
      { g: SEKIL.koni(.17, .42, { egri: .5 }), konum: H(0, -.78, 1.25), donme: [2.6, 0, 0], renk: [R.altin, R.altin2], tur: 'parlak' }] });
    /* kulak yelpazesi */
    ['L', 'R'].forEach((s, i) => { const k = i ? -1 : 1, g = zar([[.0, 0, 0], [.95, .62, -.25], [1.12, .05, -.30], [.72, -.48, -.18]], .16, 1); P.push({ ad: 'kulak' + s, ust: 'bas', mil: H(1.02 * k, .18, -.30), yay: { sert: 70, sonum: 6, uc: [k * .9, .2, -.2], sallan: .05, hiz: 2.2 }, g: [{ g, M: new THREE.Matrix4().makeScale(k, 1, 1).setPosition(...H(1.0 * k, .18, -.30)), renk: (x, y, z, a, b, c, r) => r.set(R.zar2).lerp(new THREE.Color(R.zar), kis(Math.hypot(x, y) / 1.1, 0, 1)), tur: 'boya' }] }); });
    /* kollar: omuz, dirsek, el hepsi serbest; el ucu altın tırnaklı koca pati */
    const dir = OMUZ.clone().lerp(EL0, .5).add(V(.75, .25, 0)), E = (x, y, z) => [EL0.x + x, EL0.y + y, EL0.z + z];
    const kol = SEKIL.hamur([{ top: OMUZ.toArray(), r: .82, renk: R.al, kemik: 'omuz', cift: true }, { kap: [OMUZ.toArray(), dir.toArray()], r0: .66, r1: .54, renk: R.al, kemik: 'omuz', cift: true }, { kap: [dir.toArray(), E(0, .12, -.25)], r0: .56, r1: .50, renk: R.al, kemik: 'dirsek', cift: true },
      { top: E(0, 0, .08), r: [.72, .42, .62], renk: R.acik, kemik: 'el', cift: true }, ...[-1, 0, 1].map(i => ({ top: E(i * .44, -.08, .60 - Math.abs(i) * .10), r: [.27, .27, .34], renk: R.acik, kemik: 'el', cift: true }))], { k: .22, n: NN(44) });
    ['L', 'R'].forEach((s, i) => { const k = i ? -1 : 1, M = v => [v.x * k, v.y, v.z]; P.push({ ad: 'omuz' + s, mil: M(OMUZ), g: i ? null : [{ g: kol, tur: 'pul' }] }, { ad: 'dirsek' + s, mil: M(dir) }, { ad: 'el' + s, mil: M(EL0), g: [-1, 0, 1].map(j => ({ g: SEKIL.koni(.15, .36, { egri: .7, karin: .1 }), konum: [EL0.x * k + j * .44, EL0.y - .02, EL0.z + .84 - Math.abs(j) * .10], donme: [1.35, 0, 0], renk: [R.altin2, R.altin], tur: 'parlak' })) }); });
    /* kuyruk ve ucundaki kocaman yaprak (raket) */
    const yk = V(0, 1, 0), kk = []; kuyrukEgri(KU0, RAK0, yk); for (let i = 0; i < NK; i++) kk.push(bez(V(), c0, c1, c2, c3, i / (NK - 1))); const ku = []; for (let i = 0; i < NK; i++) { P.push({ ad: 'ku' + i, mil: kk[i].toArray() }); if (i < NK - 1) ku.push({ kap: [kk[i].toArray(), kk[i + 1].toArray()], r0: .56 - i * .075, r1: .56 - (i + 1) * .075, renk: i % 2 ? R.al : R.acik, kemik: 'ku' + i }); }
    P.find(p => p.ad === 'ku0').g = [{ g: SEKIL.hamur(ku, { k: .22, n: NN(30) }), tur: 'pul' }];
    const K = (x, y, z) => [RAK0.x + x, RAK0.y + y, RAK0.z + z];
    P.push({ ad: 'raket', mil: RAK0.toArray(), g: [{ g: SEKIL.hamur([{ top: K(.36, .72, 0), r: [.62, .62, .20], renk: R.altin }, { top: K(-.36, .72, 0), r: [.62, .62, .20], renk: R.altin }, { top: K(0, 1.05, 0), r: [.6, .66, .20], renk: R.altin }, { kap: [K(0, .0, 0), K(0, .5, 0)], r0: .26, r1: .3, renk: R.altin2 }], { k: .25, n: NN(20) }), tur: 'parlak' },
      { g: SEKIL.hamur([{ top: K(.30, .74, .10), r: [.44, .46, .16], renk: '#ff7a3a' }, { top: K(-.30, .74, .10), r: [.44, .46, .16], renk: '#ff7a3a' }, { top: K(0, 1.05, .10), r: [.42, .46, .16], renk: '#ffa24a' }], { k: .2, n: NN(14) }), tur: 'boya', cizgi: .5 }] });
    /* kanatlar */
    ['L', 'R'].forEach((s, i) => { const k = i ? -1 : 1, M = new THREE.Matrix4().makeScale(k, 1, 1), kn = [1.25, 1.7, -.75], bl = [3.0, 4.1, -1.35], U = [[5.6, 3.5, -1.7], [5.1, 1.7, -1.6], [3.7, .35, -1.4]], g = zar([bl, ...U, [1.2, -.2, -1.0]], .22, 0, kn, ['kanat' + s, 'kanatu' + s]);
      P.push({ ad: 'kanat' + s, ust: 'govde', mil: [kn[0] * k, kn[1], kn[2]], g: [{ g, M, tur: 'boya', renk: (x, y, z, a, b, c, r) => r.set(R.zar2).lerp(new THREE.Color(R.zar), kis((Math.hypot(x - bl[0], y - bl[1]) - .3) / 3.0, 0, 1)) }, { g: SEKIL.boru([kn, [2.0, 3.2, -1.1], bl], .34, .24, { seg: 9 }), M, renk: R.al, tur: 'pul' }] },
        { ad: 'kanatu' + s, ust: 'kanat' + s, mil: [bl[0] * k, bl[1], bl[2]], g: [...U.map(u => ({ g: SEKIL.boru([bl, [(bl[0] + u[0]) / 2 + .15, (bl[1] + u[1]) / 2 + .3, (bl[2] + u[2]) / 2 + .1], u], .19, .06, { seg: 8, kes: 7 }), M, renk: R.koyu, tur: 'boya', cizgi: .7 })), { g: SEKIL.koni(.17, .55, { egri: .5 }), M: M.clone().multiply(new THREE.Matrix4().makeTranslation(...bl)), renk: [R.altin2, R.altin], tur: 'parlak' }] }); });
    P.forEach(p => { if (!p.g) delete p.g; }); return P;
  }
  /* zar: parmak uçları arasında sarkan kenarlı, hafif kalın yelpaze. nok: uçlar (kok verilmezse nok[0] kök) */
  function zar(nok, cukur, kalin, kok, kemik) {
    const k = kok || nok[0], U = kok ? nok : nok.slice(1), P = [], I = [], N1 = 8, N2 = 6, KB = [], KW = []; const bl = kok ? nok[0] : null;
    for (let y = 0; y < 2; y++) for (let s = 0; s < U.length - 1; s++) for (let i = 0; i <= N1; i++) for (let j = 0; j <= N2; j++) {
      const u = i / N1, w = j / N2, o = kok && s === 0 ? .0 : 0, A = U[s], B = U[s + 1], m = 1 - cukur * 4 * u * (1 - u) * w; /* kenar içeri çekik */ const bk = bl ? bl : k, r = 1 - (1 - w) * 1; let x, yy, z;
      const px = A[0] + (B[0] - A[0]) * u, py = A[1] + (B[1] - A[1]) * u, pz = A[2] + (B[2] - A[2]) * u; const son = kok && s === U.length - 2, K0 = kok ? (son ? [bl[0] + (k[0] - bl[0]) * u, bl[1] + (k[1] - bl[1]) * u, bl[2] + (k[2] - bl[2]) * u] : bl) : k;
      x = K0[0] + (px - K0[0]) * r * m; yy = K0[1] + (py - K0[1]) * r * m; z = K0[2] + (pz - K0[2]) * r * m - .16 * Math.sin(PI * u) * w + (y ? -.05 : .05) * (kalin ? .6 : 1); P.push(x, yy, z);
      if (kemik) { const ag = son ? u * (1 - .0) : 0; KB.push(0, 1, 0, 0); KW.push(kis(ag, 0, 1), 1 - kis(ag, 0, 1), 0, 0); }
    }
    const S = (N1 + 1) * (N2 + 1), T = S * (U.length - 1); for (let y = 0; y < 2; y++) for (let s = 0; s < U.length - 1; s++) for (let i = 0; i < N1; i++) for (let j = 0; j < N2; j++) { const a = y * T + s * S + i * (N2 + 1) + j, b = a + N2 + 1; y ? I.push(a, a + 1, b, b, a + 1, b + 1) : I.push(a, b, a + 1, b, b + 1, a + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(P.length / 3 * 2), 2)); g.setIndex(I); g.computeVertexNormals();
    if (kemik) { g.setAttribute('skinIndex', new THREE.Uint8BufferAttribute(KB, 4)); g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(KW, 4)); g.userData.kemik = kemik; } return g;
  }

  /* ikinci dereceden yay: ağırlık ve sarkma hissi */
  class Yay3 { constructor(x, y, z) { this.p = V(x, y, z); this.h = V(x, y, z); this.v = V(); this.f = 2.2; this.s = .75; }
    adim(dt) { const w = this.f * 2 * PI, n = Math.max(1, Math.ceil(dt * w / .5)), d = dt / n; for (let i = 0; i < n; i++) { this.v.addScaledVector(a1.copy(this.h).sub(this.p), w * w * d).multiplyScalar(Math.exp(-2 * this.s * w * d)); this.p.addScaledVector(this.v, d); } }
    simdi() { this.p.copy(this.h); this.v.set(0, 0, 0); } }
  class Yay1 { constructor(x, f, s) { this.p = this.h = x; this.v = 0; this.f = f || 3; this.s = s || .7; } adim(dt) { const w = this.f * 2 * PI, n = Math.max(1, Math.ceil(dt * w / .5)), d = dt / n; for (let i = 0; i < n; i++) { this.v = (this.v + (this.h - this.p) * w * w * d) * Math.exp(-2 * this.s * w * d); this.p += this.v * d; } } }

  const HARLI = window.HARLI = { REN, BAS0,
    /* → h: { grup, kk, bas,elL,elR,rak: Yay3 (yerel u; .h hedef), don:{x,y,z} başın dönüş yayları, cene,yanak,kanat,ezik: Yay1, isi (boğaz), kurum, hal(ad), bak(x,y), adim(dt), agizDunya(v) } */
    olustur() {
      const u = { uIsi: { value: 0 }, uBog: { value: new THREE.Vector4(0, 3, 1, 1) }, uKur: { value: 0 }, uSic: { value: 0 } };
      const kk = KUKLA.kur({ ad: 'harli', parcalar, u, kontur: 4.5, isl: .2, nefes: .8, nefesKemik: 'govde',
        desen: `if(id>7.5&&id<8.5) isl*=.35; if(uKur>.01){ float ku=smoothstep(1.9,.2,distance(p,vec3(0.,3.0,3.9))-gr(p.xy*3.+p.z)*.9)*uKur; c=mix(c,R(58.,46.,62.),ku*.9); isl*=1.-ku; } if(uIsi>.01){ float bi=1.-smoothstep(.15,1.15,distance(p,uBog.xyz)/uBog.w); c=mix(c,mix(vec3(1.,.42,.08),vec3(1.,.97,.62),smoothstep(.25,.8,bi)),smoothstep(0.,.45,bi)*uIsi); duz=max(duz,bi*uIsi); } if(id>10.5&&id<11.5){ c=mix(c,vec3(1.,.72,.2),uIsi*.95); } if(id<11.5||id>12.5){ c=mix(c,vec3(1.,.55,.16),(1.-smoothstep(-1.1,.7,p.y))*.55); }`,
        yuz: { ust: 'bas', goz: [[.50, 3.66, 3.07], .43], acik: .22, egim: .34, iris: '#ffb01e', irisBoy: .72, dik: true, ten: '#e23a44', kasRenk: '#ffc93c', kasKalin: 1.25, kasEn: 1.1, tur: 'yuvarlak', cukur: .7 } });
      const p = kk.p, nk = [], nt = [], kb = [], kt = []; q1.identity(); boyunEgri(GOG0, BAS0, q1); for (let i = 0; i < NB; i++) nt.push(bezT(V(), c0, c1, c2, c3, i / (NB - 1))); kuyrukEgri(KU0, RAK0, YUK); for (let i = 0; i < NK; i++) kt.push(bezT(V(), c0, c1, c2, c3, i / (NK - 1)));
      const kol0 = {}; ['L', 'R'].forEach((s, i) => { const k = i ? -1 : 1, o = V(OMUZ.x * k, OMUZ.y, OMUZ.z), e = V(EL0.x * k, EL0.y, EL0.z), d = o.clone().lerp(e, .5).add(V(.75 * k, .25, 0)); kol0[s] = { k, o, d, t0: d.clone().sub(o).normalize(), t1: e.clone().sub(d).normalize(), l0: d.distanceTo(o), l1: e.distanceTo(d) }; });
      const h = { grup: kk.grup, kk, bas: new Yay3(...BAS0.toArray()), elL: new Yay3(EL0.x, EL0.y, EL0.z), elR: new Yay3(-EL0.x, EL0.y, EL0.z), rak: new Yay3(...RAK0.toArray()), don: { x: new Yay1(.0, 2.4), y: new Yay1(0, 2.2), z: new Yay1(0, 2) }, cene: new Yay1(0, 5, .5), yanak: new Yay1(0, 4, .35), kanat: new Yay1(.3, 1.8, .6), ezik: new Yay1(0, 3.6, .28), rakDon: new Yay1(0, 4, .6), rakYat: new Yay1(0, 4, .6), kuKok: KU0.clone(), isi: 0, isiYer: .75, kurum: 0, kurumH: 0, t: 0, nef: 1, elDon: { L: new Yay1(0, 4), R: new Yay1(0, 4) }, govX: 0 };
      h.bas.f = 1.7; h.elL.f = h.elR.f = 3.2; h.rak.f = 2.4; h.rak.s = .6;
      h.hal = a => { kk.yuz.hal(a); }; h.bak = (x, y) => kk.yuz.bak(x, y); const gov = V(), gog = V(), qh = new THREE.Quaternion();
      h.agiz = o => o.set(0, -.35, 1.9).applyQuaternion(p.bas.quaternion).add(p.bas.position).applyMatrix4(kk.grup.matrixWorld);
      h.adim = dt => {
        h.t += dt; ['bas', 'elL', 'elR', 'rak', 'cene', 'yanak', 'kanat', 'ezik', 'rakDon', 'rakYat'].forEach(a => h[a].adim(dt)); h.don.x.adim(dt); h.don.y.adim(dt); h.don.z.adim(dt); h.elDon.L.adim(dt); h.elDon.R.adim(dt); h.kurum += (h.kurumH - h.kurum) * Math.min(1, dt * (h.kurumH ? 14 : 1.6));
        const n = Math.sin(h.t * 1.7) * h.nef, B = h.bas.p; gov.set(B.x * .20 + h.govX, n * .07, kis((B.z - BAS0.z) * .12, -.2, .5)); p.govde.position.copy(gov); p.govde.rotation.set(kis((BAS0.y - B.y) * .05, -.1, .16), B.x * .05, -B.x * .035);
        p.bas.position.copy(B).add(a2.set(Math.sin(h.t * .8) * .10 * h.nef, n * .10, 0)); e1.set(h.don.x.p + n * .025, h.don.y.p, h.don.z.p + Math.sin(h.t * 1.1) * .03 * h.nef, 'YXZ'); qh.setFromEuler(e1); p.bas.quaternion.copy(qh); const ez = h.ezik.p; p.bas.scale.set(1 + ez * .5, 1 - ez, 1 + ez * .5);
        gog.copy(GOG0).add(gov); boyunEgri(gog, p.bas.position, qh); for (let i = 0; i < NB; i++) { const b = p['boyun' + i], t = i / (NB - 1); bez(b.position, c0, c1, c2, c3, t); bezT(t1, c0, c1, c2, c3, t); b.quaternion.setFromUnitVectors(nt[i], t1); const sk = 1 + .10 * Math.max(0, Math.sin(h.t * 5 - i * .9)) * h.isi; b.scale.setScalar(sk); }
        p.cene.rotation.x = Math.max(-.03, h.cene.p * .80); const ya = 1 + h.yanak.p; p.yanakL.scale.setScalar(Math.max(.6, ya)); p.yanakR.scale.setScalar(Math.max(.6, ya));
        const kn = h.kanat.p, fl = Math.sin(h.t * 1.7 - .6) * .05 * h.nef; [['L', 1], ['R', -1]].forEach(([s, k]) => { const a = p['kanat' + s], b = p['kanatu' + s]; a.rotation.set(0, k * (.75 - kn * .85), k * (.10 - kn * .12 + fl)); b.rotation.set(0, k * (.55 - kn * .75), k * (-.38 + kn * .5 + fl)); });
        ['L', 'R'].forEach(s => { const c = kol0[s], el = h['el' + s].p, om = a1.copy(c.o).add(gov); p['omuz' + s].position.copy(om); const L = om.distanceTo(el), dv = a3.copy(om).lerp(el, .5), sap = Math.max(.12, 1.0 - L * .16); dv.x += c.k * .75 * sap; dv.y += .25 + sap * .3; p['dirsek' + s].position.copy(dv); t1.copy(dv).sub(om).normalize(); p['omuz' + s].quaternion.setFromUnitVectors(c.t0, t1); t1.copy(el).sub(dv).normalize(); p['dirsek' + s].quaternion.setFromUnitVectors(c.t1, t1); const e = p['el' + s]; e.position.copy(el); e.rotation.set(h.elDon[s].p, c.k * .0 + kis((el.x - om.x) * .1, -.4, .4), 0); });
        t1.set(Math.sin(-h.rakDon.p), Math.cos(h.rakDon.p), 0).applyAxisAngle(a4.set(1, 0, 0), h.rakYat.p).normalize(); const yy = a2.copy(t1), R = h.rak.p; a3.copy(h.kuKok); kuyrukEgri(a3, R, yy); for (let i = 0; i < NK; i++) { const b = p['ku' + i], t = i / (NK - 1); bez(b.position, c0, c1, c2, c3, t); bezT(t1, c0, c1, c2, c3, t); b.quaternion.setFromUnitVectors(kt[i], t1); b.position.x += Math.sin(h.t * 1.6 - i * .7) * .07 * t; } p.raket.position.copy(p['ku' + (NK - 1)].position); p.raket.quaternion.setFromUnitVectors(YUK, yy);
        u.uIsi.value = h.isi; const bi = kis(h.isiYer, 0, 1) * (NB - 1); u.uBog.value.set(0, .2 + bi * .62, 1.6 + bi * .2, 1.15); u.uKur.value = h.kurum;
      };
      h.adim(0); return h;
    } };
})();
