/* Zorluk: görünmeden uyarlanır (PLAN §4.3-4.4). Sahibi: savas; sayılar: denge.
   ZORLUK.z -2..3, başlangıç 0 · ZORLUK.kademe 1..3 · .kur({kademe}) bölüm başında
   .uyari() .bekle() .can() .hiz() .kalp() (kalp düşme) → çarpan · .jeton('yakin'|'uzak') aynı anda saldıran sınırı · .kisi() dalgaya eklenecek kişi (-1,0,1) · .cogalt() kademenin düşman sayısı çarpanı */
(function () {
  'use strict';
  /* JET: aynı anda saldıran [yakın, uzak] · GUC: bölümün beklenen silah gücü. Eşya bunu aşınca düşman canı da (yarı yarıya geriden) artar: yeni kılıç hep hissedilir ama ezip geçmez */
  var B = KAYIP.bayrak, sabit = B.zor != null, kis = MV.kis, vuru = [], alanT = 0, alanV = 0, dus = 0,
    JET = { orman: [2, 1], koy: [3, 2], ocak: [3, 2], gok: [3, 3], kor: [4, 3], kale: [5, 3] }, GUC = { orman: 10, koy: 14.5, ocak: 21, gok: 31, kor: 37.5, kale: 54 }, CAN = { orman: 1, koy: 1.1, ocak: 1.05, gok: 1.4, kor: 1.35, kale: 1.2 }, SIK = { orman: .5, koy: .3, ocak: .4, gok: .34, kor: .2, kale: .2 },
    ACIT = { orman: 1.5, koy: 2, ocak: 1.5, gok: 2.5, kor: 2.75, kale: 3 },   // bir vuruşun götürdüğü kalp: kalpler çoğaldıkça vuruş da ağırlaşır; dev savaşında en çok 1,5 (kale 2, ocak 1), Orman'ın ilk üç alanında ve zorlanan çocukta 1
    HAZIR = { orman: .92, koy: .84, ocak: .84, gok: .76, kor: .76, kale: .7 };
  function yer() { var b = window.BOLUM && BOLUM.simdi; return b && (b.ad || b); } function devde() { var b = window.BOLUM && BOLUM.simdi; return !!(b && b.evre === 'dev'); }
  function esyaKat() { if (devde()) return 1; var y = yer(), g = GUC[y]; if (!g || !window.ESYA || !ESYA.toplam) return 1; return CAN[y] * kis(Math.pow((ESYA.toplam().guc || g) / g, .6), .9, 1.6); }
  function zk(art, eks) { return 1 + (Z.z > 0 ? art : eks) * Z.z; }   // z<0 (çok düşen çocuk) yardımı daha güçlü
  var Z = window.ZORLUK = {
    z: sabit ? +B.zor : 0, kademe: +B.kademe || 1,
    kur: function (o) { if (o && o.kademe) Z.kademe = +B.kademe || o.kademe; if (!sabit) Z.z *= .5; vuru.length = 0; dus = 0; },
    uyari: function () { return zk(-.05, -.13) * [1, 1, .88, .78][Z.kademe] * (devde() ? 1 : HAZIR[yer()] || .9); }, bekle: function () { return zk(-.08, -.16) * (devde() ? 1 : SIK[yer()] || .7); }, can: function () { return zk(.1, .13) * [1, 1, 1.7, 2.6][Z.kademe] * esyaKat(); },
    acit: function () { var y = yer(), b = window.BOLUM && BOLUM.simdi; return Z.z <= -1 || y === 'orman' && b && /^a[0-3]$/.test(b.alan) ? 1 : Math.min(devde() ? (y === 'kale' ? 2 : y === 'ocak' ? 1 : 1.5) : 3, ACIT[y] || 1) * (y !== 'orman' && window.SINIF && SINIF.simdi() === 'karma' ? (y === 'kor' || y === 'kale' ? 1.22 : 1.36) : 1); },
    hiz: function () { return 1 + .03 * Z.z; }, kalp: function () { return .25 * zk(-.2, -1.4); }, kisi: function () { return Z.z >= 2 ? 1 : Z.z <= -1.5 ? -1 : 0; }, cogalt: function () { return [1, 1, 1.2, 1.4][Z.kademe]; },
    jeton: function (tur) { var j = JET[yer()] || [2, 1], az = Z.z <= -1 ? 1 : 0; return Math.max(1, tur === 'uzak' ? j[1] - az : j[0] + (Z.kademe > 1 ? 1 : 0) - az); },
    ara: function () { return Z.z <= -1 ? .7 : yer() === 'orman' ? .25 : .12; }
  };
  function oyna(d) { if (!sabit) Z.z = kis(Z.z + d, -2, 3); }
  OLAY.on('oyuncuVuruldu', function () { alanV++; vuru.push(ZAMAN.t); while (vuru.length && ZAMAN.t - vuru[0] > 20) vuru.shift(); if (vuru.length >= 3) { oyna(-.25); vuru.length = 0; } });
  OLAY.on('oyuncuDustu', function () { dus++; oyna(dus >= 2 ? -1.5 : -.75); if (dus >= 2 && !sabit && Z.z > -1) Z.z = -1; vuru.length = 0; });   // ikinci düşmeden sonra belirgin yardım
  OLAY.on('alan', function (o) { if (!o || o.ad === 'pusu') return; if (o.evre === 'gir') { alanT = ZAMAN.t; alanV = 0; } else if (o.evre === 'bitti' && !alanV) oyna(ZAMAN.t - alanT < 45 ? .75 : .5); });
})();
