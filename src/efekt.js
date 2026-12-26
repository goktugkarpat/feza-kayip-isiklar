/* Efektler: boyalı toz, kıvılcım, patlama, halka, iz, kar, ışın, büyük anlar. Sahibi: yetenek.
   Bütün parçacıklar tek ağda (örneklenmiş dörtgen), bütün izler kılıç hilalleriyle birlikte tek ağda, gölgeler tek ağda: toplam EN ÇOK 3 çizim çağrısı. Biçimler gölgelendiricide mürekkep çizgisiyle hesaplanır, her boyda keskindir.
   Havuz sabittir; oyun sırasında nesne üretilmez. Parçalar EKRAN düzleminde saçılır (yandan, üstten, eğik her kamerada doğru görünür).
   v = Vector3 | {x,y,z} | [x,y,z] (dünya konumu)
   o = {renk:'#hex'|sayı|THREE.Color, boy: etkinin YARIÇAPI (dünya birimi; yazılmazsa ekrana göre kendisi seçer), n: parça sayısı, hiz: 1, yon:[x,y] ekranda yön}
   Unutma Sisi ve ışık (hepsi mor pırıltı → altın ışık):
     EFEKT.sisCoz(v,{boy})            sis çözülür: mor bulutçuklar dönerek dağılır, tozları altına döner (yaramaz yenilince, düğüm açılınca). puf() da budur.
     EFEKT.sis(v,{boy,n,sure})        bir kez beliren, süzülen sis öbeği
     EFEKT.sisSar(id,v,r,guc)         HER KARE: bir şeyin çevresinde dönen sis (guc 0..1); çağırmayınca söner
     EFEKT.altin(v,{boy,n,yon})       altın kıvılcım çeşmesi · EFEKT.kazi(v,{boy,yon}) tahta talaşı + altın kıvılcım (kılıca işaret kazınırken)
     EFEKT.topla(v,hedef,{n,boy,renk,sure})  ışık taneleri yay çizerek hedefe uçar (hedef canlı {x,y,z} olabilir)
     EFEKT.buyuk('uyanis',v,{boy})    koruyucu uyanırken: büyük sis çözülmesi + altın ışık */
(function () {
  'use strict';
  const PI = Math.PI, IKI = PI * 2, ALAN = 16, EN_COK = 460, IZ_N = 12, IZ_P = 30, KL_N = 6, KL_P = 56, KL_S = 34, GL_N = 72;
  const hex = n => [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255];
  const bellek = new Map();
  /* renk → {c: ana, d: gölge, l: açık}; bir kez hesaplanır */
  function renk(r, yedek) {
    if (r === undefined || r === null) r = yedek; if (r && r.isColor) r = r.getHex(); let k = bellek.get(r); if (k) return k;
    const c = hex(typeof r === 'number' ? r : parseInt(String(r).replace('#', '').replace(/^(.)(.)(.)$/, '$1$1$2$2$3$3'), 16) || 0), ac = Math.min(c[0], c[1], c[2]) > .8;
    k = { c, d: ac ? [c[0] * .76, c[1] * .80, c[2] * .95] : [c[0] * .82, c[1] * .60, c[2] * .74 + .07], l: [c[0] + (1 - c[0]) * .55, c[1] + (1 - c[1]) * .55, c[2] + (1 - c[2]) * .5] }; bellek.set(r, k); return k;
  }
  const BEYAZ = renk('#ffffff'), ALTIN = renk('#ffd23a'), KREM = renk('#fff3c4'), SENLIK = ['#ff5f8f', '#ff8a1e', '#ffd23a', '#7be0b4', '#3aa0ff', '#b06bff'].map(h => renk(h));
  ALTIN.d = hex(0xff9a1e); BEYAZ.d = hex(0xffe08a); KREM.d = hex(0xffc95a);
  const MOR = renk('#b48cff'), LILA = renk('#dcb8ff'), PEMBE = renk('#f3c4ff'), KIV = renk('#ffd65a'); MOR.d = hex(0x7a52d8); LILA.d = hex(0xa070ee); PEMBE.d = hex(0xb070ff); KIV.d = hex(0xff8a1e);   // sis ve altın ışık
  // biçimler
  const YILDIZ = 0, PIRIL = 1, KALP = 2, KAGIT = 3, HALKA = 4, PATLAMA = 5, SICRA = 6, DAMLA = 7, CIZGI = 8, PUF = 9, KAYA = 10, KRISTAL = 11, TANE = 12, ELMAS = 13, GOKKUSAGI = 14, SIMSEK = 15, ISIMA = 16, ISIN = 17, YAPRAK = 18, PARA = 19, KABARCIK = 20, ALEV = 21, GIRDAP = 22, SUTUN = 23, EL = 24, SIS = -1, KOR = -2;   // SIS: yumuşak pırıltılı sis · KOR: ışık kıvılcımı (ikisi de çizgisiz)
  // davranışlar
  const SERBEST = 0, BUYUR = 1, SUZUL = 2, PUFLA = 3, SABIT = 4, YUKSEL = 5, SISLE = 6, AK = 7;

  /* ---------- çizim ---------- */
  const TEPE = `
  in vec2 kose; in vec4 iA,iB,iC,iD; out vec2 vQ; flat out vec4 fB,fC,fD; flat out vec2 fI; out vec3 vE;
  void main(){ float tip=iB.z,w=iD.w; vec2 y=iB.xy+w*(tip<.5||tip==2.?1.8:tip==1.||tip==11.||tip==13.?3.:1.5)+iB.x*.02; vQ=kose*y;
    float s=sin(iA.w),c=cos(iA.w); vec4 m=viewMatrix*vec4(iA.xyz,1.); vec2 e=vec2(c*vQ.x-s*vQ.y,s*vQ.x+c*vQ.y); m.xy+=e; gl_Position=projectionMatrix*m;
    vec3 yk=(viewMatrix*vec4(0.,1.,0.,0.)).xyz; float eg=smoothstep(.15,.35,yk.z); if(eg>0.&&tip<23.5){ float yt=(tip==4.||tip==14.||tip==17.||tip==22.)?e.y:min(e.y,0.); vec4 z=projectionMatrix*vec4(m.xy,min(m.z+eg*((tip==4.||tip==17.||tip==22.||tip==23.?.06:min(iB.x*.6,.7))-yt*min(yk.y/yk.z,1.9)),-.2),1.); gl_Position.z=z.z/z.w*gl_Position.w; } if(tip>23.5) gl_Position.z=-gl_Position.w*.98;    // eğik kamerada derinlik yere paralel: zemin etkiyi kesmez
    fB=iB; fC=iC; fD=iD; float sol=step(1.5,iC.a); fC.a-=2.*sol; vE=vec3(gl_Position.xy/gl_Position.w,sol); fI=vec2(c*-.55+s*.83,s*.55+c*.83); }`;
  const BOYA = `
  precision highp float; out vec4 cikis; in vec2 vQ; flat in vec4 fB,fC,fD; flat in vec2 fI; in vec3 vE; uniform vec4 uF; const vec3 MU=vec3(43.,21.,64.)/255.; float uPx;
  float k(float d){ return clamp(.5-d/uPx,0.,1.); }
  float hs(float n){ return fract(sin(n*91.7)*437.58); }
  float h2(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*4375.85); }
  float gr(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }
  float yildiz(vec2 p,float r,float rf){ const vec2 a=vec2(.809017,-.587785),b=vec2(-.809017,-.587785); p.x=abs(p.x); p-=2.*max(dot(a,p),0.)*a; p-=2.*max(dot(b,p),0.)*b; p.x=abs(p.x); p.y-=r;
    vec2 ba=rf*vec2(-a.y,a.x)-vec2(0.,1.); float h=clamp(dot(p,ba)/dot(ba,ba),0.,r); return length(p-ba*h)*sign(p.y*ba.x-p.x*ba.y); }
  float kalp(vec2 p){ p.x=abs(p.x); if(p.y+p.x>1.) return length(p-vec2(.25,.75))-.35355; vec2 e=p-vec2(0.,1.),f=p-.5*max(p.x+p.y,0.); return sqrt(min(dot(e,e),dot(f,f)))*sign(p.x-p.y); }
  float sm(float a,float b,float r){ float h=max(r-abs(a-b),0.)/r; return min(a,b)-h*h*r*.25; }
  float puf(vec2 q,float R,float s){ float d=length(q)-R*.56; for(int i=0;i<6;i++){ float f=float(i),a=f*1.0472+s*1.7; d=sm(d,length(q-vec2(cos(a),sin(a))*R*.56)-R*(.28+.15*hs(f+s)),R*.07); } return d; }
  /* sıçrama: kalın kollu, uçları yuvarlak damga */
  float sicra(vec2 q,float R,float s,float ic){ float t=atan(q.y,q.x)/6.28318*9.,n=floor(t),b=(fract(t)-.5)*.698132,l=length(q)/R; n=mod(n+9.,9.); vec2 p=vec2(l*cos(b),abs(l*sin(b))); float u=(.62+.26*hs(n+s)),r=.07+.055*hs(n*2.+s+4.);
    float bas=length(p-vec2(u,0.))-r*ic,kol=max(p.y-mix(.17,.035,clamp(p.x/u,0.,1.))*ic,p.x-u); return sm(sm(l-.50*ic,kol,.16),bas,.10)*R; }
  vec3 gok(float i){ return i<.5?vec3(1.,.37,.50):i<1.5?vec3(1.,.60,.24):i<2.5?vec3(1.,.85,.27):i<3.5?vec3(.48,.88,.55):i<4.5?vec3(.27,.73,1.):vec3(.70,.45,1.); }
  void main(){
    uPx=max(length(vec2(dFdx(vQ.x),dFdy(vQ.x))),length(vec2(dFdx(vQ.y),dFdy(vQ.y))))+1e-5;
    vec2 q=vQ,h=fB.xy; float tip=fB.z,prm=fB.w,w=fD.w,d=1.,al=fC.a*mix(1.,mix(.05,1.,smoothstep(.80,1.55,length((vE.xy-uF.xy)/uF.zw))),vE.z),del=1.,R=h.x; vec3 c=fC.rgb,g=fD.rgb,a=mix(c,vec3(1.),.6),mu=MU;
    if(tip<-1.5){ // ışık kıvılcımı: turuncu hale, altın gövde, beyaz öz, ince dört kol (prm: kolların gücü)
      vec2 p=q/h; float l=length(p); vec2 b=abs(p); float ha=pow(max(1.-l,0.),2.6),oz=smoothstep(.36,.14,l),kol=(exp(-b.x*26.)*pow(max(1.-b.y,0.),1.5)+exp(-b.y*26.)*pow(max(1.-b.x,0.),1.5))*prm; float A=min(ha*.75+oz+kol*.9,1.)*al; if(A<.004) discard;
      vec3 r=mix(g,c,smoothstep(.05,.55,ha+kol*.6)); r=mix(r,vec3(1.,.99,.93),max(smoothstep(.30,.08,l),kol*.55)); cikis=vec4(r*A,A*mix(.45,.95,oz)); return; }
    if(tip<-.5){ // Unutma Sisi: yumuşak kıvrımlı bulut, içinde yanıp sönen tozlar; prm: tam kısım tohum, kesir çözülme
      float s=floor(prm),e=fract(prm),l=length(q)/R; if(l>1.) discard; vec2 u=q/R; float n=gr(u*1.9+s*3.7+vec2(e*1.1,-e*.7)),m=gr(u*4.3+n*2.6+s*1.3); float y=smoothstep(1.,.18,l+(.5-n)*.75+(.5-m)*.28)*smoothstep(1.,.86,l); float co=n*.55+m*.45+.10; y*=smoothstep(e*1.25-.22,e*1.25+.16,co);
      float is=clamp(.5+.55*dot(u,fI)+(m-.5)*.9,0.,1.); vec3 r=mix(g,c,smoothstep(.12,.62,is)); r=mix(r,vec3(1.,.95,1.),smoothstep(.66,1.05,is)*.55); r=mix(r,vec3(1.,.92,.78),smoothstep(.16,.02,co-e*1.25+.10)*step(.12,e)*.6);   // çözülen kenar ışır
      vec2 g0=u*4.6+s,ce=floor(g0),f=fract(g0)-.5; float hh=h2(ce+.7),pi=0.; if(hh>.62){ f-=(vec2(h2(ce+3.1),h2(ce+5.3))-.5)*.5; vec2 b=abs(f); float gu=pow(max(0.,sin(e*26.+hh*60.)),2.); pi=(smoothstep(.13,.02,length(f))+exp(-b.x*34.)*smoothstep(.34,0.,b.y)+exp(-b.y*34.)*smoothstep(.34,0.,b.x))*gu*smoothstep(1.,.7,l); }
      float A=y*.80*al,P=min(pi,1.)*al*smoothstep(1.,.75,e); cikis=vec4(r*A*(1.-P)+vec3(1.,.96,.86)*P,A+P*(1.-A)*.8); return; }
    if(tip>22.5&&tip<23.5){ // ışık sütunu (yarı toplamalı): dipte geniş, tepede erir
      float y=clamp(q.y/h.y*.5+.5,0.,1.),x=abs(q.x)/R,tt=prm,s1=gr(vec2(q.x/R*3.+7.,y*3.-tt*1.6)),gen=mix(1.,.62,smoothstep(0.,.25,y)); float A=smoothstep(gen,gen*.35,x)*(.55+.35*s1),ic=smoothstep(.40,.14,x+.10*s1); A=max(A*.95,ic)*pow(1.-y,.55)*smoothstep(.10*x,.04+.12*x,y)*al; A=min(A*1.08,1.); cikis=vec4(mix(mix(c,g,(1.-ic)*.35),vec3(1.),ic*.55)*A,A*.95); return; }
    if(tip>19.5&&tip<20.5){ // kabarcık
      float l=length(q),A=k(l-R)*(.10+.75*smoothstep(R*.66,R,l)*k(l-R)); vec3 r=mix(c,g,smoothstep(-.6,.8,dot(q,fI)/R)); float p1=k(length((q-fI*R*.52)*vec2(1.,1.25))-R*.17),p2=k(length(q+fI*R*.55)-R*.08); A=max(A,max(p1,p2*.8)); r=mix(r,vec3(1.),max(p1,p2)); cikis=vec4(r*A*al,A*al); return; }
    if(tip>21.5&&tip<22.5){ // rüzgâr girdabı: üç fırça yayı
      vec2 u=q/vec2(1.,h.y/R); float l=length(u)/R,t=atan(u.y,u.x)/6.28318,A=0.,B=0.; for(int i=0;i<3;i++){ float f=float(i),y=fract(t+f*.37+prm*1.3+l*.25),r0=.94-f*.27,kl=.085*(1.-y)*smoothstep(0.,.06,y)*(1.-f*.12); if(y<.72){ float e=abs(l-r0)-kl*1.4; A=max(A,k(e*R)); B=max(B,k((e+kl*.75)*R)); } } A*=al; if(A<.004) discard; cikis=vec4(mix(mix(c,g,.75),mix(c,vec3(1.),.7),B)*A,A*.96); return; }
    if(tip>15.5&&tip<17.5){ float l=length(q/h); if(tip<16.5){ float A=max(1.-l,0.); A*=A; cikis=vec4(mix(c,vec3(1.),A*A*.7)*A*al,A*al*.72); return; }   // ışıma (toplamalı)
      float t=atan(q.y,q.x)/6.28318*12.,i=floor(t),f=abs(fract(t)-.5),b=.30+.10*sin(i*2.4+prm); float A=smoothstep(b,b-.05-.03/max(l,.1),f)*smoothstep(1.,.12,l+.16*sin(i*1.7))*smoothstep(prm*.0,.16,l)*al; cikis=vec4(mix(c,vec3(1.),max(.45-l,0.))*A*.85,A*.62); return; }
    if(tip<.5){ float r=R*.86,t=R*.14; d=yildiz(q,r,.56)-t; c=mix(g,c,k(yildiz(q+fI*R*.17,r,.56)-t)); c=mix(c,vec3(1.),k(length((q-fI*R*.36)*vec2(1.,1.15))-R*.13)*.95); }
    else if(tip<1.5){ vec2 p=abs(q); if(p.x>p.y) p=p.yx; vec2 e=normalize(vec2(.22*R)-vec2(0.,R)); d=dot(p-vec2(0.,R),vec2(-e.y,e.x)); c=mix(g,c,step(0.,dot(q,fI))); c=mix(c,vec3(1.),k(length(q)-R*.2)); }
    else if(tip<2.5){ float s=R*1.62; d=kalp(q/s+vec2(0.,.56))*s; c=mix(g,c,k(kalp((q+fI*R*.2)/s+vec2(0.,.56))*s)); c=mix(c,vec3(1.),k(length((q-vec2(-.42,.36)*R)*vec2(.8,1.1))-R*.15)); }
    else if(tip<3.5){ if(prm>2.){ float y=clamp(q.y/h.y,-1.,1.),e=q.x-sin(y*4.2+prm)*R*.62; d=max(abs(e)*.62-R*.28,abs(q.y)-h.y); c=mix(g,c,step(0.,cos(y*4.2+prm))); } else if(prm>1.) d=(length(q/h)-1.)*min(R,h.y); else { vec2 e=abs(q)-h*.8; d=length(max(e,0.))+min(max(e.x,e.y),0.)-R*.2; } mu=mix(MU,g*.5,.5); }
    else if(tip<4.5){ // fırça halkası: kalınlığı dalgalanır, sonunda parçalanır
      vec2 u=q/vec2(1.,h.y/R); float l=length(u),t=atan(u.y,u.x),kl=fB.w*(.72+.5*gr(u/max(l,1e-4)*1.5+9.)); d=abs(l-(R-fB.w))-kl; d*=mix(h.y/R,1.,abs(cos(t))); c=mix(g,c,k(d+kl*.30)); c=mix(c,a,k(d+kl*.62)); c=mix(c,vec3(1.),k(d+kl*.86)); mu=mix(MU,g*.7,.35); }
    else if(tip<5.5){ // çizgi roman yıldızı; prm ortadan açılan delik
      float t=atan(q.y,q.x)/6.28318*11.,i=floor(t),f=abs(fract(t)-.5)*2.; i=mod(i+11.,11.); float r=mix(.80+.20*hs(i+3.),.60,smoothstep(.02,.98,f)),l=length(q/h); d=(l-r)*R*.9; del=k((prm*1.04-l*mix(1.,1.14,f))*R);
      c=mix(g,c,k((l-r*.84)*R)); c=mix(c,a,k((l-r*.66)*R)); c=mix(c,vec3(1.),k((l-r*.46)*R)); }
    else if(tip<6.5){ // boya sıçraması: tam kısım tohum, kesir delik
      float s=floor(prm),e=fract(prm); d=sicra(q,R,s,1.); c=mix(g,c,k(sicra(q-fI*R*.045,R,s,.88))); c=mix(c,a,k(length((q-fI*R*.10)*vec2(1.,1.08))-R*.30)); c=mix(c,vec3(1.),k(length((q-fI*R*.30)*vec2(1.,1.5))-R*.07)); if(e>.03) del=k(-puf(q,R*1.25*e,s+3.)); }
    else if(tip<7.5){ // damla: önü (+y) yuvarlak, arkası sivri
      float y=q.y/h.y,b=clamp((y+1.)*.5,0.,1.),r=R*sqrt(max(b*(1.-b),0.))*2.*mix(.25,1.,b); d=max(abs(q.x)-r,abs(q.y)-h.y)*.85; c=mix(g,c,k(abs(q.x-fI.x*R*.22)-r*.72)); c=mix(c,vec3(1.),k(length((q-vec2(sign(fI.x)*R*.28,h.y*.42))*vec2(1.3,.8))-R*.17)); }
    else if(tip<8.5){ float u=clamp(q.y/h.y*.5+.5,0.,1.),r=R*sqrt(max(4.*u*(1.-u),0.))*mix(.35,1.,u); d=max(abs(q.x)-r,abs(q.y)-h.y)*.9; c=mix(c,vec3(1.),k(abs(q.x)-r*.45)); }
    else if(tip<9.5){ // boyalı toz bulutu: tam kısım tohum, kesir dağılma
      float s=floor(prm),e=fract(prm); d=puf(q,R,s); c=mix(g,c,k(puf(q-fI*R*.20,R*.93,s))); c=mix(c,a,k(puf(q-fI*R*.42,R*.62,s+2.))*.8); mu=mix(MU,g*.62,.6); del=e<.03?1.:k((e*1.25-.18-.55*gr(q/R*2.6+s)-.35*(length(q)/R))*R*1.2); }
    else if(tip<10.5){ // kaya parçası: üç yüzlü boya
      d=-9.*R; for(int i=0;i<6;i++){ float f=float(i),t=f*1.0472+hs(f+prm)*.6; d=max(d,dot(q,vec2(cos(t),sin(t)))-R*(.62+.30*hs(f*3.+prm))); } float y=dot(q,fI)/R+.10*sin(q.x/R*5.+prm); c=mix(g,c,smoothstep(-.12,-.08,y)); c=mix(c,a,smoothstep(.36,.40,y)); c=mix(c,g,k(length((q-vec2(.12,-.1)*R)*vec2(1.,1.4))-R*.15)*.8); }
    else if(tip<11.5){ // buz kıymığı
      vec2 p=vec2(abs(q.x),q.y); float y=q.y/h.y; float r=R*(y>.35?(1.-y)/.65:mix(.55,1.,(y+1.)/1.35)); d=max((p.x-r)*.9,-q.y-h.y); c=mix(g,c,step(q.x*fI.x,R*.16*fI.x)); c=mix(c,vec3(1.),k(abs(q.x-(fI.x>0.?.42:-.42)*r)-R*.11)*step(abs(y+.1),.6)); mu=mix(MU,g*.6,.35); }
    else if(tip<12.5){ // kar tanesi (iri) / kar topağı (prm>.5)
      if(prm>.5){ d=puf(q,R,floor(prm)); c=mix(g,c,k(puf(q-fI*R*.22,R*.9,floor(prm)))); mu=mix(MU,g,.6); } else { float t=atan(q.y,q.x),m=1.047198,b=(fract(t/m+.5)-.5)*m,l=length(q); vec2 p=vec2(l*cos(b),abs(l*sin(b))); d=max(p.y,p.x-R*.86)-R*.10; vec2 e=p-vec2(R*.5,0.); d=min(d,max(abs(dot(e,vec2(-.64,.77))),max(length(e)-R*.36,-e.x))-R*.075); d=min(d,l-R*.24); mu=mix(MU,g,.35); } }
    else if(tip<13.5){ // elmas: yüzlü
      vec2 p=vec2(abs(q.x),q.y)/R; float ust=max(p.y-.55,(p.x+p.y*.62-1.16)*.85),alt=(p.x*1.05-p.y-.98)*.69; d=max(ust,alt)*R; float y=p.y; c=y>.18?mix(c,a,step(p.x,.46)):p.x<.40*(1.+y)?a:mix(c,g,step(0.,-q.x*fI.x)); c=mix(c,vec3(1.),k((abs(y-.18)-.03)*R)); c=mix(c,vec3(1.,.62,.88),step(0.,-q.x*fI.x)*step(y,.18)*.35); }
    else if(tip<14.5){ float l=length(q),b=(R-l)/max(prm,1e-4); d=max(l-R,R-prm*6.-l); c=mix(gok(clamp(floor(b),0.,5.)),vec3(1.),.10); }
    else if(tip>17.5&&tip<18.5){ // yaprak
      float y=clamp(q.y/h.y*.5+.5,0.,1.),b=q.x-sin(y*3.)*R*.22+R*.11,r=R*pow(max(sin(3.14159*pow(y,.8)),0.),.8); d=max(abs(b)-r,abs(q.y)-h.y)*.8; c=mix(g,c,step(0.,b)); c=mix(c,a,k(abs(b)-R*.07)*step(y,.86)*.9); mu=mix(MU,g*.45,.5); }
    else if(tip>18.5&&tip<19.5){ // altın para
      float l=length(q/h),m=min(h.x,h.y); d=(l-1.)*m; c=mix(g,c,k((l-.74)*m)); vec2 e=q/h; c=mix(c,g,k((yildiz(e,.46,.5)-.04)*m)); c=mix(c,vec3(1.,.98,.80),k(abs(e.x*.8+e.y*.6-.45)*m-m*.10)*.8); }
    else if(tip>20.5&&tip<21.5){ // alev dili (ucu yukarıda)
      float y=clamp(q.y/h.y*.5+.5,0.,1.),x=q.x-sin(y*5.+prm)*R*.30*y; float r=R*sqrt(max(y*(1.-y),0.))*2.*mix(1.05,.18,y); d=max(abs(x)-r,abs(q.y)-h.y)*.8; float r2=R*1.05*sqrt(max(min(y*1.5,1.)*(1.-min(y*1.5,1.)),0.)); c=mix(g,c,k(abs(x)-r*.70)); c=mix(c,vec3(1.,.95,.55),k(abs(x)-r2)); mu=mix(MU,g*.6,.6); }
    else if(tip>23.5){ // gösteren el: işaret parmağı yukarı, uç (0,.92R)
      vec2 e=q/R; float pr=length(vec2(e.x,e.y-clamp(e.y,-.1,.74)))-.17,av=length(max(abs(e-vec2(.16,-.32))-vec2(.24,.20),0.))-.17,p1=length(vec2(e.x-.27,e.y-clamp(e.y,-.1,.06)))-.15,p2=length(vec2(e.x-.50,e.y-clamp(e.y,-.2,-.06)))-.14; vec2 b=e-vec2(-.36,-.12),bd=vec2(.30,-.36); float bp=length(b-bd*clamp(dot(b,bd)/dot(bd,bd),0.,1.))-.14,m1=min(min(pr,av),min(min(p1,p2),bp)),ko=length(max(abs(e-vec2(.18,-.80))-vec2(.30,.06),0.))-.08;
      d=min(m1,ko)*R; c=vec3(1.); c=mix(vec3(.80,.84,1.),c,k((min(min(length(vec2(e.x+.04,e.y-clamp(e.y,-.1,.74)))-.13,length(max(abs(e-vec2(.10,-.28))-vec2(.24,.20),0.))-.14),min(bp+.03,min(p1+.03,p2+.03))))*R)); if(e.y>-.16) c=mix(c,MU,k((abs(p1)-.022)*R)*step(.02,pr)*.8+k((abs(p2)-.022)*R)*step(.0,p1)*step(.02,pr)*.8); if(ko<m1) c=fC.rgb; }
    else { // şimşek: q.y boyunca kırık çizgi
      float y=clamp((q.y/h.y*.5+.5)*7.,.001,6.999),i=floor(y),f=fract(y),e0=i<.5?0.:hs(i+prm)-.5,e1=i>5.5?0.:hs(i+1.+prm)-.5,x=mix(e0,e1,f)*R*1.5; float r=R*.17*mix(1.1,.6,y/7.); d=max(abs(q.x-x)*.8-r,abs(q.y)-h.y); c=mix(c,vec3(1.),k(abs(q.x-x)*.8-r*.55)); mu=g; }
    float kal=w*(.72+.5*gr(q/max(R,1e-4)*3.1+prm)),ic=k(d),dis=w>0.?k(d-kal):ic,A=dis*al*del; if(A<.004) discard; cikis=vec4(mix(mu,c,ic)*A,A);
  }`;
  /* izler: fırça gibi incelen, kenarı lifli ışık şeridi */
  const IZ_TEPE = `in vec4 uvk; in vec3 rk; out vec4 v; out vec3 r; void main(){ v=uvk; r=rk; vec4 m=viewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; vec4 z=projectionMatrix*vec4(m.xy,min(m.z+.35,-.2),1.); gl_Position.z=z.z/z.w*gl_Position.w; }`;
  const IZ_BOYA = `precision highp float; out vec4 cikis; in vec4 v; in vec3 r;
  float h2(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*4375.85); } float gr(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }
  vec3 gok(float i){ return i<1.?vec3(1.,.37,.50):i<2.?vec3(1.,.60,.24):i<3.?vec3(1.,.85,.27):i<4.?vec3(.48,.88,.55):i<5.?vec3(.27,.73,1.):vec3(.70,.45,1.); }
  void main(){ float s=abs(v.x),yas=v.y,lif=gr(vec2(v.x*5.,v.z*.9)),e=fwidth(v.x)*1.2+.02; vec3 c=r; float A;
    if(v.w>2.5){ // kılıç hilali
      float w=v.x*.5+.5,fb=(v.w-3.)*1.12,ic=mix(mix(.06,.982,pow(yas,.72)),.982,pow(max(1.-fb*4.,0.),2.)),u=(w-ic)/max(.985-ic,.02),f=fwidth(w)/max(.985-ic,.02)+.01,l2=gr(vec2(w*13.,v.z*2.2)); if(u<0.||u>1.) discard; A=smoothstep(0.,.10+f,u-.10*l2)*smoothstep(1.,1.-f,u)*smoothstep(1.,.80,yas)*(.62+.38*smoothstep(.12,.5,u+.3*(1.-yas)))*mix(1.,step(.30,l2+u*.5),smoothstep(.25,.6,yas)*.8);
      c=mix(r*vec3(.80,.62,.86)+vec3(.02,0.,.08),r,smoothstep(.22,.40,u+.12*l2)); c=mix(c,mix(r,vec3(1.),.86),smoothstep(.62-f,.66+f,u+.12*l2)); c=mix(c,vec3(.17,.08,.25),smoothstep(.90-f,.90+f,u)*(1.-yas)*.9); if(A<.004) discard; cikis=vec4(c*A,A); return; }
    if(v.w>1.5){ c=gok(floor((v.x*.5+.5)*5.999)); A=smoothstep(1.,1.-e*2.,s)*smoothstep(1.,.55,yas+lif*.25); }
    else { float kn=1.-.45*lif*yas; A=smoothstep(kn,kn-e-.10,s)*smoothstep(1.,.30,yas+lif*.35); float m=smoothstep(.62-.5*yas,.50-.5*yas,s); c=mix(r*vec3(.86,.66,.86)+vec3(.02,0.,.09),r,smoothstep(.95,.70,s+lif*.2)); c=mix(c,mix(r,vec3(1.),.82),m*smoothstep(.75,.1,yas)); if(v.w>.5) c=mix(c,vec3(1.,.36,.20),smoothstep(.25,.9,yas)*.7); }
    if(A<.004) discard; cikis=vec4(c*A,A*.92); }`;

  const FZ = new THREE.Vector4(9, 9, .1, .1), fv = new THREE.Vector3(); let SOL = 0;   // Feza'nın ekrandaki yeri: patlamalar onun üstünde saydamlaşır
  let ag, geo, tampon, veri, izAg, izKonum, izUv, izRenk, sahne = null, kamera = null; const aralik = { start: 0, count: 0 };
  function agKur() {
    geo = new THREE.InstancedBufferGeometry(); geo.setAttribute('kose', new THREE.BufferAttribute(new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1]), 2)); geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(12), 3)); geo.setIndex([0, 1, 2, 0, 2, 3]);
    veri = new Float32Array(EN_COK * ALAN); tampon = new THREE.InstancedInterleavedBuffer(veri, ALAN, 1); tampon.setUsage(THREE.DynamicDrawUsage); ['iA', 'iB', 'iC', 'iD'].forEach((a, i) => geo.setAttribute(a, new THREE.InterleavedBufferAttribute(tampon, 4, i * 4))); geo.instanceCount = 0;
    const m = (v, f) => { const s = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: { uF: { value: FZ } }, vertexShader: v, fragmentShader: f, transparent: true, premultipliedAlpha: true, depthWrite: false, side: THREE.DoubleSide }); s.toneMapped = false; return s; };
    ag = new THREE.Mesh(geo, m(TEPE, BOYA)); ag.name = 'efekt'; ag.renderOrder = 20; ag.frustumCulled = false; ag.visible = false;
    const n = (IZ_N * IZ_P + KL_N * KL_P) * 2, g = new THREE.BufferGeometry(), ix = []; izKonum = new Float32Array(n * 3); izUv = new Float32Array(n * 4); izRenk = new Float32Array(n * 3);
    [['position', izKonum, 3], ['uvk', izUv, 4], ['rk', izRenk, 3]].forEach(a => { const b = new THREE.BufferAttribute(a[1], a[2]); b.setUsage(THREE.DynamicDrawUsage); g.setAttribute(a[0], b); });
    for (let i = 0; i < IZ_N * IZ_P; i++) { if (i % IZ_P === IZ_P - 1) continue; const a = i * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } for (let i = 0; i < KL_N * KL_P; i++) { if (i % KL_P === KL_P - 1) continue; const a = (IZ_N * IZ_P + i) * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } g.setIndex(ix); g.setDrawRange(0, 0);
    izAg = new THREE.Mesh(g, m(IZ_TEPE, IZ_BOYA)); izAg.name = 'efekt_iz'; izAg.renderOrder = 18; izAg.frustumCulled = false; izAg.visible = false; golgeKur(m);
  }

  /* ---------- gölgeler: yere yatan yumuşak oval, tek ağ ---------- */
  const golgeler = new Map(), GL = 12; let glAg, glVeri, glTampon;
  function golgeKur(m) {
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('kose', new THREE.BufferAttribute(new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1]), 2)); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(12), 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    glVeri = new Float32Array(GL_N * GL); glTampon = new THREE.InstancedInterleavedBuffer(glVeri, GL, 1); glTampon.setUsage(THREE.DynamicDrawUsage); ['iA', 'iB', 'iC'].forEach((a, i) => g.setAttribute(a, new THREE.InterleavedBufferAttribute(glTampon, 4, i * 4))); g.instanceCount = 0;
    glAg = new THREE.Mesh(g, m(`in vec2 kose; in vec4 iA,iB,iC; out vec2 q; flat out float a; void main(){ q=kose; a=iB.w; vec2 e=kose*vec2(iB.z,1.)*iA.w; vec2 d=vec2(iC.y*e.x+iC.x*e.y,-iC.x*e.x+iC.y*e.y); vec4 m=viewMatrix*vec4(iA.x+d.x,iA.y+iB.x*d.x+iB.y*d.y,iA.z+d.y,1.); gl_Position=projectionMatrix*m; vec4 z=projectionMatrix*vec4(m.xy,m.z+.05,1.); gl_Position.z=z.z/z.w*gl_Position.w; }`,
      `precision highp float; in vec2 q; flat in float a; out vec4 cikis; void main(){ float l=length(q),A=(.62*smoothstep(1.,.62,l)+.38*smoothstep(.80,.30,l))*a; if(A<.004) discard; cikis=vec4(vec3(.13,.07,.26)*A,A); }`));
    glAg.name = 'golge'; glAg.renderOrder = 4; glAg.frustumCulled = false; glAg.visible = false;
  }
  const zemin = (x, z, y0) => { const D = window.DUNYA; if (!D || !D.y || !(x - z < 1e6)) return y0; let y; try { y = D.y(x, z); } catch (e) { return y0; } return y === y && y !== undefined && y !== null ? y : y0; };
  function golgeYaz() {
    let n = 0; const v = glVeri; for (const g of golgeler.values()) {
      if (!g.kal && T - g.t > .12) { golgeler.delete(g.id); continue; } if (n >= GL_N) continue; const o = n++ * GL, k = Math.max(0, 1 - g.h * .16), r = g.r * (.65 + .35 * k); if (g.x !== g.ex || g.z !== g.ez) { g.ex = g.x; g.ez = g.z; const e = .25; g.y = zemin(g.x, g.z, 0); g.gx = MV.kis((zemin(g.x + e, g.z, g.y) - zemin(g.x - e, g.z, g.y)) / (2 * e), -.8, .8); g.gz = MV.kis((zemin(g.x, g.z + e, g.y) - zemin(g.x, g.z - e, g.y)) / (2 * e), -.8, .8); }
      v[o] = g.x; v[o + 1] = g.y + .025; v[o + 2] = g.z; v[o + 3] = r; v[o + 4] = g.gx; v[o + 5] = g.gz; v[o + 6] = g.en; v[o + 7] = .46 * g.guc * (.35 + .65 * k); v[o + 8] = Math.sin(g.yon); v[o + 9] = Math.cos(g.yon); }
    glAg.geometry.instanceCount = n; glAg.visible = n > 0; if (n) glTampon.needsUpdate = true;
  }

  /* ---------- havuz ---------- */
  const bos = [], canli = []; let sayi = 0, T = 0, az = 1;
  function Zerre() { this.sil(); }
  Zerre.prototype.sil = function () { this.tip = this.kip = this.t = this.gec = this.x = this.y = this.z = this.vx = this.vy = this.vz = this.g = this.surt = this.don = this.vdon = this.p = this.r0 = this.faz = this.kat = this.akis = 0; this.omur = 1; this.boy = .1; this.oran = this.a = 1; this.kon = 0; this.c2 = this.d2 = this.hd = null; this.ak = .5; this.gir = .07; this.cik = .35; this.c = BEYAZ.c; this.d = BEYAZ.d; return this; };
  for (let i = 0; i < EN_COK; i++) { bos.push(new Zerre()); canli.push(null); } const yedek = new Zerre();
  const rnd = () => Math.random(), ara = (a, b) => a + (b - a) * rnd(), P = { x: 0, y: 0, z: 0 };
  const Rx = { x: 1, y: 0, z: 0 }, Uy = { x: 0, y: 1, z: 0 }, Bz = { x: 0, y: 0, z: 1 }; let H = 10, YER = -99;   // ekran sağı, yukarısı, bize doğru; H = o derinlikte görünen boy
  function nerede(v) { // konumu oku, ekran eksenlerini ve ölçeği hazırla
    if (Array.isArray(v)) { P.x = v[0]; P.y = v[1]; P.z = v[2] || 0; } else if (v) { P.x = +v.x || 0; P.y = +v.y || 0; P.z = +v.z || 0; } else { P.x = P.y = P.z = 0; }
    if (!kamera) return; kamera.updateMatrixWorld(); const e = kamera.matrixWorld.elements; Rx.x = e[0]; Rx.y = e[1]; Rx.z = e[2]; Uy.x = e[4]; Uy.y = e[5]; Uy.z = e[6]; Bz.x = e[8]; Bz.y = e[9]; Bz.z = e[10];
    if (!v) { const u = E.uzak || 12; P.x = e[12] - Bz.x * u; P.y = e[13] - Bz.y * u; P.z = e[14] - Bz.z * u; }
    YER = (window.DUNYA ? zemin(P.x, P.z, P.y - 1) : 0) + .07;
    if (kamera.isOrthographicCamera) H = (kamera.top - kamera.bottom) / kamera.zoom; else H = Math.max(.1, (e[12] - P.x) * Bz.x + (e[13] - P.y) * Bz.y + (e[14] - P.z) * Bz.z) * 2 * Math.tan(kamera.fov * PI / 360) / kamera.zoom;
  }
  /* parça: P'den ekranda (dx,dy), bize doğru dz kadar kaymış; hız ekran düzleminde (sx,sy) */
  function zerre(tip, kip, omur, boy, k, dx, dy, dz, sx, sy) {
    const z = bos.length ? bos.pop().sil() : yedek.sil(); if (z !== yedek) canli[sayi++] = z; dx = dx || 0; dy = dy || 0; dz = dz || 0; if (dz < 0) dz *= Math.max(0, 1 - Math.max(0, Bz.y - .15) * 5); sx = sx || 0; sy = sy || 0;
    z.tip = tip; z.kip = kip; z.omur = omur; z.boy = boy; z.c = k.c; z.d = k.d; z.kon = Math.min(boy * .16, H * .0042) * (tip === PIRIL ? .3 : 1);
    z.x = P.x + Rx.x * dx + Uy.x * dy + Bz.x * dz; z.y = P.y + Rx.y * dx + Uy.y * dy + Bz.y * dz; z.z = P.z + Rx.z * dx + Uy.z * dy + Bz.z * dz; z.vx = sx; z.vy = sy; z.yer = YER; z.sol = SOL; return z;   // vx,vy: ekran hızı
  }
  const cik3 = u => 1 - (1 - u) * (1 - u) * (1 - u), geri = u => { const k = u - 1; return 1 + 2.7 * k * k * k + 1.7 * k * k; };

  function ilerlet(dt) {
    T += dt; let j = 0; klSavur(dt); if (hv.S) { hv.b += dt * hv.S.n * hv.y * az / hv.S.sn; while (hv.b > 1) { hv.b--; havaTek(0); } }
    for (let i = sutunlar.length - 1; i >= 0; i--) { const s = sutunlar[i]; s.t += dt; if (s.son < 0 && s.sure && s.t > s.sure) s.son = 0; if (s.son >= 0) { s.son += dt; if (s.son > .3) { sutunlar.splice(i, 1); continue; } } if (s.pr && s.t - s.sp > .16 / s.pr && s.son < 0) { s.sp = s.t; nerede(s); const w = s.en, z = zerre(rnd() < .5 ? PIRIL : YILDIZ, YUKSEL, ara(.7, 1.1), Math.min(.17, w * ara(.18, .34)), rnd() < .5 ? BEYAZ : s.r, ara(-w, w), ara(0, w), 0, 0, ara(1.2, 2.4)); z.kat = 1; z.faz = rnd() * 6; z.vdon = 2; } }
    for (let i = 0; i < sayi; i++) {
      const z = canli[i]; if (z.gec > 0) { z.gec -= dt; canli[j++] = z; continue; } z.t += dt; if (z.t >= z.omur) { bos.push(z); continue; }
      if (z.kip === AK) { const u = z.t / z.omur, k = u * u * (3 - 2 * u), w = Math.sin(u * PI), q = z.hd; z.x = z.x0 + (q.x - z.x0) * k + (Rx.x * z.vx + Uy.x * z.vy) * w; z.y = z.y0 + (q.y - z.y0) * k + (Rx.y * z.vx + Uy.y * z.vy) * w; z.z = z.z0 + (q.z - z.z0) * k + (Rx.z * z.vx + Uy.z * z.vy) * w; }
      else if (z.kip !== BUYUR && z.kip !== SABIT) {
        const e = Math.exp(-z.surt * dt); z.vx *= e; z.vy = z.vy * e - z.g * dt; let sx = z.vx; if (z.kip === SUZUL) sx += Math.sin(z.t * 3 + z.faz) * z.boy * 3.2; else if (z.kip === YUKSEL) sx += Math.cos(z.t * 5 + z.faz) * z.boy * 1.6;
        z.x += (Rx.x * sx + Uy.x * z.vy) * dt; z.y += (Rx.y * sx + Uy.y * z.vy) * dt; z.z += (Rx.z * sx + Uy.z * z.vy) * dt; if (z.akis) z.don = Math.atan2(-z.vx, z.vy);
        if (Bz.y > .3 && z.y < z.yer + .5 && window.DUNYA) z.yer = zemin(z.x, z.z, z.yer - .07) + .07;
        if (Bz.y > .3 && z.y < z.yer) { const k = (z.yer - z.y) / Bz.y; z.x += Bz.x * k; z.y = z.yer; z.z += Bz.z * k; }   // yere batmasın: ekrandaki yeri aynı kalır, zeminin üstünde kayar
      }
      z.don += z.vdon * dt; canli[j++] = z;
    }
    for (let i = j; i < sayi; i++) canli[i] = null; sayi = j;
  }
  function yaz() {
    let o = 0; const v = veri;
    for (let kat = 0; kat < 3; kat++) for (let i = 0; i < sayi; i++) {
      const z = canli[i]; if (z.kat !== kat || z.gec > 0) continue; const u = z.t / z.omur; let hx = z.boy, hy = z.boy * z.oran, p = z.p, a = z.a, kon = z.kon, s = 1, c = z.c;
      if (z.kip === BUYUR) {
        if (z.tip === PATLAMA) { hx = z.boy * (.45 + .55 * cik3(Math.min(1, u * 2.4))); hy = hx * z.oran; p = u < .25 ? -.1 : (u - .25) / .75 * 1.05; }
        else if (z.tip === SICRA) { hx = z.boy * (.35 + .65 * geri(Math.min(1, u * 2.6))); hy = hx; const e = u < .28 ? 0 : (u - .28) / .72; p = z.p + e * .97; }
        else if (z.tip === GIRDAP) { hx = z.r0 + (z.boy - z.r0) * cik3(u); hy = hx * z.oran; p = z.p + u * z.faz; a *= Math.min(1, (1 - u) * 2.5); }
        else { const b = cik3(u); hx = z.r0 + (z.boy - z.r0) * b; hy = hx * z.oran; p = z.p * (1 - u * u) + 1e-4; if (z.tip === GOKKUSAGI) hx = hy = Math.max(hx, p * 6); kon *= Math.min(1, (1 - u) * 3); a *= Math.min(1, (1 - u) * 5); }
      } else if (z.kip === SISLE) { s = .5 + .65 * cik3(u); hx *= s; hy *= s; p = z.p + u * .97; a *= Math.min(1, z.t / z.gir, (1 - u) * 3); }
      else if (z.kip === PUFLA) { s = .45 + .55 * cik3(Math.min(1, u * 2.2)); hx *= s; hy *= s; p = z.p + (u < .3 ? 0 : (u - .3) / .7 * .97); }
      else {
        if (z.t < z.gir) s = Math.max(0, geri(z.t / z.gir)); const kal = (1 - u) / z.cik; if (kal < 1) { if (z.tip === SIMSEK) hx *= kal; else if (z.tip === ISIMA || z.tip === ISIN || z.tip === KABARCIK || z.tip === SUTUN || z.tip === SIS) a *= kal; else s *= kal * (2 - kal); }
        if (z.tip === PARA) hx *= Math.max(.25, Math.abs(Math.cos(z.t * 13 + z.faz)));
        if (z.tip === ALEV) p = z.p + z.t * 9; if (z.tip === KAGIT && z.faz) { const cv = Math.cos(z.t * 9 + z.faz * 3); hx *= Math.max(.18, Math.abs(cv)); if (cv < 0) c = z.d; if (p > 2) p = 3 + z.t * 3 % IKI; }
        if (z.akis) { const hz = Math.sqrt(z.vx * z.vx + z.vy * z.vy), es = Math.min(1.9, 1 + hz / (z.boy * 26)); hy *= es; hx /= Math.sqrt(es); }
        if (z.tip === KOR) { p = z.p * (.55 + .45 * Math.sin(z.t * 17 + z.faz)); if (z.akis) p = 0; } if (z.tip === SIS && z.p) p = Math.floor(z.p) + .12 + .10 * Math.sin(z.t * .9 + z.faz);
        if (z.tip === PIRIL) s *= .82 + .18 * Math.sin(z.t * 22 + z.faz); hx *= s; hy *= s; kon *= Math.min(1, s * 1.3);
      }
      if (hx < 1e-4 || o >= v.length) continue; let d = z.d; if (z.c2) { const w = MV.yum(.30, .75, u), c1 = c, d1 = d; c = AR; d = AD; for (let q = 0; q < 3; q++) { c[q] = c1[q] + (z.c2[q] - c1[q]) * w; d[q] = d1[q] + (z.d2[q] - d1[q]) * w; } }
      v[o] = z.x; v[o + 1] = z.y; v[o + 2] = z.z; v[o + 3] = z.don; v[o + 4] = hx; v[o + 5] = hy; v[o + 6] = z.tip; v[o + 7] = p; v[o + 8] = c[0]; v[o + 9] = c[1]; v[o + 10] = c[2]; v[o + 11] = z.sol ? 2 + Math.min(1, a) : a; v[o + 12] = d[0]; v[o + 13] = d[1]; v[o + 14] = d[2]; v[o + 15] = kon; o += ALAN;
    }
    o = ozelYaz(o); geo.instanceCount = o / ALAN; ag.visible = o > 0; if (o) { aralik.count = o; tampon.updateRanges.length = 0; tampon.updateRanges.push(aralik); tampon.needsUpdate = true; }
  }

  /* ---------- kare kare verilen özel parçalar: ışık sütunu, sersem yıldızları, gösteren el ---------- */
  const sutunlar = [], sersemler = new Map(), sisler = new Map(), AR = [0, 0, 0], AD = [0, 0, 0];
  function bas(o, x, y, z, don, hx, hy, tip, p, c, a, d, kon) { const v = veri; if (o >= v.length) return o; v[o] = x; v[o + 1] = y; v[o + 2] = z; v[o + 3] = don; v[o + 4] = hx; v[o + 5] = hy; v[o + 6] = tip; v[o + 7] = p; v[o + 8] = c[0]; v[o + 9] = c[1]; v[o + 10] = c[2]; v[o + 11] = a; v[o + 12] = d[0]; v[o + 13] = d[1]; v[o + 14] = d[2]; v[o + 15] = kon; return o + ALAN; }
  /* ışık sütunu Feza'nın önüne/üstüne düşerse kısılır: yüzü solmasın */
  const onKis = (x, z) => { const O = window.ZEMIN && ZEMIN.U.uOy.value; if (!O) return 1; const d = z - O.z; return d > -.45 && d < 3.2 ? .28 + .72 * MV.yum(.45, 1.35, Math.abs(x - O.x)) : 1; };
  function ozelYaz(o) {
    for (let i = 0; i < sutunlar.length; i++) { const s = sutunlar[i], g = Math.min(1, s.t / .22), a = onKis(s.x, s.z) * g * (s.son < 0 ? 1 : Math.max(0, 1 - s.son / .3)) * (.9 + .1 * Math.sin(s.t * 5)), b = s.boy * (.35 + .65 * geri(g)) / 2, w = s.en * (.93 + .07 * Math.sin(s.t * 7));
      o = bas(o, s.x, s.y, s.z, 0, w * 1.9, w * 1.9 * Math.max(.3, Bz.y), ISIMA, 0, s.r.c, a * .9, s.r.d, 0); o = bas(o, s.x + Uy.x * b, s.y + Uy.y * b, s.z + Uy.z * b, 0, w, b, SUTUN, s.t, s.r.c, a, s.r.d, 0); }
    for (const s of sersemler.values()) { if (T - s.t > .12) { sersemler.delete(s.id); continue; } for (let i = 0; i < 3; i++) { const f = T * 4.6 + i * 2.0944, dx = Math.cos(f) * s.r, dz = Math.sin(f) * s.r, b = s.r * (.36 + .10 * Math.sin(f)); o = bas(o, s.x + dx, s.y + .06 * Math.sin(T * 6 + i), s.z + dz, Math.sin(f * 1.5) * .4, b, b, YILDIZ, 0, ALTIN.c, 1, ALTIN.d, b * .16); } }
    for (const s of sisler.values()) { if (T - s.t > .1) { s.g -= 3.6 * (ZAMAN.gercekDt || 1 / 60); if (s.g <= 0) { sisler.delete(s.id); continue; } } const eg = Math.max(.4, Bz.y);
      for (let i = 0; i < 6; i++) { const f = T * (.7 + .12 * (i % 3)) + i * 1.0472 + s.f, q = s.r * (.62 + .16 * Math.sin(T * 1.3 + i * 2)), dx = Math.cos(f) * q, dy = Math.sin(f) * q * .75, b = s.r * (.62 + .10 * Math.sin(T * 1.7 + i)); o = bas(o, s.x + Rx.x * dx + Uy.x * dy, s.y + Rx.y * dx + Uy.y * dy, s.z + Rx.z * dx + Uy.z * dy, f * .5, b, b, SIS, i * 3 + 2 + .16 + .10 * Math.sin(T * .8 + i * 1.7), i % 3 ? MOR.c : LILA.c, .85 * s.g, i % 3 ? MOR.d : LILA.d, 0); }
      for (let i = 0; i < 5; i++) { const f = -T * (1.1 + .2 * i) + i * 1.2566 + s.f, q = s.r * (.75 + .30 * Math.sin(T * 1.9 + i * 2.3)), b = s.r * .13 * (.7 + .3 * Math.sin(T * 7 + i * 2)); o = bas(o, s.x + Rx.x * Math.cos(f) * q + Uy.x * Math.sin(f) * q * eg, s.y + Rx.y * Math.cos(f) * q + Uy.y * Math.sin(f) * q * eg, s.z + Rx.z * Math.cos(f) * q + Uy.z * Math.sin(f) * q * eg, 0, b, b, KOR, .8, PEMBE.c, s.g, PEMBE.d, 0); } }
    const E2 = window.ISARET && ISARET.eller; if (E2) for (let i = 0; i < E2.length; i++) { const e = E2[i]; let x = e.x, z = e.z, a = Math.min(1, e.t / .2), b = e.boy, m = 0; if (e.tur === 'yuru' && e.hedef) { const u = e.t % 1.9 / 1.9, k = MV.yum(.16, .74, u); x += (e.hedef.x - x) * k; z += (e.hedef.z - z) * k; a *= MV.yum(0, .08, u) * (1 - MV.yum(.88, 1, u)); m = MV.yum(.05, .15, u) * (1 - MV.yum(.76, .86, u)); } else { const u = (e.t + .45) % .9 / .9; m = Math.max(0, 1 - u * 2.4, (u - .8) * 5); }
      const y = e.y === undefined ? zemin(x, z, 0) + .1 : e.y, rr = .32, ux = -Math.sin(rr), uy = Math.cos(rr), L = b * .92 + (1 - m) * b * .45, kx = -ux * L, ky = -uy * L, bb = b * (1 - .10 * m); o = bas(o, x + Rx.x * kx + Uy.x * ky, y + Rx.y * kx + Uy.y * ky, z + Rx.z * kx + Uy.z * ky, rr, bb, bb, EL, 0, ALTIN.c, a, ALTIN.d, b * .07); }
    return o;
  }

  /* ---------- kılıç hilalleri: uç ve dip noktaları arası boyalı yay ---------- */
  const kliz = [], KU = .20; for (let i = 0; i < KL_N; i++) kliz.push({ id: null, n: 0, son: 0, sure: KU, r: BEYAZ.c, v: new Float32Array(KL_S * 7), sv: 0, svT: 0, o: null });
  function klBul(id) { for (let i = 0; i < KL_N; i++) if (kliz[i].id === id) return kliz[i]; return null; }
  function klEkle(I, ux, uy, uz, dx, dy, dz, t) { const v = I.v; v.copyWithin(7, 0, (KL_S - 1) * 7); v[0] = ux; v[1] = uy; v[2] = uz; v[3] = dx; v[4] = dy; v[5] = dz; v[6] = t; if (I.n < KL_S) I.n++; I.son = t; }
  function klSavur(dt) { for (let q = 0; q < KL_N; q++) { const I = kliz[q], s = I.sv; if (!s) continue; const n = 2; for (let i = 1; i <= n; i++) { const t = Math.min(s.sure, I.svT + dt * i / n), u = t / s.sure, k = u * (.45 + .55 * u), a = s.yon + s.ters * (k - .5) * s.aci, sn = Math.sin(a), cs = Math.cos(a), h = s.egim * s.ters * (k - .5) * s.r; klEkle(I, s.x + sn * s.r, s.y + h, s.z + cs * s.r, s.x + sn * s.ic, s.y + h * .4, s.z + cs * s.ic, T - dt + dt * i / n); } I.svT += dt; if (I.svT >= s.sure) I.sv = 0; } }
  const cr = (a, b, c, d, t) => b + .5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)));
  function klYaz() {
    let var_ = false; for (let q = 0; q < KL_N; q++) { const I = kliz[q], v = I.v, V0 = (IZ_N * IZ_P + q * KL_P) * 2; if (I.id !== null) { while (I.n > 1 && T - v[(I.n - 2) * 7 + 6] > I.sure) I.n--; if (T - I.son > I.sure) { I.id = null; I.n = 0; } } const n = I.id === null ? 0 : I.n; if (n > 1) var_ = true; let L = 0;
      for (let k = 0; k < KL_P; k++) { const iv = V0 + k * 2, a = iv * 3, b = iv * 4; if (n < 2) { for (let s = 0; s < 6; s++) izKonum[a + s] = 0; continue; }
        const f = k / (KL_P - 1) * (n - 1), i = Math.min(n - 2, Math.floor(f)), t = f - i, i0 = Math.max(0, i - 1) * 7, i1 = i * 7, i2 = (i + 1) * 7, i3 = Math.min(n - 1, i + 2) * 7; for (let s = 0; s < 6; s++) izKonum[a + s] = cr(v[i0 + s], v[i1 + s], v[i2 + s], v[i3 + s], t);
        const y = Math.min(1, Math.max(0, (T - (v[i1 + 6] + (v[i2 + 6] - v[i1 + 6]) * t)) / I.sure)), c = I.r; if (k) L += Math.abs(izKonum[a] - izKonum[a - 6]) + Math.abs(izKonum[a + 2] - izKonum[a - 4]); izUv[b] = 1; izUv[b + 4] = -1; izUv[b + 1] = izUv[b + 5] = y; izUv[b + 2] = izUv[b + 6] = I.faz - L; izUv[b + 3] = izUv[b + 7] = 3 + k / (KL_P - 1) * .89; for (let s = 0; s < 6; s++) izRenk[a + s] = c[s % 3]; } }
    return var_;
  }

  /* ---------- izler ---------- */
  const izler = []; for (let i = 0; i < IZ_N; i++) izler.push({ id: null, n: 0, son: 0, boy: .1, sure: .5, tur: 0, yol: 0, r: BEYAZ.c, serp: 0, x: new Float32Array(IZ_P), y: new Float32Array(IZ_P), z: new Float32Array(IZ_P), t: new Float32Array(IZ_P), l: new Float32Array(IZ_P) });
  function izBul(id) { for (let i = 0; i < IZ_N; i++) if (izler[i].id === id) return izler[i]; return null; }
  function izYaz() {
    let iv = 0, var_ = klYaz();
    for (let q = 0; q < IZ_N; q++) {
      const I = izler[q]; if (I.id !== null) { while (I.n && T - I.t[I.n - 1] > I.sure) I.n--; if (I.n === 0 && T - I.son > .2) I.id = null; } const n = I.n; if (n > 1) var_ = true;
      for (let k = 0; k < IZ_P; k++, iv += 2) {
        const i = Math.min(k, Math.max(n - 1, 0)), a = iv * 3, b = iv * 4; if (n < 2 || k >= n) { const j = n ? n - 1 : 0; for (let s = 0; s < 2; s++) { izKonum[a + s * 3] = I.x[j]; izKonum[a + 1 + s * 3] = I.y[j]; izKonum[a + 2 + s * 3] = I.z[j]; izUv[b + 1 + s * 4] = 1; } continue; }
        const o = Math.max(i - 1, 0), s = Math.min(i + 1, n - 1); let dx = I.x[o] - I.x[s], dy = I.y[o] - I.y[s], dz = I.z[o] - I.z[s];
        let nx = dy * Bz.z - dz * Bz.y, ny = dz * Bz.x - dx * Bz.z, nz = dx * Bz.y - dy * Bz.x; const L = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1, yas = Math.min(1, (T - I.t[i]) / I.sure), g = I.boy * Math.pow(1 - yas, I.tur === 2 ? .35 : .75) * (k === 0 ? .3 : k === 1 ? .8 : 1) / L; nx *= g; ny *= g; nz *= g;
        izKonum[a] = I.x[i] + nx; izKonum[a + 1] = I.y[i] + ny; izKonum[a + 2] = I.z[i] + nz; izKonum[a + 3] = I.x[i] - nx; izKonum[a + 4] = I.y[i] - ny; izKonum[a + 5] = I.z[i] - nz;
        izUv[b] = 1; izUv[b + 4] = -1; izUv[b + 1] = izUv[b + 5] = yas; izUv[b + 2] = izUv[b + 6] = I.l[i] / I.boy; izUv[b + 3] = izUv[b + 7] = I.tur; for (let s = 0; s < 6; s++) izRenk[a + s] = I.r[s % 3];
      }
    }
    izAg.visible = var_; if (!var_) return; const g = izAg.geometry; g.setDrawRange(0, Infinity); g.attributes.position.needsUpdate = g.attributes.uvk.needsUpdate = g.attributes.rk.needsUpdate = true;
  }

  /* ---------- yapı taşları ---------- */
  const BOS = {}, P0 = [0, 0, 0];
  const say = (o, n) => Math.max(1, Math.round((o.n || n) * az));
  const yonA = o => { const y = o.yon; if (y === undefined || y === null) return null; if (typeof y === 'number') { const s = Math.sin(y), c = Math.cos(y); return Math.atan2(s * Uy.x + c * Uy.z, s * Rx.x + c * Rx.z); } return Math.atan2(y[1], y[0]); };   // yon: dünya açısı (radyan, 0 = +z) ya da ekranda [x,y]
  function isima(r, k, sn, a, dz) { const z = zerre(ISIMA, SERBEST, sn, r, k, 0, 0, dz || 0); z.a = a; z.gir = .03; z.cik = .85; return z; }
  function halkaZ(r, k, sn, kalin, dz) { const z = zerre(HALKA, BUYUR, sn, r, k, 0, 0, dz || 0); z.r0 = r * .25; z.p = r * kalin; z.kon *= .8; z.kat = 0; return z; }
  function sac(tip, n, r, hiz, omur, K, o) { // çevreye ya da bir yöne saç; o: {A: orta açı, yay, g, boy, akis, oran, r0, gec, dz}
    const tam = o.A === null || o.A === undefined, A = tam ? rnd() * IKI : o.A, yay = o.yay || 1.9;
    for (let i = 0; i < n; i++) {
      const a = A + (tam ? i / n * IKI : (n > 1 ? i / (n - 1) - .5 : 0) * yay) + ara(-.2, .2), h = r * hiz * ara(.65, 1.2), ca = Math.cos(a), sa = Math.sin(a), k = Array.isArray(K) ? K[i % K.length] : K, z = zerre(tip, SERBEST, omur * ara(.75, 1.15), r * o.boy * ara(.65, 1.25), k, ca * r * (o.r0 || .2), sa * r * (o.r0 || .2), r * (o.dz === undefined ? .3 : o.dz), ca * h, sa * h);
      z.surt = o.surt || 3; z.g = r * (o.g || 0); z.kat = 1; z.gec = o.gec || 0; z.oran = o.oran || 1; z.faz = rnd() * 6; z.p = Math.floor(rnd() * 9); if (o.akis) { z.akis = 1; z.don = a - PI / 2; } else { z.don = rnd() * IKI; z.vdon = ara(3, 8) * (rnd() < .5 ? -1 : 1); }
    }
  }
  function puflar(n, r, k, o) { const A = o.A; for (let i = 0; i < n; i++) { const a = A === null || A === undefined ? i / n * IKI + ara(-.3, .3) : A + (n > 1 ? i / (n - 1) - .5 : 0) * (o.yay || 1.6), h = r * (o.hiz || 3) * ara(.6, 1.2), z = zerre(PUF, PUFLA, (o.omur || .55) * ara(.8, 1.2), r * (o.boy || .4) * ara(.7, 1.2), k, Math.cos(a) * r * .25, Math.sin(a) * r * .25, r * .2 + i * r * .01, Math.cos(a) * h, Math.sin(a) * h + r * (o.kalk || 0)); z.surt = 4.5; z.p = 1 + Math.floor(rnd() * 8); z.vdon = ara(-1, 1); z.kat = o.kat || 0; z.don = ara(-.5, .5); z.gec = o.gec || 0; } }
  /* ışık kıvılcımları: k renginden k2'ye döner (yoksa aynı kalır) */
  function korlar(n, r, hiz, omur, k, k2, o) { const tam = o.A === null || o.A === undefined, A = tam ? rnd() * IKI : o.A; for (let i = 0; i < n; i++) { const a = A + (tam ? i / n * IKI : (n > 1 ? i / (n - 1) - .5 : 0) * (o.yay || 1.7)) + ara(-.25, .25), h = r * hiz * ara(.45, 1.2), ca = Math.cos(a), sa = Math.sin(a), q = r * (o.r0 || .2), z = zerre(KOR, o.yuksel ? YUKSEL : SERBEST, omur * ara(.7, 1.25), r * (o.boy || .16) * ara(.55, 1.3), k, ca * q, sa * q, r * .3, ca * h, sa * h + r * (o.kalk || 0)); z.surt = o.surt || 2.6; z.g = r * (o.g || 0); z.kat = 1; z.kon = 0; z.gec = (o.gec || 0) + rnd() * (o.dag || 0); z.faz = rnd() * 6; z.p = i % 3 ? .35 : 1; z.gir = .05; z.cik = .55; if (o.akis) { z.akis = 1; z.oran = 1.6; z.don = a - PI / 2; } if (k2) { z.c2 = k2.c; z.d2 = k2.d; } } }
  /* sis bulutçukları: çevrede döner, yükselir, kendi içinde çözülür */
  function sisler_(n, r, omur, K1, k2, o) { const D = rnd() < .5 ? 1 : -1, b0 = rnd() * IKI; for (let i = 0; i < n; i++) { const a = b0 + i / n * IKI, ca = Math.cos(a), sa = Math.sin(a), h = r * (o.hiz === undefined ? 1.9 : o.hiz) * ara(.7, 1.2), dn = r * (o.don === undefined ? 1.5 : o.don) * D, z = zerre(SIS, SISLE, omur * ara(.8, 1.15), r * (o.boy || .72) * ara(.8, 1.2), i % 3 ? K1 : LILA, ca * r * .32, sa * r * .32, r * .1, ca * h - sa * dn, sa * h + ca * dn + r * (o.kalk === undefined ? .8 : o.kalk)); z.surt = 2.4; z.p = 1 + Math.floor(rnd() * 40); z.don = rnd() * IKI; z.vdon = -D * ara(.5, 1.4); z.gir = .06; z.kon = 0; z.gec = (o.gec || 0) + i % 3 * .03; z.a = o.a || 1; if (k2) { z.c2 = k2.c; z.d2 = k2.d; } } }
  function coz(r, K1, k2, g, sn) { sn = sn || .85; isima(r * 1.7, K1, .32, .55, 0); sisler_(Math.round(7 * g * az) + 1, r, sn, K1, null, {}); sisler_(2, r, sn * .7, LILA, null, { hiz: .3, boy: .8, kalk: 1.6, a: .8 }); korlar(Math.round(9 * g * az), r, 3.6, .85, PEMBE, k2, { boy: .17, kalk: 1.2, yuksel: 1, dag: .10, r0: .4, surt: 2.2 }); korlar(Math.round(5 * g * az), r, 2, 1.05, k2, null, { boy: .20, kalk: 2.6, yuksel: 1, gec: .16, dag: .16, r0: .5, surt: 1.6 }); }
  /* malzemeler: patla({tur}) */
  const TUR = {
    yildiz: { renk: '#ffd23a', orta: PATLAMA, parca: YILDIZ, n: 8, boy: .17, g: 3 }, kaya: { renk: '#b79ad6', orta: PATLAMA, parca: KAYA, n: 9, boy: .2, g: 6, puf: 5 }, buz: { renk: '#8fd8ff', orta: SICRA, parca: KRISTAL, n: 10, boy: .13, oran: 2, g: 5, piril: 4 },
    su: { renk: '#3aa0ff', orta: SICRA, parca: DAMLA, n: 14, boy: .12, oran: 1.5, g: 7, akis: 1 }, lav: { renk: '#ff6a2a', orta: SICRA, parca: DAMLA, n: 13, boy: .14, oran: 1.5, g: 7, akis: 1, puf: 3 }, kar: { renk: '#eaf6ff', orta: SICRA, parca: TANE, n: 11, boy: .13, g: 4, puf: 5 },
    kum: { renk: '#f0d28a', orta: 0, parca: TANE, n: 12, boy: .09, g: 8, puf: 6 }, tas: { renk: '#a9a4c4', orta: PATLAMA, parca: KAYA, n: 9, boy: .2, g: 8, puf: 4 }, yun: { renk: '#fff4e6', orta: 0, parca: PUF, n: 9, boy: .2, g: 1, puf: 5 }, kor: { renk: '#ff8a2a', orta: PATLAMA, parca: ALEV, n: 9, boy: .12, oran: 1.5, g: 3, akis: 1, puf: 2 }, kagit: { renk: '#fff1d0', orta: PATLAMA, parca: KAGIT, n: 11, boy: .13, oran: 1.4, g: 2 },
    yaprak: { renk: '#7ccf5a', orta: SICRA, parca: YAPRAK, n: 11, boy: .13, oran: 2, g: 2 }, comlek: { renk: '#e08a4e', orta: PATLAMA, parca: KAYA, n: 10, boy: .19, g: 7, puf: 4 }, odun: { renk: '#c98a4a', orta: PATLAMA, parca: KAYA, n: 9, boy: .16, oran: 1.9, g: 7, puf: 4 }, para: { renk: '#ffcf33', orta: PATLAMA, parca: PARA, n: 9, boy: .2, g: 6, piril: 4 }, ates: { renk: '#ff7a24', orta: PATLAMA, parca: ALEV, n: 10, boy: .19, oran: 1.6, g: -1, akis: 1, puf: 3 },
    toz: { renk: '#e0a070', orta: 0, parca: KAYA, n: 5, boy: .1, g: 6, puf: 8 }, elmas: { renk: '#8fe8ff', orta: PATLAMA, parca: ELMAS, n: 8, boy: .19, g: 4, piril: 5 }, isik: { renk: '#fff0a0', orta: PATLAMA, parca: KOR, n: 11, boy: .34, g: 0 }, kalp: { renk: '#ff6fa8', orta: SICRA, parca: KALP, n: 8, boy: .18, g: 1.5 }
  };
  const E = window.EFEKT = {
    hazir: false, uzak: 12, turler: Object.keys(TUR),
    /* yere basma, iniş, fren: boyalı toz bulutçukları iki yana açılır (yon verilirse o yöne) */
    toz(v, o) { o = o || BOS; nerede(v); const r = o.boy || H * .06, h = o.hiz || 1, k = renk(o.renk, '#e9d6c4'), n = say(o, 8), A = yonA(o); if (A !== null) { for (let i = 0; i < n; i++) { const u = i / n, a = A + ara(-.45, .45), z = zerre(PUF, PUFLA, ara(.35, .6), r * (.55 - .3 * u) * ara(.8, 1.15), k, 0, 0, r * (.3 - u * .2), Math.cos(a) * r * (2 + 9 * u) * h, Math.sin(a) * r * (2 + 9 * u) * h); z.surt = 5; z.p = 1 + Math.floor(rnd() * 8); z.vdon = ara(-1.5, 1.5); } return; } for (let i = 0; i < n; i++) { const s = i % 2 ? 1 : -1, u = i / n, z = zerre(PUF, PUFLA, ara(.4, .65), r * (.6 - .34 * u) * ara(.85, 1.15), k, s * r * .2, r * .12, r * (.3 - u * .2), s * r * (1.6 + 7 * u) * ara(.85, 1.15) * h, r * ara(.5, 2.2) * (1 - u * .5) * h); z.surt = 5; z.p = 1 + Math.floor(rnd() * 8); z.vdon = -s * 1.2; } },
    /* toplama, değme, sürtme: altın ışık kıvılcımları + birkaç küçük yıldız */
    kivilcim(v, o) { o = o || BOS; nerede(v); const r = o.boy || H * .055, h = o.hiz || 1, k = o.renk === undefined ? KIV : renk(o.renk), n = say(o, 7), A = yonA(o); isima(r * 1.4, k, .2, .6, -r * .2); const y = n > 4 ? Math.round(n * .3) : 0; if (y) sac(YILDIZ, y, r, 6 * h, .45, k, { A, boy: .20, g: 5 }); korlar(n - y, r, 6.5 * h, .48, k, null, { A, boy: .40, g: 4, surt: 3.2, r0: .25 }); },
    altin(v, o) { o = o || BOS; nerede(v); const r = o.boy || .9, n = say(o, 16), A = yonA(o); isima(r * 1.3, KIV, .3, .7, 0); korlar(Math.ceil(n * .6), r, 7.5, .7, KIV, null, { A: A === null ? PI / 2 : A, yay: 2.2, boy: .21, g: 13, surt: 1.2, akis: 1, dag: .05 }); korlar(Math.floor(n * .4), r, 4, 1, KREM, KIV, { A: A === null ? PI / 2 : A, yay: 2.6, boy: .28, g: 4, surt: 2.2, dag: .10 }); },
    kazi(v, o) { o = o || BOS; nerede(v); const r = o.boy || .7, A = yonA(o), a = A === null ? PI / 2 : A, n = say(o, 6); sac(KAYA, n, r, 6, .6, TALAS, { A: a, yay: 1.8, boy: .10, oran: 2.2, g: 13, surt: 1.6, r0: .15 }); korlar(n + 3, r, 6, .55, KIV, null, { A: a, yay: 2.4, boy: .20, g: 7, surt: 2 }); isima(r, KIV, .25, .7, 0); },
    /* ışık taneleri hedefe akar */
    topla(v, hedef, o) { if (!hedef) return; o = o || BOS; nerede(v); const n = say(o, 8), b = o.boy || .16, k = o.renk ? renk(o.renk) : KIV; for (let i = 0; i < n; i++) { const a = rnd() * IKI, z = zerre(KOR, AK, (o.sure || .8) * ara(.85, 1.15), b * ara(.8, 1.4), k, Math.cos(a) * b * 2, Math.sin(a) * b * 2, 0, Math.cos(a) * ara(.4, 1.3), Math.sin(a) * ara(.4, 1.3) + .5); z.x0 = z.x; z.y0 = z.y; z.z0 = z.z; z.hd = hedef; z.kat = 1; z.kon = 0; z.p = .9; z.faz = rnd() * 6; z.gec = i * .035; z.cik = .15; } },
    /* altın çizgi: çizim kaleminin ucu, HER KARE çağır (EFEKT.izBitir(id) ile biter) */
    altinIz(id, v, o) { o = o || BOS; const b = o.boy || .10; IZO.renk = o.renk || '#ffd65a'; IZO.boy = b; IZO.tur = 'isik'; IZO.piril = 0; IZO.sure = o.sure || .9; E.iz(id, v, IZO); if (rnd() < 36 * ZAMAN.dt) { nerede(v); korlar(1, b * 6, 1.6, .6, KIV, null, { boy: .22, g: 2, r0: .05 }); } },
    /* süzülen tüyler (Anka, kanat) · saçılan ışık yıldızları */
    tuy(v, o) { o = o || BOS; nerede(v); const r = o.boy || 1, n = say(o, 8); for (let i = 0; i < n; i++) { const a = i / n * IKI + ara(-.3, .3), h = r * ara(1.5, 4), z = zerre(YAPRAK, SUZUL, ara(1.2, 1.9), r * ara(.09, .14), o.renk ? renk(o.renk) : SENLIK[i % 6], 0, 0, 0, Math.cos(a) * h, Math.sin(a) * h + r * 1.6); z.oran = 2.8; z.surt = 2.6; z.g = r * 1.6; z.faz = rnd() * 6; z.don = rnd() * IKI; z.vdon = ara(-2, 2); z.kat = 1; z.kon *= .5; } korlar(n, r, 3, .9, KREM, o.renk ? renk(o.renk) : KIV, { boy: .16, yuksel: 1, dag: .15 }); },
    yildiz(v, o) { o = o || BOS; nerede(v); const r = o.boy || 1, n = say(o, 12), k = o.renk ? renk(o.renk) : KREM; isima(r * 1.2, k, .3, .6, 0); korlar(n, r, 4.5, .9, k, null, { boy: .30, surt: 2.8, dag: .08 }); sac(YILDIZ, Math.ceil(n / 4), r, 4.5, .7, KIV, { boy: .15, g: 1.5 }); },
    /* sis tülü: v çevresinde o.alan:[en,boy] (ekranda) kadar yere yayılan ince sis; o.yon: akış yönü */
    sisTul(v, o) { o = o || BOS; nerede(v); const en = o.alan ? o.alan[0] : 4, by = o.alan ? o.alan[1] : 1.2, n = say(o, 7), A = yonA(o), k = o.renk ? renk(o.renk) : MOR; for (let i = 0; i < n; i++) { const z = zerre(SIS, SISLE, (o.sure || 2.6) * ara(.85, 1.15), by * ara(.7, 1.1), i % 3 ? k : LILA, ((i + .5) / n - .5) * en, ara(-.3, .3) * by, 0, A === null ? ara(-.3, .3) : Math.cos(A) * ara(.6, 1.2), A === null ? ara(0, .3) : Math.sin(A) * ara(.6, 1.2)); z.surt = .3; z.gir = .35; z.p = 1 + Math.floor(rnd() * 40); z.don = rnd() * IKI; z.vdon = ara(-.4, .4); z.kon = 0; z.a = .7; z.gec = i * .04; } },
    /* ----- Unutma Sisi ----- */
    sis(v, o) { o = o || BOS; nerede(v); const r = o.boy || 1; sisler_(say(o, 5), r, o.sure || 2.2, o.renk ? renk(o.renk) : MOR, null, { hiz: .5, don: .5, kalk: .25, boy: .85 }); korlar(4, r, 1, (o.sure || 2.2) * .6, PEMBE, null, { boy: .12, yuksel: 1, dag: .5, r0: .7, kalk: .4 }); },
    sisCoz(v, o) { o = o || BOS; nerede(v); coz(o.boy || 1, o.renk ? renk(o.renk) : MOR, KIV, o.boy > 2 ? 1.6 : 1, o.sure || (o.boy > 1.4 ? .85 : .55)); },
    sisSar(id, v, r, guc) { let s = sisler.get(id); if (!s) { s = { id, g: 0, f: rnd() * 6 }; sisler.set(id, s); } s.x = v.x; s.y = v.y; s.z = v.z; s.r = r || 1; const h = guc === undefined ? 1 : guc; s.g += (h - s.g) * .12; s.t = T; },
    /* kırılma, çarpma: o.tur = yildiz kaya buz su lav kar toz elmas isik kalp */
    patla(v, o) {
      o = o || BOS; nerede(v); const S = TUR[o.tur] || TUR.yildiz, r = o.boy || H * .095, h = o.hiz || 1, k = renk(o.renk, S.renk), A = yonA(o); if (S === TUR.su) return suTaci(v, r, o); const kb = kalabalik(r); if (kb < 2) isima(r * 1.9, k, .26, .75, -r * .5);
      if (S.orta) { const z = zerre(S.orta, BUYUR, .34, kb > 1 ? r * .6 : r, k, 0, 0, -r * .15); z.don = rnd() * IKI; z.p = S.orta === SICRA ? Math.floor(rnd() * 20) : 0; }
      if (!kb) halkaZ(r * 1.45, k, .36, .055, -r * .2); if (S.puf && kb < 2) puflar(Math.ceil(S.puf * az), r, S === TUR.lav || S === TUR.ates || S === TUR.kor ? renk('#8a4a78') : k, { hiz: 4.5 * h, boy: .4, omur: .6, gec: .03 });
      sac(CIZGI, Math.ceil(7 * az), r, 8 * h, .24, KREM, { A, boy: .055, oran: 5, akis: 1, r0: .55, surt: 6 }); sac(S.parca, say(o, S.n), r, 7.5 * h, .68 * (o.omur || 1), k, { A, boy: S.boy, oran: S.oran, g: S.g, akis: S.akis, surt: 2.4, r0: S.akis ? .6 : .3 }); if (S.piril) sac(PIRIL, S.piril, r, 4 * h, .4, BEYAZ, { boy: .2, gec: .1 });
    },
    /* açılan fırça halkası. o.yatik: yerde yatar (kameraya göre basılır) · o.kalin: .02-.2 · o.sure · o.yumusak: çizgisiz ışık halkası */
    halka(v, o) { o = o || BOS; nerede(v); const r = o.boy || H * .12, z = halkaZ(r, renk(o.renk, '#ffe58a'), (o.sure || .45) / (o.hiz || 1), o.kalin || .045, 0); z.kon *= .6; if (o.yatik) z.oran = Math.max(.24, Math.abs(Bz.y)); if (o.gec) z.gec = o.gec; if (o.yumusak) { z.kon = 0; z.a = .7; } },
    /* peşinden gelen ışık şeridi: her kare iz('ad', konum, {renk, boy: yarı genişlik, sure, tur:'isik'|'alev'|'gokkusagi', piril:1}) */
    iz(id, v, o) {
      o = o || BOS; nerede(v); let I = izBul(id); if (!I) { I = izBul(null); if (!I) return; I.id = id; I.n = 0; I.yol = 0; I.serp = 0; } I.son = T; I.boy = o.boy || H * .016; I.sure = o.sure || .5; I.tur = o.tur === 'gokkusagi' ? 2 : o.tur === 'alev' ? 1 : 0; I.r = renk(o.renk, '#ffd23a').c;
      if (I.n > 1) { const dx = P.x - I.x[1], dy = P.y - I.y[1], dz = P.z - I.z[1], l = Math.sqrt(dx * dx + dy * dy + dz * dz); if (l > H * .5) I.n = 0; else if (l < I.boy * .7 || T - I.t[1] < I.sure / (IZ_P - 4) + .0168) { I.x[0] = P.x; I.y[0] = P.y; I.z[0] = P.z; I.t[0] = T; I.l[0] = I.l[1] + l; return; } }
      for (let i = Math.min(I.n, IZ_P - 1); i > 0; i--) { I.x[i] = I.x[i - 1]; I.y[i] = I.y[i - 1]; I.z[i] = I.z[i - 1]; I.t[i] = I.t[i - 1]; I.l[i] = I.l[i - 1]; } I.x[0] = P.x; I.y[0] = P.y; I.z[0] = P.z; I.t[0] = T; if (I.n < IZ_P) I.n++;
      if (o.piril && T - I.serp > .07 / o.piril) { I.serp = T; const s = I.boy, z = zerre(rnd() < .5 ? PIRIL : YILDIZ, SERBEST, ara(.4, .7), s * ara(.35, .7), rnd() < .5 ? BEYAZ : renk(o.renk, '#ffd23a'), ara(-s, s), ara(-s, s), s * .5, ara(-s, s), ara(-s, s)); z.vdon = 3; z.kat = 1; z.faz = rnd() * 6; }
    },
    izBitir(id) { const I = izBul(id); if (I) { I.id = {}; I.son = -9; } },
    /* kar: bir noktadan savrulan kar (alan verilirse {alan:[en,boy]} o kadar yere süzülerek yağar) */
    kar(v, o) {
      o = o || BOS; nerede(v); const h = o.hiz || 1, k = renk(o.renk, '#f4fbff'); if (!o.alan) { const r = o.boy || H * .07; puflar(Math.ceil(4 * az), r, k, { A: yonA(o), hiz: 4 * h, boy: .42, kalk: 1 }); return sac(TANE, say(o, 9), r, 6 * h, .8, k, { A: yonA(o), boy: .17, g: 3, surt: 3.5 }); }
      const n = say(o, 20), b = o.boy || H * .011; for (let i = 0; i < n; i++) { const z = zerre(TANE, SUZUL, ara(1.6, 2.6), b * ara(.6, 1.5), k, ara(-.5, .5) * o.alan[0], ara(-.5, .5) * o.alan[1], 0, 0, -H * .1 * h * ara(.7, 1.3)); z.p = rnd() < .35 ? 0 : 1 + Math.floor(rnd() * 8); if (!z.p) z.boy *= 1.7; z.vdon = ara(-1, 1); z.faz = rnd() * 6; z.gir = .3; z.kat = 1; }
    },
    /* arkadan vuran, dönen boyalı ışık demeti (kazanma, keşif). Nesnenin ARKASINA konur */
    isin(v, o) { o = o || BOS; nerede(v); const r = o.boy || H * .26, k = renk(o.renk, '#ffe27a'), sn = o.sure || 1.4, z = zerre(ISIN, SABIT, sn, r, k, 0, 0, -r * .3); z.vdon = .55 * (o.hiz || 1); z.gir = .18; z.cik = .4; z.a = .9; const y = isima(r * .75, k, sn, .75, -r * .3); y.cik = .5; y.gir = .18; },
    /* şimşek: v → hedef, .28 sn */
    simsek(v, hedef, o) { o = o || BOS; nerede(hedef); const hx = P.x, hy = P.y, hz = P.z; nerede(v); const dx = hx - P.x, dy = hy - P.y, dz = hz - P.z, a = dx * Rx.x + dy * Rx.y + dz * Rx.z, b = dx * Uy.x + dy * Uy.y + dz * Uy.z, l = Math.sqrt(a * a + b * b) || .1, k = renk(o.renk, '#ffe95a'), w = o.boy || Math.min(l * .16, H * .06); for (let i = 0; i < 2; i++) { const z = zerre(SIMSEK, SABIT, i ? .2 : .16, w, k, a / 2, b / 2, w * .3); z.oran = l / 2 / w; z.don = Math.atan2(-a, b) + PI; z.p = Math.floor(rnd() * 30); z.gir = .02; z.gec = i * .12; z.kat = 1; z.kon = w * .1; } P.x = hx; P.y = hy; P.z = hz; isima(w * 3, k, .3, .9); },
    /* yumuşak ışıma lekesi (o.sure) */
    isima(v, o) { o = o || BOS; nerede(v); const z = isima(o.boy || H * .1, renk(o.renk, '#ffe58a'), o.sure || .4, o.guc || .9, 0); z.gir = Math.min(.1, z.omur * .3); },
    kalp(v, o) { o = o || BOS; nerede(v); const n = say(o, 3), b = o.boy || H * .022, k = renk(o.renk, '#ff6fa8'); for (let i = 0; i < n; i++) { const z = zerre(KALP, YUKSEL, ara(.8, 1.1), b * ara(.75, 1.2), k, (i - (n - 1) / 2) * b * 1.7 + ara(-.4, .4) * b, 0, b, 0, b * ara(4, 6)); z.surt = 1; z.gec = i * .11; z.faz = rnd() * 6; z.kat = 1; z.gir = .14; } },
    /* kâğıt şenliği: v'den yukarı fışkırır; v yoksa ekranın üstünden yağar */
    konfeti(v, o) {
      o = o || BOS; nerede(v); const n = say(o, 44), en = H * (kamera && kamera.aspect || 1.33), b = o.boy || H * .011; for (let i = 0; i < n; i++) { const a = PI / 2 + ara(-1.25, 1.25), h = H * ara(.7, 2.1) * (o.hiz || 1), k = SENLIK[i % 6], z = v ? zerre(KAGIT, SUZUL, ara(1.4, 2), b, k, 0, 0, H * .02, Math.cos(a) * h, Math.sin(a) * h) : zerre(KAGIT, SUZUL, ara(2, 2.8), b, k, ara(-.5, .5) * en, H * ara(.5, .75), 0, 0, -H * .1); z.surt = 2.6; z.g = H * .42; const s = rnd(); z.p = s < .3 ? 3 : s < .5 ? 1.5 : 0; z.oran = s < .3 ? 2.6 : s < .5 ? 1 : 1.4; z.faz = ara(.5, 6); z.vdon = ara(-3, 3); z.kat = 2; z.kon *= .7; }
    },
    gokkusagi(v, o) { o = o || BOS; nerede(v); const r = o.boy || H * .5, z = zerre(GOKKUSAGI, BUYUR, o.sure || .8, r, BEYAZ, 0, 0, -r * .1); z.r0 = r * .1; z.p = r * .032; z.kon = H * .003; },
    /* gökyüzünden geçen kayan yıldız: o.yon ekranda yön */
    kayan(v, o) { o = o || BOS; nerede(v); const b = o.boy || H * .022, y = o.yon || YONK, l = Math.hypot(y[0], y[1]) || 1, h = H * .9 * (o.hiz || 1), k = renk(o.renk, '#ffe58a'), sx = y[0] / l * h, sy = y[1] / l * h, a = zerre(CIZGI, SERBEST, .7, b * .55, k, -sx * .1, -sy * .1, 0, sx, sy), s = zerre(YILDIZ, SERBEST, .7, b, k, 0, 0, b, sx, sy); a.oran = 9; a.don = Math.atan2(-sx, sy); a.kon = 0; a.a = .85; s.vdon = 7; s.kat = 1; s.gec = a.gec = o.gec || 0; },
    /* Büyük an. Aynı anda tek büyük efekt: biri sürerken false döner. adlar: zafer kesif carpma buz kar simsek kalp elmas yildizYagmuru gunes lav */
    buyuk(ad, v, o) {
      if (T < kilit) return false; const f = BUYUK[ad]; if (!f) { if (window.MV && MV.hata) MV.hata('efekt', 'bilinmeyen büyük efekt: ' + ad); return false; } o = o || BOS; nerede(v); const r = o.boy || H * .2, V = P1; V[0] = P.x; V[1] = P.y; V[2] = P.z; kilit = T + f(V, r, o); return true;
    },
    /* ----- RPG ----- */
    /* vuruş: yıldız patlaması + hız çizgileri + saçılan parçalar. o:{renk, agir, yon (radyan), boy, parca:'yaprak'|'kaya'|…} */
    vurus(v, o) {
      o = o || BOS; nerede(v); const ag_ = !!o.agir, r = o.boy || (ag_ ? .98 : .72), k = renk(o.renk, '#ffd23a'), A = yonA(o), kb = kalabalik(r), yal = ag_ && !kb; if (kb < 2) isima(r * 1.7, k, .16, .7, 0);   // üst üste binen vuruşlar: ilki tam, ötekiler küçük yıldız
      let z = zerre(PATLAMA, BUYUR, yal ? .28 : .20, r * (kb > 1 ? .55 : kb ? .8 : 1), k); z.don = rnd() * IKI; z.kat = 1; if (yal) { halkaZ(r * 1.55, KREM, .26, .055, 0); puflar(5, r * .9, KREM, { hiz: 5, boy: .34, omur: .42, gec: .04 }); }
      sac(CIZGI, kb > 1 ? 3 : yal ? 9 : 6, r, 10, .20, KREM, { A, yay: 2.6, boy: .06, oran: 5.5, akis: 1, r0: .7, surt: 7 }); const S = o.parca && TUR[o.parca]; sac(YILDIZ, kb > 1 ? 2 : yal ? 5 : 3, r, 7, .42, k, { A, yay: 2.2, boy: .19, g: 9, r0: .5 }); if (S) sac(S.parca, yal ? 7 : 4, r, 7.5, .6, renk(o.parcaRenk, S.renk), { A, yay: 2.4, boy: S.boy * 1.1, oran: S.oran, g: 11, akis: S.akis, r0: .5 }); else sac(TANE, yal ? 7 : 4, r, 8, .38, k, { A, yay: 2.4, boy: .09, g: 9, r0: .5 });
    },
    /* seken vuruş ("tınk"): soğuk beyaz yıldız + kıvılcım */
    tink(v, o) { o = o || BOS; nerede(v); const r = o.boy || .6, k = renk(o.renk, '#bfe9ff'); isima(r * 1.4, k, .14, .8, 0); const z = zerre(PIRIL, SERBEST, .22, r, BEYAZ); z.kat = 1; z.gir = .04; z.d = k.c; sac(CIZGI, 7, r, 9, .22, k, { A: yonA(o), yay: 2.4, boy: .06, oran: 4.5, akis: 1, r0: .5, surt: 6 }); },
    /* sisi dağılan yaramaz: mor sis + altına dönen tozlar. Sis renginde olmayan 'renk' verilirse (ör. mantar tozu) bulut o renktedir */
    puf(v, o) { o = o || BOS; nerede(v); const k = o.renk ? renk(o.renk) : MOR; coz((o.boy || 1) * (o.boy > 2 ? 1 : .7), k.c[2] > .9 ? MOR : k, KIV, 1, .62); },
    yaprak(v, o) { o = o || BOS; nerede(v); const r = o.boy || .9, n = say(o, 9), K = o.renk ? renk(o.renk) : YESIL, A = yonA(o); for (let i = 0; i < n; i++) { const a = A === null ? rnd() * IKI : A + ara(-.9, .9), h = r * ara(3, 7), z = zerre(YAPRAK, SUZUL, ara(.8, 1.3), r * ara(.11, .17), Array.isArray(K) ? K[i % K.length] : K, 0, 0, 0, Math.cos(a) * h, Math.sin(a) * h + r * 2); z.oran = 1.9; z.surt = 3.6; z.g = r * 2.6; z.faz = rnd() * 6; z.don = rnd() * IKI; z.vdon = ara(-5, 5); z.kat = 1; } },
    para(v, n, o) { o = o || BOS; nerede(v); n = Math.min(14, n || 5); for (let i = 0; i < n; i++) { const z = zerre(PARA, SERBEST, ara(.7, .95), (o.boy || .17) * ara(.85, 1.15), ALTIN, 0, 0, 0, ara(-2.6, 2.6), ara(4.5, 7.5)); z.g = 15; z.faz = rnd() * 6; z.gec = i * .02; z.kat = 1; z.gir = .1; } sac(PIRIL, 4, .7, 5, .5, KREM, { boy: .22 }); },
    /* büyü patlamaları. ad: ates buz simsek ruzgar isik */
    buyu(ad, v, o) {
      o = o || BOS; nerede(v); const r = o.boy || 1.3, h = o.sure || 1;
      if (ad === 'ates') { E.patla(v, ops(r, o.renk, 'ates', 9)); nerede(v); for (let i = 0; i < 9; i++) { const u = i / 8 - .5, z = zerre(ALEV, YUKSEL, ara(.45, .75) * h, r * ara(.22, .36) * (1.2 - Math.abs(u)), renk('#ff7a24'), u * r * 1.9 + ara(-.1, .1), r * (.1 - Math.abs(u) * .9 + ara(-.18, .18)), 0, 0, r * ara(1.2, 2.4)); z.oran = 1.7; z.p = rnd() * 6; z.kat = 1; z.gec = rnd() * .1; z.surt = 1.5; z.gir = .1; z.cik = .6; } }
      else if (ad === 'buz') { E.patla(v, ops(r, o.renk, 'buz', 12)); nerede(v); for (let i = 0; i < 9; i++) { const a = PI * (.08 + .84 * i / 8), z = zerre(KRISTAL, SABIT, ara(.55, .75) * h, r * ara(.13, .19), renk('#8fd8ff'), Math.cos(a) * r * .75, Math.sin(a) * r * .55, 0); z.oran = 3; z.don = a - PI / 2; z.kat = 1; z.gir = .12; z.gec = i % 3 * .03; } sac(TANE, 7, r, 4, .8, renk('#f4fbff'), { boy: .08, g: 2, gec: .1 }); }
      else if (ad === 'simsek') { const x = P.x + Uy.x * 5, y = P.y + Uy.y * 5, zz = P.z + Uy.z * 5; P1[0] = P.x; P1[1] = P.y; P1[2] = P.z; P2[0] = x + Rx.x * .8; P2[1] = y; P2[2] = zz; E.simsek(P2, P1, { boy: r * .36, renk: o.renk }); E.patla(P1, ops(r * .8, o.renk || '#ffe95a', 'isik')); }
      else if (ad === 'ruzgar') { const k = renk(o.renk, '#a9f0dc'), q = Math.max(.35, Math.abs(Bz.y)); for (let i = 0; i < 3; i++) { const z = zerre(GIRDAP, BUYUR, (.5 + i * .08) * h, r * (1.25 - i * .22), k, 0, i * r * .34, 0); z.r0 = z.boy * .35; z.oran = q; z.p = i * .4; z.faz = 1.6; z.gec = i * .04; z.kat = i ? 1 : 0; z.kon = 0; } puflar(5, r, BEYAZ, { hiz: 5, boy: .26, omur: .45 }); E.yaprak(v, ops(r, undefined, '', 6)); }
      else { const k = renk(o.renk, '#ffe58a'); E.isin(v, { boy: r * 1.5, renk: o.renk, sure: .8 * h }); E.halka(v, ops(r * 1.35, o.renk || '#ffe58a')); nerede(v); sac(PIRIL, 10, r, 6, .75, KREM, { boy: .24 }); sac(YILDIZ, 5, r, 5, .7, k, { boy: .16 }); }
    },
    /* uçan büyü/mermi izi: her kare. ad: ates buz simsek ruzgar isik */
    buyuIz(id, v, ad, o) { const S = BIZ[ad] || BIZ.isik; o = o || BOS; const b = o.boy || .3; IZO.renk = o.renk || S.renk; IZO.boy = b; IZO.tur = S.tur; IZO.piril = 0; IZO.sure = .32; E.iz(id, v, IZO); if (rnd() < 24 * ZAMAN.dt) { nerede(v); const z = zerre(S.p, YUKSEL, ara(.3, .5), b * ara(.35, .6), S.p === PIRIL ? KREM : renk(S.renk), ara(-b, b), ara(-b, b), 0, ara(-1, 1), ara(0, 1)); z.oran = S.oran || 1; z.kat = 1; z.vdon = S.p === ALEV ? 0 : 4; } },
    /* nadir ganimet ışığı. o:{sure (yoksa bitir()'e dek), boy:yükseklik, en, piril} → {x,y,z, bitir()} */
    isikSut(v, r, o) { o = o || BOS; nerede(v); const s = { x: P.x, y: P.y, z: P.z, r: renk(r, '#ffd23a'), t: 0, son: -1, sure: o.sure || 0, boy: o.boy || 3.4, en: o.en || .55, pr: o.piril === undefined ? 1 : o.piril, sp: 0, bitir() { if (this.son < 0) this.son = 0; } }; if (sutunlar.length >= 14) sutunlar.shift(); sutunlar.push(s); return s; },
    /* kılıç izi: savurma boyunca HER kare uç ve dip dünya konumu. Bırakınca kendi söner. o:{sure} */
    kilicIzi(id, uc, dip, r, o) { let I = klBul(id); if (!I) { I = klBul(null); if (!I) return; I.id = id; I.n = 0; I.sv = 0; I.faz = rnd() * 50; } if (T - I.son > .07) I.n = 0; I.r = renk(r, '#ffd98a').c; I.sure = o && o.sure || KU; if (I.n && I.v[6] === T) I.v.copyWithin(0, 7), I.n--; klEkle(I, uc.x, uc.y, uc.z, dip.x, dip.y, dip.z, T); },
    /* tek çağrıda kusursuz hilal. v = Feza'nın gövdesi (y≈.8). o:{yon, r:1.8, aci:2.4, sure:.13, renk, ters:1|-1, egim:0, ic:.35} */
    savur(v, o) { o = o || BOS; nerede(v); const I = klBul(null); if (!I) return; const r = o.r || 1.8; I.id = svId = svId % 1000 + 1; I.n = 0; I.faz = rnd() * 50; I.son = T; I.sure = o.iz || .27; I.r = renk(o.renk, '#ffd98a').c; I.svT = 0; I.sv = { x: P.x, y: P.y, z: P.z, yon: o.yon || 0, r, ic: r * (o.ic || .35), aci: o.aci || 2.4, sure: o.sure || .13, ters: o.ters || 1, egim: o.egim || 0 }; },
    /* yere yapışık gölge: her kare çağır (bırakınca kaybolur) ya da {kal:1} ile bir kez. o:{y: yerden yükseklik, en: genişlik katı, yon, guc} */
    golge(id, x, z, r, o) { let g = golgeler.get(id); if (x === null || x === undefined) { golgeler.delete(id); return; } if (!g) { g = { id, ex: NaN, ez: NaN, y: 0, gx: 0, gz: 0 }; golgeler.set(id, g); } g.x = x; g.z = z; g.r = r || .5; g.t = T; o = o || BOS; g.h = o.y || 0; g.en = o.en || 1.1; g.yon = o.yon || 0; g.guc = o.guc === undefined ? 1 : o.guc; g.kal = !!o.kal; },
    /* baş üstünde dönen yıldızlar: her kare, v = baş üstü */
    sersem(id, v, r) { let s = sersemler.get(id); if (!s) { s = { id }; sersemler.set(id, s); } s.x = v.x; s.y = v.y; s.z = v.z; s.r = r || .42; s.t = T; },
    /* seviye atlama: v = ayak ucu */
    seviye(v, o) { o = o || BOS; nerede(v); const x = P.x, y = P.y, z = P.z; E.isikSut(v, o.renk || '#ffd23a', { sure: 1.1, boy: 5, en: .95 }); P1[0] = x; P1[1] = y + .06; P1[2] = z; const q = ops(2.2, o.renk || '#ffd23a'); q.yatik = 1; q.sure = .6; E.halka(P1, q); q.gec = .18; q.boy = 1.5; q.renk = '#fff3c4'; E.halka(P1, q); q.yatik = 0; nerede(v); for (let i = 0; i < 14; i++) { const a = i / 14 * IKI, k = zerre(i % 3 ? YILDIZ : PIRIL, YUKSEL, ara(.8, 1.2), ara(.12, .2), i % 3 ? ALTIN : BEYAZ, Math.cos(a) * 1.1, Math.sin(a) * .5 + .2, 0, 0, ara(2, 4.2)); k.surt = .8; k.gec = rnd() * .35; k.vdon = ara(-4, 4); k.faz = rnd() * 6; k.kat = 1; } },
    /* iyileşme: kalpler + yumuşak pembe ışık */
    iyiles(v) { nerede(v); isima(1.3, renk('#ff9cc4'), .6, .7, 0); for (let i = 0; i < 7; i++) { const z = zerre(KALP, YUKSEL, ara(.7, 1.05), ara(.11, .19), renk('#ff6fa8'), ara(-.7, .7), ara(-.5, .3), 0, 0, ara(1.4, 2.6)); z.surt = .8; z.gec = i * .06; z.faz = rnd() * 6; z.kat = 1; z.gir = .14; } sac(PIRIL, 4, .8, 3, .6, BEYAZ, { boy: .15 }); },
    /* bölüm havası; null kapatır. o:{renk, yogun:1, ruzgar:-1..1} */
    hava(ad, o) { o = o || BOS; const S = ad ? HAVA[ad] : null; if (ad && !S && window.MV && MV.hata) MV.hata('efekt', 'bilinmeyen hava: ' + ad); hv.S = S || null; hv.b = 0; hv.y = o.yogun || 1; hv.ru = o.ruzgar === undefined ? -.5 : o.ruzgar; hv.k = o.renk ? renk(o.renk) : null; if (S) for (let i = Math.round(S.n * hv.y * az); i > 0; i--) havaTek(rnd()); },
    get mesgul() { return T < kilit; },
    temizle() { for (let i = 0; i < sayi; i++) { bos.push(canli[i]); canli[i] = null; } sayi = 0; sutunlar.length = 0; golgeler.clear(); sersemler.clear(); sisler.clear(); hv.S = null; for (const I of kliz) { I.id = null; I.n = 0; I.sv = 0; } for (const I of izler) { I.id = null; I.n = 0; } kilit = 0; },
    bilgi() { return { parca: sayi, iz: izler.filter(i => i.id !== null).length }; },
    kur(s, k) { sahne = s; kamera = k; if (!ag) agKur(); sahne.add(glAg, izAg, ag); az = window.MV && !MV.pc ? .75 : 1; E.hazir = true; },
    guncelle: ilerlet, yaz() { if (!ag) return; if (kamera) nerede(P); fezaYeri(); yaz(); izYaz(); golgeYaz(); }
  };
  const TALAS = ['#e6b878', '#c98f52', '#f4d6a0'].map(h => renk(h)), YESIL = ['#8fdc5e', '#5fbf5a', '#c6e05a', '#f0b84a'].map(h => renk(h)), P2 = [0, 0, 0], IZO = { renk: null, boy: .2, tur: 'isik', piril: 0, sure: .3 }; let svId = 0;
  const BIZ = { ates: { renk: '#ff8a2a', tur: 'alev', p: ALEV, oran: 1.6 }, buz: { renk: '#8fd8ff', tur: 'isik', p: TANE }, simsek: { renk: '#ffe95a', tur: 'isik', p: PIRIL }, ruzgar: { renk: '#a9f0dc', tur: 'isik', p: YAPRAK, oran: 1.8 }, isik: { renk: '#ffe58a', tur: 'isik', p: PIRIL } };
  /* hava: n = ekranda aynı anda kaç parça, sn = ömür */
  const hv = { S: null, b: 0, y: 1, ru: -.5, k: null }, HAVA = {
    yaprak: { n: 13, sn: 5, f(z, h) { z.tip = YAPRAK; z.boy = ara(.07, .12); z.oran = 1.9; const k = hv.k || YESIL[Math.floor(rnd() * 4)]; z.c = k.c; z.d = k.d; z.vx = h * ara(.7, 1.6); z.vy = -ara(.35, .8); z.vdon = ara(-1.6, 1.6); z.don = rnd() * 6; } },
    kabarcik: { n: 14, sn: 5, f(z, h) { z.tip = KABARCIK; z.boy = ara(.07, .22); const k = hv.k || renk('#dff6ff'); z.c = k.c; z.d = renk('#ffb8e6').c; z.vx = h * .3; z.vy = ara(.3, .7); } },
    toz: { n: 26, sn: 5, f(z, h) { z.tip = ISIMA; z.boy = ara(.05, .13); const k = hv.k || renk('#ffe9a8'); z.c = k.c; z.d = k.d; z.vx = h * ara(.1, .4); z.vy = ara(-.05, .25); z.a = ara(.5, 1); } },
    kar: { n: 42, sn: 4.5, f(z, h) { z.tip = TANE; const b = rnd(); z.boy = b < .2 ? ara(.09, .13) : ara(.035, .07); z.p = b < .2 ? 0 : 1; const k = hv.k || renk('#f4fbff'); z.c = k.c; z.d = k.d; z.vx = h * ara(.4, 1); z.vy = -ara(.7, 1.4); z.vdon = ara(-1, 1); } },
    kor: { n: 28, sn: 3.6, f(z, h) { z.tip = rnd() < .4 ? ALEV : ISIMA; z.boy = z.tip === ALEV ? ara(.035, .06) : ara(.09, .16); z.oran = z.tip === ALEV ? 1.5 : 1; const k = hv.k || renk(rnd() < .5 ? '#ff7a24' : '#ffb52e'); z.c = k.c; z.d = k.d; z.vx = h * ara(.2, .7); z.vy = ara(.6, 1.6); z.p = rnd() * 6; } },
    sis: { n: 9, sn: 6, f(z, h) { z.tip = SIS; z.boy = ara(.7, 1.5); const k = hv.k || MOR; z.c = k.c; z.d = k.d; z.vx = h * ara(.15, .45); z.vy = ara(-.03, .08); z.vdon = ara(-.12, .12); z.a = .42; z.p = 1 + Math.floor(rnd() * 40); z.uz = 1; } },
    isilti: { n: 24, sn: 4.5, f(z, h) { z.tip = KOR; z.boy = ara(.05, .12); const k = hv.k || KIV; z.c = k.c; z.d = k.d; z.vx = h * ara(.1, .4); z.vy = ara(.05, .4); z.p = .8; } },
    yildiz: { n: 22, sn: 5, f(z, h) { z.tip = KOR; z.boy = ara(.06, .16); const k = hv.k || (rnd() < .5 ? KREM : LILA); z.c = k.c; z.d = k.d; z.vx = h * .15; z.vy = -ara(.05, .3); z.p = 1; } },
    tuy: { n: 11, sn: 6, f(z, h) { z.tip = YAPRAK; z.boy = ara(.06, .10); z.oran = 2.6; const k = hv.k || BEYAZ; z.c = k.c; z.d = hv.k ? k.d : LILA.c; z.vx = h * ara(.3, .8); z.vy = -ara(.2, .5); z.vdon = ara(-.9, .9); z.don = rnd() * 6; } },
    sayfa: { n: 10, sn: 6, f(z, h) { z.tip = KAGIT; z.boy = ara(.09, .14); z.oran = 1.35; const k = hv.k || KREM; z.c = k.c; z.d = hex(0xe8c890); z.vx = h * ara(.4, .9); z.vy = -ara(.15, .5); z.vdon = ara(-1, 1); } },
    ot: { n: 20, sn: 4, f(z, h) { z.tip = rnd() < .5 ? KOR : CIZGI; z.boy = z.tip === KOR ? ara(.05, .09) : ara(.018, .028); z.oran = z.tip === KOR ? 1 : 5; const k = hv.k || KIV; z.c = k.c; z.d = k.d; z.vx = h * ara(1.6, 3); z.vy = ara(-.1, .3); z.don = z.tip === KOR ? 0 : PI / 2; z.p = .6; } },
    konfeti: { n: 34, sn: 4.5, f(z, h) { z.tip = KAGIT; z.boy = ara(.06, .10); z.oran = 1.4; const k = hv.k || SENLIK[Math.floor(rnd() * 6)]; z.c = k.c; z.d = k.d; z.vx = h * .3; z.vy = -ara(.6, 1.2); z.vdon = ara(-3, 3); } }
  };
  function havaTek(u) { // görünen yerin üstünde, yerden .5-3 u yüksekte bir parça; u: ömrün neresinden başlar
    if (!kamera || !hv.S || bos.length < 140) return; const S = hv.S, e = kamera.matrixWorld.elements, t = Math.max(1, e[13] / Math.max(.15, e[9])); P.x = e[12] - e[8] * t; P.y = 0; P.z = e[14] - e[10] * t; const b = 2 * t * Math.tan(kamera.fov * PI / 360), en = b * kamera.aspect, dx = ara(-.6, .6) * en, dy = ara(-.55, .6) * b, z = zerre(TANE, SUZUL, S.sn * ara(.8, 1.2), .1, BEYAZ, dx, dy, 0); const ist = zemin(z.x, z.z, 0) + ara(.6, 3), it = Math.min(t * .5, Math.max(0, (ist - z.y) / Math.max(.2, Bz.y))); z.x += Bz.x * it; z.y += Bz.y * it; z.z += Bz.z * it;
    S.f(z, hv.ru * 1.2); z.kon = Math.min(z.boy * .16, .02); z.faz = rnd() * 6 + .5; z.gir = .5; z.cik = .25; z.kat = 0; z.t = u * z.omur * .7;
  }
  function fezaYeri() { const O = window.OYUNCU; FZ.x = 9; if (!O || !kamera || !(O.x - O.z < 1e6)) return; fv.set(O.x, (O.y || 0) + .85, O.z).applyMatrix4(kamera.matrixWorldInverse); const h = Math.max(.1, -fv.z) * Math.tan(kamera.fov * PI / 360) / kamera.zoom; fv.applyMatrix4(kamera.projectionMatrix); FZ.set(fv.x, fv.y, .72 / (h * kamera.aspect), 1.0 / h); }
  /* yakın zamandaki patlamalar: aynı anda aynı yerde ikinci büyük patlama açılmaz */
  const sonlar = [0, 1, 2, 3, 4, 5].map(() => ({ x: 0, y: 0, z: 0, t: -9 })); let sonI = 0;
  function kalabalik(r) { let ust = 0, n = 0; for (const s of sonlar) if (T - s.t < .11 && T >= s.t) { n++; if (Math.hypot(s.x - P.x, s.y - P.y, s.z - P.z) < r * 2.2) ust++; } const s = sonlar[sonI = (sonI + 1) % 6]; s.x = P.x; s.y = P.y; s.z = P.z; s.t = T; return ust ? 2 : n > 1 ? 1 : 0; }   // 0 tek · 1 kalabalık · 2 üst üste
  /* su tacı: köpük eteği, yükselip düşen iri damlalar, yerde yayılan halkalar */
  function suTaci(v, r, o) {
    const k = renk(o.renk, '#4db4ff'), ac = renk('#a5e2ff'), kop = renk('#eefaff'), h = o.hiz || 1, eg = Math.max(.3, Math.abs(Bz.y)), dal = o.yon === undefined || o.yon === null ? 0 : Math.cos(yonA(o)) * r * 2, buyuk = r > .5; kop.d = hex(0x9fd8f5);
    for (let i = 0; i < 2; i++) { const z = halkaZ(r * (1.25 - i * .35), i ? kop : ac, .5, .045, 0); z.oran = eg; z.gec = i * .09; }
    const e = Math.round((buyuk ? 10 : 5) * az); for (let i = 0; i < e; i++) { const a = i / e * IKI + ara(-.2, .2), c = Math.cos(a), q = Math.sin(a), z = zerre(PUF, PUFLA, ara(.42, .62), r * ara(.20, .30), i % 3 ? kop : ac, c * r * .42, q * r * .42 * eg, 0, c * r * 2.6 * h + dal * .4, q * r * 2.6 * eg * h + r * .5); z.surt = 4.5; z.p = 1 + Math.floor(rnd() * 8); z.kat = q > 0 ? 0 : 1; }
    for (let i = 0; i < (buyuk ? 4 : 2); i++) { const z = zerre(PUF, PUFLA, ara(.38, .5), r * (.40 - i * .05), i % 2 ? kop : ac, ara(-.2, .2) * r + (i - 1.5) * r * .16, r * .12, 0, dal * .4, r * (3.2 - Math.abs(i - 1.5) * .9) * h); z.surt = 3.5; z.p = 1 + Math.floor(rnd() * 8); }   // yükselen su gövdesi
    const n = Math.round((buyuk ? 9 : 5) * az); for (let i = 0; i < n; i++) { const u = n > 1 ? i / (n - 1) * 2 - 1 : 0, orta = 1 - u * u, z = zerre(DAMLA, SERBEST, ara(.55, .72), r * (.09 + .07 * orta) * ara(.7, 1.3), i % 3 === 1 ? ac : k, u * r * .5, r * .05 + (i % 2 ? -.1 : .12) * r, 0, (u * r * 2.7 + dal) * h, r * (3.8 + 2.4 * orta) * ara(.75, 1.2) * h); z.oran = .95; z.akis = 1; z.don = Math.atan2(-z.vx, z.vy); z.g = r * 15; z.surt = .4; z.kat = 1; z.gir = .05; }
    const m = Math.min(16, Math.round((o.n || 12) * az)); for (let i = 0; i < m; i++) { const a = PI * ara(.12, .88), hz = r * ara(3.5, 7) * h, z = zerre(DAMLA, SERBEST, ara(.45, .75), r * ara(.035, .07), i % 2 ? kop : ac, Math.cos(a) * r * .4, 0, 0, Math.cos(a) * hz + dal, Math.sin(a) * hz); z.oran = 1.3; z.akis = 1; z.g = r * 13; z.surt = .5; z.kat = 1; z.gec = rnd() * .06; }
  }
  const YONK = [-1, -.45], P1 = [0, 0, 0], OR = { boy: 0, renk: undefined, tur: '', n: 0, gec: 0, kalin: 0, sure: 0, omur: 1.45, yon: null }; let kilit = 0;
  const ops = (boy, r, tur, n) => { OR.boy = boy; OR.renk = r; OR.tur = tur || ''; OR.n = n || 0; OR.gec = OR.kalin = OR.sure = OR.yumusak = 0; OR.yon = null; return OR; };
  const BUYUK = {
    uyanis(V, r, o) { nerede(V); coz(r, MOR, KIV, 2.2); E.isin(V, { boy: r * 1.9, renk: '#ffe08a', sure: 2.2 }); const q = ops(r * 1.9, '#ffe9a8'); q.gec = .12; q.sure = .8; q.kalin = .03; q.yumusak = 1; E.halka(V, q); q.yumusak = 0; nerede(V); korlar(Math.round(22 * az), r, 3.2, 1.7, PEMBE, KIV, { boy: .10, yuksel: 1, kalk: 1.4, dag: .5, r0: .7, surt: 1.1 }); return 1.8; },
    zafer(V, r, o) { E.isin(V, { boy: r * 1.9, renk: o.renk, sure: 1.8 }); E.gokkusagi(V, ops(r * 2.2)); E.patla(V, ops(r * .8, o.renk, 'yildiz', 12)); E.konfeti(V, BOS); return 1.6; },
    kesif(V, r, o) { E.isin(V, { boy: r * 1.6, renk: o.renk, sure: 1.6 }); E.halka(V, ops(r * 1.2, o.renk || '#ffe58a')); E.kivilcim(V, ops(r * .6, o.renk, '', 12)); return 1.2; },
    carpma(V, r, o) { E.patla(V, ops(r, o.renk, 'kaya', 14)); const q = ops(r * 2.1, o.renk || '#ffe0b0'); q.gec = .06; q.sure = .6; E.halka(V, q); E.toz(V, ops(r * 1.1, o.renk || '#cbb2dc', '', 10)); return 1; },
    lav(V, r, o) { E.patla(V, ops(r, o.renk, 'lav', 18)); nerede(V); sac(DAMLA, 12, r, 12, 1, renk(o.renk, '#ffb02e'), { A: PI / 2, yay: 1.5, boy: .11, oran: 1.6, g: 13, akis: 1, surt: 1, gec: .08 }); return 1; },
    buz(V, r, o) { E.patla(V, ops(r, o.renk, 'buz', 18)); nerede(V); sac(PIRIL, 8, r, 5, .7, BEYAZ, { boy: .16, gec: .14 }); const q = ops(r * 2, o.renk || '#bfeeff'); q.gec = .05; q.sure = .6; E.halka(V, q); return 1; },
    kar(V, r, o) { E.patla(V, ops(r, o.renk, 'kar', 18)); nerede(V); puflar(9, r * 1.3, renk(o.renk, '#eaf6ff'), { hiz: 4, boy: .5, omur: .9, gec: .05, kat: 1 }); return 1.1; },
    elmas(V, r, o) { E.isin(V, { boy: r * 1.6, renk: '#aef0ff', sure: 1.3 }); E.patla(V, ops(r, o.renk, 'elmas', 16)); return 1.1; },
    kalp(V, r, o) { E.isin(V, { boy: r * 1.6, renk: '#ffb0d0', sure: 1.4 }); E.patla(V, ops(r * .8, o.renk, 'kalp', 14)); return 1.1; },
    simsek(V, r, o) { nerede(V); const x = P.x + Uy.x * H * .6 + Rx.x * r * .5, y = P.y + Uy.y * H * .6 + Rx.y * r * .5, z = P.z + Uy.z * H * .6 + Rx.z * r * .5; E.simsek([x, y, z], V, { boy: r * .45, renk: o.renk }); E.patla(V, ops(r * .6, o.renk || '#ffe95a', 'isik')); return .8; },
    gunes(V, r, o) { E.isin(V, { boy: r * 2.4, renk: o.renk || '#ffb640', sure: 2.2 }); E.halka(V, ops(r * 1.6, '#fff0b0')); return 1.6; },
    yildizYagmuru(V) { nerede(V); const h = H, a = kamera && kamera.aspect || 1.33; for (let i = 0; i < 16; i++) { const x = ara(-.35, .65) * a * h, y = ara(.1, .55) * h; E.kayan([V[0] + Rx.x * x + Uy.x * y, V[1] + Rx.y * x + Uy.y * y, V[2] + Rx.z * x + Uy.z * y], { gec: i * .13 + rnd() * .1, renk: ['#ffe58a', '#9fe6ff', '#ffb0d8'][i % 3], boy: h * ara(.014, .026) }); } return 2.4; }
  };
  ['vurus', 'patla', 'puf', 'tink', 'buyu', 'yaprak'].forEach(ad => { const f = E[ad]; E[ad] = function (a, b, c) { const e = SOL; SOL = 1; try { return f.call(E, a, b, c); } finally { SOL = e; } }; });
  if (window.KAYIP && KAYIP.sistem) KAYIP.sistem('efekt', { sira: 50, kur(c) { E.kur(c.sahne, c.kamera); }, guncelle: ilerlet, herKare() { E.yaz(); }, sifirla() { E.temizle(); } });
})();
