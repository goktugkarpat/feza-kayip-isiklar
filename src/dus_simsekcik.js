/* ŞİMŞEKCİK, "Hıçkırık Bulutu" (bulut ve tepe diyarı; uçan, küçük). Sahibi: y_bulut.
   Tombul mini bulut. Hıçkırığı tutar: Feza'nın üstüne süzülür, şişer, altına üç kez kıvılcım düşürür (daire r 1,3). Sonra terler, küçülür, yere iner: zayıf anı.
   Düzen dus_mantik.js gibi: canlan() her kare bütün duruşu yazar. Havada durma boyu kok kemiğindedir (d.ucusY'ye dokunmaz). */
(function () {
  'use strict'; if (!window.DUSMAN || !window.KUKLA) return;
  var S = window.SEKIL, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, max = Math.max, min = Math.min, kis = MV.kis, yum = MV.yum, yak = MV.yak;
  var ARA = .95, R0 = 1.3, P = { x: 0, y: 0, z: 0 }, Q = { x: 0, y: 0, z: 0 }, HK = { boy: .3, renk: '#ffe95a' }, PT = { tur: 'isik', boy: .9, n: 8, renk: '#ffe45a' }, HL = { boy: R0, yatik: true, renk: '#fff0a0' }, SES1 = { guc: .55, hiz: 1.5 }, SES2 = { guc: .5, hiz: 1.7 };
  /* unutma sisi: alttan yükselen mor + göz kırpan mor pırıltı. uEl: karnına toplanan sarı ışık */
  var SIS = 'if(id<1.5&&c.b>.45){ float bs=smoothstep(.86,.30,p.y+gr(vec2(p.x*3.+p.z*2.,p.y*2.-uBt))*.34); c=mix(c,c*vec3(.74,.58,.98)+vec3(.05,.0,.10),uBuyu*bs*.80);' +
    ' vec2 sq=vec2(p.x*7.+p.z*3.,p.y*7.-uBt*.5), sh=floor(sq); float tw=max(0.,sin(uBt*5.+hs(sh)*40.)); c=mix(c,R(238,200,255),uBuyu*step(.66,hs(sh+2.))*tw*(1.-smoothstep(.06,.24,length(fract(sq)-.5)))*.95);' +
    ' float ek=uEl*smoothstep(.80,.24,p.y); c=mix(c,vec3(1.,.90,.42),ek*.85); duz=max(duz,ek*.6); } else if(c.r>.75&&c.b<.5&&p.y<.44){ c=mix(c,vec3(1.,.98,.72),uEl*.8); duz=max(duz,.35+uEl*.6); }';
  function simsek(k) { // küçük tombul şimşek ayak
    var s = new THREE.Shape(); [[-.06, 0], [.075, 0], [.035, -.13], [.115, -.13], [-.05, -.42], [-.01, -.22], [-.095, -.22]].forEach(function (n, i) { i ? s.lineTo(n[0] * k, n[1] * k) : s.moveTo(n[0] * k, n[1] * k); }); s.closePath();
    var g = new THREE.ExtrudeGeometry(s, { depth: .055, bevelEnabled: true, bevelThickness: .025, bevelSize: .025, bevelSegments: 1 }); g.translate(0, 0, -.027); return g;
  }
  /* gövdenin çevresinde dolanan mor sis pırıltıları (kendi kemikleri; yenilince söner) */
  function pirilti(i) { var g = S.top(.045, { seg: 6 }); return { ad: 'm' + i, mil: [0, 0, 0], g: [{ g: g, olcek: .7, renk: '#f3dcff', tur: 'isik', cizgi: 0 }, { g: S.top(.045, { seg: 5 }), olcek: [.34, 2.3, .34], renk: '#b07cff', tur: 'isik', cizgi: 0 }, { g: S.top(.045, { seg: 5 }), olcek: [2.3, .34, .34], renk: '#b07cff', tur: 'isik', cizgi: 0 }] }; }
  function parcalar() {
    var A = '#78a6f7', B = '#a8cdff', C = '#dcebff';
    return [
      { ad: 'kok', mil: [0, .60, 0] },
      { ad: 'govde', ust: 'kok', mil: [0, .60, 0], g: [{ tur: 'boya', g: S.hamur([
        { top: [0, .62, .02], r: [.42, .33, .36], renk: B }, { top: [.46, .56, -.02], r: .20, cift: true, renk: A }, { top: [.25, .44, .08], r: .20, cift: true, renk: A }, { top: [.26, .50, -.26], r: .22, cift: true, renk: A }, { top: [0, .42, .02], r: .20, renk: A },
        { top: [.34, .80, -.08], r: .21, cift: true, renk: C }, { top: [-.07, .92, -.06], r: .25, renk: C }, { top: [0, .74, -.32], r: .24, renk: C }], { k: .035, n: 21, gecis: 1.6, golge: .85 }) }] },
      { ad: 'percem', ust: 'govde', mil: [-.05, 1.08, -.06], yay: { uc: [.05, .3, 0], sert: 55, sonum: 3.5, guc: 1.6, sallan: .07 }, g: { g: S.boru([[-.06, 1.02, -.06], [-.03, 1.19, -.05], [.08, 1.28, -.04], [.18, 1.21, -.03], [.14, 1.12, -.03], [.08, 1.16, -.03]], .085, .045, { kes: 6, seg: 9 }), renk: ['#ffb51f', '#ffe14a'], tur: 'parlak', cizgi: .9 } },
      { ad: 'kol', cift: true, ust: 'govde', mil: [.54, .54, .14], yay: { uc: [.2, -.05, .05], sert: 80, sonum: 7, guc: 1.3 }, g: { tur: 'boya', g: S.hamur([{ top: [.60, .52, .20], r: [.12, .10, .11], renk: C }, { top: [.70, .54, .24], r: .085, renk: '#ffffff' }], { k: .07, n: 9 }) } },
      { ad: 'ayak', cift: true, ust: 'govde', mil: [.15, .30, .06], yay: { uc: [0, -.35, 0], sert: 60, sonum: 4, guc: 1.4 }, g: { g: simsek(1), konum: [.15, .33, .06], renk: ['#ffb51f', '#ffe14a'], tur: 'parlak', cizgi: .9 } },
      { ad: 'ter', cift: true, ust: 'govde', mil: [.50, .98, .10], g: { g: S.tombul([[0, -.075], [.055, -.05], [.062, -.01], [.03, .06], [0, .12]], 7), konum: [.50, .98, .10], renk: ['#3fa8ff', '#c8f0ff'], tur: 'parlak', cizgi: .7 } }, pirilti(0), pirilti(1), pirilti(2), pirilti(3)
    ];
  }
  function isaretKoy(d) { if (window.ISARET) d.M.isr = ISARET.goster({ tur: 'daire', x: d.x, z: d.z, r: R0 * (d.olcek > 1 ? 1.2 : 1), anlam: 'kac', sure: ARA, dolar: true }); }
  function isaretAl(d) { var i = d.M && d.M.isr; if (i) { i.bitir(true); d.M.isr = null; } }
  /* Feza'nın üstüne süzül (kilitlenince durur); hız Feza'nınkinden az, koşan kurtulur */
  function suzul(d, k, dt) { if (k > .60) return; var h = d.hedef, dx = h.x - d.x, dz = h.z - d.z, u = Math.hypot(dx, dz); if (u < .05) return; var a = min(u, 3.7 * dt * (1 - k * .5)); d.x += dx / u * a; d.z += dz / u * a; }
  function hik(d) { // hık! kıvılcım düşer
    var M = d.M, r = R0 * (d.olcek > 1 ? 1.2 : 1); M.hik = 1; M.v = 5.5; P.x = d.x; P.y = (d.y || 0) + .05; P.z = d.z; Q.x = d.x; Q.y = (d.y || 0) + 1.25; Q.z = d.z;
    SAVAS.vur({ kaynak: d, takim: 'dusman', bicim: { tur: 'daire', x: d.x, z: d.z, r: r }, guc: 1, itme: .8 }); SAVAS.ses('hik', SES1); SAVAS.ses('simsek', SES2);
    if (window.EFEKT) { EFEKT.simsek(Q, P, HK); EFEKT.patla(P, PT); HL.boy = r; EFEKT.halka(P, HL); } if (window.KAMERA && KAMERA.it) KAMERA.it(2, .08);
  }
  DUSMAN.tanim('simsekcik', {
    can: 30, hiz: 2.7, r: .52, boy: 1.8, agir: 0, sinif: 'ucan', mesafe: 2.9, puan: 1, renkVur: '#fff2a0', renkPuf: '#c9a2ff',
    kur: function (d) {
      d.kk = KUKLA.kur({ ad: 'dus_simsekcik', kontur: 3, isl: .2, u: { uBuyu: { value: 1 }, uBt: { value: 0 }, uEl: { value: 0 } }, desen: SIS, parcalar: parcalar,
        yuz: { ust: 'govde', goz: [[.165, .70, .335], .165], egim: .58, acik: .26, ag: [0, .505, .395], agEn: .115, tur: 'yuvarlak', iris: '#3f6fd8', irisBoy: .74, ten: '#b4d3ff', kasRenk: '#4a6cc8', kasKalin: .65, kasEn: .6, kasYuk: .10, yanak: [[.29, .54, .31], .115], yanakRenk: '#ff8fb0', gulus: .55 } });
      d.grup.add(d.kk.grup);
    },
    basla: function (d) { d.kk.sifirla(); d.M = { f: d.rnd() * 6, y: .1, ez: 1, v: 0, s: 1, ax: 0, rz: 0, el: 0, hik: 0, ter: 0, kol: 0, n: 0, isr: null }; d.kk.u.uBuyu.value = 1; d.kk.u.uEl.value = 0; },
    vuruldu: function (d) { d.M.v -= 3; },
    yenildi: function (d) { isaretAl(d); },
    saldirilar: [{
      ad: 'hickirik', menzil: [0, 5.2], uyari: 1.0, sure: ARA * 2 + .22, acik: 1.6, bekle: 2.3, isaret: { tur: 'daire', r: R0 }, don: 6, ses: 'minik',
      basla: function (d) { d.M.n = 0; },
      uyar: function (d, p, dt) { suzul(d, p, dt); },
      yap: function (d, p, dt) { // t=0, .95, 1.90'da birer hıçkırık; arada yeniden süzülür
        var M = d.M, t = p * (ARA * 2 + .22), k = (t - (M.n - 1) * ARA) / ARA;
        if (M.n < 3 && t >= M.n * ARA) { isaretAl(d); hik(d); M.n++; if (M.n < 3) isaretKoy(d); return; }
        if (M.n < 3) { DUSMAN.MOTOR.don(d, d.hedef.yon, 6, dt); suzul(d, k * 1.05, dt); if (M.isr) { M.isr.x = d.x; M.isr.z = d.z; } }
      },
      bitir: function (d) { isaretAl(d); }
    }],
    canlan: function (d, dt) {
      var M = d.M, p = d.kk.p, y = d.kk.yuz, u = d.kk.u, h = d.durum, q = d.p || 0, t = d.t || 0, hz = kis(d.hizO || 0, 0, 1.2), yy = .52, s = 1, ez = 1, ax = 0, rz = 0, el = 0, ter = 0, kol = 0, sert = 7, bk = 0, k;
      M.pt = (M.pt || 0) + dt; M.f += dt * 2.6; u.uBt.value = (u.uBt.value + dt * .5) % 50; u.uBuyu.value = yak(u.uBuyu.value, h === 'yenildi' ? 0 : 1, 7, dt); M.hik = max(0, M.hik - dt * 3.4); y.bak(0, -.1);
      if (h === 'uyari' || h === 'saldiri' && M.n < 3) { // hıçkırığı tutuyor: yükselir, yanakları şişer, titrer, karnı ışıldar
        k = h === 'uyari' ? q : kis((t - (M.n - 1) * ARA) / ARA, 0, 1); var g = yum(.12, .75, k); yy = 1.08 + .10 * g; s = 1 + .30 * g; ez = 1 - .05 * g + .05 * sin(t * 34) * g; rz = sin(t * 46) * .055 * g; el = .15 + .85 * g; kol = 1; ax = .10 * hz; sert = 10;
        if (M.hik > .35) y.hal('saskin'); else y.hal('dur').kas(.9).agiz(0).gulus(-.15).saskin(.25 * g).bak(0, -.45); }
      else if (h === 'saldiri') { yy = 1.1; el = .3; y.hal('saskin'); }
      else if (h === 'acik') { k = yum(.80, 1, q); yy = -.17 * (1 - k) + .5 * k; s = .74 + .26 * k; ez = .84 + .07 * sin(t * 11) * (1 - k) + .16 * k; rz = sin(t * 3.4) * .10 * (1 - k); ax = -.16 * (1 - k); ter = 1 - k; kol = -.6; sert = 8; y.hal('yorgun').gulus(.1).bak(0, .1); }   // yorgun, terli, küçücük, yerde
      else if (h === 'sersem' && d.sersemSn > .4) { yy = .12; rz = sin(t * 6) * .25; ax = cos(t * 6) * .16; y.hal('sersem'); }
      else if (h === 'yenildi') { yy = .16; if (d.puf === false) y.hal('saskin'); else { rz = sin(t * 9) * .14; ez = 1 + .06 * sin(t * 18); y.hal('sevinc').kas(1); } }
      else if (h === 'dogus') { yy = .1 + .45 * q; s = .6 + .4 * q; y.hal('saskin'); sert = 14; }
      else { yy = .50 + .10 * sin(M.f); ez = 1 + .035 * sin(M.f + 1); rz = sin(M.f * .6) * .09; ax = .22 * hz; bk = sin(M.f * .35) * .35 * (1 - hz); if (sin(M.f * .5) > .93) { ez = 1.10; yy += .05; } y.hal('dur').kas(.9).bak(bk, 0); }
      M.y = yak(M.y, yy, sert, dt); M.s = yak(M.s, s, 14, dt); M.v += ((ez - M.ez) * 300 - M.v * 13) * dt; M.ez = kis(M.ez + M.v * dt, .55, 1.5); M.ax = yak(M.ax, ax, 10, dt); M.rz = yak(M.rz, rz, 22, dt); M.el = yak(M.el, el, 12, dt); M.ter = yak(M.ter, ter, 10, dt); M.kol = yak(M.kol, kol, 12, dt);
      var w = M.s / Math.sqrt(M.ez), hp = M.hik * M.hik; p.kok.position.y = .60 + M.y + .16 * hp; p.kok.rotation.set(M.ax - .20 - .16 * hp, 0, M.rz); p.kok.scale.set(w, M.s * M.ez, w); u.uEl.value = max(M.el, hp);
      var es = h === 'yenildi' && d.puf !== false; if (es) { p.kolL.rotation.set(0, 0, 1.25 + .55 * sin(t * 15)); p.kolR.rotation.set(0, 0, .35 + .1 * sin(t * 9)); p.kolL.scale.setScalar(1.35); } // el sallar
      else { var a = M.kol > 0 ? M.kol : 0, b = M.kol < 0 ? -M.kol : 0, f = .16 * sin(M.f * 1.7); p.kolL.rotation.set(0, -1.15 * a, f - .9 * b + .35 * hp); p.kolR.rotation.set(0, 1.15 * a, -f + .9 * b - .35 * hp); p.kolL.scale.setScalar(1); }
      var ak = h === 'acik' ? 1.25 * M.ter : 0, am = sin(M.f * 2.2) * .22 + (M.kol > .3 ? sin(t * 30) * .12 : 0); p.ayakL.rotation.set(am - ak, 0, .10 + .3 * ak); p.ayakR.rotation.set(-am - ak, 0, -.10 - .3 * ak); var az = 1 + .30 * M.el + .35 * hp; p.ayakL.scale.setScalar(az); p.ayakR.scale.setScalar(az);
      var t1 = (t * 1.5) % 1, t2 = (t * 1.5 + .5) % 1; p.terL.position.y = p.terL.userData.ilk.y + .12 - .42 * t1; p.terR.position.y = p.terR.userData.ilk.y + .12 - .42 * t2; p.terL.position.x = p.terL.userData.ilk.x + .16 * t1; p.terR.position.x = p.terR.userData.ilk.x - .16 * t2; p.terL.scale.setScalar(max(.001, M.ter * 1.5 * sin(PI * t1))); p.terR.scale.setScalar(max(.001, M.ter * 1.5 * sin(PI * t2)));
      for (var m = 0; m < 4; m++) { var pm = p['m' + m], am2 = M.pt * (.7 + .12 * m) + m * 1.57, bm = u.uBuyu.value * (.55 + .45 * sin(M.pt * 3 + m * 2.1)); pm.position.set(cos(am2) * .74, M.y + .35 + .55 * ((m * .37 + M.pt * .16) % 1) + .1 * m, sin(am2) * .74); pm.rotation.y = -d.yon; pm.scale.setScalar(max(.001, bm * 1.5)); }
    },
    dost: { hal: 'ziplar' }, el: function () { } /* el sallama canlan() içinde */
  });
})();
