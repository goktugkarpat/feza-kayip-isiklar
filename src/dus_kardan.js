/* ŞAŞKIN KARDAN (buz, uzak, orta). Sahibi: y_buz. Başının üstünde kar topu büyütüp atar (yavaş gelir, kılıçla geri gider);
   fırlatırken kendi başı da düşer, yuvarlanır; gövdesi kör kör arar, bulup takar (zayıf anı). uBuyu 1 → 0: yenilince mor sis çekilir. */
(function () {
  'use strict'; if (!window.DUSMAN || !window.KUKLA) return;
  var S = SEKIL, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, max = Math.max, min = Math.min, kis = MV.kis, yum = MV.yum, yak = MV.yak, kar = MV.kar, P = { x: 0, y: 0, z: 0 }, O = {}, B = { x: 0, y: 0, z: 0, r: 0 },
    BAS = 1.40, G = 2.60, DAL = '#8a5a48', PEMBE = '#ff6fae', TG = null;
  var SIS = 'float bs=smoothstep(.85,.02,p.y+gr(vec2(p.x*3.+p.z*2.,p.y*2.-uBt))*.42); c=mix(c,c*vec3(.70,.54,.96)+vec3(.05,.01,.10),uBuyu*bs*.75); vec2 pq=vec2(p.x*8.+p.z*4.,p.y*8.-uBt*.8),ph=floor(pq); float pr=step(.80,hs(ph))*(.5+.5*sin(uBt*7.+hs(ph+3.)*40.)); pr*=1.-ks(.20,length(fract(pq)-.5)); c=mix(c,vec3(.78,.52,1.),uBuyu*pr*.85*step(p.y,1.15));';
  function toz(x, y, z, n, boy, renk) { if (!window.EFEKT) return; P.x = x; P.y = y; P.z = z; O.n = n; O.boy = boy; O.renk = renk || '#e2efff'; EFEKT.toz(P, O); }
  function topGeo() { return TG || (TG = S.birlestir([{ tur: 'kar', g: S.hamur([{ top: [0, 0, 0], r: .33, renk: '#eef6ff' }, { top: [.07, .08, .06], r: .28, renk: '#ffffff' }, { top: [-.08, -.06, .07], r: .28, renk: '#d3e4ff' }, { top: [.0, .05, -.08], r: .28, renk: '#e0edff' }], { k: .08, n: 10, golge: .5 }) }])); }
  function topAl(d) { var L = d.toplar || (d.toplar = []); for (var i = 0; i < L.length; i++) if (!L[i].parent) return L[i]; var g = S.ag(topGeo(), { kalin: 3 }); L.push(g); return g; }
  function parcalar() {
    return [
      { ad: 'kok', mil: [0, 0, 0] },
      { ad: 'govde', ust: 'kok', mil: [0, .30, 0], g: [{ tur: 'kar', g: S.hamur([
        { top: [0, .38, 0], r: [.53, .42, .50], renk: '#e6f0ff' }, { top: [0, .88, .01], r: [.38, .33, .36], renk: '#f8fbff' }], { k: .09, n: 14, gecis: .7, golge: .8 }) },
        ...[[.99, .350, .052], [.80, .375, .055], [.44, .492, .062]].map(function (b) { return { g: S.top(b[2], { z: .6, seg: 7 }), konum: [0, b[0], b[1]], renk: '#54407c', tur: 'parlak', cizgi: .6 }; }),
        { g: S.halka(.20, .06, { kes: 6, seg: 12 }), konum: [0, 1.155, .01], donme: [PI / 2, 0, 0], renk: '#dfeafc', tur: 'kar', cizgi: .7 }] },
      { ad: 'kol', cift: true, ust: 'govde', mil: [.33, .95, .03], yay: { uc: [.3, -.1, .1], sert: 110, sonum: 7, guc: .8 }, g: [
        { g: S.boru([[.30, .95, .03], [.46, .90, .07], [.62, .80, .14]], .042, .036, { kes: 6, seg: 5 }), renk: DAL, tur: 'tahta', cizgi: .8 },
        { tur: 'kumas', g: S.hamur([{ top: [.68, .75, .18], r: [.125, .135, .11], renk: PEMBE }, { top: [.61, .83, .25], r: .055, renk: PEMBE }], { k: .05, n: 7, golge: .5 }) }, { g: S.halka(.075, .035, { kes: 5, seg: 9 }), konum: [.615, .805, .142], donme: [0, 1.1, .8], renk: '#fff0f7', tur: 'kumas', cizgi: .7 }] },
      { ad: 'bas', ust: 'kok', mil: [0, G, 0], g: [{ tur: 'kar', g: S.hamur([{ top: [0, G, 0], r: [.37, .33, .35], renk: '#fbfdff' }, { top: [.24, G - .10, .12], r: [.14, .13, .14], cift: true, renk: '#ffffff' }], { k: .12, n: 12, golge: .5 }) },
        { g: S.koni(.068, .27, { kes: 8, seg: 5, karin: .1 }), konum: [0, G - .035, .32], donme: [PI / 2 - .55, 0, .30], renk: ['#ff7a2a', '#ffb04a'], tur: 'parlak', cizgi: .9 }] },
      { ad: 'kasim', cift: true, ust: 'bas', mil: [.15, G + .24, .29], g: { g: S.boru([[.080, G + .262, .305], [.15, G + .258, .292], [.225, G + .190, .255]], .024, .018, { kes: 6, seg: 5 }), renk: DAL, tur: 'duz', cizgi: .4 } },
      { ad: 'bere', ust: 'bas', mil: [0, G + .16, -.08], yay: { uc: [0, .4, -.05], sert: 130, sonum: 7, guc: .3 }, g: [
        { g: S.halka(.315, .075, { kes: 6, seg: 16 }), konum: [.0, G + .245, -.12], donme: [PI / 2 - .42, 0, 0], olcek: [1.02, 1, 1], renk: '#fff0f7', tur: 'kumas' },
        { g: S.tombul([[.325, 0], [.33, .08], [.27, .22], [.14, .33], [0, .36]], 14), konum: [0, G + .255, -.13], donme: [-.42, 0, 0], renk: [PEMBE, '#ff8fc4'], tur: 'kumas' }] },
      { ad: 'ponpon', ust: 'bere', mil: [0, G + .52, -.24], yay: { uc: [0, .16, 0], sert: 60, sonum: 4, guc: 1.6 }, g: { g: S.tas(.13, 3, { n: 5 }), konum: [0, G + .61, -.28], renk: '#fff6b8', tur: 'kumas', cizgi: .9 } },
      { ad: 'kartopu', ust: 'kok', mil: [0, 5, 0], g: { g: topGeo(), konum: [0, 5, 0], cizgi: 1 } }
    ];
  }
  /* düşen başın yolu: u saniye → B (yer, dönüş). s: ±1 hangi yana yuvarlandığı. Son: yerde, yüzü göğe ve gövdeye dönük */
  function yol(u, s, q) {
    var a = kis(u / .34, 0, 1), b = kis((u - .34) / .24, 0, 1), c = yum(.58, 1.05, u), e = yum(.80, .97, q); // e: gövde başı bulur, kaldırır, takar
    B.x = s * (.30 * a + .16 * b + .34 * c); B.z = .62 * a + .14 * b + .04 * c; B.y = u < .34 ? kar(BAS, .30, a * a) + .35 * sin(PI * a) : .30 + .26 * 4 * b * (1 - b); B.r = 2 * PI * yum(0, 1.0, u / 1.05) - .75 * a;
    if (u > 1.05) { B.x += s * .05 * sin((u - 1.05) * 7); }
    if (e > 0) { var k = 1 - e; B.x *= k; B.z = B.z * k + .42 * sin(PI * e); B.y = kar(B.y, BAS, e) + .42 * sin(PI * e); B.r = 2 * PI - .75 * k; }
    return e;
  }
  DUSMAN.tanim('kardan', {
    isit: function (d) { return [topAl(d)]; },
    can: 130, hiz: 2, r: .58, boy: 1.95, agir: .35, sinif: 'uzak', mesafe: 5.2, puan: 2, renkVur: '#e8f4ff', renkPuf: '#c3a0ff', tacY: 1.0,
    kur: function (d) {
      d.kk = KUKLA.kur({ ad: 'dus_kardan', kontur: 3, isl: .3, nefes: .7, u: { uBuyu: { value: 1 }, uBt: { value: 0 } }, desen: SIS, parcalar: parcalar,
        yuz: { ust: 'bas', goz: [[.155, G + .035, .280], .152], egim: .50, acik: .22, ag: [0, G - .150, .325], agEn: .19, agEgim: .1, tur: 'saf', iris: '#7a55c8', irisBoy: .74, ten: '#eaf2ff', kas: false, yanak: [[.27, G - .13, .23], .10], yanakRenk: '#ff9ab8', gulus: .5 } });
      d.grup.add(d.kk.grup); topAl(d);
    },
    basla: function (d) { d.kk.sifirla(); d.M = { f: d.rnd() * 6, h: 0, ax: 0, rz: 0, ry: 0, y: 0, ez: 1, bx: 0, by: 0, bz: 0, br: 0, bd: 0, bn: 0, lx: 0, lz: 0, rx: 0, rzz: 0, tp: 0, s: 1, yerde: 0, pr: d.rnd(), iz: 0, sic: 0 }; d.basYok = false; d.kk.u.uBuyu.value = 1; },
    canlan: function (d, dt) {
      var M = d.M, k = d.kk, p = k.p, y = k.yuz, q = d.p || 0, t = d.t || 0, st = d.durum, bz = st === 'yenildi', ax = 0, rz = 0, ry = 0, yy = 0, ez = 1, ek = 0, bn = 0, by = 0, tp = 0, lx = 0, lz = .1, rx = 0, rr = .1, hiz = 13, kh = 15, dus = 0;
      M.h = yak(M.h, kis(d.hizO || 0, 0, 1.2), 8, dt); M.f += dt * (2.2 + 6.5 * M.h); k.u.uBt.value = (k.u.uBt.value + dt * .5) % 50; k.u.uBuyu.value = yak(k.u.uBuyu.value, bz ? 0 : 1, 6, dt); y.bak(0, .05);
      if (!bz && (M.pr -= dt) < 0 && window.EFEKT) { M.pr = .5 + d.rnd() * .5; P.x = d.x + (d.rnd() - .5); P.y = (d.y || 0) + .3 + d.rnd() * .7; P.z = d.z + .3; O.n = 1; O.boy = .22; O.renk = '#c79bff'; EFEKT.kivilcim(P, O); }
      if (st === 'uyari') { // önce yerden kar avuçlar, sonra başının üstünde topu büyütür; ağırlıktan sallanır
        var g = yum(0, .16, q) * (1 - yum(.18, .34, q)), c = yum(.22, .42, q), e = yum(.80, 1, q); ax = .55 * g - .16 * c - .22 * e; ez = 1 - .16 * g + .05 * c - .10 * e; rz = sin(t * 11) * .07 * c * (1 - e); tp = yum(.24, .84, q) * (1 + .06 * sin(t * 18)); lx = rx = -.9 * g; lz = rr = kar(.1, 2.15, c); hiz = 18; kh = 22; y.hal('mutlu').kas(.6).bak(0, .3 - .9 * c);
      } else if (st === 'saldiri') { // öne savurur; başı da yerinden oynar
        var f = yum(0, .5, q); ax = -.36 + .98 * f; ez = 1 + .10 * sin(PI * q); lz = rr = kar(2.15, .7, f); lx = rx = -1.7 * f; tp = d.attiMi ? 0 : 1; hiz = 34; kh = 40; ek = .10 * f; y.hal('saskin').agiz(.8); if (d.attiMi) dus = 1;
      } else if (st === 'acik') { dus = 1; ax = .30; }
      else if (st === 'sersem') { rz = sin(t * 6) * .14; ax = cos(t * 6) * .10; by = sin(t * 6) * .5; ek = .04; lz = rr = .5 + .2 * sin(t * 6); y.hal('sersem'); }
      else if (bz) { if (d.puf) { rz = sin(t * 9) * .09; ez = .97 + .07 * abs(sin(t * 10)); rr = 1.55 + .5 * sin(t * 15); rx = -.15; lz = .5; bn = .12 * sin(t * 9); y.hal('sevinc').kas(.8); } else { lz = rr = 1.7; ek = .28; y.hal('saskin'); } hiz = 28; kh = 40; }
      else if (st === 'dogus') { // yere düşen üç kar topu gibi üst üste biner
        yy = -1.7 * (1 - yum(0, .45, q)); ek = .55 * sin(PI * kis((q - .2) / .7, 0, 1)); ez = 1 + .2 * sin(q * 11) * (1 - q); lz = rr = 1.6 * (1 - q); hiz = 40; y.hal('saskin'); }
      else { // hoplaya hoplaya gelir, başı yayla sallanır; dururken başı yana kayar, eliyle düzeltir
        var h = min(1, M.h), it = 1 - h, z = abs(sin(M.f)), ky = sin(M.f * .42), ka = yum(.35, .85, ky) * it; yy = z * .30 * h; ez = 1 + (z - .5) * .26 * h + .015 * sin(M.f) * it; rz = sin(M.f) * .09 * h + .03 * sin(M.f * .7) * it; ax = .12 * h; ek = (1 - z) * .02 * h; bn = .34 * ka; rr = .1 + .5 * z * h; lz = .1 + .5 * z * h; if (ky < .1 && ky > -.7 && cos(M.f * .42) < 0) { rr = kar(rr, 1.7, it); rx = -.5 * it; }
        y.hal('dur').bak(sin(M.f * .3) * .5 * it, .05).kas(.25); if (h > .4 && z < .22 && !M.sic) { M.sic = 1; toz(d.x, (d.y || 0) + .1, d.z, 3, .26); } if (z > .5) M.sic = 0;
      }
      if (dus) { // baş yerde: gövde kör kör arar
        M.yerde += dt; var s = M.s, T = M.yerde, e2 = yol(T, s, st === 'acik' ? q : 0), ar = yum(.25, .45, T) * (1 - e2);
        if (st === 'acik') { ax = .12 + .34 * ar + .22 * sin(PI * e2); ry = ar * (-s * .55 + .75 * sin(T * 3.6 + s)); rz = ar * .06 * sin(T * 9); ez = 1 - .10 * ar + .03 * abs(sin(T * 9)) * ar; yy = .06 * abs(sin(T * 7)) * ar; lx = kar(-1.25 + .45 * sin(T * 11), -1.0, e2); rx = kar(-1.25 - .45 * sin(T * 11), -1.0, e2); lz = rr = kar(.55, 1.5, sin(PI * min(1, e2 * 1.1))) * (e2 >= 1 ? .3 : 1); hiz = 22; kh = 30; y.hal(e2 > .2 ? 'mutlu' : 'saskin').agiz(.45 + .3 * sin(T * 9)).bak(-s * .7, .55 * sin(T * 2)); if (e2 > .2) y.bak(0, 0); }
        M.bx = B.x; M.by = B.y; M.bz = B.z; M.br = B.r; M.bn = yak(M.bn, -s * .35 * yum(.6, 1, T) * (1 - e2), 12, dt); M.bd = yak(M.bd, -s * .55 * yum(.6, 1, T) * (1 - e2), 12, dt);
        if (T > .34 && !M.vur) { M.vur = 1; toz(d.x + sin(d.yon) * .8, (d.y || 0) + .1, d.z + cos(d.yon) * .8, 7, .42); SAVAS.ses('vurYumusak', { guc: .5, hiz: .8 }); } if (e2 > .97 && !M.tak) { M.tak = 1; d.ezik = max(d.ezik || 0, .35); SAVAS.ses('puf', { guc: .4, hiz: 1.3 }); }
      }
      M.ax = yak(M.ax, ax, hiz, dt); M.rz = yak(M.rz, rz, 18, dt); M.ry = yak(M.ry, ry, 16, dt); M.y = yak(M.y, yy, 30, dt); M.ez = yak(M.ez, ez, 22, dt);
      if (!dus) { // baş gövdenin üstünde: eğilmeyi izler
        if (M.yerde) { M.yerde = 0; M.vur = M.tak = 0; M.br = SAVAS.sar(M.br); }
        var L = BAS - .30; M.bx = yak(M.bx, -sin(M.rz) * L - .10 * sin(M.bn), 26, dt); M.by = yak(M.by, .30 + cos(M.ax) * cos(M.rz) * L + ek, 26, dt); M.bz = yak(M.bz, sin(M.ax) * L, 26, dt); M.br = yak(M.br, M.ax * .5, 18, dt); M.bn = yak(M.bn, bn + M.rz * .6, 12, dt); M.bd = yak(M.bd, by, 14, dt);
      }
      var w = 1 / Math.sqrt(max(.4, M.ez)); p.kok.position.y = M.y; p.kok.scale.set(w, M.ez, w); p.govde.rotation.set(M.ax, M.ry, M.rz); p.bas.position.set(M.bx, M.by, M.bz); p.bas.rotation.set(M.br, M.bd, M.bn, 'YXZ');
      M.lx = yak(M.lx, lx, kh, dt); M.lz = yak(M.lz, lz, kh, dt); M.rx = yak(M.rx, rx, kh, dt); M.rzz = yak(M.rzz, rr, kh, dt); p.kolL.rotation.set(M.lx, 0, M.lz); p.kolR.rotation.set(M.rx, 0, -M.rzz); p.kolR.scale.setScalar(bz && d.puf ? 1.2 : 1);
      M.ks = yak(M.ks || 0, st === 'acik' || st === 'saldiri' || bz ? 1 : .15 + .35 * (.5 + .5 * sin(M.f * .5)), 14, dt); [p.kasimL, p.kasimR].forEach(function (a, i) { a.position.y = a.userData.ilk.y + M.ks * .035; a.rotation.z = (i ? 1 : -1) * M.ks * .12; });
      M.tp = tp <= 0 ? 0 : yak(M.tp, tp, 24, dt); p.kartopu.visible = M.tp > .02; p.kartopu.scale.setScalar(max(.001, M.tp)); p.kartopu.position.set(-sin(M.rz) * 2, 2.12 + (M.tp - 1) * .22, .06 + sin(M.ax) * 1.5); p.kartopu.rotation.set(t * 2, t * 1.3, 0);
    },
    saldirilar: [{
      ad: 'kartopu', menzil: [0, 9.5], uyari: 1.05, sure: .34, acik: 2.15, bekle: 2, kilit: .85, isaret: { tur: 'cizgi', boy: 6, en: .85 }, ses: 'y_kardan',
      basla: function (d) { d.attiMi = false; d.M.s = d.rnd() < .5 ? -1 : 1; d.M.vur = d.M.tak = 0; },
      yap: function (d, p) {
        if (d.attiMi || p < .3) return; d.attiMi = true; var g = topAl(d);
        SAVAS.mermi({ x: d.x + sin(d.yon) * .7, z: d.z + cos(d.yon) * .7, y: 1, yon: d.yon, hiz: 5, r: .42, omur: 2.4, kaynak: d, takim: 'dusman', guc: 1, itme: 1, gorunus: g, renk: '#e6f3ff', geriVurulur: true, sesi: 'puf', bitince: function (x, z) { toz(x, SAVAS.yerY(x, z) + .5, z, 9, .55); } }); SAVAS.ses('savur', { guc: .6, hiz: .85 });
      },
      bitir: function (d) { d.attiMi = false; }
    }],
    /* yoldaşın dokunuşu canını azaltır ama baş arayışını kesmez */
    vuruldu: function (d, o) { if (o.yoldas && (d.durum === 'saldiri' || d.durum === 'acik')) { d.can = max(min(d.can, d.canMax * .15), d.can - o.guc); return false; } },
    bosalt: function (d) { (d.toplar || []).forEach(function (g) { g.removeFromParent(); }); d.toplar = null; },
    dost: { hal: 'ziplar' }
  });
})();
