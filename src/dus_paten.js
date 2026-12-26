/* PATENCİ PENGUEN (buz, yakın, küçük). Sahibi: y_buz. Buzda süzülür; göbeğinin üstünde dümdüz kayar, duramaz, kar yığınına kafadan saplanır, ayakları çırpınır (zayıf anı).
   canlan() her kare d.durum + d.p + d.hizO'ya bakıp BÜTÜN duruşu yazar. uBuyu 1 → 0: yenilince mor sis çekilir. */
(function () {
  'use strict'; if (!window.DUSMAN || !window.KUKLA) return;
  var S = SEKIL, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, max = Math.max, min = Math.min, kis = MV.kis, yum = MV.yum, yak = MV.yak, P = { x: 0, y: 0, z: 0 }, O = {},
    BOY = 8, SURE = .9,
    LACI = '#3f55a8', KOYU = '#2f3f86', KREM = '#fff6e6', KAVUN = '#ff9a3c', KIRMIZI = '#f0485a';
  /* ayaktan yükselen mor sis + içinde göz kırpan pırıltılar; id 14 (kar yığını) boyanmaz */
  var SIS = 'if(id<13.5||id>14.5){ float bs=smoothstep(.72,.02,p.y+gr(vec2(p.x*3.+p.z*2.,p.y*2.-uBt))*.36); c=mix(c,c*vec3(.66,.50,.95)+vec3(.07,.02,.14),uBuyu*bs*.85); vec2 pq=vec2(p.x*9.+p.z*4.,p.y*9.-uBt*.8),ph=floor(pq); float pr=step(.80,hs(ph))*(.5+.5*sin(uBt*7.+hs(ph+3.)*40.)); pr*=1.-ks(.20,length(fract(pq)-.5)); c=mix(c,vec3(.93,.78,1.),uBuyu*pr*.85*step(p.y,.95)); }';
  function toz(d, i, n, boy, renk) { if (!window.EFEKT) return; P.x = d.x + sin(d.yon) * i; P.y = (d.y || 0) + .12; P.z = d.z + cos(d.yon) * i; O.n = n; O.boy = boy; O.renk = renk || '#e2efff'; EFEKT.toz(P, O); }
  function parcalar() {
    return [
      { ad: 'kok', mil: [0, .5, 0] },
      { ad: 'govde', ust: 'kok', mil: [0, .2, 0], g: [{ tur: 'parlak', g: S.hamur([
        { top: [0, .43, 0], r: [.41, .38, .37], renk: LACI }, { top: [0, .68, 0], r: [.30, .20, .28], renk: LACI }, { kap: [[0, .24, -.28], [0, .16, -.46]], r0: .12, r1: .05, renk: KOYU },
        { boya: [0, .42, .32], r: [.31, .36, .25], renk: KREM, sert: .85 }], { k: .16, n: 13, gecis: .4 }) }] },
      { ad: 'bas', ust: 'govde', mil: [0, .76, 0], yay: { uc: [0, .4, .05], sert: 190, sonum: 10, guc: .55 }, g: [{ tur: 'parlak', g: S.hamur([
        { top: [0, 1.0, .01], r: [.38, .33, .35], renk: LACI }, { boya: [.15, 1.0, .30], r: [.20, .22, .20], cift: true, renk: KREM, sert: .5 }, { boya: [0, .87, .32], r: [.23, .14, .18], renk: KREM, sert: .5 }], { k: .12, n: 12, gecis: .4 }) },
        { g: S.top(.12, { y: .52, z: 1.25, seg: 10 }), konum: [0, .905, .40], renk: [KAVUN, '#ffc05e'], tur: 'parlak', cizgi: .9 }] },
      { ad: 'gaga', ust: 'bas', mil: [0, .875, .33], g: { g: S.top(.095, { y: .42, z: 1.15, seg: 8 }), konum: [0, .862, .385], renk: '#ef7b2e', tur: 'parlak', cizgi: .8 } },
      /* kaşlar: iç ucu yukarıda (şaşkın, tatlı); hâle göre kalkar */
      { ad: 'kasim', cift: true, ust: 'bas', mil: [.16, 1.23, .32], g: { g: S.boru([[.095, 1.232, .345], [.16, 1.240, .335], [.232, 1.190, .290]], .024, .018, { kes: 6, seg: 5 }), renk: '#25306a', tur: 'duz', cizgi: .4 } },
      { ad: 'tutam', ust: 'bas', mil: [0, 1.29, -.02], yay: { uc: [0, .22, -.06], sert: 70, sonum: 5, guc: 1.4 }, g: [-1, 0, 1].map(function (i) { return { g: S.koni(.055, .24 - abs(i) * .05, { egri: -.8, kes: 6, seg: 4 }), konum: [i * .05, 1.27, -.02], donme: [-.25, 0, -i * .55], renk: [LACI, '#6f86dc'], tur: 'parlak', cizgi: .8 }; }) },
      /* atkı: boyunda kalın halka, arkada iki uçuşan uç */
      { ad: 'atki', ust: 'govde', mil: [0, .75, 0], g: [{ g: S.halka(.295, .095, { kes: 7, seg: 16 }), konum: [0, .755, .01], donme: [PI / 2 + .06, 0, 0], olcek: [1.03, 1, .95], renk: KIRMIZI, tur: 'kumas' }, { g: S.top(.115, { seg: 8 }), konum: [.21, .76, .23], renk: '#ff6a74', tur: 'kumas', cizgi: .9 }] },
      { ad: 'uc', ust: 'atki', mil: [.23, .74, .24], yay: { uc: [.05, -.32, .05], sert: 55, sonum: 4.5, guc: 1.6, sallan: .05 }, g: [{ g: S.kutu(.17, .34, .055, .026), konum: [.27, .56, .30], donme: [-.12, .5, .16], renk: KIRMIZI, tur: 'kumas' }, { g: S.kutu(.176, .055, .063, .02), konum: [.283, .50, .306], donme: [-.12, .5, .16], renk: KREM, tur: 'kumas', cizgi: 0 }, { g: S.kutu(.176, .055, .063, .02), konum: [.263, .61, .295], donme: [-.12, .5, .16], renk: KREM, tur: 'kumas', cizgi: 0 }] },
      { ad: 'kanat', cift: true, ust: 'govde', mil: [.35, .64, .02], yay: { uc: [.16, -.24, 0], sert: 120, sonum: 7, guc: .9 }, g: { tur: 'parlak', g: S.hamur([{ top: [.43, .48, .02], r: [.075, .24, .14], don: [0, 0, .42], renk: LACI }, { boya: [.44, .34, .02], r: [.14, .10, .18], renk: '#6f86dc', sert: .2 }], { k: .05, n: 8, golge: .5 }) } },
      { ad: 'ayak', cift: true, ust: 'kok', mil: [.17, .20, .02], g: [{ tur: 'parlak', g: S.hamur([{ kap: [[.17, .20, .02], [.18, .13, .04]], r0: .085, r1: .085, renk: '#ef7b2e' }, { top: [.18, .13, .12], r: [.135, .07, .19], renk: KAVUN }], { k: .07, n: 8, golge: .6 }) },
        { g: S.kutu(.045, .065, .44, .02), konum: [.18, .035, .11], renk: '#dfeaff', tur: 'metal', cizgi: .8 }, { g: S.top(.045, { seg: 6 }), konum: [.18, .06, .335], renk: '#dfeaff', tur: 'metal', cizgi: .8 }] },
      { ad: 'karcik', ust: 'bas', mil: [0, 1.28, .02], g: { g: S.top(.23, { y: .42, seg: 9 }), konum: [.02, 1.335, .06], renk: '#ffffff', tur: 'kar', cizgi: .8 } },
      { ad: 'yigin', mil: [0, 0, 0], g: { tur: 'kar', cizgi: 0, g: S.hamur([{ top: [0, .10, 0], r: [.64, .40, .60], renk: '#e4efff' }, { top: [.46, .04, .22], r: [.32, .24, .30], renk: '#cfe0fb' }, { top: [-.46, .05, .12], r: [.34, .28, .30], renk: '#d8e7ff' }, { top: [.05, .02, .48], r: [.34, .22, .26], renk: '#e6f0ff' }], { k: .12, n: 11, golge: .5 }) } }
    ];
  }
  DUSMAN.tanim('paten', {
    can: 71, hiz: 3, r: .5, boy: 1.35, agir: .1, sinif: 'yakin', mesafe: 2.8, puan: 1, renkVur: '#cfe6ff', renkPuf: '#c3a0ff',
    kur: function (d) {
      d.kk = KUKLA.kur({ ad: 'dus_paten', kontur: 3, isl: .4, u: { uBuyu: { value: 1 }, uBt: { value: 0 } }, desen: SIS, parcalar: parcalar,
        yuz: { ust: 'bas', goz: [[.150, 1.03, .315], .145], egim: .36, acik: .20, tur: 'yuvarlak', iris: '#3a7ad0', irisBoy: .76, ten: KREM, kas: false, yanak: [[.27, .885, .27], .10], yanakRenk: '#ff9aa8' } });
      d.grup.add(d.kk.grup);
    },
    basla: function (d) { d.kk.sifirla(); d.M = { f: d.rnd() * 6, ax: 0, y: 0, ez: 1, rz: 0, ry: 0, h: 0, bx: 0, g: 0, al: 0, ar: 0, az: 0, kl: .3, kr: .3, kx: 0, yg: 0, kc: 0, kt: 0, ba: 0, iz: 0, pr: d.rnd() }; d.sapli = false; d.sabit = false; d.kk.u.uBuyu.value = 1; },
    canlan: function (d, dt) {
      var M = d.M, k = d.kk, p = k.p, y = k.yuz, q = d.p || 0, t = d.t || 0, st = d.durum, bz = st === 'yenildi', ax = 0, yy = 0, ez = 1, rz = 0, ry = 0, bx = 0, ga = 0, al = 0, ar = 0, az = 0, kl = .3, kr = .3, kx = 0, yg = 0, hiz = 14, kh = 18;
      M.h = yak(M.h, kis(d.hizO || 0, 0, 1.2), 8, dt); M.f += dt * (2.2 + 4.6 * M.h); k.u.uBt.value = (k.u.uBt.value + dt * .5) % 50; k.u.uBuyu.value = yak(k.u.uBuyu.value, bz ? 0 : 1, 6, dt); if (M.kt > 0) M.kt -= dt; y.bak(0, .05);
      if (!bz && (M.pr -= dt) < 0 && window.EFEKT) { M.pr = .5 + d.rnd() * .5; P.x = d.x + (d.rnd() - .5) * .8; P.y = (d.y || 0) + .3 + d.rnd() * .5; P.z = d.z + .2; O.n = 1; O.boy = .2; O.renk = '#c79bff'; EFEKT.kivilcim(P, O); }
      var s = sin(M.f);
      if (st === 'uyari') { // olduğu yerde patinaj yapar, kanat çırpar; sonunda hoplayıp göbeğinin üstüne yatar
        var g = yum(0, .2, q), e = yum(.76, .95, q), c = sin(t * 26); ax = -.30 * g * (1 - e) + 1.35 * e; yy = .10 * abs(c) * g * (1 - e) + .55 * sin(PI * e) - .10 * e; ez = 1 - .14 * g * (1 - e); rz = c * .07 * g * (1 - e); al = c * 1.0 * g * (1 - e) + .5 * e; ar = -c * 1.0 * g * (1 - e) + .5 * e; kl = 1.2 + .8 * sin(t * 24); kr = kl; bx = .1 * g - .95 * e; ga = .4 + .6 * e; hiz = 26; kh = 40; y.hal(e > .3 ? 'sevinc' : 'mutlu').kas(.7);
        if ((M.iz -= dt) < 0) { M.iz = .1; toz(d, -.35, 2, .24); }
      } else if (st === 'saldiri') { // göbek üstünde vınn: önü görür, kanatlar geride, şaşkın
        ax = 1.48; yy = -.13 + .035 * abs(sin(t * 22)); rz = sin(t * 13) * .16; bx = -1.12; ga = 1; al = .45 + .3 * sin(t * 30); ar = .45 - .3 * sin(t * 30); az = .25; kl = kr = 1.75 + .25 * sin(t * 20); ez = 1.08; hiz = 40; kh = 40; y.hal('saskin').bak(0, .5);
        if ((M.iz -= dt) < 0) { M.iz = .045; toz(d, -.7, 2, .34); }
      } else if (st === 'acik' && d.sapli) { // baş aşağı karda: ayaklar havada çırpınır, sonunda "pop"
        var u = yum(.84, .97, q); ax = 2.92 * (1 - u); yy = .22 * (1 - u) + sin(PI * u) * .8; rz = sin(t * 8) * .16 * (1 - u); ry = sin(t * 5) * .25 * (1 - u); ez = 1 + .07 * sin(t * 17) * (1 - u); al = sin(t * 19) * 1.15 * (1 - u); ar = -al; az = .45 * (1 - u); kl = kr = 1.3 + .5 * sin(t * 15); yg = min(1.12, t * 14) * (1 - yum(.88, 1, q)); hiz = u > 0 ? 60 : 34; kh = 40; ga = u; y.hal('saskin').kirp(.95 * (1 - u));
        if (u > .1 && !M.pop) { M.pop = 1; M.kc = 1; M.kt = 2.2; toz(d, 0, 10, .6); SAVAS.ses('zipla', { guc: .5, hiz: 1.3 }); }
      } else if (st === 'sersem') { ax = -.36 + .06 * cos(t * 6); yy = -.07; rz = sin(t * 6) * .18; bx = .15 + .1 * sin(t * 6 - 1); al = -.45 + .25 * sin(t * 9); ar = -.45 - .25 * sin(t * 9); az = .35; kl = kr = .9 + .2 * sin(t * 6); y.hal('sersem'); }
      else if (bz) { ez = .96 + .08 * abs(sin(t * 10)); if (d.puf) { rz = sin(t * 9) * .10; kl = 2.05 + .5 * sin(t * 15); kr = .7; ga = .8; bx = -.12; M.kt = 0; y.hal('sevinc').kas(.9); } else { ga = 1; al = .6; ar = -.6; kl = kr = 1.8; y.hal('saskin'); } hiz = 30; kh = 40; }
      else if (st === 'dogus') { yy = -1.3 * (1 - yum(0, .5, q)) + .35 * sin(PI * kis((q - .35) / .65, 0, 1)); ry = (1 - yum(0, .9, q)) * 5; kl = kr = 1.5; hiz = 40; y.hal('mutlu'); }
      else { // buz pateni: bir o yana bir bu yana süzülür, iten ayak arkaya açılır; dururken sallanıp kanadını siler
        var h = min(1, M.h), it = 1 - h; rz = -s * (.24 * h + .05 * it); ry = s * .38 * h; ax = .24 * h; bx = -.16 * h; yy = .05 * abs(s) * h; ez = 1 + .025 * sin(M.f * 2) + .05 * (abs(s) - .5) * h; al = max(0, s) * 1.0 * h; ar = max(0, -s) * 1.0 * h; az = 0; kl = .5 + .65 * h + .30 * s * h; kr = .5 + .65 * h - .30 * s * h; kx = .5 * h; y.hal('dur').bak(sin(M.f * .4) * .45 * it, .05);
        if (h > .5 && (M.iz -= dt) < 0) { M.iz = .3; toz(d, -.3, 1, .2); }
      }
      if (st !== 'acik') { if (M.sap) { M.kt = 1.6; toz(d, 0, 8, .5); } M.sap = 0; M.pop = 0; } else M.sap = d.sapli && !M.pop ? 1 : 0;   // güçlü vuruş kardan erken fırlatırsa
      M.ax = yak(M.ax, ax, hiz, dt); M.y = yak(M.y, yy, hiz * 1.4, dt); M.ez = yak(M.ez, ez, 22, dt); M.rz = yak(M.rz, rz, 18, dt); M.ry = yak(M.ry, ry, 18, dt); M.bx = yak(M.bx, bx, 18, dt); M.g = yak(M.g, ga, 20, dt); M.al = yak(M.al, al, 34, dt); M.ar = yak(M.ar, ar, 34, dt); M.az = yak(M.az, az, 20, dt); M.kl = yak(M.kl, kl, kh, dt); M.kr = yak(M.kr, kr, kh, dt); M.kx = yak(M.kx, kx, 14, dt); M.yg = yak(M.yg, yg, 26, dt); M.kc = yak(M.kc, M.kt > 0 ? 1 : 0, 10, dt);
      var w = 1 / Math.sqrt(max(.4, M.ez)); p.kok.rotation.set(M.ax, M.ry, M.rz); p.kok.position.y = .5 + M.y; p.kok.scale.set(w, M.ez, w); p.bas.rotation.set(M.bx, 0, -M.rz * .45); p.gaga.rotation.x = M.g * .55;
      M.ba = yak(M.ba, d.sapli && st === 'acik' && q < .9 ? 1 : 0, 20, dt); var ab = 1 + .55 * M.ba; p.ayakL.scale.setScalar(ab); p.ayakR.scale.setScalar(ab); p.ayakL.rotation.set(M.al, 0, M.az); p.ayakR.rotation.set(M.ar, 0, -M.az); p.kanatL.rotation.set(M.kx, 0, M.kl); p.kanatR.rotation.set(M.kx, 0, -M.kr);
      M.ks = yak(M.ks || 0, st === 'acik' || st === 'saldiri' || bz ? 1 : .15 + .35 * (.5 + .5 * sin(M.f * .5)), 14, dt); [p.kasimL, p.kasimR].forEach(function (a, i) { a.position.y = a.userData.ilk.y + M.ks * .035; a.rotation.z = (i ? 1 : -1) * M.ks * .12; });
      p.yigin.visible = M.yg > .02; p.yigin.scale.setScalar(max(.001, M.yg)); p.yigin.position.y = -(d.ucusY || 0); p.kanatL.scale.setScalar(bz && d.puf ? 1.3 : 1); p.tutam.scale.setScalar(max(.05, 1 - M.kc)); p.karcik.scale.setScalar(max(.001, M.kc));
    },
    saldirilar: [{
      ad: 'kay', menzil: [0, 6.5], uyari: .95, sure: SURE, acik: 1.75, bekle: 2.2, kilit: .74, isaret: { tur: 'cizgi', boy: BOY, en: 1.15 }, ses: 'y_paten',
      basla: function (d) { d.sapli = false; d.M.pop = 0; d.M.iz = 0; },
      yap: function (d, p, dt) { // hızla başlar, hiç yavaşlamaz; duvara değerse orada saplanır
        if (d.ilk) SAVAS.ses('savur', { guc: .5, hiz: .8 }); var h = BOY / SURE * dt; d.x += sin(d.yon) * h; d.z += cos(d.yon) * h; if (SAVAS.it(d, d.r) && p > .12) d.erken = true;
        if (!d.vurdu) d.vurdu = d.vurKutu({ bicim: { tur: 'daire', x: d.x + sin(d.yon) * .3, z: d.z + cos(d.yon) * .3, r: .5 }, guc: 1, itme: 1 }) > 0;
      },
      acikta: function (d) { if (d.sapli) return; d.sapli = d.sabit = true; toz(d, .1, 14, .8); SAVAS.ses('carp', { guc: .6, hiz: .9 }); },
      bitir: function (d) { d.sapli = d.sabit = false; }
    }],
    /* yoldaşın dokunuşu canını azaltır ama kayışı ve kara saplanışı kesmez */
    vuruldu: function (d, o) { if (o.yoldas && (d.durum === 'saldiri' || d.sapli)) { d.can = max(min(d.can, d.canMax * .15), d.can - o.guc); return false; } },
    yenildi: function (d) { d.sapli = d.sabit = false; },
    dost: { hal: 'ziplar' }
  });
})();
