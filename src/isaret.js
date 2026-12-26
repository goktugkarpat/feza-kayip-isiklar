/* Yer işaretleri: zemine yapışık boyalı tehlike/hedef işaretleri. Bütün işaretler tek ağ, 1 çizim, en çok 24. Sahibi: yetenek.
   ISARET.goster({tur:'daire'|'cizgi'|'yay'|'halka'|'yol', x,z, r, boy, en, yon, aci(tam açı, radyan), anlam:'kac'|'git'|'deger'|'dost', sure, dolar}) → {x,z,yon,r,boy,en,aci,p, bitir()} */
(function () {
  'use strict';
  const N = 24, B = 10, KV = (B + 1) * (B + 1), TUR = { daire: 0, cizgi: 1, yay: 2, halka: 3, yol: 4 }, ANLAM = { kac: 0, git: 1, deger: 2, dost: 3 };
  const uA = [], uB = [], uC = []; for (let i = 0; i < N; i++) { uA.push(new THREE.Vector4()); uB.push(new THREE.Vector4()); uC.push(new THREE.Vector4()); }
  const TEPE = `in vec2 yer; in float no; uniform vec4 uA[${N}],uB[${N}],uC[${N}]; out vec2 q; flat out vec4 a,b,c;
  void main(){ int i=int(no+.5); a=uA[i]; b=uB[i]; c=uC[i]; q=yer; vec4 m=viewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; vec4 z=projectionMatrix*vec4(m.xy,m.z+.10,1.); gl_Position.z=z.z/z.w*gl_Position.w; if(b.y<=0.) gl_Position=vec4(2.,2.,2.,1.); }`;
  /* a: tur, r|boy, en, açı/2 · b: p, görünürlük, süre, anlam · c: çözülme 0..1 (vurunca), dolar, ŞİMDİ parıltısı 0..1, önem .5..1
     Işık ve sulu boya: içi zemini gösteren hafif mercan ışıltı, kenarı ince ışık tozu + dışında yumuşak koyu gölge (açık kumda da, lavda da seçilsin). Düz dolgu ve kalın kontur yok. */
  const BOYA = `precision highp float; out vec4 cikis; in vec2 q; flat in vec4 a,b,c; uniform float uDiy,uKoyu;
  float yil(vec2 p,float r){ const vec2 k=vec2(.809017,-.587785),l=vec2(-.809017,-.587785); p.x=abs(p.x); p-=2.*max(dot(k,p),0.)*k; p-=2.*max(dot(l,p),0.)*l; p.x=abs(p.x); p.y-=r; vec2 e=.5*vec2(-k.y,k.x)-vec2(0.,1.); float h=clamp(dot(p,e)/dot(e,e),0.,r); return length(p-e*h)*sign(p.y*e.x-p.x*e.y); }
  float kalp(vec2 p){ p.x=abs(p.x); if(p.y+p.x>1.) return length(p-vec2(.25,.75))-.35355; vec2 e=p-vec2(0.,1.),f=p-.5*max(p.x+p.y,0.); return sqrt(min(dot(e,e),dot(f,f)))*sign(p.x-p.y); }
  float h2(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*4375.85); }
  float gr(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }
  /* diyarın süsü: 0 yaprak · 1 köpük · 2 kristal · 3 tüy · 4 köz · 5 yıldız (DIYAR.isaret'ten gelir) */
  float sus(vec2 p,float s){ if(uDiy>4.5) return yil(p,s*1.15); if(uDiy>3.5) return length(p)-s*.62; float c1=.8,s1=.6; if(uDiy>2.5){ p=mat2(c1,-s1,s1,c1)*p; float x=p.x/(s*1.7); return abs(x)>1.?1.:abs(p.y+.12*s*x)-s*.42*(1.-x*x)*(.8+.3*x); } if(uDiy>1.5) return (abs(p.x)*1.75+abs(p.y)-s*1.25)*.5; if(uDiy>.5) return min(abs(length(p)-s*.75)-s*.16,length(p-vec2(s*1.25,s*.5))-s*.3); p=mat2(c1,-s1,s1,c1)*p; float x=p.x/(s*1.4); return abs(x)>1.?1.:max(abs(p.y)-s*.68*(1.-x*x),s*.07-abs(p.y)); }
  void main(){ float u=max(length(dFdx(q)),length(dFdy(q)))*.8+1e-4,t=b.z,p=b.x,tur=a.x,an=b.w,l=length(q),R=a.y,d,dol,ok=1e3;   // d: kenara uzaklık (içeride eksi) · dol: 0..1 ışığın yayıldığı yer
  #define K(x) clamp(.5-(x)/u,0.,1.)
  #define G(x,w) exp(-(x)*(x)/((w)*(w)))
    float pay=min(R,a.z),yv=9.; vec2 mp=vec2(9.); bool duz=tur>.5&&tur<1.5||tur>3.5; float ac=atan(q.x,q.y);
    if(tur<.5){ d=l-R; dol=l/R; pay=R; }
    else if(duz){ vec2 h=vec2(a.z*.5,R*.5),e=abs(q-vec2(0.,h.y))-h; yv=min(.45,h.x*.7); e+=yv; d=length(max(e,0.))+min(max(e.x,e.y),0.)-yv; dol=q.y/R; pay=h.x; float s=a.z*.62,w=q.y-t*1.2+abs(q.x)*.9; ok=abs(mod(w,s*1.7)-s*.5)-s*.20; ok=max(ok,abs(q.x)-h.x*.56); }
    else if(tur<2.5){ float f=abs(ac),A=a.w; d=max(l-R,f<A?-l*sin(min(A-f,1.5708)):l*sin(min(f-A,1.5708))); if(A>3.1) d=l-R; dol=l/R; pay=R*.6; }
    else { float y=a.z*.5; d=abs(l-(R-y))-y; dol=(l-R+a.z)/a.z; pay=y; }
    if(duz){ float n=floor(max(1.,R/1.6)),g=R/n; mp=vec2(abs(q.x)-a.z*.5+.05,mod(q.y-t*.35,g)-g*.5); if(q.y<.25||q.y>R-.25) mp=vec2(9.); }
    else { float n=max(4.,floor(6.28318*R/1.7)),g=6.28318/n,f=mod(ac+t*.30/max(R,.8),g)-g*.5; mp=vec2(sin(f)*l,cos(f)*l-R+.05); if(tur>1.5&&tur<2.5&&abs(ac)>a.w-.12/R) mp=vec2(9.); }
    float g1=gr(q*2.3+7.),g2=gr(q*7.+t*.5); d+=(g1-.5)*.07;                                    // elle sürülmüş gibi hafif dalgalı kenar
    float son=c.x,simdi=c.z,on=c.w; vec3 r; float A,k; vec3 T=vec3(0.); float Y=0.;                 // T: önceden çarpılmış renk, Y: örtme
    if(d>.30+son*.2) discard;
    #define KAT(cc,aa) { float al=clamp(aa,0.,1.); T=T*(1.-al)+(cc)*al; Y=Y*(1.-al)+al; }
    float ic=smoothstep(.02,-.10,d);
    if(an<.5){ // KAÇ
      vec3 mer=vec3(1.,.50,.36),kiz=vec3(1.,.40,.32),kre=vec3(1.,.95,.84); float sc=uKoyu,kl=step(1.5,uKoyu); sc=min(sc,1.); mer=mix(mer,vec3(1.,.40,.30),kl); kiz=mix(kiz,vec3(1.,.27,.22),kl); kre=mix(kre,vec3(1.,.95,.80),kl);   // sc: kızıl ya da mor zeminli diyar: çizgi daha açık, gölge daha koyu
      KAT(vec3(.24,.07,.20),(mix(.34,.56,sc)+.12*kl)*mix(.75,1.,on)*smoothstep(.26,.0,abs(d+.02))*.85)                                 // yumuşak koyu gölge: her zeminde ayırır
      float dolu=c.y>.5?smoothstep(p+.02,p-.30,dol)*smoothstep(0.,.06,p):.35+.15*sin(t*4.);
      A=.15+.035*on+.05*g1+.13*exp(d/max(pay*.22,.10)); A+=dolu*.13; A*=ic; KAT(mix(kiz,mer,g1),A*mix(.62,1.,on)) // iç ışıltı, kenara doğru artar
      if(duz) KAT(vec3(1.,.70,.55),ic*.17*on*smoothstep(.07,-.05,ok))
      if(c.y>.5&&p<1.){ float w=max(.10,min(.30,pay*.28)),x=(dol-p)*(tur<2.5||duz?R:a.z); KAT(vec3(1.,.80,.58),ic*.46*mix(.6,1.,on)*exp(-x*x/(w*w))*smoothstep(.0,.08,p)*(.75+.4*g2)) } // yayılan yumuşak ışık
      KAT(kiz,mix(.74,.56,sc)*mix(.42,1.,on)*.72*G(d+.11,.11))                                                      // kenarın mercan suluboyası
      KAT(kre,mix(.18,1.,on)*(.80+.32*g2)*G(d+.045,.026+.010*sc+.008*kl+u*.7)) if(kl>.5) KAT(vec3(1.,.62,.46),.30*mix(.4,1.,on)*G(d+.16,.13))                                     // ince ışık tozu çizgisi
      k=sus(mp,.115); KAT(vec3(.36,.08,.20),.25*on*smoothstep(.06,.0,k)) KAT(mix(kre,vec3(1.,.78,.55),.35),.85*mix(.45,1.,on)*K(k))
      float pr=simdi*simdi*(3.-2.*simdi); KAT(vec3(1.,.80,.62),pr*ic*.38) KAT(vec3(1.,.99,.92),pr*.95*G(d+.06,.10)) // ŞİMDİ!
      if(son>0.){ float er=smoothstep(son*1.15-.15,son*1.15+.10,g1*.6+g2*.4); KAT(vec3(1.,.95,.84),(1.-son)*ic*.42) T*=er; Y*=er; }
    } else { // GİT / DEĞER / DOST: ortası açık, sıcak altın ışık halkası
      vec3 an1=an<1.5?vec3(1.,.84,.30):an<2.5?vec3(1.,.90,.52):vec3(1.,.56,.74),an2=an<2.5?vec3(1.,.66,.16):vec3(.95,.34,.62),ak=vec3(1.,.98,.86); float n=.5+.5*sin(t*4.4);
      if(tur>3.5||duz){ float uc=smoothstep(0.,.8,q.y)*smoothstep(R,R-.8,q.y); KAT(vec3(.24,.10,.18),.28*uc*smoothstep(.16,.0,ok)) KAT(an1,ic*.10*uc) KAT(mix(an1,ak,.35),.78*uc*smoothstep(.05,-.04,ok)) }
      else { KAT(vec3(.22,.10,.16),.30*smoothstep(.26,.0,abs(d+.03))) KAT(an1,ic*(.07+.05*n+.16*exp(d/.22))) KAT(an2,.55*G(d+.12,.13)) KAT(ak,(.80+.15*n)*(.80+.25*g2)*G(d+.07,.032+u*.7))
        float f=6.28318/(an>2.5?3.:4.),g=mod(ac+t*.6,f)-f*.5; vec2 s=vec2(sin(g),cos(g))*l-vec2(0.,R-.08); float b2=clamp(R*.17,.13,.26),e=an>2.5?kalp(s/(b2*1.8)+vec2(0.,.55))*b2*1.8:yil(s,b2); KAT(vec3(.40,.18,.10),.42*smoothstep(.09,.0,e)) KAT(mix(ak,an1,smoothstep(-b2*.5,.0,e)),.96*K(e)) }
      if(son>0.){ T*=1.-son; Y*=1.-son; }
    }
    A=Y*b.y; if(A<.004) discard; cikis=vec4(T*b.y,A); }`;
  let ag = null, konum, yer, T = 0; const yuva = new Array(N).fill(null);
  /* yer yüksekliği; sinir verilirse y0'dan o kadar uzak (uçurum altı/üstü) sayılmaz, y0 kalır */
  const yuk = (x, z, y0, sinir) => { const D = window.DUNYA; if (!D || !D.y || !(x - z < 1e6)) return y0; let y; try { y = D.y(x, z); } catch (e) { return y0; } return y === y && y !== undefined && y !== null && (!sinir || Math.abs(y - y0) < sinir) ? y : y0; };
  const disari = (x, z) => { const D = window.DUNYA; if (!D || !D.mesafe) return false; try { return D.mesafe(x, z) < 0; } catch (e) { return false; } };   // uçurumdan aşağı sarkmasın, düz devam etsin
  function agKur() {
    const g = new THREE.BufferGeometry(), no = new Float32Array(N * KV), ix = []; konum = new THREE.BufferAttribute(new Float32Array(N * KV * 3), 3); yer = new THREE.BufferAttribute(new Float32Array(N * KV * 2), 2);
    for (let i = 0; i < N; i++) { for (let k = 0; k < KV; k++) no[i * KV + k] = i; for (let y = 0; y < B; y++) for (let x = 0; x < B; x++) { const a = i * KV + y * (B + 1) + x; ix.push(a, a + B + 1, a + 1, a + 1, a + B + 1, a + B + 2); } }
    g.setAttribute('position', konum); g.setAttribute('yer', yer); g.setAttribute('no', new THREE.BufferAttribute(no, 1)); g.setIndex(ix); konum.setUsage(THREE.DynamicDrawUsage); yer.setUsage(THREE.DynamicDrawUsage);
    const m = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: TEPE, fragmentShader: BOYA, uniforms: { uA: { value: uA }, uB: { value: uB }, uC: { value: uC }, uDiy: { value: 0 }, uKoyu: { value: 0 } }, transparent: true, premultipliedAlpha: true, depthWrite: false, side: THREE.DoubleSide }); m.toneMapped = false;
    ag = new THREE.Mesh(g, m); ag.name = 'isaret'; ag.renderOrder = 6; ag.frustumCulled = false; ag.visible = false;
  }
  function yerlestir(s, i) {
    const o = s.k, t = s.tur; if (s.x === o.x && s.z === o.z && s.yon === o.yon && s.r === o.r && s.boy === o.boy && s.en === o.en) return;
    o.x = s.x; o.z = s.z; o.yon = s.yon; o.r = s.r; o.boy = s.boy; o.en = s.en;
    const cizgi = t === 1 || t === 4, pay = .35, x0 = cizgi ? -s.en / 2 - pay : -s.r - pay, x1 = -x0, y0 = cizgi ? -pay : x0, y1 = cizgi ? s.boy + pay : -x0, sn = Math.sin(s.yon), cs = Math.cos(s.yon), P = konum.array, Q = yer.array, m = s.y === undefined ? yuk(s.x, s.z, 0) : s.y;
    for (let b = 0, k = i * KV; b <= B; b++) for (let a = 0; a <= B; a++, k++) { const u = x0 + (x1 - x0) * a / B, v = y0 + (y1 - y0) * b / B, x = s.x + sn * v + cs * u, z = s.z + cs * v - sn * u; Q[k * 2] = u; Q[k * 2 + 1] = v; P[k * 3] = x; P[k * 3 + 1] = (disari(x, z) ? m : yuk(x, z, m, 2.5)) + .035; P[k * 3 + 2] = z; }
    konum.needsUpdate = yer.needsUpdate = true;
  }
  let sira = 0; const SON = .34, SIMDI = .25, SUS = { yaprak: 0, dalga: 1, bulut: 1, dag: 2, kar: 2, ruzgar: 3, tuy: 3, alev: 4, goz: 5, yildiz: 5 }, KOYU = { alev: 1, dag: 1, yildiz: 2 };   // işaret şekli → süs ve zemin karşıtlığı
  /* Feza'nın işarete uzaklığı (içindeyse 0) */
  function uzak(s, O) { const sn = Math.sin(s.yon), cs = Math.cos(s.yon), dx = O.x - s.x, dz = O.z - s.z, f = dx * sn + dz * cs, u = dx * cs - dz * sn; if (s.tur === 1 || s.tur === 4) return Math.hypot(Math.max(0, Math.abs(u) - s.en / 2), Math.max(0, -f, f - s.boy)); const l = Math.hypot(u, f); if (s.tur === 2 && s.aci < 6) { const g = Math.abs(Math.atan2(u, f)) - s.aci / 2; if (g > 0) return Math.max(l - s.r, l * Math.sin(Math.min(g, 1.57))); } return Math.max(0, l - s.r); }
  /* en yakın (ve üstünde durulan) işaretler belirgin, ötekiler sönük */
  function onem(dt) { const O = window.OYUNCU; let en = 1e9; if (O) for (const s of yuva) if (s && s.anlam === 0 && s.son < 0) { s.uz = uzak(s, O); if (s.uz < en) en = s.uz; } const k = Math.min(1, dt * 8); for (const s of yuva) if (s && s.anlam === 0 && s.son < 0) { const h = !O || s.uz < Math.max(.5, en + .15) ? 1 : .5; s.on = s.t <= dt * 1.5 ? h : s.on + (h - s.on) * k; } }
  function Isaret(o) { this.no = ++sira; this.tur = TUR[o.tur] === undefined ? 0 : TUR[o.tur]; this.anlam = ANLAM[o.anlam] || 0; this.x = +o.x || 0; this.y = o.y; this.z = +o.z || 0; this.r = o.r || 1; this.boy = o.boy || 3; this.en = o.en || (this.tur === 3 ? Math.min(1, this.r * .5) : 1); this.yon = o.yon || 0; this.aci = o.aci || Math.PI / 2; this.sure = o.sure || 0; this.dolar = !!o.dolar; this.p = 0; this.t = 0; this.son = -1; this.on = 1; this.hz = 0; this.p0 = 0; this.k = {}; }
  /* bitir(): söner. bitir(true): vuruş gelmeden iptal (parlamadan söner) */
  Isaret.prototype.bitir = function (iptal) { if (this.son < 0) { this.son = 0; this.iptal = !!iptal; } };
  function guncelle(dt) { T += dt; for (let i = 0; i < N; i++) { const s = yuva[i]; if (!s) continue; s.t += dt; if (s.son >= 0) { s.son += dt; if (s.son > SON) yuva[i] = null; } else if (s.sure) { s.p = Math.min(1, s.t / s.sure); if (s.p >= 1) s.bitir(); } if (dt > 0 && s.son < 0) { const v = (s.p - s.p0) / dt; if (v >= 0) s.hz = s.sure ? 1 / s.sure : v; s.p0 = s.p; } } onem(dt); for (let i = 0; i < eller.length; i++) eller[i].ilerle(dt); }
  function yaz() {
    if (!ag) return; let son = -1; for (let i = 0; i < N; i++) { const s = yuva[i]; if (!s) { uB[i].y = 0; continue; } son = i; yerlestir(s, i); const x = Math.min(1, s.t / .2), gir = s.anlam === 0 ? .25 + .75 * x * (2 - x) : x * (2 - x), er = s.son < 0 ? 0 : Math.min(1, s.son / (s.iptal ? .2 : SON)), kal = s.hz > 0 ? (1 - s.p) / s.hz : 9;
      uA[i].set(s.tur, s.tur === 1 || s.tur === 4 ? s.boy : s.r, s.en, s.aci / 2); uB[i].set(s.p, gir * (1 - er * er), s.t, s.anlam); uC[i].set(er, s.dolar ? 1 : 0, s.dolar && !s.iptal && kal < SIMDI ? (s.son < 0 ? 1 - kal / SIMDI : 1 - er) : 0, s.on); }
    const B0 = window.BOLUM && BOLUM.simdi, D0 = B0 && window.DIYAR && DIYAR[B0.tanim ? B0.tanim.ad : B0.ad]; if (D0) { ag.material.uniforms.uDiy.value = SUS[D0.isaret] || 0; ag.material.uniforms.uKoyu.value = KOYU[D0.isaret] || 0; }
    ag.visible = son >= 0; ag.geometry.setDrawRange(0, (son + 1) * B * B * 6);
  }
  /* gösteren el: 'vur' = (x,z)'ye dokunur, 'yuru' = (x,z)'den hedef'e kayar; bitir()'e dek döner. EFEKT ağında çizilir */
  const eller = [];
  function El(x, z, o) { this.x = x; this.z = z; this.y = o.y; this.tur = o.tur || 'vur'; this.hedef = o.hedef || null; this.boy = o.boy || .62; this.t = 0; this.sure = o.sure || 0; this.bas = 0; }
  El.prototype.bitir = function () { const i = eller.indexOf(this); if (i >= 0) eller.splice(i, 1); };
  El.prototype.ilerle = function (dt) { this.t += dt; if (this.sure && this.t > this.sure) return this.bitir(); if (this.tur === 'yuru') return; const n = Math.floor((this.t + .45) / .9); if (n !== this.bas) { this.bas = n; const y = this.y === undefined ? yuk(this.x, this.z, 0) + .1 : this.y; if (window.EFEKT) EFEKT.halka([this.x, y, this.z], { boy: this.boy * 1.1, yatik: 1, renk: '#ffd23a', sure: .4, kalin: .1 }); } };
  const TH = { x: 0, z: 0, i: null, no: 0 };
  window.ISARET = {
    eller, yuk,
    goster(o) { const s = new Isaret(o || {}); let i = yuva.indexOf(null); if (i < 0) { i = 0; for (let k = 1; k < N; k++) if (yuva[k].t > yuva[i].t) i = k; yuva[i].son = 1; } yuva[i] = s; return s; },
    el(x, z, o) { if (eller.length > 2) eller.shift(); const e = new El(x, z, o || {}); eller.push(e); return e; },
    /* (x,z) bir 'kac' işaretinin içindeyse en kısa kaçış yönü: {x,z birim yön, i: işaret, no} | null (paylaşılan nesne). pay: kenardan güvenli uzaklık */
    tehlike(x, z, pay) {
      let en = -1, bul = null; pay = pay === undefined ? .4 : pay; for (let n = 0; n < N; n++) {
        const s = yuva[n]; if (!s || s.anlam !== 0 || s.son >= 0 || s.p + .001 <= en) continue; const sn = Math.sin(s.yon), cs = Math.cos(s.yon), dx = x - s.x, dz = z - s.z, f = dx * sn + dz * cs, u = dx * cs - dz * sn, l = Math.hypot(u, f); let ku = 0, kf = 0;
        const disU = l > .05 ? u / l : 1, disF = l > .05 ? f / l : 0;
        if (s.tur === 1 || s.tur === 4) { if (f < -pay || f > s.boy + pay || Math.abs(u) > s.en / 2 + pay) continue; ku = u < 0 ? -1 : 1; }
        else if (s.tur === 3) { const ic = s.r - s.en; if (l > s.r + pay || l < ic - pay) continue; const k = ic > .7 && l - ic < s.r - l ? -1 : 1; ku = disU * k; kf = disF * k; }
        else { if (l > s.r + pay) continue; ku = disU; kf = disF; if (s.tur === 2 && s.aci < 6) { const a = Math.atan2(u, f), y = s.aci / 2 - Math.abs(a); if (y * l > pay && y > 0 || y <= 0 && Math.sin(Math.min(-y, 1.57)) * l <= pay || y > 0) { if (l * Math.sin(Math.min(Math.max(y, 0), 1.57)) < s.r - l) { const g = a < 0 ? -1 : 1; ku = Math.cos(a) * g; kf = -Math.sin(a) * g; } } else continue; } }
        en = s.p; bul = TH; TH.i = s; TH.no = s.no; TH.x = ku * cs + kf * sn; TH.z = kf * cs - ku * sn;
        if ((s.tur === 1 || s.tur === 4 || s.tur === 2) && disari(x + TH.x * 1.2, z + TH.z * 1.2) && !disari(x - TH.x * 1.2, z - TH.z * 1.2)) { TH.x = -TH.x; TH.z = -TH.z; }   // uçuruma değil, öteki yana
      } return bul;
    },
    temizle() { yuva.fill(null); eller.length = 0; }, bilgi() { return { isaret: yuva.filter(Boolean).length, kac: yuva.filter(s => s && s.anlam === 0 && s.son < 0).length }; },
    kur(sahne) { if (!ag) agKur(); sahne.add(ag); }, guncelle, yaz
  };
  if (window.KAYIP && KAYIP.sistem) KAYIP.sistem('isaret', { sira: 50, kur(c) { ISARET.kur(c.sahne); }, guncelle, herKare: yaz, sifirla() { ISARET.temizle(); } });
})();
