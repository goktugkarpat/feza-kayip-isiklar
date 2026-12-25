/* Pırıl: mor bebek ejderha; boynunda ışıklı büyü kolyesi. Model: ../model/piril.js (giysisiz; üretim gecici/dostlar/sade.js).
   Yalnız TARİF: gövde/kol/bacak hareketini iskelet.js yapar; burada yüz, kapaklar, kulak, kuyruk, kanat var. DOST = yol arkadaşlarının ortak işleri (giysi örme dahil). Hareketler: hareket_dost.js. Sahibi: dostlar. */
(function () {
  'use strict';
  const PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, exp = Math.exp, kis = MV.kis, kar = MV.kar, yum = MV.yum, V = (x, y, z) => new THREE.Vector3(x, y, z), YON = ['L', 'R'];
  const X = V(1, 0, 0), Y = V(0, 1, 0), Z = V(0, 0, 1), e0 = new THREE.Euler(), q0 = new THREE.Quaternion(), q1 = new THREE.Quaternion(), v0 = V(), v1 = V();
  function yay(s, h, f, z, dt) { // tam çözümlü yay: her dt'de kararlı
    const w = 2 * PI * f, k = w * Math.sqrt(1 - z * z), e = exp(-z * w * dt), c = cos(k * dt), q = sin(k * dt) / k, x = s.x - h, v = s.v; s.x = h + e * (x * c + (v + z * w * x) * q); s.v = e * (v * c - (z * w * v + w * w * x) * q); return s.x;
  }
  /* ---------- Pırıl ile Bilbo'nun ortak işleri ---------- */
  const DOST = window.DOST = {
    yay,
    /* ---------- giysi ve donanım: tek deri ağı + tek çizgi ----------
       parça(geo, renk, kemik | (x,y,z)=>[[kemik,ağırlık],…], desen). Desen: 0 kumaş (altta altın şerit) 1 deri 2 ağaç 3 maden 4 ışık 5 alev 6 önlüklü etek 7 kürk 8 mücevher 9 düz kumaş. uv = (çevre, boy) */
    uZ: { value: 0 },
    parca(g, renk, kemik, desen) { return { g: g.index ? g : THREE.BufferGeometryUtils ? THREE.BufferGeometryUtils.mergeVertices(g) : g, renk: new THREE.Color(renk), kemik, desen: desen || 0 }; },
    /* gövde yüzeyi: verilen kemiklerin derisini dikey eksenden ışınla ölçer → R(y, açı) (açı 0 ön, + karakterin solu) */
    yuzey(deri, adlar, y0, y1, zc) {
      const g = deri.geometry, P = g.attributes.position, I = g.index.array, si = g.attributes.skinIndex, sw = g.attributes.skinWeight, nm = deri.skeleton.bones.map(b => b.name), n = 14, m = 32, T = new Float32Array(n * m).fill(-1), izin = i => { let j = 0; for (let q = 1; q < 4; q++) if (sw.getComponent(i, q) > sw.getComponent(i, j)) j = q; return adlar.includes(nm[si.getComponent(i, j)]); };
      const adim = 2 * PI / m; for (let i = 0; i < I.length; i += 3) { if (!izin(I[i]) || !izin(I[i + 1]) || !izin(I[i + 2])) continue; // üçgenin noktalarını sıkça örnekle: her ölçüm kutusunun en uzağı
        for (let a = 0; a <= 4; a++) for (let b = 0; a + b <= 4; b++) { const c = 4 - a - b, x = (P.getX(I[i]) * a + P.getX(I[i + 1]) * b + P.getX(I[i + 2]) * c) / 4, y = (P.getY(I[i]) * a + P.getY(I[i + 1]) * b + P.getY(I[i + 2]) * c) / 4, z = (P.getZ(I[i]) * a + P.getZ(I[i + 1]) * b + P.getZ(I[i + 2]) * c) / 4 - zc, r = Math.round((y - y0) / (y1 - y0) * (n - 1)); if (r < 0 || r >= n) continue; const k = ((Math.round(Math.atan2(x, z) / adim) % m) + m) % m, q = r * m + k; T[q] = Math.max(T[q], Math.hypot(x, z)); } }
      for (let r = 0; r < n; r++) for (let k = 0; k < m; k++) if (T[r * m + k] < 0) { let t = 0, w = 0; for (let d = 1; d < m / 2 && w < 2; d++) for (const s of [-1, 1]) { const v = T[r * m + (k + s * d + m) % m]; if (v > 0) { t += v / d; w += 1 / d; } } T[r * m + k] = w ? t / w : .08; }
      for (let q = 0; q < 2; q++) { const U = T.slice(); for (let r = 0; r < n; r++) for (let k = 0; k < m; k++) T[r * m + k] = .4 * U[r * m + k] + .15 * (U[r * m + (k + 1) % m] + U[r * m + (k + m - 1) % m]) + .15 * (U[Math.min(n - 1, r + 1) * m + k] + U[Math.max(0, r - 1) * m + k]); }
      return (y, a) => { const r = kis((y - y0) / (y1 - y0), 0, 1) * (n - 1), r0 = Math.min(n - 2, r | 0), f = r - r0, k = (((a / adim) % m) + m) % m, k0 = k | 0, e = k - k0, o = (i, j) => T[i * m + j % m]; return kar(kar(o(r0, k0), o(r0, k0 + 1), e), kar(o(r0 + 1, k0), o(r0 + 1, k0 + 1), e), f); };
    },
    /* kapalı ince kumaş: f(u, v) → [x, y, z] (u çevre 0..1, v 0 alt..1 üst). halka: u çevrede kapanır */
    ortu(f, nu, nv, kalin, halka) {
      const P = [], U = [], I = [], w = nu + 1, a = V(), b = V(), c = V(), nk = (u, v) => { const e = .01; a.fromArray(f(u, v)); b.fromArray(f(u + e, v)).sub(a); c.fromArray(f(u, v > .5 ? v - e : v + e)).sub(a); if (v > .5) c.negate(); return b.cross(c).normalize(); };
      for (const s of [1, 0]) for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const u = i / nu, v = j / nv, n = nk(u, v), q = f(u, v), k = s ? kalin : 0; P.push(q[0] + n.x * k, q[1] + n.y * k, q[2] + n.z * k); U.push(u, v); }
      const N = w * (nv + 1), yz = (p, q, r, t) => I.push(p, q, r, p, r, t); for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const p = j * w + i; yz(p, p + 1, p + w + 1, p + w); yz(N + p, N + p + w, N + p + w + 1, N + p + 1); }
      for (let i = 0; i < nu; i++) { yz(N + i, N + i + 1, i + 1, i); const t = nv * w + i; yz(t, t + 1, N + t + 1, N + t); } if (!halka) for (let j = 0; j < nv; j++) { const p = j * w, q = p + nu; yz(N + p + w, N + p, p, p + w); yz(q, N + q, N + q + w, q + w); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return g;
    },
    DESEN: `float ds=floor(vU.x+.0005); float u=clamp((vU.x-ds)/.98,0.,1.), v=vU.y; vec3 AL=R(255.,200.,70.), ALK=R(196.,120.,34.); isl=0.;
      if(ds<.5||ds>8.5||(ds>5.5&&ds<6.5)){ vec3 ko=c*vec3(.55,.45,.62); float n=gr(vec2(u*34.,v*3.+u*4.)), n2=gr(p.xy*36.+p.z*20.); c=mix(c,ko,smoothstep(.50,.82,n)*.60); c=mix(c,min(c*1.25+.03,1.),smoothstep(.36,.12,n)*.45); c=mix(c,ko,smoothstep(.6,.85,n2)*.20);
        if(ds>5.5&&ds<6.5){ float a=abs(u-.5)*2.; float k=ks(.31+.07*(1.-v),a); vec3 kr=mix(R(255.,246.,226.),R(226.,206.,204.),smoothstep(.45,.8,n)); // önlük
          float g=1.-ks(.30,length(vec2((fract(u*17.+.0)-.5)*1.,(fract(v*5.)-.5)))); vec2 q=vec2((u-.5)*9.,(v-.52)*2.6); q.y-=abs(q.x)*.75; float kp=1.-ks(.50,length(q)); kr=mix(kr,R(244.,104.,136.),kp); kr=mix(kr,R(255.,196.,206.),1.-ks(.12,length(q-vec2(-.18,.16)))); 
          kr=mix(kr,R(98.,176.,112.),(1.-ks(.035,abs(v-.16-.03*sin(u*90.))))); kr=mix(kr,AL,(1.-ks(.30,length(vec2(fract(u*14.3)-.5,(v-.16)*6.)))));
          c=mix(kr,c,k); c=mix(c,AL,(1.-ks(.022,abs(a-(.31+.07*(1.-v)))))); }
        if(ds<8.5){ float s=ks(.085,v); c=mix(mix(AL,ALK,smoothstep(.4,.7,gr(vec2(u*60.,3.)))*.6),c,s); c=mix(c,R(70.,30.,60.),(1.-ks(.010,abs(v-.095)))*.8); } }
      else if(ds<1.5){ float n=gr(p.xy*60.+p.z*44.); c=mix(c,c*vec3(.52,.42,.48),smoothstep(.45,.8,n)*.45); c=mix(c,min(c*1.35+.02,1.),smoothstep(.34,.12,n)*.4); isl=.18; }
      else if(ds<2.5){ float n=gr(vec2(u*7.+sin(v*9.)*.5,v*7.)); float l=abs(fract(n*4.)-.5); c=mix(c*vec3(.60,.50,.52),c,ks(.12,l)); c=mix(c,min(c*1.3,1.),smoothstep(.6,.9,gr(vec2(u*5.,v*18.)))*.5); }
      else if(ds<3.5){ float n=gr(p.xy*30.+p.z*22.); c=mix(c,c*vec3(.66,.52,.46),smoothstep(.55,.85,n)*.45); isl=.75; }
      else if(ds<4.5){ float n=.5+.5*sin(uZ*3.2+p.y*20.); c=mix(c,min(c*1.25+.12,1.),n*.6); duz=.9; vec3 g=normalize(-vG); c=mix(c,vec3(1.,1.,.96),smoothstep(.62,1.,dot(normalize(vN),g))*.75); }
      else if(ds<5.5){ float t=gr(vec2(u*8.+uZ*.4,v*3.2-uZ*3.4)), q=v+(t-.5)*.55; c=mix(R(255.,250.,190.),R(255.,200.,50.),smoothstep(.10,.38,q)); c=mix(c,R(255.,122.,30.),smoothstep(.42,.66,q)); c=mix(c,R(236.,62.,40.),smoothstep(.76,1.,q)); duz=1.; }
      else if(ds<7.5){ float n=gr(vec2(u*70.,v*8.)+p.y*30.), n2=gr(p.xy*70.+p.z*50.); c=mix(c*vec3(.55,.44,.46),c,smoothstep(.25,.6,n)); c=mix(c,min(c*1.35+.04,1.),smoothstep(.55,.85,n2)*.55); }
      else { vec3 g=normalize(-vG); float f=dot(normalize(vN),g); c=mix(c*.55,c,smoothstep(.1,.6,f)); c=mix(c,min(c*1.6+.25,1.),smoothstep(.75,.98,f)*.6); isl=1.; duz=.25; }`,
    /* ek kemikler: [ad, ata, [x,y,z]] model uzayında; dinlenme yönü düz. Sonra k.egik(ad, yaw, pit, rol) ile oynar */
    giydir(kok, deri, L, ekKemik, kalin) {
      kok.updateWorldMatrix(true, true); const S = deri.skeleton, B = S.bones.slice(), T = S.boneInverses.map(m => m.clone()), bul = {}, M = new THREE.Matrix4(); B.forEach(b => bul[b.name] = b); const kokT = new THREE.Matrix4().copy(kok.matrixWorld).invert();
      for (const [ad, ata, yer] of ekKemik || []) { const b = new THREE.Bone(); b.name = ad; const u = bul[ata]; M.copy(u.matrixWorld).invert().multiply(kok.matrixWorld).multiply(new THREE.Matrix4().makeTranslation(yer[0], yer[1], yer[2])); M.decompose(b.position, b.quaternion, b.scale); u.add(b); b.updateWorldMatrix(false, false); bul[ad] = b; B.push(b); T.push(new THREE.Matrix4().copy(b.matrixWorld).invert()); }
      const no = {}; B.forEach((b, i) => no[b.name] = i); const P = [], N = [], D = [], U = [], R = [], SI = [], SW = [], I = [], CK = [], c = new THREE.Color();
      for (const { g, renk, kemik, desen } of L) { if (!g.attributes.normal) g.computeVertexNormals(); MV.yumusakN(g); const p = g.attributes.position, n = g.attributes.normal, d = g.attributes.dn, u = g.attributes.uv, o = P.length / 3; for (let i = 0; i < p.count; i++) { P.push(p.getX(i), p.getY(i), p.getZ(i)); N.push(n.getX(i), n.getY(i), n.getZ(i)); D.push(d.getX(i), d.getY(i), d.getZ(i)); U.push(desen + (u ? kis(u.getX(i), 0, 1) : 0) * .98, u ? u.getY(i) : .5); R.push(renk.r, renk.g, renk.b); CK.push(0); const w = typeof kemik === 'string' ? [[kemik, 1]] : kemik(p.getX(i), p.getY(i), p.getZ(i)); let t = 0; for (const q of w) t += q[1]; for (let j = 0; j < 4; j++) { SI.push(w[j] ? no[w[j][0]] : 0); SW.push(w[j] ? w[j][1] / t : 0); } }
        for (let i = 0; i < g.index.count; i++) I.push(o + g.index.getX(i)); }
      const G = new THREE.BufferGeometry(), F = (ad, a, n) => G.setAttribute(ad, new THREE.Float32BufferAttribute(a, n)); F('position', P, 3); F('normal', N, 3); F('dn', D, 3); F('uv', U, 2); F('color', R, 3); F('skinWeight', SW, 4); G.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(SI, 4)); G.setIndex(I);
      const m = DOST._m || (DOST._m = MV.boya({ isl: 0, yum: .10, u: { uZ: DOST.uZ }, desen: DOST.DESEN })); m.vertexColors = true; const a = new THREE.SkinnedMesh(G, m); a.name = 'donanim'; a.frustumCulled = false; deri.parent.add(a); a.bind(new THREE.Skeleton(B, T), deri.bindMatrix); MV.konturEkle(a, kalin || 2.2, { geri: .05 }).frustumCulled = false; return a;
    },
    /* yardımcı biçimler (model uzayında) */
    bicim: {
      yer(g, x, y, z, rx, ry, rz, s) { const m = new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx || 0, ry || 0, rz || 0)), Array.isArray(s) ? V(s[0], s[1], s[2]) : V(s || 1, s || 1, s || 1)); return g.applyMatrix4(m); },
      kure: (r, a, b, t0, t1) => new THREE.SphereGeometry(r, Math.round((a || 12) * .8), Math.max(3, Math.round((b || 8) * .7)), 0, 2 * PI, t0 || 0, t1 || PI), halka: (R, r, a, b) => new THREE.TorusGeometry(R, r, b || 5, Math.round((a || 24) * .8)), torna: (L, n) => new THREE.LatheGeometry(L.map(q => new THREE.Vector2(q[0], q[1])), Math.round((n || 14) * .8)),
      yildiz(r, k, uc) { const s = new THREE.Shape(), n = uc || 5; for (let i = 0; i < n * 2; i++) { const a = i * PI / n, q = i % 2 ? r * .52 : r; i ? s.lineTo(sin(a) * q, cos(a) * q) : s.moveTo(0, q); } s.closePath(); return new THREE.ExtrudeGeometry(s, { depth: k, bevelEnabled: true, bevelThickness: r * .14, bevelSize: r * .12, bevelSegments: 1 }).translate(0, 0, -k / 2); },
      /* a→b arası boru: [[t, yarıçap], …] */
      boru(a, b, L, n) { const d = V().subVectors(b, a), u = d.length(), g = new THREE.LatheGeometry(L.map(q => new THREE.Vector2(q[1], q[0] * u)), Math.max(6, Math.round((n || 12) * .75))); return g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize())).translate(a.x, a.y, a.z); }
    },
    /* mürekkep çizgisi. geri itme ayaklara doğru azalır: çizgi çimin altında kalıp kesilmesin */
    konturAg(n, kalin, geri, geo) {
      const kn = MV.konturEkle(n, kalin, { geri }), m = kn.material, once = m.onBeforeCompile; kn.geometry = MV.sadeGeo(geo); kn.frustumCulled = false;
      m.onBeforeCompile = function (q, r) { once.call(m, q, r); q.vertexShader = q.vertexShader.replace('mvPosition.z-ge*boy', 'mvPosition.z-ge*boy*mix(.05,1.,smoothstep(.10,.50,position.y))'); }; m.customProgramCacheKey = () => 'kontur2dost'; return kn;
    },
    kemikler(k) { // karakterin kendi kopyasındaki kemikler, dinlenme yerleri ve deri ağı
      const D = { B: {}, P0: {}, S: {}, ox: 0, oy: 0, oz: 0, vx: 0, vy: 0, vz: 0, ax: 0, ay: 0, az: 0, ilk: 1, faz: 6 * Math.random(), sal: 0 };
      k.grup.traverse(n => { if (n.isSkinnedMesh && n.morphTargetInfluences && !D.deri && n.name !== 'kontur') D.deri = n; if (n.name && !n.isMesh && !D.B[n.name]) { D.B[n.name] = n; D.P0[n.name] = n.position.clone(); } }); return D;
    },
    s(D, ad, h, f, z, dt) { const s = D.S[ad] || (D.S[ad] = { x: h, v: 0 }); yay(s, h, f, z, dt); return s; },
    koy(D, ad, a, b, c) { const n = D.B[ad]; if (n) n.quaternion.setFromEuler(e0.set(a, b, c)); },
    /* kendi yönünde ivme (gecikmeli sallantılar bununla yaşar) */
    ivme(D, k, dt) {
      const g = k.grup.position, y = k.grup.rotation.y, gy = g.y + (k.kalca ? k.kalca.y * k.olcek : 0); if (D.ilk) { D.ox = g.x; D.oy = gy; D.oz = g.z; D.yy = y; D.dy = 0; D.ilk = 0; } let vx = (g.x - D.ox) / dt, vy = (gy - D.oy) / dt, vz = (g.z - D.oz) / dt; if (abs(vx) + abs(vy) + abs(vz) > 60) vx = vy = vz = 0; D.ox = g.x; D.oy = gy; D.oz = g.z;
      const a = 1 - exp(-14 * dt), px = D.vx, py = D.vy, pz = D.vz; D.vx += (vx - px) * a; D.vy += (vy - py) * a; D.vz += (vz - pz) * a; const ix = kis((D.vx - px) / dt, -40, 40), iy = kis((D.vy - py) / dt, -40, 40), iz = kis((D.vz - pz) / dt, -40, 40), c = cos(y), s = sin(y); D.ax += (ix * c - iz * s - D.ax) * a; D.az += (ix * s + iz * c - D.az) * a; D.ay += (iy - D.ay) * a;
      let dy = y - D.yy; D.yy = y; dy = Math.atan2(sin(dy), cos(dy)) / dt; D.dy += (kis(dy, -14, 14) - D.dy) * a; D.hiz = k.hiz || 0;
    },
  };

  /* ---------- Pırıl ---------- */
  const KU = V(.90, .06, -.42).normalize(), KV_ = V(0, 1, -.16), KV = KV_.addScaledVector(KU, -KV_.dot(KU)).normalize(), KN = V(0, 0, 0).crossVectors(KU, KV).normalize(); if (KN.z < 0) KN.negate();
  const GOZ = V(.40, .03, .90).normalize(), GE = V(0, 0, 0).crossVectors(V(0, 1, 0), GOZ).normalize(), GR = .096;
  /* güneşli yanda leylak kenar ışığı; göz kapanınca göz çukurundaki mürekkep halkası deriye karışır */
  const DERI = `vec3 q=vec3(abs(p.x),p.yz)-vec3(.112,.637,.128); float hal=1.-smoothstep(1.15,1.42,length(q)/.096); float isk=dot(c,vec3(.33)), koyu=1.-smoothstep(.02,.16,isk);
    c=mix(c,R(172.,124.,248.),hal*uKap); koyu*=1.-hal*uKap; duz=max(duz,hal*uKap*.92); vec3 nn=normalize(vN), gg=normalize(-vG); float ke=smoothstep(.52,.80,1.-abs(dot(nn,gg)))*smoothstep(.05,.55,dot(nn,vec3(-.55,.80,.15)));
    c+=(vec3(.20,.16,.24)+c*.35)*ke*(1.-koyu)*.75;`;
  /* kapalı göz çizgisi: uçları incelen kalın yay. gul: ⌒ (gülen göz), değilse ‿ (kırpma) */
  function yayGeo(gul, yan) {
    const G = V(GOZ.x * yan, GOZ.y, GOZ.z), U = V(0, 0, 0).crossVectors(V(0, 1, 0), G).normalize(), Y_ = V(0, 0, 0).crossVectors(G, U), P = [], N = [], I = [], n = 20, R0 = GR * 1.10, nk = (a, b, r) => V(0, 0, 0).addScaledVector(U, sin(a) * cos(b)).addScaledVector(Y_, sin(b)).addScaledVector(G, cos(a) * cos(b)).multiplyScalar(r);
    for (let i = 0; i <= n; i++) { const t = i / n * 2 - 1, a = t * .80, b = gul ? .20 - .46 * t * t : -.44 + .34 * t * t, k = .098 * Math.pow(Math.max(0, 1 - Math.pow(abs(t), 3.2)), .55) + .004; for (const s of [-1, 0, 1]) { const v = nk(a, b + s * k * .72, R0 + (s ? 0 : .004)); P.push(v.x, v.y, v.z); N.push(G.x, G.y, G.z); } if (i) for (let j = 0; j < 2; j++) { const q = i * 3 + j, o = q - 3; I.push(o, q, q + 1, o, q + 1, o + 1); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setIndex(I); return g;
  }
  let yayG;
  async function hazirla(gl) {
    const kok = gl.scene, ag = [], B = {}; kok.traverse(n => { if (n.isMesh) ag.push(n); else if (n.name) B[n.name] = n; });
    for (const n of ag) {
      const goz = /goz/.test(n.name), eski = n.material, m = eski.map; m.anisotropy = 8; n.frustumCulled = false; eski.dispose();
      if (goz) { n.material = MV.boya({ map: m, isl: 0, yum: .3, desen: 'duz=.78;' }); MV.konturEkle(n, 1.5, { geri: .3 }).frustumCulled = false; continue; }
      n.material = MV.boya({ map: m, isl: 0, yum: .13, u: { uKap: { value: 0 } }, desen: DERI });
      n.userData.kendiU = () => ({ uKap: { value: 0 } }); // giriş ekranındaki ve maçtaki Pırıl ayrı ayrı göz kırpar
      const G = n.geometry, w = G.attributes._k; if (w) { const a = new Float32Array(w.count); for (let i = 0; i < a.length; i++) a[i] = w.getX(i) - 1; MV.yumusakN(G); G.setAttribute('ck', new THREE.BufferAttribute(a, 1)); G.deleteAttribute('_k'); }
      const ck = G.attributes.ck, I0 = G.index.array, IK = []; for (let i = 0; i < I0.length; i += 3) if (!ck || ck.getX(I0[i]) > -.99) IK.push(I0[i], I0[i + 1], I0[i + 2]);
      const G2 = new THREE.BufferGeometry(); for (const a in G.attributes) G2.setAttribute(a, G.attributes[a]); G2.morphAttributes = G.morphAttributes; G2.morphTargetsRelative = G.morphTargetsRelative; G2.setIndex(IK); DOST.konturAg(n, 2.5, .22, G2); await MV.nefes();
    }
    { const d = ag.find(n => n.isSkinnedMesh), b = DOST.bicim, zc = -.035, yz = DOST.yuzey(d, ['govde', 'gogus', 'boyun'], .20, .40, zc), L = [], N = 40, P_ = []; // boyuna oturan ip, altın boncuklar, ışıklı yıldız
      const f = (a, e) => { const y = .372 - .085 * Math.pow(Math.max(0, cos(a)), 2), r = yz(y, a) + (e || .006); return V(sin(a) * r, y, zc + cos(a) * r); }; for (let i = 0; i < N; i++) P_.push(f(i / N * 2 * PI));
      L.push(DOST.parca(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P_, true), 48, .0085, 6, true), '#ffcf52', 'gogus', 3)); for (const a of [-.95, -.62, .62, .95]) { const q = f(a, .012); L.push(DOST.parca(b.yer(b.kure(.017, 10, 7), q.x, q.y, q.z), a * a > .5 ? '#4fe0d2' : '#ff7fb2', 'gogus', 8)); }
      const q = f(0, .022); L.push(DOST.parca(b.yer(b.halka(.047, .010, 22), q.x, q.y - .030, q.z, -.25), '#ffcf52', 'gogus', 3), DOST.parca(b.yer(b.kure(.040, 14, 10), q.x, q.y - .030, q.z, 0, 0, 0, [1, 1, .55]), '#5fe9ff', 'gogus', 4), DOST.parca(b.yer(b.yildiz(.024, .010), q.x, q.y - .032, q.z + .022, -.25), '#fff3b0', 'gogus', 4));
      DOST.giydir(kok, d, L, [], 2); }
    yayG = yayG || [[yayGeo(1, 1), yayGeo(1, -1)], [yayGeo(0, 1), yayGeo(0, -1)]]; const yayM = new THREE.MeshBasicMaterial({ color: MV.MUREKKEP, side: THREE.DoubleSide });
    YON.forEach((y, i) => { const m = new THREE.Mesh(yayG[0][i], yayM); m.name = 'gozyay_' + y; m.frustumCulled = false; m.visible = false; m.position.copy(B['goz_' + y].position); B.kafa.add(m); B['kanat1_' + y].scale.setScalar(1.16); });
    return { kok };
  }
  function eks(b, m, a1, w1, a2, w2) { v1.set(a1.x, a1.y * m, a1.z * m); b.quaternion.setFromAxisAngle(v1, w1 * m); v1.set(a2.x, a2.y * m, a2.z * m); q1.setFromAxisAngle(v1, w2 * m); b.quaternion.multiply(q1); }
  const veri = k => { let D = k._dost; if (!D || !D.deri) { D = k._dost = DOST.kemikler(k); YON.forEach(y => D['yay' + y] = k.grup.getObjectByName('gozyay_' + y)); } return D; };

  function yuz(k, h, t) {
    const D = veri(k), B = D.B, P0 = D.P0; if (!D.deri) return; const dt = kis(t - (D.yt || 0), .001, .05); D.yt = t; const s = (a, v, f, z) => DOST.s(D, a, v, f, z, dt).x;
    /* göz ya açık ya kapalıdır: bıkkın yarım göz yok; çok mutluyken altta gülen göz (⌒) */
    const kirp = h.kirp > .45, guler = h.gul > .92 && h.sas < .3 && h.yanak > .55, us = kis(s('ust', kirp ? 1 : -.10, 15, .9), -.14, 1), al = kis(s('alt', guler ? 1 : .14 * kis(h.gul, 0, 1), 11, .9), 0, 1);
    const kA = -58 + 86 * al, kU = Math.max(52 - 82 * us, kA - 5), a1 = (52 - (al > .8 ? kar(kU, kA - 4, yum(.8, .9, al)) : kU)) * PI / 180, a2 = (kA + 58) * PI / 180;
    const gx = kis(s('gx', h.gzx * .34, 9, .9), -.42, .42), gy = kis(s('gy', -h.gzy * .28, 9, .9), -.34, .34), kp = yum(.62, .90, Math.max(us, al)), mut = al > us ? 0 : 1; k.u.uKap.value = kp;
    for (let i = 0; i < 2; i++) { const y = YON[i], m = i ? -1 : 1; v0.set(GE.x, m * GE.y, m * GE.z); B['kapak_' + y].quaternion.setFromAxisAngle(v0, a1 + gy * .25 * (1 - us)); B['kapaka_' + y].quaternion.setFromAxisAngle(v0, -a2); DOST.koy(D, 'goz_' + y, gy, gx, 0); const c = D['yay' + y]; if (c) { c.visible = kp > .35; if (c.visible) { c.geometry = yayG[mut][i]; c.scale.setScalar(kar(.985, 1, kp)); } } }
    const ks = s('kas', h.kas, 6, .6), ky = kis(ks, -1, 1.2) * .018 - .012 * kis(us, 0, 1), kz = s('kasz', ks < -.2 ? ks * .45 : h.gul < -.3 ? .3 : 0, 6, .7); for (let i = 0; i < 2; i++) { const b = B['kas_' + YON[i]]; b.position.y = P0['kas_' + YON[i]].y + ky; DOST.koy(D, 'kas_' + YON[i], 0, 0, (i ? -1 : 1) * kz * .8); }
    const cn = kis(s('cene', Math.max(h.cene * .46, .13 * kis(h.gul * 2.2, 0, 1)), 7, .6), 0, .48), da = yum(0, .16, cn); DOST.koy(D, 'cene', cn - 14 * PI / 180, 0, 0); if (B.dil) { DOST.koy(D, 'dil', -.05 * da, 0, 0); B.dil.position.z = P0.dil.z + .014 * da - .05 * (1 - da); B.dil.scale.setScalar(.35 + .65 * da); }
    const M = D.deri.morphTargetDictionary, O = D.deri.morphTargetInfluences; O[M.kirp] = kis(us * .6 + al * .7, 0, 1); O[M.gulus] = kis(s('gul', h.gul, 5, .8), 0, 1.1); O[M.saskin] = kis(s('sas', h.sas, 6, .7), 0, 1); O[M.yanak] = kis(s('yan', h.yanak, 5, .7), 0, 1.1);
  }
  function ek(k, h, dt, t) {
    const D = veri(k), B = D.B; if (!D.deri || !(dt > 0)) return; dt = Math.min(dt, .05); DOST.ivme(D, k, dt); const hz = kis(D.hiz / 5, 0, 1.2);
    /* kuyruk: dalga gövdeden uca gecikir; dönüşte savrulur */
    D.faz += dt * (2.2 + 7 * hz + 6 * (h.kuyruk || 0)); const ky = DOST.s(D, 'kyy', (.22 + .16 * hz + .30 * (h.kuyruk || 0)) * sin(D.faz) - kis(D.dy * .07, -.6, .6), 3, .45, dt), kx = DOST.s(D, 'kyx', .08 + .22 * hz + .06 * sin(t * 1.3) + kis(-D.ay * .012 - D.vy * .05, -.5, .5) + kis(D.az * .012, -.3, .3), 2.4, .45, dt);
    for (let i = 1; i <= 5; i++) DOST.koy(D, 'kuyruk' + i, (kx.x - kx.v * .02 * i) * .27, (ky.x - ky.v * .030 * i) * (.7 + .12 * i) * .8, 0);
    /* kanat: dururken toplu, koşarken arada bir çırpıp açılır, havada tam açık */
    D.cT = (D.cT === undefined ? 1.5 : D.cT) - dt; if (D.cT < -.9) D.cT = 2 + 2.4 * Math.random(); const cir = D.cT < 0 && hz > .5 ? sin(PI * kis(-D.cT / .9, 0, 1)) : 0, en = Math.max(kis(h.kanat || 0, 0, 1), cir, kis(D.vy * .3, 0, 1)); D.kf = (D.kf || 0) + dt * (4 + 17 * en); const ds = sin(D.kf);
    const kt = DOST.s(D, 'kat', kar(.80 - .30 * hz, .06, en) + .03 * sin(t * 2.1), 3.6, .6, dt), su = DOST.s(D, 'sup', .40 * hz * (1 - en), 3.4, .6, dt).x, C = DOST.s(D, 'cir', ds * (.05 + .62 * en) + .10 * hz + kis(-D.ay * .012, -.3, .3), 9, .7, dt), c = C.x, cv = C.v * .010, kk = kis(kt.x, -.12, 1.08), b = kis(-cv, -.35, .35);
    for (let i = 0; i < 2; i++) { const y = YON[i], m = i ? -1 : 1; eks(B['kanat1_' + y], m, Y, c + .55 * kk + .55 * su, KN, .30 * kk - .25 * su); eks(B['kanat2_' + y], m, KN, -.62 * kk - .25 * su, KV, kis(-cv * 1.6 + .18 * c, -.6, .6)); eks(B['parmak1_' + y], m, KN, -1.18 * kk, KV, b + .05 * kk); eks(B['parmak2_' + y], m, KN, -.50 * kk, KV, b * 1.1 - .10 * kk); eks(B['parmak3_' + y], m, KN, .08 * kk, KV, b); }
    /* kulaklar: hızda geriye yatar, sıçrayınca savrulur */
    const kl = DOST.s(D, 'kul', .45 * hz - .25 * (h.kulak || 0) + kis(-D.ay * .014 + D.az * .010, -.6, .6), 3.6, .38, dt).x, kz = DOST.s(D, 'kulz', kis(D.vy * .05, -.3, .3) + kis(D.dy * .02, -.2, .2) + .08 * hz * sin(D.faz * 1.7), 3.2, .4, dt).x; DOST.koy(D, 'kulak_L', 0, .9 * kl, -.30 * kl + kz); DOST.koy(D, 'kulak_R', 0, -.9 * kl, .30 * kl + kz);
  }
  KAR.tanim('piril', {
    boy: 1.35, model: 'piril', hazirla,
    kemik: { kok: 'kok', govde: 'govde', gogus: 'gogus', boyun: 'boyun', kafa: 'kafa', kolL: 'kol_L', kolAltL: 'kol_alt_L', elL: 'el_L', kolR: 'kol_R', kolAltR: 'kol_alt_R', elR: 'el_R', bacakL: 'bacak_L', bacakAltL: 'bacak_alt_L', ayakL: 'ayak_L', bacakR: 'bacak_R', bacakAltR: 'bacak_alt_R', ayakR: 'ayak_R' },
    yuz, ek, huy: { adim: .80, ziplama: .06, sallan: .10, kol: .9 }
  });
})();
