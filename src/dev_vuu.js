/* Gök balinası Vuu: beden, yüz, hareket (window.VUU). Savaşı dev_vuu_2.js'te. Sahibi: k_vuu.
   VUU.olustur({olcek:.8, kristal:6, seyrek:true}) → h. Yüzü +z'ye (kameraya) bakar. grup'un y'si = yer; Vuu onun üstünde yüzer. Döndürmek için h.grup.rotation.y.
   h.guncelle(dt,t) · h.poz(ad, sure?, {yon:-1|1}?) sure verilirse bitince 'gez'e döner · h.hedef(ad, {x,y,z}|null) DÜNYA noktası, yayla gider; null bırakır. ad: bas (oraya döner), kuyruk, kanatL, kanatR (ucu oraya uzanır), govde (bütün beden oraya yüzer)
   h.goz(k 0 kapalı..1 açık | null poza bırak) · h.bak(x,y,z) dünya noktasına bakar, h.bak() bırakır · h.sis(k) · h.isikla(k) · h.nokta(ad, hedefV?) → dünya V3: bas agiz gozL gozR delik (bulut püsküren yer) sirt kanatL kanatR (uçlar) kuyruk tapinak cik (sol kanat kökü, tırmanma) kristal0..5
   SIRT: h.yuk(y|null) sırtın yerden yüksekliği (null: poz seçer; gez 3.9, alcal .25) · h.sirt(x,z) → bu dünya noktasında sırtın y'si ya da null (sırtta değil) · h.sirtNokta(lx,lz,V?) sırt içi yer (lx -3..3, lz -2.4..2.8) → dünya
   KRİSTAL: h.kristal(i,k) 1 bütün..0 kırık · h.kristalVur(i) sarsılır · h.kristalKir(i) ışıltıyla dağılır · h.kristalKur(n 3..6) yeniden dizer · h.kristaller() → kalan sayısı
   h.puskur(sn) delikten bulut · h.parca {kk, p (kemikler), puf} · h.pozAdi, h.pozT · h.bosalt()
   POZLAR: gez (süzülerek yüzer) uyku uyanis(3 sn) dinle(şaşkın) alcal(iner, kanatlarını rampa gibi serer) sersem(zayıf an, alçakta) hatirla egil sevin esne(gerinme, esneme 3.2 sn)
     saldiri1_haz / saldiri1: iki dev kanat çırpar, rüzgâr (inişi .22 sn) · saldiri2_haz / saldiri2: kuyruk çırpar (iniş .25 sn) · saldiri3_haz / saldiri3: bulut püskürtür (.12-1.3 sn) · suzul: yan yatıp süzülür ({yon})  */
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
  const V = (x, y, z) => new THREE.Vector3(x, y, z), PI = Math.PI, sin = Math.sin, cos = Math.cos, kis = MV.kis, yum = MV.yum, YUZEY = 7, NN = n => MV.pc ? n : Math.round(n * 1.02);
  const SY = 1.95, NKU = 4, KRY = [[-2.25, 1.75], [2.25, 1.75], [0, .1], [-2.45, -.75], [2.45, -.75], [0, 2.75]];
  const KU = [[0, .05, -4.3], [0, .15, -5.7], [0, .22, -7.0], [0, .28, -8.2]], KN = [[3.5, -.55, 1.7], [6.3, -.35, .9], [8.7, -.15, -.5]];
  /* ---------- sırttaki gökyüzü: R yıldız, G bulutsu, B takımyıldız çizgisi ---------- */
  let gokT = null;
  function gok() {
    if (gokT) return gokT; const N = 1024, k = document.createElement('canvas'); k.width = k.height = N; const c = k.getContext('2d'), R = MV.rasgele(41), X = x => (x / 22 + .5) * N, Z = z => ((z + 1) / 22 + .5) * N;
    c.fillStyle = '#000'; c.fillRect(0, 0, N, N); c.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 150; i++) { const t = R() * 2 - 1, x = N * (.5 + t * .46), y = N * (.5 + .16 * sin(t * 4.2)) + (R() + R() - 1) * 170, r = 26 + R() * 74, g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(0,60,0,.55)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); }
    const yil = (x, y, r, u) => { const g = c.createRadialGradient(x, y, 0, x, y, r * 2.6); g.addColorStop(0, 'rgba(150,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(x - r * 3, y - r * 3, r * 6, r * 6); c.fillStyle = '#f00'; c.beginPath(); for (let i = 0; i < u * 2; i++) { const a = i * PI / u - PI / 2, q = i % 2 ? r * .42 : r * 1.25; c.lineTo(x + cos(a) * q, y + sin(a) * q); } c.fill(); };
    for (let i = 0; i < 420; i++) { c.fillStyle = `rgba(${120 + R() * 135 | 0},0,0,1)`; c.beginPath(); c.arc(R() * N, R() * N, .8 + R() * R() * 2.6, 0, 7); c.fill(); }
    /* sırt birimiyle: kuş, taç, büyük kepçe, kalp, uçurtma, yelkenli */
    const T = [{ n: [[-3.2, .2], [-2.3, .9], [-1.5, .4], [-.7, 1], [.2, .3], [-1.5, 1.7]], c: [[0, 1], [1, 2], [2, 3], [3, 4], [2, 5]] }, { n: [[1.1, -1.6], [1.1, -2.6], [1.8, -2.1], [2.4, -2.9], [3, -2.1], [3.6, -2.6], [3.6, -1.6]], c: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 0]] },
      { n: [[1, 1], [1.9, .8], [2.7, 1.2], [3.4, 1.0], [3.7, 1.9], [2.9, 2.2]], c: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 2]] }, { n: [[-2.6, -1.3], [-1.9, -2.1], [-1.2, -1.6], [-2.4, -3.1], [-3.5, -2.2], [-3.3, -1.5]], c: [[0, 2], [2, 1], [1, 3], [3, 4], [4, 5], [5, 0]].slice(1) },
      { n: [[-.6, 4.6], [0, 3.9], [.6, 4.6], [0, 5.5]], c: [[0, 1], [1, 2], [2, 3], [3, 0]] }, { n: [[5, 1.6], [6.2, 1.2], [7.4, .7], [8.6, 0], [9.6, -.8]], c: [[0, 1], [1, 2], [2, 3], [3, 4]] }, { n: [[-5, 1.6], [-6.2, 1.2], [-7.4, .7], [-8.6, 0], [-9.6, -.8]], c: [[0, 1], [1, 2], [2, 3], [3, 4]] },
      { n: [[0, -4.6], [.5, -5.8], [-.3, -6.9], [.2, -8.1], [1.8, -9.4], [-1.8, -9.4]], c: [[0, 1], [1, 2], [2, 3], [3, 4], [3, 5]] }];
    T.forEach(t => { c.strokeStyle = '#00f'; c.lineWidth = 3.4; c.lineCap = 'round'; t.c.forEach(([a, b]) => { c.beginPath(); c.moveTo(X(t.n[a][0]), Z(t.n[a][1])); c.lineTo(X(t.n[b][0]), Z(t.n[b][1])); c.stroke(); }); t.n.forEach((n, i) => yil(X(n[0]), Z(n[1]), i % 3 ? 7 : 10, i % 3 ? 4 : 5)); });
    gokT = new THREE.CanvasTexture(k); gokT.anisotropy = 4; return gokT;
  }
  const BAS = 'uniform highp float uZ;';
  const DESEN = `
    if(id<.5&&vU.y>6.5&&vU.y<7.5){ vec3 ao=c, q3=normalize(vNo); float ax=abs(p.x), kan=smoothstep(3.9,5.2,ax), fl=smoothstep(-8.3,-9.4,p.z);
      float yk=mix(p.y*.62+q3.y*.42+.30-smoothstep(5.5,8.2,p.z)*.62,q3.y+.05,max(kan,fl))+(l1-.5)*.34;
      vec3 kar=mix(R(255,206,176),R(255,158,190),smoothstep(-1.9,.1,yk*1.6+l1*.3)), ust=mix(R(104,120,232),R(50,58,166),smoothstep(.15,1.15,yk)); ust=mix(ust,R(38,42,136),smoothstep(1.2,1.8,p.y)*(1.-kan)*.8);
      float uc=max(smoothstep(5.2,9.9,ax),fl*smoothstep(.6,3.6,ax)); ust=mix(ust,mix(R(150,92,220),R(255,150,206),smoothstep(.45,1.,uc)),smoothstep(.12,1.,uc)*.92);
      vec4 gk=texture2D(uGok,vec2(p.x/22.+.5,.5-(p.z+1.)/22.)); float dik=smoothstep(.12,.5,q3.y)*(1.-smoothstep(5.6,6.6,p.z));
      ust=mix(ust,mix(R(150,84,226),R(72,168,240),smoothstep(.35,.65,l1)),clamp(gk.g*1.9,0.,1.)*dik*.78);
      c=mix(kar,R(196,132,232),smoothstep(-.20,-.02,yk)); c=mix(c,ust,smoothstep(-.02,.17,yk)); c*=ao;
      float kat=abs(fract(p.x*1.25+.5)-.5); c=mix(c,c*vec3(.86,.66,.80),(1.-ks(.075,kat))*(1.-smoothstep(-.34,-.2,yk))*(1.-kan)*(1.-fl)*step(ax,2.7));
      float pir=.72+.28*sin(uZ*2.1+hs(floor(p.xz*1.7))*6.28), dal=smoothstep(.75,1.,sin(p.z*.55+ax*.35-uZ*1.5)*.5+.5);
      vec3 yr=mix(R(226,240,255),R(255,224,130),uIsik), cr=mix(R(142,196,255),R(255,206,90),uIsik); float yo=smoothstep(.12,.17,yk);
      float cz=gk.b*dik*yo*(.62+.38*dal+uIsik*.4); c=mix(c,cr,clamp(cz,0.,1.)); float yi=clamp(gk.r*1.35,0.,1.)*dik*yo*pir; c=mix(c,yr,yi); duz=max(duz,max(yi,cz)*.9); isl=.0;
      c=mix(c,min(c*1.45,1.),uIsik*.7); c+=vec3(.62,.24,.05)*uIsik*(dal*dal*.8+.45*smoothstep(.5,.0,abs(yk-.08))); c=min(c,1.); }
    if(id<11.5||id>12.5){ if(uSis>.01){ float sg=gr(p.xz*.55+vec2(uZ*.12,-uZ*.09))*.6+gr(p.xy*1.1+p.z*.5-uZ*.13)*.4; c=mix(c,mix(R(150,96,214),R(206,160,246),sg),uSis*(.26+.46*smoothstep(.35,.7,sg))); vec2 h=p.xz*2.6+p.y; float pr=hs(floor(h)); c=mix(c,vec3(1.,.93,1.),step(.90,pr)*(1.-ks(.13,length(fract(h)-.5)))*uSis*(.5+.5*sin(uZ*3.+pr*90.))); } }`;

  /* yassı yüzgeç: orta çizgi boyunca süpürülür; arka kenarı yumuşak dalgalı. agir(t) → [[kemik, pay]…] */
  function yuzgec(L, en, kal, k, n, agir, dalga) {
    const c = new THREE.CatmullRomCurve3(L.map(q => V(q[0] * k, q[1], q[2]))), kes = MV.pc ? 22 : 16, g = SEKIL.supur(n, kes, t => c.getPoint(t), en, kal, { x: V(0, 0, 1) }), a = g.attributes.position, m = a.count, ad = [], SI = new Uint8Array(m * 4), SW = new Float32Array(m * 4), tt = i => i < (n + 1) * (kes + 1) ? Math.floor(i / (kes + 1)) / n : i === m - 2 ? 0 : 1, o = V();
    for (let i = 0; i < m; i++) { const t = tt(i); c.getPoint(t, o); if (dalga && a.getZ(i) < o.z) a.setZ(i, o.z + (a.getZ(i) - o.z) * (1 + dalga * sin(t * 6 * 2 * PI) * yum(.12, .3, t) * yum(1, .85, t))); agir(t).forEach(([b, w], j) => { let q = ad.indexOf(b); if (q < 0) q = ad.push(b) - 1; SI[i * 4 + j] = q; SW[i * 4 + j] = w; }); }
    g.setAttribute('skinIndex', new THREE.BufferAttribute(SI, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(SW, 4)); g.userData.kemik = ad; return g;
  }
  function parcalar() {
    const P = [], g = [], sk = (geo, ek) => Object.assign({ g: geo, uy: YUZEY, tur: 'boya' }, ek);
    /* gövde + baş + kuyruk sapı tek yumuşak deri; üstü yürünecek kadar düz */
    const duzle = (e, x, y, z) => { const a = y - SY; const h = Math.max(.7 - Math.abs(e - a), 0) / .7; const ust = Math.max(e, a) + h * h * .7 * .25, w = yum(4.6, 3.6, z) * yum(-5.2, -4.2, z); return e + (ust - e) * w; };
    const L = [{ top: [1.45, 0, -.1], r: [2.95, 2.75, 5.0], cift: true, tekKemik: true, kemik: 'govde' }, { top: [0, 0, 4.6], r: [4.15, 2.35, 3.0], kemik: 'bas' }, { top: [0, -.85, 5.75], r: [3.95, 1.6, 3.5], kemik: 'bas' }, { top: [2.55, .85, 5.6], r: [1.2, 1.0, 1.05], kemik: 'bas', cift: true, tekKemik: true }];
    const kr = [2.15, 1.55, 1.08, .74, .60]; for (let i = 0; i < NKU; i++) L.push({ kap: [KU[i], KU[i + 1] || [0, .3, -9.0]], r0: kr[i], r1: kr[i + 1], kemik: 'ku' + i });
    const govde = SEKIL.hamur(L, { k: .95, n: MV.pc ? 60 : 62, f: duzle, golge: .5 });
    /* bulut bahçesi: arkayı ve yanları saran yumuşak kenar */
    const B = [], ren = ['#ffffff', '#ffe6f2', '#e9e4ff', '#fff3e2'], top = (x, y, z, r, i) => B.push({ top: [x, y, z], r: [r, r * .82, r], renk: ren[i % 4] }); let i = 0;
    for (let a = -.12; a <= PI + .13; a += .21) { const q = 3.75, z = -.55 - sin(a) * 3.35; top(cos(a) * q, SY + .02 + .16 * sin(i * 2.3), z, .50 + .20 * Math.abs(sin(i * 1.7)) + .14 * sin(a), i++); }
    top(-3.75, SY - .1, .9, .42, 1); top(3.75, SY - .1, .9, .42, 2); top(-3.65, SY - .15, 1.75, .34, 0); top(3.65, SY - .15, 1.75, .34, 3); top(0, SY - .15, -2.85, 1.25, 0); top(-1.1, SY - .1, -3.1, .8, 1); top(1.1, SY - .1, -3.1, .8, 2);
    g.push(sk(govde), { g: SEKIL.hamur(B, { k: .34, n: NN(46), golge: .9 }), tur: 'boya', cizgi: .7 });
    /* küçük tapınak */
    const TY = SY + .80, TZ = -2.95, tas = ['#cdbdf0', '#fff6ea'], alt = ['#c9862a', '#ffd257', '#fff0a8'];
    g.push({ g: SEKIL.tombul([[1.12, 0], [1.16, .10], [1.0, .16]], 18, { keskin: true }), konum: [0, TY - .10, TZ], renk: tas, tur: 'tas' }, { g: SEKIL.tombul([[.94, 0], [.96, .10], [.0, .12]], 18, { keskin: true }), konum: [0, TY + .05, TZ], renk: '#fff3e0', tur: 'boya', cizgi: .5 });
    for (let j = 0; j < 6; j++) { const a = j * PI / 3 + PI / 6; g.push({ g: SEKIL.tombul([[.13, 0], [.085, .10], [.08, .85], [.13, .98], [0, 1.0]], 8, { keskin: true }), konum: [cos(a) * .74, TY + .15, TZ + sin(a) * .74], renk: ['#e6d8ff', '#ffffff'], tur: 'boya', cizgi: .7 }); }
    g.push({ g: SEKIL.halka(.78, .12, { seg: 22, kes: 7 }), konum: [0, TY + 1.18, TZ], donme: [PI / 2, 0, 0], renk: '#fff3e0', tur: 'boya' }, { g: SEKIL.tombul([[.92, 0], [.90, .18], [.66, .56], [.26, .84], [.10, 1.0], [0, 1.02]], 18), konum: [0, TY + 1.22, TZ], renk: alt, tur: 'metal' }, { g: SEKIL.top(.17, { seg: 10 }), konum: [0, TY + 2.32, TZ], renk: '#fff2a0', tur: 'isik' }, { g: SEKIL.top(.27, { seg: 10, y: 1.2 }), konum: [0, TY + .55, TZ], renk: ['#ffb84a', '#fff6c0'], tur: 'isik', cizgi: 0 });
    for (let j = 0; j < 2; j++) g.push({ g: SEKIL.kutu(.9 - j * .1, .16, .42, .05), konum: [0, TY - .16 - j * .2, TZ + 1.1 + j * .28], renk: '#efe2ff', tur: 'tas', cizgi: .7 });
    /* çiçek açmış ağaçlar, fenerler, çiçekler */
    [[-2.75, -2.35, 1], [2.75, -2.35, .92]].forEach(([x, z, o], j) => { const s = j ? -1 : 1; g.push({ g: SEKIL.boru([[x, SY + .1, z], [x + .12 * s, SY + .75 * o, z], [x - .08 * s, SY + 1.35 * o, z + .05]], .17 * o, .09, { seg: 6, kes: 7 }), renk: ['#6a4468', '#94628a'], tur: 'kabuk', cizgi: .8 }, { g: SEKIL.hamur([[0, 1.72, 0, .62, '#ff9ec8'], [-.52, 1.45, .12, .46, '#ffb8d8'], [.52, 1.5, .05, .48, '#ff8abc'], [.08, 1.5, .45, .44, '#ffd0e4'], [0, 2.08, -.08, .40, '#ffd9ea']].map(q => ({ top: [x + q[0] * o, SY + q[1] * o, z + q[2] * o], r: q[3] * o, renk: q[4] })), { k: .16, n: NN(17) }), tur: 'boya', cizgi: .8 }); });
    [[-3.35, .75], [3.35, .75]].forEach(([x, z]) => g.push({ g: SEKIL.boru([[x, SY, z], [x, SY + .95, z]], .06, .05, { seg: 3, kes: 6 }), renk: '#d9a03c', tur: 'metal', cizgi: .6 }, { g: SEKIL.top(.20, { seg: 10, y: 1.15 }), konum: [x, SY + 1.12, z], renk: ['#ffb84a', '#fff4b8'], tur: 'isik', cizgi: .8 }, { g: SEKIL.koni(.12, .22, {}), konum: [x, SY + 1.28, z], renk: '#d9a03c', tur: 'metal', cizgi: .6 }));
    const R = MV.rasgele(9), cic = ['#ffd84a', '#ff8fc0', '#8fd8ff', '#ffffff']; for (let j = 0; j < 14; j++) { const a = (j + .5) / 14 * PI, x = cos(a) * 3.2, z = -.7 - sin(a) * 2.6 * (.8 + .2 * R()); if (Math.abs(x) < 1.35) continue; g.push({ g: SEKIL.top(.15, { seg: 7, y: .7 }), konum: [cos(a) * 3.62, SY + .62, -.5 - sin(a) * 3.1], renk: cic[j % 4], tur: 'duz', cizgi: .6 }); }
    P.push({ ad: 'govde', mil: [0, 0, 0], g });
    P.push({ ad: 'bas', ust: 'govde', mil: [0, -.2, 3.3], g: [{ g: SEKIL.halka(.36, .13, { seg: 16, kes: 7 }), konum: [0, 2.30, 4.55], donme: [PI / 2 + .02, 0, 0], renk: '#6f7ce0', tur: 'boya', cizgi: .7 }, { g: SEKIL.top(.34, { seg: 12, y: .3 }), konum: [0, 2.27, 4.55], renk: '#1a1450', tur: 'duz', cizgi: 0 }] });
    [1, -1].forEach(k => P.push({ ad: k > 0 ? 'kasL' : 'kasR', ust: 'bas', mil: [2.4 * k, 2.02, 5.35], g: [{ g: SEKIL.boru([[1.72 * k, 2.42, 5.36], [2.3 * k, 2.42, 5.28], [2.95 * k, 2.12, 5.34], [3.42 * k, 1.70, 5.56]], .15, .15, { seg: 10, kes: 7, r: t => .07 + .11 * Math.sin(PI * Math.min(1, .12 + t * .8)) }), renk: '#c3cbff', tur: 'duz', cizgi: .6 }] }));
    for (let j = 0; j < NKU; j++) P.push({ ad: 'ku' + j, ust: j ? 'ku' + (j - 1) : 'govde', mil: KU[j] });
    /* kuyruk yüzgeci: iki yapraklı */
    const yap = k => yuzgec([[.05, .3, -8.6], [1.3, .34, -9.35], [2.7, .38, -10.05], [3.9, .42, -10.95]], t => 1.0 * Math.pow(1 - Math.pow(t, 2.6), .62) * (.72 + .5 * sin(PI * Math.min(1, t * 1.25))) + .05, t => .30 * (1 - t * .7), k, 20, () => [['yap' + (k > 0 ? 'L' : 'R'), 1]]);
    P.push({ ad: 'yapL', ust: 'ku3', mil: [.2, .3, -9.0], g: [sk(yap(1))] }, { ad: 'yapR', ust: 'ku3', mil: [-.2, .3, -9.0], g: [sk(yap(-1))] });
    /* dev kanat yüzgeçler: ön kenar kalın, arka kenar dalga dalga */
    const kg = k => { const s = k > 0 ? 'L' : 'R'; return yuzgec([[2.7, -.6, .75], [4.8, -.48, .45], [7.0, -.32, -.30], [9.1, -.14, -1.65], [10.6, .02, -3.5]], t => (1.62 + .62 * sin(PI * Math.min(1, t * 1.15))) * Math.pow(1 - Math.pow(t, 3), .6) + .07, t => .50 * (1 - t * .78), k, 40, t => { const a = yum(.30, .54, t), b = yum(.60, .84, t); return [['kanat' + s, 1 - a], ['kanat2' + s, a * (1 - b)], ['kanat3' + s, a * b]]; }, .085); };
    ['L', 'R'].forEach((s, j) => { const k = j ? -1 : 1; KN.forEach((m, n) => P.push({ ad: (n ? 'kanat' + (n + 1) : 'kanat') + s, ust: n ? (n > 1 ? 'kanat2' : 'kanat') + s : 'govde', mil: [m[0] * k, m[1], m[2]], g: n ? undefined : [sk(kg(k))] })); });
    /* sis kristalleri: her biri kendi kemiğinde */
    KRY.forEach(([x, z], j) => { const e = [[0, 0, .34, 1.45, 0, 0], [.34, .10, .22, .95, -.42, .1], [-.32, .14, .24, 1.05, .40, .1], [.05, .36, .19, .75, 0, .5], [-.06, -.3, .19, .8, 0, -.4]]; P.push({ ad: 'kristal' + j, ust: 'govde', mil: [x, SY, z], g: e.map((q, n) => ({ g: SEKIL.kristal(q[2], q[3], { kenar: 6 }), konum: [x + q[0], SY - .08, z + q[1]], donme: [q[5], j * 1.1 + n, q[4]], renk: n % 2 ? ['#8a4fd8', '#d9a6ff'] : ['#7a3fd0', '#b56cff', '#f0d0ff'], tur: 'kristal', cizgi: .9 })) }); });
    P.forEach(p => { if (!p.g) delete p.g; }); return P;
  }

  /* ---------- bulut, sis ve ışıltı: hepsi tek çizim ---------- */
  const NP = 110;
  function puflar() {
    const q = new THREE.InstancedBufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); q.setIndex([0, 1, 2, 0, 2, 3]); const A = new THREE.InstancedBufferAttribute(new Float32Array(NP * 4), 4), B = new THREE.InstancedBufferAttribute(new Float32Array(NP * 4), 4), C = new THREE.InstancedBufferAttribute(new Float32Array(NP * 2), 2); [A, B, C].forEach(a => a.setUsage(THREE.DynamicDrawUsage)); q.setAttribute('iA', A); q.setAttribute('iB', B); q.setAttribute('iC', C); q.instanceCount = 0;
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: 'attribute vec4 iA,iB; attribute vec2 iC; varying vec4 vB; varying vec3 vQ; void main(){ vB=iB; vQ=vec3(position.xy,iC.x); float s=sin(iC.y),k=cos(iC.y); vec4 o=modelViewMatrix*vec4(iA.xyz,1.); float b=length(modelViewMatrix[0].xyz); vec2 r=iC.x>1.5?mat2(k,s,-s,k)*position.xy:position.xy; if(iC.x>.2&&iC.x<.5) o=modelViewMatrix*vec4(iA.xyz+vec3(position.x,0.,-position.y)*iA.w,1.); else { o.xy+=r*iA.w*b; o.z+=iA.w*b*.5; } gl_Position=projectionMatrix*o; }',
      fragmentShader: `varying vec4 vB; varying vec3 vQ; void main(){ vec2 q=vQ.xy; float l=length(q),a; vec3 c=vB.rgb;
        if(vQ.z<.5) a=pow(max(1.-l,0.),1.4); else if(vQ.z<1.5){ float w=fwidth(l); a=1.-smoothstep(.62-w,1.,l); float g=dot(q,vec2(-.45,.8)); c=mix(c*vec3(.74,.70,.94),c,smoothstep(-.85,.15,g)); c=mix(c,vec3(1.),smoothstep(.1,.7,g)); a*=.94; }
        else { float s=pow(abs(q.x),.55)+pow(abs(q.y),.55); a=1.-smoothstep(.72,.86,s); a=max(a,(1.-smoothstep(0.,.75,l))*.35); c=mix(c,vec3(1.),1.-smoothstep(.1,.55,s)); }
        gl_FragColor=vec4(c,a*vB.a); if(gl_FragColor.a<.004) discard;
        #include <colorspace_fragment>
        }` });
    const ag = new THREE.Mesh(q, m); ag.frustumCulled = false; ag.renderOrder = 6; let n = 0;
    return { ag, bas() { n = 0; }, koy(x, y, z, b, r, a, tur, don) { if (n >= NP || a <= .004 || b <= .004) return; A.setXYZW(n, x, y, z, b); B.setXYZW(n, r.r, r.g, r.b, a); C.setXY(n, tur, don || 0); n++; }, bit() { q.instanceCount = n; ag.visible = n > 0; A.needsUpdate = B.needsUpdate = C.needsUpdate = true; } };
  }
  const RK = a => a.map(h => new THREE.Color(h)), BULUT = RK(['#ffffff', '#ffe9f4', '#eee9ff', '#fff3e0']), SIS = RK(['#a56be0', '#c08af0', '#8f5fd6']), ISIL = RK(['#f3d9ff', '#ffffff', '#d9b0ff']), ALTIN = RK(['#ffd257', '#fff0a0', '#ffb84a']), MORLAR = RK(['#b56cff', '#d9a6ff', '#8a4fd8']);

  class Yay { constructor(x, f, s) { this.p = this.h = x; this.v = 0; this.f = f; this.s = s; } adim(dt) { const w = this.f * 2 * PI, n = Math.max(1, Math.ceil(dt * w / .5)), d = dt / n; for (let i = 0; i < n; i++) { this.v = (this.v + (this.h - this.p) * w * w * d) * Math.exp(-2 * this.s * w * d); this.p += this.v * d; } } }
  /* kanallar: [başlangıç, sıklık, sönüm] · g*: beden (p + burun aşağı, w dönme, r yatma) · b*: baş · ku*: kuyruk kıvrımı (P yukarı) · l: kanat kaldırma · u: ucun ek kıvrımı · s: geriye süpürme · ez: ezilme · yuk: sırt yüksekliği */
  const KAN = { gx: [0, .75, .8], gz: [0, .75, .8], yuk: [3.9, .7, .72], gp: [0, .9, .6], gw: [0, .8, .7], gr: [0, .85, .6], bp: [0, 1.3, .6], bw: [0, 1.2, .65], br: [0, 1.2, .6], kuP: [0, 1.5, .5], kuW: [0, 1.4, .5], yap: [0, 2.2, .42], lL: [.1, 1.7, .55], lR: [.1, 1.7, .55], uL: [0, 1.5, .36], uR: [0, 1.5, .36], sL: [0, 1.4, .6], sR: [0, 1.4, .6], ez: [0, 2, .32] }, KA = Object.keys(KAN);
  const kanat = (S, l, u, s) => { S.lL = S.lR = l; S.uL = S.uR = u; S.sL = S.sR = s || 0; }, yuz = (F, kirp, kap, kas, agiz, gul, sas, mut) => { F.kirp = kirp; F.kap = kap; F.kas = kas; F.agiz = agiz; F.gul = gul; F.sas = sas; F.mut = mut; };
  function gez(S, F, t) { const a = t * 1.25; S.gp = -.05 + .035 * sin(a - .6); S.gr = .035 * sin(t * .55); S.bp = -.07 + .05 * sin(a - 1.1); S.br = .03 * sin(t * .7); S.kuP = .10 + .34 * sin(a - 1.5); S.kuW = .16 * sin(t * .6); S.yap = .30 * sin(a - 2.5); kanat(S, .10 + .30 * sin(a), .30 * sin(a - .9), .05); S.yukEk = .16 * sin(a - 1.8); yuz(F, 0, 0, .28, 0, .95, 0, 0); }
  const POZ = {
    gez,
    uyku(S, F, t) { const n = sin(t * .85); S.yuk = 2.75; S.yukEk = .13 * n; S.gp = .05; S.gr = .03 * sin(t * .4); S.bp = .17 + .03 * n; S.br = .10; S.kuP = -.35 + .06 * n; S.kuW = .35; S.yap = -.2; kanat(S, -.24 + .05 * n, -.32, .25); S.ez = .018 * n; yuz(F, 1, 0, .2, .05 + .10 * Math.max(0, n), .5, 0, 0); },
    uyanis(S, F, t, T, h) { const k = yum(0, 1.2, T), e = yum(1.2, 1.9, T) * yum(3, 2.5, T); S.yuk = 2.75 + 1.15 * k; S.gp = .05 - .20 * k * (1 - e * .5); S.bp = .17 - .45 * k; S.kuP = -.35 + .9 * k; kanat(S, -.24 + .5 * k + .45 * e, -.32 + .75 * k, .25 - .4 * e); S.ez = -.05 * e; const kp = T < .5 ? 1 : T < .8 ? .5 : T < 1.05 ? 1 : T < 1.6 ? .35 : T < 1.75 ? 1 : 0; yuz(F, kp, 0, .5, .15 + .35 * e, .8, 0, 0); if (T > 3.2) h.poz('gez'); },
    dinle(S, F, t) { S.gp = -.10; S.bp = -.17 + .02 * sin(t * 2); S.br = .20; S.bw = .10 * sin(t * .8); S.kuP = .45; S.yap = .35 * sin(t * 2.4); kanat(S, .30 + .06 * sin(t * 2.2), .40, .10); yuz(F, 0, 0, .8, .34, .3, .75, 0); },
    alcal(S, F, t) { const n = sin(t * 1.1); S.yuk = .25; S.yukEk = .05 * n; S.gp = .0; S.gr = 0; S.bp = -.03 + .02 * n; S.kuP = .22 + .10 * n; S.yap = .15 * n; kanat(S, .05 + .02 * n, .02, .02); yuz(F, 0, 0, .4, 0, 1, 0, 0); },
    sersem(S, F, t) { S.yuk = .55; S.yukEk = .10 * sin(t * 1.7); S.gr = .07 * sin(t * 1.5); S.gp = .03 * sin(t * 1.1); S.bw = .22 * sin(t * 1.5 - .6); S.br = .17 * cos(t * 1.5); S.bp = -.12; S.kuP = -.15 + .15 * sin(t * 1.4); S.kuW = .4 * sin(t * 1.2); kanat(S, -.02 + .06 * sin(t * 1.6), -.12, .15); yuz(F, 0, .36, .85, .30, .55, 0, 0); F.don = 1; },
    hatirla(S, F, t, T) { const k = yum(0, 1.4, T), n = sin(t * 1.1); S.yuk = 4.3; S.yukEk = .12 * n; S.gp = -.27 * k; S.bp = -.20 * k; S.kuP = .75 * k; S.yap = .3 * n; kanat(S, .55 * k + .08 * n, .45, -.12); S.ez = -.03 * k; yuz(F, T < 1.1 ? 1 : 0, 0, .7, .30 * k, 1, 0, T > 2.6 ? 1 : 0); },
    egil(S, F, t, T) { const k = yum(0, 1.1, T), n = sin(t * 1.0); S.yuk = 2.5; S.gp = .16 * k; S.bp = .26 * k + .015 * n; S.kuP = .75 * k; S.yap = .2; kanat(S, -.18 * k, -.40, -.42 * k); yuz(F, T > .7 ? 1 : 0, 0, .55, 0, 1, 0, T > 1.4 ? 1 : 0); },
    sevin(S, F, t, T) { const a = t * 3.4; S.yuk = 4.1; S.yukEk = .40 * Math.abs(sin(a * .5)); S.gr = .17 * sin(a * .5); S.gp = -.14 + .08 * sin(a); S.bp = -.16 + .07 * sin(a - .6); S.br = .12 * sin(a * .5 + .6); S.kuP = .35 + .50 * sin(a - 1); S.yap = .5 * sin(a - 2); kanat(S, .38 + .38 * sin(a), .45 * sin(a - .9), 0); yuz(F, 0, 0, .5, .75, 1, 0, T % 2.6 > 1.0 ? 1 : 0); },
    esne(S, F, t, T, h) { const k = yum(0, .9, T) * yum(3.1, 2.4, T); S.gp = -.16 * k; S.bp = -.24 * k; S.br = .10 * k; S.kuP = .10 + .95 * k; S.yap = .5 * k; kanat(S, .10 + .42 * k, .5 * k, -.32 * k); S.ez = -.06 * k; yuz(F, k > .35 ? 1 : 0, .3 * k, .5, .95 * k, .3, .5 * k, 0); if (T > 3.2) h.poz('gez'); },
    saldiri1_haz(S, F, t) { const tt = .03 * sin(t * 13); S.yuk = 4.5; S.gp = -.15; S.bp = -.16; S.kuP = -.35; kanat(S, .92 + tt, .50, -.10); S.ez = -.05; yuz(F, 0, 0, .55, .28, .7, .45, 0); },
    saldiri1(S, F, t, T, h) { const k = T < .34 ? 1 : 0; S.yuk = k ? 3.6 : 4.0; S.gp = k ? .12 : -.05; S.bp = k ? .02 : -.10; S.kuP = k ? .75 : .2; kanat(S, k ? -.62 : .10, k ? -.45 : .1, k ? -.22 : 0); S.ez = k ? .05 : 0; yuz(F, T < .22 ? 1 : 0, 0, .4, .55, .9, 0, 0); if (T > 1.2) h.poz('gez'); },
    saldiri2_haz(S, F, t) { S.yuk = 4.2; S.gp = .13; S.bp = -.28; S.kuP = 1.75 + .05 * sin(t * 12); S.yap = .6; kanat(S, .20, .22, .28); yuz(F, 0, 0, .55, .25, .8, .4, 0); },
    saldiri2(S, F, t, T, h) { const k = T < .38 ? 1 : 0; S.yuk = 4.0; S.gp = k ? -.13 : 0; S.bp = -.12; S.kuP = k ? -1.35 : .15; S.kuW = .5 * h.yon * k; S.yap = k ? -.7 : 0; kanat(S, k ? .35 : .1, .2, 0); S.ez = k ? .04 : 0; yuz(F, T < .25 ? 1 : 0, 0, .4, .5, .9, 0, 0); if (T > 1.25) h.poz('gez'); },
    saldiri3_haz(S, F, t) { S.yuk = 4.1; S.gp = .04; S.bp = .10; S.kuP = -.25; kanat(S, -.10, -.15, .10); S.ez = -.085 + .012 * sin(t * 14); yuz(F, 0, .10, .75, .10, .1, .6, 0); },
    saldiri3(S, F, t, T, h) { const k = T < 1.2 ? 1 : 0; if (T > .1 && k) h.puskurT = Math.max(h.puskurT, .06); S.yuk = 3.8; S.gp = k ? -.05 : 0; S.bp = k ? .13 : -.08; S.kuP = k ? .55 : .1; kanat(S, k ? .42 : .1, .35 * k, 0); S.ez = k ? .05 + .014 * sin(t * 22) : 0; yuz(F, k, 0, .5, .15, 1, 0, k); if (T > 1.9) h.poz('gez'); },
    suzul(S, F, t) { const y = h_yon(S); gez(S, F, t); S.gr = -.42 * y; S.gw = .26 * y; S.gp = .02; S.bw = .22 * y; S.br = .16 * y; S.kuW = -.45 * y; S.lL = .12 - .20 * y; S.lR = .12 + .20 * y; S.uL = .22 - .1 * y; S.uR = .22 + .1 * y; S.sL = S.sR = .22; yuz(F, 0, 0, .3, .30, 1, 0, 0); }
  };
  const h_yon = S => S.yon;
  const v1 = V(), v2 = V(), qk = new THREE.Quaternion(), m4 = new THREE.Matrix4();

  window.VUU = { SY, KRISTAL: KRY, pozlar: Object.keys(POZ), olustur(o = {}) {
    const OL = o.olcek || .8, u = { uGok: { value: gok() }, uIsik: { value: 0 }, uSis: { value: 0 } }, uz = { value: 0 };
    const top0 = SEKIL.top; SEKIL.top = (r, a) => top0(r, a && a.seg === 12 && a.z ? Object.assign({}, a, { seg: 22 }) : a); // iPad'de de dev gözün kenarı yuvarlak kalsın
    let kk; try { kk = KUKLA.kur({ ad: 'vuu', parcalar, u, bas: BAS, kontur: 5, isl: .3, nefes: 0, desen: DESEN,
      yuz: { ust: 'bas', goz: [[2.55, 1.22, 6.36], 1.02], acik: .26, egim: .66, iris: '#ffae3d', irisBoy: .86, ten: '#6d78dc', kas: false, cukur: .66, gulus: .85, ag: [0, .02, 8.35], agEn: 1.95, agEgim: .55, yanak: [[3.0, .02, 7.2], .92], yanakRenk: '#ff86b4' } }); } finally { SEKIL.top = top0; }
    { const m = kk.ag.material, es = m.onBeforeCompile; m.onBeforeCompile = s => { es(s); s.uniforms.uZ = uz; }; }
    const p = kk.p, grup = new THREE.Group(), ic = kk.grup, pf = puflar(), Y = {}, S = { yukEk: 0, yon: 1 }, F = { ser: 0 }, H = {}, kr = KRY.map(() => ({ k: 1, h: 1, s: 0 })), PR = []; ic.scale.setScalar(OL); grup.add(ic); ic.add(pf.ag); grup.name = 'vuu';
    KA.forEach(a => { Y[a] = new Yay(KAN[a][0], KAN[a][1], KAN[a][2]); S[a] = KAN[a][0]; }); for (let i = 0; i < 70; i++) PR.push({ o: 0, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, b: 1, bm: 1, s: 1, r: null, tur: 1, g: 0 }); let pi = 0, bir = 0, gozK = null, bakN = null, yukH = null, sisH = 0, isH = 0, t0 = 0;
    const at = (x, y, z, vx, vy, vz, b, s, r, tur, g) => { const q = PR[pi = (pi + 1) % PR.length]; q.o = q.s = s; q.x = x; q.y = y; q.z = z; q.vx = vx; q.vy = vy; q.vz = vz; q.b = b; q.r = r; q.tur = tur; q.g = g; q.d = Math.random() * 6; }, rn = a => (Math.random() * 2 - 1) * a;
    const YER = { bas: ['bas', 0, 1.2, 6.4], agiz: ['bas', 0, -.3, 8.2], gozL: ['bas', 2.75, 1.3, 6.9], gozR: ['bas', -2.75, 1.3, 6.9], delik: ['bas', 0, 2.4, 4.55], sirt: ['govde', 0, SY, .5], kanatL: ['kanat3L', 10.4, .1, -3.2], kanatR: ['kanat3R', -10.4, .1, -3.2], kuyruk: ['ku3', 0, .4, -9.6], tapinak: ['govde', 0, SY + 1.2, -2.0], cik: ['kanatL', 4.6, -.1, 1.2] }; KRY.forEach((k, i) => { YER['kristal' + i] = ['govde', k[0], SY + .6, k[1]]; });
    const mil = {}; { const b = {}; kk.ag.skeleton.bones.forEach((k, i) => { v1.setFromMatrixPosition(kk.ag.skeleton.boneInverses[i]); b[k.name] = V(-v1.x, -v1.y, -v1.z); }); Object.assign(mil, b); }
    /* yerel (sahne ölçüsünde, bükülmemiş) noktayı kemiğiyle taşı; ic uzayında verir */
    function icYer(ad, out) { const y = YER[ad] || YER.sirt; let k = p[y[0]]; out.set(y[1], y[2], y[3]).sub(mil[y[0]]); while (k && k !== ic) { k.updateMatrix(); out.applyMatrix4(k.matrix); k = k.parent; } return out; }
    const h = { grup, pozAdi: 'gez', pozT: 0, yon: 1, puskurT: 0, parca: { kk, p, puf: pf.ag },
      poz(ad, sure, e) { if (!POZ[ad]) ad = ({ saldiri: 'saldiri1', dalis: 'alcal', dur: 'gez' })[ad] || 'gez'; h.pozAdi = ad; h.pozT = 0; bir = sure || 0; if (e && e.yon) h.yon = e.yon < 0 ? -1 : 1; if (ad === 'saldiri1') h.ruzgar = .22; return h; },
      hedef(ad, n) { if (n) (H[ad] = H[ad] || V()).set(n.x, n.y, n.z); else delete H[ad]; return h; },
      goz(k) { gozK = k == null ? null : kis(k, 0, 1); return h; }, bak(x, y, z) { if (x == null) bakN = null; else (bakN = bakN || V()).set(x, y, z); return h; },
      sis(k) { sisH = kis(k, 0, 1); return h; }, isikla(k) { isH = kis(k == null ? 1 : k, 0, 1); return h; }, yuk(y) { yukH = y == null ? null : y; return h; }, puskur(sn) { h.puskurT = sn || 1; return h; },
      nokta(ad, out) { return ic.localToWorld(icYer(ad, out || V()), ic.updateWorldMatrix(true, false)); },
      sirtNokta(x, z, out) { out = (out || V()).set(x, SY, z); p.govde.updateWorldMatrix(true, false); return out.applyMatrix4(p.govde.matrixWorld); },
      sirt(x, z) { p.govde.updateWorldMatrix(true, false); const M = p.govde.matrixWorld; v1.set(0, SY, 0).applyMatrix4(M); v2.set(0, 1, 0).transformDirection(M); if (v2.y < .3) return null; const y = v1.y - (v2.x * (x - v1.x) + v2.z * (z - v1.z)) / v2.y; v1.set(x, y, z).applyMatrix4(m4.copy(M).invert()); return Math.abs(v1.x) < 3.4 && v1.z > -2.1 && v1.z < 3.35 - .055 * v1.x * v1.x ? y : null; },
      kristal(i, k) { const q = kr[i]; if (q) q.h = kis(k, 0, 1); return h; }, kristalVur(i) { const q = kr[i]; if (q) { q.s = 1; for (let j = 0; j < 4; j++) at(...ky(i), rn(3), 2 + rn(1), rn(3), .22, .5, MORLAR[j % 3], 2, 6); } return h; },
      kristalKir(i) { const q = kr[i]; if (q && q.h > 0) { q.h = 0; q.k = Math.min(q.k, .6); for (let j = 0; j < 16; j++) at(...ky(i), rn(4), 2.5 + rn(2), rn(4), j < 5 ? .55 : .34, .75 + Math.random() * .4, j < 5 ? SIS[j % 3] : j % 3 ? MORLAR[j % 3] : ALTIN[1], j < 5 ? 0 : 2, j < 5 ? -1 : 6); } return h; },
      kristalKur(n) { n = n == null ? 6 : n; kr.forEach((q, i) => { q.h = i < n ? 1 : 0; }); return h; }, kristaller() { return kr.filter(q => q.h > 0).length; },
      bosalt() { kk.bosalt(); pf.ag.geometry.dispose(); pf.ag.material.dispose(); grup.removeFromParent(); },
      guncelle(dt) {
        t0 += dt; const t = t0; h.pozT += dt; if (bir && h.pozT >= bir) { bir = 0; h.poz('gez'); }
        for (let i = 0; i < KA.length; i++) S[KA[i]] = 0; S.yuk = 3.9; S.yukEk = 0; S.yon = h.yon; F.ser = F.don = 0; POZ[h.pozAdi](S, F, t, h.pozT, h); if (yukH != null) S.yuk = yukH;
        const vur = /^saldiri[12]$/.test(h.pozAdi) && h.pozT < .4; Y.lL.f = Y.lR.f = vur ? 2.9 : 1.7; Y.kuP.f = vur ? 2.7 : 1.5;
        /* hedefler */
        const G = p.govde; if (H.govde) { grup.updateWorldMatrix(true, false); v1.copy(H.govde).applyMatrix4(m4.copy(grup.matrixWorld).invert()); S.gx = v1.x; S.gz = v1.z; if (yukH == null) S.yuk = v1.y; }
        if (H.bas || H.kuyruk || H.kanatL || H.kanatR || bakN) { G.updateWorldMatrix(true, false); m4.copy(G.matrixWorld).invert(); }
        if (H.bas) { v1.copy(H.bas).applyMatrix4(m4); v1.z = Math.max(1.5, v1.z - 3.3); S.bw = kis(Math.atan2(v1.x, v1.z), -.42, .42); S.bp = kis(-Math.atan2(v1.y - .6, v1.z), -.36, .24); }
        if (H.kuyruk) { v1.copy(H.kuyruk).applyMatrix4(m4); const z = Math.max(.6, -v1.z - 4.3); S.kuW = kis(Math.atan2(-v1.x, z) * 1.6, -1.6, 1.6); S.kuP = kis(Math.atan2(v1.y, z) * 1.6, -1.5, 1.9); }
        for (let j = 0; j < 2; j++) { const s = j ? 'R' : 'L', n = H['kanat' + s]; if (!n) continue; v1.copy(n).applyMatrix4(m4); const k = j ? -1 : 1, x = Math.max(.8, v1.x * k - 3.5); S['l' + s] = kis(Math.atan2(v1.y + .55, x), -.8, 1.1); S['s' + s] = kis(Math.atan2(1.7 - v1.z, x) - .35, -.7, .8); S['u' + s] = S['l' + s] * .25; }
        for (let i = 0; i < KA.length; i++) { const a = Y[KA[i]]; a.h = S[KA[i]]; a.adim(dt); }
        /* kemikler */
        h._ye = h._ye === undefined ? S.yukEk : h._ye + (S.yukEk - h._ye) * (1 - Math.exp(-9 * dt)); S.yukEk = h._ye; /* süzülme dalgası duruş değişince atlamaz */ const ez = Y.ez.p; G.position.set(Y.gx.p / OL, (Y.yuk.p + S.yukEk) / OL - SY, Y.gz.p / OL); G.rotation.set(Y.gp.p, Y.gw.p, Y.gr.p, 'YXZ'); G.scale.set(1 + ez * .45, 1 - ez * .55, 1 + ez * .2);
        p.bas.rotation.set(Y.bp.p, Y.bw.p, Y.br.p, 'YXZ'); const pp = Y.kuP.p / NKU, pw = Y.kuW.p / NKU; for (let i = 0; i < NKU; i++) p['ku' + i].rotation.set(pp * (.6 + .27 * i) + .02 * sin(t * 1.25 - 1.2 - i * .7), pw * (.6 + .27 * i), 0);
        const ya = Y.yap.p + Y.kuP.v * -.035; p.yapL.rotation.set(kis(ya, -.9, .9), 0, .10 + kis(ya, -.6, .6) * .4); p.yapR.rotation.set(kis(ya, -.9, .9), 0, -.10 - kis(ya, -.6, .6) * .4);
        for (let j = 0; j < 2; j++) { const s = j ? 'R' : 'L', k = j ? -1 : 1, l = Y['l' + s], uu = Y['u' + s].p - kis(l.v * .075, -.5, .5), sw = Y['s' + s].p; p['kanat' + s].rotation.set(-kis(l.v * .04, -.25, .25), k * sw, k * l.p); p['kanat2' + s].rotation.set(0, k * sw * .5, k * uu * .75); p['kanat3' + s].rotation.set(0, k * sw * .35, k * uu * .85); }
        for (let i = 0; i < kr.length; i++) { const q = kr[i], b = p['kristal' + i]; q.k += (q.h - q.k) * Math.min(1, dt * (q.h ? 5 : 16)); q.s = Math.max(0, q.s - dt * 2.4); const s = q.k < .02 ? .0001 : q.k, w = q.s * sin(q.s * 34) * .16; b.scale.set(s * (1 + w), s * (1 + .035 * sin(t * 2 + i * 1.3) - w), s * (1 + w)); b.rotation.set(w, 0, w * 1.4); }
        /* yüz */
        const y = kk.yuz; y.kirp(gozK == null ? F.kirp : 1 - gozK).kapak(Math.max(F.kap, .10 * (1 - F.sas))).kas(F.kas).agiz(F.agiz).gulus(F.gul).saskin(F.sas).mutlu(gozK != null && gozK < .9 ? 0 : F.mut).sersem(F.ser);
        if (bakN) { v1.copy(bakN).applyMatrix4(m4).sub(v2.set(0, 1.1, 6.2)); const d = v1.length() || 1; y.bak(kis(v1.x / d * 1.5, -1, 1), kis((v1.y / d + .55) * 1.4, -1, 1)); } else y.bak(sin(t * .43) * .32, .12 + .18 * sin(t * .31));
        { h._kk = (h._kk || 0) + (kk.u.uKirp.value - (h._kk || 0)) * (1 - Math.exp(-28 * dt)); const ks = kk.u.uKas.value, ss = kk.u.uSas.value; for (let j = 0; j < 2; j++) { const b = p[j ? 'kasR' : 'kasL'], k = j ? -1 : 1; b.position.set(b.userData.ilk.x, b.userData.ilk.y + .10 * ks + .16 * ss, b.userData.ilk.z - .16 * ks - .22 * ss + .12 * h._kk); b.rotation.set(0, 0, -k * .16 * Math.max(0, ks)); } }
        /* ışık, sis, bulut */
        uz.value = t % 1000; u.uSis.value += (sisH - u.uSis.value) * Math.min(1, dt * 1.6); u.uIsik.value += (isH - u.uIsik.value) * Math.min(1, dt * 2); const si = u.uSis.value, is = u.uIsik.value; pf.bas();
        if (h.puskurT > 0) { h.puskurT -= dt; h._b = (h._b || 0) + dt * 34; icYer('delik', v1); while (h._b > 1) { h._b--; const i = Math.random() * 4 | 0; Math.random() < .2 ? at(v1.x + rn(.2), v1.y, v1.z, rn(3), 9 + rn(2), rn(2), .4, 1, ISIL[1], 2, 9) : at(v1.x + rn(.15), v1.y, v1.z, rn(3.6), 9.5 + rn(2.2), rn(3) + .6, .6 + Math.random() * .6, 1.15 + Math.random() * .4, BULUT[i], 1, 9); } }
        if (h.ruzgar > 0 && (h.ruzgar -= dt) <= 0) for (let j = 0; j < 22; j++) { const k = j % 2 ? 1 : -1; at(G.position.x + k * (4 + Math.random() * 5), G.position.y - 1.6 + rn(.8), G.position.z + 1 + rn(2.4), k * (1 + Math.random() * 2), .6 + rn(.6), 7 + rn(2), .55 + Math.random() * .5, .8, BULUT[j % 4], 1, 0); }
        if (is > .02) for (let i = 0; i < 5; i++) pf.koy(G.position.x + (i % 2 ? 1 : -1) * (i > 2 ? 5.5 : i ? 3 : 0), G.position.y - .9, G.position.z + (i > 2 ? -1 : i * 3.4 - 5), 6.5 + .5 * sin(t * 1.6 + i), ALTIN[i % 2], is * .7, .4);
        if (is > .15) { h._i = (h._i || 0) + dt * 20 * is; while (h._i > 1) { h._i--; at(G.position.x + rn(5), G.position.y + rn(1.5) + 1, G.position.z + rn(6), rn(.4), 1.8 + Math.random(), rn(.4), .25 + Math.random() * .25, 1.3, ALTIN[Math.random() * 3 | 0], 2, 0); } }
        h._d = (h._d || 0) + (F.don - (h._d || 0)) * Math.min(1, dt * 5); if (h._d > .02) { icYer('delik', v1); for (let i = 0; i < 6; i++) { const a = t * 1.9 + i * PI / 3; pf.koy(v1.x + cos(a) * 2.7, v1.y + 1.3 + .2 * sin(t * 3 + i), v1.z + .9 + sin(a) * 1.5, .62 * h._d, ALTIN[i % 2], h._d, 2, t * 1.2 + i); } }
        if (si > .02) for (let i = 0; i < 38; i++) { const a = i * 2.4 + t * (.10 + .03 * (i % 3)), pr = i > 21, r = .72 + .34 * ((i * .37) % 1), x = G.position.x + cos(a) * 5.2 * r, z = G.position.z + sin(a) * 7.6 * r - 1.2, yy = G.position.y + .5 + 1.3 * sin(i * 1.9 + t * .5); pr ? pf.koy(x, yy + 1.2, z, .20 + .16 * Math.abs(sin(t * 1.8 + i * 2.1)), ISIL[i % 3], si * Math.abs(sin(t * 1.3 + i)), 2, t * .3 + i) : pf.koy(x, yy, z, 2.1 + .5 * sin(i * 3.1), SIS[i % 3], si * .40, 0); }
        for (let i = 0; i < PR.length; i++) { const q = PR[i]; if (q.o <= 0) continue; q.o -= dt; q.vy -= q.g * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; const k = kis(1 - q.o / q.s, 0, 1); pf.koy(q.x, q.y, q.z, q.b * (q.tur === 2 ? Math.min(1, q.o * 4) : Math.min(1, .45 + k * 2.2) * (1 + k * .35) * (q.tur ? Math.min(1, q.o * 3.4) : 1)), q.r, q.tur ? 1 : 1 - k, q.tur, q.d); } pf.bit();
      } };
    const ky = i => { icYer('kristal' + i, v1); return [v1.x, v1.y, v1.z]; };
    h.kristalKur(o.kristal == null ? 6 : o.kristal); kr.forEach(q => { q.k = q.h; }); if (o.seyrek !== false && window.DEVORTAK) DEVORTAK.seyrek([ic]); h.guncelle(0); return h;
  } };
})();
