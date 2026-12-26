/* Feza'nın üç yeteneği. Sahibi: yetenek.
   YETENEK[kod](OYUNCU,{duzey}) → {sure}: hareket, ses, hedef, hasar, efekt hepsi burada. kod: hamle (ejder hamlesi) · kasirga (kılıç kasırgası) · atlayis (dağ atlayışı).
   duzey 1..3 (kılıçtaki işaret 0-2, 3-6, 7+): gözle görülür büyür. Renkler tek palettir (kA koyu, kB orta, kC açık, kD vurgu) ve son işaretin diyarından gelir.
   YETENEK.renk(diyar) → {a,b,c,d}: o diyarın ışık renkleri (kılıç ve düğme de kullanabilir). */
(function () {
  'use strict';
  const PI = Math.PI, TAU = PI * 2, sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, pow = Math.pow, rnd = Math.random, yum = MV.yum, atan2 = Math.atan2;
  const { koy, sonra, tekVur, Yap: Y } = SILAH, E = () => window.EFEKT || BOS, BOS = new Proxy({}, { get: () => () => { } });
  const PP = { x: 0, y: 0, z: 0 }, N = (x, y, z) => { PP.x = x; PP.y = y; PP.z = z; return PP; }, eo = (boy, renk, n, ek) => Object.assign({ boy, renk, n }, ek), ses = (ad, o) => { if (window.SES) SES.cal(ad, o); }, it = (px, sn) => { if (window.KAMERA && KAMERA.it) KAMERA.it(px, sn); }, yerY = (x, z) => SAVAS.yerY(x, z);
  const nota = (i, g) => { let h = 1; try { h = pow(2, MUZIK.basamak(i) / 12); } catch (e) { h = pow(2, [0, 2, 4, 7, 9][i % 5] / 12 + Math.floor(i / 5)); } ses('esya', { guc: g || .5, hiz: min(2.6, max(.5, h)), ara: .02 }); };
  const guc = kat => { const t = window.ESYA && ESYA.toplam ? ESYA.toplam() : null; return (t ? (t.guc || 10) * (t.buyuGuc || 1) : 10) * kat; }, geriEs = u => { const k = u - 1; return 1 + 2.7 * k * k * k + 1.7 * k * k; };
  const cik = u => 1 - pow(1 - min(1, max(0, u)), 3);

  /* ═════════ PALET ═════════ */
  const col = s => ({ value: new THREE.Color(s) }), R = { a: '#d8481a', b: '#ffb02a', c: '#fff2a8', d: '#ff6a3a' }, TEMEL = Object.assign({ gok: 0 }, R), K = { uT: { value: 0 }, kA: col(R.a), kB: col(R.b), kC: col(R.c), kD: col(R.d) }; R.gok = 0;
  /* renk kılıca kazınan SON işaretten gelir; işaret yokken altın */
  const PAL = {}, C1 = new THREE.Color(), C2 = new THREE.Color(), HS = {}, hx = () => '#' + C1.getHexString();
  function paletAl(ad) {
    const D = ad && window.DIYAR && DIYAR[ad]; if (!D) return TEMEL; if (PAL[ad]) return PAL[ad]; const q = PAL[ad] = { gok: D.isaret === 'tuy' ? .85 : 0 };
    C1.set(D.renk).getHSL(HS); C1.setHSL(HS.h, min(1, HS.s * 1.05), min(.62, HS.l)); q.b = hx(); C1.setHSL((HS.h + .965) % 1, min(1, HS.s * .95), HS.l * .48); q.a = hx(); C1.set(D.renk).lerp(C2.set('#ffffff'), .74); q.c = hx(); q.d = D.renk2; return q;
  }
  function palet() { const L = window.KAYIT && KAYIT.oku ? KAYIT.oku().isaret : null, q = paletAl(L && L.length ? L[L.length - 1] : null); Object.assign(R, q); K.kA.value.set(R.a); K.kB.value.set(R.b); K.kC.value.set(R.c); K.kD.value.set(R.d); return q; }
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
  const yapG = y => y.ek(Y.yaprak(.46, .15, { n: 5, egri: .9, kal: .02 }), { tur: 'seker', renk: ['#c8c8c8', '#ffffff'] });
  const ejYap = () => { const n = SILAH.ruhEjder(), m = MV.boya({ isl: .6, yum: .1, desen: EJD, u: Object.assign(U0(), { uGok: { value: 0 } }) }); m.vertexColors = true; n.userData.a.material = m; n.userData.m = m; return n; };

  /* ═════════ YÜZEYLER ═════════ */
  const kasYap = () => { const a = new THREE.InstancedMesh(izgara(22, 2, (i, j) => { const q = i * 1.9, r = 1 + (j - .5) * .22; return [sin(q) * r, (j - .5) * .24, cos(q) * r]; }), yuzey('float w=pow(u.x,.8)*smoothstep(1.,.90,u.x), y=abs(u.y-.5)*2., n=gr(vec2(u.x*12.-uT*6.,u.y*3.+vS*2.)); float d=w-y-.60*n*(1.-u.x*.6); a=smoothstep(0.,.07,d)*(1.-p)*(.45+.52*u.x); c=mix(rmp(.18+.5*u.x),vec3(1.),smoothstep(.40,.65,d)*.75); c=mix(mix(kA,INK,.55),c,smoothstep(.05,.18,d));'), 18); a.frustumCulled = false; a.renderOrder = 7; const G = new THREE.Group(); G.add(a); G.userData = { a, u: a.material.uniforms }; return G; };
  /* ejder izi: +z boyunca pullu alev yolu; q baş, p kuyruk */
  const izYap = () => ag(izgara(30, 6, (i, j) => [(j - .5) * 2 * (1 + .10 * sin(i * 14)) + .16 * sin(i * 9), .10 + .42 * sin(PI * j) * (.6 + .4 * sin(i * 21)), i]), yuzey('float x=abs(u.y-.5)*2., n=gr(vec2(u.x*11.-uT*4.,u.y*5.)); float w=sqrt(smoothstep(0.,.45,u.x-p*1.12))*(.70+.30*u.x)*smoothstep(q,q-.10,u.x)*sqrt(1.-smoothstep(.84,1.,u.x)); float d=w-x-.34*n*(.4+p)-.5*p*p*gr(vec2(u.x*5.-uT*2.,u.y*9.)); a=smoothstep(0.,.04+.10*p,d)*(1.-smoothstep(.62,1.,p)); vec2 s=vec2(u.y*7.,u.x*13.); s.x+=mod(floor(s.y),2.)*.5; vec2 f=vec2(fract(s.x)-.5,fract(s.y)); float pu=smoothstep(.50,.56,length(vec2(f.x,(f.y-.9)*.8))); c=rmp(.02+d*1.05+.16*n); c=mix(c,mix(c,kA,.55),pu*smoothstep(.1,.3,d)); c=mix(c,kC,smoothstep(.55,.70,d+.2*n)); c=mix(INK,c,smoothstep(.04,.13,d)); a*=.95;'));
  /* yer resimleri: u.x açı, u.y yarıçap; p sönme, q çizilme */
  const golgeYap = zemin('float n=gr(vec2(u.x*26.,u.y*5.-uT*.6)); c=mix(INK*1.5,rmp(.8),smoothstep(.55,.95,u.y)); a=(.42*smoothstep(.95,.25,u.y)+.34*exp(-pow((u.y-.80)/.07,2.))*(.4+.8*n))*(1.-p);');
  const dalgaYap = zemin('float g=u.x*6.2832; vec2 y=vec2(cos(g),sin(g)); float e=u.y+.05*gr(y*3.5+5.), d=(e-q*.86)/.10; float n=gr(y*6.4+vec2(9.,u.y*9.)); a=(d<0.?exp(-d*d*.35):exp(-d*d*3.))*(.30+.55*n)*(1.-p)*smoothstep(1.,.9,u.y); c=mix(rmp(.62),vec3(1.),smoothstep(-.6,.1,d)*smoothstep(.6,.1,d)*.6);');
  /* dağ atlayışı: yer çatlar. Ortada kırık levhalar, dışarı zikzak çatlaklar (q yayılma, p sönme). Kopup uçan taş ya da bitki YOK. */
  const CATLAK = `float zz(float i,float r,float k){ float a=floor(r*k); return mix(h2(vec2(i,a)),h2(vec2(i,a+1.)),fract(r*k))-.5; }
   float kol(vec2 P,float N,float t,float ic,float g0){ float r=length(P), s=(atan(P.x,P.y)/6.2832+.5)*N, i=mod(floor(s),N), bo=(.62+.38*h2(vec2(i,t)))*smoothstep(0.,1.,q*1.15); float f=abs(fract(s)-.5+zz(i+t,r,7.)*.62)*r*6.2832/N; float w=g0*(1.-r/max(bo,.01)); return r<ic?-1.:w-f; }
   vec3 lev(vec2 P){ vec2 x=P*6.2,n=floor(x); float a=9.,b=9.,id=0.; for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 g=n+vec2(float(i),float(j)); float d=length(g+vec2(h2(g),h2(g+7.3))-x); if(d<a){ b=a; a=d; id=h2(g+3.1); } else if(d<b) b=d; } return vec3(b-a,id,a); }
   float cat(vec2 P){ float r=length(P), R1=(.60+.16*sin(atan(P.x,P.y)*3.+1.))*q; float v=(.05+.20*(1.-r/max(R1,.01))-lev(P).x)*.11; return max(max(kol(P,7.,1.,.10,.021),kol(P,11.,5.,.42,.013)),r<R1?v:-1.); }`;
  const yerYap = () => { const a = zemin(`float g=u.x*6.2832; vec2 P=u.y*vec2(sin(g),cos(g)); float k=cat(P), k2=cat(P+vec2(0.,.016)), r=u.y; vec3 L=lev(P); float ic=smoothstep(.66*q,.52*q,r+.16*(L.y-.5)); float so=1.-smoothstep(0.,1.,p);
    c=L.y<.5?vec3(.13,.07,.10):vec3(1.,.93,.80); a=ic*(L.y<.5?.12+.40*(.5-L.y)*2.:.10+.34*(L.y-.5)*2.); float cu=.30*smoothstep(.30*q,0.,r); c=mix(c,vec3(.15,.08,.12),cu); a=max(a,cu);
    float ay=smoothstep(-.004,.004,k2)*.75; c=mix(c,vec3(1.,.94,.82),ay); a=max(a,ay); float ka=smoothstep(-.004,.003,k); c=mix(c,mix(vec3(.20,.10,.13),vec3(.07,.03,.08),smoothstep(0.,.022,k)),ka); a=max(a,ka*.96); a*=so;`)(); a.material.fragmentShader = a.material.fragmentShader.replace('void main()', CATLAK + '\nvoid main()'); return a; };
  const yapI = () => { const n = inst(yapG, 40, 1.8)(), c = new THREE.Color('#ffffff'); for (let i = 0; i < 40; i++) n.userData.a.setColorAt(i, c); return n; };
  const HV = { y_yaprak: yapI, y_ejder: ejYap, y_kas: kasYap, y_iz: izYap, y_golge: golgeYap, y_dalga: dalgaYap, y_yer: yerYap, y_bos: () => new THREE.Group() };
  for (const k in HV) SILAH.ornek(k, HV[k], k === 'y_ejder' ? 4 : k === 'y_dalga' ? 3 : 1); const K1 = (ad, f) => koy(ad, HV[ad], f);

  /* ═════════ VURUŞ ═════════ */
  function vur(C, bicim, kat, q) { return SAVAS.vur(Object.assign({ kaynak: C.o, takim: 'dost', bicim, guc: guc(kat), itme: .5, sersem: 0, zincir: 1, buyu: true, ozellik: null }, q)); }
  function yone(o, menzil, aci) { const g = window.GIRDI && GIRDI.yurume, y = g && g.guc > .25 ? atan2(g.x, g.z) : o.yon, h = SAVAS.hedef(o.x, o.z, y, menzil, aci || (g && g.guc > .25 ? 1.5 : 4.4)); if (h) o.yon = atan2(h.x - o.x, h.z - o.z); else o.yon = y; if (o.yetenekte) o.yetenekte.yon = o.yon; return h; }
  const YED = { hamle: 'yuvarlan', kasirga: 'vur3', atlayis: 'agir' }; function anim(o, ad, q) { const H = window.HAREKET && HAREKET.liste, v = H && (H[ad] || H['sv_' + ad]); o.anim(v ? ad : YED[ad], v ? q : Object.assign({}, q, { cabuk: 1.7 })); }
  const ayakta = o => o.durum !== 'dusuk' && o.durum !== 'sahne' && o.can > 0;
  function beklenti(C, h) { const o = C.o; if (o.silah && o.silah.parla) o.silah.parla(1); E().isima(N(o.x, o.y + (h || 1.7), o.z), eo(.8, R.b, 1, { sure: .22 })); dalga(o.x, o.z, .9, .22); }
  function dalga(x, z, r, sure) { K1('y_dalga', (n, t) => { if (t < .02) oturt(n, x, z, r * 1.15); n.material.uniforms.q.value = cik(t / sure); n.material.uniforms.p.value = min(1, t / (sure * 1.25)); return t > sure * 1.25; }); }
  const YETENEK = window.YETENEK = {};
  function tanim(kod, f) { YETENEK[kod] = (o, q) => (palet(), f)({ o: o || window.OYUNCU, lv: max(0, min(2, (q && q.duzey || 1) - 1)) }); }

  /* ═════════ SAVAŞÇI 1: EJDER HAMLESİ ═════════ */
  tanim('hamle', C => {
    const o = C.o, B = 5 + C.lv * .5; yone(o, 6.5); const yon = o.yon, s = sin(yon), c = cos(yon), x0 = o.x, z0 = o.z, y0 = o.y, p = { x: x0, z: z0, r: o.r }; let yol = 0;
    for (let i = 0; i < 20; i++) { let dur = false; p.x += s * B / 20; p.z += c * B / 20; SAVAS.it(p, o.r); const ile = (p.x - x0) * s + (p.z - z0) * c; if (ile < yol + .06) dur = true; yol = max(yol, ile); for (const v of SAVAS.varliklar) if (v.devMi && v.can > 0 && Math.hypot(v.x - p.x, v.z - p.z) < v.r + .7) dur = true; if (dur) break; }
    const hx = p.x, hz = p.z, L = max(1.6, Math.hypot(hx - x0, hz - z0)), y1 = yerY(hx, hz), bir = new Set(), F = { tur: 'cizgi', x: x0, z: z0, yon, boy: 0, en: 2.1 + C.lv * .5 }; let sp = 0, son = false;
    beklenti(C, 1.2); anim(o, 'hamle', { cabuk: 1.25 }); ses('yet_hamle', { guc: 1 }); o.koru(.5); E().toz(N(x0, y0 + .1, z0), eo(.3, undefined, 5));
    sonra(.09, () => { if (!ayakta(o)) return; it(4, .16); if (KAMERA.yaklas) KAMERA.yaklas(1.03, .22); o.tasi({ x: hx, z: hz, yay: .10, sn: .24, anim: '-' }); o.koru(.42);
      for (let e = -(C.lv > 0 ? 1 : 0); e <= (C.lv > 0 ? 1 : 0); e++) { const ana = !e, b = ana ? 1.6 + .2 * C.lv : .85 + .15 * C.lv; K1('y_ejder', (n, t) => { SILAH.ejderCanlan(n, t); const g = n.userData.m.userData.u; g.uGok.value = R.gok; const k = t / .24, u = k < 1 ? k : 1 + (k - 1) * .42, m = 1.0 + u * L - (ana ? 0 : 1.2), yan = e * (.9 + .6 * sin(min(1, k) * PI)), kal = max(0, t - .24), son = max(0, 1 - max(0, t - .46) / .22); n.position.set(x0 + s * m + c * yan, y0 + (y1 - y0) * min(1, k) + .95 + kal * kal * 11 + (ana ? .25 : 0), z0 + c * m - s * yan); n.rotation.set(-min(1, kal * 4) * .9, yon, 0, 'YXZ'); n.children[0].rotation.z = ana ? sin(min(1, k) * PI) * .25 : e * k * PI; n.scale.setScalar(max(.01, b * geriEs(min(1, .45 + t / .12)) * son)); g.uPar.value = max(0, 1 - t / .10) + (1 - son); return son <= 0; }); }
      K1('y_iz', (n, t) => { const u = n.material.uniforms, k = min(1, t / .24); n.position.set(x0 + s * .1, y0 + .02, z0 + c * .1); n.rotation.set(-Math.atan2(y1 - y0, L), yon, 0, 'YXZ'); n.scale.set(1.05 + .28 * C.lv, 1.2 + .3 * C.lv, L + .9); u.q.value = .08 + k * 1.05; u.p.value = max(0, (t - .30) / .55); F.boy = k * L + .9; if (t < .30) vur(C, F, 2, { itme: 1.2, agir: true, sersem: .5, bir });
        if (t > sp && t < .5) { sp += .035; const m = min(1, sp / .24) * L * (t > .24 ? rnd() : 1), y = (rnd() - .5) * 1.2; E().kivilcim(N(x0 + s * m + c * y, y0 + .5, z0 + c * m - s * y), eo(.42, rnd() < .5 ? R.b : R.d, 3)); }
        if (!son && t > .24) { son = true; dalga(hx, hz, 1.6 + C.lv * .5, .34); E().toz(N(hx, y1 + .1, hz), eo(.4, undefined, 7)); if (C.lv > 1) { E().patla(N(hx + s * .9, y1 + .6, hz + c * .9), eo(1.5, R.b, 12)); vur(C, { tur: 'daire', x: hx + s * .7, z: hz + c * .7, r: 2.4 }, .8, { itme: 1.6, agir: true }); it(5, .16); } } return t > .85; }); });
    return { sure: .36 };
  });

  /* ═════════ SAVAŞÇI 2: KILIÇ KASIRGASI ═════════ */
  tanim('kasirga', C => {
    const o = C.o, S = 2.2, RR = 2.3 + .4 * C.lv, F = { tur: 'daire', x: 0, z: 0, r: RR }, HZ = window.HAREKET && HAREKET.liste, kendi = !(HZ && (HZ.kasirga || HZ.sv_kasirga)); let vt = 0, st = 0, yt = 0, vn = 0; beklenti(C, 1); anim(o, 'kasirga', { cabuk: 1 }); ses('yet_kasirga', { guc: 1 });
    const canli = t => ayakta(o) && t < S; let bt = -1;
    K1('y_kas', (n, t) => { if (bt < 0 && !canli(t)) bt = t; const c = bt < 0 ? 0 : (t - bt) / .35, g = cik((t - .08) / .3) * (1 + c * .5), a = n.userData.a, m = 12 + C.lv * 3; if (t < .08) { bitir(n, 0); return false; } n.userData.u.p.value = min(1, c);
      for (let i = 0; i < m; i++) { const kat = i % 4, f = (i * .618) % 1, r = RR * [1, .86, .72, .60][kat] * g * (.94 + .12 * f + .04 * sin(t * 9 + i)); yer(n, i, o.x, o.y + .12 + kat * .26 + .14 * f + c * .5, o.z, .16 * sin(t * 4 + i * 2), t * (15 + 3 * kat + 4 * f) + i * 2.4, .16 * cos(t * 5 + i), r, 1.3, r); } bitir(n, m);
      if (kendi && bt < 0) o.yon = SAVAS.sar(o.yon + 15 * ZAMAN.dt);
      if (bt < 0) { F.x = o.x; F.z = o.z; F.r = RR * g; if (t >= vt) { vt = Math.max(vt, t - .1) + .367;/* süreye bağlı: her ekran hızında 6 vuruş */ vn++; vur(C, F, .40, { itme: vn >= 6 ? 1.6 : .18, agir: vn >= 6, sersem: .3 }); it(2, .08); }
        for (const w of SAVAS.mermiler) if (!w.bitti && w.takim === 'dusman' && !w.yay && Math.hypot(w.x - o.x, w.z - o.z) < F.r + .3) { SAVAS.geriVur(w, { bicim: { yon: atan2(w.x - o.x, w.z - o.z) }, guc: guc(.6) }); }
        if (t > yt) { yt = t + .09; const b = rnd() * TAU; E().toz(N(o.x + sin(b) * RR * .9, o.y + .08, o.z + cos(b) * RR * .9), eo(.26, undefined, 1)); if (rnd() < .4) E().kivilcim(N(o.x + sin(b + 2) * RR, o.y + .5, o.z + cos(b + 2) * RR), eo(.4, R.c, 2)); } }
      else if (!st) { st = 1; dalga(o.x, o.z, RR * 1.35, .4); E().yaprak(N(o.x, o.y + .7, o.z), eo(1.6, undefined, 12)); } return c >= 1; });
    const yn = K1('y_yaprak', (n, t) => { const c = bt < 0 ? 0 : (t - bt) / .5, m = 26 + C.lv * 7, g = cik(t / .45); for (let i = 0; i < m; i++) { const f = (i * .618) % 1, a = t * (8 + 5 * f) + i * 2.4, r = RR * (.55 + .55 * f) * g * (1 + c * .8), h = .15 + ((f * 3 + t * .9) % 1) * 1.05 + c * 1.2; yer(n, i, o.x + sin(a) * r, o.y + h, o.z + cos(a) * r, 1.1 + sin(t * 6 + i), a + PI / 2, t * 7 + i, (1.15 + .75 * ((i * .37) % 1)) * g * (1 - min(1, c))); } bitir(n, m); return c >= 1; });
    const YR = R.b !== TEMEL.b ? [R.b, R.c, R.d, R.a, '#ffe06a'] : ['#6cc24a', '#ffb02a', '#a8dc5a', '#ff7a3a', '#ffe06a'], cl = new THREE.Color(); for (let i = 0; i < 40; i++) yn.userData.a.setColorAt(i, cl.set(YR[i % YR.length])); yn.userData.a.instanceColor.needsUpdate = true;
    return { sure: S };
  });

  /* ═════════ SAVAŞÇI 3: DAĞ ATLAYIŞI ═════════ */
  tanim('atlayis', C => {
    const o = C.o, RR = 4.5 + .4 * C.lv, h = yone(o, 6, 5), yon = o.yon, s = sin(yon), c = cos(yon), p = { x: o.x, z: o.z, r: o.r }, git = h ? max(0, Math.min(4.5, Math.hypot(h.x - o.x, h.z - o.z) - h.r - .7)) : 2; for (let i = 0; i < 12; i++) { p.x += s * git / 12; p.z += c * git / 12; SAVAS.it(p, o.r); }
    const x = p.x, z = p.z, UC = .62; beklenti(C, .8); anim(o, 'atlayis', { cabuk: 1.4 }); ses('yet_atlayis', { guc: 1 }); o.koru(1.1); E().toz(N(o.x, o.y + .1, o.z), eo(.45, undefined, 9));
    sonra(.10, () => { if (!ayakta(o)) return; 
      K1('y_golge', (n, t) => { if (t < .02) oturt(n, x, z, 1); const k = t / UC; n.scale.setScalar(.5 + 2.1 * k * k); n.scale.y = 1; n.rotation.y = t * 2; return k >= 1; });
      o.tasi({ x, z, yay: 3.1, sn: UC, anim: '-', bitince: () => { const y = yerY(x, z); o.koru(.5); ses('yet_atlayis_vur', { guc: 1 }); it(9, .38); if (KAMERA.yaklas) KAMERA.yaklas(1.06, .4);
        ses('vurAgir', { guc: .9, hiz: .6 }); E().isima(N(x, y + .3, z), eo(2.2, '#fff6e6', 1, { sure: .12 })); dalga(x, z, RR * 1.1, .30);
        K1('y_yer', (n, t) => { if (t < .02) oturt(n, x, z, RR * 1.02); n.material.uniforms.q.value = cik(t / .20); n.material.uniforms.p.value = max(0, (t - 1.0) / .7); return t > 1.7; });
        for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + rnd() * .5; E().toz(N(x + sin(a) * .8, y + .15, z + cos(a) * .8), eo(.55 + .4 * rnd(), '#dcc3a4', 1, { yon: [sin(a), -cos(a) * .7] })); }
        const bir = new Set(); let r = 1;
        /* yer çatlar (ebeveyn isteği, 26 Aralık 2026): altın ışık yok; kopup uçan yaprak, sap, taş da yok. Toz dalgası çatlakla birlikte dışarı yürür */
        let toz = 0; K1('y_bos', (n, t) => { if (t < .30) { r = cik(t / .26) * RR; vur(C, { tur: 'daire', x, z, r }, 1.9, { itme: 1, agir: true, sersem: 1.1, bir }); }
          if (t > toz && t < .36) { toz += .04; for (let j = 0; j < 4; j++) { const a = rnd() * TAU, d = .8 + cik(t / .30) * (RR - .6); E().toz(N(x + sin(a) * d, y + .12, z + cos(a) * d), eo(.40 + .22 * rnd(), j % 2 ? '#e9d8c0' : '#cdb193', 1)); } } return t > .4; });
        if (C.lv > 0) sonra(.42, () => { dalga(x, z, RR * 1.3, .5); vur(C, { tur: 'daire', x, z, r: RR * 1.2 }, .5 * C.lv, { itme: 1.2, agir: true }); it(4, .15); ses('vurAgir', { guc: .8, hiz: .75 }); }); } }); });
    return { sure: UC + .32 };
  });

  Object.defineProperties(YETENEK, { sinif: { value: { savasci: ['hamle', 'kasirga', 'atlayis'] } }, renk: { value: paletAl } });
  KAYIP.sistem('yetenek', { sira: 48, guncelle(dt) { K.uT.value = (K.uT.value + dt) % 600; } });
})();
