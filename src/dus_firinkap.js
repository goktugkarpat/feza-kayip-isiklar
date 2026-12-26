/* Fırın Kaplumbağa: kabuğu soba, üstünde çaydanlık (Ejderha Vadisi, yakın, orta). Kabuğa girip döner, üç kez seker; sonunda ters döner, bacakları havada kalır. Sahibi: dusman3. */
(function () {
  'use strict';
  const sn = Math.sin, cs = Math.cos, PI = Math.PI, kis = MV.kis, S = SEKIL, P = { x: 0, y: 0, z: 0 };
  const don = (k, x, y, z, a) => { const r = k.rotation; r.x += (x - r.x) * a; r.y += (y - r.y) * a; r.z += (z - r.z) * a; }, boy = (k, s, a) => k.scale.setScalar(k.scale.x + (s - k.scale.x) * a), yer = (k, x, y, z, a) => { const o = k.position, i = k.userData.ilk; o.x += (i.x + x - o.x) * a; o.y += (i.y + y - o.y) * a; o.z += (i.z + z - o.z) * a; };
  const TEN = '#6fcf62', ACIK = '#c4ec8a', DEMIR = ['#2c3560', '#4f62a0', '#7f97d6'], BAKIR = ['#d9702e', '#ffc46a'], EMAYE = ['#d42f4a', '#ff6a6e'];
  function parcalar() {
    const pencere = a => { const c = [sn(a) * .60, .50, cs(a) * .60], d = [-.38, a, 0], M = (z, e) => { const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(-.42, a, 0, 'YXZ')), m = new THREE.Matrix4().makeRotationFromQuaternion(q); m.setPosition(new THREE.Vector3(...c).add(new THREE.Vector3(0, 0, z).applyQuaternion(q))); return m; };
      return [{ g: S.top(.165, { seg: 8, z: .3 }), M: M(.035), renk: ['#ffd84a', '#ff7a1e'], tur: 'isik', cizgi: 0 }, { g: S.halka(.165, .045, { seg: 10, kes: 4 }), M: M(.045), renk: BAKIR, tur: 'metal' }, ...[-.06, .06].map(x => { const m = M(.095); m.multiply(new THREE.Matrix4().makeTranslation(x, 0, 0)); return { g: S.boru([[0, -.15, 0], [0, .15, 0]], .02, .02, { seg: 1, kes: 4 }), M: m, renk: '#2c3560', cizgi: 0 }; })]; };
    return [
      { ad: 'govde', mil: [0, .46, 0], g: [
        { g: S.tombul([[.60, .20], [.72, .38], [.56, .72], [.34, .86], [0, .87]], 15), renk: DEMIR, tur: 'parlak' },
        { g: S.halka(.705, .062, { seg: 16, kes: 5 }), konum: [0, .34, 0], donme: [PI / 2, 0, 0], renk: BAKIR, tur: 'metal' }, { g: S.halka(.36, .045, { seg: 11, kes: 4 }), konum: [0, .865, 0], donme: [PI / 2, 0, 0], renk: BAKIR, tur: 'metal' },
        { g: S.tombul([[0, 0], [.30, 0], [.32, .02], [0, .035]], 14), konum: [0, .86, 0], renk: '#ff7a2a', tur: 'isik', cizgi: 0 },
        { g: S.tombul([[0, .10], [.40, .11], [.60, .22]], 14), renk: ['#ffe9b0', '#f0c67a'], tur: 'sirt', cizgi: .6 },
        ...pencere(.92), ...pencere(-.92), ...pencere(PI - .8), ...pencere(PI + .8),
        { g: S.boru([[.0, .70, -.42], [0, .98, -.54], [0, 1.14, -.56]], .10, .105, { kes: 7, seg: 3 }), renk: ['#4f62a0', '#8fa6e0'], tur: 'parlak' }, { g: S.halka(.11, .035, { seg: 9, kes: 4 }), konum: [0, 1.14, -.56], donme: [PI / 2, 0, 0], renk: BAKIR, tur: 'metal' }] },
      { ad: 'cay', ust: 'govde', mil: [0, .89, 0], yay: { uc: [0, .4, 0], sert: 130, sonum: 7, guc: .8 }, g: [{ tur: 'parlak', g: S.hamur([{ top: [0, 1.06, 0], r: [.24, .19, .24], renk: '#f04a5e' }, { kap: [[.18, 1.04, .03], [.38, 1.22, .06]], r0: .07, r1: .042, renk: '#f04a5e', k: .08 }, ...[[.10, 1.08, .20], [-.12, 1.02, .19], [0, .97, .22], [-.21, 1.10, .02], [.19, 1.12, -.10], [-.08, 1.10, -.22]].map(b => ({ boya: b, r: .045, renk: '#fff6e6', sert: 1 }))], { k: .08, n: 11, gecis: .2 }) },
        { g: S.halka(.12, .032, { seg: 6, kes: 4, yay: PI * 1.1 }), konum: [-.22, 1.08, 0], donme: [0, 0, PI * .45], renk: '#fff0c8', tur: 'parlak' }] },
      { ad: 'kapak', ust: 'cay', mil: [0, 1.21, 0], g: [{ g: S.tombul([[.17, .0], [.13, .06], [0, .09]], 10), konum: [0, 1.20, 0], renk: EMAYE, tur: 'parlak' }, { g: S.top(.05, { seg: 7 }), konum: [0, 1.32, 0], renk: '#ffd04a', tur: 'parlak' }] },
      { ad: 'bas', ust: 'govde', mil: [0, .42, .52], g: [{ tur: 'parlak', g: S.hamur([{ kap: [[0, .36, .48], [0, .52, .76]], r0: .18, r1: .19, renk: TEN }, { top: [0, .72, .90], r: [.36, .32, .33], renk: TEN }, { top: [0, .58, 1.12], r: [.27, .18, .20], renk: ACIK, k: .16 }, { boya: [0, .36, .72], r: [.14, .16, .2], renk: ACIK }, { boya: [.13, 1.02, .80], r: .07, cift: true, renk: '#3fa05a' }, { boya: [0, 1.02, .66], r: .08, renk: '#3fa05a' }], { k: .13, n: 13, gecis: .3 }) }] },
      { ad: 'on', cift: true, ust: 'govde', mil: [.42, .30, .36], g: { g: S.hamur([{ kap: [[.42, .30, .36], [.55, .12, .50]], r0: .15, r1: .15 }, { top: [.57, .07, .56], r: [.16, .08, .17] }], { k: .08, n: 5 }), renk: ['#3fa05a', TEN], tur: 'parlak' } },
      { ad: 'arka', cift: true, ust: 'govde', mil: [.42, .30, -.34], g: { g: S.hamur([{ kap: [[.42, .30, -.34], [.54, .12, -.44]], r0: .15, r1: .15 }, { top: [.56, .07, -.42], r: [.16, .08, .17] }], { k: .08, n: 5 }), renk: ['#3fa05a', TEN], tur: 'parlak' } }];
  }
  function sek(d, ilk) { // yeni yön: Feza'nın o anki yeri; kısa durup yeniden fırlar
    d.kx3 = 0; d.no3++; if (!ilk) { d.yn3 = d.hedef.yon + (d.rnd() - .5) * .25; d.ez3 = 1; P.x = d.x; P.y = d.y + .3; P.z = d.z; if (window.EFEKT) { EFEKT.kivilcim(P, { boy: .55, n: 8, renk: '#ffb52e' }); EFEKT.toz(P, { n: 6, boy: .3 }); } SAVAS.ses('sek', { guc: .8, hiz: .8 + .12 * d.no3 }); d.vurdu = false; }
  }
  /* unutma sisi: ayaktan yükselen mor pus + yanıp sönen küçük yıldızlar; yenilince (kendini hatırlayınca) dağılır */
  const SIS = 'float bs=smoothstep(0.62,.0,p.y+gr(vec2(p.x*3.+p.z*2.,p.y*2.-uBt))*.36)*uBuyu; c=mix(c,mix(c*vec3(.70,.56,1.)+vec3(.08,.02,.16),vec3(.36,.20,.74),.45),bs*.75); { vec2 sg=vec2(p.x+p.z*.7,p.y-uBt*.10)*8., sh=floor(sg), sf=fract(sg)-.5; float sr=hs(sh), st=max(0.,sin(uBt*7.+sr*40.)), sy=(1.-ks(0.,abs(sf.x)*abs(sf.y)*16.+length(sf)*.8-.44*st))*step(.66,sr)*uBuyu*smoothstep(1.15,0.35,p.y); c=mix(c,vec3(.95,.84,1.),sy); duz=max(duz,sy); }', SP = { x: 0, y: 0, z: 0 };
  const sisU = u => Object.assign(u || {}, { uBuyu: { value: 1 }, uBt: { value: 0 } });
  function sis(d, dt) { const u = d.kk.u, yen = d.durum === 'yenildi'; u.uBt.value = (u.uBt.value + dt * .5) % 50; u.uBuyu.value += ((yen ? 0 : 1) - u.uBuyu.value) * (1 - Math.exp(-6 * dt)); if (!yen && window.EFEKT && EFEKT.kivilcim && (d.sisT = (d.sisT || .6) - dt) < 0) { d.sisT = .9 + d.rnd() * .9; const a = d.rnd() * 6.28, r = d.r * d.olcek; SP.x = d.x + Math.sin(a) * r; SP.z = d.z + Math.cos(a) * r; SP.y = (d.y || 0) + d.boy * d.olcek * (.3 + d.rnd() * .6); EFEKT.kivilcim(SP, { n: 1, boy: .2, renk: '#c79bff' }); } }
  DUSMAN.tanim('firinkap', {
    can: 145, hiz: 1.7, r: .72, boy: 1.4, agir: .55, sinif: 'yakin', mesafe: 1.9, renkPuf: '#c39bff', tacY: 1.0, ses: 'vurTas',
    kapali(d) { return d.durum === 'saldiri' && d.s && d.s.ad === 'don'; },
    kur(d) {
      const u = sisU({ uKor: { value: 0 } });
      d.kk = KUKLA.kur({ ad: 'firinkap', kontur: 3.2, isl: .5, u, nefesKemik: 'bas', parcalar, desen: 'if(id>1.5&&id<2.5){ c=mix(c*vec3(.78,.62,.70),min(c*1.25+vec3(.16,.13,.05),1.),uKor); }' + SIS,
        yuz: { ust: 'bas', goz: [[.165, .835, 1.105], .170], egim: .40, acik: .28, ag: [0, .590, 1.315], agEn: .17, tur: 'saf', iris: '#c8641e', ten: '#8fdc78', kas: false, kasRenk: '#3f8a56', kasEn: .74, kasYuk: .22, kasKalin: .95, yanak: [[.28, .64, 1.10], .11], gulus: .7 } });
      d.u3 = u; d.grup.add(d.kk.grup);
    },
    basla(d) { d.kk.sifirla(); d.f3 = d.rnd() * 6; d.ic3 = 0; d.sp3 = 0; d.ters3 = 0; d.ez3 = 0; d.no3 = 0; d.kor3 = .2; d.dum3 = .5; },
    canlan(d, dt) {
      sis(d, dt); const k = d.kk, p = k.p, y = k.yuz, a = 1 - Math.exp(-15 * dt), h = d.hizO || 0, dr = d.durum, q = d.p, ad = d.s && d.s.ad; d.f3 += dt * (2.4 + 8 * h); const f = d.f3, s = sn(f);
      let ic = 0, sp = 0, ters = 0, bx = -.14 + .03 * s, by = 0, bz = 0, gx = 0, gz = 0, gy = 0, bzl = 0, ay = 0, sal = 0, kor = .25 + .15 * sn(d.f3 * .8), kp = .015 + .02 * Math.max(0, s), li = 0, sel = 0;
      if (h > .1) { bx = -.18; ay = .65 * s * h; gz = .085 * s * h; gy = .04 * Math.abs(cs(f)) * h; bz = -.06 * s; bzl = .05 * cs(f); }
      if (dr === 'uyari' && ad === 'don') { kor = .3 + .7 * q; ic = kis((q - .18) * 3, 0, 1); gz = .06 * sn(d.t * 40) * q; gy = -.12 * ic; sp = q > .55 ? (q - .55) * 22 : 0; kp = .05 + .16 * q * Math.abs(sn(d.t * 30)); if (q < .3) y.hal('mutlu').agiz(.35); else y.hal('saskin'); }
      else if (dr === 'saldiri' && ad === 'don') { kor = 1; ic = 1; gy = -.10; sp = 21; kp = .12 * Math.abs(sn(d.t * 34)); gz = .05 * sn(d.t * 21); }
      else if (dr === 'uyari') { gx = -.38 * q; gy = .18 * q; li = -1.0 * q; bx = -.3 * q; kor = .3 + .4 * q; y.hal('mutlu').agiz(.35); } // ön ayaklarını kaldırıp şahlanır
      else if (dr === 'saldiri') { const v = Math.min(1, q * 3); gx = MV.kar(-.38, .16, v) * (1 - Math.max(0, q - .6) * 2); gy = .3 * sn(PI * Math.min(1, q * 1.6)); li = .4 * v; y.hal('mutlu').kas(.7).agiz(.95); }
      else if (dr === 'acik' && ad === 'don') { ters = q < .90 ? 1 : 0; ic = 0; sal = 1; kor = .1; y.hal('sersem'); y.agiz(.5 + .3 * sn(d.t * 10)); bx = 1.15 + .1 * sn(d.t * 8); bz = .3 * sn(d.t * 6); }
      else if (dr === 'acik') { bx = .02 + .06 * sn(d.t * 9); y.hal('yorgun'); kp = .1 * Math.abs(sn(d.t * 9)); }
      else if (dr === 'sersem') { ic = q < .25 && d.sersemSn < .4 ? .6 : 0; bz = .3 * sn(d.t * 8); y.hal('sersem'); }
      else if (dr === 'yenildi') { y.hal(d.puf ? 'sevinc' : 'saskin'); sel = d.puf ? 1 : 0; gx = -.22 * sel; kp = .06 + .06 * sn(d.t * 14); bx = -.2; bz = .10 * sn(d.t * 7.5); }
      else { y.hal('dur').kas(.45); const w = SAVAS.sar(d.hedef.yon - d.yon); by = kis(w, -.7, .7) * .7; y.bak(kis(w, -1, 1) * .7, .1); }
      d.ic3 += (ic - d.ic3) * Math.min(1, dt * (ic ? 20 : 11)); const i = d.ic3; if (d.ters3 !== ters && Math.abs(d.ters3 - ters) < .02) d.ters3 = ters; d.ters3 += (ters - d.ters3) * Math.min(1, dt * 10); const tt = d.ters3, bom = sn(PI * tt); d.ez3 = Math.max(0, d.ez3 - dt * 5);
      if (sp) d.sp3 += sp * dt; else { d.sp3 = SAVAS.sar(d.sp3); d.sp3 += -d.sp3 * Math.min(1, dt * 7); }
      p.govde.rotation.set(p.govde.rotation.x + (gx - p.govde.rotation.x) * a, d.sp3, tt * PI + gz + sal * tt * .22 * sn(d.t * 5.5), 'ZXY');
      yer(p.govde, 0, gy + bom * .55, 0, a * (bom > .05 ? .9 : 1)); p.govde.scale.set(1 + .16 * d.ez3, 1 - .22 * d.ez3, 1 + .16 * d.ez3);
      yer(p.bas, 0, bzl - .05 * i, -.34 * i, 1); boy(p.bas, 1 - .72 * i, 1); don(p.bas, bx, by, bz, a);
      ['onL', 'onR', 'arkaL', 'arkaR'].forEach((n, j) => { const b = p[n], c = j === 0 || j === 3 ? 1 : -1, yn = j % 2 ? -1 : 1, t = tt > .5 ? sn(d.t * 13 + j * 1.7) * .75 : 0; yer(b, -.20 * i * yn, .05 * i, (j < 2 ? -.18 : .18) * i, 1); boy(b, 1 - .75 * i, 1); if (sel && j === 1) don(b, -1.5, 0, -.5 - .55 * sn(d.t * 15), a); else don(b, ay * c + (j < 2 ? li : 0) + t, 0, tt > .5 ? t * .5 * yn : 0, a); }); // sel: sağ ön ayağıyla el sallar
      /* çaydanlık: ters dönünce yuvarlanıp karnının üstüne konar */
      const c = p.cay; if (tt > .5) { c.position.set(0, -.36, 0); c.rotation.z = PI; } else { c.position.copy(c.userData.ilk); c.rotation.z = 0; } p.kapak.position.y = p.kapak.userData.ilk.y + kp + .25 * bom; p.kapak.rotation.z = kp * 1.4 * sn(d.t * 27);
      d.kor3 += (kor - d.kor3) * Math.min(1, dt * 9); d.u3.uKor.value = d.kor3;
      if (window.EFEKT && (d.dum3 -= dt) < 0) { d.dum3 = kor > .8 ? .1 : .55; if (tt < .4) { const o = d.olcek; P.x = d.x - sn(d.yon) * .55 * o; P.y = d.y + 1.22 * o; P.z = d.z - cs(d.yon) * .55 * o; EFEKT.toz(P, { n: kor > .8 ? 2 : 1, boy: kor > .8 ? .20 : .13, renk: '#efe6ea', hiz: .5 }); } }
    },
    saldirilar: [{ ad: 'don', menzil: [0, 6.5], uyari: 1.0, sure: 2.35, acik: 2.4, bekle: 2.6, agirlik: 2, kilit: .8, isaret: { tur: 'cizgi', boy: 4.6, en: 1.5 },
      basla(d) { d.no3 = 0; }, acikta(d) { if (d.ters3 > .5) d.don(.35, 5); }, yap(d, p, dt) {
        if (d.ilk) { d.yn3 = d.yon; d.no3 = 0; sek(d, true); } d.kx3 += dt; const t = d.kx3, hz = t < .10 && d.no3 > 1 ? 0 : 7.6 * (t < .5 ? 1 : 1 - (t - .5) * 1.4); d.x += sn(d.yn3) * hz * dt; d.z += cs(d.yn3) * hz * dt;
        const duv = SAVAS.it(d, d.r); if (!d.vurdu && !(d.hv3 > ZAMAN.t) && d.vurKutu({ bicim: { tur: 'daire', x: d.x, z: d.z, r: d.r + .08 }, itme: 1.4 }) > 0) { d.vurdu = true; d.hv3 = ZAMAN.t + .8; }
        const ilr = sn(d.yn3) * (d.hedef.x - d.x) + cs(d.yn3) * (d.hedef.z - d.z); if ((t > .56 || duv && t > .16 || t > .2 && ilr < -1.5) && d.no3 < 4) sek(d); if (d.no3 >= 4 && ilr < -1.4) d.erken = true; d.donuk3 = d.yn3; if (p >= 1 || d.erken) { d.yon = d.yn3; SAVAS.ses('devril', { guc: .7 }); } } },
    { ad: 'kut', menzil: [0, 2.2], uyari: .85, sure: .45, acik: 1.3, bekle: 2.6, isaret: { tur: 'daire', r: 1.6 }, // ön ayaklarıyla yere kütler
      yap(d, p) { if (!d.vurdu && p > .32) { d.vurdu = true; const o = d.olcek; d.vurKutu({ bicim: { tur: 'daire', x: d.x, z: d.z, r: 1.6 * (o > 1 ? 1.2 : 1) }, itme: 1.2 }); P.x = d.x + sn(d.yon) * .6; P.y = d.y + .1; P.z = d.z + cs(d.yon) * .6; if (window.EFEKT) { EFEKT.halka(P, { boy: 1.5 * o, renk: '#ffd0a0', yatik: true }); EFEKT.toz(P, { n: 9, boy: .4 }); } SAVAS.ses('vurAgir', { guc: .7 }); if (window.KAMERA && KAMERA.it) KAMERA.it(3, .12); } } }],
    vuruldu(d) { if (d.ters3 > .5) d.sal3 = 1; },
    dost: { hal: 'el' }, el() { }
  });
})();
