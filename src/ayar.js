/* Ayarlar: tek saklayan burası (localStorage.fezaKayipAyar3; ilerlemeden AYRI, zorluk değişince ilerleme değişmez). &sessiz'de yalnız bellekte (&kayitli hariç). Sahibi: koordinatör.
   AYAR.oku(ad) → değer · AYAR.yaz(ad, deger) → saklar, OLAY 'ayar' {ad, deger} yayar · AYAR.sifirla() · AYAR.hepsi() · AYAR.tablet (dokunmatik: klavye/fare bölümü çıkmaz)
   Adlar: grafik 'oto'|'dusuk'|'orta'|'yuksek' · fps bool · kareSinir '60'|'120'|'limitsiz' (en çok kare hızı) · ses.ana ses.muzik ses.efekt ses.anlatici 0..1 · zorluk 'normal'|'zor'|'cokzor' · tus.<eylem> klavye/fare kodu · kol.<eylem> oyun kolu düğmesi 'Pad0'..'Pad16' (standart sıra: 0 A, 1 B, 2 X, 3 Y, 4 LB, 5 RB, 6 LT, 7 RT, 8 Görünüm, 9 Menü)
   Deneme: &ayar=zorluk:zor,fps:1,grafik:dusuk · &tablet=0|1 */
(function () {
  'use strict';
  var AD = 'fezaKayipAyar3', B = KAYIP.bayrak, SUS = MV.sessiz && !B.kayitli, d = {}, z = 0,
    ILK = { grafik: 'oto', fps: false, kareSinir: 'limitsiz', 'ses.ana': 1, 'ses.muzik': 1, 'ses.efekt': 1, 'ses.anlatici': 1, zorluk: 'normal',
      'tus.ust': 'KeyW', 'tus.alt': 'KeyS', 'tus.sol': 'KeyA', 'tus.sag': 'KeyD', 'tus.kilic': 'Mouse0', 'tus.yuru': 'Mouse2', 'tus.y1': 'Digit1', 'tus.y2': 'Digit2', 'tus.y3': 'Digit3', 'tus.iksir': 'KeyQ', 'tus.canta': 'KeyI', 'tus.mola': 'Escape', 'tus.fps': 'KeyF',
      'kol.kilic': 'Pad0', 'kol.y1': 'Pad2', 'kol.y2': 'Pad3', 'kol.y3': 'Pad1', 'kol.iksir': 'Pad5', 'kol.canta': 'Pad8', 'kol.mola': 'Pad9' },
    SEC = { kareSinir: ['60', '120', 'limitsiz'], grafik: ['oto', 'dusuk', 'orta', 'yuksek'], zorluk: ['normal', 'zor', 'cokzor'] };
  function uygun(a, v) { var i = ILK[a]; if (i === undefined) return undefined; if (SEC[a]) return SEC[a].indexOf(v) >= 0 ? v : undefined; if (typeof i === 'boolean') return v === true || v === 1 || v === '1' || v === 'true'; if (typeof i === 'number') { v = +v; return isFinite(v) ? Math.max(0, Math.min(1, v)) : undefined; } return typeof v === 'string' && v ? v : undefined; }
  function koy(a, v) { v = uygun(a, v); if (v !== undefined) d[a] = v; return v !== undefined; }
  if (!SUS) try { var k = JSON.parse(localStorage.getItem(AD) || '{}'); for (var a in k) koy(a, k[a]); } catch (e) { }
  (new URLSearchParams(location.search).get('ayar') || '').split(',').forEach(function (p) { var i = p.indexOf(':'); if (i > 0) koy(p.slice(0, i), p.slice(i + 1)); });
  function sakla() { z = 0; if (!SUS) try { localStorage.setItem(AD, JSON.stringify(d)); } catch (e) { } }
  var q = new URLSearchParams(location.search).get('tablet');
  window.AYAR = {
    ilk: ILK, tablet: q !== null ? q !== '0' : !MV.pc,
    oku: function (a) { return d[a] === undefined ? ILK[a] : d[a]; },
    yaz: function (a, v) { if (!koy(a, v)) return false; if (!z) z = setTimeout(sakla, 200); OLAY.emit('ayar', { ad: a, deger: d[a] }); return true; },
    sifirla: function (on) { for (var a in ILK) if (!on || a.indexOf(on) === 0) { delete d[a]; OLAY.emit('ayar', { ad: a, deger: ILK[a] }); } sakla(); },
    hepsi: function () { var r = {}; for (var a in ILK) r[a] = AYAR.oku(a); return r; }
  };
  addEventListener('pagehide', function () { if (z) { clearTimeout(z); sakla(); } });
})();
