/* Çekirdek: MV (ortak araçlar, öteki oyunlarımızla aynı), KAYIP (sistemler, döngü, açılış), OLAY, ZAMAN, SAHNE. Klasik betik; ES module yok. Sahibi: akis. */
(function () {
  'use strict';
  var ADIM = 1 / 60, Q = new URLSearchParams(location.search), dokunmatik = /iPad|iPhone|Android/.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform));
  var MV = window.MV = {
    q: Q, sessiz: Q.has('sessiz'), oto: Q.has('oto'), pc: Q.has('pc') || (!Q.has('ipad') && !dokunmatik), surum: window.MV_SURUM || '',
    hatalar: [], eksik: [], hazir: false, kalite: 1, ctx: null, model: window.MV_MODEL = window.MV_MODEL || {}
  };
  /* ---------- hatalar: oyun durmaz, listeye yazılır ---------- */
  function hata(yer, e) {
    if (e === undefined) { e = yer; yer = ''; }
    var s = ((yer ? yer + ': ' : '') + (e && (e.stack || e.message) || e)).split('\n').slice(0, 4).join(' | ').slice(0, 500);
    if (MV.hatalar.indexOf(s) < 0 && MV.hatalar.length < 40) { MV.hatalar.push(s); console.error('[KAYIP] ' + s); }
  }
  MV.hata = function (e, yer) { hata(yer || '', e); };                 // PU sırası (e, yer); KAYIP.hata(yer, e)
  addEventListener('error', function (e) { if (e.error || e.message) hata('pencere' + (e.filename ? ' ' + e.filename.split('/').pop() + ':' + e.lineno : ''), e.error || e.message); }); addEventListener('unhandledrejection', function (e) { hata('söz', e.reason || 'bilinmiyor'); });
  /* ---------- olay hattı: OLAY.on/emit = MV.on/olay (aynı hat) ---------- */
  var dinle = {};
  var OLAY = window.OLAY = {
    on: function (ad, f) { (dinle[ad] = dinle[ad] || []).push(f); return function () { OLAY.off(ad, f); }; },
    off: function (ad, f) { var a = dinle[ad], i = a ? a.indexOf(f) : -1; if (i >= 0) { a = dinle[ad] = a.slice(); a.splice(i, 1); } },
    once: function (ad, f) { var k = OLAY.on(ad, function (v) { k(); f(v); }); return k; },
    emit: function (ad, v) { var a = dinle[ad]; if (a) for (var i = 0; i < a.length; i++) try { a[i](v); } catch (e) { hata('olay ' + ad, e); } }
  };
  MV.on = OLAY.on; MV.olay = OLAY.emit;
  /* ---------- küçük araçlar ---------- */
  MV.kis = function (x, a, b) { return x < a ? a : x > b ? b : x; }; MV.kar = function (a, b, t) { return a + (b - a) * t; };
  MV.yum = function (a, b, x) { x = MV.kis((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
  MV.yak = function (a, b, hiz, dt) { return a + (b - a) * (1 - Math.exp(-hiz * dt)); };
  MV.rasgele = function (tohum) { var s = (tohum | 0) || 1; return function () { s = (s + 0x6D2B79F5) | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  MV.rnd = MV.rasgele(Q.has('tohum') || MV.sessiz ? +(Q.get('tohum') || 7) : (Date.now() & 0xffffff));
  /* oyun dosyasının adresi; yayında sürüm damgası ekler (eski önbellekten eski dosya gelmesin). Sonradan dosya yükleyen herkes bunu kullanır: s.src = MV.yol('sesler/x.js') */
  MV.yol = function (u) { if (window.KAYIP_KOK && !/^(\.\.\/|\/|[a-z]+:)/.test(u)) u = KAYIP_KOK + u; return MV.surum && /^https?:$/.test(location.protocol) ? u + (u.indexOf('?') < 0 ? '?' : '&') + 's=' + MV.surum : u; };

  /* ---------- URL bayrakları (KAYIP.bayrak) ---------- */
  /* sessiz pc ipad atla bolum=orman alan=a3 dev evre=2 bitir kademe=1..3 zor=-2..3 oto=cocuk|iyi|rastgele|dur hiz=N tohum=N esya=kod,kod seviye=N acikhepsi canta harita hikaye=<sahne adı> uyanis isaret=N kutu serit */
  var B = { sessiz: false, atla: false, oto: false, hiz: 1, bolum: null, alan: null, evre: null, kademe: null, zor: null, seviye: null };
  Q.forEach(function (v, k) { B[k] = v === '' ? true : v; });
  B.hiz = MV.kis(parseFloat(B.hiz) || 1, .25, 16); ['kademe', 'zor', 'evre', 'seviye'].forEach(function (k) { if (B[k] != null) { var n = parseFloat(B[k]); B[k] = isNaN(n) ? null : n; } }); ['bolum', 'alan'].forEach(function (k) { if (typeof B[k] !== 'string') B[k] = null; });

  /* ---------- zaman ---------- */
  var ZAMAN = window.ZAMAN = {
    t: 0, gercekT: 0, dt: ADIM, adim: ADIM, gercekDt: ADIM, olcek: 1, kare: 0,      // t: oyun süresi · dt: bu adımın oyun süresi (ağır çekimde küçülür)
    yavas: function () { }, sonYavas: function () { }, don: function () { },      // ebeveyn kararı: ağır çekim ve donma YOK, bu çağrılar etkisizdir
  };
  MV.zaman = { get t() { return ZAMAN.t; }, get gercek() { return ZAMAN.gercekT; }, get olcek() { return ZAMAN.olcek; } };

  /* ---------- iş bölücü: uzun iş ekranı dondurmasın ----------
     await MV.nefes(ms): bu parçada ms'den çok çalışıldıysa ara verir. Açılışta 9 ms, girişte/molada/haritada 4, oyunda 2,5; bölüm perdesi kapalıyken (MV.kapali) 14; 0 = kesin ara ver. Ekran kartına çizen parça bir nefesin hemen ardından gelsin. */
  var kanal = new MessageChannel(), bek = [], dilim = 0, pompa = false, sonKare = 0, donguT = -1e9;
  function dongude() { return !MV.kapali && !document.hidden && performance.now() - donguT < 250; }
  function uyandir() { var f = bek.shift(); dilim = performance.now(); if (f) f(); }
  function iste() {
    if (pompa) return; pompa = true; var t = performance.now(); if (t - sonKare < 50 || document.hidden) return kanal.port2.postMessage(0);
    var bir = function () { if (!bir) return; bir = null; clearTimeout(z); sonKare = performance.now(); kanal.port2.postMessage(0); }, z = setTimeout(function () { bir && bir(); }, 60); requestAnimationFrame(function () { bir && bir(); });
  }
  kanal.port1.onmessage = function () { pompa = false; if (!bek.length) return; uyandir(); if (bek.length && !dongude()) iste(); };
  setInterval(function () { if (bek.length && !dongude()) iste(); }, 200);          // döngü durursa (arka plan, elle deneme) bekleyen iş kalmasın
  MV.nefes = function (ms) {
    if (ms === undefined) ms = !MV.hazir ? 9 : /^(giris|mola|toren|harita|canta|sahne)$/.test(KAYIP.durumu) ? 4 : 2.5; if (ms > 0 && MV.kapali) ms = Math.max(ms, 14); if (ms > 0 && performance.now() - dilim < ms) return Promise.resolve();
    return new Promise(function (t) { bek.push(t); if (!dongude()) iste(); });
  };
  /* dosya yüklenirken yapılan ağır kurulum: MV.kurBol(function* () { … yield; … }) */
  MV.kurulum = []; MV.kurBol = function (g) { if (MV.parcali) MV.kurulum.push(g); else for (var i = g(); !i.next().done;); };
  MV.kurulumBitir = async function (pay) { var n = MV.kurulum.length, k = 0; while (MV.kurulum.length) { try { for (var i = MV.kurulum.shift()(); !i.next().done;) await MV.nefes(); } catch (e) { hata('kurulum', e); } if (pay) pay(++k / n); await MV.nefes(); } };
  MV.hazirlik = [];                                                  // perde altında sırayla beklenecek ek hazırlıklar: MV.hazirlik.push(async function (ctx) { … })
  MV.b64 = async function (b) { var n = b.length, u = new Uint8Array(n / 4 * 3 - (b.endsWith('==') ? 2 : b.endsWith('=') ? 1 : 0)), P = 65536; for (var i = 0, y = 0; i < n; i += P) { var s = atob(b.substr(i, P)), m = s.length; for (var j = 0; j < m; j++) u[y++] = s.charCodeAt(j); await MV.nefes(); } return u; };
  /* betik indir (bir kez); olmayan dosya hata sayılmaz, false döner */
  MV.betik = function (u) { return new Promise(function (t) { var e = document.createElement('script'); e.async = true; e.src = MV.yol(u); e.onload = function () { t(true); }; e.onerror = function () { t(false); }; document.body.appendChild(e); }); };
  /* model/<ad>.js → MV_MODEL.<ad> = base64 GLB; yalnız gerekince iner */
  var inen = {};
  MV.modelGetir = function (ad) { return MV.model[ad] ? Promise.resolve() : inen[ad] || (inen[ad] = MV.betik('model/' + ad + '.js').then(function (o) { inen[ad] = null; if (!o) MV.eksik.push(ad); })); };
  MV.modelYukle = async function (ad) {
    await MV.modelGetir(ad); var b = MV.model[ad]; if (!b) return null; MV.model[ad] = null; // metin kopyası bellekte durmasın
    var u = await MV.b64(b), y = new THREE.GLTFLoader(); if (THREE.MeshoptDecoder) y.setMeshoptDecoder(THREE.MeshoptDecoder); await MV.nefes(0); var g = await y.parseAsync(u.buffer, ''); await MV.nefes(0); return g;
  };
  /* iPad'in üst saat şeridi ve alt ana ekran çizgisi: {ustPx, altPx} içinde dokunulacak/önemli şey olmaz. &serit gösterir */
  MV.guvenli = { ustPx: 36, altPx: 64 };
  function guvenliOlc() {
    if (!document.body) return; var g = MV.guvenli, d = document.createElement('div'); d.style.cssText = 'position:fixed;visibility:hidden;padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)'; document.body.appendChild(d);
    var k = getComputedStyle(d), u = parseFloat(k.paddingTop) || 0, b = parseFloat(k.paddingBottom) || 0; d.remove(); g.ustPx = Math.max(u, 24) + 12; g.altPx = Math.max(b + 44, 64);
    if (Q.has('serit')) { var e = document.getElementById('serit') || document.body.appendChild(document.createElement('div')); e.id = 'serit'; e.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:99;box-sizing:border-box;border:solid #0009;border-width:' + g.ustPx + 'px 0 ' + g.altPx + 'px'; }
  }

  /* ---------- çizici, sahne, kamera (hemen kurulur: MV.ctx ve SAHNE dosyalar yüklenirken hazırdır) ---------- */
  var kap = document.getElementById('sahne') || document.body.insertBefore(Object.assign(document.createElement('div'), { id: 'sahne' }), document.body.firstChild);
  kap.style.cssText += ';position:fixed;inset:0;z-index:0;touch-action:none';
  var sahne = new THREE.Scene(), kamera = new THREE.PerspectiveCamera(30, 4 / 3, .3, 400), r = null;
  sahne.background = new THREE.Color('#1a1440'); kamera.position.set(0, 8, 15.6); kamera.lookAt(0, .4, 0); sahne.add(kamera);
  try { r = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: MV.sessiz }); } catch (e) { hata('ekran kartı', e); }
  if (r) {
    r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.NoToneMapping; r.debug.checkShaderErrors = Q.has('denetle');   // &denetle: gölgelendirici hatasını konsola yazar
    r.domElement.id = 'ff-tuval'; r.domElement.style.cssText = 'display:block;width:100%;height:100%;touch-action:none'; kap.appendChild(r.domElement);
    r.domElement.addEventListener('contextmenu', function (e) { e.preventDefault(); }); r.domElement.addEventListener('webglcontextlost', function (e) { e.preventDefault(); yenile(); });
  }
  (function (e) { if (e) e.classList.add('canli'); })(document.getElementById('acilis'));   // perdedeki canlandırma şimdi başlar
  MV.ctx = { cizici: r, sahne: sahne, kamera: kamera, dtGercek: 0 };
  window.SAHNE = { sahne: sahne, kamera: kamera, cizici: r, renderer: r, tuval: r && r.domElement, ekle: function (o) { sahne.add(o); return o; }, cikar: function (o) { sahne.remove(o); },
    baska: null };   // SAHNE.baska = {sahne, kamera} → ekrana oyun yerine bu çizilir (masal kitabı, harita); null → oyun
  /* ---------- görüntü düzeyi (AYAR 'grafik'), oyun sürerken değişir ----------
     MV.graf = {ad, sus: küçük süs payı 0..1, toz: uçuşan parıltı payı, parilti: 0 yalnız alev | 1 haleler | 2 ışık huzmeleri de, golge: 1 yumuşak leke | 2 gerçek gölge, esik: uzaktaki karakterin sadeleşme katı (iPad)} · değişince OLAY 'grafik'
     oto: eskiden beri olan davranış (tam netlik; iPad yavaşlarsa netlik kendiliğinden iner). Ötekilerde netlik sabittir. */
  var GRAF = { oto: { sus: 1, toz: 1, parilti: 2, golge: 1, esik: 1 }, dusuk: { sus: .45, toz: .4, parilti: 0, golge: 1, esik: 1.7 }, orta: { sus: .75, toz: .7, parilti: 1, golge: 1, esik: 1.25 }, yuksek: { sus: 1, toz: 1, parilti: 2, golge: 2, esik: .75 } };
  for (var ga in GRAF) GRAF[ga].ad = ga; MV.graf = GRAF.oto;
  function oran() {
    var t = Math.min(devicePixelRatio || 1, MV.pc ? 3 : 2), a = MV.graf.ad; var q = MV.pc ? MV.kalite : 1, tb = Math.min(t, .7); if (a === 'dusuk') return Math.max(tb, t * .6 * q); if (a === 'orta') return Math.max(tb, Math.max(Math.min(t, .85), t * .8) * q);
    if (a === 'yuksek') return MV.pc ? Math.max(tb, (t >= 1.5 ? t : Math.max(t, Math.min(1.5, Math.sqrt(12e6 / Math.max(1, MV.en * MV.boy))))) * q) : t; return Math.max(MV.pc ? tb : 0, t * MV.kalite);
  }
  /* yalnız netlik değişir (kamera ve ekran düzeni yerinde kalır); tuval boşaldığı için aynı anda yeniden çizilir, siyah kare görünmez */
  function netlik() { if (!r || !MV.en || MV.kayip) return; var o = oran(); if (Math.abs(r.getPixelRatio() - o) < 1e-4) return; r.setPixelRatio(o); if (MV.hazir && !(MV.kapali && !SAHNE.baska)) KAYIP.ciz(); }
  function grafKur() { var g = GRAF[window.AYAR ? AYAR.oku('grafik') : 'oto'] || GRAF.oto; if (g === MV.graf) return; MV.graf = g; MV.kalite = 1; UY.i = UY.n = UY.top = UY.once = UY.iyi = UY.dene = 0; UY.ara = 20; UY.bekle = 2; OLAY.emit('grafik', g); netlik(); }
  OLAY.on('ayar', function (v) { if (v && v.ad === 'grafik') grafKur(); });
  function boyut() {
    var w = MV.en = kap.clientWidth || innerWidth, h = MV.boy = kap.clientHeight || innerHeight;
    if (MV.ekranOlcu) MV.ekranOlcu.value.x = h; kamera.aspect = w / h; kamera.updateProjectionMatrix(); guvenliOlc();
    if (r) { r.setPixelRatio(oran()); r.setSize(w, h, false); }
    for (var i = 0; i < S.length; i++) if (S[i].s.boyut && S[i].hazir) try { S[i].s.boyut(w, h); } catch (e) { hata(S[i].ad + '.boyut', e); }
  }

  /* ---------- sistemler ----------
     KAYIP.sistem(ad, {sira, async kur(ctx), guncelle(dt), herKare(dtGercek), sifirla(), boyut(w,h)})
       guncelle: oyun adımı, dt ≤ 1/60 (60 Hz'de tam 1/60; ağır çekimde küçülür, donmada ve molada çağrılmaz). Hep verilen dt'yi kullan.
       herKare : ekrana her çizimden önce bir kez, gerçek süreyle (molada ve ağır çekimde de)
     MV.ekle({ad, sira, kur, guncelle(dt,t)}): PU biçimi; guncelle çizimden önce kare başına bir kez, oyun süresiyle. */
  var S = [], M = [], SIRA = { oto: 9, girdi: 10, oyuncu: 20, dusman: 25, dev: 25, yoldas: 28, savas: 30, karakter: 35, bolum: 40, dunya: 40, dekor: 40, ganimet: 45, efekt: 50, isaret: 50, kamera: 60, ses: 70, muzik: 70, anlatici: 70, arayuz: 80 }, basladi = false, birik = 0, molaOnce = 'giris';
  function sirala(a, b) { return a.sira - b.sira; }
  async function kurBir(k) {
    if (k.basladi) return; k.basladi = true; var f = k.s.kur || k.s.baslat;
    try { if (f) await sinirli(f.call(k.s, MV.ctx), k.ad); k.hazir = true; if (k.s.boyut) k.s.boyut(MV.en, MV.boy); } catch (e) { hata(k.ad + '.kur', e); k.hazir = true; }
  }
  function sinirli(soz, ad) { if (!soz || !soz.then) return soz; return Promise.race([soz, new Promise(function (t) { setTimeout(function () { t('gec!'); }, 45000); })]).then(function (s) { if (s === 'gec!') hata('hazırlık bitmedi, beklenmiyor', ad); }); }
  MV.ekle = function (m) { var k = { ad: m.ad, sira: m.sira || 50, s: m, hazir: false }; M.push(k); M.sort(sirala); if (basladi) kurBir(k); };
  function bilgiOyun() { try { return window.OYUN && OYUN.bilgi ? OYUN.bilgi() : null; } catch (e) { hata('OYUN.bilgi', e); return null; } }
  var SAY = { c: 0, u: 0 };                                          // yalnız oyun karesinin çizimi (ikon/ısıtma çizimleri karışmasın)
  var fps = 60, fN = 0, fT = 0;
  var KAYIP = window.KAYIP = {
    surum: 3, bayrak: B, durumu: 'giris', get durum() { return KAYIP.durumu; },
    sahne: sahne, kamera: kamera, renderer: r, hata: hata,
    sistem: function (ad, s) {
      if (!s) return; for (var i = 0; i < S.length; i++) if (S[i].ad === ad) { hata('sistem', 'aynı adla iki kez kayıt: ' + ad); return; }
      var k = { ad: ad, sira: s.sira || SIRA[ad] || 55, s: s, hazir: false }; S.push(k); S.sort(sirala); if (basladi) kurBir(k);
    },
    /* durum değiştir (OLAY 'durum' ile aynı): giris harita sahne oyun dev toren canta mola. mola ve cantada oyun adımları durur (herKare sürer) */
    git: function (d) { if (KAYIP.durumu !== d) OLAY.emit('durum', d); },
    /* mola: bütün oyun adımları durur (herKare sürer); kapatınca eski durum döner */
    mola: function (ac) { if (ac === undefined) ac = KAYIP.durumu !== 'mola'; if (ac === (KAYIP.durumu === 'mola')) return; if (ac) { molaOnce = KAYIP.durumu; KAYIP.git('mola'); } else KAYIP.git(molaOnce); },
    sifirla: function () { ZAMAN.olcek = 1; for (var i = 0; i < S.length; i++) if (S[i].s.sifirla) try { S[i].s.sifirla(); } catch (e) { hata(S[i].ad + '.sifirla', e); } },
    adim: function (sn) { var n = Math.max(1, Math.round((sn || ADIM) / ADIM)); for (var i = 0; i < n; i++) { ilerle(ADIM); herKare(ADIM); } KAYIP.ciz(); return 0; },   // deneme: eşzamanlı ilerlet + bir kare çiz
    kos: function (sn) { var n = Math.max(1, Math.round((sn || ADIM) / ADIM)); for (var i = 0; i < n; i++) { ilerle(ADIM); if (i % 4 === 3) herKare(ADIM * 4); } modulKare(); return 0; },   // deneme: çizmeden, ~20 kat hızlı ilerlet (sayı ölçmek için)
    ciz: function () { modulKare(); if (r && !MV.kayip) try { var bs = SAHNE.baska; r.info.autoReset = true; if (bs && bs.kamera && bs.sahne) { if (bs.kamera.isPerspectiveCamera && Math.abs(bs.kamera.aspect - MV.en / MV.boy) > 1e-3) { bs.kamera.aspect = MV.en / MV.boy; bs.kamera.updateProjectionMatrix(); } r.render(bs.sahne, bs.kamera); } else r.render(sahne, kamera); SAY.c = r.info.render.calls; SAY.u = r.info.render.triangles; } catch (e) { hata('ciz', e); } },
    bilgi: function () {
      var o = { durum: KAYIP.durumu }; Object.assign(o, bilgiOyun());
      o.hatalar = MV.hatalar.slice(); o.eksik = MV.eksik.slice(); o.fps = Math.round(fps); o.cizim = SAY.c; o.ucgen = SAY.u; o.doku = r ? r.info.memory.textures : 0; o.kalite = MV.kalite; o.grafik = MV.graf.ad; o.netlik = r ? r.getPixelRatio() : 0; o.t = +ZAMAN.t.toFixed(2);
      o.sistemler = S.map(function (k) { return k.ad; }); return o;
    }
  };
  /* bir oyun adımı: dtG gerçek süre (≤ 1/60) */
  function ilerle(dtG) {
    if (KAYIP.durumu === 'mola' || KAYIP.durumu === 'canta') return;
    var dt = ZAMAN.dt = dtG * ZAMAN.olcek; ZAMAN.t += dt; ZAMAN.kare++; birik += dt;
    for (var i = 0; i < S.length; i++) { var k = S[i]; if (k.hazir && k.s.guncelle) try { k.s.guncelle(dt); } catch (e) { hata(k.ad + '.guncelle', e); } }
  }
  function herKare(dtG) {
    ZAMAN.gercekT += dtG; ZAMAN.gercekDt = MV.ctx.dtGercek = dtG;
    for (var i = 0; i < S.length; i++) { var k = S[i]; if (k.hazir && k.s.herKare) try { k.s.herKare(dtG); } catch (e) { hata(k.ad + '.herKare', e); } }
  }
  function modulKare() { var dt = birik; birik = 0; for (var i = 0; i < M.length; i++) if (M[i].hazir && M[i].s.guncelle) try { M[i].s.guncelle(dt, ZAMAN.t); } catch (e) { hata(M[i].ad, e); } }
  OLAY.on('durum', function (d) { if (d && typeof d === 'object') d = d.d || d.durum; if (typeof d === 'string') KAYIP.durumu = d; });

  /* yedek kamera: src/kamera.js gelince window.KAMERA onunkidir */
  var bos = function () { };
  window.KAMERA = { yedek: true, kamera: kamera, kur: bos, hedef: bos, it: bos };

  /* ---------- uyarlamalı çözünürlük (yalnız iPad ayarı) ---------- */
  /* Yavaşlayınca netlik bir basamak iner (en çok 1,5 sn'de bir), 20 sn düzgün akarsa bir basamak geri çıkmayı dener; tutmazsa hemen iner ve sonraki deneme iki kat geç olur (en çok 5 dk).
     İnmek işe yaramıyorsa (iPad düşük güç kipi 30 kare verir) netlik geri gelir, 1 dk dokunulmaz. */
  var BAS = [1, .92, .85, .78, .72], UY = MV.uyar = { i: 0, n: 0, top: 0, bekle: 2, once: 0, iyi: 0, ara: 20, dene: 0 };
  function uyarBas(i, bekle) { UY.i = i; MV.kalite = BAS[i]; UY.bekle = bekle; UY.n = UY.top = UY.iyi = 0; netlik(); }
  function uyarla(dt) {
    if (MV.pc || MV.graf.ad !== 'oto' || bek.length || !/^(oyun|dev)$/.test(KAYIP.durumu)) return; if (dt > .1) { UY.n = UY.top = 0; return; }
    if (UY.bekle > 0) { UY.bekle -= dt; return; } UY.n++; UY.top += dt; if (UY.dene > 0) UY.dene -= dt; if (UY.top < 1.5) return;
    var o = UY.top / UY.n, sn = UY.top; UY.n = UY.top = 0;
    if (UY.once) { var e = UY.once; if (o > .0195 && o > e * .97 && UY.i === BAS.length - 1) { UY.once = 0; uyarBas(0, 60); return; } if (o <= .0195) UY.once = 0; }
    if (o > .0195) { UY.iyi = 0; if (UY.dene > 0) { UY.dene = 0; UY.ara = Math.min(300, UY.ara * 2); } if (UY.i + 1 < BAS.length) { if (!UY.once) UY.once = o; uyarBas(UY.i + 1, .6); } return; }
    if (o < .0175) UY.iyi += sn; else UY.iyi = 0;
    if (UY.i > 0 && UY.iyi >= UY.ara) { uyarBas(UY.i - 1, .6); UY.dene = 6; } else if (!UY.i && UY.iyi > 120) UY.ara = 20;
  }
  MV.uyarla = uyarla;                                                 // deneme: sahte kare süresiyle sınanır
  /* ekran kartı bağlamı düşerse (iPad'de bellek daralınca): perde gelsin, sayfa kendini yenilesin; art arda en çok 3 kez */
  function yenile() {
    MV.kayip = true; perde(true); if (document.hidden) return;
    clearTimeout(yenile.z); yenile.z = setTimeout(function () {
      if (document.hidden) return; var k = [0, 0]; try { k = JSON.parse(sessionStorage.getItem('fezaKayipYenile')) || k; } catch (e) { }
      var t = Date.now(), n = t - k[0] < 30000 ? k[1] + 1 : 1; if (n > 3) return; try { sessionStorage.setItem('fezaKayipYenile', JSON.stringify([t, n])); } catch (e) { return; } location.reload();
    }, 500);
  }
  /* internetsiz çalışma: yeni sürüm bütünüyle indikten SONRA etkinleşir; bir sonraki açılışta görünür.
     Oyun döngüsü ekran kartını doldurunca tarayıcı yeni sürüm sorusunu ~60 sn erteliyor (ölçüldü). Bu yüzden eski kopyası olan cihazda (denetleyen var) açılışın başında,
     ilk kez açan cihazda ise oyunun kendi dosyaları indikten sonra (perde altında) çağrılır; döngü başlamadan en çok 700 ms beklenir. */
  var icSoz = null;
  function internetsiz() {
    if (icSoz) return bekleKisa(icSoz);
    if (!('serviceWorker' in navigator) || !/^https?:$/.test(location.protocol) || Q.has('sw0')) return;
    var soz = navigator.serviceWorker.register('sw.js').then(function (k) {
      function gec() { if (!k.waiting) return; if (!MV.sessiz && window.SES && SES.hazir === false && performance.now() < 60000) return setTimeout(gec, 2000); k.waiting.postMessage('gec'); }
      gec(); k.addEventListener('updatefound', function () { var y = k.installing; if (y) y.addEventListener('statechange', function () { if (y.state === 'installed') gec(); }); });
      document.addEventListener('visibilitychange', function () { if (!document.hidden && navigator.onLine) k.update().catch(bos); });
      if (navigator.onLine && k.active && !k.installing && !k.waiting) return k.update().catch(bos);   // aynı adresle yeniden kayıt yeni sürüme bakmaz: açıkça sor
    }).catch(bos);
    try { if (navigator.storage && navigator.storage.persist && !MV.pc) navigator.storage.persist().catch(bos); } catch (e) { }
    return bekleKisa(icSoz = soz);
  }
  function bekleKisa(p) { return Promise.race([p, new Promise(function (t) { setTimeout(t, 700); })]); }
  /* ---------- yükleme perdesi (#acilis, index.html): ışık dizisi gerçek hazırlık payı kadar dolar ---------- */
  var pay = 0, GERCEK = !MV.sessiz || Q.has('acilis'), H = document.documentElement.classList;   // sessiz denemede perde hemen kalkar; görmek için &acilis
  function yuk(k) { if (k < pay + .004 && k < 1 && pay) return; pay = MV.kis(k, 0, 1); OLAY.emit('yukle', { k: pay }); }
  MV.yuk = yuk; OLAY.on('yukle', function (v) { if (window.PERDE) PERDE(v.k); });
  function perde(kapali) { var e = document.getElementById('acilis'); clearTimeout(perde.z); if (kapali) { if (e) e.style.display = ''; H.remove('acildi', 'bitti'); pay = 0; yuk(.02); } else { H.add('acildi'); perde.z = setTimeout(function () { if (e) e.style.display = 'none'; }, GERCEK ? 450 : 0); } }
  function hazirla() { boyut(); addEventListener('resize', boyut); addEventListener('orientationchange', function () { setTimeout(boyut, 350); }); if (window.ResizeObserver) new ResizeObserver(function () { if (MV.hazir && !MV.kayip && (kap.clientWidth !== MV.en || kap.clientHeight !== MV.boy)) { boyut(); KAYIP.ciz(); } }).observe(kap); }
  KAYIP.basla = async function () {
    if (basladi) return; basladi = true; document.addEventListener('visibilitychange', function () { if (MV.kayip) yenile(); }); if (!r) return yenile();
    if (navigator.serviceWorker && navigator.serviceWorker.controller) internetsiz();
    grafKur(); hazirla(); var L = M.concat(S), i; yuk(.35);
    for (i = 0; i < L.length; i++) { await MV.nefes(3); await kurBir(L[i]); if (MV.derle) MV.derle(sahne).catch(function (e) { hata('derleme', e); }); yuk(.36 + .24 * (i + 1) / L.length); }
    for (i = 0; i < MV.hazirlik.length; i++) { await MV.nefes(0); try { await sinirli(MV.hazirlik[i](MV.ctx), 'hazırlık ' + i); } catch (e) { hata('hazırlık', e); } yuk(.6 + .05 * (i + 1) / MV.hazirlik.length); }
    await MV.nefes(0); boyut(); if (MV.isit) try { await sinirli(MV.isit(function (k) { yuk(.65 + .33 * k); }), 'ısıtma'); } catch (e) { hata('ısıtma', e); } if (MV.kayip) return;
    await MV.nefes(0); MV.hazir = true; OLAY.emit('hazir'); await internetsiz(); donguBasla();
    if (GERCEK) await otur(); yuk(1); if (GERCEK) { H.add('bitti'); await new Promise(function (t) { setTimeout(t, 420); }); } if (MV.kayip) return;
    perde(false); OLAY.emit('acildi'); H.add('ff-hazir'); window.hazir = true;
  };
  /* deneme sayfası: yalnız o sayfada kayıtlı sistemleri kurar, döngüyü başlatır, window.hazir=true yapar. await KAYIP.deneme(async () => { … }) */
  KAYIP.deneme = async function (f) { if (basladi) return; basladi = true; hazirla(); var L = M.concat(S); try { await MV.kurulumBitir(); for (var i = 0; i < L.length; i++) await kurBir(L[i]); if (f) await f(MV.ctx); boyut(); KAYIP.ciz(); } catch (e) { hata('deneme', e); } MV.hazir = true; donguBasla(); H.add('ff-hazir'); window.hazir = true; };
  /* perde altında oyun döner: ilk ağır kareler görünmeden biter; perde en az ~1,2 sn durur */
  function otur() { return new Promise(function (t) { var n = 0, s = 0, b = performance.now(); (function f(z) { var a = z - s; s = z; n = a > 0 && a < 30 ? n + 1 : 0; var g = performance.now(); if (document.hidden || g - (window.MV_T0 || 0) > 850 && (n >= 8 || g - b > 900)) return t(); requestAnimationFrame(f); })(0); setTimeout(t, 1500); }); }
  function donguBasla() {
    /* zaman damgası titremesini düzelt (ekranın ölçülen kare süresinin tam katını ver, farkı yavaşça öde). Kare süresi eşit parçalara bölünür: her ekranda (60/120 Hz) kare başına düzgün ilerler.
       iPad 120 Hz verir ve kareler yetişmezse her ikinci kare atlanır → düzenli 60. */
    var son = 0, borc = 0, yari = false, tek = false, yavas = 0, hizli = 0;
    /* kare sınırı (AYAR 'kareSinir': 60 | 120 | limitsiz): erken gelen ekran karesi çizilmeden geçilir. Ekranın kendi süresi (EK) son 48 karenin hızlılarından ölçülür.
       Sınır ekran süresinin tam katıysa her k. kare çizilir (kayma birikmez, 60 Hz ekranda 60 seçiliyken kare kaçmaz); değilse (144 Hz'de 60) birikimli saatle ortalama tutturulur. */
    var sinir = 0, sonraki = 0, tam = true, EK = 0, eN = 0, eT = 0, E = new Float32Array(48), Es = new Float32Array(48);
    function sinirOku() { var s = window.AYAR && AYAR.oku('kareSinir'); sinir = s === '60' || s === '120' ? 1000 / +s : 0; sonraki = 0; yari = tek = false; yavas = hizli = 0; }
    OLAY.on('ayar', function (v) { if (v && v.ad === 'kareSinir') sinirOku(); }); sinirOku();
    function erken(t) {
      var a = t - eT; eT = t; if (a > 1 && a < 60) { E[eN++ % 48] = a; if (eN === 12 || eN % 48 === 0) { var n = Math.min(eN, 48), q, i; for (i = 0; i < 48; i++) Es[i] = i < n ? E[i] : 1e3; Es.sort(); q = Es[n >> 2]; for (var o = 0, m = 0, j = 0; j < n; j++) if (Es[j] > q * .7 && Es[j] < q * 1.4) { o += Es[j]; m++; } EK = o / m; if (n === 48 && MV.hazir && EK > 3 && (!KART.enHizli || EK < KART.enHizli)) KART.enHizli = EK; q = sinir / EK; tam = q < 1.04 || Math.abs(q - Math.round(q)) < .04 * q; } }
      if (!sinir || !EK || !son) return false; if (tam) { sonraki = 0; return t - son < sinir - EK * .5; }
      if (!sonraki || t - sonraki > sinir) sonraki = t; if (t < sonraki - 1) return true; sonraki += sinir; return false;
    }
    MV.kareSinir = function () { return { sinir: sinir, ekran: EK, tam: tam }; };   // deneme
    /* ---------- ekran kartını izleme (KART) ----------
       requestAnimationFrame ekran kartı geride kalsa da tam hızda gelir: oyun 120 kare hazırlar, göze 30-40'ı ulaşır (MacBook'ta görülen kayma). Bu yüzden her çizimden sonra bir işaret (fence) konur, kartın gerçekten bitirdiği kareler sayılır.
       Kuyrukta 3 kare (işareti geç bildiren tarayıcıda, denenerek 6-9) birikirse o kare hiç hazırlanmaz (gecikme büyümez). Bilgisayarda kart yetişmiyorsa netlik yarım saniyede bir basamak iner; en altta da yetişmezse her ikinci kare çizilir (düzenli yarım hız).
       Netliğin işe yaramadığı görülürse geri gelir. Geri çıkma yalnız yeni bölüm açılırken denenir (oyunun ortasında takılma olmasın); iki kez tutmayan basamak bir daha denenmez. Bulunan basamak bu ekran için saklanır. */
    var gl = r && r.getContext(), Kq = [], Kt = [], olu = 0, KART = MV.kart = { acik: !!(gl && gl.fenceSync), i: 0, kuyruk: 0, atla: 0, biten: 0, enHizli: 0, yari: false }, KB = [1, .86, .74, .63, .54, .46], kn = 0, ka = 0, kt = 0, kq = 0, kEsik = 3, kSus = MV.sessiz && !Q.has('kayitli'), kBek = .6, kIlk = 0, kKotu = 0, kSon = 0, kOnce = 0, kTut = [0, 0, 0, 0, 0, 0], kAd = 'fezaKayipNetlik3', kYeniBolum = null, kBolum = null, kYT = 0, kYB = 6, kNT = 0, kNB = 10, kDen = -1;
    function kAnahtar() { return [MV.en, MV.boy, devicePixelRatio, MV.graf.ad].join('x'); }
    function kSakla() { if (!kSus) try { localStorage.setItem(kAd, JSON.stringify({ e: kAnahtar(), i: KART.i })); } catch (h) { } }
    function kBas(i, bekle) { KART.i = i; MV.kalite = KB[i]; kBek = bekle; kn = ka = kt = kq = 0; netlik(); }
    function kYari(b) { yari = KART.yari = b; tek = false; }
    if (MV.pc) {
      if (!kSus) try { var ks = JSON.parse(localStorage.getItem(kAd) || 'null'); if (ks && ks.e === kAnahtar() && KB[ks.i]) { if (ks.i) kTut[ks.i - 1] = 2; kBas(ks.i, 1.2); } } catch (h) { }
      OLAY.on('grafik', function () { kTut.fill(0); kIlk = kKotu = 0; kYari(false); kBas(0, .8); kSakla(); });
      kYeniBolum = function () { kIlk = kKotu = 0; kYT = 0; kYB = 6; if (KART.yari) kYari(false); else if (KART.i && kTut[KART.i - 1] < 2) { kBas(KART.i - 1, 1); kSakla(); } else kBek = Math.max(kBek, .8); };
    }
    function kartBak(t) {   // kare başında: biten kareler
      if (kOnce && EK && t - kOnce > EK * 3.5) { if (t - kSon > 1500) { kBek = Math.max(kBek, .3); kn = ka = kt = kq = 0; } kSon = t; } kOnce = t;   // tek seferlik duraklama (başka program, bölüm yükü) netliği düşürmesin; sık sık oluyorsa sayılır
      if (!KART.acik) return false; var g = performance.now();
      while (Kq.length && gl.getSyncParameter(Kq[0], gl.SYNC_STATUS) === gl.SIGNALED) { gl.deleteSync(Kq.shift()); Kt.shift(); KART.biten++; olu = 0; if (MV.kareSay) MV.kareSay(t); }
      if (Kq.length && g - Kt[0] > 1000) { while (Kq.length) gl.deleteSync(Kq.shift()); Kt.length = 0; if (++olu > 3) KART.acik = false; }   // işaret hiç gelmiyorsa (sorunlu tarayıcı) vazgeç
      KART.kuyruk = Kq.length; return Kq.length >= kEsik;
    }
    function kartKoy(t) { if (!KART.acik) { if (MV.kareSay) MV.kareSay(t); return; } var f = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); if (f) { Kq.push(f); Kt.push(performance.now()); gl.flush(); } }
    function kartUyar(ham, atl) {
      if (!MV.pc || MV.kapali || bek.length || !EK || /^(mola|canta)$/.test(KAYIP.durumu)) { kn = ka = kt = kq = 0; return; } var kb = window.BOLUM && BOLUM.simdi; if (kb && kb !== kBolum) { kBolum = kb; kYeniBolum(); } if (!atl && ham > .1) { kn = ka = kt = kq = 0; return; }
      if (!atl && kBek > 0) { kBek -= ham; kn = ka = kt = kq = 0; return; } if (atl) { if (kBek <= 0) { ka++; KART.atla++; } return; } kn++; kt += ham; kq += KART.kuyruk; if (kt < .5) return;
      var ka0 = ka, hd = Math.max(KART.enHizli || EK, sinir) * (yari ? 2 : 1) / 1000, hiz = kn / kt, pay = kt / kn / hd, kotu = ka > kn * .06 || pay > 1.12, cok = ka > kn * .4 || pay > 1.6; KART.son = { kare: +hiz.toFixed(1), atla: ka, pay: +pay.toFixed(2), kuyruk: +(kq / kn).toFixed(2) }; kn = ka = kt = kq = 0;
      if (!kotu) { kKotu = 0; if (yari && (kYT += .5) >= kYB) { kYT = 0; kYB = Math.min(90, kYB * 2); kIlk = .01; kYari(false); kBek = .6; } else if (!yari && KART.i && (kNT += .5) >= kNB) { kNT = 0; kDen = KART.i - 1; kIlk = .01; kBas(kDen, .6); kSakla(); } return; } kNT = 0; if (KART.i === kDen) { kDen = -1; kNB = Math.min(600, kNB * 3); }   // yarım hız geçici yoğunluktan kalmasın: 6 sn düzgün akınca tam hız yeniden denenir; tutmazsa sonraki deneme iki kat geç. Netlik de 10 sn düzgün akınca bir basamak geri çıkar (tutmazsa üç kat geç) if (++kKotu < 2 && !cok && ka0 < 3) return; kKotu = 0;
      if (!kIlk) kIlk = hiz; var en = KB.length - 1;
      if (KART.i < en && !yari) { kTut[KART.i]++; kBas(Math.min(en, KART.i + (cok ? 2 : 1)), .35); kSakla(); return; }
      if (hiz < kIlk * 1.08) { kIlk = 0; KART.enHizli = EK; kEsik = Math.min(9, kEsik + 3); kTut.fill(0); kBas(0, kEsik < 9 ? 1 : 60); kSakla(); return; }   // netlik işe yaramıyor: darboğaz ekran kartı değil ya da ekran yavaşladı
      if (!yari && tam && sinir < EK * 1.5) { kYari(true); kBek = 1; }
    }
    (function dongu(t) {
      requestAnimationFrame(dongu); if (document.hidden || MV.kayip) { son = 0; borc = 0; if (bek.length) iste(); return; } donguT = performance.now();
      var dolu = kartBak(t); if (erken(t)) return; if (yari && (tek = !tek)) return; if (dolu) return kartUyar(0, true);
      var ham = son ? (t - son) / 1000 : ADIM; son = t; if (ham <= 0) return;
      if (!MV.pc && !yari && (tam || !sinir)) { if (ham < .0105) hizli++; else if (ham < .03) { if (hizli > 60 && ++yavas > 40) yari = true; } if (hizli > 1200) { hizli = 61; yavas = 0; } }
      fN++; fT += ham; if (fT >= 1) { fps = fN / fT; fN = fT = 0; }
      var dt = Math.min(ham, 1 / 20); var es = EK ? EK / 1000 : ADIM, kat = Math.max(1, Math.round(ham / es)), duz = kat * es;   // ekranın kendi süresinin tam katı: 60/90/120/144 Hz hepsinde kare başına eşit ilerler (Safari damgayı 1 ms'ye yuvarlar: 8-8-9)
      if (ham < 1 / 20 && Math.abs(ham - duz) < Math.min(.0035, es * .3)) { borc += ham - duz; var o = borc * .04; borc -= o; dt = duz + (Math.abs(o) < es * .02 ? 0 : o); }
      var T = dt * B.hiz, n = Math.max(1, Math.ceil(T / ADIM - .05)); for (var i = 0; i < n; i++) ilerle(T / n);
      herKare(dt); if (MV.kapali && !SAHNE.baska) return; KAYIP.ciz(); kartKoy(t); uyarla(ham); kartUyar(ham, false); if (bek.length) uyandir();   // bölüm perdesi altında arkası çizilmez: bütün güç hazırlığa
    })(0);
  }
})();
