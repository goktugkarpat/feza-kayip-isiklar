/* Haritanın ilk beş diyar maketi: masal kitabından kalkmış, kâğıt katmanlı küçük adalar. Sahibi: maket_1.
   HARITA_MAKET[ad]() → {grup, guncelle(dt), uyan(k, dost), selam(), bosalt()} · ad: orman batik bozkir dagalti buz
     taban çapı 10 birim, y=0 yer, katmanlar y -1.2'ye iner, boy ~7, yüzler +z'ye bakar.
     uyan(k): 0 mor pırıltılı uyku … 1 bütün renkler (renk ortadan dışarı yayılır). dost: koruyucunun uyanıklığı (verilmezse k); açık ama bitmemiş diyar = uyan(1, 0).
   Her maket 3 çizim: kemikli boyalı ağ + mürekkep çizgisi + tek "tül" (ışık, su, rüzgâr, kar, kuzey ışığı). Diyar dosyalarını yükletmez. */
(function () {
  'use strict';
  const PI = Math.PI, sin = Math.sin, cos = Math.cos, V = (x, y, z) => new THREE.Vector3(x, y, z), C = r => new THREE.Color(r), kis = (x, a, b) => x < a ? a : x > b ? b : x, kar = (a, b, t) => a + (b - a) * t, yum = (a, b, x) => { x = kis((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
  const S = window.SEKIL, HM = window.HARITA_MAKET = window.HARITA_MAKET || {};
  const M4 = (k, d, s) => new THREE.Matrix4().compose(V(...(k || [0, 0, 0])), new THREE.Quaternion().setFromEuler(new THREE.Euler(...(d || [0, 0, 0]))), Array.isArray(s) ? V(...s) : V(s ?? 1, s ?? 1, s ?? 1));

  /* ---------- ucuz biçimler ---------- */
  function geo(P, U, I) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U || new Float32Array(P.length / 3 * 2), 2)); g.setIndex(I); g.computeVertexNormals(); return g; }
  /* hafif bombeli yuvarlak çıkartma (+z'ye bakar); yarim: yalnız alt yarısı (gülen ağız) */
  function pul(r, bom, yarim, n) { n = n || 14; const P = [0, yarim ? -r * .36 : 0, bom || 0], I = [], U = [0, 0]; for (let i = 0; i <= n; i++) { const a = yarim ? PI + i / n * PI : i / n * 2 * PI; P.push(cos(a) * r, sin(a) * r + (yarim ? cos(a) * cos(a) * r * .13 : 0), 0); U.push(0, 0); if (i) I.push(0, i, i + 1); } if (yarim) I.push(0, n + 1, 1); return geo(P, U, I); }
  /* köşeleri yumuşak taş (tam boylar) */
  function blok(e, b, d, seg, q) { const g = new THREE.SphereGeometry(1, seg || 12, Math.round((seg || 12) * .68)), p = g.attributes.position, n = g.attributes.normal, k = q || .42, f = x => Math.sign(x) * Math.pow(Math.abs(x), k); g.rotateY(PI / (seg || 12)); for (let i = 0; i < p.count; i++) { const x = f(p.getX(i)), y = f(p.getY(i)), z = f(p.getZ(i)), m = 1 / Math.pow(Math.pow(Math.abs(x), 5) + Math.pow(Math.abs(y), 5) + Math.pow(Math.abs(z), 5), .2); p.setXYZ(i, x * m * e / 2, y * m * b / 2, z * m * d / 2); const a = f2(x * m) / e, c = f2(y * m) / b, h = f2(z * m) / d, l = Math.hypot(a, c, h) || 1; n.setXYZ(i, a / l, c / l, h / l); } return g; }
  function f2(x) { return x * x * x * Math.abs(x); }
  /* yerde yatan yumuşak yol */
  function yol(L, en, y) { const c = new THREE.CatmullRomCurve3(L.map(p => V(p[0], 0, p[1]))), n = 20, P = [], I = [], U = []; for (let i = 0; i <= n; i++) { const t = i / n, a = c.getPoint(t), d = c.getTangent(t), w = (typeof en === 'function' ? en(t) : en) * (1 + .10 * sin(i * .9)); P.push(a.x - d.z * w, y, a.z + d.x * w, a.x, y + .02, a.z, a.x + d.z * w, y, a.z - d.x * w); U.push(0, t, 0, t, 0, t); if (i) { const b = i * 3; for (const k of [0, 1]) I.push(b - 3 + k, b - 2 + k, b + k, b - 2 + k, b + 1 + k, b + k); } } const g = geo(P, U, I); const N = g.attributes.normal; if (N.getY(4) < 0) { for (let i = 0; i < I.length; i += 3) { const q = I[i + 1]; I[i + 1] = I[i + 2]; I[i + 2] = q; } g.setIndex(I); g.computeVertexNormals(); } return g; }
  /* kâğıt katman: dalgalı kenarlı kalın daire */
  function kat(R, y1, y0, toh, tur) { const n = 40, P = [], U = [], I = [], r = a => R * (1 + .018 * sin(a * 5 + toh) + .012 * sin(a * 9 + toh * 2.3)), nok = (a, q, y) => { P.push(cos(a) * r(a) * q, y, sin(a) * r(a) * q); U.push(0, 0); };
    if (tur !== 'yan') { const hal = tur === 'ust' ? [.33, .7, 1] : [.84, 1]; if (tur === 'ust') { P.push(0, y1, 0); U.push(0, 0); } const b = P.length / 3; for (const h of hal) for (let i = 0; i <= n; i++) nok(i / n * 2 * PI, h, y1); for (let i = 0; i < n; i++) { if (b) I.push(0, b + i + 1, b + i); for (let k = 0; k < hal.length - 1; k++) { const e = b + k * (n + 1) + i, h = e + n + 1; I.push(e, e + 1, h, e + 1, h + 1, h); } } }
    if (tur !== 'ust') { const b = P.length / 3; for (const [y, q] of [[y1, 1], [y0, .985]]) for (let i = 0; i <= n; i++) nok(i / n * 2 * PI, q, y); for (let i = 0; i < n; i++) { const e = b + i, h = e + n + 1; I.push(e, e + 1, h, e + 1, h + 1, h); } } return geo(P, U, I); }
  /* uçtan uca iki-üç kemiğe yumuşak bağlanan boru (hortum) */
  function kemikli(g, ad, oran) { const p = g.attributes.position, n = p.count, SI = new Uint8Array(n * 4), SW = new Float32Array(n * 4); for (let i = 0; i < n; i++) { const t = kis(oran(p.getX(i), p.getY(i), p.getZ(i)), 0, .999) * (ad.length - 1), k = Math.floor(t), f = yum(0, 1, t - k); SI[i * 4] = k; SI[i * 4 + 1] = k + 1; SW[i * 4] = 1 - f; SW[i * 4 + 1] = f; } g.setAttribute('skinIndex', new THREE.BufferAttribute(SI, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(SW, 4)); g.userData.kemik = ad; return g; }

  /* ---------- yapıcı: parçaları tek kemikli ağda toplar ---------- */
  function atolye() {
    const L = [], K = [{ ad: 'kok', yer: [0, 0, 0], ata: null }], T = { p: [], k: [], r: [], v: [], i: [] }, yigin = [new THREE.Matrix4()];
    const A = {
      L, K, T,
      kemik(ad, yer, ata) { const p = V(...yer).applyMatrix4(yigin[yigin.length - 1]); K.push({ ad, yer: [p.x, p.y, p.z], ata: ata || 'kok' }); return A; },
      /* koy(biçim, renk, konum, {d dönme, s ölçek, k kemik, t tür, c çizgi, cift}) · cift: x'te aynalı eş, kemik adının sonundaki * yerine L/R */
      koy(g, renk, yer, o = {}) { const m = M4(yer, o.d, o.s), u = yigin[yigin.length - 1]; for (const y of o.cift ? [1, -1] : [1]) { const q = m.clone(); if (y < 0) q.premultiply(new THREE.Matrix4().makeScale(-1, 1, 1)); q.premultiply(u); L.push({ g, renk, M: q, tur: o.t || 'boya', cizgi: o.c, kem: (o.k || 'kok').replace('*', y > 0 ? 'L' : 'R') }); } return A; },
      icinde(m, f) { yigin.push(yigin[yigin.length - 1].clone().multiply(m)); f(); yigin.pop(); return A; },
      /* iyi kalpli yüz: iri göz, sıcak gülüş; uykuda yumuşak kapalı göz. o: {g göz arası, r göz boyu, iris, kem, don, ac gözlerin yana dönüşü, agiz:[y,r], yanak:[x,y,r], kas:renk} */
      yuz(yer, o) {
        const r = o.r, k = o.kem || 'kok', ac = o.ac ?? .3, gz = o.gz || 0; A.icinde(M4(yer, o.don), () => {
          A.kemik('goz', [0, 0, 0], k); A.kemik('kapali', [0, 0, 0], k);
          for (const s of [1, -1]) A.icinde(M4([s * o.g, 0, gz], [0, s * ac, 0]), () => {
            A.koy(pul(r, r * .22, 0, 18), '#fffaf2', [0, 0, 0], { s: [1, 1.14, 1], k: 'goz', t: 'isik', c: .1 });
            A.koy(pul(r * .74, r * .14, 0, 16), [o.iris2 || '#ffb85a', o.iris || '#8a4a1e', '#5a2c14'], [-s * r * .1, 0, r * .16], { s: [1, 1.1, 1], k: 'goz', t: 'isik', c: 0 });
            A.koy(pul(r * .48, r * .1, 0, 14), '#2a1638', [-s * r * .1, .02 * r, r * .26], { s: [1, 1.12, 1], k: 'goz', t: 'isik', c: 0 });
            A.koy(pul(r * .24, .02, 0, 10), '#ffffff', [-s * r * .1 - r * .2, r * .34, r * .42], { k: 'goz', t: 'isik', c: 0 }); A.koy(pul(r * .12, .02, 0, 8), '#ffffff', [-s * r * .1 + r * .24, -r * .26, r * .4], { k: 'goz', t: 'isik', c: 0 });
            A.koy(S.boru([[-r * .85, r * .1, 0], [-r * .4, -r * .2, r * .12], [r * .4, -r * .2, r * .12], [r * .85, r * .1, 0]], r * .1, r * .1, { seg: 5, kes: 4 }), '#4a2a3c', [0, 0, r * .12], { d: [0, 0, -s * ac * .75], /* yukarıdan bakınca çatık durmasın */ k: 'kapali', t: 'duz', c: 0 });
            if (o.kas) A.koy(S.boru([[-r * .8, 0, 0], [0, r * .22, r * .1], [r * .8, 0, 0]], r * .17, r * .17, { seg: 5, kes: 5, uc: .3 }), o.kas, [s * r * .04, r * 1.62, r * .02], { d: [0, 0, -s * .26], k, t: 'yaprak', c: 0 });
          });
          if (o.yanak) for (const s of [1, -1]) A.koy(pul(o.yanak[2], .04, 0, 12), o.yanakRenk || '#ff9a94', [s * o.yanak[0], o.yanak[1], o.yanak[3] || 0], { d: [0, s * (ac + .25), 0], k, t: 'isik', c: 0 });
          if (o.agiz) A.icinde(M4([0, o.agiz[0], o.agiz[2] || 0], [o.agiz[3] || 0, 0, 0]), () => { const R = o.agiz[1]; A.kemik('agiz', [0, 0, 0], k); A.koy(pul(R, .05, 1, 14), '#7a2038', [0, 0, .02], { k: 'agiz', t: 'isik', c: .2 }); A.koy(pul(R * .46, .03, 0, 10), '#ff8a96', [0, -R * .55, .06], { s: [1, .5, 1], k: 'agiz', t: 'isik', c: 0 }); A.koy(S.boru([[-R * 1.06, R * .12, 0], [-R * .5, -.03 * R, .04], [R * .5, -.03 * R, .04], [R * 1.06, R * .12, 0]], R * .08, R * .08, { seg: 5, kes: 5 }), '#5a2434', [0, 0, .06], { k, t: 'duz', c: 0 }); });
        }); return A;
      },
      /* ---- tül: tip 0 ışık halesi, 1 yükselen pırıltı, 2 kar, 3 kuzey ışığı, 4 akan su, 5 hortum/rüzgâr, 6 ışık huzmesi, 7 su halkası, 8 uyku pırıltısı (mor) ---- */
      nokta(tip, yer, r, renk, a = 1, faz = Math.abs(sin(yer[0] * 12.9 + yer[2] * 78.2 + yer[1] * 3.1)) * 9.7 % 1, ek = 0) { const c = C(renk), b = T.p.length / 3, p = V(...yer).applyMatrix4(yigin[yigin.length - 1]); for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { T.p.push(p.x, p.y, p.z); T.k.push(x * r, y * r); T.r.push(c.r, c.g, c.b, a); T.v.push(tip, faz, x, ek || y); if (ek) T.v[T.v.length - 1] = y; } T.i.push(b, b + 1, b + 2, b, b + 2, b + 3); return A; },
      /* şerit: f(u 0..1 boy, v -1..1 en) → [x,y,z] */
      serit(tip, f, n, m, renk, a = 1, faz = 0) { const b = T.p.length / 3, c = (Array.isArray(renk) ? renk : [renk]).map(C), q = new THREE.Color(); for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) { const u = i / n, v = j / m * 2 - 1, p = V(...f(u, v)).applyMatrix4(yigin[yigin.length - 1]), t = u * (c.length - 1), k = Math.min(c.length - 2, Math.floor(t)); T.p.push(p.x, p.y, p.z); T.k.push(0, 0); c.length < 2 ? q.copy(c[0]) : q.copy(c[k]).lerp(c[k + 1], t - k); T.r.push(q.r, q.g, q.b, a); T.v.push(tip, faz, v, u); } for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const e = b + i * (m + 1) + j, h = e + m + 1; T.i.push(e, e + 1, h, e + 1, h + 1, h); } return A; },
      /* uyurken çevresinde gezen mor pırıltılar */
      uyku(n, ymax) { for (let i = 0; i < n; i++) { const a = i * 2.4, r = 1.6 + 3 * ((i * .618) % 1); A.nokta(8, [cos(a) * r, .4 + ((i * .377) % 1) * ymax, sin(a) * r + .6], i % 4 ? .16 : .3, i % 3 ? '#c79bff' : '#ffc4f4', .9, (i * .37) % 1); } for (let i = 0; i < 7; i++) { const a = i / 7 * 2 * PI + .3; A.nokta(8, [cos(a) * 3.4, .5 + (i % 3) * .7, sin(a) * 3.2 + .4], 1.5, i % 2 ? '#a98bf0' : '#d9a8f4', .3, 2 + i * .13); } return A; }
    };
    return A;
  }
  function taban(A, ust, orta, alt) { // ust: (x,z,r 0..1,c) => renk
    A.koy(kat(5, 0, 0, 1, 'ust'), (x, y, z, nx, ny, nz, c) => ust(x, z, Math.hypot(x, z) / 5, c), [0, 0, 0], { c: 0 }); A.koy(kat(5, 0, -.30, 1, 'yan'), ['#ffe9c4', '#fffbee'], [0, 0, 0], { c: .4 });
    for (const [R, y1, y0, t, k] of [[4.76, -.30, -.42, 2.6, '#fff0d2'], [4.7, -.42, -.86, 2.6, orta], [4.38, -.86, -.96, 4.1, '#ffe8c6'], [4.32, -.96, -1.4, 4.1, alt]]) A.koy(kat(R, y1, y0, t, k === orta || k === alt ? 'yan' : 'katman'), k, [0, 0, 0], { c: 0 });
  }
  const kari = (...r) => { const q = r.map(C); return (t, h) => { t = kis(t, 0, 1) * (q.length - 1); const k = Math.min(q.length - 2, Math.floor(t)); return h.copy(q[k]).lerp(q[k + 1], t - k); }; };

  /* ---------- boya ve tül ---------- */
  const UYKU = `
    { float uz=length(vP.xz)/5.+max(vP.y,0.)*.035, on=uUy*1.75-.25, ac=1.-smoothstep(on-.28,on,uz), l=dot(c,vec3(.30,.55,.15));
      vec3 sis=mix(R(96.,74.,168.),R(238.,216.,255.),clamp(sqrt(l)*1.05,0.,1.)); c=mix(mix(sis,c,.14),c,ac);
      float hal=(1.-smoothstep(.0,.16,abs(uz-on+.1)))*step(.001,uUy)*step(uUy,.999); c+=R(255.,206.,110.)*hal*.55; }`;
  const TVS = `uniform float uT,uUy; attribute vec2 kose; attribute vec4 ren,v4; varying vec4 vR,vV; varying float vAc;
    void main(){ vec3 q=position; float tip=v4.x, f=v4.y, b=1.; vR=ren; vV=v4;
      if(tip>.5&&tip<1.5){ float t=fract(uT*.10+f); q+=vec3(sin(uT*.9+f*20.)*.35,t*3.6,cos(uT*.7+f*31.)*.3); b=smoothstep(0.,.15,t)*(1.-smoothstep(.7,1.,t)); }
      else if(tip>1.5&&tip<2.5){ float t=fract(uT*.085+f); q+=vec3(sin(uT*.8+f*25.)*.35,-t*6.5,cos(uT*.6+f*17.)*.3); b=smoothstep(0.,.1,t)*(1.-smoothstep(.88,1.,t)); }
      else if(tip>2.5&&tip<3.5){ q.z+=sin(q.x*1.1+uT*.55+f*6.)*.42; q.x+=sin(q.y*.8+uT*.4+f*4.)*.22; q.y+=sin(q.x*.9+uT*.35)*.22; }
      else if(tip>7.5){ q+=vec3(sin(uT*.35+f*19.)*.5,sin(uT*.5+f*11.)*.35,cos(uT*.3+f*23.)*.4); b=f<1.5?.35+.65*pow(.5+.5*sin(uT*2.2+f*40.),2.):1.; }
      else if(tip<.5) b=.82+.18*sin(uT*1.7+f*30.);
      float uz=length(position.xz)/5.; vAc=tip>7.5?1.-smoothstep(uz*.55,uz*.55+.4,uUy):smoothstep(uz*.55+.05,uz*.55+.45,uUy); vR.a*=b;
      vec4 m=modelViewMatrix*vec4(q,1.); float o=length(modelViewMatrix[0].xyz); m.xy+=kose*o; m.z+=length(kose)*o*.35; gl_Position=projectionMatrix*m; }`;
  const TFS = `uniform float uT; varying vec4 vR,vV; varying float vAc;
    float hs(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); } float gr(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y); }
    void main(){ float tip=vV.x,x=vV.z,y=vV.w,a=vR.a*vAc,ek=.75; vec3 c=vR.rgb;
      if(tip<.5){ float d=length(vec2(x,y)); a*=pow(max(1.-d,0.),2.); ek=.95; }
      else if(tip<1.5||(tip>7.5&&vV.y<1.5)){ vec2 q=abs(vec2(x,y)); float d=length(q), s=max(1.-d,0.)*max(0.,1.-min(q.x,q.y)*7.)+max(0.,1.-d*2.6)*1.2; a*=min(s*1.3,1.); c=mix(c,vec3(1.),max(0.,1.-d*3.)); ek=.5; }
      else if(tip>7.5){ float d=length(vec2(x,y)); a*=smoothstep(1.,.1,d); ek=.15; }
      else if(tip<2.5){ float d=length(vec2(x,y)); a*=1.-smoothstep(.45,.85,d); ek=.0; }
      else if(tip<3.5){ float s=gr(vec2(x*5.+vV.y*9.+uT*.25,uT*.18)); a*=smoothstep(0.,.10,y)*pow(1.-y,1.25)*(.35+.9*s)*smoothstep(1.,.45,abs(x)); ek=.12; }
      else if(tip<4.5){ float s=gr(vec2(x*4.5,y*3.2-uT*1.7+vV.y*5.)); c=mix(c,vec3(1.),smoothstep(.50,.62,s)); a*=smoothstep(1.,.82,abs(x))*(.78+.22*s); ek=.0; }
      else if(tip<5.5){ float s=fract(y*2.6+x*1.0-uT*.9+vV.y), k=smoothstep(.0,.16,s)*smoothstep(.62,.4,s); a*=k*smoothstep(0.,.12,y)*smoothstep(1.,.8,y); c=mix(c,vec3(1.),k*.3); ek=.1; }
      else if(tip<6.5){ a*=smoothstep(1.,.2,abs(x))*smoothstep(0.,.25,y)*smoothstep(1.,.45,y)*(.8+.2*sin(uT*.8+vV.y*9.)); ek=.8; }
      else { float s=fract(y*1.6-uT*.22+vV.y+gr(vec2(x*7.,y*2.+uT*.2))*.22); a*=smoothstep(.0,.08,s)*smoothstep(.26,.14,s)*smoothstep(1.,.75,y); c=vec3(1.); ek=.0; }
      if(a<.004) discard; gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
      gl_FragColor=vec4(gl_FragColor.rgb*a,a*(1.-ek)); }`;

  function tamamla(A, anim) {
    const I = {}, uUy = { value: 1 }, uT = { value: A.K.length * 1.7 }; A.K.forEach((k, i) => { I[k.ad] = i; });
    const g = S.birlestir(A.L, { kemik: (ad, e) => I[ad || e.kem] ?? 0 });
    const B = {}, K = A.K.map(k => { const b = new THREE.Bone(); b.name = k.ad; B[k.ad] = b; return b; }); A.K.forEach((k, i) => { const a = k.ata === null ? null : A.K[I[k.ata]], b = K[i]; b.position.set(k.yer[0] - (a ? a.yer[0] : 0), k.yer[1] - (a ? a.yer[1] : 0), k.yer[2] - (a ? a.yer[2] : 0)); b.userData.y = b.position.clone(); if (a) K[I[k.ata]].add(b); });
    K[0].updateMatrixWorld(true); const isk = new THREE.Skeleton(K), bir = new THREE.Matrix4(), mat = S.malzeme({ yeni: true, u: { uUy }, isl: .22, yum: .10, desen: UYKU }), cz = S.cizgi(4.6, { yeni: true, geri: .05 }), es = cz.onBeforeCompile, ak = cz.customProgramCacheKey();
    cz.onBeforeCompile = s => { es(s); s.uniforms.uUy = uUy; s.fragmentShader = 'uniform float uUy;\n' + s.fragmentShader.replace('vec4(vR,opacity)', 'vec4(mix(vR+vec3(.09,.05,.17),vR,uUy),opacity)'); }; cz.customProgramCacheKey = () => 'mkt' + ak;
    const grup = new THREE.Group(), ag = new THREE.SkinnedMesh(g, mat), ck = new THREE.SkinnedMesh(S.cizgiGeo(g), cz), kure = new THREE.Sphere(V(0, 2.8, 0), 7.2); ck.name = 'kontur'; grup.add(K[0]); for (const m of [ag, ck]) { m.bind(isk, bir); m.boundingSphere = kure; grup.add(m); }
    const T = A.T, tg = new THREE.BufferGeometry(); let tm = null; if (T.i.length) { tg.setAttribute('position', new THREE.Float32BufferAttribute(T.p, 3)); tg.setAttribute('kose', new THREE.Float32BufferAttribute(T.k, 2)); tg.setAttribute('ren', new THREE.Float32BufferAttribute(T.r, 4)); tg.setAttribute('v4', new THREE.Float32BufferAttribute(T.v, 4)); tg.setIndex(T.i); tg.boundingSphere = kure;
      tm = new THREE.ShaderMaterial({ vertexShader: TVS, fragmentShader: TFS, uniforms: { uT, uUy }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlpha, blendEquation: THREE.AddEquation }); const tul = new THREE.Mesh(tg, tm); tul.name = 'tul'; tul.renderOrder = 3; grup.add(tul); }
    let t = 1.7 * A.K.length % 5, dost = 1, sel = 0, kirp = 2, kf = 0; const O = { t: 0, d: 1, sel: 0, B, dt: 0, kay(ad, x, y, z) { const b = B[ad], q = b.userData.y; b.position.set(q.x + x, q.y + y, q.z + z); }, don(ad, x, y, z) { B[ad].rotation.set(x, y, z); } };
    if (MV.q.has('maketsay')) HM._say = A.L.map(e => [(e.g.index ? e.g.index.count : e.g.attributes.position.count) / 3 * (e.cizgi === 0 ? 1 : 2), e.g.type, e.kem, JSON.stringify(e.renk)]);
    const M = {
      grup, B, fx: A.fx, ucgen: g.index.count / 3 + S.cizgiGeo(g).index.count / 3 + T.i.length / 3,
      guncelle(dt) {
        t += dt; uT.value = (uT.value + dt) % 1000; sel = Math.max(0, sel - dt * .5); kirp -= dt; if (kirp < 0) { kirp = 2.2 + (sin(t * 91) * .5 + .5) * 3; kf = .16; } kf = Math.max(0, kf - dt);
        O.t = t; O.dt = dt; O.d = yum(.0, 1, dost); O.sel = sel > 0 ? sin(Math.min(1, sel) * PI) : 0; const ac = yum(.5, .64, dost) * (kf > 0 ? .06 : 1), a = Math.max(ac, .02), kp = ac < .3 ? 1 : .001;
        if (B.goz) { B.goz.scale.set(ac < .05 ? .001 : 1, a, 1); B.kapali.scale.setScalar(kp); } if (B.agiz) { const s = yum(.5, 1, dost); B.agiz.scale.set(kar(.3, 1, s), kar(.02, 1, s) * (1 + .08 * sin(t * 2.3)), 1); }
        anim(O);
      },
      uyan(k, d) { uUy.value = kis(k, 0, 1); dost = kis(d ?? k, 0, 1); return M; },
      selam() { sel = 1; return M; },
      bosalt() { if (grup.parent) grup.parent.remove(grup); S.cizgiGeo(g).dispose(); g.dispose(); tg.dispose(); mat.dispose(); cz.dispose(); tm && tm.dispose(); isk.dispose(); }
    };
    M.guncelle(0); return M;
  }
  /* küçük ortak süsler */
  function yaprakTac(A, L, renk, o) { L.forEach((b, i) => { const g = S.top(1, { seg: o.seg || 10 }), p = g.attributes.position; for (let j = 0; j < p.count; j++) { const x = p.getX(j), y = p.getY(j), z = p.getZ(j), q = 1 + .075 * sin(Math.atan2(z, x) * 5 + i * 2) * cos(y * 5 + i); p.setXYZ(j, x * q, y * q, z * q); } A.koy(g, renk, [b[0], b[1], b[2]], { s: [b[3], b[3] * (b[4] || .82), b[3]], k: o.k, cift: b[5], c: o.c }); }); }
  function mantar(A, x, z, s, renk, isik) { A.koy(S.tombul([[.16, 0], [.12, .3], [.13, .55]], 6, { keskin: 1 }), '#fff0dc', [x, 0, z], { s, c: 0 }); A.koy(S.tombul([[.05, .46], [.42, .5], [.36, .72], [.16, .88], [0, .92]], 8, { keskin: 1 }), [renk, renk, '#ffffff'], [x, 0, z], { s, t: 'isik', c: 0 }); A.nokta(0, [x, .7 * s, z], 1.1 * s, isik || renk, .5); }
  function cam(A, x, z, s, k1, k2, uc) { A.koy(new THREE.CylinderGeometry(.12, .17, .6, 6, 1, true), '#7a5a5c', [x, .3 * s, z], { s, t: 'tahta', c: .5 }); [[.82, .35, 1.1], [.64, 1.0, 1.0], [.42, 1.6, .95]].forEach((q, i) => A.koy(new THREE.ConeGeometry(q[0], q[2], 9, 1), uc ? [k1, k2, uc] : [k1, k2], [x, (q[1] + q[2] / 2) * s, z], { s, d: [0, i, 0], c: .7 })); }

  /* 1 · FISILDAYAN ORMAN: ağaç evli orman, ortada el sallayan Koca Meşe */
  HM.orman = () => {
    const A = atolye(), _ = A.fx = 0.98, yer = kari('#d2ee8e', '#a6da7c', '#7cc474', '#5cae70'), kabuk = ['#6a4450', '#94644f', '#c08a5c'], tac = ['#3c9560', '#6cc258', '#d6ec74'];
    taban(A, (x, z, r, c) => yer(r + .10 * sin(x * 2.1 + z) * cos(z * 1.7), c), '#4f9a6a', '#357a66');
    A.koy(yol([[.9, 4.6], [-.4, 3.3], [.5, 2.2], [.1, 1.0]], .46, .03), ['#f3dca4', '#e6c68c'], [0, 0, 0], { c: 0 });
    A.kemik('govde', [0, 0, -.6]).kemik('tac', [0, 3.7, -.6], 'govde').kemik('kolL', [.95, 2.55, -.45], 'govde').kemik('kolR', [-.95, 2.55, -.45], 'govde').kemik('elL', [2.3, 2.5, .1], 'kolL').kemik('elR', [-2.3, 2.5, .1], 'kolR');
    A.koy(S.tombul([[1.75, 0], [1.22, .55], [1.06, 1.6], [1.2, 2.6], [1.02, 3.9]], 11), kabuk, [0, 0, -.6], { t: 'tahta', k: 'govde' });
    [[[.8, .6, 0], [1.7, .35, .6], [2.5, .02, .75], .42], [[.5, .5, .3], [1.05, .3, 1.2], [1.35, .02, 1.75], .36], [[.9, .6, -.8], [2, .3, -1.2], [2.9, .02, -1.1], .4]].forEach(q => A.koy(S.boru([q[0], q[1], q[2]], q[3], .1, { seg: 4, kes: 6 }), ['#94644f', '#7a5050'], [0, 0, 0], { t: 'tahta', cift: 1 }));
    A.koy(S.boru([[.95, 2.55, -.45], [1.7, 2.25, -.1], [2.3, 2.5, .1]], .34, .22, { seg: 5, kes: 6 }), kabuk, [0, 0, 0], { t: 'tahta', k: 'kol*', cift: 1 });
    [[-.28, .62, 0], [.08, .78, .1], [.45, .55, 0]].forEach(q => A.koy(S.boru([[2.28, 2.45, .1], [2.32 + q[0] * .5, 2.5 + q[1] * .5, .14], [2.34 + q[0], 2.5 + q[1], .1 + q[2]]], .17, .09, { seg: 2, kes: 5 }), '#c08a5c', [0, 0, 0], { t: 'tahta', k: 'el*', cift: 1 }));
    yaprakTac(A, [[0, 5.35, -.9, 1.75], [1.75, 4.7, -.7, 1.3, .8, 1], [.95, 4.35, .25, 1.0, .8, 1], [0, 6.35, -.8, 1.15], [1.0, 5.85, -.4, 1.05, .8, 1], [0, 4.55, .5, .95, .72]], tac, { k: 'tac' });
    for (let i = 0; i < 9; i++) { const a = PI * (.04 + i / 8 * .92); A.koy(S.yaprak(.42, .75, .5, { seg: 3, kes: 4 }), ['#8fd45a', '#e6f48c'], [cos(a) * 2.75, 4.35 + sin(a) * 1.9, .05 + .5 * sin(i * 2)], { d: [.35, 0, a - PI / 2], t: 'yaprak', k: 'tac', c: 0 }); }
    [[-1.5, 5.3, .32], [1.7, 5.35, .3], [.35, 5.5, .62], [-.7, 6.6, .12], [2.5, 4.75, .32], [-2.55, 4.7, .3], [-.35, 4.85, 1.32], [1.05, 4.7, 1.2]].forEach((q, i) => { A.koy(pul(.21, .07, 0, 7), i % 2 ? ['#ff9ac8', '#ffe0ee'] : ['#ffe08a', '#fffbe0'], q, { d: [-.35, q[0] * .22, 0], k: 'tac', t: 'isik', c: 0 }); });
    A.yuz([0, 2.42, .5], { g: .47, r: .40, kem: 'govde', ac: .32, gz: -.03, iris: '#7a4a1e', iris2: '#f0a84a', kas: '#7ec455', agiz: [-.80, .32, .16], yanak: [.80, -.52, .17, -.08] });
    A.koy(S.top(.24, { seg: 9, y: .85 }), ['#a8704e', '#d8a070'], [0, 1.98, .70], { k: 'govde', c: .6 });
    [[0, .62, 1], [.32, .56, .9], [.62, .46, .62]].forEach((q, i) => A.koy(S.yaprak(.42, .85 * q[2] + .1, .3, { seg: 3, kes: 5 }), ['#7ec455', '#c8ea78'], [q[0], 1.22 + i * .09, q[1] + .02], { d: [PI - .12, 0, -q[0] * .35], t: 'yaprak', k: 'govde', cift: !!i, c: 0 }));
    // dallarda fener meyveleri
    [[1.35, 3.75, .75, .42], [2.55, 4.0, -.2, .5]].forEach((q, i) => [1, -1].forEach(s => { const ad = 'f' + i + (s > 0 ? 'L' : 'R'); A.kemik(ad, [s * q[0], q[1], q[2]], 'tac'); A.koy(new THREE.CylinderGeometry(.025, .025, q[3], 4, 1, true), '#5a3a48', [s * q[0], q[1] - q[3] / 2, q[2]], { k: ad, c: 0 }); A.koy(S.top(.23, { seg: 7, y: 1.1 }), ['#ffb13d', '#fff3a8'], [s * q[0], q[1] - q[3] - .2, q[2]], { k: ad, t: 'isik', c: 0 }); A.nokta(0, [s * q[0], q[1] - q[3] - .2, q[2] + .1], .85, '#ffd977', .7); }));
    // ağaç evler
    [[-3.45, -1.7, 1, '#ff9a6a'], [3.35, -2.1, .86, '#b48aff']].forEach((q, j) => A.icinde(M4([q[0], 0, q[1]], [0, 0, 0], q[2]), () => {
      A.koy(S.tombul([[.85, 0], [.55, .5], [.46, 1.7], [.6, 2.6]], 9, { keskin: 1 }), kabuk, [0, 0, 0], { t: 'tahta' }); yaprakTac(A, [[0, 4.35, -.25, 1.15], [-.75, 3.35, 0, .85], [.8, 3.5, -.1, .8]], ['#3a8f66', '#7ccb62', '#c9ec7c'], { k: 'kok', seg: 8 });
      A.koy(new THREE.CylinderGeometry(.42, .36, .62, 8, 1), ['#d8a070', '#f3cd98'], [.12, 2.85, .62], { t: 'tahta', c: .7 }); A.koy(new THREE.ConeGeometry(.66, .72, 9, 1), [q[3], q[3], '#ffe0b0'], [.12, 3.5, .62], { t: 'kumas', c: .8 }); A.koy(pul(.15, .02, 0, 9), '#fff0a0', [.12, 2.88, 1.04], { t: 'isik', c: .4 }); A.nokta(0, [.12, 2.88, 1.15], .7, '#ffe08a', .75);
      A.koy(pul(.27, .03, 0, 11), ['#ffce6a', '#fff0a0'], [0, .62, .57], { s: [1, 1.4, 1], d: [-.14, 0, 0], t: 'isik', c: .8 }); A.nokta(0, [0, .7, .75], .9, '#ffd070', .5);
    }));
    mantar(A, -3.0, 2.35, 1.15, '#7dffc0'); mantar(A, -2.35, 3.0, .75, '#ffb0d8'); mantar(A, 3.2, 2.0, 1.0, '#ffb0d8'); mantar(A, 2.6, 2.85, .7, '#7dffc0');
    yaprakTac(A, [[-4.1, .28, .7, .62], [4.15, .28, .35, .6], [1.9, .18, 3.7, .4], [-1.7, .2, 3.9, .42]], ['#4f9e60', '#a8dc6c'], { k: 'kok', seg: 7 });
    A.serit(6, (u, v) => [-2.6 + u * 2.6 + v * .5, 7.2 - u * 7, -2.6 + u * 2.8], 6, 2, ['#fff2b0'], .30).serit(6, (u, v) => [1.0 + u * 2.4 + v * .42, 7.4 - u * 7.2, -2.4 + u * 3], 6, 2, ['#fff2b0'], .26, .5);
    for (let i = 0; i < 14; i++) A.nokta(1, [cos(i * 2.4) * (2 + (i % 3)), .3, sin(i * 2.4) * 2.2 + 1.2], .17, i % 3 ? '#ffe98a' : '#b8ffd0', 1, i / 14); A.uyku(16, 5.5);
    return tamamla(A, o => { const t = o.t, d = o.d, b = o.B, s = Math.max(o.sel, .0); o.don('govde', .04 * (1 - d) + .012 * sin(t * .9), 0, .022 * sin(t * 1.1) * (1 + d)); o.don('tac', .02 * sin(t * .8), 0, .025 * sin(t * 1.1 - .6)); b.tac.scale.setScalar(1 + .012 * sin(t * 1.3));
      o.don('kolL', 0, 0, kar(-.55, .32 + .08 * sin(t * 1.6), d)); o.don('elL', 0, 0, kar(-.4, .1 + .42 * sin(t * 4.2) * (.45 + .55 * yum(-.2, .5, sin(t * .7)) + s), d)); o.don('kolR', 0, 0, kar(.55, .08 + .06 * sin(t * 1.3 + 1), d)); o.don('elR', 0, 0, kar(.4, .1 * sin(t * 1.8), d));
      for (const k of ['f0L', 'f0R', 'f1L', 'f1R']) o.don(k, .1 * sin(t * 1.7 + k.charCodeAt(1)), 0, .16 * sin(t * 1.4 + k.charCodeAt(1) * 2 + k.charCodeAt(2))); });
  };

  /* 2 · BATIK KRALLIK: sırtında çan kuleli şehir taşıyan Adakabuk */
  HM.batik = () => {
    const A = atolye(), _ = A.fx = -0.98, su = kari('#9af4e6', '#5fe0da', '#38c2d2', '#2aa3c6'), ten = ['#3fa58c', '#6fd6ab', '#a6ecc0'];
    taban(A, (x, z, r, c) => su(r * .95 + .10 * sin(x * 1.7 + z * .6) * cos(z * 1.9), c), '#2f8fb4', '#24689a');
    A.kemik('govde', [0, .4, -.5]).kemik('bas', [0, 1.1, 1.3], 'govde').kemik('yuzL', [2.0, .7, .5], 'govde').kemik('yuzR', [-2.0, .7, .5], 'govde').kemik('can', [0, 4.62, -.75], 'govde');
    const kab = S.tombul([[2.5, .32], [2.62, .62], [2.35, 1.25], [1.6, 2.0], [.8, 2.3], [0, 2.36]], 20, { keskin: 1 }), k1 = C('#c56a48'), k2 = C('#ffb46e'), k3 = C('#8a4450');
    A.koy(kab, (x, y, z, nx, ny, nz, c) => { const a = Math.atan2(z, x) / (2 * PI) * 10, f = Math.abs(a - Math.round(a)), r = Math.hypot(x, z); c.copy(k1).lerp(k2, yum(.3, 2.2, y)); if (f < .06 && r > .9) c.lerp(k3, .55); }, [0, 0, -.7], { s: [1, 1, .92], t: 'parlak', k: 'govde' });
    A.koy(S.halka(2.56, .2, { kes: 5, seg: 20 }), ['#f0c890', '#ffe9c0'], [0, .5, -.7], { d: [PI / 2, 0, 0], s: [1, .92, 1], k: 'govde', c: .7 });
    // kabuktaki şehir
    const kule = (x, y, z, r, h, cat, p) => { A.koy(new THREE.CylinderGeometry(r * .86, r, h, 10, 1, true), ['#ffd3c4', '#fff4e6'], [x, y + h / 2, z], { k: 'govde', c: .7 }); A.koy(S.halka(r * .95, r * .13, { kes: 4, seg: 10 }), '#ffcf7a', [x, y + h, z], { d: [PI / 2, 0, 0], k: 'govde', t: 'metal', c: 0 }); A.koy(S.tombul([[r * 1.22, 0], [r * 1.0, r * .7], [r * .3, r * 1.75], [0, r * 2.4]], 9, { keskin: 1 }), [cat, cat, '#ffe6c8'], [x, y + h, z], { k: 'govde', t: 'pul' }); for (let i = 0; i < p; i++) { A.koy(pul(r * .24, .02, 0, 9), ['#ffb84a', '#fff2a0'], [x, y + h * (.72 - i * .36), z + r * .93], { s: [1, 1.45, 1], k: 'govde', t: 'isik', c: .4 }); } if (p) A.nokta(0, [x, y + h * .6, z + r * 1.3], r * 1.5, '#ffd68a', .55); };
    kule(-1.35, 1.75, -.45, .42, 1.15, '#ff8a8a', 1); kule(1.4, 1.7, -.4, .44, .95, '#b08af0', 1); kule(-.72, 2.1, -1.35, .46, 2.1, '#ffb05a', 2); kule(.85, 2.1, -1.4, .4, 1.6, '#4fc8d8', 1);
    // çan kapısı
    for (const s of [1, -1]) A.koy(new THREE.CylinderGeometry(.17, .21, 2.0, 8, 1, true), ['#ffd3c4', '#fff4e6'], [s * .55, 3.2, -.75], { k: 'govde', c: .7 }); A.koy(S.halka(.55, .19, { kes: 6, seg: 10, yay: PI }), ['#fff4e6', '#ffe0cc'], [0, 4.2, -.75], { k: 'govde', c: .7 }); A.koy(S.top(.17, { seg: 8 }), '#ffd45e', [0, 5.02, -.75], { k: 'govde', t: 'metal', c: .5 });
    A.koy(S.tombul([[.42, 0], [.33, .14], [.24, .48], [0, .62]], 9, { keskin: 1 }), ['#f0a22e', '#ffe48a'], [0, 3.88, -.75], { k: 'can', t: 'metal', c: .7 }); A.koy(S.top(.1, { seg: 7 }), '#c87a2a', [0, 3.86, -.75], { k: 'can', c: .3 }); A.nokta(0, [0, 4.15, -.5], 1.15, '#ffe08a', .55);
    // merdiven, palmiye
    for (let i = 0; i < 4; i++) A.koy(new THREE.BoxGeometry(.95 - i * .08, .2, .34), ['#ffe2c4', '#fff6e8'], [0, 1.42 + i * .22, 1.12 - i * .36], { k: 'govde', c: .5 });
    for (const [x, z, s, y] of [[-1.85, .35, 1, 1.35], [1.95, .3, .85, 1.3]]) { A.koy(S.boru([[0, 0, 0], [.1 * Math.sign(x), .5, 0], [.3 * Math.sign(x), 1.0, 0]], .11, .08, { seg: 3, kes: 6 }), '#b07a58', [x, y, z], { s, k: 'govde', c: .5 }); for (let i = 0; i < 5; i++) A.koy(S.yaprak(.4, .9, 1.5, { seg: 3, kes: 4 }), ['#3fa860', '#b2e66a'], [x + .3 * Math.sign(x) * s, y + 1.0 * s, z], { s, d: [.9, i / 5 * 2 * PI, 0, 'YXZ'], k: 'govde', t: 'yaprak', c: 0 }); }
    // baş
    A.koy(S.boru([[0, .75, .9], [0, .95, 1.7], [0, 1.3, 2.3]], .72, .62, { seg: 4, kes: 9 }), ten, [0, 0, 0], { k: 'bas' }); A.koy(S.top(1.14, { seg: 14, x: 1.1, y: .9, z: .95 }), ten, [0, 1.62, 2.5], { k: 'bas' });
    A.yuz([0, 1.78, 3.44], { g: .54, r: .43, kem: 'bas', ac: .42, gz: -.02, iris: '#8a4a1e', iris2: '#f2a850', agiz: [-.56, .40, .08, .16], yanak: [.95, -.42, .19, -.3] });
    [-.55, 0, .55].forEach(a => A.koy(S.yaprak(.34, .6, .7, { seg: 3, kes: 5 }), ['#3fa860', '#b2e66a'], [a * .35, 2.52, 2.45], { d: [.4, 0, -a], k: 'bas', t: 'yaprak', c: .5 })); A.koy(S.top(.17, { seg: 8 }), ['#ff8ab0', '#ffd0dc'], [0, 2.62, 2.65], { k: 'bas', c: .5 });
    // yüzgeçler
    A.koy(S.top(1, { seg: 12 }), ten, [3.0, .6, 1.3], { s: [1.35, .2, .66], d: [.1, -.5, .12], k: 'yuz*', cift: 1 });
    // batık kuleler, kemer, mercan
    A.icinde(M4([-3.7, -.15, -2.0], [0, .3, .24]), () => { A.koy(new THREE.CylinderGeometry(.5, .62, 3.0, 10, 1, true), ['#6fb8c4', '#ffe2d2', '#fff4e6'], [0, 1.5, 0], {}); A.koy(S.tombul([[.72, 0], [.62, .4], [.25, 1.1], [0, 1.5]], 10, { keskin: 1 }), ['#ff8a8a', '#ff9f90', '#ffe0c0'], [0, 3.0, 0], { t: 'pul' }); for (const y of [2.3, 1.4]) A.koy(pul(.15, .02, 0, 9), '#ffe48a', [.05, y, .6], { s: [1, 1.5, 1], t: 'isik', c: .4 }); A.nokta(0, [.05, 2.1, .8], 1, '#ffd68a', .5); });
    A.icinde(M4([3.75, 0, -1.9], [0, -.45, -.1]), () => { for (const s of [1, -1]) A.koy(new THREE.CylinderGeometry(.24, .3, 1.9, 8, 1, true), ['#6fb8c4', '#ffe2d2'], [s * .72, .85, 0], {}); A.koy(S.halka(.74, .26, { kes: 6, seg: 10, yay: PI }), ['#ffe2d2', '#fff4e6'], [0, 1.8, 0], {}); });
    [[-3.6, 1.9, '#ff8a8a', 1], [3.7, 1.5, '#ffb45e', .9], [-2.5, 3.5, '#b08af0', .6], [2.9, 2.95, '#ff9ac0', .7]].forEach((q, j) => { for (let i = 0; i < 4; i++) { const a = -.75 + i * .5; A.koy(S.boru([[0, 0, 0], [a * .35, .45, .05], [a * .95, .95 - Math.abs(a) * .2, .1 * (i % 2)]], .16, .11, { seg: 2, kes: 5, uc: .3 }), [q[2], '#ffe8d8'], [q[0], -.02, q[1]], { s: q[3], d: [0, j, 0], c: .6 }); } });
    // su: halkalar ve kabuktan akan iki çağlayan
    A.serit(7, (u, v) => { const a = u * 2 * PI, r = 2.6 + (v + 1) * 1.12; return [cos(a) * r, .035, sin(a) * r * .97 - .1]; }, 36, 1, '#ffffff', .8); { const v4 = A.T.v; const n = v4.length / 4 - 74; for (let i = 0; i < 74; i++) { const x = v4[(n + i) * 4 + 2], y = v4[(n + i) * 4 + 3]; v4[(n + i) * 4 + 2] = Math.abs(((y * 6) % 2) - 1) * .7; v4[(n + i) * 4 + 3] = (x + 1) / 2; } }
    for (const s of [1, -1]) A.serit(4, (u, v) => { const w = .24 + u * .1, y = 1.86 - 1.86 * Math.pow(u, 1.25), q = 1.18 + 1.12 * Math.pow(u, .55); return [s * (q * .62 + .42) + v * w * .8, y + .06, q * .92 - .18 + .22]; }, 9, 2, ['#dffcff', '#9deef8'], .92, s * .3);
    for (let i = 0; i < 11; i++) A.nokta(1, [cos(i * 2.4) * 3.6, .1, sin(i * 2.4) * 3.0 + .6], .17, i % 2 ? '#e6ffff' : '#ffe6b0', 1, i / 11); A.uyku(16, 5);
    return tamamla(A, o => { const t = o.t, d = o.d; o.kay('govde', 0, .10 * sin(t * 1.1), 0); o.don('govde', .025 * sin(t * .9), 0, .03 * sin(t * .8 + 1)); o.kay('bas', 0, .22, .05); o.don('bas', kar(-.42, -.50 + .03 * sin(t * 1.5), d), .10 * sin(t * .6) * d, .05 * sin(t * 1.2) * d); o.don('can', 0, 0, .34 * sin(t * 2.6) * kar(.15, 1, d));
      o.don('yuzL', 0, .1 * sin(t * 1.1), kar(-.05, .62 + .38 * sin(t * 3.6) * (.5 + .5 * yum(-.3, .5, sin(t * .7)) + o.sel), d)); o.don('yuzR', 0, -.18 * sin(t * 1.1), -.05 + .16 * sin(t * 1.1 + .6)); });
  };

  /* 3 · ALTIN BOZKIR: rüzgâr yeleli Yelhan, gülümseyen taş kahraman, dönen yel */
  HM.bozkir = () => {
    const A = atolye(), _ = A.fx = 1.08, ot = kari('#fff0a4', '#f7d368', '#e8b34c', '#d1953f'), tuy = ['#d99a3e', '#f3c867', '#ffe7a6'], yele = ['#fff3cf', '#ffe2a0', '#ffffff'];
    taban(A, (x, z, r, c) => { ot(r * .9 + .13 * sin((x * .8 + z) * 2.1 + sin(x * 1.3)), c); }, '#c9853f', '#a05c40');
    A.koy(yol([[-1.4, 4.7], [-.6, 3.4], [.6, 2.7], [1.0, 1.4]], .5, .03), ['#fff6cc', '#fbe7b0'], [0, 0, 0], { c: 0 });
    // at: kendi içinde +z'ye bakar, sonra üç çeyrek döner
    A.icinde(M4([.1, 0, -.15], [0, .55, 0], 1.08), () => {
      A.kemik('at', [0, 1.9, -.3]).kemik('boyun', [0, 2.5, .7], 'at').kemik('bas', [0, 4.0, 1.35], 'boyun').kemik('y1', [0, 3.2, .85], 'boyun').kemik('y2', [0, 4.1, .95], 'bas').kemik('kuyruk', [0, 2.5, -1.75], 'at').kemik('on', [.44, 1.75, .8], 'at').kemik('onA', [.44, .95, .85], 'on').kemik('kulL', [.34, 4.95, 1.2], 'bas').kemik('kulR', [-.34, 4.95, 1.2], 'bas');
      A.koy(S.boru([[0, 2.12, -1.75], [0, 2.1, -.9], [0, 2.02, 0], [0, 2.3, 1.0]], .8, .8, { seg: 8, kes: 12, uc: .22 }), tuy, [0, 0, 0], { k: 'at' }); A.koy(S.boru([[0, 2.2, .65], [0, 3.1, 1.1], [0, 4.1, 1.4]], .76, .5, { seg: 5, kes: 10 }), tuy, [0, 0, 0], { k: 'boyun' });
      A.koy(S.top(.78, { seg: 14, x: .95, y: .95, z: 1 }), tuy, [0, 4.35, 1.62], { k: 'bas' }); A.koy(S.top(.56, { seg: 12, x: 1, y: .82, z: 1.05 }), ['#f0cfa8', '#fff2dc'], [0, 3.98, 2.32], { k: 'bas' }); for (const s of [1, -1]) A.koy(pul(.07, .01, 0, 8), '#8a5648', [s * .2, 4.12, 2.86], { d: [-.3, s * .35, 0], k: 'bas', t: 'isik', c: 0 });
      A.yuz([0, 4.56, 2.16], { g: .50, r: .36, kem: 'bas', ac: .72, gz: -.03, iris: '#6a3a1e', iris2: '#e09a48', agiz: [-.70, .19, .69, .25], yanak: [.62, -.42, .14, .06] });
      A.koy(S.koni(.2, .55, { seg: 3, kes: 6 }), ['#f3c867', '#ffe7a6'], [.36, 4.92, 1.35], { d: [-.05, 0, -.25], k: 'kul*', cift: 1, c: .7 });
      // dizgin ve örtü
      A.koy(S.halka(.57, .06, { kes: 5, seg: 14 }), '#e8564a', [0, 4.08, 2.12], { s: [1, .86, 1], d: [-.12, 0, 0], k: 'bas', c: 0 }); A.koy(S.top(.14, { seg: 7 }), '#5fe0d8', [0, 5.02, 2.0], { k: 'bas', t: 'parlak', c: 0 });
      { const g = new THREE.CylinderGeometry(.87, .87, 1.05, 14, 1, true, -1.9, 3.8); g.rotateX(PI / 2); g.rotateZ(PI); A.koy(g, (x, y, z, nx, ny, nz, c) => c.set(Math.abs(z) > .4 ? '#ffd45e' : '#e0584c'), [0, 2.09, -.55], { k: 'at', t: 'kumas', c: .5 }); const h = new THREE.CylinderGeometry(.895, .895, .5, 14, 1, true, -1.7, 3.4); h.rotateX(PI / 2); h.rotateZ(PI); A.koy(h, ['#3fb8c0', '#6fe4dc'], [0, 2.09, -.55], { k: 'at', t: 'kumas', c: 0 }); }
      // bacaklar
      const bacak = (x, z, k) => { A.koy(S.tombul([[.2, .38], [.25, .85], [.3, 1.2], [.42, 2.0]], 9, { keskin: 1 }), ['#fffaf0', '#fff0cc', '#f3c867'], [x, 0, z], { k: k || 'kok' }); A.koy(S.tombul([[.34, 0], [.31, .2], [.23, .44]], 9, { keskin: 1 }), ['#e8a030', '#ffd86a'], [x, .02, z], { k: k || 'kok', t: 'metal', c: .7 }); };
      bacak(-.44, .85); bacak(.44, -1.5); bacak(-.44, -1.5);
      A.koy(S.tombul([[.26, .86], [.32, 1.3], [.44, 2.0]], 9, { keskin: 1 }), ['#ffe7b0', '#f3c867'], [.44, 0, .85], { k: 'on' }); A.koy(S.top(.27, { seg: 8 }), '#ffe7b0', [.44, .95, .85], { k: 'on', c: .6 }); A.koy(S.tombul([[.2, .38], [.26, .95]], 9, { keskin: 1 }), ['#fffaf0', '#ffe7b0'], [.44, 0, .85], { k: 'onA' }); A.koy(S.tombul([[.34, 0], [.31, .2], [.23, .44]], 9, { keskin: 1 }), ['#e8a030', '#ffd86a'], [.44, .02, .85], { k: 'onA', t: 'metal', c: .7 });
      // rüzgâr yelesi
      const lule = (n, k, w, o) => { const g = S.boru(n, w, .05, { seg: 5, kes: 4, yassi: .42, x: [0, 1, 0], r: t => w * Math.pow(sin(PI * Math.min(1, .16 + t * .82)), .8) + .02 }); A.koy(g, o ? ['#ffd382', '#fff3cc'] : ['#ffe9b4', '#ffffff'], [0, 0, 0], { k, c: .6 }); };
      for (let i = 0; i < 7; i++) { const u = i / 6, y = 2.75 + u * 2.25, z = .55 + u * .55, s = (i % 2 ? 1 : -1) * .22, b = 1 + .16 * (i % 3); lule([[0, y, z], [s * 1.6, y + .22, z - .62 * b], [s * 2.8, y - .42, z - 1.12 * b], [s * 2.6, y - .62, z - 1.72 * b]], u > .45 ? 'y2' : 'y1', .44, i % 2); }
      for (const s of [-.5, .1, .62]) lule([[s * .2, 4.95, 1.3], [s * .6, 5.26, 1.75], [s * 1.0, 4.98, 2.22]], 'bas', .24, s < 0);
      for (let i = 0; i < 5; i++) { const a = (i - 2) * .2, q = (i - 2) * .34; lule([[0, 2.5, -1.75], [a, 3.0 + q * .5, -2.4], [a * 1.6, 2.75 + q, -3.1], [a * 1.4, 3.05 + q * 1.3, -3.75]], 'kuyruk', .40, i % 2); }
    });
    // yarı beline kadar otta duran gülümseyen taş kahraman
    A.icinde(M4([-2.95, -.35, -2.2], [0, .12, .07], 1.1), () => {
      const t1 = ['#8f86a4', '#c4b8c4', '#ece0d4'], t2 = ['#b8a488', '#e6d2a6', '#f8ecc8']; A.koy(S.top(1.55, { seg: 11, y: 1.12 }), t1, [0, 1.6, 0], {}); A.koy(S.tombul([[1.62, 0], [1.52, .55], [1.05, 1.2], [0, 1.6]], 13, { keskin: 1 }), t2, [0, 2.3, -.1], { t: 'tas' }); A.koy(S.halka(1.58, .17, { kes: 4, seg: 13 }), t2, [0, 2.32, -.08], { d: [PI / 2, 0, 0], t: 'tas', c: .5 });
      for (const [y, q, l] of [[2.55, .35, 1.7], [2.35, .75, 1.35]]) A.koy(S.yaprak(.62, l, .5, { seg: 3, kes: 5, uc: .6 }), ['#cbb898', '#fff6dc'], [1.45, y, .1], { d: [0, 0, -q], cift: 1, c: 0 }); A.koy(S.kristal(.26, .55, { kenar: 5 }), ['#ffb84a', '#fff0a0'], [0, 2.4, 1.42], { d: [-.25, 0, 0], t: 'kristal', c: 0 });
      for (let i = 0; i < 3; i++) A.koy(S.yaprak(.6, 1.25 - i * .12, 1.6, { seg: 3, kes: 5 }), ['#6f9e4c', '#c8dc78'], [0, 3.75 - i * .12, .1 - i * .3], { d: [-.9 - i * .28, 0, 0], t: 'yaprak', c: 0 }); A.koy(S.top(.26, { seg: 8, y: 1.1 }), t1, [0, 1.42, 1.5], { t: 'tas', c: 0 });
      for (const s of [1, -1]) { A.koy(S.boru([[-.3, 0, 0], [0, .15, .07], [.3, 0, 0]], .06, .06, { seg: 5, kes: 4 }), '#5c4a62', [s * .58, 1.68, 1.37], { d: [0, s * .38, 0], t: 'duz', c: 0 }); A.koy(pul(.2, .03, 0, 9), '#f0a49a', [s * .92, 1.25, 1.24], { d: [0, s * .6, 0], t: 'isik', c: 0 }); } A.koy(S.boru([[-.5, .15, -.1], [0, -.08, .08], [.5, .15, -.1]], .06, .06, { seg: 6, kes: 4 }), '#5c4a62', [0, .96, 1.40], { t: 'duz', c: 0 });
    });
    // bayraklı direkler
    [['b1', 2.05, -2.9, 4.0, '#3fb8c0'], ['b2', 4.2, 1.7, 2.3, '#e0584c'], ['b3', 3.9, -2.2, 3.0, '#ff9a3c']].forEach(q => { A.kemik(q[0], [q[1], q[3] - .35, q[2]]); A.koy(new THREE.CylinderGeometry(.06, .08, q[3], 6, 1, true), '#9a6248', [q[1], q[3] / 2, q[2]], { t: 'tahta', c: .5 }); A.koy(S.top(.12, { seg: 6 }), '#ffd45e', [q[1], q[3] + .05, q[2]], { t: 'metal', c: 0 }); const g = new THREE.PlaneGeometry(1.15, .62, 6, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const u = p.getX(i) / 1.15 + .5; p.setXYZ(i, u * 1.5, p.getY(i) * (1 - u * .72) * 1.35, sin(u * 5) * .14); } g.computeVertexNormals(); const g2 = g.clone(), ix = g2.index; for (let i = 0; i < ix.count; i += 3) { const a = ix.getX(i); ix.setX(i, ix.getX(i + 1)); ix.setX(i + 1, a); } g2.computeVertexNormals(); for (const h of [g, g2]) A.koy(h, q[4], [q[1] + .04, q[3] - .38, q[2]], { k: q[0], t: 'kumas', c: h === g ? .6 : 0 }); });
    // ot öbekleri, gelincikler
    [[-4.1, 1.5], [-3.3, 2.75], [-2.3, 3.8], [2.4, 3.6], [3.6, 2.5], [4.35, 1.2], [-1.5, -3.9], [.6, -4.2], [4.3, -1.0], [-4.5, -.6]].forEach((q, i) => { for (let j = 0; j < 3 - i % 2; j++) A.koy(S.yaprak(.38, .95 + .25 * (j % 2), .5, { seg: 2, kes: 4 }), ['#c98f38', '#f3c854', '#fff3ae'], [q[0] + (j - 1) * .2, -.02, q[1]], { d: [.1, 0, -(j - 1) * .38 - .12], t: 'yaprak', c: 0 }); });
    [[-3.0, 1.6], [-3.75, 2.2], [-2.6, 3.05], [3.0, 3.1], [2.1, 4.1], [3.9, 1.9]].forEach((q, i) => { A.koy(new THREE.CylinderGeometry(.03, .03, .5, 4, 1, true), '#8aa04a', [q[0], .25, q[1]], { c: 0 }); A.koy(S.tombul([[.05, 0], [.3, .16], [.33, .28], [0, .2]], 8, { keskin: 1 }), ['#e0402e', '#ff8a5a'], [q[0], .46, q[1]], { d: [.45, 0, 0], c: 0 }); A.koy(S.top(.09, { seg: 5 }), '#6a3448', [q[0], .70, q[1] + .12], { c: 0 }); });
    // dönen yel
    const hx = 2.95, hz = -.25; for (const f of [0, .5]) A.serit(5, (u, v) => { const a = (v + 1) * PI + f * PI, r = .22 + Math.pow(u, 1.25) * 1.25; return [hx + cos(a) * r + .3 * sin(u * 4.5), u * 4.5, hz + sin(a) * r]; }, 12, 12, ['#ffcf7a', '#fff0c0', '#dfeeff'], .42, f); A.nokta(0, [hx, .1, hz], .9, '#fff3c0', .35);
    A.serit(5, (u, v) => [-4.6 + u * 9, 5.6 + sin(u * 6) * .35 + v * .12, -1.6 + u * .6], 20, 1, ['#fff8dc'], .55, .2).serit(5, (u, v) => [-4.4 + u * 8.4, 3.3 + sin(u * 7 + 1) * .3 + v * .1, -2.4], 20, 1, ['#fff8dc'], .5, .7);
    for (let i = 0; i < 10; i++) A.nokta(1, [cos(i * 2.4) * 3.4, .3, sin(i * 2.4) * 2.8 + .6], .16, '#fff2b0', 1, i / 10); A.uyku(16, 5.2);
    return tamamla(A, o => { const t = o.t, d = o.d, y = kar(.35, 1, d); o.kay('at', 0, .03 * sin(t * 1.6), 0); o.don('boyun', kar(.26, .02 * sin(t * 1.3), d), .05 * sin(t * .8) * d, 0); o.don('bas', kar(.30, .05 * sin(t * 1.6 + .5), d), .06 * sin(t * .7) * d, .07 * sin(t * 1.1) * d);
      o.don('y1', .08 * sin(t * 2.4) * y, .16 * sin(t * 1.9) * y, 0); o.don('y2', .10 * sin(t * 2.4 - .8) * y, .16 * sin(t * 1.9 - .7) * y, 0); o.don('kuyruk', .12 * sin(t * 2.1) * y, .30 * sin(t * 1.6) * y, 0); const e = d * (yum(-.1, .5, sin(t * .8)) + o.sel); o.don('on', -.95 * kis(e, 0, 1) + .12 * sin(t * 6) * e, 0, 0); o.don('onA', 1.25 * kis(e, 0, 1) - .3 * sin(t * 6) * e, 0, 0); o.don('kulL', 0, 0, -.12 * Math.max(0, sin(t * 2.7))); o.don('kulR', 0, 0, .12 * Math.max(0, sin(t * 2.2 + 1)));
      ['b1', 'b2', 'b3'].forEach((k, i) => o.don(k, .1 * sin(t * 3 + i), .30 * sin(t * 2.2 + i * 2), .07 * sin(t * 4 + i))); });
  };

  /* 4 · DAĞALTI ŞEHRİ: kapısı ışıldayan kristal dağ, önünde Gümgüm */
  HM.dagalti = () => {
    const A = atolye(), _ = A.fx = -0.98, do_ = kari('#b9b0e6', '#988fd0', '#7d74b8', '#665ca4'), dag = ['#6a58b4', '#8f7cd8', '#c4b0f6'], tas = ['#b89a86', '#e0c6a4', '#fae6c4'];
    taban(A, (x, z, r, c) => { do_(r + .08 * sin(x * 3) * sin(z * 3), c); if (Math.abs(r - .62) < .02) c.set('#ffd98a'); }, '#54489c', '#3c3480');
    A.koy(yol([[0, 4.7], [0, 3.6], [0, 2.4], [0, 1.0]], .62, .03), ['#ffe3a4', '#ecc47e'], [0, 0, 0], { c: 0 });
    // dağ: üç kâğıt sırt
    const sirt = (yer, s, seg) => A.koy(S.tombul([[2.0, 0], [1.75, 1.0], [1.3, 2.4], [.85, 3.6], [.34, 4.7], [0, 5.0]], seg, { keskin: 1 }), (x, y, z, nx, ny, nz, c) => { kari(...dag)(y / 5, c); if (y > 3.55) c.set('#ffe6f0'); }, yer, { s });
    sirt([0, 0, -2.5], [1.4, 1.42, .75], 10); sirt([-2.6, 0, -2.1], [.95, .86, .75], 8); sirt([2.7, 0, -2.2], [.95, .98, .72], 8);
    // dev kapı
    A.koy(pul(1.36, .06, 0, 18), ['#ffc88a', '#fff2b4'], [0, 3.3, -.98], { t: 'isik', c: 0 }); A.koy(new THREE.PlaneGeometry(2.72, 3.3), ['#ff9ad8', '#ffc88a'], [0, 1.65, -.96], { t: 'isik', c: 0 }); A.koy(S.halka(1.46, .27, { kes: 6, seg: 14, yay: PI }), ['#e0a040', '#ffe07a'], [0, 3.3, -.9], { t: 'metal' }); A.koy(new THREE.CylinderGeometry(.3, .36, 3.3, 8, 1, true), ['#c9853f', '#ffd45e'], [1.46, 1.65, -.9], { cift: 1, t: 'metal' }); A.koy(new THREE.CylinderGeometry(.44, .44, .26, 8, 1), ['#e0a040', '#fff0a8'], [1.46, 3.25, -.9], { cift: 1, t: 'metal', c: .6 });
    A.koy(S.kristal(.32, .95), ['#4fd8f0', '#d8ffff'], [0, 4.6, -.72], { t: 'kristal' }); for (const a of [.75, 1.35]) A.koy(S.top(.15, { seg: 7 }), a > 1 ? '#ff7ab8' : '#5fe8f0', [cos(a) * 1.46, 3.3 + sin(a) * 1.48, -.62], { cift: 1, t: 'isik', c: 0 }); A.nokta(0, [0, 3.6, -.6], 2.5, '#ffcf8a', .45);
    // kristal öbekleri
    [[-3.6, .2, 1, '#4fdcf0', '#ff8ad8'], [3.75, .1, 1.1, '#ff8ad8', '#ffe07a'], [-4.0, -1.2, .8, '#ffe07a', '#4fdcf0'], [2.95, 2.95, .55, '#4fdcf0', '#ff8ad8'], [-2.9, 3.1, .5, '#ff8ad8', '#4fdcf0']].forEach((q, i) => { [[0, 0, .36, 1.75, 0], [.42, .12, .26, 1.15, -.42], [-.4, .15, .28, 1.25, .4]].forEach((k, j) => A.koy(S.kristal(k[2], k[3]), [j === 1 ? q[4] : q[3], '#ffffff'], [q[0] + k[0] * q[2], -.04, q[1] + k[1]], { s: q[2], d: [0, i, k[4]], t: 'kristal', c: .7 })); A.nokta(0, [q[0], .9 * q[2], q[1] + .3], 1.45 * q[2], q[3], .55); });
    A.koy(S.kristal(.2, .8), ['#4fdcf0', '#e6ffff'], [1.75, 4.1, -1.75], { d: [.3, 0, -.7], t: 'kristal', c: .7 }); A.koy(S.kristal(.18, .7), ['#ff8ad8', '#ffe6f6'], [-1.7, 3.8, -1.7], { d: [.3, 0, .7], t: 'kristal', c: .7 });
    // sırtlardaki minik evler ve pencereler
    [[-2.95, 1.55, -.85], [-2.15, 2.35, -1.05], [2.45, 1.5, -.85], [3.15, 2.35, -1.15], [2.5, 3.1, -1.35], [-2.75, 3.05, -1.3]].forEach((q, i) => { A.koy(pul(.17, .02, 0, 9), i % 2 ? '#fff0a0' : '#b8fbff', q, { s: [1, 1.35, 1], t: 'isik', c: 0 }); A.nokta(0, [q[0], q[1], q[2] + .15], .55, i % 2 ? '#ffe08a' : '#8af4ff', .6); });
    // dönen çark
    for (const [ad, x, y, z, r, n] of [['c1', -4.0, 2.55, -1.3, .82, 8], ['c2', -3.05, 3.75, -1.15, .5, 6]]) { A.kemik(ad, [x, y, z]); A.koy(S.halka(r * .72, r * .2, { kes: 5, seg: 11 }), ['#b86a44', '#f0a868'], [x, y, z], { k: ad, t: 'metal' }); for (let i = 0; i < n; i++) { const a = i / n * 2 * PI; A.koy(new THREE.BoxGeometry(r * .3, r * .3, r * .3), '#e0945a', [x + cos(a) * r * .98, y + sin(a) * r * .98, z], { d: [0, 0, a], k: ad, t: 'metal', c: .5 }); if (i < 2) A.koy(new THREE.BoxGeometry(r * 1.35, r * .17, r * .15), '#c87a4c', [x, y, z], { d: [0, 0, i * PI / 2], k: ad, c: .4 }); } A.koy(S.top(r * .22, { seg: 7 }), '#ffd45e', [x, y, z + r * .1], { k: ad, t: 'metal', c: .5 }); }
    // Gümgüm
    A.icinde(M4([0, 0, .45], 0, .88), () => {
    A.kemik('govde', [0, .4, .5]).kemik('bas', [0, 2.3, .8], 'govde').kemik('kolL', [1.5, 2.1, .5], 'govde').kemik('elL', [2.15, 1.75, 1.05], 'kolL').kemik('kolR', [-1.5, 2.1, .5], 'govde').kemik('elR', [-2.15, 1.75, 1.05], 'kolR');
    A.koy(blok(2.8, 2.0, 1.6, 12), tas, [0, 1.25, .35], { t: 'tas', k: 'govde' }); A.koy(S.top(.62, { seg: 10 }), tas, [1.5, 2.05, .4], { t: 'tas', k: 'kol*', cift: 1 }); A.koy(S.top(.6, { seg: 9, y: .55 }), ['#5f9a58', '#a8d470'], [1.5, 2.42, .35], { k: 'kol*', cift: 1, c: .7 }); A.koy(S.kristal(.2, .6), ['#5fe8f0', '#e6ffff'], [1.62, 2.65, .3], { d: [0, 0, -.35], k: 'kol*', cift: 1, t: 'kristal', c: .6 });
    A.koy(blok(.78, 1.0, .78, 8), tas, [1.88, 1.62, .78], { d: [-.5, 0, .5], t: 'tas', k: 'kol*', cift: 1 }); A.koy(S.halka(.36, .1, { kes: 5, seg: 10 }), ['#ffb84a', '#ffe99a'], [2.14, 1.3, 1.05], { d: [PI / 2 - .5, .5, 0], t: 'metal', k: 'el*', cift: 1, c: 0 });
    A.koy(blok(.95, .8, .88, 9), tas, [2.3, .92, 1.3], { t: 'tas', k: 'el*', cift: 1 }); [[-.3, .42], [0, .5], [.3, .42]].forEach(q => A.koy(S.top(.2, { seg: 7, y: 1.35 }), ['#d8bc9a', '#fae6c4'], [2.3 + q[0], .42, 1.3 + q[1]], { k: 'el*', cift: 1, t: 'tas', c: 0 }));
    A.koy(S.top(.17, { seg: 8 }), '#5fe8f0', [0, 1.35, 1.2], { k: 'govde', t: 'isik', c: .7 }); A.nokta(0, [0, 1.35, 1.35], .7, '#8af4ff', .7);
    A.koy(blok(2.1, 1.8, 1.66, 13), tas, [0, 2.95, .95], { t: 'tas', k: 'bas' });
    A.yuz([0, 3.08, 1.86], { g: .46, r: .38, kem: 'bas', ac: .2, gz: -.02, iris: '#1f7a7a', iris2: '#6fe8d8', kas: '#6fae5c', agiz: [-.72, .32, .04], yanak: [.80, -.42, .16, -.12] });
    A.koy(S.top(.22, { seg: 9, y: .85 }), ['#d8a888', '#f2c8a4'], [0, 2.72, 1.95], { k: 'bas', c: .6 }); [[0, .5], [.34, .42], [.62, .32]].forEach((q, i) => A.koy(S.yaprak(.4, q[1] + .12, .2, { seg: 3, kes: 5 }), ['#5f9a58', '#a8d470'], [q[0], 2.18 + i * .06, 1.72 - i * .08], { d: [PI - .1, 0, -q[0] * .5], t: 'yaprak', k: 'bas', cift: !!i, c: 0 }));
    [[0, .3, .95, 0], [.42, .22, .7, -.22], [.76, .17, .5, -.42]].forEach((q, i) => A.koy(S.kristal(q[1], q[2]), ['#ffb22e', '#fff6b4'], [q[0], 3.72 - i * .05, .95], { d: [0, 0, q[3]], k: 'bas', cift: !!i, t: 'kristal', c: .7 })); A.nokta(0, [0, 4.2, 1.0], 1.1, '#ffe07a', .4);
    });
    // maden arabası: önde gidip gelir
    for (const z of [3.25, 3.75]) A.koy(S.boru([[-3.3, .1, z - .55], [-1.4, .1, z], [1.4, .1, z], [3.3, .1, z - .55]], .05, .05, { seg: 8, kes: 4 }), '#c0a08c', [0, 0, 0], { t: 'metal', c: 0 }); for (let i = 0; i < 8; i++) { const x = -2.8 + i * .8; A.koy(new THREE.BoxGeometry(.18, .07, .85), '#8a5a4e', [x, .05, 3.5 - .55 * yum(1.2, 3.4, Math.abs(x))], { c: 0 }); }
    A.kemik('araba', [0, 0, 3.5]); A.koy(S.tombul([[.42, .25], [.62, .82], [.66, .86]], 8, { keskin: 1 }), ['#a85a3c', '#e8965a'], [0, 0, 3.5], { s: [1.1, 1, .82], k: 'araba', t: 'metal' }); for (const x of [-.34, .34]) A.koy(new THREE.CylinderGeometry(.17, .17, .78, 9, 1), '#5a4a6c', [x, .24, 3.5], { d: [PI / 2, 0, 0], k: 'araba', c: .5 }); [[0, '#4fdcf0', 0], [-.3, '#ff8ad8', .35], [.3, '#ffe07a', -.35]].forEach(q => A.koy(S.kristal(.2, .65), [q[1], '#ffffff'], [q[0], .7, 3.5], { d: [0, 0, q[2]], k: 'araba', t: 'kristal', c: .5 }));
    for (let i = 0; i < 12; i++) A.nokta(1, [cos(i * 2.4) * 3.4, .5, sin(i * 2.4) * 2.4 + 1], .17, ['#a8f4ff', '#ffb0e4', '#ffe58a'][i % 3], 1, i / 12); A.uyku(16, 5.2);
    return tamamla(A, o => { const t = o.t, d = o.d; o.kay('govde', 0, kar(-.12, .03 * sin(t * 1.3), d), 0); o.don('govde', 0, .03 * sin(t * .7) * d, 0); o.don('bas', kar(.16, .02 * sin(t * 1.4), d), .10 * sin(t * .6) * d, kar(.10, .06 * sin(t * 1.0), d)); o.don('c1', 0, 0, t * .6); o.don('c2', 0, 0, -t * .98 + .2);
      const e = d * (.35 + .65 * yum(-.4, .3, sin(t * .7)) + o.sel), k = kis(e, 0, 1); o.don('kolL', -.5 * k, 0, 1.9 * k); o.don('elL', -.3 * k, 0, .5 * k + .38 * sin(t * 4) * k); o.don('kolR', .02 * sin(t * 1.3), 0, 0); o.don('elR', 0, 0, .04 * sin(t * 1.3)); const x = 2.5 * sin(t * .5), z = -.55 * yum(1.2, 3.4, Math.abs(x)); o.kay('araba', x, .02 * Math.abs(sin(t * 9)), z); o.don('araba', 0, .28 * yum(1, 2.6, Math.abs(x)) * Math.sign(x), 0); });
  };

  /* 5 · BUZ GEÇİDİ: donmuş şelale, kuzey ışıkları, hortum kaldıran Karhan */
  HM.buz = () => {
    const A = atolye(), _ = A.fx = -0.76, kr = kari('#ffffff', '#eef6ff', '#cfe2fa', '#a9cdf2'), kurk = ['#8fb4ee', '#c4dcfc', '#f4faff'], ten = ['#7f9fe0', '#a9c4f4', '#c8dcfc'];
    taban(A, (x, z, r, c) => { kr(r + .09 * sin(x * 1.9 + 1) * cos(z * 2.2), c); }, '#7fb8ea', '#5a8fd0');
    A.koy(yol([[-1.2, 4.6], [.3, 3.7], [-.3, 2.9], [.2, 1.8]], .55, .03), ['#9fe6fb', '#c6f4ff'], [0, 0, 0], { t: 'parlak', c: 0 });
    // buz dağları ve donmuş şelale
    const dag = (x, z, r, h, e) => A.koy(S.tombul([[r, 0], [r * .86, h * .3], [r * .55, h * .66], [r * .2, h * .92], [0, h]], 7, { keskin: 1 }), (qx, y, qz, nx, ny, nz, c) => { kari('#6fa6e6', '#9fd4f6', '#d8f4ff')(y / h * 1.2, c); if (y > h * .6) c.set('#ffffff'); }, [x, 0, z], { s: [1, 1, .7], d: [0, e, 0], t: 'kristal' });
    dag(-3.3, -2.2, 1.6, 5.0, .3); dag(-1.5, -3.2, 1.7, 6.7, 1.1); dag(3.4, -2.5, 1.55, 5.7, .7); dag(1.5, -3.1, 1.4, 4.2, 0); dag(-4.2, -1.1, .9, 2.6, .9); dag(4.3, -1.3, .8, 2.5, .2);
    A.serit(4, (u, v) => { const y = 3.9 * (1 - u); return [2.25 + v * (.42 + u * .3), y + .05, -1.35 + Math.pow(u, 2.2) * .7 + .06 * cos(v * 6)]; }, 9, 4, ['#e8fcff', '#5fd0f4'], 1, .3); for (const [x, h] of [[1.6, 1.1], [1.95, .7], [2.6, .8], [2.95, 1.2]]) A.koy(S.kristal(.17, h), ['#8fdcf8', '#f0fdff'], [x, 0, -.55], { t: 'kristal', c: 0 });
    // kuzey ışıkları
    A.serit(3, (u, v) => [v * 5.0, 5.0 + u * 3.6 + .5 * sin(v * 2.4), -2.7 + .8 * sin(v * 3.1)], 5, 26, ['#7dffc8', '#8ae6ff', '#b48aff'], .78, .1).serit(3, (u, v) => [v * 4.3 + .5, 5.5 + u * 3.0 + .4 * cos(v * 2.9), -3.4 + .6 * cos(v * 2.6)], 5, 22, ['#ff9ae0', '#b48aff', '#8a9bff'], .6, .55);
    // kubbe ev, çamlar
    A.icinde(M4([3.35, 0, 1.0], [0, -.35, 0], 1.05), () => { A.koy(S.tombul([[1.0, 0], [.96, .4], [.68, .84], [0, 1.08]], 12, { keskin: 1 }), ['#a9d4f6', '#eaf8ff', '#ffffff'], [0, 0, 0], { t: 'kar' }); A.koy(S.halka(.46, .15, { kes: 5, seg: 9, yay: PI }), '#d4ecff', [0, .12, .98], { t: 'kar', c: 0 }); A.koy(pul(.45, .02, 0, 12), ['#ff9a4a', '#ffd070'], [0, .14, 1.02], { t: 'isik', c: 0 }); A.koy(pul(.13, .02, 0, 8), '#ffe08a', [-.55, .66, .66], { d: [-.3, -.6, 0], t: 'isik', c: .5 }); A.nokta(0, [0, .35, 1.25], .8, '#ffc070', .4); });
    cam(A, -3.75, 1.0, 1.0, '#3f8f9a', '#7ccfc0', '#ffffff'); cam(A, -4.2, 2.0, .66, '#3f8f9a', '#7ccfc0', '#ffffff'); cam(A, 4.35, 2.1, .6, '#3f8f9a', '#7ccfc0', '#ffffff'); cam(A, -2.95, 2.9, .5, '#3f8f9a', '#7ccfc0', '#ffffff');
    [[2.4, 3.3, .45], [-1.9, 3.85, .4], [3.4, 2.75, .32]].forEach(q => A.koy(S.top(1, { seg: 8, y: .6 }), ['#b4d2f6', '#ffffff'], [q[0], .02, q[1]], { s: q[2], t: 'kar', c: 0 }));
    // Karhan
    A.kemik('govde', [0, .6, -.4]).kemik('bas', [0, 2.7, .7], 'govde').kemik('kulL', [.95, 3.2, .6], 'bas').kemik('kulR', [-.95, 3.2, .6], 'bas').kemik('h1', [0, 2.45, 1.75], 'bas').kemik('h2', [0, 1.75, 2.15], 'h1').kemik('h3', [0, 1.05, 2.3], 'h2').kemik('h4', [0, .55, 2.55], 'h3');
    A.koy(S.top(2.1, { seg: 13, y: .95, z: .95 }), kurk, [0, 2.5, -.95], { k: 'govde' }); for (const [x, z] of [[1.05, .45], [1.2, -1.5]]) { A.koy(S.tombul([[.56, 0], [.5, .4], [.5, 1.0]], 10, { keskin: 1 }), ten, [x, 0, z], { cift: 1 }); for (const a of [-.5, 0, .5]) if (z > 0) A.koy(S.top(.13, { seg: 6 }), '#ffe9c4', [x + sin(a) * .54, .12, z + cos(a) * .54], { cift: 1, c: 0 }); }
    [[2.02, 2.0, 15, 1.15, .45], [2.05, 2.75, 13, 1.0, .6], [1.35, 4.0, 11, 1.15, 1.25]].forEach((h, j) => { for (let i = 0; i < h[2]; i++) { const a = (i + j * .5) / h[2] * 2 * PI; if (sin(a) > [.9, .72, 2][j] || sin(a) < -.75) continue; A.koy(S.yaprak(.95, h[3], .55, { seg: 3, kes: 4, uc: .55, kalin: .12 }), ['#ffffff', '#d6e8ff', '#9fc2f4'], [cos(a) * h[0], h[1], -.95 + sin(a) * h[0] * .95], { d: [PI - h[4] * .55, PI / 2 - a, 0, 'YXZ'], k: 'govde', c: .45 }); } });
    A.koy(S.top(1.18, { seg: 13, y: .98, z: .92 }), ten, [0, 3.0, 1.0], { k: 'bas' }); [[0, 0], [.34, .34], [.66, .75]].forEach((q, i) => A.koy(S.yaprak(.72, 1.15 - i * .05, 1.5, { seg: 4, kes: 5, uc: .5, kalin: .14 }), ['#a9c8f8', '#ffffff', '#ffffff'], [q[0], 3.98 - i * .12, .85], { d: [.75, 0, -q[1]], k: 'bas', cift: !!i, c: .55 })); for (const [x, y, z, e] of [[1.02, 3.6, .75, .5], [1.1, 2.75, .8, .35], [.92, 2.2, 1.0, .1]]) A.koy(S.yaprak(.6, .95, .5, { seg: 3, kes: 5, uc: .55 }), ['#dceaff', '#a9c8f8'], [x, y, z], { d: [PI - .1, .5, e], k: 'bas', cift: 1, c: 0 });
    A.koy(S.top(.82, { seg: 11, z: .2 }), ten, [1.62, 3.05, .55], { d: [0, -.45, -.15], k: 'kul*', cift: 1 }); A.koy(pul(.58, .06, 0, 12), ['#ff9ab4', '#ffc4d0'], [1.55, 3.02, .72], { d: [0, -.45, 0], k: 'kul*', cift: 1, t: 'isik', c: 0 });
    A.yuz([0, 3.2, 2.02], { g: .50, r: .37, kem: 'bas', ac: .42, gz: -.03, iris: '#7a4420', iris2: '#f0a650', kas: '#f4faff', yanak: [.86, -.42, .17, -.2] });
    A.koy(kemikli(S.boru([[0, 2.62, 1.75], [0, 1.95, 2.18], [0, 1.2, 2.3], [0, .62, 2.42], [0, .5, 2.8]], .40, .20, { seg: 10, kes: 7 }), ['h1', 'h2', 'h3', 'h4'], (x, y, z) => (2.4 - y) / 1.75), ['#a9c4f4', '#8fb0ec', '#b4ccf8'], [0, 0, 0], {}); A.L[A.L.length - 1].kem = 'h1';
    A.koy(S.boru([[.55, 2.42, 1.7], [.86, 1.7, 2.2], [1.35, 1.3, 2.6], [1.78, 1.6, 2.85], [1.9, 2.15, 2.85]], .21, .06, { seg: 8, kes: 6, uc: .12 }), ['#ffe2ac', '#fff8e6'], [0, 0, 0], { k: 'bas', cift: 1, t: 'parlak' }); A.koy(S.halka(.2, .07, { kes: 4, seg: 7 }), '#ffc23e', [.86, 1.72, 2.18], { d: [.9, .5, 0], k: 'bas', cift: 1, t: 'metal', c: 0 });
    A.kemik('gulus', [0, 0, 0], 'bas');
    for (let i = 0; i < 22; i++) A.nokta(2, [cos(i * 2.4) * (1.2 + (i % 4) * .95), 6.6, sin(i * 2.4) * 3.4 + .3], .085 + (i % 3) * .03, '#ffffff', .95, (i * .618) % 1); A.nokta(0, [0, 6.2, -2.9], 4.4, '#8affd8', .20, .4); A.uyku(16, 5);
    return tamamla(A, o => { const t = o.t, d = o.d; o.kay('govde', 0, .03 * sin(t * 1.3), 0); o.don('govde', 0, 0, .018 * sin(t * .9)); o.don('bas', kar(.20, -.06 + .02 * sin(t * 1.4), d), .08 * sin(t * .7) * d, .05 * sin(t * 1.1) * d); const e = kis(d * (yum(-.45, .25, sin(t * .65)) + o.sel), 0, 1), s = sin(t * 3.6) * e;
      o.don('h1', kar(.06 * sin(t * 1.2), -.75, e), 0, kar(.05 * sin(t * 1.1), .55 + .12 * s, e)); o.don('h2', -.85 * e, 0, .30 * e + .16 * s); o.don('h3', -.65 * e, 0, .22 * e + .25 * s); o.don('h4', -.3 * e + .1 * sin(t * 2), 0, .3 * s); const k = .16 * sin(t * 2.4) * (.4 + d); o.don('kulL', 0, k - .1, 0); o.don('kulR', 0, .1 - k, 0); });
  };
})();
