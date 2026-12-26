/* Zorluk: on diyarda giderek artar, görünmeden uyarlanır. Sahibi: savas.
   DİYAR SIRASI hep DIYAR.sira'dan. Her tablo o sıradaki on sayıdır.
   ZORLUK.GUC[0..9] diyarın beklenen kılıç gücü (ESYA buna göre kılıç verir) · .gucu(ad) · .sirasi(ad) 0..9
   ZORLUK.z -2..3, başlangıç 0 · .kademe 1..3 · .kur({kademe}) bölüm başında
   .uyari() .bekle() .hiz() .kalp() (kalp düşme) → çarpan · .can() yaramaz canı çarpanı (tanımdaki can "ilk kılıç, güç 10" ölçüsündedir: 30 = 3 vuruş; diyarın gücüyle KENDİLİĞİNDEN büyür) · .devCan() koruyucu canı çarpanı (tanımdaki can PLAN §7'deki 420…3400'ün kendisidir) · .enAz() uyarının alt sınırı sn
   .zorMu AYAR 'zorluk' zor ya da cokzor mu (yetişkin) · .cokZorMu yalnız en üst basamak. Zorda gizli uyarlama YOK (.z hep 0, koruyucu yardımı kapalı), ceza yine yok; değişince canlı yaramazın canı aynı oranda uyarlanır, 1,5 sn kimse saldırmaz.
   .takim() birlikte saldıran küçük grubun kişi sayısı · .takimAra() iki grup saldırısının arası · .acik(devMi) saldırıdan sonraki açık anın çarpanı · .yardim() gizli yardım açık mı · .delme() savunmanın sayılmayan payı · .kilit(k) uyarının nişanı kilitlenen anı (zorda biraz geç)
   .jeton('yakin'|'uzak') aynı anda saldıran sınırı · .ara() iki saldırının arası · .kisi() dalgaya eklenecek kişi (-1,0,1) · .cogalt() kademenin kişi çarpanı · .acit() bir vuruşun götürdüğü kalp */
(function () {
  'use strict';
  var B = KAYIP.bayrak, sabit = B.zor != null, kis = MV.kis, vuru = [], alanT = 0, alanV = 0, dus = 0,
    GUC = [10, 12.5, 15.5, 19, 23.5, 29, 35.5, 43.5, 53.5, 66],   // kilic0…kilic9 ile aynı (PLAN §7)
    JET = [[3, 2], [3, 2], [3, 2], [3, 2], [3, 2], [3, 2], [3, 3], [4, 2], [4, 3], [4, 3]],
    SIK = [.5, .44, .4, .36, .33, .3, .27, .24, .22, .2],         // saldırılar arası bekleme
    HAZIR = [.96, .96, .955, .935, .91, .89, .865, .845, .82, .8],  // uyarı süresi
    ACIT = [1, 1, 1.25, 1.5, 1.5, 1.75, 2, 2.25, 2.5, 2.5],           // bir vuruşun götürdüğü kalp (koruyucuda hep 1; ağırını savaş dosyası guc ile verir)
    /* ZOR (yetişkin): kısa uyarı, sık ve birlikte saldırı, kalabalık dalga, çok zarar. Can az artar: iş sayı şişirmek değil */
    ZACIT = [1.5, 1.5, 2, 2, 2.5, 3.5, 3.5, 4, 4, 4.5], ZDEV = [2, 2, 2, 2, 2.5, 3, 3, 3.5, 3.5, 4], ZEK = [.2, -.6, .2, 0, 0, 1.6, 1.4, 1.8, .8, 1],   // diyarın kendi yaramazları yavaşsa zorda fazladan sıklık ve kişi
    nefesT = -1, zor = 0;   // 0 normal · 1 zor · 2 çok zor (zorun bütün kuralları + pro() çarpanları)
  function bol() { return window.BOLUM && BOLUM.simdi; }
  function sirasi(ad) { var i = window.DIYAR ? DIYAR.sira.indexOf(ad) : -1; return i < 0 ? 0 : i; }
  function no() { var b = bol(); return b ? sirasi(b.ad || b) : 0; }
  function devde() { var b = bol(); return !!(b && b.evre === 'dev'); }
  /* kılıç beklenenden güçlüyse can yarı yarıya geriden gelir: yeni kılıç hep hissedilir ama ezip geçmez */
  function kilicKat(i) { var g = GUC[i], t = window.ESYA && ESYA.toplam ? ESYA.toplam() : null; return kis(Math.pow((t && t.guc || g) / g, .6), .6, 1.6); }
  function zorOku() { var a = window.AYAR && AYAR.oku('zorluk'); return a === 'cokzor' ? 2 : a === 'zor' ? 1 : 0; }
  function pro(a) { return zor > 1 ? a : 1; }
  function ogret() { var b = bol(); return !zor && !!b && no() === 0 && b.t < 40; }   // ilk 40 saniye öğretici: tek tek gelirler
  zor = zorOku();
  function zk(art, eks) { return 1 + (Z.z > 0 ? art : eks) * Z.z; }   // z<0 (çok düşen çocuk) yardımı daha güçlü
  var Z = window.ZORLUK = {
    z: sabit ? +B.zor : 0, get zorMu() { return !!zor; }, get cokZorMu() { return zor > 1; }, yardim: function () { return !zor; }, delme: function () { return zor > 1 ? .55 : zor ? .4 : 0; }, kilit: function (k) { return zor && !devde() ? Math.min(.9, k + .12) : k; }, takim: function () { return zor ? (no() < 2 ? 3 : 4) + (zor > 1 ? 1 : 0) : ogret() ? 1 : 2; }, takimAra: function () { return zor ? 1.3 * pro(.7) : 2.6 + (Z.z < 0 ? 1.5 : 0); }, acik: function (dev) { return !zor ? 1 : (dev ? .92 : .78) * pro(.88); }, kademe: +B.kademe || 1, GUC: GUC, sirasi: sirasi, gucu: function (ad) { return GUC[ad === undefined ? no() : sirasi(ad)]; },
    kur: function (o) { if (o && o.kademe) Z.kademe = +B.kademe || o.kademe; if (!sabit) Z.z = zor ? 0 : Z.z * .5; vuru.length = 0; dus = 0; },
    uyari: function () { return zk(-.05, -.13) * [1, 1, .88, .78][Z.kademe] * (devde() ? 1 : HAZIR[no()]) * (zor ? devde() ? .7 : .64 - .05 * ZEK[no()] : 1) * pro(.88); },
    bekle: function () { return zk(-.08, -.16) * (devde() ? 1 : SIK[no()]) * (zor ? .42 - .1 * ZEK[no()] : 1) * pro(.7); },
    can: function () { var i = no(); return zk(.1, .13) * [1, 1, 1.7, 2.6][Z.kademe] * GUC[i] / 10 * kilicKat(i) * (zor ? 1.15 : 1) * pro(1.15); },
    devCan: function () { return zk(.08, .12) * [1, 1, 1.5, 2.1][Z.kademe] * kilicKat(no()) * (zor ? 1.2 : 1) * pro(1.2); },
    acit: function () { return zor ? (devde() ? ZDEV : ZACIT)[no()] * pro(no() > 8 ? 1.1 : 1.35) /* tek vuruşta düşürmesin */ : Z.z <= -1 || devde() ? 1 : ACIT[no()]; },
    enAz: function () { return zor ? (devde() ? .66 : .45) * pro(.9) : devde() ? 1 : no() ? .7 : .85; },   // uyarı hiçbir ayarda bundan kısa olmaz
    hiz: function () { return (1 + .012 * no() + .03 * Z.z) * (zor ? 1.15 : 1) * pro(1.06); }, kalp: function () { return zor ? .07 * pro(.6) : (no() ? .25 : .15) * zk(-.2, -1.4); }, kisi: function () { return zor ? 1 + Math.max(0, Math.round(ZEK[no()])) + (zor > 1 ? 1 : 0) : Z.z >= 2 ? 1 : Z.z <= -1.5 ? -1 : 0; }, cogalt: function () { return [1, 1, 1.2, 1.4][Z.kademe] * (zor ? 1.5 : 1) * pro(1.15); },
    jeton: function (tur) { var j = JET[no()], az = zor ? -1 - zor : ogret() || Z.z <= -1 ? 1 : 0; return Math.max(1, tur === 'uzak' ? j[1] - az : j[0] + (Z.kademe > 1 ? 1 : 0) - az); },
    ara: function () { return ZAMAN.t < nefesT ? 99 : zor ? .1 * pro(.6) : Z.z <= -1 ? .7 : [.25, .2, .17][no()] || .12; }
  };
  function oyna(d) { if (!sabit && !zor) Z.z = kis(Z.z + d, -2, 3); }
  OLAY.on('oyuncuVuruldu', function () { alanV++; vuru.push(ZAMAN.t); while (vuru.length && ZAMAN.t - vuru[0] > 20) vuru.shift(); if (vuru.length >= 3) { oyna(-.25); vuru.length = 0; } });
  OLAY.on('oyuncuDustu', function () { dus++; oyna(dus >= 2 ? -1.5 : -.75); if (dus >= 2 && !sabit && !zor && Z.z > -1) Z.z = -1; vuru.length = 0; });   // ikinci düşmeden sonra belirgin yardım
  OLAY.on('alan', function (o) { if (!o || o.ad === 'pusu') return; if (o.evre === 'gir') { alanT = ZAMAN.t; alanV = 0; } else if (o.evre === 'bitti' && !alanV) oyna(ZAMAN.t - alanT < 45 ? .75 : .5); });
  /* değişim ânında süren hareketi biten koruyucu da nefesi bekler (kendi arası bunu kısaltıyordu) */
  if (KAYIP.sistem) KAYIP.sistem('zorluk', { sira: 25, guncelle: function () { if (ZAMAN.t >= nefesT) return; var d = window.DEV && DEV.simdi; if (d && d.durum === 'gez') d.araT = Math.max(d.araT || 0, nefesT - ZAMAN.t); } });
  /* zorda uyarı kısaldığı için Feza'yı izleyen daireden kaçacak süre kalmıyordu: bu ikisinin nişanı erken kilitlenir, kostebeğin uyarısı da biraz uzar (kilitten sonra ~0,4 sn) */
  var ERKEN = { kostebek: [.27, 1.25], tasbebek: [.32, 1] };
  function kur(s, ad, k) { var v = s[ad]; Object.defineProperty(s, ad, { configurable: true, enumerable: true, get: function () { return zor ? k(v) : v; }, set: function (y) { v = y; } }); }
  OLAY.on('alan', function (o) { if (!o || o.evre !== 'gir' || !window.DUSMAN) return; Object.keys(ERKEN).forEach(function (t) { var q = DUSMAN.tanimi(t), s = q && q.saldirilar && q.saldirilar[0], e = ERKEN[t]; if (!s || s._zor) return; s._zor = 1; kur(s, 'kilit', function () { return e[0]; }); kur(s, 'uyari', function (v) { return v * e[1]; }); }); });
  /* ayar oyun ortasında değişti: canlıların canı aynı oranda uyarlanır (dolu çubuk dolu, yarım yarım kalır), kısa bir nefes verilir; kayda hiçbir şey yazılmaz */
  OLAY.on('ayar', function (o) {
    if (!o || o.ad !== 'zorluk') return; var y = zorOku(); if (y === zor) return; var c0 = Z.can(), v0 = Z.devCan(); if (!sabit) Z.z = 0; vuru.length = 0; dus = 0; zor = y; nefesT = ZAMAN.t + 1.5;
    var c = Z.can() / c0, v = Z.devCan() / v0, L = window.DUSMAN && DUSMAN.canli || [], d = window.DEV && DEV.simdi; for (var i = 0; i < L.length; i++) { L[i].can = Math.max(1, L[i].can * c); L[i].canMax = Math.max(1, L[i].canMax * c); }
    if (d && !/bitiris|bitti/.test(d.durum)) { if (d.can > 0) { d.can *= v; d.canMax *= v; } d.araT = Math.max(d.araT || 0, 1.5); if (zor) d.yardimDuzey = 0; }
  });
})();
