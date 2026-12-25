/* Son dev: BÜYÜCÜ HOKUS ve DEV ŞAPKA. Sahibi: d_hokus. Üç perde: 1 "Hangi şapka?" (bul) · 2 "Sahte Feza" (şaşırt) · 3 "Şapka acıktı!" (doldur; dev_hokus_2.js).
   Kuklalar: kar_hokus.js. Bütün sahne d.sahneGrup içinde, alanın ortasına göre kurulur. Deneme: deneme/ornek_bolum.html?bolum=kale&dev&evre=1..3&oto=cocuk */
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
  if (!window.DEV || !DEV.tanim) return;
  const PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, hyp = Math.hypot, kis = MV.kis, yum = MV.yum, KAR = (a, b, k) => a + (b - a) * k, P = { x: 0, y: 0, z: 0 }, v3 = new THREE.Vector3();
  const F = window.DH = {}; // iki dosyanın ortak çantası
  let G = null; // o anki savaşın bütün durumu
  const ses = (a, o) => { if (window.SES) SES.cal(a, o); }, soyle = (a, o) => { if (window.ANLATICI && ANLATICI.soyle) ANLATICI.soyle(a, o); };
  const ef = (ad, x, y, z, o, y2) => { P.x = x; P.y = y + (G ? G.Y : 0); P.z = z; if (window.EFEKT && EFEKT[ad]) EFEKT[ad](P, o, y2); };
  const isr = o => { if (!window.ISARET) return null; if (o.y === undefined && G) o.y = G.Y; return ISARET.goster(o); }, bit = (i, k) => { if (i) i.bitir(k); return null; }, yerY = (x, z) => SAVAS.yerY(x, z);
  const uz = (a, b) => hyp(a.x - b.x, a.z - b.z), agla = (a, b) => Math.atan2(b.x - a.x, b.z - a.z);
  const uyar = () => ZORLUK.uyari ? kis(ZORLUK.uyari(), .8, 1.3) : 1;
  const an = (k, kos, f) => { if (kos && !G.an[k]) { G.an[k] = 1; f(); } };
  Object.assign(F, { ses, soyle, ef, isr, bit, uz, agla, uyar, an }); Object.defineProperty(F, 'G', { get() { return G; } });

  /* ---------- sahne parçaları ---------- */
  function tavsanGeo() { const S = SEKIL; return S.birlestir([
    { g: S.kutu(1.25, .42, 1.1, .16, { seg: 2 }), konum: [0, -.24, 0], renk: ['#7e1f3c', '#c93a5c'], tur: 'kumas' }, { g: S.kutu(1.3, 1.1, .3, .14, { seg: 2 }), konum: [0, .25, -.52], renk: ['#7e1f3c', '#c93a5c'], tur: 'kumas' },
    { tur: 'tuy', g: S.hamur([{ top: [0, .28, .02], r: [.30, .32, .26], renk: '#fff3ea' }, { top: [0, .72, .06], r: [.29, .26, .25], renk: '#fff8f2' }, { top: [.24, .34, .24], r: [.09, .09, .11], cift: true, renk: '#fff8f2', k: .06 }], { k: .12, n: 13 }), renk: '#fff' },
    { g: S.yaprak(.20, .56, .3, { kalin: .4, seg: 4, uc: .6 }), konum: [.13, .90, .0], donme: [-.1, 0, -.22], cift: true, renk: '#fff3ea' }, { g: S.yaprak(.10, .42, .3, { kalin: .4, seg: 4 }), konum: [.13, .95, .05], donme: [-.1, 0, -.22], cift: true, renk: '#ff9fb8', cizgi: 0 },
    { g: S.top(.075, { seg: 8, z: .6 }), konum: [.12, .76, .29], donme: [-.3, .2, 0], cift: true, renk: '#2a1238', tur: 'duz', cizgi: 0 }, { g: S.top(.026, { seg: 6 }), konum: [.10, .80, .335], cift: true, renk: '#ffffff', tur: 'duz', cizgi: 0 }, { g: S.top(.045, { seg: 7 }), konum: [0, .69, .32], renk: '#ff7f98', cizgi: 0 }]); }
  function kutuGeo(r, k) { const S = SEKIL; return S.birlestir([{ g: S.kutu(.92, .72, .92, .09, { seg: 2 }), konum: [0, .36, 0], renk: r, tur: 'parlak' }, { g: S.kutu(1.04, .26, 1.04, .08, { seg: 2 }), konum: [0, .80, 0], renk: r, tur: 'parlak' }, { g: S.kutu(.24, .98, 1.08, .05, { seg: 1 }), konum: [0, .47, 0], renk: k, tur: 'kumas', cizgi: .5 }, { g: S.kutu(1.08, .98, .24, .05, { seg: 1 }), konum: [0, .47, 0], renk: k, tur: 'kumas', cizgi: .5 },
    { g: S.halka(.17, .075, { seg: 12, kes: 7 }), konum: [.19, 1.08, 0], donme: [0, 0, .5], olcek: [1.15, .9, 1], cift: true, renk: k, tur: 'kumas' }, { g: S.top(.11, { seg: 9 }), konum: [0, 1.02, 0], renk: k }]); }
  function kume(geo, n, o) { const g = new THREE.Group(), L = [new THREE.InstancedMesh(geo, SEKIL.malzeme({}), n), new THREE.InstancedMesh(SEKIL.cizgiGeo(geo), SEKIL.cizgi(3), n)], M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), a = new THREE.Vector3(), s = new THREE.Vector3(); L.forEach(m => { m.frustumCulled = false; g.add(m); }); return { g, n, koy(i, x, y, z, yon, ol, rx, ez) { ez = ez || 0; M.compose(a.set(x, y, z), q.setFromEuler(e.set(rx || 0, yon || 0, 0)), s.set(ol * (1 - ez * .5), ol * (1 + ez), ol * (1 - ez * .5))); L[0].setMatrixAt(i, M); L[1].setMatrixAt(i, M); }, yaz() { L[0].instanceMatrix.needsUpdate = L[1].instanceMatrix.needsUpdate = true; }, bosalt() { L[0].dispose(); L[1].dispose(); } }; }
  function perdeYap(yan) { // katlı kadife yarım perde; sahnenin arkasında, ortaya doğru toplanır
    const en = 9, g = new THREE.PlaneGeometry(en, 6.2, 72, 6), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, (sin(x * 5.2) * .22 + sin(x * 11 + 1) * .05) * (1.1 - y * .06)); p.setY(i, y + 3.1); p.setX(i, x + yan * en / 2); } g.computeVertexNormals();
    return new THREE.Mesh(g, MV.boya({ isl: .1, cift: true, desen: 'float k=sin(p.x*5.2)*.5+.5; c=mix(R(96,16,48),R(206,48,78),k); c=mix(c,R(236,86,104),smoothstep(.86,1.,k)*.5); c*=.62+.38*smoothstep(0.,2.4,p.y); float e=p.y-.42+sin(p.x*10.4)*.05; c=mix(R(255,206,84),c,ks(0.,e)); c=mix(c,R(150,84,30),(1.-ks(.05,abs(e)))); if(e<-.05) c*=.8+.25*step(.5,fract(p.x*7.));' }));
  }
  function sahneYap() {
    const S = new THREE.Group(), u = { uS1: { value: new THREE.Vector4(0, 0, 2, 0) }, uS2: { value: new THREE.Vector4(0, 0, 1.7, 0) }, uTs: { value: 0 } };
    const dg = new THREE.CircleGeometry(7.75, 72).rotateX(-PI / 2), dm = MV.boya({ isl: 0, u, desen: `
      float l=length(p.xz), a=atan(p.x,-p.z); vec3 t1=R(190,140,108), t2=R(172,122,98); float s=fract(p.x*1.05), ta=floor(p.x*1.05);
      c=mix(t1,t2,hs(vec2(ta,3.))); c*=1.-.22*(1.-ks(.022,min(s,1.-s))); float dm=gr(vec2(p.x*9.+hs(vec2(ta,1.))*20.,p.z*.8)); c=mix(c,c*.90,smoothstep(.55,.72,dm)*.7);
      float ek=fract(p.z*.21+hs(vec2(ta,7.))); c*=1.-.20*(1.-ks(.006,min(ek,1.-ek)));
      float st=abs(fract((a)/6.2832*5.)-.5)*2.; float yr=mix(1.05,2.75,st); float yi=ks(0.,l-yr); c=mix(mix(c,R(196,160,124),.55),c,yi); c=mix(c,R(214,176,120),(1.-ks(.045,abs(l-yr)))*.8);
      c=mix(c,R(150,54,84),ks(6.35,l)); float h=abs(l-6.42); c=mix(c,R(240,196,96),1.-ks(.07,h)); float am=fract(a/6.2832*36.+uTs*.12), li=length(vec2((am-.5)*6.2832*7.05/36.,l-7.05)); float yn=step(.5,fract((floor(a/6.2832*36.+uTs*.12))*.5+floor(uTs*2.)*.5)); c=mix(c,mix(R(196,130,70),R(255,240,170),yn),1.-ks(.15,li)); c=mix(c,c+R(120,84,30)*yn,(1.-smoothstep(.15,.42,li))*.6); c=mix(c,R(240,196,96),ks(7.55,l));
      c*=mix(.80,1.,smoothstep(7.,3.,l)); float k1=1.-smoothstep(uS1.z*.80,uS1.z,length(p.xz-uS1.xy)), k2=1.-smoothstep(uS2.z*.80,uS2.z,length(p.xz-uS2.xy)); c=c*(1.+.34*k1*uS1.w+.26*k2*uS2.w)+R(60,46,20)*(k1*uS1.w+k2*uS2.w)*.35; duz=1.;` });
    const dis = new THREE.Mesh(dg, dm); dis.position.y = .03; dis.renderOrder = -1; S.add(dis);
    const pL = perdeYap(1), pR = perdeYap(-1); pL.position.set(-9, 0, -7.7); pR.position.set(9, 0, -7.7); S.add(pL, pR);
    const ust = SEKIL.ag([...[-1, 1].flatMap(s => [{ g: SEKIL.tombul([[0, 0], [.62, 0], [.66, .3], [.44, .5], [.40, 3.2], [.44, 5.2], [.7, 5.5], [0, 5.6]], 16), konum: [s * 8.3, 0, -7.0], renk: ['#c98a30', '#ffd98a'], tur: 'parlak' }, { g: SEKIL.top(.55, { seg: 14 }), konum: [s * 8.3, 5.9, -7.0], renk: '#ffe07a', tur: 'metal' }])], { kalin: 4 }); S.add(ust);
    const tv = kume(tavsanGeo(), 20), T = []; for (let i = 0; i < 14; i++) { const s = i < 7 ? -1 : 1, k = i % 7, a = s * (.72 + k * .245), r = 8.75 + (k % 2) * .5; T.push({ x: sin(a) * r, z: cos(a) * r * .98 - .1, yon: a + PI, y: 0, v: 0, t: i * .7 }); } S.add(tv.g);
    /* kapak: altın çerçeveli, yıldızlı iki kanat + karanlık çukur */
    const kp = new THREE.Group(), cu = new THREE.Mesh(new THREE.CircleGeometry(.98, 30).rotateX(-PI / 2), MV.boya({ isl: 0, desen: 'float l=length(p.xz-vec2(0.,.12)); c=mix(R(20,8,40),R(70,34,92),smoothstep(.55,1.,l)); duz=1.;' })), cer = SEKIL.ag([{ g: SEKIL.halka(1.02, .12, { seg: 30 }), donme: [PI / 2, 0, 0], renk: '#ffce4a', tur: 'metal' }], { kalin: 3 }); cu.position.y = .075; cer.position.y = .08; kp.add(cu, cer);
    const kan = [-1, 1].map(s => { const sh = new THREE.Shape(); sh.absarc(0, 0, .96, -PI / 2, PI / 2, false); const g = new THREE.ExtrudeGeometry(sh, { depth: .07, bevelEnabled: false, curveSegments: 14 }).rotateX(-PI / 2).toNonIndexed(), k = new THREE.Group(), m = SEKIL.ag([{ g, renk: s > 0 ? '#ffd45a' : '#ffc23a', tur: 'metal' }, { g: HOKUS.yildiz(.30, .04).rotateX(-PI / 2), konum: [.42, .08, 0], renk: '#ff6f9c', tur: 'duz', cizgi: .6 }], { kalin: 2.5 }); m.position.x = -.96; k.position.set(.96, .10, 0); k.add(m); const q = new THREE.Group(); q.scale.x = s; q.add(k); if (s < 0) q.rotation.y = 0; kp.add(q); return k; });
    kan.forEach(k => k.traverse(m => { if (m.material) m.material.side = THREE.DoubleSide; })); kp.visible = false; S.add(kp);
    /* altın ayak izleri */
    const iz = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.7).rotateX(-PI / 2), MV.boya({ isl: 0, saydam: true, u: { uTs: u.uTs }, desen: 'vec2 q=vec2(abs(p.x)-.30,p.z+.04); float t=length(q*vec2(1.25,.72)-vec2(0.,-.06))-.21; float h=length(q-vec2(-.01,.36))-.155; float d=min(t,h); float n=.5+.5*sin(uTs*7.); c=mix(R(255,196,40),R(255,244,150),n*.7); c=mix(c,R(96,44,20),ks(-.045,d)); duz=1.; if(d>.0) discard;' })); iz.position.y = .09; iz.visible = false; S.add(iz);
    /* yaylı eldiven ve pasta */
    const el = new THREE.Group(), yay = SEKIL.ag([{ g: SEKIL.boru(Array.from({ length: 34 }, (_, i) => [cos(i * .8) * .22, sin(i * .8) * .22, i / 33]), .05, .05, { seg: 80, kes: 5 }), renk: ['#8a94b8', '#e2e8ff'], tur: 'metal' }], { kalin: 2 }), yum1 = SEKIL.ag([{ tur: 'parlak', g: SEKIL.hamur([{ top: [0, 0, .32], r: [.42, .38, .40], renk: '#ff4f5e' }, { kap: [[.32, .1, .1], [.36, .24, .36]], r0: .16, r1: .14, renk: '#ff6a70' }], { k: .12, n: 14 }), renk: '#fff' }, { g: SEKIL.halka(.26, .1, { seg: 16 }), konum: [0, 0, -.05], renk: '#fff6ec' }], { kalin: 3 }); el.add(yay, yum1); el.visible = false; S.add(el);
    const pasta = SEKIL.ag([{ g: SEKIL.tombul([[0, 0], [.34, 0], [.46, .16], [.42, .22], [0, .22]], 16), renk: '#e8a85a' }, { tur: 'boya', g: SEKIL.hamur([{ top: [0, .28, 0], r: [.40, .16, .40], renk: '#fffaf2' }, { top: [0, .46, 0], r: [.22, .14, .22], renk: '#fffaf2' }], { k: .14, n: 12 }), renk: '#fff' }, { g: SEKIL.top(.10, { seg: 8 }), konum: [0, .62, 0], renk: '#ff3f58', tur: 'parlak' }], { kalin: 3 }); pasta.visible = false; S.add(pasta);
    return { S, u, dis, pL, pR, tv, T, kp, kan, iz, el, yay, yum1, pasta, perdeK: 0, perdeH: 0, kapakK: 0, kapakH: 0 };
  }
  /* seyirci: zıplat(guc) hepsi sevinir */
  F.seyirci = g => { G.sh.T.forEach((t, i) => { if (g > .5 || i % 2) t.v = 2.2 + 2.4 * g * (.6 + .4 * abs(sin(i * 3.1))); }); };
  function sahneAdim(dt) {
    const h = G.sh, d = G.d; h.u.uTs.value += dt; h.T.forEach((t, i) => { t.t += dt; t.v -= 14 * dt; t.y = max(0, t.y + t.v * dt); if (t.y <= 0) { if (t.v < -3) t.ez = -.18; t.v = 0; } t.ez = (t.ez || 0) * Math.exp(-10 * dt); h.tv.koy(i, t.x, -.35 + sin(t.t * 1.3) * .08 + t.y, t.z, t.yon + sin(t.t * .8) * .15, 1, 0, t.ez + sin(t.t * 2.6) * .02); });
    if (!G.ucan) for (let i = 14; i < 20; i++) h.tv.koy(i, 0, -50, 0, 0, .001); h.tv.yaz();
    h.perdeK += (h.perdeH - h.perdeK) * (1 - Math.exp(-3.2 * dt)); const s = 1 - .86 * h.perdeK; h.pL.scale.x = h.pR.scale.x = s;
    h.kapakK += (h.kapakH - h.kapakK) * (1 - Math.exp(-20 * dt)); h.kan.forEach(k => { k.rotation.z = -h.kapakK * 2.2; });
    const a = h.u.uS1.value, b = h.u.uS2.value, k = 1 - Math.exp(-5 * dt), sp = G.spot || d; a.x += (sp.x - G.X - a.x) * k; a.y += (sp.z - G.Z - a.y) * k; a.w += (1 - a.w) * k * .4; b.x += (OYUNCU.x - G.X - b.x) * k; b.y += (OYUNCU.z - G.Z - b.y) * k; b.w = a.w;
  }

  /* ---------- kukla görünürlüğü ---------- */
  function goster(ad) { G.gor = ad; G.h.grup.visible = ad === 'hokus'; if (G.sf) G.sf.grup.visible = ad === 'sahte'; if (G.dv) G.dv.grup.visible = ad === 'dev'; }
  F.goster = goster;
  const aktif = () => G.gor === 'sahte' ? null : G.gor === 'dev' ? G.dv.kk : G.gor === 'hokus' ? G.h.kk : G.sp[G.dogru].kk;
  const yol = (o, x, z, k) => { o.x += (x - o.x) * k; o.z += (z - o.z) * k; };
  function st(ad) { G.st = ad; G.t = 0; G.an = {}; } F.st = st;
  /* zayıf pencerede bir tur payı kadar can gider, sonra pencere kapanır (güçlü kılıç perdeyi yutmaz) */
  function zayifVur(d, o, tur, vurus) { const pay = d.canMax * .334 / tur, g = pay / vurus * (o.agir ? 1.5 : 1) * kis(o.guc / max(4, G.gucOrt || o.guc), .8, 1.25); G.gucOrt = G.gucOrt ? G.gucOrt * .9 + o.guc * .1 : o.guc; G.pencere += g; o.guc = g / d.zayifKat; if (G.pencere >= pay) d.t = d.zayifSn; }

  /* ================= PERDE 1: HANGİ ŞAPKA? ================= */
  const GENIS = [[-3.7, -1.5], [-1.4, -3.5], [1.4, -3.5], [3.7, -1.5], [0, -1.0]], DAR = [[-2.45, -.9], [-1.3, -3.6], [1.3, -3.6], [2.45, -.9], [0, .9]]; // dar: dik ekran
  const YER = [0, 1, 2, 3, 4].map(i => ({ get 0() { return (innerWidth < innerHeight ? DAR : GENIS)[i][0]; }, get 1() { return (innerWidth < innerHeight ? DAR : GENIS)[i][1]; } })), SAYI = () => (ZORLUK.kademe > 2 ? 5 : 4);
  function sapkaVarlik(s, i) { return { tur: 'sapka', takim: 'dusman', x: 0, z: 0, r: .95, boy: 1.6, can: 1e6, canMax: 1e6, sabit: true, cubuksuz: true, agir: 1, dokunulmaz: true, no: i, parla(k) { s.kk.renk('#ffffff', k); }, vurul(o) { yanlis(i, o); return false; } }; }
  function p1Basla(d) {
    G.tur = 0; G.sayi = SAYI(); G.yanlisN = 0; d.r = .95; d.boy = 1.9; G.sp.forEach((s, i) => { s.acik = false; s.grup.visible = false; s.v.dokunulmaz = true; }); goster('hokus'); dalis(d);
  }
  function dalis(d) { // şapkalar iner, Hokus birine balıklama dalar
    st('dal'); G.gulT = 0; d.dokunulmaz = true; G.n = d.yardimDuzey >= 2 ? 2 : G.sayi; const Y = YER.slice(0, G.sayi); if (G.tur % 2) Y.forEach((y, i) => { Y[i] = [y[0], y[1] + (i === 1 || i === 2 ? .3 : 2.6)]; }); if (G.n === 2) { Y[0] = [-2.4, -2.4]; Y[1] = [2.4, -2.4]; }
    G.dogru = 1 + Math.floor(d.rnd() * 2); if (G.n === 2) G.dogru = d.rnd() < .5 ? 0 : 1; G.hx = d.x; G.hz = d.z;
    G.sp.forEach((s, i) => { const v = i < G.n; s.acik = v; s.grup.visible = v; s.dolu(false); s.kulak(false); s.yat(0); s.titre(0); s.kalk = 0; s.yer = i; if (!v) return; s.x = G.X + Y[i][0]; s.z = G.Z + Y[i][1]; s.y = 9 + i * 1.2; s.vy = 0; s.kon = false; s.ucus = 0; s.v.dokunulmaz = true; SAVAS.ekle(s.v); });
  }
  function takas() { // iki şapkayı seç
    const n = G.n; let a = G.takasNo % 2 === 0 ? G.dogru : Math.floor(G.d.rnd() * n), b = Math.floor(G.d.rnd() * (n - 1)); if (b >= a) b++; const A = G.sp[a], B = G.sp[b]; G.tk = { A, B, ax: A.x, az: A.z, bx: B.x, bz: B.z, t: 0 }; ses('hop', { guc: .6, hiz: 1 + G.takasNo * .06 }); }
  function yanlis(i, o) {
    const s = G.sp[i]; if (G.st !== 'bekle' || !s.acik || o.yoldas || o.buyu || !(o.kaynak && o.kaynak === OYUNCU)) return; s.acik = false; s.v.dokunulmaz = true; s.ez(1.3); G.yanlisN++; G.d.tokezledi(); const c = G.yanlisN % 3, f = OYUNCU, a = agla(s, f); if (G.d.evreT < 60) soyle('hokus_yanlis'); SAVAS.don(.05); ses('boing', { guc: 1 }); ses('gulme', { guc: .5 });
    if (c === 1) { G.el = { t: 0, s, a }; G.sh.el.visible = true; f.tasi({ x: f.x + sin(a) * 2.6, z: f.z + cos(a) * 2.6, yay: .9, sn: .5 }); G.d.icerde(f, .6); }
    else if (c === 2) { G.pasta = { t: 0, s }; G.sh.pasta.visible = true; }
    else { s.kulak(true); s.kalk = .8; ef('kalp', s.x, s.y + 1.4, s.z, { n: 3 }); if (f.can < f.canMax) f.iyi(1); G.tavT = 1.2; F.seyirci(.4); }
    s.devril = .75; G.atesT = min(G.atesT, 1.0);
  }
  function kartlar(d) { // şapkadan kart yelpazesi: üç çizgi
    const L = G.sp.filter((s, i) => i < G.n && s.acik), s = L[Math.floor(d.rnd() * L.length)]; if (!s) return; const a = agla(s, OYUNCU), sn = 1.0 * uyar(); s.kalkH = 1; ses('uyari', { guc: .8 }); G.kart = { s, a, t: 0, sn, I: [-.42, 0, .42].map(k => isr({ tur: 'cizgi', x: s.x + sin(a + k) * .9, z: s.z + cos(a + k) * .9, yon: a + k, boy: 6.4, en: .85, anlam: 'kac', sure: sn, dolar: true })) };
  }
  function yildizAt(d) { const L = G.sp.filter((s, i) => i < G.n && s.acik && i !== G.dogru), s = L[Math.floor(d.rnd() * L.length)] || G.sp[(G.dogru + 1) % G.n]; s.ez(.8); ses('sihir', { guc: .8 }); const m = SEKIL.ag([{ g: HOKUS.yildiz(.36, .12), konum: [0, 0, -.06], renk: '#ffe25a', tur: 'isik' }], { kalin: 3 }); G.yil = SAVAS.mermi({ x: s.x, y: 1, z: s.z, yon: agla(s, OYUNCU), hiz: 3.1, gudum: 1.7, hedef: OYUNCU, r: .42, omur: 6, kaynak: d, guc: 1, itme: 1, gorunus: m, donmez: true, renk: '#ffe25a', geriVurulur: true, geriGuc: 1 }); }
  function bul(d, o) { // doğru şapka: Hokus dışarı uçar
    const s = G.sp[G.dogru]; s.acik = false; s.dolu(false); s.ucus = .001; s.ua = o.yon; goster('hokus'); d.x = s.x; d.z = s.z; G.h.oynat('firla'); G.h.guncelle(0); G.firT = .001; G.pencere = 0; d.zayif(ZORLUK.k > 1.5 ? 4.6 : 5.2, { kat: 2 }); d.r = .85; ses('patla', { guc: .7 }); ef('puf', s.x, 1, s.z, { renk: '#e6c8ff', boy: 1.4 }); F.seyirci(1); st('zayif'); G.yil = null;
    G.sp.forEach((q, i) => { if (i !== G.dogru && i < G.n && q.acik) { q.acik = false; q.v.dokunulmaz = true; q.devril = 1.1 + i * .12; } }); kartSil();
  }
  function kartSil() { if (G.kart) { G.kart.I.forEach(i => bit(i, true)); G.kart.s.kalkH = 0; G.kart = null; } }
  const agirG = d => d.yardimDuzey < 2 ? 2 : 1;
  function p1(d, dt) {
    const s0 = G.sp[G.dogru]; G.t += dt; G.spot = d;
    if (G.st === 'dal') { const h = G.h; an('sin', G.t > .05 && G.tur > 0, () => h.oynat('sinir', { cabuk: 1.9 })); const b = G.tur ? 1.05 : .55; an('dal', G.t > b, () => { h.oynat('dal'); G.hx = d.x; G.hz = d.z; ses('hop', { guc: .8 }); }); if (G.t > b) { const k = kis((G.t - b) / .68, 0, 1); d.x = KAR(G.hx, s0.x, yum(.15, 1, k)); d.z = KAR(G.hz, s0.z, yum(.15, 1, k)); h.grup.position.y = G.Y + sin(PI * k) * 1.2; h.grup.scale.setScalar(1 - .55 * yum(.7, 1, k)); if (k >= 1) { goster('sapka'); h.grup.scale.setScalar(1); s0.ez(1.4); s0.dolu(true); ses('duste', { guc: .6 }); ef('yaprak', s0.x, 1.6, s0.z, { renk: '#ffd84a', n: 5 }); st('ara'); } } else d.yon = G.h.grup.rotation.y; }
    else if (G.st === 'ara') { if (G.t > .75) { if (G.tur) s0.dolu(false); if (G.tur) yildizAt(d); G.takasNo = 0; G.takasS = [3, 4, 5, 5][min(3, G.tur)]; takas(); st('karis'); } }
    else if (G.st === 'karis') {
      const k = G.tk, sn = [.72, .58, .48, .46][min(3, G.tur)] * (d.yardimDuzey ? 1.25 : 1); k.t += dt / sn; const q = min(1, k.t), e = yum(0, 1, q), nx = k.bz - k.az, nz = -(k.bx - k.ax), l = hyp(nx, nz) || 1, w = sin(PI * q) * 1.15; k.A.x = KAR(k.ax, k.bx, e) + nx / l * w; k.A.z = KAR(k.az, k.bz, e) + nz / l * w; k.B.x = KAR(k.bx, k.ax, e) - nx / l * w; k.B.z = KAR(k.bz, k.az, e) - nz / l * w; k.A.y = k.B.y = abs(sin(PI * q * 2)) * .8; [k.A, k.B].forEach(s => { const u = OYUNCU, m = hyp(u.x - s.x, u.z - s.z); if (m < 1.3 && m > .01) u.geri(agla(s, u), 4); });
      if (q >= 1) { k.A.ez(.9); k.B.ez(.9); k.A.y = k.B.y = 0; ses('tak', { guc: .5 }); if (++G.takasNo < G.takasS) takas(); else { st('bekle'); s0.dolu(true); s0.sakal([1, .55, .25, .2][min(3, G.tur)]); s0.titre(1); G.atesT = G.tur ? .7 : 2.4; d.dokunulmaz = false; G.sp.forEach((s, i) => { if (i < G.n) { s.acik = true; s.v.dokunulmaz = i === G.dogru; } }); if (G.tur === 1) { const y = G.sp[(G.dogru + 1) % G.n]; y.kulak(true); } d.ders('hokus_ders', { ok: () => G.st !== 'bekle', el: { x: s0.x + 1.15, z: s0.z + .5 }, sn: 5, tur: 'vur' }); if (!G.tur) G.ipucu = isr({ tur: 'halka', x: s0.x, z: s0.z, r: 1.7, anlam: 'git' }); } }
      d.x = s0.x; d.z = s0.z;
    } else if (G.st === 'bekle') {
      d.x = s0.x; d.z = s0.z; if ((G.gulT -= dt) < 0) { G.gulT = 1.7; s0.ez(-.5); ses('gulme', { guc: .5, hiz: 1.35 }); ef('kivilcim', s0.x, 2.2, s0.z, { n: 4, boy: .5, renk: '#e6c8ff' }); }
      if (!G.ipucu && (G.t > 7 - d.yardimDuzey * 1.5)) G.ipucu = isr({ tur: 'halka', x: s0.x, z: s0.z, r: 1.7, anlam: 'git' });
      if (!G.kart && (G.atesT -= dt) < 0) { G.atesNo = (G.atesNo || 0) + 1; if (G.tur && G.atesNo % 3 === 0 && !(G.yil && !G.yil.bitti)) { yildizAt(d); G.atesT = 1.8; } else { kartlar(d); G.atesT = 1.35 * ZORLUK.bekle(); } }
      if (d.yardimDuzey >= 3 && G.t > 12) bul(d, { yon: 0 });
    } else if (G.st === 'zayif') {
      if (G.firT) { G.firT += dt; const k = min(1, G.firT / .85); G.h.grup.position.y = G.Y + sin(PI * k) * 2.6; if (k >= 1) { G.firT = 0; G.h.oynat('sersem'); G.h.grup.position.y = G.Y; ses('duste', { guc: .8 }); ef('toz', d.x, .1, d.z, { n: 8, boy: .4 }); } }
      if (d.durum !== 'zayif') { G.tur++; G.h.dur(); dalis(d); }
    }
    if (G.kart) { const k = G.kart; k.t += dt; if (k.t >= k.sn) { [-.42, 0, .42].forEach(q => SAVAS.mermi({ x: k.s.x + sin(k.a + q) * .8, z: k.s.z + cos(k.a + q) * .8, y: .9, yon: k.a + q, hiz: 13, omur: .5, r: .34, kaynak: d, guc: 1, itme: .8, gorunus: 'kart', sessiz: true })); k.s.ez(.9); k.s.kalkH = 0; ses('firlat', { guc: .8 }); G.kart = null; if (G.tur > 1 && !k.iki && G.st === 'bekle') { kartlar(d); if (G.kart) G.kart.iki = 1; } } }
    if (G.st !== 'bekle' && G.ipucu) G.ipucu = bit(G.ipucu, true);
  }
  /* şapkaların kendi hareketi: düşüş, uçup gitme, devrilme */
  function sapkaAdim(dt) {
    G.sp.forEach((s, i) => {
      if (!s.grup.visible) return; if (G.st === 'dal' && !s.kon) { s.vy -= 30 * dt; s.y += s.vy * dt; if (s.y <= 0) { s.y = 0; s.kon = true; s.ez(1.5); ses('tak', { guc: .7 }); ef('toz', s.x, .1, s.z, { n: 6, boy: .35 }); } }
      if (s.ucus) { s.ucus += dt; s.y += dt * 13 * (1 - s.ucus * .4); s.x += sin(s.ua) * dt * 3; s.z += cos(s.ua) * dt * 3; s.grup.rotation.z += dt * 9; if (s.ucus > .9) { s.ucus = 0; s.grup.visible = false; } } else s.grup.rotation.z = 0;
      if (s.devril > 0) { s.devril -= dt; s.yat(1); if (s.devril <= 0) { s.grup.visible = false; s.yat(0); s.kulak(false); s.kalk = 0; ef('puf', s.x, .6, s.z, { renk: '#d9b8ff', boy: .9 }); SAVAS.cikar(s.v); } }
      if (s.kalkH !== undefined) s.kalk += (s.kalkH - s.kalk) * min(1, dt * 9); s.v.x = s.x; s.v.z = s.z; s.grup.position.set(s.x, G.Y + s.y, s.z); s.grup.rotation.y = kis((OYUNCU.x - s.x) * .06, -.3, .3); s.guncelle(dt); if (window.EFEKT && EFEKT.golge && s.y < 6 && !s.ucus) EFEKT.golge('hsp' + i, s.x, s.z, 1.05 * s.grup.scale.x);
    });
    const h = G.sh; if (G.el) { const e = G.el; e.t += dt; const k = e.t < .12 ? e.t / .12 : max(0, 1 - (e.t - .25) / .35), l = .3 + k * 1.9; h.el.position.set(e.s.x - G.X, .95, e.s.z - G.Z); h.el.rotation.y = e.a; h.yay.scale.z = l; h.yum1.position.z = l; if (e.t > .6) { G.el = null; h.el.visible = false; } }
    if (G.pasta) { const p = G.pasta, u = OYUNCU; p.t += dt; const k = min(1, p.t / .28); h.pasta.position.set(KAR(p.s.x, u.x, k) - G.X, .9 + sin(PI * k) * .8 + k * .2, KAR(p.s.z, u.z, k) - G.Z); h.pasta.rotation.x = k * 1.4; if (k >= 1 && !p.v) { p.v = 1; h.pasta.visible = false; ses('su', { guc: .8 }); ef('patla', u.x, 1.2, u.z, { boy: .8, renk: '#fffaf0', n: 14 }); u.anim('vurul', { gec: .03 }); u.geri(agla(p.s, u), 5); if (u.k) { krema(1); } } if (p.t > 2) { G.pasta = null; krema(0); } }
  }
  function krema(b) { if (!G.krema) { G.krema = SEKIL.ag([{ tur: 'boya', g: SEKIL.hamur([{ top: [0, .70, .16], r: [.17, .10, .06], renk: '#fffaf2' }, { top: [.1, .76, .15], r: .06, renk: '#fffaf2' }, { top: [-.09, .62, .17], r: .06, renk: '#fffaf2' }], { k: .06, n: 12 }), renk: '#fff' }, { g: SEKIL.top(.045, { seg: 8 }), konum: [.0, .72, .24], renk: '#ff3f58' }], { kalin: 2 }); } const k = OYUNCU.k, y = k && k.yuva && k.yuva.bas; if (!y) return; if (b) y.add(G.krema); else G.krema.removeFromParent(); }

  /* ================= PERDE 2: SAHTE FEZA ================= */
  function sahteGiydir() {
    const k = G.sf; if (!k) return; const T = {}; if (window.ESYA && ESYA.takili) ['silah', 'zirh', 'pelerin', 'tilsim'].forEach(y => { const e = ESYA.takili(y); T[y] = e ? e.kod || e : null; }); T.silah = T.silah || OYUNCU.silahKod; const key = JSON.stringify(T); if (G.sfT === key) return; G.sfT = key; try { if (window.GIYSI && GIYSI.giydir) GIYSI.giydir(k, T); if (k.takili && !k.takili('el') && window.SILAH && SILAH.olustur && T.silah) k.tak('el', SILAH.olustur(T.silah)); if (k.takili && !k.takili('el') && window.DONANIM) k.tak('el', DONANIM.yap('kilic')); } catch (e) { KAYIP.hata('hokus.sahte', e); } k.tak('bas', G.sfSapka); }
  function sahteSapka() { const S = SEKIL, y = .90; return S.ag([ // model ölçüsü: yüz açık, siper geriye yatık
    { tur: 'kumas', g: S.tombul([[0, 0], [.25, 0], [.36, -.02], [.37, .015], [.25, .045], [.225, .16], [.17, .32], [.10, .44], [0, .47]], 22), konum: [0, y, -.05], donme: [-.28, 0, 0], renk: ['#4a2196', '#6a35c8', '#8f5cf0'] }, { g: S.halka(.232, .03, { seg: 22 }), konum: [0, y + .075, -.07], donme: [PI / 2 - .28, 0, 0], renk: '#ffc83d', tur: 'metal' }, { g: S.boru([[0, y + .42, -.17], [.05, y + .56, -.19], [.17, y + .56, -.15], [.21, y + .47, -.12]], .095, .03, { kes: 9 }), renk: ['#8f5cf0', '#6a35c8'], tur: 'kumas' }, { g: S.top(.055, { seg: 10 }), konum: [.215, y + .43, -.115], renk: '#ffe25a', tur: 'metal' },
    ...HOKUS.yama(S, .11, '#ff8a3c', .5, y + .2, .19, -.45, .2, .5),
    /* koca mor bıyık */ { tur: 'tuy', g: S.boru([[.005, .635, .185], [.09, .605, .205], [.18, .625, .175], [.215, .69, .13]], .05, .01, { kes: 8, seg: 9, r: t => .052 * (1 - t * .8) + .006 }), cift: true, renk: ['#c9a4ff', '#f0e0ff'] }], { kalin: 2.6 }); }
  function p2Basla(d) { G.tur = 0; d.r = .55; d.boy = 1.9; G.sp.forEach(s => { s.v.dokunulmaz = true; SAVAS.cikar(s.v); s.grup.visible = false; s.acik = false; }); sahteGiydir(); G.sfx = d.x; G.sfz = d.z; G.svx = G.svz = 0; aynaya(d); G.yagT = 1.8; }
  function aynaya(d) { goster(G.sf ? 'sahte' : 'hokus'); ef('puf', d.x, 1, d.z, { renk: '#d9b8ff', boy: 1.3 }); ses('sihir', { guc: 1 }); st('ayna'); G.taklit = []; G.sonVur = null; kapakKoy(d); G.yagT = G.tur ? .25 : 1.6; G.yagIlk = G.tur > 0; }
  function kapakKoy(d) { // kapak sahtenin tarafında, ondan uzak; Feza'nın ayak izi aynadaki yerinde
    const fx = OYUNCU.x - G.X, fz = OYUNCU.z - G.Z, s = fx >= 0 ? -1 : 1; let z = [-2.2, 2.0, -.4, 2.4][G.tur % 4]; if (abs(z - fz) < 1.8) z = fz > 0 ? -2.4 : 2.4; G.kx = s * (innerWidth < innerHeight ? 2.3 : 3.2); G.kz = z; G.kz0 = z; const h = G.sh; h.kp.visible = true; h.iz.visible = true; h.kapakH = 0; G.izI = bit(G.izI); G.yolI = bit(G.yolI); G.izI = isr({ tur: 'halka', x: G.X - G.kx, z: G.Z + z, r: 1.15, anlam: 'git' }); if (G.tur < 2) G.yolI = isr({ tur: 'yol', x: OYUNCU.x, z: OYUNCU.z, yon: 0, boy: 2, en: .8, anlam: 'git' }); ses('ding', { guc: .7 }); }
  function izSil() { G.izI = bit(G.izI, true); G.yolI = bit(G.yolI, true); G.sh.iz.visible = false; }
  function yagmur(d) { const n = G.d.yardimDuzey ? 3 : 4, sn = 1.2 * uyar(); G.yag = []; ses('uyari', { guc: .8 }); for (let i = 0; i < n; i++) { let x, z, dn = 0; if (!i) { x = OYUNCU.x - G.X; z = OYUNCU.z - G.Z; } else if (i === 1 && G.yagIlk) { x = -G.kx; z = G.kz; G.yagIlk = false; } /* ilk yağmur ayak izini de tutar: önce bekle, sonra bas */ else do { const a = d.rnd() * 2 * PI, r = 1.5 + d.rnd() * 4.2; x = sin(a) * r; z = cos(a) * r; } while (dn++ < 12 && (G.yag.some(y => hyp(y.lx - x, y.lz - z) < 2.7) || hyp(x + G.kx, z - G.kz) < 2.2)); const s = G.sp[i]; s.dolu(false); s.kulak(false); s.yat(0); s.titre(0); s.kalk = 0; s.ucus = 0; s.devril = 0; s.x = G.X + x; s.z = G.Z + z; s.y = 12; s.kon = true; s.grup.visible = true; s.grup.scale.setScalar(1.05); G.yag.push({ lx: x, lz: z, s, t: -i * .12, sn, i: isr({ tur: 'daire', x: s.x, z: s.z, r: 1.3, anlam: 'kac', sure: sn + i * .12, dolar: true }) }); } }
  function yagSil() { if (G.yag) G.yag.forEach(y => { bit(y.i, true); if (!y.v) y.s.grup.visible = false; }); G.yag = null; }
  function p2(d, dt) {
    G.t += dt; const u = OYUNCU, h = G.sh, sf = G.sf; G.spot = d;
    if (G.st === 'ayna') {
      const hx = 2 * G.X - u.x, hz = u.z, dx = hx - G.sfx, dz = hz - G.sfz, l = hyp(dx, dz), hiz = min(5.4, l * 7), px = G.sfx, pz = G.sfz; if (l > .01) { G.sfx += dx / l * min(l, hiz * dt); G.sfz += dz / l * min(l, hiz * dt); } G.svx = (G.sfx - px) / dt; G.svz = (G.sfz - pz) / dt; d.x = G.sfx; d.z = G.sfz; G.sfYon = -u.yon;
      /* yarım nefes sonra aynı vuruşu yapar */ const vr = u.vurus; if (vr && vr !== G.sonVur) { G.sonVur = vr; if (G.taklit.length < 1) { ses('gulme', { guc: .25, hiz: 1.6 }); G.taklit.push({ t: 0, i: isr({ tur: 'yay', x: d.x, z: d.z, yon: G.sfYon, r: 2.2, aci: 2.4, anlam: 'kac', sure: .75, dolar: true }) }); } }
      G.taklit.forEach(q => { q.t += dt; if (q.i) { q.i.x = d.x; q.i.z = d.z; q.i.yon = G.sfYon; } if (q.t > .62 && !q.a) { q.a = 1; if (sf) sf.oynat('vur1', { cabuk: 1.4, gec: .04 }); } if (q.t >= .75) { d.vurKutu({ bicim: { tur: 'yay', x: d.x, z: d.z, yon: G.sfYon, r: 2.2, aci: 2.4 }, itme: 1, guc: G.tur > 0 ? agirG(d) : 1 }); SAVAS.hilal({ x: d.x, y: d.y, z: d.z, yon: G.sfYon, r: 2.2, aci: 2.4, renk: '#c08aff' }); ses('savur', { guc: .6, hiz: .85 }); q.bit = 1; } }); if (G.taklit[0] && G.taklit[0].bit) G.taklit.shift();
      /* kapak: üçüncü turda kayar; yardımda sahtenin ayağına gelir */
      if (d.yardimDuzey >= 2 || G.t > 18) { G.kx += kis(G.sfx - G.X - G.kx, -1, 1) * dt * 1.5; G.kz += kis(G.sfz - G.Z - G.kz, -1, 1) * dt * 1.5; } else if (G.tur >= 2) G.kz = G.kz0 + sin(G.t * .7) * 1.3;
      if (G.izI) { G.izI.x = G.X - G.kx; G.izI.z = G.Z + G.kz; } if (G.yolI) { const ix = G.X - G.kx, iz = G.Z + G.kz, m = hyp(ix - u.x, iz - u.z), a = Math.atan2(ix - u.x, iz - u.z); G.yolI.x = u.x + sin(a) * .7; G.yolI.z = u.z + cos(a) * .7; G.yolI.yon = a; G.yolI.boy = max(.4, m - 1.7); if (m < 2) G.yolI = bit(G.yolI); }
      if (hyp(G.sfx - G.X - G.kx, G.sfz - G.Z - G.kz) < .72 && G.t > .5) return dustu(d);
      if (!G.yag && (G.yagT -= dt) < 0) { yagmur(d); G.yagT = 1.5 * ZORLUK.bekle(); }
    } else if (G.st === 'dustu') { const k = min(1, G.t / .3); G.h.grup.position.y = G.Y + sin(PI * k) * 1.1 - k * 1.02; if (d.durum !== 'zayif') { st('cik'); G.h.oynat('firla'); G.h.guncelle(0); ses('boing', { guc: .9 }); G.cx = d.x; G.cz = d.z; } }
    else if (G.st === 'cik') { const k = min(1, G.t / .8); G.h.grup.position.y = G.Y - 1.02 * (1 - k) + sin(PI * k) * 2.2; const hx = kis(G.cx, G.X - 4, G.X + 4), hz = kis(G.cz + (G.cz > G.Z ? -1.8 : 1.8), G.Z - 4, G.Z + 4); d.x = KAR(G.cx, hx, k); d.z = KAR(G.cz, hz, k); if (k > .5) h.kapakH = 0; if (k >= 1) { an('kiz', 1, () => { G.h.oynat('sinir', { cabuk: 1.7 }); G.h.grup.position.y = G.Y; }); if (G.t > 1.9) { G.tur++; G.sfx = d.x; G.sfz = d.z; aynaya(d); } } }
    if (G.yag) { let bitti = true; G.yag.forEach(y => { y.t += dt; const s = y.s; if (!y.v) { bitti = false; const k = kis((y.t - y.sn + .38) / .38, 0, 1); s.y = 12 * (1 - k * k); if (y.t >= y.sn) { y.v = 1; s.y = 0; s.ez(1.8); d.vurKutu({ bicim: { tur: 'daire', x: s.x, z: s.z, r: 1.3 }, itme: 1.2, guc: agirG(d) }); ses('vurAgir', { guc: .5 }); KAMERA.it(3, .1); ef('toz', s.x, .1, s.z, { n: 7, boy: .4 }); s.devril = .7; } } }); if (bitti) G.yag = null; }
    h.kp.position.set(G.kx, 0, G.kz); h.iz.position.x = -G.kx; h.iz.position.z = G.kz; h.iz.rotation.y = 0;
  }
  function dustu(d) { G.taklit.forEach(q => bit(q.i, true)); G.taklit = []; yagSil(); izSil(); G.sh.kapakH = 1; d.x = G.X + G.kx; d.z = G.Z + G.kz; goster('hokus'); G.h.oynat('sikis'); G.pencere = 0; st('dustu'); d.zayif(ZORLUK.k > 1.5 ? 5 : 5.6, { kat: 2 }); d.r = .85; ses('patla', { guc: .8 }); ses('boing', { guc: .7 }); ef('puf', d.x, .8, d.z, { renk: '#d9b8ff', boy: 1.2 }); ef('yaprak', d.x, 1.2, d.z, { renk: '#ffd84a', n: 7 }); KAMERA.it(5, .16); soyle('hokus_kapak'); F.seyirci(1); }

  function p2Kapat() { G.taklit && G.taklit.forEach(q => bit(q.i, true)); G.taklit = []; yagSil(); izSil(); G.sh.kapakH = 0; }
  function p1Kapat() { kartSil(); G.ipucu = bit(G.ipucu, true); G.sp.forEach(s => { SAVAS.cikar(s.v); if (s.grup.visible && !s.ucus && !(s.devril > 0)) s.devril = .1; }); G.el = null; G.sh.el.visible = false; G.sh.pasta.visible = false; }
  Object.assign(F, { zayifVur, p1Kapat, p2Kapat, kutuGeo, tavsanGeo, kume, aktif });

  /* ================= TANIM ================= */
  DEV.tanim('hokus', {
    ad: 'Büyücü Hokus', can: 1450, r: .95, boy: 2, hiz: 3, muzik: 'dev_kale', serbest: true, sozler: { gelis: 'hokus_gel', evre2: 'hokus_2', evre3: 'hokus_3', yenildi: 'hokus_dost' },
    async kur(d) {
      const g = G = d.G = { d, an: {}, sp: [], gor: 'hokus', st: '', t: 0, X: 0, Y: 0, Z: 0, taklit: [] }; d.grup.add(new THREE.Object3D()); d.parla = k => { if (!G) return; const a = aktif(); if (a) a.renk('#ffffff', k); else if (g.sf && g.sf.parla) g.sf.parla(k); };
      g.sh = sahneYap(); await MV.nefes(); g.h = HOKUS.kur(); g.sh.S.add(g.sh.tv.g); await MV.nefes(); for (let i = 0; i < 5; i++) { const s = HOKUS.sapka(); s.v = sapkaVarlik(s, i); s.grup.visible = false; g.sp.push(s); } await MV.nefes(); g.dv = HOKUS.devSapka(); g.dv.grup.visible = false; g.dv.grup.scale.setScalar(.84); await MV.nefes();
      g.sfSapka = sahteSapka(); try { if (window.FEZA) { await FEZA.yukle(); g.sf = FEZA.kur(); if (g.sf.giysiRenk) g.sf.giysiRenk({ kumas: '#7a48d8', sus: '#ffc83d', atki: '#1fa3a8' }); g.sf.grup.visible = false; } } catch (e) { KAYIP.hata('hokus.sahteFeza', e); }
      if (F.kur3) await F.kur3(g); DEVORTAK.seyrek([g.h.grup, g.dv.grup, ...g.sp.map(s => s.grup)]);
    },
    sahne(d) { G = d.G; G.dus0 = OYUNCU.dusme; const a = d.alan; G.X = a.x; G.Z = a.z; G.Y = yerY(a.x, a.z); G.sh.S.position.set(a.x, G.Y, a.z); d.sahneGrup.add(G.sh.S, G.h.grup, G.dv.grup); if (G.sf) d.sahneGrup.add(G.sf.grup); G.sp.forEach(s => d.sahneGrup.add(s.grup)); if (F.sahne3) F.sahne3(d); goster('hokus'); d.x = a.x; d.z = a.z - 5.6; G.h.grup.rotation.y = 0; G.sh.perdeH = 0; G.sh.perdeK = 0; st('gelis'); },
    gelis: { sure: 5.2, f(d, p, dt) {
      const h = G.h; an('kam', p > 0, () => KAMERA.cerceve({ x: G.X, z: G.Z - 1.6, boy: 7.4, sure: .9 })); G.sh.perdeH = p > .04 ? 1 : 0; an('ses', p > .05, () => { ses('dev_gelis', { guc: .6 }); F.seyirci(.8); });
      const y = yum(.08, .30, p); d.x = G.X; d.z = G.Z - 6 + y * 3.4; h.hiz = p > .08 && p < .29 ? 3 : 0; an('rev', p > .31, () => { h.oynat('reverans', { cabuk: 1.25 }); ses('ding', { guc: .7 }); });
      an('buyu', p > .56, () => h.oynat('buyu', { cabuk: 1.5 })); an('cic', p > .67, () => { h.cicek(true); h.oynat('saskin'); ef('puf', d.x - .6, 1.2, d.z + .5, { renk: '#ffb0d8', boy: .7 }); ses('hop', { guc: 1 }); F.seyirci(1); }); an('sin', p > .82, () => { h.oynat('sinir', { cabuk: 1.5 }); h.asa(true); ses('homur', { guc: .7 }); }); an('goz', p > .74, () => { h.kirp(); });
      an('son', p >= .98, () => { KAMERA.cerceve(null); }); } },
    evreler: [
      { bit: .666, saldirilar: [], gez() { }, basla(d) { G.sh.perdeH = 1; KAMERA.cerceve(null); p1Basla(d); }, guncelle: p1, gecis: { sure: 2.4, f(d, p, dt) {
        const h = G.h; an('k', 1, () => { p1Kapat(); G.st = 'gecis'; goster('hokus'); h.grup.position.y = G.Y; h.oynat('saskin'); }); an('b', p > .25, () => { h.oynat('buyu', { cabuk: .95 }); soyle('hokus_2'); ses('sihir', { guc: 1 }); }); if (p > .3) h.grup.rotation.y += dt * 16 * yum(.3, .8, p); if (p > .5 && Math.floor(p * 24) !== Math.floor((p - dt / 2.4) * 24)) ef('kivilcim', d.x, 1.1, d.z, { n: 5, boy: .9, renk: '#d9a8ff' }); } } },
      { bit: .333, saldirilar: [], gez() { }, basla(d) { G.sh.perdeH = 1; KAMERA.cerceve(null); if (d.x === G.X && abs(d.z - G.Z + 2.6) > 2) d.z = G.Z - 2; p2Basla(d); }, guncelle: p2, gecis: { sure: 3.6, f(d, p, dt) { if (F.gecis3) F.gecis3(d, p, dt); } } },
      { bit: 0, sayili: true, saldirilar: [], gez() { }, basla(d) { G.sh.perdeH = 1; KAMERA.cerceve(null); F.p3Basla(d); }, guncelle(d, dt) { F.p3(d, dt); } }],
    pay(d) { return d.evre === 3 ? .333 * (1 - kis((G.dolu || 0) / 10, 0, 1)) : max(0, d.can / d.canMax); },
    vuruldu(d, o) {
      if (d.evre === 1) { if (d.durum === 'zayif') { zayifVur(d, o, 4, 8); if (!G.firT) G.h.kk.yuz.sersem(1); return; } if (G.st !== 'bekle') return false; if (o.yoldas) return false; if (o.buyu) { const s = G.sp[G.dogru]; s.titre(1); s.sakal(.9); return false; } /* yetenek doğru şapkayı ele verir ama açmaz: çocuk kendisi seçer */ o.guc = d.canMax * .004; o.agir = true; bul(d, o); return; }
      if (d.evre === 2) { if (d.durum === 'zayif') { zayifVur(d, o, 4, 7); return; } if (G.st !== 'ayna') return false; o.guc = min(o.guc * .1, d.canMax * .004); if (G.sf) G.sf.oynat('vurul', { gec: .03 }); return; }
      return F.vur3 ? F.vur3(d, o) : undefined;
    },
    /* kendi hatası: 1 şapkasından düşer · 2 kapağa kendi basar · 3 armağanları kendi yutar */
    kendi(d) { if (!G) return false; if (d.evre === 1) { if (G.st !== 'bekle') return false; bul(d, { yon: 0 }); return true; } if (d.evre === 2) { if (G.st !== 'ayna') return false; dustu(d); return true; } return !!(F.kendi3 && F.kendi3(d)); },
    canlan(d, dt) {
      if (!G || !G.sh) return; DEVORTAK.adim(d); { const n = OYUNCU.dusme - G.dus0; if (n >= 2 && d.yardimDuzey < min(3, n)) d.yardimDuzey = min(3, n); } const h = G.h, e = kis(d.ezik, -.6, 1) * .16; h.guncelle(dt); if (G.gor === 'hokus') { h.grup.position.x = d.x; h.grup.position.z = d.z; if (!h.grup.userData.y && (G.st === 'gelis')) h.grup.position.y = G.Y; const s = G.st === 'dal' ? h.grup.scale.y : 1; h.grup.scale.set(s * (1 + e), s * (1 - e), s * (1 + e)); }
      if (/^(ayna|dal|cik|zayif|dustu)$/.test(G.st)) { const a = agla(h.grup.position, OYUNCU), f = SAVAS.sar(a - h.grup.rotation.y); h.grup.rotation.y += f * min(1, dt * 6); }
      if (G.gor === 'sahte' && G.sf) { const k = G.sf; k.grup.position.set(d.x, G.Y, d.z); k.grup.rotation.y = G.sfYon || 0; k.grup.scale.set(1 + e, 1 - e, 1 + e); k.guncelle(dt, G.svx || 0, G.svz || 0); }
      sapkaAdim(dt); if (F.canlan3) F.canlan3(d, dt, e); sahneAdim(dt);
    },
    yardim() { },
    oto(d) {
      const u = OYUNCU, r = d.r; if (d.durum === 'zayif') return { x: d.x, z: d.z, yakin: r + .75, vur: uz(d, u) < r + 1.7 };
      if (d.evre === 1) { if (G.st === 'bekle' && G.t > .9) { if (G.otoT !== G.tur) { G.otoT = G.tur; G.otoY = MV.oto === 'cocuk' || KAYIP.bayrak.oto === 'cocuk' ? d.rnd() < .4 : false; } let h = d; if (G.otoY) { h = G.sp.find((s, i) => i < G.n && s.acik && i !== G.dogru) || d; if (h === d || G.otoS && G.otoS !== h) { G.otoY = false; } G.otoS = h; } return { x: h.x, z: h.z, yakin: 1.7, vur: uz(h, u) < 2.6 }; } return { x: G.X, z: G.Z + 1.8, yakin: .6, vur: false }; }
      if (d.evre === 2) return G.st === 'ayna' ? { x: G.X - G.kx, z: G.Z + G.kz, yakin: .12, vur: false } : { x: d.x, z: d.z, yakin: 2.6, vur: false };
      return F.oto3(d);
    },
    bitiris: { sure: 5.6, f(d, p, dt) { F.bitiris(d, p, dt); } }, dostluk: { sure: 5.2, f(d, p, dt) { F.dostluk(d, p, dt); } },
    bosalt(d) { if (!G) return; p1Kapat(); p2Kapat(); if (F.bosalt3) F.bosalt3(d); krema(0); KAMERA.cerceve(null); G.h.bosalt(); G.sp.forEach((s, i) => { SAVAS.cikar(s.v); s.bosalt(); if (window.EFEKT && EFEKT.golge) EFEKT.golge('hsp' + i, null); }); G.dv.bosalt(); if (G.sf) { G.sf.grup.removeFromParent(); if (G.sf.sil) G.sf.sil(); } G.sh.S.traverse(m => { if (m.geometry && m.geometry.dispose) m.geometry.dispose(); }); G.sh.tv.bosalt(); G.sh.S.removeFromParent(); G = null; },
    bilgi() { return G ? { hal: G.st, tur: G.tur, dolu: +(G.dolu || 0).toFixed(2) } : {}; }
  });
})();
