/* Üç sınıf ve üç yetenek düğmesi. Sahibi: savas. Sözleşme: K/SINIF.md §6.
   SINIF.simdi() → kod · .liste{kod:{renk,renk2,silah0,yetenek:[k1,k2,k3]}} · .sec(kod) BİR KEZ (seçim ekranı): kayit.sinifSecildi olunca başka sınıf kabul etmez → false
   .yetenek(i) düğme basışı (0..2) → 'oldu'|'bekliyor'|'dolmadi'|'kapali' · .durum(i) → {acik,dolu:0..1,hazir,kalan,cift,yeniden} (paylaşılan nesne) · .element() → takılı taş | null · .duzey() 1..3 · .cift() takım tamam mı · .ac(i) yeteneği törenle aç
   Olaylar: sinif{kod} · yetenek{kod,i,yeniden} · yetenekAcildi{i,kod} · yetenekHazir{i} · yetenekBos{i} (dolmadan basıldı: "boing")
   Hareket, dokunulmazlık ve bekleme burada; görüntü ve hasar yetenek.js'te. buyu:true gelen her vuruşa taşın işini SAVAS ekler. */
(function () {
  'use strict';
  var L = {
    savasci: { renk: '#ffb52e', renk2: '#ff7a2a', silah0: 'dal', yedek: 'dal', yetenek: ['hamle', 'kasirga', 'atlayis'] },
    buyucu: { renk: '#a765ff', renk2: '#ff8ad0', silah0: 'filiz', yedek: 'cicek', yetenek: ['oklar', 'cicek', 'yildiz'] },
    karma: { renk: '#2fd0c4', renk2: '#ff7f6a', silah0: 'cepkilic', yedek: 'bumerang', yetenek: ['hilal', 'bag', 'muhur'] }
  }, KOD = Object.keys(L), BEKLE = [5, 11, 22], B = KAYIP.bayrak, kod = null, bek = [0, 0, 0], sure = [5, 11, 22], ister = [-9, -9, -9], dolmus = [true, true, true], ciftT = 0, bagT = 0, oyunT = 0, bolT = 0, bolAd = '', sonrakiT = 0, donT = 0, D = [0, 1, 2].map(function () { return { acik: false, dolu: 1, hazir: true, kalan: 0, cift: false, yeniden: false }; }), O = { duzey: 1, cift: false, element: null, yeniden: false }, SIRA = ['orman', 'koy', 'ocak', 'gok', 'kor', 'kale'];
  function kayit() { return KAYIT.oku(); }
  function oku() { // ilk çağrıda kayıttan (&sinif= yalnız &sessiz denemede ya da seçim yapılmamışken: gerçek kaydı bozmaz)
    if (kod) { var s = window.KAYIT && kayit().sinif; return kod = L[s] ? s : kod; } var k = window.KAYIT ? kayit() : {}; kod = L[k.sinif] ? k.sinif : 'savasci'; if (L[B.sinif] && B.sinif !== kod && (MV.sessiz || !k.sinifSecildi)) { var y = B.sinif; if (window.KAYIT) degis(y); else kod = y; } return kod;
  }
  function silahi(c) { var s = L[c].silah0, V = window.SILAH && SILAH.vurus; if (V && !V[s] || window.ESYA && !ESYA.liste[s]) s = L[c].yedek; return s; }
  function degis(c) { kod = kayit().sinif = c; KAYIT.yaz(); }   // takılıları sınıfa göre ESYA saklar (takim[kod])
  function acikN() { // kaç yetenek açık
    if (B.acikhepsi || B.yetenek || !window.BOLUM || !window.KAYIT) return 3; var k = kayit(), n = k.yetenekN || 0, b = BOLUM.simdi, i = b ? SIRA.indexOf(b.ad) : -1, q = 0;
    for (var j = 0; j < 3; j++) if (k.bolum && k.bolum[SIRA[j]] && k.bolum[SIRA[j]].bitti) q = j + 1; q = Math.max(q, Math.min(3, i)); if (q > n) { n = k.yetenekN = q; KAYIT.yaz(); } return n;
  }
  function top() { return window.ESYA && ESYA.toplam ? ESYA.toplam() : null; } function cift() { var t = top(); return !!(t && t.cift); }
  /* sırasında Feza ne yapar: git u, gsn sn, koru sn, yurume 0..1, kilit sn */
  var HAL = { hamle: { kilit: .36, git: 5, koru: .45 }, kasirga: { kilit: 2.2, yurume: .85 }, atlayis: { kilit: .8, zipla: 5, koru: 1 }, oklar: { kilit: .42, yurume: .25 }, cicek: { kilit: .5, yurume: 0, koru: .5 }, yildiz: { kilit: .75, yurume: .2, koru: .75 }, hilal: { kilit: .42, yurume: .25 }, bag: { kilit: .3, yurume: .7 }, muhur: { kilit: .75, yurume: .1, koru: .75 } };
  function dene(i, yeniden) {
    var y = L[kod].yetenek[i], f = window.YETENEK && YETENEK[y], h = HAL[y], r = null, Y = OYUNCU; var on = !!(window.YETENEK && YETENEK.bagAcik); if (!Y.yetenekBasla(y, h, yeniden, on)) return false;   // on: hareketi ve kalkanı yetenek.js kendisi yapıyor
    O.duzey = S.duzey(); O.cift = i === 0 && cift(); O.element = S.element(); O.yeniden = !!yeniden;
    if (yeniden) bagT = 0; else if (i === 0 && ciftT > 0) ciftT = 0;
    else { var t = top(); sure[i] = bek[i] = BEKLE[i] * MV.kis(t && t.buyuBekle || 1, .5, 1.5); dolmus[i] = false; if (O.cift) ciftT = 4; if (y === 'bag') bagT = 5; if (y === 'bag' && !on) { Y.kalkan = 2; Y.kalkanT = 5; } }
    if (yeniden) Y.kalkan = 0; if (y === 'kasirga') donT = 2.2;
    if (f) try { r = f(Y, O); } catch (e) { KAYIP.hata('yetenek ' + y, e); } if (r && r.sure && y !== 'kasirga') Y.yetenekSure(r.sure);
    OLAY.emit('yetenek', { kod: y, i: i, yeniden: !!yeniden }); return true;
  }
  function hazir(i) { return bek[i] <= 0 || i === 0 && ciftT > 0; }
  function yeniden(i) { return i === 1 && kod === 'karma' && bagT > 0 && bagT < 4.7 && (!window.YETENEK || !YETENEK.bagAcik || YETENEK.bagAcik()); }
  var S = window.SINIF = {
    liste: L, kodlar: KOD, simdi: oku, bekle: BEKLE,
    sec: function (c) { oku(); if (!L[c]) return false; if (window.KAYIT) { if (kayit().sinifSecildi && c !== kod) return false; kayit().sinifSecildi = true; } if (c !== kod) { if (window.KAYIT) degis(c); else kod = c; bek = [0, 0, 0]; ister = [-9, -9, -9]; ciftT = bagT = donT = 0; dolmus = [true, true, true]; if (window.OYUNCU) { OYUNCU.kalkan = 0; if (OYUNCU.sinifDegisti) OYUNCU.sinifDegisti(window.ESYA ? null : silahi(c)); } } else if (window.KAYIT) { kayit().sinif = c; KAYIT.yaz(); } OLAY.emit('sinif', { kod: c }); if (window.KAYIT) KAYIT.yaz(true); return true; },
    yetenek: function (i) { oku(); if (acikN() <= i) return 'kapali'; if (yeniden(i) || hazir(i)) { ister[i] = ZAMAN.t; return 'oldu'; } if (bek[i] <= .25) { ister[i] = ZAMAN.t; return 'bekliyor'; } if (window.SAVAS) SAVAS.ses('boing', { guc: .5, hiz: 1.3, ara: .15 }); OLAY.emit('yetenekBos', { i: i }); return 'dolmadi'; },
    durum: function (i) { oku(); var d = D[i]; d.acik = acikN() > i; d.kalan = Math.max(0, bek[i]); d.dolu = bek[i] <= 0 ? 1 : 1 - bek[i] / sure[i]; d.yeniden = yeniden(i); d.hazir = d.acik && (hazir(i) || d.yeniden); d.cift = i === 0 && ciftT > 0; return d; },
    element: function () { var t = top(); if (t && t.element) return t.element; var e = window.ESYA && ESYA.takili ? ESYA.takili('buyu') : null; return e ? e.kod || e : typeof B.tas === 'string' ? B.tas : null; },
    duzey: function () { var s = window.OYUNCU ? OYUNCU.seviye : 1; return s >= 8 ? 3 : s >= 4 ? 2 : 1; }, cift: cift, silahi: silahi,
    ac: function (i) { if (!window.KAYIT || acikN() > i) return; kayit().yetenekN = i + 1; KAYIT.yaz(); bek[i] = 0; dolmus[i] = true; OLAY.emit('yetenekAcildi', { i: i, kod: L[oku()].yetenek[i] }); }
  };
  OLAY.on('vurus', function (q) { var o = q && q.o; if (bek[2] > 0 && o && o.kaynak === window.OYUNCU && !o.buyu && !o.yanik && !o.yoldas && !o.sekme) bek[2] -= .5; });
  var TUS = ['y1', 'y2', 'y3'];
  KAYIP.sistem('sinif', { sira: 19, guncelle: function (dt) {
    oku(); if (!window.OYUNCU || !OYUNCU.k) return; var T = GIRDI.tus, i;
    if (ciftT > 0) ciftT -= dt; if (bagT > 0) { bagT -= dt; if (bagT <= 0) OYUNCU.kalkan = 0; }
    for (i = 0; i < 3; i++) {
      if (bek[i] > 0) bek[i] -= dt; if (!dolmus[i] && bek[i] <= 0) { dolmus[i] = true; OLAY.emit('yetenekHazir', { i: i }); }
      if (T && T[TUS[i]] && T[TUS[i]].yeni) S.yetenek(i); if (ZAMAN.t - ister[i] < .3) { var y = yeniden(i); if ((y || hazir(i)) && dene(i, y)) ister[i] = -9; }
    }
    if (T && T.buyu && T.buyu.yeni) S.yetenek(0);
    if (donT > 0) { donT -= dt; var M = SAVAS.mermiler; for (i = M.length - 1; i >= 0; i--) { var m = M[i]; if (m.bitti || m.takim !== 'dusman' || m.yay) continue; var dx = m.x - OYUNCU.x, dz = m.z - OYUNCU.z; if (dx * dx + dz * dz < 6.2) { GB.bicim.yon = Math.atan2(dx, dz); GB.guc = 10; SAVAS.geriVur(m, GB); } } }
    /* açılma: 1 → ~60. saniye, 2 → köy, 3 → ocak */
    var b = window.BOLUM && BOLUM.simdi; if (!b || !b.hazir || KAYIP.durumu !== 'oyun') return; if (bolAd !== b.ad) { bolAd = b.ad; bolT = 0; } bolT += dt; if (bolAd === 'orman') oyunT += dt; if ((sonrakiT -= dt) > 0) return; sonrakiT = .5;
    var n = acikN(), si = SIRA.indexOf(b.ad); if (n > 2 || OYUNCU.durum !== 'serbest') return; if (n === 0 && oyunT > 55 && (b.evre === 'savas' || oyunT > 70)) S.ac(0); else if (n === 1 && si >= 1 && bolT > 12) S.ac(1); else if (n === 2 && si >= 2 && bolT > 12) S.ac(2);
  }, sifirla: function () { bek = [0, 0, 0]; dolmus = [true, true, true]; ister = [-9, -9, -9]; ciftT = bagT = donT = 0; if (window.OYUNCU) OYUNCU.kalkan = 0; } });
  var GB = { bicim: { yon: 0 }, guc: 10 };
})();
