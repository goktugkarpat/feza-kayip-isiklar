/* Büyücü Hokus, 3. perde: "Şapka acıktı!", eski dostların yardımı, HAPŞU bitirişi, dostluk. Sahibi: d_hokus. dev_hokus.js'in devamı (ortak çanta: window.DH). */
(function () {
  'use strict';
  const F = window.DH; if (!F) return;
  const PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, hyp = Math.hypot, kis = MV.kis, yum = MV.yum, KAR = (a, b, k) => a + (b - a) * k, { ses, soyle, ef, isr, bit, uz, agla, uyar, an, st } = F, v3 = new THREE.Vector3(), N = 10;
  const HZ = -4.9; // Dev Şapka'nın yeri (alan ortasına göre)
  let G = null;
  const DOST = ['virak', 'kabuk', 'takir', 'ucurtma', 'harli'], RENK = [['#ff5f8a', '#ffe27a'], ['#36b8c8', '#fff2c8'], ['#ffb02e', '#e8486a'], ['#6fc84a', '#fff2c8']];

  /* ---------- yedek dostlar: öteki devin dosyası yoksa küçük, neşeli kukla ---------- */
  function yedekDost(ad) {
    const S = SEKIL, R = { virak: ['#5cb84a', '#dff0a0'], kabuk: ['#f0603c', '#ffd9a0'], takir: ['#8f9ac0', '#c8d2ee'], ucurtma: ['#ff7ab0', '#ffe27a'], harli: ['#e8443c', '#ffd98a'] }[ad];
    const ust = { virak: [{ g: S.top(.2, { seg: 10 }), konum: [.42, 1.55, .1], cift: true, renk: R[0], tur: 'parlak' }], kabuk: [{ g: S.hamur([{ top: [1.05, 1.0, .3], r: [.32, .38, .26] }], { n: 9 }), cift: true, renk: R[0], tur: 'parlak' }], takir: [{ g: S.kristal(.18, .6), konum: [0, 1.5, 0], renk: ['#6fd8ff', '#e0fbff'], tur: 'kristal' }], ucurtma: [{ g: S.yaprak(.8, 1.3, .4, { kalin: .1 }), konum: [.6, .8, -.2], donme: [0, 0, -1.2], cift: true, renk: ['#ffb43a', '#ff7ab0'], tur: 'kumas' }], harli: [{ g: S.koni(.16, .55, { egri: -.6 }), konum: [.35, 1.5, -.1], cift: true, renk: ['#ffb060', '#fff0c0'], tur: 'sirt' }, { g: S.yaprak(.7, 1.1, .4, { kalin: .1 }), konum: [.6, .9, -.4], donme: [0, 0, -1], cift: true, renk: ['#ff8a3c', '#ffd070'], tur: 'yaprak' }] }[ad];
    const kk = KUKLA.kur({ ad: 'hd_' + ad, kontur: 3.4, parcalar: () => [{ ad: 'govde', mil: [0, .1, 0], g: [{ tur: ad === 'takir' ? 'tas' : 'parlak', g: S.hamur([{ top: [0, .8, 0], r: [.85, .78, .7], renk: R[0] }, { boya: [0, .55, .6], r: [.55, .5, .5], renk: R[1] }], { k: .2, n: 18 }), renk: '#fff' }, ...ust] }], yuz: { ust: 'govde', goz: [[.32, 1.28, .52], .26], egim: .34, acik: .2, ag: [0, .82, .74], agEn: .34, iris: '#5a3a1c', ten: R[0], kasRenk: '#3a1c30' } }); return { grup: kk.grup, kk, boy: 1.7 };
  }
  /* öteki devin kendi kuklası (yalnız görünüşünü kuran işlevleri çağrılır, savaşına dokunulmaz) */
  const YAP = { virak: () => VIRAK.kral(), kabuk: () => KABUK.yengec(), takir: () => TAKIR.kafa('kirmizi'), ucurtma: () => UCURTMA.kur(), harli: () => HARLI.olustur() }, BOY = { takir: 2.7, ucurtma: 4.6, harli: 5.6 };
  async function dostGetir(ad) {
    try { const m = YAP[ad](), kk = m.kk && m.kk.grup ? m.kk : m, dis = new THREE.Group(), g = m.grup || kk.grup, b = kk.ag.geometry.boundingBox; dis.add(g); if (ad === 'takir') g.position.y = -b.min.y; if (m.guncelle && m !== kk) for (let i = 0; i < 20; i++) m.guncelle(1 / 60); return { grup: dis, kk, m: m !== kk && m.guncelle ? m : null, boy: BOY[ad] || max(1, b.max.y - (ad === 'takir' ? b.min.y : 0)), asil: true }; } catch (e) { if (!(e instanceof ReferenceError)) KAYIP.hata('hokus.dost ' + ad, e); }
    return yedekDost(ad);
  }

  F.kur3 = async g => {
    g.kutuG = RENK.map(r => F.kutuGeo(r[0], r[1])); g.ku = []; for (let i = 0; i < 4; i++) { const a = SEKIL.ag(g.kutuG[i], { kalin: 3 }), k = { grup: a, no: i, hal: 'bos', x: 0, y: 0, z: 0, ez: 0, ezV: 0 }; a.visible = false; k.v = { tur: 'armagan', takim: 'nesne', x: 0, z: 0, r: .62, boy: 1.1, can: 1e6, canMax: 1e6, sabit: true, cubuksuz: true, agir: 1, dokunulmaz: true, ses: 'vurAhsap', renkVur: '#ffd23a', vurul(o) { return kutuVur(k, o); } }; g.ku.push(k); }
    await MV.nefes(); g.dostlar = {}; for (const ad of DOST) { g.dostlar[ad] = await dostGetir(ad); await MV.nefes(); }
    /* açılan siper: hah diye yere serilen altın kenarlı mor şerit */
    g.serit = SEKIL.ag([{ g: SEKIL.kutu(2, .16, 1, .06, { seg: 2 }), konum: [0, .1, .5], renk: '#6a35c8', tur: 'kumas' }, { g: SEKIL.kutu(.16, .22, 1, .06, { seg: 1 }), konum: [.95, .12, .5], cift: true, renk: '#ffc83d', tur: 'metal', cizgi: .6 }, { g: SEKIL.kutu(2.1, .22, .03, .01, { seg: 1 }), konum: [0, .12, 1], renk: '#ffc83d', tur: 'metal', cizgi: .6 }], { kalin: 3 }); g.serit.visible = false;
    g.serV = [3.6, 5.8].map(u => ({ tur: 'siper', takim: 'dusman', x: 0, z: 0, u, r: .95, boy: .5, can: 1e6, canMax: 1e6, sabit: true, cubuksuz: true, gecilir: true, agir: 1, durum: 'zayif', renkVur: '#ffd23a', vurul(o) { return seritVur(o); } }));
    const elG = SEKIL.birlestir([{ g: SEKIL.hamur([{ top: [0, .35, .1], r: [.85, .38, .8], renk: '#fff6ec' }, ...[-.6, -.2, .2, .6].map(x => ({ kap: [[x, .3, .6], [x * 1.25, .16, 1.25 - abs(x) * .3]], r0: .24, r1: .2, renk: '#fff6ec' })), { kap: [[.7, .35, 0], [1.15, .25, .35]], r0: .24, r1: .2, renk: '#fff6ec' }], { k: .16, n: 20 }), renk: '#fff' }, { g: SEKIL.halka(.55, .2, { seg: 18 }), konum: [0, .45, -.7], donme: [.35, 0, 0], renk: '#ffc83d', tur: 'metal' }, { g: SEKIL.boru([[0, .5, -.75], [0, 1.6, -1.3], [0, 4.5, -2.2]], .5, .62, { kes: 12 }), renk: ['#6a35c8', '#8f5cf0'], tur: 'kumas' }]); g.eld = [0, 1, 2, 3].map(() => { const m = SEKIL.ag(elG, { kalin: 4 }); m.visible = false; return m; });
    /* altıncı ışık ve uçan çoraplar */
    g.isik = SEKIL.ag([{ g: SEKIL.top(.42, { seg: 18 }), renk: ['#ff8a1e', '#ffc62e', '#fff0a0'], tur: 'isik' }], { kalin: 4 }); g.isik.visible = false;
    const cor = SEKIL.birlestir([{ tur: 'kumas', g: SEKIL.hamur([{ kap: [[0, .5, 0], [0, .1, 0]], r0: .16, r1: .16, renk: '#ff6f9c' }, { kap: [[0, .06, 0], [0, .0, .28]], r0: .17, r1: .14, renk: '#ff6f9c' }, { boya: [0, .52, 0], r: [.3, .09, .3], renk: '#fff6ec' }, { boya: [0, .26, 0], r: [.3, .06, .3], renk: '#ffe27a' }, { boya: [0, 0, .34], r: .16, renk: '#ffe27a' }], { k: .08, n: 12 }), renk: '#fff' }]); g.cor = F.kume(cor, 10); for (let i = 0; i < 10; i++) g.cor.koy(i, 0, -50, 0, 0, .001); g.cor.yaz();
  };
  F.sahne3 = d => { G = F.G; d.sahneGrup.add(G.serit, G.isik, G.cor.g, ...G.eld); G.ku.forEach(k => d.sahneGrup.add(k.grup)); G.dolu = 0; };

  /* ---------- geçiş: şapka canlanır, Hokus'u yutar ---------- */
  F.gecis3 = (d, p, dt) => {
    const h = G.h, D = G.dv; an('k', 1, () => { F.p2Kapat(); G.st = 'gecis'; F.goster('hokus'); h.grup.visible = true; h.grup.position.y = G.Y; h.oynat('saskin'); G.g0x = d.x; G.g0z = d.z; G.gucOrt = 0; KAMERA.cerceve({ x: G.X, z: G.Z - 1.4, boy: 9.4, sure: .8 }); G.sh.kp.visible = false; });
    d.x = KAR(G.g0x, G.X, yum(0, .16, p)); d.z = KAR(G.g0z, G.Z - 2.4, yum(0, .16, p)); if (p < .3) h.kk.yuz.bak(0, 1);
    an('gel', p > .20, () => { h.sapka(false); h.oynat('saskin'); D.grup.visible = true; D.agiz(1); D.goz('hinzir'); D.dol(0); D.em(0); ses('dev_evre', { guc: .8 }); ef('puf', d.x, 2.6, d.z, { renk: '#d9b8ff', boy: 1.4 }); }); // başındaki şapka havalanıp büyür
    if (p > .20 && p < .46) { const k = yum(.20, .40, p); D.grup.position.set(G.X, G.Y + 1.6 + sin(k * PI * .5) * 2.4, G.Z - 2.4); D.grup.scale.setScalar(.22 + .62 * k); D.eg = .5 * k; D.agiz(1); }
    if (p >= .46 && p < .66) { const k = yum(.46, .54, p); D.grup.position.y = G.Y + 4.0 * (1 - k); D.eg = .5 * (1 - k); an('yut', p > .53, () => { h.grup.visible = false; G.gor = 'dev'; D.ez(1.6); D.agiz(0); D.dol(.35); ses('dev_bitis', { guc: .4 }); ses('hop', { guc: 1, hiz: .6 }); KAMERA.it(6, .18); ef('toz', G.X, .1, G.Z - 2, { n: 14, boy: .8 }); ef('halka', G.X, .2, G.Z - 2.4, { boy: 3.4, renk: '#e0c0ff', yatik: true }); D.goz('mutlu'); }); }
    if (p >= .66) { const k = yum(.68, .86, p); D.grup.position.set(G.X, G.Y + sin(PI * k) * 2.2, G.Z + KAR(-2.4, HZ, k)); an('kon', p > .86, () => { D.ez(1.3); D.dol(0); D.goz('bagir'); D.agiz(1); KAMERA.it(5, .16); ses('homur', { guc: 1 }); F.seyirci(1); }); }
    d.x = G.X; d.z = G.Z + (p < .66 ? -2.4 : HZ);
  };

  /* ================= PERDE 3 ================= */
  F.p3Basla = d => { F.goster('dev'); G.h.grup.visible = false; G.sh.kp.visible = false; const D = G.dv; d.x = G.X; d.z = G.Z + HZ; d.r = 2.15; d.boy = 4.4; D.grup.position.set(d.x, G.Y, d.z); D.grup.scale.setScalar(.84); D.eg = 0; D.sis = 0; D.yamaTak(); D.goz('hinzir'); D.agiz(.3); G.dolu = KAYIP.bayrak.bitir ? 9 : 0; G.dostNo = G.dolu ? 4 : 0; G.kutT = .3; G.salT = 4; G.salNo = 0; G.sayac = 0; st('oyna'); G.hal = 'dinlen'; G.halT = 0; G.kam = { x: G.X, z: G.Z + HZ - 2.1 }; if (KAMERA.dev) KAMERA.dev(G.kam); G.siraDost = ZORLUK.kademe > 1 ? [2, 0, 3, 1, 4] : [0, 1, 2, 3, 4];
    d.ders('hokus_3', { ok: () => G.dolu >= 1, sn: 4 }); G.ilk = true; };
  const agizX = () => G.X, agizZ = () => G.Z + HZ + 1.75;
  function kutuAt() { // seyirci tavşanlardan biri armağan fırlatır
    const k = G.ku.find(q => q.hal === 'bos'); if (!k) return; const T = G.sh.T, i = Math.floor(G.d.rnd() * T.length), t = T[i]; let x, z, n = 0; do { x = (G.d.rnd() * 2 - 1) * 3.8; z = -.6 + G.d.rnd() * 3.4; } while (n++ < 14 && (hyp(G.X + x - OYUNCU.x, G.Z + z - OYUNCU.z) < 1.6 || G.ku.some(q => q !== k && q.hal !== 'bos' && hyp(q.x - G.X - x, q.z - G.Z - z) < 1.8)));
    t.v = 5; k.hal = 'gelir'; k.t = 0; k.x0 = G.X + t.x; k.z0 = G.Z + t.z; k.x1 = G.X + x; k.z1 = G.Z + z; k.x = k.x0; k.z = k.z0; k.grup.visible = true; k.i = isr({ tur: 'halka', x: k.x1, z: k.z1, r: 1.05, anlam: 'deger' }); ses('hop', { guc: .5, hiz: 1.2 });
  }
  function kutuVur(k, o) {
    if (k.hal !== 'yer' || o.yoldas || o.kaynak && o.kaynak !== OYUNCU) return false; const a = Math.atan2(agizX() - k.x, agizZ() - k.z), f = abs(SAVAS.sar(o.yon - a)); k.ezV = -9;
    if (f < 1.35) { elSil(); k.hal = 'ucar'; k.t = 0; k.x0 = k.x; k.z0 = k.z; k.v.dokunulmaz = true; SAVAS.cikar(k.v); k.i = bit(k.i, true); k.sn = .32 + hyp(k.x - agizX(), k.z - agizZ()) * .045; k.yn = o.yon; ses('firlat', { guc: .8 }); if (G.hal !== 'hik') { G.dv.agiz(1); G.dv.goz('sevinc'); G.dv.agiz(1); } }
    else { k.kx = sin(o.yon) * 7; k.kz = cos(o.yon) * 7; }
    return true;
  }
  function yut(d, k, n) { // bir armağan daha: karnı şişer, dikişi atar
    const D = G.dv, once = Math.floor(G.dolu + .001); G.dolu = min(N, G.dolu + n); D.dol(G.dolu / N * .95); D.ez(1.0); D.agiz(.1); D.goz('mutlu'); G.yutT = .7; ses('hop', { guc: 1, hiz: .55 }); ses('kalp', { guc: .5, hiz: .8 }); v3.set(0, 1.4, 2.2).applyMatrix4(D.grup.matrixWorld); ef('patla', v3.x, v3.y - G.Y, v3.z, { boy: .9, renk: '#ffe27a', n: 12 }); ef('halka', v3.x, v3.y - G.Y, v3.z, { boy: 1.6, renk: '#ffffff' }); KAMERA.it(3, .12); F.seyirci(.5); d.basardi();
    const y = Math.floor(G.dolu + .001); if (y > once) { if (y % 2 === 0) { D.yamaAt(y / 2 - 1); D.yamaYer(y / 2 - 1, v3); ef('kivilcim', v3.x, v3.y - G.Y, v3.z, { n: 9, boy: .7, renk: '#fff0c8' }); ses('tak', { guc: .8, hiz: 1.4 }); G.hikBek = .55; } }
  }
  F.vur3 = (d, o) => { if (G.st === 'son') { if (o.yoldas) return false; o.guc = .001; o.agir = true; G.sonVurus = o.yon; G.bitir = true; return; } if (G.st !== 'oyna' || o.yoldas) return false; o.guc = .001; G.dv.ez(.35); if (G.hal !== 'hik') G.gidT = .5; const e = G.dolu; G.dolu = min(Math.floor(e + .001) + .96, e + .03); };
  F.kendi3 = d => { if (G.st !== 'oyna' || G.hal !== 'dinlen' || G.dolu >= N) return false; yut(d, null, d.toplamSure > 140 ? 4 : 2); return true; };
  function seritVur(o) { if (o.yoldas || !G.serit.visible) return false; G.serS = (G.serS || 0) + 1; G.dv.ez(.6); G.dv.goz('saskin'); G.dv.agiz(1); ses('homur', { guc: .5, hiz: 1.5 }); if (G.serS === 4) { yut(G.d, null, 1); serSil(); } return true; }
  function serSil() { G.dv.dil(0); G.dv.siper(0); G.serV.forEach(v => SAVAS.cikar(v)); if (G.serit.visible) G.serKap = .001; }
  function halGec(a) { G.hal = a; G.halT = 0; G.an = {}; }

  F.p3 = (d, dt) => {
    const D = G.dv, u = OYUNCU; G.t += dt; G.halT += dt; G.spot = d; d.x = G.X; d.z = G.Z + HZ; d.kapali = false;
    if (G.st === 'oyna') {
      if (G.hikBek > 0 && (G.hikBek -= dt) <= 0) { emSil(); serSil(); G.uyI = bit(G.uyI, true); if (G.dolu >= N - .01) G.sonra = true; halGec('hik'); }
      const canli = G.ku.filter(k => k.hal === 'yer' || k.hal === 'gelir').length; if ((G.kutT -= dt) < 0 && canli < 2 && G.dolu < N && G.hal !== 'hik') { kutuAt(); G.kutT = canli ? 4.6 : 2.9; }
      if (G.yutT > 0 && (G.yutT -= dt) <= 0 && G.hal === 'dinlen') { D.goz('hinzir'); D.agiz(.35); }
      const T = G.halT;
      if (G.hal === 'dinlen') { D.eg += (0 - D.eg) * min(1, dt * 6); D.kolL = D.kolR = 0; if (G.gidT > 0) { G.gidT -= dt; an('gid', 1, () => { D.goz('sevinc'); ses('gulme', { guc: .5, hiz: .7 }); }); } if (T > .7 * ZORLUK.bekle()) { G.salNo++; halGec(['em', 'el', 'serit', 'el'][(G.salNo - 1) % 4]); } }
      else if (G.hal === 'em') { // derin nefes: önce geriye yaslanır, sonra çeker
        const uy = 1.05 * uyar(); an('u', 1, () => { D.goz('hinzir'); D.agiz(.25); ses('uyari', { guc: .9 }); G.uyI = isr({ tur: 'daire', x: agizX(), z: agizZ() + .5, r: 2.0, anlam: 'kac', sure: uy + 3, dolar: false }); });
        if (T < uy) { D.eg = -.22 * yum(0, uy, T); D.sis = .12 * yum(0, uy, T); D.kolL = D.kolR = .7 * yum(0, uy, T); }
        else { an('e', 1, () => { D.goz('bagir'); D.agiz(1); D.em(1); }); D.eg = .10; D.sis = 0; ses('fuu', { guc: .5, ara: .35 }); const g = (d.yardimDuzey >= 2 ? 1.0 : 1.7) * dt, ax = agizX() - u.x, az = agizZ() - u.z, m = hyp(ax, az) || 1; if (u.durum !== 'dusuk' && u.durum !== 'tasin' && G.yutF === undefined) { u.x += ax / m * g; u.z += az / m * g; }
          G.ku.forEach(k => { if (k.hal === 'yer') { const bx = agizX() - k.x, bz = agizZ() - k.z, q = hyp(bx, bz); if (q > 3.0) { k.x += bx / q * dt * .9; k.z += bz / q * dt * .9; } } });
          if ((G.ruzT = (G.ruzT || 0) - dt) < 0) { G.ruzT = .05; const a = (G.d.rnd() - .5) * 2.0, r = 6 + G.d.rnd() * 3; G.ruz.push({ a, r, y: .3 + G.d.rnd() * 1.6, id: 'hr' + (G.ruzNo = (G.ruzNo + 1) % 14) }); }
          if (m < 1.35 && u.durum !== 'dusuk' && u.durum !== 'tasin' && G.yutF === undefined) { G.yutF = 0; u.kilitle(true); if (u.k) u.k.grup.visible = false; D.agiz(.05); D.goz('saskin'); D.ez(1.2); ses('hop', { guc: 1, hiz: .5 }); }
          if (T > uy + 3 && G.yutF === undefined) { emSil(); halGec('dinlen'); D.goz('hinzir'); D.agiz(.35); } }
      } else if (G.hal === 'el') { // gökten üç şaplak: her seferinde Feza'nın durduğu yere
        an('u', 1, () => { D.goz('hinzir'); D.agiz(.5); G.sap = []; ses('gulme', { guc: .7, hiz: .7 }); }); const sn = 1.0 * uyar(); for (let i = 0; i < 4; i++) an('s' + i, T > .15 + i * .7, () => { G.sap.push({ x: u.x, z: u.z, t: 0, sn, i: isr({ tur: 'daire', x: u.x, z: u.z, r: 1.45, anlam: 'kac', sure: sn, dolar: true }) }); ses('uyari', { guc: .7, hiz: 1 + i * .1 }); D.ez(-.3); });
        D.kolL = 1.6 * abs(sin(T * 3.7)); D.kolR = 1.6 * abs(cos(T * 3.7)); if (T > 2.4 + sn) halGec('dinlen'), D.goz('hinzir'), D.agiz(.35);
      } else if (G.hal === 'serit') { // şapkanın siperi halı gibi açılıp Feza'ya çarpar
        const uy = 1.2 * uyar(); an('u', 1, () => { G.serA = kis(agla({ x: G.X, z: G.Z + HZ }, u), -.85, .85); D.goz('kizgin'); D.agiz(.2); D.siper(1); ses('uyari', { guc: .9 }); const s = sin(G.serA), c = cos(G.serA); G.uyI = isr({ tur: 'cizgi', x: G.X + s * 1.9, z: G.Z + HZ + c * 1.9, yon: G.serA, boy: 9.6, en: 2, anlam: 'kac', sure: uy, dolar: true }); });
        if (T < uy) { D.eg = -.20 * yum(0, uy * .9, T); D.kolL = D.kolR = 1.1 * yum(0, uy, T); }
        else { an('v', 1, () => { G.uyI = null; D.siper(0); D.ez(.9); D.eg = .22; const s = sin(G.serA), c = cos(G.serA); G.serit.visible = true; G.serit.position.set(G.X + s * 1.9, G.Y + .04, G.Z + HZ + c * 1.9); G.serit.rotation.y = G.serA; G.serT = 0; G.serS = 0; G.serKap = 0; d.vurKutu({ bicim: { tur: 'cizgi', x: G.X + s * 1.9, z: G.Z + HZ + c * 1.9, yon: G.serA, boy: 9.4, en: 1.9 }, itme: 2.4, guc: d.yardimDuzey < 2 ? 2 : 1 }); ses('vurAgir', { guc: 1 }); KAMERA.it(6, .18); for (let i = 1; i < 6; i++) ef('toz', G.X + s * (1.9 + i * 1.7), .1, G.Z + HZ + c * (1.9 + i * 1.7), { n: 5, boy: .5 }); G.serV.forEach(v => { v.x = G.X + s * (1.9 + v.u); v.z = G.Z + HZ + c * (1.9 + v.u); SAVAS.ekle(v); }); G.serH = isr({ tur: 'halka', x: G.serV[0].x, z: G.serV[0].z, r: 1.25, anlam: 'deger', sure: 3 }); D.goz('yorgun'); D.agiz(.5); D.dil(.9); });
          D.eg += (.12 - D.eg) * min(1, dt * 5); if (T > uy + 3.1 || !G.serit.visible || G.serKap) { serSil(); D.dil(0); halGec('dinlen'); D.goz('hinzir'); D.agiz(.35); } }
      } else if (G.hal === 'hik') hik(d, dt, T);
    } else if (G.st === 'sis') { // tıka basa doldu: dikişler tek tek atar
      const T = G.t; D.sis = yum(0, 1.8, T); D.dol(1); D.eg = 0; D.goz('uykulu'); D.agiz(.4 + .3 * sin(T * 6)); D.kolL = D.kolR = 1.2 * yum(0, 1, T); for (let i = 0; i < 5; i++) an('d' + i, T > .3 + i * .26, () => { D.yamaAt(i); D.yamaYer(i, v3); ef('kivilcim', v3.x, v3.y - G.Y, v3.z, { n: 8, boy: .6, renk: '#fff0c8' }); ses('tak', { guc: .9, hiz: 1 + i * .12 }); D.ez(-.35); });
      if (T > 1.9) { st('son'); soyle('hokus_son', { oncelik: 2 }); G.sonI = isr({ tur: 'halka', x: G.X, z: G.Z + HZ + 2.5, r: 1.5, anlam: 'git' }); G.sonE = window.ISARET && ISARET.el ? ISARET.el(G.X, G.Z + HZ + 2.4, { tur: 'vur', y: G.Y + 1.2 }) : null; }
    } else if (G.st === 'son') { const c = G.t % 1.5; D.sis = 1 + .16 * yum(0, 1.1, c) * (1 - yum(1.2, 1.4, c)); D.eg = -.14 * yum(0, 1.1, c) * (1 - yum(1.2, 1.4, c)); D.agiz(.25 + .6 * yum(.2, 1.1, c)); if (Math.floor(G.t / 1.5) !== Math.floor((G.t - dt) / 1.5)) { ses('fuu', { guc: .5, hiz: 1.3 }); D.ez(-.3); } if (G.t > 9 && (u.vurus || u.yetenekte)) G.bitir = true; /* uzun süre ulaşamayana: uzaktan savurması da yeter */ if (G.bitir) { G.bitir = false; sonSil(); d.evreBitir(); } }
    saplak(d, dt); if (G.yutF !== undefined) { G.yutF += dt; u.x = G.X; u.z = agizZ(); if (G.yutF > .55) { an('tukur', 1, () => { D.agiz(1); D.ez(-1.1); u.kilitle(false); if (u.k) u.k.grup.visible = true; ses('patla', { guc: .8 }); u.vurul({ guc: 1, yon: 0, itme: 0, kaynak: d }); if (u.durum !== 'dusuk') u.tasi({ x: G.X + (d.rnd() - .5) * 3, z: G.Z + 2.2, yay: 2.4, sn: .8 }); ef('puf', G.X, 1.3, agizZ() + .3, { renk: '#d9b8ff', boy: 1.2 }); }); G.yutF = undefined; emSil(); halGec('dinlen'); D.goz('hinzir'); D.agiz(.35); } }
    kutular(d, dt);
  };
  function saplak(d, dt) { const m = G.sap; if (!m) return; m.forEach((s, i) => { s.t += dt; const e = G.eld[i], k = kis((s.t - s.sn + .32) / .32, 0, 1), c = kis((s.t - s.sn - .35) / .3, 0, 1); e.visible = s.t > s.sn - .32 && c < 1; e.position.set(s.x, G.Y + .55 + 9 * (1 - k * k) + c * c * 9, s.z); const z = s.v ? .35 * Math.exp(-(s.t - s.sn) * 9) : 0; e.scale.set(1.25 * (1 + z), 1.25 * (1 - z), 1.25 * (1 + z)); if (!s.v && s.t >= s.sn) { s.v = 1; d.vurKutu({ bicim: { tur: 'daire', x: s.x, z: s.z, r: 1.45 }, itme: 1.6, guc: d.yardimDuzey < 2 ? 2 : 1 }); ses('vurAgir', { guc: .9 }); KAMERA.it(4, .13); ef('toz', s.x, .1, s.z, { n: 9, boy: .5 }); ef('halka', s.x, .15, s.z, { boy: 1.8, renk: '#fff6ec', yatik: true }); } }); if (m.length > 3 && m[3].t > m[3].sn + .7) sapSil(); }
  function sapSil() { if (G.sap) G.sap.forEach((s, i) => { bit(s.i, true); if (G.eld[i]) G.eld[i].visible = false; }); G.sap = null; }
  function emSil() { sapSil(); G.dv.em(0); G.dv.sis = 0; G.uyI = bit(G.uyI, true); if (G.yutF !== undefined) { G.yutF = undefined; OYUNCU.kilitle(false); if (OYUNCU.k) OYUNCU.k.grup.visible = true; } }
  function sonSil() { G.sonI = bit(G.sonI, true); elSil(); }
  function elSil() { if (G.sonE && G.sonE.bitir) G.sonE.bitir(); G.sonE = null; }
  function kutular(d, dt) {
    G.ku.forEach(k => {
      if (k.hal === 'bos') return; k.t += dt; k.ezV += (-k.ez * 230 - k.ezV * 12) * dt; k.ez += k.ezV * dt; let y = 0, rx = 0, s = 1;
      if (k.hal === 'gelir') { const q = min(1, k.t / .85); k.x = KAR(k.x0, k.x1, q); k.z = KAR(k.z0, k.z1, q); y = sin(PI * q) * 3.2; rx = q * 2 * PI; if (q >= 1) { k.hal = 'yer'; k.t = 0; k.kx = k.kz = 0; k.ezV = -8; k.v.x = k.x; k.v.z = k.z; k.v.dokunulmaz = false; SAVAS.ekle(k.v); ses('tak', { guc: .5 }); ef('toz', k.x, .1, k.z, { n: 4, boy: .3 }); if (G.ilk && window.ISARET && ISARET.el) { G.ilk = false; G.sonE = ISARET.el(k.x + .75, k.z + .55, { tur: 'vur', y: G.Y + .3 }); } } }
      else if (k.hal === 'yer') { if (k.kx || k.kz) { k.x += k.kx * dt; k.z += k.kz * dt; const e = Math.exp(-4 * dt); k.kx *= e; k.kz *= e; const dx = k.x - G.X, dz = k.z - G.Z, m = hyp(dx, dz); if (m > 5.6) { k.x = G.X + dx / m * 5.6; k.z = G.Z + dz / m * 5.6; k.kx *= -.6; k.kz *= -.6; } } y = abs(sin(k.t * 3.4)) * .12; k.v.x = k.x; k.v.z = k.z; if (k.i) { k.i.x = k.x; k.i.z = k.z; } }
      else if (k.hal === 'ucar') { const q = min(1, k.t / k.sn); k.x = KAR(k.x0, agizX(), q); k.z = KAR(k.z0, agizZ() + .2, q); y = sin(PI * q) * 1.9 + q * 1.0; rx = q * 9; s = 1 - .5 * yum(.7, 1, q); if (q >= 1) { k.hal = 'bos'; k.grup.visible = false; k.i = bit(k.i, true); if (G.st === 'oyna') yut(d, k, 1); return; } }
      const e = kis(k.ez, -.4, .4); k.grup.position.set(k.x, G.Y + y, k.z); k.grup.rotation.set(rx, k.no * .5 + .2, 0); k.grup.scale.set(s * (1 - e * .5), s * (1 + e), s * (1 - e * .5)); if (window.EFEKT && EFEKT.golge) EFEKT.golge('hku' + k.no, k.x, k.z, .6 * max(.4, 1 - y * .15));
    });
  }
  function kutuSil() { G.ku.forEach(k => { SAVAS.cikar(k.v); k.v.dokunulmaz = true; k.i = bit(k.i, true); if (k.hal !== 'bos') { k.hal = 'bos'; k.grup.visible = false; ef('puf', k.x, .6, k.z, { renk: '#ffe9a8', boy: .8 }); } }); }

  /* ---------- HIK! eski bir dost fırlar, tek hareketini yapar ---------- */
  function hik(d, dt, T) {
    const D = G.dv; an('hik', 1, () => { const ad = DOST[G.siraDost[G.dostNo % 5]]; G.ds = Object.assign({ ad, yan: G.dostNo % 2 ? -1 : 1 }, G.dostlar[ad]); G.dostNo++; D.ez(-1.5); D.goz('saskin'); D.agiz(1); D.eg = 0; D.kolL = D.kolR = .9; ses('hop', { guc: 1, hiz: 1.5 }); ses('boing', { guc: .8 }); if (G.dostNo === 1) soyle('hokus_dostlar'); d.sahneGrup.add(G.ds.grup); G.ds.grup.visible = true; if (G.ds.kk) { G.ds.kk.yuz && G.ds.kk.yuz.hal('sevinc'); } ef('puf', G.X, 4.6, G.Z + HZ, { renk: '#fff0b0', boy: 1.5 }); F.seyirci(1); G.an.hik = 1; });
    const o = G.ds, g = o.grup, s = 2.5 / o.boy, hx = G.X + o.yan * (o.ad === 'takir' ? 2.2 : 3.3), hz = G.Z + HZ + (o.ad === 'takir' ? 2.9 : 2.5), k = kis(T / .55, 0, 1), sn = 2.7; let yat = 0, vz = 0;
    const vr = kis((T - .95) / .16, 0, 1) * (1 - yum(1.2, 1.5, T)), ge = yum(.62, .92, T) * (1 - yum(.93, 1.0, T)), cik = yum(sn - .45, sn, T), a = Math.atan2(G.X - hx, G.Z + HZ + 1 - hz);
    g.position.set(KAR(G.X, hx, k) - sin(a) * ge * .4 + sin(a) * vr * .8, G.Y + sin(PI * k) * 1.4 + (1 - k) * 4.2 + sin(PI * cik) * 1.2 + (T > 1.6 ? abs(sin(T * 9)) * .25 * (1 - cik) : 0), KAR(G.Z + HZ, hz, k) - cos(a) * ge * .4 + cos(a) * vr * .8); const q = s * (.35 + .65 * k) * (1 - .98 * cik); g.scale.set(q * (1 + ge * .18 - vr * .1), q * (1 - ge * .22 + vr * .16), q * (1 + ge * .18 - vr * .1)); g.rotation.set(ge * -.25 + vr * .35, T < 1.45 ? a * yum(.4, .7, T) : a * (1 - yum(1.45, 1.75, T)), 0);
    if (o.m) o.m.guncelle(dt);
    an('kon', T > .55, () => { ses('tak', { guc: .7 }); ef('toz', hx, .1, hz, { n: 8, boy: .5 }); });
    an('is', T > .95, () => { const mx = agizX() + o.yan * .7, mz = agizZ() + .1; KAMERA.it(5, .16); D.goz('sersem'); D.agiz(.9); switch (o.ad) {
      case 'virak': cekDil(hx, hz); ses('hop', { guc: 1, hiz: .8 }); break; case 'kabuk': ses('sek', { guc: 1 }); D.ez(1); ef('kivilcim', mx, 1.6, mz, { n: 12, boy: .9, renk: '#fff0a0' }); break; case 'takir': ses('vurTas', { guc: 1, hiz: .7 }); D.ez(-1.8); ef('halka', mx, .5, mz, { boy: 2.6, renk: '#dfe6ff' }); break;
      case 'ucurtma': ses('fuu', { guc: 1 }); D.yan = .22 * o.yan; ef('halka', G.X, 2, G.Z + HZ, { boy: 3, renk: '#ffb0d8', yatik: true }); break; default: ses('ates', { guc: 1 }); ef('buyu', mx, 1.7, mz, { boy: 1.8 }); if (window.EFEKT && EFEKT.buyu) EFEKT.buyu('ates', { x: mx, y: G.Y + 1.7, z: mz + .3 }, { boy: 1.7 }); } ef('patla', mx, 1.7, mz, { boy: 1.1, renk: '#ffe27a', n: 12 }); });
    if (T > 1.4) D.yan += (0 - D.yan) * min(1, dt * 5); an('el', T > 1.55, () => { ses('gulme', { guc: .6 }); if (o.kk && o.kk.yuz) o.kk.yuz.hal('mutlu'); }); D.kolL = D.kolR = .9 * (1 - yum(2, sn, T));
    if (T >= sn) { ef('puf', hx, .8, hz, { renk: '#fff0b0', boy: 1 }); g.visible = false; g.removeFromParent(); if (o.kk && o.kk.yuz) o.kk.yuz.hal('dur'); if (G.dil) { G.dil.visible = false; } D.goz('hinzir'); D.agiz(.35); G.ds = null; if (G.sonra) { G.sonra = false; kutuSil(); st('sis'); } else halGec('dinlen'); }
  }
  /* Kral Vırak dilini şapkanın ağzına takar */
  function cekDil(hx, hz) { if (!G.dil) G.dil = SEKIL.ag([{ g: SEKIL.boru([[0, 0, 0], [0, .12, .5], [0, 0, 1]], .13, .13, { kes: 9, seg: 8 }), renk: '#ff7f92', tur: 'parlak' }], { kalin: 3 }); const x = agizX(), z = agizZ(), a = Math.atan2(x - hx, z - hz); G.d.sahneGrup.add(G.dil); G.dil.visible = true; G.dil.position.set(hx + sin(a) * .7, G.Y + 1.2, hz + cos(a) * .7); G.dil.rotation.y = a; G.dil.scale.z = hyp(x - hx, z - hz) - .3; G.dilT = .55; }

  /* ---------- her kare ---------- */
  F.canlan3 = (d, dt, e) => {
    G = F.G; if (!G.ruz) { G.ruz = []; G.ruzNo = 0; } const D = G.dv; if (D.grup.visible) { D.guncelle(dt); if (G.gor === 'dev' && d.durum !== 'bitiris' && d.durum !== 'dostluk') { D.grup.position.x = G.X; D.kk.yuz.bak(kis((OYUNCU.x - G.X) / 5, -1, 1), -.6); D.grup.rotation.y = kis((OYUNCU.x - G.X) * .05, -.25, .25); if (window.EFEKT && EFEKT.golge) EFEKT.golge('hdv', G.X, D.grup.position.z, 2.7 * max(.5, D.grup.scale.x)); } }
    if (G.dilT > 0 && (G.dilT -= dt) <= 0 && G.dil) G.dil.visible = false;
    if (G.serit.visible) { G.serT += dt; const k = G.serKap ? 1 - min(1, (G.serKap += dt) / .22) : min(1, G.serT / .12); G.serit.scale.set(1, 1 + (1 - k) * 2, max(.02, k * 9.4)); if (G.serKap && k <= 0) { G.serit.visible = false; G.serKap = 0; if (G.serH) G.serH = bit(G.serH, true); } }
    for (let i = G.ruz.length - 1; i >= 0; i--) { const r = G.ruz[i]; r.r -= dt * (7 + 14 / max(1, r.r)); if (r.r < .5) { G.ruz.splice(i, 1); continue; } if (window.EFEKT && EFEKT.iz) { v3.set(agizX() + sin(r.a) * r.r, G.Y + KAR(1.4, r.y, min(1, r.r / 4)), agizZ() + cos(r.a) * r.r); EFEKT.iz(r.id, v3, { renk: '#f4e8ff', boy: .07, sure: .28 }); } }
    if (G.ucan) ucanlar(dt);
  };

  /* ---------- HAPŞU ---------- */
  function ucanlar(dt) { let c = 0, t = 14; G.ucan.forEach(u => { u.vy -= 13 * dt; u.x += u.vx * dt; u.y += u.vy * dt; u.z += u.vz * dt; u.r += u.dr * dt; if (u.y < 0 && u.vy < 0) { u.y = 0; u.vy = u.tav ? 4.2 + (u.vy < -6 ? 1 : 0) : 0; u.vx *= u.tav ? .8 : .1; u.vz *= u.tav ? .8 : .1; u.dr = 0; if (u.tav) { u.r = 0; u.ez = -.25; } else u.r = PI / 2; } u.ez = (u.ez || 0) * Math.exp(-9 * dt); if (u.tav) { if (t < 20) G.sh.tv.koy(t++, u.x - G.X, u.y + .35, u.z - G.Z, u.yon, .8, u.y > 1.5 ? u.r : 0, u.ez); } else if (c < 10) G.cor.koy(c++, u.x, G.Y + u.y + .15, u.z, u.yon, 1.1, u.r); }); G.sh.tv.yaz(); G.cor.yaz(); }
  F.bitiris = (d, p, dt) => {
    const D = G.dv, h = G.h, t = d.t; an('k', 1, () => { G.st = 'bitiris'; G.an = { k: 1 }; kutuSil(); serSil(); sonSil(); emSil(); KAMERA.cerceve({ x: G.X, z: G.Z - 1.6, boy: 10.2, sure: .8 }); D.yan = 0; ses('fuu', { guc: 1, hiz: .8 }); }); D.grup.visible = true;
    if (t < 1.75) { const k = yum(.1, 1.6, t); D.sis = 1 + .45 * k + .05 * sin(t * 30) * k; D.eg = -.34 * k; D.goz('uykulu'); D.agiz(.3 + .7 * k); D.kolL = D.kolR = 1.2 + .5 * k; d.x = G.X; d.z = G.Z + HZ; an('ha', t > .75, () => ses('fuu', { guc: 1, hiz: 1.2 })); an('haa', t > 1.25, () => ses('fuu', { guc: 1, hiz: 1.5 })); return; }
    an('hapsu', 1, () => {
      D.goz('bagir'); D.agiz(1); D.ez(-1.9); D.sis = 0; D.dol(0); D.eg = .45; D.em(1); KAMERA.it(6, .18); if (KAMERA.yaklas) KAMERA.yaklas(1.1, .5); ses('patla', { guc: 1 }); ses('dev_bitis', { guc: 1 }); F.seyirci(1); if (window.EFEKT) { if (EFEKT.hava) EFEKT.hava('konfeti', { yogun: 1.6 }); if (EFEKT.konfeti) EFEKT.konfeti(v3.set(G.X, G.Y + 2, agizZ())); } for (let i = 0; i < 5; i++) ef('patla', G.X + (i - 2) * 1.2, 1.4 + (i % 2), agizZ() + .6 + (i % 3) * .7, { boy: 1.3, renk: ['#ff6f9c', '#ffd23a', '#5ad0e8', '#8fe05a', '#c08aff'][i], n: 14 }); ef('halka', G.X, 1.4, agizZ() + .5, { boy: 4.5, renk: '#ffffff' });
      G.ucan = []; for (let i = 0; i < 16; i++) { const tav = i % 8 < 3, a = (d.rnd() - .5) * 2.1, q = 4 + d.rnd() * 6; G.ucan.push({ tav, x: G.X, y: 1.4, z: agizZ(), vx: sin(a) * q, vz: cos(a) * q, vy: 5 + d.rnd() * 6, r: 0, dr: 6 + d.rnd() * 8, yon: a }); }
      d.r = .9; OYUNCU.koru(6); OYUNCU.geri(0, 7); if (OYUNCU.k) OYUNCU.anim('vurul', { gec: .03 }); G.isik.visible = true; h.grup.visible = true; G.gor = 'hokus'; h.sapka(false); h.oynat('firla', { cabuk: .7 }); G.hsT = 0; });
    G.hsT += dt; const T = G.hsT, k = min(1, T / 1.15); d.x = G.X + 1.9 * k; d.z = KAR(agizZ(), G.Z - .4, k); h.grup.position.y = G.Y + sin(PI * k) * 3.4 + (1 - k) * 1.2; h.grup.rotation.y = 0; an('hkon', k >= 1, () => { h.oynat('dus', { cabuk: 1 }); ses('duste', { guc: 1 }); ef('toz', d.x, .1, d.z, { n: 9, boy: .5 }); }); if (k >= 1) h.grup.position.y = G.Y;
    D.eg += (0 - D.eg) * min(1, dt * 3); if (T > .5) { D.em(0); D.kolL += (0 - D.kolL) * min(1, dt * 4); D.kolR = D.kolL; }
    /* şapka söner, küçülür, sahibinin başına konar */
    const s = yum(.9, 2.3, T), j = yum(2.2, 3.2, T); an('ufal', T > .9, () => { D.goz('uykulu'); ses('fuu', { guc: .8, hiz: 1.6 }); }); D.grup.scale.setScalar(KAR(.84, .27, s)); D.grup.rotation.y = s * 4 * PI; D.grup.position.set(KAR(G.X, d.x, j), G.Y + sin(PI * j) * 1.6 + j * 1.5, KAR(G.Z + HZ, d.z, j) + (s - j) * 1.6 * (1 - j)); an('goz', T > 2.0, () => D.goz('mutlu')); an('tak', j >= .97, () => { D.grup.visible = false; h.sapka(true); h.oynat('saskin'); h.kirp(); ses('tak', { guc: 1 }); ef('kivilcim', d.x, 2.6, d.z, { n: 10, boy: .8, renk: '#ffe27a' }); });
    const w = min(1, T / 1.4); G.isik.position.set(G.X - 1.6 * w, G.Y + 1.4 + 1.5 * sin(w * PI * .5) + sin(T * 2.5) * .12, KAR(agizZ(), G.Z - .8, w)); G.isik.scale.setScalar(.9 + .12 * sin(T * 6)); if (Math.floor(T * 7) !== Math.floor((T - dt) * 7)) ef('kivilcim', G.isik.position.x, G.isik.position.y - G.Y, G.isik.position.z, { n: 3, boy: .6, renk: '#ffe27a' });
  };
  F.dostluk = (d, p, dt) => {
    const h = G.h, t = d.t, u = OYUNCU; an('dk', !G.an.dk, () => { G.st = 'dost'; G.dv.grup.visible = false; h.grup.visible = true; h.sapka(true); h.oynat('otur'); KAMERA.cerceve({ x: d.x - .4, z: d.z + .5, boy: 5.6, sure: 1.1 }); ses('gulme', { guc: .2, hiz: .7 }); u.kilitle(true); G.dx = u.x; G.dz = u.z; const Y = window.YOLDAS && YOLDAS.simdi; if (Y && Y.k && Y.k.oynat) G.yl = Y; });
    h.grup.position.y = G.Y; h.grup.rotation.y += (0 - h.grup.rotation.y) * min(1, dt * 5); const k = yum(0, 1.3, t); u.x = KAR(G.dx, d.x - 1.75, k); u.z = KAR(G.dz, d.z + .45, k); u.yon = KAR(Math.atan2(d.x - 1.75 - G.dx, d.z + .45 - G.dz) * (k < .97 ? 1 : 0), 1.2, yum(1.1, 1.5, t)); u.vx = k < 1 && t < 1.3 ? (d.x - 1.75 - G.dx) / 1.3 : 0; u.vz = k < 1 && t < 1.3 ? (d.z + .45 - G.dz) / 1.3 : 0;
    an('yl', t > .6 && G.yl, () => { G.yl.x = d.x + 1.5; G.yl.z = d.z - .1; try { G.yl.k.oynat('sevin'); } catch (e) { } });
    an('isik', t > 1.5, () => { G.isik.userData.x = G.isik.position.clone(); }); if (t > 1.5) { const q = yum(1.5, 2.3, t), o = G.isik.userData.x; G.isik.position.set(KAR(o.x, u.x, q), KAR(o.y, G.Y + 2.35, q), KAR(o.z, u.z, q)); G.isik.scale.setScalar(KAR(1, .62, q)); } an('al', t > 2.3, () => { u.anim('sevin1'); ses('esyaNadir', { guc: .9 }); ef('halka', u.x, 2.2, u.z, { boy: 1.6, renk: '#ffe27a' }); });
    an('kalp', t > 2.6, () => { ef('kalp', d.x, 1.9, d.z, { n: 4 }); h.cicek(true); h.oynat('saskin'); ses('kalp', { guc: 1 }); }); an('sel', t > 3.4, () => { h.oynat('zipla', { cabuk: 1.1 }); u.anim('sevin2'); F.seyirci(1); }); an('kirp', t > 4.1, () => h.kirp()); an('bit', p >= .985, () => { u.kilitle(false); KAMERA.cerceve(null); G.isik.visible = false; if (window.EFEKT && EFEKT.hava) EFEKT.hava(null); });
  };
  F.oto3 = d => {
    const u = OYUNCU; if (G.st === 'son') return { x: G.X, z: G.Z + HZ + 2.9, yakin: .5, vur: uz(d, u) < 4.0 }; if (G.st !== 'oyna') return { x: G.X, z: G.Z + 1.5, yakin: .6 }; if (G.serit.visible && !G.serKap && G.serS < 4) { const v = G.serV[1], m = uz(v, u); return { x: v.x, z: v.z, yakin: 1.4, vur: m < 2.4 }; }
    let b = null, m = 1e9; G.ku.forEach(k => { const q = uz(k, u); if (k.hal === 'yer' && q < m) { m = q; b = k; } }); if (b) { const a = Math.atan2(b.x - agizX(), b.z - agizZ()), hx = b.x + sin(a) * 1.35, hz = b.z + cos(a) * 1.35, arka = abs(SAVAS.sar(agla(b, u) - a)) < 1.0; if (arka && m < 2.0) return { x: b.x, z: b.z, yakin: 1.3, vur: true }; return { x: hx, z: hz, yakin: .4, vur: false }; } return { x: G.X, z: G.Z + 2.6, yakin: .5, vur: false };
  };
  F.bosalt3 = d => { G = G || F.G; if (!G) return; /* hazırlanıp savaşılmamış olabilir */ emSil(); serSil(); sonSil(); G.ku.forEach(k => { SAVAS.cikar(k.v); k.i = bit(k.i, true); k.grup.removeFromParent(); }); [G.serit, G.isik, G.cor.g, G.dil, ...G.eld].forEach(m => { if (m) { m.removeFromParent(); m.traverse(q => { if (q.geometry && !q.isInstancedMesh) q.geometry.dispose(); }); } }); G.kutuG.forEach(g => g.dispose()); for (const a in G.dostlar) { const o = G.dostlar[a]; o.grup.removeFromParent(); o.grup.position.set(0, 0, 0); o.grup.rotation.set(0, 0, 0); o.grup.scale.setScalar(1); o.kk.bosalt(); } G = null; };
})();
