/* ÇINÇIN (dagalti, uzak, küçük). Başı kocaman kristal çan, gövdesi çanın tokmağı. Çanını sallar, altın ışıklı yollar açılır, sonra "ÇIN!": üç dilimli ses halkası büyür (yollardan geçilir).
   Çalınca kendi başı titrer, gözleri döner: zayıf anı. Yanından çıkan kristaller ve öteki çınçınlar yankı yapar. Sahibi: y_dagalti */
(function () {
  'use strict'; if (!window.DUSMAN || !window.KUKLA) return;
  var S = SEKIL, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, kis = MV.kis, yum = MV.yum, yak = MV.yak, SP = { x: 0, y: 0, z: 0 };
  var DILIM = 3, YAY = 76 * PI / 180, R0 = .8, R1 = 5, DAL = null;
  var BUYU = 'float bs=smoothstep(.86,.04,p.y+gr(vec2(p.x*3.+p.z*2.,p.y*2.-uBt))*.46); c=mix(c,mix(c*vec3(.74,.60,1.06),vec3(.70,.50,1.),.34),uBuyu*bs*.62); vec2 sq=vec2(atan(p.x,p.z)*3.2,p.y*6.5-uBt*1.4), sh=floor(sq); float st=hs(sh+7.); c=mix(c,vec3(1.,.90,1.),uBuyu*step(.60,st)*max(0.,sin(uBt*7.+st*40.))*smoothstep(1.5,.7,p.y)*(1.-ks(.11,length(fract(sq)-.5-(hs(sh)-.5)*.4))));';
  /* çanın nakışı: altın kuşak üstünde küçük baklavalar; çalınca parlayan halkalar (uCin) */
  var NAKIS = 'if(id>.5&&id<1.5&&p.y>.50&&c.b>c.r*1.15){ float an=atan(p.x,p.z)*12./6.2832; float bd=abs(p.y-.665); c=mix(c,R(255,206,84),1.-ks(.052,bd)); vec2 bq=vec2(fract(an)-.5,(p.y-.665)*9.); c=mix(c,R(255,120,190),(1.-ks(.30,abs(bq.x)*1.25+abs(bq.y)))); c=mix(c,R(150,84,40),(1.-ks(.007,abs(bd-.055)))*.7); float hl=abs(fract(p.y*3.6-uBt*9.)-.5); c=mix(c,vec3(1.,1.,.92),uCin*(1.-smoothstep(.06,.20,hl))*.75); }';
  function sis(d, dt) {
    var u = d.kk.u, y = d.durum === 'yenildi'; u.uBt.value = (u.uBt.value + dt * .5) % 50; u.uBuyu.value = yak(u.uBuyu.value, y ? 0 : 1, 7, dt); if (!window.EFEKT || !EFEKT.kivilcim) return;
    if (y && d.puf && !d.sisGitti) { d.sisGitti = true; SP.x = d.x; SP.y = (d.y || 0) + .7; SP.z = d.z; EFEKT.kivilcim(SP, { n: 8, boy: .5, renk: '#c79bff' }); }
    if (!y) { d.sisGitti = false; if (EFEKT.sisSar && d.durum !== 'dogus') { SP.x = d.x; SP.y = (d.y || 0) + .35 * d.olcek; SP.z = d.z; EFEKT.sisSar('cin' + d.id, SP, .62 * d.olcek, .30); } if ((d.sisT = (d.sisT === undefined ? d.rnd() : d.sisT) - dt) < 0) { d.sisT = .9 + d.rnd() * .8; SP.x = d.x + (d.rnd() - .5) * 1.1; SP.y = (d.y || 0) + .25 + d.rnd() * .7; SP.z = d.z + (d.rnd() - .5) * .8; EFEKT.kivilcim(SP, { n: 1, boy: .22, renk: '#d3adff' }); } }
  }
  function yay(M, k, h, s, c, dt) { var v = 'v' + k; M[v] = (M[v] || 0) + ((h - M[k]) * s - (M[v] || 0) * c) * dt; M[k] += M[v] * dt; return M[k]; }
  function parcalar() {
    var CAN = [[0, .50], [.40, .50], [.505, .505], [.53, .545], [.48, .63], [.44, .80], [.425, .98], [.37, 1.14], [.22, 1.25], [0, 1.28]];
    return [
      { ad: 'kok', mil: [0, .05, 0] },
      { ad: 'govde', ust: 'kok', mil: [0, .22, 0], g: [{ tur: 'parlak', g: S.hamur([{ top: [0, .36, 0], r: [.31, .29, .30], renk: '#ff9ed2' }, { top: [0, .33, .17], r: [.20, .18, .16], renk: '#ffd9ee' }], { k: .1, n: 9 }) }] },
      { ad: 'bas', ust: 'govde', mil: [0, .62, 0], g: [
        { tur: 'parlak', g: S.tombul(CAN, 20), renk: ['#3fc4e6', '#5fe0ee', '#8ff2f4', '#c4fcf6'] },
        { g: S.halka(.515, .05, { kes: 6, seg: 20 }), konum: [0, .535, 0], donme: [PI / 2, 0, 0], renk: '#ffc93a', tur: 'metal', cizgi: .9 },
        { g: S.halka(.10, .035, { kes: 5, seg: 10 }), konum: [0, 1.36, -.02], renk: '#ffc93a', tur: 'metal', cizgi: .8 }] },
      { ad: 'tac', ust: 'bas', mil: [0, 1.22, -.05], yay: { uc: [0, .4, 0], sert: 150, sonum: 6, guc: .5 }, g: [
        { g: S.kristal(.115, .50, { kenar: 5 }), konum: [.21, 1.15, -.05], donme: [-.10, 0, -.50], renk: ['#ff6fc4', '#ffd0ee'], tur: 'kristal', cizgi: .8 }, { g: S.kristal(.105, .44, { kenar: 5 }), konum: [-.22, 1.14, -.05], donme: [-.10, .8, .58], renk: ['#ffc53a', '#fff2b0'], tur: 'kristal', cizgi: .8 }, { g: S.kristal(.09, .36, { kenar: 5 }), konum: [.02, 1.20, -.20], donme: [-.55, .3, 0], renk: ['#9a7cff', '#dccfff'], tur: 'kristal', cizgi: .8 }] },
      { ad: 'kol', cift: true, ust: 'bas', mil: [.44, .74, .06], g: { tur: 'parlak', g: S.hamur([{ kap: [[.42, .75, .06], [.66, .62, .14]], r0: .07, r1: .06, renk: '#ff9ed2' }, { top: [.73, .58, .16], r: .115, renk: '#ffd9ee' }], { k: .05, n: 9 }) } },
      { ad: 'ayak', cift: true, ust: 'kok', mil: [.14, .18, .02], g: { tur: 'parlak', g: S.hamur([{ top: [.18, .10, .16], r: [.14, .10, .20], renk: '#8d6be8' }, { kap: [[.14, .20, .02], [.14, .10, .04]], r0: .07, r1: .08, renk: '#ff9ed2' }], { k: .06, n: 7 }) } },
      { ad: 'kris', cift: true, mil: [.86, 0, -.05], g: [{ g: S.kristal(.15, .66, { kenar: 5 }), konum: [.86, 0, -.05], donme: [0, .4, -.16], renk: ['#4a9cf0', '#a8f6ff'], tur: 'kristal', cizgi: .8 }, { g: S.kristal(.10, .38, { kenar: 5 }), konum: [1.03, 0, .06], donme: [.1, 0, -.40], renk: ['#ff7ac8', '#ffd9f2'], tur: 'kristal', cizgi: .8 }] }
    ];
  }
  /* ses halkası + dilim aralarındaki altın ışıklı güvenli yollar: tek ağ, tek çizim */
  function dalga() {
    if (!DAL) {
      var p = [], u = [], ix = [], n = 16, k, i, j, a, b; for (k = 0; k < DILIM; k++) for (i = 0; i <= n; i++) { a = k / DILIM * 2 * PI + (i / n - .5) * YAY; var w = .35 + .65 * Math.sqrt(max(0, 1 - Math.pow(i / n * 2 - 1, 6))); for (j = 0; j < 2; j++) { p.push(sin(a), (j ? 1 : -1) * w, cos(a)); u.push(i / n, j); } if (i < n) { b = p.length / 3 - 2; ix.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); } }
      var ar = 2 * PI / DILIM - YAY; for (k = 0; k < DILIM; k++) for (i = 0; i <= 6; i++) { a = (k + .5) / DILIM * 2 * PI + (i / 6 - .5) * ar * .86; for (j = 0; j < 2; j++) { p.push(sin(a), j, cos(a)); u.push(2 + i / 6, j); } if (i < 6) { b = p.length / 3 - 2; ix.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); } }
      DAL = new THREE.BufferGeometry(); DAL.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); DAL.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); DAL.setIndex(ix); DAL.userData.ortak = true;
    }
    var m = new THREE.Mesh(DAL, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, premultipliedAlpha: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: { R: { value: 1 }, en: { value: .34 }, a: { value: 0 }, y: { value: 0 }, t: { value: 0 }, bo: { value: R1 } },
      vertexShader: 'uniform float R,en,bo; varying vec2 vU; varying vec2 vQ; void main(){ vU=uv; bool yol=uv.x>1.5; float r=yol?mix(.75,bo,uv.y):R+position.y*en; vec3 q=vec3(position.x*r,yol?.06:.10+uv.y*.26,position.z*r); vQ=q.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.); }',
      fragmentShader: `uniform float a,t,y,bo; varying vec2 vU; varying vec2 vQ; void main(){
        if(vU.x>1.5){ float r=length(vQ),x=vU.x-2.,m=min(x,1.-x)*r*.68,k=smoothstep(0.,.10,m)*smoothstep(.75,1.1,r)*smoothstep(bo,bo-1.3,r); float f=fract((r-t*1.5)*.9),ok=smoothstep(.0,.55,f)*smoothstep(1.,.90,f), ke=smoothstep(.16,.05,m); float al=y*k*(.26+.34*ok+.30*ke); if(al<.005) discard; gl_FragColor=vec4(vec3(1.,.84,.38)*al,al*.80); return; }
        float ke=min(min(vU.y,1.-vU.y),min(vU.x,1.-vU.x)*3.); if(ke<.02||a<.01) discard; float f=fract(vU.x*9.+vU.y*.6), g=abs(f-.5);
        vec3 c=mix(vec3(1.,.44,.40),vec3(1.,.66,.52),step(.5,f)); c=mix(c,vec3(1.,.95,.84),smoothstep(.66,.74,vU.y)); c=mix(c,vec3(1.),smoothstep(.06,.02,g)*.6); c=mix(vec3(.30,.08,.26),c,smoothstep(.07,.11,ke)); gl_FragColor=vec4(c*a,a); }` }));
    m.frustumCulled = false; m.renderOrder = 3; m.visible = false; return m;
  }
  function yankila(d) { // öteki çınçınlar da çınlar, dalganın değdiği arkadaşlar hoplar
    var L = DUSMAN.canli || []; for (var i = 0; i < L.length; i++) { var e = L[i]; if (e === d || e.durum !== 'gez' || Math.hypot(e.x - d.x, e.z - d.z) > 5.5) continue; if (e.tur === 'cincin' && e.M) { e.M.yanki = .7; SAVAS.ses('nota', { nota: 5 + i % 3, guc: .3, gecik: .28 + i * .08 }); } else e.zip = .3; }
  }
  DUSMAN.tanim('cincin', {
    can: 30, hiz: 2.5, r: .5, boy: 1.4, agir: .1, sinif: 'uzak', mesafe: 4.0, puan: 1, renkVur: '#a8f4ff', renkPuf: '#d9c2ff', parca: 'kristal', parcaRenk: '#7fe8f4', tacY: 1.0,
    kur: function (d) {
      d.kk = KUKLA.kur({ ad: 'dus_cincin', kontur: 3, u: { uBuyu: { value: 1 }, uBt: { value: 0 }, uCin: { value: 0 } }, desen: NAKIS + BUYU, parcalar: parcalar,
        yuz: { ust: 'bas', goz: [[.175, .965, .335], .165], egim: .10, acik: .30, ag: [0, .775, .445], agEn: .12, agEgim: .1, tur: 'saf', iris: '#7a4ae0', irisBoy: .76, ten: '#8deef4', yanak: [[.30, .80, .33], .10], yanakRenk: '#ff8ac0', gulus: .7 } });
      d.grup.add(d.kk.grup); d.halk = dalga(); d.grup.add(d.halk);
    },
    bosalt: function (d) { d.halk.material.dispose(); },
    basla: function (d) { d.kk.sifirla(); d.M = { f: d.rnd() * 6, h: 0, bz: 0, bx: 0, ez: 1, ax: 0, y: 0, kl: .1, kr: .1, kf: 0, kr2: 0, yanki: 0, da: 0, say: 0, cin: 0 }; d.halk.visible = false; d.halk.material.uniforms.y.value = d.halk.material.uniforms.a.value = 0; d.kk.p.krisL.scale.setScalar(.001); d.kk.p.krisR.scale.setScalar(.001); },
    vuruldu: function (d, o) { if (d.durum === 'acik' || o.yoldas && d.durum === 'uyari') { o.sersem = 0; o.agir = false; } },   // başı çınlarken vurulunca zayıf anı kısalmasın
    yenildi: function (d) { d.halk.visible = false; },
    saldirilar: [{
      ad: 'cin', menzil: [0, 6.2], uyari: 1.15, sure: 1.05, acik: 1.6, bekle: 2.3, kilit: .5, don: 4, ses: 'y_cincin',
      basla: function (d) { d.M.da = (d.rnd() < .5 ? 1 : -1) * (.10 + d.rnd() * .28); d.M.say = 0; d.vurdu = false; },
      uyar: function (d, p) { var u = d.halk.material.uniforms; d.halk.visible = true; d.halk.rotation.y = d.M.da; u.R.value = R0; u.en.value = .16; u.bo.value = R1 / d.olcek; u.a.value = .85 * kis(p * 4, 0, 1); u.y.value = kis(p * 3, 0, 1); var n = Math.floor(p * 3.4); if (n > d.M.say && n < 4) { d.M.say = n; SAVAS.ses('nota', { nota: n, guc: .3 }); } },
      yap: function (d, p) {
        var M = d.M, u = d.halk.material.uniforms, r = R0 + (R1 - R0) * p;
        if (d.ilk) { M.cin = 1; SAVAS.ses('vurMetal', { guc: .8, hiz: .8 }); SAVAS.ses('nota', { nota: 7, guc: .7 }); if (window.KAMERA && KAMERA.it) KAMERA.it(2, .12); if (window.EFEKT) { SP.x = d.x; SP.y = (d.y || 0) + .9; SP.z = d.z; EFEKT.halka(SP, { boy: 1.3, renk: '#a8f4ff', kalin: .08 }); } yankila(d); M.y2 = 0; }
        if (!M.y2 && p > .3) { M.y2 = 1; if (window.EFEKT) for (var s = -1; s < 2; s += 2) { SP.x = d.x + cos(d.yon) * s * .9; SP.z = d.z - sin(d.yon) * s * .9; SP.y = (d.y || 0) + .45; EFEKT.halka(SP, { boy: .75, renk: s < 0 ? '#ff9ad8' : '#8fe8ff', kalin: .06 }); } SAVAS.ses('nota', { nota: 9, guc: .35 }); }
        d.halk.visible = true; u.R.value = r / d.olcek; u.en.value = .30 / d.olcek; u.a.value = p > .85 ? (1 - p) / .15 : 1; u.y.value = 1 - yum(.55, 1, p); if (d.vurdu) return;
        var h = d.hedef; if (abs(h.uzaklik - r) > .40) return; var ara = 2 * PI / DILIM, a = h.yon - d.yon - M.da, k = abs(((a + ara / 2) % ara + ara) % ara - ara / 2); if (k < YAY / 2 - .06) d.vurdu = d.vurKutu({ bicim: { tur: 'daire', x: h.x, z: h.z, r: .3 }, itme: 1.4 }) > 0;
      },
      acikta: function (d) { d.halk.visible = false; }, bitir: function (d) { d.halk.visible = false; }
    }],
    canlan: function (d, dt) {
      var M = d.M, k = d.kk, p = k.p, y = k.yuz, q = d.p || 0, t = d.t || 0, h = d.durum, sd = min(dt, .033), hz = kis(d.hizO || 0, 0, 1.3), bz = 0, bx = 0, ez = 1, ax = 0, yy = 0, kl = .1, kr = .1, kf = 0, ay = 0, kris = 0, bs = 170, bc = 7, rz = 0; sis(d, dt);
      d.halk.material.uniforms.t.value = (d.omur || 0) % 100; if (h !== 'uyari' && h !== 'saldiri') d.halk.visible = false; M.h = yak(M.h, hz, 9, dt); M.f += dt * (2.4 + 9 * M.h); M.cin = max(0, M.cin - dt * 1.1); M.yanki = max(0, M.yanki - dt); k.u.uCin.value = max(M.cin, M.yanki); y.kirp(0).bak(0, .1);
      var s = sin(M.f);
      if (h === 'uyari') { // çan gitgide büyüyen salınımla sallanır, sonunda geriye kurulur; eller kulakları kapar
        var g = yum(.80, .93, q); bz = sin(q * PI * 6.8) * (.18 + .55 * q) * (1 - g); bx = -.55 * g; ez = 1 + .05 * sin(q * 40) * (1 - g) - .16 * g; kl = kr = .3 + 1.5 * yum(.55, .85, q); kris = yum(.1, .4, q); bs = 420; bc = 22; ay = bz * .8; rz = -bz * .30; y.hal('dur').kas(.6).agiz(.25 + .5 * q).gulus(.9).bak(-bz * .8, .1);
      } else if (h === 'saldiri') { var v = Math.exp(-q * 1.6); bx = q < .12 ? .60 : .10; bz = sin(t * 52) * .16 * v; ez = 1 + .16 * sin(t * 30) * v; kl = kr = 1.9; kris = 1; bs = 700; bc = 16; yy = q < .3 ? .16 * sin(PI * q / .3) : 0; y.hal('sevinc').agiz(1); }
      else if (h === 'acik') { // başı zangır zangır, gözler şaşı döner, bacaklar yalpalar
        var c = 1 - yum(.80, .97, q); bz = (sin(t * 5.2) * .50 + sin(t * 44) * .08) * c; bx = cos(t * 5.2) * .30 * c; rz = -sin(t * 5.2) * .14 * c; ez = 1 + .05 * sin(t * 44) * c; kl = -.2 + .5 * sin(t * 6) * c; kr = -.2 - .5 * sin(t * 6) * c; ay = sin(t * 9) * .4 * c; kris = 1 - yum(.10, .35, q); bs = 500; bc = 18; M.cin = max(M.cin, .35 * c); if (c > .4) y.hal('sersem').gulus(.35).agiz(.45); else y.hal('saskin');
      } else if (h === 'sersem') { bz = sin(t * 6) * .32; bx = cos(t * 6) * .2; rz = -bz * .4; y.hal('sersem').gulus(.35).agiz(.35); }
      else if (h === 'yenildi') { if (d.puf) { bz = sin(t * 9) * .22; yy = 0; kl = .5; kr = 2.0 + .55 * sin(t * 15); y.hal('sevinc'); } else { kl = kr = 1.6; bz = sin(t * 30) * .2; y.hal('saskin'); } }
      else if (h === 'dogus') { yy = -.9 * (1 - yum(0, .5, q)) + .30 * sin(PI * kis((q - .4) / .6, 0, 1)); ez = 1 + .22 * sin(q * 9) * (1 - q); kl = kr = 1.2 * (1 - q); y.hal('saskin').agiz(.3); }
      else { // tıpış tıpış yürür, çan bir yana gövde öbür yana; dururken çanını dinler, merakla bakınır
        var yn = M.yanki > 0; yy = abs(s) * .13 * M.h; ez = 1 + (abs(s) - .5) * .12 * M.h + .02 * s * (1 - M.h); bz = yn ? sin(t * 48) * .13 : -s * .24 * M.h + sin(M.f * .8) * .09 * (1 - M.h); bx = .08 * M.h; rz = s * .12 * M.h; ay = cos(M.f) * .8 * M.h; kl = .15 + .35 * s * M.h; kr = .15 - .35 * s * M.h; y.hal('dur').kas(.25).agiz(.12); if (yn) y.agiz(.6).mutlu(1); else y.bak(sin(M.f * .33) * .6 * (1 - M.h), .1);
      }
      yay(M, 'bz', bz, bs, bc, sd); yay(M, 'bx', bx, bs, bc, sd); yay(M, 'ez', ez, 380, 20, sd); yay(M, 'kl', kl, 260, 17, sd); yay(M, 'kr', kr, 260, 17, sd); M.y = yak(M.y, yy, 28, dt); M.ax = yak(M.ax, rz, 16, dt); M.kr2 = yay(M, 'kf', kris, 260, 14, sd);
      var w = 1 / Math.sqrt(max(.5, M.ez)); p.kok.position.y = .05 + M.y; p.kok.scale.set(w, M.ez, w); p.kok.rotation.z = M.ax; p.bas.rotation.set(kis(M.bx - .30, -.9, .8), 0, kis(M.bz, -.9, .9)); p.ayakL.rotation.x = ay; p.ayakR.rotation.x = -ay; p.kolL.rotation.z = M.kl; p.kolR.rotation.z = -M.kr;
      var ks = max(.001, M.kr2) * (1 + .12 * sin(t * 40) * (h === 'saldiri' ? 1 - q : 0)); p.krisL.scale.set(ks, ks, ks); p.krisR.scale.set(ks, ks, ks);
    },
    dost: { hal: 'el' }
  });
})();
