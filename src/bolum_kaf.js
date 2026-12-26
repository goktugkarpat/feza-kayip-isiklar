/* 9. diyar: KAF DAĞI. Gökte asılı zümrüt ada halkası: yukarı akan şelaleyle adadan adaya uçulur, gökkuşağı köprüleri savaş bitince uzanır,
   yerdeki IŞIK TÜYÜ kılıcı doldurur. Görünüş: dekor_kaf.js (DUNYA.kafSus). Sahibi: b_kaf. */
(function () {
  'use strict';
  const PI = Math.PI, sin = Math.sin, cos = Math.cos, hyp = Math.hypot, kis = MV.kis, KS = window.DUNYA && DUNYA.kafSus, K = (a, b, t) => a + (b - a) * t;
  /* ---------- adalar; ob: köprüyle birbirine bağlı öbek ---------- */
  const A = {
    a0: { x: 0, z: 0, rx: 7, rz: 6, y: 0, ob: 0 }, a1: { x: -21, z: -14, rx: 8.5, rz: 8, y: 2, ob: 1 }, a2: { x: -33, z: -39, rx: 9, rz: 8, y: 4, ob: 1 }, a3: { x: -9, z: -58, rx: 9, rz: 8, y: 6, ob: 2 }, a4: { x: 18, z: -46, rx: 9.5, rz: 8, y: 8, ob: 2 },
    fn: { x: 41, z: -60, rx: 6, rz: 5.2, y: 9, ob: 3 }, g1: { x: 58, z: -82, rx: 5.2, rz: 4.8, y: 10.5, ob: 4 }, a5: { x: 27, z: -86, rx: 10, rz: 8.2, y: 10.5, ob: 5 }, dev: { x: 0, z: -110, rx: 9.5, rz: 9.3, y: 12, ob: 5 } };
  const kenar = (a, x, z, ic) => { const l = 1 / hyp(x / a.rx, z / a.rz); return [a.x + x * (l - ic), a.z + z * (l - ic)]; }, yone = (a, b) => { const x = b.x - a.x, z = b.z - a.z, l = hyp(x, z); return [x / l, z / l]; };
  const icte = (p, x, z) => [A[p].x + x * A[p].rx, A[p].z + z * A[p].rz];
  /* geçişler: [kimden, kime, açan alan, uçuşun yana kıvrımı, yüksekliği, görünen boy] */
  const ES = [['a0', 'a1', 'a0', [9, -8], 5.5, 17.5], ['a2', 'a3', 'a2', [-3, -9], 6, 17.5], ['a4', 'fn', 'a4', [2, 7], 4, 15.5], ['fn', 'g1', 'fn', [5, 3], 4.5, 15.5], ['fn', 'a5', 'fn', [-3, -7], 4.5, 16]].map(([p, q, k, kv, h, boy]) => { const [x, z] = yone(A[p], A[q]), i = kenar(A[p], x, z, 1.55), j = kenar(A[q], -x, -z, 1.55); return { p, q, k, kv, h, boy, a: i, b: j, ai: [i[0] - x * 2.3, i[1] - z * 2.3], bi: [j[0] + x * 2.3, j[1] + z * 2.3] }; });
  /* gökkuşağı köprüleri: hafif yay çizen yürünür yol */
  const KP = [['a1', 'a2', 'a1', [-2.2, .4], .9], ['a3', 'a4', 'a3', [.4, 2.4], .9], ['a5', 'dev', 'a5', [2.4, -2.6], 1.1]].map(([p, q, k, kv, kavis]) => { const [x, z] = yone(A[p], A[q]), a = kenar(A[p], x, z, .55), b = kenar(A[q], -x, -z, .55), N = []; for (let i = 0; i <= 16; i++) { const t = i / 16, w = 4 * t * (1 - t); N.push([K(a[0], b[0], t) + kv[0] * w, K(a[1], b[1], t) + kv[1] * w]); } return { p, q, k, kavis, a, b, N, ob: A[p].ob, orta: N[8], bas: N[2], son: N[14] }; });
  const KEN = 3.8;
  const YOL = [[[-2, 2.2], [0, 0], ES[0].ai, ES[0].a], [ES[0].b, ES[0].bi, icte('a1', 0, 0), KP[0].a], [KP[0].b, icte('a2', .05, .1), ES[1].ai, ES[1].a], [ES[1].b, ES[1].bi, icte('a3', .05, 0), KP[1].a], [KP[1].b, icte('a4', 0, 0), ES[2].ai, ES[2].a], [ES[2].b, icte('fn', 0, .05), ES[4].ai, ES[4].a], [icte('fn', 0, .05), ES[3].ai, ES[3].a], [ES[4].b, ES[4].bi, icte('a5', 0, 0), KP[2].a], [KP[2].b, icte('dev', .2, .5)]];
  const kp = (a, tur, L) => L.map(([x, z, o]) => [tur, ...icte(a, x, z), o || {}]);
  const KOY = [].concat(
    kp('a0', 'f_agac', [[-.74, -.66, { no: 0, boy: 1.05, yon: 0 }], [.80, -.58, { no: 1, boy: 1, yon: .3 }]]), kp('a0', 'f_kemer', [[.12, -.98, { boy: .85, yon: 0 }]]), kp('a0', 'f_zumrut', [[-.98, -.10, { no: 1, boy: .8 }]]), kp('a0', 'f_lamba', [[-.42, -.80, { yon: 0 }]]),
    kp('a1', 'f_agac', [[-.80, -.56, { no: 1, boy: 1.15, yon: 0 }], [.40, -.90, { no: 2, boy: 1.05, yon: 0 }]]), kp('a1', 'f_zumrut', [[.70, -.74, { no: 1, boy: 1.15 }], [-.98, -.06, { no: 0, boy: .9 }]]), kp('a1', 'f_lamba', [[.12, -.94, { yon: 0 }]]), kp('a1', 'f_tuybuyuk', [[-.62, .22, { no: 0, yon: .5 }]]),
    kp('a2', 'f_agac', [[-.50, -.84, { no: 0, boy: 1.15, yon: 0 }], [-.90, -.38, { no: 2, boy: 1, yon: 0 }]]), kp('a2', 'f_zumrut', [[.20, -.98, { no: 1, boy: 1.2 }], [-.14, -.94, { no: 0, boy: 1 }]]), kp('a2', 'f_lamba', [[-.72, -.62, { yon: 0 }]]), kp('a2', 'f_yuva', [[-.88, .06, { boy: .72, yon: 0 }]]), kp('a2', 'f_tuybuyuk', [[-.50, .10, { no: 1, yon: 1.2 }]]),
    kp('a3', 'f_agac', [[-.80, -.58, { no: 2, boy: 1.05, yon: 0 }], [.62, -.80, { no: 1, boy: 1.1, yon: 0 }]]), kp('a3', 'f_lamba', [[-.42, -.86, { yon: 0 }], [.38, -.90, { yon: PI }]]), kp('a3', 'f_zumrut', [[.92, -.40, { no: 0, boy: .9 }]]), kp('a3', 'f_tuybuyuk', [[.48, .52, { no: 1, yon: 2.4 }]]),
    kp('a4', 'f_basamak', [[-.30, -.90, { boy: 1, yon: 0 }]]), kp('a4', 'f_zumrut', [[.10, -.98, { no: 1, boy: 1.7 }], [.42, -.90, { no: 0, boy: 1.4 }], [-.66, -.76, { no: 1, boy: 1.2 }]]), kp('a4', 'f_agac', [[.74, -.68, { no: 0, boy: 1.1, yon: 0 }]]), kp('a4', 'f_lamba', [[-.94, -.30, { yon: 0 }]]),
    kp('fn', 'f_agac', [[.10, -.92, { no: 1, boy: 1.1, yon: 0 }]]), kp('fn', 'f_kemer', []), kp('fn', 'f_lamba', [[-.72, -.60, { yon: 0 }], [.62, -.72, { yon: PI }]]),
    kp('g1', 'f_yuva', [[.10, -.42, { boy: 1.05, yon: 0 }]]), kp('g1', 'f_agac', [[.78, -.62, { no: 2, boy: 1, yon: 0 }]]), kp('g1', 'f_lamba', [[-.56, -.78, { yon: 0 }]]),
    kp('a5', 'f_agac', [[-.99, -.12, { no: 1, boy: 1, yon: 0 }], [.74, -.68, { no: 2, boy: 1.05, yon: 0 }]]), kp('a5', 'f_lamba', [[-.42, -.92, { yon: 0 }], [.42, -.92, { yon: PI }]]), kp('a5', 'f_zumrut', [[.96, -.22, { no: 1, boy: 1 }]]));
  const NOKTA = ES.reduce((L, e) => L.concat([[...e.a, 1.9], [...e.b, 1.9], [...e.ai, 1.4], [...e.bi, 1.4]]), []).concat(KP.reduce((L, k) => L.concat([[...k.a, 2.5], [...k.b, 2.5]]), []));
  for (let i = KOY.length; i--;) { const k = KOY[i], g = { f_agac: 1.2, f_zumrut: .9, f_basamak: 1.6, f_yuva: 1.6, f_lamba: .5 }[k[0]]; if (g && NOKTA.some(p => hyp(p[0] - k[1], p[1] - k[2]) < p[2] * .75 + g * (k[3].boy || 1))) { if (KAYIP.bayrak.kafolc) console.error('cakisan', k[0], k[1].toFixed(1), k[2].toFixed(1)); KOY.splice(i, 1); } }
  const HEYKEL = [['a3', 0, -.86], ['a5', .04, -.82]].map(q => icte(...q));
  const TUYLER = [['a3', -.45, .30], ['a5', .52, .28], ['a4', .50, .38]].map(([a, x, z]) => ({ ada: a, x: icte(a, x, z)[0], z: icte(a, x, z)[1] }));
  const ACIK = NOKTA.concat(HEYKEL.map(h => [h[0], h[1], 2.6]), [[A.dev.x, A.dev.z, 9.6], [A.a2.x + 1.4, A.a2.z - .3, 4.0], [A.a0.x, A.a0.z, 2], [A.a5.x, A.a5.z, 4.8]], TUYLER.map(t => [t.x, t.z, 1.1]), KP.reduce((L, k) => L.concat(k.N.slice(1, 16).map(n => [n[0], n[1], 2.7])), []));
  const ISIK = [['a0', 0, 0, 7, '#fff0c0', .40], ['a0', -.4, -.7, 3.4, '#ffd97a', .5], ['a1', .1, -.7, 4, '#ffd97a', .55], ['a1', 0, 0, 8, '#ffe0f0', .30], ['a2', .15, 0, 6, '#c8f4ff', .45], ['a2', -.6, -.5, 4, '#ffd97a', .55], ['a3', 0, -.7, 5.5, '#e8b0ff', .55], ['a3', 0, .3, 6, '#fff0c0', .35], ['a4', .1, -.8, 5.5, '#90ffd0', .55], ['a4', 0, .2, 7, '#fff0c0', .30], ['fn', 0, -.1, 5.5, '#ffc878', .75], ['g1', .1, -.3, 5, '#ffb0e0', .7], ['a5', 0, -.6, 6.5, '#ffd97a', .60], ['a5', 0, .3, 7, '#ffe8d0', .30], ['dev', 0, 0, 9, '#ffe6a0', .50], ['dev', -.7, .4, 5, '#c0b0ff', .35], ['dev', .7, .4, 5, '#ffb0d0', .35]].map(([a, x, z, r, renk, guc]) => ({ x: icte(a, x, z)[0], z: icte(a, x, z)[1], r, renk, guc, hale: 0 }));
  const TON = { a0: '#84907c', a1: '#94848c', a2: '#7c90a0', a3: '#90809c', a4: '#7c9888', fn: '#a48c74', g1: '#a0849c', a5: '#a08c78', dev: '#a09070' };
  const YER = KS ? KS.yerBoya(A) : null;

  /* ---------- yol bulma: öbekler arasını şelaleyle geçer ---------- */
  function obek(x, z) { let e = 1e9, o = 0; for (const k in A) { const a = A[k], d = (hyp((x - a.x) / a.rx, (z - a.z) / a.rz) - 1) * Math.min(a.rx, a.rz); if (d < e) { e = d; o = a.ob; } } for (const k of KP) for (const n of k.N) { const d = hyp(x - n[0], z - n[1]) - KEN / 2 - .4; if (d < e) { e = d; o = k.ob; } } return o; }
  function gecis(o, h) { if (o === h) return null; const ILK = {}, Q = [o]; ILK[o] = null; for (let i = 0; i < Q.length; i++) for (const e of ES) for (let y = 0; y < 2; y++) { const p = A[y ? e.q : e.p].ob, q = A[y ? e.p : e.q].ob; if (p === Q[i] && !(q in ILK)) { ILK[q] = Q[i] === o ? (y ? e.b : e.a) : ILK[p]; Q.push(q); } } return ILK[h] || null; }
  const GEC = {}; for (let o = 0; o < 6; o++) for (let h = 0; h < 6; h++) GEC[o * 6 + h] = gecis(o, h);
  const yp = { x: 0, z: 0 }, P = { x: 0, y: 0, z: 0 }, CER = { x: 0, z: 0, y: 0, boy: 15, sure: .7 };

  /* ---------- şelale uçuşu ---------- */
  function ucusBasla(b, e) {
    const O = OYUNCU, x0 = O.x, z0 = O.z, l = hyp(e.hx - x0, e.hz - z0), sn = kis(l / 6.6, 2.0, 3.8), s = e.ileri ? 1 : -1; let kx = e.e.kv[0], kz = e.e.kv[1];
    b.uc = { t: 0, sn, x0, z0, y0: O.y || DUNYA.y(x0, z0), x1: e.hx, z1: e.hz, y1: DUNYA.y(e.hx, e.hz), kx: (x0 + e.hx) / 2 + kx * 1.4, kz: (z0 + e.hz) / 2 + kz * 1.4, h: e.e.h, boy: e.e.boy, e, dag: e.e.p === 'a0' || e.e.q === 'a3' }; b.ucusSay++;
    O.yon = Math.atan2(b.uc.kx - x0, b.uc.kz - z0); O.tasi({ x: e.hx, z: e.hz, yay: e.e.h, sn, anim: 'suzul' }); if (window.SES) { SES.cal('ruzgar', { guc: 1, hiz: 1.1 }); SES.cal('su', { guc: .8 }); } P.x = e.x; P.y = e.y + .4; P.z = e.z; if (window.EFEKT) { EFEKT.halka(P, { boy: 1.8, renk: '#9af4ff', yatik: true }); if (EFEKT.altin) EFEKT.altin(P, { boy: 1.2, n: 14 }); }
    if (window.YOLDAS && YOLDAS.emir) try { YOLDAS.emir('sevin', { sure: 1 }); } catch (q) { }
  }
  function ucusAdim(b, dt) {
    const u = b.uc, O = OYUNCU; if (!u) return; u.t += dt; const bit = u.t >= u.sn || O.durum !== 'tasin';
    if (!bit) { const q = u.t / u.sn, e = q * q * (3 - 2 * q) * .75 + q * .25, i = 1 - e, x = i * i * u.x0 + 2 * i * e * u.kx + e * e * u.x1, z = i * i * u.z0 + 2 * i * e * u.kz + e * e * u.z1, y = K(u.y0, u.y1, e) + u.h * Math.pow(sin(PI * Math.pow(e, .82)), .9) + .3 * sin(q * 11) * sin(PI * q); const dx = x - O.x, dz = z - O.z; O.x = x; O.z = z; O.y = y; if (dx * dx + dz * dz > 1e-5) O.yon = Math.atan2(dx, dz); u.px = x; u.py = y; u.pz = z; if (O.k && O.k.grup) { O.k.grup.position.set(x, y, z); O.k.grup.rotation.y = O.yon; }
      P.x = x; P.y = y + .7; P.z = z; if (window.EFEKT && EFEKT.iz) { EFEKT.iz('kafucus', P, { renk: '#aef6ff', boy: .34, sure: .7 }); if ((u.kv = (u.kv || 0) - dt) < 0) { u.kv = .16; EFEKT.kivilcim(P, { boy: .5, n: 3, renk: KS.YEDI[(b.kvN = (b.kvN || 0) + 1) % 7] }); } }
      const m = u.dag ? sin(PI * kis(q * 1.05, 0, 1)) : 0; CER.x = K(x, -6, m * .30); CER.z = z - 1.5 - m * 5; CER.y = K(y, u.y1, .5) - .5; CER.boy = q < .86 ? u.boy + m * 2.5 : 12.2; CER.sure = .9; KAMERA.cerceve(CER); b.kamT = 1; return; }
    b.uc = null; if (b.kamT) { b.kamT = 0; KAMERA.cerceve(null); } if (window.EFEKT && EFEKT.izBitir) EFEKT.izBitir('kafucus'); P.x = O.x; P.z = O.z; P.y = DUNYA.y(O.x, O.z) + .15; if (window.EFEKT) EFEKT.halka(P, { boy: 2.0, renk: '#fff3b0', yatik: true }); if (window.SES) SES.cal('dusus', { guc: .4 });
  }

  /* ---------- IŞIK TÜYÜ: alınca kılıç 6 sn dolar, sonraki vuruş geniş ışık yayı olur ---------- */
  function tuyAdim(b, dt) {
    const O = OYUNCU; for (const t of b.tuyler) { if (t.bek > 0) { t.bek -= dt; if (t.bek <= 0) { P.x = t.x; P.y = t.y + .6; P.z = t.z; if (window.EFEKT) EFEKT.kivilcim(P, { boy: .8, n: 7 }); } } const h = t.bek > 0 ? 0 : 1; t.k += (h - t.k) * (1 - Math.exp(-7 * dt)); t.g.visible = t.k > .03; if (!t.g.visible) continue; t.g.scale.setScalar(t.k * 1.35); t.g.rotation.y = b.t * 1.5; t.g.position.y = t.y + .85 + .12 * sin(b.t * 2.2 + t.x);
      if (h && t.k > .7 && O.durum !== 'tasin' && hyp(O.x - t.x, O.z - t.z) < 1.05) { t.bek = 11; b.dolu = 6; b.tuySay++; P.x = t.x; P.y = t.y + .9; P.z = t.z; if (window.EFEKT) { if (EFEKT.topla) EFEKT.topla(P, { get x() { return O.x; }, get y() { return (O.y || 0) + 1.1; }, get z() { return O.z; } }, { n: 12, renk: '#ffe27a' }); EFEKT.halka(P, { boy: 1.6, renk: '#ffe27a' }); } if (window.SES) SES.cal('yildiz', { guc: .8 }); } }
    if (b.dolu > 0) { b.dolu -= dt; if ((b.doluK = (b.doluK || 0) - dt) < 0) { b.doluK = .12; b.doluN = (b.doluN || 0) + 1; const a = b.t * 5; P.x = O.x + sin(a) * .55; P.y = (O.y || 0) + .7 + .5 * sin(a * .7); P.z = O.z + cos(a) * .55; if (window.EFEKT) EFEKT.kivilcim(P, { boy: .28, n: 2, renk: KS.YEDI[b.doluN % 7] }); } }
    if (b.yayT > 0 && (b.yayT -= dt) <= 0 && window.SAVAS) { const s = sin(O.yon), c = cos(O.yon); SAVAS.vur({ kaynak: O, takim: 'dost', bicim: { tur: 'daire', x: O.x + s * 1.8, z: O.z + c * 1.8, r: 4.3 }, guc: 16, itme: 1.6, sersem: 1.4, agir: true }); for (let i = 0; i < 9; i++) { const a = O.yon + (i / 8 - .5) * 2.5; P.x = O.x + sin(a) * 3.3; P.y = (O.y || 0) + .8; P.z = O.z + cos(a) * 3.3; if (window.EFEKT) EFEKT.kivilcim(P, { boy: .7, n: 4, renk: KS.YEDI[i % 7] }); } P.x = O.x; P.y = (O.y || 0) + .8; P.z = O.z; if (window.EFEKT) EFEKT.halka(P, { boy: 4.4, renk: '#ffe27a', yatik: true, sure: .5 }); if (window.KAMERA && KAMERA.it) KAMERA.it(4, .16); if (window.SES) SES.cal('konfeti', { guc: .5 }); }
  }
  let simdiB = null; if (window.OLAY) OLAY.on('vurus', v => { const b = simdiB; if (b && b.dolu > 0 && v && v.o && v.o.kaynak === window.OYUNCU && b.evre !== 'dev') { b.dolu = 0; b.yayT = .05; } });

  if (window.OLAY) OLAY.on('uyanis', v => { if (simdiB && v && (!v.diyar || v.diyar === 'kaf') && v.evre !== 'basla') simdiB.alH = 1; });

  const yari = (a, x, z, o) => { const q = icte(a, x, z); return Object.assign({ x: q[0], z: q[1] }, o); };
  const tanim = {
    sira: 9, yoldas: 'baba', dev: 'anka', muzik: 'kaf', hava: null,
    renk: { perde: '#0f6a5a', gok: '#6cc8cc', sis: null, isik: '#fff4d8', golge: '#4a5aa0' },
    harita: { tema: 'kaf', temaEk: YER ? { yerUst: YER.ust, yerEk: YER.ek } : {}, tohum: 23, sinir: [-43, -122, 64, 7], alanlar: Object.keys(A).map(k => ({ ad: k, ton: TON[k], tur: 'elips', x: A[k].x, z: A[k].z, rx: A[k].rx, rz: A[k].rz, y: A[k].y, dalga: k === 'dev' ? .15 : .42 })),
      yollar: YOL.map(n => ({ nok: n, en: 2.6, dalga: .2 })), kopru: KP.map(k => ({ nok: k.N, en: KEN, kavis: k.kavis, tahta: 0, duz: true })), koy: KOY, acik: ACIK, isiklar: ISIK },
    basla: { x: -1.8, z: 2.4, yon: 2.6 }, devAlani: { x: 0, z: -110, r: 8.5 },
    yol: [{ x: KP[0].orta[0], z: KP[0].orta[1], r: 2.6, n: 1 }, { x: KP[1].orta[0], z: KP[1].orta[1], r: 2.6, n: 2 }, { x: KP[2].orta[0], z: KP[2].orta[1], r: 2.6, n: 3 }],
    alanlar: [
      { ad: 'a0', x: .4, z: -.6, r: 4.4, dalga: [[['tuycuk', 1]], [['tuycuk', 2]]] },
      { ad: 'a1', x: A.a1.x, z: A.a1.z, r: 5.4, dalga: [[['tuycuk', 3]], [['tuycuk', 4]], [['tuycuk', 5]]] },
      { ad: 'a2', x: A.a2.x, z: A.a2.z, r: 5.4, dalga: [[['aynakus', 1]], [['tuycuk', 3], ['aynakus', 2]], [['tuycuk', 3], ['aynakus', 3]]] },
      { ad: 'a3', x: A.a3.x, z: A.a3.z, r: 5.4, dalga: [[['papagan', 3]], [['aynakus', 2], ['papagan', 3]], [['tuycuk', 4], ['papagan', 2]]] },
      { ad: 'a4', x: A.a4.x, z: A.a4.z, r: 5.6, dalga: [[['tuycuk', 4], ['papagan', 2]], [['aynakus', 3], ['tuycuk', 2]], [['tuycuk', 3], ['aynakus', 2], ['papagan', 2]]] },
      { ad: 'fn', x: A.fn.x, z: A.fn.z, r: 3.6, dinlen: true, dalga: [] },
      { ad: 'a5', x: A.a5.x, z: A.a5.z, r: 5.8, dalga: [[['aynakus', 3], ['papagan', 3]], [['tuycuk', 5], ['aynakus', 1]], [['tuycuk', 2]]], seckin: 'aynakus' }],
    sandiklar: [yari('a1', .62, -.40, { tur: 'tahta', icerik: null }), yari('a3', .62, -.34, { tur: 'altin', icerik: 'ankabas' }), yari('g1', .50, .10, { tur: 'gizli', icerik: null }), yari('a5', .66, -.40, { tur: 'gumus', icerik: null })],
    comlekler: [['a0', .46, .40], ['a0', .58, .28], ['a0', -.56, -.30], ['a1', -.62, .56], ['a1', -.50, .66], ['a1', .74, .34], ['a2', -.62, .48], ['a2', -.72, .36], ['a2', .70, .52], ['a3', -.60, .56], ['a3', -.72, .44], ['a3', .20, .80], ['a4', -.34, .74], ['a4', -.46, .66], ['a4', .72, .54], ['fn', -.66, .10], ['fn', -.60, .30], ['g1', .56, .44], ['g1', .40, .60], ['a5', -.30, .78], ['a5', -.18, .84], ['a5', .74, .46]].map(q => icte(...q)).filter(q => !NOKTA.some(p => hyp(p[0] - q[0], p[1] - q[1]) < 1.4)),
    fenerler: [icte('fn', -.02, -.40)],

    async kur(b) {
      Object.assign(b, { ucusSay: 0, tuySay: 0, tuyler: [], dolu: 0, yayT: 0, kamT: 0, uc: null, bakD: 0 }); simdiB = b; if (!KS) return;
      const g = b.grup, W = DUNYA.W; if (W && W.deniz) W.deniz.visible = false; b.derin = KS.derin([]); g.add(b.derin);
      const C = KS.yeni(9), S = KS.sular(), r = C.r, D = [-5, -31];
      /* gökte asılı dağ ve üstünden yukarı akan sular */
      C.dag(D[0], -1.5, D[1], 1.05); [[-.9, 9.6, -10, 3.6, 3.0], [-.25, 10.4, -11, 1.4, 2.2], [.35, 9.2, -10, 3.8, 3.4], [1.0, 9.8, -11, 1.6, 2.4], [-1.6, 9.6, -10, 2.2, 2.6], [1.7, 9.2, -10, 2.2, 2.8], [.05, 5.4, 1.4, 8.0, 1.8]].forEach(q => S.sel(D[0] + sin(q[0]) * q[1], D[1] + cos(q[0]) * q[1] * .94, q[2], q[3], q[4], q[0], -1.6));
      S.halka(D[0], 7.5, D[1], 9.5, 1.5, .16, .10); S.halka(D[0], 1.2, D[1], 14.4, 1.3, -.10, -.08); await MV.nefes(0);
      /* her adanın arkasından yükselen şelaleler; adaların altındaki sivri kayalar */
      const SEL = { a0: [[-.35, 2.2], [.62, 1.6]], a1: [[-.45, 2.4], [.10, 1.5], [.62, 2.0]], a2: [[-.62, 1.8], [-.05, 2.8], [.45, 1.6]], a3: [[-.75, 1.8], [-.30, 2.4], [.34, 2.4], [.80, 1.8]], a4: [[-.80, 1.6], [-.08, 3.0], [.55, 2.0]], fn: [[-.4, 1.8], [.45, 1.6]], g1: [[0, 2.4]], a5: [[-.85, 2.0], [-.42, 2.4], [.42, 2.4], [.85, 2.0]], dev: [] };
      for (const k in A) { const a = A[k]; SEL[k].forEach(q => { const an = q[0] * 1.15, x = a.x + sin(an) * (a.rx + 1.5), z = a.z - cos(an) * (a.rz + 1.5); S.sel(x, z, a.y - 11, a.y + 2.6 + r() * 1.2, q[1], 0, .9); }); C.etek(a); }
      /* yanlardan süzülen uzun şelaleler */
      [[-34, -3, -14, 3, 2.6], [-46.5, -30, -10, 6, 3], [-22, -52, -10, 6, 2.4], [6, -66, -8, 9, 2.6], [32.5, -40, -8, 10, 2.8], [30, -70, -6, 11, 2.4], [51.5, -68, -6, 12, 2.6], [43, -88, -6, 13, 2.8], [11, -92, -8, 12, 2.4], [-14.5, -99, -8, 13, 2.8], [18, -118, -6, 14, 2.6], [11, -10, -12, 2, 2.4]].forEach(q => S.sel(q[0], q[1], q[2], q[3], q[4], 0, .6)); await MV.nefes(0);
      /* gökkuşakları */
      S.yay([-47, 0, -58], [-20, 2, -64], 9, 1.9); S.halka(-9, 1.5, -72, 6, 1.0, .2, .1); S.halka(41, 4, -61, 10.5, 1.2, .08, -.1); S.halka(0, 7.5, -110, 15.5, 1.6, .04, .05); S.halka(0, 3, -110, 20, 1.4, -.05, .03); S.yay([28, 4, -64], [6, 4, -70], 8, 1.8); S.yay([47, 6, -92], [66, 6, -94], 7, 1.6);
      /* heykeller */
      C.yelpaze(HEYKEL[0][0], HEYKEL[0][1], 1.25); C.anka(HEYKEL[1][0], HEYKEL[1][1], 1.05); C.yelpaze(A.g1.x - 2.4, A.g1.z - 3.4, .7, { n: 5 }); await MV.nefes(0);
      /* asılı kayalar ve çan taşları: yolların yanında, Feza'yı örtmeyecek yerlerde */
      [[-9.5, .5, -9, 1.1, 0], [8.6, -.5, -7.5, 1.0, 1], [-33, 1.5, -17, 1.3, 2], [-9, 2, -20, .9, 1], [-37, 2.2, -26.5, 1.0, 0], [-19.5, 3.0, -33, 1.1, 3], [-45.5, 4, -46, 1.3, 1], [-21, 5.5, -57, 1.2, 0], [-28, 4.2, -52, .9, 2], [2, 6.5, -68, 1.3, 3], [5.5, 6, -56, .9, 0], [9, 7.2, -57, 1.0, 1], [30.5, 8, -56, 1.2, 0], [29, 8.5, -48, .9, 2], [50, 9, -53, 1.2, 1], [48.5, 9.5, -72, 1.1, 0], [36, 9.5, -72, 1.0, 3], [66, 10, -88, 1.2, 0], [40.5, 10.5, -91, 1.2, 1], [13.5, 10.5, -84, 1.1, 2], [-13.5, 11, -103, 1.1, 1]].forEach(q => { if (DUNYA.mesafe(q[0], q[2]) > -1.2 * q[3] - .3) { if (KAYIP.bayrak.kafolc) console.error('kaya ada içinde', q[0], q[2]); return; } q[4] === 3 ? C.canTas(q[0], q[1], q[2], q[3]) : C.asili(q[0], q[1], q[2], q[3], q[4] === 1 ? { kr: ['#1f9a80', '#c8ffe4'] } : q[4] === 2 ? { ag: ['#6aa4f4', '#dcf4ff'] } : {}); });
      await MV.nefes(0); C.bitir(g, MV.pc ? 18 : 44);
      /* geldiğimiz yollar: birinci köprünün altında sekiz diyar */
      const m = KP[0].orta; b.minik = [[-13.0, -2.6], [-9.6, -8.8], [-12.4, 4.6], [-6.4, 2.6], [7.2, 6.2], [9.6, .2], [6.0, -5.2], [11.6, -7.0]]; b.minik.forEach((q, i) => C.minik(i, m[0] + q[0], -5.2 - (i % 3) * .5, m[1] + q[1] - 6, 1.35)); C.bitir(g, 0, 'kaf-minik'); b.susUcgen = C.ucgen; await MV.nefes(0); S.bitir(g); b.suUcgen = S.ucgen;
      /* köprüler */
      b.kp = KP.map(k => { const ya = DUNYA.y(k.a[0], k.a[1]), yb = DUNYA.y(k.b[0], k.b[1]); return { k, ac: 0, en: KEN, N: k.N, ya: A[k.p].y, yb: A[k.q].y, y: u => K(A[k.p].y, A[k.q].y, u) + sin(u * PI) * k.kavis + .09, engel: [DUNYA.engel({ x: k.bas[0], z: k.bas[1], r: 1.9 }), DUNYA.engel({ x: k.son[0], z: k.son[1], r: 1.9 })], acik: false }; }); b.kpAg = KS.kopruler(b.kp); g.add(b.kpAg);
      /* yukarı şelaleler */
      b.es = []; ES.forEach(e => { b.es.push({ e, x: e.a[0], z: e.a[1], hx: e.bi[0], hz: e.bi[1], acik: 0, k: e.k, ileri: true }, { e, x: e.b[0], z: e.b[1], hx: e.ai[0], hz: e.ai[1], acik: 0, k: e.k, ileri: false }); }); b.es.forEach(e => { e.y = DUNYA.y(e.x, e.z); }); b.esAg = KS.selaleler(b.es); g.add(b.esAg);
      /* koruyucuya yaklaştıkça çoğalan mor sis tülleri; Anka uyanınca altına döner */
      b.tul = KS.tuller([['a3', -.6, -.96, 7, 2.6], ['a4', .5, -1.02, 8, 2.8], ['a5', -.68, -.94, 8, 3], ['a5', .62, -.94, 8, 3], ['a5', 1.02, -.2, 5, 2.6], ['dev', -.72, -.86, 8, 3.2], ['dev', .72, -.86, 8, 3.2], ['dev', 0, -1.12, 10, 3.4], ['dev', -1.08, -.1, 6, 3]].map(q => { const l = 1.24 / Math.max(.5, hyp(q[1], q[2])), n = icte(q[0], q[1] * l, q[2] * l); return [n[0], A[q[0]].y, n[1], q[3], q[4]]; })); g.add(b.tul); b.alK = 0; b.alH = 0;
      TUYLER.forEach(t => { const o = KS.isikTuyu(); g.add(o); o.position.set(t.x, DUNYA.y(t.x, t.z) + .85, t.z); b.tuyler.push({ x: t.x, z: t.z, y: DUNYA.y(t.x, t.z), g: o, k: 1, bek: 0, ada: t.ada }); });
      if (!DUNYA._kafYol) { const eski = DUNYA._kafYol = DUNYA.yol; DUNYA.yol = function (x, z, tx, tz) { if (typeof x !== 'number') return eski.apply(DUNYA, arguments); const p = GEC[obek(x, z) * 6 + obek(tx, tz)]; if (!p) return eski.call(DUNYA, x, z, tx, tz); if (hyp(p[0] - x, p[1] - z) < .8) { yp.x = p[0]; yp.z = p[1]; return yp; } return eski.call(DUNYA, x, z, p[0], p[1]); }; }
    },
    alanBitti(b, ad) { if (ad === 'fn') b.gizliT = 1.4; },
    guncelle(b, dt) {
      if (!b.es) return; const O = OYUNCU, al = b.alanlar; if (b.derin) { b.derin.position.x = KAMERA.merkez.x; b.derin.position.z = KAMERA.merkez.z - 14; }
      const biten = k => { for (let i = 0; i < al.length; i++) if (al[i].ad === k) return al[i].bitti; return true; };
      /* köprüler savaş bitince uzanır; dev alanına girince son köprü ışığa döner */
      for (let i = 0; i < b.kp.length; i++) { const p = b.kp[i], h = biten(p.k.k) && !(i === 2 && b.devGirdi); if (h !== p.acik) { p.acik = h; p.engel.forEach(e => e.ac(h)); if (h && window.SES) SES.cal('yildiz', { guc: .8 }); } if (Math.abs((h ? 1 : 0) - p.ac) > .001) { p.ac = kis(p.ac + (h ? dt / 1.5 : -dt / 1.2), 0, 1); b.kpAg.ac[i] = p.ac; if (h && p.ac < 1 && window.EFEKT && (p.kv = (p.kv || 0) - dt) < 0) { p.kv = .07; const n = p.N[Math.min(16, Math.floor(p.ac * 16.9))]; P.x = n[0]; P.z = n[1]; P.y = p.y(p.ac) + .3; EFEKT.kivilcim(P, { boy: 1.1, n: 6, renk: KS.YEDI[Math.floor(p.ac * 20) % 7] }); } } }
      if (b.tul && b.alK < b.alH) { b.alK = Math.min(1, b.alK + dt / 2.5); b.tul.altin(b.alK * b.alK * (3 - 2 * b.alK)); }
      /* yukarı şelaleler */
      let yaz = false, yakin = null, yu = 1e9; for (const e of b.es) { const h = biten(e.k) && b.evre !== 'savas' && b.evre !== 'dev' ? 1 : 0; if (Math.abs(h - e.acik) > .003) { e.acik += (h - e.acik) * (1 - Math.exp(-3 * dt)); yaz = true; } const u = hyp(O.x - e.x, O.z - e.z); if (u > 1.6) { e.kilit = false; e.dur = 0; } else if (e.acik < .6) e.kilit = false; else if (u < 1.05) e.dur = (e.dur || 0) + dt; if (u < yu) { yu = u; yakin = e; } } if (yaz) b.esAg.yaz();
      if (yakin && yu < 1.05 && yakin.acik > .6 && (yakin.ileri || yakin.dur > .8) && O.durum === 'serbest' && !b.uc) ucusBasla(b, yakin); ucusAdim(b, dt);
      /* köprüde kamera açılır: aşağıdaki diyarlar görünür */
      if (!b.uc && b.evre === 'gez') { let u = 0; for (const k of KP) for (let i = 1; i < 16; i++) if (hyp(O.x - k.N[i][0], O.z - k.N[i][1]) < 2.1) u = 1; if (u) { CER.x = O.x; CER.z = O.z - .8; CER.y = O.y; CER.boy = 16; CER.sure = 1.1; KAMERA.cerceve(CER); b.kamT = 2; } else if (b.kamT === 2) { b.kamT = 0; KAMERA.cerceve(null); } } else if (b.kamT === 2) { b.kamT = 0; KAMERA.cerceve(null); }
      if (b.evre !== 'dev') tuyAdim(b, dt); else b.tuyler.forEach(t => { t.g.visible = false; });
      if (b.evre === 'gez' && !b.ucusSay && biten('a0') && window.DERS && b.es[0].acik > .5) window.DERS.ver({ ad: 'selale', soz: 'selale_ders', tur: 'yuru', halka: 1.6, hak: 4, sn: 40, yer: () => O, hedef: () => b.es[0], ok: () => b.ucusSay > 0, iptal: () => b.evre !== 'gez' });
      if (b.gizliT > 0 && (b.gizliT -= dt) <= 0 && window.YOLDAS && YOLDAS.emir) try { YOLDAS.emir('goster', { x: b.es[6].x, z: b.es[6].z }); } catch (q) { }
    },
    bosalt(b) { if (b.kamT && window.KAMERA) KAMERA.cerceve(null); if (DUNYA._kafYol) { DUNYA.yol = DUNYA._kafYol; DUNYA._kafYol = null; } simdiB = null; },
    bilgi(b) { return { ucus: b.ucusSay, tuy: b.tuySay, sus: Math.round(b.susUcgen || 0), su: Math.round(b.suUcgen || 0), kopru: (b.kp || []).map(p => +p.ac.toFixed(1)) }; }
  };
  BOLUM.tanim('kaf', tanim);
})();
