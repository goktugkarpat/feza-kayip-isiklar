/* RUYACIK · Rüya Baloncuğu (tepe, yakın, orta). Sabun köpüğünün içinde yaşayan minik rüya bulutu; kılıktan kılığa girer:
   0 kozalak: yuvarlanır (çizgi) · 1 penguen: sırtüstü yatıp kayar (uzun ince çizgi) · 2 kitap: iki kapağını önünde "şak" diye kapatır (yay).
   Her numaradan sonra kılık değiştirir: baloncuk altın gibi parlar, içi gökkuşağı olup döner (ZAYIF AN, 1,5 sn). Yenilince baloncuk patlar. Sahibi: y_tepe. Çizim: kukla 2 + baloncuk 1 */
(function () {
  'use strict';
  var S = window.SEKIL, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, max = Math.max, min = Math.min, kis = MV.kis, yum = MV.yum, yak = MV.yak, P = { x: 0, y: 0, z: 0 }, OY = .80, KIL = ['koz', 'pen', 'kit'];
  /* uKil: x kozalak, y penguen, z kitap payı (0..1); gövdenin (parlak, macenta boyalı bulut) rengi buradan gelir. uIsi: değişirken gökkuşağı */
  var RENK = 'if(id>.5&&id<1.5&&c.r>c.g*1.6&&c.b>c.g*1.6){ float bt=c.r*1.35; vec3 bn=normalize(p-vec3(0.,.80,0.)); float yz=smoothstep(.10,.34,bn.z-abs(bn.x)*.22);' +
    ' float dn=gr(p.xy*3.2+vec2(uBt*.8,p.z*2.)); vec3 bul=mix(R(196,184,255),R(255,206,238),smoothstep(.3,.7,dn)); bul=mix(bul,R(190,232,255),smoothstep(.55,.85,gr(p.yx*2.7-uBt*.6)));' +
    ' vec2 kq=vec2(atan(bn.x,bn.z)*2.55,p.y*6.5); kq.x+=.5*mod(floor(kq.y),2.); vec2 kf=fract(kq)-vec2(.5,.75); float kd=length(kf*vec2(1.,.85)); vec3 koz=mix(R(158,98,58),R(214,150,92),smoothstep(.62,.10,kd)); koz=mix(koz,R(104,58,40),ks(.50,kd)*(1.-ks(.62,kd))); koz=mix(koz,R(255,222,176),yz);' +
    ' vec3 pen=mix(R(58,84,158),R(250,252,255),ks(.30,bn.z-abs(abs(bn.x)-.26)*.55+min(0.,.55-bn.y)*.9));' +
    ' float cz=1.-ks(.10,abs(fract(p.y*8.)-.5)); vec3 kit=mix(R(255,244,214),R(112,146,214),cz*.75*(1.-yz));' +
    ' float kt=clamp(1.-uKil.x-uKil.y-uKil.z,0.,1.); c=(bul*kt+koz*uKil.x+pen*uKil.y+kit*uKil.z)*bt;' +
    ' vec3 gk=.62+.38*cos(6.283*(p.y*.9+p.x*.35+uBt*2.2+vec3(0.,.33,.67))); c=mix(c,gk*1.05,uIsi*.75*(1.-yz*.55)); duz=max(duz,uIsi*.3); }';
  var SIS = 'float sg=gr(vec2(p.x*3.+p.z*2.,p.y*2.4-uBt)); float bs=smoothstep(.95,.30,p.y+sg*.42); c=mix(c,c*vec3(.76,.58,1.)+vec3(.06,.02,.14),uBuyu*bs*.45*(1.-uIsi));';
  function halkaL(n, r, y, eg, boy, renk, kay) { // kozalağın dışarı taşan pulları (yüzün önü boş)
    var L = [], V = THREE.Vector3; for (var i = 0; i < n; i++) { var a = (i + (kay || 0)) / n * 2 * PI; if (cos(a) > .52) continue; var e = new V(sin(a) * cos(eg), sin(eg), cos(a) * cos(eg)).normalize(); L.push({ g: S.top(.13, { seg: 6, y: boy * 6.5, z: .55 }), M: new THREE.Matrix4().compose(new V(sin(a) * r, y, cos(a) * r), new THREE.Quaternion().setFromUnitVectors(new V(0, 1, 0), e), new V(1, 1, 1)), renk: renk, cizgi: .6 }); } return L;
  }
  function parcalar() {
    var mc = '#ff00ff';
    return [
      { ad: 'kok', mil: [0, OY, 0] },
      { ad: 'govde', ust: 'kok', mil: [0, OY, 0], g: [{ tur: 'parlak', g: S.hamur([
        { top: [0, .80, 0], r: [.40, .37, .35], renk: mc }, { top: [.23, .56, .02], r: .20, renk: mc, cift: true }, { top: [0, .50, .04], r: .20, renk: mc }, { top: [.27, 1.03, -.06], r: .175, renk: mc, cift: true }, { top: [0, 1.17, -.04], r: .20, renk: mc }, { top: [0, .82, -.24], r: .24, renk: mc }], { k: .07, n: 14, golge: .6 }) }] },
      { ad: 'el', cift: true, ust: 'govde', mil: [.38, .74, .10], yay: { uc: [.15, 0, .05], sert: 90, sonum: 7, guc: 1.1 }, g: { tur: 'parlak', g: S.top(.115, { seg: 9 }), konum: [.45, .72, .14], renk: mc, cizgi: .8 } },
      { ad: 'koz', ust: 'govde', mil: [0, OY, 0], g: halkaL(9, .36, .98, .45, .17, ['#8a5232', '#d99a5e'], 0).concat(halkaL(10, .41, .72, .05, .16, ['#7a4630', '#cf8f55'], .5), [
        { g: S.tombul([[0, 1.14], [.20, 1.13], [.27, 1.17], [.20, 1.28], [0, 1.33]], 10), renk: ['#7a4630', '#b87848'], tur: 'tahta', cizgi: .8 }, { g: S.yaprak(.17, .34, .8, { seg: 4, kes: 5, kalin: .2 }), konum: [.02, 1.30, 0], donme: [0, .9, -.55], renk: ['#3fa65a', '#9be07a'], tur: 'yaprak', cizgi: .7 }, { g: S.yaprak(.15, .28, .8, { seg: 4, kes: 5, kalin: .2 }), konum: [-.02, 1.30, 0], donme: [0, -1.2, .6], renk: ['#3fa65a', '#9be07a'], tur: 'yaprak', cizgi: .7 }]) },
      { ad: 'pen', ust: 'govde', mil: [0, OY, 0], g: [
        { g: S.koni(.095, .19, { kes: 8, seg: 3, uc: .3, yassi: .62 }), konum: [0, .765, .31], donme: [PI / 2 - .1, 0, 0], renk: ['#ff8f2e', '#ffb84a'], tur: 'parlak', cizgi: .7 },
        { g: S.halka(.345, .078, { kes: 6, seg: 14 }), konum: [0, .575, 0], donme: [PI / 2, 0, 0], renk: '#ff6f7d', tur: 'kumas', cizgi: .8 }, { g: S.kutu(.13, .26, .06, .03), konum: [.20, .46, .29], donme: [-.25, .3, .2], renk: ['#ffd0a8', '#ff6f7d', '#ff6f7d'], tur: 'kumas', cizgi: .7 },
        { g: S.top(.12, { seg: 8, y: .5, z: 1.4 }), konum: [.16, .40, .12], renk: '#ff9a3a', cizgi: .7 }, { g: S.top(.12, { seg: 8, y: .5, z: 1.4 }), konum: [-.16, .40, .12], renk: '#ff9a3a', cizgi: .7 }] },
      { ad: 'kanat', cift: true, ust: 'pen', mil: [.36, .88, 0], yay: { uc: [.2, -.25, 0], sert: 90, guc: 1 }, g: { g: S.top(.20, { seg: 9, x: .36, z: .7, y: 1.05 }), konum: [.45, .74, 0], donme: [0, 0, .42], renk: ['#4a6fc4', '#3a549e'], tur: 'parlak', cizgi: .8 } },
      { ad: 'kit', ust: 'govde', mil: [0, OY, 0], g: [{ g: S.kutu(.13, .98, .10, .04), konum: [0, .84, -.36], renk: '#c9963a', tur: 'metal', cizgi: .7 }, { g: S.kutu(.09, .34, .03, .01), konum: [.10, .32, -.30], donme: [.1, 0, -.12], renk: '#ff6f8f', tur: 'kumas', cizgi: .6 }] },
      { ad: 'kapak', cift: true, ust: 'kit', mil: [.05, .84, -.36], g: [
        { g: S.kutu(.60, .96, .06, .03), konum: [.36, .84, -.36], renk: function (x, y, z, nx, ny, nz, c) { c.set(abs(y) > .40 || x > .24 ? '#ffd56a' : '#3f9fb0'); }, tur: 'boya' }, { g: S.kutu(.52, .84, .10, .04, { bom: .5 }), konum: [.32, .84, -.29], renk: '#fff6dc', tur: 'boya', cizgi: .6 }] }
    ];
  }
  /* sabun köpüğü: kenarı yanardöner, içi açık; uParla: altın ışıma; altında mor sis kıvrımı ve pırıltı */
  var KG = null;
  function kopuk() {
    if (!KG) { KG = new THREE.SphereGeometry(.74, MV.pc ? 30 : 20, MV.pc ? 20 : 13); KG.userData.ortak = 1; }
    var m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uT: { value: 0 }, uParla: { value: 0 }, uSis: { value: 1 }, uOr: MV.ortam || { value: new THREE.Color(1, 1, 1) } },
      vertexShader: 'uniform float uT; varying vec3 vK,vD,vB; void main(){ vK=normalize(position); vec3 q=position*(1.+.022*sin(uT*5.+vK.y*5.+vK.x*3.)+.016*sin(uT*7.3-vK.z*6.)); vec4 g=modelViewMatrix*vec4(q,1.); vB=normalize(-g.xyz); vD=normalize(normalMatrix*vK); gl_Position=projectionMatrix*g; }',
      fragmentShader: 'uniform float uT,uParla,uSis; uniform vec3 uOr; varying vec3 vK,vD,vB; float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*4375.85); }\n' +
        'void main(){ vec3 n=normalize(vD); float f=1.-max(dot(n,normalize(vB)),0.); vec3 yd=.70+.30*cos(6.283*(f*1.1+vK.y*.45+uT*.10+vec3(.0,.30,.62))); float kn=smoothstep(.45,1.,f); float a=.12+.70*kn; vec3 c=mix(vec3(.93,.96,1.),yd,.75);' +
        ' float ds=sin(vK.y*7.+sin(vK.x*4.+uT)*1.3+vK.z*3.-uT*1.4); float s=uSis*smoothstep(.10,-.70,vK.y)*(.55+.35*ds); c=mix(c,vec3(.62,.34,.98),clamp(s*1.4,0.,1.)*.8); a=max(a,s*.62);' +
        ' vec2 q=vec2(atan(vK.x,vK.z)*3.2,asin(clamp(vK.y,-1.,1.))*4.2); vec2 k=floor(q); float r=h(k),st=max(0.,sin(uT*4.+r*50.)); float pi=(1.-smoothstep(.10*st,.10*st+.06,length(fract(q)-.5)))*step(.62,r)*st*uSis*step(abs(vK.y),.80); c=mix(c,vec3(1.,.95,1.),pi); a=max(a,pi*.95);' +
        ' float pr=uParla*(.75+.25*sin(uT*16.)); c=mix(c,mix(vec3(1.,.62,.10),vec3(1.,.86,.36),kn),pr*.95); a=mix(a,.52+.48*smoothstep(.10,.70,f),pr);' +
        ' float l1=length((n.xy-vec2(-.46,.56))*vec2(1.,1.5)),l2=length(n.xy-vec2(.50,-.52)); float pl=max(1.-smoothstep(.13,.17,l1),(1.-smoothstep(.05,.08,l2))*.8); c=mix(c,vec3(1.),pl); a=max(a,pl*.92);' +
        ' float mu=smoothstep(.86,.96,f); c=mix(c,vec3(.36,.24,.62),mu*.75*(1.-pr*.6)); gl_FragColor=vec4(c*mix(uOr,vec3(1.),.5),a);\n#include <colorspace_fragment>\n}' });
    var a = new THREE.Mesh(KG, m); a.name = 'kopuk'; a.renderOrder = 3; return a;
  }
  function yer(d, y) { P.x = d.x; P.y = (d.y || 0) + (y || 0); P.z = d.z; return P; }
  function degistir(d) { d.kil = (d.kil + 1 + (d.rnd() < .3 ? 1 : 0)) % 3; }
  function kilikMi(i) { return function (d) { return d.kil === i; }; }
  function dal(d, r, dt, hiz) { // öne atılır; değdiğine bir kez
    d.x += sin(d.yon) * hiz * dt; d.z += cos(d.yon) * hiz * dt; if (SAVAS.it(d, d.r)) d.carpti = true;
    if (!d.vurdu && SAVAS.vur({ kaynak: d, takim: 'dusman', bicim: { tur: 'daire', x: d.x + sin(d.yon) * .2, z: d.z + cos(d.yon) * .2, r: r }, guc: 1, itme: 1 }) > 0) d.vurdu = true;
  }
  DUSMAN.tanim('ruyacik', {
    can: 105, hiz: 2.5, r: .62, boy: 1.65, agir: .2, sinif: 'yakin', mesafe: 2.0, puan: 2, renkVur: '#ffd9f4', renkPuf: '#d9b8ff', tacY: 1.02,
    kur: function (d) {
      d.kk = KUKLA.kur({ ad: 'dus_ruyacik', kontur: 2.8, u: { uBuyu: { value: 1 }, uBt: { value: 0 }, uIsi: { value: 0 }, uKil: { value: new THREE.Vector3() } }, desen: RENK + SIS, parcalar: parcalar,
        yuz: { ust: 'govde', goz: [[.150, .900, .285], .140], egim: .34, acik: .22, ag: [0, .700, .335], agEn: .10, agEgim: .1, tur: 'saf', iris: '#3f6fd8', irisBoy: .74, ten: '#f3dcff', yanak: [[.270, .745, .27], .095], yanakRenk: '#ff8fb8', gulus: .7 } });
      d.kopuk = kopuk(); d.kopuk.position.y = OY; d.grup.add(d.kk.grup, d.kopuk);
    },
    bosalt: function (d) { if (d.kopuk) d.kopuk.material.dispose(); },
    basla: function (d) { d.kk.sifirla(); d.M = { f: d.rnd() * 6, h: 0, ax: 0, rz: 0, ry: 0, y: 0, ez: 1, eg: 1, ka: 0, isi: 0, k: [0, 0, 0], v: [0, 0, 0] }; d.kil = Math.floor(d.rnd() * 3) % 3; d.gecis = false; d.kopuk.visible = true; d.kk.u.uBuyu.value = 1; d.patladi = false; },
    yenildi: function (d) { d.patladi = false; },
    canlan: function (d, dt) {
      var M = d.M, kk = d.kk, p = kk.p, y = kk.yuz, u = kk.u, ku = d.kopuk.material.uniforms, q = d.p || 0, t = d.t || 0, h = d.durum, kl = d.kil, hz = kis(d.hizO || 0, 0, 1.3), i, a;
      var ax = 0, rz = 0, ry = 0, yy = 0, ez = 1, eg = 1, ka = .55, isi = 0, e1 = 0, e2 = 0, kn = .2, hiz = 14, don = false, gost = 1;
      M.h = yak(M.h, hz, 8, dt); M.f += dt * (2.2 + 3.4 * M.h); u.uBt.value = (u.uBt.value + dt * .5) % 50; ku.uT.value = (ku.uT.value + dt) % 200; u.uBuyu.value = yak(u.uBuyu.value, h === 'yenildi' ? 0 : 1, 6, dt); ku.uSis.value = u.uBuyu.value; y.bak(0, .05);
      if (h === 'uyari') {
        a = yum(0, .4, q); var ti = yum(.35, 1, q);
        if (kl === 0) { ax = -.55 * a; ez = 1 - .18 * a; yy = -.06 * a + .05 * abs(sin(t * 22)) * ti; rz = sin(t * 34) * .07 * ti; e1 = e2 = 1.0 * a; y.hal('hinzir').kas(.4).kapak(0); }                  // geri yaslanır, titrer
        else if (kl === 1) { ax = -.85 * a + .4 * sin(PI * a); yy = -.12 * a; ez = 1 + .06 * a; kn = .3 + 1.0 * a + .45 * sin(t * 26) * ti; rz = sin(t * 20) * .10 * ti; y.hal('mutlu'); }                             // hoplayıp sırtüstü yatar, kanat ve ayak çırpar
        else { yy = .28 * a; ax = -.30 * a; ka = .55 - 1.15 * a + .07 * sin(t * 30) * ti; ez = 1 + .10 * a; e1 = e2 = .9 * a; y.hal('saskin').agiz(.8); }                                       // yükselir, kapaklarını kocaman açar
        hiz = 16;
      } else if (h === 'saldiri') {
        hiz = 40; if (kl === 0) { don = true; M.ax += dt * 15; y.hal('saskin'); } else if (kl === 1) { ax = -.95; yy = -.14; ez = 1.12; kn = 1.6; rz = sin(t * 24) * .22; y.hal('sevinc'); } else { ax = q < .3 ? -.35 : -.12; yy = .02; ka = q < .30 ? -.6 : 1.42; ez = q < .3 ? 1.12 : .80; e1 = e2 = -.6; y.hal('saskin').mutlu(q > .3 ? 1 : 0); }
      } else if (h === 'acik') { // KILIK DEĞİŞTİRİR: altın gibi parlar, döner, içi gökkuşağı
        a = yum(0, .16, q) * (1 - yum(.88, 1, q)); isi = a; ry = 4 * PI * yum(.24, .66, q); yy = .10 * a + .06 * sin(t * 7); eg = 1 + .20 * a + .045 * sin(t * 13) * a; ez = 1 + .10 * sin(t * 11) * a; rz = .16 * sin(t * 5) * a; e1 = 1.0 * a + .3 * sin(t * 9); e2 = 1.0 * a - .3 * sin(t * 9); gost = q > .06 && q < .80 ? 0 : 1; y.hal('saskin').agiz(.45); if (d.ezik > .12) y.mutlu(1);
        if (window.EFEKT && a > .5 && d.rnd() < dt * 11) EFEKT.kivilcim(yer(d, .9), { n: 2, boy: .55, renk: ['#ff8fc0', '#ffd65a', '#8fd8ff', '#b9f08a'][Math.floor(d.rnd() * 4)] });
        if (q > .45 && !d.gecis) { d.gecis = true; degistir(d); } if (q >= .80 && d.gecis === true) { d.gecis = 2; if (window.EFEKT) EFEKT.halka(yer(d, .85), { boy: 1.1, renk: '#ffe9a0' }); SAVAS.ses('puf', { guc: .4, hiz: 1.7 }); }
      } else if (h === 'sersem') { rz = sin(t * 5) * .26; ax = cos(t * 5) * .16; e1 = .5 * sin(t * 6); e2 = -e1; y.hal('sersem'); }
      else if (h === 'yenildi') { gost = 0; ez = .96 + .12 * abs(sin(t * 10)); rz = .12 * sin(t * 9); e1 = .2; e2 = 1.5 + .7 * sin(t * 17); y.hal(d.puf === false ? 'saskin' : 'sevinc'); if (!d.patladi) { d.patladi = true; d.kopuk.visible = false; if (window.EFEKT) EFEKT.halka(yer(d, .85), { boy: 1.35, renk: '#d6f0ff' }); SAVAS.ses('zipla', { guc: .6, hiz: 1.9 }); } }
      else if (h === 'dogus') { eg = .4 + .6 * yum(0, .7, q) + .15 * sin(PI * q); yy = .4 * (1 - q); gost = q > .5 ? 1 : 0; y.hal('saskin'); }
      else { // süzülür: baloncuk gibi iner çıkar; kılığına göre hâl takınır
        yy = .07 + .07 * sin(M.f); ez = 1 + .035 * sin(M.f * 1.7); ax = -.24 + .12 * M.h; rz = .08 * sin(M.f * .7); y.hal('dur').kas(.55).bak(sin(M.f * .35) * .35 * (1 - M.h), .1); e1 = e2 = .25 * sin(M.f * 1.2);
        if (kl === 0) { yy = abs(sin(M.f * 1.5)) * .20 * (.35 + .65 * M.h); ez = 1 + (abs(sin(M.f * 1.5)) - .5) * .12; } else if (kl === 1) { rz = .22 * sin(M.f * 1.6) * (.4 + .6 * M.h); kn = .35 + .25 * sin(M.f * 3.2); } else { ka = .45 + .42 * sin(M.f * 2.4); yy += .10; }
      }
      if (!don) { if (M.ax > PI) M.ax = Math.atan2(sin(M.ax), cos(M.ax)); M.ax = yak(M.ax, ax, hiz, dt); } M.rz = yak(M.rz, rz, 15, dt); M.y = yak(M.y, yy, max(hiz, 18), dt); M.ez = yak(M.ez, ez, 22, dt); M.eg = yak(M.eg, eg, 20, dt); M.ka = yak(M.ka, ka, h === 'saldiri' ? 45 : 16, dt); M.isi = yak(M.isi, isi, 14, dt); M.e1 = yak(M.e1 || 0, e1, 18, dt); M.e2 = yak(M.e2 || 0, e2, 22, dt); M.kn = yak(M.kn || 0, kn, 22, dt);
      p.kok.position.y = OY + M.y; p.kok.rotation.set(M.ax, ry, M.rz); var w = 1 / Math.sqrt(max(.5, M.ez)); p.kok.scale.set(w, M.ez, w); d.kopuk.position.y = OY + M.y; d.kopuk.rotation.set(don ? M.ax : M.ax * .3, 0, M.rz * .5); d.kopuk.scale.set(M.eg * (2 - M.ez), M.eg * M.ez, M.eg * (2 - M.ez));
      for (i = 0; i < 3; i++) { var hd = i === kl && gost ? 1 : 0; M.v[i] += ((hd - M.k[i]) * 260 - M.v[i] * 17) * min(dt, .033); M.k[i] = kis(M.k[i] + M.v[i] * min(dt, .033), 0, 1.25); if (!hd && M.k[i] < .02) { M.k[i] = 0; M.v[i] = 0; } p[KIL[i]].scale.setScalar(max(.001, M.k[i])); }
      u.uKil.value.set(min(1, M.k[0]), min(1, M.k[1]), min(1, M.k[2])); u.uIsi.value = M.isi; ku.uParla.value = M.isi;
      var el = 1 - .999 * min(1, M.k[1]); p.elL.scale.setScalar(el); p.elR.scale.setScalar(el); p.elL.rotation.z = M.e1; p.elR.rotation.z = -M.e2; p.kanatL.rotation.z = M.kn; p.kanatR.rotation.z = -M.kn; p.kapakL.rotation.y = -M.ka; p.kapakR.rotation.y = M.ka; a = .36 * yum(.6, 1.4, M.ka); p.kapakL.position.x = .05 + a; p.kapakR.position.x = -.05 - a;
    },
    saldirilar: [
      { ad: 'yuvar', kosul: kilikMi(0), menzil: [0, 4.6], uyari: .9, sure: .60, acik: 1.6, bekle: 1.2, isaret: { tur: 'cizgi', boy: 4.6, en: 1.25 }, ses: 'zipla', basla: function (d) { d.gecis = false; d._iz = 0; }, yap: function (d, p, dt) { dal(d, .62, dt, 4.2 / .60); if ((d._iz -= dt) < 0) { d._iz = .07; if (window.EFEKT) EFEKT.toz(yer(d, .1), { n: 2, boy: .32, renk: '#d8c0a8' }); } } },
      { ad: 'kay', kosul: kilikMi(1), menzil: [0, 6.0], uyari: .9, sure: .62, acik: 1.6, bekle: 1.2, isaret: { tur: 'cizgi', boy: 6.2, en: .95 }, ses: 'zipla', basla: function (d) { d.gecis = false; d._iz = 0; }, yap: function (d, p, dt) { dal(d, .48, dt, 5.8 / .62 * 1.3 * (1 - .46 * p)); if ((d._iz -= dt) < 0) { d._iz = .06; if (window.EFEKT) EFEKT.toz(yer(d, .1), { n: 2, boy: .30, renk: '#e6f6ff' }); } } },
      { ad: 'sak', kosul: kilikMi(2), menzil: [0, 3.0], uyari: .95, sure: .42, acik: 1.6, bekle: 1.2, isaret: { tur: 'yay', r: 2.5, aci: 1.9 }, basla: function (d) { d.gecis = false; d._sak = false; },
        yap: function (d, p, dt) { if (p < .35) { d.x += sin(d.yon) * 2.6 * dt; d.z += cos(d.yon) * 2.6 * dt; SAVAS.it(d, d.r); } else if (!d._sak) { d._sak = true; SAVAS.vur({ kaynak: d, takim: 'dusman', bicim: { tur: 'yay', x: d.x, z: d.z, yon: d.yon, r: 2.4, aci: 1.9 }, guc: 1, itme: 1.4 }); SAVAS.ses('vurAhsap', { guc: .9, hiz: 1.2 }); if (window.EFEKT) { yer(d, .8); P.x += sin(d.yon) * 1.1; P.z += cos(d.yon) * 1.1; EFEKT.halka(P, { boy: .9, renk: '#fff3c4' }); EFEKT.kivilcim(P, { n: 5, boy: .5, renk: '#fff0b0' }); } } } }
    ],
    el: function (d, k, s) { d.kk.p.elR.rotation.z = -(1.35 + .75 * s) * k; },
    dost: { hal: 'ziplar' }
  });
})();
