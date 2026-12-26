/* Kayıt: tek yazan burası. localStorage.fezaKayip5 (eski anahtar okunmaz, silinmez); &sessiz'de yalnız bellekte. Sahibi: akis.
   KAYIT.oku() → canlı nesne (üstünde değiştir, sonra KAYIT.yaz()): {bolum:{<diyar>:{bitti,kademe:1..3,yildiz,sandik:[…]}}, isaret:[diyar…], takili:{silah,baslik,zirh}, canta:{kod:{duzey}}, seviye, isilti, para, zor, yetenekN:0..3, kanat, sahne:{ad:izlenme}, ders:{anahtar:n}, son, ara:{ad,alan:[…],yol:[…]}}
   .yaz() (yarım saniyede bir topluca; .yaz(true) hemen) · .bolum(ad) · .acik(ad) önceki diyar bitti mi · .ders(anahtar) → kaçıncı kez (1'den) · .sahne(ad) → kaçıncı izlenme, .sahneSay(ad) · .sil() · .bitir(ad,{yildiz}) → ilk mi · .ilk() yeni oyun mu
   .isaretSay() kılıçtaki işaret sayısı 0..10 · .isaretVer(diyar) → yeni sayı · .sira = DIYAR.sira
   Deneme: &isaret=N → N işaret; &bolum=<ad> tek başına → önceki diyarların işaretleri verilmiş sayılır; &acikhepsi → hepsi */
(function () {
  'use strict';
  var AD = 'fezaKayip5', SIRA = DIYAR.sira, d = null, z = 0, B = KAYIP.bayrak, SUS = MV.sessiz && !B.kayitli;   // &kayitli: sessiz denemede de gerçekten kaydet
  function nesne(x) { return x && typeof x === 'object' && !Array.isArray(x) ? x : {}; } function sayi(x, v) { x = +x; return isFinite(x) ? x : v; }
  function duzelt(x) {
    x = nesne(x); x.bolum = nesne(x.bolum); SIRA.forEach(function (a) { var b = x.bolum[a] = nesne(x.bolum[a]); b.bitti = !!b.bitti; b.kademe = MV.kis(sayi(b.kademe, 1), 1, 3); b.yildiz = MV.kis(sayi(b.yildiz, 0), 0, 3); if (!Array.isArray(b.sandik)) b.sandik = []; });
    x.isaret = SIRA.filter(function (a) { return Array.isArray(x.isaret) && x.isaret.indexOf(a) >= 0 || x.bolum[a].bitti; });
    var t = nesne(x.takili); x.takili = { silah: t.silah || null, baslik: t.baslik || null, zirh: t.zirh || null };
    x.yetenekN = MV.kis(sayi(x.yetenekN, 0), 0, 3); x.canta = nesne(x.canta); x.ders = nesne(x.ders); x.sahne = nesne(x.sahne); x.seviye = Math.max(1, sayi(x.seviye, 1)); x.isilti = Math.max(0, sayi(x.isilti, 0)); x.para = Math.max(0, sayi(x.para, 0)); x.zor = MV.kis(sayi(x.zor, 0), -2, 3); x.kanat = !!x.kanat; x.son = SIRA.indexOf(x.son) >= 0 ? x.son : null; var r = x.ara; x.ara = r && SIRA.indexOf(r.ad) >= 0 && Array.isArray(r.alan) ? { ad: r.ad, alan: r.alan.filter(function (q) { return typeof q === 'string'; }), yol: Array.isArray(r.yol) ? r.yol : [] } : null; return x;
  }
  function cek(a) { try { return JSON.parse(localStorage.getItem(a) || 'null'); } catch (e) { return null; } }
  function oku() {
    if (d) return d; d = duzelt(SUS ? null : cek(AD) || cek(AD + '_yedek')); if (B.seviye) d.seviye = B.seviye; if (B.zor != null) d.zor = MV.kis(B.zor, -2, 3);
    if (B.acikhepsi) { SIRA.forEach(function (a) { d.bolum[a].bitti = true; d.bolum[a].yildiz = d.bolum[a].yildiz || 2; }); d.isaret = SIRA.slice(); d.kanat = true; }
    if (B.isaret != null) d.isaret = SIRA.slice(0, MV.kis(parseInt(B.isaret) || 0, 0, 10)); else if (MV.sessiz && B.bolum && !B.acikhepsi) d.isaret = SIRA.slice(0, Math.max(0, SIRA.indexOf(B.bolum)));
    if (MV.sessiz && d.isaret.length >= 9) d.kanat = true; return d;
  }
  var sonIyi = '';
  function simdi() { z = 0; if (SUS || !d || KT.kapali) return; try { var m = JSON.stringify(d); if (sonIyi) localStorage.setItem(AD + '_yedek', sonIyi); localStorage.setItem(AD, m); sonIyi = m; } catch (e) { } }
  var KT = window.KAYIT = {
    sira: SIRA, oku: oku, get veri() { return oku(); },
    yaz: function (hemen) { if (hemen) { clearTimeout(z); simdi(); } else if (!z) z = setTimeout(simdi, 500); },
    bolum: function (ad) { return oku().bolum[ad] || (oku().bolum[ad] = { bitti: false, kademe: 1, yildiz: 0, sandik: [] }); },
    acik: function (ad) { var i = SIRA.indexOf(ad); return i <= 0 || !!B.acikhepsi || oku().bolum[SIRA[i - 1]].bitti || oku().bolum[ad].bitti; },
    ders: function (a) { var k = oku().ders; k[a] = (k[a] || 0) + 1; KT.yaz(); return k[a]; },
    sahne: function (a) { var k = oku().sahne; k[a] = (k[a] || 0) + 1; KT.yaz(); return k[a]; }, sahneSay: function (a) { return oku().sahne[a] || 0; },
    isaretSay: function () { return oku().isaret.length; },
    isaretVer: function (a) { var L = oku().isaret; if (SIRA.indexOf(a) >= 0 && L.indexOf(a) < 0) { L.push(a); KT.yaz(true); } return L.length; },
    ilk: function () { oku(); return !d.son && !SIRA.some(function (a) { return d.bolum[a].bitti; }); },
    bitir: function (ad, o) { var b = KT.bolum(ad), ilk = !b.bitti; b.bitti = true; b.yildiz = Math.max(b.yildiz, o && o.yildiz || 1); b.kademe = Math.min(3, b.kademe + 1); oku().son = ad; d.ara = null; KT.yaz(true); return ilk; },
    /* diyarın yarısında kapanırsa: biten alanlar ve geçilen yol çizimleri. araYaz(ad,{alan|yol}) · araOku(ad) → {alan:[…],yol:[…]} | null · araSil() */
    araYaz: function (ad, o) { var a = oku().ara; if (!a || a.ad !== ad) a = d.ara = { ad: ad, alan: [], yol: [] }; if (o.alan && a.alan.indexOf(o.alan) < 0) a.alan.push(o.alan); if (o.yol && a.yol.indexOf(o.yol) < 0) a.yol.push(o.yol); KT.yaz(!!o.alan); },
    araOku: function (ad) { var a = oku().ara; return a && a.ad === ad && a.alan.length && !d.bolum[ad].bitti && !SUS ? a : null; }, araSil: function () { if (oku().ara) { d.ara = null; KT.yaz(); } },
    sil: function () { d = duzelt(null); sonIyi = ''; if (!SUS) try { localStorage.removeItem(AD); localStorage.removeItem(AD + '_yedek'); } catch (e) { } return d; }
  };
  addEventListener('pagehide', function () { if (z) KT.yaz(true); }); document.addEventListener('visibilitychange', function () { if (document.hidden && z) KT.yaz(true); });
})();
