/* Dağ Kartalı: yol arkadaşı. Biçim: ../model/kartal.js (KARTAL_BICIM). Kullanım: HAZIR_kartal.md. Sahibi: kartal.
   k = KARTAL.yap({olcek, yuk}) → k.grup (yerdeki nokta; konumu ve yönü oyunun), k.oynat(ad, o), k.guncelle(dt, hx, hz). Kare başına nesne üretmez. */
(function () {
  'use strict';
  const PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, exp = Math.exp, kis = MV.kis, kar = MV.kar, yum = MV.yum, V = (x, y, z) => new THREE.Vector3(x, y, z);
  const e0 = new THREE.Euler(0, 0, 0, 'YXZ'), v0 = V(0, 0, 0), v1 = V(0, 0, 0);
  const DESEN = `
    float id=floor(vU.x*.1+.0005); vec2 w=vec2(vU.x-id*10.,vU.y); vec3 mur=R(52.,26.,66.); vec3 kk=c;
    if(id==1.||id==9.||id==2.||id==10.){ /* tüyler: sap, ince çizgiler, boyalı kenar */
      float ust=(id==1.||id==9.)?1.:0., ucus=(id>8.)?1.:0., e=abs(w.x-.5)*2., ak=smoothstep(.55,.75,c.g);
      if(ucus>.5&&ust>.5){ c=mix(c,kk*1.75+vec3(.05,.02,.01),smoothstep(.75,.15,e)*(1.-ak)*.40*smoothstep(.95,.5,w.y));
        c=mix(c,R(240.,166.,70.),(1.-ak)*(ks(.80,w.y)-ks(.875,w.y))*.85); c=mix(c,R(255.,236.,200.),(1.-ak)*ks(.90,w.y)*.9);
        c=mix(c,R(150.,84.,52.),ak*(ks(.66,w.y+.05*e)-ks(.86,w.y+.05*e))); c=mix(c,R(255.,190.,80.),ak*(ks(.60,w.y+.05*e)-ks(.64,w.y+.05*e))); }
      if(ust<.5) c=mix(c,R(255.,214.,160.),(1.-ak)*(ucus>.5?.34:.5));
      float ci=abs(fract(w.y*(ucus>.5?15.:8.)-e*1.3)-.5); c=mix(c,c*vec3(.70,.60,.72),(1.-smoothstep(.02,.16,ci))*.42*smoothstep(.05,.3,e));
      c=mix(c,c*1.25+.04,smoothstep(.34,.48,ci)*.35);
      c=mix(c,mix(c*.55,mur,.35),(1.-ks(.055,e))*step(w.y,.93)*.65);
      c=mix(c,mix(c*.38,mur,.6),ks(ucus>.5?.90:.84,e)*(ak>.5?.45:.85)); c=mix(c,mix(c*.38,mur,.6),ks(.965,w.y)*(ak>.5?.45:.85)); isl=.12;
    } else if(id==3.){ /* gövde: üst üste binen küçük boyalı tüyler */
      vec2 q=vec2(w.x*16.,w.y*13.); float s=floor(q.y); q.x+=mod(s,2.)*.5; vec2 h=vec2(floor(q.x),s), f=vec2(fract(q.x)-.5,fract(q.y)); float r=length(vec2(f.x*1.05,f.y*.95)), rr=hs(h);
      c*=mix(.88,1.14,rr); float ic=ks(.50,r); c=mix(c,c*.72+vec3(.02,.0,.03),smoothstep(.15,.5,r)*(1.-ic)*.55); c=mix(c,min(kk*1.28+.03,1.),(1.-smoothstep(.02,.34,length(f-vec2(-.08,.12))))*.55);
      c=mix(c,mix(kk*.5,mur,.30),(1.-ks(.045,abs(r-.51)))*.62); isl=.10;
    } else if(id==4.){ /* baş: yumuşak ak tüy fırçaları, yanakta pembelik, göz çevresinde altın gölge */
      vec3 q=vec3(abs(p.x),p.yz)-vec3(0.,.365,.455); float g=gr(vec2(atan(p.x,q.z)*7.,q.y*30.+abs(p.x)*9.)); c=mix(c,R(226.,214.,244.),smoothstep(.60,.80,g)*.55); c=mix(c,R(255.,240.,210.),smoothstep(.40,.20,g)*.45);
      vec3 y=normalize(q); float eg=length(y-normalize(vec3(.60,.13,.79))); c=mix(c,R(255.,190.,96.),(1.-smoothstep(.50,.72,eg))*.62); c=mix(c,R(98.,52.,70.),(1.-smoothstep(.45,.56,eg))*.75);
      float ya=length((y-normalize(vec3(.78,-.36,.52)))*vec3(1.,1.25,1.)); c=mix(c,R(255.,150.,150.),(1.-smoothstep(.10,.34,ya))*.60); isl=.08;
    } else if(id==5.){ /* göz: iri, sıcak kehribar */
      vec2 q=w*2.-1., e=(q-uB)*vec2(.88,1.); float r=length(e), x2=q.x*q.x; vec3 ak=mix(R(255.,252.,246.),R(214.,208.,236.),ks(.50,q.y+.18*x2)*.75);
      vec3 ir=mix(R(196.,96.,18.),R(255.,196.,62.),smoothstep(.20,-.50,e.y)); ir=mix(ir,R(255.,236.,140.),(1.-ks(.20,length((e-vec2(.02,-.44))*vec2(.62,1.))))*.75); ir=mix(ir,R(60.,28.,40.),ks(.62,r)); ir=mix(R(30.,14.,34.),ir,ks(.42,r));
      c=mix(ir,ak,ks(.69,r)); duz=.80; float is=max(1.-ks(.20,length((e-vec2(-.19,.26))*vec2(1.,.9))),1.-ks(.09,length(e-vec2(.24,-.22)))); c=mix(c,vec3(1.),is); duz=max(duz,is);
      float yu=mix(1.35,-.72,uK.x)-(.22-.5*uK.x)*x2, yl=mix(-1.35,.34,uK.y)-.62*x2*uK.y, kp=max(max(ks(yu,q.y),1.-ks(yl,q.y)),step(.8,uK.x)); c=mix(c,R(250.,216.,168.),kp); duz=mix(duz,.6,kp);
      c=mix(c,R(43.,21.,64.),max((1.-ks(.09,abs(q.y-yu)))*step(.05,uK.x),(1.-ks(.09,abs(q.y-yl)))*step(.05,uK.y))); c=mix(c,R(43.,21.,64.),ks(.90,length(q)));
    } else if(id==6.){ /* gaga ve ayak: altın, ışıklı sırt */
      float g=gr(p.zx*26.+p.y*31.); c=mix(c,c*vec3(.86,.66,.5),smoothstep(.58,.82,g)*.4); c=mix(c,R(255.,240.,150.),smoothstep(.80,1.,abs(w.x-.5)*2.)*.0+smoothstep(.13,.02,min(w.x,1.-w.x))*.65);
      if(p.y>.2){ float bu=length((vec2(abs(p.x)-.040,p.z-.672))*vec2(1.,.75)); if(p.y>.41) c=mix(c,R(150.,62.,30.),1.-ks(.0125,bu)); c=mix(c,R(150.,62.,30.),(1.-ks(.006,abs(p.y-.331+max(0.,p.z-.72)*.9)))*step(p.z,.79)*step(.62,p.z)); } else c=mix(c,R(214.,120.,24.),(1.-smoothstep(.05,.18,abs(fract(p.y*34.+p.z*30.)-.5)))*.5); isl=.45;
    } else if(id==7.){ /* deri boyunluk: oymalı dalga, dikişler */
      float d=abs(w.y-.5+.13*sin(w.x*6.2832*15.)); c=mix(c,R(196.,112.,60.),smoothstep(.55,.75,gr(vec2(w.x*70.,w.y*7.)))*.35); c=mix(c,mur,(1.-ks(.10,d))*.75); c=mix(c,R(255.,196.,72.),1.-ks(.055,d));
      vec2 q=vec2(fract(w.x*15.)-.5,w.y); float n=min(length((q-vec2(-.25,.76))*vec2(1.,1.7)),length((q-vec2(.25,.24))*vec2(1.,1.7))); c=mix(c,R(110.,226.,255.),1.-ks(.10,n)); isl=.35;
    } else if(id==8.){ /* mavi taş */
      vec2 q=w*2.-1.; float r=length(q); c=mix(R(120.,240.,255.),R(20.,104.,236.),smoothstep(-.6,.75,q.y-.35*q.x)); float a=abs(fract(atan(q.y,q.x)*.9549)-.5); c=mix(c,min(c*1.35+.08,1.),ks(.25,a)*ks(.42,r)*.6); c=mix(c,R(190.,250.,255.),(1.-ks(.40,r))*.55); c+=vec3(.25,.45,.5)*uTas; c=mix(c,vec3(1.),1.-ks(.17,length(q-vec2(-.30,.36)))); duz=.55; isl=.9;
    }`;
  /* gölge: gövde beneği + kanat biçimi; kapalı kanatta küçülür */
  function golgeYap() {
    const u = { uA: { value: new THREE.Vector4(1, 1, .4, 0) } }, m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, uniforms: u,
      vertexShader: 'varying vec2 q; void main(){ q=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: `varying vec2 q; uniform vec4 uA; void main(){ float y=.10+.22*uA.w, a=1.-smoothstep(1.-y*2.4,1.+y,length(q/vec2(.25,.62))); float x=abs(q.x)/max(uA.x,.05), on=.26-.16*x*x, or=-.12-.12*x, ar=mix(-.34,or-.02,smoothstep(.55,1.02,x)*.8)-.05*smoothstep(.2,.6,x)+.05*abs(fract(x*6.)-.5); float k=smoothstep(ar-y*.6,ar+y*.6,q.y)*(1.-smoothstep(on-y*.5,on+y*.5,q.y))*(1.-smoothstep(1.-y,1.+y*.4,x)); gl_FragColor=vec4(.11,.05,.20,max(a,k*uA.y)*uA.z); }` });
    const a = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 2.6).rotateX(-PI / 2), m); a.renderOrder = 1; a.userData.u = u; a.name = 'golge'; return a;
  }

  /* ---------- duruşlar: hepsi aynı sayıları yazar, aradaki geçiş kendiliğinden yumuşar ---------- */
  const ALAN = { yuk: 1.7, egim: 0, yat: 0, don: 0, kat: 0, kalk: .16, geri: 0, bilek: .06, burk: 0, cirp: .5, hiz: 7, bacak: 0, cek: 0, kuy: .5, kuyE: 0, boyE: .1, kafE: .1, kafY: 0, kafR: 0, kabar: 0, cene: 0, gul: 0, kas: -.45, ac: 0, tas: 0, kirp: 0, dx: 0, dz: 0, ileri: 0 };
  const AD = Object.keys(ALAN), SUZ = Object.assign({}, ALAN), KON = Object.assign({}, ALAN, { yuk: 0, egim: -.86, kat: 1, kalk: 0, cirp: 0, bacak: 1, kuy: .12, kuyE: -.30, boyE: .12, kafE: .36 });
  const vur = (o, t0, t) => !o['_' + t0] && t >= t0 && (o['_' + t0] = 1);
  /* hareketler: f(k, h, t, o) → h'yi değiştirir; sure sonunda durağan hâle döner. sert: geçiş hızı */
  const HAREKET = {
    dal: { sure: 1.5, f(k, h, t, o) { // yüksel, topla, ok gibi in, pençe vur, geri çık
      const git = yum(.42, .72, t) * (1 - yum(.92, 1.45, t)); h.dx = o.hx * git; h.dz = o.hz * git; h.don = o.don * yum(.05, .3, t) * (1 - yum(1.1, 1.45, t));
      if (t < .42) { h.yuk = o.yuk + .55 * yum(0, .4, t); h.egim = -.45; h.cirp = .95; h.hiz = 15; h.kafE = .5; h.kas = 1; h.cek = .4; }
      else if (t < .68) { h.yuk = kar(o.yuk + .55, .62, yum(.42, .68, t)); h.egim = .85; h.kat = .28; h.geri = .85; h.kalk = .45; h.cirp = 0; h.kafE = -.35; h.boyE = -.2; h.kuy = 0; h.kas = 1; h.cek = 0; }
      else if (t < .98) { h.yuk = .78; h.egim = -1.02; h.dz2 = -.30; h.kalk = .62; h.bilek = .25; h.geri = -.25; h.cirp = .15; h.bacak = 2; h.cek = t > .74 ? 1 : 0; h.kuy = 1.2; h.kuyE = .5; h.kafE = .85; h.cene = 1; h.kas = 1; h.ac = .25; h.tas = 1; if (vur(o, .72, t) && o.vur) o.vur(k); }
      else { h.yuk = kar(.7, o.yuk, yum(.98, 1.45, t)); h.egim = -.3; h.cirp = 1; h.hiz = 15; h.kafE = .3; h.gul = .6; } }, sert: 20 },
    ruzgar: { sure: 1.75, f(k, h, t, o) { // yerinde dikilir, iki kocaman çırpış
      h.don = o.don; h.yuk = 1.25; h.egim = -.78; h.kafE = .42; h.boyE = .1; h.kas = 1; h.kuy = 1.1; h.kuyE = .3; h.bacak = .6; h.ac = .2; h.elle = 1; const a = t < .45 ? yum(0, .42, t) : t < .72 ? 1 - 2 * yum(.45, .62, t) : t < 1.02 ? -1 + 2 * yum(.72, 1.0, t) : t < 1.32 ? 1 - 2 * yum(1.02, 1.19, t) : -1 + yum(1.32, 1.7, t);
      h.kalk = .10 + .80 * a; h.bilek = -.08 + .20 * a; h.geri = a < 0 ? .75 * a : -.12 * a; h.burk = -.35 * a; h.cirp = 0; h.dz2 = -.12 * a; h.cene = a < 0 ? .8 : 0; h.tas = a < 0 ? 1 : .3; h.yuk += -.16 * a; if (vur(o, .55, t) && o.vur) o.vur(k, 0); if (vur(o, 1.12, t) && o.vur) o.vur(k, 1); }, sert: 26 },
    sevin: { sure: 2.3, f(k, h, t, o) {
      h.gul = 1; h.cene = .5 + .5 * sin(t * 12); h.kas = -.7; h.kuy = 1.2; h.tas = .7; h.kafR = .28 * sin(t * 8.5); if (o.yerde) { const z = abs(sin(t * 6.8)); h.yuk = .24 * z; h.kat = 0; h.kalk = .55 + .30 * sin(t * 13.6); h.bilek = .25; h.egim = -.72; h.kafE = .02; h.cek = z; h.kabar = .5; h.ac = .2; }
      else { const u = yum(.15, 1.35, t); h.yuk = o.yuk + .5 * sin(PI * yum(0, 1.5, t)); h.don = u * 2 * PI; h.yat = .55 * sin(PI * u); h.cirp = 1; h.hiz = 13; h.egim = -.35; h.kafE = .05; h.ac = .2; } }, sert: 12, bit(k) { k.P.don -= k.P.don > PI ? 2 * PI : 0; } },
    goster: { sure: 2.2, f(k, h, t, o) { // gövdesini kameraya döner, bir kanadını işaret edilen yöne uzatır
      const y = yum(0, .25, t) * (1 - yum(1.9, 2.2, t)), it = .10 * sin(t * 11) * yum(.35, .5, t); h.don = o.don * y; h.isaret = y * (1 + it); h.isYan = o.yan; h.kafY = o.yan * .75 * y; h.kafR = -o.yan * .10 * y; h.gul = .8; h.cene = t > .4 && t < 1.2 ? .7 * abs(sin(t * 9)) : 0; h.kas = -.4; h.tas = .8; if (o.yerde) { h.yuk = 0; } else { h.egim = -.55; h.kafE = .15; h.cirp = .45; h.bacak = .6; } }, sert: 14 },
    basCevir: { sure: 2.4, f(k, h, t) { h.kafY = t < 1.1 ? .95 * yum(0, .18, t) : .95 - 1.85 * yum(1.1, 1.3, t); h.kafR = .16 * sin(t * 2.6); if (t > 2.05) h.kafY = 0; }, sert: 12 },
    kabar: { sure: 1.7, f(k, h, t) { const y = yum(0, .3, t) * (1 - yum(1.3, 1.65, t)); h.kabar = y; h.kafE += .12 * y; h.kirp = y; h.kafR = .20 * sin(t * 34) * y * (t > .45 ? 1 : 0); h.don = .10 * sin(t * 34) * y * (t > .45 ? 1 : 0); h.kat = 1 - .16 * y; h.kuy = .12 + .5 * y; }, sert: 16 },
    merak: { sure: 1.8, f(k, h, t) { h.kafR = .55 * yum(0, .2, t) * (1 - yum(1.5, 1.8, t)); h.kas = -.6; h.kafE -= .1; }, sert: 12 },
  };

  function yap(o = {}) {
    const B = KARTAL_BICIM, S = B.kur(), N = B.KEMIK.length, grup = new THREE.Group(), ic = new THREE.Group(), kemik = [], K = {}; grup.name = 'kartal'; grup.add(ic);
    B.KEMIK.forEach((k, i) => { const b = new THREE.Bone(); b.name = k[0]; kemik.push(b); K[k[0]] = b; const u = k[1]; (u ? K[u] : ic).add(b); v0.setFromMatrixPosition(S.M[i]); if (u) v0.sub(v1.setFromMatrixPosition(S.M[B.NO[u]])); b.position.copy(v0); b.userData.p = v0.clone(); });
    const uB = { value: new THREE.Vector2() }, uK = { value: new THREE.Vector2() }, uTas = { value: 0 };
    const mat = MV.boya({ isl: .15, yum: .10, u: { uB, uK, uTas }, desen: DESEN }); mat.vertexColors = true; const mc = MV.kontur(o.cizgi || 2.1, { geri: .10 });
    const isk = new THREE.Skeleton(kemik, S.M.map(m => m.clone().invert())), ag = new THREE.SkinnedMesh(S.geo, mat), cz = new THREE.SkinnedMesh(S.cizgi, mc); cz.name = 'kontur'; const bir = new THREE.Matrix4();
    for (const a of [ag, cz]) { a.bind(isk, bir); a.frustumCulled = false; ic.add(a); }
    const golge = golgeYap(); if (o.golge !== false) grup.add(golge); const olcek = o.olcek || 1; ic.scale.setScalar(olcek); golge.scale.setScalar(olcek);

    const tut = new THREE.Group(); tut.name = 'tut'; ic.add(tut);
    const P = Object.assign({}, SUZ), H = Object.assign({}, SUZ), D = { L: { kat: 0, kalk: 0, dirsek: 0, bilek: 0, geri: 0, burk: 0, yel: 0, ac: 0 }, R: { kat: 0, kalk: 0, dirsek: 0, bilek: 0, geri: 0, burk: 0, yel: 0, ac: 0 } };
    let durum = 'suzul', har = null, ho = null, ht = 0, faz = 0, t = 6 * MV.rnd(), kt = 2, kirpT = 2, kirpS = 0, oy = 0, dy = 0, px = 0, pz = 0, ilk = 1, suz = 0, hizY = 0, sira = 0, konYer = null, isL = 0, isR = 0, dz2 = 0, bakX = 0, bakY = 0, kq = null, kb = null;
    const koyL = (ad, p, q, sx) => { const b = K[ad]; b.position.copy(p); b.quaternion.copy(q); b.scale.x = sx; };
    const dn = (ad, a, b, c) => K[ad].quaternion.setFromEuler(e0.set(a, b, c)), ac0 = a => Math.atan2(sin(a), cos(a));
    const k = {
      ad: 'kartal', grup, ic, tut, kemik: K, P, golge, get durum() { return har ? har.ad : durum; }, get yerde() { return durum === 'kon'; }, get mesgul() { return !!har && !har.kucuk; }, ucgen: S.ucgen, yukseklik: o.yuk ?? 1.7, zeminY: 0,
      /* oynat('suzul'|'kon'|'kalk'|'bekle'|'dal'|'ruzgar'|'sevin'|'goster'|'basCevir'|'kabar'|'merak', {hedef:Vector3, yer:Vector3, vur(k,n), bitince(k)}) */
      oynat(ad, a = {}) {
        const es = { sevinc: 'sevin', isaret: 'goster', el_salla: 'goster', vurus: 'dal' }[ad]; if (es) ad = es; if (ad === 'cirp' || ad === 'uc' || ad === 'kos' || ad === 'yuru') ad = 'suzul'; if (ad === 'bekle' || ad === 'dur') ad = durum === 'kon' ? 'kabar' : 'suzul'; if (ad === 'vur') ad = 'dal'; if (ad === 'kalk') ad = 'suzul';
        if (ad === 'suzul') { durum = 'suzul'; konYer = null; har = null; return k; } if (ad === 'kon') { durum = 'kon'; konYer = a.yer || null; har = null; kt = 1.6; return k; }
        if (ad === 'kaldir') { durum = 'kaldir'; konYer = null; har = null; return k; } const h = HAREKET[ad]; if (!h) return k; ho = Object.assign({ hx: 0, hz: 1.6, don: 0, yan: 1, yuk: k.yukseklik, yerde: durum === 'kon' }, a); const g = grup.position;
        if (a.hedef) { ho.hx = a.hedef.x - g.x; ho.hz = a.hedef.z - g.z; if (ad === 'dal') { const u = Math.hypot(ho.hx, ho.hz) || 1, q = Math.max(0, u - .45) / u; ho.hx *= q; ho.hz *= q; } const yon = Math.atan2(ho.hx, ho.hz) - grup.rotation.y; if (ad === 'goster') { ho.yan = sin(yon) >= 0 ? 1 : -1; ho.don = kis(ac0(yon - ho.yan * PI / 2), -1.2, 1.2); } else ho.don = ac0(yon); } else if (ad === 'dal') { const s = sin(grup.rotation.y), c = cos(grup.rotation.y); ho.hx = s * 1.8; ho.hz = c * 1.8; }
        if ((ad === 'dal' || ad === 'ruzgar') && durum === 'kon') { durum = 'suzul'; konYer = null; } har = h; h.ad = ad; h.kucuk = ad === 'basCevir' || ad === 'kabar' || ad === 'merak'; ht = 0; return k;
      },
      bak(x, y) { bakX = kis(x || 0, -1, 1); bakY = kis(y || 0, -1, 1); },
      guncelle(dt, hx, hz) {
        dt = kis(dt, 0, .1); if (!(dt > 0)) return; t += dt; const g = grup.position; if (ilk) { px = g.x; pz = g.z; oy = grup.rotation.y; }
        if (hx === undefined) { hx = (g.x - px) / dt; hz = (g.z - pz) / dt; } px = g.x; pz = g.z; let hiz = Math.hypot(hx, hz || 0); if (hiz > 30) hiz = 0; dy += (kis(ac0(grup.rotation.y - oy) / dt, -6, 6) - dy) * (1 - exp(-8 * dt)); oy = grup.rotation.y; hizY += (hiz - hizY) * (1 - exp(-6 * dt));
        /* hedef duruş */
        Object.assign(H, durum === 'kon' ? KON : SUZ); H.isaret = 0; H.isYan = 1; H.elle = 0; H.dz2 = 0; let sert = 7;
        if (durum === 'suzul') { // birkaç çırpış, sonra süzülme; hızlanınca ya da yükselince hep çırpar
          const cev = (t * .19) % 1, s = cev > .42 && hizY < 3.2 && abs(P.yuk - k.yukseklik) < .35 ? 1 : 0; suz += (s - suz) * (1 - exp(-3.5 * dt)); H.yuk = k.yukseklik + .07 * sin(t * 1.7); H.cirp = kar(.62 + .06 * kis(hizY, 0, 4), .035, suz); H.hiz = 6.6 + .55 * kis(hizY, 0, 6); H.kalk = kar(.12, .20, suz); H.bilek = kar(.02, .13, suz);
          H.egim = -.16 + .10 * kis(hizY, 0, 4); H.boyE = .16; H.kafE = -.10 - .06 * kis(hizY, 0, 4); H.yat = kis(-dy * .22, -.5, .5); H.kuy = .5 + .3 * abs(H.yat); H.kafY = kis(dy * .16, -.4, .4) + .25 * sin(t * .7) * suz; H.gul = .35;
        } else if (durum === 'kaldir') { // pençeleri aşağıda, güçlü çırparak taşır; yük k.tut'a asılır
          Object.assign(H, { yuk: k.yukseklik, cirp: .95, hiz: 12, egim: -.42, bacak: 1, cek: .15, kafE: .15, kuy: 1, ac: .15, kas: .3, tas: .7 }); H.yat = kis(-dy * .18, -.35, .35);
        } else { H.yuk = 0; H.kafY = .12 * sin(t * .6); H.gul = .3; kt -= dt; if (kt < 0 && !har) { const A = ['basCevir', 'kabar', 'merak']; k.oynat(A[sira++ % 3]); kt = 3.4 + 2 * MV.rnd(); } const d = P.yuk; if (d > .12) { H.kat = 0; H.kalk = .5; H.cirp = .55; H.hiz = 13; H.egim = -.75; H.bacak = 1; H.kuy = 1; H.kafE = .4; sert = 6; } if (konYer) { H.dx = konYer.x - g.x; H.dz = konYer.z - g.z; H.yuk = konYer.y - g.y; if (abs(P.dx - H.dx) + abs(P.dz - H.dz) > .25) { H.kat = 0; H.cirp = .7; H.hiz = 11; H.egim = -.35; H.bacak = .8; H.kafE = .3; H.kuy = .9; H.yuk += .3; } else if (P.yuk - H.yuk < .12) Object.assign(H, { kat: 1, kalk: 0, cirp: 0, egim: -.86, kuy: .12, kafE: .36, bacak: 1 }); } }
        if (har) { ht += dt; const h = har, a = ho; if (ht >= h.sure) { har = null; if (h.bit) h.bit(k); if (a.bitince) a.bitince(k); } else { h.f(k, H, ht, a); sert = h.sert; } }
        const f = ilk ? 1 : 1 - exp(-sert * dt), fy = ilk ? 1 : 1 - exp(-(har && !har.kucuk ? 16 : durum === 'kon' ? 4.5 : 3.2) * dt); for (let i = 0; i < AD.length; i++) { const a = AD[i]; P[a] += (H[a] - P[a]) * (a === 'yuk' ? fy : a === 'dx' || a === 'dz' ? (har ? Math.max(f, .35) : fy) : a === 'hiz' ? 1 - exp(-5 * dt) : f); } ilk = 0;
        isL += ((H.isYan > 0 ? H.isaret : 0) - isL) * f; isR += ((H.isYan < 0 ? H.isaret : 0) - isR) * f;
        /* kanatlar: omuz önde, bilek ve uçlar arkadan gelir */
        faz += dt * P.hiz * (1 + .30 * cos(faz)); const A = P.cirp, s0 = sin(faz), s1 = sin(faz - .75), s2 = sin(faz - 1.35), yuksel = Math.max(0, cos(faz));
        for (let i = 0; i < 2; i++) { const d = i ? D.R : D.L, y = i ? -1 : 1, is = i ? isR : isL; d.kat = kis(P.kat + .10 * A * yuksel, 0, 1) * (1 - kis(is, 0, 1)); d.kalk = kar(P.kalk + A * .78 * s0 + .015 * sin(t * 2.1 + i), .30, kis(is, 0, 1)) + (is - kis(is, 0, 1)) * 1.6; d.dirsek = A * .26 * s1 + P.bilek * .5; d.bilek = A * .42 * s1 + P.bilek; d.geri = kar(P.geri + .20 * A * yuksel, -.15, kis(is, 0, 1)); d.burk = P.burk - .16 * A * cos(faz); d.yel = -A * .55 * s2 * .6 + .05 * sin(t * 3.1 + i * 2) * (1 - A); d.ac = P.ac + .10 * suz + .25 * is; if (is > .02) d.kat = Math.max(0, d.kat); B.kanatDur(d, i ? 'R' : 'L', koyL); }
        /* gövde, bacaklar, yer */
        const G = K.govde, ne = .012 * sin(t * 2.4), bek = P.bacak > 1 ? 1 : P.bacak, vurus = Math.max(0, P.bacak - 1), eg = P.egim + .05 * A * s1; e0.set(eg, 0, P.yat); G.quaternion.setFromEuler(e0); ic.rotation.y = P.don; const boyB = .345 * (1 - .45 * P.cek * bek), kc = -.15 * cos(eg) + .07 * sin(eg);
        dz2 += ((H.dz2 || 0) - dz2) * f; const konY = konYer ? konYer.y - g.y : 0, yerY = -kc + boyB - .07 + .02 * P.kat; G.position.set(0, kar(0, yerY, kis(bek, 0, 1) * yum(1.2, .0, P.yuk - konY)) - A * .11 * s0 + ne * (1 - P.kat * .6), dz2); const cy = cos(grup.rotation.y), sy = sin(grup.rotation.y), lx = P.dx * cy - P.dz * sy, lz = P.dx * sy + P.dz * cy; ic.position.set(lx, P.yuk, lz); G.scale.set(1 + .10 * P.kabar + ne * .5, 1 + .08 * P.kabar, 1 + .02 * P.kabar);
        for (let i = 0; i < 2; i++) { const s = i ? '_R' : '_L', m = i ? -1 : 1, salla = .05 * sin(faz - 1 + i); dn('bacak' + s, kar(kar(.95 + salla, -eg, bek), -eg - 1.22, vurus), 0, m * (.05 + .10 * vurus)); K['bacak' + s].position.y = K['bacak' + s].userData.p.y + .05 * (1 - bek); K['bacak' + s].scale.setScalar(1 + .32 * vurus); dn('ayak' + s, kar(kar(.55, 0, bek), -.30, vurus), 0, 0); K['ayak' + s].position.y = K['ayak' + s].userData.p.y + (.10 * P.cek * bek) + .03; dn('parmak' + s, kar(.95 * (1 - bek), kar(-.65, 1.0, P.cek), vurus), 0, 0); }
        tut.position.set(0, G.position.y - .52, -.02); // pençelerin altı
        /* baş */
        const kf = P.kafE; dn('boyun', P.boyE * (1 - P.kat) - eg * .25 + .03 * sin(t * 1.3), P.kafY * .35, P.kafR * .3); dn('kafa', kf - eg * .15 - .04 * A * s1, P.kafY * .75, P.kafR - P.yat * .6); dn('cene', .42 * P.cene, 0, 0); K.kafa.scale.setScalar(1 + .05 * P.kabar);
        dn('ibik', -.35 * P.kabar - .20 * Math.max(0, -P.kas) + .12 * sin(t * 2.9) - .10 * A * s1 + .35 * kis(P.egim, 0, 1), 0, 0); for (let i = 0; i < 2; i++) { const s = i ? '_R' : '_L', m = i ? -1 : 1, b = K['kas' + s]; b.position.y = b.userData.p.y - .016 * Math.max(0, P.kas) + .024 * Math.max(0, -P.kas); dn('kas' + s, 0, 0, m * (.20 * P.kas)); }
        if (!har || har.kucuk) kirpT -= dt; if (kirpT < 0) { kirpT = 2.2 + 2.4 * MV.rnd(); kirpS = .17; } kirpS = Math.max(0, kirpS - dt); uK.value.set(kis((kirpS > 0 ? sin(PI * kirpS / .17) * 1.2 : 0) + P.kirp * .9 + .10 * Math.max(0, P.kas), 0, 1), kis(P.gul > .75 ? .55 * P.gul : 0, 0, 1)); uB.value.set(kis(P.kafY * .22 + bakX * .26, -.28, .28), kis(bakY * .2 - .04, -.24, .24));
        uTas.value = P.tas * (.7 + .3 * sin(t * 14)) + .18 * (1 + sin(t * 2.2)) * .5; dn('tas', .12 * sin(t * 3) * A - eg * .15, 0, .10 * sin(t * 2.3) * A);
        /* kuyruk yelpazesi */
        dn('kuyruk', P.kuyE + .16 * A * s2 + .04 * sin(t * 1.9), 0, -P.yat * .5); for (let i = 0; i < 7; i++) { const u = B.KUYRUK[i], y = -u * (.05 + .24 * P.kuy); dn('kt' + i, .02 * sin(t * 4 + i) * (1 - P.kat), y, -u * .06); }
        /* gölge: yerde kalır, yükseldikçe yumuşar ve solar */
        golge.position.set(lx, k.zeminY + .02, lz); golge.rotation.y = P.don; const yk = kis(P.yuk / 3, 0, 1), uA = golge.userData.u.uA.value; uA.set(kar(1.42 * cos(kis(D.L.kalk, -1, 1) * .8), .30, P.kat), 1 - P.kat, kar(.40, .22, yk), kar(.15, .75, yk)); if (konYer && durum === 'kon' && P.dx === H.dx) uA.z *= .5;
      },
      goster(a) { grup.visible = a !== false; }, bosalt() { grup.removeFromParent(); mat.dispose(); mc.dispose(); isk.dispose(); golge.geometry.dispose(); golge.material.dispose(); }
    };
    k.anim = k.oynat; k.guncelle(.016, 0, 0); return k;
  }
  const KARTAL = window.KARTAL = { yap, HAREKET, SUZ, KON };
  /* dostlar düzeni varsa ona katıl */
  try { if (window.DOST && DOST.tanim) DOST.tanim('kartal', { yap, boy: 1.15, ucar: true, model: 'kartal' }); } catch (e) { MV.hata && MV.hata(e, 'kartal'); }
})();
