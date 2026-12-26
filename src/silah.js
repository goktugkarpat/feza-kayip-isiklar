/* SILAH: ortak yapı taşları (boya, biçimler, tek ağda toplama, havuzlu ışık biçimleri, vuruş kalıpları). Kılıcın kendisi kilic.js'te. Sahibi: kilic.
   SILAH.olustur(kod, {yuz:true (raf/ikon: geniş yüzü +z'ye), duzey:0..3 (dönen ışık taşları), …kodun kendi seçenekleri}) → {kod, grup (kabza 0,0,0; uç +y; elde: ağzı ±z, geniş yüzü ±x), boy, uc, renk, guncelle(dt), parla(k), bosalt()}   tek ağ + tek çizgi = 2 çizim (+ parlak olanlarda 1 ışık halesi)
   SILAH.vurus[kod] = {zincir:[…]} · SILAH.liste · SILAH.kodlar · SILAH.tanim(kod, {nadir, renk, yap(y,Yap), malzeme?(sec), kur?(o,sec)}) · SILAH.iz(renk) · SILAH.Yap SILAH.nesne SILAH.koy SILAH.sonra SILAH.ornek SILAH.yakin SILAH.tekVur SILAH.ruhEjder SILAH.kalip */
(function () {
  'use strict';
  const PI = Math.PI, TAU = PI * 2, sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, pow = Math.pow, V = (x, y, z) => new THREE.Vector3(x, y, z), kis = MV.kis, yum = MV.yum;
  const ZAMAN_U = { value: 0 };
  /* ═════════ BOYA: tek malzeme. uv.x = tür*2 + u, uv.y = v; renk = tepe rengi ═════════ */
  const TUR = { duz: 0, tahta: 1, sargi: 2, isik: 3, kristal: 4, altin: 5, yaprak: 6, tuy: 7, kumas: 8, oyma: 9, pul: 10, seker: 11, buz: 12 };
  const DESEN = `
  float tu=floor(vU.x*.5+.001), u=vU.x-tu*2., v=vU.y; vec3 c0=c;
  if(tu==1.){ float w=gr(vec2(p.x*7.+3.,p.y*1.7))*.9; float g=gr(vec2(p.x*30.+w*7.+p.z*9.,p.y*2.6)); c=mix(c*vec3(.72,.62,.60),c*1.06+.012,smoothstep(.18,.62,g)); float d=abs(fract(p.x*7.5+w*1.7)-.5); c=mix(c*vec3(.60,.46,.46),c,smoothstep(.02,.10,d)); isl=.32; }
  else if(tu==2.){ float s=fract(v+u); float k=min(s,1.-s); c=mix(c*vec3(.40,.32,.42),c*(.92+.22*sin(s*3.14)),ks(.13,k)); isl=.35; }
  else if(tu==3.){ float n=.5+.5*sin(uT*3.1-p.y*5.+p.x*3.); c=mix(c,min(c*1.25+.20,1.),.25+.55*n+uPar*.4); c*=.94+.10*n; duz=.86; isl=0.; }
  else if(tu==4.){ float n=.5+.5*sin(uT*2.2+p.y*4.); vec3 q=normalize(vN); float f=.5+.5*q.x*.6+.3*q.y; c=mix(c*vec3(.55,.42,.80),min(c*1.35+.10,1.),f); c+=c0*(.10+.16*n+.5*uPar); float b=abs(fract(v*1.3+u*.7+.1)-.5); c=mix(c,vec3(1.),(1.-ks(.045,b))*.45); isl=.9; duz=.30; }
  else if(tu==5.){ float f=.5+.5*normalize(vN).y; c=mix(c*vec3(.74,.50,.36),min(c*1.12+.03,1.),smoothstep(.15,.8,f)); isl=1.; }
  else if(tu==6.){ float d=abs(u-.5); c=mix(c*vec3(.50,.62,.50),c,smoothstep(.0,.45,v)); isl=.25; }
  else if(tu==7.){ float d=abs(fract(u*2.)-.5); float s=fract(v*9.-d*3.); c=mix(c*vec3(.66,.60,.74),c,ks(.20,s)); c=mix(c,mix(c,vec3(1.),.75),1.-ks(.045,abs(d-.0))); isl=.15; }
  else if(tu==8.){ float d=abs(fract(u*2.)-.5); c=mix(c,mix(c,vec3(1.,.86,.45),.8),ks(.36,d)*.0); c*=.86+.22*sin(v*16.); isl=.2; }
  else if(tu==9.){ float z=abs(fract(u*6.)-.5)*2.; float a=abs(fract(v*3.)-.25-.5*z); float k=1.-ks(.085,a); float w=gr(vec2(u*24.,p.y*3.)); c=mix(c*vec3(.78,.68,.66),c*1.05,w); c=mix(c,c*vec3(.34,.24,.28),k); float a2=abs(fract(v*3.)-.13-.5*z); c=mix(c,min(c*1.35+.05,1.),(1.-ks(.045,a2))*(1.-k)); isl=.35; }
  else if(tu==10.){ vec2 q=vec2(p.x*13.,p.y*10.); float r=floor(q.y); q.x+=mod(r,2.)*.5; vec2 f=vec2(fract(q.x)-.5,fract(q.y)); float d=length(vec2(f.x,(f.y-.95)*.85)); float k=sb(.62,d); c=mix(mix(c*1.14+.02,c*.84,smoothstep(.95,.25,f.y)),c*vec3(.42,.34,.46),k); isl=.5; }
  else if(tu==11.){ float s=fract(v+u*uSk); c=mix(c,vec3(1.,.97,.95),ks(.5,s)-ks(.98,s)); isl=.9; }
  else if(tu==12.){ vec3 q=normalize(vN); c=mix(c*vec3(.55,.66,.92),min(c*1.2+.08,1.),.5+.5*q.y*.7+.2*q.x); c=mix(c,vec3(1.),smoothstep(.55,.8,gr(p.xy*14.))*.35); isl=1.; duz=.2; }
  float sp0=fract(uT*.30)*4.2-1.2, bd=p.y+p.x*.6+p.z*.6-sp0; float ban=(smoothstep(-.09,0.,bd)-smoothstep(0.,.05,bd))*uSus; c=mix(c,min(c*1.4+.35,1.),ban*.75);
  if(uAlt>.5&&tu!=3.&&tu!=4.){ float l=dot(c,vec3(.3,.55,.15)); c=mix(c,mix(vec3(.42,.12,.02),mix(vec3(1.,.50,.05),vec3(1.,.90,.42),smoothstep(.22,.85,l)),smoothstep(.0,.30,l)),.80); isl=1.; }
  c=mix(c,min(c*1.35+vec3(.16,.13,.07),1.),uPar*.75); duz=max(duz,uPar*.3);`;
  function malzeme(nadir, altin) {
    const m = MV.boya({ isl: .4, yum: .09, desen: DESEN, u: { uT: ZAMAN_U, uPar: { value: 0 }, uSus: { value: nadir >= 2 ? 1 : 0 }, uSk: { value: 1 }, uAlt: { value: altin ? 1 : 0 } } }); m.vertexColors = true; m.needsUpdate = true; return m;
  }

  /* ═════════ BİÇİMLER ═════════ */
  const R = (o, a, b) => a + (b - a) * o;
  /* eğri boyunca süpürme: nok [[x,y,z],…], en(t) yarıçap ya da [ex,ez]; üs: kesit dolgunluğu (2 elips, 4 yuvarlak kutu) */
  function boru(nok, en, o = {}) {
    const e = new THREE.CatmullRomCurve3(nok.map(n => V(n[0], n[1], n[2] || 0)), !!o.kapali, 'catmullrom', o.ger ?? .5), n = o.n || 14, k = o.k || 8, us = 2 / (o.us || 2), P = [], U = [], I = [], F = e.computeFrenetFrames(n, !!o.kapali), sabit = o.duzlem; let bo = 0, on = null; const q = V(), T = V(), N = V(), B = V();
    for (let i = 0; i <= n; i++) {
      const t = i / n; e.getPointAt(min(t, 1), q); if (on) bo += q.distanceTo(on); on = q.clone(); T.copy(F.tangents[i]);
      if (sabit) { B.set(0, 0, 1); N.crossVectors(B, T).normalize(); B.crossVectors(T, N).normalize(); } else { N.copy(F.normals[i]); B.copy(F.binormals[i]); }
      const r = en(t), rx = r.length ? r[0] : r, rz = r.length ? r[1] : r; for (let j = 0; j <= k; j++) { const a = j / k * TAU + (o.don || 0), c = cos(a), s = sin(a), x = Math.sign(c) * pow(abs(c), us) * rx, z = Math.sign(s) * pow(abs(s), us) * rz; P.push(q.x + N.x * x + B.x * z, q.y + N.y * x + B.y * z, q.z + N.z * x + B.z * z); U.push(j / k, (o.v || 1) * (o.vBoy ? bo * o.vBoy : t)); }
    }
    return yuzle(P, U, n, k, o.kapali);
  }
  function yuzle(P, U, n, k, kapali) {
    const I = [], g = new THREE.BufferGeometry(); for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) { const a = i * (k + 1) + j, b = a + k + 1; I.push(a, a + 1, b, b, a + 1, b + 1); }
    if (!kapali) for (const i of [0, n]) { const b = i * (k + 1), o = P.length / 3; let x = 0, y = 0, z = 0; for (let j = 0; j < k; j++) { x += P[(b + j) * 3]; y += P[(b + j) * 3 + 1]; z += P[(b + j) * 3 + 2]; } P.push(x / k, y / k, z / k); U.push(.5, U[b * 2 + 1]); for (let j = 0; j < k; j++) i ? I.push(o, b + j, b + j + 1) : I.push(o, b + j + 1, b + j); }
    /* yön: işaretli hacim eksi ise çevir */ let h = 0; for (let i = 0; i < I.length; i += 3) { const a = I[i] * 3, b = I[i + 1] * 3, c = I[i + 2] * 3; h += P[a] * (P[b + 1] * P[c + 2] - P[b + 2] * P[c + 1]) - P[a + 1] * (P[b] * P[c + 2] - P[b + 2] * P[c]) + P[a + 2] * (P[b] * P[c + 1] - P[b + 1] * P[c]); }
    if (h < 0) for (let i = 0; i < I.length; i += 3) { const t = I[i + 1]; I[i + 1] = I[i + 2]; I[i + 2] = t; }
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals();
    const N = g.attributes.normal; for (let i = 0; i <= n; i++) { const a = i * (k + 1), b = a + k, x = N.getX(a) + N.getX(b), y = N.getY(a) + N.getY(b), z = N.getZ(a) + N.getZ(b), l = Math.hypot(x, y, z) || 1; N.setXYZ(a, x / l, y / l, z / l); N.setXYZ(b, x / l, y / l, z / l); } return g;
  }
  /* yassı kılıç gövdesi: w(t) yarı en, c(t) yana kayma, d(t) yarı kalınlık; kesit: mercek ile kutu arası */
  function bicak({ y0 = 0, y1 = 1, w, c = () => 0, d = () => .045, n = 22, us = 2.6, k = 14 }) { const P = [], U = [], e = 2 / us; for (let i = 0; i <= n; i++) { const t = i / n, W = w(t), D = d(t), C = c(t), y = y0 + (y1 - y0) * t; for (let j = 0; j <= k; j++) { const a = j / k * TAU, x = cos(a), z = sin(a); P.push(C + Math.sign(x) * pow(abs(x), e) * W, y, Math.sign(z) * pow(abs(z), e) * D); U.push(j / k, t); } } return yuzle(P, U, n, k); }
  /* torna: prof [[r,y],…] yumuşatılır; ez: z ezikliği */
  function torna(prof, o = {}) { const n = o.n || prof.length * 3, k = o.k || 12, e = o.keskin ? null : new THREE.SplineCurve(prof.map(p => new THREE.Vector2(p[0], p[1]))), P = [], U = [], ez = o.ez || 1, y0 = prof[0][1], y1 = prof[prof.length - 1][1], m = o.keskin ? prof.length - 1 : n; for (let i = 0; i <= m; i++) { const q = e ? e.getPoint(i / m) : { x: prof[i][0], y: prof[i][1] }, r = max(.001, q.x); for (let j = 0; j <= k; j++) { const a = j / k * TAU; P.push(cos(a) * r, q.y, sin(a) * r * ez); U.push(j / k, (o.v || 1) * (q.y - y0) / (y1 - y0)); } } return yuzle(P, U, m, k); }
  const top = (r, o = {}) => { const g = new THREE.SphereGeometry(r, o.k || 12, o.n || 8); if (o.ez) g.scale(o.ez[0], o.ez[1], o.ez[2]); return g; };
  /* düz yüzlü kristal */
  function kristal(r, boy, o = {}) { const k = o.k || 6, a = o.alt ?? .22, b = o.ust ?? .62, H = [[0, 0], [r * (o.dip ?? .78), boy * a * .6], [r, boy * (a + .12)], [r * .82, boy * b], [0, boy]], P = [], U = []; const nk = (i, j) => { const t = (j + (o.don || 0)) / k * TAU; return [cos(t) * H[i][0], H[i][1], sin(t) * H[i][0] * (o.ez || 1)]; };
    for (let i = 0; i < 4; i++) for (let j = 0; j < k; j++) { const A = nk(i, j), B = nk(i, j + 1), C = nk(i + 1, j), D = nk(i + 1, j + 1); if (i) { P.push(...A, ...C, ...B); U.push(j / k, i / 4, j / k, (i + 1) / 4, (j + 1) / k, i / 4); } if (i < 3) { P.push(...B, ...C, ...D); U.push((j + 1) / k, i / 4, j / k, (i + 1) / 4, (j + 1) / k, (i + 1) / 4); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.computeVertexNormals(); return g; }
  /* düz biçimden kabartma: cizgi [[x,y],…] (yumusak: eğri geçir) ya da THREE.Shape */
  function kabartma(L, kal, o = {}) { let s = L; if (Array.isArray(L)) { s = new THREE.Shape(); const Q = L.map(p => new THREE.Vector2(p[0], p[1])); if (o.yumusak) { const c = new THREE.SplineCurve(Q.concat([Q[0]])).getPoints(L.length * (o.ara || 4)); s.setFromPoints(c); } else s.setFromPoints(Q); } const b = o.pah ?? kal * .5; const g = new THREE.ExtrudeGeometry(s, { depth: max(.001, kal * 2 - b * 2), bevelEnabled: true, bevelThickness: b, bevelSize: o.pahEn ?? b * .8, bevelSegments: o.bs || 2, curveSegments: o.cs || 6 }); g.translate(0, 0, -(kal * 2 - b * 2) / 2); return g; }
  const yildizN = (r, ic, n = 5, a0 = PI / 2) => { const L = []; for (let i = 0; i < n * 2; i++) { const a = a0 + i * PI / n, q = i % 2 ? r * ic : r; L.push([cos(a) * q, sin(a) * q]); } return L; };
  const kalpN = r => { const L = []; for (let i = 0; i < 22; i++) { const t = i / 22 * TAU; L.push([r * .062 * 16 * pow(sin(t), 3), r * .062 * (13 * cos(t) - 5 * cos(2 * t) - 2 * cos(3 * t) - cos(4 * t))]); } return L.reverse(); };
  const ayN = (r, ic = .74, kay = .42) => { const L = [], a = 1.05; for (let i = 0; i <= 14; i++) { const t = -PI + a - .35 + (2 * PI - 2 * a + .7) * i / 14 + PI; L.push([cos(t + PI) * -r, sin(t + PI) * r]); } const S = new THREE.Shape(); S.absarc(0, 0, r, .62, TAU - .62, false); const x = cos(.62) * r, y = sin(.62) * r; const ri = Math.hypot(x - kay * r, y), b = Math.atan2(y, x - kay * r); S.absarc(kay * r, 0, ri, TAU - b, b, true); return S; };
  /* yaprak/tüy: kökten +y'ye, yassı; egri: +z'ye kıvrılma; yan: x'e eğilme */
  function yaprak(boy, en, o = {}) { const n = o.n || 8, eg = o.egri || 0, yan = o.yan || 0, kal = o.kal || .014, P = [], U = [], k = 8, sekil = o.sekil || (t => pow(sin(PI * pow(.03 + .97 * t, .72)), .85)); for (let i = 0; i <= n; i++) { const t = i / n, w = max(.002, en * sekil(t)), x = yan * t * t * boy, a = eg * t, y = eg ? boy * sin(a) / eg : boy * t, z = eg ? boy * (1 - cos(a)) / eg : 0; for (let j = 0; j <= k; j++) { const q = j / k * TAU, c = cos(q) * w, s = sin(q) * kal * (1.1 - t) - abs(cos(q)) * w * (o.oluk ?? -.25); P.push(x + c, y - s * sin(a), z + s * cos(a)); U.push(j / k, t); } } return yuzle(P, U, n, k); }
  /* helezon noktaları (oymalı kıvrım) */
  const kivrim = (r0, r1, tur, n = 14, a0 = 0, yon = 1) => { const L = []; for (let i = 0; i <= n; i++) { const t = i / n, a = a0 + yon * tur * TAU * t, r = r0 + (r1 - r0) * pow(t, .8); L.push([cos(a) * r, sin(a) * r, 0]); } return L; };

  /* ═════════ YAPICI: parçaları tek ağda toplar ═════════ */
  const E0 = new THREE.Euler(), M0 = new THREE.Matrix4(), Q0 = new THREE.Quaternion(), C0 = new THREE.Color(), C1 = new THREE.Color(), N3 = new THREE.Matrix3();
  class Yap {
    constructor() { this.L = []; this.kem = [{ ad: 'kok', ust: -1, mil: [0, 0, 0] }]; this.n = 0; this.hale = null; }
    kemik(ad, mil, o = {}) { this.kem.push(Object.assign({ ad, ust: 0, mil }, o)); return this.kem.length - 1; }
    /* g'yi ekle. o: {tur, renk:'#'|['#alt','#ust'], ek:'x'|'y', k:[x,y,z], d:[rx,ry,rz], s:sayı|[..], ck: çizgi farkı (-1 yok), v: v çarpanı, kemik, agirlik(x,y,z)→[i,w]} */
    ek(g, o = {}) {
      g = g.clone(); const s = o.s === undefined ? 1 : o.s, S = s.length ? V(s[0], s[1], s[2]) : V(s, s, s), d = o.d || [0, 0, 0], k = o.k || [0, 0, 0]; if (!g.attributes.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
      if (S.x !== 1 || S.y !== 1 || S.z !== 1) g.scale(S.x, S.y, S.z); if (S.x * S.y * S.z < 0) { if (g.index) { const I = g.index.array; for (let i = 0; i < I.length; i += 3) { const t = I[i]; I[i] = I[i + 1]; I[i + 1] = t; } } else for (const a of ['position', 'uv', 'normal']) { const A = g.attributes[a], z = A.itemSize, q = A.array; for (let i = 0; i < A.count; i += 3) for (let j = 0; j < z; j++) { const t = q[i * z + j]; q[i * z + j] = q[(i + 1) * z + j]; q[(i + 1) * z + j] = t; } } }
      if (!g.attributes.normal) g.computeVertexNormals(); MV.yumusakN(g); g.computeBoundingBox(); const bb = g.boundingBox, P0 = g.attributes.position, n = P0.count, C = new Float32Array(n * 3), r = Array.isArray(o.renk) ? o.renk : [o.renk || '#ffffff', o.renk || '#ffffff']; C0.set(r[0]); C1.set(r[1]);
      const ex = o.eks || 'y', a0 = bb.min[ex], a1 = bb.max[ex] - a0 || 1, tu = TUR[o.tur || 'duz'] * 2, uv = g.attributes.uv; for (let i = 0; i < n; i++) { let t = ((ex === 'y' ? P0.getY(i) : ex === 'x' ? P0.getX(i) : P0.getZ(i)) - a0) / a1; if (o.orta) t = abs(t * 2 - 1); C[i * 3] = R(t, C0.r, C1.r); C[i * 3 + 1] = R(t, C0.g, C1.g); C[i * 3 + 2] = R(t, C0.b, C1.b); uv.setXY(i, tu + kis(uv.getX(i), 0, 1), uv.getY(i) * (o.v || 1)); }
      M0.makeRotationFromEuler(E0.set(d[0], d[1], d[2], 'ZYX')).setPosition(k[0], k[1], k[2]); g.applyMatrix4(M0); { const D = g.attributes.dn; N3.setFromMatrix4(M0); const v = V(); for (let i = 0; i < n; i++) { v.fromBufferAttribute(D, i).applyMatrix3(N3); D.setXYZ(i, v.x, v.y, v.z); } }
      this.L.push({ g, C, ck: o.ck || 0, kemik: o.kemik || 0, ag: o.agirlik }); return this;
    }
    /* aynı parçayı iki yüze (±z) koyar */
    iki(g, o) { this.ek(g, o); const k = o.k || [0, 0, 0], d = o.d || [0, 0, 0]; return this.ek(g, Object.assign({}, o, { k: [k[0], k[1], -k[2]], d: [-d[0], -d[1], d[2]], s: [].concat(o.s || 1).length === 3 ? [o.s[0], o.s[1], -o.s[2]] : [o.s || 1, o.s || 1, -(o.s || 1)] })); }
    /* aynı parçayı sağa ve sola */
    ayna(g, o) { this.ek(g, o); const k = o.k || [0, 0, 0], d = o.d || [0, 0, 0], s = [].concat(o.s || 1); return this.ek(g, Object.assign({}, o, { k: [-k[0], k[1], k[2]], d: [d[0], -d[1], -d[2]], s: s.length === 3 ? [-s[0], s[1], s[2]] : [-s[0], s[0], s[0]], kemik: o.kemik2 ?? o.kemik })); }
    dor(g, o) { return this.iki(g, o) && this.iki(g, Object.assign({}, o, { k: [-(o.k || [0, 0, 0])[0], (o.k || [0, 0, 0])[1], (o.k || [0, 0, 0])[2]], d: [(o.d || [0, 0, 0])[0], -(o.d || [0, 0, 0])[1], -(o.d || [0, 0, 0])[2]], s: [-1, 1, 1].map(x => x * ([].concat(o.s || 1)[0])) })); }
    topla() {
      let n = 0, ni = 0; for (const p of this.L) { n += p.g.attributes.position.count; ni += p.g.index ? p.g.index.count : p.g.attributes.position.count; } const A = { position: 3, normal: 3, dn: 3, uv: 2 }, T = {}; for (const a in A) T[a] = new Float32Array(n * A[a]); const C = new Float32Array(n * 3), K = new Float32Array(n), SI = new Uint8Array(n * 4), SW = new Float32Array(n * 4), I = new (n > 65535 ? Uint32Array : Uint16Array)(ni); let b = 0, bi = 0;
      for (const p of this.L) { const g = p.g, m = g.attributes.position.count, P = g.attributes.position; for (const a in A) T[a].set(g.attributes[a].array, b * A[a]); C.set(p.C, b * 3); for (let i = 0; i < m; i++) { K[b + i] = p.ck; const w = p.ag ? p.ag(P.getX(i), P.getY(i), P.getZ(i)) : null; SI[(b + i) * 4] = w ? w[0] : p.kemik; SW[(b + i) * 4] = w ? 1 - w[2] : 1; if (w) { SI[(b + i) * 4 + 1] = w[1]; SW[(b + i) * 4 + 1] = w[2]; } } if (g.index) { const q = g.index.array; for (let i = 0; i < q.length; i++) I[bi++] = q[i] + b; } else for (let i = 0; i < m; i++) I[bi++] = b + i; b += m; g.dispose(); }
      const G = new THREE.BufferGeometry(); for (const a in A) G.setAttribute(a, new THREE.BufferAttribute(T[a], A[a])); G.setAttribute('color', new THREE.BufferAttribute(C, 3)); G.setAttribute('ck', new THREE.BufferAttribute(K, 1)); G.setAttribute('skinIndex', new THREE.BufferAttribute(SI, 4)); G.setAttribute('skinWeight', new THREE.BufferAttribute(SW, 4)); G.setIndex(new THREE.BufferAttribute(I, 1)); G.computeBoundingBox(); G.computeBoundingSphere(); G.userData.ortak = true; this.L = null; return G;
    }
    /* ═══ hazır süsler ═══ */
    /* sarılı kabza: y0..y1, r; uçlarda bilezik */
    kabza(y0, y1, r, renk, o = {}) { this.ek(torna([[r * .9, y0], [r * 1.06, y0 + (y1 - y0) * .5], [r * .92, y1]], { n: 8, k: 10, v: (y1 - y0) * 17 }), { tur: 'sargi', renk }); if (o.uc !== false) { const c = o.altin || '#ffc93a'; this.ek(torna([[r * .8, -.022], [r * 1.42, -.012], [r * 1.42, .012], [r * .8, .022]], { keskin: true, k: 12 }), { tur: 'altin', renk: c, k: [0, y1, 0] }); this.ek(torna([[r * .8, -.022], [r * 1.42, -.012], [r * 1.42, .012], [r * .8, .022]], { keskin: true, k: 12 }), { tur: 'altin', renk: c, k: [0, y0, 0] }); } return this; }
    cicek(r, renk, orta, o = {}) { const n = o.n || 5; for (let i = 0; i < n; i++) { const a = i / n * TAU + (o.a || 0), g = yaprak(r, r * .42, { n: 5, egri: .5, kal: r * .10, oluk: .12, sekil: t => pow(sin(PI * pow(.08 + .9 * t, 1.3)), .6) }); this._yer(g, a, o, { tur: 'yaprak', renk: [renk, renk], ck: -.2 }); } this._yer(top(r * .32, { k: 9, n: 6, ez: [1, 1, .7] }), null, o, { tur: 'duz', renk: orta }); return this; }
    _yer(g, a, o, p) { if (a !== null) g.rotateZ(a); g.translate(0, 0, a === null ? r0(o) : 0); return this.ek(g, Object.assign({ k: o.k, d: o.d, s: o.s, kemik: o.kemik }, p)); }
    /* kurdele: kökten aşağı sarkar, iki kemikle sallanır */
    kurdele(k, boy, en, renk, o = {}) { const i1 = this.kemik('sal' + this.n, k, { sal: 1, faz: this.n * 1.3 }), i2 = this.kemik('sal' + this.n + 'b', [k[0] + (o.yan || 0) * boy * .5, k[1] - boy * .5, k[2]], { ust: i1, sal: 1.5, faz: this.n * 1.3 + .8 }); this.n++;
      const y = o.yan || 0, L = [[k[0], k[1], k[2]], [k[0] + y * boy * .22 + .02, k[1] - boy * .3, k[2] + .02], [k[0] + y * boy * .6 - .02, k[1] - boy * .66, k[2] - .015], [k[0] + y * boy, k[1] - boy, k[2] + .02]];
      const g = boru(L, t => [en * (.62 + .5 * t), .011], { n: 9, k: 8, us: 3.5, duzlem: true }); const ag = (x, q) => { const t = (k[1] - q) / boy; return t < .5 ? [i1, i2, yum(.3, .5, t) * .5] : [i2, i1, .5 - yum(.5, .7, t) * .5]; }; this.ek(g, { tur: 'kumas', renk, eks: 'y', agirlik: ag, ck: -.3 });
      if (o.uc) this.ek(o.uc.g, Object.assign({ k: [k[0] + y * boy, k[1] - boy, k[2] + .01], kemik: i2 }, o.uc)); return this; }
    tuy(k, boy, en, renk, o = {}) { const i1 = o.sabit ? 0 : this.kemik('tuy' + this.n, k, { sal: .8, faz: this.n * .9 }); this.n++; const g = yaprak(boy, en, { n: 9, egri: o.egri ?? .35, kal: .012, oluk: .06, yan: o.yan || 0, sekil: t => t < .12 ? .12 + t * 2 : pow(sin(PI * pow(t, .95)), .55) * (1 - .15 * t) + .06 }); return this.ek(g, { tur: 'tuy', renk, k, d: o.d || [0, 0, 0], kemik: i1, ck: -.3 }); }
  }
  const r0 = o => (o.on ?? .012);
  Object.assign(Yap, { boru, bicak, torna, top, kristal, kabartma, yaprak, kivrim, yildizN, kalpN, ayN });

  /* ═════════ KAYIT ve ÜRETİM ═════════ */
  const T = {}, GEO = {}, SILAH = window.SILAH = { liste: T, kodlar: [], vurus: {}, Yap, TUR, malzeme };
  SILAH.renk = {}; SILAH.iz = r => typeof r === 'string' && T[r] ? T[r].renk : r || '#fff2c0';
  SILAH.tanim = (kod, o) => { SILAH.renk[kod] = o.renk || '#fff2c0'; T[kod] = Object.assign({ kod, nadir: 0, renk: '#fff2c0' }, o); SILAH.kodlar = Object.keys(T); };
  let haleD = null; function haleDoku() { if (haleD) return haleD; const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,.85)'); g.addColorStop(.3, 'rgba(255,255,255,.36)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); haleD = new THREE.CanvasTexture(c); haleD.userData = { ortak: true }; return haleD; }
  function geometri(kod, duzey) { const ad = kod + (duzey || ''); if (GEO[ad]) return GEO[ad]; const t = T[kod], y = new Yap(); t.yap(y, Yap);
    if (duzey) { const h = t.tas || .62, i = y.kemik('tas', [0, h, 0], { don: 2.2 }); for (let j = 0; j < duzey; j++) { const a = j / duzey * TAU; y.ek(kristal(.036, .11, { k: 5 }), { tur: 'isik', renk: ['#fff08a', '#ffffff'], k: [cos(a) * .23, h - .05, sin(a) * .23], kemik: i }); } }
    const kem = y.kem, hale = y.hale, g = y.topla(); return GEO[ad] = { g, kem, hale, boy: g.boundingBox.max.y }; }
  const BOS = {};
  SILAH.olustur = (kod, sec) => {
    sec = sec || BOS;
    if (!T[kod]) kod = SILAH.kodlar[0]; const t = T[kod]; if (!t) return null; const K = geometri(kod, min(3, sec.duzey || 0)), grup = new THREE.Group(), ic = new THREE.Group(); grup.add(ic); const EL = sec.yuz ? 1 : 1.13; if (!sec.yuz) { ic.rotation.y = PI / 2; ic.scale.setScalar(EL); } grup.name = 'silah_' + kod;
    const B = K.kem.map(k => { const b = new THREE.Bone(); b.name = 's_' + k.ad; return b; }); K.kem.forEach((k, i) => { if (k.ust < 0) return; const u = K.kem[k.ust]; B[i].position.set(k.mil[0] - u.mil[0], k.mil[1] - u.mil[1], k.mil[2] - u.mil[2]); B[k.ust].add(B[i]); });
    const m = t.malzeme ? t.malzeme(sec) : malzeme(t.nadir, sec.altin), a = new THREE.SkinnedMesh(K.g, m); a.add(B[0]); a.updateMatrixWorld(true); a.bind(new THREE.Skeleton(B), new THREE.Matrix4()); a.frustumCulled = false; a.name = 'silah'; ic.add(a);
    const c = MV.konturEkle(a, t.kontur || 1.9, { geri: .05 }); c.frustumCulled = false;
    let hale = null; if (K.hale) { hale = new THREE.Sprite(new THREE.SpriteMaterial({ map: haleDoku(), color: K.hale.renk, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: .6 })); hale.position.set(...K.hale.k); hale.scale.setScalar(K.hale.r * 2); hale.renderOrder = 6; ic.add(hale); }
    let z = Math.random() * 6, par = 0, sx = 0, sz = 0, hx = 0, hz = 0, ac = 0, acH = 0; const p = V(), on = V(), h = V(), q = new THREE.Quaternion(); let ilk = true;
    const o = { kod, grup, ic, boy: K.boy * EL, uc: V(0, K.boy * EL, 0), renk: t.renk, nadir: t.nadir, ag: a, malzeme: m,
      guncelle(dt) {
        if (!(dt > 0)) return; z += dt; if (par > 0) { par = max(0, par - dt * 2.6); m.userData.u.uPar.value = par; }
        if (hale) { hale.material.opacity = .46 + .14 * sin(z * 3.1) + par * .4; hale.scale.setScalar(K.hale.r * 2 * (1 + .06 * sin(z * 2.3) + par * .5)); }
        grup.getWorldPosition(p); if (ilk) { on.copy(p); ilk = false; } h.copy(p).sub(on).divideScalar(dt); on.copy(p); if (h.lengthSq() > 900) h.setLength(30); ic.getWorldQuaternion(q); h.applyQuaternion(q.invert());
        const hedX = kis(h.z * .13, -.9, .9), hedZ = kis(-h.x * .13, -.9, .9); hx += ((hedX - sx) * 90 - hx * 9) * dt; sx += hx * dt; hz += ((hedZ - sz) * 90 - hz * 9) * dt; sz += hz * dt;
        acH += ((par > .02 ? 1 : 0) - ac) * 260 * dt - acH * 17 * dt; ac += acH * dt;
        for (let i = 1; i < B.length; i++) { const k = K.kem[i], b = B[i]; if (k.sal) { b.rotation.x = k.sal * (sx * .6 + .10 * sin(z * 2.1 + k.faz)); b.rotation.z = k.sal * (sz * .6 + .13 * sin(z * 1.7 + k.faz)); } else if (k.don) { b.rotation.y = z * k.don; b.position.y = K.kem[i].mil[1] - K.kem[max(0, k.ust)].mil[1] + .018 * sin(z * 2.4 + (k.faz || 0)); } else if (k.ac) { const g = ac + (k.nefes || 0) * sin(z * 2.2 + (k.faz || 0)); b.rotation.set(k.ac[0] * g, k.ac[1] * g, k.ac[2] * g); if (k.buyu) b.scale.setScalar(1 + k.buyu * ac); } else if (k.salin) { b.rotation.y = k.salin * sin(z * 1.8); b.rotation.z = .16 * sin(z * 1.3); b.scale.setScalar(1 + .05 * sin(z * 3.1)); } else if (k.donZ) b.rotation.z = z * k.donZ; }
      },
      parla(k) { par = max(par, k === undefined ? 1 : k); m.userData.u.uPar.value = par; },
      bosalt() { m.dispose(); a.skeleton.dispose(); if (hale) hale.material.dispose(); c.material.dispose(); if (grup.parent) grup.parent.remove(grup); }
    }; if (t.kur) t.kur(o, sec); return o;
  };
  if (window.KAYIP && KAYIP.sistem) KAYIP.sistem('silah', { sira: 36, herKare(dt) { ZAMAN_U.value = (ZAMAN_U.value + dt) % 1000; } });

  /* ═════════ VURUŞLAR ═════════
     guc: ×1 = silahın gücü (ESYA.toplam().guc). bicim.ileri: merkez Feza'nın önüne kayar. mermi:true → yakın vuruş yok, her şeyi efekt(o) yapar.
     o: {x,y,z,yon,isabet,hedef,oyuncu,guc,bicim}. basili: tuş basılı tutulunca (topuz) {bekle, aralik, anim, bicim, guc, itme, yurume, basla(o), adim(o), bitir(o)} */
  const PP = { x: 0, y: 0, z: 0 }, EO = {}, E = () => window.EFEKT, nokta = (x, y, z) => { PP.x = x; PP.y = y; PP.z = z; return PP; }, ses = (ad, o) => { if (window.SES) SES.cal(ad, o); };
  const eo = (boy, renk, n) => { EO.boy = boy; EO.renk = renk; EO.n = n; EO.tur = undefined; EO.yon = undefined; EO.yatik = false; EO.sure = undefined; EO.hiz = undefined; EO.kalin = undefined; EO.gec = undefined; return EO; };
  const yerY = (x, z) => window.SAVAS && SAVAS.yerY ? SAVAS.yerY(x, z) : 0;
  /* sahnede kısa ömürlü biçimler: havuzlu; f(n, t, dt) → true dönerse biter */
  const CAN = [], HAV = {};
  /* ebeveyn kararı: vurdukça YERDEN hiçbir şey çıkmaz (sarmaşık, yaprak taç, kristal, saplanan dev kılıç, taş diken, alev duvarı). Hasar ve kıvılcım aynen kalır */
  const YERDEN = /^(tac_|devmese$|catlakIz$|alevyay$)/, bosN = new THREE.Group();
  function koy(ad, yap, f) { if (YERDEN.test(ad)) return bosN; const L = HAV[ad] || (HAV[ad] = []), n = L.pop() || yap(); n.visible = true; SAHNE.sahne.add(n); const c = { ad, n, f, t: 0 }; CAN.push(c); return n; }
  function geriKoy(c) { SAHNE.sahne.remove(c.n); c.n.visible = false; HAV[c.ad].push(c.n); }
  const IS = []; /* gecikmeli iş */ function sonra(sn, f) { IS.push({ t: sn, f }); }
  /* perde altında ısıtma: havuza birer örnek koyar */
  const ORNEK = {}, KAC = {}; SILAH.ornek = (ad, yap, n) => { ORNEK[ad] = yap; KAC[ad] = n || 1; }; /* n: aynı anda kaçı görünür; hepsi perde altında kurulur, oyunun ortasında kurmak kare kaçırtır */ let haleO = null;
  SILAH.isit = () => { const R = []; for (const ad in ORNEK) { const L = HAV[ad] || (HAV[ad] = []); while (L.length < KAC[ad]) L.push(ORNEK[ad]()); R.push(...L.slice(0, KAC[ad])); } if (!haleO) { haleO = new THREE.Sprite(new THREE.SpriteMaterial({ map: haleDoku(), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: .6 })); } R.push(haleO); return R; };
  SILAH.koy = koy; SILAH.sonra = sonra; SILAH.temizle = () => { while (CAN.length) geriKoy(CAN.pop()); IS.length = 0; };
  /* bölüm kapandı: uçuştakiler geri konur, her türden bir örnek kalır (derlemesi dursun), fazlası bellekten çıkar */
  SILAH.bosalt = () => { SILAH.temizle(); for (const ad in HAV) if (ad !== 'bumerang' && ad !== '_' && HAV[ad].length > 1) { const L = HAV[ad].splice(1); if (MV.hiz && MV.hiz.birakHep) MV.hiz.birakHep(L); } };
  if (window.KAYIP && KAYIP.sistem) KAYIP.sistem('silah_iz', { sira: 46, guncelle(dt) {
    for (let i = IS.length - 1; i >= 0; i--) { const s = IS[i]; if ((s.t -= dt) <= 0) { IS.splice(i, 1); try { s.f(); } catch (e) { KAYIP.hata('silah.sonra', e); } } }
    for (let i = CAN.length - 1; i >= 0; i--) { const c = CAN[i]; let b = true; c.t += dt; try { b = c.f(c.n, c.t, dt); } catch (e) { KAYIP.hata('silah.' + c.ad, e); } if (b) { const j = CAN.indexOf(c); if (j >= 0) { CAN.splice(j, 1); geriKoy(c); } } }
  }, sifirla() { SILAH.temizle(); } });
  /* küçük biçim: Yap ile tek ağ (çizgili) */
  function nesne(yap, nadir, saydam) { const y = new Yap(); yap(y, Yap); const kem = y.kem, g = y.topla(), m = malzeme(nadir || 0), d = new THREE.Group(); if (saydam) { m.transparent = true; m.opacity = saydam; } if (kem.length < 2) { g.deleteAttribute('skinIndex'); g.deleteAttribute('skinWeight'); const a = new THREE.Mesh(g, m); a.frustumCulled = false; MV.konturEkle(a, 2, { geri: .03 }).frustumCulled = false; d.add(a); d.userData = { m, a }; return d; }
    const B = kem.map(() => new THREE.Bone()); kem.forEach((k, i) => { if (k.ust < 0) return; const u = kem[k.ust]; B[i].position.set(k.mil[0] - u.mil[0], k.mil[1] - u.mil[1], k.mil[2] - u.mil[2]); B[k.ust].add(B[i]); }); const a = new THREE.SkinnedMesh(g, m), ad = {}; a.add(B[0]); a.updateMatrixWorld(true); a.bind(new THREE.Skeleton(B), new THREE.Matrix4()); a.frustumCulled = false; MV.konturEkle(a, 2.2, { geri: .05 }).frustumCulled = false; kem.forEach((k, i) => { ad[k.ad] = B[i]; }); d.add(a); d.userData = { m, a, kemik: ad }; return d; }
  SILAH.nesne = nesne;

  /* yerde ilerleyen dalga: ortak yürütücü. yap: görünüş; boy: yol (u); en; hiz; adim(n,k): süs */
  const dalgaB = { tur: 'cizgi' }, dalgaW = {};
  function dalga(o, ad, yap, q) {
    const bir = new Set(), x0 = o.x, z0 = o.z, yon = q.yon === undefined ? o.yon : q.yon, s = sin(yon), c = cos(yon), kay = o.oyuncu, guc = o.guc * (q.guc || 1); let son = 0;
    const n = koy(ad, yap, (n, t) => { const y = min(q.boy, t * q.hiz), x = x0 + s * y, z = z0 + c * y, k = y / q.boy; n.position.set(x, yerY(x, z) + (q.h || 0), z); n.rotation.y = yon; const b = min(1, t * 9) * (1 - pow(k, 6)); n.scale.set((q.buyu || 1) * b, b, b); if (q.canlan) q.canlan(n, t, k);
      dalgaB.x = x - s * .7; dalgaB.z = z - c * .7; dalgaB.yon = yon; dalgaB.boy = 1.1; dalgaB.en = q.en; dalgaW.kaynak = kay; dalgaW.takim = 'dost'; dalgaW.bicim = dalgaB; dalgaW.guc = guc; dalgaW.itme = q.itme; dalgaW.sersem = q.sersem || 0; dalgaW.ozellik = q.ozellik || null; dalgaW.agir = !!q.agir; dalgaW.bir = bir; dalgaW.zincir = 3; if (window.SAVAS) SAVAS.vur(dalgaW);
      if (y - son > q.ara) { son = y; q.adim(x, z, k); } return k >= 1; });
    n.scale.setScalar(.01); return n;
  }
  /* yakındaki düşmanlardan kopya liste (SAVAS.yakin dizisi paylaşılır) */
  const yakin = (x, z, r, haric) => window.SAVAS ? SAVAS.yakin(x, z, r, 'dusman').filter(v => v !== haric && !v.dokunulmaz) : [];
  SILAH.yakin = yakin;
  const uc = o => { const k = o.oyuncu && o.oyuncu.k, v = V(0, 0, 0); if (k && k.silahUcu) k.silahUcu(v); else v.set(o.x + sin(o.yon) * .9, o.y + 1.2, o.z + cos(o.yon) * .9); return v; };

  const yay = (d, r) => ({ tur: 'yay', r, aci: d * PI / 180 }), S1 = (o = {}) => Object.assign({ anim: 'vur1', sure: .32, vurAn: .10, bicim: yay(o.d || 110, o.r || 1.9), guc: 1, itme: .5, ilerle: .55 }, o), S2 = (o = {}) => Object.assign({}, S1(o), { anim: 'vur2' }), S3 = (o = {}) => Object.assign({ anim: 'vur3', sure: .50, vurAn: .22, bicim: { tur: 'daire', r: 1.7, ileri: .9 }, guc: 1.6, itme: 1.6, ilerle: .9, agir: true, sersem: .6 }, o);
  const VR = SILAH.vurus, efk = (renk, tur) => o => { if (!o.isabet || !E()) return; const v = nokta(o.x + sin(o.yon) * 1.2, o.y + .8, o.z + cos(o.yon) * 1.2); if (tur === 'yaprak') E().yaprak(v, eo(.6, undefined, 4)); else E().kivilcim(v, eo(.36, renk, 4)); };
  const nisan = o => o.hedef && o.hedef.can > 0 ? Math.atan2(o.hedef.x - o.x, o.hedef.z - o.z) : o.yon, isilti = (o, renk, boy) => { const u = uc(o); if (E()) E().isima(u, eo(boy, renk)); ses('buyu', { guc: .5, hiz: 1.3, ara: .05 }); return u; };
  const TB = { tur: 'daire', x: 0, z: 0, r: .05 }, TW = {};
  function tekVur(v, o, guc, q) { if (!window.SAVAS || v.can <= 0) return; const L = SAVAS.varliklar, bir = new Set(); for (let i = 0; i < L.length; i++) if (L[i] !== v) bir.add(L[i]); TB.x = v.x - sin(o.yon) * .02; TB.z = v.z - cos(o.yon) * .02; TW.kaynak = o.oyuncu; TW.takim = 'dost'; TW.bicim = TB; TW.guc = guc; TW.itme = q.itme; TW.sersem = q.sersem || 0; TW.ozellik = q.ozellik || null; TW.agir = !!q.agir; TW.bir = bir; TW.zincir = 1; TW.buyu = !!q.buyu; SAVAS.vur(TW); }
  SILAH.tekVur = tekVur;
  const halka = (x, z, r, renk, sure, h) => { if (!E()) return; const q = eo(r, renk); q.yatik = true; q.sure = sure || .4; q.kalin = .10; E().halka(nokta(x, yerY(x, z) + (h || .12), z), q); }, kiv = (x, h, z, boy, renk, n) => { if (E()) E().kivilcim(nokta(x, yerY(x, z) + h, z), eo(boy, renk, n)); };

  /* Süslü iz: kılıç hilalinin dış kenarında savrulan küçük kabartmalar (yaprak, yıldız, damla, kar, alev, kalp) */
  const SUS = { yaprak: [() => Yap.yaprak(.30, .11, { n: 5, kal: .03 }), '#9be052'], yildiz: [() => Yap.kabartma(yildizN(.15, .5), .035), '#ffe05a'], damla: [() => Yap.torna([[.001, -.12], [.10, -.05], [.09, .04], [.001, .18]], { n: 7, k: 8 }), '#7ae0ff'], kar: [() => Yap.kabartma(yildizN(.16, .34, 6), .03), '#e0faff'], alev: [() => Yap.torna([[.001, -.10], [.10, -.03], [.07, .08], [.001, .26]], { n: 7, k: 8 }), '#ffa02e'], kalp: [() => Yap.kabartma(Yap.kalpN(.14), .035), '#ff8ac8'], kristal: [() => Yap.kristal(.07, .28, { k: 5 }), '#8af0ff'], tuy: [() => Yap.yaprak(.34, .08, { n: 5, kal: .025 }), '#ffffff'] };
  const IN = 9, iM = new THREE.Matrix4(), iQ = new THREE.Quaternion(), iE = new THREE.Euler(), iS = V(1, 1, 1), iP = V(0, 0, 0), iC = new THREE.Color();
  const susYap = tur => () => { const g = SUS[tur][0](); MV.yumusakN(g); const a = new THREE.InstancedMesh(g, MV.boya({ isl: .7 }), IN); a.frustumCulled = false; for (let i = 0; i < IN; i++) a.setColorAt(i, iC.set('#ffffff')); MV.konturEkle(a, 2).frustumCulled = false; const G = new THREE.Group(); G.add(a); G.userData.a = a; return G; };
  for (const t in SUS) SILAH.ornek('sus_' + t, susYap(t));
  /* tur: SUS adı; renkler: tek renk ya da dizi (parçalara sırayla) */
  function susIz(tur, renkler, n, z) { const Yo = window.OYUNCU; if (!Yo || !SUS[tur]) return; const b = z.bicim, R0 = (b.r || 2) + .1, A0 = b.tur === 'yay' ? min(b.aci + .3, 6) : 5.6, te = n % 2 ? -1 : 1; let yon = Yo.yon;
    const G = koy('sus_' + tur, susYap(tur), (G, t) => { if (t < .05) yon = Yo.yon; const a = G.userData.a, sr = .15; for (let i = 0; i < IN; i++) { const u = i / (IN - 1), s = t - u * sr, an = yon + te * (u - .5) * A0, p = s < 0 ? 0 : s / .34, k = p >= 1 || i % 2 ? 0 : min(1, s * 16) * (1 - p * p), r = R0 * (.94 + .14 * (1 - (1 - min(1, p)) * (1 - min(1, p)))) + .12 * sin(i * 5.1); iP.set(Yo.x + sin(an) * r, Yo.y + .85 + .45 * p - .7 * p * p + .14 * sin(i * 3.3), Yo.z + cos(an) * r); iQ.setFromEuler(iE.set(s * 6 + i, an + i, s * 9 * te + i * 1.7)); iS.setScalar(max(.0001, k * (.80 + .22 * sin(i * 2.7)))); a.setMatrixAt(i, iM.compose(iP, iQ, iS)); } a.instanceMatrix.needsUpdate = true; return t > .62; });
    const a = G.userData.a; for (let i = 0; i < IN; i++) a.setColorAt(i, iC.set(Array.isArray(renkler) ? renkler[i % renkler.length] : renkler || SUS[tur][1])); a.instanceColor.needsUpdate = true; }

  /* ═════════ RUH EJDERHASI (yeteneklerin altın ejderhası) ═════════ */
  function ruhEjder(sf) { return nesne((y, Y) => { const R = ['#ff9a1e', '#ffe06a'];
    y.ek(Y.boru([[0, .02, .52], [0, .06, .2], [0, .0, -.25], [0, .10, -.7], [0, .02, -1.15], [0, .16, -1.55]], t => .17 * pow(sin(PI * min(1, .24 + t * .76)), .8) + .012, { n: 26, k: 11 }), { tur: 'pul', renk: R, eks: 'z' });
    y.ek(Y.top(.23, { ez: [1, .88, 1.05], k: 16, n: 12 }), { tur: 'duz', renk: ['#ffa82a', '#ffe884'], k: [0, .14, .66] }); y.ek(Y.top(.155, { ez: [.95, .68, 1.2], k: 14, n: 9 }), { tur: 'duz', renk: ['#ffc85a', '#fff0a8'], k: [0, .09, .90] }); for (const s of [1, -1]) { y.ek(Y.top(.072), { tur: 'duz', renk: '#ffffff', k: [s * .125, .235, .80] }); y.ek(Y.top(.040), { tur: 'duz', renk: '#3a1540', k: [s * .135, .248, .855], ck: -1 }); y.ek(Y.top(.018), { tur: 'duz', renk: '#a83a1e', k: [s * .05, .16, 1.06], ck: -1 }); y.ek(Y.boru([[s * .10, .30, .60], [s * .17, .44, .48], [s * .18, .56, .30]], t => .045 * (1 - .85 * t) + .003, { n: 8, k: 7 }), { tur: 'duz', renk: ['#ff5a3a', '#ff9a5a'] }); }
    for (let i = 0; i < 7; i++) y.ek(Y.yaprak(.20 - .014 * i, .06, { n: 5, kal: .03 }), { tur: 'duz', renk: ['#ff5a2a', '#ff9a3a'], k: [0, .16 - .02 * i + (i > 3 ? .05 : 0), .34 - i * .24], d: [-.55, 0, 0] }); y.ek(Y.yaprak(.34, .13, { n: 6, kal: .03 }), { tur: 'duz', renk: ['#ff5a2a', '#ffb04a'], k: [0, .12, -1.48], d: [-1.35, 0, 0] });
    for (const s of [1, -1]) { const b = y.kemik(s > 0 ? 'kL' : 'kR', [s * .12, .12, .15]), Z = [[0, 0], [.32, .30], [.80, .34], [1.02, .02], [.80, .0], [.70, -.24], [.50, -.12], [.36, -.36], [.22, -.16], [.02, -.24]]; y.ek(Y.kabartma(Z, .018, { pah: .010 }), { tur: 'yaprak', renk: ['#ff5a3a', '#ffc05a'], k: [s * .10, .12, .12], d: [PI / 2, 0, 0], s: [s, 1, 1], kemik: b, eks: 'x' }); for (const N of [[[0, 0], [.32, .30], [.80, .34], [1.02, .02]], [[.32, .29], [.62, .10], [.70, -.23]], [[.30, .28], [.36, 0], [.36, -.35]]]) y.ek(Y.boru(N.map(q => [s * (.10 + q[0]), .125, .12 + q[1]]), t => .036 * (1.05 - .7 * t), { n: 9, k: 6 }), { tur: 'duz', renk: '#ffe884', kemik: b, ck: -.3 }); }
  }, 0, .94); }
  function ejderCanlan(n, t) { const k = n.userData.kemik, a = sin(t * 17) * .55; k.kL.rotation.z = a + .15; k.kR.rotation.z = -a - .15; n.children[0].rotation.z = .10 * sin(t * 9); n.children[0].position.y = .10 * sin(t * 17 + 1.2); }
  SILAH.ruhEjder = ruhEjder; SILAH.ejderCanlan = ejderCanlan;
  /* kılıç dosyasının kullandığı vuruş kalıpları */
  SILAH.kalip = { S1, S2, S3, yay, dalga, nisan, isilti, halka, kiv, efk, susIz, uc, ses, yerY };
})();
