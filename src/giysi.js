/* Giysi: başlık, zırh, pelerin, tılsım. Sahibi: giysi.
   GIYSI.liste {kod:{kod,yuva,nadir,bolum,ad,renk}} · GIYSI.kodlar(yuva)
   GIYSI.olustur(kod, {duzey:0..3}) → {yuva, grup (ortalanmış durağan model: ikon, yerdeki ganimet; +z ön yüz), boy (en büyük ölçü, u), govdeBoya, guncelle(dt)}
   GIYSI.giydir(k, {silah, baslik, zirh, pelerin, tilsim, duzey:{yuva:0..3}}) → k'ye takar (tam liste: verilmeyen yuva boşalır; yuva hiç yazılmazsa da boştur). Aynı liste yeniden gelirse iş yapmaz.
     Takılanların HEPSİ tek deri ağında birleşir: 2 çizim (boya + çizgi). k.guncelle çağrıldıkça pelerin, uçan tılsım, hale kendiliğinden oynar.
   Bütün biçimler Feza'nın dinlenme duruşunda, model biriminde (boy 1.0, +z ön, L=+x) kurulur; her nokta bir kemiğe bağlanır.
   Sınıf: L[kod].sinif 'savasci|buyucu|karma' (yoksa herkes), L[kod].takim: üçü birden takılınca GIYSI.takimMi(giyim) → sınıf ve canlı ayrıntı.
   Ek kemikler: halka (takım ayrıntısı bel çevresinde döner), p00..p42 (pelerin ağı 5 sıra × 3 sütun), ucan (tılsımın uçan eşi), hale (başın üstünde döner), salla (şapka ucu; saç yayını izler). */
(function () {
  'use strict';
  const PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, V = (x, y, z) => new THREE.Vector3(x || 0, y || 0, z || 0), T2 = PI * 2;
  const kis = (x, a, b) => x < a ? a : x > b ? b : x, kar = (a, b, t) => a + (b - a) * t, yum = (a, b, x) => { x = kis((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
  /* ---------- boya: uv.x'in tam kısmı desen numarası, kesri u; uv.y = v; renk noktadan ---------- */
  const D_ = { duz: 0, maden: 1, isik: 2, yildiz: 3, pul: 4, damar: 5, kristal: 6, gokkusagi: 7, benek: 8, karabenek: 9, dalga: 10, kanat: 11, tuy: 12, buz: 13, ahsap: 14, alev: 15, yildizg: 16, yildizm: 17 };
  const uT = { value: 0 };
  const DESEN = `
  float id=floor(vU.x+.0005), f=fract(vU.x+.0005), v=vU.y, le=gr(p.xy*30.+p.z*23.); vec3 mur=R(52.,24.,48.);
  if(id<.5){ c*=.94+.12*le; }
  else if(id<1.5){ isl=.95; c*=.80+.34*smoothstep(-.5,.9,vNo.y+.25*sin(p.y*60.+p.x*30.)); }
  else if(id<2.5){ c=c*(1.10+.22*sin(uT*3.2+p.y*22.+p.x*14.)); duz=.72; isl=.6; }
  else if(id<3.5||id>15.5){ c*=.92+.14*le; vec2 q=id>16.5?vec2(f*4.,v*4.):id>15.?vec2(f*10.,v*2.7):vec2(f*9.,v*7.), h=floor(q); float r=hs(h); vec2 o=q-h-.5-(vec2(hs(h+7.3),hs(h+3.1))-.5)*.30; float a=atan(o.x,o.y), d=length(o)*(1.+.42*cos(a*5.)), b=.11+.12*r; float s=(1.-ks(b,d))*step(.30,r); float g=.65+.35*sin(uT*(1.5+2.*r)+r*40.); c=mix(c,mix(R(255.,214.,92.),R(255.,250.,214.),g),s); duz=max(duz,s*g); c+=c*exp(-d*5.)*step(.30,r)*.8*g; }
  else if(id<4.5){ vec2 q=vec2(f*14.,v*9.); float s=floor(q.y); q.x+=.5*mod(s,2.); vec2 o=vec2(fract(q.x)-.5,fract(q.y)); float d=length(vec2(o.x,o.y*.9)); c*=1.12-.46*ks(.50,d)-.24*o.y; c=mix(c,c*1.35,(1.-ks(.10,abs(d-.40)))*.35); isl=.55; }
  else if(id<5.5){ float l=cos(f*6.28318), y=abs(l); c*=.92+.12*le; c=mix(c,c*.62,(1.-ks(.10,y))*step(.02,v)*step(v,.93)); c*=1.-.17*ks(.55,abs(fract(v*6.-y*1.3)-.5)*2.); c=mix(c,c*1.25,smoothstep(.55,1.,v)*.5); }
  else if(id<6.5){ isl=.9; c=mix(c*.80,min(c*1.25+.10,1.),smoothstep(0.,1.,v)); float b=fract(p.y*1.6+p.x*.9-uT*.35); c+=vec3(.55)*(smoothstep(.0,.05,b)-smoothstep(.05,.12,b)); duz=.34; }
  else if(id<7.5){ float h=f*.98+.0*v; float y=h*6.; vec3 k=y<1.?R(255.,92.,92.):y<2.?R(255.,160.,66.):y<3.?R(255.,222.,84.):y<4.?R(104.,214.,108.):y<5.?R(82.,176.,255.):R(178.,116.,246.); c*=k; float b=fract(v*.8-uT*.45+.08*sin(f*12.)); c+=(smoothstep(0.,.10,b)-smoothstep(.10,.32,b))*.34; float w=min(fract(y),1.-fract(y)); c=mix(c,min(c*1.5+.1,1.),(1.-ks(.05,w))*.5); duz=.35; vec2 q=vec2(f*13.,v*11.),hh=floor(q); float r=hs(hh); float s=1.-ks(.12,length(q-hh-.5)); s*=step(.80,r)*smoothstep(.2,1.,sin(uT*3.+r*70.)); c=mix(c,vec3(1.),s); duz=max(duz,s); }
  else if(id<8.5||id<9.5){ vec2 q=vec2(f*(id<8.5?7.:5.),v*(id<8.5?3.2:4.4)); float s=floor(q.y); q.x+=.5*mod(s,2.); vec2 h=floor(q),o=q-h-.5; float r=.24+.12*hs(h+2.); c*=.94+.1*le; float m=1.-ks(r,length(o*vec2(1.,.92))); c=mix(c,id<8.5?R(255.,246.,226.):R(56.,26.,40.),m); }
  else if(id<10.5){ float y=v*4.6+.16*sin(f*25.13+uT*2.2)+.10*sin(f*12.56-uT*1.3), s=fract(y); c*=1.12-.34*s; c=mix(c,R(236.,252.,255.),(1.-ks(.13,abs(s-.10)))*step(.8,y)); c=mix(c,R(246.,255.,255.),ks(.90,v+.018*sin(f*50.+uT*2.))); }
  else if(id<11.5){ float y=abs(fract(f*4.+.5)-.5)/4.; c*=.90+.16*le; c=mix(c,c*1.35,smoothstep(.12,.05,y)*.35); c=mix(c,c*.42,1.-ks(.012+.006*(1.-v),y)); c=mix(c,R(255.,176.,70.),smoothstep(.72,1.02,v)*.55); }
  else if(id<12.5){ vec2 q=vec2(f*8.,v*6.); float s=floor(q.y); q.x+=.5*mod(s,2.); vec2 o=vec2(fract(q.x)-.5,fract(q.y)); float d=length(vec2(o.x*1.05,o.y*.62)); c*=1.10-.10*s*.3; c=mix(c,c*.60,ks(.50,d)); c=mix(c,mix(c,vec3(1.),.42),(ks(.36,d)-ks(.49,d))); c=mix(c,c*.80,(1.-ks(.035,abs(o.x)))*(1.-ks(.5,d))); }
  else if(id<13.5){ vec2 q=vec2(f*7.+v*1.5,v*5.); vec2 h=floor(q),o=fract(q); float t=step(o.x,o.y); float r=hs(h+t*17.); c*=.84+.34*r; float k=min(min(o.x,o.y),min(1.-o.x,1.-o.y)); k=min(k,abs(o.x-o.y)*.7); c=mix(c,vec3(1.),(1.-ks(.035,k))*.55); float g=smoothstep(.55,1.,sin(uT*2.+r*60.)); c=mix(c,vec3(1.),g*.45); duz=.30; isl=.8; c=mix(c,vec3(1.),smoothstep(.70,1.,v)*.45); }
  else if(id<14.5){ c*=.86+.22*gr(vec2(f*40.,v*5.)); }
  else { float y=v+.10*sin(f*19.+uT*3.)*v+.16*(gr(vec2(f*9.,v*5.-uT*1.6))-.5); c=mix(R(150.,16.,52.),R(236.,52.,40.),smoothstep(.05,.45,y)); c=mix(c,R(255.,140.,34.),ks(.60,y)); c=mix(c,R(255.,222.,84.),ks(.80,y)); c=mix(c,R(255.,250.,206.),ks(.96,y)); duz=smoothstep(.45,.75,y)*.85; float r=hs(floor(vec2(f*16.,v*12.-uT*1.2))); vec2 o=fract(vec2(f*16.,v*12.-uT*1.2))-.5; c=mix(c,R(255.,232.,120.),(1.-ks(.16,length(o)))*step(.93,r)); }`;
  let MAT = null, KNT = null; const KON = 2.4, mat = () => { if (!MAT) { MAT = MV.boya({ isl: .12, yum: .10, u: { uT }, desen: DESEN }); MAT.vertexColors = true; } return MAT; }, knt = () => KNT || (KNT = MV.kontur(KON, { geri: .16 }));
  /* ---------- biçimler ---------- */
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
  /* baş kubbesi: saçın üstüne oturan kabuk. kenar(a): kenarın yüksekliği (a=0 ön, ±PI arka) */
  const BAS = { c: [0, .765, -.028], r: [.226, .248, .236] };
  function kubNok(a, y, pay) { const q = 1 + (pay || 0), s = Math.sqrt(max(0, 1 - Math.pow((y - BAS.c[1]) / (BAS.r[1] * q), 2))); return [sin(a) * BAS.r[0] * q * s, y, BAS.c[2] + cos(a) * BAS.r[2] * q * s]; }
  function kubbe(kenar, o) {
    o = o || {}; const n = az(o.n || 26, .8, 18), m = az(o.m || 7, .8, 5), q = 1 + (o.pay || 0), P = [], U = [], I = [];
    for (let i = 0; i <= m + 1; i++) for (let j = 0; j <= n; j++) { const a = j / n * T2 - PI, son = Math.acos(kis((kenar(a) - BAS.c[1]) / (BAS.r[1] * q), -1, 1)), t = min(i / m, 1), ph = son * t, k = i > m ? .93 : 1, e = 1 + (o.kabar ? o.kabar(a, t) : 0); P.push(sin(a) * sin(ph) * BAS.r[0] * q * k * e, BAS.c[1] + cos(ph) * BAS.r[1] * q * e, BAS.c[2] + cos(a) * sin(ph) * BAS.r[2] * q * k * e); U.push(j / n, t); }
    for (let i = 0; i <= m; i++) for (let j = 0; j < n; j++) { const a = i * (n + 1) + j, b = a + n + 1; if (i) I.push(a, b, a + 1); I.push(a + 1, b, b + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return dikis(g, n, m + 2);
  }
  function dikis(g, n, s) { const N = g.attributes.normal; for (let i = 0; i < s; i++) { const a = i * (n + 1), b = a + n, x = N.getX(a) + N.getX(b), y = N.getY(a) + N.getY(b), z = N.getZ(a) + N.getZ(b), l = Math.hypot(x, y, z) || 1; N.setXYZ(a, x / l, y / l, z / l); N.setXYZ(b, x / l, y / l, z / l); } return g; }
  const kenarSerit = (kenar, r, pay, n) => { const N = []; for (let i = 0; i < 22; i++) { const a = i / 22 * T2 - PI; N.push(kubNok(a, kenar(a), pay)); } return boru(N, r, n || 32, 5, true); };
  const kenarY = (on, yan, arka) => a => { const c = cos(a); return c > 0 ? kar(yan, on, c * c) : kar(yan, arka, c * c); };
  /* gövde kabuğu: y'ye göre yarıçaplı halkalar. H: [[y, rx, rz, cz]] ; a0..a1: açı aralığı (yoksa tam tur) */
  function halkalar(H, n, dal, ic) {
    const P = [], U = [], I = [], m = H.length; n = az(n || 26, .8, 18); let ust = 0; for (let i = 0; i < m; i++) for (let j = 0; j <= n; j++) { const a = j / n * T2 - PI, h = H[i], d = dal ? dal(a, i / (m - 1)) : 0; P.push(sin(a) * h[1], h[0] + d, (h[3] || 0) + cos(a) * h[2]); U.push(j / n, i / (m - 1)); }
    for (let i = 0; i < m - 1; i++) for (let j = 0; j < n; j++) { const a = i * (n + 1) + j, b = a + n + 1; I.push(a, b, a + 1, a + 1, b, b + 1); }
    if ((H[0][0] < H[m - 1][0]) !== !!ic) for (let q = 0; q < I.length; q += 3) { ust = I[q + 1]; I[q + 1] = I[q + 2]; I[q + 2] = ust; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return dikis(g, n, m);
  }
  /* ---------- parça toplayıcı ---------- */
  const E3 = new THREE.Euler(), Q3 = new THREE.Quaternion(), M3 = new THREE.Matrix4(), RA = new THREE.Color(), RB = new THREE.Color();
  /* koy(g, renk | [alt, ust] | (x,y,z,u,v)=>Color, {d:desen, k:kemik adı | (x,y,z)=>{ad:ağırlık}, yer, don:[x,y,z], olc, kalin, giy:true (yalnız giyilince) }) */
  class Topla {
    constructor() { this.L = []; }
    koy(g, renk, o) {
      o = o || {}; const p = g.attributes.position, n = p.count, uv = g.attributes.uv, C = new Float32Array(n * 3), id = D_[o.d || 'duz']; if (o.d === undefined && !uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
      const u2 = g.attributes.uv; g.computeBoundingBox(); const b = g.boundingBox, y0 = b.min.y, yh = (b.max.y - b.min.y) || 1; const f = typeof renk === 'function'; if (!f) { RA.set(Array.isArray(renk) ? renk[0] : renk); RB.set(Array.isArray(renk) ? renk[1] : renk); }
      for (let i = 0; i < n; i++) { const u = kis(u2.getX(i), 0, 1), v = u2.getY(i); const c = f ? renk(p.getX(i), p.getY(i), p.getZ(i), u, v) : null; if (c) { C[i * 3] = c.r; C[i * 3 + 1] = c.g; C[i * 3 + 2] = c.b; } else { const t = (p.getY(i) - y0) / yh; C[i * 3] = kar(RA.r, RB.r, t); C[i * 3 + 1] = kar(RA.g, RB.g, t); C[i * 3 + 2] = kar(RA.b, RB.b, t); } u2.setXY(i, id + u * .998, v); }
      g.setAttribute('color', new THREE.BufferAttribute(C, 3)); MV.yumusakN(g); const s = o.olc || 1, S = Array.isArray(s) ? V(s[0], s[1], s[2]) : V(s, s, s), y = o.yer || [0, 0, 0], r = o.don || [0, 0, 0]; M3.compose(V(y[0], y[1], y[2]), Q3.setFromEuler(E3.set(r[0], r[1], r[2], o.sira || 'YXZ')), S);
      if (o.yer || o.don || o.olc) { p.applyMatrix4(M3); g.attributes.normal.applyNormalMatrix(new THREE.Matrix3().getNormalMatrix(M3)); const d = g.attributes.dn, w = V(), m = Math.cbrt(abs(S.x * S.y * S.z)); for (let i = 0; i < n; i++) { w.fromBufferAttribute(d, i); const l = w.length(); w.applyQuaternion(Q3).setLength(l * m || 1e-6); d.setXYZ(i, w.x, w.y, w.z); } }
      this.L.push({ g, k: o.k || this.kemik || 'kafa', kalin: o.kalin === undefined ? KON : o.kalin, giy: o.giy || false, arma: !!o.arma }); return this;
    }
    /* ayna: aynı parçayı iki yanda kur. f(s, 'L'|'R') */
    iki(f) { f(1, 'L'); f(-1, 'R'); return this; }
  }
  function birlestir(L, sira) { // sira: kemik adı → sıra no (yoksa derisiz)
    let n = 0, m = 0; for (const x of L) { n += x.g.attributes.position.count; m += x.g.index ? x.g.index.count : x.g.attributes.position.count; }
    const A = { position: new Float32Array(n * 3), normal: new Float32Array(n * 3), dn: new Float32Array(n * 3), color: new Float32Array(n * 3), uv: new Float32Array(n * 2), ck: new Float32Array(n) }, I = n > 65535 ? new Uint32Array(m) : new Uint16Array(m), SI = sira && new Uint16Array(n * 4), SW = sira && new Float32Array(n * 4); let b = 0, q = 0;
    for (const x of L) {
      const g = x.g, c = g.attributes.position.count; for (const a of ['position', 'normal', 'dn', 'color', 'uv']) A[a].set(g.attributes[a].array.subarray(0, c * g.attributes[a].itemSize), b * g.attributes[a].itemSize); A.ck.fill(x.kalin / KON - 1, b, b + c);
      if (sira) { const p = g.attributes.position, f = typeof x.k === 'function'; for (let i = 0; i < c; i++) { const y = (b + i) * 4; if (!f) { SI[y] = sira[x.k] || 0; SW[y] = 1; } else { const w = x.k(p.getX(i), p.getY(i), p.getZ(i), i); let j = 0, t = 0; for (const a in w) if (w[a] > .001 && j < 4) { SI[y + j] = sira[a] || 0; SW[y + j++] = w[a]; t += w[a]; } for (let z = 0; z < j; z++) SW[y + z] /= t || 1; } } }
      if (g.index) for (let i = 0; i < g.index.count; i++) I[q++] = b + g.index.getX(i); else for (let i = 0; i < c; i++) I[q++] = b + i; b += c;
    }
    const g = new THREE.BufferGeometry(); for (const a in A) g.setAttribute(a, new THREE.BufferAttribute(A[a], a === 'uv' ? 2 : a === 'ck' ? 1 : 3)); if (sira) { g.setAttribute('skinIndex', new THREE.BufferAttribute(SI, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(SW, 4)); } g.setIndex(new THREE.BufferAttribute(I, 1)); return g;
  }
  /* ---------- kemik ağırlıkları ---------- */
  const kGovde = (x, y) => { const g = yum(.33, .43, y); return { gogus: g, govde: 1 - g }; };
  const kEtek = (x, y) => { const k = .72 * yum(.33, .20, y), l = yum(-.05, .05, x); return { govde: 1 - k, bacak_L: k * l, bacak_R: k * (1 - l) }; };
  const kOmuz = h => () => ({ gogus: .45, ['kol_' + h]: .55 });
  /* ---------- pelerin ağı ---------- */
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
    const g = tur && tur.isShape ? levha(tur, .16, .1) : tur === 'kare' ? levha(sekil(q => { q.moveTo(-1, -.9); q.lineTo(.9, -1); q.lineTo(1, .95); q.lineTo(-.92, 1); q.closePath(); }).clone(), .12, .1) : tur === 'ay' ? levha(ayS(1), .16, .1) : levha(yildizS(1.15, .58, 5), .16, .1), P = g.attributes.position, uv = [], a = V(), b = V(), c = V(), N = V(), w = kar(o.w0 || .125, o.w1 || .235, Math.pow(v, .75)) * 2, D = [];
    for (let i = 0; i < P.count; i++) { const x = P.getX(i) * r, y = P.getY(i) * r, uu = kis(u - x / w, 0, 1), vv = kis(v - y / (o.boy || .45), 0, 1); a.copy(pelNok(uu, vv, o)); b.copy(pelNok(uu + .01, vv, o)).sub(a); c.copy(pelNok(uu, vv + .01, o)).sub(a); N.crossVectors(b, c).normalize(); if (N.z > 0) N.negate(); a.addScaledVector(N, .012 + P.getZ(i) * r * .6); D.push(a.x, a.y, a.z); uv.push([uu, vv]); }
    P.array.set(D); if (g.index) { } g.computeVertexNormals(); sonF = { uv }; t.koy(g, renk, { d: d || 'duz', k: kPel(o), kalin: 1.6 });
  }
  const toka = (t, renk, d) => t.koy(elips(.026, .026, .014, 10, 8), '#ffce4a', { d: 'maden', yer: [0, .492, .136], k: 'gogus', arma: 1 }).koy(elips(.016, .016, .013, 9, 7), renk, { d: d || 'kristal', yer: [0, .492, .146], k: 'gogus', kalin: 1, arma: 1 }).iki(s => t.koy(boru([[s * .078, .508, .112], [s * .045, .494, .132], [s * .012, .490, .138]], .006, 5, 5), '#ffce4a', { d: 'maden', k: 'gogus', kalin: 1.4, arma: 1 }));

  /* ================= EŞYALAR ================= */
  const L = {}, tanim = (kod, yuva, nadir, bolum, ad, kur, ek) => { L[kod] = Object.assign({ kod, yuva, nadir, bolum, ad, kur }, ek); };
  const ALTIN = '#ffc93c', ALTIN2 = '#ff9f2e', KREM = '#fff0d2';
  /* ---------- başlıklar ---------- */
  /* ejder gözü/kurbağa gözü gibi iri canlı göz */
  const goz = (t, x, y, z, r, o) => { o = o || {}; t.koy(elips(r, r, r * .8, 11, 8), o.ak || '#fffdf4', { yer: [x, y, z], don: [o.pit || 0, o.yaw || 0, 0], k: o.k, kalin: 1.8 }); const a = o.yaw || 0, b = o.pit || 0, f = r * .56, dx = sin(a) * cos(b), dz = cos(a) * cos(b), dy = -sin(b); t.koy(elips(r * .56, r * .66, r * .4, 9, 5), o.iris || '#2a1426', { yer: [x + dx * f, y + dy * f, z + dz * f], don: [b, a, 0], k: o.k, kalin: 0, d: o.d }); t.koy(elips(r * .2, r * .2, r * .16, 5, 4), '#ffffff', { yer: [x + dx * f * 1.6 - r * .2, y + dy * f * 1.5 + r * .28, z + dz * f * 1.55], k: o.k, kalin: 0, d: 'isik' }); };
  tanim('boynuz', 'baslik', 3, 'kor', 'Ejder Boynuzlu Başlık', t => {
    const K = kenarY(.872, .84, .70); t.koy(kubbe(K, { n: 30, pay: .03 }), ['#c4202e', '#ff5a3c'], { d: 'pul' }); t.koy(kenarSerit(K, .014, .035), ALTIN, { d: 'maden' });
    t.koy(elips(.105, .050, .072, 14, 10), ['#e23434', '#ff7a4a'], { yer: [0, .915, .172], don: [.22, 0, 0] }); // burun
    t.iki(s => { t.koy(elips(.014, .014, .010, 7, 6), '#5a1026', { yer: [s * .040, .935, .238], kalin: 0 }); goz(t, s * .098, .985, .110, .047, { iris: '#ffb52e', yaw: s * .25, pit: -.25 }); t.koy(elips(.018, .036, .016, 8, 6), '#2a1426', { yer: [s * .108, .996, .145], kalin: 0 }); t.koy(elips(.056, .020, .050, 10, 7), '#a8182c', { yer: [s * .100, 1.028, .105], don: [-.2, 0, s * -.35] });
      t.koy(boynuz([[s * .13, .955, -.03], [s * .215, 1.03, -.07], [s * .265, 1.15, -.09], [s * .235, 1.27, -.05]], .050, 10), (x, y) => RA.set('#ff9f2e').lerp(RB.set('#fff3cf'), yum(.98, 1.16, y)), { d: 'duz' });
      t.koy(yap(.15, .050, .5, .012), ['#ff8a3c', '#c4202e'], { yer: [s * .205, .87, -.06], don: [-.5, s * 1.9, s * -.35], d: 'damar' }); // kulak yüzgeci
      t.koy(boynuz([[s * .062, .888, .218], [s * .062, .862, .226]], .012, 3), '#fffbe8', { kalin: 1.2 }); });
    for (let i = 0; i < 5; i++) { const a = -.25 + i * .46, y = BAS.c[1] + cos(a) * .25, z = BAS.c[2] - sin(a) * .24; t.koy(boynuz([[0, 0, 0], [0, .05, -.012], [0, .098 - abs(i - 1.5) * .012, -.045]], .034, 5), [ALTIN2, ALTIN], { yer: [0, y - .01, z], don: [-a, 0, 0] }); }
  });

  const cember = (kenar, n, f, pay) => { for (let i = 0; i < n; i++) { const a = i / n * T2; f(a, i, kubNok(a, kenar(a), pay || 0)); } };
  tanim('yaprak', 'baslik', 0, 'orman', 'Yaprak Taç', t => {
    const K = kenarY(.895, .885, .85); t.koy(kenarSerit(K, .013, .02), '#8a5a2e', { d: 'ahsap' });
    cember(K, 12, (a, i, p) => { const on = i === 0, R1 = i % 3 === 1 ? ['#e8782a', '#ffc24a'] : i % 3 === 2 ? ['#2f9a44', '#8fe05a'] : ['#4fb83e', '#b8ee62']; t.koy(yap(on ? .155 : .118 + .02 * (i % 2), on ? .052 : .044, .7, .012, 6), R1, { d: 'damar', yer: [p[0], p[1] - .006, p[2]], don: [on ? .10 : .42, a, i % 2 ? .22 : -.22] }); }, .02);
    t.iki(s => { t.koy(elips(.020, .020, .020, 8, 6), '#ff4058', { yer: [s * .040, .902, .186], d: 'maden', kalin: 1.8 }); }); t.koy(elips(.023, .023, .023, 9, 7), '#ff2f4a', { yer: [0, .892, .192], d: 'maden', kalin: 1.8 });
  }, { acik: 1 });
  tanim('mantarsapka', 'baslik', 1, 'orman', 'Mantar Şapka', t => {
    const e = { don: [-.13, 0, 0], yer: [0, .872, -.035] }; t.koy(torna([[0, .225], [.075, .218], [.15, .185], [.215, .130], [.262, .068], [.282, .018], [.276, -.006], [.255, -.012]], 24), ['#d41f36', '#ff5a4a'], Object.assign({ d: 'duz' }, e));
    t.koy(torna([[.262, -.010], [.225, .012], [.17, .03]], 24), '#ffe6c0', Object.assign({ kalin: 0 }, e));
    [[0, .19, .062], [.95, .13, .046], [-.95, .14, .050], [2.0, .19, .052], [-2.1, .16, .056], [PI, .13, .048], [.02, .06, .044], [.62, .235, .036], [-1.55, .235, .038], [1.5, .06, .034], [-.5, .235, .030]].forEach(q => { const h = q[1], y = h === .235 ? .06 : h, x = Math.sqrt(max(0, 1 - Math.pow(y / .226, 1.75))) * .272; t.koy(elips(q[2], q[2], .014, 10, 5), '#fff6e2', { sira: 'YXZ', yer: rot([sin(q[0]) * x, y, cos(q[0]) * x], e), don: [-Math.atan2(y * 1.35, x) - .10, q[0], 0], kalin: 1.2 }); });
    goz(t, .062, .915, .238, .026, {}); goz(t, -.062, .915, .238, .026, {}); t.koy(boru([[-.022, .893, .252], [0, .884, .254], [.022, .893, .252]], .005, 4, 5), '#5a1026', { kalin: 0 });
  });
  function rot(p, e) { const a = e.don[0], y = p[1] * cos(a) - p[2] * sin(a), z = p[1] * sin(a) + p[2] * cos(a); return [p[0] + e.yer[0], y + e.yer[1], z + e.yer[2]]; }
  tanim('korsan', 'baslik', 2, 'koy', 'Korsan Şapkası', t => {
    const K = kenarY(.872, .872, .84); t.koy(kubbe(K, { pay: .02, kabar: (a, q) => .10 * (1 - q) }), ['#2a3a9a', '#4a63d8']); const D = a => (cos(a) > 0 ? .095 : .118) * Math.pow(abs(cos(a)), 1.3), H = [[.876, .212, .216, -.030], [.880, .262, .238, -.030], [.898, .325, .262, -.030]];
    t.koy(halkalar(H, 30, (a, q) => q * D(a)), ['#222c6c', '#3a49a4'], { kalin: 2.4 }); t.koy(halkalar(H.map(h => [h[0] + .010, h[1] - .010, h[2] - .010, h[3]]), 30, (a, q) => q * D(a), true), '#3a4cb8', { kalin: 0 });
    const N = []; for (let i = 0; i < 24; i++) { const a = i / 24 * T2; N.push([sin(a) * .325, .902 + D(a), -.030 + cos(a) * .262]); } t.koy(boru(N, .013, 40, 5, true), ALTIN, { d: 'maden' });
    t.koy(yildiz(.066, .018), '#ffe27a', { d: 'isik', yer: [0, .938, .232], don: [-.30, 0, 0] }); // yıldız arma
    t.koy(yap(.30, .058, 1.5, .014, 8), ['#ff3f5e', '#ffb0a0'], { d: 'damar', yer: [.17, .93, .04], don: [-.75, .5, -.55] }); t.koy(yap(.23, .046, 1.3, .012, 7), ['#ffb52e', '#fff0a8'], { d: 'damar', yer: [.185, .925, .075], don: [-.45, .8, -.75] }); t.koy(elips(.026, .026, .018), ALTIN, { d: 'maden', yer: [.185, .935, .09] });
  });
  tanim('deniz', 'baslik', 2, 'koy', 'Deniz Kabuğu Miğfer', t => {
    const K = kenarY(.875, .845, .74); t.koy(kubbe(K, { n: 40, m: 6, pay: .02, kabar: (a, q) => .030 * abs(sin(a * 8)) * yum(0, .5, q) }), ['#1fa8b8', '#7fe8dc'], { d: 'duz' }); t.koy(kenarSerit(K, .015, .045), '#fff0dc', { d: 'maden' });
    for (let i = -3; i < 4; i++) { const a = i * .34, h = .118 - abs(i) * .010; t.koy(elips(.029, h * .62, .018, 9, 7), ['#ff6f91', '#ffd9c8'], { yer: [-sin(-a) * h * .72, .925 + cos(a) * h * .72, .180 - abs(i) * .006], don: [-.12, 0, -a], kalin: 2 }); }
    t.koy(elips(.036, .036, .032, 12, 9), '#fffaf0', { d: 'maden', yer: [0, .912, .206] });
    t.iki(s => { const M = [[s * .19, .93, -.02], [s * .255, 1.02, -.03], [s * .275, 1.13, -.02]]; t.koy(boru(M, q => .024 - .008 * q, 7, 6), '#ff5a4e'); t.koy(elips(.022), '#ff8a70', { yer: M[2] }); t.koy(boru([[s * .240, 1.0, -.03], [s * .32, 1.06, -.05]], q => .018 - .005 * q, 4, 6), '#ff5a4e'); t.koy(elips(.018), '#ff8a70', { yer: [s * .322, 1.062, -.05] }); t.koy(boru([[s * .262, 1.06, -.03], [s * .222, 1.12, .01]], .013, 4, 6), '#ff5a4e'); t.koy(elips(.017), '#ff8a70', { yer: [s * .222, 1.122, .01] }); });
    t.koy(yildiz(.052, .016, 5, .5), ['#ff9f2e', '#ffd05a'], { yer: [-.150, .955, .125], don: [-.55, -.85, .2] });
  });
  tanim('baret', 'baslik', 1, 'ocak', 'Fenerli Baret', t => {
    const K = kenarY(.880, .870, .835); t.koy(kubbe(K, { pay: .035 }), ['#f2a51e', '#ffd84a'], { d: 'maden' }); for (const x of [-.075, 0, .075]) t.koy(boru([[x, .915, .180], [x * 1.05, .99, .09], [x * 1.05, 1.013 - abs(x) * .2, -.03], [x * 1.05, .985, -.15], [x, .90, -.225]], .016, 12, 5), '#e8901a', { d: 'maden', kalin: 1.8 });
    t.koy(halkalar([[.884, .225, .232, -.028], [.874, .262, .268, -.020], [.866, .258, .262, -.020], [.872, .222, .230, -.028]], 28, a => -.02 * (1 - cos(a)) * .5), '#ffc235', { d: 'maden' });
    t.koy(torna([[0, -.02], [.058, -.02], [.066, .0], [.066, .030], [.056, .040]], 14), '#7a4a2a', { d: 'maden', yer: [0, .945, .196], don: [PI / 2 - .25, 0, 0] }); t.koy(elips(.054, .054, .030, 12, 8), '#fff6b0', { d: 'isik', yer: [0, .954, .236], don: [-.25, 0, 0] });
    t.iki(s => { t.koy(kristal(.030, .11), ['#1f9ad8', '#9ff4ff'], { d: 'kristal', yer: [s * .190, .905, .02], don: [.05, 0, s * -.75] }); t.koy(kristal(.022, .075), ['#8a4bd8', '#e8b0ff'], { d: 'kristal', yer: [s * .185, .90, .075], don: [.35, 0, s * -.95] }); });
  });
  tanim('kristaltac', 'baslik', 3, 'ocak', 'Kristal Taç', t => {
    const K = kenarY(.888, .880, .85); t.koy(kenarSerit(K, .017, .02), ALTIN, { d: 'maden' });
    cember(K, 11, (a, i, p) => { const c = cos(a), h = .10 + .085 * max(0, c) + (i % 2 ? .0 : .035), M = i % 2 ? ['#2a9ae0', '#b8fbff'] : ['#8a3be0', '#f0b8ff']; t.koy(kristal(.030 + .010 * max(0, c), h, 6), M, { d: 'kristal', yer: [p[0], p[1] - .004, p[2]], don: [.30, a, 0] }); }, .03);
    t.koy(yildiz(.030, .012, 4, .4), '#fffbe0', { d: 'isik', yer: [0, .888, .222], kalin: 1.4 });
    for (let i = 0; i < 3; i++) { const a = i / 3 * T2; t.koy(kristal(.020, .060, 5), ['#3fd0ff', '#ffffff'], { d: 'kristal', k: 'hale', yer: [sin(a) * .13, 1.14, -.02 + cos(a) * .13], kalin: 1.6 }); }
  }, { acik: 1 });
  tanim('kanatli', 'baslik', 2, 'gok', 'Kanatlı Miğfer', t => {
    const K = kenarY(.872, .85, .74); t.koy(kubbe(K, { pay: .03 }), ['#3f7fd8', '#9fd4ff'], { d: 'maden' }); t.koy(kenarSerit(K, .016, .04), ALTIN, { d: 'maden' }); t.koy(boru([[0, .905, .196], [0, .99, .10], [0, 1.018, -.03], [0, .98, -.17], [0, .88, -.245]], .022, 12, 6), ALTIN, { d: 'maden' });
    t.koy(boynuz([[0, .935, .205], [0, .935, .245], [0, .905, .268]], .030, 5), ['#ff9f1e', ALTIN], { d: 'maden' }); t.koy(kristal(.022, .05, 6), ['#ff3f6a', '#ffb0c8'], { d: 'kristal', yer: [0, .955, .19], don: [-.2, 0, 0] });
    t.iki(s => { t.koy(elips(.046, .046, .026), ALTIN, { d: 'maden', yer: [s * .222, .915, .0], don: [0, s * PI / 2, 0] }); for (let i = 0; i < 5; i++) t.koy(yap(.31 - i * .045, .050, .35, .016, 6), i % 2 ? ['#8fc4ff', '#ffffff'] : ['#d6ebff', '#ffffff'], { d: 'damar', yer: [s * (.222 + .004 * i), .920 - i * .010, .014 - i * .012], don: [-.42, 0, s * -(.40 + i * .30)], sira: 'XYZ' }); });
  });
  tanim('sihirbaz', 'baslik', 3, 'kale', 'Yamalı Büyücü Şapkası', t => {
    const e = { yer: [0, .884, -.04], don: [-.16, 0, 0] }, ks = (x, y) => { const q = yum(1.02, 1.26, y); return { kafa: 1 - q, salla: q }; };
    t.koy(torna([[.17, .012], [.245, .020], [.315, .006], [.325, -.008], [.30, -.014], [.20, -.004]], 28).translate(0, 0, -.022), ['#4a22a8', '#6a3ad8'], Object.assign({}, e, { don: [-.21, 0, 0], olc: [1, 1, .92] }));
    t.koy(boru([[0, .885, -.045], [0, .97, -.055], [.004, 1.08, -.085], [.022, 1.19, -.13], [.070, 1.28, -.155], [.135, 1.305, -.150]], q => .226 * Math.pow(1 - q, .92) + .014, 14, 18), ['#4a22a8', '#a04cf0'], { d: 'yildiz', k: ks });
    t.koy(boru([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => { const a = i / 12 * T2; return rot([sin(a) * .205, .034, cos(a) * .205], e); }), .020, 28, 6, true), ALTIN, { d: 'maden' });
    t.koy(levha(ayS(.050), .018), '#ffe88a', { d: 'isik', yer: [0, .945, .185], don: [-.3, 0, .4] }); t.koy(yildiz(.055, .020), '#ffe25a', { d: 'isik', k: 'salla', yer: [.165, 1.262, -.145], don: [-.3, .2, .2] }); t.koy(boru([[.135, 1.305, -.150], [.155, 1.30, -.148]], .012, 3, 5), ALTIN, { k: 'salla' });
    t.koy(levha(sekil(q => { q.moveTo(-.032, -.03); q.lineTo(.034, -.034); q.lineTo(.030, .032); q.lineTo(-.030, .030); q.closePath(); }), .008), '#ff8a3c', { d: 'duz', yer: [-.110, 1.015, .055], don: [-.42, -.75, .25], k: ks }); t.koy(levha(kalpS(.026), .008), '#4fd06a', { yer: [.115, .995, .070], don: [-.42, .75, -.2], k: ks });
    for (let i = 0; i < 3; i++) { const a = i / 3 * T2; t.koy(yildiz(.024, .010), '#fff2a0', { d: 'isik', k: 'hale', yer: [sin(a) * .30, 1.06 + .03 * i, -.05 + cos(a) * .30], don: [0, a, 0], kalin: 1.2 }); }
  });
  tanim('kral', 'baslik', 4, 'kale', 'Altı Işıklı Altın Taç', t => {
    const K = kenarY(.876, .868, .835), RN = ['#ff4a5a', '#ff9f2e', '#ffe23a', '#4fe06a', '#3fb8ff', '#c06aff']; t.koy(kubbe(a => .885, { m: 5, n: 22, pay: .0, kabar: (a, q) => .05 * abs(cos(a * 3)) * sin(q * PI) }), ['#a01648', '#f0386a']);
    t.koy(halkalar([[.862, .232, .242, -.028], [.900, .236, .246, -.028], [.930, .244, .254, -.028]], 30, a => .012 * (cos(a) - 1) * .5), ['#ffae1e', '#ffe05a'], { d: 'maden' }); t.koy(halkalar([[.880, .222, .232, -.028], [.930, .238, .248, -.028]], 30, null, true), '#d9821a', { kalin: 0 }); t.koy(kenarSerit(K, .016, .06), '#fff3d8', {}); 
    for (let i = 0; i < 6; i++) { const a = i / 6 * T2, b = a + PI / 6, x = sin(a), z = cos(a), h = i ? .125 : .165; t.koy(torna([[0, h], [.012, h * .86], [.034, h * .42], [.058, 0]], 8, 1, .35), ['#ffb01e', '#ffe875'], { d: 'maden', yer: [x * .240, .915, -.028 + z * .250], don: [.16, a, 0] }); t.koy(elips(.025, .025, .025, 9, 7), RN[i], { d: 'isik', yer: [x * (.240 + h * .18), .928 + h, -.028 + z * (.250 + h * .18)] }); t.koy(kristal(.024, .05, 6), [RN[i], '#ffffff'], { d: 'kristal', yer: [x * .246, .877, -.028 + z * .256], don: [.05, a, 0], kalin: 1.5 }); t.koy(torna([[0, .07], [.010, .055], [.034, 0]], 7, 1, .4), ['#ffb01e', '#ffe875'], { d: 'maden', yer: [sin(b) * .242, .92, -.028 + cos(b) * .252], don: [.16, b, 0] }); t.koy(elips(.020, .020, .020, 8, 6), RN[i], { d: 'isik', k: 'hale', yer: [x * .19, 1.19 + .018 * (i % 2), -.02 + z * .19], kalin: 1.4 }); }
    t.koy(boru([[-.17, .99, -.03], [0, 1.09, -.03], [.17, .99, -.03]], .018, 10, 6), ALTIN, { d: 'maden' }); t.koy(yildiz(.055, .020), '#fff2a0', { d: 'isik', yer: [0, 1.125, -.03], don: [-.25, 0, 0] });
  });
  /* ---------- zırhlar ---------- */
  /* göğüs kabuğu: y .345-.50; omuz: yarım küre */
  const GH = [[.352, .124, .116, .000], [.375, .126, .124, .004], [.41, .122, .128, .006], [.445, .122, .126, .006], [.475, .122, .120, .004], [.497, .108, .108, .004]];
  const gogusluk = (t, renk, o) => { o = o || {}; const q = 1 + (o.pay || 0); t.koy(halkalar(GH.map(h => [h[0], h[1] * q, h[2] * q, h[3]]), 28), renk, { d: o.d, k: kGovde }); t.koy(halkalar([[.505, .098, .100, .004], [.500, .114 * q, .114 * q, .004], [.488, .118 * q, .118 * q, .004]], 24), o.kenar || ALTIN, { d: o.kd || 'maden', k: 'gogus', kalin: 1.6 }); };
  const etekL = (t, renk, o) => { const n = o.n || 8; for (let i = 0; i < n; i++) { const a = (i + .5) / n * T2, r = .128, x = sin(a) * r, z = cos(a) * r * .94; t.koy(o.f(i), renk, { d: o.d, k: kEtek, yer: [x, o.y || .345, z], don: [o.ac === undefined ? -.18 : o.ac, a, 0], sira: 'YXZ', kalin: o.kalin }); } };
  const omuz = (t, f) => t.iki((s, h) => { const n = t.L.length; f(s); const c = [s * .125, .505, -.004]; for (let i = n; i < t.L.length; i++) if (t.L[i].k === 'gogus') t.L[i].k = kOmuz(h); });
  /* yelpaze kabuk (tarak): n dilim, aşağıdan açılır */
  const tarak = (t, x, y, z, h, renk, o) => { o = o || {}; const n = o.n || 7; for (let i = 0; i < n; i++) { const a = (i - (n - 1) / 2) * (o.ac || .36), b = h * (1 - .05 * abs(i - (n - 1) / 2)); t.koy(elips(h * .235, b * .56, h * .17, 8, 6), renk, Object.assign({ kalin: 1.8, k: o.k, arma: o.arma }, { yer: [x + sin(a) * b * .55 * (o.cy || 1), y + cos(a) * b * .55, z + sin(a) * b * .55 * (o.sy || 0)], don: [o.pit || 0, o.yaw || 0, -a] })); } };
  tanim('keten', 'zirh', 0, 'orman', 'Başlangıç Yeleği', t => {
    gogusluk(t, ['#c98f4e', '#f0cd8a'], { kenar: '#8a5a2e', kd: 'ahsap' }); for (const y of [.385, .425, .465]) t.koy(elips(.017, .017, .011, 9, 6), '#8a4b2a', { d: 'ahsap', yer: [0, y, .137], k: kGovde, kalin: 1.4 });
    omuz(t, s => t.koy(elips(.070, .042, .070, 12, 7), ['#a8743a', '#e0b06a'], { yer: [s * .142, .520, -.004], don: [0, 0, s * -.6] })); t.koy(levha(sekil(q => { q.moveTo(-.026, -.022); q.lineTo(.026, -.026); q.lineTo(.024, .024); q.lineTo(-.024, .022); q.closePath(); }), .008), '#ff7a4a', { yer: [.066, .405, .118], don: [0, .55, .15], k: kGovde, kalin: 1.4 });
  }, { boya: { kumas: '#4fa04a', sus: '#ffd45a', pantolon: '#6a4a3a', deri: '#8a4b2a', atki: '#ff6a3c' } });
  tanim('yapraktan', 'zirh', 1, 'orman', 'Yapraktan Yelek', t => {
    gogusluk(t, ['#2f8a3e', '#7ed04e'], { d: 'tuy', kenar: '#8a5a2e', kd: 'ahsap' });
    omuz(t, s => { for (let i = 0; i < 4; i++) t.koy(yap(.165 - .014 * abs(i - 1.5), .048, .9, .012, 6), i % 2 ? ['#4fb83e', '#c8f06a'] : ['#2f9a44', '#8fe05a'], { d: 'damar', yer: [s * .105, .528, (i - 1.5) * .036 - .004], don: [(i - 1.5) * .32, 0, s * -1.35], sira: 'XYZ' }); t.koy(elips(.030, .034, .030, 9, 7), ['#a8602a', '#d89048'], { yer: [s * .118, .548, .0], d: 'ahsap' }); });
    etekL(t, ['#a8d84a', '#3f9a3e'], { n: 10, d: 'damar', y: .355, ac: -.30, f: i => yap(-(.150 + .018 * (i % 2)), .050, .35, .012, 5) }); t.koy(elips(.026, .030, .022, 9, 7), ['#8a4b2a', '#d89048'], { d: 'ahsap', yer: [0, .470, .132] }); t.koy(elips(.029, .012, .025, 9, 5), '#6a3a1e', { yer: [0, .492, .130] });
  }, { boya: { kumas: '#8fce4e', sus: '#ffe27a', pantolon: '#5a4a2e', deri: '#7a4a26', atki: '#ff8a3c' } });
  tanim('denizci', 'zirh', 1, 'koy', 'Denizci Ceketi', t => {
    const w = new THREE.Color('#fffaf0'), b = new THREE.Color('#2f6fd8'); gogusluk(t, (x, y, z, u, v) => w, { kenar: '#fff', kd: 'duz' }); for (const y of [.372, .410, .448]) t.koy(halkalar([[y - .009, .1295, .1305, .005], [y, .131, .1335, .005], [y + .009, .1295, .1305, .005]], 26), '#2f7fe8', { k: kGovde, kalin: 0 });
    t.koy(halkalar([[.548, .100, .092, .0], [.532, .132, .122, .0], [.500, .150, .142, .0], [.486, .146, .138, .0]], 28, (a, q) => -.030 * q * yum(.4, 1, abs(cos(a)))), ['#1f3f9a', '#3f6ae0'], { k: 'gogus' }); t.iki(s => t.koy(yap(-.105, .034, .1, .016, 5), ['#ff3f5a', '#ff7a7a'], { yer: [s * .008, .478, .142], don: [0, 0, s * .42], k: 'gogus', arma: 1 })); t.koy(elips(.022, .020, .018, 9, 7), '#ff3f5a', { yer: [0, .478, .150], k: 'gogus', arma: 1 });
    omuz(t, s => { t.koy(elips(.066, .026, .062, 12, 7), ALTIN, { d: 'maden', yer: [s * .150, .528, -.004], don: [0, 0, s * -.55] }); for (let i = 0; i < 5; i++) { const a = -1 + i * .5; t.koy(elips(.012, .026, .012, 6, 5), ALTIN2, { yer: [s * (.150 + cos(a) * .056), .488 - .004, sin(a) * .060 - .004], don: [0, 0, s * .25], kalin: 1.4 }); } });
  }, { boya: { kumas: '#3f86ee', sus: '#fff6e0', pantolon: '#f4ead2', deri: '#8a5230', atki: '#ff4a5a' } });
  tanim('kabukz', 'zirh', 2, 'koy', 'Sedef Kabuk Zırhı', t => {
    gogusluk(t, ['#2fb0b8', '#a8f0e0'], { kenar: '#fff0dc' }); tarak(t, 0, .372, .128, .100, ['#ff7f9a', '#ffe4d8'], { k: kGovde, sy: 0, ac: .34, arma: 1 }); t.koy(elips(.022, .022, .020, 10, 7), '#fffaf0', { d: 'maden', yer: [0, .375, .150], k: kGovde, arma: 1 });
    omuz(t, s => { for (let i = -2; i < 3; i++) { const a = i * .42; t.koy(elips(.029, .070, .024, 8, 6), ['#ff7f9a', '#fff0e4'], { yer: [s * (.165 + .012 * cos(a)), .528 - .012 * abs(i), sin(a) * .052 - .004], don: [a, 0, s * -(1.0 + .1 * abs(i))], sira: 'XYZ', kalin: 1.8 }); } t.koy(elips(.024, .024, .024, 9, 7), '#fffaf0', { d: 'maden', yer: [s * .118, .556, -.004] }); });
    etekL(t, ['#8fe8e0', '#1f9aa8'], { n: 9, y: .335, ac: -.22, f: i => elips(.046, .066, .016, 9, 7).translate(0, -.045, 0) });
  }, { boya: { kumas: '#1f8fb0', sus: '#ffe4c8', pantolon: '#2a4a7a', deri: '#c07a5a', atki: '#ff8aa0' } });
  tanim('tasplaka', 'zirh', 2, 'ocak', 'Taş Plaka Zırh', t => {
    const tas = (x, y, z, n) => sert(new THREE.SphereGeometry(1, n || 7, 5).scale(x, y, z)); gogusluk(t, ['#6a7088', '#aab4c8'], { kenar: '#4a5068', kd: 'duz' });
    t.koy(tas(.050, .042, .024), ['#7a82a0', '#c0cade'], { yer: [-.052, .450, .122], don: [0, -.3, .2], k: kGovde }); t.koy(tas(.050, .044, .024), ['#7a82a0', '#c8d2e4'], { yer: [.054, .446, .122], don: [0, .3, -.3], k: kGovde }); t.koy(tas(.058, .034, .022), ['#6a7290', '#aab4cc'], { yer: [0, .385, .128], k: kGovde }); t.koy(kristal(.026, .085, 6), ['#1fb0e8', '#c8fbff'], { d: 'kristal', yer: [0, .400, .146], don: [.12, 0, 0], k: kGovde, arma: 1 });
    omuz(t, s => { t.koy(tas(.088, .066, .082, 8), ['#6a7290', '#ccd6e8'], { yer: [s * .160, .515, -.004], don: [0, .4, s * -.4] }); t.koy(elips(.054, .020, .058, 9, 6), ['#4f9a3e', '#9ae05a'], { yer: [s * .150, .570, -.004], don: [0, 0, s * -.35], kalin: 1.4 }); t.koy(kristal(.026, .100, 6), ['#1fb0e8', '#c8fbff'], { d: 'kristal', yer: [s * .175, .555, .020], don: [.35, 0, s * -.55] }); t.koy(kristal(.020, .075, 6), ['#8a4bd8', '#f0c0ff'], { d: 'kristal', yer: [s * .195, .545, -.030], don: [-.4, 0, s * -.9] }); });
    etekL(t, ['#5a6280', '#a0aac4'], { n: 7, y: .325, ac: -.2, f: () => tas(.052, .058, .018, 6).translate(0, -.035, 0) });
  }, { boya: { kumas: '#5a6aa0', sus: '#5fe0ff', pantolon: '#3a3a5a', deri: '#6a5a5a', atki: '#3fc8ff' } });
  tanim('tuylu', 'zirh', 2, 'gok', 'Kartal Tüyü Zırh', t => {
    gogusluk(t, ['#8fc4f4', '#ffffff'], { d: 'tuy' }); t.koy(kristal(.028, .07, 6), ['#ff8a1e', '#ffe88a'], { d: 'kristal', yer: [0, .420, .135], k: kGovde, arma: 1 });
    t.iki(s => t.koy(yap(.105, .030, .3, .012, 5), [ALTIN2, '#ffe88a'], { d: 'damar', yer: [s * .008, .445, .136], don: [.0, s * .35, s * -1.05], k: 'gogus' }));
    omuz(t, s => { for (let i = 0; i < 5; i++) { const h = i - 2; t.koy(yap(.205 - .020 * abs(h), .040, .55, .014, 6), i % 2 ? ['#4f9af0', '#d8f0ff'] : ['#cfe6ff', '#ffffff'], { d: 'damar', yer: [s * .108, .522, h * .026 - .004], don: [h * .36, 0, s * -1.12], sira: 'XYZ' }); } t.koy(elips(.044, .034, .058, 10, 7), ALTIN, { d: 'maden', yer: [s * .122, .540, -.004], don: [0, 0, s * -.5] }); });
    etekL(t, ['#ffffff', '#5fa4ee'], { n: 9, d: 'damar', y: .355, ac: -.24, f: i => yap(-(.150 - .02 * (i % 2)), .048, .2, .012, 5) });
  }, { boya: { kumas: '#4f9af0', sus: '#ffd45a', pantolon: '#e8eefa', deri: '#c0803a', atki: '#ffffff' } });
  tanim('yildizli', 'zirh', 4, 'kale', 'Yıldız Şövalyesi Zırhı', t => {
    gogusluk(t, ['#2a2f9a', '#7a4cf0'], { d: 'maden', kd: 'gokkusagi', kenar: '#ffffff' }); t.koy(yildiz(.078, .024), '#ffe45a', { d: 'isik', yer: [0, .425, .142], don: [-.12, 0, 0], k: kGovde, arma: 1 });
    omuz(t, s => { t.koy(elips(.096, .060, .090, 14, 9), ['#ffa81e', '#ffe875'], { d: 'maden', yer: [s * .160, .512, -.004], don: [0, 0, s * -.45] }); t.koy(elips(.076, .046, .074, 12, 8), ['#3a34b8', '#8a5cff'], { d: 'yildiz', yer: [s * .170, .546, -.004], don: [0, 0, s * -.45] }); t.koy(yildiz(.062, .022), '#fff2a0', { d: 'isik', yer: [s * .222, .598, -.004], don: [-.2, s * .5, s * -.45] }); });
    etekL(t, (x, y, z, u, v) => v > .82 || y > -.02 ? RA.set('#ffce4a') : RA.set('#4a3cc8'), { n: 8, d: 'maden', y: .352, ac: -.24, f: () => yap(-.158, .060, .25, .016, 7) }); t.koy(elips(.034, .034, .016, 10, 7), '#ff6ac0', { d: 'kristal', yer: [0, .340, .150], k: 'govde' });
  }, { boya: { kumas: '#4438c0', sus: '#ffe45a', pantolon: '#2a2560', deri: '#e8a02e', atki: '#ff7ac8' } });
  tanim('ejderpul', 'zirh', 3, 'kor', 'Ejder Pulu Zırh', t => {
    gogusluk(t, ['#b0162c', '#ff5640'], { d: 'pul' });
    t.koy(elips(.062, .062, .022, 14, 10), ALTIN, { d: 'maden', yer: [0, .428, .126], k: kGovde, arma: 1 }); t.koy(elips(.044, .044, .024, 12, 9), ['#ff7a1e', '#ffe45c'], { d: 'isik', yer: [0, .428, .134], k: kGovde, kalin: 1.2, arma: 1 });
    omuz(t, s => { t.koy(elips(.078, .062, .080, 14, 9), ['#a8182c', '#ff5a3c'], { d: 'pul', yer: [s * .148, .510, -.004], don: [0, 0, s * -.55] }); t.koy(elips(.064, .040, .064, 12, 8), ['#ff7a2e', ALTIN], { d: 'maden', yer: [s * .148, .545, -.004], don: [0, 0, s * -.55] }); for (let i = -1; i < 2; i++) t.koy(boynuz([[0, 0, 0], [s * .022, .050, 0], [s * .062, .092 - abs(i) * .018, 0]], .022, 6), ['#ff9f2e', '#fff3cf'], { yer: [s * (.165 + .006 * abs(i)), .552 - .008 * abs(i), i * .044 - .004], don: [i * .35, 0, 0] }); });
    etekL(t, ['#8e1230', '#e8362e'], { n: 8, d: 'damar', y: .352, f: () => yap(-.135, .058, .25, .014, 5) });
  }, { boya: { kumas: '#d8402e', sus: '#ffb52e', pantolon: '#4a2440', deri: '#6a2a2e', atki: '#ffb02e' } });
  /* ---------- pelerinler ---------- */
  function kanatlar(t, c0, c1, O) {
    t.iki((s, h) => { // kanat: kök (s*.055,.47,-.135); üç parmaklı zar
      const K = V(s * .055, .47, -.135), U = [[.50, .30], [.56, .02], [.44, -.20], [.22, -.27], [.02, -.20]].map(q => [q[0] * O, q[1] * O]), D = [.20, .30], P = [], C = [], I = [], uv = [], n = 6, dilim = U.length - 1, sut = dilim * 4;
      for (let y = 0; y < 2; y++) for (let i = 0; i <= n; i++) for (let j = 0; j <= sut; j++) { const q = j / 4, a = min(dilim - 1, Math.floor(q)), f = q - a, r = i / n, cek = 1 - .22 * sin(f * PI) * r, x = kar(U[a][0], U[a + 1][0], f) * cek, yy = kar(U[a][1], U[a + 1][1], f) * cek, b = kar(D[0], 0, j / sut) * (1 - r) * sin(r * PI) * 0; P.push(K.x + s * (x * r + b), K.y + yy * r + .20 * O * sin(r * PI) * (1 - j / sut), K.z - .05 * sin(r * PI) + (y ? .006 : -.006)); uv.push(j / sut, r); }
      const S = (n + 1) * (sut + 1); for (let y = 0; y < 2; y++) for (let i = 0; i < n; i++) for (let j = 0; j < sut; j++) { const a = y * S + i * (sut + 1) + j, b = a + sut + 1; if ((s > 0) === (y === 0)) I.push(a, a + 1, b, a + 1, b + 1, b); else I.push(a, b, a + 1, a + 1, b, b + 1); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(I); g.computeVertexNormals(); t.koy(g, (x, y, z, u, v) => RA.set(c0).lerp(RB.set(c1), v), { d: 'kanat', k: 'kan_' + h, kalin: 2.4 });
      const ker = (u, r0) => { const N = []; for (let i = 0; i <= 5; i++) { const r = i / 5; N.push([K.x + s * U[u][0] * r, K.y + U[u][1] * r + .20 * O * sin(r * PI) * (1 - u / dilim), K.z - .05 * sin(r * PI)]); } t.koy(boru(N, q => r0 * (1 - .65 * q) + .003, 8, 6), ['#ffb01e', '#ffe875'], { d: 'maden', k: 'kan_' + h, kalin: 1.8 }); }; ker(0, .024); ker(1, .013); ker(2, .012); ker(3, .011); t.koy(boynuz([[.27, .355], [.29, .41], [.33, .435]].map(q => [K.x + s * q[0] * O, K.y + q[1] * O, K.z - .05]), .020 * O, 4), '#fff3cf', { k: 'kan_' + h });
    });
  }
  const diz = (n, k) => u => 1 - k * abs(cos(u * PI * n)), sivri = (n, k) => u => 1 - k * (1 - abs(((u * n) % 1) * 2 - 1)), tokaT = toka;
  /* mendil: tek eşya, giyen sınıfın renginde (savaşçı kırmızı benekli · büyücü mor yıldızlı · karma turkuaz benekli) */
  const mendil = (t, a, b, astar, d) => { pelerin(t, { renk: [a, b], astar, d, boy: .31, w0: .13, w1: .17, m: 8, n: 16, etek: u => .42 + .72 * (1 - Math.pow(abs(2 * u - 1), 1.1)) }); t.iki(s => t.koy(yap(.075, .026, .4, .012, 5), [a, b], { yer: [s * .006, .500, .134], don: [.4, 0, s * -1.7], k: 'gogus' })); t.koy(elips(.018, .018, .016, 8, 6), a, { yer: [0, .500, .142], k: 'gogus' }); };
  tanim('mendil', 'pelerin', 0, 'orman', 'Benekli Mendil', t => mendil(t, '#e8344a', '#ff5a5a', '#ffd0a0', 'benek'));
  const RENKLI = { 'mendil@buyucu': { yuva: 'pelerin', kur: t => mendil(t, '#8a3ad0', '#b45cf0', '#ffb0e4', 'yildizm') }, 'mendil@karma': { yuva: 'pelerin', kur: t => mendil(t, '#12a0a4', '#3fd0c8', '#ffc09a', 'benek') } }, TN = kod => L[kod] || RENKLI[kod];
  const sinifi = sec => { if (sec && sec.sinif) return sec.sinif; for (const y of ['zirh', 'baslik', 'silah']) { const c = sec && sec[y], k = c && c.kod || c, e = L[k] && L[k].sinif ? L[k] : window.ESYA && ESYA.liste && ESYA.liste[k]; if (e && e.sinif) return e.sinif; } try { return window.SINIF && SINIF.simdi ? SINIF.simdi() : null; } catch (x) { return null; } }, renkli = (kod, sec) => kod === 'mendil' && RENKLI['mendil@' + sinifi(sec)] ? 'mendil@' + sinifi(sec) : kod;
  tanim('yapp', 'pelerin', 1, 'orman', 'Yaprak Pelerin', t => {
    pelerin(t, { renk: ['#8fdc4a', '#1f8a40'], astar: '#ffd05a', d: 'tuy', boy: .45, w1: .25, n: 24, etek: sivri(4, .17), yaka: '#8a5a2e', yakaD: 'ahsap' }); for (let i = -2; i < 3; i++) t.koy(yap(.115, .042, .8, .012, 5), i % 2 ? ['#ff9a2e', '#ffd05a'] : ['#3fa83e', '#b8ee62'], { d: 'damar', yer: [i * .045, .575 - .006 * abs(i), -.125 + .014 * abs(i)], don: [.55, PI - i * .45, 0], k: 'gogus' }); toka(t, '#ff4a4a', 'maden');
  });
  tanim('yelken', 'pelerin', 1, 'koy', 'Yamalı Yelken Pelerin', t => {
    const A = new THREE.Color('#fff2d6'), B = new THREE.Color('#ff5a55'); const o = { renk: ['#fff2d6', '#fff2d6'], astar: '#5fc0f0', boy: .46, w1: .265, n: 24, m: 12, d: 'duz', etek: diz(2, .09), yaka: '#d8a860', yakaD: 'ahsap', serit: [A, B] }; pelerin(t, o); tokaT(t, '#5fd0ff');
    pelLevha(t, o, .32, .62, .066, '#4fb0f0', 'kare'); pelLevha(t, o, .70, .36, .052, '#ffc93c', 'yildiz');
  });
  tanim('yarasa', 'pelerin', 2, 'ocak', 'Yarasa Kanadı', t => {
    pelerin(t, { renk: ['#a05cf0', '#4a2488'], astar: '#ff8ac0', d: 'kanat', boy: .48, w0: .135, w1: .33, n: 24, etek: u => 1 - .26 * Math.pow(abs(sin(u * PI * 4)), .8) }); t.iki(s => { t.koy(boynuz([[s * .10, .555, -.095], [s * .150, .615, -.115], [s * .158, .690, -.125]], .032, 6), ['#5a2ea0', '#b07af4'], { k: 'gogus' }); }); toka(t, '#c07bff');
  });
  tanim('kartalp', 'pelerin', 3, 'gok', 'Kartal Tüyü Pelerin', t => {
    pelerin(t, { renk: ['#fff0cc', '#a8541c'], astar: '#ffb84a', d: 'tuy', boy: .48, w1: .29, n: 28, etek: diz(5, .12), yaka: '#fff6e4' }); t.iki(s => { for (let i = 0; i < 4; i++) t.koy(yap(.175 - .016 * i, .038, .5, .012, 6), i % 2 ? ['#c07a3a', '#ffe0a0'] : ['#ffffff', '#ffe9c0'], { d: 'damar', yer: [s * (.095 + .008 * i), .562 - i * .010, -.105 + .030 * i], don: [-.85 + i * .25, 0, s * -(.75 + .18 * i)], sira: 'XYZ', k: 'gogus' }); }); toka(t, '#ffb52e', 'isik');
  });
  tanim('alevp', 'pelerin', 3, 'kor', 'Alev Pelerin', t => {
    pelerin(t, { renk: ['#ff9a2e', '#b01840'], astar: '#ffb03c', d: 'alev', boy: .49, w1: .28, n: 30, etek: u => 1 - .20 * (.5 + .5 * cos(u * PI * 10)) - .06 * abs(sin(u * PI * 3)), yaka: '#8a1438' }); t.iki(s => { for (let i = 0; i < 3; i++) t.koy(boynuz([[s * (.05 + .035 * i), .565, -.120 + .018 * i], [s * (.06 + .045 * i), .615, -.135 + .018 * i], [s * (.05 + .055 * i), .670 - .018 * i, -.130 + .018 * i]], .022, 5), ['#ff4a2a', '#ffe45c'], { d: 'isik', k: 'gogus' }); }); toka(t, '#ffe45c', 'isik');
  });
  tanim('ejderkanatp', 'pelerin', 4, 'kale', 'Ejder Kanadı', t => {
    pelerin(t, { renk: ['#1fc8a0', '#0f6a80'], astar: '#ffc93c', d: 'pul', boy: .44, w1: .22, n: 22, etek: sivri(3, .16), yaka: ALTIN, yakaD: 'maden' }); toka(t, '#5fffd0', 'isik');
    kanatlar(t, '#0f8a8a', '#6af0b0', 1);
  });
  tanim('geceyildiz', 'pelerin', 3, 'kale', 'Gece Yıldızı Pelerini', t => {
    pelerin(t, { renk: ['#5a2fb8', '#1f2a86'], astar: '#ff7ac0', d: 'yildiz', yaka: '#2b2f96', boy: .47, w1: .255, etek: u => 1 - .055 * abs(sin(u * PI * 4)) }); toka(t, '#ffe45c', 'isik');
    t.koy(levha(ayS(.030), .010), '#ffe9a0', { d: 'isik', k: 'gogus', yer: [0, .575, -.158], don: [0, PI, 0], kalin: 1.4 });
  });
  /* ---------- tılsımlar ---------- */
  /* tılsım: boyunda iri kolye + omuz üstünde uçan eşi. f(t, olcek, ek) parçaları 0 noktasında kurar */
  const TIP = V(0, .455, .150);
  function kolye(t, ip, f) {
    const n = t.L.length, koy0 = t.koy, taban = (olc, yer, k, giy) => { t.koy = function (g, r, o) { o = Object.assign({}, o); const y = o.yer || [0, 0, 0], s = o.olc || 1; o.yer = [yer[0] + y[0] * olc, yer[1] + y[1] * olc, yer[2] + y[2] * olc]; o.olc = Array.isArray(s) ? s.map(q => q * olc) : s * olc; o.k = k; o.giy = giy; o.kalin = (o.kalin === undefined ? KON : o.kalin) * (giy === 'ikon' ? 1 : .8); return koy0.call(t, g, r, o); }; };
    t.koy(boru([[-.085, .520, .100], [-.055, .490, .132], [0, .474, .144], [.055, .490, .132], [.085, .520, .100]], .0075, 12, 5), ip, { k: 'gogus', giy: true, kalin: 1.2 });
    taban(.046, [TIP.x, TIP.y, TIP.z], 'gogus', true); f(t); taban(.078, [0, 0, 0], 'ucan', false); f(t); t.koy = koy0;
  }
  const tilsim = (kod, nadir, bolum, ad, ip, f) => tanim(kod, 'tilsim', nadir, bolum, ad, t => kolye(t, ip, f));
  tilsim('cingirak', 0, 'orman', 'Altın Çıngırak', '#e8344a', q => { q.koy(torna([[0, .86], [.26, .80], [.48, .50], [.60, .0], [.78, -.36], [.86, -.52], [.72, -.56], [.0, -.46]], 14), ['#ffa81e', '#ffe875'], { d: 'maden' }); q.koy(elips(.22, .22, .22, 8, 6), '#8a4b2a', { yer: [0, -.62, 0] }); q.koy(boru([[-.18, .80, 0], [0, 1.12, 0], [.18, .80, 0]], .075, 6, 5), ALTIN, { d: 'maden' }); q.iki(s => q.koy(yap(.62, .22, .5, .08, 5), ['#ff4a5a', '#ff8a7a'], { yer: [0, .84, .16], don: [.3, 0, s * -1.25] })); });
  tilsim('inci', 1, 'koy', 'İnci Tılsımı', '#5fd0e0', q => { for (let i = -3; i < 4; i++) { const a = i * .38; q.koy(elips(.24, .62, .17, 8, 6), ['#ff7f9a', '#ffe4d8'], { yer: [sin(a) * .58, -.38 + cos(a) * .62, -.14], don: [0, 0, -a], kalin: 1.8 }); } q.koy(elips(.44, .44, .40, 12, 9), ['#d8e8ff', '#ffffff'], { d: 'isik', yer: [0, -.22, .22] }); });
  tilsim('dis', 2, 'kor', 'Ejder Dişi', '#8a4b2a', q => { q.koy(boynuz([[0, .55, 0], [.06, .0, 0], [-.06, -.55, .04], [-.42, -1.02, .06]], .46, 9), ['#ffffff', '#ffe2a8']); q.koy(torna([[.0, .82], [.36, .78], [.52, .60], [.52, .34], [.42, .24]], 12), ['#ffa81e', '#ffe875'], { d: 'maden' }); q.koy(elips(.18, .18, .14, 8, 6), '#ff4a2a', { d: 'isik', yer: [0, .56, .50] }); });
  tilsim('pusula', 2, 'ocak', 'Altın Pusula', '#8a4b2a', q => { q.koy(torna([[0, -.16], [.80, -.16], [.92, -.04], [.92, .10], [.80, .20], [.70, .14]], 18), ['#ffa81e', '#ffe05a'], { d: 'maden', don: [PI / 2, 0, 0] }); q.koy(elips(.72, .72, .12, 16, 5), '#eafcff', { yer: [0, 0, .06], kalin: 0 }); q.koy(levha(yildizS(.64, .16, 4), .08, .03), '#5fc8f0', { yer: [0, 0, .20], kalin: 0 }); q.koy(torna([[0, .58], [.15, 0]], 4, 1, .5), '#ff3f4a', { yer: [0, 0, .28], don: [0, 0, -.6], kalin: 1 }); q.koy(torna([[0, .58], [.15, 0]], 4, 1, .5), '#3a4a7a', { yer: [0, 0, .28], don: [0, 0, PI - .6], kalin: 1 }); q.koy(elips(.12, .12, .10, 7, 5), ALTIN, { d: 'maden', yer: [0, 0, .30], kalin: 1 }); q.koy(boru([[-.18, .90, 0], [0, 1.24, 0], [.18, .90, 0]], .08, 6, 5), ALTIN, { d: 'maden' }); });
  tilsim('yayli', 2, 'ocak', 'Yaylı Şaka Tılsımı', '#a06af0', q => { const N = []; for (let i = 0; i <= 22; i++) { const a = i / 22 * T2 * 2.75; N.push([cos(a) * .34, -1.0 + i / 22 * .85, sin(a) * .34]); } q.koy(boru(N, .085, 30, 5), '#8fe0ff', { d: 'maden', kalin: 1.6 }); q.koy(torna([[0, -1.16], [.44, -1.16], [.50, -1.06], [.44, -.96], [0, -.96]], 12), '#a06af0'); q.koy(elips(.60, .56, .54, 12, 9), ['#ff9a1e', '#ffe05a'], { yer: [0, .32, 0] }); q.iki(s => { q.koy(elips(.12, .17, .08, 7, 6), '#3a1a30', { yer: [s * .20, .42, .50], kalin: 0 }); }); q.koy(boru([[-.20, .16, .52], [0, .06, .56], [.20, .16, .52]], .045, 5, 5), '#3a1a30', { kalin: 0 }); });
  tilsim('mercanh', 1, 'koy', 'Mercan Kalp', '#fff0dc', q => { q.koy(levha(kalpS(.82), .34, .18), ['#ff3f6a', '#ff9aa0'], { d: 'maden' }); q.koy(levha(kalpS(.40), .16, .08), '#ffd0d8', { d: 'isik', yer: [0, .02, .30], kalin: 0 }); q.iki(s => { q.koy(boru([[s * .62, .50, -.05], [s * .92, .82, -.05], [s * .94, 1.16, -.05]], .10, 5, 6), '#ff7a4e'); q.koy(boru([[s * .84, .74, -.05], [s * 1.20, .86, -.05]], .085, 3, 6), '#ff7a4e'); }); });
  tilsim('simsekt', 3, 'gok', 'Şimşek Tılsımı', '#3f5ad0', q => { q.koy(levha(sekil(s => { s.moveTo(.18, 1.1); s.lineTo(-.66, -.10); s.lineTo(-.10, -.10); s.lineTo(-.30, -1.1); s.lineTo(.68, .22); s.lineTo(.12, .22); s.lineTo(.56, 1.1); s.closePath(); }), .24, .10), ['#ffb01e', '#fff27a'], { d: 'isik' }); q.koy(torna([[.78, -.07], [.92, -.07], [.96, 0], [.92, .07], [.78, .07]], 20), '#5f8aff', { d: 'maden', don: [PI / 2, 0, 0], yer: [0, 0, -.10] }); });
  tilsim('buzt', 3, 'kor', 'Buz Çiçeği Tılsımı', '#dff6ff', q => { for (let i = 0; i < 6; i++) { const a = i / 6 * T2; q.koy(kristal(.20, 1.02, 5), ['#3fb0f0', '#eaffff'], { d: 'kristal', don: [0, 0, -a], kalin: 1.8 }); for (const s of [-1, 1]) q.koy(kristal(.10, .40, 4), ['#7fd8ff', '#ffffff'], { d: 'kristal', yer: [sin(a) * .56, cos(a) * .56, 0], don: [0, 0, -a + s * .85], kalin: 1.2 }); } q.koy(elips(.24, .24, .22, 9, 7), '#ffffff', { d: 'isik' }); });
  { const yum_ = (q, a, b) => { q.koy(torna([[0, 1.0], [.22, .93], [.46, .62], [.64, .12], [.66, -.20], [.54, -.56], [.30, -.76], [0, -.82]], 14), a, { d: 'benek' }); q.koy(torna([[.60, .22], [.70, .16], [.72, .04], [.69, -.08], [.62, -.12]], 14), ALTIN, { d: 'maden', kalin: 1.4 }); q.koy(yildiz(.24, .12), '#fff6b0', { d: 'isik', yer: [0, .06, .70], kalin: 1 }); };
    tanim('ikiz', 'tilsim', 4, 'kale', 'İkiz Yumurta Tılsımı', t => { const A = ['#1fb0c8', '#8ff4e0'], B = ['#e84a9a', '#ffc0e0'], iki = (q, o) => { const k = q.koy, c = (dx, R1) => { q.koy = function (g, r, p) { p = Object.assign({}, p); const y = p.yer || [0, 0, 0]; p.yer = [y[0] * o + dx, y[1] * o, y[2] * o]; p.olc = o; return k.call(q, g, r, p); }; yum_(q, R1); }; c(-.52, A); c(.52, B); q.koy = k; };
      const n = t.L.length; kolye(t, '#ffd45a', q => iki(q, .72)); t.L.forEach((x, i) => { if (i >= n && x.k === 'ucan') x.giy = 'ikonluk'; }); for (const [k, R1] of [['ucan', A], ['ucan2', B]]) { const k0 = t.koy; t.koy = function (g, r, p) { p = Object.assign({}, p); const y = p.yer || [0, 0, 0]; p.yer = y.map(z => z * .085); p.olc = .085; p.k = k; p.giy = true; return k0.call(t, g, r, p); }; yum_(t, R1); t.koy = k0; }
    }); }
  tanim('yonca', 'tilsim', 1, 'orman', 'Dört Yapraklı Yonca', t => kolye(t, '#8a4b2a', q => {
    for (let i = 0; i < 4; i++) q.koy(levha(kalpS(.50), .20, .10), ['#7be04e', '#1f9a48'], { don: [0, 0, i * PI / 2 + PI / 4], yer: [-sin(i * PI / 2 + PI / 4) * .56, cos(i * PI / 2 + PI / 4) * .56, 0], d: 'duz' });
    q.koy(boru([[0, 0, 0], [.10, -.6, 0], [.34, -1.12, 0]], .085, 6, 6), '#2f9a3e'); q.koy(elips(.24, .24, .20, 10, 8), ALTIN, { d: 'maden', yer: [0, 0, .12] });
  }));


  /* ================= ÜÇ SINIF: başlangıç giysisi + takım (başlık, zırh, pelerin) =================
     Uzaktan ayrım: savaşçı altın-turuncu, geniş omuz, geriye yatık boynuz · büyücü mor-pembe, uzun cübbe, sivri külah, hilal · karma turkuaz-mercan, ince, yana açılan tüyler */
  const SV = { sinif: 'savasci' }, BU = { sinif: 'buyucu' }, KA = { sinif: 'karma' }, TK = o => Object.assign({ takim: o.sinif }, o);
  const cubbe = (t, renk, o) => { o = o || {}; const son = o.son || .100, R = o.r || .190, H = []; for (let i = 0; i < 6; i++) { const q = i / 5; H.push([kar(.350, son, q), kar(.122, R, Math.pow(q, .8)), kar(.118, R * .94, Math.pow(q, .8)), .002]); } const dal = (a, q) => .010 * q * q * cos(a * 7);
    t.koy(halkalar(H, 28, dal), renk, { d: o.d, k: kEtek }); const N = []; for (let i = 0; i < 28; i++) { const a = i / 28 * T2; N.push([sin(a) * R, son + dal(a, 1), .002 + cos(a) * R * .94]); } t.koy(boru(N, .011, 34, 5, true), o.kenar || ALTIN, { d: 'maden', k: kEtek, kalin: 1.6 }); };
  const yen = (t, renk, o) => t.iki((s, h) => { const A = [s * .186, .400, -.003], B = [s * .262, .323, -.001], N = [0, .5, 1].map(q => [kar(A[0], B[0], q), kar(A[1], B[1], q), -.002]); t.koy(boru(N, q => .047 + (o.g || .032) * q * q, 5, 12), renk, { d: o.d, k: 'kol_alt_' + h }); t.koy(boru([0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i / 8 * T2, R = .048 + (o.g || .032), x = cos(a) * R * .74, z = sin(a) * R; return [B[0] + s * x, B[1] + x * .98, z - .001]; }), .009, 16, 5, true), o.kenar || ALTIN, { d: 'maden', k: 'kol_alt_' + h, kalin: 1.4 }); });
  /* alın bağı: saçın ölçülmüş çevresine yapışan ince kumaş şerit (önde kâkülün üstünde, arkada ensede alçak); tepe ve saç açık kalır. S: [y, yarı en, ön z, arka z] */
  const SAC = [[.72, .200, .100, -.240], [.765, .203, .178, -.241], [.81, .197, .180, -.231], [.84, .189, .178, -.211], [.87, .180, .167, -.186], [.90, .158, .150, -.170]];
  const sacNok = (a, y, pay) => { let i = 0; while (i < SAC.length - 2 && y > SAC[i + 1][0]) i++; const A = SAC[i], B = SAC[i + 1], q = kis((y - A[0]) / (B[0] - A[0]), 0, 1), x = kar(A[1], B[1], q), o = kar(A[2], B[2], q), r = kar(A[3], B[3], q), m = (o + r) / 2, h = (o - r) / 2; return [sin(a) * (x + pay), y, m + cos(a) * (h + pay)]; };
  const bantY = kenarY(.815, .795, .752);
  function bant(t, renk, h) {
    const n = az(36, .8, 26), K = [[-.5, -.012], [-.42, .009], [0, .013], [.42, .009], [.5, -.012]], P = [], U = [], I = []; K.forEach((k, i) => { for (let j = 0; j <= n; j++) { const a = j / n * T2 - PI, y = bantY(a); const p = sacNok(a, y, k[1]); P.push(p[0], y + k[0] * h, p[2]); U.push(j / n, i / 4); } });
    for (let i = 0; i < 4; i++) for (let j = 0; j < n; j++) { const a = i * (n + 1) + j, b = a + n + 1; I.push(a, a + 1, b, a + 1, b + 1, b); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); t.koy(dikis(g, n, 5), renk, { kalin: 1.6 });
  }
  /* ---- savaşçı ---- */
  tanim('sv_ilkb', 'baslik', 0, 'orman', 'Savaşçı Alın Bağı', t => {
    bant(t, ['#e8541e', '#ff8a2e'], .034); const f = sacNok(0, .817, .014); t.koy(torna([[0, -.010], [.036, -.010], [.041, 0], [.034, .010], [0, .013]], 14), ALTIN, { d: 'maden', yer: f, don: [PI / 2 - .10, 0, 0] }); t.koy(yildiz(.021, .010, 4, .45), '#fff6d0', { d: 'isik', yer: [0, .819, f[2] + .014], don: [-.10, 0, 0], kalin: 1.2 });
    t.iki(s => { const p = sacNok(s * 1.45, .808, 0); t.koy(elips(.040, .040, .024, 10, 7), ALTIN, { d: 'maden', yer: sacNok(s * 1.45, .808, .006), don: [0, s * 1.45, 0], kalin: 1.8 }); t.koy(boynuz([p, [s * .262, .885, .010], [s * .300, .985, -.005], [s * .278, 1.065, .015]], .038, 8), (x, y) => RA.set('#a8602a').lerp(RB.set('#ffe6b0'), yum(.86, .98, y)), {}); t.koy(yap(.17, .034, .5, .012, 6), ['#ffa03a', '#e8541e'], { yer: [s * .016, .762, -.262], don: [-2.35, s * .35, 0] }); }); t.koy(elips(.030, .026, .022, 8, 6), '#e8541e', { yer: [0, .765, -.258] });
  }, Object.assign({ acik: 1, alinBag: 1 }, SV));
  tanim('sv_ilk', 'zirh', 0, 'orman', 'Savaşçı Yeleği', t => {
    gogusluk(t, ['#c4561e', '#ff9a3a'], { kenar: ALTIN }); for (const s of [1, -1]) t.koy(boru([[s * .095, .485, .062], [s * .02, .428, .134], [s * -.075, .368, .108]], .013, 9, 5), '#7a4426', { d: 'ahsap', k: kGovde, kalin: 1.6 }); t.koy(elips(.030, .030, .016, 11, 7), ALTIN, { d: 'maden', yer: [0, .418, .142], k: kGovde, arma: 1 });
    omuz(t, s => { t.koy(elips(.086, .048, .082, 12, 8), ['#8a4b26', '#d08a48'], { d: 'ahsap', yer: [s * .156, .522, -.004], don: [0, 0, s * -.5] }); t.koy(elips(.034, .024, .034, 9, 6), ALTIN, { d: 'maden', yer: [s * .176, .562, -.004], don: [0, 0, s * -.5] }); });
  }, Object.assign({ boya: { kumas: '#f07a24', sus: '#ffd45a', pantolon: '#5a3426', deri: '#8a4b2a', atki: '#d8342e' } }, SV));
  tanim('sv_baslik', 'baslik', 3, 'kor', 'Ejder Şövalyesi Miğferi', t => {
    const K = kenarY(.876, .830, .70); t.koy(kubbe(K, { pay: .035 }), ['#f0941a', '#ffdc5a'], { d: 'maden' }); t.koy(kenarSerit(K, .016, .045), '#b81e34', { d: 'maden' });
    t.koy(halkalar([[.884, .230, .243, -.027], [.914, .217, .230, -.027], [.944, .184, .196, -.027]], 28, a => .034 * Math.pow(max(0, cos(a)), 6)), ['#a81830', '#e8403a'], { d: 'pul', kalin: 1.8 });
    t.koy(boynuz([[0, .920, .205], [0, .965, .262], [0, 1.045, .285]], .036, 7), ['#ffb02e', '#fff3cf'], { d: 'maden' }); // burun boynuzu
    t.iki(s => { t.koy(boynuz([[s * .165, .955, .03], [s * .235, 1.04, -.07], [s * .270, 1.10, -.21], [s * .245, 1.19, -.34]], .054, 11), (x, y) => RA.set('#b81e34').lerp(RB.set('#ffe9b0'), yum(.98, 1.14, y)), {}); t.koy(elips(.034, .020, .016, 9, 6), '#fff27a', { d: 'isik', yer: [s * .092, .938, .200], don: [-.15, s * .42, s * .38], kalin: 1.6 });
      for (let i = 0; i < 2; i++) t.koy(yap(.150 - .035 * i, .046, .4, .013, 5), ['#e8403a', '#ffb03a'], { d: 'kanat', yer: [s * .215, .895 - .035 * i, -.06 - .02 * i], don: [-.7 - .3 * i, 0, s * -(1.05 + .35 * i)], sira: 'XYZ' }); });
    for (let i = 0; i < 5; i++) { const a = -.15 + i * .42, h = .145 - .018 * i; t.koy(yap(h, .046, -.9, .016, 6), ['#d8202c', '#ff8a2e'], { d: 'isik', yer: [0, BAS.c[1] + cos(a) * .246, BAS.c[2] - sin(a) * .235], don: [-a * .62 + .15, 0, 0] }); } // alev ibik
  }, TK(SV));
  tanim('sv_zirh', 'zirh', 3, 'ocak', 'Ejder Şövalyesi Zırhı', t => {
    gogusluk(t, ['#f0941a', '#ffd84a'], { d: 'maden', kenar: '#b81e34' });
    const Y = o => Object.assign({ k: kGovde, arma: 1 }, o); t.koy(elips(.062, .050, .034, 12, 8), ['#c41e34', '#ff5a3a'], Y({ d: 'pul', yer: [0, .418, .128] })); t.iki(s => { t.koy(elips(.013, .009, .008, 7, 5), '#fff27a', Y({ d: 'isik', yer: [s * .026, .438, .158], don: [0, 0, s * .4], kalin: 1 })); t.koy(boynuz([[s * .040, .452, .140], [s * .066, .478, .138], [s * .070, .500, .134]], .013, 4), '#fff3cf', Y({ kalin: 1.2 })); }); // göğüste ejder yüzü
    omuz(t, s => { t.koy(elips(.106, .064, .100, 13, 8), ['#e8861a', '#ffe06a'], { d: 'maden', yer: [s * .172, .512, -.004], don: [0, 0, s * -.42] }); t.koy(elips(.084, .050, .080, 11, 7), ['#b01a30', '#f04a3a'], { d: 'pul', yer: [s * .182, .548, -.004], don: [0, 0, s * -.42] }); for (let i = -1; i < 2; i++) t.koy(boynuz([[0, 0, 0], [s * .035, .050, 0], [s * .088, .076 - .014 * abs(i), 0]], .024, 5), ['#ffb02e', '#fff3cf'], { yer: [s * (.212 - .008 * abs(i)), .570, i * .052 - .004], don: [0, s * i * -.35, 0] }); });
    etekL(t, (x, y, z, u, v) => v > .80 ? RA.set('#ffd84a') : RA.set('#c4243a'), { n: 8, d: 'maden', y: .354, ac: -.26, f: () => yap(-.150, .062, .25, .016, 6) });
    t.iki((s, h) => { const N = q => [kar(s * .193, s * .276, q), kar(.393, .309, q), -.002]; for (const [q, R] of [[.25, .050], [.62, .047]]) t.koy(boru([N(q - .16), N(q + .16)], R, 2, 10), ['#f0941a', '#ffdc5a'], { d: 'maden', k: 'kol_alt_' + h, kalin: 1.6 }); });
  }, TK(Object.assign({ boya: { kumas: '#d83a24', sus: '#ffe05a', pantolon: '#5a1e2e', deri: '#c0641e', atki: '#ff8a1e' } }, SV)));
  tanim('sv_pelerin', 'pelerin', 3, 'gok', 'Ejder Şövalyesi Pelerini', t => {
    const o = { renk: ['#e0382c', '#9a142c'], astar: '#ffc84a', d: 'pul', boy: .49, w0: .135, w1: .30, n: 24, etek: sivri(3, .20), yaka: '#ffc93c', yakaD: 'maden' }; pelerin(t, o); toka(t, '#ff4a2a', 'isik');
    pelLevha(t, o, .5, .46, .088, '#fff0a0', sekil(q => { q.moveTo(0, -1); q.bezierCurveTo(-.95, -.8, -1, .05, -.55, .5); q.bezierCurveTo(-.5, .15, -.35, .1, -.25, .15); q.bezierCurveTo(-.45, .6, -.15, 1.0, .10, 1.3); q.bezierCurveTo(.1, .9, .30, .75, .42, .45); q.bezierCurveTo(.5, .6, .55, .7, .55, .85); q.bezierCurveTo(1.05, .2, 1, -.75, 0, -1); }), 'isik');
    t.iki(s => { for (let i = 0; i < 2; i++) t.koy(boynuz([[s * (.085 + .04 * i), .565, -.105 + .03 * i], [s * (.110 + .05 * i), .612, -.128 + .03 * i], [s * (.120 + .065 * i), .655 - .02 * i, -.150 + .03 * i]], .021, 5), ['#ffb02e', '#fff3cf'], { k: 'gogus' }); });
  }, TK(SV));
  /* ---- büyücü ---- */
  const hilalS = r => sekil(s => { s.absarc(0, 0, r, .927, T2 - .927, false); s.absarc(r * .42, 0, r * .82, T2 - 1.349, 1.349, true); });
  const kulah = (t, N, r, renk, d, ek) => t.koy(boru(N, q => r * Math.pow(1 - q, .85) + .015, 11, 16), renk, Object.assign({ d, k: (x, y) => { const q = yum(1.00, 1.16, y); return { kafa: 1 - q, salla: q }; } }, ek));
  tanim('bu_ilkb', 'baslik', 0, 'orman', 'Çırak Büyücü Külahı', t => {
    kulah(t, [[0, .880, -.035], [0, .99, -.050], [.030, 1.085, -.085], [.105, 1.135, -.115], [.185, 1.105, -.120]], .222, ['#8a3ad0', '#d070f0'], 'yildiz'); const K = kenarY(.886, .884, .862); t.koy(kenarSerit(K, .029, .02), ['#ff8ad0', '#ffc8ec'], {});
    t.koy(elips(.040), '#fff2a0', { d: 'isik', yer: [.196, 1.092, -.120], k: 'salla' }); t.koy(levha(ayS(.036), .014), '#ffe88a', { d: 'isik', yer: [0, .955, .176], don: [-.40, 0, .4], kalin: 1.6 });
  }, BU);
  tanim('bu_ilk', 'zirh', 0, 'orman', 'Çırak Büyücü Cübbesi', t => {
    gogusluk(t, ['#8a3ad0', '#b45cf0'], { kenar: '#ffb0e4', kd: 'duz' }); cubbe(t, ['#7a30c0', '#8a3ad0'], { son: .135, r: .172, kenar: '#ffb0e4' }); yen(t, ['#a050e0', '#8a3ad0'], { g: .020, kenar: '#ffb0e4' });
    for (const y of [.385, .432]) t.koy(yildiz(.020, .010), '#ffe88a', { d: 'isik', yer: [0, y, .138], k: kGovde, kalin: 1.2, arma: 1 });
    omuz(t, s => t.koy(elips(.074, .040, .074, 11, 7), ['#ff8ad0', '#ffc8ec'], { yer: [s * .142, .522, -.004], don: [0, 0, s * -.6] }));
  }, Object.assign({ boya: { kumas: '#8a3ad0', sus: '#ffb0e4', pantolon: '#5a2a98', deri: '#a04ac0', atki: '#ff7ac8' } }, BU));
  tanim('bu_baslik', 'baslik', 3, 'kor', 'Yıldız Bahçesi Külahı', t => {
    const K = kenarY(.884, .850, .735); t.koy(kubbe(K, { pay: .035 }), ['#5a24b0', '#a848f0'], { d: 'yildizg' }); t.koy(kenarSerit(K, .025, .045), ['#ff7ad0', '#ffd0f0'], {});
    kulah(t, [[0, .935, -.060], [0, 1.045, -.090], [-.020, 1.150, -.150], [-.085, 1.225, -.225], [-.175, 1.215, -.265]], .176, ['#8a34d8', '#ff7ae0'], 'yildiz'); t.koy(yildiz(.062, .024), '#fff2a0', { d: 'isik', k: 'salla', yer: [-.205, 1.175, -.262], don: [-.3, 0, .3] });
    t.koy(levha(hilalS(.118), .026, .008), ['#ffb83a', '#fff0a0'], { d: 'isik', yer: [0, 1.050, .165], don: [-.30, 0, PI / 2] }); t.koy(kristal(.026, .070, 6), ['#ff5ac8', '#ffe0ff'], { d: 'kristal', yer: [0, 1.020, .176], don: [-.30, 0, 0], kalin: 1.6 }); // alında hilal
    t.iki(s => { t.koy(yildiz(.036, .014), '#ffe45a', { d: 'isik', yer: [s * .150, .925, .152], don: [-.30, s * .75, s * -.2], kalin: 1.6 }); t.koy(boru([[s * .205, .872, .100], [s * .222, .800, .106], [s * .220, .735, .096]], .007, 6, 5), ALTIN, { d: 'maden', kalin: 1.2 }); t.koy(yildiz(.030, .014), '#ffd0f0', { d: 'isik', yer: [s * .222, .712, .098], don: [0, s * .4, 0], kalin: 1.4 }); });
  }, TK(BU));
  tanim('bu_zirh', 'zirh', 3, 'ocak', 'Yıldızlı Cübbe', t => {
    gogusluk(t, ['#5a24b0', '#a848f0'], { d: 'maden', kenar: '#ffd45a' }); cubbe(t, (x, y, z, u, v) => RA.set('#8a38dc').lerp(RB.set('#e85cc8'), v), { d: 'yildizg', son: .088, r: .205 }); yen(t, ['#ff8ad8', '#8a38dc'], { g: .040, kenar: '#ffd45a' });
    t.koy(halkalar([[.556, .112, .104, -.004], [.590, .150, .150, -.022], [.602, .162, .166, -.030]], 26, (a, q) => (.050 * q) * yum(.3, -1, cos(a)) - .060 * q * yum(.2, 1, cos(a))), ['#7a30d0', '#ff8ad8'], { k: 'gogus', kalin: 2 }); t.koy(halkalar([[.556, .108, .100, -.004], [.588, .143, .142, -.022], [.600, .155, .158, -.030]], 26, (a, q) => (.050 * q) * yum(.3, -1, cos(a)) - .060 * q * yum(.2, 1, cos(a)), true), '#ffd0f4', { k: 'gogus', kalin: 0 }); // dik yaka
    t.koy(levha(ayS(.050), .018), '#ffe88a', { d: 'isik', yer: [0, .425, .140], don: [-.1, 0, PI / 2], k: kGovde, arma: 1 });
    omuz(t, s => { t.koy(elips(.088, .044, .086, 12, 7), ['#ff7ad0', '#ffd0f0'], { yer: [s * .152, .520, -.004], don: [0, 0, s * -.55] }); t.koy(yildiz(.044, .018), '#fff2a0', { d: 'isik', yer: [s * .190, .562, .010], don: [-.45, s * .3, s * -.45] }); });
  }, TK(Object.assign({ boya: { kumas: '#7a30cc', sus: '#ffd45a', pantolon: '#5a2098', deri: '#b04ad0', atki: '#ff7ad0' } }, BU)));
  tanim('bu_pelerin', 'pelerin', 3, 'gok', 'Gece Bahçesi Pelerini', t => {
    const o = { renk: ['#ff6ac8', '#4a22a8'], astar: '#ffc0f0', d: 'yildiz', boy: .50, w0: .135, w1: .30, n: 26, etek: u => 1 - .09 * abs(sin(u * PI * 5)), yaka: '#ffd0f0' }; pelerin(t, o); toka(t, '#ff8ae0', 'isik'); pelLevha(t, o, .5, .42, .098, '#fff0a0', 'ay', 'isik');
  }, TK(BU));
  /* ---- karma ---- */
  const tuyR = ['#ff6a4e', '#ffc09a'], tuyM = ['#14a8a8', '#9ff4e4'], tuyA = ['#ffd45a', '#fff6cc'];
  tanim('ka_ilkb', 'baslik', 0, 'orman', 'Gezgin Alın Bağı', t => {
    bant(t, ['#ff5a44', '#ff8a6a'], .034); t.koy(elips(.028, .028, .018, 9, 7), ['#14a8a8', '#8ff0e0'], { d: 'kristal', yer: sacNok(0, .817, .014) });
    const p = sacNok(1.35, .805, .004); t.koy(yap(.270, .050, .5, .014, 7), tuyM, { d: 'damar', yer: p, don: [-.45, 0, -.42], sira: 'XYZ' }); t.koy(yap(.215, .045, .5, .013, 6), tuyR, { d: 'damar', yer: [p[0], p[1], p[2] - .024], don: [-.62, 0, -.84], sira: 'XYZ' }); t.koy(yap(.165, .038, .5, .012, 5), tuyA, { d: 'damar', yer: [p[0], p[1], p[2] - .040], don: [-.80, 0, -1.25], sira: 'XYZ' }); t.koy(elips(.034, .034, .024, 9, 6), ALTIN, { d: 'maden', yer: sacNok(1.35, .805, .012), don: [0, 1.35, 0] });
    t.iki(s => t.koy(yap(.15, .032, .5, .011, 5), ['#ff8a6a', '#ff5a44'], { yer: [s * .015, .762, -.262], don: [-2.4, s * .4, 0] })); t.koy(elips(.026, .024, .020, 8, 6), '#ff5a44', { yer: [0, .765, -.258] });
  }, Object.assign({ acik: 1, alinBag: 1 }, KA));
  tanim('ka_ilk', 'zirh', 0, 'orman', 'Gezgin Ceketi', t => {
    gogusluk(t, ['#1a9aa0', '#5fdccc'], { kenar: '#fff0d2', kd: 'duz' }); t.koy(boru([[-.100, .492, .055], [-.030, .440, .132], [.055, .385, .132], [.118, .352, .050]], .021, 11, 6), ['#ff5a44', '#ff8a6a'], { k: kGovde, kalin: 1.8 }); t.koy(elips(.022, .022, .014, 9, 6), ALTIN, { d: 'maden', yer: [-.018, .428, .152], k: kGovde, arma: 1 });
    omuz(t, s => { if (s > 0) for (let i = 0; i < 3; i++) t.koy(yap(.150, .040, .6, .013, 5), i % 2 ? tuyR : tuyM, { d: 'damar', yer: [.108, .526, (i - 1) * .038 - .004], don: [(i - 1) * .34, 0, -1.15], sira: 'XYZ' }); else t.koy(elips(.066, .038, .066, 10, 7), ['#ff5a44', '#ff9a7a'], { yer: [-.142, .520, -.004], don: [0, 0, .6] }); });
  }, Object.assign({ boya: { kumas: '#1fb0b0', sus: '#ff7a5e', pantolon: '#f0e2c4', deri: '#a8603a', atki: '#ff5a44' } }, KA));
  tanim('ka_baslik', 'baslik', 3, 'kor', 'Rüzgâr Gezgini Tacı', t => {
    const K = kenarY(.876, .860, .78); t.koy(kubbe(K, { pay: .025 }), ['#0f9298', '#6fe8d8'], { d: 'tuy' }); t.koy(kenarSerit(K, .020, .035), ['#ff5a44', '#ff8a6a'], {});
    for (let i = 0; i < 6; i++) { const a = -.45 + i * .40, h = .235 - .012 * abs(i - 2); t.koy(yap(h, .050, -.75, .016, 6), i % 2 ? tuyM : tuyR, { d: 'damar', yer: [0, BAS.c[1] + cos(a) * .245, BAS.c[2] - sin(a) * .235], don: [-a - .25, 0, 0] }); } // baş üstünde tüy yelesi
    t.iki(s => { for (let i = 0; i < 4; i++) t.koy(yap(.255 - .035 * i, .044, .35, .015, 6), i % 2 ? tuyA : i ? tuyR : tuyM, { d: 'damar', yer: [s * (.205 + .004 * i), .905 - .010 * i, .02 - .014 * i], don: [-.60, 0, s * -(.62 + .30 * i)], sira: 'XYZ' }); t.koy(elips(.036, .036, .024, 10, 7), ALTIN, { d: 'maden', yer: [s * .222, .905, .024], don: [0, s * 1.2, 0] }); });
    t.koy(boynuz([[0, .905, .200], [0, .900, .250], [0, .872, .268]], .034, 5), [ALTIN2, ALTIN], { d: 'maden' }); t.iki(s => t.koy(elips(.022, .015, .012, 8, 5), '#fff6c0', { d: 'isik', yer: [s * .062, .930, .196], don: [0, s * .3, s * .35], kalin: 1.6 }));
  }, TK(KA));
  tanim('ka_zirh', 'zirh', 3, 'ocak', 'Rüzgâr Gezgini Zırhı', t => {
    gogusluk(t, ['#0f9298', '#7ff0e0'], { d: 'tuy', kenar: '#ff6a4e', kd: 'duz' }); t.koy(kristal(.030, .080, 6), ['#ff5a44', '#ffe0c8'], { d: 'kristal', yer: [0, .398, .140], don: [.1, 0, 0], k: kGovde, arma: 1 }); t.iki(s => t.koy(yap(.100, .028, .3, .012, 5), tuyA, { d: 'damar', yer: [s * .010, .440, .136], don: [0, s * .35, s * -1.0], k: 'gogus', arma: 1 }));
    omuz(t, s => { for (let i = 0; i < 5; i++) { const h = i - 2; t.koy(yap(.215 - .020 * abs(h), .042, .5, .014, 5), [tuyM, tuyR, tuyA, tuyR, tuyM][i], { d: 'damar', yer: [s * .108, .526, h * .028 - .004], don: [h * .38, 0, s * -.98], sira: 'XYZ' }); } t.koy(elips(.046, .034, .060, 10, 7), ALTIN, { d: 'maden', yer: [s * .124, .545, -.004], don: [0, 0, s * -.5] }); });
    for (let i = 0; i < 10; i++) { const a = (i + .5) / 10 * T2; t.koy(yap(-(.165 - .025 * (i % 2)), .046, .25, .012, 5), i % 2 ? ['#ffc09a', '#ff6a4e'] : ['#9ff4e4', '#14a8a8'], { d: 'damar', k: kEtek, yer: [sin(a) * .126, .355, cos(a) * .120], don: [-.28, a, 0] }); }
    t.iki((s, h) => { for (let i = 0; i < 2; i++) t.koy(yap(.105, .026, .4, .010, 4), i ? tuyR : tuyM, { d: 'damar', yer: [s * (.262 - .02 * i), .345 + .02 * i, -.012], don: [-.5 + i * .5, 0, s * (-.30 - .4 * i)], sira: 'XYZ', k: 'kol_alt_' + h }); });
  }, TK(Object.assign({ boya: { kumas: '#14a0a4', sus: '#ff8a6a', pantolon: '#f4e6ca', deri: '#d0743e', atki: '#ff5a44' } }, KA)));
  tanim('ka_pelerin', 'pelerin', 3, 'gok', 'Rüzgâr Gezgini Pelerini', t => {
    const o = { renk: ['#ff6a4e', '#12a0a4'], astar: '#fff0cc', d: 'tuy', boy: .50, w0: .13, w1: .27, n: 30, m: 12, renkF: (u, v) => v < .50 ? '#12a0a4' : v < .667 ? '#7fe8d8' : v < .834 ? '#ffe2b0' : '#ff6a4e', etek: u => (1 - .40 * Math.pow(max(0, 1 - abs(2 * u - 1) * 2.0), .9)) * (1 - .08 * abs(cos(u * PI * 7))), yaka: '#ff6a4e' }; pelerin(t, o); toka(t, '#5ff0e0', 'isik'); // kırlangıç kuyruğu
    t.iki(s => { for (let i = 0; i < 3; i++) t.koy(yap(.170 - .02 * i, .038, .5, .012, 5), [tuyM, tuyA, tuyR][i], { d: 'damar', yer: [s * (.095 + .010 * i), .562 - i * .010, -.105 + .030 * i], don: [-.85 + i * .25, 0, s * -(.75 + .2 * i)], sira: 'XYZ', k: 'gogus' }); });
  }, TK(KA));
  /* üç parça takılınca eklenen canlı ayrıntı: savaşçıda altın ejder kanatları (vuruşta açılır), büyücüde çevresinde dönen takımyıldız, karmada tüylü rüzgâr halkası */
  const TAMAM = {
    savasci(t) { kanatlar(t, '#d82a2c', '#ff7a34', .78); },
    buyucu(t) { const N = []; for (let i = 0; i < 28; i++) { const a = i / 28 * T2; N.push([sin(a) * .43, .018 * sin(a * 3), cos(a) * .43]); } t.koy(boru(N, .0055, 48, 4, true), '#ffc0f0', { d: 'isik', k: 'halka', kalin: 0 }); for (let i = 0; i < 6; i++) { const a = i / 6 * T2, y = .018 * sin(a * 3); if (i) t.koy(yildiz(i % 2 ? .046 : .032, .018), i % 2 ? '#fff2a0' : '#ff9ae4', { d: 'isik', k: 'halka', yer: [sin(a) * .43, y, cos(a) * .43], don: [0, a, .2], kalin: 1.6 }); else t.koy(levha(ayS(.062), .022), '#ffe88a', { d: 'isik', k: 'halka', yer: [0, y, .43], kalin: 1.8 }); } },
    karma(t) { for (let j = 0; j < 3; j++) { const a0 = j / 3 * T2, N = []; for (let i = 0; i <= 8; i++) { const a = a0 + i / 8 * 1.55, R = .40 + .03 * sin(i / 8 * PI); N.push([sin(a) * R, -.06 + .15 * i / 8, cos(a) * R]); } t.koy(boru(N, q => .003 + .013 * sin(PI * q), 12, 5), ['#5ff0e0', '#ffffff'], { d: 'isik', k: 'halka', kalin: 0 }); const a = a0 + 1.72; t.koy(yap(.135, .034, .5, .012, 5), [tuyR, tuyM, tuyA][j], { d: 'damar', k: 'halka', yer: [sin(a) * .40, .08, cos(a) * .40], don: [1.45, a + PI / 2, .3], kalin: 1.8 }); } }
  };
  const TAKMA = { ejderbas: 'sv_baslik', ejderzirh: 'sv_zirh', ejderpel: 'sv_pelerin', yildizbas: 'bu_baslik', yildizcubbe: 'bu_zirh', yildizpel: 'bu_pelerin', ruzgarbas: 'ka_baslik', ruzgarzirh: 'ka_zirh', ruzgarpel: 'ka_pelerin' }, ko = g => { const c = g && g.kod || g; return TAKMA[c] || c; }; // eski adlar da çalışır
  const TPAR = {}, tamamParca = c => TPAR[c] || (TPAR[c] = (() => { const t = new Topla(); t.kemik = 'gogus'; try { TAMAM[c](t); } catch (x) { MV.hata(x, 'giysi takım ' + c); } return t.L; })());
  function takimMi(g) { if (!g) return null; const a = L[ko(g.baslik)], b = L[ko(g.zirh)], c = L[ko(g.pelerin)]; return a && b && c && a.takim && a.takim === b.takim && a.takim === c.takim ? a.takim : null; }

  /* ================= KURMA ================= */
  const PARCA = {}, parcalar = kod => PARCA[kod] || (PARCA[kod] = (() => { const t = new Topla(), e = TN(kod); t.kemik = e.yuva === 'baslik' ? 'kafa' : 'gogus'; try { e.kur(t); } catch (x) { MV.hata(x, 'giysi ' + kod); } e.pel = t.pel; return t.L; })());
  /* düzey 1-3 (yıldız tozu): giysi gözle görülür zenginleşir. başlık: kenarda ışıyan taşlar, 3'te başın üstünde dönen yıldızlar · zırh: kemer taşları, 3'te omuz yıldızları · pelerin: kumaşa işlenen ışıklı yıldızlar · tılsım: uçan eşin çevresinde yıldızlar */
  const DUZ = {}, TAS = ['#5ff0ff', '#ff8ae4', '#ffe45a'];
  function duzeyParca(kod, n) {
    const a = kod + n; if (DUZ[a]) return DUZ[a]; const e = TN(kod), t = new Topla(); parcalar(kod); const renk = TAS[n - 1];
    if (e.yuva === 'baslik') { for (let i = 0; i < n; i++) t.iki(s => { const q = s * (.62 + i * .42), bag = e.alinBag, p = bag ? sacNok(q, bantY(q), .013) : kubNok(q, .895, .085), b = bag ? .017 : .021 + .003 * n; t.koy(elips(b, b, bag ? .012 : .018, 8, 6), renk, { d: 'isik', k: 'kafa', yer: p, don: [0, q, 0], kalin: 1.6 }); }); if (n > 2) for (let i = 0; i < 4; i++) { const q = i / 4 * T2; t.koy(yildiz(.030, .012, 4, .4), '#fffbe0', { d: 'isik', k: 'hale', yer: [sin(q) * .33, .985 + .02 * (i % 2), -.02 + cos(q) * .33], don: [0, q, 0], kalin: 1.2 }); } }
    else if (e.yuva === 'zirh') { for (let i = 0; i < n; i++) t.iki(s => { const q = s * (.42 + i * .40); t.koy(elips(.018 + .003 * n, .018 + .003 * n, .016, 8, 6), renk, { d: 'isik', k: 'govde', yer: [sin(q) * .150, .350, cos(q) * .146], don: [0, q, 0], kalin: 1.6 }); }); if (n > 2) t.iki((s, h) => t.koy(yildiz(.040, .016), '#fff6b0', { d: 'isik', k: kOmuz(h), yer: [s * .150, .600, .035], don: [-.5, s * .3, 0], kalin: 1.6 })); }
    else if (e.yuva === 'pelerin' && e.pel) { const M = [[.22, .74], [.78, .74], [.5, .80], [.32, .55], [.68, .55], [.16, .42], [.84, .42]].slice(0, 1 + 2 * n); for (const q of M) pelLevha(t, e.pel, q[0], min(q[1], (e.pel.etek ? e.pel.etek(q[0]) : 1) * .84), .024 + .005 * n, '#fff6b0', 'yildiz', 'isik'); }
    else if (e.yuva === 'tilsim' && kod !== 'ikiz') for (let i = 0; i < n; i++) { const q = i / n * T2 + PI / 2; t.koy(yildiz(.030, .012), renk, { d: 'isik', k: 'ucan', yer: [cos(q) * .135, sin(q) * .135, 0], kalin: 1.4 }); }
    else if (kod === 'ikiz') for (const k of ['ucan', 'ucan2']) for (let i = 0; i < n; i++) { const q = i / n * T2; t.koy(yildiz(.022, .010), renk, { d: 'isik', k, yer: [sin(q) * .10, .02, cos(q) * .10], don: [0, q, 0], kalin: 1.2 }); }
    return DUZ[a] = t.L;
  }
  function olustur(kod, sec) {
    kod = renkli(ko(kod), sec); const e0 = TN(kod), dz = kis(sec && sec.duzey | 0, 0, 3); let e = e0; if (e && dz) e = (e0.duzeyli || (e0.duzeyli = {}))[dz] || (e0.duzeyli[dz] = { yuva: e0.yuva, boya: e0.boya, geo: null }); if (!e) return { yuva: null, grup: null, boy: 0, govdeBoya: null, guncelle() { } };
    if (!e.geo) { e.geo = birlestir(parcalar(kod).filter(x => x.giy !== true).concat(dz ? duzeyParca(kod, dz) : [])); e.geo.computeBoundingBox(); const b = e.geo.boundingBox, c = b.getCenter(V()), s = b.getSize(V()); e.geo.translate(-c.x, -c.y, -c.z); e.geo.computeBoundingSphere(); e.geo.computeBoundingBox(); e.boy = max(s.x, s.y, s.z) * 1.65; }
    const grup = new THREE.Group(), a = new THREE.Mesh(e.geo, mat()); a.add(new THREE.Mesh(MV.sadeGeo(e.geo), knt())); a.children[0].name = 'kontur'; a.scale.setScalar(1.65); grup.add(a); if (e.yuva === 'pelerin') a.rotation.y = PI; // pelerinin süslü yüzü öne
    return { yuva: e.yuva, grup, boy: e.boy, govdeBoya: e.boya || null, guncelle(dt) { uT.value += dt || 0; } };
  }
  /* giyen kişi başına durum */
  const BOS = ['baslik', 'zirh', 'pelerin', 'tilsim'], v1 = V(), v2 = V(), v3 = V(), v4 = V(), q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), mi = new THREE.Matrix4(), mb = new THREE.Matrix4();
  function kur(k) {
    let gm = null; k.grup.traverse(o => { if (!gm && o.isSkinnedMesh && o.name !== 'kontur' && /govde/.test(o.name)) gm = o; }); if (!gm) return null;
    const S = gm.skeleton, ad = {}, kemik = S.bones.slice(), ters = S.boneInverses.slice(); kemik.forEach((b, i) => ad[b.name] = i); const kok = S.bones[ad.kok] || S.bones[0], G = { k, gm, ad, ag: null, key: '', kok: kok.parent, t: 0, nok: [], din: {}, ilk: true };
    const ekle = (n, p, ust) => { const b = new THREE.Bone(); b.name = n; ad[n] = kemik.length; kemik.push(b); ters.push(new THREE.Matrix4().makeTranslation(-p.x, -p.y, -p.z)); if (ust) { mb.copy(S.boneInverses[ad[ust]]).multiply(mi.makeTranslation(p.x, p.y, p.z)).decompose(b.position, b.quaternion, b.scale); b.userData.q0 = b.quaternion.clone(); S.bones[ad[ust]].add(b); } else { b.position.copy(p); G.kok.add(b); } return b; };
    for (let i = 0; i < SIR; i++) for (let j = 0; j < SUT; j++) { const p = pelNok(j / (SUT - 1), i / (SIR - 1), {}); G.nok.push({ i, j, r: p, p: p.clone(), w: p.clone(), o: p.clone(), b: ekle('p' + i + j, p) }); }
    for (const n of G.nok) n.qr = yonler(G, n, 'r', new THREE.Quaternion()).clone().invert(); G.ucan = ekle('ucan', V(0, 0, 0)); G.uw = V(); G.ucan2 = ekle('ucan2', V(0, 0, 0)); G.kanL = ekle('kan_L', V(.055, .47, -.135), 'gogus'); G.kanR = ekle('kan_R', V(-.055, .47, -.135), 'gogus'); G.halka = ekle('halka', V(0, 0, 0)); G.hale = ekle('hale', V(0, 1.0, -.02), 'kafa'); G.salla = ekle('salla', V(0, 1.0, -.03), 'kafa');
    G.isk = new THREE.Skeleton(kemik, ters); G.bag = []; const N = G.nok, bag = (a, b, s) => G.bag.push([a, b, a.r.distanceTo(b.r), s]); for (const n of N) { const s = N[(n.i) * SUT + n.j + 1], a = N[(n.i + 1) * SUT + n.j]; if (a) bag(n, a, 1); if (n.j < SUT - 1) { bag(n, s, .8); if (a) { bag(n, N[(n.i + 1) * SUT + n.j + 1], .3); bag(s, a, .3); } } const u = N[(n.i + 2) * SUT + n.j]; if (u) bag(n, u, .10); }
    if (k.u) { G.boya0 = {}; for (const a of ['uK1', 'uK2', 'uK3', 'uK4', 'uK5']) if (k.u[a]) G.boya0[a] = k.u[a].value.clone(); }
    const once = k.guncelle; k.guncelle = function (dt, hx, hz) { once.call(k, dt, hx, hz); try { oynat(G, dt); } catch (e) { if (!G.bozuk) { G.bozuk = 1; MV.hata(e, 'giysi'); } } }; return G;
  }
  const LR = ['L', 'R'], mx = new THREE.Matrix4(), xa = V(), ya = V(), za = V();
  function yonler(G, n, a, q) { const N = G.nok, u = N[max(0, n.i - 1) * SUT + n.j][a], d = N[min(SIR - 1, n.i + 1) * SUT + n.j][a], l = N[n.i * SUT + max(0, n.j - 1)][a], r = N[n.i * SUT + min(SUT - 1, n.j + 1)][a]; ya.copy(u).sub(d).normalize(); xa.copy(r).sub(l); xa.addScaledVector(ya, -xa.dot(ya)); if (xa.lengthSq() < 1e-8) xa.set(1, 0, 0); xa.normalize(); za.crossVectors(xa, ya); return q.setFromRotationMatrix(mx.makeBasis(xa, ya, za)); }
  function it(p, m, r) { v4.copy(p).sub(m); const d = v4.lengthSq(); if (d < r * r && d > 1e-9) p.addScaledVector(v4, r / Math.sqrt(d) - 1); }
  function itKap(p, a, b, r) { v3.copy(b).sub(a); const t = kis(v4.copy(p).sub(a).dot(v3) / (v3.lengthSq() || 1), 0, 1); v3.multiplyScalar(t).add(a); it(p, v3, r); }
  function oynat(G, dt) {
    if (!G.ag || !(dt > 0)) return; const k = G.k, P = k.P, e = G.e; G.t += dt; uT.value = window.ZAMAN && ZAMAN.t !== undefined ? max(ZAMAN.t, G.t) : G.t; const gg = P.gogus, gv = P.govde, kf = P.kafa; if (!gg || !gg.P) return;
    G.kok.updateWorldMatrix(true, false); const W = G.kok.matrixWorld; mi.copy(W).invert(); dt = min(dt, .04);
    if (e.pelerin) { // kumaş: dünyada eylemsiz, gövdenin yerelinde çarpışmalı
      const N = G.nok, sw = 1 - Math.exp(-1.7 * dt), hizi = kis(k.hiz || 0, 0, 6); v1.setFromMatrixPosition(W); if (G.ilk || v1.distanceToSquared(G.son || v1) > 4) G.sifir = true; (G.son = G.son || V()).copy(v1); G.ilk = false;
      for (const n of N) { v1.copy(n.r).sub(gg.p0).applyQuaternion(gg.D).add(gg.P); if (n.i === 0 || G.sifir) { n.p.copy(v1); if (n.i === 0 || G.sifir) n.o.copy(v1).applyMatrix4(W); n.v = n.v || V(); n.v.set(0, 0, 0); if (n.i === 0) continue; n.w.copy(n.o); continue; }
        /* n.w: dünyadaki yer, n.v: dünyadaki hız */ const u = n.v; u.y -= 9.5 * dt; const es = sin(G.t * 2.1 + n.j * 1.3 - n.i * .9), st = Math.exp(-(2.6 + .3 * n.i) * dt); u.multiplyScalar(st); v2.set(sin(k.dYon || 0), 0, cos(k.dYon || 0)); u.addScaledVector(v2, -(1.0 + .9 * es) * dt * (1 + n.i * .35)); u.x += es * .6 * dt; n.o.copy(n.w); v3.copy(u); const hz = v3.length(); if (hz > 9) v3.multiplyScalar(9 / hz); n.p.copy(n.w).addScaledVector(v3, dt).applyMatrix4(mi); }
      const gz = v1.set(0, 0, -1).applyQuaternion(gg.D).clone ? G.gz || (G.gz = V()) : null; gz.set(0, 0, -1).applyQuaternion(gg.D); const bz = G.bz || (G.bz = V()); bz.set(0, 0, -1).applyQuaternion(gv.D);
      for (let q = 0; q < 5; q++) {
        for (const [a, b, l, s] of G.bag) { v1.copy(b.p).sub(a.p); const d = v1.length() || 1e-6, f = (d - l) / d * s; if (s < .2 && d > l) continue; if (a.i === 0 && b.i === 0) continue; if (a.i === 0) b.p.addScaledVector(v1, -f); else if (b.i === 0) a.p.addScaledVector(v1, f); else { a.p.addScaledVector(v1, f * .5); b.p.addScaledVector(v1, -f * .5); } }
        for (const n of N) { if (!n.i) continue; const p = n.p; // gövdenin arkasında kal
          v2.copy(p).sub(gg.P); let d = v2.dot(gz), sinir = .122 - (n.j === 1 ? 0 : .045); if (n.i < 3 && d < sinir) p.addScaledVector(gz, sinir - d); else { v2.copy(p).sub(gv.P); d = v2.dot(bz); sinir = .10 + .02 * n.i - (n.j === 1 ? 0 : .05); if (d < sinir) p.addScaledVector(bz, (sinir - d) * .7); }
          itKap(p, gv.P, gg.P, .150); for (const h of LR) { const u = k.uz[h]; if (u.d) { itKap(p, u.c.P, u.d.P, .098); itKap(p, u.d.P, u.f.P, .082); } if (u.b) { itKap(p, u.a.P, u.b.P, .062); itKap(p, u.b.P, u.e.P, .056); } } if (kf && n.i > 1) { v2.set(0, .20, -.03).applyQuaternion(kf.D).add(kf.P); it(p, v2, .25); } if (p.y < .02 + .004 * n.i) p.y = .02 + .004 * n.i; }
      }
      for (const n of N) if (n.i) { n.w.copy(n.p).applyMatrix4(W); if (!G.sifir) { v1.copy(n.w).sub(n.o).multiplyScalar(1 / dt); n.v.copy(v1); } } G.sifir = false;
      for (const n of N) { yonler(G, n, 'p', q1).multiply(n.qr); n.b.quaternion.copy(q1); v1.set(0, 0, -1).applyQuaternion(q1); const v = n.i / (SIR - 1); n.b.position.copy(n.p).addScaledVector(v1, sin(G.t * (4 + hizi) - n.i * 1.5 + n.j * 2.1) * v * (.004 + .0045 * hizi)); }
    } else G.ilk = true;
    if (e.pelerin === 'ejderkanatp' || G.takim === 'savasci') { const sal = k.kt || k.c && !k.c.dongu, h = sal ? 1 : .22 + .16 * kis((k.hiz || 0) / 5, 0, 1); G.kv = (G.kv || 0) + ((h - (G.ka || 0)) * 160 - (G.kv || 0) * 13) * dt; G.ka = (G.ka || 0) + G.kv * dt; const a = G.ka + .06 * sin(G.t * 2.6), y = kar(1.02, -.12, a), z = kar(-.55, .22, a); for (let i = 0; i < 2; i++) { const b = i ? G.kanR : G.kanL, s = i ? -1 : 1; b.quaternion.copy(b.userData.q0).multiply(q1.setFromEuler(E3.set(0, y * s, z * s, 'YXZ'))); } }
    if (G.takim === 'buyucu' || G.takim === 'karma') { const b = G.halka, r = G.takim === 'karma', c = k.c && !k.c.dongu || k.kt ? 1 : 0; G.hw = (G.hw || 0) + ((c ? 5.5 : r ? 2.2 : 1.0) - (G.hw || 0)) * (1 - Math.exp(-5 * dt)); G.ha = ((G.ha || 0) + G.hw * dt) % T2; b.position.set(gv.P.x, max(.12, gv.P.y + (r ? -.02 : .06) + .02 * sin(G.t * 2.1)), gv.P.z); b.rotation.set(.10 * sin(G.t * 1.3), G.ha, .10 * cos(G.t * 1.1), 'XZY'); }
    if (e.tilsim === 'ikiz') for (let i = 0; i < 2; i++) { const b = i ? G.ucan2 : G.ucan, f = i * PI, a = G.t * 1.9 + f; b.position.set(sin(a) * .46, .42 + .04 * sin(G.t * 3 + f), cos(a) * .42); b.rotation.set(0, a, .2 * sin(G.t * 3)); }
    else if (e.tilsim) { const b = G.ucan, w = G.uw; v1.set(.33, 1.02 + .035 * sin(G.t * 2.3), -.10); v2.copy(v1).applyMatrix4(W); if (!G.uv || w.distanceToSquared(v2) > 6) { w.copy(v2); G.uv = 1; } else w.lerp(v2, 1 - Math.exp(-6.5 * dt)); b.position.copy(w).applyMatrix4(mi); b.rotation.set(0, .7 * sin(G.t * 1.7), .14 * sin(G.t * 2.9)); const s = 1 + .05 * sin(G.t * 4.6); b.scale.set(s, s, s); }
    if (e.baslik) { G.hale.quaternion.copy(G.hale.userData.q0).multiply(q1.setFromAxisAngle(v1.set(0, 1, 0), G.t * 1.1)); G.hale.position.y += 0; const s = k._feza && k._feza.sac; if (s && G.sq === undefined) G.sq = s; const S = L[e.baslik]; if (s) { s.scale.setScalar(S && S.acik ? 1 : .01); q1.copy(k._feza.q0).invert().multiply(s.quaternion); G.salla.quaternion.copy(G.salla.userData.q0).multiply(q1); } }
  }
  const RENK = { kumas: 'uK1', sus: 'uK2', pantolon: 'uK3', deri: 'uK4', atki: 'uK5' };
  function giydir(k, sec) {
    if (!k) return null; sec = sec || {}; if (!k.hazir) { k._giysiBekle = sec; if (!k._giysiSay) { k._giysiSay = 1; const f = () => { if (k.hazir) { k._giysiSay = 0; giydir(k, k._giysiBekle); } else if (k._giysiSay++ < 600) setTimeout(f, 100); }; setTimeout(f, 50); } return null; }
    const G = k._giysi || (k._giysi = kur(k)); if (!G) return null; const e = {}; for (const y of BOS) { const c = ko(sec[y]); e[y] = c && L[c] && L[c].yuva === y ? renkli(c, sec) : null; }
    const DZ = sec.duzey || {};
    if (sec.silah !== undefined && window.SILAH && k.tak) { const c = sec.silah && sec.silah.kod || sec.silah || null, n = DZ.silah | 0, y = c + '|' + n; if (G.silah !== y) { G.silah = y; try { k.tak('el', c ? SILAH.olustur(c, { duzey: n }) : null); } catch (x) { MV.hata(x, 'giysi silah'); } } }
    const key = BOS.map(y => (e[y] || '-') + (e[y] ? DZ[y] | 0 : '')).join('|'); if (key === G.key) return G; G.key = key; G.e = e; G.takim = takimMi(e); G.ilk = !G.ag || G.ilk; const s = k._feza && k._feza.sac; if (s) s.scale.setScalar(e.baslik && !L[e.baslik].acik ? .01 : 1);
    if (G.ag) { G.ag.parent.remove(G.ag); G.ag.geometry.dispose(); const c = G.ag.children[0].geometry; if (c !== G.ag.geometry) c.dispose(); G.ag = null; }
    if (G.boya0) { for (const a in G.boya0) k.u[a].value.copy(G.boya0[a]); const b = e.zirh && L[e.zirh].boya; if (b) for (const a in b) { const y = RENK[a] || a; if (k.u[y]) k.u[y].value.set(b[a]); } }
    let P = []; for (const y of BOS) if (e[y]) P = P.concat(parcalar(e[y]).filter(x => x.giy !== 'ikonluk' && !(x.arma && e.tilsim)), DZ[y] | 0 ? duzeyParca(e[y], min(3, DZ[y] | 0)) : []); if (!P.length) return G; if (G.takim) P = P.concat(tamamParca(G.takim));
    const g = birlestir(P, G.ad), a = new THREE.SkinnedMesh(g, mat()); a.name = 'giysi'; a.frustumCulled = false; a.bind(G.isk, G.gm.bindMatrix); const c = new THREE.SkinnedMesh(MV.sadeGeo(g, .3), knt()); c.bind(G.isk, G.gm.bindMatrix); c.name = 'kontur'; c.frustumCulled = false; a.add(c); G.gm.parent.add(a); G.ag = a; oynat(G, 1e-3); return G;
  }
  OLAY.on('sinif', () => { if (window.IKON && IKON.unut) IKON.unut('mendil'); }); // çantadaki mendil resmi de yeni sınıfın rengini alsın
  window.GIYSI = { liste: L, takimMi, olustur, giydir, kodlar: y => Object.keys(L).filter(c => !y || L[c].yuva === y), malzeme: () => [mat(), knt()] };
})();
