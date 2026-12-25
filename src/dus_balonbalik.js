/* BALONBALIK (koy, yakın, küçük). Kovasında oturan tombul balık: şişer, patlar. ŞİŞKİNKEN vurulursa top gibi uçar, çarptıklarını devirir. Sahibi: dusman1. Düzen: dus_mantik.js */
(function () {
  'use strict';
  var S = window.SEKIL, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, max = Math.max, min = Math.min, kis = MV.kis, yum = MV.yum, yak = MV.yak;
  var BUYU = 'float bs=smoothstep(.62,.02,p.y+gr(vec2(p.x*3.+p.z*2.,p.y*2.-uBt))*.34); c=mix(c,c*vec3(.60,.46,.92)+vec3(.06,.01,.12),uBuyu*bs*.62);';
  function buyu() { return { uBuyu: { value: 1 }, uBt: { value: 0 } }; }
  function sis(d, dt) { var u = d.kk.u; u.uBt.value = (u.uBt.value + dt * .5) % 50; u.uBuyu.value = yak(u.uBuyu.value, d.durum === 'yenildi' ? 0 : 1, 7, dt); }
  function dikenler() { // şişince ortaya çıkan minik dikenler (ayrı kemik: 'diken')
    var L = [], V = THREE.Vector3, g = S.koni(.05, .15, { kes: 5, seg: 2, uc: .3 }); [[0, 1, 0], [.6, .8, .1], [-.6, .8, .1], [.95, .35, -.1], [-.95, .35, -.1], [0, .75, -.7], [.6, .4, -.75], [-.6, .4, -.75], [.7, -.35, .55], [-.7, -.35, .55], [0, -.7, .7], [.35, .95, -.4], [-.35, .95, -.4]].forEach(function (a) { var e = new V(a[0], a[1], a[2]).normalize(); L.push({ g: g, M: new THREE.Matrix4().compose(new V(0, .80, 0).add(e.clone().multiply(new V(.42, .37, .40))), new THREE.Quaternion().setFromUnitVectors(new V(0, 1, 0), e), new V(1, 1, 1)), renk: ['#ff9a3c', '#fff3c4'], cizgi: .5 }); }); return L;
  }
  var DAMLA = 'if(id>.5&&id<1.5&&c.r>.55&&c.b<.45&&p.z<.30&&p.y>.6){ vec3 bn=normalize(p-vec3(0.,.80,0.)); vec2 bq=vec2(atan(bn.x,-bn.z)*2.4,bn.y*3.4); bq.x+=.5*mod(floor(bq.y),2.); vec2 bh=floor(bq); float bd=length(fract(bq)-.5-(hs(bh)-.5)*.25); c=mix(c,R(240,128,40),(1.-ks(.20+.10*hs(bh+3.),bd))*step(-.2,bn.y)); }';
  function parcalar() {
    return [
      { ad: 'kok', mil: [0, .02, 0] },
      { ad: 'kova', ust: 'kok', mil: [0, .02, 0], g: [
        { g: S.tombul([[0, .02], [.30, .02], [.33, .05], [.44, .46], [.46, .54], [.40, .55], [.36, .50], [0, .48]], 12, { keskin: true }), renk: function (x, y, z, nx, ny, nz, c) { var a = Math.atan2(x, z); y > .47 && ny > .3 && Math.hypot(x, z) < .37 ? c.set('#5fd6f0') : c.set(Math.floor((a + PI) / (2 * PI) * 12) % 2 ? '#b06a3e' : '#c98350'); }, tur: 'tahta' },
        { g: S.halka(.375, .030, { kes: 5, seg: 14 }), konum: [0, .20, 0], donme: [PI / 2, 0, 0], renk: '#5b7fd0', tur: 'metal', cizgi: .6 }, { g: S.halka(.435, .034, { kes: 5, seg: 14 }), konum: [0, .44, 0], donme: [PI / 2, 0, 0], renk: '#5b7fd0', tur: 'metal', cizgi: .6 },
        { g: S.halka(.40, .026, { kes: 5, seg: 8, yay: PI }), konum: [0, .48, -.02], donme: [-1.9, 0, 0], renk: '#e8eefc', tur: 'metal', cizgi: .7 }] },
      { ad: 'balik', ust: 'kok', mil: [0, .52, 0], g: [{ tur: 'parlak', g: S.hamur([{ top: [0, .80, 0], r: [.42, .37, .40], renk: '#ffd23c' }, { boya: [0, .62, .22], r: [.38, .24, .34], renk: '#fff8e0', sert: .4 }, { top: [0, .72, .40], r: [.115, .065, .06], renk: '#ff8f7a', k: .05 }], { k: .10, n: 13, gecis: .3 }) },
        { g: S.yaprak(.34, .34, .7, { seg: 4, kes: 5, kalin: .16, uc: 1 }), konum: [0, 1.10, -.08], donme: [-.7, 0, 0], renk: ['#ff8a3c', '#ffc04a'], tur: 'yaprak', cizgi: .8 }] },
      { ad: 'diken', ust: 'balik', mil: [0, .80, 0], g: dikenler() },
      { ad: 'yuzgec', cift: true, ust: 'balik', mil: [.38, .74, .06], yay: { uc: [.3, .1, 0], sert: 90, guc: 1.2 }, g: { g: S.yaprak(.34, .40, .5, { seg: 4, kes: 5, kalin: .14, uc: 1 }), konum: [.36, .72, .06], donme: [.35, 0, -1.25], renk: ['#ff8a3c', '#ffd060'], tur: 'yaprak', cizgi: .8 } },
      { ad: 'kuyruk', ust: 'balik', mil: [0, .78, -.36], yay: { uc: [0, .2, -.35], sert: 60, guc: 1.3 }, g: [{ g: S.yaprak(.30, .44, .5, { seg: 4, kes: 5, kalin: .14, uc: 1 }), konum: [0, .76, -.34], donme: [-1.0, 0, .5], renk: ['#ff8a3c', '#ffd060'], tur: 'yaprak', cizgi: .8 }, { g: S.yaprak(.30, .44, .5, { seg: 4, kes: 5, kalin: .14, uc: 1 }), konum: [0, .76, -.34], donme: [-1.0, 0, -.5], renk: ['#ff8a3c', '#ffd060'], tur: 'yaprak', cizgi: .8 }] }
    ];
  }
  function sisik(d) { return d.durum === 'uyari' && d.p > .22; }
  DUSMAN.tanim('balonbalik', {
    can: 40, hiz: 2.3, r: .52, boy: 1.2, agir: .1, sinif: 'yakin', mesafe: 1.6, puan: 1, renkVur: '#ffe07a',
    kur: function (d) {
      d.kk = KUKLA.kur({ ad: 'dus_balonbalik', kontur: 3, u: buyu(), desen: DAMLA + BUYU, parcalar: parcalar, yuz: { ust: 'balik', goz: [[.185, .915, .295], .155], egim: .45, acik: .36, tur: 'huysuz', iris: '#2a7fd8', irisBoy: .68, ten: '#ffd23c', kasRenk: '#b0561c', yanak: [[.31, .74, .28], .11], gulus: 0 } });
      d.grup.add(d.kk.grup);
    },
    basla: function (d) { d.kk.sifirla(); d.M = { f: d.rnd() * 6, h: 0, s: 1, sy: 1, y: 0, ax: 0, rz: 0, by: 0, bx: 0, dk: 0 }; d.firla = null; },
    vuruldu: function (d, o) { // şişkin balona vuruş: PAT, top gibi uçar
      if (!sisik(d) || o.yoldas) return; o.zayif = true; o.itme = 0; d.firla = { t: 0, yon: o.yon, bir: new Set() }; d.sersemlet(2.0); SAVAS.ses('zipla', { guc: 1, hiz: .8 }); if (window.EFEKT) EFEKT.halka({ x: d.x, y: (d.y || 0) + .7, z: d.z }, { boy: 1.3, renk: '#ffe27a' });
    },
    yenildi: function (d) { if (d.firla) d.firla = null; },
    canlan: function (d, dt) {
      var M = d.M, p = d.kk.p, y = d.kk.yuz, q = d.p || 0, t = d.t || 0, h = d.durum, s = 1, sy = 1, yy = 0, ax = 0, rz = 0, by = 0, bx = 0, dk = 0, hl = 12, sis_ = sis(d, dt), hz = kis(d.hizO || 0, 0, 1.3), u = d.firla;
      M.h = yak(M.h, hz, 9, dt); M.f += dt * (2.2 + 8 * M.h); var sn = sin(M.f); y.bak(0, .05);
      if (u) { // uçuş: çarptığını devirir, kenardan seker
        u.t += dt; var v = 12.5 * max(0, 1 - u.t / .75); d.x += sin(u.yon) * v * dt; d.z += cos(u.yon) * v * dt; if (SAVAS.it(d, d.r) && u.t > .05 && !u.sek) { u.sek = 1; u.yon += PI * .8; SAVAS.ses('vurAhsap', { guc: .7 }); }
        SAVAS.vur({ kaynak: d, takim: 'dost', bicim: { tur: 'daire', x: d.x, z: d.z, r: .95 }, guc: 16, itme: 1.8, sersem: 1.5, agir: true, bir: u.bir }); s = 1.7 - u.t * .5; yy = .25 + abs(sin(u.t * 8.4)) * .8 * (1 - u.t / .8); ax = u.t * 16; dk = 1; hl = 40; y.hal('saskin'); if (window.EFEKT && d.rnd() < dt * 30) EFEKT.toz(d, { boy: .35, n: 1 }); if (u.t > .75) { d.firla = null; M.ax = 0; }
      } else if (h === 'uyari') { var g = yum(0, .30, q); s = 1 + (.55 * g + .35 * q) + (.03 + .05 * q) * sin(t * (14 + 26 * q)); by = .10 * g; dk = g; yy = .03 * abs(sin(t * 30)) * q; rz = sin(t * 30) * .03 * q; y.hal('kizgin'); y.kapak(-.1).bak(0, .3); if (q > .7) y.saskin(.8).kas(1); }        // üfff… şişer, titrer
      else if (h === 'saldiri') { s = q < .3 ? 2.15 : .8; sy = q < .3 ? 1 : .7; dk = q < .3 ? 1 : 0; by = .1; hl = 50; y.hal('saskin'); }
      else if (h === 'acik') { var c = yum(.75, 1, q); s = 1.02; sy = .46 + .54 * c + .05 * sin(t * 7) * (1 - c); by = -.10 * (1 - c); bx = -.12 * (1 - c); ax = 0; rz = sin(t * 3.5) * .10 * (1 - c); y.hal('yorgun'); }   // havası kaçtı: pörsümüş, kovanın kenarına yığılır
      else if (h === 'sersem') { rz = sin(t * 6) * .22; ax = cos(t * 6) * .14; y.hal('sersem'); }
      else if (h === 'yenildi') { sy = .94 + .14 * abs(sin(t * 10)); by = .1 * abs(sin(t * 10)); y.hal(d.puf === false ? 'saskin' : 'sevinc').kas(1.3); }
      else { yy = abs(sn) * .20 * M.h; ax = cos(M.f * 2) * .10 * M.h; rz = sn * .13 * M.h; by = .03 * sin(M.f * 1.4) + .05 * M.h * abs(cos(M.f)); sy = 1 + .05 * sin(M.f * 1.4); s = 1 + .03 * sin(M.f * .9); y.hal('dur'); y.bak(sin(M.f * .4) * .4 * (1 - M.h), 0); }
      M.s = yak(M.s, s, hl, dt); M.sy = yak(M.sy, sy, max(hl, 16), dt); M.y = yak(M.y, yy, 26, dt); M.ax = u ? ax : yak(M.ax, ax, 16, dt); M.rz = yak(M.rz, rz, 18, dt); M.by = yak(M.by, by, 18, dt); M.bx = yak(M.bx, bx, 14, dt); M.dk = yak(M.dk, dk, 20, dt);
      p.kok.position.y = .02 + M.y + (u ? .55 * (1 - cos(M.ax)) : 0); p.kok.rotation.set(M.ax, 0, M.rz); var w = M.s / Math.sqrt(max(.35, M.sy)); p.balik.scale.set(w, M.s * M.sy, w); p.balik.position.y = .50 + M.by; p.balik.rotation.x = M.bx; p.diken.scale.setScalar(max(.02, .55 + .45 * M.dk)); p.diken.visible = true;
      var k2 = h === 'uyari' ? .5 + .5 * sin(t * 26) : h === 'acik' ? -.7 : h === 'yenildi' ? .5 + .6 * sin(t * 18) : .15 * sin(M.f * 1.8); p.yuzgecL.rotation.z = k2; p.yuzgecR.rotation.z = -k2; p.kuyruk.rotation.y = sin(M.f * 1.6) * .35;
    },
    saldirilar: [{
      ad: 'patla', menzil: [0, 2.0], uyari: 1.1, sure: .30, acik: 1.6, bekle: 2.2, isaret: { tur: 'daire', r: 2.2 }, don: 3,
      basla: function (d) { d.pat = false; },
      uyar: function (d, p) { if (p > .5 && !d.fis) { d.fis = true; SAVAS.ses('zipla', { guc: .4, hiz: 1.5 }); } },
      yap: function (d) { if (d.pat) return; d.pat = true; d.fis = false; SAVAS.vur({ kaynak: d, takim: 'dusman', bicim: { tur: 'daire', x: d.x, z: d.z, r: 2.2 }, guc: 1, itme: 1.6 }); SAVAS.ses('puf', { guc: 1, hiz: .8 }); if (window.EFEKT) { var P = { x: d.x, y: (d.y || 0) + .5, z: d.z }; EFEKT.halka(P, { boy: 2.2, renk: '#dff7ff', yatik: true }); EFEKT.patla(P, { tur: 'su', boy: 1.3 }); } if (KAMERA.it) KAMERA.it(3, .12); }
    }],
    dost: { hal: 'ziplar' }
  });
})();
