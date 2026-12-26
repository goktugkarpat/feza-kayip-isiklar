/* On diyarın ortak tablosu (PLAN §0.2). Sahibi: akis; herkes yalnız okur. Hiçbir dosya kendi içinde diyar sırası/listesi yazmaz: DIYAR.sira.
   DIYAR.sira → 10 anahtar · DIYAR.<anahtar> → {ad,no,dev,yoldas,dus:[yeni…,eski…],yeni:[…],renk,renk2,perde,isaret} · DIYAR.devden(dev) → anahtar · DIYAR.sonraki(ad) → anahtar | null */
(function () {
  'use strict';
  var D = window.DIYAR = { sira: [] };
  function ek(ad, dev, yoldas, yeni, eski, renk, renk2, perde, isaret) { D.sira.push(ad); yeni = yeni.split(' '); D[ad] = { ad: ad, no: D.sira.length, dev: dev, yoldas: yoldas, yeni: yeni, dus: yeni.concat(eski ? eski.split(' ') : []), renk: renk, renk2: renk2, perde: perde, isaret: isaret }; }
  ek('orman', 'mese', 'piril', 'kozalak fenercik', 'mantik yaprakcin', '#6fe08a', '#ffd98a', '#1f5a4a', 'yaprak');
  ek('batik', 'ada', 'bilbo', 'salyan baloncu', 'kiskac balonbalik', '#4fd8e0', '#ffb3a0', '#14607a', 'dalga');
  ek('bozkir', 'yelhan', 'kartal', 'cekir samancik', 'davulcu', '#ffc94a', '#ff8a5a', '#a8662a', 'ruzgar');
  ek('dagalti', 'gumgum', 'baba', 'cincin tasbebek', 'takir2 yarasacik', '#a78bff', '#5fe8f0', '#3a2f78', 'dag');
  ek('buz', 'karhan', 'hala', 'paten kardan', 'kostebek', '#8fe6ff', '#c79bff', '#2a5a94', 'kar');
  ek('bulut', 'vuu', 'kartal', 'simsekcik ufuruk', 'koyun ucurtmacik', '#ffb7d8', '#8fc8ff', '#5a78c8', 'bulut');
  ek('kitap', 'yele', 'bilbo', 'kitapcik murekkep', 'kart supurge', '#ffb35a', '#3fb8a8', '#5a2f3f', 'goz');
  ek('vadi', 'alaz', 'hala', 'yumurtacik semender', 'yavruejder firinkap korcuk', '#ff7a5a', '#ffd24a', '#8a2f3f', 'alev');
  ek('kaf', 'anka', 'baba', 'tuycuk aynakus', 'papagan', '#3fe0a0', '#ff8ae0', '#0f6a5a', 'tuy');
  ek('tepe', 'ulu', 'piril', 'yildizcik ruyacik', 'kozalak paten simsekcik kitapcik', '#ffe08a', '#8a9bff', '#1c1f5a', 'yildiz');
  D.devden = function (dev) { for (var i = 0; i < 10; i++) if (D[D.sira[i]].dev === dev) return D.sira[i]; return null; };
  D.sonraki = function (ad) { return D.sira[D.sira.indexOf(ad) + 1] || null; };
})();
