/* Zırhlar ve kendi pelerinleri (PLAN §4.2). Sahibi: zirh. GIYSI.tanim ile kaydolur; çantada tek eşya zırhtır, pelerin (<kod>_p) onunla gelir.
   tahtaz deri yelek + puanlı mendil · sedefz istiridye göğüslük + yelken · kristalz taş plaka + kristal uçlu · bulutz pofuduk bulut + tüy
   ejderz ejder pulu + ejder kanadı (koşunca ve vurunca açılır, durunca sırtta kapanır) · safakz gece mavisi-altın + yıldızdan şafağa dönen
   Biçimler Feza'nın dinlenme duruşunda (boy 1.0, +z ön, L=+x); biçim araçları burada kendi içinde, giysi.js'ten yalnız t.koy / t.iki / desen ve kemik adları kullanılır. */
(function () {
  'use strict';
  if (!window.GIYSI) return;
  const PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, V = (x, y, z) => new THREE.Vector3(x || 0, y || 0, z || 0), T2 = PI * 2, KON = 2.4, RA = new THREE.Color(), RB = new THREE.Color(), ALTIN = '#ffc93c';
  const kis = (x, a, b) => x < a ? a : x > b ? b : x, kar = (a, b, t) => a + (b - a) * t, yum = (a, b, x) => { x = kis((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
  const AZ = !MV.pc, az = (n, k, en) => AZ && n > en ? max(en, Math.round(n * k)) : n; // kısıntı yalnız iPad'de
  const elips = (x, y, z, a, b) => new THREE.SphereGeometry(1, az(a || 12, .8, 6), az(b || 8, .75, 5)).scale(x, y === undefined ? x : y, z === undefined ? x : z);
  function disa(g) { // yüzler dışa baksın
    const p = g.attributes.position, I = g.index.array; let cx = 0, cy = 0, cz = 0, t = 0; for (let i = 0; i < p.count; i++) { cx += p.getX(i); cy += p.getY(i); cz += p.getZ(i); } cx /= p.count; cy /= p.count; cz /= p.count;
    for (let i = 0; i < I.length; i += 3) { const a = I[i], b = I[i + 1], c = I[i + 2], ux = p.getX(b) - p.getX(a), uy = p.getY(b) - p.getY(a), uz = p.getZ(b) - p.getZ(a), vx = p.getX(c) - p.getX(a), vy = p.getY(c) - p.getY(a), vz = p.getZ(c) - p.getZ(a); t += (uy * vz - uz * vy) * (p.getX(a) - cx) + (uz * vx - ux * vz) * (p.getY(a) - cy) + (ux * vy - uy * vx) * (p.getZ(a) - cz); }
    if (t < 0) { for (let i = 0; i < I.length; i += 3) { const a = I[i + 1]; I[i + 1] = I[i + 2]; I[i + 2] = a; } const N = g.attributes.normal.array; for (let i = 0; i < N.length; i++) N[i] = -N[i]; } return g;
  }
  const torna = (P, n, sx, sz) => disa(new THREE.LatheGeometry(P.map(p => new THREE.Vector2(max(p[0], .0001), p[1])), n || 16).scale(sx || 1, 1, sz || 1));
  const sert = g => { const y = g.toNonIndexed(); y.computeVertexNormals(); return y; };
  const kristal = (r, h, n) => sert(new THREE.LatheGeometry([[.0001, 0], [r * .72, 0], [r, h * .30], [r * .86, h * .66], [.0001, h]].map(p => new THREE.Vector2(p[0], p[1])), n || 5));
  function boru(N, r, n, kes, kapali) { n = az(n || (kapali ? 24 : 8), .8, 3); kes = az(kes || (kapali ? 6 : 7), .8, kapali ? 4 : 5); // N: [[x,y,z]…], r: sayı | t=>yarıçap
    const c = new THREE.CatmullRomCurve3(N.map(p => V(p[0], p[1], p[2])), !!kapali, 'centripetal'), R = typeof r === 'function' ? r : () => r;
    if (kapali) return new THREE.TubeGeometry(c, n || 24, R(0), kes || 6, true);
    const F = c.computeFrenetFrames(n || 8, false), L = n || 8; return MV.supur(L, kes || 7, t => c.getPoint(t), R, R, t => { const i = Math.round(t * L); return { x: F.normals[i], y: F.binormals[i] }; });
  }
  const yap = (L, w, egri, kalin, n) => MV.supur(az(n || 7, .75, 4), AZ ? 6 : 8, t => { const e = egri || .001; return V(0, L * sin(e * t) / e, L * (1 - cos(e * t)) / e); }, t => w * Math.pow(max(sin(PI * Math.pow(.05 + t * .95, .66)), 0), .85) + .002, t => (kalin || .008) * (1 - t * .7), t => { const a = (egri || 0) * t; return { x: V(-1, 0, 0), y: V(0, -sin(a), cos(a)) }; });
  const boynuz = (N, r, n) => boru(N, t => r * Math.pow(1 - t, .75) + .0025, n || 8, 8);
  function levha(cizim, der, pay) { const g = new THREE.ExtrudeGeometry(cizim, { depth: der, bevelEnabled: true, bevelThickness: pay || der * .5, bevelSize: pay || der * .5, bevelSegments: 1, curveSegments: 5 }); g.translate(0, 0, -der / 2); return g; }
  const sekil = f => { const s = new THREE.Shape(); f(s); return s; };
  const yildizS = (R, r, n) => sekil(s => { for (let i = 0; i < n * 2; i++) { const a = i / n * PI, q = i % 2 ? r : R; s[i ? 'lineTo' : 'moveTo'](sin(a) * q, cos(a) * q); } s.closePath(); });
  const kalpS = r => sekil(s => { s.moveTo(0, -r); s.bezierCurveTo(-r * .5, -r * .55, -r * 1.15, -r * .1, -r * 1.02, r * .38); s.bezierCurveTo(-r * .9, r * .95, -r * .2, r * 1.0, 0, r * .42); s.bezierCurveTo(r * .2, r * 1.0, r * .9, r * .95, r * 1.02, r * .38); s.bezierCurveTo(r * 1.15, -r * .1, r * .5, -r * .55, 0, -r); });
  const ayS = r => sekil(s => { s.absarc(0, 0, r, .75, T2 - .75, false); s.absarc(r * .52, 0, r * .72, T2 - 1.24, 1.24, true); });
  const yildiz = (R, d, n, ic) => levha(yildizS(R, R * (ic || .52), n || 5), d || R * .35);
  function halkalar(H, n, dal, ic) {
    const P = [], U = [], I = [], m = H.length; n = az(n || 26, .8, 18); let ust = 0; for (let i = 0; i < m; i++) for (let j = 0; j <= n; j++) { const a = j / n * T2 - PI, h = H[i], d = dal ? dal(a, i / (m - 1)) : 0; P.push(sin(a) * h[1], h[0] + d, (h[3] || 0) + cos(a) * h[2]); U.push(j / n, i / (m - 1)); }
    for (let i = 0; i < m - 1; i++) for (let j = 0; j < n; j++) { const a = i * (n + 1) + j, b = a + n + 1; I.push(a, b, a + 1, a + 1, b, b + 1); }
    if ((H[0][0] < H[m - 1][0]) !== !!ic) for (let q = 0; q < I.length; q += 3) { ust = I[q + 1]; I[q + 1] = I[q + 2]; I[q + 2] = ust; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return dikis(g, n, m);
  }
  function dikis(g, n, s) { const N = g.attributes.normal; for (let i = 0; i < s; i++) { const a = i * (n + 1), b = a + n, x = N.getX(a) + N.getX(b), y = N.getY(a) + N.getY(b), z = N.getZ(a) + N.getZ(b), l = Math.hypot(x, y, z) || 1; N.setXYZ(a, x / l, y / l, z / l); N.setXYZ(b, x / l, y / l, z / l); } return g; }
  const kGovde = (x, y) => { const g = yum(.33, .43, y); return { gogus: g, govde: 1 - g }; };
  const kEtek = (x, y) => { const k = .72 * yum(.33, .20, y), l = yum(-.05, .05, x); return { govde: 1 - k, bacak_L: k * l, bacak_R: k * (1 - l) }; };
  const kOmuz = h => () => ({ gogus: .45, ['kol_' + h]: .55 });
  const SIR = 5, SUT = 3, KW = .5, ust = .528;
  function pelNok(u, v, o) { const w = kar(o.w0 || .125, o.w1 || .235, Math.pow(v, .75)), s = 2 * u - 1; return V(s * w, ust - .010 * s * s - v * (o.boy || .45), -(.128 + .070 * v) + (.052 - .012 * v) * s * s); }
  const kPel = o => { const F = pelF(o); return (x, y, z, i) => { const uv = F.uv[i], a = kis(uv[0], 0, 1) * (SUT - 1), b = kis(uv[1], 0, 1) * (SIR - 1), j = min(SUT - 2, Math.floor(a)), k = min(SIR - 2, Math.floor(b)), t = a - j, s = b - k; return { ['p' + k + j]: (1 - t) * (1 - s), ['p' + k + (j + 1)]: t * (1 - s), ['p' + (k + 1) + j]: (1 - t) * s, ['p' + (k + 1) + (j + 1)]: t * s }; }; };
  let sonF = null; const pelF = () => sonF;
  /* kapalı ince kumaş: dış yüz + astar. etek(u): boyun çarpanı (uç kesimi). n: enine göz */
  function kumas(o) {
    const n = o.n || 20, m = az(o.m || 11, .75, 7), P = [], U = [], I = [], uv = [], K = .007, a = V(), b = V(), c = V(), N = V(), B = n + 1;
    for (let y = 0; y < 2; y++) for (let i = 0; i <= m; i++) for (let j = 0; j <= n; j++) { const u = j / n, v = i / m, e = kar(1, o.etek ? o.etek(u) : 1, v * v * v), q = v * e; pelNok2(u, q, a); pelNok2(u + .01, q, b); pelNok2(u, q + .01, c); b.sub(a); c.sub(a); N.crossVectors(b, c).normalize(); if (N.z > 0) N.negate(); const h = (y ? -K : K) * (i === m || j === 0 || j === n ? .55 : 1) + (o.kat ? o.kat(u, v) : 0); a.addScaledVector(N, h); P.push(a.x, a.y, a.z); U.push(u, v); uv.push([u, q]); }
    const S = (m + 1) * B, dort = (p, q, r, s) => I.push(p, q, r, q, s, r); for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) { const p = i * B + j; dort(p, p + 1, p + B, p + B + 1); dort(S + p + 1, S + p, S + p + B + 1, S + p + B); }
    for (let i = 0; i < m; i++) { const p = i * B, q = p + n; dort(S + p, p, S + p + B, p + B); dort(q, S + q, q + B, S + q + B); } for (let j = 0; j < n; j++) { const p = m * B + j; dort(p, p + 1, S + p, S + p + 1); dort(S + j, S + j + 1, j, j + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); { const s = V(P[3 * (B + 1)], 0, 0), z = g.attributes.normal.getZ(5 * B + (n >> 1)); if (z > 0) { const X = g.index.array; for (let i = 0; i < X.length; i += 3) { const t = X[i + 1]; X[i + 1] = X[i + 2]; X[i + 2] = t; } g.computeVertexNormals(); } } sonF = { uv }; g.userData.S = S; return g;
    function pelNok2(u, v, h) { h.copy(pelNok(u, v, o)); }
  }
  /* pelerini kurar: dış renk (alt, üst), astar, yaka, toka */
  function pelerin(t, o) {
    t.pel = o;
    const g = kumas(o), S = g.userData.S, A = new THREE.Color(o.renk[0]), B = new THREE.Color(o.renk[1]), C = new THREE.Color(o.astar), y = new THREE.Color(); let i = 0; const kk = kPel(o);
    t.koy(g, (x, yy, z, u, v) => i++ < S ? o.renkF ? y.set(o.renkF(u, v)) : o.serit ? o.serit[Math.floor(u * 5.999) % 2] : y.copy(B).lerp(A, v) : C, { d: o.d, k: kk, kalin: 2.8 }); { const U = g.attributes.uv; for (let q = S; q < U.count; q++) U.setX(q, U.getX(q) - Math.floor(U.getX(q))); }
    const Y = o.yaka || o.renk[1]; // yaka: omuzların üstünden öne dönen kalın kıvrım
    t.koy(boru([[-.075, .508, .112], [-.128, .545, .045], [-.125, .562, -.050], [-.060, .570, -.122], [.060, .570, -.122], [.125, .562, -.050], [.128, .545, .045], [.075, .508, .112]], q => .020 + .012 * sin(PI * q), 22, 8), Y, { k: 'gogus', d: o.yakaD });
    return t;
  }
  /* pelerinin üstüne dikilmiş yama/arma: kumaşla birlikte eğilir (aynı kemik ağı) */
  function pelLevha(t, o, u, v, r, renk, tur, d) {
    const g = tur && typeof tur === 'object' ? levha(tur, .16, .1) : tur === 'kare' ? levha(sekil(q => { q.moveTo(-1, -.9); q.lineTo(.9, -1); q.lineTo(1, .95); q.lineTo(-.92, 1); q.closePath(); }).clone(), .12, .1) : tur === 'ay' ? levha(ayS(1), .16, .1) : levha(yildizS(1.15, .58, 5), .16, .1), P = g.attributes.position, uv = [], a = V(), b = V(), c = V(), N = V(), w = kar(o.w0 || .125, o.w1 || .235, Math.pow(v, .75)) * 2, D = [];
    for (let i = 0; i < P.count; i++) { const x = P.getX(i) * r, y = P.getY(i) * r, uu = kis(u - x / w, 0, 1), vv = kis(v - y / (o.boy || .45), 0, 1); a.copy(pelNok(uu, vv, o)); b.copy(pelNok(uu + .01, vv, o)).sub(a); c.copy(pelNok(uu, vv + .01, o)).sub(a); N.crossVectors(b, c).normalize(); if (N.z > 0) N.negate(); a.addScaledVector(N, .012 + P.getZ(i) * r * .6); D.push(a.x, a.y, a.z); uv.push([uu, vv]); }
    P.array.set(D); if (g.index) { } g.computeVertexNormals(); sonF = { uv }; t.koy(g, renk, { d: d || 'duz', k: kPel(o), kalin: 1.6 });
  }
  const toka = (t, renk, d) => t.koy(elips(.026, .026, .014, 10, 8), '#ffce4a', { d: 'maden', yer: [0, .492, .136], k: 'gogus' }).koy(elips(.016, .016, .013, 9, 7), renk, { d: d || 'kristal', yer: [0, .492, .146], k: 'gogus', kalin: 1 }).iki(s => t.koy(boru([[s * .078, .508, .112], [s * .045, .494, .132], [s * .012, .490, .138]], .006, 5, 5), '#ffce4a', { d: 'maden', k: 'gogus', kalin: 1.4 }));
  const GH = [[.352, .124, .116, .000], [.375, .126, .124, .004], [.41, .122, .128, .006], [.445, .122, .126, .006], [.475, .122, .120, .004], [.497, .108, .108, .004]];
  const gogusluk = (t, renk, o) => { o = o || {}; const q = 1 + (o.pay || 0); t.koy(halkalar(GH.map(h => [h[0], h[1] * q, h[2] * q, h[3]]), 28), renk, { d: o.d, k: kGovde }); t.koy(halkalar([[.505, .098, .100, .004], [.500, .114 * q, .114 * q, .004], [.488, .118 * q, .118 * q, .004]], 24), o.kenar || ALTIN, { d: o.kd || 'maden', k: 'gogus', kalin: 1.6 }); };
  const etekL = (t, renk, o) => { const n = o.n || 8; for (let i = 0; i < n; i++) { const a = (i + .5) / n * T2, r = .128, x = sin(a) * r, z = cos(a) * r * .94; t.koy(o.f(i), typeof renk === 'function' && renk.length === 1 ? renk(i) : renk, { d: o.d, k: kEtek, yer: [x, o.y || .345, z], don: [o.ac === undefined ? -.18 : o.ac, a, 0], sira: 'YXZ', kalin: o.kalin }); } };
  const omuz = (t, f) => t.iki((s, h) => { const n = t.L.length; f(s, h); for (let i = n; i < t.L.length; i++) if (t.L[i].k === 'gogus') t.L[i].k = kOmuz(h); });
  const tarak = (t, x, y, z, h, renk, o) => { o = o || {}; const n = o.n || 7; for (let i = 0; i < n; i++) { const a = (i - (n - 1) / 2) * (o.ac || .36), b = h * (1 - .05 * abs(i - (n - 1) / 2)); t.koy(elips(h * .235, b * .56, h * .17, 8, 6), renk, { kalin: 1.8, k: o.k, yer: [x + sin(a) * b * .55, y + cos(a) * b * .55, z], don: [0, 0, -a] }); } };
  const diz = (n, k) => u => 1 - k * abs(cos(u * PI * n)), sivri = (n, k) => u => 1 - k * (1 - abs(((u * n) % 1) * 2 - 1)), KREM = '#fff3cf';
  /* pelerinin (u,v) noktasına bağlı sert parça (kristal, tüy): kumaşla birlikte sallanır */
  function pelTak(t, o, u, v, g, renk, ek) {
    const p = pelNok(u, v, o), q = pelNok(u, v + .02, o).sub(p).normalize(), a = u * (SUT - 1), b = min(v, .9999) * (SIR - 1), j = min(SUT - 2, Math.floor(a)), k = min(SIR - 2, Math.floor(b)), x = a - j, y = b - k, w = { ['p' + k + j]: (1 - x) * (1 - y), ['p' + k + (j + 1)]: x * (1 - y), ['p' + (k + 1) + j]: (1 - x) * y, ['p' + (k + 1) + (j + 1)]: x * y };
    t.koy(g, renk, Object.assign({ k: () => w, yer: [p.x, p.y, p.z], don: [-Math.atan2(q.z, -q.y) + (ek && ek.egim || 0), 0, (u - .5) * (ek && ek.ac || .35)], sira: 'ZXY' }, ek));
  }
  const ucu = (o, u) => o.etek ? o.etek(u) : 1;
  const pofuduk = (t, N, r, renk, ek) => { for (const p of N) { const q = r * (p[3] || 1); t.koy(elips(q, q * .92, q, 9, 7), renk, Object.assign({ yer: [p[0], p[1], p[2]], kalin: 1.8 }, ek)); } };

  /* ================= PELERİNLER ================= */
  const P = {}, YATIK = 1.6; // ejder kanadı yapılırken bu kadar aşağı sarkık (çantadaki resmi derli toplu olsun)
  P.tahtaz = t => { const a = '#e8344a', b = '#ff5a5a'; pelerin(t, { renk: [a, b], astar: '#ffd0a0', d: 'benek', boy: .33, w0: .13, w1: .18, m: 8, n: 16, etek: u => .42 + .72 * (1 - Math.pow(abs(2 * u - 1), 1.1)) }); t.iki(s => t.koy(yap(.075, .026, .4, .012, 5), [a, b], { yer: [s * .006, .500, .134], don: [.4, 0, s * -1.7], k: 'gogus' })); t.koy(elips(.018, .018, .016, 8, 6), a, { yer: [0, .500, .142], k: 'gogus' }); };
  P.sedefz = t => { // yelken: enine çizgili bez, seren direği ve ip
    const o = { renk: ['#fff4dc', '#fff4dc'], astar: '#7fe0e6', boy: .47, w0: .15, w1: .275, n: 24, m: 28, d: 'duz', renkF: (u, v) => v > .94 ? '#ffc23c' : Math.floor(v * 5.4) % 2 ? '#ff625e' : '#fff4dc', etek: u => 1 - .13 * abs(2 * u - 1) * abs(2 * u - 1) - .05 * abs(cos(u * PI * 3)), yaka: '#ffe9d2' }; pelerin(t, o);
    t.koy(boru([[-.215, .560, -.150], [0, .574, -.172], [.215, .560, -.150]], .013, 8, 7), ['#9a5a30', '#c98a4a'], { d: 'ahsap', k: 'gogus' }); t.iki(s => { t.koy(elips(.022, .022, .022, 8, 6), '#ffce4a', { d: 'maden', yer: [s * .222, .560, -.149], k: 'gogus' }); }); toka(t, '#fffaf0', 'maden');
  };
  P.kristalz = t => { // koyu mor kumaş, eteğinde sallanan iri kristaller
    const o = { renk: ['#8a6af0', '#3a3468'], astar: '#5fe0f0', d: 'damar', boy: .41, w0: .135, w1: .25, n: 25, etek: sivri(5, .13), yaka: '#6a7290' }; pelerin(t, o); const K = [['#22b8e8', '#d8ffff'], ['#8a4bf0', '#f2d0ff']];
    for (let i = 0; i < 5; i++) { const u = (i + .5) / 5; pelTak(t, o, u, ucu(o, u) * .93, kristal(.033, i % 2 ? .115 : .15, 6).rotateX(PI), K[i % 2], { d: 'kristal', kalin: 1.8 }); }
    t.iki(s => t.koy(kristal(.024, .085, 6), K[1], { d: 'kristal', yer: [s * .075, .560, -.120], don: [-.6, 0, s * -.35], k: 'gogus' })); toka(t, '#5fe8f0');
  };
  P.bulutz = t => { // kat kat iri tüy
    const o = { renk: ['#a8d4ff', '#ffffff'], astar: '#ffc4dc', d: 'tuy', boy: .41, w0: .135, w1: .25, n: 24, etek: diz(5, .10), yaka: '#ffffff' }; pelerin(t, o);
    const R = [['#5fa8f4', '#d4ebff'], ['#ff9ac4', '#ffe4f0'], ['#8fc4ff', '#ffffff']]; for (let r = 0; r < 2; r++) { const n = r ? 5 : 6; for (let i = 0; i < n; i++) { const u = (i + .5) / n; pelTak(t, o, u, r ? .40 : .76, yap(-(r ? .15 : .185), .052, .15, .013, 6).translate(0, 0, -.012 - r * .006), R[(i + r) % 3], { d: 'damar', kalin: 1.8, ac: .55 }); } } t.pel = null; // yıldız tozu taşları kemerde
  };
  P.ejderz = t => { // kanat zarı kan_L / kan_R kemiklerinde; açılması aşağıda (kanatSur)
    const O = .92, U = [[.44, .33], [.60, .06], [.52, -.17], [.33, -.29], [.10, -.27]].map(q => [q[0] * O, q[1] * O]);
    t.iki((s, h) => { const K = V(s * .055, .47, -.135), Q = [], I = [], uv = [], n = 6, dl = U.length - 1, st = dl * 4, k = 'kan_' + h, N0 = (x, y, z) => [K.x + s * (x * cos(YATIK) + y * sin(YATIK)), K.y + y * cos(YATIK) - x * sin(YATIK), K.z + z], kab = (r, w) => .17 * O * sin(r * PI) * (1 - w);
      for (let y = 0; y < 2; y++) for (let i = 0; i <= n; i++) for (let j = 0; j <= st; j++) { const q = j / 4, a = min(dl - 1, Math.floor(q)), f = q - a, r = i / n, c = 1 - .20 * sin(f * PI) * r * r; Q.push(...N0(kar(U[a][0], U[a + 1][0], f) * c * r, kar(U[a][1], U[a + 1][1], f) * c * r + kab(r, j / st), -.06 * sin(r * PI) + (y ? .006 : -.006))); uv.push(j / st, r); }
      const S = (n + 1) * (st + 1); for (let y = 0; y < 2; y++) for (let i = 0; i < n; i++) for (let j = 0; j < st; j++) { const a = y * S + i * (st + 1) + j, b = a + st + 1; if ((s > 0) === (y === 0)) I.push(a, a + 1, b, a + 1, b + 1, b); else I.push(a, b, a + 1, a + 1, b, b + 1); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(Q, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(I); g.computeVertexNormals(); t.koy(g, (x, y, z, u, v) => RA.set('#c01e34').lerp(RB.set('#ff8a3a'), v), { d: 'kanat', k, kalin: 2.4 });
      U.forEach((q, i) => { if (i === dl) return; const N = []; for (let j = 0; j <= 5; j++) { const r = j / 5; N.push(N0(q[0] * r, q[1] * r + kab(r, i / dl), -.06 * sin(r * PI))); } const r0 = i ? .013 : .026; t.koy(boru(N, w => r0 * (1 - .65 * w) + .003, 8, 6), i ? ['#ff9a2e', '#ffd85a'] : ['#d8283a', '#ff6a40'], { d: i ? 'maden' : 'pul', k, kalin: 1.8 }); });
      t.koy(boynuz([N0(U[0][0], U[0][1], 0), N0(U[0][0] + .02, U[0][1] + .05, 0), N0(U[0][0] + .06, U[0][1] + .075, 0)], .022, 5), KREM, { k });
      t.koy(elips(.044, .052, .040, 9, 7), ['#b01a30', '#f04a3a'], { d: 'pul', yer: [s * .055, .475, -.130], k: 'gogus' }); });
    for (let i = 0; i < 4; i++) t.koy(yap(.075 - .008 * i, .030, .5, .014, 5), ['#ff8a2e', '#ffe07a'], { d: 'damar', yer: [0, .545 - i * .058, -.118 - .006 * i], don: [-1.0 - i * .12, 0, 0], k: i > 1 ? kGovde : 'gogus', kalin: 1.8 }); // sırt dikenleri (yumuşak yaprak)
    t.koy(boru([[-.075, .508, .112], [-.128, .545, .045], [-.125, .562, -.050], [-.060, .570, -.122], [.060, .570, -.122], [.125, .562, -.050], [.128, .545, .045], [.075, .508, .112]], q => .020 + .012 * sin(PI * q), 22, 8), ['#a8182c', '#f0503a'], { k: 'gogus', d: 'pul' }); toka(t, '#ffe45c', 'isik');
  };
  const SAFAK = [[0, '#161b5e'], [.34, '#3a2c94'], [.56, '#8a42b4'], [.73, '#ff6f9e'], [.87, '#ffa24a'], [1, '#ffe486']].map(q => [q[0], new THREE.Color(q[1])]), safakR = v => { let i = 0; while (i < SAFAK.length - 2 && v > SAFAK[i + 1][0]) i++; return RB.copy(SAFAK[i][1]).lerp(SAFAK[i + 1][1], kis((v - SAFAK[i][0]) / (SAFAK[i + 1][0] - SAFAK[i][0]), 0, 1)); };
  P.safakz = t => { // üstü yıldızlı gece, etekte gün doğumu
    const o = { renk: ['#ffe486', '#161b5e'], astar: '#ffb860', d: 'yildiz', boy: .50, w0: .14, w1: .30, n: 26, m: 16, renkF: (u, v) => safakR(v), etek: u => 1 - .10 * Math.pow(abs(2 * u - 1), 2) - .03 * abs(sin(u * PI * 5)), yaka: '#ffd25a', yakaD: 'maden' }; pelerin(t, o); toka(t, '#fff0a0', 'isik');
    pelLevha(t, o, .5, .70, .070, '#fff3b0', sekil(q => { q.absarc(0, 0, 1, 0, PI, false); q.closePath(); }), 'isik'); for (let i = 0; i < 5; i++) { const a = (i - 2) * .62; pelLevha(t, o, .5 + sin(a) * .115 / .47, .70 - cos(a) * .115 / .50, .020, '#fff3b0', 'yildiz', 'isik'); } t.pel = null; // doğan güneş
  };

  /* ================= ZIRHLAR ================= */
  const Z = {}, G = o => Object.assign({ k: kGovde }, o);
  Z.tahtaz = { boya: { kumas: '#f07a24', sus: '#ffd45a', pantolon: '#5a3426', deri: '#8a4b2a', atki: '#d8342e' }, kur: t => {
    gogusluk(t, ['#a85a26', '#e09a50'], { kenar: '#ffe0a0', kd: 'ahsap' }); for (const s of [1, -1]) t.koy(boru([[s * .095, .485, .062], [s * .02, .428, .134], [s * -.075, .368, .108]], .013, 9, 5), '#6a3a20', { d: 'ahsap', k: kGovde, kalin: 1.6 }); t.koy(elips(.030, .030, .016, 11, 7), ALTIN, G({ d: 'maden', yer: [0, .418, .142] }));
    omuz(t, s => { t.koy(elips(.086, .048, .082, 12, 8), ['#8a4b26', '#d08a48'], { d: 'ahsap', yer: [s * .156, .522, -.004], don: [0, 0, s * -.5] }); t.koy(elips(.034, .024, .034, 9, 6), ALTIN, { d: 'maden', yer: [s * .176, .562, -.004], don: [0, 0, s * -.5] }); });
  } };
  Z.sedefz = { boya: { kumas: '#1f9fb8', sus: '#ffe4c8', pantolon: '#24528a', deri: '#c07a5a', atki: '#ff8aa0' }, kur: t => {
    gogusluk(t, ['#22a8b4', '#9af0e4'], { kenar: '#fff0dc', d: 'dalga' }); tarak(t, 0, .368, .124, .128, ['#ff7f9a', '#fff0e6'], { k: kGovde, sy: 0, ac: .34, n: 7, pit: -.06 }); t.koy(elips(.030, .030, .026, 11, 8), '#fffaf4', G({ d: 'maden', yer: [0, .374, .158] })); t.koy(elips(.012, .010, .006, 6, 5), '#ffffff', G({ d: 'isik', yer: [-.010, .386, .181], kalin: 0 }));
    omuz(t, s => { for (let i = -2; i < 3; i++) { const a = i * .42; t.koy(elips(.033, .088, .028, 8, 6), ['#ff7f9a', '#fff4ea'], { yer: [s * (.176 + .014 * cos(a)), .532 - .012 * abs(i), sin(a) * .062 - .004], don: [a, 0, s * -(1.0 + .1 * abs(i))], sira: 'XYZ', kalin: 1.8 }); } t.koy(elips(.028, .028, .028, 9, 7), '#fffaf0', { d: 'maden', yer: [s * .116, .566, -.004] }); });
    etekL(t, i => i % 2 ? ['#ffb0a6', '#fff0e4'] : ['#8ff0e4', '#1f9aa8'], { n: 10, y: .340, ac: -.24, f: () => elips(.046, .070, .016, 9, 7).translate(0, -.048, 0) });
  } };
  Z.kristalz = { boya: { kumas: '#5a5a98', sus: '#5fe0ff', pantolon: '#383660', deri: '#5e5670', atki: '#8a5cf0' }, kur: t => {
    const tas = (x, y, z, n) => sert(new THREE.SphereGeometry(1, n || 7, 5).scale(x, y, z)), T1 = ['#6a7090', '#b8c2da'], M1 = ['#1fb0e8', '#d0fbff'], M2 = ['#8a4bf0', '#f2d0ff']; gogusluk(t, ['#565c7c', '#98a2bc'], { kenar: '#474c68', kd: 'duz' });
    t.iki(s => t.koy(tas(.056, .046, .026), T1, G({ yer: [s * .054, .452, .120], don: [0, s * .3, s * -.25] }))); t.koy(tas(.062, .036, .024), ['#626a8a', '#a6b0ca'], G({ yer: [0, .384, .128] })); t.koy(kristal(.032, .100, 6), M1, G({ d: 'kristal', yer: [0, .392, .146], don: [.12, 0, 0] })); t.iki(s => t.koy(kristal(.018, .060, 6), M2, G({ d: 'kristal', yer: [s * .026, .396, .146], don: [.12, 0, s * -.55] })));
    omuz(t, s => { t.koy(tas(.096, .068, .088, 8), T1, { yer: [s * .164, .512, -.004], don: [0, .4, s * -.4] }); [[.180, .550, .018, .034, .165, -.30, .5, 0], [.206, .540, -.036, .026, .125, .45, .95, 1], [.160, .560, -.040, .024, .115, .35, .15, 1], [.212, .530, .046, .022, .095, -.5, 1.1, 0]].forEach(q => t.koy(kristal(q[3], q[4], 6), q[7] ? M2 : M1, { d: 'kristal', yer: [s * q[0], q[1], q[2]], don: [-q[5], 0, s * -q[6]] })); });
    etekL(t, ['#565e7e', '#a4aeca'], { n: 7, y: .325, ac: -.2, f: () => tas(.054, .062, .019, 6).translate(0, -.035, 0) });
    t.iki((s, h) => { const N = q => [kar(s * .193, s * .276, q), kar(.393, .309, q), -.002]; t.koy(boru([N(.1), N(.7)], .049, 2, 7), T1, { k: 'kol_alt_' + h, kalin: 1.8 }); });
  } };
  Z.bulutz = { boya: { kumas: '#ffc4da', sus: '#ffd45a', pantolon: '#8fb8f0', deri: '#e8a45a', atki: '#ffffff' }, kur: t => {
    const B = ['#d4e6ff', '#ffffff'], B2 = ['#ffd4e6', '#ffffff']; gogusluk(t, ['#ffb4d2', '#fff0f6'], { kenar: '#ffffff', kd: 'duz' });
    t.koy(boru([[0, .492, .112], [.090, .505, .078], [.128, .535, 0], [.105, .565, -.075], [0, .578, -.115], [-.105, .565, -.075], [-.128, .535, 0], [-.090, .505, .078]], .044, 26, 8, true), B, { k: 'gogus', kalin: 1.8 });
    pofuduk(t, [[.030, .488, .128, .95], [-.058, .500, .108, 1.15], [.098, .512, .080, 1.2], [-.120, .530, .040, 1], [.136, .548, -.010, 1.05], [-.126, .560, -.045, 1.2], [.090, .584, -.095, 1.2], [-.045, .592, -.122, 1.3]], .046, B, { k: 'gogus', kalin: .5 }); // bulut: tek yumuşak halka, üstünde düzensiz kabarıklar
    omuz(t, (s, h) => pofuduk(t, [[s * .176, .528, -.004, 1.55], [s * .196, .504, .046, 1.05], [s * .200, .502, -.052, 1.1], [s * .158, .572, .022, 1], [s * .232, .516, -.004, 1]], .054, B, { k: 'gogus', kalin: 1.1 }));
    for (const y of [.440, .392]) { t.koy(boru([[-.080, y, .098], [0, y - .006, .138], [.080, y, .098]], .008, 8, 5), ALTIN, G({ d: 'maden', kalin: 1.4 })); t.koy(elips(.024, .024, .013, 11, 7), ALTIN, G({ d: 'maden', yer: [0, y - .006, .142] })); t.koy(elips(.011, .011, .010, 7, 5), '#7fd0ff', G({ d: 'isik', yer: [0, y - .006, .152], kalin: 1 })); }
    t.koy(halkalar([[.356, .126, .120, .002], [.340, .160, .154, .002], [.312, .172, .166, .002], [.286, .160, .154, .002], [.276, .132, .128, .002]], 30, (a, q) => .010 * sin(a * 5) * q), B, { k: kEtek, kalin: 1.8 }); for (let i = 0; i < 8; i++) { const a = i / 8 * T2 + .3, b = 1 + .22 * sin(i * 2.4); t.koy(elips(.046 * b, .036 * b, .030, 9, 7), i % 3 === 1 ? B2 : B, { k: kEtek, yer: [sin(a) * .150, .312 + .010 * cos(i * 1.7), cos(a) * .145], don: [0, a, 0], kalin: .5 }); }
    t.iki((s, h) => pofuduk(t, [[s * .268, .345, -.002, 1], [s * .250, .322, .026, .85], [s * .250, .322, -.030, .85]], .040, B, { k: 'kol_alt_' + h }));
  } };
  Z.ejderz = { boya: { kumas: '#d8402e', sus: '#ffb52e', pantolon: '#5a2038', deri: '#7a2e2e', atki: '#ffb02e' }, kur: t => {
    gogusluk(t, ['#a8142c', '#ff5640'], { d: 'pul' }); for (let i = 0; i < 4; i++) t.koy(elips(.076 - .006 * i, .021, .016, 12, 7), ['#ff8f34', '#ffd68a'], G({ yer: [0, .372 + i * .030, .124], kalin: 1.2 })); // ejder karnı: sıcak altın boğumlar
    t.koy(elips(.027, .027, .018, 11, 8), ['#ff7a1e', '#ffe45c'], G({ d: 'isik', yer: [0, .478, .132], kalin: 1.6 }));
    omuz(t, s => { t.koy(elips(.092, .066, .088, 14, 9), ['#a8182c', '#ff5a3c'], { d: 'pul', yer: [s * .158, .510, -.004], don: [0, 0, s * -.5] }); t.koy(elips(.070, .040, .068, 12, 8), ['#ff7a2e', ALTIN], { d: 'maden', yer: [s * .162, .548, -.004], don: [0, 0, s * -.5] }); for (let i = -1; i < 2; i++) t.koy(boynuz([[0, 0, 0], [s * .022, .050, 0], [s * .062, .092 - abs(i) * .018, 0]], .025, 6), ['#ff9f2e', KREM], { yer: [s * (.182 + .006 * abs(i)), .560 - .008 * abs(i), i * .046 - .004], don: [i * .35, 0, 0] }); });
    etekL(t, (x, y, z, u, v) => v > .80 ? RA.set('#ffc040') : RA.set('#c4203a'), { n: 8, d: 'damar', y: .352, ac: -.24, f: () => yap(-.150, .062, .25, .015, 6) });
    t.iki((s, h) => { const N = q => [kar(s * .193, s * .276, q), kar(.393, .309, q), -.002]; t.koy(boru([N(.08), N(.75)], .048, 2, 10), ['#b0182e', '#ff5a3c'], { d: 'pul', k: 'kol_alt_' + h, kalin: 1.6 }); });
  } };
  Z.safakz = { boya: { kumas: '#2b3196', sus: '#ffe07a', pantolon: '#1e2058', deri: '#d89a3a', atki: '#ffb060' }, kur: t => {
    gogusluk(t, ['#1c2270', '#4450c8'], { d: 'maden' }); t.koy(halkalar([[.364, .1290, .1250, .002], [.352, .1330, .1280, .001], [.340, .1290, .1250, .000]], 26), ALTIN, { d: 'maden', k: kGovde, kalin: 1.6 });
    t.koy(levha(sekil(q => { q.absarc(0, 0, .050, 0, PI, false); q.closePath(); }), .016), ['#ffb03a', '#fff0a0'], G({ d: 'isik', yer: [0, .402, .134], don: [-.06, 0, 0] })); for (let i = 0; i < 5; i++) { const a = (i - 2) * .62; t.koy(yap(i % 2 ? .034 : .046, .012, .05, .010, 4), ['#ffd04a', '#fff3b8'], G({ d: 'isik', yer: [sin(a) * .058, .404 + cos(a) * .058, .138 - .10 * abs(sin(a)) * .3], don: [-.10, 0, -a], kalin: 1.2 })); } t.koy(boru([[-.082, .398, .100], [0, .394, .142], [.082, .398, .100]], .009, 8, 6), ALTIN, G({ d: 'maden', kalin: 1.4 })); // göğüste doğan güneş
    omuz(t, s => { t.koy(elips(.110, .064, .102, 14, 9), ['#ffa81e', '#ffe875'], { d: 'maden', yer: [s * .172, .506, -.004], don: [0, 0, s * -.42] }); t.koy(elips(.090, .054, .084, 13, 8), ['#1c2270', '#5a62e0'], { d: 'yildiz', yer: [s * .180, .540, -.004], don: [0, 0, s * -.42] }); t.koy(boru([[s * .150, .598, .070], [s * .172, .606, -.004], [s * .150, .598, -.078]], .009, 7, 5), ALTIN, { d: 'maden', kalin: 1.4 }); t.koy(yildiz(.044, .018), '#fff2a0', { d: 'isik', yer: [s * .232, .592, -.004], don: [-.2, s * .5, s * -.45] }); });
    etekL(t, (x, y, z, u, v) => v > .80 ? RA.set('#ffce4a') : RA.set('#2c34a4'), { n: 8, d: 'maden', y: .350, ac: -.26, f: () => yap(-.160, .062, .25, .016, 7) });
    t.iki((s, h) => { const N = q => [kar(s * .193, s * .276, q), kar(.393, .309, q), -.002]; t.koy(boru([N(.08), N(.72)], .049, 2, 10), ['#1c2270', '#4a55d0'], { d: 'maden', k: 'kol_alt_' + h, kalin: 1.6 }); t.koy(boru([N(.60), N(.78)], .054, 2, 10), ALTIN, { d: 'maden', k: 'kol_alt_' + h, kalin: 1.4 }); });
  } };

  /* ---------- kayıt ---------- */
  const DIY = { tahtaz: null, sedefz: 'batik', kristalz: 'dagalti', bulutz: 'bulut', ejderz: 'vadi', safakz: 'tepe' }, L = GIYSI.liste, yeni = !!GIYSI.tanim, tanim = (kod, e) => { if (yeni) GIYSI.tanim(kod, e); if (!L[kod]) L[kod] = Object.assign({ kod, nadir: 0, ad: kod }, e); };
  for (const kod in Z) { tanim(kod + '_p', { yuva: 'pelerin', bolum: DIY[kod], zirhin: kod, kur: P[kod] }); tanim(kod, { yuva: 'zirh', pelerin: kod + '_p', bolum: DIY[kod], boya: Z[kod].boya, kur: Z[kod].kur }); }

  /* ---------- ejder kanadı: durunca sırtta pelerin gibi kapanır, koşunca açılır, vurunca ve zıplayınca iyice gerilir ---------- */
  const E3 = new THREE.Euler(), q1 = new THREE.Quaternion(), KAPALI = { x: .06, y: .58, z: YATIK - 1.32 }, ACIK = { x: -.12, y: .24, z: YATIK + .10 };
  function kanatSur(k, dt) {
    const S = k._ejder; if (!S || !S.acik || !(dt > 0)) return; dt = min(dt, .05); S.t += dt;
    if (S.once === undefined) S.once = k.grup.matrixWorld.elements.slice(12, 15);
    const e = k.grup.matrixWorld.elements, dx = e[12] - S.once[0], dz = e[14] - S.once[2]; S.once[0] = e[12]; S.once[2] = e[14]; const olc = Math.hypot(dx, dz) / dt; S.hiz += ((olc < 30 ? olc : 0) - S.hiz) * (1 - Math.exp(-9 * dt));
    const h = max(S.hiz, k.hiz || 0), sal = k.kt || k.c && !k.c.dongu, hedef = max(yum(1.2, 3.6, h) * .88, sal ? 1 : 0); S.v += ((hedef - S.a) * 95 - S.v * 13) * dt; S.a += S.v * dt; const a = S.a, c = .035 * sin(S.t * 2.2) * (1 - a) + .13 * sin(S.t * 9) * max(0, a) * yum(1, 3, h);
    for (let i = 0; i < 2; i++) { const b = S.k[i], s = i ? -1 : 1; if (b) b.quaternion.copy(S.q[i]).multiply(q1.setFromEuler(E3.set(kar(KAPALI.x, ACIK.x, a), s * kar(KAPALI.y, ACIK.y, a), s * (kar(KAPALI.z, ACIK.z, a) + c), 'YXZ'))); }
  }
  const giydir0 = GIYSI.giydir; GIYSI.giydir = function (k, sec) {
    if (!yeni && sec && sec.zirh) { const z = L[sec.zirh.kod || sec.zirh]; if (z && z.pelerin) sec = Object.assign({}, sec, { pelerin: z.pelerin }); }
    const r = giydir0.call(this, k, sec); if (!k || !k.grup) return r; const kod = sec && sec.zirh && (sec.zirh.kod || sec.zirh);
    if (kod === 'ejderz' && !k._ejder) { k._ejder = { a: 0, v: 0, t: 0, hiz: 0, k: null }; const bagla = () => { const D = k._ejder; if (D.k) return true; let ag = null; k.grup.traverse(o => { if (!ag && o.isSkinnedMesh && o.name === 'giysi') ag = o; }); if (!ag) return false; D.k = ['kan_L', 'kan_R'].map(n => ag.skeleton.bones.find(b => b.name === n)); D.q = D.k.map(b => b ? (b.userData.q0 || b.quaternion).clone() : null); return true; };
      const g0 = k.guncelle; k.guncelle = function (dt, x, z) { const s = g0.apply(k, arguments); try { if (k._ejder.acik && bagla()) kanatSur(k, dt); } catch (e) { if (!k._ejder.bozuk) { k._ejder.bozuk = 1; MV.hata(e, 'ejder kanadı'); } } return s; }; }
    if (k._ejder) k._ejder.acik = kod === 'ejderz'; return r;
  };
  window.ZIRH = { kodlar: Object.keys(Z), kanat: { KAPALI, ACIK } };
})();
