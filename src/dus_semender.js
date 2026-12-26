/* IŞIK SEMENDERİ (Ejderha Vadisi, yakın, orta): uzun, yumuşak; koşarken yerde sıcak ışık izi bırakır, Feza'nın çevresinde daire çizer. Daire kapanınca içi parlar;
   sonra önündeki kuyruğu kendi kuyruğu sanmayıp yakalar, dönüp şaşırır (zayıf an). Sahibi: y_vadi. */
(function () {
  'use strict';
  const S = SEKIL, sin = Math.sin, cos = Math.cos, PI = Math.PI, abs = Math.abs, kis = MV.kis, yum = MV.yum, yak = MV.yak, P = { x: 0, y: 0, z: 0 }, R = 2.0, N = 72, OMUR = 3;
  const SIS = 'float bs=smoothstep(0.62,.0,p.y+gr(vec2(p.x*3.+p.z*2.,p.y*2.-uBt))*.36)*uBuyu; c=mix(c,c*vec3(.66,.52,.95)+vec3(.11,.03,.21),bs*.72); { vec2 sg=vec2(p.x+p.y*.7,p.z-uBt*.10)*8., sh=floor(sg), sf=fract(sg)-.5; float sr=hs(sh), st=max(0.,sin(uBt*7.+sr*40.)), sy=(1.-ks(0.,abs(sf.x)*abs(sf.y)*16.+length(sf)*.8-.44*st))*step(.66,sr)*uBuyu*smoothstep(1.15,0.35,p.y); c=mix(c,vec3(.95,.84,1.),sy); duz=max(duz,sy); }', SP = { x: 0, y: 0, z: 0 };
  const sisU = u => Object.assign(u || {}, { uBuyu: { value: 1 }, uBt: { value: 0 } });
  function sis(d, dt) { const u = d.kk.u, yen = d.durum === 'yenildi'; u.uBt.value = (u.uBt.value + dt * .5) % 50; u.uBuyu.value += ((yen ? 0 : 1) - u.uBuyu.value) * (1 - Math.exp(-6 * dt)); if (!yen && window.EFEKT && EFEKT.kivilcim && (d.sisT = (d.sisT || .6) - dt) < 0) { d.sisT = .9 + d.rnd() * .9; const a = d.rnd() * 6.28, r = d.r * d.olcek; SP.x = d.x + Math.sin(a) * r; SP.z = d.z + Math.cos(a) * r; SP.y = (d.y || 0) + d.boy * d.olcek * (.3 + d.rnd() * .6); EFEKT.kivilcim(SP, { n: 1, boy: .2, renk: '#c79bff' }); } }
  const TEN = '#3f7fd0', KOYU = '#2f5fae', KARIN = '#ffe9b8', SOLUNGAC = ['#ff6f8f', '#ffb27a'];
  /* sırtındaki altın benekler: [x, z, yarıçap]; uyarıda kuyruktan başa sırayla yanar (uDol) */
  const BNK = [[0, -1.0, .055], [.015, -.80, .062], [-.03, -.60, .070], [.07, -.40, .072], [-.08, -.22, .080], [.09, -.03, .085], [-.09, .14, .070], [0, .36, .075], [.17, .33, .055], [-.17, .33, .055], [.20, -.18, .04], [-.21, .02, .045]]
    .map(b => `{ float e1=length(p.xz-vec2(${b[0].toFixed(3)},${b[1].toFixed(3)}))-${b[2].toFixed(3)}; if(e1<bd){ bd=e1; bz=${b[1].toFixed(3)}; } }`).join('');
  const BENEK = `if(id<.5&&vNo.y>.05){ float bd=9.,bz=0.; ${BNK} float yn=smoothstep(-.12,.05,uDol*1.65-(bz+1.12)); vec3 bc=mix(vec3(1.,.76,.22),vec3(1.,.96,.66),yn); float bk=1.-ks(0.,bd); c=mix(c,c*vec3(.55,.55,.75),1.-ks(.018,bd)); c=mix(c,bc,bk); c=mix(c,vec3(1.,.80,.34),(1.-smoothstep(0.,.13,bd))*(1.-bk)*yn*.38); duz=max(duz,bk*(.35+.65*yn)); }`;
  function parcalar() {
    const bacak = (z, r) => ({ g: S.hamur([{ kap: [[.17, .22, z], [.33, .13, z + .03]], r0: .085, r1: .07, renk: TEN }, { top: [.37, .06, z + .08], r: [.10, .055, .12], renk: KOYU }], { k: .07, n: 7 }) });
    const sol = (a, b, y, z) => ({ g: S.yaprak(.15, b, .45, { kalin: .3, seg: 4, uc: .55 }), konum: [.29, y, z], donme: [-.55, .15, a], cift: true, renk: SOLUNGAC, tur: 'yaprak', cizgi: .85 });
    return [
      { ad: 'kok', mil: [0, .22, -.05] },
      { ad: 'on', ust: 'kok', mil: [0, .24, -.05], g: { g: S.hamur([
        { kap: [[0, .25, .20], [0, .25, -.02]], r0: .20, r1: .215, renk: TEN, kemik: 'on' }, { kap: [[0, .25, -.08], [0, .24, -.30]], r0: .215, r1: .185, renk: TEN, kemik: 'arka' },
        { kap: [[0, .23, -.36], [0, .22, -.56]], r0: .165, r1: .135, renk: TEN, kemik: 'kuy1' }, { kap: [[0, .21, -.62], [0, .21, -.82]], r0: .125, r1: .10, renk: TEN, kemik: 'kuy2' }, { kap: [[0, .21, -.87], [0, .24, -1.08]], r0: .092, r1: .06, renk: TEN, kemik: 'kuy3' },
        { top: [0, .43, .46], r: [.37, .28, .31], renk: TEN, kemik: 'bas' }, { top: [0, .35, .66], r: [.29, .17, .19], renk: '#a9d8ff', kemik: 'bas', k: .10 },
        { boya: [0, .10, .1], r: [.17, .14, .55], renk: KARIN, sert: .7 }, { boya: [0, .26, .72], r: [.24, .09, .16], renk: KARIN, sert: .7 }, { boya: [.07, .47, .815], r: [.022, .018, .04], cift: true, renk: KOYU, sert: 1 }], { k: .12, n: 34, gecis: .3 }) } },
      { ad: 'bas', ust: 'on', mil: [0, .32, .24], g: [sol(-.75, .34, .52, .34), sol(-1.25, .38, .43, .31), sol(-1.8, .30, .34, .30)] },
      { ad: 'arka', ust: 'on', mil: [0, .24, -.10] }, { ad: 'kuy1', ust: 'arka', mil: [0, .22, -.36] }, { ad: 'kuy2', ust: 'kuy1', mil: [0, .21, -.60] },
      { ad: 'kuy3', ust: 'kuy2', mil: [0, .21, -.85], yay: { uc: [0, .05, -.3], sert: 90, sonum: 8, guc: .7 }, g: { g: S.yaprak(.24, .40, .35, { kalin: .55, seg: 5, uc: .5 }), konum: [0, .20, -1.02], donme: [-1.15, 0, 0], renk: ['#ffb02e', '#fff2a0'], tur: 'isik' } },
      { ad: 'eon', cift: true, ust: 'on', mil: [.16, .22, .13], g: bacak(.13) }, { ad: 'earka', cift: true, ust: 'arka', mil: [.16, .21, -.24], g: bacak(-.24) }
    ];
  }
  /* yerdeki ışık izi: tek şerit, tek çizim. Dünya konumunda durur (gövdeyle dönmez); her nokta doğum anını taşır, sönmesi gölgelendiricide */
  const VS = 'attribute vec2 iz; uniform float uS,uK; varying float y,u; varying vec2 w; void main(){ u=iz.x; y=(uS-iz.y)/' + OMUR.toFixed(1) + '; w=position.xz; vec4 m=viewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; vec4 z=projectionMatrix*vec4(m.xy,m.z+.10,1.); gl_Position.z=z.z/z.w*gl_Position.w; }';
  const FS = `precision highp float; varying float y,u; varying vec2 w; uniform float uS,uK; float h2(vec2 q){ return fract(sin(dot(q,vec2(127.1,311.7)))*4375.85); } float gr(vec2 q){ vec2 i=floor(q),f=fract(q); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }
  void main(){ float son=1.-smoothstep(.45,1.,y), a=abs(u), g=gr(w*5.+vec2(0.,uS*1.6)), b=a+(g-.5)*.42; if(son<=0.) discard;
    float g0=(1.-smoothstep(.62,1.,a))*.42, g1=1.-smoothstep(.44,.66,b), g2=1.-smoothstep(.16,.34,b); vec3 r=vec3(.40,.10,.16); float A=g0; vec3 T=r*A;
    vec3 k1=mix(vec3(1.,.42,.16),vec3(1.,.70,.24),uK); T=T*(1.-g1*.92)+k1*g1*.92; A=A*(1.-g1*.92)+g1*.92; vec3 k2=mix(vec3(1.,.93,.62),vec3(1.,.98,.86),.5+.5*sin(uS*9.)); T=T*(1.-g2)+k2*g2; A=A*(1.-g2)+g2;
    gl_FragColor=vec4(T,A)*son*(1.-.35*uK); }`;
  function izKur(d) {
    const g = new THREE.BufferGeometry(), ix = []; g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 6), 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('iz', new THREE.BufferAttribute(new Float32Array(N * 4), 2).setUsage(THREE.DynamicDrawUsage));
    for (let i = 0; i < N - 1; i++) { const a = i * 2; ix.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } g.setIndex(ix);
    const m = new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, uniforms: { uS: { value: 0 }, uK: { value: 0 } }, transparent: true, premultipliedAlpha: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor });
    const a = new THREE.Mesh(g, m); a.frustumCulled = false; a.visible = false; a.renderOrder = 2; a.name = 'semenderIzi'; a.updateMatrixWorld = function () { this.matrixWorld.identity(); }; a.matrixAutoUpdate = false; d.grup.add(a); return { a, m, n: 0, t: 0, x: new Float32Array(N), z: new Float32Array(N), d: new Float32Array(N), ux: 0, uz: 0 };
  }
  function izNokta(I, x, z, yon, ilk) { // son nokta başla birlikte yürür, .2 u'da bir yeni nokta doğar
    if (ilk) { I.n = 0; I.t = 0; I.m.uniforms.uK.value = 0; } let i = I.n - 1; if (I.n < 2 || Math.hypot(x - I.x[i - 1], z - I.z[i - 1]) > .2 && I.n < N) i = I.n++; if (I.n === 1) { I.n = 2; yaz(I, 0, x, z, yon); i = 1; } yaz(I, i, x, z, yon); I.a.geometry.setDrawRange(0, (I.n - 1) * 6); I.a.visible = true;
  }
  function yaz(I, i, x, z, yon) { const p = I.a.geometry.attributes.position, q = I.a.geometry.attributes.iz, e = .36, c = cos(yon) * e, s = -sin(yon) * e, y = SAVAS.yerY(x, z) + .05; I.x[i] = x; I.z[i] = z; I.d[i] = I.t; p.setXYZ(i * 2, x + c, y, z + s); p.setXYZ(i * 2 + 1, x - c, y, z - s); q.setXY(i * 2, 1, I.t); q.setXY(i * 2 + 1, -1, I.t); p.needsUpdate = q.needsUpdate = true; }

  DUSMAN.tanim('semender', {
    can: 195, hiz: 2.9, r: .55, boy: .98, agir: .15, sinif: 'yakin', mesafe: 2.6, renkVur: '#ffd76a', renkPuf: '#c79bff', tacY: 1.0,
    kur(d) {
      d.kk = KUKLA.kur({ ad: 'semender', kontur: 3, u: sisU({ uDol: { value: 0 } }), parcalar, desen: BENEK + SIS, nefes: .6,
        yuz: { ust: 'bas', goz: [[.180, .565, .575], .172], egim: .60, acik: .20, ag: [0, .335, .84], agEn: .16, agEgim: .1, iris: '#c8782a', irisBoy: .82, tur: 'yuvarlak', ten: '#6aa6e8', kas: false, yanak: [[.27, .37, .68], .10], yanakRenk: '#ff7f9a', gulus: 1 } });
      d.kk.grup.scale.setScalar(1.15); d.grup.add(d.kk.grup); d.iz3 = izKur(d);
    },
    basla(d) { d.kk.sifirla(); d.M = { f: d.rnd() * 6, h: 0, b: [0, 0, 0, 0, 0], kx: 0, kz: 0, ky: 0, y: 0, bx: 0, kuk: 0, dol: 0, bac: 0, kL: 0, kR: 0, ex: 0, el: 0 }; d.yonD = 1; d.iz3.n = 0; d.iz3.a.visible = false; },
    canlan(d, dt) {
      sis(d, dt); const M = d.M, k = d.kk, p = k.p, y = k.yuz, q = d.p || 0, t = d.t || 0, dr = d.durum, D = d.yonD, I = d.iz3;
      if (I.a.visible) { I.t += dt; I.m.uniforms.uS.value = I.t; I.m.uniforms.uK.value = yak(I.m.uniforms.uK.value, dr === 'saldiri' ? 0 : 1, 5, dt); if (I.t - I.d[I.n - 1] > OMUR) { I.a.visible = false; I.n = 0; } }
      M.h = yak(M.h, kis(d.hizO || 0, 0, 1.2), 9, dt); M.f += dt * (2.2 + 10 * M.h); const s = sin(M.f);
      // kıvrılma: b = [baş, arka, kuyruk1, 2, 3]
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, kx = 0, ky = null, yy = 0, bx = 0, kuk = .15, dol = 0, bac = 0, kL = 0, kR = 0, ex = 0, el = 0, hb = 14; y.kirp(0).bak(0, .2);
      if (dr === 'uyari') { // çömelir, kuyruğu kalkıp yanar, ışık sırtından başına yürür; poposunu sallar
        const a = yum(0, .3, q), w = sin(t * 20) * .20 * a; dol = q; yy = -.07 * a; b1 = w; b2 = -w * .6; b3 = w; b4 = w * 1.3; kuk = .15 + .62 * a; bx = -.10 * a; bac = sin(t * 30) * .35 * yum(.4, .8, q); y.hal('mutlu').agiz(.35); if (q > .8) y.agiz(.8);
      } else if (dr === 'saldiri') { dol = 1; const c = .20 * D, r = sin(t * 34); b0 = .34 * D; b1 = -c + r * .12; b2 = -c - r * .10; b3 = -c + r * .16; b4 = -c - r * .20; kuk = .05; kx = .04; bac = sin(t * 40) * .95; hb = 26; y.hal('mutlu').agiz(.75).bak(D * .5, .1); }
      else if (dr === 'acik') { // kuyruğunu yakalar, halka gibi döner; sonra "bu benimmiş" diye bırakıp şaşırır
        dol = 1 - q; const a = yum(0, .10, q) * (1 - yum(.84, .96, q)), v = 1 - yum(.55, .70, q); b0 = (.50 + .45 * v) * D * a; b1 = -.80 * D * a; b2 = -.88 * D * a; b3 = -.95 * D * a; b4 = -.85 * D * a; kuk = .12 + .10 * (1 - v); ky = M.ky + D * dt * 9.5 * v * a; bac = v ? sin(t * 30) * .7 * v : 0; bx = v ? 0 : -.28 * a; hb = 20;
        if (v > .3) y.hal('mutlu').agiz(.5).bak(D * .8, 0); else { y.hal('saskin').agiz(.5).bak(D * .9 * (sin(t * 7) > 0 ? 1 : -.2), 0); b0 += sin(t * 9) * .12; yy = abs(sin(t * 9)) * .03; }
      } else if (dr === 'sersem') { b0 = sin(t * 6) * .35; b1 = -b0 * .5; b2 = b0 * .6; b3 = -b0; kuk = .3; y.hal('sersem'); }
      else if (dr === 'yenildi') { // arka ayakları üstünde doğrulur, ön patisiyle el sallar
        if (d.puf) { kx = -.62; ky = .42; bx = .25; ex = .5; kuk = -.12; kL = .35; kR = .75 + .55 * sin(t * 15); el = 1; b0 = -.36 + sin(t * 7.5) * .10; b1 = .3; b2 = .3; b3 = .3 + sin(t * 13) * .35; b4 = sin(t * 13 - .6) * .5; yy = .08; dol = 1; y.hal('sevinc'); } else { b0 = .3; b2 = .6; kuk = .7; y.hal('saskin'); }
      } else if (dr === 'dogus') { kuk = .6 * (1 - q); y.hal('saskin'); }
      else { // yılan gibi kıvrılarak seğirtir; dururken kuyruğu oynar
        const g = .10 + .22 * M.h; b0 = -s * g * .8; b1 = sin(M.f - .9) * g; b2 = sin(M.f - 1.7) * g; b3 = sin(M.f - 2.5) * g * 1.2; b4 = sin(M.f - 3.3) * g * 1.4; bac = s * .8 * M.h; bx = -.06; y.hal('dur').agiz(.12); if (d.hedef) { const w = kis(SAVAS.sar(d.hedef.yon - d.yon), -.7, .7); b0 += w * .5; y.bak(w, .2); }
      }
      const B = M.b; B[0] = yak(B[0], b0, hb, dt); B[1] = yak(B[1], b1, hb, dt); B[2] = yak(B[2], b2, hb, dt); B[3] = yak(B[3], b3, hb, dt); B[4] = yak(B[4], b4, hb, dt); M.kx = yak(M.kx, kx, 14, dt); M.y = yak(M.y, yy, 18, dt); M.bx = yak(M.bx, bx, 14, dt); M.kuk = yak(M.kuk, kuk, 14, dt); M.dol = yak(M.dol, dol, dol > M.dol ? 20 : 4, dt); M.bac = yak(M.bac, bac, 36, dt); M.kL = yak(M.kL, kL, 18, dt); M.kR = yak(M.kR, kR, 26, dt); M.ex = yak(M.ex, ex, 14, dt);
      if (ky !== null) M.ky = ky % (2 * PI); else if (M.ky) { M.ky = SAVAS.sar(M.ky); M.ky = yak(M.ky, 0, 12, dt); if (abs(M.ky) < .003) M.ky = 0; }
      k.u.uDol.value = M.dol; const i = p.kok.userData.ilk; p.kok.position.set(i.x, i.y + M.y, i.z); p.kok.rotation.set(M.kx, M.ky, 0, 'YXZ'); p.bas.rotation.set(M.bx, B[0], 0); p.arka.rotation.set(0, B[1], 0); p.kuy1.rotation.set(M.kuk * .6 + M.ex * .3, B[2], 0); p.kuy2.rotation.set(M.kuk * .7, B[3], 0); p.kuy3.rotation.set(M.kuk * .6, B[4], 0);
      p.eonL.rotation.set(0, -M.bac, M.kL); p.eonR.rotation.set(0, -M.bac, -M.kR); M.el = yak(M.el, el, 14, dt); p.eonR.scale.setScalar(1 + .55 * M.el); const j = p.eonR.userData.ilk; p.eonR.position.set(j.x - .13 * M.el, j.y + .10 * M.el, j.z + .06 * M.el); p.earkaL.rotation.set(M.ex, M.bac, 0); p.earkaR.rotation.set(M.ex, M.bac, 0);
    },
    saldirilar: [{
      ad: 'isikdairesi', menzil: [0, 5.5], uyari: 1.05, sure: 2.1, acik: 1.8, bekle: 2.4, kilit: .8, isaret: { tur: 'daire', r: R, hedefte: true }, ses: 'nefes',
      basla(d) { d.vurdu = false; d.kapandi = false; d.yonD = d.rnd() < .5 ? -1 : 1; },
      yap(d, p, dt) {
        const D = d.yonD, I = d.iz3; if (d.ilk) { d.cx = d.nisan.x; d.cz = d.nisan.z; d.x3 = d.x; d.z3 = d.z; d.a3 = Math.atan2(d.x - d.cx, d.z - d.cz); d.izIlk = true; }
        const g = .16; if (p < g) { const u = p / g; d.x = d.x3 + (d.cx + sin(d.a3) * R - d.x3) * u; d.z = d.z3 + (d.cz + cos(d.a3) * R - d.z3) * u; d.yon = Math.atan2(sin(d.yon) * (1 - u) + cos(d.a3) * D * u + 1e-4, cos(d.yon) * (1 - u) - sin(d.a3) * D * u); SAVAS.it(d, d.r); return; }
        const u = (p - g) / (1 - g), a = d.a3 + D * 2 * PI * u; d.x = d.cx + sin(a) * R; d.z = d.cz + cos(a) * R; d.yon = a + D * PI / 2; SAVAS.it(d, d.r); izNokta(I, d.x, d.z, d.yon, d.izIlk); d.izIlk = false;
        if (window.EFEKT && (d.tzT = (d.tzT || 0) - dt) < 0) { d.tzT = .08; P.x = d.x - sin(d.yon) * .8; P.y = (d.y || 0) + .25; P.z = d.z - cos(d.yon) * .8; EFEKT.kivilcim(P, { n: 1, boy: .25, renk: '#ffc94a' }); }
        if (!d.vurdu) { const h = d.hedefV || window.OYUNCU; if (h) for (let i = 0; i < I.n; i++) if (I.t - I.d[i] > .3 && Math.hypot(h.x - I.x[i], h.z - I.z[i]) < .5) { d.vurdu = SAVAS.vur({ kaynak: d, takim: 'dusman', bicim: { tur: 'daire', x: I.x[i], z: I.z[i], r: .25 }, guc: 1, itme: .8 }) > 0; break; } }
      },
      acikta(d) { if (d.kapandi) return; d.kapandi = true; if (!d.vurdu) SAVAS.vur({ kaynak: d, takim: 'dusman', bicim: { tur: 'daire', x: d.cx, z: d.cz, r: R - .15 }, guc: 1, itme: 1 }); P.x = d.cx; P.z = d.cz; P.y = SAVAS.yerY(d.cx, d.cz) + .1; if (window.EFEKT) { EFEKT.halka(P, { boy: R, renk: '#ffd24a', yatik: true }); EFEKT.isima(P, { boy: R * 1.1, renk: '#ffc04a', sure: .5 }); P.y += .3; EFEKT.kivilcim(P, { boy: R * .7, n: 10, renk: '#ffe27a' }); } SAVAS.ses('ates', { guc: .5, hiz: 1.3 }); }
    }],
    vuruldu(d, o) { if (d.durum === 'saldiri' && o.ozellik !== 'buz') { o.agir = false; o.sersem = 0; } }, // koşarken durdurulamaz: daireden çık, kuyruğunu yakalayınca vur
    dost: { hal: 'ziplar' },
    bosalt(d) { if (d.iz3) { d.iz3.a.geometry.dispose(); d.iz3.m.dispose(); } }
  });
})();
