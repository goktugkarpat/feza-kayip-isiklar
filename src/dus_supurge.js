/* Süpürge: kocaman bıyıklı büyülü süpürge (Kayıp Kütüphane, yakın, orta). Geniş süpürür, yoldaki mermileri de süpürür; sonra tozdan hapşırır. Sahibi: dusman3. */
(function () {
  'use strict';
  const sn = Math.sin, cs = Math.cos, PI = Math.PI, kis = MV.kis, S = SEKIL, P = { x: 0, y: 0, z: 0 }, B = { tur: 'yay', x: 0, z: 0, yon: 0, r: 2.6, aci: 2.8 };
  const don = (k, x, y, z, a) => { const r = k.rotation; r.x += (x - r.x) * a; r.y += (y - r.y) * a; r.z += (z - r.z) * a; }, boy = (k, x, y, z, a) => { const s = k.scale; s.x += (x - s.x) * a; s.y += (y - s.y) * a; s.z += (z - s.z) * a; };
  const SAMAN = ['#c9822a', '#ffd25e'], IP = ['#c22f55', '#ff6f8a'];
  function parcalar() {
    const tel = []; for (let s = 0; s < 2; s++) { const n = s ? 8 : 10; for (let i = 0; i < n; i++) { const a = (i + s * .5) / n * 2 * PI, r = s ? .30 : .27, e = .50 - s * .12; tel.push({ g: YP[s], M: new THREE.Matrix4().compose(new THREE.Vector3(sn(a) * r, .80 - s * .06, cs(a) * r), new THREE.Quaternion().setFromEuler(new THREE.Euler(PI - e, a, 0, 'YXZ')), new THREE.Vector3(1, 1 + .10 * sn(i * 2.3), 1)), renk: s ? ['#fff0a0', '#f0ac40'] : ['#ffd05a', '#c47a24'], tur: 'yaprak', cizgi: .8 }); } }
    const biyik = S.boru([[.02, .985, .47], [.17, .93, .50], [.33, .93, .42], [.46, 1.05, .33], [.40, 1.15, .32]], .10, .03, { kes: 7, seg: 8, r: t => .035 + .075 * Math.pow(sn(PI * Math.min(1, .22 + t * .78)), .8) });
    return [
      { ad: 'govde', mil: [0, .62, 0] },
      { ad: 'etek', ust: 'govde', mil: [0, .82, 0], yay: { uc: [0, -.6, 0], sert: 85, sonum: 7, guc: 1.3 }, g: [{ g: S.tombul([[0, .16], [.42, .20], [.34, .60], [0, .86]], 11), renk: ['#b8702a', '#f0b04a'], tur: 'boya' }, ...tel] },
      { ad: 'bas', ust: 'govde', mil: [0, .84, 0], g: [{ tur: 'boya', g: S.hamur([{ top: [0, 1.08, .02], r: [.40, .33, .37], renk: '#f6c25a' }, { top: [0, 1.32, 0], r: [.24, .18, .23], renk: '#e8a83e' }, { top: [0, 1.02, .22], r: [.27, .19, .20], renk: '#ffdc8a' }], { k: .16, n: 13, gecis: .5 }) },
        { g: S.halka(.33, .055, { seg: 13, kes: 5 }), konum: [0, .82, 0], donme: [PI / 2, 0, 0], renk: IP, tur: 'kumas' }, { g: S.halka(.22, .036, { seg: 11, kes: 4 }), konum: [0, 1.43, 0], donme: [PI / 2, 0, 0], renk: IP, tur: 'kumas' },
        ] },
      { ad: 'burun', ust: 'bas', mil: [0, 1.06, .40], g: { g: S.top(.115, { seg: 9, y: .92 }), konum: [0, 1.075, .47], renk: ['#e0506a', '#ff94a0'], tur: 'parlak' } },
      { ad: 'biyik', cift: true, ust: 'bas', mil: [.03, .99, .44], yay: { uc: [.42, .05, -.1], sert: 100, sonum: 6, sallan: .05, hiz: 3 }, g: { g: biyik, renk: ['#4a2436', '#8a4a4e'], tur: 'parlak' } },
      { ad: 'sap', ust: 'bas', mil: [0, 1.42, 0], yay: { uc: [0, .6, 0], sert: 150, sonum: 7, guc: .8 }, g: [{ g: S.boru([[0, 1.40, 0], [.03, 1.95, -.02], [-.03, 2.48, 0]], .075, .062, { kes: 8, seg: 5 }), renk: ['#8a4a8e', '#c88ad8'], tur: 'tahta' }, { g: S.halka(.085, .028, { seg: 9, kes: 5 }), konum: [.02, 1.80, -.015], donme: [PI / 2, 0, 0], renk: '#ffd257', tur: 'metal' }, { g: S.halka(.08, .028, { seg: 9, kes: 5 }), konum: [-.01, 2.34, -.005], donme: [PI / 2, 0, 0], renk: '#ffd257', tur: 'metal' }, { g: S.top(.145, { seg: 9 }), konum: [-.03, 2.58, 0], renk: ['#e89a2a', '#ffe680'], tur: 'parlak' }] }];
  }
  const YP = [S.yaprak(.29, .74, .35, { seg: 3, kes: 5, kalin: .35, uc: .5 }), S.yaprak(.29, .62, .45, { seg: 3, kes: 5, kalin: .4, uc: .5 })];
  /* unutma sisi: ayaktan yükselen mor pus + yanıp sönen küçük yıldızlar; yenilince (kendini hatırlayınca) dağılır */
  const SIS = 'float bs=smoothstep(0.81,.0,p.y+gr(vec2(p.x*3.+p.z*2.,p.y*2.-uBt))*.36)*uBuyu; c=mix(c,mix(c*vec3(.70,.56,1.)+vec3(.08,.02,.16),vec3(.36,.20,.74),.45),bs*.75); { vec2 sg=vec2(p.x+p.z*.7,p.y-uBt*.10)*8., sh=floor(sg), sf=fract(sg)-.5; float sr=hs(sh), st=max(0.,sin(uBt*7.+sr*40.)), sy=(1.-ks(0.,abs(sf.x)*abs(sf.y)*16.+length(sf)*.8-.44*st))*step(.66,sr)*uBuyu*smoothstep(1.49,0.45,p.y); c=mix(c,vec3(.95,.84,1.),sy); duz=max(duz,sy); }', SP = { x: 0, y: 0, z: 0 };
  const sisU = u => Object.assign(u || {}, { uBuyu: { value: 1 }, uBt: { value: 0 } });
  function sis(d, dt) { const u = d.kk.u, yen = d.durum === 'yenildi'; u.uBt.value = (u.uBt.value + dt * .5) % 50; u.uBuyu.value += ((yen ? 0 : 1) - u.uBuyu.value) * (1 - Math.exp(-6 * dt)); if (!yen && window.EFEKT && EFEKT.kivilcim && (d.sisT = (d.sisT || .6) - dt) < 0) { d.sisT = .9 + d.rnd() * .9; const a = d.rnd() * 6.28, r = d.r * d.olcek; SP.x = d.x + Math.sin(a) * r; SP.z = d.z + Math.cos(a) * r; SP.y = (d.y || 0) + d.boy * d.olcek * (.3 + d.rnd() * .6); EFEKT.kivilcim(SP, { n: 1, boy: .2, renk: '#c79bff' }); } }
  DUSMAN.tanim('supurge', {
    can: 175, hiz: 2.3, r: .56, boy: 1.9, agir: .3, sinif: 'yakin', mesafe: 1.9, renkPuf: '#c39bff', parca: 'odun', parcaRenk: '#f2b846', ses: 'vurAhsap',
    kur(d) { d.kk = KUKLA.kur({ ad: 'supurge', kontur: 3.2, isl: .3, u: sisU(), desen: SIS, parcalar, yuz: { ust: 'bas', goz: [[.165, 1.225, .275], .160], egim: .36, acik: .20, iris: '#3f8a5a', ten: '#ffd98a', kas: false, kasRenk: '#8a4a4e', kasEn: .74, kasYuk: .22, kasKalin: 1.25, tur: 'saf', yanak: [[.31, 1.09, .24], .09] } }); d.grup.add(d.kk.grup); },
    basla(d) { d.kk.sifirla(); d.f3 = d.rnd() * 6; d.toz3 = 0; d.hap3 = 0; },
    canlan(d, dt) {
      sis(d, dt); const k = d.kk, p = k.p, y = k.yuz, a = 1 - Math.exp(-15 * dt), h = d.hizO || 0, dr = d.durum, q = d.p, sup = d.s && d.s.ad === 'supur'; d.f3 += dt * (3 + 6 * h); const f = d.f3, s = sn(f);
      let gx = -.10, gy = 0, gz = .04 * s, yk = 0, bx = -.10, by = 0, ex = 0, ey = 1, en = 1, br = 1, bi = .06 * s, sert = a;
      if (h > .12) { gz = .24 * s * h; yk = Math.abs(cs(f)) * .13 * h; gy = .35 * s * h; ex = -.12 * h; } // iki yana süpüre süpüre yürür
      if (dr === 'uyari' && sup) { gy = -1.25 * q; gx = .10 * q; gz = -.32 * q; ey = 1 + .08 * q; en = 1 + .12 * q; bi = -.25 * q + .05 * sn(d.t * 40) * q; by = 1.0 * q; y.hal('mutlu').agiz(.35); }
      else if (dr === 'saldiri' && sup) { const v = kis(q / .62, 0, 1), e = v * v * (3 - 2 * v); gy = -1.4 + 2.9 * e; gx = -.72 * sn(PI * Math.min(1, .12 + v * .8)); gz = .35 * (e - .5); en = 1.38; ey = 1.22; yk = .16 * sn(PI * v); bi = .5 * (1 - v); by = -gy * .55; bx = .30; sert = Math.min(1, dt * 40); y.hal('mutlu').kas(.7).agiz(.95); }
      else if (dr === 'uyari') { gx = -.30 * q; yk = .35 * q; bi = .35 * q; ey = 1 + .12 * q; y.hal('saskin'); }
      else if (dr === 'saldiri') { const v = Math.min(1, q * 3); gx = .28 * v * (1 - q); yk = .4 * (1 - v); ey = 1 - .25 * v * (1 - q); en = 1 + .4 * v * (1 - q); y.hal('mutlu').kas(.7).agiz(.95); }
      else if (dr === 'acik') { // hap… hap… şu! (iki kez)
        const z = (q * 2) % 1, i = z < .62 ? z / .62 : 0, c = z >= .62 ? 1 - (z - .62) / .38 : 0; bx = -.42 * i + .42 * c; gx = -.12 - .10 * i + .26 * c; br = 1 + .75 * i * (.9 + .1 * sn(d.t * 40)); bi = -.2 * i + .75 * c; ey = 1 + .06 * i - .20 * c; en = 1 + .22 * c; sert = c > .5 ? Math.min(1, dt * 40) : a; y.hal('uzgun'); y.kirp(i > .5 || c > .2 ? 1 : .3);
        if (c > .7 && !d.hap3) { d.hap3 = 1; d.ezik = .35; const o = d.olcek; P.x = d.x + sn(d.yon) * .7 * o; P.y = d.y + 1.0 * o; P.z = d.z + cs(d.yon) * .7 * o; if (window.EFEKT) EFEKT.toz(P, { n: 10, boy: .38 * o, renk: '#f0e2c4', hiz: 1.3, yon: d.yon }); SAVAS.ses('hapsu', { guc: .8 }); d.ix -= sn(d.yon) * 2.4; d.iz -= cs(d.yon) * 2.4; } if (c === 0) d.hap3 = 0; }
      else if (dr === 'sersem') { gz = .22 * sn(d.t * 8); bi = .3 * sn(d.t * 11); y.hal('sersem'); }
      else if (dr === 'yenildi') { y.hal(d.puf ? 'sevinc' : 'saskin'); bi = .05 + .22 * sn(d.t * 16); if (d.puf) { gz = .30 * sn(d.t * 11); by = 0; bx = .05; yk = .06 * Math.abs(sn(d.t * 11)); } }
      else { y.hal('dur').kas(.45); const w = SAVAS.sar(d.hedef.yon - d.yon); by = kis(w, -.6, .6) * .6 - gy * .7; y.bak(kis(w, -1, 1) * .6, .12); }
      if (dr !== 'acik') { y.kirp(0); d.hap3 = 0; }
      const g = p.govde.rotation; don(p.govde, gx, gy, gz, sert); g.order = 'YXZ'; p.govde.position.y += (.62 + yk - p.govde.position.y) * sert; don(p.bas, bx, by, 0, sert); don(p.etek, ex, 0, 0, a); boy(p.etek, en, ey, en, a); boy(p.burun, br, br, br, sert); don(p.biyikL, 0, 0, bi, sert); don(p.biyikR, 0, 0, -bi, sert);
      if (window.EFEKT && (h > .3 || dr === 'saldiri' && sup) && (d.toz3 -= dt) < 0) { d.toz3 = dr === 'saldiri' ? .05 : .28; const w = dr === 'saldiri' ? d.yon + p.govde.rotation.y : d.yon + PI, r = dr === 'saldiri' ? 1.7 * d.olcek : .3; P.x = d.x + sn(w) * r; P.y = d.y + .12; P.z = d.z + cs(w) * r; EFEKT.toz(P, { n: dr === 'saldiri' ? 3 : 1, boy: dr === 'saldiri' ? .34 : .18, renk: '#e6d8c0' }); }
    },
    saldirilar: [{ ad: 'supur', menzil: [0, 3.2], uyari: .9, sure: .5, acik: 1.7, bekle: 2.2, agirlik: 2, isaret: { tur: 'yay', r: 2.6, aci: 2.8 },
      yap(d, p, dt) { const o = d.olcek > 1 ? 1.2 : 1; if (d.ilk) { SAVAS.ses('savur', { guc: .8, hiz: .7 }); if (SAVAS.hilal) SAVAS.hilal({ x: d.x, y: d.y, z: d.z, yon: d.yon, r: 2.6 * o, aci: 2.8, ters: 1, renk: '#ffe6b0', h: .45, sure: .42 }); } if (p < .3) d.ileri(1.6, dt);
        if (!d.vurdu && p > .12 && p < .7) { B.x = d.x; B.z = d.z; B.yon = d.yon; B.r = 2.6 * o; d.vurdu = d.vurKutu({ bicim: B, itme: 3 }) > 0; }
        if (p < .7) { const M = SAVAS.mermiler; for (let i = 0; i < M.length; i++) { const m = M[i]; if (!m.bitti && m.takim === 'dost' && !m.yay && Math.hypot(m.x - d.x, m.z - d.z) < 2.7 * o) m.yonDegistir(Math.atan2(m.x - d.x, m.z - d.z), m.hiz, 'dusman'); } } } }, // gelen mermiyi de süpürüp geri yollar
    { ad: 'pat', menzil: [0, 4.2], uyari: .8, sure: .5, acik: 1.3, bekle: 3, isaret: { tur: 'cizgi', boy: 3.2, en: 1.2 }, // zıplayıp önüne oturur
      yap(d, p, dt) { d.atil(p, dt, 2.8); d.ucusY = sn(PI * p) * .8; if (!d.vurdu && p > .3) d.vurdu = d.vurKutu({ bicim: { tur: 'daire', x: d.x, z: d.z, r: d.r + .2 }, itme: 1 }) > 0; if (p >= 1) { d.ucusY = 0; d.ezik = .6; P.x = d.x; P.y = d.y + .1; P.z = d.z; if (window.EFEKT) EFEKT.toz(P, { n: 9, boy: .42, renk: '#e6d8c0' }); } } }],
    dost: { hal: 'el' }, el() { }
  });
})();
