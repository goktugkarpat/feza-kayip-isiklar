/* YILDIZCIK · Uykucu Yıldız (tepe, uzak, küçük). Gece şapkalı tombul yıldız: esner, göğe fırlar, havada uyuyakalıp Feza'nın durduğu yere "pat" düşer,
   sırtüstü yayılıp horlar (burnunda balon: ZAYIF AN), balon patlayınca uyanır. Havadayken vurulmaz. Sahibi: y_tepe. Düzen: dus_mantik.js */
(function () {
  'use strict';
  var S = window.SEKIL, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, max = Math.max, min = Math.min, kis = MV.kis, yum = MV.yum, yak = MV.yak, P = { x: 0, y: 0, z: 0 }, TAVAN = 4.3;
  /* hafif mor sis + içinde göz kırpan pırıltılar; uBuyu 1 → 0 dağılır */
  var SIS = 'float sg=gr(vec2(p.x*3.+p.z*2.,p.y*2.4-uBt)); float bs=smoothstep(.78,.10,p.y+sg*.42); c=mix(c,c*vec3(.74,.55,1.)+vec3(.07,.02,.16),uBuyu*bs*.62);' +
    'if(id<11.5||id>12.5){ vec2 sq=vec2(p.x+p.z*.6,p.y)*8.5; vec2 sh=floor(sq); float sr=hs(sh+3.); float st=max(0.,sin(uBt*9.+sr*40.)); c=mix(c,vec3(1.,.90,1.),uBuyu*step(.72,sr)*(1.-ks(.20*st,length(fract(sq)-.5)))); }';
  var DOKU = 'if(id>8.5&&id<9.5&&c.b>c.r*1.25){ vec2 hq=vec2(atan(p.x,p.z+.06)*2.2,p.y*7.); hq.x+=.5*mod(floor(hq.y),2.); vec2 hf=fract(hq)-.5; float ha=atan(hf.x,hf.y); c=mix(c,R(255,232,150),1.-ks(.20+.075*cos(ha*5.),length(hf))); }';   // şapkada minik yıldızlar
  function parcalar() {
    var sari = '#ffd65a', acik = '#ffe791';
    return [
      { ad: 'kok', mil: [0, .60, 0] },
      { ad: 'kol', cift: true, ust: 'govde', mil: [.22, .68, 0], yay: { uc: [.3, .1, 0], sert: 90, sonum: 7, guc: .8 } },
      { ad: 'ayak', cift: true, ust: 'govde', mil: [.14, .42, 0] },
      { ad: 'govde', ust: 'kok', mil: [0, .60, 0], g: [{ tur: 'parlak', g: S.hamur([
        { top: [0, .62, 0], r: [.37, .36, .27], renk: acik, kemik: 'govde' }, { kap: [[0, .70, 0], [0, 1.06, -.02]], r0: .22, r1: .11, renk: sari, kemik: 'govde' },
        { kap: [[.18, .68, 0], [.52, .78, .02]], r0: .20, r1: .105, renk: sari, kemik: 'kol', cift: true }, { kap: [[.13, .46, 0], [.31, .13, .03]], r0: .20, r1: .12, renk: sari, kemik: 'ayak', cift: true },
        { boya: [.55, .79, .02], r: .13, renk: '#ffb347', cift: true, sert: .1 }, { boya: [.33, .10, .03], r: .15, renk: '#ffb347', cift: true, sert: .1 }], { k: .16, n: 17, gecis: .7, golge: .7 }) }] },
      { ad: 'sapka', ust: 'govde', mil: [0, .96, -.02], yay: { uc: [0, .4, -.1], sert: 80, sonum: 6, guc: .8 }, g: [
        { g: S.koni(.245, .60, { egri: 1.5, karin: .12, uc: .22, seg: 8, kes: 11 }), konum: [0, .94, -.02], donme: [0, -PI / 2, -.10], renk: ['#4a5fd8', '#7f8cf5'], tur: 'kumas' },
        { g: S.halka(.235, .072, { kes: 7, seg: 14 }), konum: [0, .955, -.02], donme: [PI / 2, 0, 0], renk: '#fff6ea', tur: 'kar' }] },
      { ad: 'ponpon', ust: 'sapka', mil: [-.33, 1.36, -.02], yay: { uc: [-.16, -.20, 0], sert: 45, sonum: 3.5, guc: 1.5, sallan: .10 }, g: [
        { g: S.boru([[-.33, 1.36, -.02], [-.44, 1.30, -.02], [-.50, 1.18, -.01]], .062, .045, { kes: 6, seg: 4 }), renk: '#7f8cf5', tur: 'duz', cizgi: .8 }, { g: S.top(.115, { seg: 10 }), konum: [-.51, 1.10, -.01], renk: ['#ffd9ef', '#fffafd'], tur: 'kar' }] },
      { ad: 'balon', ust: 'govde', mil: [.05, .565, .285], g: { g: S.top(.20, { seg: 14 }), konum: [.09, .60, .46], renk: ['#8fd4ff', '#e6f8ff'], tur: 'parlak', cizgi: .7 } }
    ];
  }
  function yer(d, y) { P.x = d.x; P.y = (d.y || 0) + (y || 0); P.z = d.z; return P; }
  DUSMAN.tanim('yildizcik', {
    can: 55, hiz: 2.2, r: .50, boy: 1.25, agir: .1, sinif: 'uzak', mesafe: 4.0, puan: 1, renkVur: '#ffe27a', renkPuf: '#d9b8ff', tacY: 1.12,
    kur: function (d) {
      d.kk = KUKLA.kur({ ad: 'dus_yildizcik', kontur: 3, u: { uBuyu: { value: 1 }, uBt: { value: 0 } }, desen: DOKU + SIS, parcalar: parcalar,
        yuz: { ust: 'govde', goz: [[.155, .690, .200], .150], egim: .30, acik: .20, ag: [0, .515, .265], agEn: .095, agEgim: .1, tur: 'saf', iris: '#5a48b8', irisBoy: .74, ten: '#ffe08a', yanak: [[.255, .565, .20], .095], yanakRenk: '#ff8f6a', gulus: .55 } });
      d.grup.add(d.kk.grup);
    },
    basla: function (d) { d.kk.sifirla(); d.M = { f: d.rnd() * 6, h: 0, ax: -.35, y: 0, rz: 0, ry: 0, ez: 1, yas: 0, ko: 0, ay: 0, bal: 0 }; d.kk.u.uBuyu.value = 1; d.pat = false; },
    vuruldu: function (d) { if (d.ucusY > 1.1 && d.durum !== 'yenildi') return false; },
    canlan: function (d, dt) {
      var M = d.M, k = d.kk, p = k.p, y = k.yuz, q = d.p || 0, t = d.t || 0, h = d.durum, hz = kis(d.hizO || 0, 0, 1.3);
      var ax = -.35, yy = 0, rz = 0, ry = 0, ez = 1, yas = 0, ko = 0, k2 = 0, ay = 0, by = 0, ac = 0, bal = 0, esne = 0, hiz = 14, s;
      M.h = yak(M.h, hz, 8, dt); M.f += dt * (2.0 + 7.5 * M.h); s = sin(M.f); k.u.uBt.value = (k.u.uBt.value + dt * .5) % 50; k.u.uBuyu.value = yak(k.u.uBuyu.value, h === 'yenildi' ? 0 : 1, 5, dt); y.bak(0, .05);
      if (h === 'uyari') {
        if (q < .26) { var e = yum(0, .16, q); ez = 1 - .26 * e; ko = 1.15 * e; k2 = ko; ax = -.55 * e; ac = .2; hiz = 18; y.hal('dur').kas(1).agiz(1).gulus(.2).mutlu(e > .3 ? 1 : 0); esne = e; }                 // koca bir esneme, çömelir
        else { var u = yum(.26, .52, q), uyu = yum(.66, .80, q); ry = u * 2 * PI * 2; ez = 1 + .28 * sin(PI * u); ko = .9 - .5 * uyu + .22 * sin(t * 13) * (1 - uyu); k2 = ko; ay = .25 * sin(t * 13) * (1 - uyu); by = -ay; ax = .15 - .75 * uyu; rz = .20 * sin(t * 4) * uyu; hiz = 20; if (uyu > .3) y.hal('mutlu').mutlu(1).agiz(.35); else y.hal('mutlu').kas(1); }     // göğe fırlar, havada uyuyakalır
      } else if (h === 'saldiri') { ax = -PI / 2; ez = 1.12; ko = 1.1; k2 = 1.1; ac = .35; hiz = 26; y.hal('mutlu').mutlu(1).agiz(.6); esne = .4; }
      else if (h === 'acik') { // pat! yere yapışır, horlar; balon şişip iner, sonunda patlar
        var c = yum(.86, 1, q), so = Math.exp(-t * 5), nf = sin(t * 5.2 - 1.2); ax = -PI / 2 * (1 - c) - .35 * c; yy = -.33 * (1 - c) + .5 * sin(PI * c); yas = (1 - c) * (.30 + .5 * so * cos(t * 22)); ez = 1 + .05 * nf * (1 - c); ko = .15 + .10 * nf; k2 = ko; ac = .30 * (1 - c); hiz = c > 0 ? 30 : 40; bal = c > .02 ? 0 : yum(.08, .2, q) * (.72 + .38 * nf);
        if (c > .02) y.hal('saskin'); else if (d.ezik > .12) y.hal('saskin').kirp(0); else y.hal('mutlu').mutlu(1).agiz(.42 + .30 * nf);
        if (c > .02 && d.balVar) { d.balVar = false; if (window.EFEKT) EFEKT.kivilcim(yer(d, .7), { n: 5, boy: .35, renk: '#bfe8ff' }); SAVAS.ses('zipla', { guc: .35, hiz: 1.8 }); }
      } else if (h === 'sersem') { rz = sin(t * 5) * .24; ax = -.35 + cos(t * 5) * .16; ko = .3 * sin(t * 6); k2 = -ko; y.hal('sersem'); }
      else if (h === 'yenildi') { ez = .96 + .10 * abs(sin(t * 10)); rz = .10 * sin(t * 9); ax = -.30; ko = .25; k2 = 1.05 + .45 * sin(t * 17); y.hal(d.puf === false ? 'saskin' : 'sevinc').kas(1); }   // bir kolunu kaldırıp el sallar
      else if (h === 'dogus') { yy = .9 * (1 - yum(0, .6, q)); ry = (1 - yum(0, .8, q)) * PI * 2; ko = .7 * (1 - q); k2 = ko; hiz = 40; y.hal('saskin'); }
      else { // uykulu yalpa: iki ayak ucunda bir o yana bir bu yana; dururken başı düşer, silkinir
        var dal = yum(.35, .95, sin(M.f * .42)) * (1 - min(1, M.h * 1.6)); yy = abs(s) * .13 * M.h; rz = s * (.20 * M.h + .06 * (1 - M.h)); ez = 1 + (abs(s) - .5) * .12 * M.h + .025 * sin(M.f * 1.3) * (1 - M.h); ax = -.33 + .26 * dal; ay = s * .35 * M.h; by = ay; ko = -.12 + .32 * abs(s) * M.h - .25 * dal; k2 = ko; y.hal('dur').kas(.7).kapak(.10).bak(sin(M.f * .3) * .3, .1 - .5 * dal).mutlu(dal > .35 ? 1 : 0);
      }
      M.ax = yak(M.ax, ax, hiz, dt); M.y = yak(M.y, yy, max(hiz, 24), dt); M.rz = yak(M.rz, rz, 16, dt); M.ez = yak(M.ez, ez, 22, dt); M.yas = yak(M.yas, yas, 45, dt); M.ko = yak(M.ko, ko, 20, dt); M.k2 = yak(M.k2 || 0, k2, 24, dt); M.ac = yak(M.ac || 0, ac, 16, dt); M.ay = yak(M.ay, ay, 18, dt); M.bal = yak(M.bal, bal, bal ? 20 : 60, dt); if (h === 'acik') d.balVar = d.balVar || bal > .4;
      M.es = yak(M.es || 0, esne, 16, dt); k.u.uAr.value = .095 * (1 + .75 * M.es);
      var w = 1 / Math.sqrt(max(.4, M.ez)), g = 1 + M.yas * .55; p.kok.rotation.set(M.ax, ry, M.rz); p.kok.position.y = .60 + M.y - (1 - M.ez) * .4; p.kok.scale.set(w * g, M.ez * g, w * (1 - .75 * M.yas));
      p.kolL.rotation.z = M.ko; p.kolR.rotation.z = -M.k2; p.ayakL.rotation.z = M.ac + M.ay; p.ayakR.rotation.z = -M.ac + (h === 'uyari' ? -by : M.ay); p.balon.scale.setScalar(max(.001, M.bal));
    },
    saldirilar: [{
      ad: 'dus', menzil: [0, 8.5], uyari: 1.25, kilit: .70, sure: .26, acik: 1.7, bekle: 2.4, isaret: { tur: 'daire', r: 1.4, hedefte: true }, ses: 'zipla', don: 5,
      basla: function (d) { d.pat = false; d.balVar = false; d._bx = d.x; d._bz = d.z; d._firla = false; },
      uyar: function (d, p, dt) {
        var u = yum(.26, .52, p); d.ucusY = TAVAN * u + .18 * sin(d.t * 6) * u; d.dokunulmaz = d.ucusY > 1.1;
        if (p > .26) { var g = 1 - Math.exp(-(p > .7 ? 16 : 7) * dt); d.x += (d.nisan.x - d.x) * g; d.z += (d.nisan.z - d.z) * g; if (!d._firla) { d._firla = true; if (window.EFEKT) EFEKT.toz(yer(d, .1), { n: 6, boy: .5, renk: '#d9ccff' }); SAVAS.ses('zipla', { guc: .6, hiz: 1.4 }); } if (window.EFEKT && u < 1 && d.rnd() < dt * 26) EFEKT.kivilcim(yer(d, d.ucusY), { n: 1, boy: .3 }); }
      },
      yap: function (d, p, dt) {
        d.x += (d.nisan.x - d.x) * min(1, dt * 20); d.z += (d.nisan.z - d.z) * min(1, dt * 20); d.ucusY = TAVAN * (1 - p * p); d.dokunulmaz = d.ucusY > 1.1;
        if (p >= 1 && !d.pat) { d.pat = true; d.ucusY = 0; SAVAS.vur({ kaynak: d, takim: 'dusman', bicim: { tur: 'daire', x: d.x, z: d.z, r: 1.4 }, guc: 1, itme: 1 }); SAVAS.ses('puf', { guc: .9, hiz: .75 }); if (window.EFEKT) { EFEKT.toz(yer(d, .1), { n: 6, boy: .5, renk: '#d9ccff' }); EFEKT.halka(yer(d, .1), { boy: 1.4, renk: '#ffe58a', yatik: true }); } if (window.KAMERA && KAMERA.it) KAMERA.it(2, .10); }
      },
      acikta: function (d) { d.ucusY = 0; d.dokunulmaz = false; },
      bitir: function (d) { if (d.durum !== 'yenildi') d.dokunulmaz = false; if (d.ucusY > 1.1) d.ucusY = 1.1; }
    }],
    el: function (d, k, s) { d.kk.p.kolR.rotation.z = -(.95 + .45 * s) * k; },
    dost: { hal: 'ziplar' }
  });
})();
