/* SAMANCIK (bozkir, yakın, orta) + küçüğü SAMANMİNİ. Sahibi: y_bozkir. Mavi iple bağlı, tepesinde gelincik açan saman topu.
   Saldırı: geri yaylanır, titrer → çizgi boyunca 7 u yuvarlanır → sırtüstü kalır, ayakları havada çırpınır, gözleri fırıl fırıl (zayıf an).
   Yenilince ipi çözülür: üç küçük samana dağılır (tek vuruşluk); küçükler dost olup el sallar. */
(function () {
  'use strict'; var ISG = null; if (!window.DUSMAN || !window.KUKLA) return;
  var S = SEKIL, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, max = Math.max, min = Math.min, kis = MV.kis, yum = MV.yum, yak = MV.yak, P = { x: 0, y: 0, z: 0 };
  function desen(H) { return 'if(id<.5){ float sa=gr(vec2(p.x*5.+p.y*3.,p.z*5.-p.y*4.)); vec2 sq=vec2(p.x*4.+sa*1.5,p.y*34.+p.z*15.+p.x*7.*sin(p.y*3.+1.)+sa*3.); float ss=gr(sq); c=mix(c,c*vec3(.78,.60,.52),smoothstep(.56,.66,ss)); c=mix(c,min(c*1.16+.05,1.),(1.-smoothstep(.28,.38,ss))*.8); }' +
    'float ms=smoothstep(' + (H * .62).toFixed(2) + ',.03,p.y+gr(vec2(p.x*3.+p.z*2.,p.y*2.-uBt))*' + (H * .26).toFixed(2) + '); c=mix(c,c*vec3(.70,.50,.90)+vec3(.13,.03,.42),uBuyu*ms*.85); vec2 pq=vec2(p.x*8.+p.z*6.,p.y*8.-uBt*1.4); float pr=step(.80,hs(floor(pq)))*(1.-ks(.20,length(fract(pq)-.5)))*(.5+.5*sin(uBt*7.+hs(floor(pq)+3.)*30.)); c=mix(c,vec3(.95,.82,1.),pr*uBuyu*.8);'; }
  /* saman tutamları: her tutam 4 çöp, yelpaze gibi açılır; yüzün önü boş */
  function copler(n, m, r, l, k) { var L = [], g = S.koni(.026 * k, l, { kes: 4, seg: 2, uc: .7, egri: .7 }), Y = new THREE.Vector3(0, 1, 0), i, j, v, w, y, a, q, b, t1 = new THREE.Vector3(), t2 = new THREE.Vector3(); for (i = 0; i < n; i++) { y = 1 - 2 * (i + .5) / n; a = i * 2.39996 + .5; q = Math.sqrt(1 - y * y); v = new THREE.Vector3(cos(a) * q, y, sin(a) * q); if (v.z > .30 && abs(v.x) < .86 || v.y > .72 || v.y < -.62) continue; t1.set(-v.z, .3, v.x).normalize(); t2.crossVectors(v, t1);
    for (j = 0; j < 4; j++) { b = (j / 3 - .5) * 1.5; w = v.clone().multiplyScalar(.85).addScaledVector(t1, sin(b + i) * .75).addScaledVector(t2, cos(b * 2 + i) * .45 + b * .4).normalize(); q = 1 + .3 * sin(i * 5.3 + j * 2.1); L.push({ g: g, M: new THREE.Matrix4().compose(new THREE.Vector3(m[0] + v.x * r[0] * .92, m[1] + v.y * r[1] * .92, m[2] + v.z * r[2] * .92), new THREE.Quaternion().setFromUnitVectors(Y, w), new THREE.Vector3(q, q, q)), renk: j % 2 ? ['#e8a23c', '#ffe89a'] : ['#d98a34', '#fff3bd'], tur: 'boya', cizgi: .6 }); } } return L; }
  function gelincik(x, y, z, s) { var L = [{ g: S.boru([[x, y - .10 * s, z], [x + .02 * s, y + .08 * s, z], [x + .01 * s, y + .20 * s, z + .02 * s]], .026 * s, .024 * s, { kes: 5, seg: 3 }), renk: '#4fa06a', cizgi: .7 }], i, a, R = .12 * s; for (i = 0; i < 5; i++) { a = i / 5 * 2 * PI; L.push({ g: S.top(.098 * s, { seg: 8, y: .55 }), konum: [x + sin(a) * R, y + .27 * s + cos(a) * R * .8, z + .03 * s - cos(a) * R * .6], donme: [.93, 0, 0], renk: i % 2 ? '#ff6a4a' : '#ff8262', tur: 'parlak', cizgi: .8 }); } L.push({ g: S.top(.066 * s, { seg: 7 }), konum: [x, y + .30 * s, z + .075 * s], renk: '#ffd84a', tur: 'parlak', cizgi: .6 }); return L; }
  var M0 = [0, .70, 0], R0 = [.63, .60, .60];
  function buyuk() {
    return [
      { ad: 'kok', mil: M0 },
      { ad: 'govde', ust: 'kok', mil: M0, g: [{ tur: 'boya', g: S.hamur([{ top: M0, r: R0, renk: '#ffcb5c' }, { top: [.34, .92, -.20], r: .34, renk: '#ffdb7a' }, { top: [-.36, .52, -.18], r: .34, renk: '#f7b34e' }, { top: [0, .98, -.08], r: [.40, .30, .36], renk: '#ffe48e' }, { boya: [0, .74, .56], r: [.43, .34, .30], renk: '#fff3cf', sert: .75 }], { k: .16, n: 13, gecis: .8, golge: .6 }) }].concat(copler(28, M0, R0, .27, 1)) },
      { ad: 'ip', ust: 'govde', mil: [0, .70, -.14], g: [{ g: S.halka(.625, .042, { kes: 6, seg: 26 }), konum: [0, .71, -.16], renk: '#5b86e0', tur: 'kumas', cizgi: .8 }, { g: S.top(.15, { seg: 8, y: .62, z: .5 }), konum: [.60, 1.03, -.13], donme: [0, 0, 1.0], renk: '#7fa6f5', tur: 'kumas', cizgi: .8 }, { g: S.top(.15, { seg: 8, y: .62, z: .5 }), konum: [.42, 1.24, -.13], donme: [0, 0, .5], renk: '#7fa6f5', tur: 'kumas', cizgi: .8 }, { g: S.top(.075, { seg: 7 }), konum: [.49, 1.13, -.10], renk: '#4a72cc', tur: 'kumas', cizgi: .7 }] },
      { ad: 'cicek', ust: 'govde', mil: [-.16, 1.26, .02], yay: { uc: [0, .3, 0], sert: 70, sonum: 5, guc: 1.3, sallan: .07 }, g: gelincik(-.16, 1.26, .02, 1.25) },
      { ad: 'kol', cift: true, ust: 'govde', mil: [.56, .66, .20], yay: { uc: [.2, -.1, .05], sert: 80, guc: 1.1 }, g: { tur: 'boya', g: S.hamur([{ kap: [[.55, .66, .20], [.72, .56, .28]], r0: .075, r1: .075, renk: '#e8a23c' }, { top: [.76, .53, .31], r: .115, renk: '#ffe9b0' }], { k: .06, n: 6 }) } },
      { ad: 'ayak', cift: true, ust: 'govde', mil: [.24, .22, .10], g: { tur: 'boya', g: S.hamur([{ kap: [[.24, .24, .08], [.25, .11, .10]], r0: .10, r1: .10, renk: '#d98a4a' }, { top: [.25, .085, .19], r: [.145, .085, .20], renk: '#a86a4e' }], { k: .08, n: 7 }) } }
    ];
  }
  var m0 = [0, .36, 0], r0 = [.31, .30, .30];
  function kucuk() {
    return [
      { ad: 'kok', mil: m0 },
      { ad: 'govde', ust: 'kok', mil: m0, g: [{ tur: 'boya', g: S.hamur([{ top: m0, r: r0, renk: '#ffd068' }, { top: [0, .50, -.04], r: [.20, .17, .19], renk: '#ffe08a' }, { boya: [0, .38, .28], r: [.24, .19, .16], renk: '#fff3cf', sert: .75 }], { k: .1, n: 8, gecis: .8, golge: .5 }) }].concat(copler(11, m0, r0, .15, .70)) },
      { ad: 'cicek', ust: 'govde', mil: [0, .64, 0], yay: { uc: [0, .2, 0], sert: 60, sonum: 4, guc: 1.5, sallan: .1 }, g: gelincik(0, .64, 0, .62) },
      { ad: 'kol', cift: true, ust: 'govde', mil: [.27, .36, .10], g: { g: S.top(.075, { seg: 7, x: 1.5 }), konum: [.35, .34, .12], donme: [0, 0, -.4], renk: '#ffe9b0', tur: 'boya', cizgi: .8 } },
      { ad: 'ayak', cift: true, ust: 'govde', mil: [.12, .12, .05], g: { g: S.top(.085, { seg: 7, y: .65, z: 1.4 }), konum: [.13, .055, .09], renk: '#a86a4e', tur: 'boya', cizgi: .8 } }
    ];
  }
  function efekt(d, ad, o, y) { if (!window.EFEKT || !EFEKT[ad]) return; P.x = d.x; P.y = d.y + (y || 0); P.z = d.z; EFEKT[ad](P, o); }
  /* ikisinin ortak canlandırması; o: {y0 merkez yüksekliği, r yuvarlanma yarıçapı, boy yuvarlanış boyu, tur: dönüş toplamı} */
  function canlan(d, dt, o) {
    var M = d.M, k = d.kk, p = k.p, y = k.yuz, st = d.durum, q = d.p || 0, t = d.t || 0, hz = kis(d.hizO || 0, 0, 1.2), ax = 0, yy = 0, ez = 1, rz = 0, hiz = 14, aL = 0, aR = 0, kL = .1, kR = .1, ay = 1, mini = o.mini;
    M.h = yak(M.h, hz, 9, dt); M.f += dt * (2.2 + (mini ? 13 : 7.5) * M.h); k.u.uBt.value = (k.u.uBt.value + dt * .5) % 50; k.u.uBuyu.value = yak(k.u.uBuyu.value, st === 'yenildi' ? 0 : 1, 7, dt);
    if (st !== 'yenildi' && st !== 'dogus' && (M.pt -= dt) < 0) { M.pt = .7 + d.rnd() * .6; efekt(d, 'kivilcim', { renk: '#cfa6ff', n: 1, boy: mini ? .16 : .24 }, d.rnd() * o.y0 * 2); }
    y.bak(0, .05);
    if (st === 'uyari') { // geri yaylanır, yerinde çalkalanır, bırakılmaya hazır
      var g = yum(0, .4, q), e = yum(.86, 1, q); ax = -.62 * g + .5 * e; ez = 1 - .20 * g + .10 * sin(t * 24) * g; rz = sin(t * 34) * .045 * g; yy = .05 * abs(sin(t * 17)) * g; aL = sin(t * 26) * .8 * g; aR = -aL; kL = kR = .9 * g + sin(t * 26) * .25 * g; hiz = 18; M.don = 0; y.hal('mutlu').kas(1).agiz(.35 + .4 * g);
    } else if (st === 'saldiri') { M.don = o.tur * (1 - Math.pow(1 - q, 1.35)); ax = M.don; ez = 1.03; yy = abs(sin(q * PI * 3)) * .13 * (1 - q); ay = .35; kL = kR = 2.2; hiz = 90; y.hal('sevinc').agiz(1).mutlu(0); }
    else if (st === 'acik') { // sırtüstü: ayaklar havada, gözler fırıl fırıl; sonunda sallanıp "hop" diye doğrulur
      var c = yum(.80, .96, q); ax = o.tur + (2 * PI * o.kat - o.tur) * c + sin(t * 5.5) * .14 * (1 - c); rz = sin(t * 4.2) * .20 * (1 - c); yy = sin(PI * c) * .45; ez = 1 + .05 * sin(t * 13) * (1 - c); aL = sin(t * 15) * .95 * (1 - c); aR = -aL; ay = 1 + .35 * (1 - c); kL = 1.1 + sin(t * 11) * .6; kR = 1.1 - sin(t * 11) * .6; hiz = c > 0 ? 60 : 26; if (c > .5) y.hal('saskin'); else y.hal('sersem');
    } else if (st === 'sersem') { rz = sin(t * 5) * .24; ax = -.22 + cos(t * 5) * .10; /* yüzü yukarı: alnı gözünü örtüp çatık göstermesin */ ez = .93; kL = kR = .5; y.hal('sersem'); }
    else if (st === 'yenildi') { y.hal(d.puf === false ? 'saskin' : 'sevinc').kas(1); if (d.puf) { kR = 2.3 + sin(t * 17) * .55; kL = .4; rz = -.12 + sin(t * 8.5) * .09; ez = .97 + .07 * abs(sin(t * 9)); } else kL = kR = 1.8; }
    else if (st === 'dogus') { yy = mini ? .75 * sin(PI * min(1, q * 1.15)) : -1.1 * (1 - yum(0, .5, q)) + .3 * sin(PI * kis((q - .35) / .65, 0, 1)); ax = mini ? 2 * PI * (yum(0, .85, q) - 1) : 0; if (mini && q < .06) M.ax = ax; kL = kR = 1.6; hiz = 44; y.hal(mini ? 'mutlu' : 'saskin'); }
    else { var s = sin(M.f), z = abs(s), kd = 1 - M.h; yy = z * (mini ? .16 : .10) * M.h; rz = s * (.17 * M.h + .05 * kd); ez = 1 + (z - .5) * .12 * M.h + .025 * sin(M.f * 1.3) * kd; ax = .10 * M.h; aL = cos(M.f) * .8 * M.h; aR = -aL; kL = kR = .15 + .5 * z * M.h; hiz = 24; y.hal('dur').bak(sin(M.f * .33) * .4 * kd, .1); }
    if (st !== 'saldiri' && st !== 'acik' && M.ax > PI) M.ax -= 2 * PI * Math.round(M.ax / (2 * PI));
    M.ax = yak(M.ax, ax, hiz, dt); M.y = yak(M.y, yy, 32, dt); M.rz = yak(M.rz, rz, 18, dt); M.ay = yak(M.ay, ay, 20, dt); M.ev += ((ez - M.ez) * 380 - M.ev * 16) * dt; M.ez = kis(M.ez + M.ev * dt, .55, 1.4); var w = 1 / Math.sqrt(M.ez), al = st === 'saldiri' || st === 'acik' ? 1 : 0;
    M.al = yak(M.al, al, 20, dt); p.kok.position.y = o.y0 * (1 - M.al) + o.r * M.al + M.y - (1 - M.ez) * o.r * .8; p.kok.scale.set(w, M.ez, w); p.kok.rotation.set(0, 0, M.rz); p.govde.rotation.set(M.ax, 0, 0);
    p.ayakL.rotation.set(aL, 0, 0); p.ayakR.rotation.set(aR, 0, 0); p.ayakL.scale.setScalar(M.ay); p.ayakR.scale.setScalar(M.ay); p.kolL.rotation.z = kL; p.kolR.rotation.z = -kR;
  }
  function basla(d) { d.kk.sifirla(); d.kk.grup.visible = true; d.kk.grup.scale.setScalar(1); d.M = { f: d.rnd() * 6, ax: 0, y: 0, ez: 1, ev: 0, rz: 0, h: 0, ay: 1, al: 0, don: 0, pt: d.rnd() }; d.kk.u.uBuyu.value = 1; }
  function yuvarlan(boy, sure, r) { return function (d, p, dt) { // hızlı başlar, yavaşlar; duvara değince durur, değen ilk kişiye bir kez
    if (d.ilk) d.yolG = 0; var e = 1 - Math.pow(1 - p, 1.35), u = (e - d.yolG) * boy; d.yolG = e; if (!d.carpti) { d.x += sin(d.yon) * u; d.z += cos(d.yon) * u; if (SAVAS.it(d, d.r * .8) && u > .05) { d.carpti = true; efekt(d, 'yaprak', { renk: '#ffd766', n: 6, boy: .7 }, .5); SAVAS.ses('vurYumusak', { guc: .6 }); } }
    if ((d.tozT = (d.tozT || 0) - dt) < 0) { d.tozT = .09; efekt(d, 'yaprak', { renk: '#ffd766', n: 1, boy: r }, r * .6); efekt(d, 'toz', { boy: r * .7, n: 2, renk: '#ffe9b0' }, .05); }
    if (!d.vurdu && p < .92 && d.vurKutu({ bicim: { tur: 'daire', x: d.x, z: d.z, r: r }, guc: 1, itme: 3 }) > 0) d.vurdu = true;
  }; }
  function kuk(ad, parcalar, H, yuz) { return KUKLA.kur({ ad: ad, kontur: 3, u: { uBuyu: { value: 1 }, uBt: { value: 0 } }, desen: desen(H), parcalar: parcalar, yuz: yuz }); }
  var YTUR = 1.82;   // 1¾ turdan az fazla → sırtüstü, yüzü yukarı ve bize dönük kalır
  var OB = { y0: .70, r: .64, tur: YTUR * 2 * PI, kat: 2 }, OK = { y0: .36, r: .32, tur: YTUR * 2 * PI, kat: 2, mini: true };

  DUSMAN.tanim('samanmini', {
    can: 5, hiz: 2.9, r: .36, boy: .72, agir: 0, sinif: 'yakin', mesafe: 1.7, puan: 1, renkVur: '#ffe9a0', renkPuf: '#c9a4ff', dost: { hal: 'ziplar' },
    kur: function (d) { d.kk = kuk('dus_samanmini', kucuk, .72, { ust: 'govde', goz: [[.108, .420, .255], .105], egim: .54, acik: .22, tur: 'saf', iris: '#8a4a22', irisBoy: .76, ten: '#fff0c2', kas: false, ag: [0, .325, .30], agEn: .062, gulus: .7, yanak: [[.19, .33, .24], .06] }); d.grup.add(d.kk.grup); },
    basla: basla, canlan: function (d, dt) { canlan(d, dt, OK); d.kk.grup.scale.setScalar(yak(d.kk.grup.scale.x, d.durum === 'yenildi' && d.puf ? 1.55 : 1, 10, dt)); /* dost hâli küçücük kalmasın, el salladığı görünsün */ },
    saldirilar: [{ ad: 'takla', menzil: [0, 2.8], uyari: .8, sure: .5, acik: 1.5, bekle: 2.2, isaret: { tur: 'cizgi', boy: 3, en: .75 }, ses: 'zipla', basla: function (d) { d.carpti = false; }, yap: yuvarlan(2.7, .5, .38) }]
  });
  DUSMAN.tanim('samancik', {
    can: 60, hiz: 2, r: .68, boy: 1.65, agir: .4, sinif: 'yakin', mesafe: 2.6, puan: 2, renkVur: '#ffe9a0', renkPuf: '#c9a4ff', dost: { hal: 'ziplar' },
    kur: function (d) { d.kk = kuk('dus_samancik', buyuk, 1.4, { ust: 'govde', goz: [[.195, .825, .515], .185], egim: .54, acik: .22, tur: 'saf', iris: '#8a4a22', irisBoy: .76, ten: '#fff0c2', kas: false, ag: [0, .625, .60], agEn: .115, gulus: .7, yanak: [[.36, .64, .47], .11] }); d.grup.add(d.kk.grup); },
    /* perde altında küçükler de hazırlanır ki dağılınca takılma olmasın */
    isit: function () { if (DUSMAN.hazir) DUSMAN.hazir('samanmini', 3); if (!ISG) { ISG = new THREE.Group(); ISG.add(kuk('dus_samanmini', kucuk, .72, null).grup); } return [ISG]; },   // tek örnek: her açılışta yenisi yapılınca kemik görseli birikiyordu
    basla: basla, canlan: function (d, dt) { canlan(d, dt, OB); },
    yenildi: function (d) { // ip çözülür: saman bulutu, içinden üç küçük fırlar
      d.kk.grup.visible = false; d.r = .02; efekt(d, 'yaprak', { renk: '#ffd766', n: 16, boy: 1.2 }, .7); efekt(d, 'toz', { renk: '#ffe9b0', n: 12, boy: 1.2 }, .5); efekt(d, 'kivilcim', { renk: '#cfa6ff', n: 8, boy: .8 }, .9); SAVAS.ses('puf', { guc: .8, hiz: 1.25 });
      var b = window.BOLUM && BOLUM.simdi && BOLUM.simdi.cagir ? BOLUM.simdi : DUSMAN, a0 = d.ucusYon || 0;
      for (var i = 0; i < 3; i++) { var a = a0 + (i - 1) * 2.09, m = b.cagir('samanmini', d.x + sin(a) * .7, d.z + cos(a) * .7, { uyanik: true }); if (m) { m.ix = sin(a) * 6.5; m.iz = cos(a) * 6.5; m.kosT = 1 + i * .5; } }
    },
    saldirilar: [{ ad: 'yuvarlan', menzil: [0, 6.5], uyari: 1, sure: .95, acik: 1.8, bekle: 2.4, isaret: { tur: 'cizgi', boy: 7, en: 1.35 }, ses: 'uyari', basla: function (d) { d.carpti = false; }, yap: yuvarlan(7, .95, .72) }]
  });
})();
