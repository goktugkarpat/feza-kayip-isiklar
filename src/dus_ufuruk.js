/* ÜFÜRÜK, "Üfürükçü" (bulut diyarı; yakın, orta). Sahibi: y_bulut.
   Yanakları balon gibi şişen yuvarlak rüzgâr kuşu. Derin nefes alır, önündeki 80 derecelik yaya (r 4,5) uzun uzun üfler ve iter; yavaş döner, arkasına dolaşılır.
   Nefesi bitince balon gibi söner, yere yapışır: zayıf anı. Üflerken arkadan vurulursa hemen söner. Rüzgâr kıvrımları aynı ağın kemikleridir (ek çizim yok). */
(function () {
  'use strict'; if (!window.DUSMAN || !window.KUKLA) return;
  var S = window.SEKIL, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, max = Math.max, min = Math.min, kis = MV.kis, yum = MV.yum, yak = MV.yak;
  var ACI = 80 * PI / 180, UZ = 4.5, SURE = 1.5, NR = 7, P = { x: 0, y: 0, z: 0 }, B = { tur: 'yay', x: 0, z: 0, yon: 0, r: UZ, aci: ACI }, PF = { boy: .55, renk: '#ffffff' }, S1 = { guc: .7, hiz: 1.2 }, S2 = { guc: .7, hiz: .75 };
  var SIS = 'if(id<1.5||id>9.5&&id<10.5){ float bs=smoothstep(.84,.16,p.y+gr(vec2(p.x*3.+p.z*2.,p.y*2.-uBt))*.34); c=mix(c,c*vec3(.74,.55,.98)+vec3(.06,.0,.11),uBuyu*bs*.80);' +
    ' vec2 sq=vec2(p.x*6.+p.z*3.,p.y*6.-uBt*.5), sh=floor(sq); float tw=max(0.,sin(uBt*5.+hs(sh)*40.)); c=mix(c,R(238,200,255),uBuyu*step(.68,hs(sh+2.))*tw*(1.-smoothstep(.06,.24,length(fract(sq)-.5)))*.9); }';
  function tuy(en, boy, kiv, konum, donme, renk) { return { g: S.yaprak(en, boy, kiv, { seg: 4, kes: 5, kalin: .22, uc: 1 }), konum: konum, donme: donme, renk: renk, tur: 'yaprak', cizgi: .85 }; }
  function kivrim(yan) { // rüzgâr kıvrımı: uzun kuyruk + bukle; +z'ye akar
    var L = [[0, 0, -.62], [.05 * yan, .02, -.25], [0, .03, .10], [.10 * yan, .05, .34], [.30 * yan, .06, .36], [.36 * yan, .06, .17], [.22 * yan, .06, .10], [.17 * yan, .06, .20]]; return [{ g: S.boru(L, .115, .075, { kes: 4, seg: 9, uc: .3 }), renk: '#8fd6f5', tur: 'isik', cizgi: 0 }, { g: S.boru(L, .062, .036, { kes: 4, seg: 9, uc: .3 }), konum: [0, .085, 0], renk: '#ffffff', tur: 'isik', cizgi: 0 }];
  }
  /* gövdenin çevresinde dolanan mor sis pırıltıları (kendi kemikleri; yenilince söner) */
  function pirilti(i) { var g = S.top(.045, { seg: 6 }); return { ad: 'm' + i, mil: [0, 0, 0], g: [{ g: g, olcek: .7, renk: '#f3dcff', tur: 'isik', cizgi: 0 }, { g: S.top(.045, { seg: 5 }), olcek: [.34, 2.3, .34], renk: '#b07cff', tur: 'isik', cizgi: 0 }, { g: S.top(.045, { seg: 5 }), olcek: [2.3, .34, .34], renk: '#b07cff', tur: 'isik', cizgi: 0 }] }; }
  function parcalar() {
    var T1 = '#22b8a8', T2 = '#4fd9c4', SA = '#ffd24a', L = [
      { ad: 'kok', mil: [0, .10, 0] },
      { ad: 'govde', ust: 'kok', mil: [0, .14, 0], g: [{ tur: 'boya', g: S.hamur([
        { top: [0, .60, 0], r: [.47, .46, .43], renk: T1 }, { top: [0, .88, .04], r: [.37, .30, .34], renk: T2 }, { boya: [0, .42, .34], r: [.36, .34, .30], renk: '#fff3d8', sert: .5 }, { boya: [0, .93, .32], r: [.40, .20, .22], renk: '#fff3d8', sert: .5 }], { k: .16, n: 14, gecis: .7, golge: .6 }) }] },
      { ad: 'tepelik', ust: 'govde', mil: [0, 1.12, -.02], yay: { uc: [0, .35, -.1], sert: 70, sonum: 4.5, guc: 1.5, sallan: .05 }, g: [tuy(.20, .46, -1.1, [0, 1.09, .02], [-.10, 0, 0], ['#ff8a5a', SA]), tuy(.17, .36, -1.1, [.07, 1.08, 0], [-.12, 0, -.62], ['#ff8a5a', SA]), tuy(.17, .36, -1.1, [-.07, 1.08, 0], [-.12, 0, .62], ['#ff8a5a', SA])] },
      { ad: 'yanak', cift: true, ust: 'govde', mil: [.20, .70, .27], g: { g: S.top(.185, { seg: 11, y: .92 }), konum: [.235, .69, .30], renk: ['#ff7fa0', '#ffb0bd'], tur: 'parlak', cizgi: .9 } },
      { ad: 'gaga', ust: 'govde', mil: [0, .72, .36], g: [
        { g: S.tombul([[.09, 0], [.085, .06], [.095, .12], [.135, .17], [.125, .20], [.085, .185]], 11, { keskin: true }), konum: [0, .72, .37], donme: [PI / 2, 0, 0], renk: ['#ff9a2e', SA], tur: 'parlak', cizgi: .9 }, { g: S.top(.092, { seg: 9, z: .35 }), konum: [0, .72, .545], renk: '#a83a5a', tur: 'duz', cizgi: 0 }] },
      { ad: 'kanat', cift: true, ust: 'govde', mil: [.40, .72, -.04], yay: { uc: [.4, -.1, 0], sert: 90, sonum: 7, guc: 1.1 }, g: [tuy(.34, .56, .5, [.40, .74, -.02], [.1, .3, -2.35], [T1, '#8ff0dc']), tuy(.24, .42, .5, [.42, .70, .05], [.1, .3, -2.65], [SA, '#fff0b0'])] },
      { ad: 'kuyruk', ust: 'govde', mil: [0, .48, -.38], yay: { uc: [0, .2, -.35], sert: 70, sonum: 5, guc: 1.3 }, g: [-1, 0, 1].map(function (i) { return tuy(.22, .52 - abs(i) * .08, -.7, [i * .06, .46, -.36], [-1.0, 0, -i * .55], i ? [T1, '#8ff0dc'] : ['#ff8a5a', SA]); }) },
      { ad: 'ayak', cift: true, ust: 'kok', mil: [.17, .16, .04], g: [{ g: S.boru([[.17, .24, .02], [.17, .06, .03]], .045, .04, { kes: 5, seg: 2 }), renk: '#ff9a2e', cizgi: .7 }, { tur: 'parlak', g: S.hamur([{ top: [.17, .06, .10], r: [.115, .06, .15], renk: '#ffa838' }, { top: [.115, .055, .21], r: .055, renk: '#ffb84a' }, { top: [.225, .055, .21], r: .055, renk: '#ffb84a' }], { k: .04, n: 9, golge: .3 }) }] }];
    for (var j = 0; j < 4; j++) L.push(pirilti(j)); for (var i = 0; i < NR; i++) L.push({ ad: 'r' + i, mil: [0, 0, 0], g: kivrim(i % 2 ? 1 : -1) }); return L;
  }
  function sondur(d) { var m = DUSMAN.MOTOR; if (m.isaretBitir) m.isaretBitir(d); if (m.acik) m.acik(d, 1.8); }
  DUSMAN.tanim('ufuruk', {
    can: 55, hiz: 2.0, r: .62, boy: 1.6, agir: .35, sinif: 'yakin', mesafe: 2.2, puan: 1, renkVur: '#c8fff0', renkPuf: '#c9a2ff',
    kur: function (d) {
      d.kk = KUKLA.kur({ ad: 'dus_ufuruk', kontur: 3, isl: .25, u: { uBuyu: { value: 1 }, uBt: { value: 0 } }, desen: SIS, parcalar: parcalar,
        yuz: { ust: 'govde', goz: [[.165, .985, .315], .165], egim: .42, acik: .24, tur: 'yuvarlak', iris: '#8a4ad8', irisBoy: .72, ten: '#52d8c4', kasRenk: '#0f7f78', kasKalin: .65, kasEn: .6 } });
      d.grup.add(d.kk.grup);
    },
    basla: function (d) { d.kk.sifirla(); d.M = { f: d.rnd() * 6, h: 0, sx: 1, sy: 1, v: 0, y: 0, ax: 0, rz: 0, ya: 1, ga: 1, ka: 0, pf: 0 }; d.bir = d.bir || new Set(); d.kk.u.uBuyu.value = 1; },
    /* üflerken ya da şişerken arkasından vurulunca havası hemen kaçar */
    vuruldu: function (d, o) { d.M.v -= 2.5; if (o.yoldas || !(d.durum === 'saldiri' || d.durum === 'uyari' && d.p > .3) || cos((o.yon || 0) - d.yon) < .45) return; o.zayif = true; sondur(d); d.M.pf = 1; },
    saldirilar: [{
      ad: 'ufle', menzil: [0, 4.2], uyari: 1.05, sure: SURE, acik: 1.8, bekle: 2.4, isaret: { tur: 'yay', r: UZ, aci: ACI }, don: 3.4, kilit: .66, ses: 'nefes',
      basla: function (d) { d.bir.clear(); },
      yap: function (d, p, dt) {
        if (d.ilk) { SAVAS.ses('ruzgar', S1); d.M.pf = 0; } if (p > .92) return; DUSMAN.MOTOR.don(d, d.hedef.yon, .75, dt); B.x = d.x; B.z = d.z; B.yon = d.yon; B.r = min(UZ * (d.olcek > 1 ? 1.2 : 1), 1.2 + p * SURE * 11);
        SAVAS.vur({ kaynak: d, takim: 'dusman', bicim: B, guc: 1, itme: 1.1, bir: d.bir });
        var O = window.OYUNCU; if (O && O.durum !== 'sahne' && O.durum !== 'tasin' && O.durum !== 'dusuk' && O.can > 0 && SAVAS.icinde && SAVAS.icinde(B, O, -.1)) { var k = 4.0 * (1 - .10 * d.hedef.uzaklik) * dt; O.x += sin(d.yon) * k; O.z += cos(d.yon) * k; } // rüzgâr sürekli iter
      },
      acikta: function (d, p) { if (d.t > 0 && d.M.pf < 2) { d.M.pf = 2; SAVAS.ses('puf', S2); if (window.EFEKT) { P.x = d.x; P.y = (d.y || 0) + .3; P.z = d.z; EFEKT.puf(P, PF); } } },
      bitir: function (d) { d.M.pf = 0; }
    }],
    canlan: function (d, dt) {
      var M = d.M, p = d.kk.p, y = d.kk.yuz, u = d.kk.u, h = d.durum, q = d.p || 0, t = d.t || 0, hz = kis(d.hizO || 0, 0, 1.2), sx = 1, sy = 1, yy = 0, ax = 0, rz = 0, ya = 1, ga = .85, ka = 0, kf = 0, ay = 0, by = 0, yan = 0, ruz = 0, sert = 14, k;
      M.h = yak(M.h, hz, 9, dt); M.pt = (M.pt || 0) + dt; M.f += dt * (2.4 + 8 * M.h); u.uBt.value = (u.uBt.value + dt * .5) % 50; u.uBuyu.value = yak(u.uBuyu.value, h === 'yenildi' ? 0 : 1, 7, dt); var s = sin(M.f), z = abs(s); y.bak(0, 0);
      if (h === 'uyari') { // derin nefes: gövde ve yanaklar balon gibi şişer, parmak ucuna kalkar, geriye yaslanır
        k = yum(0, .85, q); sx = 1 + .26 * k; sy = 1 + .20 * k; ya = 1 + 1.15 * k; ga = .7; ax = -.30 * k; yy = .10 * k; rz = sin(t * 32) * .03 * k; ka = .55 + 1.0 * k; y.hal('dur').kas(1).saskin(.35 * k).bak(0, .15);
        ruz = -q; }
      else if (h === 'saldiri') { k = 1 - q; sx = 1.02 + .22 * k; sy = .92 + .22 * k; ya = 1.05 + 1.05 * k + .10 * sin(t * 40); ga = 1.75 + .12 * sin(t * 36); ax = .24; yy = .03; ka = -.55 + .12 * sin(t * 26); sert = 26; y.hal('dur').mutlu(1); ruz = 1; }
      else if (h === 'acik') { // balonu söndü: yere yapışır, kanatları iki yana serilir, soluk soluğa
        k = yum(.82, 1, q); var n = sin(t * 9) * (1 - k); sx = 1.24 - .24 * k; sy = .56 + .44 * k + .035 * n; ya = .62 + .38 * k; ga = .9 + .12 * n; ax = -.34 * (1 - k); yy = -.10 * (1 - k) + sin(PI * k) * .25; rz = sin(t * 2.6) * .09 * (1 - k); ka = .25; yan = 1 - k; sert = t < .25 ? 11 : 16; y.hal('yorgun').gulus(0).bak(sin(t * 3) * .25, .1); }
      else if (h === 'sersem' && d.sersemSn > .4) { rz = sin(t * 6) * .20; ax = cos(t * 6) * .14; ya = .85; ka = .5; y.hal('sersem'); }
      else if (h === 'yenildi') { if (d.puf === false) { y.hal('saskin'); ka = 1.4; } else { yy = .02; sy = 1 + .06 * sin(t * 18); rz = sin(t * 9) * .10; ya = 1.1; y.hal('sevinc').kas(1); } }
      else if (h === 'dogus') { sy = 1 + .22 * sin(q * 10) * (1 - q); ka = 1.1 * (1 - q); y.hal('saskin'); }
      else { yy = z * .13 * M.h; rz = s * (.15 * M.h + .03 * (1 - M.h)); sy = 1 + (z - .5) * .12 * M.h + .02 * s; ax = .10 * M.h; ay = cos(M.f) * .8 * M.h; by = -ay; ka = .16 * M.h * abs(cos(M.f)); kf = sin(M.f * .3); ya = 1 + (kf > .8 ? (kf - .8) * 1.6 : 0); y.hal('dur').kas(.5).bak(sin(M.f * .4) * .4 * (1 - M.h), 0); } // paytak; arada yanağını şişirip deniyor
      M.sx = yak(M.sx, sx, sert, dt); M.v += ((sy - M.sy) * 330 - M.v * 15) * dt; M.sy = kis(M.sy + M.v * dt, .30, 1.6); M.y = yak(M.y, yy, 18, dt); M.ax = yak(M.ax, ax, sert, dt); M.rz = yak(M.rz, rz, 20, dt); M.ya = yak(M.ya, ya, sert, dt); M.ga = yak(M.ga, ga, 24, dt); M.ka = yak(M.ka, ka, 18, dt);
      p.kok.position.y = .10 + M.y; p.kok.rotation.z = M.rz; p.govde.rotation.set(M.ax - .14, 0, 0); p.govde.scale.set(M.sx, M.sy, M.sx); p.govde.position.y = p.govde.userData.ilk.y - .10 * yan;
      p.yanakL.scale.setScalar(M.ya); p.yanakR.scale.setScalar(M.ya); p.gaga.scale.set(M.ga, M.ga, .75 + .25 * M.ga + .28 * (M.ya - 1)); p.gaga.position.z = p.gaga.userData.ilk.z + .16 * max(0, M.ya - 1);
      if (h === 'yenildi' && d.puf !== false) { p.kanatL.rotation.set(0, 0, 2.1 + .50 * sin(t * 15)); p.kanatR.rotation.set(0, 0, -.25); } else { p.kanatL.rotation.set(0, 0, M.ka + yan * .55); p.kanatR.rotation.set(0, 0, -M.ka - yan * .55); }
      p.ayakL.rotation.set(ay - yan * 1.2, yan * .5, 0); p.ayakR.rotation.set(by - yan * 1.2, -yan * .5, 0); p.tepelik.rotation.x = h === 'saldiri' ? -.55 + .1 * sin(t * 30) : yan ? .5 * yan : 0;
      for (var i = 0; i < NR; i++) { // rüzgâr kıvrımları: nefes alırken içeri, üflerken dışarı akar
        var r = p['r' + i], a = (i / (NR - 1) - .5) * ACI * .86, v, w = 0; if (ruz > 0) { v = (t * 2.3 + i * .39) % 1; if (t * 2.3 + i * .39 > .39 * i + v + .001 || t > .05) w = sin(PI * min(1, v * 1.04)) * min(1, t * 9) * min(1, (1 - q) * 9); w *= .85 + 1.15 * v; v = .75 + 3.5 * v; } else if (ruz < 0) { v = 1 - (t * 1.7 + i * .39) % 1; w = .62 * sin(PI * v) * min(1, t * 6) * min(1, (1 - q) * 5); v = .7 + 1.9 * v; } else { r.scale.setScalar(.001); r.position.set(0, .5, 0); continue; }
        r.position.set(sin(a) * v, .62 - .07 * v + .14 * sin(i * 2.4), cos(a) * v); r.rotation.set(0, a + (ruz < 0 ? PI : 0), 0); r.scale.setScalar(max(.001, w));
      }
      for (var m = 0; m < 4; m++) { var pm = p['m' + m], am2 = M.pt * (.7 + .12 * m) + m * 1.57, bm = u.uBuyu.value * (.55 + .45 * sin(M.pt * 3 + m * 2.1)); pm.position.set(cos(am2) * .78, .30 + .55 * ((m * .37 + M.pt * .16) % 1) + .1 * m, sin(am2) * .78); pm.rotation.y = -d.yon; pm.scale.setScalar(max(.001, bm * 1.5)); }
    },
    dost: { hal: 'ziplar' }, el: function () { } /* el sallama canlan() içinde */
  });
})();
