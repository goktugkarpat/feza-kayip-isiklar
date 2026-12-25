/* Yüklenecek dosyalar, sırayla. Olmayan ya da bozuk dosya oyunu durdurmaz (MV.eksik / MV.hatalar). Sahibi: motor.
   window.KAYIP_YALNIZ = 'orman' ise yalnız o bölümün dosyaları gelir (deneme/ornek_bolum.html). */
(function () {
  'use strict';
  var BOL = { // bölüm → kendi düşmanları ve devi
    orman: { dus: 'mantik topkirpi yaprakcin', dev: 'virak' }, koy: { dus: 'kiskac balonbalik papagan', dev: 'kabuk' }, ocak: { dus: 'takir2 yarasacik kostebek', dev: 'takir' },
    gok: { dus: 'koyun ucurtmacik davulcu', dev: 'ucurtma' }, kor: { dus: 'yavruejder firinkap korcuk', dev: 'harli' }, kale: { dus: 'kart supurge kukla2', dev: 'hokus' }
  };
  var ad = Object.keys(BOL), yalniz = BOL[window.KAYIP_YALNIZ] ? [window.KAYIP_YALNIZ] : ad;
  function her(f) { return yalniz.map(f).join(' '); }
  var L = ('goruntu hiz kayit girdi kamera iskelet hareket_oyun hareket_sevinc hareket_hava hareket_savas donanim kar_feza kar_piril kar_bilbo kar_baba kar_hala hareket_dost kar_kartal kar_hokus ' +
    'sekil kukla efekt isaret sozler anlatici muzik ses zemin dunya dekor zorluk savas silah buyu giysi esya sinif yetenek ganimet oyuncu yoldas dusman dev ' +
    her(function (b) { return BOL[b].dus.split(' ').map(function (d) { return 'dus_' + d; }).join(' '); }) + ' ' + her(function (b) { return 'dev_' + BOL[b].dev + ' dev_' + BOL[b].dev + '_2'; }) + ' ' + her(function (b) { return 'dekor_' + b; }) +
    ' bolum ' + her(function (b) { return 'bolum_' + b; }) + ' yumurta ikon arayuz minimap canta harita hikaye toren giris secim oto oyun').split(' '), n = 0;
  MV.bolumler = ad; MV.parcali = true;
  function bitti() { MV.yuk(.05 + .3 * ++n / L.length); if (n === L.length) MV.kurulumBitir().then(KAYIP.basla); }
  L.forEach(function (u) { var s = document.createElement('script'); s.async = false; s.src = MV.yol('src/' + u + '.js'); s.onload = bitti; s.onerror = function () { MV.eksik.push(u); bitti(); }; document.body.appendChild(s); });
})();
