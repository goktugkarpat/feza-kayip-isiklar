/* İÇİÇE TAŞ (dagalti, yakın, orta). Oyma taştan iç içe bebek. Hoplaya hoplaya gelir, çömelir ve işaretin üstüne zıplar; ıskalarsa hacıyatmaz gibi devrilip yuvarlanır: zayıf anı.
   Sisi dağıldıkça kabuğu ikiye ayrılır, içinden küçüğü fırlar (3 boy). En küçüğünde sis yoktur: koşup Feza'ya sarılır, el sallayıp gider. Tek varlıktır, dalga sayımı bozulmaz. Sahibi: y_dagalti */
(function () {
  'use strict'; if (!window.DUSMAN || !window.KUKLA) return;
  var S = SEKIL, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, kis = MV.kis, yum = MV.yum, yak = MV.yak, SP = { x: 0, y: 0, z: 0 };
  var DIK = .76, BOY = [1.08, .80, .58], CAN = [1, .75], EZR = [1.4, 1.15], ELB = [['#f2685f', '#ffb53e'], ['#25b6b0', '#ff8fc0'], ['#ffc53d', '#8f7bf0']], SICRA = .66;
  var BUYU = 'float bs=smoothstep(.95,.04,p.y+gr(vec2(p.x*3.+p.z*2.,p.y*2.-uBt))*.46); c=mix(c,mix(c*vec3(.74,.60,1.06),vec3(.70,.50,1.),.34),uBuyu*bs*.62); vec2 sq=vec2(atan(p.x,p.z)*3.2,p.y*6.-uBt*1.4), sh=floor(sq); float st=hs(sh+7.); c=mix(c,vec3(1.,.90,1.),uBuyu*step(.62,st)*max(0.,sin(uBt*7.+st*40.))*(1.-ks(.11,length(fract(sq)-.5-(hs(sh)-.5)*.4))));';
  /* bütün nakış burada: elbise, yazma, yüz yuvası, karın çiçeği, altın dikiş (kabuğun ayrıldığı yer) */
  var NAKIS = `if(id>3.5&&id<4.5){ vec3 b=c; float on=step(0.,p.z), an=atan(p.x,p.z); bool kol=abs(p.x)>.61&&p.y<.82;
    vec3 e=mix(uE,uE2,ks(${DIK.toFixed(2)},p.y));
    if(p.y>${DIK.toFixed(2)}){ vec2 nq=vec2(an*2.6,p.y*6.); nq.x+=.5*mod(floor(nq.y),2.); e=mix(e,vec3(1.,.96,.86),(1.-ks(.17,length(fract(nq)-.5)))*.85); }
    else { float kv=abs(p.y-.16-.035*sin(an*10.)); e=mix(e,vec3(1.,.93,.78),1.-ks(.026,kv)); }
    if(kol) e=p.x*sign(p.x)>.755?R(255,232,205):uE;
    vec2 cq=vec2(p.x,p.y-.45); float ca=atan(cq.y,cq.x), cr=length(cq); if(!kol){ e=mix(e,R(255,240,214),on*(1.-ks(.235,cr))); e=mix(e,uE2,on*(1.-ks(.125+.045*cos(ca*5.+1.57),cr))); e=mix(e,R(255,246,220),on*(1.-ks(.050,cr))); e=mix(e,uE*.55,on*(1.-ks(.010,abs(cr-.235)))); }
    float yz=length(vec2(p.x/.365,(p.y-1.135)/.300)); e=mix(e,R(255,222,120),on*(1.-ks(1.16,yz))*step(.80,p.y)); e=mix(e,R(255,230,204),on*(1.-ks(1.,yz)));
    if(uBos>.5){ vec2 g=vec2(abs(p.x)-.155,p.y-1.12); e=mix(e,R(84,46,70),on*(1.-ks(.017,abs(length(g)-.075)))*step(-.01,g.y)); vec2 a=vec2(p.x,p.y-1.02); e=mix(e,R(190,70,90),on*(1.-ks(.015,abs(length(a)-.065)))*step(a.y,-.01)); e=mix(e,R(255,150,150),on*(1.-ks(.05,length(vec2(abs(p.x)-.25,p.y-1.03))))*.8); }
    float dk=abs(p.y-${DIK.toFixed(2)}); if(!kol){ e=mix(e,R(255,205,92),1.-ks(.042,dk)); e=mix(e,uE*.45,1.-ks(.009,dk)); }
    if(uBos>.5&&dot(vNo.xz,p.xz)<-.02) e=R(196,170,226);
    c=e*mix(vec3(1.),b,.85); }`;
  function sis(d, dt) {
    var u = d.kk.u, y = d.durum === 'yenildi' || d.M.kat > 1; u.uBt.value = (u.uBt.value + dt * .5) % 50; u.uBuyu.value = yak(u.uBuyu.value, y ? 0 : 1, 7, dt); if (y || !window.EFEKT || !EFEKT.kivilcim) return;
    if (EFEKT.sisSar && d.durum !== 'dogus') { SP.x = d.x; SP.y = (d.y || 0) + (d.ucusY || 0) + .35 * d.olcek; SP.z = d.z; EFEKT.sisSar('tas' + d.id, SP, .72 * BOY[d.M.kat] * d.olcek, .30); }
    if ((d.sisT = (d.sisT === undefined ? d.rnd() : d.sisT) - dt) < 0) { d.sisT = .9 + d.rnd() * .8; SP.x = d.x + (d.rnd() - .5) * 1.3; SP.y = (d.y || 0) + .3 + d.rnd() * .9; SP.z = d.z + (d.rnd() - .5) * .9; EFEKT.kivilcim(SP, { n: 1, boy: .24, renk: '#d3adff' }); }
  }
  function yay(M, k, h, s, c, dt) { var v = 'v' + k; M[v] = (M[v] || 0) + ((h - M[k]) * s - (M[v] || 0) * c) * dt; M[k] += M[v] * dt; return M[k]; }
  var PROF = [[0, 0], [.30, .0], [.45, .05], [.585, .25], [.615, .46], [.56, .68], [.46, .88], [.455, 1.02], [.47, 1.16], [.43, 1.32], [.30, 1.46], [.12, 1.53], [0, 1.54]];
  function parcalar() {
    return [
      { ad: 'kok', mil: [0, 0, 0] },
      { ad: 'govde', ust: 'kok', mil: [0, .05, 0], g: [{ tur: 'tas', g: S.tombul(PROF, 22), renk: '#ffffff' }] },
      { ad: 'tepe', ust: 'govde', mil: [0, 1.50, 0], yay: { uc: [0, .3, 0], sert: 120, sonum: 5, guc: .9 }, g: [{ g: S.kristal(.10, .30, { kenar: 5 }), konum: [0, 1.50, 0], renk: ['#4fd0ea', '#c8fbff'], tur: 'kristal', cizgi: .8 }, { g: S.yaprak(.15, .26, .9, { seg: 4, kes: 5, kalin: .2 }), konum: [.03, 1.50, 0], donme: [0, .4, -1.05], cift: true, renk: ['#ff7ac0', '#ffd0ea'], tur: 'yaprak', cizgi: .7 }] },
      { ad: 'kol', cift: true, ust: 'govde', mil: [.52, .74, .10], g: { tur: 'tas', g: S.hamur([{ kap: [[.50, .74, .10], [.72, .60, .20]], r0: .095, r1: .085, renk: '#ffffff' }, { top: [.80, .56, .23], r: .11, renk: '#ffffff' }], { k: .06, n: 10, golge: .3 }) } }
    ];
  }
  /* boş kabuk: iki kalın çanak; üst yarının üstünde uyuyan gülen yüz boyalı */
  function kabukP() {
    var alt = [[0, 0], [.30, 0], [.45, .05], [.585, .25], [.615, .46], [.545, DIK - .01], [.47, DIK - .01], [.50, .46], [.42, .22], [0, .12]], ust = [[.465, DIK + .01], [.545, DIK + .01], [.46, .88], [.455, 1.02], [.47, 1.16], [.43, 1.32], [.30, 1.46], [0, 1.54]];
    var U = S.tombul(ust, 18), ic = S.tombul([[.465, DIK + .01], [.40, .9], [.40, 1.15], [.25, 1.38], [0, 1.44]], 14), ix = ic.index.array, n = ic.attributes.normal; for (var i = 0; i < ix.length; i += 3) { var a = ix[i]; ix[i] = ix[i + 1]; ix[i + 1] = a; } for (i = 0; i < n.count; i++) n.setXYZ(i, -n.getX(i), -n.getY(i), -n.getZ(i));
    var A = new THREE.LatheGeometry(alt.map(function (q) { return new THREE.Vector2(q[0], q[1]); }), 18);
    return [{ ad: 'alt', mil: [0, 0, 0], g: { tur: 'tas', g: A, renk: '#ffffff' } }, { ad: 'ust', mil: [0, 1.1, 0], g: [{ tur: 'tas', g: U, renk: '#ffffff' }, { tur: 'tas', g: ic, renk: '#ffffff', cizgi: 0 }] }];
  }
  function un(bos) { return { uBuyu: { value: bos ? 0 : 1 }, uBt: { value: 0 }, uE: { value: new THREE.Color(ELB[0][0]) }, uE2: { value: new THREE.Color(ELB[0][1]) }, uBos: { value: bos ? 1 : 0 } }; }
  function boya(u, k) { u.uE.value.set(ELB[k][0]); u.uE2.value.set(ELB[k][1]); }
  function katAyar(d, k) { var M = d.M; M.kat = k; boya(d.kk.u, k); d.r = .56 * BOY[k] * (d.seckin ? 1.3 : 1); d.boy = 1.55 * BOY[k]; }
  function ayril(d) { // kabuk ikiye ayrılır, içinden küçüğü fırlar
    var M = d.M, k = M.kat; if (d.durum === 'uyari' || d.durum === 'saldiri' || d.durum === 'acik') DUSMAN.MOTOR.bitir(d); d.durum = 'gez'; d.t = 0; d.ucusY = 0; d.kosT = 1.0;
    boya(d.kb.u, k); M.kt = 0; M.kx = d.x; M.kz = d.z; M.ky = d.yon; M.ks = BOY[k]; d.kb.grup.visible = true; M.yan = d.rnd() < .5 ? -1 : 1; katAyar(d, k + 1); M.cik = 0; M.ez = .55; M.vez = 9; M.dev = M.vdev = 0; M.top = 0; M.sar = 0;
    if (window.EFEKT) { SP.x = d.x; SP.z = d.z; SP.y = (d.y || 0) + .8; EFEKT.puf(SP, { renk: '#d9c2ff', boy: .8 * M.ks }); EFEKT.kivilcim(SP, { n: 8, boy: .5, renk: '#ffe27a' }); } SAVAS.ses('kirik', { guc: .5, hiz: 1.2 }); SAVAS.ses('zipla', { guc: .6, hiz: 1.1 + .25 * k });
  }
  DUSMAN.tanim('tasbebek', {
    can: 34, hiz: 2.5, r: .6, boy: 1.65, agir: .4, sinif: 'yakin', mesafe: 2.2, puan: 2, renkVur: '#ffd9a0', renkPuf: '#d9c2ff', parca: 'tas', parcaRenk: '#d8c6e8',
    kur: function (d) {
      d.kk = KUKLA.kur({ ad: 'dus_tasbebek', kontur: 3, isl: .2, u: un(0), desen: NAKIS + BUYU, parcalar: parcalar,
        yuz: { ust: 'govde', goz: [[.165, 1.175, .385], .150], egim: .06, acik: .26, ag: [0, .995, .445], agEn: .115, agEgim: 0, tur: 'saf', iris: '#3a7fd0', irisBoy: .76, ten: '#ffe6cc', yanak: [[.265, 1.03, .37], .085], yanakRenk: '#ff7f8a', gulus: .7 } });
      d.grup.add(d.kk.grup); d.kb = KUKLA.kur({ ad: 'dus_tasbebek_k', kontur: 3, isl: .2, nefes: 0, u: un(1), desen: NAKIS + 'c*=1.;' , parcalar: kabukP }); d.grup.add(d.kb.grup);
    },
    bosalt: function (d) { d.kb.bosalt(); },
    basla: function (d) { d.kk.sifirla(); d.M = { kat: 0, f: d.rnd() * 3, ez: 1, dev: 0, ax: 0, ry: 0, y: 0, kl: 0, kr: 0, kf: 0, kt: 9, cik: 9, sar: 0, top: 0, yer: 0, hav: 0 }; katAyar(d, 0); d.kb.grup.visible = false; d.kk.u.uBuyu.value = 1; },
    vuruldu: function (d, o) { // bu kabuğun gücü bittiyse: ayrıl, küçüğü yeni güçle başlasın (yoldaş ayıramaz, onu hep Feza yapar)
      var M = d.M; if (d.durum === 'acik' || o.yoldas && d.durum === 'uyari') { o.sersem = 0; o.agir = false; } /* devrikken vurulunca ayağa kalkmasın */ if (o.yoldas || d.altin || M.kat > 1) return; var g = o.guc * (o.zayif ? 1.5 : 1); if (d.can - g >= .5) return;
      ayril(d); if (M.kat > 1) { d.dokunulmaz = true; d.canMax = d.can = 1; d.can += g; } else { d.canMax = Math.round(d.canMax * CAN[1]); d.can = d.canMax + g; d.ceyrek = 3; }
    },
    yenildi: function (d) { d.kb.grup.visible = false; if (d.M.kat > 1) { d.ix = d.iz = 0; d.dy = 3.4; } },
    saldirilar: [{
      ad: 'ez', menzil: [0, 4.8], uyari: 1.3, sure: .10, acik: 1.9, bekle: 1.7, kilit: SICRA - .02, don: 6, ses: 'y_tasbebek',
      kosul: function (d) { return d.M.kat < 2 && d.M.cik > .7; },
      isaret: (function () { var f = function (d) { return { tur: 'daire', r: EZR[min(1, d.M.kat)], hedefte: true }; }; f.hedefte = true; return f; })(),
      basla: function (d) { d.vurdu = false; d.M.hav = 0; },
      uyar: function (d, p) { // son üçte birinde havadadır: işaret tam yere değerken dolar
        var M = d.M; if (p < SICRA) return; if (!M.hav) { M.hav = 1; M.x0 = d.x; M.z0 = d.z; SAVAS.ses('zipla', { guc: .7, hiz: M.kat ? 1.25 : .95 }); if (window.EFEKT) { SP.x = d.x; SP.y = d.y || 0; SP.z = d.z; EFEKT.toz(SP, { boy: .5 }); } }
        var u = (p - SICRA) / (1 - SICRA), e = u * u * (3 - 2 * u); d.x = M.x0 + (d.nisan.x - M.x0) * e; d.z = M.z0 + (d.nisan.z - M.z0) * e; d.ucusY = 4 * u * (1 - u) * (M.kat ? 1.5 : 1.8);
      },
      yap: function (d) {
        d.ucusY = 0; if (!d.ilk) return; var r = EZR[min(1, d.M.kat)] * (d.seckin ? 1.2 : 1); d.M.ez = .5; d.M.vez = 0; if (window.KAMERA && KAMERA.it) KAMERA.it(3, .14); if (window.EFEKT) { SP.x = d.x; SP.y = d.y || 0; SP.z = d.z; EFEKT.toz(SP, { boy: .9, n: 10 }); EFEKT.halka(SP, { boy: r, renk: '#ffe0b0', yatik: 1 }); } SAVAS.ses('vurTas', { guc: .8, hiz: d.M.kat ? 1.2 : .85 });
        var can0 = OYUNCU.can; SAVAS.vur({ kaynak: d, takim: 'dusman', bicim: { tur: 'daire', x: d.x, z: d.z, r: r - .1 }, guc: 1, itme: 1.8 }); d.vurdu = OYUNCU.can < can0; d.M.yan = d.rnd() < .5 ? -1 : 1;
      },
      acikta: function (d) { d.ucusY = 0; if (d.vurdu && d.acikSn > 1) d.acikSn = 1; },
      bitir: function (d) { d.ucusY = 0; d.M.hav = 0; }
    }],
    gez: function (d, dt) {
      var M = d.M, H = d.hedef, t = d.tanim; if (M.cik < .55) return;
      if (M.kat > 1) { // en küçüğü: kollar açık koşar, sarılır, dost olur
        d.hedefV = null; if (M.sar > 0) { M.sar += dt; var F = window.OYUNCU, k = min(1, dt * 16); d.x += (F.x - sin(H.yon) * .56 - d.x) * k; d.z += (F.z - cos(H.yon) * .56 - d.z) * k; d.yon = H.yon; if (M.sar > 1.05) { d.dokunulmaz = false; d.vurul({ guc: 9999, yon: H.yon + PI, itme: 0, kaynak: F }); } return; }
        M.top += dt; d.don(H.yon, 12); if (H.uzaklik < .85 || M.top > 2.6 && H.uzaklik < 2 || M.top > 4) { M.sar = .001; SAVAS.ses('kalp', { guc: .7 }); if (window.EFEKT) { SP.x = d.x; SP.y = (d.y || 0) + 1.3; SP.z = d.z; EFEKT.kalp(SP, { n: 3 }); } return; } d.git(H.x, H.z, 5.2); return;
      }
      /* hop … hop: yerdeyken durur ve yaylanır, havadayken gider */
      M.f += dt / (M.kat ? .46 : .60); if (M.f >= 1) { M.f -= 1; if (d.rnd() < .25) d.slotY *= -1; if (H.uzaklik < 6) SAVAS.ses('adim', { guc: .35, hiz: M.kat ? 1.2 : .8, ara: .12 }); }
      d.slot = SAVAS.sar(d.slot + d.slotY * dt * .55); var x = H.x + sin(d.slot) * t.mesafe, z = H.z + cos(d.slot) * t.mesafe, hv = M.f > .34 ? 1.75 : 0; if (window.DUNYA && DUNYA.mesafe && DUNYA.mesafe(x, z) < d.r) d.slot = SAVAS.sar(d.slot + d.slotY * dt * 4);
      if (hv) d.git(x, z, t.hiz * hv * (window.ZORLUK && ZORLUK.hiz ? ZORLUK.hiz() : 1)); d.don(H.yon, 6);
    },
    canlan: function (d, dt) {
      var M = d.M, p = d.kk.p, y = d.kk.yuz, q = d.p || 0, t = d.t || 0, h = d.durum, sd = min(dt, .033), ez = 1, dev = 0, ax = 0, ry = 0, yy = 0, kl = 0, kr = 0, kf = 0, ds = 260, dc = 20, s0 = BOY[M.kat]; sis(d, dt); M.cik += dt; y.kirp(0).bak(0, .1);
      if (M.cik < .55 && h !== 'yenildi') { var c = M.cik / .55; yy = 4 * c * (1 - c) * 1.25; ry = c * 2 * PI; kl = kr = 1.5; ez = 1 + .18 * (1 - c); s0 *= .35 + .65 * yum(0, .4, c); y.hal('sevinc'); }
      else if (h === 'uyari') {
        if (q < SICRA) { var g = yum(0, .5, q / SICRA), son = yum(.72, 1, q / SICRA); ez = 1 - .36 * g - .06 * son; dev = sin(t * 30) * .05 * g; kl = kr = -.35 * g; kf = 0; y.hal('dur').kas(.8).saskin(.7).agiz(.3).gulus(.6).kapak(0).bak(0, .35); }
        else { var u = (q - SICRA) / (1 - SICRA); ez = u < .75 ? 1.22 : 1.05; ax = -.25 + .5 * u; kl = kr = 1.6; y.hal('sevinc').mutlu(0).agiz(1); }
      } else if (h === 'saldiri') { ez = .62; kl = kr = 1.0; y.hal('sevinc'); }
      else if (h === 'acik') {
        if (d.vurdu) { ez = 1 + .06 * sin(t * 22); kl = kr = .5; dev = sin(t * 11) * .10; y.hal('sevinc'); }
        else { var c2 = 1 - yum(.76, .84, q); dev = M.yan * (1.28 + .24 * sin(t * 5.5)) * c2; ry = sin(t * 2.75) * .8 * c2; kl = (.8 + sin(t * 17) * .8) * c2; kr = (.8 - sin(t * 17) * .8) * c2; ds = c2 ? 190 : 120; dc = c2 ? 13 : 6; if (c2 > .3) y.hal('sersem').gulus(.3).agiz(.5); else y.hal('saskin'); }
      } else if (h === 'sersem') { dev = sin(t * 7) * .32; ds = 160; y.hal('sersem').gulus(.35).agiz(.35); }
      else if (h === 'yenildi') { if (d.puf) { s0 = max(s0, .92); dev = sin(t * 8) * .14; kl = .35; kr = 1.9 + .6 * sin(t * 15); y.hal('sevinc'); } else { kl = kr = 1.6; y.hal('saskin'); } }
      else if (h === 'dogus') { yy = -1.2 * (1 - yum(0, .5, q)) + .3 * sin(PI * kis((q - .4) / .6, 0, 1)); ry = (1 - q) * 3; kl = kr = 1.2 * (1 - q); y.hal('saskin').agiz(.3); }
      else if (M.kat > 1) { // koşar; sarılınca gözler gülerek kapanır, kollar öne dolanır
        if (M.sar > 0) { kf = 1.25; ax = .16; dev = sin(M.sar * 7) * .10; ez = 1 + .05 * sin(M.sar * 13); y.hal('sevinc').agiz(.45); } else { yy = abs(sin(t * 15)) * .20; dev = sin(t * 15) * .13; kl = kr = .55; kf = .7; ax = .12; y.hal('mutlu').agiz(.8); }
      } else if (d.hizO < .06 && !d.uyanik) { dev = sin(M.f + d.omur * 1.6) * .07; y.hal('dur').kas(.3).agiz(.1).bak(sin(d.omur * .7) * .7, .1); }
      else { var f = M.f % 1, a = kis((f - .34) / .66, 0, 1); yy = 4 * a * (1 - a) * (M.kat ? .34 : .40); ez = f < .34 ? 1 - .20 * sin(PI * f / .34) : 1.07; dev = (f < .34 ? 0 : sin(PI * a) * .09 * d.slotY); kl = kr = .15 + 1.0 * sin(PI * a); y.hal('dur').kas(.25).agiz(.10 + .25 * a); }
      yay(M, 'ez', ez, 420, 17, sd); yay(M, 'dev', dev, ds, dc, sd); yay(M, 'kl', kl, 260, 16, sd); yay(M, 'kr', kr, 260, 16, sd); M.kf = yak(M.kf, kf, 14, dt); M.ax = yak(M.ax, ax, 16, dt); M.y = M.cik < .55 || h === 'gez' ? yy : yak(M.y, yy, 26, dt); M.ry = M.cik < .55 ? ry : yak(M.ry, ry > 5 ? 0 : M.ry > 5 ? (M.ry = 0) : ry, 14, dt);
      var e = kis(M.ez, .45, 1.5), w = 1 / Math.sqrt(e), dv = kis(M.dev, -1.6, 1.6); d.kk.grup.scale.setScalar(s0); var kay = sin(dv) * MV.kar(-.30, .60, yum(.25, 1.05, abs(dv))); /* devrilince gövde gölgesinin üstünde kalsın */ p.kok.position.set(kay * cos(M.ry), M.y / s0 + abs(sin(dv)) * .50, -kay * sin(M.ry)); p.kok.rotation.set(M.ax - .20 * cos(kis(dv, -1.5, 1.5)), M.ry, dv); p.kok.scale.set(w, e, w); p.kolL.rotation.set(0, -M.kf, M.kl); p.kolR.rotation.set(0, M.kf, -M.kr);
      /* ayrılan kabuk: olduğu yerde kalır; üst yarı takla atıp arkaya uçar, alt yarı yaylanıp küçülür */
      var kb = d.kb; if (kb.grup.visible) { M.kt += dt; var kt = M.kt, kp = kb.p, G = d.grup.scale.x || 1; if (kt > .95 || h === 'yenildi') kb.grup.visible = false; else {
        var dx = M.kx - d.x, dz = M.kz - d.z, sn = sin(d.yon), cs = cos(d.yon), kc = 1 - yum(.62, .95, kt), z2 = min(1, kt / .62); kb.grup.position.set((dx * cs - dz * sn) / G, -(d.ucusY || 0) / G, (dx * sn + dz * cs) / G); kb.grup.rotation.y = M.ky - d.yon; kb.grup.scale.setScalar(M.ks * max(.01, kc));
        kp.ust.position.set(M.yan * 1.0 * z2, 1.1 + 4 * z2 * (1 - z2) * 1.35 - .62 * z2, -1.0 * z2); kp.ust.rotation.set(-z2 * 2 * PI, 0, -M.yan * .5 * z2); var yb = Math.exp(-kt * 6) * cos(kt * 26); kp.alt.scale.set(1 + .18 * yb, 1 - .26 * yb, 1 + .18 * yb); kp.alt.rotation.z = -M.yan * .10 * sin(kt * 14) * Math.exp(-kt * 3);
      } }
    },
    dost: { hal: 'el' }
  });
})();
