/* Haritadaki son beş diyarın kâğıt katmanlı maketleri: bulut kitap vadi kaf tepe. Sahibi: maket_2.
   HARITA_MAKET[ad]() → {grup, guncelle(dt), uyan(k 0..1, dost?), bak(x,y), bosalt(), selam() (dokununca zıplar), fx (Feza'nın yeri, harita birimi)}: taban çapı 10, y=0 yer, öne (+z) bakar; dip y≈-2,45; boy: bulut 7,5 kitap 6,5 vadi 6 kaf 8 tepe 9,5.
   uyan(k,dost): k 0→,6 renk açılır, ,62→1 koruyucu uyanır; dost verilirse uyanıklık odur (uyan(1,0) = renkli ama uykuda).
   uyan(0): leylak sis rengi, koruyucu uyur · uyan(1): renkler ortadan dışa altın dalgayla açılır, koruyucu gözünü açar, gülümser, el sallar.
   Her maket 3 çizim: kemikli tek ağ + mürekkep çizgisi + ışık zerreleri. Biçimler bir kez kurulur, sonraki çağrılar paylaşır (userData.ortak). */
(function () {
  'use strict';
  const PI = Math.PI, S = window.SEKIL, T3 = THREE, HM = window.HARITA_MAKET = window.HARITA_MAKET || {}; if (!S) return;
  const V = (x, y, z) => new T3.Vector3(x, y, z), kis = (x, a, b) => Math.min(b, Math.max(a, x)), yum = (a, b, x) => { x = kis((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); }, sin = Math.sin, cos = Math.cos;
  /* kendi boya türlerim: akan su, gökkuşağı, yıldızlı ten, göz, yazılı sayfa */
  Object.assign(S.TUR, { m2_akis: 30, m2_kusak: 31, m2_yildiz: 32, m2_goz: 33, m2_sayfa: 34 });

  /* ══════════ boya ══════════ */
  const DESEN = `
    if(id>29.5&&id<30.5){ float a=fract(u.y*.55-uZ*.55+gr(vec2(u.x*3.,u.y*.8))*.5), b=gr(vec2(u.x*5.,u.y*1.2-uZ*1.6)); c=mix(c*vec3(.84,.80,.90),c,smoothstep(.1,.35,a)); c=mix(c,min(c*1.25+.14,1.),smoothstep(.62,.70,b)); c=mix(c,vec3(1.),smoothstep(.80,.96,abs(u.x))*.55); duz=.8; isl=0.; }
    else if(id<31.5&&id>30.5){ float q=u.x*6.; vec3 k=q<1.?R(255.,122.,138.):q<2.?R(255.,179.,90.):q<3.?R(255.,230.,106.):q<4.?R(125.,232.,138.):q<5.?R(106.,208.,255.):R(200.,150.,255.); c=mix(k,vec3(1.),.16+.10*sin(u.y*2.-uZ*1.5)); duz=1.; isl=0.; }
    else if(id<32.5&&id>31.5){ float g=gr(p.xy*1.6+p.z); c=mix(c,c*vec3(1.25,.85,1.35)+vec3(.05,.0,.08),smoothstep(.45,.7,g)*.6); vec2 h=floor(vec2(u.x*4.5,u.y*4.5)), f=fract(vec2(u.x*4.5,u.y*4.5))-.5; float e=length(f-(vec2(hs(h),hs(h+7.))-.5)*.6); c=mix(c,vec3(1.,.97,.86),step(.62,hs(h+3.))*(1.-smoothstep(.05,.12,e))*(.6+.4*sin(uZ*2.+hs(h)*40.))); isl=.4; }
    else if(id<33.5&&id>32.5){ vec3 ten=c, mur=vec3(.045,.018,.085); float r=length(u); vec2 q=u-uBak*.16; float ir=length(q*vec2(1.,.94));
      vec3 e=mix(vec3(1.,.985,.96),vec3(.80,.78,.93),smoothstep(.15,.95,u.y)); e=mix(e,mix(uIris*1.5+.08,uIris*.62,smoothstep(-.45,.5,q.y)),1.-ks(.76,ir)); e=mix(e,mur,ks(.69,ir)*(1.-ks(.77,ir))*.75); e=mix(e,mur,1.-ks(.48,ir));
      e=mix(e,vec3(1.),1.-ks(.21,length(q-vec2(-.22,.27)))); e=mix(e,vec3(1.),(1.-ks(.09,length(q-vec2(.22,-.24))))*.9);
      float ka=1.25-uKirp*2.45+.18*u.x*u.x*(1.-2.*uKirp); e=mix(e,ten,ks(ka,u.y)); e=mix(e,mur,(1.-ks(.075,abs(u.y-ka)))*step(uKirp,.8));
      float yay=abs(u.y+.28-.42*u.x*u.x); e=mix(e,mix(ten,mur,(1.-ks(.10,yay))*step(abs(u.x),.82)),step(.8,uKirp)); c=mix(e,mix(ten,mur,.85),ks(.90,r)*step(uKirp,.8)); if(uKirp>.8&&r>.9) c=ten; duz=1.; isl=0.; }
    else if(id<34.5&&id>33.5){ float s=abs(fract(u.y*2.4)-.5), kk=step(.12,abs(u.x))*step(abs(u.x),.86); float ke=hs(vec2(floor(u.y*2.4),3.)); c=mix(c,R(196.,150.,120.),(1.-ks(.12,s))*kk*step(abs(u.x),.55+.3*ke)*.65*step(.08,u.y)); duz=.5; isl=0.; }
    { float rr=length(p-vec3(0.,1.,0.))/8.5, w=smoothstep(rr*.72-.02,rr*.72+.28,uK*1.02), l=dot(c,vec3(.30,.55,.15)); vec3 uy=mix(vec3(.20,.13,.40),vec3(.78,.68,.97),smoothstep(0.,.85,sqrt(max(l,0.)))); uy=mix(uy,c,.16); c=mix(uy,c,w); c+=vec3(1.,.72,.25)*w*(1.-w)*1.3; isl*=.35+.65*w; }`;
  function malzeme(o) {
    const u = { uK: { value: 1 }, uZ: { value: 0 }, uKirp: { value: 0 }, uBak: { value: new T3.Vector2() }, uIris: { value: new T3.Color(o.iris || '#d89020') } };
    const m = S.malzeme({ yeni: true, u, isl: .22, desen: DESEN }); return { m, u };
  }
  /* ışık zerreleri: tek nokta bulutu; her zerre kendi yönünde süzülür, doğar ve söner */
  const ZV = `attribute vec3 yon; attribute vec4 oz; attribute vec3 color; uniform float uZ,uH,uK; varying vec4 vC; varying float vT;
    void main(){ float f=fract(uZ*oz.y+oz.x); vec3 q=position+yon*f; q.x+=sin(uZ*1.1+oz.x*40.)*.12; vC=vec4(mix(vec3(.72,.52,1.),color,uK),(oz.w>.5?.55+.45*sin(uZ*2.4+oz.x*50.):sin(3.1416*f))*(.45+.55*uK)); vT=oz.w; gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.); gl_PointSize=min(160.,oz.z*length(modelMatrix[0].xyz)*projectionMatrix[1][1]*uH*.5/gl_Position.w); }`;
  const ZF = `varying vec4 vC; varying float vT; void main(){ vec2 q=gl_PointCoord*2.-1.; float r=length(q), a; if(vT>1.5) a=pow(max(0.,1.-r),2.)*.7; else { a=pow(max(0.,1.-r),2.2)+max(0.,1.-abs(q.x*q.y)*26.)*pow(max(0.,1.-r),1.3)*.8; } gl_FragColor=vec4(vC.rgb+.35*pow(max(0.,1.-r*1.6),2.),clamp(a*vC.a,0.,1.)); if(gl_FragColor.a<.01) discard;
    #include <colorspace_fragment>
  }`;
  /* L: [x,y,z, renk, boy, hiz, yx,yy,yz, tip(0 süzülen, 1 sabit yıldız, 2 sabit yumuşak ışık)] */
  function zerreGeo(L) { const g = new T3.BufferGeometry(), P = [], Y = [], O = [], C = [], c = new T3.Color(); L.forEach((e, i) => { P.push(e[0], e[1], e[2]); c.set(e[3]); C.push(c.r, c.g, c.b); O.push((i * .618) % 1, e[5] || .1, e[4], e[9] || 0); Y.push(e[6] || 0, e[7] || 0, e[8] || 0); }); const a = (n, d, b) => g.setAttribute(n, new T3.Float32BufferAttribute(d, b)); a('position', P, 3); a('yon', Y, 3); a('oz', O, 4); a('color', C, 3); g.boundingSphere = new T3.Sphere(V(0, 3, 0), 11); return g; }

  /* ══════════ biçim yardımcıları ══════════ */
  const el = (P, U, I, N) => { const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new T3.Float32BufferAttribute(U, 2)); g.setIndex(I); if (N) g.setAttribute('normal', new T3.Float32BufferAttribute(N, 3)); else g.computeVertexNormals(); return g; };
  /* dalgalı kenarlı kalın kâğıt dilim */
  function dilim(r, y0, y1, o = {}) {
    const n = o.seg || 30, H = y1 - y0, b = Math.min(.16, H * .3), pr = o.ust === 0 ? [[r * .93, y0], [r, y0 + b], [r, y1 - b], [r * .96, y1]] : [[r * .95, y0], [r, y0 + b], [r, y1 - b], [r - b, y1], [0, y1 + (o.kub || 0)]], P = [], U = [], I = [], k = pr.length, t = o.tohum || 1, d = o.dalga ?? .05, m = o.m || 7;
    for (let j = 0; j <= n; j++) { const a = j / n * 2 * PI + PI, w = 1 + d * (Math.abs(sin(a * m / 2 + t)) * 1.5 - .75) + d * .7 * sin(a * 3 + t * 2.3); pr.forEach(q => { P.push(sin(a) * q[0] * w, q[1], cos(a) * q[0] * w * (o.yassi || 1)); U.push(a * r, q[1]); }); }
    for (let j = 0; j < n; j++) for (let i = 0; i < k - 1; i++) { const a = j * k + i, c = a + k; I.push(a, c, c + 1); if (i < k - 2 || o.ust === 0) I.push(a, c + 1, a + 1); }
    return el(P, U, I);
  }
  /* noktalar boyunca yassı şerit (ırmak, şelale): uv.x -1..1, uv.y yol */
  function serit(L, en, o = {}) { const c = new T3.CatmullRomCurve3(L.map(p => V(...p))), n = o.n || 14, P = [], U = [], I = [], t = V(), yan = V(), up = V(0, 0, 1), us = V(0, 1, 0); let boy = c.getLength(); for (let i = 0; i <= n; i++) { const q = c.getPoint(i / n); c.getTangent(i / n, t); yan.crossVectors(t, Math.abs(t.y) > .72 || o.dik ? up : us); if (yan.lengthSq() < 1e-4) yan.set(1, 0, 0); yan.normalize(); if (yan.x < 0 && o.dik) yan.negate(); const w = typeof en === 'function' ? en(i / n) : en; for (const s of [-1, 0, 1]) { P.push(q.x + yan.x * w * s, q.y + yan.y * w * s + (s ? 0 : .05), q.z + yan.z * w * s + (s ? 0 : .04)); U.push(s, i / n * boy * (o.ters ? -1 : 1)); } } for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++) { const a = i * 3 + j, b = a + 3; I.push(a, a + 1, b, b, a + 1, b + 1); }
    const g = el(P, U, I); g.computeBoundingBox(); /* yüzü yukarı/öne bakmalı */ const N = g.attributes.normal; let s = 0; for (let i = 0; i < N.count; i++) s += N.getY(i) + N.getZ(i); if (s < 0) { for (let i = 0; i < I.length; i += 3) { const a = I[i]; I[i] = I[i + 1]; I[i + 1] = a; } return el(P, U, I); } return g; }
  /* düz gökkuşağı kuşağı (yay), iki yüzlü istenirse iki kez */
  function kusak(r0, r1, a0, a1, n, cift) { const P = [], U = [], I = [], N = []; for (const s of cift ? [1, -1] : [1]) { const b = P.length / 3; for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; for (let j = 0; j < 2; j++) { const r = j ? r0 : r1; P.push(cos(a) * r, sin(a) * r, 0); N.push(0, 0, s); U.push(j * .999, a * r); } } for (let i = 0; i < n; i++) { const a = b + i * 2, q = [a, a + 1, a + 2, a + 2, a + 1, a + 3]; if (s > 0) q.reverse(); I.push(...q); } } return el(P, U, I, N); }
  const goz = () => { const n = 18, P = [0, 0, .22], U = [0, 0], I = [], N = [0, 0, 1]; for (let i = 0; i < n; i++) { const a = i / n * 2 * PI; P.push(cos(a), sin(a), 0); U.push(cos(a), sin(a)); N.push(cos(a) * .3, sin(a) * .3, 1); I.push(0, i + 1, (i + 1) % n + 1); } return el(P, U, I, N); };
  const kut = (x, y, z) => new T3.BoxGeometry(x, y, z), top = (r, o) => S.top(r, Object.assign({ seg: 9 }, o)), sil = (r0, r1, h, n = 12) => new T3.CylinderGeometry(r1, r0, h, n, 1).translate(0, h / 2, 0);
  function sekilKalin(ciz, kal, seg = 3) { const s = new T3.Shape(); ciz(s); return new T3.ExtrudeGeometry(s, { depth: kal, bevelEnabled: false, curveSegments: seg }).translate(0, 0, -kal / 2); }
  const bayrak = () => sekilKalin(s => { s.moveTo(0, 0); s.quadraticCurveTo(.45, .16, .95, -.02); s.lineTo(.72, -.26); s.lineTo(.95, -.52); s.quadraticCurveTo(.45, -.36, 0, -.56); }, .05);

  /* ══════════ kurucu: çerçeve (kemik + yerel eksen) ══════════ */
  function kurucu() {
    const K = [], L = [], ad = {}; const kok = { ad: 'kok', M: new T3.Matrix4(), i: 0 };
    K.push({ ad: 'kok', ust: -1, M: new T3.Matrix4() }); ad.kok = 0;
    const mat = (k, d, s) => new T3.Matrix4().compose(V(...(k || [0, 0, 0])), new T3.Quaternion().setFromEuler(new T3.Euler(...(d || [0, 0, 0]))), Array.isArray(s) ? V(...s) : V(s ?? 1, s ?? 1, s ?? 1));
    function cerceve(isim, k, d, s, ustC) { const M = (ustC || kok).M.clone().multiply(mat(k, d, s)); ad[isim] = K.length; K.push({ ad: isim, ust: ad[(ustC || kok).ad], M }); const F = { ad: isim, M };
      /* aynı eksende, başka milden dönen kemik */
      F.kemik = (is2, mil, ust) => { ad[is2] = K.length; K.push({ ad: is2, ust: ad[ust || isim], M: M.clone().multiply(mat(mil)) }); return F; };
      /* g biçimi, renk; o: {k konum, d dönme, s ölçek, t tür, c çizgi, b kemik adı, cift} — cift: x'te eş, kemik adına L/R eklenir (tek: eklenmez) */
      F.ek = (g, renk, o = {}) => { (o.cift ? [1, -1] : [0]).forEach(y => { const m = mat(o.k, o.d, o.s); if (y < 0) m.premultiply(new T3.Matrix4().makeScale(-1, 1, 1)); L.push({ g, renk, tur: o.t, cizgi: o.c, M: M.clone().multiply(m), b: (o.b || isim) + (o.cift && o.b && !o.tek ? (y > 0 ? 'L' : 'R') : '') }); }); return F; };
      F.alt = (is2, k2, d2, s2) => cerceve(is2, k2, d2, s2, F); return F; }
    return { cerceve, bitir() { const g = S.birlestir(L, { kemik: (a, e) => ad[a] ?? ad[e.b] ?? 0 }); g.userData.ortak = 1; const cg = S.cizgiGeo(g); cg.userData.ortak = 1; return { K, g, cg }; } };
  }
  const HAZIR = {};
  function tanim(isim, o) {
    HM[isim] = function () {
      const H = HAZIR[isim] || (HAZIR[isim] = (() => { const k = kurucu(); o.kur(k); const b = k.bitir(); b.z = zerreGeo(o.zerre()); b.z.userData.ortak = 1; return b; })());
      const grup = new T3.Group(), B = H.K.map(k => { const b = new T3.Bone(); b.name = k.ad; return b; }), p = {}, q = new T3.Matrix4(); grup.name = 'maket_' + isim;
      H.K.forEach((k, i) => { const b = B[i]; p[k.ad] = b; if (k.ust >= 0) { q.copy(H.K[k.ust].M).invert().multiply(k.M); B[k.ust].add(b); } else { q.copy(k.M); grup.add(b); } q.decompose(b.position, b.quaternion, b.scale); b.rotation.setFromQuaternion(b.quaternion); b.userData = { x: b.position.x, y: b.position.y, z: b.position.z, rx: b.rotation.x, ry: b.rotation.y, rz: b.rotation.z, s: b.scale.x }; });
      const isk = new T3.Skeleton(B, H.K.map(k => k.M.clone().invert())), { m, u } = malzeme(o), ag = new T3.SkinnedMesh(H.g, m), ck = new T3.SkinnedMesh(H.cg, S.cizgi(o.kalin || 6)), bir = new T3.Matrix4(), kure = new T3.Sphere(V(0, 3, 0), 11); ck.name = 'kontur';
      [ag, ck].forEach(a => { a.bind(isk, bir); a.boundingSphere = kure; a.frustumCulled = true; grup.add(a); });
      const zm = new T3.ShaderMaterial({ vertexShader: ZV, fragmentShader: ZF, uniforms: { uZ: u.uZ, uK: u.uK, uH: { value: 1024 } }, transparent: true, depthWrite: false, blending: T3.NormalBlending }), z = new T3.Points(H.z, zm), bb = new T3.Vector2(); z.renderOrder = 3; z.onBeforeRender = r => { zm.uniforms.uH.value = r.getDrawingBufferSize(bb).y; }; grup.add(z);
      let t = o.faz || 0, k = 1, dost = null, gd = -1, kirp = 0, kt = 2;
      let olcek = 0, se = 0; const ws = V();
      const M = { grup, p, u, fx: o.fx ?? -.7, selam() { se = 1; },
        uyan(x, d) { k = kis(+x || 0, 0, 1); dost = d == null ? null : kis(+d, 0, 1); u.uK.value = Math.min(1, k / .6); M.guncelle(0); return M; }, bak(x, y) { u.uBak.value.set(kis(x, -1, 1), kis(y, -1, 1)); return M; },
        guncelle(dt) { t += dt; u.uZ.value = t % 1000; kt -= dt; if (kt < -.16) kt = 2.2 + (t * 7.3 % 2.4); kirp = kt < 0 ? sin(kis(-kt / .16, 0, 1) * PI) : 0; const he = dost == null ? yum(.62, 1, k) : dost; gd = gd < 0 || dost == null ? he : gd + (he - gd) * (1 - Math.exp(-3.5 * dt)); const g = gd;
          if (!olcek && grup.parent) { grup.getWorldScale(ws); olcek = ws.x; if (olcek < .6) ck.material = S.cizgi(3.8); } // haritada küçülünce çizgi de incelir
          if (se > 0) { se = Math.max(0, se - dt * 1.4); const z = sin(se * PI * 3) * se * .06; B[0].scale.set(1 - z, 1 + z, 1 - z); } u.uKirp.value = g < 1 ? 1 - g * .86 : Math.max(.14, kirp * .78); o.canlan(p, t, g, g); return M; },
        bosalt() { if (grup.parent) grup.parent.remove(grup); m.dispose(); zm.dispose(); isk.dispose(); } }; // biçimler ve çizgi malzemesi ortak, kalır
      M.guncelle(0); return M;
    };
  }
  /* ortak ada tabanı: dört kalın kâğıt katman */
  function taban(k, R, o = {}) { const F = k.cerceve('taban', [0, 0, 0]), q = (r, y0, y1, i, ust, seg) => F.ek(dilim(r, y0, y1, { tohum: o.t, dalga: o.dalga, m: o.m, seg, ust, kub: .06 }), R[i]); q(4.9, -.6, 0, 0, 1, 36); q(4.62, -1.2, -.6, 1, 0, 30); q(4.15, -1.8, -1.2, 2, 0, 26); q(3.4, -2.45, -1.8, 3, 0, 22); return F; }
  /* kâğıt basamaklı tepe */
  function tepeYap(F, x, z, r, h, n, R, o = {}) { for (let i = 0; i < n; i++) { const q = i / n, rr = r * Math.pow(1 - q, o.us || .8) + (o.uc || .12); F.ek(dilim(rr, h * q - .05, h * (i + 1) / n, { seg: o.seg || 13, tohum: i * 1.7 + x, dalga: .07, m: 5 }), R[Math.min(R.length - 1, i)], { k: [x + (o.egx || 0) * q, o.y || 0, z] }); } }
  const gozler = (F, x, y, z, r, d, ten, b) => { F.ek(goz(), ten, { k: [x, y, z], d, s: [r, r * 1.08, r], t: 'm2_goz', c: 0, b, cift: true, tek: true }); };
  const MUR = '#3a1c48', gulus = (F, L, b, kal = .035) => F.ek(S.boru(L, kal, kal, { kes: 5, seg: 7 }), MUR, { t: 'duz', c: 0, b });
  const sal = (b, x, y, z) => { const a = b.userData; b.rotation.set(a.rx + x, a.ry + y, a.rz + z); };

  /* ══════════ 6. BULUT KALELERİ + Vuu ══════════ */
  tanim('bulut', { fx: -.8, iris: '#e8a820', faz: 1,
    kur(k) {
      const F = taban(k, [['#e8a8d4', '#fbe0ee'], ['#d898d8', '#efb4dc'], ['#b48ce4', '#d0a8ee'], ['#8490ea', '#a4acf4']], { t: 1.2, dalga: .08, m: 12 });
      [[-3.9, 1.9, .8], [-4.2, -.6, .95], [-3.2, -2.9, 1], [3.7, -2.4, 1.05], [4.3, 0, .8], [2.9, 3.2, .7], [-2.7, 3.35, .75]].forEach(a => F.ek(top(a[2], { y: .72, seg: 12 }), ['#d8a0dc', '#f6cfe6', '#fff2f8'], { k: [a[0], .16, a[1]] }));
      const TAS = ['#d9a0b4', '#f6d6b8', '#fff0da'], MAVI = ['#4a86e4', '#8cc4ff'], PEM = ['#f0708c', '#ffb0b4'], ALT = '#ffc94a', ISK = '#ffe88a';
      F.ek(dilim(2.9, 0, .55, { seg: 20, dalga: .09, m: 8 }), ['#dca4dc', '#fbe4f2'], { k: [0, 0, -.7] });
      const kule = (x, z, r, h, cat, y = .5) => { F.ek(sil(r, r * .9, h), TAS, { k: [x, y, z] }).ek(sil(r * 1.02, r * 1.25, .22), '#ffe9cc', { k: [x, y + h, z] }).ek(S.koni(r * 1.45, r * 2.3, { seg: 4, kes: 12, karin: -.06 }), cat, { k: [x, y + h + .2, z] }).ek(top(r * .17, { seg: 6 }), ALT, { k: [x, y + h + r * 2.45, z], c: .6 }); };
      kule(0, -1.3, 1.02, 3.3, MAVI); kule(-2, -.6, .62, 2, PEM); kule(2, -.6, .62, 2.25, PEM); kule(-1.05, .75, .42, 1.25, MAVI); kule(1.05, .75, .42, 1.25, MAVI);
      F.ek(kut(3.6, 1.15, .42), TAS, { k: [0, 1.05, -.1] }).ek(kut(1.9, 1.15, .4), TAS, { k: [0, 1.0, .72] });
      for (let i = 0; i < 4; i++) F.ek(kut(.28, .26, .44), '#ffe9cc', { k: [-.72 + i * .48, 1.7, .72], c: .7 });
      F.ek(sekilKalin(s => { s.moveTo(-.36, 0); s.lineTo(-.36, .5); s.absarc(0, .5, .36, PI, 0, true); s.lineTo(.36, 0); }, .1, 6), ['#c0607c', '#ffb35a'], { k: [0, .5, .94] });
      [[0, 2.9, -.3], [0, 2.0, -.28], [-2, 1.75, .03], [2, 1.95, .03]].forEach(a => F.ek(sekilKalin(s => { s.moveTo(-.15, 0); s.lineTo(-.15, .3); s.absarc(0, .3, .15, PI, 0, true); s.lineTo(.15, 0); }, .1, 3), ISK, { k: a, t: 'isik', c: .7 }));
      F.ek(serit([[0, .58, 1.1], [.5, .3, 2.2], [-.3, .12, 3.4], [.1, .1, 4.7]], .34, { n: 9 }), '#ffe09a', { c: 0 });
      F.ek(kusak(4.0, 4.95, -.3, PI + .3, 26), '#fff', { k: [0, .1, -2.5], t: 'm2_kusak', c: 0 });
      F.kemik('bay', [0, 6.55, -1.3]); F.ek(sil(.045, .045, 1.05, 6), ALT, { k: [0, 5.85, -1.3], c: .6 }).ek(bayrak(), ALT, { k: [0, 6.9, -1.3], b: 'bay' });
      /* rüzgâr gülü */
      F.ek(sil(.07, .06, 1.35, 6), '#c98a68', { k: [3.35, .1, 1.7] }); const G = k.cerceve('gul', [3.35, 1.55, 1.84]); for (let i = 0; i < 4; i++) G.ek(S.yaprak(.55, .85, .5, { seg: 4, kes: 5, kalin: .12 }), i % 2 ? PEM : MAVI, { d: [0, 0, i * PI / 2] }); G.ek(top(.14, { seg: 7 }), ALT, { k: [0, 0, .06] });
      /* Vuu: kalenin çevresinde yüzer */
      const W = k.cerceve('vuu', [0, 3, 4], [0, PI / 2, 0], .92); W.kemik('kuy', [0, .05, -1.1]).kemik('yuzL', [.75, -.25, .45]).kemik('yuzR', [-.75, -.25, .45]); W.kemik('uc', [0, .3, -2.2], 'kuy');
      W.ek(S.hamur([{ top: [0, 0, .25], r: [1.02, .88, 1.45], renk: '#3f48b8', kemik: 'vuu' }, { top: [0, -.08, 1.0], r: [.95, .74, .85], renk: '#4a50c4', kemik: 'vuu' }, { kap: [[0, .02, -.9], [0, .3, -2.3]], r0: .55, r1: .17, renk: '#4a44b4', kemik: 'kuy' }, { boya: [0, -.95, .7], r: [1.25, .74, 1.75], renk: '#ffb4dc', sert: .5 }], { n: 15, k: .35, golge: .5 }), null, { t: 'm2_yildiz' });
      W.ek(S.yaprak(.95, 1.35, .4, { seg: 5, kes: 6, kalin: .13 }), ['#5a4cc4', '#ff9ad0'], { k: [.03, .3, -2.2], d: [-.75, 0, -.85], b: 'uc', cift: true, tek: true }).ek(S.yaprak(.75, 1.45, -.5, { seg: 5, kes: 6, kalin: .13 }), ['#4a44b4', '#ff9ad0'], { k: [.75, -.25, .45], d: [-.7, 0, -1.95], b: 'yuz', cift: true });
      W.ek(top(.36, { seg: 9 }), '#5a5ccc', { k: [.58, .335, 1.25], cift: true, tek: true }); gozler(W, .80, .42, 1.55, .33, [-.22, .62, 0], '#5a5ccc'); gulus(W, [[1.02, .10, 1.05], [.95, -.14, 1.32], [.74, -.34, 1.6], [.3, -.46, 1.84], [-.3, -.46, 1.84], [-.74, -.34, 1.6], [-.95, -.14, 1.32], [-1.02, .10, 1.05]], 0, .05);
      W.ek(dilim(.55, 0, .3, { seg: 9, dalga: .1 }), '#ffffff', { k: [0, .78, -.1] }).ek(sil(.24, .2, .42, 8), TAS, { k: [0, 1.05, -.1] }).ek(S.koni(.36, .5, { seg: 3, kes: 8 }), ALT, { k: [0, 1.45, -.1] });
    },
    zerre: () => { const L = []; for (let i = 0; i < 16; i++) L.push([sin(i * 2.4) * 4.6, .6 + i % 5, cos(i * 2.4) * 3.4 + .5, i % 3 ? '#ffffff' : '#ffe28a', .3 + .1 * (i % 3), .09, .8, .6, 0, 0]); L.push([0, 6.9, -1.2, '#fff0b0', 1.4, 0, 0, 0, 0, 2]); return L; },
    canlan(p, t, g) { const a = t * .45, w = p.vuu; /* kalenin önünde bir o yana bir bu yana süzülür; yüzü hep bize dönük kalır */ w.position.set(sin(a) * 2.5, 2.05 + sin(t * .9) * .22 - (1 - g) * .2, 2.7 - .5 * Math.abs(sin(a))); w.rotation.set(-.46 - cos(t * .9) * .10 * (.4 + g), cos(a) * 1.02, -cos(a) * .05); const h = .16 + .1 * g; p.kuy.rotation.x = sin(t * 1.9) * h; p.uc.rotation.x = sin(t * 1.9 - .9) * h * 1.6; p.yuzL.rotation.z = sin(t * 1.4) * .22 - g * .12; p.yuzR.rotation.z = -sin(t * 1.4) * .22 + g * .12; p.gul.rotation.z = t * (.5 + 1.3 * g); p.bay.rotation.y = sin(t * 2.6) * .28; } });

  /* ══════════ 7. KAYIP KÜTÜPHANE + Bilge Yele ══════════ */
  tanim('kitap', { iris: '#2fb8a0', faz: 2,
    kur(k) {
      const F = taban(k, [['#a86a48', '#d99f6c'], ['#fff2d4', '#ffe3b4'], ['#8c3048', '#c04e62'], ['#54305c', '#7a4a7e']], { t: 2.1, dalga: .035, m: 8 }), KAG = ['#ffe6bc', '#fff8e6'], RK = ['#3fa89a', '#e0604e', '#5a7ad8', '#eaa83e', '#9a68c8'], ALT = '#ffc85a';
      F.ek(dilim(3.5, 0, .1, { seg: 22, dalga: .02 }), '#b8465a', { k: [.2, 0, .9], c: .5 }).ek(dilim(3.05, .1, .15, { seg: 20, dalga: .02 }), '#d8606a', { k: [.2, 0, .9], c: 0 });
      /* arkada dimdik duran dev açık kitap */
      [1, -1].forEach(s => { const P = [], U = [], I = [], n = 6; for (let i = 0; i <= n; i++) { const q = i / n, x = q * 3.15, z = .55 * sin(q * PI * .85) + q * .55; P.push(s * x, 0, z, s * x, 4.7 + .12 * sin(q * PI), z); U.push(s * q, 0, s * q, 4.7); } for (let i = 0; i < n; i++) { const a = i * 2; s > 0 ? I.push(a, a + 2, a + 1, a + 1, a + 2, a + 3) : I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } F.ek(el(P, U, I), KAG, { k: [0, .45, -2.55], t: 'm2_sayfa', c: 0 }); F.ek(kut(3.35, 5.1, .16), ['#1f7f78', '#4cc0ae'], { k: [s * 1.66, 2.85, -2.42], d: [0, -s * .19, 0] }); F.ek(kut(3.2, 4.72, .34), ['#eccb96', '#fff0cc'], { k: [s * 1.6, 2.8, -2.28], d: [0, -s * .19, 0], c: .7 }); [.45, 5.2].forEach(y => F.ek(kut(.6, .5, .3), ALT, { k: [s * 3.1, y + .05, -2.12], d: [0, -s * .19, 0], t: 'metal' })); });
      F.ek(serit([[.35, 5.3, -2.0], [.45, 4.2, -1.9], [.38, 3.2, -1.86], [.5, 2.3, -1.8]], .16, { n: 5, dik: true }), '#ff6a78', { c: .5 });
      /* yuvarlak raf kulesi ve çevresinde dönen merdiven */
      const x0 = -2.75, z0 = -.15; F.ek(sil(1.02, .94, 3.5, 14), ['#6a3c48', '#8c5a58'], { k: [x0, .05, z0] }); [.1, 1.2, 2.3, 3.4].forEach(y => F.ek(sil(1.16, 1.16, .16, 14), '#d89a62', { k: [x0, y, z0] }));
      for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) { const a = -1.25 + i * .31, h = .6 + .28 * ((i * 7 + r * 3) % 4) / 3; F.ek(kut(.24, h, .22), RK[(i * 3 + r * 2) % 5], { k: [x0 + sin(a) * 1.0, .28 + r * 1.1 + h / 2, z0 + cos(a) * 1.0], d: [0, a, 0], c: .55 }); }
      F.ek(S.tombul([[1.18, 0], [1.05, .5], [.55, .95], [0, 1.1]], 12), ['#2f9488', '#7be0c8'], { k: [x0, 3.55, z0] }).ek(top(.2, { seg: 7 }), '#fff0a0', { k: [x0, 4.75, z0], t: 'isik' });
      const M = k.cerceve('mer', [x0, 0, z0]); for (let i = 0; i < 18; i++) { const a = i * .4; M.ek(kut(.6, .2, .56), RK[i % 5], { k: [sin(a) * 1.38, .12 + i * .185, cos(a) * 1.38], d: [0, a, 0], c: .6 }).ek(kut(.61, .1, .5), '#fff2d4', { k: [sin(a) * 1.4, .12 + i * .185, cos(a) * 1.4], d: [0, a, 0], c: 0 }); }
      /* kitap yığını ve okuma lambası */
      [[0, 1.5, 0, 0], [.42, 1.3, 1, .35], [.8, 1.4, 3, -.2], [1.16, 1.1, 2, .3]].forEach(a => { F.ek(kut(a[1], .36, a[1] * .74), RK[a[2]], { k: [3.15, .22 + a[0], -.3], d: [0, a[3], 0] }).ek(kut(a[1] * .9, .22, a[1] * .7), '#fff2d4', { k: [3.15 + sin(a[3]) * .08, .22 + a[0], -.3 + .08], d: [0, a[3], 0], c: 0 }); });
      F.ek(S.boru([[3.3, 1.5, -.5], [3.6, 2.6, -.6], [3.1, 3.3, -.3], [2.75, 3.05, -.1]], .07, .07, { kes: 6, seg: 8 }), ALT, { t: 'metal' }).ek(S.koni(.55, .6, { seg: 3, kes: 10, uc: .3 }), ['#ffb04a', '#e86a50'], { k: [2.72, 2.55, -.08] }).ek(top(.2, { seg: 7 }), '#fff4b8', { k: [2.72, 2.55, -.06], t: 'isik', c: 0 });
      /* uçan kitaplar */
      for (let i = 0; i < 3; i++) { const U = k.cerceve('uc' + i, [0, 5, 0], [0, 0, 0], [1, .85, .95][i]); U.kemik('u' + i + 'L', [0, 0, 0]).kemik('u' + i + 'R', [0, 0, 0]); U.ek(kut(.62, .09, .84), RK[[1, 2, 0][i]], { k: [.33, 0, 0], b: 'u' + i, cift: true }).ek(kut(.56, .14, .74), '#fff6e0', { k: [.31, .1, 0], b: 'u' + i, cift: true, c: 0 }); }
      /* Bilge Yele: sayfadan yelesi olan taş aslan */
      const A = k.cerceve('yele', [1.05, .12, 1.15], [0, -.08, 0], 1.3), SARI = '#ffc566', AC = '#ffe6b4'; A.kemik('kafa', [0, 1.45, .2]).kemik('el', [.42, 1.05, .3]).kemik('kuy', [-.4, .3, -.5]);
      A.ek(S.hamur([{ kap: [[0, .5, -.25], [0, 1.15, .02]], r0: .66, r1: .5, renk: SARI, kemik: 'yele' }, { kap: [[-.33, .95, .3], [-.36, .18, .62]], r0: .22, r1: .2, renk: SARI, kemik: 'yele' }, { top: [.55, .22, .25], r: [.34, .26, .46], renk: SARI, kemik: 'yele' }, { top: [-.6, .22, .05], r: [.3, .26, .46], renk: SARI, kemik: 'yele' }, { top: [-.37, .13, .74], r: [.24, .16, .28], renk: AC, kemik: 'yele' }, { boya: [0, .85, .55], r: [.36, .55, .32], renk: AC }], { n: 12, k: .16, golge: .6 }), null);
      A.ek(S.boru([[.42, 1.0, .28], [.85, 1.05, .5], [1.0, 1.55, .6]], .21, .19, { kes: 8, seg: 6 }), SARI, { b: 'el' }).ek(top(.27), AC, { k: [1.0, 1.65, .62], b: 'el' });
      A.ek(S.boru([[-.4, .3, -.5], [-1.0, .3, -.3], [-1.25, .8, -.1]], .1, .08, { kes: 6, seg: 6 }), SARI, { b: 'kuy' }).ek(top(.2, { seg: 7, y: 1.3 }), '#fff2d4', { k: [-1.27, .95, -.1], b: 'kuy' });
      [[14, 1.08, .62, -.12, '#e8a040', .42], [12, .86, .6, .06, '#fff0cc', .38]].forEach(r => { for (let i = 0; i < r[0]; i++) { const a = i / r[0] * 2 * PI; A.ek(kut(r[5], r[2], .08), i % 2 ? r[4] : ['#ffdc94', '#fff8e4'], { k: [sin(a) * r[1] * .86, 1.95 + cos(a) * r[1] * .8, .28 + r[3]], d: [0, 0, -a], b: 'kafa', c: .7 }); } });
      A.ek(S.hamur([{ top: [0, 1.95, .5], r: [.66, .6, .5], renk: SARI }, { top: [0, 1.74, .9], r: [.34, .24, .24], renk: AC, k: .12 }], { n: 11, k: .14, golge: .3 }), null, { b: 'kafa' });
      A.ek(top(.19, { seg: 8 }), SARI, { k: [.46, 2.5, .5], b: 'kafa', cift: true, tek: true }); gozler(A, .27, 2.05, .97, .205, [0, .22, 0], SARI, 'kafa'); A.ek(S.halka(.25, .03, { kes: 3, seg: 12 }), '#d8902c', { k: [.28, 2.05, 1.0], d: [0, .22, 0], c: 0, b: 'kafa', cift: true, tek: true });
      A.ek(top(.1, { seg: 7, y: .7 }), '#e0607a', { k: [0, 1.86, 1.13], b: 'kafa', c: .5 }); gulus(A, [[-.24, 1.74, 1.09], [-.13, 1.64, 1.14], [0, 1.61, 1.16], [.13, 1.64, 1.14], [.24, 1.74, 1.09]], 'kafa', .028);
    },
    zerre: () => { const L = []; for (let i = 0; i < 16; i++) L.push([sin(i * 2.4) * 4, .8 + (i % 6) * .8, cos(i * 2.4) * 3.2, i % 3 ? '#ffe08a' : '#fff6d8', .28 + .1 * (i % 3), .1, .3, 1.4, 0, 0]); L.push([-2.75, 4.75, 0, '#ffe890', 1.7, 0, 0, 0, 0, 2], [2.72, 2.4, .1, '#ffdc80', 1.8, 0, 0, 0, 0, 2]); return L; },
    canlan(p, t, g) { p.mer.rotation.y = t * .22; for (let i = 0; i < 3; i++) { const a = t * .5 + i * 2.1, b = p['uc' + i], f = sin(t * 6 + i * 2) * .42 + .3; b.position.set(sin(a) * 3.1, 4.6 + .75 * i + sin(t * 1.3 + i) * .25, cos(a) * 1.9 - .4); b.rotation.set(.35, a + PI / 2, 0); p['u' + i + 'L'].rotation.z = f; p['u' + i + 'R'].rotation.z = -f; } p.kafa.rotation.set(.06 * (1 - g) - .10 * g + sin(t * 1.1) * .03, sin(t * .6) * .12 * g, sin(t * .9) * .05 * g); p.el.rotation.z = g * (.25 + sin(t * 4.2) * .22) - (1 - g) * .9; p.kuy.rotation.y = sin(t * 1.7) * .25; const s = 1.3 * (1 + sin(t * 1.5) * .008); p.yele.scale.set(1.3, s, 1.3); } });

  /* ══════════ 8. EJDERHA VADİSİ + Alaz ══════════ */
  tanim('vadi', { fx: -.92, iris: '#e89018', faz: 3,
    kur(k) {
      const F = taban(k, [['#c47a5c', '#eab082'], ['#a85c62', '#cf8070'], ['#7c3f66', '#a85a74'], ['#532f62', '#74447c']], { t: 3.3, dalga: .06, m: 7 }), KY = [['#8c4666', '#b8606a'], ['#a4525f', '#d07866'], ['#bc685e', '#e89468'], ['#d08458', '#ffbc78']], ALT = '#ffd257';
      tepeYap(F, -3.15, -1.5, 1.75, 3.5, 4, KY, { uc: .5 }); tepeYap(F, 3.2, -1.6, 1.65, 3.0, 4, KY, { uc: .5 }); tepeYap(F, -3.9, 1.1, .95, 1.3, 2, KY.slice(1), { uc: .35, seg: 11 }); tepeYap(F, 3.85, .95, 1.0, 1.0, 2, KY.slice(1), { uc: .4, seg: 11 });
      /* altın ırmak */
      F.ek(serit([[-.1, .1, -.3], [.1, .12, .9], [1.15, .12, 1.9], [.7, .12, 2.9], [-.5, .12, 3.7], [-.4, .1, 4.75], [-.4, -.3, 5.12], [-.4, -1.5, 5.2]], q => .52 + .16 * q, { n: 20 }), '#ffc23c', { t: 'm2_akis', c: .6 });
      /* yuvalar, yumurtalar, bebek */
      const yuva = (x, y, z, s, R) => { F.ek(S.halka(.62, .2, { kes: 5, seg: 10 }), ['#9a6a48', '#dcb070'], { k: [x, y + .14, z], d: [PI / 2, 0, 0], s }).ek(sil(.55, .6, .12, 9), '#8a5a44', { k: [x, y, z], s, c: 0 }); R.forEach((r, i) => F.ek(top(.27, { y: 1.35, seg: 8 }), r, { k: [x + (i - (R.length - 1) / 2) * .46 * s, y + .3 * s, z + (i % 2) * .16 * s], d: [0, 0, (i - .5) * -.18], s })); };
      yuva(-3.1, 3.5, -1.35, 1.0, ['#8fe0d0', '#ff9a8a']); yuva(3.15, 3.0, -1.45, 1.0, ['#c8a8ff', '#8fe0d0']); yuva(-3.85, 1.3, 1.25, .8, ['#c8a8ff']); yuva(3.8, 1.0, 1.05, .95, []);
      const Y = k.cerceve('yavru', [3.8, 1.2, 1.1], [0, -.3, 0], .9); Y.ek(S.hamur([{ kap: [[0, 0, 0], [0, .5, .02]], r0: .26, r1: .24, renk: '#ff9a6a' }, { top: [0, .75, .06], r: [.36, .32, .32], renk: '#ff8a5e' }, { top: [0, .64, .34], r: [.2, .14, .15], renk: '#ffd0a0' }], { n: 10, k: .12, golge: .3 }), null).ek(S.koni(.08, .25, { seg: 3, kes: 5 }), '#ffd257', { k: [.17, .98, 0], d: [0, 0, -.3], cift: true, tek: true, c: .6 }); gozler(Y, .16, .82, .36, .13, [0, .25, 0], '#ff8a5e'); Y.ek(S.koni(.38, .3, { seg: 3, kes: 7, uc: .3 }), '#8fe0d0', { k: [0, 1.0, -.03], c: .7 });
      [[-1.9, 2.9, .5], [2.3, 3.4, .45], [-2.6, 2.3, .34]].forEach((a, i) => F.ek(S.yaprak(.34, a[2] * 1.7, .5, { seg: 3, kes: 5 }), ['#b89a48', '#f0dc78'], { k: [a[0], 0, a[1]], d: [0, i, .1], c: .7 }).ek(S.yaprak(.3, a[2] * 1.3, .8, { seg: 3, kes: 5 }), ['#b89a48', '#f0dc78'], { k: [a[0] + .15, 0, a[1]], d: [0, i + 2, -.2], c: .7 }));
      [[1.9, .2, 2.35], [2.2, .16, 2.0], [-1.5, .18, 1.6]].forEach(a => F.ek(top(a[1], { seg: 7, y: .7 }), ALT, { k: [a[0], .1, a[2]], t: 'metal', c: .7 }));
      /* Alaz */
      const KZ = '#ee4a3c', KA = '#ff7a4a', KR = '#ffe2a0', A = k.cerceve('alaz', [0, .1, -1.0], [0, 0, 0], 1.32); A.kemik('boy', [0, 1.5, .1]).kemik('kafa', [0, 2.65, .5], 'boy').kemik('kanL', [.45, 1.75, -.2]).kemik('kanR', [-.45, 1.75, -.2]).kemik('kuy', [.4, .4, -.4]).kemik('elL', [.6, 1.35, .3]).kemik('elR', [-.6, 1.35, .3]);
      A.ek(S.hamur([{ top: [0, 1.0, 0], r: [.82, .95, .74], renk: KZ, kemik: 'alaz' }, { kap: [[0, 1.55, .1], [0, 2.5, .42]], r0: .46, r1: .33, renk: KZ, kemik: 'boy' }, { top: [.62, .38, .28], r: [.4, .4, .52], renk: KZ, kemik: 'alaz', cift: true, tekKemik: true }, { top: [.66, .14, .68], r: [.28, .16, .34], renk: KA, kemik: 'alaz', cift: true, tekKemik: true }, { boya: [0, 1.1, .75], r: [.52, .95, .5], renk: KR }, { boya: [0, 2.1, .78], r: [.27, .8, .36], renk: KR }], { n: 14, k: .2, golge: .5 }), null, { t: 'pul' });
      A.ek(S.hamur([{ top: [0, 2.92, .62], r: [.56, .47, .5], renk: KZ }, { top: [0, 2.72, 1.1], r: [.4, .27, .36], renk: KA, k: .16 }, { top: [.17, 2.9, 1.33], r: .1, renk: KA, cift: true, k: .06 }], { n: 11, k: .16, golge: .3 }), null, { b: 'kafa' });
      gozler(A, .3, 3.1, 1.0, .235, [-.12, .3, 0], KZ, 'kafa'); gulus(A, [[-.34, 2.77, 1.33], [-.2, 2.67, 1.45], [0, 2.63, 1.49], [.2, 2.67, 1.45], [.34, 2.77, 1.33]], 'kafa', .03);
      A.ek(S.boru([[.28, 3.28, .5], [.52, 3.75, .3], [.42, 4.15, .1]], .13, .04, { kes: 6, seg: 6 }), [ALT, '#fff0a8'], { b: 'kafa', cift: true, tek: true }).ek(S.yaprak(.3, .55, .4, { seg: 3, kes: 5 }), [KA, ALT], { k: [.5, 2.95, .45], d: [0, 0, -1.25], b: 'kafa', cift: true, tek: true });
      [[1.75, -.38, 'boy'], [2.2, -.12, 'boy'], [2.65, .06, 'boy']].forEach(a => A.ek(S.koni(.14, .34, { seg: 2, kes: 5 }), ALT, { k: [0, a[0], a[1]], d: [-1, 0, 0], b: a[2], c: .7 }));
      A.ek(S.boru([[.6, 1.4, .25], [.95, 1.15, .55], [.88, 1.25, .95]], .19, .15, { kes: 7, seg: 5 }), KZ, { b: 'el', cift: true }).ek(top(.2, { seg: 8 }), KA, { k: [.87, 1.28, 1.0], b: 'el', cift: true });
      /* kanat zarı ve parmakları */
      const zar = sekilKalin(s => { s.moveTo(0, 0); s.lineTo(1.0, 1.35); s.quadraticCurveTo(2.0, 1.75, 2.95, 1.45); s.quadraticCurveTo(2.35, .95, 2.65, .1); s.quadraticCurveTo(1.95, .15, 1.75, -.65); s.quadraticCurveTo(1.2, -.2, .7, -.75); s.quadraticCurveTo(.5, -.35, 0, -.45); }, .06, 4);
      A.ek(zar, (x, y, z, a, b, e, c) => { c.set('#ff9a4a').lerp(new T3.Color('#ffdf8a'), kis(Math.hypot(x, y) / 3, 0, 1)); }, { k: [.45, 1.75, -.25], b: 'kan', cift: true }); [[[0, 0], [.55, .8], [1.0, 1.35], .12], [[1.0, 1.35], [2.0, 1.68], [2.95, 1.45], .08], [[1.0, 1.35], [1.95, .95], [2.65, .1], .065], [[1.0, 1.35], [1.5, .4], [1.75, -.65], .06]].forEach(q => A.ek(S.boru(q.slice(0, 3).map(a => [a[0] + .45, a[1] + 1.75, -.2]), q[3], q[3] * .5, { kes: 5, seg: 5 }), KZ, { b: 'kan', cift: true, c: .8 }));
      A.ek(S.boru([[.4, .4, -.4], [1.0, .22, .2], [1.3, .22, .85], [1.15, .62, 1.35]], .28, .1, { kes: 7, seg: 8 }), KZ, { b: 'kuy' }); for (let i = 0; i < 4; i++) A.ek(S.yaprak(.3, .55, .5, { seg: 3, kes: 5, kalin: .2 }), ['#ff9a4a', '#fff0a8'], { k: [1.13, .66, 1.38], d: [.3 * cos(i * 1.6), i * 1.6, .55 * sin(i * 1.6)], b: 'kuy', c: .8 });
    },
    zerre: () => { const L = []; for (let i = 0; i < 18; i++) L.push([sin(i * 2.4) * 3.8, .4 + (i % 5) * .7, cos(i * 2.4) * 3 + .8, i % 3 ? '#ffd860' : '#fff2b8', .26 + .1 * (i % 3), .13, .3, 1.8, 0, 0]); L.push([.6, .4, 2.6, '#ffd040', 2.6, 0, 0, 0, 0, 2]); return L; },
    canlan(p, t, g) { const f = sin(t * 1.8); p.kanL.rotation.set(0, -.12 - f * .1, f * .13 * (.4 + g) - .55 * (1 - g)); p.kanR.rotation.set(0, .12 + f * .1, -f * .13 * (.4 + g) + .55 * (1 - g)); p.boy.rotation.set(.10 * (1 - g) + sin(t * 1.2) * .025, 0, sin(t * .8) * .05); p.kafa.rotation.set(-.06 * (1 - g) - .14 * g + sin(t * 1.2 + 1) * .04, sin(t * .7) * .16 * g, sin(t * .8 + 1) * .06); p.elL.rotation.set(0, 0, g * .2); p.elR.rotation.set(-.9 * g, 0, -g * (.9 + sin(t * 4.4) * .3)); p.kuy.rotation.y = sin(t * 1.3) * .16; p.yavru.position.y = 1.12 + g * .12 + Math.abs(sin(t * 2.1)) * .2 * (.25 + g * .75); p.yavru.rotation.y = -.3 + sin(t * .9) * .35; } });

  /* ══════════ 9. KAF DAĞI + Zümrüdüanka ══════════ */
  tanim('kaf', { fx: -.85, iris: '#f0902c', faz: 4,
    kur(k) {
      const F = taban(k, [['#5cc88c', '#b4f0a0'], ['#34a48c', '#5cc8a0'], ['#2f86a0', '#4cb0b8'], ['#4c62b4', '#6c8cdc']], { t: 4.4, dalga: .055, m: 8 }), ZU = [['#1f8a7c', '#5fdca4'], ['#2a9c90', '#8cf0bc'], ['#2f7f9c', '#74dcd4']], ALT = '#ffd062', YR = ['#ff7a8a', '#ffb35a', '#ffe66a', '#7de88a', '#6ad0ff', '#8a9aff', '#e08aff'];
      tepeYap(F, 0, -1.2, 2.9, 2.3, 3, [['#349c80', '#84e0a0'], ['#3cac88', '#9cecb0'], ['#48bc90', '#b8f6bc']], { uc: .7, seg: 18, us: .7 });
      [[0, -2.0, 1.05, 7.6, 0, 0], [-1.35, -1.9, .85, 5.6, .12, 1], [1.4, -1.95, .85, 6.1, -.11, 2], [-2.4, -1.5, .66, 3.9, .22, 2], [2.45, -1.5, .66, 3.6, -.2, 1], [-.75, -2.7, .7, 6.6, .06, 2], [-3.3, -.6, .42, 1.9, .3, 0], [3.35, -.5, .42, 1.7, -.3, 0], [3.9, .5, .26, .9, -.3, 1]].forEach(a => F.ek(S.kristal(a[2], a[3], { kenar: 6 }), ZU[a[5]], { k: [a[0], 0, a[1]], d: [0, a[0], a[4]], t: 'kristal' }));
      /* gölcük ve yukarı akan şelaleler */
      F.ek(dilim(1.35, 0, .09, { seg: 16, dalga: .05 }), '#8ff0ff', { k: [-2.35, 0, 2.0], c: .6 }).ek(dilim(1.1, 0, .08, { seg: 14, dalga: .05 }), '#8ff0ff', { k: [2.5, 0, 2.15], c: .6 });
      F.ek(serit([[-2.4, .1, 1.95], [-2.55, 1.4, 1.75], [-2.95, 2.8, 1.5], [-3.15, 3.75, 1.3]], q => .48 - .12 * q, { n: 9, dik: true }), '#8eeeff', { t: 'm2_akis', c: .6 }).ek(serit([[2.5, .1, 2.1], [2.6, 1.6, 1.8], [2.95, 3.3, 1.4], [3.1, 4.55, 1.15]], q => .42 - .1 * q, { n: 9, dik: true }), '#a6f4ff', { t: 'm2_akis', c: .6 });
      F.ek(serit([[0, .14, 4.8], [.4, .14, 3.8], [-.2, .14, 2.9], [0, .3, 2.1]], .3, { n: 7 }), '#fff4dc', { c: 0 });
      YR.forEach((r, i) => { const a = -1.15 + i * .383; F.ek(top(.17, { seg: 7, y: .75 }), r, { k: [sin(a) * 4.2, .13, cos(a) * 4.1], c: .7 }); });
      /* asılı adacıklar: inci ağaç, çan taşı, tüy çiçeği */
      const ada = (n, x, y, z, r) => { const A = k.cerceve('ada' + n, [x, y, z]); A.ek(dilim(r, -.22, .1, { seg: 12, dalga: .06, tohum: n }), ['#4cb886', '#b4f0a0']).ek(S.koni(r * .85, r * 1.5, { seg: 3, kes: 8 }), ['#3c8cb0', '#5a6ad0'], { k: [0, -.18, 0], d: [PI, 0, 0] }); return A; };
      const a0 = ada(0, -3.2, 3.95, .9, .95); a0.ek(S.boru([[0, 0, -.1], [.1, .5, -.1], [-.05, .9, -.1]], .12, .09, { kes: 6, seg: 4 }), '#c8a8b8'); [[-.38, 1.05, .42], [.36, 1.15, .4], [0, 1.5, .44]].forEach((a, i) => a0.ek(top(a[2], { seg: 8 }), i === 2 ? ['#ffb0dc', '#ffe6f4'] : ['#ff9ad0', '#ffd4ec'], { k: [a[0], a[1], -.1] }));
      const a1 = ada(1, 3.15, 4.75, .8, .85); a1.ek(S.kristal(.24, 1.0), ZU[1], { k: [-.25, 0, -.15], t: 'kristal' }).ek(S.kristal(.18, .7), ['#c07ae8', '#ffc0f8'], { k: [.2, 0, -.1], d: [0, 0, -.2], t: 'kristal' }); for (let i = 0; i < 5; i++) a1.ek(S.yaprak(.16, .4, .5, { seg: 3, kes: 4 }), YR[i], { k: [.35, .05, .3], d: [0, i * 1.25, 0], c: .5 });
      const a2 = ada(2, -1.9, 6.7, -1.4, .55); a2.ek(top(.34, { seg: 8 }), ['#7de0a0', '#d8ffc0'], { k: [0, .35, 0] });
      const HL = k.cerceve('halka', [0, 4.5, -3.1]); HL.ek(kusak(3.55, 4.4, 0, 2 * PI, 40), '#fff', { t: 'm2_kusak', c: 0 });
      /* Zümrüdüanka: altın yuvasında */
      F.ek(S.halka(.8, .24, { kes: 6, seg: 14 }), ['#d8963c', '#ffe08a'], { k: [0, 2.42, .35], d: [PI / 2, 0, 0], t: 'metal' });
      const YS = '#5fdcb0', YA = '#b8ffd8', MR = '#ff9a86', A = k.cerceve('anka', [0, 2.4, .4], [0, 0, 0], 1.28); A.kemik('kafa', [0, 1.35, .1]).kemik('kanL', [.42, 1.0, 0]).kemik('kanR', [-.42, 1.0, 0]).kemik('kuy', [0, .35, .1]);
      A.ek(S.hamur([{ top: [0, .72, 0], r: [.56, .7, .5], renk: YS, kemik: 'anka' }, { kap: [[0, 1.15, .06], [0, 1.6, .12]], r0: .34, r1: .3, renk: YS, kemik: 'kafa' }, { top: [0, 1.82, .16], r: [.5, .46, .44], renk: YS, kemik: 'kafa' }, { boya: [0, .75, .5], r: [.36, .6, .3], renk: '#ffe6c0' }, { boya: [0, 1.76, .58], r: [.42, .3, .26], renk: YA }], { n: 14, k: .16, golge: .45 }), null, { t: 'tuy' });
      gozler(A, .22, 1.88, .57, .185, [0, .3, 0], YA, 'kafa'); A.ek(S.koni(.13, .3, { seg: 4, kes: 6, egri: .7 }), ['#ffb03c', '#ffe08a'], { k: [0, 1.76, .55], d: [1.45, 0, 0], b: 'kafa', c: .7 }); A.ek(top(.1, { seg: 6, z: .4 }), MR, { k: [.36, 1.68, .55], d: [0, .5, 0], b: 'kafa', c: 0, cift: true, tek: true });
      for (let i = 0; i < 5; i++) { const a = (i - 2) * .36; A.ek(S.yaprak(.24, .95 - Math.abs(i - 2) * .12, -.5, { seg: 4, kes: 5, kalin: .15 }), [YS, '#ffe08a', MR], { k: [sin(a) * .2, 2.12, .05], d: [0, 0, -a], b: 'kafa', c: .8 }); }
      for (let i = 0; i < 6; i++) { const a = .55 + i * .27, b = 1.75 - Math.abs(i - 1.5) * .17; A.ek(S.yaprak(.46, b, .25, { seg: 4, kes: 5, kalin: .1 }), i % 2 ? [YS, '#ffe28a', MR] : ['#34b89c', YA, '#ffb0e0'], { k: [.36, 1.02 - i * .07, -.04 * i], d: [0, 0, -a], b: 'kan', cift: true, c: .85 }); } A.ek(top(.26, { seg: 8, y: 1.25 }), YA, { k: [.48, 1.0, .05], d: [0, 0, -.6], b: 'kan', cift: true });
      [[-.78, 1.55, .30], [.78, 1.55, -.30], [-.42, 1.95, .16], [.42, 1.95, -.16], [0, 2.15, 0]].forEach((a, i) => { const x = a[0], ac = Math.abs(a[2]) * 1.5, bo = (a[1] + .35) * .80, ex = x * .35 + Math.sign(x) * sin(ac) * bo, y = .42 - cos(ac) * bo * .93, ez = .50 + .04 * i + cos(ac) * bo * .37; A.ek(S.yaprak(.62, a[1] + .35, .0, { seg: 5, kes: 5, kalin: .1, uc: 1.5 }), [MR, '#ffe28a', YS, YA], { k: [x * .35, .42, .42 + .04 * i], d: [PI - .38, 0, -Math.abs(a[2]) * 1.5 * Math.sign(x)], b: 'kuy', c: .85 }).ek(top(.2, { seg: 7, y: 1.3, z: .3 }), ['#ffd062', '#ffb0e0', '#ffd062', '#ffb0e0', '#ffd062'][i], { k: [ex, y, ez], d: [-.38, 0, Math.sign(x) * ac], b: 'kuy', c: .6 }).ek(top(.11, { seg: 6, y: 1.3, z: .4 }), '#4a6af0', { k: [ex, y - .02, ez + .07], d: [-.38, 0, Math.sign(x) * ac], b: 'kuy', c: 0 }); });
    },
    zerre: () => { const L = [], Y = ['#ff9ab0', '#ffd08a', '#fff0a0', '#a8f8b0', '#a0e4ff', '#c0b8ff', '#f4b0ff']; for (let i = 0; i < 20; i++) L.push([sin(i * 2.4) * 4.2, .2 + (i % 5), cos(i * 2.4) * 3.2 + .4, Y[i % 7], .3 + .1 * (i % 3), .12, 0, 2.6, 0, 0]); L.push([0, 5, .2, '#fff4c0', 3, 0, 0, 0, 0, 2]); return L; },
    canlan(p, t, g) { for (let i = 0; i < 3; i++) { const b = p['ada' + i]; b.position.y = b.userData.y + sin(t * .8 + i * 2) * .14; } const h = p.halka; h.scale.setScalar(1 + sin(t * .8) * .02); h.rotation.y = sin(t * .5) * .12; const f = sin(t * 1.9); p.kanL.rotation.z = f * .14 * (.35 + g) - .75 * (1 - g); p.kanR.rotation.z = -p.kanL.rotation.z; p.kanL.rotation.y = -.15 - f * .1; p.kanR.rotation.y = .15 + f * .1; p.kafa.rotation.set(.04 * (1 - g) - .14 * g + sin(t * 1.3) * .03, sin(t * .7) * .2 * g, sin(t * .9) * .07); p.kuy.rotation.set(sin(t * 1.2) * .04, 0, sin(t * .9) * .05); p.anka.position.y = 2.4 + Math.abs(f) * .05 * g; } });

  /* ══════════ 10. DÜNYANIN TEPESİ + Ulu Ejderha ══════════ */
  tanim('tepe', { iris: '#f0b838', faz: 5,
    kur(k) {
      const F = taban(k, [['#4448a0', '#6c74cc'], ['#8a6cc8', '#b898e8'], ['#4a4498', '#6a62bc'], ['#e0a860', '#ffd98a']], { t: 5.2, dalga: .05, m: 9 }), KY = [['#5a58b0', '#8482d8'], ['#6c68c4', '#9c98e8'], ['#827cd4', '#b8b0f6'], ['#a094e4', '#d4c8ff'], ['#c0b0f0', '#fff0ff']], ALT = '#ffd98a';
      tepeYap(F, 0, -1.0, 2.75, 5.0, 5, KY, { uc: .75, seg: 15, us: 1.05 });
      /* kule ve Şafak Ateşi */
      F.ek(sil(.62, .5, 1.75, 12), ['#8c98e4', '#e2e4ff'], { k: [0, 4.95, -1.0] }).ek(sil(.55, .92, .32, 12), ALT, { k: [0, 6.6, -1.0], t: 'metal' }).ek(sil(.92, .92, .12, 12), '#fff0c0', { k: [0, 6.92, -1.0], c: .6 }); for (let i = 0; i < 6; i++) { const a = i * PI / 3 + .5; F.ek(S.koni(.11, .5, { seg: 2, kes: 5 }), ALT, { k: [sin(a) * .82, 7.0, -1.0 + cos(a) * .82], c: .7 }); }
      F.ek(sekilKalin(s => { s.moveTo(-.2, 0); s.lineTo(-.2, .45); s.absarc(0, .45, .2, PI, 0, true); s.lineTo(.2, 0); }, .1, 4), '#ffe9a0', { k: [0, 5.0, -.42], t: 'isik', c: .8 }).ek(kut(.14, .3, .08), '#ffe9a0', { k: [0, 6.05, -.47], t: 'isik', c: .6 });
      const AT = k.cerceve('ates', [0, 6.95, -1.0]); [[0, .66, 1.8, '#ff9048', 0], [0, .46, 1.25, '#ffd048', .34], [0, .27, .75, '#fffbe0', .62]].forEach(a => AT.ek(S.tombul([[0, 0], [a[1] * .8, .16 * a[2]], [a[1], .34 * a[2]], [a[1] * .5, .7 * a[2]], [0, a[2]]], a[4] ? 6 : 8), a[3], { k: [0, 0, a[4]], t: 'isik', c: a[4] ? 0 : .8 }));
      /* döne döne çıkan altın basamaklar */
      for (let i = 0; i < 20; i++) { const q = i / 19, a = .5 - q * 5.6, r = 2.95 * Math.pow(1 - q, .95) + .95; F.ek(kut(.5, .14, .36), i % 2 ? ALT : '#fff0c4', { k: [sin(a) * r, .2 + q * 4.75, -1.0 + cos(a) * r], d: [0, a, 0], c: .7 }); }
      [[-3.9, 1.6], [3.95, .6], [-2.6, 3.0]].forEach(a => F.ek(sil(.12, .09, .85, 6), '#8892de', { k: [a[0], 0, a[1]] }).ek(S.kristal(.24, .55, { kenar: 5 }), ['#ffd98a', '#fffbe0'], { k: [a[0], .8, a[1]], t: 'isik' }));
      /* Ulu Ejderha: dağa sarılmış */
      const LC = '#4858d0', AC = '#8a90ff', KO = '#fff4ff', U = k.cerceve('sar', [0, 0, -1.0]), Y = []; const yol = q => { const a = .78 + q * 8.2, r = 3.55 - 2.05 * Math.pow(q, .9); return [sin(a) * r, .62 + 4.1 * Math.pow(q, 1.12), cos(a) * r * (1 + .16 * (1 - q))]; }; for (let i = 0; i <= 16; i++) Y.push(yol(i / 16));
      const rq = q => (.80 - .56 * q) * (q > .94 ? 1 - (q - .94) * 8 : 1); U.ek(S.boru(Y, .8, .2, { kes: 8, seg: 38, uc: .02, r: rq }), (x, y, z, a, b, e, c) => { c.set('#3c46bc').lerp(new T3.Color('#9a86f4'), kis(y / 5.2, 0, 1)); c.lerp(new T3.Color('#ffb8e8'), b < -.3 ? .5 : 0); }, { t: 'pul' });
      for (let i = 0; i < 17; i++) { const q = .015 + i * .057, c = yol(q), r = rq(q); U.ek(S.koni(.36 - .2 * q, .62 - .3 * q, { seg: 2, kes: 5, egri: .7 }), ['#ffd98a', '#fffbe6'], { k: [c[0], c[1] + r * .82, c[2]], d: [0, .78 + q * 8.2 - PI / 2, 0], c: .7 }); }
      const so = yol(1); for (let i = 0; i < 4; i++) U.ek(S.yaprak(.4, .85, .5, { seg: 3, kes: 5, kalin: .16 }), [AC, KO], { k: so, d: [.35, i * 1.57, .35], c: .8 });
      /* kocaman yumuşak başı ve patisi önde */
      const B = k.cerceve('bas', [2.0, .95, 2.35], [.05, -.12, 0], 1.42); B.kemik('el', [-1.35, -.35, .1]);
      [[-.75, .25, -.45, .5], [.75, .25, -.45, .5], [-.45, .7, -.5, .5], [.45, .7, -.5, .5], [0, .85, -.6, .5], [-.7, -.2, -.35, .42], [.7, -.2, -.35, .42]].forEach(a => B.ek(top(a[3], { seg: 8 }), ['#d8c4ff', KO], { k: [a[0], a[1], a[2]] }));
      B.ek(S.hamur([{ top: [0, .15, 0], r: [.82, .64, .66], renk: LC }, { top: [0, -.16, .72], r: [.56, .36, .52], renk: '#7a84f4', k: .24 }, { top: [.24, .04, 1.1], r: .15, renk: '#96a0ff', cift: true, k: .1 }, { boya: [.62, -.12, .5], r: [.24, .18, .3], renk: '#ff9ad8', cift: true, sert: .1 }, { boya: [0, -.5, .85], r: [.6, .22, .7], renk: '#ffd0ee', sert: .3 }], { n: 13, k: .2, golge: .4 }), null, { t: 'm2_yildiz' });
      gozler(B, .42, .33, .56, .30, [-.22, .36, 0], AC); gulus(B, [[-.46, -.05, 1.05], [-.26, -.20, 1.24], [0, -.25, 1.30], [.26, -.20, 1.24], [.46, -.05, 1.05]], 0, .034);
      B.ek(S.boru([[.4, .62, -.05], [.62, 1.15, -.2], [.98, 1.55, -.25]], .1, .06, { kes: 6, seg: 6 }), ['#e8b878', '#fff0c8'], { cift: true, tek: true }).ek(S.boru([[.6, 1.05, -.18], [.42, 1.45, -.12]], .06, .045, { kes: 5, seg: 3 }), '#fff0c8', { cift: true, tek: true }).ek(top(.12, { seg: 7 }), '#ffe08a', { k: [1.0, 1.6, -.25], t: 'isik', cift: true, tek: true, c: .8 }).ek(S.yaprak(.42, .75, .5, { seg: 4, kes: 5 }), [LC, '#ff9ad8'], { k: [.72, .42, -.1], d: [0, .3, -1.15], cift: true, tek: true });
      B.ek(S.boru([[.44, -.08, 1.02], [.95, -.02, 1.15], [1.3, -.35, 1.0], [1.6, -.12, .85]], .045, .02, { kes: 4, seg: 8 }), '#ffe9b0', { cift: true, tek: true, c: .5 }).ek(S.kristal(.16, .34, { kenar: 5 }), '#fff0b0', { k: [0, .68, .3], d: [.5, 0, 0], t: 'isik', c: .8 });
      B.ek(S.hamur([{ kap: [[-1.35, -.35, .0], [-1.45, -.32, .5]], r0: .3, r1: .36, renk: LC }, { top: [-1.67, -.4, .82], r: .16, renk: AC, k: .1 }, { top: [-1.45, -.4, .9], r: .17, renk: AC, k: .1 }, { top: [-1.22, -.4, .82], r: .16, renk: AC, k: .1 }], { n: 8, k: .16, golge: .3 }), null, { b: 'el' });
    },
    zerre: () => { const L = []; for (let i = 0; i < 14; i++) L.push([sin(i * 2.4) * (3 + i % 3), 1 + (i % 7) * 1.1, cos(i * 2.4) * 2.5 - .8, i % 3 ? '#fff4c8' : '#c8d0ff', .34 + .14 * (i % 3), .1, 0, 0, 0, 1]); for (let i = 0; i < 8; i++) L.push([sin(i * 2) * .3, 7.4, -.9, '#ffd070', .32, .3, sin(i * 3) * .8, 2, .2, 0]); L.push([0, 7.7, -.4, '#ffc860', 4.6, 0, 0, 0, 0, 2]); return L; },
    canlan(p, t, g, k) { const a = p.ates, s = (.32 + .68 * yum(.2, 1, k)) * (1 + sin(t * 7) * .035); a.scale.set(s * (1 + sin(t * 9 + 1) * .04), s * (1 + sin(t * 6.1) * .08), s); a.rotation.y = sin(t * 1.1) * .12; const n = sin(t * .9); p.sar.scale.set(1 + n * .008, 1 + n * .012, 1 + n * .008); const b = p.bas; b.position.set(2.0, .95 + g * .28 + n * .05, 2.35); b.rotation.set(-.10 * (1 - g) - .16 * g + n * .025, -.16 + sin(t * .5) * .1 * g, .10 * (1 - g) + sin(t * .7) * .05 * g); p.el.rotation.set(-g * (.75 + sin(t * 3.6) * .28), 0, 0); } });
})();
