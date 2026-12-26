/* Gümbür Rakun: karnı koca davul. Arkada durur, dilimli ses halkaları yollar (aralıktan geçilir), arkadaşlarını coşturur; çalarken gözü kapalıdır. Sahibi: dusman2. */
(function () {
  'use strict'; if (!window.DUSMAN || !window.KUKLA) return;
  const yak = MV.yak, SP = { x: 0, y: 0, z: 0 }, BUYU = 'float bn0=gr(vec2(p.x*3.2+p.z*2.4+uBt*.5,p.y*2.6-uBt)), bs=smoothstep(.98,.10,p.y+bn0*.62-.06); float bk0=smoothstep(.30,.42,bs)-smoothstep(.46,.62,bs); vec3 bm=mix(vec3(.50,.32,.86),vec3(.80,.62,1.),bn0); c=mix(c,mix(c*vec3(.78,.62,1.08),bm,.58),uBuyu*bs*.86); c=mix(c,vec3(.93,.78,1.),uBuyu*bk0*.42); vec2 sq=vec2(p.x*6.+p.z*4.,p.y*6.5-uBt*1.1), sh=floor(sq), sf=abs(fract(sq)-.5); float st=hs(sh+7.), sw=max(0.,sin(uBt*7.+st*40.)); c=mix(c,vec3(1.,.95,1.),uBuyu*step(.66,st)*smoothstep(1.4,.8,p.y)*step(.05,sw)*(1.-ks(.10*sw,sqrt(sf.x)*sqrt(sf.y)+.18*max(sf.x,sf.y))));', buyu = () => ({ uBuyu: { value: 1 }, uBt: { value: 0 } });
  function sis(d, dt) { // mor pırıltılı unutma sisi: gövdede akar, çevresinde tek tük parlar; dost olunca çekilir
    var u = d.kk.u, y = d.durum === 'yenildi'; u.uBt.value = (u.uBt.value + dt * .5) % 50; u.uBuyu.value = yak(u.uBuyu.value, y ? 0 : 1, 7, dt); if (!window.EFEKT || !EFEKT.kivilcim) return;
    if (!y) { if ((d.sisT = (d.sisT === undefined ? d.rnd() : d.sisT) - dt) < 0) { d.sisT = .9 + d.rnd() * .8; SP.x = d.x + (d.rnd() - .5) * 1.1; SP.y = (d.y || 0) + .25 + d.rnd() * .7; SP.z = d.z + (d.rnd() - .5) * .8; EFEKT.kivilcim(SP, { n: 1, boy: .22, renk: '#d3adff' }); } }
  }
  /* yüz: kızgınlık yok. dalgin: unutmuş, meraklı bakar; odak: dikkat kesilir; oyun: gülerek atılır. [kaş, ağız, gülüş, şaşkın, kapak] */
  var IFADE = { dalgin: [.40, .16, 1, 0, .04], odak: [.55, .30, .7, .45, 0], oyun: [.55, 1, 1, 0, 0], utangac: [.6, .22, .35, 0, .05] };
  function ifade(y, ad) { var a = IFADE[ad]; return y.hal('dur').kas(a[0]).agiz(a[1]).gulus(a[2]).saskin(a[3]).kapak(a[4]); }
  function basDon(y) { return y.hal("sersem").gulus(.35).agiz(.35); }
  const S = SEKIL, PI = Math.PI, sin = Math.sin, cos = Math.cos, kis = MV.kis, P = { x: 0, y: 0, z: 0 }, DILIM = 4, YAY = 50 * PI / 180, DD = [0, .54, .42], DE = 1.12; let DAL = null, DM = null;
  const KURK = '#8f8aa8', KOYU = '#463a5e', KREM = '#fff0d8';
  const halkali = (x, y, z, a, b, c, r) => r.set(((z * -3.6 + y * 1.1) % 1 + 1) % 1 < .5 ? KOYU : '#c9c2da');
  const kur = () => KUKLA.kur({
    ad: 'davulcu', kontur: 3.2, u: buyu(), desen: BUYU, isl: .25,
    parcalar: () => [
      { ad: 'govde', mil: [0, .10, 0], g: { tur: 'tuy', g: S.hamur([{ top: [0, .52, -.06], r: [.47, .46, .42], renk: KURK }, { top: [.22, .09, .10], r: [.17, .10, .23], cift: true, renk: KOYU, k: .08 }, { top: [0, .92, 0], r: [.30, .20, .27], renk: KURK }], { k: .16, n: 11, gecis: .3 }) } },
      { ad: 'davul', ust: 'govde', mil: DD, g: [
        { g: S.tombul([[0, -.17], [.38, -.17], [.41, 0], [.38, .17], [0, .17]], 16, { keskin: true }), konum: DD, donme: [DE, 0, 0], renk: ['#d8333a', '#ff5a4f'], tur: 'parlak' }, { g: S.tombul([[0, .165], [.33, .165], [.355, .19], [.32, .215], [0, .23]], 14), konum: DD, donme: [DE, 0, 0], renk: '#fff3d6', tur: 'kumas', cizgi: 0 },
        ...[.17, -.15].map(h => ({ g: S.halka(.385, .045, { kes: 5, seg: 16 }), M: new THREE.Matrix4().makeRotationX(DE).setPosition(...DD).multiply(new THREE.Matrix4().makeTranslation(0, h, 0)).multiply(new THREE.Matrix4().makeRotationX(PI / 2)), renk: '#ffc93a', tur: 'metal', cizgi: .9 })),
        { g: S.tombul([[0, .225], [.13, .225], [.13, .238], [0, .24]], 10, { keskin: true }), konum: DD, donme: [DE, 0, 0], renk: '#ff9a3a', tur: 'duz', cizgi: 0 }] },
      { ad: 'bas', ust: 'govde', mil: [0, 1.0, 0], g: [{ tur: 'tuy', g: S.hamur([{ top: [0, 1.28, .02], r: [.44, .36, .37], renk: KURK }, { top: [0, 1.15, .32], r: [.19, .14, .17], renk: KREM, k: .12 }, { top: [.36, 1.14, .10], r: [.17, .13, .16], cift: true, renk: KREM, k: .1 }, { top: [.32, 1.60, -.02], r: [.13, .15, .08], don: [0, 0, -.35], cift: true, renk: KOYU, k: .06 }, { boya: [.33, 1.60, .06], r: [.07, .09, .06], cift: true, renk: '#ff9db4' },
        { boya: [.21, 1.27, .32], r: [.20, .135, .22], don: [0, 0, -.35], cift: true, renk: KOYU, sert: 1 }, { boya: [0, 1.45, .32], r: [.05, .16, .2], renk: KREM }, { boya: [.22, 1.475, .28], r: [.13, .045, .14], don: [0, 0, -.15], cift: true, renk: KREM }], { k: .12, n: 16, gecis: .25 }) },
        { g: S.top(.07, { y: .75, seg: 9 }), konum: [0, 1.215, .485], renk: ['#2b1a3c', '#5a4470'], tur: 'parlak', cizgi: .8 }] },
      { ad: 'sapka', ust: 'bas', mil: [0, 1.58, -.05], yay: { uc: [0, .4, 0], sert: 170, sonum: 7, guc: .7 }, g: [{ g: S.tombul([[0, 1.55], [.21, 1.55], [.245, 1.86], [.23, 1.90], [0, 1.90]], 14, { keskin: true }), konum: [0, 0, -.05], renk: ['#c82a3c', '#ff5a4f'], tur: 'kumas' }, { g: S.halka(.215, .042, { kes: 5, seg: 12 }), konum: [0, 1.60, -.05], donme: [PI / 2, 0, 0], renk: '#ffc93a', tur: 'metal', cizgi: .8 }, { g: S.top(.06, { seg: 8 }), konum: [0, 1.75, .19], renk: '#ffe27a', tur: 'metal', cizgi: .7 }, { g: S.yaprak(.20, .52, -.7, { kalin: .25, seg: 5 }), konum: [0, 1.86, -.03], renk: ['#3fb8e8', '#c8f4ff'], tur: 'yaprak' }] },
      { ad: 'kol', cift: true, ust: 'govde', mil: [.38, .90, .04], g: [{ tur: 'tuy', g: S.hamur([{ kap: [[.38, .90, .04], [.56, .84, .22]], r0: .115, r1: .10, renk: KURK }, { top: [.55, .84, .32], r: .125, renk: KOYU, k: .06 }], { k: .08, n: 8 }) }, { g: S.boru([[.60, .78, .20], [.52, .88, .42], [.40, 1.00, .68]], .036, .036, { kes: 5, seg: 2 }), renk: '#e8b06a', tur: 'tahta', cizgi: .7 }, { g: S.top(.10, { seg: 8 }), konum: [.38, 1.02, .72], renk: ['#ffb03a', '#fff0a0'], tur: 'parlak', cizgi: .9 }] },
      { ad: 'kuy', ust: 'govde', mil: [0, .30, -.38], yay: { uc: [.1, .2, -.6], sert: 55, sonum: 5, sallan: .18, hiz: 2.4 }, g: { g: S.boru([[0, .28, -.36], [.10, .30, -.66], [.22, .52, -.88], [.26, .80, -.90]], .14, .13, { kes: 7, seg: 9, r: t => .12 + .09 * sin(PI * Math.min(1, t * 1.05)), uc: .16 }), renk: halkali, tur: 'tuy' } }],
    yuz: { ust: 'bas', goz: [[.178, 1.305, .305], .140], egim: .32, acik: .22, tur: 'saf', iris: '#4ac06a', irisBoy: .74, ten: '#5c4d78', kasRenk: '#2b1a3c', kasKalin: .62, kasEn: .64, kasYuk: .34, ag: [0, 1.095, .465], agEn: .115, dis: true, gulus: .5 }
  });
  /* dilimli ses halkası: birim yarıçap, dört kavisli parça; tek ortak geometri ve boya */
  function dalgaGeo() { const p = [], u = [], ix = [], n = 14; for (let k = 0; k < DILIM; k++) for (let i = 0; i <= n; i++) { const a = k / DILIM * 2 * PI + (i / n - .5) * YAY, w = .5 + .5 * Math.sqrt(Math.max(0, 1 - Math.pow(i / n * 2 - 1, 6))); for (let j = 0; j < 2; j++) { p.push(sin(a), (j ? 1 : -1) * w, cos(a)); u.push(i / n, j); } if (i < n) { const b = p.length / 3 - 2; ix.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setIndex(ix); return g; }
  function dalga() {
    if (!DAL) { DAL = dalgaGeo(); DAL.userData.ortak = true; }
    const m = new THREE.Mesh(DAL, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { R: { value: 1 }, en: { value: .34 }, a: { value: 1 }, t: { value: 0 }, sl: { value: 0 } },
      vertexShader: 'uniform float R,en,t; varying vec2 vU; varying float vY; void main(){ vU=uv; float r=R+position.y*en; float k=.10+.34*max(0.,1.-abs(position.y)); vec3 q=vec3(position.x*r,.10+uv.y*.30,position.z*r); gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.); }',
      fragmentShader: `uniform float a,t,sl; varying vec2 vU; void main(){ vec2 q=vec2(vU.x,vU.y); float ke=min(min(q.y,1.-q.y)*1.0,min(q.x,1.-q.x)*3.2); if(ke<.02) discard; vec3 c=mix(vec3(1.,.62,.16),vec3(.93,.13,.07),smoothstep(.30,.36,q.y)); c=mix(c,vec3(1.,.93,.72),smoothstep(.74,.79,q.y)); c=mix(vec3(.17,.04,.13),c,smoothstep(.09,.12,ke)); gl_FragColor=vec4(c,a*mix(1.,.35+.35*step(.5,fract(vU.x*7.)),sl));
        #include <colorspace_fragment>
      }` }));
    m.visible = false; m.frustumCulled = false; m.renderOrder = 5; return m;
  }
  function dost(d, dt) { const L = DUSMAN.canli; d.T.nt = (d.T.nt || 0) - dt; for (let i = 0; i < L.length; i++) { const e = L[i]; if (e === d || e.durum !== 'gez' || Math.hypot(e.x - d.x, e.z - d.z) > 7) continue; e.x += e.vx * .45 * dt; e.z += e.vz * .45 * dt; if (d.T.nt <= 0 && window.EFEKT) { P.x = e.x; P.y = e.y + e.boy + .3; P.z = e.z; EFEKT.kivilcim(P, { n: 2, boy: .3, renk: '#ffb03a' }); } } if (d.T.nt <= 0) d.T.nt = .3; }
  DUSMAN.tanim('davulcu', {
    can: 115, hiz: 2.2, r: .6, boy: 1.75, agir: .3, sinif: 'destek', mesafe: 4.8, renkPuf: '#cda6ff', renkVur: '#ffd9a0', dost: { hal: 'ziplar' },
    kur(d) { d.kk = kur(); d.grup.add(d.kk.grup); d.T = {}; d.dalga = dalga(); d.grup.add(d.dalga); }, basla(d) { d.kk.sifirla(); d.dalga.visible = false; Object.assign(d.T, { f: 0, hz: 0, vur: 0, slot: 0, da: 0, son: 0 }); },
    vuruldu(d, o) { if (d.durum === 'uyari' || d.durum === 'saldiri') { o.sersem = Math.max(o.sersem, 1.5); o.zayif = true; d.T.hz = 0; } }, yenildi(d) { d.dalga.visible = false; },
    saldirilar: [{
      ad: 'gumbur', menzil: [0, 7.5], uyari: 1.1, sure: 1.1, acik: 1.5, bekle: 2.6, jeton: 'uzak', isaret: { tur: 'daire', r: 1.0 }, ses: 'uyari', don: 3,
      basla(d) { d.T.da = d.hedef.yon - d.yon + (d.rnd() < .5 ? 1 : -1) * (.12 + d.rnd() * .2); d.T.son = 0; },
      uyar(d, p) { const w = d.dalga, u = w.material.uniforms; w.visible = true; u.R.value = 1.25; u.en.value = .2; u.sl.value = 1; u.a.value = .75 * kis(p * 4, 0, 1); w.rotation.y = d.T.da; },
      yap(d, p) {
        const w = d.dalga, u = w.material.uniforms, r = 1 + 4 * p; if (d.ilk) { SAVAS.ses('vurAgir', { guc: 1, hiz: .7 }); d.T.vur = 1; d.T.hz = 3; if (window.KAMERA && KAMERA.it) KAMERA.it(3, .14); } w.visible = p < 1; u.R.value = r / d.olcek; u.en.value = .34 / d.olcek; u.sl.value = 0; u.a.value = p > .85 ? (1 - p) / .15 : 1; if (d.vurdu) return;
        const h = d.hedef; if (Math.abs(h.uzaklik - r) > .42) return; const a = h.yon - d.yon - w.rotation.y, ara = 2 * PI / DILIM, k = Math.abs(((a + ara / 2) % ara + ara) % ara - ara / 2); if (k < YAY / 2 - .05) d.vurdu = d.vurKutu({ bicim: { tur: 'daire', x: h.x, z: h.z, r: .3 }, itme: 6 }) > 0;
      }, acikta(d) { d.dalga.visible = false; }, bitir(d) { d.dalga.visible = false; }
    }],
    canlan(d, dt) {
      sis(d, dt);
      const T = d.T, p = d.kk.p, y = d.kk.yuz, st = d.durum, uy = st === 'uyari' ? d.p : 0, sal = st === 'saldiri', ac = st === 'acik', ser = st === 'sersem' && d.sersemSn > .4, yen = st === 'yenildi'; if (st !== 'uyari' && !sal) d.dalga.visible = false; if (T.hz > 0) { T.hz -= dt; dost(d, dt); }
      T.f += dt * (d.hizO > .06 ? 10 : 0); const a = T.f, k = Math.min(1, d.hizO * 1.4), g = p.govde; T.vur *= Math.exp(-7 * dt); let L = 0, R = 0; // kol: + yukarı kalkar, - davula iner
      if (st === 'uyari') { const q = d.t * 9; L = uy < .7 ? .35 + .45 * sin(q) : 1.25; R = uy < .7 ? .35 - .45 * sin(q) : 1.25; const v = Math.floor(q / PI); if (uy < .7 && v !== T.son) { T.son = v; T.vur = .45; SAVAS.ses('vurYumusak', { guc: .4, hiz: .7 }); } } else if (sal) { const q = Math.min(1, d.p * 7); L = R = 1.25 - 1.65 * q + (d.p > .2 ? .25 + .22 * sin(d.t * 26) : 0); }
      else if (ac) { L = d.p < .3 ? 1.6 : -.2; R = -.45; } else if (ser) { L = R = -.6; } else if (yen) { L = .1; R = .9; } else { L = .12 * sin(d.omur * 6); R = -L; }
      T.L = (T.L || 0) + (L - (T.L || 0)) * Math.min(1, dt * 24); T.R = (T.R || 0) + (R - (T.R || 0)) * Math.min(1, dt * 24); p.kolL.rotation.set(-T.L, 0, .15 * T.L); p.kolR.rotation.set(-T.R, yen ? -.75 + .4 * sin(d.t * 13) : 0, -.15 * T.R);   // dost olunca tokmağını sallayarak selam verir
     
      const s = 1 + T.vur * .28 + uy * .06; p.davul.scale.set(s, 1 + T.vur * .1, 1 - T.vur * .25 + uy * .05); g.position.y = g.userData.ilk.y + Math.abs(sin(a)) * .08 * k + (st === 'uyari' ? Math.abs(sin(d.t * 9)) * .05 : 0) + T.vur * .06; g.rotation.set(uy > .7 ? -.18 : sal ? .10 * (1 - d.p) : 0, 0, sin(a) * .10 * k + (st === 'uyari' ? sin(d.t * 9) * .06 : 0) + (ac ? sin(d.t * 7) * .07 : 0));
      p.bas.rotation.set(-.08 + (uy > .7 ? -.22 : 0) + (sal ? .18 * Math.abs(sin(d.t * 13)) : 0), sin(d.omur * 1.2) * .2 * (st === 'gez' ? 1 : 0), st === 'uyari' ? sin(d.t * 9) * .14 : ac ? sin(d.t * 5) * .2 : 0); p.sapka.rotation.set(ac ? .55 * kis(d.p * 5, 0, 1) * (d.p < .85 ? 1 : 0) : 0, 0, ac ? .3 : 0); p.sapka.position.z = p.sapka.userData.ilk.z + (ac && d.p < .85 ? .10 : 0);
      if (yen) y.hal(d.puf ? 'sevinc' : 'saskin'); else if (ser || ac && d.p < .85) basDon(y); else if (st === 'uyari' || sal) y.hal('mutlu').kirp(1).agiz(.7 + .3 * sin(d.t * 18)); else if (d.hedef.uzaklik < 3) y.hal('saskin').gulus(.5); else ifade(y, 'dalgin').bak(sin(d.omur) * .4, 0); if (st !== 'uyari' && !sal) y.kirp(0);
    }
  });
})();
