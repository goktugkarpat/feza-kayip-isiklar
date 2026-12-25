/* Bütün efektler ve ses yolu. Sahibi: ses. Müzik: muzik.js. Anlatıcı kaydı: anlatici.js (ses yolunu buradan alır).
   SES.cal(ad,{guc:1, hiz:1, x:dünya x'i (sağdan/soldan ve uzaktan duyulur), nota:i, gecik:sn, pan:-1..1, ara:sn, sabit:true})   bilinmeyen ad sessiz geçer; çeşitleri kendisi değiştirir
     nota:i → o anki müziğin dizisinden i. basamak (para kalp tik nota tak buz için); SES.nota(i,{guc}) yumuşak çan
   SES.surekli(ad,{guc,hiz}) → HER KAREDE çağırılan sürekli ses: 'ates' 'ruzgar' 'yuvarlan' 'isin'. Çağırmayı bırakınca .2 sn'de susar.
   SES.ganimet(nadir 0..4) → beyazdan altına yükselen ödül sesi ('ganimet' olayında kendiliğinden: esya/esyaNadir'in yerine geçer)
   Kılıç: savur vurAhsap vurYumusak vurTas vurMetal vurAgir sek kirik puf duman · Ödül: para kalp iksir esya esyaNadir tak sandik kapi isik seviye sihir yumurta catlak
   Hareket: adim (bölümüne göre toprak/kum/taş) zipla dusus kalkis · Büyü: buyu ates buz simsek ruzgar su dalga lav lavFokurda · İşaret: uyari sersem
   Dev: dev_gelis dev_zayif dev_evre dev_bitis homur vrak kiskac kukre tasgul hokusgul emme yut hik hapsu boing kagit duste hop konfeti sis nefes · Küçük düşman: minik · Arayüz: tik dugme ac kapat nota alkis
   Karakter: gulme feza_guc feza_ay feza_sevin piril_sevin bilbo_hav bilbo_sevin kartal
   Kendiliğinden: bölümün ortam sesi (kuş, dalga, damla, rüzgâr, kor, tıkırtı), Feza'nın vuruş nefesi ve 'ay' sesi; büyük seslerde müzik yer açar.
   Anlatıcı için: SES.baglam() → AudioContext|null · SES.sozCal(AudioBuffer) → Promise (true/false) · SES.sozSus() · SES.coz(base64, hz) → AudioBuffer · SES.betik(yol); söz çalarken müzik ve efekt kısılır.
   ?sessiz: ses bağlamı hiç açılmaz, ses dosyası yüklenmez.  ?sessiz&seskayit: hoparlöre BAĞLANMADAN çalışır; SES.kaydet(true)…SES.kaydet() çıkan sesi, SES.olaylar çalınanları verir. */
(function () {
  'use strict';
  var MV = window.MV || {}, Q = MV.q || new URLSearchParams(location.search), sessiz = Q.has('sessiz'), KAYIT = Q.has('seskayit'), AC = window.AudioContext || window.webkitAudioContext, OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext, KAPALI = sessiz && !KAYIT || !AC || !OAC;
  var c = null, N = {}, T = {}, bas = {}, canli = [], sonCal = {}, sonSec = {}, az = {}, gizli = document.hidden, acikMi = true, takili = 0, sur = {}, kisSon = 0, soz = null, dizi = { n: 0, t: -9 };
  /* notalı seslerin kendi perdesi (Do'ya göre yarım ses): kayıt Do ise 0 */
  var PERDE = {}, SUREKLI = { ates: 'd_ates', ruzgar: 'd_ruzgar', yuvarlan: 'd_yuvarlan', isin: 'd_isin' }; 'orman koy ocak gok kor kale'.split(' ').forEach(function (a) { SUREKLI['hava_' + a] = 'd_' + a; });
  var BASKA = { hav: 'bilbo_hav', havla: 'bilbo_hav', kahkaha: 'gulme', gidik: 'gulme', sevin: 'feza_sevin', carp: 'vurAhsap', patla: 'puf', devril: 'kirik', fuu: 'ruzgar', firlat: 'ruzgar', inis: 'duman', popo: 'dusus', topla: 'para', yildiz: 'sihir', kuyruklu: 'sihir', kademe: 'seviye', kutla: 'dev_bitis', parca: 'isik',
    yukselen: 'kalkis', ding: 'kalp', kristal: 'buz', pitir: 'minik', kilic: 'tak', silah: 'tak', zirh: 'tak', baslik: 'tak', pelerin: 'tak', tilsim: 'tak', besli: 'yut', vur: 'vurYumusak', metal: 'vurMetal', cikar: 'kapat' };   // başka adla istenenler
  /* büyük an: [müzik ne kadar kalsın, sn] */
  var BUYUK = { dev_gelis: [.25, 2.6], dev_evre: [.4, 1.6], dev_zayif: [.55, .9], dev_bitis: [.12, 4.2], seviye: [.35, 1.8], isik: [.3, 2.8], ganimet_d: [.55, 1.2], ganimet_e: [.25, 2.4], esyaNadir: [.55, 1.2], sandik: [.7, 1], dusus: [.5, 1.2], yet_atlayis_vur: [.35, 1], yet_yildiz_vur: [.35, 1.2], yet_muhur: [.35, 1.6] }, ZEMIN = { koy: 'adimKum', ocak: 'adimTas', kor: 'adimTas', kale: 'adimTas' };
  function kis(x, a, b) { return x < a ? a : x > b ? b : x; } function simdi() { return performance.now() / 1000; } function bekle(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function hata(yer, e) { if (MV.hata) MV.hata(e, 'ses.' + yer); else console.error(yer, e); }

  /* ---------- dosyalar: gelmeyen dosya gelene dek yeniden istenir ---------- */
  function betik(u) { return new Promise(function (r) { var s = document.createElement('script'), z = setTimeout(function () { son(false); }, 20000); function son(b) { clearTimeout(z); s.onload = s.onerror = null; if (!b && s.parentNode) s.parentNode.removeChild(s); r(b); } s.async = true; s.src = MV.yol ? MV.yol(u) : u; s.onload = function () { son(true); }; s.onerror = function () { son(false); }; document.head.appendChild(s); }); }
  function nefes() { return MV.nefes ? MV.nefes(0) : bekle(0); }
  async function bayt(b) { if (Uint8Array.fromBase64) return Uint8Array.fromBase64(b).buffer; if (MV.b64) return (await MV.b64(b)).buffer; var i = atob(b), u = new Uint8Array(i.length); for (var k = 0; k < u.length; k++) u[k] = i.charCodeAt(k); return u.buffer; }
  async function coz(b64, hz) { if (!b64 || !OAC) return null; hz = hz || 44100; try { await nefes(); var o = az[hz] || (az[hz] = new OAC(1, 1, hz)), y = await bayt(b64); return await new Promise(function (r) { var p = o.decodeAudioData(y, r, function () { r(null); }); if (p && p.catch) p.catch(function () { r(null); }); }); } catch (e) { return null; } }
  function baslangic(b) { var x = b.getChannelData(0), n = Math.min(x.length, b.sampleRate * .12 | 0); for (var i = 0; i < n; i++) if (x[i] > .004 || x[i] < -.004) return Math.max(0, i / b.sampleRate - .001); return 0; } // mp3 başındaki boşluğu atla
  var ONCE = /^(dugme|tik|savur|vur|puf|para|adim|sek|kirik)/, basladi = false;
  async function yukle() {
    if (KAPALI || basladi) return; basladi = true;
    for (var d = 0; !window.SES_EFEKT; d++) { await betik('muzik/efekt.js'); if (!window.SES_EFEKT) await bekle(Math.min(8000, 700 * (d + 1))); }
    var E = window.SES_EFEKT, L = Object.keys(E).sort(function (a, b) { return ONCE.test(b) - ONCE.test(a); });
    for (var i = 0; i < L.length; i += 4) await Promise.all(L.slice(i, i + 4).map(async function (k) { var h = k.slice(0, 2) === 'd_' ? 32000 : 44100, b = await coz(E[k], h) || await coz(E[k], h); E[k] = null; if (b) { bas[k] = baslangic(b); T[k] = b; } else hata('coz', k); }));
    SES.hazir = true;
  }

  /* ---------- ses yolu: efekt → sıkıştırıcı ┐  müzik (kısma) ┼→ tepe sınırlayıcı → çıkış  söz (netlik) ┘ ---------- */
  function K(g, h) { var n = c.createGain(); n.gain.value = g; if (h) n.connect(h); return n; }
  function KS(esik, oran, on, bir, diz) { var k = c.createDynamicsCompressor(); k.threshold.value = esik; k.ratio.value = oran; k.attack.value = on; k.release.value = bir; k.knee.value = diz; return k; }
  function suz(tur, f, q, g) { var b = c.createBiquadFilter(); b.type = tur; b.frequency.value = f; if (q) b.Q.value = q; if (g) b.gain.value = g; return b; }
  function yak(p, v, sn) { p.setTargetAtTime(v, c.currentTime, sn); }
  function oturum() { try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { } } // iPad sessiz anahtarı açıkken de çalsın
  function kurBaglam() {
    oturum(); c = new AC({ latencyHint: 'interactive' }); N = {}; canli = []; sur = {}; sonCal = {};
    N.cikis = K(1); if (KAYIT) kayitKur(); else N.cikis.connect(c.destination);
    var lim = KS(-4, 20, .002, .1, 0); lim.connect(K(.86, N.cikis)); N.son = K(.8, lim);
    var sk = KS(-15, 3.2, .006, .14, 9); sk.connect(K(.72, N.son)); N.efKis = K(1, sk); N.efekt = K(1, N.efKis);
    N.mSuz = suz('lowpass', 18000, .5); N.mSuz.connect(N.son); N.mVur = K(1, N.mSuz); N.mKis = K(1, N.mVur); N.muzik = K(.78, N.mKis);
    var s1 = suz('highpass', 130, .7), s2 = suz('peaking', 2700, .8, 3), s3 = KS(-22, 2.2, .005, .15, 10); s1.connect(s2); s2.connect(s3); s3.connect(K(.95, N.son)); N.soz = K(1, s1);
  }

  /* ---------- tek seferlik sesler ---------- */
  function cesit(ad) { if (T[ad]) return ad; var n = 0; while (T[ad + (n + 1)]) n++; if (!n) return null; var i = 1 + (Math.random() * n | 0); if (n > 1 && i === sonSec[ad]) i = i % n + 1; sonSec[ad] = i; return ad + i; }
  function calisir() { return c && c.state === 'running' && !gizli && acikMi; }
  /* ses dosyası henüz gelmediyse duyulur küçük bir yedek: oyun hiçbir zaman büsbütün sessiz kalmaz */
  function yedek(ad, o, t) { if (SES.hazir || !/^(tik|dugme|savur|vurAhsap|vurYumusak|para|zipla|puf)$/.test(ad)) return null; var s = c.createOscillator(), k = c.createGain(), f = 523 * Math.pow(2, (o.nota === undefined ? 0 : basamak(o.nota)) / 12); s.type = 'sine'; s.frequency.setValueAtTime(f, t); if (/zipla|savur|puf/.test(ad)) s.frequency.exponentialRampToValueAtTime(f * 1.8, t + .18); k.gain.setValueAtTime(0, t); k.gain.linearRampToValueAtTime(.12, t + .006); k.gain.exponentialRampToValueAtTime(.001, t + .28); s.connect(k); k.connect(N.efekt); s.start(t); s.stop(t + .3); s.onended = function () { k.disconnect(); }; return { s: s, k: k, ad: ad }; }
  function basamak(i) { return window.MUZIK && MUZIK.basamak ? MUZIK.basamak(i) : [0, 2, 4, 7, 9][((i % 5) + 5) % 5] + 12 * Math.floor(i / 5); }
  var BOS = {}; function bolumAd() { var b = window.BOLUM && BOLUM.simdi; return b ? b.ad : null; }
  function cal(ad, o) {
    if (KAPALI || !calisir()) return null; o = o || BOS; if (ad === 'adim') { var bl = bolumAd(); if (bl && ZEMIN[bl] && T[ZEMIN[bl] + 1]) ad = ZEMIN[bl]; } var t = c.currentTime + Math.max(0, o.gecik || 0), ara = o.ara === undefined ? .028 : o.ara; if (Math.abs(t - (sonCal[ad] === undefined ? -9 : sonCal[ad])) < ara) return null;
    var a = cesit(ad) || BASKA[ad] && cesit(BASKA[ad]), nt = typeof o.nota === 'number'; if (!a) return yedek(ad, o, t); sonCal[ad] = t; var ayni = 0, e = null, i; for (i = 0; i < canli.length; i++) if (canli[i].ad === ad) { ayni++; e = e || canli[i]; }
    if (ayni < 6) e = canli.length > 26 ? canli[0] : null; if (e) { canli.splice(canli.indexOf(e), 1); try { e.k.gain.setTargetAtTime(0, c.currentTime, .012); e.s.stop(c.currentTime + .06); } catch (x) { } }
    var s = c.createBufferSource(), k = c.createGain(), son = k, h = +o.hiz || 1, g = o.guc === undefined ? 1 : kis(+o.guc || 0, 0, 1.6); s.buffer = T[a];
    if (nt) h *= Math.pow(2, (basamak(kis(o.nota, -5, 14)) - (PERDE[ad] || 0)) / 12); else if (!o.sabit) h *= .96 + .08 * Math.random(); s.playbackRate.value = kis(h, .25, 4); k.gain.value = g; s.connect(k);
    var p = 0; if (o.pan !== undefined) p = +o.pan; else if (o.x !== undefined && window.OYUNCU) { var ux = o.x - OYUNCU.x, au = Math.abs(ux); if (au < 80) { p = kis(ux / 11, -.6, .6); if (au > 9) k.gain.value = g * Math.max(.2, 1 - (au - 9) / 12); } } if (!o.sabit && !nt) k.gain.value *= .88 + .2 * Math.random(); if (BUYUK[ad] && g > .35) yerAc(BUYUK[ad][0], BUYUK[ad][1]); if (p && isFinite(p) && c.createStereoPanner) { var q = c.createStereoPanner(); q.pan.value = kis(p, -1, 1); k.connect(q); son = q; }
    son.connect(N.efekt); s.start(t, bas[a] || 0); var z = { s: s, k: k, ad: ad }; canli.push(z); s.onended = function () { var i = canli.indexOf(z); if (i >= 0) canli.splice(i, 1); son.disconnect(); };
    if (SES.olaylar) SES.olaylar.push([+t.toFixed(2), a, +g.toFixed(2), +s.playbackRate.value.toFixed(2)]); return z;
  }
  function yerAc(v, sn) { if (!calisir()) return; var t = c.currentTime, g = N.mVur.gain; g.cancelScheduledValues(t); g.setTargetAtTime(v, t, .03); g.setTargetAtTime(1, t + sn, .3); } // büyük sese müzikte yer açar

  /* ---------- sürekli sesler: her karede istenir, istenmeyince söner ---------- */
  function surekli(ad, o) {
    if (KAPALI || !calisir()) return; var d = SUREKLI[ad]; if (!d || !T[d]) return; o = o || {}; var z = sur[ad], g = kis(o.guc === undefined ? 1 : +o.guc || 0, 0, 1.4), h = kis(+o.hiz || 1, .4, 2.5);
    if (!z) { if (g < .01) return; z = sur[ad] = { s: c.createBufferSource(), k: K(0, N.efekt), g: 0, h: h }; z.s.buffer = T[d]; z.s.loop = true; z.s.loopStart = .08; z.s.loopEnd = T[d].duration - .08; z.s.playbackRate.value = h; z.s.connect(z.k); z.s.start(0, .08); }
    z.son = simdi(); if (Math.abs(g - z.g) > .02) { z.g = g; yak(z.k.gain, g, .07); } if (Math.abs(h - z.h) > .012) { z.h = h; yak(z.s.playbackRate, h, .08); }
  }
  function surYuru() { var t = simdi(); for (var a in sur) { var z = sur[a]; if (t - z.son > .2) { delete sur[a]; yak(z.k.gain, 0, .08); try { z.s.stop(c.currentTime + .6); } catch (e) { } (function (k) { z.s.onended = function () { k.disconnect(); }; })(z.k); } } }

  /* ---------- söz: anlatıcı kaydı buradan çıkar ---------- */
  function sozSus() { var z = soz; if (!z) return; soz = null; try { z.k.gain.setTargetAtTime(0, c.currentTime, .04); z.s.stop(c.currentTime + .25); } catch (e) { } z.bit(false); }
  function sozCal(b) {
    if (KAPALI || !calisir() || !b) return Promise.resolve(false); sozSus();
    return new Promise(function (r) { var s = c.createBufferSource(), k = K(1, N.soz), z = { s: s, k: k, bit: r }; s.buffer = b; s.connect(k); s.onended = function () { k.disconnect(); if (soz === z) { soz = null; r(true); } }; soz = z; s.start(c.currentTime + .03); });
  }
  var ms = {};
  function kisYuru() {
    var s = !!soz || simdi() < kisSon, u = window.KAYIP && KAYIP.durumu, d = u === 'mola', q = u === 'canta', m = s ? .5 : d ? .6 : q ? .75 : 1, e = s ? .65 : 1, f = d ? 700 : q ? 1500 : 18000;
    if (m !== ms.m) { ms.m = m; yak(N.mKis.gain, m, m < 1 ? .07 : .35); } if (e !== ms.e) { ms.e = e; yak(N.efKis.gain, e, .08); } if (f !== ms.f) { ms.f = f; yak(N.mSuz.frequency, f, .12); }
  }

  /* ---------- açma, kesinti, arka plan ---------- */
  function ac() {
    if (KAPALI || !acikMi || gizli) return; if (!c) kurBaglam(); oturum();
    if (c.state !== 'running') {
      var b = c; c.resume().catch(function () { }); try { var s = c.createBufferSource(); s.buffer = c.createBuffer(1, 64, 22050); s.connect(N.cikis); s.start(0); } catch (e) { }
      setTimeout(function () { if (c === b && !gizli && acikMi && c.state !== 'running') { if (++takili >= 2) { takili = 0; yenidenKur(); } } else takili = 0; }, 900); // iPad'de telefon/Siri sonrası takılırsa: sonraki dokunuşta yeni bağlam
    }
  }
  function yenidenKur() { sozSus(); try { c.close(); } catch (e) { } c = null; ms = {}; sur = {}; if (window.MUZIK) MUZIK._koptu(); }
  function gizle(g) { if (g === gizli) return; gizli = g; if (!c) return; if (g) { sozSus(); try { c.suspend(); } catch (e) { } } else setTimeout(function () { if (!gizli) ac(); }, 60); }
  function acik(v) { if (v === undefined) return acikMi; acikMi = v !== false && v !== 0; if (c) { if (!acikMi) { sozSus(); try { c.suspend(); } catch (e) { } } else ac(); } return acikMi; }

  /* ---------- deneme: hoparlöre gitmeden çıkan sesi topla ---------- */
  var kay = null;
  function kayitKur() { var p = c.createScriptProcessor(4096, 2, 2), bos = c.createMediaStreamDestination(); N.cikis.connect(p); p.connect(bos); N._p = p; p.onaudioprocess = function (e) { if (!kay) return; for (var i = 0; i < 2; i++) kay[i].push(new Float32Array(e.inputBuffer.getChannelData(i))); }; }
  function kaydet(basla) { if (!KAYIT) return null; if (basla) { kay = [[], []]; return c && c.sampleRate; } var k = kay; kay = null; if (!k || !k[0].length) return null; var n = k[0].length * 4096, o = new Int16Array(n * 2); for (var j = 0; j < 2; j++) k[j].forEach(function (b, i) { for (var q = 0; q < 4096; q++) o[(i * 4096 + q) * 2 + j] = kis(b[q], -1, 1) * 32767; }); var u = new Uint8Array(o.buffer), s = ''; for (var i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); return btoa(s); }

  var SES = window.SES = {
    kapali: KAPALI, hazir: KAPALI ? undefined : false, sessiz: sessiz, ac: ac, acik: acik, ayarla: acik, cal: cal, surekli: surekli, nota: function (i, o) { o = o || {}; return cal('nota', { nota: i, guc: o.guc === undefined ? .8 : o.guc, gecik: o.gecik, pan: o.pan, x: o.x }); }, yerAc: yerAc,
    sustur: function (ad) { if (sur[ad]) sur[ad].son = -9; if (c) canli.forEach(function (z) { if (z.ad === ad) try { yak(z.k.gain, 0, .05); z.s.stop(c.currentTime + .35); } catch (e) { } }); },
    baglam: function () { return calisir() ? c : null; }, muzikYolu: function () { return N.muzik; }, sozYolu: function () { return N.soz; }, sozCal: sozCal, sozSus: sozSus, coz: coz, betik: betik, kaydet: kaydet, olaylar: KAYIT ? [] : null, var: function (ad) { return !!(T[ad] || T[ad + 1]); },
    get durumu() { return { baglam: c && c.state, hz: c && c.sampleRate, ses: canli.length, surekli: Object.keys(sur), tampon: Object.keys(T).length, soz: !!soz, kisik: ms.m, gizli: gizli, acik: acikMi, muzik: window.MUZIK && MUZIK.durumu }; }
  };
  if (KAPALI) return;
  document.addEventListener('visibilitychange', function () { gizle(document.hidden); }); addEventListener('pagehide', function () { gizle(true); }); addEventListener('pageshow', function () { gizle(document.hidden); });
  ['pointerdown', 'pointerup', 'touchend', 'keydown'].forEach(function (a) { addEventListener(a, function () { if (!c || c.state !== 'running') { if (gizli && !document.hidden) gizli = false; ac(); } }, { capture: true, passive: true }); });
  function git() { yukle().catch(function (e) { hata('yukle', e); }); }
  if (window.OLAY) OLAY.on('hazir', function () { if (!c && acikMi) try { kurBaglam(); } catch (e) { hata('bağlam', e); } });   // ses yolu perde altında kurulur (ilk dokunuşta ~100 ms takılmasın); çalmaya yine ilk dokunuşta başlar

  /* ---------- olaylar ---------- */
  function dinle(ad, f) { if (window.OLAY) OLAY.on(ad, function (v) { if (calisir()) f(v === undefined || v === null ? {} : v); }); }
  if (window.OLAY) { OLAY.on('acildi', function () { setTimeout(git, 200); }); OLAY.on('hazir', function () { setTimeout(git, 3000); }); }
  function ganimet(n, o) { n = kis(Math.round(+n || 0), 0, 4); return cal('ganimet_' + 'abcde'[n], o || { sabit: true, ara: .12 }); } SES.ganimet = ganimet;
  dinle('ganimet', function (v) { if (!v.e) return; var n = v.e.nadir, t = c.currentTime; ['esya', 'esyaNadir'].forEach(function (a) { if (t - sonCal[a] < .06) SES.sustur(a); }); ganimet(n); });
  var nefesT = 0; dinle('vurus', function (v) { var o = v.o || {}; if (o.kaynak && window.OYUNCU && o.kaynak !== OYUNCU && o.kaynak !== 'oyuncu') return; var t = simdi(); if ((o.agir || o.zincir === 3) && t > nefesT) { nefesT = t + 2.2 + Math.random() * 3; cal('feza_guc', { guc: .55 }); } });   // seyrek: her vuruşta bağırmak yorar
  dinle('oyuncuVuruldu', function () { cal('feza_ay', { guc: .7, ara: 1.2 }); });
  if (window.OLAY) OLAY.on('soz', function (v) { kisSon = v && /bit|son|sus|kes/.test(v.evre || '') ? 0 : simdi() + 9; });

  var havaO = { guc: 0 }; function hava() { var u = KAYIP.durumu, b = (u === 'oyun' || u === 'dev') && window.BOLUM && BOLUM.simdi; if (b && SUREKLI['hava_' + b.ad]) { havaO.guc = b.evre === 'gez' ? 1 : .45; surekli('hava_' + b.ad, havaO); } }
  var gecen = 0;
  if (window.KAYIP && KAYIP.sistem) KAYIP.sistem('ses', { sira: 70, herKare: function (dt) { if (!basladi && (gecen += dt) > 2.5) git(); if (!calisir()) return; kisYuru(); hava(); surYuru(); if (window.MUZIK) MUZIK._yuru(dt); } });
})();
