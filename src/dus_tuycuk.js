/* TÜY PERİSİ (kaf, uçan, küçük): tombul yüzlü, tüy pelerinli. Yükselir, kanatlarını açar, üç kez sekerek süzülür; konunca pelerini dağılır, tüylerini tek tek toplar (zayıf an).
   Yerdeki dağınık tüyler de aynı bedenin kemikleridir: ek çizim yok. Sahibi: y_kaf. */
(function () {
  'use strict'; if (!window.DUSMAN || !window.KUKLA) return;
  var S = SEKIL, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, max = Math.max, min = Math.min, kis = MV.kis, yum = MV.yum, yak = MV.yak, N = 6, P = { x: 0, y: 0, z: 0 }, FX = { n: 1, boy: .2, renk: '#cfa6ff' }, FT = { n: 1, boy: .24, renk: '#ffd0ea' };
  /* hafif mor sis + göz kırpan pırıltı; uBuyu 0 olunca dağılır */
  var SIS = 'if(id>9.5&&id<10.5){ float tk=fract(u.y*13.-abs(u.x)*1.5); c=mix(c,c*vec3(.84,.78,.90),smoothstep(.55,.80,tk)*.55); c=mix(c,min(c*1.12+.05,1.),(1.-smoothstep(.10,.35,tk))*.5); } if(id<11.5||id>12.5){ float bs=smoothstep(.62,.02,p.y-.05+gr(vec2(p.x*3.+p.z*2.,p.y*2.-uBt))*.34); c=mix(c,c*vec3(.70,.52,.96)+vec3(.07,.02,.13),uBuyu*bs*.55); vec2 pq=vec2(atan(p.x,p.z)*4.,p.y*9.-uBt*.7), pf=fract(pq)-.5; float ph=hs(floor(pq)); c=mix(c,vec3(.93,.80,1.),uBuyu*step(.72,ph)*(1.-smoothstep(.03,.20,length(pf)))*max(0.,sin(uBt*6.+ph*40.))*.9); }';
  var RENK = [['#ff5fae', '#ff9ad2', '#fff0c4'], ['#9a6cf2', '#c8a0ff', '#ffe9f8']], ACI = [.62, 1.36, 2.2, -2.2, -1.36, -.62];
  function don(ry, x, y, z, rx, rz) { return new THREE.Matrix4().makeRotationY(ry).multiply(new THREE.Matrix4().makeTranslation(x, y, z)).multiply(new THREE.Matrix4().makeRotationX(rx)).multiply(new THREE.Matrix4().makeRotationZ(rz || 0)); }
  function tuy(en, boy, kiv) { return S.yaprak(en, boy, kiv, { seg: 5, kes: 5, kalin: .13, uc: 1.15 }); }
  function parcalar() {
    var L = [
      { ad: 'kok', mil: [0, .42, 0] }, { ad: 'zem', mil: [0, 0, 0] },
      { ad: 'govde', ust: 'kok', mil: [0, .22, 0], g: [{ tur: 'parlak', g: S.hamur([{ top: [0, .40, 0], r: [.29, .29, .26], renk: '#ffd2bc' }, { top: [0, .37, .10], r: [.22, .21, .19], renk: '#fff0dc' }], { k: .12, n: 9 }) }] },
      { ad: 'bas', ust: 'govde', mil: [0, .60, 0], yay: { uc: [0, .5, 0], sert: 140, sonum: 9, guc: .45 }, g: [
        { tur: 'parlak', g: S.hamur([{ top: [0, .88, .02], r: [.41, .35, .36], renk: '#ffdcc6' }, { top: [.22, .785, .20], r: [.17, .15, .15], cift: true, renk: '#ffdcc6' }, { top: [0, .82, .40], r: .045, renk: '#ffb59a', k: .05 }, { boya: [0, 1.06, -.20], r: [.52, .42, .40], renk: '#ff8ac6', sert: .8 }], { k: .14, n: 14, gecis: .4 }) }].concat(
        [-1.75, -1.2, -.66, .66, 1.2, 1.75].map(function (a, i) { return { g: tuy(.24, .34, -.5), M: new THREE.Matrix4().makeTranslation(sin(a) * .30, .90 + cos(a) * .24, .04).multiply(new THREE.Matrix4().makeRotationZ(-a)).multiply(new THREE.Matrix4().makeRotationX(-.35)), renk: RENK[i % 2], tur: 'yaprak', cizgi: .7 }; })) },
      { ad: 'tepe', ust: 'bas', mil: [0, 1.16, -.04], yay: { uc: [0, .45, 0], sert: 60, sonum: 4, guc: 1.4, sallan: .08 }, g: [[-.55, .36, 1], [.55, .36, 1], [0, .54, 0]].map(function (a) { return { g: tuy(.22, a[1], -.9), M: new THREE.Matrix4().makeTranslation(0, 1.12, -.02).multiply(new THREE.Matrix4().makeRotationZ(-a[0])), renk: a[2] ? RENK[1] : ['#ff9a3c', '#ffd24a', '#fff6c8'], tur: 'yaprak', cizgi: .8 }; }) },
      { ad: 'kol', cift: true, ust: 'govde', mil: [.22, .52, .06], g: { tur: 'parlak', g: S.hamur([{ kap: [[.22, .52, .06], [.37, .42, .12]], r0: .06, r1: .055, renk: '#ffdcc6' }, { top: [.41, .40, .14], r: .085, renk: '#fff0dc' }], { k: .05, n: 7 }) } },
      { ad: 'ayak', cift: true, ust: 'govde', mil: [.12, .18, .03], yay: { uc: [0, -.2, .04], sert: 80, sonum: 5, guc: 1.4 }, g: { tur: 'parlak', g: S.hamur([{ kap: [[.12, .20, .03], [.125, .08, .04]], r0: .06, r1: .06, renk: '#ffc2a4' }, { top: [.13, .055, .10], r: [.085, .055, .125], renk: '#ff9a4a' }], { k: .05, n: 7 }) } }
    ];
    [1, -1].forEach(function (s) { // kanat: üç uzun tüy, elin yanından açılır
      var ay = new THREE.Matrix4().makeScale(s, 1, 1); L.push({ ad: s > 0 ? 'kanatL' : 'kanatR', ust: 'govde', mil: [s * .20, .56, -.06], yay: { uc: [s * .6, 0, 0], sert: 90, sonum: 6, guc: 1.1 }, g: [[-.95, .82, 0], [-1.42, .74, 1], [-1.88, .56, 0]].map(function (a) { return { g: tuy(.32, a[1], -.45), M: ay.clone().multiply(new THREE.Matrix4().makeTranslation(.18, .56, -.07 - a[2] * .02)).multiply(new THREE.Matrix4().makeRotationZ(a[0])), renk: RENK[a[2]], tur: 'yaprak', cizgi: .85 }; }) });
    });
    ACI.forEach(function (a, i) {
      L.push({ ad: 'pt' + i, ust: 'govde', mil: [sin(a) * .16, .60, cos(a) * .14], g: [{ g: tuy(.36, .56, -.75), M: don(a, 0, .62, .15, PI - .50), renk: RENK[i % 2], tur: 'yaprak', cizgi: .85 }] });
      L.push({ ad: 'yt' + i, ust: 'zem', mil: [0, 0, 0], g: [{ g: tuy(.34, .56, .55), M: don(0, 0, .05, -.28, PI / 2 - .12), renk: RENK[i % 2], tur: 'yaprak', cizgi: .85 }] });
    });
    return L;
  }
  function puf(d, o, y) { if (!window.EFEKT) return; P.x = d.x + (d.rnd() - .5) * .8; P.y = (d.y || 0) + y; P.z = d.z + (d.rnd() - .5) * .6; EFEKT.kivilcim(P, o); }
  DUSMAN.tanim('tuycuk', {
    can: 56, hiz: 3.2, r: .45, boy: 1.3, agir: 0, sinif: 'ucan', mesafe: 3.3, renkPuf: '#cfa6ff', renkVur: '#ffb0dc', parca: 'yaprak', parcaRenk: '#ff9ad2', dost: { hal: 'el' },
    kur: function (d) {
      d.kk = KUKLA.kur({ ad: 'dus_tuycuk', kontur: 3, u: { uBuyu: { value: 1 }, uBt: { value: 0 } }, desen: SIS, parcalar: parcalar,
        yuz: { ust: 'bas', goz: [[.165, .915, .315], .142], egim: .36, acik: .24, ag: [0, .752, .37], agEn: .095, tur: 'saf', iris: '#1fa584', irisBoy: .74, ten: '#ffdcc6', kas: false, yanak: [[.27, .775, .29], .12], gulus: .7 } });
      d.grup.add(d.kk.grup); d.T = {};
    },
    basla: function (d) { d.kk.sifirla(); var T = d.T; T.f = d.rnd() * 6; T.y = .75; T.ax = T.ry = T.rz = 0; T.ez = 1; T.kz = 0; T.kl = T.kr = .3; T.ac = 0; T.pt = T.pt || []; for (var i = 0; i < N; i++) T.pt[i] = 1; T.pir = .3; T.sac = 0; d.kk.u.uBuyu.value = 1; },
    yenildi: function (d) { for (var i = 0; i < 5; i++) puf(d, FX, .3 + i * .2); },
    canlan: function (d, dt) {
      var T = d.T, k = d.kk, p = k.p, y = k.yuz, h = d.durum, q = d.p || 0, t = d.t || 0, bz = h === 'yenildi', u = k.u, i, a, hz = 13, yk = .62, ax = .12 * (d.hizO || 0), ry = 0, rz = 0, ez = 1, kl = .35, kr = .35, ac = .15, gen = .55, hiz = 11, sac = h === 'acik', el = 0, ayk = .25 * (d.hizO || 0), kx = 0, bx = -.17;
      u.uBt.value = (u.uBt.value + dt * .5) % 50; u.uBuyu.value = yak(u.uBuyu.value, bz ? 0 : 1, 6, dt); T.pir -= dt; if (T.pir < 0 && !bz) { T.pir = .5 + d.rnd() * .5; puf(d, FX, .3 + d.rnd() * .7); }
      y.hal('dur').bak(sin(d.omur * 1.3 || 0) * .35, 0);
      if (h === 'uyari') { // yükselir, kanatları iki yana kocaman açılır, yanakları şişer
        a = yum(0, .55, q); var b = yum(.85, 1, q); yk = .62 + .85 * a; ax = -.42 * a + .7 * b; kl = kr = 1.5 * a; ac = .9 * a; gen = .22; hz = 26; ez = 1 + .10 * a - .16 * b; rz = sin(t * 30) * .05 * a; y.hal('saskin').agiz(.15 + .3 * a).bak(0, -.3);
      } else if (h === 'saldiri') { // üç seki: her yarım dalga yere yakın geçer
        yk = .16 + 1.0 * (1 - yum(0, .16, q)) + .55 * abs(sin(PI * 3 * q)) * (q > .12); ax = 1.02 - .30 * cos(PI * 6 * q); rz = sin(PI * 3 * q) * .32; kl = kr = 1.1; ac = .8; gen = .12; hz = 18; hiz = 26; ayk = 1.1; bx = -.95; y.hal('sevinc').mutlu(0);
      } else if (sac) { // pof! pelerin dağıldı, tek tek toplar
        yk = q < .9 ? 0 : (q - .9) * 5; var sr = kis(Math.floor((q - .34) / .1), -1, N - 1), ic = kis((q - .34) / .1 - sr, 0, 1); hz = 0; gen = 0; ac = 0; hiz = 17;
        if (sr < 0) { ez = 1 - .28 * sin(PI * kis(q / .16, 0, 1)); kl = kr = 1.5; ax = -.22; y.hal('saskin').bak(sin(t * 11) * .8, -.3); }
        else { ry = MV.kar(0, SAVAS.sar(ACI[sr] * 1.05), .8); yk += abs(sin(PI * ic)) * .16; ax = .34 * (1 - ic) - .05; bx = -.12; kx = -1.1; kl = kr = .4 + .4 * ic; ez = 1 + .10 * sin(2 * PI * ic); ayk = sin(t * 26) * .5; y.hal('dur').agiz(.4).bak(sin(t * 6) * .5, -.7); }
      } else if (h === 'sersem') { yk = d.sersemSn > .4 ? .05 : .5; rz = sin(t * 6) * .22; ax = cos(t * 6) * .15; kl = kr = .1; hz = 6; gen = .15; if (d.sersemSn > .4) y.hal('sersem'); else y.hal('saskin'); }
      else if (bz) { yk = d.puf ? .30 : .1; hz = 20; kl = .5; el = 1; ez = 1 + .05 * sin(t * 12); rz = sin(t * 9) * .10; y.hal(d.puf ? 'sevinc' : 'saskin'); }
      else if (h === 'dogus') { yk = .62 * yum(0, .8, q); ry = (1 - yum(0, 1, q)) * 5; ac = .6; y.hal('mutlu'); }
      else { yk += sin(T.f * .17) * .10; rz = sin(T.f * .11) * .09; kl = .4; if (sin(d.omur * .9) > .75) { ry = sin((d.omur * .9 % 6.283 - .85) * 4.4) * .5; y.mutlu(1); } }   // arada kendi çevresinde kıvrılıp kıkırdar
      T.hz0 = hz; T.f += hz * dt; var c = sin(T.f), g = p.govde, ss = kis(sac ? 1 : 0, 0, 1);
      T.y = yak(T.y, yk, h === 'saldiri' ? 30 : sac ? 22 : 9, dt); T.ax = yak(T.ax, ax, hiz, dt); T.ry = yak(T.ry, ry, 14, dt); T.rz = yak(T.rz, rz, 13, dt); T.ez = yak(T.ez, ez, 20, dt); T.kl = yak(T.kl, kl, 15, dt); T.kr = yak(T.kr, kr, 15, dt); T.ac = yak(T.ac, ac, 13, dt); T.kx = yak(T.kx || 0, kx, 15, dt);
      T.bx = yak(T.bx || 0, bx, 18, dt); p.bas.rotation.x = T.bx; var w = 1 / Math.sqrt(max(.4, T.ez)); p.kok.position.y = .42 + T.y - c * .05 * (hz > 10); p.kok.rotation.set(T.ax, T.ry, T.rz); p.kok.scale.set(w, T.ez, w);
      p.kolL.rotation.set(T.kx, 0, T.kl); if (el) p.kolR.rotation.set(-.3, 0, -1.9 - sin(t * 15) * .45); else p.kolR.rotation.set(T.kx, 0, -T.kr);
      p.ayakL.rotation.x = ayk + c * .08; p.ayakR.rotation.x = (sac ? -ayk : ayk) - c * .08;
      a = c * gen + T.ac * .55; var top = 0; p.kanatL.rotation.set(0, .15 - T.ac * .25, a); p.kanatR.rotation.set(0, -.15 + T.ac * .25, el && d.puf ? -.95 - sin(t * 15) * .5 : -a);
      for (i = 0; i < N; i++) {
        var hd = 1, ye = 0; if (sac) { var q0 = .34 + .1 * i, d1 = yum(0, .16, q), g1 = kis((q - q0) / .1, 0, 1); hd = g1 >= 1 ? 1 : 0; ye = q < q0 + .1 ? 1 : 0; var yy = p['yt' + i], r = .95 * d1 * (1 - g1), aa = ACI[i] * 1.05; yy.position.set(sin(aa) * r, sin(PI * d1) * .9 * (1 - g1) + sin(PI * g1) * .5 + g1 * .3, cos(aa) * r); yy.rotation.set(sin(PI * d1) * 1.5, aa + d1 * 2.2 + i, sin(PI * g1) * 1.2); }
        T.pt[i] = yak(T.pt[i], hd, sac && !hd ? 40 : 16, dt); top += T.pt[i]; a = T.pt[i]; a = max(.001, a * (1 + .5 * sin(PI * a) * (sac ? 1 : 0))); var pt = p['pt' + i]; pt.scale.setScalar(a); pt.rotation.set(-(T.ac * .55 + .06 * c) * cos(ACI[i]), 0, (T.ac * .55 + .06 * c) * sin(ACI[i])); p['yt' + i].scale.setScalar(ye ? 1 : .001);
      }
      a = max(.001, top / N * (1.05 + .45 * T.ac)); p.kanatL.scale.setScalar(a); p.kanatR.scale.setScalar(a);
    },
    saldirilar: [{
      ad: 'suzul', menzil: [1.6, 6.6], uyari: .85, sure: .8, acik: 1.6, bekle: 2.1, isaret: { tur: 'cizgi', boy: 6, en: 1.05 }, ses: 'zipla', kilit: .75,
      yap: function (d, p, dt) {
        if (d.ilk) { d.sk = 0; SAVAS.ses('savur', { guc: .5, hiz: 1.35 }); } d.ileri(7.5, dt); var s = Math.floor(p * 3); if (s > d.sk && s < 3) { d.sk = s; SAVAS.ses('savur', { guc: .35, hiz: 1.5 + s * .15 }); puf(d, FT, .3); }
        if (!d.vurdu) d.vurdu = d.vurKutu({ bicim: { tur: 'daire', x: d.x, z: d.z, r: .46 }, itme: 1.4 }) > 0;
      },
      acikta: function (d, p) { if (!(d.T.sac)) { d.T.sac = 1; SAVAS.ses('puf', { guc: .6, hiz: 1.2 }); if (window.EFEKT) { P.x = d.x; P.y = (d.y || 0) + .3; P.z = d.z; EFEKT.toz(P, { n: 6, boy: .5, renk: '#ffe3f4' }); } } },
      bitir: function (d) { d.T.sac = 0; }
    }]
  });
})();
