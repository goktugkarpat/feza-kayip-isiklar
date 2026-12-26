/* Ayar ekranı (ebeveyn için, sade Türkçe yazılı). Sahibi: ayar. Görünüş ayar.css'te.
   AYAR_EKRAN.ac() · .kapat() · .acik · .disliSvg() (gece mavisi madalyonda altın dişli, giriş düğmesi de bunu kullanır)
   Açıkken: oyundaysa mola, zaten moladaysa öyle kalır; dokunma ve tuşlar arkaya geçmez. Kapanınca kaldığı duruma döner. Olay: 'ayarEkran' {acik}.
   Bütün değerler AYAR'dan okunur ve anında AYAR.yaz ile yazılır. AYAR.tablet ise klavye/fare bölümü hiç kurulmaz. */
(function () {
  'use strict';
  const SECIM = {
    grafik: [['oto', 'Otomatik', 'Oyun, cihaza göre kendisi ayarlar.'], ['dusuk', 'Düşük', 'En akıcısı. Eski ya da yavaş bilgisayar için.'], ['orta', 'Orta', 'Güzellik ve akıcılık dengeli.'], ['yuksek', 'Yüksek', 'En güzel görüntü. Güçlü ekran kartı ister.']],
    kareSinir: [['60', '60'], ['120', '120'], ['limitsiz', 'Limitsiz']],
    zorluk: [['normal', 'Normal', 'Feza için'], ['zor', 'Zor', 'Büyükler için'], ['cokzor', 'Çok Zor', 'Pro büyükler için']]
  };
  const SES_ = [['ses.ana', 'Genel'], ['ses.muzik', 'Müzik'], ['ses.efekt', 'Efektler'], ['ses.anlatici', 'Anlatıcı']];
  const TUS = [['Yürüme', [['ust', 'Yukarı'], ['alt', 'Aşağı'], ['sol', 'Sola'], ['sag', 'Sağa']]], ['Kılıç ve yetenekler', [['kilic', 'Kılıç'], ['y1', 'Ejder Hamlesi'], ['y2', 'Kılıç Kasırgası'], ['y3', 'Dağ Atlayışı']]], ['Öteki', [['yuru', 'İmlece yürü'], ['iksir', 'İksir'], ['canta', 'Çanta'], ['mola', 'Mola'], ['fps', 'Kare hızını göster']]]];
  const ADI = {}; TUS.forEach(g => g[1].forEach(t => { ADI['tus.' + t[0]] = t[1]; }));

  /* ---------- tuş adları ---------- */
  const tusAdi = k => window.GIRDI && GIRDI.tusAdi ? GIRDI.tusAdi(k) : k.replace(/^Key|^Digit/, '');   // oyun içi ipuçlarıyla aynı yazı
  /* tarayıcının ve bilgisayarın kendi tuşları alınmaz */
  const YASAK = /^(F\d+|Meta.*|OS.*|ContextMenu|CapsLock|NumLock|ScrollLock|PrintScreen|Pause|Audio.*|Media.*|Browser.*|Launch.*|Lang\d|Power|Sleep|WakeUp|Fn.*|Unidentified|)$/;

  /* ---------- çizimler ---------- */
  let no = 0; const sar = (ic, vb) => `<svg viewBox="${vb || '0 0 48 48'}" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ic}</svg>`;
  const disYol = (r1, r2, n) => { let s = ''; for (let i = 0; i < n; i++) for (const [a, r] of [[-.30, r1], [-.19, r2], [.19, r2], [.30, r1]]) { const q = (i + a) / n * Math.PI * 2 - Math.PI / 2; s += (s ? 'L' : 'M') + (Math.cos(q) * r).toFixed(1) + ' ' + (Math.sin(q) * r).toFixed(1); } return s + 'Z'; };
  const disliSvg = () => { const i = 'ayD' + (++no); return `<svg viewBox="-54 -54 108 108" aria-hidden="true"><defs><linearGradient id="${i}" x1=".2" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="#fff2b4"/><stop offset=".5" stop-color="#f6c653"/><stop offset="1" stop-color="#cf8428"/></linearGradient><radialGradient id="${i}z" cx=".42" cy=".3" r=".85"><stop offset="0" stop-color="#4a4aa6"/><stop offset="1" stop-color="#1b1b56"/></radialGradient></defs><circle r="50" fill="#1a1440"/><circle r="46.5" fill="url(#${i})"/><circle r="41" fill="#1a1440"/><circle r="39" fill="url(#${i}z)"/><path fill-rule="evenodd" d="${disYol(19.5, 28, 8)}M9 0A9 9 0 1 0-9 0A9 9 0 1 0 9 0Z" fill="url(#${i})" stroke="#1a1440" stroke-width="7" stroke-linejoin="round" paint-order="stroke"/></svg>`; };
  const R = {
    grafik: sar('<rect x="6" y="9" width="36" height="25" rx="4"/><path d="M18 41H30M24 34V41M11 28L19 20L25 26L30 21L37 28"/>'),
    ses: sar('<path d="M7 19V29H14L24 37V11L14 19ZM31 18Q35 24 31 30M36 12Q44 24 36 36"/>'),
    zorluk: sar('<path d="M24 5L40 11V23Q40 36 24 43Q8 36 8 23V11Z"/><path d="M24 15L26.6 20.6L32.6 21.3L28.2 25.5L29.3 31.5L24 28.5L18.7 31.5L19.8 25.5L15.4 21.3L21.4 20.6Z" fill="currentColor" stroke-width="1.4"/>'),
    klavye: sar('<rect x="4" y="13" width="40" height="23" rx="4"/><path d="M11 21H12M18 21H19M25 21H26M32 21H33M37 21H37.5M15 29H33"/>'),
    normal: sar('<path d="M24 4Q27 21 44 24Q27 27 24 44Q21 27 4 24Q21 21 24 4Z" fill="currentColor" stroke-width="2"/>'),
    cokzor: sar('<path d="M8 37L5 14L15.500 23L24 8L32.500 23L43 14L40 37Z" fill="currentColor" stroke-width="2"/><path d="M9 42H39" stroke-width="3.500"/>'),
    zor: sar('<path d="M24 4C27 13 37 17 37 29A13 13 0 0 1 11 29C11 23 14 20 16 16C18 20 20 21 21 21C23 16 22 9 24 4Z" fill="currentColor" stroke-width="2"/>'),
    kapat: '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#fff8e6" stroke="#e2ac4a" stroke-width="4"/><circle cx="50" cy="50" r="38" fill="#ff6a7c"/><path d="M50 12A38 38 0 0 1 88 50A50 50 0 0 0 12 50A38 38 0 0 1 50 12Z" fill="#fff" opacity=".18"/><path d="M36 36L64 64M64 36L36 64" stroke="#fffdf4" stroke-width="12" stroke-linecap="round"/></svg>',
    kose: '<svg viewBox="0 0 60 60" fill="none" stroke="#f0c469" stroke-linecap="round" aria-hidden="true"><path d="M4 56V26C4 12 12 4 26 4H56" stroke-width="2"/><path d="M4 40C15 39 20 31 17 25C15 20 9 23 11 27M40 4C39 15 31 20 25 17C20 15 23 9 27 11" stroke-width="1.6"/></svg>'
  };

  /* ---------- kurulum ---------- */
  const D = { sec: {}, kay: {}, tus: {} }; let acik = false, molaVerdim = false, bek = null, yut = 0, acT = 0, soylT = 0, mesT = 0, odak = null;
  const el = (etk, sinif, ic, ana) => { const d = document.createElement(etk); if (sinif) d.className = sinif; if (etk === 'button') d.type = 'button'; if (ic) d.innerHTML = ic; if (ana) ana.appendChild(d); return d; };
  const cal = ad => { try { if (window.SES && SES.cal) SES.cal(ad, {}); } catch (e) { MV.hata(e, 'ayar.ses'); } };
  const bolum = (ad, baslik, resim) => { const b = el('section', 'ay-b ay-' + ad, `<h3>${resim}<span>${baslik}</span></h3>`, D.ic); b.setAttribute('aria-label', baslik); return b; };
  const yaz = (a, v) => { if (AYAR.oku(a) !== v) AYAR.yaz(a, v); };
  function kur() {
    if (D.kok) return; const K = D.kok = el('div', '', '', document.body); K.id = 'ayar'; K.setAttribute('role', 'dialog'); K.setAttribute('aria-modal', 'true'); K.setAttribute('aria-label', 'Ayarlar'); if (!AYAR.tablet) K.classList.add('klavyeli');
    const P = D.panel = el('div', 'ay-panel', '', K); for (let i = 0; i < 4; i++) el('i', 'ay-kose k' + i, R.kose, P);
    const u = el('header', 'ay-ust', `<h2>Ayarlar</h2>`, P); D.kapat = el('button', 'ay-kapat', R.kapat, u); D.kapat.setAttribute('aria-label', 'Kapat'); D.kapat.onclick = () => { cal('tik'); kapat(); };
    D.ic = el('div', 'ay-ic kayar', '', P);
    /* grafik */
    let b = bolum('grafik', 'Grafik', R.grafik), s = el('div', 'ay-dilim', '', b); secenek('grafik', s, o => o[1]); D.gAc = el('p', 'ay-not', '', b);
    D.fps = el('button', 'ay-anahtar', '<span>Kare hızını göster</span><i></i>', b); D.fps.setAttribute('role', 'switch'); D.fps.onclick = () => { cal('tik'); yaz('fps', !AYAR.oku('fps')); };
    const kr = el('div', 'ay-sinir', '<span>En yüksek kare hızı</span>', b); s = el('div', 'ay-dilim uc', '', kr); secenek('kareSinir', s, o => o[1]); el('p', 'ay-not', 'Ekranın desteklediğinden hızlı olmaz.', kr);
    /* ses */
    b = bolum('ses', 'Ses', R.ses); SES_.forEach(x => kaydirici(b, x[0], x[1]));
    /* zorluk */
    b = bolum('zorluk', 'Zorluk', R.zorluk); s = el('div', 'ay-kartlar', '', b); secenek('zorluk', s, o => `${R[o[0]]}<span><b>${o[1]}</b><small>${o[2]}</small></span>`); el('small', 'ay-yan', 'İlerleme aynı kalır.', b.firstChild);
    /* klavye ve fare */
    if (!AYAR.tablet) {
      b = bolum('klavye', 'Klavye ve fare', R.klavye); D.sifir = el('button', 'ay-sifir', 'Varsayılana dön', b.firstChild); D.sifir.onclick = () => { iptal(); cal('tik'); AYAR.sifirla('tus.'); mesaj('Bütün tuşlar ilk hâline döndü.'); };
      const g = el('div', 'ay-tuslar', '', b); TUS.forEach(G => { const k = el('div', 'ay-grup', `<h4>${G[0]}</h4>`, g); G[1].forEach(t => { const a = 'tus.' + t[0], d = el('button', 'ay-tus', `<span>${t[1]}</span><kbd></kbd>`, k); D.tus[a] = d; d.onclick = () => { cal('tik'); bekle(a); }; }); });
      D.mes = el('p', 'ay-not ay-mes', '', b); D.mes.setAttribute('aria-live', 'polite');
    }
    /* dokunma arkadaki oyuna geçmez; boşluğa dokununca kapanır */
    ['pointerdown', 'pointermove', 'pointerup', 'pointercancel', 'wheel', 'mousedown', 'mouseup'].forEach(t => K.addEventListener(t, e => e.stopPropagation(), { passive: true }));
    K.addEventListener('click', e => { e.stopPropagation(); if (e.target === K && performance.now() - acT > 400) kapat(); });
  }
  function secenek(ad, ana, ic) { ana.setAttribute('role', 'radiogroup'); const L = D.sec[ad] = {}; SECIM[ad].forEach(o => { const d = L[o[0]] = el('button', '', ic(o), ana); d.setAttribute('role', 'radio'); d.onclick = () => { cal('tik'); yaz(ad, o[0]); }; }); }
  /* kaydırıcı: iPad'de çubuğun her yerine dokunulabilsin diye kendi çizimimiz; ok tuşlarıyla da oynar */
  function kaydirici(ana, ad, baslik) {
    const s = el('div', 'ay-kay', `<span>${baslik}</span><div class="ay-yol" role="slider" tabindex="0" aria-label="${baslik}" aria-valuemin="0" aria-valuemax="100"><u></u><i></i></div><b></b>`, ana), y = s.querySelector('.ay-yol'), o = D.kay[ad] = { s, y, b: s.querySelector('b') }; let id = null;
    const koy = e => { const k = y.getBoundingClientRect(), p = 15; yaz(ad, Math.round(Math.max(0, Math.min(1, (e.clientX - k.left - p) / (k.width - 2 * p))) * 20) / 20); }, bit = e => { if (e.pointerId !== id) return; id = null; s.classList.remove('tut'); if (e.type === 'pointerup') ornek(ad); };
    y.addEventListener('pointerdown', e => { if (e.button > 0 || id !== null) return; id = e.pointerId; try { y.setPointerCapture(id); } catch (x) { } s.classList.add('tut'); koy(e); }); y.addEventListener('pointermove', e => { if (e.pointerId === id) koy(e); }); ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => y.addEventListener(t, bit));
    y.addEventListener('keydown', e => { const v = AYAR.oku(ad), d = { ArrowRight: .05, ArrowUp: .05, ArrowLeft: -.05, ArrowDown: -.05 }[e.code]; if (d) { e.preventDefault(); yaz(ad, Math.round(Math.max(0, Math.min(1, v + d)) * 20) / 20); ornek(ad); } });
    return o;
  }
  /* bırakınca yeni düzey duyulsun (müzik zaten çalıyor) */
  function ornek(ad) { if (ad === 'ses.efekt' || ad === 'ses.ana') cal('sandik'); else if (ad === 'ses.anlatici' && AYAR.oku(ad) > 0) { const t = performance.now(); if (t - soylT < 2500) return; soylT = t; try { if (window.ANLATICI && ANLATICI.soyle) ANLATICI.soyle('ov', { oncelik: 9 }); } catch (e) { MV.hata(e, 'ayar.soz'); } } }

  /* ---------- değerleri göster ---------- */
  function tazele(a) {
    if (!D.kok) return; const S = D.sec[a], v = AYAR.oku(a);
    if (S) { for (const k in S) { S[k].classList.toggle('sec', k === v); S[k].setAttribute('aria-checked', k === v); } if (a === 'grafik') D.gAc.textContent = SECIM.grafik.find(o => o[0] === v)[2]; }
    else if (a === 'fps') { D.fps.classList.toggle('sec', !!v); D.fps.setAttribute('aria-checked', !!v); }
    else if (D.kay[a]) { const o = D.kay[a], y = Math.round(v * 100); o.y.style.setProperty('--v', v); o.y.setAttribute('aria-valuenow', y); o.b.textContent = y; o.s.classList.toggle('kapali', !y); }
    else if (D.tus[a]) tusYaz(a);
  }
  function tusYaz(a) { const d = D.tus[a], b = bek === a; d.classList.toggle('bekle', b); d.lastChild.textContent = b ? 'Tuşa bas…' : tusAdi(AYAR.oku(a)); }
  const tuslar = () => { for (const a in D.tus) tusYaz(a); };
  const ILK_MES = 'Satıra tıkla, sonra yeni tuşa ya da fare düğmesine bas. Ok tuşları ve Boşluk da çalışır.';
  function mesaj(s, kal) { if (!D.mes) return; clearTimeout(mesT); D.mes.textContent = s || ILK_MES; D.mes.classList.toggle('var', !!s); if (s && !kal) mesT = setTimeout(() => mesaj(''), 4500); }

  /* ---------- yeni tuş bekleme ---------- */
  function bekle(a) { bek = a; tuslar(); mesaj(ADI[a] + ' için yeni tuşa ya da fare düğmesine bas.' + (a === 'tus.mola' ? '' : ' Vazgeçmek için Esc.'), true); }
  function iptal() { if (!bek) return; bek = null; tuslar(); mesaj(''); }
  function parla(a) { const d = D.tus[a]; d.classList.remove('yeni'); void d.offsetWidth; d.classList.add('yeni'); }
  function ata(kod) {
    const a = bek, eski = AYAR.oku(a); let oteki = null; bek = null; for (const b in D.tus) if (b !== a && AYAR.oku(b) === kod) oteki = b;
    if (oteki) { AYAR.yaz(oteki, eski); parla(oteki); } if (kod !== eski) AYAR.yaz(a, kod); parla(a); tuslar(); cal('tik');
    mesaj(oteki ? `${ADI[a]}: ${tusAdi(kod)}. ${ADI[oteki]} ile yer değiştirdi (${tusAdi(eski)}).` : `${ADI[a]}: ${tusAdi(kod)}.`);
  }
  const dur = e => { e.preventDefault(); e.stopImmediatePropagation(); };
  addEventListener('keydown', e => {
    if (!acik) return;
    if (bek) { dur(e); if (e.repeat) return; if (e.code === 'Escape' && bek !== 'tus.mola') return iptal(); if (YASAK.test(e.code || '')) return mesaj('Bu tuş bilgisayara ait, başka bir tuş seç.', true); return ata(e.code); }
    if (e.code === 'Escape') { dur(e); if (!e.repeat) kapat(); return; }
    /* Sekme pencerenin içinde dolaşır; öteki tuşlar oyuna gitmez */
    if (e.code === 'Tab') { const L = [...D.kok.querySelectorAll('button,[tabindex]')], i = L.indexOf(document.activeElement); dur(e); L[(i + (e.shiftKey ? -1 : 1) + L.length) % L.length].focus(); return; }
    const y = document.activeElement; if (y && D.kok.contains(y)) { e.gecti = 1; } else dur(e);
  }, true);
  /* odaktaki düğme tuşu alır, oradan yukarı (oyuna) çıkmaz */
  document.addEventListener('keydown', e => { if (e.gecti) e.stopPropagation(); });
  addEventListener('keyup', e => { if (acik && !D.kok.contains(document.activeElement)) e.stopImmediatePropagation(); }, true);
  /* fare düğmesi seçimi: basıldığı an alınır, ardından gelen tıklama ve menü yutulur */
  let yeniBas = false; addEventListener('pointerdown', e => { if (!acik) return; yeniBas = true; if (!bek || e.pointerType !== 'mouse') { yut = 0; return; } dur(e); yut = performance.now() + 700; ata('Mouse' + e.button); }, true);
  ['mousedown', 'mouseup', 'click', 'auxclick', 'contextmenu'].forEach(t => addEventListener(t, e => { if (acik && (performance.now() < yut || e.button > 2 || e.type === 'click' && e.detail > 0 && !yeniBas)) dur(e); }, true));   // açan dokunuşun kendi tıkı alttaki X'e düşmesin

  /* ---------- aç, kapat ---------- */
  function yerles() { if (!acik) return; const g = MV.guvenli || { ustPx: 36, altPx: 64 }, s = D.kok.style; s.setProperty('--ust', Math.max(36, g.ustPx) + 'px'); s.setProperty('--alt', Math.max(64, g.altPx) + 'px'); }
  function ac() {
    if (acik) return; kur(); acik = true; yeniBas = false; acT = performance.now(); molaVerdim = /^(oyun|dev)$/.test(KAYIP.durumu); if (molaVerdim) KAYIP.mola(true); if (window.GIRDI && GIRDI.birak) GIRDI.birak();
    for (const a in AYAR.ilk) tazele(a); mesaj(''); yerles(); D.ic.scrollTop = 0; odak = document.activeElement; if (odak && odak.blur) odak.blur(); document.documentElement.classList.add('ayar-acik'); D.kok.classList.add('acik'); OLAY.emit('ayarEkran', { acik: true });
  }
  function kapat() {
    if (!acik) return; iptal(); clearTimeout(mesT); if (D.kok.contains(document.activeElement)) document.activeElement.blur(); acik = false; D.kok.classList.remove('acik'); document.documentElement.classList.remove('ayar-acik'); if (window.GIRDI && GIRDI.birak) GIRDI.birak();
    if (molaVerdim) { molaVerdim = false; if (KAYIP.durumu === 'mola') KAYIP.mola(false); } OLAY.emit('ayarEkran', { acik: false });
  }
  OLAY.on('ayar', v => { if (acik && v) tazele(v.ad); }); addEventListener('resize', yerles); addEventListener('blur', () => { if (acik) iptal(); });
  window.AYAR_EKRAN = { ac, kapat, get acik() { return acik; }, disliSvg };
})();
