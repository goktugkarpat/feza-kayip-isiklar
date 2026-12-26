/* Zorluk: on diyarda giderek artar, görünmeden uyarlanır. Sahibi: savas.
   DİYAR SIRASI hep DIYAR.sira'dan. Her tablo o sıradaki on sayıdır.
   ZORLUK.GUC[0..9] diyarın beklenen kılıç gücü (ESYA buna göre kılıç verir) · .gucu(ad) · .sirasi(ad) 0..9
   ZORLUK.z -2..3, başlangıç 0 · .kademe 1..3 · .kur({kademe}) bölüm başında
   .uyari() .bekle() .hiz() .kalp() (kalp düşme) → çarpan · .can() yaramaz canı çarpanı (tanımdaki can "ilk kılıç, güç 10" ölçüsündedir: 30 = 3 vuruş; diyarın gücüyle KENDİLİĞİNDEN büyür) · .devCan() koruyucu canı çarpanı (tanımdaki can PLAN §7'deki 420…3400'ün kendisidir) · .enAz() uyarının alt sınırı sn
   .jeton('yakin'|'uzak') aynı anda saldıran sınırı · .ara() iki saldırının arası · .kisi() dalgaya eklenecek kişi (-1,0,1) · .cogalt() kademenin kişi çarpanı · .acit() bir vuruşun götürdüğü kalp */
(function () {
  'use strict';
  var B = KAYIP.bayrak, sabit = B.zor != null, kis = MV.kis, vuru = [], alanT = 0, alanV = 0, dus = 0,
    GUC = [10, 12.5, 15.5, 19, 23.5, 29, 35.5, 43.5, 53.5, 66],   // kilic0…kilic9 ile aynı (PLAN §7)
    JET = [[2, 1], [2, 1], [3, 1], [3, 2], [3, 2], [3, 2], [3, 3], [4, 2], [4, 3], [4, 3]],
    SIK = [.5, .44, .4, .36, .33, .3, .27, .24, .22, .2],         // saldırılar arası bekleme
    HAZIR = [1, .98, .955, .935, .91, .89, .865, .845, .82, .8],  // uyarı süresi
    ACIT = [1, 1, 1, 1.25, 1.25, 1.5, 1.5, 1.75, 2, 2];           // bir vuruşun götürdüğü kalp (koruyucuda hep 1; ağırını savaş dosyası guc ile verir)
  function bol() { return window.BOLUM && BOLUM.simdi; }
  function sirasi(ad) { var i = window.DIYAR ? DIYAR.sira.indexOf(ad) : -1; return i < 0 ? 0 : i; }
  function no() { var b = bol(); return b ? sirasi(b.ad || b) : 0; }
  function devde() { var b = bol(); return !!(b && b.evre === 'dev'); }
  /* kılıç beklenenden güçlüyse can yarı yarıya geriden gelir: yeni kılıç hep hissedilir ama ezip geçmez */
  function kilicKat(i) { var g = GUC[i], t = window.ESYA && ESYA.toplam ? ESYA.toplam() : null; return kis(Math.pow((t && t.guc || g) / g, .6), .6, 1.6); }
  function zk(art, eks) { return 1 + (Z.z > 0 ? art : eks) * Z.z; }   // z<0 (çok düşen çocuk) yardımı daha güçlü
  var Z = window.ZORLUK = {
    z: sabit ? +B.zor : 0, kademe: +B.kademe || 1, GUC: GUC, sirasi: sirasi, gucu: function (ad) { return GUC[ad === undefined ? no() : sirasi(ad)]; },
    kur: function (o) { if (o && o.kademe) Z.kademe = +B.kademe || o.kademe; if (!sabit) Z.z *= .5; vuru.length = 0; dus = 0; },
    uyari: function () { return zk(-.05, -.13) * [1, 1, .88, .78][Z.kademe] * (devde() ? 1 : HAZIR[no()]); },
    bekle: function () { return zk(-.08, -.16) * (devde() ? 1 : SIK[no()]); },
    can: function () { var i = no(); return zk(.1, .13) * [1, 1, 1.7, 2.6][Z.kademe] * GUC[i] / 10 * kilicKat(i); },
    devCan: function () { return zk(.08, .12) * [1, 1, 1.5, 2.1][Z.kademe] * kilicKat(no()); },
    acit: function () { return Z.z <= -1 || devde() ? 1 : ACIT[no()]; },
    enAz: function () { return devde() ? 1 : no() ? .7 : .85; },   // uyarı hiçbir ayarda bundan kısa olmaz
    hiz: function () { return 1 + .012 * no() + .03 * Z.z; }, kalp: function () { return .25 * zk(-.2, -1.4); }, kisi: function () { return Z.z >= 2 ? 1 : Z.z <= -1.5 ? -1 : 0; }, cogalt: function () { return [1, 1, 1.2, 1.4][Z.kademe]; },
    jeton: function (tur) { var j = JET[no()], az = Z.z <= -1 ? 1 : 0; return Math.max(1, tur === 'uzak' ? j[1] - az : j[0] + (Z.kademe > 1 ? 1 : 0) - az); },
    ara: function () { return Z.z <= -1 ? .7 : [.25, .2, .17][no()] || .12; }
  };
  function oyna(d) { if (!sabit) Z.z = kis(Z.z + d, -2, 3); }
  OLAY.on('oyuncuVuruldu', function () { alanV++; vuru.push(ZAMAN.t); while (vuru.length && ZAMAN.t - vuru[0] > 20) vuru.shift(); if (vuru.length >= 3) { oyna(-.25); vuru.length = 0; } });
  OLAY.on('oyuncuDustu', function () { dus++; oyna(dus >= 2 ? -1.5 : -.75); if (dus >= 2 && !sabit && Z.z > -1) Z.z = -1; vuru.length = 0; });   // ikinci düşmeden sonra belirgin yardım
  OLAY.on('alan', function (o) { if (!o || o.ad === 'pusu') return; if (o.evre === 'gir') { alanT = ZAMAN.t; alanV = 0; } else if (o.evre === 'bitti' && !alanV) oyna(ZAMAN.t - alanT < 45 ? .75 : .5); });
})();
