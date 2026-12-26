/* Girdi: çok parmak. Sahibi: akis.
   Sol %55'te boş yere değen parmak = yürüme topu (merkez değdiği yer, 26 px ölü bölge, 90 px tam hız, merkez parmağı izler). Sağdaki boşluğa değen parmak = kılıç (küçük el düğmeyi ıskalayınca da vursun).
   GIRDI.yurume = {x,z,guc:0..1,basili, mx,my,px,py}  (m: topun merkezi, p: parmak; px) · GIRDI.tus.kilic|iksir|y1|y2|y3 = {basili,yeni,t}  yeni: yalnız basıldığı ilk oyun adımında doğru, t: basılı kaç sn
   GIRDI.dugmeBagla(el, 'kilic'|'iksir'|'y1'|'y2'|'y3') · GIRDI.sanalYuru(x,z,guc) · GIRDI.sanalTus(ad,bool) · GIRDI.kilitle(bool)
   GIRDI.dinle(f) → bırakma işlevi. Dinleyen varken yürüme/kılıç gelmez; f({tur:'bas'|'surukle'|'birak'|'dokun', x,y,dx,dy,sure}) (paylaşılan nesne, saklama)
   Klavye ve fare (dokunmatiği etkilemez): bütün tuşlar AYAR 'tus.<eylem>'den, değişince hemen geçerli. Yedekler (başka işe atanmadıysa): oklar, boşluk=kılıç, E/R/F=yetenekler, Esc=mola.
   GIRDI.nisan = {var,x,z} birim yön: var iken kılıç/yetenek imlece döner (dokunmatikte hep false) · GIRDI.fare = {var,x,y} imleç px · GIRDI.tusAdi('KeyW') → "W", 'Mouse0' → "Sol tık", 'Space' → "Boşluk" (klavyenin kendi harfiyle) */
(function () {
  'use strict';
  var OLU = 26, TAM = 90, SOL = .55;
  var Y = { x: 0, z: 0, guc: 0, basili: false, mx: 0, my: 0, px: 0, py: 0 }, AD = ['kilic', 'iksir', 'y1', 'y2', 'y3'], T = {}, D = {}, yurId = null, kilit = false, dinleyen = [], P = new Map(), sanal = { x: 0, z: 0, guc: 0 }, kilicP = new Set();
  AD.forEach(function (a) { T[a] = { basili: false, yeni: false, t: 0 }; D[a] = { p: new Set(), s: false, bek: 0 }; });
  var TUT = {}, F = { var: false, x: 0, y: 0, t: -99 }, N = { var: false, x: 0, z: 1 }, nisanT = 0, fareM = 0, fareDur = false, np = { x: 0, z: 0 };   // TUT: eylem → basılı duran tuşlar
  var o = { tur: '', x: 0, y: 0, dx: 0, dy: 0, sure: 0 };
  function yolla(tur, e, p) { var f = dinleyen[dinleyen.length - 1]; if (!f) return; o.tur = tur; o.x = e.clientX; o.y = e.clientY; if (tur === 'surukle') { o.dx = o.x - p.x; o.dy = o.y - p.y; } else { o.dx = p ? o.x - p.bx : 0; o.dy = p ? o.y - p.by : 0; } o.sure = p ? (performance.now() - p.t0) / 1000 : 0; try { f(o); } catch (h) { KAYIP.hata('GIRDI dinleyici', h); } }
  function oyunda() { return /^(oyun|dev)$/.test(KAYIP.durumu); }
  function arayuzde(e) { return !!(e.target.closest && e.target.closest('button,a,input,select,label,[data-dugme],.dugme')); }
  function bas(e) {
    if (e.pointerType === 'mouse' && !dinleyen.length) return fare(e); if (e.button > 0 || e.target.closest && e.target.closest('button,a,input,[data-dugme],.dugme')) return; var p = { x: e.clientX, y: e.clientY, bx: e.clientX, by: e.clientY, t0: performance.now(), is: '' }; P.set(e.pointerId, p);
    if (dinleyen.length) { p.is = 'dinle'; return yolla('bas', e, p); }
    if (!oyunda()) return;
    if (e.clientX < innerWidth * SOL) { if (yurId === null) { yurId = e.pointerId; p.is = 'yuru'; Y.mx = Y.px = p.x; Y.my = Y.py = p.y; Y.basili = true; } }
    else { p.is = 'kilic'; tusBas('kilic', 'p' + e.pointerId); }
  }
  function kay(e) { if (e.pointerType === 'mouse') fare(e); var p = P.get(e.pointerId); if (!p) return; if (p.is === 'dinle') yolla('surukle', e, p); p.x = e.clientX; p.y = e.clientY;
    if (e.pointerId === yurId) { Y.px = p.x; Y.py = p.y; var dx = Y.px - Y.mx, dy = Y.py - Y.my, u = Math.hypot(dx, dy); if (u > TAM) { Y.mx = Y.px - dx / u * TAM; Y.my = Y.py - dy / u * TAM; } } }
  function birak(e) { if (e.pointerType === 'mouse') fare(e); var p = P.get(e.pointerId); if (!p) return; P.delete(e.pointerId); if (p.is === 'dinle') { yolla('birak', e, p); if (e.type === 'pointerup' && performance.now() - p.t0 < 400 && Math.hypot(e.clientX - p.bx, e.clientY - p.by) < 24) yolla('dokun', e, p); }
    if (e.pointerId === yurId) { yurId = null; Y.basili = false; } if (p.is === 'kilic') tusBirak('kilic', 'p' + e.pointerId); }
  function tusBas(a, id) { if (!T[a] || kilit) return; if (!D[a].p.size) D[a].bek = 1; D[a].p.add(id); if (a === 'kilic') nisanT = 0; } function tusBirak(a, id) { if (T[a]) D[a].p.delete(id); }
  function hepsiniBirak() { P.clear(); yurId = null; Y.basili = false; AD.forEach(function (a) { D[a].p.clear(); D[a].s = false; D[a].bek = 0; }); tuslariBirak(); sanal.guc = 0; }
  function tuslariBirak() { for (var a in TUT) TUT[a].clear(); nisanT = 0; N.var = false; fareDur = false; }
  addEventListener('pointerdown', bas, { passive: true }); addEventListener('pointermove', kay, { passive: true }); addEventListener('pointerup', birak, { passive: true }); addEventListener('pointercancel', birak, { passive: true });
  addEventListener('blur', hepsiniBirak); document.addEventListener('visibilitychange', function () { if (document.hidden) hepsiniBirak(); });
  ['touchmove', 'gesturestart', 'dblclick'].forEach(function (t) { document.addEventListener(t, function (e) { if (e.cancelable && !(e.target.closest && e.target.closest('.kayar'))) e.preventDefault(); }, { passive: false }); });   // sayfa kaymasın, yakınlaşmasın
  document.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  /* ---------- klavye ve fare: kod → eylem(ler) ---------- */
  var EYLEM = ['ust', 'alt', 'sol', 'sag', 'kilic', 'yuru', 'y1', 'y2', 'y3', 'iksir', 'canta', 'mola'], TUS = {},
    ILK = { ust: 'KeyW', alt: 'KeyS', sol: 'KeyA', sag: 'KeyD', kilic: 'Mouse0', yuru: 'Mouse2', y1: 'Digit1', y2: 'Digit2', y3: 'Digit3', iksir: 'KeyQ', canta: 'KeyI', mola: 'Escape' },
    YEDEK = { ArrowUp: 'ust', ArrowDown: 'alt', ArrowLeft: 'sol', ArrowRight: 'sag', Space: 'kilic', KeyE: 'y1', KeyR: 'y2', KeyF: 'y3', Escape: 'mola' };
  EYLEM.forEach(function (a) { TUT[a] = new Set(); });
  function tuslariOku() { TUS = {}; EYLEM.forEach(function (a) { var k = window.AYAR && AYAR.oku('tus.' + a) || ILK[a]; (TUS[k] || (TUS[k] = [])).push(a); }); for (var y in YEDEK) if (!TUS[y]) TUS[y] = [YEDEK[y]]; }
  tuslariOku(); OLAY.on('ayar', function (o) { if (o && String(o.ad).indexOf('tus.') === 0) { tuslariBirak(); tuslariOku(); } });
  function eylemBas(a, kod) {
    if (a === 'canta') { if (window.CANTA && CANTA.ac) KAYIP.durumu === 'canta' ? CANTA.kapat() : /^(oyun|dev|harita|giris)$/.test(KAYIP.durumu) && CANTA.ac(); return; }
    if (a === 'mola') { if (oyunda() || KAYIP.durumu === 'mola') KAYIP.mola(); return; }
    if (!T[a]) { TUT[a].add(kod); return; } if (kilit || !oyunda()) return; TUT[a].add(kod); D[a].bek = 1;
    if (kod.indexOf('Mouse') === 0) nisanT = .35; else if (a === 'kilic') nisanT = 0; else if (a !== 'iksir' && F.var && performance.now() / 1000 - F.t < 3) nisanT = .2;   // fare elindeyse yetenek de imlece; yalnız klavyeyle oynayanda baktığı yöne
  }
  function kodBirak(kod) { for (var a in TUT) TUT[a].delete(kod); }
  function ayarda() { return !!(window.AYAR_EKRAN && AYAR_EKRAN.acik); }
  /* fare: ikinci düğme pointerdown değil pointermove ile gelir, o yüzden 'buttons' farkına bakılır */
  var FKOD = ['Mouse0', 'Mouse2', 'Mouse1', 'Mouse3', 'Mouse4'];
  function fare(e) {
    if (!F.var || F.x !== e.clientX || F.y !== e.clientY || e.button >= 0) F.t = performance.now() / 1000; F.var = true; F.x = e.clientX; F.y = e.clientY;
    var m = e.type === 'pointercancel' ? 0 : e.buttons, ui = e.button >= 0 && (dinleyen.length > 0 || ayarda() || arayuzde(e));
    for (var i = 0; i < 5; i++) { var b = 1 << i, L; if (!(m & b)) { if (fareM & b) kodBirak(FKOD[i]); } else if (!(fareM & b) && e.button >= 0 && !ui && (L = TUS[FKOD[i]])) for (var j = 0; j < L.length; j++) eylemBas(L[j], FKOD[i]); }
    fareM = m;
  }
  ['mousedown', 'mouseup'].forEach(function (t) { addEventListener(t, function (e) { if (e.button === 1 && t === 'mousedown' || e.button > 2 && TUS['Mouse' + e.button]) e.preventDefault(); }); });   // orta tuş sayfayı kaydırmasın, yan tuş geri gitmesin
  addEventListener('keydown', function (e) {
    var L = TUS[e.code], i; if (/^(Meta|OS)/.test(e.code || e.key)) return tuslariBirak();   // Cmd/Windows basılıyken bırakma haberi gelmez
    if (!L || e.defaultPrevented || ayarda() || e.metaKey || e.ctrlKey && !TUS.ControlLeft && !TUS.ControlRight || e.altKey && !TUS.AltLeft && !TUS.AltRight) return;
    if (e.target && /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return; e.preventDefault();
    for (i = 0; i < L.length; i++) if (!e.repeat) eylemBas(L[i], e.code); else if (!T[L[i]] && L[i] !== 'canta' && L[i] !== 'mola') TUT[L[i]].add(e.code);   // sahneden dönünce basılı duran yürüme tuşu sürsün
  });
  addEventListener('keyup', function (e) { kodBirak(e.code); });
  /* tuş adı: fiziksel yer (e.code) → bu klavyede üstünde yazan harf. Önce öğrenilen, sonra tarayıcının bildirdiği, en son Türkçe Q */
  var HARF = {}, DUZEN = null, ADLAR = { Mouse0: 'Sol tık', Mouse1: 'Orta tık', Mouse2: 'Sağ tık', Mouse3: 'Yan tuş 1', Mouse4: 'Yan tuş 2', Space: 'Boşluk', Escape: 'Esc', Enter: 'Enter', NumpadEnter: 'Sayı Enter', Tab: 'Sekme', Backspace: 'Geri sil', Delete: 'Sil', Insert: 'Ekle', Home: 'Baş', End: 'Son', PageUp: 'Sayfa yukarı', PageDown: 'Sayfa aşağı', CapsLock: 'Büyük harf',
    ShiftLeft: 'Sol Shift', ShiftRight: 'Sağ Shift', ControlLeft: 'Sol Ctrl', ControlRight: 'Sağ Ctrl', AltLeft: 'Alt', AltRight: 'AltGr', MetaLeft: 'Sistem tuşu', MetaRight: 'Sistem tuşu', ContextMenu: 'Menü tuşu', ArrowUp: 'Yukarı ok', ArrowDown: 'Aşağı ok', ArrowLeft: 'Sol ok', ArrowRight: 'Sağ ok',
    NumpadAdd: 'Sayı +', NumpadSubtract: 'Sayı -', NumpadMultiply: 'Sayı *', NumpadDivide: 'Sayı /', NumpadDecimal: 'Sayı ,' },
    TRQ = { BracketLeft: 'Ğ', BracketRight: 'Ü', Semicolon: 'Ş', Quote: 'İ', Comma: 'Ö', Period: 'Ç', Slash: '.', Backslash: ',', Minus: '*', Equal: '-', Backquote: '"', IntlBackslash: '<' };
  addEventListener('keydown', function (e) { if (e.key && e.key.length === 1 && e.key !== ' ' && !e.shiftKey && !e.ctrlKey && !e.altKey && !e.metaKey) HARF[e.code] = e.key; }, true);
  try { if (navigator.keyboard && navigator.keyboard.getLayoutMap) navigator.keyboard.getLayoutMap().then(function (m) { DUZEN = m; }).catch(function () { }); } catch (h) { }
  function tusAdi(k) {
    if (!k) return '—'; if (ADLAR[k]) return ADLAR[k]; var m; if (m = /^Digit(\d)$/.exec(k)) return m[1]; if (m = /^Numpad(\d)$/.exec(k)) return 'Sayı ' + m[1]; if (/^F\d+$/.test(k)) return k;
    var h = HARF[k] || DUZEN && DUZEN.get(k); if (h && h.length === 1) return k === 'KeyI' && h === 'i' ? 'I' : h.toLocaleUpperCase('tr'); return TRQ[k] || ((m = /^Key(.)$/.exec(k)) ? m[1] : k);
  }
  /* imlecin gösterdiği yer: boy=0 ayak bastığı yer (yürüme), boy>0 o yükseklikteki düzlem (yaramazın gövdesine tıklayan arkasındaki yere vurmasın) */
  function imlec(boy) {
    if (!F.var || !window.KAMERA || !KAMERA.yer || !window.OYUNCU) return false; var q = KAMERA.yer(F.x, F.y), k = SAHNE.kamera.position, s = 1; if (!isFinite(q.x) || !isFinite(q.z)) return false;
    if (boy) { var y = window.DUNYA && DUNYA.y ? DUNYA.y(q.x, q.z) || 0 : 0; s = (k.y - OYUNCU.y - boy) / Math.max(.1, k.y - y); } np.x = k.x + (q.x - k.x) * s - OYUNCU.x; np.z = k.z + (q.z - k.z) * s - OYUNCU.z; return true;
  }
  function nisanla(dt) {
    if (TUT.kilic.size && fareTutar('kilic')) nisanT = .35; else if (nisanT > 0) nisanT -= dt;
    N.var = false; if (nisanT <= 0 || kilit || !imlec(.7)) return; var u = Math.hypot(np.x, np.z); if (u > .25) { N.x = np.x / u; N.z = np.z / u; N.var = true; }
  }
  function fareTutar(a) { return TUT[a].has('Mouse0') || TUT[a].has('Mouse1') || TUT[a].has('Mouse2') || TUT[a].has('Mouse3') || TUT[a].has('Mouse4'); }
  OLAY.on('durum', function (d) { if (!/^(oyun|dev)$/.test(d)) hepsiniBirak(); });

  /* ---------- yürüme topu görüntüsü (ARAYUZ kendi çizerse: GIRDI.topGizle = true) ---------- */
  var top = null;
  function topCiz() {
    if (!top) { top = document.createElement('div'); top.id = 'yurume-topu'; top.innerHTML = '<i></i>'; document.body.appendChild(top); }
    var a = Y.basili && oyunda() && !window.GIRDI.topGizle; if (top.acik !== a) { top.acik = a; top.className = a ? 'acik' : ''; } if (!a) return;
    top.style.transform = 'translate(' + Y.mx.toFixed(1) + 'px,' + Y.my.toFixed(1) + 'px)'; top.firstChild.style.transform = 'translate(' + (Y.px - Y.mx).toFixed(1) + 'px,' + (Y.py - Y.my).toFixed(1) + 'px)';
  }
  window.GIRDI = {
    yurume: Y, tus: T, nisan: N, fare: F, tusAdi: tusAdi, topGizle: false, get kilitli() { return kilit; },
    kilitle: function (b) { kilit = !!b; if (b) AD.forEach(function (a) { D[a].bek = 0; }); },
    sanalYuru: function (x, z, guc) { var u = Math.hypot(x, z); sanal.guc = u > 1e-4 ? MV.kis(guc == null ? 1 : guc, 0, 1) : 0; if (u > 1e-4) { sanal.x = x / u; sanal.z = z / u; } },
    sanalTus: function (a, b) { if (!D[a]) return; if (b && !D[a].s && !kilit) { D[a].bek = 1; nisanT = 0; } D[a].s = !!b; },
    dugmeBagla: function (el, a) {
      if (!el || !D[a]) return; el.setAttribute('data-dugme', a); el.style.touchAction = 'none'; var id = new Set();
      el.addEventListener('pointerdown', function (e) { if (e.button > 0) return; e.preventDefault(); id.add(e.pointerId); try { el.setPointerCapture(e.pointerId); } catch (h) { } el.classList.add('bas'); if (oyunda()) tusBas(a, 'd' + e.pointerId); });
      function bit(e) { if (!id.delete(e.pointerId)) return; tusBirak(a, 'd' + e.pointerId); if (!id.size) el.classList.remove('bas'); } ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (t) { el.addEventListener(t, bit); });
    },
    dinle: function (f) { hepsiniBirak(); dinleyen.push(f); return function () { var i = dinleyen.indexOf(f); if (i >= 0) dinleyen.splice(i, 1); }; },
    birak: hepsiniBirak
  };
  KAYIP.sistem('girdi', { sira: 10, guncelle: function (dt) {
    var i, a, t, d; Y.guc = 0; Y.x = Y.z = 0;
    if (!kilit) {
      if (Y.basili) { var dx = Y.px - Y.mx, dy = Y.py - Y.my, u = Math.hypot(dx, dy); if (u > OLU) { Y.x = dx / u; Y.z = dy / u; Y.guc = MV.kis((u - OLU) / (TAM - OLU), .25, 1); } }
      else { var kx = (TUT.sag.size ? 1 : 0) - (TUT.sol.size ? 1 : 0), kz = (TUT.alt.size ? 1 : 0) - (TUT.ust.size ? 1 : 0), ku = Math.hypot(kx, kz); if (ku) { Y.x = kx / ku; Y.z = kz / ku; Y.guc = 1; }
        else if (TUT.yuru.size && imlec(0)) { ku = Math.hypot(np.x, np.z); fareDur = ku < (fareDur ? .6 : .3); if (!fareDur) { Y.x = np.x / ku; Y.z = np.z / ku; Y.guc = MV.kis(ku / 1.3, .35, 1); } }   // imlece varınca durur, titremez
        else if (sanal.guc) { Y.x = sanal.x; Y.z = sanal.z; Y.guc = sanal.guc; } }
    }
    for (i = 0; i < AD.length; i++) { a = AD[i]; t = T[a]; d = D[a]; t.yeni = d.bek > 0 && !kilit; d.bek = 0; t.basili = !kilit && (t.yeni || d.p.size > 0 || TUT[a].size > 0 || d.s); t.t = t.basili ? (t.yeni ? 0 : t.t + dt) : 0; }
    nisanla(dt);
  }, herKare: topCiz });
})();
