/* Kazmacı: baretli köstebek. Karın altından tümsek olarak gelir, altından fırlar; çıkınca bareti gözüne düşer. Sahibi: dusman2. */
(function () {
  'use strict'; if (!window.DUSMAN || !window.KUKLA) return;
  const yak = MV.yak, SP = { x: 0, y: 0, z: 0 }, BUYU = 'float bn0=gr(vec2(p.x*3.2+p.z*2.4+uBt*.5,p.y*2.6-uBt)), bs=smoothstep(.98,.10,p.y+bn0*.62-.06); float bk0=smoothstep(.30,.42,bs)-smoothstep(.46,.62,bs); vec3 bm=mix(vec3(.50,.32,.86),vec3(.80,.62,1.),bn0); c=mix(c,mix(c*vec3(.78,.62,1.08),bm,.58),uBuyu*bs*.86); c=mix(c,vec3(.93,.78,1.),uBuyu*bk0*.42); vec2 sq=vec2(p.x*6.+p.z*4.,p.y*6.5-uBt*1.1), sh=floor(sq), sf=abs(fract(sq)-.5); float st=hs(sh+7.), sw=max(0.,sin(uBt*7.+st*40.)); c=mix(c,vec3(1.,.95,1.),uBuyu*step(.66,st)*smoothstep(1.4,.8,p.y)*step(.05,sw)*(1.-ks(.10*sw,sqrt(sf.x)*sqrt(sf.y)+.18*max(sf.x,sf.y))));', buyu = () => ({ uBuyu: { value: 1 }, uBt: { value: 0 } });
  function sis(d, dt) { // mor pırıltılı unutma sisi: gövdede akar, çevresinde tek tük parlar; dost olunca çekilir
    var u = d.kk.u, y = d.durum === 'yenildi'; u.uBt.value = (u.uBt.value + dt * .5) % 50; u.uBuyu.value = yak(u.uBuyu.value, y ? 0 : 1, 7, dt); if (!window.EFEKT || !EFEKT.kivilcim) return;
    if (!y) { if ((d.sisT = (d.sisT === undefined ? d.rnd() : d.sisT) - dt) < 0) { d.sisT = .9 + d.rnd() * .8; SP.x = d.x + (d.rnd() - .5) * 1.1; SP.y = (d.y || 0) + .25 + d.rnd() * .7; SP.z = d.z + (d.rnd() - .5) * .8; EFEKT.kivilcim(SP, { n: 1, boy: .22, renk: '#d3adff' }); } }
  }
  /* yüz: kızgınlık yok. dalgin: unutmuş, meraklı bakar; odak: dikkat kesilir; oyun: gülerek atılır. [kaş, ağız, gülüş, şaşkın, kapak] */
  var IFADE = { dalgin: [.40, .16, 1, 0, .04], odak: [.55, .30, .7, .45, 0], oyun: [.55, 1, 1, 0, 0], utangac: [.6, .22, .35, 0, .05] };
  function ifade(y, ad) { var a = IFADE[ad]; return y.hal('dur').kas(a[0]).agiz(a[1]).gulus(a[2]).saskin(a[3]).kapak(a[4]); }
  function basDon(y) { return y.hal("sersem").gulus(.35).agiz(.35); }
  const S = SEKIL, PI = Math.PI, sin = Math.sin, cos = Math.cos, kis = MV.kis, P = { x: 0, y: 0, z: 0 }, DIP = -1.42;
  const kur = () => KUKLA.kur({
    ad: 'kostebek', kontur: 3.1, u: buyu(), desen: BUYU, isl: .3,
    parcalar: () => [
      { ad: 'govde', mil: [0, 0, 0], g: [{ tur: 'tuy', g: S.hamur([
        { top: [0, .42, 0], r: [.47, .42, .42], renk: '#8d5647' }, { top: [0, .92, .04], r: [.38, .36, .36], renk: '#a4664f' }, { top: [0, .82, .30], r: [.24, .18, .24], renk: '#f2c79c', k: .14 }, { top: [.20, .06, .16], r: [.17, .09, .22], cift: true, renk: '#f0948c', k: .07 },
        { boya: [0, .40, .36], r: [.31, .33, .26], renk: '#f0c498', sert: .5 }], { k: .17, n: 16, gecis: .3 }) },
        { g: S.halka(.36, .075, { kes: 5, seg: 14 }), konum: [0, .66, .03], donme: [PI / 2 + .12, 0, 0], olcek: [1.04, 1, 1.1], renk: '#e8433f', tur: 'kumas', cizgi: .8 }, { g: S.yaprak(.34, .30, .3, { kalin: .2, seg: 4, uc: 1.3 }), konum: [.05, .66, .38], donme: [2.75, 0, .1], renk: ['#ff7a5a', '#d8333a'], tur: 'kumas', cizgi: .7 },
        { g: S.top(.115, { y: .85, seg: 10 }), konum: [0, .865, .555], renk: ['#e8558a', '#ff9ec0'], tur: 'parlak', cizgi: .9 }, { g: S.kutu(.085, .10, .04, .02), konum: [.045, .685, .515], renk: '#fffaf0', cift: true, cizgi: .5 }] },
      { ad: 'baret', ust: 'govde', mil: [0, 1.14, -.10], yay: { uc: [0, .3, 0], sert: 220, sonum: 9, guc: .5 }, g: [
        { g: S.tombul([[.0, 1.44], [.17, 1.42], [.33, 1.30], [.385, 1.12], [.37, 1.08], [0, 1.08]].reverse(), 12), konum: [0, 0, -.02], renk: ['#f0a01e', '#ffd23a', '#ffe98a'], tur: 'parlak' }, { g: S.halka(.40, .05, { kes: 5, seg: 14 }), konum: [0, 1.115, .02], donme: [PI / 2, 0, 0], olcek: [1, 1.12, .8], renk: '#f7ae24', tur: 'parlak', cizgi: .9 },
        { g: S.boru([[0, 1.20, .33], [0, 1.43, .12], [0, 1.45, -.12], [0, 1.26, -.36]], .055, .055, { kes: 6, seg: 7 }), renk: '#ff7f3a', tur: 'parlak', cizgi: .7 },
        { g: S.tombul([[0, 0], [.13, .01], [.135, .10], [.10, .12], [0, .12]], 12, { keskin: true }), konum: [0, 1.25, .34], donme: [1.0, 0, 0], renk: '#7a7f9c', tur: 'metal', cizgi: .9 }, { g: S.top(.10, { y: .5, seg: 10 }), konum: [0, 1.32, .435], donme: [1.0, 0, 0], renk: ['#fff6c0', '#fffdf0'], tur: 'isik', cizgi: 0 }] },
      { ad: 'kol', cift: true, ust: 'govde', mil: [.38, .62, .06], yay: { uc: [.2, -.2, .1], sert: 130, guc: .8 }, g: [{ tur: 'tuy', g: S.hamur([{ kap: [[.38, .62, .06], [.56, .46, .20]], r0: .12, r1: .12, renk: '#8d5647' }, { top: [.62, .40, .30], r: [.20, .13, .20], renk: '#f28f8c', k: .08 }], { k: .1, n: 9 }) }, ...[-1, 0, 1].map(i => ({ g: S.koni(.062, .15, { kes: 6, seg: 3, egri: .4, uc: .7 }), konum: [.63 + i * .105, .39, .43 - Math.abs(i) * .03], donme: [1.35, 0, -i * .25], renk: ['#ffd9b0', '#fffaf0'], cizgi: .6 }))] },
      { ad: 'tumsek', mil: [0, 0, 0], g: [{ tur: 'boya', g: S.hamur([{ top: [0, -.04, 0], r: [.62, .34, .58], renk: '#dfeaf9' }, { top: [.36, -.02, .22], r: [.26, .22, .24], renk: '#c3d6f0' }, { top: [-.40, -.03, .08], r: [.24, .24, .26], renk: '#d2e2f6' }, { top: [-.05, -.02, -.42], r: [.30, .20, .24], renk: '#c3d6f0' }, { boya: [0, .30, 0], r: [.34, .12, .32], renk: '#ffffff', sert: .2 }], { k: .1, n: 11 }) }, { g: S.tas(.13, 2, { n: 5 }), konum: [.42, .16, .36], renk: '#a99ac8', tur: 'tas', cizgi: .7 }, { g: S.tas(.10, 5, { n: 5 }), konum: [-.46, .18, .30], renk: '#c0b0dc', tur: 'tas', cizgi: .7 }, { g: S.kristal(.075, .24, { kenar: 5 }), konum: [-.20, .20, -.30], donme: [-.3, 0, .5], renk: ['#58e6f2', '#e0ffff'], tur: 'kristal', cizgi: .7 }] }],
    yuz: { ust: 'govde', goz: [[.160, 1.015, .335], .142], egim: .34, acik: .22, tur: 'saf', iris: '#3a8a4a', irisBoy: .72, ten: '#a86c54', kasRenk: '#4a2430', kasKalin: .62, kasEn: .64, kasYuk: .34, ag: [0, .735, .50], agEn: .11, gulus: .5, yanak: [[.27, .86, .30], .09] }
  });
  function toprak(d, n, boy) { if (!window.EFEKT) return; P.x = d.x; P.y = d.y + .15; P.z = d.z; EFEKT.patla(P, { tur: 'kar', boy, n, renk: '#eaf4ff' }); }
  DUSMAN.tanim('kostebek', {
    can: 92, hiz: 2.7, r: .55, boy: 1.4, agir: .2, sinif: 'yakin', mesafe: 2.2, renkPuf: '#cda6ff', renkVur: '#ffd9a0', dost: { hal: 'ziplar' },
    kur(d) { d.kk = kur(); d.grup.add(d.kk.grup); d.T = {}; }, basla(d) { d.kk.sifirla(); Object.assign(d.T, { c: 0, v: 0, f: 0, bak: 1.5 + d.rnd() * 2, gt: 0, tz: 0 }); },
    kapali: d => d.T.c < .38 && d.durum !== 'sersem' && d.durum !== 'acik',
    saldirilar: [{
      ad: 'firla', menzil: [0, 7], uyari: 1.0, sure: .55, acik: 1.6, bekle: 2.2, isaret: { tur: 'daire', r: 1.3, hedefte: true }, ses: 'gulme', kilit: .68,
      basla(d) { d.T.gt = 0; d.T.x0 = d.x; d.T.z0 = d.z; },
      uyar(d, p) { const k = kis(p / .8, 0, 1), s = k * k * (3 - 2 * k); d.x = d.T.x0 + (d.nisan.x - d.T.x0) * s; d.z = d.T.z0 + (d.nisan.z - d.T.z0) * s; d.T.kaz = p < .8; },
      yap(d, p) { if (d.ilk) { toprak(d, 14, 1.1); SAVAS.ses('zipla', { guc: .8 }); d.T.c = .7; d.T.v = 6; d.vurKutu({ bicim: { tur: 'daire', x: d.x, z: d.z, r: 1.3 }, itme: 7 }); if (window.KAMERA && KAMERA.it) KAMERA.it(3, .12); } d.ucusY = 4 * 1.25 * p * (1 - p); if (p >= 1) { d.ucusY = 0; d.ezik = .5; } }, bitir(d) { d.ucusY = 0; toprak(d, 7, .7); }
    }],
    canlan(d, dt) {
      sis(d, dt);
      const T = d.T, p = d.kk.p, y = d.kk.yuz, st = d.durum, uy = st === 'uyari', ac = st === 'acik', ser = st === 'sersem', sal = st === 'saldiri'; let c = 0;
      if (st === 'gez') { T.bak -= dt; if (T.bak < 0) { if (T.gt <= 0) T.gt = 1.0; T.bak = 2.6 + d.rnd() * 1.6; } if (T.gt > 0) { T.gt -= dt; c = .52; } } if (sal || ac || ser || st === 'yenildi') c = 1; // ara sıra başını çıkarıp bakar: o an vurulabilir
      d.kapaliMi = c < .4; T.v += ((c - T.c) * (c > T.c ? 210 : 120) - T.v * 17) * dt; T.c = kis(T.c + T.v * dt, 0, 1.12); const g = p.govde; g.position.y = DIP * (1 - Math.min(T.c, 1.05)) + (T.c > 1 ? 0 : 0); g.visible = T.c > .02;
      const hav = sal ? kis(d.p * 3, 0, 1) : 0, tum = st === 'yenildi' ? 0 : c >= 1 ? .62 : 1, k = p.tumsek; T.tz += ((sal ? .9 : tum) - T.tz) * Math.min(1, dt * 12); T.f += dt * (uy ? 30 : 6 + d.hizO * 14); const h = uy ? 1 + .30 * sin(T.f) : 1 + .12 * d.hizO * sin(T.f); k.scale.set(T.tz * (c >= 1 ? 1.35 : 1), Math.max(.01, T.tz * h * (c >= 1 ? .55 : 1)), T.tz * (c >= 1 ? 1.35 : 1)); k.position.y = -(d.ucusY || 0) / d.olcek; k.rotation.y = sin(T.f * .5) * .12;
      if ((uy && T.kaz || st === 'gez' && d.hizO > .3) && (T.iz = (T.iz || 0) - dt) < 0 && window.EFEKT) { T.iz = uy ? .07 : .22; P.x = d.x - sin(d.yon) * .4; P.y = d.y + .1; P.z = d.z - cos(d.yon) * .4; EFEKT.toz(P, { n: 1, boy: .28, renk: '#eaf4ff' }); }
      // çıkınca bareti gözüne düşer, iki eliyle iter, sonunda yerine oturtur
      const b = p.baret, q = ac ? d.p : 0, dus = ac && q < .84 ? kis(q / .08, 0, 1) * (1 - .35 * Math.max(0, sin(q * 26))) : 0, a = 1 - Math.exp(-18 * dt); T.dus = (T.dus || 0) + (dus - (T.dus || 0)) * a; b.position.y = b.userData.ilk.y - T.dus * .10 + hav * .10 * (sal ? 1 : 0); b.position.z = b.userData.ilk.z + T.dus * .24; const se = T.se = yak(T.se || 0, st === 'yenildi' ? 1 : ac ? 0 : .85, 12, dt); b.position.y += se * .07; b.position.z -= se * .13; b.rotation.set(T.dus * .62 - se * .42 + (sal ? -.25 : 0), 0, T.dus * .20 * sin(d.t * 8));
      g.rotation.set(sal ? -.3 + d.p * .5 : ac ? sin(d.t * 8) * .07 : 0, sal ? d.p * 2 * PI : 0, ac && q < .84 ? sin(d.t * 5.5) * .12 : ser ? sin(d.t * 9) * .1 : 0);
      [['kolL', 1], ['kolR', -1]].forEach(e => { const o = p[e[0]], s = e[1]; if (sal) o.rotation.set(-1.7, 0, s * 1.0); else if (ac && q < .84) o.rotation.set(-1.75 + .25 * sin(d.t * 13 + s), -s * .5, s * .55); else if (st === 'yenildi') o.rotation.set(-.3, 0, s > 0 ? .3 : -1.75 + .5 * sin(d.t * 13)); else o.rotation.set(c < 1 ? -.9 : 0, 0, s * (c < 1 ? .5 : .1)); });
      if (st === 'yenildi') y.hal(d.puf ? 'sevinc' : 'saskin'); else if (ser) basDon(y); else if (sal) ifade(y, 'oyun'); else if (ac) (q < .84 ? y.hal('saskin') : ifade(y, 'utangac')); else ifade(y, uy ? 'odak' : 'dalgin').bak(sin(d.omur * 5), .2);
    }
  });
})();
