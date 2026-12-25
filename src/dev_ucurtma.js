/* Uçurtma Ejderha: görünüş ve kıvrılma (gövde zinciri, kanatlar, ip, altın püskül, fırıldak, turna). Savaşı: dev_ucurtma_2.js. Sahibi: d_ucurtma.
   const u = UCURTMA.kur(); sahne.add(u.grup); her kare u.x,y,z,yon,egim,yat + u.akis (gövdenin savrulduğu yön) ver, u.guncelle(dt). Kemikler doğrudan dünya konumunda; u.grup hep (0,0,0). */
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
  const V = (x, y, z) => new THREE.Vector3(x, y, z), PI = Math.PI, sin = Math.sin, cos = Math.cos, kis = MV.kis, yak = MV.yak;
  const R = { kir: '#ff5a4e', kirK: '#d93a48', al: '#ffc53d', alA: '#ffe38a', mavi: '#35b4ec', maviK: '#1f86cf', yes: '#7ad05a', krem: '#fff3d6', tur: '#ff8a3a', mor: '#a06be0', pem: '#ff8fb8', bam: '#d9a65a', bamK: '#a87038' };
  const NS = 9, NK = 5, ARA = .74, SR = i => .80 - .040 * i;                          // gövde boğumu, kuyruk kemiği
  const SRENK = [R.al, R.mavi, R.kir, R.yes, R.al, R.mavi, R.kir, R.yes, R.al];
  /* kâğıt kanat: açıklık boyunca ince mercek kesit; arka kenar dilimli, çıtaların arası ayrı renk */
  function kanat(s, ucX, KE, on) {
    const nu = 32, kes = 10, P = [], U = [], I = [], C = [], SI = [], SW = [], c = new THREE.Color(), PAN = KE.map(r => new THREE.Color(r)), kr = new THREE.Color(R.krem), kk = new THREE.Color(on.kenar || R.kirK), np = PAN.length;
    for (let i = 0; i <= nu; i++) {
      const t = i / nu, x = t * ucX, one = on.on(t), dip = on.arka(t), f = t * np, pf = f - Math.floor(f), dil = dip + (dip - one) * (on.dilim ?? .13) * (t >= 1 ? 0 : sin(PI * pf)) * -(-1), orta = (one + dil) / 2, yar = Math.abs(one - dil) / 2, kub = on.kubbe * sin(PI * Math.pow(t, .8));
      for (let j = 0; j <= kes; j++) { const q = j / kes * 2 * PI, cz = cos(q), z = orta + cz * yar, y = kub * (1 - .5 * cz * cz) + sin(q) * .045 * (1.2 - t * .6) + on.kalk * t * t; P.push(s * x, y, z); U.push(x, z);
        const p = PAN[Math.min(np - 1, Math.floor(f * .9999))], cita = Math.min(pf, 1 - pf) * ucX / np; c.copy(p); if (cz < -.80) c.copy(kr); else if (cz < -.62) c.copy(kk); if (cz > .82) c.copy(kr); if (t > .015 && t < .985 && cita < .045) c.set(R.bamK); C.push(c.r, c.g, c.b);
        const w = MV.yum(.30, .62, t); SI.push(0, 1, 0, 0); SW.push(1 - w, w, 0, 0); }
    }
    for (let i = 0; i < nu; i++) for (let j = 0; j < kes; j++) { const a = i * (kes + 1) + j, b = a + kes + 1; s > 0 ? I.push(a, b, a + 1, b, b + 1, a + 1) : I.push(a, a + 1, b, b, a + 1, b + 1); }
    const g = new THREE.BufferGeometry(), A = (n, a, k) => g.setAttribute(n, new THREE.Float32BufferAttribute(a, k)); A('position', P, 3); A('uv', U, 2); A('color', C, 3); g.setAttribute('skinIndex', new THREE.Uint8BufferAttribute(SI, 4)); A('skinWeight', SW, 4); g.setIndex(I); g.computeVertexNormals(); g.userData.kemik = on.kemik.map(k => k + (s > 0 ? 'L' : 'R')); return g;
  }
  const fiyonk = (r, renk, kn) => [ // kâğıt fiyonk: iki ilmek + iki kuyruk + düğüm; x ekseninde açılır
    { g: SEKIL.top(r, { x: 1.05, y: .72, z: .42, seg: 12 }), konum: [r * 1.02, r * .10, 0], donme: [0, 0, .32], renk, tur: 'kumas', cift: true },
    { g: SEKIL.yaprak(r * .7, r * 1.5, .5, { kalin: .16 }), konum: [r * .15, -r * .1, 0], donme: [0, 0, PI + .55], renk, tur: 'kumas', cift: true },
    { g: SEKIL.top(r * .40, { seg: 10 }), renk: kn || R.al, tur: 'parlak' }];
  function parcalar() {
    const L = [], S = SEKIL;
    const kafa = S.hamur([
      { top: [0, .10, -.10], r: [1.08, .92, .95], renk: R.kir }, { top: [0, -.26, .74], r: [.80, .50, .62], renk: '#ff7a5c', k: .3 }, { top: [.42, .50, .40], r: .40, renk: R.kir, cift: true, k: .22 },
      { top: [.72, -.30, .32], r: [.40, .36, .42], renk: '#ff7a5c', cift: true, k: .25 }, { top: [.30, -.02, 1.20], r: [.22, .19, .20], renk: R.al, cift: true, k: .10 },
      { boya: [0, -.62, .72], r: [.78, .34, .72], renk: R.krem, sert: .8 }, { boya: [0, .98, .10], r: [.30, .42, .62], renk: R.al, sert: .85 }, { boya: [.92, -.18, .52], r: [.20, .20, .24], renk: '#ffb14a', sert: .7, cift: true }
    ], { n: 26, k: .2, golge: .8 });
    const yele = []; // alev yele: başın arkasında iki sıra kâğıt alev
    [[11, 1.42, .52, [R.al, R.tur, R.kirK], -.42, 1.02], [9, 1.05, .46, [R.krem, R.alA, R.al], -.16, .92]].forEach(([n, b, e, r, z, k0], q) => { for (let i = 0; i < n; i++) { const a = (i / (n - 1) - .5) * (q ? 3.7 : 4.5), u = 1 - Math.abs(i / (n - 1) - .5) * .5; yele.push({ g: S.yaprak(e, b * u * (i % 2 ? .82 : 1.06), -.45, { kalin: .16, seg: 6 }), konum: [sin(a) * k0 * .86, .08 + cos(a) * k0 * .74, z], donme: [-.25, 0, -a], renk: r, tur: 'kumas' }); } });
    L.push({ ad: 'bas', mil: [0, 0, 0], g: [{ g: kafa, tur: 'boya' }, ...yele,
      { g: S.boru([[.40, .84, -.05], [.62, 1.28, -.16], [1.02, 1.56, -.30], [1.18, 1.98, -.36]], .165, .07, { kes: 8, seg: 12 }), renk: [R.bamK, R.bam, R.alA], tur: 'tahta', cift: true }, { g: S.boru([[.78, 1.42, -.22], [.60, 1.72, -.24], [.66, 1.92, -.26]], .09, .05, { kes: 7, seg: 7 }), renk: R.bam, tur: 'tahta', cift: true },
      { g: S.halka(.17, .05, { seg: 12, kes: 6 }), konum: [.50, 1.06, -.11], donme: [1.2, .35, 0], renk: R.kir, cift: true },
      { g: S.top(.10, { seg: 8 }), konum: [.34, -.02, 1.36], renk: '#7a2540', tur: 'boya', olcek: [1, .8, .5], cizgi: 0, cift: true },
      { g: S.koni(.26, .62, { egri: .6, kes: 9 }), konum: [0, .92, .34], donme: [-.35, 0, 0], renk: [R.al, R.alA], tur: 'parlak' },
      { g: S.boru([[-.30, -.70, .98], [0, -.76, 1.10], [.30, -.70, .98]], .001, .001, { seg: 4, kes: 4 }), renk: R.krem, cizgi: 0 },
      ...[-1, 0, 1].map(i => ({ g: S.yaprak(.26, .62 - Math.abs(i) * .12, .6, { kalin: .3 }), konum: [i * .24, -.66, .62], donme: [2.7, 0, i * -.35], renk: [R.al, R.krem], tur: 'kumas' }))] });
    L.push({ ad: 'kulak', ust: 'bas', cift: true, mil: [.98, .28, -.12], yay: { sert: 70, sonum: 6, uc: [1, .3, -.2], sallan: .16, hiz: 5 }, yerel: true, g: [ // yelpaze kulak
      ...[-.5, 0, .5].map((a, i) => ({ g: S.yaprak(.52, i === 1 ? 1.25 : 1.0, -.3, { kalin: .16, seg: 6 }), donme: [0, .2, -PI / 2 + .25 - a], renk: i === 1 ? [R.maviK, R.mavi, R.krem] : [R.maviK, R.mavi], tur: 'kumas' }))] });
    L.push({ ad: 'biyik', ust: 'bas', cift: true, mil: [.62, -.22, 1.02], yay: { sert: 40, sonum: 4, uc: [1.1, 0, 0], sallan: .22, hiz: 3.2 }, yerel: true, g: [{ g: S.boru([[0, 0, 0], [.55, .16, .12], [1.10, .02, .06], [1.55, .26, -.1], [1.48, .50, -.14], [1.28, .42, -.12]], .075, .035, { kes: 7, seg: 18 }), renk: [R.al, R.alA], tur: 'parlak' }] });
    for (let i = 0; i < NS; i++) { const r = SR(i), z = -3 - 1.9 * i, w = SRENK[i], G = [ // boğum: kâğıt fener + beyaz kenar halkası + sırt alevi + yan püskül
      { g: S.top(r, { x: 1.02, y: .94, z: .74, seg: 16 }), renk: (x, y, q, a, b, d, c) => { c.set(w); const e = Math.abs(q) / (r * .74); if (y < -r * .34) c.set(R.krem); else if (Math.abs(sin(Math.atan2(x, y) * 4)) < .20) c.offsetHSL(.0, 0, .10); if (e > .72) c.multiplyScalar(.82); }, tur: 'kumas' },
      { g: S.halka(r * .93, .07, { seg: 18, kes: 6 }), konum: [0, 0, r * .42], renk: R.krem, tur: 'kumas', cizgi: .7 },
      { g: S.yaprak(.46 * (1 - i * .03), .86 - i * .045, -.7, { kalin: .22, seg: 6 }), konum: [0, r * .80, 0], donme: [-.2, 0, 0], renk: i % 2 ? [R.al, R.alA] : [R.kir, R.tur, R.al], tur: 'kumas' }];
      if (i % 2) G.push({ g: S.yaprak(.30, .80, .5, { kalin: .2, seg: 5 }), konum: [r * .9, 0, 0], donme: [-.5, 0, -1.9], renk: [R.kir, R.pem], tur: 'kumas', cift: true });
      L.push({ ad: 's' + i, mil: [0, 0, z], yerel: true, g: G }); }
    [['kanat', 3.15, ['s2'], [R.mavi, R.krem, R.kir, R.al], { on: t => .62 + .55 * sin(PI * t * .75) - 1.0 * t * t, arka: t => -1.15 - .35 * sin(PI * t) + 1.05 * t * t, kubbe: .30, kalk: .55 }, [.45, .30, 0]],
     ['yan', 1.45, ['s6'], [R.yes, R.krem, R.mavi], { on: t => .34 - .35 * t * t, arka: t => -.62 + .30 * t * t, kubbe: .14, kalk: .24, kenar: R.maviK }, [.40, .16, 0]]].forEach(([ad, en, [ust], KE, on, m]) => ['L', 'R'].forEach((h, j) => { const s = j ? -1 : 1, z = -3 - 1.9 * +ust[1]; on.kemik = [ad, ad + 'u'];
      L.push({ ad: ad + h, ust, mil: [s * m[0], m[1], z], yerel: true, g: [{ g: kanat(s, en, KE, on), tur: 'kumas' }, ...(ad === 'kanat' ? [{ g: S.boru([[0, .02, .55], [s * en * .3, .22, .86], [s * en * .48, .34, .72]], .07, .06, { kes: 6, seg: 9 }), renk: R.bam, tur: 'tahta' }] : [])] });
      L.push({ ad: ad + 'u' + h, ust: ad + h, mil: [s * (m[0] + en * .46), m[1] + .2, z], yerel: true, yay: { sert: 60, sonum: 6, uc: [s * en * .5, 0, 0], guc: .8 }, g: ad === 'kanat' ? [{ g: S.top(.15, { seg: 8 }), konum: [s * en * .53, .40, -.3], renk: R.al, tur: 'parlak' }, { g: S.yaprak(.24, .95, .5, { kalin: .2, seg: 5 }), konum: [s * en * .53, .36, -.36], donme: [-1.9, 0, 0], renk: [R.al, R.kir], tur: 'kumas' }] : [{ g: S.top(.08, { seg: 8 }), konum: [s * en * .53, .1, -.1], renk: R.al, tur: 'parlak' }] }); }));
    for (let i = 0; i < NK; i++) { const z = -3 - 1.9 * NS - 1.4 * i, w = [R.mavi, R.kir, R.al][i % 3]; L.push({ ad: 'k' + i, mil: [0, 0, z], yerel: true, g: [{ g: S.boru([[0, 0, .42], [0, .03, 0], [0, 0, -.42]], .13 - i * .012, .12 - i * .012, { kes: 7, seg: 5, yassi: .5, x: [1, 0, 0] }), renk: R.krem, tur: 'kumas' }, ...fiyonk(i === NK - 1 ? .46 : .34, i === NK - 1 ? [R.al, R.alA] : w, i === NK - 1 ? '#fffbe0' : R.al)] }); }
    return L;
  }
  const o1 = V(), o2 = V(), o3 = V(), up = V(0, 1, 0), M = new THREE.Matrix4();
  function yonel(k, d) { o1.copy(d).normalize(); o2.crossVectors(up, o1); if (o2.lengthSq() < 1e-4) o2.set(1, 0, 0); o2.normalize(); o3.crossVectors(o1, o2); M.makeBasis(o2, o3, o1); k.quaternion.setFromRotationMatrix(M); }

  /* ---------- ip: yumuşak sarkan boru, tek ağ + mürekkep kabuk ---------- */
  function ipKur() {
    const n = 26, m = 6, g = new THREE.BufferGeometry(), g2 = new THREE.BufferGeometry(), N = (n + 1) * (m + 1), P = new Float32Array(N * 3), P2 = new Float32Array(N * 3), NN = new Float32Array(N * 3), U = [], I = []; for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) { U.push(i / n, j / m); if (i < n && j < m) { const a = i * (m + 1) + j, b = a + m + 1; I.push(a, a + 1, b, b, a + 1, b + 1); } }
    const at = p => { const a = new THREE.BufferAttribute(p, 3); a.setUsage(THREE.DynamicDrawUsage); return a; }; g.setAttribute('position', at(P)); g.setAttribute('normal', at(NN)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g2.setAttribute('position', at(P2)); g2.setIndex(I);
    const u = { uM: { value: 0 }, uT: { value: 0 } }, a = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: u, vertexShader: 'varying vec2 vU; varying float vI; void main(){ vU=uv; vI=normalize(normalMatrix*normal).y*.5+.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: `varying vec2 vU; varying float vI; uniform float uM,uT; void main(){ float s=step(.5,fract(vU.x*34.+vU.y)); vec3 a=mix(vec3(1.,.56,.05),vec3(1.,.84,.30),s), b=mix(vec3(.02,.25,.95),vec3(.45,.9,1.),step(.45,fract(vU.x*9.-uT*3.+sin(vU.x*60.+uT*30.)*.12))); vec3 c=mix(a,b,uM)*mix(.62,1.,smoothstep(.2,.7,vI)); gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
      }` })), b = new THREE.Mesh(g2, new THREE.MeshBasicMaterial({ color: '#2a1438', side: THREE.BackSide })), G = new THREE.Group(); a.frustumCulled = b.frustumCulled = false; G.add(a, b);
    const p = V(), q = V(), t = V(), x = V(), y = V();
    const nk = (A, B, sark, k, T, e, o) => { const s = 1 - k, w = sin(PI * k); o.set(A.x * s + B.x * k, A.y * s + B.y * k, A.z * s + B.z * k); o.y -= w * sark; const d = sin(k * 9 - T * 5) * w * e; o.x += d; o.z += cos(k * 7 - T * 4) * w * e * .6; return o; };
    return { grup: G, u, nokta(A, B, sark, k, T, e, o) { return nk(A, B, sark, k, T, e, o); }, ciz(A, B, sark, T, e, r = .062) { u.uT.value = T; for (let i = 0; i <= n; i++) { nk(A, B, sark, i / n, T, e, p); nk(A, B, sark, i / n + .02, T, e, q); t.copy(q).sub(p).normalize(); x.crossVectors(up, t); if (x.lengthSq() < 1e-4) x.set(1, 0, 0); x.normalize(); y.crossVectors(t, x); for (let j = 0; j <= m; j++) { const a = j / m * 2 * PI, c = cos(a), s = sin(a), f = (i * (m + 1) + j) * 3, nx = x.x * c + y.x * s, ny = x.y * c + y.y * s, nz = x.z * c + y.z * s; P[f] = p.x + nx * r; P[f + 1] = p.y + ny * r; P[f + 2] = p.z + nz * r; NN[f] = nx; NN[f + 1] = ny; NN[f + 2] = nz; const w = r + .032; P2[f] = p.x + nx * w; P2[f + 1] = p.y + ny * w; P2[f + 2] = p.z + nz * w; } } g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = g2.attributes.position.needsUpdate = true; }, bosalt() { G.removeFromParent(); g.dispose(); g2.dispose(); a.material.dispose(); b.material.dispose(); } };
  }

  /* ---------- altın püskül: yerde sürünen, komik, canlı bir şey ---------- */
  function puskul() {
    const S = SEKIL, G = [];
    const kk = KUKLA.kur({ ad: 'ucurtmaPuskul', kontur: 3.4, parcalar: () => { const L = [{ ad: 'govde', mil: [0, 0, 0], g: [{ g: S.top(.42, { y: .9, seg: 14 }), konum: [0, .46, 0], renk: [R.tur, R.al, R.alA], tur: 'parlak' }, { g: S.halka(.37, .085, { seg: 16, kes: 7 }), konum: [0, .30, -.10], donme: [1.35, 0, 0], renk: R.kir, tur: 'kumas' }, ...fiyonk(.34, [R.kir, R.pem], R.alA).map(e => (e.konum = [(e.konum || [0, 0, 0])[0], (e.konum || [0, 0, 0])[1] + .86, .06], e))] }];
      for (let i = 0; i < 5; i++) { const a = (i - 2) * .42; L.push({ ad: 'sac' + i, ust: 'govde', mil: [sin(a) * .22, .26, -.24], yerel: true, yay: { sert: 46, sonum: 4, uc: [sin(a) * .5, -.1, -1.0], sallan: .12, hiz: 4 }, g: [{ g: S.boru([[0, 0, 0], [sin(a) * .28, -.02, -.42], [sin(a) * .62, -.12, -1.0 + Math.abs(i - 2) * .12]], .13, .10, { kes: 8, seg: 8 }), renk: i % 2 ? [R.tur, R.al] : [R.al, R.alA], tur: 'parlak' }] }); } return L; },
      yuz: { goz: [[.17, .54, .33], .135], ag: [0, .36, .40], agEn: .13, tur: 'saf', iris: '#a3541c', ten: R.al } });
    const sar = [0, 1, 2].map(i => { const h = S.ag([{ g: S.halka(.60, .115, { seg: 22, kes: 8 }), donme: [PI / 2, 0, 0], renk: [R.al, R.alA], tur: 'parlak' }], { kalin: 3 }); h.position.y = .16 + i * .20; h.scale.setScalar(.001); h.visible = false; kk.grup.add(h); return h; });
    return { kk, grup: kk.grup, sar };
  }

  /* ---------- fırıldak: sahnenin savaşa katılan parçası ---------- */
  let FG = null;
  function firildak() {
    const S = SEKIL; if (!FG) { const K = [R.kir, R.al, R.mavi, R.yes]; FG = { dir: S.birlestir([{ g: S.boru([[0, 0, 0], [.03, .8, 0], [-.02, 1.9, 0]], .13, .10, { kes: 9 }), renk: [R.bamK, R.bam], tur: 'tahta' }, { g: S.tombul([[0, 0], [.52, .02], [.46, .20], [.20, .34], [0, .36]], 12), renk: ['#a58bb8', '#d9c6e0'], tur: 'tas' }, { g: S.halka(.15, .05, { seg: 12, kes: 6 }), konum: [0, .95, 0], donme: [PI / 2, 0, 0], renk: R.kir }, { g: S.halka(.14, .05, { seg: 12, kes: 6 }), konum: [0, 1.25, 0], donme: [PI / 2, 0, 0], renk: R.al }]), per: S.birlestir([...[0, 1, 2, 3].flatMap(i => { const a = i * PI / 2; return [{ g: S.yaprak(.74, 1.12, .8, { kalin: .10, uc: .55 }), donme: [0, .5, -a], konum: [0, 0, .02], renk: [K[i], K[i], R.krem], tur: 'kumas' }, { g: S.yaprak(.40, .62, .5, { kalin: .2, uc: .6 }), donme: [0, .5, -a - .62], konum: [0, 0, .06], renk: R.krem, tur: 'kumas' }]; }), { g: S.top(.20, { z: .7, seg: 12 }), konum: [0, 0, .16], renk: [R.tur, R.al], tur: 'parlak' }]) }; }
    const G = new THREE.Group(), per = S.ag(FG.per), dir = S.ag(FG.dir); per.position.set(0, 1.9, .16); per.rotation.x = -.35; per.rotation.order = 'XYZ'; G.add(dir, per); return { grup: G, per, hiz: 1.2, guncelle(dt) { this.hiz = yak(this.hiz, this.hedefHiz ?? 1.2, 1.6, dt); per.children.forEach(c => { c.rotation.z -= this.hiz * dt; }); } };
  }
  /* kâğıt turna mermisi */
  let TG = null; function turna() { const S = SEKIL; if (!TG) TG = S.birlestir([{ g: S.koni(.20, .95, { kes: 4, seg: 2, yassi: .6 }), donme: [PI / 2, 0, 0], konum: [0, 0, -.35], renk: [R.pem, R.krem], tur: 'kumas' }, { g: S.yaprak(.52, 1.0, .5, { kalin: .10 }), donme: [-.2, 0, -1.1], konum: [.05, .06, 0], renk: [R.krem, R.pem], tur: 'kumas', cift: true }, { g: S.koni(.07, .46, { kes: 5, seg: 2 }), donme: [.75, 0, 0], konum: [0, .05, .42], renk: [R.krem, R.kir], tur: 'kumas' }]); return S.ag(TG, { kalin: 3 }); }

  /* ---------- ejderha ---------- */
  function kur() {
    const kk = KUKLA.kur({ ad: 'ucurtma', kontur: 3.6, nefes: 0, parcalar, desen: 'if(id>8.5&&id<9.5){ float kr=abs(fract(p.x*1.1+p.z*1.3+p.y*.7)-.5); c=mix(c,min(c*1.10+.02,1.),(1.-ks(.03,kr))*.5); }',
      yuz: { goz: [[.47, .46, .80], .42], ust: 'bas', ag: [0, -.30, 1.27], agEn: .46, agEgim: .30, egim: .34, acik: .26, tur: 'yuvarlak', dis: 'iki', iris: '#1f9e8f', ten: R.kir, kasRenk: R.al, kasKalin: 1.5, yanak: [[.86, -.16, .62], .24], yanakRenk: '#ff9a6a', gulus: .7 } });
    [kk.ag, kk.cizgi].forEach(m => { m.frustumCulled = false; }); const p = kk.p, ZN = []; for (let i = 0; i < NS; i++) ZN.push({ k: p['s' + i], ara: i ? (SR(i) + SR(i - 1)) * .5 : 1.10, P: V(), D: V(), r: SR(i) }); for (let i = 0; i < NK; i++) ZN.push({ k: p['k' + i], ara: i ? .80 : .72, P: V(), D: V(), r: .3 });
    const ip = ipKur(), grup = new THREE.Group(), pus = puskul(); grup.add(kk.grup, ip.grup, pus.grup); const w = V(), bagA = V(), bagB = V(), oB = V();
    const u = { grup, kk, p, ip, pus, ZN, x: 0, y: 3, z: 0, yon: 0, egim: 0, yat: 0, t: 0, akis: V(-1, .1, -.3), ruz: 7, dalga: .30, dalgaH: 3.2, cirp: 0, cirpH: 5, cirpG: .35, yassi: 0, ez: 0, ezV: 0, bag: V(), px: 0, pz: 2, py: 0, pyon: 0, pz0: 0, sark: .5, ipE: .22, ilk: true, serili: 0, sariK: 0,
      ezil(g) { u.ezV += g; },
      yerlestir() { u.ilk = true; },
      sekerle(n) { const S = pus.sar; for (let i = 0; i < 3; i++) { S[i].hedef = i < n ? 1 : 0; } },
      guncelle(dt) {
        const t = u.t += dt; u.ezV += (-u.ez * 210 - u.ezV * 11) * dt; u.ez += u.ezV * dt; const ez = kis(u.ez, -.45, .45);
        const B = p.bas; B.position.set(u.x, u.y + sin(t * 1.9) * .13 * (1 - u.serili), u.z); B.rotation.set(u.egim, u.yon, u.yat + sin(t * 1.4) * .05 * (1 - u.serili), 'YXZ'); const y = 1 - .34 * u.yassi; B.scale.set((1 + ez * .55) * (1 + .12 * u.yassi), (1 - ez) * y, 1 + ez * .55);
        o1.set(0, -.05, -.62).applyQuaternion(B.quaternion).add(B.position); oB.copy(o1); w.copy(u.akis).normalize();
        for (let i = 0; i < ZN.length; i++) { const s = ZN[i];
          if (u.ilk) s.P.copy(oB).addScaledVector(w, s.ara * 1.0); else { const f = u.ruz * dt * (.5 + i * .055); s.P.addScaledVector(w, f); s.P.y += (sin(t * u.dalgaH - i * .72) * u.dalga * 5.5 - 0) * dt * (1 - u.serili); const dy = cos(t * u.dalgaH * .8 - i * .6) * u.dalga * 3.6 * dt * (1 - u.serili); s.P.x += -w.z * dy; s.P.z += w.x * dy; }
          s.D.copy(oB).sub(s.P); const l = s.D.length() || 1; s.P.copy(oB).addScaledVector(s.D, -s.ara / l); const yer = u.zemin ? u.zemin(s.P.x, s.P.z) : 0, mn = yer + s.r * (.55 - .25 * u.yassi); if (u.serili > .01) s.P.y += (mn - s.P.y) * Math.min(1, u.serili * 9 * dt); if (s.P.y < mn) s.P.y = mn;
          s.D.copy(oB).sub(s.P); s.k.position.copy(s.P); yonel(s.k, s.D); s.k.scale.set(1 + .20 * u.yassi, 1 - .42 * u.yassi, 1); if (i >= NS) s.k.rotateZ(sin(t * 4 - i) * .3); oB.copy(s.P); }
        u.ilk = false; u.cirp += dt * u.cirpH; const c = sin(u.cirp) * u.cirpG * (1 - u.serili) + (.16 - .32 * u.yassi), c2 = sin(u.cirp + .9) * u.cirpG * .7 * (1 - u.serili); p.kanatL.rotation.z = c; p.kanatR.rotation.z = -c; p.kanatuL.rotation.z = c2; p.kanatuR.rotation.z = -c2; p.yanL.rotation.z = c2 * .8; p.yanR.rotation.z = -c2 * .8; p.kanatL.rotation.y = u.kapa || 0; p.kanatR.rotation.y = -(u.kapa || 0);
        /* püskül ve ip */
        pus.grup.position.set(u.px, u.py + (u.pz0 || 0), u.pz); pus.grup.rotation.y = u.pyon; for (const h of pus.sar) { const k = h.k = yak(h.k || 0, h.hedef || 0, 12, dt); h.visible = k > .02; h.scale.setScalar(.001 + k * (1 + .5 * sin(PI * kis(k, 0, 1)))); }
        bagA.set(0, -ZN[0].r * .85, 0).applyQuaternion(ZN[0].k.quaternion).add(ZN[0].P); if (u.bagla) bagA.copy(u.bagla); bagB.set(u.px, u.py + (u.pz0 || 0) + .78, u.pz); if (u.dolanik) bagB.copy(u.dolanik); u.bag.copy(bagA); ip.ciz(bagA, bagB, u.sark, t, u.ipE);
        if (window.EFEKT && EFEKT.golge) { EFEKT.golge('ucB', u.x, u.z, 1.35, { y: Math.max(0, u.y - .8), en: 1.05 }); for (let i = 0; i < ZN.length; i += 2) EFEKT.golge('ucS' + i, ZN[i].P.x, ZN[i].P.z, ZN[i].r * 1.05, { y: Math.max(0, ZN[i].P.y - .5) }); EFEKT.golge('ucP', u.px, u.pz, .62, { y: u.pz0 || 0 }); }
      },
      golgeSil() { if (!window.EFEKT || !EFEKT.golge) return; EFEKT.golge('ucB', null); EFEKT.golge('ucP', null); for (let i = 0; i < ZN.length; i += 2) EFEKT.golge('ucS' + i, null); },
      bosalt() { u.golgeSil(); kk.bosalt(); pus.kk.bosalt(); ip.bosalt(); grup.removeFromParent(); } };
    return u;
  }
  window.UCURTMA = { kur, puskul, firildak, turna, R, NS, NK };
})();
