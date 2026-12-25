/* Kayıt: tek yazan burası. localStorage.fezaKayip3; &sessiz'de yalnız bellekte. Sahibi: motor.
   KAYIT.oku() → canlı nesne (üstünde değiştir, sonra KAYIT.yaz()): {bolum:{orman:{bitti,kademe:1..3,yildiz,sandik:[…]}}, takili:{yuva:kod}, canta:{kod:{duzey}}, seviye, isilti, para, zor, sinif, sinifSecildi (ilk seçim yapıldı mı; sonraki açılışlarda OYUN seçim ekranını kendisi açar), takim:{sınıf:{yuva:kod}}, yetenekN:0..3, ders:{anahtar:n}, son}
   .yaz() (yarım saniyede bir topluca; .yaz(true) hemen) · .bolum(ad) · .acik(ad) önceki bölüm bitti mi · .ders(anahtar) → kaçıncı kez (1'den) · .sil() · .bitir(ad,{yildiz}) · .ilk() yeni oyun mu */
(function () {
  'use strict';
  var AD = 'fezaKayip3', SIRA = ['orman', 'koy', 'ocak', 'gok', 'kor', 'kale'], d = null, z = 0, B = KAYIP.bayrak;
  function nesne(x) { return x && typeof x === 'object' && !Array.isArray(x) ? x : {}; } function sayi(x, v) { x = +x; return isFinite(x) ? x : v; }
  /* oynanmış kayıt: kahramanı seçilmiş sayılır, sınıfı ve eşyası olduğu gibi kalır (seçim ekranı yalnız yeni başlayana) */
  function basladi(x) { if (x.sinif === 'buyucu' || x.sinif === 'karma' || x.seviye > 1 || x.isilti > 0 || x.para > 0 || x.yetenekN > 0 || x.son) return true; for (var a in x.bolum) if (x.bolum[a].bitti || x.bolum[a].sandik.length) return true; for (a in nesne(x.canta)) if (!/^(dal|filiz|cepkilic|mendil|keten|(sv|bu|ka)_ilkb?)$/.test(a)) return true; return false; }
  function duzelt(x) { x = nesne(x); x.bolum = nesne(x.bolum); for (var i = 0; i < 6; i++) { var b = x.bolum[SIRA[i]] = nesne(x.bolum[SIRA[i]]); b.bitti = !!b.bitti; b.kademe = MV.kis(sayi(b.kademe, 1), 1, 3); b.yildiz = MV.kis(sayi(b.yildiz, 0), 0, 3); if (!Array.isArray(b.sandik)) b.sandik = []; }
    x.takili = nesne(x.takili); x.sinif = /^(savasci|buyucu|karma)$/.test(x.sinif) ? x.sinif : 'savasci'; x.takim = nesne(x.takim); x.sinifSecildi = x.sinifSecildi === true || basladi(x); x.yetenekN = MV.kis(sayi(x.yetenekN, 0), 0, 3); x.canta = nesne(x.canta); x.ders = nesne(x.ders); x.seviye = Math.max(1, sayi(x.seviye, 1)); x.isilti = Math.max(0, sayi(x.isilti, 0)); x.para = Math.max(0, sayi(x.para, 0)); x.zor = MV.kis(sayi(x.zor, 0), -2, 3); x.son = SIRA.indexOf(x.son) >= 0 ? x.son : null; return x; }
  function oku() { if (d) return d; var x = null; if (!MV.sessiz) try { x = JSON.parse(localStorage.getItem(AD) || 'null') || JSON.parse(localStorage.getItem(AD + '_yedek') || 'null'); } catch (e) { try { x = JSON.parse(localStorage.getItem(AD + '_yedek') || 'null'); } catch (h) { } }
    d = duzelt(x); if (B.seviye) d.seviye = B.seviye; if (B.zor != null) d.zor = MV.kis(B.zor, -2, 3); if (B.acikhepsi) SIRA.forEach(function (a) { d.bolum[a].bitti = true; d.bolum[a].yildiz = d.bolum[a].yildiz || 2; }); return d; }
  var sonIyi = '';
  function simdi() { z = 0; if (MV.sessiz || !d || KT.kapali) return; try { var m = JSON.stringify(d); if (sonIyi) localStorage.setItem(AD + '_yedek', sonIyi); localStorage.setItem(AD, m); sonIyi = m; } catch (e) { } }
  var KT = window.KAYIT = {
    sira: SIRA, oku: oku, get veri() { return oku(); },
    yaz: function (hemen) { if (hemen) { clearTimeout(z); simdi(); } else if (!z) z = setTimeout(simdi, 500); },
    bolum: function (ad) { return oku().bolum[ad] || (oku().bolum[ad] = { bitti: false, kademe: 1, yildiz: 0, sandik: [] }); },
    acik: function (ad) { var i = SIRA.indexOf(ad); return i <= 0 || !!B.acikhepsi || oku().bolum[SIRA[i - 1]].bitti || oku().bolum[ad].bitti; },
    ders: function (a) { var k = oku().ders; k[a] = (k[a] || 0) + 1; KT.yaz(); return k[a]; },
    ilk: function () { oku(); return !d.son && !SIRA.some(function (a) { return d.bolum[a].bitti; }); },
    bitir: function (ad, o) { var b = KT.bolum(ad), ilk = !b.bitti; b.bitti = true; b.yildiz = Math.max(b.yildiz, o && o.yildiz || 1); b.kademe = Math.min(3, b.kademe + 1); oku().son = ad; KT.yaz(true); return ilk; },
    sil: function () { d = duzelt(null); sonIyi = ''; if (!MV.sessiz) try { localStorage.removeItem(AD); localStorage.removeItem(AD + '_yedek'); } catch (e) { } return d; }
  };
  addEventListener('pagehide', function () { if (z) KT.yaz(true); }); document.addEventListener('visibilitychange', function () { if (document.hidden && z) KT.yaz(true); });
})();
