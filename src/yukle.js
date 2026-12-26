/* Yükleme (PLAN §0.3). Sahibi: akis. Olmayan ya da bozuk dosya oyunu durdurmaz (MV.eksik / MV.hatalar).
   Çekirdek açılışta gelir; diyarların dosyaları TEMBEL:
   MV.paket(ad) → söz: diyarın yaramazları, koruyucusu, dekoru ve bölümü (bir kez iner) · MV.dosya(ad|[ad…]) → söz: src/<ad>.js, sırayla, bir kez
   MV.koruyucu(dev, secenek) → söz(h): yalnız beden dosyasını getirir ve olustur eder; bırakırken MV.birak(h.grup)
   MV.birak(nesne): sahneden çıkarır; geometri, boya, doku, kemik dokusunu bırakır (userData.ortak olan kalır) */
(function () {
  'use strict';
  var inen = {};
  function tek(u) { return inen[u] || (inen[u] = new Promise(function (t) { var s = document.createElement('script'); s.async = false; s.src = MV.yol('src/' + u + '.js'); s.onload = function () { t(true); }; s.onerror = function () { MV.eksik.push(u); t(false); }; document.body.appendChild(s); })); }
  MV.dosya = function (L) { return Promise.all((Array.isArray(L) ? L : [L]).map(tek)).then(function (r) { return MV.kurulum.length ? MV.kurulumBitir().then(function () { return r; }) : r; }); };
  MV.paketListe = function (ad) { var d = DIYAR[ad]; return !d || !d.dev ? [] : d.dus.map(function (x) { return 'dus_' + x; }).concat(['dev_' + d.dev].concat(d.dev === 'ulu' ? ['dev_ulu_dost'] : []).concat(['dev_' + d.dev + '_2', 'dekor_' + ad, 'bolum_' + ad])); };
  MV.paket = function (ad) { return MV.dosya(MV.paketListe(ad)); };
  MV.koruyucu = async function (dev, o) { await MV.dosya('dev_' + dev); var A = window[dev.toUpperCase()]; if (!A || !A.olustur) return null; try { var h = await A.olustur(o || {}); if (h && h.hazir && h.hazir.then) await h.hazir; return h || null; } catch (e) { KAYIP.hata('koruyucu ' + dev, e); return null; } };
  MV.birak = function (g) {
    if (!g || !g.traverse) return; if (g.parent) g.parent.remove(g); var G = new Set(), A = new Set();
    g.traverse(function (m) { if (m.geometry && !m.isSprite) G.add(m.geometry); if (m.material) [].concat(m.material).forEach(function (a) { A.add(a); }); if (m.isInstancedMesh) m.dispose(); if (m.isSkinnedMesh && m.skeleton) m.skeleton.dispose(); if (m.isLight && m.dispose) m.dispose(); });
    G.forEach(function (x) { if (!x.userData.ortak) x.dispose(); });
    A.forEach(function (a) { if (a.userData.ortak) return; dokuBirak(a); a.dispose(); });
  };
  function doku(t) { if (t && t.isTexture && !t.userData.ortak) t.dispose(); }
  function dokuBirak(a) { for (var k in a) if (a[k] && a[k].isTexture) doku(a[k]); [a.uniforms, a.userData.u].forEach(function (u) { if (u) for (var k in u) if (u[k]) doku(u[k].value); }); }
  MV.dokuBirak = dokuBirak;

  var L = ('ayar goruntu hiz fps diyar kayit girdi kol kamera iskelet hareket_oyun hareket_sevinc hareket_hava hareket_savas hareket_masal kar_feza kar_piril kar_bilbo kar_baba kar_hala hareket_dost kar_kartal ' +
    'sekil kukla efekt isaret sozler anlatici muzik ses zemin dunya dekor zorluk savas silah kilic giysi giysi_zirh esya sinif yetenek ganimet oyuncu yoldas dusman dev bolum ' +
    'ikon arayuz minimap canta kanat masal cizim masal_1 masal_2 masal_ucus masal_son uyanis harita_maket_1 harita_maket_2 harita_cevre harita ayar_ekran giris oto oyun').split(' '), n = 0;
  MV.parcali = true;
  L.forEach(function (u) { tek(u).then(function () { MV.yuk(.05 + .3 * ++n / L.length); }); });
  Promise.all(L.map(tek)).then(function () { MV.bolumler = window.DIYAR ? DIYAR.sira : []; return MV.kurulumBitir(); }).then(KAYIP.basla);
})();
