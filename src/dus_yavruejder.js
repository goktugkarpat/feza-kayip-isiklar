/* Alevcik: burnundan duman tüten minik ejder (Ejderha Vadisi, uzak). Yavaş ışık topu atar; top kılıçla geri vurulur, yüzünde patlarsa kurum içinde kalır. Sahibi: dusman3. */
(function () {
  'use strict';
  const sn = Math.sin, PI = Math.PI, kis = MV.kis, S = SEKIL, P = { x: 0, y: 0, z: 0 };
  const don = (k, x, y, z, a) => { const r = k.rotation; r.x += (x - r.x) * a; r.y += (y - r.y) * a; r.z += (z - r.z) * a; }, boy = (k, x, y, z, a) => { const s = k.scale; s.x += (x - s.x) * a; s.y += (y - s.y) * a; s.z += (z - s.z) * a; };
  const TEN = '#ff6b45', ACIK = '#ffa463', KOYU = '#d63f48', KARIN = '#ffe79a', KAN = ['#1f8fb0', '#6fe6d6'], BOYNUZ = ['#ffcf7a', '#fff6d8'];
  function parcalar() {
    const diken = (y, z, b, e) => ({ g: S.koni(.075 * b, .20 * b, { yassi: .45, egri: -.6, kes: 6, seg: 3 }), konum: [0, y, z], donme: [e, 0, 0], renk: KAN, cizgi: .8 });
    const kanat = S.birlestir([0, 1, 2].map(i => ({ g: S.yaprak(.30, .66 - i * .13, .55, { seg: 4, kes: 6, kalin: .14, uc: .8 }), donme: [-.35, .45, -.50 - i * .55], konum: [.13, .52, -.20], renk: KAN, tur: 'yaprak' })));
    return [
      { ad: 'govde', mil: [0, .20, 0], g: [{ tur: 'parlak', g: S.hamur([
        { top: [0, .36, -.03], r: [.28, .27, .27], renk: TEN, kemik: 'govde' }, { top: [.17, .22, .02], r: [.15, .16, .18], cift: true, tekKemik: true, renk: TEN, kemik: 'govde' },
        { top: [0, .86, .06], r: [.39, .34, .35], renk: TEN, kemik: 'bas' }, { top: [0, .75, .33], r: [.27, .18, .22], renk: ACIK, kemik: 'bas', k: .16 }, { top: [.24, .74, .20], r: [.15, .14, .15], cift: true, tekKemik: true, renk: TEN, kemik: 'bas' },
        { top: [.10, .85, .51], r: .062, cift: true, tekKemik: true, renk: ACIK, kemik: 'bas', k: .06 }, { boya: [.105, .885, .575], r: [.030, .026, .04], cift: true, renk: '#7a2038', sert: 1 },
        { kap: [[0, .28, -.22], [0, .16, -.52]], r0: .19, r1: .115, renk: TEN, kemik: 'kuy1' }, { kap: [[0, .16, -.54], [0, .34, -.82]], r0: .11, r1: .05, renk: KOYU, kemik: 'kuy2' },
        { boya: [0, .34, .22], r: [.19, .27, .17], renk: KARIN, sert: .8 }, { boya: [.20, 1.10, -.10], r: .07, cift: true, renk: KOYU }, { boya: [.31, .98, -.12], r: .055, cift: true, renk: KOYU }], { k: .13, n: 23, gecis: .3 }) },
        diken(.50, -.27, .9, -1.0)] },
      { ad: 'bas', ust: 'govde', mil: [0, .60, .02], g: [{ g: S.koni(.075, .27, { egri: -.7, kes: 7, seg: 4 }), konum: [.17, 1.12, -.02], donme: [-.3, 0, -.38], cift: true, renk: BOYNUZ, tur: 'sirt' }, { g: S.yaprak(.23, .36, .5, { kalin: .18, seg: 4 }), konum: [.33, .90, -.04], donme: [-.5, .3, -1.2], cift: true, renk: KAN, tur: 'yaprak' }, diken(1.17, .02, 1.15, -.35), diken(1.10, -.17, 1.1, -.85), diken(.93, -.29, 1, -1.3)] },
      { ad: 'kuy1', ust: 'govde', mil: [0, .28, -.22], yay: { uc: [0, -.1, -.4], sert: 60, sonum: 7 }, g: diken(.33, -.42, .8, -1.1) },
      { ad: 'kuy2', ust: 'kuy1', mil: [0, .16, -.52], yay: { uc: [0, .15, -.35], sert: 42, sonum: 5, sallan: .18, hiz: 3 }, g: [{ g: S.yaprak(.26, .40, .25, { kalin: .5, seg: 5, uc: .6 }), konum: [0, .32, -.78], donme: [-.35, 0, 0], renk: ['#ff8a2a', '#ffe14a'], tur: 'isik' }] },
      { ad: 'kanat', cift: true, ust: 'govde', mil: [.13, .52, -.20], g: { g: kanat, tur: 'yaprak' } },
      { ad: 'ayak', cift: true, mil: [.17, .16, .03], g: [{ g: S.hamur([{ top: [.18, .075, .11], r: [.115, .08, .15] }, { kap: [[.17, .18, .03], [.18, .09, .05]], r0: .10, r1: .09 }], { k: .08, n: 7 }), renk: [KOYU, TEN], tur: 'parlak' }, ...[-.055, .055].map(x => ({ g: S.top(.032, { seg: 5 }), konum: [.18 + x, .05, .245], renk: '#fff0c0', cizgi: 0 }))] },
      { ad: 'kol', cift: true, ust: 'govde', mil: [.23, .46, .12], yay: { uc: [.08, -.1, .1], sert: 90 }, g: { g: S.boru([[.21, .47, .12], [.31, .39, .21], [.25, .36, .29]], .062, .058, { kes: 7, seg: 5 }), renk: ACIK, tur: 'parlak' } }];
  }
  let TG = null; // ateş topu: sarı çekirdek, arkaya yalayan alevler
  function ates(d, y) { const L = d.top3 || (d.top3 = {}), i = y > 0 ? 1 : y < 0 ? 2 : 0; if (L[i]) return L[i]; TG = TG || S.birlestir([{ g: S.top(.25, { seg: 12 }), renk: ['#ffb52e', '#fff08a'], tur: 'isik' }, ...[[0, 0, .30, .56], [.13, .5, .22, .40], [-.13, -.5, .22, .40]].map(([x, b, e, u]) => ({ g: S.yaprak(e, u, .3, { kalin: .8, seg: 4, uc: .5 }), konum: [x, .05, -.04], donme: [-1.45, 0, b * 1.1], renk: ['#ffd65a', '#ff9a3a'], tur: 'isik' })), { g: S.top(.12, { seg: 8 }), konum: [0, .06, .17], renk: '#fff8c8', tur: 'isik', cizgi: 0 }]); return L[i] = S.ag(TG, { kalin: 3 }); }
  /* unutma sisi: ayaktan yükselen mor pus + yanıp sönen küçük yıldızlar; yenilince (kendini hatırlayınca) dağılır */
  const SIS = 'float bs=smoothstep(0.75,.0,p.y+gr(vec2(p.x*3.+p.z*2.,p.y*2.-uBt))*.36)*uBuyu; c=mix(c,mix(c*vec3(.70,.56,1.)+vec3(.08,.02,.16),vec3(.36,.20,.74),.45),bs*.75); { vec2 sg=vec2(p.x+p.z*.7,p.y-uBt*.10)*8., sh=floor(sg), sf=fract(sg)-.5; float sr=hs(sh), st=max(0.,sin(uBt*7.+sr*40.)), sy=(1.-ks(0.,abs(sf.x)*abs(sf.y)*16.+length(sf)*.8-.44*st))*step(.66,sr)*uBuyu*smoothstep(1.38,0.42,p.y); c=mix(c,vec3(.95,.84,1.),sy); duz=max(duz,sy); }', SP = { x: 0, y: 0, z: 0 };
  const sisU = u => Object.assign(u || {}, { uBuyu: { value: 1 }, uBt: { value: 0 } });
  function sis(d, dt) { const u = d.kk.u, yen = d.durum === 'yenildi'; u.uBt.value = (u.uBt.value + dt * .5) % 50; u.uBuyu.value += ((yen ? 0 : 1) - u.uBuyu.value) * (1 - Math.exp(-6 * dt)); if (!yen && window.EFEKT && EFEKT.kivilcim && (d.sisT = (d.sisT || .6) - dt) < 0) { d.sisT = .9 + d.rnd() * .9; const a = d.rnd() * 6.28, r = d.r * d.olcek; SP.x = d.x + Math.sin(a) * r; SP.z = d.z + Math.cos(a) * r; SP.y = (d.y || 0) + d.boy * d.olcek * (.3 + d.rnd() * .6); EFEKT.kivilcim(SP, { n: 1, boy: .2, renk: '#c79bff' }); } }
  DUSMAN.tanim('yavruejder', {
    isit: d => [ates(d, 0)],   // ateş topu perde altında ısınır
    can: 82, hiz: 2.5, r: .5, boy: 1.2, agir: .05, sinif: 'uzak', mesafe: 4.6, renkPuf: '#c39bff',
    kur(d) {
      const u = sisU({ uKor: { value: 0 }, uIs: { value: 0 } });
      d.kk = KUKLA.kur({ ad: 'yavruejder', kontur: 3, isl: .5, u, parcalar, // uKor: karnında yükselen ateş, uIs: yüzü kurum
        desen: 'float kr=(1.-smoothstep(.10,.40,length((p-vec3(0.,.34+uKor*.30,.24))*vec3(1.,.75,.8))))*uKor; float ky=(1.-smoothstep(.04,.20,length(vec3(abs(p.x),p.y,p.z)-vec3(.25,.74,.26))))*smoothstep(.45,1.,uKor); c=mix(c,mix(R(255,120,20),R(255,240,120),max(kr,ky)),max(kr,ky)); duz=max(duz,max(kr,ky)*.8); float ks0=smoothstep(.42,.62,p.y+gr(p.xy*9.)*.22)*uIs*step(id,8.5); c=mix(c,vec3(.30,.24,.36)*(1.+.7*gr(p.xy*14.)),ks0*.72); isl*=1.-ks0;' + SIS,
        yuz: { ust: 'bas', goz: [[.175, .955, .315], .165], egim: .32, acik: .30, ag: [0, .725, .545], agEn: .155, iris: '#2fa86a', irisBoy: .80, tur: 'saf', ten: '#ff8a55', kas: false, kasRenk: '#c2443c', kasEn: .74, kasYuk: .22, kasKalin: .85, yanak: [[.30, .76, .33], .11], yanakRenk: '#ff3f5a', gulus: .7 } });
      d.u3 = u; d.grup.add(d.kk.grup);
    },
    basla(d) { d.kk.sifirla(); d.f3 = d.rnd() * 6; d.is3 = 0; d.kor3 = 0; d.dum3 = 1; },
    canlan(d, dt) {
      sis(d, dt); const k = d.kk, p = k.p, y = k.yuz, a = 1 - Math.exp(-16 * dt), h = d.hizO || 0, dr = d.durum, q = d.p; d.f3 += dt * (h > .12 ? 5 + 9 * h : 2.6); const f = d.f3, s = sn(f);
      let bx = -.24 + .03 * s, bz = 0, by = 0, gx = 0, gz = 0, gy = 0, kn = .15 + .12 * s, kor = 0, sk = 1, sy = 1, gz3 = 0, ay = 0, kl = 0, sel = 0;
      if (h > .12) { gz = .13 * s * h; bz = -.10 * s * h; gx = .14 * h; ay = .75 * s * h; gy = Math.abs(sn(f)) * .10 * h; kn = .45 + .55 * sn(f * 2); } // paytak koşu, kanat çırparak
      p.ayakL.rotation.x = ay; p.ayakR.rotation.x = -ay;
      if (d.is3 > 0) d.is3 -= dt; y.sersem(0);
      if (dr === 'uyari') { kor = q; bx = -.24 - .34 * q; gx = -.22 * q; kn = 1.05 * q; sk = 1 + .20 * q; sy = 1 + .06 * q; kl = -.9 * q; gz3 = -.12 * q; bz = .05 * sn(d.t * 46) * q; if (q > .75) y.hal('saskin'); else y.hal('mutlu').agiz(.35); if (q > .75) y.agiz(0); y.bak(0, .2); } // derin nefes: karnı kor gibi yükselir, yanakları şişer
      else if (dr === 'saldiri') { const v = Math.min(1, q * 5); kor = 1 - v; bx = -.12 - .10 * q; gx = .30 * (1 - q); gz = 0; kn = -.55 + q * .6; sk = .88 + .12 * q; sy = 1; kl = 1.1 * (1 - q); gz3 = .22 * (1 - q); y.hal('mutlu').kas(.7).agiz(.95); y.agiz(1.1 - .5 * q); }
      else if (dr === 'acik') { bx = -.10 + .08 * sn(d.t * 9); kn = -.55; gx = .06; sy = .94 + .05 * sn(d.t * 9); kl = .5; y.hal('yorgun'); y.agiz(.35 + .2 * sn(d.t * 9)); }
      else if (dr === 'sersem') { bz = .22 * sn(d.t * 8); bx = -.22; kn = -.45; kl = -.6; if (d.is3 > 0) { y.hal('saskin'); y.agiz(.35); y.kirp(sn(d.t * 5) > .8 ? 1 : 0); } else y.hal('sersem'); }
      else if (dr === 'yenildi') { y.kirp(0); y.hal(d.puf ? 'sevinc' : 'saskin'); kn = .5 + .7 * sn(d.t * 26); if (d.puf) { sel = 1; bz = .10 * sn(d.t * 7.5); } bx = -.2; d.is3 = 0; }
      else { y.kirp(0); if (d.is3 > 0) y.hal('uzgun').agiz(.1); else if (d.uyanik === false) y.hal('dur').kas(.45); else y.hal('mutlu').agiz(.35); const w = d.hedef ? SAVAS.sar(d.hedef.yon - d.yon) : 0; by = kis(w, -.6, .6) * .7; y.bak(kis(w * 1.5, -1, 1) * .6, .15); }
      if (dr !== 'sersem') y.kirp(0);
      don(p.govde, gx, 0, gz, a); p.govde.position.y = .20 + gy; p.govde.position.z += (gz3 - p.govde.position.z) * a; don(p.bas, bx, by, bz, a); boy(p.bas, sk, sy, sk > 1 ? 1 + (sk - 1) * .5 : 1, a); don(p.kanatL, 0, -.55 * kn, .55 * kn, a * 1.4 > 1 ? 1 : a * 1.4); don(p.kanatR, 0, .55 * kn, -.55 * kn, a * 1.4 > 1 ? 1 : a * 1.4); don(p.kolL, kl, 0, 0, a); don(p.kolR, sel ? -.15 : kl, 0, sel ? -1.25 - .6 * sn(d.t * 15) : 0, a); boy(p.kolR, sel ? 1.9 : 1, sel ? 1.9 : 1, sel ? 1.9 : 1, a); // sel: el sallar
      d.kor3 += (kor - d.kor3) * Math.min(1, dt * (kor > d.kor3 ? 14 : 8)); d.u3.uKor.value = d.kor3; d.u3.uIs.value += ((d.is3 > 0 ? kis(d.is3 * 2.2, 0, 1) : 0) - d.u3.uIs.value) * Math.min(1, dt * 14);
      if (window.EFEKT && (d.dum3 -= dt) < 0) { d.dum3 = d.is3 > 0 || dr === 'acik' ? .16 : dr === 'uyari' ? .3 : .75 + d.rnd() * .5; const o = d.olcek * .60, t = d.rnd() < .5 ? .2 : -.2, c = Math.cos(d.yon), e = sn(d.yon); P.x = d.x + e * o + c * t; P.z = d.z + c * o - e * t; P.y = d.y + (d.is3 > 0 ? 1.2 : 1.0) * d.olcek + (d.ucusY || 0); EFEKT.toz(P, { n: 1, boy: .09, renk: d.is3 > 0 ? '#5a5064' : '#e8dcd8', hiz: .5 }); }
    },
    saldirilar: [{ ad: 'top', menzil: [2.0, 8.5], uyari: 1.0, sure: .42, acik: 1.35, bekle: 2.3, ses: 'nefes', isaret: { tur: 'cizgi', boy: 5.2, en: .6 },
      yap(d, p) { if (d.vurdu || p < .12) return; d.vurdu = true; const o = d.olcek; const at = y => SAVAS.mermi({ x: d.x + sn(d.yon + y) * .6 * o, y: d.y + .8 * o, z: d.z + Math.cos(d.yon + y) * .6 * o, yon: d.yon + y, hiz: 5, r: .34, guc: 1, geriGuc: Math.round(d.canMax * (d.seckin ? .12 : .34)), gorunus: ates(d, y), donmez: true, renk: '#ff8a2a', geriVurulur: true, kaynak: d, omur: 2.6, itme: .8 });
        at(0); if (d.seckin) { at(.42); at(-.42); } d.ix -= sn(d.yon) * 2.6; d.iz -= Math.cos(d.yon) * 2.6; SAVAS.ses('ates', { guc: .6, hiz: 1.25 }); if (window.EFEKT) { P.x = d.x + sn(d.yon) * .7 * o; P.y = d.y + .8 * o; P.z = d.z + Math.cos(d.yon) * .7 * o; EFEKT.toz(P, { n: 5, boy: .25, renk: '#ffb060', yon: d.yon }); } } },
    { ad: 'solu', menzil: [0, 2.1], uyari: .8, sure: .4, acik: 1.3, bekle: 2.4, jeton: 'yakin', ses: 'nefes', isaret: { tur: 'yay', r: 2.0, aci: 1.1 }, // dibine girene kısa alev soluğu
      yap(d, p) { const o = d.olcek; if (d.ilk && window.EFEKT) { P.x = d.x + sn(d.yon) * 1.1 * o; P.y = d.y + .7 * o; P.z = d.z + Math.cos(d.yon) * 1.1 * o; if (EFEKT.buyu) EFEKT.buyu('ates', P, { boy: .75 * o }); SAVAS.ses('ates', { guc: .6, hiz: 1.4 }); } if (!d.vurdu && p < .6) d.vurdu = d.vurKutu({ bicim: { tur: 'yay', x: d.x, z: d.z, yon: d.yon, r: 2.0 * o, aci: 1.1 }, itme: .9 }) > 0; } }],
    vuruldu(d, o) { if (o.geriVurus) { d.is3 = 2.2; o.sersem = 2; if (window.EFEKT) { P.x = d.x; P.y = d.y + d.olcek; P.z = d.z; EFEKT.toz(P, { n: 9, boy: .38, renk: '#4a4258' }); } } },
    dost: { hal: 'el' }, el() { }
  });
})();
