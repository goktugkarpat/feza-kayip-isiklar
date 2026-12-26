/* Masal girişleri 6-10: bulut kitap vadi kaf tepe (`<diyar>_gir`). Sahibi: masal_2. Motoru masal.js (MASAL).
   Her sahne üç kare: ① dünya kalkar ② koruyucunun düşü ve sis ③ yoldaş gelir, sayfaya dalış. Katmanlar "Kagit" ile tek ağda birleşir (katman = 1 çizim).
   Ölçü: Feza = 1 birim, sayfa y=0, ortası (0,0,0), izleyici +z. Burada üretilen her şey S.grup'a eklenir, son(S) bırakır. */
(function () {
  'use strict';
  if (!window.MASAL || !MASAL.tanim) { if (window.MV && MV.eksik) MV.eksik.push('masal_2: MASAL yok'); return; }
  const PI = Math.PI, TAU = PI * 2, sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, kis = (x, a, b) => x < a ? a : x > b ? b : x, kar = (a, b, t) => a + (b - a) * t, yum = (a, b, x) => { x = kis((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
  const RC = {}, C = h => h.isColor ? h : RC[h] || (RC[h] = new THREE.Color(h)), MURE = C('#2b1540'), BEYAZ = C('#ffffff'), GECE = C('#1b1450');
  const kar2 = (a, b, t) => C(a).clone().lerp(C(b), t);
  const GL = `
  float hs(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x*7.13); }
  float gr(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y); }
  float fb(vec2 p){ return gr(p)*.55+gr(p*2.1+7.)*.3+gr(p*4.3+3.)*.15; }`;

  /* ══════════ KÂĞIT: kesilmiş katmanlar ══════════ */
  const tmp = new THREE.Color(), tmp2 = new THREE.Color();
  class Kagit {
    constructor(o) { this.P = []; this.R = []; this.A = []; this.U = []; this.I = []; this.z = 0; this.o = o || {}; this.pus = this.o.pus || 0; this.pusR = C(this.o.pusR || '#ffffff'); }
    nk(x, y, z, c, a, q, u, v) { const P = this.P, n = P.length / 3; P.push(x, y, z); if (this.pus && !q.temiz) { tmp2.copy(c).lerp(this.pusR, this.pus); c = tmp2; } this.R.push(c.r, c.g, c.b, a); this.A.push(q.sal || 0, q.faz || 0, q.isik || 0, q.tur || 0); this.U.push(u || 0, v || 0); return n; }
    /* p: kapalı yol. o: r (alt) r2 (üst) golge kenar altin delik isik sal faz tur */
    sekil(p, o) {
      const V2 = p.map(a => new THREE.Vector2(a[0], a[1])); if (THREE.ShapeUtils.area(V2) < 0) { V2.reverse(); p = p.slice().reverse(); }
      const D = (o.delik || []).map(d => { let v = d.map(a => new THREE.Vector2(a[0], a[1])); if (THREE.ShapeUtils.area(v) > 0) { v.reverse(); d = d.slice().reverse(); } return { v, d }; });
      let y0 = 1e9, y1 = -1e9; for (const a of p) { y0 = min(y0, a[1]); y1 = max(y1, a[1]); } if (o.y0 !== undefined) y0 = o.y0; if (o.y1 !== undefined) y1 = o.y1;
      const r = C(o.r), r2 = C(o.r2 || o.r), z = this.z += .014, kn = o.kenar ?? .05, gl = o.golge ?? .22, renk = y => tmp.copy(r).lerp(r2, kis((y - y0) / (y1 - y0 || 1), 0, 1));
      const yol = [p].concat(D.map(d => d.d)); if (gl > 0) this.golge(p, gl, z - .008, o, o.gk ?? .34);
      const b = this.P.length / 3; for (const Y of yol) for (const a of Y) this.nk(a[0], a[1], z, renk(a[1]), 1, o); for (const t of THREE.ShapeUtils.triangulateShape(V2, D.map(d => d.v))) this.I.push(b + t[0], b + t[1], b + t[2]);
      if (kn > 0) for (const Y of yol) this.serit(Y, 0, -kn, z + .002, o, (nx, ny, y) => { const l = nx * -.45 + ny * .89; renk(y); return l > 0 ? tmp.lerp(BEYAZ, .16 + .5 * l) : tmp.lerp(MURE, -.42 * l); });
      if (o.altin) { const g = C(o.altinR || '#ffd873'); for (const Y of yol) this.serit(Y, -kn - o.altin * .9, -kn - o.altin * 1.9, z + .003, o, () => tmp.copy(g)); }
      return this;
    }
    normal(p, i) { const n = p.length, a = p[(i + n - 1) % n], b = p[i], c = p[(i + 1) % n]; let ax = b[1] - a[1], ay = a[0] - b[0], bx = c[1] - b[1], by = b[0] - c[0]; const la = Math.hypot(ax, ay) || 1, lb = Math.hypot(bx, by) || 1; ax /= la; ay /= la; bx /= lb; by /= lb; let x = ax + bx, y = ay + by; const l = x * x + y * y; this.icb = (b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]) < -.12 * la * lb; if (l < .2) return [ax, ay]; const k = min(2 / l, 1.8); return [x * k, y * k]; }
    serit(p, d0, d1, z, o, renk) { const n = p.length, b = this.P.length / 3; for (let i = 0; i < n; i++) { const m = this.normal(p, i), l = Math.hypot(m[0], m[1]) || 1, c = renk(m[0] / l, m[1] / l, p[i][1]); this.nk(p[i][0] + m[0] * d0, p[i][1] + m[1] * d0, z, c, 1, o); this.nk(p[i][0] + m[0] * d1, p[i][1] + m[1] * d1, z, c, 1, o); } for (let i = 0; i < n; i++) { const a = b + i * 2, c = b + (i + 1) % n * 2; if (d0 > d1) this.I.push(a, c, a + 1, a + 1, c, c + 1); else this.I.push(a, a + 1, c, a + 1, c + 1, c); } }
    golge(p, w, z, o, k) { const n = p.length, b = this.P.length / 3, g = C(this.o.golgeR || '#3a1f6a'); for (let i = 0; i < n; i++) { const m = this.normal(p, i), ic = this.icb; if (ic) { m[0] *= .25; m[1] *= .25; } this.nk(p[i][0] - m[0] * w * .3 + w * .2, p[i][1] - m[1] * w * .3 - w * .35, z, g, k, o); this.nk(p[i][0] + m[0] * w + w * .2, p[i][1] + m[1] * w - w * .35, z, g, 0, o); } for (let i = 0; i < n; i++) { const a = b + i * 2, c = b + (i + 1) % n * 2; this.I.push(a, a + 1, c, a + 1, c + 1, c); } }
    /* açık yol boyunca şerit; en: sayı|[başta,sonda]|f(t). uv: v = boy (akan su) */
    boru(p, en, o) { const n = p.length, z = this.z += .014, r = C(o.r), r2 = C(o.r2 || o.r), b = this.P.length / 3, E = typeof en === 'function' ? en : Array.isArray(en) ? t => kar(en[0], en[1], t) : () => en; let L = 0; const kn = o.kenar || 0;
      for (let i = 0; i < n; i++) { const a = p[max(0, i - 1)], c = p[min(n - 1, i + 1)]; let x = c[1] - a[1], y = a[0] - c[0]; const l = Math.hypot(x, y) || 1, e = E(i / (n - 1)) / 2; x *= e / l; y *= e / l; if (i) L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); tmp.copy(r).lerp(r2, i / (n - 1)); this.nk(p[i][0] - x, p[i][1] - y, z, tmp, o.a ?? 1, o, 0, L); this.nk(p[i][0] + x, p[i][1] + y, z, tmp, o.a ?? 1, o, 1, L); }
      for (let i = 0; i < n - 1; i++) { const a = b + i * 2; this.I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } return this; }
    ag(M, z, o) { o = o || {}; const g = new THREE.BufferGeometry(), f = (a, n) => new THREE.Float32BufferAttribute(a, n); g.setAttribute('position', f(this.P, 3)); g.setAttribute('renk', f(this.R, 4)); g.setAttribute('aA', f(this.A, 4)); g.setAttribute('uv', f(this.U, 2)); g.setIndex(this.I); const m = new THREE.Mesh(g, M.kagitM); m.frustumCulled = false; m.position.set(o.x || 0, o.y || 0, z); m.renderOrder = -11 + .3 * z; M.g.add(m); this.P = this.R = this.A = this.U = this.I = null; if (o.kalk !== undefined) { m.visible = false; M.kalkan.push({ m, t0: o.kalk, tur: o.kalkTur || 'yat', y: o.y || 0 }); } return m; }
  }
  /* yollar */
  const cember = (x, y, r, n, ry) => { const p = []; n = n || 28; for (let i = 0; i < n; i++) { const a = i / n * TAU; p.push([x + cos(a) * r, y + sin(a) * (ry || r)]); } return p; };
  const egri = (p, kapali, n) => { const c = new THREE.SplineCurve((kapali ? p.concat([p[0]]) : p).map(a => new THREE.Vector2(a[0], a[1]))), q = c.getPoints(n || p.length * 6).map(v => [v.x, v.y]); if (kapali) q.pop(); return q; };
  const topaklar = (x, y, L, n) => { const p = []; n = n || 84; for (let i = 0; i < n; i++) { const a = i / n * TAU, c = cos(a), s = sin(a); let b = .05; for (const t of L) { const d = t[0] * c + t[1] * s, q = t[2] * t[2] - (t[0] * t[0] + t[1] * t[1] - d * d); if (q > 0) b = max(b, d + Math.sqrt(q)); } p.push([x + c * b, y + s * b]); } return p; };
  const donus = (p, x, y, a, sx, sy) => p.map(q => { const X = q[0] * (sx || 1), Y = q[1] * (sy || sx || 1); return [x + X * cos(a) - Y * sin(a), y + X * sin(a) + Y * cos(a)]; });
  const sirt = (x0, x1, n, f, yb) => { const p = [[x0, yb]]; for (let i = 0; i <= n; i++) { const x = kar(x0, x1, i / n); p.push([x, f(x)]); } p.push([x1, yb]); return p; };
  /* tombul bulut: gövde + iki açık iç topak */
  function bulut(K, x, y, w, h, tohum, o) {
    const r = MV.rasgele(tohum), L = []; const n = 6; for (let i = 0; i < n; i++) { const t = i / (n - 1) * 2 - 1, q = (1 - t * t * .72) * (.72 + .5 * r()); L.push([t * w * .36, h * .12 * (r() - .3), max(.12 * w, h * .5 * q)]); } L.push([-w * .1 + w * .2 * r(), h * .22, h * .48]);
    const g = topaklar(x, y, L, 90).map(p => [p[0], max(p[1], y - h * .30 + .05 * h * sin(p[0] * 3))]); K.sekil(g, Object.assign({ golge: .3 }, o));
    if (o.ic !== false) for (let i = 0; i < 2; i++) { const s = i ? .42 : .62; K.sekil(topaklar(x + (i ? .19 : -.12) * w, y + (i ? .13 : .06) * h, L.map(a => [a[0] * s, a[1] * s, a[2] * s]), 54), { r: kar2(o.r, o.r2, .45 + .2 * i), r2: kar2(o.r2, '#ffffff', .35 + .3 * i), golge: 0, kenar: .03, sal: o.sal, faz: o.faz, tur: o.tur }); }
  }
  /* bulut denizi şeridi: yarım daire dizisi */
  function deniz(K, x0, x1, y, r, tohum, o) { const R = MV.rasgele(tohum), L = []; for (let x = x0; x < x1;) { const q = r * (.6 + .7 * R()); L.push([x, q]); x += q * 1.15; } K.sekil(sirt(x0, x1, Math.round((x1 - x0) * 5), x => { let b = 0; for (const c of L) { const d = c[1] * c[1] - (x - c[0]) * (x - c[0]); if (d > 0) b = max(b, Math.sqrt(d)); } return y + b; }, o.yb ?? -7), Object.assign({ golge: .4, y0: y - r * .3, y1: y + r * 1.1 }, o)); }
  /* kale kulesi */
  function kule(K, x, y, w, h, R, o) {
    o = o || {}; const e = w * .1, z = o.eg || 0; K.sekil([[x - w / 2 - e, y], [x + w / 2 + e, y], [x + w / 2 + z, y + h], [x - w / 2 + z, y + h]], { r: R.tas2, r2: R.tas, golge: .2, sal: o.sal, faz: o.faz, tur: o.tur });
    const q = { sal: o.sal, faz: o.faz, tur: o.tur, golge: .1, kenar: .025 }; K.sekil([[x - w * .66 + z, y + h - .02], [x + w * .66 + z, y + h - .02], [x + w * .72 + z, y + h + w * .28], [x - w * .72 + z, y + h + w * .28]], Object.assign({ r: R.serit || '#ffe2a8' }, q));
    const c = [], ch = o.cati || w * 1.9; for (let i = 0; i <= 10; i++) { const t = i / 10; c.push([x + z - w * .86 * Math.pow(1 - t, 1.45), y + h + w * .26 + ch * t]); } for (let i = 10; i >= 0; i--) { const t = i / 10; c.push([x + z + w * .86 * Math.pow(1 - t, 1.45) + .001, y + h + w * .26 + ch * t]); } K.sekil(c, Object.assign({}, q, { r: R.cati, r2: R.cati2, golge: .16, kenar: .04 }));
    const ty = y + h + w * .26 + ch; K.boru([[x + z, ty - .05], [x + z, ty + w * .6]], .035 + w * .02, { r: '#ffd873', sal: o.sal, faz: o.faz, tur: o.tur }); flama(K, x + z, ty + w * .6, w * .95, w * .34, R.flama || '#ffc94a', o.faz || x);
    const pn = o.pn ?? max(1, Math.round(h / (w * 1.25))); for (let i = 0; i < pn; i++) pencere(K, x + z * (i + .6) / pn, y + h * (i + .55) / pn, w * .17, w * .36, x * 3 + i, q);
  }
  function pencere(K, x, y, w, h, faz, q) { const p = [[x - w, y - h / 2], [x + w, y - h / 2]]; for (let i = 0; i <= 8; i++) { const a = i / 8 * PI; p.push([x + cos(a) * w, y + h * .2 + sin(a) * w * 1.2]); } K.sekil(p.map(a => [x + (a[0] - x) * 1.45, y + (a[1] - y) * 1.3]), { r: '#7a4a78', golge: 0, kenar: 0, sal: q && q.sal, faz: q && q.tur ? q.faz : faz, tur: q && q.tur }); K.sekil(p, { r: '#ffb648', r2: '#fff2b0', golge: 0, kenar: 0, isik: .9, sal: q && q.sal, faz: q && q.tur ? q.faz : faz, tur: q && q.tur }); }
  function flama(K, x, y, w, h, r, faz) { const p = [], n = 10, b = K.P.length / 3, z = K.z += .014; for (let i = 0; i <= n; i++) { const t = i / n, e = h * (1 - t * .85) / 2; tmp.copy(C(r)).lerp(BEYAZ, .25 * (1 - t)); const q = { sal: w, faz, tur: 3 }; K.nk(x + t * w, y - h / 2 + e, z, tmp, 1, q, t, 1); K.nk(x + t * w, y - h / 2 - e, z, tmp, 1, q, t, 0); } for (let i = 0; i < n; i++) { const a = b + i * 2; K.I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } }
  function cicek(K, x, y, s, r, faz) { for (let i = 0; i < 5; i++) { const a = i / 5 * TAU + faz; K.sekil(cember(x + cos(a) * s * .55, y + sin(a) * s * .55, s * .46, 12), { r, r2: kar2(r, '#ffffff', .35), golge: .04, kenar: .02 }); } K.sekil(cember(x, y, s * .36, 12), { r: '#ffd24a', r2: '#fff0a0', golge: 0, kenar: .015, isik: .3, faz }); }

  /* ══════════ SAHNE ORTAĞI ══════════ */
  function ortak(S, o) {
    const M = S.m2 = { S, g: new THREE.Group(), kalkan: [], t: 0, bos: [], u: { uT: { value: 0 }, uSol: { value: 0 }, uAydin: { value: 0 }, uN: { value: 0 } } }; S.ekle ? S.ekle({ grup: M.g, bosalt: () => bosalt(S) }, () => { }) : S.grup.add(M.g);
    M.kagitM = new THREE.ShaderMaterial({
      transparent: true, side: THREE.DoubleSide, uniforms: M.u, vertexShader: `attribute vec4 renk,aA; varying vec4 vR,vA; varying vec2 vU; varying vec3 vP; uniform float uT,uN;
      void main(){ vec3 p=position; vR=renk; vA=aA; vU=uv; vP=p; float y=max(p.y,0.);
        if(aA.w<.5) p.x+=aA.x*y*.06*sin(uT*1.1+aA.y+y*.5); else if(aA.w>2.5&&aA.w<3.5){ p.y+=aA.x*uv.x*(.16*sin(uv.x*5.-uT*4.+aA.y)-.06); } else if(aA.w>3.5&&aA.w<4.5) p.y+=aA.x*sin(uT*.7+aA.y);
        else if(aA.w>4.5&&aA.w<5.5){ float k=smoothstep(0.,1.,uN-aA.y); vR.a*=k; p.z+=.2*sin(k*3.14); }
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,
      fragmentShader: `varying vec4 vR,vA; varying vec2 vU; varying vec3 vP; uniform float uT,uSol,uAydin; ${GL}
      void main(){ if(vR.a<.01) discard; vec3 c=vR.rgb; float g=gr(vP.xy*34.)*.5+gr(vP.xy*vec2(9.,70.))*.5; c*=.955+.09*g;
        if(vA.w>.5&&vA.w<1.5){ float s=vA.x, k=sin(vU.x*3.1416), b=gr(vec2(vU.x*7.+vA.y,vU.y*1.1-uT*s)), b2=gr(vec2(vU.x*15.+3.,vU.y*2.6-uT*s*1.7)); c=mix(c*.86,vec3(1.),smoothstep(.42,.86,b)*.62+smoothstep(.6,.95,b2)*.42); c+=smoothstep(.86,.98,b2)*.35; }
        if(vA.w>1.5&&vA.w<2.5){ float b=gr(vec2(vU.x*4.+vA.y,vU.y*.9-uT*vA.x)), b2=gr(vec2(vU.x*13.,vU.y*2.2-uT*vA.x*1.6)); float ke=smoothstep(.0,.13,vU.x)*smoothstep(1.,.87,vU.x); c=mix(c*vec3(1.,.72,.5),c,ke); c=mix(c,vec3(1.,.97,.72),smoothstep(.5,.85,b)*.55*ke+smoothstep(.72,.93,b2)*.7*ke); }
        float pr=vA.w<4.6?vA.z*(.72+.28*sin(uT*1.7+vA.y*5.)):vA.z; c=mix(c,c*1.35+vec3(.10,.07,.02),pr);
        float l=dot(c,vec3(.3,.55,.15)); c=mix(c,mix(vec3(l),vec3(.58,.46,.86)*(l*1.1+.10),.62),uSol*(1.-.55*vA.z)); c+=uAydin*vec3(.30,.22,.08)*c;
        gl_FragColor=vec4(c,vR.a);
        #include <colorspace_fragment>
      }` });
    M.yerM = M.kagitM.clone(); M.yerM.uniforms = M.u; M.yerM.depthWrite = false; // yer katmanları çizim sırasıyla üst üste biner
    const k = o.gok, G = M.gok = new THREE.Mesh(new THREE.PlaneGeometry(150, 90), new THREE.ShaderMaterial({
      depthWrite: false, uniforms: { uT: M.u.uT, uSol: M.u.uSol, r0: { value: C(k.ufuk) }, r1: { value: C(k.alt) }, r2: { value: C(k.orta) }, r3: { value: C(k.ust) }, uG: { value: new THREE.Vector4(...(k.gunes || [0, -40, 1, 0])) }, uGR: { value: C(k.gunesR || '#fff2c0') }, uY: { value: k.yildiz || 0 }, uB: { value: k.bulut || 0 }, uS: { value: k.saman || 0 }, uH: { value: k.y ?? 2.6 }, uBR: { value: C(k.bulutR || '#ffffff') } },
      vertexShader: 'varying vec3 vP; void main(){ vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: `varying vec3 vP; uniform float uT,uSol,uY,uB,uS,uH; uniform vec3 r0,r1,r2,r3,uGR,uBR; uniform vec4 uG; ${GL}
      void main(){ vec2 p=vP.xy; float h=(p.y-uH)/22.; vec3 c=mix(r0,r1,smoothstep(.0,.20,h)); c=mix(c,r2,smoothstep(.16,.42,h)); c=mix(c,r3,smoothstep(.36,.78,h));
        if(uS>0.){ vec2 q=mat2(.83,.56,-.56,.83)*(p-vec2(3.,14.)); float n=fb(q*vec2(.16,.3)+2.), w=exp(-q.y*q.y*.055)*(.35+.9*n); c+=uS*(vec3(.36,.30,.75)*w+vec3(.85,.55,.75)*w*w*.45*smoothstep(.35,.8,fb(q*.35))); float t=hs(floor(q*5.)); vec2 f=fract(q*5.)-.5; c+=uS*w*step(.72,t)*smoothstep(.16,.0,length(f+.25*vec2(sin(t*90.),cos(t*70.))))*.9; }
        if(uY>0.){ for(int i=0;i<2;i++){ float s=i==0?1.05:2.3; vec2 i2=floor(p*s), f=fract(p*s)-.5; float t=hs(i2+float(i)*31.); vec2 o=.3*vec2(sin(t*80.),cos(t*120.)); float d=length(f-o), par=.6+.4*sin(uT*(1.+2.*t)+t*50.); float y=step(i==0?.80:.70,t)*uY*par*smoothstep(.0,.3,h); c+=y*vec3(1.,.95,.82)*(smoothstep(i==0?.10:.12,.0,d)+(i==0?.10/(1.+400.*d*d)*3.:0.)); } }
        vec2 g=p-uG.xy; float d=length(g), a=atan(g.y,g.x); c+=uGR*uG.w*(exp(-d*.16)*.55+exp(-d*.05)*.18); float is=.5+.5*sin(a*14.+uT*.12); is*=.5+.5*sin(a*9.-uT*.09+2.); c+=uGR*uG.w*is*exp(-d*.07)*.22*smoothstep(uG.z,uG.z*2.,d); c=mix(c,mix(uGR,vec3(1.),.45),min(1.,uG.w)*smoothstep(uG.z+.12,uG.z-.12,d));
        if(uB>0.){ float n=fb(vec2(p.x*.10+uT*.012,p.y*.34)); float w=smoothstep(.50,.72,n)*uB*smoothstep(.9,.05,abs(h-.22)); c=mix(c,mix(uBR,uGR,exp(-d*.12)*.7),w*.75); }
        c=mix(c,mix(vec3(dot(c,vec3(.33))),vec3(.60,.48,.88),.55),uSol*.45); c*=.985+.03*gr(p*26.); gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }` })); G.position.set(0, 14, -36); G.renderOrder = -50; G.frustumCulled = false; M.g.add(G);
    M.don = []; M.sure = sn => { M.t += sn; M.u.uT.value += sn; for (const a of M.kalkan) { const t = M.t - a.t0; if (t <= 0) { a.m.visible = false; continue; } a.m.visible = true; if (a.bit) continue; const e = Math.exp(-4.6 * t), s = 1 - e * (cos(8.2 * t) + .56 * sin(8.2 * t)); if (t > 2) { a.bit = 1; if (a.tur === 'yat') a.m.rotation.x = 0; else if (a.tur === 'cik') a.m.position.y = a.y; else a.m.scale.setScalar(1); } else if (a.tur === 'yat') a.m.rotation.x = -(1 - s) * PI * .49; else if (a.tur === 'cik') a.m.position.y = a.y - (1 - s) * 9; else { a.m.scale.setScalar(max(.001, s)); } } for (const f of M.don) f(sn, M.t); };
    return M;
  }
  /* uçan sürü (kitap ya da ejderha): bütün yol ekran kartında hesaplanır, tek çizim. L: [[mx,my,mz, yarıçap, hız, faz, boy, eğim]] */
  function suru(M, tur, L, renkler) {
    const P = [], R = [], K = [], ek = (a, r) => { const c = C(r); for (const q of a) { P.push(q[0], q[1], q[2]); R.push(c.r, c.g, c.b); K.push(q[3] ?? abs(q[0])); } }, d4 = (a, b, c, d, r) => ek([a, b, c, a, c, d], r);
    if (tur === 'kitap') for (const s of [-1, 1]) { d4([0, -.03, -.72], [s * 1.06, -.03, -.72], [s * 1.06, -.03, .72], [0, -.03, .72], '#ffffff'); for (let i = 0; i < 3; i++) { const y = .02 + i * .035, w = .98 - i * .05; d4([0, y, -.64], [s * w, y + .05, -.64], [s * w, y + .05, .64], [0, y, .64], i === 2 ? '#fff6dc' : '#ecd2a4'); } for (let i = 0; i < 5; i++) { const z = -.42 + i * .2; d4([s * .14, .125, z], [s * .8, .165, z], [s * .8, .165, z + .05], [s * .14, .125, z + .05], i ? '#b89468' : '#d8604a'); } }
    else { const kan = [[0, -.42], [.5, -.62], [1.15, -.40], [1.9, .12], [1.42, .10], [1.28, .42], [.92, .2], [.7, .58], [.42, .3], [0, .42]]; for (const s of [-1, 1]) for (let i = 1; i < kan.length - 1; i++) ek([[0, 0, kan[0][1], 0], [s * kan[i][0], 0, kan[i][1]], [s * kan[i + 1][0], 0, kan[i + 1][1]]], i < 3 ? '#ffffff' : '#ffd6a8'); d4([0, .05, -1.25, 0], [.15, .05, -.5, 0], [0, .05, 1.0, 0], [-.15, .05, -.5, 0], '#f0c0a8'); ek([[-.17, .06, -1.12, 0], [.17, .06, -1.12, 0], [0, .06, -1.55, 0], [0, .05, .9, 0], [.22, .05, 1.5, 0], [-.22, .05, 1.5, 0]], '#ffffff'); }
    const g = new THREE.InstancedBufferGeometry(), f = (a, n) => new THREE.Float32BufferAttribute(a, n), A = [], B = [], T = []; L.forEach((a, i) => { A.push(a[0], a[1], a[2], a[3]); B.push(a[4], a[5], a[6], a[7] || 0); const c = C(renkler[i % renkler.length]); T.push(c.r, c.g, c.b); });
    g.setAttribute('position', f(P, 3)); g.setAttribute('renk', f(R, 3)); g.setAttribute('kan', f(K, 1)); g.setAttribute('iA', new THREE.InstancedBufferAttribute(new Float32Array(A), 4)); g.setAttribute('iB', new THREE.InstancedBufferAttribute(new Float32Array(B), 4)); g.setAttribute('iR', new THREE.InstancedBufferAttribute(new Float32Array(T), 3)); g.instanceCount = L.length;
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { uT: M.u.uT, uSol: M.u.uSol, uAc: M.uAc = { value: 0 } }, vertexShader: `attribute vec3 renk,iR; attribute vec4 iA,iB; attribute float kan; uniform float uT,uAc; varying vec3 vR; varying float vG;
      void main(){ float a=iB.x*uT+iB.y, r=iA.w, s=sign(iB.x); vec3 c=iA.xyz+vec3(cos(a)*r,sin(a*2.+iB.y)*.16*r+.25*sin(uT*1.3+iB.y),sin(a)*r*.55); vec3 h=normalize(vec3(-sin(a)*s,.12*cos(a*2.+iB.y)*s,cos(a)*.55*s)); // gidiş yönü
        float ka=sin(uT*${tur === 'kitap' ? '6.5' : '3.4'}+iB.y*3.)*${tur === 'kitap' ? '.62' : '.5'}+${tur === 'kitap' ? '.30' : '.12'}; vec3 p=position; float x=abs(p.x); p.x*=cos(ka*${tur === 'kitap' ? '1.' : '(.5+.4*kan)'}); p.y+=x*sin(ka*${tur === 'kitap' ? '1.' : '(.6+.35*kan)'}); p*=iB.z*uAc;
        vec3 ile=-h, yan=normalize(cross(vec3(0.,1.,0.),ile)), yuk=cross(ile,yan); yuk=normalize(yuk+vec3(0.,0.,${tur === 'kitap' ? '.75' : '.95'})); yan=normalize(cross(yuk,ile)); ile=cross(yan,yuk);
        vR=renk.r>.99&&renk.b>.99?iR:renk${tur === 'kitap' ? '' : '*iR'}; vG=.86+.2*sin(ka)*sign(position.x); gl_Position=projectionMatrix*modelViewMatrix*vec4(c+yan*p.x+yuk*p.y+ile*p.z,1.); }`,
      fragmentShader: `varying vec3 vR; varying float vG; uniform float uSol; void main(){ vec3 c=vR*vG*(gl_FrontFacing?1.:.86); float l=dot(c,vec3(.33)); c=mix(c,vec3(.58,.46,.86)*(l*1.2+.1),uSol*.5); gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }` })); m.frustumCulled = false; M.g.add(m); const u = M.uAc; M.don.push((dt, t) => { u.value = yum(1.0, 2.2, t); }); return m;
  }
  /* ışık zerreleri: yon + yukarı, - aşağı. tur 0 zerre, 1 yağmur çizgisi, 2 taç yaprağı */
  function zerre(M, n, kutu, o) {
    const P = [], A = [], r = MV.rasgele(o.tohum || 5); for (let i = 0; i < n; i++) { P.push(kar(kutu[0], kutu[3], r()), kar(kutu[1], kutu[4], r()), kar(kutu[2], kutu[5], r())); A.push(r(), .5 + r()); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('a', new THREE.Float32BufferAttribute(A, 2));
    const u = { uT: M.u.uT, uK: { value: o.k ?? 1 }, uR: { value: C(o.renk) }, uR2: { value: C(o.renk2 || o.renk) }, uP: { value: 1 } }, m = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: o.topla === false ? THREE.NormalBlending : THREE.AdditiveBlending, uniforms: u, vertexShader: `attribute vec2 a; uniform float uT,uP; varying vec2 vA; void main(){ vec3 p=position; float H=${(kutu[4] - kutu[1]).toFixed(2)}; p.y=${kutu[1].toFixed(2)}+mod(p.y-${kutu[1].toFixed(2)}+uT*${(o.yon || .3).toFixed(2)}*a.y,H); p.x+=${o.tur === 1 ? '0.' : '.35*sin(uT*.7*a.y+a.x*40.)'}; vA=a; vec4 v=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; gl_PointSize=uP*${(o.boy || .12).toFixed(3)}*a.y*projectionMatrix[1][1]/max(.5,-v.z); }`,
      fragmentShader: `uniform float uT,uK; uniform vec3 uR,uR2; varying vec2 vA; void main(){ vec2 q=gl_PointCoord-.5; float d=length(q)*2.; ${o.tur === 1 ? 'float a=smoothstep(.10,.0,abs(q.x))*smoothstep(.5,.1,abs(q.y));' : o.tur === 2 ? 'float t=uT*1.3*vA.y+vA.x*30.; q=mat2(cos(t),sin(t),-sin(t),cos(t))*q; q.y*=1.4+1.2*abs(sin(t*.8)); float a=smoothstep(.40,.34,length(q)+.10*q.x);' : 'float a=smoothstep(1.,.0,d); a=a*a*.55+smoothstep(.34,.1,d); a*=.55+.45*sin(uT*2.*vA.y+vA.x*50.);'} gl_FragColor=vec4(mix(uR,uR2,vA.x),min(1.,a)*uK);
        #include <colorspace_fragment>
      }` })); m.frustumCulled = false; m.renderOrder = 4; M.g.add(m); const boyut = new THREE.Vector2(); m.onBeforeRender = rr => { u.uP.value = rr.getDrawingBufferSize(boyut).y * .5; }; m.u = u; return m;
  }
  /* altın düş: gece mavisi düş bulutunun içinde kıvılcımın çizdiği resim. yollar 0..100 kare; ciz 0..1, dag 0..1 */
  function dusYap(M, yollar, o) {
    const g = new THREE.Group(); g.position.set(o.x, o.y, o.z); M.g.add(g); const b = o.boy, u = { uT: M.u.uT, uC: { value: 0 }, uD: { value: 0 }, uR: { value: C(o.renk || '#ffd873') } };
    const zem = new THREE.Mesh(new THREE.PlaneGeometry(b * 1.9, b * 1.6), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: u, vertexShader: 'varying vec2 vU; void main(){ vU=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: `varying vec2 vU; uniform float uT,uC,uD; uniform vec3 uR; ${GL}
      void main(){ vec2 q=vU*vec2(1.02,1.04); float a=atan(q.y,q.x), r=length(q); float k=.80+.055*abs(sin(a*4.5+uT*.10))+.02*sin(a*3.-uT*.4); float ac=smoothstep(0.,.35,uC); k*=ac; float n=fb(vU*3.+uT*.1); float da=smoothstep(uD*1.25-.25,uD*1.25,n+.05); float i=smoothstep(k,k-.02,r); vec3 c=mix(vec3(.045,.030,.17),vec3(.12,.07,.36),smoothstep(.9,.1,r)+.25*n); vec2 z=vU*13.; float t=hs(floor(z)); c+=step(.86,t)*smoothstep(.22,.0,length(fract(z)-.5))*(.5+.5*sin(uT*2.+t*60.))*vec3(.7,.6,1.);
        float ke=smoothstep(.035,.0,abs(r-k+.03)); c=mix(c,uR*1.05,ke); float h=smoothstep(k+.22,k,r)*(1.-i); vec3 cc=mix(uR,c,i); gl_FragColor=vec4(cc,(i*.93+h*.34*(1.-i))*da*step(.001,uC));
        #include <colorspace_fragment>
      }` })); zem.renderOrder = 7; g.add(zem);
    const P = [], N = [], L = [], I = [], UC = []; let top = 0, ui = 0; const E = yollar.map(y => { const q = egri(y, false, max(8, y.length * 7)); let l = 0; for (let i = 1; i < q.length; i++) l += Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]); top += l; return q; }); let s = 0;
    for (const q of E) { const bas = P.length / 3; for (let i = 0; i < q.length; i++) { const a = q[max(0, i - 1)], c = q[min(q.length - 1, i + 1)]; let x = c[1] - a[1], y = a[0] - c[0]; const l = Math.hypot(x, y) || 1; x /= l; y /= l; if (i) s += Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]); const uc = min(1, min(i, q.length - 1 - i) / 3 + .35); for (const e of [-1, 1]) { if (e < 0) UC.push(s / top, (q[i][0] / 100 - .5) * b, (q[i][1] / 100 - .5) * b); P.push((q[i][0] / 100 - .5) * b, (q[i][1] / 100 - .5) * b, .02); N.push(x * e * uc, y * e * uc, e); L.push(s / top); } if (i) { const k = bas + i * 2; I.push(k - 2, k - 1, k, k - 1, k + 1, k); } } }
    const cg = new THREE.BufferGeometry(), f = (a, n) => new THREE.Float32BufferAttribute(a, n); cg.setAttribute('position', f(P, 3)); cg.setAttribute('n', f(N, 3)); cg.setAttribute('l', f(L, 1)); cg.setIndex(I);
    const cz = new THREE.Mesh(cg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: u, vertexShader: `attribute vec3 n; attribute float l; varying float vL,vE; uniform float uT,uD; ${GL} void main(){ vL=l; vE=n.z; vec3 p=position; p.xy+=n.xy*${(b * .021).toFixed(4)}; p.y+=${(b * .008).toFixed(4)}*sin(uT*1.6+p.x*2.); float r=hs(floor(position.xy*9.)); p+=uD*uD*vec3((r-.5)*2.4+.8*sin(l*40.),1.2+1.4*r,r*1.2); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,
      fragmentShader: `varying float vL,vE; uniform float uT,uC,uD; uniform vec3 uR; void main(){ float k=smoothstep(uC*1.02,uC*1.02-.01,vL); if(k<.01) discard; float e=abs(vE), uc=smoothstep(.07,.0,uC*1.02-vL)*step(uC,.995); vec3 c=mix(uR,vec3(1.,.97,.80),smoothstep(.55,.1,e)+uc); c*=.92+.16*sin(uT*3.-vL*30.); gl_FragColor=vec4(c,k*smoothstep(1.,.62,e)*(1.-smoothstep(.55,1.,uD)));
        #include <colorspace_fragment>
      }` })); cz.renderOrder = 8; g.add(cz); g.visible = false;
    return { grup: g, uc(v) { const c = u.uC.value; while (ui < UC.length - 3 && UC[ui + 3] < c) ui += 3; return v.set(o.x + UC[ui + 1], o.y + UC[ui + 2], o.z + .1); }, ayar(c, d) { u.uC.value = c; u.uD.value = d; g.visible = c > .001 && d < .995; } };
  }
  function bosalt(S) { const M = S.m2; if (!M) return; S.m2 = null; M.g.removeFromParent(); const m = new Set(); M.g.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material && !(o.material.userData && o.material.userData.ortak)) m.add(o.material); }); m.forEach(a => a.dispose()); }
  const cal = (S, a, o) => { try { S.cal && S.cal(a, o); } catch (e) { MV.hata(e, 'masal_2.ses'); } };
  const dene = (f) => { try { f(); } catch (e) { MV.hata(e, 'masal_2'); } };
  const oynat = (k, a, b) => { if (k) dene(() => k.oynat ? k.oynat(a, b) : k.anim && k.anim(a, b)); };
  /* bir kez: kare içinde u eşiği geçilince */
  const birKez = (S, ad, kosul, f) => { const B = S.m2.bir || (S.m2.bir = {}); if (kosul && !B[ad]) { B[ad] = 1; dene(f); } };
  const izle = S => { const d = S.m2.dus; if (S.kivilcim && d) S.kivilcim.kon(v => d.uc(v)); };
  /* ② ortak düzen: düş çizilir → sis gelir → düş dağılır → gözler mahmurlaşır */
  function dusKare(S, u, dt, poz) {
    const M = S.m2, h = M.h; M.sure(dt); M.dus.ayar(yum(0, .34, u), yum(.60, .92, u)); M.u.uSol.value = yum(.5, .95, u) * .62; sis(S, yum(.42, .9, u) * .85); if (!h) return;
    birKez(S, 'poz1', true, () => { h.poz(poz || 'sevin'); h.goz && h.goz(1); }); birKez(S, 'poz2', u > .58, () => { h.poz('dinle'); cal(S, 'sis_gelir'); }); if (h.goz) h.goz(kar(1, .8, yum(.62, .9, u))); if (h.sis) h.sis(yum(.5, .95, u) * .6);
  }

  const tanit = (ad, o) => { for (const k of o.kareler) k.kam = k.kam.map(a => [a[0] * k.sn].concat(a.slice(1))); MASAL.tanim(ad, o); };
  /* ③ ortak: Feza ile yoldaş gelir. k.hx: kişilerin yürüme hızı motora/karaktere elle verilir */
  const gel = (k, x, z, hiz) => { if (k) dene(() => { const s = k.git(x, z, hiz || 4); if (s && s.catch) s.catch(() => { }); }); };
  const yonel = (k, y, dt, hiz) => { const g = k.grup || k; let d = y - g.rotation.y; d = Math.atan2(sin(d), cos(d)); g.rotation.y += d * (1 - Math.exp(-(hiz || 9) * dt)); };
  /* kıvılcım Feza'nın yanına, fenerine döner */
  const fener = S => { const g = S.m2.f.grup; if (S.kivilcim) { S.kivilcim.boy *= .5; S.kivilcim.guc *= .6; S.kivilcim.kon(v => v.set(g.position.x - .62, g.position.y + 1.12, g.position.z + .1)); } };
  const yonV = new THREE.Vector3();
  const cikis = (S, x) => { const M = S.m2; M.f.gor(true); M.y.gor(true); fener(S); M.f.yer = M.y.yer = .03; M.f.grup.position.x = -x; M.y.grup.position.x = x; };
  const sis = (S, k) => { const M = S.m2; if (S.sis && abs(k - (M.sisK || 0)) > .015) { M.sisK = k; S.sis(k, { sn: 0 }); } };

  /* ══════════ 6. BULUT KALELERİ ══════════ gün doğumu pembesi, gökte yüzen surlar */
  const VUU_DUS = [[[12, 46], [14, 58], [26, 68], [44, 72], [62, 66], [74, 54], [84, 50], [92, 60], [97, 58], [93, 49], [97, 41], [90, 42], [82, 44], [70, 38], [52, 33], [32, 34], [18, 38], [12, 46]], [[13, 48], [24, 44], [36, 46]], [[27, 54], [29, 57], [32, 56]], [[42, 36], [48, 24], [58, 22], [54, 34]], [[40, 73], [38, 82], [28, 86], [30, 92], [40, 92], [46, 88], [56, 92], [62, 86], [52, 82], [42, 82]], [[22, 26], [20, 18]], [[34, 25], [32, 16]], [[46, 18], [44, 9]], [[62, 26], [60, 17]], [[74, 30], [72, 21]], [[28, 5], [31, 11], [35, 5], [31, 7], [28, 5]], [[56, 4], [59, 10], [63, 4], [59, 6], [56, 4]]];
  tanit('bulut_gir', {
    renk: ['#ffb7d8', '#8fa8ff'],
    async kur(S) {
      const M = ortak(S, { gok: { ufuk: '#ffd9a8', alt: '#ff9fb4', orta: '#9d9cf0', ust: '#3f66d0', gunes: [-6.2, -5.2, 2.5, .8], gunesR: '#ffe0a0', bulut: .9, bulutR: '#fff0f4', yildiz: .35, y: 1.4 } }), PU = '#ffd9dc';
      
      let K = new Kagit({ pus: .42, pusR: PU }); const uz = { tas: '#f3c9c4', tas2: '#c9a0d0', cati: '#7f9fe8', cati2: '#b9d0ff', serit: '#ffe9c0', flama: '#ffd26a' };
      for (const [x, y, s, a] of [[-15.5, 7.4, 1, 1], [14.6, 9.4, 1.15, 2], [-5.2, 10.8, .7, 3]]) { kule(K, x - 1.0 * s, y, .8 * s, 1.5 * s, uz); kule(K, x + 1.05 * s, y, .74 * s, 1.2 * s, uz); kule(K, x, y, 1.1 * s, 2.5 * s, uz); K.sekil([[x - 1.7 * s, y - .1], [x + 1.7 * s, y - .1], [x + 1.6 * s, y + .7 * s], [x - 1.6 * s, y + .7 * s]], { r: '#d8a8c8', r2: '#ffe0cc' }); bulut(K, x, y - .35 * s, 5.4 * s, 1.7 * s, a * 7, { r: '#d9b4e4', r2: '#fff4ee' }); }
      deniz(K, -30, 30, .2, 1.7, 11, { r: '#e6b8dc', r2: '#ffe9dc' }); K.ag(M, -25, { kalk: .15 });
      /* büyük kale */
      const R = { tas: '#ffe6c4', tas2: '#d79ab4', cati: '#4d7fe0', cati2: '#9fd0ff', serit: '#ffcf6a', flama: '#ff7f96' }, R2 = Object.assign({}, R, { cati: '#e8607e', cati2: '#ffb0a8', flama: '#ffc94a' });
      K = new Kagit({ pus: .1, pusR: PU }); const bx = 1.2, by = 3.1;
      kule(K, bx, by + 1.2, 1.9, 4.2, R, { pn: 3 }); kule(K, bx - 2.1, by + .6, 1.25, 3.3, R2, { pn: 2 }); kule(K, bx + 2.2, by + .6, 1.3, 3.0, R2, { pn: 2 }); kule(K, bx - 3.9, by, 1.35, 2.3, R, { pn: 2 }); kule(K, bx + 4.1, by, 1.45, 2.6, R, { pn: 2 });
      const mz = [[bx - 5.2, by - .4], [bx + 5.4, by - .4]]; for (let i = 0; i <= 18; i++) { const x = bx + 5.4 - i / 18 * 10.6, y = by + (i % 2 ? 1.35 : 1.75) + .25 * sin(i * .35); mz.push([x, y], [x - .58, y]); } K.sekil(mz, { r: '#d38fb0', r2: '#ffe3c0', golge: .3, altin: .05 });
      const kap = [[bx - .85, by - .4], [bx + .85, by - .4]]; for (let i = 0; i <= 12; i++) { const a = i / 12 * PI; kap.push([bx + cos(a) * .85, by + .75 + sin(a) * .95]); } K.sekil(kap.map(a => [bx + (a[0] - bx) * 1.3, by - .4 + (a[1] - by + .4) * 1.17]), { r: '#ffcf6a', r2: '#fff0b8' }); K.sekil(kap, { r: '#ff9a4a', r2: '#ffe9a0', golge: 0, isik: .8 }); for (let i = 0; i < 6; i++) pencere(K, bx - 3.2 + i * .62 + (i > 2 ? 3.0 : 0), by + .62, .12, .34, i);
      bulut(K, bx - 3.6, by - .8, 6.5, 2.5, 21, { r: '#c7a4ea', r2: '#ffeef0' }); bulut(K, bx + 3.8, by - .9, 6.8, 2.7, 22, { r: '#bfa2ea', r2: '#fff2ec' }); bulut(K, bx, by - 1.35, 7.5, 2.4, 23, { r: '#b89cec', r2: '#fff6f2' }); K.ag(M, -15, { kalk: .45, y: .2 });
      /* yandaki surlar, gökkuşağı köprü */
      K = new Kagit({ pus: .04, pusR: PU }); const G7 = ['#ff7a8a', '#ffb35a', '#ffe66a', '#7de88a', '#6ad0ff', '#a08aff']; G7.forEach((r, i) => { const p = []; for (let j = 0; j <= 30; j++) { const t = j / 30, a = PI * (1 - t); p.push([-3.6 + cos(a) * (3.5 - i * .15), 2.5 + sin(a) * (2.0 - i * .14)]); } K.boru(p, .16, { r, r2: kar2(r, '#ffffff', .25), a: .92 }); });
      for (const [x, y, s, q] of [[-7.6, 2.4, 1.05, 0], [8.0, 3.8, .95, 1]]) { const T = q ? R2 : R; kule(K, x - 1.15 * s, y, .85 * s, 1.9 * s, T, { pn: 1 }); kule(K, x + .95 * s, y, .95 * s, 2.6 * s, q ? R : R2, { pn: 2 }); const m = [[x - 1.9 * s, y - .3], [x + 1.9 * s, y - .3]]; for (let i = 0; i <= 6; i++) { const X = x + 1.9 * s - i / 6 * 3.3 * s, Y = y + (i % 2 ? .72 : .98) * s; m.push([X, Y], [X - .5 * s, Y]); } K.sekil(m, { r: '#cf8fb4', r2: '#ffe3c4', altin: .04 }); bulut(K, x, y - .55 * s, 5.2 * s, 1.9 * s, 31 + q, { r: '#b99cec', r2: '#ffffff' }); }
      K.ag(M, -9.5, { kalk: .8 });
      /* balina kadar bulutlar */
      K = new Kagit({}); bulut(K, -6.8, .9, 6.8, 2.3, 41, { r: '#b49af0', r2: '#fff2f6', tur: 4, sal: .12, faz: 1 }); bulut(K, 6.6, .8, 7.4, 2.6, 42, { r: '#a99af2', r2: '#ffffff', tur: 4, sal: .12, faz: 3 }); K.ag(M, -5.2, { kalk: 1.1 });
      K = new Kagit({}); deniz(K, -15, 15, -.75, 1.15, 51, { r: '#b9a2f2', r2: '#ffffff', golge: .5 }); K.ag(M, -2.6, { kalk: 1.35 });
      K = new Kagit({}); deniz(K, -11, 11, -1.02, 1.05, 52, { r: '#c9a8ee', r2: '#fff4f8', golge: 0 }); for (const [x, s, r] of [[-3.1, .17, '#ff9ac0'], [-2.6, .13, '#ffd86a'], [3.3, .16, '#8fb8ff'], [2.8, .12, '#ff9ac0']]) cicek(K, x, .12, s, r, x); K.ag(M, .6, { kalk: 1.55 });
      K = new Kagit({}); bulut(K, -4.3, .05, 3.4, 1.7, 61, { r: '#7f74d8', r2: '#c9b4f8', golge: .4 }); bulut(K, 4.4, -.05, 3.5, 1.7, 62, { r: '#7a72d8', r2: '#c4b2f8', golge: .4 }); M.on = K.ag(M, 5.0, { kalk: 1.7 });
      /* sayfanın üstü yumuşacık bulut */
      K = new Kagit({}); const yb = (R, n, sx, sy) => { const p = []; for (let i = 0; i < 96; i++) { const a = i / 96 * TAU, q = R * (.93 + .09 * abs(sin(a * n))); p.push([cos(a) * q * sx, -.5 + sin(a) * q * sy]); } return p; }; K.sekil(yb(1, 8, 6.9, 3.7), { r: '#c3a6f0', r2: '#e6c4f0', golge: .25 }); K.sekil(yb(1, 7, 5.9, 3.0), { r: '#dcc6fa', r2: '#ffe6f2', golge: 0 }); K.sekil(yb(1, 6, 4.4, 2.1), { r: '#f6ecff', r2: '#fff8f4', golge: 0 }); yer(K, M, 0, { kalk: .05, y: .03 });
      zerre(M, 90, [-9, 0, -8, 9, 8, 5], { renk: '#fff6d0', renk2: '#ffd0e4', yon: .22, boy: .16 }); M.yagmur = zerre(M, 70, [-3.4, .2, -3, 3.4, 3.4, -.5], { renk: '#8fc8ff', renk2: '#ffffff', yon: -3.4, boy: .34, tur: 1, k: 0, topla: false });
      suru(M, 'kus', [[2, 8.4, -13, 3.2, .35, 0, .24], [2, 8.2, -13, 3.3, .35, .35, .2], [2, 8.7, -13, 3.0, .35, .7, .22], [-6, 6.6, -8, 2.2, -.4, 1, .17], [-6, 6.4, -8, 2.3, -.4, 1.4, .15]], ['#ffffff', '#ffe0ea']);
      M.dus = dusYap(M, VUU_DUS, { x: 0, y: 4.95, z: -.7, boy: 2.5 });
      if (S.koruyucu) try { const h = M.h = await S.koruyucu('vuu', { x: 0, y: -4, z: -2.1, boy: 2.7 }); h.goz && h.goz(1); } catch (e) { MV.hata(e, 'bulut_gir.vuu'); }
      M.f = await S.kisi('feza', { x: -4.2, z: 2.6, yon: PI / 2, boy: 1 }); M.y = await S.kisi('kartal', { x: 5, y: .17, z: 2.4, yon: -PI / 2, boy: 1 }); M.f.gor(false); M.y.gor(false);
    },
    kareler: [
      { sn: 3.6, soz: 'bulut_gir1', kam: [[0, [-1.5, 1.3, 14.5], [0, 2.2, -6]], [.55, [-.4, 3.0, 15.2], [.4, 4.0, -8]], [1, [0, 3.2, 14.6], [.4, 4.1, -8]]], gir(S) { S.kivilcim && S.kivilcim.git([[-3, 3.4, 8], [-1, .6, 5], [.6, .3, 3], [2.4, 2.4, 0], [1.2, 5.4, -4]], 2.8); cal(S, 'sayfa'); }, kare(S, u, dt) { const M = S.m2; M.sure(dt); if (M.h) M.h.grup.position.y = -4; } },
      { sn: 4.1, soz: 'bulut_gir2', kam: [[0, [0, 3.2, 14.6], [.4, 4.1, -8]], [.34, [.5, 3.0, 12.6], [0, 3.3, -2]], [1, [-.4, 3.0, 11.8], [0, 3.3, -2]]], gir(S) { cal(S, 'sihir'); izle(S); }, kare(S, u, dt) { const M = S.m2; dusKare(S, u, dt, 'sevin'); if (M.h) { M.h.grup.position.y = kar(-4, .42, yum(0, .16, u)) + .1 * sin(S.t * 1.2); if (u > .2 && u < .5) birKez(S, 'puskur', 1, () => M.h.puskur && M.h.puskur(1.2)); } M.yagmur.u.uK.value = .8 * yum(.22, .34, u) * (1 - yum(.55, .72, u)); } },
      { sn: 3.5, soz: 'bulut_gir3', kam: [[0, [-.4, 3.0, 11.8], [0, 3.3, -2]], [.34, [.3, 1.7, 9.6], [0, 1.15, 2]], [.68, [.4, 1.6, 9.0], [0, 1.25, 2]], [1, [0, 1.3, 7.6], [0, 1.0, -2]]], gir(S) { const M = S.m2; S.dalis([0, .8, -2.4]); oynat(M.y, 'suzul'); },
        kare(S, u, dt) {
          const M = S.m2, f = M.f, k = M.y; M.sure(dt); M.dus.ayar(0, 1); M.u.uSol.value = kar(.62, .2, yum(0, .4, u)); sis(S, kar(.85, .3, yum(0, .4, u))); if (M.h) { const w = yum(.0, .4, u); M.h.grup.position.set(0, kar(.42, 1.7, w), kar(-2.1, -7.5, w)); }
          birKez(S, 'gel', true, () => { cikis(S, 3.9); gel(f, -.62, f.grup.position.z, 4.6); gel(k, .72, k.grup.position.z, 4.4); }); birKez(S, 'kon', u > .30, () => oynat(k, 'kon')); yonel(f, u < .28 ? PI / 2 : u < .66 ? .75 : PI, dt); yonel(k, u < .3 ? -PI / 2 : u < .66 ? -.5 : PI, dt);
          birKez(S, 'selam', u > .40, () => { oynat(k, 'goster', { hedef: new THREE.Vector3().setFromMatrixPosition(f.grup.matrixWorld) }); oynat(f, 'sevin1'); }); birKez(S, 'kalk', u > .64, () => { oynat(k, 'suzul'); oynat(f, 'atlayis'); cal(S, 'zipla'); });
          const w = yum(.66, .98, u); f.grup.position.z = 2.6 - w * 3; k.grup.position.z = 2.4 - w * 3.4; f.yuk = 4 * w * (1 - w) * 1.1;
        } }
    ]
  });

  /* yere serili katman: yolun y'si izleyiciden uzağa gider */
  /* sayfanın kıvrımına oturur: üçgenler enine bölünür, yükseklik kitaptan alınır (S.kitap.yer) */
  function kivir(K, S) {
    const P = K.P, R = K.R, A = K.A, U = K.U, orta = new Map(), H = S.kitap && S.kitap.yer, son = [], boy = (a, b) => { const x = P[a * 3], y = P[b * 3], q = abs(x - y); return min(abs(x), abs(y)) > 8 ? 0 : q > (min(abs(x), abs(y)) < 1.2 || x * y < 0 ? .22 : .55) ? q : 0; };
    const bol = (a, b) => { const k = a < b ? a * 1e6 + b : b * 1e6 + a; let i = orta.get(k); if (i === undefined) { i = P.length / 3; for (const [D, n] of [[P, 3], [R, 4], [A, 4], [U, 2]]) for (let j = 0; j < n; j++) D.push((D[a * n + j] + D[b * n + j]) / 2); orta.set(k, i); } return i; };
    const yig = K.I.slice(); while (yig.length) { const c = yig.pop(), b = yig.pop(), a = yig.pop(), x = boy(a, b), y = boy(b, c), z = boy(c, a), q = max(x, y, z); if (!q) son.push([a, b, c]); else if (q === x) { const m = bol(a, b); yig.push(a, m, c, m, b, c); } else if (q === y) { const m = bol(b, c); yig.push(a, b, m, a, m, c); } else { const m = bol(c, a); yig.push(a, b, m, m, b, c); } }
    son.reverse(); K.I = [].concat(...son); for (let i = 0; i < P.length; i += 3) P[i + 2] = P[i + 2] * .01 + (H ? H(P[i], 0) : 0);
  }
  const yer = (K, M, z, o) => { kivir(K, M.S); const m = K.ag(M, z, o); m.material = M.yerM; m.rotation.x = -PI / 2; if (o && o.kalk !== undefined) M.kalkan[M.kalkan.length - 1].tur = 'boy'; return m; };
  const dik = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];

  /* ══════════ 7. KAYIP KÜTÜPHANE ══════════ sıcak kehribar, uçan kitaplar, dönen merdivenler */
  const DERI = ['#3fa89a', '#d8604a', '#5a7ad0', '#e0a040', '#8a5ac0', '#c84a72', '#4f9a5a', '#f0d0a0'];
  function raf(K, x0, x1, y0, y1, satir, tohum, inc) {
    const r = MV.rasgele(tohum), h = (y1 - y0) / satir; K.sekil(dik(x0 - .14, y0 - .1, x1 + .14, y1 + .14), { r: '#7a3f42', r2: '#b06a4c', altin: .035 }); K.sekil(dik(x0, y0, x1, y1), { r: '#4a2440', r2: '#6a3444', golge: 0, kenar: 0 });
    for (let i = 0; i < satir; i++) { const y = y0 + i * h; let x = x0 + .05; while (x < x1 - .12) { let w = (.13 + .15 * r()) * inc; if (x + w > x1 - .04) break; const q = r(); if (q < .07) { x += w * 1.6; continue; } const b = h * (.55 + .3 * r()), c = DERI[r() * 8 | 0], e = q > .92 ? .16 * b : 0; K.sekil([[x, y + .07], [x + w, y + .07], [x + w + e, y + .07 + b], [x + e, y + .07 + b]], { r: kar2(c, '#3a1c3a', .28), r2: c, golge: 0, kenar: MV.pc ? .018 : 0 }); if (r() > .45) K.sekil([[x + .02 + e * .7, y + .07 + b * .70], [x + w - .02 + e * .7, y + .07 + b * .70], [x + w - .02 + e * .78, y + .07 + b * .80], [x + .02 + e * .78, y + .07 + b * .80]], { r: '#ffd873', golge: 0, kenar: 0 }); x += w + .02 + e; } K.sekil(dik(x0 - .06, y - .035, x1 + .06, y + .075), { r: '#a8603f', r2: '#d99a60', golge: .07, kenar: .02 }); }
  }
  /* kemerli raf kapısı: iki sütun raf + üstte kemer */
  function kemer(K, bos, en, yuk, satir, tohum, inc) {
    for (const s of [-1, 1]) { const a = s < 0 ? -bos - en : bos, b = s < 0 ? -bos : bos + en; raf(K, a, b, 0, yuk, satir, tohum + s, inc); }
    const p = [], q = [], n = 26, R = bos + .1; for (let i = 0; i <= n; i++) { const a = PI * i / n; p.push([cos(a) * R, yuk + sin(a) * R * .72]); q.push([cos(a) * (R + .75 * inc), yuk + sin(a) * (R * .72 + .75 * inc)]); }
    const W = bos + en + 6; K.sekil([[-W, yuk], [-R - .75 * inc, yuk]].concat(q.slice().reverse().slice(1, -1), [[R + .75 * inc, yuk], [W, yuk], [W, yuk + 9], [-W, yuk + 9]]), { r: '#7a4050', r2: '#4a2648', golge: .2 }); K.sekil(p.concat(q.slice().reverse()), { r: '#b06a4a', r2: '#eab070', altin: .04, golge: .3 }); K.sekil(cember(0, yuk + R * .72 + .38 * inc, .36 * inc, 20), { r: '#ffb648', r2: '#fff0b0', isik: .6 });
  }
  function sarmal(M, h, r, n, x, y, z, yon) { // dönen merdiven: gerçek üç boyut
    const K = new Kagit({}), q = {}, d4 = (a, b, c, d, k) => { const s = K.P.length / 3; for (const v of [a, b, c, d]) K.nk(v[0], v[1], v[2], k, 1, q); K.I.push(s, s + 1, s + 2, s, s + 2, s + 3); }, U = C('#e8b478'), A = C('#a8603f'), T = C('#ffd873'), G = C('#7a3f42');
    for (let i = 0; i < 10; i++) { const a = i / 10 * TAU, b = (i + 1) / 10 * TAU; d4([cos(a) * .16, -.6, sin(a) * .16], [cos(b) * .16, -.6, sin(b) * .16], [cos(b) * .16, h + .8, sin(b) * .16], [cos(a) * .16, h + .8, sin(a) * .16], i % 2 ? A : U); }
    const p = (a, R, Y) => [cos(a) * R, Y, sin(a) * R]; for (let i = 0; i < n; i++) { const a = i * .36, b = a + .42, Y = h * i / n, e = h / n * .55; d4(p(a, .1, Y), p(a, r, Y), p(b, r, Y), p(b, .1, Y), i % 2 ? U : C('#d99a60')); d4(p(a, .1, Y - e), p(a, r, Y - e), p(a, r, Y), p(a, .1, Y), A); d4(p(a, r, Y - e), p(b, r, Y - e), p(b, r, Y), p(a, r, Y), G); const c = a + .36, Y2 = h * (i + 1) / n; d4(p(a, r, Y + .62), p(c, r, Y2 + .62), p(c, r, Y2 + .72), p(a, r, Y + .72), T); d4(p(a, r, Y), p(a + .05, r, Y), p(a + .05, r, Y + .66), p(a, r, Y + .66), T); }
    const m = K.ag(M, z, { x, y, kalk: .9, kalkTur: 'cik' }); M.don.push(dt => { m.rotation.y += dt * .22 * yon; }); return m;
  }
  const YELE_DUS = [[[34, 62], [28, 70], [32, 78], [28, 84], [38, 88], [44, 95], [52, 90], [61, 95], [66, 87], [75, 84], [71, 76], [76, 69], [69, 62], [68, 54]], [[34, 62], [35, 54], [42, 50]], [[42, 76], [44, 71], [49, 71], [50, 76], [48, 80], [43, 79], [42, 76]], [[56, 76], [57, 71], [62, 71], [63, 76], [60, 80], [56, 79], [56, 76]], [[50, 76], [53, 78], [56, 76]], [[50, 67], [53, 64], [56, 67]], [[44, 62], [48, 58], [53, 61], [58, 58], [62, 62]], [[53, 40], [44, 46], [30, 44], [28, 28], [42, 29], [53, 24], [64, 29], [78, 28], [76, 44], [62, 46], [53, 40], [53, 24]], [[34, 38], [46, 39]], [[34, 34], [46, 35]], [[60, 39], [72, 38]], [[60, 35], [72, 34]], [[10, 20], [8, 28], [13, 32], [18, 31], [24, 32], [27, 26], [25, 17], [17, 13], [10, 20]], [[14, 24], [15, 24.5]], [[21, 24], [22, 24.5]], [[82, 20], [80, 28], [85, 32], [90, 31], [95, 30], [97, 24], [94, 16], [87, 13], [82, 20]], [[86, 24], [87, 24.5]], [[92, 24], [93, 24.5]]];
  function yavruAslan(K, x, y, s, faz) { const o = { golge: .06, kenar: .03, sal: .15, faz }; K.sekil(egri([[x - .34 * s, y], [x - .4 * s, y + .5 * s], [x, y + .8 * s], [x + .4 * s, y + .5 * s], [x + .34 * s, y]], true), Object.assign({ r: '#d98a3a', r2: '#ffc56a' }, o)); K.boru(egri([[x + .3 * s, y + .08 * s], [x + .7 * s, y + .12 * s], [x + .74 * s, y + .5 * s]]), [.12 * s, .07 * s], Object.assign({ r: '#ffc56a', r2: '#c8683a' }, o)); for (const d of [-1, 1]) K.sekil(cember(x + d * .3 * s, y + 1.32 * s, .17 * s, 14), Object.assign({ r: '#e8963f', r2: '#ffb85a' }, o)); K.sekil(cember(x, y + 1.02 * s, .44 * s, 26, .4 * s), Object.assign({ r: '#f0a048', r2: '#ffd98a' }, o)); for (const d of [-1, 0, 1]) K.boru(egri([[x + d * .13 * s, y + 1.36 * s], [x + d * .11 * s, y + 1.2 * s], [x + d * .10 * s, y + 1.1 * s]]), [.07 * s, .03 * s], Object.assign({}, o, { r: '#c8683a', kenar: 0 })); }

  tanit('kitap_gir', {
    renk: ['#ffb35a', '#8a3f5a'],
    async kur(S) {
      const M = ortak(S, { gok: { ufuk: '#ffd89a', alt: '#e8905a', orta: '#8a4668', ust: '#3a2050', y: 1 } }); 
      /* en arkada yuvarlak ay penceresi */
      let K = new Kagit({ pus: .12, pusR: '#ffb87a' }); K.sekil(dik(-26, -1, 26, 24), { r: '#a85a58', r2: '#5a2c58', golge: 0 }); K.sekil(cember(0, 8.2, 5.3, 60), { r: '#d99a60', r2: '#ffe0a0', altin: .1, golge: .6 }); K.sekil(cember(0, 8.2, 4.7, 60), { r: '#8f8af0', r2: '#2f3fa8', golge: 0 }); K.sekil(cember(1.3, 9.2, 1.45, 40), { r: '#fff0c0', r2: '#ffffff', golge: 0, isik: .5 }); const r0 = MV.rasgele(9); for (let i = 0; i < 26; i++) { const a = r0() * TAU, q = 4.4 * Math.sqrt(r0()); K.sekil(cember(cos(a) * q, 8.2 + sin(a) * q, .05 + .05 * r0(), 6), { r: '#fff6d0', golge: 0, kenar: 0, isik: 1, faz: i }); }
      deniz(K, -4.2, 4.2, 4.6, .8, 3, { r: '#8f86e8', r2: '#c9c0ff', golge: .2, yb: 4.4 }); for (let i = 0; i < 8; i++) { const a = i / 8 * PI; K.boru([[-cos(a) * 4.8, 8.2 - sin(a) * 4.8], [cos(a) * 4.8, 8.2 + sin(a) * 4.8]], .16, { r: '#c98050', r2: '#ffd98a' }); } K.sekil(cember(0, 8.2, .8, 30), { r: '#ffb648', r2: '#fff0b0', altin: .05 }); raf(K, -19, -7, 0, 15, 9, 71, 1.7); raf(K, 7, 19, 0, 15, 9, 72, 1.7); raf(K, -6.4, 6.4, 0, 2.4, 2, 73, 1.6); K.ag(M, -24, { kalk: .1 });
      K = new Kagit({ pus: .07, pusR: '#ff9a6a' }); kemer(K, 5.6, 7, 9.2, 7, 81, 1.35); K.ag(M, -17, { kalk: .4 });
      K = new Kagit({}); kemer(K, 4.9, 6.5, 7.6, 7, 91, 1.1); K.ag(M, -11, { kalk: .7 });
      K = new Kagit({ golgeR: '#2a1240' }); kemer(K, 4.6, 6, 6.6, 7, 95, .9); K.ag(M, -6, { kalk: 1.0 });
      sarmal(M, 9, 1.25, 32, -3.7, .4, -13.5, 1); sarmal(M, 10, 1.3, 34, 3.8, -.2, -14.5, -1); 
      /* halı ve döşeme */
      K = new Kagit({}); for (let i = 0; i < 14; i++) K.sekil(dik(-14 + i * 2, -4.3, -12 + i * 2, 26), { r: i % 2 ? '#c98a5a' : '#b9784c', r2: '#8a4a48', golge: 0, kenar: .04 }); K.sekil(dik(-2.7, -4.3, 2.7, 26), { r: '#c84a58', r2: '#8a2c50', altin: .12, golge: .3, kenar: .06 }); for (let i = 0; i < 9; i++) { const y = -2.9 + i * 3; K.sekil([[0, y - 1], [.9, y], [0, y + 1], [-.9, y]], { r: '#e8705a', r2: '#d8504f', altin: .06, golge: 0 }); } yer(K, M, 0, { kalk: .05, y: .03 });
      /* asılı fenerler */
      K = new Kagit({}); for (const [x, y, s] of [[-2.6, 5.6, .55], [2.9, 6.1, .6], [-4.7, 4.6, .5], [5.0, 4.9, .5]]) { K.boru([[x, y], [x, y + 9]], .035, { r: '#ffd873', r2: '#a8603f' }); K.sekil(cember(x, y - s * .2, s * 1.5, 26), { r: '#ffb648', golge: 0, kenar: 0, isik: 0 }); const b = K.R.length; for (let i = b - 26 * 4; i < b; i += 4) K.R[i + 3] = .16; K.sekil(egri([[x - s * .5, y - s * .6], [x - s * .62, y], [x - s * .3, y + s * .5], [x + s * .3, y + s * .5], [x + s * .62, y], [x + s * .5, y - s * .6]], true), { r: '#ffae48', r2: '#fff3b8', isik: .8, faz: x, golge: 0, altin: .02 }); K.sekil(dik(x - s * .34, y + s * .44, x + s * .34, y + s * .62), { r: '#a8603f', r2: '#ffd873', golge: 0 }); } K.ag(M, -3.6, { kalk: 1.2, kalkTur: 'in' });
      /* önde kitap yığınları */
      K = new Kagit({}); const ry = MV.rasgele(5); for (const [x, n, s] of [[-3.55, 6, 1], [3.75, 5, 1], [-4.5, 9, 1], [4.7, 8, 1]]) { let y = 0; for (let i = 0; i < n; i++) { const w = (1.15 + .3 * ry()) * s, h = .22 + .1 * ry(), e = (ry() - .5) * .3, c = DERI[ry() * 8 | 0]; K.sekil(dik(x - w / 2 + e, y, x + w / 2 + e, y + h), { r: kar2(c, '#2a1240', .3), r2: c, golge: .08, kenar: .03 }); K.sekil(dik(x - w / 2 + e + .1, y + .05, x + w / 2 + e + .02, y + h - .05), { r: '#ffe9c0', r2: '#fff8e4', golge: 0, kenar: .012 }); y += h; } } M.on = K.ag(M, 2.0, { kalk: 1.4 });
      K = new Kagit({}); yavruAslan(K, -1.75, 0, .62, 1); yavruAslan(K, 1.8, 0, .58, 2); yavruAslan(K, 2.55, 0, .5, 4); M.yavru = K.ag(M, .4, { kalk: 3.4 });
      const L = [], r = MV.rasgele(31); for (let i = 0; i < 26; i++) L.push([kar(-3, 3, r()), kar(3.4, 9.4, r()), kar(-14, -2.5, r()), 1.4 + 2.6 * r(), (r() > .5 ? 1 : -1) * (.35 + .3 * r()), r() * TAU, .2 + .16 * r()]); suru(M, 'kitap', L, DERI);
      zerre(M, 110, [-7, 0, -10, 7, 8, 5], { renk: '#ffe9a0', renk2: '#ffb35a', yon: .18, boy: .13 });
      M.dus = dusYap(M, YELE_DUS, { x: 0, y: 5.3, z: .1, boy: 2.6 });
      /* ③ dev kitap: iki kapak menteşeden açılır, içinden ışık */
      const g = M.dev = new THREE.Group(); g.position.set(0, -4, -.6); M.g.add(g); K = new Kagit({}); K.sekil(cember(0, 1.75, 1.9, 40, 1.9), { r: '#ffd873', r2: '#fff6cc', golge: 0, kenar: 0, isik: .5 }); let b0 = K.R.length; for (let i = b0 - 40 * 4; i < b0; i += 4) K.R[i + 3] = .55; K.sekil(dik(-1.35, .15, 1.35, 3.35), { r: '#fff3c8', r2: '#ffffff', golge: 0, isik: .5 }); const iz = K.ag(M, 0); g.add(iz);
      M.kapak = [-1, 1].map(s => { const k = new Kagit({}); k.sekil(dik(min(0, s * 1.5), 0, max(0, s * 1.5), 3.5), { r: '#8a2c50', r2: '#c84a58', altin: .06, golge: .2 }); k.sekil(dik(min(0, s * 1.38), .1, max(0, s * 1.38), 3.4), { r: '#f4d9a8', r2: '#fff6dc', golge: 0 }); for (let i = 0; i < 6; i++) k.boru([[s * .25, 1.35 - i * .19], [s * (i === 5 ? .8 : 1.18), 1.35 - i * .19]], .05, { r: '#c9a47a' }); if (s < 0) { k.sekil(egri([[-1.15, 1.9], [-.95, 2.5], [-.6, 2.2], [-.35, 2.8], [-.2, 1.9]], true), { r: '#6fc0a0', r2: '#b8f0c0', golge: .05 }); k.sekil(cember(-.95, 2.95, .2, 18), { r: '#ffb648', r2: '#ffe9a0', golge: 0 }); } else { k.sekil([[.3, 2.05], [1.1, 2.05], [.95, 1.8], [.45, 1.8]], { r: '#a8603f', golge: .04 }); k.sekil([[.68, 2.1], [.68, 2.95], [.3, 2.2]], { r: '#d8604a', r2: '#ff9a7a', golge: .04 }); k.sekil([[.74, 2.1], [.74, 2.8], [1.05, 2.2]], { r: '#5a7ad0', r2: '#9ab8ff', golge: .04 }); } const m = k.ag(M, 0); g.add(m); m.position.z = .06; return m; }); g.visible = false;
      if (S.koruyucu) try { const h = M.h = await S.koruyucu('yele', { x: 0, y: 0, z: -3.2, boy: 3.5 }); } catch (e) { MV.hata(e, 'kitap_gir.yele'); }
      M.f = await S.kisi('feza', { x: -4.4, z: 3.1, yon: PI / 2, boy: 1 }); M.y = await S.kisi('bilbo', { x: 4.6, z: 3, yon: -PI / 2, boy: .9 }); M.f.gor(false); M.y.gor(false);
    },
    kareler: [
      { sn: 3.8, soz: 'kitap_gir1', kam: [[0, [2.4, 1.0, 12.5], [0, 2.4, -8]], [.6, [.6, 3.0, 14], [0, 4.6, -10]], [1, [0, 3.1, 13], [0, 4.4, -10]]], gir(S) { S.kivilcim && S.kivilcim.git([[3, 3.2, 8], [1.4, .4, 5], [-1.6, 1.6, 0], [2.6, 4.6, -5], [0, 6.2, -9]], 3); cal(S, 'sayfa'); }, kare(S, u, dt) { const M = S.m2; M.sure(dt); if (M.h) M.h.grup.position.y = kar(-5, 0, yum(.52, .86, u)); } },
      { sn: 4.2, soz: 'kitap_gir2', kam: [[0, [0, 3.1, 13], [0, 4.4, -10]], [.32, [.9, 2.9, 13], [0, 3.5, -2]], [1, [-.5, 2.9, 12.3], [0, 3.45, -2]]], gir(S) { cal(S, 'sihir'); izle(S); }, kare(S, u, dt) { const M = S.m2; if (M.h) M.h.grup.position.y = 0; dusKare(S, u, dt, 'sevin'); } },
      { sn: 3.6, soz: 'kitap_gir3', kam: [[0, [-.5, 2.9, 12.3], [0, 3.45, -2]], [.3, [.2, 1.6, 9.4], [0, 1.25, 1]], [.66, [0, 1.7, 9.0], [0, 1.5, 0]], [1, [0, 1.8, 7.6], [0, 1.8, -2]]], gir(S) { const M = S.m2; S.dalis([0, 1.85, -.8]); M.dev.visible = true; },
        kare(S, u, dt) {
          const M = S.m2, f = M.f, k = M.y; M.sure(dt); M.dus.ayar(0, 1); M.u.uSol.value = kar(.62, .15, yum(0, .4, u)); sis(S, kar(.85, .2, yum(0, .4, u))); M.yavru.position.y = -2 * yum(.0, .25, u);
          birKez(S, 'gel', true, () => { cikis(S, 3.9); gel(f, -.95, f.grup.position.z, 4.6); gel(k, .25, k.grup.position.z, 4.4); }); birKez(S, 'kos', true, () => k.oynat && oynat(k, 'kokla')); yonel(f, u < .56 ? (u < .25 ? PI / 2 : 1.0) : PI, dt); yonel(k, u < .56 ? -PI / 2 : PI, dt);
          birKez(S, 'yala', u > .34, () => { oynat(k, 'sevin'); oynat(f, 'sevin1'); cal(S, 'hav'); });
          const a = yum(.36, .54, u), b = yum(.5, .70, u); M.dev.position.y = kar(-4, .12, a) + .06 * sin(S.t * 2); M.kapak[0].rotation.y = kar(1.5, .14, b); M.kapak[1].rotation.y = kar(-1.5, -.14, b); M.u.uAydin.value = .4 * b; if (M.h) M.h.grup.position.z = -3.2 - 1.5 * a;
          const w = yum(.66, .92, u); f.grup.position.z = 3.1 - w * 3.4; k.grup.position.z = 3 - w * 3.2; if (w > 0) f.grup.position.x = kar(-.95, -.35, w); f.yuk = 4 * w * (1 - w) * .7; k.yuk = f.yuk * .8; birKez(S, 'atla', u > .66, () => { oynat(f, 'atlayis'); cal(S, 'zipla'); });
        } }
    ]
  });

  /* ══════════ 8. EJDERHA VADİSİ ══════════ kızıl-altın akşam, yuvalar, altın ırmaklar */
  const YUM = ['#ff9a8a', '#8fe0d0', '#c8a8ff', '#ffd98a'];
  function yavruBas(K, x, y, s, r, faz) { const o = { golge: .05, kenar: .02, sal: .5, faz }; for (const d of [-1, 1]) K.sekil([[x + d * .16 * s, y + .3 * s], [x + d * .34 * s, y + .62 * s], [x + d * .30 * s, y + .22 * s]], Object.assign({ r: '#ffe6b0' }, o)); K.sekil(egri([[x - .3 * s, y - .3 * s], [x - .36 * s, y + .12 * s], [x, y + .42 * s], [x + .36 * s, y + .12 * s], [x + .3 * s, y - .3 * s]], true), Object.assign({ r: kar2(r, '#8a2f5f', .25), r2: r }, o)); for (const d of [-1, 1]) { K.sekil(cember(x + d * .15 * s, y + .14 * s, .1 * s, 12), Object.assign({}, o, { r: '#ffffff', golge: 0, kenar: 0 })); K.sekil(cember(x + d * .14 * s, y + .13 * s, .058 * s, 10), Object.assign({}, o, { r: '#3a1c4a', golge: 0, kenar: 0 })); } K.sekil(cember(x, y - .06 * s, .17 * s, 14, .1 * s), Object.assign({}, o, { r: '#ffe0c0', golge: 0, kenar: 0 })); }
  function yuva(K, x, y, s, tohum, bas) { const r = MV.rasgele(tohum); if (bas) yavruBas(K, x + (r() - .5) * .5 * s, y + .42 * s, .85 * s, ['#ff8a6a', '#7fd0c0', '#b89aff'][tohum % 3], tohum); for (let i = 0; i < 3; i++) { const e = x + (i - 1) * .42 * s; if (bas && i === 1) continue; K.sekil(cember(e, y + .28 * s, .2 * s, 16, .28 * s), { r: YUM[(tohum + i) % 4], r2: '#fff4dc', golge: .04, kenar: .025, isik: .35, faz: tohum + i }); } K.sekil(egri([[x - .85 * s, y + .22 * s], [x - .6 * s, y - .28 * s], [x, y - .42 * s], [x + .6 * s, y - .28 * s], [x + .85 * s, y + .22 * s], [x, y + .08 * s]], true), { r: '#7a4252', r2: '#d9a56a', golge: .12 * s }); for (let i = 0; i < 5; i++) { const a = -.24 + i * .1; K.boru(egri([[x - .74 * s, y + (a + .14) * s], [x, y + (a - .08) * s], [x + .74 * s, y + (a + .16 + .05 * (r() - .5)) * s]]), .045 * s, { r: i % 2 ? '#f0c88a' : '#a8684a' }); } }
  function yamac(K, yon, x, genis, basamak, tohum, o) { const r = MV.rasgele(tohum), T = []; for (let b = basamak.length - 1; b >= 0; b--) { const [dx, y] = basamak[b], p = [[x + yon * genis, -3], [x + yon * genis, y + .5]], X = x + dx * yon; const n = 7; for (let i = n; i >= 0; i--) { const t = i / n; p.push([X + yon * t * (genis - dx) + 0, y + .28 * sin(i * 2.1 + b) * t + .15 * r()]); } p.push([X - yon * .22, y - .35], [X + yon * .12, y - 1.0], [X - yon * .12, y - 1.8], [X + yon * .1, y - 3.2], [X - yon * .05, -3]); K.sekil(p, { r: kar2(o.r, o.r3 || '#5a2a5a', b * .1), r2: kar2(o.r2, '#ffd98a', .1 * b), golge: .45, y0: y - 4, y1: y + .4 }); for (let i = 0; i < 3; i++) { const Y = y - .7 - i * .75; K.boru(egri([[X + yon * .1, Y], [X + yon * 1.2, Y + .12], [X + yon * 2.6, Y - .08], [X + yon * genis, Y + .1]]), [.05, .12], { r: kar2(o.r2, '#ffe0a0', .3), r2: o.r, a: .6 }); } T.push([X, y]); } return T; }
  const ALAZ_DUS = [[[20, 60], [28, 66], [36, 62], [46, 66], [56, 62], [66, 54], [78, 52], [90, 58], [97, 52]], [[20, 60], [12, 62], [6, 57], [12, 53], [22, 54], [32, 50], [46, 48], [60, 48], [78, 52]], [[12, 60], [14, 60.5]], [[24, 65], [30, 73]], [[38, 63], [34, 80], [44, 93], [50, 84], [60, 88], [60, 78], [68, 76], [56, 62]], [[44, 93], [47, 66]], [[60, 88], [51, 65]], [[16, 26], [22, 30], [30, 27], [38, 22], [44, 24]], [[16, 26], [11, 25], [16, 21], [28, 20], [38, 22]], [[24, 29], [24, 39], [33, 36], [31, 27]], [[50, 34], [56, 38], [64, 35], [72, 30], [77, 32]], [[50, 34], [45, 33], [50, 29], [62, 28], [72, 30]], [[58, 37], [58, 46], [67, 43], [65, 35]], [[62, 14], [68, 18], [76, 15], [83, 11], [88, 13]], [[62, 14], [57, 13], [62, 9], [74, 9], [83, 11]], [[70, 17], [70, 26], [78, 23], [77, 15]]];

  tanit('vadi_gir', {
    renk: ['#ff7a5a', '#a8406a'],
    async kur(S) {
      const M = ortak(S, { gok: { ufuk: '#ffe08a', alt: '#ff9a5a', orta: '#d8507a', ust: '#5a2a7a', gunes: [0, -7.6, 4.2, 1], gunesR: '#ffe9a0', bulut: .7, bulutR: '#ffb08a', yildiz: .5, y: -6.5 } }), PU = '#ffb070'; 
      let K = new Kagit({ pus: .5, pusR: PU }); const dg = (x0, x1, y, a, t) => { const r = MV.rasgele(t), L = []; for (let i = 0; i < 9; i++) L.push([kar(x0, x1, (i + r() * .7) / 9), a * (.5 + r()), 1.4 + 1.8 * r()]); return sirt(x0, x1, 110, x => { let b = 0; for (const q of L) { const d = 1 - abs(x - q[0]) / q[2]; if (d > 0) b = max(b, q[1] * (d < .85 ? d : .85 + (d - .85) * .3)); } return y + b * (1 - .55 * Math.exp(-x * x * .03)); }, -6); }; K.sekil(dg(-30, 30, 1.6, 6.5, 4), { r: '#e88a7a', r2: '#a85a9a', y0: 0, y1: 8 }); K.sekil(dg(-30, 30, .8, 5, 8), { r: '#e07a6a', r2: '#b85a80', y0: 0, y1: 6 }); K.ag(M, -26, { kalk: .1 });
      /* yamaçlar */
      const Y = { r: '#a04a68', r2: '#f09a6a' }; let T;
      K = new Kagit({ pus: .22, pusR: PU }); for (const s of [-1, 1]) { T = yamac(K, s, s * 4.0, 16, [[0, 2.4], [1.3, 4.6], [2.9, 7.2], [4.6, 9.8]], 11 + s, Y); T.forEach(([x, y], i) => { for (let j = 0; j < 3; j++) yuva(K, x + s * (.7 + j * 1.55), y + .32 + .1 * j, .52, i * 5 + j + (s > 0 ? 2 : 0), (i + j) % 2 === 0); }); } 
      const cag = (K, x, y0, y1, w, faz) => { K.boru([[x, y1 + .1], [x + .05, y1 - .1], [x, (y0 + y1) / 2], [x - .05, y0]], t => w * (.8 + .5 * t), { r: '#ffb02e', r2: '#ffd257', sal: 1.2, faz, tur: 1 }); for (let i = 0; i < 5; i++) K.sekil(cember(x + (i - 2) * w * .3, y0 + .06 * (i % 2), w * .26, 14), { r: '#ffd257', r2: '#fff6c8', golge: 0, kenar: .02, isik: .4, faz: i }); }; cag(K, -4.9, -.2, 4.5, .8, 1); cag(K, 6.3, .2, 7.1, .9, 3); K.ag(M, -14, { kalk: .4 });
      K = new Kagit({ pus: .06, pusR: PU }); T = yamac(K, -1, -4.6, 14, [[0, 1.9], [1.1, 4.0], [2.3, 6.4]], 21, { r: '#8a3f68', r2: '#e8885f' }); T.forEach(([x, y], i) => { for (let j = 0; j < 2; j++) yuva(K, x - (.8 + j * 1.75), y + .4, .66, i * 3 + j, j === i % 2); }); T = yamac(K, 1, 4.7, 14, [[0, 2.5], [1.2, 5.0], [2.5, 7.4]], 23, { r: '#8a3f68', r2: '#e8885f' }); T.forEach(([x, y], i) => { for (let j = 0; j < 2; j++) yuva(K, x + (.8 + j * 1.75), y + .4, .66, i * 3 + j + 1, j !== i % 2); }); cag(K, 5.35, 0, 2.5, .7, 5); K.ag(M, -8, { kalk: .75 });
      /* yer ve altın ırmak */
      K = new Kagit({}); K.sekil(dik(-20, -4.3, 20, 25), { r: '#d98a68', r2: '#f0b070', golge: 0, kenar: 0 }); const ir = egri([[.6, -4.3], [-.6, -2.4], [-2.5, 0], [-2.2, 4], [1.8, 8], [2.0, 12], [-.8, 16], [0, 25]], false, 70); K.boru(ir, [3.3, 2.6], { r: '#8a3f5a', r2: '#b8605a' }); K.boru(ir, [2.95, 2.3], { r: '#ffe9a0', r2: '#ffd98a' }); K.boru(ir, [2.7, 2.1], { r: '#ffb02e', r2: '#ffd257', sal: .7, tur: 2 }); const rt = MV.rasgele(6); for (let i = 0; i < 26; i++) { const x = (rt() > .5 ? 1 : -1) * (3.2 + 5 * rt()), y = -4 + 16 * rt(); K.sekil(cember(x, y, .2 + .3 * rt(), 9), { r: '#c8705f', r2: '#f0b888', golge: .1 }); } yer(K, M, 0, { kalk: .05, y: .03 });
      /* önde kayalar, yuva */
      K = new Kagit({}); for (const s of [-1, 1]) { K.sekil(egri([[s * 6.5, -.6], [s * 6.5, 1.5], [s * 4.6, 1.15], [s * 3.4, .55], [s * 2.9, -.6]], true), { r: '#6a2f5f', r2: '#c8606a', golge: .4 }); } yuva(K, -3.9, 1.05, .8, 1, true); yuva(K, 4.1, 1.1, .8, 3, true); M.on = K.ag(M, 1.8, { kalk: 1.4 });
      suru(M, 'kus', [[-2, 7.6, -11, 3.4, .32, 0, .5], [3, 9.2, -15, 4.2, -.28, 2, .62], [0, 6.2, -9, 4.6, .4, 3.6, .3], [2, 8.4, -10, 2.6, -.42, 1, .3], [-4, 10.2, -16, 3.6, .3, 5, .55], [4.2, 5.4, -7, 1.6, .55, 2.2, .2], [-3.8, 5.2, -7, 1.7, -.55, .4, .2]], ['#e0485a', '#ff8a4a', '#c04a8a', '#ffb35a', '#8a5ac8']);
      zerre(M, 120, [-7, 0, -9, 7, 8, 5], { renk: '#ffd257', renk2: '#ff9a5a', yon: .5, boy: .13 });
      M.dus = dusYap(M, ALAZ_DUS, { x: 0, y: 5.45, z: .1, boy: 2.6 });
      if (S.koruyucu) try { M.h = MASAL.egdir(await S.koruyucu('alaz', { x: 0, y: 0, z: -4.2, boy: 3.6 }), .6); } catch (e) { MV.hata(e, 'vadi_gir.alaz'); }
      M.f = await S.kisi('feza', { x: -4.4, z: 3, yon: PI / 2, boy: 1 }); M.y = await S.kisi('hala', { x: 4.4, z: 2.9, yon: -PI / 2, boy: 1.15 }); M.f.gor(false); M.y.gor(false);
    },
    kareler: [
      { sn: 3.8, soz: 'vadi_gir1', kam: [[0, [-2.2, 1.1, 12], [0, 2.0, -8]], [.6, [-.4, 3.4, 14], [0, 4.3, -10]], [1, [0, 3.3, 13], [0, 4.2, -10]]], gir(S) { S.kivilcim && S.kivilcim.git([[-3, 3, 8], [-.4, .4, 5], [-2.2, .6, 0], [1.8, 1, -7], [0, 5.4, -12]], 3); cal(S, 'sayfa'); }, kare(S, u, dt) { const M = S.m2; M.sure(dt); if (M.h) M.h.grup.position.set(0, kar(9, 0, yum(.5, .95, u)), kar(-12, -4.2, yum(.5, .95, u))); birKez(S, 'uc', u > .1, () => M.h && M.h.poz('ucus')); } },
      { sn: 4.2, soz: 'vadi_gir2', kam: [[0, [0, 3.3, 13], [0, 4.2, -10]], [.32, [-.9, 2.9, 13.2], [0, 3.6, -2]], [1, [.5, 2.9, 12.5], [0, 3.55, -2]]], gir(S) { const M = S.m2; if (M.h) M.h.grup.position.set(0, 0, -4.2); cal(S, 'sihir'); izle(S); }, kare(S, u, dt) { dusKare(S, u, dt, 'sevin'); } },
      { sn: 3.6, soz: 'vadi_gir3', kam: [[0, [.5, 2.9, 12.5], [0, 3.55, -2]], [.3, [-.2, 1.6, 9.4], [0, 1.2, 1]], [.64, [0, 1.35, 8.8], [0, 1.25, 0]], [1, [-.3, 2.3, 7.8], [.6, 1.5, -8]]], gir(S) { S.dalis([.9, 2.4, -9]); },
        kare(S, u, dt) {
          const M = S.m2, f = M.f, k = M.y; M.sure(dt); M.dus.ayar(0, 1); M.u.uSol.value = kar(.62, .1, yum(0, .4, u)); sis(S, kar(.85, .2, yum(0, .4, u)));
          birKez(S, 'gel', true, () => { cikis(S, 3.9); gel(f, -.34, f.grup.position.z, 4.6); gel(k, .38, k.grup.position.z, 4.4); }); yonel(f, u < .56 ? PI / 2 : PI, dt); yonel(k, u < .56 ? -PI / 2 : PI, dt);
          birKez(S, 'saril', u > .28, () => { oynat(f, 'saril'); k.anim ? dene(() => k.anim('saril')) : oynat(k, 'sevin'); }); birKez(S, 'git', u > .56, () => { oynat(k, 'yetenek'); f.dur && f.dur(); }); birKez(S, 'uc', u > .5, () => M.h && M.h.poz('kalkis')); if (M.h) { const a = yum(.58, .95, u); M.h.grup.position.set(0, a * 5, -4.2 - a * 5); }
          const w = yum(.60, .95, u); f.grup.position.z = 3 - w * 5.5; k.grup.position.z = 2.9 - w * 5.2; if (w > 0) { k.grup.position.x = kar(.38, .7, w); f.grup.position.x = kar(-.34, 0, w); birKez(S, 'kosu', true, () => { f.hareket('kos'); k.hareket('kos'); }); }
        } }
    ]
  });

  /* ══════════ 9. KAF DAĞI ══════════ gökte asılı zümrüt dağ, yukarı akan şelaleler, yedi renk */
  const YEDI = ['#ff7a8a', '#ffb35a', '#ffe66a', '#7de88a', '#6ad0ff', '#8a9aff', '#e08aff'];
  /* zümrüt dağ: yüzleri ayrı ayrı boyanmış kristal; altı köke doğru incelir */
  function zumrut(K, x, y, w, h, kok, tohum, R, n) {
    const r = MV.rasgele(tohum), T = []; for (let i = 0; i < n; i++) { const t = i / (n - 1) * 2 - 1, q = Math.pow(1 - abs(t), .75); T.push([x + t * w * .46, y + h * (.22 + .78 * q) * (.82 + .3 * r()), w / n * (1.0 + .5 * r()), abs(t)]); }
    const kp = [[x - w / 2, y]]; for (let i = 0; i <= 8; i++) { const t = i / 8; kp.push([x - w / 2 + t * w, y - kok * Math.pow(1 - abs(t * 2 - 1), .8) * (.7 + .5 * r()) - .1]); } kp.push([x + w / 2, y]); K.sekil(kp, { r: '#5a6ad0', r2: '#2f9f98', golge: .3, y0: y - kok, y1: y }); for (let i = 0; i < 7; i++) { const t = (i + .5) / 7, X = x - w / 2 + t * w, d = kok * (1 - abs(t * 2 - 1)) * .8; K.sekil([[X - w * .05, y], [X + w * .06, y], [X + w * .01, y - d]], { r: '#7a8af0', r2: i % 2 ? '#5fd8c0' : '#3fb0a8', golge: 0, kenar: .02, y0: y - kok, y1: y }); }
    T.sort((a, b) => a[3] < b[3] ? -1 : 1).forEach((t, i) => { const [X, Y, g] = t, a = X - g * .62, b = X + g * .62, m = X + g * (r() - .5) * .35, om = Y - g * .75; K.sekil([[a, y - .05], [b, y - .05], [b - g * .1, om], [X, Y], [a + g * .08, om - g * .15]], { r: R[0], r2: R[1], golge: .22, y0: y, y1: Y }); K.sekil([[a + .02, y], [m, y], [m, om - g * .2], [X - .01, Y - .05], [a + g * .1, om - g * .15]], { r: kar2(R[0], '#ffffff', .12), r2: kar2(R[1], '#ffffff', .45), golge: 0, kenar: .025, y0: y, y1: Y }); K.sekil([[m, y], [b - .02, y], [b - g * .12, om], [m, om - g * .2]], { r: kar2(R[0], '#1f5a8a', .3), r2: R[0], golge: 0, kenar: .02, y0: y, y1: Y }); });
    const ot = []; for (let i = 0; i <= 26; i++) { const t = i / 26; ot.push([x - w * .53 + t * w * 1.06, y + .16 + .12 * abs(sin(i * 1.7))]); } for (let i = 13; i >= 0; i--) { const t = i / 13; ot.push([x - w * .53 + t * w * 1.06, y - .12 - (i % 2 ? .28 : .05)]); } K.sekil(ot, { r: '#5fc890', r2: '#d0ffa8', golge: .15 });
  }
  const yukari = (K, x, y0, y1, w, faz, e) => { K.boru(egri([[x, y0], [x + (e || 0) * .4, kar(y0, y1, .4)], [x + (e || 0), y1]], false, 24), t => w * (1.25 - .35 * t), { r: '#5fd8f0', r2: '#c8fcff', sal: 1.5, faz, tur: 1 }); const X = x + (e || 0); for (let i = 0; i < 7; i++) { const a = (i / 6 - .5) * 2; K.sekil(cember(X + a * w * .75, y1 + (1 - a * a) * w * .32, w * (.22 + .08 * (i % 2)), 14), { r: '#a8ecff', r2: '#ffffff', golge: 0, kenar: .02 }); } };
  const ANKA_DUS = [[[52, 92], [40, 84], [34, 70], [38, 56], [50, 48], [62, 54], [70, 66], [66, 82], [52, 92]], [[52, 92], [54, 74], [50, 48], [44, 36], [46, 28]], [[53, 82], [42, 76]], [[53, 74], [40, 66]], [[52, 66], [41, 57]], [[53, 82], [64, 78]], [[53, 74], [67, 69]], [[52, 66], [65, 59]], [[53, 74], [51, 69], [55, 67], [57, 72], [53, 74]], ...[[20, 16, 7], [46, 14, 9], [74, 17, 8]].flatMap(([x, y, s]) => [[...Array(21)].map((_, i) => { const a = i / 20 * TAU, q = s * (.72 + .34 * abs(cos(a * 2.5))); return [x + cos(a) * q, y + sin(a) * q]; }), [[x - 1.5, y], [x, y + 1.5], [x + 1.5, y], [x, y - 1.5], [x - 1.5, y]], [[x, y - s], [x + 1, y - s - 5]]]), [[16, 46], [18, 50], [20, 46], [18, 42], [16, 46]], [[82, 42], [84, 46], [86, 42], [84, 38], [82, 42]], [[27, 34], [28.5, 37], [30, 34], [28.5, 31], [27, 34]]];

  tanit('kaf_gir', {
    renk: ['#3fe0a0', '#2f8fb0'],
    async kur(S) {
      const M = ortak(S, { gok: { ufuk: '#fff3c8', alt: '#b4f0e4', orta: '#6ab4f0', ust: '#4a52c8', gunes: [-9, 9.5, 1.7, .75], gunesR: '#fff4c8', bulut: .8, bulutR: '#ffffff', yildiz: .5, y: 0 } }), PU = '#c8f4f4'; 
      let K = new Kagit({ pus: .30, pusR: PU }); YEDI.forEach((r, i) => { const p = []; for (let j = 0; j <= 60; j++) { const a = PI * (1 - j / 60); p.push([cos(a) * (13.2 - i * .55), -1.5 + sin(a) * (13.4 - i * .55)]); } K.boru(p, .57, { r, r2: r, a: .85 }); });
      zumrut(K, -13.5, 7.4, 4.2, 3.2, 2.6, 3, ['#4fc0a0', '#b8f8d0'], 4); zumrut(K, 14.2, 8.6, 4.6, 3.4, 3, 4, ['#4fc0a0', '#b8f8d0'], 4); deniz(K, -30, 30, -.6, 1.9, 13, { r: '#a8d4f0', r2: '#ffffff' });
      /* çok aşağıda, bulutların arasında geçtiği sekiz diyar: minik renkli tepeler */
      ['#6fe08a', '#4fd8e0', '#ffc94a', '#a78bff', '#8fe6ff', '#ffb7d8', '#ffb35a', '#ff7a5a'].forEach((r, i) => { const x = -10.8 + i * 3.1, y = .55 + .25 * sin(i * 2.3); K.sekil(egri([[x - 1.15, y - .3], [x - .6, y + .35], [x, y + .5 + .2 * (i % 3)], [x + .6, y + .35], [x + 1.15, y - .3]], true), { r: kar2(r, '#ffffff', .1), r2: kar2(r, '#ffffff', .4), golge: .1 }); K.sekil([[x - .16, y + .4], [x + .16, y + .4], [x + .1, y + 1.0 + .2 * (i % 2)], [x, y + 1.4 + .2 * (i % 2)], [x - .1, y + 1.0 + .2 * (i % 2)]], { r, r2: '#fff4c8', golge: 0, isik: .4, faz: i }); }); deniz(K, -30, 30, -1.3, 1.5, 17, { r: '#b4dcf4', r2: '#ffffff' }); K.ag(M, -26, { kalk: .1 });
      /* büyük dağ + yukarı akan sular */
      K = new Kagit({ pus: .06, pusR: PU }); yukari(K, -3.2, -6, 3.3, .8, 2, .4); yukari(K, 4.1, -6, 3.5, .9, 4, -.5); zumrut(K, .3, 4.3, 11.5, 7.2, 4.4, 9, ['#1f9a80', '#7df0b0'], 9); yukari(K, .1, -6, 3.9, 1.25, 1, .1); yukari(K, -1.3, 4.5, 8.7, .62, 6, .35); yukari(K, 2.2, 4.5, 7.7, .55, 8, -.25); for (let i = 0; i < 9; i++) cicek(K, -4.6 + i * 1.18 + .2 * sin(i * 3), 4.5 + .1 * (i % 2), .16 + .05 * (i % 3), YEDI[i % 7], i); bulut(K, -5.6, 3.5, 3.6, 1.2, 5, { r: '#b8d8f8', r2: '#ffffff' }); bulut(K, 6.2, 3.3, 4, 1.3, 6, { r: '#b8d8f8', r2: '#ffffff' }); K.ag(M, -15, { kalk: .4, kalkTur: 'cik' });
      /* yakın adalar */
      const ada = (x, y, s, t, z, k) => { const K = new Kagit({}); yukari(K, x - .5 * s, y - 7, y - .2, .5 * s, t, .1); zumrut(K, x, y, 3.4 * s, 1.9 * s, 1.7 * s, t, ['#2fa088', '#a0f4b8'], 4); for (let i = 0; i < 5; i++) cicek(K, x + (i - 2) * .62 * s, y + .16 * s, .15 * s, YEDI[(i + t) % 7], i); return K.ag(M, z, { kalk: k, kalkTur: 'cik' }); };
      M.a1 = ada(-5.4, 3.2, 1.05, 3, -8, .8); M.a2 = ada(5.7, 4.3, 1.0, 5, -9, .95); M.don.push((dt, t) => { if (t > 3.2) { M.a1.position.y = .14 * sin(t * .8); M.a2.position.y = .14 * sin(t * .7 + 2); } });
      K = new Kagit({}); deniz(K, -15, 15, -1.3, 1.1, 23, { r: '#a4c8f4', r2: '#ffffff', golge: .5 }); K.ag(M, -5.4, { kalk: 1.2 });
      /* öndeki çimen ada; çiçekler düşle açar */
      K = new Kagit({}); K.sekil(cember(0, -.4, 7.2, 60, 3.9), { r: '#8fe08a', r2: '#4fb890', golge: .3 }); K.sekil(cember(0, -.4, 5.2, 50, 2.8), { r: '#c0f4a0', r2: '#8fe09a', golge: 0, kenar: 0 }); const rc = MV.rasgele(8); for (let i = 0; i < 24; i++) { const a = rc() * TAU, q = .55 + .4 * rc(); K.sekil(cember(cos(a) * q * 7, -.4 + sin(a) * q * 3.6, .09, 8), { r: YEDI[i % 7], r2: '#ffffff', golge: 0, kenar: 0 }); } yer(K, M, 0, { kalk: .05, y: .03 });
      const cc = (n, x0, x1, s, z, bas) => { const K = new Kagit({}), r = MV.rasgele(n); for (let i = 0; i < n; i++) { const t = i / (n - 1), x = kar(x0, x1, t) + .3 * (r() - .5), q = s * (.7 + .6 * r()), y = .22 + .35 * r(), no = bas + abs(t - .5) * 7, b = K.P.length / 3; K.boru(egri([[x, -.1], [x + .05, y * .5], [x, y]]), .05, { r: '#2f9a6a', r2: '#7de88a' }); cicek(K, x, y + .1, q, YEDI[(i * 3) % 7], i); const e = K.P.length / 3; for (let j = b; j < e; j++) { K.A[j * 4] = 0; K.A[j * 4 + 1] = no; K.A[j * 4 + 3] = 5; } } return K.ag(M, z, { kalk: 1.2, kalkTur: 'in' }); }; cc(17, -4.6, 4.6, .24, -.9, 0); cc(15, -5, 5, .28, 1.4, .8);
      K = new Kagit({}); for (const s of [-1, 1]) bulut(K, s * 4.6, -.1, 3.6, 1.6, 71 + s, { r: '#8fb0ec', r2: '#f0fcff', golge: .4 }); M.on = K.ag(M, 4.6, { kalk: 1.6 });
      suru(M, 'kus', [[0, 9.4, -13, 4.4, .4, 0, .26], [0, 9.0, -13, 4.5, .4, .3, .2], [0, 9.8, -13, 4.3, .4, .6, .22], [3, 5.6, -7, 2.4, -.5, 1, .18]], ['#ffffff', '#ffd0f0', '#d0f0ff']);
      zerre(M, 130, [-8, -1, -10, 8, 9, 5], { renk: '#ffffff', renk2: '#b8ffd8', yon: .75, boy: .13 }); M.tuy = zerre(M, 40, [-4, .2, -2, 4, 6, 2.5], { renk: '#ffd873', renk2: '#ff9ae0', yon: -.6, boy: .24, tur: 2, k: 0, topla: false });
      M.dus = dusYap(M, ANKA_DUS, { x: 0, y: 5.75, z: .1, boy: 2.6 });
      if (S.koruyucu) try { M.h = await S.koruyucu('anka', { x: 0, y: .2, z: -4.2, boy: 3.9 }); } catch (e) { MV.hata(e, 'kaf_gir.anka'); }
      M.f = await S.kisi('feza', { x: -4.4, z: 3, yon: PI / 2, boy: 1 }); M.y = await S.kisi('baba', { x: 4.4, z: 2.9, yon: -PI / 2, boy: 1.28 }); M.f.gor(false); M.y.gor(false);
      /* ③ onları yukarı taşıyan su */
      K = new Kagit({}); K.boru([[0, -1], [0, 3], [0, 14]], 3.4, { r: '#6fdcf4', r2: '#d8ffff', sal: 2.2, tur: 1, a: .8 }); for (let i = 0; i < 9; i++) K.sekil(cember(-1.9 + i * .47, .05 + .12 * (i % 2), .36, 16), { r: '#b8f0ff', r2: '#ffffff', golge: 0 }); M.su = K.ag(M, 1.7); M.su.scale.y = .001; M.su.visible = false;
    },
    kareler: [
      { sn: 4, soz: 'kaf_gir1', kam: [[0, [1.6, .4, 12.5], [0, 1.2, -10]], [.62, [.2, 3.0, 15], [.2, 5.4, -12]], [1, [0, 3.2, 14], [.2, 5.3, -12]]], gir(S) { S.kivilcim && S.kivilcim.git([[3, 3, 8], [.6, .3, 5], [-2.4, 1.4, 0], [2.6, 4.4, -8], [.2, 11, -14]], 3.2); cal(S, 'sayfa'); }, kare(S, u, dt) { const M = S.m2; M.sure(dt); birKez(S, 'uc', true, () => M.h && M.h.poz('ucus')); if (M.h) M.h.grup.position.set(kar(5, 0, yum(.55, 1, u)), kar(11, .2, yum(.55, 1, u)), kar(-14, -4.2, yum(.55, 1, u))); } },
      { sn: 4.4, soz: 'kaf_gir2', kam: [[0, [0, 3.2, 14], [.2, 5.3, -12]], [.32, [.8, 3.0, 13.6], [0, 3.8, -2]], [1, [-.5, 3.0, 13], [0, 3.75, -2]]], gir(S) { const M = S.m2; if (M.h) M.h.grup.position.set(0, .2, -4.2); cal(S, 'sihir'); izle(S); }, kare(S, u, dt) { const M = S.m2; dusKare(S, u, dt, 'sevin'); M.u.uN.value = kar(0, 6, yum(.16, .5, u)); M.tuy.u.uK.value = yum(.12, .25, u) * (1 - yum(.6, .8, u)); } },
      { sn: 3.6, soz: 'kaf_gir3', kam: [[0, [-.5, 3.0, 13], [0, 3.75, -2]], [.3, [.2, 1.6, 9.8], [0, 1.25, 1]], [.56, [0, 1.6, 9.6], [0, 1.45, 1]], [.78, [0, 3.0, 9.8], [0, 3.3, 1]], [1, [0, 5.4, 9.2], [0, 6.4, 0]]], gir(S) { const M = S.m2; S.dalis([0, 7.6, -5]); M.u.uN.value = 9; },
        kare(S, u, dt) {
          const M = S.m2, f = M.f, k = M.y; M.sure(dt); M.dus.ayar(0, 1); M.tuy.u.uK.value = 0; M.u.uSol.value = kar(.62, .08, yum(0, .4, u)); sis(S, kar(.85, .15, yum(0, .4, u)));
          birKez(S, 'gel', true, () => { cikis(S, 3.9); gel(f, -.5, f.grup.position.z, 4.6); gel(k, .62, k.grup.position.z, 4.4); }); yonel(f, u < .5 ? 1.2 : PI * .06, dt); yonel(k, u < .5 ? -1.2 : -PI * .06, dt);
          birKez(S, 'bes', u > .32, () => { oynat(f, 'sevin1'); oynat(k, 'sevin'); cal(S, 'beslik'); }); birKez(S, 'su', u > .5, () => { M.su.visible = true; cal(S, 'selale'); oynat(f, 'atlayis'); });
          M.su.scale.y = max(.001, yum(.48, .66, u)); const w = yum(.50, .66, u); { const K = S.kam, D = K.getWorldDirection(yonV), q = max(3.4, K.position.z - 3), y = max(0, K.position.y + D.y / max(.2, -D.z) * q - 1.15); f.grup.position.z = K.position.z - q; k.grup.position.z = f.grup.position.z - .1; f.yuk = y * w; k.yuk = max(0, y - .22) * w; } if (M.h) { const a = yum(.46, .8, u); M.h.grup.position.set(4.6 * a, .2 + 9 * a, -4.2 - 9 * a); } birKez(S, 'uc3', u > .5, () => M.h && M.h.poz('ucus'));
        } }
    ]
  });

  /* ══════════ 10. DÜNYANIN TEPESİ ══════════ yıldızların altında kule, ona sarılmış dağ gibi ejderha */
  const DIYAR_R = ['#6fe08a', '#4fd8e0', '#ffc94a', '#a78bff', '#8fe6ff', '#ffb7d8', '#ffb35a', '#ff7a5a', '#3fe0a0'];
  /* dokuz işaret (−1..1): yaprak dalga rüzgâr dağ kar bulut göz alev tüy */
  const ISARET = [
    [[[0, -.8], [.05, -.2], [0, .75]], [[0, .75], [.55, .25], [.4, -.35], [.02, -.5], [-.4, -.35], [-.55, .25], [0, .75]], [[.03, -.1], [.3, .18]], [[.03, -.1], [-.28, .18]]],
    [[[-.8, -.1], [-.4, .45], [.1, .5], [.4, .15], [.2, -.1], [.02, .08]], [[-.8, -.5], [-.4, -.3], [0, -.5], [.4, -.3], [.8, -.5]]],
    [[[-.8, .25], [.2, .3], [.55, .55], [.3, .78], [.08, .58]], [[-.7, -.05], [.5, -.05], [.8, -.3], [.55, -.5]], [[-.5, -.4], [.0, -.4], [.2, -.6]]],
    [[[-.85, -.5], [-.25, .55], [.1, 0], [.35, .4], [.85, -.5], [-.85, -.5]], [[-.42, .25], [-.25, .12], [-.08, .27]]],
    [[[0, .8], [0, -.8]], [[.7, .4], [-.7, -.4]], [[-.7, .4], [.7, -.4]], [[-.2, .65], [0, .45], [.2, .65]], [[-.2, -.65], [0, -.45], [.2, -.65]]],
    [[[-.6, -.4], [-.85, -.05], [-.5, .2], [-.2, .55], [.25, .45], [.45, .15], [.85, .05], [.7, -.4], [-.6, -.4]]],
    [[[-.85, 0], [-.4, .42], [0, .52], [.4, .42], [.85, 0], [.4, -.42], [0, -.52], [-.4, -.42], [-.85, 0]], [[-.24, 0], [0, .26], [.24, 0], [0, -.26], [-.24, 0]]],
    [[[0, -.75], [-.5, -.4], [-.42, .1], [-.1, .35], [0, .85], [.3, .35], [.5, 0], [.42, -.5], [0, -.75]], [[0, -.6], [-.18, -.25], [.03, .1], [.2, -.28], [0, -.6]]],
    [[[-.5, -.8], [-.1, -.1], [.55, .8]], [[.55, .8], [-.1, .6], [-.42, .1], [-.3, -.35], [.2, -.2], [.55, .3], [.55, .8]], [[-.1, -.1], [-.3, .25]], [[.15, .2], [0, .52]]]];
  const yildizY = (x, y, r, ic, n, don) => { const p = []; for (let i = 0; i < n * 2; i++) { const a = PI / 2 + (don || 0) + i * PI / n, q = i % 2 ? r * ic : r; p.push([x + cos(a) * q, y + sin(a) * q]); } return p; };
  /* kuleyi saran beden: önden geçen kuşaklar. taraf: önde | arkada */
  function kusak(K, x, y, w, kal, eg, on, R, faz) {
    const p = [], n = 34; for (let i = 0; i <= n; i++) { const t = i / n * 2 - 1; p.push([x + t * w, y + t * eg + (on ? -1 : 1) * .55 * kal * (1 - t * t)]); } const o = { tur: 4, sal: .05, faz }; const kn = t => kal * (.80 + .2 * sin(t * PI));
    const ust = [], alt = []; for (let i = 0; i <= n; i++) { const k = kn(i / n) / 2, e = min(1, min(i, n - i) / 3 + .25); ust.push([p[i][0], p[i][1] + k * e]); alt.push([p[i][0], p[i][1] - k * e]); }
    K.sekil(ust.concat(alt.slice().reverse()), Object.assign({ r: on ? R[0] : kar2(R[0], '#14104a', .45), r2: on ? R[1] : kar2(R[1], '#14104a', .45), golge: on ? .5 : .2, kenar: .06, altin: on ? .05 : 0 }, o)); if (!on) return;
    K.sekil(p.map((a, i) => [a[0], a[1] - kn(i / n) * .22]).concat(p.map((a, i) => [a[0], a[1] - kn(i / n) * .47]).reverse()), Object.assign({ r: '#b8a8f0', r2: '#fff0dc', golge: 0, kenar: .03 }, o));
    for (let s = 0; s < 3; s++) for (let i = 2 + s % 2; i < n - 1; i += 2) { const a = p[i], k = kn(i / n), q = k * .15, Y = a[1] + k * (.36 - s * .17); K.sekil([[a[0] - q, Y + q * .5], [a[0] - q * .7, Y - q * .5], [a[0], Y - q], [a[0] + q * .7, Y - q * .5], [a[0] + q, Y + q * .5]], Object.assign({ r: kar2(R[1], '#ffffff', .1 + .1 * s), r2: R[0], golge: 0, kenar: .02 }, o)); }
    for (let i = 3; i < n - 2; i += 4) { const a = p[i], k = kn(i / n); K.sekil([[a[0] - k * .16, a[1] + k * .47], [a[0] + k * .16, a[1] + k * .47], [a[0] + k * .06, a[1] + k * .78]], Object.assign({ r: '#ffb35a', r2: '#ffe9a8', golge: .05, kenar: .02 }, o)); }
  }
  function uluBas(K, x, y, s) { // uyuyan, gülümseyen dev baş; burnu sola bakar
    const o = { kenar: .06 * s, golge: .3 * s }, T = L => egri(L.map(a => [x + a[0] * s, y + a[1] * s]), true), A = L => egri(L.map(a => [x + a[0] * s, y + a[1] * s]));
    for (const [d, r] of [[.32, '#d8b8e8'], [0, '#fff0cf']]) K.sekil(T([[1.0 + d, 1.5], [1.5 + d, 2.2], [2.5 + d, 2.75], [3.3 + d, 2.7], [2.6 + d, 2.35], [2.0 + d, 1.75], [1.75 + d, 1.25]]), Object.assign({ r: '#ffcf5a', r2: r, altin: .03 }, o));
    for (let i = 0; i < 4; i++) K.sekil(T([[2.0 + i * .22, 1.1 - i * .5], [3.1 + i * .1, 1.25 - i * .62], [2.2 + i * .2, .55 - i * .5]]), Object.assign({ r: '#ff9a7a', r2: '#ffd98a' }, o, { golge: .1 }));
    K.sekil(T([[-2.6, -.35], [-2.75, .15], [-2.3, .62], [-1.3, .72], [-.5, 1.35], [.6, 1.75], [1.7, 1.5], [2.5, .6], [2.5, -.5], [1.4, -1.15], [-.4, -1.1], [-1.9, -.9]]), Object.assign({ r: '#4a4ab8', r2: '#8f9ff6', altin: .045 }, o));
    K.sekil(T([[-2.62, -.42], [-1.5, -.42], [-.2, -.55], [1.0, -.45], [1.5, -.9], [.6, -1.1], [-.6, -1.06], [-1.9, -.88]]), { r: '#c8b8f4', r2: '#f0e6ff', golge: 0, kenar: .03 }); K.boru(A([[-2.5, -.36], [-1.5, -.40], [-.3, -.52], [.55, -.42], [.95, -.05]]), [.05 * s, .09 * s], { r: '#3a2a80' });
    K.sekil(cember(x + .75 * s, y - .12 * s, .34 * s, 24, .22 * s), { r: '#ff9ac0', r2: '#ffb8d0', golge: 0, kenar: 0 }); K.boru(A([[-.25, .55], [.15, .28], [.62, .22], [1.05, .45]]), .10 * s, { r: '#2b1f6a' }); for (const [a, b, c, d] of [[.02, .33, -.12, .08], [.38, .22, .34, -.06], [.78, .27, .88, .02]]) K.boru([[x + a * s, y + b * s], [x + c * s, y + d * s]], [.08 * s, .03 * s], { r: '#2b1f6a' }); K.boru(A([[-.35, .98], [.2, 1.12], [.8, .98]]), [.13 * s, .07 * s], { r: '#ffcf5a', r2: '#fff0b0' }); K.sekil(cember(x - 2.25 * s, y + .30 * s, .12 * s, 14, .08 * s), { r: '#2b1f6a', golge: 0, kenar: 0 });
    for (let i = 0; i < 9; i++) { const a = i / 8; K.sekil(cember(x + kar(-1.3, 1.6, a) * s, y + (kar(.42, 1.28, Math.sqrt(a)) - (a > .75 ? (a - .75) * 1.2 : 0)) * s, .11 * s, 10), { r: '#a8b6ff', r2: '#dfe6ff', golge: 0, kenar: .02 }); }
  }

  tanit('tepe_gir', {
    renk: ['#ffe08a', '#3a3a9a'],
    async kur(S) {
      const M = ortak(S, { gok: { ufuk: '#ffb0a8', alt: '#8a5ac0', orta: '#2c2a86', ust: '#0f0d42', yildiz: 1, saman: 1, y: -8 } }), PU = '#8a6ad0', GK = '#0f0a3a'; 
      let K = new Kagit({ pus: .35, pusR: PU, golgeR: GK }); deniz(K, -32, 32, -1.2, 2.2, 5, { r: '#6a58c0', r2: '#e8a8d8' });
      /* dokuz diyar: uzaktan ışıkla selam (uN ile sırayla yanar) */
      const KI = new Kagit({ golgeR: GK }); DIYAR_R.forEach((r, i) => { const x = -13.6 + i * 3.4, y = .2 + .5 * sin(i * 1.9), q = { tur: 5, faz: .25 + i * .55 }; KI.nk(x - .10, y, .01, C(r), .9, q); KI.nk(x + .10, y, .01, C(r), .9, q); KI.nk(x + .75, y + 11, .01, C(r), 0, q); KI.nk(x - .75, y + 11, .01, C(r), 0, q); const b = KI.P.length / 3; KI.I.push(b - 4, b - 3, b - 2, b - 4, b - 2, b - 1); KI.sekil(yildizY(x, y + .5, .62, .42, 5), Object.assign({ r, r2: '#ffffff', golge: 0, isik: .7 }, q, { tur: 5 })); }); deniz(K, -32, 32, -2.0, 2.0, 6, { r: '#5a4ab8', r2: '#c89ae8' }); K.ag(M, -27, { kalk: .1 }); KI.ag(M, -26.5);
      /* kule ve Ulu Ejderha */
      const X = 1.4, UR = ['#3f49b0', '#8290f0']; K = new Kagit({ pus: .03, pusR: PU, golgeR: GK });
      const kb = [[1.7, 3.3, .2], [3.9, 2.95, -.25], [6.0, 2.55, .22], [7.9, 2.15, -.2], [9.55, 1.75, .16]]; kb.forEach(([y, w, e], i) => kusak(K, X, y + 1.05, w * .98, 1.75 - i * .2, -e * 1.3, false, UR, i * .4));
      K.sekil([[X - 1.75, -2], [X + 1.75, -2], [X + .95, 11.2], [X - .95, 11.2]], { r: '#5a5aa8', r2: '#b8b8f0', golge: .5 }); for (let i = 0; i < 12; i++) { const y = -.4 + i * 1.0, w = kar(1.65, .97, (y + 2) / 13.2); K.boru([[X - w, y], [X, y - .12], [X + w, y]], .07, { r: '#7f88d8', r2: '#4a4a98' }); } for (let i = 0; i < 5; i++) pencere(K, X + (i % 2 ? .32 : -.3), 3.2 + i * 1.95, .17, .5, i * 2);
      K.sekil([[X - 1.45, 11], [X + 1.45, 11], [X + 1.7, 11.7], [X - 1.7, 11.7]], { r: '#8f8fe0', r2: '#ffd98a', altin: .05 }); for (const d of [-1.4, -.5, .5, 1.4]) K.sekil(egri([[X + d - .2, 11.6], [X + d - .16, 12.3], [X + d * 1.12, 13.0], [X + d + .16, 12.3], [X + d + .2, 11.6]], true), { r: '#8f8fe0', r2: '#fff0c0', golge: .1 }); K.sekil(cember(X, 12.6, 1.5, 34), { r: '#ffe08a', golge: 0, kenar: 0 }); let q0 = K.R.length; for (let i = q0 - 34 * 4; i < q0; i += 4) K.R[i + 3] = .16; K.sekil(egri([[X - .22, 11.8], [X - .3, 12.3], [X, 13.1], [X + .3, 12.3], [X + .22, 11.8]], true), { r: '#ff9a4a', r2: '#fff6c0', golge: 0, isik: 1, sal: 0, faz: 2 });
      kb.forEach(([y, w, e], i) => kusak(K, X, y, w, 1.85 - i * .2, e, true, UR, i * .4)); K.sekil(egri([[X + 1.4, 10.3], [X + 2.6, 10.6], [X + 3.1, 11.6], [X + 2.5, 12.3], [X + 2.65, 11.6], [X + 2.2, 11.05], [X + 1.3, 10.75]], true), { r: UR[0], r2: UR[1], tur: 4, sal: .05, faz: 1.6 }); K.sekil(yildizY(X + 2.5, 12.5, .5, .5, 4, .3), { r: '#ffb35a', r2: '#fff0b0', tur: 4, sal: .05, faz: 1.6, isik: .4 });
      bulut(K, X + 4.4, -.2, 5.5, 2.2, 3, { r: '#5a4ab4', r2: '#c8a8f0' }); bulut(K, X - 5.6, -.5, 5.5, 2.4, 4, { r: '#5a4ab4', r2: '#c8a8f0' }); M.kule = K.ag(M, -13, { kalk: .45 });
      K = new Kagit({ golgeR: GK }); uluBas(K, 0, 0, 1.0); M.bas = K.ag(M, -10.6, { x: -3.4, y: 1.55, kalk: .85 });
      K = new Kagit({ golgeR: GK }); deniz(K, -20, 20, -1.35, 1.25, 7, { r: '#4a42b0', r2: '#d0b0f4', golge: .5 }); K.ag(M, -8.8, { kalk: 1.0 }); K = new Kagit({ golgeR: GK }); deniz(K, -16, 16, -1.5, 1.2, 8, { r: '#4238a4', r2: '#b8a0f0', golge: .5 }); K.ag(M, -5.4, { kalk: 1.2 });
      /* tepedeki taş teras */
      K = new Kagit({ golgeR: GK }); K.sekil(cember(0, -.6, 6.6, 60, 3.7), { r: '#8f94dc', r2: '#5a5cb0', golge: .3 }); K.sekil(cember(0, -.6, 5.6, 60, 3.0), { r: '#a4a8ec', r2: '#6f74c4', golge: 0, altin: .07 }); K.sekil(yildizY(0, 0, 3.6, .45, 8).map(a => [a[0], -.6 + a[1] * .66]), { r: '#b8bcf8', r2: '#8f94dc', golge: 0, altin: .06 }); yer(K, M, 0, { kalk: .05, y: .03 });
      K = new Kagit({ golgeR: GK }); for (const s of [-1, 1]) bulut(K, s * 4.9, -.35, 3.8, 1.7, 81 + s, { r: '#3a309a', r2: '#a08cec', golge: .4 }); M.on = K.ag(M, 4.4, { kalk: 1.6 });
      /* ② dokuz işaret yayı */
      K = new Kagit({ golgeR: GK }); ISARET.forEach((L, i) => { const a = PI * (.93 - i * .1075), x = cos(a) * 2.75, y = 1.35 + sin(a) * 2.35, q = { tur: 5, faz: i * .55 }; K.sekil(cember(x, y, .56, 30), Object.assign({ r: DIYAR_R[i], golge: 0, kenar: 0 }, q)); const b = K.R.length; for (let j = b - 30 * 4; j < b; j += 4) K.R[j + 3] = .28; K.sekil(cember(x, y, .42, 30), Object.assign({ r: '#2a1f6a', r2: '#4a3fa0', golge: 0, kenar: .03, altin: .022 }, q)); for (const p of L) K.boru(egri(p).map(v => [x + v[0] * .27, y + v[1] * .27]), .055, Object.assign({ r: '#ffd873', r2: '#fff4b8', isik: .5 }, q)); }); M.isr = K.ag(M, 1.6);
      /* ③ yıldız basamaklar */
      M.bsm = []; for (let i = 0; i < 9; i++) { K = new Kagit({ golgeR: GK }); K.sekil(yildizY(0, 0, .95, .62, 5), { r: '#ffb84a', r2: '#fff4b8', golge: 0, kenar: .07, altin: .03, isik: .35, faz: i }); const m = K.ag(M, -.2 - i * 1.15, { x: .5 * sin(i * .9), y: .2 + i * .52 }); m.rotation.x = -PI / 2 + .62; m.scale.setScalar(.001); M.bsm.push(m); }
      zerre(M, 150, [-9, 0, -12, 9, 10, 5], { renk: '#ffe9b0', renk2: '#c8b8ff', yon: .2, boy: .13 });
      M.f = await S.kisi('feza', { x: 0, z: 2.6, yon: 0, boy: 1 }); M.y = await S.kisi('piril', { x: 4.4, z: 2.8, yon: -PI / 2, boy: .8 }); M.f.gor(false); M.y.gor(false); M.u.uN.value = 0;
    },
    kareler: [
      { sn: 4, soz: 'tepe_gir1', kam: [[0, [-1.4, .5, 12], [-.6, 1.4, -10]], [.45, [-.8, 2.2, 13.6], [-.4, 4.2, -12]], [1, [0, 3.4, 15], [0, 6.0, -12]]], gir(S) { S.kivilcim && S.kivilcim.git([[-3, 3, 8], [-.5, .3, 4], [-3.6, 3.6, -8], [4.6, 5.6, -10], [-1.4, 8.6, -10], [1.4, 12.8, -12.4]], 3.6); cal(S, 'sayfa'); }, kare(S, u, dt) { const M = S.m2; M.sure(dt); nefes(M); sis(S, .35 * yum(.5, 1, u)); } },
      { sn: 4.4, soz: 'tepe_gir2', kam: [[0, [0, 3.4, 15], [0, 6.0, -12]], [.26, [.3, 2.2, 12.4], [0, 2.15, 0]], [1, [-.3, 2.3, 11.6], [0, 2.15, 0]]], gir(S) { const M = S.m2; M.f.gor(true); M.f.yer = M.y.yer = .03; cal(S, 'sihir'); izle(S); }, kare(S, u, dt) { const M = S.m2; M.sure(dt); nefes(M); birKez(S, 'kaldir', u > .1, () => oynat(M.f, 'kaldir')); birKez(S, 'poz', u > .55, () => oynat(M.f, 'sevin2')); const n = kis((u - .18) / .56, 0, 1) * 5.6, e = Math.floor(n / .55); M.u.uN.value = n; if (e !== M.ses && e < 10) { M.ses = e; if (e) cal(S, 'nota' + min(9, e)); } if (n > 5.5) M.u.uN.value = 5.6; } },
      { sn: 3.6, soz: 'tepe_gir3', kam: [[0, [-.3, 2.3, 11.6], [0, 2.15, 0]], [.34, [.2, 1.7, 9.6], [0, 1.5, 0]], [.64, [.2, 1.5, 8.6], [0, 1.9, -2]], [1, [.2, 2.3, 8.2], [.4, 3.0, -8]]], gir(S) { const M = S.m2; S.dalis([.4, 3.6, -8]); oynat(M.y, 'uc'); },
        kare(S, u, dt) {
          const M = S.m2, f = M.f, k = M.y; M.sure(dt); nefes(M); { const a = yum(.04, .30, u), q = 1 - .95 * a; M.isr.scale.setScalar(q); M.isr.position.set(-.42 * a, (.95 - 2.4 * q) * a, kar(1.6, 2.95, a)); M.isr.visible = u < .30; } birKez(S, 'isle', u > .29, () => { S.pat && S.pat([-.42, .95, 2.9], { renk: '#ffe08a', n: 40, guc: 1 }); cal(S, 'isik'); fener(S); });
          birKez(S, 'gel', true, () => { M.y.gor(true); M.y.grup.position.x = 3.9; gel(k, .85, 2.8, 4); }); k.yuk = .5 + .1 * sin(S.t * 3) + .3 * sin(PI * yum(.28, .5, u)); yonel(k, u < .28 ? -PI / 2 : u < .5 ? -.7 : PI, dt); yonel(f, u < .5 ? .7 : PI, dt); birKez(S, 'sev', u > .28, () => { oynat(k, 'sevin'); oynat(f, 'sevin1'); });
          for (let i = 0; i < 9; i++) { const t = kis((u - .42 - i * .035) * 9, 0, 1), s = t <= 0 ? .001 : 1 + .35 * sin(t * PI) - (1 - t); M.bsm[i].scale.setScalar(max(.001, s)); if (t > 0) birKez(S, 'b' + i, true, () => cal(S, 'nota' + (i + 1))); }
          const w = kis((u - .60) / .40, 0, 1), a = w * 3.2, j = Math.floor(a), z = a - j; if (w > 0) { f.grup.position.x = .5 * sin(max(0, a - 1) * .9); f.grup.position.z = 2.6 - a * 1.55; } f.yuk = w > 0 ? max(0, .2 + (a - 1) * .52) * yum(0, 1, a) + .42 * sin(PI * z) : 0; birKez(S, 'zip', w > 0, () => oynat(f, 'atlayis')); k.grup.position.z = 2.8 - w * 5; k.yuk += w * 1.6;
        } }
    ]
  });
  function nefes(M) { const n = .5 + .5 * sin(M.t * 1.15); if (M.t > 3) { M.bas.scale.set(1 + .012 * n, 1 + .03 * n, 1); M.kule.scale.x = 1 + .006 * n; } }
})();
