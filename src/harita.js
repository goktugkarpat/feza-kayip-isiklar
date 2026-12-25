/* Bölüm haritası: şafak bulutlarının üstünde yüzen altı diyar, ortada yuva ağacı ve yumurta. Tek boyalı 3B sahne (kendi sahnesi ve kamerası; açıkken oyunun sahnesi yerine çizilir). Sahibi: arayuz.
   await HARITA.ac({yeni:'koy', biten:'orman'}) · HARITA.kapat() · HARITA.acik · HARITA.sec(ad) (dokunulmuş gibi) · HARITA.yer(ad) → {x,y,r} ekran px (deneme)
   Açık diyar: rengi canlı, dokun = Feza uçar ve OYUN.bolum(ad). Sıradaki: altın halka, Feza orada zıplar, 5 sn dokunulmazsa el gösterir. Biten: dost devin yüzü, ışığı, yıldızlar, gümüş/altın kılıç. Kapalı: bulutla örtülü, rengi sızar, içinden iki göz kırpar. */
(function () {
  'use strict';
  const SIRA = ['orman', 'koy', 'ocak', 'gok', 'kor', 'kale'], DEV = { orman: 'virak', koy: 'kabuk', ocak: 'takir', gok: 'ucurtma', kor: 'harli', kale: 'hokus' }, RENK = { orman: '#5fe36b', koy: '#35d3ff', ocak: '#b46bff', gok: '#ffe04a', kor: '#ff7a2a', kale: '#ff66b8' };
  const PI = Math.PI, sin = Math.sin, cos = Math.cos, kis = MV.kis, kar = MV.kar, yum = MV.yum, V = (x, y, z) => new THREE.Vector3(x || 0, y || 0, z || 0), cal = (a, o) => { if (window.SES && SES.cal) try { SES.cal(a, o); } catch (e) { } };
  const EGIM = 33 * PI / 180, UZ = 30, FOV = 20, GB = 2 * UZ * Math.tan(FOV / 2 * PI / 180);           // GB: ekran boyunun birim karşılığı
  /* yerler: ekran payı (x, y); önce en/boy oranı */
  const DUZEN = [
    { en: 1.62, r: .36, agac: [.5, .56], y: { orman: [.105, .62], koy: [.30, .74], ocak: [.70, .74], gok: [.895, .62], kor: [.70, .34], kale: [.30, .34] } },
    { en: 1.0, r: .272, agac: [.5, .555], y: { orman: [.165, .71], koy: [.5, .83], ocak: [.835, .71], gok: [.815, .365], kor: [.5, .25], kale: [.185, .365] } },
    { en: 0, r: .205, agac: [.497, .525], y: { orman: [.25, .765], koy: [.74, .795], ocak: [.785, .535], gok: [.74, .265], kor: [.27, .235], kale: [.205, .505] } }];
  let S = null, kam = null, B = null, acik = false, t = 0, olcek = 1, dz = null, feza = null, piril = null, yumurta = null, agac = null, bos = 0, ucus = null, yeniA = null, simdi = 'orman', kok = null, elD = null, titre = 0, fener = null, secildi = false, kuruyor = null;
  const sag = V(1, 0, 0), yuk = V(0, cos(EGIM), -sin(EGIM)), v0 = V(), v1 = V(), ob = new THREE.Object3D(), ck = new THREE.Color();

  /* ---------- gökyüzü: boyalı bulut denizi ---------- */
  function gok() {
    const m = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { uT: { value: 0 }, uO: { value: 1.33 }, uM: { value: new THREE.Vector2(.5, .5) }, uI: { value: 0 } }, vertexShader: 'varying vec2 q; void main(){ q=uv; gl_Position=vec4(position.xy,1.,1.); }', fragmentShader: MV.GLSL_GOK || `
      varying vec2 q; uniform float uT,uO,uI; uniform vec2 uM;
      float h1(float n){ return fract(sin(n*91.17)*4375.85); } float hs(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
      float gr(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y); }
      float kume(float x,float s){ float i=floor(x),b=0.; for(int k=-1;k<=1;k++){ float c=i+float(k), r=.44+.40*h1(c+s), d=x-c-.5-.3*(h1(c*1.7+s)-.5); b=max(b,sqrt(max(r*r-d*d,0.))); } return b; }
      vec3 S3(float y){ vec3 c=mix(vec3(1.,.80,.60),vec3(.98,.60,.66),smoothstep(0.,.32,y)); c=mix(c,vec3(.62,.42,.80),smoothstep(.26,.62,y)); return mix(c,vec3(.24,.19,.52),smoothstep(.58,1.05,y)); }
      void main(){ vec2 p=vec2(q.x*uO,q.y); vec3 c=S3(q.y+.10);
        { vec2 g=p*26.; vec2 i=floor(g); float s=hs(i); vec2 f=fract(g)-.5-(vec2(hs(i+7.),hs(i+3.))-.5)*.6; float d=abs(f.x)*abs(f.y)*60.+length(f)*3.; c+=vec3(1.,.93,.75)*step(.86,s)*smoothstep(1.,.0,d)*(.55+.45*sin(uT*2.+s*90.))*smoothstep(.60,.85,q.y); }
        vec2 e=(q-uM)*vec2(uO,1.); float a=atan(e.y,e.x), u=length(e); c+=vec3(1.,.72,.38)*exp(-u*4.2)*(.55+.45*uI); c+=vec3(1.,.8,.5)*(.5+.5*sin(a*9.+uT*.12+sin(a*4.)*1.3))*exp(-u*2.8)*.20;
        for(int i=0;i<6;i++){ float n=float(i), yb=.80-n*.165, fr=5.6-n*.42, x=p.x*fr+n*7.3+uT*(.010+.007*n)*(mod(n,2.)<.5?1.:-1.);
          float b=max(kume(x,n*13.),kume(x*2.1+3.,n*5.)*.55)*.120, up=yb+b+.045*sin(p.x*2.+n*2.), d=up-q.y; float w=min(fwidth(d),.004)*.9; float k=smoothstep(-w,w,d); if(k<=0.) continue;
          vec3 g=S3(yb-.10), ac=mix(g,vec3(1.,.93,.84),.50-n*.03), ko=mix(g*vec3(.86,.72,.92),vec3(.47,.29,.70),.42-n*.03); float bo=gr(vec2(p.x*7.+n*4.,q.y*16.)); vec3 r=mix(ac,ko,smoothstep(.0,.19,d+(bo-.5)*.09)); r=mix(r,vec3(1.,.97,.88),(1.-smoothstep(.004,.013,d+(bo-.5)*.006))*.75);
          float i2=kume(x*1.35+5.,n*9.)*.095; float d2=yb-.065+i2-q.y; r=mix(r,mix(r,ac,.70),smoothstep(-w,w,d2)*(1.-smoothstep(.0,.085,d2+(bo-.5)*.05))); r+=vec3(1.,.66,.36)*exp(-u*4.6)*.24; c=mix(c,r,k); }
        c*=1.-.28*smoothstep(.55,1.05,length((q-.5)*vec2(1.05,1.))); gl_FragColor=vec4(c,1.); }` });
    const a = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m); a.frustumCulled = false; a.renderOrder = -100; return a;
  }
  /* ---------- biçimler ---------- */
  const G = () => IKON.G, P = (g, r, m, k, d, o) => ({ g, r, m, k, d, o });
  function taban(ust, kaya, tohum, mu) { // yüzen ada: üstü yumuşak dudaklı, altı sarkıt kaya
    const hal = (L, m, r) => { const n = 60, X = [], I = []; L.forEach(([R, y], i) => { for (let j = 0; j <= n; j++) { const a = j / n * 2 * PI, k = 1 + .07 * sin(a * 3 + tohum) + .045 * sin(a * 5 + tohum * 2.3), z = i > 5 || m === 'tas' ? 1 + .06 * sin(a * 7 + tohum + y * 3) : 1; X.push(cos(a) * R * k * z, y + (m === 'tas' && y < -.6 ? .18 * sin(a * 4 + tohum) : 0), -sin(a) * R * k * z); } }); for (let i = 0; i < L.length - 1; i++) for (let j = 0; j < n; j++) { const a = i * (n + 1) + j, b = a + n + 1; I.push(a, b, a + 1, b, b + 1, a + 1); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(X, 3)); g.setIndex(I); g.computeVertexNormals(); return { g, r, m }; };
    return [hal([[.001, .05], [.5, .06], [1.0, .06], [1.34, .02], [1.47, -.06], [1.50, -.16], [1.44, -.25], [1.3, -.27]], mu || 'yaprak', ust), hal([[1.40, -.18], [1.30, -.42], [1.02, -.74], [.72, -1.02], [.40, -1.36], [.14, -1.62], [.001, -1.70]].reverse().reverse(), 'tas', kaya)];
  }
  /* dudağa ve düzlüğe serpilen minik süsler: renk listesi, adet, tohum; orta ön (Feza'nın yeri) boş kalır */
  const serp = (R, n, th, tur) => { const r = MV.rasgele(th), L = []; for (let i = 0; i < n; i++) { const a = r() * 2 * PI, q = (.62 + .66 * Math.sqrt(r())), x = cos(a) * q, z = sin(a) * q; if (z > .45 && Math.abs(x) < .42) continue; const s = .7 + r() * .6, c = R[r() * R.length | 0]; if (tur === 'tas') L.push(P(new THREE.IcosahedronGeometry(.055 * s, 0), c, 'tas', [x, .07, z], [a, q, 0])); else if (i % 3 === 0) L.push(P(new THREE.ConeGeometry(.035, .16 * s, 5), tur || '#5fae48', 'yaprak', [x, .12, z], [0, 0, .25]), P(new THREE.ConeGeometry(.035, .13 * s, 5), tur || '#5fae48', 'yaprak', [x + .05, .11, z], [0, 0, -.3])); else L.push(P(G().top(.05 * s, 7, 5), c, 'duz', [x, .10, z], null, [1, .7, 1]), P(G().top(.022 * s, 5, 4), '#fff2a0', 'isik', [x, .135, z + .015])); } return L.map(p => (p.ince = true, p)); };
  const tac = (x, y, z, r, a, b) => [P(G().top(r, 14, 10), [a, b], 'yaprak', [x, y, z], null, [1, .86, 1]), P(G().top(r * .72, 12, 8), [a, b], 'yaprak', [x - r * .72, y - r * .22, z + r * .25]), P(G().top(r * .68, 12, 8), [a, b], 'yaprak', [x + r * .74, y - r * .18, z + r * .2]), P(G().top(r * .6, 12, 8), [a, b], 'yaprak', [x + r * .1, y + r * .5, z + r * .1])];
  const agacK = (x, z, s, a, b) => [P(G().sil(.07 * s, .12 * s, .55 * s, 8), ['#6b4030', '#9a6442'], 'agacY', [x, .25 * s, z])].concat(tac(x, .72 * s, z, .34 * s, a || '#2f7d4c', b || '#7ccc5a'));
  const mantar = (x, z, s, a, b) => [P(G().lathe([[0, 0], [.10, .0], [.07, .16], [.08, .32], [0, .34]], 12), '#fff0dc', 'duz', [x, .04, z], null, s), P(G().lathe([[.05, .26], [.28, .28], [.30, .34], [.22, .48], [.08, .56], [0, .57]], 18), [a, b], 'duz', [x, .04, z], null, s), ...[[.12, .47, .13], [-.13, .45, .13], [.0, .42, .23], [.02, .55, .02]].map(p => P(G().top(.045, 8, 6), '#fff6e0', 'duz', [x + p[0] * s, .04 + p[1] * s, z + p[2] * s], null, s))];
  const kristalK = (x, z, s, a, b) => [[0, 0, .95, 0], [-.17, .05, .62, .32], [.18, .04, .70, -.30], [.04, .16, .45, .1]].map(p => P(G().kristal(.13 * s * (p[2] + .25), .95 * s * p[2] + .2), [a, b], 'kristal', [x + p[0] * s, .34 * s * p[2] + .06, z + p[1] * s], [p[1], 0, p[3]]));
  const tasK = (x, y, z, s, r) => P(new THREE.IcosahedronGeometry(s, 1), r || ['#6a5a86', '#9a8cb0'], 'tas', [x, y, z], [x * 3, z * 2, 0], [1.1, .8, 1]);
  const YAP = {
    orman() {
      const L = taban(['#3f8a4a', '#8fce5e'], ['#4a3048', '#8a5a50'], 1).concat(serp(['#ff9ab8', '#fff0f4', '#ffd45a'], 26, 3)), g = G();
      L.push(P(g.boru([[-.05, 0, -.55], [.10, .45, -.60], [-.12, .9, -.55], [.02, 1.35, -.6]], .17, 18), ['#5a3428', '#9a6a48'], 'agacY'), P(g.boru([[-.05, .75, -.55], [-.4, 1.05, -.5], [-.55, 1.35, -.5]], .07, 12), '#80543a', 'agacY'), P(g.boru([[0, .85, -.55], [.4, 1.1, -.5], [.6, 1.3, -.5]], .07, 12), '#80543a', 'agacY'), P(g.top(.09, 10, 8), '#ffe27a', 'isik', [.03, .42, -.41], null, [1, 1.3, .4]));
      L.push(...tac(.02, 1.62, -.6, .44, '#2f7d4c', '#86d65a'), ...tac(-.62, 1.42, -.5, .27, '#3a8a50', '#a0dc62'), ...tac(.66, 1.38, -.5, .28, '#2c7448', '#74c858'), ...agacK(-1.05, -.25, .85), ...agacK(1.08, -.28, .9, '#2c7050', '#64c070'), ...mantar(-.72, .12, 1.15, '#f0588a', '#ff9ab8'), ...mantar(1.0, .38, .85, '#f0882a', '#ffc04a'), ...mantar(-1.12, .42, .6, '#f0882a', '#ffc04a'));
      [[-.52, 1.05], [.5, 1.0], [.84, 1.06]].forEach((p, i) => L.push(P(g.top(.085, 10, 8), ['#ffb84a', '#fff2b0'], 'isik', [p[0], p[1], -.34], null, [1, 1.25, 1]), P(g.sil(.05, .05, .03, 10), '#d9484a', 'duz', [p[0], p[1] + .11, -.34])));
      L.push(P(g.sil(.34, .34, .03, 24), '#3fa8b8', 'duz', [.55, .062, .72], null, [1.2, 1, .75]), P(g.sil(.10, .10, .03, 12), '#8fe05a', 'duz', [.62, .09, .74]), P(g.top(.05, 8, 6), '#ff9ac0', 'duz', [.62, .12, .74]));
      return L;
    },
    koy() {
      const L = taban(['#d8a878', '#ffe6b4'], ['#6a4a68', '#d08a78'], 2.4, 'kumas').concat(serp(['#ffb0c0', '#ffffff', '#ff8f7a', '#d8a070'], 14, 5, 'tas')), g = G();
      L.push(P(g.sil(.74, .74, .04, 30), '#2bb8c4', 'duz', [.62, .055, .34], null, [1.05, 1, .92]), P(g.sil(.58, .58, .04, 30), '#5fe0dc', 'duz', [.64, .068, .36], null, [1.05, 1, .9]));
      const palm = (x, z, e, s) => { L.push(P(g.boru([[x, 0, z], [x + e * .25, .5 * s, z], [x + e * .6, 1.05 * s, z]], .07, 12), ['#a06a44', '#d0985e'], 'agacY')); for (let i = 0; i < 7; i++) { const a = i / 7 * 2 * PI; L.push(P(g.kabar('M4 50C30 14 70 14 98 62C70 48 34 60 4 50Z', .04, .04), i % 2 ? ['#2f9a58', '#7cd860'] : ['#2a8850', '#62c858'], 'yaprak', [x + e * .6 + cos(a) * .24, 1.10 * s, z - sin(a) * .24], [0, a, -.3], [.34, .30, .7])); } L.push(P(g.top(.07, 8, 6), '#7a4a2c', 'duz', [x + e * .6 + .06, 1.0 * s, z + .09])); };
      palm(-1.0, -.15, -.35, 1.1); palm(-.72, -.45, .3, 1.25);
      /* yamalı yelkenli gemi */
      const gx = .48, gz = -.40; L.push(P(g.kabar('M4 34C10 40 80 40 98 22C92 66 74 84 48 84C22 84 8 64 4 34Z', .5, .14), ['#7a4426', '#c07a44'], 'agac', [gx, .30, gz], [0, .18, .10], [.86, .56, .75]), P(g.kabar('M4 34C10 40 80 40 98 22L97 31C80 48 10 48 5 42Z', .56, .14), ['#e8a42a', '#ffdc5a'], 'altin', [gx, .315, gz], [0, .18, .10], [.88, .56, .78]), P(g.sil(.035, .05, 1.55, 8), '#8a5636', 'agacY', [gx + .02, 1.05, gz], [0, 0, .08]));
      [['#ff6a7a', 1.42], ['#ffb84a', 1.22], ['#ffe87a', 1.02], ['#5ad0c0', .82]].forEach((p, i) => L.push(P(g.kabar('M8 6C40 22 66 20 94 6L98 94C66 78 36 80 2 94Z', .06, .06), p[0], 'kumas', [gx - .02 - i * .018, p[1], gz + .10], [-.08, .18, .08], [.34 + i * .055, .118, .8]))); L.push(P(g.kabar('M6 10L94 50L6 90Z', .06, .04), '#ff5a7a', 'kumas', [gx + .10, 1.80, gz], [0, 0, .08], [.18, .12, .6]));
      L.push(P(new THREE.TorusGeometry(.30, .085, 9, 20, PI), ['#ff6f7d', '#ffb0a0'], 'duz', [-.62, .02, .42]), P(g.top(.09, 9, 7), '#ffb36b', 'duz', [-.90, .30, .42]), P(g.top(.07, 9, 7), '#ffb36b', 'duz', [-.42, .34, .42]), P(g.kabar('M50 92L6 40C10 10 30 6 50 6C70 6 90 10 94 40Z', .12, .14), ['#e87a9a', '#ffe0e4'], 'kumas', [-1.08, .16, .62], [-.6, .3, 0], .22));
      return L;
    },
    ocak() {
      const L = taban(['#54477e', '#8a7cb4'], ['#241c48', '#5a4a8a'], 4.1, 'tas').concat(serp(['#8fe3ee', '#c8a8f0', '#7a6aa8'], 16, 7, 'tas')), g = G();
      L.push(tasK(-.62, .30, -.62, .62), tasK(.66, .30, -.66, .58), tasK(0, .78, -.80, .66, ['#5a4c78', '#a496bc']), tasK(-.40, .86, -.86, .40), tasK(.46, .78, -.84, .42), tasK(-1.14, .12, -.1, .27), tasK(1.18, .12, -.08, .25));
      L.push(P(g.kabar('M12 96L12 44C14 16 32 6 50 6C68 6 86 16 88 44L88 96Z', .1, .06), ['#ffb84a', '#fff2b8'], 'isik', [0, .36, -.18], null, [.36, .40, .6]), P(new THREE.TorusGeometry(.36, .095, 8, 20, PI), ['#8a5636', '#c98c54'], 'agac', [0, .36, -.13]), P(g.kutu(.17, .42, .2), '#a06a44', 'agacY', [-.36, .20, -.13]), P(g.kutu(.17, .42, .2), '#a06a44', 'agacY', [.36, .20, -.13]), P(g.kabar('M50 4L96 50L50 96L4 50Z', .1, .12), '#5ae6f2', 'kristal', [0, .76, -.06], null, .11));
      L.push(...kristalK(-.92, .10, 1.15, '#28b8d8', '#c8fbff'), ...kristalK(.98, .08, 1.1, '#e05ab8', '#ffd0f0'), ...kristalK(.36, -.95, 1.5, '#28b8d8', '#c8fbff').map(p => (p.k[1] += .75, p)), ...kristalK(-1.0, .62, .55, '#f0b030', '#fff2a8'), ...kristalK(1.08, .60, .5, '#28b8d8', '#c8fbff'), ...kristalK(-.62, -.85, 1.1, '#9a5af0', '#e2c8ff').map(p => (p.k[1] += .62, p)));
      for (let i = 0; i < 6; i++) L.push(P(g.kutu(.44, .035, .085), '#8a5a3e', 'agac', [0 + i * i * .016, .07, .0 + i * .20], [0, i * .07, 0])); [-.15, .15].forEach(x => L.push(P(g.boru([[x, .10, -.1], [x + .03, .10, .35], [x + .18, .10, .75], [x + .44, .10, 1.1]], .022, 14), '#d8d0f0', 'altin')));
      return L;
    },
    gok() {
      const L = taban(['#7ab86a', '#d8f090'], ['#6a78b0', '#c8b8d8'], 5.2).concat(serp(['#ffffff', '#ffb0d0', '#8ad8ff'], 24, 9, '#8ac85a')), g = G();
      L.push(P(g.lathe([[.40, 0], [.34, .5], [.27, 1.0], [.24, 1.12], [0, 1.12]], 18), ['#ffe2b8', '#fffaf0'], 'duz', [.22, .04, -.52]), P(g.lathe([[.36, 0], [.30, .16], [.12, .42], [0, .5]], 18), ['#3f8ae0', '#8ad0ff'], 'kumas', [.22, 1.14, -.52]), P(g.kabar('M20 96L20 40C22 14 78 14 80 40L80 96Z', .08, .06), '#a85a38', 'agacY', [.20, .24, -.12], [-.1, 0, 0], .2), P(g.top(.08, 10, 8), '#ffe27a', 'isik', [.22, .72, -.24], null, [1, 1, .4]));
      const ada = (x, y, z, s) => L.push(P(g.lathe([[0, -.55], [.12, -.38], [.30, -.14], [.36, -.02]], 14), ['#6a78b0', '#c8b8d8'], 'tas', [x, y, z], null, s), P(g.lathe([[.36, -.05], [.38, .02], [.28, .08], [0, .10]], 14), ['#7ab86a', '#d0f088'], 'yaprak', [x, y, z], null, s)); ada(-1.12, .95, -.5, 1.05); ada(1.36, .72, -.45, .85); L.push(...agacK(-1.12, -.5, .62, '#e07aa0', '#ffc8d8').map(p => (p.k[1] += .98, p)), ...agacK(1.36, -.45, .45, '#e8a040', '#ffe08a').map(p => (p.k[1] += .75, p)));
      L.push(P(g.boru([[-.85, .92, -.42], [-.5, .56, -.40], [-.12, .35, -.30]], .03, 14), '#e8c890', 'kumas'), P(g.boru([[-.85, 1.10, -.42], [-.5, .74, -.40], [-.12, .53, -.30]], .018, 14), '#e8c890', 'kumas'));
      [[-1.2, .05, .2, .26], [-.98, .02, .38, .20], [1.18, .05, .30, .27], [.95, .0, .48, .2], [1.4, 0, .1, .2]].forEach(p => L.push(P(g.top(p[3], 12, 8), ['#d8e4ff', '#ffffff'], 'duz', [p[0], p[1], p[2]], null, [1.2, .8, 1]))); L.push(...[-.66, .72].flatMap((x, i) => [P(g.sil(.02, .02, .5, 6), '#fff0d0', 'agacY', [x, .28, .30 - i * .1]), ...[0, 1, 2, 3].map(j => P(g.kabar('M50 50L50 6L90 28Z', .06, .03), ['#ff6a8a', '#ffd84a', '#5ad0f0', '#a87af0'][j], 'kumas', [x, .54, .33 - i * .1], [0, 0, j * PI / 2], .19))]));
      return L;
    },
    kor() {
      const L = taban(['#5a2c38', '#a8564a'], ['#2c1a34', '#7a3a40'], 6.3, 'tas').concat(serp(['#ff9a4a', '#6a3040', '#8a4a48'], 18, 11, 'tas')), g = G();
      L.push(P(g.lathe([[1.0, 0], [.86, .22], [.62, .66], [.44, 1.08], [.36, 1.34], [.28, 1.36], [.22, 1.24]], 13), ['#5a2a3a', '#a85a4c'], 'tas', [0, .02, -.48]), P(g.sil(.27, .24, .1, 16), '#fff09a', 'isik', [0, 1.27, -.48]));
      [[[[.10, 1.36, -.22], [.18, 1.0, -.04], [.10, .66, .16], [.24, .30, .36], [.20, .09, .62]], .085], [[[-.18, 1.36, -.24], [-.34, .98, -.02], [-.46, .58, .12], [-.60, .20, .30]], .06], [[[.32, 1.30, -.40], [.56, .84, -.22], [.76, .36, -.02]], .055]].forEach(p => L.push(P(g.boru(p[0], p[1] * 1.45, 18), '#ff7a1c', 'isik'), P(g.boru(p[0].map(q => [q[0], q[1] + .012, q[2] + .045]), p[1] * .85, 18), '#ffe06a', 'isik')));
      L.push(P(g.sil(.46, .46, .035, 24), '#ff8a24', 'isik', [.26, .062, .74], null, [1.15, 1, .6]), P(g.sil(.34, .34, .035, 24), '#ffe06a', 'isik', [.26, .072, .75], null, [1.15, 1, .55]), tasK(-1.06, .12, -.1, .25, ['#4a2434', '#8a4a48']), tasK(1.12, .12, .05, .28, ['#4a2434', '#8a4a48']), tasK(-.98, .08, .50, .17, ['#4a2434', '#8a4a48']));
      /* fırın evi */
      L.push(P(g.top(.34, 16, 10), ['#c85a3a', '#ffa868'], 'tas', [-1.0, .18, .16], null, [1, 1.05, .9]), P(g.kabar('M12 96L12 44C14 16 32 6 50 6C68 6 86 16 88 44L88 96Z', .1, .06), '#ffd24a', 'isik', [-.97, .18, .44], null, [.15, .16, .6]), P(g.sil(.07, .09, .4, 10), '#a84a38', 'tas', [-1.12, .60, .06])); [[-.45, .62], [.95, .5], [1.2, -.4]].forEach((p, i) => L.push(P(new THREE.ConeGeometry(.09, .42 + i * .08, 7), ['#3a2030', '#ff9a4a'], 'tas', [p[0], .22, p[1]], [0, 0, i * .2 - .2])));
      return L;
    },
    kale() {
      const L = taban(['#6a4a94', '#c88ad0'], ['#2c2050', '#7a5490'], 7.7).concat(serp(['#ffd45a', '#ff9ad0', '#d0b0ff'], 24, 13, '#8a5ab8')), g = G(), tas = ['#a88ac8', '#f0dcf4'];
      const sapka = (x, y, z, r, h, e, a, b) => L.push(P(g.sil(r * 1.75, r * 1.8, .06, 26), a, 'kumas', [x, y, z], [0, 0, e * .5]), P(g.lathe([[r * 1.18, 0], [r * .95, h * .38], [r * .52, h * .72], [r * .16, h * .97], [0, h]], 18), [a, b], 'kumas', [x, y + .02, z], [0, 0, e]), P(g.halka(r * 1.14, .045, 8, 28), '#ffd24a', 'altin', [x - e * .05, y + .07, z], [PI / 2, e * .8, 0]), P(g.top(r * .22, 10, 8), '#ffe04a', 'altin', [x - sin(e) * h, y + cos(e) * h + .04, z]));
      const kule = (x, z, r, h) => { L.push(P(g.lathe([[r * 1.15, 0], [r, .1], [r * .96, h * .8], [r * 1.14, h * .9], [r * 1.14, h], [0, h]], 16), tas, 'tas', [x, .04, z])); L.push(P(g.kabar('M20 96L20 40C22 14 78 14 80 40L80 96Z', .08, .06), ['#ffb84a', '#fff0a8'], 'isik', [x, h * .62, z + r * .98], null, [r * .26, r * .42, .6])); };
      kule(-.80, -.35, .22, .85); kule(.82, -.38, .24, 1.05); kule(0, -.62, .36, 1.35); L.push(P(g.kutu(1.45, .58, .3), tas, 'tas', [0, .30, -.22])); for (let i = 0; i < 5; i++) L.push(P(g.kutu(.17, .15, .32), '#e4ccec', 'tas', [-.60 + i * .30, .64, -.22]));
      L.push(P(g.kabar('M12 96L12 44C14 16 32 6 50 6C68 6 86 16 88 44L88 96Z', .1, .06), ['#7a3e3a', '#b8684a'], 'agacY', [0, .26, -.04], null, [.24, .27, .6]), P(new THREE.TorusGeometry(.24, .045, 8, 18, PI), '#ffd24a', 'altin', [0, .28, .0]), P(g.top(.04, 8, 6), '#ffd24a', 'altin', [.09, .22, .05]));
      sapka(-.80, .92, -.35, .24, .62, .22, '#c83a78', '#ff9ac0'); sapka(.82, 1.12, -.38, .26, .70, -.26, '#2a8a9a', '#7ae8e0'); sapka(0, 1.42, -.62, .40, 1.0, .20, '#4a24a0', '#a878ff');
      L.push(P(g.kabar('M50 4L62 38L98 38L70 60L80 96L50 74L20 96L30 60L2 38L38 38Z', .06, .06), '#ffe04a', 'altin', [-.05, 1.74, -.24], [-.2, 0, .1], .11), ...agacK(-1.2, .22, .55, '#8a3a9a', '#f08ad0'), ...agacK(1.22, .20, .6, '#5a3aa8', '#b08af0'), ...mantar(-.62, .52, .6, '#8a5af0', '#d8b8ff'));
      return L;
    }
  };
  /* canlanan küçük parçalar */
  const OYNAK = {
    koy: () => [[IKON.or([P(G().top(.11, 10, 8), '#ff8a4a', 'duz', [0, 0, 0], null, [1.3, .7, 1]), P(G().top(.03, 6, 5), '#2a1430', 'isik', [-.05, .09, .06]), P(G().top(.03, 6, 5), '#2a1430', 'isik', [.05, .09, .06]), P(G().top(.05, 8, 6), '#ffa060', 'duz', [-.17, .03, .05]), P(G().top(.05, 8, 6), '#ffa060', 'duz', [.17, .03, .05])], 4), (o, t) => { o.position.set(-.25 + .28 * sin(t * .9), .12 + .02 * Math.abs(sin(t * 9)), .92); o.rotation.z = .08 * sin(t * 9); }]],
    ocak: () => [[IKON.or([P(G().kutu(.34, .20, .30), ['#7a4a3a', '#c08a54'], 'agac', [0, .16, 0]), P(G().kristal(.09, .28), '#5ae6f2', 'kristal', [-.06, .30, 0], [0, 0, .3]), P(G().kristal(.09, .26), '#ff8ad8', 'kristal', [.07, .29, .03], [0, 0, -.3]), ...[-1, 1].map(s => P(G().sil(.06, .06, .34, 10), '#d8d0f0', 'altin', [s * .10, .05, 0], [PI / 2, 0, 0]))], 4), (o, t) => { const k = .5 + .5 * sin(t * .7), z = kar(-.05, .85, k); o.position.set(.03 + z * z * .33, .09, z); o.rotation.y = PI / 2 + z * .5; }]],
    gok: () => [[IKON.or([0, 1, 2, 3].flatMap(i => [P(G().kutu(.05, .72, .04), '#a86a44', 'agacY', [cos(i * PI / 2) * .36, sin(i * PI / 2) * .36, 0], [0, 0, i * PI / 2 - PI / 2]), P(G().kutu(.19, .52, .03), ['#ff6a8a', '#ffd84a', '#5ad0f0', '#a87af0'][i], 'kumas', [cos(i * PI / 2) * .45 - sin(i * PI / 2) * .10, sin(i * PI / 2) * .45 + cos(i * PI / 2) * .10, .01], [0, 0, i * PI / 2 - PI / 2])]).concat(P(G().top(.08, 10, 8), '#ffd24a', 'altin', [0, 0, .04])), 4), (o, t) => { o.position.set(.22, 1.12, -.14); o.rotation.set(-.12, 0, t * .9); }],
      [IKON.or(IKON.SIMGE.ucurtma().slice(0, 3), 5), (o, t) => { o.scale.setScalar(.24); o.position.set(-.45 + .12 * sin(t * .8), 1.85 + .10 * sin(t * 1.3), -.2); o.rotation.z = .3 * sin(t * .8) + .2; }]],
    kor: () => [0, 1, 2].map(i => [IKON.or([P(G().top(.2, 10, 8), ['#8a6a8a', '#e8c8c8'], 'duz'), P(G().top(.14, 10, 8), ['#8a6a8a', '#e8c8c8'], 'duz', [.16, .03, .03]), P(G().top(.13, 10, 8), ['#8a6a8a', '#e8c8c8'], 'duz', [-.15, .02, .04])], 4), (o, t) => { const k = (t * .22 + i / 3) % 1; o.position.set(.12 * sin(k * 5 + i), 1.42 + k * 1.0, -.48); o.scale.setScalar(Math.max(.01, (.35 + k) * (1 - yum(.75, 1, k)))); }]),
    kale: () => [[IKON.or([P(G().top(.13, 14, 10), '#fffaf0', 'isik', null, null, [1.3, 1, .4]), P(G().top(.075, 10, 8), '#7a3ae0', 'isik', [0, 0, .05], null, [1, 1, .5]), P(G().top(.04, 8, 6), '#1c0c30', 'isik', [0, 0, .09], null, [1, 1, .5])].map((p, i) => (p.ince = i > 0, p)), 4), (o, t) => { const k = t % 4.2; o.position.set(-.02, 1.54, -.16); o.rotation.x = -.15; o.scale.set(1, kis(Math.abs(k - .12) / .10, .08, 1), 1); o.children[0].rotation.y = .3 * sin(t * .7); }]]
  };
  const hale = (renk, boy, guc) => { const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uR: { value: new THREE.Color(renk) }, uG: { value: guc } }, vertexShader: 'varying vec2 q; void main(){ q=uv*2.-1.; vec4 v=modelViewMatrix*vec4(0.,0.,0.,1.); v.xy+=position.xy*length(modelMatrix[0].xyz); gl_Position=projectionMatrix*v; }', fragmentShader: 'varying vec2 q; uniform vec3 uR; uniform float uG; void main(){ float d=1.-min(length(q),1.); gl_FragColor=vec4(uR,d*d*uG);\n#include <colorspace_fragment>\n}' }), a = new THREE.Mesh(new THREE.PlaneGeometry(boy, boy), m); a.guc = m.uniforms.uG; a.frustumCulled = false; return a; };
  /* ---------- sahne ---------- */
  const PUF = 11, YOLN = 5; let puf = null, yol = null; const ADA = {};
  const kapaliBoya = u => IKON.boya(`{ float r=smoothstep(-.35,.25,uCan*2.6-length(p.xz)-.25), l=dot(c,vec3(.30,.55,.15)); c=mix(mix(c,l*vec3(.70,.60,1.10)+vec3(.05,.03,.12),.66),c,r); c+=vec3(1.,.85,.5)*r*(1.-r)*1.6*step(.001,uCan)*step(uCan,.999); if(uCan<.5) isl*=.3; }`, { uCan: u });
  async function kur() {
    if (S) return; const s = new THREE.Scene(); B = gok(); s.add(B); kam = new THREE.PerspectiveCamera(FOV, 1.33, 5, 80); kam.position.set(0, sin(EGIM) * UZ, cos(EGIM) * UZ); kam.lookAt(0, 0, 0); kam.updateMatrixWorld();
    for (const ad of SIRA) {
      const A = ADA[ad] = { ad, can: { value: 1 }, grup: new THREE.Group(), oynak: [], zip: 0, sars: 0, faz: SIRA.indexOf(ad) * 1.3, ortu: 0, gx: 0, gy: 0 }; const mal = kapaliBoya(A.can); A.ic = new THREE.Group(); A.grup.add(A.ic); A.ic.add(IKON.or(YAP[ad](), 5, mal)); await MV.nefes();
      (OYNAK[ad] ? OYNAK[ad]() : []).forEach(([o, f]) => { o.children[0].material = mal; A.ic.add(o); A.oynak.push([o, f]); });
      A.hale = hale(RENK[ad], 6.2, .5); A.hale.position.set(0, .2, -1.4); A.grup.add(A.hale);
      A.halka = new THREE.Group(); { const h = IKON.or([P(G().halka(1.76, .07, 10, 64), '#ffd23a', 'isik', null, [PI / 2, 0, 0])], 5); A.halka.add(h); A.halka.position.y = -.12; } A.grup.add(A.halka);
      const bas = IKON.model(DEV[ad]); bas.scale.setScalar(.34); A.bas = new THREE.Group(); A.bas.add(bas); A.bas.position.set(-.92, .42, .78); A.ic.add(A.bas); A.isik = IKON.or([P(G().kristal(.17, .62), [RENK[ad], '#fffbe0'], 'kristal')], 5); A.grup.add(A.isik); A.isikH = hale(RENK[ad], 1.7, .8); A.isik.add(A.isikH);
      A.goz = IKON.or([-1, 1].flatMap(q => [P(G().top(.15, 14, 10), '#fffbe0', 'isik', [q * .22, 0, 0], [0, 0, -q * .15], [1, 1.2, .4]), Object.assign(P(G().top(.085, 12, 8), '#2a1430', 'isik', [q * .20, -.02, .06], null, [1, 1.2, .4]), { ince: true }), Object.assign(P(G().top(.03, 8, 6), '#ffffff', 'isik', [q * .20 - .03, .04, .10]), { ince: true })]), 5); A.goz.position.set(0, .62, 1.15); A.grup.add(A.goz); s.add(A.grup); await MV.nefes();
    }
    /* örten bulutlar: rengi alttan sızar */
    const pg = IKON.birles([P(G().top(.42, 11, 8), '#ffffff', 'duz'), P(G().top(.32, 9, 6), '#ffffff', 'duz', [.36, -.07, .04]), P(G().top(.30, 9, 6), '#ffffff', 'duz', [-.36, -.08, .05]), P(G().top(.24, 8, 6), '#ffffff', 'duz', [.10, .20, .12])]), pm = IKON.boya('isl=.1; c=mix(c,vec3(.50,.40,.80),smoothstep(.05,-.35,p.y)*.35);'); puf = new THREE.InstancedMesh(pg, pm, PUF * 6); puf.frustumCulled = false; for (let i = 0; i < PUF * 6; i++) puf.setColorAt(i, ck.set('#fff')); MV.konturEkle(puf, 4, { renk: '#5a4088' }); s.add(puf);
    yol = new THREE.InstancedMesh(new THREE.SphereGeometry(.115, 12, 9), MV.boya({ desen: 'duz=.75; c=mix(c,vec3(1.),smoothstep(.02,.09,p.y)*.6);', isl: .4 }), YOLN * 6); yol.frustumCulled = false; for (let i = 0; i < YOLN * 6; i++) yol.setColorAt(i, ck.set('#fff')); MV.konturEkle(yol, 3); s.add(yol);
    /* yuva ağacı */
    agac = new THREE.Group(); { const g = G(), L = taban(['#4a9a50', '#b0e068'], ['#5a3850', '#a8705a'], 3.3).concat(serp(['#ffc0d0', '#ffffff', '#ffd45a'], 26, 17)); L.push(P(g.lathe([[.62, 0], [.40, .16], [.30, .45], [.36, .72], [.62, .92]], 16), ['#6a3e2c', '#b07a4c'], 'agacY')); for (let i = 0; i < 9; i++) { const a = i / 9 * 2 * PI + .2; if (sin(a) < .5) L.push(P(g.boru([[cos(a) * .28, .55, sin(a) * .28], [cos(a) * .60, .92, sin(a) * .60], [cos(a) * .86, 1.18, sin(a) * .86]], .075, 10), ['#7a4a32', '#b88452'], 'agacY')); if (sin(a) < .55) L.push(...tac(cos(a) * 1.02, 1.30 + (sin(a) < 0 ? .22 : 0), sin(a) * .92, .27, i % 2 ? '#e0688a' : '#d8587a', i % 2 ? '#ffc0cc' : '#ffa8c0')); } agac.add(IKON.or(L, 5)); agac.hale = hale('#ffd98a', 5.4, .55); agac.hale.position.set(0, 1.2, -1.2); agac.add(agac.hale); s.add(agac); }
    try { if (window.YUMURTA) { yumurta = YUMURTA.olustur({ catlak: 0 }); yumurta.grup.position.set(0, .98, 0); yumurta.grup.scale.setScalar(.78); agac.add(yumurta.grup); } } catch (e) { MV.hata(e, 'harita yumurta'); yumurta = null; } if (!yumurta) { const o = IKON.model('yumurta'); o.scale.setScalar(.55); o.position.y = 1.45; agac.add(o); }
    S = s; dom(); await karakterler();
  }
  async function karakterler() {
    const al = async ad => { try { if (window.GA && GA.karakter) return await GA.karakter(ad); if (ad === 'feza' && window.FEZA && FEZA.kur) { await FEZA.yukle(); return FEZA.kur(); } if (window.DOST) return DOST.kur(ad); } catch (e) { MV.hata(e, 'harita ' + ad); } return null; };
    feza = await al('feza'); if (feza) S.add(feza.grup); piril = await al('piril'); if (piril) { S.add(piril.grup); oyna(piril, 'uc'); }
  }
  const oyna = (k, a) => { try { if (k) k.oynat ? k.oynat(a) : k.anim(a); } catch (e) { MV.hata(e, 'harita hareket ' + a); } };
  /* ---------- düğmeler, yıldızlar, el ---------- */
  function dom() {
    kok = document.createElement('div'); kok.id = 'hr'; kok.style.pointerEvents = 'auto'; kok.style.touchAction = 'none'; document.body.appendChild(kok); kok.addEventListener('pointerdown', dokun);
    const dg = (s, ad, f) => { const d = document.createElement('div'); d.className = 'ar-d ' + s; d.setAttribute('data-dugme', ad); d.appendChild(IKON.dugme(ad, 96)); d.addEventListener('pointerdown', e => { e.stopPropagation(); d.classList.add('bas'); }); d.addEventListener('pointerup', e => { e.stopPropagation(); d.classList.remove('bas'); if (!secildi) { cal('dugme'); f(); } }); ['pointercancel', 'pointerleave'].forEach(x => d.addEventListener(x, () => d.classList.remove('bas'))); kok.appendChild(d); return d; };
    dg('hr-canta', 'canta', () => { bos = 0; if (window.OYUN && OYUN.git) OYUN.git('canta'); else if (window.CANTA) CANTA.ac(); }); dg('hr-ev', 'ev', () => { if (window.OYUN && OYUN.giris) OYUN.giris(); else if (window.GIRIS) { HARITA.kapat(); GIRIS.ac(); } });
    SIRA.forEach(ad => { const y = document.createElement('div'); y.className = 'yil'; y.style.pointerEvents = 'none'; kok.appendChild(y); ADA[ad].yil = y; }); elD = document.createElement('div'); elD.className = 'el'; elD.style.pointerEvents = 'none'; elD.innerHTML = IKON.el(); kok.appendChild(elD);
  }
  function yildizYaz(A) { const b = A.b, y = A.yil, k = b.bitti ? (b.yildiz | 0) + '/' + (b.kademe || 1) : ''; if (y.k === k) return; y.k = k; y.innerHTML = ''; if (!b.bitti) return; for (let i = 0; i < 3; i++) y.appendChild(IKON.ad(i < b.yildiz ? 'yildiz' : 'yildizBos', 40)); if (b.kademe > 1) { const c = IKON.ad(b.kademe > 2 ? 'kilicA' : 'kilicG', 48); c.classList.add('kad'); y.appendChild(c); } }
  /* ---------- yerleşim ---------- */
  function yerles() {
    if (!S) return; const w = MV.en || innerWidth, h = MV.boy || innerHeight, o = w / h; dz = DUZEN.find(d => o >= d.en); kam.aspect = o; kam.updateProjectionMatrix(); B.material.uniforms.uO.value = o; const cap = dz.en === 0 ? Math.min(w * .33, h * .215) : h * dz.r; olcek = Math.min(cap, w * .25 * (dz.en ? 1 : 2)) / h * GB / 3.0;
    const koy = (g, p) => { g.position.copy(sag).multiplyScalar((p[0] - .5) * GB * o).addScaledVector(yuk, (.5 - p[1]) * GB); return g.position; };
    SIRA.forEach(a => { const A = ADA[a], p = dz.y[a]; A.ev = koy(A.grup, p).clone(); A.px = p[0] * w; A.py = p[1] * h; A.pr = olcek * 1.5 * h / GB; A.grup.scale.setScalar(olcek); if (A.yil) A.yil.style.setProperty('--ys', Math.round(kis(A.pr * .27, 20, 40)) + 'px'); }); koy(agac, dz.agac); agac.ev = agac.position.clone(); agac.scale.setScalar(olcek * .78); B.material.uniforms.uM.value.set(dz.agac[0], 1 - dz.agac[1] + .08);
    /* ışık yolu: ada kenarından ada kenarına yaylanan toplar; son parça yuvaya */
    yol.P = []; for (let i = 0; i < 6; i++) { const a = ADA[SIRA[i]].ev, b = i < 5 ? ADA[SIRA[i + 1]].ev : agac.ev, d = V().subVectors(b, a), u = d.length(), k = kis(1.62 * olcek / u, 0, .44); for (let j = 0; j < YOLN; j++) { const e = kar(k, 1 - k, (j + .5) / YOLN); yol.P.push(V().copy(a).addScaledVector(d, e).addScaledVector(yuk, sin(e * PI) * -.34 * olcek - .1).add(V(0, -.2, 0))); } }
  }
  const ayak = (A, v) => v.set(.02, .07, .82).multiplyScalar(olcek).add(A.grup.position);
  /* ---------- aç / kapat ---------- */
  const HARITA = window.HARITA = {
    sira: SIRA, renk: RENK, get acik() { return acik; },
    async ac(o) {
      o = o || {}; if (o.yeni === true || o.yeni && SIRA.indexOf(o.yeni) < 0) o.yeni = null; kuruyor = kuruyor || kur(); await kuruyor; const K = window.KAYIT || {}, d = K.oku ? K.oku() : {};
      SIRA.forEach((a, i) => { const A = ADA[a]; A.b = K.bolum ? K.bolum(a) : { bitti: false, yildiz: 0 }; A.ac = K.acik ? !!K.acik(a) : i === 0; A.yeni = o.yeni === a; A.can.value = A.ac && !A.yeni ? 1 : 0; A.ortu = A.ac && !A.yeni ? 0 : 1; A.zip = A.sars = 0; yildizYaz(A); A.bas.visible = A.isik.visible = !!A.b.bitti; A.goz.visible = !A.ac || A.yeni; });
      simdi = SIRA.find(a => ADA[a].ac && !ADA[a].b.bitti) || (SIRA.indexOf(d.son) >= 0 ? d.son : 'kale'); if (!ADA[simdi].ac) simdi = 'orman'; const n = SIRA.filter(a => ADA[a].b.bitti).length; if (yumurta && yumurta.evre) yumurta.evre(n); B.material.uniforms.uI.value = n / 6;
      fenerYap(Math.min(9, (d.para || 0) / 50 | 0)); if (feza && window.GA && GA.giydir) GA.giydir(feza); yerles(); t = 0; bos = 0; secildi = false; ucus = null; yeniA = null;
      const y0 = o.yeni ? ADA[SIRA[Math.max(0, SIRA.indexOf(o.yeni) - 1)]] : ADA[simdi]; konum(y0); if (o.yeni) yeniA = { A: ADA[o.yeni], t: 0, k: y0, e: 0 };
      sozSec(o); acik = true; HARITA._bekle = 0; kok.classList.add('acik'); if (window.MUZIK && MUZIK.calis) try { MUZIK.calis('harita'); } catch (e) { } kare(1 / 60);
    },
    kapat() { if (!acik) return; acik = false; kok.classList.remove('acik'); },
    sec(a) { sec(ADA[a]); }, yer(a) { const A = ADA[a]; return { x: A.px, y: A.py, r: A.pr }; },
    bilgi() { return { acik, simdi, secildi, ucus: !!ucus, yeni: !!yeniA }; }
  };
  function fenerYap(n) { if (fener && fener.n === n) return; if (fener) { agac.remove(fener); fener.traverse(m => m.geometry && m.geometry.dispose()); fener = null; } if (!n) return; const L = [], R = ['#ffb84a', '#ff7a9a', '#5ad8f0', '#a8e060', '#c08af8']; for (let i = 0; i < n; i++) { const a = PI * (.08 + .84 * ((i * 4) % 9) / 8), x = cos(a) * (1.02 + (i % 3) * .08), z = sin(a) * .55 + .35, y = .74 - (i % 3) * .13; L.push(P(G().top(.085, 10, 8), [R[i % 5], '#fff4c0'], 'isik', [x, y, z], null, [1, 1.2, 1]), Object.assign(P(G().sil(.05, .05, .035, 8), '#7a3a4a', 'duz', [x, y + .11, z]), { ince: true }), Object.assign(P(G().sil(.010, .010, .3, 5), '#7a3a4a', 'duz', [x, y + .26, z]), { ince: true })); } fener = IKON.or(L, 4); fener.n = n; agac.add(fener); }
  const KN = V(); let konA = null, hopT = 9; function konum(A) { konA = A; ayak(A, KN); }
  /* ---------- dokunma ---------- */
  function dokun(e) {
    e.preventDefault(); if (!acik || secildi || KAYIP.durumu === 'canta') return; bos = 0; elD.style.display = 'none'; const x = e.clientX, y = e.clientY; let en = null, eu = 1.35; SIRA.forEach(a => { const A = ADA[a], u = Math.hypot(x - A.px, (y - A.py + A.pr * .15) * .9) / A.pr; if (u < eu) { eu = u; en = A; } });
    if (en) return sec(en); const p = v0.copy(agac.position).addScaledVector(yuk, olcek * 1.1).project(kam); if (Math.hypot(x - (p.x * .5 + .5) * MV.en, y - (.5 - p.y * .5) * MV.boy) < ADA.orman.pr) { titre = 1; cal('yumurta'); if (yumurta && yumurta.oyna) yumurta.oyna('zipla'); }
  }
  function sec(A) {
    if (!A || secildi) return; if (yeniA && yeniA.t < 2.2) { yeniA.hiz = 3; if (A !== yeniA.A) return; }
    if (!A.ac) { A.sars = 1; cal('gulme', { guc: .7 }); cal('puf'); ADA[simdi].zip = 1; bos = 4.2; return; }                  // kapalı: gözler büyür, bulut sallanır; ardından el açık olanı gösterir
    secildi = true; A.zip = 1; cal('esyaNadir'); if (yeniA) { yeniA.A.can.value = 1; yeniA.A.ortu = 0; yeniA = null; } ucus = { A, k: KN.clone(), t: 0, sure: konA === A ? .62 : .95, yakin: konA === A, bitti: false }; oyna(feza, konA === A ? 'sevin1' : 'suzul');
  }
  function git(ad) { if (window.OYUN && OYUN.bolum) OYUN.bolum(ad); else OLAY.emit('haritaSec', { ad }); }
  /* söz ile el aynı anda: 'parlayan adaya dokun'; dokunmazsa 9 sn'de bir yeniden */
  let sozK = null, elA = null, sozN = 0;
  function sozSec(o) { const D = window.KAYIT && KAYIT.oku ? KAYIT.oku().ders || {} : {}, bul = k => SIRA.find(a => ADA[a].ac && ADA[a].b.bitti && ADA[a].b.kademe === k); sozN = 0; elA = null; sozK = 'harita1'; if (o.yeni || KAYIP.bayrak.atla && !KAYIP.bayrak.ders) return; const u = !D.og_harita3 && bul(3), g = !D.og_harita2 && bul(2); if (u) { sozK = 'harita3'; elA = u; } else if (g) { sozK = 'harita2'; elA = g; } }
  function sozAdim() { if (!acik || secildi || yeniA || !sozK || KAYIP.durumu !== 'harita' || !window.ANLATICI) return; if (sozN < 3 && bos > (sozN ? 14 : t > 2.5 ? .5 : 1)) { if (sozN) sozK = 'harita1', elA = null; if (!ANLATICI.soyle(sozK, { oncelik: 2 }) && t < 25) return; sozN++; bos = 5.01; if (elA) try { KAYIT.oku().ders['og_' + sozK] = 1; KAYIT.yaz(); } catch (e) { } } }

  /* ---------- her kare ---------- */
  function kare(dt) {
    t += dt; bos += dt; sozAdim(); if (secildi && !(ucus && !ucus.bitti)) { HARITA._bekle += dt; if (HARITA._bekle > 6) { HARITA._bekle = 0; secildi = false; ucus = null; } }
    B.material.uniforms.uT.value = t; titre = Math.max(0, titre - dt * 1.6); agac.position.copy(agac.ev).addScaledVector(yuk, .05 * sin(t * .8)); agac.rotation.z = .05 * sin(titre * 20) * titre; agac.hale.guc.value = .5 + .12 * sin(t * 2.1); if (yumurta && yumurta.guncelle) yumurta.guncelle(dt); if (yumurta && yumurta.oyna && !titre && t % 7 < dt) yumurta.oyna('titre');
    /* yeni açılan diyar: bulut dağılır, renk ortadan yayılır, Feza uçar */
    if (yeniA) { const y = yeniA; y.t += dt * (y.hiz || 1); const p = y.t; if (p > .7 && !y.e) { y.e = 1; cal('puf'); cal('esyaNadir'); y.A.zip = 1; } y.A.ortu = 1 - yum(.6, 1.5, p); y.A.can.value = yum(.8, 1.9, p) * .998; if (p > 1.2 && y.e === 1) { y.e = 2; ucus = { A: y.A, k: KN.clone(), t: 0, sure: 1.1, gosteri: true }; oyna(feza, 'suzul'); } if (p > 2.6) { y.A.can.value = 1; y.A.goz.visible = false; yeniA = null; } }
    let n = 0; SIRA.forEach((a, i) => {
      const A = ADA[a], suan = a === simdi && !(yeniA && yeniA.t < 1.6); A.zip = Math.max(0, A.zip - dt * 1.9); A.sars = Math.max(0, A.sars - dt * 1.1); const z = sin((1 - A.zip) * PI) * (A.zip > 0 ? 1 : 0);
      A.grup.position.copy(A.ev).addScaledVector(yuk, .055 * sin(t * .9 + A.faz) + z * .16); A.ic.scale.set(1 + z * .05, 1 - z * .04 + (A.zip > 0 ? .06 * sin(A.zip * 18) * A.zip : 0), 1 + z * .05); A.ic.rotation.set(0, .05 * sin(t * .4 + A.faz) + .10 * sin(A.sars * 26) * A.sars, 0); for (const [o, f] of A.oynak) f(o, t + A.faz);
      A.hale.guc.value = A.ac ? .30 + (suan ? .20 + .12 * sin(t * 4) : 0) : .62 + .16 * sin(t * 1.4 + A.faz); A.halka.visible = suan && !secildi; if (suan) { const k = 1 + .045 * sin(t * 5.2); A.halka.scale.set(k, 1, k); }
      if (A.b.bitti) { A.bas.rotation.set(-.35, .25 * sin(t * 1.3 + A.faz), .16 * sin(t * 3.1 + A.faz)); A.bas.position.y = .42 + .05 * Math.abs(sin(t * 3.1 + A.faz)); A.isik.position.set(1.12, .52 + .07 * sin(t * 1.9 + A.faz), .82); A.isik.rotation.y = t * .9 + A.faz; }
      if (A.goz.visible && A.ortu < .35) A.goz.visible = false; if (A.goz.visible) { const q = (t * .9 + A.faz * 2.7) % 4.6, k = q < .14 ? .12 : 1; A.goz.scale.set(1 + A.sars * .6, k * (1 + A.sars * .8) * Math.max(.01, yum(.25, .8, A.ortu)), 1); A.goz.position.set(.14 * sin(t * .5 + A.faz), .55 + .05 * sin(t * 1.1 + A.faz), 1.16); A.goz.rotation.x = -.5; }
      for (let j = 0; j < PUF; j++) { const s = A.ortu; if (s < .01) ob.scale.setScalar(0); else { const h = j < 7, ac = h ? j / 7 * 2 * PI + .22 : (j - 7) / 4 * 2 * PI + .5, R = (h ? 1.36 : .66) + (1 - s) * 1.7 + .05 * sin(t * .8 + j * 2.1) + A.sars * .20 * sin(t * 26 + j * 1.9); ob.position.set(cos(ac) * R, (h ? .14 : .70) + .05 * sin(t * 1.1 + j * 1.7) + (1 - s) * .5, sin(ac) * R * .92 - (h ? 0 : .25)).multiplyScalar(olcek).add(A.grup.position); ob.rotation.set(0, sin(j * 3.3) * .5, 0); ob.scale.setScalar(olcek * yum(0, .45, s) * ((h ? 1.0 : 1.05) + .14 * sin(j * 5.1) + .03 * sin(t * 1.4 + j))); } ob.updateMatrix(); puf.setMatrixAt(n, ob.matrix); if (s > .01) puf.setColorAt(n, ck.set('#e6dcff').lerp(v1c.set(RENK[a]), .16 + .14 * (j % 3))); n++; }
      if (A.b.bitti) A.yil.style.transform = 'translate(' + A.px.toFixed(1) + 'px,' + (A.py + A.pr * .62 - (.055 * sin(t * .9 + A.faz) + z * .16) * MV.boy / GB).toFixed(1) + 'px)';
    }); puf.instanceMatrix.needsUpdate = true; if (puf.instanceColor) puf.instanceColor.needsUpdate = true;
    /* ışık yolu */
    for (let i = 0; i < 6; i++) { const dolu = i < 5 ? ADA[SIRA[i]].b.bitti && ADA[SIRA[i + 1]].ac : ADA.kale.b.bitti, sonr = dolu && yeniA && SIRA[i + 1] === yeniA.A.ad; for (let j = 0; j < YOLN; j++) { const q = i * YOLN + j, a = dolu && (!sonr || yeniA.t > .1 + j * .11), k = a ? 1 + .55 * Math.pow(Math.max(0, sin(t * 2.6 - (i * YOLN + j) * .42)), 6) : .62; ob.position.copy(yol.P[q]).addScaledVector(yuk, .03 * sin(t * 1.5 + q * .8)); ob.rotation.set(0, 0, 0); ob.scale.setScalar(olcek * k * 1.0); ob.updateMatrix(); yol.setMatrixAt(q, ob.matrix); yol.setColorAt(q, ck.set(a ? '#ffc42e' : '#9a86c8')); } } yol.instanceMatrix.needsUpdate = true; yol.instanceColor.needsUpdate = true;
    /* Feza ve Pırıl */
    if (ucus) { const u = ucus; u.t += dt; const p = kis(u.t / u.sure, 0, 1), e = p * p * (3 - 2 * p); ayak(u.A, v1); KN.lerpVectors(u.k, v1, e).addScaledVector(yuk, sin(e * PI) * (u.yakin ? .55 : 1.25) * olcek); u.yon = v1.x - u.k.x; if (p >= 1 && !u.bitti) { u.bitti = true; konA = u.A; u.A.zip = .8; cal('zipla'); if (u.gosteri) { ucus = null; oyna(feza, 'sevin1'); hopT = 1.8; } else { HARITA._bekle = 0; git(u.A.ad); } } } else if (konA) ayak(konA, KN);
    if (feza) { hopT -= dt; if (!ucus && !secildi && hopT < 0) { hopT = 3.4; oyna(feza, ['sevin2', 'sevin1', 'sevin3'][(t / 3.4 | 0) % 3]); } const g = feza.grup, s = olcek * .74; g.position.copy(KN); g.scale.setScalar(s * (g.s0 || (g.s0 = 1))); const hy = ucus && !ucus.yakin ? kis(ucus.yon * .5, -1, 1) * 1.05 : .12; g.rotation.y = MV.yak(g.rotation.y, hy, 9, dt); try { feza.hareketHizi = 0; feza.guncelle(dt, 0, 0); } catch (h) { MV.hata(h, 'harita feza'); } }
    if (piril) { const g = piril.grup, a = t * .8; v0.copy(KN).add(v1.set(cos(a) * 1.15, 1.02 + .14 * sin(t * 2.2), sin(a) * .55 - .15).multiplyScalar(olcek)); const ox = g.position.x; if (t < .05) g.position.copy(v0); else g.position.lerp(v0, 1 - Math.exp(-5 * dt)); g.scale.setScalar(olcek * .50); const vx = (g.position.x - ox) / Math.max(dt, 1e-3); g.rotation.y = MV.yak(g.rotation.y, kis(vx * .8, -1.1, 1.1), 5, dt); try { piril.guncelle(dt, 0, 0); } catch (h) { MV.hata(h, 'harita piril'); } }
    /* el: 5 sn dokunulmazsa sıradaki diyarı gösterir */
    const H = ADA[elA || simdi], g = bos > 5 && !secildi && !yeniA && KAYIP.durumu !== 'canta'; elD.style.display = g ? 'block' : 'none'; if (g) { const k = .5 + .5 * sin(t * 5.2); elD.style.transform = 'translate(' + (H.px + H.pr * (.30 + .12 * k)).toFixed(1) + 'px,' + (H.py + H.pr * (.18 + .14 * k)).toFixed(1) + 'px) rotate(-14deg) scale(' + (1 - .06 * (1 - k)).toFixed(3) + ')'; }
  }
  const v1c = new THREE.Color();
  KAYIP.sistem('harita', { sira: 79, herKare: dt => { if (acik && KAYIP.durumu !== 'mola') kare(Math.min(dt, .05)); }, boyut: () => { if (S) { yerles(); if (acik && konA) konum(konA); } } });
  OLAY.on('durum', d => { d = d && d.d || d && d.durum || d; if (acik && /^(oyun|dev|sahne|giris|toren)$/.test(d)) HARITA.kapat(); });
  /* açıkken oyunun sahnesi yerine harita çizilir */
  const ciz0 = KAYIP.ciz; KAYIP.ciz = function () { const r = SAHNE.cizici; if (!acik || !S || !r || MV.kayip) return ciz0.apply(KAYIP, arguments); const o = MV.ortam ? ck2.copy(MV.ortam.value) : null; if (o) MV.ortam.value.setRGB(1, 1, 1); try { r.render(S, kam); } catch (e) { MV.hata(e, 'harita çizim'); } if (o) MV.ortam.value.copy(o); }; const ck2 = new THREE.Color();
})();
