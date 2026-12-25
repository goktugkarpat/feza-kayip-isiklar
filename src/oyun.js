/* Oyunun akışı: giris → (açılış hikâyesi) → bölüm girişi → oyun → dev → tören → harita → … Sahibi: motor.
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
  /* ---------- kaba ekranlar: gerçek dosya gelince görünmez ---------- */
  var ek = null; function ekran(html) { if (!ek) { ek = document.createElement('div'); ek.id = 'kaba'; document.body.appendChild(ek); } ek.innerHTML = html || ''; ek.style.display = html ? 'flex' : 'none'; return ek; }
  var DUG = '<button class="k-oyna"><svg viewBox="0 0 100 100"><path d="M36 24q0-8 7-4l36 25q6 5 0 10L43 80q-7 4-7-4z" fill="#fff" stroke="#2b1540" stroke-width="6" stroke-linejoin="round"/></svg></button>';

  function gorun(b) { if (var_('ARAYUZ', 'goster')) try { ARAYUZ.goster(b); } catch (e) { KAYIP.hata('ARAYUZ.goster', e); } }
  async function giris() { BOLUM.kapat(); KAYIP.git('giris'); gorun(false); if (var_('GIRIS', 'ac')) return dene('GIRIS.ac', function () { return Promise.resolve(GIRIS.ac()); }, 20); ekran('<h1>Kayıp Işıklar</h1>' + DUG).querySelector('button').onclick = O.oyna; }
  async function harita(v) {
    v = v || {}; gorun(false); if (var_('HARITA', 'ac')) { BOLUM.kapat(); KAYIP.git('harita'); return dene('HARITA.ac', function () { return Promise.resolve(HARITA.ac(v)); }, 20); }
    BOLUM.kapat(); KAYIP.git('harita'); var e = ekran(SIRA.map(function (a, i) { return '<button class="k-bol" data-b="' + a + '"' + (KAYIT.acik(a) ? '' : ' disabled') + '>' + (i + 1) + '</button>'; }).join('')); e.querySelectorAll('button').forEach(function (x) { x.onclick = function () { O.bolum(x.dataset.b); }; });
  }
  async function hikaye(ad) { if (B.atla || !var_('HIKAYE', 'oynat')) return; KAYIP.git('sahne'); var yk = O.yuklenen; O.yuklenen = false; gorun(false); ekranlariKapat(); await perde('#1a1440', 0); await dene('HIKAYE ' + ad, function () { return Promise.resolve(HIKAYE.oynat(ad)); }, 120); while (window.SECIM && SECIM.surer) await gec(.1); O.yuklenen = yk; }
  function ekranlariKapat() { ekran(''); ['GIRIS', 'HARITA'].forEach(function (a) { if (var_(a, 'kapat')) try { window[a].kapat(); } catch (e) { KAYIP.hata(a + '.kapat', e); } }); }
  /* giriş ekranından her çıkışta önce kahraman seçilir (ilk oyunda seçim açılış hikâyesinin sonunda gelir) */
  async function kahraman() {
    if (mesgul || KAYIP.durumu !== 'giris' || B.sinif || B.atla || !KAYIT.oku().sinifSecildi || !window.SECIM || !var_('HIKAYE', 'secim')) return;
    mesgul = 1; try { await perde('#1a1440', 1); var s = HIKAYE.secim(); ekranlariKapat(); gorun(false); await perde('#1a1440', 0); await s; await perde('#1a1440', 1); } catch (e) { KAYIP.hata('kahraman', e); } finally { mesgul = 0; }
  }
  async function bolum(ad, o) {
    if (mesgul) return; mesgul = 1; O.yuklenen = true; o = o || {}; try {
      var t = BOLUM.tanimlar[ad], renk = t && t.renk && t.renk.perde || '#1a1440'; await perde(renk, 1);
      if (!o.hizli) { BOLUM.kapat(); if (KAYIT.ilk()) await hikaye('acilis'); await hikaye(ad + '_gir'); if (KAYIP.durumu === 'sahne') await perde(renk, 1); }
      ekranlariKapat(); KAYIT.oku().son = ad; KAYIT.yaz(); await BOLUM.ac(ad, o); if (!BOLUM.simdi || BOLUM.simdi.evre !== 'dev') KAYIP.git('oyun'); gorun(true); await perde(renk, 0);
    } finally { mesgul = 0; O.yuklenen = false; }
  }
  async function bitti(s) {
    var renk = BOLUM.simdi && BOLUM.simdi.tanim.renk.perde || '#1a1440', ilk = KAYIT.bitir(s.ad, { yildiz: s.yildiz }), son = s.ad === SIRA[SIRA.length - 1]; gorun(false); KAYIP.git('toren');
    var sec = null; if (var_('TOREN', 'oynat')) sec = await dene('TOREN', function () { return Promise.resolve(TOREN.oynat({ bolum: s.ad, yildiz: s.yildiz, esyalar: s.esyalar || [], isik: SIRA.filter(function (a) { return KAYIT.bolum(a).bitti; }).length, ilk: ilk })); }, 90); else await gec(MV.sessiz ? .3 : 2);
    if (MV.oto && B.bolum && !B.tur) return;                                  // deneme: tek bölüm bitti, burada dur (bilgi okunabilsin)
    var sira = SIRA.filter(function (x) { return !KAYIT.bolum(x).bitti; })[0]; if (sec === 'sonraki' && sira && !(son && ilk)) return bolum(sira, {});
    await perde(renk, 1); BOLUM.kapat(); if (son && ilk) await hikaye('son'); await harita({ yeni: ilk && !son ? SIRA[SIRA.indexOf(s.ad) + 1] : null, biten: s.ad }); await perde(renk, 0);
  }
  var O = window.OYUN = {
    yuklenen: false, sira: SIRA,
    oyna: async function () { if (mesgul) return; await kahraman(); var s = KAYIT.oku().son; if (KAYIT.ilk()) return O.bolum('orman'); if (s && !KAYIT.bolum(s).bitti) return O.bolum(s); return perdeli(harita, {}); },
    bolum: function (ad, o) { return bolum(ad, Object.assign({}, o)); },
    sonraki: function () { var a = SIRA.filter(function (x) { return !KAYIT.bolum(x).bitti; })[0]; return a ? O.bolum(a) : perdeli(harita, {}); },
    harita: async function (v) { if (mesgul) return; await kahraman(); return perdeli(harita, v || {}); }, bastan: function () { var b = BOLUM.simdi; if (b) return O.bolum(b.ad, { hizli: true }); }, evden: function () { return perdeli(harita, {}); }, giris: function () { return perdeli(giris); },
    git: function (d, v) {
      if (d === 'giris') return O.giris(); if (d === 'harita') return O.harita(v); if (d === 'mola') return KAYIP.mola(true);
      if (d === 'canta') { if (KAYIP.durumu === 'canta' || mesgul) return; onceki = KAYIP.durumu; return var_('CANTA', 'ac') ? CANTA.ac() : KAYIP.git('canta'); }   // çanta açık: oyun donar, herKare sürer
      if (d === 'oyun') { if (KAYIP.durumu === 'mola') return KAYIP.mola(false); return KAYIP.git(BOLUM.simdi && BOLUM.simdi.evre === 'dev' ? 'dev' : 'oyun'); } KAYIP.git(d);
    },
    geri: function () { if (KAYIP.durumu === 'canta' && !/^(oyun|dev)$/.test(onceki)) return KAYIP.git(onceki); O.git('oyun'); },                                      // çanta/mola kapanınca
    ilk: async function () {                                                   // açılışta, yükleme perdesi altında
      if (B.hikaye) return void hikayeDene(); if (B.toren) { await BOLUM.ac(B.bolum || 'orman', {}); KAYIP.git('toren'); if (var_('TOREN', 'oynat')) TOREN.oynat({ bolum: B.bolum || 'orman', yildiz: 3, esyalar: [], isik: 1, ilk: true }); return; }
      if (B.harita) return harita({ yeni: typeof B.harita === 'string' ? B.harita : null }); if (B.bolum || B.dev || B.canta || B.alan || B.atla) { O.yuklenen = true; try { await BOLUM.ac(B.bolum || 'orman', { alan: B.alan, dev: !!B.dev, evre: B.evre || 1, atla: true }); if (BOLUM.simdi && BOLUM.simdi.evre !== 'dev') KAYIP.git('oyun'); gorun(true); if (B.canta && var_('CANTA', 'ac')) CANTA.ac(); } finally { O.yuklenen = false; } return; }
      return giris();
    },
    bilgi: function () { var o = BOLUM.bilgi(); o.yukleniyor = O.yuklenen; o.esya = window.ESYA && ESYA.takili ? ['silah', 'baslik', 'zirh', 'pelerin', 'tilsim', 'buyu'].map(function (y) { var e = ESYA.takili(y); return e && e.kod || null; }) : []; return o; }
  };
  async function hikayeDene() { B.atla = false; await gec(.05); await hikaye(B.hikaye === true ? 'acilis' : B.hikaye); }
  async function perdeli(f, v) { if (mesgul) return; mesgul = 1; try { await perde('#1a1440', 1); if (f !== harita || var_('HARITA', 'ac')) ekran(''); if (var_('GIRIS', 'kapat') && f !== giris) GIRIS.kapat(); if (var_('HARITA', 'kapat') && f !== harita) HARITA.kapat(); await f(v); await perde('#1a1440', 0); } catch (e) { KAYIP.hata('ekran', e); } finally { mesgul = 0; } }
  OLAY.on('bolumBitti', bitti);
  /* deneme: KAYIP.bekle() bölüm hazırlığı bitince döner */
  KAYIP.bekle = async function () { var n = 0; while ((mesgul || O.yuklenen) && !(KAYIP.durumu === 'sahne' && O.yuklenen === false) && n++ < 1500) await gec(.03); return KAYIP.durumu; };
  /* başka uygulamaya geçilince oyun kendiliğinden durur, dönünce mola ekranında bekler */
  document.addEventListener('visibilitychange', function () { if (document.hidden && !MV.sessiz && /^(oyun|dev)$/.test(KAYIP.durumu)) KAYIP.mola(true); });
  OLAY.on('durum', function (d) { if (d === 'mola' && !var_('ARAYUZ', 'goster')) { ekran(DUG).querySelector('button').onclick = function () { ekran(''); KAYIP.mola(false); }; } });
  MV.hazirlik.push(function () { return O.ilk(); });
})();
