/* SEKIL: yumuşak boyalı biçimler, tepe rengi, ortak boya ve mürekkep çizgi. Anlatım: K/HAZIR_dekor.md. Sahibi: dekor. */
(function () {
  'use strict';
  const PI = Math.PI, V = (x, y, z) => new THREE.Vector3(x, y, z), kis = MV.kis, yum = MV.yum, C = r => new THREE.Color(r), f32 = (a, n) => new THREE.Float32BufferAttribute(a, n);
  const TUR = { boya: 0, parlak: 1, isik: 2, tahta: 3, tas: 4, metal: 5, kristal: 6, tuy: 7, pul: 8, kumas: 9, yaprak: 10, duz: 11, goz: 12, kabuk: 13, kar: 14, sirt: 15 };
  function yeni(P, N, U, I) { const g = new THREE.BufferGeometry(); g.setAttribute('position', f32(P, 3)); if (N) g.setAttribute('normal', f32(N, 3)); g.setAttribute('uv', f32(U && U.length ? U : new Float32Array(P.length / 3 * 2), 2)); if (I) g.setIndex(I); if (!N) g.computeVertexNormals(); return g; }
  /* ---------- uzaklık işlevinden yumuşak ağ (yüzey ağları) ---------- */
  function agla(f, k, n) {
    const h = Math.max(k[3] - k[0], k[4] - k[1], k[5] - k[2]) / n, X = Math.ceil((k[3] - k[0]) / h) + 1, Y = Math.ceil((k[4] - k[1]) / h) + 1, Z = Math.ceil((k[5] - k[2]) / h) + 1, D = new Float32Array(X * Y * Z); let i = 0;
    for (let z = 0; z < Z; z++) for (let y = 0; y < Y; y++) for (let x = 0; x < X; x++) D[i++] = f(k[0] + x * h, k[1] + y * h, k[2] + z * h);
    const no = new Int32Array(X * Y * Z).fill(-1), P = [], N = [], I = [], sy = X, sz = X * Y, e = h * .2;
    for (let z = 0; z < Z - 1; z++) for (let y = 0; y < Y - 1; y++) for (let x = 0; x < X - 1; x++) {
      const b = x + y * sy + z * sz; let px = 0, py = 0, pz = 0, s = 0;
      for (let q = 0; q < 12; q++) { const ek = q >> 2, u = q & 1, v = (q >> 1) & 1, ax = ek === 0 ? 0 : u, ay = ek === 1 ? 0 : ek === 0 ? u : v, az = ek === 2 ? 0 : v, j = b + ax + ay * sy + az * sz, a = D[j], c = D[j + (ek === 0 ? 1 : ek === 1 ? sy : sz)]; if ((a < 0) === (c < 0)) continue; const t = a / (a - c); px += ax + (ek === 0 ? t : 0); py += ay + (ek === 1 ? t : 0); pz += az + (ek === 2 ? t : 0); s++; }
      if (!s) continue; px = k[0] + (x + px / s) * h; py = k[1] + (y + py / s) * h; pz = k[2] + (z + pz / s) * h; let gx, gy, gz;
      for (let q = 0; q < 3; q++) { gx = f(px + e, py, pz) - f(px - e, py, pz); gy = f(px, py + e, pz) - f(px, py - e, pz); gz = f(px, py, pz + e) - f(px, py, pz - e); const l = Math.sqrt(gx * gx + gy * gy + gz * gz) || 1; gx /= l; gy /= l; gz /= l; if (q < 2) { const t = kis(f(px, py, pz) / Math.max(l / (2 * e), .3), -h * .6, h * .6); px -= gx * t; py -= gy * t; pz -= gz * t; } }
      no[b] = P.length / 3; P.push(px, py, pz); N.push(gx, gy, gz);
    }
    const u = (m, n) => { const a = P[m * 3] - P[n * 3], b = P[m * 3 + 1] - P[n * 3 + 1], c = P[m * 3 + 2] - P[n * 3 + 2]; return Math.sqrt(a * a + b * b + c * c); }, dort = (a, b, c, d, t) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; if (t) { const q = b; b = d; d = q; } if (u(a, c) < u(b, d)) I.push(a, b, c, a, c, d); else I.push(b, c, d, b, d, a); };
    for (let z = 1; z < Z - 1; z++) for (let y = 1; y < Y - 1; y++) for (let x = 1; x < X - 1; x++) { const i = x + y * sy + z * sz, ic = D[i] < 0; if (ic !== D[i + 1] < 0) dort(no[i - sy - sz], no[i - sz], no[i], no[i - sy], !ic); if (ic !== D[i + sy] < 0) dort(no[i - 1 - sz], no[i - 1], no[i], no[i - sz], !ic); if (ic !== D[i + sz] < 0) dort(no[i - 1 - sy], no[i - sy], no[i], no[i - 1], !ic); }
    return yeni(P, N, null, I);
  }
  const birles = (a, b, k) => { const d = a - b, m = d < 0 ? a : b, h = k - (d < 0 ? -d : d); return h > 0 ? m - h * h / k * .25 : m; };
  /* ---------- hamur: topak ve kapsülleri tek yumuşak bedende eritir; renk ve kemik ağırlığı da yumuşak geçer ----------
     L: [{top:[x,y,z], r:sayı|[rx,ry,rz], don:[x,y,z]} | {kap:[[x,y,z],[x,y,z]], r0, r1} , + renk, kemik:'ad', cift:true (x'te aynalı, kemik adına L/R eklenir), oy:true (oyar), boya:true (yalnız boyar), k (bu topağın erime payı), sert:0..1 (boya kenarı)]
     o: {k:.18 erime, n:20 incelik, gecis:.5 renk geçişi (0 keskin … 1 yumuşak), golge:1 kıvrım gölgesi} */
  function hamur(L, o = {}) {
    const T = [], q = new THREE.Quaternion(), ad = [], kn = a => { let i = ad.indexOf(a); if (i < 0) i = ad.push(a) - 1; return i; };
    L.forEach(p => (p.cift ? [1, -1] : [0]).forEach(s => {
      const m = v => s < 0 ? [-v[0], v[1], v[2]] : v, t = { renk: p.renk ? C(p.renk) : null, kem: p.kemik ? kn(p.kemik + (p.cift && !p.tekKemik ? (s > 0 ? 'L' : 'R') : '')) : -1, oy: p.oy, boya: p.boya, k: p.k || o.k || .18, sert: p.sert ?? .6 };
      if (p.kap) { const a = m(p.kap[0]), b = m(p.kap[1]), r0 = p.r0 ?? p.r, r1 = p.r1 ?? r0, ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], uu = ux * ux + uy * uy + uz * uz || 1e-6, a0 = a[0], a1 = a[1], a2 = a[2]; t.f = (x, y, z) => { const px = x - a0, py = y - a1, pz = z - a2; let t = (px * ux + py * uy + pz * uz) / uu; t = t < 0 ? 0 : t > 1 ? 1 : t; const qx = px - ux * t, qy = py - uy * t, qz = pz - uz * t; return Math.sqrt(qx * qx + qy * qy + qz * qz) - (r0 + (r1 - r0) * t); }; t.b = [0, 1, 2].map(i => [Math.min(a[i] - r0, b[i] - r1), Math.max(a[i] + r0, b[i] + r1)]); }
      else {
        const c = m(p.top || p.boya), r = Array.isArray(p.r) ? p.r : [p.r, p.r, p.r], d = p.don ? [p.don[0], p.don[1] * (s || 1), p.don[2] * (s || 1)] : null; let M = null; if (d) M = new THREE.Matrix4().makeRotationFromQuaternion(q.setFromEuler(new THREE.Euler(...d))).transpose().elements.slice(); const R = Math.max(...r);
        const c0 = c[0], c1 = c[1], c2 = c[2], q0 = r[0], q1 = r[1], q2 = r[2], ic = -Math.min(q0, q1, q2), [m0, m1, m2, , m4, m5, m6, , m8, m9, m10] = M || [], dn = !!M;
        t.f = (x, y, z) => { x -= c0; y -= c1; z -= c2; if (dn) { const a = m0 * x + m4 * y + m8 * z, b = m1 * x + m5 * y + m9 * z; z = m2 * x + m6 * y + m10 * z; x = a; y = b; } const a = x / q0, b = y / q1, e = z / q2, k0 = Math.sqrt(a * a + b * b + e * e); if (k0 < 1e-4) return ic; const u = a / q0, v = b / q1, w = e / q2; return k0 * (k0 - 1) / Math.sqrt(u * u + v * v + w * w); }; const w = d ? [R, R, R] : r; t.b = [0, 1, 2].map(i => [c[i] - w[i], c[i] + w[i]]);
      }
      T.push(t);
    }));
    const D = T.filter(t => !t.oy && !t.boya), O = T.filter(t => t.oy), B = T.filter(t => t.boya); let f = (x, y, z) => { let d = 1e3; for (let i = 0; i < D.length; i++) d = birles(d, D[i].f(x, y, z), D[i].k); for (let i = 0; i < O.length; i++) d = -birles(-d, O[i].f(x, y, z), O[i].k * .6); return d; };
    if (o.f) { const e = f; f = (x, y, z) => o.f(e(x, y, z), x, y, z); } const n = Math.round((o.n || 20) * (MV.pc ? 1.2 : .82)), K = [0, 1, 2, 3, 4, 5].map(i => { const a = i % 3; return i < 3 ? Math.min(...D.map(t => t.b[a][0])) : Math.max(...D.map(t => t.b[a][1])); }), pay = Math.max(K[3] - K[0], K[4] - K[1], K[5] - K[2]) / n * 1.6 + .02; for (let i = 0; i < 3; i++) { K[i] -= pay; K[i + 3] += pay; }
    const g = agla(f, K, n), p = g.attributes.position, N = g.attributes.normal, m = p.count, R = new Float32Array(m * 3), SI = new Uint8Array(m * 4), SW = new Float32Array(m * 4), gc = Math.max(.02, (o.gecis ?? .5) * (o.k || .18)), h = Math.max(.05, (K[4] - K[1]) * .07), gs = o.golge ?? 1, c = C('#fff'), c2 = C('#fff'); let kemVar = ad.length > 0;
    for (let i = 0; i < m; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i), nx = N.getX(i), ny = N.getY(i), nz = N.getZ(i), d = D.map(t => t.f(x, y, z)), en = Math.min(...d); let w = 0, r = 0, gg = 0, b = 0; const A = {};
      for (let j = 0; j < D.length; j++) { const u = Math.exp(-(d[j] - en) / gc), t = D[j]; if (t.renk) { r += t.renk.r * u; gg += t.renk.g * u; b += t.renk.b * u; w += u; } const kw = Math.exp(-(d[j] - en) / ((t.k || .18) * .55)); if (t.kem >= 0) A[t.kem] = Math.max(A[t.kem] || 0, kw); }
      w ? c.setRGB(r / w, gg / w, b / w) : c.setRGB(1, 1, 1);
      for (const t of B) { const e = t.f(x, y, z), s = .012 + .10 * (1 - t.sert); c.lerp(c2.copy(t.renk), 1 - yum(-s, s, e)); }
      if (gs) { const a1 = f(x + nx * h, y + ny * h, z + nz * h) / h, a2 = f(x + nx * h * 2.6, y + ny * h * 2.6, z + nz * h * 2.6) / (h * 2.6), a = kis(1 - gs * (.55 * (1 - kis(a1, 0, 1)) + .75 * (1 - kis(a2, 0, 1))), .42, 1); c.r *= a; c.g *= Math.pow(a, 1.25); c.b *= Math.pow(a, .85); }
      R[i * 3] = c.r; R[i * 3 + 1] = c.g; R[i * 3 + 2] = c.b;
      const s = Object.entries(A).sort((a, b) => b[1] - a[1]).slice(0, 4), tw = s.reduce((a, b) => a + b[1], 0) || 1; s.forEach((e, j) => { SI[i * 4 + j] = +e[0]; SW[i * 4 + j] = e[1] / tw; });
    }
    g.setAttribute('color', new THREE.BufferAttribute(R, 3)); if (kemVar) { g.setAttribute('skinIndex', new THREE.BufferAttribute(SI, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(SW, 4)); g.userData.kemik = ad; } return g;
  }
  /* ---------- tekli biçimler ---------- */
  function supur(n, kes, merkez, ra, rb, o = {}) { // yön boyunca taşınan çerçeve; uçlar yuvarlak kapanır. ra, rb: t → yarı en, yarı kalınlık
    const P = [], U = [], I = [], M = [], T = []; for (let i = 0; i <= n; i++) M.push(merkez(i / n)); for (let i = 0; i <= n; i++) T.push(M[Math.min(n, i + 1)].clone().sub(M[Math.max(0, i - 1)]).normalize());
    let x = o.x ? o.x.clone() : Math.abs(T[0].y) < .9 ? V(0, 1, 0).cross(T[0]) : V(1, 0, 0); let L = 0;
    for (let i = 0; i <= n; i++) { x.addScaledVector(T[i], -x.dot(T[i])).normalize(); const y = T[i].clone().cross(x), a = ra(i / n), b = rb(i / n); if (i) L += M[i].distanceTo(M[i - 1]); for (let j = 0; j <= kes; j++) { const q = j / kes * 2 * PI, cx = Math.cos(q) * a, cy = Math.sin(q) * b; P.push(M[i].x + x.x * cx + y.x * cy, M[i].y + x.y * cx + y.y * cy, M[i].z + x.z * cx + y.z * cy); U.push(o.yap ? Math.cos(q) : j / kes * 2 * PI * (a + b) * .5, o.yap ? i / n : L); } }
    for (let i = 0; i < n; i++) for (let j = 0; j < kes; j++) { const a = i * (kes + 1) + j, b = a + kes + 1; I.push(a, a + 1, b, b, a + 1, b + 1); }
    for (const i of [0, n]) { const t = P.length / 3, q = M[i]; P.push(q.x, q.y, q.z); U.push(0, o.yap ? i / n : L * i / n); for (let j = 0; j < kes; j++) { const a = i * (kes + 1) + j; i ? I.push(t, a, a + 1) : I.push(t, a + 1, a); } }
    const g = yeni(P, null, U, I), N = g.attributes.normal; for (let i = 0; i <= n; i++) { const a = i * (kes + 1), b = a + kes, v = V(N.getX(a) + N.getX(b), N.getY(a) + N.getY(b), N.getZ(a) + N.getZ(b)).normalize(); N.setXYZ(a, v.x, v.y, v.z); N.setXYZ(b, v.x, v.y, v.z); } return g;
  }
  const vk = L => L.map(p => p.isVector3 ? p : V(p[0], p[1], p[2]));
  const SEKIL = window.SEKIL = {
    TUR, agla, hamur, supur, kolay: birles,
    top(r = .5, o = {}) { const s = o.seg || 14, g = new THREE.SphereGeometry(r, s, Math.round(s * .7)); if (o.x || o.y || o.z) { g.scale(o.x || 1, o.y || 1, o.z || 1); } const p = g.attributes.uv; for (let i = 0; i < p.count; i++) p.setXY(i, p.getX(i) * 2 * PI * r, p.getY(i) * PI * r); return g; },
    /* profil: [[yarıçap, y], …] alttan üste; yumuşak döndürülmüş gövde (yarıçap 0 ile kapat) · o.keskin: köşeleri yumuşatma */
    tombul(prof, seg = 16, o = {}) { if (prof[0][1] > prof[prof.length - 1][1] + 1e-4) prof = prof.slice().reverse(); const H = prof.map(p => new THREE.Vector2(Math.max(p[0], 0), p[1])), L = o.keskin ? H : new THREE.SplineCurve(H).getPoints(Math.max(8, (prof.length - 1) * 3)).map(p => (p.x = Math.max(0, p.x), p)), g = new THREE.LatheGeometry(L, seg), u = g.attributes.uv, m = Math.max(...L.map(p => p.x)); for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * 2 * PI * m, g.attributes.position.getY(i)); return g; },
    /* noktalar boyunca yumuşak boru; r1 uçtaki yarıçap; o.r: t→yarıçap; o.yassi: kalınlık oranı */
    boru(L, r0 = .1, r1 = r0, o = {}) { const c = new THREE.CatmullRomCurve3(vk(L), !!o.kapali), n = o.seg || Math.max(5, L.length * 3), uc = o.uc ?? .06, r = t => (o.r ? o.r(t) : r0 + (r1 - r0) * t) * (o.kapali ? 1 : Math.sqrt(Math.max(.02, 1 - Math.pow(1 - Math.min(1, t / uc), 2))) * Math.sqrt(Math.max(.02, 1 - Math.pow(1 - Math.min(1, (1 - t) / uc), 2)))); const s = t => o.kapali ? t : (t < .5 ? .5 * Math.pow(2 * t, 1.15) : 1 - .5 * Math.pow(2 - 2 * t, 1.15)); return supur(n, o.kes || 9, t => c.getPoint(s(t)), t => r(s(t)), t => r(s(t)) * (o.yassi || 1), { x: o.x && V(...o.x) }); },
    /* kökten +y'ye uzar, +z'ye kıvrılır (kivrim radyan) */
    yaprak(en = .3, boy = 1, kivrim = .6, o = {}) { const q = kivrim || 1e-3, w = o.uc || .75; return supur(o.seg || 7, o.kes || 6, t => V(0, boy * Math.sin(q * t) / q, boy * (1 - Math.cos(q * t)) / q), t => en * .5 * Math.pow(Math.sin(PI * Math.pow(.05 + t * .94, w)), .85) + .004, t => (o.kalin || .05) * en * (1.3 - t), { yap: true, x: V(1, 0, 0) }); },
    /* köşeli kristal; tabanı y=0 */
    kristal(r = .3, boy = 1, o = {}) { const n = o.kenar || 6, P = [], U = [], e = o.egik || 0, h = [[r * .72, 0], [r, boy * .62], [0, boy]], a = (i, j) => { const q = j / n * 2 * PI + .3, y = h[i][1]; return [Math.cos(q) * h[i][0] * (1 + .12 * Math.sin(j % n * 2.4)) + e * y * y / boy, y + (i === 1 ? r * .35 * Math.sin(j % n * 1.9) : 0), Math.sin(q) * h[i][0]]; }, uc = (...L) => L.forEach(([i, j]) => { P.push(...a(i, j)); U.push(j / n, h[i][1] / boy); }); for (let j = 0; j < n; j++) { uc([0, j], [1, j], [1, j + 1]); uc([0, j], [1, j + 1], [0, j + 1]); uc([1, j], [2, j], [1, j + 1]); } return yeni(P, null, U); },
    /* yontulmuş yumuşak kaya, merkezli; o: {yassi:.8, n:11, kose:9, yumusak:.18} */
    tas(r = .5, tohum = 1, o = {}) { const R = MV.rasgele(tohum * 97 + 5), D = [], y = o.yassi || .82, k = (o.yumusak || .16) * r; for (let i = 0; i < (o.kose || 9); i++) { const z = 1 - 2 * (i + .5) / (o.kose || 9), a = i * 2.4 + R() * 1.2, q = Math.sqrt(1 - z * z); D.push([Math.cos(a) * q, z, Math.sin(a) * q, r * (.70 + .18 * R())]); }
      const f = (x, w, z) => { w /= y; let d = Math.hypot(x, w, z) - r; for (const n of D) d = -birles(-d, -(x * n[0] + w * n[1] + z * n[2] - n[3]), k); return d * .9; }, b = r * (1.03 + 3.4 / (o.n || 11)), g = agla(f, [-b, -b * y - r * .1, -b, b, b * y + r * .1, b], Math.round((o.n || 11) * (MV.pc ? 1.2 : .85))), p = g.attributes.position, c = new Float32Array(p.count * 3), e = r * .16;
      for (let i = 0; i < p.count; i++) { const x = p.getX(i), w = p.getY(i), z = p.getZ(i), l = (f(x + e, w, z) + f(x - e, w, z) + f(x, w + e, z) + f(x, w - e, z) + f(x, w, z + e) + f(x, w, z - e) - 6 * f(x, w, z)) / e, s = 1 + .30 * yum(.25, .9, l) - .10 * yum(.2, -.1, l); c[i * 3] = s; c[i * 3 + 1] = s; c[i * 3 + 2] = s; } g.setAttribute('ton', new THREE.BufferAttribute(c, 3)); return g; },
    /* tam boylar; kenarları yuvarlak; merkezli. o.bom: yüzler şişkin (0..1) */
    kutu(e = 1, b = 1, d = 1, y = .08, o = {}) { const s = o.seg || 1, g = new THREE.BoxGeometry(2, 2, 2, 2 + s, 2 + s, 2 + s), p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv, B = [e / 2, b / 2, d / 2], S = (2 + s) / 2, r = Math.min(y, B[0], B[1], B[2]); for (let i = 0; i < p.count; i++) { const w = [p.getX(i), p.getY(i), p.getZ(i)], q = [0, 0, 0], nn = [n.getX(i), n.getY(i), n.getZ(i)]; for (let j = 0; j < 3; j++) { const t = w[j] * S, a = Math.abs(t); if (a > S - .01) { q[j] = Math.sign(t); w[j] = q[j] * (B[j] - r); } else w[j] = t / (S - 1) * (B[j] - r); } const l = Math.hypot(...q) || 1, bo = o.bom ? o.bom * Math.min(...B) * .5 : 0; for (let j = 0; j < 3; j++) { let v = w[j] + q[j] / l * r; if (bo && nn[j]) { const a = (j + 1) % 3, c = (j + 2) % 3; v += nn[j] * bo * (1 - (w[a] / B[a]) ** 2) * (1 - (w[c] / B[c]) ** 2); } w[j + 3] = v; } p.setXYZ(i, w[3], w[4], w[5]); n.setXYZ(i, q[0] / l, q[1] / l, q[2] / l); const ek = nn[0] ? 0 : nn[1] ? 1 : 2, uz = o.damar ?? (B[0] >= B[1] && B[0] >= B[2] ? 0 : B[1] >= B[2] ? 1 : 2), v0 = uz === ek ? (uz + 1) % 3 : uz, u0 = 3 - ek - v0; u.setXY(i, w[3 + u0], w[3 + v0]); } return g; },
    /* tabanı y=0, tepesi yuvarlak; o.egri: tepe +z'ye kıvrılır (boynuz, diken, şapka); o.karin: ortası şişkin */
    koni(r = .3, boy = 1, o = {}) { const e = o.egri || 0, k = o.karin || 0, uc = o.uc ?? .08; return supur(o.seg || 7, o.kes || 10, t => V(0, boy * (e ? Math.sin(e * t) / e : t), boy * (e ? (1 - Math.cos(e * t)) / e : 0)), t => r * (1 - t * (1 - uc) + k * Math.sin(PI * t)) * (t > .97 ? .55 : 1), t => r * (o.yassi || 1) * (1 - t * (1 - uc) + k * Math.sin(PI * t)) * (t > .97 ? .55 : 1), { x: V(1, 0, 0) }); },
    halka(R = .5, r = .1, o = {}) { const g = new THREE.TorusGeometry(R, r, o.kes || 8, o.seg || 20, o.yay || 2 * PI), u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getY(i) * 2 * PI * r, u.getX(i) * 2 * PI * R); return g; },
    /* ---------- birleştir ----------
       L: [{g, renk:'#' | ['#alt',…,'#ust'] | (x,y,z,nx,ny,nz,c)=>void, konum, donme, olcek, tur:'boya'|'parlak'|'tahta'…, cizgi:1 (kalınlık katı; 0 yok), sal:0|(x,y,z)=>sayı (rüzgâr), cift:true (x'te aynalı eş)}]; tek geometri de verilir. o: {k0: temel çizgi (3)} */
    birlestir(L, o = {}) {
      if (!Array.isArray(L)) L = [L]; const P = [], N = [], U = [], K = [], S = [], D = [], Q = [], I = [], CI = [], BI = [], BW = [], v = V(), c = C('#fff'), n3 = new THREE.Matrix3(), kem = o.kemik; let agir = false;
      L.forEach(e0 => { const e = e0.isBufferGeometry ? { g: e0 } : e0; (e.cift ? [1, -1] : [1]).forEach(yo => {
        const g = e.g, p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv, gc = g.attributes.color, ton = g.attributes.ton; if (e.cizgi !== 0 && !g.attributes.dn) MV.yumusakN(g); const d = g.attributes.dn;
        const s = e.olcek ?? 1, M = e.M ? e.M.clone() : new THREE.Matrix4().compose(V(...(e.konum || [0, 0, 0])), new THREE.Quaternion().setFromEuler(new THREE.Euler(...(e.donme || [0, 0, 0]))), Array.isArray(s) ? V(...s) : V(s, s, s)); if (yo < 0) M.premultiply(new THREE.Matrix4().makeScale(-1, 1, 1)); n3.getNormalMatrix(M); const det = M.determinant(), ol = Math.cbrt(Math.abs(det)), b = P.length / 3, id = TUR[e.tur || 'boya'] || 0;
        const rf = typeof e.renk === 'function' ? e.renk : null, R = !rf && e.renk ? (Array.isArray(e.renk) ? e.renk : [e.renk]).map(C) : null; g.computeBoundingBox(); const y0 = g.boundingBox.min.y, y1 = g.boundingBox.max.y;
        for (let i = 0; i < p.count; i++) {
          const x = p.getX(i), y = p.getY(i), z = p.getZ(i); v.set(n.getX(i), n.getY(i), n.getZ(i)); if (rf) { c.setRGB(1, 1, 1); rf(x, y, z, v.x, v.y, v.z, c); } else if (R) { const t = (y - y0) / (y1 - y0 || 1) * (R.length - 1), k = Math.min(R.length - 2, Math.floor(t)); R.length < 2 ? c.copy(R[0]) : c.copy(R[k]).lerp(R[k + 1], t - k); } else c.setRGB(1, 1, 1);
          if (gc) { c.r *= gc.getX(i); c.g *= gc.getY(i); c.b *= gc.getZ(i); } if (ton) { const q = ton.getX(i); c.r *= q; c.g *= q; c.b *= q; } K.push(c.r, c.g, c.b); v.applyMatrix3(n3).normalize(); N.push(v.x, v.y, v.z); v.set(x, y, z).applyMatrix4(M); P.push(v.x, v.y, v.z);
          U.push(id * 100 + 50 + (u ? kis(u.getX(i), -49, 49) : 0), e.uy ?? (u ? u.getY(i) : 0)); S.push(typeof e.sal === 'function' ? e.sal(v.x, v.y, v.z) : e.sal || 0); if (d) { v.set(d.getX(i), d.getY(i), d.getZ(i)); const l = v.length() * ol; v.applyMatrix3(n3).normalize().multiplyScalar(l); D.push(v.x, v.y, v.z); } else D.push(0, 0, 0); Q.push((e.cizgi ?? 1) - 1);
          if (kem) { const si = g.attributes.skinIndex, sw = g.attributes.skinWeight; for (let j = 0; j < 4; j++) { if (si) { const a = g.userData.kemik[si.getComponent(i, j)], w = sw.getComponent(i, j); BI.push(w ? kem(a, e, yo) : 0); BW.push(w); } else { BI.push(j ? 0 : kem(null, e, yo)); BW.push(j ? 0 : 1); } } }
        }
        const X = g.index, m = X ? X.count : p.count; for (let i = 0; i < m; i += 3) { const a = b + (X ? X.getX(i) : i), q = b + (X ? X.getX(i + 1) : i + 1), r = b + (X ? X.getX(i + 2) : i + 2); det < 0 ? I.push(a, r, q) : I.push(a, q, r); if (e.cizgi !== 0) det < 0 ? CI.push(a, r, q) : CI.push(a, q, r); }
      }); });
      const g = yeni(P, N, U, I); g.setAttribute('color', f32(K, 3)); g.setAttribute('sal', f32(S, 1)); g.setAttribute('dn', f32(D, 3)); g.setAttribute('ck', f32(Q, 1)); if (kem) { g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(BI, 4)); g.setAttribute('skinWeight', f32(BW, 4)); } g.computeBoundingSphere(); g.computeBoundingBox();
      g.userData.ci = CI; g.userData.sekil = true; return g;
    },
    /* çizgi ağı için aynı tamponları paylaşan geometri (çizgisiz parçalar çıkar, iPad'de sadeleşir) */
    cizgiGeo(g) { if (g.userData.cg) return g.userData.cg; const y = new THREE.BufferGeometry(); for (const k in g.attributes) y.setAttribute(k, g.attributes[k]); y.setIndex(g.userData.ci && g.userData.ci.length < g.index.count ? g.userData.ci : g.index); y.boundingSphere = g.boundingSphere; y.boundingBox = g.boundingBox; return g.userData.cg = MV.sadeGeo(y, .5); },
    /* hazır nesne: Group(boyalı ağ + çizgi). o: {kalin:3, ruzgar, desen, …malzeme} */
    ag(L, o = {}) { const g = L.isBufferGeometry && L.userData.sekil ? L : SEKIL.birlestir(L), G = new THREE.Group(), a = new THREE.Mesh(g, SEKIL.malzeme(o)); G.add(a); G.userData.ag = a; if (o.kalin !== 0) { const k = new THREE.Mesh(SEKIL.cizgiGeo(g), SEKIL.cizgi(o.kalin || 3, o)); k.name = 'kontur'; G.add(k); } return G; }
  };
  /* ---------- ortak boya: uv.x = tür*100+50+u, uv.y = v; renk tepe noktalarında ---------- */
  SEKIL.GLSL = `
    float id=floor(vU.x/100.); vec2 u=vec2(vU.x-id*100.-50.,vU.y); vec3 w0=c, ko=c*vec3(.40,.31,.46);
    float l1=gr(p.xy*2.3+p.z*1.7+7.)*.6+gr(p.zy*4.9+p.x*2.3+3.)*.4, l2=gr(vec2(p.x*7.+p.z*3.,p.y*10.-p.z*6.));
    if(id<.5){ c=mix(c,c*vec3(.86,.81,.90),(1.-smoothstep(.36,.46,l1))*.55); c=mix(c,min(c*1.13+.02,1.),smoothstep(.55,.63,l1)*.55); isl=.22; }
    else if(id<1.5){ c=mix(c,c*vec3(.86,.82,.92),(1.-smoothstep(.34,.48,l1))*.5); c=mix(c,min(c*1.15+.02,1.),smoothstep(.56,.66,l1)*.5); isl=.55; }
    else if(id<2.5){ duz=1.; }
    else if(id<3.5){ float da=gr(vec2(u.x*15.+gr(u*3.)*1.6,u.y*1.7)), db=gr(vec2(u.x*34.,u.y*3.+5.)); c=mix(c,c*vec3(.66,.58,.62),smoothstep(.58,.68,da)*.75); c=mix(c,min(c*1.22+.02,1.),(1.-smoothstep(.26,.36,da))*.6); c*=.93+.12*db; isl=.12; }
    else if(id<4.5){ c=mix(c,c*vec3(.78,.76,.86),(1.-smoothstep(.36,.42,l1))*.7); c=mix(c,min(c*1.2+.02,1.),smoothstep(.58,.63,l1)*.7); c=mix(c,ko*1.3,smoothstep(.83,.87,l2)*.5); isl=.08; }
    else if(id<5.5){ float a=vN.y*.5+.5+(l1-.5)*.25; c=mix(c*vec3(.62,.55,.66),c,smoothstep(.22,.42,a)); c=mix(c,min(c*1.5+.12,1.),smoothstep(.60,.66,a)-smoothstep(.76,.80,a)); isl=.95; }
    else if(id<6.5){ float s=u.x*2.+u.y*1.1+dot(normalize(vN),vec3(.5,.3,.2)); c=mix(c,min(c*1.35+.16,1.),(smoothstep(.42,.45,fract(s))-smoothstep(.62,.65,fract(s)))*.8); c=mix(c,min(c*1.3+.12,1.),smoothstep(.55,1.,u.y)*.7); duz=.42; isl=.6; }
    else if(id<7.5){ vec3 q3=normalize(vNo); vec2 q=vec2(atan(q3.x,q3.z)*2.2+l1*.8,p.y*5.+l1*.7); q.x*=3.2; q.x+=.5*mod(floor(q.y),2.); vec2 h=floor(q), f=fract(q)-vec2(.5,.62); f.x+=(hs(h)-.5)*.3; float e=abs(f.x)*1.5+f.y*.9, v=step(.45,hs(h+4.)); c=mix(c,c*vec3(.74,.68,.76),v*(ks(-.02,e)-ks(.13,e))*step(f.y,.3)*step(abs(f.x),.36)*.75); c=mix(c,min(c*1.12+.02,1.),smoothstep(.52,.66,l1)*.6); isl=.0; }
    else if(id<8.5){ vec3 q3=normalize(vNo); vec2 q=vec2(atan(q3.x,q3.z)*2.6,p.y*5.5); float sr=floor(q.y); q.x+=.5*mod(sr,2.); vec2 f=vec2(fract(q.x)-.5,fract(q.y)); float e=length(vec2(f.x,(f.y-.55)*.95)); c=mix(c,c*vec3(.72,.70,.80),ks(.44,e)*step(f.y,.55)*.8); c=mix(c,min(c*1.2+.03,1.),(1.-ks(.26,length(f-vec2(-.06,.62))))*.45); isl=.5; }
    else if(id<9.5){ c=mix(c,c*vec3(.80,.76,.84),smoothstep(.56,.66,gr(vec2(u.x*5.,u.y*1.4)+l1))*.6); c=mix(c,min(c*1.12+.02,1.),smoothstep(.6,.72,l1)*.6); isl=.05; }
    else if(id<10.5){ c=mix(c*.80,min(c*1.14+.02,1.),smoothstep(.0,.9,u.y)); c=mix(c,c*vec3(.66,.72,.66),(1.-ks(.07,abs(u.x)))*step(u.y,.88)*.8); float ya=abs(fract(u.y*5.-abs(u.x)*1.1)-.5); c=mix(c,c*.84,(1.-ks(.06,ya))*step(abs(u.x),.8)*.7); isl=.12; }
    else if(id<11.5){ isl=.0; }
    else if(id>12.5&&id<13.5){ float da=gr(vec2(u.x*8.+gr(p.xy*2.)*1.5,u.y*1.5)); c=mix(c,ko*1.35,smoothstep(.57,.64,da)*.7); c=mix(c,min(c*1.24+.02,1.),(1.-smoothstep(.28,.36,da))*.65); isl=.0; }
    else if(id>13.5&&id<14.5){ c=mix(c*vec3(.74,.84,1.),c,smoothstep(.36,.50,l1+vN.y*.25)); c=mix(c,vec3(1.),smoothstep(.80,.84,l2)*.6); isl=.35; }
    else if(id>14.5&&id<15.5){ float s=abs(fract(p.y*4.)-.5); c=mix(c,c*vec3(.74,.68,.72),(1.-ks(.09,s))*.7); isl=.3; }`;
  const uT = SEKIL.uT = { value: 0 }, uR = SEKIL.ruzgar = { value: 1 }, uPus = SEKIL.pus = { value: new THREE.Vector4(.6, .7, .8, 0) }; // pus: renk + en çok pay (0 kapalı); sis: uzak 16-34
  if (window.KAYIP && KAYIP.sistem) KAYIP.sistem('sekil', { sira: 5, herKare() { uT.value = (window.ZAMAN ? ZAMAN.gercekT : performance.now() / 1000) % 1000; } });
  const RUZ = SEKIL.RUZ = `#include <begin_vertex>
    { vec3 k=transformed; float gu=1.;
      #ifdef USE_INSTANCING
        k=(instanceMatrix*vec4(transformed,1.)).xyz; gu+=itk;
      #endif
      transformed.x+=sal*(sin(uT*1.3-k.x*.5+k.z*.3)*.62+sin(uT*2.9-k.x*1.3+k.z*.8)*.26)*uR*gu; transformed.z+=sal*sin(uT*2.1+k.x*.8)*.35*uR*gu; }`;
  const FEZA = SEKIL.feza = { value: new THREE.Vector4(0, 0, -1, 0) }; // Feza'nın göğsü (göz uzayı), w=1 açık
  const GEC = v => `if(uFeza.w>.5&&${v}.z>uFeza.z+.7){ vec2 fq=(${v}.xy/${v}.z-uFeza.xy/uFeza.z)*uFeza.z; float fk=1.-smoothstep(.75,1.5,length(fq*vec2(1.,.8))); ivec2 fi=ivec2(gl_FragCoord.xy)&3; float fb=float((fi.x*2+fi.y*7+((fi.x&fi.y)*5))&7)/8.; if(fk*.72>fb+.03) discard; }`;
  const VB = 'uniform float uT,uR; attribute float sal;\n#ifdef USE_INSTANCING\nattribute float itk;\n#endif\n', BEL = {};
  SEKIL.malzeme = (o = {}) => {
    const ozel = o.u || o.yeni, k = [o.desen, o.on, o.bas, o.isl, o.yum, o.ruzgar, o.saydam, o.cift, o.gecirgen].join('|'); if (!ozel && BEL[k]) return BEL[k];
    const m = MV.boya({ isl: o.isl ?? .3, yum: o.yum ?? .10, cift: o.cift, saydam: o.saydam, u: o.u || {}, bas: o.bas, desen: (o.on || '') + SEKIL.GLSL + (o.desen || '') }); m.vertexColors = true; if (o.saydam && typeof o.saydam === 'number') m.opacity = o.saydam;
    if (o.ruzgar) { const es = m.onBeforeCompile, ak = m.customProgramCacheKey(); m.onBeforeCompile = s => { es(s); s.uniforms.uT = uT; s.uniforms.uR = uR; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + VB).replace('#include <begin_vertex>', RUZ); }; m.customProgramCacheKey = () => 'sekR' + ak; }
    if (o.gecirgen) { const es = m.onBeforeCompile, ak = m.customProgramCacheKey(); m.onBeforeCompile = s => { es(s); s.uniforms.uFeza = FEZA; s.fragmentShader = s.fragmentShader.replace('uniform vec3 diffuse;', 'uniform vec3 diffuse; uniform vec4 uFeza;').replace('vec3 c=diffuseColor.rgb;', GEC('vG') + '\nvec3 c=diffuseColor.rgb;'); }; m.customProgramCacheKey = () => 'sekG' + ak; }
    if (!ozel) BEL[k] = m; return m;
  };
  const KB = {};
  /* mürekkep çizgi: tepe renginin koyusu + mor mürekkep */
  SEKIL.cizgi = (kalin = 3, o = {}) => {
    const k = kalin + '|' + !!o.gecirgen + '|' + !!o.ruzgar + '|' + (o.geri ?? ''); if (!o.yeni && !o.saydam && KB[k]) return KB[k]; const m = MV.kontur(kalin, { geri: o.geri }), es = m.onBeforeCompile;
    m.onBeforeCompile = s => { es(s); s.uniforms.uT = uT; s.uniforms.uR = uR; s.vertexShader = s.vertexShader.replace('attribute float ck;', 'attribute float ck; attribute vec3 color; varying vec3 vR;' + (o.ruzgar ? VB : '')).replace('#include <begin_vertex>', (o.ruzgar ? RUZ : '#include <begin_vertex>') + '\nvR=mix(vec3(.024,.0075,.051),color*vec3(.26,.18,.30),.55);'); s.fragmentShader = 'varying vec3 vR;\n' + s.fragmentShader.replace('vec4(diffuse,opacity)', 'vec4(vR,opacity)'); if (o.gecirgen) { s.uniforms.uFeza = FEZA; s.vertexShader = s.vertexShader.replace('varying vec3 vR;', 'varying vec3 vR,vGz;').replace('#include <project_vertex>', '#include <project_vertex>\nvGz=mvPosition.xyz;'); s.fragmentShader = s.fragmentShader.replace('varying vec3 vR;', 'varying vec3 vR,vGz; uniform vec4 uFeza;').replace('void main(){', 'void main(){ ' + GEC('vGz')); } };
    m.customProgramCacheKey = () => 'sekK' + !!o.ruzgar + !!o.gecirgen; if (o.saydam) { m.transparent = true; m.opacity = typeof o.saydam === 'number' ? o.saydam : 1; } if (!o.yeni && !o.saydam) KB[k] = m; return m;
  };
})();
