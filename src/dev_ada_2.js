/* ADAKABUK'un karşılaşması: "Dalgadan kaç, çanları çal". Beden dev_ada.js (window.ADA). Sahibi: s_ada.
   Akış (üç evrede aynı fikir büyür): şapırtı/baloncuk → DALGA (yüksek taşa çık) → yorulur, kabuğunun kıyısı suya iner → altın halkaya koş, Feza kendiliğinden sıçrar → altın izden yürü → ÇANA VUR.
     1: sol çan, dört taş · 2: çift dalga (altındaki taş batar, başka taşa geç), sağ çan · 3: su yükselir, taş ikiye iner; Bilbo ipi tutar, kabuğun önünden dolanıp (yolda iki baloncuk) tepedeki büyük çan, üç vuruş
   Lokma yalnız çana vurunca eksilir (evre.sayili); hiçbir şey yapmayan ilerleyemez. Çana vurulan sayı evre içinde kaybolmaz.
   Feza sırttayken: yerini bu dosya yazar (V.ust, V.yolS: altın iz boyunca yol), kılıç ve düğmeler her zamanki gibi oyuncu.js'indir. */
(function () {
  'use strict';
  if (!window.DEV) return;
  const PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, hyp = Math.hypot, kis = MV.kis, yum = MV.yum, P = { x: 0, y: 0, z: 0 }, v3 = new THREE.Vector3(), v4 = new THREE.Vector3();
  const kar = (a, b, t) => a + (b - a) * t, yaklas = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt)), ara = (p, a, b) => kis((p - a) / (b - a), 0, 1);
  const ses = (ad, o) => SAVAS.ses(ad, o), nok = (x, y, z) => { P.x = x; P.y = y; P.z = z; return P; }, ef = (ad, x, y, z, o) => { if (window.EFEKT && EFEKT[ad]) EFEKT[ad](nok(x, y, z), o); };
  const nota = (i, g) => { if (window.SES && SES.nota) SES.nota(i, { guc: g || 1 }); };
  const BZ = -12.6, TAS = [[-5.3, -1.3], [5.3, -1.3], [-2.7, 3.2], [2.7, 3.2]], TASY = 1.25, CANN = [5, 5, 3], EZGI = [[0, 2, 4, 5, 7], [2, 4, 5, 7, 9], [7, 9, 12]];
  /* kabuk üstündeki altın iz (bedenin kendi ölçüsünde x,z) ve sonundaki çan */
  const YOL = [
    { can: 3, poz: 'yatR', N: [[-5.75, .6], [-5.1, .62], [-4.5, .55], [-4.3, .1], [-4.3, -.6]] },
    { can: 2, poz: 'yat', N: [[5.75, .6], [5.1, .62], [4.5, .55], [4.3, .1], [4.3, -.6]] },
    { can: 4, poz: 'sersem', N: [[5.75, .7], [4.8, .9], [3.5, 1.6], [2.6, 2.6], [2.0, 3.5], [1.05, 4.3], [0, 4.3], [0, 3.45]] }];
  const PR = [[0, 4.75], [1.5, 4.66], [2.9, 4.28], [4.05, 3.5], [4.8, 2.6], [5.25, 1.9], [5.75, 1.5], [6.2, 1.2]];
  function kabukY(x, z) { const r = hyp(x, z / .93); for (let i = 1; i < PR.length; i++) if (r <= PR[i][0]) return kar(PR[i - 1][1], PR[i][1], (r - PR[i - 1][0]) / (PR[i][0] - PR[i - 1][0])); return 1.2; }
  let V = null, tanim;
  /* emek: uğraşan (yürüyen ya da vuran) çocuk bir evrede uzun kalırsa yardım 0..1 usulca büyür; hiçbir şey yapmayana büyümez */
  const EMEK = { s: 0, b: 9, k: 0, e: 0 };
  function emekAdim(d, dt) {
    if (!/^(gez|uyari|saldiri|acik|zayif)$/.test(d.durum)) return; if (EMEK.e !== d.evre) { EMEK.s = EMEK.e && EMEK.s > 42 ? 14 : 0; EMEK.e = d.evre; }
    const g = window.GIRDI && GIRDI.yurume; EMEK.b = g && g.guc > .25 || OYUNCU.vurus ? 0 : EMEK.b + dt; if (EMEK.b < 2.5) EMEK.s += dt; if (window.ZORLUK && ZORLUK.yardim && !ZORLUK.yardim()) EMEK.s = 0; EMEK.k = kis((EMEK.s - 24) / 18, 0, 1);
  }
  const emekSil = () => { EMEK.s = EMEK.k = EMEK.e = 0; EMEK.b = 9; };

  /* ================= görünüşler ================= */
  const KOPUK = `float hs(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*4375.85); } float gr(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y); }
    float ag(vec2 q){ vec2 n=floor(q),f=fract(q); float a=9.,b=9.; for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 g=vec2(float(i),float(j)),o=vec2(hs(n+g),hs(n+g+17.))*.7+.15; float d=length(g+o-f); if(d<a){ b=a; a=d; } else if(d<b) b=d; } return b-a; }`;
  /* deniz: alanın içinde sığ ve duru, dışında derin. Taşların ve kabuğun çevresinde köpük; dalgadan önce geri çekilir; en sonda altın ses halkası düzler */
  function denizKur() {
    const u = { uZ: { value: 0 }, uA: { value: 0 }, uDuz: { value: 0 }, uHalka: { value: -1 }, uCek: { value: 0 }, uM: { value: new THREE.Vector3() }, uT: { value: [0, 1, 2, 3].map(() => new THREE.Vector3()) }, uB: { value: new THREE.Vector3() }, uH: { value: new THREE.Vector2() } };
    const g = new THREE.PlaneGeometry(56, 46, 56, 46); g.rotateX(-PI / 2);
    const m = new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false,
      vertexShader: 'uniform float uZ,uDuz; varying vec3 w; void main(){ vec4 p=modelMatrix*vec4(position,1.); p.y+=(sin(p.x*.9+uZ*1.6)+sin(p.z*1.1-uZ*1.2))*.045*(1.-uDuz); w=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }',
      fragmentShader: KOPUK + `uniform float uZ,uA,uDuz,uHalka,uCek; uniform vec3 uM,uB; uniform vec3 uT[4]; uniform vec2 uH; varying vec3 w;
      void main(){ vec2 q=w.xz-uM.xz; float r=length(q), dis=smoothstep(7.9,9.6,r), guney=smoothstep(8.,13.,q.y); vec2 k=w.xz; k.y+=uCek*1.6;
        vec3 sig=vec3(.13,.62,.62), der=vec3(.012,.21,.40), c=mix(sig,der,dis*smoothstep(8.,20.,r)*.8+dis*.2);
        float a1=ag(k*.62+vec2(uZ*.10,uZ*.16)), a2=ag(k*1.25-vec2(uZ*.16,0.)); float cizgi=(1.-smoothstep(.03,.13,a1))*.5+(1.-smoothstep(.02,.10,a2))*.22; cizgi*=(1.-uDuz*.8);
        c=mix(c,vec3(.45,.92,.88),cizgi*.75); float al=mix(.34+cizgi*.35,.95,dis);
        c+=vec3(1.,.62,.32)*.10*smoothstep(.55,.9,gr(k*.35+uZ*.1));                                             // gün batımı yansıması
        float kp=0.; for(int i=0;i<4;i++) if(uT[i].z>.02){ float e=length(w.xz-uT[i].xy)-1.42; e+=gr(w.xz*3.+uZ)*.18; kp=max(kp,(1.-smoothstep(.0,.16,abs(e-.05)))*uT[i].z); float h=fract(uZ*.45+float(i)*.3); kp=max(kp,(1.-smoothstep(.0,.07,abs(e-h*.9)))*(1.-h)*.6*uT[i].z); }
        float eb=length((w.xz-uB.xy)*vec2(1.,1.06))-6.25+gr(w.xz*2.+uZ*.7)*.3; kp=max(kp,(1.-smoothstep(.0,.22,abs(eb)))*.9*uB.z);
        if(uCek>.01){ float s=fract(q.y*.24+uZ*1.1); kp=max(kp,smoothstep(.86,.97,s)*uCek*.5*(gr(w.xz*vec2(.8,3.))>.45?1.:0.)*(1.-dis)); }
        c=mix(c,vec3(.93,1.,.98),kp); al=max(al,kp*.95);
        if(uHalka>0.){ float e=length(w.xz-uH)-uHalka; float b=exp(-e*e*1.6), i2=1.-smoothstep(-6.,0.,e); c=mix(c,vec3(1.,.80,.30),b*.95+i2*.0); c=mix(c,c*1.15+vec3(.06,.05,.0),step(e,0.)*.5); al=max(al,b); }
        al*=1.-guney*.85; vec2 kn=abs(w.xz-uM.xz-vec2(0.,-8.)); al*=(1.-smoothstep(22.,27.,kn.x))*(1.-smoothstep(18.,22.5,kn.y)); gl_FragColor=vec4(c,al*uA); if(gl_FragColor.a<.004) discard;
      #include <colorspace_fragment>
      }` });
    const o = new THREE.Mesh(g, m); o.renderOrder = -1; o.frustumCulled = false; o.name = 'adaDeniz'; o.onBeforeRender = () => { u.uZ.value = ZAMAN.t % 600; }; return { o, u };
  }
  /* dalga duvarı: yuvarlak, köpüklü, neşeli; yüksek taşların önünde alçalır (Feza hep görünür) */
  function dalgaKur() {
    const PRF = [[0, -1.7], [.42, -1.25], [.95, -.8], [1.42, -.35], [1.70, .10], [1.70, .50], [1.46, .74], [1.24, .62], [1.18, .38], [.9, .20], [.5, .30], [.18, .62], [0, 1.15]].map(p => new THREE.Vector2(p[1], p[0])), c = new THREE.SplineCurve(PRF), NX = MV.pc ? 110 : 70, NV = 22, EN = 23, A = [], I = [];
    for (let i = 0; i <= NX; i++) for (let j = 0; j <= NV; j++) { const q = c.getPoint(j / NV); A.push((i / NX - .5) * EN, q.y, q.x); }
    for (let i = 0; i < NX; i++) for (let j = 0; j < NV; j++) { const a = i * (NV + 1) + j, b = a + NV + 1; I.push(a, a + 1, b, b, a + 1, b + 1); }
    const g = new THREE.BufferGeometry(), UV = []; for (let i = 0; i <= NX; i++) for (let j = 0; j <= NV; j++) UV.push(i / NX, j / NV); g.setAttribute('position', new THREE.Float32BufferAttribute(A, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(UV, 2)); g.setIndex(I);
    const u = { uZ: { value: 0 }, uK: { value: 0 }, uT: { value: [0, 1, 2, 3].map(() => new THREE.Vector3()) } };
    const m = new THREE.ShaderMaterial({ uniforms: u, side: THREE.DoubleSide,
      vertexShader: `uniform float uZ,uK; uniform vec3 uT[4]; varying vec2 vU; varying float vH,vX; varying vec3 vP; void main(){ vec4 p=modelMatrix*vec4(position,1.); float k=uK*(.90+.10*sin(position.x*1.3+uZ*2.)+.05*sin(position.x*2.9-uZ*3.)); k*=smoothstep(11.5,8.2,abs(position.x));
        for(int i=0;i<4;i++){ vec2 d=vec2(p.x-uT[i].x,(modelMatrix[3].z-uT[i].y)*.8); k*=1.-.62*uT[i].z*exp(-dot(d,d)*.42); } float y=position.y*k, z=position.z*(.5+.5*k); p.y=modelMatrix[3].y+y-.12*(1.-k); p.z=modelMatrix[3].z+z+sin(position.x*.5+uZ*.8)*.35; vU=uv; vH=position.y/1.7; vX=position.x; vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,
      fragmentShader: KOPUK + `varying vec2 vU; varying float vH,vX; varying vec3 vP; uniform float uZ,uK; void main(){ if(uK<.02) discard; float s=vU.y; vec3 c=mix(vec3(.02,.27,.46),vec3(.06,.62,.66),smoothstep(.05,.85,vH)); vec3 n=normalize(cross(dFdx(vP),dFdy(vP))); if(n.y<0.) n=-n; float l=dot(n,normalize(vec3(-.35,.75,.55))); c*=mix(.72,1.18,smoothstep(.1,.5,l));
        float se=sin(vX*2.1+s*13.+gr(vec2(vX*.7,s*4.))*4.-uZ*3.); c=mix(c,vec3(.36,.92,.86),smoothstep(.62,.86,se)*.55*step(.12,s)); c=mix(c,vec3(1.,.70,.45),smoothstep(.75,.95,gr(vec2(vX*.9+uZ*.5,s*6.)))*.30);
        float kp=smoothstep(.40,.47,s+gr(vec2(vX*2.4,uZ*1.4))*.11-.05)*(1.-smoothstep(.62,.70,s+gr(vec2(vX*2.,uZ))*.10-.05)); kp=max(kp,smoothstep(.86,.93,s+gr(vec2(vX*2.6,uZ*2.))*.12-.04)); kp=max(kp,1.-smoothstep(.03,.09,s+gr(vec2(vX*2.,uZ))*.05)); c=mix(c,vec3(.94,1.,.99),kp); c=mix(c,vec3(.70,.90,.96),kp*smoothstep(.45,.6,gr(vec2(vX*3.,s*20.)))*.5);
        vec2 q=vec2(vX*2.6,s*16.-uZ*.6), qi=floor(q); float b=length(fract(q)-.5); c=mix(c,vec3(1.),(1.-smoothstep(.10,.17,b))*step(.86,hs(qi))*(1.-kp)*.9); gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
      }` });
    const o = new THREE.Mesh(g, m), G = new THREE.Group(); o.frustumCulled = false; o.name = 'adaDalga'; o.onBeforeRender = () => { u.uZ.value = ZAMAN.t % 600; }; G.add(o);
    /* dalganın sırtında üç yüzen ördek */
    const S = window.SEKIL, D = []; if (S) [[-6.2, 1], [.6, .8], [6.6, 1.1]].forEach(([x, b], i) => { const k = S.ag([{ g: S.top(.42, { y: .72, z: 1.2 }), renk: ['#f0a818', '#ffe04a'], tur: 'parlak', konum: [0, .22, 0] }, { g: S.top(.27), renk: ['#ffc928', '#fff07a'], tur: 'parlak', konum: [0, .68, .28] }, { g: S.top(.13, { y: .5, z: 1.3 }), renk: '#ff7a3a', tur: 'parlak', konum: [0, .62, .56] }, { g: S.koni(.16, .3), renk: '#ffd23a', tur: 'parlak', konum: [0, .30, -.46], donme: [-.9, 0, 0] }, ...[1, -1].map(s => ({ g: S.top(.055, { seg: 8 }), renk: '#2b1540', tur: 'duz', konum: [s * .13, .76, .49], cizgi: 0 })), { g: S.top(.10, { seg: 8, y: .5 }), renk: ['#ff5f8f', '#ff9ab8'][i % 2], tur: 'boya', konum: [0, .96, .22] }], { kalin: 2.4 }); k.scale.setScalar(b); G.add(k); D.push({ k, x, f: i * 2.1 }); });
    G.visible = false; return { G, o, u, D };
  }
  function tasKur() { // yüksek taş: sedef kaya, üstü düz ve açık renk, kenarında midye ve deniz yıldızı
    const S = window.SEKIL, G = new THREE.Group(); let a;
    if (S) a = S.ag([{ g: S.tombul([[1.72, -.6], [1.62, .12], [1.42, .55], [1.36, .95], [1.44, 1.10], [1.36, 1.25], [0, 1.25]], 22, { keskin: 1 }), renk: ['#6f8fa0', '#8fa9ab', '#7fa6ab', '#86b4b4'], tur: 'tas' }, { g: S.tombul([[1.12, 0], [1.10, .05], [0, .06]], 22, { keskin: 1 }), konum: [0, 1.22, 0], renk: '#5b95a0', tur: 'boya', cizgi: .5 }, ...[0, 1, 2, 3, 4].map(i => ({ g: S.top(1, { seg: 9 }), konum: [sin(i * 1.2566) * .34, 1.29, cos(i * 1.2566) * .34], donme: [0, i * 1.2566, 0], olcek: [.17, .05, .40], renk: ['#ff9a7a', '#ffc6a0'], tur: 'boya', cizgi: .6 })), { g: S.halka(1.40, .085, { seg: 26, kes: 6 }), konum: [0, 1.17, 0], donme: [PI / 2, 0, 0], renk: '#e7a98f', tur: 'parlak', cizgi: .6 }, ...[0, 1.3, 2.2, 3.6, 5].map((q, i) => ({ g: S.top(.20 + .06 * (i % 3), { seg: 9, y: .75 }), konum: [sin(q) * 1.52, .35 + .12 * (i % 2), cos(q) * 1.52], renk: i % 2 ? ['#ff8a8a', '#ffc0b0'] : ['#8f6ad0', '#d0b0ff'], tur: 'parlak', cizgi: .8 }))], { kalin: 3 });
    else { a = new THREE.Mesh(new THREE.CylinderGeometry(1.36, 1.6, 1.8, 20), MV.boya({ renk: '#e6d3c0' })); a.position.y = .35; }
    G.add(a); return G;
  }
  /* altın parıltı: taşın üstündeki halka, zıplayan ok ve kabuktaki iz taşları aynı boyayı kullanır */
  function altinMalz(yatik) { return new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { a: { value: 0 }, t: { value: 0 } }, vertexShader: 'varying vec2 q; void main(){ q=uv; vec4 p=vec4(position,1.);\n#ifdef USE_INSTANCING\np=instanceMatrix*p;\n#endif\ngl_Position=projectionMatrix*modelViewMatrix*p; }', fragmentShader: `varying vec2 q; uniform float a,t; void main(){ vec2 p=q*2.-1.; float r=length(p); ${yatik ? 'float k=exp(-pow((r-.80)/.10,2.))+.42*(1.-smoothstep(.2,.8,r))*(.6+.4*sin(t*5.)); k+=.5*exp(-pow((r-fract(t*.9)*.8)/.08,2.)); vec3 c=mix(vec3(1.,.62,.08),vec3(1.,.93,.55),smoothstep(.5,1.,k));' : 'float k=1.; vec3 c=mix(vec3(1.,.55,.05),vec3(1.,.9,.35),q.y);'} gl_FragColor=vec4(c,min(1.,k)*a); if(gl_FragColor.a<.01) discard;\n#include <colorspace_fragment>\n}` }); }
  function okGeo() { const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(.52, .56); s.lineTo(.22, .56); s.lineTo(.22, 1.05); s.lineTo(-.22, 1.05); s.lineTo(-.22, .56); s.lineTo(-.52, .56); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: .2, bevelEnabled: true, bevelSize: .08, bevelThickness: .07, bevelSegments: 3 }); g.translate(0, 0, -.1); return g; }
  function okKur(g) { const a = new THREE.Mesh(g, MV.boya({ renk: '#ffc21a', isl: .9 })), G = new THREE.Group(); G.add(a); try { MV.konturEkle(a, 4); } catch (e) { } G.rotation.x = -.5; return G; }
  function balonKur() {
    const u = { uZ: { value: 0 } }, m = new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, vertexShader: 'varying vec3 n,p; void main(){ n=normalize(normalMatrix*normal); vec4 q=modelViewMatrix*vec4(position,1.); p=q.xyz; gl_Position=projectionMatrix*q; }',
      fragmentShader: 'varying vec3 n,p; uniform float uZ; void main(){ float k=1.-abs(dot(normalize(n),normalize(-p))); vec3 g=.55+.45*cos(vec3(0.,2.1,4.2)+k*7.+n.x*2.5+uZ*1.5); vec3 c=mix(vec3(.55,.92,1.),g,.55); float a=.16+.80*smoothstep(.35,.95,k); float h=smoothstep(.93,.97,dot(normalize(n),normalize(vec3(-.45,.62,.64))))+smoothstep(.985,.993,dot(normalize(n),normalize(vec3(.5,-.4,.76)))); c=mix(c,vec3(1.),min(1.,h)); a=max(a,min(1.,h)*.95); gl_FragColor=vec4(c,a);\n#include <colorspace_fragment>\n}' }), g = new THREE.SphereGeometry(.72, 26, 18);
    const L = []; for (let i = 0; i < 5; i++) { const o = new THREE.Mesh(g, m); o.visible = false; o.renderOrder = 5; o.frustumCulled = false; o.onBeforeRender = () => { u.uZ.value = ZAMAN.t % 600; }; L.push(balon(o)); } return L;
  }

  /* ================= vurulabilen parçalar ================= */
  function varlik(ad, r, vurul) { return { ad, tur: ad, takim: 'dusman', x: 0, y: 0, z: 0, r, boy: 2, can: 99, canMax: 99, agir: 1, sabit: true, cubuksuz: true, gecilir: true, devMi: true, ses: 'vurYumusak', renkVur: '#ffd23a', dokunulmaz: true, durum: 'acik', parla() { }, vurul(o) { this.can = 99; const d = DEV.simdi; if (!d || o.yoldas || ZAMAN.t - (this.son || -9) < .24) return false; this.son = ZAMAN.t; return vurul(d, o, this); } }; }
  /* baloncuk: yavaşça Feza'ya süzülür (ya da kabuktaki yolu kapatır); kılıç değince pat */
  function balon(o) { const b = varlik('baloncuk', .72, () => { pat(b, 1); return true; }); b.o = o; b.acik = false; b.durum = 'gez'; return b; }
  function balonAc(b, x, y, z, yolS) { b.acik = true; b.t = 0; b.x = x; b.y = y - .9; b.z = z; b.oy = y; b.yolS = yolS; b.dokunulmaz = false; b.can = 99; b.a = Math.atan2(OYUNCU.x - x, OYUNCU.z - z); b.o.visible = true; b.o.scale.setScalar(.01); SAVAS.ekle(b); }
  function pat(b, iyi) { if (!b.acik) return; b.acik = false; b.o.visible = false; b.dokunulmaz = true; SAVAS.cikar(b); ef('patla', b.x, b.oy, b.z, { tur: 'su', boy: .8, n: 9 }); ef('halka', b.x, b.oy, b.z, { boy: 1.1, renk: '#c8f6ff', sure: .3 }); ses('baloncuk', { guc: .9 }); ses('puf', { guc: .5, hiz: 1.6 }); if (iyi) nota(4 + (V.patN++ % 4), .5); }
  function balonAdim(d, dt) {
    for (let i = 0; i < V.balon.length; i++) {
      const b = V.balon[i]; if (!b.acik) continue; b.t += dt; const s = min(1, b.t / .5), q = 1 + .06 * sin(b.t * 7 + i);
      if (b.yolS !== undefined) { yolNok(d, b.yolS, v4); b.x = v4.x + sin(b.t * 2 + i) * .15; b.z = v4.z; b.oy = v4.y + .95 + sin(b.t * 2.6) * .12; b.y = v4.y; }
      else { const u = hyp(OYUNCU.x - b.x, OYUNCU.z - b.z), e = SAVAS.sar(Math.atan2(OYUNCU.x - b.x, OYUNCU.z - b.z) - b.a); b.a += kis(e, -.9 * dt, .9 * dt); const h = (d.yardimDuzey ? 1.5 : 2) * s; b.x += sin(b.a) * h * dt + cos(b.t * 3 + i) * .4 * dt; b.z += cos(b.a) * h * dt; b.y = V.y0; b.oy = yaklas(b.oy, V.y0 + .95 + sin(b.t * 2.6 + i) * .15, 2, dt);
        if (u < .72 + .35 && !V.ust && b.t > .5 && OYUNCU.durum !== 'dusuk' && V.tasH < .9) { OYUNCU.vurul({ guc: 1, yon: b.a, itme: 1, kaynak: d }); pat(b); continue; } if (b.t > 7.5 || d.durum === 'zayif') { pat(b); continue; } }
      b.o.position.set(b.x, b.oy, b.z); b.o.scale.set(s * q, s * (2 - q), s * q);
    }
  }
  /* çan: her vuruş bir nota, sis zerresi; sayı dolunca mahalle ışıklanır */
  function canVur(d) {
    if (!V.ust || d.durum !== 'zayif') return false; const e = d.evre - 1, i = YOL[e].can, n = V.can, q = d.h.nokta('can' + i), x = q.x, y = q.y, z = q.z; V.vurN++; const k = V.vurN / n;
    d.h.cal(i, 1.1, x - OYUNCU.x, z - OYUNCU.z).can(i, { sis: .45 * (1 - k), isik: .25 + k * .5 }); ses('can' + (e === 2 ? 3 : e + 1), { guc: 1, sabit: true, hiz: 1 + .06 * V.vurN }); nota(EZGI[e][min(EZGI[e].length - 1, V.vurN - 1)], 1.2);
    ef('halka', x, y, z, { boy: e === 2 ? 4.5 : 2.4, renk: '#ffe27a', sure: .55 }); ef('sisCoz', x, y + .8, z, { boy: .5 }); if (e === 2) { d.sarsinti(4); V.halka2 = .01; }
    V.gulT = .5; d.basardi(); d.can = d.canMax * pay(d); d.t = min(d.t, max(0, d.zayifSn - 3.5));
    if (V.vurN >= n) { d.h.can(i, { sis: 0, isik: 1 }); V.canlar[i] = 1; nota(EZGI[e][0] + 7, 1.2); ses('isik', { guc: .8 }); V.bitenEvre = d.evre; d.evreBitir(); }
    return true;
  }
  const pay = d => kis(1 - (d.evre - 1 + (V.bitenEvre >= d.evre ? 1 : V.vurN / V.can)) / 3, 0, 1);
  /* yüzgece vurunca gıdıklanır: kıkırdar, sis zerresi uçar; dört kez gıdıklanınca doğrudan dalgaya geçer */
  function gidik(d, o, v) { V.gidN++; V.gulT = .7; V.gidT = .5; ses(V.gidN % 2 ? 'gulme' : 's_ada', { guc: .7, hiz: 1.1 }); ef('sisCoz', v.x, V.y0 + 1, v.z, { boy: .8 }); ef('tink', v.x, V.y0 + 1.2, v.z, { boy: .7, renk: '#d9b8ff' }); if (V.gidN % 4 === 0 && !/dalga|ikinci/.test(d.s && d.s.ad)) V.adim = 1; return true; }

  /* ================= kabuk yolu ================= */
  function yerel(d, x, z, out) { d.h.nokta('meydan'); return out.set(x, kabukY(x, z) + .32 - 1.1, z).applyMatrix4(d.h.parca.govde.matrixWorld); }
  function yolYaz(d) { const N = YOL[d.evre - 1].N; let L = 0; for (let i = 0; i < N.length; i++) { yerel(d, N[i][0], N[i][1], V.N[i]); if (i) L += V.N[i].distanceTo(V.N[i - 1]); V.L[i] = L; } V.nN = N.length; V.boyL = L; }
  function yolNok(d, s, out) { let i = 1; while (i < V.nN - 1 && V.L[i] < s) i++; return out.copy(V.N[i - 1]).lerp(V.N[i], kis((s - V.L[i - 1]) / (V.L[i] - V.L[i - 1] || 1), 0, 1)); }
  /* kısa sıçrayış: başka hiçbir şeye bağlı değil, hedef yürüyebilir (f her karede hedefi verir) */
  function sicra(d, sn, yay, hedef, bitince) { OYUNCU.kilitle(true); V.sic = { t: 0, sn, yay, x: OYUNCU.x, y: OYUNCU.y, z: OYUNCU.z, hedef, bitince }; OYUNCU.anim('yuvarlan', { cabuk: .56 / sn }); ses('zipla', { guc: .9 }); }
  /* uzun uğraşan, kabukta en son vardığı yerin biraz gerisinden sürdürür */
  function cik(d) { const s0 = max(.15, EMEK.k >= .4 && V.enE === d.evre ? min(V.enS * .75, V.boyL - 1) : .15); V.ust = true; V.yolS = 0; V.bekleT = 0; sicra(d, .55, 1.5, o => yolNok(d, s0, o), () => { V.yolS = s0; OYUNCU.kilitle(false); ses('vurAhsap', { guc: .5 }); d.ezik = .3; if (d.evre === 3) [.40, .66].forEach((k, i) => { if (V.boyL * k < s0 + 1.2) return; yolNok(d, V.boyL * k, v4); balonAc(V.balon[i], v4.x, v4.y + .95, v4.z, V.boyL * k); }); }); }
  /* kayarak iner: su kaydırağı gibi */
  function in_(d, sn) { if (!V.ust) return; const m = d.alan, x = kis(OYUNCU.x, m.x - 4, m.x + 4), z = m.z - 1.2; V.balon.forEach(b => { if (b.yolS !== undefined) pat(b); }); sicra(d, sn || .8, 1.8, o => o.set(x, V.y0, z), () => { V.ust = false; OYUNCU.kilitle(d.durum === 'gelis'); OYUNCU.y = V.y0; suSicra(x, z, 1.2); ses('su', { guc: 1 }); }); }
  function suSicra(x, z, b) { ef('patla', x, V.y0 + .4, z, { tur: 'su', boy: b, n: 12 }); ef('halka', x, V.y0 + V.suY + .1, z, { boy: b * 1.6, yatik: true, renk: '#e8fffb' }); }

  function fezaYaz(d, dt) { // oyuncu.js Feza'yı yere yazdıktan SONRA çalışır: taşın ve kabuğun üstündeki yerini koyar
    const O = OYUNCU, g = O.k && O.k.grup; let y = null, hav = O.durum === 'yetenek' ? O.havada || 0 : 0;
    if (V.sic) { const s = V.sic; s.t += dt; const p = min(1, s.t / s.sn); s.hedef(v3); O.x = kar(s.x, v3.x, p); O.z = kar(s.z, v3.z, p); y = kar(s.y, v3.y, p) + 4 * s.yay * p * (1 - p); if (hyp(v3.x - s.x, v3.z - s.z) > .3) O.yon = Math.atan2(v3.x - s.x, v3.z - s.z); O.vx = O.vz = 0; if (p >= 1) { V.sic = null; V.uz = v3.y; s.bitince(); } }
    else if (V.ust) {
      const Y = GIRDI.yurume, gc = O.durum === 'serbest' && !O.vurus ? kis(Y && Y.guc || 0, 0, 1) : 0; yolNok(d, V.yolS + .25, v4); yolNok(d, V.yolS, v3); let tx = v4.x - v3.x, tz = v4.z - v3.z; const l = hyp(tx, tz) || 1; tx /= l; tz /= l; let ds = 0;
      if (gc > .1) { const u = hyp(Y.x, Y.z) || 1, k = (Y.x * tx + Y.z * tz) / u; ds = (k < -.55 && EMEK.k < .4 ? k : max(.55, abs(k))) * gc * 4.4 * (1 + .4 * EMEK.k) * dt; }   // çocuk tam yönü tutturmasın: geri çekmedikçe ileri gider
      let son = V.boyL; V.kapali = false; for (let i = 0; i < 2; i++) { const b = V.balon[i]; if (b.acik && b.yolS !== undefined) { if (son > b.yolS - 1.15) { son = b.yolS - 1.15; if (V.yolS > son - .3) V.kapali = b; } } }
      const e = kis(V.yolS + ds, .1, max(.1, son)); ds = e - V.yolS; V.yolS = e; if (V.enE !== d.evre) { V.enE = d.evre; V.enS = 0; } V.enS = max(V.enS, e); yolNok(d, e, v3); O.x = v3.x; O.z = v3.z; y = v3.y; const h = ds / max(dt, .001); O.vx = tx * h; O.vz = tz * h; O.hiz = abs(h);
      if (abs(h) > .3) O.yon += SAVAS.sar(Math.atan2(tx * h, tz * h) - O.yon) * min(1, dt * 14); else if (!O.vurus && O.durum === 'serbest') { const c = V.kapali || V.canV; O.yon += SAVAS.sar(Math.atan2(c.x - O.x, c.z - O.z) - O.yon) * min(1, dt * 10); }
    } else { // yüksek taşlar
      let h = 0; for (let i = 0; i < 4; i++) { const t = V.tas[i], u = hyp(O.x - t.x, O.z - t.z); if (u < 1.75) h = max(h, (TASY + t.by) * yum(1.7, 1.25, u)); } h = max(0, h); if (O.durum === 'dusuk') h = 0; V.tasH = h > V.tasH ? yaklas(V.tasH, h, 16, dt) : yaklas(V.tasH, h, 11, dt); if (V.tasH > .02) y = V.y0 + V.tasH; }
    if (y !== null) { O.y = y; if (g) { g.position.set(O.x, y + hav, O.z); g.rotation.y = O.yon; } if (V.ust && window.EFEKT && EFEKT.golge) EFEKT.golge('oyuncu', O.x, O.z, 0); }
  }

  /* ================= saldırılar ================= */
  const guvenli = i => V.tas[i].hedef > -.2;
  function enYakinTas(x, z) { let e = 1e9, b = null; V.tas.forEach((t, i) => { if (!guvenli(i)) return; const u = hyp(t.x - x, t.z - z); if (u < e) { e = u; b = t; } }); return b; }
  const topAt = (d, x, z, r, sn) => { const el = d.h.nokta(V.sag ? 'elL' : 'elR'), q = { x, z }, m = d.alan, u = hyp(x - m.x, z - m.z); if (u > m.r - 1) { q.x = m.x + (x - m.x) / u * (m.r - 1); q.z = m.z + (z - m.z) / u * (m.r - 1); } const g = V.top[V.topI = (V.topI + 1) % V.top.length]; SAVAS.mermi({ x: el.x, y: V.y0 + 1, z: el.z, hedef: q, yay: 3.4, sure: max(sn * ZORLUK.uyari(), ZORLUK.zorMu ? .98 : 0) + V.yardimSn, r, guc: 1, kaynak: null, gorunus: g, izli: false, renk: '#7fe6ff', itme: 1.2, bitince(a, b) { suSicra(a, b, 1.7); ses('su', { guc: .9 }); d.sarsinti(2); } }); };
  const sapirti = { ad: 'sapirti', uyari: .8, sure: 1.25, acik: .9, bekle: 0, don: 0, ses: 'homur',
    basla(d) { V.sag = OYUNCU.x > d.alan.x; d.h.poz(V.sag ? 'saldiri1h' : 'saldiri1hR'); this.n = 0; },
    yap(d, p) { if (d.ilk) d.h.poz(V.sag ? 'saldiri1' : 'saldiri1R'); const N = ZORLUK.zorMu ? 3 : d.evre === 1 && V.tur === 0 ? 1 : 2; if (this.n < N && p > .10 + this.n * .42) { this.n++; const el = d.h.nokta(V.sag ? 'elL' : 'elR'); suSicra(el.x, el.z, 1.5); ses('dalga', { guc: .5, hiz: 1.4 }); topAt(d, OYUNCU.x + (this.n > 1 ? OYUNCU.vx * .5 : 0), OYUNCU.z + (this.n > 1 ? OYUNCU.vz * .5 : 0), 2.2, 1.15); } }, bitir(d) { d.h.poz('dalgin'); } };
  const baloncuk = { ad: 'baloncuk', uyari: 1.0, sure: 1.5, acik: 2.6, bekle: 0, don: 0, ses: 'nefes',
    basla(d) { d.h.poz('dinle'); this.n = 0; }, uyar(d, p) { d.h.kk.yuz.agiz(.2 + .5 * p); d.h.hedef('bas', { x: 0, y: 4 + .8 * p, z: 7 - .7 * p }); },
    yap(d, p) { if (d.ilk) d.h.hedef('bas', { x: 0, y: 3.2, z: 7.7 }); if (this.n < 3 && p > this.n * .3) { const q = d.h.nokta('burun'), b = V.balon.find(k => !k.acik); if (b) { balonAc(b, q.x + (this.n - 1) * .5, q.y, q.z, undefined); b.a = (this.n - 1) * .7; } this.n++; d.h.kk.yuz.agiz(.7); ses('baloncuk', { guc: .8, hiz: .8 + .15 * this.n }); if (ZORLUK.zorMu && this.n !== 2) topAt(d, OYUNCU.x, OYUNCU.z, 1.7, 1.4); } }, acikta(d, p) { if (p < .1) d.h.kk.yuz.agiz(.15); }, bitir(d) { d.h.poz('dur'); } };
  /* DALGA: deniz geri çekilir, yüzgeçler kalkar, güvenli taşların üstünde altın oklar zıplar */
  const dalgaS = (o) => Object.assign({ ad: 'dalga', uyari: 2.3, sure: 2.7, acik: .2, bekle: 0, don: 0, ses: 'dalga', ara: 0, isaret: null,
    basla(d) {
      const m = d.alan; V.dal = { z: m.z - 8.6, k: 0, vurdu: false }; V.dalga.G.visible = true; V.okH = 1; V.sag = OYUNCU.x > m.x; d.h.poz(d.evre === 1 ? (V.sag ? 'saldiri1h' : 'saldiri1hR') : 'saldiri2h', 1.1); d.uyariSn += EMEK.k * .8;
      if (window.ISARET) V.isr = ISARET.goster({ tur: 'cizgi', x: m.x, z: m.z - m.r + .3, yon: 0, boy: m.r * 2 - .6, en: 14.5, anlam: 'kac', sure: d.uyariSn, dolar: true });
      const t = enYakinTas(OYUNCU.x, OYUNCU.z); if (t && !d.ders('ada_ders', { soz: 'ada_ders', ok: () => V.tasH > .8, el: { x: t.x, z: t.z + .3 }, tur: 'yuru', sn: 5 }) && !V.dersS) d.soyle('ada_ders', { oncelik: 2 }); V.dersS = 1;
      try { if (window.YOLDAS && YOLDAS.simdi && t) YOLDAS.emir('uyar', { x: t.x + 1, z: t.z + 1, sure: 3 }); } catch (e) { }
    },
    uyar(d, p) { V.cek = yum(0, .4, p); V.dal.k = .38 * yum(.35, 1, p); V.dal.z = d.alan.z - 8.8 + .5 * p; },
    yap(d, p) {
      const m = d.alan, D = V.dal; if (d.ilk) { if (V.isr) { V.isr.bitir(); V.isr = null; } d.h.poz(d.evre === 1 ? (V.sag ? 'saldiri1' : 'saldiri1R') : 'saldiri2'); ses('dalga', { guc: 1 }); d.sarsinti(4); V.cek = 0; suSicra(m.x - 5, m.z - 7, 2); suSicra(m.x + 5, m.z - 7, 2); }
      const yv = d.yardimDuzey ? .55 : 0; const q = p < .5 ? p : p; D.z = kar(m.z - 8.3, m.z + 11 - yv * 3, q); D.k = yum(0, .10, p) * (1 - yum(.84, 1, p)); if (D.k < .38 && p < .1) D.k = max(D.k, .38);
      if (!D.vurdu && abs(D.z + .5 - OYUNCU.z) < .75) { if (V.tasH < .75) { D.vurdu = true; if (OYUNCU.vurul({ guc: 1, yon: 0, itme: 3, kaynak: d })) { suSicra(OYUNCU.x, OYUNCU.z, 1.3); d.tokezledi(); } } else if (!D.gec) { D.gec = true; d.basardi(); ef('patla', OYUNCU.x, V.y0 + 1, OYUNCU.z - 1.2, { tur: 'su', boy: 1.1, n: 10 }); ef('kivilcim', OYUNCU.x, OYUNCU.y + 1.7, OYUNCU.z, { n: 7, boy: .7, renk: '#ffd23a' }); nota(7, .7); } }
      if (p >= .97 && !this.sonra) { dalgaBit(d); yorul(d); }
    }, bitir(d) { dalgaBit(d); } }, o);
  function dalgaBit() { V.dalga.G.visible = false; V.okH = 0; V.cek = 0; if (V.isr) { V.isr.bitir(); V.isr = null; } }
  const dalga = dalgaS({}), dalga1 = dalgaS({ ad: 'dalga', sonra: 'ikinci' });
  /* ikinci dalga: Feza'nın altındaki taş köpürüp batar → başka taşa geç */
  const ikinci = dalgaS({ ad: 'ikinci', uyari: 3 }), ik0 = ikinci.basla; ikinci.basla = function (d) { let t = null, e = 1e9; V.tas.forEach((q, i) => { const u = hyp(q.x - OYUNCU.x, q.z - OYUNCU.z); if (guvenli(i) && u < e) { e = u; t = q; } }); if (t) { t.hedef = -1.7; t.kopT = 1; ses('baloncuk', { guc: 1, hiz: .7 }); } V.batik = t; ik0.call(this, d); }; const ikb = ikinci.bitir; ikinci.bitir = function (d) { ikb.call(this, d); if (V.batik) { V.batik.hedef = 0; V.batik = null; } };

  /* yorgunluk: kabuğun kıyısı suya iner */
  function yorul(d) {
    const e = d.evre - 1; V.ust = false; d.zayif(9 + (d.yardimDuzey > 1 ? 3 : 0) + 3 * EMEK.k); if (d._halka) { d._halka.bitir(true); d._halka = null; } d.h.poz(YOL[e].poz, .9); if (e < 2) d.h.hedef(e ? 'elL' : 'elR', { x: e ? 1.9 : -1.9, y: .9, z: 7.9 }); ses('s_ada', { guc: .8, hiz: .85 }); ses('su', { guc: .8 }); V.yor = 0; V.zilk = true; if (V.batik) { V.batik.hedef = 0; V.batik = null; }
    if (!V.zayifS || V.kacti === 1) { V.zayifS = 1; d.soyle('ada_zayif', { oncelik: 2 }); } if (window.YOLDAS && YOLDAS.simdi) try { YOLDAS.emir('git', { x: d.alan.x + (e ? 6 : -6), z: d.alan.z - 3.4, yon: PI, sure: 16 }); } catch (x) { }
  }
  function zayifAdim(d, dt) {
    V.yor += dt; const O = OYUNCU, m = d.alan, k0 = V.N[0]; const hx = kis(k0.x, m.x - 5.4, m.x + 5.4), hz = m.z - 4.6, hr = max(d.yardimDuzey > 1 ? 2.1 : 1.35, 1.35 + 3.4 * EMEK.k); V.hx = hx; V.hz = hz;
    if (!V.ust && !V.sic) { V.halka = V.halka || (window.ISARET ? ISARET.goster({ tur: 'halka', x: hx, z: hz, r: hr, anlam: 'git' }) : null); if (V.halka) { V.halka.r = hr; V.halka.x = hx; V.halka.z = hz; }
      if (V.yor > .75 && O.durum !== 'dusuk' && O.durum !== 'sahne' && O.durum !== 'tasin' && hyp(O.x - hx, O.z - hz) < hr + .2 || EMEK.k >= .8 && V.yor > 2.5 && /serbest|vurus/.test(O.durum) && O.hiz > 1) { halkaBit(); cik(d); } }
    else if (V.ust) { V.bekleT += dt; if (V.bekleT < 13 + 8 * EMEK.k) d.t = min(d.t, d.zayifSn - 1); }   // sırttayken süre beklenir, ama sonsuz değil
    if (d.zayifSn - d.t < dt * 2.5) { halkaBit(); if (V.ust) { in_(d); ses('gulme', { guc: .6 }); } try { if (window.YOLDAS && YOLDAS.simdi) YOLDAS.emir('izle'); } catch (e) { } V.kacti++; V.adim = 0; V.tur++; d.h.poz('dur'); }
  }
  function halkaBit() { if (V.halka) { V.halka.bitir(); V.halka = null; } }

  /* ================= her kare ================= */
  function canlan(d, dt) {
    emekAdim(d, dt); if (window.DEVORTAK) DEVORTAK.el(d); const h = d.h, m = d.alan, du = d.durum, z = ZAMAN.t, A = V.deniz.u; d.yon = 0;
    /* bedenin yeri: yorulunca kıyısı alana yanaşır */
    if (du !== 'gelis') { const N = YOL[d.evre - 1].N; yolYaz(d); let hz = m.z + BZ; if (du === 'zayif') { hz = d.z + (m.z - 6.1 - V.N[0].z); hz = kis(hz, m.z - 14, m.z - 8.2); } d.z = yaklas(d.z, hz, 2.4, dt); d.x = yaklas(d.x, m.x, 3, dt); V.by = yaklas(V.by, du === 'zayif' && d.evre < 3 ? -.25 : V.suY * .5 - .2, 2, dt); }
    d.y = V.y0 + V.by; d.grup.position.set(d.x, d.y, d.z); d.boy = 5; h.guncelle(dt, z);
    if (V.gulT > 0) { V.gulT -= dt; h.kk.yuz.mutlu(1); if (V.gulT <= 0) { h.kk.yuz.mutlu(0); if (du === 'zayif' && d.evre < 3) h.kk.yuz.agiz(.25); } } if (V.gidT > 0) { V.gidT -= dt; h.d.gd.h.z += sin(z * 40) * .012; }
    if (du !== 'gelis') h.bak(OYUNCU.x, OYUNCU.y + 1, OYUNCU.z);
    if (du !== 'gelis') yolYaz(d);
    /* zayıf an yıldızları kulelerin değil başının üstünde dönsün */
    if (du === 'zayif' && window.EFEKT && EFEKT.sersem) { const q = h.nokta('alin'); EFEKT.sersem('dev', nok(q.x, q.y + 1.7, q.z - 1.1), .9); }
    if (du === 'zayif') zayifAdim(d, dt); else halkaBit();
    balonAdim(d, dt); fezaYaz(d, dt);
    /* çan ve yüzgeç vurulabilir mi */
    { const q = h.nokta('can' + YOL[d.evre - 1].can), c = V.canV; c.x = q.x; c.z = q.z; c.y = V.ust ? OYUNCU.y + .5 : q.y; c.r = .8 + .8 * EMEK.k; c.durum = 'zayif'; c.dokunulmaz = !(du === 'zayif' && V.ust && !V.sic && V.yolS > V.boyL - 1.3); }
    { const c = V.elV; let e = 1e9; ['elL', 'elR'].forEach(a => { const q = h.nokta(a), u = hyp(q.x - OYUNCU.x, q.z - OYUNCU.z); if (u < e) { e = u; c.x = q.x; c.z = q.z; V.elY = q.y; } }); c.y = V.y0; c.dokunulmaz = !(/^(gez|acik|uyari|saldiri)$/.test(du) && V.elY < V.y0 + 2.2 && !V.ust); }
    /* taşlar */
    for (let i = 0; i < 4; i++) { const t = V.tas[i], uy = t.hedef < -.1 && t.by > -1.5; t.by += kis(t.hedef - t.by, -.75 * dt, 1.5 * dt); if (t.kopT > 0) { t.kopT -= dt * .5; if (MV.rnd() < 30 * dt) ef('patla', t.x + (MV.rnd() - .5) * 2.4, V.y0 + .2, t.z + (MV.rnd() - .5) * 2.4, { tur: 'su', n: 3, boy: .5 }); } t.G.position.set(t.x + (uy ? sin(z * 34) * .04 : 0), V.y0 + t.by, t.z); t.G.visible = t.by > -2.2; const g = kis((t.by + 1.2) / .8, 0, 1); A.uT.value[i].set(t.x, t.z, g); V.dalga.u.uT.value[i].set(t.x, t.z, g);
      const pr = V.okH && t.hedef > -.1 ? 1 : 0; t.pa = yaklas(t.pa, pr, 7, dt); const yakin = d.yardimDuzey && enYakinTas(OYUNCU.x, OYUNCU.z) === t; t.hal.visible = t.ok.visible = t.pa > .02; t.hal.material.uniforms.a.value = t.pa; t.hal.material.uniforms.t.value = z; if (V.tasH > .8 && hyp(OYUNCU.x - t.x, OYUNCU.z - t.z) < 1.5) t.ok.visible = false; t.ok.position.y = TASY + .55 + abs(sin(z * 4.6)) * .55; t.ok.scale.setScalar((yakin ? 1.5 : 1.15) * t.pa); }
    /* deniz + dalga */
    V.suY = yaklas(V.suY, d.evre === 3 && !/^(bitti)$/.test(du) ? .5 : .10, 1.3, dt); V.deniz.o.position.set(m.x, V.y0 + V.suY, m.z - 8); A.uM.value.set(m.x, 0, m.z); A.uB.value.set(d.x, d.z, du === 'gelis' ? min(1, d.p * 2) : 1); A.uCek.value = yaklas(A.uCek.value, V.cek, 4, dt); A.uA.value = yaklas(A.uA.value, 1, 2.5, dt); if (V.halka2 > 0) { V.halka2 += dt * (du === 'bitiris' ? 20 : 15); if (V.halka2 > 34) V.halka2 = 0; } A.uHalka.value = V.halka2 || -1; const cn = h.nokta('can4'); A.uH.value.set(cn.x, cn.z); A.uDuz.value = yaklas(A.uDuz.value, du === 'bitiris' ? 1 : 0, 3, dt);
    if (V.dalga.G.visible && V.dal) { V.dalga.G.position.set(m.x, V.y0 + V.suY * .6, V.dal.z); V.dalga.u.uK.value = V.dal.k * 1.12; V.dalga.D.forEach(q => { q.k.position.set(q.x, 1.62 * V.dal.k * (1 + .08 * sin(z * 3 + q.f)) - .5 * (1 - V.dal.k), .15 + sin(q.x * .5 + z * .8) * .35); q.k.rotation.set(sin(z * 5 + q.f) * .18, sin(z * 1.3 + q.f) * .7, cos(z * 4 + q.f) * .2); q.k.visible = V.dal.k > .5; }); }
    /* altın iz taşları */
    { const a = du === 'zayif' ? 1 : 0; V.izA = yaklas(V.izA, a, 6, dt); V.iz.visible = V.izA > .02; if (V.iz.visible) { const n = V.iz.instanceMatrix.count, b = V.boyL / n; for (let i = 0; i < n; i++) { const s = (i + .5) * b; yolNok(d, s, v3); yolNok(d, s + .2, v4).sub(v3); const e = V.ust && s < V.yolS - .1 ? .001 : (.52 + .13 * sin(z * 6 - i * .9)); OB.position.copy(v3); OB.position.y += .14; const yt = Math.atan2(v4.x, v4.z), l = hyp(v4.x, v4.z) || 1; OB.rotation.set(-Math.atan2(v4.y, l), yt, 0, 'YXZ'); OB.scale.set(e, e, e); OB.updateMatrix(); V.iz.setMatrixAt(i, OB.matrix); } V.iz.instanceMatrix.needsUpdate = true; V.iz.material.uniforms.a.value = V.izA; V.iz.material.uniforms.t.value = z; } }
    /* çanın üstünde altın ok: "buna vur" */
    { const on = du === 'zayif' && !(V.ust && V.yolS > V.boyL - 1.6) ? 1 : 0; if (du === 'zayif' && !V.vurN) h.can(YOL[d.evre - 1].can, { isik: .3 + .2 * sin(z * 5) }); V.canOkA = yaklas(V.canOkA, on, 6, dt); V.canOk.visible = V.canOkA > .02; if (V.canOk.visible) { const q = h.nokta('can' + YOL[d.evre - 1].can); V.canOk.position.set(q.x, q.y + (V.ust ? 1.35 : 1.75) + abs(sin(z * 5)) * (V.ust ? .3 : .5), q.z); V.canOk.scale.setScalar((V.ust ? .85 : 1.25) * V.canOkA); } }
    ip(d); kameraYaz(d, dt); d.serbestAlan = V.ust || !!V.sic;
  }
  const OB = new THREE.Object3D();
  /* 3. evre: Bilbo ipi tutar */
  function ip(d) { const y = window.YOLDAS && YOLDAS.simdi, on = d.evre === 3 && d.durum === 'zayif' && y && !y.gizli && y.x !== undefined; V.ip.visible = !!on; if (!on) return; const a = V.N[0]; v3.set(y.x, (y.y || V.y0) + .75, y.z); v4.copy(a); v4.y += .5; const l = v3.distanceTo(v4); if (l > 9) { V.ip.visible = false; return; } V.ip.position.copy(v3).lerp(v4, .5); V.ip.scale.set(1, 1, l); V.ip.lookAt(v4); }
  function kameraYaz(d, dt) {
    if (d.durum === 'bitti') return; const m = d.alan, O = OYUNCU, en = MV.en / MV.boy; let x, z, y, b;
    if (V.ust && !(V.sic && d.durum !== 'zayif')) { const c = V.canV; x = kar(O.x, c.x, .5); z = d.evre === 3 ? O.z - .9 : kar(O.z, c.z, .5) - 2; y = kar(V.y0, O.y, .8); b = d.evre === 3 ? 12 : 11; } else { x = m.x + (O.x - m.x) * .45; z = m.z - 4.3 + kis(O.z - m.z, -4, 8) * .22; y = V.y0 + .3; b = 17.5; } if (d.durum === 'zayif' && !V.ust) { x = kar(x, V.hx || x, .3); z -= 1.3; } if (en < 1) { b = max(b, V.ust ? 14 : 13.5 / en); x = kar(x, O.x, .6); z -= V.ust ? 0 : .6; } if (d.durum === 'bitiris') { x = m.x; z = m.z - 5; b = 18; y = V.y0; }
    const K = V.kam; K.t -= dt; if (K.t <= 0 && (abs(K.x - x) + abs(K.z - z) + abs(K.y - y) + abs(K.b - b) > .08)) { K.t = .1; K.x = x; K.z = z; K.y = y; K.b = b; KAMERA.cerceve({ x, z, y, boy: b, sure: .75 }); }
  }

  /* ================= tanım ================= */
  const EV = (n) => ({ bit: 1 - n / 3, sayili: true,
    basla(d) { V.vurN = 0; V.can = CANN[n - 1]; V.adim = 0; V.tur = 0; V.kacti = 0; V.tas.forEach((t, i) => { t.hedef = n === 3 && i > 1 ? -2.6 : 0; }); d.h.poz('dalgin'); [0, 1, 2, 3, 4].forEach(i => { const y = YOL.some((q, k) => q.can === i && k < n - 1); if (y) d.h.can(i, { sis: 0, isik: 1 }); }); if (n > 1) d.h.isikla((n - 1) / 3); },
    saldirilar: n === 1 ? [sapirti, dalga] : n === 2 ? [baloncuk, sapirti, dalga1, ikinci] : [baloncuk, sapirti, dalga],
    guncelle(d) { const az = max(2, CANN[n - 1] - (EMEK.k >= .9 ? 2 : EMEK.k >= .4 || d.yardimDuzey >= 3 ? 1 : 0)); if (V.can > az && V.vurN < az) V.can = az;
      /* uzun uğraşana Bilbo yardım eder: Adakabuk dalga yapmadan yorulur, kıyısını indirir (çıkıp çana vurmak yine Feza'nın işi) */
      if (EMEK.k >= .45 && d.durum === 'gez' && d.t > .5 && !V.ust && !V.sic && !/dusuk|sahne|tasin/.test(OYUNCU.durum)) { const y = window.YOLDAS && YOLDAS.simdi; if (y && !y.gizli) ef('altin', y.x, (y.y || V.y0) + 1, y.z, { boy: .8, n: 10 }); ses('esne', { guc: .7 }); dalgaBit(); yorul(d); return; }
      if (d.durum === 'gez' && !V.sirada && !(d.sonS && d.sonS.sonra && d._sonra)) { const isin = n === 1 ? ['sapirti', 'sapirti'] : V.tur % 2 ? ['sapirti'] : ['baloncuk', 'sapirti']; d.siradaki(d.yardimDuzey >= 3 || V.adim >= isin.length ? 'dalga' : isin[V.adim]); V.sirada = 1; } if (d.durum !== 'gez' && V.sirada) { V.sirada = 0; V.adim++; } },
    gecis: { sure: 2.6, f(d, p) { // çan çaldı: iner, şarkı söyler, mahalle ışıklanır
      if (V.gec !== n) { V.gec = n; V.halkaK = 0; d.h.isikla(n / 3); d.h.poz('sarki'); in_(d, .95); ses('gulme', { guc: .5 }); try { if (window.YOLDAS && YOLDAS.simdi) YOLDAS.emir('izle'); } catch (e) { } } if (p > .3 && V.halkaK < 3 && p > .3 + V.halkaK * .2) { V.halkaK++; const q = d.h.nokta('kule'); ef('halka', q.x, q.y - 3, q.z, { boy: 4 + V.halkaK, renk: '#ffe27a', sure: .7 }); }
      if (n === 2 && p > .35) { V.suY += ZAMAN.dt * .15; if (MV.rnd() < 18 * ZAMAN.dt) { const t = V.tas[2 + (MV.rnd() < .5 ? 1 : 0)]; ef('patla', t.x, V.y0 + .3, t.z, { tur: 'su', n: 4, boy: .7 }); } V.tas[2].hedef = V.tas[3].hedef = -2.6; } if (p > .9) d.h.poz('dur'); } } });

  tanim = DEV.tanim('ada', {
    ad: 'Adakabuk', can: 540, r: 2, boy: 5, hiz: 1, serbest: true, sayili: true, muzik: 'dev_batik',
    sozler: { gelis: 'ada_gel', ders: 'ada_ders', zayif: 'ada_zayif', evre2: 'ada_2', evre3: 'ada_3' },
    async kur(d) {
      if (!window.ADA) throw new Error('ADA bedeni yok'); const h = d.h = await ADA.olustur({ sis: 1 }); d.grup.add(h.grup); if (window.DEVORTAK) DEVORTAK.seyrek([h.grup]);
      V = d.V = { y0: 0, by: 0, suY: 0, tasH: 0, adim: 0, tur: 0, vurN: 0, can: 4, canlar: [], bitenEvre: 0, patN: 0, gidN: 0, yardimSn: 0, kacti: 0, N: Array.from({ length: 8 }, () => new THREE.Vector3()), L: new Float32Array(8), nN: 2, boyL: 1, kam: { t: 0, x: 0, y: 0, z: 0, b: 0 }, okH: 0, cek: 0, izA: 0, canOkA: 0, topI: 0 };
      const S = d.sahneGrup; V.deniz = denizKur(); S.add(V.deniz.o); V.dalga = dalgaKur(); S.add(V.dalga.G); const og = okGeo(), hg = new THREE.PlaneGeometry(3.1, 3.1); hg.rotateX(-PI / 2);
      V.tas = TAS.map(() => { const G = tasKur(), hal = new THREE.Mesh(hg, altinMalz(true)), ok = okKur(og); hal.position.y = TASY + .05; hal.renderOrder = 3; G.add(hal, ok); S.add(G); return { G, hal, ok, x: 0, z: 0, by: 0, hedef: 0, pa: 0, kopT: 0 }; });
      V.balon = balonKur(); V.balon.forEach(b => S.add(b.o)); V.top = [0, 1, 2].map(() => { const g = new THREE.SphereGeometry(.62, 18, 12), a = new THREE.Mesh(g, MV.boya({ isl: .9, renk: '#59d6ee' })); try { MV.konturEkle(a, 3); } catch (e) { } return a; });
      const ig = new THREE.PlaneGeometry(1.5, 1.5); ig.rotateX(-PI / 2); V.iz = new THREE.InstancedMesh(ig, altinMalz(true), 9); V.iz.frustumCulled = false; V.iz.renderOrder = 4; S.add(V.iz); V.canOk = okKur(og); S.add(V.canOk);
      { const g = new THREE.CylinderGeometry(.07, .07, 1, 7); g.rotateX(PI / 2); V.ip = new THREE.Mesh(g, MV.boya({ renk: '#f0b85a', isl: .3 })); V.ip.visible = false; S.add(V.ip); }
      V.canV = varlik('can', .8, canVur); V.canV.ses = 'vurMetal'; V.elV = varlik('yuzgec', 1.1, gidik);
    },
    sahne(d) {
      emekSil(); V = d.V; V.enE = V.enS = 0; const m = d.alan; V.y0 = SAVAS.yerY(m.x, m.z); Object.assign(V, { by: -1.6, suY: 0, tasH: 0, adim: 0, tur: 0, vurN: 0, bitenEvre: d.evre - 1, ust: false, sic: null, halka2: 0, okH: 0, cek: 0, izA: 0, canOkA: 0, yardimSn: 0, dal: null, sirada: 0, gec: 0, dersS: 0, zayifS: 0, gulT: 0, gidT: 0, batik: null }); V.can = CANN[d.evre - 1];
      V.tas.forEach((t, i) => { t.x = m.x + TAS[i][0]; t.z = m.z + TAS[i][1]; t.by = -2.3; t.hedef = d.evre === 3 && i > 1 ? -2.6 : 0; }); d.x = m.x; d.z = m.z - 24; d.nisansiz = true; d.gecilir = true; V.kam.t = V.kam.b = 0; V.deniz.u.uA.value = 0;
      d.h.can(3, { sis: .45 }).can(2, { sis: .45 }).can(4, { sis: .45 }); d.h.poz('uyku').simdi(); d.h.goz(0); V.canlar = []; SAVAS.ekle(V.canV); SAVAS.ekle(V.elV);
    },
    /* ufuktaki ada yaklaşır; ada göz kırpar; bacası öksürür */
    gelis: { sure: 4.2, f(d, p, dt) {
      const m = d.alan, h = d.h, q = yum(0, .62, p); SAVAS.cikar(d); d.nisansiz = true; d.z = m.z + kar(-23, BZ, q); d.x = m.x + (1 - q) * -3; V.by = kar(-1.7, -.2, yum(.42, .68, p)); if (MV.rnd() < 21 * ZAMAN.dt && p < .6) ef('patla', d.x + (MV.rnd() - .5) * 9, V.y0 + .4, d.z + 6, { tur: 'su', n: 4, boy: .9 });
      if (p > .40 && !V.g1) { V.g1 = 1; h.goz(null); h.poz('uyanis', .7); ses('s_ada', { guc: 1 }); ses('su', { guc: 1 }); } if (p > .57 && !V.g2) { V.g2 = 1; h.goz(0); } if (p > .61 && V.g2 === 1) { V.g2 = 2; h.goz(null); h.kk.yuz.gulus(1); }
      if (p > .66 + (V.oks || 0) * .09 && (V.oks || 0) < 3) { V.oks = (V.oks || 0) + 1; const k = h.nokta('kule'); ef('puf', k.x, k.y + 1.6, k.z, { boy: 1.5, renk: '#e8dcff' }); ef('sis', k.x, k.y + 1.8, k.z, { boy: 1.2, n: 3 }); ses(V.oks === 3 ? 'hapsu' : 'nefes', { guc: .9, hiz: 1.2 }); h.d.gov.v.y += 5; [1, 3, 4].forEach(i => h.cal(i, .5, 1, .3)); }
      if (p > .93) h.poz('dur'); if (p >= 1) V.g1 = V.g2 = V.oks = 0;
    } },
    evreler: [EV(1), EV(2), EV(3)], gez() { }, canlan, pay,
    vuruldu() { return false; },
    yardim(d, n) { V.yardimSn = n ? .25 : 0; if (n >= 2) d.araT = min(d.araT || 0, .3); },
    /* üçüncü büyük vuruş: ses halkası bütün denizi düzler, bütün çanlar çalar, Feza kayarak iner */
    bitiris: { sure: 2, f(d, p) { const h = d.h; if (V.gec !== 3) { V.gec = 3; V.halka2 = .01; h.isikla(1); h.poz('sarki', .5); [0, 1, 2, 3, 4].forEach(i => { h.cal(i, 1.1, i % 2 ? 1 : -1, .4).can(i, { sis: 0, isik: 1 }); nota(5 + i * 2, .8); }); const q = h.nokta('can4'); ef('halka', q.x, q.y, q.z, { boy: 9, renk: '#ffe27a', sure: 1.1 }); ef('konfeti', q.x, q.y + 1.5, q.z, { n: 26 }); ses('can3', { guc: 1 }); V.tas.forEach(t => { t.hedef = 0; }); } if (p > .3 && V.ust && !V.sic) in_(d, .9); if (p >= 1) { if (V.ust) { V.ust = false; V.sic = null; OYUNCU.koy(d.alan.x, d.alan.z - 1); } KAMERA.cerceve(null); temiz(); } } },
    bosalt(d) { V = d.V; if (!V) return; temiz(); OYUNCU.kilitle(false); KAMERA.cerceve(null); V.top.forEach(a => MV.birak(a)); MV.birak(d.sahneGrup); if (d.h && d.h.bosalt) d.h.bosalt(); },
    bilgi(d) { return { ust: !!V.ust, yolS: +(V.yolS || 0).toFixed(2), can: V.vurN + '/' + V.can, tasH: +V.tasH.toFixed(2), tur: V.tur, emek: +EMEK.k.toFixed(2), kacti: V.kacti, suY: +V.suY.toFixed(2) }; },
    oto(d) {
      const O = OYUNCU, m = d.alan, a = d.s && d.s.ad; if (V.sic) return { vur: false };
      if (V.ust) { if (V.kapali || V.yolS > V.boyL - .5) return { vur: true, siper: false }; yolNok(d, V.yolS + 1.5, v4); return { x: v4.x, z: v4.z, yakin: .05, vur: false }; }
      if (d.durum === 'zayif') return { x: V.hx || m.x, z: V.hz || m.z, yakin: .3, vur: false };
      if ((a === 'dalga' || a === 'ikinci') && /uyari|saldiri/.test(d.durum)) { const t = enYakinTas(O.x, O.z); return { x: t.x, z: t.z, yakin: .3, siper: true, vur: false }; }
      for (let i = 0; i < V.balon.length; i++) { const b = V.balon[i], u = hyp(b.x - O.x, b.z - O.z); if (b.acik && b.yolS === undefined && u < 4) return { x: b.x, z: b.z, yakin: 1.3, vur: u < 2.2 }; }
      return { x: m.x + 1.5, z: m.z + 1, yakin: .8, vur: false };
    }
  });
  function temiz() { dalgaBit(); halkaBit(); V.balon.forEach(b => { if (b.acik) { b.acik = false; b.o.visible = false; SAVAS.cikar(b); } }); SAVAS.cikar(V.canV); SAVAS.cikar(V.elV); V.iz.visible = V.canOk.visible = V.ip.visible = false; V.tasH = 0; }
})();
