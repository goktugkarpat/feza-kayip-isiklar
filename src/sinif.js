/* Feza'nın üç yeteneği (tek kahraman: savaşçı). Sahibi: savas.
   SINIF.simdi() → 'savasci' · .liste.savasci {renk,renk2,yetenek:[k1,k2,k3]}
   .yetenek(i) düğme basışı (0..2) → 'oldu'|'bekliyor'|'dolmadi'|'kapali' · .durum(i) → {acik,dolu:0..1,hazir,kalan,cift:false,yeniden:false} (paylaşılan nesne) · .duzey() 1..3 (kılıçtaki işaret sayısından: 0-2 / 3-6 / 7+) · .ac(i) yeteneği törenle aç
   Açılma: 1 → ilk diyarın ~60. saniyesi, 2 → ikinci diyar, 3 → üçüncü diyar.
   Olaylar: yetenek{kod,i} · yetenekAcildi{i,kod} · yetenekHazir{i} · yetenekBos{i} (dolmadan basıldı: "boing")
   Hareket, dokunulmazlık ve bekleme burada; görüntü ve hasar yetenek.js'te. */
(function () {
  'use strict';
  var KOD = 'savasci', L = { savasci: { renk: '#ffb52e', renk2: '#ff7a2a', yetenek: ['hamle', 'kasirga', 'atlayis'] } }, YET = L.savasci.yetenek,
    BEKLE = [5, 11, 22], B = KAYIP.bayrak, bek = [0, 0, 0], sure = [5, 11, 22], ister = [-9, -9, -9], dolmus = [true, true, true], oyunT = 0, bolT = 0, bolAd = '', sonrakiT = 0, donT = 0,
    D = [0, 1, 2].map(function () { return { acik: false, dolu: 1, hazir: true, kalan: 0, cift: false, yeniden: false }; }), O = { duzey: 1, cift: false, element: null, yeniden: false };
  function sira() { return window.DIYAR ? DIYAR.sira : []; } function kayit() { return KAYIT.oku(); } function top() { return window.ESYA && ESYA.toplam ? ESYA.toplam() : null; }
  function acikN() { // kaç yetenek açık
    if (B.acikhepsi || B.yetenek || !window.BOLUM || !window.KAYIT) return 3; var k = kayit(), n = k.yetenekN || 0, b = BOLUM.simdi, S0 = sira(), i = b ? S0.indexOf(b.ad) : -1, q = Math.max(0, Math.min(3, i));
    for (var j = 0; j < 3; j++) if (k.bolum && k.bolum[S0[j]] && k.bolum[S0[j]].bitti) q = Math.max(q, j + 1); if (q > n) { n = k.yetenekN = q; KAYIT.yaz(); } return n;
  }
  /* sırasında Feza ne yapar: git u, koru sn, yurume 0..1, kilit sn */
  var HAL = { hamle: { kilit: .36, git: 5, koru: .45 }, kasirga: { kilit: 2.2, yurume: .85 }, atlayis: { kilit: .8, zipla: 5, koru: 1 } };
  function dene(i) {
    var y = YET[i], f = window.YETENEK && YETENEK[y], r = null, Y = OYUNCU, on = !!(window.YETENEK && YETENEK.bagAcik); if (!Y.yetenekBasla(y, HAL[y], false, on)) return false;   // on: hareketi ve kalkanı yetenek.js kendisi yapıyor
    O.duzey = S.duzey(); var t = top(); sure[i] = bek[i] = BEKLE[i] * MV.kis(t && t.buyuBekle || 1, .5, 1.5); dolmus[i] = false; if (y === 'kasirga') donT = 2.2;
    if (f) try { r = f(Y, O); } catch (e) { KAYIP.hata('yetenek ' + y, e); } if (r && r.sure && y !== 'kasirga') Y.yetenekSure(r.sure);
    OLAY.emit('yetenek', { kod: y, i: i, yeniden: false }); return true;
  }
  var S = window.SINIF = {
    liste: L, kodlar: [KOD], simdi: function () { return KOD; }, bekle: BEKLE,
    yetenek: function (i) { if (acikN() <= i) return 'kapali'; if (bek[i] <= 0) { ister[i] = ZAMAN.t; return 'oldu'; } if (bek[i] <= .25) { ister[i] = ZAMAN.t; return 'bekliyor'; } if (window.SAVAS) SAVAS.ses('boing', { guc: .5, hiz: 1.3, ara: .15 }); OLAY.emit('yetenekBos', { i: i }); return 'dolmadi'; },
    durum: function (i) { var d = D[i]; d.acik = acikN() > i; d.kalan = Math.max(0, bek[i]); d.dolu = bek[i] <= 0 ? 1 : 1 - bek[i] / sure[i]; d.hazir = d.acik && bek[i] <= 0; return d; },
    element: function () { return null; }, cift: function () { return false; },
    duzey: function () { var n = window.KAYIT && KAYIT.isaretSay ? KAYIT.isaretSay() : 0; return n >= 7 ? 3 : n >= 3 ? 2 : 1; },
    ac: function (i) { if (!window.KAYIT || acikN() > i) return; kayit().yetenekN = i + 1; KAYIT.yaz(); bek[i] = 0; dolmus[i] = true; OLAY.emit('yetenekAcildi', { i: i, kod: YET[i] }); }
  };
  OLAY.on('vurus', function (q) { var o = q && q.o; if (bek[2] > 0 && o && o.kaynak === window.OYUNCU && !o.buyu && !o.yanik && !o.yoldas) bek[2] -= .5; });
  var TUS = ['y1', 'y2', 'y3'], GB = { bicim: { yon: 0 }, guc: 10 };
  KAYIP.sistem('sinif', { sira: 19, guncelle: function (dt) {
    if (!window.OYUNCU || !OYUNCU.k) return; var T = GIRDI.tus, i;
    for (i = 0; i < 3; i++) {
      if (bek[i] > 0) bek[i] -= dt; if (!dolmus[i] && bek[i] <= 0) { dolmus[i] = true; OLAY.emit('yetenekHazir', { i: i }); }
      if (T && T[TUS[i]] && T[TUS[i]].yeni) S.yetenek(i); if (ZAMAN.t - ister[i] < .3 && bek[i] <= 0 && dene(i)) ister[i] = -9;
    }
    if (T && T.buyu && T.buyu.yeni) S.yetenek(0);
    if (donT > 0) { donT -= dt; var M = SAVAS.mermiler; for (i = M.length - 1; i >= 0; i--) { var m = M[i]; if (m.bitti || m.takim !== 'dusman' || m.yay) continue; var dx = m.x - OYUNCU.x, dz = m.z - OYUNCU.z; if (dx * dx + dz * dz < 6.2) { GB.bicim.yon = Math.atan2(dx, dz); GB.guc = window.ZORLUK ? ZORLUK.gucu() : 10; SAVAS.geriVur(m, GB); } } }
    var b = window.BOLUM && BOLUM.simdi; if (!b || !b.hazir || KAYIP.durumu !== 'oyun') return; if (bolAd !== b.ad) { bolAd = b.ad; bolT = 0; } bolT += dt; var si = sira().indexOf(b.ad); if (si === 0) oyunT += dt; if ((sonrakiT -= dt) > 0) return; sonrakiT = .5;
    var n = acikN(); if (n > 2 || OYUNCU.durum !== 'serbest') return; if (n === 0 && oyunT > 55 && (b.evre === 'savas' || oyunT > 70)) S.ac(0); else if (n === 1 && si >= 1 && bolT > 12) S.ac(1); else if (n === 2 && si >= 2 && bolT > 12) S.ac(2);
  }, sifirla: function () { bek = [0, 0, 0]; dolmus = [true, true, true]; ister = [-9, -9, -9]; donT = 0; if (window.OYUNCU) OYUNCU.kalkan = 0; } });
})();
