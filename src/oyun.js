/* Oyunun akışı (PLAN §0.6): giriş → açılış masalı → diyar girişi → oyun → koruyucu → uyanış → (uçuş/kanat/son) → harita → … Sahibi: akis.
   MASAL.oynat(ad,{ilk,zorla,tekrar}) → söz · MASAL.var(ad) → sahne tanımlı mı (yoksa oynatılır) · UYANIS.oynat({diyar,dev,d,h,ilk,n,yildiz,sonra}) → söz('sonraki'|'harita')
   OYUN.oyna() giriş ekranındaki düğme · OYUN.bolum(ad) haritadan bölüm · OYUN.sonraki() sıradaki bölüm · OYUN.harita({yeni}) · OYUN.git('giris'|'harita'|'mola'|'canta'|'oyun', veri) · OYUN.evden() bölümden haritaya · OYUN.yuklenen: bölüm hazırlanıyor mu */
(function () {
  'use strict';
  var B = KAYIP.bayrak, mesgul = 0, onceki = 'oyun', SIRA = KAYIT.sira;
  function gec(sn) { return new Promise(function (t) { setTimeout(t, sn * 1000); }); }
  async function dene(yer, f, sn) { try { return await (sn ? Promise.race([f(), gec(sn)]) : f()); } catch (e) { KAYIP.hata(yer, e); return null; } }
  function var_(ad, f) { return window[ad] && typeof window[ad][f] === 'function'; }
  /* ---------- perde: ARAYUZ.perde yoksa düz renk ---------- */
  var pe = null;
  async function perde(renk, k) {
    var sn = MV.sessiz ? .02 : .35; if (var_('ARAYUZ', 'perde')) return dene('perde', function () { return Promise.resolve(ARAYUZ.perde(renk, k, sn)); }, sn + 1.2);
    if (!pe) { pe = document.createElement('div'); pe.id = 'perde'; document.body.appendChild(pe); } pe.style.background = renk; pe.style.transition = 'opacity ' + sn + 's'; void pe.offsetWidth; pe.style.opacity = k; pe.style.pointerEvents = k ? 'auto' : 'none'; await gec(sn);
  }
  /* perde kapalıyken bekleme: son kıvılcım diyarın işaretinin çevresinde döner (yalnız CSS: yükleme sürerken de akar) */
  var bk = null; function bekleme(ad) {
    if (!ad) { if (bk) bk.className = ''; return; }
    if (!bk) { bk = document.createElement('div'); bk.id = 'bekleme'; bk.innerHTML = '<b></b><u><i></i></u>'; document.body.appendChild(bk); }
    var e = bk.firstChild; e.innerHTML = ''; try { var c = IKON.ad('i_' + DIYAR[ad].isaret, 220); if (c && c.nodeType) e.appendChild(c); else if (typeof c === 'string') e.innerHTML = c; } catch (h) { } bk.className = 'acik';
  }
  /* ---------- kaba ekranlar: gerçek dosya gelince görünmez ---------- */
  var ek = null; function ekran(html) { if (!ek) { ek = document.createElement('div'); ek.id = 'kaba'; document.body.appendChild(ek); } ek.innerHTML = html || ''; ek.style.display = html ? 'flex' : 'none'; return ek; }
  var DUG = '<button class="k-oyna"><svg viewBox="0 0 100 100"><path d="M36 24q0-8 7-4l36 25q6 5 0 10L43 80q-7 4-7-4z" fill="#fff" stroke="#2b1540" stroke-width="6" stroke-linejoin="round"/></svg></button>';

  function gorun(b) { if (var_('ARAYUZ', 'goster')) try { ARAYUZ.goster(b); } catch (e) { KAYIP.hata('ARAYUZ.goster', e); } }
  async function giris() { BOLUM.kapat(); KAYIP.git('giris'); gorun(false); if (var_('GIRIS', 'ac')) return dene('GIRIS.ac', function () { return Promise.resolve(GIRIS.ac()); }, 20); ekran('<h1>Kayıp Işıklar</h1>' + DUG).querySelector('button').onclick = O.oyna; }
  async function harita(v) {
    v = v || {}; gorun(false); if (var_('HARITA', 'ac')) { BOLUM.kapat(); KAYIP.git('harita'); return dene('HARITA.ac', function () { return Promise.resolve(HARITA.ac(v)); }, 20); }
    BOLUM.kapat(); KAYIP.git('harita'); var e = ekran(SIRA.map(function (a, i) { return '<button class="k-bol" data-b="' + a + '"' + (KAYIT.acik(a) ? '' : ' disabled') + '>' + (i + 1) + '</button>'; }).join('')); e.querySelectorAll('button').forEach(function (x) { x.onclick = function () { O.bolum(x.dataset.b); }; });
  }
  var karN = 0; OLAY.on('sahne', function (v) { if (v && v.evre === 'kare') karN++; });
  /* anlatım sahnesi: diyar arkada hazır bekler; perde açılır, MASAL kendi dünyasını çizer. zorla: ikinci izleyişte de oynat */
  async function sahne(ad, o) {
    if (!var_('MASAL', 'oynat') || B.atla && !(o && o.zorla)) return false; var once = KAYIP.durumu, yk = O.yuklenen; KAYIP.git('sahne'); O.yuklenen = false; gorun(false); ekranlariKapat(); OLAY.emit('sahne', { ad: ad, evre: 'basla' });
    var s = dene('MASAL ' + ad, function () { return Promise.resolve(MASAL.oynat(ad, o || {})); }, 150); for (var i = 0, tk = karN, bt = 0; i < 140 && karN === tk && !bt; i++) { if (!i) s.then(function () { bt = 1; }); await gec(.03); } await gec(.05); bekleme(); await perde('#1a1440', 0); await s;   /* perde, masal ilk karesini çizince açılır */ if (SAHNE.baska) { KAYIP.hata('MASAL ' + ad, 'sahne kapanırken SAHNE.baska bırakılmadı'); SAHNE.baska = null; }
    KAYIT.sahne(ad); O.yuklenen = yk; OLAY.emit('sahne', { ad: ad, evre: 'bitti' }); if (once !== 'sahne') KAYIP.git(once); return true;
  }
  function ekranlariKapat() { ekran(''); ['GIRIS', 'HARITA'].forEach(function (a) { if (var_(a, 'kapat')) try { window[a].kapat(); } catch (e) { KAYIP.hata(a + '.kapat', e); } }); }
  function uyKapat() { if (var_('UYANIS', 'kapat')) try { UYANIS.kapat(); } catch (e) { KAYIP.hata('UYANIS.kapat', e); } }
  function hazirMi(ad) { return var_('MASAL', 'oynat') && (!MASAL.var || MASAL.var(ad)); }
  async function bolum(ad, o) {
    if (mesgul) return; mesgul = 1; O.yuklenen = true; o = o || {}; try {
      var renk = DIYAR[ad] && DIYAR[ad].perde || '#1a1440', ilk = KAYIT.ilk(), S = []; await perde(renk, 1); bekleme(ad); uyKapat(); ekranlariKapat(); BOLUM.kapat();
      if (!o.hizli && !B.atla) { if (ilk && hazirMi('acilis')) S.push('acilis'); if (!KAYIT.sahneSay(ad + '_gir') && hazirMi(ad + '_gir')) S.push(ad + '_gir'); }
      KAYIP.git('sahne'); await BOLUM.ac(ad, o);                               // önce diyar hazırlanır; masalın son karesi doğrudan oyuna açılsın
      for (var i = 0; i < S.length; i++) await sahne(S[i], { ilk: true });
      KAYIT.oku().son = ad; KAYIT.yaz(); if (!BOLUM.simdi || BOLUM.simdi.evre !== 'dev') KAYIP.git('oyun'); else KAYIP.git('dev'); gorun(true); bekleme(); await perde(renk, 0); siradakiniIndir(ad);
    } finally { mesgul = 0; O.yuklenen = false; bekleme(); }
  }
  /* sıradaki diyarın yalnız betiği, 15 sn sonra (oyun akarken takılma olmasın diye dosya dosya) */
  var inZ = 0; function siradakiniIndir(ad) { clearTimeout(inZ); var n = DIYAR.sonraki(ad); if (!n || MV.sessiz && !B.tembel) return; inZ = setTimeout(async function () { var L = MV.paketListe(n); for (var i = 0; i < L.length; i++) { await MV.dosya(L[i]); await gec(.4); } }, 15000); }
  /* koruyucu uyandı: uyanış sahnesi oyunun içinde, kesmeden; sonra (ilk kezse) uçuş / kanat / son + sabah; sonra sıradaki diyar ya da harita */
  var SONRA = { vadi: ['ucus'], kaf: ['kanat'], tepe: ['son', 'sabah'] };
  async function bitti(s) {
    if (mesgul) return; mesgul = 1; var sec = null, renk = DIYAR[s.ad].perde, ilk = !KAYIT.bolum(s.ad).bitti, son = !DIYAR.sonraki(s.ad), i;
    try {
      gorun(false); KAYIP.git('sahne'); if (window.OYUNCU && OYUNCU.kilitle) OYUNCU.kilitle(true); var n = KAYIT.isaretVer(s.ad); if (!var_('UYANIS', 'oynat')) OLAY.emit('uyanis', { diyar: s.ad, evre: 'basla' });
      if (var_('UYANIS', 'oynat')) sec = await dene('UYANIS', function () { return Promise.resolve(UYANIS.oynat({ diyar: s.ad, dev: s.dev, d: s.d, h: s.d && s.d.h || null, ilk: ilk, yildiz: s.yildiz, n: n, sonra: ilk && !!SONRA[s.ad] })); }, 120); else await gec(MV.sessiz ? .3 : 2);
      KAYIT.bitir(s.ad, { yildiz: s.yildiz }); if (!var_('UYANIS', 'oynat')) OLAY.emit('uyanis', { diyar: s.ad, evre: 'bitti' }); if (KAMERA.serbest) KAMERA.serbest(null); if (window.OYUNCU && OYUNCU.kilitle) OYUNCU.kilitle(false);
      if (s.ad === 'kaf') { KAYIT.oku().kanat = true; KAYIT.yaz(); }
      if (ilk && !B.atla) for (i = 0; i < (SONRA[s.ad] || []).length; i++) if (hazirMi(SONRA[s.ad][i])) { sec = null; await sahne(SONRA[s.ad][i], { ilk: true, d: s.d, h: s.d && s.d.h || null }); }
    } catch (e) { KAYIP.hata('bitti', e); } finally { mesgul = 0; }
    if (MV.oto && B.bolum && !B.tur) return;                                  // deneme: tek bölüm bitti, burada dur (bilgi okunabilsin)
    var sira = siradakiAd(); if (sec === 'sonraki' && sira) return O.bolum(sira);
    mesgul = 1; try { await perde(renk, 1); uyKapat(); BOLUM.kapat(); await harita({ yeni: ilk && !son ? DIYAR.sonraki(s.ad) : null, biten: s.ad }); await perde(renk, 0); } finally { mesgul = 0; }
  }
  /* haritadaki kitaptan: o diyarın uyanışını yeniden izlet (kayda dokunmaz, düğme çıkmaz) */
  async function uyanisYine(ad) {
    var renk = DIYAR[ad].perde; await perde(renk, 1); if (var_('MASAL', 'cik')) MASAL.cik(); bekleme(ad); ekranlariKapat(); O.yuklenen = true;   // masalın son ışığı perdenin altında söner
    try { await BOLUM.ac(ad, { dev: true, evre: 3 }); if (DEV.sakin) DEV.sakin(); KAYIP.git('sahne'); gorun(false); if (OYUNCU.kilitle) OYUNCU.kilitle(true); if (window.ISARET && ISARET.temizle) ISARET.temizle(); var d = DEV.simdi, s = dene('UYANIS', function () { return Promise.resolve(UYANIS.oynat({ diyar: ad, dev: DIYAR[ad].dev, d: d, h: d && d.h || null, ilk: false, dugme: false, n: DIYAR[ad].no })); }, 60); await gec(.1); bekleme(); await perde(renk, 0); await s; await perde(renk, 1); }
    finally { bekleme(); O.yuklenen = false; if (KAMERA.serbest) KAMERA.serbest(null); if (OYUNCU.kilitle) OYUNCU.kilitle(false); uyKapat(); BOLUM.kapat(); KAYIP.git('sahne'); }
  }
  function siradakiAd() { return SIRA.filter(function (x) { return !KAYIT.bolum(x).bitti; })[0] || null; }
  var O = window.OYUN = {
    yuklenen: false, sira: SIRA,
    oyna: function () { if (mesgul) return; var s = KAYIT.oku().son; if (KAYIT.ilk()) return O.bolum(SIRA[0]); if (s && !KAYIT.bolum(s).bitti) return O.bolum(s); return perdeli(harita, {}); },
    bolum: function (ad, o) { return bolum(ad, Object.assign({}, o)); },
    sonraki: function () { var a = siradakiAd(); return a ? O.bolum(a) : perdeli(harita, {}); },
    /* haritadaki açık kitap: OYUN.masal(diyar | 'acilis' | 'son') sahneleri art arda yeniden izletir, haritaya döner */
    masal: async function (ad) { if (mesgul) return; mesgul = 1; try { var L = ad === 'acilis' ? ['acilis'] : ad === 'son' ? ['son', 'sabah'] : [ad + '_gir', '*uyanis'].concat(ad === 'vadi' ? 'ucus' : ad === 'kaf' ? 'kanat' : []); L = L.filter(function (x) { return x === '*uyanis' ? var_('UYANIS', 'oynat') : !MASAL.var || MASAL.var(x); }); await perde('#1a1440', 1); BOLUM.kapat(); KAYIP.git('sahne'); for (var i = 0; i < L.length; i++) L[i] === '*uyanis' ? await uyanisYine(ad) : await sahne(L[i], { zorla: true, tekrar: true }); await perde('#1a1440', 1); uyKapat(); BOLUM.kapat(); await harita({}); await perde('#1a1440', 0); } catch (e) { KAYIP.hata('OYUN.masal', e); } finally { mesgul = 0; } },
    harita: function (v) { return perdeli(harita, v || {}); }, bastan: function () { var b = BOLUM.simdi; if (b) return O.bolum(b.ad, { hizli: true, bas: true }); }, evden: function () { return perdeli(harita, {}); }, giris: function () { return perdeli(giris); },
    git: function (d, v) {
      if (d === 'giris') return O.giris(); if (d === 'harita') return O.harita(v); if (d === 'mola') return KAYIP.mola(true);
      if (d === 'canta') { if (KAYIP.durumu === 'canta' || mesgul) return; onceki = KAYIP.durumu; return var_('CANTA', 'ac') ? CANTA.ac() : KAYIP.git('canta'); }   // çanta açık: oyun donar, herKare sürer
      if (d === 'oyun') { if (KAYIP.durumu === 'mola') return KAYIP.mola(false); return KAYIP.git(BOLUM.simdi && BOLUM.simdi.evre === 'dev' ? 'dev' : 'oyun'); } KAYIP.git(d);
    },
    geri: function () { if (KAYIP.durumu === 'canta' && !/^(oyun|dev)$/.test(onceki)) return KAYIP.git(onceki); O.git('oyun'); },                                      // çanta/mola kapanınca
    ilk: async function () {                                                   // açılışta, yükleme perdesi altında
      if (B.hikaye) { var hk = B.hikaye === true ? 'acilis' : String(B.hikaye), hd = hk.split('_')[0]; if (B.bolum || DIYAR[hd]) await BOLUM.ac(B.bolum || hd, {}); sahne(hk, { zorla: true, ilk: true }); return; }
      if (B.uyanis) { O.yuklenen = true; try { await BOLUM.ac(B.bolum || 'orman', { dev: true, evre: 3 }); } finally { O.yuklenen = false; } if (DEV.sakin) DEV.sakin(); bitti({ ad: BOLUM.simdi.ad, yildiz: 3, esyalar: [], dev: BOLUM.simdi.tanim.dev, d: DEV.simdi }); return; }
      if (B.harita) return harita({ yeni: typeof B.harita === 'string' ? B.harita : null }); if (B.bolum || B.dev || B.canta || B.alan || B.atla) { O.yuklenen = true; try { await BOLUM.ac(B.bolum || 'orman', { alan: B.alan, dev: !!B.dev, evre: B.evre || 1, atla: true }); if (BOLUM.simdi && BOLUM.simdi.evre !== 'dev') KAYIP.git('oyun'); gorun(true); if (B.canta && var_('CANTA', 'ac')) CANTA.ac(); } finally { O.yuklenen = false; } return; }
      return giris();
    },
    bilgi: function () { var o = BOLUM.bilgi(); o.yukleniyor = O.yuklenen; o.esya = window.ESYA && ESYA.takili ? ['silah', 'baslik', 'zirh'].map(function (y) { var e = ESYA.takili(y); return e && e.kod || null; }) : []; return o; }
  };
  async function perdeli(f, v) { if (mesgul) return; mesgul = 1; try { await perde('#1a1440', 1); if (f !== harita || var_('HARITA', 'ac')) ekran(''); if (var_('GIRIS', 'kapat') && f !== giris) GIRIS.kapat(); if (var_('HARITA', 'kapat') && f !== harita) HARITA.kapat(); await f(v); await perde('#1a1440', 0); } catch (e) { KAYIP.hata('ekran', e); } finally { mesgul = 0; } }
  OLAY.on('bolumBitti', bitti);
  /* deneme: KAYIP.bekle() bölüm hazırlığı bitince döner */
  KAYIP.bekle = async function () { var n = 0; while ((mesgul || O.yuklenen) && !(KAYIP.durumu === 'sahne' && O.yuklenen === false) && n++ < 1500) await gec(.03); return KAYIP.durumu; };
  /* başka uygulamaya geçilince oyun kendiliğinden durur, dönünce mola ekranında bekler */
  document.addEventListener('visibilitychange', function () { if (document.hidden && !MV.sessiz && /^(oyun|dev)$/.test(KAYIP.durumu)) KAYIP.mola(true); });
  OLAY.on('durum', function (d) { if (d === 'mola' && !var_('ARAYUZ', 'goster')) { ekran(DUG).querySelector('button').onclick = function () { ekran(''); KAYIP.mola(false); }; } });
  MV.hazirlik.push(function () { return O.ilk(); });
})();
