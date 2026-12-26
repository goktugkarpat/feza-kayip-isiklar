/* AYNA TAVUS (kaf, yakın, orta): kuyruğunu açınca yedi tüyü ayna olur. ÖNDEN vuruş seker ve küçük ışık geri gelir; arkasından ya da ışığı ona geri yollayarak vurulur.
   Sonra kuyruğu ağır gelir, öne kapaklanır (zayıf an). Sahibi: y_kaf. */
(function () {
  'use strict'; if (!window.DUSMAN || !window.KUKLA) return;
  var S = SEKIL, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, max = Math.max, min = Math.min, kis = MV.kis, yum = MV.yum, yak = MV.yak, N = 7, P = { x: 0, y: 0, z: 0 }, FX = { n: 1, boy: .2, renk: '#cfa6ff' }, FA = { n: 6, boy: .6, renk: '#dff8ff' };
  var YEDI = ['#ff6f86', '#ffa040', '#ffdc4a', '#5fdc86', '#48c4ff', '#7f8cff', '#dd78ff'], KY = .52, KZ = -.26;
  /* tüyün kendi rengi + açılınca gümüş ayna (uAyna) + aynanın üstünden kayan ışık (uBt) + tek parıltı (uFlas) */
  var AYNA = 'if(id>9.5&&id<10.5){ float tk=fract(u.y*13.-abs(u.x)*1.5); c=mix(c,c*vec3(.84,.78,.90),smoothstep(.55,.80,tk)*.55); c=mix(c,min(c*1.12+.05,1.),(1.-smoothstep(.10,.35,tk))*.5); } if(id>9.5&&id<10.5&&p.z<-.15){ vec3 gm=mix(vec3(.60,.80,.96),vec3(.95,1.,1.),smoothstep(.45,1.7,p.y)); c=mix(c,gm*.55+c*.45,uAyna*.75); }' +
    'if(id>10.5&&id<11.5&&c.b>.6){ vec2 aq=vec2(p.x,p.y-1.42)/.25; float al=length(aq); vec3 gk=mix(vec3(.42,.66,.95),vec3(.86,.98,1.),smoothstep(-1.,.8,aq.y+aq.x*.35)); float kay=fract(uBt*1.1)*4.-2., se=aq.x*.7+aq.y*.7; float cz=(1.-smoothstep(.16,.20,abs(se-kay)))+(1.-smoothstep(.05,.08,abs(se-kay-.38))); c=mix(gk,vec3(1.),clamp(cz,0.,1.)*(.35+.65*uAyna)); c=mix(c,vec3(1.),1.-ks(.20,length(aq-vec2(-.36,.42)))); duz=.85; }' +
    'if(id>9.5&&id<11.5&&p.z<-.15) c=mix(c,vec3(1.,1.,.94),uFlas*.75);';
  var SIS = 'if(id<11.5||id>12.5){ float bs=smoothstep(.70,.02,p.y+gr(vec2(p.x*3.+p.z*2.,p.y*2.-uBt))*.34); c=mix(c,c*vec3(.70,.52,.96)+vec3(.07,.02,.13),uBuyu*bs*.55); vec2 pq=vec2(atan(p.x,p.z)*4.,p.y*9.-uBt*.7), pf=fract(pq)-.5; float ph=hs(floor(pq)); c=mix(c,vec3(.93,.80,1.),uBuyu*step(.74,ph)*(1.-smoothstep(.03,.20,length(pf)))*max(0.,sin(uBt*6.+ph*40.))*.9); }';
  function parcalar() {
    var L = [
      { ad: 'kok', mil: [0, .36, 0] },
      { ad: 'govde', ust: 'kok', mil: [0, .42, 0], g: [{ tur: 'tuy', g: S.hamur([{ top: [0, .56, -.03], r: [.37, .33, .40], renk: '#3f62e6' }, { top: [0, .58, .17], r: [.29, .28, .24], renk: '#46c8ee' }, { top: [0, .60, -.34], r: [.20, .17, .18], renk: '#5a46cc' }], { k: .16, n: 11, gecis: .5 }) }] },
      { ad: 'boyun', ust: 'govde', mil: [0, .72, .14], g: [{ tur: 'boya', g: S.hamur([{ kap: [[0, .66, .14], [0, 1.02, .20]], r0: .19, r1: .15, renk: '#35b0ea' }], { k: .1, n: 8 }) }, { g: S.halka(.185, .045, { kes: 5, seg: 12 }), konum: [0, .80, .155], donme: [PI / 2 + .12, 0, 0], renk: '#ffcf3e', tur: 'metal', cizgi: .7 }] },
      { ad: 'bas', ust: 'boyun', mil: [0, 1.02, .19], yay: { uc: [0, .45, 0], sert: 150, sonum: 9, guc: .45 }, g: [
        { tur: 'parlak', g: S.hamur([{ top: [0, 1.22, .20], r: [.34, .30, .31], renk: '#3f8cf2' }, { top: [.15, 1.17, .34], r: [.18, .17, .15], cift: true, renk: '#eafcff', k: .10 }], { k: .14, n: 12, gecis: .25 }) },
        { g: S.koni(.105, .23, { kes: 8, seg: 5, egri: .7, uc: .3 }), konum: [0, 1.125, .46], donme: [PI / 2 - .15, 0, 0], renk: ['#ff9a2e', '#ffcf4a'], tur: 'parlak' }] },
      { ad: 'cene', ust: 'bas', mil: [0, 1.09, .47], g: { g: S.koni(.075, .14, { kes: 6, seg: 3, uc: .4 }), konum: [0, 1.075, .46], donme: [PI / 2 + .12, 0, 0], renk: '#f07a24', tur: 'parlak', cizgi: .8 } },
      { ad: 'ibik', ust: 'bas', mil: [0, 1.48, .16], yay: { uc: [0, .35, 0], sert: 55, sonum: 4, guc: 1.6, sallan: .07 }, g: [] },
      { ad: 'kanat', cift: true, ust: 'govde', mil: [.31, .68, .02], yay: { uc: [.2, -.3, -.1], sert: 90, sonum: 7, guc: 1 }, g: [{ tur: 'tuy', g: S.hamur([{ top: [.37, .54, -.06], r: [.085, .20, .22], don: [.5, 0, .22], renk: '#6a4be0' }, { top: [.40, .40, -.17], r: [.06, .13, .12], don: [.6, 0, .2], renk: '#ff9ad8' }], { k: .08, n: 8, gecis: .3 }) }] },
      { ad: 'ayak', cift: true, ust: 'kok', mil: [.15, .32, 0], g: { tur: 'parlak', g: S.hamur([{ kap: [[.15, .32, 0], [.16, .07, .02]], r0: .05, r1: .045, renk: '#ffa63a' }, { kap: [[.16, .05, 0], [.10, .045, .17]], r0: .05, r1: .045, renk: '#ff9a2e' }, { kap: [[.16, .05, 0], [.23, .045, .16]], r0: .05, r1: .045, renk: '#ff9a2e' }], { k: .04, n: 8 }) } },
      { ad: 'kuy', ust: 'govde', mil: [0, KY, KZ] }
    ], ib = L[5].g; [[-.45, .22], [0, .30], [.45, .22]].forEach(function (a, i) { var x = sin(a[0]) * a[1], y = 1.46 + cos(a[0]) * a[1]; ib.push({ g: S.boru([[0, 1.44, .16], [x * .6, (1.46 + y) / 2, .15], [x, y, .14]], .022, .018, { kes: 4, seg: 3 }), renk: '#2a4cc0', cizgi: .5 }, { g: S.top(.075, { seg: 8 }), konum: [x, y + .04, .14], renk: ['#ff7fc8', '#ffd24a', '#7df0c8'][i], tur: 'parlak', cizgi: .8 }); });
    for (var i = 0; i < N; i++) { var z = KZ - .012 * (3 - abs(i - 3)); // her tüy yukarı bakar kurulur; açı kemiğinden gelir
      L.push({ ad: 'tel' + i, ust: 'kuy', mil: [0, KY, KZ], yay: { uc: [0, .95, 0], sert: 85, sonum: 6, guc: .8 }, g: [{ g: S.yaprak(.50, 1.10, -.10, { seg: 6, kes: 5, kalin: .08, uc: 1.7 }), konum: [0, KY, z], renk: ['#2a5fd0', YEDI[i], YEDI[i]], tur: 'yaprak', cizgi: .8 },
        { g: S.top(.25, { seg: MV.pc ? 14 : 10, z: .16 }), konum: [0, 1.42, z + .01], renk: '#cfefff', tur: 'duz', cizgi: 0 }, { g: S.halka(.25, .042, { kes: 4, seg: MV.pc ? 16 : 11 }), konum: [0, 1.42, z + .01], renk: ['#ffb52e', '#ffe27a'], tur: 'parlak', cizgi: .8 }] }); }
    return L;
  }
  function yer(d, y, ile) { P.x = d.x + sin(d.yon) * (ile || 0); P.y = (d.y || 0) + y; P.z = d.z + cos(d.yon) * (ile || 0); return P; }
  function isik(d, yon) { // küçük ışık: yavaş, kılıçla geri yollanabilir
    d.T.isT = ZAMAN.t + .75; d.T.fl = 1; var s = d.olcek || 1; SAVAS.mermi({ kaynak: d, x: d.x + sin(yon) * .75 * s, z: d.z + cos(yon) * .75 * s, y: 1, yon: yon, hiz: 4.6, r: .26, guc: 1, itme: .6, omur: 2, gorunus: 'isik', renk: '#fff0a0', geriVurulur: true }); SAVAS.ses('sek', { guc: .45, hiz: 1.35, ara: .1 });
  }
  function onden(d, o) { return abs(SAVAS.sar(o.yon + PI - d.yon)) < 1.75; }
  DUSMAN.tanim('aynakus', {
    can: 96, hiz: 2.1, r: .58, boy: 1.6, agir: .35, sinif: 'yakin', mesafe: 1.9, renkPuf: '#cfa6ff', renkVur: '#bff0ff', parca: 'yaprak', parcaRenk: '#48c4ff', tacY: 1.02, dost: { hal: 'el' },
    kur: function (d) {
      d.kk = KUKLA.kur({ ad: 'dus_aynakus', kontur: 3, u: { uBuyu: { value: 1 }, uBt: { value: 0 }, uAyna: { value: 0 }, uFlas: { value: 0 } }, desen: AYNA + SIS, parcalar: parcalar,
        yuz: { ust: 'bas', goz: [[.150, 1.245, .455], .145], egim: .32, acik: .26, tur: 'saf', iris: '#8a4fe0', irisBoy: .74, ten: '#7fc0fa', kas: false, yanak: [[.25, 1.10, .42], .09] } });
      d.grup.add(d.kk.grup); d.T = {};
      d.sekti = function () { var T = d.T; T.fl = 1; T.geri = .16; if (window.EFEKT) EFEKT.kivilcim(yer(d, 1.1, .5), FA); if (ZAMAN.t > (T.isT || 0) && window.OYUNCU) isik(d, Math.atan2(OYUNCU.x - d.x, OYUNCU.z - d.z)); };
    },
    kapali: function (d, o) { if (d.durum !== 'saldiri' || !onden(d, o)) return false; if (o.geriVurus) { d.erken = true; return false; } return true; }, // kendi ışığı geri gelince şaşırır, kuyruğu düşer
    basla: function (d) { d.kk.sifirla(); var T = d.T; T.f = d.rnd() * 6; T.ac = 0; T.kx = -2.0; T.ax = T.y = T.rz = T.bx = T.by = T.ry = T.kn = T.ce = T.fl = T.geri = 0; T.ez = 1; T.isT = 0; T.pir = .3; d.kapaliMi = false; d.kk.u.uBuyu.value = 1; d.kk.u.uAyna.value = 0; },
    yenildi: function (d) { if (window.EFEKT) for (var i = 0; i < 5; i++) EFEKT.kivilcim(yer(d, .3 + i * .25, (i % 2 - .5) * .7), FX); d.kapaliMi = false; },
    canlan: function (d, dt) {
      var T = d.T, k = d.kk, p = k.p, y = k.yuz, u = k.u, h = d.durum, q = d.p || 0, t = d.t || 0, bz = h === 'yenildi', hz = kis(d.hizO || 0, 0, 1.2), ac = .10, kx = -1.95, ax = 0, yy = 0, ez = 1, rz = 0, bx = 0, by = 0, kn = .1, ce = 0, hiz = 12, ayna = 0, hx = 0, aL = 0, aR = 0, i, a, el = 0;
      u.uBt.value = (u.uBt.value + dt * .5) % 50; u.uBuyu.value = yak(u.uBuyu.value, bz ? 0 : 1, 6, dt); T.pir -= dt; if (T.pir < 0 && !bz) { T.pir = .5 + d.rnd() * .5; if (window.EFEKT) EFEKT.kivilcim(yer(d, .3 + d.rnd() * .8, d.rnd() - .5), FX); }
      T.f += dt * (2.4 + 8.5 * hz); var s = sin(T.f); y.hal('dur').bak(0, 0);
      if (h === 'uyari') { // çömelir, kuyruğu titreye titreye kalkar, fırt diye açılır
        a = yum(0, .5, q); var b = yum(.62, .92, q); ez = 1 - .20 * a + .32 * b; ac = .10 + .10 * a + .80 * b; kx = -1.95 + 1.0 * a + .85 * b; bx = .35 * a - .5 * b; rz = sin(t * 34) * .05 * a * (1 - b); kn = .1 + .5 * a; hiz = 18; ayna = b; y.hal(b > .4 ? 'mutlu' : 'dur').agiz(0); ce = b * .5;
      } else if (h === 'saldiri') { // gururlu salınış; sonlara doğru kuyruk ağırlaşır, titrer
        a = yum(.72, 1, q); ac = 1; kx = -.10 + .42 * a; ayna = 1; bx = -.32 + .3 * a; ax = -.10 + .22 * a; ez = 1.05 - .1 * a; rz = sin(t * 5.2) * .07 + sin(t * 36) * .06 * a; aL = max(0, sin(t * 7)) * .6 * (1 - a); aR = max(0, -sin(t * 7)) * .6 * (1 - a); yy = abs(sin(t * 7)) * .05; kn = .2 + .9 * a * abs(sin(t * 22)); hiz = 16; if (a > .25) y.hal('saskin').bak(0, .7); else y.hal('mutlu').agiz(0); ce = .35 + .4 * a;
        if (T.geri > 0) { T.geri -= dt; bx += .35; ez = .9; }
      } else if (h === 'acik') { // güm: yüzüstü, kuyruk önce başının üstünden devrilir sonra yayılıp kalır; ayaklar çırpınır
        a = yum(0, .10, q); var c = yum(.86, 1, q), e = yum(.14, .30, q); ax = 1.42 * a * (1 - c); yy = -.12 * a * (1 - c) + .12 * sin(PI * kis(q / .16, 0, 1)); kx = .75 * a * (1 - e) - 1.62 * e - .4 * c; ac = (1 - .30 * e) * (1 - c) + .1 * c; bx = (-.95 + .1 * sin(t * 7)) * a * (1 - c); hx = -.75 * a * (1 - c); by = sin(t * 5) * .22 * (1 - c); aL = sin(t * 19) * .8 * (1 - c); aR = -aL; kn = .9 + .35 * sin(t * 13); ez = 1 - .12 * sin(PI * kis(q / .2, 0, 1)); hiz = 24; ce = .8 * (1 - c); y.hal('saskin').agiz(0).bak(sin(t * 5) * .7, .25); if (q > .3 && q < .8) y.sersem(1).saskin(0);
      } else if (h === 'sersem') { rz = sin(t * 6) * .2; ax = cos(t * 6) * .14; ac = .35; kn = .5; ce = .5; y.hal(d.sersemSn > .4 ? 'sersem' : 'saskin'); }
      else if (bz) { el = d.puf ? 1 : 0; ac = d.puf ? .8 : .3; kx = d.puf ? -.25 : -1.4; ez = 1 + .07 * sin(t * 13); rz = sin(t * 9) * .08; bx = -.12; ce = .8; y.hal(d.puf ? 'sevinc' : 'saskin').agiz(0); }
      else if (h === 'dogus') { ac = .7 * sin(PI * q); kx = -1.95 + 1.4 * sin(PI * q); yy = .25 * sin(PI * q); y.hal('saskin'); }
      else { yy = abs(s) * .09 * hz; rz = s * (.10 * hz + .02); aL = cos(T.f) * .8 * hz; aR = -aL; bx = -.08 + .16 * sin(T.f * 2) * hz; ac = .13 + .05 * sin(T.f * .7); kn = .1 + .1 * abs(s) * hz; if (hz < .3 && sin(d.omur * .8) > .6) { by = .9 * sin(d.omur * 2.4); bx = .3; y.hal('mutlu').agiz(0); } else y.bak(sin(d.omur * 1.1) * .4, 0); }   // dururken dönüp kuyruğuna hayran hayran bakar
      T.ac = yak(T.ac, ac, h === 'uyari' || h === 'saldiri' ? 22 : 12, dt); T.kx = yak(T.kx, kx, hiz, dt); T.ax = yak(T.ax, ax, hiz, dt); T.y = yak(T.y, yy, 20, dt); T.ez = yak(T.ez, ez, 18, dt); T.rz = yak(T.rz, rz, 16, dt); T.bx = yak(T.bx, bx, 15, dt); T.by = yak(T.by, by, 9, dt); T.kn = yak(T.kn, kn, 16, dt); T.ce = yak(T.ce, ce, 16, dt); T.fl = max(0, T.fl - dt * 4); u.uAyna.value = yak(u.uAyna.value, ayna, 12, dt); u.uFlas.value = T.fl * T.fl;
      var w = 1 / Math.sqrt(max(.4, T.ez)); p.kok.position.y = .36 + T.y; p.kok.rotation.set(T.ax, 0, T.rz); p.kok.scale.set(w, T.ez, w); p.boyun.rotation.set(T.bx, T.by, 0); T.hx = yak(T.hx || 0, hx, 18, dt); p.bas.rotation.set(T.hx - T.bx * .55 * (h === 'acik' ? 0 : 1), T.by * .5, -T.rz * .8); p.cene.rotation.x = T.ce * .55;
      p.ayakL.rotation.x = aL; p.ayakR.rotation.x = aR; p.kanatL.rotation.set(0, 0, T.kn); if (el) p.kanatR.rotation.set(0, 0, -2.3 - sin(t * 15) * .4); else p.kanatR.rotation.set(0, 0, -T.kn);
      p.kuy.rotation.x = T.kx; for (i = 0; i < N; i++) { a = (i - 3) / 3; p['tel' + i].rotation.z = -a * 1.62 * T.ac; a = .74 + .40 * T.ac; p['tel' + i].scale.set(a, a, 1); }
    },
    saldirilar: [{
      ad: 'ayna', menzil: [0, 4.2], uyari: .8, sure: 2.5, acik: 1.8, bekle: 1.5, isaret: { tur: 'yay', r: 2.1, aci: 2.4 }, ses: 'uyari', kilit: .9,
      basla: function (d) { d.kapaliMi = false; },
      yap: function (d, p, dt) {
        if (d.ilk) { d.kapaliMi = true; d.T.fl = 1; d.T.at = 0; d.T.isT = 0; SAVAS.ses('sek', { guc: .6, hiz: .9 }); if (window.EFEKT) EFEKT.kivilcim(yer(d, 1.5, 0), FA); d.vurdu = d.vurKutu({ bicim: { tur: 'yay', x: d.x, z: d.z, r: 1.95, yon: d.yon, aci: 2.2 }, itme: 1.6 }) > 0; } // açılırken esintisi iter
        d.don(d.hedef.yon, 1.5); if (d.hedef.uzaklik > 1.7) d.ileri(.9, dt);
        if (d.T.at < 1 && p > .34) { d.T.at = 1; d.T.fl = .6; } if (d.T.at < 2 && p > .46) { d.T.at = 2; if (ZAMAN.t > d.T.isT) isik(d, d.yon); }
      },
      acikta: function (d, p) { if (d.kapaliMi) { d.kapaliMi = false; SAVAS.ses('carp', { guc: .6 }); if (window.EFEKT) EFEKT.toz(yer(d, 0, .5), { n: 8, boy: .7 }); } },
      bitir: function (d) { d.kapaliMi = false; }
    }]
  });
})();
