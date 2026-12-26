/* Feza (5 numara, oyunun yıldızı): tarif. Sahibi: feza ajanı. Model: model/feza.js (yüz ve saç Pırıl'ın Uçuş Okulu ile birebir aynı; forma, şort, çorap, krampon ve kolların dokusu ayrı).
   Göz, kaş, ağız dokuda değil: aşağıdaki YUZ boyasıyla çizilir. Hareketi iskelet.js oynatır; burada yalnız kalıp, yüz ve saç yayı var. */
(function () {
  'use strict';
  const kis = MV.kis, yum = MV.yum, max = Math.max, min = Math.min, abs = Math.abs, V = (x, y, z) => new THREE.Vector3(x, y, z);
  const YUZ_BAS = `
  float kap(vec2 p, vec2 a, vec2 b, float r0, float r1){ vec2 d=b-a; float h=clamp(dot(p-a,d)/dot(d,d),0.,1.); return length(p-a-d*h)-mix(r0,r1,h); }
  float dol(float d){ float w=length(vec2(dFdx(d),dFdy(d)))*.75+1e-6; return 1.-smoothstep(-w,w,d); }
  float ustK(float x){ x=clamp(x-.10*(1.-x*x),-1.,1.); return .0350*pow(max(1.-x*x,0.),.60); }
  float altK(float x){ return -.0290*pow(max(1.-x*x,0.),.72); }`;
  const YUZ = `
  if(p.z>.05&&p.y>.585&&p.y<.83){
    vec3 ink=R(48.,22.,40.); float s=p.x<0.?-1.:1.;
    { // göz
      vec2 e=vec2(abs(p.x)-.0735,p.y-.7020); float ki=s>0.?uKirp.x:uKirp.y, mu=uKirp.z, W=.0350, x=e.x/W, xc=clamp(x,-1.,1.);
      float u0=ustK(xc), a0=altK(xc), al=mix(a0,u0*.80,mu)+uGoz.w*.010*(1.-xc*xc), us=mix(u0,mix(a0*.55,a0,.5),ki)-uGoz.z*.012*(1.-xc*xc); us=max(us,al);
      float ex=.06, xb=clamp(x+ex,-1.,1.), uf=ustK(xb), af=altK(xb), alb=mix(af,uf*.80,mu), usb=max(mix(uf,mix(af*.55,af,.5),ki),alb), eg=clamp((usb-us)/(ex*W),-2.2,2.2);
      float ic=max(max(e.y-us,al-e.y),abs(e.x)-W); float acik=clamp((us-al)/.012,0.,1.);
      vec3 ak=mix(R(255.,252.,246.),R(206.,190.,214.),smoothstep(.013,.004,us-e.y)); 
      vec2 g=e-vec2(s*uBak.x*.0095-.0020,uBak.y*.0075-.0015); g.y*=.92; float ir=.0236*uGoz.y, rr=length(g)/ir;
      vec3 iris=mix(R(46.,22.,20.),R(126.,66.,36.),smoothstep(.25,-.95,g.y/ir)*smoothstep(1.,.45,abs(rr-.62)+.2)); iris=mix(iris,R(24.,10.,18.),dol(length(g)-ir*.54)); iris=mix(iris,ink,1.-dol(length(g)-ir*.90));
      ak=mix(ak,iris,dol(length(g)-ir));
      vec2 gw=vec2(g.x*s,g.y); ak=mix(ak,vec3(1.),dol(length(gw-ir*vec2(-.34,.42))-ir*.27)); ak=mix(ak,vec3(1.),dol(length(gw-ir*vec2(.36,-.40))-ir*.13)*.9);
      float kap1=dol(ic); if(abs(e.x)<.05&&abs(e.y)<.05){ c=mix(c,ak,kap1); duz=max(duz,kap1*.92); isl=0.; }
      float du=abs(e.y-us)/sqrt(1.+eg*eg)-(.0030+.0016*smoothstep(-1.,.8,x)); du=max(du,abs(e.x)-W); float yk=ustK(.93), yy=mix(yk,altK(.93),ki); yy=mix(yy,yk*.9,mu);
      du=min(du,kap(e,vec2(W*.90,yy),vec2(W*1.13,yy+.0030*(1.-ki*1.5)),.0040,.0010)); c=mix(c,ink,dol(du)*step(abs(e.y),.05));
      float da=abs(e.y-al)-.0011; da=max(da,abs(e.x-.004)-W*.72); c=mix(c,mix(c,ink,.62),dol(da)*(1.-mu)*step(.2,acik));
      float yk2=u0+.0085; c=mix(c,R(206.,122.,98.),dol(max(abs(e.y-yk2*(1.-ki*.25))-.0008,abs(e.x+.002)-W*.70))*.6*(1.-mu));    // kapak kıvrımı
      // kaş
      vec2 k=vec2(abs(p.x)-.0740,p.y-.7600-(s>0.?uKas.x:uKas.y)*.016); k.y-=-k.x*uKas.z*.5+.0040*(1.-k.x*k.x/.0011); float kx=k.x/.0310; float kd=abs(k.y)-.0052*(1.-.62*smoothstep(-.2,1.,kx))*smoothstep(-1.02,-.80,kx); kd=max(kd,abs(k.x)-.0310); c=mix(c,R(78.,40.,34.),dol(kd));
    }
    { // ağız: uAgiz = yarı genişlik, gülüş, açıklık, yuvarlaklık
      vec2 m=vec2(p.x-uAgx.x,p.y-.6170); float w=uAgiz.x, x=m.x/w, xc=clamp(x,-1.,1.), q=1.-xc*xc, kok=sqrt(max(q,0.));
      float us=uAgiz.y*(1.-.40*smoothstep(0.,.018,uAgiz.z))*(.0110*xc*xc-.0045)+uAgx.y*xc*.004+uAgiz.w*.0100*kok, al=us-uAgiz.z*mix(pow(max(q,0.),.62),kok,uAgiz.w)-uAgiz.w*.0100*kok;
      float ic=max(max(m.y-us,al-m.y),abs(m.x)-w), k1=dol(ic)*step(.0015,uAgiz.z);
      vec3 a=mix(R(126.,30.,48.),R(84.,18.,42.),smoothstep(-.004,-.02,m.y-us)); float dl=length((m-vec2(0.,us-uAgiz.z*1.12))/vec2(w*.78,uAgiz.z*.62+.0001))-1.; a=mix(a,R(240.,112.,112.),1.-smoothstep(-.06,.06,dl));
      float dy=us-m.y; a=mix(a,R(255.,252.,244.),dol(max(dy-min(.0085,uAgiz.z*.30),abs(m.x)-w*.80))*step(.012,uAgiz.z)*(1.-uAgiz.w)); c=mix(c,a,k1); duz=max(duz,k1); isl*=1.-k1;
      float eg=uAgiz.y*(1.-.40*smoothstep(0.,.018,uAgiz.z))*.022*xc/w, d=min(abs(m.y-us),mix(1.,abs(m.y-al)*.8,step(.0015,uAgiz.z)))/sqrt(1.+eg*eg)-.0021*(.55+.45*kok); d=max(d,abs(m.x)-w);
      float ac=(.0110-.0045)*(1.-.40*smoothstep(0.,.018,uAgiz.z)); d=min(d,kap(vec2(abs(m.x),m.y),vec2(w*.97,uAgiz.y*ac),vec2(w*1.10,uAgiz.y*ac+.0032*uAgiz.y),.0016,.0006)); c=mix(c,ink,dol(d));
      if(uAgx.z>.01){ vec2 t=m-vec2(w*.55,us*0.-.0052*uAgx.z); float dt=length(t/vec2(.0100,.0104*uAgx.z+.0005)); float o=dol((dt-1.)*.008), o2=dol((dt-.76)*.008); o*=step(m.y,us+.001); c=mix(c,ink,o); c=mix(c,R(244.,120.,122.),o2*step(m.y,us-.0014)); duz=max(duz,o); } // dikkat kesilince dil ucu
      c=mix(c,R(222.,140.,112.),dol(max(abs(p.y-.5975+x*x*.002)-.0009,abs(p.x)-.010))*.7);    // alt dudak gölgesi
      vec2 n=vec2(abs(p.x),p.y-.6500); c=mix(c,R(206.,112.,92.),dol(max(abs(n.y+.0022*(1.-n.x*n.x/.00022))-.0010,n.x-.0125))*.75); // burun altı
    }
  }`;
  function yuzU() { return { uKirp: { value: V(0, 0, 0) }, uGoz: { value: new THREE.Vector4(0, 1, 0, 0) }, uBak: { value: new THREE.Vector2() }, uKas: { value: V(0, 0, 0) }, uAgiz: { value: new THREE.Vector4(.027, 1, 0, 0) }, uAgx: { value: V(0, 0, 0) } }; }
  const yuzBoya = doku => MV.boya({ map: doku, isl: 0, yum: .10, u: yuzU(), bas: YUZ_BAS, desen: YUZ });
  const bul = (kok, f) => { let r = null; kok.traverse(o => { if (!r && f(o)) r = o; }); return r; };
  const yay = (s, h, f, z, dt) => { const w = 6.2832 * f, n = max(1, Math.ceil(dt * 90)), a = dt / n; for (let i = 0; i < n; i++) { s.v += (w * w * (h - s.x) - 2 * z * w * s.v) * a; s.x += s.v * a; } return s.x; };

  /* gövde ağı: uv.x < 1.5 ten (doku), ötesi giysi: 3 kumaş, 4 pantolon, 5 çizme, 6 krem astar, 7 deri, 8 altın, 9 atkı; uv.y = parçanın boyu. Renkler k.u.uK1.. ile kopyaya özel (gövde zırhı değiştirir) */
  const RENK = { uK1: '#2f7fd0', uK2: '#ffc93c', uK3: '#3b3f77', uK4: '#8a4b2a', uK5: '#ff5a36' }, GIYSI_BAS = `
  float yildiz(vec2 q,float r){ float a=atan(q.x,q.y),n=6.28318/5.; a=abs(mod(a+n*.5,n)-n*.5); q=length(q)*vec2(cos(a),sin(a)); vec2 u=vec2(r,0.),w=r*.56*vec2(cos(n*.5),sin(n*.5)); vec2 e=w-u,d=q-u; return (d.x*e.y-d.y*e.x)/length(e); }
  float cz(float d,float w){ float e=length(vec2(dFdx(d),dFdy(d)))*.8+1e-6; return 1.-smoothstep(w-e,w+e,abs(d)); }`;
  const GIYSI = `
  if(vU.x>1.5){ float id=floor(vU.x+.01), t=vU.y; vec3 mur=R(52.,24.,48.); float leke=gr(p.xy*34.+p.z*21.);
    if(id<3.5){ // tunik: gövde, kol, etek
      c=uK1*(.93+.14*leke); float s=(abs(p.x)-.088)*.7071-(p.y-.5)*.7071, aci=atan(p.x,p.z);
      if(t<.499||t>.501){ c*=mix(1.,.82,.5+.5*cos(aci*8.))*.30+.76; c=mix(c,uK2,ks(.80,t)); c=mix(c,mur,cz(t-.80,.018)*.8); c=mix(c,uK2*.72,cz(abs(fract(aci*2.865)-.5)-.0,.16)*ks(.86,t)*(1.-ks(.95,t))); }
      else {
        if(abs(p.x)>.10&&s>0.){ c=mix(c,uK2,ks(.115,s)); c=mix(c,mur,cz(s-.114,.0016)*.8); c*=.88+.12*ks(.0,s-.02+.012*sin(p.z*40.)); }
        else { float on=step(0.,p.z); vec2 q=vec2(p.x,p.y-.436); float ka=p.x*.75-(p.y-.44); // omuz kayışı
          float k=1.-ks(.017,abs(ka+.0)); c=mix(c,uK4,k*(1.-on)); c=mix(c,mur,cz(abs(ka)-.017,.0016)*.8*(1.-on)); c=mix(c,uK4*1.6,cz(abs(ka)-.0125,.0011)*step(.5,fract((p.x+p.y)*55.))*(1.-on));
          float y=yildiz(q,.047); y*=sign(1.); float ic=1.-ks(0.,y*1.); ic=on*(1.-smoothstep(-.0006,.0006,-y)); 
          float d=length(q); c=mix(c,uK1*.62,on*(1.-ks(.056,d))); c=mix(c,uK2,on*cz(d-.056,.0042)); c=mix(c,uK2,on*step(d,.05)*smoothstep(-.0008,.0008,y*uYS)); 
          c*=1.-.16*smoothstep(.40,.36,p.y); } } }
    else if(id<4.5){ c=uK3*(.92+.16*leke); }
    else if(id<5.5){ c=uK4*(.86+.26*leke); float tb=1.-ks(.0135,p.y); c=mix(c,R(244.,226.,190.)*.9,tb); c=mix(c,mur,cz(p.y-.0145,.0016)*.8);
      if(p.y>.02){ float b=cz(p.z-.012-(p.y-.05)*.3,.0085)*step(p.y,.098); c=mix(c,uK4*.55,b*ks(.02,p.y)); c=mix(c,uK2,cz(length(vec2(p.z-.012-(p.y-.05)*.3,p.y-.055))-.004,.006)*step(.06,abs(p.x))); float bu=smoothstep(.062,.078,p.z); c=mix(c,uK4*1.45,ks(.074,p.z+.006*cos(abs(abs(p.x)-.066)*70.))*step(p.y,.09)); } }
    else if(id<6.5){ c=R(255.,240.,212.)*(.93+.1*leke); }
    else if(id<7.5){ c=uK4*(.80+.20*leke); float k=min(t,1.-t); c=mix(c,uK2*.95,cz(k-.13,.035)); }
    else if(id<8.5){ c=uK2; c=mix(c,mur,cz(t-.32,.03)*.7); c=mix(c,uK5,ks(.5,t)); isl=.7; }
    else { c=uK5*(.90+.16*leke); float a=atan(p.x,p.z); c*=.80+.20*smoothstep(-.4,.3,sin(a*7.+t*7.)); if(p.y<.45||t>.88&&p.y<.47){} if(abs(p.x-.066)<.05&&p.z>.09&&p.y<.50){ c=mix(uK5,uK2,ks(.62,t)*(1.-ks(.72,t))+ks(.90,t)); } }
  }`;

  async function hazirla(gltf) {
    const kok = gltf.scene, L = []; kok.traverse(o => { if (o.isMesh) L.push(o); });
    for (const o of L) {
      const yuz = /yuz/.test(o.name), sac = /sac/.test(o.name), eski = o.material, doku = eski.map; doku.anisotropy = 8;
      o.material = yuz ? yuzBoya(doku) : sac ? MV.boya({ map: doku, isl: 0, yum: .07 }) : MV.boya({ map: doku, isl: 0, yum: .10, u: giysiU(), bas: GIYSI_BAS, desen: GIYSI }); eski.dispose(); o.frustumCulled = false; if (!yuz && !sac) o.userData.kendiU = giysiU;
      if (sac && !o.geometry.attributes.ck) { const uv = o.geometry.attributes.uv, c = new Float32Array(uv.count); for (let i = 0; i < uv.count; i++) { const t = 1 - (uv.getY(i) - .807) / .188; c[i] = uv.getX(i) > 1.0015 ? -1 + .45 * yum(.60, .88, t) : -.55 * yum(.7, .95, t); } o.geometry.setAttribute('ck', new THREE.BufferAttribute(c, 1)); } // tutam ucunda ince çizgi
      const k = MV.konturEkle(o, sac ? 1.6 : 2.0, { geri: sac ? .085 : yuz ? .50 : .16 }); k.frustumCulled = false; o.renderOrder = 0; await MV.nefes();
    }
    return { kok };
  }
  function giysiU() { const u = { uYS: { value: -1 } }; for (const a in RENK) u[a] = { value: new THREE.Color(RENK[a]) }; return u; }

  /* kopya başına: kendi yüzü, saç kemiği */
  function veri(k) {
    let D = k._feza; if (D && D.yuz.parent) return D;
    const yuz = bul(k.grup, o => o.isMesh && /yuz/.test(o.name) && o.name !== 'kontur'), sac = bul(k.grup, o => o.isBone && o.name === 'sac1'); if (!yuz) return null;
    if (!yuz.userData.fezaYuz) { yuz.material = yuzBoya(yuz.material.map); yuz.userData.fezaYuz = true; }
    if (yuz.morphTargetInfluences) for (const c of yuz.children) if (c.name === 'kontur') { c.morphTargetInfluences = yuz.morphTargetInfluences; c.morphTargetDictionary = yuz.morphTargetDictionary; }
    return D = k._feza = { yuz, U: yuz.material.userData.u, sac, q0: sac && sac.quaternion.clone(), gx: 0, gy: 0, mut: 0, sev: 0, e: { kasE: 0, ust: 0, alt: 0, odak: 0, dil: 0 }, a: { x: 0, v: 0 }, b: { x: 0, v: 0 }, p: V(), hiz: V(), ilk: true, son: 0 };
  }

  /* gülüş, çene, kaş, kırpma ve bakış iskeletten gelir (h); burada yalnız Feza'nın ince ifadeleri: kapaklar, kaş eğimi, dikkat kesilince dil ucu */
  const DUY = { normal: {}, mutlu: {}, odak: { kasE: .24, ust: .20, alt: .34, odak: .8, dil: .9 }, saskin: {}, uzgun: { kasE: -.34 } }, D0 = {};
  function yuz(k, h, t) {
    const D = veri(k); if (!D) return; const U = D.U, dt = kis(t - D.son, 0, .05); D.son = t; const E = DUY[k.duyguAd] || D0, e5 = 1 - Math.exp(-8 * dt); for (const a in D.e) D.e[a] += ((E[a] || 0) - D.e[a]) * e5; const e = D.e, od = e.odak;
    const gul = kis(h.gul || 0, -1, 1), cene = kis(h.cene || 0, 0, 1), sas = kis(h.sas || 0, 0, 1), kas = kis(h.kas || 0, -1, 1), gk = 1 - Math.exp(-22 * dt);
    D.gx += (kis(h.gzx || 0, -1.1, 1.1) - D.gx) * gk; D.gy += (kis(h.gzy || 0, -1.1, 1.1) - D.gy) * gk;
    /* çok sevinince gözler ara ara mutluluktan yay gibi kapanır */
    D.sev = gul > .75 && cene > .3 ? D.sev + dt : 0; const m = D.sev > .6 && (t * .55) % 1 > .62 ? 1 : 0; D.mut += (m - D.mut) * (1 - Math.exp(-18 * dt));
    const kp = D.mut > .4 ? 0 : kis(h.kirp || 0, 0, 1), aa = cene * .030, ag = gul >= 0 ? 1.02 + .45 * gul : 1.02 + 1.75 * gul;
    U.uKirp.value.set(kp, kp, D.mut); U.uGoz.value.set(0, 1 + .10 * sas + .03 * max(0, gul), e.ust + .35 * max(0, -kas), e.alt); U.uBak.value.set(D.gx, D.gy);
    U.uKas.value.set(kas * .9 + .5 * sas + .1, kas * .9 + .5 * sas + .1, e.kasE + .24 * max(0, -kas));
    U.uAgiz.value.set(max(.008, .0265 + .0045 * gul + .20 * aa - .009 * sas), ag, aa < .0015 ? 0 : aa, sas * .75); U.uAgx.value.set(od * .005, 0, cene < .12 ? e.dil : 0);
    const d = D.yuz.morphTargetDictionary, i = D.yuz.morphTargetInfluences; if (i) { i[d.saskin] = kis(cene, 0, 1.1); i[d.gulus] = kis((ag - .9) * .9 + aa * 12, 0, 1); i[d.yanak] = kis((h.yanak || 0) + .25 * max(0, gul), 0, 1); i[d.odak] = od; i[d.kirp] = max(kp, D.mut * .6); }
  }

  /* saç: başın hızına gecikerek uyar */
  const v1 = V(), q1 = new THREE.Quaternion(), e1 = new THREE.Euler();
  function ek(k, h, dt, t) {
    parmaklar(k); if (k._pel && dt > 0) k._pel.guncelle(dt, k);
    const D = veri(k); if (!D || !D.sac || !(dt > 0)) return; const b = D.sac; v1.setFromMatrixPosition(b.matrixWorld);
    if (D.ilk || v1.distanceToSquared(D.p) > 1) { D.p.copy(v1); D.ilk = false; } const x = v1.x - D.p.x, y = v1.y - D.p.y, z = v1.z - D.p.z; D.p.copy(v1); const o = min(1, dt * 18); D.hiz.x += (x / dt - D.hiz.x) * o; D.hiz.y += (y / dt - D.hiz.y) * o; D.hiz.z += (z / dt - D.hiz.z) * o;
    v1.copy(D.hiz); b.parent.getWorldQuaternion(q1); v1.applyQuaternion(q1.invert());                              // başın kendi yönünde
    const on = kis(-v1.y * .16 - v1.z * .045, -.42, .42), ya = kis(v1.x * .09, -.38, .38); yay(D.a, on, 3.4, .28, dt); yay(D.b, ya, 3.0, .30, dt);
    e1.set(kis(D.a.x, -.5, .5) * .8, 0, kis(D.b.x, -.45, .45)); b.quaternion.copy(D.q0).multiply(q1.setFromEuler(e1));
  }

  /* parmaklar: sol elde bir şey varsa yumruk, yoksa yarı kapalı. Sağ el kılıç tutunca KAVRA: ilk boğum uzar, parmak ucu kısalır; parmaklar kabzanın çevresini dolanır, başparmak üstüne kapanır */
  const KAVRA = { a1: .66, a2: 1.62, uz: 2.05, uc: .78, bas: [.5, .6, 1.2] };
  function parmaklar(k) {
    const E = k.elYuva; for (const s of ['L', 'R']) {
      const dolu = E && E[s].children.length, sk = dolu && s === 'R', t = sk ? 2 : dolu ? 1 : .42, q = s === 'L' ? -1 : 1, y = '_pk' + s; if (k[y] === t) continue; k[y] = t;
      for (const a of ['isaret2_', 'parmak2_']) { const b = k.kemik[a + s]; if (!b) continue; const p = b.userData.p0 || (b.userData.p0 = b.position.clone()); b.position.copy(p).multiplyScalar(sk ? KAVRA.uz : 1); b.scale.setScalar(sk ? KAVRA.uc : 1); }
      if (sk) { for (const a of ['isaret_', 'parmak_']) k.egik(a + s, 0, 0, q * KAVRA.a1); for (const a of ['isaret2_', 'parmak2_']) k.egik(a + s, 0, 0, q * KAVRA.a2); k.egik('bas_' + s, KAVRA.bas[0], KAVRA.bas[1], q * KAVRA.bas[2]); continue; }
      for (const [a, r] of [['isaret_', 1.25], ['isaret2_', 1.45], ['parmak_', 1.25], ['parmak2_', 1.45]]) k.egik(a + s, 0, 0, q * r * t); k.egik('bas_' + s, 0, t * .5, q * .5 * t);
    }
  }

  /* KILIÇ TUTUŞU (iskeletin _elde'sinin yerine, yalnız sağ el): kabza avucun içinde, bıçak başparmak yönünde. Bileğin yönü bıçaktan ve önkoldan çıkarılır; dönmeyi üst kol, önkol ve bilek paylaşır, bilek en çok ~48° kırılır; gerisini avuçta çapraz duruş (en çok 26°) alır, o da yetmezse bıçak önkoldan uzaklaşır. */
  const TUT = { ileri: .046, avuc: .029, kabza: .034, bilek: .84, capraz: .45 }, tf = V(), th = V(), tn = V(), tk = V(), tz = V(), tp = V(), ta = V(), tb = V(), tq = new THREE.Quaternion(), tM = new THREE.Matrix4(), tM0 = new THREE.Matrix4(), XE = V(1, 0, 0), ZE = V(0, 0, 1), YE = V(0, 1, 0);
  function tutus(k) {
    const el0 = k._elde, D = { n: V(1, 0, 0), a: 0, s: 0, ilk: true, E: V(0, 0, 1), son: V() };
    k._elde = function (u, y, dt, gg) {
      const Y = this.elYuva && this.elYuva[y]; if (y !== 'R' || !Y || !Y.children.length) return el0.call(this, u, y, dt, gg);
      const c = this.cik, I = KARAKTER.KI, B = this.B || 1; Y.scale.setScalar(1 / this.olcek);
      th.set(-c[I.wx], c[I.wy], c[I.wz]); if (th.lengthSq() < 1e-4) th.set(0, 1, .2); th.normalize().applyQuaternion(gg.D); if (D.hd && dt > 0 && !this._kayitli) { const a = D.hd.angleTo(th); if (a > 1e-4) { tb.crossVectors(D.hd, th); if (tb.lengthSq() < 1e-6) tb.copy(D.yz || YE); th.copy(D.hd).applyAxisAngle(tb.normalize(), min(a * (1 - Math.exp(-70 * dt)), 72 * dt)); } } (D.hd = D.hd || V()).copy(th); /* bıçak savruluşta eşit adımlarla döner, tek karede sıçramaz */ tf.copy(u.kd).applyQuaternion(u.b.D).normalize();
      if (this.silahBoy && this.uzW < .5) { const en = (.03 * B - u.e.P.y - tf.y * .05) / (this.silahBoy / this.olcek); if (th.y < en && en < .9) { const yt = Math.hypot(th.x, th.z) || 1e-3, m = Math.sqrt(1 - en * en) / yt; th.set(th.x * m, en, th.z * m); } }   // uç yere girmez
      /* önkol ile bıçağın düzlemi */
      let ac = Math.acos(kis(tf.dot(th), -1, 1)); tn.crossVectors(tf, th); const sn = tn.length(); if (sn > .12) tn.multiplyScalar(1 / sn); else { tn.multiplyScalar(1 / .12).addScaledVector(D.n, 1 - sn / .12).addScaledVector(tf, -tn.dot(tf)); if (tn.lengthSq() < 1e-6) tn.crossVectors(tf, YE); tn.normalize(); }
      const ger = Math.PI / 2 - ac, sg = ger < 0 ? -1 : 1, bi = sg * min(abs(ger) * .68, TUT.bilek), ca = sg * min(abs(ger) - abs(bi), TUT.capraz); ac = Math.PI / 2 - bi - ca;
      th.applyAxisAngle(tp.crossVectors(tf, th).lengthSq() > 1e-6 ? tp.normalize() : tn, ac - Math.acos(kis(tf.dot(th), -1, 1))); tn.addScaledVector(th, -tn.dot(th)).normalize();
      /* elin dönüşü bir karede sıçramaz: bıçak önkolun hizasından geçerken avuç yavaşça çevrilir */
      if (!D.ilk && !this._kayitli) { ta.copy(D.n).addScaledVector(th, -D.n.dot(th)); if (ta.lengthSq() > 1e-4) { ta.normalize(); tb.crossVectors(ta, tn); const f = Math.atan2(tb.dot(th), ta.dot(tn)), e = 26 * dt; for (let g = e; g < abs(f); g += .2) { tb.copy(ta).applyAxisAngle(th, Math.sign(f) * g); tz.copy(th).applyQuaternion(tq.setFromAxisAngle(tb, ca)); if (tk.crossVectors(tz, tb).dot(tf) > .5) { tn.copy(tb); break; } } } } D.n.copy(tn);
      tz.copy(th).applyQuaternion(tq.setFromAxisAngle(tn, ca)); tk.crossVectors(tz, tn).normalize();   // el: parmak yönü tk, başparmak tz; bıçak th
      /* dinlenme çerçevesinden (parmak kd, başparmak +z) bu yöne */
      ta.copy(ZE).addScaledVector(u.kd, -u.kd.z).normalize(); tb.crossVectors(u.kd, ta); tM0.makeBasis(u.kd, ta, tb); tb.crossVectors(tk, tz); tM.makeBasis(tk, tz, tb).multiply(tM0.transpose()); u.e.D.setFromRotationMatrix(tM);
      /* önkolun kendi ekseninde dönmesi: üst kol, önkol, bilek paylaşır */
      tp.copy(tz).addScaledVector(tf, -tz.dot(tf)); if (tp.lengthSq() < 1e-4) tp.crossVectors(tn, tf); tp.normalize(); ta.applyQuaternion(u.b.D); ta.addScaledVector(tf, -ta.dot(tf)).normalize(); tb.crossVectors(ta, tp); let a = Math.atan2(tb.dot(tf), ta.dot(tp)); if (!D.ilk && !this._kayitli) { if (a - D.a > Math.PI && a > 2.6) a -= 2 * Math.PI; else if (a - D.a < -Math.PI && a < -2.6) a += 2 * Math.PI; } D.a = a; const h55 = a * .55; D.s = D.ilk || this._kayitli ? h55 : D.s + kis(h55 - D.s, -24 * dt, 24 * dt); D.ilk = false; this._burma = D.s; this._bilek = bi; this._capraz = ca;
      u.b.D.premultiply(tq.setFromAxisAngle(tf, D.s)); tb.copy(u.b.P).sub(u.a.P).normalize(); u.a.D.premultiply(tq.setFromAxisAngle(tb, D.s * .33));
      /* avucun içi: bilekten parmak köküne, oradan avuca doğru */
      tb.crossVectors(tz, tk); tp.copy(u.e.P).addScaledVector(tk, TUT.ileri).addScaledVector(tb, TUT.avuc).addScaledVector(th, TUT.kabza / this.olcek); Y.position.copy(tp);
      /* geniş yüz: savrulurken yukarı (kameraya), dururken göğsün önüne bakar */
      const E = D.E; ta.copy(th).multiplyScalar(.5).add(tp); if (dt > 0) { tb.copy(ta).sub(D.son); const h = tb.length() / dt; D.son.copy(ta); if (h > 1.6) { tb.set(0, 1, 0).addScaledVector(th, -th.y); if (tb.lengthSq() > .06) { tb.normalize(); if (tb.dot(E) < 0) tb.negate(); E.lerp(tb, 1 - Math.exp(-h * 9 * dt)); } } else { tb.copy(ZE).applyQuaternion(gg.D); if (tb.dot(E) < 0) tb.negate(); E.lerp(tb, 1 - Math.exp(-5 * dt)); } }
      tb.copy(E).addScaledVector(th, -E.dot(th)); if (tb.lengthSq() < 1e-4) tb.copy(XE).addScaledVector(th, -th.x); tb.normalize(); if (D.yz && dt > 0 && !this._kayitli) { tk.copy(D.yz).addScaledVector(th, -D.yz.dot(th)); if (tk.lengthSq() > 1e-3) { tk.normalize(); ta.crossVectors(tk, tb); const f = Math.atan2(ta.dot(th), tk.dot(tb)); tb.copy(tk).applyAxisAngle(th, f * (1 - Math.exp(-30 * dt))); } } (D.yz = D.yz || V()).copy(tb); ta.crossVectors(th, tb); Y.quaternion.setFromRotationMatrix(tM.makeBasis(ta, th, tb));
    };
  }

  KAR.tanim('feza', {
    boy: 1.70, modelBoy: 1.0, model: 'feza', no: 5, hazirla,
    kemik: { kok: 'kok', govde: 'govde', gogus: 'gogus', boyun: 'boyun', kafa: 'kafa', kolL: 'kol_L', kolAltL: 'kol_alt_L', elL: 'el_L', bacakL: 'bacak_L', bacakAltL: 'bacak_alt_L', ayakL: 'ayak_L', kolR: 'kol_R', kolAltR: 'kol_alt_R', elR: 'el_R', bacakR: 'bacak_R', bacakAltR: 'bacak_alt_R', ayakR: 'ayak_R' },
    parmak: { L: ['isaret_L', 'isaret2_L', 'parmak_L', 'parmak2_L', 'bas_L'], R: ['isaret_R', 'isaret2_R', 'parmak_R', 'parmak2_R', 'bas_R'] },
    yuz, ek, huy: { adim: 1, ziplama: 0, sallan: 0, kol: 1 }
  });

  /* ══════════ DONANIM YUVALARI ve KOLAY ARAYÜZ (anlatım: K/oyun/HAZIR_feza.md) ══════════
     bas/govde/sirt/boyun yuvalarının içi MODEL ölçüsünde (ayak tabanı 0,0,0 · tepe y=1.0 · +z ön · Feza T duruşu): parçayı dinlenen gövdenin üstüne yerleştir, kemiğe kendisi oturur.
     el/sol yuvalarının içi METRE (oyun birimi): sap 0,0,0'da, uç +y. */
  const YUVA_KEMIK = { bas: 'kafa', govde: 'gogus', boyun: 'gogus', sirt: 'gogus', kemer: 'govde', omuzL: 'kol_L', omuzR: 'kol_R', onkolL: 'kol_alt_L', onkolR: 'kol_alt_R', ayakL: 'ayak_L', ayakR: 'ayak_R' }, ES_AD = { silah: 'el', baslik: 'bas', zirh: 'govde', pelerin: 'sirt' };
  function yuvala(k) {
    k.yuva = {}; k.elYuva = { L: new THREE.Group(), R: new THREE.Group() }; k.ic.add(k.elYuva.L, k.elYuva.R); k.yuva.el = k.elYuva.R; k.yuva.sol = k.elYuva.L;
    for (const y in YUVA_KEMIK) { const g = k.yuva[y] = new THREE.Group(), d = k.kalip.din[YUVA_KEMIK[y]]; g.name = 'yuva_' + y; g.quaternion.copy(d.q).invert(); g.position.copy(d.p).negate().applyQuaternion(g.quaternion); k.kemik[YUVA_KEMIK[y]].add(g); }
  }
  /* PELERİN: 5 eklemli, konturu birlikte sallanan kumaş. o: {boy: etek y (model, .10-.30), en: 1, ust, map|desen|renk, u, bas, sekil: (u -1..1, v 0..1) → etek kesimi (v'ye eklenen)} → {grup, ag, malzeme}. desen'de vU: x 0..1 soldan sağa, y 0 omuz 1 etek; vNo.z<0 dış yüz */
  function pelerin(o = {}) {
    const NX = 8, NY = 9, KEM = 5, ust = .535, alt = o.boy || .12, en = o.en || 1, P = [], N = [], U = [], SI = [], SW = [], I = [];
    for (let yz = 0; yz < 2; yz++) for (let j = 0; j <= NY; j++) for (let i = 0; i <= NX; i++) {
      const u = i / NX * 2 - 1, v0 = j / NY, v = min(1.12, v0 + (o.sekil ? o.sekil(u, v0) * v0 : 0)), w = (.098 + .085 * Math.pow(v, .8)) * en, y = ust + .012 * (1 - u * u) - (ust - alt) * v, kv = Math.cos(u * 1.35), dal = .011 * Math.cos(u * 9.4) * yum(.1, .8, v);
      const kal = .0055 * (1 - .9 * max(Math.pow(abs(u), 6), Math.pow(v0, 10)));
      P.push(u * w, y, -.045 - .075 * kv * (1 - .12 * v) - .050 * yum(.0, .35, v) - .030 * v + dal + (yz ? kal : -kal)); N.push(0, 0, yz ? 1 : -1); U.push((u + 1) / 2, v0);
      const b = kis(v * KEM - .15, 0, KEM - .001), a = Math.floor(b), f = b - a; SI.push(a, min(KEM, a + 1), 0, 0); SW.push(1 - f, f, 0, 0);
    }
    const S = NX + 1, T = S * (NY + 1), dort = (a, b, c, d) => I.push(a, b, c, a, c, d); for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const a = j * S + i; dort(a, a + 1, a + S + 1, a + S); dort(T + a, T + a + S, T + a + S + 1, T + a + 1); }
    for (let j = 0; j < NY; j++) { const a = j * S, b = a + S, c = a + NX, d = c + S; dort(a, b, T + b, T + a); dort(c, T + c, T + d, d); } for (let i = 0; i < NX; i++) { const a = i, b = i + 1, c = NY * S + i, d = c + 1; dort(a, T + a, T + b, b); dort(c, d, T + d, T + c); }
    const g = new THREE.BufferGeometry(), F = (a, n) => new THREE.Float32BufferAttribute(a, n); g.setAttribute('position', F(P, 3)); g.setAttribute('uv', F(U, 2)); g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(SI, 4)); g.setAttribute('skinWeight', F(SW, 4)); g.setIndex(I); g.computeVertexNormals();
    const m = o.malzeme || MV.boya({ map: o.map, renk: o.renk || (o.map || o.desen ? 0xffffff : '#d8344a'), isl: 0, yum: .12, desen: o.desen, u: o.u, bas: o.bas }), grup = new THREE.Group(), K = []; let u = grup, y0 = 0;
    for (let i = 0; i <= KEM; i++) { const b = new THREE.Bone(), y = i ? ust - (ust - alt) * (i - .5) / KEM : ust; b.position.set(0, y - y0, i ? 0 : -.115); y0 = y; u.add(b); K.push(b); u = b; }
    grup.updateMatrixWorld(true); const a = new THREE.SkinnedMesh(g, m); a.frustumCulled = false; grup.add(a); a.updateMatrixWorld(true); a.bind(new THREE.Skeleton(K)); const kn = MV.konturEkle(a, 2.0, { geri: .06 }); kn.frustumCulled = false;
    const Yy = K.map(() => ({ a: { x: .05, v: 0 }, b: { x: 0, v: 0 }, c: { x: 0, v: 0 } })), once = V(), hiz = V(), p = V(), q = new THREE.Quaternion(), oy = { v: 0 }; let t = 0, ilk = true;
    return { grup, ag: a, malzeme: m, pelerin: true, ruzgar: 0, guncelle(dt, k) {
      dt = min(dt, .05); t += dt; p.setFromMatrixPosition(k.kemik.gogus.matrixWorld); if (ilk || p.distanceToSquared(once) > 4) { once.copy(p); ilk = false; } const e = min(1, dt * 16); hiz.x += ((p.x - once.x) / dt - hiz.x) * e; hiz.y += ((p.y - once.y) / dt - hiz.y) * e; hiz.z += ((p.z - once.z) / dt - hiz.z) * e; once.copy(p);
      const yon = k.dYon + (k.cik ? k.cik[KARAKTER.KI.yaw] : 0), sn = Math.sin(yon), cs = Math.cos(yon), ko = k.oyunHizi || 0, ile = hiz.x * sn + hiz.z * cs, yan = hiz.x * cs - hiz.z * sn, yv = sarYon(yon - (oy.y === undefined ? yon : oy.y)) / dt; oy.y = yon; oy.v += (kis(yv, -12, 12) - oy.v) * e;
      const il = kis(max(ile, ko), -4, 7), egim = k.cik ? k.cik[KARAKTER.KI.pit] + k.cik[KARAKTER.KI.gpit] : 0, top = kis(il * .135 + this.ruzgar * .5 + abs(oy.v) * .035 - hiz.y * .10, -.02, 1.15) - kis(egim, -.3, .5) * .75;
      for (let i = 1; i < K.length; i++) { const y = Yy[i], n = i / KEM, gz = .5 + .5 * min(1, abs(il) / 4 + this.ruzgar), dl = Math.sin(t * (3 + 6 * gz) - i * 1.05) * (.018 + .085 * gz * n), pay = i === 1 ? .42 : i === 2 ? .26 : .13;
        yay(y.a, top * pay + (i === 1 ? .03 : 0), 3.3 - .28 * i, .34, dt); yay(y.b, kis(-yan * .05 - oy.v * .028, -.30, .30) * (.4 + .25 * n), 2.7 - .2 * i, .34, dt); K[i].rotation.set(kis(y.a.x, i === 1 ? -.04 : -.22, .75) + dl, 0, kis(y.b.x, -.3, .3) + dl * .25); }
    } };
  }
  const sarYon = a => { a = (a + Math.PI) % (Math.PI * 2); return (a < 0 ? a + Math.PI * 2 : a) - Math.PI; };
  const L = HAREKET.liste, TAMK = {}, SD = window.SINIF_VARSAYILAN = 'savasci';
  /* sınıfa özgü hareket varsa o: 'vur1' + buyucu → 'sv_vur1_buyucu' (ad tablosu bir kez kurulur, çöp üretmez) */
  const TAMS = (ad, sn) => { const T = TAMK[sn] || (TAMK[sn] = {}); if (T[ad]) return T[ad]; const y = ad.startsWith('sv_') ? ad.slice(3) : ad; return T[ad] = L['sv_' + y + '_' + sn] ? 'sv_' + y + '_' + sn : L['sv_' + y] ? 'sv_' + y : ad; };
  function kur(o) {
    const k = KARAKTER.olustur('feza', 'biz', o); k.hareketHizi = 0; k.basEk = -.15; if (!k.hazir) throw new Error('önce await FEZA.yukle()'); yuvala(k); tutus(k); k.donguAd = 'sv_dur'; k.anim('sv_dur');
    const g0 = k.guncelle, DON = {}; k.sinif = o && o.sinif || null; const sn = () => k.sinif || window.SINIF && SINIF.simdi && SINIF.simdi() || SD, TAM = ad => TAMS(ad, sn());
    /* k.sinif = 'savasci'|'buyucu'|'karma' bu Feza'ya özel (seçim ekranı); null ise SINIF.simdi() */
    k.hareketBilgi = ad => { const c = L[TAM(ad)]; return c ? { ad: c.ad, sure: c.sure, temas: c.temas || 0, temas2: c.temas2 || 0, iz: c.iz || null, tam: !!c.tam } : null; };
    /* büyücüde silahların 'asa' vuruşu sırayla vur1-2-3_buyucu olur; hız, temas aynı âna gelsin diye ölçeklenir */
    let zs = 0, asN = 0, asT = -9; const ASA = L.sv_asa ? L.sv_asa.temas : .19;
    k.oynat = (ad, v) => { const vn = ad === 'vur1' ? 1 : ad === 'vur2' ? 2 : ad === 'vur3' ? 3 : 0; if (vn) { asN = vn % 3; asT = zs; }
      else if (ad === 'asa' && sn() === 'buyucu') { if (zs - asT > 1.15) asN = 0; ad = asN === 0 ? 'vur1' : asN === 1 ? 'vur2' : 'vur3'; asN = (asN + 1) % 3; asT = zs; v = Object.assign({}, v, { cabuk: (v && v.cabuk || 1) * k.vurusAni(ad) / ASA }); }
      const t = TAM(ad), c = L[t]; if (!c) return k; if (c.dongu) { k.sabitDongu = /^(dur|yuru|kos)$/.test(ad) ? null : t; if (k.sabitDongu) { k.katmanKes(); k.anim(t, v); } return k; } k.katman(t, v); return k; };
    k.dur = () => { k.sabitDongu = null; k.katmanKes(); return k; };
    k.suruyor = ad => !!k.kt && (!ad || k.kt.ad === TAM(ad)); k.hareketSuresi = ad => (L[TAM(ad)] || {}).sure || 0; k.vurusAni = ad => (L[TAM(ad)] || {}).temas || 0; k.izde = () => { const t = k.kt, z = t && t.c.iz; return !!z && t.t >= z[0] && t.t <= z[1]; };
    k.guncelle = function (dt, hx, hz) { zs += dt; // hx,hz verilmezse hareketHizi (u/sn) baktığı yöne uygulanır
      if (hx === undefined) { const y = k.grup.rotation.y; hx = Math.sin(y) * k.hareketHizi; hz = Math.cos(y) * k.hareketHizi; } const h = Math.hypot(hx, hz || 0); k.oyunHizi = h; const ad = k.sabitDongu && h < .3 ? k.sabitDongu : h < .25 ? TAM('dur') : h < (k.animAd === TAM('kos') ? 2.2 : 2.7) ? TAM('yuru') : TAM('kos'); if (k.animAd !== ad) k.anim(ad);
      g0.call(k, dt, hx, hz || 0); for (const y in DON) if (DON[y] && DON[y].guncelle && !DON[y].pelerin) DON[y].guncelle(dt, h); };
    /* tak('el', Object3D ya da {grup, …}) · tak('el', null) çıkarır. Yuva adları: el sol bas govde boyun sirt kemer omuzL omuzR onkolL onkolR ayakL ayakR (silah/baslik/zirh/pelerin de olur) */
    k.tak = (y, n) => { y = ES_AD[y] || y; const Y = k.yuva[y]; if (!Y) return k; while (Y.children.length) Y.remove(Y.children[0]); DON[y] = n || null; if (y === 'sirt') k._pel = n && n.pelerin ? n : null; if (n) Y.add(n.grup || n); if (y === 'el') k.silahBoy = n ? n.boy || boyu(n.grup || n) : 0; return k; };
    k.takili = y => DON[ES_AD[y] || y] || null;
    k.silahUcu = v => { const Y = k.yuva.el; Y.updateWorldMatrix(true, false); return v.set(0, k.silahBoy || .5, 0).applyMatrix4(Y.matrixWorld); }; k.silahDibi = v => { const Y = k.yuva.el; Y.updateWorldMatrix(true, false); return v.set(0, (k.silahBoy || .5) * .3, 0).applyMatrix4(Y.matrixWorld); };
    /* giysi rengi: {kumas, sus, pantolon, deri, atki} (verilmeyen ilk rengine döner) */
    k.giysiRenk = r => { r = r || {}; const D = { kumas: 'uK1', sus: 'uK2', pantolon: 'uK3', deri: 'uK4', atki: 'uK5' }; for (const a in D) if (k.u[D[a]]) k.u[D[a]].value.set(r[a] || RENK[D[a]]); return k; };
    return k;
  }
  function boyu(g) { let m = .5; g.updateMatrixWorld(true); const t = new THREE.Matrix4().copy(g.matrixWorld).invert(); g.traverse(a => { if (a.isMesh && a.name !== 'kontur') { a.geometry.computeBoundingBox(); const b = a.geometry.boundingBox, c = b.clone().applyMatrix4(new THREE.Matrix4().multiplyMatrices(t, a.matrixWorld)); m = max(m, c.max.y + g.position.y); } }); return m; }
  window.FEZA = { yukle: () => KARAKTER.yukle('feza'), kur, pelerin, RENK, KAVRA, TUT, hareketler: () => Object.keys(L).filter(a => a.startsWith('sv_')).map(a => a.slice(3)) };
})();
