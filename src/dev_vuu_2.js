/* Gök balinası Vuu ile karşılaşma: "Alçalınca sırtına atla" (PLAN §3.6). Beden: dev_vuu.js. Sahibi: s_vuu.
   1: kuyruk şapırtısı / fıskiye / şarkı halkası → çenesini adaya koyar, altın halkadan sırtına → uçarken 3 kristal.
   2: ada bulut denizine gömülür; dört baloncuktan sıçra → sırtta 4 kristal, delikten fıskiye.
   3: sırtta 4 kristal, Vuu yan döner (yukarı koş) → fıskiyeyle göğe, altında tam TAKLA → alnındaki büyük kristal.
   Sırtın ve baloncukların üstü sanal yer: savaş sürerken DUNYA.y/it/yol/gorus/mesafe sarılır (yama), kapanınca aynen geri konur. */
(function () {
  'use strict';
  if (!window.DEV) return;
  const ZR = () => !!(window.ZORLUK && ZORLUK.zorMu);   // zor (yetişkin) kipi: sayılar anında okunur, oyun ortasında değişebilir
  const PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, hyp = Math.hypot, exp = Math.exp, kis = MV.kis, yum = MV.yum, kar = MV.kar;
  const O = () => window.OYUNCU, P = { x: 0, y: 0, z: 0 }, nk = (x, y, z) => { P.x = x; P.y = y; P.z = z; return P; };
  const ef = (ad, v, o) => { const E = window.EFEKT; if (E && E[ad]) try { E[ad](v, o); } catch (e) { KAYIP.hata('vuu efekt ' + ad, e); } };
  const ses = (ad, o) => SAVAS.ses(ad, o), isr = o => window.ISARET ? ISARET.goster(o) : null, bit = i => { if (i && i.bitir) i.bitir(true); return null; };
  const OL = 1.15, SIRTY = 1.9 * OL, BURUN = 9.25 * OL;               // ölçek · dönme eksenine uzaklık · sırttan burun ucuna
  const KRE = [null, [2, 0, 1], [0, 1, 3, 4], [0, 1, 3, 4]], KVUR = [0, 6, 8, 7], BUYUK = 5, YOL = [[0, 5.0], [-4.5, 2.4], [-1.0, -.6], [3.4, -2.6]], BR = 1.55;
  let X = null, ES = null;
  /* emek: uğraşan (yürüyen ya da vuran) çocuk bir evrede uzun kalırsa yardım 0..1 usulca büyür; hiçbir şey yapmayana büyümez */
  const EMEK = { s: 0, b: 9, k: 0, e: 0 };
  function emekAdim(d, dt) {
    if (!/^(gez|uyari|saldiri|acik|zayif)$/.test(d.durum)) return; if (EMEK.e !== d.evre) { EMEK.s = EMEK.e && EMEK.s > 42 ? 14 : 0; EMEK.e = d.evre; }
    const g = window.GIRDI && GIRDI.yurume; EMEK.b = g && g.guc > .25 || OYUNCU.vurus ? 0 : EMEK.b + dt; if (EMEK.b < 2.5) EMEK.s += dt; if (ZR()) EMEK.s = 0; EMEK.k = kis((EMEK.s - 24) / 18, 0, 1);
  }
  const emekSil = () => { EMEK.s = EMEK.k = EMEK.e = 0; EMEK.b = 9; };

  /* ---------- sanal yer ---------- */
  const L = { x: 0, z: 0 };
  function yerel(x, z) { const s = X.S, dx = x - s.x, dz = z - s.z; L.x = (dx * s.bz - dz * s.bx) / s.det; L.z = (s.ax * dz - s.az * dx) / s.det; return L; }
  const sirtY = l => X.S.y + X.S.ay * l.x + X.S.by * l.z, onSinir = x => 3.05 - .05 * x * x;
  function sirtOku() { // sırt düzlemi: merkez + iki eksen
    const s = X.S, h = X.h, v = X.v1; h.sirtNokta(0, 0, v); const x = v.x, y = v.y, z = v.z; h.sirtNokta(1, 0, v); s.ax = v.x - x; s.ay = v.y - y; s.az = v.z - z; h.sirtNokta(0, 1, v); s.bx = v.x - x; s.by = v.y - y; s.bz = v.z - z; s.x = x; s.y = y; s.z = z; s.det = s.ax * s.bz - s.bx * s.az; if (abs(s.det) < .05) s.det = .05;
  }
  const sirtaYer = (lx, lz) => { const s = X.S; L.x = s.x + s.ax * lx + s.bx * lz; L.z = s.z + s.az * lx + s.bz * lz; return L; };
  function yama() {
    if (ES || !window.DUNYA) return; const D = window.DUNYA; ES = { D, y: D.y, it: D.it, yol: D.yol, gorus: D.gorus, mesafe: D.mesafe }; const cik = { x: 0, z: 0 };
    const icte = (x, z, pay) => { const l = yerel(x, z); return abs(l.x) < 3.1 + pay && l.z > -1.95 - pay && l.z < onSinir(l.x) + pay; };
    D.y = (x, z) => { const m = X && X.mod; if (m === 'sirt' && icte(x, z, .5)) return sirtY(L); if (m === 'kon' && hyp(x - X.kon.x, z - X.kon.z) < 3) return X.kon.y; if (m === 'balon') { const b = balonda(x, z, .1); if (b) return b.ust; } return ES.y.call(D, x, z); };
    D.it = (o, r) => {
      const m = X && X.mod, u = O(); if (!m || o !== u && (o.grup || o.k)) return ES.it.call(D, o, r); if (u.durum === 'tasin' && o === u || u.durum === 'dusuk') return false;
      if (m === 'sirt') { const l = yerel(o.x, o.z), a = kis(l.x, -3.1, 3.1), b = kis(l.z, -1.95, onSinir(a)); if (abs(a - l.x) + abs(b - l.z) < .001) return false; sirtaYer(a, b); o.x = L.x; o.z = L.z; return true; }
      if (m === 'balon') { const b = X.B[X.bi], dx = o.x - b.x, dz = o.z - b.z, d = hyp(dx, dz), k = BR - .5; if (d <= k) return false; o.x = b.x + dx / d * k; o.z = b.z + dz / d * k; return true; } return false;
    };
    D.yol = (a, b, c, d) => { if (X && X.mod && typeof a !== 'object') { cik.x = c; cik.z = d; return cik; } return ES.yol.call(D, a, b, c, d); };
    D.gorus = function (a, b, c, d, r) { return X && X.mod ? true : ES.gorus.apply(D, arguments); };
    D.mesafe = (x, z) => { const m = X && X.mod; return m === 'sirt' ? (icte(x, z, .45) ? 1 : -1) : m ? -1 : ES.mesafe.call(D, x, z); };
  }
  function yamaKaldir() { if (!ES) return; const D = ES.D; ['y', 'it', 'yol', 'gorus', 'mesafe'].forEach(a => { D[a] = ES[a]; }); ES = null; }

  /* ---------- bulut pufları: fıskiye, şapırtı, uçarken geçen bulutlar; tek çizim ---------- */
  const NP = 150, BUL = ['#ffffff', '#ffe4f0', '#ece6ff', '#fff2dd', '#cfe6ff'].map(h => new THREE.Color(h));
  function pufKur() {
    const q = new THREE.InstancedBufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); q.setIndex([0, 1, 2, 0, 2, 3]); const A = new THREE.InstancedBufferAttribute(new Float32Array(NP * 4), 4), B = new THREE.InstancedBufferAttribute(new Float32Array(NP * 4), 4); A.setUsage(THREE.DynamicDrawUsage); B.setUsage(THREE.DynamicDrawUsage); q.setAttribute('iA', A); q.setAttribute('iB', B); q.instanceCount = 0;
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: 'attribute vec4 iA,iB; varying vec4 vB; varying vec2 vQ; void main(){ vB=iB; vQ=position.xy; vec4 o=viewMatrix*vec4(iA.xyz,1.); o.xy+=position.xy*iA.w; o.z+=iA.w*.4; gl_Position=projectionMatrix*o; }',
      fragmentShader: `varying vec4 vB; varying vec2 vQ; void main(){ vec2 q=vQ; float an=atan(q.y,q.x), l=length(q)*(1.+.07*sin(an*5.+vB.r*9.)+.04*sin(an*9.)); float a=1.-smoothstep(.70,.98,l); vec3 c=vB.rgb; float g=dot(q,vec2(-.45,.8)); c=mix(c*vec3(.76,.73,.95),c,smoothstep(-.8,.15,g)); c=mix(c,vec3(1.),smoothstep(.1,.7,g)); gl_FragColor=vec4(c,a*vB.a); if(gl_FragColor.a<.004) discard;
        #include <colorspace_fragment>
        }` });
    const ag = new THREE.Mesh(q, m); ag.frustumCulled = false; ag.renderOrder = 6; const Z = []; for (let i = 0; i < NP; i++) Z.push({ o: 0, s: 1, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, b: 1, g: 0, r: BUL[0], a: 1 }); let k = 0;
    return { ag, at(x, y, z, vx, vy, vz, b, s, g, a) { const p = Z[k = (k + 1) % NP]; p.o = p.s = s; p.x = x; p.y = y; p.z = z; p.vx = vx; p.vy = vy; p.vz = vz; p.b = b; p.g = g || 0; p.a = a || .95; p.r = BUL[k % 5]; },
      adim(dt) { let n = 0; for (let i = 0; i < NP; i++) { const p = Z[i]; if (p.o <= 0) continue; p.o -= dt; p.vy -= p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; const u = 1 - p.o / p.s; A.setXYZW(n, p.x, p.y, p.z, p.b * min(1, .35 + u * 3) * (1 + u * .3)); B.setXYZW(n, p.r.r, p.r.g, p.r.b, p.a * min(1, max(0, p.o) * 3.2)); n++; } q.instanceCount = n; ag.visible = n > 0; A.needsUpdate = B.needsUpdate = true; } };
  }
  const rn = a => (MV.rnd() * 2 - 1) * a;
  function sapir(x, y, z, n, g) { for (let i = 0; i < n; i++) { const a = i / n * 2 * PI + rn(.3); X.puf.at(x, y + .2, z, sin(a) * g, 1.5 + MV.rnd() * 2, cos(a) * g, .5 + MV.rnd() * .5, .8, 5); } }
  /* yerden göğe bulut sütunu */
  function fiskiye(x, y, z, sn, guc) { X.fis.push({ x, y, z, t: 0, sn: sn || .7, g: guc || 1, b: 0 }); ses('su', { guc: .8, ara: .08 }); ses('puf', { guc: .7, ara: .08 }); }
  function fisAdim(dt) { for (let i = X.fis.length - 1; i >= 0; i--) { const f = X.fis[i]; f.t += dt; f.b += dt * 46; while (f.b > 1) { f.b--; X.puf.at(f.x + rn(.35), f.y + .2, f.z + rn(.3), rn(1.1), (8 + rn(2)) * f.g, rn(.8), (.42 + MV.rnd() * .4) * f.g, .75, 11); } if (f.t >= f.sn) X.fis.splice(i, 1); } }

  /* ---------- gölge, bulut denizi, şarkı halkası, baloncuklar ---------- */
  const duz = (en, boy, u, frag, sira) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(en, boy).rotateX(-PI / 2), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: u, vertexShader: 'varying vec2 q; varying vec3 w; void main(){ q=position.xz; vec4 k=modelMatrix*vec4(position,1.); w=k.xyz; gl_Position=projectionMatrix*viewMatrix*k; }', fragmentShader: 'varying vec2 q; varying vec3 w;\n' + frag + '\n' })); m.renderOrder = sira; m.visible = false; m.frustumCulled = false; return m; };
  const GUR = 'float h2(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*4375.85); } float gr(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }';
  function golgeKur() { return duz(28, 28, { a: { value: 0 }, t: { value: 0 } }, `uniform float a,t; float el(vec2 p,vec2 r){ return (length(p/r)-1.)*min(r.x,r.y); } float kp(vec2 p,vec2 A,vec2 B,float r0,float r1){ vec2 u=p-A,v=B-A; float h=clamp(dot(u,v)/dot(v,v),0.,1.); return length(u-v*h)-mix(r0,r1,h); }
      void main(){ vec2 p=q; p.x=abs(p.x); float d=min(el(p,vec2(4.,6.2)),el(p-vec2(0.,6.),vec2(4.6,4.3))); d=min(d,kp(p,vec2(0.,-4.),vec2(0.,-10.),2.3,.6)); d=min(d,kp(p,vec2(.2,-10.),vec2(4.2,-12.2),1.1,.3)); d=min(d,kp(p,vec2(3.,1.),vec2(11.6,-2.6+sin(t)*.5),2.,.5)); float k=1.-smoothstep(-1.1,.9,d); gl_FragColor=vec4(.24,.16,.50,k*a*.50);
      #include <colorspace_fragment>
      }`, 1); }
  function denizKur() { return duz(70, 60, { a: { value: 0 }, t: { value: 0 } }, GUR + `uniform float a,t; void main(){ vec2 p=w.xz*.26; float n=gr(p+vec2(t*.10,t*.05))*.55+gr(p*2.3-vec2(t*.08,0.))*.3+gr(p*5.+t*.1)*.15; float s=smoothstep(.34,.66,n); vec3 c=mix(vec3(.34,.42,.86),vec3(.66,.62,.95),s); c=mix(c,vec3(1.,.84,.93),smoothstep(.54,.74,n)); float k=1.-smoothstep(20.,30.,length(q)); gl_FragColor=vec4(c,a*k*mix(.94,1.,s));
      #include <colorspace_fragment>
      }`, 1); }
  function halkaKur() { return duz(56, 56, { r: { value: 1 }, y: { value: 0 }, g: { value: .5 }, a: { value: 0 }, t: { value: 0 } }, `uniform float r,y,g,a,t; void main(){ float l=length(q), d=l-r, an=atan(q.x,q.y)-y; an=atan(sin(an),cos(an)); float ka=abs(an), ac=smoothstep(g-.02,g+.05,ka), dal=.10*sin(an*46.+t*9.); float w=abs(d+dal);
      float k=(1.-smoothstep(.40,.50,w))*ac; vec3 c=mix(vec3(1.,.55,.78),vec3(.56,.62,1.),smoothstep(-.42,.42,d+dal)); c=mix(c,vec3(1.,.97,.9),1.-smoothstep(.05,.16,w)); float iz=ac*smoothstep(-2.6,-.4,d)*(1.-smoothstep(-.4,-.3,d))*(.10+.18*step(.5,fract(d*1.4)));
      float ku=smoothstep(.40,.50,w)*(1.-smoothstep(.50,.60,w))*ac; c=mix(c,vec3(.38,.20,.58),ku); k=max(k,ku*.9);
      float al=(1.-ac)*(1.-smoothstep(.7,1.6,abs(d)))*(.35+.35*smoothstep(.45,.55,abs(fract(l*.9-t*1.6)-.5)*2.)); c=mix(c,vec3(1.,.84,.30),step(k,al)); k=max(max(k,iz),al); gl_FragColor=vec4(c,k*a);
      #include <colorspace_fragment>
      }`, 3); }
  function balonKur(i) {
    const g = new THREE.Group(), m = new THREE.Mesh(BG || (BG = new THREE.SphereGeometry(1, 36, 24)), BM || (BM = new THREE.ShaderMaterial({ transparent: true, depthWrite: true, uniforms: { t: { value: 0 } }, vertexShader: 'varying vec3 n,v,p; void main(){ p=position; vec4 o=modelViewMatrix*vec4(position,1.); v=normalize(-o.xyz); n=normalize(normalMatrix*normal); gl_Position=projectionMatrix*o; }', fragmentShader: `uniform float t; varying vec3 n,v,p; void main(){ float f=1.-max(dot(normalize(n),v),0.); vec3 r=.5+.5*cos(6.28*(f*1.2+p.y*.3+t*.12+vec3(0.,.33,.67))); vec3 c=mix(vec3(.62,.84,1.),vec3(1.,.72,.88),smoothstep(-.4,.7,p.y+p.x*.4)); c=mix(c,r*.55+.5,smoothstep(.25,.9,f)*.75); vec3 h=normalize(n); float s=smoothstep(.90,.95,dot(h,normalize(vec3(-.45,.72,.52))))+.6*smoothstep(.965,.985,dot(h,normalize(vec3(.42,.55,.72)))); c=mix(c,vec3(1.),min(1.,s)); float k=smoothstep(.86,.95,f); c=mix(c,vec3(.30,.20,.62),k*.9); gl_FragColor=vec4(c,max(.93,k));
      #include <colorspace_fragment>
      }` }))); m.renderOrder = 2; g.add(m); g.visible = false; return { g, m, i, x: 0, z: 0, ust: 0, ez: 0, ezV: 0, ac: 0 };
  }
  let BG = null, BM = null;
  function balonda(x, z, pay) { for (let i = 0; i < 4; i++) { const b = X.B[i]; if (hyp(x - b.x, z - b.z) < BR + pay) return b; } return null; }
  function balonAdim(dt) { const ac = X.deniz > .5; if (BM) BM.uniforms.t.value = X.t; for (let i = 0; i < 4; i++) { const b = X.B[i], k = X.d.alan.r / 8.5; b.ac += ((ac && X.t > X.denT + i * .16 ? 1 : 0) - b.ac) * min(1, dt * 7); b.x = X.cx + YOL[i][0] * k; b.z = X.cz + YOL[i][1] * k; b.ezV += (-b.ez * 190 - b.ezV * 9) * dt; b.ez += b.ezV * dt; const s = kis(b.ez, -.35, .35), yu = .10 * sin(X.t * 1.9 + i * 1.7); b.ust = X.y0 + 1.35 + yu - s * .8; b.g.visible = b.ac > .02; b.g.position.set(b.x, X.y0 + .35 + yu, b.z); b.m.scale.set(BR * 1.12 * (1 + s * .5) * b.ac, 1.0 * (1 - s) * b.ac + .001, BR * 1.12 * (1 + s * .5) * b.ac); } }

  /* ---------- balinanın yeri: yumuşak yaylar; dönme gövdenin ortasından ---------- */
  function sd(o, k, h, w, dt) { const v = o['v' + k], x = o[k] - h, b = v + w * x, q = exp(-w * dt); o[k] = h + (x + b * dt) * q; o['v' + k] = (b - w * (x + b * dt)) * q; }
  function git(x, y, z, yon, w) { const H = X.H; H.x = x; H.y = y; H.z = z; H.yon = yon; H.w = w || 2.4; }
  function koy(x, y, z, yon) { const W = X.W; W.x = x; W.y = y; W.z = z; W.yon = yon; W.vx = W.vy = W.vz = W.vyon = 0; git(x, y, z, yon); }
  function balinaYaz(dt) {
    const W = X.W, H = X.H, g = X.h.grup; sd(W, 'x', H.x, H.w, dt); sd(W, 'y', H.y, H.w, dt); sd(W, 'z', H.z, H.w, dt); const f = W.yon + SAVAS.sar(H.yon - W.yon); sd(W, 'yon', f, H.w, dt); if (!X.takla) sd(W, 'yat', H.yat, 2.6, dt);
    const r = W.yat, s = -sin(r) * SIRTY; g.rotation.set(0, W.yon, r); g.position.set(W.x + s * cos(W.yon), W.y - SIRTY + SIRTY * cos(r), W.z - s * sin(W.yon)); X.h.yuk(0); X.h.guncelle(dt, X.t);
    const G = X.golge, u = X.y0 - W.y, a = X.golgeH == null ? kis(u / 5, 0, 1) : X.golgeH; X.ga += (a - X.ga) * min(1, dt * 4); G.visible = X.ga > .02; G.material.uniforms.a.value = X.ga * (1 - X.deniz * .4); G.material.uniforms.t.value = X.t * 1.3; G.position.set(W.x, X.y0 + (X.deniz > .3 ? .62 : .09), W.z); G.rotation.y = W.yon; G.scale.setScalar(X.golgeB);
  }
  const poz = (a, e) => { if (X.h.pozAdi !== a) X.h.poz(a, 0, e); }, ceneZ = () => X.cz - X.d.alan.r + 3 - BURUN;

  /* ---------- adım sırası: her adım {ad, f(dt,t)→bitti mi} ---------- */
  function gec(ad, o) { X.hal = ad; X.ht = 0; X.v = o || {}; const a = ADIM[ad]; if (a && a.bas) a.bas(X.v); }
  function sonraki() { const L_ = X.sira; if (!L_.length) siraKur(); const a = X.sira.shift(); gec(a[0], a[1]); }
  function siraKur() {
    const d = X.d, n = X.tur++, s = O().x > X.cx ? 1 : -1; if (EMEK.k >= .6 && d.evre !== 2) X.sira = [['yanas']]; else if (d.evre === 1) X.sira = [[['sapir', { s }], ['fis'], ['sarki', { n: 1 }], ['yanas']], [['fis'], ['yanas']], [['sarki', { n: 1 }], ['sapir', { s: -s }], ['yanas']]][n < 2 ? n : 1 + n % 2].slice();
    else if (d.evre === 2) X.sira = [['balon']]; else X.sira = [[['sapir', { s }], ['sarki', { n: 2 }], ['yanas']], [['sapir', { s }], ['sapir', { s: -s, cabuk: 1 }], ['yanas']], [['fis'], ['yanas']]][n % 3].slice();
    if (ZR() && d.evre !== 2 && X.sira.length > 1) X.sira.splice(-1, 0, ['sapir', { s: MV.rnd() < .5 ? s : -s, cabuk: 1 }]);   // zorda her turda bir hamle fazla
  }
  const DAL = 9;
  /* dalıp adanın altından yeni yerine geçer; gölgesi adanın üstünden süzülür. true: vardı */
  function altindan(x, z, yon, dt) { const v = X.v, W = X.W; if (v.dal === undefined) { v.dal = 0; v.dt = 0; } v.dt += dt; if (!v.dal) { poz('gez'); git(W.x, X.y0 - DAL, W.z, W.yon, 3.2); if (W.y < X.y0 - DAL * .62 || v.dt > 1.5) { v.dal = 1; v.dt = 0; ses('ruzgar', { guc: .4 }); } return false; } git(x, X.y0 - DAL, z, yon, 3); return hyp(W.x - x, W.z - z) < 2.2 || v.dt > 2.2; }
  const ADIM = {
    gel: { f() { return false; } },
    /* Kuyruk şapırtısı: arkasını döner, koca kuyruğu kalkar, çizgiye iner */
    sapir: { bas(v) { v.f = v.f || 0; }, f(dt, t, v) {
      const d = X.d, R = d.alan.r, o = O(), W = X.W, yx = X.cx + v.s * (R + 5.4), yy = X.y0 + 2.1; if (v.f === 0) { v.z = kis(o.z, X.cz - R * .45, X.cz + R * .5); if (altindan(yx, v.z, v.s * PI / 2, dt)) { v.f = .5; v.t = 0; poz('saldiri2_haz'); ses('balina', { guc: .7 }); } return false; }
      if (v.f === .5) { v.t += dt; git(yx, yy, v.z, v.s * PI / 2, 5); if (v.t > .55) { v.f = 1; v.t = 0; ses('uyari', { guc: .7, hiz: .8 }); v.sn = (v.cabuk ? 1.15 : 1.4) * ZORLUK.uyari() + .25 + X.pay; v.i = isr({ tur: 'cizgi', x: X.cx + v.s * (R + .3), z: v.z, yon: -v.s * PI / 2, boy: 10, en: 3.2, anlam: 'kac', sure: v.sn, dolar: true, y: X.y0 }); } return false; }
      v.t += dt; if (v.f === 1) { if (v.t < v.sn * .5) v.z += (kis(o.z, X.cz - R * .5, X.cz + R * .55) - v.z) * min(1, dt * 3); if (v.i) v.i.z = v.z; git(yx, yy, v.z, v.s * PI / 2, 4.5); if (v.t >= v.sn - .2 && !v.in) { v.in = 1; poz('saldiri2'); ses('savur', { guc: 1, hiz: .5 }); } if (v.t >= v.sn) { v.f = 2; v.t = 0; v.i = bit(v.i); d.sarsinti(6); ses('dalga', { guc: 1 }); ses('vurAgir', { guc: .9 }); for (let k = 0; k < 5; k++) sapir(X.cx + v.s * (R - 1 - k * 2), X.y0, v.z, 6, 3.4); ef('halka', nk(X.cx + v.s * 4, X.y0 + .15, v.z), { boy: 3.6, yatik: true, renk: '#ffe4f0' }); const n = d.vurulma0; d.vurKutu({ bicim: { tur: 'cizgi', x: X.cx + v.s * (R + .3), z: v.z, yon: -v.s * PI / 2, boy: 9.8, en: 3.0 }, itme: 2 }); } return false; }
      /* kuyruk yerde yatarken vurulursa gıdıklanır */
      if (v.t < 1.0) { d.x = X.cx + v.s * (R - 3.4); d.z = v.z; d.r = 1.5; d.dokunulmaz = false; return false; } return true; }, son() { X.d.dokunulmaz = true; } },
    /* Fıskiye: çenesini kaldırır, hapşırır gibi üfler; yerde dört daire sırayla */
    fis: { bas(v) { v.f = 0; v.n = 0; v.c = []; }, f(dt, t, v) {
      const d = X.d, o = O(), kz = ceneZ() - .6; if (v.f === 0) { if (altindan(X.cx, kz, 0, dt)) { v.f = 1; v.t = 0; poz('saldiri3_haz'); ses('emme', { guc: .7 }); } return false; } v.t += dt; git(X.cx, X.y0 + 2.6, kz, 0, 3); X.h.bak(o.x, o.y + 1, o.z); if (v.t > .9 && !v.uf) { v.uf = 1; X.h.poz('saldiri3'); ses('hapsu', { guc: .9 }); ses('su', { guc: .8 }); }
      const N = ZR() ? 6 : 4, T = v.n < N && v.t > .5 + v.n * (ZR() ? .42 : .62); if (T) { const q = v.n % 2 ? 1.5 : 0, a = MV.rnd() * 6.28, c = { x: o.x + sin(a) * q, z: o.z + cos(a) * q, t: 0, sn: 1.05 * ZORLUK.uyari() + X.pay }; const u = hyp(c.x - X.cx, c.z - X.cz), m = d.alan.r - 1; if (u > m) { c.x = X.cx + (c.x - X.cx) / u * m; c.z = X.cz + (c.z - X.cz) / u * m; } c.i = isr({ tur: 'daire', x: c.x, z: c.z, r: 1.3, anlam: 'kac', sure: c.sn, dolar: true, y: X.y0 }); v.n++; v.c.push(c); }
      daireler(v.c, dt, X.y0); return v.n >= N && !v.c.length && v.t > 3.6; }, son(v) { v.c.forEach(c => bit(c.i)); X.h.bak(); } },
    /* Şarkı: ağzından genişleyen halka; altın aralıktan geç */
    sarki: { bas(v) { v.f = 0; v.k = 0; }, f(dt, t, v) {
      const o = O(), kz = ceneZ() - .4, U = X.halka.material.uniforms; if (v.f === 0) { if (altindan(X.cx, kz, 0, dt)) { v.f = 1; v.t = 0; poz('saldiri1_haz'); ses('uyari', { guc: .6, hiz: .7 }); } return false; } v.t += dt; git(X.cx, X.y0 + 2.6, kz, 0, 3); X.h.bak(o.x, o.y + 1, o.z); const zc = kz + BURUN - 1.6;
      if (v.f === 1) { if (v.t > 1.1 + (v.k ? -.7 : 0)) { v.f = 2; v.t = 0; v.r = 1.4; v.vur = 0; const y = Math.atan2(o.x - X.cx, o.z - zc), yan = v.k ? -v.yan : y > 0 ? -1 : 1; v.yan = yan; v.y = kis(y + yan * .55, -.95, .95); poz('sevin'); ses('balina', { guc: 1, hiz: v.k ? 1.15 : 1 }); for (let i = 0; i < 4; i++) ses('nota', { nota: i * 2, gecik: i * .16, guc: .6 }); } return false; }
      v.r += (3.7 + .5 * (X.d.evre > 1) + (ZR() ? 1.1 : 0)) * (X.pay ? .82 : 1) * dt; const mx = X.d.alan.r * 2 + 1, a = min(1, v.t * 4) * kis((mx + 2 - v.r) / 2, 0, 1), g = (ZR() ? .36 : .46) + X.pay * .6; X.halka.visible = a > .01; X.halka.position.set(X.cx, X.y0 + .14, zc); U.r.value = v.r; U.y.value = v.y; U.g.value = g; U.a.value = a; U.t.value = X.t;
      const dx = o.x - X.cx, dz = o.z - zc, l = hyp(dx, dz); X.gec = { x: X.cx + sin(v.y) * max(l, 4), z: zc + cos(v.y) * max(l, 4) }; if (!v.vur && abs(l - v.r) < .5 && v.r < mx) { if (abs(SAVAS.sar(Math.atan2(dx, dz) - v.y)) > g - .02) { v.vur = 1; o.vurul({ guc: 1, itme: 1.6, yon: Math.atan2(dx, dz), kaynak: X.d }); } else if (!v.gecti && l < v.r) { v.gecti = 1; ses('kalp', { guc: .6 }); ef('kivilcim', nk(o.x, o.y + 1, o.z), { boy: .8, n: 8, renk: '#ffd23a' }); } }
      if (v.r > mx + 2) { X.halka.visible = false; X.gec = null; v.gecti = 0; if (++v.k < (v.n || 1) + (ZR() ? 1 : 0)) { v.f = 1; v.t = 0; poz('saldiri1_haz'); return false; } return true; } return false; }, son() { X.halka.visible = false; X.gec = null; X.h.bak(); } },
    /* Yanaşma: gölge büyür, Vuu çenesini adanın kenarına koyar; altın halkaya giren sırtına zıplar */
    yanas: { bas(v) { v.f = 0; }, f(dt, t, v) {
      const o = O(), d = X.d, kz = ceneZ(), hz = X.cz - d.alan.r + 4.7; X.golgeB = 1 + .25 * min(1, t); if (v.f === 0) { if (altindan(X.cx, kz, 0, dt)) { v.f = 1; v.t = 0; poz('alcal'); ses('balina', { guc: .8, hiz: 1.1 }); } return false; }
      v.t += dt; git(X.cx, X.y0 + 2.5, kz, 0, 2.6); X.h.bak(o.x, o.y + 1, o.z); const yr = max(1.5 + .45 * min(2, d.yardimDuzey), 1.5 + 2.4 * EMEK.k); if (v.t > .55 && !v.i) { v.i = isr({ tur: 'halka', x: X.cx, z: hz, r: yr, en: .36, anlam: 'git', y: X.y0 }); ses('seviye', { guc: .5 }); d.ders('vuu_ders', { soz: 'vuu_ders', ok: () => X.binis > 0, el: { x: X.cx, z: hz }, tur: 'yuru', sn: 7 }); } if (v.i) v.i.r = yr + .12 * sin(X.t * 6);
      if (v.i && Math.floor(X.t * 5) !== Math.floor((X.t - dt) * 5)) ef('kivilcim', nk(X.cx + rn(yr), X.y0 + .4, hz + rn(yr * .7)), { boy: .4, n: 3, renk: '#ffd23a' });
      if (v.i && /^(serbest|vurus)$/.test(o.durum) && (hyp(o.x - X.cx, o.z - hz) < yr || (d.yardimDuzey >= 3 || EMEK.k >= .8) && v.t > 2.2 && o.hiz > 1)) { bin(); return false; }
      if (v.t > 5.4 + X.pay * 6 + 2 * EMEK.k) { X.h.bak(); ses('esne', { guc: .6 }); d.tokezledi(); return true; } return false; }, son(v) { v.i = bit(v.i); X.golgeB = 1; X.h.bak(); } },
    /* 2. evre: ada bulut denizinin altında; baloncuktan baloncuğa */
    balon: { bas(v) { v.c = []; v.f = 0; v.bek = 2.6; v.dur = 0; }, f(dt, t, v) {
      const o = O(), d = X.d, son = X.bi === 3; if (v.f === 0) { const a = X.t * .8; if (X.bi < 2) { poz('gez'); git(X.cx + sin(a) * 9, X.y0 - 5.5, X.cz - 3 + cos(a) * 7, a + PI / 2, 2); } else if (altindan(X.cx, ceneZ(), 0, dt)) { v.f = 1; poz('alcal'); ses('balina', { guc: .8, hiz: 1.1 }); } } else { git(X.cx, X.y0 + 2.9, ceneZ() + .5, 0, 2.6); X.h.bak(o.x, o.y + 1, o.z); if (X.bi < 1) v.f = 0; }
      const hz = son ? v.f === 1 && X.W.y > X.y0 + 1.4 : true, hx = son ? X.cx + .6 : X.B[X.bi + 1].x, hzz = son ? ceneZ() + BURUN - 1 : X.B[X.bi + 1].z; X.gecB = { x: hx, z: hzz };
      if (hz && !v.i) { v.i = isr({ tur: 'halka', x: hx, z: hzz, r: 1.75, en: .34, anlam: 'git', y: son ? X.y0 + 1.6 : X.B[X.bi + 1].ust }); v.ib = X.bi; } if (v.i) { if (v.ib !== X.bi || !hz) v.i = bit(v.i); else { v.i.r = 1.7 + .12 * sin(X.t * 6); if (!son) v.i.y = X.B[X.bi + 1].ust; } }
      /* sıçrayış: yürüme yönü sıradaki halkaya bakıyorsa */
      const Y = window.GIRDI && GIRDI.yurume; if (Y && Y.guc > .3 && /^(serbest|vurus)$/.test(o.durum) && X.mod === 'balon') { const b = X.B[X.bi]; for (let k = 1; k >= -1; k -= 2) { let tx, tz; if (k > 0 && son) { if (!hz) continue; tx = hx; tz = hzz; } else { const q = X.B[X.bi + k]; if (!q || q.ac < .8) continue; tx = q.x; tz = q.z; } const ux = tx - b.x, uz = tz - b.z, ul = hyp(ux, uz), yl = hyp(Y.x, Y.z) || 1; if ((Y.x * ux + Y.z * uz) / ul / yl > (k > 0 ? .55 - .85 * EMEK.k : .55 + .4 * EMEK.k) && ((o.x - b.x) * ux + (o.z - b.z) * uz) / ul > (k > 0 ? .45 - .7 * EMEK.k : .45)) { if (k > 0 && son) { bin(); return false; } sicra(X.bi + k); break; } } }
      /* oyalananın baloncuğuna alttan fıskiye */
      v.bek -= dt; if (v.bek <= 0 && X.mod === 'balon' && !v.c.length && o.durum !== 'dusuk') { v.bek = ZR() ? 2.1 : 3.4; const b = X.B[X.bi], c = { x: b.x, z: b.z, t: 0, sn: 1.5 * ZORLUK.uyari() + X.pay, b }; c.i = isr({ tur: 'daire', x: b.x, z: b.z, r: 1.45, anlam: 'kac', sure: c.sn, dolar: true, y: b.ust + .05 }); v.c.push(c); } v.c.forEach(c => { if (c.i) c.i.y = c.b.ust + .05; }); daireler(v.c, dt, X.y0 + .5); return false; }, son(v) { v.i = bit(v.i); v.c.forEach(c => bit(c.i)); v.c.length = 0; X.h.bak(); X.gecB = null; } },
    /* burnuna, oradan iki gözünün arasından sırtına */
    bin: { f(dt, t, v) { git(X.cx, X.y0 + 2.6, X.H.z, 0, 3); return false; } },
    /* SIRTTA: Vuu havalanır, bulutların arasından süzülür */
    sirt: { bas(v) { X.binis++; v.c = []; v.sn = (X.d.evre === 3 ? 17 : X.d.evre === 2 ? 11 : 9) + X.pay * 8 + 6 * EMEK.k; v.bek = 2.4; v.yt = .8; v.yon = 0; olay('zayif'); SAVAS.cosku(v.sn); ses('dev_zayif', { guc: .8 }); if (window.ARAYUZ && ARAYUZ.parlat) ARAYUZ.parlat('kilic'); if (X.binis < 3) X.d.soyle('vuu_zayif', { oncelik: 1 }); X.d.zayifSay++; X.d.basardi(); }, f(dt, t, v) {
      const d = X.d, o = O(), k = min(1, t / 2.5), a = t * .55; ucus(dt); X.H.yat = .05 * sin(t * 1.3); git(X.cx + 5 * sin(a) * k, X.y0 + 2.6 + 3.4 * yum(0, 1, k) + .3 * sin(t * 1.1), ceneZ() - 3.2 * k, .16 * cos(a) * k, 1.5); if (t > .4 && X.h.pozAdi !== 'gez' && !X.gid) poz('gez'); if (X.gid > 0 && (X.gid -= dt) <= 0) { X.gid = 0; poz('gez'); }
      if (d.evre === 2 || ZR() || v.c.length) { v.bek -= dt; if (v.bek <= 0 && (d.evre === 2 || ZR())) { v.bek = !ZR() ? 2.7 : d.evre === 2 ? 1.6 : 2.2; X.h.puskur(.5); ses('su', { guc: .6 }); const l = yerel(o.x, o.z), c = { lx: l.x, lz: l.z, x: o.x, z: o.z, t: 0, sn: 1.2 * ZORLUK.uyari() + X.pay }; c.i = isr({ tur: 'daire', x: o.x, z: o.z, r: 1.25, anlam: 'kac', sure: c.sn, dolar: true, y: o.y }); v.c.push(c); } v.c.forEach(c => { sirtaYer(c.lx, c.lz); c.x = L.x; c.z = L.z; c.y = X.S.y; if (c.i) { c.i.x = c.x; c.i.z = c.z; c.i.y = X.S.y; } }); daireler(v.c, dt, X.S.y); }
      if (d.evre === 3) { if (!yanKalan(X.yan) && yanKalan(-X.yan)) { yanAc(-X.yan); v.yon = 0; v.yt = .7; v.i = bit(v.i); } yatis(dt, v, X.yan); if (!kucukKalan()) { v.c.forEach(c => bit(c.i)); v.c.length = 0; v.i = bit(v.i); gec('takla'); return false; } } else if (!kucukKalan()) return false;
      /* süre bitti: gıdıklanıp fıskiyeyle geri yollar; kırılan kristal kırık kalır */
      if (t > v.sn && /^(serbest|vurus|saskin)$/.test(o.durum)) { firlat(d.evre === 2 ? 1 : -1); return true; } return false; }, son(v) { v.c.forEach(c => bit(c.i)); v.i = bit(v.i); X.H.yat = 0; } },
    /* fıskiyeyle göğe, altında koca balina tam bir takla atar, aynı yere yumuşacık iniş */
    takla: { bas(v) { const o = O(); X.kon = { x: 0, z: 0, y: 0 }; v.z0 = ceneZ() - 2.6; v.y0 = X.y0 + 5.6; v.f = 0; ses('emme', { guc: .8 }); poz('saldiri3_haz'); }, f(dt, t, v) {
      const o = O(), W = X.W, H = X.H; ucus(dt); H.yat = 0; git(X.cx, v.y0, v.z0, 0, 3.4);
      if (v.f === 0 && t > .7) { v.f = 1; v.t = 0; X.mod = 'kon'; X.kon.x = X.cx; X.kon.z = v.z0 + .4 * OL; X.kon.y = v.y0; X.h.puskur(.9); fiskiye(o.x, o.y, o.z, 1.0, 1.35); ses('hop', { guc: 1 }); ses('ruzgar', { guc: 1 }); ses('balina', { guc: 1, hiz: 1.2 }); o.vurus; if (o.durum === 'dusuk') { v.f = 0; return false; } o.koru(4); o.tasi({ x: X.kon.x, z: X.kon.z, yay: 5.2, sn: 2.7, anim: 'zipla', bitince() { if (!X) return; X.mod = 'sirt'; v.indi = 1; X.d.sarsinti(4); ses('boing', { guc: 1 }); sapir(o.x, o.y, o.z, 9, 3); } }); X.takla = 1; poz('sevin'); }
      if (v.f === 1) { v.t += dt; const p = yum(.25, 2.25, v.t); W.yat = -2 * PI * p; W.vyat = 0; for (let i = 0; i < 2; i++) { const a = v.t * 7 + i * PI; ef('iz', nk(W.x + cos(a) * 8, W.y - 2 + sin(a) * 7, W.z + 2), undefined); } if (window.EFEKT && EFEKT.iz) for (let i = 0; i < 2; i++) { const a = -2 * PI * p + (i ? PI : 0); EFEKT.iz('vuuT' + i, nk(W.x + cos(a) * 11, W.y - SIRTY + sin(a) * 11, W.z), { tur: 'gokkusagi', boy: .5, sure: .7 }); }
        if (p >= 1) { X.takla = 0; W.yat = 0; } if (v.indi) { X.takla = 0; W.yat = 0; buyukKur(); gec('alin'); } } return false; } },
    /* alnındaki büyük kristal: kırılana dek uçuş sürer */
    alin: { bas(v) { v.yt = 2.4; v.yon = 0; v.c = []; SAVAS.cosku(6); }, f(dt, t, v) { const a = t * .5; ucus(dt); if (X.gid > 0) X.gid -= dt; else poz('gez'); git(X.cx + 4 * sin(a), X.y0 + 5.6 + .3 * sin(t), ceneZ() - 2.6, .12 * cos(a), 1.5); yatis(dt, v); return false; }, son(v) { v.i = bit(v.i); X.H.yat = 0; } },
    ara: { f(dt, t, v) { poz('gez'); git(X.W.x, X.y0 - DAL, X.W.z, 0, 2.2); return t > (v.sn || 1.2); } }
  };
  function olay(e) { OLAY.emit('dev', { ad: X.d.ad, evre: e, d: X.d }); }
  function daireler(C, dt, y) { const o = O(); for (let i = C.length - 1; i >= 0; i--) { const c = C[i]; c.t += dt; if (c.t < c.sn) continue; bit(c.i); C.splice(i, 1); fiskiye(c.x, c.y || y, c.z, .5, .9); if (c.b) c.b.ezV -= 5; ef('halka', nk(c.x, (c.y || y) + .2, c.z), { boy: 1.8, yatik: true, renk: '#d8ecff' }); if (hyp(o.x - c.x, o.z - c.z) < 1.35 && o.durum !== 'tasin') { const v = o.vurul({ guc: 1, itme: X.mod ? 0 : 1.6, yon: Math.atan2(o.x - c.x, o.z - c.z || .1), kaynak: X.d }); if (v && c.b && o.durum !== 'dusuk') { o.tasi({ x: c.b.x, z: c.b.z, yay: 2.4, sn: .9 }); ses('boing', { guc: .9 }); } } } }
  /* yan dönüş: Feza alçak tarafa kayar, yukarı koşar; kenara varırsa yüzgeç onu geri hoplatır */
  function yatis(dt, v, yan) {
    const o = O(), H = X.H; v.yt -= dt; if (v.yt <= 0) { if (v.yon) { v.sonY = v.yon; v.yon = 0; v.yt = 1.5; v.i = bit(v.i); } else { v.yon = yan || -(v.sonY || -1); v.yt = yan ? 4.2 : 3.1; ses('balina', { guc: .5, hiz: 1.2 }); } } H.yat = v.yon * .46 * (X.pay ? .75 : 1);
    const e = X.W.yat; if (v.yon) { sirtaYer(-v.yon * -1.6, 1.0); const ax = L.x, az = L.z; if (!v.i) v.i = isr({ tur: 'yol', x: ax, z: az, yon: v.yon * PI / 2, boy: 3.6, en: 1.3, anlam: 'git', y: X.S.y }); if (v.i) { sirtaYer(-v.yon * 1.8, .9); v.i.x = L.x; v.i.z = L.z; v.i.y = X.S.y; v.i.yon = v.yon * PI / 2 + X.W.yon; } }
    if (/^(serbest|vurus|saskin)$/.test(o.durum)) { const yk = X.yakinK, k = -sin(e) * 5.2 * dt * (yk && hyp(yk.x - o.x, yk.z - o.z) < yk.r + 1.5 ? .2 : 1); if (abs(e) > .12) { o.x += k * cos(X.W.yon); o.z -= k * sin(X.W.yon); } const l = yerel(o.x, o.z); if (abs(e) > .2 && l.x * -Math.sign(e) > 2.9) { const s = Math.sign(e); ses('boing', { guc: 1 }); ses('gulme', { guc: .6 }); X.gid = .6; sapir(o.x, o.y, o.z, 7, 2.4); sirtaYer(s * 1.2, .5); o.tasi({ x: L.x, z: L.z, yay: 1.8, sn: .75 }); } }
  }
  function ucus(dt) { // yanlardan ve alttan akan bulutlar, rüzgâr çizgileri: uçuş duygusu
    X.uc += dt * 9; const S = X.S; while (X.uc > 1) { X.uc--; const y = MV.rnd() < .5 ? -1 : 1, al = MV.rnd() < .7; X.puf.at(S.x + (al ? rn(15) : y * (9 + MV.rnd() * 5)), S.y - (al ? 6 + MV.rnd() * 3 : 1.5), S.z + 16, rn(.3), 0, -(al ? 11 : 15), 1 + MV.rnd() * 1.3, 2.4, 0, .8); }
    if (window.EFEKT && EFEKT.iz) for (let i = 0; i < 3; i++) { const p = (X.t * .8 + i * .37) % 1, x = S.x + (i - 1) * 6.5 + (i === 1 ? 4 : 0); if (p < .93) EFEKT.iz('vuuR' + i, nk(x + .4 * sin(p * 9 + i), S.y + .6 + i * .5, S.z + 11 - p * 24), { renk: '#ffffff', boy: .07, sure: .3 }); else EFEKT.izBitir('vuuR' + i); }
  }
  function sicra(i) { const b = X.B[i], o = O(); X.B[X.bi].ezV += 4; X.bi = i; ses('boing', { guc: .9, hiz: .9 + i * .1 }); ses('zipla', { guc: .6 }); o.koru(.8); o.tasi({ x: b.x, z: b.z, yay: 1.7, sn: .68, anim: 'zipla', bitince() { if (!X) return; b.ezV += 6; ses('baloncuk', { guc: .8, hiz: .9 + i * .12 }); ef('kivilcim', nk(b.x, b.ust + .3, b.z), { boy: .8, n: 7, renk: '#ffe0f0' }); } }); if (X.v.c) { X.v.c.forEach(c => bit(c.i)); X.v.c.length = 0; X.v.bek = 2.6; } }
  function bin() {
    const o = O(), h = X.h, v = X.v1; if (o.durum === 'tasin') return; X.deW = 0; gec2('bin'); X.H.z = ceneZ() + (X.d.evre === 2 ? .5 : 0); ses('zipla', { guc: 1 }); ses('gulme', { guc: .5 }); o.koru(3); X.h.bak();
    sirtOku(); h.nokta('delik', v); X.kon = { x: v.x, y: v.y - .15, z: v.z + 1.5 }; X.mod = 'kon';
    o.tasi({ x: X.kon.x, z: X.kon.z, yay: 1.5, sn: .72, anim: 'zipla', bitince() { if (!X || X.hal !== 'bin') return; ses('boing', { guc: .9 }); ef('halka', nk(o.x, o.y + .1, o.z), { boy: 1.6, yatik: true, renk: '#ffe27a' }); h.goz(0); setGoz(.3); sirtOku(); X.mod = 'sirt'; sirtaYer(0, 1.5); o.koru(2); o.tasi({ x: L.x, z: L.z, yay: 1.3, sn: .6, anim: 'zipla', bitince() { if (!X || X.hal !== 'bin') return; ses('vurYumusak', { guc: .7 }); sapir(o.x, o.y, o.z, 7, 2.6); X.d.sarsinti(3); gec2('sirt'); } }); } });
  }
  const setGoz = sn => { X.gozT = sn; };
  function gec2(ad) { const a = ADIM[X.hal]; if (a && a.son) a.son(X.v); gec(ad); }
  /* sırttan geri: bi>=0 baloncuğa, -1 adaya */
  function firlat(bi) { const o = O(); if (X.d.durum === 'bitiris') return; ses('gulme', { guc: .9 }); ses('su', { guc: 1 }); ses('hop', { guc: .8 }); X.h.poz('saldiri3'); X.gid = 0; fiskiye(o.x, o.y - .3, o.z, .8, 1.2); let x = X.cx, z = X.cz + 2.2; if (bi >= 0) { X.bi = bi; X.mod = 'balon'; x = X.B[bi].x; z = X.B[bi].z; } else X.mod = null; o.koru(2.4); o.tasi({ x, z, yay: 3.4, sn: 1.35, anim: 'zipla', bitince() { if (!X) return; ses('puf', { guc: .8 }); sapir(o.x, o.y, o.z, 8, 2.8); if (bi >= 0) X.B[bi].ezV += 7; } }); X.H.yat = 0; }

  /* ---------- sis kristalleri ---------- */
  function kristalYap(i, buyuk) {
    const n = buyuk ? 23 : KVUR[X.d.evre], can = n * 10 * ZORLUK.devCan(); return { id: 0, tur: 'sisKristali', takim: 'dusman', x: 0, y: -99, z: 0, r: buyuk ? 1.0 : .62, boy: buyuk ? 2.8 : 1.5, yon: 0, can, canMax: can, agir: 1, sabit: true, ses: 'vurTas', renkVur: '#d9a6ff', durum: 'gez', i, buyuk: !!buyuk, dokunulmaz: true, cubuksuz: true, parla() { },
      vurul(o) { if (o.yoldas || !X || this.can <= 0) return false; if (o.buyu) o.guc = min(o.guc, this.canMax * .3); const ek = 1 + 1.5 * EMEK.k; this.can = max(0, this.can - min(o.guc * ek, this.canMax * min(.6, (this.buyuk ? .2 : .4) * ek))); X.h.kristalVur(i); ses('buz', { guc: .5, hiz: 1.2, ara: .05 }); if (this.can > 0) return true; X.h.kristalKir(i); SAVAS.cikar(this); this.isr = bit(this.isr); ses('kirik', { guc: 1 }); ses('gulme', { guc: .7, hiz: .8 }); X.d.sarsinti(4); ef('sisCoz', nk(this.x, this.y + .7, this.z), { boy: this.buyuk ? 2.4 : 1.2 }); ef('kivilcim', nk(this.x, this.y + 1, this.z), { boy: 1.2, n: 14, renk: '#ffe27a' }); if (/^(sirt|alin)$/.test(X.hal)) { X.h.poz('sevin'); X.gid = .9; } bakBitti(); return true; } };
  }
  function kristalKur(e) { kristalSil(); X.h.kristalKur(0); X.K = KRE[e].map(i => { const k = kristalYap(i); X.h.kristal(i, 1); SAVAS.ekle(k); return k; }); X.top = 0; if (e === 3) yanAc(-1); }
  function buyukKur() { const k = kristalYap(BUYUK, true); X.K.push(k); X.h.kristal(BUYUK, 1); SAVAS.ekle(k); ses('buyu', { guc: .8 }); }
  function kristalSil() { X.K.forEach(k => { SAVAS.cikar(k); bit(k.isr); }); X.K = []; }
  /* 3. evre: kristaller önce bir yanda, onlar bitince öteki yanda parlar; Vuu hep parlayan yanı yukarı kaldırır, Feza yukarı koşar */
  const yani = k => VUU.KRISTAL[k.i][0] < 0 ? -1 : 1;
  function yanAc(y) { X.yan = y; let n = 0; for (let i = 0; i < X.K.length; i++) { const k = X.K[i]; if (k.buyuk || k.can <= 0) continue; const g = yani(k) !== y; if (k.gizli && !g) { X.h.kristal(k.i, 1); if (X.mod === 'sirt') ef('kivilcim', nk(k.x, k.y + .8, k.z), { boy: 1, n: 10, renk: '#d9a6ff' }); n++; } if (!k.gizli && g) X.h.kristal(k.i, 0); k.gizli = g; } if (n && X.mod === 'sirt') ses('buyu', { guc: .7 }); }
  function yanKalan(y) { let n = 0; for (let i = 0; i < X.K.length; i++) { const k = X.K[i]; if (!k.buyuk && k.can > 0 && yani(k) === y) n++; } return n; }
  const kucukKalan = () => { let n = 0; for (let i = 0; i < X.K.length; i++) if (!X.K[i].buyuk && X.K[i].can > 0) n++; return n; };
  function bakBitti() { const d = X.d; if (d.evre === 3) { const b = X.K.find(k => k.buyuk); if (!b || b.can > 0) return; } else if (kucukKalan()) return; const a = ADIM[X.hal]; if (a && a.son) a.son(X.v); X.hal = 'bitti'; X.sira = []; X.d.evreBitir(); }
  function payOku(d) { if (!X || !X.K.length || !/^(gez|uyari|saldiri|acik|zayif)$/.test(d.durum)) return d.pay(); const E = [1, .66, .33, 0], b = E[d.evre], a = E[d.evre - 1]; let t = 0, c = 0; for (let i = 0; i < X.K.length; i++) if (!X.K[i].buyuk) { t += X.K[i].canMax; c += X.K[i].can; } let k = c / (t || 1); if (d.evre === 3) { const B = X.K.find(q => q.buyuk); k = B ? .5 * B.can / B.canMax : .5 + .5 * k; } d.can = max(.5, (b + (a - b) * k) * d.canMax); return d.pay(); }
  function kristalAdim() {
    const sirtta = X.mod === 'sirt' && /^(sirt|alin)$/.test(X.hal), o = O(); let en = null, eu = 1e9; for (let i = 0; i < X.K.length; i++) { const k = X.K[i]; if (k.can <= 0) continue; if (k.gizli) k.dokunulmaz = true; const q = VUU.KRISTAL[k.i]; X.h.sirtNokta(q[0], q[1] - (k.buyuk ? .2 : 0), X.v2); k.x = X.v2.x; k.y = X.v2.y; k.z = X.v2.z; k.dokunulmaz = !sirtta || !!k.gizli; const u = hyp(k.x - o.x, k.z - o.z); if (sirtta && !k.gizli && u < eu) { eu = u; en = k; } }
    X.yakinK = en; if (X.kh && (!en || X.khK !== en)) X.kh = bit(X.kh); if (en && !X.kh) { X.khK = en; X.kh = isr({ tur: 'halka', x: en.x, z: en.z, r: en.r + .55, en: .2, anlam: 'deger', y: en.y }); } if (X.kh) { X.kh.x = en.x; X.kh.z = en.z; X.kh.y = en.y; X.kh.r = en.r + .5 + .1 * sin(X.t * 7); }
    const B = X.K.length && X.K[X.K.length - 1].buyuk; if (B) { X.h.parca.p['kristal' + BUYUK].scale.multiplyScalar(1.75 + .06 * sin(X.t * 5)); }
    const s = [1, 1, .66, .33][X.d.evre], T = X.K.length || 1; let c = 0; for (let i = 0; i < X.K.length; i++) if (X.K[i].can > 0) c++; X.h.sis(X.d.durum === 'bitiris' || X.d.durum === 'dostluk' ? 0 : max(.12, s - .33 * (1 - c / T)) * .8);
  }

  /* ---------- kamera ---------- */
  function kam(dt) {
    if (!KAMERA.cerceve) return; X.kt -= dt; if (X.kt > 0) return; X.kt = .1; const o = O(), R = X.d.alan.r, en = MV.en / MV.boy; let x, z, y, boy, sure = .75;
    if (/^(sirt|takla|alin)$/.test(X.hal) && X.mod || X.hal === 'bin') { const S = X.S; boy = X.hal === 'takla' ? 21 : 16.5; x = kar(S.x, o.x, en < 1 ? .7 : .25); z = S.z + (X.hal === 'takla' ? -.8 : .7); y = X.hal === 'takla' ? X.y0 + 6.5 : S.y; if (en < 1) { boy += 2; z -= .6; } sure = 1; }
    else { const yuz = /^(gel|fis|sarki|yanas|bitti)$/.test(X.hal) || X.hal === 'balon' && X.bi > 1; boy = yuz ? kis(18 + (o.z - X.cz - 2) * .7, 18, 21.5) : 16.5; const yg = boy * .5 * en, k = kis((R + 1.8 - yg) / (R - 1), 0, .9); x = X.cx + (o.x - X.cx) * k; z = max(X.cz - (yuz ? 4.0 : 1.9), o.z + 1.7 - boy * .5); if (en < 1 && yuz) { z -= 2.6; boy += 1.5; } y = X.y0; }
    KAMERA.cerceve({ x, z, y, boy, sure });
  }

  /* ---------- her adım ---------- */
  function adimla(dt) {
    const d = X.d, o = O(); X.t += dt; if (X.gozT > 0 && (X.gozT -= dt) <= 0) X.h.goz(null); X.pay = d.yardimDuzey ? .2 : 0;
    const eski = X.S, ox = eski.x, oy = eski.y, oz = eski.z; balinaYaz(dt); sirtOku();
    if (X.mod === 'sirt' && !X.takla) { const dx = X.S.x - ox, dy = X.S.y - oy, dz = X.S.z - oz; if (abs(dx) + abs(dz) < 2) { if (o.durum !== 'tasin') { o.x += dx; o.z += dz; o.y += dy; } } if (o.durum !== 'tasin' && o.durum !== 'dusuk') { DUNYA.it(o, o.r); } }
    const D = X.denizM, h = X.denizH; X.deniz += (h - X.deniz) * min(1, dt * 1.8); D.visible = X.deniz > .01; D.position.set(X.cx, X.y0 + .15 + .42 * X.deniz, X.cz - 6); D.material.uniforms.a.value = min(1, X.deniz * 1.15); D.material.uniforms.t.value = X.t;
    balonAdim(dt); kristalAdim(); fisAdim(dt); X.puf.adim(dt);
    /* çenesi adadayken Feza yüzünün içine girmesin */
    if (!X.mod && X.W.y > X.y0 - 1 && abs(X.W.yon) < .4 && /^(serbest|vurus|saskin)$/.test(o.durum)) { const bz = X.W.z + 5.4 * OL, kx = (o.x - X.W.x) / (4.6 * OL), kz = (o.z - bz) / (4.2 * OL), u = hyp(kx, kz); if (u < 1 && u > .01) { o.x = X.W.x + kx / u * 4.6 * OL; o.z = bz + kz / u * 4.2 * OL; } }
    if (!/^(bekle|bitti)$/.test(d.durum)) kam(dt);
  }
  function genel(d, dt) {
    if (!X || X.hal === 'bitti') return; const a = ADIM[X.hal]; X.ht += dt; d.araT = 9; if (d.dokunulmaz === false && X.hal !== 'sapir') d.dokunulmaz = true;
    if (O().durum === 'dusuk') { if (X.mod === 'sirt' || X.mod === 'kon') { if (!X.takla) { if (a.son) a.son(X.v); X.mod = d.evre === 2 ? 'balon' : null; X.bi = 0; gec('ara', { sn: 3.4 }); } } else if (X.mod === 'balon') X.bi = 0; return; }
    if (a && a.f(dt, X.ht, X.v)) { if (a.son) a.son(X.v); if (X.hal === 'sirt') gec('ara', { sn: 1.3 }); else sonraki(); }
  }
  const evre = (bit_, kur, gecis) => ({ bit: bit_, sayili: true, saldirilar: [], basla(d) { X.tur = 0; X.sira = []; X.takla = 0; X.gid = 0; d.dokunulmaz = true; kristalKur(d.evre); kur(d); }, guncelle: genel, gez() { }, gecis });

  DEV.tanim('vuu', {
    ad: 'Vuu', can: 1310, r: 1.4, boy: 2, hiz: 3, serbest: true, muzik: 'dev_bulut', sozler: { gelis: 'vuu_gel', ders: 'vuu_ders', zayif: 'vuu_zayif', evre2: 'vuu_2', evre3: 'vuu_3' },
    async kur(d) {
      d.grup.add(new THREE.Object3D()); d.gecilir = true; d.serbestAlan = true; const G = d.sahneGrup;
      X = d.X = { d, h: null, t: 0, W: { x: 0, y: 0, z: 0, yon: 0, yat: 0, vx: 0, vy: 0, vz: 0, vyon: 0, vyat: 0 }, H: { x: 0, y: 0, z: 0, yon: 0, yat: 0, w: 2.4 }, S: { x: 0, y: 0, z: 0, ax: 1, ay: 0, az: 0, bx: 0, by: 0, bz: 1, det: 1 }, v1: new THREE.Vector3(), v2: new THREE.Vector3(), K: [], B: [], bi: 0, fis: [], sira: [], tur: 0, hal: 'gel', ht: 0, v: {}, mod: null, kon: { x: 0, y: 0, z: 0 }, deniz: 0, denizH: 0, denT: 0, ga: 0, golgeH: null, golgeB: 1, binis: 0, uc: 0, kt: 0, pay: 0, gid: 0, gozT: 0, takla: 0, y0: 0, cx: 0, cz: 0 };
      if (window.VUU) d.h = X.h = VUU.olustur({ olcek: OL, kristal: 0 }); else throw new Error('VUU bedeni yok'); G.add(X.h.grup); X.puf = pufKur(); X.golge = golgeKur(); X.denizM = denizKur(); X.halka = halkaKur(); G.add(X.puf.ag, X.golge, X.denizM, X.halka); for (let i = 0; i < 4; i++) { const b = balonKur(i); X.B.push(b); G.add(b.g); }
    },
    sahne(d) { emekSil(); X = d.X; const a = d.alan; X.cx = a.x; X.cz = a.z; X.y0 = SAVAS.yerY(a.x, a.z); X.t = 0; X.mod = null; yama(); X.h.sis(.8); koy(a.x - 30, X.y0 - 6, a.z - 1, PI / 2); X.hal = 'gel'; balinaYaz(0); sirtOku(); balonAdim(0); },
    gelis: { sure: 5.6, f(d, p, dt) { // altından geçer, geçer, geçer… bitmez; sonra kenardan koca gözleriyle bakar
      const W = X.W; if (p < .62) { const k = p / .62; W.x = X.H.x = X.cx - 27 + 56 * k; W.z = X.H.z = X.cz - 1.5; W.y = X.H.y = X.y0 - 5.2; W.yon = X.H.yon = PI / 2; W.vx = W.vz = W.vy = 0; X.golgeH = 1; poz('gez'); if (d.t - dt <= 0) { ses('balina', { guc: .8, hiz: .8 }); } }
      else { if (!X.gb) { X.gb = 1; X.golgeH = null; koy(X.cx, X.y0 - 9, ceneZ() - .3, 0); poz('dinle'); ses('balina', { guc: 1 }); } git(X.cx, X.y0 + 2.3, ceneZ() - .3, 0, 3.4); X.h.bak(O().x, O().y + 1, O().z); if (p > .86 && !X.gs) { X.gs = 1; d.sarsinti(3); ses('hop', { guc: .7 }); sapir(X.cx, X.y0, X.cz - d.alan.r + 4, 12, 3); } }
      if (p >= 1) { X.golgeH = null; X.h.bak(); } } },
    evreler: [
      evre(.66, d => { sonraki(); }, { sure: 3.0, f(d, p, dt) { gecis(d, p, dt, 2); } }),
      evre(.33, d => { if (X.mod !== 'balon') { X.denizH = 1; X.denT = X.t; X.bi = 0; X.mod = 'balon'; const b = X.B[0]; O().tasi({ x: b.x, z: b.z, yay: 2.2, sn: .8 }); } sonraki(); }, { sure: 3.0, f(d, p, dt) { gecis(d, p, dt, 3); } }),
      evre(0, d => { X.denizH = 0; if (X.mod === 'balon') X.mod = null; sonraki(); })],
    pay: payOku,
    canlan(d, dt) { if (!X || X.d !== d) return; emekAdim(d, dt); if (d.durum === 'dostluk' || d.durum === 'bitti') sonDur(); adimla(dt); if (X.hal !== 'sapir' || d.dokunulmaz) { d.x = X.cx; d.z = X.cz - d.alan.r + 1; d.r = .01; } },
    /* balinanın kendisine vurmak gıdıklar: kıkırdar, sis tozu uçar */
    vuruldu(d, o) { ses('gulme', { guc: .7, hiz: .75, ara: .3 }); ses('sek', { guc: .4, ara: .08 }); ef('sisCoz', nk(d.x, X.y0 + 1, d.z), { boy: .7 }); ef('kalp', nk(d.x, X.y0 + 1.6, d.z), { n: 1 }); return false; },
    bitiris: { sure: 2, f(d, p, dt) { // bütün sis altın tozuna döner; Vuu Feza'yı nazikçe adaya bırakır
      const o = O(), h = X.h; if (d.t - dt <= 0) { X.takla = 0; X.H.yat = 0; kristalSil(); h.kristalKur(0); h.sis(0); h.isikla(1); h.poz('sevin'); X.mod = null; X.denizH = 0; for (let i = 0; i < 3; i++) if (window.EFEKT && EFEKT.izBitir) EFEKT.izBitir('vuuR' + i); fiskiye(o.x, o.y, o.z, .7, 1.2); if (window.EFEKT && EFEKT.konfeti) EFEKT.konfeti(nk(o.x, o.y + 1, o.z), { n: 40 }); o.tasi({ x: X.cx, z: X.cz + 2.4, yay: 2.6, sn: 1.4, anim: 'zipla', bitince() { o.yon = PI; if (o.k) o.k.grup.rotation.y = PI; o.kilitle(true); } }); }
      if (p > .4) poz('hatirla'); git(X.cx, X.y0 + 2.7, ceneZ() - .2, 0, 3); h.bak(X.cx, X.y0 + 1, X.cz + 2.4); if (Math.floor(d.t * 8) !== Math.floor((d.t - dt) * 8)) ef('kivilcim', nk(X.S.x + rn(4), X.S.y + 1 + rn(1), X.S.z + rn(5)), { boy: 1.2, n: 6, renk: '#ffe27a' }); } },
    dostluk: { sure: .05, f() { } },
    yardim() { },
    bosalt(d) { const x = d.X; if (!x) return; if (X === x) { kristalSil(); bit(X.kh); const a = ADIM[X.hal]; if (a && a.son) try { a.son(X.v); } catch (e) { } if (window.EFEKT && EFEKT.izBitir) for (let i = 0; i < 3; i++) EFEKT.izBitir('vuuR' + i); yamaKaldir(); if (KAMERA.cerceve) KAMERA.cerceve(null); X = null; } if (x.h) x.h.bosalt(); [x.puf && x.puf.ag, x.golge, x.denizM, x.halka].forEach(m => { if (m) { m.geometry.dispose(); m.material.dispose(); } }); if (BG) { BG.dispose(); BM.dispose(); BG = BM = null; } d.X = null; d.h = null; },
    bilgi(d) { return X ? { emek: +EMEK.k.toFixed(2), hal: X.hal, mod: X.mod, kristal: X.K.filter(k => k.can > 0).length, binis: X.binis, bi: X.bi } : {}; },
    oto(d) {
      if (!X) return null; const o = O(), k = X.yakinK; if (o.durum === 'tasin') return { x: null }; if (X.mod === 'sirt') { if (!k) return { x: null }; let h = k; if (abs(X.W.yat) > .2) for (let i = 0; i < X.K.length; i++) { const q = X.K[i]; if (q.can > 0 && !q.gizli && (q.x - X.S.x) * Math.sign(X.W.yat) > 0 && hyp(q.x - o.x, q.z - o.z) < 4.5) h = q; } const u = hyp(h.x - o.x, h.z - o.z); return { x: h.x, z: h.z, yakin: h.r + .75, vur: u < h.r + 1.9 }; }
      if (X.mod === 'balon') return X.gecB ? { x: X.gecB.x, z: X.gecB.z, yakin: .1, siper: true } : { x: null }; if (X.gec) return { x: X.gec.x, z: X.gec.z, yakin: .4 }; if (X.hal === 'yanas' && X.v.i) return { x: X.v.i.x, z: X.v.i.z, yakin: .5 }; return { x: X.cx, z: X.cz + 1.5, yakin: 1.2 };
    }
  });
  /* uyanış sahnesi bedeni devralana dek Vuu yerinde durur; sahne bedeni kendisi sürerse karışılmaz */
  function sonDur() { if (!X.sd) { X.sd = 1; yamaKaldir(); X.mod = null; } }
  function gecis(d, p, dt, n) {
    const o = O(); if (d.t - dt <= 0) { X.takla = 0; X.H.yat = 0; X.h.poz('sevin'); X.gid = 0; ses('balina', { guc: 1, hiz: 1.1 }); X.gg = 0; }
    if (p > .22 && !X.gg) { X.gg = 1; if (n === 2) { X.denizH = 1; X.denT = X.t; firlat(0); } else { X.denizH = 0; firlat(-1); } }
    if (X.gg) { if (p > .45) { poz('gez'); git(X.W.x, X.y0 - DAL, X.W.z - 2, 0, 1.9); } } else git(X.W.x, X.H.y, X.W.z, 0, 1.5);
  }
})();
