/* Oyun kolu (Xbox ve benzeri). Sahibi: kol. Kol yokken hiçbir şey sormaz (yalnız tarayıcının 'bağlandı' haberini bekler).
   KOL.bagli · KOL.son 'kol'|'tus' (en son kullanılan giriş; değişince ve kol takılıp çıkınca OLAY 'kol' {bagli, son}) · KOL.ad('Pad0') → "A"
   Oyunda: sol çubuk ya da yön tuşları yürütür; işler AYAR 'kol.<eylem>'den (Menü ve Görünüm boştaysa yine mola ve çanta). Giriş GIRDI.sanalYuru/sanalTus'tan gider.
   Menüde: yön = altın halkayı gezdir, A = seç, B = geri. Düğmelere gerçek dokunuşun aynısı yollanır (e.kol = 1), öteki dosyalar kolu bilmez.
   Eşya kartı açıkken çanta düğmesi kartı hemen giydirir. Ayar ekranındaki "Oyun kolu" bölümünü de burası kurar. */
(function () {
  'use strict';
  const D = document, H = D.documentElement, N = 17, OLU = .18, UZUN = .38, SIK = .12, BEKLE = 5;
  const AD = ['A', 'B', 'X', 'Y', 'LB', 'RB', 'LT', 'RT', 'Görünüm', 'Menü', 'L3', 'R3', 'Yukarı', 'Aşağı', 'Sol', 'Sağ', 'Xbox'];
  const IS = [['kilic', 'Kılıç'], ['y1', 'Ejder Hamlesi'], ['y2', 'Kılıç Kasırgası'], ['y3', 'Dağ Atlayışı'], ['iksir', 'İksir'], ['canta', 'Çanta'], ['mola', 'Mola']], ISAD = {}; IS.forEach(x => { ISAD[x[0]] = x[1]; });
  const VURUS = { kilic: 1, y1: 1, y2: 1, y3: 1, iksir: 1 };
  const bas = new Uint8Array(N), once = new Uint8Array(N), C = { x: 0, y: 0 }, tutan = new Array(N).fill(null);   // tutan: düğme → başlattığı oyun işi (atama değişse de bırakınca o iş biter)
  let bagli = false, son = 'tus', islev = new Array(N).fill(null), okundu = false, yuruyor = false, odakta = true, t = 0;
  const no = k => { const m = /^Pad(\d+)$/.exec(k || ''); return m && +m[1] < N ? +m[1] : -1; }, ad = k => AD[no(k)] || '—';
  const dene = (yer, f) => { try { return f(); } catch (e) { MV.hata(e, 'kol ' + yer); } };
  const cal = a => { if (window.SES && SES.cal) dene('ses', () => SES.cal(a, {})); };

  /* ---------- atamalar ---------- */
  function isleriOku() { islev.fill(null); for (const x of IS) { const i = no(AYAR.oku('kol.' + x[0])); if (i >= 0) islev[i] = x[0]; } if (!islev[9]) islev[9] = 'mola'; if (!islev[8]) islev[8] = 'canta'; }
  isleriOku(); OLAY.on('ayar', v => { if (v && String(v.ad).indexOf('kol.') === 0) { isleriOku(); satirlar(); } });

  /* ---------- kolu oku ---------- */
  const deg = b => typeof b === 'number' ? b : b ? b.value || (b.pressed ? 1 : 0) : 0;
  function koy(i, v, esik) { if (v >= (once[i] ? esik * .7 : esik)) bas[i] = 1; }                        // basınçlı düğme eşikte titremesin
  function cubuk(x, y) { x = x || 0; y = y || 0; if (x * x + y * y > C.x * C.x + C.y * C.y) { C.x = x; C.y = y; } }
  function birini(g) {
    const B = g.buttons, X = g.axes, n = B.length; cubuk(X[0], X[1]);
    if (g.mapping === 'standard' || n >= 16) { const m = Math.min(n, N); for (let i = 0; i < m; i++) koy(i, deg(B[i]), i === 6 || i === 7 ? .4 : .5); return; }
    /* sırası bildirilmeyen kol: Xbox kollarının bilinen öteki düzeni (6 Görünüm, 7 Menü, tetikler ve yön tuşları eksende) */
    for (let i = 0; i < 6 && i < n; i++) koy(i, deg(B[i]), .5); if (n > 6) koy(8, deg(B[6]), .5); if (n > 7) koy(9, deg(B[7]), .5); if (n > 8) koy(16, deg(B[8]), .5); if (n > 9) koy(10, deg(B[9]), .5); if (n > 10) koy(11, deg(B[10]), .5);
    if (X.length === 6 || X.length === 8) { koy(6, X[2], .3); koy(7, X[5], .3); }
    if (X.length === 8) { koy(14, -X[6], .5); koy(15, X[6], .5); koy(12, -X[7], .5); koy(13, X[7], .5); }
    else if (X.length === 10 && X[9] >= -1.05 && X[9] <= 1.05) { const h = Math.round((X[9] + 1) * 3.5); if (h === 7 || h <= 1) bas[12] = 1; if (h >= 1 && h <= 3) bas[15] = 1; if (h >= 3 && h <= 5) bas[13] = 1; if (h >= 5) bas[14] = 1; }
  }
  function liste() { try { return navigator.getGamepads ? navigator.getGamepads() : null; } catch (e) { return null; } }
  function oku() {
    okundu = true; once.set(bas); bas.fill(0); C.x = C.y = 0; const L = liste(); let v = false; if (L) for (let i = 0; i < L.length; i++) { const g = L[i]; if (g && g.connected !== false) { v = true; if (odakta) birini(g); } }
    if (!v) return koptu(); isle();
  }
  function say(haric) { const L = liste(); if (L) for (let i = 0; i < L.length; i++) if (L[i] && L[i].connected !== false && i !== haric) return true; return false; }
  function birak() { if (yuruyor) { yuruyor = false; GIRDI.sanalYuru(0, 0, 0); } for (let i = 0; i < N; i++) if (tutan[i]) { GIRDI.sanalTus(tutan[i], false); tutan[i] = null; } dokunBirak(); }
  function koptu() { if (!bagli) return; const oynuyordu = son === 'kol'; bagli = false; bas.fill(0); once.fill(0); birak(); iptal(); sonYaz('tus', true); if (oynuyordu && /^(oyun|dev)$/.test(KAYIP.durumu)) KAYIP.mola(true); bolumBak(); }
  addEventListener('gamepadconnected', () => { if (bagli || !say(-1)) return; bagli = true; okundu = false; OLAY.emit('kol', { bagli, son }); bolumBak(); });
  addEventListener('gamepaddisconnected', e => { if (bagli && !say(e.gamepad ? e.gamepad.index : -1)) koptu(); });
  addEventListener('blur', () => { odakta = false; if (bagli) birak(); }); addEventListener('focus', () => { odakta = true; });   // başka pencereye geçilince Feza yürümeyi sürdürmesin

  /* ---------- son kullanılan giriş ---------- */
  function sonYaz(s, hep) { if (s === son && !hep) return; son = s; H.classList.toggle('kolla', s === 'kol'); if (s !== 'kol') { halkaKapat(); ustun(null); } OLAY.emit('kol', { bagli, son }); }
  let fx = -1, fy = -1; const baska = e => { if (e.isTrusted && son === 'kol') sonYaz('tus'); };
  addEventListener('pointerdown', e => { baska(e); if (e.isTrusted) iptal(); }, true);
  addEventListener('keydown', e => { if (bekleyen && e.code === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); iptal(); return; } baska(e); }, true);
  addEventListener('pointermove', e => { if (son !== 'kol' || !e.isTrusted) return; if (e.pointerType !== 'mouse') return baska(e); if (fx < 0) { fx = e.clientX; fy = e.clientY; } else if (Math.abs(e.clientX - fx) + Math.abs(e.clientY - fy) > 6) baska(e); }, true);
  D.addEventListener('pointermove', e => { if (e.kol) e.stopPropagation(); });                          // çantadaki "üstünde dur" haberi oyunun faresine gitmesin

  /* ---------- hangi ekrandayız ---------- */
  const acikMi = a => !!(window[a] && window[a].acik); let uyE = null;
  function ortam() {
    if (acikMi('AYAR_EKRAN')) return 'ayar'; const d = KAYIP.durumu; if (d === 'mola') return 'mola'; if (acikMi('CANTA')) return 'canta'; if (window.MASAL && MASAL.surer) return 'masal';
    if (d === 'oyun' || d === 'dev') return 'oyun'; if (!uyE) uyE = D.getElementById('uyanis'); if (uyE && uyE.classList.contains('ac')) return 'uyanis';
    if (d === 'harita' && acikMi('HARITA')) return 'harita'; if (d === 'giris' && acikMi('GIRIS')) return 'giris'; const k = D.getElementById('kaba'); return k && k.style.display === 'flex' ? 'kaba' : '';
  }
  const KOK = { ayar: ['#ayar', 'button,.ay-yol', '.ay-ic .sec'], mola: ['.ar-mol.acik', '.ar-d', '.ar-d.buyuk'], canta: ['#canta', '.cn-yuva,.cn-kare,.cn-mad,.cn-yet,.cn-kapat', '.cn-kare.yeni,.cn-yuva.sec'], uyanis: ['#uyanis.dug', '.ub', '.ile'], giris: ['#giris', '.gd', '.goyna'], kaba: ['#kaba', 'button', 'button'], harita: ['#hr', '.ar-d', '.hr-ev'] };

  /* ---------- her okumada ---------- */
  let yer = '', yerT = 0, yonS = 0, yonT = 0;
  function isle() {
    if (!MV.hazir) return; const u = Math.hypot(C.x, C.y), y = ortam(); let yeni = false; if (y !== yer) { if (yer === 'oyun') birak(); if (yer === 'ayar' && geriE) { odak = geriE; geriE = null; } else { if (y === 'ayar') geriE = odak; odak = null; } yer = y; yerT = t; yonS = 5; dokunBirak(); haritaIlk(); }
    for (let i = 0; i < N; i++) if (bas[i] && !once[i]) yeni = true; const gizli = son !== 'kol' || !halkaAcik; if (yeni || u > .45) { if (son !== 'kol') { fx = fy = -1; sonYaz('kol'); } }
    if (bekleyen) { if (t - bekT > BEKLE) iptal(); else for (let i = 0; i < N; i++) if (bas[i] && !once[i]) return sec_(i); return; }
    for (let i = 0; i < N; i++) if (!bas[i] && once[i]) { if (tutan[i]) { GIRDI.sanalTus(tutan[i], false); tutan[i] = null; } if (i === 0) dokunBirak(); }
    if (y === 'oyun') oyunda(u); else menude(y, gizli);
  }
  function oyunda(u) {
    const kx = bas[15] - bas[14], kz = bas[13] - bas[12]; if (kx || kz) { yuruyor = true; GIRDI.sanalYuru(kx, kz, 1); }
    else if (u > OLU) { const k = Math.min(1, (u - OLU) / (.95 - OLU)); yuruyor = true; GIRDI.sanalYuru(C.x, C.y, .26 + .74 * k * (.6 + .4 * k)); } else if (yuruyor) { yuruyor = false; GIRDI.sanalYuru(0, 0, 0); }
    for (let i = 0; i < N; i++) if (bas[i] && !once[i] && islev[i]) { const a = islev[i]; if (VURUS[a]) { if (!GIRDI.kilitli) { tutan[i] = a; GIRDI.sanalTus(a, true); } } else if (a === 'canta') { if (!kartGiy() && window.CANTA && CANTA.ac) CANTA.ac(); return; } else { KAYIP.mola(true); return; } }
  }
  function menude(y, gizli) {
    if (!y) return; const ilk = y === 'ayar' || y === 'canta';
    /* yön: basılı tutunca yinelenir */
    let v = 0; if (bas[12]) v = 1; else if (bas[13]) v = 2; else if (bas[14]) v = 3; else if (bas[15]) v = 4; else { const e = yonS && yonS < 5 ? .38 : .58, ax = Math.abs(C.x), ay = Math.abs(C.y); if (Math.max(ax, ay) > e) v = ax > ay ? C.x < 0 ? 3 : 4 : C.y < 0 ? 1 : 2; }
    if (!v) yonS = 0; else if (yonS !== 5) { if (v !== yonS) { yonS = v; yonT = t + UZUN; if (y !== 'masal') gizli ? odakla(y) : git(y, v); } else if (t >= yonT) { yonT = t + SIK; if (y !== 'masal') git(y, v); } }   // 5: ekran değişirken basılı kalan yön, bırakılana dek sayılmaz
    for (let i = 0; i < N; i++) if (bas[i] && !once[i]) {
      if (i === 0) { if (y === 'masal' || y === 'uyanis' && !D.querySelector('#uyanis.dug')) { if (t - yerT > .4) dokunBas(D.getElementById(y)); } else if (ilk && gizli) odakla(y); else secim(y); return; }
      const a = i === 1 ? 'geri' : islev[i]; if (a === 'geri' || a === 'mola' || a === 'canta') return tus(y, a);
    }
  }
  function tus(y, a) {
    if (y === 'ayar') { if (a !== 'canta') { cal('tik'); AYAR_EKRAN.kapat(); } } else if (y === 'mola') { if (a !== 'canta') KAYIP.mola(false); } else if (y === 'canta') CANTA.kapat();
    else if (y === 'masal') { if (a !== 'canta' && t - yerT > 1.2) MASAL.gec(); }                         // sahne açılırken hâlâ basılan B masalı kaçırmasın
    else if (y === 'harita') { if (a === 'canta') OYUN.git('canta'); else if (a === 'geri') dokun(D.querySelector('#hr .hr-ev')); } else if ((y === 'giris' || y === 'uyanis') && a === 'mola') secim(y);
  }
  const kartE = () => { const k = D.getElementById('tak'); return k && k.className === 'acik' && k.style.visibility !== 'hidden' && k.querySelector('.ek-yuk') ? k : null; };
  function kartGiy() { const k = kartE(); if (!k) return false; dokun(k); return true; }

  /* ---------- gerçek dokunuşun aynısı ---------- */
  let basE = null;
  function olay(e, tur, x, y, tip) { const o = new PointerEvent(tur, { bubbles: true, cancelable: true, composed: true, pointerId: 77, pointerType: tip || 'touch', isPrimary: true, button: tur === 'pointermove' ? -1 : 0, buttons: tur === 'pointerdown' ? 1 : 0, clientX: x, clientY: y }); o.kol = 1; e.dispatchEvent(o); }
  function dokunBas(e) { if (!e) return; dokunBirak(); const r = e.getBoundingClientRect(); basE = e; olay(e, 'pointerdown', r.left + r.width / 2, r.top + r.height / 2); }
  function dokunBirak() { if (!basE) return; const e = basE, r = e.getBoundingClientRect(); basE = null; olay(e.isConnected ? e : D.body, 'pointerup', r.left + r.width / 2, r.top + r.height / 2); }
  function dokun(e) { if (!e) return; dokunBas(e); dokunBirak(); if (e.isConnected && e.tagName === 'BUTTON') e.click(); }

  /* ---------- odak gezgini: basılan yönde en yakın komşu ---------- */
  let haritaKitap = '', odak = null, geriE = null, ust = null, hi = 0, haritaDugme = false, halka = null, halkaAcik = false, halkaHr = false; const son4 = [0, 0, 0, 0, ''];
  function gorunur(e) { if (!e.isConnected || !e.offsetWidth) return false; const c = getComputedStyle(e); return c.visibility !== 'hidden' && c.pointerEvents !== 'none' && +c.opacity > .05; }
  function adaylar(y) { const k = KOK[y], r = k && D.querySelector(k[0]); return r ? [...r.querySelectorAll(k[1])].filter(gorunur) : []; }
  const kutu = e => (e.classList.contains('ay-yol') ? e.parentNode : e).getBoundingClientRect();
  function komsu(L, e, v) {
    const a = kutu(e), yat = v > 2, art = v === 2 || v === 4; let iyi = null, en = 1e9;
    for (const c of L) { if (c === e) continue; const b = kutu(c), a0 = yat ? a.left : a.top, a1 = yat ? a.right : a.bottom, b0 = yat ? b.left : b.top, b1 = yat ? b.right : b.bottom, om = ((b0 + b1) - (a0 + a1)) / 2 * (art ? 1 : -1); if (om < 6) continue; const il = art ? b0 - a1 : a0 - b1; if (il < -.5 * Math.min(a1 - a0, b1 - b0)) continue;
      const c0 = yat ? a.top : a.left, c1 = yat ? a.bottom : a.right, d0 = yat ? b.top : b.left, d1 = yat ? b.bottom : b.right, yan = Math.max(0, d0 - c1, c0 - d1), or = Math.abs((c0 + c1) - (d0 + d1)) / 2, p = Math.max(0, il) + yan * 2.4 + Math.min(or, 260) * .22; if (yan > Math.max(il, 0) * 3 + 260) continue; if (p < en) { en = p; iyi = c; } }
    return iyi;
  }
  function odakla(y) { if (y === 'harita' && !haritaDugme) return; if (odak && gorunur(odak)) return; const k = KOK[y], L = adaylar(y); odak = k && L.find(e => e.matches(k[2].split(',')[0])) || k && L.find(e => e.matches(k[2])) || y !== 'giris' && L[0] || null; if (y === 'canta') ustun(odak); }
  function git(y, v) {
    if (y === 'harita' && haritaGit(v)) return; if (!odak || !gorunur(odak)) { odak = null; return odakla(y); }
    if (odak.classList.contains('ay-yol') && v > 2) { const e = odak; e.focus({ preventScroll: true }); e.dispatchEvent(new KeyboardEvent('keydown', { code: v === 3 ? 'ArrowLeft' : 'ArrowRight', bubbles: true, cancelable: true })); e.blur(); return; }
    const e = komsu(adaylar(y), odak, v); if (!e) return; odak = e; cal('tik'); if (y === 'ayar') { if (e.closest('.ay-ic')) kaydir(e); } else if (y === 'canta') ustun(e);
  }
  function kaydir(e) { const k = e.closest('.ay-ic'), a = k.getBoundingClientRect(), b = kutu(e); if (b.top < a.top + 40) k.scrollTop -= a.top + 40 - b.top; else if (b.bottom > a.bottom - 14) k.scrollTop += b.bottom - a.bottom + 14; }
  function ustun(e) { if (!e && !ust) return; const k = D.getElementById('canta'); ust = e; if (k && acikMi('CANTA')) { const r = (e || k).getBoundingClientRect(); olay(e || k, 'pointermove', r.left + r.width / 2, r.top + r.height / 2, 'mouse'); } }   // karenin üstüne gelince ne artırdığı görünür
  function secim(y) {
    if (y === 'harita' && !haritaDugme) { const a = DIYAR_[hi]; if (haritaKitap) HARITA.kitapSec(haritaKitap); else if (a) HARITA.sec(a); return; } if (!odak || !gorunur(odak)) { odak = null; odakla(y); } const e = odak; if (!e && y === 'giris') return GIRIS.basla(); if (!e || e.classList.contains('ay-yol')) return; dokun(e);
  }
  /* dünya haritası: yol boyunca diyardan diyara; yola dik yön köşedeki çanta ve ev düğmelerine,
     aşağı (dik ekranda sola) diyarın yanındaki masal kitaplarına */
  let DIYAR_ = []; function haritaIlk() { haritaDugme = false; haritaKitap = ''; if (yer === 'harita') { DIYAR_ = HARITA.sira; hi = Math.max(0, DIYAR_.indexOf(HARITA.bilgi().simdi)); } }
  function haritaGit(v) {
    const dik = MV.en < MV.boy; if (haritaDugme) { if (v !== 2) return false; haritaDugme = false; odak = null; cal('tik'); return true; }
    const kg = dik ? 3 : 2, L = v === kg || haritaKitap ? HARITA.kitaplar(DIYAR_[hi]) : null, ki = haritaKitap ? L.indexOf(haritaKitap) : -1;
    if (v === kg && ki + 1 < L.length) { haritaKitap = L[ki + 1]; cal('tik'); return true; }
    if (haritaKitap) { if (v === (dik ? 4 : 1)) { haritaKitap = ki > 0 ? L[ki - 1] : ''; cal('tik'); return true; } if (v !== kg) haritaKitap = ''; else if (!dik) return true; }
    const d = dik ? v === 1 ? 1 : v === 2 ? -1 : 0 : v === 4 ? 1 : v === 3 ? -1 : 0; if (d) { const n = Math.max(0, Math.min(DIYAR_.length - 1, hi + d)); if (n !== hi) { hi = n; cal('tik'); } else if (dik && d > 0) return koseye(1); HARITA.git(DIYAR_[hi]); return true; }
    return dik ? koseye(v - 3) : v === 1 ? koseye(HARITA.yer(DIYAR_[hi]).x > MV.en / 2 ? 1 : 0) : true;
  }
  function koseye(sag) { const e = D.querySelector(sag ? '#hr .hr-canta' : '#hr .hr-ev'); if (e && gorunur(e)) { haritaDugme = true; haritaKitap = ''; odak = e; cal('tik'); } return true; }

  /* ---------- altın halka ---------- */
  function halkaKur() {
    const s = D.createElement('style'); s.textContent = `#kol-halka{position:fixed;left:0;top:0;z-index:64;box-sizing:border-box;pointer-events:none;border:3px solid #ffe39a;box-shadow:0 0 0 1.5px #1a1440cc,inset 0 0 0 1.5px #1a144088,0 0 16px 2px #ffcf6a88;opacity:0;transition:opacity .14s}#kol-halka.ac{opacity:1}#kol-halka.hr{border-width:5px}#kol-halka:after{content:"";position:absolute;inset:-7px;border:1.5px solid #ffd976;border-radius:inherit;opacity:.5;animation:kol-nef 1.3s ease-in-out infinite alternate}@keyframes kol-nef{to{transform:scale(1.025);opacity:.12}}
.ar-d>.ar-tus.kol{border-radius:14px;height:28px;min-width:28px;background:linear-gradient(#3a3a92,#1d1c58);border-color:#f0c469;color:#fff3d6;box-shadow:0 2px 5px #1a082c99}
#tak>.kol-ip{position:absolute;right:-10px;top:-12px;z-index:9;padding:0 11px;height:30px;line-height:27px;border-radius:15px;box-sizing:border-box;border:2px solid #f0c469;background:linear-gradient(#3a3a92,#1d1c58);color:#fff3d6;font:800 15px/27px system-ui,"Segoe UI",sans-serif;box-shadow:0 2px 5px #1a082c99}
#ayar .ay-kol{grid-column:1/-1}#ayar .ay-kol:has(.ay-sifir) h3{height:44px}.ay-kol .ay-not{margin:2px 10px 6px!important}.ay-kol .ay-tuslar{margin-bottom:4px}.ay-kol .ay-mes{margin:8px 10px 4px!important}.ay-kol .ay-tus kbd{border-radius:17px}`; D.head.appendChild(s);
    halka = D.createElement('div'); halka.id = 'kol-halka'; D.body.appendChild(halka);
  }
  function halkaKapat() { if (halkaAcik) { halkaAcik = false; halka.classList.remove('ac'); } }
  function halkaCiz() {
    let x, y, w, h, r; if (yer === 'harita' && !haritaDugme) { const q = haritaKitap ? HARITA.kitapYer(haritaKitap) : HARITA.yer(DIYAR_[hi]); if (!q) return halkaKapat(); w = h = q.r * 2; x = q.x - w / 2; y = q.y - h / 2 + q.r * .1; r = '50%'; if (HARITA.bilgi().secildi) return halkaKapat(); }
    else { if (!KOK[yer]) return halkaKapat(); if (!odak || !odak.isConnected || !odak.offsetWidth) { odak = null; odakla(yer); if (!odak) return halkaKapat(); } const b = kutu(odak), c = odak.classList, p = 6; x = b.left - p; y = b.top - p; w = b.width + 2 * p; h = b.height + 2 * p; r = yer === 'ayar' && !c.contains('ay-kapat') ? '18px' : c.contains('cn-kare') || c.contains('cn-yuva') ? Math.round(b.width * .22 + p) + 'px' : '50%'; }
    if (x !== son4[0] || y !== son4[1] || w !== son4[2] || h !== son4[3]) { const s = halka.style; s.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)'; s.width = w.toFixed(1) + 'px'; s.height = h.toFixed(1) + 'px'; son4[0] = x; son4[1] = y; son4[2] = w; son4[3] = h; } if (r !== son4[4]) halka.style.borderRadius = son4[4] = r;
    if (!halkaAcik) { halkaAcik = true; halka.classList.add('ac'); } const hr = yer === 'harita' && !haritaDugme; if (hr !== halkaHr) halka.classList.toggle('hr', halkaHr = hr);
  }
  /* eşya kartının köşesinde, onu hemen giydiren düğmenin adı */
  let ipT = 0; function kartIpucu() { ipT = t + .2; const k = kartE(); if (!k || k.querySelector('.kol-ip')) return; const i = D.createElement('span'); i.className = 'kol-ip'; i.textContent = ad(AYAR.oku('kol.canta')); k.appendChild(i); }

  KAYIP.sistem('kol', { sira: 8, guncelle: () => { if (bagli && !okundu) dene('oku', oku); }, herKare: dt => {
    t += dt; if (!bagli) return; if (!okundu) dene('oku', oku); okundu = false; if (son !== 'kol' || !bagli) return; if (!halka) halkaKur();
    if (yer === 'oyun' || !yer || yer === 'masal' || yer === 'uyanis' && !D.querySelector('#uyanis.dug') || ortam() !== yer) { halkaKapat(); if (yer === 'oyun' && t > ipT) kartIpucu(); } else dene('halka', halkaCiz);
  } });

  /* ---------- ayar ekranındaki "Oyun kolu" bölümü ---------- */
  const RES = '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 13H33C40 13 43 21 44 31C44.500 37 38 38.500 35 34L32 30H16L13 34C10 38.500 3.500 37 4 31C5 21 8 13 15 13Z"/><path d="M16 18V25M12.500 21.500H19.500M31 19.500H31.500M35 24H35.500"/></svg>', NOT = 'Satırı seç, sonra koldaki yeni düğmeye bas. Yürümek için sol çubuk ya da yön tuşları.';
  let bol = null, mes = null, bekleyen = null, bekT = 0, mesZ = 0; const SAT = {};
  function yazi(s, kal) { if (!mes) return; clearTimeout(mesZ); mes.textContent = s || (bagli ? NOT : 'Kol bağlı değil. Kolu bağla ve bir düğmesine bas, sonra düğmeleri buradan değiştirebilirsin.'); mes.classList.toggle('var', !!s); if (s && !kal) mesZ = setTimeout(() => yazi(''), 4500); }
  function satirlar() { for (const a in SAT) { const b = bekleyen === a; SAT[a].classList.toggle('bekle', b); SAT[a].lastChild.textContent = b ? 'Düğmeye bas…' : ad(AYAR.oku('kol.' + a)); } }
  function bolumBak() {
    const ic = D.querySelector('#ayar .ay-ic'); if (!ic) return; if (!halka) halkaKur(); iptal(); if (odak && bol && bol.contains(odak)) odak = null; for (const a in SAT) delete SAT[a]; if (bol) bol.remove(); bol = mes = null; if (!bagli && AYAR.tablet) return;
    const el = (e, s, h, u) => { const d = D.createElement(e); d.className = s; if (e === 'button') d.type = 'button'; if (h) d.innerHTML = h; u.appendChild(d); return d; };
    bol = el('section', 'ay-b ay-kol', '<h3>' + RES + '<span>Xbox kolu</span></h3>', ic); bol.setAttribute('aria-label', 'Oyun kolu'); 
    el('button', 'ay-sifir', 'Varsayılana dön', bol.firstChild).onclick = () => { iptal(); cal('tik'); AYAR.sifirla('kol.'); yazi('Kolun düğmeleri ilk hâline döndü.'); };
    const g = el('div', 'ay-tuslar', '', bol); IS.forEach(x => { const d = SAT[x[0]] = el('button', 'ay-tus', '<span>' + x[1] + '</span><kbd></kbd>', g); d.onclick = () => { cal('tik'); if (!bagli) return yazi('Önce Xbox kolunu bağla ve bir düğmesine bas.'); bekleyen = x[0]; bekT = t; satirlar(); yazi(x[1] + ' için koldaki yeni düğmeye bas.', true); const f = bol.getBoundingClientRect().bottom - ic.getBoundingClientRect().bottom; if (f > 0 && bol.offsetHeight < ic.clientHeight) ic.scrollTop += f + 4; }; });
    mes = el('p', 'ay-not ay-mes', '', bol); mes.setAttribute('aria-live', 'polite'); satirlar(); yazi('');
  }
  function iptal() { if (!bekleyen) return; bekleyen = null; satirlar(); yazi(''); }
  function sec_(i) {
    if (i >= 12) return yazi(i === 16 ? 'Bu düğme bilgisayara ait, başka bir düğme seç.' : 'Yön tuşları yürümek için, başka bir düğme seç.', true);
    const a = bekleyen, eski = AYAR.oku('kol.' + a), yeni = 'Pad' + i; let ot = null; bekleyen = null; for (const x of IS) if (x[0] !== a && AYAR.oku('kol.' + x[0]) === yeni) ot = x[0];
    if (ot) { AYAR.yaz('kol.' + ot, eski); parla(ot); } if (yeni !== eski) AYAR.yaz('kol.' + a, yeni); parla(a); satirlar(); cal('tik'); yazi(ot ? `${ISAD[a]}: ${ad(yeni)}. ${ISAD[ot]} ile yer değiştirdi (${ad(eski)}).` : `${ISAD[a]}: ${ad(yeni)}.`);
  }
  function parla(a) { const d = SAT[a]; if (!d) return; d.classList.remove('yeni'); void d.offsetWidth; d.classList.add('yeni'); }
  OLAY.on('ayarEkran', v => { if (v && v.acik) bolumBak(); else iptal(); });

  window.KOL = { get bagli() { return bagli; }, get son() { return son; }, ad };
  if (say(-1)) bagli = true;                                                                             // sayfa yenilendiğinde kol zaten uyanıksa
})();
