/* FENERCİK (orman, uçan, küçük). Sahibi: y_orman. Karnı kâğıt fener olan ateşböceği: karnını şişirir, süzülen ışık baloncuğu bırakır (yerde daire, 1 sn), sonra esner, feneri kısılır, yere konup uyur (zayıf an).
   Çizim: beden 2 + ışıma 1 + baloncuk 1. Baloncuk SAVAS.mermi ile uçar (kendi görünüşü, ortak havuz). Düzen: dus_mantik.js */
(function () {
  'use strict'; if (!window.DUSMAN || !window.KUKLA) return;
  var S = SEKIL, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, max = Math.max, min = Math.min, kis = MV.kis, yum = MV.yum, yak = MV.yak, P = { x: 0, y: 0, z: 0 }, EO = {}, SU = .92, FEN = [0, .37, .02], EG = .22, BAL = [], balG = null, haG = null;
  function simdi() { return (window.ZAMAN && ZAMAN.t || 0) % 500; }
  var SIS = 'if(id<11.5&&id>10.5&&p.y<.75){ vec3 fp=p-vec3(0.,.37,.02); float fy=fp.y*cos(.22)+fp.z*sin(.22), kab=abs(fract(fy*13.)-.5), cv=1.-abs(vN.z); vec3 so=mix(R(205,128,96),R(232,164,112),smoothstep(.1,.4,kab)), ya=mix(R(255,168,50),R(255,246,170),smoothstep(.85,.05,length(vN.xy))); ya=mix(ya*vec3(1.,.80,.55),ya,smoothstep(.05,.22,kab)); c=mix(so,ya,uFen); }' +
    'if(id<10.5){ float bs=smoothstep(.62,.05,p.y+gr(vec2(p.x*3.+p.z*2.,p.y*2.-uBt))*.34); c=mix(c,c*vec3(.70,.56,.96)+vec3(.05,.01,.11),uBuyu*bs*.55); } if(id<11.5){ vec2 pq=vec2(p.x*.8+p.z*.7,p.y+p.x*.2)*10.; float ph=hs(floor(pq)); c=mix(c,vec3(.93,.74,1.),uBuyu*step(.76,ph)*(1.-smoothstep(.10,.24,length(fract(pq)-.5)))*(.5+.5*sin(uBt*9.+ph*60.))); }';
  function eg(y, z) { return [0, FEN[1] + y * cos(EG) - z * sin(EG), FEN[2] + y * sin(EG) + z * cos(EG)]; }   // fenerin eğik ekseninde nokta
  function parcalar() {
    return [
      { ad: 'kok', mil: [0, .50, 0] },
      { ad: 'bas', ust: 'kok', mil: [0, .68, 0], g: [{ tur: 'parlak', g: S.hamur([{ top: [0, .90, .02], r: [.335, .29, .29], renk: '#35b3c6' }, { top: [0, .86, .15], r: [.28, .22, .20], renk: '#ffeecb', k: .06 }, { top: [0, .66, .0], r: [.17, .13, .15], renk: '#2a94b4' }, { boya: [0, 1.14, .11], r: [.13, .16, .2], renk: '#7fe3dc', sert: .3 }], { k: .12, n: 17, gecis: .3, golge: .6 }) }] },
      { ad: 'anten', cift: true, ust: 'bas', mil: [.12, 1.14, 0], yay: { uc: [.12, .36, -.02], sert: 70, sonum: 4, guc: 1.4, sallan: .08, hiz: 2.6 }, g: [{ g: S.boru([[.12, 1.12, 0], [.16, 1.30, -.01], [.25, 1.42, .02]], .026, .022, { kes: 5, seg: 5 }), renk: '#1f7a9c', cizgi: .6 }, { g: S.top(.075, { seg: 8 }), konum: [.27, 1.45, .03], renk: ['#ffb03c', '#fff0a0'], tur: 'parlak', cizgi: .8 }] },
      { ad: 'fener', ust: 'kok', mil: eg(.24, 0), g: [
        { g: S.tombul([[0, -.28], [.14, -.27], [.30, -.13], [.345, 0], [.30, .13], [.14, .25], [0, .26]], 14), konum: FEN, donme: [EG, 0, 0], renk: '#ffd060', tur: 'duz' },
        { g: S.halka(.135, .035, { kes: 5, seg: 10 }), konum: eg(.25, 0), donme: [EG + PI / 2, 0, 0], renk: '#b8486a', cizgi: .7 }, { g: S.halka(.125, .035, { kes: 5, seg: 10 }), konum: eg(-.26, 0), donme: [EG + PI / 2, 0, 0], renk: '#b8486a', cizgi: .7 }] },
      { ad: 'puskul', ust: 'fener', mil: eg(-.28, 0), yay: { uc: [0, -.16, -.16], sert: 55, sonum: 4, guc: 1.6, sallan: .10 }, g: [{ g: S.koni(.075, .22, { kes: 6, seg: 3, uc: .35 }), konum: eg(-.47, 0), donme: [EG, 0, 0], renk: ['#ff9fb4', '#d9557a'], cizgi: .7 }] },
      { ad: 'kanat', cift: true, ust: 'kok', mil: [.10, .70, -.12], g: [{ g: S.yaprak(.34, .66, .3, { seg: 5, kes: 5, kalin: .09, uc: 1.35 }), konum: [.10, .70, -.12], donme: [-.35, 0, -1.15], renk: ['#9fe9e0', '#f2fffa'], tur: 'parlak', cizgi: .7 }, { g: S.yaprak(.25, .44, .3, { seg: 4, kes: 5, kalin: .1, uc: 1.35 }), konum: [.10, .66, -.14], donme: [-.55, 0, -1.75], renk: ['#8fe0e0', '#d8fff0'], tur: 'parlak', cizgi: .7 }] },
      { ad: 'kol', cift: true, ust: 'kok', mil: [.20, .62, .12], yay: { uc: [.18, -.1, .06], sert: 80, guc: 1.2 }, g: [{ g: S.boru([[.18, .63, .10], [.28, .57, .16], [.39, .545, .21]], .048, .042, { kes: 6, seg: 3 }), renk: '#2a94b4', tur: 'parlak', cizgi: .8 }, { g: S.top(.085, { seg: 9 }), konum: [.42, .54, .22], renk: ['#ffd9a8', '#fff3d8'], tur: 'parlak' }] },
      { ad: 'ayak', cift: true, ust: 'kok', mil: [.13, .14, .16], yay: { uc: [0, -.2, .03], sert: 60, sonum: 5, guc: 1.4 }, g: [{ g: S.boru([[.13, .17, .13], [.135, .11, .18], [.14, .07, .21]], .045, .04, { kes: 6, seg: 3 }), renk: '#2a94b4', tur: 'parlak', cizgi: .8 }, { g: S.top(.095, { seg: 10, y: .72, z: 1.35 }), konum: [.145, .05, .26], renk: ['#e8703c', '#ffab66'], tur: 'parlak' }] },
      { ad: 'balon', ust: 'bas', mil: [.05, .82, .36], g: { g: S.top(.13, { seg: 9 }), konum: [.10, .80, .47], renk: ['#9fd8ff', '#f4fdff'], tur: 'parlak', cizgi: .6 } }   // uyku baloncuğu
    ];
  }
  /* ışık baloncuğu: saydam, kenarı altın, içinde gezen pembe-mavi yansıma */
  function baloncuk() {
    for (var i = 0; i < BAL.length; i++) if (!BAL[i].parent) { BAL[i].material.uniforms.uT0.value = simdi(); return BAL[i]; } if (!balG) { balG = new THREE.SphereGeometry(1, 20, 14); balG.userData.ortak = 1; }
    var m = new THREE.Mesh(balG, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uT: { value: 0 }, uT0: { value: simdi() } },
      vertexShader: 'uniform float uT,uT0; varying vec3 n; void main(){ float t=max(uT-uT0,0.), b=.22+.53*smoothstep(0.,.45,t)+.03*sin(t*11.); n=normalize(normalMatrix*normal); vec4 m=modelViewMatrix*vec4(0.,0.,0.,1.); m.xyz+=n*vec3(b*(1.+.06*sin(t*9.)),b*(1.-.06*sin(t*9.)),b); m.x+=sin(t*5.)*.10; m.y+=.30; gl_Position=projectionMatrix*m; }',
      fragmentShader: 'uniform float uT; varying vec3 n; void main(){ vec3 q=normalize(n); float r=length(q.xy), k=smoothstep(.35,1.,r); vec3 c=mix(vec3(1.,.93,.60),vec3(1.,.72,.22),smoothstep(.6,1.,r)); c=mix(c,vec3(1.,.62,.72),.55*smoothstep(.55,.95,sin(q.x*3.+q.y*4.+uT*3.))*k); c=mix(c,vec3(.62,.92,1.),.5*smoothstep(.6,1.,sin(q.x*4.-q.y*3.-uT*2.4))*k); float a=.30+.62*k; float ka=1.-smoothstep(.16,.24,length((q.xy-vec2(-.40,.46))*vec2(1.,1.35))); ka=max(ka,1.-smoothstep(.06,.10,length(q.xy-vec2(.42,-.44)))); float ic=1.-smoothstep(.0,.42,r); c=mix(c,vec3(1.,.99,.86),max(ka,ic*.8)); a=max(a,max(ka*.95,ic*.75)); c=mix(c,vec3(.55,.26,.20),smoothstep(.95,.99,r)*.7); gl_FragColor=vec4(c,a);\n#include <colorspace_fragment>\n}' }));
    m.frustumCulled = false; m.renderOrder = 12; m.onBeforeRender = function () { m.material.uniforms.uT.value = simdi(); }; BAL.push(m); return m;
  }
  /* fenerin çevresindeki yumuşak ışıma */
  function isima(d) {
    if (!haG) { haG = new THREE.PlaneGeometry(2, 2); haG.userData.ortak = 1; }
    var m = new THREE.Mesh(haG, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uG: { value: 1 }, uB: { value: .9 } }, vertexShader: 'uniform float uB; varying vec2 q; void main(){ q=position.xy; vec4 m=modelViewMatrix*vec4(0.,0.,0.,1.); m.xy+=q*uB; m.z+=.25; gl_Position=projectionMatrix*m; }', fragmentShader: 'uniform float uG; varying vec2 q; void main(){ float r=length(q), a=pow(max(0.,1.-r),1.8); gl_FragColor=vec4(vec3(1.,.70,.24)*a*uG,1.); }' }));
    m.frustumCulled = false; m.renderOrder = 11; return m;
  }
  function birak(d, x, z, sn) { // baloncuk fenerin ucundan çıkar, ağır ağır süzülüp yerdeki daireye iner
    var g = baloncuk(); SAVAS.mermi({ gorunus: g, kaynak: d, x: d.x, z: d.z, y: 1.15 + (d.M ? d.M.y * .6 : 0), hedef: { x: x, z: z }, yay: .55, sure: sn, r: 1.1, guc: 1, itme: 1, izli: false, donmez: true, renk: '#ffd860', sesi: 'puf', bitince: function (x, z) { if (!window.EFEKT) return; P.x = x; P.y = SAVAS.yerY(x, z) + .1; P.z = z; EO.boy = 1.15; EO.renk = '#ffe08a'; EO.yatik = true; EO.sure = .4; EO.n = undefined; EFEKT.halka(P, EO); EO.yatik = false; } });
  }
  DUSMAN.tanim('fenercik', {
    can: 26, hiz: 2.5, r: .46, boy: 1.4, agir: 0, sinif: 'ucan', mesafe: 4.0, puan: 1, renkVur: '#ffe07a', renkPuf: '#cfa8ff', dost: { hal: 'ziplar' },
    kur: function (d) {
      d.kk = KUKLA.kur({ ad: 'dus_fenercik', kontur: 3, u: { uBuyu: { value: 1 }, uBt: { value: 0 }, uFen: { value: .7 } }, desen: SIS, parcalar: parcalar,
        yuz: { ust: 'bas', goz: [[.150, .955, .235], .150], egim: .48, acik: .24, ag: [0, .765, .335], agEn: .105, tur: 'saf', iris: '#7a4fc4', irisBoy: .76, ten: '#ffeecb', kas: false, yanak: [[.25, .80, .25], .09], gulus: .8 } });
      d.grup.add(d.kk.grup); d.isi = isima(d); d.grup.add(d.isi);
    },
    basla: function (d) { d.kk.sifirla(); d.M = { f: d.rnd() * 6, y: .3, ax: 0, rz: 0, ez: 1, sis: 1, fen: .7, k: 0, bal: 0, kl: .2, kr: .2, ks: 0, vx: 0, vz: 0, hx: 0, hz: 0 }; d.kk.u.uBuyu.value = 1; },
    isit: function () { return [baloncuk()]; },
    bosalt: function (d) { if (d.isi) { d.isi.material.dispose(); d.isi.removeFromParent(); d.isi = null; } for (var i = BAL.length - 1; i >= 0; i--) if (!BAL[i].parent) { BAL[i].material.dispose(); BAL.splice(i, 1); } },
    canlan: function (d, dt) {
      var M = d.M, k = d.kk, p = k.p, y = k.yuz, q = d.p || 0, t = d.t || 0, h = d.durum, bz = h === 'yenildi', se = h === 'sersem' && d.sersemSn > .4, ot = d.omur || 0, yy = .62 + sin(M.f) * .13, ax = -.20 + .20 * kis(d.hizO || 0, 0, 1), rz = sin(M.f * .6) * .10, ez = 1, si = 1, fen = .62 + .16 * sin(M.f * 1.4), hiz = 8, ka = 46, kg = .55, kt = .15, bal = 0, kl = .1, kr = .1, kb = 0, bx = 0;
      y.kirp(0); M.f += dt * 2.6; k.u.uBt.value = (k.u.uBt.value + dt * .5) % 50; k.u.uBuyu.value = yak(k.u.uBuyu.value, bz ? 0 : 1, bz ? 5 : 7, dt);
      if (h === 'uyari') { // yükselir, geriye yaslanır, karnı şiştikçe parlar
        yy = .62 + .42 * yum(0, .7, q); ax = -.42 * yum(0, .5, q); si = 1 + .62 * yum(0, .9, q) + .05 * sin(t * (12 + 24 * q)); fen = .6 + .4 * q; rz = sin(t * 34) * .05 * q; ka = 70; kl = kr = 1.1 * q; hiz = 12; if (q < .75) y.hal('mutlu').agiz(.15).bak(0, -.2); else y.hal('saskin').bak(0, 0);
      } else if (h === 'saldiri') { yy = 1.0; ax = .55 * sin(PI * min(1, q * 1.6)); si = q < .15 ? 1.5 : .72; fen = q < .15 ? 1 : .35; ez = q < .2 ? .86 : 1.08; hiz = 26; kl = kr = 1.6; y.hal('mutlu').agiz(.8); }
      else if (h === 'acik') { // esner → süzülüp konar → uyur, burnunda baloncuk → pıt, sıçrayıp uyanır
        var es = yum(0, .06, q) * (1 - yum(.24, .30, q)), uyu = yum(.26, .34, q) * (1 - yum(.90, .93, q)), uy = yum(.90, .97, q); yy = q < .10 ? .9 : -.03 + .93 * (1 - yum(.10, .32, q)) + uy * .75; hiz = 13; ax = -.34 * es - .16 * uyu; rz = uyu * (.20 + .05 * sin(t * 3.4)); ez = 1 + .10 * es + uyu * .05 * sin(t * 3.4) - .05 * uyu; si = .88 + .06 * uyu * sin(t * 3.4); fen = .30 * (1 - uyu) + .10 + .5 * uy; ka = uy ? 60 : es ? 26 : 0; kg = .5; kt = uyu ? -.75 : .1; kl = kr = 2.1 * es - .5 * uyu; kb = uyu; bal = uyu * (.75 + .45 * sin(t * 3.4 + .6)); if (uy > 0) y.hal('saskin'); else if (uyu > .3) y.hal('uykulu').kirp(1).agiz(.12); else y.hal('uykulu').kirp(.9 * es).agiz(1).gulus(0);
      } else if (se) { yy = -.02; ax = cos(t * 5) * .16; rz = sin(t * 5) * .22; fen = .3; ka = 14; kt = -.3; y.hal('sersem'); }
      else if (bz) { fen = 1; si = 1.08 + .06 * sin(t * 12); if (d.puf === false) { yy = .2; y.hal('saskin'); kl = kr = 1.8; } else { yy = .12 + .06 * sin(t * 9); rz = sin(t * 8) * .12; ax = -.08; kl = .3; kr = .2; y.hal(t % 1 < .55 ? 'sevinc' : 'mutlu'); } }
      else if (h === 'dogus') { yy = .62 * yum(0, .8, q); fen = q; hiz = 20; y.hal('saskin'); }
      else { bx = sin(M.f * .5) * .4; y.hal('dur').bak(bx, .1); }
      M.y = yak(M.y, yy, hiz, dt); M.ax = yak(M.ax, ax, 13, dt); M.rz = yak(M.rz, rz, 14, dt); M.ez = yak(M.ez, ez, 20, dt); M.ks += ((si - M.sis) * 320 - M.ks * 17) * min(dt, .02); M.sis += M.ks * min(dt, .02); M.fen = yak(M.fen, fen, 12, dt); M.bal = yak(M.bal, bal, bal ? 9 : 40, dt); M.kl = yak(M.kl, kl, 18, dt); M.kr = yak(M.kr, kr, 20, dt); M.kt = yak(M.kt || 0, kt, 12, dt);
      M.k += ka * dt; var c = ka ? sin(M.k) * kg : 0; k.u.uFen.value = kis(M.fen, 0, 1);
      p.kok.position.y = .50 + M.y - (ka > 40 ? c * .03 : 0); p.kok.rotation.set(M.ax, 0, M.rz); var w = 1 / Math.sqrt(M.ez); p.kok.scale.set(w, M.ez, w); p.bas.rotation.set(M.ax * -.35 + kb * .22, 0, kb * .12); var f = max(.4, M.sis); p.fener.scale.set(f, f, f); p.fener.rotation.x = -.25 * (f - 1);
      p.kanatL.rotation.set(0, kb * -.5, c + M.kt); p.kanatR.rotation.set(0, kb * .5, -c - M.kt); p.kolL.rotation.z = M.kl; p.kolR.rotation.z = -M.kr; p.kolR.rotation.y = 0; p.kolR.scale.setScalar(1); p.antenL.rotation.set(kb * .75, 0, -kb * .5); p.antenR.rotation.set(kb * .75, 0, kb * .5); p.balon.scale.setScalar(max(.001, M.bal));
      if (d.isi) { var u = d.isi.material.uniforms; u.uG.value = .10 + .50 * M.fen * M.fen; u.uB.value = .55 + .55 * f * (.5 + .5 * M.fen); d.isi.position.set(0, .37 + M.y, 0); } if (window.EFEKT && EFEKT.golge && d.golgeY !== undefined) d.golgeY = M.y;
    },
    el: function (d, k, s) { // eli yana açık sallar: yüksek kameradan gülen yüzünü kapatmaz
      var a = d.kk.p.kolR, b = d.kk.p.kolL; a.rotation.z = a.rotation.z * (1 - k) - (.85 + .45 * s) * k; a.rotation.y = 0; a.scale.setScalar(1 + .7 * k); b.rotation.z = b.rotation.z * (1 - k) + .35 * k; d.grup.rotation.z = -.1 * s * k;
    },
    saldirilar: [{
      ad: 'baloncuk', menzil: [1.2, 7.2], uyari: .75, sure: .32, acik: 1.6, bekle: 1.9, don: 6, kilit: 1, ses: 'y_fenercik',
      basla: function (d) { var M = d.M; M.hx = d.hedef.x; M.hz = d.hedef.z; M.vx = M.vz = 0; d.birakti = d.esnedi = false; },
      uyar: function (d, q, dt) { var M = d.M; if (dt > 0) { M.vx = yak(M.vx, (d.hedef.x - M.hx) / dt, 8, dt); M.vz = yak(M.vz, (d.hedef.z - M.hz) / dt, 8, dt); M.hx = d.hedef.x; M.hz = d.hedef.z; } },
      acikta: function (d) { if (!d.esnedi) { d.esnedi = true; SAVAS.ses('esneme', { guc: .5, hiz: 1.35 }); } },
      yap: function (d, q) { // yürüyenin biraz önüne bırakır (en çok 1,5 u): dümdüz koşan da yön değiştirmeli
        if (d.birakti || q < .12) return; d.birakti = true; var M = d.M, u = Math.hypot(M.vx, M.vz), k = u > .01 ? min(1.5, u * .4) / u : 0, x = M.hx + M.vx * k, z = M.hz + M.vz * k, sn = 1.0 * (window.ZORLUK ? max(.85, min(1.15, ZORLUK.uyari())) : 1); SAVAS.ses('baloncuk', { guc: .6 }); birak(d, x, z, sn);
        if (d.seckin) for (var i = -1; i < 2; i += 2) { var a = Math.atan2(x - d.x, z - d.z) + i * PI / 2; birak(d, x + sin(a) * 2.5, z + cos(a) * 2.5, sn + .25); }
      }
    }]
  });
})();
