/* KOZALAKÇIK (orman, yakın, küçük). Sahibi: y_orman. Pulları tak tak kapanır, top olup çizgi boyunca yuvarlanır; durunca pulları şemsiye gibi açılır, başı döner (zayıf an).
   Her pul ayrı kemiktir ve kendi yayıyla sallanır: PUL listesi {ad, ek:dönme ekseni, hal:halka no, on:yüzü örten pul}. Düzen: dus_mantik.js */
(function () {
  'use strict'; if (!window.DUSMAN || !window.KUKLA) return;
  var S = SEKIL, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, max = Math.max, min = Math.min, kis = MV.kis, yum = MV.yum, yak = MV.yak, OY = .55, T0 = 1.25, V = THREE.Vector3, P = { x: 0, y: 0, z: 0 }, EO = {};
  var SIS = 'if(id<11.5){ float bs=smoothstep(.70,.02,p.y+gr(vec2(p.x*3.+p.z*2.,p.y*2.-uBt))*.34); c=mix(c,c*vec3(.66,.52,.95)+vec3(.05,.01,.11),uBuyu*bs*.55); vec2 pq=vec2(p.x*.8+p.z*.7,p.y+p.x*.2)*10.; float ph=hs(floor(pq)); c=mix(c,vec3(.93,.74,1.),uBuyu*step(.74,ph)*(1.-smoothstep(.10,.24,length(fract(pq)-.5)))*(.5+.5*sin(uBt*9.+ph*60.))); }';
  /* halkalar: [tepeden açı, pul sayısı, boy, en, kaydırma] */
  var HAL = [[.36, 5, .25, .38, 0], [.84, 8, .37, .33, 0], [1.38, 9, .37, .33, 0], [1.93, 8, .36, .34, .5]], PUL = [];
  HAL.forEach(function (h, i) { for (var j = 0; j < h[1]; j++) { var a = (j + h[4]) / h[1] * 2 * PI, q = abs(Math.atan2(sin(a), cos(a))); if (i === 2 && q < .8) continue; var on = i === 1 && q < .9; PUL.push({ ad: 'pul' + PUL.length, a: a, hal: i, on: on, boy: on ? .50 : h[2], en: on ? .37 : h[3], f: h[0], ek: new V(cos(a), 0, -sin(a)), gec: (j * 7 % 5) / 5 }); } });
  function parcalar() {
    var L = [
      { ad: 'kok', mil: [0, OY, 0] },
      { ad: 'govde', ust: 'kok', mil: [0, OY, 0], g: [{ tur: 'parlak', g: S.hamur([{ top: [0, OY, 0], r: [.36, .40, .36], renk: '#ffc06a' }, { top: [0, .60, .13], r: [.31, .27, .27], renk: '#ffedc8', k: .1 }, { top: [0, .50, .30], r: [.17, .10, .10], renk: '#fff3d8' }], { k: .12, n: 15, gecis: .35, golge: .5 }) }] },
      { ad: 'sap', ust: 'govde', mil: [0, .95, 0], yay: { uc: [0, .3, 0], sert: 70, sonum: 4.5, guc: 1.3, sallan: .05 }, g: [{ g: S.boru([[0, .92, 0], [.01, 1.02, 0], [.05, 1.11, 0]], .05, .038, { kes: 5, seg: 4 }), renk: '#8a5236', cizgi: .7 },
        { g: S.yaprak(.15, .32, .8, { seg: 4, kes: 5, kalin: .2 }), konum: [.04, 1.08, 0], donme: [0, 1.2, -.7], renk: ['#4fae62', '#b6ea78'], tur: 'yaprak', cizgi: .8 }, { g: S.yaprak(.13, .25, .8, { seg: 4, kes: 5, kalin: .2 }), konum: [.04, 1.08, 0], donme: [0, -1.6, .75], renk: ['#4fae62', '#a2dc6c'], tur: 'yaprak', cizgi: .8 }] },
      { ad: 'kol', cift: true, ust: 'govde', mil: [.31, .50, .14], yay: { uc: [.24, -.06, .05], sert: 80, guc: 1.2 }, g: [{ g: S.boru([[.30, .50, .14], [.42, .455, .18], [.53, .43, .21]], .055, .048, { kes: 6, seg: 3 }), renk: '#c4784a', tur: 'parlak', cizgi: .8 }, { g: S.top(.098, { seg: 9 }), konum: [.57, .425, .22], renk: ['#ffcf8a', '#fff0c8'], tur: 'parlak' }] },
      { ad: 'ayak', cift: true, ust: 'kok', mil: [.15, .20, .02], g: [{ g: S.boru([[.15, .24, .02], [.155, .16, .03], [.16, .08, .06]], .07, .07, { kes: 6, seg: 3 }), renk: '#c4784a', tur: 'parlak', cizgi: .8 }, { g: S.top(.125, { seg: 10, y: .68, z: 1.35 }), konum: [.17, .075, .12], renk: ['#c9512e', '#f58a4e'], tur: 'parlak' }] }
    ], c1 = new THREE.Color('#8f4a30'), c2 = new THREE.Color('#d9813f'), c3 = new THREE.Color('#ffe3a0'), i1 = new THREE.Color('#ffb52e'), i2 = new THREE.Color('#fff0a0');
    PUL.forEach(function (p) {
      var r = .385, h = .415, x = sin(p.f) * r, y = OY + cos(p.f) * h, b = Math.atan2(cos(p.f) * r, sin(p.f) * h), m = [sin(p.a) * x, y, cos(p.a) * x], ton = .92 + .16 * p.gec;
      L.push({ ad: p.ad, ust: 'govde', mil: m, g: [{ g: S.yaprak(p.en, p.boy, p.boy / .50, { seg: 5, kes: 5, kalin: .20, uc: 1.5 }), tur: 'parlak', cizgi: .85, M: new THREE.Matrix4().makeRotationY(p.a).multiply(new THREE.Matrix4().makeRotationX(PI - b - T0)).setPosition(m[0], m[1], m[2]),
        renk: function (x, y, z, nx, ny, nz, c) { var t = kis(y / p.boy, 0, 1); if (nz > .15) c.copy(i1).lerp(i2, t); else c.copy(c1).lerp(c2, yum(0, .6, t)).lerp(c3, yum(.62, .92, t)).multiplyScalar(ton); } }] });
    }); return L;
  }
  DUSMAN.tanim('kozalak', {
    can: 32, hiz: 2.7, r: .5, boy: 1.15, agir: .1, sinif: 'yakin', mesafe: 2.6, puan: 1, renkVur: '#ffd08a', renkPuf: '#cfa8ff', dost: { hal: 'ziplar' },
    kur: function (d) {
      d.kk = KUKLA.kur({ ad: 'dus_kozalak', kontur: 3, u: { uBuyu: { value: 1 }, uBt: { value: 0 } }, desen: SIS, parcalar: parcalar,
        yuz: { ust: 'govde', goz: [[.150, .685, .295], .152], egim: .52, acik: .22, ag: [0, .485, .395], agEn: .115, tur: 'saf', iris: '#3f8a4a', irisBoy: .74, ten: '#ffedc8', kas: false, yanak: [[.27, .52, .30], .10], gulus: .7 } });
      d.grup.add(d.kk.grup); d.A = PUL.map(function () { return { a: .5, v: 0 }; });
    },
    basla: function (d) { d.kk.sifirla(); d.M = { f: d.rnd() * 6, h: 0, ax: 0, rz: 0, y: 0, yv: 0, ez: 1, ry: 0, don: 0, kap: 0 }; d.A.forEach(function (a) { a.a = .1; a.v = 0; }); d.kk.u.uBuyu.value = 1; d.carpti = false; },
    canlan: function (d, dt) {
      var M = d.M, k = d.kk, p = k.p, y = k.yuz, q = d.p || 0, t = d.t || 0, h = d.durum, bz = h === 'yenildi', ax = -.10, rz = 0, yy = 0, ez = 1, ry = 0, hiz = 14, ay = 0, by = 0, kap = 0, kL = .15, kR = .15, i, A, hz = kis(d.hizO || 0, 0, 1.3), top = h === 'saldiri', se = h === 'sersem' && d.sersemSn > .4;
      M.h = yak(M.h, hz, 9, dt); M.f += dt * (2.4 + 9.5 * M.h); k.u.uBt.value = (k.u.uBt.value + dt * .5) % 50; k.u.uBuyu.value = yak(k.u.uBuyu.value, bz ? 0 : 1, bz ? 5 : 7, dt);
      var s = sin(M.f), z = abs(s), ha = 0, on = 3.35, op = [.50, .50, .46, .50]; y.bak(0, .1);
      if (h === 'uyari') { // pullar alttan yukarı tak tak kapanır, en son yüzünün önü; top olunca geri yaylanır
        ha = 1; op[3] = q > .10 ? -.03 : 1.0; op[2] = q > .24 ? -.03 : .9; op[1] = q > .38 ? -.03 : .7; op[0] = q > .38 ? -.03 : 1.0; on = q > .50 ? -.04 : 3.35; kap = q > .56 ? 1 : 0;
        ez = 1 + (q < .5 ? .07 * sin(q * 60) : -.10 * yum(.55, .9, q)); yy = q < .55 ? 0 : -.05; ax = -.10 - .75 * yum(.58, .95, q); rz = q > .55 ? sin(t * 42) * .06 : sin(t * 26) * .03; hiz = 20; kL = kR = 1.7 * (1 - kap); y.hal('saskin').bak(0, .25);
      } else if (top) { ha = 1; op = [-.03, -.03, -.03, -.03]; on = -.04; kap = 1; M.don += dt * 4 * PI / .8; yy = -.05 + abs(sin(q * PI * 3)) * .13 * (1 - q); ez = 1; hiz = 40; }
      else if (h === 'acik') { // pop! şemsiye gibi açılır, topaç gibi yalpalar
        var c = yum(.84, .97, q), f = t * 5.2, w = (1 - c) * yum(0, .12, q); ha = 1; op = [1.45, 2.15, 1.85, 1.40]; for (i = 0; i < 4; i++) op[i] = op[i] * (1 - c) + .4 * c + sin(t * 9 - i) * .10 * w; on = 3.2; ax = -.12 + cos(f) * .24 * w; rz = sin(f) * .26 * w; ry = sin(t * 2.6) * .55 * w; yy = .42 * sin(PI * kis(q / .16, 0, 1)) + .30 * sin(PI * kis((q - .84) / .16, 0, 1)); kL = .5 + sin(f) * .5; kR = .5 - sin(f) * .5; ay = sin(f) * .3; by = -ay; if (c < .5) y.hal('sersem'); else y.hal('saskin');
      } else if (se) { ha = 1; op = [.8, 1.2, 1.1, 1.0]; rz = sin(t * 5) * .22; ax = cos(t * 5) * .18; y.hal('sersem'); }
      else if (bz) { op = [.35, .6, .7, .8]; for (i = 0; i < 4; i++) op[i] += .28 * sin(t * 16 - i * .9); if (d.puf === false) { y.hal('saskin'); kL = kR = 1.9; ay = sin(t * 30) * .7; by = -ay; } else { y.hal(t % 1 < .55 ? 'sevinc' : 'mutlu'); rz = sin(t * 9) * .12; ez = 1 + .07 * sin(t * 18); kL = .3; kR = .2; } }   // el sallamayı dusman.js (elSalla) üstüne ekler
      else if (h === 'dogus') { yy = -.9 * (1 - yum(0, .5, q)) + .35 * sin(PI * kis((q - .35) / .65, 0, 1)); on = q < .55 ? 0 : 3.35; if (q < .55) op = [0, 0, 0, 0]; kap = q < .45 ? 1 : 0; hiz = 40; y.hal('saskin'); }
      else { yy = z * .26 * M.h; ez = 1 + (z - .5) * .20 * M.h + .02 * s * (1 - M.h); rz = s * (.13 * M.h + .05 * (1 - M.h)); ax = -.24 + .14 * M.h; ay = cos(M.f) * .9 * M.h; by = -ay; for (i = 0; i < 4; i++) op[i] += (z * .35) * M.h + .06 * sin(M.f + i) * (1 - M.h); kL = .2 + .5 * z * M.h; kR = kL; hiz = 26; y.hal('dur').bak(sin(M.f * .3) * .35 * (1 - M.h), .1); }
      if (!top && M.don) { M.don = 0; M.ax = 0; }
      M.ax = yak(M.ax, ax, hiz, dt); M.y = yak(M.y, yy, max(hiz, 22), dt); M.ez = yak(M.ez, ez, 22, dt); M.rz = yak(M.rz, rz, 18, dt); M.ry = h === 'acik' ? ry : yak(M.ry % (2 * PI), 0, 10, dt); M.kap = yak(M.kap, kap, 26, dt);
      p.kok.rotation.set(M.ax + M.don, M.ry, M.rz); p.kok.position.y = OY + M.y; var w2 = 1 / Math.sqrt(max(.4, M.ez)); p.kok.scale.set(w2, M.ez, w2); var ac = max(.01, 1 - M.kap); if (d.agR === undefined) d.agR = k.u.uAr.value; k.u.uAr.value = M.kap > .5 ? 0 : d.agR;   // top olunca ağız pulun üstüne boyanmasın
     
      p.ayakL.rotation.x = ay; p.ayakR.rotation.x = by; p.ayakL.scale.setScalar(ac); p.ayakR.scale.setScalar(ac); p.kolL.scale.setScalar(ac); p.kolR.scale.setScalar(ac); p.kolL.rotation.z = kL; p.kolR.rotation.z = -kR; p.kolR.rotation.y = 0; p.goz0.scale.setScalar(ac); p.goz1.scale.setScalar(ac); p.kas0.scale.setScalar(ac); p.kas1.scale.setScalar(ac);
      var se2 = ha ? 520 : 230, so = ha ? 17 : 11, n = min(3, Math.ceil(dt / .017)), e = dt / max(1, n), j; // pul yayları: hafif geç kalır, taşar, titrer
      for (i = 0; i < PUL.length; i++) { var u = PUL[i], hd = u.on ? on : op[u.hal]; A = d.A[i]; if (u.on && h === 'acik') hd = 3.2; for (j = 0; j < n; j++) { A.v += ((hd - A.a) * se2 * (.75 + .5 * u.gec) - A.v * so) * e; A.a += A.v * e; } if (A.a < -.08) { A.a = -.08; A.v = max(0, A.v); } if (A.a > 3.7) { A.a = 3.7; A.v *= -.3; } p[u.ad].quaternion.setFromAxisAngle(u.ek, T0 - A.a); if (u.on) p[u.ad].scale.setScalar(1 - .24 * yum(1.4, 3, A.a)); }
    },
    el: function (d, k, s) { // eli yana açık sallar: yüksek kameradan gülen yüzünü kapatmaz
      var a = d.kk.p.kolR, b = d.kk.p.kolL; a.rotation.z = a.rotation.z * (1 - k) - (.85 + .45 * s) * k; a.rotation.y = -.45 * k; a.scale.setScalar(1 + 1.1 * k); b.rotation.z = b.rotation.z * (1 - k) + .35 * k; d.grup.rotation.z = -.1 * s * k;
    },
    saldirilar: [{
      ad: 'yuvarlan', menzil: [0, 5.8], uyari: .9, sure: .8, acik: 1.5, bekle: 1.9, don: 5, isaret: { tur: 'cizgi', boy: 6.3, en: 1.1 }, ses: 'y_kozalak',
      basla: function (d) { d.vurdu = d.carpti = false; d.tak = 0; },
      uyar: function (d, q) { var n = q > .5 ? 4 : q > .38 ? 3 : q > .24 ? 2 : q > .10 ? 1 : 0; if (n > d.tak) { d.tak = n; SAVAS.ses('vurAhsap', { guc: .22 + .06 * n, hiz: 1.5 + .15 * n, ara: .03 }); } },
      yap: function (d, q, dt) { // 6 u yuvarlanır; engele çarparsa seker ve açılır; önüne çıkan arkadaşını da şaşırtır
        if (window.SES && SES.surekli) SES.surekli('yuvarlan', { guc: .45 }); var x0 = d.x, z0 = d.z; d.ileri(6 / .8 * (1.35 - .7 * q), dt); P.x = d.x; P.y = d.y || 0; P.z = d.z;
        if (window.EFEKT && d.rnd() < dt * 22) { EO.boy = .32; EO.n = 2; EO.yon = undefined; EO.renk = undefined; EFEKT.toz(P, EO); }
        if (!d.vurdu) d.vurdu = d.vurKutu({ bicim: { tur: 'daire', x: d.x, z: d.z, r: .5 }, guc: 1, itme: 1.1 }) > 0;
        var L = DUSMAN.canli, i, e; for (i = 0; i < L.length; i++) { e = L[i]; if (e !== d && e.durum === 'gez' && !e.seckin && e.tanim && e.tanim.sinif !== 'ucan' && Math.hypot(e.x - d.x, e.z - d.z) < d.r + e.r + .05) { e.sersemlet(.7); e.ezik = .7; e.zip = .3; } }
        if (q > .08 && SAVAS.it(d, d.r) && Math.hypot(d.x - x0, d.z - z0) < 6 * dt * .55) { d.carpti = true; d.erken = true; d.ix = -sin(d.yon) * 5; d.iz = -cos(d.yon) * 5; d.ezik = .9; d.ezikYon = d.yon + PI; }
      },
      acikta: function (d) { if (d.tak === 9) return; d.tak = 9; P.x = d.x; P.y = (d.y || 0) + .5; P.z = d.z; SAVAS.ses(d.carpti ? 'carp' : 'zipla', { guc: .6, hiz: 1.2 }); if (window.EFEKT) { EO.boy = .7; EO.n = 6; EO.renk = undefined; EO.yon = undefined; EFEKT.yaprak(P, EO); EO.boy = .4; EFEKT.toz(P, EO); } },
      bitir: function (d) { d.carpti = false; }
    }]
  });
})();
