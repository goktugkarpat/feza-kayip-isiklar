/* Savaş ve macera hareketleri (Feza). Sahibi: yetenek. Adlar 'sv_' önekiyle kayıtlıdır; FEZA k.oynat('vur1') öneki kendisi ekler.
   Kanallar iskelet.js başlığında. Ek: wx wy wz = silahın gösterdiği yön (dışa/sağa, yukarı, ileri; göğüs çerçevesi). bas: ayaklar yere göre (1) ya da kalçaya göre (0). yat: kalça yere iner.
   tam:true = yürürken de bütün gövde. temas = vuruş ânı (sn). iz:[a,b] = silah izinin görüneceği aralık (sn). */
(function () {
  'use strict';
  const PI = Math.PI, TAU = PI * 2, sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, yum = HAREKET.yum, L = HAREKET.liste, BOS = {};
  const DIN = Object.assign({}, HAREKET.DIN, { lx: .4, ly: -.62, lz: .3, rx: .42, ry: -.5, rz: .35, bas: 1, yat: 0, alx: 0, arx: 0, gul: undefined });
  function egri(K, c, sure, dongu, tut, son) {
    const T = [], D = [], d0 = son && son[c] !== undefined ? son[c] : DIN[c] === undefined ? .35 : DIN[c]; for (const [t, o] of K) if (o[c] !== undefined) { T.push(t); D.push(o[c]); } if (!T.length) return null;
    if (dongu) { if (T[0] > 0) { T.unshift(0); D.unshift(D[0]); } if (T[T.length - 1] < sure) { T.push(sure); D.push(D[0]); } } else { if (T[0] > 0) { T.unshift(0); D.unshift(d0); } if (!tut && T[T.length - 1] < sure) { T.push(sure); D.push(d0); } }
    const n = T.length, M = new Array(n).fill(0); for (let i = 1; i < n - 1; i++) { const a = (D[i] - D[i - 1]) / (T[i] - T[i - 1] || 1e-6), b = (D[i + 1] - D[i]) / (T[i + 1] - T[i] || 1e-6); M[i] = a * b <= 0 ? 0 : 2 * a * b / (a + b); } return { c, T, D, M, n };
  }
  function oku(z, t) { const T = z.T, n = z.n; if (t <= T[0]) return z.D[0]; if (t >= T[n - 1]) return z.D[n - 1]; let i = 1; while (T[i] < t) i++; const a = i - 1, S = T[i] - T[a], u = (t - T[a]) / (S || 1e-6), u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * z.D[a] + (u3 - 2 * u2 + u) * S * z.M[a] + (3 * u2 - 2 * u3) * z.D[i] + (u3 - u2) * S * z.M[i]; }
  function bitir(h, k, bas, yat) { const b = k.bacakM || k.boy * .25, kal = k.kalcaY / k.boy || .3; if (yat) h.ky += (.12 - kal - h.ky) * yat; if (bas) { const d = h.ky * k.boy / b * bas; h.aly -= d; h.ary -= d; } h.arx = -h.arx; }
  const KAN = Object.keys(HAREKET.DIN).concat(['bas', 'yat']);
  function poz(ad, o, K, ek) {
    const iz = KAN.map(c => egri(K, c, o.sure, o.dongu, o.tut, o.son)).filter(Boolean);
    HAREKET.ekle('sv_' + ad, Object.assign({ gec: .07, cik: .2, hile: false }, o, { f(h, p, t, v, k) {
      const s = o.dongu ? t % o.sure : min(t, o.sure); let bas = 1, yat = 0; h.lx = DIN.lx; h.ly = DIN.ly; h.lz = DIN.lz; h.rx = DIN.rx; h.ry = DIN.ry; h.rz = DIN.rz;
      for (const z of iz) { const d = oku(z, s); if (z.c === 'bas') bas = d; else if (z.c === 'yat') yat = d; else h[z.c] = d; } h.sert = 1; if (ek) ek(h, s, v || BOS, k); bitir(h, k, bas, yat);
    } }));
  }
  HAREKET.savasPoz = poz;

  /* ══════ ORTAK (bütün karakterler): dur, kos. Futbol dosyasından taşındı; hareket_oyun.js yüklüyse onunki kalır ══════ */
  if (!L.kos) (() => { const kis = (v, a, b) => v < a ? a : v > b ? b : v, kar = (a, b, t) => a + (b - a) * t, bacak = k => k.bacakM || k.boy * .3; const bitir = (h, k, bas) => { if (bas) { const d = h.ky * k.boy / bacak(k) * bas; h.aly -= d; h.ary -= d; } h.arx = -h.arx; };
  /* ══════════ DURMA ══════════ */
  HAREKET.ekle('dur', { sure: 2.4, dongu: true, gec: .16, f(h, p, t, v, k) {
    const y = k.huy || BOS, s = sin(TAU * p), s2 = sin(TAU * p * .5 + (k.no || 0)), sal = 1 + (y.sallan || 0) * 2;
    h.ky = -.012 + .007 * s; h.ez = .012 * s; h.grol = .03 * s2 * sal; h.rol = .012 * s2 * sal; h.brol = -.05 * s2; h.bpit = .02 * s; h.gpit = .04;
    h.lx = h.rx = .36 + .04 * s; h.ly = h.ry = -.8 + .025 * s; h.lz = h.rz = .16; h.alx = h.arx = .1; h.alz = .06; h.arz = -.05;
    h.gul = .45; h.kuyruk = .4; h.kulak = .25; h.kanat = .25; bitir(h, k, 1, 0);
  } });
  /* ══════════ KOŞU ══════════ faz: 0..1 = iki adım; ayak yerdeyken gövde ne kadar giderse o kadar geri kayar → kaymaz */
  const hizi = k => max(.2, k.hiz === undefined ? 5 : k.hiz), gucu = z => kis(z / 5.5, .12, 1.1);
  const yerPay = g => kar(.6, .3, min(1, g));
  function acik(k, g, top) { return kar(.3, .87, min(1, g)) * (top ? .88 : 1) * kar(1, (k.huy || BOS).adim || 1, .35); }
  function yol(k, top) {   // tam döngüde (iki adım) gidilen yol, metre
    const z = hizi(k), g = gucu(z), b = 2 * acik(k, g, top) * bacak(k) / yerPay(g); return max(b, z / ((k.huy || BOS).ziplama ? 3 : 3.9));   // çok kısa bacakta titreme olmasın
  }
  let _z = 0, _y = 0, _p = 0;
  let _uc = 0, _bo = 0, _pk = 1;   // ayak ucu uzunluğu ve bilek yüksekliği (bacak boyu biriminde)
  function ayakOlcu(k) { const u = k.uz && k.uz.L; _uc = u && u.f && u.birim ? .7 * u.uc / u.birim : .2; _bo = u && u.f && u.birim ? .5 * u.f.p0.y / u.birim : .08; }
  function ayak(u, s, a, kalk) {
    let dz = 0;
    if (u < s) { const w = u / s; _z = a * (1 - 2 * w); _y = -1; _p = -.22 * (1 - yum(0, .22, w)) + .7 * _pk * yum(.62, 1, w); }
    else {   // havada: kalkarken ve inerken kısa süre yerle aynı hızda gider → sürtünmez
      const w = (u - s) / (1 - s), m = 2 * a * (1 - s) / s, d = .2, e = 1 - w; _z = -a * cos(PI * w);
      if (w < d) dz = -m * w * (1 - w / d) * (1 - w / d); else if (e < d) dz = m * e * (1 - e / d) * (1 - e / d);
      _y = -1 + kalk * Math.pow(sin(PI * w), .7); _p = kar(.7 * _pk, -.22, yum(.08, .75, w));
    }
    const sp = sin(max(0, _p)), cp = 1 - cos(max(0, _p));   // topuk kalkınca ayak ucu olduğu yerde kalsın
    _y += _uc * sp - _bo * cp; _z += dz + _uc * cp + _bo * sp;
  }
  function kosu(h, f, k, top) {
    const y = k.huy || BOS, g = gucu(hizi(k)), kolC = y.kol === undefined ? 1 : y.kol, hop = y.ziplama || 0, sal = y.sallan || 0;
    const Y2 = yol(k, top) / 2 / bacak(k), kisa = 1 - yum(.24, .34, bacak(k)), s = min(yerPay(g), (.95 - .17 * kisa) / Y2), a = Y2 * s,   // adım bacağa sığmıyorsa ayak yerde daha kısa kalır, kaymaz
      yk = k.tip === 'penguen',   // göbeği yere yakın: gövde yükselir, ayak alçaktan ve dıştan geçer (göbeğin içinden değil)
      kalk = yk ? .2 : kar(.2, .58, min(1, g)) * (1 + .35 * kisa), on = .2 * kisa;   // kısa bacak: ayak daha çok kalkar ve öne çıkar, göbeğin altında kaybolmaz
    ayakOlcu(k); _pk = yk ? .3 : 1;
    if (hop) {   // tavşan: iki ayak birlikte iter, uçar, birlikte iner
      const u = f, d = (u - s) / (1 - s), uc = u > s ? 4 * d * (1 - d) : 0, com = u < s ? sin(PI * u / s) : 0;
      ayak(u, s, a, kalk * .7); h.alz = _z + .1 + on; h.aly = _y; h.alp = _p; ayak((u + .955) % 1, s, a, kalk * .7); h.arz = _z - .1 + on; h.ary = _y; h.arp = _p; h.alx = h.arx = .14;
      h.ky = hop * g * uc - .07 * com; h.ez = .09 * uc - .1 * com; h.gpit = .3 * g - .22 * uc + .12 * com; h.bpit = -.8 * h.gpit;
      const c = sin(TAU * (u - s)); h.lx = h.rx = .45 + .18 * uc; h.ly = h.ry = -.5 + .4 * uc * g; h.lz = h.rz = .35 - .3 * c * g; h.kulak = 1;
      const b = u > s ? 1 - uc : 1; bitir2(h, k, b);
    } else {
      ayak(f, s, a, kalk); h.alz = _z + on; h.aly = _y; h.alp = _p; ayak((f + .5) % 1, s, a, kalk); h.arz = _z + on; h.ary = _y; h.arp = _p;
      const q = TAU * (2 * f - s), c = cos(TAU * (f - .05)), alc = cos(q);   // c>0: sol bacak önde
      h.ky = -(.028 + .034 * alc) * min(1, g) * (1 + sal * 1.5); if (yk) h.ky = .06 - .02 * alc * min(1, g); h.ez = -.035 * alc * g * (1 + sal * 2);
      h.gpit = (top ? .1 : .2) * g; h.bpit = -.7 * h.gpit + (top ? .13 : 0); h.gyaw = .24 * c * g * (1 - sal); h.byaw = -h.gyaw * .9;
      const yan = cos(TAU * (f - s / 2)); h.rol = -(.03 + sal * .55) * yan * min(1, g + .2); h.grol = -h.rol * .5; h.brol = -h.rol * .45; h.kx = (.01 + sal * .05) * yan;
      h.alx = h.arx = (sal ? .16 : -.02) + .12 * kisa; if (yk) h.alx = h.arx = .42;
      const lu = -c, ru = c, yu = top ? .16 : 0;   // kol karşı bacakla; önde dirsek bükük ve yukarı, arkada geride açık
      h.lx = .4 + yu + .06 * abs(c) + sal * .6; h.lz = .12 + .52 * lu * g * kolC; h.ly = -.55 + .3 * max(0, lu) * g + .06 * min(0, -lu) + yu * .6;
      h.rx = .4 + yu + .06 * abs(c) + sal * .6; h.rz = .12 + .52 * ru * g * kolC; h.ry = -.55 + .3 * max(0, ru) * g + .06 * min(0, -ru) + yu * .6;
      h.kulak = .6 * g; bitir2(h, k, 1);
    }
    h.gul = top ? .7 : .5; h.cene = .18 * g; h.kas = top ? .2 : 0; h.kuyruk = .6; h.kanat = .5 + .4 * g; h.sert = 1;
  }
  function bitir2(h, k, b) { bitir(h, k, b, 0); }
  HAREKET.ekle('kos', { sure: 1, dongu: true, gec: .12, adim: k => yol(k, false), f(h, p, t, v, k) { kosu(h, p, k, false); } });
  })();

  /* ══════ BEKLEME: nefes, ağırlık değiştirme, ara sıra kılıcı elinde çevirme ve etrafa bakma ══════ */
  HAREKET.ekle('sv_dur', { sure: 7.2, dongu: true, gec: .18, f(h, p, t, v, k) {
    const s = sin(TAU * p * 3), y = sin(TAU * p), n = sin(TAU * p * 3 - .7), c = yum(.60, .64, p) * (1 - yum(.74, .79, p)), d = (p - .60) / .16, b = yum(.22, .27, p) * (1 - yum(.42, .47, p));
    h.ky = -.022 + .009 * s; h.ez = .014 * s; h.kx = .012 * y; h.rol = -.02 * y; h.gyaw = -.16; h.gpit = .05 + .03 * n; h.grol = .03 * y; h.byaw = .30 * b * sin((p - .22) * 26) - .1 * c; h.bpit = -.02 - .03 * n + .12 * c; h.brol = -.05 * y + .10 * b;
    h.alx = .16; h.arx = .16; h.alz = .22; h.arz = -.16; h.alw = .15; h.arw = .35;
    h.lx = .46 + .03 * n; h.ly = -.62 + .04 * n; h.lz = .30; h.rx = .50 + .02 * n; h.ry = -.46 + .05 * n; h.rz = .42; h.wx = .30; h.wy = .86 + .06 * n; h.wz = .42;
    if (c > 0) { const a = TAU * 2 * min(1, max(0, d)); h.ry += .16 * c; h.rz += .1 * c; h.wx = .34 * (1 - c) + c * .25; h.wy = h.wy * (1 - c) + c * cos(a) * .9; h.wz = h.wz * (1 - c) + c * sin(a) * .9; h.gul = .8; }
    h.gul = max(h.gul, .4); bitir(h, k, 1, 0); } });

  /* ══════ YÜRÜME ve KOŞMA: bacaklar ortak koşudan; silah kolu ayrı ══════ */
  const kosu = (ad, kos) => HAREKET.ekle('sv_' + ad, { dongu: true, gec: .13, adim: k => (L.kos.adim || (() => 1.2))(k), f(h, p, t, v, k) {
    L.kos.f(h, p, t, v, k); const s = sin(TAU * p), c2 = cos(TAU * 2 * p), g = min(1, k.hiz / 4.2);
    if (kos) { h.gpit += .06; h.rx = .62; h.ry = -.50 + .10 * c2; h.rz = -.18 + .20 * s; h.wx = .42; h.wy = .30 + .10 * c2; h.wz = -.85; h.lx = .42; h.brol = .04 * s; }
    else { h.rx = .5; h.ry = -.50 + .05 * c2; h.rz = .30 + .14 * s; h.wx = .36; h.wy = .60 + .08 * c2; h.wz = .62; h.rol += .035 * s; h.brol = -.04 * s; }
    h.gul = .55; h.cene = max(h.cene, kos ? .12 * g : 0);
  } }); kosu('yuru', false); kosu('kos', true);

  /* ══════ KILIÇ ZİNCİRİ ══════ */
  poz('vur1', { sure: .46, temas: .17, iz: [.11, .27], gec: .05 }, [ // sağ yay: sağdan sola geniş savurma
    [.09, { yaw: -.35, gyaw: -.85, gpit: -.06, pit: -.05, ky: -.045, kz: -.02, rx: .95, ry: .22, rz: -.35, wx: .55, wy: .50, wz: -.75, lx: .45, ly: -.15, lz: .65, byaw: .15, alz: .25, arz: -.35, arx: .2, kas: -.6, gul: .1, ez: -.05 }],
    [.13, { yaw: -.2, gyaw: -.5, rx: 1.0, ry: .10, rz: .30, wx: 1, wy: .10, wz: .15 }],
    [.17, { yaw: .15, gyaw: .15, gpit: .14, pit: .06, ky: -.06, kz: .045, rx: .42, ry: -.05, rz: .98, wx: .25, wy: .0, wz: 1, lx: .6, ly: -.35, lz: .0, cene: .6, ez: .04 }],
    [.22, { yaw: .35, gyaw: .80, rx: -.38, ry: -.12, rz: .80, wx: -1, wy: .02, wz: .35, lx: .7, ly: -.4, lz: -.4, alz: .45, arz: -.4 }],
    [.29, { yaw: .4, gyaw: .98, gpit: .12, rx: -.5, ry: -.02, rz: .60, wx: -.9, wy: .25, wz: -.40, kz: .05, ky: -.05, cene: .35, ez: 0 }],
    [.36, { yaw: .3, gyaw: .80, rx: -.38, ry: -.12, rz: .62, wx: -.75, wy: .45, wz: -.05 }]]);
  poz('vur2', { sure: .46, temas: .16, iz: [.10, .26], gec: .05 }, [ // sol yay: soldan sağa ters savurma
    [.08, { yaw: .4, gyaw: 1.0, gpit: .02, ky: -.05, rx: -.55, ry: .16, rz: .55, wx: -.75, wy: .45, wz: -.55, lx: .55, ly: -.3, lz: .3, alz: .3, arz: -.3, byaw: -.1, kas: -.6, gul: .1, ez: -.05 }],
    [.12, { yaw: .25, gyaw: .65, rx: -.35, ry: .05, rz: .82, wx: -1, wy: .15, wz: .25 }],
    [.16, { yaw: -.1, gyaw: -.05, gpit: .12, pit: .05, ky: -.05, kz: .05, rx: .30, ry: .0, rz: 1.0, wx: -.1, wy: .05, wz: 1, lx: .75, ly: -.2, lz: .1, cene: .65, ez: .04 }],
    [.21, { yaw: -.35, gyaw: -.75, rx: .92, ry: .08, rz: .35, wx: .95, wy: .08, wz: .35, lx: .5, ly: -.3, lz: .6, alz: -.25, arz: .3 }],
    [.28, { yaw: -.42, gyaw: -.95, gpit: .05, rx: 1.0, ry: .20, rz: -.05, wx: .85, wy: .30, wz: -.50, kz: .04, ky: -.045, cene: .3, ez: 0 }],
    [.35, { yaw: -.3, gyaw: -.7, rx: .85, ry: .08, rz: .05, wx: .7, wy: .5, wz: -.25 }]]);
  poz('vur3', { sure: .78, temas: .36, iz: [.12, .46], gec: .06, tam: true }, [ // havada bir tur dönüp yukarıdan iniş
    [.09, { ky: -.10, ez: -.13, yaw: -.5, gyaw: -.5, gpit: .15, rx: .9, ry: -.2, rz: -.3, wx: .9, wy: .1, wz: -.5, lx: .6, ly: -.3, lz: .5, bas: 1, kas: -.7, gul: .1 }],
    [.17, { ky: .16, ez: .12, yaw: 1.7, gyaw: -.2, gpit: 0, rx: 1.0, ry: .15, rz: .1, wx: 1, wy: .15, wz: .1, lx: 1, ly: .1, lz: .1, bas: 0, alz: .25, aly: -.72, arz: -.2, ary: -.6, alp: .5, arp: .6, cene: .5 }],
    [.25, { ky: .26, ez: .05, yaw: 4.6, gyaw: 0, gpit: -.2, pit: -.10, rx: .3, ry: 1.0, rz: -.05, wx: .1, wy: .65, wz: -.75, lx: .3, ly: .95, lz: .05, alz: .35, aly: -.5, arz: -.1, ary: -.45, bas: 0 }],
    [.31, { ky: .17, yaw: TAU, rx: .12, ry: .95, rz: .35, wx: 0, wy: 1, wz: .1, lx: .1, ly: .85, lz: .4, bas: .1 }],
    [.36, { ky: -.13, ez: -.12, yaw: TAU, gpit: .45, pit: .18, rx: .08, ry: -.32, rz: .95, wx: 0, wy: -.12, wz: 1, lx: .0, ly: -.40, lz: .88, bas: 1, alz: .5, aly: -1, arz: -.4, ary: -1, alp: 0, arp: .4, alx: .2, arx: .2, cene: 1, bpit: -.2 }],
    [.42, { ky: -.15, ez: -.06, gpit: .52, ry: -.42, wy: -.25, kz: .04 }], [.52, { ky: -.12, ez: .03, gpit: .42, ry: -.36, wy: -.12, cene: .4, yaw: TAU, bas: 1 }],
    [.78, { yaw: TAU, bas: 1 }]]);
  /* sopa: omuzdan toplanıp yere küt */
  poz('agir', { sure: .95, temas: .43, iz: [.30, .50], gec: .08, tam: true }, [
    [.14, { ky: -.05, yaw: -.35, gyaw: -.45, gpit: -.05, rx: .75, ry: .55, rz: -.25, wx: .4, wy: .5, wz: -.8, lx: -.1, ly: .35, lz: .45, kas: -.4 }],
    [.30, { ky: .035, ez: .09, yaw: -.5, gyaw: -.60, gpit: -.28, pit: -.12, rx: .55, ry: .92, rz: -.35, wx: .3, wy: .15, wz: -1, lx: .0, ly: .85, lz: .1, alz: .55, aly: -.7, alp: -.3, arz: -.1, kas: -.8, gul: -.1, bpit: .05, bas: .7 }],
    [.375, { yaw: -.1, gyaw: -.1, gpit: 0, rx: .2, ry: .9, rz: .45, wx: .1, wy: 1, wz: .35, lx: .1, ly: .8, lz: .5, bas: 1 }],
    [.43, { ky: -.15, ez: -.15, yaw: .1, gyaw: .15, gpit: .50, pit: .20, rx: .08, ry: -.45, rz: .92, wx: 0, wy: -.30, wz: 1, lx: .0, ly: -.5, lz: .85, alz: .5, aly: -1, alp: 0, arz: -.45, arp: .4, alx: .2, arx: .22, cene: 1, sas: .3, bpit: -.2 }],
    [.50, { ky: -.125, ez: .06, ry: -.30, wy: -.02, gpit: .42 }], [.57, { ky: -.145, ez: -.03, ry: -.42, wy: -.22, gpit: .47, cene: .4 }], [.68, { ky: -.12, ez: 0, ry: -.38, wy: -.1, gpit: .36, pit: .12, cene: .2 }]]);
  /* sol elle fırlatma */
  poz('firlat', { sure: .60, temas: .25, gec: .07 }, [
    [.14, { yaw: .35, gyaw: .75, gpit: -.14, ky: -.04, kz: -.03, lx: .75, ly: .55, lz: -.55, rx: .5, ry: -.1, rz: .7, wx: .5, wy: .8, wz: .3, alz: -.35, arz: .3, kas: -.4, ez: -.03 }],
    [.21, { gyaw: .1, lx: .45, ly: .95, lz: .3 }],
    [.25, { yaw: -.15, gyaw: -.35, gpit: .20, pit: .06, kz: .05, ky: -.05, lx: .1, ly: .35, lz: 1.05, rx: .7, ry: -.4, rz: -.2, wx: .7, wy: .5, wz: -.4, cene: .7 }],
    [.33, { yaw: -.3, gyaw: -.70, gpit: .28, lx: -.3, ly: -.35, lz: .75, alz: .4, arz: -.4, alp: 0 }], [.42, { gyaw: -.55, lx: -.2, ly: -.4, lz: .6, cene: .2 }]]);
  /* büyü: silahı göğe kaldır, ışık toplansın, öne sal */
  /* yuvarlanarak kaçış: baktığı yöne takla */
  poz('yuvarlan', { sure: .56, gec: .05, tam: true, cik: .12 }, [
    [0, { pit: 0 }], [.06, { ky: -.10, pit: .55, gpit: .45, bpit: .5, lx: .35, ly: -.3, lz: .75, rx: .5, ry: -.3, rz: .6, wx: .9, wy: .2, wz: -.3, alz: -.35, arz: -.5, alp: .4, arp: .6, bas: 1 }],
    [.16, { ky: -.11, pit: 2.0, gpit: .7, bpit: .85, bas: 0, alz: .55, arz: .5, aly: -.35, ary: -.3, lx: .3, ly: -.4, lz: .55, rx: .55, ry: -.35, rz: .5, wx: 1, wy: 0, wz: 0, kirp: 1 }],
    [.30, { ky: -.13, pit: 4.3, gpit: .75, bpit: .85, alz: .55, arz: .5, aly: -.30, ary: -.28, bas: 0 }],
    [.41, { ky: -.13, pit: 6.0, gpit: .45, bpit: .2, alz: .35, arz: -.1, aly: -.75, ary: -.75, bas: .4, kirp: 0 }],
    [.48, { ky: -.08, pit: TAU + .08, gpit: .22, alz: .3, arz: -.3, aly: -1, ary: -1, bas: 1, lx: .7, ly: -.3, lz: .2, ez: -.05, gul: .7 }], [.56, { pit: TAU, ky: -.03 }]]);
  /* vurulma: komik sendeleme, yıldız gözler */
  poz('vurul', { sure: .62, gec: .035, tam: true }, [
    [.05, { ky: .05, ez: .10, kz: -.05, pit: -.30, gpit: -.25, bpit: -.30, lx: .95, ly: .45, lz: .3, rx: .95, ry: .35, rz: .3, wx: .8, wy: .7, wz: .2, sas: 1, cene: .9, kas: 1, bas: .4, alz: .45, aly: -.7, arz: .1, gul: -.2 }],
    [.16, { ky: -.07, ez: -.07, kz: -.08, pit: -.16, gpit: .18, rol: .20, bpit: .25, lx: 1, ly: .1, lz: -.2, rx: .9, ry: .4, rz: .2, bas: 1, alz: -.25, aly: -1, arz: .35, alx: .2, arx: .3 }],
    [.28, { ky: -.02, ez: .03, kx: -.03, rol: -.18, pit: .05, bpit: 0, brol: .25, lx: .85, ly: .55, lz: .1, rx: 1, ry: -.1, rz: .1, wx: 1, wy: .2, wz: .2, alz: .2, arz: -.2, ary: -.8, kirp: .6, sas: .4, cene: .4 }],
    [.40, { ky: -.03, kx: .015, rol: .09, brol: -.18, kirp: 1, lx: .6, ly: -.2, rx: .6, ry: -.2, ary: -1 }], [.48, { kirp: 0, brol: .1, gul: -.1, cene: .1 }]]);
  /* kalpsiz kalma: başı döner, yumuşakça oturur (bitince öyle bekler) */
  const OTUR = { yat: 1, bas: 0, pit: -.12, gpit: .22, alx: .30, arx: .30, alz: .92, arz: .88, aly: -.10, ary: -.12, alp: -.5, arp: -.5, lx: .55, ly: -.72, lz: .15, rx: .75, ry: -.62, rz: .25, wx: .9, wy: -.05, wz: .5 };
  poz('bayil', { sure: 1.3, tut: true, gec: .06, tam: true }, [
    [.12, { ky: .03, pit: -.15, rol: .2, lx: .9, ly: .5, lz: .2, rx: .9, ry: .3, rz: .2, sas: 1, cene: .7, brol: .2, yat: 0, bas: 1 }], [.32, { ky: -.04, rol: -.22, pit: .05, brol: -.3, kx: -.03, alx: .3, arx: .2, kirp: .5, yat: 0 }], [.52, { ky: -.06, rol: .14, brol: .3, kx: .02, lx: .8, ly: -.1, rx: .8, ry: -.1, yat: .1, bas: .9, sas: .4 }],
    [.74, Object.assign({}, OTUR, { ez: -.13, rol: 0, kx: 0, brol: -.1, sas: .7, cene: .4 })], [.86, Object.assign({}, OTUR, { ez: .06, kirp: 1, cene: 0, sas: 0, gul: -.4, kas: .5, bpit: .25 })], [1.3, Object.assign({}, OTUR, { ez: 0, kirp: 1, bpit: .38, brol: .16, gul: -.1, gpit: .34 })]]);
  poz('kalk', { sure: .95, gec: .06, tam: true }, [
    [0, Object.assign({}, OTUR, { kirp: 1, bpit: .38, brol: .16, gpit: .34 })], [.16, Object.assign({}, OTUR, { kirp: 0, sas: .6, bpit: -.1, brol: 0, gpit: .1, kas: .8 })],
    [.34, { yat: .55, bas: .5, pit: .25, gpit: .5, alz: .35, arz: .1, aly: -.8, ary: -.8, alp: 0, arp: 0, ez: -.12, lx: .5, ly: -.7, lz: .5, rx: .5, ry: -.6, rz: .5, sas: 0, wx: .4, wy: .3, wz: .8 }],
    [.50, { yat: 0, bas: 0, ky: .16, ez: .12, pit: 0, gpit: -.15, lx: .5, ly: 1, lz: .1, rx: .45, ry: 1, rz: .1, wx: .1, wy: 1, wz: .1, alx: .3, arx: .3, alz: 0, arz: 0, aly: -.85, ary: -.85, alp: .5, arp: .5, gul: 1, cene: .8, kas: .5 }],
    [.64, { ky: -.09, ez: -.11, bas: 1, aly: -1, ary: -1, alp: 0, arp: 0, gpit: .15, ry: .8, ly: .2 }], [.76, { ky: 0, ez: .04, ry: .75, gul: 1 }]]);
  /* ══════ SEVİNÇ ══════ */
  poz('sevin1', { sure: 1.5, gec: .10, tam: true }, [ // zıplayıp silahı göğe kaldırır, tutar
    [.14, { ky: -.11, ez: -.13, gpit: .2, lx: .5, ly: -.6, lz: -.2, rx: .5, ry: -.6, rz: .2, wx: .3, wy: .2, wz: 1, bas: 1, gul: .8 }],
    [.34, { ky: .24, ez: .13, gpit: -.15, bpit: -.2, rx: .28, ry: 1.08, rz: .1, wx: .02, wy: 1, wz: .05, lx: .55, ly: .35, lz: .3, bas: 0, alz: .25, aly: -.55, arz: -.2, ary: -.8, alp: .4, arp: .6, gul: 1, cene: 1, kas: .6 }],
    [.52, { ky: -.10, ez: -.13, gpit: .05, ry: .95, lx: .55, ly: -.35, lz: .05, bas: 1, alx: .22, arx: .22, alz: .1, aly: -1, arz: -.1, ary: -1, alp: 0, arp: 0 }], [.66, { ky: 0, ez: .05, gpit: -.12, ry: 1.08, gyaw: -.25, grol: -.08 }],
    [.90, { ky: -.015, ez: 0, ry: 1.02, wx: .15, lx: .6, ly: -.45, lz: .0, gul: 1, cene: .7, mut: 1 }], [1.25, { ky: 0, ry: 1.06, wx: -.1, gyaw: -.2, alx: .22, arx: .22, gul: 1, cene: .6, bpit: -.15 }]]);
  poz('sevin2', { sure: 1.35, gec: .10, tam: true }, [ // tek ayak üstünde döner, silahla daire çizer, selam verir
    [.14, { ky: -.07, ez: -.07, yaw: -.55, gyaw: -.3, rx: .7, ry: -.3, rz: -.2, wx: .9, wy: .1, wz: -.3, lx: .3, ly: -.2, lz: .6, gul: .9 }],
    [.40, { ky: .07, ez: .07, yaw: 3.4, gyaw: 0, rx: 1, ry: .30, rz: .1, wx: 1, wy: .45, wz: 0, lx: 1, ly: .30, lz: .1, alz: .1, arx: .1, arz: -.45, ary: -.55, arp: .8, alp: .5, gul: 1, cene: .8 }],
    [.66, { ky: .02, yaw: TAU + .25, ez: 0, rx: .95, ry: .4, ary: -.8, lx: .9 }], [.82, { ky: -.07, ez: -.08, yaw: TAU, rx: .55, ry: -.15, rz: .75, wx: .3, wy: 1, wz: .1, lx: .55, ly: -.35, lz: -.35, arz: -.35, ary: -1, arp: .3, alp: 0, alz: .35, gpit: .1 }],
    [1.05, { ky: -.05, ez: .02, yaw: TAU, rx: .35, ry: .1, rz: .75, wx: .05, wy: 1, wz: .0, gpit: .18, bpit: .12, kirp: 1, gul: 1, cene: .2, arz: -.35, alz: .35, lx: .6, ly: -.35, lz: -.35 }], [1.2, { yaw: TAU, kirp: 0 }], [1.35, { yaw: TAU }]]);
  HAREKET.ekle('sv_sevin3', { sure: 1.6, gec: .12, cik: .2, tam: true, hile: false, f(h, p, t, v, k) { // zıp zıp dans, yumruk ve silah sırayla havaya
    const u = p * 4 % 1, n = Math.floor(p * 4) % 2 ? -1 : 1, z = 4 * u * (1 - u), e = 1 - yum(.0, .16, u), a = yum(.88, 1, u) + e; h.sert = 1; h.ky = .13 * z - .07 * a; h.ez = .07 * z - .10 * a; h.rol = .12 * n * z; h.yaw = .35 * n * z; h.brol = -.16 * n * z; h.bpit = -.15;
    const R = n > 0 ? z : 0, S = n > 0 ? 0 : z; h.rx = .5; h.ry = -.1 + 1.1 * R; h.rz = .45 - .3 * R; h.wx = .25; h.wy = 1; h.wz = .35; h.lx = .5; h.ly = -.1 + 1.1 * S; h.lz = .45 - .3 * S; h.alx = .16 + .2 * S; h.arx = .16 + .2 * R; h.aly = -1 + .3 * z; h.ary = -1 + .3 * z; h.alp = h.arp = .5 * z; h.gul = 1; h.cene = .5 + .4 * z; h.kas = .5; bitir(h, k, 1 - min(1, z * 2), 0); } });
  /* ══════ ETKİLEŞİM ══════ */
  poz('sandik', { sure: 1.35, temas: .52, gec: .12, tam: true }, [ // çömel, kapağı iki elle kaldır, içinden ışık çıkınca şaşır
    [.24, { ky: -.13, gpit: .42, pit: .10, lx: .25, ly: -.55, lz: .80, rx: .25, ry: -.55, rz: .80, wx: .9, wy: .3, wz: -.3, alz: .25, arz: -.35, alx: .15, arx: .2, kas: -.5, gul: .2, bpit: .1, ez: -.04 }],
    [.38, { ky: -.15, gpit: .48, ly: -.62, ry: -.62, ez: -.08, kirp: .7, gul: -.1 }],
    [.56, { ky: -.01, gpit: -.08, pit: -.04, lx: .30, ly: .50, lz: .85, rx: .35, ry: .50, rz: .80, wx: .7, wy: .8, wz: -.1, ez: .07, kirp: 0, cene: .5, kas: .8, sas: .6 }],
    [.72, { ky: .02, kz: -.05, gpit: -.14, lx: .8, ly: .35, lz: .4, rx: .8, ry: .30, rz: .4, sas: 1, cene: .9, kas: 1, bpit: .18 }], [1.05, { ky: -.02, kz: -.03, gpit: .10, lx: .6, ly: .1, lz: .5, rx: .7, ry: 0, rz: .4, sas: .1, cene: .6, gul: 1, bpit: .22 }]]);
  poz('kaldir', { sure: 1.9, temas: .42, gec: .10, tam: true }, [ // bulduğu eşyayı sol eliyle başının üstüne kaldırır
    [.18, { ky: -.13, ez: -.08, gpit: .4, lx: .15, ly: -.6, lz: .75, rx: .5, ry: -.5, rz: .0, wx: .7, wy: -.2, wz: .5, gul: .8, bpit: .1 }],
    [.42, { ky: .07, ez: .10, gpit: -.18, bpit: -.32, lx: .26, ly: 1.08, lz: .22, rx: .66, ry: -.42, rz: .18, wx: .70, wy: .45, wz: .45, alp: .4, arp: .4, gul: 1, cene: 1, kas: .7, gzy: .8 }],
    [.58, { ky: -.03, ez: -.05, ly: .98, alp: 0, arp: 0 }], [.74, { ky: 0, ez: .02, ly: 1.05, grol: .07, cene: .7 }], [1.15, { ez: 0, ly: 1.0, grol: -.05, brol: .08, gzy: .8 }], [1.55, { ky: 0, ly: 1.05, lx: .26, lz: .22, grol: .05, bpit: -.28, gul: 1, cene: .6, rx: .66, ry: -.42, rz: .18, wx: .70, wy: .45, wz: .45, gzy: .6 }]]);
  poz('ic', { sure: 1.25, temas: .62, gec: .10 }, [ // sol eldeki iksiri diker, ohh, yanaklar pembe
    [.20, { gpit: .04, lx: .30, ly: -.05, lz: .75, rx: .5, ry: -.5, rz: .1, bpit: .1, gul: .7 }], [.36, { gpit: -.16, bpit: -.38, lx: .05, ly: .42, lz: .62, cene: .45, sas: .3, kirp: .8, ky: .01 }],
    [.50, { bpit: -.46, ly: .52, ez: .03 }], [.62, { bpit: -.40, ly: .46, ez: -.03 }], [.74, { gpit: .10, bpit: .12, lx: .55, ly: -.1, lz: .6, ky: -.05, ez: -.07, cene: 0, kirp: 1, yanak: 1, sas: 0 }], [.92, { ky: .04, ez: .08, gpit: -.10, bpit: -.1, lx: .8, ly: .45, lz: .2, rx: .8, ry: .2, rz: .2, kirp: 0, gul: 1, cene: .9, yanak: 1 }]], (h, t, v, k) => { k.solEgik = yum(.24, .38, t) * (1 - yum(.64, .74, t)); });
  /* giriş ekranı: silah omuzda, öbür el belde, rüzgâra karşı */
  HAREKET.ekle('sv_poz', { sure: 4.8, dongu: true, gec: .25, tam: true, f(h, p, t, v, k) { const s = sin(TAU * p * 2), y = sin(TAU * p); h.ky = .004 + .008 * s; h.ez = .012 * s; h.kx = .02; h.rol = .04; h.gyaw = .22 + .03 * y; h.grol = -.05; h.gpit = -.09 + .02 * s; h.byaw = .02 * y; h.bpit = -.07 - .02 * s; h.brol = .07 + .03 * y;
    h.rx = .42; h.ry = -.10 + .02 * s; h.rz = .55; h.wx = .42; h.wy = .72; h.wz = -.62; h.lx = .62; h.ly = -.58; h.lz = -.02; h.alx = .26; h.arx = .14; h.alz = .22; h.arz = -.10; h.alw = .4; h.arw = .3; h.gul = .95; h.cene = .1 + .06 * y; h.kas = .3; bitir(h, k, 1, 0); } });

  /* ═══════════════════════ KAHRAMAN (savaşçı) ═══════════════════════
     Ad + '_savasci': dur yuru kos vur1 vur2 vur3. FEZA k.oynat('vur1') kendisi seçer. temas'lar ortak vuruşlarla AYNI (vur1 .17, vur2 .16, vur3 .36): vuruş hızı hesabı bozulmaz.
     sx sy sz sw: sol eldeki değneğin yönü (dışa, yukarı, ileri; sw 1 = bu yönü kullan). temas2 = ikinci patlama ânı. */
  const
    SON = { // her hareket kahramanın duruşunda biter: silah yüzün önünden geçmez
      savasci: { rx: .62, ry: -.44, rz: .42, wx: .66, wy: .74, wz: .12, lx: .66, ly: -.50, lz: .06 } };
  /* kanatlı, iri kılıçlarda (Alaz, Anka, Şafak) siper yüze değmesin: el biraz daha dışarıda, kılıç biraz daha yana yatık */
  const iri = (h, k) => { const b = yum(1.46, 1.55, k.silahBoy || 0); h.rx += .16 * b; h.rz += .06 * b; h.wx += .16 * b; };
  const dongu = (ad, o, f) => HAREKET.ekle('sv_' + ad, Object.assign({ dongu: true, gec: .2, hile: false }, o, { f }));
  /* ── duruşlar ── */
  dongu('dur_savasci', { sure: 6.4 }, (h, p, t, v, k) => { // ayaklar açık, göğüs dışarıda, koca silah yanda alçakta; ara sıra tartar
    const s = sin(TAU * p * 3), y = sin(TAU * p), n = sin(TAU * p * 3 - .7), c = yum(.60, .64, p) * (1 - yum(.70, .76, p)), u = c * abs(sin((p - .60) / .16 * TAU));
    h.ky = -.045 + .010 * s; h.ez = .016 * s; h.kx = .010 * y; h.gyaw = .10; h.gpit = -.07 + .03 * n; h.grol = -.04; h.byaw = -.02 + .28 * yum(.2, .26, p) * (1 - yum(.40, .46, p)); h.bpit = .02 - .02 * n; h.brol = .05 * y;
    h.alx = .30; h.arx = .30; h.alz = .20; h.arz = -.14; h.alw = .40; h.arw = .45; h.rx = .62; h.ry = -.44 + .03 * n + .12 * u; h.rz = .42 + .02 * n; h.wx = .66 - .04 * n; h.wy = .74; h.wz = .12 + .05 * n + .45 * u; iri(h, k); h.lx = .66; h.ly = -.50 + .03 * n; h.lz = .06; h.gul = .6; h.kas = -.15; bitir(h, k, 1, 0); });
  function kisa(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  /* ── yürüme/koşma ── */
  const gez = (ad, kos, f) => HAREKET.ekle('sv_' + (kos ? 'kos_' : 'yuru_') + ad, { dongu: true, gec: .14, adim: k => L.kos.adim(k), f(h, p, t, v, k) { L.kos.f(h, p, t, v, k); f(h, sin(TAU * p), cos(TAU * p), cos(TAU * 2 * p), min(1, k.hiz / 4.2)); iri(h, k); h.cene = max(h.cene, .1); } });
  for (const kos of [false, true]) {
    gez('savasci', kos, (h, s, c, c2, g) => { h.ky -= .02 * g; h.ez -= .025 * c2 * g; h.rol += .05 * s * g; h.gpit += kos ? .12 : .02; h.gyaw = .16 * s + .08; /* kılıç yumrukta dik; koşarken omzun üstünden geriye yatar: bacağa, yere, pelerine değmez, yüzü örtmez */ h.rx = kos ? .60 : .62; h.ry = (kos ? -.26 : -.40) + .05 * c2; h.rz = (kos ? .42 : .40) + .10 * s * g; h.wx = kos ? .72 : .70; h.wy = .64 + .06 * c2; h.wz = (kos ? -.42 : -.08) - .06 * c2; h.lx = .62; h.ly = -.42; h.lz = .10 - .50 * s * g; h.gul = .5; h.kas = -.35; });
  }
  /* ── SAVAŞÇI: iki elle, iri, ağır; vuruşta yere oturur ── */
  poz('vur1_savasci', { son: SON.savasci, sure: .60, temas: .17, iz: [.11, .30], gec: .055 }, [ // sağ üstten sol alta iki elli çapraz
    [.10, { yaw: -.35, gyaw: -.78, gpit: -.24, pit: -.06, ky: .012, kz: -.03, ez: .06, rx: .72, ry: .82, rz: -.22, wx: .45, wy: .55, wz: -.85, lx: -.05, ly: .72, lz: .40, alz: .40, aly: -.92, arz: -.35, alx: .22, arx: .25, bpit: .05, kas: -.8, gul: 0 }],
    [.135, { gyaw: -.45, rx: .62, ry: .62, rz: .50, wx: .75, wy: .75, wz: .25 }],
    [.17, { yaw: .10, gyaw: .10, gpit: .26, pit: .10, ky: -.09, kz: .05, ez: -.05, rx: .32, ry: .02, rz: .98, wx: .22, wy: .12, wz: 1, lx: .10, ly: -.05, lz: .95, alz: .50, aly: -1, arz: -.42, cene: .9 }],
    [.23, { yaw: .38, gyaw: .78, gpit: .38, ky: -.13, ez: -.08, rx: -.34, ry: -.48, rz: .74, wx: -.95, wy: -.22, wz: .30, lx: .55, ly: -.55, lz: .45 }],
    [.32, { yaw: .45, gyaw: .98, gpit: .30, ky: -.10, ez: .03, rx: -.50, ry: -.32, rz: .52, wx: -.85, wy: .10, wz: -.45, lx: .7, ly: -.4, lz: .1, cene: .3 }],
    [.44, { yaw: .3, gyaw: .70, gpit: .16, ky: -.06, rx: -.30, ry: -.25, rz: .60, wx: -.7, wy: .45, wz: .1 }]]);
  poz('vur2_savasci', { son: SON.savasci, sure: .60, temas: .16, iz: [.10, .30], gec: .055 }, [ // sol alttan sağ üste, dizlerden kalkarak
    [.04, { rx: .22, ry: -.08, rz: .88, wx: .05, wy: .34, wz: 1 }],   // kılıç yüzün değil göğsün önünden geçer
    [.09, { yaw: .42, gyaw: 1.0, gpit: .34, ky: -.14, ez: -.10, rx: -.48, ry: -.42, rz: .50, wx: -.85, wy: -.12, wz: -.50, lx: .45, ly: -.55, lz: .30, alz: .35, arz: -.35, alx: .28, arx: .28, kas: -.8, gul: 0 }],
    [.125, { gyaw: .55, rx: -.25, ry: -.30, rz: .82, wx: -1, wy: -.1, wz: .3 }],
    [.16, { yaw: 0, gyaw: 0, gpit: .10, pit: .03, ky: -.05, kz: .05, ez: .04, rx: .28, ry: .02, rz: 1, wx: -.05, wy: .14, wz: 1, lx: .10, ly: -.05, lz: .92, cene: .9 }],
    [.22, { yaw: -.35, gyaw: -.70, gpit: -.18, pit: -.06, ky: .035, ez: .11, rx: .80, ry: .58, rz: .30, wx: .85, wy: .60, wz: .10, lx: .10, ly: .30, lz: .85, alz: .10, arz: -.30, arp: .5 }],
    [.32, { yaw: -.45, gyaw: -.95, gpit: -.24, ky: .01, ez: -.02, rx: .82, ry: .72, rz: -.10, wx: .60, wy: .55, wz: -.80, cene: .3, arp: .3 }],
    [.44, { yaw: -.3, gyaw: -.65, gpit: -.1, ky: -.04, rx: .8, ry: .40, rz: .0, wx: .5, wy: .7, wz: -.5 }]]);
  poz('vur3_savasci', { son: SON.savasci, sure: 1.0, temas: .36, iz: [.24, .48], gec: .06, tam: true }, [ // çöm, sıçra, bütün ağırlıkla yere küt; silah geri teper
    [.11, { ky: -.15, ez: -.16, gpit: .22, yaw: -.3, gyaw: -.3, rx: .6, ry: -.35, rz: -.25, wx: .6, wy: .2, wz: -.9, lx: .3, ly: -.4, lz: .5, kas: -.9, gul: 0, alx: .28, arx: .28 }],
    [.21, { ky: .24, ez: .17, gpit: -.28, pit: -.14, yaw: 0, gyaw: 0, rx: .30, ry: 1.02, rz: -.22, wx: .12, wy: .10, wz: -1, lx: .28, ly: 1.0, lz: -.12, bas: 0, alz: -.1, aly: -.55, arz: -.35, ary: -.45, alp: .5, arp: .8, cene: .5 }],
    [.29, { ky: .27, ez: .05, gpit: -.34, rx: .28, ry: 1.02, rz: -.25, wy: .02, wz: -1, bas: 0 }],
    [.325, { ky: .10, gpit: .05, rx: .15, ry: .92, rz: .42, wx: 0, wy: 1, wz: .4, lx: .12, ly: .85, lz: .45, bas: .2 }],
    [.36, { ky: -.16, ez: -.19, gpit: .55, pit: .22, rx: .08, ry: -.40, rz: .92, wx: 0, wy: -.25, wz: 1, lx: .0, ly: -.42, lz: .88, bas: 1, alx: .32, arx: .32, alz: .42, aly: -1, arz: -.32, ary: -1, alp: 0, arp: .3, cene: 1, bpit: -.22 }],
    [.43, { ky: -.11, ez: .08, ry: -.22, wy: .16, gpit: .42 }], [.52, { ky: -.15, ez: -.05, ry: -.40, wy: -.18, gpit: .50, cene: .5 }], [.70, { ky: -.12, ez: 0, gpit: .36, ry: -.34, wy: -.02, cene: .2, bas: 1 }]]);
  /* basılı tutunca dönerek savurma : bir tur */
  poz('don', { sure: .50, temas: .10, iz: [.03, .46], gec: .05, tam: true }, [
    [0, { yaw: 0 }], [.06, { yaw: .5, ky: -.05, rx: .98, ry: .10, rz: .15, wx: 1, wy: .08, wz: .1, lx: .95, ly: .10, lz: .05, gul: .8, cene: .5, alx: .2, arx: .2 }], [.25, { yaw: PI, ky: -.02, alz: .15, arz: -.15, ary: -.85 }], [.44, { yaw: TAU - .4, ky: -.05, rx: .98, ry: .10, rz: .15, wx: 1, wy: .08, wz: .1, lx: .95, ly: .10, lz: .05, ary: -1 }], [.50, { yaw: TAU }]]);

  /* ═══════ YETENEKLER ═══════ */
  /* SAVAŞÇI 1 · Ejder Hamlesi: yay gibi gerilir, ok gibi fırlar (ilerleme .16-.40), kayarak durur */
  poz('hamle', { son: SON.savasci, sure: .80, temas: .16, temas2: .40, iz: [.14, .52], gec: .05, tam: true }, [
    [.12, { ky: -.14, kz: -.06, ez: -.12, pit: .10, yaw: -.35, gyaw: -.65, gpit: .22, rx: .95, ry: -.22, rz: -.42, wx: .12, wy: .10, wz: 1, lx: .10, ly: .0, lz: .95, alz: .35, arz: -.45, arp: .4, bpit: -.15, kas: -.9, gul: .1 }],
    [.19, { ky: .02, kz: .06, ez: .12, pit: .60, yaw: .15, gyaw: .45, gpit: .10, bpit: -.55, rx: .12, ry: .22, rz: 1.10, wx: 0, wy: .30, wz: 1, lx: .65, ly: -.10, lz: -.75, bas: 0, alz: .35, aly: -.65, arz: -.75, ary: -.60, arp: 1.0, cene: 1, gul: .5 }],
    [.36, { ky: .01, pit: .62, ez: .10, rz: 1.10, bas: 0, alz: .30, aly: -.68, arz: -.80, ary: -.58, arp: 1.0 }],
    [.44, { ky: -.13, kz: 0, ez: -.10, pit: .05, yaw: .30, gyaw: .85, gpit: .28, bpit: -.1, rx: -.25, ry: -.10, rz: .85, wx: -.95, wy: .15, wz: .35, lx: .85, ly: .10, lz: -.35, bas: 1, alz: .60, aly: -1, arz: -.50, ary: -1, alp: -.2, arp: .3, alx: .2, arx: .2 }],
    [.54, { ky: -.11, ez: .03, yaw: .35, gyaw: 1.0, rx: -.42, ry: .05, rz: .62, wx: -.8, wy: .35, wz: -.4, cene: .4 }], [.66, { ky: -.06, gyaw: .5, ez: 0, gul: .9, bas: 1, rx: .30, ry: -.20, rz: .84, wx: .10, wy: .30, wz: 1 }]]);
  /* SAVAŞÇI 2 · Kılıç Kasırgası: 6 tur, parmak ucunda ilerler; sonunda başı döner, sallanıp gülümser */
  const DONB = .20, DONS = 2.20;
  poz('kasirga', { son: SON.savasci, sure: 2.75, temas: DONB, temas2: DONS, iz: [.16, 2.26], gec: .06, cik: .22, tam: true }, [
    [.12, { ky: -.13, ez: -.12, gyaw: -.80, gpit: .12, rx: .95, ry: -.10, rz: -.35, wx: .8, wy: .1, wz: -.7, lx: .5, ly: -.1, lz: .7, kas: -.7, gul: .3, alx: .24, arx: .24 }],
    [.26, { ky: -.04, ez: .05, gyaw: -.10, gpit: .04, rx: 1.05, ry: .12, rz: .10, wx: 1, wy: .10, wz: .05, lx: 1.0, ly: .15, lz: .05, gul: 1, cene: .8, kas: .2 }],
    [1.2, { ky: -.03, ry: .22, wy: .16, ly: .28, gpit: -.03 }], [2.16, { ky: -.04, ez: .04, gyaw: -.10, gpit: .04, rx: 1.05, ry: .12, rz: .10, wx: 1, wy: .10, wz: .05, lx: 1.0, ly: .15, lz: .05, cene: .8 }],
    [2.28, { ky: -.12, ez: -.10, gyaw: .55, rol: .12, brol: -.30, rx: .55, ry: -.35, rz: .55, wx: .2, wy: .3, wz: 1, lx: .95, ly: .30, lz: 0, sas: .5, cene: .4, alx: .32, arx: .26 }],
    [2.44, { ky: -.05, ez: .04, gyaw: .1, rol: -.14, brol: .30, kx: -.02, kirp: .7, lx: .85, ly: .1, sas: .2 }], [2.58, { rol: .05, brol: -.10, kx: .01, kirp: 0, gul: 1, sas: 0 }]], (h, t) => {
    const u = kisa((t - .10) / (DONS - .02)), e = u < .12 ? u * u / .24 : u > .90 ? .84 + (u - .90) - (u - .90) * (u - .90) / .20 : u - .06; h.yaw += t < .10 ? 0 : TAU * 6 * min(1, e / .89); const d = yum(.2, .3, t) * (1 - yum(2.12, 2.24, t)); if (d > 0) { const w = t * 22, a = sin(w), b = -a; h.aly += (-1 + .20 * max(0, a) - h.aly) * d; h.ary += (-1 + .20 * max(0, b) - h.ary) * d; h.alx += (.18 - h.alx) * d; h.arx += (.18 - h.arx) * d; h.alp = h.arp = .35 * d; } });
  /* SAVAŞÇI 3 · Dağ Atlayışı: .24'te yerden kesilir, havada kalır (yükseltmeyi oyun yapar), 1.00'da yere iner */
  poz('atlayis', { son: SON.savasci, sure: 1.75, temas: .24, temas2: 1.00, iz: [.80, 1.12], gec: .07, tam: true }, [
    [.17, { ky: -.17, ez: -.20, gpit: .35, bpit: -.35, rx: .5, ry: -.6, rz: -.35, wx: .5, wy: .0, wz: -1, lx: .5, ly: -.6, lz: -.35, alx: .28, arx: .28, kas: -.7, gul: .4 }],
    [.27, { ky: .14, ez: .22, gpit: -.12, bpit: -.35, rx: .25, ry: 1.05, rz: .15, wx: 0, wy: 1, wz: .1, lx: .45, ly: 1.0, lz: .1, bas: 0, alz: -.05, aly: -1, arz: -.15, ary: -.95, alp: .9, arp: .9, cene: 1, gul: .9 }],
    [.50, { ky: .16, ez: .06, gpit: .05, bpit: -.05, rx: .45, ry: .85, rz: .1, wx: .3, wy: 1, wz: -.3, lx: .85, ly: .65, lz: .1, bas: 0, alz: .45, aly: -.42, arz: .05, ary: -.55, alp: .3, arp: .7 }],
    [.78, { ky: .18, ez: .02, gpit: -.32, pit: -.18, bpit: .10, rx: .38, ry: 1.0, rz: -.24, wx: .22, wy: .10, wz: -1, lx: .26, ly: 1.0, lz: -.20, bas: 0, alz: .20, aly: -.45, arz: -.35, ary: -.40, arp: .9, kas: -.8, cene: .6 }],
    [.93, { ky: .10, ez: .12, gpit: .10, pit: .15, rx: .12, ry: .92, rz: .45, wx: 0, wy: .9, wz: .6, lx: .10, ly: .85, lz: .50, bas: 0 }],
    [1.00, { ky: -.18, ez: -.24, gpit: .58, pit: .22, bpit: -.32, rx: .06, ry: -.45, rz: .90, wx: 0, wy: -.3, wz: 1, lx: 0, ly: -.45, lz: .86, bas: 1, alx: .36, arx: .36, alz: .40, aly: -1, arz: -.30, ary: -1, alp: 0, arp: .3, cene: 1, kas: -.4 }],
    [1.09, { ky: -.13, ez: .09, ry: -.28, wy: .08, gpit: .46 }], [1.20, { ky: -.17, ez: -.04, ry: -.42, wy: -.2, gpit: .54, cene: .4 }], [1.42, { ky: -.14, ez: 0, gpit: .40, pit: .12, ry: -.36, wy: -.05, bpit: -.35, gul: .9, bas: 1 }]]);

  /* ═══════ KAHRAMAN POZU (giriş, eşya kutlaması; sürekli) ═══════ */
  dongu('poz_savasci', { sure: 4.8, gec: .25, tam: true }, (h, p, t, v, k) => { const s = sin(TAU * p * 2), y = sin(TAU * p); // koca silah omuzda, yumruk belde, göğüs kabarık
    h.ky = -.02 + .008 * s; h.ez = .014 * s; h.gyaw = .20 + .03 * y; h.gpit = -.14 + .02 * s; h.grol = -.05; h.byaw = .02 * y; h.bpit = -.05; h.brol = .08 + .03 * y; h.alx = .36; h.arx = .22; h.alz = .24; h.arz = -.08; h.alw = .5; h.arw = .4; h.rx = .80; h.ry = -.24 + .02 * s; h.rz = .38; h.wx = .34; h.wy = .92; h.wz = .12; h.lx = .66; h.ly = -.52; h.lz = .04; h.gul = 1; h.cene = .14; h.kas = -.1; bitir(h, k, 1, 0); });
})();
