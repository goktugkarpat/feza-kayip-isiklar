/* MANTARCIK (orman, yakın, küçük). Sahibi: dusman1. ÖRNEK düşman dosyası: öteki yaratıklar bu düzeni izler.
   Düzen: govde kur() içinde bir kez kurulur; canlan() her kare d.durum + d.p + d.hizO'ya bakıp BÜTÜN duruşu yazar (hâl değişince yumuşak geçer);
   saldırı yalnız yer değiştirir ve vurur. Renk büyüsü: uBuyu 1 → 0 (yenilince mor sis çekilir, renkler şenlenir). */
(function () {
  'use strict';
  var S = window.SEKIL, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, max = Math.max, min = Math.min, kis = MV.kis, yum = MV.yum, yak = MV.yak;
  /* bütün yaratıklarda ortak fikir: ayaktan yükselen mor büyü sisi. Şapkanın benekleri de burada boyanır (üçgensiz, keskin): p = kurulduğu andaki konum */
  var SP = { x: 0, y: 0, z: 0 }, BUYU = 'float bn0=gr(vec2(p.x*3.2+p.z*2.4+uBt*.5,p.y*2.6-uBt)), bs=smoothstep(.98,.10,p.y+bn0*.62-.06); float bk0=smoothstep(.30,.42,bs)-smoothstep(.46,.62,bs); vec3 bm=mix(vec3(.50,.32,.86),vec3(.80,.62,1.),bn0); c=mix(c,mix(c*vec3(.78,.62,1.08),bm,.58),uBuyu*bs*.86); c=mix(c,vec3(.93,.78,1.),uBuyu*bk0*.42); vec2 sq=vec2(p.x*6.+p.z*4.,p.y*6.5-uBt*1.1), sh=floor(sq), sf=abs(fract(sq)-.5); float st=hs(sh+7.), sw=max(0.,sin(uBt*7.+st*40.)); c=mix(c,vec3(1.,.95,1.),uBuyu*step(.66,st)*smoothstep(1.4,.8,p.y)*step(.05,sw)*(1.-ks(.10*sw,sqrt(sf.x)*sqrt(sf.y)+.18*max(sf.x,sf.y))));',
    BENEK = [[.10, 1, .62, .30], [.95, .80, .55, .24], [-.75, .62, .85, .22], [.28, .42, 1.1, .15], [-1.1, .55, -.05, .24], [.95, .55, -.55, .24], [0, 1, -.65, .27], [-.75, .8, -.70, .22], [1.2, .28, .30, .13], [-.30, 1.3, .06, .17], [-.25, .30, 1.1, .12]]
      .map(function (b) { var l = Math.hypot(b[0], b[1], b[2]); return 'bd=min(bd,acos(min(1.,dot(bn,vec3(' + b.slice(0, 3).map(function (x) { return (x / l).toFixed(3); }).join(',') + '))))-' + b[3].toFixed(3) + ');'; }).join('');
  BENEK = 'if(id>.5&&id<1.5&&c.r>c.g*1.7&&p.y>.6&&vNo.y>-.1){ float bd=9.; vec3 bn=normalize(p-vec3(0.,.72,-.17)); ' + BENEK + ' c=mix(c,c*vec3(.62,.40,.55),1.-ks(.030,bd)); c=mix(c,vec3(1.,.95,.82)*(.86+.14*smoothstep(.6,1.2,p.y)),1.-ks(0.,bd)); }';
  function sis(d, dt) { // mor pırıltılı unutma sisi: gövdede akar, çevresinde tek tük parlar; dost olunca çekilir
    var u = d.kk.u, y = d.durum === 'yenildi'; u.uBt.value = (u.uBt.value + dt * .5) % 50; u.uBuyu.value = yak(u.uBuyu.value, y ? 0 : 1, 7, dt); if (!window.EFEKT || !EFEKT.kivilcim) return;
    if (!y) { if ((d.sisT = (d.sisT === undefined ? d.rnd() : d.sisT) - dt) < 0) { d.sisT = .9 + d.rnd() * .8; SP.x = d.x + (d.rnd() - .5) * 1.1; SP.y = (d.y || 0) + .25 + d.rnd() * .7; SP.z = d.z + (d.rnd() - .5) * .8; EFEKT.kivilcim(SP, { n: 1, boy: .22, renk: '#d3adff' }); } }
  }
  /* yüz: kızgınlık yok. dalgin: unutmuş, meraklı bakar; odak: dikkat kesilir; oyun: gülerek atılır. [kaş, ağız, gülüş, şaşkın, kapak] */
  var IFADE = { dalgin: [.40, .16, 1, 0, .04], odak: [.55, .30, .7, .45, 0], oyun: [.55, 1, 1, 0, 0], utangac: [.6, .22, .35, 0, .05] };
  function ifade(y, ad) { var a = IFADE[ad]; return y.hal('dur').kas(a[0]).agiz(a[1]).gulus(a[2]).saskin(a[3]).kapak(a[4]); }
  function basDon(y) { return y.hal("sersem").gulus(.35).agiz(.35); }
  function parcalar() {
    return [
      { ad: 'kok', mil: [0, .46, 0] },
      { ad: 'govde', ust: 'kok', mil: [0, .20, 0], g: [{ tur: 'parlak', g: S.hamur([
        { top: [0, .36, .03], r: [.38, .34, .34], renk: '#ffe6bd' }, { top: [0, .58, .06], r: [.32, .24, .27], renk: '#fff0d2' }, { top: [0, .42, .26], r: [.28, .24, .17], renk: '#fff0d2' },
        { boya: [0, .06, 0], r: [.42, .16, .42], renk: '#d99a6a', sert: .1 }], { k: .18, n: 12, gecis: .5 }) }] },
      { ad: 'sapka', ust: 'govde', mil: [0, .62, -.02], yay: { uc: [0, .5, -.1], sert: 110, sonum: 7, guc: .7 }, g: [
        { tur: 'parlak', donme: [-.20, 0, 0], konum: [0, .02, -.17], g: S.hamur([
          { top: [0, .80, 0], r: [.68, .40, .62], renk: '#e8455f' }, { top: [.05, 1.06, -.04], r: [.36, .24, .34], renk: '#ff6f72' }, { oy: true, top: [0, .50, .05], r: [.60, .26, .56] },
          { boya: [0, .52, .04], r: [.60, .22, .56], renk: '#ffd9b0', sert: .8 }], { k: .24, n: 14, gecis: .8, golge: .7 }) }] },
      { ad: 'yavru', ust: 'sapka', mil: [.30, 1.02, -.18], yay: { uc: [.1, .3, 0], sert: 60, sonum: 4, guc: 1.5, sallan: .06 }, g: [
        { g: S.boru([[.30, 1.0, -.18], [.35, 1.12, -.18], [.36, 1.22, -.17]], .055, .045, { kes: 6, seg: 4 }), renk: '#ffe6bd', cizgi: .8 }, { g: S.tombul([[0, 1.17], [.13, 1.18], [.15, 1.23], [.09, 1.33], [0, 1.36]], 9), konum: [.37, 0, -.17], renk: ['#ff9a4a', '#ffc45e'], tur: 'parlak', cizgi: .8 }] },
      { ad: 'kol', cift: true, ust: 'govde', mil: [.34, .42, .08], yay: { uc: [.2, -.12, .05], sert: 80, guc: 1.3 }, g: { tur: 'parlak', g: S.hamur([{ kap: [[.33, .42, .08], [.45, .31, .15]], r0: .06, r1: .06, renk: '#ffe6bd' }, { top: [.48, .28, .17], r: .085, renk: '#ffd49a' }], { k: .06, n: 7 }) } },
      { ad: 'ayak', cift: true, ust: 'kok', mil: [.17, .20, .02], g: { tur: 'parlak', g: S.hamur([{ kap: [[.17, .20, .02], [.18, .10, .04]], r0: .10, r1: .10, renk: '#a5603f' }, { top: [.18, .075, .12], r: [.125, .08, .18], renk: '#8a4a3a' }], { k: .08, n: 8 }) } }
    ];
  }
  DUSMAN.tanim('mantik', {
    can: 30, hiz: 2.4, r: .5, boy: 1.15, agir: .15, sinif: 'yakin', mesafe: 1.9, puan: 1, renkPuf: '#cda6ff', renkVur: '#ffb0a0',
    kur: function (d) {
      d.kk = KUKLA.kur({ ad: 'dus_mantik', kontur: 3, u: { uBuyu: { value: 1 }, uBt: { value: 0 } }, desen: BENEK + BUYU, parcalar: parcalar,
        yuz: { ust: 'govde', goz: [[.152, .575, .335], .170], egim: .46, acik: .20, ag: [0, .345, .425], agEn: .125, tur: 'saf', iris: '#8a4320', irisBoy: .72, ten: '#ffe6bd', kasRenk: '#7a3a30', kasKalin: .62, kasEn: .64, kasYuk: .34, yanak: [[.27, .40, .33], .11], gulus: .6 } });
      d.grup.add(d.kk.grup);
    },
    basla: function (d) { d.kk.sifirla(); d.M = { f: d.rnd() * 6, ax: 0, y: 0, ez: 1, rz: 0, sp: 0, h: 0, sas: 0 }; d.sapli = false; d.kk.u.uBuyu.value = 1; },
    canlan: function (d, dt) {
      var M = d.M, k = d.kk, p = k.p, y = k.yuz, q = d.p || 0, hz = kis(d.hizO || 0, 0, 1.3), t = d.t || 0, bz = d.durum === 'yenildi', ax = 0, yy = 0, ez = 1, rz = 0, sp = 0, hiz = 14, ay = 0, by = 0, ton = 0, tek = 0;
      M.h = yak(M.h, hz, 9, dt); M.f += dt * (2.2 + 9.5 * M.h); sis(d, dt);
      var s = sin(M.f), z = abs(sin(M.f)); y.bak(0, .1);
      if (d.durum === 'uyari') { // geri gerilir, şapkasını indirir, ayağıyla toprağı eşer
        var g = yum(0, .45, q), e = yum(.8, 1, q); ax = -.42 * g - .10 * e; ez = 1 - .24 * g; sp = .62 * g; rz = sin(t * 38) * .035 * g; ay = sin(t * 21) * .75 * g * (1 - e); hiz = 16; ifade(y, 'odak');
      } else if (d.durum === 'saldiri') { ax = 1.35; ez = 1.16; yy = .10 + .28 * sin(PI * min(1, q)); sp = .25; ay = -.5; by = -.5; hiz = 34; ifade(y, 'oyun'); }
      else if (d.durum === 'acik' && d.sapli) { // baş aşağı saplandı: bacaklar havada çırpınır, sonunda "pop" diye çıkar
        var c = yum(.82, .95, q); ax = PI * (1 - c); yy = -.22 * (1 - c) + sin(PI * c) * .75; hiz = c > 0 ? 60 : 26; rz = sin(t * 9) * .14 * (1 - c); ez = 1 + .05 * sin(t * 18) * (1 - c); ay = sin(t * 17) * .95 * (1 - c); by = -ay; tek = 1 - c; y.hal('saskin').kirp(.9 * (1 - c));
      } else if (d.durum === 'acik') { ez = 1 + .07 * sin(t * 20); ax = -.18; y.hal('sevinc'); }                      // tutturdu: kıkırdar (yine de vurulabilir)
      else if (d.durum === 'sersem') { rz = sin(t * 5) * .24; ax = cos(t * 5) * .20; ez = .94; sp = sin(t * 5 - 1) * .2; basDon(y); }
      else if (bz) { ez = .94 + .12 * abs(sin(t * 10)); rz = sin(t * 10) * .14; y.hal(d.puf === false ? 'saskin' : 'sevinc').kas(1.3); }
      else if (d.durum === 'dogus') { yy = -1.1 * (1 - yum(0, .55, q)) + .32 * sin(PI * kis((q - .35) / .65, 0, 1)); ez = 1 + .2 * sin(q * 9) * (1 - q); hiz = 40; y.hal('saskin'); }
      else { // paytak zıplayış; dururken salınır, arada şapkasını düzeltir
        yy = z * .24 * M.h; ez = 1 + (z - .55) * .20 * M.h + .02 * s * (1 - M.h); rz = s * (.17 * M.h + .05 * (1 - M.h)); ax = .12 * M.h; ay = cos(M.f) * .85 * M.h; by = -ay; ton = 1; ifade(y, 'dalgin').bak(sin(M.f * .3) * .3 * (1 - M.h), .1);
      }
      M.ax = yak(M.ax, ax, hiz, dt); M.y = yak(M.y, yy, ton ? 30 : hiz, dt); M.ez = yak(M.ez, ez, 22, dt); M.rz = yak(M.rz, rz, 18, dt); M.sp = yak(M.sp, sp, 16, dt);
      p.kok.rotation.set(M.ax, 0, M.rz); p.kok.position.y = .46 + M.y; var w = 1 / Math.sqrt(max(.4, M.ez)); p.kok.scale.set(w, M.ez, w); p.sapka.rotation.set(M.sp, 0, 0);
      p.ayakL.rotation.set(ay, 0, tek * .35); p.ayakR.rotation.set(by, 0, -tek * .35); var bc = 1 + tek * .75; p.ayakL.scale.set(1, bc, 1); p.ayakR.scale.set(1, bc, 1); var kk = bz ? 2.3 : tek ? 1.2 : d.durum === 'uyari' ? -.5 : .25 + .5 * M.h * z; p.kolL.rotation.z = bz ? .5 : kk; p.kolR.rotation.z = bz ? -1.25 + sin(t * 13) * .5 : -kk; p.kolR.scale.setScalar(yak(p.kolR.scale.x, bz ? 1.55 : 1, 12, dt));   // dost olunca bir eliyle el sallar
     
    },
    saldirilar: [{
      ad: 'kafa', menzil: [0, 3.2], uyari: .85, sure: .42, acik: 1.45, bekle: 2.1, isaret: { tur: 'cizgi', boy: 3.3, en: 1.05 }, ses: 'zipla',
      basla: function (d) { d.sapli = false; d.vurdu = false; },
      yap: function (d, p, dt) { // 3 u ileri dalar; değen ilk kişiye bir kez
        var h = 2.9 / .42 * dt; d.x += sin(d.yon) * h; d.z += cos(d.yon) * h; if (SAVAS.it(d, d.r)) d.carpti = true;
        if (!d.vurdu && SAVAS.vur({ kaynak: d, takim: 'dusman', bicim: { tur: 'daire', x: d.x + sin(d.yon) * .35, z: d.z + cos(d.yon) * .35, r: .45 }, guc: 1, itme: .9 }) > 0) d.vurdu = true;
      },
      acikta: function (d, p) { if (!d.vurdu && !d.sapli) { d.sapli = true; if (window.EFEKT) EFEKT.toz({ x: d.x, y: d.y || 0, z: d.z }, { boy: .8 }); SAVAS.ses('carp', { guc: .6 }); } },
      bitir: function (d) { d.sapli = false; }
    }],
    dost: { hal: 'ziplar' }
  });
})();
