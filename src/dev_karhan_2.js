/* Mamut Karhan'ın karşılaşması: "Buz sütununa çarptır". Beden: dev_karhan.js. İskelet: dev.js. Sahibi: s_karhan.
   Tek fikir: sütunun önünde dur, Karhan koşarken kenara kaç; sütuna toslar, başı döner, vur.
   1: tek koşu · 2: yer buz olur, art arda iki koşu (ilki sütunu çatlatır, ikincisi kırar) · 3: kar topu olup yuvarlanır, kenardan en çok üç kez seker; büyük sütuna götürülünce top patlar, içinden minicik Karhan çıkar.
   Feza yoldan çekilmediyse Karhan ona değer değmez şaşırıp durur, sütuna ulaşmaz: duran çocuk ilerleyemez. */
(function () {
  'use strict';
  const PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, hyp = Math.hypot, kis = MV.kis, kar = MV.kar, yum = MV.yum, sar = SAVAS.sar;
  const OL = .60, OLT = .38, OLK = .46, R = 2.2;            // Karhan'ın ölçüsü: her zamanki, kar topunun içinde, toptan çıkınca · topun yarıçapı
  const P = { x: 0, y: 0, z: 0 }, Q = { x: 0, z: 0 }, uT = { value: 0 }; let S = null, D = null, h = null;
  const nok = (x, y, z) => { P.x = x; P.y = y; P.z = z; return P; }, E = (ad, o) => { if (window.EFEKT && EFEKT[ad]) EFEKT[ad](P, o); }, ses = (a, g, hz) => SAVAS.ses(a, { guc: g === undefined ? 1 : g, hiz: hz || 1 }), sars = (a, b) => { if (KAMERA.it) KAMERA.it(a, b || .16); };
  const EV = () => D.evre, uy = () => 1 + .12 * S.yar + .25 * EMEK.k;
  /* emek: uğraşan (yürüyen ya da vuran) çocuk bir evrede uzun kalırsa yardım 0..1 usulca büyür; hiçbir şey yapmayana büyümez */
  const EMEK = { s: 0, b: 9, k: 0, e: 0 };
  function emekAdim(d, dt) {
    if (!/^(gez|uyari|saldiri|acik|zayif)$/.test(d.durum)) return; if (EMEK.e !== d.evre) { EMEK.s = EMEK.e && EMEK.s > 42 ? 14 : 0; EMEK.e = d.evre; }
    const g = window.GIRDI && GIRDI.yurume; EMEK.b = g && g.guc > .25 || OYUNCU.vurus ? 0 : EMEK.b + dt; if (EMEK.b < 2.5) EMEK.s += dt; if (window.ZORLUK && ZORLUK.yardim && !ZORLUK.yardim()) EMEK.s = 0; EMEK.k = kis((EMEK.s - 24) / 18, 0, 1);
  }
  const emekSil = () => { EMEK.s = EMEK.k = EMEK.e = 0; EMEK.b = 9; };

  /* ================= biçimler ================= */
  const BUZ = 'float ck=1.-smoothstep(.0,.075,abs(gr(p.xy*2.1+p.z*1.7+3.)-.5)); c=mix(c,vec3(1.),ck*uCat*.95); c=mix(c,mix(vec3(1.,.66,.14),vec3(1.,.95,.62),smoothstep(.2,2.4,p.y+.35*sin(uT*4.+p.x*3.))),uPar*(.50+.16*sin(uT*5.))); c=mix(c,vec3(1.),uCat*.12); isl=.9;';
  function sutunYap(buyuk) {
    const u = { uCat: { value: 0 }, uPar: { value: 0 }, uT }, M = ['#3f8fdc', '#7fd0f6', '#d8f6ff'], K = SEKIL.kristal, L = [
      { g: K(.62, 2.7), renk: M, tur: 'kristal' }, { g: K(.36, 1.75, { egik: .26 }), renk: M, tur: 'kristal', konum: [.36, 0, .10] }, { g: K(.34, 1.45, { egik: .30 }), renk: M, tur: 'kristal', konum: [-.34, 0, .16], donme: [0, 2.6, 0] }, { g: K(.30, 1.15, { egik: .3 }), renk: M, tur: 'kristal', konum: [.02, 0, .44], donme: [0, -1.4, 0] },
      { g: SEKIL.hamur([{ top: [0, .05, 0], r: [.98, .26, .92] }, { top: [.62, .06, .32], r: [.42, .22, .38] }, { top: [-.60, .05, .30], r: [.46, .22, .40] }], { k: .2, n: 16 }), renk: ['#b9d4f4', '#ffffff'], tur: 'kar' }];
    if (buyuk) L.push({ g: K(.30, 1.9, { egik: .3 }), renk: M, tur: 'kristal', konum: [.10, 0, -.40], donme: [0, 1.4, 0] }, { g: SEKIL.halka(.70, .07), renk: '#ffcf4a', tur: 'metal', konum: [0, .98, 0], donme: [PI / 2, 0, 0] }, { g: SEKIL.halka(.68, .06), renk: '#ffcf4a', tur: 'metal', konum: [0, 1.62, 0], donme: [PI / 2, 0, 0] });
    const g = SEKIL.ag(L, { kalin: 3.2, u, desen: BUZ, gecirgen: true }); g.userData.u = g.userData.ag.material.userData.u || u; g.userData.u.uT = uT; return g;
  }
  function sutunKur(aci, buyuk) {
    const r = buyuk ? 1.1 : .72, a = D.alan, c = (buyuk ? a.r - 2.9 : a.r - 2.4), p = { buyuk, r, aci, x: a.x + sin(aci) * c, z: a.z + cos(aci) * c, c, k: 0, hk: 0, v: 0, cat: 0, par: 0, sal: 0, geri: 0, batik: false, g: sutunYap(buyuk), e: null, ol: buyuk ? 1.5 : 1 };
    p.g.position.set(p.x, SAVAS.yerY(p.x, p.z), p.z); p.g.rotation.y = aci * 1.7; p.g.visible = false; D.sahneGrup.add(p.g); return p;
  }
  function yerDegis(p, aci) { if (p.e) { p.e.kaldir(); p.e = null; } p.aci = aci; p.x = D.alan.x + sin(aci) * p.c; p.z = D.alan.z + cos(aci) * p.c; p.g.position.set(p.x, SAVAS.yerY(p.x, p.z), p.z); }
  const diri = p => p.hk === 1 && p.k > .8;
  function engelle(p, var_) { if (!window.DUNYA || !DUNYA.engel) return; if (var_ && !p.e) p.e = DUNYA.engel({ x: p.x, z: p.z, r: p.r }); else if (!var_ && p.e) { p.e.kaldir(); p.e = null; } }
  let ISI = null;
  function buzYap(r) { // yeri kaplayan parlak buz: ortadan dışa yayılır
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -8, uniforms: { uT, k: { value: 0 }, uR: { value: r } }, vertexShader: 'varying vec2 q; void main(){ q=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: `varying vec2 q; uniform float uT,k,uR; ${MV.GLSL} void main(){ float l=length(q)/uR, e=k*1.12-l-(gr(q*1.3)-.5)*.14; if(e<0.) discard; float n=gr(q*.55+4.), s=gr(vec2(q.x*.35+q.y*.5,q.y*.12-uT*.10)*2.2);
        vec3 c=mix(R(112.,190.,238.),R(168.,226.,250.),n); c=mix(c,R(150.,255.,214.),smoothstep(.55,.85,s)*.40); c=mix(c,R(206.,168.,255.),smoothstep(.40,.12,s)*.30);
        float ca=1.-smoothstep(.0,.028,abs(gr(q*.9+9.)-.5)); c=mix(c,vec3(1.),ca*.45); float sr=smoothstep(.90,.94,fract((q.x+q.y*.6)*.23+n*.2)); c=mix(c,vec3(1.),sr*.28); c=mix(c,vec3(1.),smoothstep(.10,.0,e)*.9);
        gl_FragColor=vec4(c,.86*smoothstep(1.,.94,l));
        #include <colorspace_fragment>
      }` });
    const a = new THREE.Mesh(new THREE.CircleGeometry(r, 56).rotateX(-PI / 2), m); a.renderOrder = 1; a.visible = false; return a;
  }
  /* saçılan parçalar: buz kırıkları ve kar topakları (2 çizim) */
  function parcaYap(g, m, n) { const a = new THREE.InstancedMesh(g, m, n), L = []; a.frustumCulled = false; a.count = 0; for (let i = 0; i < n; i++) L.push({ o: 0 }); return { a, L, i: 0 }; }
  const ob = new THREE.Object3D();
  function sac(T, x, y, z, n, o) { for (let j = 0; j < n; j++) { const q = T.L[T.i = (T.i + 1) % T.L.length], a = Math.random() * 2 * PI, s = o.hiz * (.4 + .8 * Math.random()); q.x = x + sin(a) * (o.r || .4) * Math.random(); q.z = z + cos(a) * (o.r || .4) * Math.random(); q.y = y + (o.yay || 0) * Math.random(); q.vx = sin(a) * s; q.vz = cos(a) * s; q.vy = (o.yuk || 4) * (.5 + .7 * Math.random()); q.s = o.boy * (.6 + .8 * Math.random()); q.o = q.o0 = 1 + .7 * Math.random(); q.d = Math.random() * 6; q.yer = D.y; } }
  function parcaAdim(T, dt) { let n = 0; for (const q of T.L) { if (q.o <= 0) continue; q.o -= dt; q.vy -= 15 * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; if (q.y < q.yer + .1) { q.y = q.yer + .1; q.vy *= -.3; q.vx *= .6; q.vz *= .6; } q.d += dt * 5; ob.position.set(q.x, q.y, q.z); ob.rotation.set(q.d, q.d * .7, 0); ob.scale.setScalar(q.s * min(1, max(0, q.o) * 2.5)); ob.updateMatrix(); T.a.setMatrixAt(n++, ob.matrix); } T.a.count = n; T.a.visible = n > 0; if (n) T.a.instanceMatrix.needsUpdate = true; }
  function kuslar() { // tosladıktan sonra başında dönen üç minik kuş
    const G = new THREE.Group(), RN = [['#ff8fa8', '#ffc3cf'], ['#ffd04a', '#fff0b0'], ['#7ed8a0', '#c8f6d6']];
    for (let i = 0; i < 3; i++) { const g = SEKIL.ag([{ g: SEKIL.hamur([{ top: [0, 0, 0], r: [.19, .18, .24] }, { top: [0, .15, .17], r: .15 }, { top: [0, .03, -.28], r: [.10, .05, .14] }], { k: .1, n: 14 }), renk: RN[i], tur: 'boya' }, { g: SEKIL.koni(.05, .12), renk: '#ff9a2e', konum: [0, .14, .30], donme: [PI / 2, 0, 0] }, { g: SEKIL.top(.035, { seg: 8 }), renk: '#2b1540', tur: 'duz', konum: [.09, .19, .27], cizgi: 0, cift: true }], { kalin: 2.6 }), kn = []; for (const s of [1, -1]) { const w = SEKIL.ag([{ g: SEKIL.yaprak(.20, .34, .3), renk: RN[i], tur: 'boya', donme: [0, 0, -s * PI / 2] }], { kalin: 2.2 }); w.position.set(s * .13, .06, 0); g.add(w); kn.push(w); } g.userData.kn = kn; G.add(g); }
    G.visible = false; return G;
  }

  /* ================= kurulum ================= */
  function kur(d) {
    if (window.KARHAN) { h = d.h = KARHAN.olustur({ yildiz: false }); d.kk = h.parca && h.parca.kk; } else { h = null; }
    d.pivot = new THREE.Group(); d.grup.add(d.pivot); if (h) { d.ic = new THREE.Group(); d.ic.add(h.grup); d.pivot.add(d.ic); d.ic.scale.setScalar(OL); /* ölçü ayrı düğümde: kukla kendi ölçüsünü her karede yazar */ if (window.DEVORTAK && DEVORTAK.seyrek) DEVORTAK.seyrek([h.grup]); } else { DUSMAN.kutu(d, 5, '#a4caf5', 2.2); }
    /* kar topu */
    const b = new THREE.IcosahedronGeometry(1, MV.pc ? 12 : 8), p = b.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + .035 * sin(x * 5 + y * 3) * cos(z * 4.4 - y * 2) + .02 * sin(y * 9 + z * 7); p.setXYZ(i, x * k, y * k, z * k); } b.computeVertexNormals();
    d.top = new THREE.Mesh(b, MV.boya({ isl: .15, yum: .16, desen: 'float n=gr(p.xy*3.+p.z*2.6), m=gr(p.zy*6.+p.x*5.); c=mix(R(178.,208.,246.),R(255.,255.,255.),smoothstep(.22,.55,n)); c=mix(c,R(150.,190.,240.),(1.-smoothstep(.0,.07,abs(m-.5)))*.35); c=mix(c,vec3(1.),smoothstep(.7,.76,m)*.8);' })); try { MV.konturEkle(d.top, 4); } catch (e) { } d.top.visible = false; d.pivot.add(d.top);
    d.sapka = SEKIL.ag([{ g: SEKIL.hamur([{ top: [0, .16, 0], r: [1.15, .42, 1.0] }, { top: [.25, .52, -.05], r: [.72, .40, .66] }, { top: [-.75, .02, .42], r: [.42, .34, .40] }, { top: [.82, .0, .40], r: [.38, .30, .36] }], { k: .3, n: 20 }), renk: ['#b9d4f4', '#ffffff', '#ffffff'], tur: 'kar' }], { kalin: 3 }); d.sapka.visible = false; d.grup.add(d.sapka);
    const by = k => { const a = []; for (let i = 0; i <= 16; i++) { const t = i / 16, q = t * 9.5, r = .34 * (1 - .55 * t); a.push([sin(q) * r + k * .5 * t, .10 + t * .95, cos(q) * r]); } return a; };
    d.bukle = SEKIL.ag([-1, -.4, .3, .9].map((x, i) => ({ g: SEKIL.boru(by(x), .13, .07, { seg: 34, kes: 7 }), renk: ['#7fb0ee', '#ffffff'], tur: 'parlak', konum: [x * .62, -.05 - abs(x) * .1, (i % 2) * .3], donme: [.25, i, 0] })), { kalin: 2.8 }); d.bukle.visible = false; d.grup.add(d.bukle);
    d.kus = kuslar(); d.sahneGrup.add(d.kus);
    d.kirik = parcaYap(SEKIL.kristal(.3, 1), MV.boya({ renk: '#9fe2fb', isl: .9 }), 44); d.topak = parcaYap(new THREE.IcosahedronGeometry(.5, 1), MV.boya({ renk: '#f4faff', isl: .1 }), 60); d.sahneGrup.add(d.kirik.a, d.topak.a);
    d.yigin = SEKIL.ag([{ g: SEKIL.hamur([{ top: [0, 1.5, 0], r: [2.9, 2.6, 2.6] }, { top: [1.9, .5, .7], r: [1.6, 1.3, 1.5] }, { top: [-1.9, .5, .7], r: [1.6, 1.3, 1.5] }, { top: [0, .5, 1.6], r: [2.0, 1.2, 1.4] }], { k: .9, n: 26 }), renk: ['#a8c8f0', '#ffffff', '#ffffff'], tur: 'kar' }], { kalin: 3.6 }); d.yigin.visible = false; d.sahneGrup.add(d.yigin);
    d.gecilir = true; d.renkVur = '#c9a8ff';
  }
  function sahne(d) {
    emekSil(); D = d; h = d.h || null; S = { yar: 0, ol: OL, olH: OL, topK: 0, topH: 0, ro: 0, roH: 0, sutun: [], buyuk: null, isr: null, imlec: null, hazir: false, gezT: 0, degdi: false, sx: 0, sz: 0, carpma: 0, seri: 0, once: '', zy: 0, ger: 0, gerX: 0, gerZ: 0, sapT: 0, kucuk: false, halaT: -99, vurT: -99, sozZ: 0, buzH: 0, halaKar: 0, sonHdf: null, faz: '', ft: 0, sekme: 0, kay: 0, gelK: 0 };
    d.r = 2.4; d.boy = 5.4; d.yigin.visible = false; d.top.visible = false; if (KAMERA.genis) KAMERA.genis(15);
    [30, -30, 90, -90, 150, -150].forEach(a => S.sutun.push(sutunKur(a * PI / 180, false))); S.buyuk = sutunKur(-72 * PI / 180, true);
    S.buz = buzYap(d.alan.r - .15); S.buz.position.set(d.alan.x, SAVAS.yerY(d.alan.x, d.alan.z) + .03, d.alan.z); d.sahneGrup.add(S.buz);
    d.x = d.alan.x; d.z = d.alan.z - d.alan.r * .5; d.yon = 0; if (h) { h.sis(1); h.isikla(0); h.poz('uyku'); h.olay = olay; h.hizli(); }
    if (d.evre > 1 && h) h.sis([1, .66, .33][d.evre - 1]);
  }
  function olay(ad) { if (!S || !D) return; if (ad === 'adim') { ses('adim', .8, .55); if (h.pozAd === 'kos') sars(2, .08); } else if (ad === 'esele') { ses('savur', .7, .7); ses('homur', .5, .8); } }

  /* ================= sütunlar ================= */
  function sutunlar() { return EV() === 3 ? S.tekL || (S.tekL = [S.buyuk]) : S.sutun; }
  /* Feza'ya en uygun sütun: Karhan'a uzak, Feza'ya yakın; seçim kolay kolay değişmez */
  function sec() { let en = 1e9, e = null; for (const p of sutunlar()) { if (!diri(p)) continue; const k = hyp(p.x - D.x, p.z - D.z); if (k < 5) continue; const u = hyp(p.x - OYUNCU.x, p.z - OYUNCU.z) - (p === S.sonHdf ? 1.3 : 0) + (p.cat ? -.6 : 0) + max(0, 7 - k); if (u < en) { en = u; e = p; } } S.sonHdf = e; return e; }
  function onu(p) { const u = hyp(D.x - p.x, D.z - p.z) || 1, m = p.r + 1.35; Q.x = p.x + (D.x - p.x) / u * m; Q.z = p.z + (D.z - p.z) / u * m; return Q; }
  /* koşu yolundan çıkılacak yer: yakın olan yan; alan dışına düşerse öteki */
  function yan(m) { const s = sin(D.yon), c = cos(D.yon), dx = OYUNCU.x - D.x, dz = OYUNCU.z - D.z, f = dx * s + dz * c, l = dx * c - dz * s; let y = S.yanS || (l >= 0 ? 1 : -1); const X = k => D.x + s * f + c * k * m, Z = k => D.z + c * f - s * k * m; if (!S.yanS) { if (hyp(X(y) - D.alan.x, Z(y) - D.alan.z) > D.alan.r - .7) y = -y; S.yanS = y; } Q.x = X(y); Q.z = Z(y); return Q; }
  function kiril(p) {
    S.carpma++; p.hk = 0; p.k = 0; p.g.visible = false; p.cat = p.par = 0; p.geri = p.buyuk ? 5 : 9; engelle(p, false); ses('kirik', 1, .8); ses('buz', 1); ses('vurAgir', 1, .8); sars(6, .18);
    sac(D.kirik, p.x, D.y + .8, p.z, p.buyuk ? 34 : 22, { hiz: p.buyuk ? 6 : 4.5, r: .6, yay: 1.6, yuk: 5, boy: p.buyuk ? .8 : .6 }); sac(D.topak, p.x, D.y + 2.6, p.z, 16, { hiz: 3, r: 1, yay: 1.2, yuk: 3, boy: .5 });
    nok(p.x, D.y + 1.1, p.z); E('patla', { boy: 1.7, renk: '#bff0ff', n: 14 }); E('halka', { boy: 3.2, renk: '#e8fbff', yatik: true, sure: .45 });
  }
  function sutunAdim(dt) {
    const L3 = EV() === 3 && D.durum !== 'gecis', gz = !/^(gelis|bekle|bitiris|dostluk|bitti)$/.test(D.durum);
    for (let i = 0; i <= S.sutun.length; i++) {
      const p = i < S.sutun.length ? S.sutun[i] : S.buyuk, ister = gz && (p.buyuk ? L3 : !L3); if (p.geri > 0) p.geri -= dt;
      const ust = ister && !/zayif|saldiri/.test(D.durum) && govde(p.x, p.z) < p.r + .5;                      // gövdenin altında sütun büyümesin
      if (!ister) p.hk = 0; else if (!p.hk && p.geri <= 0 && !ust && hyp(OYUNCU.x - p.x, OYUNCU.z - p.z) > p.r + .8) { if (p.buyuk && S.carpma) { yerDegis(p, [-72, 104, -104, 112][S.carpma % 4] * PI / 180); } p.hk = 1; p.cat = 0; ses('buz', .5, 1.2); }
      else if (p.hk && ust && D.durum === 'gez') { p.hk = 0; p.geri = 1.2; }
      p.v += ((p.hk - p.k) * 130 - p.v * 13) * dt; p.k = max(0, p.k + p.v * dt); if (!p.hk && p.k < .03) p.k = p.v = 0;
      if (p.hk && p.k > .5 && !p.e) engelle(p, true); else if (!p.hk && p.e) engelle(p, false);
      const on = p === S.hdf ? 1 : 0; p.par += (on - p.par) * min(1, dt * 6); p.sal *= Math.exp(-4 * dt); const u = p.g.userData.u; u.uPar.value = p.par; u.uCat.value += ((p.cat ? 1 : 0) - u.uCat.value) * min(1, dt * 14);
      p.g.visible = p.k > .02; if (p.g.visible) { p.g.scale.set(p.ol * min(1.1, .4 + .6 * p.k), p.ol * p.k, p.ol * min(1.1, .4 + .6 * p.k)); p.g.rotation.z = p.sal * sin(ZAMAN.t * 34) * .16; }
    }
  }
  /* Karhan'ın uzun gövdesine uzaklık (yatay kapsül) */
  function govde(x, z) { const s = sin(D.yon), c = cos(D.yon), o = S.ol / OL, dx = x - D.x, dz = z - D.z, t = kis(dx * s + dz * c, -2.3 * o, 1.5 * o); Q.cx = D.x + s * t; Q.cz = D.z + c * t; return hyp(x - Q.cx, z - Q.cz) - (S.topK > .5 ? R : 1.85 * o); }
  function itele() { const O = OYUNCU; if (!/^(serbest|vurus|saskin|yetenek)$/.test(O.durum) || D.durum === 'saldiri' && S.faz !== 'nisan' && /kosu|top/.test(D.s && D.s.ad)) return; const u = govde(O.x, O.z), m = O.r * .7; if (u >= m) return; const dx = O.x - Q.cx, dz = O.z - Q.cz, l = hyp(dx, dz) || 1; O.x += dx / l * (m - u); O.z += dz / l * (m - u); }

  /* ================= hareket yardımcıları ================= */
  function sinirda(pay) { const a = D.alan, dx = D.x - a.x, dz = D.z - a.z, u = hyp(dx, dz); return u > a.r - pay && dx * sin(D.yon) + dz * cos(D.yon) > 0; }
  function iceri(pay) { const a = D.alan, dx = D.x - a.x, dz = D.z - a.z, u = hyp(dx, dz), m = a.r - pay; if (u > m) { D.x = a.x + dx / u * m; D.z = a.z + dz / u * m; } }
  /* nişan: Feza'ya döner; arkasında sütun varsa yön ona doğru hafifçe kayar (yol yine Feza'dan geçer) */
  function nisan(dt, hiz) {
    const O = OYUNCU, uf = max(1.5, hyp(O.x - D.x, O.z - D.z)), yf = Math.atan2(O.x - D.x, O.z - D.z); let y = yf, en = .30 + .10 * S.yar; S.yolP = null;
    for (const p of sutunlar()) { if (!diri(p)) continue; const f = sar(Math.atan2(p.x - D.x, p.z - D.z) - yf), up = hyp(p.x - D.x, p.z - D.z); if (abs(f) < en && up > uf - .4) { en = abs(f); const l = Math.asin(min(.6, .95 / uf)); y = yf + kis(f, -l, l); S.yolP = p; } }
    const f = sar(y - D.yon), m = hiz * dt; D.yon = sar(D.yon + kis(f, -m, m));
  }
  /* bu yönde gidince ilk çarpılacak sütun ve uzaklığı */
  function yolda(pay) { const s = sin(D.yon), c = cos(D.yon); let en = 1e9, e = null; for (const p of sutunlar()) { if (!diri(p)) continue; const dx = p.x - D.x, dz = p.z - D.z, f = dx * s + dz * c, l = abs(dx * c - dz * s); if (f > 0 && l < p.r + pay + .25 * S.yar && f < en) { en = f; e = p; } } S.yolU = en; return e; }
  function yolBoy() { const p = yolda(1.1); if (p) return S.yolU; const a = D.alan, s = sin(D.yon), c = cos(D.yon), dx = D.x - a.x, dz = D.z - a.z, b = dx * s + dz * c, q = b * b - (dx * dx + dz * dz - a.r * a.r); return kis(-b + Math.sqrt(max(0, q)), 4, 17); }
  /* gövdenin önü Feza'ya değdi mi (korunuyor olsa da değmiş sayılır) */
  function degdi(ileri, en) { const O = OYUNCU, s = sin(D.yon), c = cos(D.yon), dx = O.x - D.x, dz = O.z - D.z, f = dx * s + dz * c, l = abs(dx * c - dz * s); return O.durum !== 'dusuk' && O.durum !== 'tasin' && !(O.havada > .4) && f > -1.2 && f < ileri && l < en; }
  function carpFeza(r) { D.vurKutu({ bicim: { tur: 'daire', x: D.x, z: D.z, r: r }, guc: 1, itme: 1.5 }); }

  /* altın halka: "burada dur", yön kilitlenince "buraya kaç" */
  function imlec(dt) {
    const d = D, s = d.s && d.s.ad, uyar = d.durum === 'uyari' && /kosu|top/.test(s), nis = d.durum === 'saldiri' && s === 'top' && S.faz === 'nisan', kil = uyar && d.kilitli || nis && S.ft < .42;
    const goster = S.seriEvre !== d.evre || S.yar > 0; S.hdf = /^(gez|uyari)$/.test(d.durum) || nis ? S.yolP && (uyar || nis) ? S.yolP : sec() : d.durum === 'saldiri' && /kosu|top/.test(s) ? S.hdf : null;
    let q = null; if (goster && S.hdf && d.durum === 'gez' || goster && (uyar || nis)) q = kil ? yan(2.7) : S.hdf ? onu(S.hdf) : null; if (goster && d.durum === 'saldiri' && /kosu|top/.test(s) && S.faz !== 'nisan') q = yan(2.7);
    if (!q || !window.ISARET) { if (S.imlec) { S.imlec.bitir(); S.imlec = null; } return; }
    if (!S.imlec || S.imlec.son >= 0) S.imlec = ISARET.goster({ tur: 'halka', x: q.x, z: q.z, r: .85, en: .3, anlam: 'git' }); const k = min(1, dt * 14); S.imlec.x += (q.x - S.imlec.x) * k; S.imlec.z += (q.z - S.imlec.z) * k;
    if (S.dEl) { S.dEl.x = S.imlec.x; S.dEl.z = S.imlec.z; } if (S.el && S.el.hedef) { S.el.hedef.x = S.imlec.x; S.el.hedef.z = S.imlec.z; }   // gösteren el hep altın halkayı gösterir
  }
  /* buzda kayma: Feza'nın hızı geriden gelir */
  function kayma(dt, k, w) { const O = OYUNCU, e = 1 - Math.exp(-w * dt); if (!/^(serbest|vurus)$/.test(O.durum)) { S.sx = S.sz = 0; return; } S.sx += (O.vx - S.sx) * e; S.sz += (O.vz - S.sz) * e; O.x += (S.sx - O.vx) * k * dt; O.z += (S.sz - O.vz) * k * dt; }

  /* ================= sersemleme ================= */
  function tosla(p) {
    kiril(p); const son = EV() === 3; D.vx = D.vz = 0; S.gerX = -sin(D.yon) * 1.5; S.gerZ = -cos(D.yon) * 1.5; S.ger = .5; S.sapT = .35; S.zy = kis(Math.atan2(OYUNCU.x - D.x, OYUNCU.z - D.z), -.8, .8); S.don = 1; S.seriEvre = D.evre; S.seri++;
    if (son) { S.topH = S.topK = 0; S.ro = S.roH = 0; S.olH = OLK; S.ol = OLK * .35; S.kucuk = true; D.r = 1.75; D.boy = 3.4; sac(D.topak, D.x, D.y + 1.5, D.z, 44, { hiz: 7, r: 1.6, yay: 1.6, yuk: 6, boy: .85 }); nok(D.x, D.y + 1.8, D.z); E('patla', { boy: 2.6, renk: '#ffffff', n: 18 }); E('halka', { boy: 4.6, renk: '#e8fbff', yatik: true }); ses('puf', 1, .7); ses('hop', 1, 1.2); }
    if (h) h.poz('carp'); D.zayif((son ? 6 : 5.6) + 2 * EMEK.k); D.boy = son ? 6.6 : 8.6; if (S.sozZ < 1) { S.sozZ++; D.soyle('karhan_zayif', { oncelik: 2 }); }
  }
  /* zayıfken boy yüksek yazılır: dönen yıldızlar yüzünü örtmesin */
  function buyut() { S.kucuk = false; S.olH = OL; D.r = 2.4; D.boy = 5.4; }

  /* ================= saldırılar ================= */
  function kosuYap(no, uyari) {
    return { ad: no === 2 ? 'kosu2' : 'kosu', menzil: no === 2 ? [99, 100] : [0, 40], agirlik: 6, kosul: () => S.hazir, get uyari() { return uyari * uy(); }, kilit: .66, don: 0, sure: 6, acik: .95, bekle: 0, ara: no === 1 ? .1 : .4, sonra: no === 1 ? 'kosu2' : undefined, ses: 'uyari',
      isaret: d => ({ tur: 'cizgi', boy: yolBoy(), en: 2.6 }),
      basla(d) { S.yanS = 0; S.degdi = S.oynadi = false; S.faz = ''; S.fren = 0; S.hz = 0; if (h) h.poz('esele', d.uyariSn); ses('kukre', .7, 1.2); if (EV() === 1 && !S.seri) d.ders('ders', { el: S.hdf ? (S.dEl = { x: onu(S.hdf).x, z: Q.z }) : null, sn: 7, ok: () => S.seri > 0 }); },
      uyar(d, p, dt) { if (!d.kilitli) nisan(dt, 3.4); if (d._isr) d._isr.boy = yolBoy(); if (h) h.bak(OYUNCU.x, d.y + 1, OYUNCU.z); },
      yap(d, p, dt) {
        if (d.ilk) { if (h) { h.hiz = 11; h.poz('kos'); } ses('ruzgar', .8); S.hz = 5; }
        if (S.fren > 0) { S.fren -= dt; S.hz *= Math.exp(-6 * dt); d.ileri(S.hz, dt); iceri(2.3); if (S.fren <= 0) d.erken = true; return; }
        S.hz = min(11, S.hz + 26 * dt); d.ileri(S.hz, dt); if (Math.random() < dt * 22) { nok(d.x - sin(d.yon) * 1.5, d.y + .1, d.z - cos(d.yon) * 1.5); E('toz', { n: 2, boy: .5, renk: '#eef6ff' }); }
        if (!S.degdi && degdi(3.1, 1.55)) { S.degdi = true; carpFeza(3.6); S.fren = .5; if (h) h.poz('kay'); ses('boing', .8); return; }          // Feza yoldaydı: Karhan şaşırıp frenler, sütuna varmaz
        const s = yolda(1.1); if (s && S.yolU < s.r + 2.5) {
          if (no === 1 || !S.oynadi) { s.cat = 1; s.sal = 1; ses('buz', 1, .8); ses('boing', 1, .8); sars(5); sac(D.kirik, s.x, d.y + 1.4, s.z, 7, { hiz: 3, yuk: 3, boy: .35 }); nok(s.x, d.y + 1.3, s.z); E('halka', { boy: 2, renk: '#e8fbff' }); S.seke = 1; d.ezik = .5; d.erken = true; return; }
          return tosla(s); }
        if (sinirda(2.3)) { S.fren = .45; if (h) h.poz('kay'); ses('ruzgar', .6, 1.3); }
      },
      acikta(d, p, dt) { if (d.t <= dt * 1.5) { S.gx = d.x; S.gz = d.z; const e = evi(); S.ex = e.x; S.ez = e.z; if (h) h.poz(no === 1 ? 'kay' : 'dinle'); } if (no === 1) { const k = yum(.05, .95, p); d.x = kar(S.gx, S.ex, k); d.z = kar(S.gz, S.ez, k); DUSMAN.MOTOR.don(d, Math.atan2(OYUNCU.x - d.x, OYUNCU.z - d.z), 4, dt); } },   // buzda geri geri kayar
      bitir() { S.faz = ''; S.gezT = no === 1 ? 9 : 0; } };
  }
  const TEPIN = { ad: 'tepin', menzil: [0, 4.4], agirlik: 3, get uyari() { return 1.25 * uy(); }, sure: .3, acik: .9, bekle: 6, kilit: .5, don: 2, isaret: { tur: 'daire', r: 3.7 },
    basla(d) { if (h) h.poz('tepin', d.uyariSn / .63); ses('homur', .8, .8); },
    yap(d) { if (!d.ilk) return; d.vurKutu({ bicim: { tur: 'daire', x: d.x, z: d.z, r: 3.7 }, itme: 2.4 }); sars(6, .18); ses('tasgul', 1, .8); ses('duman', .8); for (const p of S.sutun) p.sal = .7; nok(d.x + sin(d.yon) * 1.2, d.y + .1, d.z + cos(d.yon) * 1.2); E('halka', { boy: 5.5, renk: '#e8fbff', yatik: true, sure: .5 }); E('toz', { n: 14, boy: 1, renk: '#eef6ff' }); sac(D.topak, P.x, d.y + .3, P.z, 12, { hiz: 5, r: 1.6, yuk: 4, boy: .35 }); }, bitir() { if (h) h.poz('dur'); } };
  const FIRTINA = { ad: 'firtina', menzil: [0, 8.5], agirlik: 1.7, kosul: d => S.seri > 0 && S.hazir, get uyari() { return 1.35 * uy(); }, sure: 1.5, acik: .9, bekle: 11, kilit: .6, don: 2.2, isaret: { tur: 'yay', r: 6.6, aci: 1.22 },
    basla(d) { if (h) h.poz('puskur_hazir', d.uyariSn); ses('nefes', 1, .8); },
    yap(d, p, dt) { if (d.ilk) { if (h) h.poz('puskur'); ses('ruzgar', 1); d.vurdu = false; } const O = OYUNCU, dx = O.x - d.x, dz = O.z - d.z, u = hyp(dx, dz), a = abs(sar(Math.atan2(dx, dz) - d.yon)); if (window.SES && SES.surekli) SES.surekli('ruzgar', { guc: .8 }); if (Math.random() < dt * 12) { nok(d.x + sin(d.yon) * 3.4, d.y + .9, d.z + cos(d.yon) * 3.4); E('toz', { n: 3, boy: .8, renk: '#f4faff', hiz: 1.6 }); }
      if (u < 6.6 && a < .62 && /serbest|vurus|saskin/.test(O.durum)) { O.x += dx / u * 3.6 * dt; O.z += dz / u * 3.6 * dt; if (!d.vurdu && p > .08) { d.vurdu = true; d.vurKutu({ bicim: { tur: 'yay', x: d.x, z: d.z, r: 6.6, aci: 1.22, yon: d.yon }, itme: 1.2 }); } } }, bitir() { if (h) h.poz('dur'); } };
  /* kar topu: yön Feza'nın durduğu yere göre; kenardan seker, her sekişte durup yeniden nişan alır */
  const TOP = { ad: 'top', menzil: [0, 40], agirlik: 6, kosul: () => S.hazir && diri(S.buyuk), get uyari() { return 1.75 * uy(); }, kilit: .68, don: 0, sure: 40, acik: 1.3, bekle: 0, ara: .6,
    isaret: d => ({ tur: 'cizgi', boy: yolBoy(), en: 3.3 }),
    basla(d) { S.yanS = 0; S.degdi = S.oynadi = false; S.faz = 'uyar'; S.sekme = 0; S.topH = 1; S.hz = 0; if (h) h.poz('dinle'); ses('sis', .8); ses('yuvarlan', .6); if (EV() === 3 && S.seriEvre !== 3 && !S.ders3) { S.ders3 = 1; if (S.hdf && !KAYIP.bayrak.atla) S.el = window.ISARET && ISARET.el ? ISARET.el(OYUNCU.x, OYUNCU.z, { tur: 'yuru', hedef: { x: onu(S.hdf).x, z: Q.z }, sure: 5 }) : null; } },
    uyar(d, p, dt) { if (!d.kilitli) nisan(dt, 3.2); if (d._isr) d._isr.boy = yolBoy(); S.roH = -.35 * yum(.6, 1, p); d.ezik = .25 * sin(d.t * 22) * yum(.5, 1, p); },
    yap(d, p, dt) {
      if (d.ilk) { S.faz = 'git'; S.hz = 4; ses('hop', 1); }
      if (S.faz === 'nisan') { S.ft -= dt; S.roH = 0; if (S.ft > .42) nisan(dt, 4.2); if (S.isr) { S.isr.x = d.x; S.isr.z = d.z; S.isr.yon = d.yon; S.isr.boy = yolBoy(); } d.ezik = .22 * sin(S.ft * 20); if (S.ft <= 0) { if (S.isr) { S.isr.bitir(); S.isr = null; } S.faz = 'git'; S.hz = 4; S.degdi = false; ses('hop', .9); } return; }
      S.hz = min(9, S.hz + 14 * dt); d.ileri(S.hz, dt); S.ro += S.hz * dt / R; S.roH = S.ro; if (window.SES && SES.surekli) SES.surekli('yuvarlan', { guc: .8 }); if (Math.random() < dt * 20) { nok(d.x - sin(d.yon) * 1.6, d.y + .1, d.z - cos(d.yon) * 1.6); E('toz', { n: 2, boy: .6, renk: '#f4faff' }); }
      if (!S.degdi && degdi(R + .3, R * .85)) { S.degdi = true; carpFeza(R + .8); ses('boing', 1); }
      const s = yolda(1.35); if (s && S.yolU < s.r + R + .1) { if (!S.degdi && S.oynadi) return tosla(s); s.sal = 1; ses('buz', .8); sek(d); }      // Feza'ya değdiyse gücü kalmaz: sütundan geri seker
      else if (sinirda(2.5)) sek(d);
    },
    acikta(d, p, dt) { if (d.t <= dt * 1.5) { S.topH = 0; S.ro = S.roH = 0; if (h) h.poz('dinle'); sac(D.topak, d.x, d.y + 1.4, d.z, 18, { hiz: 4, r: 1.4, yuk: 4, boy: .5 }); ses('puf', .8); } },
    bitir() { if (S.isr) { S.isr.bitir(true); S.isr = null; } S.faz = ''; S.topH = 0; S.ro = S.roH = 0; S.gezT = 0; } };
  function sek(d) { S.sekme++; iceri(2.5); d.ezik = .8; sars(4); ses('boing', 1, .8); nok(d.x + sin(d.yon) * R, d.y + 1, d.z + cos(d.yon) * R); E('toz', { n: 12, boy: 1, renk: '#f4faff' }); sac(D.topak, P.x, d.y + .6, P.z, 9, { hiz: 3.5, r: .8, yuk: 4, boy: .4 }); if (S.sekme >= 3) { d.erken = true; return; } S.faz = 'nisan'; S.yanS = 0; S.ro = S.roH = 0; S.ft = 1.4 * uy(); if (window.ISARET) S.isr = ISARET.goster({ tur: 'cizgi', x: d.x, z: d.z, yon: d.yon, boy: yolBoy(), en: 3.3, anlam: 'kac', sure: S.ft, dolar: true }); ses('uyari', .8, .8); }

  /* Karhan'ın koşudan önce durduğu yer: Feza'nın karşısı; yüzü görünsün diye olabildiğince kuzeyde */
  const EVI = { x: 0, z: 0 }; function evi() { const a = D.alan, q = a.r / 8.5, dx = OYUNCU.x - a.x, dz = OYUNCU.z - a.z; if (dz > -2.2 * q) { EVI.x = a.x + kis(-dx * .5, -2.6, 2.6) * q; EVI.z = a.z - 4.4 * q; } else { EVI.x = a.x + (dx > 0 ? -4 : 4) * q; EVI.z = a.z + 1.2 * q; } return EVI; }
  function gez(d, dt) { S.gezT += dt; const e = evi(), v = d.git(e.x, e.z, 4); if (hyp(d.x - e.x, d.z - e.z) < .9 || S.gezT > 2.6) S.hazir = true; DUSMAN.MOTOR.don(d, d.hizO > .35 && !S.hazir ? Math.atan2(d.vx, d.vz) : d.hedef.yon, 3.4, dt); if (h && !(h.pozAd === 'kalk')) h.poz(d.hizO > .2 ? 'yuru' : 'dur'); }

  function evreOrtak(d, dt) {
    if (GIRDI.yurume && GIRDI.yurume.guc > .25 || OYUNCU.yetenekte) S.oynadi = true;   // Feza bu koşuda kıpırdadı mı: hiç oynamayan sütun kırdıramaz
    if (OYUNCU.vurus) S.vurT = ZAMAN.t; kayma(dt, d.evre === 1 ? .28 : d.evre === 2 ? .52 : .4, d.evre === 1 ? 5 : 3);
    if (d.durum === 'gez') { if (S.once !== 'gez') { S.hazir = false; S.gezT = S.gezT > 5 ? 9 : 0; } } S.once = d.durum;
    if ((S.yar >= 3 || EMEK.k >= .6) && d.durum === 'gez' && ZAMAN.t - S.halaT > 15 - 6 * EMEK.k && ZAMAN.t - S.vurT < 20) { S.halaT = ZAMAN.t; corba(d); }
  }
  /* Hala'nın sıcak çorbası: kokuyu alan Karhan mutlulukla oturuverir (vurmak yine Feza'nın işi) */
  function corba(d) { const yap = () => { if (D !== d || !/^(gez|uyari|acik)$/.test(d.durum)) return; S.zy = 0; S.don = 1; if (h) h.poz('otur'); nok(d.x, d.y + 3, d.z + 1); E('puf', { boy: 1, renk: '#ffe2b0' }); E('kalp', { n: 3 }); d.zayif(4.6 + 2 * EMEK.k); d.boy = 8.6; }; if (window.YOLDAS && YOLDAS.simdi && YOLDAS.emir && !YOLDAS.simdi.gizli) try { YOLDAS.emir('dev', { x: d.x, z: d.z, r: d.r, yap }); return; } catch (e) { } yap(); }

  /* ZOR: koşular arasında tavandaki kar öbekleri Feza'nın durduğu yere düşer (yerleri önceden işaretli); koşu sırasında düşmez, altın halka hep güvenlidir */
  let KAR = null, karI = 0;
  function karAt(x, z, sn) {
    if (!KAR) KAR = [0, 1, 2, 3, 4, 5].map(() => { const a = new THREE.Mesh(new THREE.IcosahedronGeometry(.55, 2), MV.boya({ isl: .6, renk: '#f2f9ff' })); try { MV.konturEkle(a, 3); } catch (e) { } return a; });
    const a = D.alan, u = hyp(x - a.x, z - a.z), m = a.r - 1, k = u > m ? m / u : 1, X = a.x + (x - a.x) * k, Z = a.z + (z - a.z) * k;
    SAVAS.mermi({ x: X + .5, y: D.y + 9, z: Z - 1, hedef: { x: X, z: Z }, yay: .01, sure: sn, r: 1.3, guc: 1, kaynak: null, gorunus: KAR[karI = (karI + 1) % 6], izli: false, renk: '#e8fbff', itme: 1, bitince(q, w) { ses('puf', .7, 1.2); sac(D.topak, q, D.y + .3, w, 8, { hiz: 3, yuk: 4, boy: .3 }); } });
  }

  /* ================= her kare ================= */
  function canlan(d, dt) {
    if (!S || D !== d) return; emekAdim(d, dt); uT.value += dt; const o = d.durum;
    if (o !== S.dOnce) { // hâl değişti
      if (S.dOnce === 'zayif' && o === 'gez') { if (h) h.poz('kalk'); if (S.kucuk) { ses('hop', .9, .8); nok(d.x, d.y + 1.5, d.z); E('puf', { boy: 1.6, renk: '#ffffff' }); } buyut(); d.araT = 1.5; sac(D.topak, d.x, d.y + d.boy * .8, d.z, 10, { hiz: 3, yuk: 3, boy: .35 }); }
      S.dOnce = o;
      if (ZORLUK.zorMu && (o === 'gez' && d.t < 1 || o === 'acik' && !(d.s && d.s.sonra)) && d.toplamSure > 1) { karAt(OYUNCU.x, OYUNCU.z, 1.1); karAt(OYUNCU.x + OYUNCU.vx * .6, OYUNCU.z + OYUNCU.vz * .6, 1.6); if (d.evre > 1) karAt(OYUNCU.x + (Math.random() < .5 ? 2.6 : -2.6), OYUNCU.z + .6, 1.35); }
    }
    if (o === 'zayif' || S.ger > 0) { if (S.ger > 0) { S.ger -= dt; d.x += S.gerX * dt / .5; d.z += S.gerZ * dt / .5; iceri(2.4); } if (S.don && o === 'zayif') { const f = sar(S.zy - d.yon); d.yon = sar(d.yon + f * min(1, dt * 5)); } if (h && d.t > .8 && o === 'zayif' && h.pozAd !== 'otur' && h.pozAd !== 'carp') h.poz('otur'); }
    d.r = (S.kucuk ? 1.75 : 2.4) + (o === 'zayif' ? 1.8 * EMEK.k : 0); if (o === 'zayif' && d._halka) d._halka.r = d.r + .7;   // uzun uğraşana altın halka büyür, uzaktan da yetişir
    if (o === 'zayif' && EMEK.k > .3 && d.t > .7) { const u = hyp(OYUNCU.x - d.x, OYUNCU.z - d.z), m = 3 * EMEK.k * dt; if (u > 3.6) { d.x += (OYUNCU.x - d.x) / u * m; d.z += (OYUNCU.z - d.z) / u * m; iceri(2.4); } }   // buzda oturduğu yerden Feza'ya doğru usulca kayar
    /* boy, top, dönüş */
    S.ol += (S.olH - S.ol) * min(1, dt * 7); S.topK += (S.topH - S.topK) * min(1, dt * (S.topH ? 3.4 : 12)); const k = S.topK, pv = d.pivot; S.ro += (S.roH - S.ro) * min(1, dt * 10); d.top.visible = k > .04; d.top.scale.setScalar(max(.01, R * min(1, k * 1.06)));
    const ol = kar(S.ol, OLT, k), kf = yum(.2, .8, k); pv.position.y = R * kf; pv.rotation.x = S.ro * kf; if (h) { d.ic.scale.setScalar(ol); d.ic.position.set(0, -R * kf + kf * (R - 3.95 * OLT), kar(-1.1 * S.ol / OL, .42, kf)); }
    if (h) { if (/gez|zayif|gelis|acik/.test(o)) h.bak(OYUNCU.x, OYUNCU.y + 1.2, OYUNCU.z); h.guncelle(dt, ZAMAN.t); }
    /* kar şapkası, bukleler, kuşlar */
    const z = o === 'zayif', bas = h ? h.nokta('alin') : nok(d.x, d.y + 5, d.z); let bx = bas.x, by = bas.y, bz = bas.z; const mx = bx - d.x, mz = bz - d.z, c = cos(-d.yon), s = sin(-d.yon), lx = mx * c + mz * s, lz = -mx * s + mz * c, oo = S.ol / OL;
    S.sapT = z && d.t > .3 ? S.sapT + dt : z ? 0 : -1; const sp = z ? kis((S.sapT) / .25, 0, 1) : 0; d.sapka.visible = sp > 0 && !S.kucuk; if (d.sapka.visible) { d.sapka.position.set(lx, by - d.y + .28 * oo + (1 - sp) * 5, lz - .35 * oo); d.sapka.scale.setScalar(.92 * oo); if (sp >= 1 && !S.sapS) { S.sapS = 1; ses('puf', .8); sac(D.topak, bx, by + .3, bz, 8, { hiz: 2.5, yuk: 2, boy: .3 }); } } if (!z) S.sapS = 0;
    d.bukle.visible = z && S.kucuk; if (d.bukle.visible) { d.bukle.position.set(lx, by - d.y - .02, lz - .15); d.bukle.rotation.z = .12 * sin(ZAMAN.t * 7); d.bukle.scale.set(.95, .95 * (1 + .12 * sin(ZAMAN.t * 9)), .95); }
    if (z && window.EFEKT && EFEKT.sersem) EFEKT.sersem('dev', nok(bx, by + 2.3 * max(.8, oo), bz - 1.3 * oo), 1.1);
    d.kus.visible = z && d.t > .5; if (d.kus.visible) { const L = d.kus.children, rr = 1.9 * max(.7, oo), y = by + 1.05 * oo;   /* kuşlar ve yıldızlar şapkanın üstünde ve arkasında döner: gözler hep açıkta */
      for (let i = 0; i < L.length; i++) { const a = ZAMAN.t * 2.3 + i * 2.094, g = L[i]; g.position.set(bx + sin(a) * rr, y + .16 * sin(ZAMAN.t * 5 + i * 2), bz - 1.35 * oo + cos(a) * rr * .42); g.rotation.y = a + PI / 2; g.scale.setScalar(1.25); const w = sin(ZAMAN.t * 26 + i) * .8; g.userData.kn[0].rotation.z = w; g.userData.kn[1].rotation.z = -w; } }
    sutunAdim(dt); if (!(o === 'bitiris' && d.p >= .97)) { parcaAdim(d.kirik, dt); parcaAdim(d.topak, dt); } itele(); if (/^(gez|uyari|saldiri|acik|zayif)$/.test(o)) imlec(dt); else if (S.imlec) { S.imlec.bitir(); S.imlec = null; S.hdf = null; } else S.hdf = null;
    const m = S.buz.material.uniforms.k; m.value += kis(S.buzH - m.value, -dt * .8, dt * .8); S.buz.visible = m.value > .01 && !(o === 'bitiris' && d.p >= .97);
    if (S.halaKar > 0) { S.halaKar -= dt; const Y = window.YOLDAS && YOLDAS.simdi, q = d.yigin; if (Y && S.halaKar > 0) { const t = 2.2 - S.halaKar, dus = min(1, t / .3); q.visible = true; q.scale.setScalar(.24); q.position.set(Y.x, Y.y + (1 - dus) * 5 + (S.halaKar < .3 ? 0 : 0), Y.z); if (dus >= 1 && !S.halaS) { S.halaS = 1; ses('puf', 1); ses('gulme', .7); sac(D.topak, Y.x, Y.y + .8, Y.z, 14, { hiz: 3, yuk: 4, boy: .35 }); try { YOLDAS.emir('anim', { ad: 'sasir', sure: 1.4 }); } catch (e) { } } } else { q.visible = false; if (Y) { sac(D.topak, Y.x, Y.y + .8, Y.z, 16, { hiz: 4, yuk: 5, boy: .35 }); ses('puf', .9, 1.2); } } }
  }

  /* ================= geliş, geçişler, bitiriş ================= */
  function kez(ad, f) { if (!S['_' + ad]) { S['_' + ad] = 1; f(); } }
  const GELIS = { sure: 4.6, f(d, p, dt) {
    const g = d.yigin, kisa = d.gelisSn < 2; if (kisa) { kez('k', () => { if (h) h.poz('uyanis', .8); }); g.visible = false; if (p >= 1 && h) h.poz('dur'); return; }
    const t = p * d.gelisSn; kez('kam', () => { if (KAMERA.cerceve) KAMERA.cerceve({ x: d.alan.x, z: d.alan.z + .9, boy: 17.5, sure: .7 }); }); if (t < 1.25) { g.visible = true; g.scale.setScalar(1.12); const w = yum(.35, .6, t) * (t < 1.25 ? 1 : 0); g.position.set(d.x + sin(t * 40) * .06 * w, d.y, d.z); g.rotation.z = sin(t * 23) * .06 * w; if (h) h.grup.visible = false; if (t > .45) kez('tit', () => { ses('homur', 1, .8); }); return; }
    kez('cik', () => { g.visible = false; g.rotation.z = 0; if (h) { h.grup.visible = true; h.poz('uyanis', 1.3); } sac(D.topak, d.x, d.y + 1.5, d.z, 50, { hiz: 6, r: 2, yay: 2, yuk: 7, boy: .8 }); nok(d.x, d.y + 2, d.z); E('patla', { boy: 2.6, renk: '#ffffff', n: 16 }); E('halka', { boy: 5, renk: '#e8fbff', yatik: true }); sars(6, .18); ses('dev_gelis', 1); ses('duman', 1); });
    if (t > 2.4) kez('haps', () => { if (h) h.poz('hapsir_hazir', 1.15); ses('nefes', 1, 1.1); }); if (t > 3.6) kez('hap', () => { if (h) h.poz('hapsir'); ses('hapsu', 1, .8); sars(5); S.halaKar = 2.2; });
    if (p >= 1) { if (KAMERA.cerceve) KAMERA.cerceve(null); if (h && h.pozAd !== 'hapsir') h.poz('dur'); }
  } };
  const GEC12 = { sure: 2.4, f(d, p) { kez('g12', () => { buyut(); if (h) { h.poz('tepin', 1.6); h.sis(.66); } }); d.yon = sar(d.yon + sar(0 - d.yon) * .08); if (p > .42) kez('g12b', () => { S.buzH = 1; sars(6, .18); ses('buz', 1, .7); ses('tasgul', 1); nok(d.x, d.y + .1, d.z); E('halka', { boy: 7, renk: '#c8f4ff', yatik: true, sure: .7 }); }); if (p > .8) kez('g12c', () => { if (h) h.poz('dinle'); }); } };
  const GEC23 = { sure: 2.6, f(d, p) { kez('g23', () => { buyut(); if (h) { h.poz('kalk'); h.sis(.33); } }); d.yon = sar(d.yon + sar(0 - d.yon) * .08); if (p > .45) { S.topH = 1; S.roH = .45 * sin((p - .45) * 22) * (1 - p) * 1.8; kez('g23b', () => { ses('sis', 1); ses('ruzgar', 1); }); if (Math.random() < 15 * ZAMAN.dt) sac(D.topak, d.x, d.y + .2, d.z, 1, { hiz: 3, r: 3, yuk: 5, boy: .4 }); } if (p >= 1) { S.topH = 0; S.ro = S.roH = 0; } } };
  const BIT = { sure: 1.9, f(d, p) { kez('bit', () => { buyut(); S.topH = 0; S.ro = S.roH = 0; if (S.isr) S.isr.bitir(true); if (h) { h.poz('hatirla', 1.9); h.sis(0); h.isikla(1); } nok(d.x, d.y + 2.4, d.z); E('sisCoz', { boy: 3 }); ses('sihir', 1); }); d.yon = sar(d.yon + sar(0 - d.yon) * .1); S.buzH = 0; if (p > .5) kez('bit2', () => { nok(d.x, d.y + 3, d.z); E('altin', { boy: 2.4, n: 26 }); }); if (p >= .97) { d.kirik.a.visible = d.topak.a.visible = d.kus.visible = d.sapka.visible = d.bukle.visible = d.yigin.visible = S.buz.visible = false; } } };

  DEV.tanim('karhan', { ad: 'Karhan', can: 1500, r: 2.4, boy: 5.4, hiz: 3.6, renk: '#a4caf5', muzik: 'dev_buz', serbest: true,
    sozler: { gelis: 'karhan_gel', ders: 'karhan_ders', zayif: 'karhan_zayif', evre2: 'karhan_2', evre3: 'karhan_3' },
    isit: () => ISI || (ISI = [sutunYap(false), sutunYap(true), buzYap(7)]),   // buz sütunları ve buz yeri: boyaları perde altında hazırlansın (ilk görünüşte 160 ms takılıyordu)
    kur, sahne, canlan, gez, gelis: GELIS, bitiris: BIT, dostluk: { sure: .05, f() { } },
    evreler: [
      { bit: .66, basla(d) { S.once = ''; if (h) h.sis(1); }, guncelle: evreOrtak, gecis: GEC12, saldirilar: [kosuYap(0, 1.75), TEPIN, FIRTINA] },
      { bit: .33, basla(d) { S.once = ''; S.buzH = 1; S.yar = 0; if (h) h.sis(.66); }, guncelle: evreOrtak, gecis: GEC23, saldirilar: [kosuYap(1, 1.6), kosuYap(2, 1.5), TEPIN, FIRTINA] },
      { bit: 0, basla(d) { S.once = ''; S.buzH = 1; S.yar = 0; S.topH = 0; if (h) { h.sis(.33); h.poz('dur'); } }, guncelle: evreOrtak, saldirilar: [TOP, TEPIN] }],
    /* zayıf an dışında kılıç: tınk, bir iki sis zerresi, azıcık pay; lokmanın sonunu yalnız zayıf anda alır */
    vuruldu(d, o) { if (window.DEVORTAK && DEVORTAK.buyu) DEVORTAK.buyu(d, o); const EL = d.tanim.evreler, TA = EL[d.evre - 1].bit * d.canMax, US = d.evre > 1 ? EL[d.evre - 2].bit * d.canMax : d.canMax; if (d.durum === 'zayif') { o.guc *= 1 + 1.5 * EMEK.k; if (S.zNo !== d.zayifSay) { S.zNo = d.zayifSay; S.zCan = d.can; } const kalan = d.can - max(TA, S.zCan - (US - TA) * (d.evre === 3 ? .38 : .66)); /* bir zayıf anda en çok üçte iki pay: her bölümde fikir iki kez (son bölümde üç kez) oynansın; zorlanana (yardım 2+) sınır yok */ if (S.yar < 2 && EMEK.k < .5 && S.zCan - TA > (US - TA) * (d.evre === 3 ? .5 : .7)) o.guc = kalan > 1 ? min(o.guc, kalan / d.zayifKat) : o.guc * .04; else if (d.can - o.guc * d.zayifKat < TA + .08 * (US - TA)) o.guc = max(.001, (d.can - TA - .005) / d.zayifKat); /* kıl payı kalan pay bir sonraki tura kalmasın */ d.ezik = max(d.ezik, .25); nok(d.x + (Math.random() - .5) * 2, d.y + 1.6, d.z + 1.4); E('sis', { boy: .5, n: 3, sure: .8 }); return true; } if (o.buyu) return true; o.guc = max(.001, min(o.guc, d.can - TA - (US - TA) * .4)); if (ZAMAN.t - (S.tinkT || 0) > .3) { S.tinkT = ZAMAN.t; nok(OYUNCU.x + (d.x - OYUNCU.x) * .4, d.y + 1.3, OYUNCU.z + (d.z - OYUNCU.z) * .4); E('tink', { boy: .6, renk: '#d8c8ff' }); ses('sek', .5, 1.2); } return true; },
    yardim(d, n) { S.yar = n; },
    bilgi() { return S ? { emek: +EMEK.k.toFixed(2), carpma: S.carpma, sekme: S.sekme, faz: S.faz, sutun: S.sutun.concat(S.buyuk).filter(diri).length, tosladi: S.seri } : {}; },
    bosalt(d) { if (S) { S.sutun.concat(S.buyuk).forEach(p => p && engelle(p, false)); if (S.isr) S.isr.bitir(true); if (S.imlec) S.imlec.bitir(true); if (S.el) S.el.bitir(); } if (KAMERA.genis) KAMERA.genis(null); MV.birak(d.sahneGrup); if (d.h) { d.h.olay = null; if (d.h.bosalt) d.h.bosalt(); } S = null; D = null; h = null; },
    /* çocuğun bilmesi gereken: sütunun önüne git, yön kilitlenince yana çık, oturunca vur */
    oto(d) {
      if (!S) return null; const s = d.s && d.s.ad, O = OYUNCU, u = hyp(O.x - d.x, O.z - d.z); if (d.durum === 'zayif') return { x: d.x, z: d.z, yakin: d.r + 1.1, vur: u < d.r + 2.2 };
      const nis = d.durum === 'saldiri' && s === 'top' && S.faz === 'nisan', kos = /kosu|top/.test(s || ''); if (kos && (d.durum === 'uyari' && d.kilitli || nis && S.ft < .42 || d.durum === 'saldiri' && !nis)) { const q = yan(2.8); return { x: q.x, z: q.z, siper: true }; }
      const p = S.hdf || sec(); if (p && (d.durum === 'gez' || kos)) { const q = onu(p); return { x: q.x, z: q.z, siper: kos }; } return null;
    } });
})();
