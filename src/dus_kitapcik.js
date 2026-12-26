/* ŞAPIRDAK KİTAP (kitap ve tepe diyarı, uçan, küçük): kapakları kanat, sayfalarının arasında iki göz. Sahibi: y_kitap.
   Çizgi boyunca dalar, "şak" diye kapanır, sonra yere düşüp açık kalır: içinden minik kâğıt resim kalkar (kayık, kale, balina) → vur!
   Yer: kitap xy düzleminde kurulur (y sırt boyunca, +z sayfalar); kok kemiği yatırır. Kanat açısı: 0 düz açık, 1.5 kapalı. */
(function () {
  'use strict'; if (!window.DUSMAN || !window.KUKLA) return;
  const S = SEKIL, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, kis = MV.kis, yum = MV.yum, yak = MV.yak, P = { x: 0, y: 0, z: 0 }, KAPAK = ['#2fae9c', '#e0604a', '#5a7de0', '#eaa53a'];
  let sira = 0, sonDal = -9;
  /* sayfada unutulmuş (soluk) satırlar; sis kalkınca altın masal satırları olur. Mor sis kenarlardan yükselir ve göz kırpar */
  const DESEN = `if(id>8.5&&id<9.5&&u.y>-40.) c*=uKp*2.35;
    if(id<.5&&vNo.z>.35&&c.r>.55&&c.b>.3){ float q=p.y*10.5, s=floor(q), x=abs(p.x), y=abs(fract(q)-.5), w=gr(vec2(p.x*13.+s*7.,s*3.1)); float m=(1.-smoothstep(.10,.20,y))*smoothstep(.34,.42,w)*smoothstep(.47,.50,x)*(1.-smoothstep(.66,.69,x))*(1.-smoothstep(.33,.36,abs(p.y))); c=mix(c,mix(R(236,150,40),R(150,120,170),uBuyu),m*mix(.95,.55,uBuyu)); }
    { float k=max(smoothstep(-.02,-.52,p.y+(gr(vec2(p.x*4.,p.y*3.-uBt))-.5)*.5),smoothstep(.50,.82,abs(p.x)+(gr(vec2(p.y*5.+uBt,p.x*3.))-.5)*.3)*.8); c=mix(c,c*vec3(.62,.46,.95)+vec3(.07,.02,.14),uBuyu*k*.62);
      vec2 h=p.xy*11.+p.z*7., hi=floor(h); float r=hs(hi), tw=max(0.,sin(uBt*7.+r*40.)); c=mix(c,vec3(1.,.86,1.),uBuyu*step(.80,r)*tw*tw*(1.-smoothstep(.12,.24,length(fract(h)-.5)))*max(k,.25)); }`;
  /* yandan görünüşü (x,z) verilen levha; y boyunca uzar */
  function levha(N, boy, o) {
    const sh = new THREE.Shape(); N.forEach((n, i) => i ? n.length > 2 ? sh.quadraticCurveTo(n[0], n[1], n[2], n[3]) : sh.lineTo(n[0], n[1]) : sh.moveTo(n[0], n[1])); sh.closePath();
    const g = new THREE.ExtrudeGeometry(sh, { depth: boy, bevelEnabled: true, bevelThickness: .015, bevelSize: .012, bevelSegments: 1, curveSegments: 5 }); g.translate(0, 0, -boy / 2); g.rotateX(PI / 2); return Object.assign({ g }, o);
  }
  /* açılır resmin kâğıt parçası: ayakta (yerel y → sayfadan dışarı) */
  function kes(N, renk, on, o) { const sh = new THREE.Shape(); N.forEach((n, i) => i ? n.length > 2 ? sh.quadraticCurveTo(n[0], n[1], n[2], n[3]) : sh.lineTo(n[0], n[1]) : sh.moveTo(n[0], n[1])); sh.closePath(); const g = new THREE.ExtrudeGeometry(sh, { depth: .03, bevelEnabled: false, curveSegments: 4 }); return Object.assign({ g, renk, tur: 'duz', donme: [PI / 2, 0, 0], konum: [0, -on, 0], cizgi: 1 }, o); }
  const kale = (x, b, e) => [kes([[x - e, 0], [x - e, b], [x + e, b], [x + e, 0]], '#ffc2d6', x ? 0 : .05), kes([[x - e * 1.5, b], [x, b + e * 2.6], [x + e * 1.5, b]], '#4a8ff0', x ? .01 : .06)];
  const RESIM = [
    () => [kes([[-.42, .22], [-.26, .02], [.26, .02], [.42, .22]], '#d9713a', .03), kes([[-.03, .2], [-.03, .86], [.02, .86], [.02, .2]], '#8a5a3a', 0), kes([[.05, .28], [.05, .82], [.42, .62, .34, .28]], '#fff6e0', .02), kes([[-.06, .28], [-.06, .72], [-.32, .28]], '#ff6f7e', .02),
      kes([[-.52, 0], [-.52, .10], [-.40, .20, -.28, .09], [-.14, .20, -.02, .09], [.12, .20, .24, .09], [.38, .20, .52, .10], [.52, 0]], '#4ab8f0', .10)],
    () => [...kale(-.30, .40, .12), ...kale(.30, .40, .12), ...kale(0, .54, .17), kes([[-.07, 0], [-.07, .14], [0, .24, .07, .14], [.07, 0]], '#8a4a7a', .10), kes([[-.52, 0], [-.44, .14, -.26, .10], [0, .02, .26, .10], [.44, .14, .52, 0]], '#7fce6a', .13)],
    () => [kes([[-.44, .20], [-.40, .56, 0, .54], [.26, .50, .34, .34], [.38, .52, .56, .56], [.52, .36, .42, .26], [.34, .04, 0, .04], [-.40, .02, -.44, .20]], '#4a9df0', .02), kes([[-.42, .16], [-.20, .22, .02, .06], [-.30, .02, -.42, .16]], '#e8f6ff', .05, { cizgi: .5 }), kes([[-.26, .27], [-.21, .36, -.16, .27], [-.21, .23, -.26, .27]], '#2b2050', .06, { cizgi: 0 }),
      kes([[-.12, .54], [-.12, .74], [-.34, .86, -.32, .66], [-.24, .74, -.16, .66], [-.10, .56], [-.04, .66], [.06, .74, .12, .66], [.16, .86, -.06, .74], [-.06, .54]], '#bfeaff', 0), kes([[-.52, 0], [-.52, .08], [-.38, .17, -.26, .08], [-.12, .17, 0, .08], [.14, .17, .26, .08], [.40, .17, .52, .08], [.52, 0]], '#3fd0c0', .10)]
  ];
  const HX = .15;
  const kur = () => KUKLA.kur({
    ad: 'dus_kitapcik', kontur: 3, isl: .2, nefes: .6, nefesKemik: 'orta', u: { uBuyu: { value: 1 }, uBt: { value: 0 }, uKp: { value: new THREE.Color('#2fae9c') } }, desen: DESEN,
    parcalar: () => [
      { ad: 'kok', mil: [0, 0, 0], g: [{ g: S.kutu(.34, 1.0, .07, .03, { seg: 1 }), konum: [0, 0, -.09], renk: '#a8a4a8', tur: 'kumas' }, ...[-.32, .32].map(y => ({ g: S.kutu(.37, .07, .10, .02), konum: [0, y, -.09], renk: '#ffcf4a', tur: 'metal', cizgi: .6 }))] },
      { ad: 'orta', ust: 'kok', mil: [0, 0, 0], g: [{ g: S.hamur([
        { top: [.18, 0, .07], r: [.25, .43, .18], renk: '#fff4d8', cift: true }, { boya: [0, .1, .12], r: [.035, .6, .2], renk: '#f0d2a8', sert: .2 }], { k: .10, n: 13, gecis: .3 }) }] },
      { ad: 'kulak', cift: true, ust: 'orta', mil: [.20, .36, .08], yay: { uc: [.06, .26, .04], sert: 90, sonum: 5, guc: 1.3, sallan: .06, hiz: 3 }, g: { g: S.yaprak(.26, .32, .9, { kalin: .22, seg: 4, uc: .55 }), konum: [.20, .32, .06], donme: [.1, 0, -.32], renk: ['#fff4d8', '#ffd98a'], cizgi: .9 } },
      { ad: 'kanat', cift: true, ust: 'kok', mil: [HX, 0, -.04], yerel: true, g: [
        { g: S.kutu(.68, 1.04, .06, .025), konum: [.35, 0, -.045], renk: '#a8a4a8', tur: 'kumas' },
        levha([[0, 0], [.03, .10, .13, .13], [.34, .15, .60, .055], [.62, 0]], .90, { renk: '#fff2d4' }),
        ...[-.43, .43].map(y => ({ g: S.kutu(.17, .17, .085, .03), konum: [.61, y, -.045], renk: '#ffcf4a', tur: 'metal', cizgi: .7 })),
        { g: S.halka(.15, .024, { kes: 5, seg: 12 }), konum: [.34, 0, -.08], renk: '#ffcf4a', tur: 'metal', cizgi: .5 }, { g: S.top(.07, { seg: 7, z: .4 }), konum: [.34, 0, -.08], renk: '#ffe58a', tur: 'metal', cizgi: .5 }] },
      { ad: 'sayfa', cift: true, ust: 'kok', mil: [HX, 0, .02], yerel: true, g: levha([[0, .03], [.10, .16, .28, .13], [.46, .10, .57, .16], [.46, .075, .28, .105], [.10, .13, .02, .01]], .84, { renk: '#fffaf0', cizgi: .7 }) },
      { ad: 'serit', ust: 'kok', mil: [0, -.46, -.03], yay: { uc: [0, -.4, 0], sert: 60, sonum: 4, guc: 1.4, sallan: .16, hiz: 4 }, g: [{ g: S.boru([[0, -.40, -.03], [.03, -.60, 0], [-.02, -.80, .02]], .065, .06, { kes: 5, seg: 5, yassi: .3, x: [1, 0, 0] }), renk: ['#c22a55', '#ff5f86'], tur: 'boya', cizgi: .7 }, { g: S.top(.085, { seg: 8 }), konum: [-.02, -.84, .02], renk: '#ffcf4a', tur: 'metal', cizgi: .7 }] },
      ...RESIM.map((f, i) => ({ ad: 'resim' + i, ust: 'kok', mil: [0, .14, .10], yerel: true, g: f() }))],
    yuz: { ust: 'orta', goz: [[.170, .10, .215], .150], egim: .10, acik: .10, tur: 'saf', iris: '#8a4fd0', irisBoy: .74, ten: '#ffeecb', ag: [0, -.12, .19], agEn: .12, agEgim: .1, gulus: .8, yanak: [[.27, -.07, .21], .10] }
  });
  /* yaylı geçiş: M[a] hedefe esneyerek varır */
  function yay(M, a, h, sert, son, dt) { const v = a + 'V'; M[v] = ((M[v] || 0) + (h - M[a]) * sert * dt) * Math.exp(-son * dt); M[a] += M[v] * dt; return M[a]; }
  function sak(d) { // kapanış: "şak!"
    const M = d.M; if (M.sak) return; M.sak = true; M.kn = 1.62; M.knV = 0; P.x = d.x + sin(d.yon) * .4; P.z = d.z + cos(d.yon) * .4; P.y = d.y + .6; if (window.EFEKT) { EFEKT.patla(P, { tur: 'kagit', boy: .55, n: 7 }); EFEKT.toz({ x: d.x, y: d.y, z: d.z }, { boy: .5, n: 6 }); } SAVAS.ses('vurAhsap', { guc: .8, hiz: 1.5 });
  }
  DUSMAN.tanim('kitapcik', {
    can: 46, hiz: 3, r: .5, boy: 1.35, agir: 0, sinif: 'ucan', mesafe: 3.6, tacY: 1.25, renkPuf: '#d9b8ff', dost: { hal: 'ziplar' },
    kur(d) { d.kk = kur(); d.grup.add(d.kk.grup); d.kk.p.kok.rotation.order = 'YXZ'; d.M = {}; },
    basla(d) { d.kk.sifirla(); d.kk.u.uBuyu.value = 1; d.kk.u.uKp.value.set(KAPAK[sira++ % 4]); d.parca = 'kagit'; d.renkVur = '#ffe0a0'; Object.assign(d.M, { f: d.rnd() * 6, y: .5, yV: 0, yat: -.7, yatV: 0, kn: 1.5, knV: 0, sy: 1, rs: 0, rsV: 0, rz: 0, or: .3, no: sira % 3, sak: false, sel: 0, dn: 0 }); },
    saldirilar: [{
      ad: 'sak', menzil: [2, 5.6], uyari: .95, sure: .5, acik: 1.95, bekle: 2.5, isaret: { tur: 'cizgi', boy: 5, en: 1.15 }, kosul: () => ZAMAN.t - sonDal > .5,
      basla(d) { sonDal = ZAMAN.t; d.M.sak = false; d.vurdu = false; d.M.no = (d.M.no + 1) % 3; SAVAS.ses('kalkis', { guc: .35, hiz: 1.5 }); if (window.SES && SES.cal) SES.cal('y_kitapcik', { guc: .7, x: d.x, ara: .2 }); },
      yap(d, p, dt) {
        if (d.ilk) SAVAS.ses('savur', { guc: .6, hiz: 1.25 }); d.ileri(9.2 * (d.seckin ? 1.1 : 1), dt); if (p > .5 && SAVAS.it(d, d.r)) d.erken = true;
        if (!d.vurdu && p > .06) d.vurdu = d.vurKutu({ bicim: { tur: 'daire', x: d.x + sin(d.yon) * .2, z: d.z + cos(d.yon) * .2, r: .55 }, itme: 1.3 }) > 0; if (p > .84 || d.vurdu) sak(d);
      },
      acikta(d, p, dt) { sak(d); if (p > .1 && p < .85) d.yon += Math.atan2(sin(d.M.dn - d.yon), cos(d.M.dn - d.yon)) * Math.min(1, dt * 7); else d.M.dn = (d.rnd() - .5) * .7; }   // düşerken yüzünü bize döner: resim hep görünür
    }],
    el(d, k, s) { d.grup.rotation.z = -.10 * s * k; }, // el sallamayı sağ kapağıyla kendisi yapar (canlan)
    yenildi(d) { P.x = d.x; P.y = d.y + .8; P.z = d.z; if (window.EFEKT) EFEKT.toz(P, { renk: '#c79bff', boy: .8, n: 9 }); },
    canlan(d, dt) {
      const M = d.M, k = d.kk, p = k.p, y = k.yuz, st = d.durum, q = d.p || 0, t = d.t || 0, u = k.u, yen = st === 'yenildi', ser = st === 'sersem' && d.sersemSn > .4, hz = kis(d.hizO || 0, 0, 1);
      u.uBt.value = (u.uBt.value + dt * .5) % 50; u.uBuyu.value = yak(u.uBuyu.value, yen ? 0 : 1, 6, dt);
      M.f += dt * (st === 'uyari' ? 20 : 8.5 + 4 * hz); const c = sin(M.f); let hy = .92 - c * .09, yat = -.72 + .30 * hz, kn = .16 + .46 * c, rz = sin(d.omur * 1.7 + M.f * .1) * .10, sk = 95, ss = 9, rs = 0, bx = sin(d.omur * 1.3) * .45, by = 0, sr = 0;
      if (st === 'dogus') { kn = q < .45 ? 1.5 : .2; hy = .95; y.hal('saskin'); }
      else if (st === 'uyari') { // kapaklarını kocaman açar, yükselir, titrer; sonunda öne eğilir
        const g = yum(0, .4, q), e = yum(.82, 1, q); hy = .95 + .55 * g; yat = -.72 - .38 * g + .9 * e; kn = -.42 * g + c * .10; rz = sin(t * 44) * .05 * g; sk = 160; ss = 13; y.hal('saskin').agiz(.5 + .3 * g).gulus(.8); bx = 0;
      } else if (st === 'saldiri') { hy = .62; yat = .12; kn = M.sak ? 1.56 : .62; sk = M.sak ? 900 : 200; ss = M.sak ? 34 : 16; y.hal('sevinc'); bx = 0; }
      else if (st === 'acik') { // kapalı düşer → pat diye açılır → resim kalkar → toplanıp uçar
        if (q < .11) { hy = .50; yat = -.10; kn = 1.56; sk = 500; ss = 22; rz = sin(t * 30) * .08; } else if (q < .88) { hy = .17; yat = -PI / 2 + .16; kn = .03; sk = 170; ss = 9; rs = q > .19 ? 1 : 0; rz = 0; } else { hy = .9; yat = -.8; kn = .5 + .8 * c; }
        y.hal(q < .88 ? 'saskin' : 'dur').gulus(.5); bx = sin(t * 4) * .5; by = .5;
      } else if (ser) { hy = .42; yat = -1.0; kn = .10 + sin(t * 9) * .10; rz = sin(t * 5) * .22; y.hal('sersem'); }
      else if (yen) { yat = -.42; hy = d.puf ? .62 : .8; kn = .22 + c * .12; sr = d.puf ? 1 : 0; y.hal(d.puf ? 'sevinc' : 'saskin').gulus(1); bx = 0; }
      else y.hal('dur');
      if (yat < -.3 && st !== 'acik') yat -= .62 * kis(-cos(d.yon) + .1, 0, 1); // sırtı bize dönükken daha yatar: sayfaları ve gözleri yine görünür
      const gec = Math.min(dt, .034); yay(M, 'y', hy, st === 'acik' ? 150 : 110, st === 'acik' ? 11 : 13, gec); if (M.y < .15) { M.y = .15; M.yV = abs(M.yV) * .3; } yay(M, 'yat', yat, st === 'saldiri' ? 260 : 130, 13, gec);
      yay(M, 'kn', kn, sk, ss, gec); M.kn = kis(M.kn, -.6, 1.6); M.rz = yak(M.rz, rz, 18, dt); yay(M, 'rs', rs, rs ? 190 : 260, rs ? 8 : 24, gec); M.sel = yak(M.sel, sr, 12, dt);
      M.sy = yak(M.sy, M.kn - .12 * M.knV * .12, 13, dt); // serbest sayfa kapağın arkasından gelir
      p.kok.position.set(0, M.y, 0); p.kok.rotation.set(M.yat, 0, M.rz); const el = 1.15 + sin(t * 15) * .45, a = M.kn, kp = yum(.8, 1.2, a), b = kis(M.sy * (.45 + .55 * kp), -.5, 1.45); // el sallama: sağ kapak
      p.kanatL.rotation.y = -(a + (el * .62 - a) * M.sel); p.kanatR.rotation.y = a; p.sayfaL.rotation.y = -(kis(b + .10 + .05 * sin(M.f * 1.7), -.3, 1.45) + (el * .7 - b) * M.sel); p.sayfaR.rotation.y = kis(b + .16 + .06 * sin(M.f * 1.4 + 1), -.3, 1.45);
      const kap = yum(.75, 1.3, a); M.or = 1 - .80 * kap; p.orta.scale.set(M.or, 1 - .1 * kap, 1 - .35 * kap); y.bak(bx, by).kirp(kap);
      for (let i = 0; i < 3; i++) { const r = p['resim' + i], s = i === M.no ? kis(M.rs, 0, 1.4) : 0; r.visible = s > .02; r.scale.set(Math.max(.001, .55 + .62 * s) * (s > .02 ? 1 : .001), .001 + (s > .02 ? 1.1 : 0), Math.max(.001, s * 1.12)); r.rotation.set(-.22 + (1 - s) * .5, 0, sin(d.omur * 3.2) * .06); }
      p.orta.position.y = p.orta.userData.ilk.y - .13 * kis(M.rs, 0, 1);
    }
  });
})();
