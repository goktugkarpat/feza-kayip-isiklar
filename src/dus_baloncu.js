/* BALONCU AHTAPOT (batik, uzak, küçük). Derin nefes alıp şişer, halkasından üç ağır baloncuk üfler; baloncuklar vurulunca patlar, değerse Feza baloncuğun içinde havalanıp iner. Üfleyince pörsür, yere yayılır (şimdi vur!). Sahibi: y_batik. Düzen: dus_mantik.js
   Bütün baloncuklar tek çoğaltılmış ağ: 1 çizim. Baloncuk SAVAS'ta küçük bir varlıktır (takim 'nesne'), kılıç da yetenek de patlatır. */
(function () {
  'use strict';
  var S = window.SEKIL, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, max = Math.max, min = Math.min, kis = MV.kis, yum = MV.yum, yak = MV.yak, P = { x: 0, y: 0, z: 0 };
  var SIS = 'float bs=smoothstep(.62,.02,p.y+gr(vec2(p.x*3.+p.z*2.,p.y*2.-uBt))*.34)*uBuyu; c=mix(c,c*vec3(.60,.44,.92)+vec3(.13,.05,.24),bs*.78); vec2 sq=vec2(p.x*8.+p.z*5.,p.y*8.-uBt*1.5), sh=floor(sq); float sr=hs(sh); c=mix(c,vec3(.93,.80,1.),step(.80,sr)*(1.-smoothstep(.05,.24,length(fract(sq)-.5)))*(.5+.5*sin(uBt*9.+sr*60.))*uBuyu*smoothstep(1.,.2,p.y)*.9);';
  var BENEK = 'if(id>.5&&id<1.5&&p.y>.62&&c.r>c.g*1.25){ vec3 bn=normalize(p-vec3(0.,.70,-.05)); vec2 bq=vec2(atan(bn.x,-bn.z)*1.9,bn.y*3.1); vec2 bh=floor(bq); float bd=length(fract(bq)-.5-(hs(bh)-.5)*.3); c=mix(c,min(c*1.25+vec3(.10,.10,.08),1.),(1.-ks(.17+.12*hs(bh+3.),bd))*smoothstep(.32,.0,bn.z)); }';

  /* ---------- baloncuklar ---------- */
  var B = [], EN = 24, AG = null, AT = null, m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(), v1 = new THREE.Vector3(), v2 = new THREE.Vector3(), TAS = { t: 0, sure: .62, b: null };
  function agKur() {
    if (AG) return AG; var g = new THREE.SphereGeometry(1, MV.pc ? 20 : 14, MV.pc ? 14 : 9); AT = new THREE.InstancedBufferAttribute(new Float32Array(EN * 2), 2); AT.setUsage(THREE.DynamicDrawUsage); g.setAttribute('bk', AT);
    AG = new THREE.InstancedMesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uT: { value: 0 } },
      vertexShader: 'attribute vec2 bk; varying vec3 vN,vG; varying vec2 vB; uniform float uT; void main(){ vB=bk; vec3 q=position; q*=1.+.045*sin(uT*5.+bk.x*7.+q.y*3.)+.03*sin(uT*7.+q.x*4.+bk.x); vec4 m=modelViewMatrix*instanceMatrix*vec4(q,1.); vG=m.xyz; vN=normalize(mat3(modelViewMatrix)*normal); gl_Position=projectionMatrix*m; }',
      fragmentShader: `varying vec3 vN,vG; varying vec2 vB; uniform float uT;
        void main(){ vec3 n=normalize(vN),g=normalize(-vG); float f=1.-max(dot(n,g),0.); vec2 q=n.xy;
          float a=f*3.2+q.x*1.1+q.y*.7+uT*.35+vB.x; vec3 zar=.5+.5*cos(6.28318*(a*.55+vec3(0.,.33,.67))); zar=mix(vec3(.62,.93,1.),zar*vec3(1.,.85,1.)+vec3(.12,.12,.16),.55);
          vec3 c=mix(vec3(.80,.66,1.),zar,smoothstep(.15,.6,f)); float o=mix(.32,.85,smoothstep(.22,.86,f));
          float mu=smoothstep(.70,.80,f); c=mix(c,vec3(.34,.16,.52),mu); o=mix(o,.92,mu);
          float is=1.-smoothstep(.20,.24,length((q-vec2(-.42,.46))*mat2(.8,-.6,.6,.8)*vec2(1.,1.9))); is=max(is,1.-smoothstep(.07,.10,length(q-vec2(.44,-.44)))); c=mix(c,vec3(1.),is); o=max(o,is*.96);
          vec2 h=floor(q*5.+vB.x*3.); float r=fract(sin(dot(h,vec2(127.1,311.7)))*43758.5); float pr=step(.80,r)*(1.-smoothstep(.06,.20,length(fract(q*5.+vB.x*3.)-.5)))*(.5+.5*sin(uT*6.+r*50.)); c=mix(c,vec3(1.,.92,1.),pr); o=max(o,pr*.8);
          c=mix(c,vec3(1.),vB.y); gl_FragColor=vec4(pow(c,vec3(1.6)),o);
          #include <colorspace_fragment>
        }` }), EN);
    AG.frustumCulled = false; AG.renderOrder = 7; AG.count = 0; AG.visible = false; AG.name = 'baloncuklar'; SAHNE.sahne.add(AG); return AG;
  }
  function agBosalt() { hepsi(); if (!AG) return; SAHNE.sahne.remove(AG); AG.geometry.dispose(); AG.material.dispose(); AG.dispose(); AG = AT = null; }
  function pat(b, sessiz) { // pat! su damlaları ve halka
    var i = B.indexOf(b); if (i < 0) return; B.splice(i, 1); b.can = 0; SAVAS.cikar(b); if (TAS.b === b) TAS.b = null; if (sessiz) return;
    P.x = b.x; P.y = b.y + b.yk; P.z = b.z; if (window.EFEKT) { EFEKT.patla(P, { tur: 'su', boy: .5, renk: '#8fe4ff', n: 7 }); EFEKT.halka(P, { boy: .75, renk: '#ffe0ff' }); } SAVAS.ses('puf', { guc: .55, hiz: 1.7, ara: .03 });
  }
  function hepsi(d) { for (var i = B.length - 1; i >= 0; i--) if (!d || B[i].sahip === d) pat(B[i], !d); }
  function ufle(d, yon, ilk) {
    if (B.length >= EN - 4) return; agKur(); var o = d.olcek || 1, b = { tur: 'baloncuk', takim: 'nesne', x: d.x + sin(d.yon) * .75 * o, z: d.z + cos(d.yon) * .75 * o, y: d.y || 0, r: .40, boy: 1.2, can: 1, canMax: 1, agir: 1, sabit: true, cubuksuz: true, sahip: d, yon: yon, hiz: 2.5, t: 0, omur: 3.4, yk: .62, no: d.rnd() * 6, ses: 'puf', renkVur: '#bff0ff', bk: .4, tasi: false };
    b.vurul = function () { pat(b); return true; }; SAVAS.ekle(b); B.push(b);
  }
  function adim(dt) {
    if (AG) AG.material.uniforms.uT.value = (AG.material.uniforms.uT.value + dt) % 628; var Y = window.OYUNCU, i, b;
    for (i = B.length - 1; i >= 0; i--) {
      b = B[i]; if (!b) continue; b.t += dt; if (!b.sahip.grup.parent) { pat(b, true); continue; }
      if (b.tasi) { b.x = Y.x; b.z = Y.z; b.y = Y.y; b.yk = .95 + TAS.y; b.bk = yak(b.bk, 1.16, 16, dt); continue; }
      var hz = b.hiz * (1 - .35 * yum(1.6, 3.4, b.t)) * (b.t < .25 ? 1.7 : 1); if (Y && b.t < 1.9) { var f = SAVAS.sar(Math.atan2(Y.x - b.x, Y.z - b.z) - b.yon); b.yon += kis(f, -.55 * dt, .55 * dt); }
      var nx = b.x + sin(b.yon) * hz * dt, nz = b.z + cos(b.yon) * hz * dt; if (window.DUNYA && DUNYA.gorus && b.t > .1 && !DUNYA.gorus(b.x, b.z, nx + sin(b.yon) * .3, nz + cos(b.yon) * .3)) { pat(b); continue; }
      b.x = nx; b.z = nz; b.y += (SAVAS.yerY(nx, nz) - b.y) * min(1, dt * 10); b.yk = .66 + .10 * sin(b.t * 3.1 + b.no); b.bk = yak(b.bk, 1, 9, dt); if (b.t > b.omur) { pat(b); continue; }
      if (Y && !(TAS.t > 0)) { var dx = Y.x - b.x, dz = Y.z - b.z; if (dx * dx + dz * dz < .56) { var v0 = Y.vurulma; W.kaynak = b.sahip; C.x = b.x; C.z = b.z; if (SAVAS.vur(W) > 0) { if (Y.vurulma !== v0 && Y.can > 0) { b.tasi = true; TAS.t = TAS.sure; TAS.y = 0; TAS.b = b; SAVAS.ses('zipla', { guc: .7, hiz: 1.3 }); } else pat(b); } } }
    }
    if (TAS.t > 0) { // baloncuk Feza'yı usulca kaldırıp indirir (oyuncu.js yerini yazdıktan sonra çalışır)
      TAS.t -= dt; TAS.y = 1.05 * sin(PI * kis(TAS.t / TAS.sure, 0, 1)); if (Y && Y.k && Y.k.grup && Y.durum !== 'dusuk' && Y.durum !== 'sahne') { Y.k.grup.position.y += TAS.y; Y.k.grup.rotation.z = sin(TAS.t * 11) * .16 * TAS.y; } if (TAS.t <= 0) { if (Y && Y.k && Y.k.grup) Y.k.grup.rotation.z = 0; if (TAS.b) pat(TAS.b); }
    }
  }
  var C = { tur: 'daire', x: 0, z: 0, r: .42 }, W = { kaynak: null, takim: 'dusman', bicim: C, guc: 1, itme: .15 };
  function yazAg() {
    if (!AG) return; var n = 0, i, d, L = DUSMAN.canli; for (i = 0; i < B.length && n < EN; i++) { var b = B[i], s = b.r * b.bk * (b.tasi ? 2.35 : 1.12); koy(n++, b.x, b.y + b.yk, b.z, s, b.no, b.t < .08 ? .6 : 0); }
    for (i = 0; i < L.length && n < EN; i++) { d = L[i]; if (d.tur !== 'baloncu' || !d.M || !(d.M.bal > .03)) continue; var o = d.olcek || 1; koy(n++, d.x + sin(d.yon) *  (.72 + .28 * M_(d)) * o, (d.y || 0) + (.68 + .24 * M_(d)) * o, d.z + cos(d.yon) * (.72 + .28 * M_(d)) * o, .40 * d.M.bal, 1, 0); }   // halkada büyüyen baloncuk
    AG.count = n; AG.visible = n > 0; if (n) { AG.instanceMatrix.needsUpdate = true; AT.needsUpdate = true; }
  }
  function M_(d) { return kis((d.M.s - 1) / .34, 0, 1); }
  function koy(n, x, y, z, s, no, bz) { AG.setMatrixAt(n, m4.compose(v1.set(x, y, z), q4, v2.set(s, s, s))); AT.setXY(n, no, bz); }
  KAYIP.sistem('baloncuk', { sira: 27, guncelle: function (dt) { adim(dt); yazAg(); }, sifirla: function () { hepsi(); TAS.t = 0; yazAg(); } });

  /* ---------- ahtapot ---------- */
  var ACI = [], EKS = [], qa = new THREE.Quaternion(), YU = new THREE.Vector3(0, 1, 0); for (var i0 = 0; i0 < 8; i0++) { ACI.push((i0 + .5) / 8 * 2 * PI); EKS.push(new THREE.Vector3(cos(ACI[i0]), 0, -sin(ACI[i0]))); }
  function kol(i) { // iki eklemli yumuşak kol: kök k<i>, uç u<i>
    var a = ACI[i], s = sin(a), c = cos(a), N = MV.pc ? 12 : 7, K = MV.pc ? 10 : 6, f = function (r, y) { return [s * r, y, c * r]; }, g = S.boru([f(.18, .30), f(.36, .17), f(.52, .085), f(.68, .09), f(.77, .17), f(.74, .25)], .125, .055, { seg: N, kes: K, uc: .1 }), n = g.attributes.position.count, I = new Uint8Array(n * 4), G = new Float32Array(n * 4);
    for (var j = 0; j < n; j++) { var t = j < (N + 1) * (K + 1) ? Math.floor(j / (K + 1)) / N : j === n - 1 || j >= (N + 1) * (K + 1) + 1 ? 1 : 0, w = yum(.35, .68, t); I[j * 4] = 0; I[j * 4 + 1] = 1; G[j * 4] = 1 - w; G[j * 4 + 1] = w; }
    g.setAttribute('skinIndex', new THREE.BufferAttribute(I, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(G, 4)); g.userData.kemik = ['k' + i, 'u' + i];
    return { g: g, tur: 'parlak', cizgi: .85, renk: function (x, y, z, nx, ny, nz, r) { ny < -.25 ? r.set('#ffe3d0') : r.set(i % 2 ? '#ff8fae' : '#ff7ba0'); } };
  }
  function parcalar() {
    var L = [{ ad: 'kok', mil: [0, .02, 0] },
      { ad: 'govde', ust: 'kok', mil: [0, .30, 0], g: [{ tur: 'parlak', g: S.hamur([{ top: [0, .72, -.03], r: [.43, .39, .40], renk: '#ff86a8' }, { top: [0, .94, -.16], r: [.32, .27, .32], renk: '#ff9ab4' }, { top: [0, .36, 0], r: [.30, .17, .30], renk: '#ff7ba0' }, { top: [0, .50, .27], r: [.27, .17, .16], renk: '#ffd9cf' }], { k: .18, n: 15, gecis: .45 }) }].concat([0, 1, 2, 3, 4, 5, 6, 7].map(kol)) },
      { ad: 'dudak', ust: 'govde', mil: [0, .50, .42], g: { g: S.halka(.075, .036, { kes: 6, seg: 10 }), konum: [0, .50, .455], donme: [-.35, 0, 0], renk: '#ff6a92', tur: 'parlak', cizgi: .6 } },
      { ad: 'yildiz', ust: 'govde', mil: [.20, 1.12, .02], yay: { uc: [.05, .2, 0], sert: 90, guc: .8 }, g: { g: yildizGeo(), konum: [.21, 1.10, .06], donme: [-.85, .25, -.25], renk: ['#ffb02e', '#ffe07a'], tur: 'parlak', cizgi: .7 } }];
    for (var i = 0; i < 8; i++) { var s = sin(ACI[i]), c = cos(ACI[i]); L.push({ ad: 'k' + i, ust: 'govde', mil: [s * .22, .28, c * .22] }, { ad: 'u' + i, ust: 'k' + i, mil: [s * .52, .10, c * .52], yay: { uc: [s * .25, .1, c * .25], sert: 80, sonum: 6, guc: .9 } }); }
    var x = sin(ACI[0]) * .75, z = cos(ACI[0]) * .75; // üfleme halkası: ön sağ kolun ucunda
    L.push({ ad: 'cubuk', ust: 'u0', mil: [x, .24, z], g: [{ g: S.boru([[x, .14, z], [x, .30, z], [x, .46, z]], .026, .026, { kes: 5, seg: 2 }), renk: '#6ad0ff', tur: 'parlak', cizgi: .6 }, { g: S.halka(.17, .034, { kes: 6, seg: 14 }), konum: [x, .63, z], donme: [0, ACI[0], 0], renk: ['#ffc53a', '#ffe58a'], tur: 'metal', cizgi: .7 }] }); return L;
  }
  function yildizGeo() { return S.hamur([0, 1, 2, 3, 4].map(function (i) { var a = i / 5 * 2 * PI; return { kap: [[0, 0, 0], [sin(a) * .13, cos(a) * .13, 0]], r0: .060, r1: .030 }; }), { k: .05, n: 12, golge: 0 }); }
  DUSMAN.tanim('baloncu', {
    can: 31, hiz: 2.3, r: .52, boy: 1.2, agir: .05, sinif: 'uzak', mesafe: 4.6, puan: 1, renkVur: '#ffd0e0', renkPuf: '#c9a0ff', tacY: 1.02,
    kur: function (d) {
      d.kk = KUKLA.kur({ ad: 'dus_baloncu', kontur: 3, u: { uBuyu: { value: 1 }, uBt: { value: 0 } }, desen: BENEK + SIS, parcalar: parcalar,
        yuz: { ust: 'govde', goz: [[.185, .745, .335], .18], egim: .50, acik: .26, ag: [0, .53, .44], agEn: .12, agEgim: .1, tur: 'saf', iris: '#1f86c8', irisBoy: .74, ten: '#ff93b0', kasRenk: '#c8406e', kasKalin: .68, kasEn: .72, kasYuk: .12, yanak: [[.31, .58, .30], .11], yanakRenk: '#ff5f7f', gulus: .4 } });
      d.grup.add(d.kk.grup); agKur();
    },
    isit: function () { return AG ? [AG] : []; }, bosalt: agBosalt,
    basla: function (d) { d.kk.sifirla(); d.M = { f: d.rnd() * 6, h: 0, y: 0, s: 1, ez: 1, rz: 0, rx: 0, ac: 0, uc: 0, cb: 0, dd: 1, du: 1, bal: 0, pt: 0 }; d.kk.u.uBuyu.value = 1; },
    yenildi: function (d) { hepsi(d); d.M.bal = 0; },
    canlan: function (d, dt) {
      var M = d.M, k = d.kk, p = k.p, y = k.yuz, q = d.p || 0, t = d.t || 0, h = d.durum, bz = h === 'yenildi', s = 1, ez = 1, yy = 0, rz = 0, rx = 0, ac = 0, uc = 0, cb = 0, dd = 1, bal = 0, hiz = 12, sal = 1, i;
      M.h = yak(M.h, kis(d.hizO || 0, 0, 1.2), 8, dt); M.f += dt * (2.6 + 5.2 * M.h); k.u.uBt.value = (k.u.uBt.value + dt * .5) % 50; k.u.uBuyu.value = yak(k.u.uBuyu.value, bz ? 0 : 1, 6, dt); y.bak(0, .1).kirp(0);
      if (h === 'uyari') { // hııı… kocaman nefes: şişer, parmak ucuna kalkar, halkada baloncuk büyür
        var g = yum(0, .75, q); s = 1 + .34 * g + .02 * sin(t * 24) * g; ez = 1 + .06 * g; yy = .16 * g; rx = -.16 * g; ac = -.45 * g; uc = -.5 * g; cb = yum(0, .3, q); dd = 1.0 + .35 * g; bal = yum(.25, 1, q); sal = .4; y.hal('mutlu').agiz(0).kas(.7).bak(0, .35); y.mutlu(0); if (q > .55) y.saskin(.5);
      } else if (h === 'saldiri') { var pf = abs(sin(PI * min(1, q * 3 % 1))); s = 1.28 - .34 * q + .07 * pf; ez = 1 - .10 * pf; rx = .14 * pf; cb = 1; dd = 1.35 + .5 * pf; ac = -.3 * (1 - q); hiz = 32; sal = .4; y.hal('saskin').agiz(0); bal = q < .72 ? .55 * (1 - pf) : 0; }
      else if (h === 'acik') { var c = 1 - yum(.80, 1, q); s = 1; ez = 1 - (.32 + .05 * sin(t * 8)) * c; yy = -.05 * c; rx = -.24 * c; ac = .01 * c; uc = .05 * c; rz = sin(t * 2.6) * .10 * c; dd = 1 + .35 * abs(sin(t * 4)); sal = .15; hiz = 13; y.hal('saskin').agiz(0).kas(1).bak(0, .2); if (sin(t * 4) > .86) y.kirp(1); }   // pörsüdü: kollar yere yayılır, soluklanır
      else if (h === 'sersem') { rz = sin(t * 6) * .20; rx = cos(t * 6) * .13; ez = .95; y.hal('sersem').kas(.6); }
      else if (bz) { if (d.puf === false) { y.hal('saskin'); ac = -.7; } else { ez = 1 + .10 * sin(t * 20); rz = sin(t * 10) * .12; ac = -.15; rx = -.26; y.hal('sevinc'); } dd = .9; hiz = 20; }
      else if (h === 'dogus') { yy = .45 * sin(PI * q); ez = 1 + .16 * sin(q * 9) * (1 - q); ac = -.4 * (1 - q); hiz = 24; y.hal('mutlu'); }
      else { // su içinde gibi: kollarını toplayıp fırlar, süzülür
        var a = sin(M.f), z = max(0, a); yy = .05 + .05 * sin(M.f * .6) + z * .26 * M.h; ez = 1 + a * .13 * M.h + .03 * sin(M.f * .8); ac = (.30 * a) * M.h; uc = (.55 * a) * M.h; rx = .14 * M.h; rz = sin(M.f * .5) * .08; y.hal('dur'); y.bak(sin(M.f * .3) * .5 * (1 - M.h), .1); }
      M.s = yak(M.s, s, hiz, dt); M.ez = yak(M.ez, ez, max(16, hiz), dt); M.y = yak(M.y, yy, 18, dt); M.rz = yak(M.rz, rz, 16, dt); M.rx = yak(M.rx, rx, 16, dt); M.ac = yak(M.ac, ac, 14, dt); M.uc = yak(M.uc, uc, 14, dt); M.cb = yak(M.cb, cb, 13, dt); M.dd = yak(M.dd, dd, 24, dt); M.bal = bal > M.bal ? yak(M.bal, bal, 14, dt) : bal < .02 ? 0 : yak(M.bal, bal, 40, dt); if (!isFinite(M.bal)) M.bal = 0;
      var w = M.s / Math.sqrt(max(.42, M.ez)); p.kok.position.y = .02 + M.y; p.kok.rotation.set(M.rx, 0, M.rz); p.govde.scale.set(w, M.s * M.ez, w); M.du = yak(M.du === undefined ? 1 : M.du, bz && d.puf ? .02 : 1, 20, dt); if (M.du > .5) y.gulus(0).agiz(0); p.cubuk.scale.setScalar(M.du); p.dudak.scale.set(M.du * M.dd / w, M.du * M.dd / (M.s * M.ez), M.du * (1 + (M.dd - 1) * 1.6));   // sis dağılınca büzük dudak açılır, kocaman gülümser
      for (i = 0; i < 8; i++) { // kollar dalga dalga; ön sağ kol halkayı ağzına kaldırır, yenilince iki kol el sallar
        var f1 = M.f * .9 + i * 2.35, l = -.10 - M.ac * -1 + sin(f1) * .16 * sal, u = M.uc + sin(f1 - .9) * .30 * sal, yn = 0; if (i === 0) { l = l * (1 - M.cb) + .10 * M.cb; u = u * (1 - M.cb) - .06 * M.cb; yn = -ACI[0] * M.cb; } if (bz && d.puf !== false && (i === 1 || i === 6)) { l = -1.35; u = -.3; yn = (i === 6 ? -1 : 1) * (.25 + .5 * sin(t * 17)); }
        p['k' + i].quaternion.setFromAxisAngle(EKS[i], l); if (yn) p['k' + i].quaternion.premultiply(qa.setFromAxisAngle(YU, yn)); p['u' + i].quaternion.setFromAxisAngle(EKS[i], u); }
      if (!bz && dt && h !== 'dogus' && window.EFEKT && EFEKT.sisSar) { P.x = d.x; P.y = (d.y || 0) + .28 * (d.olcek || 1); P.z = d.z; EFEKT.sisSar('ybs' + (d.id === undefined ? d.no : d.id), P, .66 * (d.olcek || 1), .30); }
      if (!bz && dt && window.EFEKT && (M.pt -= dt) < 0) { M.pt = .6 + d.rnd() * .5; P.x = d.x + (d.rnd() - .5) * .9; P.y = (d.y || 0) + .25 + d.rnd() * .5; P.z = d.z + (d.rnd() - .5) * .8; EFEKT.kivilcim(P, { n: 1, boy: .14, renk: '#d3aaff' }); }
    },
    saldirilar: [{
      ad: 'ufle', menzil: [1.2, 7.2], uyari: 1.0, sure: .84, acik: 1.6, bekle: 2.4, don: 4, isaret: { tur: 'cizgi', boy: 3.6, en: 1.0 }, ses: 'y_baloncu',
      basla: function (d) { d.kac = 0; },
      yap: function (d, p) { while (d.kac < 3 && p >= d.kac * .34) { ufle(d, d.yon + (d.kac === 0 ? 0 : d.kac === 1 ? .42 : -.42)); d.kac++; SAVAS.ses('puf', { guc: .5, hiz: 1.45 + d.kac * .12 }); } },
      acikta: function (d, p) { if (d.ilkH !== d.kac && p < .1) { d.ilkH = d.kac; if (window.EFEKT) { P.x = d.x + sin(d.yon) * .6; P.y = (d.y || 0) + .5; P.z = d.z + cos(d.yon) * .6; EFEKT.toz(P, { n: 3, boy: .22, renk: '#eaf6ff' }); } } },
      bitir: function (d) { d.ilkH = -1; }
    }],
    dost: { hal: 'ziplar' }
  });
})();
