/* ANLATICI: kadın anlatıcı. Metinler src/sozler.js, kayıtlar sesler/anlatici.js (açılıştan sonra kendiliğinden iner). Sahibi: anlatici.
   ANLATICI.soyle(anahtar | [anahtarlar] | aile, {oncelik, gecik, omur, hemen, ara}) → true: sıraya girdi / çalıyor
     anahtar 'virak_gel' · dizi ['ac1','ac2']: art arda · aile 'ov' 'kalk' 'yeniesya' 'silah' 'giris' 'bekle': torbadan seçer, aynısı üst üste gelmez
     oncelik (verilmezse anahtardan bulunur): 3 hikâye ve dev anları · 2 yön · 1 küçük haber · 0 sohbet (yalnız sessizlikte). ≤1 olanlar: iki söz arası en az 5 sn, savaşta söylenmez.
     gecik sn · omur: sıra bu sürede gelmezse söylenmez · hemen: çalan daha önemsiz sözü keser (kesilen söz sonra baştan söylenir) · ara: aynı aile için en az sn
   ANLATICI.dikkat('mantik' | 'mantik_ders', {yine, ders:sn}) → ders sözü. Her karşılaşmada, her karede bile çağrılabilir: ömründe 3 kez, bölüm başına 2 kez, en az 40 sn arayla.
     yine:true → aynı hata üst üste olunca bir daha (bölüm başına 2, en az 6 sn arayla) · söz bitene (ya da `ders` sn) kadar BAŞKA SÖZ GİRMEZ, gelenler bekler; çocuk erken yaparsa ANLATICI.dersBitti()
     soyle('..._ders') de ders sayılır (kilitler), yalnız ömür sayısına bakmaz.
   Sınıflar: seçim ekranı soyle('sec_davet'), dokununca soyle('sec_<sınıf>', {hemen:true}) der · yet_<kod> ders sayılır, 'yetenekAcildi' olayında kendiliğinden söylenir · takim_tamam, yildiz_tozu, iksir1: soyle ile.
   KENDİLİĞİNDEN: oyuncuKalkti → kalk · seviye → seviye1 · takildi → altin1/silah/yeniesya · alan bitince ara sıra ov · uzun süre dokunulmayınca bekle. Ayrıca çağrılırsa iki kez söylenmez.
   Diğerleri: ANLATICI.sus() · .calan (anahtar ya da null) · .var(anahtar) · .sure(anahtar) sn · .acik(b) · .gunluk [[t, anahtar, 'basla'|'kesildi']]
   Olay: 'soz' {anahtar, evre:'basla'|'bitti', sure}; müzik bununla kısılır. ?sessiz: ses çıkmaz, zamanlama ve olaylar aynen işler. Molada söz susar, dönünce baştan. */
(function () {
  'use strict';
  var S = window.SOZLER || {}, ARA = 5, BELLEK = 12, AILE = {}, TORBA = {}, SON = {}, sonT = {}, aileT = {}, tampon = {}, tamponSira = [], inen = {};
  var acik = true, T = 0, calan = null, bek = null, dizi = null, yarim = null, kilit = 0, sonBit = -99, sonGirdi = 0, savasta = false, devde = false, bekN = 0, atla = false, dersSon = {}, dersN = {}, yineN = {};
  var ONEMLI = /^(ac\d|son\d|isik\d|harita\d|giris\d|sec_\w+|takim_tamam)$|_(gir|gel|dost|a1)$/, KISA = /^(virak_yapisti|kabuk_don|kabuk_dalga|takir_devril|takir_kral|ucurtma_yer|ucurtma_uc|harli_yigil|hokus_yanlis|hokus_kapak)$/,
    DEVLER = /^(virak|kabuk|takir|ucurtma|harli|hokus)_/, KUCUK = /^((ov|yeniesya|silah|altin|fener|seviye|sandik|gizli|bekle|iksir)\d|yildiz_tozu)$/, AILE_ARA = { ov: 45, yeniesya: 25, silah: 15, altin: 15, bekle: 20, sandik: 20, fener: 30, seviye: 10, kalk: 6, seckin: 15, iksir: 60 };
  Object.keys(S).forEach(function (k) { var g = aile(k); if (/\d$/.test(k)) (AILE[g] = AILE[g] || []).push(k); });
  function aile(k) { return k.replace(/_?\d+$/, ''); }
  function paket(k) { return window.SES_ANLATICI && SES_ANLATICI[k]; }
  function sessiz() { return window.SES && SES.sozCal ? !!SES.kapali : true; } // ses yolu yoksa ya da ?sessiz: yalnız zamanlama işler
  function durum() { return KAYIP.durumu || ''; }
  function durdu() { var d = durum(); return d === 'mola' || d === 'canta'; }
  function dersMi(k) { return /_ders$|^yet_/.test(k) || k === 'vur_tut' || k === 'ocak_kapi'; }
  function oncelik(k) { return dersMi(k) ? 2.5 : ONEMLI.test(k) || DEVLER.test(k) ? 3 : KUCUK.test(k) ? 1 : 2; }
  function sec(k) {
    if (S[k]) return k; var L = AILE[k]; if (!L) return S[k + '_ders'] ? k + '_ders' : null;
    var t = TORBA[k]; if (!t || !t.length) { t = TORBA[k] = L.slice().sort(function () { return Math.random() - .5; }); if (t.length > 1 && t[t.length - 1] === SON[k]) t.unshift(t.pop()); } return t[t.length - 1];
  }

  /* ---------- istek, sıra ---------- */
  function soyle(k, o) {
    o = o || {}; if (typeof o === 'number') o = { oncelik: o };
    if (Array.isArray(k)) { if (!k.length) return false; var r = soyle(k[0], Object.assign({ _ad: 1 }, o)); if (r) dizi = k.length > 1 ? { L: k.slice(1), o: o } : null; return r; }
    if (k === 'son1' && !o._ad) return soyle(['son1', 'son4'], o); // ikizlerin adları arkasından söylenir
    if (k === 'yeniesya1' && SON.yeniesya === k) k = 'yeniesya3';
    k = sec(String(k)); if (!k || !paket(k) || !acik) return false;
    if (calan && calan.k === k || bek && bek.k === k) return true;
    var g = aile(k), ders = o._ders || dersMi(k), on = ders ? 2.5 : KUCUK.test(k) ? Math.min(1, o.oncelik === undefined ? 1 : +o.oncelik) : o.oncelik === undefined ? oncelik(k) : Math.min(3, Math.max(+o.oncelik, ONEMLI.test(k) || DEVLER.test(k) ? 3 : 0)), kisa = KISA.test(k), gec = o.gecik || 0;
    if (!o._yarim) {
      if (T - (sonT[k] === undefined ? -99 : sonT[k]) < (kisa ? 14 : ders ? 6 : on >= 3 ? 8 : 12)) return false;
      if (/\d$/.test(k) && on < 3 && T - (aileT[g] === undefined ? -99 : aileT[g]) < (o.ara || AILE_ARA[g] || 0)) return false;
      if (on <= 1 && (savasta || devde || T < kilit || T + gec - sonBit < ARA || calan)) return false;
      if (on < 1 && bek) return false;
    }
    if (bek && (bek.ders ? on < 3 : bek.on > on)) return false; // sırada bir söz bekler; dersin yerini yalnız hikâye alır
    if (calan && (ders ? calan.on < 2.5 && calan.son - T > .8 : o.hemen && calan.on <= on && !calan.ders)) yaridaKes(); // çalan ders asla kesilmez
    if (!o._zincir) dizi = null;
    bek = { k: k, on: on, ders: ders, yine: !!o._yine, bas: T + gec, omur: o.omur || (kisa ? 1.6 : on >= 3 ? 7 : ders ? 5 : 4) }; bek.bit = bek.bas + bek.omur;
    if (ders) kilit = Math.max(kilit, T + gec + Math.max(o.ders || 0, paket(k).s + 1)); coz(k); return true;
  }
  function dersSay(k) { try { return KAYIT.oku().ders['soz_' + k] || 0; } catch (e) { return dersN[k] || 0; } }
  function dikkat(k, o) {
    o = o || {}; k = S[k + '_ders'] ? k + '_ders' : k; if (!dersMi(k)) return soyle(k, o); if (!paket(k)) return false; if (calan && calan.k === k || bek && bek.k === k) return true; if (atla) return false;
    var g = T - (dersSon[k] === undefined ? -999 : dersSon[k]), yeni = dersSay(k) < 3 && (dersN[k] || 0) < 2 && g >= 40;
    if (!yeni && !(o.yine && g >= 6 && (yineN[k] || 0) < 2)) return false;
    return soyle(k, { _ders: true, _yine: !yeni, ders: o.ders, gecik: o.gecik, omur: o.omur });
  }
  function dersBitti() { kilit = 0; }
  function yuru() {
    if (calan) { if (T > calan.bit) bitti(calan); return; }
    if (yarim && !bek && !dizi && T > kilit && T > sonBit + .6) { var h = yarim; yarim = null; if (T < h.son && (h.on > 1 || !savasta)) soyle(h.k, { oncelik: h.on, omur: 5, _yarim: true }); }
    if (!bek) { if (dizi && T > sonBit + .3) { var d = dizi, k = d.L.shift(); if (!d.L.length) dizi = null; soyle(k, Object.assign({}, d.o, { gecik: 0, _zincir: true, _yarim: true })); } return; }
    if (T < kilit && !bek.ders) { bek.bit = Math.max(bek.bit, kilit + bek.omur); if (KISA.test(bek.k)) { if (T > bek.bas + 4) bek = null; } return; } // ders sürüyor: söz sırada bekler
    if (T > bek.bit) { bek = null; return; } if (T < bek.bas || T < sonBit + .25) return;
    if (!sessiz()) { if (!SES.baglam()) return; if (!tampon[bek.k]) return coz(bek.k); }
    var b = bek; bek = null; cal(b);
  }
  function cal(b) {
    var k = b.k, sure = paket(k).s, g = aile(k), t = TORBA[g], z = calan = { k: k, on: b.on, ders: b.ders, bit: T + sure + .05, son: T + sure }, i = t ? t.indexOf(k) : -1; if (i >= 0) t.splice(i, 1);
    if (b.ders) { kilit = Math.max(kilit, T + sure + .6); dersSon[k] = T; if (b.yine) yineN[k] = (yineN[k] || 0) + 1; else { dersN[k] = (dersN[k] || 0) + 1; try { KAYIT.ders('soz_' + k); } catch (e) { } } }
    sonT[k] = aileT[g] = T; SON[g] = k;
    if (!sessiz()) { z.ses = true; z.bit += 1.5; SES.sozCal(tampon[k]).then(function () { bitti(z); }); }
    not(k, 'basla'); OLAY.emit('soz', { anahtar: k, evre: 'basla', sure: sure });
  }
  function not(k, e) { A.gunluk.push([+T.toFixed(1), k, e]); if (A.gunluk.length > 300) A.gunluk.shift(); }
  function bitti(z) { if (calan !== z) return; calan = null; sonBit = T; OLAY.emit('soz', { anahtar: z.k, evre: 'bitti' }); }
  function yaridaKes() { // yarım kalan söz, araya giren bitince baştan söylenir (o ana bağlı kısa dev sözleri hariç)
    var z = calan; if (z && z.son - T > .4 && !KISA.test(z.k) && z.on >= 1) yarim = { k: z.k, on: z.on, son: T + 15 }; kes();
  }
  function kes() { var z = calan; if (!z) return; not(z.k, 'kesildi'); bitti(z); if (z.ses) SES.sozSus(); }
  function sus() { kilit = 0; yarim = bek = dizi = null; kes(); }
  function beklet() { if (calan) { yaridaKes(); kilit = 0; } } // mola, uygulamadan çıkış
  function coz(k) { // kayıt çalınmadan hemen önce çözülür; en çok BELLEK kadarı bellekte durur
    if (sessiz() || tampon[k] || inen[k] || !paket(k)) return; inen[k] = 1;
    SES.coz(paket(k).b, 24000).then(function (x) { inen[k] = 0; if (!x) { MV.hata('çözülemedi', 'anlatici ' + k); if (bek && bek.k === k) bek = null; return; } tampon[k] = x; tamponSira.push(k); while (tamponSira.length > BELLEK) delete tampon[tamponSira.shift()]; });
  }

  /* ---------- kendiliğinden söylenenler ---------- */
  function on(ad, f) { OLAY.on(ad, function (v) { f(v || {}); }); }
  var eskiDurum = '';
  on('durum', function (d) {
    if (typeof d === 'object') d = d.durum || d.d; if (d === eskiDurum) return; var e = eskiDurum; eskiDurum = d;
    if (d === 'mola') return beklet(); if (e === 'mola') return;
    if (d === 'canta' || e === 'canta') return;
    if (/^(giris|harita|toren)$/.test(d) || d === 'sahne' && e !== 'oyun' && e !== 'dev') { sus(); savasta = devde = false; dersN = {}; yineN = {}; } sonGirdi = T; bekN = 0; });
  on('alan', function (v) { if (v.evre === 'gir') { savasta = true; bekN = 0; } else if (v.evre === 'bitti') { savasta = false; if (Math.random() < .35) soyle('ov', { gecik: 1.2, oncelik: 1 }); } });
  on('dev', function (v) { if (v.evre === 'gelis') { devde = true; savasta = false; } else if (v.evre === 'dost' || v.evre === 'son' || v.evre === 'bitiris') { devde = false; kilit = 0; if (bek && bek.ders) bek = null; } });
  on('oyuncuDustu', function () { if (bek && bek.ders) bek = null; if (!calan) kilit = 0; });
  on('oyuncuKalkti', function () { soyle('kalk', { oncelik: 2, gecik: .3 }); });
  on('seviye', function () { soyle('seviye1', { gecik: 1 }); });
  on('yetenekAcildi', function (v) { var k = S['yet_' + v.kod] ? v.kod : null, L = !k && window.SINIF && SINIF.liste && (SINIF.liste[v.kod] || SINIF.liste[SINIF.simdi()]); k = k || L && L.yetenek && L.yetenek[v.i]; if (k) dikkat('yet_' + k, { gecik: .3 }); });
  on('takildi', function (v) { var e = v.e; if (typeof e === 'string' && window.ESYA && ESYA.liste) e = ESYA.liste[e]; if (!e || !/^(oyun|canta|dev)$/.test(durum())) return; soyle(e.nadir >= 4 ? 'altin1' : v.yuva === 'silah' ? 'silah' : 'yeniesya', { gecik: .4 }); });
  addEventListener('pointerdown', function () { sonGirdi = T; }, { capture: true, passive: true });
  document.addEventListener('visibilitychange', function () { if (document.hidden) beklet(); });
  function kendi() {
    var p = window.GIRDI && GIRDI.p; if (p && p.basili) sonGirdi = T;
    if (durum() === 'oyun' && !savasta && !devde && !atla && T - sonGirdi > 12 && bekN < 2) { bekN++; sonGirdi = T; soyle('bekle', { oncelik: 1 }); }
  }

  /* ---------- açılış ---------- */
  var istendi = false; // gelmeyen dosya gelene dek yeniden istenir
  async function yukle() { if (istendi) return; istendi = true; for (var d = 1; !window.SES_ANLATICI; d++) { if (!await (window.SES && SES.betik || MV.betik)('sesler/anlatici.js')) await new Promise(function (t) { setTimeout(t, Math.min(8000, 700 * d)); }); } }
  OLAY.on('acildi', function () { setTimeout(yukle, 300); }); OLAY.on('hazir', function () { setTimeout(yukle, 1500); }); setTimeout(yukle, 9000);
  var A = window.ANLATICI = {
    soyle: soyle, dikkat: dikkat, dersBitti: dersBitti, sus: sus, yukle: yukle, gunluk: [], var: function (k) { return !!paket(k); }, sure: function (k) { return paket(k) ? paket(k).s : 0; },
    acik: function (b) { if (b !== undefined) { acik = !!b; if (!acik) sus(); } return acik; }, get calan() { return calan && calan.k; }, get sirada() { return bek && bek.k; }
  };
  atla = !!(KAYIP.bayrak && KAYIP.bayrak.atla && !KAYIP.bayrak.ders);
  KAYIP.sistem('anlatici', { sira: 69, herKare: function (dt) { T += dt; if (durum() === 'mola') return; kendi(); yuru(); } });
})();
