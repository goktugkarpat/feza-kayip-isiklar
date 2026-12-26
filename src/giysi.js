/* Giysi: başlıklar, giydirme ve zırh/pelerin için ortak ağ. Sahibi: giysi. Zırhlar: giysi_zirh.js (GIYSI.tanim ile kaydolur).
   Başlıklar: tahtabas (başlangıç) mesebas ruzgarbas kuzeybas aslanbas ankabas · safakbas: Şafak Şövalyesi'nin tacı (gizli: çantada yok, yalnız finalde)
   GIYSI.tanim(kod, {yuva:'baslik'|'zirh'|'pelerin', pelerin?: pelerin kodu, kur(t), boya?:{kumas,sus,pantolon,deri,atki}, ad?, bolum?, acik?: saç açıkta kalır}) → kayıt
   GIYSI.liste {kod: kayıt} · GIYSI.kodlar(yuva)
   GIYSI.olustur(kod, {duzey:0..3}) → {yuva, grup (ortalanmış durağan model: ikon, ganimet; +z ön yüz; zırhta pelerini de), boy, govdeBoya, guncelle(dt)}
   GIYSI.giydir(k, {silah, baslik, zirh, duzey:{yuva:0..3}}) → k'ye takar (tam liste: verilmeyen yuva boşalır; pelerin zırhtan gelir). Aynı liste yeniden gelirse iş yapmaz.
     Takılanların HEPSİ tek deri ağında birleşir: 2 çizim (boya + çizgi). k.guncelle çağrıldıkça pelerin ve hale kendiliğinden oynar.
   Bütün biçimler Feza'nın dinlenme duruşunda, model biriminde (boy 1.0, +z ön, L=+x) kurulur; her nokta bir kemiğe bağlanır.
   Ek kemikler: p00..p42 (pelerin ağı 5 sıra × 3 sütun), kan_L/kan_R (ejder kanadı, giysi_zirh sürer), hale (başın üstünde döner), salla. */
(function () {
  'use strict';
  const PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, V = (x, y, z) => new THREE.Vector3(x || 0, y || 0, z || 0), T2 = PI * 2;
  const kis = (x, a, b) => x < a ? a : x > b ? b : x, kar = (a, b, t) => a + (b - a) * t, yum = (a, b, x) => { x = kis((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
  /* ---------- boya: uv.x'in tam kısmı desen numarası, kesri u; uv.y = v; renk noktadan ---------- */
  const D_ = { duz: 0, maden: 1, isik: 2, yildiz: 3, pul: 4, damar: 5, kristal: 6, benek: 8, dalga: 10, kanat: 11, tuy: 12, ahsap: 14, yildizg: 16, kurk: 18 };
  const uT = { value: 0 };
  const DESEN = `
  float id=floor(vU.x+.0005), f=fract(vU.x+.0005), v=vU.y, le=gr(p.xy*30.+p.z*23.); vec3 mur=R(52.,24.,48.);
  if(id>17.5){ if(id<18.5){ float g=gr(vec2(atan(p.x,p.z)*34.+p.y*18.,p.y*46.)); c*=.86+.24*g; c=mix(c,vec3(1.),smoothstep(.62,.9,g)*.5); }
  }
  else if(id<.5){ c*=.94+.12*le; }
  else if(id<1.5){ isl=.95; c*=.80+.34*smoothstep(-.5,.9,vNo.y+.25*sin(p.y*60.+p.x*30.)); }
  else if(id<2.5){ c=c*(1.10+.22*sin(uT*3.2+p.y*22.+p.x*14.)); duz=.72; isl=.6; }
  else if(id<3.5||id>15.5){ c*=.92+.14*le; vec2 q=id>16.5?vec2(f*4.,v*4.):id>15.?vec2(f*10.,v*2.7):vec2(f*9.,v*7.), h=floor(q); float r=hs(h); vec2 o=q-h-.5-(vec2(hs(h+7.3),hs(h+3.1))-.5)*.30; float a=atan(o.x,o.y), d=length(o)*(1.+.42*cos(a*5.)), b=.11+.12*r; float s=(1.-ks(b,d))*step(.30,r); float g=.65+.35*sin(uT*(1.5+2.*r)+r*40.); c=mix(c,mix(R(255.,214.,92.),R(255.,250.,214.),g),s); duz=max(duz,s*g); c+=c*exp(-d*5.)*step(.30,r)*.8*g; }
  else if(id<4.5){ vec2 q=vec2(f*14.,v*9.); float s=floor(q.y); q.x+=.5*mod(s,2.); vec2 o=vec2(fract(q.x)-.5,fract(q.y)); float d=length(vec2(o.x,o.y*.9)); c*=1.12-.46*ks(.50,d)-.24*o.y; c=mix(c,c*1.35,(1.-ks(.10,abs(d-.40)))*.35); isl=.55; }
  else if(id<5.5){ float l=cos(f*6.28318), y=abs(l); c*=.92+.12*le; c=mix(c,c*.62,(1.-ks(.10,y))*step(.02,v)*step(v,.93)); c*=1.-.17*ks(.55,abs(fract(v*6.-y*1.3)-.5)*2.); c=mix(c,c*1.25,smoothstep(.55,1.,v)*.5); }
  else if(id<6.5){ isl=.9; c=mix(c*.80,min(c*1.25+.10,1.),smoothstep(0.,1.,v)); float b=fract(p.y*1.6+p.x*.9-uT*.35); c+=vec3(.55)*(smoothstep(.0,.05,b)-smoothstep(.05,.12,b)); duz=.34; }
  else if(id<9.5){ vec2 q=vec2(f*7.,v*3.2); float s=floor(q.y); q.x+=.5*mod(s,2.); vec2 h=floor(q),o=q-h-.5; float r=.24+.12*hs(h+2.); c*=.94+.1*le; float m=1.-ks(r,length(o*vec2(1.,.92))); c=mix(c,R(255.,246.,226.),m); }
  else if(id<10.5){ float y=v*4.6+.16*sin(f*25.13+uT*2.2)+.10*sin(f*12.56-uT*1.3), s=fract(y); c*=1.12-.34*s; c=mix(c,R(236.,252.,255.),(1.-ks(.13,abs(s-.10)))*step(.8,y)); c=mix(c,R(246.,255.,255.),ks(.90,v+.018*sin(f*50.+uT*2.))); }
  else if(id<11.5){ float y=abs(fract(f*4.+.5)-.5)/4.; c*=.90+.16*le; c=mix(c,c*1.35,smoothstep(.12,.05,y)*.35); c=mix(c,c*.42,1.-ks(.012+.006*(1.-v),y)); c=mix(c,R(255.,176.,70.),smoothstep(.72,1.02,v)*.55); }
  else if(id<12.5){ vec2 q=vec2(f*8.,v*6.); float s=floor(q.y); q.x+=.5*mod(s,2.); vec2 o=vec2(fract(q.x)-.5,fract(q.y)); float d=length(vec2(o.x*1.05,o.y*.62)); c*=1.10-.10*s*.3; c=mix(c,c*.60,ks(.50,d)); c=mix(c,mix(c,vec3(1.),.42),(ks(.36,d)-ks(.49,d))); c=mix(c,c*.80,(1.-ks(.035,abs(o.x)))*(1.-ks(.5,d))); }
  else { c*=.86+.22*gr(vec2(f*40.,v*5.)); }`;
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
  /* koy(g, renk | [alt, ust] | (x,y,z,u,v)=>Color, {d:desen, k:kemik adı | (x,y,z)=>{ad:ağırlık}, yer, don:[x,y,z], olc, kalin }) */
  class Topla {
    constructor() { this.L = []; }
    koy(g, renk, o) {
      o = o || {}; const p = g.attributes.position, n = p.count, uv = g.attributes.uv, C = new Float32Array(n * 3), id = D_[o.d || 'duz'] || 0; if (o.d === undefined && !uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
      const u2 = g.attributes.uv; g.computeBoundingBox(); const b = g.boundingBox, y0 = b.min.y, yh = (b.max.y - b.min.y) || 1; const f = typeof renk === 'function'; if (!f) { RA.set(Array.isArray(renk) ? renk[0] : renk); RB.set(Array.isArray(renk) ? renk[1] : renk); }
      for (let i = 0; i < n; i++) { const u = kis(u2.getX(i), 0, 1), v = u2.getY(i); const c = f ? renk(p.getX(i), p.getY(i), p.getZ(i), u, v) : null; if (c) { C[i * 3] = c.r; C[i * 3 + 1] = c.g; C[i * 3 + 2] = c.b; } else { const t = (p.getY(i) - y0) / yh; C[i * 3] = kar(RA.r, RB.r, t); C[i * 3 + 1] = kar(RA.g, RB.g, t); C[i * 3 + 2] = kar(RA.b, RB.b, t); } u2.setXY(i, id + u * .998, v); }
      g.setAttribute('color', new THREE.BufferAttribute(C, 3)); MV.yumusakN(g); const s = o.olc || 1, S = Array.isArray(s) ? V(s[0], s[1], s[2]) : V(s, s, s), y = o.yer || [0, 0, 0], r = o.don || [0, 0, 0]; M3.compose(V(y[0], y[1], y[2]), Q3.setFromEuler(E3.set(r[0], r[1], r[2], o.sira || 'YXZ')), S);
      if (o.yer || o.don || o.olc) { p.applyMatrix4(M3); g.attributes.normal.applyNormalMatrix(new THREE.Matrix3().getNormalMatrix(M3)); const d = g.attributes.dn, w = V(), m = Math.cbrt(abs(S.x * S.y * S.z)); for (let i = 0; i < n; i++) { w.fromBufferAttribute(d, i); const l = w.length(); w.applyQuaternion(Q3).setLength(l * m || 1e-6); d.setXYZ(i, w.x, w.y, w.z); } }
      this.L.push({ g, k: o.k || this.kemik || 'kafa', kalin: o.kalin === undefined ? KON : o.kalin }); return this;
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
  /* ---------- pelerin ağı ---------- */
  const SIR = 5, SUT = 3, ust = .528;
  function pelNok(u, v, o) { const w = kar(o.w0 || .125, o.w1 || .235, Math.pow(v, .75)), s = 2 * u - 1; return V(s * w, ust - .010 * s * s - v * (o.boy || .45), -(.128 + .070 * v) + (.052 - .012 * v) * s * s); }
  /* ================= BAŞLIKLAR (PLAN §4.2) =================
     Kamera tepeden bakar: her başlığın kendi TEPE biçimi vardır. Yüz ve kâkül hep açık. Zırh ve pelerinler giysi_zirh.js'te. */
  const PARCA = {}, DUZ = {}, L = {}, ALTIN = '#ffc93c', ALTIN2 = '#ff9f2e';
  const tanim = (kod, e) => { delete PARCA[kod]; for (let i = 1; i < 4; i++) delete DUZ[kod + i]; return L[kod] = Object.assign({ kod, nadir: 0, ad: kod }, e, { kod }); };
  const baslik = (kod, bolum, ad, kur, ek) => tanim(kod, Object.assign({ yuva: 'baslik', bolum, ad, kur }, ek));
  const cember = (kenar, n, f, pay) => { for (let i = 0; i < n; i++) { const a = i / n * T2; f(a, i, kubNok(a, kenar(a), pay || 0)); } };
  const parlak = (t, x, y, z, r, renk, o) => t.koy(elips(r, r, r, 8, 6), renk, Object.assign({ d: 'isik', yer: [x, y, z], kalin: 1.5 }, o));
  /* kabarık tutam: kökü dolgun, ucu sivri, yukarı/geriye kıvrılır (yele, sorguç) */
  const tutam = (h, r, kiv) => boynuz([[0, 0, 0], [0, h * .42, h * .04], [0, h * .80, -h * kiv * .35], [0, h * 1.02, -h * kiv]], r, 7).scale(1.25, 1, .85);
  const YEDI = ['#ff5a5a', '#ff9f3a', '#ffe04a', '#5fe07a', '#3fc8f0', '#6f8aff', '#d07af4'];

  /* ---- başlangıç: boynuzlu tahta miğfer ---- */
  baslik('tahtabas', null, 'Tahta Miğfer', t => {
    const K = kenarY(.880, .852, .76); t.koy(kubbe(K, { n: 40, m: 6, pay: .025, kabar: (a, q) => -.022 * Math.pow(abs(cos(a * 5)), 14) * yum(.10, .4, q) }), (x, y, z) => RA.set('#a8642e').lerp(RB.set('#e8b070'), yum(.80, 1.02, y) * .7 + .3 * (Math.floor((Math.atan2(x, z) + PI) / T2 * 10 + .5) % 2)), { d: 'ahsap' });
    t.koy(kenarSerit(K, .019, .045), ['#e8541e', '#ff9a3a'], {}); t.koy(boru([[0, .900, .215], [0, .985, .165], [0, 1.030, .06], [0, 1.034, -.06], [0, .985, -.185], [0, .87, -.262], [0, .770, -.272]], .021, 17, 6), ['#7a4426', '#a8642e'], { d: 'ahsap', kalin: 1.8 }); // orta kiriş
    for (const [y, z] of [[.955, .200], [1.032, .055], [1.028, -.085]]) t.koy(elips(.016, .016, .016, 7, 5), ALTIN, { d: 'maden', yer: [0, y + .012, z], kalin: 1.2 });
    t.koy(torna([[0, -.010], [.040, -.010], [.046, 0], [.038, .012], [0, .015]], 14), ALTIN, { d: 'maden', yer: [0, .905, .228], don: [PI / 2 - .30, 0, 0] }); t.koy(yildiz(.024, .010, 4, .45), '#fff6d0', { d: 'isik', yer: [0, .910, .244], don: [-.30, 0, 0], kalin: 1.2 });
    t.iki(s => { t.koy(elips(.050, .050, .028, 11, 7), ALTIN, { d: 'maden', yer: [s * .222, .915, -.02], don: [0, s * 1.45, 0], kalin: 1.8 }); t.koy(boynuz([[s * .215, .915, -.02], [s * .300, .950, -.02], [s * .345, 1.050, -.01], [s * .315, 1.140, .02]], .046, 10), (x, y) => RA.set('#b06a30').lerp(RB.set('#fff0cc'), yum(.93, 1.06, y)), {}); });
  });

  /* ---- 1 Fısıldayan Orman: yaprak taçlı palamut ---- */
  baslik('mesebas', 'orman', 'Meşe Palamudu Miğferi', t => {
    const K = kenarY(.888, .866, .78); t.koy(kubbe(K, { n: 34, m: 8, pay: .035, kabar: (a, q) => .045 * Math.pow(1 - q, 2) }), ['#8a4f24', '#dfa050'], { d: 'pul' }); // palamut şapkası
    t.koy(boru([[0, 1.045, -.03], [.012, 1.100, -.035], [.045, 1.150, -.050]], q => .026 - .006 * q, 5, 7), ['#7a4a26', '#b07a3e'], { d: 'ahsap' }); t.koy(yap(.135, .050, .7, .012, 6), ['#4fb83e', '#c8f06a'], { d: 'damar', yer: [.020, 1.095, -.036], don: [.35, .7, -1.05], sira: 'XYZ' }); t.koy(yap(.110, .042, .7, .012, 6), ['#e8782a', '#ffc24a'], { d: 'damar', yer: [.005, 1.085, -.036], don: [-.2, 0, 1.10], sira: 'XYZ' });
    t.koy(kenarSerit(K, .020, .045), '#7a4a26', { d: 'ahsap' });
    cember(K, 14, (a, i, p) => { const R1 = i % 3 === 1 ? ['#e8782a', '#ffc24a'] : i % 3 === 2 ? ['#2f9a44', '#8fe05a'] : ['#4fb83e', '#b8ee62']; t.koy(yap(i ? .130 + .018 * (i % 2) : .150, .052, .8, .012, 6), R1, { d: 'damar', yer: [p[0], p[1] + .004, p[2]], don: [i ? .42 : .02, a, i % 2 ? .25 : -.25] }); }, .055);
    t.iki(s => { // geyik dalı gibi çatallanan ışıklı dallar
      const D = (N, r) => t.koy(boru(N, q => r * (1 - .55 * q), 7, 6), ['#7a4a26', '#c08a4a'], { d: 'ahsap', kalin: 2 }); D([[s * .165, .945, -.02], [s * .235, 1.030, -.03], [s * .250, 1.120, -.055], [s * .300, 1.205, -.045]], .027); D([[s * .240, 1.050, -.035], [s * .315, 1.080, .010], [s * .345, 1.135, .025]], .019);
      parlak(t, s * .304, 1.222, -.045, .032, '#ffe88a'); parlak(t, s * .350, 1.155, .027, .026, '#ffd45a'); });
    parlak(t, 0, .905, .232, .025, '#ffe27a');
  });

  /* ---- 3 Altın Bozkır: kanatlı miğfer, rüzgâr sorgucu ---- */
  baslik('ruzgarbas', 'bozkir', 'Rüzgâr Sorguçlu Miğfer', t => {
    const K = kenarY(.880, .848, .74); t.koy(kubbe(K, { pay: .03 }), ['#f0a02a', '#ffdf72'], { d: 'maden' }); t.koy(kenarSerit(K, .018, .045), ['#c85a22', '#ff8a3a'], {});
    t.koy(halkalar([[.895, .228, .241, -.027], [.925, .213, .226, -.027], [.945, .186, .198, -.027]], 28, a => .040 * Math.pow(max(0, cos(a)), 4)), ['#fff0d0', '#ffffff'], { d: 'maden', kalin: 1.8 }); t.koy(elips(.030, .036, .018, 10, 7), ['#0f9aa0', '#8ff0e0'], { d: 'kristal', yer: [0, .944, .200], don: [-.35, 0, 0], kalin: 1.6 });
    for (let i = 0; i < 9; i++) { const a = -.42 + i * .30, h = .200 - .007 * abs(i - 3), R1 = [['#ff6a2e', '#ffb03c'], ['#fff0d0', '#ffffff'], ['#12a0a4', '#8ff0e0']][i % 3]; t.koy(tutam(h, .050, .70), R1, { yer: [0, BAS.c[1] + cos(a) * .248, BAS.c[2] - sin(a) * .238], don: [-a * .75 + .22, 0, i % 2 ? .12 : -.12], kalin: 1.8 }); } // rüzgârda yatan sorguç
    t.iki(s => { for (let i = 0; i < 4; i++) t.koy(yap(.270 - .045 * i, .056, .30, .016, 7), i % 2 ? ['#ffcf7a', '#fff4d8'] : ['#ffe8c0', '#ffffff'], { d: 'damar', yer: [s * (.214 + .004 * i), .915 - .012 * i, .020 - .016 * i], don: [-.60 - .06 * i, 0, s * -(.46 + .30 * i)], sira: 'XYZ' }); t.koy(elips(.046, .046, .028, 11, 8), ALTIN, { d: 'maden', yer: [s * .230, .908, .022], don: [0, s * 1.25, 0] }); t.koy(elips(.024, .024, .020, 9, 7), '#7ff0e4', { d: 'isik', yer: [s * .252, .908, .028], don: [0, s * 1.25, 0], kalin: 1 }); });
  });

  /* ---- 5 Buz Geçidi: yünlü başlık, kuzey ışığı tacı, mamut dişleri ---- */
  baslik('kuzeybas', 'buz', 'Kuzey Işığı Başlığı', t => {
    const K = kenarY(.888, .850, .74); t.koy(kubbe(K, { pay: .03 }), ['#2f7fd8', '#a8e4ff'], { d: 'kurk' }); cember(K, az(16, .8, 13), (a, i, p) => { const q = .047 * (1 + .16 * sin(i * 2.4)); t.koy(elips(q, q * .94, q, 8, 6), ['#dfeefc', '#ffffff'], { d: 'kurk', yer: p, don: [i, i * 2, 0], kalin: 1.4 }); }, .05);
    { // dalgalanan ışık perdesi: iki yüzlü ince şerit
      const n = az(44, .8, 34), P = [], U = [], I = [], R = [['#2fe0a0', '#b8ffd8'], ['#3fc8ff', '#c8f4ff'], ['#a86af4', '#f0d0ff']]; for (let y = 0; y < 2; y++) for (let k = 0; k < 4; k++) for (let j = 0; j <= n; j++) { const a = j / n * T2, v = k / 3, dl = 1 + .10 * sin(a * 6) * (.4 + v), h = .085 + .060 * Math.pow(max(0, cos(a)), 2) + .026 * sin(a * 6 + 1.2), r = .150 * dl + .030 * v + (y ? -.006 : .006); P.push(sin(a) * r, .952 + v * h, -.026 + cos(a) * r * 1.04); U.push(j / n, v); }
      const B = n + 1, S = 4 * B; for (let k = 0; k < 3; k++) for (let j = 0; j < n; j++) { const a = k * B + j, b = a + B; I.push(a, a + 1, b, a + 1, b + 1, b, S + a, S + b, S + a + 1, S + a + 1, S + b, S + b + 1); } for (let j = 0; j < n; j++) { const a = 3 * B + j; I.push(a, a + 1, S + a, a + 1, S + a + 1, S + a); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); const A = new THREE.Color(); t.koy(g, (x, y, z, u, v) => { const q = u * 6, i = Math.floor(q) % 3, f = q - Math.floor(q), m = yum(0, 1, f); A.set(R[i][0]).lerp(RB.set(R[(i + 1) % 3][0]), m); RA.set(R[i][1]).lerp(RB.set(R[(i + 1) % 3][1]), m); return A.lerp(RA, v); }, { d: 'isik', kalin: 1.6 }); }
    t.iki(s => { t.koy(boynuz([[s * .210, .900, .020], [s * .295, .870, .060], [s * .335, .915, .160], [s * .300, 1.000, .220], [s * .245, 1.045, .215]], .044, 12), (x, y, z) => RA.set('#e8b878').lerp(RB.set('#fffaf0'), yum(.02, .16, z)), {}); t.koy(boru([[s * .205, .902, .016], [s * .250, .890, .030]], .053, 2, 10), ALTIN, { d: 'maden', kalin: 1.6 }); });
    t.koy(levha(yildizS(.050, .015, 6), .014), '#ffffff', { d: 'isik', yer: [0, .950, .222], don: [-.25, 0, 0], kalin: 1.6 });
  });

  /* ---- 7 Kayıp Kütüphane: gülen aslan, kabarık yele ---- */
  baslik('aslanbas', 'kitap', 'Bilge Aslan Miğferi', t => {
    const K = kenarY(.884, .850, .73); t.koy(kubbe(K, { pay: .03 }), ['#f09a22', '#ffd860'], { d: 'duz' });
    /* yele: önde kısa perçem, yanlarda ve arkada kabarık tutamlar; aslanın yüzü açık kalır */
    const yy = (n, y0, pay, h, w, R1, don, bos) => { for (let i = 0; i < n; i++) { const a = (i + (bos ? .5 : 0)) / n * T2 - PI, on = yum(.35, .95, cos(a)), p = kubNok(a, K(a) + y0 + .012 * on, pay); if (on > (bos ? .6 : .985)) continue; t.koy(tutam(h * (1 + .16 * (i % 2)) * (1 - .70 * on), w * (1 - .35 * on), .55), R1, { yer: p, don: [don - .10 * on, a, 0], kalin: 2 }); } };
    yy(17, .010, .05, .175, .046, ['#a8283e', '#ff7a3a'], 1.18); yy(15, .046, .045, .160, .046, ['#e8622a', '#ffbe5a'], .80, 1); yy(13, .092, .02, .120, .042, ['#ff9a34', '#ffe08a'], .50, 1); // üç kat yele
    t.koy(kenarSerit(K, .018, .05), ALTIN, { d: 'maden' });
    t.iki(s => { t.koy(elips(.060, .064, .030, 11, 8), ['#f09a22', '#ffc850'], { yer: [s * .128, 1.018, .020], don: [-.25, s * .3, s * -.45] }); t.koy(elips(.036, .040, .020, 9, 7), '#ff9aa0', { yer: [s * .131, 1.018, .044], don: [-.25, s * .3, s * -.45], kalin: 0 });
      t.koy(boru([[s * .044, .988, .172], [s * .066, 1.004, .158], [s * .090, .988, .154]], .0085, 6, 5), '#5a2038', { kalin: 0 }); // gülen gözler
      t.koy(elips(.036, .028, .024, 9, 7), ['#fff0d0', '#ffffff'], { yer: [s * .030, .938, .208], don: [-.3, 0, 0], kalin: 1.6 }); });
    t.koy(elips(.024, .018, .018, 9, 7), '#c8405a', { yer: [0, .962, .214], don: [-.3, 0, 0], kalin: 1.4 }); parlak(t, 0, 1.030, .100, .024, '#3fe0c8', { yer: [0, 1.022, .096] });
  });

  /* ---- 9 Kaf Dağı: yedi renk tüylü taç ---- */
  const gozluTuy = (t, h, w, renk, o) => { t.koy(yap(h, w, o.egri || .3, .014, 7), ['#0f8a62', renk], Object.assign({ d: 'damar' }, o)); const e = o.egri || .3, y = h * .76, b = Object.assign({}, o, { kalin: 1.2 }); const P = [0, h * sin(e * .76) / e, h * (1 - cos(e * .76)) / e]; t.koy(elips(w * .52, w * .64, .015, 9, 6).translate(P[0], P[1], P[2]), '#ffe88a', Object.assign({}, b, { d: 'maden' })); t.koy(elips(w * .31, w * .40, .023, 8, 5).translate(P[0], P[1], P[2]), renk, Object.assign({}, b, { d: 'isik', kalin: 0 })); };
  baslik('ankabas', 'kaf', 'Zümrüdüanka Tacı', t => {
    const K = kenarY(.878, .852, .76); t.koy(kubbe(K, { pay: .025 }), ['#0f8a62', '#6ff0b0'], { d: 'tuy' }); t.koy(kenarSerit(K, .019, .04), ALTIN, { d: 'maden' });
    for (let i = 0; i < 7; i++) { const a = (i - 3) * .37, c = abs(i - 3); gozluTuy(t, .315 - .022 * c, .062, YEDI[i], { yer: [sin(a) * .100, .985 - .022 * c, -.045 - .010 * c], don: [-.30, 0, -a * .95], sira: 'XYZ', egri: -.5 }); } // başın üstünde açılan yelpaze
    t.koy(boynuz([[0, .905, .200], [0, .902, .250], [0, .872, .270]], .034, 5), [ALTIN2, ALTIN], { d: 'maden' }); t.koy(kristal(.026, .070, 6), ['#ff5ac8', '#ffe0ff'], { d: 'kristal', yer: [0, .935, .190], don: [-.25, 0, 0], kalin: 1.6 });
    t.iki(s => { for (let i = 0; i < 3; i++) t.koy(yap(.170 - .025 * i, .042, .35, .014, 5), [['#0f9a6a', '#8ff4b8'], ['#ff9f3a', '#ffe88a'], ['#e85ac0', '#ffc8f0']][i], { d: 'damar', yer: [s * .208, .895 - .012 * i, .01 - .02 * i], don: [-.95, 0, s * -(.85 + .30 * i)], sira: 'XYZ' }); t.koy(elips(.036, .036, .024, 10, 7), ALTIN, { d: 'maden', yer: [s * .222, .900, .018], don: [0, s * 1.2, 0] }); });
  });

  /* ---- 10 Şafak Şövalyesi'nin güneş tacı: çantada yok; finalde safakz ile birlikte giydirilir ---- */
  baslik('safakbas', 'tepe', 'Şafak Şövalyesi Tacı', t => {
    const K = kenarY(.878, .842, .72); t.koy(kubbe(K, { pay: .032 }), ['#2a2f86', '#5a62d8'], { d: 'yildizg' }); t.koy(kenarSerit(K, .018, .048), ['#ffb52e', '#ffe88a'], { d: 'maden' });
    t.koy(halkalar([[.888, .230, .243, -.027], [.918, .216, .229, -.027], [.948, .180, .192, -.027]], 28, a => .040 * Math.pow(max(0, cos(a)), 5)), ['#ffb01e', '#ffe875'], { d: 'maden', kalin: 1.8 });
    for (let i = 0; i < 9; i++) { const a = (i - 4) * .37, c = i % 2, h = c ? .130 : .205 - .010 * abs(i - 4); t.koy(yap(h, c ? .026 : .036, .001, .016, 5), c ? ['#ff8a5a', '#ffd08a'] : ['#ffc23a', '#fff6c0'], { d: 'isik', yer: [sin(a) * .205, .850 + cos(a) * .200, -.070], don: [-.16, 0, -a], sira: 'XYZ', kalin: 1.6 }); } // doğan güneşin ışınları
    { const N = []; for (let i = 0; i <= 12; i++) { const a = (i / 12 - .5) * 3.35; N.push([sin(a) * .238, .850 + cos(a) * .222, -.062]); } t.koy(boru(N, .017, 22, 6), ['#ffb01e', '#ffe875'], { d: 'maden', kalin: 1.6 }); }
    t.koy(yildiz(.058, .020, 8, .55), '#fffbe0', { d: 'isik', yer: [0, .955, .206], don: [-.30, 0, 0], kalin: 2 }); t.koy(elips(.022, .022, .016, 9, 7), '#ff9a5a', { d: 'isik', yer: [0, .957, .222], kalin: 0 });
    t.iki(s => { for (let i = 0; i < 2; i++) t.koy(yap(.165 - .035 * i, .040, .35, .014, 5), i ? ['#ffb8a0', '#fff0d8'] : ['#ffe0b0', '#ffffff'], { d: 'damar', yer: [s * .218, .895 - .024 * i, -.02 - .02 * i], don: [-.80, 0, s * -(.75 + .38 * i)], sira: 'XYZ' }); parlak(t, s * .236, .892, .012, .022, '#ffe27a'); });
    for (let i = 0; i < 3; i++) { const a = i / 3 * T2; t.koy(yildiz(.024, .010, 4, .4), '#fff6c0', { d: 'isik', k: 'hale', yer: [sin(a) * .31, 1.02 + .03 * i, -.02 + cos(a) * .31], don: [0, a, 0], kalin: 1 }); }
  }, { gizli: 1 });

  const ko = g => g && g.kod || g;
  /* ================= KURMA ================= */
  const TN = kod => L[kod], parcalar = kod => PARCA[kod] || (PARCA[kod] = (() => { const t = new Topla(), e = TN(kod); t.kemik = e.yuva === 'baslik' ? 'kafa' : 'gogus'; try { e.kur(t); } catch (x) { MV.hata(x, 'giysi ' + kod); } e.pel = t.pel; return t.L; })());
  /* düzey 1-3 (yıldız tozu): giysi gözle görülür zenginleşir. başlık: kenarda ışıyan taşlar, 3'te başın üstünde dönen yıldızlar · zırh: kemer taşları, 3'te omuz yıldızları · pelerin: kumaşa işlenen ışıklı yıldızlar */
  const TAS = ['#5ff0ff', '#ff8ae4', '#ffe45a'];
  /* pelerine işlenen ışıklı yıldız: kumaşla birlikte eğilir (aynı kemik ağı) */
  function pelYildiz(t, o, u, v, r) {
    const g = levha(yildizS(1.15, .58, 5), .16, .1), P = g.attributes.position, uv = [], a = V(), b = V(), c = V(), N = V(), w = kar(o.w0 || .125, o.w1 || .235, Math.pow(v, .75)) * 2;
    for (let i = 0; i < P.count; i++) { const uu = kis(u - P.getX(i) * r / w, 0, .99), vv = kis(v - P.getY(i) * r / (o.boy || .45), 0, .99); a.copy(pelNok(uu, vv, o)); b.copy(pelNok(uu + .01, vv, o)).sub(a); c.copy(pelNok(uu, vv + .01, o)).sub(a); N.crossVectors(b, c).normalize(); if (N.z > 0) N.negate(); a.addScaledVector(N, .014 + P.getZ(i) * r * .6); P.setXYZ(i, a.x, a.y, a.z); uv.push([uu, vv]); }
    g.computeVertexNormals(); t.koy(g, '#fff6b0', { d: 'isik', kalin: 1.6, k: (x, y, z, i) => { const a = uv[i][0] * (SUT - 1), b = uv[i][1] * (SIR - 1), j = Math.floor(a), k = Math.floor(b), t = a - j, s = b - k; return { ['p' + k + j]: (1 - t) * (1 - s), ['p' + k + (j + 1)]: t * (1 - s), ['p' + (k + 1) + j]: (1 - t) * s, ['p' + (k + 1) + (j + 1)]: t * s }; } });
  }
  function duzeyParca(kod, n) {
    const a = kod + n; if (DUZ[a]) return DUZ[a]; const e = TN(kod), t = new Topla(); parcalar(kod); 
    if (e.yuva === 'baslik') { for (let i = 0; i < n; i++) t.iki(s => { const q = s * (.62 + i * .42), p = kubNok(q, .895, .085), b = .021 + .003 * n; t.koy(elips(b, b, .018, 8, 6), TAS[i], { d: 'isik', k: 'kafa', yer: p, don: [0, q, 0], kalin: 1.6 }); }); if (n > 2) for (let i = 0; i < 4; i++) { const q = i / 4 * T2; t.koy(yildiz(.030, .012, 4, .4), '#fffbe0', { d: 'isik', k: 'hale', yer: [sin(q) * .33, .985 + .02 * (i % 2), -.02 + cos(q) * .33], don: [0, q, 0], kalin: 1.2 }); } }
    else if (e.yuva === 'zirh') { for (let i = 0; i < n; i++) t.iki(s => { const q = s * (.42 + i * .40); t.koy(elips(.018 + .003 * n, .018 + .003 * n, .016, 8, 6), TAS[i], { d: 'isik', k: 'govde', yer: [sin(q) * .150, .350, cos(q) * .146], don: [0, q, 0], kalin: 1.6 }); }); if (n > 2) t.iki((s, h) => t.koy(yildiz(.040, .016), '#fff6b0', { d: 'isik', k: () => ({ gogus: .45, ['kol_' + h]: .55 }), yer: [s * .150, .600, .035], don: [-.5, s * .3, 0], kalin: 1.6 })); }
    else if (e.yuva === 'pelerin' && e.pel) { const M = [[.22, .74], [.78, .74], [.5, .80], [.32, .55], [.68, .55], [.16, .42], [.84, .42]].slice(0, (e.pel.boy || .45) < .4 ? n : 1 + 2 * n); for (const q of M) pelYildiz(t, e.pel, q[0], min(q[1], (e.pel.etek ? e.pel.etek(q[0]) : 1) * .84), .013 + .002 * n); }
    return DUZ[a] = t.L;
  }
  function olustur(kod, sec) {
    kod = ko(kod); const e0 = TN(kod), dz = kis(sec && sec.duzey | 0, 0, 3); let e = e0; if (e && dz) e = (e0.duzeyli || (e0.duzeyli = {}))[dz] || (e0.duzeyli[dz] = { yuva: e0.yuva, boya: e0.boya, geo: null }); if (!e) return { yuva: null, grup: null, boy: 0, govdeBoya: null, guncelle() { } };
    if (!e.geo) { e.geo = birlestir(parcalar(kod).concat(dz ? duzeyParca(kod, dz) : [], L[e0.pelerin] ? parcalar(e0.pelerin) : [])); e.geo.computeBoundingBox(); const b = e.geo.boundingBox, c = b.getCenter(V()), s = b.getSize(V()); e.geo.translate(-c.x, -c.y, -c.z); e.geo.computeBoundingSphere(); e.geo.computeBoundingBox(); e.boy = max(s.x, s.y, s.z) * 1.65; }
    const grup = new THREE.Group(), a = new THREE.Mesh(e.geo, mat()); a.add(new THREE.Mesh(MV.sadeGeo(e.geo), knt())); a.children[0].name = 'kontur'; a.scale.setScalar(1.65); grup.add(a); if (e.yuva === 'pelerin') a.rotation.y = PI; // pelerinin süslü yüzü öne
    return { yuva: e.yuva, grup, boy: e.boy, govdeBoya: e.boya || null, guncelle(dt) { uT.value += dt || 0; } };
  }
  /* giyen kişi başına durum */
  const BOS = ['baslik', 'zirh', 'pelerin'], v1 = V(), v2 = V(), v3 = V(), v4 = V(), q1 = new THREE.Quaternion(), mi = new THREE.Matrix4(), mb = new THREE.Matrix4();
  function kur(k) {
    let gm = null; k.grup.traverse(o => { if (!gm && o.isSkinnedMesh && o.name !== 'kontur' && /govde/.test(o.name)) gm = o; }); if (!gm) return null;
    const S = gm.skeleton, ad = {}, kemik = S.bones.slice(), ters = S.boneInverses.slice(); kemik.forEach((b, i) => ad[b.name] = i); const kok = S.bones[ad.kok] || S.bones[0], G = { k, gm, ad, ag: null, key: '', kok: kok.parent, t: 0, nok: [], din: {}, ilk: true };
    const ekle = (n, p, ust) => { const b = new THREE.Bone(); b.name = n; ad[n] = kemik.length; kemik.push(b); ters.push(new THREE.Matrix4().makeTranslation(-p.x, -p.y, -p.z)); if (ust) { mb.copy(S.boneInverses[ad[ust]]).multiply(mi.makeTranslation(p.x, p.y, p.z)).decompose(b.position, b.quaternion, b.scale); b.userData.q0 = b.quaternion.clone(); S.bones[ad[ust]].add(b); } else { b.position.copy(p); G.kok.add(b); } return b; };
    for (let i = 0; i < SIR; i++) for (let j = 0; j < SUT; j++) { const p = pelNok(j / (SUT - 1), i / (SIR - 1), {}); G.nok.push({ i, j, r: p, p: p.clone(), w: p.clone(), o: p.clone(), b: ekle('p' + i + j, p) }); }
    for (const n of G.nok) n.qr = yonler(G, n, 'r', new THREE.Quaternion()).clone().invert(); G.kanL = ekle('kan_L', V(.055, .47, -.135), 'gogus'); G.kanR = ekle('kan_R', V(-.055, .47, -.135), 'gogus'); G.hale = ekle('hale', V(0, 1.0, -.02), 'kafa'); G.salla = ekle('salla', V(0, 1.0, -.03), 'kafa');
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
      const N = G.nok, hizi = kis(k.hiz || 0, 0, 6); v1.setFromMatrixPosition(W); if (G.ilk || v1.distanceToSquared(G.son || v1) > 4) G.sifir = true; (G.son = G.son || V()).copy(v1); G.ilk = false;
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
    if (e.baslik) { G.hale.quaternion.copy(G.hale.userData.q0).multiply(q1.setFromAxisAngle(v1.set(0, 1, 0), G.t * 1.1)); G.hale.position.y += 0; const s = k._feza && k._feza.sac; if (s && G.sq === undefined) G.sq = s; const S = L[e.baslik]; if (s) { s.scale.setScalar(S && S.acik ? 1 : .01); q1.copy(k._feza.q0).invert().multiply(s.quaternion); G.salla.quaternion.copy(G.salla.userData.q0).multiply(q1); } }
  }
  const RENK = { kumas: 'uK1', sus: 'uK2', pantolon: 'uK3', deri: 'uK4', atki: 'uK5' };
  /* çıkarılan parçanın kemik görselini ekran kartından bırak (yeniden çizilirse kendiliğinden kurulur) */
  function kemikBirak(g) { g.traverse(o => { if (o.isSkinnedMesh && o.skeleton) o.skeleton.dispose(); }); }
  function giydir(k, sec) {
    if (!k) return null; sec = sec || {}; if (!k.hazir) { k._giysiBekle = sec; if (!k._giysiSay) { k._giysiSay = 1; const f = () => { if (k.hazir) { k._giysiSay = 0; giydir(k, k._giysiBekle); } else if (k._giysiSay++ < 600) setTimeout(f, 100); }; setTimeout(f, 50); } return null; }
    const G = k._giysi || (k._giysi = kur(k)); if (!G) return null; const e = {}; for (const y of BOS) { const c = ko(sec[y]); e[y] = c && L[c] && L[c].yuva === y ? c : null; } e.pelerin = e.zirh && L[L[e.zirh].pelerin] ? L[e.zirh].pelerin : null;
    const DZ = Object.assign({}, sec.duzey); DZ.pelerin = DZ.zirh | 0;
    if (sec.silah !== undefined && window.SILAH && k.tak) { const c = sec.silah && sec.silah.kod || sec.silah || null, n = DZ.silah | 0, y = c + '|' + n; if (G.silah !== y) { G.silah = y; try { const es = G.silahN; k.tak('el', G.silahN = c ? SILAH.olustur(c, { duzey: n }) : null); if (es && es.grup) kemikBirak(es.grup); } catch (x) { MV.hata(x, 'giysi silah'); } } }
    const key = BOS.map(y => (e[y] || '-') + (e[y] ? DZ[y] | 0 : '')).join('|'); if (key === G.key) return G; G.key = key; G.e = e; G.ilk = !G.ag || G.ilk; const s = k._feza && k._feza.sac; if (s) s.scale.setScalar(e.baslik && !L[e.baslik].acik ? .01 : 1);
    if (G.ag) { G.ag.parent.remove(G.ag); kemikBirak(G.ag); G.ag.geometry.dispose(); const c = G.ag.children[0].geometry; if (c !== G.ag.geometry) c.dispose(); G.ag = null; }
    if (G.boya0) { for (const a in G.boya0) k.u[a].value.copy(G.boya0[a]); const b = e.zirh && L[e.zirh].boya; if (b) for (const a in b) { const y = RENK[a] || a; if (k.u[y]) k.u[y].value.set(b[a]); } }
    let P = []; for (const y of BOS) if (e[y]) P = P.concat(parcalar(e[y]), DZ[y] | 0 ? duzeyParca(e[y], min(3, DZ[y] | 0)) : []); if (!P.length) return G;
    const g = birlestir(P, G.ad), a = new THREE.SkinnedMesh(g, mat()); a.name = 'giysi'; a.frustumCulled = false; a.bind(G.isk, G.gm.bindMatrix); const c = new THREE.SkinnedMesh(MV.sadeGeo(g, .3), knt()); c.bind(G.isk, G.gm.bindMatrix); c.name = 'kontur'; c.frustumCulled = false; a.add(c); G.gm.parent.add(a); G.ag = a; oynat(G, 1e-3); return G;
  }
  window.GIYSI = { liste: L, tanim, olustur, giydir, kodlar: y => Object.keys(L).filter(c => !L[c].gizli && (!y || L[c].yuva === y)), malzeme: () => [mat(), knt()] };
})();
