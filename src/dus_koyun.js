/* Bulut Koyunu: kocaman pofuduk yün. Yününü elektrikler; her vuruşta kırkılır, sonunda cılız pembe koyun titreyip kaçar. Sahibi: dusman2. */
(function () {
  'use strict'; if (!window.DUSMAN || !window.KUKLA) return;
  const S = SEKIL, PI = Math.PI, sin = Math.sin, cos = Math.cos, kis = MV.kis, P = { x: 0, y: 0, z: 0 }, KAT = [1, .84, .66, 0], C0 = [0, .80, -.08];
  const yon = (i, n) => { const y = 1 - 2 * (i + .5) / n, a = i * 2.39996, q = Math.sqrt(1 - y * y); return [cos(a) * q, y, sin(a) * q]; };
  function yun() { const L = [{ top: C0, r: [.62, .52, .66], renk: '#dcd2f4' }]; for (let i = 0; i < 17; i++) { const v = yon(i, 17); if (v[2] > .82) continue; const u = kis(v[1] * .5 + .5, 0, 1); L.push({ top: [C0[0] + v[0] * .56, C0[1] + v[1] * .44, C0[2] + v[2] * .60], r: .245 + .05 * ((i * 7) % 3) / 2, renk: '#' + new THREE.Color('#b9a8e6').lerp(new THREE.Color('#fffdf8'), Math.pow(u, .7)).getHexString(), k: .055 }); } return S.hamur(L, { k: .06, n: 20, gecis: .8, golge: .75 }); }
  function dikenler() { const L = [], g = S.birlestir([{ g: S.koni(.06, .24, { kes: 5, seg: 2, uc: .5 }) }, { g: S.top(.075, { seg: 7 }), konum: [0, .27, 0] }]), Y = new THREE.Vector3(0, 1, 0); for (let i = 0; i < 20; i++) { const v = yon(i, 20); if (v[2] > .8 || v[1] < -.6) continue; const n = new THREE.Vector3(...v), M = new THREE.Matrix4().compose(new THREE.Vector3(C0[0] + v[0] * .66, C0[1] + v[1] * .54, C0[2] + v[2] * .70), new THREE.Quaternion().setFromUnitVectors(Y, n), new THREE.Vector3(1, 1 + (i % 3) * .22, 1)); L.push({ g, M, renk: ['#ffc52e', '#fff38a', '#fffdf0'], tur: 'isik', cizgi: 0 }); } return L; }
  const kur = () => KUKLA.kur({
    ad: 'koyun', kontur: 3.2, isl: .15, u: sisU({ uEl: { value: 0 }, uZa: { value: 0 } }),
    desen: 'if(uEl>.01&&id<.5&&p.z<.62){ float sm=abs(gr(p.xy*3.2+vec2(uZa*7.,p.z*2.6))-.5); c=mix(c,vec3(1.,.93,.45),uEl*.45); c=mix(c,vec3(1.,1.,.88),(1.-smoothstep(.015,.05,sm))*uEl); duz=max(duz,uEl*.6);}' + SIS,
    on: '',
    parcalar: () => [
      { ad: 'govde', mil: [0, .60, 0], g: { tur: 'parlak', g: S.hamur([{ kap: [[0, .74, -.36], [0, .78, .28]], r0: .22, r1: .19, renk: '#ffb3ba' }, { kap: [[0, .80, .25], [0, .92, .46]], r0: .13, r1: .12, renk: '#ffb3ba' }, { boya: [.16, .86, -.30], r: .09, renk: '#ff8a9c', sert: 1 }, { boya: [-.15, .84, -.02], r: .08, renk: '#ff8a9c', sert: 1 }, { boya: [.13, .90, .08], r: .07, renk: '#ff8a9c', sert: 1 }, { top: [0, .92, -.60], r: [.10, .10, .10], renk: '#fff6f0', k: .05 }], { k: .1, n: 11 }) } },
      { ad: 'yun', ust: 'govde', mil: C0, g: { tur: 'boya', g: yun() } }, { ad: 'diken', ust: 'yun', mil: C0, g: dikenler() },
      { ad: 'bas', ust: 'govde', mil: [0, .90, .48], g: [{ tur: 'tuy', g: S.hamur([{ top: [0, 1.0, .70], r: [.29, .29, .25], renk: '#9274c0' }, { top: [0, .86, .86], r: [.20, .155, .17], renk: '#cdb4ec', k: .12 }, { top: [.36, 1.00, .60], r: [.17, .075, .09], don: [0, 0, -.35], cift: true, renk: '#8264b0', k: .06 }, { boya: [.38, .99, .69], r: [.10, .05, .06], cift: true, renk: '#ff9db4' }], { k: .12, n: 14, gecis: .3 }) },
        { tur: 'kar', g: S.hamur([[0, 1.31, .60, .17], [.15, 1.26, .62, .13], [-.15, 1.26, .62, .13], [.02, 1.36, .50, .13]].map(a => ({ top: a.slice(0, 3), r: a[3], renk: '#fffaf2' })), { k: .05, n: 9 }) },
        { g: S.boru([[.20, 1.20, .56], [.36, 1.30, .46], [.50, 1.20, .44], [.50, 1.04, .52], [.41, 1.00, .62]], .085, .028, { kes: 6, seg: 8 }), renk: ['#ffe28a', '#f0a83a'], tur: 'sirt', cift: true, cizgi: .9 }, ...[.055].map(x => ({ g: S.top(.026, { seg: 6 }), konum: [x, .90, 1.025], renk: '#3a2350', cift: true, cizgi: 0 }))] },
      ...[['on', .24], ['ark', -.34]].map(a => ({ ad: a[0], cift: true, mil: [.19, .56, a[1]], g: [{ g: S.boru([[.19, .60, a[1]], [.21, .30, a[1]], [.21, .10, a[1] + .02]], .085, .075, { kes: 6, seg: 3 }), renk: '#6b4f8e', tur: 'tuy' }, { g: S.top(.12, { seg: 7, y: .6, z: 1.15 }), konum: [.21, .065, a[1] + .04], renk: '#3f2b5c', tur: 'parlak', cizgi: .9 }] }))],
    yuz: { ust: 'bas', goz: [[.155, 1.075, .885], .150], egim: .32, acik: .20, tur: 'saf', iris: '#d98a1c', irisBoy: .78, ten: '#a88ad4', kasRenk: '#fff6ea', kasEn: .74, kasYuk: .22, kasKalin: 1.05, yanak: [[.22, .90, .90], .08], ag: [0, .81, 1.015], agEn: .12, gulus: .7 }
  });
  function ucus(d, n, boy) { if (!window.EFEKT) return; P.x = d.x; P.y = d.y + .8; P.z = d.z; EFEKT.patla(P, { tur: 'toz', boy: boy || 1, n: n || 9, renk: '#fffaf4' }); if (EFEKT.yaprak) EFEKT.yaprak(P, { renk: '#ffffff', n: n || 9 }); }
  /* unutma sisi: ayaktan yükselen mor pus + yanıp sönen küçük yıldızlar; yenilince (kendini hatırlayınca) dağılır */
  const SIS = 'float bs=smoothstep(0.94,.0,p.y+gr(vec2(p.x*3.+p.z*2.,p.y*2.-uBt))*.36)*uBuyu; c=mix(c,mix(c*vec3(.70,.56,1.)+vec3(.08,.02,.16),vec3(.36,.20,.74),.45),bs*.75); { vec2 sg=vec2(p.x+p.z*.7,p.y-uBt*.10)*8., sh=floor(sg), sf=fract(sg)-.5; float sr=hs(sh), st=max(0.,sin(uBt*7.+sr*40.)), sy=(1.-ks(0.,abs(sf.x)*abs(sf.y)*16.+length(sf)*.8-.44*st))*step(.66,sr)*uBuyu*smoothstep(1.72,0.52,p.y); c=mix(c,vec3(.95,.84,1.),sy); duz=max(duz,sy); }', SP = { x: 0, y: 0, z: 0 };
  const sisU = u => Object.assign(u || {}, { uBuyu: { value: 1 }, uBt: { value: 0 } });
  function sis(d, dt) { const u = d.kk.u, yen = d.durum === 'yenildi'; u.uBt.value = (u.uBt.value + dt * .5) % 50; u.uBuyu.value += ((yen ? 0 : 1) - u.uBuyu.value) * (1 - Math.exp(-6 * dt)); if (!yen && window.EFEKT && EFEKT.kivilcim && (d.sisT = (d.sisT || .6) - dt) < 0) { d.sisT = .9 + d.rnd() * .9; const a = d.rnd() * 6.28, r = d.r * d.olcek; SP.x = d.x + Math.sin(a) * r; SP.z = d.z + Math.cos(a) * r; SP.y = (d.y || 0) + d.boy * d.olcek * (.3 + d.rnd() * .6); EFEKT.kivilcim(SP, { n: 1, boy: .2, renk: '#c79bff' }); } }
  DUSMAN.tanim('koyun', {
    can: 115, hiz: 1.9, r: .72, boy: 1.5, agir: .45, sinif: 'yakin', mesafe: 1.9, renkPuf: '#c39bff', renkVur: '#ffffff', dost: { hal: 'el' }, el() { },
    kur(d) { d.kk = kur(); d.grup.add(d.kk.grup); d.T = {}; }, basla(d) { d.kk.sifirla(); Object.assign(d.T, { kat: 0, s: 1, v: 0, el: 0, f: 0, kac: 0, yorgun: 0 }); },
    vuruldu(d, o) { const T = d.T; if (T.kat < 3) { ucus(d, 4, .5); T.v -= 3; if (T.el > .5 && !o.agir) o.guc *= .8; } },
    gez(d, dt) {
      const T = d.T, h = d.hedef; if (T.kat < 3) { d.slot += d.slotY * dt * .55; const m = 2.7 + sin(d.omur) * .5; d.git(h.x + sin(d.slot) * m, h.z + cos(d.slot) * m); DUSMAN.MOTOR.don(d, h.yon, 5, dt); return; }
      if (T.kac > 0) { T.kac -= dt; const ex = d.evi.x - d.x, ez = d.evi.z - d.z, a = Math.hypot(ex, ez) > 4 ? Math.atan2(ex, ez) + d.slotY * .5 : h.yon + PI + sin(d.omur * 4) * .6; if (h.uzaklik > 6.5) T.kac = 0; else d.git(d.x + sin(a) * 2, d.z + cos(a) * 2, 3.5);   // alandan çıkıp kaybolmasın
      DUSMAN.MOTOR.don(d, a, 9, dt); if (T.kac <= 0) T.yorgun = 1.8; } else { T.yorgun -= dt; DUSMAN.MOTOR.don(d, h.yon, 6, dt); if (T.yorgun <= 0) { if (h.uzaklik < 6) T.kac = 1.5; else T.yorgun = .3; } }
    },
    saldirilar: [{
      ad: 'cakmak', menzil: [0, 3.1], uyari: 1.0, sure: .34, acik: 1.4, bekle: 2.3, isaret: { tur: 'daire', r: 2 }, kosul: d => d.T.kat < 3, ses: 'simsek',
      yap(d) { if (!d.ilk) return; d.vurKutu({ bicim: { tur: 'daire', x: d.x, z: d.z, r: 2 }, itme: 7, sersem: .3 }); P.x = d.x; P.y = d.y + .8; P.z = d.z; if (window.EFEKT) { EFEKT.buyu ? EFEKT.buyu('simsek', P, { boy: 2 }) : EFEKT.patla(P, { tur: 'yildiz', boy: 2 }); } SAVAS.ses('simsek', { guc: .9 }); if (window.KAMERA && KAMERA.it) KAMERA.it(3, .12); }
    }],
    canlan(d, dt) {
      sis(d, dt); const T = d.T, p = d.kk.p, y = d.kk.yuz, st = d.durum, uy = st === 'uyari' ? d.p : 0, sal = st === 'saldiri', ac = st === 'acik', pay = d.can / d.canMax, ser = st === 'sersem' && d.sersemSn > .4;
      const hk = d.can <= 0 ? T.kat : pay <= .28 ? 3 : pay <= .55 ? 2 : pay <= .80 ? 1 : 0; if (hk > T.kat) { T.kat = hk; ucus(d, hk === 3 ? 14 : 9, hk === 3 ? 1.1 : .8); T.v = 5; SAVAS.ses('puf', { guc: .7, hiz: 1.2 }); d.agir = [.45, .3, .15, 0][hk]; if (hk === 3) { T.kac = 2.6; d.sersemlet(.7); d.boy = 1.2; } }
      const cil = T.kat === 3, hd = KAT[T.kat] * (1 + .16 * uy + (sal ? .12 : 0) - (ac ? .07 : 0)); T.v += ((hd - T.s) * 190 - T.v * 11) * dt; T.s = Math.max(.001, T.s + T.v * dt); if (cil) T.s = .001; const tt = uy > .25 || sal ? sin(d.t * 60) * .03 * (uy + sal) : 0;
      p.yun.scale.set(T.s * (1 + tt), T.s * (1 - tt), T.s); p.yun.position.z = p.yun.userData.ilk.z - (1 - T.s) * .06; T.el += ((uy ? kis(uy * 1.4, 0, 1) : sal ? 1 : 0) - T.el) * Math.min(1, dt * 14); d.kk.u.uEl.value = T.el * (.7 + .3 * sin(d.omur * 40)); d.kk.u.uZa.value = Math.floor(d.omur * 14) * .37;
      p.diken.scale.setScalar(.55 + .45 * T.el * (1 + .1 * sin(d.omur * 55))); p.diken.rotation.x = 0; if (T.el < .04) p.diken.scale.setScalar(.4);
      T.f += dt * (cil ? 17 : 9) * (d.hizO > .06 ? 1 : 0); const a = T.f, k = Math.min(1, d.hizO * 1.4), g = p.govde, tit = cil || uy ? sin(d.omur * 52) * (cil ? .022 : .012) : 0;
      [['onL', 0], ['onR', PI], ['arkL', PI], ['arkR', 0]].forEach(e => { p[e[0]].rotation.set(sin(a + e[1]) * .65 * k, 0, ac || ser ? (e[0].slice(-1) === 'L' ? .35 : -.35) : 0); });
      if (st === 'yenildi' && d.puf) { p.onR.rotation.set(-1.35, 0, -.35 + .45 * sin(d.t * 15)); } // ön ayağıyla el sallar
      g.position.set(tit, g.userData.ilk.y + Math.abs(sin(a)) * (cil ? .12 : .07) * k - uy * .10 - (ac ? .13 : 0) + (sal ? .16 * sin(PI * d.p) : 0), 0); g.rotation.set(0, 0, sin(a) * .07 * k + (ac ? sin(d.t * 6) * .08 : 0));
      const b = p.bas; b.position.z = b.userData.ilk.z - (cil ? .10 : 0); b.rotation.set(uy ? .28 * uy : sal ? -.35 : ac ? .18 + sin(d.t * 6) * .1 : -.06 + sin(a * 2) * .06 * k, sin(d.omur * 1.1) * .15 * (uy ? 0 : 1), ac ? sin(d.t * 4) * .25 : 0);
      if (st === 'yenildi') y.hal(d.puf ? 'sevinc' : 'saskin'); else if (ser && !cil || ac && d.p < .85) y.hal('sersem'); else if (cil) y.hal(T.kac > 0 ? 'saskin' : 'uzgun').bak(sin(d.omur * 8), 0); else if (sal) y.hal('mutlu').kas(.7).agiz(.95); else if (uy) y.hal('saskin'); else y.hal('dur').kas(.45).agiz(.25 * Math.max(0, sin(d.omur * 3.1) - .3));
    }
  });
})();
