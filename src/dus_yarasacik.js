/* Yarasacık: koca kulaklı tüylü meyve yarasası. Çizgi boyunca dalar, sonra baş aşağı asılacak yer arar ama bulamaz. Sahibi: dusman2. */
(function () {
  'use strict'; if (!window.DUSMAN || !window.KUKLA) return;
  const yak = MV.yak, SP = { x: 0, y: 0, z: 0 }, BUYU = 'float bn0=gr(vec2(p.x*3.2+p.z*2.4+uBt*.5,p.y*2.6-uBt)), bs=smoothstep(.98,.10,p.y+bn0*.62-.06); float bk0=smoothstep(.30,.42,bs)-smoothstep(.46,.62,bs); vec3 bm=mix(vec3(.50,.32,.86),vec3(.80,.62,1.),bn0); c=mix(c,mix(c*vec3(.78,.62,1.08),bm,.58),uBuyu*bs*.86); c=mix(c,vec3(.93,.78,1.),uBuyu*bk0*.42); vec2 sq=vec2(p.x*6.+p.z*4.,p.y*6.5-uBt*1.1), sh=floor(sq), sf=abs(fract(sq)-.5); float st=hs(sh+7.), sw=max(0.,sin(uBt*7.+st*40.)); c=mix(c,vec3(1.,.95,1.),uBuyu*step(.66,st)*smoothstep(1.4,.8,p.y)*step(.05,sw)*(1.-ks(.10*sw,sqrt(sf.x)*sqrt(sf.y)+.18*max(sf.x,sf.y))));', buyu = () => ({ uBuyu: { value: 1 }, uBt: { value: 0 } });
  function sis(d, dt) { // mor pırıltılı unutma sisi: gövdede akar, çevresinde tek tük parlar; dost olunca çekilir
    var u = d.kk.u, y = d.durum === 'yenildi'; u.uBt.value = (u.uBt.value + dt * .5) % 50; u.uBuyu.value = yak(u.uBuyu.value, y ? 0 : 1, 7, dt); if (!window.EFEKT || !EFEKT.kivilcim) return;
    if (!y) { if ((d.sisT = (d.sisT === undefined ? d.rnd() : d.sisT) - dt) < 0) { d.sisT = .9 + d.rnd() * .8; SP.x = d.x + (d.rnd() - .5) * 1.1; SP.y = (d.y || 0) + .25 + d.rnd() * .7; SP.z = d.z + (d.rnd() - .5) * .8; EFEKT.kivilcim(SP, { n: 1, boy: .22, renk: '#d3adff' }); } }
  }
  /* yüz: kızgınlık yok. dalgin: unutmuş, meraklı bakar; odak: dikkat kesilir; oyun: gülerek atılır. [kaş, ağız, gülüş, şaşkın, kapak] */
  var IFADE = { dalgin: [.40, .16, 1, 0, .04], odak: [.55, .30, .7, .45, 0], oyun: [.55, 1, 1, 0, 0], utangac: [.6, .22, .35, 0, .05] };
  function ifade(y, ad) { var a = IFADE[ad]; return y.hal('dur').kas(a[0]).agiz(a[1]).gulus(a[2]).saskin(a[3]).kapak(a[4]); }
  function basDon(y) { return y.hal("sersem").gulus(.35).agiz(.35); }
  const S = SEKIL, PI = Math.PI, sin = Math.sin, cos = Math.cos, kis = MV.kis, P = { x: 0, y: 0, z: 0 }; let sonDal = -9, sira = 0;
  const kanat = () => { // üç parmaklı, dilimli zar; +x'e açılır
    const L = [], n = 8, P0 = [], I = [], R = [[.06, .10], [.30, .30], [.62, .42], [.92, .30], [1.02, .02], [.80, -.06], [.72, -.26], [.52, -.18], [.42, -.40], [.24, -.24], [.06, -.30]]; const sh = new THREE.Shape(); sh.moveTo(...R[0]); sh.quadraticCurveTo(.30, .38, .62, .42); sh.quadraticCurveTo(.90, .38, 1.04, .04); sh.quadraticCurveTo(.84, .06, .74, -.24); sh.quadraticCurveTo(.58, -.10, .42, -.38); sh.quadraticCurveTo(.26, -.16, .06, -.28); sh.closePath();
    const g = new THREE.ExtrudeGeometry(sh, { depth: .03, bevelEnabled: true, bevelThickness: .015, bevelSize: .015, bevelSegments: 1, curveSegments: 5 }), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) - .10 * Math.pow(p.getX(i), 2)); g.computeVertexNormals();
    L.push({ g, renk: (x, y, z, a, b, c, r) => r.set('#ff8fb8').lerp(new THREE.Color('#c23a86'), kis(x * .9 + y * .5, 0, 1)), tur: 'boya', cizgi: .9 });
    [[.62, .42], [.74, -.22], [.42, -.36]].forEach(u => L.push({ g: S.boru([[.06, .06, .03], [u[0] * .5, u[1] * .5 + .10, .035], [u[0], u[1], .03 - .1 * u[0] * u[0]]], .038, .02, { kes: 5, seg: 5 }), renk: '#8e2a6c', cizgi: .5 })); L.push({ g: S.koni(.035, .10, { kes: 5, seg: 3 }), konum: [.62, .41, 0], renk: '#ffe9c8', cizgi: .5 }); return L;
  };
  const Y = .52, mil = [.27, Y + .06, -.10];
  const kur = () => KUKLA.kur({
    ad: 'yarasacik', kontur: 3, u: buyu(), desen: BUYU, isl: .3,
    parcalar: () => [
      { ad: 'govde', mil: [0, Y, 0], g: [{ tur: 'tuy', g: S.hamur([
        { top: [0, Y, 0], r: [.40, .39, .36], renk: '#f58a3c' }, { top: [0, Y - .05, .20], r: [.27, .24, .21], renk: '#ffe6bd', k: .12 }, { kap: [[0, Y + .32, .06], [.05, Y + .50, .12]], r0: .10, r1: .03, renk: '#ffb25a', k: .12 }, { kap: [[-.07, Y + .32, .05], [-.12, Y + .44, .10]], r0: .08, r1: .03, renk: '#ffb25a', k: .1 },
        { top: [.30, Y - .20, .06], r: [.12, .12, .14], cift: true, renk: '#ffa352', k: .1 }, { boya: [0, Y + .16, .30], r: [.09, .26, .2], renk: '#ffc06a', sert: .3 }], { k: .15, n: 15, gecis: .3 }) },
        { g: S.top(.055, { y: .75, seg: 8 }), konum: [0, Y + .005, .405], renk: ['#6a2450', '#b2487e'], tur: 'parlak', cizgi: .8 },
        ...[.10, .20].map(x => ({ g: S.boru([[x, Y - .34, .06], [x + .02, Y - .43, .10], [x + .01, Y - .42, .17]], .04, .03, { kes: 5, seg: 4 }), renk: '#8e2a6c', cift: true, cizgi: .6 }))] },
      { ad: 'kulak', cift: true, ust: 'govde', mil: [.19, Y + .27, 0], yay: { uc: [.25, .55, 0], sert: 95, sonum: 6, guc: 1.3, sallan: .05, hiz: 2.6 }, g: { tur: 'tuy', g: S.hamur([{ top: [.33, Y + .56, -.01], r: [.205, .37, .085], don: [0, .1, -.42], renk: '#e0672f' }, { boya: [.335, Y + .55, .09], r: [.135, .29, .085], don: [0, .1, -.42], renk: '#ff9fc0', sert: .8 }, { boya: [.47, Y + .92, 0], r: [.12, .13, .2], renk: '#a83a6e', sert: .2 }], { k: .1, n: 13 }) } },
      { ad: 'kanat', cift: true, ust: 'govde', mil, yerel: true, g: kanat() }],
    yuz: { ust: 'govde', goz: [[.165, Y + .125, .285], .148], egim: .34, acik: .26, tur: 'saf', iris: '#7a3fc0', irisBoy: .74, ten: '#ff9f55', kasRenk: '#7a2a4a', kasKalin: .62, kasEn: .64, kasYuk: .34, ag: [0, Y - .10, .40], agEn: .115, dis: true, kas: false, gulus: .5, yanak: [[.27, Y - .02, .28], .09] }
  });
  DUSMAN.tanim('yarasacik', {
    can: 52, hiz: 3.1, r: .45, boy: 1.0, agir: 0, sinif: 'ucan', mesafe: 3.4, renkPuf: '#cda6ff', renkVur: '#ffcf8a', dost: { hal: 'ziplar' },
    kur(d) { d.kk = kur(); d.grup.add(d.kk.grup); d.T = {}; }, basla(d) { d.kk.sifirla(); Object.assign(d.T, { f: d.rnd() * 6, yuk: .9, yat: 0, tak: 0, bas: 0, yx: 0 }); },
    saldirilar: [{
      ad: 'dalis', menzil: [2, 6.4], uyari: .8, sure: .5, acik: 1.4, bekle: 2.4, isaret: { tur: 'cizgi', boy: 6, en: 1.05 }, kosul: () => ZAMAN.t - sonDal > .55, // üçü sırayla dalar
      basla(d) { sonDal = ZAMAN.t; }, yap(d, p, dt) { if (d.ilk) SAVAS.ses('savur', { guc: .5, hiz: 1.4 }); d.ileri(12, dt); if (!d.vurdu) d.vurdu = d.vurKutu({ bicim: { tur: 'daire', x: d.x, z: d.z, r: .5 }, itme: 6 }) > 0; }
    }],
    canlan(d, dt) {
      sis(d, dt);
      const T = d.T, p = d.kk.p, y = d.kk.yuz, st = d.durum, g = p.govde, uy = st === 'uyari' ? d.p : 0, sal = st === 'saldiri', ac = st === 'acik', ser = st === 'sersem' && d.sersemSn > .4; let yuk = .85 + sin(d.omur * 2.3 + T.f) * .13, yat = d.hizO * .25, bas = 0, hz = 15, gen = .75, tab = .15, kul = 0;
      if (uy) { yuk = .85 + .75 * uy; yat = -.75 * uy; hz = 26; gen = .5; kul = -.5 * uy; } if (sal) { yuk = .20 + .9 * Math.max(0, 1 - d.p * 2.2); yat = 1.15; hz = 0; tab = 1.0; kul = .8; }
      if (ac) { const q = d.p; yuk = q < .82 ? 0 : (q - .82) / .18 * .8; if (q > .12 && q < .82) { bas = kis((q - .12) / .12, 0, 1) * kis((.82 - q) / .1, 0, 1); hz = 4; gen = .22; } else { hz = 20; gen = .5; } }
      if (ser) { yuk = 0; hz = 9; gen = .3; } if (st === 'yenildi') { yuk = d.puf ? .25 : 0; hz = 24; }
      const a = 1 - Math.exp(-(sal ? 16 : 11) * dt); T.yuk += (yuk - T.yuk) * a; T.yat += (yat - T.yat) * a; T.bas += (bas - T.bas) * (1 - Math.exp(-13 * dt)); T.f += hz * dt; const c = sin(T.f), b = T.bas; if (hz) { tab += c * gen; }
      // baş aşağı: ayakları havada tutunacak dal arar, kulakları yere serilir
      g.position.y = g.userData.ilk.y + T.yuk - c * .05 * (hz > 10) + b * .16; g.rotation.set(T.yat + sin(d.t * 11) * .16 * b, sin(d.t * 3) * .5 * b, PI * b + sin(d.omur * 1.9) * .07); if (uy > .6) g.position.x = sin(d.t * 50) * .025; else g.position.x = 0;
      T.tab = tab; p.kanatL.rotation.set(0, sal ? .75 : .15 + uy * -.3, tab); p.kanatR.rotation.set(0, sal ? -.75 : -.15 - uy * -.3, st === 'yenildi' && d.puf ? -.55 + .6 * sin(d.t * 13) : -tab);   // dost olunca tek kanadını sallar
      [['kulakL', 1], ['kulakR', -1]].forEach(k => { p[k[0]].rotation.set(-kul, 0, -k[1] * (.12 * uy + b * .55 + (ser ? .7 : 0))); });
      if (st === 'yenildi') y.hal(d.puf ? 'sevinc' : 'saskin'); else if (ser) basDon(y); else if (uy) ifade(y, 'odak').bak(0, -.2); else if (sal) ifade(y, 'oyun'); else if (ac) y.hal('saskin').bak(sin(d.t * 5), .2); else ifade(y, 'dalgin').bak(sin(d.omur * 1.3) * .4, 0);
    }
  });
})();
