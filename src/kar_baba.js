/* Baba ve AILE: Baba ile Hala'nın ortak yüzü (futboldaki gibi, DEĞİŞMEZ), macera giysisi, donanımı ve saç yayı. Modeller: model/baba.js, model/hala.js (gecici/dostlar/sade.js).
   Gövdenin dokusu yok: giysi gölgendiricide boyanır (GIYSI), pelerin/omuzluk/etek/asa DOST.giydir ile örülür (DONANIM). Gövde uv = (parça no, köşe gölgesi). Parça: 0 ten 1 gömlek 2 yaka 3 şort 4 çorap 5 ayakkabı 6 saç 7 bant 8 küpe 10+ bukle dokusu.
   Asa: k.asaH = [yaw, pit, rol] (göğse göre; [0,0,0] dik durur) her kare harekette yazılır; yazılmazsa dik taşınır. Sahibi: dostlar. */
(function () {
  'use strict';
  const kis = MV.kis, yum = MV.yum, max = Math.max, min = Math.min, abs = Math.abs, V = (x, y, z) => new THREE.Vector3(x, y, z);
  const YUZ_BAS = `
  float kap(vec2 p, vec2 a, vec2 b, float r0, float r1){ vec2 d=b-a; float h=clamp(dot(p-a,d)/dot(d,d),0.,1.); return length(p-a-d*h)-mix(r0,r1,h); }
  float dol(float d){ float w=length(vec2(dFdx(d),dFdy(d)))*.75+1e-6; return 1.-smoothstep(-w,w,d); }
  float ustK(float x){ x=clamp(x-.10*(1.-x*x),-1.,1.); return .0350*pow(max(1.-x*x,0.),.60); }
  float altK(float x){ return -.0290*pow(max(1.-x*x,0.),.72); }`;
  const YUZ = o => `
  if(vP.z>.045&&p.y>.572&&p.y<.83){
    vec3 ink=R(48.,22.,40.); float s=p.x<0.?-1.:1.;
    { // göz
      vec2 e=vec2(abs(p.x)-.0735,p.y-.7020)/${o.goz}; float ki=s>0.?uKirp.x:uKirp.y, mu=uKirp.z, W=.0350, x=e.x/W, xc=clamp(x,-1.,1.);
      float u0=ustK(xc), a0=altK(xc), al=mix(a0,u0*.80,mu)+uGoz.w*.010*(1.-xc*xc), us=mix(u0,mix(a0*.55,a0,.5),ki)-uGoz.z*.012*(1.-xc*xc); us=max(us,al);
      float ex=.06, xb=clamp(x+ex,-1.,1.), uf=ustK(xb), af=altK(xb), alb=mix(af,uf*.80,mu), usb=max(mix(uf,mix(af*.55,af,.5),ki),alb), eg=clamp((usb-us)/(ex*W),-2.2,2.2);
      float ic=max(max(e.y-us,al-e.y),abs(e.x)-W); float acik=clamp((us-al)/.012,0.,1.);
      vec3 ak=mix(R(255.,252.,246.),R(206.,190.,214.),smoothstep(.013,.004,us-e.y)); 
      vec2 g=e-vec2(s*uBak.x*.0095-.0020,uBak.y*.0075-.0015); g.y*=.92; float ir=.0236*uGoz.y, rr=length(g)/ir;
      vec3 iris=mix(R(46.,22.,20.),R(${o.iris}),smoothstep(.25,-.95,g.y/ir)*smoothstep(1.,.45,abs(rr-.62)+.2)); iris=mix(iris,R(24.,10.,18.),dol(length(g)-ir*.54)); iris=mix(iris,ink,1.-dol(length(g)-ir*.90));
      ak=mix(ak,iris,dol(length(g)-ir));
      vec2 gw=vec2(g.x*s,g.y); ak=mix(ak,vec3(1.),dol(length(gw-ir*vec2(-.34,.42))-ir*.27)); ak=mix(ak,vec3(1.),dol(length(gw-ir*vec2(.36,-.40))-ir*.13)*.9);
      float kap1=dol(ic); if(abs(e.x)<.05&&abs(e.y)<.05){ c=mix(c,ak,kap1); duz=max(duz,kap1*.92); isl=0.; }
      float du=abs(e.y-us)/sqrt(1.+eg*eg)-(.0030+.0016*smoothstep(-1.,.8,x)); du=max(du,abs(e.x)-W); float yk=ustK(.93), yy=mix(yk,altK(.93),ki); yy=mix(yy,yk*.9,mu);
      du=min(du,kap(e,vec2(W*.90,yy),vec2(W*1.13,yy+.0030*(1.-ki*1.5)),.0040,.0010)); c=mix(c,ink,dol(du)*step(abs(e.y),.05));
      float da=abs(e.y-al)-.0011; da=max(da,abs(e.x-.004)-W*.72); c=mix(c,mix(c,ink,.62),dol(da)*(1.-mu)*step(.2,acik));
      float yk2=u0+.0085; c=mix(c,R(206.,122.,98.),dol(max(abs(e.y-yk2*(1.-ki*.25))-.0008,abs(e.x+.002)-W*.70))*.6*(1.-mu));    // kapak kıvrımı
      ${o.kirpik||''}
      // kaş
      vec2 k=vec2(abs(p.x)-.0740,p.y-${o.kasY}-(s>0.?uKas.x:uKas.y)*.016); k.y-=-k.x*uKas.z*.5+.0040*(1.-k.x*k.x/.0011)*${o.kasE}; float kx=k.x/.0310; float kd=abs(k.y)-${o.kas}*(1.-.62*smoothstep(-.2,1.,kx))*smoothstep(-1.02,-.80,kx); kd=max(kd,abs(k.x)-.0310); c=mix(c,R(${o.kasR}),dol(kd));
    }
    ${o.once||''}
    { // ağız: uAgiz = yarı genişlik, gülüş, açıklık, yuvarlaklık
      vec2 m=vec2(p.x-uAgx.x,p.y-.6170); float w=uAgiz.x, x=m.x/w, xc=clamp(x,-1.,1.), q=1.-xc*xc, kok=sqrt(max(q,0.));
      float us=uAgiz.y*(1.-.40*smoothstep(0.,.018,uAgiz.z))*(.0110*xc*xc-.0045)+uAgx.y*xc*.004+uAgiz.w*.0100*kok, al=us-uAgiz.z*mix(pow(max(q,0.),.62),kok,uAgiz.w)-uAgiz.w*.0100*kok;
      float ic=max(max(m.y-us,al-m.y),abs(m.x)-w), k1=dol(ic)*step(.0015,uAgiz.z);
      vec3 a=mix(R(126.,30.,48.),R(84.,18.,42.),smoothstep(-.004,-.02,m.y-us)); float dl=length((m-vec2(0.,us-uAgiz.z*1.12))/vec2(w*.78,uAgiz.z*.62+.0001))-1.; a=mix(a,R(240.,112.,112.),1.-smoothstep(-.06,.06,dl));
      float dy=us-m.y; a=mix(a,R(255.,252.,244.),dol(max(dy-min(.0085,uAgiz.z*.30),abs(m.x)-w*.80))*step(.012,uAgiz.z)*(1.-uAgiz.w)); c=mix(c,a,k1); duz=max(duz,k1); isl*=1.-k1;
      float eg=uAgiz.y*(1.-.40*smoothstep(0.,.018,uAgiz.z))*.022*xc/w, d=min(abs(m.y-us),mix(1.,abs(m.y-al)*.8,step(.0015,uAgiz.z)))/sqrt(1.+eg*eg)-.0021*(.55+.45*kok); d=max(d,abs(m.x)-w);
      float ac=(.0110-.0045)*(1.-.40*smoothstep(0.,.018,uAgiz.z)); d=min(d,kap(vec2(abs(m.x),m.y),vec2(w*.97,uAgiz.y*ac),vec2(w*1.10,uAgiz.y*ac+.0032*uAgiz.y),.0016,.0006)); c=mix(c,ink,dol(d));
      if(uAgx.z>.01){ vec2 t=m-vec2(w*.55,us*0.-.0052*uAgx.z); float dt=length(t/vec2(.0100,.0104*uAgx.z+.0005)); float o=dol((dt-1.)*.008), o2=dol((dt-.76)*.008); o*=step(m.y,us+.001); c=mix(c,ink,o); c=mix(c,R(244.,120.,122.),o2*step(m.y,us-.0014)); duz=max(duz,o); } // dikkat kesilince dil ucu
      ${o.dudak||''}    // alt dudak gölgesi
      vec2 n=vec2(abs(p.x),p.y-.6500); c=mix(c,R(206.,112.,92.),dol(max(abs(n.y+.0022*(1.-n.x*n.x/.00022))-.0010,n.x-.0125))*.75); // burun altı
    }
  }`;
  function yuzU() { return { uKirp: { value: V(0, 0, 0) }, uGoz: { value: new THREE.Vector4(0, 1, 0, 0) }, uBak: { value: new THREE.Vector2() }, uKas: { value: V(0, 0, 0) }, uAgiz: { value: new THREE.Vector4(.027, 1, 0, 0) }, uAgx: { value: V(0, 0, 0) } }; }
  const bul = (kok, f) => { let r = null; kok.traverse(o => { if (!r && f(o)) r = o; }); return r; };
  const yay = (s, h, f, z, dt) => { const w = 6.2832 * f, n = max(1, Math.ceil(dt * 90)), a = dt / n; for (let i = 0; i < n; i++) { s.v += (w * w * (h - s.x) - 2 * z * w * s.v) * a; s.x += s.v * a; } return s.x; };

  /* ---------- ten ve sakal (yüzün altı) ---------- */
  const TEN = o => `
    p=vec3(vU,vP.z); c=R(${o.ten}); float yk=length(vec2(p.x,(vP.z)*1.5));
    c=mix(c,R(${o.tenK}),smoothstep(.62,.555,p.y)*.55+smoothstep(.45,.75,gr(vP.xy*70.+vP.z*40.))*.10);
    c=mix(c,R(${o.tenK}),smoothstep(.79,.86,p.y)*.35);
    { vec2 a=vec2(abs(p.x)-${o.yanakX},p.y-.6520); float yn=dot(a/vec2(.030,.019),a/vec2(.030,.019)); c=mix(c,R(${o.allik}),exp(-yn)*${o.allikG}*step(.03,vP.z)); }
    c=mix(c,R(${o.allik}),smoothstep(.022,.006,length(vec2(p.x,p.y-.668)))*.30*step(.08,vP.z));                                   // burun ucu
    { float ku=smoothstep(.166,.180,abs(p.x)); c=mix(c,R(${o.allik}),ku*.35); vec2 k=vec2(abs(p.x)-.186,p.y-.690); c=mix(c,R(170.,84.,70.),dol(abs(length(k*vec2(1.,.72))-.0125)-.0016)*step(0.,vP.z-.0)*.7*ku); }
    ${o.sakal || ''}`;
  const SAKAL = `{ float ar=smoothstep(.02,-.02,vP.z)*smoothstep(.700,.715,p.y)*step(abs(p.x),.162); c=mix(c,R(92.,57.,44.),ar); } { float a=atan(abs(p.x)*.92,max(vP.z*1.5+.03,-.2)); float ax=abs(p.x);
      float ust=.6080; ust=mix(ust,.6260,smoothstep(.036,.080,ax)); ust=mix(ust,.6560,smoothstep(.080,.126,ax)); ust=mix(ust,.7700,smoothstep(.132,.146,ax)); ust+=(gr(vec2(p.x*260.,2.))-.5)*.0045;
      float d=p.y-ust; d=max(d,-(length(vec2(p.x,(p.y-.6120))/vec2(.0370,.0120))-1.)*.014);                                      // ağız çevresi açık
      float by=.6365-.0060*smoothstep(.010,.052,ax)-ax*ax*2.4; float bi=abs(p.y-by)-.0088*smoothstep(.060,.030,ax)*(.55+.45*smoothstep(.0,.010,ax)); bi=max(bi,ax-.0560); bi=mix(-.004,bi,max(smoothstep(.002,.010,ax),max(step(.6440,p.y),step(p.y,.6290)))); d=min(d,bi);                 // bıyık
      float al=smoothstep(.545,.560,p.y); d=max(d,.548-p.y); d=max(d,-vP.z-.004); d=max(d,ax-.1600);
      float s=dol(d); vec2 yo=vec2(p.x*(1.+(.66-p.y)*2.),p.y); float tel=gr(vec2(yo.x*330.,yo.y*46.+gr(yo*60.)*2.)); vec3 sk=mix(R(66.,38.,32.),R(116.,72.,52.),smoothstep(.35,.85,tel)); sk=mix(sk,R(40.,20.,26.),smoothstep(.36,.18,tel)*.7);
      sk=mix(sk,R(160.,136.,122.),smoothstep(.030,.010,ax)*smoothstep(.600,.575,p.y)*smoothstep(.45,.7,tel)*.65);                       // çenede azıcık kır
      c=mix(c,R(150.,92.,74.),dol(d-.0050)*.40); c=mix(c,sk,s); c=mix(c,R(48.,22.,34.),dol(abs(d)-.0011)*.75*max(smoothstep(.006,.015,ax),step(p.y,.625))); }`;
  const YUZLER = {
    baba: { ten: '244.,190.,152.', tenK: '214.,144.,112.', allik: '236.,120.,96.', allikG: '.42', yanakX: '.0980', goz: '.90', iris: '112.,62.,34.', kas: '.0088', kasY: '.7555', kasE: '.6', kasR: '58.,32.,30.', sakal: SAKAL },
    hala: { ten: '252.,206.,174.', tenK: '232.,160.,130.', allik: '250.,112.,116.', allikG: '.62', yanakX: '.1020', goz: '1.04', iris: '150.,88.,36.', kas: '.0036', kasY: '.7640', kasE: '1.5', kasR: '92.,46.,34.',
      kirpik: `for(int i=0;i<3;i++){ float f=float(i), kx=W*(.62+.22*f), ky=mix(ustK(kx/W),altK(kx/W),ki); ky=mix(ky,ustK(min(kx/W,.98))*.9,mu); vec2 a0=vec2(kx,ky); c=mix(c,ink,dol(kap(e,a0,a0+vec2(.0050+.0032*f,(.0125-.0022*f)*(1.-1.5*ki*(1.-mu))),.0022,.0006))); }
      { float gk=max(e.y-us-.010,us-e.y); c=mix(c,R(206.,120.,150.),smoothstep(.004,-.004,gk)*smoothstep(W,W*.6,abs(e.x))*.32*(1.-mu)); }`,
      dudak: `{ float al2=min(us,al); float dd=max(abs(m.y-al2+.0045)-.0040*kok,abs(m.x)-w*.86); c=mix(c,R(226.,92.,104.),dol(dd)*.62); c=mix(c,R(255.,176.,176.),dol(max(abs(m.y-al2+.0040)-.0010,abs(m.x+.004)-w*.26))*.7); float du2=max(abs(m.y-us-.0030)-.0026*kok*(1.-.45*exp(-m.x*m.x/.00002)),abs(m.x)-w*.80); c=mix(c,R(210.,78.,94.),dol(du2)*.5); }`,
      once: `` }
  };
  const yuzBoya = tip => { const o = YUZLER[tip]; return MV.boya({ isl: 0, yum: .10, u: yuzU(), bas: YUZ_BAS, desen: TEN(o) + YUZ(o) }); };

  /* ---------- gövde: ten, forma, yaka, şort, çorap, krampon, saç, bant, küpe ---------- */
  const GOV_BAS = YUZ_BAS + `
  float yildiz(vec2 p,float r){ float a=atan(p.x,p.y), n=6.28318/5.; a=abs(mod(a+n*.5,n)-n*.5); vec2 q=length(p)*vec2(cos(a),sin(a)); vec2 A=vec2(r,0.), B=r*.50*vec2(cos(.628318),sin(.628318)); vec2 e=B-A, w=q-A; float h=clamp(dot(w,e)/dot(e,e),0.,1.); return length(w-e*h)*sign(e.x*w.y-e.y*w.x)*-1.; }
  float dikis(float d,float s){ return dol(abs(d)-.0011)*smoothstep(.35,.45,abs(fract(s)-.5)*1.6); }
  vec3 kumas(vec3 c,vec3 ko,vec3 p,float ao){ float a=atan(p.x,p.z), n=gr(vec2(a*2.2+p.y*13.,p.y*24.-a*3.)), m=gr(vec2(p.x*34.+p.z*20.,p.y*30.)); c=mix(c,ko,smoothstep(.62,.80,n)*.42); c=mix(c,ko,(1.-ks(.026,abs(n-.60)))*smoothstep(.3,.7,m)*.55); c=mix(c,min(c*1.16+.03,1.),smoothstep(.34,.16,n)*.45); return mix(c,ko,(1.-smoothstep(.12,.62,ao))*.70); }`;
  const GOVDE = o => `
  float pr=floor(vU.x+.5), ao=vU.y; vec3 SA=R(255.,204.,74.), KR=R(255.,246.,228.), ink=R(48.,22.,44.);
  float ax=abs(p.x); vec2 kd=vec2(${o.dir}); float ks0=dot(vec2(ax,p.y)-vec2(${o.om}),kd);
  if(vU.x>9.5){ c=texture2D(uSac,vec2(vU.x-10.,vU.y)).rgb; isl=0.; }
  else if(pr<.5){ c=R(${o.ten}); c=mix(c,R(${o.tenK}),(1.-smoothstep(.10,.60,ao))*.65+smoothstep(.5,.8,gr(p.xy*50.+p.z*30.))*.12);
    if(p.y<.30){ ${o.pantolon} }
    else { c=mix(c,R(${o.allik}),smoothstep(.022,0.,abs(ks0-.138))*.25*step(p.z,0.)+smoothstep(.300,.335,ks0)*.30); float u=(ks0-${o.bilek})/${o.elb}, z=p.z/${o.elb}, ca=1e3; for(int i=0;i<3;i++){ float f=float(i)-1.; ca=min(ca,abs(z+f*.0157-(u-.045)*f*-.10)); } c=mix(c,R(138.,70.,62.),dol(max(ca-.0011,.050-u))*.8); } }
  ${o.giysi}
  else if(pr<6.5){ float a=atan(p.x,p.z), yk=smoothstep(.925,.945,p.y); float ta=gr(vec2(a*26.+gr(p.xy*40.)*2.,p.y*22.)), tb=gr(vec2(p.x*150.+gr(p.xz*30.)*3.+p.z*30.,p.z*14.)), t=mix(ta,tb,yk), t2=mix(gr(vec2(a*52.,p.y*30.)),gr(vec2(p.x*330.+p.z*70.,p.z*20.)),yk);
    vec3 dr=mix(R(${o.tenK}),R(150.,96.,74.),.45); c=mix(R(70.,42.,36.),R(108.,68.,50.),smoothstep(.30,.75,t)); c=mix(c,R(142.,96.,68.),smoothstep(.70,.86,t2)*yk*.5);
    c=mix(c,R(126.,104.,98.),(1.-smoothstep(.895,.925,p.y))*smoothstep(.55,.8,t2)*.45); float ka=smoothstep(.62-ao*.85,.92-ao*.75,mix(t2,t,.5)+.12); c=mix(dr,c,clamp(ka*.80+ao*.22,0.,1.)); c=mix(R(${o.ten}),c,smoothstep(.0,.16,ao+(t2-.5)*.14)); isl=0.; }
  else if(pr<7.5){ float a=atan(p.x,p.z+.01)*3.3; float yy=(p.y-${o.bantY}-(p.z+.004-.0131)*.36)/.0125; vec2 q=vec2(fract(a)-.5,yy*.42); float r=length(q), ta=.17+.045*cos(atan(q.y,q.x)*5.); c=R(58.,128.,84.); c=mix(c,R(120.,190.,96.),smoothstep(.45,.7,gr(vec2(a*6.,yy*3.)))*.8); c=mix(c,KR,1.-ks(ta,r)); c=mix(c,SA,1.-ks(.065,r)); vec2 q2=vec2(fract(a+.5)-.5,yy*.42); c=mix(c,R(255.,150.,60.),1.-ks(.055,length(q2-vec2(0.,.12)))); c=mix(c,R(255.,130.,170.),1.-ks(.05,length(q2+vec2(.05,.13)))); }
  else { c=mix(R(255.,206.,70.),R(226.,140.,30.),smoothstep(.2,-.6,vNo.y)); isl=.8; }`;
  const DERIK = (a, k) => `c=mix(R(${a}),R(${k}),smoothstep(.42,.80,gr(p.xy*58.+p.z*42.))*.55+(1.-smoothstep(.1,.6,ao))*.5); isl=.16;`;
  const CIZME = o => `else if(pr<4.5){ ${DERIK(o.cizme, o.cizmeK)} float y=p.y; c=mix(c,R(${o.cizmeK}),dol(abs(y-.120)-.0022)); float ko=abs(y-.150)-.0085; c=mix(c,R(${o.cizmeK}),dol(ko)); c=mix(c,SA,dol(max(abs(ko)-.0014,-1.))); c=mix(c,R(${o.kurk}),ks(.178,y)); c=mix(c,R(150.,118.,104.),ks(.178,y)*smoothstep(.45,.75,gr(vec2(p.x*160.,p.y*60.)+p.z*150.))*.7); }
  else if(pr<5.5){ ${DERIK(o.cizme, o.cizmeK)} float y=p.y/${o.ayk}; vec2 q=vec2(ax-${o.diz}-.004,p.z)/${o.ayk}; c=mix(c,SA,ks(.066+.02*(y-.03),q.y)*step(y,.062)*step(.0205,y)); c=mix(c,R(170.,96.,30.),(1.-ks(.0016,abs(q.y-.066-.02*(y-.03))))*step(y,.062)); isl=mix(isl,.6,ks(.066,q.y)); c=mix(c,R(52.,30.,34.),1.-ks(.0205,y)); }`;
  const KEMER = (y, r) => `{ float bd=abs(p.y-${y})-.0135; c=mix(c,R(${r}),dol(bd)); c=mix(c,R(40.,22.,30.),dol(abs(bd)-.0012)*.8); }`;
  const GIYSI = {
    baba: o => `else if(pr<1.5){ c=kumas(R(40.,120.,116.),R(16.,62.,84.),p,ao);                                                          // gömlek: orman yeşili-mavi
    if(ks0>.045&&ax>${o.kolX}){ c=mix(c,SA,ks(.072,ks0)); c=mix(c,R(150.,84.,30.),dol(abs(ks0-.0725)-.0014)); c=mix(c,R(255.,240.,200.),dikis(ks0-.066,atan(p.z,dot(vec2(ax,p.y)-vec2(${o.om}),vec2(-kd.y,kd.x)))*7.)*.8); }
    float ye=max(ax-.118+max(p.y-.60,0.)*.35,.0); float yd=max(ax-(.128-.30*max(p.y-.60,0.)),-(ax-(.012+.42*max(p.y-.610,0.)))*step(0.,p.z)); // deri yelek, önü açık
    vec3 g0=c; ${DERIK('150.,88.,50.', '92.,48.,38.')} vec3 de=c; c=mix(g0,de,dol(yd)); isl*=dol(yd); c=mix(c,R(66.,32.,32.),dol(abs(yd)-.0016)); c=mix(c,SA,dol(abs(yd+.0062)-.0014)); c=mix(c,R(250.,214.,150.),dikis(yd+.0120,p.y*46.));
    if(p.z>0.){ float bi=1e3; for(int i=0;i<3;i++){ float f=float(i); bi=min(bi,abs(abs(p.y-.565+f*.032)-.0)-.0030); } c=mix(c,SA,dol(max(bi,ax-.024))*step(ax,.03)); } 
    float ck=dot(vec2(p.x,p.y-.565),vec2(.766,.643)); float kb=abs(ck)-.0125; c=mix(c,R(74.,40.,36.),dol(kb)); c=mix(c,R(236.,190.,120.),dikis(abs(ck)-.0095,(p.x-p.y)*40.));                                                      // çapraz kayış
    ${KEMER('.435', '86.,46.,38.')} c=mix(c,R(16.,62.,84.),ks(-.418,-p.y)*.35); }
  else if(pr<2.5){ c=mix(R(40.,120.,116.),R(16.,62.,84.),(1.-ao)*.5); c=mix(c,SA,dol(abs(p.y-${o.yakaY}+p.z*.18)-.0026)); }
  else if(pr<3.5){ c=kumas(R(92.,66.,84.),R(52.,34.,60.),p,ao); }`,
    hala: o => `else if(pr<1.5){ c=kumas(R(34.,150.,146.),R(20.,88.,118.),p,ao);                                                          // elbise: turkuaz
    if(ks0>.045&&ax>${o.kolX}){ c=mix(c,R(255.,244.,226.),ks(.070,ks0)); c=mix(c,SA,dol(abs(ks0-.0705)-.0024)); }
    if(p.z>0.){ float on=max(ax-(.050+.12*max(.585-p.y,0.)),p.y-.625); vec3 kr=mix(R(255.,246.,226.),R(228.,206.,208.),smoothstep(.55,.85,gr(p.xy*vec2(60.,22.)))); c=mix(c,kr,dol(on)); c=mix(c,SA,dol(abs(on)-.0022)); c=mix(c,R(98.,176.,112.),dol(abs(on+.0085+.0022*sin(p.y*330.+p.x*330.))-.0013)*step(on,0.)); // önlüğün göğsü
      vec2 q=vec2(ax,p.y-.560); q.y-=ax*.72; float kp=length(q)-.0215; c=mix(c,R(150.,40.,84.),dol(kp-.0030)); c=mix(c,R(246.,96.,132.),dol(kp)); c=mix(c,R(255.,206.,216.),dol(length(vec2(p.x+.010,p.y-.572))-.0048)); } // kalp
    { float as=abs(ax-.054+(p.y-.62)*.12)-.0075; c=mix(c,R(255.,246.,226.),dol(max(as,.612-p.y))); }
    ${KEMER('.440', '150.,82.,48.')} }
  else if(pr<2.5){ c=mix(R(255.,246.,226.),R(214.,190.,206.),(1.-ao)*.6); c=mix(c,SA,dol(abs(p.y-${o.yakaY}+p.z*.18)-.0020)); }
  else if(pr<3.5){ c=kumas(R(34.,140.,140.),R(20.,82.,112.),p,ao); }` };
  const GOVLER = {
    baba: { ten: '244.,190.,152.', tenK: '206.,132.,102.', allik: '236.,132.,104.', om: '.122,.672', dir: '.7001,-.7141', kolX: '.135', diz: '.059', yakaY: '.712', ayk: '1.', cizme: '138.,78.,46.', cizmeK: '78.,40.,38.', kurk: '236.,214.,180.', pantolon: `c=kumas(R(92.,66.,84.),R(52.,34.,60.),p,ao);`, bilek: '.268', elb: '1.', noB: '.92', bantY: '.9' },
    hala: { ten: '252.,206.,174.', tenK: '226.,150.,122.', allik: '248.,136.,124.', om: '.094,.668', dir: '.6601,-.7511', kolX: '.105', diz: '.053', yakaY: '.703', ayk: '.88', cizme: '176.,86.,84.', cizmeK: '112.,42.,66.', kurk: '255.,240.,220.', pantolon: `c=kumas(R(255.,240.,222.),R(210.,186.,204.),p,ao);`, bilek: '.262', elb: '.84', noB: '.98', bantY: '.8942' }
  };
  for (const a in GOVLER) GOVLER[a].giysi = GIYSI[a](GOVLER[a]) + ' ' + CIZME(GOVLER[a]);
  let bos = null; const SACD = {};
  const sacDoku = async ad => { if (!window.MV_HALA_SAC) return null; const im = new Image(); im.src = window.MV_HALA_SAC; try { await im.decode(); } catch (e) { return null; } const t = new THREE.Texture(im); t.flipY = true; t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.anisotropy = 4; t.needsUpdate = true; window.MV_HALA_SAC = null; return t; };

  /* ---------- donanım (DOST.giydir): pelerin, omuzluk, etek, çanta, asa ---------- */
  const KOLU = { baba: { o: V(.122, .672, 0), d: V(.7001, -.7141, 0), a: .138, b: .130 }, hala: { o: V(.094, .668, 0), d: V(.6601, -.7511, 0), a: .134, b: .128 } }, PI = Math.PI, sin = Math.sin, cos = Math.cos;
  const ASA = { baba: { x: .335, y: .455, z: .012 }, hala: { x: .292, y: .443, z: .012 } };   // sağ avuç (modelde -x)
  function donat(kok, deri, ad) {
    const b = DOST.bicim, P = DOST.parca, L = [], K = KOLU[ad], ek = [], zc = -.004, yz = DOST.yuzey(deri, ['govde', 'gogus', 'bacak_L', 'bacak_R'], .36, .70, zc), kes = (y, a, e) => { const r = yz(y, a) + e; return [sin(a) * r, y, zc + cos(a) * r]; };
    const kol = (s, t) => V(s * (K.o.x + K.d.x * t), K.o.y + K.d.y * t, -.004), bz = yum, G = ASA[ad], gx = -G.x, gy = G.y, gz = G.z;
    const bacakAg = (x, y) => { const t = 1 - bz(.20, .44, y), s = bz(-.07, .07, x); return [['govde', 1 - .62 * t], ['bacak_L', .62 * t * s + 1e-4], ['bacak_R', .62 * t * (1 - s) + 1e-4]]; };
    const pelAg = (x, y) => { const t = kis((.66 - y) / .50, 0, 1) * 3, i = Math.min(2, t | 0), f = t - i, N = ['gogus', 'pel1', 'pel2', 'pel3']; return [[N[i], 1 - f + 1e-4], [N[i + 1], f + 1e-4]]; };
    if (ad === 'baba') {
      ek.push(['pel1', 'gogus', [0, .62, -.09]], ['pel2', 'pel1', [0, .47, -.12]], ['pel3', 'pel2', [0, .32, -.15]]);
      L.push(P(DOST.ortu((u, v) => { const w = 1 - v, a = PI + (u - .5) * (2.55 - .45 * w), y = .700 - .555 * w - .012 * cos((u - .5) * 34) * w * w, dal = .014 * cos((u - .5) * 30) * w, r = kar2(yz(Math.max(y, .52), a) + .020, .135, bz(0, .5, w)) + .080 * w + dal; return [sin(a) * r * 1.10, y, zc + cos(a) * r]; }, 28, 9, .010), '#c4283f', pelAg, 0)); // pelerin
      { const g = b.halka(.098, .034, 34, 7), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + .10 * sin(Math.atan2(y, x) * 13 + z * 60); p.setXYZ(i, x * k, y * k, z * k); } g.computeVertexNormals(); L.push(P(b.yer(g, 0, .697, -.022, PI / 2 + .16, 0, 0, [1.18, .98, .72]), '#e8cfa4', 'gogus', 7)); } // kürk yaka
      for (const s of [1, -1]) L.push(P(b.yer(b.kure(.021, 12, 8), s * .072, .672, .082, 0, 0, 0, [1, 1, .6]), '#ffcf52', 'gogus', 3), P(b.yer(b.kure(.011, 8, 6), s * .072, .672, .094), '#ff5a5a', 'gogus', 8));
      for (const s of [1, -1]) { const y = s > 0 ? 'L' : 'R', w = [['kol_' + y, .6], ['gogus', .4]]; [0, 1].forEach(i => L.push(P(b.yer(b.kure(.063 - .006 * i, 16, 6, 0, PI * .52), s * (.142 + .026 * i), .682 - .024 * i, -.004, 0, 0, -s * (.62 + .22 * i), [1.02, .86, 1.16]), i ? '#a8682c' : '#d9983c', () => w, 3)));
        L.push(P(b.yer(b.yildiz(.021, .008), s * .176, .722, .012, -PI / 2 + .5, s * .6, 0), '#fff0b0', () => w, 3));
        L.push(P(b.boru(kol(s, K.a), kol(s, K.a + K.b), [[.16, .034], [.17, .042], [.26, .043], [.78, .037], [.88, .042], [.90, .034]], 14), '#7a4428', 'kol_alt_' + y, 1), P(b.boru(kol(s, K.a), kol(s, K.a + K.b), [[.44, .039], [.45, .046], [.62, .045], [.63, .037]], 14), '#ffcf52', 'kol_alt_' + y, 3)); }
      L.push(P(DOST.ortu((u, v) => { const a = (u - .5) * 2 * PI, w = 1 - v, y = .432 - .125 * w + .018 * Math.abs(sin(a * 1.5)) * w; return kes(Math.max(y, .37), a, .010 + .040 * w).map((q, i) => i === 1 ? y : q); }, 26, 3, .009, true), '#1f7f86', bacakAg, 0)); // gömlek eteği
      { const q = kes(.435, 0, .016); L.push(P(b.yer(new THREE.CylinderGeometry(.030, .030, .012, 16), q[0], q[1], q[2], PI / 2), '#ffcf52', 'govde', 3), P(b.yer(b.yildiz(.018, .008), q[0], q[1], q[2] + .009), '#c4283f', 'govde', 8)); }
      { const q = kes(.415, 1.25, .040); L.push(P(b.yer(b.kure(.040, 12, 8), q[0], q[1] - .012, q[2], 0, 1.25, 0, [1, 1.05, .62]), '#8a5230', 'govde', 1), P(b.yer(b.kure(.041, 12, 5, 0, PI * .5), q[0], q[1] - .004, q[2], 0, 1.25, 0, [1.02, .95, .68]), '#6b3a22', 'govde', 1), P(b.yer(b.kure(.009, 8, 6), q[0] + .024, q[1] - .004, q[2] + .010), '#ffcf52', 'govde', 3)); } // kemer çantası
      /* meşale-asa */
      ek.push(['asa', 'el_R', [gx, gy, gz]], ['alev', 'asa', [gx, gy + .50, gz]]); const T = (y0, y1, l, n) => b.boru(V(gx, gy + y0, gz), V(gx, gy + y1, gz), l, n || 10);
      L.push(P(T(-.43, .42, [[0, .001], [.005, .016], [.10, .015], [.30, .0175], [.52, .015], [.70, .0185], [.88, .016], [1, .020]]), '#a0622e', 'asa', 2), P(T(-.45, -.36, [[0, .001], [.05, .018], [.9, .021], [1, .014]]), '#d9983c', 'asa', 3), P(T(-.055, .055, [[0, .015], [.04, .0215], [.96, .0215], [1, .015]]), '#c4283f', 'asa', 1));
      L.push(P(T(.36, .52, [[0, .016], [.06, .030], [.16, .022], [.40, .036], [.86, .066], [1, .070], [1, .056], [.75, .040], [.70, .001]], 16), '#d9983c', 'asa', 3)); for (let i = 0; i < 4; i++) { const a = i * PI / 2 + .4; L.push(P(b.boru(V(gx + cos(a) * .058, gy + .47, gz + sin(a) * .058), V(gx + cos(a) * .088, gy + .575, gz + sin(a) * .088), [[0, .001], [.02, .013], [.5, .011], [1, .001]], 6), '#ffcf52', 'asa', 3)); }
      L.push(P(b.yer(b.torna([[.001, -.02], [.046, 0], [.060, .045], [.050, .100], [.030, .150], [.012, .195], [.001, .215]].map(q => q), 14), gx, gy + .50, gz), '#ffae34', 'alev', 5));
    } else {
      ek.push(['pel1', 'gogus', [0, .60, -.09]], ['et1', 'govde', [0, .43, 0]]); const etAg = (x, y) => { const t = 1 - bz(.16, .45, y), s = bz(-.08, .08, x); return [['govde', 1 - .55 * t], ['et1', .30 * t + 1e-4], ['bacak_L', .25 * t * s + 1e-4], ['bacak_R', .25 * t * (1 - s) + 1e-4]]; };
      L.push(P(DOST.ortu((u, v) => { const a = (u - .5) * 2 * PI, w = 1 - v, y = .446 - .290 * w - .008 * cos(a * 9) * w, r = kar2(yz(.44, a) + .010, .150, bz(0, .85, w)) + .034 * w + .009 * cos(a * 9) * w; return [sin(a) * r, y, zc + cos(a) * r]; }, 36, 6, .010, true), '#22a09c', etAg, 6)); // etek + önlük
      L.push(P(DOST.ortu((u, v) => { const a = (u - .5) * 2 * PI, w = 1 - v, on = Math.pow(Math.max(0, cos(a)), 3), y = .712 - (.112 - .055 * on) * w, r = kar2(.052, .158, Math.pow(w, .72)); return [sin(a) * r * 1.08, y, zc - .008 + cos(a) * r * (cos(a) > 0 ? .72 : .84)]; }, 28, 4, .010, true), '#e0527c', (x, y) => { const t = bz(.68, .62, y) * bz(.06, .13, abs(x)); return [['gogus', 1 - .55 * t], [x > 0 ? 'kol_L' : 'kol_R', .55 * t + 1e-4]]; }, 0)); // omuz pelerini
      L.push(P(b.yer(b.kure(.020, 12, 8), 0, .672, .090, 0, 0, 0, [1, 1, .6]), '#ffcf52', 'gogus', 3), P(b.yer(b.kure(.013, 10, 7), 0, .672, .101), '#6cf0c0', 'gogus', 4));
      for (const s of [1, -1]) { const y = s > 0 ? 'L' : 'R'; L.push(P(b.boru(kol(s, K.a), kol(s, K.a + K.b), [[.40, .024], [.42, .032], [.86, .029], [.95, .036], [.97, .026]], 12), '#e0527c', 'kol_alt_' + y, 9), P(b.boru(kol(s, K.a), kol(s, K.a + K.b), [[.44, .030], [.46, .0355], [.56, .035], [.58, .029]], 12), '#ffcf52', 'kol_alt_' + y, 3)); }
      { const q = kes(.445, 0, .014); L.push(P(b.yer(new THREE.CylinderGeometry(.022, .022, .012, 14), q[0], q[1], q[2], PI / 2), '#ffcf52', 'govde', 3)); [['#ff6a9a', 1.15], ['#5fd0ff', 1.65], ['#a8f060', -1.35]].forEach(([r, a]) => { const e = kes(.43, a, .045); L.push(P(b.yer(b.kure(.022, 10, 8), e[0], e[1] - .035, e[2]), r, 'govde', 8), P(b.yer(new THREE.CylinderGeometry(.008, .011, .022, 8), e[0], e[1] - .010, e[2]), '#f4e6c8', 'govde', 1), P(b.yer(b.kure(.011, 8, 6), e[0], e[1] + .004, e[2]), '#8a5230', 'govde', 1)); }); } // iksir şişeleri
      /* kepçe-asa: çanağı ışık dolu */
      ek.push(['asa', 'el_R', [gx, gy, gz]], ['alev', 'asa', [gx, gy + .50, gz + .055]]); const T = (y0, y1, l, n) => b.boru(V(gx, gy + y0, gz), V(gx, gy + y1, gz), l, n || 10), Cy = gy + .50, Cz = gz + .055;
      L.push(P(T(-.42, .40, [[0, .001], [.005, .013], [.20, .012], [.45, .0145], [.70, .012], [1, .013]]), '#b87a3c', 'asa', 2), P(T(-.44, -.36, [[0, .001], [.05, .015], [.9, .018], [1, .012]]), '#ffcf52', 'asa', 3), P(T(-.05, .05, [[0, .012], [.04, .0185], [.96, .0185], [1, .012]]), '#e0527c', 'asa', 1), P(T(.34, .41, [[0, .012], [.1, .024], [.5, .018], [.9, .026], [1, .010]]), '#ffcf52', 'asa', 3));
      L.push(P(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(gx, gy + .39, gz), V(gx, gy + .43, gz - .022), V(gx, gy + .49, gz - .030), V(gx, gy + .52, gz - .014)]), 8, .011, 7), '#e08a4a', 'asa', 3), P(b.yer(b.torna([[.001, -.070], [.040, -.060], [.066, -.030], [.078, .012], [.084, .016], [.078, .022], [.070, .012], [.060, -.022], [.001, -.040]], 18), gx, Cy, Cz), '#e08a4a', 'asa', 3)); // bakır çanak
      L.push(P(b.yer(b.kure(.064, 16, 10), gx, Cy + .022, Cz), '#8dffc4', 'alev', 4)); for (const [i, r] of [[0, '#6cc070'], [1, '#8ee07a']]) { const g = b.yer(b.kure(.030, 10, 6), 0, 0, 0, 0, 0, 0, [.55, 1.25, .22]); L.push(P(b.yer(g, gx + (i ? .030 : -.030), gy + .375, gz + .008, 0, 0, i ? -1.0 : 1.0), r, 'asa', 9)); }
    }
    DOST.giydir(kok, deri, L, ek, 2.4);
  }
  const kar2 = (a, b, t) => a + (b - a) * t;

  async function hazirla(gltf, ad) {
    const kok = gltf.scene, L = []; kok.traverse(o => { if (o.isMesh) L.push(o); }); if (ad === 'hala' && !SACD.hala) SACD.hala = await sacDoku();
    for (const o of L) {
      const yuz = /yuz/.test(o.name), eski = o.material; o.material = yuz ? yuzBoya(ad) : MV.boya({ isl: 0, yum: .10, u: ad === 'hala' ? { uSac: { value: SACD.hala } } : {}, bas: GOV_BAS, desen: ad === 'hala' ? GOVDE(GOVLER.hala) : GOVDE(GOVLER.baba).replace(/if\(vU\.x>9\.5\).*\n\s*else /, '') }); if (eski && eski.dispose) eski.dispose(); o.frustumCulled = false;
      if (!yuz) { const uv = o.geometry.attributes.uv, c = new Float32Array(uv.count); for (let i = 0; i < uv.count; i++) { const x = uv.getX(i); c[i] = x > 9.5 ? -.12 : x > 7.5 ? -.45 : x > 1.5 && x < 2.5 ? -.3 : 0; } o.geometry.setAttribute('ck', new THREE.BufferAttribute(c, 1)); }
      const k = MV.konturEkle(o, 2.7, { geri: yuz ? .50 : .10 }); k.frustumCulled = false; o.renderOrder = 0; await MV.nefes();
    }
    if (window.DOST && DOST.giydir) try { donat(kok, L.find(o => !/yuz/.test(o.name)), ad); } catch (e) { MV.hata(e, 'giysi ' + ad); }
    return { kok };
  }

  /* kopya başına: kendi yüzü, saç kemiği */
  function veri(k) {
    let D = k._aile; if (D && D.yuz.parent) return D;
    const yuz = bul(k.grup, o => o.isMesh && /yuz/.test(o.name) && o.name !== 'kontur'), sac = bul(k.grup, o => o.isBone && o.name === 'sac1'); if (!yuz) return null;
    if (!yuz.userData.aileYuz) { yuz.material = yuzBoya(k.tip); yuz.userData.aileYuz = true; }
    if (yuz.morphTargetInfluences) for (const c of yuz.children) if (c.name === 'kontur') { c.morphTargetInfluences = yuz.morphTargetInfluences; c.morphTargetDictionary = yuz.morphTargetDictionary; }
    return D = k._aile = { yuz, U: yuz.material.userData.u, sac, q0: sac && sac.quaternion.clone(), gx: 0, gy: 0, mut: 0, sev: 0, e: { kasE: 0, ust: 0, alt: 0, odak: 0, dil: 0 }, a: { x: 0, v: 0 }, b: { x: 0, v: 0 }, p: V(), hiz: V(), ilk: true, son: 0 };
  }

  /* gülüş, çene, kaş, kırpma ve bakış iskeletten gelir (h); burada yalnız Feza'nın ince ifadeleri: kapaklar, kaş eğimi, dikkat kesilince dil ucu */
  const DUY = { normal: { kasE: .30 }, mutlu: { kasE: .26 }, odak: { kasE: .24, ust: .20, alt: .34, odak: .8, dil: .9 }, saskin: {}, uzgun: { kasE: -.34 } }, D0 = {};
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
  /* asa elde: yönü göğse göre k.asaH ile verilir; pelerin ve etek hıza gecikerek uyar */
  const q2 = new THREE.Quaternion(), q3 = new THREE.Quaternion(), e2 = new THREE.Euler(0, 0, 0, 'YXZ'), DUR = [0, .06, 0], v2 = V();
  function esya(k, h, dt, t) {
    const X = k._esya || (k._esya = { a: [{ x: 0, v: 0 }, { x: .06, v: 0 }, { x: 0, v: 0 }], P: V(), H: V(), y: 0, dy: 0, ilk: 1, p: [{ x: .1, v: 0 }, { x: 0, v: 0 }, { x: 0, v: 0 }] }), A = k.asaH || DUR, B = k.kemik; k.asaH = null; DOST.uZ.value = t % 600;
    for (let i = 0; i < 3; i++) { const s = X.a[i], f = k.asaSert ? 14 : 5; yay(s, A[i], f, .85, dt); } k.asaSert = 0;
    if (B.asa && k.P.elR) { const el = k.P.elR; e2.set(X.a[1].x, X.a[0].x, X.a[2].x); q3.setFromEuler(e2).premultiply(k.P.gogus.D); q2.copy(el.D).multiply(el.q0).invert().multiply(q3); B.asa.quaternion.copy(q2);
      if (B.alev) { const c = 1 + .10 * sin(t * 13) + .06 * sin(t * 21.7), g = 1 + .45 * (k.guc || 0); if (k.tip === 'baba') { B.alev.scale.set((2 - c) * g, c * g, (2 - c) * g); q2.copy(q3); /* alev hep yukarı yanar */ k.grup.getWorldQuaternion(q1).invert(); e2.set(kis(-X.H.z * .10, -.7, .7) + .08 * sin(t * 9), 0, kis(X.H.x * .10, -.7, .7) + .08 * sin(t * 7.3)); q1.setFromEuler(e2); B.alev.quaternion.copy(q3).invert().multiply(q1); } else B.alev.scale.setScalar((.97 + .05 * sin(t * 3.2)) * (1 + .16 * (k.guc || 0))); } }
    const g = k.grup.position; if (X.ilk) { X.P.copy(g); X.y = k.grup.rotation.y; X.ilk = 0; } v2.subVectors(g, X.P).multiplyScalar(1 / dt); X.P.copy(g); if (v2.lengthSq() > 900) v2.set(0, 0, 0); if (k.hiz > .2 && v2.lengthSq() < .04) v2.set(sin(k.grup.rotation.y) * k.hiz, 0, cos(k.grup.rotation.y) * k.hiz); let dy = k.grup.rotation.y - X.y; X.y = k.grup.rotation.y; dy = Math.atan2(sin(dy), cos(dy)) / dt;
    const o = min(1, dt * 12), c = cos(X.y), n = sin(X.y); X.dy += (kis(dy + (h.gyaw - (X.gy || 0)) / dt * .5, -9, 9) - X.dy) * o; X.gy = h.gyaw; X.H.x += (v2.x * c - v2.z * n - X.H.x) * o; X.H.z += (v2.x * n + v2.z * c - X.H.z) * o; X.H.y += (v2.y - X.H.y) * o;
    const hz = kis(X.H.z / 5, -.4, 1.2), pe = X.p; yay(pe[0], .05 + .62 * hz + .05 * sin(t * 1.7) + .35 * (h.gpit < 0 ? -h.gpit : 0), 2.2, .45, dt); yay(pe[1], kis(-X.dy * .07 - X.H.x * .06, -.6, .6), 2.0, .42, dt); yay(pe[2], .10 * hz * sin(t * 15), 5, .6, dt);
    if (B.pel1) { const on = max(-.05, pe[0].x), z = pe[1].x, w = pe[2].x; k.egik('pel1', 0, on * .75, z * .4); if (B.pel2) { k.egik('pel2', 0, on * .45 + w, z * .5); k.egik('pel3', 0, on * .30 - w * 1.4 + .06 * sin(t * 2.3), z * .5); } }
    if (B.et1) k.egik('et1', 0, kis(pe[0].x * .5, -.1, .4), kis(pe[1].x * .8, -.35, .35));
  }
  function ek(k, h, dt, t) {
    if (dt > 0 && window.DOST && k.kemik.asa) esya(k, h, Math.min(dt, .05), t);
    const D = veri(k); if (!D || !D.sac || !(dt > 0)) return; const b = D.sac; v1.setFromMatrixPosition(b.matrixWorld);
    if (D.ilk || v1.distanceToSquared(D.p) > 1) { D.p.copy(v1); D.ilk = false; } const x = v1.x - D.p.x, y = v1.y - D.p.y, z = v1.z - D.p.z; D.p.copy(v1); const o = min(1, dt * 18); D.hiz.x += (x / dt - D.hiz.x) * o; D.hiz.y += (y / dt - D.hiz.y) * o; D.hiz.z += (z / dt - D.hiz.z) * o;
    v1.copy(D.hiz); b.parent.getWorldQuaternion(q1); v1.applyQuaternion(q1.invert());                              // başın kendi yönünde
    const on = kis(-v1.y * .16 - v1.z * .045, -.42, .42), ya = kis(v1.x * .09, -.38, .38); yay(D.a, on, 3.4, .28, dt); yay(D.b, ya, 3.0, .30, dt);
    e1.set(kis(D.a.x, -.5, .5) * .8, 0, kis(D.b.x, -.45, .45)); b.quaternion.copy(D.q0).multiply(q1.setFromEuler(e1));
  }

  const KEMIK = { kok: 'kok', govde: 'govde', gogus: 'gogus', boyun: 'boyun', kafa: 'kafa', kolL: 'kol_L', kolAltL: 'kol_alt_L', elL: 'el_L', bacakL: 'bacak_L', bacakAltL: 'bacak_alt_L', ayakL: 'ayak_L', kolR: 'kol_R', kolAltR: 'kol_alt_R', elR: 'el_R', bacakR: 'bacak_R', bacakAltR: 'bacak_alt_R', ayakR: 'ayak_R' };
  window.AILE = { tanim: (ad, o) => KAR.tanim(ad, Object.assign({  model: ad, hazirla: g => hazirla(g, ad), kemik: KEMIK, yuz, ek }, o)) };
  AILE.tanim('baba', { boy: 2.15, yuksek: 1.0049, no: 4, huy: { adim: .96, ziplama: 0, sallan: .05, kol: .95 } });
})();
