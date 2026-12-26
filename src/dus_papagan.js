/* KORSAN PAPAĞAN (Kaf Dağı, uçan). Hedefin tepesine hindistancevizi atar, sonra yere inip sırtüstü kahkaha atar: işte o an vur. Sahibi: dusman1. Düzen: dus_mantik.js */
(function () {
  'use strict';
  var S = window.SEKIL, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, max = Math.max, min = Math.min, kis = MV.kis, yum = MV.yum, yak = MV.yak;
  var YUK = 1.15, V = THREE.Vector3;
  function tuy(en, boy, k, konum, donme, renk) { return { g: S.yaprak(en, boy, k, { seg: 4, kes: 5, kalin: .15, uc: .9 }), konum: konum, donme: donme, renk: renk, tur: 'yaprak', cizgi: .8 }; }
  function ceviz() { return [{ g: S.top(.25, { seg: 10, y: .95 }), renk: ['#6a3a24', '#a8683c'], tur: 'kabuk' }, { g: S.top(.05, { seg: 6 }), konum: [.09, .10, .20], renk: '#3a1c18', cizgi: 0 }, { g: S.top(.05, { seg: 6 }), konum: [-.09, .10, .20], renk: '#3a1c18', cizgi: 0 }, { g: S.top(.055, { seg: 6 }), konum: [0, -.03, .23], renk: '#3a1c18', cizgi: 0 }]; }
  function parcalar() {
    return [
      { ad: 'kok', mil: [0, .55, 0] },
      { ad: 'govde', ust: 'kok', mil: [0, .55, 0], g: [{ tur: 'tuy', g: S.hamur([
        { top: [0, .50, 0], r: [.36, .40, .34], renk: '#f0403c' }, { top: [0, .92, .06], r: [.34, .31, .32], renk: '#ff5a48' }, { boya: [0, .44, .26], r: [.24, .32, .20], renk: '#ffd45a', sert: .5 }, { boya: [.17, .92, .34], r: [.17, .17, .16], cift: true, renk: '#fff6e2', sert: .7 }], { k: .16, n: 14, gecis: .35 }) },
        { g: S.koni(.155, .40, { egri: 1.7, kes: 8, seg: 6 }), konum: [0, .87, .30], donme: [1.15, 0, 0], renk: ['#ffb52e', '#ffd860'], tur: 'parlak' }] },
      { ad: 'gaga', ust: 'govde', mil: [0, .77, .34], g: { g: S.koni(.10, .19, { egri: .6, kes: 7, seg: 4, yassi: .6 }), konum: [0, .76, .32], donme: [1.75, 0, 0], renk: ['#d8781c', '#f09a30'], tur: 'parlak', cizgi: .8 } },
      { ad: 'sapka', ust: 'govde', mil: [0, 1.14, .0], yay: { uc: [0, .3, 0], sert: 110, sonum: 7, guc: .8 }, g: [ // iki ucu kıvrık korsan şapkası, altın yıldızlı
        { g: S.hamur([{ top: [0, 1.17, -.02], r: [.27, .17, .24], renk: '#1f8f86' }, { kap: [[0, 1.13, .12], [.34, 1.24, .02]], r0: .10, r1: .05, renk: '#2fb3a4', cift: true }, { kap: [[0, 1.17, .16], [0, 1.30, .13]], r0: .12, r1: .09, renk: '#2fb3a4' }, { kap: [[0, 1.12, -.12], [.32, 1.22, -.02]], r0: .08, r1: .05, renk: '#2fb3a4', cift: true }], { k: .10, n: 13, gecis: .3 }), tur: 'kumas' },
        { g: S.birlestir([0, 1, 2, 3, 4].map(function (i) { return { g: S.koni(.042, .115, { kes: 5, seg: 2, uc: .15, yassi: .6 }), donme: [0, 0, i * 2 * PI / 5] }; })), konum: [0, 1.23, .275], donme: [-.35, 0, 0], renk: '#ffd23a', tur: 'metal', cizgi: .6 },
        tuy(.16, .42, 1.1, [-.16, 1.24, -.10], [-.9, .4, .5], ['#38c8e8', '#b0f4ff'])] },
      { ad: 'kanat', cift: true, ust: 'govde', mil: [.30, .66, -.02], g: [0, 1, 2].map(function (i) { return tuy(.34 - i * .03, .62 - i * .12, .35, [.28, .68 - i * .07, -.02 - i * .05], [-.2 - i * .1, .1, -1.35 - i * .32], [['#f0403c', '#ffd23a'], ['#ffd23a', '#38c8e8'], ['#2f7fe0', '#38c8e8']][i]); }) },
      { ad: 'kuyruk', ust: 'govde', mil: [0, .30, -.24], yay: { uc: [0, -.2, -.5], sert: 60, guc: 1.2 }, g: [tuy(.20, .62, .3, [0, .32, -.24], [-1.95, 0, 0], ['#f0403c', '#ffd23a']), tuy(.17, .52, .3, [.05, .32, -.24], [-1.95, 0, -.38], ['#2f7fe0', '#38c8e8']), tuy(.17, .52, .3, [-.05, .32, -.24], [-1.95, 0, .38], ['#2f7fe0', '#38c8e8'])] },
      { ad: 'ayak', cift: true, ust: 'govde', mil: [.13, .16, .04], g: { g: S.hamur([{ kap: [[.13, .18, .03], [.13, .06, .05]], r0: .045, r1: .04 }, { kap: [[.13, .05, .05], [.08, .03, .17]], r0: .04, r1: .025 }, { kap: [[.13, .05, .05], [.18, .03, .17]], r0: .04, r1: .025 }], { k: .04, n: 8 }), renk: '#f09a30', cizgi: .7 } },
      { ad: 'ceviz', ust: 'govde', mil: [0, -.12, .06], g: ceviz().map(function (c) { c.konum = c.konum || [0, 0, 0]; c.konum = [c.konum[0], c.konum[1] - .12, c.konum[2] + .06]; return c; }) }
    ];
  }
  /* unutma sisi: ayaktan yükselen mor pus + yanıp sönen küçük yıldızlar; yenilince (kendini hatırlayınca) dağılır */
  const SIS = 'float bs=smoothstep(0.94,.0,p.y+gr(vec2(p.x*3.+p.z*2.,p.y*2.-uBt))*.36)*uBuyu; c=mix(c,mix(c*vec3(.70,.56,1.)+vec3(.08,.02,.16),vec3(.36,.20,.74),.45),bs*.75); { vec2 sg=vec2(p.x+p.z*.7,p.y-uBt*.10)*8., sh=floor(sg), sf=fract(sg)-.5; float sr=hs(sh), st=max(0.,sin(uBt*7.+sr*40.)), sy=(1.-ks(0.,abs(sf.x)*abs(sf.y)*16.+length(sf)*.8-.44*st))*step(.66,sr)*uBuyu*smoothstep(1.72,0.52,p.y); c=mix(c,vec3(.95,.84,1.),sy); duz=max(duz,sy); }', SP = { x: 0, y: 0, z: 0 };
  const sisU = u => Object.assign(u || {}, { uBuyu: { value: 1 }, uBt: { value: 0 } });
  function sis(d, dt) { const u = d.kk.u, yen = d.durum === 'yenildi'; u.uBt.value = (u.uBt.value + dt * .5) % 50; u.uBuyu.value += ((yen ? 0 : 1) - u.uBuyu.value) * (1 - Math.exp(-6 * dt)); if (!yen && window.EFEKT && EFEKT.kivilcim && (d.sisT = (d.sisT || .6) - dt) < 0) { d.sisT = .9 + d.rnd() * .9; const a = d.rnd() * 6.28, r = d.r * d.olcek; SP.x = d.x + Math.sin(a) * r; SP.z = d.z + Math.cos(a) * r; SP.y = (d.y || 0) + d.boy * d.olcek * (.3 + d.rnd() * .6); EFEKT.kivilcim(SP, { n: 1, boy: .2, renk: '#c79bff' }); } }
  DUSMAN.tanim('papagan', {
    can: 40, hiz: 2.9, r: .48, boy: 1.35, agir: .05, sinif: 'ucan', mesafe: 3.8, puan: 1, renkVur: '#ffd23a', parca: 'yaprak', parcaRenk: '#f0403c', renkPuf: '#c39bff',
    kur: function (d) {
      d.kk = KUKLA.kur({ ad: 'dus_papagan', kontur: 3, u: sisU(), desen: SIS, parcalar: parcalar, yuz: { ust: 'govde', goz: [[.160, .965, .325], .160], egim: .36, acik: .36, tur: 'saf', iris: '#2a9a5a', irisBoy: .76, ten: '#fff6e2', kas: false, kasRenk: '#b83a34', kasEn: .74, kasYuk: .22, kasKalin: .85 } });
      d.grup.add(d.kk.grup); d.cg = S.ag(ceviz()); d.cg.visible = false;
    },
    basla: function (d) { d.kk.sifirla(); d.M = { f: d.rnd() * 6, h: 0, y: 0, ax: 0, ez: 1, rz: 0, ck: 1, kn: 0, gg: 0 }; at(d, false); },
    yenildi: function (d) { at(d, false); },
    canlan: function (d, dt) {
      var M = d.M, p = d.kk.p, y = d.kk.yuz, q = d.p || 0, t = d.t || 0, h = d.durum, yy = YUK, ax = 0, rz = 0, ez = 1, kn = 0, gg = 0, ck = 1, hl = 10, ay = .5, hz = kis(d.hizO || 0, 0, 1.3), cirp = true, k1;
      sis(d, dt); M.h = yak(M.h, hz, 8, dt); M.f += dt * (10 + 4 * M.h); y.bak(0, .2);
      if (d.cg.parent && h !== 'uyari' && h !== 'saldiri') at(d, false); if (d.cg.parent) ck = 0;
      if (h === 'uyari') { var g = yum(0, .45, q), a = yum(.52, .62, q); yy = YUK + .55 * g - .1 * a; ax = -.35 * g + .75 * a; M.f += dt * 9; gg = .5 * g; y.hal('mutlu').agiz(.35); ay = .2 - .8 * a; if (a > 0) ck = 0; }
      else if (h === 'saldiri') { yy = YUK + .3; ck = 0; gg = 1; y.hal('sevinc'); }
      else if (h === 'acik') { var c = yum(.86, 1, q), y0 = yum(0, .16, q), z = sin(t * 19); cirp = c > .2; yy = YUK * (1 - y0) + YUK * c + .05 * abs(z) * y0 * (1 - c) - .18 * y0 * (1 - c); ax = -1.12 * y0 * (1 - c); rz = sin(t * 5) * .16 * y0 * (1 - c); gg = .55 + .45 * z; ez = 1 + .06 * z; ay = -.2 + .7 * sin(t * 21); kn = .3 + .25 * z; ck = c; hl = 16; y.hal('sevinc'); } // sırtüstü kahkaha: ayaklar tepinir
      else if (h === 'sersem') { yy = .12; cirp = false; kn = -.3; rz = sin(t * 6) * .24; ax = cos(t * 6) * .16; ck = 0; y.hal('sersem'); }
      else if (h === 'yenildi') { yy = d.puf === false ? .2 : .05; ck = 0; if (d.puf) { cirp = false; kn = -.35; rz = .10 * sin(t * 7.5); } gg = .5 + .4 * sin(t * 16); y.hal(d.puf === false ? 'saskin' : 'sevinc').kas(1.3); }
      else { yy = YUK + .10 * sin(M.f * .28); ax = -.16 + .08 * M.h; rz = .05 * sin(M.f * .2); y.hal('dur').kas(.45); y.bak(sin(M.f * .06) * .5, .2); gg = sin(M.f * .09) > .85 ? .6 * abs(sin(M.f * .7)) : 0; }
      k1 = cirp ? .30 + .85 * sin(M.f) : kn; yy -= cirp && h !== 'acik' ? .06 * sin(M.f) : 0;
      M.y = yak(M.y, yy, hl, dt); M.ax = yak(M.ax, ax, 13, dt); M.rz = yak(M.rz, rz, 13, dt); M.ez = yak(M.ez, ez, 24, dt); M.kn = yak(M.kn, k1, 40, dt); M.gg = yak(M.gg, gg, 30, dt); M.ck = ck < .5 ? 1e-3 : yak(M.ck, 1, 7, dt);
      p.kok.position.y = .55 + M.y; p.kok.rotation.set(M.ax, 0, M.rz); var w = 1 / Math.sqrt(M.ez); p.kok.scale.set(w, M.ez, w); p.kanatL.rotation.set(0, 0, M.kn); p.kanatR.rotation.set(0, 0, h === 'yenildi' && d.puf ? -.95 - .5 * sin(t * 15) : -M.kn); // yenilince kanadıyla el sallar
      p.gaga.rotation.x = M.gg * .75; p.ceviz.scale.setScalar(max(1e-3, M.ck));
      p.ayakL.rotation.x = h === 'acik' ? ay : ay * .6; p.ayakR.rotation.x = h === 'acik' ? -ay : ay * .6;
    },
    saldirilar: [{
      ad: 'hindistan', menzil: [0, 6.5], uyari: 1.15, sure: .22, acik: 2.0, bekle: 2.6, isaret: { tur: 'daire', r: 1.1, hedefte: true }, kilit: .60, ses: 'minik',
      basla: function (d) { at(d, false); d.dustu = false; },
      uyar: function (d, p) { // işaret dolduğu an yere varacak biçimde bırakır
        if (p < .56) return; if (!d.cg.parent) { at(d, true); d.c0 = [d.x + sin(d.yon) * .1, (d.y || 0) + YUK + .55, d.z + cos(d.yon) * .1]; } var k = (p - .56) / .44, n = d.nisan, yer = SAVAS.yerY(n.x, n.z) + .2; d.cg.position.set(MV.kar(d.c0[0], n.x, k), MV.kar(d.c0[1], yer, k) + 4 * 1.5 * k * (1 - k), MV.kar(d.c0[2], n.z, k)); d.cg.rotation.set(k * 9, 0, k * 5);
      },
      yap: function (d) { if (d.dustu) return; d.dustu = true; var P = { x: d.nisan.x, y: SAVAS.yerY(d.nisan.x, d.nisan.z) + .25, z: d.nisan.z }; at(d, false); SAVAS.vur({ kaynak: d, takim: 'dusman', bicim: { tur: 'daire', x: P.x, z: P.z, r: 1.1 }, guc: 1, itme: .8 }); SAVAS.ses('kirik', { guc: .8 }); if (window.EFEKT) { EFEKT.patla(P, { tur: 'odun', boy: .8 }); EFEKT.patla(P, { tur: 'su', boy: .5, renk: '#ffffff' }); } if (KAMERA.it) KAMERA.it(2, .1); },
      acikta: function (d, p) { if (p < .1) SAVAS.ses('gulme', { guc: .8, hiz: 1.5, ara: 1 }); }
    }],
    dost: { hal: 'el' }, el() { }
  });
  function at(d, b) { d.cg.visible = b; if (b) SAHNE.sahne.add(d.cg); else d.cg.removeFromParent(); }
})();
