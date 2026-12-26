/* KISKAÇ (batik, yakın, orta). Koca kıskacını kalkan gibi önünde tutar: önden vuruş seker, yandan ve arkadan açıktır. Boşa kapatınca kıskacı kuma saplanır. Sahibi: dusman1. Düzen: dus_mantik.js */
(function () {
  'use strict';
  var S = window.SEKIL, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, max = Math.max, min = Math.min, kis = MV.kis, yum = MV.yum, yak = MV.yak;
  var SP = { x: 0, y: 0, z: 0 }, BUYU = 'float bn0=gr(vec2(p.x*3.2+p.z*2.4+uBt*.5,p.y*2.6-uBt)), bs=smoothstep(.98,.10,p.y+bn0*.62-.06); float bk0=smoothstep(.30,.42,bs)-smoothstep(.46,.62,bs); vec3 bm=mix(vec3(.50,.32,.86),vec3(.80,.62,1.),bn0); c=mix(c,mix(c*vec3(.78,.62,1.08),bm,.58),uBuyu*bs*.86); c=mix(c,vec3(.93,.78,1.),uBuyu*bk0*.42); vec2 sq=vec2(p.x*6.+p.z*4.,p.y*6.5-uBt*1.1), sh=floor(sq), sf=abs(fract(sq)-.5); float st=hs(sh+7.), sw=max(0.,sin(uBt*7.+st*40.)); c=mix(c,vec3(1.,.95,1.),uBuyu*step(.66,st)*smoothstep(1.4,.8,p.y)*step(.05,sw)*(1.-ks(.10*sw,sqrt(sf.x)*sqrt(sf.y)+.18*max(sf.x,sf.y))));';
  function buyu() { return { uBuyu: { value: 1 }, uBt: { value: 0 } }; }
  function sis(d, dt) { // mor pırıltılı unutma sisi: gövdede akar, çevresinde tek tük parlar; dost olunca çekilir
    var u = d.kk.u, y = d.durum === 'yenildi'; u.uBt.value = (u.uBt.value + dt * .5) % 50; u.uBuyu.value = yak(u.uBuyu.value, y ? 0 : 1, 7, dt); if (!window.EFEKT || !EFEKT.kivilcim) return;
    if (!y) { if ((d.sisT = (d.sisT === undefined ? d.rnd() : d.sisT) - dt) < 0) { d.sisT = .9 + d.rnd() * .8; SP.x = d.x + (d.rnd() - .5) * 1.1; SP.y = (d.y || 0) + .25 + d.rnd() * .7; SP.z = d.z + (d.rnd() - .5) * .8; EFEKT.kivilcim(SP, { n: 1, boy: .22, renk: '#d3adff' }); } }
  }
  /* yüz: kızgınlık yok. dalgin: unutmuş, meraklı bakar; odak: dikkat kesilir; oyun: gülerek atılır. [kaş, ağız, gülüş, şaşkın, kapak] */
  var IFADE = { dalgin: [.40, .16, 1, 0, .04], odak: [.55, .30, .7, .45, 0], oyun: [.55, 1, 1, 0, 0], utangac: [.6, .22, .35, 0, .05] };
  function ifade(y, ad) { var a = IFADE[ad]; return y.hal('dur').kas(a[0]).agiz(a[1]).gulus(a[2]).saskin(a[3]).kapak(a[4]); }
  function basDon(y) { return y.hal("sersem").gulus(.35).agiz(.35); }
  function parcalar() {
    var L = [
      { ad: 'kok', mil: [0, .34, 0] },
      { ad: 'govde', ust: 'kok', mil: [0, .28, 0], g: [
        { tur: 'parlak', g: S.hamur([{ top: [0, .46, 0], r: [.62, .30, .46], renk: '#1fa8a8' }, { top: [0, .62, -.06], r: [.48, .28, .36], renk: '#37cdbd' }, { top: [0, .42, .26], r: [.44, .20, .24], renk: '#7be6cf' }, { boya: [0, .30, .34], r: [.42, .14, .26], renk: '#fff0c8', sert: .4 },
          { kap: [[.17, .74, .18], [.19, .98, .24]], r0: .085, r1: .12, cift: true, renk: '#37cdbd', k: .10 }, { boya: [.30, .84, -.14], r: .10, cift: true, renk: '#8df0d6' }, { boya: [0, .92, -.20], r: .11, renk: '#8df0d6' }, { boya: [.48, .66, -.05], r: .08, cift: true, renk: '#8df0d6' }], { k: .15, n: 16, gecis: .35 }) },
        { g: S.birlestir([0, 1, 2, 3, 4].map(function (i) { return { g: S.koni(.075, .22, { kes: 6, seg: 4, uc: .5, yassi: .6 }), donme: [0, 0, i * 2 * PI / 5], renk: ['#ff6f9f', '#ffb0c8'] }; })), konum: [-.24, .88, -.12], donme: [-1.0, .3, .3], tur: 'boya', cizgi: .7 }] },                  // başında deniz yıldızı
      { ad: 'buyuk', ust: 'govde', mil: [-.52, .48, .10], g: [{ g: S.boru([[-.50, .46, .08], [-.74, .48, .22], [-.74, .48, .48], [-.56, .46, .62]], .12, .15, { kes: 7, seg: 7 }), renk: '#1fa8a8', tur: 'parlak' },
        { tur: 'parlak', g: S.hamur([{ top: [-.30, .46, .74], r: [.42, .36, .27], renk: '#ff5a36' }, { kap: [[-.02, .30, .78], [.44, .26, .82]], r0: .21, r1: .08, renk: '#ff8a4a' }, { boya: [.52, .24, .84], r: .17, renk: '#fff0c8' }, { boya: [-.34, .62, .94], r: [.15, .11, .15], renk: '#ff9a62' }, { boya: [-.52, .42, .92], r: .08, renk: '#ff9a62' }], { k: .16, n: 13, gecis: .4 }) },
        { g: S.birlestir([0, 1, 2].map(function (i) { return { g: S.top(.055 - i * .008, { seg: 6 }), konum: [.08 + i * .13, .42 - i * .03, .82] }; })), renk: '#fff6e0', cizgi: .5, tur: 'parlak' }] },
      { ad: 'parmak', ust: 'buyuk', mil: [-.10, .62, .76], g: { tur: 'parlak', g: S.hamur([{ kap: [[-.12, .66, .76], [.22, .74, .80]], r0: .18, r1: .14, renk: '#ff5a36' }, { kap: [[.22, .74, .80], [.46, .54, .84]], r0: .14, r1: .07, renk: '#ff8a4a' }, { boya: [.52, .48, .85], r: .15, renk: '#fff0c8' }], { k: .12, n: 10, gecis: .4 }) } },
      { ad: 'kucuk', ust: 'govde', mil: [.54, .48, .12], yay: { uc: [.2, .2, .2], sert: 90, guc: 1 }, g: [{ g: S.boru([[.52, .46, .10], [.72, .46, .22], [.70, .58, .36]], .07, .07, { kes: 6, seg: 5 }), renk: '#1fa8a8', tur: 'parlak' }, { tur: 'parlak', g: S.hamur([{ top: [.70, .66, .40], r: [.12, .12, .10] }, { kap: [[.64, .72, .42], [.60, .86, .44]], r0: .06, r1: .03 }, { kap: [[.76, .72, .42], [.80, .86, .44]], r0: .06, r1: .03 }], { k: .06, n: 9 }), renk: ['#ff5a36', '#ffc08a'] }] }
    ];
    [0, 1, 2].forEach(function (i) { var z = .16 - i * .24, x = .50 - i * .03; L.push({ ad: 'bacak' + i, cift: true, ust: 'kok', mil: [x, .38, z], g: { g: S.boru([[x, .38, z], [x + .26, .44, z * 1.35 - .02], [x + .40, .05, z * 1.6 - .04]], .085, .035, { kes: 6, seg: 6 }), renk: ['#fff0c8', '#1fa8a8', '#37cdbd'], tur: 'parlak' } }); }); return L;
  }
  DUSMAN.tanim('kiskac', {
    can: 70, hiz: 2.5, r: .72, boy: 1.35, agir: .45, sinif: 'yakin', mesafe: 1.8, puan: 2, renkPuf: '#cda6ff', renkVur: '#8df0d6',
    kur: function (d) {
      d.kk = KUKLA.kur({ ad: 'dus_kiskac', kontur: 3, u: buyu(), desen: BUYU, parcalar: parcalar, yuz: { ust: 'govde', goz: [[.195, 1.06, .285], .170], egim: .42, acik: .10, cukur: .55, ag: [0, .56, .475], agEn: .14, tur: 'saf', iris: '#e07a1c', ten: '#37cdbd', kasRenk: '#0f5a66', kasKalin: .62, kasEn: .64, kasYuk: .34, dis: true, yanak: [[.32, .54, .36], .10], gulus: .65 } });
      d.grup.add(d.kk.grup);
    },
    basla: function (d) { d.kk.sifirla(); d.M = { f: d.rnd() * 6, h: 0, ax: 0, y: 0, z: 0, ez: 1, rz: 0, bx: 0, by: 0, bz: 0, pr: 0, bo: 1, ox: 0 }; d.sapli = false; },
    kapali: function (d, o) { if (d.durum === 'acik' || d.durum === 'sersem' || d.durum === 'dogus' || d.durum === 'saldiri' || o && (o.sersem > .3 || o.ozellik || o.geriVurus)) return false; return abs(SAVAS.sar((o ? o.yon : 0) + PI - d.yon)) < .95; }, // önden ±55° kapalı
    canlan: function (d, dt) {
      var M = d.M, p = d.kk.p, y = d.kk.yuz, q = d.p || 0, t = d.t || 0, h = d.durum, ax = 0, yy = 0, zz = 0, ez = 1, rz = 0, bx = 0, by = 0, bz = 0, pr = 0, bo = 1, hl = 14, hiz2 = 0, ox = 0, sis_ = sis(d, dt), hz = kis(d.hizO || 0, 0, 1.3);
      M.h = yak(M.h, hz, 9, dt); hiz2 = 2.4 + 15 * M.h; y.bak(0, .05);
      if (h === 'uyari') { var g = yum(0, .42, q), e = yum(.88, 1, q); bx = -1.35 * g + .5 * e; by = -.30 * g; bz = .42 * g - .3 * e; ox = -.42 * g; pr = .95 * g + .12 * sin(t * 20) * g; bo = 1 + .28 * g; ax = -.24 * g; zz = -.16 * g; rz = sin(t * 34) * .02 * g; ifade(y, 'odak'); } // kıskacını başının üstüne kaldırıp ardına kadar açar
      else if (h === 'saldiri') { bx = .55; by = .15; pr = -.12; bo = 1.55; ax = .26; zz = .30; hl = 38; ifade(y, 'oyun'); }
      else if (h === 'acik' && d.sapli) { var c = yum(.86, .97, q), z = sin(t * 11), cek = max(0, z); bx = .72 * (1 - c) - .6 * c; pr = -.12; bo = 1.5 - .4 * c; ax = -.34 * cek * (1 - c) - .5 * sin(PI * c); zz = (-.10 - .26 * cek) * (1 - c); yy = .10 * cek + .5 * sin(PI * c); rz = sin(t * 5.5) * .10; ez = 1 + .10 * z; hiz2 = 26; hl = 30; ifade(y, z > 0 ? 'oyun' : 'utangac').kirp(z > 0 ? 1 : 0); } // çeker çeker, çıkmaz
      else if (h === 'acik') { pr = .25 + .25 * sin(t * 15); bx = -.5; ez = 1 + .04 * sin(t * 15); y.hal('sevinc'); }
      else if (h === 'sersem') { rz = sin(t * 6) * .20; ax = cos(t * 6) * .14 - .1; bx = .5; bz = .2; pr = .4; basDon(y); }
      else if (h === 'yenildi') { ez = .94 + .12 * abs(sin(t * 10)); rz = sin(t * 10) * .12; bx = .15; bz = -.1; pr = .15; y.hal(d.puf === false ? 'saskin' : 'sevinc').kas(1.3); }
      else { yy = abs(sin(M.f * 2)) * .05 * M.h; rz = sin(M.f) * .05 * (.4 + M.h); pr = .10 + .10 * sin(M.f * .8); bx = .04 * sin(M.f * .7); ifade(y, 'dalgin').bak(sin(M.f * .3) * .5 * (1 - M.h), 0); if (sin(M.f * .4) > .93) pr = .7; }
      M.f += dt * hiz2; M.ax = yak(M.ax, ax, hl, dt); M.y = yak(M.y, yy, 24, dt); M.z = yak(M.z, zz, hl, dt); M.ez = yak(M.ez, ez, 20, dt); M.rz = yak(M.rz, rz, 18, dt); M.bx = yak(M.bx, bx, hl, dt); M.by = yak(M.by, by, hl, dt); M.bz = yak(M.bz, bz, hl, dt); M.pr = yak(M.pr, pr, h === 'saldiri' ? 60 : 18, dt); M.bo = yak(M.bo, bo, hl, dt);
      var w = 1 / Math.sqrt(max(.4, M.ez)); p.kok.position.set(0, .34 + M.y, 0); p.govde.position.z = M.z; p.govde.rotation.set(M.ax, 0, M.rz); p.govde.scale.set(w, M.ez, w); p.buyuk.rotation.set(M.bx - M.ax, M.by, M.bz); M.ox = yak(M.ox, ox, hl, dt); p.buyuk.position.x = p.buyuk.userData.ilk.x + M.ox; p.buyuk.scale.setScalar(M.bo); p.parmak.rotation.z = M.pr;
      p.kucuk.rotation.z = h === 'acik' ? sin(t * 14) * .5 : h === 'yenildi' ? .75 + .5 * sin(t * 13) : .1 * sin(M.f); p.kucuk.scale.setScalar(yak(p.kucuk.scale.x, h === 'yenildi' ? 1.7 : 1, 12, dt));   // küçük kıskacıyla el sallar
      for (var i = 0; i < 3; i++) { var a = M.f + i * 2.1, g2 = .10 + .40 * (h === 'acik' && d.sapli ? 1 : M.h); p['bacak' + i + 'L'].rotation.set(0, 0, max(0, sin(a)) * g2); p['bacak' + i + 'R'].rotation.set(0, 0, -max(0, sin(a + PI)) * g2); p['bacak' + i + 'L'].rotation.y = cos(a) * g2 * .6; p['bacak' + i + 'R'].rotation.y = cos(a) * g2 * .6; }
    },
    gez: function (d, dt) { // yan yan, yay çizerek dolanır; yüzü (ve kıskacı) hep hedefe dönük
      var H = d.hedef; if (d.yanT === undefined || (d.yanT -= dt) < 0) { d.yanT = 1.2 + d.rnd() * 1.6; d.yan = d.rnd() < .5 ? -1 : 1; } var a = H.yon + PI + d.yan * .55, m = 2.9, x = H.x + sin(a) * m, z = H.z + cos(a) * m; if (window.DUNYA && DUNYA.mesafe && DUNYA.mesafe(x, z) < d.r) { d.yan *= -1; d.yanT = 1.4; } if (H.uzaklik > 4.4) { x = H.x; z = H.z; } d.git(x, z); d.don(H.yon, 3.4);
    },
    saldirilar: [{
      ad: 'kapan', menzil: [0, 2.7], uyari: .9, sure: .22, acik: 1.6, bekle: 1.9, isaret: { tur: 'yay', r: 2.2, aci: PI / 2 }, kilit: .6, don: 3.2,
      basla: function (d) { d.vurdu = false; d.sapli = false; },
      yap: function (d, p) { if (p > .45 && !d.vurdu && !d.sapli) { d.vurdu = SAVAS.vur({ kaynak: d, takim: 'dusman', bicim: { tur: 'yay', x: d.x, z: d.z, yon: d.yon, r: 2.2, aci: PI / 2 }, guc: 1, itme: 1.2 }) > 0; d.sapli = !d.vurdu; SAVAS.ses('kirik', { guc: .6 }); if (window.EFEKT) EFEKT.patla({ x: d.x + sin(d.yon) * 1.5, y: (d.y || 0) + .2, z: d.z + cos(d.yon) * 1.5 }, { tur: 'toz', boy: .7, renk: '#ead2a4' }); if (KAMERA.it) KAMERA.it(2, .1); } },
      acikta: function (d, p) { if (d.vurdu) d.acikSn = min(d.acikSn, 1.2); }, bitir: function (d) { d.sapli = false; }
    }],
    dost: { hal: 'el' }
  });
})();
