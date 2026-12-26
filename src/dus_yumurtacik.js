/* YUMURTACIK (Ejderha Vadisi, yakın, küçük): yarım kabuğu şapka, öbür yarısı pantolon olan yavru ejderha. Kabuk gözüne düşer, körlemesine koşar,
   bir şeye toslayınca kabuk tepesinde topaç gibi döner (zayıf an). Sahibi: y_vadi. */
(function () {
  'use strict';
  const S = SEKIL, sin = Math.sin, cos = Math.cos, PI = Math.PI, abs = Math.abs, kis = MV.kis, yum = MV.yum, yak = MV.yak, P = { x: 0, y: 0, z: 0 };
  const SIS = 'float bs=smoothstep(0.62,.0,p.y+gr(vec2(p.x*3.+p.z*2.,p.y*2.-uBt))*.36)*uBuyu; c=mix(c,c*vec3(.66,.52,.95)+vec3(.11,.03,.21),bs*.72); { vec2 sg=vec2(p.x+p.z*.7,p.y-uBt*.10)*8., sh=floor(sg), sf=fract(sg)-.5; float sr=hs(sh), st=max(0.,sin(uBt*7.+sr*40.)), sy=(1.-ks(0.,abs(sf.x)*abs(sf.y)*16.+length(sf)*.8-.44*st))*step(.66,sr)*uBuyu*smoothstep(1.15,0.35,p.y); c=mix(c,vec3(.95,.84,1.),sy); duz=max(duz,sy); }', SP = { x: 0, y: 0, z: 0 };
  const sisU = u => Object.assign(u || {}, { uBuyu: { value: 1 }, uBt: { value: 0 } });
  function sis(d, dt) { const u = d.kk.u, yen = d.durum === 'yenildi'; u.uBt.value = (u.uBt.value + dt * .5) % 50; u.uBuyu.value += ((yen ? 0 : 1) - u.uBuyu.value) * (1 - Math.exp(-6 * dt)); if (!yen && window.EFEKT && EFEKT.kivilcim && (d.sisT = (d.sisT || .6) - dt) < 0) { d.sisT = .9 + d.rnd() * .9; const a = d.rnd() * 6.28, r = d.r * d.olcek; SP.x = d.x + Math.sin(a) * r; SP.z = d.z + Math.cos(a) * r; SP.y = (d.y || 0) + d.boy * d.olcek * (.3 + d.rnd() * .6); EFEKT.kivilcim(SP, { n: 1, boy: .2, renk: '#c79bff' }); } }
  const TEN = '#6fdcc0', ACIK = '#c4f7e2', KOYU = '#3fb3a8', MERCAN = ['#ff7f78', '#ffb08a'];
  /* kabuktaki benekler: yarım kürelerin merkezinden yöne göre, keskin kenarlı */
  const BNK = [[.75, .25, .62, .30], [-.70, .10, .75, .22], [.05, -.25, 1, .26], [1, .3, -.35, .26], [-1, .35, -.2, .31], [.35, .15, -1, .28], [-.55, .2, -.9, .20], [.05, 1, .30, .30], [-.62, .75, .45, .19], [.60, .85, -.40, .22], [-.40, .8, -.65, .25], [.62, .72, .62, .13]]
    .map(b => { const l = Math.hypot(b[0], b[1], b[2]); return `bd=min(bd,acos(clamp(dot(bn,vec3(${(b[0] / l).toFixed(3)},${(b[1] / l).toFixed(3)},${(b[2] / l).toFixed(3)})),-1.,1.))-${b[3].toFixed(3)});`; }).join('');
  const KABUK = `if(id>.5&&id<1.5){ bool ust=p.y>.80; vec3 bn=normalize(p-(ust?vec3(0.,1.0,0.):vec3(0.,.48,0.))); float bd=9.; ${BNK} float e0=bd+(gr(p.xy*9.+p.z*7.)-.5)*.07; vec3 br=ust?vec3(1.,.46,.42):vec3(.66,.50,.95); c=mix(c,br*(.88+.2*c.g),(1.-ks(0.,e0))*.92); }`;
  function disle(g, y0, yon) { // kabuğun kırık, yuvarlak dişli kenarı
    const a = g.attributes.position; for (let i = 0; i < a.count; i++) { const y = a.getY(i), k = 1 - kis(abs(y - y0) / .09, 0, 1); if (k > 0) { const q = Math.atan2(a.getX(i), a.getZ(i)); a.setY(i, y + yon * k * (.050 * cos(q * 8) + .018 * sin(q * 3 + 1))); } } return g;
  }
  function parcalar() {
    const alt = disle(S.tombul([[0, .11], [.10, .115], [.20, .14], [.29, .19], [.36, .27], [.40, .36], [.417, .46], [.408, .56], [.365, .56], [.35, .42]], 32, { keskin: true }), .56, 1);
    const ust = disle(S.tombul([[.36, 1.12], [.375, .98], [.42, .98], [.425, 1.06], [.41, 1.14], [.37, 1.23], [.30, 1.315], [.21, 1.375], [.11, 1.41], [0, 1.42]], 32, { keskin: true }), .98, -1);
    return [
      { ad: 'kok', mil: [0, .14, 0] },
      { ad: 'govde', ust: 'kok', mil: [0, .30, 0], g: [{ g: alt, renk: '#fff1d8', tur: 'parlak' }, { g: S.hamur([{ top: [0, .55, 0], r: [.30, .26, .28], renk: TEN }, { boya: [0, .56, .24], r: [.19, .24, .14], renk: '#fff0c4', sert: .8 }], { k: .1, n: 9 }) },
        { g: S.boru([[0, .30, -.36], [0, .28, -.52], [0, .36, -.66], [0, .48, -.70]], .12, .045, { kes: 7, seg: 6 }), renk: TEN }] },
      { ad: 'bas', ust: 'govde', mil: [0, .66, 0], yay: { uc: [0, .4, .05], sert: 130, sonum: 9, guc: .6 }, g: [{ g: S.hamur([
        { top: [0, .87, .01], r: [.355, .31, .33], renk: TEN }, { top: [0, .765, .27], r: [.235, .145, .17], renk: ACIK }, { top: [.22, .78, .14], r: [.13, .12, .14], cift: true, renk: TEN },
        { boya: [.075, .83, .425], r: [.024, .018, .04], cift: true, renk: '#2c7f80', sert: 1 }], { k: .12, n: 17, gecis: .3 }) },
        { g: S.yaprak(.20, .30, .5, { kalin: .22, seg: 4 }), konum: [.31, .84, -.05], donme: [-.35, .2, -1.05], cift: true, renk: MERCAN, tur: 'yaprak' }] },
      { ad: 'sapka', ust: 'bas', mil: [0, 1.02, 0], g: { g: ust, renk: '#fff6e2', tur: 'parlak' } },
      { ad: 'kol', cift: true, ust: 'govde', mil: [.27, .62, .10], yay: { uc: [.2, -.05, .05], sert: 90, sonum: 8 }, g: { g: S.hamur([{ kap: [[.25, .62, .10], [.42, .55, .19]], r0: .062, r1: .058, renk: TEN }, { top: [.45, .54, .21], r: .078, renk: ACIK }], { k: .06, n: 7 }) } },
      { ad: 'ayak', cift: true, ust: 'kok', mil: [.16, .15, 0], g: { g: S.hamur([{ kap: [[.17, .20, .02], [.19, .09, .05]], r0: .09, r1: .095, renk: TEN }, { top: [.20, .068, .15], r: [.13, .072, .18], renk: KOYU }], { k: .08, n: 7 }) } }
    ];
  }
  DUSMAN.tanim('yumurtacik', {
    can: 107, hiz: 2.7, r: .45, boy: 1.3, agir: .05, sinif: 'yakin', mesafe: 2.0, renkVur: '#a8ffe4', renkPuf: '#c79bff', tacY: 1.06,
    kur(d) {
      d.kk = KUKLA.kur({ ad: 'yumurtacik', kontur: 3, u: sisU(), parcalar, desen: KABUK + SIS,
        yuz: { ust: 'bas', goz: [[.152, .925, .235], .150], egim: .42, acik: .22, ag: [0, .765, .43], agEn: .105, iris: '#8a4fd0', irisBoy: .80, tur: 'yuvarlak', ten: '#7fe4ca', kas: false, yanak: [[.27, .80, .27], .10], yanakRenk: '#ff7f9a', gulus: .7 } });
      d.grup.add(d.kk.grup);
    },
    basla(d) { d.kk.sifirla(); d.M = { f: d.rnd() * 6, h: 0, ax: 0, az: 0, y: 0, ey: 1, sy: 0, sz: -.05, sx: -.50, sr: 0, sd: 0, ayL: 0, ayR: 0, kL: 0, kR: 0, bz: 0, kk: 0, el: 0, kay: 2 + d.rnd() * 3 }; d.tos = 0; },
    canlan(d, dt) {
      sis(d, dt); const M = d.M, k = d.kk, p = k.p, y = k.yuz, q = d.p || 0, t = d.t || 0, dr = d.durum;
      M.h = yak(M.h, kis(d.hizO || 0, 0, 1.2), 9, dt); M.f += dt * (2.4 + 10 * M.h); const s = sin(M.f), z = abs(s);
      // hedef duruş: ax öne eğim, az yana, yy zıplama, ey boy; şapka: sy yükseklik, sz öne, sx öne eğim, sr yana, sd dönüş hızı
      let ax = 0, az = 0, yy = 0, ey = 1, sy = .02, sz = -.07, sx = -.50, sr = .10, sd = 0, aL = 0, aR = 0, kL = .1, kR = .1, bz = 0, kk = 0, el = 0, hz = 16, sh = 20; y.kirp(0).bak(0, .15);
      if (dr === 'uyari') { // şapka hoplar, "pıt" diye gözüne düşer; olduğu yerde patır patır koşmaya başlar
        const a = yum(0, .22, q), b = yum(.26, .40, q), u = a * (1 - b); kk = b; sy = .30 * u - .27 * b; sz = -.07 + .11 * b; sx = -.50 * (1 - b) + .10 * b; sr = .10 * (1 - b); sh = b > 0 && b < 1 ? 45 : 24; ey = 1 - .16 * b * (1 - yum(.45, .62, q));
        const c = yum(.5, .7, q); ax = -.16 * c; aL = sin(t * 30) * 1.05 * c; aR = -aL; yy = abs(sin(t * 30)) * .05 * c; kL = kR = .3 + 1.1 * b + sin(t * 22) * .25 * c; bz = sin(t * 14) * .10 * b; if (b < .5) y.hal('saskin').bak(0, .9); else y.hal('sevinc').mutlu(0).agiz(.7);
      } else if (dr === 'saldiri') { kk = 1; sy = -.27; sz = .04; sx = .10 + .06 * sin(t * 40); sr = sin(t * 34) * .10; ax = .30; az = sin(t * 17) * .16; aL = sin(t * 38) * 1.25; aR = -aL; yy = abs(sin(t * 38)) * .10; ey = 1.05; kL = kR = 1.5 + .4 * sin(t * 26); hz = 30; y.hal('sevinc').mutlu(0).agiz(.95); }
      else if (dr === 'acik') { // TOS: geriye oturur; kabuk başının üstünde topaç gibi döner, sonunda "tık" diye yerine konar
        const c = yum(.80, .93, q), v = 1 - c, e = Math.exp(-7 * t); ey = 1 - .42 * e * cos(t * 26) - .03 * v; yy = -.07 * v; ax = -.20 * v; az = sin(t * 6) * .17 * v; bz = sin(t * 6 - .9) * .22 * v; sy = (.46 + .07 * sin(t * 9)) * v * yum(0, .07, q); sz = -.02; sx = .34 * v * cos(t * 7) - .50 * c; sr = .34 * v * sin(t * 7); sd = 19 * v; aL = aR = -1.25 * v; kL = kR = .5 * v + .2 * sin(t * 6); sh = 22; if (c < .5) y.hal('sersem'); else y.hal('saskin').bak(0, .8);
      } else if (dr === 'sersem') { az = sin(t * 7) * .18; bz = -az; sy = .10 + .05 * sin(t * 12); sd = 9; kL = kR = .4; y.hal('sersem'); }
      else if (dr === 'yenildi') { // şapkasını sol eliyle kaldırır gibi, sağ eliyle el sallar
        if (d.puf) { sy = .10 + .10 * abs(sin(t * 9)); sx = -.55; sr = -.18; ey = 1 + .06 * sin(t * 18); kL = .5; kR = 1.25 + .55 * sin(t * 15); el = 1; az = -.10 + sin(t * 7.5) * .08; aL = sin(t * 18) * .4; aR = -aL; y.hal('sevinc').agiz(.5); } else { ax = -.5; sy = .4; sd = 12; aL = -.9; aR = .7; kL = kR = 1.7; y.hal('saskin'); } hz = 22;
      } else if (dr === 'dogus') { ey = 1 + .22 * sin(q * 10) * (1 - q); sy = .32 * sin(PI * kis(q * 1.2, 0, 1)); y.hal('saskin'); kL = kR = .9; }
      else { // paytak yürüyüş; arada şapka kayar, eliyle geri iter
        aL = s * .85 * M.h; aR = -aL; az = s * (.15 * M.h + .03); yy = z * .08 * M.h; ey = 1 + .03 * sin(M.f * 2) * M.h; ax = .08 * M.h; bz = -az * .8; kL = .15 + .25 * M.h + .2 * s; kR = .15 + .25 * M.h - .2 * s; y.hal('dur').agiz(.18);
        if ((M.kay -= dt) < 0) M.kay = 3 + d.rnd() * 3; if (M.kay < 1.1) { const u = 1 - M.kay / 1.1, w = yum(0, .5, u) * (1 - yum(.70, .85, u)); sy = -.15 * w; sz = -.05 + .13 * w; sx = -.50 + .66 * w; sr = .10 + .12 * w; if (u > .5) kR = 1.5 * (1 - yum(.85, 1, u)); y.bak(0, .7).kas(.6 * w); } else if (d.hedef) y.bak(kis(SAVAS.sar(d.hedef.yon - d.yon), -1, 1) * .7, .2);
      }
      M.ax = yak(M.ax, ax, hz, dt); M.az = yak(M.az, az, 18, dt); M.y = yak(M.y, yy, 32, dt); M.ey = yak(M.ey, ey, 34, dt); M.sy = yak(M.sy, sy, sh, dt); M.sz = yak(M.sz, sz, sh, dt); M.sx = yak(M.sx, sx, sh, dt); M.sr = yak(M.sr, sr, sh, dt); M.ayL = yak(M.ayL, aL, 34, dt); M.ayR = yak(M.ayR, aR, 34, dt); M.kL = yak(M.kL, kL, 22, dt); M.kR = yak(M.kR, kR, 22, dt); M.bz = yak(M.bz, bz, 16, dt);
      if (sd) M.sd = (M.sd + sd * dt) % (2 * PI); else M.sd = M.sd > PI ? yak(M.sd, 2 * PI, 14, dt) % (2 * PI) : yak(M.sd, 0, 14, dt);
      const w = 1 / Math.sqrt(Math.max(.4, M.ey)); p.kok.position.y = .14 + M.y; p.govde.scale.set(w, M.ey, w); p.govde.rotation.set(M.ax, 0, M.az); M.kk = yak(M.kk, kk, 30, dt); const bo = 1 - .13 * M.kk, so = 1 / bo * (1 + .05 * M.kk); p.bas.rotation.set(-.14 * (1 - M.kk), 0, M.bz); p.bas.scale.set(bo, bo, bo); p.sapka.scale.set(so, so, so);
      const i = p.sapka.userData.ilk; p.sapka.position.set(i.x, i.y + M.sy, i.z + M.sz); p.sapka.rotation.set(M.sx, M.sd, M.sr, 'ZXY');
      p.ayakL.rotation.x = M.ayL; p.ayakR.rotation.x = M.ayR; p.kolL.rotation.set(0, 0, M.kL); p.kolR.rotation.set(0, 0, -M.kR); M.el = yak(M.el, el, 14, dt); p.kolR.scale.setScalar(1 + .45 * M.el);
    },
    saldirilar: [{
      ad: 'korkosu', menzil: [0, 5.2], uyari: 1.0, sure: .9, acik: 1.7, bekle: 2.0, kilit: .62, isaret: { tur: 'cizgi', boy: 6.2, en: 1.0 }, ses: 'zipla',
      basla(d) { d.vurdu = false; d.tos = 0; },
      yap(d, p, dt) { // 6 u körlemesine; duvara, arkadaşına ya da Feza'ya toslayınca erken biter
        d.ileri(6 / .9, dt); let tos = SAVAS.it(d, d.r) && p > .08; const L = DUSMAN.canli;
        for (let i = 0; i < L.length && !tos; i++) { const e = L[i], dx = e.x - d.x, dz = e.z - d.z, u = Math.hypot(dx, dz); if (e === d || e.durum === 'yenildi' || u > d.r + e.r + .08 || dx * sin(d.yon) + dz * cos(d.yon) < .1) continue; tos = true; e.ix = (e.ix || 0) + dx / u * 5; e.iz = (e.iz || 0) + dz / u * 5; e.ezik = .7; }
        if (!d.vurdu && SAVAS.vur({ kaynak: d, takim: 'dusman', bicim: { tur: 'daire', x: d.x + sin(d.yon) * .3, z: d.z + cos(d.yon) * .3, r: .46 }, guc: 1, itme: 1.4 }) > 0) { d.vurdu = true; tos = true; }
        if ((d.tzT = (d.tzT || 0) - dt) < 0 && window.EFEKT) { d.tzT = .09; P.x = d.x - sin(d.yon) * .3; P.y = (d.y || 0) + .1; P.z = d.z - cos(d.yon) * .3; EFEKT.toz(P, { n: 1, boy: .22, renk: '#f0cfa8' }); }
        if (tos) { d.tos = 1; d.erken = true; }
      },
      acikta(d, p) { if (d.tos === 2) return; const sert = d.tos === 1; d.tos = 2; d.ix = -sin(d.yon) * (sert ? 4.5 : 1.5); d.iz = -cos(d.yon) * (sert ? 4.5 : 1.5); P.x = d.x + sin(d.yon) * .4; P.y = (d.y || 0) + .8; P.z = d.z + cos(d.yon) * .4; if (window.EFEKT) { EFEKT.patla(P, { tur: 'yildiz', boy: .55, n: 6 }); P.y -= .7; EFEKT.toz(P, { boy: .5, n: 6, renk: '#f0cfa8' }); } SAVAS.ses('vurAhsap', { guc: .7, hiz: 1.4 }); },
      bitir(d) { d.tos = 0; }
    }],
    dost: { hal: 'ziplar' }
  });
})();
