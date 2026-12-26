/* Takırcık: üst üste üç taş kafa. Alttaki vurula vurula yandan fırlar, kule kısalır, minik son kafa kaçar. Sahibi: dusman2. */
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
  const S = SEKIL, PI = Math.PI, sin = Math.sin, cos = Math.cos, kis = MV.kis, H = [.70, .60, .46], P = { x: 0, y: 0, z: 0 };
  // yuvarlatılmış taş blok: topağın üstüne eklenir
  const blok = (cy, a, b, c, r) => (d, x, y, z) => { const q = 1 - .24 * kis((y - cy) / b, -1, 1), X = Math.max(Math.abs(x) / q - a + r, 0), Y = Math.max(Math.abs(y - cy) - b + r, 0), Z = Math.max(Math.abs(z) / q - c + r, 0); return S.kolay(d, Math.hypot(X, Y, Z) - r, .05); };
  function kafa(y, r, renk, acik, koyu, tur) {
    const b = r[1], L = [{ top: [0, y, 0], r: [r[0] * 1.02, b * .98, r[2] * 1.02], renk }, { top: [r[0] * .98, y - b * .05, -.02], r: [r[0] * .17, b * .42, r[2] * .30], cift: true, renk: koyu, k: .05 }, { top: [0, y + b * .42, r[2] * .80], r: [r[0] * .72, b * .17, r[2] * .24], renk: acik, k: .07 }];
    if (tur !== 0) L.push({ top: [0, y - b * .10, r[2] * .98], r: [r[0] * .15, b * .24, r[2] * .20], renk: acik, k: .05 });
    if (tur === 0) L.push({ oy: true, kap: [[-r[0] * .50, y - b * .34, r[2] * .98], [r[0] * .50, y - b * .34, r[2] * .98]], r0: b * .23, r1: b * .23, k: .05 });
    L.push({ boya: [0, y + b, 0], r: [r[0], b * .35, r[2]], renk: acik, sert: .3 }); return S.hamur(L, { k: .08, n: tur === 0 ? 14 : 12, gecis: .3, f: blok(y, r[0] * .92, b * .94, r[2] * .90, r[1] * .42) });
  }
  const y0 = .36, y1 = .70 + .31, y2 = 1.30 + .23;
  const kur = () => KUKLA.kur({
    ad: 'takir2', kontur: 3.2, u: buyu(), desen: BUYU, isl: .25, nefes: 0,
    parcalar: () => [
      { ad: 'k0', mil: [0, 0, 0], g: [{ tur: 'tas', g: kafa(y0, [.62, .37, .50], '#d07a58', '#f4ad80', '#94506a', 0) },
        ...[-.085, .085].map((x, i) => ({ g: S.kutu(.155, .17, .12, .035), konum: [x, y0 - .115 - (i % 2) * .012, .475 - Math.abs(x) * .12], renk: ['#ffe9b8', '#fffaf0'], cizgi: .6, donme: [-.2, 0, (i % 2 ? .07 : -.06)] })),
        { g: S.boru([[.13, y0 + .085, .490], [.25, y0 + .165, .475], [.38, y0 + .080, .435]], .036, .036, { kes: 5, seg: 6 }), renk: '#4a2348', cift: true, tur: 'duz', cizgi: 0 }] },
      { ad: 'k1', mil: [0, H[0], 0], g: [{ tur: 'tas', g: kafa(y1, [.50, .32, .42], '#3fa79c', '#86dcc4', '#2f7690', 1) },
        { g: S.hamur([{ top: [0, y1 - .02, .44], r: [.125, .13, .13], renk: '#8fe6cc' }, { top: [.07, y1 - .07, .44], r: [.075, .06, .08], cift: true, renk: '#6fd0bc' }], { k: .06, n: 9 }), tur: 'tas', cizgi: .8 },
        { g: S.top(.10, { seg: 10, z: .55 }), konum: [.245, y1 + .045, .40], donme: [-.3, .25, 0], renk: ['#ffb83a', '#fff3a0'], tur: 'isik', cift: true, cizgi: 1.3 },
        { g: S.boru([[.14, y1 + .205, .41], [.25, y1 + .245, .39], [.37, y1 + .195, .34]], .034, .028, { kes: 6, seg: 5 }), renk: '#2b7f86', cift: true, tur: 'tas', cizgi: .8 },
        { g: S.boru([[-.17, y1 - .165, .445], [0, y1 - .215, .475], [.17, y1 - .165, .445]], .034, .034, { kes: 5, seg: 6 }), renk: '#1c4a5c', tur: 'duz', cizgi: 0 }] },
      { ad: 'k2', mil: [0, H[0] + H[1], 0], g: [{ tur: 'tas', g: kafa(y2, [.40, .235, .34], '#f0b74e', '#ffe39a', '#c97f3e', 2) }] },
      { ad: 'el', cift: true, ust: 'k2', mil: [.38, y2 - .06, .06], g: { tur: 'tas', g: S.hamur([{ kap: [[.38, y2 - .06, .06], [.52, y2 - .03, .12]], r0: .06, r1: .06, renk: '#c97f3e' }, { top: [.60, y2 + .01, .14], r: .105, renk: '#ffe39a' }], { k: .05, n: 7 }) } },   // yalnız dost olunca çıkan minik eller
      { ad: 'tac', ust: 'k2', mil: [0, y2 + .16, -.04], yay: { uc: [0, .4, 0], sert: 150, sonum: 7, guc: .6 }, g: [[0, .44, .125, 0, '#ff6fc4'], [.15, .31, .095, -.5, '#58d8f2'], [-.15, .31, .095, .5, '#58d8f2']].map(a => ({ g: S.kristal(a[2], a[1], { kenar: 5 }), konum: [a[0], y2 + .15, -.05], donme: [-.12, 0, a[3]], renk: [a[4], a[4], '#ffffff'], tur: 'kristal' })) }],
    yuz: { ust: 'k2', goz: [[.165, y2 + .070, .300], .150], egim: .32, acik: .22, tur: 'saf', iris: '#2f6fd0', ten: '#ffd27a', kasRenk: '#8a4a2a', kasKalin: .62, kasEn: .64, kasYuk: .34, ag: [0, y2 - .115, .335], agEn: .13, dis: true, gulus: .7 }
  });
  function kop(d, yon) { // en alttaki kafa yandan fırlar
    const T = d.T, i = T.kopuk++; T.u = { i, t: 0, x: 0, y: 0, vy: 4.6, a: yon - d.yon + (d.rnd() < .5 ? .5 : -.5), v: 6.5 }; for (let j = i + 1; j < 3; j++) { T.v[j] = 1.2; }
    d.boy = [1.75, 1.1, .55][T.kopuk]; d.r = (d.tanim.r - T.kopuk * .07) * (d.seckin ? 1.3 : 1); P.x = d.x; P.y = d.y + .3; P.z = d.z; if (window.EFEKT) { EFEKT.patla(P, { tur: 'kaya', boy: .8, n: 9 }); EFEKT.halka && EFEKT.halka(P, { boy: 1.1, renk: '#ffe0b0', yatik: true }); } SAVAS.ses('vurTas', { guc: .9 }); if (T.kopuk === 2) T.kac = 2.4;
  }
  DUSMAN.tanim('takir2', {
    can: 92, hiz: 2.3, r: .58, boy: 1.75, agir: .35, sinif: 'yakin', mesafe: 1.5, ses: 'vurTas', renkPuf: '#cda6ff', renkVur: '#ffd9a0', dost: { hal: 'ziplar' },
    kur(d) { d.kk = kur(); d.grup.add(d.kk.grup); d.T = {}; },
    basla(d) { d.kk.sifirla(); Object.assign(d.T, { kopuk: 0, y: [0, H[0], H[0] + H[1]], v: [0, 0, 0], e: [0, 0, 0], ev: [0, 0, 0], f: d.rnd() * 6, hv: 0, u: null, kac: 0, lx: 0, sal: 0 }); },
    vuruldu(d, o) { d.T.yon = o.yon; d.T.lx = .5; },
    yenildi(d) { const T = d.T; while (T.kopuk < 2) { T.kopuk++; } T.u = null; },
    gez(d, dt) {
      const T = d.T, h = d.hedef; if (T.kac > 0) { T.kac -= dt; const ex = d.evi.x - d.x, ez = d.evi.z - d.z, a = Math.hypot(ex, ez) > 4 ? Math.atan2(ex, ez) + d.slotY * .5 : h.yon + PI + sin(d.omur * 3) * .5; if (h.uzaklik > 6.5) T.kac = 0; else d.git(d.x + sin(a) * 2, d.z + cos(a) * 2, 3.7);   /* doğduğu yerin çevresinde kaçar: alandan çıkıp kaybolmasın */ DUSMAN.MOTOR.don(d, a, 9, dt); if (T.kac <= 0) T.yorgun = 1.7; return; }
      if (T.yorgun > 0) { T.yorgun -= dt; DUSMAN.MOTOR.don(d, h.yon, 7, dt); if (T.yorgun <= 0) { if (h.uzaklik < 6) T.kac = 1.6; else T.yorgun = .3; } return; }
      d.slot += d.slotY * dt * .7; const m = 2.6 + sin(d.omur * .9) * .5; d.git(h.x + sin(d.slot) * m, h.z + cos(d.slot) * m); DUSMAN.MOTOR.don(d, h.yon, 6, dt);
    },
    saldirilar: [{
      ad: 'ezme', menzil: [0, 4.2], uyari: .9, sure: .52, acik: 1.45, bekle: 2, isaret: { tur: 'daire', r: 1.4, hedefte: true }, kosul: d => d.T.kopuk < 2,
      yap(d, p, dt) { if (d.ilk) { d.T.x0 = d.x; d.T.z0 = d.z; } const k = Math.min(1, p / .86); d.x = d.T.x0 + (d.nisan.x - d.T.x0) * k; d.z = d.T.z0 + (d.nisan.z - d.T.z0) * k; d.ucusY = 4 * 1.75 * k * (1 - k); if (k >= 1 && !d.vurdu) { d.vurdu = true; d.ucusY = 0; d.T.hv = -9; d.T.e = d.T.e.map(() => .5); d.T.v = [0, 3.2, 5.2]; d.vurKutu({ bicim: { tur: 'daire', x: d.x, z: d.z, r: 1.4 }, itme: 7 }); P.x = d.x; P.y = d.y + .1; P.z = d.z; if (window.EFEKT) { EFEKT.patla(P, { tur: 'kaya', boy: 1, n: 12 }); EFEKT.halka(P, { boy: 1.5, renk: '#ffe9c4', yatik: true }); } SAVAS.ses('vurTas', { guc: 1, hiz: .8 }); if (window.KAMERA && KAMERA.it) KAMERA.it(4, .14); } },
      bitir(d) { d.ucusY = 0; }
    }],
    canlan(d, dt) {
      sis(d, dt);
      const T = d.T, p = d.kk.p, y = d.kk.yuz, st = d.durum, uy = st === 'uyari' ? d.p : 0, ac = st === 'acik' ? 1 : 0, ser = st === 'sersem' && d.sersemSn > .4 || T.yorgun > 0, pay = d.can / d.canMax;
      if (st !== 'yenildi' && d.can > 0 && T.kopuk < (pay <= .34 ? 2 : pay <= .67 ? 1 : 0)) { kop(d, T.yon || 0); if (d.sersemlet && st !== 'sersem') d.sersemlet(.6); }
      const n = T.kopuk, minik = n === 2; let kos = d.hizO, h = 0; T.f += dt * (minik ? 13 : 8.4) * (kos > .08 ? 1 : .0) + dt * (kos > .08 ? 0 : 1.6);
      if (kos > .08) h = Math.abs(sin(T.f / 1)) * (minik ? .26 : .34) * Math.min(1, kos * 1.6); const hiz = dt ? (h - (T.h0 || 0)) / dt : 0; T.h0 = h;
      let alt = h; // alttaki sıçrar, üsttekiler geç kalıp birbirine çarpar
      for (let i = 0; i < 3; i++) {
        if (i < n) continue; if (i === n) { const o = T.y[i]; if (o > alt + .01) { T.v[i] -= 26 * dt; T.y[i] = Math.max(alt, o + T.v[i] * dt); if (T.y[i] === alt) { T.ev[i] += 5; T.v[i] = 0; } } else { T.y[i] = alt; T.v[i] = Math.max(0, hiz * .9); if (hiz < 0 && h < .04 && !T.yer) { T.ev[i] += 3.4; T.yer = 1; } if (h > .1) T.yer = 0; } }
        else { T.v[i] -= 26 * dt; let yy = T.y[i] + T.v[i] * dt; if (yy <= alt) { yy = alt; if (T.v[i] < -1.2) T.ev[i] += Math.min(5, -T.v[i] * 1.5); T.v[i] = Math.max(0, hiz); } if (yy > alt + .34) { yy = alt + .34; T.v[i] = Math.min(T.v[i], .5); } T.y[i] = yy; }
        T.ev[i] += (-T.e[i] * 260 - T.ev[i] * 13) * dt; T.e[i] = kis(T.e[i] + T.ev[i] * dt, -.3, .5); const e = T.e[i] + uy * .26 * (1 + .25 * sin(d.t * 40 + i)), k = p['k' + i], ti = uy > .55 ? sin(d.t * 46 + i * 2) * .022 : 0, a = d.omur * 7 - i * 1.0, sw = ac * (1 - d.p * .7) + (ser ? .8 : 0), kat = i - n;
        k.scale.set(1 + e * .5, 1 - e, 1 + e * .5); k.position.set(ti + sin(a) * .11 * sw * kat + sin(d.omur * 1.7 + i) * .012, T.y[i], cos(a) * .09 * sw * kat - uy * .07 * kat + T.lx * -.12 * kat); k.rotation.set(-.05 * uy * kat, sin(d.omur * .9 + i * 2.1) * .13 * (1 - uy) + sw * sin(a * .5 + i * 2) * .5 * (kat ? 1 : 0), sin(a + 1) * .10 * sw * (kat + .3) + sin(T.f + i) * .05 * kos); alt = T.y[i] + H[i] * (1 - e);
      }
      const el = T.el = yak(T.el || 0, st === 'yenildi' && d.puf ? 1 : 0, 14, dt), eb = Math.max(.0001, el * 1.25); p.elL.scale.setScalar(eb); p.elR.scale.setScalar(eb); p.elL.rotation.z = .1; p.elR.rotation.z = -.75 + .55 * sin(d.t * 13);
      T.lx *= Math.exp(-9 * dt);
      for (let i = 0; i < 3; i++) p['k' + i].visible = true; for (let i = 0; i < n; i++) { const u = T.u && T.u.i === i ? T.u : null, k = p['k' + i]; if (!u) { k.scale.setScalar(.0001); continue; } u.t += dt; u.vy -= 20 * dt; u.y += u.vy * dt; if (u.y < 0) { u.y = 0; u.vy *= -.45; u.v *= .6; } u.x += u.v * dt; const s = u.t > .7 ? Math.max(.0001, 1 - (u.t - .7) / .25) : 1; k.position.set(sin(u.a) * u.x, u.y, cos(u.a) * u.x); k.rotation.set(u.t * 5, u.a, u.t * 6); k.scale.setScalar(s); if (u.t > .95) T.u = null; }
      if (st === 'yenildi') { y.hal(d.puf ? 'sevinc' : 'saskin'); return; } if (ser || ac && d.p < .85) basDon(y); else if (st === 'uyari') ifade(y, uy > .7 ? 'oyun' : 'odak').bak(0, -.3); else if (st === 'saldiri') ifade(y, 'oyun').bak(0, -.6); else if (T.kac > 0) y.hal('saskin').bak(sin(d.omur * 9), 0); else ifade(y, 'dalgin').agiz(kos > .3 ? .25 * Math.abs(sin(T.f)) : 0);
    }
  });
})();
