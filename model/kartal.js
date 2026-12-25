/* Dağ Kartalı'nın biçimi: bütün noktalar burada hesapla kurulur (hazır resim ya da indirilen model yok). KARTAL_BICIM.kur() → {geo, cizgi, kemik:[{ad, ust, p}], KANAT} (geometriler ortak, bir kez kurulur).
   +z ileri, +y yukarı. Kanat tüyleri kendi kemiğinin yerel uzayında -z'ye uzanır. uv.x = parça*10 + u. Sahibi: kartal. */
(function () {
  'use strict'; if (window.KARTAL_BICIM) return;
  const PI = Math.PI, V = (x, y, z) => new THREE.Vector3(x, y, z), der = PI / 180, kar = (a, b, t) => a + (b - a) * t, yum = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
  const R = h => new THREE.Color(h), RENK = { sirt: R('#a8602f'), koyu: R('#6b3a34'), gece: R('#4a2a3c'), altin: R('#f0ad48'), bal: R('#d98a3a'), krem: R('#ffe6b4'), ak: R('#fffaf0'), gaga: R('#ffbe2e'), gagaU: R('#ff9420'), deri: R('#8a4a2c'), mor: R('#4a2f66'), mavi: R('#38b6ff'), kar: R('#e6def4') };
  /* kanat ölçüsü: üç kol parçası; tüyler hangi parçanın neresinde (j, x), açık (a) ve kapalı (b) yönü (derece, dışa doğru), boy, en */
  const KANAT = { omuz: [.165, .10, .13], L: [.24, .30, .23], acik: [6, -13, 16], kapali: [40, 66, 84], kis: [.80, .45, .40], tuy: [] };
  for (let i = 0; i < 7; i++) { const t = i / 6, x = kar(.10, .52, t); KANAT.tuy.push({ j: x < .24 ? 0 : 1, x: x < .24 ? x : x - .24, a: kar(-5, 13, t), b: kar(-40, -12, t), L: kar(.42, .50, t), w: .066, y: .003 * i, uc: 0 }); }
  for (let i = 0; i < 7; i++) { const t = i / 6; KANAT.tuy.push({ j: 2, x: kar(.0, .225, t), a: kar(20, 80, Math.pow(t, .92)), b: kar(-13, 1, t), L: [.55, .61, .67, .70, .69, .64, .55][i], w: .062, y: .021 + .004 * i, uc: 1 }); }
  const KUYRUK = [-3, -2, -1, 0, 1, 2, 3];
  const KEMIK = [['govde', '', [0, 0, 0]], ['boyun', 'govde', [0, .06, .27]], ['kafa', 'boyun', [0, .245, .395]], ['cene', 'kafa', [0, .315, .60]], ['kas_L', 'kafa', [.10, .455, .62]], ['kas_R', 'kafa', [-.10, .455, .62]], ['ibik', 'kafa', [0, .52, .36]], ['tas', 'govde', [0, -.03, .42]], ['kuyruk', 'govde', [0, .03, -.38]]];
  for (const s of ['L', 'R']) { const m = s === 'L' ? 1 : -1; KEMIK.push(['bacak_' + s, 'govde', [m * .115, -.15, -.07]], ['ayak_' + s, 'bacak_' + s, [m * .115, -.385, -.06]], ['parmak_' + s, 'ayak_' + s, [m * .115, -.405, -.02]], ['kol1_' + s, 'govde'], ['kol2_' + s, 'govde'], ['kol3_' + s, 'govde']); for (let i = 0; i < 14; i++) KEMIK.push(['tuy' + i + '_' + s, 'govde']); }
  for (let i = 0; i < 7; i++) KEMIK.push(['kt' + i, 'kuyruk']);
  const NO = {}; KEMIK.forEach((k, i) => NO[k[0]] = i);

  const q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), YE = V(0, 1, 0), ZE = V(0, 0, 1), XE = V(1, 0, 0), v0 = V(0, 0, 0), QK = [0, 1, 2].map(() => new THREE.Quaternion()), PK = [0, 1, 2].map(() => V(0, 0, 0));
  /* Kanat duruşu: d = {kat 0..1 kapalı, kalk (omuz kalkışı), dirsek, bilek (bükülme), geri (geriye süpürme), burk, yel (uç tüylerin esnemesi), ac (uç tüylerin yelpazesi)}. koy(ad, konum, dönüş, ölçekX) her kemik için çağrılır; yan: 'L' (+x) ya da 'R'. */
  function kanatDur(d, yan, koy) {
    const m = yan === 'L' ? 1 : -1, f = d.kat, F = [kar(d.kalk, -47 * der, f), kar(d.dirsek, 0, f), kar(d.bilek, 0, f)]; let onceki = 0;
    const p = v0.set(KANAT.omuz[0] + .020 * f, KANAT.omuz[1] + .075 * f, KANAT.omuz[2] + .06 * f), q = q1.setFromAxisAngle(YE, (.24) * f).multiply(q2.setFromAxisAngle(XE, kar(d.burk, -.10, f)));
    const yaz = (ad, pp, qq, sx) => { if (m < 0) { pp.x = -pp.x; qq.y = -qq.y; qq.z = -qq.z; } koy(ad + '_' + yan, pp, qq, sx); if (m < 0) { pp.x = -pp.x; qq.y = -qq.y; qq.z = -qq.z; } };
    for (let j = 0; j < 3; j++) { const y = kar(KANAT.acik[j] * der + d.geri * [.55, .2, 1][j], KANAT.kapali[j] * der, f); q.multiply(q2.setFromAxisAngle(ZE, F[j])).multiply(q2.setFromAxisAngle(YE, y - onceki)); onceki = y; QK[j].copy(q); PK[j].copy(p); const sx = kar(1, KANAT.kis[j], f); yaz('kol' + (j + 1), PK[j], QK[j], sx); vt.set(KANAT.L[j] * sx, 0, 0).applyQuaternion(q); p.add(vt); }
    for (let i = 0; i < 14; i++) { const t = KANAT.tuy[i], j = t.j, top = kar(KANAT.acik[j] * der + d.geri * [.55, .2, 1][j], KANAT.kapali[j] * der, f), sx = kar(1, KANAT.kis[j], f), dis = i < 7 ? 0 : (i - 6) / 7;
      const phi = kar(t.a * der * (i < 7 ? 1 : 1 + d.ac) - d.geri * (.4 + .55 * dis), t.b * der, f); vt.set(t.x * sx, t.y * (1 - f) + f * .003 * (14 - i), 0).applyQuaternion(QK[j]).add(PK[j]);
      qt.copy(QK[j]).multiply(q2.setFromAxisAngle(YE, -phi - top)).multiply(q2.setFromAxisAngle(XE, -d.yel * (.35 + dis) * (1 - f))).multiply(q2.setFromAxisAngle(ZE, kar(.10, .02, f))); yaz('tuy' + i, vt, qt, 1); }
  }
  const vt = V(0, 0, 0), qt = new THREE.Quaternion(), ACIK = { kat: 0, kalk: 0, dirsek: 0, bilek: 0, geri: 0, burk: 0, yel: 0, ac: 0 };

  let SON = null;
  function kur() {
    if (SON) return SON; const M = KEMIK.map(k => { const m = new THREE.Matrix4(); if (k[2]) m.makeTranslation(...k[2]); return m; });
    for (const s of ['L', 'R']) kanatDur(ACIK, s, (ad, p, q) => M[NO[ad]].compose(p, q, V(1, 1, 1)));
    KUYRUK.forEach((k, i) => M[NO['kt' + i]].compose(V(k * .022, .03 - Math.abs(k) * .006, -.40), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -k * .17, -k * .06)), V(1, 1, 1)));
    const P = [], U = [], C = [], SI = [], SW = [], I = [], CI = []; let cz = true; const TUY = [], DIK = [];
    const nok = (p, u, v, c, w) => { P.push(p.x, p.y, p.z); U.push(u, v); C.push(c.r, c.g, c.b); let t = 0; w.forEach(a => t += a[1]); for (let i = 0; i < 4; i++) { SI.push(w[i] ? NO[w[i][0]] : 0); SW.push(w[i] ? w[i][1] / t : 0); } return P.length / 3 - 1; };
    const uc = (a, b, c) => { I.push(a, b, c); if (cz) CI.push(a, b, c); };
    const ara = (L, t) => { const n = L.length - 1, x = t * n, i = Math.min(n - 1, Math.floor(x)), f = x - i, g = k => L[Math.max(0, Math.min(n, k))], a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2); return b.map((_, j) => .5 * (2 * b[j] + (c[j] - a[j]) * f + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * f * f + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * f * f * f)); };
    /* süpürme: L = [[x,y,z,rx,ry]…]; yana = kesitin x ekseni; agir(p,t) → [[kemik,ağırlık]…]; renk(p,t,u) */
    function boru(L, n, kes, id, renk, agir, yana, sekil) {
      const b0 = P.length / 3, d = V(0, 0, 0), xe = V(0, 0, 0), ye = V(0, 0, 0), p = V(0, 0, 0);
      const cer = t => { const a = ara(L, Math.max(0, t - .02)), b = ara(L, Math.min(1, t + .02)); d.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize(); xe.copy(yana || XE).addScaledVector(d, -(yana || XE).dot(d)).normalize(); ye.crossVectors(d, xe); };
      for (let i = 0; i <= n; i++) { const t = i / n, m = ara(L, t); cer(t); for (let j = 0; j <= kes; j++) { const a = j / kes * 2 * PI, k = sekil ? sekil(a, t) : 1; p.set(m[0], m[1], m[2]).addScaledVector(xe, Math.sin(a) * m[3] * k).addScaledVector(ye, Math.cos(a) * m[4] * k); nok(p, id * 10 + j / kes, t, renk(p, t, a), agir(p, t)); } }
      for (let i = 0; i < n; i++) for (let j = 0; j < kes; j++) { const a = b0 + i * (kes + 1) + j, b = a + kes + 1; uc(a, b, a + 1); uc(b, b + 1, a + 1); }
      for (let i = 0; i <= n; i++) DIK.push(b0 + i * (kes + 1), b0 + i * (kes + 1) + kes);
    }
    /* tek tüy, kemiğin yerel uzayında (kok konumu, yönü q); boy L, yarı en w, uc: 1 parmak gibi incelen uç; kiv: ucun yukarı kıvrılışı */
    function tuy(mat, L, w, o) {
      const n = o.n || 7, b0 = P.length / 3, p = V(0, 0, 0), kal = o.kal || .010, id = o.id || 1, wB = typeof o.kemik === 'string' ? [[o.kemik, 1]] : o.kemik, bas = o.bas ?? .55;
      for (let i = 0; i <= n; i++) { const v = i / n, vv = 1 - Math.pow(1 - v, 1.25), g = w * (bas + (1 - bas) * yum(0, .45, vv)) * (o.uc ? (1 - .34 * yum(.42, .72, vv)) : 1) * Math.sqrt(Math.max(0, 1 - Math.pow(vv, o.siv || 5))) * (o.siv && o.siv < 2.5 ? 1 : 1) + (i === n ? .0005 : 0), y = (o.kiv || 0) * L * vv * vv, c = o.renk(vv);
        for (let j = 0; j < 4; j++) { p.set([-1, .0, 1, 0][j] * g, y + [0, kal, 0, -kal * .7][j] * (1 - .8 * vv), -L * vv).applyMatrix4(mat); nok(p, id * 10 + [0, .5, 1, .5][j] + (j === 3 ? 10 : 0), vv, c, wB); } }
      for (let i = 0; i < n; i++) for (let j = 0; j < 4; j++) { const a = b0 + i * 4 + j, b = b0 + i * 4 + (j + 1) % 4; if (j > 1) continue; uc(a, b, a + 4); uc(b, b + 4, a + 4); }
      // alt yüz kendi noktalarıyla (u sürekli kalsın)
      const b1 = P.length / 3; if (o.tek) { TUY.push(b0); return; } for (let i = 0; i <= n; i++) for (const j of [2, 3, 0]) { const a = (b0 + i * 4 + j); p.set(P[a * 3], P[a * 3 + 1], P[a * 3 + 2]); nok(p, (id + 1) * 10 + [0, 0, 1, .5][j], U[a * 2 + 1], o.renk(U[a * 2 + 1]), wB); }
      for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++) { const a = b1 + i * 3 + j; uc(a, a + 1, a + 3); uc(a + 1, a + 4, a + 3); } TUY.push(b0, b1);
    }
    const mz = (x, y, z, ex, ey, ez) => new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(ex || 0, ey || 0, ez || 0, 'YXZ')), V(1, 1, 1)), rk = (a, b) => { const c = new THREE.Color(); return v => c.copy(a).lerp(b, v); }, tk = r => () => r, cc = new THREE.Color();

    /* gövde → boyun */
    boru([[0, .035, -.47, .02, .02], [0, .03, -.40, .085, .075], [0, .005, -.24, .175, .165], [0, -.02, -.04, .24, .225], [0, -.025, .14, .262, .25], [0, .03, .28, .225, .225], [0, .13, .355, .175, .175], [0, .24, .40, .15, .15]], 16, 15, 3,
      (p, t, a) => { const alt = yum(.25, -.55, Math.cos(a)) * yum(.05, .3, t); return cc.copy(RENK.sirt).lerp(RENK.koyu, yum(.45, .05, t) * .6).lerp(RENK.altin, alt * .9).lerp(RENK.krem, alt * yum(.35, .8, t) * .55); },
      (p, t) => { const b = yum(.66, .95, t); return [['govde', 1 - b + .001], ['boyun', b]]; });
    /* kafa: iri, yanakları kabarık */
    { const n = 13, kes = 17, b0 = P.length / 3, p = V(0, 0, 0); for (let i = 0; i <= n; i++) for (let j = 0; j <= kes; j++) { const f = i / n * PI, a = j / kes * 2 * PI, x = Math.sin(f) * Math.sin(a), y = Math.cos(f), z = Math.sin(f) * Math.cos(a), yan = yum(.35, .9, Math.abs(x)) * yum(.35, -.5, y); p.set(x * (.232 + .022 * yan), y * (y > 0 ? .205 : .19), z * (z > 0 ? .205 : .215)).add(V(0, .365, .455)); nok(p, 40 + j / kes, i / n, cc.copy(RENK.ak).lerp(RENK.kar, yum(-.2, -1, y) * .6), [['kafa', 1]]); }
      for (let i = 0; i < n; i++) for (let j = 0; j < kes; j++) { const a = b0 + i * (kes + 1) + j, b = a + kes + 1; if (i) uc(a, b, a + 1); if (i < n - 1) uc(b, b + 1, a + 1); } for (let i = 0; i <= n; i++) DIK.push(b0 + i * (kes + 1), b0 + i * (kes + 1) + kes); }
    /* boyun yelesi: iki sıra ak tüy, altından boyunluk çıkar */
    for (let r = 0; r < 2; r++) for (let i = 0; i < 12; i++) { cz = r > 0; const a = (i + r * .5) / 12 * 2 * PI, s = Math.sin(a), c = Math.cos(a), e = new THREE.Matrix4(), y = V(s, c * .80, c * .60).normalize(), z = V(0, .62, .62).normalize(), yer = V(0, .245 - r * .03 + .01, .385 - r * .02).addScaledVector(V(s, 0, 0), .165).addScaledVector(V(0, .72, -.69), c * .165);
      const dis = V(s, .72 * c, -.69 * c), geri = V(0, -.70, -.71).multiplyScalar(1).addScaledVector(dis, .62).normalize(), zz = geri.clone().negate(), yy = dis.clone().addScaledVector(zz, -dis.dot(zz)).normalize(), xx = V(0, 0, 0).crossVectors(yy, zz); e.makeBasis(xx, yy, zz).setPosition(yer);
      tuy(e, r ? .17 : .135, .056, { kemik: r ? [['boyun', .75], ['govde', .25]] : [['boyun', .6], ['kafa', .4]], renk: rk(RENK.ak, r ? RENK.krem : RENK.ak), n: 3, siv: 2.2, kiv: -.10, id: 1, kal: .016, tek: !r }); cz = true; }
    /* kafa tepesinde ibik */
    [[0, 0, .23, .3], [.05, .3, .19, .15], [-.05, -.3, .19, .15], [.1, .55, .15, -.1], [-.1, -.55, .15, -.1]].forEach(([x, y, L, e]) => tuy(mz(x, .535 - Math.abs(x) * .35, .36, e, -y, 0), L, .042, { kemik: 'ibik', renk: rk(RENK.ak, RENK.krem), n: 5, siv: 1.9, kiv: .22, kal: .016 }));
    /* gaga */
    const gr = (p, t) => cc.copy(RENK.gaga).lerp(RENK.gagaU, yum(.35, 1, t));
    boru([[0, .385, .60, .082, .070], [0, .388, .675, .076, .066], [0, .374, .745, .060, .058], [0, .337, .800, .038, .046], [0, .285, .815, .017, .025], [0, .258, .806, .003, .004]], 9, 12, 6, gr, () => [['kafa', 1]]);
    boru([[0, .325, .60, .060, .030], [0, .318, .68, .050, .028], [0, .308, .74, .028, .020], [0, .305, .768, .004, .004]], 5, 8, 6, (p, t) => cc.copy(RENK.gagaU), () => [['cene', 1]]);
    /* gözler ve kaşlar */
    for (const m of [1, -1]) { const y = V(m * .60, .13, .79).normalize(), sag = V(0, 0, 0).crossVectors(YE, y).normalize(), ust = V(0, 0, 0).crossVectors(y, sag), o = V(0, .365, .455).add(V(y.x * .218, y.y * .19, y.z * .19)), b0 = P.length / 3, p = V(0, 0, 0), kes = 16; const kon = cz; cz = false;
      for (let i = 0; i <= 3; i++) for (let j = 0; j <= kes; j++) { const r = [0, .45, .8, 1][i], a = j / kes * 2 * PI, x = Math.cos(a) * r, z = Math.sin(a) * r; p.copy(o).addScaledVector(sag, x * .100).addScaledVector(ust, z * .118).addScaledVector(y, .036 * Math.sqrt(1 - r * r * .92) - .016); nok(p, 50 + (x * .5 + .5) * .998 + .001, z * .5 + .5, RENK.ak, [['kafa', 1]]); }
      for (let i = 0; i < 3; i++) for (let j = 0; j < kes; j++) { const a = b0 + i * (kes + 1) + j, b = a + kes + 1; uc(a, b, a + 1); uc(b, b + 1, a + 1); } cz = kon;
      boru([[m * .040, .490, .640, .004, .004], [m * .080, .520, .622, .020, .016], [m * .15, .532, .570, .024, .018], [m * .210, .512, .50, .016, .013], [m * .240, .490, .445, .002, .002]], 8, 7, 0, tk(RENK.ak), () => [['kas_' + (m > 0 ? 'L' : 'R'), 1]], YE); }
    /* deri boyunluk: göğsü saran işlemeli kuşak, altın kenarlar, ortada mavi taş */
    { const H = (a, r, w) => { const s = Math.sin(a), c = Math.cos(a), on = yum(.3, -1, c), ark = yum(.2, 1, c), R1 = r + .022 * on - .022 * ark - w * .30; return V(s * (R1 + .010), 0, 0).addScaledVector(V(0, .80, -.60), c * R1).add(V(0, .078, .312)).addScaledVector(V(0, .60, .80), w * (1 + .45 * on) - .052 * on + .012 * ark); }, kes = 24;
      const yaz = (r, w0, w1, id, c, kal) => { const b0 = P.length / 3, E = id ? [[w0, 0], [w0, kal], [w1, kal], [w1, 0]] : [[w0, 0], [(w0 + w1) / 2, kal], [w1, 0]], n = E.length; for (let j = 0; j <= kes; j++) { const a = j / kes * 2 * PI; E.forEach(([w, k], i) => { const p = H(a, r + k, w), b = .25 + .25 * yum(0, 1, Math.cos(a)); nok(p, id * 10 + j / kes, id ? [0, .02, .98, 1][i] : i / 2, c, [['govde', 1 - b], ['boyun', b]]); }); } for (let j = 0; j < kes; j++) for (let i = 0; i < n - 1; i++) { const a = b0 + j * n + i, b = a + n; uc(a, a + 1, b); uc(a + 1, b + 1, b); } };
      yaz(.212, -.048, .050, 7, RENK.deri, .014); yaz(.210, -.064, -.040, 0, RENK.gaga, .034); yaz(.210, .042, .062, 0, RENK.gaga, .030); }
    const kure = (o, y, r, d, id, c, k) => { y = V(...y).normalize(); const sag = V(0, 0, 0).crossVectors(YE, y).normalize(), ust = V(0, 0, 0).crossVectors(y, sag), b0 = P.length / 3, p = V(0, 0, 0); for (let i = 0; i <= 4; i++) for (let j = 0; j <= 12; j++) { const f = i / 4 * PI * .62, a = j / 12 * 2 * PI; p.set(...o).addScaledVector(sag, Math.cos(a) * Math.sin(f) * r).addScaledVector(ust, Math.sin(a) * Math.sin(f) * r * 1.12).addScaledVector(y, Math.cos(f) * d); nok(p, id * 10 + Math.cos(a) * Math.sin(f) * .49 + .5, Math.sin(a) * Math.sin(f) * .5 + .5, c, [[k, 1]]); } for (let i = 0; i < 4; i++) for (let j = 0; j < 12; j++) { const a = b0 + i * 13 + j, b = a + 13; uc(a, b, a + 1); uc(b, b + 1, a + 1); } };
    kure([0, -.118, .440], [0, -.50, .87], .076, .040, 0, RENK.gaga, 'tas'); kure([0, -.126, .454], [0, -.50, .87], .055, .048, 8, RENK.mavi, 'tas');
    /* bacaklar: tüylü paça, altın ayak, mor pençe */
    for (const s of ['L', 'R']) { const m = s === 'L' ? 1 : -1, x = m * .115;
      boru([[x, -.06, -.06, .03, .03], [x, -.12, -.07, .098, .115], [x, -.21, -.07, .090, .105], [x, -.29, -.065, .060, .068], [x, -.325, -.062, .030, .032]], 8, 9, 3, (p, t) => cc.copy(RENK.bal).lerp(RENK.krem, yum(.3, 1, t) * .8), () => [['bacak_' + s, 1]]);
      boru([[x, -.28, -.063, .030, .030], [x, -.35, -.06, .028, .028], [x, -.40, -.055, .036, .034], [x, -.415, -.05, .004, .004]], 5, 8, 6, tk(RENK.gaga), () => [['ayak_' + s, 1]]);
      for (let i = -1; i <= 2; i++) { const g = i === 2, a = g ? PI : i * .52, L = g ? .10 : .135 + (i ? 0 : .015), dx = Math.sin(a), dz = Math.cos(a), k = () => [[g ? 'ayak_' + s : 'parmak_' + s, 1]], N = (q, y, r) => [x + dx * q, y, -.05 + dz * q, r, r]; boru([N(.0, -.392, .026), N(L * .5, -.386, .029), N(L, -.396, .025), N(L + .012, -.398, .010)], 3, 6, 6, tk(RENK.gaga), k, V(dz, 0, -dx)); boru([N(L - .012, -.388, .020), N(L + .03, -.392, .015), N(L + .062, -.418, .002)], 2, 5, 0, tk(RENK.mor), k, V(dz, 0, -dx)); } }
    /* kanatlar */
    for (const s of ['L', 'R']) { const m = s === 'L' ? 1 : -1, K = ad => M[NO[ad + '_' + s]], yer = [[KANAT.omuz[0] - .06, KANAT.omuz[1] - .01, KANAT.omuz[2] - .02]], pp = V(0, 0, 0); 
      const ust = [[0, .10], [0, .24], [1, .15], [1, .30], [2, .12], [2, .235]]; const L = [[m * .10, .085, .10, .07, .05]].concat(ust.map(([j, x], i) => { pp.set(m * x, .014, .012).applyMatrix4(K('kol' + (j + 1))); return [pp.x, pp.y, pp.z, [.078, .070, .060, .054, .044, .006][i], [.052, .046, .040, .036, .030, .004][i]]; }));
      boru(L, 14, 9, 3, (p, t) => cc.copy(RENK.bal).lerp(RENK.altin, .35 + .4 * t), (p, t) => { const x = Math.abs(p.x) - KANAT.omuz[0], b = yum(.17, .31, x), c = yum(.47, .61, x), g = yum(.02, -.05, x); return [['kol1_' + s, (1 - b) * (1 - g) + .001], ['kol2_' + s, b * (1 - c)], ['kol3_' + s, c], ['govde', g]]; }, V(0, 0, 1));
      KANAT.tuy.forEach((t, i) => { const B = K('tuy' + i), uc1 = i > 6, ek = (x, y, z, e) => new THREE.Matrix4().multiplyMatrices(B, mz(m * x, y, z, e || 0, 0, 0)), kem = 'tuy' + i + '_' + s;
        cz = true; tuy(ek(0, 0, 0), t.L, t.w, { kemik: kem, uc: t.uc, kiv: uc1 ? .10 : .03, n: uc1 ? 6 : 5, siv: uc1 ? 5 : 5, id: 9, renk: v => cc.copy(uc1 ? RENK.koyu : RENK.sirt).lerp(RENK.gece, uc1 ? yum(.25, .7, v) : .45 + .2 * v) });
        cz = false; tuy(ek(0, .016, .01, .02), t.L * (uc1 ? .46 : .60), t.w * .98, { kemik: kem, n: 4, id: 1, siv: 4, tek: 1, renk: v => cc.copy(RENK.sirt).lerp(RENK.altin, yum(.62, .9, v) * .75) });
        tuy(ek(.02, .034, .02, .05), t.L * (uc1 ? .25 : .34), t.w * .95, { kemik: kem, n: 3, id: 1, siv: 3.5, tek: 1, renk: v => cc.copy(RENK.bal).lerp(RENK.krem, yum(.5, .95, v) * .7) }); cz = true; }); }
    /* kuyruk: ak, uçları kahve bantlı yelpaze */
    KUYRUK.forEach((k, i) => tuy(M[NO['kt' + i]], .40 - Math.abs(k) * .022, .062, { kemik: 'kt' + i, n: 6, siv: 5, kiv: .05, id: 9, renk: v => cc.copy(RENK.ak).lerp(RENK.krem, yum(.0, .5, v) * .35) }));
    cz = false; for (let i = 0; i < 5; i++) tuy(mz((i - 2) * .045, .075 - Math.abs(i - 2) * .018, -.27, .04, -(i - 2) * .16, -(i - 2) * .3), .25, .056, { kemik: [['govde', .5], ['kuyruk', .5]], n: 4, siv: 3.5, id: 1, tek: 1, renk: v => cc.copy(RENK.koyu).lerp(RENK.bal, yum(.5, 1, v) * .7) }); cz = true;

    const g = new THREE.BufferGeometry(), F = (a, n) => new THREE.Float32BufferAttribute(a, n); g.setAttribute('position', F(P, 3)); g.setAttribute('uv', F(U, 2)); g.setAttribute('color', F(C, 3)); g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(SI, 4)); g.setAttribute('skinWeight', F(SW, 4)); g.setIndex(I);
    /* yanlış dönen yüzleri kendiliğinden düzelt: parça parça hacim işareti */
    { const n = P.length / 3, ata = new Int32Array(n).map((_, i) => i), bul = a => { while (ata[a] !== a) a = ata[a] = ata[ata[a]]; return a; }; const es = new Map(); for (let q = 0; q < I.length; q += 3) { ata[bul(I[q])] = bul(I[q + 1]); ata[bul(I[q + 1])] = bul(I[q + 2]); }
      void es; const H = new Map(), O = new Map(); for (let i = 0; i < n; i++) { const a = bul(i), o = O.get(a) || [0, 0, 0, 0]; o[0] += P[i * 3]; o[1] += P[i * 3 + 1]; o[2] += P[i * 3 + 2]; o[3]++; O.set(a, o); }
      const hac = (L, q) => { const a = bul(L[q]), o = O.get(a), v = [0, 1, 2].map(k => [0, 1, 2].map(j => P[L[q + k] * 3 + j] - o[j] / o[3])); return v[0][0] * (v[1][1] * v[2][2] - v[1][2] * v[2][1]) - v[0][1] * (v[1][0] * v[2][2] - v[1][2] * v[2][0]) + v[0][2] * (v[1][0] * v[2][1] - v[1][1] * v[2][0]); };
      for (let q = 0; q < I.length; q += 3) { const a = bul(I[q]); H.set(a, (H.get(a) || 0) + hac(I, q)); }
      TUY.forEach(a => H.set(bul(a), 1)); KARTAL_BICIM.ters = 0; for (const L of [I, CI]) for (let q = 0; q < L.length; q += 3) if (H.get(bul(L[q])) < 0) { const b = L[q + 1]; L[q + 1] = L[q + 2]; L[q + 2] = b; KARTAL_BICIM.ters++; } g.setIndex(I); }
    g.computeVertexNormals(); { const N = g.attributes.normal; for (let q = 0; q < DIK.length; q += 2) { const a = DIK[q], b = DIK[q + 1], x = N.getX(a) + N.getX(b), y = N.getY(a) + N.getY(b), z = N.getZ(a) + N.getZ(b), l = Math.hypot(x, y, z) || 1; N.setXYZ(a, x / l, y / l, z / l); N.setXYZ(b, x / l, y / l, z / l); } } MV.yumusakN && MV.yumusakN(g);
    const c = new THREE.BufferGeometry(); for (const a in g.attributes) c.setAttribute(a, g.attributes[a]); c.setIndex(CI);
    return SON = { geo: g, cizgi: c, M, ucgen: (I.length + CI.length) / 3 };
  }
  window.KARTAL_BICIM = { kur, KEMIK, NO, KANAT, KUYRUK, kanatDur, RENK };
})();
