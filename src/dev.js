/* Koruyucu karşılaşması iskeleti: geliş, üç evre (üç lokma sis), saldırılar, zayıf an, ders, gizli yardım, bitiriş → uyanış. Sahibi: savas.
   DEV.tanim(dev,{ad,can,r,boy,muzik,sozler:{gelis,ders,zayif,evre2,evre3},kur,sahne,gelis:{sure,f},evreler:[{bit:.66,saldirilar,basla,guncelle,gez,gecis,sayili}×3],canlan,vuruldu(d,o),yardim(d,1..3),bitiris:{sure≤2,f(d,p,dt)},bosalt,bilgi,oto(d)}) · örnek yedek/ilk/src/dev_harli_2.js
   can: PLAN §7 satırındaki sayı (mese 420 … ulu 3400). Zayıf an ×2 (zayif(sn,{kat})), dışında ×.3 (tanımda disKat ile değişir).
   Sis: d.h.sis(k) evreye göre 1 → .66 → .33 → 0 kendiliğinden, yumuşak (kendin yürüteceksen d.sisOto=false). d.h beden arayüzüdür (KORUYUCU_BEDEN.md); d.h.grup'u kur içinde d.grup'a sen eklersin (eklemezsen ben eklerim).
   DOSTLUK EVRESİ YOK. bitiris bitince OLAY 'dev'{ad,evre:'son',d}: d.durum='bitti' olur, d.grup sahnede kalır ve ARTIK DOKUNULMAZ (yer, yön, canlandırma uyanis.js'indir); DEV.kapat bölüm kapanınca çağrılır.
   Olay evreleri: gelis · 1 · 2 · 3 · zayif · bitiris · son */
(function () {
  'use strict';
  var PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, kis = MV.kis, sar = SAVAS.sar, MO = DUSMAN.MOTOR, T = {}, HZ = {}, d = null, P = { x: 0, y: 0, z: 0 }, EN_AZ = 15;
  function dene(o, ad, a, b, c) { var f = o && o[ad]; if (f) try { return f.call(o, a, b, c); } catch (e) { KAYIP.hata('dev ' + (d && d.ad) + '.' + ad, e); } }
  function olay(evre) { OLAY.emit('dev', { ad: d.ad, evre: evre, d: d }); }
  function soyle(a, o) { if (a && window.ANLATICI && ANLATICI.soyle) ANLATICI.soyle(a, o); }
  function E(ad, o) { if (window.EFEKT && EFEKT[ad]) EFEKT[ad](P, o); }
  function cubuk(v) { if (window.ARAYUZ && ARAYUZ.devCubugu) ARAYUZ.devCubugu(v, { ikon: d && d.ad, evre: d && d.evre }); }

  async function kur(ad) {
    var t = T[ad]; if (!t) { MV.eksik.push('dev:' + ad); t = T[ad] = Object.assign({ yedek: true }, YEDEK, { tur: ad }); }
    var g = new THREE.Group(), y = { ad: ad, tur: ad, tanim: t, devMi: true, takim: 'dusman', grup: g, sahneGrup: new THREE.Group(), kk: null, x: 0, y: 0, z: 0, yon: 0, r: t.r || 1.6, boy: t.boy || 4, agir: 1, sabit: true, olcek: 1, can: t.can || 450, canMax: t.can || 450, evre: 1, sira: 0, t: 0, p: 0, durum: 'bekle', dokunulmaz: true, kapali: false, hedef: { x: 0, z: 0, uzaklik: 9, yon: 0, v: null }, nisan: { x: 0, z: 0 }, evi: { x: 0, z: 0 }, alan: { x: 0, z: 0, r: 7 }, _bek: {}, ezik: 0, ezikV: 0, ucusY: 0, hizO: 0, vx: 0, vz: 0, zayifSay: 0, sisK: 1, sisOto: true, toplamSure: 0, basarisiz: 0, yardimDuzey: 0, evreHasar: 0, veri: {} };
    var kapaliDeger = false; y.kapaliFn = null; Object.defineProperty(y, 'kapaliMi', { get: function () { return !!kapaliDeger; } }); Object.defineProperty(y, 'kapali', { get: function () { return y._kapFn; }, set: function (v) { if (typeof v === 'function') { y.kapaliFn = v; kapaliDeger = true; } else { kapaliDeger = !!v; y.kapaliFn = null; } } });
    y._kapFn = function (o) { if (y.durum === 'zayif') return false; if (y.kapaliFn) return !!y.kapaliFn(o); return kapaliDeger; };
    y.rnd = MV.rasgele(+(KAYIP.bayrak.tohum || 5) * 31 + ad.length); y.don = function (yon, h) { return MO.don(y, yon, h); }; y.vurKutu = function (o) { return SAVAS.vur(Object.assign({ kaynak: y, takim: 'dusman', guc: 1, itme: 1.6, agir: true }, o)); }; y.ileri = function (h, dt) { y.x += sin(y.yon) * h * dt; y.z += cos(y.yon) * h * dt; };
    y.git = function (x, z, h) { var dx = x - y.x, dz = z - y.z, u = Math.hypot(dx, dz); if (u < .15) return true; h = h === undefined ? t.hiz || 2 : h; var k = min(1, u / .8); y.hvx = dx / u * h * k; y.hvz = dz / u * h * k; return false; };
    y.vurul = function (o) { return vuruldu(o); }; y.zayif = zayif; y.pay = function () { return max(0, y.can / y.canMax); }; y.basardi = function () { y.basarisiz = max(0, y.basarisiz - 1); }; y.tokezledi = function () { y.basarisiz++; yardimBak(); };
    y.evreBitir = function () { if (y.durum !== 'gecis' && y.durum !== 'bitiris') evreBit(); }; y.saldir = function (a, zorla) { var s = saldirilar().find(function (q) { return q.ad === a; }); if (s && (zorla || y.durum === 'gez')) { if (y.s) MO.bitir(y); MO.basla(y, s); y.sira++; } }; y.siradaki = function (a) { y._sonra = a; }; y.acil = function (sn) { if (y.s) MO.acik(y, sn); }; y.bekle = function (sn) { y.araT = sn; }; y.ders = ders; y.sarsinti = function (px) { KAMERA.it && KAMERA.it(px || 5, .18); };
    y.soyle = soyle; y.icerde = function (o, pay) { var a = y.alan, dx = o.x - a.x, dz = o.z - a.z, u = Math.hypot(dx, dz), m = a.r - (pay || y.r); if (u > m) { o.x = a.x + dx / u * m; o.z = a.z + dz / u * m; return true; } return false; };
    if (t.kur) try { await t.kur(y); } catch (e) { KAYIP.hata('dev ' + ad + '.kur', e); } if (y.kk && y.kk.grup && !y.kk.grup.parent) g.add(y.kk.grup); if (y.h && y.h.grup && !y.h.grup.parent) g.add(y.h.grup); if (!g.children.length) DUSMAN.kutu(y, y.boy, t.renk || '#ff8a4a', y.r); return y;
  }
  function saldirilar() { return (d.tanim.evreler[d.evre - 1] || {}).saldirilar || []; }
  function gec(durum) { d.durum = durum; d.t = 0; d.p = 0; }

  function vuruldu(o) {
    if (!d || /^(gecis|gelis|bitiris|bitti|bekle)$/.test(d.durum)) return false; o.zayif = d.durum === 'zayif' || d.durum === 'acik'; var r = dene(d.tanim, 'vuruldu', d, o); if (r === false) return false;
    var g = o.guc * (d.durum === 'zayif' ? d.zayifKat : d.tanim.disKat || .3), t = d.tanim, ev = t.evreler[d.evre - 1] || {}, taban = (ev.bit || 0) * d.canMax, tavan = d.evre > 1 ? (t.evreler[d.evre - 2].bit || 0) * d.canMax : d.canMax;
    /* evre çok hızlı bitmesin: 15 sn'lik çizginin altına inen vuruş hafifler (his aynı kalır) */
    var cizgi = tavan - (tavan - taban) * min(1, (d.evreT + 1.5) / EN_AZ); if (!KAYIP.bayrak.bitir && d.can - g < cizgi) g = min(g * .3, max(0, d.can - cizgi + .06 * (tavan - taban))); d.evreHasar += g; d.can = max(o.yoldas ? min(d.can, taban + .15 * (tavan - taban)) : taban, d.can - g); d.sonVurT = ZAMAN.t; if (d.durum === 'zayif') SAVAS.cosku(.7);
    if (d.can <= taban + .01 && !ev.sayili) { if (d.evre >= t.evreler.length) { d.can = 0; bitiris(); } else evreBit(); } cubuk(d.pay()); return true;
  }
  /* sis her lokmada üçte bir azalır; çocuk ilerlemeyi koruyucunun yüzünden okur */
  function sisYaz(dt) { if (!d.sisOto || !d.h || !d.h.sis) return; var n = d.tanim.evreler.length, h = d.durum === 'bitiris' ? 1 - d.p : 1 - (d.evre - 1) / n; if (d.durum === 'bitiris') h *= 1 / n; var y = d.sisK + (h - d.sisK) * min(1, dt * 2.2); if (d.durum === 'bitiris' && d.p >= 1) y = 0; if (abs(y - d.sisY) < .002) return; d.sisK = d.sisY = y; dene(d.h, 'sis', y); }
  function kesisler() { MO.isaretBitir(d); if (d.s) MO.bitir(d); if (d._halka) { d._halka.bitir(); d._halka = null; } SAVAS.mermiler.forEach(function (m) { if (m.takim === 'dusman') m.bitir(); }); d.ucusY = 0; }
  function evreBit() { kesisler(); var n = d.evre + 1; if (n > d.tanim.evreler.length) { d.can = 0; return bitiris(); } gec('gecis'); d.dokunulmaz = true; KAMERA.it && KAMERA.it(6, .18); P.x = d.x; P.y = d.y + d.boy * .5; P.z = d.z; E('patla', { boy: 1.7, renk: '#c79bff', n: 14 }); E('halka', { boy: 3.4, renk: '#ffe9a8' }); SAVAS.ses('dev_evre', { guc: 1 }); soyle((d.tanim.sozler || {})['evre' + n]); var b = (d.tanim.evreler[d.evre - 1] || {}).bit; if (b !== undefined) d.can = min(d.can, b * d.canMax); }
  function evreBasla(n) { d.evre = n; d.evreT = 0; d.sira = 0; d.basarisiz = 0; d.yardimDuzey = 0; d.dokunulmaz = false; d.araT = .7; d._bek = {}; gec('gez'); var e = d.tanim.evreler[n - 1]; dene(e, 'basla', d); if (window.MUZIK && MUZIK.yogun) MUZIK.yogun(min(1, .7 + .15 * n)); cubuk(d.pay()); olay(n); }
  function zayif(sn, o) {
    if (!d || /^(gecis|bitiris|bitti)$/.test(d.durum) || d.durum === 'zayif' && d.t < .5) return; kesisler(); gec('zayif'); d.zayifSn = sn || 3; d.zayifKat = o && o.kat || 2; d.zayifSay++; SAVAS.cosku(d.zayifSn); SAVAS.ses('dev_zayif', { guc: 1 }); P.x = d.x; P.z = d.z; P.y = d.y + d.boy + .2; E('kivilcim', { boy: 1, n: 12, renk: '#ffd23a' });
    if (window.ISARET) d._halka = ISARET.goster({ tur: 'halka', x: d.x, z: d.z, r: d.r + .7, anlam: 'deger', sure: d.zayifSn }); if (window.ARAYUZ && ARAYUZ.parlat) ARAYUZ.parlat('kilic'); d.basardi(); olay('zayif');
  }
  function yardimBak() { if (!ZORLUK.yardim()) { d.yardimDuzey = 0; return; } var n = d.basarisiz >= 6 ? 3 : d.basarisiz >= 4 ? 2 : d.basarisiz >= 2 ? 1 : 0; n = max(n, d.evreT > 80 ? 3 : d.evreT > 58 ? 2 : d.evreT > 40 ? 1 : 0); if (n > d.yardimDuzey) { d.yardimDuzey = n; dene(d.tanim, 'yardim', d, n); } }
  /* ders: dünya ağırlaşır, söz + gösteren el, başarınca sevinç. Aynı ders en çok 2 kez */
  var DR = null, DT = null;   // DT: yapılamayan ders, birazdan daha iri elle yinelenir
  function ders(ad, o) { o = o || {}; if (KAYIP.bayrak.atla && !KAYIP.bayrak.ders || DR) return false; if (DT && DT.ad === ad && !o._kez) o._kez = DT.o._kez; if (window.KAYIT && KAYIT.oku) { var kd = KAYIT.oku().ders, ka = d.ad + '_' + ad; if ((kd['dg_' + ka] || 0) >= 2 || (kd['gs_' + ka] || 0) >= 3) { DT = null; return false; } kd['gs_' + ka] = (kd['gs_' + ka] || 0) + 1; KAYIT.yaz(); } DR = { ad: ad, o: o, t: 0, sn: (o.sn || 6) + (o._kez ? 1 : 0), el: null, evre: d.evre }; DT = null; soyle(o.soz || (d.tanim.sozler || {})[ad] || ad, { oncelik: 2 }); if (o.el && window.ISARET && ISARET.el) DR.el = ISARET.el(o.el.x, o.el.z, { tur: o.tur || 'yuru', hedef: o.el, boy: .62 + .18 * (o._kez || 0) }); return true; }
  function dersAdim(dt) {
    if (!DR) { if (DT && DT.evre !== d.evre) DT = null; if (DT && (DT.t -= dt) <= 0) { var y0 = DT, tamam = false; try { tamam = !y0.o.ok || y0.o.ok(); } catch (e) { tamam = true; } if (tamam || !/^(gez|uyari|zayif)$/.test(d.durum)) { if (tamam) DT = null; else DT.t = .3; return; } ders(y0.ad, y0.o); } return; }
    if (DR.el && DR.o.el) { DR.el.x = DR.o.el.x; DR.el.z = DR.o.el.z; } DR.t += ZAMAN.gercekDt; var ok = false; try { ok = DR.o.ok && DR.o.ok(); } catch (e) { KAYIP.hata('ders', e); DR.t = 99; } if (ok || DR.t > DR.sn) { if (DR.el && DR.el.bitir) DR.el.bitir(); if (ok) { if (window.KAYIT && KAYIT.oku) { var kd = KAYIT.oku().ders, ka = 'dg_' + d.ad + '_' + DR.ad; kd[ka] = (kd[ka] || 0) + 1; KAYIT.yaz(); } d.basardi(); SAVAS.ses('seviye', { guc: .5 }); P.x = OYUNCU.x; P.y = OYUNCU.y + 1.6; P.z = OYUNCU.z; E('kivilcim', { boy: .8, n: 10, renk: '#ffd23a' }); if (window.ANLATICI && ANLATICI.dersBitti) ANLATICI.dersBitti(); } else if (DR.o.ok && DR.t < 90 && (DR.o._kez || 0) < 2) { DR.o._kez = (DR.o._kez || 0) + 1; DT = { ad: DR.ad, o: DR.o, t: DR.o.anlik ? 1e9 : 3, evre: DR.evre }; } DR = null; return; } }

  function bitiris() { kesisler(); gec('bitiris'); d.dokunulmaz = true; OYUNCU.dokunulmaz = true; KAMERA.it && KAMERA.it(6, .18); SAVAS.ses('dev_bitis', { guc: 1 }); P.x = d.x; P.y = d.y + d.boy * .5; P.z = d.z; if (window.EFEKT && EFEKT.buyuk) EFEKT.buyuk('uyanis', P, { boy: max(2.4, d.boy * .5) }); if (window.DUSMAN) DUSMAN.canli.slice().forEach(function (e) { e.vurul({ guc: 999, yon: e.yon + PI, itme: 1, zincir: 1 }); }); if (window.MUZIK && MUZIK.yogun) MUZIK.yogun(.2); cubuk(0); olay('bitiris'); }

  function yaz(dt) {
    var g = d.grup, e; d.ezikV += (-d.ezik * 340 - d.ezikV * 15) * dt; d.ezik += d.ezikV * dt; var yv = 1 - Math.exp(-80 * dt); d._ez1 = (d._ez1 || 0) + (kis(d.ezik, -.6, 1) * .125 - (d._ez1 || 0)) * yv; e = d._ezg = (d._ezg || 0) + (d._ez1 - (d._ezg || 0)) * yv; /* dev beden: basılma eskisinden GÜÇLÜ ama iki kademede yayılır, taç ve fenerler bir karede zıplamaz */ g.position.set(d.x, d.y + (d.ucusY || 0), d.z); g.rotation.y = d.yon; g.scale.set(d.olcek * (1 + e), d.olcek * (1 - e), d.olcek * (1 + e));
    if (d.kutu) { d.nefes = (d.nefes || 0) + dt * 3; d.kutu.scale.y = 1 + .03 * sin(d.nefes); d.kutu.rotation.x = d.durum === 'uyari' ? -.22 * d.p : d.durum === 'saldiri' ? .2 : d.durum === 'zayif' ? .25 : 0; } dene(d.tanim, 'canlan', d, dt); if (window.EFEKT && EFEKT.golge) EFEKT.golge('dev', d.x, d.z, d.r * 1.1 * max(.4, 1 - (d.ucusY || 0) * .08));
  }
  /* yedek dev: iskeletin bütün parçalarını gösterir */
  var YEDEK = { ad: 'Kutu Dev', can: 420, r: 1.4, boy: 3.4, hiz: 2, renk: '#ff8a4a', gelis: { sure: 1.6, f: function (d, p) { d.ucusY = (1 - p) * (1 - p) * 9; if (p >= 1) d.sarsinti(6); } },
    evreler: [.66, .33, 0].map(function (b, i) { return { bit: b, saldirilar: [
      { ad: 'ezme', menzil: [0, 12], uyari: 1.05, sure: .55, acik: 1.5, bekle: 1, isaret: { tur: 'daire', r: 2.1, hedefte: true }, yap: function (d, p) { if (d.ilk) { d.veri.x = d.x; d.veri.z = d.z; } d.x = MV.kar(d.veri.x, d.nisan.x, p); d.z = MV.kar(d.veri.z, d.nisan.z, p); d.ucusY = sin(PI * p) * 3; if (p >= 1) { d.ucusY = 0; d.sarsinti(5); d.vurKutu({ bicim: { tur: 'daire', x: d.x, z: d.z, r: 2.1 } }); P.x = d.x; P.y = d.y + .2; P.z = d.z; E('toz', { n: 12, boy: .7 }); E('halka', { boy: 2.6, yatik: true, renk: '#ffe0b0' }); } } },
      { ad: 'top', menzil: [2, 12], uyari: .9, sure: .5, acik: .9, bekle: 2, yap: function (d) { if (d.ilk) for (var k = -i; k <= i; k++) SAVAS.mermi({ x: d.x, z: d.z, y: 1.2, yon: d.hedef.yon + k * .4, hiz: 5, kaynak: d, gorunus: 'top', geriVurulur: true, geriVuruldu: null, bitince: function (x, z, v) { if (v === d) d.zayif(3); } }); } } ] }; }),
    bitiris: { sure: 1.6, f: function (d, p) { d.ucusY = abs(sin(p * 6.3)) * .4 * (1 - p); } } };

  var D = window.DEV = {
    simdi: null, liste: T, EN_AZ: EN_AZ, tanim: function (ad, t) { t.tur = ad; T[ad] = t; return t; }, tanimi: function (ad) { return T[ad]; },
    hazirla: function (ad) { if (!HZ[ad]) { var s = HZ[ad] = kur(ad); s.then(function (x) { s.x = x; }, function () { }); } return HZ[ad]; },
    /* bölüm kapandı: hazırlanıp savaşılmamış dev de bellekten çıkar */
    bosalt: function () { Object.keys(HZ).forEach(function (ad) { var x = HZ[ad].x; if (!x || x === d) return; delete HZ[ad]; var PR = MV.hiz && MV.hiz.parcalar ? MV.hiz.parcalar(x) : null; dene(x.tanim, 'bosalt', x); if (x.grup) SAHNE.sahne.remove(x.grup); if (x.sahneGrup) SAHNE.sahne.remove(x.sahneGrup); if (x.kk && x.kk.bosalt) x.kk.bosalt(); if (PR) MV.hiz.birakHep(PR); }); },   // eşzamanlı: yeni bölüm aynı devi kurmadan önce biter
    baslat: async function (ad, o) {
      o = o || {}; if (d) D.kapat(); d = await D.hazirla(ad); var t = d.tanim; D.simdi = d; d.b = o.b || null; d.alan.x = o.x || 0; d.alan.z = o.z || 0; d.alan.r = o.r || 7; d.x = d.evi.x = d.alan.x; d.z = d.evi.z = d.alan.z - 2; d.y = SAVAS.yerY(d.x, d.z); d.yon = 0; d.canMax = d.can = Math.round((t.can || 450) * (ZORLUK.devCan || ZORLUK.can)()); d.olcek = 1; d.toplamSure = d.zayifSay = 0; d.sisK = 1 - (kis(+o.evre || 1, 1, t.evreler.length) - 1) / t.evreler.length; d.sisY = -1; d.evreT = 0; d.dokunulmaz = true; d.kapali = false; d.ix = d.iz = 0; var ev = kis(+o.evre || 1, 1, t.evreler.length); d.evre = ev; if (ev > 1) d.can = t.evreler[ev - 2].bit * d.canMax; if (o.bitir === true || KAYIP.bayrak.bitir) d.can = min(d.can, d.canMax * (.05 + (t.evreler[ev - 1].bit || 0)));
      SAHNE.sahne.add(d.grup, d.sahneGrup); d.grup.visible = true; dene(t, 'sahne', d); SAVAS.ekle(d); if (KAMERA.dev) KAMERA.dev(d); if (window.MUZIK && MUZIK.calis) MUZIK.calis(t.muzik || 'dev'); gec('gelis'); d.gelisBas = 0; d.gelisSn = (t.gelis && t.gelis.sure) || 1; if (KAYIP.bayrak.atla || ev > 1) d.gelisSn = min(d.gelisSn, 1); d.gelisP = 0; OYUNCU.kilitle(true); SAVAS.ses('dev_gelis', { guc: 1 }); soyle((t.sozler || {}).gelis); cubuk(d.pay()); olay('gelis'); return d;
    },
    /* savaşmadan son hâline getir (uyanışı yeniden izletme): bitiriş perde altında bir çırpıda oynar, 'son' olayı gitmez */
    sakin: function () {
      if (!d || d.durum === 'bitti') return d; var t = d.tanim, n = t.evreler.length, sn = t.bitiris && t.bitiris.sure || 2, dt = 1 / 30, k, p; if (d.durum === 'gelis') { dene(t.gelis, 'f', d, 1, dt); d.ucusY = 0; d.evre = n; dene(t.evreler[n - 1], 'basla', d); }
      if (DR && DR.el && DR.el.bitir) DR.el.bitir(); DR = DT = null; kesisler(); d.dokunulmaz = true; d.can = 0; d.hvx = d.hvz = d.vx = d.vz = 0; gec('bitiris'); for (k = 1; k <= Math.ceil(sn / dt); k++) { d.t = k * dt; d.p = p = min(1, d.t / sn); dene(t.bitiris, 'f', d, p, dt); if (!d) return null; d.y = SAVAS.yerY(d.x, d.z); yaz(dt); }
      sisYaz(1e9); kesisler(); gec('bitti'); OYUNCU.kilitle(false); OYUNCU.dokunulmaz = false; if (window.DUSMAN) DUSMAN.temizle(); if (window.ISARET && ISARET.temizle) ISARET.temizle(); cubuk(null); SAVAS.cikar(d); if (window.MUZIK && MUZIK.yogun) MUZIK.yogun(0); return d;
    },
    kapat: function () { if (!d) return; kesisler(); if (KAMERA.dev) KAMERA.dev(null); cubuk(null); var PR = MV.hiz && MV.hiz.parcalar ? MV.hiz.parcalar(d) : null; dene(d.tanim, 'bosalt', d); SAVAS.cikar(d); SAHNE.sahne.remove(d.grup, d.sahneGrup); if (window.EFEKT && EFEKT.golge) EFEKT.golge('dev', d.x, d.z, 0); delete HZ[d.ad]; if (d.kk && d.kk.bosalt) d.kk.bosalt(); if (PR) MV.hiz.birakHep(PR); OYUNCU.dokunulmaz = false; d = D.simdi = null; DR = DT = null; },
    bilgi: function () { if (!d) return null; return Object.assign({ ad: d.ad, evre: d.evre, durum: d.durum, pay: +d.pay().toFixed(3), sure: +d.toplamSure.toFixed(1), zayifSayisi: d.zayifSay, yardim: d.yardimDuzey, saldiri: d.s && d.s.ad }, dene(d.tanim, 'bilgi', d)); }
  };
  OLAY.on('oyuncuDustu', function () { if (d) d.tokezledi(); }); OLAY.on('oyuncuVuruldu', function () { if (d && !/zayif/.test(d.durum)) { d.basarisiz += .5; yardimBak(); } });

  KAYIP.sistem('dev', { sira: 26, guncelle: function (dt) {
    if (!d || d.durum === 'bitti') return; var t = d.tanim, ev = t.evreler[d.evre - 1]; MO.olc(d); d.hvx = d.hvz = 0;
    if (d.durum === 'gelis') { // parmak değerse çabuklaşır
      d.gelisBas += dt; var hz = 1; if (d.gelisBas > .5 && window.GIRDI && GIRDI.tus && GIRDI.tus.kilic && GIRDI.tus.kilic.basili) hz = 3; d.t += dt * hz; d.p = min(1, d.t / d.gelisSn); dene(t.gelis, 'f', d, d.p, dt); if (d.p >= 1 && d.gelisBas >= .9) { OYUNCU.kilitle(false); d.ucusY = 0; evreBasla(d.evre); }
    } else if (d.durum === 'gecis') { var gc = ev.gecis, sn = gc && gc.sure || 1.2; d.t += dt; d.p = min(1, d.t / sn); if (gc) dene(gc, 'f', d, d.p, dt); else { d.ezik = max(d.ezik, .3); d.yon += dt * 7 * (1 - d.p); } if (d.p >= 1) evreBasla(d.evre + 1); }
    else if (d.durum === 'bitiris') { d.t += dt; d.p = min(1, d.t / (t.bitiris && t.bitiris.sure || 2)); dene(t.bitiris, 'f', d, d.p, dt); if (d.p >= 1) { sisYaz(1e9); gec('bitti'); OYUNCU.dokunulmaz = false; cubuk(null); SAVAS.cikar(d); if (window.EFEKT && EFEKT.golge) EFEKT.golge('dev', d.x, d.z, 0); olay('son'); return; } }
    else if (d.durum !== 'bitti' && d.durum !== 'bekle') {
      d.evreT += dt; d.toplamSure += dt; if (Math.floor(d.evreT) !== Math.floor(d.evreT - dt)) yardimBak(); dersAdim(dt); dene(ev, 'guncelle', d, dt);
      if (d.durum === 'zayif') { d.t += dt; d.p = min(1, d.t / d.zayifSn); if (window.EFEKT && EFEKT.sersem) { P.x = d.x; P.z = d.z; P.y = d.y + (d.ucusY || 0) + d.boy * d.olcek + .25; EFEKT.sersem('dev', P, d.r * .7); } else if (Math.floor(d.t * 6) !== Math.floor((d.t - dt) * 6)) { var a = d.t * 5; P.x = d.x + sin(a) * d.r * .7; P.z = d.z + cos(a) * d.r * .7; P.y = d.y + d.boy * d.olcek + .2; E('kivilcim', { n: 2, boy: .4, renk: '#ffd23a' }); } if (d._halka) { d._halka.x = d.x; d._halka.z = d.z; } if (d.p >= 1) { if (d._halka) { d._halka.bitir(); d._halka = null; } gec('gez'); d.araT = .5; } }
      else if (d.durum === 'gez') {
        d.t += dt; d.araT -= dt; if (d.araT <= 0 && OYUNCU.durum !== 'dusuk' && OYUNCU.durum !== 'sahne') { var L = saldirilar(), s = null; if (d._sonra) { for (var i = 0; i < L.length; i++) if (L[i].ad === d._sonra) s = L[i]; d._sonra = null; } if (!s) s = MO.sec(d, L, d.hedef.uzaklik); if (s) { d.sira++; MO.basla(d, s); } else d.araT = .15; }
        if (d.durum === 'gez') { if (ev.gez || t.gez) dene(ev.gez ? ev : t, 'gez', d, dt); else { MO.don(d, d.hedef.yon, 2.6, dt); if (d.hedef.uzaklik > d.r + 2.2) d.git(d.hedef.x, d.hedef.z, t.hiz || 1.6); } }
      } else { var s0 = d.s; if (MO.adim(d, dt)) { if (d.durum === 'acik') { gec('gez'); d.araT = (s0 && s0.ara !== undefined ? s0.ara : .55) * ZORLUK.bekle(); if (s0 && s0.sonra) d._sonra = s0.sonra; } } }
    }
    if (!d) return; var iv = 1 - Math.exp(-7 * dt); d.vx += (d.hvx - d.vx) * iv; d.vz += (d.hvz - d.vz) * iv; d.x += d.vx * dt; d.z += d.vz * dt; d.hizO = min(1, Math.hypot(d.vx, d.vz) / (t.hiz || 2)); if (!t.serbest) d.icerde(d); d.y += (SAVAS.yerY(d.x, d.z) - d.y) * min(1, dt * 12); yaz(dt); if (window.ARAYUZ && d.durum !== 'bitti' && t.pay) cubuk(t.pay(d)); sisYaz(dt);
  }, sifirla: function () { D.kapat(); } });
})();
