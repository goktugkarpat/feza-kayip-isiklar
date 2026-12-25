/* Oyuncu: Feza'nın yürüyüşü, kılıcı, canı. Sahibi: savas. Kullanım: K/HAZIR_savas.md */
(function () {
  'use strict';
  var PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, kis = MV.kis, v3 = new THREE.Vector3(), P = { x: 0, y: 0, z: 0 };
  /* silah.js yoksa: süslü tahta kılıç. İnsan gözü ~50 ms altını "aynı an" sayar: savurma sesi ve hilal basışla aynı adımda başlar, isabet vurAn'da */
  var YEDEK = { zincir: [
    { anim: 'vur1', sure: .32, vurAn: .10, bicim: { tur: 'yay', r: 1.9, aci: 1.92 }, guc: 1, itme: .5, ilerle: .5 },
    { anim: 'vur2', sure: .32, vurAn: .10, bicim: { tur: 'yay', r: 1.9, aci: 1.92 }, guc: 1, itme: .5, ilerle: .5 },
    { anim: 'vur3', sure: .50, vurAn: .22, bicim: { tur: 'yay', r: 2.3, aci: 2.62 }, guc: 1.6, itme: 1.6, ilerle: .9, agir: true, sersem: .6 } ] };
  var vur = null, sira = 0, zincirT = 0, tampon = -9, bir = new Set(), dokT = 0, ayakT = 0, korT = 0, sasT = 0, tasi = null, dusT = 0, zorla = null, yet = null, korGoster = true, degK = null, degAd = null, iksirB = 0, yapiyor = null, hazir = null, silahKod = null, yedekK = null, B = {}, W = {}, giris = { x: 0, z: 0 }, geriX = 0, geriZ = 0, kilit = 0, hedefH = null, basiliT = 0, topG = null, donuyor = false, donT = 0;
  function sar(a) { return SAVAS.sar(a); }
  function toplam() { if (window.ESYA && ESYA.toplam) { topG = ESYA.toplam() || topG; } return topG || BOS; } var BOS = {};
  function oynat(ad, o) { var k = Y.k; if (!k) return; if (k.oynat) k.oynat(ad, o); else k.anim(ad, o); }
  function zincir() { var s = window.SILAH && SILAH.vurus && silahKod && SILAH.vurus[silahKod]; return s && s.zincir && s.zincir.length ? s : YEDEK; }
  /* büyücü: dibine gelene asayla dokunur; karma: 3. vuruşta öteki eldeki değnekten sihir çıkar */
  var DOKUN = [{ anim: 'vur1', sure: .36, vurAn: .11, bicim: { tur: 'yay', r: 2, aci: 2.3 }, guc: 1.1, itme: 1.5, ilerle: .15, dokun: true }, { anim: 'vur2', sure: .36, vurAn: .11, bicim: { tur: 'yay', r: 2, aci: 2.3 }, guc: 1.1, itme: 1.5, ilerle: .15, dokun: true }, { anim: 'vur3', sure: .5, vurAn: .2, bicim: { tur: 'daire', r: 2.1 }, guc: 1.7, itme: 2.6, ilerle: 0, agir: true, sersem: .7, dokun: true }];
  function sinif() { return window.SINIF ? SINIF.simdi() : 'savasci'; }
  function degnekAt(yon, h) {
    var hh = h && h.can > 0 && Math.hypot(h.x - Y.x, h.z - Y.z) < 7 ? h : SAVAS.hedef(Y.x, Y.z, yon, 6.5, 2.4), t = toplam(), n = SINIF.duzey(), k = Y.k;
    if (k && k.elKonum) k.elKonum('L', v3); else v3.set(Y.x, Y.y + 1, Y.z); v3.x += (Y.x + sin(yon) * .35 - v3.x) * .6; v3.z += (Y.z + cos(yon) * .35 - v3.z) * .6;
    SAVAS.mermi({ x: v3.x, z: v3.z, y: max(.7, v3.y - Y.y), yon: hh ? Math.atan2(hh.x - v3.x, hh.z - v3.z) : yon, hiz: 13, r: .34 + n * .05, omur: .62, takim: 'dost', kaynak: Y, guc: .75 * (t.guc || 10), itme: 1.1, sersem: .35, gorunus: 'buyu', renk: '#ff8f7a', hedef: hh || undefined, gudum: hh ? 7 : 0 });
    if (window.EFEKT) { EFEKT.patla(v3, { boy: .5, renk: '#5ff0e0', n: 7 }); EFEKT.halka(v3, { boy: .9, renk: '#ff9a86', sure: .25 }); } SAVAS.ses('sihir', { guc: .55, hiz: 1.35, ara: .05 });
  }
  function animHizi(a) { var L = window.HAREKET && HAREKET.liste, c = L && (L['sv_' + a.anim] || L[a.anim]); if (!c || !c.temas) return 1; return kis(c.temas / max(.05, a.vurAn), .8, 2.1); }
  function kademeHiz() { var t = toplam(); return kis((t.vurusHizi || 1) * (SAVAS.cosku() > 0 ? 1.22 : 1), .7, 1.7); }

  function basla(yeniYon) {
    var S = zincir(), L = S.zincir; if (ZAMAN.t - zincirT > .6) sira = 0; if (sira >= L.length) sira = 0; var a = L[sira], n = sira; sira++;
    var uz = S.uzak || a.mermi, g = GIRDI.yurume, yon = g && g.guc > .25 ? Math.atan2(g.x, g.z) : Y.yon, b = a.bicim, uzak = b.tur === 'cizgi' ? b.boy : b.r, h = SAVAS.hedef(Y.x, Y.z, yon, uz ? 6.5 : max(3.4, uzak + 1), g && g.guc > .25 ? 2.6 : 5.2);
    if (!h && g && g.guc > .25) h = SAVAS.hedef(Y.x, Y.z, yon, 1.2, 6.3);
    if (h) yon = Math.atan2(h.x - Y.x, h.z - Y.z); hedefH = h; Y.yon = yon; if (uz && h && Math.hypot(h.x - Y.x, h.z - Y.z) - h.r < 1.25 && sinif() === 'buyucu' && n % 3 < 2) { a = DOKUN[n % 3]; b = a.bicim; uzak = b.r; uz = false; } if (Y.k) Y.k.grup.rotation.y = yon;
    var hz = kademeHiz(), il = (a.ilerle === undefined ? .5 : a.ilerle) + (a.agir && toplam().ileri || 0); if (h) { var ara = Math.hypot(h.x - Y.x, h.z - Y.z) - h.r - Y.r; il = kis(ara - .7, 0, max(.9, uzak < 3.4 ? min(1.5, ara - uzak * .75) : 0)); } else il *= .55; if (S.uzak && !a.dokun) il = 0;
    vur = { a: a, n: n, t: 0, vurAn: a.vurAn / hz, sure: a.sure / hz, il: il, yon: yon, vuruldu: false, h: h }; bir.clear(); zincirT = ZAMAN.t + vur.sure; tampon = -9; Y.durum = 'vurus';
    oynat(a.anim, { cabuk: animHizi(a) * hz, gec: .035 }); SAVAS.ses('savur', { guc: a.agir ? .95 : .7, hiz: (a.agir ? .82 : 1 + n * .09) * (.97 + MV.rnd() * .06) });
    if (b.tur !== 'cizgi' && !uz) SAVAS.hilal({ x: Y.x, y: Y.y, z: Y.z, h: a.agir ? .55 : .85, yon: yon, r: b.r + .1, ic: .42, aci: b.tur === 'daire' ? 6.2 : min((b.aci || 2.2) + .5, 6.2), ters: n % 2 ? -1 : 1, egim: a.agir ? 0 : n % 2 ? .1 : -.1, renk: renk(), sure: a.agir ? .36 : .27, guc: a.agir ? 1 : n * .25, bagli: Y });
    if (a.basla) a.basla({ x: Y.x, y: Y.y, z: Y.z, yon: yon, hedef: h, oyuncu: Y }); if (Y.silah && Y.silah.parla) Y.silah.parla(a.agir ? 1 : .5);
  }
  function renk() { var l = window.SILAH && SILAH.liste && SILAH.liste[silahKod]; return SAVAS.cosku() > 0 ? '#ffb62e' : l && (l.iz || l.renk) || '#ffe07a'; }
  function isabet() {
    var a = vur.a, b = a.bicim, t = toplam(), yon = vur.yon, hdf = vur.h, vn = vur.n; vur.vuruldu = true;
    B.tur = b.tur; B.r = b.r; B.aci = b.aci || 2.4; B.boy = b.boy; B.en = b.en; B.yon = yon; var il = b.ileri || 0; B.x = Y.x + sin(yon) * il; B.z = Y.z + cos(yon) * il;
    W.kaynak = Y; W.takim = 'dost'; W.bicim = B; W.guc = a.guc * (t.guc || 10 * (1 + .04 * (Y.seviye - 1))); W.itme = a.itme; W.sersem = a.sersem || 0; W.ozellik = a.ozellik || t.ozellik || null; W.agir = !!a.agir; W.bir = bir; W.zincir = vur.n + 1; W.geriVurus = false;
    var n = a.mermi ? 0 : SAVAS.vur(W); if (a.efekt) try { a.efekt({ x: Y.x, y: Y.y, z: Y.z, yon: yon, isabet: n, hedef: hdf, oyuncu: Y, guc: W.guc, bicim: B }); } catch (e) { KAYIP.hata('silah.efekt', e); }
    if (a.agir && window.EFEKT) { var E = window.EFEKT; P.x = B.x + sin(yon) * .5; P.z = B.z + cos(yon) * .5; P.y = Y.y + .1; if (E) { E.toz(P, { n: 8, boy: .34 }); if (!n) E.halka(P, { boy: 1.3, renk: renk(), yatik: true, sure: .26, kalin: .07 }); } if (!n) { KAMERA.it && KAMERA.it(2, .1); SAVAS.ses('vurAgir', { guc: .4 }); } }
    if (vn === 2 && !a.mermi && !a.sihir && !a.sihirli && sinif() === 'karma') degnekAt(yon, hdf);
    Y.isabet = n; return n;
  }
  var ELIK = { x: 0, z: 0 };

  var Y = window.OYUNCU = {
    id: 'oyuncu', tur: 'oyuncu', takim: 'dost', x: 0, y: 0, z: 0, yon: 0, hiz: 0, r: .38, boy: 1.7, can: 5, canMax: 5, iksir: 3, iksirMax: 3, k: null, silah: null, durum: 'serbest', dokunulmaz: false, vx: 0, vz: 0, hizTaban: 4.6, dusme: 0, vurulma: 0, seviye: 1, isilti: 0, YEDEK: YEDEK,
    get silahKod() { return silahKod; }, get vurus() { return vur; },
    hazirla: function () { return hazir || (hazir = (async function () {
      var kk = window.KAYIT && KAYIT.oku && KAYIT.oku(); Y.seviye = +KAYIP.bayrak.seviye || kk && kk.seviye || 1; Y.isilti = kk && kk.isilti || 0; Y.canMax = Y.can = min(9, 5 + Math.floor(Y.seviye / 4));
      try { if (window.FEZA) { await FEZA.yukle(); Y.k = FEZA.kur(); } else { if (KARAKTER.yukle) await KARAKTER.yukle('feza'); Y.k = KARAKTER.olustur('feza', 'biz'); } } catch (e) { KAYIP.hata('OYUNCU.hazirla', e); Y.k = null; hazir = null; return; }
      SAHNE.sahne.add(Y.k.grup); Y.giydir(); })()); },
    giydir: function () { // takılı eşyayı Feza'ya koy
      var k = Y.k, T = {}, s = null; if (!k) return; if (window.ESYA && ESYA.takili) ['silah', 'baslik', 'zirh', 'pelerin', 'tilsim'].forEach(function (y) { var e = ESYA.takili(y); T[y] = e ? e.kod || e : null; });
      silahKod = zorla || T.silah || silahKod || (!window.ESYA && window.SINIF ? SINIF.silahi(SINIF.simdi()) : null); if (window.GIYSI && GIYSI.giydir) { try { GIYSI.giydir(k, window.ESYA && ESYA.giyim ? ESYA.giyim() : T); } catch (e) { KAYIP.hata('GIYSI.giydir', e); } }
      var eld = k.takili && k.takili('el'); if (k.takili && (!eld || silahKod && eld.kod && eld.kod !== silahKod)) { if (silahKod && window.SILAH && SILAH.olustur) s = SILAH.olustur(silahKod); else if (window.DONANIM) s = yedekK || (yedekK = DONANIM.yap('kilic')); if (s) { k.tak('el', s); if (eld && eld !== s && eld.bosalt && !eld.kod) eld.bosalt(); } } Y.silah = k.takili ? k.takili('el') : s; degnekTak(k);
      var t = toplam(), eski = Y.canMax; Y.canMax = min(9, 5 + (window.ESYA && ESYA.toplam ? t.kalp || 0 : Math.floor(Y.seviye / 4))); Y.iksirMax = 3 + (t.iksir || 0); if (Y.canMax !== eski) { Y.can = kis(Y.can + Y.canMax - eski, 1, Y.canMax); goster(); }
    },
    kalkan: 0, get uzakMi() { return !!zincir().uzak; },
    sinifDegisti: function (kod) { zorla = null; if (kod) silahKod = kod; sira = 0; vur = null; yet = null; if (Y.durum === 'vurus' || Y.durum === 'yetenek') Y.durum = 'serbest'; Y.giydir(); },
    yetenekBasla: function (ad, h, yeniden, on) {
      if (kilit || !(Y.durum === 'serbest' || Y.durum === 'vurus' || Y.durum === 'saskin' || Y.durum === 'yetenek' && yet && yet.t > yet.sure * .7)) return false; vur = null; donuyor = false; tampon = -9; sira = 0; geriX = geriZ = 0;
      var g = GIRDI.yurume, el = g && g.guc > .25, yon = el ? Math.atan2(g.x, g.z) : Y.yon, m = h.git || h.zipla ? 6.5 : 9, hd = SAVAS.hedef(Y.x, Y.z, yon, m, el ? 2.6 : 6.3); if (hd) yon = Math.atan2(hd.x - Y.x, hd.z - Y.z); hedefH = hd; Y.yon = yon; if (Y.k) Y.k.grup.rotation.y = yon;
      if (h.koru) korT = max(korT, h.koru); korGoster = false; Y.durum = 'yetenek'; yet = { ad: ad, t: 0, sure: yeniden ? .3 : h.kilit, yon: yon, git: yeniden || on ? 0 : h.git || 0, yurume: h.yurume || 0, zipla: h.zipla && !on ? 1 : 0, x0: Y.x, z0: Y.z, x: Y.x, z: Y.z };
      if (h.zipla && !on) { var u = hd ? kis(Math.hypot(hd.x - Y.x, hd.z - Y.z) - hd.r - .3, 0, h.zipla) : 2.2; P.x = Y.x + sin(yon) * u; P.z = Y.z + cos(yon) * u; P.r = Y.r; SAVAS.it(P, Y.r); yet.x = P.x; yet.z = P.z; }
      if (on) return true; var H = window.HAREKET && HAREKET.liste; oynat(H && (H['sv_' + ad] || H[ad]) ? ad : ad === 'hamle' ? 'agir' : ad === 'atlayis' ? 'yuvarlan' : ad === 'kasirga' ? 'agir' : 'buyu', { gec: .04 }); return true;
    },
    yetenekSure: function (sn) { if (yet) yet.sure = kis(sn, .25, .9); }, get yetenekte() { return yet; },
    silahSec: function (kod) { zorla = silahKod = kod; sira = 0; Y.giydir(); },
    koy: function (x, z, yon) { Y.x = x; Y.z = z; Y.y = SAVAS.yerY(x, z); if (yon !== undefined) Y.yon = yon; Y.vx = Y.vz = geriX = geriZ = 0; Y.ix = Y.iz = 0; vur = null; tasi = null; Y.durum = kilit ? 'sahne' : 'serbest'; giris.x = x; giris.z = z; SAVAS.ekle(Y); if (Y.k) { Y.k.grup.visible = true; yaz(0); } },
    birak: function () { SAVAS.cikar(Y); if (Y.k) Y.k.grup.visible = false; vur = tasi = null; }, tazele: function () { Y.can = Y.canMax; Y.iksir = Y.iksirMax; goster(); },
    vurul: function (o) {
      if (Y.durum === 'dusuk' || Y.durum === 'sahne' || Y.durum === 'tasin' || korT > 0 || Y.dokunulmaz || Y.can <= 0) return false; if (o.kaynak && o.kaynak.durum === 'yenildi') return false; korGoster = true;
      if (Y.kalkan > 0) { Y.kalkan--; korT = .6; korGoster = false; P.x = Y.x; P.y = Y.y + .9; P.z = Y.z; if (window.EFEKT) { EFEKT.halka(P, { boy: 1.7, renk: '#5ff0e0', sure: .3 }); EFEKT.kivilcim(P, { boy: .7, renk: '#fff0b0', n: 8 }); } SAVAS.ses('sek', { guc: .9, hiz: 1.2 }); if (KAMERA.it) KAMERA.it(3, .1); OLAY.emit('kalkan', { kalan: Y.kalkan }); return false; }
      var g = Math.max(1, Math.round((o.guc || 1) * 2) / 2) * (window.ZORLUK && ZORLUK.acit ? ZORLUK.acit() : 1), t = toplam(); if (t.koruma) g = max(.5, g - t.koruma); Y.can = max(0, Y.can - g); Y.vurulma++; korT = 1.25; var h = 8 * (t.itme || 1) * kis(o.itme === undefined || o.itme > 3.2 ? 1.2 : o.itme, 0, 3.2); var dik = sinif() === 'savasci' && (vur || donuyor || Y.durum === 'yetenek') || Y.durum === 'yetenek'; if (!dik) { geriX = sin(o.yon || 0) * h; geriZ = cos(o.yon || 0) * h; vur = null; yet = null; donuyor = false; Y.durum = 'saskin'; sasT = o.agir ? .28 : .18; }
      P.x = Y.x; P.y = Y.y + .9; P.z = Y.z; if (window.EFEKT) EFEKT.patla(P, { boy: .5, renk: '#ff8fb0', n: 6 }); if (!dik) oynat('vurul', { gec: .03 }); SAVAS.ses('vurYumusak', { guc: 1, hiz: .75 }); if (KAMERA.it) KAMERA.it(5, .18); goster(); OLAY.emit('oyuncuVuruldu', o); if (Y.can <= 0) dus(); return true;
    },
    iyi: function (n) { var e = Y.can; Y.can = min(Y.canMax, Y.can + (n || 1)); if (Y.can > e) { P.x = Y.x; P.y = Y.y + .9; P.z = Y.z; if (window.EFEKT) EFEKT.iyiles ? EFEKT.iyiles(P) : EFEKT.kalp(P, { n: 3 }); SAVAS.ses('kalp', { guc: .8 }); goster(); } },
    iksirIc: function () { if (Y.iksir < 1 || iksirB > 0 || Y.can >= Y.canMax || Y.durum === 'dusuk') return false; Y.iksir--; iksirB = .4; oynat('ic'); SAVAS.ses('iksir', { guc: .9 }); Y.iyi(2); if (window.EFEKT) { P.x = Y.x; P.z = Y.z; P.y = Y.y + .1; EFEKT.halka(P, { boy: 1.3, renk: '#ff8fc0', yatik: true }); } goster(); return true; },
    tasi: function (o) {
      if (yet) { // yetenekle atılma/zıplama kapalı kapıdan, duvardan geçmez (yoksa Feza dövüş alanının dışında kalıyordu)
        var ux = o.x - Y.x, uz = o.z - Y.z, uu = Math.hypot(ux, uz), n = Math.ceil(uu / .25), sx = Y.x, sz = Y.z; for (var i = 1; i <= n; i++) { var qx = Y.x + ux * i / n, qz = Y.z + uz * i / n; P.x = qx; P.z = qz; P.r = Y.r; SAVAS.it(P, Y.r); if (Math.hypot(P.x - qx, P.z - qz) > .12) break; sx = qx; sz = qz; } o.x = sx; o.z = sz;
      }
      tasi = { x0: Y.x, y0: Y.y, z0: Y.z, x: o.x, z: o.z, yay: o.yay === undefined ? 1.6 : o.yay, sn: o.sn || .7, t: 0, bitince: o.bitince }; vur = yet = null; Y.durum = 'tasin'; oynat(o.anim || 'yuvarlan', { cabuk: .56 / tasi.sn }); },
    geri: function (yon, h) { geriX = sin(yon) * h; geriZ = cos(yon) * h; },
    kilitle: function (b) { kilit = b ? 1 : 0; if (b) { vur = null; Y.vx = Y.vz = 0; Y.durum = 'sahne'; } else if (Y.durum === 'sahne') Y.durum = 'serbest'; },
    anim: oynat, buyuBekle: function () { return window.SINIF ? SINIF.durum(0).dolu : 1; }, koru: function (sn) { korT = max(korT, sn); },
    bilgi: function () { return { can: Y.can, canMax: Y.canMax, dusme: Y.dusme, vurulma: Y.vurulma, durum: Y.durum }; }
  };
  function goster() { if (window.ARAYUZ) { if (ARAYUZ.kalp) ARAYUZ.kalp(Y.can, Y.canMax); if (ARAYUZ.iksir) ARAYUZ.iksir(Y.iksir); } }
  Y.goster = goster;
  function dus() { Y.durum = 'dusuk'; dusT = 0; Y.dusme++; vur = null; oynat('bayil'); SAVAS.ses('dusus', { guc: .9 }); OLAY.emit('oyuncuDustu', Y); }
  /* ışık kozası: Feza'yı saran altın küre */
  function yum(p) { return 1 - Math.pow(1 - p, 2.2); }
  function degnekTak(k) { // karma: sol elde minik değnek
    if (!k.tak) return; var ister = sinif() === 'karma' && window.SILAH ? (Y.silah && Y.silah.es ? Y.silah : 'yedek') : null; if (ister === degAd) return; degAd = ister; degK = null;
    if (ister) try { if (ister.es) degK = ister.es; else { var s = SILAH.olustur('yildizasa'); s.grup.scale.setScalar(.5); degK = { grup: s.grup, boy: s.boy * .5, guncelle: s.guncelle }; } } catch (e) { KAYIP.hata('değnek', e); } k.tak('sol', degK);
  }
  var koza = null;
  function kozaYaz() {
    var a = Y.durum === 'dusuk' ? MV.yum(.45, .95, dusT) * (1 - MV.yum(2.2, 2.45, dusT)) : 0; if (a < .01) { if (koza) koza.visible = false; return; }
    if (!koza) { koza = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 20), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { a: { value: 0 }, t: { value: 0 } }, vertexShader: 'varying vec3 n,q; void main(){ q=position; n=normalize(normalMatrix*normal); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: `varying vec3 n,q; uniform float a,t; void main(){ float k=1.-abs(n.z), s=.5+.5*sin(atan(q.x,q.z)*4.+q.y*9.-t*5.); vec3 c=mix(vec3(1.,.72,.18),vec3(1.,.97,.8),smoothstep(.3,.75,k)*.6+s*.3); float m=smoothstep(.86,.93,k); c=mix(c,vec3(.45,.2,.1),m); gl_FragColor=vec4(c,a*mix(.16+.14*s,.95,smoothstep(.25,.9,k)));
#include <colorspace_fragment>
}` })); koza.renderOrder = 8; SAHNE.sahne.add(koza); }
    koza.visible = true; koza.position.set(Y.x, Y.y + .85 + (Y.havada || 0), Y.z); koza.scale.setScalar((1.12 + .04 * sin(ZAMAN.t * 9)) * (.6 + .4 * a) * (dusT > 2.2 ? 1 + (dusT - 2.2) * 2 : 1)); koza.material.uniforms.a.value = a; koza.material.uniforms.t.value = ZAMAN.t;
  }
  function dusukAdim(dt) {
    var once = dusT; dusT += dt; var E = window.EFEKT; P.x = Y.x; P.z = Y.z; P.y = Y.y + .6;
    if (E && Math.floor(dusT * 8) !== Math.floor(once * 8) && dusT > .6) E.kivilcim(P, { boy: .7, renk: '#ffe58a', n: 4 });
    if (dusT > .9 && dusT < 2.3) { var q = MV.yum(.9, 2.2, dusT), q0 = MV.yum(.9, 2.2, once), pay = q >= 1 ? 1 : (q - q0) / max(1e-4, 1 - q0); Y.x += (giris.x - Y.x) * pay; Y.z += (giris.z - Y.z) * pay; Y.havada = sin(PI * q) * 1.1; } else Y.havada = 0;   // ışık kozası alanın girişine süzülür
    if (once < 2.3 && dusT >= 2.3) { oynat('kalk'); SAVAS.ses('kalkis', { guc: .9 }); if (E) { if (E.isikSut) E.isikSut(P, '#ffe58a', { sure: .8 }); E.halka(P, { boy: 2.6, renk: '#ffe58a', yatik: true, sure: .6 }); } Y.can = Y.canMax; Y.iksir = max(Y.iksir, 1); goster(); // kalkarken ışık dalgası çevreyi açar
      SAVAS.yakin(Y.x, Y.z, 4, 'dusman').forEach(function (v) { if (v.devMi) return; var a = Math.atan2(v.x - Y.x, v.z - Y.z); v.ix = sin(a) * 14; v.iz = cos(a) * 14; if (v.sersemlet) v.sersemlet(1.2); }); }
    if (dusT >= 3.05) { Y.durum = kilit ? 'sahne' : 'serbest'; korT = 2.4; OLAY.emit('oyuncuKalkti', Y); }
  }
  function yaz(dt) { var k = Y.k; if (!k) return; kozaYaz(); k.grup.position.set(Y.x, Y.y + (Y.durum === 'dusuk' || Y.durum === 'yetenek' ? Y.havada || 0 : 0), Y.z); k.grup.rotation.y = Y.yon; if (dt > 0) k.guncelle(dt, Y.vx, Y.vz); var kp = korGoster && korT > 0 && korT < 1.15 && Y.durum !== 'dusuk' && Y.durum !== 'sahne'; k.grup.visible = true; /* kaybolmadan, yumuşak beyaz kırpışma */ if (kp || Y._kirp) { Y._kirp = kp; var pr = kp ? 1 + .8 * Math.pow(sin(korT * 7 * Math.PI), 2) : 1; k.grup.traverse(function (m) { var q = m.isMesh && m.name !== 'kontur' && m.material; if (!q || !q.color) return; if (!q.userData.anaRenk) q.userData.anaRenk = q.color.clone(); q.color.copy(q.userData.anaRenk).multiplyScalar(pr); }); } if (window.EFEKT && EFEKT.golge) EFEKT.golge('oyuncu', Y.x, Y.z, .46); }

  KAYIP.sistem('oyuncu', { sira: 20, guncelle: function (dt) {
    if (!Y.k || SAVAS.varliklar.indexOf(Y) < 0) return; var g = GIRDI.yurume || ELIK, T = GIRDI.tus || BOS, guc = kilit ? 0 : g.guc || 0, gx = 0, gz = 0;
    if (guc > .08) { var u = Math.hypot(g.x, g.z) || 1; gx = g.x / u * guc; gz = g.z / u * guc; } else guc = 0;
    if (korT > 0) korT -= dt; if (iksirB > 0) iksirB -= dt;
    if (!kilit) { if (T.kilic && T.kilic.yeni) tampon = ZAMAN.t; if (T.iksir && T.iksir.yeni) Y.iksirIc(); }
    var hv = Y.hizTaban * kis(toplam().hiz || 1, .8, 1.35), hx = 0, hz = 0;
    if (Y.durum === 'dusuk') dusukAdim(dt);
    else if (Y.durum === 'tasin') { tasi.t += dt; var q = min(1, tasi.t / tasi.sn); Y.x = tasi.x0 + (tasi.x - tasi.x0) * q; Y.z = tasi.z0 + (tasi.z - tasi.z0) * q; var y1 = SAVAS.yerY(tasi.x, tasi.z); Y.y = tasi.y0 + (y1 - tasi.y0) * q + 4 * tasi.yay * q * (1 - q); if (q >= 1) { var f = tasi.bitince; tasi = null; Y.durum = kilit ? 'sahne' : 'serbest'; P.x = Y.x; P.y = Y.y + .1; P.z = Y.z; if (window.EFEKT) EFEKT.toz(P, { n: 6 }); if (f) f(); } yaz(dt); return; }
    else if (Y.durum === 'saskin') { sasT -= dt; if (sasT <= 0) Y.durum = 'serbest'; }
    else if (Y.durum === 'yetenek') {
      if (!yet) Y.durum = 'serbest'; else {
        var y0 = yet.t; yet.t += dt; var p1 = min(1, yet.t / yet.sure), p0 = min(1, y0 / yet.sure); hx = gx * hv * yet.yurume; hz = gz * hv * yet.yurume;
        if (yet.git) { var e1 = yum(p1) - yum(p0); Y.x += sin(yet.yon) * yet.git * e1; Y.z += cos(yet.yon) * yet.git * e1; }
        if (yet.zipla) { var z1 = kis((p1 - .15) / .85, 0, 1), z0 = kis((p0 - .15) / .85, 0, 1), dz1 = z1 - z0; Y.x += (yet.x - yet.x0) * dz1; Y.z += (yet.z - yet.z0) * dz1; Y.havada = 13 * z1 * (1 - z1); }
        if (yet.ad !== 'kasirga') Y.yon = yet.yon; if (yet.t >= yet.sure) { if (T.kilic && T.kilic.basili) tampon = ZAMAN.t; yet = null; Y.havada = 0; Y.durum = 'serbest'; zincirT = -9; }
      }
    }
    else if (!kilit) {
      hx = gx * hv; hz = gz * hv; var bas = T.kilic && T.kilic.basili, ister = ZAMAN.t - tampon < .28 || bas;
      /* basılı tutunca dönen silah (S.basili) */
      var Sb = zincir().basili; basiliT = bas ? basiliT + dt : 0; if (Sb && bas && basiliT >= (Sb.bekle || .5) && (!vur || vur.vuruldu)) { vur = null; Y.durum = 'vurus'; donuyor = true; hx *= Sb.yurume || .6; hz *= Sb.yurume || .6; Y.yon = sar(Y.yon + (Sb.donme || 14) * dt); tampon = -9; ister = false; if ((donT -= dt) <= 0) { donT = Sb.aralik || .25; B.tur = Sb.bicim.tur; B.r = Sb.bicim.r; B.aci = Sb.bicim.aci || 6.28; B.x = Y.x; B.z = Y.z; B.yon = Y.yon; bir.clear(); W.kaynak = Y; W.takim = 'dost'; W.bicim = B; W.guc = (Sb.guc || .6) * (toplam().guc || 10); W.itme = Sb.itme || .4; W.sersem = 0; W.agir = false; W.bir = bir; W.zincir = 1; W.ozellik = Sb.ozellik || null; SAVAS.vur(W); SAVAS.ses('savur', { guc: .6 }); SAVAS.hilal({ x: Y.x, y: Y.y, z: Y.z, yon: Y.yon, r: B.r + .1, ic: .5, aci: 5.4, renk: renk(), sure: (Sb.aralik || .25) * 1.25, bagli: Y }); if (Sb.adim) try { Sb.adim({ x: Y.x, y: Y.y, z: Y.z, yon: Y.yon, oyuncu: Y, guc: W.guc }); } catch (e) { KAYIP.hata('silah.adim', e); } } }
      else if (donuyor) { donuyor = false; if (Y.durum === 'vurus' && !vur) Y.durum = 'serbest'; }
      if (vur) {
        var o0 = vur.t; vur.t += dt; var ku = min(1, vur.t / vur.vurAn), ko = min(1, o0 / vur.vurAn), il = vur.il * (1 - (1 - ku) * (1 - ku) - 1 + (1 - ko) * (1 - ko)); Y.x += sin(vur.yon) * il; Y.z += cos(vur.yon) * il; var yk = vur.a.agir ? .7 : .9; hx *= yk; hz *= yk;
        if (!vur.vuruldu && vur.h && vur.h.can > 0) { var d = sar(Math.atan2(vur.h.x - Y.x, vur.h.z - Y.z) - vur.yon); vur.yon += kis(d, -10 * dt, 10 * dt); }
        Y.yon = vur.yon; if (!vur.vuruldu && vur.t >= vur.vurAn) isabet(); else if (vur.vuruldu && vur.a.bicim.tur === 'yay' && !vur.a.mermi && vur.t < vur.vurAn + .06) { B.x = Y.x; B.z = Y.z; SAVAS.vur(W); }
        if (!vur) { /* seviye atladı ya da vuruldu */ } else if (vur.t >= vur.sure || vur.vuruldu && ister && vur.t >= vur.sure * .82) { vur = null; Y.durum = 'serbest'; if (!ister && !bas) zincirT = ZAMAN.t; }
      }
      if (!vur && ister && Y.durum === 'serbest') { basla(); Y.x += sin(vur.yon) * vur.il * .12; Y.z += cos(vur.yon) * vur.il * .12; }
    }
    if (!vur && !donuyor && (hx || hz)) { var hd = Math.atan2(hx, hz), f2 = sar(hd - Y.yon); Y.yon += f2 * (1 - Math.exp(-18 * dt)); }
    var iv = 1 - Math.exp(-(guc > 0 ? 16 : 22) * dt); Y.vx += (hx - Y.vx) * iv; Y.vz += (hz - Y.vz) * iv; if (!guc && abs(Y.vx) + abs(Y.vz) < .05) Y.vx = Y.vz = 0;
    Y.x += (Y.vx + geriX) * dt; Y.z += (Y.vz + geriZ) * dt; var s = Math.exp(-8 * dt); geriX *= s; geriZ *= s; if (abs(geriX) + abs(geriZ) < .1) geriX = geriZ = 0;
    /* düşmanın içinden geçilmez, ama yol da kapanmaz: yumuşak itiş */
    var V = SAVAS.varliklar; for (var i = 0; i < V.length; i++) { var v = V[i]; if (v === Y || v.can <= 0 || v.gecilir || v.takim === 'dost' || yet && (yet.git || yet.zipla) && !v.devMi) continue; var dx = Y.x - v.x, dz = Y.z - v.z, r = (v.govdeR || v.r) + Y.r * .8, d2 = dx * dx + dz * dz; if (d2 < r * r && d2 > 1e-5) { var dd = Math.sqrt(d2), it = (r - dd) * (v.devMi || v.takim === 'nesne' ? 1 : .5); Y.x += dx / dd * it; Y.z += dz / dd * it; if (!v.devMi && v.takim === 'dusman') { v.x -= dx / dd * it * .8; v.z -= dz / dd * it * .8; } } }
    SAVAS.it(Y, Y.r); var yy = SAVAS.yerY(Y.x, Y.z); Y.y += (yy - Y.y) * min(1, dt * 18); Y.hiz = Math.hypot(Y.vx, Y.vz);
    if (Y.hiz > 2 && (ayakT -= dt * Y.hiz) < 0) { ayakT = 1.35; SAVAS.ses('adim', { guc: .25, ara: .12 }); if (window.EFEKT && Y.hiz > 3.6) { P.x = Y.x; P.y = Y.y + .05; P.z = Y.z; EFEKT.toz(P, { n: 1, boy: .16 }); } }
    yaz(dt);
  }, sifirla: function () { vur = tasi = yet = null; Y.havada = 0; Y.kalkan = 0; sira = 0; } });
  OLAY.on('takildi', function (o) { if (o && o.yuva === 'silah') { zorla = null; sira = 0; yet = null; Y.havada = 0; if (Y.durum === 'yetenek') Y.durum = 'serbest'; vur = null; if (Y.durum === 'vurus') Y.durum = 'serbest'; } Y.giydir(); });
  /* alan: düşünce kalkılacak yer; bitince eksik kalbin üçte biri döner (en az 1) */
  OLAY.on('alan', function (o) { if (!o) return; if (o.evre === 'gir') { giris.x = Y.x; giris.z = Y.z; } else if (o.evre === 'bitti' && Y.can > 0 && Y.can < Y.canMax) Y.iyi(Math.max(1, Math.floor((Y.canMax - Y.can) / 3))); });
  OLAY.on('dev', function (o) { if (o && o.evre === 'gelis') { giris.x = Y.x; giris.z = Y.z; } });   // devde düşen, dev alanının içinde kalkar (yoksa a6'da, kapalı kapının dışında kalıyordu)
  /* seviye: seçim yok, yenilen düşmanın ışıltısıyla kendiliğinden */
  function gereken(n) { return 36 + n; }
  function isilti(n) {
    if (Y.seviye >= 12) return; Y.isilti += n; if (Y.isilti < gereken(Y.seviye)) return kayitYaz(); Y.isilti -= gereken(Y.seviye); Y.seviye++; kayitYaz(); Y.giydir();  Y.can = min(Y.canMax, Y.can + 1); goster(); kayitYaz();
    P.x = Y.x; P.y = Y.y; P.z = Y.z; if (window.EFEKT) EFEKT.seviye ? EFEKT.seviye(P) : EFEKT.halka(P, { boy: 2.6, renk: '#ffd23a', yatik: true }); SAVAS.ses('seviye', { guc: 1 }); if (Y.durum === 'serbest' || Y.durum === 'vurus') { vur = null; Y.durum = 'serbest'; oynat('sevin1', { cabuk: 1.6 }); }
    SAVAS.yakin(Y.x, Y.z, 3, 'dusman').forEach(function (v) { if (v.devMi) return; var a = Math.atan2(v.x - Y.x, v.z - Y.z); v.ix = sin(a) * 15; v.iz = cos(a) * 15; }); OLAY.emit('seviye', { n: Y.seviye });
  }
  function kayitYaz() { var k = window.KAYIT && KAYIT.oku && KAYIT.oku(); if (!k) return; k.seviye = Y.seviye; k.isilti = Y.isilti; if (KAYIT.yaz) KAYIT.yaz(); }
  Y.isiltiPay = function () { return Y.seviye >= 12 ? 1 : Y.isilti / gereken(Y.seviye); };
  OLAY.on('dusmanYenildi', function (o) { var d = o && o.d, p = d && d.tanim ? d.tanim.puan || 1 : 1; isilti(d && d.seckin ? p + 4 : p); }); OLAY.on('dev', function (o) { if (o && o.evre === 'dost') isilti(8); });
})();
