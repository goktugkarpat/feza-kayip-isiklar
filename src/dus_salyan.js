/* ŞATOLU SALYANGOZ (batik, yakın, orta). Kabuğu minik kale. Kabuğuna girer, tahta köprüsünü kapatır (vuruş seker) → "bö!" diye fırlayıp boynuzlarıyla dokunur → boynu uzamış, şaşkın bakakalır (şimdi vur!). Sahibi: y_batik. Düzen: dus_mantik.js */
(function () {
  'use strict';
  var S = window.SEKIL, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, max = Math.max, min = Math.min, kis = MV.kis, yum = MV.yum, yak = MV.yak, P = { x: 0, y: 0, z: 0 };
  /* ayaktan yükselen hafif mor sis + içinde göz kırpan pırıltılar */
  var SIS = 'float bs=smoothstep(.74,.04,p.y+gr(vec2(p.x*3.+p.z*2.,p.y*2.-uBt))*.36)*uBuyu; c=mix(c,c*vec3(.60,.44,.92)+vec3(.13,.05,.24),bs*.78); vec2 sq=vec2(p.x*7.+p.z*4.,p.y*7.-uBt*1.5), sh=floor(sq); float sr=hs(sh); c=mix(c,vec3(.93,.80,1.),step(.80,sr)*(1.-smoothstep(.05,.24,length(fract(sq)-.5)))*(.5+.5*sin(uBt*9.+sr*60.))*uBuyu*smoothstep(1.15,.3,p.y)*.9);';
  /* kabuğun çevresinde dönerek yükselen sedef yol + kulede sıcak ışıklı pencereler */
  var KABUK = 'if(id>10.5&&id<11.5&&p.z<.76){ duz=.12; isl=.6; float an=atan(p.x,p.z)/6.28318, h=(p.y-.10)*3.1+an, f=abs(fract(h)-.5); c=mix(R(255.,240.,220.),R(126.,152.,240.),1.-ks(.25,f)); c=mix(c,R(84.,92.,190.),(1.-ks(.035,abs(f-.25)))*.75); c=mix(c,min(c*1.2+.04,1.),smoothstep(.5,.7,gr(p.xy*3.+p.z*2.))*.5); if(p.z>.2){ float kp=length(vec2(p.x,max(p.y-.44,0.))); c=mix(c,mix(R(150.,112.,190.),R(196.,150.,214.),smoothstep(.2,.8,p.y)),1.-ks(.31,kp)); } }' +
    'if(id>3.5&&id<4.5&&p.y>1.02&&p.y<1.40){ vec2 q=vec2(atan(p.x,p.z+.08),p.y-1.20); q.x=(abs(fract(q.x/2.0944+.5)-.5)*2.0944)*.24; float e=length(vec2(q.x,max(q.y,0.)))-.062; e=max(e,-.085-q.y); c=mix(c,R(120.,84.,140.),1.-ks(.022,e)); float w=1.-ks(0.,e); c=mix(c,R(255.,214.,110.),w); duz=max(duz,w); }';
  function kabukGeo() { // döndürülmüş gövde, sarmal boğumlu
    var g = S.tombul([[.0, .12], [.46, .13], [.67, .30], [.70, .48], [.62, .70], [.50, .86], [.47, .93], [0, .93]], MV.pc ? 26 : 16), p = g.attributes.position;
    for (var i = 0; i < p.count; i++) { var x = p.getX(i), y = p.getY(i), z = p.getZ(i), h = (y - .10) * 3.1 + Math.atan2(x, z) / (2 * PI), k = 1 + .045 * cos(h * 2 * PI) * yum(.14, .3, y) * (1 - yum(.78, .92, y)); p.setX(i, x * k); p.setZ(i, z * k); }
    g.computeVertexNormals(); return g;
  }
  function parcalar() {
    var i, dis = [], n = MV.pc ? 8 : 7; for (i = 0; i < n; i++) { var a = (i + .5) / n * 2 * PI; dis.push({ g: S.kutu(.17, .17, .11, .03, { seg: 0 }), konum: [sin(a) * .455, 1.0, cos(a) * .455 - .04], donme: [0, a, 0], renk: ['#ffe6d2', '#fff6ea'], tur: 'tas', cizgi: .7 }); }
    return [
      { ad: 'kok', mil: [0, 0, 0] },
      { ad: 'ayak', ust: 'kok', mil: [0, .02, 0], g: { tur: 'parlak', g: S.hamur([{ kap: [[0, .11, -.55], [0, .13, .62]], r0: .16, r1: .27, renk: '#7fdcb4' }, { top: [0, .10, .30], r: [.46, .11, .50], renk: '#8fe6c0' }, { top: [0, .09, -.80], r: [.13, .08, .22], renk: '#6bcfa6' }, { boya: [0, .0, 0], r: [.9, .075, 1.2], renk: '#ffe9c2', sert: .5 }], { k: .16, n: MV.pc ? 14 : 10, gecis: .5 }) } },
      { ad: 'kabuk', ust: 'kok', mil: [0, .12, -.10], g: [{ g: kabukGeo(), konum: [0, 0, -.10], tur: 'duz', renk: '#ffffff' }].concat(dis.map(function (d) { d.konum[2] -= .06; return d; }), [
        { g: S.halka(.33, .065, { kes: 6, seg: 12, yay: PI }), konum: [0, .44, .53], donme: [-.10, 0, 0], renk: '#fff0dc', tur: 'tas' }]) },
      { ad: 'kule', ust: 'kabuk', mil: [0, .92, -.10], yay: { uc: [0, .7, 0], sert: 150, sonum: 7, guc: .55 }, g: [
        { g: S.tombul([[.235, .90], [.215, 1.10], [.215, 1.38], [.27, 1.42], [.27, 1.48], [0, 1.48]], 12, { keskin: true }), konum: [0, 0, -.10], renk: ['#f3d8cf', '#fff6ea'], tur: 'tas' },
        { g: S.koni(.35, .50, { kes: MV.pc ? 18 : 12, seg: 4, uc: .05, karin: -.10 }), konum: [0, 1.46, -.10], renk: ['#f0604f', '#ff9a80'], tur: 'parlak' }] },
      { ad: 'kulecik', cift: true, ust: 'kabuk', mil: [.47, .72, -.30], yay: { uc: [.05, .5, 0], sert: 130, sonum: 7, guc: .5 }, g: [
        { g: S.tombul([[.10, .56], [.135, .72], [.125, 1.06], [.155, 1.10], [0, 1.12]], 9, { keskin: true }), konum: [.49, 0, -.32], renk: ['#f3d8cf', '#fff6ea'], tur: 'tas', cizgi: .8 }, { g: S.koni(.195, .32, { kes: 9, seg: 3, uc: .06 }), konum: [.49, 1.10, -.32], renk: ['#f0604f', '#ff9a80'], tur: 'parlak', cizgi: .8 }] },
      { ad: 'bayrak', ust: 'kule', mil: [0, 1.92, -.10], yay: { uc: [.3, 0, 0], sert: 50, sonum: 4, guc: 1.4, sallan: .22, hiz: 5 }, g: [{ g: S.boru([[0, 1.90, -.10], [0, 2.22, -.10]], .018, .016, { kes: 5, seg: 2 }), renk: '#8a5a3a', cizgi: .5 }, { g: S.kutu(.26, .15, .03, .012, { seg: 1 }), konum: [.14, 2.13, -.10], renk: ['#ffc53a', '#ffe27a'], cizgi: .7 }] },
      { ad: 'kapi', ust: 'kabuk', mil: [0, .16, .67], g: [{ g: S.kutu(.62, .68, .075, .035, { seg: MV.pc ? 1 : 0, bom: .3 }), konum: [0, .50, .70], renk: ['#b06a3e', '#d99a5e'], tur: 'tahta' }, { g: S.kutu(.66, .07, .11, .03, { seg: 0 }), konum: [0, .32, .70], renk: '#ffce6a', tur: 'metal', cizgi: .6 }, { g: S.kutu(.66, .07, .11, .03, { seg: 0 }), konum: [0, .68, .70], renk: '#ffce6a', tur: 'metal', cizgi: .6 }] },
      { ad: 'boyun', ust: 'kok', mil: [0, .28, .42], g: { tur: 'parlak', g: S.hamur([{ kap: [[0, .26, .40], [0, .56, .82]], r0: .21, r1: .20, renk: '#8fe6c0' }, { kap: [[0, .20, .62], [0, .50, .94]], r0: .13, r1: .12, renk: '#ffeecb' }], { k: .08, n: MV.pc ? 9 : 7 }) } },
      { ad: 'bas', ust: 'kok', mil: [0, .58, .80], g: { tur: 'parlak', g: S.hamur([{ top: [0, .74, .88], r: [.36, .31, .32], renk: '#93e9c4' }, { top: [0, .64, 1.06], r: [.27, .19, .19], renk: '#fff2d6' }], { k: .16, n: MV.pc ? 13 : 11, gecis: .5 }) } },
      { ad: 'boynuz', cift: true, ust: 'bas', mil: [.15, .98, .80], yay: { uc: [.14, .42, .0], sert: 70, sonum: 5, guc: 1.25, sallan: .08, hiz: 2.4 }, g: [{ g: S.boru([[.14, .94, .80], [.20, 1.16, .80], [.29, 1.34, .84]], .055, .045, { kes: 6, seg: 5 }), renk: ['#7fdcb4', '#a5f0d0'], tur: 'parlak', cizgi: .8 }, { g: S.top(.115, { seg: MV.pc ? 14 : 9 }), konum: [.30, 1.40, .85], renk: ['#ff7f6e', '#ffb09a'], tur: 'parlak', cizgi: .9 }] },
      { ad: 'el', cift: true, ust: 'boyun', mil: [.18, .42, .72], yay: { uc: [.2, -.05, .05], sert: 90, guc: 1.1 }, g: { tur: 'parlak', g: S.boru([[.15, .42, .72], [.27, .38, .80], [.37, .40, .86]], .06, .085, { kes: 7, seg: 4, uc: .2 }), renk: ['#7fdcb4', '#a5f0d0'], cizgi: .8 } }
    ];
  }
  function kapaliMi(d) { return d.durum === 'uyari' && d.p > .16; }
  DUSMAN.tanim('salyan', {
    can: 56, hiz: 1.75, r: .68, boy: 1.75, agir: .45, sinif: 'yakin', mesafe: 1.7, puan: 2, renkVur: '#b8ffe0', renkPuf: '#c9a0ff', tacY: 1.22,
    kur: function (d) {
      d.kk = KUKLA.kur({ ad: 'dus_salyan', kontur: 3, u: { uBuyu: { value: 1 }, uBt: { value: 0 } }, desen: KABUK + SIS, parcalar: parcalar, nefesKemik: 'bas',
        yuz: { ust: 'bas', goz: [[.185, .87, 1.08], .185], egim: .52, acik: .22, ag: [0, .665, 1.235], agEn: .13, agEgim: .35, tur: 'saf', iris: '#7a4fd0', irisBoy: .72, ten: '#93e9c4', kasRenk: '#3f9a7c', kasKalin: .68, kasEn: .75, kasYuk: .1, yanak: [[.29, .69, 1.06], .11], gulus: .5 } });
      d.grup.add(d.kk.grup);
    },
    basla: function (d) { d.kk.sifirla(); d.M = { f: d.rnd() * 6, h: 0, ic: 0, uz: 0, y: 0, ez: 1, rz: 0, rx: 0, kp: 1, sv: 0, bb: 0, by: 0, sek: 0, sekV: 0, pt: 0 }; d.sayi = 0; d.kk.u.uBuyu.value = 1; d.sekti = function () { d.M.sekV += 9 * (d.rnd() < .5 ? -1 : 1); }; },
    kapali: function (d) { return kapaliMi(d); },
    /* üç vuruş yiyince hemen kabuğuna kaçar: durmadan vurmak yerine beklemeyi öğretir */
    vuruldu: function (d) { if (d.durum === 'gez' && ++d.sayi >= 3) { d.sayi = 0; d.kosT = 0; d._bek.bo = 0; } },
    canlan: function (d, dt) {
      var M = d.M, k = d.kk, p = k.p, y = k.yuz, q = d.p || 0, t = d.t || 0, h = d.durum, bz = h === 'yenildi', ic = 0, uz = 0, yy = 0, ez = 1, rz = 0, rx = 0, sv = 0, bb = 0, by = 0, hiz = 12, el = .15, bx = 0;
      M.h = yak(M.h, kis(d.hizO || 0, 0, 1.2), 8, dt); M.f += dt * (2 + 4.6 * M.h); k.u.uBt.value = (k.u.uBt.value + dt * .5) % 50; k.u.uBuyu.value = yak(k.u.uBuyu.value, bz ? 0 : 1, 6, dt); y.bak(0, .1).kirp(0);
      if (h === 'uyari') { // hop, kabuğuna! Köprü kapanır, kale kıkırdar gibi titrer, sonunda yere çöküp yaylanır
        var g = yum(.80, 1, q); ic = 1; hiz = 26; rz = sin(t * 30) * .045 * yum(.25, .45, q) * (1 - g); ez = 1 - .26 * g + .05 * sin(t * 15) * (1 - g); yy = q < .16 ? .20 * sin(PI * q / .16) : 0; y.hal('saskin').kirp(q < .1 ? 0 : 1);
      } else if (h === 'saldiri') { // bö!
        uz = 1.0 * sin(PI * min(1, .28 + q * .72)); yy = .42 * sin(PI * min(1, q * 1.5)); ez = 1.16; rx = -.12; bb = sin(q * PI * 2.2) * .42; bx = -.06; hiz = 40; el = 1.3; y.hal('mutlu').agiz(1).kas(.9);
      } else if (h === 'acik') { // boynu uzun kaldı, köprüsü açık, ne olduğunu anlamadı
        var c = 1 - yum(.84, 1, q); uz = .55 * c; bb = sin(t * 3.4) * .34 * c; by = sin(t * 3.4 + .6) * .24 * c; bx = .04 * c; ez = .97 + .02 * sin(t * 7); el = -.55 * c + .15; hiz = 11; y.hal('saskin').agiz(.45).bak(sin(t * 5.2) * .7, .25); if (sin(t * 4.1) > .93) y.kirp(1);
      } else if (h === 'sersem') { rz = sin(t * 5) * .10; bb = sin(t * 5 + 1) * .32; by = cos(t * 5) * .25; uz = .3; el = -.4; y.hal('sersem').kas(.6); }
      else if (bz) { if (d.puf === false) { y.hal('saskin'); uz = .3; el = 1.2; } else { ez = 1 + .07 * sin(t * 20); bb = sin(t * 12) * .22; uz = .22; el = 1; y.hal('sevinc'); } hiz = 20; if (d.puf && t > .75) by = 0; }
      else if (h === 'dogus') { ic = 1 - yum(.45, .85, q); yy = .35 * sin(PI * q); hiz = 20; y.hal('mutlu'); }
      else { // sürünür: önce boyun uzanır, sonra şato arkadan yetişir
        var s = sin(M.f); uz = .10 + s * .22 * M.h; sv = -s * .10 * M.h; ez = 1 + .035 * cos(M.f) * M.h + .015 * sin(M.f); rz = sin(M.f * .5) * .045 * (.4 + M.h); bb = sin(M.f * .5 + 1) * .12; by = sin(M.f * .28) * .35 * (1 - M.h); y.hal('dur'); y.bak(sin(M.f * .28) * .5 * (1 - M.h), .1); }
      M.sekV += (-M.sek * 260 - M.sekV * 9) * dt; M.sek = kis(M.sek + M.sekV * dt, -.4, .4);                       // vuruş sekince şato yaylanıp çınlar
      M.ic = yak(M.ic, ic, h === 'saldiri' ? 45 : 22, dt); M.uz = yak(M.uz, uz, hiz, dt); M.y = yak(M.y, yy, 30, dt); M.ez = yak(M.ez, ez, 22, dt); M.rz = yak(M.rz, rz, 24, dt); M.rx = yak(M.rx, rx, 14, dt); M.sv = yak(M.sv, sv, 12, dt); M.bb = yak(M.bb, bb, h === 'saldiri' ? 40 : 14, dt); M.by = yak(M.by, by, 12, dt); M.bx = yak(M.bx || 0, bx, 16, dt); M.kp = yak(M.kp, ic > .5 ? 0 : 1, ic > .5 ? 17 : 30, dt); M.el = yak(M.el || 0, el, 18, dt);
      var o = 1 - M.ic, w = 1 / Math.sqrt(max(.5, M.ez)), bo = max(.04, o), kb = max(.10, o);
      p.kok.position.y = M.y; p.kok.rotation.set(M.rx, 0, M.rz); p.kabuk.scale.set(w, M.ez, w); p.kabuk.position.set(0, .12 - .09 * M.ic, -.10 + M.sv); p.kabuk.rotation.set(0, 0, M.sek - M.rz * .5);
      p.ayak.scale.set(1 - .30 * M.ic, max(.25, 1 - .6 * M.ic), max(.40, 1 + M.uz * .16 - .55 * M.ic)); p.kapi.rotation.x = 1.78 * M.kp - .05 * (1 - M.kp) + (h === 'uyari' ? sin(t * 30) * .03 : 0);
      p.boyun.position.set(0, .28, .42 - .42 * M.ic); p.boyun.scale.set(kb * (1 - M.uz * .10), kb, bo * (1 + M.uz * .75)); p.boyun.rotation.set(-.10 * M.uz, M.bb, 0);
      var bk = p.boyun.position, bu = .38 * bo * (1 + M.uz * .75), bv = .30 * kb; p.bas.position.set(sin(M.bb) * bu, bk.y + bv + .10 * M.uz * bu / .38, bk.z + cos(M.bb) * bu); p.bas.scale.setScalar(kb); p.bas.rotation.set(M.bx, M.bb + M.by, -M.bb * .35); var gor = o > .10; if (!gor) { p.boyun.scale.setScalar(.02); p.bas.scale.setScalar(.02); }
      var sl = bz ? sin(t * 19) * .55 : 0; var bo2 = h === 'saldiri' ? 1 : 0; p.boynuzL.rotation.set(.55 * bo2, 0, bz ? .2 + sl * .4 : -.55 * bo2); p.boynuzR.rotation.set(.55 * bo2, 0, bz ? -.2 + sl * .4 : .55 * bo2); p.elL.rotation.set(0, 0, M.el + sl); p.elR.rotation.set(0, 0, -M.el + (bz ? .8 : 0));
      if (!bz && dt && h !== 'dogus' && window.EFEKT && EFEKT.sisSar) { P.x = d.x; P.y = (d.y || 0) + .35 * (d.olcek || 1); P.z = d.z; EFEKT.sisSar('yss' + (d.id === undefined ? d.no : d.id), P, .95 * (d.olcek || 1), .30); }
      if (!bz && dt && window.EFEKT && (M.pt -= dt) < 0) { M.pt = .55 + d.rnd() * .5; P.x = d.x + (d.rnd() - .5) * 1.1; P.y = (d.y || 0) + .3 + d.rnd() * .5; P.z = d.z + (d.rnd() - .5) * .9; EFEKT.kivilcim(P, { n: 1, boy: .15, renk: '#d3aaff' }); }
    },
    saldirilar: [{
      ad: 'bo', menzil: [0, 2.5], uyari: .95, sure: .46, acik: 1.6, bekle: 2.0, don: 3.5, isaret: { tur: 'yay', r: 2.25, aci: 2.3 }, ses: 'y_salyan',
      basla: function (d) { d.kapandi = false; d.sayi = 0; },
      uyar: function (d, p) { if (!d.kapandi && p > .16) { d.kapandi = true; SAVAS.ses('vurAhsap', { guc: .55, hiz: 1.25, ara: .05 }); d.ezik = .35; if (window.EFEKT) { P.x = d.x; P.y = d.y || 0; P.z = d.z; EFEKT.toz(P, { n: 5, boy: .4, renk: '#e8d6ff' }); } } },
      yap: function (d, p, dt) {
        if (d.ilk) { SAVAS.ses('puf', { guc: .8, hiz: 1.35 }); if (window.EFEKT) { P.x = d.x + sin(d.yon) * .9; P.y = (d.y || 0) + .7; P.z = d.z + cos(d.yon) * .9; EFEKT.halka(P, { boy: .8, renk: '#fff0b8' }); } }
        if (p < .4 && d.ileri) d.ileri(1.7, dt);
        if (!d.vurdu && p > .10 && p < .75 && SAVAS.vur({ kaynak: d, takim: 'dusman', bicim: { tur: 'yay', x: d.x, z: d.z, yon: d.yon, r: 2.1 * (d.olcek > 1 ? 1.2 : 1), aci: 2.2 }, guc: 1, itme: 1.4 }) > 0) d.vurdu = true;
      }
    }],
    dost: { hal: 'ziplar' }
  });
})();
