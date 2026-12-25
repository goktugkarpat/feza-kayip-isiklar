/* Müzik: giris harita · orman koy ocak gok kor kale · dev_orman … dev_kale. Hepsi aynı 'ışık ezgisi'nin çeşitlemesi. Sahibi: ses.
   MUZIK.calis(ad)      yumuşak geçiş (aynı ad yeniden çağrılırsa hiçbir şey olmaz). 'dev' = o bölümün dev müziği; dev adı da olur ('virak')
   MUZIK.yogun(0..1)    0 gezinti (davulsuz) · .6 savaş · 1 dev: savaş katmanı aynı vuruşta açılır, savaş bitince yavaşça çekilir
   MUZIK.hazirla(ad)    önceden indir (dev müziği bölümde kendiliğinden)      MUZIK.sus(sn)  müziği bitir
   Kendiliğinden: durum giris/harita/toren; dev 3. evrede yarım ses yükselir, zayıf anında davul çekilir, dost olunca bölümün müziğine döner.
   Dosyalar: muzik/m_<ad>.js (muzik/uretim/muzik.py yazar): aynı anda dönen katmanlar, a gezinti · b ezgi · c savaş. Ses yolu ses.js'tedir. */
(function () {
  'use strict';
  var MV = window.MV || {}, PAY = .15, BOLUMLER = ['orman', 'koy', 'ocak', 'gok', 'kor', 'kale'], ADLAR = ['giris', 'harita'].concat(BOLUMLER, BOLUMLER.map(function (a) { return 'dev_' + a; })), DEVLER = { virak: 'orman', kabuk: 'koy', takir: 'ocak', ucurtma: 'gok', harli: 'kor', hokus: 'kale' };
  var EZGI = [1, .75, 1, .35], T = {}, istek = null, sonIstek = {}, calan = null, inen = {}, y = { elle: 0, ton: 0, zayif: 0, gez: 0 }, sakin = false, sustu = false;
  function duzelt(ad) { if (DEVLER[ad]) return 'dev_' + DEVLER[ad]; if (ad === 'dev') { var b = window.BOLUM && BOLUM.simdi; return 'dev_' + (b && BOLUMLER.indexOf(b.ad) >= 0 ? b.ad : 'orman'); } return ad; }
  function sin(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function kapali() { return !window.SES || SES.kapali; }
  /* dosya + çözme; ikisi de olmazsa artan aralıkla yeniden dener (bir kez deneyip vazgeçmek oyunu sessiz bırakır) */
  function getir(ad) {
    ad = duzelt(ad);
    if (kapali() || T[ad] || ADLAR.indexOf(ad) < 0) return Promise.resolve(!!T[ad]); if (inen[ad]) return inen[ad];
    return inen[ad] = (async function () {
      for (var d = 0; ; d++) {
        if (!(window.MUZIK_VERI && MUZIK_VERI[ad])) await SES.betik('muzik/m_' + ad + '.js');
        var M = window.MUZIK_VERI && MUZIK_VERI[ad]; if (M) {
          var L = await Promise.all(['a', 'b', 'c'].map(function (k) { return SES.coz(M[k], 32000); })); delete MUZIK_VERI[ad];
          if (L[0]) { T[ad] = { s: M.s, dizi: M.dizi, kok: M.kok, a: L[0], b: L[1], c: L[2] }; inen[ad] = null; sonIstek[ad] = performance.now(); temizle(); return true; }
        }
        if (ad !== istek && d > 2) { inen[ad] = null; return false; } await new Promise(function (r) { setTimeout(r, Math.min(8000, 700 * (d + 1))); });
      }
    })();
  }
  /* bellekte en çok 3 parça: çalan, istenen ve en son istenen */
  function temizle() { var L = Object.keys(T).filter(function (a) { return a !== istek && !(calan && calan.ad === a); }).sort(function (a, b) { return sonIstek[b] - sonIstek[a]; }); L.slice(1).forEach(function (a) { delete T[a]; }); }
  function calis(ad) { ad = duzelt(ad); if (ADLAR.indexOf(ad) < 0) return; sonIstek[ad] = performance.now(); sustu = false; if (istek === ad) return; istek = ad; y.ton = 0; y.zayif = 0; y.gez = 0; sakin = false; getir(ad).catch(function (e) { MV.hata && MV.hata(e, 'müzik'); }); }
  function kapa(e, sn) { var c = SES.baglam(), t = c.currentTime; for (var a in e.L) { var q = e.L[a]; q.k.gain.cancelScheduledValues(t); q.k.gain.setTargetAtTime(0, t, sn); q.s.stop(t + sn * 6); } }
  function basla(ad) {
    var c = SES.baglam(), t = c.currentTime, D = T[ad], e = calan, z = { ad: ad, t0: t + (e ? .35 : .08), L: {}, ton: 0 }; if (e) kapa(e, .28);
    ['a', 'b', 'c'].forEach(function (q) { if (!D[q]) return; var s = c.createBufferSource(), k = c.createGain(); k.gain.value = 0; k.connect(SES.muzikYolu()); s.buffer = D[q]; s.loop = true; s.loopStart = PAY; s.loopEnd = PAY + D.s; s.connect(k); s.start(z.t0, PAY); s.onended = function () { k.disconnect(); }; z.L[q] = { s: s, k: k, v: 0 }; }); calan = z;
  }
  function pay(a, v, sn) { var q = calan && calan.L[a]; if (q && Math.abs(q.v - v) > .015) { q.v = v; q.k.gain.setTargetAtTime(v, SES.baglam().currentTime, sn); } }
  /* ses.js her karede çağırır (bağlam çalışırken) */
  function yuru(dt) {
    var u = window.KAYIP && KAYIP.durumu; if (!istek && !sustu && (u === 'giris' || u === 'harita')) calis(u);      // durum olayı kaçtıysa
    if (!istek) { if (calan) { kapa(calan, .4); calan = null; } return; }
    if (!calan || calan.ad !== istek) { if (T[istek]) basla(istek); else { if (calan) { kapa(calan, .6); calan = null; } getir(istek); return; } }
    var c = SES.baglam(); if (!c) return; var bol = BOLUMLER.indexOf(istek) >= 0, dv = istek.slice(0, 4) === 'dev_', k = sakin ? 0 : bol || dv ? y.elle : istek === 'giris' && u === 'toren' ? .6 : 0;
    if (y.zayif > 0) { y.zayif -= dt; k *= .25; } if (bol) { y.gez += dt; if (y.gez > 20 && y.gez - dt <= 20) getir('dev_' + istek); }
    var n = Math.max(0, Math.floor((c.currentTime - calan.t0) / (T[istek] ? T[istek].s / 3 : 12)));      // gezerken ezgi ara ara dinlenir: uzun bölümde bıktırmasın
    pay('a', sakin ? .7 : 1, .4); pay('b', dv || !bol || k > .3 ? 1 : EZGI[n % EZGI.length], .8); var h = Math.pow(sin(k / .85), .8), q = calan.L.c; pay('c', h, q && h > q.v ? .22 : 1.1);
    if (y.ton !== calan.ton) { calan.ton = y.ton; for (var a in calan.L) calan.L[a].s.playbackRate.setTargetAtTime(Math.pow(2, y.ton / 12), c.currentTime, .05); }
  }
  var MUZIK = window.MUZIK = {
    adlar: ADLAR, calis: calis, hazirla: getir, yogun: function (k) { if (k === undefined) return y.elle; y.elle = sin(+k || 0); }, sus: function () { istek = null; sustu = true; },
    sakin: function (b) { sakin = b !== false; }, ton: function (n) { y.ton = +n || 0; }, _yuru: yuru, _koptu: function () { calan = null; },
    /* i. basamağın yarım ses olarak yeri (Do=0): o anki müziğin beş sesli dizisinden, i arttıkça tizleşir */
    basamak: function (i) { var D = T[istek] || calan && T[calan.ad], L = D && D.dizi || [0, 2, 4, 7, 9], k = D ? D.kok : 0, n = L.length, i0 = Math.floor(i); if (k > 6) k -= 12; return k + (calan ? calan.ton : 0) + L[((i0 % n) + n) % n] + 12 * Math.floor(i0 / n); },
    get durumu() { return { istek: istek, calan: calan && calan.ad, bellek: Object.keys(T), katman: calan && Object.keys(calan.L).map(function (a) { return a + ':' + calan.L[a].v.toFixed(2); }).join(' '), ton: calan && calan.ton }; }
  };
  if (!window.OLAY) return;
  OLAY.on('durum', function (d) { if (d && typeof d === 'object') d = d.d || d.durum; if (d === 'giris' || d === 'harita') { y.elle = 0; calis(d); } else if (d === 'toren') calis('giris'); });
  OLAY.on('dev', function (v) { if (!v) return; var e = v.evre; if (e === 3) y.ton = 1; else if (e === 1 || e === 2 || e === 'gelis') y.ton = 0; else if (e === 'zayif') y.zayif = 1.6; else if (e === 'bitiris') { y.ton = 0; sakin = true; } else if (e === 'dost') { sakin = false; y.elle = 0; if (istek && istek.slice(0, 4) === 'dev_') calis(istek.slice(4)); } });
})();
