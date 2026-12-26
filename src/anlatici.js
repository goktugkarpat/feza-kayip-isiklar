/* ANLATICI: kadın anlatıcı. Metinler src/sozler.js; kayıtlar sesler/anlatici.js (her yerde gerekenler + bütün sürelerin listesi SES_SURE, açılıştan sonra iner),
   sesler/anlatici_<diyar>.js (o diyarın ve koruyucusunun sözleri) ve sesler/anlatici_masal.js (ucus kanat son sabah). Paket, sözü istenince ya da diyar açılınca kendiliğinden iner; önceden: ANLATICI.paket('orman'|'masal') → söz. Sahibi: soz.
   ANLATICI.soyle(anahtar | [anahtarlar] | aile, {oncelik, gecik, omur, hemen, ara}) → true: sıraya girdi / çalıyor
     anahtar 'mese_gel' · dizi ['ucus1','ucus2']: art arda · aile 'ov' 'sis' 'kalk' 'yeniesya' 'giris' 'bekle': torbadan seçer, aynısı üst üste gelmez
     oncelik anahtardan bulunur: 4 sahne (ac, gir, uyan, isaret, veda, ucus, kanat, son, sabah) · 3 koruyucu · 2.5 ders · 2 yol ve yön · 1 küçük haber, övgü · 0 sohbet. ≤1 olanlar: iki söz arası en az 5 sn, savaşta söylenmez.
     gecik sn · omur: sıra bu sürede gelmezse söylenmez · hemen: çalan sözü keser (çocuk dokunup sıradaki kareye geçince sahne sözünde bunu ver) · ara: aynı aile için en az sn
     Yol sözü (<diyar>_yolN) savaşta istenirse kaybolmaz, savaş bitince söylenir. <koruyucu>_zayif bir karşılaşmada en çok 3 kez.
   ANLATICI.dikkat('mantik' | 'mantik_ders', {yine, ders:sn}) → ders sözü. Her karşılaşmada, her karede bile çağrılabilir: ömründe 3 kez, bölüm başına 2 kez, en az 40 sn arayla.
     yine:true → aynı hata üst üste olunca bir daha (bölüm başına 2, en az 6 sn arayla) · söz bitene (ya da `ders` sn) kadar BAŞKA SÖZ GİRMEZ, gelenler bekler; çocuk erken yaparsa ANLATICI.dersBitti()
     soyle('..._ders') de ders sayılır (kilitler), yalnız ömür sayısına bakmaz.
   KENDİLİĞİNDEN: oyuncuKalkti → kalk · seviye → seviye1 · takildi → yeniesya · yetenekAcildi → yet_<kod> · alan bitince ara sıra sis ya da ov (övgü en çok 90 sn'de bir) · uzun süre dokunulmayınca bekle. Ayrıca çağrılırsa iki kez söylenmez.
   Diğerleri: ANLATICI.sus() · .calan (anahtar ya da null) · .var(anahtar) · .sure(anahtar) sn (paket inmeden de bilinir) · .acik(b) · .gunluk [[t, anahtar, 'basla'|'kesildi']]
   Olay: 'soz' {anahtar, evre:'basla'|'bitti', sure}; müzik bununla kısılır. ?sessiz: ses çıkmaz, zamanlama ve olaylar aynen işler. Molada söz susar, dönünce baştan. */
(function () {
  'use strict';
  var S = window.SOZLER || {}, ARA = 5, BELLEK = 12, AILE = {}, TORBA = {}, SON = {}, sonT = {}, aileT = {}, tampon = {}, tamponSira = [], inen = {};
  var acik = true, T = 0, calan = null, bek = null, dizi = null, yarim = null, kilit = 0, sonBit = -99, sonGirdi = 0, savasta = false, devde = false, bekN = 0, atla = false, dersSon = {}, dersN = {}, yineN = {};
  var DEVI = { orman: 'mese', batik: 'ada', bozkir: 'yelhan', dagalti: 'gumgum', buz: 'karhan', bulut: 'vuu', kitap: 'yele', vadi: 'alaz', kaf: 'anka', tepe: 'ulu' }, YER = {}; // sözün paketi: gen_voice.py bolum() ile AYNI kural
  Object.keys(DEVI).forEach(function (d) { YER[d] = YER[DEVI[d]] = d; });
  var SAHNE = /^(ac|ucus|kanat|son|sabah)\d$|_(gir\d|uyan|isaret|veda)$/, YON = /^(harita|giris)\d$|^harita_kitap$/, DEVLER = /^(mese|ada|yelhan|gumgum|karhan|vuu|yele|alaz|anka|ulu)_/, YOL = /_yol\d$/, KISA = /_zayif$|^anka_(kucul|son)$/,
    KUCUK = /^(ov|sis|yeniesya|toz|fener|seviye|sandik|gizli|bekle|seckin)\d$/, AILE_ARA = { ov: 90, sis: 45, yeniesya: 25, toz: 30, bekle: 20, sandik: 20, fener: 30, seviye: 10, kalk: 6, seckin: 15 }, yolBek = null, inenP = {}, zayifN = {};
  Object.keys(S).forEach(function (k) { var g = aile(k); if (/\d$/.test(k)) (AILE[g] = AILE[g] || []).push(k); });
  function aile(k) { return k.replace(/_?\d+$/, ''); }
  function paket(k) { return window.SES_ANLATICI && SES_ANLATICI[k]; }
  function sureOf(k) { return window.SES_SURE && SES_SURE[k] || (paket(k) ? paket(k).s : 0); }
  function yeri(k) { if (/^(ucus|kanat|son|sabah)\d$/.test(k)) return 'masal'; var i = k.indexOf('_'); return i > 0 && YER[k.slice(0, i)] || ''; }
  function paketGetir(ad) { // o diyarın sözlerini indirir; gelmezse birkaç kez dener, sonra istenince yine dener
    if (!ad || ad !== 'masal' && !DEVI[ad] || window.SES_PAKET && SES_PAKET[ad]) return Promise.resolve(true);
    return inenP[ad] || (inenP[ad] = (async function () {
      for (var i = 1; i < 5; i++) { await (window.SES && SES.betik || MV.betik)('sesler/anlatici_' + ad + '.js'); if (window.SES_PAKET && SES_PAKET[ad]) break; await new Promise(function (t) { setTimeout(t, 700 * i); }); }
      inenP[ad] = null; return !!(window.SES_PAKET && SES_PAKET[ad]); })());
  }
  function sessiz() { return window.SES && SES.sozCal ? !!SES.kapali || !SES.acik() : true; } // ses yolu yoksa, ses kapatılmışsa ya da ?sessiz: yalnız zamanlama işler
  function durum() { return KAYIP.durumu || ''; }
  function durdu() { var d = durum(); return d === 'mola' || d === 'canta'; }
  function dersMi(k) { return /_ders$|^yet_/.test(k) || k === 'vur_tut'; }
  function oncelik(k) { return dersMi(k) ? 2.5 : SAHNE.test(k) ? 4 : YON.test(k) || DEVLER.test(k) ? 3 : KUCUK.test(k) ? 1 : 2; }
  var ESAD = { gelgit_ders: 'dalga_ders', buzsutun_ders: 'sutun_ders', top_ders: 'yavruejder_ders', vuu_takla: 'vuu_3' }; // başka adla istenen sözler
  function sec(k) {
    k = ESAD[k] || k; if (S[k]) return k; var L = AILE[k]; if (!L) return S[k + '_ders'] ? k + '_ders' : null;
    var t = TORBA[k]; if (!t || !t.length) { t = TORBA[k] = L.slice().sort(function () { return Math.random() - .5; }); if (t.length > 1 && t[t.length - 1] === SON[k]) t.unshift(t.pop()); } return t[t.length - 1];
  }

  /* ---------- istek, sıra ---------- */
  function soyle(k, o) {
    o = o || {}; if (typeof o === 'number') o = { oncelik: o };
    if (Array.isArray(k)) { if (!k.length) return false; var r = soyle(k[0], Object.assign({ _ad: 1 }, o)); if (r) dizi = k.length > 1 ? { L: k.slice(1), o: o } : null; return r; }
    k = sec(String(k)); if (!k || !acik || !sureOf(k) && (window.SES_SURE || oncelik(k) < 3 || !S[k])) return false; // liste daha inmediyse sahne ve koruyucu sözü sırada bekler
    if (calan && calan.k === k || bek && bek.k === k) return true;
    if (YOL.test(k) && savasta && !o._yarim) { yolBek = k; return true; } // savaş bitince söylenir
    if (/_zayif$/.test(k) && (zayifN[k] || 0) >= 3) return false;
    var g = aile(k), ders = o._ders || dersMi(k), on = ders ? 2.5 : KUCUK.test(k) ? Math.min(1, o.oncelik === undefined ? 1 : +o.oncelik) : Math.max(oncelik(k), Math.min(3, +o.oncelik || 0)), kisa = KISA.test(k), gec = o.gecik || 0;
    if (!o._yarim) {
      if (T - (sonT[k] === undefined ? -99 : sonT[k]) < (kisa ? 14 : ders ? 6 : on >= 4 ? 1 : on >= 3 ? 8 : 12)) return false;
      if (/\d$/.test(k) && on < 3 && T - (aileT[g] === undefined ? -99 : aileT[g]) < (o.ara || AILE_ARA[g] || 0)) return false;
      if (on <= 1 && (savasta || devde || T < kilit || T + gec - sonBit < ARA || calan)) return false;
      if (on < 1 && bek) return false;
    }
    if (bek && (bek.ders ? on < 3 : bek.on > on)) return false; // sırada bir söz bekler; dersin yerini yalnız hikâye alır
    if (calan && (ders ? calan.on < 2.5 && calan.son - T > .8 : on >= 4 ? calan.on < 4 || o.hemen : o.hemen && calan.on <= on && !calan.ders)) { if (on >= 4) { yarim = null; kes(); } else yaridaKes(); } // çalan dersi yalnız hikâye keser
    if (!o._zincir) dizi = null;
    bek = { k: k, on: on, ders: ders, yine: !!o._yine, bas: T + gec, omur: o.omur || (kisa ? 1.6 : on >= 3 ? 7 : ders ? 5 : 4) }; bek.bit = bek.bas + bek.omur;
    if (on >= 4) kilit = 0; if (ders) kilit = Math.max(kilit, T + gec + Math.max(o.ders || 0, sureOf(k) + 1)); coz(k); return true;
  }
  function dersSay(k) { try { return KAYIT.oku().ders['soz_' + k] || 0; } catch (e) { return dersN[k] || 0; } }
  function dikkat(k, o) {
    o = o || {}; k = S[k + '_ders'] ? k + '_ders' : ESAD[k] || k; if (!dersMi(k)) return soyle(k, o); if (!sureOf(k)) return false; if (calan && calan.k === k || bek && bek.k === k) return true; if (atla) return false;
    var g = T - (dersSon[k] === undefined ? -999 : dersSon[k]), yeni = dersSay(k) < 3 && (dersN[k] || 0) < 2 && g >= 40;
    if (!yeni && !(o.yine && g >= 6 && (yineN[k] || 0) < 2)) return false;
    return soyle(k, { _ders: true, _yine: !yeni, ders: o.ders, gecik: o.gecik, omur: o.omur });
  }
  function dersBitti() { kilit = 0; }
  function yuru() {
    if (calan) { if (T > calan.bit) bitti(calan); return; }
    if (yarim && !bek && !dizi && T > kilit && T > sonBit + .6) { var h = yarim; yarim = null; if (T < h.son && (h.on > 1 || !savasta)) soyle(h.k, { oncelik: h.on, omur: 5, _yarim: true }); }
    if (yolBek && !savasta && !devde && !bek && !dizi && T > kilit && T > sonBit + 1) { var yk = yolBek; yolBek = null; soyle(yk, { omur: 6 }); }
    if (!bek) { if (dizi && T > sonBit + .3) { var d = dizi, k = d.L.shift(); if (!d.L.length) dizi = null; soyle(k, Object.assign({}, d.o, { gecik: 0, _zincir: true, _yarim: true })); } return; }
    if (!window.SES_SURE) { if (T > bek.bas + 12) bek = null; else bek.bit = Math.max(bek.bit, T + 3); return; }
    if (T < kilit && !bek.ders) { bek.bit = Math.max(bek.bit, kilit + bek.omur); if (KISA.test(bek.k)) { if (T > bek.bas + 4) bek = null; } return; } // ders sürüyor: söz sırada bekler
    if (!sessiz() && !paket(bek.k) && !bek.uzadi) { bek.uzadi = 1; if (!KISA.test(bek.k)) bek.bit += 5; } // paket iniyor: biraz daha bekle
    if (T > bek.bit) { bek = null; return; } if (T < bek.bas || T < sonBit + .25) return;
    if (!sessiz()) { if (!SES.baglam()) return; if (!tampon[bek.k]) return coz(bek.k); }
    var b = bek; bek = null; cal(b);
  }
  function cal(b) {
    var k = b.k, sure = sureOf(k), g = aile(k), t = TORBA[g], z = calan = { k: k, on: b.on, ders: b.ders, bit: T + sure + .05, son: T + sure }, i = t ? t.indexOf(k) : -1; if (i >= 0) t.splice(i, 1);
    if (b.ders) { kilit = Math.max(kilit, T + sure + .6); dersSon[k] = T; if (b.yine) yineN[k] = (yineN[k] || 0) + 1; else { dersN[k] = (dersN[k] || 0) + 1; try { KAYIT.ders('soz_' + k); } catch (e) { } } }
    if (/_zayif$/.test(k)) zayifN[k] = (zayifN[k] || 0) + 1;
    sonT[k] = aileT[g] = T; SON[g] = k;
    if (!sessiz()) { z.ses = true; z.bit += 1.5; SES.sozCal(tampon[k]).then(function (v) { if (!v && calan === z && sessiz()) { z.ses = false; z.bit = z.son + .05; return; } bitti(z); }); /* söz ortasında ses kapatılırsa sahne yine aynı sürede akar */ }
    not(k, 'basla'); OLAY.emit('soz', { anahtar: k, evre: 'basla', sure: sure });
  }
  function not(k, e) { A.gunluk.push([+T.toFixed(1), k, e]); if (A.gunluk.length > 300) A.gunluk.shift(); }
  function bitti(z) { if (calan !== z) return; calan = null; sonBit = T; OLAY.emit('soz', { anahtar: z.k, evre: 'bitti' }); }
  function yaridaKes() { // yarım kalan söz, araya giren bitince baştan söylenir (o ana bağlı kısa dev sözleri hariç)
    var z = calan; if (z && z.son - T > .4 && !KISA.test(z.k) && z.on >= 1) yarim = { k: z.k, on: z.on, son: T + 15 }; kes();
  }
  function kes() { var z = calan; if (!z) return; not(z.k, 'kesildi'); bitti(z); if (z.ses) SES.sozSus(); }
  function sus() { kilit = 0; yolBek = yarim = bek = dizi = null; kes(); }
  function beklet() { if (calan) { yaridaKes(); kilit = 0; } } // mola, uygulamadan çıkış
  function coz(k) { // kayıt çalınmadan hemen önce çözülür; en çok BELLEK kadarı bellekte durur
    if (sessiz() || tampon[k] || inen[k]) return; if (!paket(k)) { var y = yeri(k); if (y && !inenP[y]) paketGetir(y).then(function (v) { if (v) coz(k); }); return; } inen[k] = 1;
    SES.coz(paket(k).b, 24000).then(function (x) { inen[k] = 0; if (!x) { MV.hata('çözülemedi', 'anlatici ' + k); if (bek && bek.k === k) bek = null; return; } tampon[k] = x; tamponSira.push(k); while (tamponSira.length > BELLEK) delete tampon[tamponSira.shift()]; });
  }

  /* ---------- kendiliğinden söylenenler ---------- */
  function on(ad, f) { OLAY.on(ad, function (v) { f(v || {}); }); }
  var eskiDurum = '';
  on('durum', function (d) {
    if (typeof d === 'object') d = d.durum || d.d; if (d === eskiDurum) return; var e = eskiDurum; eskiDurum = d;
    if (d === 'mola') return beklet(); if (e === 'mola') return;
    if (d === 'canta' || e === 'canta') return;
    if (/^(giris|harita|toren)$/.test(d) || d === 'sahne' && e !== 'oyun' && e !== 'dev') { if (d !== 'sahne') sus(); savasta = devde = false; dersN = {}; yineN = {}; zayifN = {}; } sonGirdi = T; bekN = 0; });
  on('alan', function (v) { if (v.evre === 'gir') { savasta = true; bekN = 0; } else if (v.evre === 'bitti') { savasta = false; if (!yolBek && Math.random() < .5) soyle(Math.random() < .5 ? 'sis' : 'ov', { gecik: 1.2, oncelik: 1 }) || soyle('sis', { gecik: 1.2 }); } });
  on('dev', function (v) { if (v.evre === 'gelis') { devde = true; savasta = false; yolBek = null; } else if (v.evre === 'son' || v.evre === 'bitiris') { devde = false; kilit = 0; if (bek && bek.ders) bek = null; } });
  on('oyuncuDustu', function () { if (bek && bek.ders) bek = null; if (!calan) kilit = 0; });
  on('oyuncuKalkti', function () { soyle('kalk', { oncelik: 2, gecik: .3 }); });
  on('seviye', function () { soyle('seviye1', { gecik: 1 }); });
  on('yetenekAcildi', function (v) { var k = S['yet_' + v.kod] ? v.kod : null, L = !k && window.SINIF && SINIF.liste && (SINIF.liste[v.kod] || SINIF.liste[SINIF.simdi()]); k = k || L && L.yetenek && L.yetenek[v.i]; if (k) dikkat('yet_' + k, { gecik: .3 }); });
  on('takildi', function () { if (/^(oyun|canta|dev)$/.test(durum())) soyle('yeniesya', { gecik: .4 }); });
  on('uyanis', function (v) { if (v.evre === 'basla') { devde = savasta = false; kilit = 0; yolBek = null; } });
  on('sahne', function (v) { if (v.evre !== 'basla') return; yolBek = null; if (calan && calan.on < 4) { yarim = null; kes(); } if (bek && bek.on < 4) bek = null; var y = yeri(String(v.ad || '') + '1'); if (!sessiz()) paketGetir(y || YER[String(v.ad || '').split('_')[0]]); });
  addEventListener('pointerdown', function () { sonGirdi = T; }, { capture: true, passive: true });
  document.addEventListener('visibilitychange', function () { if (document.hidden) beklet(); });
  var sonPaket = 0, sonAd = '';
  function kendi() {
    var p = window.GIRDI && GIRDI.p; if (p && p.basili) sonGirdi = T;
    if (T > sonPaket) { sonPaket = T + 1; var b = window.BOLUM, ad = b && (b.ad || b.simdi && (b.simdi.ad || b.simdi)); if (typeof ad === 'string' && DEVI[ad] && ad !== sonAd && !sessiz()) { sonAd = ad; paketGetir(ad); if (ad === 'vadi' || ad === 'kaf' || ad === 'tepe') paketGetir('masal'); } }
    if (durum() === 'oyun' && !savasta && !devde && !atla && T - sonGirdi > 12 && bekN < 2 && !yolBek) { bekN++; sonGirdi = T; soyle('bekle', { oncelik: 1 }); }
  }

  /* ---------- açılış ---------- */
  var istendi = false; // gelmeyen dosya gelene dek yeniden istenir
  async function yukle() { if (istendi) return; istendi = true; for (var d = 1; !window.SES_SURE; d++) { if (!await (window.SES && SES.betik || MV.betik)('sesler/anlatici.js')) await new Promise(function (t) { setTimeout(t, Math.min(8000, 700 * d)); }); } }
  OLAY.on('acildi', function () { setTimeout(yukle, 300); }); OLAY.on('hazir', function () { setTimeout(yukle, 1500); }); setTimeout(yukle, 9000);
  var A = window.ANLATICI = {
    soyle: soyle, dikkat: dikkat, dersBitti: dersBitti, sus: sus, yukle: yukle, paket: paketGetir, gunluk: [], var: function (k) { return !!sureOf(k); }, sure: sureOf,
    acik: function (b) { if (b !== undefined) { acik = !!b; if (!acik) sus(); } return acik; }, get calan() { return calan && calan.k; }, get sirada() { return bek && bek.k; }
  };
  atla = !!(KAYIP.bayrak && KAYIP.bayrak.atla && !KAYIP.bayrak.ders);
  KAYIP.sistem('anlatici', { sira: 69, herKare: function (dt) { T += dt; if (durum() === 'mola') return; kendi(); yuru(); } });
})();
