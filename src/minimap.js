/* Sağ üstteki mini harita. Sahibi: arayuz. Kuzey sabit, Feza ortada; gidilmemiş yer yumuşak mor sis altında. Yazı yok.
   Zemin bölüm açılırken bir kez boyanır (DUNYA.kur'un ardından), üstü saniyede 15 kez tek 2B tuvale çizilir; kare başına nesne üretilmez.
   MINIMAP.kur(tanim.harita) · .buyut(b) · .buyuk · .olcu() → çizim başına/kare başına ms (deneme)
   Altın yıldız: sıradaki yer (uzaksa kenarda okla) · koruyucunun güler yüzü: onun yeri (alttaki madalyon: bu diyarın işareti) · kırmızı nokta: yaramaz · kalpli nokta: yol arkadaşı · sandık, fener · "?": yakındaki gizli hazine */
(function () {
  'use strict';
  const PI = Math.PI, sin = Math.sin, cos = Math.cos, min = Math.min, max = Math.max, hyp = Math.hypot, Q = 12, Q1 = 6, SQ = 2, PAY = 13, INK = '#4a2440';
  const TEMA = { // yer, yer koyu, dış, dış uzak, kıyı, süs
    orman: ['#b4d684', '#98c26c', '#4fa070', '#429264', '#62ac6a', 'agac'], batik: ['#f6e2b8', '#e8cc98', '#48b8d4', '#3aa2c8', '#a4ecec', 'kule'], bozkir: ['#f8dc8a', '#ecc664', '#e0ac58', '#d29a4a', '#f0d088', 'ot'], dagalti: ['#c2b0ec', '#aa96da', '#7060b6', '#6050a4', '#7c68bc', 'kristal'], buz: ['#f0f9ff', '#d4e9fb', '#8abce8', '#74aade', '#c4e6ff', 'cam'],
    bulut: ['#fff2f8', '#f6dcec', '#90c0f4', '#76aaea', '#deeeff', 'bulut'], kitap: ['#ecc490', '#dcae78', '#a86c7c', '#945c6e', '#b8826a', 'kitap'], vadi: ['#f0ac80', '#e0946a', '#bc647a', '#aa526a', '#ffcc66', 'yuva'], kaf: ['#a0eac4', '#80d6ac', '#48aea2', '#3a9a9c', '#bcf6e0', 'cicek'], tepe: ['#c6c2f2', '#aca6e4', '#565eb8', '#484ea2', '#7074c8', 'yildiz']
  }, DEL = { su: [96, 192, 226], lav: [255, 146, 50], bulut: [236, 248, 255], gece: [52, 50, 106], buz: [196, 232, 255], altin: [255, 206, 84], bal: [255, 190, 70], bosluk: null };
  let kok = null, tuv = null, x = null, Z = null, F = null, fx = null, X0 = 0, Z0 = 0, EN = 0, BOY = 0, disRenk = '#6fa35c', acik = null, sonX = 1e9, sonZ = 1e9, buyuk = false, T = 1, bek = 0, t = 0, px = 0, py = 0, sc = 4, R = 60, dp = 1, boyW = 0, boyH = 0, yolBek = 0, yolN = 0, dersT = 0, sure = 0, cizN = 0, kareN = 0;
  const YX = new Float32Array(60), YZ = new Float32Array(60), S = {}, hr = s => [1, 3, 5].map(i => parseInt(s.substr(i, 2), 16));
  const tuval = (w, h) => { const c = document.createElement('canvas'); c.width = Math.ceil(w); c.height = Math.ceil(h); return c; };
  const hs = (i, j) => { let s = Math.imul(i, 374761393) + Math.imul(j, 668265263) | 0; s = Math.imul(s ^ s >>> 13, 1274126177); return ((s ^ s >>> 16) >>> 0) / 4294967296; };
  const gr = (a, b) => { const i = Math.floor(a), j = Math.floor(b); let f = a - i, g = b - j; f = f * f * (3 - 2 * f); g = g * g * (3 - 2 * g); const p = hs(i, j), q = hs(i, j + 1); return (p + (hs(i + 1, j) - p) * f) * (1 - g) + (q + (hs(i + 1, j + 1) - q) * f) * g; };

  /* ---------- zemin: bölüm açılırken bir kez ---------- */
  function sekil(c, o) { // DUNYA biçimi → tuval yolu (birim: u)
    c.beginPath(); if (o.nok) { const N = o.nok; c.moveTo(N[0][0], N[0][1]); for (let i = 1; i < N.length - 1; i++) c.quadraticCurveTo(N[i][0], N[i][1], (N[i][0] + N[i + 1][0]) / 2, (N[i][1] + N[i + 1][1]) / 2); c.lineTo(N[N.length - 1][0], N[N.length - 1][1]); if (o.en) { c.lineWidth = o.en; c.stroke(); } else { c.closePath(); c.fill(); } }
    else { c.ellipse(o.x, o.z, o.rx || o.r, o.rz || o.r, -(o.yon || 0), 0, 7); c.fill(); }
  }
  const SUS = {
    agac(c, r) { c.fillStyle = r > .5 ? '#4d8a4c' : '#5f9e54'; for (const q of [[-.5, 0, .55], [.5, 0, .55], [0, -.45, .7]]) { c.beginPath(); c.arc(q[0], q[1], q[2], 0, 7); c.fill(); } c.beginPath(); c.arc(0, -.45, .7, PI * 1.05, PI * 1.95); c.stroke(); },
    ot(c, r) { c.strokeStyle = r > .5 ? '#f6d878' : '#e8b850'; c.lineWidth = .26; for (const q of [-.5, 0, .5]) { c.beginPath(); c.moveTo(q * .6, .6); c.quadraticCurveTo(q, -.2, q * 2, -.8 + Math.abs(q) * .5); c.stroke(); } },
    cam(c, r) { c.fillStyle = r > .5 ? '#f4fbff' : '#d4ecff'; for (const q of [[.75, .7], [.55, .1], [.36, -.5]]) { c.beginPath(); c.moveTo(-q[0], q[1]); c.lineTo(0, q[1] - .95); c.lineTo(q[0], q[1]); c.closePath(); c.fill(); c.stroke(); } },
    kule(c, r) { if (r > .42) return SUS.dalga(c); c.fillStyle = '#fff0dc'; c.fillRect(-.4, -.5, .8, 1.3); c.strokeRect(-.4, -.5, .8, 1.3); c.fillStyle = r > .2 ? '#ff9ab8' : '#ffc84a'; c.beginPath(); c.arc(0, -.55, .55, PI, 0); c.closePath(); c.fill(); c.stroke(); },
    kitap(c, r) { c.fillStyle = r > .6 ? '#fff4dc' : r > .3 ? '#ffd9a0' : '#e8c8f0'; c.beginPath(); c.moveTo(0, .5); c.quadraticCurveTo(-.5, .15, -1, .45); c.lineTo(-1, -.55); c.quadraticCurveTo(-.5, -.8, 0, -.45); c.quadraticCurveTo(.5, -.8, 1, -.55); c.lineTo(1, .45); c.quadraticCurveTo(.5, .15, 0, .5); c.fill(); c.stroke(); c.beginPath(); c.moveTo(0, -.45); c.lineTo(0, .5); c.stroke(); },
    yuva(c, r) { c.fillStyle = '#c8804c'; c.beginPath(); c.ellipse(0, .2, .95, .5, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = r > .5 ? '#ffe08a' : '#ffb0a0'; for (const q of [-.35, .3]) { c.beginPath(); c.ellipse(q, -.05, .3, .42, 0, 0, 7); c.fill(); c.stroke(); } },
    cicek(c, r) { c.fillStyle = r > .66 ? '#ff9ad8' : r > .33 ? '#ffe07a' : '#9ae0ff'; for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(sin(i * 1.257) * .45, -cos(i * 1.257) * .45, .34, 0, 7); c.fill(); } c.fillStyle = '#fffbe0'; c.beginPath(); c.arc(0, 0, .26, 0, 7); c.fill(); },
    dalga(c) { c.strokeStyle = '#d8f6fb'; c.lineWidth = .22; c.beginPath(); c.arc(-.6, 0, .6, PI * 1.1, PI * 1.9); c.stroke(); c.beginPath(); c.arc(.6, 0, .6, PI * 1.1, PI * 1.9); c.stroke(); },
    kristal(c, r) { c.fillStyle = r > .5 ? '#7ce0f0' : '#d79cff'; c.beginPath(); c.moveTo(0, -1.1); c.lineTo(.5, -.2); c.lineTo(.3, .7); c.lineTo(-.3, .7); c.lineTo(-.5, -.2); c.closePath(); c.fill(); c.stroke(); },
    bulut(c) { c.fillStyle = '#ffffffd0'; for (const q of [[-.8, 0, .5], [0, -.25, .75], [.8, 0, .5]]) { c.beginPath(); c.arc(q[0], q[1], q[2], 0, 7); c.fill(); } },
    yildiz(c, r) { c.fillStyle = r > .5 ? '#ffe07a' : '#c8b8ff'; c.beginPath(); for (let i = 0; i < 8; i++) { const a = i * PI / 4, q = i % 2 ? .22 : .7; c.lineTo(sin(a) * q, -cos(a) * q); } c.closePath(); c.fill(); }
  };
  async function kur(h) {
    if (!h || !h.sinir || !window.DUNYA) { Z = null; return; } const ad = window.BOLUM && BOLUM.simdi ? BOLUM.simdi.ad : h.tema, P = TEMA[ad] || TEMA[h.tema] || TEMA.orman, s = h.sinir; X0 = s[0] - PAY; Z0 = s[1] - PAY; EN = s[2] - s[0] + 2 * PAY; BOY = s[3] - s[1] + 2 * PAY; disRenk = P[3];
    const C = P.slice(0, 5).map(hr), w = Math.ceil(EN * Q1), b = Math.ceil(BOY * Q1), a = tuval(w, b), ac = a.getContext('2d'), I = ac.createImageData(w, b), D = I.data, m = tuval(w, b), mc = m.getContext('2d', { willReadFrequently: true });
    mc.setTransform(Q1, 0, 0, Q1, -X0 * Q1, -Z0 * Q1); mc.lineCap = mc.lineJoin = 'round'; for (const o of h.delik || []) { let d = DEL[o.tur || h.delikTur || 'su']; if (!d) continue; if (ad === 'vadi' && d === DEL.su) d = DEL.altin; mc.fillStyle = mc.strokeStyle = 'rgb(' + d + ')'; sekil(mc, o); } const M = mc.getImageData(0, 0, w, b).data;
    for (let j = 0, k = 0; j < b; j++) {
      if (j % 90 === 89) await MV.nefes(0); const wz = Z0 + j / Q1;
      for (let i = 0; i < w; i++, k += 4) {
        const wx = X0 + i / Q1, d = DUNYA.mesafe(wx, wz), n = gr(wx * .55, wz * .55), g = .95 + .08 * gr(wx * 2.3 + 40, wz * 2.3); let A, B, u;
        if (d > 0) { A = C[0]; B = C[1]; u = max(1 - min(1, d / .9), n > .55 ? min(1, (n - .55) * 5) * .6 : 0); } else { A = d > -1.1 ? C[4] : C[2]; B = d > -1.1 ? C[2] : C[3]; u = d > -1.1 ? min(1, -d / 1.1) * .6 : min(1, max(0, (-d - 1.1) / 7) * .8 + (n - .5) * .5); if (u < 0) u = 0; }
        let r = A[0] + (B[0] - A[0]) * u, e = A[1] + (B[1] - A[1]) * u, f = A[2] + (B[2] - A[2]) * u; if (d <= 0 && M[k + 3] > 60) { const q = n > .55 ? 1.05 : 1; r = M[k] * q; e = M[k + 1] * q; f = M[k + 2] * q; }
        const c = 1 - min(1, Math.abs(d + .16) / .48); if (c > 0) { const q = min(1, c * 1.5) * .85; r += (74 - r) * q; e += (36 - e) * q; f += (64 - f) * q; } let G = g; const ke = min(i, w - 1 - i, j, b - 1 - j) / Q1; if (ke < 6) { const q = 1 - ke / 6, v = q * q * (3 - 2 * q); r += (C[3][0] - r) * v; e += (C[3][1] - e) * v; f += (C[3][2] - f) * v; G += (1 - G) * v; } // kenarda dış renge erir: dikiş çizgisi görünmez
        D[k] = r * G; D[k + 1] = e * G; D[k + 2] = f * G; D[k + 3] = 255;
      }
    }
    ac.putImageData(I, 0, 0); await MV.nefes(0); const z = tuval(EN * Q, BOY * Q), c = z.getContext('2d'); c.imageSmoothingQuality = 'high'; c.drawImage(a, 0, 0, w * Q / Q1, b * Q / Q1); c.setTransform(Q, 0, 0, Q, -X0 * Q, -Z0 * Q); c.lineCap = c.lineJoin = 'round';
    for (const q of [['#8a5a2a', .62, .5], ['#ffeeb4', .62, 0]]) { c.strokeStyle = q[0]; for (const y of h.yollar || []) if (y.nok) sekil(c, { nok: y.nok, en: Math.min(2.6, (y.en || 3) * q[1]) + q[2] }); }      // yolun açık izi
    const f = SUS[P[5]]; for (let zz = Z0 + 1.5; zz < Z0 + BOY - 1; zz += 4.6) for (let xx = X0 + 1.5; xx < X0 + EN - 1; xx += 5) { const r = hs(xx * 7 | 0, zz * 5 | 0), ax = xx + (r - .5) * 3.4, az = zz + (hs(zz * 3 | 0, xx * 9 | 0) - .5) * 3; if (r > .72 || DUNYA.mesafe(ax, az) > -1.9 || M[(min(b - 1, (az - Z0) * Q1 | 0) * w + min(w - 1, (ax - X0) * Q1 | 0)) * 4 + 3] > 60) continue; c.save(); c.translate(ax, az); c.scale(1.35 + r * .7, 1.35 + r * .7); c.strokeStyle = INK + '99'; c.lineWidth = .16; f(c, r / .72); c.restore(); }
    if (kok) muhur(); F = tuval(EN * SQ, BOY * SQ); fx = F.getContext('2d'); fx.fillStyle = 'rgba(226,206,255,.54)'; fx.fillRect(0, 0, F.width, F.height); fx.globalCompositeOperation = 'destination-out'; fx.setTransform(SQ, 0, 0, SQ, -X0 * SQ, -Z0 * SQ);
    acik = fx.createRadialGradient(0, 0, 8, 0, 0, 13); acik.addColorStop(0, '#000f'); acik.addColorStop(1, '#0000'); sonX = sonZ = 1e9; yolN = 0; Z = z; bek = 0;
  }

  /* ---------- küçük damgalar: bir kez ---------- */
  function damga() {
    const y = (ad, n, f) => { const c = tuval(n, n), k = c.getContext('2d'); k.scale(n / 100, n / 100); k.lineJoin = k.lineCap = 'round'; f(k); S[ad] = c; };
    const daire = (k, r, a) => { k.beginPath(); k.arc(50, 50, r, 0, 7); k.fillStyle = a; k.fill(); };
    S.yildiz = IKON.ad('yildiz', 64); S.sandik = IKON.ad('sandik', 64); S.fener = IKON.ad('fener', 64);
    y('kirmizi', 40, k => { const g = k.createRadialGradient(50, 50, 8, 50, 50, 50); g.addColorStop(0, '#ff6a5a'); g.addColorStop(.42, '#f0463c'); g.addColorStop(.56, '#f0463c77'); g.addColorStop(1, '#f0463c00'); daire(k, 50, g); });
    y('hale', 96, k => { const g = k.createRadialGradient(50, 50, 10, 50, 50, 50); g.addColorStop(0, '#fff6b8'); g.addColorStop(.5, '#ffe06a99'); g.addColorStop(1, '#ffd84a00'); daire(k, 50, g); });
    y('ok', 64, k => { k.beginPath(); k.moveTo(50, 6); k.lineTo(92, 74); k.lineTo(50, 56); k.lineTo(8, 74); k.closePath(); k.fillStyle = '#ffd23a'; k.strokeStyle = '#2b1540'; k.lineWidth = 11; k.stroke(); k.fill(); });
    y('soru', 72, k => { daire(k, 46, '#2b1540'); daire(k, 38, '#a45af0'); k.strokeStyle = '#fff6c8'; k.lineWidth = 12; k.beginPath(); k.moveTo(35, 40); k.bezierCurveTo(35, 18, 67, 20, 65, 40); k.bezierCurveTo(64, 50, 50, 50, 50, 61); k.stroke(); k.beginPath(); k.arc(50, 77, 6.5, 0, 7); k.fillStyle = '#fff6c8'; k.fill(); });
    const dost = { piril: '#a86cf0', bilbo: '#9a5a2e', baba: '#f08a2a', kartal: '#3aa8e8', hala: '#2fbf86' }; for (const a in dost) y('d_' + a, 48, k => { daire(k, 48, '#2b1540'); daire(k, 38, dost[a]); k.fillStyle = '#fff'; k.beginPath(); k.moveTo(50, 74); k.bezierCurveTo(16, 50, 28, 26, 50, 42); k.bezierCurveTo(72, 26, 84, 50, 50, 74); k.fill(); });
yuzCiz();
  }
  /* seçilen kahramanın başı; şapkası, boynuzu dairenin üstünden taşar */
  function yuzCiz() {
    const r = new Image(); r.onload = () => { const c = tuval(160, 160), k = c.getContext('2d'); k.scale(1.6, 1.6); const da = (q, a) => { k.beginPath(); k.arc(50, 62, q, 0, 7); k.fillStyle = a; k.fill(); }; da(38, '#2b1540'); da(35, '#ffd23a'); da(30, '#9fe0f4'); k.beginPath(); k.rect(0, 0, 100, 62); k.arc(50, 62, 31, 0, PI); k.clip(); k.imageSmoothingQuality = 'high'; k.drawImage(r, 8, -8, 84, 84 * r.height / r.width); S.yuz = c; bek = 0; }; r.src = ARAYUZ.portre();
  }
  OLAY.on('sinif', () => { if (kok) yuzCiz(); });
  const dev = ad => S[ad] || (S[ad] = IKON.ad('k_' + ad, 128));

  /* ---------- yer ---------- */
  function elKur() {
    kok = document.createElement('div'); kok.className = 'ar-d ar-mini'; kok.setAttribute('data-dugme', 'mini'); tuv = document.createElement('canvas'); tuv.className = 'mh'; x = tuv.getContext('2d'); kok.appendChild(tuv); kok.appendChild(IKON.ad('cerceveHarita', 280)); muhur(); ARAYUZ.kok.appendChild(kok); damga(); olc();
    kok.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); kok.classList.add('bas'); buyut(!buyuk); }); ['pointerup', 'pointercancel', 'pointerleave'].forEach(a => kok.addEventListener(a, () => kok.classList.remove('bas'))); addEventListener('resize', () => { boyW = 0; });
  }
  /* çerçevenin altındaki madalyon: bu diyarın işareti */
  function muhur() { const ad = window.BOLUM && BOLUM.simdi && BOLUM.simdi.ad; if (!ad || !window.DIYAR || !DIYAR[ad] || kok.muh === ad) return; kok.muh = ad; const e = kok.querySelector('.muh'); if (e) e.remove(); const c = IKON.isaret(ad, 64); c.classList.add('muh'); kok.appendChild(c); }
  function olc() { // tuval boyu ekrandaki son boyuna eşit; büyüyünce aynı ölçekle daha geniş yer görünür
    boyW = innerWidth; boyH = innerHeight; const w = kucukBoy(), g = w * (buyuk ? BUY() : 1) * .95; dp = min(2, devicePixelRatio || 1); tuv.width = tuv.height = Math.round(g * dp); R = g / 2; sc = w * .475 / (w < 120 ? 19 : w < 200 ? 24 : 27); T = max(.52, w / 290) * (buyuk ? 1.15 : 1); if (buyuk) sc *= 1.15;
  }
  const BUY = () => innerHeight <= 500 ? 1.25 : 1.35;
  const kucukBoy = () => innerHeight <= 500 ? 88 : innerHeight > innerWidth ? 164 : min(265, 62 + min(innerWidth, innerHeight) * .195)   /* arayuz.css --mp ile aynı */;
  function buyut(b) {
    const B = window.BOLUM && BOLUM.simdi; if (b && (!B || B.evre === 'dev' || KAYIP.durumu !== 'oyun')) b = false; if (window.SES) SES.cal(b ? 'ac' : 'kapat', { guc: .6 }); if (b === buyuk || !kok) return; buyuk = b; kok.classList.toggle('buyuk', b); ARAYUZ.kok.classList.toggle('mbuyuk', b); olc(); yolBek = 0; bek = 0; if (b && B.evre === 'gez') B.izBek = .01;   // yerdeki altın iz de yanar
  }

  /* ---------- çizim ---------- */
  function yolBul(h) { let a = OYUNCU.x, b = OYUNCU.z; yolN = 0; for (let i = 0; i < 60; i++) { const p = DUNYA.yol(a, b, h.x, h.z), u = hyp(p.x - a, p.z - b); if (!(u > .25)) break; const k = min(1, 1.5 / u); a += (p.x - a) * k; b += (p.z - b) * k; YX[i] = a; YZ[i] = b; yolN = i + 1; if (hyp(YX[0] - a, YZ[0] - b) > 34) break; } }
  function koy(c, wx, wz, b) { const u = (wx - OYUNCU.x) * sc, v = (wz - OYUNCU.z) * sc; if (u * u + v * v > (R + b * .3) * (R + b * .3)) return false; x.drawImage(c, u - b / 2, v - b / 2, b, b); return true; }
  function kenar(c, wx, wz, b, ok) { // uzaktaysa çerçevenin dibine yaslanır, dışarı bakan ok
    let u = (wx - OYUNCU.x) * sc, v = (wz - OYUNCU.z) * sc; const d = hyp(u, v), en = R - b * .5 - (ok ? 9 * T : 0); if (d > en) { u *= en / d; v *= en / d; if (ok) { const a = Math.atan2(u, -v), q = R - 7 * T + 1.5 * sin(t * 7), o = 15 * T; x.save(); x.rotate(a); x.drawImage(S.ok, -o / 2, -q - o / 2, o, o); x.restore(); } } x.drawImage(c, u - b / 2, v - b / 2, b, b); PT.x = u; PT.y = v;
  }
  function parca(c, q) { // yalnız görünen dilim
    const r = R / sc + .5, a = max(0, Math.floor((OYUNCU.x - r - X0) * q)), b = max(0, Math.floor((OYUNCU.z - r - Z0) * q)), e = min(c.width, Math.ceil((OYUNCU.x + r - X0) * q)) - a, f = min(c.height, Math.ceil((OYUNCU.z + r - Z0) * q)) - b; if (e > 0 && f > 0) x.drawImage(c, a, b, e, f, (X0 + a / q - OYUNCU.x) * sc, (Z0 + b / q - OYUNCU.z) * sc, e / q * sc, f / q * sc);
  }
  const PT = { x: 0, y: 0 }; let cx0 = 1e9, cz0 = 0;   // yürürken harita her karede kayar, dururken saniyede 15 kez yenilenir
  function ciz() {
    const O = OYUNCU, B = BOLUM.simdi, w = tuv.width; if (!B) return;
    if (hyp(O.x - sonX, O.z - sonZ) > .6) { sonX = O.x; sonZ = O.z; fx.save(); fx.translate(O.x, O.z); fx.fillStyle = acik; fx.fillRect(-13, -13, 26, 26); fx.restore(); }
    x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = disRenk; x.fillRect(0, 0, w, w); x.fillStyle = 'rgba(226,206,255,.54)'; x.fillRect(0, 0, w, w); x.setTransform(dp, 0, 0, dp, w / 2, w / 2); parca(Z, Q); parca(F, SQ);
    const gez = B.evre === 'gez', h = gez ? BOLUM.hedef() : null, n = 1 + .10 * sin(t * 5); let i, L;
    if (buyuk && h) { if (yolBek <= 0) { yolBek = .8; yolBul(h); } for (i = 0; i < yolN; i++) { const q = (2.6 + 1.3 * max(0, sin(t * 7 - i * .8))) * T; x.fillStyle = '#7a3a10'; x.beginPath(); x.arc((YX[i] - O.x) * sc, (YZ[i] - O.z) * sc, q + 1.3, 0, 7); x.fill(); x.fillStyle = '#ffe04a'; x.beginPath(); x.arc((YX[i] - O.x) * sc, (YZ[i] - O.z) * sc, q, 0, 7); x.fill(); } }
    L = B.tanim.fenerler; if (L) for (i = 0; i < L.length; i++) koy(S.fener, L[i].x === undefined ? L[i][0] : L[i].x, L[i].z === undefined ? L[i][1] : L[i].z, 30 * T);
    L = B.sandiklar; for (i = 0; i < L.length; i++) { const s = L[i]; if (!s || s.acik) continue; const u = hyp(s.x - O.x, s.z - O.z); if (s.tur === 'gizli') { if (u < 7) koy(S.soru, s.x, s.z, 26 * T * (1 + .18 * sin(t * 8))); } else { if (u < 11) s._mg = 1; if (s._mg) koy(S.sandik, s.x, s.z, 30 * T); } }
    L = window.SAVAS ? SAVAS.varliklar : null; if (L) for (i = 0; i < L.length; i++) { const v = L[i]; if (v.gizli && v.tur === 'duvar' && v.can > 0 && hyp(v.x - O.x, v.z - O.z) < 7) koy(S.soru, v.x, v.z, 26 * T * (1 + .18 * sin(t * 8))); }
    const da = B.tanim.devAlani, dA = B.tanim.dev, dH = h && h.tur === 'dev', D = B.evre === 'dev' && window.DEV && DEV.simdi && DEV.simdi.x !== undefined ? DEV.simdi : da; if (D && B.evre !== 'bitti' && dA && IKON.SIMGE['k_' + dA]) { const b = (dH || B.evre === 'dev' ? 60 * n : 48) * T; if (dH || B.evre === 'dev') { kenar(S.hale, D.x, D.z, b * 1.6, false); kenar(dev(dA), D.x, D.z, b, dH); } else koy(dev(dA), D.x, D.z, b); }
    L = window.DUSMAN && DUSMAN.canli; if (L) { let yk = null, yu = 1e9; for (i = 0; i < L.length; i++) { const d = L[i]; if (!(d.can > 0)) continue; const u = hyp(d.x - O.x, d.z - O.z); if (u < yu) { yu = u; yk = d; } if (u < 34) { const b = (d.seckin ? 30 : 23) * T, k = max(1, 30 * T / max(1, u * sc)); koy(S.kirmizi, O.x + (d.x - O.x) * k, O.z + (d.z - O.z) * k, b); } } if (yk && yu * sc > R && B.evre === 'savas') kenar(S.kirmizi, yk.x, yk.z, 16 * T * n, false); }
    const y = window.YOLDAS && YOLDAS.simdi; if (y && !y.gizli && S['d_' + y.ad]) koy(S['d_' + y.ad], y.x, y.z, 18 * T);
    if (h && !dH) { kenar(S.hale, h.x, h.z, 56 * T * n, false); kenar(S.yildiz, h.x, h.z, 40 * T * n, true); }
    x.save(); x.rotate(PI - (O.yon || 0)); x.drawImage(S.ok, -9 * T, -31 * T, 18 * T, 18 * T); x.restore(); if (S.yuz) x.drawImage(S.yuz, -28 * T, -34.7 * T, 56 * T, 56 * T);
  }
  function herKare(dt) {
    const B = window.BOLUM && BOLUM.simdi, var_ = !!(Z && B && B.hazir); if (!kok) { if (!var_ || !window.ARAYUZ || !ARAYUZ.kok) return; elKur(); }
    if (var_ !== kok.var_) { kok.var_ = var_; kok.classList.toggle('yok', !var_); } if (!var_ || !/^(oyun|dev)$/.test(KAYIP.durumu)) { if (buyuk && KAYIP.durumu !== 'mola') buyut(false); return; }
    t += dt; kareN++; if (boyW !== innerWidth || boyH !== innerHeight) olc(); if (buyuk && B.evre !== 'gez' && B.evre !== 'savas') buyut(false); yolBek -= dt; const kay = hyp(OYUNCU.x - cx0, OYUNCU.z - cz0) * sc > .2; if ((bek -= dt) > 0 && !kay) return; if (bek <= 0) dersT += 1 / 15; if (bek <= 0) bek = 1 / 15; cx0 = OYUNCU.x; cz0 = OYUNCU.z; const a = performance.now(); ciz(); sure += performance.now() - a; cizN++;
    /* ilk kez: el + tek söz */
    if (dersT > 1 && B.evre === 'gez' && B.t > 5 && window.DERS && DERS.biliyor('yuru') && !DERS.biliyor('harita')) { dersT = 0; const t0 = t; DERS.ver({ ad: 'harita', soz: 'harita_mini', dugme: 'mini', hak: 2, sn: 9, ok: () => buyuk || t - t0 > 5.5 }); }
  }
  OLAY.on('durum', () => { if (kok && buyuk && window.KAYIP && !/^(oyun|mola)$/.test(KAYIP.durumu)) buyut(false); });
  if (window.DUNYA && DUNYA.kur) { const eski = DUNYA.kur; DUNYA.kur = async function (h) { try { await isit(window.BOLUM && BOLUM.simdi); } catch (e) { MV.hata(e, 'minimap ısıtma'); } const r = await eski.apply(this, arguments); try { await kur(h); } catch (e) { Z = null; KAYIP.hata('MINIMAP.kur', e); } return r; }; }
  /* çerçeve ve koruyucunun resmi perde altında hazır olsun (dünyadan ÖNCE: ekran kartı boşken resmi geri okumak ucuz; çerçeve açılışta çizilir) */
  if (MV.hazirlik) MV.hazirlik.push(async () => { await MV.nefes(0); if (window.IKON) IKON.ad('cerceveHarita', 280); });
  async function isit(b) { if (!kok && window.ARAYUZ && ARAYUZ.kok) { await MV.nefes(0); elKur(); } const dA = b && b.tanim && b.tanim.dev; if (dA && IKON.SIMGE['k_' + dA]) { await MV.nefes(0); dev(dA); } }
  window.MINIMAP = { kur, buyut, get buyuk() { return buyuk; }, olcu: () => ({ cizim: +(sure / max(1, cizN)).toFixed(3), kare: +(sure / max(1, kareN)).toFixed(3), n: cizN }), get zemin() { return Z; } };
  KAYIP.sistem('minimap', { sira: 81, herKare: dt => { try { herKare(dt); } catch (e) { MV.hata(e, 'minimap'); Z = null; } } });
})();
