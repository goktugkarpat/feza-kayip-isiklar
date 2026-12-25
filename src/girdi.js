/* Girdi: çok parmak. Sahibi: motor.
   Sol %55'te boş yere değen parmak = yürüme topu (merkez değdiği yer, 26 px ölü bölge, 90 px tam hız, merkez parmağı izler). Sağdaki boşluğa değen parmak = kılıç (küçük el düğmeyi ıskalayınca da vursun).
   GIRDI.yurume = {x,z,guc:0..1,basili, mx,my,px,py}  (m: topun merkezi, p: parmak; px) · GIRDI.tus.kilic|buyu|iksir = {basili,yeni,t}  yeni: yalnız basıldığı ilk oyun adımında doğru, t: basılı kaç sn
   GIRDI.dugmeBagla(el, 'kilic'|'iksir'|'y1'|'y2'|'y3') · GIRDI.sanalYuru(x,z,guc) · GIRDI.sanalTus(ad,bool) · GIRDI.kilitle(bool)
   GIRDI.dinle(f) → bırakma işlevi. Dinleyen varken yürüme/kılıç gelmez; f({tur:'bas'|'surukle'|'birak'|'dokun', x,y,dx,dy,sure}) (paylaşılan nesne, saklama)
   Klavye: oklar/WASD, boşluk=kılıç, E/R/F ya da 1/2/3=yetenekler, Q=iksir, I=çanta, Esc=mola */
(function () {
  'use strict';
  var OLU = 26, TAM = 90, SOL = .55;
  var Y = { x: 0, z: 0, guc: 0, basili: false, mx: 0, my: 0, px: 0, py: 0 }, AD = ['kilic', 'buyu', 'iksir', 'y1', 'y2', 'y3'], T = {}, D = {}, tusK = {}, yurId = null, kilit = false, dinleyen = [], P = new Map(), sanal = { x: 0, z: 0, guc: 0 }, kilicP = new Set();
  AD.forEach(function (a) { T[a] = { basili: false, yeni: false, t: 0 }; D[a] = { p: new Set(), k: false, s: false, bek: 0 }; });
  var o = { tur: '', x: 0, y: 0, dx: 0, dy: 0, sure: 0 };
  function yolla(tur, e, p) { var f = dinleyen[dinleyen.length - 1]; if (!f) return; o.tur = tur; o.x = e.clientX; o.y = e.clientY; if (tur === 'surukle') { o.dx = o.x - p.x; o.dy = o.y - p.y; } else { o.dx = p ? o.x - p.bx : 0; o.dy = p ? o.y - p.by : 0; } o.sure = p ? (performance.now() - p.t0) / 1000 : 0; try { f(o); } catch (h) { KAYIP.hata('GIRDI dinleyici', h); } }
  function oyunda() { return /^(oyun|dev)$/.test(KAYIP.durumu); }
  function bas(e) {
    if (e.button > 0 || e.target.closest && e.target.closest('button,a,input,[data-dugme],.dugme')) return; var p = { x: e.clientX, y: e.clientY, bx: e.clientX, by: e.clientY, t0: performance.now(), is: '' }; P.set(e.pointerId, p);
    if (dinleyen.length) { p.is = 'dinle'; return yolla('bas', e, p); }
    if (!oyunda()) return;
    if (e.clientX < innerWidth * SOL) { if (yurId === null) { yurId = e.pointerId; p.is = 'yuru'; Y.mx = Y.px = p.x; Y.my = Y.py = p.y; Y.basili = true; } }
    else { p.is = 'kilic'; tusBas('kilic', 'p' + e.pointerId); }
  }
  function kay(e) { var p = P.get(e.pointerId); if (!p) return; if (p.is === 'dinle') yolla('surukle', e, p); p.x = e.clientX; p.y = e.clientY;
    if (e.pointerId === yurId) { Y.px = p.x; Y.py = p.y; var dx = Y.px - Y.mx, dy = Y.py - Y.my, u = Math.hypot(dx, dy); if (u > TAM) { Y.mx = Y.px - dx / u * TAM; Y.my = Y.py - dy / u * TAM; } } }
  function birak(e) { var p = P.get(e.pointerId); if (!p) return; P.delete(e.pointerId); if (p.is === 'dinle') { yolla('birak', e, p); if (e.type === 'pointerup' && performance.now() - p.t0 < 400 && Math.hypot(e.clientX - p.bx, e.clientY - p.by) < 24) yolla('dokun', e, p); }
    if (e.pointerId === yurId) { yurId = null; Y.basili = false; } if (p.is === 'kilic') tusBirak('kilic', 'p' + e.pointerId); }
  function tusBas(a, id) { if (!T[a] || kilit) return; if (!D[a].p.size) D[a].bek = 1; D[a].p.add(id); } function tusBirak(a, id) { if (T[a]) D[a].p.delete(id); }
  function hepsiniBirak() { P.clear(); yurId = null; Y.basili = false; AD.forEach(function (a) { D[a].p.clear(); D[a].k = D[a].s = false; D[a].bek = 0; }); tusK = {}; sanal.guc = 0; }
  addEventListener('pointerdown', bas, { passive: true }); addEventListener('pointermove', kay, { passive: true }); addEventListener('pointerup', birak, { passive: true }); addEventListener('pointercancel', birak, { passive: true });
  addEventListener('blur', hepsiniBirak); document.addEventListener('visibilitychange', function () { if (document.hidden) hepsiniBirak(); });
  ['touchmove', 'gesturestart', 'dblclick'].forEach(function (t) { document.addEventListener(t, function (e) { if (e.cancelable && !(e.target.closest && e.target.closest('.kayar'))) e.preventDefault(); }, { passive: false }); });   // sayfa kaymasın, yakınlaşmasın
  document.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  var TUS = { ArrowLeft: 'sol', KeyA: 'sol', ArrowRight: 'sag', KeyD: 'sag', ArrowUp: 'ust', KeyW: 'ust', ArrowDown: 'alt', KeyS: 'alt', Space: 'kilic', KeyE: 'y1', KeyR: 'y2', KeyF: 'y3', Digit1: 'y1', Digit2: 'y2', Digit3: 'y3', KeyQ: 'iksir' };
  addEventListener('keydown', function (e) { var k = TUS[e.code]; if (k) { e.preventDefault(); if (e.repeat) return; if (T[k]) { if (!kilit && oyunda()) { D[k].k = true; D[k].bek = 1; } } else tusK[k] = 1; } else if (e.repeat) return; else if (e.code === 'KeyI') { if (window.CANTA && CANTA.ac) KAYIP.durumu === 'canta' ? CANTA.kapat() : /^(oyun|dev|harita|giris)$/.test(KAYIP.durumu) && CANTA.ac(); } else if (e.code === 'Escape' && (oyunda() || KAYIP.durumu === 'mola')) KAYIP.mola(); });
  addEventListener('keyup', function (e) { var k = TUS[e.code]; if (!k) return; if (T[k]) D[k].k = false; else tusK[k] = 0; });
  OLAY.on('durum', function (d) { if (!/^(oyun|dev)$/.test(d)) hepsiniBirak(); });

  /* ---------- yürüme topu görüntüsü (ARAYUZ kendi çizerse: GIRDI.topGizle = true) ---------- */
  var top = null;
  function topCiz() {
    if (!top) { top = document.createElement('div'); top.id = 'yurume-topu'; top.innerHTML = '<i></i>'; document.body.appendChild(top); }
    var a = Y.basili && oyunda() && !window.GIRDI.topGizle; if (top.acik !== a) { top.acik = a; top.className = a ? 'acik' : ''; } if (!a) return;
    top.style.transform = 'translate(' + Y.mx.toFixed(1) + 'px,' + Y.my.toFixed(1) + 'px)'; top.firstChild.style.transform = 'translate(' + (Y.px - Y.mx).toFixed(1) + 'px,' + (Y.py - Y.my).toFixed(1) + 'px)';
  }
  window.GIRDI = {
    yurume: Y, tus: T, topGizle: false, get kilitli() { return kilit; },
    kilitle: function (b) { kilit = !!b; if (b) AD.forEach(function (a) { D[a].bek = 0; }); },
    sanalYuru: function (x, z, guc) { var u = Math.hypot(x, z); sanal.guc = u > 1e-4 ? MV.kis(guc == null ? 1 : guc, 0, 1) : 0; if (u > 1e-4) { sanal.x = x / u; sanal.z = z / u; } },
    sanalTus: function (a, b) { if (!D[a]) return; if (b && !D[a].s && !kilit) D[a].bek = 1; D[a].s = !!b; },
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
      else { var kx = (tusK.sag ? 1 : 0) - (tusK.sol ? 1 : 0), kz = (tusK.alt ? 1 : 0) - (tusK.ust ? 1 : 0), ku = Math.hypot(kx, kz); if (ku) { Y.x = kx / ku; Y.z = kz / ku; Y.guc = 1; } else if (sanal.guc) { Y.x = sanal.x; Y.z = sanal.z; Y.guc = sanal.guc; } }
    }
    for (i = 0; i < AD.length; i++) { a = AD[i]; t = T[a]; d = D[a]; t.yeni = d.bek > 0 && !kilit; d.bek = 0; t.basili = !kilit && (t.yeni || d.p.size > 0 || d.k || d.s); t.t = t.basili ? (t.yeni ? 0 : t.t + dt) : 0; }
  }, herKare: topCiz });
})();
