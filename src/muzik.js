/* Müzik: giris harita · on diyar (DIYAR.sira) · dev_<diyar> · sahne: acilis ucus kanat son sabah. Hepsi aynı 'şafak ezgisi'nin çeşitlemesi. Sahibi: ses.
   MUZIK.calis(ad)      yumuşak geçiş (aynı ad yeniden çağrılırsa hiçbir şey olmaz). 'dev' = o diyarın koruyucu müziği; koruyucu adı da olur ('mese')
   MUZIK.yogun(0..1)    0 gezinti (davulsuz) · .6 savaş · 1 koruyucu: savaş katmanı aynı vuruşta açılır, savaş bitince yavaşça çekilir
   MUZIK.hazirla(ad)    önceden indir (koruyucu ve sıradaki sahne müziği kendiliğinden)      MUZIK.sus(sn)  müziği bitir
   Sahne müziği bir kez çalar, sonunda susar (sonraki calis'i bekler).  MUZIK.sar(sn) sahne müziğini o saniyeye yumuşakça atlatır · MUZIK.anlar(ad) → vuruş anları (sn) | null · MUZIK.an() → çalan parçanın kaçıncı saniyesi
   MUZIK.cumle(diyar)   koruyucu dost gelirken onun ezgisinden 2 ölçü (tepede sonraki ölçü başında; başka yerde dostGeldi sesi) → cümlenin süresi (sn)
   Kendiliğinden: durum giris/harita; olay sahne{ad:acilis|ucus|kanat|son|sabah} kendi müziğini başlatır; dev 3. evrede yarım ses yükselir, zayıf anında davul çekilir, uyanınca diyarın müziğine döner.
   Dosyalar: muzik/m_<ad>.js: aynı anda dönen katmanlar, a gezinti · b ezgi · c savaş. Ses yolu ses.js'tedir. */
(function () {
  'use strict';
  var MV = window.MV || {}, PAY = .15, BOLUMLER = window.DIYAR ? DIYAR.sira : 'orman batik bozkir dagalti buz bulut kitap vadi kaf tepe'.split(' '), SAHNELER = ['acilis', 'ucus', 'kanat', 'son', 'sabah'], ADLAR = ['giris', 'harita'].concat(BOLUMLER, BOLUMLER.map(function (a) { return 'dev_' + a; }), SAHNELER), ONDEN = { giris: 'acilis', dev_vadi: 'ucus', dev_kaf: 'kanat', dev_tepe: 'son', son: 'sabah' }, EK = {}, cum = null;
  var EZGI = [1, .75, 1, .35], T = {}, istek = null, sonIstek = {}, calan = null, inen = {}, y = { elle: 0, ton: 0, zayif: 0, gez: 0 }, sakin = false, sustu = false;
  function duzelt(ad) { var q = window.DIYAR && DIYAR.devden && DIYAR.devden(ad); if (q) return 'dev_' + q; if (ad === 'dev') { var b = window.BOLUM && BOLUM.simdi; return 'dev_' + (b && BOLUMLER.indexOf(b.ad) >= 0 ? b.ad : 'orman'); } return ad; }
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
          var L = await Promise.all(['a', 'b', 'c'].map(function (k) { return SES.coz(M[k], 32000); })); if (M.cumle) { var C = {}, KL = Object.keys(M.cumle); for (var i = 0; i < KL.length; i++) C[KL[i]] = await SES.coz(M.cumle[KL[i]], 32000); EK[ad] = C; } delete MUZIK_VERI[ad];
          if (L[0]) { T[ad] = { s: M.s, dizi: M.dizi, kok: M.kok, a: L[0], b: L[1], c: L[2], tek: M.tek || SAHNELER.indexOf(ad) >= 0, anlar: M.anlar || M.yer || null, olcu: (M.v || .5) * (M.o || 4), cs: M.cs || 0 }; inen[ad] = null; sonIstek[ad] = performance.now(); temizle(); return true; }
        }
        if (ad !== istek && d > 2) { inen[ad] = null; return false; } await new Promise(function (r) { setTimeout(r, Math.min(8000, 700 * (d + 1))); });
      }
    })();
  }
  /* bellekte en çok 3 parça: çalan, istenen ve en son istenen */
  function temizle() { var L = Object.keys(T).filter(function (a) { return a !== istek && !(calan && calan.ad === a); }).sort(function (a, b) { return sonIstek[b] - sonIstek[a]; }); L.slice(1).forEach(function (a) { delete T[a]; delete EK[a]; }); }
  /* yeni müzik oturunca eski diyarınki bırakılır (bir parça ~40 MB): yalnız bu diyarınkiler ve sıradaki sahne kalır */
  function ayikla() { var k = istek.replace('dev_', ''); Object.keys(T).forEach(function (a) { if (a !== istek && a.replace('dev_', '') !== k && a !== ONDEN[istek] && a !== ONDEN['dev_' + k]) { delete T[a]; delete EK[a]; } }); }
  function calis(ad) { ad = duzelt(ad); if (ADLAR.indexOf(ad) < 0) return; sonIstek[ad] = performance.now(); sustu = false; if (istek === ad) return; istek = ad; istekT = performance.now(); y.ton = 0; y.zayif = 0; y.gez = 0; sakin = false; getir(ad).catch(function (e) { MV.hata && MV.hata(e, 'müzik'); }); }
  function kapa(e, sn) { var c = SES.baglam(), t = c.currentTime; if (cum) { cum.g.gain.cancelScheduledValues(t); cum.g.gain.setTargetAtTime(0, t, sn); try { cum.s.stop(t + sn * 6); } catch (x) { } cum = null; } /* dost ezgisi yeni müziğin üstüne taşmasın */ for (var a in e.L) { var q = e.L[a]; q.k.gain.cancelScheduledValues(t); q.k.gain.setTargetAtTime(0, t, sn); q.s.stop(t + sn * 6); } }
  var istekT = 0;
  function basla(ad, bas) {
    var c = SES.baglam(), t = c.currentTime, D = T[ad], e = calan, tek = D.tek, gec = tek ? e ? .1 : .04 : e ? .35 : .08, of = bas === undefined ? tek ? Math.max(0, (performance.now() - istekT) / 1000 - .15) : 0 : bas, z; if (tek && of > D.s) of = D.s; z = { ad: ad, t0: t + gec - of, L: {}, ton: 0, tek: tek }; if (e) kapa(e, tek ? .12 : .28);
    ['a', 'b', 'c'].forEach(function (q) { if (!D[q]) return; var s = c.createBufferSource(), k = c.createGain(); k.gain.value = 0; k.connect(SES.muzikYolu()); s.buffer = D[q]; if (!tek) { s.loop = true; s.loopStart = PAY; s.loopEnd = PAY + D.s; } s.connect(k); s.start(t + gec, Math.min(PAY + of, D[q].duration)); s.onended = function () { k.disconnect(); }; z.L[q] = { s: s, k: k, v: 0 }; }); calan = z;
  }
  function pay(a, v, sn) { var q = calan && calan.L[a]; if (q && Math.abs(q.v - v) > .015) { q.v = v; q.k.gain.setTargetAtTime(v, SES.baglam().currentTime, sn); } }
  /* ses.js her karede çağırır (bağlam çalışırken) */
  function yuru(dt) {
    var u = window.KAYIP && KAYIP.durumu; if (!istek && !sustu && (u === 'giris' || u === 'harita')) calis(u);      // durum olayı kaçtıysa
    if (!istek) { if (calan) { kapa(calan, .4); calan = null; } return; }
    if (!calan || calan.ad !== istek) { if (T[istek]) basla(istek); else { if (calan) { kapa(calan, .6); calan = null; } getir(istek); return; } }
    var c = SES.baglam(); if (!c) return; if (calan.tek) { pay('a', 1, .05); pay('b', 1, .05); pay('c', 1, .05); if (ONDEN[istek] && !T[ONDEN[istek]]) getir(ONDEN[istek]); return; } if (cum && c.currentTime > cum.bit) cum = null; var bol = BOLUMLER.indexOf(istek) >= 0, dv = istek.slice(0, 4) === 'dev_', k = sakin ? 0 : bol || dv ? y.elle : 0;
    if (y.zayif > 0) { y.zayif -= dt; k *= .25; } if (bol) { y.gez += dt; if (y.gez > 20 && y.gez - dt <= 20) getir('dev_' + istek); } if (ONDEN[istek] && (istek === 'giris' || sakin || y.ton) && !T[ONDEN[istek]] && !inen[ONDEN[istek]]) getir(ONDEN[istek]);
    var n = Math.max(0, Math.floor((c.currentTime - calan.t0) / (T[istek] ? T[istek].s / 3 : 12)));      // gezerken ezgi ara ara dinlenir: uzun bölümde bıktırmasın
    if (!calan.ayikla && c.currentTime - calan.t0 > 4) { calan.ayikla = 1; ayikla(); } pay('a', sakin ? .7 : 1, .4); pay('b', cum && c.currentTime > cum.t - .15 ? .25 : dv || !bol || k > .3 ? 1 : EZGI[n % EZGI.length], cum ? .12 : .8); var h = Math.pow(sin(k / .85), .8), q = calan.L.c; pay('c', h, q && h > q.v ? .22 : 1.1);
    if (y.ton !== calan.ton) { calan.ton = y.ton; for (var a in calan.L) calan.L[a].s.playbackRate.setTargetAtTime(Math.pow(2, y.ton / 12), c.currentTime, .05); }
  }
  function sar(sn) { var D = calan && calan.tek && T[calan.ad]; if (!D || !SES.baglam()) return false; if (Math.abs(an() - sn) < .25) return true; basla(calan.ad, Math.max(0, +sn || 0)); return true; }
  function an() { var c = SES.baglam(); if (!c || !calan) return 0; var D = T[calan.ad], t = c.currentTime - calan.t0; return !D ? 0 : D.tek ? Math.max(0, Math.min(t, D.s)) : ((t % D.s) + D.s) % D.s; }
  function cumle(ad) {
    var c = !kapali() && SES.baglam(), D = calan && T[calan.ad], B = calan && EK[calan.ad] && EK[calan.ad][ad]; if (!c) return 0; if (!B) { SES.cal('dostGeldi', { ara: 1.5 }); return 2; }
    var t = c.currentTime, o = D.olcu, k = Math.ceil((t + .06 - calan.t0) / o), t1 = Math.max(t + .02, calan.t0 + k * o), s = c.createBufferSource(), g = c.createGain(); if (cum) { cum.g.gain.setTargetAtTime(0, t1 - .02, .06); } s.buffer = B; s.playbackRate.value = Math.pow(2, (calan.ton || 0) / 12); s.connect(g); g.connect(SES.muzikYolu()); s.start(t1); s.onended = function () { g.disconnect(); }; cum = { t: t1, bit: t1 + (D.cs || 2 * o), g: g, s: s }; return D.cs || 2 * o;
  }
  /* DO'daki akorlu efekt kaç yarım ses kaysın ki çalan müzikle en çok örtüşsün (-3..3) */
  var UYUM = {}; function uyum() { var ad = calan && calan.ad, D = T[ad]; if (!D) return 0; var a = ad + calan.ton; if (UYUM[a] !== undefined) return UYUM[a]; var S = D.dizi.map(function (x) { return (x + D.kok + calan.ton + 24) % 12; }), en = -1, r = 0; [0, 1, -1, 2, -2, 3, -3].forEach(function (n) { var p = 0; [0, 4, 7, 0, 7, 2, 9].forEach(function (x) { if (S.indexOf((x + n + 24) % 12) >= 0) p++; }); if (p > en) { en = p; r = n; } }); return UYUM[a] = r; }
  var MUZIK = window.MUZIK = {
    adlar: ADLAR, calis: calis, hazirla: getir, yogun: function (k) { if (k === undefined) return y.elle; y.elle = sin(+k || 0); }, sus: function () { istek = null; sustu = true; },
    sakin: function (b) { sakin = b !== false; }, ton: function (n) { y.ton = +n || 0; }, _yuru: yuru, _koptu: function () { calan = null; cum = null; }, sar: sar, an: an, cumle: cumle, uyum: uyum, anlar: function (ad) { return T[ad] && T[ad].anlar || window.MUZIK_VERI && MUZIK_VERI[ad] && (MUZIK_VERI[ad].anlar || MUZIK_VERI[ad].yer) || null; },
    /* i. basamağın yarım ses olarak yeri (Do=0): o anki müziğin beş sesli dizisinden, i arttıkça tizleşir */
    basamak: function (i) { var D = T[istek] || calan && T[calan.ad], L = D && D.dizi || [0, 2, 4, 7, 9], k = D ? D.kok : 0, n = L.length, i0 = Math.floor(i); if (k > 6) k -= 12; return k + (calan ? calan.ton : 0) + L[((i0 % n) + n) % n] + 12 * Math.floor(i0 / n); },
    get durumu() { return { istek: istek, calan: calan && calan.ad, bellek: Object.keys(T), katman: calan && Object.keys(calan.L).map(function (a) { return a + ':' + calan.L[a].v.toFixed(2); }).join(' '), ton: calan && calan.ton }; }
  };
  if (!window.OLAY) return;
  OLAY.on('durum', function (d) { if (d && typeof d === 'object') d = d.d || d.durum; if (d === 'giris' || d === 'harita') { y.elle = 0; calis(d); } });
  OLAY.on('dev', function (v) { if (!v) return; var e = v.evre; if (e === 3) y.ton = 1; else if (e === 1 || e === 2 || e === 'gelis') y.ton = 0; else if (e === 'zayif') y.zayif = 1.6; else if (e === 'bitiris') { y.ton = 0; sakin = true; }  });
  function diyaraDon() { sakin = false; y.elle = 0; y.ton = 0; if (istek && istek.slice(0, 4) === 'dev_') calis(istek.slice(4)); }
  OLAY.on('uyanis', function (v) { if (!v) return; if (v.evre === 'basla') { sakin = true; y.elle = 0; } else if (v.evre === 'egil' || v.evre === 'bitti') diyaraDon(); });
  var once = null; OLAY.on('sahne', function (v) { if (!v) return; if (SAHNELER.indexOf(v.ad) >= 0) { if (v.evre === 'basla') { if (istek && SAHNELER.indexOf(istek) < 0) once = istek; if (v.ad !== istek) calis(v.ad); } else if (v.evre === 'bitti' && istek === v.ad && once && v.ad !== 'son' && v.ad !== 'sabah') { calis(once.slice(0, 4) === 'dev_' ? once.slice(4) : once === 'giris' ? 'orman' : once); once = null; } } else if (v.evre === 'basla') { var m = /^(.+)_gir$/.exec(v.ad); if (m && BOLUMLER.indexOf(m[1]) >= 0) { y.elle = 0; calis(m[1]); } } });
})();
