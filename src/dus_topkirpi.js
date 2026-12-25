/* TOPKIRPI (orman, yakın, orta). Top olup yuvarlanır; yuvarlanırken vuruş seker; bir yere çarpınca başı döner. Sahibi: dusman1. Düzen: dus_mantik.js */
(function () {
  'use strict';
  var S = window.SEKIL, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, max = Math.max, min = Math.min, kis = MV.kis, yum = MV.yum, yak = MV.yak;
  var BUYU = 'float bs=smoothstep(.62,.02,p.y+gr(vec2(p.x*3.+p.z*2.,p.y*2.-uBt))*.34); c=mix(c,c*vec3(.60,.46,.92)+vec3(.06,.01,.12),uBuyu*bs*.62);';
  function buyu() { return { uBuyu: { value: 1 }, uBt: { value: 0 } }; }
  function sis(d, dt) { var u = d.kk.u; u.uBt.value = (u.uBt.value + dt * .5) % 50; u.uBuyu.value = yak(u.uBuyu.value, d.durum === 'yenildi' ? 0 : 1, 7, dt); }
  var RENK = [['#c93a2c', '#ff9a3c'], ['#e0632a', '#ffc94a'], ['#b8323c', '#ff7f4a']];
  function yapraklar(mer, r, sira, geri, ilk) { // mer çevresinde r yarıçaplı yüzeye dikilen iri güz yaprakları
    var L = [], y = S.yaprak(.36, .50, .6, { seg: 4, kes: 5, kalin: .22, uc: .62 }), V = THREE.Vector3, n0 = 0;
    sira.forEach(function (n, s) { var a = ilk + s * (geri ? .56 : .70); for (var i = 0; i < n; i++) {
      var b = geri ? (i - (n - 1) / 2) * .52 + (s % 2) * .10 : i / n * 2 * PI + s * .4, e = geri ? new V(sin(b) * cos(a * .8 - .2), cos(b) * .95, -sin(a) * cos(b * .6)).normalize() : new V(cos(a), sin(a) * cos(b), sin(a) * sin(b));
      var q = new THREE.Quaternion().setFromUnitVectors(new V(0, 1, 0), e.clone().add(geri ? new V(0, .1, -.75) : new V(0, -e.z * .9, e.y * .9)).normalize());
      L.push({ g: y, M: new THREE.Matrix4().compose(new V(mer[0], mer[1], mer[2]).add(e.multiply(new V(r[0], r[1], r[2]))), q, new V(1, 1, 1)), tur: 'yaprak', renk: RENK[n0++ % 3], cizgi: .8 }); } }); return L;
  }
  function parcalar() {
    return [
      { ad: 'kok', mil: [0, .55, 0] },
      { ad: 'govde', ust: 'kok', mil: [0, .12, 0], g: [{ tur: 'boya', g: S.hamur([
        { top: [0, .60, -.08], r: [.54, .50, .52], renk: '#8a4a34' }, { top: [0, .60, .24], r: [.42, .40, .34], renk: '#ffe2b4' }, { kap: [[0, .58, .50], [0, .64, .80]], r0: .17, r1: .09, renk: '#ffe2b4', k: .14 },
        { top: [.36, .46, .36], r: [.25, .22, .22], cift: true, renk: '#ffd09a', k: .10 }, { top: [.34, 1.02, .12], r: [.15, .16, .08], cift: true, renk: '#a35a3c', k: .08 }, { boya: [.34, 1.04, .20], r: [.09, .10, .07], cift: true, renk: '#ff9d93' }], { k: .16, n: 16, gecis: .3 }) },
        { g: S.top(.105, { y: .85, seg: 8 }), konum: [0, .685, .87], renk: ['#3a1c30', '#7a3a4c'], tur: 'parlak' }].concat(yapraklar([0, .62, -.08], [.48, .46, .48], [3, 5, 5, 4], true, -.1)) },
      { ad: 'top', ust: 'kok', mil: [0, .55, 0], g: [{ g: S.top(.50, { seg: 10 }), konum: [0, .55, 0], renk: ['#a03a30', '#d9562e'], cizgi: 1 }].concat(yapraklar([0, .55, 0], [.44, .44, .44], [3, 6, 6, 3], false, .52)) },
      { ad: 'ayak', cift: true, ust: 'kok', mil: [.24, .16, .10], g: { g: S.hamur([{ top: [.24, .085, .18], r: [.14, .09, .20], renk: '#7a4032' }], { n: 7 }) } },
      { ad: 'kol', cift: true, ust: 'govde', mil: [.40, .44, .34], yay: { uc: [.1, -.2, .05], guc: 1.3 }, g: { g: S.boru([[.40, .44, .34], [.50, .34, .44], [.44, .27, .54]], .08, .09, { kes: 6, seg: 4 }), renk: ['#6a342a', '#a35a3c'] } }
    ];
  }
  DUSMAN.tanim('topkirpi', {
    can: 55, hiz: 2.0, r: .62, boy: 1.35, agir: .35, sinif: 'yakin', mesafe: 3.2, puan: 2, renkVur: '#ffb84a', parca: 'yaprak', parcaRenk: '#ff9a3c',
    kur: function (d) {
      d.kk = KUKLA.kur({ ad: 'dus_topkirpi', kontur: 3, u: buyu(), desen: BUYU, parcalar: parcalar, yuz: { ust: 'govde', goz: [[.205, .80, .455], .172], egim: .42, acik: .28, ag: [0, .485, .64], agEn: .13, tur: 'huysuz', iris: '#3f8f3a', ten: '#ffe2b4', kasRenk: '#6a2c22', yanak: [[.37, .50, .50], .13], gulus: -.1 } });
      d.grup.add(d.kk.grup);
    },
    basla: function (d) { d.kk.sifirla(); d.M = { f: d.rnd() * 6, h: 0, ax: 0, y: 0, ez: 1, rz: 0, top: 0, don: 0, hizD: 0 }; d.carpti = false; },
    kapali: function (d) { return !!d.s && d.s.ad === 'yuvarlan' && (d.durum === 'saldiri' || d.durum === 'uyari' && d.p > .4); },                                        // top hâli: tınk
    canlan: function (d, dt) {
      var M = d.M, p = d.kk.p, y = d.kk.yuz, q = d.p || 0, t = d.t || 0, h = d.durum, ax = 0, yy = 0, ez = 1, rz = 0, top = 0, hd = 0, ay = 0, sis_ = sis(d, dt), hz = kis(d.hizO || 0, 0, 1.3);
      M.h = yak(M.h, hz, 9, dt); M.f += dt * (2 + 9 * M.h); var s = sin(M.f); y.bak(0, .05);
      if ((h === 'uyari' || h === 'saldiri' || h === 'acik') && d.s && d.s.ad === 'silkin') { // yakındakine: kabarır, silkinir, sonra kendi dikeni batmış gibi zıplar
        if (h === 'uyari') { ez = .84; ax = -.18; M.kab = yak(M.kab || 1, 1.22, 8, dt); rz = sin(t * 30) * .03 * q; y.hal('kizgin'); } else if (h === 'saldiri') { M.kab = 1.35; rz = sin(t * 60) * .22; ez = 1.12; y.hal('bagir'); } else { ez = 1 + .06 * sin(t * 14); yy = abs(sin(t * 7)) * .16; ay = sin(t * 14) * .8; y.hal('yorgun'); }
      } else if (h === 'uyari') { if (q < .4) { var g = yum(0, .4, q); yy = .30 * sin(PI * g); ax = .9 * g; ez = 1 + .1 * g; y.hal('kizgin'); } else { top = 1; hd = 10 + 26 * q; yy = .03 * sin(t * 60); ez = .92; } } // sıçrar, top olur, yerinde patinaj
      else if (h === 'saldiri') { top = 1; hd = 17; yy = abs(sin(t * 13)) * .10; ez = 1.02; }
      else if (h === 'acik' || h === 'sersem') { var a = kis(1.15 - q * .4, .5, 1); rz = sin(t * 6) * .26 * a; ax = -.30 + cos(t * 6) * .16 * a; yy = -.05; ez = .93; ay = sin(t * 9) * .3; y.hal('sersem'); }
      else if (h === 'yenildi') { ez = .94 + .12 * abs(sin(t * 10)); rz = sin(t * 10) * .12; y.hal(d.puf === false ? 'saskin' : 'sevinc').kas(1.3); }
      else { yy = abs(s) * .11 * M.h; rz = s * (.12 * M.h + .03); ez = 1 + (abs(s) - .5) * .12 * M.h; ay = cos(M.f) * .8 * M.h; y.hal('dur'); y.bak(sin(M.f * .35) * .35 * (1 - M.h), 0); }
      if (top && !M.top || !top && M.top) { M.ez = top ? .7 : 1.25; if (window.EFEKT) EFEKT.toz(d, { boy: .5 }); } M.top = top;
      if (top && window.EFEKT && d.rnd() < dt * 14) EFEKT.toz(d, { boy: .45, n: 2 });
      M.hizD = yak(M.hizD, hd, 12, dt); M.don = top ? (M.don + M.hizD * dt) % (2 * PI) : 0; M.ax = yak(M.ax, ax, 16, dt); M.y = yak(M.y, yy, 24, dt); M.ez = yak(M.ez, ez, 16, dt); M.rz = yak(M.rz, rz, 16, dt);
      var w = 1 / Math.sqrt(max(.4, M.ez)), v = top ? 1e-3 : 1; p.kok.position.y = .55 + M.y; p.kok.rotation.set(top ? 0 : M.ax, 0, top ? 0 : M.rz); p.kok.scale.set(w, M.ez, w);
      M.kab = h === 'uyari' || h === 'saldiri' ? M.kab || 1 : yak(M.kab || 1, 1, 9, dt); p.govde.scale.setScalar(v * M.kab); p.ayakL.scale.setScalar(v); p.ayakR.scale.setScalar(v); p.top.scale.setScalar(top ? 1.12 : 1e-3); p.top.rotation.x = M.don;
      p.ayakL.rotation.x = ay; p.ayakR.rotation.x = -ay; var kk = h === 'yenildi' ? 1.6 : h === 'acik' || h === 'sersem' ? .7 : .1 + .1 * s; p.kolL.rotation.z = kk; p.kolR.rotation.z = -kk;
    },
    saldirilar: [{
      ad: 'yuvarlan', menzil: [1.9, 6.8], uyari: 1.0, sure: 1.0, acik: 2.0, bekle: 2.6, isaret: { tur: 'cizgi', boy: 7, en: 1.3 }, kilit: .62,
      basla: function (d) { d.carpti = false; d.vurdu = false; },
      yap: function (d, p, dt) {
        var h = 7.6 * (p > .8 ? 1 - (p - .8) * 3 : 1) * dt; d.x += sin(d.yon) * h; d.z += cos(d.yon) * h;
        if (!d.vurdu && SAVAS.vur({ kaynak: d, takim: 'dusman', bicim: { tur: 'daire', x: d.x, z: d.z, r: d.r + .05 }, guc: 1, itme: 1.3 }) > 0) d.vurdu = true;
        if (SAVAS.it(d, d.r)) { d.carpti = true; d.erken = true; d.ix = -sin(d.yon) * 5; d.iz = -cos(d.yon) * 5; if (window.EFEKT) EFEKT.toz(d, { boy: .9 }); SAVAS.ses('vurAgir', { guc: .7 }); if (KAMERA.it) KAMERA.it(2, .1); }
      },
      acikta: function (d) { if (!d.carpti) d.acikSn = min(d.acikSn, 1.35); }
    }, {
      ad: 'silkin', menzil: [0, 1.9], uyari: .85, sure: .34, acik: 1.25, bekle: 2.4, isaret: { tur: 'daire', r: 1.75 }, don: 2,
      yap: function (d) { if (!d.ilk && d.ilk !== undefined) return; SAVAS.vur({ kaynak: d, takim: 'dusman', bicim: { tur: 'daire', x: d.x, z: d.z, r: 1.75 }, guc: 1, itme: 1.2 }); if (window.EFEKT) EFEKT.yaprak({ x: d.x, y: (d.y || 0) + .7, z: d.z }, { renk: '#ff9a3c', n: 9 }); }
    }],
    dost: { hal: 'ziplar' }
  });
})();
