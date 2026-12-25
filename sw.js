/* Feza Kayıp Işıklar — internetsiz çalışma (service worker). tools/sw_uret.py yazar; elle değiştirme.
   index.html önce ağdan (güncel kalsın), diğer dosyalar önce önbellekten.
   Eski önbellekleri silerken YALNIZ 'feza-kayip-isiklar-' ile başlayanları siler (aynı sitedeki diğer oyunlara dokunmaz). */
'use strict';
const PREFIX = 'feza-kayip-isiklar-';
const SURUM = '76bfa77d49';
const CACHE = PREFIX + 'v' + SURUM;
const DOSYALAR = [
  './',
  'arayuz.css',
  'canta.css',
  'giris.css',
  'index.html',
  'manifest.webmanifest',
  'style.css',
  'icons/icon-180.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'lib/three.js',
  'model/baba.js',
  'model/bilbo.js',
  'model/feza.js',
  'model/hala.js',
  'model/kartal.js',
  'model/piril.js',
  'muzik/efekt.js',
  'muzik/m_dev_gok.js',
  'muzik/m_dev_kale.js',
  'muzik/m_dev_kor.js',
  'muzik/m_dev_koy.js',
  'muzik/m_dev_ocak.js',
  'muzik/m_dev_orman.js',
  'muzik/m_giris.js',
  'muzik/m_gok.js',
  'muzik/m_harita.js',
  'muzik/m_kale.js',
  'muzik/m_kor.js',
  'muzik/m_koy.js',
  'muzik/m_ocak.js',
  'muzik/m_orman.js',
  'resim/arayuz_buyucu.webp',
  'resim/arayuz_feza.webp',
  'resim/arayuz_karma.webp',
  'resim/arayuz_savasci.webp',
  'sesler/anlatici.js',
  'src/anlatici.js',
  'src/arayuz.js',
  'src/bolum.js',
  'src/bolum_gok.js',
  'src/bolum_kale.js',
  'src/bolum_kor.js',
  'src/bolum_koy.js',
  'src/bolum_ocak.js',
  'src/bolum_orman.js',
  'src/buyu.js',
  'src/canta.js',
  'src/cekirdek.js',
  'src/dekor.js',
  'src/dekor_gok.js',
  'src/dekor_kale.js',
  'src/dekor_kor.js',
  'src/dekor_koy.js',
  'src/dekor_ocak.js',
  'src/dekor_orman.js',
  'src/dev.js',
  'src/dev_harli.js',
  'src/dev_harli_2.js',
  'src/dev_hokus.js',
  'src/dev_hokus_2.js',
  'src/dev_kabuk.js',
  'src/dev_kabuk_2.js',
  'src/dev_takir.js',
  'src/dev_takir_2.js',
  'src/dev_ucurtma.js',
  'src/dev_ucurtma_2.js',
  'src/dev_virak.js',
  'src/dev_virak_2.js',
  'src/donanim.js',
  'src/dunya.js',
  'src/dus_balonbalik.js',
  'src/dus_davulcu.js',
  'src/dus_firinkap.js',
  'src/dus_kart.js',
  'src/dus_kiskac.js',
  'src/dus_korcuk.js',
  'src/dus_kostebek.js',
  'src/dus_koyun.js',
  'src/dus_kukla2.js',
  'src/dus_mantik.js',
  'src/dus_papagan.js',
  'src/dus_supurge.js',
  'src/dus_takir2.js',
  'src/dus_topkirpi.js',
  'src/dus_ucurtmacik.js',
  'src/dus_yaprakcin.js',
  'src/dus_yarasacik.js',
  'src/dus_yavruejder.js',
  'src/dusman.js',
  'src/efekt.js',
  'src/esya.js',
  'src/ganimet.js',
  'src/girdi.js',
  'src/giris.js',
  'src/giysi.js',
  'src/goruntu.js',
  'src/hareket_dost.js',
  'src/hareket_hava.js',
  'src/hareket_oyun.js',
  'src/hareket_savas.js',
  'src/hareket_sevinc.js',
  'src/harita.js',
  'src/hikaye.js',
  'src/hiz.js',
  'src/ikon.js',
  'src/isaret.js',
  'src/iskelet.js',
  'src/kamera.js',
  'src/kar_baba.js',
  'src/kar_bilbo.js',
  'src/kar_feza.js',
  'src/kar_hala.js',
  'src/kar_hokus.js',
  'src/kar_kartal.js',
  'src/kar_piril.js',
  'src/kayit.js',
  'src/kukla.js',
  'src/minimap.js',
  'src/muzik.js',
  'src/oto.js',
  'src/oyun.js',
  'src/oyuncu.js',
  'src/savas.js',
  'src/secim.js',
  'src/sekil.js',
  'src/ses.js',
  'src/silah.js',
  'src/sinif.js',
  'src/sozler.js',
  'src/toren.js',
  'src/yetenek.js',
  'src/yoldas.js',
  'src/yukle.js',
  'src/yumurta.js',
  'src/zemin.js',
  'src/zorluk.js'
];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    var eksik = 0;
    // altışar altışar indir (oyunun kendi dosyaları beklemesin), inmeyeni iki kez daha dene
    var sira = DOSYALAR.slice(), al = function (u, n) { return c.add(new Request(u, { cache: 'reload' })).catch(function () { if (n < 2) return new Promise(function (t) { setTimeout(t, 800 * (n + 1)); }).then(function () { return al(u, n + 1); }); eksik++; }); };
    var kol = function () { return sira.length ? al(sira.shift(), 0).then(kol) : null; };
    return Promise.all([kol(), kol(), kol(), kol(), kol(), kol()]).then(function () {
      if (!eksik) return;
      // Yarım inen güncelleme eskiyle karışmasın: çalışan eski sürüm varsa o kalsın, sonraki açılışta yeniden denensin. İlk kurulumda eksikler oynarken tamamlanır.
      if (self.registration.active) return caches.delete(CACHE).then(function () { throw new Error(eksik + ' dosya inmedi'); });
    });
  }));
});
// Yeni sürüm, sayfa bütün dosyalarını yükleyip haber verince etkinleşir (yükleme ortasında sürüm değişmesin).
self.addEventListener('message', function (e) { if (e.data === 'gec') self.skipWaiting(); });

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k.startsWith(PREFIX) && k !== CACHE; })
      .map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

function sayfaMi(req) {
  if (req.mode === 'navigate') return true;
  var p = new URL(req.url).pathname;
  return /\/$/.test(p) || /\/index\.html$/.test(p);
}

/* Safari ses dosyalarını parça parça (Range) ister; önbellekteki tam dosyadan o parçayı ver */
function parca(req, r) {
  var a = /^bytes=(\d+)-(\d*)$/.exec(req.headers.get('range') || '');
  if (!a || r.status !== 200) return r;
  return r.arrayBuffer().then(function (b) {
    var n = b.byteLength, i = +a[1], j = a[2] ? Math.min(+a[2], n - 1) : n - 1;
    if (i >= n) return new Response('', { status: 416, headers: { 'Content-Range': 'bytes */' + n } });
    return new Response(b.slice(i, j + 1), { status: 206, headers: { 'Content-Type': r.headers.get('Content-Type') || '', 'Content-Range': 'bytes ' + i + '-' + j + '/' + n, 'Content-Length': String(j - i + 1), 'Accept-Ranges': 'bytes' } });
  });
}

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  if (sayfaMi(req)) {
    // index.html: önce ağ; ağ yoksa, hata verirse ya da 3 saniyede yanıt gelmezse (zayıf internet) önbellek
    var eldeki = function () { return caches.open(CACHE).then(function (c) { return c.match('index.html').then(function (r) { return r || c.match('./'); }); }); };
    var ag = fetch(req);
    e.respondWith(Promise.race([ag, new Promise(function (_, yok) { setTimeout(yok, 3000); })]).then(function (r) { return r.ok ? r : eldeki().then(function (k) { return k || r; }); })
      .catch(function () { return eldeki().then(function (k) { return k || ag; }); }));
    return;
  }
  // Sayfa bu sürümden yeni (ya da eski) ise dosyası buradan verilmez: önce ağ, internet yoksa eldeki. Eski ve yeni dosyalar böyle karışmaz.
  var s = new URL(req.url).searchParams.get('s');
  if (s && s !== SURUM) { e.respondWith(fetch(req).catch(function () { return caches.open(CACHE).then(function (c) { return c.match(req, { ignoreSearch: true }); }); }).then(function (r) { return r || Response.error(); })); return; }
  // diğerleri: önce önbellek, yoksa ağ (ve önbelleğe koy)
  e.respondWith(caches.open(CACHE).then(function (c) {
    return c.match(req, { ignoreSearch: true }).then(function (hit) {
      if (hit) return parca(req, hit);
      return fetch(req).then(function (r) {
        if (r && r.status === 200 && r.type === 'basic') c.put(req.url.split('?')[0], r.clone());
        return r;
      });
    });
  }));
});
