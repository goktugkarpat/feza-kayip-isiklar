/* YAPRAK CİNİ (orman, uzak, küçük). Pelerini olan dev yaprağı fırlatır; yaprak dönene dek donuyla kalıp utanır. Yaprağa vurulursa geri uçup cini sersemletir. Sahibi: dusman1. Düzen: dus_mantik.js */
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
  var DON = 'if(p.y<.40&&p.y>.13&&abs(p.x)<.30&&id>.5&&id<1.5&&c.g>.5){ vec2 dq=vec2(atan(vNo.x,vNo.z)*1.9,p.y*9.); dq.x+=.5*mod(floor(dq.y),2.); float dn=length(fract(dq)-.5); vec3 dc=mix(vec3(1.,.97,.94),R(255,92,120),1.-ks(.24,dn)); dc=mix(dc,R(255,92,120),1.-ks(.018,abs(p.y-.385))); c=mix(c,dc,1.-ks(.40,p.y)); }';
  function dev() { // pelerin yaprak: ucu yukarı kıvrık, damarlı, pembe-mor
    return S.yaprak(.95, 1.12, .75, { seg: 7, kes: 6, kalin: .10, uc: .62 });
  }
  function parcalar() {
    return [
      { ad: 'kok', mil: [0, .38, 0] },
      { ad: 'govde', ust: 'kok', mil: [0, .18, 0], g: [{ tur: 'parlak', g: S.hamur([{ top: [0, .33, 0], r: [.24, .25, .21], renk: '#d9f0a6' }, { top: [0, .30, .08], r: [.18, .18, .16], renk: '#ecf9c8' }], { k: .12, n: 9 }) }] },
      { ad: 'bas', ust: 'govde', mil: [0, .52, 0], yay: { uc: [0, .5, 0], sert: 150, sonum: 10, guc: .4 }, g: [
        { tur: 'parlak', g: S.hamur([{ top: [0, .80, .02], r: [.38, .33, .34], renk: '#d9f0a6' }, { top: [0, .72, .16], r: [.30, .22, .24], renk: '#ecf9c8' }, { kap: [[.34, .82, -.02], [.66, .98, -.10]], r0: .11, r1: .03, cift: true, renk: '#c4e58c', k: .10 }, { top: [0, .76, .40], r: .055, renk: '#ffc79a', k: .05 }], { k: .14, n: 14, gecis: .4 }) },
        { g: S.koni(.36, .74, { egri: -1.15, kes: 9, seg: 6, karin: .12 }), konum: [0, .90, -.06], donme: [-.42, 0, 0], renk: ['#6a35b8', '#a24fd8', '#ff8ad6'], tur: 'yaprak' },
        { g: S.yaprak(.34, .42, .9, { seg: 4, kes: 5, kalin: .16 }), konum: [.17, 1.05, .10], donme: [.62, .3, -.75], cift: true, renk: ['#8a45cc', '#ff9ae0'], tur: 'yaprak', cizgi: .8 }, { g: S.yaprak(.30, .36, .9, { seg: 4, kes: 5, kalin: .16 }), konum: [0, 1.08, .14], donme: [.70, 0, 0], renk: ['#7a3cc4', '#ffa6e4'], tur: 'yaprak', cizgi: .8 },
        { g: S.top(.07, { seg: 8 }), konum: [0, 1.07, .22], renk: '#ffd34a', tur: 'parlak', cizgi: .7 }] },
      { ad: 'pelerin', ust: 'govde', mil: [0, .55, -.14], yay: { uc: [0, -.6, -.3], sert: 60, sonum: 5, guc: 1.1 }, g: [{ g: dev(), konum: [0, .66, -.12], donme: [PI + .62, 0, 0], renk: ['#5a2fa8', '#a24fd8', '#ff8ad6'], tur: 'yaprak' }, { g: S.yaprak(.46, .60, .5, { seg: 4, kes: 5, kalin: .14 }), konum: [.16, .60, -.06], donme: [PI + .35, 0, .62], cift: true, renk: ['#6a35b8', '#ff8ad6'], tur: 'yaprak', cizgi: .8 }] },
      { ad: 'kol', cift: true, ust: 'govde', mil: [.20, .46, .04], g: { tur: 'parlak', g: S.hamur([{ kap: [[.20, .46, .04], [.36, .32, .12]], r0: .05, r1: .05, renk: '#d9f0a6' }, { top: [.39, .29, .14], r: .075, renk: '#ecf9c8' }], { k: .05, n: 7 }) } },
      { ad: 'ayak', cift: true, ust: 'kok', mil: [.11, .18, .02], g: { g: S.hamur([{ kap: [[.11, .18, .02], [.12, .08, .03]], r0: .055, r1: .06, renk: '#c4e58c' }, { kap: [[.12, .055, .04], [.14, .09, .24]], r0: .075, r1: .035, renk: '#8a45cc' }], { k: .05, n: 7 }) } }
    ];
  }
  DUSMAN.tanim('yaprakcin', {
    can: 30, hiz: 2.7, r: .42, boy: 1.35, agir: .05, sinif: 'uzak', mesafe: 5, puan: 1, renkPuf: '#cda6ff', renkVur: '#ff9ae0', parca: 'yaprak', parcaRenk: '#c06ae8',
    kur: function (d) {
      d.kk = KUKLA.kur({ ad: 'dus_yaprakcin', kontur: 3, u: buyu(), desen: DON + BUYU, parcalar: parcalar, yuz: { ust: 'bas', goz: [[.158, .83, .315], .152], egim: .34, acik: .24, ag: [0, .645, .375], agEn: .115, tur: 'saf', iris: '#8a3cd8', irisBoy: .72, ten: '#d9f0a6', kasRenk: '#5a2a98', kasKalin: .62, kasEn: .64, kasYuk: .34, dis: true, yanak: [[.26, .69, .33], .10], yanakRenk: '#ff6f9a', gulus: .8 } });
      d.grup.add(d.kk.grup); d.mg = new THREE.Group(); d.mi = S.ag([{ g: dev(), konum: [0, 0, -.52], donme: [PI / 2 - .3, 0, 0], renk: ['#5a2fa8', '#a24fd8', '#ff8ad6'], tur: 'yaprak' }]); d.mg.add(d.mi);
    },
    basla: function (d) { d.kk.sifirla(); d.M = { f: d.rnd() * 6, h: 0, ry: 0, ax: 0, y: 0, ez: 1, rz: 0, kl: 0, kr: 0, kx: 0, pel: 1 }; geri(d); },
    yenildi: function (d) { if (d.m) d.m.bitir(); geri(d); },
    canlan: function (d, dt) {
      var M = d.M, p = d.kk.p, y = d.kk.yuz, q = d.p || 0, t = d.t || 0, h = d.durum, ax = 0, yy = 0, ez = 1, rz = 0, ry = 0, kl = .3, kr = .3, kx = 0, ay = 0, sis_ = sis(d, dt), hz = kis(d.hizO || 0, 0, 1.3), ciplak = !!d.m && !d.m.bitti; if (d.m && !ciplak) geri(d);
      d.mi.rotation.y += dt * 13; M.h = yak(M.h, hz, 9, dt); M.f += dt * (3 + 10 * M.h); var s = sin(M.f); y.bak(0, .1);
      if (h === 'uyari') { var g = yum(0, .5, q), a = yum(.86, 1, q); ry = -1.15 * g + 1.0 * a; ax = -.16 * g; yy = .10 * g; kr = 1.9 * g; kl = .8 * g; ez = 1 + .06 * g; rz = .1 * sin(t * 24) * g * (1 - a); ifade(y, 'odak'); }
      else if (h === 'saldiri') { ry = .95; ax = .30; kr = -.4; kl = 1.4; ez = .92; ifade(y, 'oyun'); }
      else if (h === 'sersem') { rz = sin(t * 6) * .25; ax = cos(t * 6) * .18; basDon(y); }
      else if (h === 'yenildi') { ez = .94 + .12 * abs(sin(t * 10)); rz = sin(t * 10) * .14; kl = .5; kr = 1.15 + .5 * sin(t * 13); y.hal(d.puf === false ? 'saskin' : 'sevinc').kas(1.3); }
      else if (ciplak) { kl = kr = -.55; kx = -.55; ax = .10; ez = .95; rz = sin(t * 13) * .07; yy = abs(sin(t * 13)) * .05; ay = sin(t * 13) * .3; ifade(y, 'utangac').bak(sin(t * 4) * .9, .2); } // "ayy!" elleriyle donunu örter, sağa sola bakar
      else { yy = .06 + abs(s) * (.16 * M.h + .05); rz = s * (.12 * M.h + .05); ax = .12 * M.h; ay = cos(M.f) * .8 * M.h; ez = 1 + s * .03; kl = .35 + .2 * s; kr = .35 - .2 * s; ifade(y, 'dalgin'); if (sin(M.f * .21 + 1) > .55) { y.agiz(.5).mutlu(1); yy += abs(sin(t * 16)) * .05; } }  // arada kıkırdar
      var hl = h === 'saldiri' ? 34 : 15; M.ry = yak(M.ry, ry, hl, dt); M.ax = yak(M.ax, ax, hl, dt); M.y = yak(M.y, yy, 20, dt); M.ez = yak(M.ez, ez, 18, dt); M.rz = yak(M.rz, rz, 18, dt); M.kl = yak(M.kl, kl, hl, dt); M.kr = yak(M.kr, kr, hl, dt); M.kx = yak(M.kx, kx, hl, dt); M.pel = ciplak ? 1e-3 : yak(M.pel, 1, 14, dt);
      var w = 1 / Math.sqrt(max(.4, M.ez)); p.kok.position.y = .38 + M.y; p.kok.rotation.set(M.ax, M.ry, M.rz); p.kok.scale.set(w, M.ez, w); p.bas.scale.setScalar(1.18); p.pelerin.scale.setScalar(M.pel * (1 + .25 * sin(PI * min(1, M.pel)))); p.pelerin.rotation.x = -.35 * M.h - .1 * abs(s);
      p.kolL.rotation.set(M.kx, 0, M.kl); p.kolR.rotation.set(M.kx, 0, -M.kr); p.kolR.scale.setScalar(yak(p.kolR.scale.x, h === 'yenildi' ? 1.6 : 1, 12, dt));   // dost olunca el sallar
      p.ayakL.rotation.x = ay; p.ayakR.rotation.x = -ay;
    },
    saldirilar: [{
      ad: 'yaprak', menzil: [0, 7.5], uyari: .9, sure: .25, acik: 2.0, bekle: 2.4, isaret: { tur: 'cizgi', boy: 5.6, en: .9 }, ses: 'savur',
      basla: function (d) { d.atti = false; },
      yap: function (d) { if (d.atti) return; d.atti = true; d.mg.scale.setScalar(1); d.m = SAVAS.mermi({ kaynak: d, x: d.x + sin(d.yon) * .5, z: d.z + cos(d.yon) * .5, y: (d.y || 0) + .7, yon: d.yon, hiz: 5.2, r: .42, takim: 'dusman', guc: 1, itme: .7, omur: 2.1, donus: true, donmez: true, gorunus: d.mg, renk: '#ff9ae0', geriVurulur: true, sesi: 'puf' }); SAVAS.ses('savur', { guc: .7 }); },
      acikta: function (d, p) { if (!d.m && d.acikSn - d.t > .3) d.acikSn = d.t + .3; }   // yaprağı geri gelince toparlanır
    }],
    dost: { hal: 'el' }
  });
  function geri(d) { d.m = null; }
})();
