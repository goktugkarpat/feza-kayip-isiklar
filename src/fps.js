/* Kare hızı göstergesi (AYAR 'fps'). Sahibi: grafik. Kapalıyken MV.kareSay boştur: hiç iş yapılmaz, sayfada öğesi de olmaz.
   Sayılan: ekran kartının GERÇEKTEN bitirdiği kareler (cekirdek.js KART; hazırlanıp kartta bekleyen kare sayılmaz). Son 1 saniye: kare sayısı, ortalama ve en uzun kare süresi. */
(function () {
  'use strict';
  var N = 512, T = new Float64Array(N), bas = 0, adet = 0, yaz = 0, e = null, sF = null, sO = null, sE = null, sN = null, z = 0;
  function kur() {
    e = document.createElement('div'); e.id = 'fps'; e.setAttribute('aria-hidden', 'true');
    e.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);z-index:900;pointer-events:none;display:flex;align-items:baseline;gap:8px;padding:2px 12px 3px;border-radius:11px;background:#160d2ecc;color:#fff;font:600 14px/21px ui-monospace,Menlo,Consolas,monospace;font-variant-numeric:tabular-nums;white-space:nowrap;contain:layout paint';
    function parca(etiket, en, boy) { var s = document.createElement('span'), b = document.createElement('b'); b.style.cssText = 'display:inline-block;text-align:right;min-width:' + en + 'ch;font-size:' + boy + 'px'; b.textContent = '–'; s.appendChild(b); s.appendChild(document.createTextNode(etiket)); e.appendChild(s); return b; }
    sF = parca(' FPS', 3, 19); sO = parca(' ms', 4, 14); sE = parca(' ms en uzun', 5, 14); sN = parca(' netlik', 4, 14); document.body.appendChild(e); yerles();
  }
  /* iPad'in saat şeridinin altında durur; üst ortada koruyucunun can çubuğu ya da bir düğme varsa hemen altına iner (alçak ekranda alt ortaya) */
  function yerles() {
    if (!e) return; if (innerHeight < 500) { e.style.top = 'auto'; e.style.bottom = '4px'; return; } var y = (window.MV && MV.guvenli ? MV.guvenli.ustPx : 36) + 4, g = e.offsetWidth / 2 + 8, b = e.offsetHeight, o = innerWidth / 2, L = document.querySelectorAll('#ar .ar-dev:not(.yok),#ar .ar-dev:not(.yok) .yuz,#ar .ar-d,#ar .ar-kalpler'), i, k;
    for (var tur = 0; tur < 3; tur++) for (i = 0; i < L.length; i++) { k = L[i].getBoundingClientRect(); if (k.width && k.top < innerHeight * .3 && k.left < o + g && k.right > o - g && k.top < y + b + 4 && k.bottom > y - 4) y = Math.round(k.bottom + 8); }
    e.style.bottom = 'auto'; e.style.top = y + 'px';
  }
  addEventListener('resize', yerles); OLAY.on('durum', function () { if (e) { setTimeout(yerles, 30); setTimeout(yerles, 300); } });   // ekran değişince kalplerin üstünde bir an bile kalmasın
  function say(t) {
    if (adet && t - T[(bas + adet - 1) % N] > 1500) adet = 0;                       // perde ya da arka plan: ara verilen süre kare sayılmaz
    if (adet === N) { bas = (bas + 1) % N; adet--; } T[(bas + adet++) % N] = t; while (adet > 2 && t - T[(bas + 1) % N] >= 1000) { bas = (bas + 1) % N; adet--; }
    if (t < yaz && yaz - t < 500 || adet < 3) return; yaz = t + 400; if (++z % 3 === 1) yerles(); var top = t - T[bas], uz = 0, i, a; for (i = 1; i < adet; i++) { a = T[(bas + i) % N] - T[(bas + i - 1) % N]; if (a > uz) uz = a; }
    var o = top / (adet - 1), f = Math.round(1000 / o); sF.textContent = f; sF.style.color = f >= 55 ? '#8dffa0' : f >= 30 ? '#ffe07a' : '#ff9c8a'; sO.textContent = o.toFixed(1); sE.textContent = uz.toFixed(1); sN.textContent = '%' + Math.round(100 * SAHNE.cizici.getPixelRatio() / (devicePixelRatio || 1));
    MV.fpsBilgi = { fps: f, ort: o, uzun: uz };
  }
  function ayarla() { var ac = !!(window.AYAR && AYAR.oku('fps')); if (ac === !!MV.kareSay) return; if (ac) { bas = adet = yaz = 0; if (!e) kur(); MV.kareSay = say; } else { MV.kareSay = null; if (e) e.remove(); e = sF = sO = sE = null; MV.fpsBilgi = null; } }
  OLAY.on('ayar', function (v) { if (v && v.ad === 'fps') ayarla(); }); ayarla();
  /* klavyede F: göstergeyi aç/kapat (tuşu ayarlardan değişir) */
  addEventListener('keydown', function (o) { if (o.repeat || o.ctrlKey || o.metaKey || o.altKey || !window.AYAR || o.code !== AYAR.oku('tus.fps') || document.documentElement.classList.contains('ayar-acik')) return; AYAR.yaz('fps', !AYAR.oku('fps')); });
})();
