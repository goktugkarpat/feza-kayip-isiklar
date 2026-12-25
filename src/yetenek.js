/* Dokuz yetenek (üç sınıf × üç) ve beş taşın element hâli. Sahibi: efekt. Anlatım: K/HAZIR_yetenek.md
   YETENEK[kod](OYUNCU,{duzey,element}) → {sure[, ikinci]}: hareket, ses, hedef, hasar, efekt hepsi burada. kod: hamle kasirga atlayis · oklar cicek yildiz · hilal bag muhur
   element: ruzgar iter · kopuk havaya kaldırır · buz yavaşlatır · simsek yanındakine sıçrar · ejder yakar (ya da yok). duzey 1..3 (seviye 1, 4, 8): gözle görülür büyür. Taşın işini (itme, kaldırma, yavaşlatma, sıçrama, yanma) SAVAS yapar; burada yalnız rengi ve parçacığı var.
   Renkler tek palettir (kA koyu, kB orta, kC açık, kD vurgu): bütün modeller ve yüzeyler onu okur; element gelince yalnız palet değişir. */
(function () {
  'use strict';
  const PI = Math.PI, TAU = PI * 2, sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, pow = Math.pow, rnd = Math.random, yum = MV.yum, atan2 = Math.atan2;
  const { koy, sonra, tekVur, Yap: Y } = SILAH, { kopYap, geriEs, guc } = BUYU.ic, E = () => window.EFEKT || BOS, BOS = new Proxy({}, { get: () => () => { } });
  const PP = { x: 0, y: 0, z: 0 }, N = (x, y, z) => { PP.x = x; PP.y = y; PP.z = z; return PP; }, eo = (boy, renk, n, ek) => Object.assign({ boy, renk, n }, ek), ses = (ad, o) => { if (window.SES) SES.cal(ad, o); }, it = (px, sn) => { if (window.KAMERA && KAMERA.it) KAMERA.it(px, sn); }, yerY = (x, z) => SAVAS.yerY(x, z);
  const nota = (i, g) => { let h = 1; try { h = pow(2, MUZIK.basamak(i) / 12); } catch (e) { h = pow(2, [0, 2, 4, 7, 9][i % 5] / 12 + Math.floor(i / 5)); } ses('esya', { guc: g || .5, hiz: min(2.6, max(.5, h)), ara: .02 }); };
  const cik = u => 1 - pow(1 - min(1, max(0, u)), 3);

  /* ═════════ PALET ═════════ */
  const col = s => ({ value: new THREE.Color(s) }), K = { uT: { value: 0 }, kA: col('#e0561a'), kB: col('#ffae2a'), kC: col('#fff0a0'), kD: col('#ff5a2a') }, R = { a: '', b: '', c: '', d: '' };
  const SINIF = { savasci: ['#d8481a', '#ffb02a', '#fff2a8', '#ff6a3a'], buyucu: ['#6a35d8', '#e872ee', '#fff0ff', '#ffd24a'], karma: ['#0c8a98', '#2fe0cc', '#ecfff4', '#ff7a5a'] };
  const ELEM = { ruzgar: ['#138a5a', '#6aea9c', '#f2fff0'], kopuk: ['#1f62d8', '#62c4ff', '#f0fcff'], buz: ['#4468e0', '#a0deff', '#ffffff'], simsek: ['#e07a10', '#ffe22e', '#fffcd8'], ejder: ['#c01a22', '#ff741e', '#ffe27a'] };
  function palet(sn, el) { const s = SINIF[sn], p = ELEM[el] || s; R.a = p[0]; R.b = p[1]; R.c = p[2]; R.d = ELEM[el] ? s[1] : s[3]; K.kA.value.set(R.a); K.kB.value.set(R.b); K.kC.value.set(R.c); K.kD.value.set(R.d); }

  /* ═════════ BOYALAR ═════════ */
  /* katı model: gri tepe rengi = paletteki yer; tür 0/3/4 paleti okur, ötekiler kendi rengidir (altın 5, göz ve taş 11) */
  const KAR = `float tu=floor(vU.x*.5+.001),u=vU.x-tu*2.,v=vU.y,l=sqrt(clamp(dot(c,vec3(.33)),0.,1.)); vec3 c0=c;
   if(tu==0.||tu==3.||tu==4.){ c=l<.5?mix(kA,kB,l*2.):mix(kB,kC,l*2.-1.); if(tu==4.){ vec3 q=normalize(vN); float f=.5+.5*q.x*.7+.3*q.y; c=mix(mix(c,kA,.42),min(c*1.12+.05,1.),smoothstep(.25,.75,f)); c=mix(c,vec3(1.),ks(.86,.5+.5*sin(p.y*7.+q.x*4.))*.35); isl=.9; duz=.35; } if(tu==3.){ c=mix(c,kC,.18+.18*sin(uT*7.+p.y*6.)); duz=.8; isl=.1; } }
   else if(tu==5.){ float f=.5+.5*normalize(vN).y; c=mix(c*vec3(.74,.50,.36),min(c*1.12+.03,1.),smoothstep(.15,.8,f)); isl=1.; }
   else { float g=gr(p.xy*4.+p.z*3.); c=mix(c*vec3(.70,.64,.78),c*1.08,smoothstep(.25,.7,g)); isl=.2; }
   c=mix(c,kC,uPar); duz=max(duz,uPar*.6);`;
  const EJD = `float l=dot(c,vec3(.3,.55,.15)); if(l>.06&&l<.955){ float k=clamp((l-.30)/.52,0.,1.); vec3 r=k<.5?mix(kA,kB,k*2.):mix(kB,kC,k*2.-1.); float h=p.z*.42-uT*.55+floor(p.y*3.)*.02; vec3 q=.56+.46*cos(6.2832*(h+vec3(0.,.33,.67))); q=doy(q*q*1.05,1.15); q=mix(q*mix(.55,1.05,k),vec3(1.,.98,.92),smoothstep(.7,1.,k)*.28); c=mix(r,q,uGok); } c=mix(c,kC,uPar*.8); duz=max(duz,uPar*.4); isl=.6;`;
  const U0 = () => ({ uT: K.uT, kA: K.kA, kB: K.kB, kC: K.kC, uPar: { value: 0 } });
  const karM = () => { const m = MV.boya({ isl: .5, yum: .09, desen: KAR, u: U0() }); m.vertexColors = true; return m; };
  function toplu(yap) { const y = new Y(); yap(y); const g = y.topla(); g.deleteAttribute('skinIndex'); g.deleteAttribute('skinWeight'); return g; }
  const inst = (yap, n, kal) => () => { const a = new THREE.InstancedMesh(toplu(yap), karM(), n), G = new THREE.Group(); a.frustumCulled = false; MV.konturEkle(a, kal || 2.2, { geri: .02 }).frustumCulled = false; for (let i = 0; i < n; i++) a.setMatrixAt(i, M4.makeScale(.001, .001, .001)); G.add(a); G.userData = { a, u: a.material.userData.u }; return G; };
  const M4 = new THREE.Matrix4(), QQ = new THREE.Quaternion(), EU = new THREE.Euler(0, 0, 0, 'YXZ'), S3 = new THREE.Vector3(), P3 = new THREE.Vector3();
  function yer(n, i, x, y, z, rx, ry, rz, sx, sy, sz) { P3.set(x, y, z); QQ.setFromEuler(EU.set(rx, ry, rz)); S3.set(max(.001, sx), max(.001, sy === undefined ? sx : sy), max(.001, sz === undefined ? sx : sz)); n.userData.a.setMatrixAt(i, M4.compose(P3, QQ, S3)); }
  const bitir = (n, k) => { const a = n.userData.a; a.count = k; a.instanceMatrix.needsUpdate = true; };
  /* saydam boyalı yüzey: mürekkep kenarlı */
  const GL = `uniform float uT; uniform vec3 kA,kB,kC,kD; varying vec2 u; varying float vS; const vec3 INK=vec3(.045,.012,.075);
   float h2(vec2 q){ return fract(sin(dot(q,vec2(127.1,311.7)))*4375.85); } float gr(vec2 q){ vec2 i=floor(q),f=fract(q); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }
   vec3 rmp(float k){ return k<.5?mix(kA,kB,smoothstep(.08,.5,k)):mix(kB,kC,smoothstep(.5,.92,k)); } vec3 gok(float h){ vec3 q=.56+.46*cos(6.2832*(h+vec3(0.,.33,.67))); return q*q*1.05; } float ln(float x,float w){ return 1.-smoothstep(w,w+.012,abs(x)); }`;
  function yuzey(f, ek, vs) { return new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: Object.assign({ uT: K.uT, kA: K.kA, kB: K.kB, kC: K.kC, kD: K.kD, p: { value: 0 }, q: { value: 0 } }, ek),
    vertexShader: 'varying vec2 u; varying float vS; void main(){ u=uv; vS=0.; vec4 w=vec4(position,1.); mat4 M=modelViewMatrix;\n#ifdef USE_INSTANCING\n M=modelViewMatrix*instanceMatrix; vS=float(gl_InstanceID);\n#endif\n' + (vs || 'gl_Position=projectionMatrix*M*w;') + ' }',
    fragmentShader: 'uniform float p,q;' + Object.keys(ek || {}).map(a => 'uniform float ' + a + ';').join('') + GL + 'void main(){ vec3 c=vec3(1.); float a=1.; ' + f + ' if(a<.01) discard; gl_FragColor=vec4(c,a);\n#include <colorspace_fragment>\n}' }); }
  const ag = (g, m, r) => { const a = new THREE.Mesh(g, m); a.frustumCulled = false; a.renderOrder = r === undefined ? 7 : r; return a; };
  function izgara(nx, ny, f) { const P = [], U = [], I = []; for (let i = 0; i <= nx; i++) for (let j = 0; j <= ny; j++) { const q = f(i / nx, j / ny); P.push(q[0], q[1], q[2]); U.push(i / nx, j / ny); if (i < nx && j < ny) { const c = i * (ny + 1) + j; I.push(c, c + 1, c + ny + 1, c + ny + 1, c + 1, c + ny + 2); } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); return g; }
  /* yere yapışan daire: her kullanışta yükseltiye oturur */
  const zemin = f => () => { const m = yuzey(f); m.polygonOffset = true; m.polygonOffsetFactor = -4; m.polygonOffsetUnits = -8; const a = ag(izgara(48, 7, (i, j) => [sin(i * TAU) * j, 0, cos(i * TAU) * j]), m, 2); a.geometry.attributes.position.setUsage(THREE.DynamicDrawUsage); return a; };
  function oturt(n, x, z, r) { const p = n.geometry.attributes.position, y0 = yerY(x, z); for (let i = 0; i < p.count; i++) { const y = yerY(x + p.getX(i) * r, z + p.getZ(i) * r) - y0; p.setY(i, y > .8 || y < -.8 ? 0 : y); } p.needsUpdate = true; n.position.set(x, y0 + .05, z); n.scale.set(r, 1, r); n.material.uniforms.p.value = 0; n.material.uniforms.q.value = 0; n.rotation.y = 0; }

  /* ═════════ MODELLER ═════════ */
  const G1 = '#404040', G2 = '#808080', G3 = '#c0c0c0', G4 = '#ffffff', ALT = ['#f0a01e', '#ffe06a'], GOZ = '#2a1440';
  const yildizG = y => { y.ek(Y.kabartma(Y.yildizN(.50, .56), .15, { pah: .10, yumusak: true, ara: 2 }), { tur: 'duz', renk: [G2, G4] }); for (const s of [1, -1]) { y.ek(Y.top(.050, { ez: [.8, 1.35, .5], k: 7, n: 5 }), { tur: 'seker', renk: GOZ, k: [s * .11, .05, .155], ck: -1 }); y.ek(Y.top(.018, { k: 5, n: 3 }), { tur: 'seker', renk: '#ffffff', k: [s * .11 + .014, .085, .182], ck: -1 }); y.ek(Y.top(.040, { ez: [1.2, .7, .4], k: 6, n: 4 }), { tur: 'seker', renk: '#ff7aa0', k: [s * .20, -.03, .150], ck: -1 }); } };
  const tacG = y => { y.ek(Y.yaprak(1, .30, { n: 8, egri: .75, kal: .085, sekil: t => pow(sin(PI * pow(.05 + .95 * t, .62)), .62) }), { tur: 'kristal', renk: ['#303030', '#cccccc'] }); y.ek(Y.yaprak(.66, .11, { n: 6, egri: .5, kal: .05 }), { tur: 'isik', renk: [G2, G4], k: [0, .06, .075], ck: -1 }); };
  const kayaG = y => { const S = t => pow(sin(PI * pow(.10 + .90 * t, .80)), .55); // taş taç yaprağı: arkada altın kenar, önde taş, ortada parlayan damar
    y.ek(Y.yaprak(1.10, .47, { n: 6, egri: .55, kal: .055, sekil: S }), { tur: 'duz', renk: [G2, G3], k: [0, -.02, 0] }); y.ek(Y.yaprak(.98, .37, { n: 6, egri: .55, kal: .15, sekil: S }), { tur: 'seker', renk: ['#54407e', '#cdb8ec'] }); y.ek(Y.yaprak(.70, .085, { n: 4, egri: .42, kal: .19 }), { tur: 'isik', renk: [G3, G4], k: [0, .12, .01], ck: -1 }); };
  const cicG = y => { for (let i = 0; i < 6; i++) y.ek(Y.yaprak(.62, .23, { n: 3, egri: .7, kal: .035, sekil: t => pow(sin(PI * pow(.08 + .9 * t, 1.1)), .6) }), { tur: 'duz', renk: ['#202020', '#909090'], d: [1.0, i / 6 * TAU, 0], k: [0, .05, 0] }); for (let i = 0; i < 6; i += 2) y.ek(Y.yaprak(.36, .13, { n: 2, egri: .5, kal: .03 }), { tur: 'duz', renk: [G3, G4], d: [1.25, (i + .5) / 6 * TAU, 0], k: [0, .10, 0] });  };
  const yapG = y => y.ek(Y.yaprak(.46, .15, { n: 5, egri: .9, kal: .02 }), { tur: 'seker', renk: ['#c8c8c8', '#ffffff'] });
  const kilicG = y => { y.ek(Y.bicak({ y0: .10, y1: 1.02, w: t => .115 * pow(1 - pow(t, 5), .6) * (1 + .22 * sin(t * PI)), d: () => .042, n: 12, k: 10 }), { tur: 'duz', renk: [G2, G4] }); y.ek(Y.bicak({ y0: .16, y1: .80, w: t => .035 * (1 - t * .7), d: () => .058, n: 6, k: 8 }), { tur: 'isik', renk: [G3, G4], ck: -1 }); y.ayna(Y.boru([[0, .08, 0], [.14, .07, 0], [.24, .15, 0]], t => .046 * (1.15 - .5 * t), { n: 7, k: 7 }), { tur: 'altin', renk: ALT }); y.ek(Y.top(.075, { ez: [1, 1, .9] }), { tur: 'seker', renk: '#ff7a5a', k: [0, .08, .03] }); y.ek(Y.boru([[0, .04, 0], [0, -.18, 0]], () => .038, { n: 3, k: 7 }), { tur: 'seker', renk: '#a8603a' }); y.ek(Y.top(.062), { tur: 'altin', renk: ALT, k: [0, -.21, 0] }); };
  const hilalG = y => { const s = [[], []]; for (let i = 0; i <= 14; i++) { const a = -1.95 + 3.9 * i / 14; s[0].push([sin(a) * 1.15, cos(a) * 1.15]); s[1].push([sin(a * .93) * .98, cos(a * .93) * .98 - .30 + .30 * pow(abs(a) / 1.95, 1.4)]); } y.ek(Y.kabartma(s[0].concat(s[1].reverse()), .085, { pah: .06 }), { tur: 'duz', renk: [G2, G4], d: [PI / 2, 0, 0] });
    const m = []; for (let i = 0; i <= 10; i++) { const a = -1.25 + 2.5 * i / 10; m.push([sin(a) * .98, .10, cos(a) * .98 - .06]); } y.ek(Y.boru(m, t => .055 * pow(sin(PI * (.06 + .88 * t)), .6), { n: 16, k: 6 }), { tur: 'altin', renk: ALT }); for (const a of [-.62, 0, .62]) y.ek(Y.top(a ? .085 : .125, { k: 10, n: 7, ez: [1, .7, 1] }), { tur: 'seker', renk: '#ff7a5a', k: [sin(a) * .90, .14, cos(a) * .90 - .08] }); };
  const ejYap = () => { const n = SILAH.ruhEjder(), m = MV.boya({ isl: .6, yum: .1, desen: EJD, u: Object.assign(U0(), { uGok: { value: 0 } }) }); m.vertexColors = true; n.userData.a.material = m; n.userData.m = m; return n; };

  /* ═════════ YÜZEYLER ═════════ */
  /* savrulan kılıç şeridi: x boyunca 0 kuyruk → 1 baş */
  const seritM = () => yuzey('float w=pow(u.x,.6)*smoothstep(1.,.93,u.x), y=abs(u.y-.5)*2., n=gr(vec2(u.x*7.-uT*2.,u.y*4.+vS)); float d=w-y-.30*n*(1.-u.x); a=smoothstep(0.,.03,d)*(1.-p); float k=smoothstep(0.,.9,d)*.55+.28*u.x+.14*n; c=rmp(k); float s=abs(fract(u.y*3.+n*.25)-.5); c=mix(c,mix(c,kA,.6),smoothstep(.10,.04,s)*(1.-u.x*.6)); c=mix(c,vec3(1.),smoothstep(.66,.76,d)*smoothstep(.45,.8,u.x)); c=mix(INK,c,smoothstep(.06,.15,d)); a*=mix(.96,.6,smoothstep(.55,.0,u.x));');
  const kasYap = () => { const a = new THREE.InstancedMesh(izgara(22, 2, (i, j) => { const q = i * 1.9, r = 1 + (j - .5) * .22; return [sin(q) * r, (j - .5) * .24, cos(q) * r]; }), yuzey('float w=pow(u.x,.8)*smoothstep(1.,.90,u.x), y=abs(u.y-.5)*2., n=gr(vec2(u.x*12.-uT*6.,u.y*3.+vS*2.)); float d=w-y-.60*n*(1.-u.x*.6); a=smoothstep(0.,.07,d)*(1.-p)*(.45+.52*u.x); c=mix(rmp(.18+.5*u.x),vec3(1.),smoothstep(.40,.65,d)*.75); c=mix(mix(kA,INK,.55),c,smoothstep(.05,.18,d));'), 18); a.frustumCulled = false; a.renderOrder = 7; const G = new THREE.Group(); G.add(a); G.userData = { a, u: a.material.uniforms }; return G; };
  const girdapYap = () => { const a = new THREE.InstancedMesh(izgara(26, 3, (i, j) => { const q = i * 2.3, r = 1 + (j - .5) * .30, y = (j - .5) * .22; return [sin(q) * r, y, cos(q) * r]; }), seritM(), 9); a.frustumCulled = false; a.renderOrder = 7; const G = new THREE.Group(); G.add(a); G.userData = { a, u: a.material.uniforms }; return G; };
  /* kuyruk: ekrana dönük alev; örnek matrisinin y sütunu = kuyruk yönü×boy, x sütunu boyu = en */
  const kuyrukYap = nn => () => { const a = new THREE.InstancedMesh(izgara(12, 3, (i, j) => [(j - .5) * 2, i, 0]), yuzey('float x=abs(u.y-.5)*2., t=u.x, n=gr(vec2(t*5.-uT*9.+vS*3.,u.y*3.)); float d=pow(1.-t,.75)*(.62+.38*min(1.,t*7.))-x-.34*n*t; a=smoothstep(0.,.05,d)*(1.-p); c=rmp(.95-t*.95+.25*d); c=mix(c,vec3(1.),smoothstep(.45,.6,d)); c=mix(INK,c,smoothstep(.05,.16,d+.04*(1.-t))); a*=1.-t*.35;', null, 'vec4 o=M*vec4(0.,0.,0.,1.); vec3 e=(M*vec4(0.,1.,0.,0.)).xyz; vec2 y=normalize(e.xy+1e-5); float W=length(M[0].xyz); vec3 s=o.xyz+e*position.y; s.xy+=vec2(-y.y,y.x)*position.x*W; gl_Position=projectionMatrix*vec4(s,1.);'), nn); a.frustumCulled = false; a.renderOrder = 6; const G = new THREE.Group(); G.add(a); G.userData = { a, u: a.material.uniforms }; return G; };
  const KY = new THREE.Vector3(0, 1, 0), KV = new THREE.Vector3(); function kuy(n, i, x, y, z, vx, vy, vz, boy, en) { P3.set(x, y, z); KV.set(vx, vy, vz); if (KV.lengthSq() < 1e-6) KV.set(0, 1, 0); QQ.setFromUnitVectors(KY, KV.normalize()); S3.set(max(.001, en), max(.001, boy), max(.001, en)); n.userData.a.setMatrixAt(i, M4.compose(P3, QQ, S3)); }
  /* ejder izi: +z boyunca pullu alev yolu; q baş, p kuyruk */
  const izYap = () => ag(izgara(30, 6, (i, j) => [(j - .5) * 2 * (1 + .10 * sin(i * 14)) + .16 * sin(i * 9), .10 + .42 * sin(PI * j) * (.6 + .4 * sin(i * 21)), i]), yuzey('float x=abs(u.y-.5)*2., n=gr(vec2(u.x*11.-uT*4.,u.y*5.)); float w=sqrt(smoothstep(0.,.45,u.x))*(.70+.30*u.x)*smoothstep(q,q-.10,u.x); float d=w-x-.34*n*(.4+p); d-=smoothstep(u.x-.25,u.x+.25,p*1.5-.25)*1.1; a=smoothstep(0.,.04,d); vec2 s=vec2(u.y*7.,u.x*13.); s.x+=mod(floor(s.y),2.)*.5; vec2 f=vec2(fract(s.x)-.5,fract(s.y)); float pu=smoothstep(.50,.56,length(vec2(f.x,(f.y-.9)*.8))); c=rmp(.02+d*1.05+.16*n); c=mix(c,mix(c,kA,.55),pu*smoothstep(.1,.3,d)); c=mix(c,kC,smoothstep(.55,.70,d+.2*n)); c=mix(INK,c,smoothstep(.04,.13,d)); a*=.95;'));
  /* gökkuşağı kuyruğu: çember şerit */
  const gokYap = () => ag(izgara(48, 3, (i, j) => { const q = i * 3.6; return [sin(q) * (1 + (j - .5) * .20), (j - .5) * .42 - (1 - i) * .35, cos(q) * (1 + (j - .5) * .20)]; }), yuzey('float w=pow(u.x,.5), y=u.y+.05*sin(u.x*22.-uT*8.); float e=min(y,1.-y)*2.; float d=w-(1.-e); a=smoothstep(0.,.05,d)*(1.-p); float b=floor(y*6.); c=gok(b/6.+.02); c=mix(c,vec3(1.),.14); c=mix(INK,c,smoothstep(.05,.17,d)); a*=.35+.6*u.x;'));
  /* yer resimleri: u.x açı, u.y yarıçap; p sönme, q çizilme */
  const catlakYap = zemin('float n=gr(vec2(u.x*24.,3.)), e=u.y+.16*n; a=smoothstep(q,q-.03,e)*step(e,1.); float s=abs(fract(u.x*11.+.30*gr(vec2(u.x*11.,u.y*5.)))-.5), w=.17*(1.-u.y)+.03; float k=smoothstep(w,w*.4,s); c=mix(INK*1.6,rmp(1.-u.y*.7),smoothstep(w*.85,w*.45,s)); a*=max(k*.92*smoothstep(1.,.7,u.y),.16*smoothstep(1.,.2,u.y)); a*=1.-p;');
  const golgeYap = zemin('float n=gr(vec2(u.x*26.,u.y*5.-uT*.6)); c=mix(INK*1.5,rmp(.8),smoothstep(.55,.95,u.y)); a=(.42*smoothstep(.95,.25,u.y)+.34*exp(-pow((u.y-.80)/.07,2.))*(.4+.8*n))*(1.-p);');
  const dalgaYap = zemin('float e=u.y+.05*gr(vec2(u.x*22.,2.)), d=(e-q*.86)/.10; float n=gr(vec2(u.x*40.,u.y*9.)); a=(d<0.?exp(-d*d*.35):exp(-d*d*3.))*(.30+.55*n)*(1.-p)*smoothstep(1.,.9,u.y); c=mix(rmp(.62),vec3(1.),smoothstep(-.6,.1,d)*smoothstep(.6,.1,d)*.6);');
  const buzYap = zemin('float n=gr(vec2(u.x*26.,u.y*7.)), e=u.y+.10*gr(vec2(u.x*14.,1.)); float ic=smoothstep(q,q-.22,e)*smoothstep(1.,.55,u.y); float l=abs(fract(u.x*8.)-.5)*2.; float f=smoothstep(.90,.99,l)*.8+smoothstep(.09,.0,abs(fract(u.y*3.-.25*abs(l-.5))-.5))*.45; float pi=smoothstep(.72,.95,gr(vec2(u.x*90.,u.y*24.)))*(.5+.5*sin(uT*5.+u.x*60.)); c=mix(rmp(.72),vec3(1.),min(1.,f+pi)); a=ic*(.12+.14*n+.42*f+.6*pi)*(1.-p);');
  /* mühür: yere ışıkla çizilmiş ince süsleme; zemin altından görünür. q: fırça açıyla döner (ucu tüylü), sonra yavaşça döner */
  const muhurYap = zemin(`float r=u.y, t0=1.-abs(2.*u.x-1.), t=fract(u.x+max(0.,q-1.35)), br=t0+.07*r+.05*gr(vec2(r*9.,t0*7.)), g=smoothstep(q,q-.20,br); float n=gr(vec2(t*60.,r*16.)); vec3 G=mix(gok(t*2.-uT*.12+r*.4),vec3(1.),.12);
   float band=exp(-pow((r-.84)/.055,2.)), sac=exp(-pow((r-.94)/.05,2.)); float pe=.26+.28*pow(abs(cos(t*6.2832*4.)),.7), pd=.12+.14*pow(abs(sin(t*6.2832*4.)),.7);
   float L=0.; L=max(L,exp(-pow((r-pe)/.016,2.))); L=max(L,.8*exp(-pow((r-pd)/.014,2.))); L=max(L,.9*exp(-pow((r-.58)/.010,2.))); L=max(L,.9*exp(-pow((r-.76)/.010,2.))); L=max(L,exp(-pow((r-.92)/.010,2.)));
   vec2 f=vec2((fract(t*16.)-.5)*r*2.6,(r-.67)*6.8); float id=mod(floor(t*16.),3.); float m=id<.5?abs(length(f)-.24)-.03:id<1.5?abs(abs(f.x)+abs(f.y)-.30)-.03:min(max(abs(f.x)-.04,abs(f.y)-.32),max(abs(f.y)-.04,abs(f.x)-.26)); L=max(L,smoothstep(.07,0.,m));
   float ic=smoothstep(pe,pe-.10,r); c=mix(G,mix(kB,kC,.5),ic*.7); c=mix(c,vec3(1.,.98,.9),L*.72); float pi=smoothstep(.75,.95,gr(vec2(t*120.,r*30.)))*(.5+.5*sin(uT*6.+t*80.)); a=.09+.50*band*(.6+.6*n)+.18*sac*n+.16*ic+.85*L*(.75+.25*sin(uT*4.+r*9.))+.5*pi; a*=smoothstep(1.,.90,r); float bas=exp(-pow((br-q+.10)/.07,2.))*step(q,1.25); c=mix(c,vec3(1.,.97,.8),bas*.8); a=max(a,bas*.55*smoothstep(1.,.85,r)*smoothstep(0.,.2,r)); a*=g*(1.-p);`);

  const yapI = () => { const n = inst(yapG, 40, 1.8)(), c = new THREE.Color('#ffffff'); for (let i = 0; i < 40; i++) n.userData.a.setColorAt(i, c); return n; };
  const HV = { y_yildiz9: inst(yildizG, 12), y_kuyruk9: kuyrukYap(12), y_yildiz12: inst(yildizG, 18), y_kuyruk12: kuyrukYap(18), y_cicek: inst(cicG, 18), y_tac: inst(tacG, 30), y_kaya: inst(kayaG, 46), y_yaprak: yapI, y_kilic: inst(kilicG, 6), y_kilicK: kuyrukYap(6), y_hilal: inst(hilalG, 3, 2.6), y_ejder: ejYap, y_girdap: girdapYap, y_kas: kasYap, y_iz: izYap, y_gok: gokYap, y_catlak: catlakYap, y_golge: golgeYap, y_buz: buzYap, y_dalga: dalgaYap, y_muhur: muhurYap, y_kopuk: kopYap };
  for (const k in HV) SILAH.ornek(k, HV[k]); const K1 = (ad, f) => koy(ad, HV[ad], f);

  /* ═════════ VURUŞ + ELEMENT ═════════ */
  function vur(C, bicim, kat, q) {
    const o = C.o, asil = q && q.bir || new Set(), yeni = []; const n = SAVAS.vur(Object.assign({ kaynak: o, takim: 'dost', bicim, guc: guc(kat), itme: .5, sersem: 0, zincir: 1, buyu: true, ozellik: oz(C) }, q, { bir: { has: v => asil.has(v), add: v => { asil.add(v); yeni.push(v); } } })); for (const v of yeni) if (v.takim === 'dusman') elem(C, v); return n;
  }
  const oz = C => C.el === 'buz' ? 'buz' : C.el === 'ejder' ? 'ates' : null;
  function vurTek(C, v, kat, q) { if (v.can <= 0) return; tekVur(v, { x: C.o.x, z: C.o.z, yon: atan2(v.x - C.o.x, v.z - C.o.z), oyuncu: C.o }, guc(kat), Object.assign({ itme: .3, buyu: true, ozellik: oz(C) }, q)); if (v.takim === 'dusman') elem(C, v); }
  function elem(C, v) {
    if (!C.el || C.gor.has(v)) return; C.gor.add(v); const el = C.el, y = v.y + v.boy * .5;
    if (el === 'ruzgar') { E().yaprak(N(v.x, y, v.z), eo(.7, undefined, 4)); E().halka(N(v.x, y, v.z), eo(.9, '#c8ffe0', 1, { sure: .3 })); }
    else if (el === 'buz') E().patla(N(v.x, y, v.z), eo(.55, '#cdf2ff', 6, { tur: 'buz' }));
    else if (el === 'ejder') E().kivilcim(N(v.x, y, v.z), eo(.6, '#ff8a2a', 7));
    else if (el === 'simsek') { const w = SAVAS.yakin(v.x, v.z, 3.6, 'dusman').slice().find(q => q !== v && !q.dokunulmaz); if (w) E().simsek([v.x, y, v.z], N(w.x, w.y + w.boy * .5, w.z), eo(.55, '#ffe95a')); else E().kivilcim(N(v.x, y, v.z), eo(.6, '#ffe95a', 6)); }
    else if (el === 'kopuk') { E().patla(N(v.x, y, v.z), eo(.5, '#8fdcff', 5, { tur: 'su' })); if (v.devMi || v.can <= 0 || !v.sersemlet) return; const S = v.seckin ? .7 : 1.2, rr = max(.7, v.boy * (v.olcek || 1) * .62); K1('y_kopuk', (n, t) => { n.material.uniforms.p.value = 0; if (v.can <= 0 || t >= S) { E().patla(n.position, eo(rr, '#8fdcff', 6, { tur: 'su' })); ses('puf', { guc: .5, hiz: 1.4, ara: .05 }); return true; } if (v.grup) n.position.set(v.x, v.grup.position.y + v.boy * .5, v.z); else n.position.set(v.x, y, v.z); n.scale.setScalar(rr * geriEs(min(1, t * 5)) * (1 + .04 * sin(t * 14))); return false; }); }
  }
  function hedefler(o, r) { let L = SAVAS.yakin(o.x, o.z, r, 'dusman').filter(v => !v.dokunulmaz); if (!L.length) L = SAVAS.yakin(o.x, o.z, r * .7, 'nesne').filter(v => !v.dokunulmaz && !v.nisansiz); return L; }
  function yone(o, menzil, aci) { const g = window.GIRDI && GIRDI.yurume, y = g && g.guc > .25 ? atan2(g.x, g.z) : o.yon, h = SAVAS.hedef(o.x, o.z, y, menzil, aci || (g && g.guc > .25 ? 1.5 : 4.4)); if (h) o.yon = atan2(h.x - o.x, h.z - o.z); else o.yon = y; if (o.yetenekte) o.yetenekte.yon = o.yon; return h; }
  const YED = { hamle: 'yuvarlan', kasirga: 'vur3', atlayis: 'agir' }; function anim(o, ad, q) { const H = window.HAREKET && HAREKET.liste, v = H && (H[ad] || H['sv_' + ad]); o.anim(v ? ad : YED[ad] || 'buyu', v ? q : Object.assign({}, q, { cabuk: 1.7 })); }
  const ayakta = o => o.durum !== 'dusuk' && o.durum !== 'sahne' && o.can > 0;
  function beklenti(C, h) { const o = C.o; if (o.silah && o.silah.parla) o.silah.parla(1); E().isima(N(o.x, o.y + (h || 1.7), o.z), eo(.8, R.b, 1, { sure: .22 })); dalga(o.x, o.z, .9, .22); }
  function dalga(x, z, r, sure) { K1('y_dalga', (n, t) => { if (t < .02) oturt(n, x, z, r * 1.15); n.material.uniforms.q.value = cik(t / sure); n.material.uniforms.p.value = min(1, t / (sure * 1.25)); return t > sure * 1.25; }); }
  const YV = {}, YETENEK = window.YETENEK = {};
  function tanim(kod, sn, f) { YV[kod] = f; YETENEK[kod] = (o, q) => { q = q || {}; o = o || window.OYUNCU; const el = ELEM[q.element] ? q.element : null; palet(sn, el); return f({ o, el, lv: max(0, min(2, (q.duzey || 1) - 1)), gor: new Set() }); }; }

  /* ═════════ SAVAŞÇI 1: EJDER HAMLESİ ═════════ */
  tanim('hamle', 'savasci', C => {
    const o = C.o, B = 5 + C.lv * .5; yone(o, 6.5); const yon = o.yon, s = sin(yon), c = cos(yon), x0 = o.x, z0 = o.z, y0 = o.y, p = { x: x0, z: z0, r: o.r }; let yol = 0;
    for (let i = 0; i < 20; i++) { let dur = false; p.x += s * B / 20; p.z += c * B / 20; SAVAS.it(p, o.r); const ile = (p.x - x0) * s + (p.z - z0) * c; if (ile < yol + .06) dur = true; yol = max(yol, ile); for (const v of SAVAS.varliklar) if (v.devMi && v.can > 0 && Math.hypot(v.x - p.x, v.z - p.z) < v.r + .7) dur = true; if (dur) break; }
    const hx = p.x, hz = p.z, L = max(1.6, Math.hypot(hx - x0, hz - z0)), y1 = yerY(hx, hz), bir = new Set(), F = { tur: 'cizgi', x: x0, z: z0, yon, boy: 0, en: 2.1 + C.lv * .5 }; let sp = 0, son = false;
    beklenti(C, 1.2); anim(o, 'hamle', { cabuk: 1.25 }); ses('yet_hamle', { guc: 1 }); o.koru(.5); E().toz(N(x0, y0 + .1, z0), eo(.3, undefined, 5));
    sonra(.09, () => { if (!ayakta(o)) return; it(4, .16); if (KAMERA.yaklas) KAMERA.yaklas(1.03, .22); o.tasi({ x: hx, z: hz, yay: .10, sn: .24, anim: '-' }); o.koru(.42);
      for (let e = -(C.lv > 0 ? 1 : 0); e <= (C.lv > 0 ? 1 : 0); e++) { const ana = !e, b = ana ? 1.6 + .2 * C.lv : .85 + .15 * C.lv; K1('y_ejder', (n, t) => { SILAH.ejderCanlan(n, t); const g = n.userData.m.userData.u; g.uGok.value = 0; const k = t / .24, u = k < 1 ? k : 1 + (k - 1) * .42, m = 1.0 + u * L - (ana ? 0 : 1.2), yan = e * (.9 + .6 * sin(min(1, k) * PI)), kal = max(0, t - .24), son = max(0, 1 - max(0, t - .46) / .22); n.position.set(x0 + s * m + c * yan, y0 + (y1 - y0) * min(1, k) + .95 + kal * kal * 11 + (ana ? .25 : 0), z0 + c * m - s * yan); n.rotation.set(-min(1, kal * 4) * .9, yon, 0, 'YXZ'); n.children[0].rotation.z = ana ? sin(min(1, k) * PI) * .25 : e * k * PI; n.scale.setScalar(max(.01, b * geriEs(min(1, .45 + t / .12)) * son)); g.uPar.value = max(0, 1 - t / .10) + (1 - son); return son <= 0; }); }
      K1('y_iz', (n, t) => { const u = n.material.uniforms, k = min(1, t / .24); n.position.set(x0 + s * .1, y0 + .02, z0 + c * .1); n.rotation.set(-Math.atan2(y1 - y0, L), yon, 0, 'YXZ'); n.scale.set(1.05 + .28 * C.lv, 1.2 + .3 * C.lv, L + .9); u.q.value = .08 + k * 1.05; u.p.value = max(0, (t - .30) / .55); F.boy = k * L + .9; if (t < .30) vur(C, F, 2, { itme: 1.2, agir: true, sersem: .5, bir });
        if (t > sp && t < .5) { sp += .035; const m = min(1, sp / .24) * L * (t > .24 ? rnd() : 1), y = (rnd() - .5) * 1.2; E().kivilcim(N(x0 + s * m + c * y, y0 + .5, z0 + c * m - s * y), eo(.42, rnd() < .5 ? R.b : R.d, 3)); }
        if (!son && t > .24) { son = true; dalga(hx, hz, 1.6 + C.lv * .5, .34); E().toz(N(hx, y1 + .1, hz), eo(.4, undefined, 7)); if (C.lv > 1) { E().patla(N(hx + s * .9, y1 + .6, hz + c * .9), eo(1.5, R.b, 12)); vur(C, { tur: 'daire', x: hx + s * .7, z: hz + c * .7, r: 2.4 }, .8, { itme: 1.6, agir: true }); it(5, .16); } } return t > .85; }); });
    return { sure: .36 };
  });

  /* ═════════ SAVAŞÇI 2: KILIÇ KASIRGASI ═════════ */
  tanim('kasirga', 'savasci', C => {
    const o = C.o, S = 2.2, RR = 2.3 + .4 * C.lv, F = { tur: 'daire', x: 0, z: 0, r: RR }, HZ = window.HAREKET && HAREKET.liste, kendi = !(HZ && (HZ.kasirga || HZ.sv_kasirga)); let vt = 0, st = 0, yt = 0, vn = 0; beklenti(C, 1); anim(o, 'kasirga', { cabuk: 1 }); ses('yet_kasirga', { guc: 1 });
    const canli = t => ayakta(o) && t < S; let bt = -1;
    K1('y_kas', (n, t) => { if (bt < 0 && !canli(t)) bt = t; const c = bt < 0 ? 0 : (t - bt) / .35, g = cik((t - .08) / .3) * (1 + c * .5), a = n.userData.a, m = 12 + C.lv * 3; if (t < .08) { bitir(n, 0); return false; } n.userData.u.p.value = min(1, c);
      for (let i = 0; i < m; i++) { const kat = i % 4, f = (i * .618) % 1, r = RR * [1, .86, .72, .60][kat] * g * (.94 + .12 * f + .04 * sin(t * 9 + i)); yer(n, i, o.x, o.y + .12 + kat * .26 + .14 * f + c * .5, o.z, .16 * sin(t * 4 + i * 2), t * (15 + 3 * kat + 4 * f) + i * 2.4, .16 * cos(t * 5 + i), r, 1.3, r); } bitir(n, m);
      if (kendi && bt < 0) o.yon = SAVAS.sar(o.yon + 15 / 60);
      if (bt < 0) { F.x = o.x; F.z = o.z; F.r = RR * g; if ((vt -= 1 / 60 * ZAMAN.olcek) <= 0) { vt = .35; vn++; vur(C, F, .40, { itme: vn >= 6 ? 1.6 : .18, agir: vn >= 6, sersem: .3 }); it(2, .08); }
        for (const w of SAVAS.mermiler) if (!w.bitti && w.takim === 'dusman' && !w.yay && Math.hypot(w.x - o.x, w.z - o.z) < F.r + .3) { SAVAS.geriVur(w, { bicim: { yon: atan2(w.x - o.x, w.z - o.z) }, guc: guc(.6) }); }
        if (t > yt) { yt = t + .09; const b = rnd() * TAU; E().toz(N(o.x + sin(b) * RR * .9, o.y + .08, o.z + cos(b) * RR * .9), eo(.26, undefined, 1)); if (rnd() < .4) E().kivilcim(N(o.x + sin(b + 2) * RR, o.y + .5, o.z + cos(b + 2) * RR), eo(.4, R.c, 2)); } }
      else if (!st) { st = 1; dalga(o.x, o.z, RR * 1.35, .4); E().yaprak(N(o.x, o.y + .7, o.z), eo(1.6, undefined, 12)); } return c >= 1; });
    const yn = K1('y_yaprak', (n, t) => { const c = bt < 0 ? 0 : (t - bt) / .5, m = 26 + C.lv * 7, g = cik(t / .45); for (let i = 0; i < m; i++) { const f = (i * .618) % 1, a = t * (8 + 5 * f) + i * 2.4, r = RR * (.55 + .55 * f) * g * (1 + c * .8), h = .15 + ((f * 3 + t * .9) % 1) * 1.05 + c * 1.2; yer(n, i, o.x + sin(a) * r, o.y + h, o.z + cos(a) * r, 1.1 + sin(t * 6 + i), a + PI / 2, t * 7 + i, (1.15 + .75 * ((i * .37) % 1)) * g * (1 - min(1, c))); } bitir(n, m); return c >= 1; });
    const YR = C.el ? [R.b, R.c, R.a] : ['#6cc24a', '#ffb02a', '#a8dc5a', '#ff7a3a', '#ffe06a'], cl = new THREE.Color(); for (let i = 0; i < 40; i++) yn.userData.a.setColorAt(i, cl.set(YR[i % YR.length])); yn.userData.a.instanceColor.needsUpdate = true;
    return { sure: S };
  });

  /* ═════════ SAVAŞÇI 3: DAĞ ATLAYIŞI ═════════ */
  tanim('atlayis', 'savasci', C => {
    const o = C.o, RR = 4.5 + .4 * C.lv, h = yone(o, 6, 5), yon = o.yon, s = sin(yon), c = cos(yon), p = { x: o.x, z: o.z, r: o.r }, git = h ? max(0, Math.min(4.5, Math.hypot(h.x - o.x, h.z - o.z) - h.r - .7)) : 2; for (let i = 0; i < 12; i++) { p.x += s * git / 12; p.z += c * git / 12; SAVAS.it(p, o.r); }
    const x = p.x, z = p.z, UC = .62; beklenti(C, .8); anim(o, 'atlayis', { cabuk: 1.4 }); ses('yet_atlayis', { guc: 1 }); o.koru(1.1); E().toz(N(o.x, o.y + .1, o.z), eo(.45, undefined, 9));
    sonra(.10, () => { if (!ayakta(o)) return; 
      K1('y_golge', (n, t) => { if (t < .02) oturt(n, x, z, 1); const k = t / UC; n.scale.setScalar(.5 + 2.1 * k * k); n.scale.y = 1; n.rotation.y = t * 2; return k >= 1; });
      o.tasi({ x, z, yay: 3.1, sn: UC, anim: '-', bitince: () => { const y = yerY(x, z); o.koru(.5); ses('yet_atlayis_vur', { guc: 1 }); it(6, .35); if (KAMERA.yaklas) KAMERA.yaklas(1.05, .4); for (let i = 0; i < 3; i++) nota(i * 2, .5);
        E().patla(N(x, y + .3, z), eo(.9, R.b, 6)); dalga(x, z, RR, .40); const bir = new Set(); let r = 1;
        K1('y_catlak', (n, t) => { if (t < .02) oturt(n, x, z, RR * 1.05); n.visible = false; const u = n.material.uniforms; u.q.value = cik(t / .28) * 1.2; u.p.value = max(0, (t - 1.2) / .6); if (t < .30) { r = cik(t / .26) * RR; vur(C, { tur: 'daire', x, z, r }, 1.9, { itme: 1, agir: true, sersem: 1.1, bir }); } return t > 1.8; });
        /* yerden yaprak, sap ya da taş ÇIKMAZ (ebeveyn kararı): yalnız ışık halkası, toz ve yıldızlar */
        let toz = 0; K1('y_kaya', (n, t) => { bitir(n, 0); if (t > toz && t < .36) { toz += .04; for (let j = 0; j < 5; j++) { const a = rnd() * TAU, d = 1 + t / .36 * (RR - 1); if (j < 3) E().toz(N(x + sin(a) * d, y + .2, z + cos(a) * d), eo(.42, undefined, 1)); if (j < 2) E().kivilcim(N(x + sin(a) * d, y + .9, z + cos(a) * d), eo(.5, j ? '#ffe06a' : R.b, 3)); } } return t > .4; });
        if (C.lv > 0) sonra(.42, () => { dalga(x, z, RR * 1.3, .5); vur(C, { tur: 'daire', x, z, r: RR * 1.2 }, .5 * C.lv, { itme: 1.2, agir: true }); it(4, .15); ses('vurAgir', { guc: .8, hiz: .75 }); }); } }); });
    return { sure: UC + .32 };
  });

  /* ═════════ BÜYÜCÜ 1: IŞIK OKLARI ═════════ */
  tanim('oklar', 'buyucu', C => {
    const o = C.o, n0 = 5 + 2 * C.lv, h = yone(o, 9.5), yon = o.yon, L = hedefler(o, 10).slice(0, n0), Q = []; anim(o, 'oklar', { cabuk: 1.3 }); beklenti(C, 1.9); ses('yet_oklar', { guc: 1 });
    for (let i = 0; i < n0; i++) { const y = n0 > 1 ? i / (n0 - 1) * 2 - 1 : 0; const v = L.length ? L[i % L.length] : null; Q.push({ y, v, t0: .12 + i * .035, x: 0, h: 0, z: 0, a: yon + y * 1.7, hz: 8, d: 0, vy: 2.4, dur: 0, don: rnd() * 6 }); }
    if (h && L.indexOf(h) > 0) { L.splice(L.indexOf(h), 1); L.unshift(h); } let kn = null, kal = n0; const kat = 2.2 / 5;
    kn = K1('y_kuyruk9', (n, t) => { n.userData.u.p.value = 0; return kal <= 0 && t > .3; });
    K1('y_yildiz9', (n, t, dt) => { let sk = 0; for (let i = 0; i < n0; i++) { const q = Q[i]; if (q.dur === 2) { yer(n, i, 0, -50, 0, 0, 0, 0, .001); kuy(kn, i, 0, -50, 0, 0, 1, 0, .001, .001); continue; }
        const g = geriEs(min(1, t / .16)) * (1 + .16 * C.lv * .5); if (t < q.t0 + .10) { const a = yon + PI + q.y * 1.35, e = cik(t / .14); q.x = o.x + sin(a) * -.0 + cos(yon) * q.y * (1.15 + .3 * C.lv) * e; q.z = o.z - sin(yon) * q.y * (1.15 + .3 * C.lv) * e; q.h = o.y + 1.7 + (1 - q.y * q.y) * .55 * e; yer(n, i, q.x, q.h, q.z, -.35, 0, t * 3 + i, .74 * g); kuy(kn, i, q.x, q.h, q.z, 0, 1, .2, .3 * e, .15); continue; }
        if (!q.dur) { q.dur = 1; q.d = 0; q.yc = q.h; nota(i, .3); }
        q.d += dt; if (q.v && q.v.can <= 0) q.v = hedefler({ x: q.x, z: q.z }, 6)[0] || null; let ty = o.y + 1; if (q.v) { ty = q.v.y + min(1.4, q.v.boy * .55); const e = SAVAS.sar(atan2(q.v.x - q.x, q.v.z - q.z) - q.a), w = (.8 + q.d * 24) * dt; q.a += max(-w, min(w, e)); } q.hz = min(16, 8.5 + q.d * 13); const vx = sin(q.a) * q.hz, vz = cos(q.a) * q.hz; q.x += vx * dt; q.z += vz * dt; const eh = q.h; q.h += (ty + max(0, .35 - q.d) * 3 - q.h) * min(1, dt * 7); const yy = yerY(q.x, q.z) + .4; if (q.h < yy) q.h = yy;
        const bit = q.d > (q.v ? 2.2 : .62), dg = q.v && Math.hypot(q.v.x - q.x, q.v.z - q.z) < q.v.r + .35; if (bit || dg) { q.dur = 2; kal--; E().patla(N(q.x, q.h, q.z), eo(.85 + .15 * C.lv, i % 2 ? R.b : R.d, 7, { tur: 'yildiz' })); E().halka(N(q.x, q.h, q.z), eo(1, R.c, 1, { sure: .24 })); if (dg) { vurTek(C, q.v, kat, { itme: .35, sersem: .35, agir: kal <= 0 }); it(kal <= 0 ? 4 : 2, .08); } else vur(C, { tur: 'daire', x: q.x, z: q.z, r: 1 }, kat, {}); ses('kivilcim', { guc: .5, hiz: 1 + i * .06 }); }
        yer(n, i, q.x, q.h, q.z, -.45, 0, q.don + t * 11, .95 * g); kuy(kn, i, q.x, q.h, q.z, -vx, -(q.h - eh) / max(dt, .001), -vz, 1.3 + min(1.5, q.d * 4) + .3 * C.lv, .46 + .05 * C.lv); if (t > (q.kt || 0)) { q.kt = t + .08; E().kivilcim(N(q.x, q.h, q.z), eo(.26, i % 2 ? R.c : R.d, 1)); } }
      bitir(n, n0); bitir(kn, n0); return kal <= 0; });
    return { sure: .42 };
  });

  /* ═════════ BÜYÜCÜ 2: BUZ ÇİÇEĞİ ═════════ */
  tanim('cicek', 'buyucu', C => {
    const o = C.o, RR = 3.5 + .35 * C.lv, x = o.x, z = o.z, SN = 2.0, T0 = .16, D = [], F = { tur: 'daire', x, z, r: RR }; anim(o, 'cicek', { cabuk: 1.8 }); beklenti(C, .5); ses('yet_cicek', { guc: 1 }); const H = [[9, .98, 1.85], [8, .60, 1.35]]; if (C.lv > 0) H.unshift([11, 1.12, 1.75]); let pat = false, sp = 0; const don = rnd();
    K1('y_buz', (n, t) => { if (t < .02) oturt(n, x, z, RR * 1.08); const u = n.material.uniforms; u.q.value = cik((t - T0) / .35) * 1.15; u.p.value = max(0, (t - T0 - SN - .1) / .5); return t > T0 + SN + .6; });
    sonra(T0 + .06, () => { it(4, .2); const bir = new Set(); for (const v of SAVAS.varliklar) if (v.takim === 'dusman' && v.can > 0 && !v.dokunulmaz && SAVAS.icinde(F, v, .1)) D.push(v); vur(C, F, .3, { itme: 0, sersem: SN, ozellik: 'buz', bir }); for (const v of D) if (v.sersemlet && v.can > 0 && !v.devMi) v.sersemlet(v.seckin ? SN / .6 : SN); for (let i = 0; i < 5; i++) sonra(i * .05, () => nota(i, .3)); });
    K1('y_tac', (n, t) => { let i = 0; const s = t - T0, e = s - SN, u = n.userData.u; if (s < 0) { bitir(n, 0); return false; }
      H.forEach((q, hh) => { for (let j = 0; j < q[0]; j++) { const f = sin(j * 5.3 + hh * 2), a = (j + hh * .5) / q[0] * TAU + don, g = geriEs(min(1, max(0, s - (H.length - 1 - hh) * .06) / .30)), ac = cik((s - .05) / .38), k0 = e > 0 ? 0 : s > SN - .35 ? sin(s * 75) * .05 * (1 - (SN - s) / .35) : .02 * sin(s * 3 + j), ti = .12 + (q[1] - .12) * ac + k0, on = 1; const kr = [.26, .44, .60][H.length - 1 - hh], r = RR * kr * (.35 + .65 * ac) + (e > 0 ? e * (13 - hh) : 0), y = e > 0 ? e * (4 + f * 2) - e * e * 14 : 0, b = q[2] * g * (1 + .06 * f) * RR / 3.5 * (e > 0 ? max(0, 1 - e / .40) : 1); yer(n, i++, x + sin(a) * r, yerY(x + sin(a) * r, z + cos(a) * r) - .04 + y, z + cos(a) * r, ti * on + (e > 0 ? e * 9 : 0), a, f * .08 + (e > 0 ? e * 6 * f : 0), b * (.95 + .1 * hh), b, b); } }); bitir(n, i); u.uPar.value = max(0, .8 - s * 4) + (s > SN - .30 ? .5 + .5 * sin(s * 40) : 0) * .5;
      for (const v of D) if (v.can > 0 && !v.devMi && s < SN && v.kk && v.kk.renk) v.kk.renk('#86c4ff', .5);
      if (s > sp && s < SN) { sp = s + .16; const a = rnd() * TAU, r = RR * (.4 + .5 * rnd()); E().kivilcim(N(x + sin(a) * r, o.y + .6, z + cos(a) * r), eo(.34, R.c, 2)); }
      if (!pat && e >= 0) { pat = true; for (const v of D) if (v.kk && v.kk.renk) v.kk.renk('#ffffff', 0); ses('yet_cicek_vur', { guc: 1 }); it(5, .22); E().patla(N(x, yerY(x, z) + .5, z), eo(1.7, R.b, 12, { tur: 'buz' })); dalga(x, z, RR * 1.25, .4); for (let j = 0; j < 7; j++) { const a = j / 7 * TAU; E().patla(N(x + sin(a) * RR * .75, yerY(x, z) + .5, z + cos(a) * RR * .75), eo(.75, j % 2 ? R.b : R.c, 5, { tur: 'buz' })); } vur(C, F, 1.2, { itme: 1.5, agir: true, sersem: .4 }); if (C.lv > 1) { sonra(.16, () => { dalga(x, z, RR * 1.6, .45); vur(C, { tur: 'daire', x, z, r: RR * 1.35 }, .6, { itme: 1 }); }); } }
      return e > .42; });
    return { sure: .5 };
  });

  /* ═════════ BÜYÜCÜ 3: YILDIZ BAHÇESİ ═════════ */
  tanim('yildiz', 'buyucu', C => {
    const o = C.o, n0 = [12, 13, 15][C.lv], x = o.x, z = o.z, RR = 5.2 + .3 * C.lv, L = hedefler(o, RR + .6), Q = [], DUS = .42, SON = 2.55; anim(o, 'yildiz', { cabuk: 1 }); beklenti(C, 2.0); ses('yet_yildiz', { guc: 1 }); o.koru(.6); let kn = null, cn = null, bom = false;
    for (let i = 0; i < n0; i++) { const a = i * 2.39996 + 1, r = RR * Math.sqrt((i + 1.6) / (n0 + 1.6)), v = i % 3 === 0 && L.length ? L[(i / 3) % L.length] : null; Q.push({ v, x: x + sin(a) * r, z: z + cos(a) * r, t0: .22 + i * 2 / n0 * .92, in: 0, y: 0, d: rnd() * 6 }); }
    kn = K1('y_kuyruk12', (n, t) => { n.userData.u.p.value = 0; return t > SON + .4; }); cn = K1('y_cicek', (n, t) => { return t > SON + .4; });
    K1('y_yildiz12', (n, t) => { for (let i = 0; i < n0; i++) { const q = Q[i], s = t - q.t0; if (s < 0) { if (q.v && q.v.can > 0 && s > -.1) { q.x = q.v.x; q.z = q.v.z; } yer(n, i, 0, -50, 0, 0, 0, 0, .001); yer(cn, i, 0, -50, 0, 0, 0, 0, .001); kuy(kn, i, 0, -50, 0, 0, 1, 0, .001, .001); continue; }
        if (!q.y) q.y = yerY(q.x, q.z); const k = min(1, s / DUS), h = (1 - k) * 7.5, xx = q.x + (1 - k) * 2.6, zz = q.z - (1 - k) * 1.2, e = s - DUS, b = 1.05 + .1 * C.lv, so = max(0, t - SON) / .30;
        if (e < 0) { yer(n, i, xx, q.y + .4 + h, zz, -.35, 0, q.d + s * 9, b); kuy(kn, i, xx, q.y + .4 + h, zz, 2.6, 7.5, -1.2, 2.5, .42); yer(cn, i, 0, -50, 0, 0, 0, 0, .001); continue; }
        if (!q.in) { q.in = 1; nota(i % 8, .45); it(2, .06); E().patla(N(q.x, q.y + .3, q.z), eo(.8, R.b, 6, { tur: 'yildiz' })); E().toz(N(q.x, q.y + .1, q.z), eo(.28, undefined, 2)); vur(C, { tur: 'daire', x: q.x, z: q.z, r: 1.15 }, .22, { itme: .1, sersem: .3 }); }
        const ez = 1 - .35 * sin(PI * min(1, e / .14)), ac = geriEs(min(1, max(0, e - .06) / .28)), sis = t > SON - .30 ? 1 + .22 * (t - SON + .30) / .30 + .05 * sin(t * 70) : 1 + .03 * sin(t * 5 + i), kay = so > 0 ? max(0, 1 - so) : 1; yer(n, i, q.x, q.y + .42 + .30 * ac * .6, q.z, -.55, 0, sin(q.d) * .3, b * .74 * (1 + (1 - ez) * .6) * sis * kay, b * .74 * ez * sis * kay, b * .74 * sis * kay); yer(cn, i, q.x, q.y + .04, q.z, 0, q.d + e * .4, 0, 1.75 * ac * sis * kay * (1 + .08 * C.lv)); kuy(kn, i, q.x, q.y + .4, q.z, 2.6, 7.5, -1.2, 2.6 * max(0, 1 - e / .16), .5 * max(0, 1 - e / .16)); }
      n.userData.u.uPar.value = cn.userData.u.uPar.value = t > SON - .30 ? min(1, (t - SON + .30) / .30) * .75 : 0; bitir(n, n0); bitir(kn, n0); bitir(cn, n0);
      if (!bom && t >= SON) { bom = true; it(6, .35); ses('yet_yildiz_vur', { guc: 1 }); for (let j = 0; j < 4; j++) nota(j * 2, .5); if (KAMERA.yaklas) KAMERA.yaklas(1.04, .35); for (let i = 0; i < n0; i++) { const q = Q[i]; if (i % 2 === 0) E().patla(N(q.x, q.y + .5, q.z), eo(1.15, i % 4 ? R.d : R.b, 7, { tur: 'yildiz' })); else E().kivilcim(N(q.x, q.y + .6, q.z), eo(.8, i % 3 ? R.c : R.d, 6)); } dalga(x, z, RR * 1.25, .5); vur(C, { tur: 'daire', x, z, r: RR + 1.1 }, 1.4, { itme: 1.2, agir: true, sersem: 1 }); } return t > SON + .32; });
    return { sure: .6 };
  });

  /* ═════════ KARMA 1: HİLAL DALGASI ═════════ */
  tanim('hilal', 'karma', C => {
    const o = C.o, n0 = 1 + C.lv, B = 7, h = yone(o, 8.5), yon = o.yon, G = .46, Q = []; anim(o, 'hilal', { cabuk: 1.7 }); beklenti(C, 1.1); ses('yet_hilal', { guc: 1 }); for (let i = 0; i < n0; i++) Q.push({ a: yon + (n0 === 1 ? 0 : (i / (n0 - 1) - .5) * (n0 === 2 ? .62 : 1.1)), g: new Set(), d: new Set(), x: o.x, z: o.z, y: o.y, bit: 0, yo: yon, F: { tur: 'daire', x: 0, z: 0, r: 1.55 + .1 * C.lv } }); let sn = null; const y0 = o.y, sx = o.x, sz = o.z;
    sn = K1('y_girdap', (n, t) => { n.userData.u.p.value = 0; return t > .12 && Q.every(q => q.bit); });
    K1('y_hilal', (n, t, dt) => { const s = t - .11; for (let i = 0; i < n0; i++) { const q = Q[i]; if (q.bit) { yer(n, i, 0, -50, 0, 0, 0, 0, .001); yer(sn, i, 0, -50, 0, 0, 0, 0, .001); continue; } let don = 0, b = 1.5 + .10 * C.lv;
          if (s < 0) { b *= geriEs(max(0, t / .11)); q.x = o.x + sin(q.a) * .5; q.z = o.z + cos(q.a) * .5; }
          else if (s < G + .10) { if (!q.at) { q.at = 1; if (!i) it(3, .12); } const k = min(1, s / G), u = 1 - pow(1 - k, 2); q.x = sx + sin(q.a) * (.5 + u * (B - .5)); q.z = sz + cos(q.a) * (.5 + u * (B - .5)); q.ta = 1; }
          else { if (!q.don) { q.don = 1; q.hz = 3; nota(4 + i, .4); dalga(q.x, q.z, 1.3, .3); } q.hz = min(21, q.hz + 46 * dt); const a = atan2(o.x - q.x, o.z - q.z), m = Math.hypot(o.x - q.x, o.z - q.z); q.x += sin(a) * q.hz * dt; q.z += cos(a) * q.hz * dt; if (m < .75 || s > 2.4) { q.bit = 1; if (ayakta(o)) { ses('esya', { guc: .5, hiz: 1.5 }); E().patla(N(o.x, o.y + .9, o.z), eo(.7, R.b, 6, { tur: 'yildiz' })); if (o.silah && o.silah.parla) o.silah.parla(1); } } }
          q.y += (yerY(q.x, q.z) - q.y) * min(1, dt * 10); const a = q.a + (s > 0 ? s * 17 : 0); yer(n, i, q.x, q.y + .72, q.z, .10 * sin(s * 20), a, .16, b); yer(sn, i, q.x, q.y + .66, q.z, 0, a - 2.3 + .2, .1, b * 1.18, 1.3, b * 1.18);
          if (s >= 0 && !q.bit) { q.F.x = q.x; q.F.z = q.z; vur(C, q.F, 1.1 / (n0 > 1 ? 1.25 : 1), { itme: q.don ? .15 : .5, sersem: .3, bir: q.don ? q.d : q.g, agir: !!q.don }); if (t > (q.kt || 0)) { q.kt = t + .045; E().kivilcim(N(q.x, q.y + .7, q.z), eo(.45, rnd() < .4 ? R.d : R.b, 2)); } } }
      bitir(n, n0); bitir(sn, n0); return Q.every(q => q.bit); });
    return { sure: .4 };
  });

  /* ═════════ KARMA 2: IŞIK BAĞI ═════════ */
  let bag = null; const bagAcik = () => !!(bag && !bag.at);
  function bagAt() { const b = bag; if (!b || b.at) return; b.at = 1; b.tA = b.t; const o = b.C.o; if (ayakta(o) && o.durum !== 'tasin') anim(o, 'bag_at', { cabuk: 1.4 }); ses('yet_bag_vur', { guc: 1 }); const L = hedefler(o, 9.5), h = SAVAS.hedef(o.x, o.z, o.yon, 9.5, 6.3) || L[0] || null; if (h) o.yon = atan2(h.x - o.x, h.z - o.z); b.Q.forEach((q, i) => { q.v = h; q.t0 = b.t + .10 + i * .06; q.a = o.yon + (i - (b.Q.length - 1) / 2) * .55; }); }
  tanim('bag', 'karma', C => {
    const o = C.o; if (bagAcik()) { bagAt(); return { sure: .3 }; }
    const n0 = 3 + C.lv, S = 5, b = bag = { C, t: 0, at: 0, kalkan: 1 + (C.lv > 1 ? 1 : 0), Q: [] }; for (let i = 0; i < n0; i++) b.Q.push({ x: o.x, z: o.z, h: o.y + 1, vt: 0 }); anim(o, 'bag', { cabuk: 2 }); beklenti(C, 1.2); ses('yet_bag', { guc: 1 }); for (let i = 0; i < n0; i++) sonra(.1 + i * .08, () => nota(i * 2, .45)); let kn = null, sn = null; const bir = {}, F = { tur: 'daire', x: 0, z: 0, r: .55 };
    kn = K1('y_kilicK', (n, t) => { n.userData.u.p.value = 0; return b.bit; }); sn = K1('y_girdap', (n, t) => { n.userData.u.p.value = b.at ? min(1, (b.t - b.tA) / .2) * .9 : .15; return b.bit; });
    K1('y_kilic', (n, t, dt) => { b.t = t; let kal = 0; if (b.son || !ayakta(o) && !b.at) { b.bit = 1; if (bag === b) bag = null; return true; } if (!b.at && t > S) bagAt(); const RR = 1.7 + .08 * C.lv; b.Q.forEach((q, i) => { const g = geriEs(min(1, max(0, t - .1 - i * .07) / .25)), a = t * 3.6 + i / n0 * TAU; if (q.bit) { yer(n, i, 0, -50, 0, 0, 0, 0, .001); kuy(kn, i, 0, -50, 0, 0, 1, 0, .001, .001); yer(sn, i, 0, -50, 0, 0, 0, 0, .001); return; } kal++;
        if (!b.at || t < q.t0) { const kk = b.at ? 1 - .25 * min(1, (t - b.tA) / .1) : 1, r = RR * min(1.1, g) * kk; q.x = o.x + sin(a) * r; q.z = o.z + cos(a) * r; q.h = o.y + .62 + .12 * sin(t * 4 + i * 2); yer(n, i, q.x, q.h, q.z, PI / 2 - .12, a + PI / 2 + .12, 0, 1.35 * g); kuy(kn, i, 0, -50, 0, 0, 1, 0, .001, .001); yer(sn, i, o.x, q.h, o.z, 0, a - 2.3, 0, r, .62, r);
          F.x = q.x; F.z = q.z; if (!b.at && t > .4) { bir[i] = bir[i] || new Set(); if (t > q.vt) { q.vt = t + .8; bir[i].clear(); } vur(C, F, .22, { itme: .35, bir: bir[i] }); } return; }
        if (!q.uc) { q.uc = 1; q.d = 0; it(3, .1); } q.d += dt; let ty = o.y + .9; if (q.v && q.v.can <= 0) q.v = hedefler({ x: q.x, z: q.z }, 6)[0] || null; if (q.v) { const e = SAVAS.sar(atan2(q.v.x - q.x, q.v.z - q.z) - q.a), w = (6 + q.d * 40) * dt; q.a += max(-w, min(w, e)); ty = q.v.y + min(1.3, q.v.boy * .5); } const hz = min(22, 9 + q.d * 40); q.x += sin(q.a) * hz * dt; q.z += cos(q.a) * hz * dt; q.h += (max(ty, yerY(q.x, q.z) + .4) - q.h) * min(1, dt * 9);
        const dg = q.v && Math.hypot(q.v.x - q.x, q.v.z - q.z) < q.v.r + .4; if (dg || q.d > (q.v ? 1.8 : .5)) { q.bit = 1; E().patla(N(q.x, q.h, q.z), eo(1.1, i % 2 ? R.d : R.b, 8, { tur: 'yildiz' })); E().halka(N(q.x, q.h, q.z), eo(1.5, R.c, 1, { sure: .28 })); if (dg) vurTek(C, q.v, .6, { itme: .6, agir: true, sersem: .6 }); it(4, .1); nota(5 + i, .4); }
        yer(n, i, q.x, q.h, q.z, PI / 2, q.a, 0, 1.6); kuy(kn, i, q.x, q.h, q.z, -sin(q.a), 0, -cos(q.a), 1.9 + .3 * C.lv, .42); yer(sn, i, 0, -50, 0, 0, 0, 0, .001); });
      bitir(n, n0); bitir(kn, n0); bitir(sn, n0); if (!kal) { b.bit = 1; if (bag === b) bag = null; return true; } return false; });
    return { sure: .35, ikinci: S };
  });
  OLAY.on('sinif', v => { if (bag && v && v.kod !== 'karma') { bag.son = 1; bag = null; } });   // sınıf değişince kılıçlar ve kalkan kalmasın
  function karsila(o) { const b = bag, p = b.C.o; b.kalkan--; o = o || {}; const a = (o.yon || 0) + PI, x = p.x + sin(a) * .9, z = p.z + cos(a) * .9; p.koru(.7); if (E().tink) E().tink(N(x, p.y + .9, z), eo(.9, R.c)); E().halka(N(p.x, p.y + .8, p.z), eo(1.25, R.b, 1, { sure: .26, kalin: .1 })); ses('sek', { guc: 1 }); it(3, .1); if (o.kaynak && o.kaynak.sersemlet && !o.kaynak.devMi) o.kaynak.sersemlet(.7); if (b.kalkan <= 0) bagAt(); }

  /* ═════════ KARMA 3: GÖKKUŞAĞI MÜHRÜ ═════════ */
  tanim('muhur', 'karma', C => {
    const o = C.o, RR = 3.9 + .4 * C.lv, n0 = 1 + C.lv, h = yone(o, 6, 5), x = o.x, z = o.z, y = yerY(x, z), T1 = .55, T2 = 2.35, F = { tur: 'daire', x, z, r: RR }; anim(o, 'muhur', { cabuk: 1.5 }); beklenti(C, .4); ses('yet_muhur', { guc: 1 }); o.koru(.8); let nt = 0, son = false, vt = T1 + .15, cik1 = false, sp = 0;
    K1('y_muhur', (n, t) => { if (t < .02) oturt(n, x, z, RR); const u = n.material.uniforms; u.q.value = min(1.35, t / T1 * 1.35) + max(0, t - T1) * .06; u.p.value = max(0, (t - T2 - .05) / .55); if (t < T1 && t > nt * .09) { nota(nt++, .4); const a = t / T1 * TAU; E().kivilcim(N(x + sin(a) * RR * .9, y + .3, z + cos(a) * RR * .9), eo(.5, R.d, 4)); }
      if (!cik1 && t >= T1) { cik1 = true; it(6, .3); if (KAMERA.yaklas) KAMERA.yaklas(1.04, .4); dalga(x, z, RR * 1.1, .35); }
      if (t > vt && t < T2 - .1) { vt += .30; vur(C, F, .3, { itme: .1, sersem: .4 }); it(2, .08); }
      if (!son && t >= T2) { son = true; it(6, .3); ses('vurAgir', { guc: 1, hiz: .75 }); for (let j = 0; j < 4; j++) nota(3 + j * 2, .5); E().gokkusagi(N(x, y + .8, z), eo(RR * .9)); E().patla(N(x, y + .6, z), eo(1.6, R.b, 12, { tur: 'yildiz' })); for (let j = 0; j < 6; j++) { const a = j / 6 * TAU; E().patla(N(x + sin(a) * RR * .7, y + .5, z + cos(a) * RR * .7), eo(.9, ['#ff6a7a', '#ffb03a', '#ffe95a', '#6ae88a', '#5ac8ff', '#c08aff'][j], 6, { tur: 'yildiz' })); } vur(C, F, 1.1, { itme: 1.5, agir: true, sersem: .8 }); } return t > T2 + .65; });
    for (let e = 0; e < n0; e++) { const bu = 2.45 - .42 * (n0 - 1);
      const yolu = (t, V) => { const s = t - T1, a = PI * .8 + e / n0 * TAU + s * 5.2, k = cik(s / .5), r = RR * .80 * (.55 + .45 * k), us = max(0, s - (T2 - T1)); V.a = a; V.r = r; V.y = y + .15 + k * (.45 + 1.5 * (.5 - .5 * cos(a))) + us * us * 22; V.us = us; return V; }, VV = {};
      K1('y_gok', (n, t) => { if (t < T1 + .05) { n.visible = false; return false; } n.visible = true; yolu(t, VV); n.position.set(x, VV.y, z); n.scale.set(max(.01, VV.r), 1.5, max(.01, VV.r)); n.rotation.y = VV.a - 3.6 - .18; n.material.uniforms.p.value = max(max(0, VV.us / .25), 1 - min(1, (t - T1 - .05) / .3)); return VV.us > .45; });
      K1('y_ejder', (n, t) => { if (t < T1) { n.visible = false; return false; } n.visible = true; SILAH.ejderCanlan(n, t * .8); yolu(t, VV); const u = n.userData.m.userData.u; u.uGok.value = 1; u.uPar.value = max(0, .5 - (t - T1) / .2); n.position.set(x + sin(VV.a) * VV.r, VV.y, z + cos(VV.a) * VV.r); const yk = t < T1 + .35 ? -.9 * (1 - (t - T1) / .35) : VV.us > 0 ? -1.2 * min(1, VV.us * 6) : 0; n.rotation.set(yk, VV.a + PI / 2 + .12, -.42, 'YXZ'); n.scale.setScalar(max(.01, bu * geriEs(min(1, (t - T1) / .25 + .15)) * max(0, 1 - VV.us / .75))); if (!e && t > sp && VV.us <= 0) { sp = t + .05; E().kivilcim(N(n.position.x, n.position.y, n.position.z), eo(.5, ['#ff6a7a', '#ffb03a', '#ffe95a', '#6ae88a', '#5ac8ff', '#c08aff'][Math.floor(t * 20) % 6], 2)); } return VV.us > .75; }); }
    return { sure: .75 };
  });

  Object.defineProperties(YETENEK, { bagAcik: { value: bagAcik }, bagKalkan: { value: () => bagAcik() ? bag.kalkan : 0 }, sinif: { value: { savasci: ['hamle', 'kasirga', 'atlayis'], buyucu: ['oklar', 'cicek', 'yildiz'], karma: ['hilal', 'bag', 'muhur'] } }, renk: { value: { SINIF, ELEM } } });
  palet('savasci', null); let sarili = false;
  KAYIP.sistem('yetenek', { sira: 48, guncelle(dt) { K.uT.value = (K.uT.value + dt) % 600; const O = window.OYUNCU; if (!sarili && O) { sarili = true; const v = O.vurul; O.vurul = function (o) { if (bagAcik() && bag.kalkan > 0 && bag.t > .3 && O.durum !== 'tasin' && ayakta(O)) { karsila(o); return false; } return v.call(O, o); }; } }, sifirla() { bag = null; } });
})();
