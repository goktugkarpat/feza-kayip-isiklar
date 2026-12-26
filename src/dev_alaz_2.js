/* Kızıl ejderha ALAZ'ın karşılaşması: "Işık toplarını geri vur" (PLAN §3.8). Beden: dev_alaz.js. Sahibi: s_alaz.
   1  Top tenisi: Alaz altın ışık topu üfler, halka kapanır, Feza vurur; Alaz kuyruğundaki güneş yelpazesiyle karşılar. Dizi dolunca topu ıskalar, top burnunda patlar.
   2  Havada: ikişer top yukarıdan iner, geri vurulan göğe uçar. Arada gökten geçer: gölgesinin yolundan çekil. Dizi dolunca döne döne yere konar.
   3  Koca top: Alaz üfler, Feza art arda vurup geri iter; yavrular minik toplarla yardım eder. Top burnunda patlar.
   Hepsinde sonuç aynı: başı terasa yaslanır (zayıf an). Lokma YALNIZ o sırada Feza'nın kılıcıyla eksilir; bir yığılmada lokmanın en çok %54'ü, yani lokma başına iki yığılma.
   d.h = beden (uyanis kullanır). Diyar kendi terasını ve ırmağını kurduysa devAlani.teras = true yazar; yoksa burada kurulur. */
(function () {
  'use strict';
  const ZR = () => !!(window.ZORLUK && ZORLUK.zorMu);   // zor (yetişkin) kipi: sayılar anında okunur, oyun ortasında değişebilir
  const V = (x, y, z) => new THREE.Vector3(x || 0, y || 0, z || 0), PI = Math.PI, kis = MV.kis, sn = Math.sin, cs = Math.cos, ara = (p, a, b) => kis((p - a) / (b - a), 0, 1), yum = (p, a, b) => { p = ara(p, a, b); return p * p * (3 - 2 * p); };
  const BOY = 1.15, GZ = -11.4, UCUS = 1.2, KOCA = 1.8, ALTIN = '#ffd45a', KREM = '#fff3c0', MOR = '#c79bff';   // beden ölçeği · bedenin yeri (alanın kuzeyi)
  const SIS = [.5, .33, .17];   // tam sis kızıl rengi örtüyor: Alaz ilk evrede de kızıl tanınsın
  const P = { x: 0, y: 0, z: 0 }, va = V(), vb = V(), uT = { value: 0 }, KUTU = { tur: 'daire', x: 0, z: 0, r: 1 };
  let D = null, S = null, h = null;
  const nok = (x, y, z) => { P.x = x; P.y = y; P.z = z; return P; }, E = (ad, v, o) => { if (window.EFEKT && EFEKT[ad]) EFEKT[ad](v, o); }, ses = (a, o) => SAVAS.ses(a, o), it = (p, s) => { if (KAMERA.it) KAMERA.it(p, s); };
  const isaret = o => window.ISARET ? ISARET.goster(Object.assign({ y: S.y0 }, o)) : null, sil = i => { if (i) i.bitir(true); return null; }, EV = () => D ? D.evre : 1;
  const nota = i => { if (window.SES && SES.nota) SES.nota(i, { guc: .9 }); };
  /* poz: aynı pozu yeniden başlatmaz */
  const poz = (ad, sure) => { if (h.pozAdi !== ad) h.poz(ad, sure); };
  /* bedenin yerelinde hedef (dünya noktasından) */
  const yerel = (x, y, z) => { vb.set((x - S.kx) / BOY, (y - S.y0 - S.ky) / BOY, (z - S.kz) / BOY); return vb; };

  /* ================= görünüşler ================= */
  const TOP_DESEN = 'float f0=gr(p.xy*2.2+p.z*1.6+uT*1.1), f=gr(p.zy*2.6+f0*2.4-uT*1.4)*.55+gr(p.xz*3.6+f0*3.+uT*.8)*.45; c=mix(R(255.,132.,20.),R(255.,206.,70.),ks(.42,f)); c=mix(c,R(255.,248.,196.),smoothstep(.50,.66,f)); c=mix(c,vec3(1.,.97,.80),uH*.22); duz=.9; isl=0.;';
  function halo() { // topun çevresinde dönen güneş ışınları (hep kameraya bakar)
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uT, k: { value: 1 } }, vertexShader: 'varying vec2 u; void main(){ u=uv*2.-1.; vec4 m=modelViewMatrix*vec4(0.,0.,0.,1.); float s=length(modelMatrix[0].xyz); m.xy+=position.xy*s*4.6; gl_Position=projectionMatrix*m; }',
      fragmentShader: 'varying vec2 u; uniform float uT,k; void main(){ float r=length(u), a=atan(u.x,u.y); float i=.55+.45*sin(a*9.+uT*1.7)*sin(a*5.-uT*2.3); float g=smoothstep(1.,.40,r)*.42+smoothstep(.98,.42,r+.22*(1.-i))*.36; vec3 c=mix(vec3(1.,.50,.10),vec3(1.,.86,.42),smoothstep(1.,.4,r)); gl_FragColor=vec4(c*g*k,1.); }' });
    const a = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), m); a.frustumCulled = false; a.renderOrder = 4; return a;
  }
  function topYap() { const m = MV.boya({ u: { uT, uH: { value: 0 } }, desen: TOP_DESEN }), a = new THREE.Mesh(new THREE.SphereGeometry(1, MV.pc ? 28 : 20, MV.pc ? 20 : 14), m); m.userData.u.uT = uT; MV.konturEkle(a, 3); a.children.forEach(k => { k.frustumCulled = false; }); a.halo = halo(); a.add(a.halo); a.visible = false; a.frustumCulled = false; return a; }
  /* ağızdan yere uzanan ışık: yerel +z boyunca 0..1 */
  function huzmeYap() {
    const g = new THREE.CylinderGeometry(1, .14, 1, 22, 8, true); g.rotateX(PI / 2); g.translate(0, 0, .5);
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { uT, k: { value: 0 } }, vertexShader: 'varying vec3 q; varying vec2 u; uniform float uT; void main(){ q=position; u=uv; vec3 s=position; s.xy*=1.+.08*sin(s.z*8.-uT*14.)*s.z; gl_Position=projectionMatrix*modelViewMatrix*vec4(s,1.); }',
      fragmentShader: `varying vec3 q; varying vec2 u; uniform float uT,k; ${MV.GLSL} void main(){ float n=gr(vec2(u.x*8.,q.z*2.4-uT*5.))*.6+gr(vec2(u.x*22.,q.z*5.-uT*9.))*.4; float al=(.42+.5*smoothstep(.35,.7,n))*smoothstep(1.,.72,q.z)*k; vec3 c=mix(R(255.,186.,54.),R(255.,250.,206.),smoothstep(.40,.72,n+.25*(1.-q.z))); gl_FragColor=vec4(c,al*.86);
      #include <colorspace_fragment>
      }` }), a = new THREE.Mesh(g, m); a.visible = false; a.frustumCulled = false; a.renderOrder = 5; return a;
  }
  /* yerdeki kanat gölgesi: yumuşak kenarlı ejderha biçimi */
  function golgeYap() {
    const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'), n = (a, b) => [128 + a * 110, 128 + b * 110]; x.fillStyle = '#fff'; x.filter = 'blur(3px)'; x.beginPath();
    const yarim = k => { const M = (a, b) => x.lineTo(...n(a * k, b)), Q = (a, b, u, v) => x.quadraticCurveTo(...n(a * k, b), ...n(u * k, v)); x.moveTo(...n(0, .98)); Q(.03, .7, .09, .42); Q(.13, .22, .15, .12); Q(.24, .22, .30, .40); Q(.38, .16, .56, .32); Q(.62, .04, .80, .14); Q(.84, -.10, .98, -.12); Q(.80, -.42, .52, -.44); Q(.30, -.38, .13, -.22); Q(.08, -.42, .07, -.56); Q(.17, -.62, .15, -.76); M(.24, -.62); M(.13, -.86); Q(.08, -.98, 0, -.98); };
    yarim(1); x.closePath(); yarim(-1); x.closePath(); x.fill();
    const t = new THREE.CanvasTexture(c), m = new THREE.MeshBasicMaterial({ color: '#5a1f4a', alphaMap: t, transparent: true, opacity: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }), a = new THREE.Mesh(new THREE.PlaneGeometry(2, 2).rotateX(-PI / 2), m); a.visible = false; a.frustumCulled = false; a.renderOrder = 1; a.doku = t; return a;   // ekranda yukarısı (kuzey) = biçimin başı
  }
  const golge = (x, z, b, yon, k) => { const g = S.golge; g.visible = k > .01; g.material.opacity = k; g.position.set(x, S.y0 + .07, z); g.rotation.y = yon; g.scale.setScalar(b); };
  const IRMAK = 'float n1=gr(p.xz*.55+vec2(uT*.22,uT*.05)), n2=gr(p.xz*1.3-vec2(uT*.35,-uT*.05)+n1*1.5); c=mix(R(255.,168.,40.),R(255.,214.,92.),smoothstep(.25,.65,n2)); c=mix(c,R(255.,248.,196.),ks(.70,n2)*.9); float ke=min(vU.y,1.-vU.y); c=mix(R(255.,244.,190.),c,ks(.07+.03*n1,ke)); duz=.9; isl=0.;';
  function sahneKur(d) {
    const G = S.dunya = new THREE.Group(), L = [], R = MV.rasgele(81), da = window.BOLUM && BOLUM.simdi && BOLUM.simdi.tanim.devAlani; G.position.set(d.alan.x, S.y0, d.alan.z); d.sahneGrup.add(G);
    const duz = !window.BOLUM || !BOLUM.simdi || BOLUM.simdi.ad !== 'vadi' || BOLUM.simdi.tanim.yedek; if (!(da && da.teras)) {
      if (duz) { /* altın ırmak: alanla teras arasında kavisli akar */
      const N = 40, p = [], u = [], ix = []; for (let i = 0; i <= N; i++) { const a = PI + (i / N - .5) * 2.7, r0 = 8.55 + .16 * sn(i * .9), r1 = 10.3 + .25 * sn(i * .7 + 1) + 1.6 * Math.pow(Math.abs(i / N - .5) * 2, 3); p.push(sn(a) * r0, .05, cs(a) * r0, sn(a) * r1, .05, cs(a) * r1); u.push(i / N, 0, i / N, 1); if (i < N) { const k = i * 2; ix.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); } }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setIndex(ix); g.computeVertexNormals(); const m = MV.boya({ u: { uT }, desen: IRMAK, cift: true }); m.userData.u.uT = uT; m.polygonOffset = true; m.polygonOffsetFactor = -2; m.polygonOffsetUnits = -2; G.add(new THREE.Mesh(g, m)); }
      /* Alaz'ın terası: alçak, geniş kaya basamakları */
      [[0, -15.4, 6.4, 5.2], [-6.6, -14.6, 3.6, 3.6], [6.6, -14.6, 3.6, 3.6], [-3.4, -19, 4.4, 3.2], [3.6, -19, 4.4, 3.2]].forEach(([x, z, a, b], i) => L.push({ g: SEKIL.tas(1, i + 21, { n: 9 }), konum: [x, -.95 + i * .03, z], olcek: [a, 1.05, b], donme: [0, i * 1.3, 0], renk: ['#7a3f5f', '#a8586a', '#c98074'], tur: 'tas' }));
      for (let i = 0; i < 9; i++) { const s = i % 2 ? 1 : -1, x = s * (9.3 + R() * 2.5), z = -7.5 - R() * 9; L.push({ g: SEKIL.tas(.5 + R() * .5, i + 40, { n: 7 }), konum: [x, .05, z], donme: [0, R() * 6, 0], renk: ['#7a3f5f', '#c47a78'], tur: 'tas' }); }
    }
    /* iki yuva: örme dallar, renkli yumurtalar */
    for (const s of [1, -1]) { const X = s < 0 ? -8.2 : 8.3, Z = s < 0 ? -4.4 : -3.4, B = []; for (let k = 0; k < 3; k++) for (let i = 0; i < 9; i++) { const a = i / 9 * 2 * PI + k * .35, r = 1.18 + k * .10, b = a + .95; B.push({ g: SEKIL.boru([[sn(a) * r, .12 + k * .22, cs(a) * r], [sn((a + b) / 2) * (r + .14), .20 + k * .22, cs((a + b) / 2) * (r + .14)], [sn(b) * r, .14 + k * .22, cs(b) * r]], .15, .09, { seg: 4, kes: 5 }), konum: [X, 0, Z], renk: [['#8f5a48', '#c9a070'], ['#a8744f', '#e0bb84'], ['#7f4d48', '#b98a60']][i % 3], tur: 'tahta', cizgi: .7 }); } B.push({ g: SEKIL.top(1, { seg: 12 }), konum: [X, .18, Z], olcek: [1.1, .22, 1.1], renk: '#e8c78e', tur: 'boya', cizgi: 0 });
      if (s > 0) B.push(yumurta(X + .1, .62, Z - .55, '#8fe0d0', .15)); L.push(...B); }
    G.add(SEKIL.ag(L, { kalin: 3 })); S.yum = SEKIL.ag([yumurta(0, .42, 0, '#ff9a8a', 0)], { kalin: 3 }); S.yumY = [-8.0, .28, -5.0]; S.yum.position.set(...S.yumY); G.add(S.yum);
    yavrular(d);
  }
  const yumurta = (x, y, z, r, e) => ({ g: SEKIL.tombul([[0, 0], [.25, .05], [.36, .28], [.31, .56], [.16, .78], [0, .86]], 14), konum: [x, y - .42, z], donme: [0, 0, e], renk: [r, KREM], tur: 'parlak' });
  /* yuvadaki yavrular: tenis seyircisi gibi topu izler, 3. evrede minik top atar */
  function yavrular(d) {
    const t = window.DUSMAN && DUSMAN.tanimi && DUSMAN.tanimi('yavruejder'); if (!t || !t.kur) return;
    [[-7.9, .42, -3.8], [8.2, .42, -2.9], [-8.8, .40, -4.4]].slice(0, MV.pc ? 3 : 2).forEach((q, i) => { try { const f = { grup: new THREE.Group(), tanim: t, rnd: d.rnd, _bek: {}, hedef: {}, tur: 'yavruejder', r: .5, boy: 1.1, olcek: 1 }; t.kur(f); const g = f.grup; if (f.kk && f.kk.grup && !f.kk.grup.parent) g.add(f.kk.grup); if (f.kk && f.kk.u && f.kk.u.uBuyu) f.kk.u.uBuyu.value = 0; g.position.set(q[0], q[1], q[2]); g.scale.setScalar(i === 2 ? .86 : 1.05); S.dunya.add(g); S.yavru.push({ g, y: q[1], x: d.alan.x + q[0], z: d.alan.z + q[2], yon: 0, zip: 0, f }); } catch (e) { KAYIP.hata('alaz yavru', e); } });
  }

  /* ================= toplar ================= */
  function topAl(tip) { const o = S.toplar.find(t => !t.var); if (!o) return null; o.var = true; o.tip = tip; o.t = 0; o.son = false; o.vuruldu = null; o.g.visible = true; o.kr = 0; o.hS = -1; o.kosan = false; return o; }
  function topBirak(o) { if (!o.var) return; o.var = false; o.g.visible = false; o.isr = sil(o.isr); if (window.EFEKT) { if (EFEKT.izBitir) EFEKT.izBitir('alazTop' + o.no); if (EFEKT.golge) EFEKT.golge('alazTop' + o.no, o.x, o.z, 0); } }
  function hepsi() { S.toplar.forEach(topBirak); S.dizi = null; if (S.koca) kocaBirak(); }
  const HIZ = () => [5.6, 6.0, 6.4][EV() - 1] * S.hizK / ZORLUK.uyari();
  /* topun ineceği yer: Feza'dan birkaç adım ötede, alanın rahat bölümünde */
  function inis(uzak, yan) { const a = D.alan, o = OYUNCU; let x, z, k = 0; do { const q = yan !== undefined && k < 4 ? yan * (1.2 + D.rnd() * .7) : D.rnd() * 2 * PI, u = uzak * (.7 + .3 * D.rnd()); x = o.x + sn(q) * u; z = o.z + cs(q) * u * .8; } while (++k < 14 && (Math.hypot(x - a.x, z - a.z) > 5.8 || z < a.z - 1.4 || z > a.z + 5)); if (k >= 14) { x = a.x + kis(o.x - a.x, -4, 4); z = kis(o.z - 1, a.z - 1.4, a.z + 7); } return { x, z }; }
  function gonder(o, bas, hd, hiz, enAz) { o.d = 'gelen'; o.t = 0; o.x0 = o.x = bas.x; o.y0 = o.y = bas.y; o.z0 = o.z = bas.z; o.x1 = hd.x; o.z1 = hd.z; o.y1 = S.y0 + .95; o.sn = Math.max(enAz || 1.0, Math.hypot(hd.x - bas.x, hd.z - bas.z) / hiz); o.vuruldu = null; o.hS = -1; o.isr = sil(o.isr); o.isr = isaret({ tur: 'halka', x: hd.x, z: hd.z, r: 2.6, en: .3, anlam: 'git' }); }
  function vurdu(o, dost) { // top geri gidiyor
    const T = S.dizi; o.isr = sil(o.isr); o.d = 'giden'; o.t = 0; o.x0 = o.x; o.y0 = o.y; o.z0 = o.z; S.vurus++; if (T) { T.n++; S.enUzun = Math.max(S.enUzun, T.n); } o.son = !!T && T.n >= T.gerek; o.sn = EV() === 2 ? .62 : o.son ? .60 : .54; o.karsi = false;
    const n = T ? T.n : 1; it(o.son ? 5 : 3, .14); ses('vurAhsap', { guc: 1, hiz: 1 + .1 * n }); ses('vurAgir', { guc: .5, hiz: 1.05 + .08 * n }); nota(n * 2); nok(o.x, o.y, o.z); E('patla', P, { tur: 'yildiz', boy: .85, n: 10, renk: ALTIN }); E('halka', P, { boy: 1.4, renk: '#ffffff' }); D.basardi(); if (!dost) S.ilk = true; zipla();
  }
  const zipla = () => S.yavru.forEach((y, i) => { y.zip = .5 + i * .06; });
  function kacti(o) { // yere düştü: sıcak ışık sıçrar
    nok(o.x1, S.y0 + .15, o.z1); E('patla', P, { tur: 'isik', boy: 1.6, n: 16, renk: ALTIN }); E('halka', P, { boy: 2.4, renk: '#ffb84a', yatik: true, sure: .4 }); ses('patla', { guc: .6, hiz: 1.3 }); KUTU.x = o.x1; KUTU.z = o.z1; KUTU.r = S.pay ? 1.6 : 2.2; D.vurKutu({ bicim: KUTU, itme: 1.1, guc: 1 }); S.kacan++; D.tokezledi(); const T = S.dizi; if (T) { T.kac++; if (o.tip === 'ana') { T.d = 'yeniden'; T.t = 0; } } topBirak(o);
  }
  /* Hala: uzakta kalan topa kepçesiyle yetişir (ilk kaçıştan sonra, 20 sn'de bir) */
  function halaBak(o) {
    const Y = window.YOLDAS && YOLDAS.simdi; if (!Y || KAYIP.bayrak.yoldassiz || !S.ilk || S.halaT > ZAMAN.t || !S.kacan || o.kosan) return; if (Math.hypot(OYUNCU.x - o.x1, OYUNCU.z - o.z1) < 2.6 || OYUNCU.durum === 'dusuk') return;
    o.kosan = true; S.halaT = ZAMAN.t + (ZR() ? 45 : 20) - 4 * D.yardimDuzey; if (YOLDAS.emir) YOLDAS.emir('git', { x: o.x1 + .7, z: o.z1 + .5, hiz: 13, sure: .8 });
  }
  function topAdim(o, dt) {
    if (!o.var) return; o.t += dt; const k = Math.min(1, o.t / o.sn), T = S.dizi, isi = T ? kis(T.n / Math.max(3, T.gerek), 0, 1) : .2; let r = o.tip === 'mini' ? .34 : .58 + .14 * isi;
    if (o.d === 'gelen') {
      o.x = o.x0 + (o.x1 - o.x0) * k; o.z = o.z0 + (o.z1 - o.z0) * k; o.y = o.y0 + (o.y1 - o.y0) * k * k + 1.0 * 4 * k * (1 - k); r *= Math.min(1, .35 + o.t * 3); if (o.isr) o.isr.r = 2.6 - 1.7 * k;
      const kalan = o.sn - o.t, vr = OYUNCU.vurus || OYUNCU.yetenekte, u = Math.hypot(OYUNCU.x - o.x, OYUNCU.z - o.z); if (kalan < .30) r *= 1 + .16 * sn(o.t * 30); if (k > .55) halaBak(o);
      if (vr && vr !== o.vuruldu && kalan < .60 + S.pay && u < 2.35 + S.pay && vr.t >= (vr.vurAn || .1) * .8) { o.vuruldu = vr; if (u > .5) OYUNCU.yon = Math.atan2(o.x - OYUNCU.x, o.z - OYUNCU.z); vurdu(o); }
      else if (o.t > o.sn) { if (o.kosan) { ses('sek', { guc: 1 }); E('tink', nok(o.x, o.y, o.z)); vurdu(o, true); } else { o.y -= (o.t - o.sn) * 4; if (o.t > o.sn + .22 + S.pay * .5) kacti(o); } }
    } else if (o.d === 'giden') {
      if (EV() === 2) h.nokta(o.son ? 'agiz' : 'gogus', va); else if (o.son) h.nokta('agiz', va); else { /* güneş yelpazesi karşılar: değme .14 sn */ if (!o.karsi && o.sn - o.t < .15) { o.karsi = true; h.poz('karsilaVur'); } h.nokta('kuyruk', va); }
      if (o.son && EV() !== 2 && !o.karsi && k > .35) { o.karsi = true; h.poz('karsilaVur'); }   // boşa savurur
      o.x = o.x0 + (va.x - o.x0) * k; o.z = o.z0 + (va.z - o.z0) * k; o.y = o.y0 + (va.y - o.y0) * k + .6 * 4 * k * (1 - k);
      if (k >= 1) {
        if (EV() === 2) { const son = o.son; topBirak(o); son ? bum() : gidik(va); return; } if (o.son) { topBirak(o); bum(); return; }
        ses('vurAhsap', { guc: .9, hiz: .75 + .1 * T.n }); nota(T.n * 2 + 1); nok(o.x, o.y, o.z); E('patla', P, { tur: 'isik', boy: .9, n: 8, renk: KREM }); it(2, .1); gonder(o, P, inis([1.4, 2, 2.2][EV() - 1]), HIZ() * Math.pow(1.11, T.n));
      }
    } else if (o.d === 'mini') { const q = S.koca; if (!q) { topBirak(o); return; } o.x = o.x0 + (q.x - o.x0) * k; o.z = o.z0 + (q.z - o.z0) * k; o.y = o.y0 + (S.y0 + 2 - o.y0) * k + 1.6 * 4 * k * (1 - k); if (k >= 1) { q.hiz -= 1.5; q.ez = .3; ses('boing', { guc: .5, hiz: 1.5 }); E('kivilcim', nok(o.x, o.y, o.z), { boy: .8, n: 8, renk: ALTIN }); topBirak(o); return; } }
    const g = o.g; g.position.set(o.x, o.y, o.z); g.scale.setScalar(r); g.rotation.x += dt * 6; g.rotation.z += dt * 2; g.material.userData.u.uH.value = isi;
    if (window.EFEKT) { if (EFEKT.iz) EFEKT.iz('alazTop' + o.no, nok(o.x, o.y, o.z), { renk: isi > .6 ? KREM : '#ffb43a', boy: r * .7, sure: .32, tur: 'isik', piril: 1 }); if (EFEKT.golge) EFEKT.golge('alazTop' + o.no, o.x, o.z, r); }
  }
  /* havadaki Alaz'ın karnına değen top: gıdıklanır */
  function gidik(v) { ses('vurYumusak', { guc: 1, hiz: 1.3 }); ses('gulme', { guc: .4, hiz: .7 }); E('patla', v, { tur: 'isik', boy: 1.5, n: 14, renk: ALTIN }); sisSac(v, 1.1); h.vuruldu(1.6); S.gidik = .8; }
  /* üstünden mor sis tozu dağılır */
  function sisSac(v, b) { E('puf', v, { renk: MOR, boy: b || .9 }); E('kivilcim', v, { n: 5, boy: (b || .9) * .9, renk: '#ecd6ff' }); }
  function bum() { // top burnunda patladı: ışık yağmuru, başı döner
    hepsi(); const a = h.nokta('agiz', va); it(6, .18); ses('patla', { guc: 1 }); ses('vurAgir', { guc: 1, hiz: .8 }); E('patla', a, { tur: 'isik', boy: 2.6, n: 24, renk: ALTIN }); E('patla', a, { tur: 'yildiz', boy: 2.1, n: 14, renk: KREM }); E('halka', a, { boy: 3.4, renk: KREM }); sisSac(a, 2); h.vuruldu(3); zipla(); yigil();
  }
  function yigil() {
    const sure = EV() === 2 ? 6.3 : 5.7; S.lokma = 0; S.kondu = false; S.dusT = 0; S.sonYig = 0; if (S.havada) { S.havada = false; S.hx = kis(S.kx - D.alan.x, -1.5, 1.5); h.poz('inis'); } else { h.poz('sersem'); }
    D.x = D.alan.x + S.hx; D.z = D.alan.z + GZ + 6.2; D.r = 1.7; D.boy = 3.6; D.nisansiz = false; D.zayif(sure, { kat: 2 }); D.dokunulmaz = true; if (S.yigSay++ < 1 && !DEV.sozZayif && window.ANLATICI && ANLATICI.soyle) ANLATICI.soyle('alaz_zayif', { oncelik: 1 });
  }
  /* lokmadan pay düşür */
  function azalt(pay) { const ev = D.tanim.evreler[D.evre - 1], taban = ev.bit * D.canMax; D.can = Math.max(taban, D.can - pay * D.canMax / 3); if (D.can <= taban + .5) { D.can = taban; D.evreBitir(); } }

  /* ================= 3. evre: koca top ================= */
  function kocaKur() {
    const o = S.koca = { x: D.alan.x, z: D.alan.z - 3.4, r: .4, t: 0, hiz: 0, say: 0, ez: 0, pufT: 1.6, puf: 0, boy: KOCA * (1 + .1 * Math.min(1, S.diziNo - 1)) }; S.kocaTop.visible = true;
    o.v = SAVAS.ekle({ takim: 'dusman', x: o.x, z: o.z, y: S.y0, r: 1.6, govdeR: 1.5, boy: 3, can: 99, canMax: 99, sabit: true, cubuksuz: true, ses: 'vurAhsap', renkVur: '#fff3a0', vurul(q) { if (q.yoldas || o.bitti) return false; q.guc = 0; o.v.can = 99; o.say++; o.sonV = o.t; o.hiz = Math.max(-4.4, o.hiz - (q.agir ? 3.5 : 2.35) * S.itK * (1.05 + Math.min(1.3, o.say * .07))); o.ez = .34; S.vurus++; S.ilk = true; ses('vurAgir', { guc: .6, hiz: 1 + .035 * o.say }); nota(o.say); E('kivilcim', nok(o.x, S.y0 + 1.6, o.z + 1.4), { boy: 1, n: 8, renk: KREM }); if (o.say % 4 === 3) miniAt(); return true; } });
    if (window.ISARET && ISARET.el && !S.kocaEl) { S.kocaEl = true; ISARET.el(o.x, D.alan.z + 2.4, { tur: 'vur', y: S.y0 + 1.2, sure: 3.5 }); } ses('isik', { guc: 1, hiz: .7 }); D.dokunulmaz = true;
  }
  function miniAt() { const y = S.yavru[(S.miniNo = (S.miniNo || 0) + 1) % Math.max(1, S.yavru.length)], o = y && topAl('mini'); if (!o) return; y.zip = .6; o.d = 'mini'; o.sn = .6; o.x0 = o.x = y.x; o.z0 = o.z = y.z; o.y0 = o.y = S.y0 + 1.4; ses('zipla', { guc: .6, hiz: 1.5 }); }
  function kocaBirak() { const o = S.koca; if (!o) return; o.bitti = true; SAVAS.cikar(o.v); S.koca = null; S.kocaTop.visible = false; if (window.EFEKT && EFEKT.golge) EFEKT.golge('alazKoca', o.x, o.z, 0); }
  function kocaAdim(dt) {
    const o = S.koca; if (!o) return; o.t += dt; o.r += (o.boy - o.r) * Math.min(1, dt * 2.6); const geri = D.alan.z - 4.4, on = D.alan.z + 5.2;
    /* Alaz ara sıra yanaklarını şişirip daha güçlü üfler */ o.pufT -= dt; if (o.pufT < 0) { o.pufT = ZR() ? 2.2 : 2.7; o.puf = .7; o.hiz += (ZR() ? 1.7 : 1.5) * S.ufK; ses('puf', { guc: .8, hiz: .7 }); } o.puf = Math.max(0, o.puf - dt);
    if (o.t < 1) { o.z = D.alan.z - 3.4 + 3.6 * yum(o.t, 0, 1); o.hiz = 0; } else { o.hiz += (.95 * S.ufK - o.hiz) * Math.min(1, dt * 4); o.z += o.hiz * dt; } o.x += (D.alan.x + kis(OYUNCU.x - D.alan.x, -2, 2) - o.x) * Math.min(1, dt * .5);
    o.v.x = o.x; o.v.z = o.z; o.ez = Math.max(0, o.ez - dt * 2.2); const g = S.kocaTop, e = o.ez * sn(o.ez * 34) * .5, y = S.y0 + o.r + .08 + .08 * Math.abs(sn(o.t * 5)); g.position.set(o.x, y, o.z); g.scale.set(o.r * (1 + e), o.r * (1 + e * .6), o.r * (1 - e)); g.rotation.x += dt * (o.hiz * 1.1 + .5); g.material.userData.u.uH.value = kis((D.alan.z + 1 - o.z) / 5, 0, 1); if (window.EFEKT && EFEKT.golge) EFEKT.golge('alazKoca', o.x, o.z, o.r * 1.05);
    if (Math.floor(o.t * 9) !== Math.floor((o.t - dt) * 9)) E('kivilcim', nok(o.x + (D.rnd() - .5) * 2.4, y + 1, o.z), { boy: 1, n: 2, renk: ALTIN });
    if (o.t > 1.2 && o.z < geri) { kocaBirak(); bum(); }
    else if (o.z > on) { const x = o.x, z = o.z; kocaBirak(); E('patla', nok(x, S.y0 + .8, z), { tur: 'isik', boy: 2.6, n: 22, renk: ALTIN }); E('halka', P, { boy: 3.6, renk: '#ffb84a', yatik: true, sure: .5 }); ses('patla', { guc: .9 }); KUTU.x = x; KUTU.z = z; KUTU.r = 3.4; D.vurKutu({ bicim: KUTU, itme: 2.4, guc: 1.5 }); S.kacan++; D.tokezledi(); if (S.dizi) { S.dizi.d = 'soluk'; S.dizi.t = -1; S.gulme = 1; } }
  }

  /* ================= hareketler ================= */
  function araya(d) { const L = [['pati', 'kanat'], ['golge'], ['supur', 'pati']][d.evre - 1]; d.siradaki(L[S.araNo++ % L.length]); }
  const TENIS = { ad: 'tenis', menzil: [0, 99], uyari: 1.0, sure: 999, acik: .3, bekle: 0, don: 0, agirlik: 3, jetonsuz: true,
    basla() { S.nefes = 1; h.poz(EV() === 2 ? 'ucus' : 'saldiri1h'); ses('nefes', { guc: .8 }); }, uyar(d, p) { S.nefesP = p; },
    yap(d, p, dt) {
      const ev = d.evre; if (d.ilk) { S.diziNo++; const g = [[2, 2, 3], [2, 3, 3], [1, 1, 1]][ev - 1][Math.min(2, S.diziNo - 1)] + (ev < 3 ? kis(ZORLUK.kademe - 1, 0, 2) + (ZR() ? 1 : 0) : 0); S.dizi = { n: Math.min(S.kalan, 2, Math.min(S.enCok, g) - 1), gerek: Math.min(S.enCok, g), d: ev === 3 ? 'koca' : 'ufle', t: 0, kac: 0, top: 0 }; S.kalan = 0; }
      const T = S.dizi; if (!T) { d.erken = true; return; } T.t += dt;
      if (ev === 1) {
        if (T.d === 'yeniden' && T.kac >= 2 && T.t > .6) { S.kalan = T.n; hepsi(); araya(d); d.erken = true; return; }
        if (T.d === 'yeniden') { if (T.t < .75) { S.gulme = .2; } else poz('saldiri1h'); if (T.t > 1.6) { T.d = 'ufle'; T.t = 0; } }
        if (T.d === 'ufle') { poz('saldiri1'); if (T.t > .12) { const o = topAl('ana'); if (!o) return; T.d = 'oyun'; T.t = 0; const y = S.ilk ? inis(1.4) : { x: OYUNCU.x, z: kis(OYUNCU.z, d.alan.z - .5, d.alan.z + 6.8) }; gonder(o, h.nokta('agiz', va), y, HIZ()); ses('ates', { guc: .8, hiz: 1.2 }); ders(d, y); } }
        else if (T.d === 'oyun') { if (h.pozAdi === 'saldiri1' && T.t > .4 || h.pozAdi === 'karsilaVur' && h.pozT > .6) h.poz('karsila'); }
      } else if (ev === 2) { // ikişer top, art arda
        if (T.d === 'ufle') { if (T.top < 2) { if (T.t > T.top * (1.2 + .25 * d.yardimDuzey)) { const o = topAl('cift'); if (o) { const yan = T.top ? T.yan : (T.yan = OYUNCU.x > d.alan.x ? -1 : 1), y = T.top ? inis(1.8, -yan) : inis(1.3, yan); gonder(o, h.nokta('agiz', va), y, HIZ(), 1.35); ses('ates', { guc: .8, hiz: 1.2 + .1 * T.top }); S.tukur = .3; } T.top++; } } else if (!S.toplar.some(q => q.var)) { T.tur = (T.tur || 0) + 1; if (T.tur >= 3) { S.kalan = T.n; araya(d); d.erken = true; return; } T.d = 'soluk'; T.t = 0; } }
        else if (T.d === 'soluk') { S.nefes = 1; S.nefesP = ara(T.t, .2, 1); if (T.t > 1.05) { T.d = 'ufle'; T.t = 0; T.top = 0; } }
      } else { if (T.d === 'soluk') { if (T.t > 0) poz('saldiri1h'); if (T.t > 1) { T.d = 'koca'; T.t = 0; } } else if (T.d === 'koca') { poz('saldiri1'); if (T.t > .1) { T.d = 'it'; kocaKur(); } } }
    }, bitir() { hepsi(); S.nefes = 0; } };
  function ders(d, y) { if (!S.ilk) d.ders('ders', { soz: 'alaz_ders', el: { x: y.x, z: y.z }, tur: 'vur', sn: 5, anlik: true, ok: () => S.ilk }); }

  /* Pati: yavru kedi gibi poposunu sallar, öne hoplayıp patisini basar; sonra patisinin altına bakar */
  const PATI = { ad: 'pati', menzil: [0, 99], uyari: 1.25, sure: .3, acik: 1.7, sonra: 'tenis', bekle: 0, agirlik: 0, jetonsuz: true, don: 0, kosul: () => false, isaret: d => ({ tur: 'daire', r: 2.2, y: S.y0, x: d.hedef.x, z: d.hedef.z }),
    basla(d) { S.el = d.hedef.x < d.alan.x ? 'elR' : 'elL'; S.vurSay = 0; h.poz('dinle'); ses('homur', { guc: .5, hiz: 1.4 }); },
    uyar(d, p) { const nz = Math.min(d.nisan.z, d.alan.z + 6.4); d.nisan.z = nz; if (d._isr) { d._isr.x = d.nisan.x; d._isr.z = nz; } h.hedef('bas', { x: 0, y: 3.5 + .5 * ara(p, .75, 1), z: 5.3 }); S.hz = GZ + (nz - d.alan.z - 7.6 - GZ) * yum(p, .7, 1); S.hx = (d.nisan.x - d.alan.x) * .55 * yum(p, .3, 1); h.hedef('kal', { x: sn(h.t2 * 13) * .32 * (1 - ara(p, .7, .8)), y: .35, z: 0 }); h.hedef('gov', { x: 0, y: -1.1 * (1 - ara(p, .75, 1)), z: -.2 + ara(p, .75, 1) }); if (p > .6) h.hedef(S.el, yerel(d.nisan.x, S.y0 + 5, d.nisan.z)); },
    yap(d, p) { h.hedef('kal', null); h.hedef('gov', { x: 0, y: -.9, z: 1.2 }); h.hedef(S.el, yerel(d.nisan.x, S.y0 + .45, d.nisan.z)); S.hizli = 1; if (!d.vurdu && p > .6) { d.vurdu = true; d.sarsinti(6); KUTU.x = d.nisan.x; KUTU.z = d.nisan.z; KUTU.r = 2.2; const n = d.vurKutu({ bicim: KUTU, itme: 1.8, guc: 1 }); S.patiTut = n > 0; nok(d.nisan.x, S.y0 + .15, d.nisan.z); E('toz', P, { n: 14, boy: .8 }); E('halka', P, { boy: 2.6, renk: '#ffe0b0', yatik: true }); ses('vurAgir', { guc: 1, hiz: .7 }); d.x = d.nisan.x; d.z = d.nisan.z; d.r = 1; d.boy = 1; d.dokunulmaz = false; d.nisansiz = false; } },
    acikta(d, p) { h.hedef('gov', { x: 0, y: -1.0, z: 1.0 }); h.hedef(S.el, yerel(d.nisan.x, S.y0 + .45 + .8 * yum(p, .25, .5), d.nisan.z)); h.hedef('bas', yerel(d.nisan.x * .6 + S.kx * .4, S.y0 + 4.6 - .9 * yum(p, .25, .5), d.nisan.z - 3.4)); h.bak(d.nisan.x, S.y0, d.nisan.z); },
    bitir(d) { h.bak(null); h.poz('dinle'); S.hx = 0; S.hz = GZ; yukari(d); } };
  /* Kanat çırpışı: geniş oklar; kalırsan yuvarlanıp geri gidersin */
  const KANAT = { ad: 'kanat', menzil: [0, 99], uyari: 1.35, sure: .8, acik: .7, sonra: 'tenis', bekle: 0, jetonsuz: true, don: 0, kosul: () => false, isaret: d => ({ tur: 'cizgi', x: d.alan.x + S.serit, z: d.alan.z - 8, boy: 15.5, en: 7, yon: 0, y: S.y0, sabit: true }),
    basla(d) { S.serit = kis(d.hedef.x - d.alan.x, -3.4, 3.4); h.poz('saldiri2h'); ses('ruzgar', { guc: .7 }); }, uyar(d) { if (d._isr) { d._isr.x = d.alan.x + S.serit; d._isr.z = d.alan.z - 8; d._isr.yon = 0; } },
    yap(d, p) { if (d.ilk) { h.poz('saldiri2'); ses('kanat', { guc: 1 }); ses('ruzgar', { guc: 1 }); d.sarsinti(4); } for (let i = 0; i < 3; i++) ruzgarIz(i, d.alan.x + S.serit + (i - 1) * 2.3 + .5 * sn(p * 9 + i), S.y0 + .8 + .3 * i, d.alan.z - 8 + 16 * p); if (!d.vurdu && p > .22 && Math.abs(OYUNCU.x - d.alan.x - S.serit) < 3.5 && OYUNCU.durum !== 'dusuk' && OYUNCU.durum !== 'tasin' && OYUNCU.durum !== 'sahne') { d.vurdu = true; if (ZR()) OYUNCU.vurul({ guc: 1, itme: 0, yon: 0, kaynak: d }); if (OYUNCU.durum !== 'dusuk') OYUNCU.tasi({ x: OYUNCU.x, z: Math.min(OYUNCU.z + 5, d.alan.z + 5.6), yay: 1.1, sn: .7 }); ses('zipla', { guc: .7 }); } },
    acikta() { poz('dinle'); }, bitir() { izSil(); h.poz('dinle'); } };
  function ruzgarIz(i, x, y, z) { if (window.EFEKT && EFEKT.iz) EFEKT.iz('alazRuz' + i, x === undefined ? P : nok(x, y, z), { renk: '#ffffff', boy: .22, sure: .35 }); }
  function izSil() { if (window.EFEKT && EFEKT.izBitir) for (let i = 0; i < 3; i++) EFEKT.izBitir('alazRuz' + i); }
  /* Gökten geçiş: yandan çıkar, kanat gölgesi şerit boyunca kayar, rüzgârı ardından gelir */
  const GOLGE = { ad: 'golge', menzil: [0, 99], uyari: 1.7, sure: 1.15, acik: 1.1, sonra: 'tenis', bekle: 0, jetonsuz: true, don: 0, kosul: () => false, isaret: d => ({ tur: 'cizgi', x: d.alan.x + S.yan * 9, z: d.alan.z + S.serit, boy: 18, en: 4.4, yon: -S.yan * PI / 2, y: S.y0 }),
    basla(d) { S.yan = d.rnd() < .5 ? 1 : -1; S.serit = kis(d.hedef.z - d.alan.z, -4.5, 4); ses('kanat', { guc: .8 }); }, uyar(d, p) { if (d._isr) { d._isr.x = d.alan.x + S.yan * 9; d._isr.z = d.alan.z + S.serit; d._isr.yon = -S.yan * PI / 2; } S.hx = S.yan * 30 * yum(p, .05, .8); S.hy = 6 * yum(p, .1, .8); },
    yap(d, p) { if (d.ilk) ses('ruzgar', { guc: 1, hiz: .8 }); const x = S.yan * (17 - 34 * p), zz = d.alan.z + S.serit; golge(d.alan.x + x, zz, 5.4, S.yan * PI / 2, .42); for (let i = 0; i < 3; i++) ruzgarIz(i, d.alan.x + x + S.yan * (1.5 + i), S.y0 + .7 + .5 * i, zz + (i - 1) * 1.4); if (Math.floor(p * 14) !== S.gN) { S.gN = Math.floor(p * 14); E('toz', nok(d.alan.x + x, S.y0 + .2, zz), { n: 5, boy: .6 }); }
      if (!d.vurdu && Math.abs(OYUNCU.x - d.alan.x - x) < 1.8 && Math.abs(OYUNCU.z - zz) < 2.2) { d.vurdu = true; KUTU.x = OYUNCU.x; KUTU.z = OYUNCU.z + .4; KUTU.r = 1.2; d.vurKutu({ bicim: KUTU, itme: 2.2, guc: 1 }); } S.kx = d.alan.x - S.yan * 30; S.hx = -S.yan * 30; },
    acikta(d, p) { S.golge.visible = false; S.hx = -S.yan * 30 * (1 - yum(p, 0, .8)); S.hy = 6 * (1 - yum(p, .1, .9)); }, bitir() { S.golge.visible = false; S.hx = 0; S.hy = 0; izSil(); } };
  /* Işık süpürme: alanın yarısı ışıkla taranır; sonra hıçkırıp baloncuk çıkarır */
  const SUPUR = { ad: 'supur', menzil: [0, 99], uyari: 1.55, sure: 1.05, acik: .9, sonra: 'tenis', bekle: 0, jetonsuz: true, don: 0, kosul: () => false, isaret: d => ({ tur: 'yay', y: S.y0, x: d.alan.x, z: d.alan.z, r: 8.3, aci: PI, yon: S.yan * PI / 2, sabit: true }),
    basla(d) { S.yan = OYUNCU.x >= d.alan.x ? 1 : -1; h.poz('saldiri1h'); ses('nefes', { guc: 1, hiz: .8 }); }, uyar(d) { if (d._isr) { d._isr.x = d.alan.x; d._isr.z = d.alan.z; d._isr.yon = S.yan * PI / 2; } h.bak(d.alan.x + S.yan * 5, S.y0, d.alan.z - 2); },
    yap(d, p) { if (d.ilk) { ses('isin', { guc: 1 }); S.bir = new Set(); h.poz('saldiri1'); } h.pozT = Math.min(h.pozT, .3); S.huzK = Math.min(1, p * 7) * Math.min(1, (1 - p) * 7); const x = d.alan.x + S.yan * (1.6 + 4.6 * (.5 - .5 * cs(p * PI * 4))), z = d.alan.z - 5.5 + 12 * p; S.huz.set(x, S.y0 + .05, z); h.bak(x, S.y0, z); if (p > .12 && p < .92 && Math.floor(p * 18) !== S.gN) { S.gN = Math.floor(p * 18); E('patla', S.huz, { tur: 'isik', boy: 1.2, n: 7, renk: ALTIN }); d.vurKutu({ bicim: { tur: 'yay', x: d.alan.x + S.yan * .4, z: d.alan.z, r: 8, aci: PI - .1, yon: S.yan * PI / 2 }, itme: 1.4, guc: 1, bir: S.bir }); } },
    acikta(d, p) { S.huzK = 0; h.bak(null); if (p > .2 && !S.hik) { S.hik = true; poz('dinle'); h.vuruldu(1.5); ses('hik', { guc: 1 }); E('patla', h.nokta('agiz', va), { tur: 'isik', boy: .9, n: 10, renk: ALTIN }); } }, bitir() { S.huzK = 0; S.hik = false; S.bir = null; h.bak(null); h.poz('dinle'); } };

  [PATI, KANAT, GOLGE, SUPUR].forEach(q => { q.isaret.sabit = true; });   // işaretin yerini uyar() yazar; ortak kod bedene taşımasın
  /* ================= her kare ================= */
  /* yüzü hep ekranda: ayaktaki pozlarda başını öne eğer (yerel konum) */
  function durusBas(d) {
    if (d.s === PATI && d.durum !== 'gez') return; const t = h.t2, q = h.pozT; let x = .3 * sn(t * .8), y = 3.75 + .10 * sn(t * 1.6), z = 5.3;
    switch (h.pozAdi) { case 'dinle': case 'gurur': break; case 'karsila': x = -.7 + .2 * sn(t * 2.4); break; case 'karsilaVur': x = -.5; y += .25 * yum(q, 0, .12) * (1 - yum(q, .3, .6)); break; case 'saldiri1h': y += .75 * yum(q, 0, .8); z -= 1.0 * yum(q, 0, .8); x = .04 * sn(t * 24); break; case 'saldiri1': { const k = 1 - yum(q, .45, .9); y -= .3 * k; z += .6 * k; x = 0; break; }
      case 'saldiri2h': y += .8 * yum(q, 0, .7); z -= .9 * yum(q, 0, .7); break; case 'saldiri2': { const k = 1 - yum(q, .5, 1); y -= .2 * k; z += .4 * k; break; } case 'sevin': case 'hatirla': x = .5 * sn(t * 4.4); y += .25 + .3 * Math.abs(sn(t * 4.4)); break; default: return; }
    vb.set(x, y, z); h.hedef('bas', vb);
  }
  function yukari(d) { d.x = d.alan.x; d.z = d.alan.z - 9.6; d.r = 1.2; d.boy = 5; d.dokunulmaz = true; d.nisansiz = true; }
  function durus(d, dt) {
    const z = d.durum, T = S.dizi, a = d.alan; uT.value += dt; h.t2 = (h.t2 || 0) + dt; S.gulme = Math.max(0, S.gulme - dt); S.gidik = Math.max(0, S.gidik - dt); S.tukur = Math.max(0, S.tukur - dt);
    if (/gelis|gecis|bitiris|dostluk|bitti|bekle/.test(z)) { S.once = z; return isle(d, dt); }
    if (S.once === 'zayif' && z !== 'zayif') { yukari(d); S.hx = 0; S.hz = GZ; if (z === 'gez') { araya(d); if (d.evre === 2) { S.havada = true; h.poz('kalkis'); } else h.poz('dinle'); } } S.once = z;
    if (z === 'zayif') { S.dusT += dt; if (h.pozAdi === 'inis') { if (S.dusT > .7) h.poz('sersem'); else h.hedef('bas', { x: 0, y: 3.4, z: 5.6 }); } const yer = h.nokta('bas', va).y < S.y0 + 3.7;
      if (!S.kondu && (yer && S.dusT > .25 || S.dusT > 1.5)) { S.kondu = true; d.dokunulmaz = false; d.sarsinti(6); ses('dusus', { guc: .8, hiz: .7 }); ses('vurAgir', { guc: .9, hiz: .6 }); nok(d.x, S.y0 + .1, d.z + 1); E('toz', P, { n: 16, boy: .9 }); E('halka', P, { boy: 3, renk: '#ffe0b0', yatik: true }); }
      if (S.kondu) { h.nokta('bas', va); d.x = va.x; d.z = Math.max(va.z + .5, a.z - 7.4); } if (d.zayifSn - d.t < .5) h.vuruldu(.25); }
    else if (S.gulme > 0 && z !== 'uyari') { if (!S.havada) poz('sevin'); }
    else if (S.havada) poz(d.s === GOLGE ? 'suzul' : h.pozAdi === 'kalkis' && h.pozT < 1.6 ? 'kalkis' : 'ucus');
    else if (z === 'gez' || h.pozAdi === 'sevin') poz(d.evre === 3 ? 'gurur' : 'dinle');
    durusBas(d);
    /* üflerken pozu tut, yanaklar şişsin */ if (S.koca) { poz('saldiri1'); h.pozT = .28; const q = S.koca, k = q.puf > 0 ? sn(q.puf * 4.4) : 0; h.hedef('bas', { x: kis((q.x - S.kx) / BOY * .5, -1, 1) + .05 * sn(h.t2 * 30), y: 3.5 + .5 * k, z: 5.1 - .5 * k }); }
    /* havada: başını kaldırıp ışığı toplar, üfleyince öne uzanır */
    if (S.havada && h.pozAdi === 'ucus') { const n = S.nefes ? S.nefesP : 0; if (S.tukur > 0) h.hedef('bas', { x: S.yalpa * .5, y: UCUS + 2.7, z: 6.1 }); else if (n > .05) h.hedef('bas', { x: S.yalpa * .5, y: UCUS + 3.3 + .8 * n, z: 4.9 - .9 * n }); else h.hedef('bas', { x: S.yalpa * .5, y: UCUS + 3.3 + .12 * sn(h.t2 * 4.5), z: 4.9 }); }
    if (S.nefes && (z === 'uyari' || T && T.d === 'soluk')) { if (Math.floor(h.t2 * 16) !== S.nN) { S.nN = Math.floor(h.t2 * 16); const q = h.nokta('agiz', va), b = S.nN * 2.4; E('isima', q, { boy: .7 + 1.1 * S.nefesP, renk: ALTIN, sure: .2 }); E('kivilcim', nok(q.x + sn(b) * 1.1, q.y + cs(b) * .8, q.z), { n: 2, boy: .5, renk: KREM }); } } else if (z === 'saldiri' && !(T && T.d === 'soluk')) S.nefes = 0;
    /* gözü topta, yoksa Feza'da */
    if (d.s !== PATI && d.s !== SUPUR && z !== 'zayif') { const g = S.koca || S.toplar.find(t => t.var); h.bak(g ? g.x : OYUNCU.x, g && g.y || S.y0 + 1, g ? g.z : OYUNCU.z); } else if (z === 'zayif') h.bak(null);
    isle(d, dt);
  }
  function isle(d, dt) {
    const a = d.alan, hiz = S.hizli ? 12 : 3.2, q = 1 - Math.exp(-hiz * dt); S.hizli = 0; let hx = S.hx, hz = S.hz, hy = S.hy; if (S.havada) { hx += 2.5 * sn(h.t2 * .62) - .8; hz += .8 * sn(h.t2 * 1.24) + 1.9; } const vx = (a.x + hx - S.kx) * q; S.kx += vx; S.kz += (a.z + hz - S.kz) * q; S.ky += (hy - S.ky) * q; const y0 = dt > 0 ? vx / dt : 0; S.yalpa += (kis(y0 / 5, -1, 1) - S.yalpa) * Math.min(1, dt * 4); h.yatis = S.yalpa * .8; h.ucusY = UCUS;
    const don = d.durum === 'zayif' && d.evre === 2 && !S.kondu ? yum(S.dusT, 0, .8) * 2 * PI : 0; h.grup.position.set(S.kx, S.y0 + S.ky, S.kz); h.grup.rotation.y = don; h.grup.scale.setScalar(BOY); h.guncelle(dt); if ((S.tukur > 0 || S.nefes && S.havada) && h.kk.p.cene) h.kk.p.cene.rotation.x = S.tukur > 0 ? .55 : .18; h.grup.updateMatrixWorld(true);
    if (S.havada && (d.s !== GOLGE || d.durum === 'uyari') && d.durum !== 'gecis') golge(S.kx, S.kz + 3.2, 6.6, PI, .30 * kis(1 - S.ky / 5, 0, 1)); else if (d.durum !== 'gelis' && d.s !== GOLGE) S.golge.visible = false;
    const H = S.huzme; H.visible = S.huzK > .02; if (H.visible) { h.nokta('agiz', va); H.position.copy(va); H.lookAt(S.huz); H.scale.set(1.5, 1.5, va.distanceTo(S.huz) * 1.08); H.material.uniforms.k.value = S.huzK; }
    const g = S.koca || S.toplar.find(t => t.var) || OYUNCU; for (let i = 0; i < S.yavru.length; i++) { const y = S.yavru[i]; y.yon += (Math.atan2(g.x - y.x, g.z - y.z) - y.yon) * Math.min(1, dt * 7); y.zip = Math.max(0, y.zip - dt); const co = d.durum === 'zayif' || S.koca || d.durum === 'bitiris'; y.g.rotation.y = y.yon; y.g.rotation.z = co ? .14 * sn(h.t2 * 8 + i * 2) : 0; y.g.position.y = y.y + (y.zip > 0 ? .5 * Math.abs(sn(y.zip * 11)) : co ? .28 * Math.abs(sn(h.t2 * 7 + i)) : .03 * sn(h.t2 * 2 + i)); }
    kamera(d);
  }
  const CER = { x: 0, z: 0, y: 0, boy: 15.4, sure: .8 };
  function kamera(d) { const a = d.alan, dar = MV.en < MV.boy, sahne = /gelis|gecis|bitiris/.test(d.durum); CER.x = a.x + (OYUNCU.x - a.x) * (dar ? .7 : .35) * (sahne ? .3 : 1); CER.z = a.z + (sahne ? (d.durum === 'bitiris' ? -8 : -6.8) : kis((OYUNCU.z - a.z) * .45 - 4.6, -5.4, -2.8)); if (sahne) CER.z = Math.max(CER.z, OYUNCU.z - 7.6); /* Feza hep ekranda */ if (MV.en / MV.boy > 1.75 && !sahne) CER.x += 2; /* telefon: başı sağdaki düğmelerin arkasında kalmasın */ CER.y = S.y0; if (!sahne) CER.z += Math.max(0, OYUNCU.z - a.z - 3) * .55; const ucus = d.evre === 2 && !sahne; if (ucus) CER.z -= .7; CER.boy = dar ? 18.5 : ucus ? 17.8 : sahne ? 18 : 16.4; CER.sure = d.durum === 'gelis' ? 1.1 : .9; KAMERA.cerceve(CER); }
  function evreKur(d) { yukari(d); hepsi(); damlaSil(); S.diziNo = S.araNo = S.kalan = 0; S.hizK = S.itK = S.ufK = 1; S.pay = 0; S.enCok = 9; S.hx = S.hy = 0; S.hz = GZ; S.nefes = 0; S.sonYig = 0; h.hedef('bas', null); h.sis(SIS[d.evre - 1]); S.havada = d.evre === 2; if (d.evre === 2 && h.pozAdi !== 'kalkis' && h.pozAdi !== 'ucus') h.poz('kalkis'); d.siradaki('tenis'); }
  /* zor kip: top oyunu sürerken gökten ışık damlaları da iner; hem topa yetişilir hem kaçılır */
  function damlaSil() { if (S.damla) { S.damla.forEach(q => sil(q.i)); S.damla.length = 0; } S.damT = 1.6; }
  function damlaAdim(d, dt) {
    const L = S.damla || (S.damla = []), ac = ZR() && d.s === TENIS && d.durum === 'saldiri'; if (!ac && !L.length) return; if (d.durum === 'zayif') return damlaSil();
    if (ac && (S.damT = (S.damT === undefined ? 1.6 : S.damT) - dt) <= 0 && !/dusuk|sahne|tasin/.test(OYUNCU.durum)) { S.damT = [2.9, 2.8, 2.9][d.evre - 1] + d.rnd() * .6; const x = OYUNCU.x, z = OYUNCU.z; L.push({ x, z, t: 0, sn: .95, no: S.damN = ((S.damN || 0) + 1) % 3, i: isaret({ tur: 'daire', x, z, r: 1.5, anlam: 'kac', sure: .95, dolar: true }) }); ses('uyari', { guc: .3, ara: .3 }); }
    for (let i = L.length - 1; i >= 0; i--) { const q = L[i]; q.t += dt; const p = Math.min(1, q.t / q.sn); if (p < 1) { if (window.EFEKT && EFEKT.iz) EFEKT.iz('alazDam' + q.no, nok(q.x + (1 - p) * 1.5, S.y0 + .3 + 10 * (1 - p * p), q.z - (1 - p) * 2), { renk: '#ffb43a', boy: .5, sure: .25, tur: 'isik', piril: 1 }); continue; } sil(q.i); L.splice(i, 1); E('patla', nok(q.x, S.y0 + .2, q.z), { tur: 'isik', boy: 1.3, n: 12, renk: ALTIN }); E('halka', P, { boy: 1.8, renk: '#ffb84a', yatik: true, sure: .35 }); ses('patla', { guc: .4, hiz: 1.5 }); KUTU.x = q.x; KUTU.z = q.z; KUTU.r = 1.5; d.vurKutu({ bicim: KUTU, itme: .8, guc: 1 }); }
  }
  function guncelle(d, dt) {
    damlaAdim(d, dt);
    for (const o of S.toplar) topAdim(o, dt); kocaAdim(dt); { const n = OYUNCU.dusme - S.dus0; if (!ZR() && n >= 2 && d.yardimDuzey < Math.min(3, n)) { d.yardimDuzey = Math.min(3, n); d.tanim.yardim(d, d.yardimDuzey); } }
    /* çok uğraşan ama denk getiremeyen çocuk: 45 sn yığılma olmadıysa Alaz kendi topunu yutup hıçkırır (Feza'nın yine yetişip vurması gerekir) */
    S.sonYig += dt; if (!ZR() && d.durum !== 'zayif' && S.sonYig > 45 && S.vurus > S.vurus0 && (d.durum === 'saldiri' && d.s === TENIS || d.durum === 'gez') && !S.koca) { S.vurus0 = S.vurus; ses('hik', { guc: 1 }); bum(); }
  }
  function gecis(sure, f) { return { sure, f(d, p, dt) { if (S.gecisE !== d.evre) { S.gecisE = d.evre; S.gg = 0; hepsi(); damlaSil(); S.hx = 0; S.hz = GZ; h.bak(null); h.sis(SIS[d.evre]); const v = h.nokta('gogus', va); sisSac(v, 2.4); E('patla', v, { tur: 'isik', boy: 2.6, n: 18, renk: ALTIN }); } f(d, p, dt); } }; }

  DEV.tanim('alaz', {
    ad: 'Alaz', can: 2000, r: 1.7, boy: 5, serbest: true, muzik: 'dev_vadi', sozler: { gelis: 'alaz_gel', ders: 'alaz_ders', evre2: 'alaz_2', evre3: 'alaz_3' },
    async kur(d) {
      h = d.h = ALAZ.olustur(); d.kk = h.kk; d.grup.add(new THREE.Object3D()); await MV.nefes();
      S = d.S = { toplar: [0, 1, 2, 3].map(i => ({ no: i, g: topYap(), var: false, x: 0, y: 0, z: 0 })), kocaTop: topYap(), huzme: huzmeYap(), golge: golgeYap(), huz: V(), yavru: [], dizi: null, koca: null, diziNo: 0, araNo: 0, kalan: 0, hizK: 1, pay: 0, enCok: 9, itK: 1, ufK: 1, y0: 0, kx: 0, ky: 0, kz: 0, hx: 0, hy: 0, hz: GZ, yalpa: 0, havada: false, nefes: 0, nefesP: 0, gulme: 0, gidik: 0, tukur: 0, huzK: 0, vurus: 0, vurus0: 0, kacan: 0, enUzun: 0, yigSay: 0, lokma: 0, kondu: false, dusT: 0, sonYig: 0, halaT: 0, ilk: false, serit: 0, yan: 1, dus0: 0, gg: 0, gN: -1 };
      d.sahneGrup.add(h.grup, S.kocaTop, S.huzme, S.golge, ...S.toplar.map(t => t.g)); d.parla = k => { if (h && h.kk.renk) h.kk.renk('#fff0c0', k * .4); };
    },
    sahne(d) { D = d; S = d.S; h = d.h; S.dus0 = OYUNCU.dusme; S.y0 = SAVAS.yerY(d.alan.x, d.alan.z); S.ilk = !!KAYIP.bayrak.atla && !KAYIP.bayrak.ders && +KAYIP.bayrak.evre > 1; if (!S.dunya) sahneKur(d); yukari(d); S.kx = d.alan.x; S.kz = d.alan.z + GZ; S.ky = 16; h.sis(SIS[0]); h.isikla(0); h.poz('suzul'); h.simdi(); isle(d, 0); },
    /* geliş 4,4 sn: kanat gölgesi güneşi örter, Alaz konar; kuyruğu yuvayı iter, uçan yumurtayı burnunda yakalayıp yerine koyar */
    gelis: { sure: 4.4, f(d, p, dt) {
      const a = d.alan; if (!S.giris) { S.giris = 1; if (OYUNCU.z > a.z + 1.5 || Math.hypot(OYUNCU.x - a.x, OYUNCU.z - a.z) > 4.5) OYUNCU.tasi({ x: a.x + kis(OYUNCU.x - a.x, -1.5, 1.5), z: a.z + .4, yay: 1.1, sn: .7 }); ses('kanat', { guc: 1 }); }
      const g = yum(p, 0, .34); golge(a.x, a.z + 12 - 26 * g, 9 - 2 * g, 0, .46 * (1 - ara(p, .30, .42)));
      S.ky = 13 * (1 - yum(p, .20, .40)); S.hy = S.ky; if (p > .20 && S.gg < 1) { S.gg = 1; h.poz('inis'); } if (p > .41 && S.gg < 2) { S.gg = 2; h.poz('gurur'); h.hedef('bas', { x: 0, y: 4.1, z: 5.2 }); S.ky = S.hy = 0; d.sarsinti(6); ses('vurAgir', { guc: 1, hiz: .5 }); ses('dev_gelis', { guc: .7 }); for (const s of [-1, 1]) { E('toz', nok(a.x + s * 2.2, S.y0 + .2, a.z + GZ + 3.4), { n: 12, boy: 1 }); } E('halka', P, { boy: 5, renk: '#ffe0b0', yatik: true }); zipla(); }
      if (p > .52 && S.gg < 3) { S.gg = 3; h.poz('saldiri3h'); h.hedef('bas', { x: .4, y: 4, z: 5.2 }); h.hedef('kuyruk', yerel(a.x - 9.0, S.y0 + 1.3, a.z - 6.0)); } if (p > .58 && S.gg < 4) { S.gg = 4; ses('boing', { guc: .8 }); E('toz', nok(a.x - 8.2, S.y0 + .5, a.z - 4.4), { n: 8, boy: .6 }); zipla(); }
      const y = S.yum, Y = S.yumY; if (p > .58 && p < 1) { const u = ara(p, .58, .76), w = yum(p, .82, .97); h.nokta('agiz', va); const bx = va.x - a.x, by = va.y - S.y0 + .35, bz = va.z - a.z - .3; if (w <= 0) { y.position.set(Y[0] + (bx - Y[0]) * u, Y[1] + (by - Y[1]) * u + 2.6 * 4 * u * (1 - u), Y[2] + (bz - Y[2]) * u); y.rotation.z = (1 - u) * -9; } else { y.position.set(bx + (Y[0] - bx) * w, by + (Y[1] - by) * w, bz + (Y[2] - bz) * w); y.rotation.z = .2 * sn(w * 20) * (1 - w); }
        if (S.gg < 5) { S.gg = 5; h.poz('dinle'); } h.hedef('bas', yerel(a.x - 3.6 - 1.7 * w, S.y0 + 4.9 - 1.6 * w, a.z - 6.0 + .9 * w)); h.bak(a.x + y.position.x, S.y0 + y.position.y, a.z + y.position.z); if (u >= 1 && S.gg < 6) { S.gg = 6; ses('hop', { guc: .8 }); E('kivilcim', nok(a.x + bx, S.y0 + by, a.z + bz), { n: 8, boy: .7, renk: KREM }); } }
      if (p >= 1) { y.position.set(...Y); y.rotation.z = 0; S.ky = S.hy = 0; S.golge.visible = false; h.bak(null); h.poz('dinle'); durusBas(d); } } },
    evreler: [
      { bit: 2 / 3, sayili: true, basla: evreKur, guncelle, saldirilar: [TENIS, PATI, KANAT], gez() { }, gecis: gecis(2.6, (d, p) => { poz(p < .36 ? 'gurur' : 'kalkis'); durusBas(d); if (p > .36 && S.gg < 1) { S.gg = 1; S.havada = true; ses('kanat', { guc: 1 }); } if (p > .55 && S.gg < 2) { S.gg = 2; ses('ruzgar', { guc: 1 }); E('toz', nok(d.alan.x, S.y0 + .2, d.alan.z + GZ + 3), { n: 16, boy: 1.1 }); d.sarsinti(4); } }) },
      { bit: 1 / 3, sayili: true, basla: evreKur, guncelle, saldirilar: [TENIS, GOLGE], gez() { }, gecis: gecis(2.4, (d, p) => { S.havada = false; poz(p < .5 ? 'hatirla' : 'sevin'); durusBas(d); if (p > .4 && S.gg < 1) { S.gg = 1; zipla(); ses('gulme', { guc: .7, hiz: .8 }); } }) },
      { bit: 0, sayili: true, basla: evreKur, guncelle, saldirilar: [TENIS, SUPUR, PATI], gez() { } }],
    canlan(d, dt) { if (S && d.S === S && S.dunya) durus(d, dt); },
    vuruldu(d, o) {
      if (d.durum === 'zayif') { if (o.yoldas || !S.kondu) return false; const G = window.ZORLUK && ZORLUK.GUC ? ZORLUK.gucu() : 27, g = kis((window.ESYA && ESYA.toplam ? ESYA.toplam().guc : G) / G || 1, .75, 1.5), al = Math.min(.068 * g * (o.agir ? 1.7 : 1) * (o.buyu ? .6 : 1), .54 - S.lokma); o.guc = 0; h.vuruldu(o.agir ? 1.6 : .9, sn(o.yon)); h.nokta('alin', va); if (S.sacT !== ZAMAN.t) { S.sacT = ZAMAN.t; sisSac(va, .8); } if (al > 0) { S.lokma += al; azalt(al); } if (d.durum === 'zayif' && S.lokma >= .539 && d.zayifSn - d.t > .6) d.t = d.zayifSn - .6; return true; }
      if (d.s === PATI && d.durum === 'acik') { o.guc = 0; if (!o.yoldas && S.vurSay++ < 4) { azalt(.012); ses('gulme', { guc: .4, hiz: .7 }); } return true; } return false; },
    pay: d => kis(d.can / d.canMax, 0, 1),
    yardim(d, n) { S.hizK = [1, .9, .8, .72][n]; S.pay = [0, .1, .2, .3][n]; if (n >= 2) S.enCok = 3; if (n >= 3) S.enCok = 2; S.itK = 1 + .15 * n; S.ufK = 1 - .12 * n; },
    bitiris: { sure: 2, f(d, p) { // sis çözülür, altın ışık, kanatlar açılır
      if (!S.bit) { S.bit = 1; S.gg = 0; hepsi(); damlaSil(); S.havada = false; S.hx = 0; S.hz = GZ; S.huzK = 0; izSil(); h.bak(null); h.sis(0); h.isikla(1); h.poz('hatirla'); h.hedef('bas', { x: 0, y: 4.6, z: 5.0 }); sisSac(h.nokta('gogus', va), 3); zipla(); } const i = Math.floor(p * 9); if (i !== S.gg) { S.gg = i; h.nokta(i % 2 ? 'kanatL' : 'kanatR', va); E('patla', va, { tur: 'isik', boy: 1.6, n: 12, renk: i % 3 ? ALTIN : MOR }); nota(i); } } },
    bosalt(d) { if (!S) return; hepsi(); damlaSil(); izSil(); S.yavru.forEach(y => { if (y.f.kk && y.f.kk.bosalt) y.f.kk.bosalt(); }); S.golge.doku.dispose(); if (window.EFEKT && EFEKT.golge) S.toplar.forEach(o => EFEKT.golge('alazTop' + o.no, 0, 0, 0)); KAMERA.cerceve(null); if (h) h.bosalt(); d.kk = null; d.h = null; h = null; D = null; S = null; },
    bilgi() { return S ? { top: S.toplar.filter(t => t.var).length, vurus: S.vurus, kacan: S.kacan, enUzun: S.enUzun, dizi: S.dizi && S.dizi.n + '/' + S.dizi.gerek, yig: S.yigSay, poz: h.pozAdi } : {}; },
    oto(d) {
      const O = OYUNCU, a = d.alan; if (d.durum === 'zayif') return { x: d.x, z: d.z + d.r + .7, vur: Math.hypot(O.x - d.x, O.z - d.z) < d.r + 1.9, yakin: .5 };
      if (S.koca) return { x: S.koca.x, z: S.koca.z + 2.4, yakin: .4, vur: O.z > S.koca.z && Math.hypot(O.x - S.koca.x, O.z - S.koca.z) < 3.6 };
      if (d.s === SUPUR) return { x: a.x - S.yan * 2.2, z: a.z + 1, vur: false }; if (d.s === GOLGE && d.durum !== 'acik') return { x: a.x, z: a.z + S.serit + (S.serit > 0 ? -3.4 : 3.4), vur: false }; if (d.s === PATI) return d.durum === 'acik' ? { x: d.x, z: d.z + 1.7, vur: true } : null; if (d.s === KANAT) return null;
      let g = null; for (const o of S.toplar) if (o.var && o.d === 'gelen' && (!g || o.sn - o.t < g.sn - g.t)) g = o; if (!g) return { x: a.x, z: a.z + 1.6, vur: false, yakin: .8 };
      if (KAYIP.bayrak.oto === 'cocuk' && g.hS !== g.sn) { g.hS = g.sn; g.hata = d.rnd() < (S.pay ? .12 : .24); } if (g.hata) return { x: g.x1 * .4 + a.x * .6 + 1.5, z: g.z1 + 1.8, vur: g.sn - g.t < .1, yakin: .5 };
      return { x: g.x1, z: g.z1 + .8, vur: g.sn - g.t < .42 && Math.hypot(O.x - g.x1, O.z - g.z1) < 2.2, yakin: .5 }; }
  });
})();
