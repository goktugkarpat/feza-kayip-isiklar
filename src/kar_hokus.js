/* Büyücü Hokus, küçük saklanma şapkaları ve Dev Şapka. Sahibi: d_hokus. (sekil.js + kukla.js kurma anında gerekir, yükleme anında değil.)
   const h = HOKUS.kur()               → {grup, kk, guncelle(dt), oynat(ad,{bitti,cabuk}), dur(), yuz, sapkaGoz(0..1), cicek(b), asa(b), sapka(b), sakalUcu(v), el('L'|'R',v), ad, bosalt()}   boy ≈1.65 u (şapkayla ≈3 u), +z ileri
     Yeri/yönü SEN taşırsın: h.grup.position / rotation.y; yürürken h.hiz = u/sn ver, adımı kendisi atar.
     Sürekli: dur · yuru (hiz ile kendiliğinden) · sersem · otur (sakalına oturur, burnunu çeker) · agla · sikis (deliğe beline kadar sıkışmış)
     Tek sefer: selam (el sallar) · reverans · zipla (sevinçten) · sinir (tepinir) · cal (şapkayı uzatıp ışık emer; HOKUS.CAL_AN=.7 sn) · buyu · saskin · gul · dus (sakalına takılıp düşer) · firla (şapkadan fırlar, takla) · dal (şapkaya balıklama) · hapsir
   HOKUS.sapka()    → saklanma şapkası (1.9 u): {grup, kk, guncelle(dt), dolu(b) sakal+ayak sarkar, sakal(0..1), kulak(b), yat(k 0..1), ez(k), titre(k)}
   HOKUS.devSapka() → canlı Dev Şapka (6 u): {grup, kk, guncelle(dt), agiz(0..1), dol(0..1), em(k), dil(k), goz(ad), yamaAt(i), siper(k), ez(k)} */
(function () {
  'use strict';
  const PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, kis = MV.kis, yum = MV.yum, max = Math.max, V = (x, y, z) => new THREE.Vector3(x, y, z);
  const MOR = '#6a35c8', MORK = '#4a2196', MORA = '#8f5cf0', ALT = '#ffc83d', LILA = '#c9a4ff', LILK = '#9a6ee0', TEN = '#ffc9a0', CAM = '#1fa3a8', CAMK = '#137680', ELD = '#fff6ec', TUR = '#ff8a3c';
  const yildiz = (r, d) => { const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i / 10 * 2 * PI + PI / 2, q = i % 2 ? r * .5 : r; s[i ? 'lineTo' : 'moveTo'](cos(a) * q, sin(a) * q); } s.closePath(); return new THREE.ExtrudeGeometry(s, { depth: d || .03, bevelEnabled: true, bevelSize: r * .16, bevelThickness: r * .12, bevelSegments: 1, curveSegments: 1 }).toNonIndexed(); };
  /* koni yüzeyine yama: y yüksekliğinde, a açısında; yari(y) koninin yarıçapı */
  const yamaM = (a, y, r, eg, s) => new THREE.Matrix4().compose(V(sin(a) * r, y, cos(a) * r), new THREE.Quaternion().setFromEuler(new THREE.Euler(eg, a, s || 0, 'YXZ')), V(1, 1, 1));
  function yama(S, w, renk, a, y, r, eg, s, k) { // kalın kumaş yama + iri dikişler
    const M = yamaM(a, y, r, eg, s), L = [{ g: S.kutu(w, w, .07 * (k || 1), .05 * (k || 1), { seg: 2 }), M, renk, tur: 'kumas', cizgi: .7 }];
    for (let i = 0; i < 8; i++) { const q = i / 8 * 2 * PI, x = kis(cos(q) * 1.5, -1, 1) * w * .5, yy = kis(sin(q) * 1.5, -1, 1) * w * .5; L.push({ g: S.kutu(w * .20, w * .055, .09 * (k || 1), .012, { seg: 1 }), M: M.clone().multiply(new THREE.Matrix4().makeRotationZ(q).setPosition(x, yy, .02)), renk: '#fff0c8', tur: 'duz', cizgi: 0 }); } return L;
  }
  /* gözün çizimi (şapkadaki sır göz): düz boya, kirpmesi kemik ölçeğiyle */
const gozSus = (S, r, k, e) => { const a = (q, z, renk, dx, dy) => ({ g: S.top(q, { seg: 14, z: .5 }), konum: [k[0] + (dx || 0) * r, k[1] + sin(-e) * z * r + (dy || 0) * r, k[2] + cos(e) * z * r], donme: [e, 0, 0], renk, tur: 'duz', cizgi: q === r ? 1 : 0 }); return [a(r, 0, '#ffffff'), a(r * .62, .30, '#ffb020'), a(r * .36, .50, '#180828'), a(r * .15, .66, '#ffffff', -.2, .22)]; };

  /* ================= HOKUS ================= */
  function parcalar() {
    const S = SEKIL, P = [], sB = 1.52; // şapka oturma yüksekliği
    P.push({ ad: 'govde', mil: [0, .16, 0], g: [
      { tur: 'kumas', g: S.tombul([[0, .12], [.40, .10], [.56, .13], [.55, .30], [.46, .58], [.34, .84], [.20, .98], [0, 1.02]], 20), renk: [CAMK, CAM, '#35c4bd'] },
      { g: S.halka(.555, .055, { seg: 28 }), konum: [0, .16, 0], donme: [PI / 2, 0, 0], renk: ALT, tur: 'metal', cizgi: .8 },
      ...[[.62, .40, .1], [-.62, .40, -.2], [1.25, .52, .3], [-1.25, .50, .1], [2.2, .42, 0], [-2.2, .48, .2], [PI, .60, 0]].map(([a, y, s]) => ({ g: yildiz(.085, .02), M: yamaM(a, y, .565 - (y - .13) * .22, -.22, s), renk: '#ffe27a', tur: 'duz', cizgi: .5 }))] });
    P.push({ ad: 'ayak', cift: true, mil: [.24, .16, .06], g: [{ tur: 'parlak', g: S.hamur([{ top: [.25, .09, .20], r: [.15, .10, .22], renk: TUR }, { kap: [[.26, .10, .38], [.28, .22, .54]], r0: .09, r1: .05, renk: TUR, k: .1 }, { top: [.28, .29, .51], r: .065, renk: ALT, k: .04 }], { k: .1, n: 13 }) }] });
    P.push({ ad: 'bas', ust: 'govde', mil: [0, .98, 0], g: [
      { g: S.hamur([{ top: [0, 1.26, 0], r: [.44, .40, .40], renk: TEN }, { top: [.43, 1.20, .02], r: [.11, .14, .07], cift: true, renk: '#ffb48c', k: .08 }, { top: [.20, 1.14, .29], r: [.15, .12, .12], cift: true, renk: '#ffb598', k: .12 }], { k: .16, n: 17 }), renk: '#fff' },
      { g: S.top(.155, { seg: 14, y: .92 }), konum: [0, 1.20, .47], renk: ['#ff6f7a', '#ff9d95'], tur: 'parlak' },
      /* saç tutamları */ { tur: 'tuy', g: S.hamur([{ top: [.40, 1.36, -.10], r: [.16, .17, .19], cift: true, renk: LILK }, { top: [.48, 1.20, -.16], r: [.12, .14, .13], cift: true, renk: LILA }, { top: [0, 1.22, -.30], r: [.36, .30, .20], renk: LILK }], { k: .12, n: 17 }), renk: '#fff' }] });
    P.push({ ad: 'biyik', cift: true, ust: 'bas', mil: [.06, 1.08, .44], g: { tur: 'tuy', g: S.boru([[.02, 1.08, .45], [.20, 1.03, .50], [.38, 1.08, .46], [.44, 1.20, .42]], .085, .02, { kes: 8, seg: 9, r: t => .10 * (1 - t * .82) + .01 }), renk: [LILA, '#efe0ff'] } });
    /* yere değen sakal: üç kemikli tek yumuşak parça */
    P.push({ ad: 'sakal1', ust: 'bas', mil: [0, 1.04, .30], yay: { uc: [0, -.32, .10], sert: 95, sonum: 8, guc: .7 }, g: { tur: 'tuy', g: S.hamur([{ top: [0, .98, .32], r: [.38, .20, .17], renk: LILA, kemik: 'sakal1' }, { top: [.27, 1.05, .24], r: [.15, .17, .14], cift: true, tekKemik: true, renk: LILA, kemik: 'sakal1' }, { top: [0, .74, .46], r: [.32, .23, .17], renk: LILA, kemik: 'sakal1' }, { top: [0, .48, .57], r: [.25, .21, .15], renk: '#bb92f6', kemik: 'sakal2' }, { top: [0, .25, .66], r: [.18, .17, .13], renk: LILK, kemik: 'sakal2' },
      { kap: [[0, .12, .74], [.10, .05, .94]], r0: .10, r1: .045, renk: LILK, kemik: 'sakal3' }, { boya: [.13, .80, .62], r: [.05, .26, .1], renk: '#e6d2ff', sert: .3 }, { boya: [-.12, .66, .62], r: [.05, .24, .12], renk: '#a67ce8', sert: .3 }], { k: .13, n: 25, gecis: .5 }), renk: '#fff' } });
    P.push({ ad: 'sakal2', ust: 'sakal1', mil: [0, .60, .50], yay: { uc: [0, -.3, .12], sert: 60, sonum: 6, guc: .8 } }, { ad: 'sakal3', ust: 'sakal2', mil: [0, .18, .70], yay: { uc: [.05, -.08, .2], sert: 45, sonum: 5 } });
    P.push({ ad: 'kol', cift: true, ust: 'govde', mil: [.30, .84, .04], g: { tur: 'kumas', g: S.boru([[.28, .84, .04], [.46, .70, .10], [.58, .56, .18]], .10, .19, { kes: 10, seg: 7, uc: .03 }), renk: [CAM, '#35c4bd'] } });
    P.push({ ad: 'el', cift: true, ust: 'kol', mil: [.57, .57, .18], g: [{ tur: 'boya', g: S.hamur([{ top: [.62, .50, .22], r: [.13, .12, .13], renk: ELD }, { kap: [[.62, .46, .30], [.66, .38, .36]], r0: .05, r1: .045, renk: ELD }, { kap: [[.70, .48, .28], [.77, .41, .33]], r0: .05, r1: .042, renk: ELD }, { kap: [[.53, .50, .28], [.47, .47, .37]], r0: .05, r1: .042, renk: ELD }], { k: .07, n: 12 }) }, { g: S.halka(.125, .035, { seg: 14, kes: 6 }), konum: [.575, .575, .19], donme: [1.0, .9, 0], renk: ALT, tur: 'metal', cizgi: .6 }] });
    P.push({ ad: 'asa', ust: 'elR', mil: [-.63, .48, .25], g: [{ g: S.boru([[-.63, .30, .16], [-.62, .56, .32], [-.66, .92, .50]], .035, .028, { kes: 7 }), renk: ['#5a2f1c', '#b8743a'], tur: 'tahta', cizgi: .8 }, { g: yildiz(.13, .05), konum: [-.67, 1.03, .55], donme: [-.3, 0, .2], renk: '#ffe25a', tur: 'isik', cizgi: .8 }] });
    P.push({ ad: 'cicek', ust: 'elR', mil: [-.63, .48, .25], g: [{ g: S.boru([[-.63, .30, .16], [-.60, .60, .30], [-.66, .86, .48]], .028, .024, { kes: 6 }), renk: '#4fb04a' }, ...[0, 1, 2, 3, 4, 5].map(i => ({ g: S.top(.10, { seg: 8, z: .5 }), konum: [-.66 + cos(i * PI / 3) * .14, .97 + sin(i * PI / 3) * .14, .54], renk: i % 2 ? '#ff7ab0' : '#ff9cc8', cizgi: .7 })), { g: S.top(.09, { seg: 9 }), konum: [-.66, .97, .60], renk: '#ffd23a' }] });
    /* kendinden iki kat uzun yamalı şapka */
    const M = [0, sB, -.10];
    P.push({ ad: 'sapka', ust: 'bas', mil: M, g: [
      { tur: 'kumas', g: S.tombul([[0, sB - .02], [.40, sB - .03], [.68, sB - .07], [.72, sB - .02], [.66, sB + .03], [.44, sB + .09], [.405, sB + .22], [.36, sB + .42], [.10, sB + .44], [0, sB + .44]], 24), renk: [MOR, MOR, MORA] },
      { g: S.halka(.415, .065, { seg: 24 }), konum: [0, sB + .15, 0], donme: [PI / 2, 0, 0], olcek: [1, 1, 1.35], renk: ALT, tur: 'metal' }, { g: S.kutu(.20, .18, .06, .04), konum: [.0, sB + .15, .44], donme: [-.1, 0, 0], renk: '#ff5f8a', tur: 'parlak', cizgi: .8 }] });
    P.push({ ad: 'sapka2', ust: 'sapka', mil: [0, sB + .36, -.02], yay: { uc: [0, .5, -.05], sert: 70, sonum: 5.5, guc: .9 }, g: [{ tur: 'kumas', g: S.tombul([[0, sB + .30], [.35, sB + .30], [.375, sB + .40], [.33, sB + .62], [.26, sB + .86], [.10, sB + .92], [0, sB + .92]], 20), renk: [MOR, MORA] }, ...yama(S, .20, TUR, .95, sB + .60, .335, -.28, .2), ...yama(S, .17, '#46c8b0', -1.2, sB + .50, .345, -.25, -.25)] });
    P.push({ ad: 'sapka3', ust: 'sapka2', mil: [0, sB + .84, -.02], yay: { uc: [.1, .4, -.05], sert: 48, sonum: 4.5, guc: 1.1 }, g: [{ tur: 'kumas', g: S.boru([[0, sB + .78, -.02], [.04, sB + 1.02, -.04], [.16, sB + 1.22, -.04], [.34, sB + 1.28, .02]], .27, .08, { kes: 12, seg: 9, uc: .02 }), renk: [MORA, MOR] }] });
    P.push({ ad: 'sapka4', ust: 'sapka3', mil: [.32, sB + 1.28, .02], yay: { uc: [.25, -.15, 0], sert: 40, sonum: 4, guc: 1.3 }, g: [{ tur: 'kumas', g: S.boru([[.28, sB + 1.28, .01], [.44, sB + 1.24, .04], [.54, sB + 1.08, .06]], .10, .05, { kes: 9 }), renk: MOR }, { g: S.top(.12, { seg: 12 }), konum: [.56, sB + 1.0, .07], renk: '#ffe25a', tur: 'metal' }] });
    P.push({ ad: 'sgoz', ust: 'sapka2', mil: [0, sB + .52, .35], g: gozSus(S, .125, [0, sB + .52, .345], -.25) });
    return P;
  }
  const KAN = 'y ez eg yan don gy bx by bz kLx kLy kLz kRx kRy kRz eLz eRz aL aR aLy aRy aLx aRx sx sz sy sa say sag'.split(' ');
  /* her hareket: [süre, (H, t, p, h) => …]; süre 0 = sürekli */
  const dalga = (t, h) => sin(t * h), teker = (a, b, x) => yum(a, b, x), tepe = (a, b, c, d, x) => yum(a, b, x) * (1 - yum(c, d, x));
  const HR = {
    dur: [0, (H, t) => { const n = dalga(t, 2.1); H.kLz = .10 + n * .05; H.kRz = -.10 - n * .05; H.bz = dalga(t, 1.1) * .05; H.by = dalga(t, .7) * .12; H.ez = n * .012; H.eRz = dalga(t, 3) * .08; }],
    sersem: [0, (H, t) => { H.yan = dalga(t, 3.1) * .20; H.eg = cos(t * 3.1) * .14; H.bz = dalga(t, 3.1) * -.32; H.bx = cos(t * 3.1) * .22; H.kLz = .65 + dalga(t, 6) * .15; H.kRz = -.65 + dalga(t, 6) * .15; H.kLx = -.3; H.kRx = -.3; H.sz = dalga(t, 3.1) * .22; H.aLx = max(0, dalga(t, 3.1)) * .1; }, 'sersem'],
    otur: [0, (H, t) => { const c = t % 2.6, b = tepe(0, .35, .5, .7, c); H.gy = -.13; H.ez = -.06 + b * .05; H.aL = H.aR = -1.35; H.bx = .22 - b * .35; H.kLx = -.9; H.kLz = -.25; H.kRz = -.15; H.kRx = -.3; H.sx = -.12; H.bz = .1; }, 'uzgun'],
    agla: [0, (H, t) => { H.gy = -.02; H.bx = -.25 + dalga(t, 9) * .06; H.kLx = H.kRx = -1.7; H.kLz = -.42; H.kRz = .42; H.y = abs(dalga(t, 9)) * .03; }, 'uzgun'],
    sikis: [0, (H, t) => { H.kLz = 1.5 + dalga(t, 15) * .45; H.kRz = -1.5 + dalga(t, 15) * .45; H.yan = dalga(t, 7.5) * .13; H.bx = -.25; H.bz = dalga(t, 7.5) * .18; H.ez = dalga(t, 15) * .05; H.sz = .25; }, 'saskin'],
    selam: [1.9, (H, t, p) => { const k = tepe(0, .16, .84, 1, p); H.kLz = k * 2.35; H.eLz = k * dalga(t, 13) * .55; H.yan = -.10 * k; H.bz = .16 * k; H.y = max(0, dalga(t, 6.5)) * .06 * k; }, 'sevinc'],
    reverans: [1.7, (H, t, p) => { const k = tepe(.08, .34, .62, .86, p); H.eg = .62 * k; H.bx = .30 * k; H.kLz = 1.2 * k; H.kLx = .5 * k; H.kRx = -1.15 * k; H.kRz = .55 * k; H.aLx = -.10 * k; H.aL = .3 * k; H.sx = .22 * k; H.ez = -.06 * k; }, 'mutlu'],
    zipla: [1.5, (H, t, p) => { const c = (t * 2.0) % 1, u = sin(PI * kis((c - .22) / .78, 0, 1)), e = c < .22 ? sin(PI * c / .22) : 0; H.y = u * .75; H.ez = u * .13 - e * .22; H.kLz = .4 + u * 2.1; H.kRz = -.4 - u * 2.1; H.aL = -u * .7; H.aR = u * .5; H.bx = -.2 * u; H.sy = u * .10; }, 'sevinc'],
    sinir: [2.0, (H, t, p) => { const k = tepe(0, .1, .86, 1, p), s = dalga(t, 17); H.aLy = max(0, s) * .18 * k; H.aRy = max(0, -s) * .18 * k; H.kLx = -1.1 * k + s * .3; H.kRx = -1.1 * k - s * .3; H.kLz = .35 * k; H.kRz = -.35 * k; H.bx = .15 * k; H.bz = s * .10 * k; H.y = abs(s) * .05 * k; H.ez = -.05 * k; H.sy = (1 - abs(s)) * .06 * k; H.titre = k * .03; }, 'bagir'],
    cal: [2.4, (H, t, p) => { const a = tepe(.04, .20, .80, .95, p), g = yum(.10, .25, p) * (1 - yum(.78, .9, p)); H.say = a; H.kLx = -1.9 * a; H.kLz = -.35 * a; H.kRx = -1.9 * a; H.kRz = .35 * a; H.eg = -.16 * a + .08 * g * dalga(t, 24); H.ez = g * .04 * dalga(t, 30); H.bx = -.05; H.aRx = .08 * a; H.aLx = -.06 * a; }, 'hinzir'],
    buyu: [1.1, (H, t, p) => { const a = yum(0, .35, p) * (1 - yum(.40, .52, p)), b = yum(.42, .52, p) * (1 - yum(.78, 1, p)); H.kRx = -2.6 * a - 1.35 * b; H.kRz = -.25 * a; H.kLz = .7 * a + .3 * b; H.eg = -.18 * a + .24 * b; H.ez = .08 * a - .07 * b; H.bx = -.15 * a; }, 'hinzir'],
    saskin: [.9, (H, t, p) => { const k = tepe(0, .12, .7, 1, p), u = sin(PI * kis(p / .35, 0, 1)); H.y = u * .35; H.ez = .16 * u; H.kLz = 1.4 * k; H.kRz = -1.4 * k; H.bx = -.2 * k; H.sy = u * .35; }, 'saskin'],
    gul: [1.4, (H, t, p) => { const k = tepe(0, .12, .85, 1, p), s = abs(dalga(t, 11)); H.y = s * .05 * k; H.bx = (-.22 + s * .14) * k; H.kLx = -1.35 * k; H.kLz = -.35 * k; H.eg = -.10 * k; H.ez = -s * .05 * k; H.kRz = -.35 * k; }, 'sevinc'],
    dus: [1.6, (H, t, p) => { const a = yum(0, .16, p), y = yum(.86, 1, p), u = sin(PI * kis(p / .34, 0, 1)); H.eg = 1.38 * a * (1 - y); H.y = u * .35 + .20 * a * (1 - y) * (1 - u); H.kLx = H.kRx = -2.6 * a * (1 - y); H.aL = H.aR = (.5 + abs(dalga(t, 8)) * .3) * a * (1 - y); H.bx = -.6 * a * (1 - y); H.ez = -.18 * tepe(.33, .37, .4, .55, p); H.sx = .4 * a * (1 - y); }, 'saskin'],
    firla: [.85, (H, t, p) => { H.don = p * 4 * PI; H.ez = .30 * (1 - p) - .30 * yum(.86, .93, p) * (1 - yum(.95, 1, p)); H.kLz = 2.2 * (1 - p * .6); H.kRz = -2.2 * (1 - p * .6); H.aL = -.8 * (1 - p); H.aR = .8 * (1 - p); H.sy = .30 * sin(PI * p); }, 'saskin'],
    dal: [.7, (H, t, p) => { const c = yum(0, .3, p), u = yum(.3, 1, p); H.ez = -.25 * c * (1 - u) + .25 * u; H.y = sin(PI * u * .9) * .9; H.eg = u * 2.9; H.kLx = H.kRx = -2.8 * u; }, 'hinzir'],
    hapsir: [1.6, (H, t, p) => { const a = yum(0, .55, p) * (1 - yum(.58, .63, p)), b = yum(.58, .64, p) * (1 - yum(.75, 1, p)); H.eg = -.32 * a + .55 * b; H.bx = -.5 * a + .4 * b; H.ez = .10 * a - .16 * b; H.kLz = .8 * a + 1.4 * b; H.kRz = -.8 * a - 1.4 * b; H.sy = .5 * b; }, 'uykulu']
  };
  function kur() {
    const kk = KUKLA.kur({ ad: 'hokus', kontur: 3.2, isl: .25, parcalar, yuz: { ust: 'bas', goz: [[.175, 1.36, .325], .145], egim: .34, acik: .22, cukur: .74, ag: [0, .98, .50], agEn: .15, iris: '#2f9fe0', ten: '#ffb890', kasRenk: LILK, kasKalin: 1.35, kasEn: 1.05, tur: 'yuvarlak', gulus: .5 } });
    const p = kk.p, H = {}, C = {}, bas = {}; KAN.forEach(k => { H[k] = C[k] = 0; }); ['govde', 'bas', 'kolL', 'kolR', 'elL', 'elR', 'ayakL', 'ayakR', 'sapka'].forEach(a => { bas[a] = p[a].position.clone(); });
    let ad = 'dur', t = 0, gor = null, cab = 1, yT = 0, gk = 1, gkH = 1, gt = 4, halE = '', sapB = 1, tit = 0; p.cicek.scale.setScalar(.001);
    const G = new THREE.Group(), ic = new THREE.Group(); ic.add(kk.grup); G.add(ic);
    const h = {
      grup: G, ic, kk, yuz: kk.yuz, hiz: 0, get ad() { return ad; }, hal: null,
      oynat(a, o) { if (!HR[a]) a = 'dur'; ad = a; t = 0; gor = o || null; cab = (o && o.cabuk) || 1; return HR[a][0] / cab; }, dur() { ad = 'dur'; t = 0; gor = null; },
      sapkaGoz(k) { gkH = k; }, kirp() { gt = 0; }, cicek(b) { p.cicek.scale.setScalar(b ? 1 : .001); p.asa.scale.setScalar(b ? .001 : 1); }, asa(b) { p.asa.scale.setScalar(b ? 1 : .001); p.cicek.scale.setScalar(.001); }, sapka(b) { sapB = b ? 1 : .001; },
      sakalUcu(v) { return p.sakal3.getWorldPosition(v); }, el(s, v) { return p['el' + s].getWorldPosition(v); }, asaUcu(v) { return v.set(-.04, .55, .30).applyMatrix4(p.asa.matrixWorld); },
      guncelle(dt) {
        t += dt * cab; for (const k in H) H[k] = 0; H.titre = 0; const R = HR[ad], sr = R[0]; let hz = 22;
        if (sr && t >= sr) { const g = gor; ad = 'dur'; t = 0; gor = null; cab = 1; if (g && g.bitti) g.bitti(h); return h.guncelle(0); }
        R[1](H, t, sr ? t / sr : 0, h); const y = kis(h.hiz / 3, 0, 1); yT += dt * (4.5 + h.hiz * 3.2);
        if (y > .02 && (ad === 'dur' || ad === 'selam')) { const s = sin(yT); H.aL = s * .85 * y; H.aR = -s * .85 * y; H.aLy = max(0, cos(yT)) * .13 * y; H.aRy = max(0, -cos(yT)) * .13 * y; H.y += abs(cos(yT)) * .07 * y; H.yan += s * .10 * y; H.eg += .16 * y; H.kLx -= s * .6 * y; H.kRx += s * .6 * y; }
        const e = 1 - Math.exp(-hz * dt); KAN.forEach(k => { C[k] += (H[k] - C[k]) * (k === 'don' || k === 'y' ? 1 : e); });
        tit = H.titre ? (Math.random() - .5) * 2 * H.titre : 0; ic.position.set(tit, C.y, 0); ic.scale.set(1 - C.ez * .6, 1 + C.ez, 1 - C.ez * .6); ic.rotation.set(0, C.don, 0);
        p.govde.rotation.set(C.eg, 0, C.yan); p.govde.position.set(bas.govde.x, bas.govde.y + C.gy, 0); p.bas.rotation.set(C.bx, C.by, C.bz); p.kolL.rotation.set(C.kLx, C.kLy, C.kLz); p.kolR.rotation.set(C.kRx, C.kRy, C.kRz); p.elL.rotation.z = C.eLz; p.elR.rotation.z = C.eRz;
        p.ayakL.rotation.x = C.aL; p.ayakR.rotation.x = C.aR; p.ayakL.position.set(bas.ayakL.x + C.aLx, bas.ayakL.y + C.aLy, bas.ayakL.z - C.aL * .12); p.ayakR.position.set(bas.ayakR.x - C.aRx, bas.ayakR.y + C.aRy, bas.ayakR.z - C.aR * .12);
        /* çalarken şapkayı iki eliyle öne tutar */ const a = C.say; p.sapka.position.set(bas.sapka.x, bas.sapka.y + C.sy + a * .16, bas.sapka.z + a * .78); p.sapka.rotation.set(-.30 + C.sx + a * 1.95, 0, C.sz); p.sapka.scale.setScalar(sapB); p.sakal1.rotation.x = C.sa - C.eg * .8;
        const hl = h.hal || R[2] || 'dur'; if (hl !== halE) { halE = hl; kk.yuz.hal(hl); }
        gt -= dt; let g = gkH; if (gt < 0) { const q = -gt / .22; if (q >= 1) gt = 2.5 + Math.random() * 4; else g *= 1 - sin(PI * q); } gk += (g - gk) * (1 - Math.exp(-30 * dt)); p.sgoz.scale.set(1, max(.06, gk), 1);
      },
      bosalt() { kk.bosalt(); G.removeFromParent(); }
    };
    h.guncelle(1); return h;
  }

  /* ================= SAKLANMA ŞAPKASI ================= */
  function sapkaP() {
    const S = SEKIL, P = [];
    P.push({ ad: 'taban', mil: [0, 0, 0], g: [
      { tur: 'kumas', g: S.tombul([[0, .02], [.55, .02], [1.02, -.02], [1.10, .05], [1.0, .12], [.72, .20], [.66, .42], [.60, .66], [.2, .70], [0, .70]], 26), renk: [MORK, MOR, MORA] },
      { g: S.halka(.685, .10, { seg: 26 }), konum: [0, .32, 0], donme: [PI / 2, 0, 0], olcek: [1, 1, 1.3], renk: ALT, tur: 'metal' }, { g: yildiz(.17, .05), konum: [0, .32, .74], donme: [-.12, 0, 0], renk: '#ff5f8a', tur: 'parlak', cizgi: .9 }] });
    P.push({ ad: 'orta', ust: 'taban', mil: [0, .60, 0], yay: { uc: [0, .7, 0], sert: 90, sonum: 6, guc: .8 }, g: [{ tur: 'kumas', g: S.tombul([[0, .52], [.60, .52], [.62, .64], [.52, .98], [.38, 1.30], [.15, 1.36], [0, 1.36]], 22), renk: [MOR, MORA] }, ...yama(S, .30, TUR, .75, .92, .53, -.28, .2), ...yama(S, .24, '#46c8b0', -.95, .78, .57, -.25, -.2)] });
    P.push({ ad: 'uc', ust: 'orta', mil: [0, 1.26, 0], yay: { uc: [.2, .5, 0], sert: 55, sonum: 4.5, guc: 1.1 }, g: [{ tur: 'kumas', g: S.boru([[0, 1.18, 0], [.05, 1.50, -.02], [.24, 1.72, 0], [.50, 1.66, .05]], .39, .09, { kes: 13, seg: 10, uc: .02 }), renk: [MORA, MOR] }, { g: S.top(.14, { seg: 12 }), konum: [.58, 1.58, .07], renk: '#ffe25a', tur: 'metal' }] });
    P.push({ ad: 'sakal', ust: null, mil: [0, .12, .80], yay: { uc: [0, -.1, .5], sert: 80, sonum: 5 }, g: { tur: 'tuy', g: S.hamur([{ top: [0, .14, .92], r: [.36, .15, .28], renk: LILA }, { top: [.05, .12, 1.28], r: [.27, .13, .26], renk: '#bb92f6' }, { kap: [[.03, .10, 1.50], [.18, .13, 1.80]], r0: .15, r1: .05, renk: LILK }, { boya: [.1, .28, 1.1], r: [.06, .1, .35], renk: '#f0e2ff', sert: .3 }], { k: .16, n: 17 }), renk: '#fff' } });
    P.push({ ad: 'ayak', cift: true, ust: null, mil: [.62, .08, .55], g: { tur: 'parlak', g: S.hamur([{ top: [.70, .11, .86], r: [.17, .12, .26], renk: TUR }, { kap: [[.73, .12, 1.06], [.77, .27, 1.26]], r0: .11, r1: .06, renk: TUR }, { top: [.77, .36, 1.22], r: .08, renk: ALT, k: .04 }], { k: .1, n: 12 }) } });
    P.push({ ad: 'kulak', cift: true, ust: 'taban', mil: [.42, .10, .98], yay: { uc: [.1, .5, 0], sert: 60, sonum: 5 }, g: [{ g: S.yaprak(.34, .95, .25, { kalin: .35, uc: .6 }), konum: [.42, .06, 1.00], donme: [.25, 0, -.35], renk: '#fff4ee', cizgi: 1 }, { g: S.yaprak(.17, .68, .25, { kalin: .3 }), konum: [.43, .12, 1.08], donme: [.25, 0, -.35], renk: '#ff9fb8', cizgi: 0 }] });
    return P;
  }
  function sapka() {
    const kk = KUKLA.kur({ ad: 'hokus_sapka', kontur: 3.2, isl: .2, parcalar: sapkaP, nefesKemik: 'taban', nefes: .6 }), p = kk.p; let ez = 0, ezV = 0, dl = 0, dlH = 0, sk = 1, tit = 0, ya = 0, yaH = 0, ku = 0, kuH = 0, t = Math.random() * 6; const G = new THREE.Group(), ic = new THREE.Group(); ic.add(kk.grup); G.add(ic);
    const h = { grup: G, ic, kk, kalk: 0, dolu(b) { dlH = b ? 1 : 0; }, sakal(k) { sk = k; }, kulak(b) { kuH = b ? 1 : 0; }, yat(k) { yaH = k; }, ez(k) { ezV -= k * 9; }, titre(k) { tit = k; },
      guncelle(dt) { t += dt; const n = Math.max(1, Math.ceil(dt * 90)), d = dt / n; for (let i = 0; i < n; i++) { ezV += (-ez * 210 - ezV * 11) * d; ez += ezV * d; } const q = 1 - Math.exp(-14 * dt); dl += (dlH - dl) * q; ya += (yaH - ya) * q; ku += (kuH - ku) * q;
        const e = kis(ez, -.45, .5), g = tit * (.5 + .5 * sin(t * 5)), k = h.kalk; ic.scale.set(1 - e * .55, 1 + e, 1 - e * .55); ic.rotation.set(0, 0, sin(t * 34) * .035 * g + ya * .1); p.taban.position.y = k * .5 + abs(sin(t * 17)) * .05 * g; p.taban.rotation.set(-k * .35 - ya * .5, 0, sin(t * 17) * .05 * g); p.orta.rotation.x = ya * .8; p.uc.rotation.x = ya * .7;
        const s = max(.001, dl); p.sakal.scale.set(s * 1.4, s * 1.5, max(.001, s * (.5 + .75 * sk))); p.sakal.rotation.y = sin(t * 7) * .22 * dl; p.ayakL.scale.setScalar(s * 1.2); p.ayakR.scale.setScalar(s * 1.2); p.ayakL.rotation.x = -max(0, sin(t * 9)) * .5 * dl; p.ayakR.rotation.x = -max(0, -sin(t * 9)) * .5 * dl; p.kulakL.scale.setScalar(max(.001, ku)); p.kulakR.scale.setScalar(max(.001, ku)); p.kulakL.rotation.z = sin(t * 4) * .2; p.kulakR.rotation.z = -sin(t * 4 + 1) * .2; },
      bosalt() { kk.bosalt(); G.removeFromParent(); } }; h.guncelle(.3); return h;
  }

  /* ================= DEV ŞAPKA ================= */
  const YA = [[1.22, 3.1, 1.56, TUR, .74, .15], [-1.25, 2.95, 1.62, '#46c8b0', .70, -.2], [.05, 4.0, 1.14, '#ff6fa0', .56, .1], [-.78, 3.95, 1.16, '#ffd04a', .5, .3], [.85, 3.95, 1.16, '#5aa8ff', .5, -.3]];
  function devP() {
    const S = SEKIL, P = [];
    P.push({ ad: 'siper', mil: [0, .25, 0], g: [{ tur: 'kumas', g: S.tombul([[0, .16], [1.8, .14], [2.75, .02], [3.05, .16], [2.95, .40], [2.3, .52], [1.7, .62], [0, .62]], 34), renk: [MORK, MORK, MOR] }, { g: S.halka(2.98, .11, { seg: 40 }), konum: [0, .24, 0], donme: [PI / 2, 0, 0], renk: ALT, tur: 'metal', cizgi: .8 }] });
    P.push({ ad: 'govde', mil: [0, .5, 0], g: [{ tur: 'kumas', g: S.tombul([[0, .40], [1.70, .42], [1.98, .70], [2.06, 1.25], [1.98, 1.85], [1.86, 2.25], [1.76, 2.5], [.6, 2.56], [0, 2.56]], 34), renk: [MOR, MOR, '#7c46dc', MORA] }, { g: S.halka(1.80, .15, { seg: 34 }), konum: [0, 2.36, 0], donme: [PI / 2, 0, 0], olcek: [1, 1, 1.3], renk: ALT, tur: 'metal' }] });
    P.push({ ad: 'bas', ust: 'govde', mil: [0, 2.3, 0], yay: { uc: [0, 1.5, 0], sert: 85, sonum: 6, guc: .55 }, g: [{ tur: 'kumas', g: S.tombul([[0, 2.20], [1.74, 2.22], [1.80, 2.42], [1.60, 3.0], [1.30, 3.7], [.98, 4.3], [.4, 4.42], [0, 4.42]], 30), renk: [MOR, '#7c46dc', MORA] }] });
    P.push({ ad: 'uc1', ust: 'bas', mil: [0, 4.25, 0], yay: { uc: [.2, .9, 0], sert: 50, sonum: 4.5, guc: .9 }, g: { tur: 'kumas', g: S.boru([[0, 4.1, 0], [.08, 4.75, -.03], [.45, 5.25, 0], [1.0, 5.40, .1]], 1.0, .30, { kes: 16, seg: 11, uc: .02 }), renk: [MORA, MOR] } });
    P.push({ ad: 'uc2', ust: 'uc1', mil: [.95, 5.38, .1], yay: { uc: [.6, -.4, .1], sert: 36, sonum: 3.6, guc: 1.2 }, g: [{ tur: 'kumas', g: S.boru([[.85, 5.40, .08], [1.35, 5.28, .16], [1.62, 4.85, .22]], .32, .15, { kes: 12 }), renk: MOR }, { g: S.top(.33, { seg: 16 }), konum: [1.68, 4.60, .24], renk: '#ffe25a', tur: 'metal' }] });
    YA.forEach((y, i) => P.push({ ad: 'yama' + i, ust: 'bas', mil: [sin(y[0]) * y[2], y[1], cos(y[0]) * y[2]], g: yama(S, y[4], y[3], y[0], y[1], y[2], -.42, y[5], 2) }));
P.push({ ad: 'dil', ust: 'govde', mil: [0, .95, 1.75] });
    P.push({ ad: 'kol', cift: true, ust: 'govde', mil: [1.95, 1.4, .3], yay: { uc: [.8, -.4, .3], sert: 70, sonum: 6, guc: .7 }, g: [{ tur: 'kumas', g: S.boru([[1.85, 1.4, .3], [2.4, 1.25, .5], [2.75, .95, .85]], .22, .26, { kes: 10 }), renk: MOR }, { g: S.hamur([{ top: [2.90, .82, 1.05], r: [.36, .32, .34], renk: ELD }, { kap: [[2.75, .72, 1.28], [2.68, .6, 1.52]], r0: .14, r1: .12, renk: ELD }, { kap: [[2.98, .72, 1.32], [3.0, .58, 1.56]], r0: .14, r1: .12, renk: ELD }, { kap: [[3.18, .76, 1.2], [3.3, .64, 1.4]], r0: .13, r1: .11, renk: ELD }, { kap: [[2.62, .95, 1.1], [2.42, 1.05, 1.25]], r0: .13, r1: .11, renk: ELD }], { k: .12, n: 17 }) }] });
    P.push({ ad: 'etiket', ust: 'govde', mil: [1.25, .62, 1.62], yay: { uc: [0, -.4, .3], sert: 60, sonum: 4 }, g: [{ g: S.kutu(.46, .62, .09, .06, { seg: 2 }), konum: [1.3, .52, 2.0], donme: [-.6, .6, .1], renk: '#fff6dc', cizgi: .9 }, { g: yildiz(.14, .03), konum: [1.33, .55, 2.07], donme: [-.6, .6, .1], renk: '#ff5f8a', tur: 'duz', cizgi: .4 }] });
    return P;
  }
  function devSapka() {
    const kk = KUKLA.kur({ ad: 'hokus_dev', kontur: 4.2, isl: .22, parcalar: devP, nefesKemik: 'govde', yuz: { ust: 'bas', goz: [[.66, 2.98, 1.50], .47], egim: .36, acik: .26, cukur: .62, ag: [0, 1.42, 2.02], agEn: 1.02, agEgim: .1, iris: '#ff9d1e', ten: '#7c46dc', kasRenk: '#2c1260', kasKalin: 1.1, tur: 'yuvarlak', gulus: .5, yanak: [[1.35, 1.9, 1.35], .4], yanakRenk: '#ff70c0' } });
    const p = kk.p, G = new THREE.Group(), ic = new THREE.Group(); ic.add(kk.grup); G.add(ic); const dl = SEKIL.ag([{ tur: 'parlak', g: SEKIL.hamur([{ kap: [[0, -.03, -.05], [0, -.15, .75]], r0: .42, r1: .46, renk: '#ff7f92' }, { kap: [[0, -.17, .85], [0, -.37, 1.35]], r0: .46, r1: .36, renk: '#ff95a2' }, { boya: [0, .20, .95], r: [.06, .4, .7], renk: '#e2566e' }], { k: .2, n: 16, golge: .3 }), renk: '#fff' }], { kalin: 4 }); p.dil.add(dl); let ez = 0, ezV = 0, dol = 0, dolG = 0, em = 0, emH = 0, di = 0, diH = 0, t = 0, si = 0, siH = 0, ag = -1; const yT = [0, 0, 0, 0, 0], yA = [0, 0, 0, 0, 0];
    const h = { grup: G, ic, kk, yuz: kk.yuz, kolL: 0, kolR: 0, yan: 0, eg: 0, sis: 0, YAMA: YA.length, goz(a) { kk.yuz.hal(a); ag = -1; }, agiz(k) { ag = k; }, dol(k) { dol = k; }, em(k) { emH = k; }, dil(k) { diH = k; }, siper(k) { siH = k; }, ez(k) { ezV -= k * 7; }, yamaAt(i) { if (yT[i] <= 0) yT[i] = .001; }, yamaTak() { yT.fill(0); }, yamaYer(i, v) { return p['yama' + i].getWorldPosition(v); }, agizYer(v) { return v.set(0, 1.3, 2.2).applyMatrix4(G.matrixWorld); },
      guncelle(dt) {
        t += dt; const n = Math.max(1, Math.ceil(dt * 90)), d = dt / n; for (let i = 0; i < n; i++) { ezV += (-ez * 120 - ezV * 7) * d; ez += ezV * d; } const q = 1 - Math.exp(-9 * dt); dolG += (dol - dolG) * q; em += (emH - em) * q; di += (diH - di) * q; si += (siH - si) * q; const e = kis(ez, -.4, .45), z = em * sin(t * 38);
        ic.scale.set(1 - e * .5, 1 + e, 1 - e * .5); ic.rotation.set(h.eg + em * .16 + z * .010, 0, h.yan + sin(t * 1.6) * .025); const s = dolG + h.sis;
        p.govde.scale.set(1 + s * .30 + em * .06 + z * .012, 1 + s * .06 - em * .05, 1 + s * .30 + em * .05); p.bas.scale.set(1 / (1 + s * .30) * (1 + s * .16 + h.sis * .35), 1 - h.sis * .10, 1 / (1 + s * .30) * (1 + s * .16 + h.sis * .35)); p.siper.scale.set(1 + s * .06, 1, 1 + s * .06); p.siper.rotation.x = -si * .30; p.siper.position.y = .25 + si * .5;
        dl.visible = di > .03; p.dil.scale.set(max(.001, Math.min(1, di * 1.6)), max(.001, Math.min(1, di * 1.6)), max(.001, di)); p.kolL.rotation.set(0, h.kolLy || 0, h.kolL + sin(t * 2.2) * .08); p.kolR.rotation.set(0, h.kolRy || 0, -h.kolR - sin(t * 2.2 + .6) * .08); if (ag >= 0) kk.yuz.agiz(ag);
        for (let i = 0; i < 5; i++) { if (yT[i] > 0) yT[i] = Math.min(1, yT[i] + dt * 1.4); yA[i] = yT[i]; const y = p['yama' + i], k = yT[i]; y.rotation.set(0, 0, k > 0 ? (sin(k * 22) * (1 - k) + .9) * (i % 2 ? 1 : -1) : 0); y.scale.setScalar(k > 0 ? 1 + sin(PI * Math.min(1, k * 2.2)) * .35 : 1); }
      },
      bosalt() { kk.bosalt(); G.removeFromParent(); } }; h.guncelle(.3); return h;
  }
  window.HOKUS = { kur, sapka, devSapka, HR, CAL_AN: .7, yildiz, yama, RENK: { MOR, MORK, MORA, ALT, LILA, LILK, TEN, CAM, TUR } };
})();
