/* Zümrüdüanka karşılaşması: "Işığı topla, doğuşu gör, tek vuruşta geri ver" (PLAN §3.9). Beden: dev_anka.js. Sahibi: s_anka.
   Işık tüyleri düşer → Feza toplar, ayağının çevresindeki halkada ve kılıcında bir renk yanar → halka dolunca Anka alçalır (zayıf an) → ilk vuruş gökkuşağı yayı olur, uçup Anka'ya gider.
   1: merkez ada, 4 renk · 2: merkez bulutlara batar, altın halkalardan adadan adaya · geçiş: Anka avuç içi kadar yavru kalır, kalbi atar, iki kat büyük doğar · 3: renk şeritleri şöleni, 7 renk, tek vuruş.
   X: savaşın hâli (d.anka). Dünya yüzeyi 2. evrede DUNYA.y/it/yol/gorus/mesafe sarılarak adalara çevrilir; bosalt ve bitişte geri verilir. */
(function () {
  'use strict';
  const ZR = () => !!(window.ZORLUK && ZORLUK.zorMu);   // zor (yetişkin) kipi: sayılar anında okunur, oyun ortasında değişebilir
  if (!window.DEV || !window.ANKA) return;
  const PI = Math.PI, IKI = PI * 2, sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, hyp = Math.hypot, kis = MV.kis, yum = MV.yum, yak = MV.yak, kar = MV.kar, V = (x, y, z) => new THREE.Vector3(x, y, z);
  const YEDI = ['#ff6a7c', '#ffa04a', '#ffe04e', '#6fe07e', '#58c8ff', '#7f8cff', '#dd7cff'], YC = YEDI.map(c => new THREE.Color(c)), OL = 1.1, AY = 1.1, AR = 4.1, ADALAR = [[10.2, 7.6], [10.8, -6.6], [-10.8, -6.6], [-10.2, 7.6]];
  const P = { x: 0, y: 0, z: 0 }, nk = (x, y, z) => { P.x = x; P.y = y; P.z = z; return P; }, ef = (ad, a, b, c) => { if (window.EFEKT && EFEKT[ad]) return EFEKT[ad](a, b, c); }, ses = (ad, o) => SAVAS.ses(ad, o), O = () => window.OYUNCU, uyK = () => ZR() ? 1 : 1 / ZORLUK.uyari();
  const isr = o => { if (o.y === undefined) o.y = SAVAS.yerY(o.x, o.z); return window.ISARET ? ISARET.goster(o) : null; };
  let X = null;

  /* ---------- görünen parçalar ---------- */
  const GT = 'varying vec2 q; void main(){ q=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', RENK7 = `vec3 r7(float k){ k=mod(floor(k+.01),7.); return k<.5?vec3(1.,.15,.21):k<1.5?vec3(1.,.36,.08):k<2.5?vec3(1.,.75,.08):k<3.5?vec3(.16,.75,.21):k<4.5?vec3(.10,.58,1.):k<5.5?vec3(.21,.27,1.):vec3(.72,.20,1.); }
  vec3 r7y(float t){ t=clamp(t,0.,.9999)*7.; return mix(r7(floor(t)),r7(min(6.,floor(t)+1.)),smoothstep(.55,1.,fract(t))); }`;
  const SON = '\n#include <colorspace_fragment>\n}';
  function yerM(u, govde, o) { return new THREE.ShaderMaterial(Object.assign({ transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -60, uniforms: u, vertexShader: GT, fragmentShader: 'varying vec2 q; uniform float uT;' + RENK7 + govde + SON }, o || {})); }
  function yatik(en, boy) { return new THREE.PlaneGeometry(en, boy).rotateX(-PI / 2); }
  function ekle(g, m, ro) { const a = new THREE.Mesh(g, m); a.frustumCulled = false; a.renderOrder = ro || 5; a.visible = false; X.d.sahneGrup.add(a); return a; }
  const ADA_D = `if(p.y>-.03){ float l=length(p.xz), a=atan(p.x,p.z), f=abs(fract(a*14./6.28318)-.5)*2.; float yp=smoothstep(.0,.06,sin(clamp((l-.75)/2.05,0.,1.)*3.14159)*.92-f); vec3 rk=.5+.5*cos(a+vec3(0.,2.1,4.2)); vec3 kum=vec3(.98,.86,.56); float ic=1.-smoothstep(3.02,3.10,l+.05*sin(a*17.)); c=mix(c,mix(kum,vec3(1.,.95,.76),smoothstep(3.,.4,l)),ic*step(l,3.6)); c=mix(c,mix(rk,vec3(1.,.95,.8),.42),yp*ic*.85); c=mix(c,vec3(1.,.78,.22),(1.-smoothstep(.0,.05,abs(l-2.98)-.07))*step(l,3.6)); c=mix(c,vec3(1.,.84,.30),1.-smoothstep(.40,.45,l)); }`;
  function adaSusu() { const L = [], r = MV.rasgele(17); for (let i = 0; i < 16; i++) { const a = i / 16 * IKI + r() * .25, u = 3.62 + r() * .22, x = sin(a) * u, z = cos(a) * u; if (i % 4 === 3) L.push({ g: SEKIL.top(.20 + r() * .12, { seg: 8, y: .7 }), konum: [x, .06, z], renk: ['#5a7fc0', '#a9d8e8'] }); else { const c = YEDI[(i * 3) % 7]; for (let j = 0; j < 5; j++) { const w = j / 5 * IKI; L.push({ g: SEKIL.top(.095, { seg: 6, y: .4 }), konum: [x + sin(w) * .12, .17, z + cos(w) * .12], renk: c, cizgi: 0 }); } L.push({ g: SEKIL.top(.07, { seg: 6 }), konum: [x, .2, z], renk: '#ffe27a', cizgi: 0 }); } } return L; }
  function parcalar() {
    const uT = X.uT, G = X.g = {};
    /* Feza'nın çevresindeki renk halkası: boş dilim soluk, toplanan dilim yanar */
    G.kemer = ekle(yatik(3.8, 3.8), yerM({ uT, uN: { value: 4 }, uK: { value: 0 }, uD: { value: 0 }, uG: { value: 0 } }, `uniform float uN,uK,uD,uG; void main(){ float l=length(q); if(l>1.) discard; float a=atan(q.x,-q.y)/6.28318+.5, s=a*uN, k=floor(s), f=fract(s); a=fract(a+uD*uT*.35);
      float ara=smoothstep(.0,.035,min(f,1.-f)-.02), dolu=max(clamp(uK-k,0.,1.),uD), sr=abs(l-.80), b=1.-smoothstep(.085,.115,sr); vec3 r=mix(r7(k),r7y(fract(a*2.)),uD); float parla=.5+.5*sin(uT*5.-k*.8);
      vec3 c=mix(vec3(.96,.95,1.),r*1.08+.05,dolu); float al=b*ara*mix(.62,1.,dolu); float ic=1.-smoothstep(.0,.028,abs(sr-.035)-.008); c=mix(c,vec3(1.,.97,.86),ic*dolu*(.55+.35*parla)); float hal=exp(-sr*sr/.018)*dolu*.40; c=mix(r,c,clamp(b*ara,0.,1.)); al=max(al,hal);
      float yer=(1.-smoothstep(.10,.19,sr))*.46; al=max(al,yer); if(al<yer+.001) c=vec3(.10,.07,.30); gl_FragColor=vec4(c,al*uG);`), 5);
    /* gökkuşağı dalgası: genişleyen halka (varış, doğuş, kuyruk çemberi: uBos dilimi boş) */
    G.dalga = ekle(yatik(64, 64), yerM({ uT, uR: { value: 0 }, uW: { value: 3 }, uG: { value: 0 }, uYon: { value: 0 }, uBos: { value: 0 } }, `uniform float uR,uW,uG,uYon,uBos; void main(){ vec2 p=q*32.; float l=length(p), t=(uR-l)/uW; if(t<0.||t>1.3) discard; float a=atan(p.x,p.y*-1.)-uYon; a=abs(atan(sin(a),cos(a))); float bo=uBos>0.?smoothstep(uBos*.5-.10,uBos*.5+.02,a):1.; vec3 c=t<1.?r7y(t):r7(6.); c=mix(c,vec3(1.,.98,.9),(1.-smoothstep(0.,.10,t))*.9); float al=uG*bo*(t<1.?.80-.25*t:(1.3-t)*1.8); if(al<.01) discard; gl_FragColor=vec4(c,al);`), 4);
    /* uçan gökkuşağı yayı */
    { const n = 40, g = new THREE.BufferGeometry(), p = [], u = [], ix = []; for (let i = 0; i <= n; i++) for (let j = 0; j < 2; j++) { const a = (i / n - .5) * 2.5, r = j ? 1 : .60; p.push(sin(a) * r, .16 * (1 - j), cos(a) * r - .5); u.push(i / n, j); if (i < n && !j) { const k = i * 2; ix.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } } g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setIndex(ix);
      G.yay = ekle(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, side: THREE.DoubleSide, uniforms: { uT, uG: { value: 1 } }, vertexShader: 'varying vec2 q; void main(){ q=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying vec2 q; uniform float uT,uG;' + RENK7 + 'void main(){ float u=abs(q.x-.5)*2., k=1.-pow(u,2.6); float y=(q.y-(1.-k))/max(k,.01); if(y<0.) discard; vec3 c=r7y(1.-y); c=mix(c,vec3(1.,.99,.92),smoothstep(.86,.97,y)*.9); c+=.18*sin(q.x*40.-uT*22.)*y; gl_FragColor=vec4(c,uG*smoothstep(0.,.10,y)*.96);' + SON }), 9); }
    /* renk şeritleri (3. evre): tek ağ, yedi örnek */
    { const g = yatik(1, 1), N = 7, k = new THREE.InstancedBufferAttribute(new Float32Array(N * 2), 2); g.setAttribute('hal', k); X.serA = k; const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -50, uniforms: { uT }, vertexShader: 'attribute vec2 hal; varying vec2 q,h; void main(){ q=uv; h=hal; gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.); }', fragmentShader: 'varying vec2 q,h; uniform float uT;' + RENK7 + 'void main(){ if(h.y<=0.) discard; float e=min(q.x,1.-q.x), uc=smoothstep(0.,.10,min(q.y,1.-q.y)), ak=smoothstep(.35,.5,abs(fract(q.y*5.-uT*2.2+abs(q.x-.5)*.8)-.5)); vec3 c=r7(h.x); c=mix(c,vec3(1.,.99,.93),smoothstep(.30,.5,e)*.55*step(1.,h.y)+ak*.35); float b=smoothstep(0.,.05,e); float al=h.y<1.?h.y*.34*(b+.5*ak):(2.-h.y)*.90*b; gl_FragColor=vec4(c,al*uc);' + SON });
      const a = G.serit = new THREE.InstancedMesh(g, m, N); a.frustumCulled = false; a.renderOrder = 4; a.visible = false; X.d.sahneGrup.add(a); }
    /* bulut denizi */
    { const g = new THREE.PlaneGeometry(96, 80, MV.pc ? 80 : 52, MV.pc ? 66 : 42).rotateX(-PI / 2); G.bulut = ekle(g, new THREE.ShaderMaterial({ transparent: true, uniforms: { uT, uA: { value: 0 }, uOr: MV.ortam }, vertexShader: 'uniform float uT; varying vec3 w; varying float yk; float pf(vec2 p){ return abs(sin(p.x*.62+sin(p.y*.41+uT*.12)*1.3+uT*.10))*abs(cos(p.y*.55+sin(p.x*.37-uT*.09)*1.2)); } void main(){ vec3 p=position; yk=.55*pf(p.xz)+.45*pf(p.zx*1.7+3.1)+.0; p.y+=(yk-.55)*.75; w=p; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }',
      fragmentShader: `uniform float uT,uA; uniform vec3 uOr; varying vec3 w; varying float yk; vec2 hh(vec2 p){ return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*4375.5); } float pof(vec2 p){ vec2 i=floor(p),f=p-i; float m=0.; for(int y=-1;y<2;y++) for(int x=-1;x<2;x++){ vec2 g=vec2(x,y),h=hh(i+g); float d=length(g+.2+.6*h-f); m=max(m,(1.-d*d*(.72+.5*h.x))); } return clamp(m,0.,1.); } void main(){ float l=length(w.xz*vec2(1.,1.15)); vec2 bp=w.xz*.30+vec2(uT*.03,0.); bp+=.35*vec2(sin(bp.y*1.7+uT*.1),sin(bp.x*1.9)); float k=.62*pof(bp)+.38*pof(bp*2.3+4.7)+.18*(yk-.5); k=smoothstep(.58,1.02,k); vec3 c=mix(vec3(.30,.52,.80),vec3(.56,.66,.95),smoothstep(.10,.34,k)); c=mix(c,vec3(.86,.80,.98),smoothstep(.34,.48,k)); c=mix(c,vec3(1.,.95,.94),smoothstep(.50,.64,k)); float b=.5+.5*sin(l*.35-uT*.6); c=mix(c,vec3(1.,.86,.70),.18*b*k); gl_FragColor=vec4(c*uOr,uA*(1.-smoothstep(30.,43.,l)));` + SON }), 1); }
    /* kanat gölgesi: süzülüşte alanı geçer */
    { const s = new THREE.Shape(); s.moveTo(0, 3.4); s.quadraticCurveTo(.9, 2.6, 1, 1.4); s.quadraticCurveTo(4.5, 3.0, 8, 1.2); s.quadraticCurveTo(10.5, -.2, 11, -2.6); s.quadraticCurveTo(8.8, -1.6, 7.6, -2.6); s.quadraticCurveTo(5.8, -1.5, 4.6, -2.4); s.quadraticCurveTo(2.6, -1.2, 1.2, -1.9); s.quadraticCurveTo(1.8, -5, 2.6, -8.5); s.quadraticCurveTo(.9, -6.5, 0, -4); s.quadraticCurveTo(-.9, -6.5, -2.6, -8.5); s.quadraticCurveTo(-1.8, -5, -1.2, -1.9); s.quadraticCurveTo(-2.6, -1.2, -4.6, -2.4); s.quadraticCurveTo(-5.8, -1.5, -7.6, -2.6); s.quadraticCurveTo(-8.8, -1.6, -11, -2.6); s.quadraticCurveTo(-10.5, -.2, -8, 1.2); s.quadraticCurveTo(-4.5, 3.0, -1, 1.4); s.quadraticCurveTo(-.9, 2.6, 0, 3.4);
      G.golge = ekle(new THREE.ShapeGeometry(s, 10).rotateX(PI / 2), new THREE.MeshBasicMaterial({ color: '#0d3a4c', transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -40 }), 4); }
    /* gökten inen ışık okları (tüy yağmuru) */
    { const g = new THREE.SphereGeometry(1, 8, 6); g.scale(.13, .80, .06); g.translate(0, .8, 0); const a = G.ok = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial({ color: '#ffffff' }), 12); for (let i = 0; i < 12; i++) a.setColorAt(i, YC[i % 7]); a.frustumCulled = false; a.count = 0; X.d.sahneGrup.add(a); }
    /* açan çiçekler */
    { const L = []; for (let i = 0; i < 5; i++) { const a = i / 5 * IKI; L.push({ g: SEKIL.top(.20, { seg: 7, x: 1, y: .35, z: 1.25 }), konum: [sin(a) * .22, .30, cos(a) * .22], donme: [-.35, a, 0], renk: '#ffffff', cizgi: 0 }); } L.push({ g: SEKIL.top(.13, { seg: 7, y: .7 }), konum: [0, .36, 0], renk: '#ffe27a', cizgi: 0 }, { g: SEKIL.boru([[0, 0, 0], [.02, .15, 0], [0, .30, 0]], .035, .03, { seg: 3, kes: 5 }), renk: '#3f9f6a', cizgi: 0 }); const g = SEKIL.birlestir(L), a = G.cicek = new THREE.InstancedMesh(g, SEKIL.malzeme({ yeni: true }), 64), r = MV.rasgele(41); X.cic = [];
      for (let i = 0; i < 64; i++) { const u = (.35 + .65 * Math.sqrt(r())) * (X.R - .5), w = i * 2.4 + r() * .6; X.cic.push({ x: sin(w) * u, z: cos(w) * u, u, s: .75 + r() * .7, y: r() * 6, k: 0 }); a.setColorAt(i, YC[i % 7].clone().lerp(new THREE.Color('#ffffff'), .25)); } a.count = 0; a.frustumCulled = false; X.d.sahneGrup.add(a); }
    /* dört küçük ada */
    { const g = SEKIL.birlestir([{ g: SEKIL.tombul([[0, -6.6], [.9, -5.4], [2.1, -3.5], [3.2, -1.8], [3.95, -.7], [4.1, -.32], [0, -.30]], MV.pc ? 30 : 20, { keskin: true }), renk: ['#5a6ad0', '#2f8f9a', '#4fd09a'], tur: 'tas' }, { g: SEKIL.tombul([[0, -.45], [4.12, -.45], [4.28, -.25], [4.22, -.04], [3.9, 0], [0, .0]], MV.pc ? 36 : 24, { keskin: true }), renk: ['#4fbf86', '#a8ec9a'], tur: 'boya' }]
        .concat([[2.6, -3.0, 1.5], [-2.9, -2.7, 1.25], [.4, -4.1, 1.9], [-1.2, 3.4, 1.1], [3.0, 2.1, .9]].map((k, i) => ({ g: SEKIL.kristal(.55 * k[2], 2.2 * k[2]), konum: [k[0], -1.2 - (i % 2) * .5, k[1]], donme: [PI + k[1] * .10, 0, k[0] * .12], renk: i % 2 ? '#6fe8d0' : '#8a9aff', tur: 'kristal' }))).concat(adaSusu()));
      X.ada = ADALAR.map((a, i) => { const G1 = SEKIL.ag(g, { kalin: 2.6, desen: ADA_D }); G1.visible = false; X.d.sahneGrup.add(G1); return { x: X.cx + a[0], z: X.cz + a[1], r: AR, g: G1, no: i, k: 0 }; }); }
    /* kılıcın ucundaki ışıma */
    G.uc = ekle(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uT, uG: { value: 0 }, uB: { value: 1 } }, vertexShader: 'varying vec2 q; uniform float uB; void main(){ q=position.xy; vec4 m=modelViewMatrix*vec4(0.,0.,0.,1.); m.xy+=position.xy*uB; m.z+=.3; gl_Position=projectionMatrix*m; }', fragmentShader: 'varying vec2 q; uniform float uT,uG;' + RENK7 + 'void main(){ float l=length(q); if(l>1.) discard; float a=atan(q.y,q.x)/6.28318+.5, i=pow(1.-l,2.2), s=pow(max(0.,1.-min(abs(q.x),abs(q.y))*9.),2.)*(1.-l); vec3 c=mix(vec3(1.,.95,.75),r7y(fract(a+uT*.4)),smoothstep(.12,.5,l)); gl_FragColor=vec4(c*(i*.85+s*.8)*uG,1.);' + SON }), 8);
  }

  /* ışık tüyünün yedi rengi: bedenin tüy boyası kopyalanır */
  const TM = []; function tuyBoya(t, no) { const a = t.grup.children[0], m = a.material; if (!m || !m.isShaderMaterial) return; if (!TM.ana) TM.ana = m; if (!TM[no]) { const y = TM.ana.clone(), c = YC[no]; y.uniforms = Object.assign({}, TM.ana.uniforms, { uRk: { value: c } }); y.fragmentShader = 'uniform vec3 uRk;\n' + TM.ana.fragmentShader.replace('gl_FragColor=vec4(c,1.);', 'float pl=dot(c,vec3(.34,.42,.24)); c=mix(uRk*(.50+.85*pl),vec3(1.,.99,.92),smoothstep(.72,1.05,pl)*.65); gl_FragColor=vec4(c,1.);'); y.userData.ortak = 1; TM[no] = y; } a.material = TM[no]; }
  function sonSu(q) { if (q.su && q.su.bitir) q.su.bitir(); if (q.is) q.is.bitir(true); q.su = q.is = null; }
  function tuyBirak(q) { if (TM.ana) q.t.grup.children[0].material = TM.ana; if (q.t.durum !== 'bitti') q.t.birak(); sonSu(q); const i = X.T.indexOf(q); if (i >= 0) X.T.splice(i, 1); }

  /* ---------- dünya yüzeyi (2. evre) ---------- */
  function sar(ac) {
    const D = window.DUNYA; if (!D) return; if (!ac) { if (X.eski) { Object.assign(D, X.eski); X.eski = null; } X.d.serbestAlan = false; return; } if (X.eski) return; const e = X.eski = { y: D.y, it: D.it, mesafe: D.mesafe, gorus: D.gorus, yol: D.yol }, yk = { x: 0, z: 0 }, x = X; x.d.serbestAlan = true;
    const uzak = (a, b) => hyp(a - x.cx, b - x.cz) > 34, hangi = (a, b) => { let en = 1e9, s = null; for (const q of x.ada) { const u = hyp(a - q.x, b - q.z) - q.r; if (u < en) { en = u; s = q; } } if (x.batik < .97 && !(en < 0)) { const u = hyp(a - x.cx, b - x.cz) - x.R; if (u < en) { en = u; s = x.orta; } } return s; };
    D.y = (a, b) => { if (uzak(a, b)) return e.y(a, b); for (const q of x.ada) if (hyp(a - q.x, b - q.z) < q.r + .25) return x.y0 + AY; return hyp(a - x.cx, b - x.cz) < x.R ? max(x.y0, x.bulY - .1) : x.y0 + .3; };
    D.it = (o, r) => { if (uzak(o.x, o.z)) return e.it(o, r); const q = hangi(o.x, o.z); if (!q) return false; const dx = o.x - q.x, dz = o.z - q.z, u = hyp(dx, dz), m = q.r - (r || .38); if (u <= m) return false; o.x = q.x + dx / u * m; o.z = q.z + dz / u * m; return true; };
    D.mesafe = (a, b) => { const q = hangi(a, b); return q ? q.r - hyp(a - q.x, b - q.z) : 9; }; D.gorus = () => true; D.yol = function (a, b, c, d) { if (typeof a === 'object') return [{ x: b.x, z: b.z }]; yk.x = c; yk.z = d; return yk; };
  }

  /* ---------- Anka'nın yeri: hedefe yayla süzülür ---------- */
  function poz(ad, sn) { if (X.pozAd === ad && !sn) return; X.pozAd = ad; X.h.poz(ad, sn); }
  function yer(x, y, z, hz) { const b = X.bh; b.x = x; b.y = X.y0 + y; b.z = z; X.bhz = hz || 2.2; }
  const DY = -18.2; function suz(hz) { const a = X.A || X.orta, gn = kis((O().z - a.z) * .22, 0, 1.4); X.uzanH = kis((O().z - a.z - 1) * .6 + (X.A || X.gokH ? 0 : 1), 0, 3.6);   // Feza güneydeyse baş biraz daha eğilir: yüz çubuğun altında kalmasın
    if (X.gokH) yer(X.cx + sin(X.t * .45) * .8, DY + .35 * sin(X.t * .9) - gn + X.yuzD, X.cz - X.R - 2.4, hz || 1.6); else yer(a.x + sin(X.t * .5) * .9, -7.4 + (a === X.orta ? 0 : AY + .5) + .3 * sin(X.t) - gn + X.yuzD, a.z - a.r - (a === X.orta ? 2.8 : 1.5), hz || 1.9); }
  /* yüz ekranda hep çubuğun altında kalsın: başın ekrandaki yeri ölçülür, Anka ona göre alçalır ya da yükselir */
  function yuzAyar(d, dt) { if (!KAMERA.ekran || X.birakti || !(X.hal === 'topla' && /gez|uyari|saldiri|acik/.test(d.durum) && !(d.s && d.s.ad === 'suzulus') || X.kc && X.kc.dog && X.kc.t - X.kc.dog > 1.9 || d.durum === 'gelis' && d.p > .8)) return; const n = X.h.nokta('bas', X.v1), y = KAMERA.ekran(n.x, n.y, n.z).y / MV.boy, h = MV.boy > MV.en ? .25 : .205; const tb = n.y - X.y0 - (X.A ? AY : 0) - (X.gokH ? 2.6 : 1.7);   // tb: baş adanın kenarının ardına gizlenmesin
    X.yuzD = kis(X.yuzD + (tb < 0 ? min(.25, -tb * .3) : max(-tb * .5, kis(y - h, -.25, .25))) * 22 * dt, -11, 5); }
  function don(k) { const a = X.A || X.orta, o = O(); return kis(Math.atan2(o.x - X.b.x, max(3, o.z - X.b.z)), -.5, .5) * (k === undefined ? .6 : k); }

  /* ---------- tüyler ---------- */
  function tuyAt(x, z, o) { o = o || {}; const no = X.renkNo++ % 7, t = ANKA.tuy(); X.d.sahneGrup.add(t.grup); t.dus(x, z, o.sn || 1.5, o.yuk || 8.5, SAVAS.yerY(x, z)); tuyBoya(t, no); const q = { t, x, z, no, yas: 0, kal: o.kal === undefined ? 6 : o.kal, su: null, al: false }; X.T.push(q); ses('tuy', { guc: .5, ara: .1 }); return q; }
  function tuyYer(a) { const o = O(), d = X.d; let bx = a.x, bz = a.z, bp = -1; const en = a === X.orta ? 3.0 : 2.0; for (let i = 0; i < 14; i++) { const w = d.rnd() * IKI, u = (.15 + .85 * Math.sqrt(d.rnd())) * (a.r - 1.5), x = a.x + sin(w) * u, z = a.z + cos(w) * u, f = hyp(x - o.x, z - o.z); let p = f < en ? f - 9 : -abs(f - en - 1.3); X.T.forEach(q => { if (hyp(q.x - x, q.z - z) < 2.2) p -= 6; }); if (bp === -1 || p > bp) { bp = p; bx = x; bz = z; } } P.x = bx; P.z = bz; return P; }
  const elde = () => X.T.reduce((n, q) => n + (q.al || !q.sus ? 1 : 0), 0);
  function tuyAdim(dt) {
    const o = O(); for (let i = X.T.length - 1; i >= 0; i--) { const q = X.T[i], t = q.t; t.guncelle(dt, X.t); if (q.al) { if (t.durum === 'bitti') tuyBirak(q); continue; }
      if (q.sus) { q.sus += dt; t.grup.position.y += dt * 5 * q.sus; t.grup.scale.setScalar(max(.01, 1 - q.sus)); if (q.sus > 1.8) tuyBirak(q); continue; }
      if (t.durum !== 'yerde') continue; if (!q.yas) { ses('nota', { nota: q.no, guc: .5 }); ef('halka', nk(q.x, SAVAS.yerY(q.x, q.z) + .1, q.z), { boy: 1.5, yatik: true, renk: YEDI[q.no] }); if (X.ilkIsik) { X.ilkIsik = false; cicekAc(q.x - X.cx, q.z - X.cz, 3.4); } t.grup.scale.setScalar(1.3); q.is = isr({ tur: 'halka', x: q.x, z: q.z, r: 1.15, en: .3, anlam: 'git' }); q.su = ef('isikSut', nk(q.x, SAVAS.yerY(q.x, q.z), q.z), YEDI[q.no], { boy: 3.4, en: .62, sure: 30 }) || null; }
      q.yas += dt; const u = hyp(q.x - o.x, q.z - o.z);
      if (X.yar && u > 1.9 && u < 9) { const k = (X.yar > 1 ? 1.3 : .8) * dt / u; q.x += (o.x - q.x) * k; q.z += (o.z - q.z) * k; t.grup.position.x = q.x; t.grup.position.z = q.z; if (q.su) { q.su.x = q.x; q.su.z = q.z; } if (q.is) { q.is.x = q.x; q.is.z = q.z; } }
      if (u < 1.35 && !/dusuk/.test(o.durum)) topla(q); else if (q.kal && q.yas > q.kal + (X.yar ? 4 : 0) + (X.topSay ? 0 : 20)) { q.sus = .01; sonSu(q); } }
  }
  function topla(q) {
    if (X.renk >= X.yeter || X.dolu) return; q.al = true; sonSu(q); X.renk++; X.topSay++; const o = O(), n = X.renk; q.t.topla(X.elde, .42); ses('nota', { nota: n + 1, guc: .9 }); ses('para', { guc: .5, hiz: .9 + n * .08 }); ef('kivilcim', nk(q.x, o.y + .8, q.z), { boy: .9, n: 9, renk: YEDI[q.no] }); ef('halka', nk(o.x, o.y + .12, o.z), { boy: 1.9, yatik: true, renk: YEDI[(n - 1) % 7] }); X.gulT = 1.0; X.h.kk.yuz.hal('mutlu');
  }
  function tuyTemiz(hepsi) { for (let i = X.T.length - 1; i >= 0; i--) if (hepsi || !X.T[i].al) { const q = X.T[i]; if (hepsi) tuyBirak(q); else if (!q.sus) { q.sus = .01; sonSu(q); } } }

  /* ---------- çiçekler, dalga ---------- */
  function cicekAc(x, z, r) { X.cicB = { x, z, r: 0, son: r }; }
  function cicekAdim(dt) { const b = X.cicB, a = X.g.cicek; if (b) { b.r += dt * 9; if (b.r > b.son + 1) X.cicB = null; } let n = 0, oyna = false; const e = X.e4; for (const c of X.cic) { if (b && !c.h) { const u = hyp(c.x - b.x, c.z - b.z); if (u < b.r && u < b.son) c.h = 1; } if (!c.h) continue; if (c.k < 1) { c.k = min(1, c.k + dt * 1.8); oyna = true; } const k = c.k, s = c.s * (k < .7 ? k / .7 * 1.2 : 1.2 - .2 * (k - .7) / .3) * (1 - .98 * yum(.25, .7, X.batik)); e.m.compose(e.p.set(X.cx + c.x, X.y0 + .02, X.cz + c.z), e.q.setFromAxisAngle(e.y, c.y), e.s.setScalar(max(.001, s))); a.setMatrixAt(n, e.m); a.setColorAt(n, c.renk || (c.renk = YC[n % 7].clone().lerp(new THREE.Color('#ffffff'), .25))); n++; } a.count = n; if (n && (oyna || X.batik > 0)) { a.instanceMatrix.needsUpdate = true; a.instanceColor.needsUpdate = true; } }
  function dalgaAt(x, z, o) { X.dl = Object.assign({ t: 0, hiz: 9, son: 30, en: 3, bos: 0, yon: 0, guc: 1 }, o); X.g.dalga.position.set(x, X.y0 + .10 + (o && o.yuk || 0), z); }
  function dalgaAdim(dt) { const s = X.dl, a = X.g.dalga; if (!s) { a.visible = false; return; } s.t += dt; const r = s.t * s.hiz, u = a.material.uniforms; u.uR.value = r; u.uW.value = min(s.en, r); u.uBos.value = s.bos; u.uYon.value = s.yon; u.uG.value = s.guc * (1 - yum(s.son * .7, s.son, r)); a.visible = true; if (r >= s.son) X.dl = null; }

  /* ---------- tüy yağmuru: yıldız, sarmal, dalga desenleri ---------- */
  function yagKoy(x, z, gec, sn, r) { const a = X.A || X.orta, dx = x - a.x, dz = z - a.z, u = hyp(dx, dz), m = a.r - .7; if (u > m) { x = a.x + dx / u * m; z = a.z + dz / u * m; } X.Y.push({ x, z, t: -gec, sn, r, is: null }); }
  function yagmur(d) {
    const o = O(), ek = X.yar ? .2 : 0, zr = ZR(), sn = (zr ? .92 : d.evre === 1 ? 1.35 : 1.2) + ek, tur = X.yagNo++ % 3, a0 = d.rnd() * IKI, dar = !!X.A, r = dar ? .95 : 1.1; const ara = zr ? .12 : .16;
    if (dar) { for (let i = 0; i < (zr ? 5 : 4); i++) { const a = a0 + i * PI / 2; yagKoy(i % 4 ? o.x + sin(a) * 2.3 : o.x, i % 4 ? o.z + cos(a) * 2.3 : o.z, i * .22, sn, r); } }
    else if (tur === 0) { yagKoy(o.x, o.z, 0, sn, r); for (let i = 0; i < 5; i++) { const a = a0 + i / 5 * IKI; yagKoy(o.x + sin(a) * 2.9, o.z + cos(a) * 2.9, .25 + i * ara, sn, r); } }
    else if (tur === 1) for (let i = 0; i < 7; i++) { const a = a0 + i * 1.15, u = .2 + i * .72; yagKoy(o.x + sin(a) * u, o.z + cos(a) * u, i * ara, sn, r); }
    else { const s = o.x > X.cx ? -1 : 1; for (let i = 0; i < 6; i++) yagKoy(o.x + s * (i - 1) * 2.35, o.z + sin(i * 1.3) * 1.5, i * ara, sn, r); }
  }
  function yagAdim(dt) {
    const a = X.g.ok, e = X.e4, o = O(); let n = 0; for (let i = X.Y.length - 1; i >= 0; i--) { const s = X.Y[i]; s.t += dt; if (s.t >= 0 && !s.is) { s.is = isr({ tur: 'daire', x: s.x, z: s.z, r: s.r, anlam: 'kac', sure: s.sn, dolar: true }) || {}; } const k = (s.t - s.sn + .34) / .34;
      if (k > 0 && k < 1 && n < 12) { const y = SAVAS.yerY(s.x, s.z); e.m.compose(e.p.set(s.x + (1 - k) * 1.2, y + 9 * (1 - k), s.z - (1 - k) * 1.5), e.q.setFromEuler(e.e.set(-.2, i, .13)), e.s.setScalar(1.25)); a.setMatrixAt(n++, e.m); }
      if (s.t >= s.sn) { X.Y.splice(i, 1); const y = SAVAS.yerY(s.x, s.z), c = YEDI[i % 7]; ef('patla', nk(s.x, y + .25, s.z), { tur: 'isik', boy: .85, renk: c, n: 7 }); ses('nota', { nota: i, guc: .35, ara: .05 }); if (hyp(s.x - o.x, s.z - o.z) < s.r + .12) if (s.hafif) { o.geri && o.geri(o.x > (X.A || X.orta).x ? -PI / 2 : PI / 2, 5); ef('sisCoz', nk(o.x, o.y + .8, o.z), { boy: .8 }); ses('duste', { guc: .6 }); } else canYak(Math.atan2(o.x - s.x, o.z - s.z), 3); } }
    a.count = n; if (n) a.instanceMatrix.needsUpdate = true;
  }
  /* değen ışık acıtmaz, sis tozu dağıtır */
  function canYak(yon, it) { const o = O(); if (o.vurul({ guc: 1, itme: it / 8, yon, kaynak: X.d })) ef('sisCoz', nk(o.x, o.y + .8, o.z), { boy: .8 }); }
  function isTemiz() { X.Y.forEach(s => s.is && s.is.bitir && s.is.bitir(true)); X.Y.length = 0; X.IS.forEach(i => i && i.bitir && i.bitir(true)); X.IS.length = 0; X.g.serit.visible = false; X.g.golge.visible = false; X.guv = null; X.kuy = null; }
  const topluyor = () => X.hal === 'topla' && X.topSay > 0 && !X.dolu;

  const YAGMUR = { ad: 'yagmur', menzil: [0, 99], get uyari() { return .55 * uyK(); }, sure: 1.9, acik: .3, bekle: 3, agirlik: 1.2, don: 0, get ara() { return [0, 2.0, 1.9, 1.5][X.d.evre]; }, kosul: () => topluyor() && (!X.A || !X.kapi), basla() { poz('hazir1'); ses('kanat', { guc: .7 }); ses('s_anka', { guc: .5, hiz: 1.15 }); }, uyar() { suz(); }, yap(d, p) { if (d.ilk) { poz('vur1', 1.1); yagmur(d); } suz(); }, bitir() { poz('normal'); } };
  /* kuyruk çemberi: bir dilim hep açık, orada altın halka */
  const KUYRUK = { ad: 'kuyruk', menzil: [0, 99], get uyari() { return (2.1 + (X.yar ? .2 : 0)) * uyK(); }, sure: 1.25, acik: .5, bekle: 7, don: 0, get ara() { return X.d.evre === 3 ? 1.4 : 2.4; }, agirlik: 1.5, kosul: d => topluyor() && d.evre === 1 && X.topSay > 2,
    basla(d) { const o = O(), u = hyp(o.x - X.cx, o.z - X.cz), a = u > 1 ? Math.atan2(o.x - X.cx, o.z - X.cz) : d.rnd() * IKI, y = a + (d.rnd() < .5 ? 1 : -1) * (u > 1 ? 1.1 : 0), B = X.yar ? 1.9 : 1.6; X.guv = { yon: y, bos: B, x: X.cx + sin(y) * 4.6, z: X.cz + cos(y) * 4.6 }; const sn = d.uyariSn; X.IS.push(isr({ tur: 'yay', x: X.cx, z: X.cz, r: X.R - .1, yon: y + PI, aci: IKI - B, anlam: 'kac', sure: sn, dolar: true }), isr({ tur: 'halka', x: X.guv.x, z: X.guv.z, r: 1.45, anlam: 'git' })); poz('hazir3'); ses('kanat', { guc: .8, hiz: .8 }); ses('s_anka', { guc: .6 }); },
    uyar() { suz(); }, yap(d, p) { const g = X.guv; suz(); if (!g) return; if (d.ilk) { poz('vur3', 1.2); dalgaAt(X.cx, X.cz, { hiz: 8.6, son: 10.5, en: 2.2, bos: g.bos, yon: g.yon }); X.kuyV = false; ses('ruzgar', { guc: .9 }); ses('gokkusagi', { guc: .7 }); } const o = O(), u = hyp(o.x - X.cx, o.z - X.cz), r = p * 1.25 * 8.6; if (!X.kuyV && r > u && r < u + 2.4 && u > .7) { X.kuyV = true; const a = abs(SAVAS.sar(Math.atan2(o.x - X.cx, o.z - X.cz) - g.yon)); if (a > g.bos / 2 + .06) canYak(Math.atan2(o.x - X.cx, o.z - X.cz), 5); else { ef('kivilcim', nk(o.x, o.y + 1.4, o.z), { boy: .8, n: 8 }); d.basardi(); } } },
    bitir() { X.IS.forEach(i => i && i.bitir && i.bitir()); X.IS.length = 0; X.guv = null; poz('normal'); } };
  /* süzülüş: Anka göğe çıkar, kocaman gölgesi alanı geçer */
  const SUZ = { ad: 'suzulus', menzil: [0, 99], get uyari() { return (1.75 + (X.yar ? .2 : 0)) * uyK(); }, sure: 1.0, acik: .6, bekle: 5, don: 0, ara: 2.4, agirlik: 1.4, kosul: d => topluyor() && d.evre === 2 && X.A && O().durum !== 'tasin',
    basla(d) { const o = O(), a = X.A; X.sz = { s: a.x > X.cx ? -1 : 1, x: a.x, z: kis(o.z, a.z - 2.4, a.z + 2.4), en: 3.5, vur: false }; X.IS.push(isr({ tur: 'cizgi', x: a.x - X.sz.s * 10, z: X.sz.z, yon: X.sz.s * PI / 2, boy: 20, en: X.sz.en, anlam: 'kac', sure: d.uyariSn, dolar: true })); poz('ucus'); ses('kanat', { guc: 1 }); ses('s_anka', { guc: .8 }); },
    uyar(d, p) { const a = X.A || X.orta, e = p * p; yer(X.sz.x - X.sz.s * 7 * e, -2 + 13 * e, a.z - a.r - 3 - 9 * e, 3); },
    yap(d, p) { const s = X.sz, g = X.g.golge, o = O(), x = s.x + s.s * (-17 + 34 * p); if (d.ilk) { ses('ruzgar', { guc: 1 }); ses('kanat', { guc: 1, hiz: .8 }); } g.visible = true; g.position.set(x, X.y0 + AY + .06, s.z); g.rotation.y = s.s * PI / 2; g.material.opacity = .34 * min(1, p * 6) * min(1, (1 - p) * 6); yer(s.x + s.s * 9, 12, (X.A || X.orta).z - 16, 5);
      for (let j = -1; j < 2; j++) ef('iz', 'ankaS' + j, nk(x + s.s * (1.5 - abs(j)), X.y0 + AY + .5, s.z + j * 1.35), SUZIZ[j + 1]); if (!s.vur && abs(o.x - x) < 1.6 && o.durum !== 'tasin') { s.vur = true; if (abs(o.z - s.z) < s.en / 2 + .15) canYak(s.s * PI / 2, 4); else d.basardi(); } },
    acikta() { X.g.golge.visible = false; suz(2.6); }, bitir() { X.g.golge.visible = false; X.IS.forEach(i => i && i.bitir && i.bitir(true)); X.IS.length = 0; poz('normal'); } };
  const SUZIZ = [0, 1, 2].map(i => ({ renk: YEDI[i * 2 + 1], boy: .16, sure: .45, tur: 'gokkusagi', piril: 1 }));
  /* renk şeritleri: yedi renk sırayla yanar; yanan şeride adım atan güvendedir */
  const s_W = yeni => !yeni && X.sr ? X.sr.W : ZR() ? .95 : 1.35 + (X.yar ? .25 : 0);
  const SERIT = { ad: 'serit', menzil: [0, 99], get uyari() { return .5 * uyK(); }, sure: 4.9, acik: .3, bekle: 1.5, don: 0, ara: 1.5, agirlik: 1.6, kosul: d => topluyor() && d.evre === 3,
    basla() { poz('hazir1'); ses('s_anka', { guc: .8 }); }, uyar() { suz(); },
    yap(d, p, dt) { suz(); const o = O(), a = X.g.serit, e = X.e4, G = 2 * X.R / 7, W = s_W(), AR1 = X.sr && !d.ilk ? X.sr.ar : ZR() ? .38 : .50; if (d.ilk) { poz('vur1', 1.1); X.sr = { t: 0, dik: X.srNo++ % 2 === 1, ters: d.rnd() < .5 ? 1 : -1, is: [], v: [], W: s_W(true), ar: AR1 }; a.visible = true; ses('gokkusagi', { guc: .6 }); } const s = X.sr; if (!s) return; s.t += dt;
      for (let i = 0; i < 7; i++) { const q = (i - 3) * G * s.ters, boy = 2 * Math.sqrt(max(1, X.R * X.R - q * q)) + 1.6, t = s.t - i * AR1, x = X.cx + (s.dik ? 0 : q), z = X.cz + (s.dik ? q : 0); if (t >= 0 && !s.is[i]) { s.is[i] = isr({ tur: 'cizgi', x: s.dik ? x - boy / 2 : x, z: s.dik ? z : z - boy / 2, yon: s.dik ? PI / 2 : 0, boy, en: G - .15, anlam: 'kac', sure: W, dolar: true }); X.IS.push(s.is[i]); }
        const h = t < 0 ? 0 : t < W ? .25 + .7 * t / W : t < W + .5 ? 1 + (t - W) / .5 : 0; X.serA.setXY(i, i, h); e.m.compose(e.p.set(x, X.y0 + .09, z), e.q.setFromAxisAngle(e.y, s.dik ? PI / 2 : 0), e.s.set(G, 1, boy)); a.setMatrixAt(i, e.m);
        if (t >= W && !s.v[i]) { s.v[i] = 1; ses('nota', { nota: i + 1, guc: .8 }); for (let j = -2; j < 3; j++) ef('kivilcim', nk(s.dik ? x + j * boy * .2 : x, X.y0 + .5, s.dik ? z : z + j * boy * .2), { boy: .7, n: 4, renk: YEDI[i] }); if (abs((s.dik ? o.z - z : o.x - x)) < G / 2 - .1) canYak(s.dik ? (o.z > z ? 0 : PI) : (o.x > x ? PI / 2 : -PI / 2), 2); } }
      X.serA.needsUpdate = true; a.instanceMatrix.needsUpdate = true; if (d.p > .3 && X.pozAd === 'vur1') poz('normal'); },
    bitir() { X.g.serit.visible = false; X.IS.forEach(i => i && i.bitir && i.bitir(true)); X.IS.length = 0; X.sr = null; poz('normal'); } };

  /* ---------- altın halka: adadan adaya ---------- */
  function kapiKur(no) {
    kapiSil(); const a = X.A || X.orta, b = X.ada[no], yn = Math.atan2(b.x - a.x, b.z - a.z), u = hyp(b.x - a.x, b.z - a.z), k = X.kapi = { x: a.x + sin(yn) * (a.r - 1.5), z: a.z + cos(yn) * (a.r - 1.5), no, yn, t: 0, bek: 0, hx: b.x - sin(yn) * 1.4, hz: b.z - cos(yn) * 1.4 }; b.g.visible = true;
    k.is = isr({ tur: 'halka', x: k.x, z: k.z, r: 1.6, en: .4, anlam: 'git' }); k.su = ef('isikSut', nk(k.x, SAVAS.yerY(k.x, k.z), k.z), '#ffd84a', { boy: 4.2, en: .8, sure: 60 }); k.yay = 3.4 + u * .10; k.sn = kis(.75 + u * .035, 1, 1.6); ses('kapi', { guc: .5, hiz: 1.3 }); ses('sihir', { guc: .6 });
    const Yl = window.YOLDAS && YOLDAS.simdi; if (Yl && Yl.ad === 'baba' && YOLDAS.hoppa) k.hop = YOLDAS.hoppa({ x: k.x, z: k.z, r: 1.5, hx: k.hx, hz: k.hz, yay: k.yay, kosul: () => X && X.kapi === k && !k.gitti, varinca: () => { if (X && X.kapi === k) vardi(k); } });
  }
  function kapiSil() { const k = X.kapi; if (!k) return; X.kapi = null; if (k.is) k.is.bitir(true); if (k.su && k.su.bitir) k.su.bitir(); if (k.hop) k.hop.kaldir(); if (k.el) k.el.bitir(); }
  function atla(k) { const o = O(); if (k.gitti) return; k.gitti = true; o.kilitle(false); o.tasi({ x: k.hx, z: k.hz, yay: k.yay, sn: k.sn, bitince: () => { if (X && X.kapi === k) vardi(k); } }); ses('zipla', { guc: .9 }); ses('ruzgar', { guc: .6 }); ef('halka', nk(o.x, o.y + .1, o.z), { boy: 2.6, yatik: true, renk: '#ffe27a' }); }
  function kapiAdim(dt) {
    const k = X.kapi, o = O(); if (!k) return; k.t += dt; if (o.durum === 'tasin') { X.havaT = .2; ef('iz', 'ankaH', nk(o.x, o.y + .7, o.z), HIZ_IZ); return; } const u = hyp(o.x - k.x, o.z - k.z);
    if (u < 1.6 && o.durum !== 'dusuk') { k.bek += dt; if (k.bek > (k.hop ? 2.4 : .12)) atla(k); } else if (o.durum !== 'sahne') k.bek = 0; if (k.is) k.is.r = 1.55 + .12 * sin(X.t * 5);
    if (!X.A && X.batik > .96 && o.durum === 'serbest') { k.sus = (k.sus || 0) + dt; if (k.sus > 2.5) atla(k); }                    // merkez batınca bulut onu kaldırır: düşme yok
    if (k.t > 6 && !k.el && window.ISARET) { k.el = ISARET.el(o.x, o.z, { tur: 'yuru', hedef: { x: k.x, z: k.z }, boy: .8 }); }
  }
  const HIZ_IZ = { renk: '#ffd84a', boy: .34, sure: .6, tur: 'gokkusagi', piril: 1.5 };
  function vardi(k) { const no = k.no, o = O(); kapiSil(); X.A = X.ada[no]; X.batH = 1; X.adaSay++; ses('vurAgir', { guc: .5 }); ef('halka', nk(o.x, o.y + .1, o.z), { boy: 2.8, yatik: true, renk: '#fff0b0' }); const n = X.ilkTur ? [2, 1, 2, 1][(X.adaSay - 1) % 4] : 1; X.adaTuy = min(n, X.yeter - X.renk); X.tuyT = .15; X.d.bekle(1.6); }

  /* ---------- toplama → dolu kılıç → zayıf an ---------- */
  const YETER = [0, 4, 6, 4], sondur = () => { if (window.ARAYUZ && ARAYUZ.parlat) ARAYUZ.parlat('kilic', false); };
  function turBas(ilk) { sondur(); X.hal = 'topla'; X.renk = 0; X.dolu = false; X.yayBek = false; X.ilkTur = ilk; X.tabanY = ilk ? YETER[X.d.evre] + (ZR() ? 1 : 0) : X.d.evre === 3 ? 7 : ZR() ? 5 : 3; X.tuyT = ilk ? .5 : 1.2; X.adaTuy = 0; X.d.r = 1.9; X.d.dokunulmaz = false; X.d.x = X.cx; X.d.z = X.cz - X.R - 6; poz('normal'); }
  function toplaAdim(d, dt) {
    const o = O(); X.yeter = max(3, X.tabanY - (X.yar > 1 ? 2 : 0)); durtAdim(d, dt);
    if (X.hal === 'topla') {
      suzulBos(d); const ucan = X.T.some(q => q.al); if (X.renk >= X.yeter && !ucan) return dolduBas(d);
      X.tuyT -= dt; const el = elde(), eksik = X.yeter - X.renk - X.T.reduce((n, q) => n + (!q.al && !q.sus ? 1 : 0), 0);
      if (d.evre === 2) { if (X.A && !X.kapi && o.durum !== 'tasin') { if (X.adaTuy > 0 && X.tuyT <= 0 && eksik > 0) { const y = tuyYer(X.A); tuyAt(y.x, y.z, { kal: 0, sn: 1.2 }); X.adaTuy--; X.tuyT = .5; } else if ((X.adaTuy <= 0 || eksik <= 0) && !el && !ucan && X.renk < X.yeter) kapiKur((X.A.no + X.donus + 4) % 4); } kapiAdim(dt); }
      else if (X.tuyT <= 0 && eksik > 0 && el < (X.topSay ? 2 : 1)) { const y = tuyYer(X.orta); if (!X.topSay && d.evre === 1) { const a = Math.atan2(X.cx - o.x, X.cz - .5 - o.z); y.x = o.x + sin(a) * 3.4; y.z = o.z + cos(a) * 3.4; } const q = tuyAt(y.x, y.z, { kal: (d.evre === 3 ? 9 : 6.5) - (ZR() ? 2.5 : 0) }); X.tuyT = d.evre === 3 ? 1.5 : 1.9; if (!X.topSay && d.evre === 1 && !X.dersV) { X.dersV = true; d.ders('ders', { sn: 9, el: { x: q.x, z: q.z }, ok: () => X && X.topSay > 0 }); } }
    } else if (X.hal === 'in') {
      X.halT += dt; if (d.durum !== 'gez') { if (d.s) d.acil(.01); } else d.bekle(9); if (d.durum === 'gez') poz(d.evre === 3 ? 'normal' : 'sersem'); zayifYer(4); if (X.halT > 1.15 && d.durum === 'gez') { X.hal = 'zayif'; const a = X.A || X.orta, b = d.evre === 3; d.x = a.x; d.z = a.z - a.r + (b ? 2.6 : a === X.orta ? 2.3 : 1.5); d.r = b ? 2.6 : 1.7; d.boy = b ? 12 : 7; d.zayif(b ? 40 : 6.2 + (X.yar ? 1.2 : 0)); X.yayBek = true; if (b && X.son3) d.soyle('anka_son', { oncelik: 2 }); else if (X.zSoz++ < 2) d.soyle('anka_zayif', { oncelik: 1 }); if (window.ARAYUZ && ARAYUZ.parlat) ARAYUZ.parlat('kilic', b ? 40 : 6); }
    } else if (X.hal === 'zayif') {
      if (d.durum !== 'zayif') { X.g.kemer.material.uniforms.uD.value = 0; ses('kanat', { guc: .8 }); d.bekle(2.2); return turBas(false); } zayifYer(5); if (d.evre === 3 && !X.yay) { if (X.yayBek) d.t = min(d.t, 7); else if (!X.son3) { X.son3 = true; d.zayifSn = d.t + .9; } }
      const T = window.GIRDI && GIRDI.tus && GIRDI.tus.kilic; if (X.yayBek && T && T.basili && /serbest|vurus/.test(o.durum)) yayAt();
    }
  }
  function suzulBos(d) { if (d.durum === 'gez') suz(); }
  function dolduBas(d) { X.hal = 'in'; X.halT = 0; X.dolu = true; d.evreT = max(d.evreT, 15); tuyTemiz(false); isTemiz(); kapiSil(); const o = O(); ses('gokkusagi', { guc: 1 }); ses('kilicBuyu', { guc: .8 }); ef('halka', nk(o.x, o.y + .15, o.z), { boy: 3, yatik: true, renk: '#fff0b0', sure: .6 }); ef('isima', nk(o.x, o.y + 1.4, o.z), { boy: 2.2, sure: .6 }); poz(d.evre === 3 ? 'normal' : 'sersem'); }
  /* kıpırdamayan çocuk: ayağının altında yavaş dolan yumuşak bir halka, sonra tek ışık tüyü iner. Bir adım atan kurtulur; ilki yalnız iter */
  function durtAdim(d, dt) {
    const o = O(), Q = X.dr; if (Q.el && (Q.elT -= dt) <= 0) { Q.el.bitir(); Q.el = null; } if (hyp(o.x - Q.x, o.z - Q.z) > .7) { Q.x = o.x; Q.z = o.z; Q.t = 0; if (Q.el) { Q.el.bitir(); Q.el = null; } } const son = X.hal === 'zayif' && d.evre === 3 && d.t > 6; if (!(X.hal === 'topla' && d.durum === 'gez' || son) || X.kc || !/serbest|vurus/.test(o.durum) || X.A && X.kapi && X.kapi.gitti) { Q.t = min(Q.t, 3.6); return; }
    if ((Q.t += dt) < (Q.n ? 6.5 : 5)) return; Q.t = 0; Q.n++; yagKoy(o.x, o.z, 0, 2.0, 1.15); X.Y[X.Y.length - 1].hafif = Q.n === 1; ses('uyari', { guc: .4 }); if (X.pozAd === 'normal') X.h.kk.yuz.hal('mutlu');
    const k = X.kapi || X.T.find(q => !q.al && !q.sus && q.t.durum === 'yerde'); if (k && !son && window.ISARET && ISARET.el) { if (Q.el) Q.el.bitir(); Q.el = ISARET.el(o.x, o.z, { tur: 'yuru', hedef: { x: k.x, z: k.z }, boy: .8 }); Q.elT = 3.2; }
  }
  function zayifYer(hz) { const a = X.A || X.orta; if (X.gokH) yer(a.x, -18.9, a.z - a.r - 1.0, hz); else yer(a.x, a === X.orta ? -4.0 : -4.0 + AY, a.z - a.r + (a === X.orta ? .1 : -.5), hz); }
  /* ışığı geri ver: yay Feza'dan Anka'ya uçar */
  function yayAt() { const o = O(), d = X.d; X.yayBek = false; X.dolu = false; const n = X.h.nokta(d.evre === 3 ? 'bas' : 'bas', X.v1), yn = Math.atan2(d.x - o.x, d.z - o.z); X.yay = { t: 0, sn: d.evre === 3 ? .55 : .34, x0: o.x, y0: o.y + .9, z0: o.z, x: n.x, y: n.y - .4, z: n.z + (d.evre === 3 ? 1.6 : .8), yn, b: d.evre === 3 ? 9 : 3.2 }; o.yon = yn; ses('gokkusagi', { guc: 1, hiz: 1.15 }); ses('savur', { guc: 1, hiz: .7 }); if (KAMERA.it) KAMERA.it(4, .15); ef('halka', nk(o.x, o.y + .2, o.z), { boy: 3.6, yatik: true, renk: '#fff3c4' }); }
  function yayAdim(dt) {
    const s = X.yay, a = X.g.yay; if (!s) { a.visible = false; return; } s.t += dt; const k = min(1, s.t / s.sn), e = k * (.6 + .4 * k), x = kar(s.x0, s.x, e), y = kar(s.y0, s.y, e) + sin(PI * e) * 1.2, z = kar(s.z0, s.z, e), b = s.b * (.35 + .65 * k); a.visible = true; a.position.set(x, y, z); a.rotation.set(-.35, s.yn, 0, 'YXZ'); a.scale.set(b, b, b); ef('iz', 'ankaY', nk(x, y, z), YAY_IZ); for (let i = 0; i < 2; i++) ef('kivilcim', nk(x + (X.d.rnd() - .5) * b * 1.4, y, z), { boy: .6, n: 2, renk: YEDI[Math.floor(X.d.rnd() * 7)] });
    if (k >= 1) { X.yay = null; a.visible = false; const d = X.d; ef('gokkusagi', nk(s.x, s.y, s.z), { boy: d.evre === 3 ? 9 : 4.5, sure: .9 }); ef('patla', nk(s.x, s.y, s.z), { tur: 'isik', boy: d.evre === 3 ? 3.4 : 1.8, n: 18, renk: '#fff0b0' }); ses('dev_zayif', { guc: .7 }); if (KAMERA.it) KAMERA.it(6, .18); if (d.durum === 'zayif') { X.vurAnka = true; d.vurul({ guc: 1, yon: s.yn, itme: 0, sersem: 0, agir: true, zincir: 3, kaynak: O(), zayif: true }); X.vurAnka = false; d.ezik = .6; } }
  }
  const YAY_IZ = { renk: '#ffe27a', boy: .55, sure: .55, tur: 'gokkusagi', piril: 2 };

  /* ---------- geçişler ---------- */
  const GEC1 = { sure: 2.4, f(d, p, dt) { if (!X.gc) { X.gc = 1; sondur(); tuyTemiz(true); isTemiz(); poz('ucus'); X.batik = max(X.batik, .001); X.ada.forEach(a => { a.g.visible = true; }); sar(true); ses('ruzgar', { guc: .8 }); ses('s_anka', { guc: 1 }); sisAz(.62); } yer(X.cx, 2.2 * p - 2, X.cz - X.R - 4, 2.5); } };
  const GEC2 = { sure: 99, f(d, p, dt) {
    const o = O(); let k = X.kc; if (!k) { sondur(); k = X.kc = { t: 0, kalp: 0, vur: 0 }; tuyTemiz(true); isTemiz(); kapiSil(); X.batH = 0; sisAz(.30); poz('dinle'); ses('s_anka', { guc: .6, hiz: .8 }); if (window.MUZIK && MUZIK.yogun) MUZIK.yogun(0); if (window.YOLDAS && YOLDAS.emir) YOLDAS.emir('dur', {}); }
    k.t += dt; const t = k.t; if (!k.don && t > .3 && /serbest|vurus/.test(o.durum)) { k.don = true; if (X.A || hyp(o.x - X.cx, o.z - X.cz) > 4) { o.tasi({ x: X.cx, z: X.cz + 3.0, yay: 4, sn: 1.3 }); ses('zipla'); } X.A = null; } if (k.don) X.adaH = 0; if (X.batik < .02 && X.eski && o.durum !== 'tasin') sar(false);
    if (!k.dog) { /* küçülür, küçülür… */
      const q = yum(.9, 4.0, t); if (!k.civ) X.olH = kar(OL, .125, q); if (q > .90 && !k.civ) { k.civ = 1; X.h.poz('yavru'); X.pozAd = 'yavru'; X.h.S.yav.simdi(1); X.ol = .5; X.olH = 1.15; ef('puf', nk(X.cx, X.y0 + .7, X.cz - .6), { boy: 1.5 }); ses('s_anka', { guc: .4, hiz: 2 }); } if (k.civ) { X.olH = 1.15; X.soluk = .45 * (1 - k.vur / 4); } X.yavru = yum(.45, 1, q); X.dim = .62 * yum(.8, 3.6, t); const hop = q > .98 && k.kalp <= 0 ? abs(sin(t * 5)) * .05 : 0; yer(kar(X.cx, X.cx, q), kar(-2.5, .02, yum(0, .8, q)) + hop, kar(X.cz - X.R - 3, X.cz - .6, yum(0, .9, q)), 6); if (q < .97 && Math.floor(t * 8) !== Math.floor((t - dt) * 8)) { const n = X.h.nokta('gogus', X.v1), i = Math.floor(t * 8) % 7; ef('sisCoz', nk(n.x + (d.rnd() - .5) * 4 * (1 - q), n.y, n.z), { boy: .4 + .8 * (1 - q), renk: YEDI[i] }); }
      if (t > 2.4 && !k.soz) { k.soz = 1; soyleS('anka_kucul'); } if (t > 4.1 && !k.cik) { k.cik = 1; ses('s_anka', { guc: .45, hiz: 1.9 }); ef('halka', nk(X.cx, X.y0 + .1, X.cz - .6), { boy: 1.6, yatik: true, renk: '#ffe9b0' }); }
      const u = hyp(o.x - X.cx, o.z - X.cz + .6); if (k.cik && !k.kalpT && (u < 1.7 && t > 4.6 || t > 7.6)) { k.kalpT = t; if (u < 1.7) { ef('kalp', nk(X.cx, X.y0 + 1.5, X.cz - .6), { n: 3 }); ses('s_anka', { guc: .5, hiz: 2.1 }); } }
      if (k.kalpT) { const w = t - k.kalpT - .4, yk = yum(-.2, 1.6, w); yer(X.cx, .02 + 1.15 * yk + .08 * sin(t * 3) * yk, min(X.cz - .6 - .5 * yk, o.z - .9 - .9 * yk), 5);   /* Feza'nın önünde havalanır: yüzü miğferin arkasında kalmaz */
        if (w > k.vur * .72 && k.vur < 4) { k.vur++; k.at = 1; ses('kalpAt', { guc: .6 + .13 * k.vur }); ses('kalp', { guc: .25, hiz: .7 }); ef('halka', nk(X.cx, X.y0 + .12, X.cz - .6), { boy: 1.4 + k.vur * .8, yatik: true, renk: YEDI[k.vur], sure: .7 }); ef('isima', nk(X.cx, X.y0 + .7, X.cz - .6), { boy: .8 + .5 * k.vur, sure: .5, renk: '#ffe0a0' }); } k.at = max(0, (k.at || 0) - dt * 3); X.olH *= 1 + .22 * k.at;
        if (w > 2.2) { if (!k.top) { k.top = 1; X.yavruH0 = 1; X.h.poz('isikTopu'); X.pozAd = 'isikTopu'; X.h.S.yav.simdi(0); X.h.S.topu.simdi(1); X.ol = .16; ef('isima', nk(X.cx, X.y0 + 1.9, X.cz - 1.1), { boy: 3.4, sure: .5 }); ses('sihir', { guc: .9 }); } const r = min(1, (w - 2.2) / 1.5); X.olH = .16 + .39 * r * r; yer(X.cx, 1.17 + .45 * r * r, X.cz - 1.1, 9); k.ac = (k.ac || 0) + dt * (3 + 6 * r); for (let i = 0; i < 7; i++) { const a = i / 7 * IKI + k.ac, R = 5.2 * (1 - r) + .5; ef('iz', 'ankaD' + i, nk(X.cx + sin(a) * R, X.y0 + .5 + 2.6 * r + .5 * sin(a * 2), X.cz - .6 + cos(a) * R), X.DI[i]); } if (r >= 1) dogum(d, k); } }
    } else { const w = t - k.dog; X.dim = .62 * (1 - yum(0, .35, w)); const e = yum(0, 1.7, w); X.ol = X.olH = kar(.55, OL * 2, e); X.yavru = 0; if (w < 1.9) { const b = X.b; b.x = X.cx; b.y = X.y0 + kar(1.6, DY + X.yuzD, yum(.05, 1.9, w)) + 3.2 * sin(PI * yum(0, 1.9, w)); b.z = kar(X.cz - .6, X.cz - X.R - 2.4, yum(0, 1.5, w)); yer(b.x, b.y - X.y0, b.z, 3); } else suz(3); if (w > .35 && !k.s2) { k.s2 = 1; soyleS('anka_3'); } if (w > 1.7 && !k.sev) { k.sev = 1; poz('sevin'); ses('s_anka', { guc: 1 }); ef('konfeti', null, { n: 50 }); if (o.durum === 'serbest') o.anim('sevin1'); } if (w > 1.7 && w < 3 && Math.floor(w * 5) !== Math.floor((w - dt) * 5)) { const n = X.h.nokta(d.rnd() < .5 ? 'bilekL' : 'bilekR', X.v1); ef('altin', nk(n.x, n.y, n.z), { boy: 1.4, n: 10 }); } if (w > 4.0) { d.t = 999; X.kc = null; } }
  } };
  function dogum(d, k) { const o = O(); k.dog = k.t; X.gokH = 1; X.yuzD = -5; X.yavru = 0; X.ol = X.olH = .55; X.h.poz('gokkusagi'); X.pozAd = 'gokkusagi'; dalgaAt(X.cx, X.cz - .6, { hiz: 13, son: 32, en: 6.5 }); X.cicB = { x: 0, z: 0, r: 0, son: X.R }; sisAz(.12); ses('gokkusagi', { guc: 1 }); ses('dev_evre', { guc: 1 }); ses('kanat', { guc: 1 }); const n = nk(X.cx, X.y0 + 2, X.cz - .6); ef('gokkusagi', n, { boy: 11, sure: 1.4 }); ef('isin', nk(X.cx, X.y0 + 1.5, X.cz - 2), { boy: 9, sure: 2.6 }); ef('isima', nk(X.cx, X.y0 + 2, X.cz - .6), { boy: 10, sure: .6, guc: 1 }); for (let i = 0; i < 7; i++) ef('patla', nk(X.cx + sin(i / 7 * IKI) * 2.4, X.y0 + 2 + cos(i / 7 * IKI) * 1.6, X.cz - .6), { tur: 'isik', boy: 1.6, n: 10, renk: YEDI[i] }); if (KAMERA.it) KAMERA.it(6, .18); if (window.MUZIK && MUZIK.yogun) MUZIK.yogun(1); if (window.YOLDAS && YOLDAS.emir) YOLDAS.emir('sevin'); }
  function soyleS(a) { if (window.ANLATICI && ANLATICI.soyle) ANLATICI.soyle(a, { oncelik: 2 }); }
  function sisAz(k) { X.sisH = k; }

  /* ---------- her kare ---------- */
  const ALACA = new THREE.Color(.50, .50, .74), BEYAZ = new THREE.Color('#ffffff');
  function kare(d, dt) {
    const o = O(), G = X.g, h = X.h, b = X.b, B = X.bh; X.t += dt; X.uT.value = X.t % 1000; X.d.dokunulmaz = d.durum !== 'zayif';
    X.dimS = yak(X.dimS, X.dim, 9, dt); if (MV.ortam && !X.birakti) MV.ortam.value.copy(X.ort0).lerp(ALACA, X.dimS);
    /* beden */
    if (!X.birakti) { b.x = yak(b.x, B.x, X.bhz, dt); b.y = yak(b.y, B.y, X.bhz, dt); b.z = yak(b.z, B.z, X.bhz, dt); X.ol = yak(X.ol, X.olH, 7, dt); b.yon = yak(b.yon, X.yavru > .3 ? 0 : don(), 3, dt); h.grup.position.set(b.x, b.y, b.z); h.grup.rotation.y = b.yon; h.grup.scale.setScalar(X.ol); X.sis = yak(X.sis, X.sisH, 2, dt); h.sis(X.sis); X.gok = yak(X.gok, X.gokH, 4, dt); h.S.boy.simdi(1); h.S.gok.h = X.gokH;
      h.bak(o.x, o.y + (X.yavru > .5 ? 1.6 : 1), o.z); if (X.yavru > .01) { h.S.kat.h = max(h.S.kat.h, X.yavru); h.S.isi.h = .1; h.S.tac.h = 1 - X.yavru; h.S.goz.h = 1; h.S.by.h = -2.6 * X.yavru; h.S.bz.h = .8 * X.yavru; h.S.kuS.h = .3; X.v1.set(1.1, 1.1, -2.0); h.hedef('kuyrukL', X.v1); X.v1.x = -1.1; h.hedef('kuyrukR', X.v1); } else if (X.yavruE > .01) { h.hedef('kuyrukL', null); h.hedef('kuyrukR', null); } X.yavruE = X.yavru; h.kk.p.bas.scale.setScalar(1 + .75 * X.yavru); h.parca.yildiz.visible = X.ol > .5;
      { const S = h.S.bz, u = d.durum === 'gez' || /uyari|saldiri|acik|gelis/.test(d.durum) ? X.uzanH : 0; X.uzan = yak(X.uzan, u, 2.5, dt); if (S.h !== X.bzY) X.bz0 = S.h; S.h = X.bzY = X.bz0 + X.uzan / max(.5, X.ol); }   // Feza uzaktaysa boynunu ona doğru uzatır: yüzü ekranda kalır
      if (X.gulT > 0 && (X.gulT -= dt) <= 0 && X.pozAd === 'normal') h.kk.yuz.hal('dur'); h.guncelle(dt, X.t); if (X.yavru > .1 && X.pozAd !== 'isikTopu') h.kk.renk('#d9dfe6', .42 * X.yavru); if (X.pozAd === 'yavru' && h.parca.yavru) h.parca.yavru.renk('#e6ebf2', X.soluk || 0);   // soluk yavru, her kalp atışında rengi gelir
    } else if (!window.UYANIS) h.guncelle(dt, X.t);
    /* bulutlar ve adalar */
    X.batik = X.batH > X.batik ? min(1, X.batik + dt / 5.2) : max(0, X.batik - dt / 1.6); const bk = yum(0, 1, X.batik); X.bulY = X.y0 + kar(-5.2, .42, bk); G.bulut.visible = X.batik > .004; G.bulut.position.set(X.cx, X.bulY, X.cz - 6); G.bulut.material.uniforms.uA.value = min(1, X.batik * 5);
    X.adaK = yak(X.adaK, X.adaH, X.adaH ? 1.8 : 2.6, dt); X.ada.forEach((a, i) => { const k = kis(X.adaK * 1.05, 0, 1), y = X.y0 + AY - 9 * (1 - k) * (1 + i * .12); a.g.visible = k > .02; a.g.position.set(a.x, y + (X.A === a ? 0 : .05 * sin(X.t * 1.2 + i)), a.z); a.g.rotation.y = i * 1.4; a.g.scale.setScalar(.6 + .4 * k); });
    yuzAyar(d, dt); tuyAdim(dt); yagAdim(dt); dalgaAdim(dt); cicekAdim(dt); yayAdim(dt);
    /* renk halkası, kılıcın ışığı */
    const gz = /gez|uyari|saldiri|acik|zayif/.test(d.durum) && (X.hal === 'topla' || X.dolu) && o.durum !== 'dusuk', K = G.kemer.material.uniforms; X.kemG = yak(X.kemG, gz ? 1 : 0, 6, dt); G.kemer.visible = X.kemG > .02; G.kemer.position.set(o.x, o.y + .07, o.z); X.renkK = X.renk > X.renkK ? min(X.renk, X.renkK + dt * 3) : X.renk; K.uN.value = X.yeter; K.uK.value = X.dolu ? X.yeter : X.renkK; K.uD.value = yak(K.uD.value, X.dolu ? 1 : 0, 6, dt); K.uG.value = X.kemG; G.kemer.scale.setScalar(X.dolu ? 1.08 + .06 * sin(X.t * 9) : 1);
    const uc = X.v2; if (o.k && o.k.silahUcu) o.k.silahUcu(uc); else uc.set(o.x, o.y + 1.4, o.z); X.elde.x = uc.x; X.elde.y = uc.y; X.elde.z = uc.z; const pay = X.dolu ? 1 : X.renk / max(1, X.yeter) * .7; X.ucG = yak(X.ucG, gz ? pay : 0, 6, dt); G.uc.visible = X.ucG > .03; G.uc.position.copy(uc); G.uc.material.uniforms.uG.value = X.ucG * (.9 + .15 * sin(X.t * 8)); G.uc.material.uniforms.uB.value = .45 + 1.0 * X.ucG; if (X.ucG > .15) { X.UI.boy = .05 + .12 * X.ucG; ef('iz', 'ankaK', nk(uc.x, uc.y, uc.z), X.UI); }
    kam(d, dt);
  }
  function kam(d, dt) {
    if (X.birakti) return; if ((X.kamT -= dt) > 0) return; X.kamT = .1; const o = O(), K = X.K, a = X.A; K.sure = .9; K.y = X.y0;
    if (X.kc && !X.kc.dog && X.kc.t > .9) { K.x = X.cx * .7 + o.x * .3; K.z = X.cz + .2 + (o.z - X.cz) * .3; K.boy = 8.6; K.sure = 1.9; }
    else if (X.kc && X.kc.dog) { K.x = X.cx; K.z = X.cz - 4.6; K.boy = 18; K.sure = 1.2; }
    else if (d.durum === 'gelis' && X.gi) { K.x = X.cx; K.z = X.cz - (d.p < .80 ? 10 : 3.4); K.boy = 18; K.sure = d.p < .80 ? .8 : 1; }
    else if (d.evre === 2 && d.durum !== 'gecis' || a) { const kx = X.kapi && o.durum !== 'tasin' ? .25 : 0; K.x = kar(o.x, X.cx, .12) + (X.kapi ? (X.ada[X.kapi.no].x - o.x) * kx : 0); K.z = (a ? a.z - 4.0 : X.cz - 1) * .6 + (o.z - 2.2) * .4 + (X.kapi ? (X.ada[X.kapi.no].z - o.z) * kx : 0); K.boy = X.hal === 'zayif' ? 13.5 : 16; K.sure = o.durum === 'tasin' ? .55 : 1.1; }
    else if (d.evre === 3 || X.gokH) { K.x = X.cx + (o.x - X.cx) * .3; K.z = X.cz - 3.9 + (o.z - X.cz) * .30; K.boy = 18; }
    else { K.x = X.cx + (o.x - X.cx) * .4; K.z = X.cz - 3.7 + (o.z - X.cz) * .34; K.boy = X.hal === 'zayif' ? 15 : 17; }
    if (!X.kc && d.durum !== 'gelis' && !a && d.evre !== 2) K.z -= MV.boy > MV.en ? (d.evre === 3 ? 1.6 : 2.4) : MV.boy < MV.en * .55 ? 1 : 0;   // dik ekranda ve telefonda gözler üst çubuğun altında kalmasın
    if (!X.kc && !(d.durum === 'gelis' && X.gi)) K.z = max(K.z, o.z - K.boy * (MV.boy > MV.en ? .30 : .40)); if (MV.boy < MV.en * .55) K.x += K.boy * .10;   // telefonda düğmeler sağı kaplar: yüz sola, boş yere gelir
    KAMERA.cerceve(K);
  }

  function basla(d, n) {
    kapiSil(); isTemiz(); X.son3 = false; X.gc = 0; X.kc = null; X.dim = 0; X.yavru = 0; X.olH = n === 3 ? OL * 2 : OL; X.gokH = n === 3 ? 1 : 0; sisAz([0, .92, .62, .12][n]); O().dokunulmaz = false; if (window.YOLDAS && YOLDAS.emir) YOLDAS.emir('izle');
    if (n === 2) { X.adaH = 1; X.batH = 1; sar(true); X.A = null; X.adaSay = 0; const o = O(); const s = o.x < X.cx ? 3 : 0; X.donus = s ? -1 : 1; turBas(true); poz('normal'); kapiKur(s); soyleS('anka_2'); }
    else { X.adaH = 0; X.batH = 0; X.A = null; sar(false); turBas(true); if (n === 3) { X.b.y = min(X.b.y, X.y0 - 9); poz('normal'); } } suz();
  }

  /* yerdeki koyu dev gölgesi çizilmez (delik gibi duruyordu); Anka göktedir */
  if (!KAYIP.ankaS) { KAYIP.ankaS = 1; KAYIP.sistem('ankaGolge', { sira: 49, herKare() { if (X && !X.birakti && window.EFEKT && EFEKT.golge) EFEKT.golge('dev', null); } }); }

  DEV.tanim('anka', { ad: 'Zümrüdüanka', can: 620, r: 1.9, boy: 4.2, hiz: 2, serbest: true, muzik: 'dev_kaf', renk: '#17c48a', sozler: { gelis: 'anka_gel', ders: 'anka_ders', zayif: 'anka_zayif' },
    async kur(d) {
      const h = await ANKA.olustur({}); if (h.hazir && h.hazir.then) await h.hazir; d.h = h; d.sahneGrup.add(h.grup); d.grup.add(new THREE.Group()); d.parla = k => { if (X && !X.birakti) h.kk.renk('#fff6d8', k * .55); };
      X = d.anka = { d, h, uT: { value: 0 }, t: 0, cx: 0, cz: 0, y0: 0, R: 8.5, orta: { x: 0, z: 0, r: 8.5, no: -1 }, T: [], Y: [], IS: [], b: { x: 0, y: 0, z: 0, yon: 0 }, bh: { x: 0, y: 0, z: 0 }, bhz: 2, ol: OL, olH: OL, yuzD: 0, uzan: 0, uzanH: 0, bz0: 0, bzY: null, yavru: 0, yavruE: 0, gok: 0, gokH: 0, sis: 1, sisH: .92, dim: 0, dimS: 0, batik: 0, batH: 0, bulY: -9, adaK: 0, adaH: 0, A: null, hal: 'bekle', renk: 0, renkK: 0, yeter: 4, tabanY: 4, topSay: 0, renkNo: 0, tuyT: 1, adaTuy: 0, adaSay: 0, donus: 1, yar: 0, zSoz: 0, yagNo: 0, srNo: 0, dr: { x: 0, z: 0, t: 0, n: 0, el: null, elT: 0 }, son3: false, kemG: 0, ucG: 0, gulT: 0, kamT: 0, K: { x: 0, y: 0, z: 0, boy: 16, sure: 1 }, elde: { x: 0, y: 0, z: 0 }, v1: V(), v2: V(), ort0: new THREE.Color(1, 1, 1), UI: { renk: '#ffffff', boy: .1, sure: .3, tur: 'gokkusagi' }, DI: YEDI.map(r => ({ renk: r, boy: .20, sure: .6, piril: 1 })), e4: { m: new THREE.Matrix4(), p: V(), q: new THREE.Quaternion(), s: V(), y: V(0, 1, 0), e: new THREE.Euler() } };
      h.poz('yavru'); h.S.yav.simdi(1); h.guncelle(.016, 0); h.poz('normal'); h.S.yav.simdi(0); h.guncelle(.016, 0);   // civciv baştan kurulur, sahnede takılma olmaz
      parcalar();
    },
    isit() { const t = ANKA.tuy(), g = t.grup; tuyBoya(t, 0); return [g]; },   // renkli ışık tüyü: boyası perde altında hazırlansın
    sahne(d) { X = d.anka; X.R = max(6.5, d.alan.r); X.cx = X.orta.x = d.alan.x; X.cz = X.orta.z = d.alan.z; X.orta.r = X.R; X.y0 = SAVAS.yerY(X.cx, X.cz); if (MV.ortam) X.ort0.copy(MV.ortam.value); X.ada.forEach((a, i) => { a.x = X.cx + ADALAR[i][0]; a.z = X.cz + ADALAR[i][1]; }); X.g.golge.position.y = X.y0; const b = X.b; b.x = X.cx; b.y = X.y0 - 24; b.z = X.cz - X.R - 6; yer(b.x, -24, b.z); d.x = X.cx; d.z = X.cz - X.R - 6; X.h.grup.position.set(b.x, b.y, b.z); X.h.sis(X.sisH); },
    /* varış: renkler söner, tek tüy iner, çiçek açar, Anka göğü doldurur */
    gelis: { sure: 6.8, f(d, p, dt) {
      d.x = X.cx; d.z = X.cz - X.R - 6; if (!X.gb) { X.gb = 1; X.dim = 1; X.ilkIsik = true; poz('ucus'); const q = X.gTuy = tuyAt(X.cx, X.cz - .4, { sn: d.gelisSn * .42, yuk: 8, kal: 0 }); q.al = true; X.K.boy = 11; ses('ruzgar', { guc: .4 }); }
      const q = X.gTuy; if (q && q.t.durum === 'yerde' && !X.gi) { X.gi = 1; X.dim = 0; q.al = false; cicekAc(0, -.4, X.R * .8); dalgaAt(X.cx, X.cz - .4, { hiz: 12, son: 30, en: 5, guc: .8 }); ef('isima', nk(X.cx, X.y0 + 1, X.cz - .4), { boy: 5, sure: .7 }); ses('gokkusagi', { guc: 1 }); ses('s_anka', { guc: 1 }); q.sus = .01; }
      if (p < .46) yer(X.cx, -24, X.cz - X.R - 6, 2); else { if (p < .78) yer(X.cx, -7, X.cz - X.R - 3, 3.6); else suz(3.4); if (p > .66 && X.pozAd === 'ucus') { poz('sevin'); ses('kanat', { guc: 1 }); } if (p > .5 && Math.floor(p * 26) !== Math.floor((p - dt / d.gelisSn) * 26)) { const n = X.h.nokta(d.rnd() < .5 ? 'bilekL' : 'bilekR', X.v1); ef('kivilcim', nk(n.x, n.y, n.z), { boy: 1.6, n: 6, renk: YEDI[Math.floor(d.rnd() * 7)] }); } } if (p >= 1) { X.dim = 0; X.gi = 1; X.ilkIsik = false; } } },
    evreler: [
      { bit: .66, saldirilar: [YAGMUR, KUYRUK], basla(d) { basla(d, 1); }, guncelle: toplaAdim, gez() { }, gecis: GEC1 },
      { bit: .33, saldirilar: [YAGMUR, SUZ], basla(d) { basla(d, 2); }, guncelle: toplaAdim, gez() { }, gecis: GEC2 },
      { bit: 0, saldirilar: [SERIT, YAGMUR], basla(d) { basla(d, 3); }, guncelle: toplaAdim, gez() { } }],
    canlan(d, dt) { if (X && X.d === d && dt > 0) kare(d, dt); },
    vuruldu(d, o) {
      const kat = d.zayifKat || 2, L = d.canMax * .335; if (d.durum !== 'zayif') { o.guc = .001; ef('sisCoz', nk(o.kaynak ? (d.x + O().x) / 2 : d.x, d.y + 1.5, d.z), { boy: .4 }); return true; }
      if (X.vurAnka) { if (d.evre === 3 && !X.son3) { o.guc = L * .4 / kat; X.h.kk.yuz.hal('sevinc'); dalgaAt(X.cx, X.cz - X.R + 1, { hiz: 12, son: 26, en: 4, guc: .8 }); cicekAc(0, 0, X.R); return true; }   /* ilk demet: ışığın yarısı; ikincisi bütün renkler */ if (d.evre === 3) { d.evreT = max(d.evreT, 30); o.guc = d.canMax; return true; } o.guc = L * (d.evre === 1 ? .31 : .42) / kat; X.h.kk.yuz.hal('saskin'); return true; }
      if (X.yayBek) { if (o.kaynak === O() && !o.yoldas) yayAt(); o.guc = .001; return true; } if (d.evre === 3 || X.yay) { o.guc = .001; return true; }
      o.guc = o.yoldas ? .001 : L * (o.buyu ? .05 : o.agir ? .08 : .052) * (1 + .25 * X.yar) / kat; const n = X.h.nokta('bas', X.v1); ef('sisCoz', nk(n.x + (d.rnd() - .5) * 2, n.y, n.z + 1), { boy: .8 }); ef('kivilcim', nk(n.x, n.y, n.z + 1.2), { boy: .8, n: 5, renk: YEDI[Math.floor(d.rnd() * 7)] }); return true;
    },
    yardim(d, n) { X.yar = n; },
    bitiris: { sure: 2, f(d, p, dt) { if (!X.bt) { X.bt = 1; sondur(); tuyTemiz(true); isTemiz(); sisAz(0); X.dolu = false; X.hal = 'son'; X.dim = 0; poz('hatirla'); X.h.isikla(1); dalgaAt(X.cx, X.cz - X.R + 1, { hiz: 20, son: 32, en: 8 }); X.cicB = { x: 0, z: -X.R, r: 0, son: 2 * X.R + 1 }; ses('gokkusagi', { guc: 1 }); ses('s_anka', { guc: 1 }); ses('sisAc', { guc: 1 }); const n = X.h.nokta('gogus', X.v1); ef('sisCoz', nk(n.x, n.y, n.z), { boy: 6 }); ef('isima', nk(X.cx, X.y0 + 3, X.cz - 5), { boy: 13, sure: .3, guc: 1 }); ef('gokkusagi', nk(X.cx, X.y0 + 1, X.cz - 5), { boy: 13, sure: 1.7 }); ef('konfeti', null, { n: 60 }); } X.olH = OL * 1.25; const e = yum(.1, .9, p); yer(X.cx, kar(DY, -6.6, e), X.cz - X.R - kar(2.4, 1.2, e), 5); } },
    dostluk: { sure: .3, f(d, p) { if (p >= 1) { X.dim = 0; sar(false); } } },
    bosalt(d) { const x = d.anka; if (!x) return; X = x; if (x.dr.el) x.dr.el.bitir(); tuyTemiz(true); isTemiz(); kapiSil(); sar(false); if (MV.ortam) MV.ortam.value.copy(x.ort0); KAMERA.cerceve(null); TM.forEach(m => m && m.dispose()); TM.length = 0; TM.ana = null; if (window.YOLDAS && YOLDAS.emir) YOLDAS.emir('izle'); for (let i = 0; i < 7; i++) ef('izBitir', 'ankaD' + i); if (x.h && x.h.bosalt) x.h.bosalt(); X = null; },
    bilgi() { return X ? { hal: X.hal, renk: X.renk + '/' + X.yeter, yuzD: +X.yuzD.toFixed(1), tuy: X.T.length, ada: X.A ? X.A.no : -1, batik: +X.batik.toFixed(2), kapi: !!X.kapi, kc: X.kc ? +X.kc.t.toFixed(1) : null } : null; },
    /* deneme oyuncusu: tüye yürür, açık dilime kaçar, halkaya girer, dolunca vurur, yavruya yaklaşır */
    oto(d) {
      const o = O(), Q = X.oto || (X.oto = { x: null, z: null, vur: false, siper: false, yakin: .35 }); Q.x = null; Q.z = null; Q.vur = false; Q.siper = false; Q.yakin = .35;
      if (X.kc) { if (X.kc.cik && !X.kc.kalpT) { Q.x = X.cx + .2; Q.z = X.cz + .8; } return Q; } if (d.durum === 'zayif') { if (X.yayBek) { Q.vur = true; return Q; } const u = hyp(o.x - d.x, o.z - d.z); Q.vur = u < d.r + 1.7; if (!Q.vur || u > d.r + 1.2) { Q.x = d.x; Q.z = d.z + d.r + .7; } return Q; }
      if (X.guv) { Q.x = X.guv.x; Q.z = X.guv.z; Q.siper = true; Q.yakin = .6; return Q; } if (X.kapi) { Q.x = X.kapi.x; Q.z = X.kapi.z; return Q; }
      let en = 1e9; for (const q of X.T) { if (q.al || q.sus) continue; const u = hyp(q.x - o.x, q.z - o.z); if (u < en) { en = u; Q.x = q.x; Q.z = q.z; } } return Q;
    } });
})();
