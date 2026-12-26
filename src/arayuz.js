/* Oyun göstergeleri. Sahibi: arayuz. Resimler IKON'dan (3B çizim), yer ve canlandırma arayuz.css'te. Yazı yok, yalnız rakam.
   ARAYUZ.goster(b) · .kalp(can, max) (yarım kalp olur; en çok 8, tek sıra) · .iksir(n) · .silah(kod) · .seviye(n, pay 0..1)
   .devCubugu(pay|null, {ikon:'mese', evre:1..3}): SİS ÇUBUĞU. Mor sis üç lokmada çözülür, altından altın ışık çıkar, koruyucunun yüzü sisten açılır; 0'a inince bütünüyle altın olup parlar, sonra kendisi gider · .esyaGeldi(e, {buyuk:true}) çanta düğmesi zıplar; büyük resim yalnız buyuk:true ile (esas kart ganimet.js'te)
   .parlat('kilic'|'y1'|'y2'|'y3'|'iksir'|'canta', sn=5) altın halka (ilk iki kez gösteren elle; çantada kısa ve elsiz); false ile söner · .mola(b) (ayar dişlisi: AYAR_EKRAN.ac) · .perde(renk, k, sn) → söz: k=1 kapanır, k=0 açılır (boyalı sis dalgası)
   Kendiliğinden dinler: 'durum' (oyun/dev'de görünür), 'takildi', 'esya', 'seviye', 'dev', 'uyanis' ve 'sahne' (canlı anlatım sırasında göstergeler çekilir). Resim dili: gece mavisi kadife + ince altın çizgi (masal kitabı). */
(function () {
  'use strict';
  const kis = MV.kis, el = (s, u, h) => { const e = document.createElement('div'); e.className = s; if (h) e.innerHTML = h; if (u) u.appendChild(e); return e; };
  const cal = (a, o) => { if (window.SES && SES.cal) try { SES.cal(a, o); } catch (e) { } };
  let kok = null, D = {}, T = {}, H = [], canSon = -1, maxSon = -1, iksirSon = -1, xpBek = 0, silahSon = '', gorunur = false, molaAcik = false, iksirVar = false, tor = null; const YET = [], ALT = { a: -1, x: 0, y: 0, r: 0, ix: 0, iy: 0, ir: 0 };
  const GOS = {}, DEV = { hedef: 1, can: 1, iz: 1, bek: 0, acik: false, evre: 0, ikon: '', son: 0 }, kuyruk = [], esya = { e: null, t: 0, el: null };
  const guvenli = (n, f) => { try { return f(); } catch (e) { MV.hata(e, 'arayuz ' + n); } };
  function dugme(sinif, ad, u, f) { const d = el('ar-d ' + sinif, u); d.setAttribute('data-dugme', ad); if (f) { d.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); d.classList.add('bas'); d.bas = true; }); d.addEventListener('pointerup', e => { e.stopPropagation(); d.classList.remove('bas'); if (d.bas) { d.bas = false; cal('dugme'); f(); } }); ['pointercancel', 'pointerleave'].forEach(t => d.addEventListener(t, () => { d.bas = false; d.classList.remove('bas'); })); } return d; }
  /* fare ve klavye varken düğmenin köşesinde tuşunun küçük adı; oyun kolu kullanılırken kolun düğmesi (tablette de); dokunmatikte hiç yok */
  const TUSLU = ['kilic', 'y1', 'y2', 'y3', 'iksir', 'canta', 'mola'], FARE = t => '<svg viewBox="0 0 20 28"><path d="M10 1.5C15 1.5 18.500 5 18.500 10V18C18.500 23 15 26.500 10 26.500S1.500 23 1.500 18V10C1.500 5 5 1.500 10 1.500Z" fill="#fff"/><path d="' + (t === 2 ? 'M10 1.500C15 1.500 18.500 5 18.500 11H10Z' : t === 1 ? 'M7.500 4H12.500V11H7.500Z' : 'M10 1.500C5 1.500 1.500 5 1.500 11H10Z') + '" fill="#f0a01c"/><path d="M10 1.500C15 1.500 18.500 5 18.500 10V18C18.500 23 15 26.500 10 26.500S1.500 23 1.500 18V10C1.500 5 5 1.500 10 1.500ZM1.500 11H18.500M10 1.500V11" fill="none" stroke="#2b1540" stroke-width="2.200"/></svg>';
  function tusYaz() {
    const G = window.GIRDI, A = window.AYAR, kol = !!(window.KOL && KOL.son === 'kol'), v = !!(A && (kol || !A.tablet) && G && G.tusAdi); for (const a of TUSLU) {
      const d = D[a]; if (!d) continue; let e = d.tusE, k = v ? String(A.oku((kol ? 'kol.' : 'tus.') + a) || '') : '', m = /^Mouse([0-2])$/.exec(k), s = v && k ? String(guvenli('tuş adı', () => kol ? KOL.ad(k) : G.tusAdi(k)) || '') : ''; if (!m && !s) { if (e) e.style.display = 'none'; continue; }
      if (!e) e = d.tusE = el('ar-tus', d); e.style.display = ''; e.classList.toggle('fare', !!m); e.classList.toggle('kol', kol); if (m) e.innerHTML = FARE(+m[1]); else { e.textContent = s; e.classList.toggle('uzun', s.length > 3); }
    }
  }
  OLAY.on('ayar', v => { if (!kok || !v) return; if (/^(tus|kol)\./.test(v.ad)) tusYaz(); else if (v.ad === 'ses.ana' && D.ses) sesCiz(); });
  OLAY.on('kol', () => { if (kok) tusYaz(); });
  function kur() {
    if (kok) return; kok = el('gizli', document.body); kok.id = 'ar';
    /* sol üst */
    const sol = el('ar-sol', kok), yuz = el('ar-yuz', sol); yuz.appendChild(IKON.ad('cerceve', 100)); const r = D.portre = new Image(); r.src = ARAYUZ.portre(); r.draggable = false; r.alt = ''; r.onerror = () => r.remove(); yuz.appendChild(r); D.sev = el('ar-sev', yuz); D.sev.appendChild(IKON.ad('yildiz', 56)); D.sevN = document.createElement('span'); D.sev.appendChild(D.sevN);
    const sut = el('', sol); D.kalpler = el('ar-kalpler', sut); D.xp = el('ar-xp', sut, '<i></i>').firstChild;
    /* sağ üst */
    D.mola = dugme('ar-mola', 'mola', kok, () => ARAYUZ.mola(true)); D.mola.appendChild(IKON.dugme('mola', 72));
    D.canta = dugme('ar-canta', 'canta', kok, () => { ARAYUZ.parlat('canta', false); if (window.OYUN && OYUN.git) OYUN.git('canta'); else if (window.CANTA && CANTA.ac) CANTA.ac(); }); D.canta.appendChild(IKON.dugme('canta', 96));
    /* sağ alt */
    D.kilic = el('ar-d ar-kilic', kok); D.kilic.appendChild(IKON.ad('cerceveDev', 176)); for (let i = 0; i < 3; i++) yetKur(i); D.iksir = el('ar-d ar-iksir yok', kok); D.iksir.appendChild(IKON.dugme('iksir', 96)); D.iksirN = document.createElement('span'); D.iksir.appendChild(D.iksirN);
    ['kilic', 'y1', 'y2', 'y3', 'iksir'].forEach(a => { if (window.GIRDI && GIRDI.dugmeBagla) GIRDI.dugmeBagla(D[a], a); else { D[a].addEventListener('pointerdown', () => D[a].classList.add('bas')); ['pointerup', 'pointercancel', 'pointerleave'].forEach(t => D[a].addEventListener(t, () => D[a].classList.remove('bas'))); } });
    /* dev çubuğu */
    D.dev = el('ar-dev yok', kok); const ol = el('oluk', D.dev); D.iz = el('iz', ol); D.iz.outerHTML = '<i class="iz"></i><i class="can"></i>'; D.iz = ol.children[0]; D.can = ol.children[1]; D.dev.appendChild(IKON.ad('kiris', 60)); D.cent = [2 / 3, 1 / 3, 0].map(p => { const c = el('cent', D.dev); c.style.left = 4.2 + p * 91.4 + '%'; c.appendChild(IKON.ad('yildizBos', 40)); c.appendChild(IKON.ad('yildiz', 40)); return c; }); D.yuz = el('yuz', D.dev); D.yuz.appendChild(IKON.ad('cerceve', 110)); el('tul', D.yuz);
    tusYaz(); guncelleSilah(); ARAYUZ.seviye(); if (window.OYUNCU && OYUNCU.canMax) ARAYUZ.kalp(OYUNCU.can, OYUNCU.canMax);
  }
  function guncelleSilah(kod) {
    const S = window.ESYA && ESYA.takili ? guvenli('takılı', () => ESYA.takili('silah')) : null; kod = kod || S && S.kod || window.OYUNCU && typeof OYUNCU.silah === 'string' && OYUNCU.silah || 'kilic0';
    if (kod !== silahSon) { silahSon = kod; const e = D.kilic.querySelector('.silah'); if (e) e.remove(); const c = window.SILAH || S ? IKON.esya(kod, 176) : IKON.ad('kilic', 176); c.classList.add('silah'); D.kilic.appendChild(c); }
  }
  /* iksir yalnız işe yarayacağı an görünür: kalp eksik ve şişe var */
  function iksirBak() { if (!D.iksir) return; const v = iksirSon > 0 && maxSon > 0 && canSon < maxSon - .01 && canSon > 0; if (v !== iksirVar) { iksirVar = v; D.iksir.classList.toggle('yok', !v); } D.iksir.classList.toggle('acil', v && canSon <= 2); }
  /* ---------- üç yetenek düğmesi ---------- */
  function yetKur(i) {
    const d = el('ar-d ar-y ar-y' + (i + 1) + ' yok', kok), y = { d, i, kod: '', p: -1, hazir: null, acik: false, yine: false, zemin: el('zem', d), dolum: el('dolum', d), res: el('res', d), ort: el('ort', d), patla: el('patla', d, '<b></b><b></b><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>') }; D['y' + (i + 1)] = d; YET[i] = y;
    d.addEventListener('pointerdown', () => { const s = window.SINIF && SINIF.durum && SINIF.durum(i); if (s && s.hazir) cal('tik', { guc: .5 }); });
  }
  function yetTazele() { // sınıf ya da açılan yetenek değişti
    const L = window.SINIF && SINIF.liste && SINIF.liste[SINIF.simdi()]; if (!L || !YET[0]) return; const po = ARAYUZ.portre(); if (D.portre.getAttribute('src') !== po) D.portre.src = po;
    YET.forEach((y, i) => { const kod = L.yetenek[i]; if (kod !== y.kod) { y.kod = kod; y.zemin.innerHTML = y.res.innerHTML = ''; y.zemin.appendChild(IKON.yetenekZemin(kod, 136)); y.res.appendChild(IKON.yetenek(kod, 110, true)); y.d.setAttribute('y', kod); y.d.style.setProperty('--r1', L.renk); y.d.style.setProperty('--r2', L.renk2); y.p = -1; y.hazir = null; } });
  }
  function yetOyna(y, ad, ms) { y.d.classList.remove('ates', 'pit', 'boing'); void y.d.offsetWidth; y.d.classList.add(ad); clearTimeout(y.zam); y.zam = setTimeout(() => y.d.classList.remove(ad), ms); }
  function yetKare() {
    if (!window.SINIF || !SINIF.durum) return;
    for (let i = 0; i < 3; i++) { const y = YET[i], s = SINIF.durum(i), a = s.acik && !(tor && tor.i === i); if (a !== y.acik) { y.acik = a; y.d.classList.toggle('yok', !a); } if (!a) continue;
      const p = Math.round(s.dolu * 1e5) / 1e5; /* her karede akar; basamak görünmez */ if (p !== y.p) { y.p = p; y.d.style.setProperty('--p', p); } if (s.hazir !== y.hazir) { y.hazir = s.hazir; y.d.classList.toggle('bekler', !s.hazir); } const yine = !!(s.cift || s.yeniden); if (yine !== y.yine) { y.yine = yine; y.d.classList.toggle('yine', yine); } }
  }
  /* açılış töreni: resim ekranın ortasında doğar, döner, kendi yuvasına uçar; sonra DERS eli gösterir */
  function toren(i) {
    kur(); yetTazele(); const y = YET[i]; if (!y) return; if (tor) torBit(); const e = el('ar-tor', kok, '<u></u><s></s>'), r = el('r', e); r.appendChild(IKON.yetenek(y.kod, 256)); e.style.setProperty('--r1', y.d.style.getPropertyValue('--r1')); y.d.classList.add('yok'); y.acik = false; tor = { i, e, y }; cal('esyaNadir', { guc: .8 });
    tor.z = setTimeout(() => { if (!tor) return; const w = y.d.offsetWidth, cx = y.d.offsetLeft + w / 2 - innerWidth / 2, cy = y.d.offsetTop + w / 2 - innerHeight * .25; e.classList.add('uc'); r.style.transform = 'translate(' + cx + 'px,' + cy + 'px) scale(' + w / r.offsetWidth + ') rotate(360deg)'; tor.z = setTimeout(torBit, 520); }, 1250);
  }
  function torBit() { const t = tor; if (!t) return; tor = null; clearTimeout(t.z); t.e.remove(); t.y.acik = true; t.y.d.classList.remove('yok'); yetOyna(t.y, 'pit', 620); cal('hazir'); }
  const ARAYUZ = window.ARAYUZ = {
    goster(b) { kur(); if (b && !gorunur) { tusYaz(); guncelleSilah(); yetTazele(); ARAYUZ.seviye(); yeniBak(); const O = window.OYUNCU; if (O && O.canMax) { ARAYUZ.kalp(O.can, O.canMax); ARAYUZ.iksir(O.iksir | 0); } } gorunur = !!b; kok.classList.toggle('gizli', !b && !molaAcik); },
    kalp(can, max) {
      kur(); if (max > 8) { can *= 8 / max; max = 8; } can = Math.max(0, can); if (can === canSon && max === maxSon) return; const n = Math.ceil(max), yari = can > 0 ? Math.max(1, Math.round(can * 2)) : 0;   // yarım kalp sayısı: en yakın yarıma; can varken hiç boş görünmez
      while (H.length < n) { const i = document.createElement('i'); [['kalpBos', 'b'], ['kalpYarim', 'y'], ['kalp', 't']].forEach(a => { const c = IKON.ad(a[0], 48); c.classList.add(a[1]); i.appendChild(c); }); i.addEventListener('animationend', () => i.classList.remove('at', 'git')); D.kalpler.appendChild(i); H.push(i); }
      while (H.length > n) H.pop().remove();
      H.forEach((h, i) => { const d = kis(yari - i * 2, 0, 2), e = h.v; if (e === d) return; h.v = d; h.setAttribute('d', d); if (e !== undefined && canSon >= 0) { h.classList.remove('at', 'git', 'son'); void h.offsetWidth; h.classList.add(d > e ? 'at' : 'git'); } });
      H.forEach((h, i) => h.classList.toggle('son', can > 0 && can <= 1 && i === 0 && n > 1)); canSon = can; maxSon = max; iksirBak();
    },
    iksir(n) { kur(); if (n === iksirSon) return; if (n > iksirSon && iksirSon >= 0) { D.iksir.classList.remove('oldu'); D.iksir.animate && D.iksir.animate([{ transform: 'scale(1.3)' }, { transform: 'none' }], { duration: 350, easing: 'ease-out' }); } iksirSon = n; D.iksirN.innerHTML = IKON.rakam(n, 'beyaz'); iksirBak(); },
    /* seçilen kahramanın başı (sol üst ve mini harita) */
    portre: () => MV.yol('resim/arayuz_' + (window.SINIF ? SINIF.simdi() : 'savasci') + '.webp'),
    yetenekler: () => yetTazele(),
    silah(kod) { kur(); guncelleSilah(kod); },
    seviye(n, pay) { if (!kok) return; const K = window.KAYIT && KAYIT.oku ? guvenli('kayıt', () => KAYIT.oku()) || {} : {}; const O = window.OYUNCU || {}; if (n == null) n = O.seviye || K.seviye || 1; if (pay == null) pay = O.isiltiPay ? guvenli('ışıltı', () => O.isiltiPay()) || 0 : 0; if (D.sevSon !== n) { if (D.sevSon) D.sev.animate && D.sev.animate([{ transform: 'scale(2.2) rotate(-30deg)' }, { transform: 'none' }], { duration: 700, easing: 'cubic-bezier(.3,1.5,.5,1)' }); D.sevSon = n; D.sevN.innerHTML = IKON.rakam(n, 'beyaz'); } D.xp.style.transform = 'scaleX(' + kis(pay, 0, 1).toFixed(3) + ')'; },
    devCubugu(pay, o) {
      kur(); if (pay == null) { if (DEV.acik && !DEV.son && DEV.hedef < .08) { DEV.hedef = 0; DEV.bek = 0; DEV.son = 1.5; D.dev.classList.add('altin'); cal('hazir'); } else if (!DEV.son) { DEV.acik = false; D.dev.classList.add('yok'); } return; } pay = kis(pay, 0, 1); o = o || {}; if (DEV.son) { if (pay < .5) return; DEV.son = 0; DEV.acik = false; }
      if (!DEV.acik) { DEV.acik = true; DEV.can = DEV.iz = 0; DEV.hedef = 0; DEV.evre = 0; D.dev.classList.remove('yok', 'altin'); }
      const ik = o.ikon && (o.ikon.nodeName ? o.ikon : String(o.ikon)); if (ik && ik !== DEV.ikon) { DEV.ikon = ik; const e = D.yuz.querySelector('.kyuz'); if (e) e.remove(); const c = ik.nodeName ? ik : IKON.ad(ik, 128); c.classList.add('kyuz'); D.yuz.insertBefore(c, D.yuz.lastChild); }
      if (pay < DEV.hedef - .001) { DEV.bek = .35; D.yuz.classList.remove('vur'); void D.yuz.offsetWidth; D.yuz.classList.add('vur'); } DEV.hedef = pay; const e = o.evre || (pay > .66 ? 1 : pay > .33 ? 2 : 3); if (e !== DEV.evre) { DEV.evre = e; D.dev.setAttribute('e', e); if (e > 1) { D.yuz.classList.remove('don', 'vur'); void D.yuz.offsetWidth; D.yuz.classList.add('don'); } }
    },
    esyaGeldi(e, o) { kur(); if (typeof e === 'string') e = window.ESYA && ESYA.liste && ESYA.liste[e] || { kod: e, nadir: 0, yuva: 'silah' }; if (e.e) e = e.e; if (!e || !e.kod) return; if (!(o && o.buyuk)) { zipla(); return; } if (kuyruk.length < 5) kuyruk.push([e, o]); },
    parlat(ad, sn) { kur(); const d = D[ad]; if (!d) return; clearTimeout(T[ad]); const e = d.querySelector('.ar-el'); if (sn === false || sn === 0) { d.classList.remove('parla'); if (e) e.remove(); return; } if (ad === 'canta') { zipla(); if (!sn) sn = 1.4; } d.classList.add('parla'); T[ad] = setTimeout(() => ARAYUZ.parlat(ad, false), (sn || 5) * 1000);
      /* gösteren el yalnız gerekince: çocuk 2,2 sn boyunca o düğmeye basmadıysa; basınca hemen kalkar */ if (!e && ad !== 'canta' && (GOS[ad] || 0) < 2) d.elBek = ZAMAN.gercekT + 2.2; },
    elBak() { for (const a of ['kilic', 'y1', 'y2', 'y3', 'iksir']) { const d = D[a]; if (!d) continue; if (d.classList.contains('bas') || !d.classList.contains('parla')) { if (d.elBek) d.elBek = d.classList.contains('parla') ? ZAMAN.gercekT + 2.2 : 0; const e = d.querySelector('.ar-el'); if (e) { e.remove(); d.elBek = 0; } } else if (d.elBek && ZAMAN.gercekT > d.elBek) { d.elBek = 0; GOS[a] = (GOS[a] || 0) + 1; el('ar-el', d).innerHTML = IKON.el(); } } },
    mola(b) {
      kur(); if (b === molaAcik) return; if (!D.mol) {
        D.mol = el('ar-mol', kok); const l = el('lev', D.mol); l.appendChild(IKON.ad('levha', 300)); const s = el('sira', l);
        dugme('', 'harita', s, () => { ARAYUZ.mola(false); if (window.OYUN && OYUN.evden) OYUN.evden(); else if (window.HARITA) HARITA.ac(); }).appendChild(IKON.dugme('harita', 140));
        dugme('buyuk', 'oynat', s, () => ARAYUZ.mola(false)).appendChild(IKON.dugme('oynat', 200, true)); D.ses = dugme('', 'ses', s, () => { if (window.SES && SES.acik) SES.acik(!SES.acik()); sesCiz(); }); sesCiz();
        /* bölüme baştan başla: iki dokunuş. İlkinde büyüyüp parlar ve el çıkar, ikincisinde başlar; dokunulmazsa kendiliğinden söner */
        D.bas = dugme('bastan', 'yeniden', l, () => { const t = performance.now(); if (!D.bas.sor) { D.bas.sor = t; D.bas.classList.add('sor'); T.bas = setTimeout(basSon, 4000); return; } if (t - D.bas.sor < 450) return; basSon(); ARAYUZ.mola(false); if (window.OYUN && OYUN.bastan) OYUN.bastan(); });
        D.ayar = dugme('ayarla', 'ayar', l, () => { if (window.AYAR_EKRAN && AYAR_EKRAN.ac) AYAR_EKRAN.ac(); }); D.ayar.appendChild(IKON.dugme('disli', 120)); D.bas.appendChild(IKON.dugme('yeniden', 120)); el('ar-el', D.bas).innerHTML = IKON.el();
      }
      basSon(); const bv = !!(window.BOLUM && BOLUM.simdi), av = !!(window.AYAR_EKRAN && AYAR_EKRAN.ac); D.bas.style.display = bv ? '' : 'none'; D.ayar.style.display = av ? '' : 'none'; D.mol.classList.toggle('tek', bv !== av);
      molaAcik = !!b; D.mol.classList.toggle('acik', molaAcik); kok.classList.toggle('gizli', !gorunur && !molaAcik); if (molaAcik) sesCiz(); if (KAYIP.durumu === 'mola' !== molaAcik) KAYIP.mola(molaAcik);
    },
    perde(renk, k, sn) {
      return new Promise(ok => { perdeKur(); const P = perde; if (P.ok) P.ok(); P.renk = new THREE.Color(renk || '#2a1450'); const c = P.renk.clone().convertLinearToSRGB(); P.r = c.r * 255; P.g = c.g * 255; P.b = c.b * 255; P.a = P.k; P.h = k ? 1 : 0; P.t = 0; P.sn = Math.max(.01, sn == null ? .6 : sn); P.c.style.display = 'block'; const bek = setTimeout(() => bit(), P.sn * 1000 + 1500); function bit() { if (P.ok !== bit) return; clearTimeout(bek); P.ok = null; P.k = P.h; perdeCiz(); ok(); } P.ok = bit; });
    },
    /* ekranda bu nokta sağ alttaki düğmelerin altında mı (yol arkadaşı oraya durmasın) */
    altinda(px, py) { if (!kok || !gorunur) return false; const n = YET.reduce((a, y) => a + (y && y.acik ? 1 : 0), 0), a = innerWidth * 1e4 + innerHeight + n / 8; if (a !== ALT.a) { const w = D.kilic.offsetWidth; ALT.a = a; ALT.ir = D.iksir.offsetWidth * .5 + 36; ALT.ix = D.iksir.offsetLeft + D.iksir.offsetWidth / 2; ALT.iy = D.iksir.offsetTop + D.iksir.offsetWidth / 2; ALT.x = D.kilic.offsetLeft + w / 2; ALT.y = D.kilic.offsetTop + w / 2; ALT.r = w / 2 + 20 + (n ? D.y1.offsetWidth + 24 : 0); } if (iksirVar) { const x = px - ALT.ix, y = py - ALT.iy; if (x * x + y * y < ALT.ir * ALT.ir) return true; } return (px - ALT.x) * (px - ALT.x) + (py - ALT.y) * (py - ALT.y) < ALT.r * ALT.r; },
    get torende() { return !!tor; }, get perdede() { return perde.k > .02; }, get kok() { return kok; }
  };
  function zipla() { D.canta.animate && D.canta.animate([{ transform: 'scale(1.25) rotate(-8deg)' }, { transform: 'scale(.95) rotate(5deg)' }, { transform: 'none' }], { duration: 380 }); yeniBak(); }
  function yeniBak() { if (window.ESYA && ESYA.yeniVar) D.canta.classList.toggle('nokta', !!guvenli('yeni', () => ESYA.yeniVar())); }
  function basSon() { clearTimeout(T.bas); if (D.bas) { D.bas.sor = 0; D.bas.classList.remove('sor'); } }
  function sesCiz() { const a = !window.SES || !SES.acik || SES.acik(); D.ses.innerHTML = ''; D.ses.appendChild(IKON.dugme(a ? 'ses' : 'sessiz', 140)); }
  /* ---------- perde: ortadan dışa (açılırken) ya da dıştan ortaya (kapanırken) yayılan boyalı sis; kenarında altın parıltı ---------- */
  const PW = 128, PH = 96, perde = { k: 0, h: 0, a: 0, t: 0, sn: 1, ok: null, c: null, r: 0, g: 0, b: 0 }; let alan = null;
  function perdeKur() {
    if (perde.c) return; const c = perde.c = document.createElement('canvas'); c.id = 'ar-perde'; c.width = PW; c.height = PH; document.body.appendChild(c); perde.x = c.getContext('2d'); perde.i = perde.x.createImageData(PW, PH); alan = new Float32Array(PW * PH); const r = MV.rasgele(5), N = []; for (let i = 0; i < 400; i++) N.push(r());
    const n = (x, y) => { const a = Math.floor(x), b = Math.floor(y), f = x - a, g = y - b, h = (i, j) => N[((i * 17 + j * 31) % 400 + 400) % 400], u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g); return MV.kar(MV.kar(h(a, b), h(a + 1, b), u), MV.kar(h(a, b + 1), h(a + 1, b + 1), u), v); };
    for (let y = 0; y < PH; y++) for (let x = 0; x < PW; x++) { const X = x / PW * 2 - 1, Y = y / PH * 2 - 1, u = Math.hypot(X, Y) / 1.415, a = Math.atan2(Y, X) + u * 2.4; alan[y * PW + x] = kis(u * .72 + .28 * (.6 * n(Math.cos(a) * 3 + 9, Math.sin(a) * 3 + 9 + u * 3) + .4 * n(x / 9, y / 9)), 0, 1); }
  }
  function perdeCiz() {
    const P = perde; if (!P.c) return; if (P.k <= .001) { P.c.style.display = 'none'; return; } if (P.c.style.display !== 'block') P.c.style.display = 'block'; const d = P.i.data, e = 1.12 - P.k * 1.24, n = PW * PH;
    for (let i = 0, j = 0; i < n; i++, j += 4) { const v = kis((alan[i] - e) / .10, 0, 1), s = kis(1 - Math.abs(v - .5) * 2, 0, 1) * (P.k < .999 ? 1 : 0), g = 1 - (1 - alan[i]) * .22; d[j] = P.r * g + (255 - P.r * g) * s * .8; d[j + 1] = P.g * g + (214 - P.g * g) * s * .8; d[j + 2] = P.b * g + (110 - P.b * g) * s * .7; d[j + 3] = P.k >= .999 ? 255 : v * 255; }
    P.x.putImageData(P.i, 0, 0);
  }
  /* ---------- her kare ---------- */
  function esyaKare(dt) {
    const E = esya; if (!E.e) {
      if (!kuyruk.length || !gorunur) return; const [e, o] = kuyruk.shift(); E.e = e; E.o = o; E.t = 0; E.gitti = false; const n = kis(e.nadir || 0, 0, 4), R = IKON.NADIR[n], k = E.el = el('ar-esya', kok), is = el('isin', k); let g = ''; for (let i = 0; i < 12; i++) g += (i ? ',' : '') + R[1] + 'dd ' + i * 30 + 'deg ' + (i * 30 + 13) + 'deg,' + R[0] + '66 ' + (i * 30 + 15) + 'deg ' + (i * 30 + 28) + 'deg'; is.style.background = 'conic-gradient(' + g + ')'; if (!n) is.style.opacity = .6;
      k.appendChild(IKON.ad('kart', 140)); const c = el('es', k); c.appendChild(IKON.esya(e.kod, 200)); E.sure = (n > 2 ? 1.5 : 1) * (kuyruk.length > 1 ? .7 : 1); return;
    }
    E.t += dt; if (!E.gitti && E.t > E.sure) {
      E.gitti = true; const t = window.ESYA && ESYA.takili ? guvenli('takılı', () => ESYA.takili(E.e.yuva)) : null, feza = E.o.hedef ? E.o.hedef === 'feza' : t && t.kod === E.e.kod; let x, y; if (feza && window.OYUNCU && window.KAMERA && KAMERA.ekran) { const p = KAMERA.ekran(OYUNCU.x, (OYUNCU.y || 0) + .9, OYUNCU.z); x = p.x; y = p.y; } else { const r = D.canta.getBoundingClientRect(); x = r.left + r.width / 2; y = r.top + r.height / 2; }
      const r = E.el.getBoundingClientRect(); E.feza = feza; E.el.classList.add('git'); E.el.style.animation = 'none'; void E.el.offsetWidth; E.el.style.transform = 'translate(' + (x - r.left - r.width / 2) + 'px,' + (y - r.top - r.height / 2) + 'px) scale(.16) rotate(20deg)'; E.el.style.opacity = .5;
    }
    if (E.t > E.sure + .44) { E.el.remove(); E.e = null; if (E.feza) guncelleSilah(); else zipla(); }
  }
  function herKare(dt) { if (kok) ARAYUZ.elBak();
    const P = perde; if (P.ok) { P.t += dt; const u = kis(P.t / P.sn, 0, 1); P.k = P.a + (P.h - P.a) * u * u * (3 - 2 * u); perdeCiz(); if (u >= 1) P.ok(); }
    if (!kok) return; if (xpBek > 0 && (xpBek -= dt) <= 0) ARAYUZ.seviye(); if (KAYIP.durumu !== 'mola') { esyaKare(dt); if (gorunur) yetKare(dt); }
    if (DEV.acik) { const e = DEV.can, i = DEV.iz; DEV.can = MV.yak(DEV.can, DEV.hedef, DEV.hedef > DEV.can ? 3 : 14, dt); if (DEV.bek > 0) DEV.bek -= dt; else DEV.iz = MV.yak(DEV.iz, DEV.can, 5, dt); if (DEV.iz < DEV.can) DEV.iz = DEV.can; if (DEV.son && (DEV.son -= dt) <= 0) { DEV.son = 0; DEV.acik = false; D.dev.classList.add('yok'); } if (Math.abs(e - DEV.can) > 2e-4 || Math.abs(i - DEV.iz) > 2e-4) { D.can.style.transform = 'scaleX(' + DEV.can.toFixed(4) + ')'; D.iz.style.transform = 'scaleX(' + DEV.iz.toFixed(4) + ')'; D.yuz.style.setProperty('--s', (DEV.can * .62).toFixed(2)); for (let i = 0; i < 3; i++) { const y = DEV.can < (2 - i) / 3 + .004, c = D.cent[i]; if (c.y !== y) { c.y = y; c.classList.toggle('yan', y); } } } }
    if (gorunur && window.GIRDI && GIRDI.tus && !GIRDI.dugmeBagla) for (const a of ['kilic', 'y1', 'y2', 'y3', 'iksir']) D[a].classList.toggle('bas', !!(GIRDI.tus[a] && GIRDI.tus[a].basili));
  }
  OLAY.on('durum', d => { d = d && d.d || d && d.durum || d; if (d === 'mola') { if (!molaAcik) ARAYUZ.mola(true); return; } if (molaAcik) ARAYUZ.mola(false); const a = /^(oyun|dev)$/.test(d); if (a || kok) ARAYUZ.goster(a); if (!a && kok && d !== 'canta') { ARAYUZ.devCubugu(null); if (d === 'harita' || d === 'giris') kuyruk.length = 0; } });
  OLAY.on('dusmanYenildi', () => { if (kok) xpBek = .1; }); OLAY.on('sinif', () => { if (kok) { guncelleSilah(); yetTazele(); } }); OLAY.on('yetenekAcildi', v => toren(v.i)); OLAY.on('yetenek', v => { if (kok) yetOyna(YET[v.i], 'ates', 650); });
  OLAY.on('yetenekHazir', v => { if (kok && gorunur && YET[v.i].acik) { yetOyna(YET[v.i], 'pit', 620); cal('hazir', { guc: v.i === 2 ? 1 : .7 }); } }); OLAY.on('yetenekBos', v => { if (kok) yetOyna(YET[v.i], 'boing', 520); });
  OLAY.on('takildi', () => { if (kok) guncelleSilah(); }); OLAY.on('seviye', v => ARAYUZ.seviye(v && v.n || (typeof v === 'number' ? v : null))); OLAY.on('dev', v => { if (v && (v.evre === 'bitiris' || v.evre === 'son')) ARAYUZ.devCubugu(null); });
  const sahnede = b => { if (kok) kok.classList.toggle('sahnede', b); }; OLAY.on('uyanis', v => sahnede(!(v && v.evre === 'bitti'))); OLAY.on('sahne', v => sahnede(!(v && v.evre === 'bitti'))); OLAY.on('durum', d => { d = d && d.durum || d; if (/^(oyun|harita|giris|canta)$/.test(d)) sahnede(false); });
  /* yükleme perdesinin altında bütün düğme ışıltıları, dolum halkaları, sis çubuğu ve tören bir kez boyanır: ilk kez dövüşte görününce ekran 100-200 ms takılmasın */
  async function isit() {
    kur(); const kare = n => new Promise(t => { const z = setTimeout(t, 60 * n); (function f(k) { if (!k) { clearTimeout(z); return t(); } requestAnimationFrame(() => f(k - 1)); })(n); }), ac = document.getElementById('acilis'), sak = ac ? ac.style.opacity : '', gz = kok.classList.contains('gizli'), dv = D.dev.classList.contains('yok');
    if (ac) ac.style.opacity = .999; kok.classList.remove('gizli'); kok.style.transition = 'none'; const Y = YET.map(y => [y.d, y.d.className]), g = el('', kok); g.innerHTML = '<div class="ar-tor" style="--r1:#ffd23a"><u></u><s></s></div><div class="ar-el">' + IKON.el() + '</div>'; const is = el('isin', el('ar-esya', g)); is.style.background = 'conic-gradient(#ffd23add 0deg 13deg,#ff9a2e66 15deg 28deg,#ffd23add 30deg)';
    const xp = kok.querySelector('.ar-xp i'), xpT = xp && xp.style.transform; if (xp) { xp.style.transition = 'none'; xp.style.transform = 'scaleX(.04)'; }
    for (const s of ['bekler yine', 'ates parla', 'pit bekler', 'boing bekler']) { for (const [d, c] of Y) { d.className = c.replace(/\byok\b/, '') + ' ' + s; d.style.setProperty('--p', .4); } D.kilic.classList.toggle('parla', s !== 'boing bekler'); D.iksir.classList.toggle('yok', s[0] === 'b'); D.canta.classList.toggle('nokta', s[0] !== 'b'); D.dev.className = 'ar-dev' + (s[0] === 'p' ? ' altin' : ''); D.yuz.classList.toggle('vur', s[0] === 'a'); D.cent[1].classList.toggle('yan', s[0] === 'a'); H.forEach(h => h.classList.toggle(s[0] === 'a' ? 'git' : 'at', true)); await kare(4); }
    if (window.GANIMET && GANIMET.kartIsit) await GANIMET.kartIsit(kare).catch(e => MV.hata(e, 'kart ısıtma')); if (xp) { xp.style.transform = 'scaleX(.35)'; await kare(3); xp.style.transform = xpT; void xp.offsetWidth; xp.style.transition = ''; }
    for (const [d, c] of Y) d.className = c; YET.forEach(y => { y.p = -1; y.hazir = null; }); D.kilic.classList.remove('parla'); D.canta.classList.remove('nokta'); D.iksir.classList.add('yok'); iksirVar = false; D.dev.className = 'ar-dev' + (dv ? ' yok' : ''); D.yuz.classList.remove('vur'); D.cent[1].classList.remove('yan'); D.cent[1].y = undefined; H.forEach(h => h.classList.remove('git', 'at')); g.remove(); kok.classList.toggle('gizli', gz); kok.style.transition = ''; if (ac) ac.style.opacity = sak; iksirBak();
  }
  KAYIP.sistem('arayuz', { sira: 80, herKare }); if (MV.hazirlik) MV.hazirlik.push(async () => { await MV.nefes(); kur(); /* açılış töreninin resimleri dövüşte çizilmesin */ const L = window.SINIF && SINIF.liste && SINIF.liste[SINIF.simdi()]; for (const k of L && L.yetenek || []) { await MV.nefes(0); guvenli('yetenek resmi', () => { IKON.yetenekZemin(k, 136); IKON.yetenek(k, 110, true); }); await MV.nefes(0); guvenli('yetenek resmi', () => IKON.yetenek(k, 256)); }  await isit().catch(e => MV.hata(e, 'arayüz ısıtma')); });
})();
/* ================= DERS: ilk karşılaşma öğretmeni (çocuk denetimi) =================
   Kural: aynı anda TEK ders; söz ve gösteren el AYNI ANDA; ders sırasında düşman saldırmaz ya da zaman ağırlaşır; çocuk 6 sn yapmazsa söz yinelenir, el büyür; yapınca parıltı ve biter.
   DERS.ver({ad, soz, ok:()=>bool, yer:()=>{x,z,y?,r?}, tur:'vur'|'yuru', hedef:()=>{x,z}, dugme:'kilic'|'y1'|'y2'|'y3'|'iksir'|'canta', halka:r, bekle:true, sn:en çok, hak:kaç kez gösterilsin}) → true: başladı
   DERS.mesgul · DERS.biliyor(ad) · DERS.bitir() · DERS.bilgi(). Öğrenilen KAYIT ders['og_<ad>']'de. &atla'da kapalı (&ders açar). Düşman dersleri burada (TUR), bölüm dosyaları yalnız ortam öğesini DERS.ver ile verir. */
(function () {
  'use strict';
  const hyp = Math.hypot, B = KAYIP.bayrak || {}, kapali = !!B.atla && !B.ders, V = { x: 0, y: 0, z: 0 };
  /* kac: uyarı anında zaman ağırlaşır, el Feza'dan güvenli yana kayar · vur: el düşmanı gösterir, düşmanlar bekler · an: şu durumda başlat */
  const TUR = { kozalak: 'kac', fenercik: 'kac', mantik: 'kac', yaprakcin: 'kac', salyan: 'vur', baloncu: 'vur', kiskac: 'arka', balonbalik: 'sis', cekir: 'kac', samancik: 'vur', davulcu: 'vur', cincin: 'kac', tasbebek: 'vur', takir2: 'vur', yarasacik: 'kac', paten: 'kac', kardan: 'kac', kostebek: 'kac',
    simsekcik: 'kac', ufuruk: 'kac', koyun: 'vur', ucurtmacik: 'vur', kitapcik: 'kac', murekkep: 'vur', kart: 'vur', supurge: 'kac', yumurtacik: 'vur', semender: 'kac', yavruejder: 'mermi', firinkap: 'kac', korcuk: 'vur', tuycuk: 'kac', aynakus: 'vur', papagan: 'kac', yildizcik: 'kac', ruyacik: 'vur' };
  let A = null, bek = 0, basX = null, basZ = 0, vurSay = 0, tutSn = 0, hata = 0, dusukT = 0, sonV = null, kapiOldu = false, esyaVar = false, top = null, gor = {}, bol = null; const sonGos = {};
  let geriSay = 0;
  const og = a => { try { const D = KAYIT.oku().ders; return D['og_' + a] || (D['gs_' + a] || 0) >= 3 || 0; } catch (e) { return gor['og_' + a] || 0; } }, yazOg = a => { gor['og_' + a] = 1; try { KAYIT.oku().ders['og_' + a] = 1; KAYIT.yaz(); } catch (e) { } };
  /* öğrenilen ders susar: gs_ gösterim (en çok 3), sz_ söz (en çok 3), dg_ çocuğun kendiliğinden doğru yapışı (2 kez = biliyor) */
  const arti = (a, n) => { try { const D = KAYIT.oku().ders; D[a] = Math.max(0, (D[a] || 0) + (n || 1)); KAYIT.yaz(); return D[a]; } catch (e) { return 0; } }, dogru = a => { if (!og(a) && arti('dg_' + a) >= 2) yazOg(a); };
  let iksirN = -1, tutH = false; const ilk = () => { for (const a in TUR) if (og(a)) return false; return true; };   // daha hiçbir yaramazı tanımıyor
  const calan = () => window.ANLATICI && (ANLATICI.calan || ANLATICI.sirada), konusuyor = () => !!calan();
  const soyle = (k, yine) => { if (!k || !window.ANLATICI) return 0; try { if ((KAYIT.oku().ders['sz_' + k] || 0) >= 3) return 0; const s = /_ders$/.test(k) || k === 'vur_tut' ? ANLATICI.dikkat(k, { yine: !!yine }) || !yine && ANLATICI.soyle(k) : ANLATICI.soyle(k, { oncelik: 2 }); if (s) arti('sz_' + k); return ANLATICI.sure ? ANLATICI.sure(k) : 0; } catch (e) { MV.hata(e, 'ders.soz'); return 0; } };
  const yakinVar = r => { const L = window.DUSMAN && DUSMAN.canli || []; for (const d of L) if (hyp(d.x - OYUNCU.x, d.z - OYUNCU.z) < r) return d; return null; };
  /* yol arkadaşı dersin yaratığını sersemletip dersi bozmasın */
  function yoldasDur() { const y = window.YOLDAS && YOLDAS.simdi; if (y) { if (y.vurT < .5) y.vurT = .5; if (y.ozelT < .8) y.ozelT = .8; } }
  function beklet(haric) { yoldasDur(); const L = window.DUSMAN && DUSMAN.canli || []; for (const d of L) if (d !== haric && d.kosT < .35) d.kosT = .35; }
  /* düğmenin üstündeki el */
  function dugmeEl(ad, tut) { const k = ARAYUZ.kok, d = k && k.querySelector('.ar-' + ad); if (!d) return null; const e = document.createElement('div'); e.className = 'dr-el' + (tut ? ' tut' : ''); e.innerHTML = '<b></b>' + IKON.el(); d.appendChild(e); d.classList.add('parla'); return { guc(n) { e.classList.toggle('guclu', n > 0); }, bitir() { e.remove(); d.classList.remove('parla'); } }; }
  /* sol alttaki silik yürüme topu ve onu iten el; yön: gidilecek yer */
  function topEl() {
    if (!top) { top = document.createElement('div'); top.className = 'dr-top'; top.innerHTML = '<u></u><i></i><div class="dr-tel">' + IKON.el() + '</div><div class="dr-tus"><kbd></kbd><kbd></kbd><kbd></kbd><kbd></kbd></div>'; }
    /* fare ve klavyeyle oynayana parmak değil, yürüme tuşları gösterilir */
    const pc = !!(window.AYAR && !AYAR.tablet && window.GIRDI && GIRDI.tusAdi && !(window.KOL && KOL.son === 'kol')); top.classList.toggle('klavye', pc); if (pc) ['ust', 'sol', 'alt', 'sag'].forEach((a, i) => { top.querySelectorAll('kbd')[i].textContent = GIRDI.tusAdi(AYAR.oku('tus.' + a)) || ''; }); ARAYUZ.kok.appendChild(top);
    const yon = () => { const h = window.BOLUM && BOLUM.hedef && BOLUM.hedef(); if (h) { const u = hyp(h.x - OYUNCU.x, h.z - OYUNCU.z) || 1; top.style.setProperty('--dx', (h.x - OYUNCU.x) / u); top.style.setProperty('--dy', (h.z - OYUNCU.z) / u); } }; yon();
    return { guc(n) { top.classList.toggle('guclu', n > 0); }, bitir() { top.remove(); top.classList.remove('guclu'); } };
  }
  function elKoy() { // dünyadaki el: yüzleri örtmesin diye hedefin sağ altına konur
    const o = A.o, y = o.yer && o.yer(); if (!y) return; const r = y.r || .5, yuru = o.tur === 'yuru';
    if (!A.el && window.ISARET) A.el = ISARET.el(y.x, y.z, { tur: o.tur || 'vur', hedef: yuru ? { x: 0, z: 0 } : null, boy: .62 });
    if (A.el) { if (yuru) { const h = o.hedef(), dx = h.x - y.x, dz = h.z - y.z, u = hyp(dx, dz) || 1, b = Math.min(.9 + (dz < 0 ? 1.2 * -dz / u : 0), u * .7), ek = dz < 0 && Math.abs(dx) < .8 * u ? .55 : 0; A.el.x = y.x + dx / u * b + ek; A.el.z = y.z + dz / u * b; A.el.hedef.x = h.x + ek; A.el.hedef.z = h.z + (u < 1.4 ? .6 : 0); } else { A.yan = Math.abs(OYUNCU.x - y.x) < .35 && A.yan ? A.yan : OYUNCU.x > y.x ? -1 : 1; if (y === OYUNCU) A.yan = 1; A.el.x = y.x + r * (A.yan > 0 ? .75 : -1.25); A.el.z = y.z + r * .55; if (y.y !== undefined) A.el.y = y.y; } A.el.boy = .62 + .2 * Math.min(2, A.kez); }
    if (o.halka) { const h = yuru ? o.hedef() : y; if (!A.is) A.is = ISARET.goster({ tur: 'halka', x: h.x, z: h.z, r: o.halka, en: .2, anlam: 'git' }); A.is.x = h.x; A.is.z = h.z; }
  }
  function ver(o) {
    if (kapali || A || !o || og(o.ad) || (gor[o.ad] || 0) >= (o.hak || 3) || !/^(oyun|dev)$/.test(KAYIP.durumu)) return false; gor[o.ad] = (gor[o.ad] || 0) + 1; sonGos[o.ad] = ZAMAN.gercekT; arti('gs_' + o.ad);
    A = { o, t: 0, kez: 0, tk: 0, el: null, is: null, d: null }; const s = o.sozVar ? 0 : soyle(o.soz, gor[o.ad] > 1); A.kez = gor[o.ad] - 1; A.sozSn = s; if (o.dugme) { A.d = o.dugme === 'top' ? topEl() : dugmeEl(o.dugme, o.tut); if (A.d && A.kez) A.d.guc(A.kez); } elKoy(); return true;
  }
  function bitir(ok) {
    const a = A; if (!a) return; A = null; if (!ok && a.t < 1) arti('gs_' + a.o.ad, -1); bek = .8; if (a.el) a.el.bitir(); if (a.is) a.is.bitir(true); if (a.d) a.d.bitir(); if (ok) { yazOg(a.o.ad); V.x = OYUNCU.x; V.y = OYUNCU.y + 1.9; V.z = OYUNCU.z; try { if (window.EFEKT) EFEKT.kivilcim(V, { boy: .6, n: 8, renk: '#ffd23a' }); if (window.SES) SES.cal('seviye', { guc: .3 }); } catch (e) { } }
    if (ok && window.ANLATICI && ANLATICI.dersBitti) ANLATICI.dersBitti(); if (a.o.son) a.o.son(ok);
  }
  function adim(dt) {
    const a = A, o = a.o; a.t += dt; a.tk += dt; let ok = false; try { ok = o.ok(); } catch (e) { MV.hata(e, 'ders ' + o.ad); ok = true; } if (ok) return bitir(true); if (o.iptal && o.iptal()) return bitir(false); if (a.t > (o.sn || 24)) return bitir(false);
    if (o.bekle && a.t < 14) beklet(); else if (o.yavas) yoldasDur(); 
    if (a.tk > 6) { a.tk = 0; a.kez++; if (a.kez < 2) soyle(o.soz, true); if (a.d) a.d.guc(a.kez); } elKoy();
  }
  /* güvenli yer: işaretin en kısa dışı; işarette değilse saldırana dik yan */
  const G = { x: 0, z: 0 };
  function guvenli(d) { const O = OYUNCU, h = ISARET.tehlike && ISARET.tehlike(O.x, O.z, .5); let x, z; if (h) { x = h.x; z = h.z; } else { const u = hyp(O.x - d.x, O.z - d.z) || 1; x = (O.z - d.z) / u; z = -(O.x - d.x) / u; } const D = window.DUNYA; if (D && D.mesafe && D.mesafe(O.x + x * 2.4, O.z + z * 2.4) < .3 && D.mesafe(O.x - x * 2.4, O.z - z * 2.4) > .3) { x = -x; z = -z; } G.dx = x; G.dz = z; }
  function kacDers(d, ad, soz) {
    guvenli(d); let oldu = false; const v0 = OYUNCU.vurulma, x0 = OYUNCU.x, z0 = OYUNCU.z;
    return ver({ ad, soz, tur: 'yuru', hak: 4, sn: 9, halka: .8, yer: () => OYUNCU, hedef: () => { G.x = x0 + G.dx * 2.6; G.z = z0 + G.dz * 2.6; return G; }, yavas: a => d.durum === 'uyari' ? Math.max(.16, Math.min(.5, d.uyariSn * (1 - d.p) / Math.max(.3, (a.sozSn || 2.6) + .5 - a.t))) : d.durum === 'saldiri' ? .55 : 0,
      ok: () => { if (d.durum === 'saldiri') oldu = true; return oldu && OYUNCU.vurulma === v0 && d.durum !== 'saldiri'; }, iptal: () => OYUNCU.vurulma > v0 || !oldu && d.durum !== 'uyari' && d.durum !== 'saldiri', son: ok => { if (ok && d.durum === 'acik' && !og('acik') && d.can > 0) { bek = 0; const c = d.can; ver({ ad: 'acik', soz: 'acik_ders', hak: 3, sn: 5, yer: () => d, bekle: true, yavas: () => d.durum === 'acik' ? .4 : 0, ok: () => d.can < c || d.can <= 0, iptal: () => d.durum !== 'acik' }); } } });
  }
  const PV = new THREE.Vector3(), PY = { x: 0, z: 0, r: .3 }; function puskul(d) { const p = d.kk && d.kk.p, k = p && (p.puskul || p.pus || p.puskul1); if (!k) return d; k.getWorldPosition(PV); PY.x = PV.x; PY.z = PV.z; return PY; }
  function dusmanDers() {
    const L = window.DUSMAN && DUSMAN.canli || []; let hd = null, en = 9;
    for (const d of L) { const t = TUR[d.tur]; if (d.seckin && !og('seckin') && d.durum !== 'dogus' && !konusuyor() && hyp(d.x - OYUNCU.x, d.z - OYUNCU.z) < 7) { const c = d.can; return ver({ ad: 'seckin', soz: 'seckin1', hak: 1, sn: 5, bekle: true, yer: () => d, ok: () => d.can < c }); } if (!t || d.seckin || d.altin || og(d.tur) || (gor[d.tur] || 0) >= 4) continue; const u = hyp(d.x - OYUNCU.x, d.z - OYUNCU.z); if (u < en) { en = u; hd = d; } }
    if (!hd) { // bildiği düşmana iki kez üst üste yakalanan çocuğa genel hatırlatma
      if (hata >= 2 && !konusuyor()) for (const d of L) if (d.durum === 'uyari' && d.p < .4 && ISARET.tehlike(OYUNCU.x, OYUNCU.z, .3)) { hata = 0; return kacDers(d, 'kac', 'kac_ders'); } return; }
    const d = hd, t = TUR[d.tur], soz = d.tur + '_ders'; if (d.durum === 'dogus' || d.durum === 'yenildi') return true;
    if (konusuyor()) { beklet(); return true; }                                           // önceki söz bitsin; o ana dek kimse saldırmaz
    if (sonGos[d.tur] > ZAMAN.gercekT - 6.6 && gor[d.tur]) { beklet(); return true; }
    if (t === 'kac') { beklet(d); if (d.durum === 'uyari' && d.p < .35) kacDers(d, d.tur, soz); return true; }
    if (t === 'mermi') { beklet(d); if (d.durum === 'uyari' && d.p < .35) { const g0 = geriSay, m0 = OYUNCU.vurulma; ver({ ad: d.tur, soz, dugme: 'kilic', hak: 4, sn: 9, yavas: a => d.durum === 'uyari' ? Math.max(.16, Math.min(.5, d.uyariSn * (1 - d.p) / Math.max(.3, (a.sozSn || 2.6) + .3 - a.t))) : .4, ok: () => geriSay > g0, iptal: () => OYUNCU.vurulma > m0 || d.can <= 0 || d.durum === 'gez' || d.durum === 'sersem' }); } return true; }
    if (t === 'sis' || t === 'arka') { // yalnız doğru an gelince: balık şişince, kıskaç kapanınca
      beklet(d); const uygun = t === 'sis' ? d.durum === 'uyari' : /^(gez|uyari|saldiri|acik)$/.test(d.durum), f1 = d._fz || 0, c1 = d.can; if (uygun && KAMERA.gorunur(d.x, d.z, -.7)) ver({ ad: d.tur, soz, hak: 4, sn: 9, bekle: t === 'arka', yer: t === 'arka' ? () => { V.x = d.x - Math.sin(d.yon) * 1.1; V.z = d.z - Math.cos(d.yon) * 1.1; V.r = .2; V.y = undefined; return V; } : () => d, yavas: a => t === 'arka' ? (a.t < 2.5 ? .4 : 0) : d.durum === 'gez' ? 0 : Math.max(.16, Math.min(.5, d.uyariSn * (1 - d.p) / Math.max(.3, (a.sozSn || 2.6) + 1.6 - a.t))), ok: () => (d._fz || 0) > f1 && d.can < c1, iptal: () => d.can <= 0 || t === 'sis' && d.durum === 'gez' }); return true; }
    if (en > 6.5 || window.KAMERA && !KAMERA.gorunur(d.x, d.z, -.7)) return true; const c = d.can, f0 = d._fz || 0; ver({ ad: d.tur, soz, hak: 3, sn: 14, bekle: true, yer: d.tur === 'ucurtmacik' ? () => puskul(d) : () => d, ok: () => (d._fz || 0) > f0 && d.can < c, iptal: () => d.can <= 0 });
  }
  const kartVar = () => { const k = document.getElementById('tak'); return !!k && k.classList.contains('acik') && !/ (git|kac)/.test(k.className); };
  function bak(dt) {
    const b = window.BOLUM && BOLUM.simdi, O = OYUNCU; if (!b || !b.hazir || !O.k || ARAYUZ.perdede) return; if (bol !== b) { bol = b; basX = O.x; basZ = O.z; kapiOldu = false; dusukT = 0; hata = 0; for (const k in gor) if (!/^og_/.test(k)) gor[k] = 0; }
    if (O.durum === 'dusuk' || O.durum === 'sahne') { if (A) bitir(false); return; } if (O.vurus && O.vurus !== sonV) { sonV = O.vurus; vurSay++; } const T = GIRDI.tus; tutSn = Math.max(tutSn, T.kilic.basili ? T.kilic.t : 0);
    { const u = T.kilic.basili && T.kilic.t > .7; if (u && !tutH) dogru('tut'); tutH = u; if (O.iksir < iksirN) dogru('iksir'); iksirN = O.iksir; }
    if (window.DEV && DEV.simdi && /^(bitiris|son|uyanis)$/.test(DEV.simdi.durum)) { if (A) bitir(false); return; } if (A) return adim(dt); if (yetAcildi) { if (ARAYUZ.torende) return beklet(); if (yetDers()) return; if (yetAcildi) return; } if (kartVar()) { if (b.evre === 'savas') beklet(); return; } if ((bek -= dt) > 0) { if (b.evre === 'savas' && ilk()) beklet(); return; }
    if (!og('yuru')) { if (hyp(O.x - basX, O.z - basZ) > 1.5) yazOg('yuru'); else if (b.t > .5 && !konusuyor()) return ver({ ad: 'yuru', soz: 'yuru_ders', dugme: 'top', sn: 60, ok: () => hyp(O.x - basX, O.z - basZ) > 1.5 }); return; }
    if (!og('vur')) { if (konusuyor()) return beklet(); const v0 = vurSay; let c = null, en = 5.5; if (b.evre !== 'savas') for (const v of SAVAS.varliklar) if (v.takim === 'nesne' && v.can > 0 && !v.gizli && v.tur !== 'sandik') { const u = hyp(v.x - O.x, v.z - O.z); if (u < en) { en = u; c = v; } } if (!c) c = yakinVar(5); if (!c && b.evre !== 'savas') return;
      const is = c && ISARET.goster({ tur: 'halka', x: c.x, z: c.z, r: (c.r || .5) + .45, en: .18, anlam: 'git' }); return ver({ ad: 'vur', soz: 'vur_ders', dugme: 'kilic', bekle: true, sn: 60, ok: () => vurSay > v0, son: () => { if (is) is.bitir(true); } }) || is && is.bitir(true); }
    if (b.evre === 'dev') { if (O.can <= 2 && O.iksir > 0 && !og('iksir') && !konusuyor() && DEV.simdi && DEV.simdi.durum === 'gez') iksirDers(); return; }
    if (O.can <= 2 && O.iksir > 0 && !og('iksir')) { if (konusuyor()) return beklet(); return iksirDers(); }
    if (b.evre === 'savas') {
if (yakinVar(5) && (vurSay > 4 || yetAcildi) && yetDers()) return;
      if (dusmanDers()) return; if (A || konusuyor()) return;
      if (!og('tut') && b.dalgaNo > 1 && vurSay > 7 && tutSn < .7 && yakinVar(3)) { tutSn = 0; return ver({ ad: 'tut', soz: 'vur_tut', dugme: 'kilic', tut: true, bekle: true, hak: 2, sn: 11, ok: () => tutSn > .7 }); } return;
    }
    if (b.evre !== 'gez' || konusuyor()) return;
    for (const s of b.sandiklar || []) if (s && !s.acik && !og('sandik') && hyp(s.x - O.x, s.z - O.z) < 5.5) return ver({ ad: 'sandik', soz: 'sandik1', hak: 2, sn: 14, halka: 1.1, yer: () => s, ok: () => s.acik, iptal: () => b.evre !== 'gez' || hyp(s.x - O.x, s.z - O.z) > 8 });
    if (!og('gizli')) for (const v of SAVAS.varliklar) if (v.tur === 'duvar' && v.can > 0 && hyp(v.x - O.x, v.z - O.z) < 5) { const c = v.can; return ver({ ad: 'gizli', soz: 'gizli_ders', hak: 2, sn: 14, halka: 1.1, yer: () => v, ok: () => v.can < c, iptal: () => b.evre !== 'gez' || hyp(v.x - O.x, v.z - O.z) > 8 }); }
    if (esyaVar && !og('canta') && window.ESYA && ESYA.yeniVar && ESYA.yeniVar()) return ver({ ad: 'canta', soz: 'canta_ders', dugme: 'canta', hak: 2, sn: 13, ok: () => KAYIP.durumu === 'canta' || !!gor.cantaAcildi, iptal: () => b.evre !== 'gez' });
    if (kapiOldu && !og('kapi')) { const h = BOLUM.hedef(), a0 = O.x, a1 = O.z; if (h) return ver({ ad: 'kapi', soz: 'kapi1', tur: 'yuru', hak: 1, sn: 7, yer: () => O, hedef: () => { const p = DUNYA.yol ? DUNYA.yol(O.x, O.z, h.x, h.z) || h : h, u = hyp(p.x - O.x, p.z - O.z) || 1; G.x = O.x + (p.x - O.x) / u * 2.6; G.z = O.z + (p.z - O.z) / u * 2.6; return G; }, ok: () => hyp(O.x - a0, O.z - a1) > 4 }); }
  }
  /* yetenek dersi: her yeteneğin ilk kez kullanılışı. Açılış töreninde söz anlatıcıdan gelir, el törenden hemen sonra çıkar */
  let yetT = 0, yetAcildi = 0; const yetKul = {};
  function yetDers() {
    if (!window.SINIF || ARAYUZ.torende || ZAMAN.gercekT < yetT) return false; const L = SINIF.liste[SINIF.simdi()].yetenek;
    for (const i of yetAcildi ? [yetAcildi - 1, 0, 1, 2] : [0, 1, 2]) { const kod = L[i]; if (og(kod) || (gor[kod] || 0) >= 3 || !SINIF.durum(i).hazir) continue; const acilis = yetAcildi === i + 1; if (!acilis && konusuyor()) { beklet(); return true; } yetAcildi = 0; const n0 = yetKul[kod] || 0;
      if (ver({ ad: kod, soz: 'yet_' + kod, sozVar: acilis, dugme: 'y' + (i + 1), bekle: true, sn: 16, ok: () => (yetKul[kod] || 0) > n0, iptal: () => SINIF.liste[SINIF.simdi()].yetenek[i] !== kod })) { yetT = ZAMAN.gercekT + 30; return true; } } return false;
  }
  OLAY.on('yetenek', v => { if (v && v.kod) { yetKul[v.kod] = (yetKul[v.kod] || 0) + 1; if (!v.yeniden) dogru(v.kod); } }); OLAY.on('yetenekAcildi', v => { if (kapali) return; if (A) bitir(false); yetAcildi = v.i + 1; yetT = 0; bek = 0; });
  /* söz sırası dolu olsa da kaybolmayan küçük haberler: uygun an gelene dek (12 sn) yeniden denenir; ömür boyu en çok `kez` */
  const HB = []; function haber(k, kez) { if (kapali || HB.some(h => h.k === k)) return; let n = 0; try { n = KAYIT.oku().ders['sz_' + k] || 0; } catch (e) { } if (n < kez) HB.push({ k, t: 0, d: .5 }); }
  KAYIP.sistem('dersHaber', { sira: 83, herKare(dt) { const h = HB[0]; if (!h || !/^(oyun|dev|canta)$/.test(KAYIP.durumu)) return; h.t += dt; if ((h.d -= dt) > 0) return; h.d = .4; if (window.ANLATICI && !konusuyor() && ANLATICI.soyle(h.k, { oncelik: 2 })) { arti('sz_' + h.k); HB.shift(); } else if (h.t > 45) HB.shift(); }, sifirla() { HB.length = 0; } });
  OLAY.on('buyudu', () => haber('toz1', 3));
  function iksirDers() { const O = OYUNCU, c = O.can; return ver({ ad: 'iksir', soz: 'iksir_ders', dugme: 'iksir', bekle: true, sn: 14, yavas: a => a.t < 8 ? .4 : 0, ok: () => O.can > c || O.iksir < 1, iptal: () => O.can <= 0 }); }
  OLAY.on('vurus', q => { const v = q && q.v, o = q && q.o; if (v && o && !o.yoldas && o.kaynak === OYUNCU) v._fz = (v._fz || 0) + 1; });   // yol arkadaşının vuruşu öğrenme sayılmaz
  OLAY.on('geriVurus', () => { geriSay++; });
  OLAY.on('ganimet', v => { if (v && v.yeni) esyaVar = true; }); OLAY.on('alan', v => { if (v && v.evre === 'bitti') kapiOldu = true; }); OLAY.on('fener', () => { if (!kapali && window.ANLATICI) ANLATICI.soyle('fener1', { oncelik: 1 }); });
  OLAY.on('oyuncuVuruldu', () => { hata++; }); OLAY.on('durum', d => { d = d && d.durum || d; if (d === 'canta' && !kapali) dogru('canta'); if (d === 'canta' && A && A.o.ad === 'canta') { gor.cantaAcildi = 1; bitir(true); } else if (A && !/^(oyun|dev|mola|canta)$/.test(d)) bitir(false); });
  window.DERS = { ver(o) { if (kapali || og(o.ad)) return false; if (A) return false; if (kartVar() || konusuyor()) { if (o.bekle) beklet(); return false; } const y = o.yer && o.yer(); if (y && window.KAMERA && KAMERA.gorunur && !KAMERA.gorunur(y.x, y.z, -.9)) return false; return ver(o); }, biliyor: a => !!og(a), bitir: () => bitir(false), get mesgul() { return !!A; }, get acik() { return !kapali; }, bilgi: () => ({ ders: A && A.o.ad, kez: A && A.kez, t: A && +A.t.toFixed(1) }) };
  KAYIP.sistem('ders', { sira: 82, herKare(dt) { if (kapali || !/^(oyun|dev)$/.test(KAYIP.durumu)) return; try { bak(dt); } catch (e) { MV.hata(e, 'ders'); if (A) bitir(false); } }, sifirla() { if (A) bitir(false); } });
})();
