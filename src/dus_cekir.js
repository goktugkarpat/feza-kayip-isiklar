/* ZIPZIP ÇEKİRGE (bozkir, yakın, küçük). Sahibi: y_bozkir. Keçeden dikilmiş oyuncak: gözlüklü gibi iri göz, kalın yumuşak antenler, tavşan gibi arka bacak.
   Saldırı: çömelir → yay gibi göğe fırlar, gölgesi (daire) Feza'nın yerinde bekler → iner. Zayıf an: bacakları ota dolanır, çekiştirir, sonunda "pop" diye kurtulur. */
(function () {
  'use strict'; if (!window.DUSMAN || !window.KUKLA) return;
  var S = SEKIL, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, max = Math.max, min = Math.min, kis = MV.kis, yum = MV.yum, yak = MV.yak, P = { x: 0, y: 0, z: 0 };
  var COM = .34, UCUS = .84, YUK = 2.7;   // uyarının ne kadarı çömelme; uçuşun ne kadarı uyarıda; tepe yüksekliği
  /* ayaktan yükselen mor pırıltılı unutma sisi + keçe dikişi */
  var DESEN = 'if(id<1.5){ float dk=abs(p.x); if(p.z<.02&&p.y>.3) c=mix(c,vec3(1.,.95,.78),(1.-ks(.010,dk-.004))*step(.42,fract(p.y*11.+p.z*11.))*.75); }' +
    'float ms=smoothstep(.70,.04,p.y+gr(vec2(p.x*3.+p.z*2.,p.y*2.-uBt))*.36); c=mix(c,c*vec3(.72,.55,.95)+vec3(.17,.05,.36),uBuyu*ms*.80); vec2 pq=vec2(p.x*9.+p.z*7.,p.y*9.-uBt*1.4); float pr=step(.80,hs(floor(pq)))*(1.-ks(.20,length(fract(pq)-.5)))*(.5+.5*sin(uBt*7.+hs(floor(pq)+3.)*30.)); c=mix(c,vec3(.93,.80,1.),pr*uBuyu*smoothstep(1.1,.2,p.y)*.85);';
  var YES = '#5fc79a', ACK = '#8fe0ae', KREM = '#fff1cf', MER = '#ff8a72', SARI = '#ffc23e';
  function gozluk() { var w = .25, e = -.46, z = new THREE.Vector3(sin(w) * cos(e), -sin(e), cos(w) * cos(e)), x = new THREE.Vector3(0, 1, 0).cross(z).normalize(), u = z.clone().cross(x), M = new THREE.Matrix4().makeBasis(x, u, z).setPosition(.190 + z.x * .02, .960 + z.y * .02, .325 + z.z * .02); return { g: S.halka(.202, .032, { kes: 6, seg: 18 }), M: M, renk: SARI, tur: 'parlak', cift: true, cizgi: .8 }; }
  function otlar() { var L = [], i, a, r; for (i = 0; i < 9; i++) { a = i / 9 * 2 * PI + .2; r = .50 + .10 * (i % 2); L.push({ g: S.yaprak(.17, .58 + .16 * (i % 3), -1.1, { seg: 4, kes: 4, kalin: .2 }), konum: [sin(a) * r, 0, cos(a) * r - .06], donme: [0, a, 0], renk: ['#7f9a3a', '#d8d860', '#fff0a0'], tur: 'boya', cizgi: 1 }); } L.push({ g: S.halka(.17, .035, { kes: 5, seg: 12 }), konum: [.30, .17, -.10], donme: [1.35, .2, 0], renk: '#f0b848', tur: 'boya', cift: true, cizgi: .8 }); return L; }
  function parcalar() {
    return [
      { ad: 'kok', mil: [0, .30, 0] },
      { ad: 'govde', ust: 'kok', mil: [0, .34, -.04], g: { tur: 'boya', g: S.hamur([
        { top: [0, .46, -.06], r: [.31, .29, .33], renk: YES }, { top: [0, .46, -.36], r: [.20, .19, .22], renk: ACK, k: .14 }, { boya: [0, .42, .20], r: [.22, .24, .16], renk: KREM, sert: .9 }], { k: .16, n: 11, gecis: .3, golge: .7 }) } },
      { ad: 'bas', ust: 'govde', mil: [0, .68, .06], g: [
        { tur: 'boya', g: S.hamur([{ top: [0, .93, .08], r: [.42, .345, .34], renk: YES }, { top: [0, .775, .30], r: [.235, .155, .165], renk: KREM, k: .12 }, { boya: [0, 1.20, -.02], r: [.22, .14, .22], renk: ACK, sert: .5 }], { k: .16, n: 14, gecis: .3, golge: .6 }) },
        gozluk(), { g: S.top(.045, { seg: 7, y: .75 }), konum: [0, .87, .465], renk: '#ff9a86', tur: 'parlak', cizgi: .7 }] },
      { ad: 'anten', cift: true, ust: 'bas', mil: [.14, 1.21, .02], yay: { uc: [.14, .42, -.04], sert: 70, sonum: 5, guc: 1.5, sallan: .07 }, g: [
        { g: S.boru([[.14, 1.18, .02], [.17, 1.38, .02], [.27, 1.56, -.03]], .066, .050, { kes: 7, seg: 6 }), renk: ACK, tur: 'boya', cizgi: .8 }, { g: S.top(.105, { seg: 9 }), konum: [.29, 1.62, -.04], renk: ['#ff7a66', '#ffb09a'], tur: 'boya', cizgi: .9 }] },
      { ad: 'kanat', cift: true, ust: 'govde', mil: [.09, .68, -.16], yay: { uc: [.1, -.1, -.4], sert: 90, sonum: 7, guc: .9 }, g: { g: S.yaprak(.30, .56, .5, { seg: 5, kes: 6, kalin: .22 }), konum: [.09, .68, -.16], donme: [-1.75, -.30, 0], renk: ['#ffe58e', '#fff6cf'], tur: 'yaprak', cizgi: .9 } },
      { ad: 'kol', cift: true, ust: 'govde', mil: [.24, .56, .10], yay: { uc: [.14, -.14, .08], sert: 80, guc: 1.1 }, g: { tur: 'boya', g: S.hamur([{ kap: [[.24, .56, .10], [.35, .45, .20]], r0: .070, r1: .065, renk: YES }, { top: [.37, .42, .22], r: .085, renk: KREM }], { k: .06, n: 6 }) } },
      { ad: 'but', cift: true, ust: 'kok', mil: [.25, .40, -.14], g: { tur: 'boya', g: S.hamur([{ kap: [[.26, .38, -.12], [.40, .66, -.36]], r0: .155, r1: .095, renk: ACK }], { k: .1, n: 7 }) } },
      { ad: 'incik', cift: true, ust: 'but', mil: [.40, .66, -.36], g: { tur: 'boya', g: S.hamur([{ kap: [[.40, .66, -.36], [.33, .13, -.24]], r0: .075, r1: .065, renk: YES }, { top: [.33, .085, -.10], r: [.115, .080, .205], renk: MER, k: .08 }, { boya: [.33, .20, -.25], r: [.13, .045, .13], renk: KREM, sert: 1 }], { k: .08, n: 9, gecis: .2 }) } },
      { ad: 'ot', mil: [0, 0, 0], g: otlar() }
    ];
  }
  function isik(d, renk, n, boy, y) { if (!window.EFEKT) return; P.x = d.x; P.z = d.z; P.y = d.y + (y || .5); EFEKT.kivilcim(P, { renk: renk, n: n, boy: boy }); }
  function golge(d, r) { if (window.EFEKT && EFEKT.golge) EFEKT.golge('ck' + d.id, r > 0 ? d.nisan.x : null, d.nisan.z, r); }
  function kon(d, k) { d.x = d.C.x + (d.nisan.x - d.C.x) * k; d.z = d.C.z + (d.nisan.z - d.C.z) * k; d.ucusY = YUK * 4 * k * (1 - k); }
  DUSMAN.tanim('cekir', {
    can: 30, hiz: 2.7, r: .48, boy: 1.6, agir: .1, sinif: 'yakin', mesafe: 2.4, puan: 1, renkVur: '#fff0c0', renkPuf: '#c9a4ff', tacY: .8,
    kur: function (d) {
      d.C = { x: 0, z: 0 };
      d.kk = KUKLA.kur({ ad: 'dus_cekir', kontur: 3, u: { uBuyu: { value: 1 }, uBt: { value: 0 } }, desen: DESEN, parcalar: parcalar,
        yuz: { ust: 'bas', goz: [[.190, .960, .325], .185], egim: .46, acik: .25, tur: 'saf', iris: '#7a4a22', irisBoy: .76, ten: YES, kasRenk: '#2f8a6a', kasKalin: .8, kasEn: .55, kasYuk: .30, ag: [0, .765, .455], agEgim: .35, agEn: .10, gulus: .7, yanak: [[.30, .80, .28], .10] } });
      d.grup.add(d.kk.grup);
    },
    basla: function (d) { d.kk.sifirla(); d.M = { f: d.rnd() * 6, ax: 0, y: 0, ez: 1, rz: 0, h: 0, ac: 0, ot: 0, son: 0, dus: 0, pt: d.rnd() }; d.kk.u.uBuyu.value = 1; d.kk.p.ot.scale.setScalar(.001); },
    yenildi: function (d) { golge(d, 0); },
    canlan: function (d, dt) {
      var M = d.M, k = d.kk, p = k.p, y = k.yuz, st = d.durum, q = d.p || 0, t = d.t || 0, hz = kis(d.hizO || 0, 0, 1.2), ax = 0, yy = 0, ez = 1, rz = 0, ac = 0, hiz = 15, ot = 0, kL = .25, kR = .25, an = 0, bx = 0, kan = 0;
      M.h = yak(M.h, hz, 9, dt); M.f += dt * (2.4 + 7 * M.h); k.u.uBt.value = (k.u.uBt.value + dt * .5) % 50; k.u.uBuyu.value = yak(k.u.uBuyu.value, st === 'yenildi' ? 0 : 1, 7, dt);
      if (st !== 'yenildi' && st !== 'dogus' && (M.pt -= dt) < 0) { M.pt = .7 + d.rnd() * .6; isik(d, '#cfa6ff', 1, .22, .4 + d.rnd() * .6); }
      /* uçarken vurulursa gökten yumuşak insin */
      var uc = d.ucusY || 0; if (M.son > .5 && uc < .05 && st !== 'saldiri' && st !== 'acik') M.dus = M.son; M.son = uc; if (M.dus > .01) { M.dus = max(0, M.dus - dt * 9); yy += M.dus; }
      y.bak(0, .05);
      if (st === 'uyari' || st === 'saldiri') {
        if (st === 'uyari' && q < COM) { var g = yum(0, .6, q / COM); ez = 1 - .36 * g; ax = -.10 * g; rz = sin(t * 44) * .03 * g; an = -.5 * g; kL = kR = -.5 * g; hiz = 20; y.hal('dur').kas(.9).agiz(.15).bak(0, .7); }
        else { var h = st === 'uyari' ? (q - COM) / (1 - COM) * UCUS : UCUS + (1 - UCUS) * q; ac = 1 - .55 * yum(.7, 1, h); ez = 1.24 - .20 * yum(0, .5, h) + .1 * yum(.8, 1, h); ax = .55 - .75 * h; hiz = 26; kL = kR = 1.9 + sin(t * 26) * .25; an = -.4; kan = 1; y.hal('sevinc').kas(.8).agiz(1); if (h > .35) y.mutlu(0).bak(0, -.9); }
      } else if (st === 'acik') { // bacaklar otta: gövde bir o yana bir bu yana çekiştirir
        var bit = yum(.86, .97, q), i = yum(0, .10, q); ot = i * (1 - bit); rz = sin(t * 7.5) * .30 * (1 - bit); ez = q < .10 ? .62 : 1 + (.12 + .10 * sin(t * 15)) * (1 - bit); yy += .10 * abs(sin(t * 7.5)) * (1 - bit) + sin(PI * bit) * .55; ac = .30 * abs(sin(t * 7.5)) * (1 - bit); ax = .12; hiz = 22; kL = 1.2 + sin(t * 15); kR = 1.2 - sin(t * 15); an = .35 * sin(t * 15); y.hal('saskin').bak(sin(t * 3.7) * .5, -.75);
      } else if (st === 'sersem') { rz = sin(t * 5) * .22; ax = cos(t * 5) * .16; ez = .92; an = .5; y.hal('sersem'); }
      else if (st === 'yenildi') { y.hal(d.puf === false ? 'saskin' : 'sevinc').kas(1); if (d.puf) { kR = 2.45 + sin(t * 17) * .5; kL = .5; rz = -.12 + sin(t * 8.5) * .08; ez = .97 + .06 * abs(sin(t * 9)); } else { kL = kR = 1.8; ac = .5; } }
      else if (st === 'dogus') { yy += -.9 * (1 - yum(0, .5, q)) + .5 * sin(PI * kis((q - .3) / .7, 0, 1)); ac = sin(PI * q) * .7; hiz = 40; y.hal('saskin'); }
      else { // minik sıçrayışlarla gezer; dururken merakla başını yana eğer
        var z = abs(sin(M.f)), kd = 1 - M.h; yy += z * .34 * M.h; ac = z * .62 * M.h; ez = 1 + (z - .5) * .26 * M.h + .025 * sin(M.f * 1.2) * kd; ax = .10 * M.h; rz = 0; bx = sin(M.f * .45) * .24 * kd; hiz = 30; kL = kR = .2 + z * .8 * M.h; kan = M.h * .6; y.hal('dur').bak(sin(M.f * .33) * .4 * kd, .1);
      }
      M.ax = yak(M.ax, ax, hiz, dt); M.y = M.dus > 0 ? yy : yak(M.y, yy, 34, dt); M.rz = yak(M.rz, rz, 18, dt); M.ac = yak(M.ac, ac, 26, dt); M.ot = yak(M.ot, ot, 18, dt);
      M.ev = (M.ev || 0) + ((ez - M.ez) * 420 - (M.ev || 0) * 19) * dt; M.ez = kis(M.ez + M.ev * dt, .5, 1.45); var w = 1 / Math.sqrt(M.ez), a = M.ac;
      p.kok.rotation.set(M.ax, 0, st === 'acik' ? 0 : M.rz); p.kok.position.y = .30 + M.y; p.govde.scale.set(w, M.ez, w); p.govde.rotation.z = st === 'acik' ? M.rz : 0;
      p.bas.rotation.set(-.10 + (st === 'uyari' && q < COM ? -.25 : 0) - M.ax * .4, 0, bx - M.rz * .5); var b = 1 / max(.6, M.ez); p.bas.scale.set(1 / w, b, 1 / w);
      p.antenL.rotation.set(an, 0, 0); p.antenR.rotation.set(an, 0, 0); var kn = kan * sin(M.f * 9 + t * 40) * .5 + kan * .45; p.kanatL.rotation.set(kn, -kn * .6, 0); p.kanatR.rotation.set(kn, kn * .6, 0);
      p.kolL.rotation.z = kL; p.kolR.rotation.z = -kR;
      /* arka bacak: a=0 katlı, 1 uzanmış; otta iken ayak yerde kalsın diye ikisi ters döner */
      var ce = min(0, M.ez - 1) * .5; p.butL.rotation.set(1.55 * a + ce, 0, 0); p.butR.rotation.set(1.55 * a + ce, 0, 0); p.incikL.rotation.set(-1.25 * a - ce, 0, 0); p.incikR.rotation.set(-1.25 * a - ce, 0, 0);
      var os = max(.001, M.ot); p.ot.scale.set(os, os * (1 + .12 * sin(t * 15)), os); p.ot.rotation.y = sin(t * 7.5) * .10; p.ot.position.y = -.02 - .1 * (1 - M.ot) - (d.ucusY || 0);
    },
    saldirilar: [{
      ad: 'zipla', menzil: [0, 6.4], uyari: .95, sure: .11, acik: 1.6, bekle: 2.0, kilit: COM, don: 9, isaret: { tur: 'daire', r: 1.2, hedefte: true }, ses: 'zipla',
      basla: function (d) { d.C.x = d.x; d.C.z = d.z; d.havada = false; },
      uyar: function (d, p, dt) {
        if (p < COM) { d.C.x = d.x; d.C.z = d.z; var dx = d.nisan.x - d.x, dz = d.nisan.z - d.z, u = Math.hypot(dx, dz) || 1; if (u > 6) { d.nisan.x = d.x + dx / u * 6; d.nisan.z = d.z + dz / u * 6; } golge(d, .35 * p / COM); return; }
        if (!d.havada) { d.havada = true; d.dokunulmaz = false; if (window.EFEKT) { P.x = d.x; P.y = d.y; P.z = d.z; EFEKT.toz(P, { boy: .6, n: 7, renk: '#ffe9b0' }); } SAVAS.ses('boing', { guc: .5, hiz: 1.25, ara: .08 }); }
        var h = (p - COM) / (1 - COM) * UCUS; kon(d, h); golge(d, .4 + .7 * h);
      },
      yap: function (d, p) {
        kon(d, UCUS + (1 - UCUS) * p); golge(d, 1.1); if (p < 1 || d.vurdu) return; d.vurdu = true; d.ucusY = 0; golge(d, 0);
        d.vurKutu({ bicim: { tur: 'daire', x: d.x, z: d.z, r: 1.2 }, guc: 1, itme: 3 }); P.x = d.x; P.y = d.y; P.z = d.z; if (window.EFEKT) { EFEKT.toz(P, { boy: .95, n: 9, renk: '#ffe9b0' }); if (EFEKT.yaprak) EFEKT.yaprak(P, { renk: '#ffd766', n: 7, boy: .7 }); } SAVAS.ses('vurYumusak', { guc: .6, hiz: .9 });
      },
      bitir: function (d) { golge(d, 0); d.havada = false; }
    }],
    dost: { hal: 'ziplar' }
  });
})();
