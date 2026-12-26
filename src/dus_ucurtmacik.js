/* Uçurtmacık: kâğıt balık uçurtma. Gövdesi yüksekte, ipi ve parlak püskülü yerde sürünür; püsküle vurunca pat diye yere yapışır. Sahibi: dusman2. */
(function () {
  'use strict'; if (!window.DUSMAN || !window.KUKLA) return;
  const S = SEKIL, PI = Math.PI, sin = Math.sin, cos = Math.cos, kis = MV.kis, P = { x: 0, y: 0, z: 0 }, Y = .46;
  // çıtalı kâğıt yüzgeç: köşeler xy düzleminde, hafif kabarık
  function kagit(N, bom, k) { const sh = new THREE.Shape(); N.forEach((n, i) => i ? sh.lineTo(n[0], n[1]) : sh.moveTo(n[0], n[1])); sh.closePath(); const g = new THREE.ExtrudeGeometry(sh, { depth: .02, bevelEnabled: true, bevelThickness: .012, bevelSize: .02, bevelSegments: 1 }), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) + (bom || 0) * p.getX(i) * p.getX(i)); g.computeVertexNormals(); return { g, renk: k, tur: 'kumas', cizgi: .9 }; }
  const C = r => new THREE.Color(r), serit = (a, b, f) => { const x = C(a), y = C(b); return (px, py, z, nx, ny, nz, c) => c.copy(f(px, py) ? x : y); };
  const cita = (a, b) => ({ g: S.boru([a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], b], .022, .018, { kes: 5, seg: 3 }), renk: '#b97a44', cizgi: .5 });
  const kur = () => KUKLA.kur({
    ad: 'ucurtmacik', kontur: 3, isl: .2, u: sisU(), desen: SIS,
    parcalar: () => [
      { ad: 'govde', mil: [0, Y, 0], g: [{ tur: 'pul', g: S.hamur([
        { top: [0, Y, .20], r: [.36, .33, .38], renk: '#ff6a52' }, { top: [0, Y - .02, -.14], r: [.28, .25, .42], renk: '#ff9a4a' }, { top: [0, Y - .10, .30], r: [.27, .20, .30], renk: '#ffe9bf', k: .1 }, { boya: [0, Y, -.16], r: [.6, .6, .075], renk: '#fff3d6', sert: 1 }, { boya: [0, Y, -.40], r: [.6, .6, .07], renk: '#fff3d6', sert: 1 }], { k: .14, n: 14, gecis: .25 }) },
        { g: S.halka(.15, .040, { kes: 6, seg: 14 }), konum: [0, Y - .10, .545], donme: [-.15, 0, 0], olcek: [1.35, .62, 1], renk: '#d63a48', tur: 'parlak', cizgi: .7 }, { g: S.top(.14, { seg: 10, z: .3 }), konum: [0, Y - .10, .535], donme: [-.15, 0, 0], olcek: [1.3, .58, 1], renk: '#5a1838', tur: 'duz', cizgi: 0 },
        ...[1, -1].map(s => ({ g: S.boru([[s * .20, Y - .14, .50], [s * .30, Y - .22, .58], [s * .40, Y - .17, .62]], .03, .014, { kes: 5, seg: 5 }), renk: '#ffd23a', cizgi: .6 })),
        ...[[.42, -.12, .30, '#ffd23a'], [.46, -.38, .42, '#3fb8e8'], [.34, -.62, .5, '#ffd23a']].map((a, i) => ({ g: S.yaprak(.24, a[0], .5, { kalin: .16, seg: 4 }), konum: [0, Y + .24 - i * .03, .16 + a[1] * .7], donme: [-.75 - i * .2, 0, 0], renk: [a[3], '#fff6d8'], tur: 'kumas', cizgi: .8 }))] },
      { ad: 'yuzgec', cift: true, ust: 'govde', mil: [.26, Y, .06], yerel: true, g: [Object.assign(kagit([[0, .30], [.40, .40], [1.0, .04], [.72, -.12], [.60, -.46], [.28, -.36], [0, -.26]], -.12, serit('#3fb8e8', '#fff3d6', (x, y) => ((x * 1.25 - y * .5) % .36 + .36) % .36 < .21)), { donme: [-PI / 2 + .42, 0, 0] }), cita([0, .02, 0], [.94, .05, -.03]), cita([.02, .02, .02], [.56, -.14, .40])].map(e => e.donme ? e : Object.assign(e, { konum: [0, .02, 0] })) },
      { ad: 'kuy1', ust: 'govde', mil: [0, Y, -.50], yay: { uc: [0, 0, -.4], sert: 70, sonum: 5, guc: 1.2, sallan: .16, hiz: 5 }, g: { g: S.boru([[0, Y, -.46], [0, Y, -.66], [0, Y, -.80]], .15, .07, { kes: 7, seg: 4 }), renk: '#3fb8e8', tur: 'kumas' } },
      { ad: 'kuy2', ust: 'kuy1', mil: [0, Y, -.78], yay: { uc: [0, 0, -.4], sert: 55, sonum: 4, guc: 1.4, sallan: .22, hiz: 5 }, yerel: true, g: [Object.assign(kagit([[0, 0], [.18, -.10], [.46, -.52], [.20, -.40], [0, -.56], [-.20, -.40], [-.46, -.52], [-.18, -.10]], 0, serit('#ffd23a', '#ff6a52', (x, y) => y > -.30)), { donme: [PI / 2 + .55, 0, 0] })] },
      { ad: 'ip', mil: [0, 0, 0], g: { g: S.boru([[0, 0, 0], [0, -.10, .3], [0, -.12, .65], [0, 0, 1]], .022, .022, { kes: 5, seg: 8 }), renk: '#fff3d6', cizgi: .7 } },
      { ad: 'puskul', mil: [0, 0, 0], g: [{ g: S.halka(.11, .042, { kes: 6, seg: 12 }), konum: [0, .20, .12], donme: [1.2, 0, 0], renk: '#ffd23a', tur: 'metal' }, { g: S.top(.12, { seg: 10 }), konum: [0, .17, -.04], renk: ['#ff4f9a', '#ff9ac8'], tur: 'parlak' }, ...[-2, -1, 0, 1, 2].map(i => ({ g: S.yaprak(.19, .46, .5, { kalin: .35, seg: 4, uc: 1.2 }), konum: [0, .15, -.08], donme: [-1.5, i * .38, 0], renk: i % 2 ? ['#ffd23a', '#fff0a0'] : ['#ff4f9a', '#ff9ac8'], tur: 'kumas', cizgi: .8 }))] }],
    yuz: { ust: 'govde', goz: [[.205, Y + .185, .335], .180], egim: .42, acik: .34, tur: 'saf', iris: '#2f8fe0', irisBoy: .70, ten: '#ff8a64', kas: false, kasRenk: '#b8483e', kasEn: .74, kasYuk: .22, kasKalin: .9 }
  });
  const YUK = 1.5;
  function yapis(d) { if (d.durum === 'yenildi' || d.T.yer) return; d.T.vy = -11; d.T.pat = true; d.sersemlet(2 / (d.seckin ? .6 : 1)); SAVAS.ses('sersem', { guc: .7 }); }
  /* unutma sisi: ayaktan yükselen mor pus + yanıp sönen küçük yıldızlar; yenilince (kendini hatırlayınca) dağılır */
  const SIS = 'float bs=smoothstep(0.69,.0,p.y+gr(vec2(p.x*3.+p.z*2.,p.y*2.-uBt))*.36)*uBuyu; c=mix(c,mix(c*vec3(.70,.56,1.)+vec3(.08,.02,.16),vec3(.36,.20,.74),.45),bs*.75); { vec2 sg=vec2(p.x+p.z*.7,p.y-uBt*.10)*8., sh=floor(sg), sf=fract(sg)-.5; float sr=hs(sh), st=max(0.,sin(uBt*7.+sr*40.)), sy=(1.-ks(0.,abs(sf.x)*abs(sf.y)*16.+length(sf)*.8-.44*st))*step(.66,sr)*uBuyu*smoothstep(1.26,0.39,p.y); c=mix(c,vec3(.95,.84,1.),sy); duz=max(duz,sy); }', SP = { x: 0, y: 0, z: 0 };
  const sisU = u => Object.assign(u || {}, { uBuyu: { value: 1 }, uBt: { value: 0 } });
  function sis(d, dt) { const u = d.kk.u, yen = d.durum === 'yenildi'; u.uBt.value = (u.uBt.value + dt * .5) % 50; u.uBuyu.value += ((yen ? 0 : 1) - u.uBuyu.value) * (1 - Math.exp(-6 * dt)); if (!yen && window.EFEKT && EFEKT.kivilcim && (d.sisT = (d.sisT || .6) - dt) < 0) { d.sisT = .9 + d.rnd() * .9; const a = d.rnd() * 6.28, r = d.r * d.olcek; SP.x = d.x + Math.sin(a) * r; SP.z = d.z + Math.cos(a) * r; SP.y = (d.y || 0) + d.boy * d.olcek * (.3 + d.rnd() * .6); EFEKT.kivilcim(SP, { n: 1, boy: .2, renk: '#c79bff' }); } }
  DUSMAN.tanim('ucurtmacik', {
    can: 66, hiz: 2.9, r: .5, boy: 1.0, agir: 0, sinif: 'ucan', mesafe: 3.2, renkPuf: '#c39bff', renkVur: '#ffb08a', dost: { hal: 'el' }, el() { },
    kur(d) { d.kk = kur(); d.grup.add(d.kk.grup); d.T = {}; d.puskul = { tur: 'puskul', takim: 'nesne', x: 0, y: 0, z: 0, r: .42, boy: .5, can: 1, canMax: 1, sabit: true, cubuksuz: true, renkVur: '#ff8ac0', ses: 'vurYumusak', get dokunulmaz() { return !d.grup.parent || d.durum === 'yenildi'; }, vurul() { d.T.pv = 1; yapis(d); return true; } }; },
    basla(d) { d.kk.sifirla(); Object.assign(d.T, { y: YUK, vy: 0, yat: 0, px: d.x - sin(d.yon) * .8, pz: d.z - cos(d.yon) * .8, pv: 0, yer: false, pat: false, f: d.rnd() * 6 }); d.puskul.x = d.T.px; d.puskul.z = d.T.pz; d.puskul.y = d.y; SAVAS.ekle(d.puskul); },
    yenildi(d) { SAVAS.cikar(d.puskul); },
    saldirilar: [{
      ad: 'pike', menzil: [1.6, 5.6], uyari: .9, sure: .5, acik: 1.3, bekle: 2.4, isaret: { tur: 'cizgi', boy: 5, en: 1.05 },
      yap(d, p, dt) { if (d.ilk) SAVAS.ses('savur', { guc: .5, hiz: 1.2 }); d.ileri(9.6, dt); if (!d.vurdu && p > .12) d.vurdu = d.vurKutu({ bicim: { tur: 'daire', x: d.x, z: d.z, r: .52 }, itme: 6 }) > 0; }
    }],
    canlan(d, dt) {
      sis(d, dt); const T = d.T, p = d.kk.p, y = d.kk.yuz, st = d.durum, uy = st === 'uyari' ? d.p : 0, sal = st === 'saldiri', ac = st === 'acik', ser = st === 'sersem', g = p.govde, yen = st === 'yenildi', uz = ser && d.sersemSn > 1;
      let hy = YUK + sin(d.omur * 2.1 + T.f) * .12 + uy * .5, yat = .12 + d.hizO * .22 - uy * .75, yuv = sin(d.omur * 1.6 + T.f) * .22; if (sal) { hy = .12; yat = .75; yuv = 0; } if (ac) { hy = d.p < .85 ? .20 : .7; yat = d.p < .85 ? 1.15 : .2; yuv = sin(d.t * 15) * .10; } if (yen) { hy = .35; yat = -.35; yuv = 0; } if (uz) { hy = 0; yat = 0; }
      if (uz) { T.vy -= 40 * dt; T.y += T.vy * dt; if (T.y <= 0) { T.y = 0; if (T.pat) { T.pat = false; T.ez = 1; T.yer = true; P.x = d.x; P.y = d.y + .15; P.z = d.z; if (window.EFEKT) EFEKT.patla(P, { tur: 'toz', boy: .9, n: 9 }); SAVAS.ses('vurYumusak', { guc: .8, hiz: .8 }); } T.vy = 0; } } else { T.yer = false; T.y += (hy - T.y) * (1 - Math.exp(-(sal ? 13 : 7) * dt)); T.vy = 0; }
      T.ez = (T.ez || 0) + ((uz && T.yer ? .55 : 0) - (T.ez || 0)) * Math.min(1, dt * 9); T.yat += (yat - T.yat) * (1 - Math.exp(-11 * dt)); d.dokunulmaz = yen || st === 'dogus' && d.t < .25 || T.y > .75 && !ac && !ser; // havadayken yalnız püskülüne
      g.position.set(uy > .6 ? sin(d.t * 50) * .03 : 0, g.userData.ilk.y + T.y - (uz ? .22 * T.ez * 2 : 0), 0); g.rotation.set(T.yat, 0, yuv + (uz && !T.yer ? d.t * 6 : 0)); g.scale.set(1 + T.ez * .45, 1 - T.ez * .75, 1 + T.ez * .25); T.f += dt * (ac ? 0 : 0); const fl = uz ? -.15 + sin(d.t * 22) * .1 * (d.p > .7) : sin(d.omur * (uy ? 26 : 5) + T.f) * (uy ? .25 : .20) + (sal ? .7 : .12) + (ac ? sin(d.t * 22) * .5 : 0); p.yuzgecL.rotation.set(0, 0, fl); p.yuzgecR.rotation.set(0, 0, yen && d.puf ? -.75 - .5 * sin(d.t * 15) : -fl); // yenilince yüzgeciyle el sallar
     
      if (ac || uz) { p.kuy1.rotation.y = sin(d.t * 20) * (uz ? .15 : .5); } else p.kuy1.rotation.y = 0; p.kuy1.rotation.x = uy * .4; 
      // ip gergince püskül arkadan sürünür
      const olc = d.olcek || 1, hd = d.hedef, hu = Math.max(1, hd.uzaklik), ax = d.x + ((hd.x - d.x) / hu * .45) * olc, az = d.z + ((hd.z - d.z) / hu * .35 + .42) * olc, ak = 1 - Math.exp(-3.2 * dt); if (!yen) { T.px += (ax - T.px) * ak; T.pz += (az - T.pz) * ak; } const ux = T.px - d.x, uzz = T.pz - d.z, m = Math.hypot(ux, uzz) || 1e-4, en = 1.0 * olc; if (m > en) { T.px = d.x + ux / m * en; T.pz = d.z + uzz / m * en; } T.pv *= Math.exp(-6 * dt); d.puskul.x = T.px; d.puskul.z = T.pz; d.puskul.y = d.y; d.puskul.yon = d.yon;
      const s = d.grup.scale.x || 1, c = cos(d.yon), si = sin(d.yon), wx = (T.px - d.x) / s, wz = (T.pz - d.z) / s, lx = wx * c - wz * si, lz = wx * si + wz * c, k = p.puskul, bx = sin(T.yat) * -.1, by = g.position.y - .22 * (1 - T.ez), dx = lx, dy = .30 - by, dz = lz - bx, uzn = Math.hypot(dx, dy, dz) || .01;
      k.position.set(lx, (T.pv > .05 ? sin(PI * T.pv) * .3 : 0) - (d.ucusY || 0), lz); k.rotation.y = Math.atan2(-lx, -lz) + sin(d.omur * 6) * .25; k.scale.setScalar(yen ? .001 : 1.55 * (1 + (d.dokunulmaz ? .13 * Math.max(0, sin(d.omur * 7)) : 0) + T.pv * .3)); p.ip.position.set(0, by, bx); p.ip.rotation.set(0, 0, 0); p.ip.rotation.order = 'YXZ'; p.ip.rotation.y = Math.atan2(dx, dz); p.ip.rotation.x = -Math.asin(kis(dy / uzn, -1, 1)); p.ip.scale.set(1, 1, yen ? .001 : uzn);
      if (yen) y.hal(d.puf ? 'sevinc' : 'saskin'); else if (ser || ac && d.p < .8) y.hal('sersem'); else if (uy) y.hal('saskin').bak(0, .1); else if (sal) y.hal('mutlu').kas(.7).agiz(.95).bak(0, .35); else y.hal('dur').kas(.45).bak(0, .25);
    }
  });
})();
