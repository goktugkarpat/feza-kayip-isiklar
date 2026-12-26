/* Masal 1: `acilis` (38 sn) ve `orman_gir batik_gir bozkir_gir dagalti_gir buz_gir`. Sahibi: masal_1. Motoru masal.js (MASAL). Dene: deneme/masal_1.html?hangi=batik_gir
   Girişlerin iskeleti hep aynı: ① dünya ufka kadar kalkar ② koruyucunun düşü altınla çizilir, sis gelir, düş dağılır, gözler mahmurlaşır ③ yoldaşla selam, sayfanın içine dalış.
   Takim: birlikte dönen/kayan kâğıt parçaları (krallar). Biçimler svg yolu, 0..100 kare, y aşağı. */
(function () {
  'use strict';
  if (!window.MASAL || !MASAL.tanim) { if (window.MV && MV.eksik) MV.eksik.push('masal_1: MASAL yok'); return; }
  const PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, max = Math.max, min = Math.min, kis = MV.kis, yum = MV.yum, kar = MV.kar;

  /* ══════════ BİÇİMLER ══════════ */
  const B = {
    /* ana ağaç: kıvrık dallı, kökleri yayılan, ortasında kapı oyuğu */
    kokkapi: 'M0 100Q10 92 14 78Q18 40 30 22Q38 6 50 4Q62 6 70 22Q82 40 86 78Q90 92 100 100L88 100Q80 96 76 100L66 100L66 62Q64 40 50 38Q36 40 34 62L34 100L24 100Q20 96 12 100Z',
    govde: 'M22 100Q38 80 38 50Q38 22 24 0L76 0Q62 22 62 50Q62 80 78 100Q68 95 60 100Q50 93 40 100Q32 95 22 100Z',
    tac: 'M8 78Q-4 68 4 54Q-4 38 12 32Q12 12 32 14Q44 -4 62 8Q82 2 86 22Q104 28 97 46Q106 62 92 72Q84 88 68 80Q54 92 40 82Q22 92 8 78Z',
    kokler: 'M0 100Q6 60 22 70Q30 20 44 50Q54 0 64 48Q76 26 80 68Q94 58 100 100Z',
    sarmasik: 'M0 26Q20 2 50 0Q80 2 100 26L97 40Q92 58 88 34Q82 74 76 38Q70 52 66 30Q58 92 50 36Q44 60 38 30Q32 72 26 36Q20 54 14 32Q8 66 4 30Z',
    /* deniz */
    sedefkule: 'M26 100Q34 72 33 46L22 45Q19 40 23 36L31 35Q28 14 50 0Q72 14 69 35L77 36Q81 40 78 45L67 46Q66 72 74 100Z',
    tarak: 'M42 100L36 88Q6 70 2 42Q6 34 13 38Q12 20 22 16Q29 18 31 24Q34 8 44 4Q50 6 50 6Q50 6 56 4Q66 8 69 24Q71 18 78 16Q88 20 87 38Q94 34 98 42Q94 70 64 88L58 100Z',
    canevi: 'M8 100L12 44L4 44L4 36L14 34Q22 8 50 0Q78 8 86 34L96 36L96 44L88 44L92 100L72 100L72 58Q70 42 50 42Q30 42 28 58L28 100Z',
    can: 'M44 8Q44 0 50 0Q56 0 56 8Q76 14 77 44Q78 72 92 84L92 90L60 90Q58 100 50 100Q42 100 40 90L8 90L8 84Q22 72 23 44Q24 14 44 8Z',
    kopuk: 'M0 100L0 44Q4 26 14 34Q16 12 28 24Q36 6 46 26Q56 10 64 28Q74 12 80 34Q92 24 100 48L100 100Z',
    /* bozkır */
    kahraman: 'M30 100L30 74Q22 66 24 48Q22 36 34 31Q41 29 43 25Q38 21 39 12Q39 6 42 4L36 0Q44 -1 50 1Q56 -1 64 0L58 4Q61 6 61 12Q62 21 57 25Q59 29 66 31Q78 36 76 48Q78 66 70 74L70 100Z',
    tasat: 'M30 100Q33 74 24 58Q12 60 5 52Q0 46 5 40Q16 34 24 20Q30 10 36 9L35 0L44 8Q62 8 74 26Q90 46 92 72Q95 88 100 100Z',
    yele: 'M0 6Q24 -4 48 12Q78 30 88 62Q92 84 100 100Q84 96 80 84Q80 94 70 88Q70 72 60 66Q60 76 50 68Q50 52 40 46Q40 54 30 46Q30 30 20 24Q20 30 12 26Q12 14 0 6Z',
    /* dağaltı */
    sutun: 'M4 100L4 92L14 90L18 78L18 24L12 14L0 10L0 0L100 0L100 10L88 14L82 24L82 78L86 90L96 92L96 100Z',
    kristaldemet: 'M12 100L0 58L10 40L22 60L26 22L40 0L52 24L54 56L64 34L76 24L86 42L84 66L94 58L100 72L90 100Z',
    kanat: 'M0 100L0 34Q6 0 100 0L100 100Z',
    /* buz */
    donukselale: 'M0 14Q2 0 16 1Q30 -3 44 2Q60 -3 76 1Q98 0 100 14L100 66Q97 90 92 68Q88 60 85 80Q81 100 77 76Q73 62 69 84Q63 104 58 78Q54 66 50 88Q45 106 40 80Q36 62 32 82Q28 98 23 72Q19 60 15 78Q10 92 6 70Q3 60 0 74Z',
    buzkemer: 'M0 100Q2 34 26 12Q50 -8 74 12Q98 34 100 100L78 100Q80 60 67 42Q65 54 62 40Q59 33 57 36Q55 47 52 35Q50 31 47 35Q45 44 43 36Q40 33 38 41Q35 51 33 42Q20 60 22 100Z',
    karcam: 'M46 100L46 88L10 90Q26 78 32 68L18 70Q32 56 37 46L28 47Q42 30 50 0Q58 30 72 47L63 46Q68 56 82 70L68 68Q74 78 90 90L54 88L54 100Z',
    kartepe: 'M50 0Q58 28 72 47L63 45Q56 54 50 46Q44 54 37 45L28 47Q42 28 50 0Z',
    /* krallar */
    kaftan: 'M10 100Q22 62 28 34Q32 8 50 6Q68 8 72 34Q78 62 90 100Q50 108 10 100Z',
    onluk: 'M34 100Q38 40 42 0L58 0Q62 40 66 100Z', pelerin: 'M0 100Q14 40 30 12Q50 -6 70 12Q86 40 100 100Q50 92 0 100Z',
    kol: 'M28 0Q50 -8 72 0Q84 34 84 100Q50 108 16 100Q16 34 28 0Z', bas: 'M50 0Q88 0 94 42Q96 92 50 100Q4 92 6 42Q12 0 50 0Z',
    tac1: 'M8 100L0 22L26 54L50 0L74 54L100 22L92 100Q50 92 8 100Z', tac2: 'M10 100L6 46Q0 26 12 26Q22 28 22 46Q24 58 34 50Q38 40 36 24Q38 0 50 0Q62 0 64 24Q62 40 66 50Q76 58 78 46Q78 28 88 26Q100 26 94 46L90 100Q50 92 10 100Z',
    sakal: 'M0 0Q50 26 100 0Q104 48 76 80Q60 92 50 100Q40 92 24 80Q-4 48 0 0Z', biyik: 'M50 26Q70 -10 100 20Q92 24 90 40Q66 84 50 52Q34 84 10 40Q8 24 0 20Q30 -10 50 26Z',
    top: 'M50 0Q100 0 100 50Q100 100 50 100Q0 100 0 50Q0 0 50 0Z', kasci: 'M0 100Q10 0 50 0Q90 0 100 100Q70 46 50 46Q30 46 0 100Z', elma: 'M24 100Q0 78 6 52Q2 30 14 28Q20 6 32 10Q44 -2 54 8Q68 2 74 16Q90 16 90 38Q104 52 92 72Q84 98 64 100Z',
    /* ev */
    duvar: 'M0 0L100 0L100 100L0 100ZM37 20L37 62L63 62L63 20Z', cerceve: 'M0 0L100 0L100 100L0 100ZM8 8L8 48L46 48L46 8ZM54 8L54 48L92 48L92 8ZM8 56L8 92L46 92L46 56ZM54 56L54 92L92 92L92 56Z',
    perdeL: 'M0 0L100 0Q92 40 46 66Q62 84 54 100L0 100Z', yatak: 'M0 100L0 14Q4 0 14 14L16 52Q58 38 90 52L92 34Q98 26 100 36L100 100L90 100L90 86L16 86L16 100Z', yorgan: 'M0 40Q50 0 100 30L100 100L0 100Z', yastik: 'M6 90Q-4 50 10 12Q50 -6 92 12Q104 50 94 90Q50 104 6 90Z',
    tahtakilic: 'M50 0Q62 10 60 26L58 66L80 66Q86 71 80 76L57 76L58 94Q50 104 42 94L43 76L20 76Q14 71 20 66L42 66L40 26Q38 10 50 0Z', masa: 'M0 0L100 0L100 14L92 14L92 100L82 100L82 24L18 24L18 100L8 100L8 14L0 14Z', kapikasa: 'M0 100L0 20Q8 0 50 0Q92 0 100 20L100 100L88 100L88 26Q80 12 50 12Q20 12 12 26L12 100Z', evici: 'M0 100L0 14Q8 0 50 0Q92 0 100 14L100 100Z',
    alev: 'M50 0Q54 24 74 42Q94 62 82 84Q72 100 50 100Q28 100 18 84Q8 66 24 48Q30 56 34 54Q32 26 50 0Z', kulesi: 'M18 100L26 40L14 38L10 18L18 18L18 26L30 26L30 18L42 18L42 26L58 26L58 18L70 18L70 26L82 26L82 18L90 18L86 38L74 40L82 100Z', zirve: 'M0 100Q14 84 22 66Q28 60 33 42Q38 34 42 14Q46 4 50 0Q56 4 59 16Q63 32 68 40Q72 58 79 66Q86 84 100 100Z', karust: 'M0 100Q18 60 34 22Q42 4 50 0Q60 6 68 24Q82 62 100 100Q86 78 78 92Q70 66 60 84Q50 60 40 86Q30 66 22 92Q14 78 0 100Z'
  };
  const F_ = a => B[a] || a;

  /* yumuşak çizilmiş uzun sırtlar (noktalar y yukarı) */
  function sirt(tohum, n, dalga, sivri) { const r = MV.rasgele(tohum), P = [[0, 0]]; for (let i = 0; i <= n; i++) P.push([i / n * 10, 1 - dalga * r() * (sivri && i % 2 ? 1.6 : 1)]); P.push([10, 0]); return sivri ? [P, { keskin: 1 }] : [P]; }
  /* ot şeridi: üst üste ince bıçaklar */
  function otlar(tohum, n) { const r = MV.rasgele(tohum), P = [[0, 0]]; n = Math.round(n * 2.1); for (let i = 0; i < n; i++) { const x = i / n * 10, w = 10 / n, h = (.62 + .38 * r()) * (i % 3 ? 1 : .8), e = (.4 + 1.5 * r()) * w * (r() < .3 ? -.7 : 1); P.push([x + w * .06, .26], [x + w * .20 + e * .22, h * .58], [x + w * .46 + e * .66, h * .88], [x + w * .5 + e * 1.15, h], [x + w * .66 + e * .60, h * .80], [x + w * .78 + e * .2, h * .5], [x + w * .96, .24]); } P.push([10, 0]); return [P, { keskin: 1 }]; }
  /* yukarıdan sarkan yuvarlak uçlu dikitler */
  function sarkit(tohum, n) { const r = MV.rasgele(tohum), P = [[0, 1]]; for (let i = 0; i < n; i++) { const x = i / n * 10, w = 10 / n, h = .75 - (i % 2 ? .3 : .68) * (.5 + .5 * r()); P.push([x + w * .04, .80], [x + w * .30, h + .22], [x + w * .44, h + .03], [x + w * .54, h + .02], [x + w * .70, h + .24], [x + w * .96, .79]); } P.push([10, 1]); return [P, { keskin: 1 }]; }
  /* gök, uzak pusu ve onun gücü: kâğıtlar uzaklaştıkça bu renge boyanır */
  function hava(S, g, pus, k) { S.gok(g); const h = new THREE.Color(pus).convertLinearToSRGB(), R = S.U.uSisR.value, Z = S.U.uSisK.value; S.pusH = [h.r, h.g, h.b, k === undefined ? .55 : k]; if (!S.pusE) { S.pusE = 1; S.ekle(new THREE.Group(), () => { const p = S.pusH; R.set(p[0], p[1], p[2]); Z.z = p[3]; }); } }
  /* deniz şeridi: kıvrık tepeli dalgalar */
  function deniz(n, faz) { const P = [[0, 0]], N = n * 18; for (let i = 0; i <= N; i++) { const t = i / 18 + faz, f = t - Math.floor(t); P.push([i / N * 10 - .16 * Math.pow(f, 3) * (f < .9 ? 1 : 0), .66 + .34 * Math.pow(f, 1.7) * (f < .82 ? 1 : (1 - f) / .18)]); } P.push([10, 0]); return [P, { keskin: 1 }]; }

  /* düş çizimi: açık svg yolları → {renk, yol} (0..100, y aşağı) */
  function resim(d, renk, oyna) {
    const R = [], k = d.match(/[MLQC]|-?[\d.]+/g); let i = 0, c = '', P = null, x = 0, y = 0; const s = () => +k[i++];
    while (i < k.length) { if (/[MLQC]/.test(k[i])) c = k[i++]; if (c === 'M') { P = [[x = s(), y = s()]]; R.push(P); c = 'L'; } else if (c === 'L') P.push([x = s(), y = s()]); else if (c === 'Q') { const a = s(), b = s(), X = s(), Y = s(); for (let j = 1; j <= 8; j++) { const t = j / 8, u = 1 - t; P.push([u * u * x + 2 * u * t * a + t * t * X, u * u * y + 2 * u * t * b + t * t * Y]); } x = X; y = Y; } else { const a = s(), b = s(), e = s(), f = s(), X = s(), Y = s(); for (let j = 1; j <= 12; j++) { const t = j / 12, u = 1 - t; P.push([u * u * u * x + 3 * u * u * t * a + 3 * u * t * t * e + t * t * t * X, u * u * u * y + 3 * u * u * t * b + 3 * u * t * t * f + t * t * t * Y]); } x = X; y = Y; } }
    return { renk: renk || '#ffd76a', yol: R.map(P => P.map(q => [q[0], 100 - q[1]])), oyna };
  }
  const DUS = {
    /* dallardan köprü: tavşan, geyik yavrusu, kirpi geçer */
    kopru: resim('M0 78Q18 74 24 60Q34 46 50 46Q66 46 76 60Q82 74 100 78M8 92Q26 86 33 70Q40 58 50 58Q60 58 67 70Q74 86 92 92M4 76Q0 64 8 60Q16 66 4 76M96 76Q100 64 92 60Q84 66 96 76M47 46Q38 44 41 36Q34 34 37 27Q38 24 41 24Q36 10 40 9Q44 10 44 22Q45 9 49 10Q51 14 47 24Q52 27 50 33Q56 36 55 45M66 50L67 42Q62 38 65 32Q72 28 78 31Q80 22 84 21Q82 14 85 13Q87 14 87 19Q92 21 91 25Q86 28 85 32Q86 38 83 42L83 58M73 42L73 53M30 52Q20 52 20 44L16 41Q20 38 22 38L24 32L27 36L31 31L33 36L37 34Q40 42 34 49', '#ffe08a', 'nefes'),
    /* büyük çan, ses halkaları, altta yolunu bulan gemi */
    can: resim('M50 6Q44 6 45 12Q30 16 30 34Q30 48 22 54L78 54Q70 48 70 34Q70 16 55 12Q56 6 50 6M44 55Q50 64 56 55M18 20Q10 32 16 46M8 14Q-3 32 6 52M82 20Q90 32 84 46M92 14Q103 32 94 52M32 84L68 84Q64 95 58 95L42 95Q36 95 32 84M49 84L49 64Q62 72 64 80L49 80M46 80L36 80Q40 72 46 68M4 92Q12 86 20 92M80 92Q88 86 96 92', '#ffe08a', 'sallan'),
    /* bahar rüzgârı: sarmallar ve açan çiçekler */
    bahar: resim('M0 34Q30 16 54 28Q72 40 60 50Q48 54 48 44Q50 38 56 41M10 54Q44 60 74 42Q94 30 88 18Q80 8 74 18Q74 26 82 24M0 70Q34 78 58 66M22 92Q22 82 18 78Q12 76 13 68Q17 70 19 72Q21 64 24 64Q26 68 27 72Q30 69 33 69Q33 77 27 79Q23 82 22 92M70 94Q70 84 66 80Q59 78 61 69Q65 71 67 74Q69 65 73 65Q75 69 76 74Q79 71 82 71Q82 79 75 81Q71 84 70 94M46 94Q46 88 43 86Q40 82 44 80Q46 78 49 80Q53 83 49 86Q47 88 46 94', '#fff0a0', 'uc'),
    /* omuzda duran kapı; altından minikler güneşe geçer */
    kapi: resim('M10 96L10 44Q10 6 50 6Q90 6 90 44L90 96M20 96L20 46Q20 17 50 17Q80 17 80 46L80 96M38 62Q38 46 50 46Q62 46 62 62M50 40L50 32M34 48L28 41M66 48L72 41M30 62L24 60M70 62L76 60M26 96L28 84Q24 82 25 77Q28 72 32 76Q34 81 31 84L35 96M45 96L47 80Q43 77 44 72Q48 66 53 71Q55 77 52 80L56 96M66 96L68 86Q64 84 65 79Q68 74 72 78Q74 83 71 86L75 96', '#ffe08a', 'nefes'),
    /* yünün altında ısınan iki yolcu ve bir yürek */
    yun: resim('M6 88Q-2 72 8 64Q2 48 16 42Q16 26 32 26Q40 12 54 18Q70 12 76 28Q92 30 90 46Q102 54 94 68Q102 82 92 90M36 92L38 76Q31 72 33 63Q38 55 46 60Q50 68 45 75L48 92M56 92L58 80Q53 76 55 69Q60 63 66 68Q69 75 64 80L66 92M35 76Q42 80 47 75M56 81Q61 84 65 80M50 50Q38 42 42 34Q47 30 50 37Q53 30 58 34Q62 42 50 50M14 14L14 2M8 5L20 11M20 5L8 11M84 16L84 4M78 7L90 13M90 7L78 13', '#ffe6b0', 'nefes'),
    mum: resim('M50 4Q56 26 74 42Q92 62 80 82Q70 96 50 96Q30 96 20 82Q8 64 24 48Q32 42 34 34Q40 44 42 48Q52 32 50 4M50 48Q60 62 64 72Q64 86 50 86Q36 86 38 72Q42 64 50 48', '#ffd76a', 'nefes')
  };

  /* ══════════ TAKIM ══════════ */
  function takim(S, o) { const L = [], T = { x: o.x || 0, y: o.y || 0, z: o.z || 0, don: 0, ol: o.ol || 1, L, kalk: o.kalk || 0,
    p(s, a) { const l = S.katman(F_(s), Object.assign({ kalk: T.kalk + (a.gec || 0), cizgi: .016 }, a, { x: T.x + (a.x || 0) * T.ol, y: T.y + (a.y || 0) * T.ol, z: T.z + (a.z || 0), boy: a.boy * T.ol, en: a.en ? a.en * T.ol : undefined })); l.g = { x: a.x || 0, y: a.y || 0, don: 0, dx: 0, dy: 0 }; L.push(l); return l; },
    adim() { const c = cos(T.don), s = sin(T.don); for (const l of L) { const x = (l.g.x + l.g.dx) * T.ol, y = (l.g.y + l.g.dy) * T.ol; l.x = T.x + x * c - y * s; l.y = T.y + x * s + y * c; l.don = T.don + l.g.don; } } }; return T; }

  /* kral: gövde, yüz, taç, iki kol. kolun ucu elin yeri */
  function kral(S, o) {
    const T = takim(S, o), g = o.gen || 1, h = o.uz || 1, K = Object.assign(T, { omuz: 1.62 * h, kolL: 0, kolR: 0, bas_: 0 });
    T.p('pelerin', { boy: 2.1 * h, en: 2.0 * g, z: -.10, renk: o.r3, renk2: o.r4 });
    const kolYap = s => { const k = T.p('kol', { x: s * .42 * g, y: K.omuz - .1, boy: .86, en: .40, z: s < 0 ? .20 : .20, renk: o.r1, renk2: o.r2 }), e = T.p('elma', { x: s * .42 * g, y: K.omuz + .7, boy: .26, z: .24, renk: '#ffd9b8', renk2: '#f0b088' }); return { k, e, s }; };
    T.p('kaftan', { boy: 1.95 * h, en: 1.5 * g, renk: o.r1, renk2: o.r2, desen: o.desen }); T.p('onluk', { y: .02, boy: 1.6 * h, en: .44 * g, z: .05, renk: '#fff6e0', renk2: '#e8cfa8', desen: 'nokta' });
    const b = K.B = [], by = 1.78 * h, P = (s, a) => { const l = T.p(s, Object.assign({}, a, { y: by + a.y })); b.push(l); return l; };
    P('bas', { y: 0, boy: .84, en: .84, z: .12, renk: '#ffe0c0', renk2: '#f6b890' }); if (o.sakal) P('sakal', { y: -o.sakal * .82, boy: o.sakal, en: .82, z: .16, renk: o.sr, renk2: o.sr2 }); P('biyik', { y: .20, boy: .18, en: .52, z: .19, renk: o.sr, renk2: o.sr2 }); P('top', { y: .33, boy: .17, z: .22, renk: '#ffb090', renk2: '#ef8a70', cizgi: 0 });
    for (const s of [-1, 1]) { P('top', { x: s * .19, y: .42, boy: .15, z: .17, renk: '#4a2a5a', renk2: '#22123a', cizgi: 0, golge: false, ic: false }); P('top', { x: s * .19 + .03, y: .50, boy: .05, z: .20, renk: '#ffffff', renk2: '#ffffff', cizgi: 0, golge: false, ic: false }); (K.kas = K.kas || []).push(P('kasci', { x: s * .20, y: .62, boy: .07, en: .22, z: .18, renk: o.sr, renk2: o.sr2, cizgi: 0, golge: false })); }
    P(o.tac || 'tac1', { y: .74, boy: .46, en: .86, z: .15, renk: '#ffe890', renk2: '#e89a30', isik: .25 }); P('top', { y: .84, boy: .13, z: .19, renk: o.tas || '#ff7a9a', renk2: '#a82a6a', isik: .3 });
    K.l = kolYap(-1); K.r = kolYap(1);
    K.guncel = () => { for (const [k, a] of [[K.l, K.kolL], [K.r, K.kolR]]) { const q = PI + a * k.s; /* 0: aşağı sarkar, + dışa kalkar */ k.k.g.don = q; k.e.g.x = k.k.g.x - sin(q) * .84; k.e.g.y = K.omuz - .1 + (cos(q) * .84) - .13; } for (const l of b) { l.g.don = K.bas_; const x = l.g.x, y = l.g.y - by, c = cos(K.bas_) - 1, s = sin(K.bas_); l.g.dx = x * c - y * s; l.g.dy = x * s + y * c + (K.basY || 0); } for (const q of K.kas) q.g.dy += K.kasY || 0; T.adim(); };
    K.el = (q, v) => { const l = q > 0 ? K.r.e : K.l.e; return v.set(l.x, l.y + .36, l.z + .35); };
    K.guncel(); return K;
  }

  /* ══════════ ORTAK ══════════ */
  const kat = (S, L) => (s, o) => { const l = S.katman(F_(s), o); (S.L = S.L || []).push(l); if (L) L.push(l); return l; };
  const sol = (S, k, sn) => { for (const l of S.L || []) l.canli(k, sn); };
  const tut = (S, ...a) => { for (const k of a) if (k) k.gizT = undefined; };
  const kisi = (S, ad, o) => S.kisi(ad, Object.assign({ gizli: true }, o)).catch(e => { MV.hata(e, 'masal_1 ' + ad); return null; });
  const dene = (k, f) => { if (k) try { f(k); } catch (e) { MV.hata(e, 'masal_1'); } };
  const canlan = (k, ...adlar) => dene(k, () => { const H = window.HAREKET && HAREKET.liste || {}; for (const a of adlar) if (H[a] || !HAREKET || a === adlar[adlar.length - 1]) { k.hareket(a); return; } });
  /* yerde büyüyen ışık halkası */
  function halka(S, x, y, z, R, sn, renk) { const m = new THREE.Mesh(new THREE.RingGeometry(.80, 1, 72, 1).rotateX(-PI / 2), new THREE.MeshBasicMaterial({ color: renk || '#ffd070', transparent: true, opacity: .9, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })); m.position.set(x, y, z); m.renderOrder = 22; let t = 0; S.ekle(m, dt => { t += dt; const k = kis(t / sn, 0, 1); m.scale.setScalar(.2 + R * (1 - (1 - k) * (1 - k))); m.material.opacity = .85 * (1 - k); m.visible = k < 1; }); return m; }

  const DUS_K = [[0, [0, 1.9, 11.2], [0, 3.8, -4]], [1.2, [0, 2.6, 14.2], [0, 3.65, -.5]], [4.6, [.2, 2.5, 12.8], [0, 3.4, -.5]]];
  /* bir girişin ② ve ③ karesi: koruyucu + düş + sis; yoldaş + dalış */
  function dusKare(S, h, o) { dene(h, () => { if (h.gorun) h.gorun(1); h.poz(o.mutlu || 'dur'); if (h.goz) h.goz(null); });
    const d = S.d = S.dus(DUS[o.dus], { x: o.x || 0, y: o.y, z: o.z, boy: o.boy || 2.4, sn: 1.5, kalin: .019 }); balon(S, (o.x || 0) * 1.42, 2.6 + (o.y - 2.6) * 1.42, -5.1, (o.boy || 2.4) * 1.3);
    S.an(2.15, () => { S.sis(1, { sn: 1.7 }); d.dagit(1.7); S.cal('sis', { guc: .5 }); sol(S, .3, 1.8); S.sisB = S.t; S.hava('isilti', '#c9a6ff'); });
    S.an(2.75, () => dene(h, () => { h.poz(o.dalgin || 'dinle'); if (h.goz) h.goz(.88); }));
    S.ekle(new THREE.Group(), () => sisle(S)); S.kivilcim.boy = .34; }
  /* düşün arkasındaki yumuşak gece balonu: altın çizgi açık renk yaprakların önünde de okunur (koruyucunun arkasında durur, yüzünü örtmez) */
  function balon(S, x, y, z, R) { const u = { uK: { value: 0 }, uT: { value: 0 } }, m = new THREE.Mesh(new THREE.PlaneGeometry(2.7 * R, 2.2 * R), new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, vertexShader: 'varying vec2 v; void main(){ v=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'uniform float uK,uT; varying vec2 v; void main(){ float a=atan(v.y,v.x), r=length(v)*(1.+.045*sin(a*7.+uT*.6)+.03*sin(a*4.-uT*.9)); float k=smoothstep(1.,.62,r); vec3 c=mix(vec3(.17,.13,.44),vec3(.42,.26,.66),smoothstep(.2,1.,r)); gl_FragColor=vec4(c,k*.80*uK); }' })); m.position.set(x, y, z); m.renderOrder = 20; const t0 = S.t; S.ekle(m, dt => { const t = S.t - t0; u.uT.value += dt; u.uK.value = yum(0, .7, t) * (1 - yum(2.5, 3.9, t)); m.visible = u.uK.value > .005; }); }
  function sisle(S) { if (S.sisB && S.h && S.h.sis) S.h.sis(.72 * yum(0, 1.8, S.t - S.sisB)); }
  /* dalışta kamera kahramanların içinden geçmesin: çok yaklaşınca saklanırlar */
  function onde(S, ...L) { S.ekle(new THREE.Group(), () => { for (const k of L) if (k && k.gor && !k.sakli && S.kam.position.z < k.grup.position.z + 1.5) { k.sakli = 1; k.gor(false); } }); }
  function dalis(S, o) { S.sis(.3, { sn: 1.4 }); sol(S, 1, 1.3); S.hava(o.hava || 'isilti'); S.isik(null, .5, 1); const f = S.feza, y = S[o.yoldas]; dene(f, () => f.gor(true)); dene(y, () => y.gor(true)); onde(S, f, y); }

  /* ══════════ A. AÇILIŞ ══════════ */
  /* minik diyarlar: [şekil, boy, en, renk, renk2, ışıklı parça [şekil,x,y,boy,renk]] */
  const MINIK = [
    ['kokkapi', 1.35, 1.0, '#8fe08a', '#2a6a4a', ['ev', 0, .95, .34, '#ffe9a0'], '#5fb870'], ['sedefkule', 1.5, .9, '#ffd9cc', '#4a9ab0', ['top', 0, 1.02, .24, '#fff0b0'], '#3fa8bc'], ['tasat', 1.3, 1.1, '#ffe2a0', '#b8743a', ['gunes', .42, 1.0, .34, '#fff2a0'], '#e0b04a'],
    ['kristaldemet', 1.25, 1.2, '#d8c0ff', '#5a48b8', ['kristal', 0, .22, .62, '#c0f4ff'], '#6a58b8'], ['buzkemer', 1.2, 1.4, '#e4f8ff', '#5a92c8', ['top', 0, .28, .30, '#fff0c0'], '#a8dcf4'],
    ['kale', 1.3, 1.4, '#ffe0ee', '#8a8ad8', ['yildiz', 0, 1.22, .34, '#fff4b0'], '#f0c0dc'], ['acikkitap', 1.05, 1.5, '#fff2d0', '#c07a4a', ['yildiz', 0, .72, .40, '#ffe08a'], '#b8705a'], ['yumurtalik', 1.0, 1.3, '#ffb08a', '#a03a4a', ['yumurta', 0, .34, .56, '#fff0a0'], '#d86a50'],
    ['ada', 1.35, 1.35, '#8af0c0', '#1f7a6a', ['cam', 0, 1.18, .50, '#fff0b0'], '#3fc89a']
  ];
  B.yumurtalik = 'M0 40Q10 52 22 44Q34 56 50 46Q66 56 78 44Q90 52 100 40Q98 84 74 100L26 100Q2 84 0 40Z'; B.yumurta = 'M50 0Q84 20 88 60Q86 100 50 100Q14 100 12 60Q16 20 50 0Z';
  function dunya(S) {
    const K = kat(S); hava(S, { ic: '#ffbcae', orta: '#7a64d8', dis: '#1a1458', yer: [.5, .60, .95], ay: [.82, .82, .05], sn: 1 }, '#9a86e8', .55); S.hava('isilti', '#ffe6a0');
    K(sirt(3, 13, .55, 1), { z: -17, boy: 6.4, en: 46, renk: '#b9a4f0', renk2: '#5a48a8', kalk: .05 }); K(sirt(8, 9, .5), { z: -13, boy: 3.8, en: 38, renk: '#a8b4f4', renk2: '#4a4aa8', kalk: .12 });
    for (const [x, y, z, b, e] of [[-6.6, 3.8, -12, 1.5, 5], [6.8, 4.9, -12, 1.7, 5.6], [-3.9, 5.9, -11.5, 1.0, 3.4], [7.6, 1.0, -6.4, 1.4, 5], [-7.6, .8, -6.4, 1.5, 5.2]]) K('bulut', { x, y, z, boy: b, en: e, renk: '#fff0e4', renk2: '#a89ae0', kalk: .5 + abs(x) * .04, cizgi: .02 });
    K('zirve', { z: -8, boy: 6.2, en: 9.4, renk: '#c4b8ff', renk2: '#4a3a98', kalk: .3, desen: 'tas' }); K('karust', { y: 3.9, z: -7.9, boy: 2.34, en: 3.5, renk: '#ffffff', renk2: '#c8c8f8', kalk: .42 });
    K('kulesi', { y: 5.7, z: -8.1, boy: 1.7, en: 1.15, renk: '#fff0c8', renk2: '#8a6ab8', kalk: .6 }); S.alev = K('alev', { y: 7.15, z: -7.8, boy: 1.7, en: 1.25, renk: '#fff6c0', renk2: '#ff9a3a', isik: .2, kalk: null, cizgi: .03 }); S.alevB = K('alev', { y: 7.2, z: -7.7, boy: .8, en: .6, renk: '#ffffff', renk2: '#ffe27a', isik: .4, kalk: null, cizgi: 0, golge: false });
    S.isiklar = []; MINIK.forEach((m, i) => { const q = i - 4, x = q * 1.62, z = 2.5 - abs(q) * .74, k = 1.0 + abs(q) * .07; K('tepe', { x, y: -.02, z: z - .12, boy: .50, en: 1.9, renk: m[6], renk2: '#2f2a6a', kalk: .9 + i * .05 }); K(m[0], { x, y: .16, z, boy: m[1] * k, en: m[2] * k, renk: m[3], renk2: m[4], kalk: 1.0 + i * .05, cizgi: .022 }); const l = m[5]; S.isiklar.push(K(l[0], { x: x + l[1], y: .16 + l[2] * k, z: z + .07, boy: l[3] * k, renk: l[4], renk2: l[4], isik: 0, kalk: 1.15 + i * .05, cizgi: .015 })); });
  }
  const DUNYA_K = [[0, [0, 5.4, 13.4], [0, 2.1, 0]], [5, [0, 3.9, 15.4], [0, 3.5, 0]]];
  function oda(S) {
    const K = kat(S); hava(S, { ic: '#ffd9a0', orta: '#7a7ad8', dis: '#1c1a58', yer: [.5, .52, .9], sn: 1.2 }, '#b0a0e8', .5); S.hava('isilti', '#ffe0a0'); S.isik('#ffc070', .30, 1.2);
    K(sirt(5, 9, .5), { z: -12, boy: 3.4, en: 24, renk: '#ffc8a0', renk2: '#7a6ac0', kalk: .1 }); K(sirt(2, 7, .6), { z: -10, boy: 2.7, en: 22, renk: '#9aa8e8', renk2: '#4a5aa8', kalk: .15 }); K('ev', { x: -.9, y: 2.0, z: -9.5, boy: .8, renk: '#ffe0a0', renk2: '#a0608a', isik: .5, kalk: .2 }); K('cam', { x: 1.2, y: 1.9, z: -9.5, boy: 1.3, renk: '#7ab8b0', renk2: '#3a4a88', kalk: .2 });
    K('duvar', { z: -4.4, boy: 6.6, en: 15.4, renk: '#f6cfa0', renk2: '#8a5a78', kalk: .3, desen: 'nokta', cizgi: .04 }); K('cerceve', { y: 2.36, z: -4.3, boy: 3.1, en: 4.4, renk: '#fff0cc', renk2: '#c88a5a', kalk: .4, cizgi: .04 });
    K('perdeL', { x: -2.55, y: 1.9, z: -4.1, boy: 3.9, en: 1.7, renk: '#ff9a86', renk2: '#a84a72', kalk: .5, sal: .5 }); K('perdeL', { x: 2.35, y: 1.9, z: -4.1, boy: 3.9, en: 1.7, renk: '#ff9a86', renk2: '#a84a72', kalk: .5, sal: .5, ters: 1 });
    S.duvarK = K('tahtakilic', { x: -4.1, y: 2.3, z: -4.0, boy: 2.0, don: -.55, renk: '#ffdc9a', renk2: '#b0703a', kalk: .6, cizgi: .035 });
    K('masa', { x: -3.4, z: -1.6, boy: 1.15, en: 2.1, renk: '#e8a868', renk2: '#7a4058', kalk: .6 }); S.fener = K('fener', { x: -3.3, y: 1.13, z: -1.5, boy: 1.05, renk: '#ffe6a8', renk2: '#a8683a', kalk: .75, cizgi: .03 }); S.fenerI = K('top', { x: -3.3, y: 1.40, z: -1.62, boy: .52, renk: '#6a5a90', renk2: '#4a3a78', kalk: .8, cizgi: 0 });
    K('evici', { x: 3.75, z: -4.0, boy: 3.5, en: 2.1, renk: '#fff0b8', renk2: '#e8944a', isik: .30, kalk: .5 }); K('kapikasa', { x: 3.75, z: -3.9, boy: 3.75, en: 2.6, renk: '#d8945a', renk2: '#6a3458', kalk: .55, cizgi: .04 });
    K('yatak', { x: 5.9, z: -2.0, boy: 1.35, en: 3.2, renk: '#e0a068', renk2: '#6a3a58', kalk: .8, ters: 1 }); K('yastik', { x: 6.75, y: .74, z: -1.94, boy: .5, en: 1.0, renk: '#ffffff', renk2: '#d8c8f0', kalk: .9 }); K('yorgan', { x: 5.7, y: .30, z: -1.85, boy: .85, en: 2.2, renk: '#7aa8f0', renk2: '#3a4aa8', kalk: .9, desen: 'pul' });
    K('top', { x: -5.4, y: 0, z: .6, boy: .95, renk: '#ff9a7a', renk2: '#b03a6a', kalk: .9, desen: 'dalga' }); K('yildiz', { x: -4.35, y: .02, z: 1.2, boy: .62, renk: '#ffe88a', renk2: '#e0943a', kalk: .95 });
    for (const l of S.L) if (l !== S.fenerI) l.sat = .62;
  }
  function kapiOrmani(S) {
    const K = kat(S); hava(S, { ic: '#fffbd0', orta: '#5fc8a0', dis: '#1c4a6a', yer: [.5, .5, 1], ay: null, yildiz: .5, sn: 1 }, '#d6f6a0', .6); S.hava('isilti', '#ffe9a0');
    K(sirt(4, 12, .5, 1), { z: -16, boy: 6.4, en: 44, renk: '#a8ecc8', renk2: '#4a8a94', kalk: 0 }); ormanGerisi(S, K, .02);
    K('kokkapi', { z: -4.6, boy: 6.6, en: 7.4, renk: '#f2dc96', renk2: '#4a5a48', kalk: .02, cizgi: .06, desen: 'yaprak' }); K('sarmasik', { y: 4.0, z: -4.45, boy: 1.6, en: 3.6, renk: '#a8ec8a', renk2: '#2a7a4a', kalk: .2, sal: 1 }); K('evici', { z: -4.75, boy: 4.2, en: 2.8, renk: '#fffadc', renk2: '#ffd070', isik: .8, kalk: .1, cizgi: 0 });
    onYaprak(K, .2);
  }
  const AVUC = [.12, .98, 2.85];
  MASAL.tanim('acilis', { renk: ['#ffe2a6', '#40349a'], kapali: true,
    async kur(S) {
      S.kivilcim.boy = .62; S.kivilcim.kon([-7, 9.5, 1]); S.kitap.kapak(DUS.mum); S.isik('#ffd58a', .16); S.gok({ ic: '#ffbcae', orta: '#7f62dc', dis: '#140f3a' });
      const u = S.koruyucu('ulu', { golge: true, x: 0, y: .1, z: -5.2, boy: 6.3, renk: '#fff8d0', renk2: '#7e2f58' }).then(h => { S.ulu = h; h.gorun(0); if (h.sis) h.sis(0); renklendir(h); h.poz('gulumse'); S.ekle(new THREE.Group(), () => { if (h.don && h.ad === 'gulumse') h.don.x.h = .3; }); }).catch(e => MV.hata(e, 'masal_1 ulu'));
      /* sonraki sayfaların kahramanları arkadan gelir; çocuğu bekletmez */
      S.ekip = Promise.all([kisi(S, 'feza', { x: .1, z: 2.3, yon: PI }), kisi(S, 'piril', { x: 1.0, y: .75, z: 1.9, yon: PI, boy: .85 })]).then(() => Promise.all([kisi(S, 'baba', { x: 3.15, z: -3.1, yon: -.25 }), kisi(S, 'hala', { x: 4.15, z: -2.8, yon: -.35 }), kisi(S, 'bilbo', { x: 2.35, z: -2.0, yon: -.3, boy: .95 }), kisi(S, 'kartal', { x: 5.0, y: 0, z: -2.0, yon: -.5, boy: .95 })]));
      await u;
    },
    kareler: [
      { sn: 5, soz: 'ac1', kam: [[0, [-2.5, 9.6, 17.5], [0, 2.6, 0]], [2.3, [0, 9.4, 13.6], [0, .4, 0]], [5, [0, 5.4, 13.4], [0, 2.1, 0]]],
        gir(S) { S.hava('yildiz'); S.cal('harp'); S.kivilcim.git([[-3.6, 6.4, 3], [2.6, 6.8, 4.4], [3.4, 3.2, 3.2], [1.0, 2.6, 2], [0, 1.0, 0]], 2.5);
          S.an(2.5, () => { S.pat([0, .95, 0], { n: 70, guc: 5.5 }); halka(S, 0, .95, 0, 5, 1.2); S.cal('sihir'); S.isik('#ffd58a', .55, 1.4); S.kitap.ac(1.7); S.kivilcim.git([[.8, 2.6, 1.6], [0, 3.9, .6]], 1.9); }); S.an(3.5, () => S.cal('sayfa')); } },
      { sn: 5, soz: 'ac2', kam: DUNYA_K,
        gir(S) { dunya(S); S.sis(0, { sn: .1 }); S.kivilcim.git([[-2.6, 4.6, -1], [-3.2, 6.6, -5], [0, 8.6, -7.4]], 1.9); S.cal('sayfa');
          S.an(.7, () => dene(S.ulu, h => { h.gorun(1); })); S.an(1.3, () => dene(S.ulu, h => h.poz('gogus')));
          S.an(2.0, () => { S.alev.kalk(); S.alevB.kalk(.1); S.alev.parla(1, .5); S.alevB.parla(1, .5); S.pat([0, 8, -7.4], { n: 60, guc: 7 }); S.cal('isik'); halka(S, 0, .3, -5.5, 15, 1.9); halka(S, 0, .35, -5.5, 12, 2.2, '#ffb84a'); S.isik('#ffd27a', .85, .8); dene(S.ulu, h => h.poz('gulumse')); });
          [4, 3, 5, 2, 6, 1, 7, 0, 8].forEach((n, i) => S.an(2.5 + i * .16, () => { const l = S.isiklar[n]; l.parla(1, .3); S.pat([l.x, l.y + .2, l.z + .3], { n: 12, guc: 2 }); S.cal('nota', { nota: i }); })); } },
      { sn: 5, soz: 'ac3', kam: [[0, [0, 3.9, 15.4], [0, 3.5, 0]], [2.4, [.3, 3.3, 10.6], [.1, 2.7, -3]], [5, [.4, 3.5, 12.0], [.1, 3.0, -2]]],
        gir(S) { S.hava('isilti', '#ffd0a0'); S.kivilcim.git([[1.4, 7.4, -5.6], [2.4, 6.2, -4.6]], 2); dene(S.ulu, h => h.poz('esne')); S.cal('nefes'); S.an(2.5, () => dene(S.ulu, h => h.poz('uyku')));
          S.an(2.7, () => { S.alev.git({ ol: .26 }, 1.9); S.alevB.git({ ol: .30 }, 1.9); S.alev.parla(.25, 1.9); S.alevB.parla(.4, 1.9); S.isik('#ffb878', .28, 2); S.gok({ ay: [.80, .84, .05] }); }); } },
      { sn: 5, soz: 'ac4', kam: [[0, [.4, 3.5, 12.0], [.1, 3.0, -2]], [5, [0, 3.2, 12.4], [0, 2.4, 0]]],
        gir(S) { S.hava('isilti', '#c9a6ff'); S.cal('sis'); S.isik('#c0a0ff', .30, 2); S.sis(1, { sn: 2.6 }); S.kivilcim.git([[3.4, 4.6, .4], [4.2, 3.6, 1.6]], 3);
          const d = [[DUS.can, -2.85, 2.5], [DUS.bahar, 2.85, 2.5], [DUS.kopru, -2.7, 4.35]].map(([r, x, y], i) => S.dus(r, { x, y, z: 1.2, boy: 1.6, sn: .9 + i * .1, kalem: false, kalin: .013 }));
          d.forEach((q, i) => S.an(1.5 + i * .55, () => { q.dagit(1.6); S.cal('puf', { guc: .3 }); })); S.isiklar.forEach((l, i) => { S.an(1.2 + i * .22, () => l.parla(0, .8)); }); S.L.forEach((l, i) => { if (l !== S.alev && l !== S.alevB) S.an(1.2 + (i % 12) * .12, () => l.canli(.38, 1.6)); }); S.an(1.6, () => dene(S.ulu, h => h.canli && h.canli(.6))); } },
      { sn: 6.2, soz: 'ac5', kam: [[0, [-1.6, 2.5, 11.6], [-1.3, 1.9, 0]], [2.2, [-1.3, 2.4, 11.2], [-1.0, 1.85, 0]], [4.2, [1.2, 2.4, 11.2], [.9, 1.85, 0]], [6.2, [.2, 2.5, 12.2], [0, 1.95, 0]]],
        gir(S) { S.L = []; S.sayfa('#ffd9a0', '#6a2f6a', { gece: .5 }); tut(S, S.feza, S.piril, S.baba, S.hala, S.bilbo, S.kartal); S.sis(.35, { sn: 1 }); S.hava('isilti', '#ffd890'); S.isik('#ffcf80', .34, 1); const K = kat(S); hava(S, { ic: '#ffe0b0', orta: '#c86a98', dis: '#3a1a5a', sn: 1 }, '#e08aa8', .5);
          K('kale', { z: -14, boy: 9, en: 24, renk: '#c890c0', renk2: '#5a2f78', kalk: .1 }); K('kemer', { x: 0, z: -6, boy: 7.8, en: 8.6, renk: '#f0b0a0', renk2: '#6a2f68', kalk: .2, cizgi: .05 }); for (const s of [-1, 1]) { K('sutun', { x: s * 5.0, z: -3.4, boy: 7, en: 1.5, renk: '#ffdcb0', renk2: '#7a3a70', kalk: .3 }); K('perdeL', { x: s * 6.6, z: -2.6, boy: 7.6, en: 3.4, renk: '#f07a8a', renk2: '#6a1f5a', kalk: .35, ters: s > 0 ? 1 : 0, sal: .3 }); }
          S.kr = [kral(S, { x: -2.35, z: .2, uz: 1.18, gen: .84, r1: '#8fc4ff', r2: '#3a4ab0', r3: '#ffe0f0', r4: '#8a5ab8', sr: '#e8e4f4', sr2: '#b0a8d0', sakal: .95, tac: 'tac1', tas: '#7ae0ff', kalk: 0, desen: 'pul' }), kral(S, { x: 0, z: .5, uz: .86, gen: 1.45, r1: '#ffb0a0', r2: '#c03a5a', r3: '#fff0c8', r4: '#c88a3a', sr: '#c8703a', sr2: '#8a3a2a', sakal: .42, tac: 'tac2', tas: '#8affc0', kalk: .08, desen: 'nokta' }), kral(S, { x: 2.35, z: .2, uz: 1.02, gen: 1.05, r1: '#a8e8b0', r2: '#2f7a6a', r3: '#e8d8ff', r4: '#5a4aa8', sr: '#5a3a4a', sr2: '#33203a', sakal: 0, tac: 'tac1', tas: '#ff8ae0', kalk: .16 })];
          S.kv0 = 0; S.kivilcim.boy = .5; S.kivilcim.kon([-4.4, 3.4, 2]); S.kivilcim.git([[-3.6, 3.6, 1.8], [-3.0, 3.2, 1.8]], 1.15); [0, 1, 2].forEach(i => { const t = 1.55 + i * 1.2; S.an(t + .62, () => { const p = S.kr[i].el(1, new THREE.Vector3()); S.pat([p.x, p.y + .1, p.z], { n: 26, guc: 2.4, renk: '#c8b0e8' }); S.kivilcim.guc = .16; S.kivilcim.boy = .24 - i * .02; S.cal('puf'); }); }); },
        kare(S, u, dt) { const t = S.kt, v = S.v || (S.v = new THREE.Vector3()), e = S.e || (S.e = new THREE.Vector3()); S.kr.forEach((k, i) => { const q = t - 1.55 - i * 1.2, al = yum(-.55, .05, q) * (1 - yum(.66, .9, q)), si = yum(.74, .92, q) * (1 - yum(1.5, 1.8, q)); k.kolR = .16 + al * 1.75 + si * 1.3 + .03 * sin(t * 2 + i); k.kolL = .16 + si * 1.3 + .03 * sin(t * 2.2 + i * 2); k.bas_ = -al * .07 + si * .17 * (i % 2 ? -1 : 1) + .02 * sin(t * 1.7 + i); k.basY = -si * .10 + al * .03; k.kasY = al * .05 + si * .07; k.y = .02 * sin(t * 1.9 + i * 2) + si * .05; k.guncel(); });
          const n = kis(Math.floor((t - 1.15) / 1.2), 0, 2), q = t - 1.55 - n * 1.2; S.kr[n].el(1, v); if (t > 1.2 && t < 4.75) { const g = yum(-.32, 0, q); if (n !== S.kn) { S.kn = n; e.copy(S.kivilcim.yer); } v.y += .22 + (1 - g) * g * 2.6; S.kivilcim.kon([kar(e.x, v.x, g), kar(e.y, v.y, g), kar(e.z, v.z + .3, g)]); if (q > -.3 && q < .6) { S.kivilcim.guc = kar(S.kivilcim.guc, 1, .12); S.kivilcim.boy = kar(S.kivilcim.boy, .5 - n * .07, .12); } }
          else if (t >= 4.75 && !S.kson) { S.kson = 1; S.kivilcim.git([[1.6, 2.4, 2.6], [0, 2.7, 3.4]], 1); } S.kivilcim.ag.position.set(0, 0, 0); } },
      { sn: 6, soz: 'ac6', kam: [[0, [-.4, 2.4, 10.4], [0, 2.0, -1]], [2.6, [-.2, 1.6, 7.0], [.1, 1.35, 0]], [6, [.15, 1.25, 5.6], [.25, .98, 1.6]]],
        gir(S) { S.L = []; S.sis(0, { sn: .6 }); S.sayfa('#ffd8a0', '#6a4a88', { gece: .35 }); inis(S); tut(S, S.feza, S.piril, S.baba, S.hala, S.bilbo, S.kartal); oda(S); const k = S.kivilcim; k.guc = .45; k.boy = .26; k.kon([1.4, 5.2, -7]);
          const goster = () => { if (S.kare < 5 || S.goster) return; S.goster = 1; dene(S.feza, f => { giy(f, false); f.gor(true); f.hareket('dur'); f.bakis && f.bakis(0, 2.6, -4); }); dene(S.piril, f => { f.gor(true); f.hareket('bekle'); }); }; S.an(.45, () => { if (S.feza) goster(); else S.ekip.then(goster); });
          k.git([[.8, 4.2, -4.4], [-.9, 3.0, -1.6], [-1.1, 1.7, 1.6], [-.7, 1.35, 3.2], AVUC], 3.0); S.an(1.9, () => { dene(S.feza, f => f.don(.12)); dene(S.piril, f => f.don(-.25)); S.cal('sihir', { guc: .5 }); }); S.an(2.35, () => canlan(S.feza, 'avuc', 'dur'));
          S.an(3.0, () => { dene(S.feza, f => { f.duygu && f.duygu('saskin'); }); S.katil({ sn: 4, yer: AVUC, sonra: 2.0, olur: parla6 }); }); } },
      { sn: 4, soz: 'ac7', kam: [[0, [.15, 1.25, 5.6], [.25, .98, 1.6]], [1.2, [-1.3, 1.8, 8.8], [-1.3, 1.5, 0]], [4, [.5, 2.0, 9.6], [.5, 1.7, -.6]]],
        gir(S) { if (!S.parladi) parla6(S); S.kivilcim.git([[-.8, 1.15, 3.0], [-2.2, 2.2, 1.4], [-3.3, 1.68, -1.3]], 1.15);
          S.an(1.15, () => { S.fener.parla(.8, .4); S.fenerI.parla(1, .4); S.fenerI.canli(1, .1); S.pat([-3.3, 1.7, -1.2], { n: 50, guc: 4 }); S.cal('isik'); S.duvarK.git({ x: -.35, y: 1.0, z: 2.0, ol: .5, don: -1.2 }, .7); }); S.an(1.85, () => { S.duvarK.yat(.01); giy(S.feza, true); S.pat([.2, 1.6, 2.4], { n: 34, guc: 3 }); canlan(S.feza, 'sv_poz', 'kupa', 'sevin1'); S.cal('tak'); S.kivilcim.git([[-1.6, 2.6, 1.6], [.2, 2.35, 2.5]], .8); });
          S.an(.6, () => { for (const a of ['baba', 'hala', 'bilbo', 'kartal']) dene(S[a], k => { k.gor(true); if (a === 'kartal') k.hareket('dur'); else k.hareket(a === 'bilbo' ? 'sevin' : 'selam'); }); }); S.takla = S.t; },
        kare(S) { const k = S.piril; if (!k) return; const q = kis((S.kt - 2.1) / .95, 0, 1); k.yuk = .75 + sin(q * PI) * .75 + .05 * sin(S.t * 3); k.grup.rotation.x = -yum(0, 1, q) * PI * 2 * (q < 1 ? 1 : 0); } },
      { sn: 4.0, soz: 'ac8', kam: [[0, [0, 2.4, 11.6], [0, 2.6, -2]], [2.0, [0, 1.8, 9.4], [0, 1.9, -2]], [4, [0, 1.5, 6.4], [0, 1.4, -4]]],
        gir(S) { S.L = []; S.sayfa('#c8f4b0', '#1f6a5a', { gece: .4 }); tut(S, S.feza, S.piril); if (S.piril) S.piril.grup.rotation.x = 0; kapiOrmani(S); S.kivilcim.kon([.2, 2.3, 2.6]); S.kivilcim.boy = .5;
          dene(S.feza, f => { f.gor(true); f.grup.position.set(-.45, 0, 3.0); f.yuk = 0; f.hareket('dur'); f.don(PI); }); dene(S.piril, f => { f.gor(true); f.grup.position.set(.75, .6, 3.2); f.yuk = .6; f.don(PI); }); S.an(1.7, () => { dene(S.feza, f => f.git(-.1, -3.6, 3.4)); dene(S.piril, f => f.git(.45, -3.4, 3.4)); }); S.kivilcim.git([[.6, 1.9, .5], [0, 1.7, -2.4], [0, 1.6, -5]], 3.2); S.dalis([0, 1.5, -5.2]); onde(S, S.feza, S.piril); } }
    ],
    son(S) { S.kr = null; }
  });
  /* tahta kılıç duvardan eline gelsin: önce kılıçsız, sonra takılı eşyalarıyla */
  function giy(f, silahli) { if (!f || !window.GIYSI || !GIYSI.giydir) return; const T = {}; try { for (const y of ['silah', 'baslik', 'zirh']) { const e = window.ESYA && ESYA.takili && ESYA.takili(y); if (e) T[y] = e.kod || e; } if (silahli) T.silah = T.silah || 'kilic0'; else T.silah = null; const r = GIYSI.giydir(f, T); if (r && r.catch) r.catch(e => MV.hata(e, 'masal_1 giy')); } catch (e) { MV.hata(e, 'masal_1 giy'); } }
  /* kâğıt siluet tek renk yerine bedenin kendi renkleriyle görünsün (altın kenar kalır) */
  function renklendir(h) { const m = h.siluet && h.siluet.material, a = 'c*=.94+.10*gr(v*uN*.35);'; if (!m || !m.fragmentShader || m.fragmentShader.indexOf(a) < 0) return; m.fragmentShader = m.fragmentShader.replace(a, 'c=mix(c,t.rgb/max(al,.01),.82); ' + a); m.needsUpdate = true; }
  /* krallar kukla gibi sayfanın altına iner (yüzleri dağılmasın) */
  function inis(S) { const R = S.kr; if (!R) return; for (const k of R) for (const l of k.L) l.yat(9); let t = 0; const g = R.map(k => k.y); S.ekle(new THREE.Group(), dt => { t += dt; if (t < .9) R.forEach((k, i) => { const q = kis((t - i * .05) / .5, 0, 1); k.y = g[i] + .25 * sin(min(1, q * 2.5) * PI) - 4.2 * q * q; k.guncel(); }); }); }
  function parla6(S) { if (S.parladi) return; S.parladi = 1; S.kivilcim.guc = 1; S.kivilcim.boy = .50; S.kivilcim.git([[AVUC[0], AVUC[1] + .06, AVUC[2]]], .35); S.pat(AVUC, { n: 110, guc: 6 }); halka(S, .1, .06, 2.4, 9, 1.4); halka(S, .1, .08, 2.4, 6, 1.7, '#fff0b0'); S.isik('#ffc860', .42, .8); S.gok({ ic: '#fff0b8', orta: '#e8a070', dis: '#5a3a88', sn: 1.4 }); sol(S, 1, 1); S.cal('seviye'); S.cal('isik'); dene(S.feza, f => { f.duygu && f.duygu('mutlu'); }); canlan(S.piril, 'sevin'); S.an((S.kt || 0) + 1.25, () => { if (S.kare === undefined || S.kare < 7) canlan(S.feza, 'sevin1'); }); }

  /* ══════════ B1. ORMAN ══════════ */
  function ormanGerisi(S, K, g) {
    const agac = (x, z, b, e, r, r2, kg, des) => { K('govde', { x, z, boy: b, en: e, renk: r, renk2: r2, kalk: g + kg, cizgi: .05, desen: des ? 'yaprak' : undefined }); K('tac', { x: x * 1.02, y: b * .70, z: z + .15, boy: b * .46, en: e * 1.9, renk: '#eaffb0', renk2: des ? '#3f9a68' : '#74c49a', kalk: g + kg + .15, cizgi: .05, desen: 'yaprak' }); K('tac', { x: x * 1.0 + .5, y: b * .80, z: z + .3, boy: b * .28, en: e * 1.15, renk: '#fbffd0', renk2: des ? '#7ac878' : '#a8e0a8', kalk: g + kg + .22, cizgi: .035, sal: .2 }); };
    agac(-9.4, -13, 11.5, 4.6, '#b8d8b0', '#5a8a90', 0); agac(9.6, -13.2, 12, 4.6, '#b8d8b0', '#5a8a90', .06); agac(-3.4, -14.5, 9.4, 3.2, '#c8e4b8', '#7ab0a8', .1); agac(4.4, -14.2, 10, 3.4, '#c8e4b8', '#7ab0a8', .14);
    agac(.3, -12.6, 11.6, 5.0, '#f4dca0', '#7a7a68', .16); for (const [x, y] of [[-.5, 2.4], [.9, 3.6], [-.2, 4.9], [.8, 6.0]]) K('evici', { x: .3 + x, y, z: -12.4, boy: .62, en: .42, renk: '#fffbd0', renk2: '#ffb84a', isik: .75, kalk: g + .9, cizgi: 0 }); for (const [x, y, e] of [[-4.2, 6.9, 5], [4.6, 5.9, 5.6]]) K('bulut', { x, y, z: -11.8, boy: 1.2, en: e, renk: '#ffffff', renk2: '#c8ecd0', kalk: g + .4, cizgi: .02 });
    agac(-5.7, -8.6, 8.6, 3.5, '#e0b888', '#5a4668', .2, 1); agac(5.9, -8.4, 9.0, 3.6, '#e0b888', '#5a4668', .26, 1);
    /* dal köprüsü ve fener meyveleri */
    K('kopru', { x: 0, y: 3.2, z: -8.3, boy: 1.25, en: 9.2, renk: '#ffdca0', renk2: '#8a5a68', kalk: g + .5, cizgi: .035 }); for (let i = 0; i < 7; i++) { const u = (i - 3) / 3; K('top', { x: u * 4.0, y: 2.55 + .75 * u * u, z: -8.1, boy: .34, renk: '#fffbd0', renk2: '#ffb84a', isik: .75, kalk: g + .8 + i * .05, cizgi: .015 }); }
    [[-6.2, 2.6], [-5.1, 4.3], [6.4, 2.2], [5.5, 4.2]].forEach((a, i) => { const z = -8.2; K('basamak', { x: a[0], y: a[1] - .12, z: z - .02, boy: .16, en: 1.7, renk: '#ffd9a0', renk2: '#8a5a68', kalk: g + .7 + i * .08, cizgi: .015 }); K('ev', { x: a[0], y: a[1], z, boy: 1.05, renk: '#fff0a8', renk2: '#e8804a', isik: .7, kalk: g + .75 + i * .08 }); });
    [[-3.6, 4.2, -14.2], [4.5, 4.9, -13.9], [-9.0, 4.4, -12.7], [9.0, 5.0, -12.9]].forEach((a, i) => K('ev', { x: a[0], y: a[1], z: a[2], boy: .8, renk: '#fff6c0', renk2: '#f0a060', isik: .7, kalk: g + .85 + i * .06 }));
    for (const [x, z, b] of [[-3.6, -5.4, 1.1], [-4.3, -5.3, .7], [3.7, -5.5, 1.2], [4.5, -5.3, .75]]) K('mantar', { x, z, boy: b, en: b * 1.1, renk: '#ffb8d8', renk2: '#a86ac8', isik: .45, kalk: g + .9 });
  }
  function onYaprak(K, g) { K('cali', { x: -5.2, z: 1.0, boy: 1.5, en: 5.6, renk: '#8fe07a', renk2: '#1f5a4a', kalk: g, desen: 'yaprak', sal: .5 }); K('cali', { x: 5.4, z: 1.2, boy: 1.4, en: 5.4, renk: '#8fe07a', renk2: '#1f5a4a', kalk: g + .06, desen: 'yaprak', ters: 1, sal: .5 }); K(otlar(4, 13), { x: -5.4, z: 3.0, boy: 1.1, en: 4.6, renk: '#c4f48a', renk2: '#1f6a4a', kalk: g + .15, sal: 5 }); K(otlar(9, 13), { x: 5.6, z: 3.1, boy: 1.15, en: 4.6, renk: '#c4f48a', renk2: '#1f6a4a', kalk: g + .2, sal: 5 }); }
  const yoldasGetir = (S, ad, o) => Promise.all([kisi(S, 'feza', Object.assign({ x: -.8, z: 3.2, yon: .5 }, o && o.f)), kisi(S, ad, Object.assign({ x: .8, z: 3.1, yon: -.6 }, o && o.y))]);
  const golge = (S, dev, o) => S.koruyucu(dev, o).then(h => { S.h = h; if (dev === 'karhan' && h.grup.parent) { const w = new THREE.Group(), g = h.grup, k = (o.boy || 4.6) / 9.8; g.parent.add(w); w.position.set(o.x || 0, o.y || 0, o.z || 0); w.scale.setScalar(k); w.add(g); g.position.set(0, 0, 0); } /* bedeni kendi ölçeğini her adım yazar: dıştan küçült */ if (dev === 'mese' && h.dugum) for (let i = 0; i < 5; i++) h.dugum(i, 0); if (h.gorun) h.gorun(0); if (h.sis) h.sis(0); }).catch(e => MV.hata(e, 'masal_1 ' + dev));

  MASAL.tanim('orman_gir', { renk: ['#c8f4b0', '#1f6a5a'],
    kur: S => { S.kivilcim.kon([-3, 5, 4]); S.isik('#ffe08a', .3); return Promise.all([golge(S, 'mese', { x: 0, z: -3.8, boy: 6.0, renk: '#ffeeb0', renk2: '#3a6a48' }), yoldasGetir(S, 'piril')]); },
    kareler: [
      { sn: 3.7, soz: 'orman_gir1', kam: [[0, [0, 5.6, 14.5], [0, 1.0, 0]], [1.4, [.3, 2.2, 12.2], [0, 2.6, -2]], [3.7, [-.3, 1.7, 11.2], [0, 4.4, -4]]],
        gir(S) { const K = kat(S); S.kivilcim.git([[-1, 1.5, 3], [0, .35, 1.5]], .55); S.an(.5, () => { S.pat([0, .4, 1.5], { n: 40, guc: 4 }); halka(S, 0, .3, 1.5, 7, 1.1); S.cal('sihir'); S.kivilcim.git([[-3.4, 2, 1], [-5.4, 4.6, -5], [0, 6.6, -6], [4.6, 5.0, -4], [2.4, 3.4, 0]], 2.9); });
          hava(S, { ic: '#fffbd0', orta: '#5fc8a0', dis: '#1c4a6a', yer: [.5, .52, 1], ay: null, yildiz: .5, sn: 1 }, '#d2f2a0', .46); S.hava('isilti', '#ffe9a0'); S.isik('#ffe08a', .42, .8); K(sirt(4, 12, .5, 1), { z: -17, boy: 8, en: 46, renk: '#c4f2d0', renk2: '#5aa8a4', kalk: .55 }); ormanGerisi(S, K, .65); K('tepeler', { x: 0, z: -6.5, boy: 1.7, en: 20, renk: '#7ad89a', renk2: '#256a5e', kalk: .8, desen: 'yaprak' }); onYaprak(K, 1.1); } },
      { sn: 4.6, soz: 'orman_gir2', kam: DUS_K, gir(S) { S.pat([0, 2.5, -4], { n: 60, guc: 6 }); dusKare(S, S.h, { dus: 'kopru', y: 5.85, z: .3, boy: 2.5, mutlu: 'kopru', dalgin: 'dinle' }); } },
      { sn: 4.3, soz: 'orman_gir3', kam: [[0, [.3, 2.7, 10.4], [0, 3.1, -3]], [1.2, [0, 1.75, 9.0], [.05, 1.2, 1]], [2.2, [0, 1.7, 8.7], [.05, 1.25, .5]], [4.3, [0, 1.4, 6.6], [0, 1.4, -3]]],
        gir(S) { dalis(S, { yoldas: 'piril' }); canlan(S.piril, 'sevin'); canlan(S.feza, 'sevin1'); const K = kat(S); S.h && S.h.gorun && S.h.gorun(0); K('kokkapi', { z: -4.4, boy: 5.8, en: 6.8, renk: '#f6e29a', renk2: '#4a5a48', cizgi: .06, desen: 'yaprak' }); K('evici', { z: -4.6, boy: 3.7, en: 2.6, renk: '#fffadc', renk2: '#ffd070', isik: .9, cizgi: 0 }); K('sarmasik', { y: 3.5, z: -4.25, boy: 1.3, en: 3.0, renk: '#a8ec8a', renk2: '#2a7a4a', kalk: .2, sal: 1 });
          S.kivilcim.git([[1, 2.2, 3.4], [0, 1.9, 3.2]], .9); S.an(2.1, () => { dene(S.feza, f => f.git(-.3, -3.4, 3.4)); dene(S.piril, f => f.git(.45, -3.2, 3.4)); S.kivilcim.git([[0, 1.7, 0], [0, 1.6, -5]], 1.7); }); S.dalis([0, 1.4, -5]); } }
    ] });

  /* ══════════ B2. BATIK KRALLIK ══════════ */
  function sedef(K, x, z, b, g, r1, r2) { K('sedefkule', { x, y: -.3, z, boy: b, en: b * .50, renk: r1, renk2: r2, kalk: g, cizgi: .05, desen: 'pul' }); K('tarak', { x, y: b * .62, z: z + .1, boy: b * .26, en: b * .28, renk: '#fff0e4', renk2: '#ffa89a', kalk: g + .15, cizgi: .035 }); for (const [dx, dy] of [[-.05, .44], [.05, .34], [-.04, .24]]) K('evici', { x: x + dx * b, y: b * dy, z: z + .1, boy: b * .062, en: b * .04, renk: '#fff6c0', renk2: '#ffc860', isik: .7, kalk: g + .4, cizgi: 0 }); }
  MASAL.tanim('batik_gir', { renk: ['#ffd2ae', '#1a6f8c'],
    kur: S => { S.kivilcim.kon([-3, 5, 4]); S.isik('#ffcfa0', .3); return Promise.all([golge(S, 'ada', { x: 0, y: .55, z: -3.6, boy: 5.0, renk: '#fff0c8', renk2: '#1f7a94' }), yoldasGetir(S, 'bilbo')]); },
    kareler: [
      { sn: 3.7, soz: 'batik_gir1', kam: [[0, [0, 5.6, 14.5], [0, .8, 0]], [1.4, [-.4, 2.6, 12.4], [0, 2.4, -2]], [3.7, [.4, 2.0, 11.2], [0, 3.2, -4]]],
        gir(S) { const K = kat(S); S.kivilcim.git([[-1, 1.5, 3], [0, .35, 1.5]], .55); S.an(.5, () => { S.pat([0, .4, 1.5], { n: 40, guc: 4, renk: '#ffe0b0' }); halka(S, 0, .3, 1.5, 8, 1.2, '#8af0f4'); S.cal('dalga'); S.kivilcim.git([[-3.4, 2, 1], [-5, 4.2, -4], [0, 4.6, -7], [4.4, 5.0, -4], [2.6, 3.0, 0]], 2.9); }); S.an(1.6, () => S.cal('nota', { nota: 2 })); S.an(2.4, () => S.cal('nota', { nota: 4 }));
          hava(S, { ic: '#fff0b0', orta: '#ff9a8a', dis: '#4a2f8a', yer: [.5, .46, 1], sn: 1 }, '#ffb49a', .5); S.hava('kabarcik', '#d8fbff'); S.isik('#ffd0a0', .40, .8);
          K('gunes', { x: 0, y: -.3, z: -20, boy: 7.4, renk: '#fffbe0', renk2: '#ffc070', isik: .55, kalk: .55, cizgi: .05 }); for (const [x, y, e] of [[-7, 6.4, 7], [7.6, 7.6, 8], [-9, 9, 6]]) K('bulut', { x, y, z: -18, boy: 1.4, en: e, renk: '#ffe6d0', renk2: '#e88aa0', kalk: .7, cizgi: .02 });
          K(deniz(9, .3), { z: -15, boy: 1.7, en: 40, renk: '#ffe0b0', renk2: '#4aa8b8', kalk: .55 }); sedef(K, -9.6, -14, 9.4, .7, '#ffd8cc', '#5a8ab0'); sedef(K, 9.4, -14, 10.4, .76, '#ffd8cc', '#5a8ab0'); K(deniz(8, .7), { z: -11, boy: 1.6, en: 32, renk: '#b0f0e8', renk2: '#2a88a4', kalk: .65, desen: 'dalga' });
          sedef(K, -5.2, -10, 8.2, .86, '#ffe4d4', '#4a90b0'); sedef(K, 5.4, -9.6, 8.8, .92, '#ffe4d4', '#4a90b0'); K('canevi', { x: 1.9, y: .4, z: -12.6, boy: 5.6, en: 3.6, renk: '#ffe0c4', renk2: '#5a80b0', kalk: .8, cizgi: .05 }); S.canK = K('can', { x: 1.9, y: 1.7, z: -12.4, boy: 1.7, renk: '#fff0a0', renk2: '#d88a30', isik: .4, kalk: 1.0 }); K('gemi', { x: -2.1, y: 1.0, z: -10.6, boy: 1.7, renk: '#fff4e0', renk2: '#c0607a', kalk: 1.1, sal: .4 });
          S.dl = [K(deniz(6, 0), { z: -6.4, boy: 1.35, en: 24, renk: '#8ae8e4', renk2: '#1f7a9c', kalk: .75, desen: 'dalga' }), K(deniz(5, .5), { z: -1.6, boy: 1.15, en: 20, renk: '#6adce0', renk2: '#176a90', kalk: .9, desen: 'dalga' }), K(deniz(4, .2), { z: 1.1, y: -.12, boy: .85, en: 17, renk: '#9af4ec', renk2: '#1a7a9c', kalk: 1.0, desen: 'dalga' })]; }, kare: dalgala },
      { sn: 4.6, soz: 'batik_gir2', kam: DUS_K, gir(S) { dusKare(S, S.h, { dus: 'can', y: 5.85, z: .3, boy: 2.5, mutlu: 'sevin', dalgin: 'dinle' }); }, kare: dalgala },
      { sn: 4.3, soz: 'batik_gir3', kam: [[0, [-.3, 2.6, 10.2], [0, 2.8, -3]], [1.2, [0, 1.75, 9.0], [.05, 1.2, 1]], [2.2, [0, 1.7, 8.7], [.05, 1.25, .5]], [4.3, [0, 1.3, 6.4], [0, 1.4, -3]]],
        gir(S) { dalis(S, { yoldas: 'bilbo', hava: 'kabarcik' }); canlan(S.bilbo, 'sevin'); canlan(S.feza, 'sevin1'); S.cal('dalga'); dene(S.bilbo, b => b.git(.05, 3.2, 1.8)); const K = kat(S); if (S.h && S.h.gorun) S.an(.35, () => S.h.gorun(0));
          for (const s of [-1, 1]) { const l = K('dalgaperde', { x: s * 3.7, z: .2, boy: 5.4, en: 6.4, renk: '#c0fbf4', renk2: '#1f88ac', kalk: .7, ters: s > 0 ? 1 : 0, desen: 'dalga', cizgi: .06 }); S.an(2.3, () => l.git({ x: s * 6.6 }, 1.5)); K('kopuk', { x: s * 3.4, z: .5, boy: .9, en: 4.4, renk: '#ffffff', renk2: '#a8ecf4', kalk: .85, ters: s > 0 ? 1 : 0 }); }
          S.an(.4, () => S.pat([.2, .9, 3.3], { n: 24, guc: 2, renk: '#a8f4ff' })); S.kivilcim.git([[1, 2.3, 3.4], [0, 2.0, 3.2]], .9); S.an(2.1, () => { dene(S.feza, f => f.git(-.3, -3.6, 3.4)); dene(S.bilbo, f => f.git(.45, -3.8, 3.8)); S.pat([0, .6, 1], { n: 40, guc: 4, renk: '#c8fbff' }); S.kivilcim.git([[0, 1.7, 0], [0, 1.6, -5]], 1.6); }); S.dalis([0, 1.4, -4.6]); }, kare: dalgala }
    ] });
  B.mantar = 'M36 100Q42 76 40 56Q20 62 4 52Q0 14 50 4Q100 14 96 52Q80 62 60 56Q58 76 64 100Z'; B.kopru = 'M0 0Q50 78 100 0L100 26Q50 104 0 26ZM4 14Q50 86 96 14Q50 80 4 14Z';
  B.dalgaperde = 'M0 100L0 30Q18 -4 52 2Q88 10 96 40Q100 58 86 62Q74 62 76 50Q66 50 64 62Q62 82 78 100Z';
  function dalgala(S) { if (S.dl) S.dl.forEach((l, i) => { l.x = l.x0 + sin(S.t * (.7 + i * .12) + i * 2) * (.28 + i * .06); l.y = l.y0 + sin(S.t * 1.1 + i * 1.7) * .05; }); if (S.canK) S.canK.don = .10 * sin(S.t * 2.4); }

  /* ══════════ B3. ALTIN BOZKIR ══════════ */
  MASAL.tanim('bozkir_gir', { renk: ['#ffe49a', '#a8642a'],
    kur: S => { S.kivilcim.kon([-3, 5, 4]); S.isik('#ffdc80', .3); return Promise.all([golge(S, 'yelhan', { x: .2, y: 0, z: -3.4, boy: 5.2, yon: .8, renk: '#fff2c0', renk2: '#b0703a' }), yoldasGetir(S, 'kartal', { y: { x: 1.05, z: 2.6, y: .17, boy: 1.05 } })]); },
    kareler: [
      { sn: 3.7, soz: 'bozkir_gir1', kam: [[0, [0, 5.6, 14.5], [0, .8, 0]], [1.4, [.4, 2.2, 12.4], [0, 2.4, -2]], [3.7, [-.4, 1.9, 11.2], [0, 3.4, -4]]],
        gir(S) { const K = kat(S); S.kivilcim.git([[-1, 1.5, 3], [0, .35, 1.5]], .55); S.an(.5, () => { S.pat([0, .4, 1.5], { n: 40, guc: 4 }); halka(S, 0, .3, 1.5, 8, 1.2); S.cal('ruzgar'); S.kivilcim.git([[-3.4, 1.8, 1], [-5, 4.4, -4], [0, 5.2, -7], [4.6, 4.2, -4], [2.6, 2.8, 0]], 2.9); });
          hava(S, { ic: '#fffbe0', orta: '#7cc8e8', dis: '#2f5aa0', yer: [.62, .48, 1.05], yildiz: 0, sn: 1 }, '#fff0b8', .46); S.hava('tohum'); S.isik('#ffe08a', .36, .8);
          K('gunes', { x: 6.2, y: 5.4, z: -20, boy: 3.4, renk: '#fffbe0', renk2: '#ffd870', isik: .6, kalk: .55, cizgi: .05 }); for (const [x, y, e] of [[-6, 9.0, 8], [3.4, 9.6, 6], [10, 4.4, 7]]) K('bulut', { x, y, z: -18, boy: 1.6, en: e, renk: '#ffffff', renk2: '#f4d8b0', kalk: .7, cizgi: .02 });
          K(sirt(12, 6, .6), { z: -17, boy: 3.4, en: 46, renk: '#ffe0a0', renk2: '#c89a6a', kalk: .55 }); heykel(K, 4.7, -13, .7);
          K('tasat', { x: -4.4, y: -.6, z: -11.6, boy: 8.2, en: 6.6, renk: '#fff0c8', renk2: '#a87a58', kalk: .8, desen: 'tas', cizgi: .06, ters: 0 }); K('yele', { x: -2.6, y: 1.6, z: -11.4, boy: 6.4, en: 4.4, renk: '#ffe09a', renk2: '#b0784a', kalk: .9, cizgi: .05 }); K('top', { x: -5.55, y: 5.6, z: -11.4, boy: .5, renk: '#7a5a58', renk2: '#4a3448', kalk: .95, cizgi: .03 });
          S.dl = [K(otlar(1, 26), { z: -10, boy: 2.3, en: 34, renk: '#ffeca0', renk2: '#d09a48', kalk: .8, sal: 1.6 }), K(otlar(2, 24), { z: -6, boy: 2.0, en: 25, renk: '#ffe184', renk2: '#c08438', kalk: .9, sal: 2.4 }), K(otlar(3, 20), { z: -1.4, boy: 1.35, en: 19, renk: '#ffd96a', renk2: '#b0702c', kalk: 1.0, sal: 4 })];
          for (const s of [-1, 1]) K(otlar(6 + s, 13), { x: s * 5.6, z: 2.2, boy: 1.9, en: 6.4, renk: '#fff09a', renk2: '#a8602a', kalk: 1.15, sal: 4 }); [[-4.4, 2.5, '#ff9a8a'], [-6, 2.6, '#ffffff'], [4.6, 2.5, '#ffb0d0'], [6.2, 2.7, '#ff9a8a']].forEach((a, i) => K('cicek', { x: a[0], y: .9 + (i % 2) * .4, z: a[1], boy: .55, renk: a[2], renk2: '#e0607a', kalk: 1.4 + i * .08, sal: 3 })); }, kare: esinti },
      { sn: 4.6, soz: 'bozkir_gir2', kam: DUS_K, gir(S) { S.hava('tohum'); dusKare(S, S.h, { dus: 'bahar', y: 5.85, z: .3, boy: 2.5, mutlu: 'dortnal', dalgin: 'dinle' }); }, kare: esinti },
      { sn: 4.3, soz: 'bozkir_gir3', kam: [[0, [.3, 2.5, 10.2], [0, 2.8, -3]], [1.2, [0, 1.75, 9.0], [.05, 1.2, 1]], [2.2, [0, 1.7, 8.7], [.05, 1.25, .5]], [4.3, [0, 1.2, 6.4], [0, 1.3, -3]]],
        gir(S) { dalis(S, { yoldas: 'kartal', hava: 'tohum' }); dene(S.kartal, k => { k.hareket('sevin'); }); canlan(S.feza, 'selam'); S.cal('kartal'); const K = kat(S); S.an(1.1, () => S.h && S.h.gorun && S.h.gorun(0));
          for (const s of [-1, 1]) { const l = K(otlar(21 + s, 9), { x: s * 2.9, z: 1.3, boy: 3.6, en: 5.2, renk: '#fff2a0', renk2: '#b06a2c', kalk: .6, sal: 2, cizgi: .05 }); S.an(1.35, () => l.git({ x: s * 5.4, don: -s * .3 }, .95)); }
          S.kivilcim.git([[1, 2.3, 3.4], [0, 2.0, 3.2]], .9); S.an(1.6, () => { dene(S.feza, f => f.git(-.2, -3.6, 3.3)); dene(S.kartal, k => { k.kosAd = 'uc'; k.git(1.0, -4.2, 5); }); S.kivilcim.git([[0, 1.7, 0], [0, 1.5, -5]], 1.6); S.cal('ruzgar'); }); S.dalis([0, 1.3, -4.6]); }, kare(S, u, dt) { esinti(S); const k = S.kartal; if (k && S.kt > .4) k.yuk = min(1.3, .17 + .38 * yum(.4, .9, S.kt) + max(0, S.kt - 1.6) * 1.1); } }
    ] });
  B.cicek = 'M46 100L47 58Q30 62 24 48Q8 46 14 30Q8 14 26 12Q34 -4 50 4Q66 -4 74 12Q92 14 86 30Q92 46 76 48Q70 62 53 58L54 100Z';
  /* ota gömülü taş kahraman: kaskı, uyuyan gülen yüzü, pelerini ve iki eliyle tuttuğu dev kılıcı */
  function heykel(K, x, z, g) { const T = { renk: '#fff4d6', renk2: '#b08a78', desen: 'tas', cizgi: .05 }, k = (s, dx, y, dz, boy, en, o) => K(s, Object.assign({}, T, { x: x + dx, y, z: z + dz, boy, en, kalk: g + dz * .3 }, o));
    k('M4 100Q0 40 22 18Q50 -8 78 18Q100 40 96 100Z', 0, -.4, 0, 6.6, 7.4, { renk: '#f0c890', renk2: '#a8685a', desen: null }); k('M16 100Q22 60 14 44Q10 14 34 6Q50 0 66 6Q90 14 86 44Q78 60 84 100Z', 0, -.4, .12, 6.2, 5.4);
    k('M50 0Q90 0 92 46Q90 100 50 100Q10 100 8 46Q10 0 50 0Z', 0, 5.0, .24, 2.7, 2.5); k('M0 100Q-2 30 26 12Q50 -6 74 12Q102 30 100 100Q86 74 50 74Q14 74 0 100Z', 0, 6.35, .36, 1.9, 2.9, { renk: '#ffe6a0', renk2: '#c88a58', desen: null }); k('M34 100Q20 60 0 52Q24 30 40 0Q52 30 70 24Q100 30 84 60Q66 60 62 100Z', .1, 7.9, .3, 1.8, 1.8, { renk: '#ff9a7a', renk2: '#b8506a', desen: null });
    for (const s of [-1, 1]) { k('M0 0Q50 70 100 0Q90 100 50 100Q10 100 0 0Z', s * .52, 6.02, .42, .20, .62, { renk: '#6a4a58', renk2: '#6a4a58', desen: null, cizgi: 0, golge: false, ic: false }); k('elma', s * .80, 5.55, .42, .34, .4, { renk: '#ffb8a0', renk2: '#f09a88', desen: null, cizgi: 0, golge: false }); k('kol', s * 1.75, 2.9, .4, 2.2, 1.0, { don: s * .85 }); }
    k('M0 0Q50 60 100 0Q96 100 50 100Q4 100 0 0Z', 0, 5.32, .42, .34, .95, { renk: '#6a4a58', renk2: '#7a4a58', desen: null, cizgi: 0, golge: false, ic: false });
    k('tahtakilic', 0, 5.0, .5, 6.6, 3.0, { don: PI, renk: '#ffb86a', renk2: '#ffe9a0', desen: null, ters: 0 }); for (const s of [-1, 1]) k('top', s * .34, 3.75, .62, .95, .95); }
  function esinti(S) { if (S.dl) S.dl.forEach((l, i) => { l.x = l.x0 + sin(S.t * .8 + i * 1.3) * .22; l.don = .012 * sin(S.t * 1.2 + i); }); }

  /* ══════════ B4. DAĞALTI ══════════ */
  MASAL.tanim('dagalti_gir', { renk: ['#c8b0ff', '#33286e'],
    kur: S => { S.kivilcim.kon([-3, 5, 4]); S.isik('#a8c8ff', .26); return Promise.all([golge(S, 'gumgum', { x: 0, z: -3.8, boy: 5.3, renk: '#e8dcff', renk2: '#4a3a90' }), yoldasGetir(S, 'baba', { y: { x: 1.0, z: 3.0 } })]); },
    kareler: [
      { sn: 3.7, soz: 'dagalti_gir1', kam: [[0, [0, 5.6, 14.5], [0, .8, 0]], [1.4, [-.4, 2.4, 12.4], [0, 2.8, -2]], [3.7, [.4, 1.7, 11.0], [0, 4.0, -5]]],
        gir(S) { const K = kat(S); S.kivilcim.git([[-1, 1.5, 3], [0, .35, 1.5]], .55); S.kr2 = []; S.an(.5, () => { S.pat([0, .4, 1.5], { n: 40, guc: 4, renk: '#c0e8ff' }); halka(S, 0, .3, 1.5, 8, 1.2, '#a8a0ff'); S.cal('sihir'); S.kivilcim.git([[-3.4, 2, 1], [-5, 4.4, -4], [0, 5.6, -8], [4.6, 4.6, -4], [2.4, 3.0, 0]], 2.9); });
          hava(S, { ic: '#ffe8b0', orta: '#5a48b0', dis: '#1c1450', yer: [.5, .44, .8], yildiz: 1, sn: 1 }, '#8a70e8', .42); S.hava('yildiz', '#c8f0ff'); S.isik('#b8c8ff', .34, .8);
          K('evici', { x: 0, y: 2.6, z: -15.6, boy: 8.2, en: 6.2, renk: '#fffbe0', renk2: '#ffcf80', isik: .8, kalk: .55, cizgi: 0 }); K('kapikasa', { x: 0, y: 2.4, z: -15.4, boy: 9.2, en: 8.2, renk: '#d8c0ff', renk2: '#4a3a98', kalk: .6, cizgi: .08, desen: 'tas' }); S.kanat = [-1, 1].map(s => K('kanat', { x: s * 3.7, y: 2.6, z: -15.0, boy: 7.6, en: 3.0, renk: '#ffdf98', renk2: '#9a5a50', kalk: .7, ters: s > 0 ? 1 : 0, desen: 'pul', cizgi: .07 }));
          for (let i = 0; i < 7; i++) K('basamak', { x: 0, y: 0, z: -14.4 + i * .8, boy: 2.7 - i * .36, en: 9.4 + i * 1.1, renk: i % 2 ? '#b8a4f0' : '#c8b8ff', renk2: '#4a3c94', kalk: .6 + i * .05, cizgi: .03 });
          for (const [x, z, b, i] of [[-6.0, -13, 12, 0], [6.0, -13, 12, 1], [-5.6, -8.4, 10.4, 2], [5.6, -8.4, 10.4, 3]]) { K('sutun', { x, z, boy: b, en: b * .19, renk: '#c0b0f8', renk2: '#42348a', kalk: .75 + i * .06, desen: 'tas', cizgi: .05 }); S.kr2.push(K('kristal', { x: x * .98, y: 2.2, z: z + .3, boy: 1.7, renk: i % 2 ? '#a8fbff' : '#ffc0f4', renk2: i % 2 ? '#3aa0d8' : '#a050d0', isik: .3, kalk: 1.1 + i * .08 })); }
          K(sarkit(3, 11), { y: 7.2, z: -9.6, boy: 4.4, en: 24, renk: '#6a58b8', renk2: '#a894f0', kalk: .7, cizgi: .05 }); K(sarkit(8, 9), { y: 6.3, z: -5.4, boy: 3.4, en: 19, renk: '#5a4aa8', renk2: '#a08cf0', kalk: .8, cizgi: .05 }); { const r = MV.rasgele(5); for (let i = 0; i < 9; i++) { const s = i % 2 ? 1 : -1; K('evici', { x: s * (7.0 + r() * 3.4), y: 2.6 + r() * 5, z: -14.6, boy: .55, en: .36, renk: '#fff6c0', renk2: '#ffb85a', isik: .7, kalk: 1.2 + i * .04, cizgi: 0 }); } for (const s of [-1, 1]) K(sirt(60 + s, 5, .4), { x: s * 9.2, z: -14.9, boy: 9, en: 8, renk: '#a890f0', renk2: '#4a3a98', kalk: .7, desen: 'tas' }); }
          for (const [x, z, b, r, r2] of [[-4.9, -2.4, 3.0, '#b0fbff', '#3a88d0'], [5.0, -2.2, 3.4, '#ffc8f8', '#8a48c8'], [-6.4, .6, 2.6, '#e0c8ff', '#6a48c0'], [6.6, .8, 2.4, '#b0fbff', '#3a88d0']]) { S.kr2.push(K('kristaldemet', { x, z, boy: b, en: b * 1.1, renk: r, renk2: r2, isik: .25, kalk: 1.0 + abs(x) * .04, cizgi: .045 })); }
          for (const s of [-1, 1]) K(sirt(30 + s, 4, .5), { x: s * 6.0, z: 2.6, boy: 1.4, en: 5.6, renk: '#7a68c8', renk2: '#2a205e', kalk: 1.1 }); }, kare: isilda },
      { sn: 4.6, soz: 'dagalti_gir2', kam: DUS_K, gir(S) { dusKare(S, S.h, { dus: 'kapi', y: 5.85, z: .3, boy: 2.5, mutlu: 'sevin', dalgin: 'dinle' }); S.an(2.6, () => S.kanat.forEach((l, i) => l.git({ x: (i ? 1 : -1) * 1.5 }, 1.6))); }, kare: isilda },
      { sn: 4.3, soz: 'dagalti_gir3', kam: [[0, [-.3, 2.6, 10.2], [0, 3.1, -3]], [1.2, [0, 1.75, 9.0], [.05, 1.2, 1]], [2.2, [0, 1.7, 8.7], [.05, 1.25, .5]], [4.3, [0, 1.5, 6.6], [0, 1.9, -3]]],
        gir(S) { dalis(S, { yoldas: 'baba', hava: 'yildiz' }); canlan(S.baba, 'goster'); canlan(S.feza, 'selam'); const K = kat(S); S.an(.7, () => { S.pat([.12, 1.35, 3.3], { n: 26, guc: 2.6 }); S.cal('alkis', { guc: .4 }); }); S.an(.35, () => S.h && S.h.gorun && S.h.gorun(0));
          K('anahtar', { z: -4.0, boy: 7.2, en: 9.4, renk: '#ffdf90', renk2: '#8a5468', kalk: .1, cizgi: .07, desen: 'pul' }); K('evici', { z: -4.4, boy: 5.6, en: 4.4, renk: '#fffbe0', renk2: '#ffd888', isik: .9, kalk: .15, cizgi: 0 });
          S.kivilcim.git([[1, 2.6, 3.4], [0, 2.2, 3.2]], .9); S.an(2.1, () => { dene(S.feza, f => f.git(-.3, -3.2, 3.6)); dene(S.baba, f => f.git(.5, -3.0, 3.6)); S.kivilcim.git([[0, 1.9, 0], [0, 1.9, -5]], 1.6); }); S.dalis([0, 1.8, -4.8]); }, kare: isilda }
    ] });
  B.basamak = 'M0 100L0 0L100 0L100 100Z'; B.anahtar = 'M0 100L0 14Q2 0 16 0L84 0Q98 0 100 14L100 100L66 100L58 56Q68 48 68 36Q66 18 50 18Q34 18 32 36Q32 48 42 56L34 100Z';
  function isilda(S) { if (S.kr2) S.kr2.forEach((l, i) => { l.par = (.28 + .30 * (.5 + .5 * sin(S.t * 1.7 + i * 1.9))) * l.sat; }); }

  /* ══════════ B5. BUZ GEÇİDİ ══════════ */
  MASAL.tanim('buz_gir', { renk: ['#c8f2ff', '#2f5aa0'],
    kur: S => { S.kivilcim.kon([-3, 5, 4]); S.isik('#c8e8ff', .24); return Promise.all([golge(S, 'karhan', { x: 0, y: .1, z: -4.2, boy: 4.6, renk: '#ffffff', renk2: '#4a78b8' }), yoldasGetir(S, 'hala', { y: { x: .95, z: 3.0 } })]); },
    kareler: [
      { sn: 3.7, soz: 'buz_gir1', kam: [[0, [0, 5.6, 14.5], [0, .8, 0]], [1.4, [.4, 2.2, 12.4], [0, 2.8, -2]], [3.7, [-.4, 1.6, 11.0], [0, 4.4, -5]]],
        gir(S) { const K = kat(S); S.kivilcim.git([[-1, 1.5, 3], [0, .35, 1.5]], .55); S.an(.5, () => { S.pat([0, .4, 1.5], { n: 40, guc: 4, renk: '#d8f8ff' }); halka(S, 0, .3, 1.5, 8, 1.2, '#8ae8ff'); S.cal('buz'); S.kivilcim.git([[-3.4, 2, 1], [-5, 4.6, -4], [0, 6.4, -8], [4.6, 5.0, -4], [2.4, 3.2, 0]], 2.9); });
          hava(S, { ic: '#a8f4e0', orta: '#3a5ab8', dis: '#141a58', yer: [.5, .40, 1], perde: '#6affc0', perdeK: 1.2, yildiz: 1, sn: 1 }, '#7cc4f4', .26); S.hava('kar'); S.isik('#d0f0ff', .30, .8);
          kurdele(S); K(sirt(17, 11, .6, 1), { z: -18, boy: 1.5, en: 46, renk: '#e8fbff', renk2: '#6a92d0', kalk: .55 });
          for (const s of [-1, 1]) { K('buzduvar', { x: s * 7.6, z: -13.6, boy: 8.6 + (s > 0 ? .8 : 0), en: 9.0, renk: '#8ec0f0', renk2: '#2c4f98', kalk: .65, cizgi: .05 }); [[0, 7.2, 5.0, '#a8dcff', '#2f78d8'], [-1.6 * s, 5.6, 2.8, '#d4f2ff', '#4a9cec'], [1.6 * s, 4.7, 2.8, '#e4f8ff', '#5cb4f4'], [-.3 * s, 3.3, 2.4, '#ffffff', '#8adcff']].forEach((a, i) => K('donukselale', { x: s * 7.0 + a[0], y: 1.1 + i * .1, z: -13.2 + i * .35, boy: a[1], en: a[2], renk: a[3], renk2: a[4], kalk: .8 + i * .08, cizgi: .04, desen: 'ot', ters: i % 2 })); }
          K('buzkemer', { x: 0, z: -9.6, boy: 6.4, en: 9.4, renk: '#f0fcff', renk2: '#5a9ad8', kalk: .85, cizgi: .06 });
          [[-6.6, -6, 5.2], [-4.9, -4.6, 3.8], [6.7, -6, 5.6], [5.1, -4.4, 4.0]].forEach(([x, z, b], i) => { K('karcam', { x, z, boy: b, renk: '#7ac8c0', renk2: '#234a80', kalk: .95 + i * .05, cizgi: .04 }); K('kartepe', { x, y: b * .53, z: z + .08, boy: b * .47, en: b * .42, renk: '#ffffff', renk2: '#c0e0f8', kalk: 1.0 + i * .05, cizgi: .03 }); });
          K(sirt(41, 5, .5), { z: -7, boy: 1.4, en: 24, renk: '#ffffff', renk2: '#8ab8e8', kalk: .8 }); for (const s of [-1, 1]) { K(sirt(50 + s, 4, .6), { x: s * 5.4, z: 1.6, boy: 1.5, en: 6.6, renk: '#ffffff', renk2: '#84b0e4', kalk: 1.1 }); K('kristaldemet', { x: s * 5.9, z: 2.4, boy: 1.4, en: 1.6, renk: '#e0fcff', renk2: '#58a8e0', isik: .3, kalk: 1.25 }); } } },
      { sn: 4.6, soz: 'buz_gir2', kam: DUS_K, gir(S) { dusKare(S, S.h, { dus: 'yun', y: 5.85, z: .3, boy: 2.5, mutlu: 'sevin', dalgin: 'dinle' }); } },
      { sn: 4.3, soz: 'buz_gir3', kam: [[0, [.3, 2.6, 10.2], [0, 2.9, -3]], [1.2, [0, 1.75, 9.0], [.05, 1.2, 1]], [2.2, [0, 1.7, 8.7], [.05, 1.25, .5]], [4.3, [0, 1.3, 6.4], [0, 1.6, -3]]],
        gir(S) { dalis(S, { yoldas: 'hala', hava: 'kar' }); canlan(S.hala, 'yetenek'); canlan(S.feza, 'sevin1'); const K = kat(S); S.an(.8, () => { S.pat([.8, 1.7, 3.3], { n: 40, guc: 3, renk: '#ffd080' }); S.isik('#ffd8a0', .46, .6); S.cal('isik'); }); S.an(.5, () => S.h && S.h.gorun && S.h.gorun(0));
          K('buzkemer', { z: -3.4, boy: 5.8, en: 8.4, renk: '#f4fdff', renk2: '#58a0dc', kalk: .3, cizgi: .07 }); K('evici', { z: -3.8, boy: 4.6, en: 4.6, renk: '#fffdf0', renk2: '#b8f0ff', isik: .7, kalk: .4, cizgi: 0 });
          S.kivilcim.git([[1, 2.5, 3.4], [0, 2.2, 3.2]], .9); S.an(2.1, () => { canlan(S.feza, 'dur'); dene(S.feza, f => { f.kosAd = window.HAREKET && HAREKET.liste.suzul ? 'suzul' : 'kos'; f.git(-.3, -3.0, 4); }); dene(S.hala, f => f.git(.5, -2.8, 3.8)); S.pat([0, .2, 2.4], { n: 40, guc: 3, renk: '#ffffff' }); S.cal('ruzgar'); S.kivilcim.git([[0, 1.7, 0], [0, 1.6, -5]], 1.6); }); S.dalis([0, 1.5, -4.4]); } }
    ] });
  B.buzduvar = 'M0 100L4 30Q8 10 22 8Q30 -2 50 0Q70 -2 80 8Q94 12 96 32L100 100Z';
  /* kuzey ışığı: iki ipek kurdele, tek çizim */
  function kurdele(S) {
    const P = [], U = [], I = []; for (let k = 0; k < 3; k++) { const b = P.length / 3; for (let i = 0; i <= 48; i++) for (let j = 0; j < 2; j++) { P.push((i / 48 - .5) * 44, j, k); U.push(i / 48, j); } for (let i = 0; i < 48; i++) { const a = b + i * 2; I.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); const u = { uT: { value: 0 }, uK: { value: 0 } };
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, vertexShader: 'uniform float uT; varying vec2 v; varying float k,f; void main(){ v=uv; k=position.z; float x=position.x, t=uT*.35+k*2.1; float y=7.6+k*1.7+1.5*sin(x*.16+t)+.6*sin(x*.37-t*1.3); float h=3.6+1.2*sin(x*.23+t*1.4+k); f=.5+.5*cos(x*.37-t*1.3); gl_Position=projectionMatrix*viewMatrix*vec4(x,y+position.y*h+position.y*sin(x*.5+t)*.3,-19.5-k*.3+1.2*sin(x*.3+t),1.); }',
      fragmentShader: 'varying vec2 v; varying float k,f; uniform float uT,uK; void main(){ float s=.62+.38*sin(v.x*150.+3.*sin(v.x*22.+uT*.6)+k*3.); float a=smoothstep(0.,.10,v.y)*pow(1.-v.y,1.5)*(.45+.55*f)*s*smoothstep(0.,.12,v.x)*smoothstep(1.,.88,v.x); vec3 c=mix(vec3(.25,1.,.68),vec3(.72,.40,1.),smoothstep(.1,.8,v.y+k*.16)); c=mix(c,vec3(1.,.55,.85),smoothstep(.55,1.,v.y)*.6); gl_FragColor=vec4(c*a*uK*.95,1.); }' })); m.frustumCulled = false; m.renderOrder = -50;
    S.ekle(m, dt => { u.uT.value += dt; u.uK.value = min(1, u.uK.value + dt * .7); });
  }

})();
