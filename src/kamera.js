/* Kamera: sabit açılı eğik üst görünüş; yönü HİÇ dönmez. Sahibi: akis. Birim u; px = ekran (css) pikseli.
   KAMERA.kur({boy:9.2, hedef:{x,z}, sinir:[x0,z0,x1,z1]}) hemen oraya geçer · izle(nesne|null,{ileri:1.2}) · cerceve({x,z,y,boy,sure}|null) sahne çerçevesi (null: izlemeye döner) · dev(d|null)
   genis(boy|null, sn=1) koruyucu ve anlatım için geçici görünen boy (≤18; izleme sürer) · serbest(f|null) f(dt, kam) YALNIZ durum 'sahne' iken kamerayı her karede kendisi sürer (konum, dönüş, fov); null: 1 sn'de yumuşakça oyuna döner
   it(px≤6, sn≤.18) · yaklas(kat≤1.12, sn) · yer(px,py)→{x,z} · ekran(x,y,z)→{x,y,ic} (ikisi de paylaşılan nesne) · gorunur(x,z,pay) · KAMERA.merkez {x,z} · KAMERA.boy (şu anki görünen boy, u) · KAMERA.px (1 u kaç piksel) */
(function () {
  'use strict';
  var K = SAHNE.kamera, FOV = 30, EGIM = 55 * Math.PI / 180, TA = Math.tan(FOV * Math.PI / 360), SI = Math.sin(EGIM), CO = Math.cos(EGIM), kis = MV.kis;
  var m = { x: 0, z: 0 }, hv = { x: 0, z: 0 }, od = { x: 0, z: 0 }, yk = 0, boy = 9.2, boyH = 9.2, boyV = 0, taban = 9.2, sinir = null, nesne = null, ileri = 1.2, ix = 0, iz = 0, cer = null, dv = null, sars = 0, sarsT = 0, sarsS = .18, yak = 0, yakT = 0, yakS = 1, ts = 0, gen = null, serb = null, don = null, qa = new THREE.Quaternion();
  var e = { x: 0, y: 0, ic: false }, y = { x: 0, z: 0 }, v = new THREE.Vector3(), ray = new THREE.Vector3();
  function enAz(b) { var a = MV.en / MV.boy; return Math.max(b, 7.2 / a); }                               // dik ekranda en az 7,2 u genişlik görünür
  function zemin(x, z) { if (!window.DUNYA || !DUNYA.y) return 0; var t = DUNYA.y(x, z); return isFinite(t) ? t : 0; }
  function yerles() {
    var u = boy / (2 * TA) / (1 + yak), px = boy / MV.boy, dx = 0, dy = 0; if (sarsT > 0) { var g = sars * (sarsT / sarsS); dx = Math.sin(ts * 71) * g * px; dy = Math.cos(ts * 93) * g * px * .8; }
    K.position.set(m.x + dx, yk + .55 + u * SI + dy * CO, m.z + u * CO - dy * SI); K.rotation.set(-EGIM, 0, 0); K.updateMatrixWorld(); KM.boy = boy; KM.px = MV.boy / boy;
  }
  /* 2.2 Hz kritik sönümlü yay */
  function yay(o, h, a, dt, w) { var x = o[a] - h, b = hv[a] + w * x, q = Math.exp(-w * dt); o[a] = h + (x + b * dt) * q; hv[a] = (b - w * (x + b * dt)) * q; }
  function sinirla(o, b) { if (!sinir) return; var gx = b * MV.en / MV.boy * .5 * .72, gz = b / SI * .5 * .72, cx = (sinir[0] + sinir[2]) / 2, cz = (sinir[1] + sinir[3]) / 2; o.x = sinir[2] - sinir[0] > gx * 2 ? kis(o.x, sinir[0] + gx, sinir[2] - gx) : cx; o.z = sinir[3] - sinir[1] > gz * 2 ? kis(o.z, sinir[1] + gz, sinir[3] - gz) : cz; }
  var hed = { x: 0, z: 0 }, genY = 0;
  function adim(dt) {
    var w = 2 * Math.PI * 2.2, b = taban; ts += dt;
    if (cer) { hed.x = cer.x; hed.z = cer.z; b = cer.boy; w = 4.7 / Math.max(.15, cer.sure); }
    else if (nesne) {
      var dx = nesne.x - od.x, dz = nesne.z - od.z, u = Math.hypot(dx, dz); if (u > .5) { od.x += dx * (1 - .5 / u); od.z += dz * (1 - .5 / u); }   // ölü bölge .5 u
      var Y = window.GIRDI && GIRDI.yurume, k = 1 - Math.exp(-2.2 * dt), g = Y ? Y.guc : 0; ix += ((g ? Y.x * ileri : 0) - ix) * k; iz += ((g ? Y.z * ileri : 0) - iz) * k; hed.x = od.x + ix; hed.z = od.z + iz;
      if (dv) { hed.x = nesne.x * .6 + dv.x * .4; hed.z = nesne.z * .6 + dv.z * .4; b = Math.max(12.2, Math.min(14.2, Math.max(Math.abs(nesne.z - dv.z) * SI + 5.2, (Math.abs(nesne.x - dv.x) + 4.5) * MV.boy / MV.en))); w *= .7; }
      if (gen) { b = dv ? Math.max(b, gen.boy) : gen.boy; genY = 4.7 / gen.sn; }
    }
    b = enAz(b); if (!cer) sinirla(hed, b);
    if (!cer && nesne && dv && dv.boy) {                                                             // devin başı üstteki can çubuğunun, Feza alttaki düğmelerin arkasında kalmasın
      var ust = b * (.5 - (MV.boy < 500 ? 56 : MV.en < MV.boy ? 184 : 108) / MV.boy), altS = b * (.5 - 64 / MV.boy), D = b / (2 * TA), dr = dv.boy * 1.05;
      var cik = (dr - .55) * CO + (hed.z - dv.z) * SI, f = D / Math.max(4, D - dr * SI - (dv.z - hed.z) * CO), fazla = cik * f - ust; if (fazla > 0) hed.z -= fazla / f / SI;
      var in_ = (nesne.z - hed.z) * SI + .55 * CO - altS; if (in_ > 0) { hed.z += in_ / SI * .5; b = Math.min(Math.max(15, gen ? gen.boy : 0), b + in_ * 1.1); }
    } boyH = b; yay(m, hed.x, 'x', dt, w); yay(m, hed.z, 'z', dt, w);
    var wb = cer ? w : genY || 5, x = boy - boyH, q = boyV + wb * x, ex = Math.exp(-wb * dt); boy = boyH + (x + q * dt) * ex; boyV = (q - wb * (x + q * dt)) * ex; yk += ((cer && cer.y != null ? cer.y : zemin(hed.x, hed.z) * (nesne ? .4 : 1) + (nesne ? zemin(nesne.x, nesne.z) * .6 : 0)) - yk) * (1 - Math.exp(-4 * dt));
  }
  var KM = window.KAMERA = {
    kamera: K, merkez: m, boy: 9.2, px: 100, egim: EGIM,
    kur: function (o) { o = o || {}; taban = o.boy || 9.2; if (o.sinir !== undefined) sinir = o.sinir; cer = dv = gen = serb = don = null; genY = 0; sarsT = yakT = yak = ix = iz = hv.x = hv.z = boyV = 0; var h = o.hedef || nesne; if (h) { od.x = hed.x = h.x; od.z = hed.z = h.z; } K.fov = FOV; K.near = 1; K.far = 120; K.updateProjectionMatrix(); boy = boyH = enAz(taban); sinirla(hed, boy); m.x = hed.x; m.z = hed.z; yk = zemin(m.x, m.z); yerles(); },
    izle: function (n, o) { nesne = n; cer = null; if (o && o.ileri != null) ileri = o.ileri; if (n) { od.x = n.x; od.z = n.z; } },
    cerceve: function (o) { cer = o ? { x: o.x == null ? m.x : o.x, z: o.z == null ? m.z : o.z, y: o.y, boy: o.boy || 7, sure: o.sure || .8 } : null; },
    dev: function (d) { dv = d || null; if (!dv) KM.genis(null); },
    genis: function (b, sn) { if (b) { gen = { boy: Math.min(18, b), sn: Math.max(.2, sn || 1) }; genY = 0; } else if (gen) { gen = null; genY = 3; } },
    serbest: function (f) { if (f) { serb = f; don = null; } else if (serb) { serb = null; don = { t: 0, p: K.position.clone(), q: K.quaternion.clone(), f: K.fov }; } },
    it: function (px, sn) { px = Math.min(6, px || 3) * .5; if (px < sars * sarsT / sarsS) return; sars = px; sarsS = sarsT = Math.min(.18, sn || .12); },
    yaklas: function (kat, sn) { yakS = yakT = sn || .3; KM._yk = (Math.min(1.12, kat || 1.06) - 1) * .5; },
    yer: function (px, py) { ray.set(px / MV.en * 2 - 1, 1 - py / MV.boy * 2, .5).unproject(K).sub(K.position); var h = yk, t = 0; for (var i = 0; i < 3; i++) { t = (h - K.position.y) / Math.min(-1e-4, ray.y); y.x = K.position.x + ray.x * t; y.z = K.position.z + ray.z * t; h = zemin(y.x, y.z); } return y; },
    ekran: function (x, yy, z) { v.set(x, yy, z).project(K); e.x = (v.x + 1) / 2 * MV.en; e.y = (1 - v.y) / 2 * MV.boy; e.ic = v.z < 1 && Math.abs(v.x) <= 1 && Math.abs(v.y) <= 1; return e; },
    gorunur: function (x, z, pay) { pay = pay || 0; var dz = m.z - z, gy = boy * .5 / SI; return Math.abs(x - m.x) < boy * .5 * MV.en / MV.boy * (1 + Math.max(0, dz) * .03) + pay && dz < gy * 1.35 + pay && -dz < gy * .85 + pay; }
  };
  KAYIP.sistem('kamera', { sira: 60, guncelle: adim,
    herKare: function (dt) { if (sarsT > 0) sarsT -= dt; if (yakT > 0) { yakT -= dt; yak = KM._yk * Math.sin(Math.PI * kis(1 - yakT / yakS, 0, 1)); } else yak = 0; ts += dt * .3;
      if (serb && KAYIP.durumu === 'sahne') { try { serb(dt, K); } catch (h) { KAYIP.hata('KAMERA.serbest', h); serb = null; } if (serb) { K.updateProjectionMatrix(); K.updateMatrixWorld(); return; } }
      yerles(); if (don) { var k = MV.yum(0, 1, don.t += dt); qa.copy(K.quaternion); K.position.lerpVectors(don.p, K.position, k); K.quaternion.copy(don.q).slerp(qa, k); K.fov = don.f + (FOV - don.f) * k; K.updateProjectionMatrix(); K.updateMatrixWorld(); if (don.t >= 1) don = null; } },
    boyut: function () { boy = boyH = enAz(cer ? cer.boy : taban); boyV = 0; yerles(); } });
  KM.kur({ hedef: { x: 0, z: 0 } });
})();
