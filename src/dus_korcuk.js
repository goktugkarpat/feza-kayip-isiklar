/* Korcuk: pofuduk alev damlası, el ele gezer (Ejderha Vadisi, yakın, küçük, 4'lü). Son ikisi yalnız kalınca birleşip irileşir; iri olan vurulunca yeniden ikiye ayrılır. Sahibi: dusman3. */
(function () {
  'use strict';
  const sn = Math.sin, cs = Math.cos, PI = Math.PI, kis = MV.kis, S = SEKIL, P = { x: 0, y: 0, z: 0 };
  const don = (k, x, y, z, a) => { const r = k.rotation; r.x += (x - r.x) * a; r.y += (y - r.y) * a; r.z += (z - r.z) * a; }, uT = { value: 0 };
  function parcalar() {
    const A = '#ffd23e', B = '#ff9226', C = '#ff5426', D = '#e8324a';
    return [
      { ad: 'govde', mil: [0, .10, 0], g: { tur: 'boya', g: S.hamur([
        { top: [0, .42, 0], r: [.40, .34, .36], renk: A, kemik: 'govde' }, { top: [0, .62, -.03], r: [.31, .28, .29], renk: B, kemik: 'govde' },
        { kap: [[0, .84, -.05], [.04, 1.04, -.07]], r0: .19, r1: .10, renk: C, kemik: 'uc1', k: .20 }, { kap: [[.04, 1.06, -.07], [-.07, 1.42, -.02]], r0: .095, r1: .012, renk: D, kemik: 'uc2', k: .16 },
        { kap: [[.27, .62, -.08], [.44, .95, -.12]], r0: .14, r1: .02, cift: true, renk: C, kemik: 'yan', k: .16 }, { kap: [[0, .66, -.24], [0, .98, -.34]], r0: .16, r1: .025, renk: C, kemik: 'govde', k: .16 },
        { boya: [0, .36, .34], r: [.24, .20, .22], renk: '#fff3a0', sert: .2 }], { k: .17, n: 23, gecis: .8, golge: .6 }) } },
      { ad: 'uc1', ust: 'govde', mil: [0, .82, -.05], yay: { uc: [0, .3, 0], sert: 60, sonum: 6, sallan: .10, hiz: 5 } }, { ad: 'uc2', ust: 'uc1', mil: [.04, 1.05, -.07], yay: { uc: [-.05, .26, 0], sert: 45, sonum: 5, sallan: .22, hiz: 6.3 } },
      { ad: 'yan', cift: true, ust: 'govde', mil: [.27, .62, -.08], yay: { uc: [.16, .3, 0], sert: 55, sonum: 5, sallan: .14, hiz: 5.6 } },
      { ad: 'kol', cift: true, ust: 'govde', mil: [.33, .44, .08], g: [{ g: S.boru([[.32, .44, .08], [.45, .40, .13], [.55, .41, .15]], .07, .055, { kes: 7, seg: 4 }), renk: B }, { g: S.top(.095, { seg: 8 }), konum: [.58, .42, .15], renk: ['#ff9226', '#ffe45a'] }] },
      { ad: 'ayak', cift: true, mil: [.16, .14, .04], g: { g: S.hamur([{ top: [.17, .08, .09], r: [.13, .085, .17] }], { n: 6 }), renk: ['#4a2440', '#8a3a50'], tur: 'parlak' } }];
  }
  const L = () => DUSMAN.canli, koz = e => e.tur === 'korcuk' && e.kk && !e.seckin;
  function ayril(d) { // iri korcuk çözülür: saklı kardeş yanından fırlar
    const e = d.es3; d.iri3 = false; d.es3 = null; d.yal3 = 0; d.olcek = 1; d.r = .42; d.boy = 1.1; d.ezik = 1; if (!e || e.durum === 'yenildi') return; e.sakli3 = null; e.dokunulmaz = false; e.grup.visible = true; e.r = .42; e.yal3 = 0; e.x = d.x + cs(d.yon) * .5; e.z = d.z - sn(d.yon) * .5; d.x -= cs(d.yon) * .5; d.z += sn(d.yon) * .5; e.ix = cs(d.yon) * 5; e.iz = -sn(d.yon) * 5; d.ix = -e.ix; d.iz = -e.iz; e.durum = 'gez'; e.sersemlet(1.2);
    P.x = d.x; P.y = d.y + .8; P.z = d.z; if (window.EFEKT) EFEKT.puf(P, { renk: '#ffc05a', boy: .9 }); SAVAS.ses('puf', { guc: .8, hiz: 1.2 });
  }
  function birles(d, e) { d.iri3 = true; d.es3 = e; d.olcek = 1.62; d.r = .70; d.boy = 1.5; d.ezik = -.7; e.sakli3 = d; e.dokunulmaz = true; e.grup.visible = false; e.r = .01; d.sersemlet(.35); d.bir3 = .5; P.x = d.x; P.y = d.y + .9; P.z = d.z; if (window.EFEKT) { EFEKT.puf(P, { renk: '#ff8a3a', boy: 1.2 }); EFEKT.halka(P, { boy: 1.8, renk: '#ffd23a' }); } SAVAS.ses('puf', { guc: .9, hiz: .6 }); }
  /* unutma sisi: ayaktan yükselen mor pus + yanıp sönen küçük yıldızlar; yenilince (kendini hatırlayınca) dağılır */
  const SIS = 'float bs=smoothstep(0.62,.0,p.y+gr(vec2(p.x*3.+p.z*2.,p.y*2.-uBt))*.36)*uBuyu; c=mix(c,mix(c*vec3(.70,.56,1.)+vec3(.08,.02,.16),vec3(.36,.20,.74),.45),bs*.75); { vec2 sg=vec2(p.x+p.z*.7,p.y-uBt*.10)*8., sh=floor(sg), sf=fract(sg)-.5; float sr=hs(sh), st=max(0.,sin(uBt*7.+sr*40.)), sy=(1.-ks(0.,abs(sf.x)*abs(sf.y)*16.+length(sf)*.8-.44*st))*step(.66,sr)*uBuyu*smoothstep(1.15,0.35,p.y); c=mix(c,vec3(.95,.84,1.),sy); duz=max(duz,sy); }', SP = { x: 0, y: 0, z: 0 };
  const sisU = u => Object.assign(u || {}, { uBuyu: { value: 1 }, uBt: { value: 0 } });
  function sis(d, dt) { const u = d.kk.u, yen = d.durum === 'yenildi'; u.uBt.value = (u.uBt.value + dt * .5) % 50; u.uBuyu.value += ((yen ? 0 : 1) - u.uBuyu.value) * (1 - Math.exp(-6 * dt)); if (!yen && window.EFEKT && EFEKT.kivilcim && (d.sisT = (d.sisT || .6) - dt) < 0) { d.sisT = .9 + d.rnd() * .9; const a = d.rnd() * 6.28, r = d.r * d.olcek; SP.x = d.x + Math.sin(a) * r; SP.z = d.z + Math.cos(a) * r; SP.y = (d.y || 0) + d.boy * d.olcek * (.3 + d.rnd() * .6); EFEKT.kivilcim(SP, { n: 1, boy: .2, renk: '#c79bff' }); } }
  DUSMAN.tanim('korcuk', {
    can: 82, hiz: 2.6, r: .42, boy: 1.1, agir: 0, sinif: 'yakin', mesafe: 1.5, renkPuf: '#c39bff', renkVur: '#ffb52e',
    kur(d) { d.kk = KUKLA.kur({ ad: 'korcuk', kontur: 3, isl: .25, u: sisU({ uFt: uT }), parcalar, // gövdesinde yukarı akan yumuşak alev lekeleri
        desen: 'if(id<.5){ float al=gr(vec2(p.x*4.+p.z*2.,p.y*3.2-uFt*1.7)); c=mix(c,min(c*1.25+vec3(.08,.10,.02),1.),smoothstep(.50,.62,al)*.55); c=mix(c,c*vec3(.94,.70,.66),(1.-smoothstep(.34,.44,al))*smoothstep(.35,.9,p.y)*.6); duz=max(duz,.52); }' + SIS,
        yuz: { ust: 'govde', goz: [[.150, .560, .285], .155], egim: .34, acik: .26, ag: [0, .375, .365], agEn: .125, iris: '#b03a1e', irisBoy: .76, ten: '#ffb03a', kas: false, kasRenk: '#c8481e', kasEn: .74, kasYuk: .22, kasKalin: .85, tur: 'saf', yanak: [[.27, .42, .27], .085], yanakRenk: '#ff4a3a', gulus: .8 } }); d.grup.add(d.kk.grup); },
    basla(d) { d.kk.sifirla(); d.f3 = d.rnd() * 6; d.iri3 = false; d.es3 = null; d.sakli3 = null; d.yal3 = 0; d.bir3 = 0; },
    yenildi(d) { if (d.es3) ayril(d); },
    canlan(d, dt) {
      if (d.sakli3) { const m = d.sakli3; if (m.es3 !== d) { d.sakli3 = null; d.dokunulmaz = false; d.grup.visible = true; d.r = .42; } else { d.x = m.x; d.z = m.z; d.vx = d.vz = d.ix = d.iz = 0; d.dokunulmaz = true; d.grup.visible = false; d.durum = 'sersem'; d.sersemSn = .39; d.t = 0; return; } }
      sis(d, dt); const k = d.kk, p = k.p, y = k.yuz, a = 1 - Math.exp(-17 * dt), h = d.hizO || 0, dr = d.durum, q = d.p, T = ZAMAN.t; uT.value = T % 500; d.f3 += dt; if (d.bir3 > 0) d.bir3 -= dt;
      /* kardeşini gör: yakındaysa el ele; yalnız iki kişi kaldıysa birleşme sayacı */
      let es = null, u = 1e9, say = 0; const C = L(); for (let i = 0; i < C.length; i++) { const e = C[i]; if (e === d || !koz(e) || e.sakli3) continue; say++; const m = Math.hypot(e.x - d.x, e.z - d.z); if (m < u) { u = m; es = e; } }
      if (say === 1 && !d.iri3 && !es.iri3 && koz(d) && dr !== 'yenildi' && C.indexOf(d) >= 0) { d.yal3 += dt; if (d.yal3 > 6 && dr === 'gez' && es.durum === 'gez' && C.indexOf(d) < C.indexOf(es)) { if (u < 1.05) birles(d, es); else { const mx = (d.x + es.x) / 2, mz = (d.z + es.z) / 2, v = 4.5 * dt / u; d.x += (mx - d.x) * v * 2; d.z += (mz - d.z) * v * 2; es.x += (mx - es.x) * v * 2; es.z += (mz - es.z) * v * 2; } } } else d.yal3 = 0;
      let gx = 0, gz = 0, gy = 0, sy = 1, kz = .25 + .1 * sn(d.f3 * 5), kx = 0, ay = 0, sel = 0, f = T * 9.5;
      if (dr === 'uyari') { sy = 1 - .30 * q; gx = -.22 * q; kz = -.5 * q; kx = .9 * q; gz = .06 * sn(d.t * 44) * q; if (q > .6) y.hal('saskin'); else y.hal('mutlu').agiz(.35); }
      else if (dr === 'saldiri') { sy = 1.22 - .3 * q; gx = .16 * (1 - q); kz = 1.1; kx = -.6; ay = .7; y.hal('mutlu').kas(.7).agiz(.95); }
      else if (dr === 'acik') { sy = .80 + .05 * sn(d.t * 10); kz = -.25; gx = .04; y.hal('yorgun'); y.agiz(.3 + .2 * sn(d.t * 10)); }
      else if (dr === 'sersem') { gz = .2 * sn(d.t * 9); kz = .5 * sn(d.t * 9); y.hal(d.bir3 > 0 ? 'sevinc' : 'sersem'); }
      else if (dr === 'yenildi') { y.hal(d.puf ? 'sevinc' : 'saskin'); kz = .2; if (d.puf) { sel = 1; gz = .10 * sn(d.t * 7.5); } }
      else { const z = Math.abs(sn(f)); gy = z * (.05 + .13 * h); sy = .92 + .14 * z; gz = .08 * sn(f) * h; ay = .5 * sn(f) * h; if (es && u < 1.7) { kz = .75 + .2 * sn(f); } if (d.yal3 > 4.5) y.hal('sevinc'); else y.hal('mutlu').agiz(.35); y.bak(kis(SAVAS.sar(d.hedef.yon - d.yon), -1, 1) * .6, .15); }
      don(p.govde, gx - .20, 0, gz, a); p.govde.position.y = .10 + gy; const g = p.govde.scale; g.y += (sy - g.y) * a; g.x = g.z = 1 / Math.sqrt(g.y); don(p.kolL, kx, 0, kz, a); don(p.kolR, kx, 0, sel ? -.75 - .5 * sn(d.t * 15) : -kz, a); // sel: el sallar
      don(p.ayakL, ay, 0, 0, a); don(p.ayakR, -ay, 0, 0, a);
    },
    saldirilar: [{ ad: 'hop', menzil: [0, 3], uyari: .75, sure: .42, acik: 1.25, bekle: 2.0, kosul: d => !d.iri3 && !d.sakli3, isaret: { tur: 'cizgi', boy: 2.6, en: .9 },
      yap(d, p, dt) { d.atil(p, dt, 2.6); d.ucusY = sn(PI * p) * .55; if (!d.vurdu && p > .25) d.vurdu = d.vurKutu({ bicim: { tur: 'daire', x: d.x, z: d.z, r: d.r + .15 }, itme: .7 }) > 0; if (p >= 1) d.ucusY = 0; } },
    { ad: 'ez', menzil: [0, 5], uyari: 1.0, sure: .62, acik: 1.6, bekle: 1.6, kosul: d => d.iri3, isaret: { tur: 'daire', r: 1.5, hedefte: true },
      yap(d, p) { if (d.ilk) { d.ax3 = d.x; d.az3 = d.z; } const e = Math.min(1, p * 1.12); d.x = MV.kar(d.ax3, d.nisan.x, e); d.z = MV.kar(d.az3, d.nisan.z, e); d.ucusY = sn(PI * e) * 1.9; if (!d.vurdu && e >= 1) { d.vurdu = true; d.ucusY = 0; d.ezik = .9; d.vurKutu({ bicim: { tur: 'daire', x: d.x, z: d.z, r: 1.8 }, itme: 1.6 }); P.x = d.x; P.y = d.y + .1; P.z = d.z; if (window.EFEKT) { EFEKT.halka(P, { boy: 1.9, renk: '#ffb03a', yatik: true }); EFEKT.patla(P, { tur: 'ates', boy: 1.0 }); } SAVAS.ses('vurAgir', { guc: .8 }); if (window.KAMERA && KAMERA.it) KAMERA.it(4, .15); } } }],
    vuruldu(d, o) { if (d.iri3) { ayril(d); o.sersem = Math.max(o.sersem || 0, 1.2); o.guc *= .5; } else d.yal3 = Math.min(d.yal3, 3); },
    dost: { hal: 'el' }, el() { }
  });
})();
