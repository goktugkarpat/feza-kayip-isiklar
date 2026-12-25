/* Çanta = karakter ekranı. Üstte üç sınıf madalyonu, ortada kocaman canlı Feza, çevresinde altı yuva, altında o sınıfın üç yeteneği (dokun: Feza gösterir), sağda iri kareler. Yazı yok. Sahibi: esya.
   CANTA.ac(yuva?) · CANTA.kapat() · CANTA.acik · CANTA.tak(kod) (karttan) · CANTA.ikon(kod, px) → <canvas>|<svg kabı> · CANTA.svg(ad)
   Dokun = giy (her eşyanın yeri sabit; bulunmayan karanlık gölge) · sürükleyip Feza'ya ya da yuvaya bırak = giy · yuvaya dokun = o türün kareleri açılır · Feza'yı sürükle = döndür, dokun = sevinir.
   Madalyona dokun = sınıf değişir. Açıkken oyun sahnesi çizilmez: KAYIP.ciz buranın sahnesini çizer; durum 'canta' (oyun adımı durur). */
(function () {
  'use strict';
  const kis = MV.kis, INK = '#2b1540', YUVA = ['baslik', 'zirh', 'pelerin', 'silah', 'buyu', 'tilsim'], TR = ' stroke="' + INK + '" stroke-linejoin="round" stroke-linecap="round" ';
  /* ═════════ küçük çizimler ═════════ */
  const kalpYol = 'M50 88C14 62 6 44 10 28C14 10 38 8 50 27C62 8 86 10 90 28C94 44 86 62 50 88Z', yilYol = 'M50 3C54 36 64 46 97 50C64 54 54 64 50 97C46 64 36 54 3 50C36 46 46 36 50 3Z', yil5 = 'M50 6L63 36L95 39L71 60L78 92L50 75L22 92L29 60L5 39L37 36Z';
  const grd = (id, a, b, c) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".5" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`;
  const sar = (ic, v) => `<svg viewBox="${v || '0 0 100 100'}" xmlns="http://www.w3.org/2000/svg">${ic}</svg>`;
  const S = {
    ok: sar(`<defs>${grd('cnok', '#eaff9a', '#6fe03a', '#1f9a3c')}</defs><path d="M50 6L94 52H70V92H30V52H6Z" fill="url(#cnok)"${TR}stroke-width="9"/><path d="M50 19L73 43" stroke="#fff" stroke-width="7" opacity=".7" stroke-linecap="round"/>`),
    kalp: sar(`<defs>${grd('cnkp', '#ff9ac0', '#ff3f72', '#c4164f')}</defs><path d="${kalpYol}" fill="url(#cnkp)"${TR}stroke-width="8"/><path d="M24 34C26 24 34 22 38 26" stroke="#fff" stroke-width="8" stroke-linecap="round" fill="none" opacity=".9"/>`),
    pir: sar(`<path d="${yilYol}" fill="#fffbd6" stroke="#ffb52e" stroke-width="5"/>`),
    yil: sar(`<path d="${yil5}" fill="#ffd23a"${TR}stroke-width="11"/>`),
    guc: sar(`<defs>${grd('cngc', '#ffe6b0', '#d98f4a', '#8c4a26')}</defs><g transform="rotate(40 50 50)"><path d="M50 -4L63 14V62H37V14Z" fill="url(#cngc)"${TR}stroke-width="6"/><path d="M50 8V60" stroke="#8c4a26" stroke-width="4" opacity=".6"/><rect x="20" y="60" width="60" height="13" rx="6" fill="#ffcf3f"${TR}stroke-width="6"/><rect x="43" y="73" width="14" height="22" rx="5" fill="#b5304f"${TR}stroke-width="6"/><circle cx="50" cy="99" r="7" fill="#46d3ff"${TR}stroke-width="5"/></g>`, '-6 -6 112 112'),
    kapat: sar(`<defs>${grd('cnkA', '#fff6b8', '#ffc93c', '#c9731c')}${grd('cnkB', '#ff9a8a', '#f0445a', '#b01c48')}</defs><circle cx="50" cy="50" r="47" fill="url(#cnkA)"${TR}stroke-width="4"/><circle cx="50" cy="50" r="36" fill="url(#cnkB)"${TR}stroke-width="4"/><path d="M36 36L64 64M64 36L36 64" stroke="${INK}" stroke-width="19" stroke-linecap="round"/><path d="M36 36L64 64M64 36L36 64" stroke="#fffdf0" stroke-width="11" stroke-linecap="round"/><path d="M22 40C26 28 38 20 50 20" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".6"/>`),
    tik: sar(`<circle cx="50" cy="50" r="44" fill="#ffd23a"${TR}stroke-width="8"/><path d="M28 52L44 68L73 34" fill="none"${TR}stroke-width="22"/><path d="M28 52L44 68L73 34" fill="none" stroke="#fffdf0" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`),
    kose: sar(`<defs>${grd('cnks', '#fff3b0', '#ffc73a', '#b9661b')}</defs><path d="M4 4H92C96 20 82 26 72 24C62 22 56 30 60 38C48 34 40 40 40 40C40 40 34 48 38 60C30 56 22 62 24 72C26 82 20 96 4 92Z" fill="url(#cnks)"${TR}stroke-width="5"/><path d="M13 13H80C78 18 70 17 60 17C40 18 18 40 17 60C17 70 18 78 13 80Z" fill="none" stroke="#fff6c8" stroke-width="3" opacity=".7"/><circle cx="27" cy="27" r="13" fill="#46d3ff"${TR}stroke-width="5"/><path d="M20 25C21 20 25 18 28 19" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none"/>`),
    toka: sar(`<defs>${grd('cntk', '#fff3b0', '#ffc73a', '#b9661b')}</defs><path d="M10 26C30 0 45 4 60 10C75 4 90 0 110 26C120 34 112 44 100 40C92 54 76 56 60 58C44 56 28 54 20 40C8 44 0 34 10 26Z" fill="url(#cntk)"${TR}stroke-width="4"/><path d="M60 14L74 30L60 49L46 30Z" fill="#ff4f8a"${TR}stroke-width="4"/><path d="M60 18L67 29L60 31L53 29Z" fill="#ffc2da"/><circle cx="29" cy="28" r="5" fill="#46d3ff"${TR}stroke-width="3"/><circle cx="91" cy="28" r="5" fill="#46d3ff"${TR}stroke-width="3"/>`, '0 0 120 60'),
    el: sar(`<path d="M36 10C44 4 52 8 53 18L55 44C62 40 68 44 69 49C75 46 81 50 82 55C89 54 93 59 92 66L88 88C85 104 74 112 58 112C44 112 36 104 29 92L12 66C8 58 18 52 25 58L36 68L33 20C33 15 33 12 36 10Z" fill="#ffd9b8"${TR}stroke-width="6"/><path d="M41 15C44 12 47 14 47 19" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`, '0 0 100 118')
  };
  S.isin = (() => { let d = ''; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, w = i % 2 ? .07 : .12, r = i % 2 ? 40 : 50; d += `M50 50L${50 + r * Math.cos(a - w)} ${50 + r * Math.sin(a - w)}L${50 + r * Math.cos(a + w)} ${50 + r * Math.sin(a + w)}Z`; } return sar(`<defs><radialGradient id="cnis" gradientUnits="userSpaceOnUse" cx="50" cy="50" r="50"><stop offset=".3" stop-color="#fff6b0"/><stop offset=".6" stop-color="#ffd84a" stop-opacity=".9"/><stop offset="1" stop-color="#ffb02e" stop-opacity="0"/></radialGradient></defs><path d="${d}" fill="url(#cnis)"/>`); })();
  /* ikon gelmezse yuvanın basit resmi (boş yuvada gölge olarak da kullanılır) */
  const Y = {
    silah: '<g transform="rotate(42 50 50)"><path d="M50 2L62 18V62H38V18Z"/><rect x="22" y="62" width="56" height="11" rx="5"/><rect x="43" y="73" width="14" height="24" rx="5"/></g>',
    baslik: '<path d="M14 70C16 34 34 20 50 20C66 20 84 34 86 70Z"/><path d="M4 70H96V80C70 90 30 90 4 80Z"/><circle cx="50" cy="16" r="9"/>',
    zirh: '<path d="M28 14L42 22H58L72 14L94 34L82 52L76 48V86C60 94 40 94 24 86V48L18 52L6 34Z"/>',
    pelerin: '<path d="M34 12H66C70 40 84 66 92 88C78 82 70 94 60 86C52 96 46 94 40 86C30 94 22 82 8 88C16 66 30 40 34 12Z"/>',
    tilsim: '<path d="M22 6C24 34 40 44 50 46C60 44 76 34 78 6" fill="none" stroke-width="9"/><path d="M50 42L74 64L50 96L26 64Z"/>',
    buyu: '<path d="M50 4C54 36 64 46 96 50C64 54 54 64 50 96C46 64 36 54 4 50C36 46 46 36 50 4Z"/><circle cx="82" cy="18" r="7"/><circle cx="17" cy="82" r="6"/>'
  }, NR = ['#e9d9bf', '#7fe05c', '#5cb8ff', '#c77bff', '#ffc93c'];
  function yedekIkon(yuva, nadir) { const d = document.createElement('div'); d.style.cssText = 'width:100%;height:100%'; d.innerHTML = sar(`<g fill="${NR[nadir | 0]}"${TR}stroke-width="6">${Y[yuva] || Y.tilsim}</g>`); return d; }
  function ikon(kod, px) {
    const e = ESYA.liste[kod]; if (window.IKON && IKON.esya) try { const c = IKON.esya(kod, px || 256); if (c) { if (!(c instanceof HTMLCanvasElement)) return c; const y = document.createElement('canvas'); y.width = c.width; y.height = c.height; y.getContext('2d').drawImage(c, 0, 0); return y; } } catch (x) { MV.hata(x, 'canta.ikon ' + kod); }
    return yedekIkon(e && e.yuva, e && e.nadir);
  }
  const el = (sinif, ic, ust) => { const d = document.createElement('div'); d.className = sinif; if (ic) d.innerHTML = ic; if (ust) ust.appendChild(d); return d; };
  const ses = (ad, o) => { if (window.SES && SES.cal) try { SES.cal(ad, o); } catch (e) { } };
  const soz = a => { if (window.ANLATICI) try { (ANLATICI.dikkat || ANLATICI.soyle).call(ANLATICI, a); } catch (e) { } };

  /* ═════════ sahne: büyülü pencere, kaide, canlı Feza ═════════ */
  const sahne = new THREE.Scene(), kam = new THREE.PerspectiveCamera(18, 1, .5, 60), U = { uP: { value: new THREE.Vector4() }, uA: { value: new THREE.Vector4() }, uT: { value: 0 }, uPat: { value: 0 }, uR: { value: new THREE.Color('#ffd84a') } };
  let k = null, kuruldu = null, don = 0, donH = 0, tutuyor = false, bosta = 0, patla = 0, kaide = null, pozT = 0;
  function arka() {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: U, depthTest: false, depthWrite: false, vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,1.,1.); }', fragmentShader: `
      varying vec2 v; uniform vec4 uP,uA; uniform float uT,uPat; uniform vec3 uR;
      float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); } float g(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      void main(){ vec2 px=vec2(v.x,1.-v.y)*uP.xy; vec2 q=(px-uA.xy)/uA.z; // q: pencere yarı eni = 1, merkez = kemer merkezi; y aşağı
        float al=uA.w; float d=q.y<0.?length(q)-1.:max(abs(q.x)-1.,q.y-al); float w=1.4/uA.z;
        /* kadife: iri kapitone */
        vec2 t=px/uP.z; vec2 r=vec2(t.x+t.y,t.x-t.y); vec2 f=abs(fract(r)-.5); float di=min(.5-f.x,.5-f.y); vec3 kd=mix(vec3(.20,.07,.27),vec3(.40,.13,.40),smoothstep(0.,.42,di)); kd=mix(kd,vec3(.52,.20,.46),smoothstep(.30,.5,di)*.45);
        kd=mix(vec3(.12,.04,.18),kd,smoothstep(.0,.035,di)); vec2 n=fract(r+.5)-.5; float du=length(vec2(n.x+n.y,n.x-n.y)*.707); kd=mix(kd,vec3(1.,.77,.30),1.-smoothstep(.05,.058,du)); kd=mix(kd,vec3(1.,.95,.7),1.-smoothstep(.016,.024,length(vec2(n.x+n.y,n.x-n.y)*.707-vec2(-.016,-.018))));
        kd*=.62+.5*smoothstep(1.9,.2,d+1.); 
        /* pencere: büyülü gece ormanı ışığı */
        float a=atan(q.x,-(q.y-.45)),R=length(q-vec2(0.,.45)); vec3 ic=mix(vec3(.36,.80,.84),vec3(.15,.22,.56),smoothstep(.1,1.7,R)); ic=mix(ic,vec3(1.,.94,.66),exp(-R*R*1.9)*.85);
        float is=.5+.5*sin(a*9.+uT*.25); float i2=.5+.5*sin(a*14.-uT*.17+1.7); ic+=vec3(1.,.9,.55)*(smoothstep(.45,.9,is)*.13+smoothstep(.5,.95,i2)*.07)*smoothstep(1.9,.3,R);
        ic+=mix(uR,vec3(1.),.35)*uPat*(.35+.9*smoothstep(.35,.7,.5+.5*sin(a*12.+uT*1.6)))*smoothstep(2.2,.0,R);
        float dg=.74+.10*sin(q.x*3.1+1.)+.06*sin(q.x*8.3); float tp=al-dg*.62; ic=mix(ic,vec3(.16,.42,.52),smoothstep(tp-.012,tp+.012,q.y)*.75); float tp2=al-.26-.07*sin(q.x*4.2+2.5)-.03*sin(q.x*11.); ic=mix(ic,vec3(.10,.30,.40),smoothstep(tp2-.012,tp2+.012,q.y));
        for(int i=0;i<2;i++){ float o=float(i); vec2 z=vec2(q.x*(2.4+o),q.y*(2.4+o)+uT*(.10+.05*o)); vec2 c=floor(z); float s=h(c+o*7.); vec2 m=fract(z)-.5-vec2(sin(uT*.7+s*6.)*.25,(s-.5)*.5); float y=.5+.5*sin(uT*2.+s*40.); ic+=vec3(1.,.95,.6)*smoothstep(.085*s+.02,.0,length(m))*y*step(.35,s); }
        ic*=1.-.55*smoothstep(-.20,0.,d);
        vec3 c=mix(ic,kd,smoothstep(-w,w,d-.10));
        /* altın kemer */
        float b=d-.05; float k=1.-smoothstep(-w,w,abs(b)-.052); float yk=.5+.5*sin(atan(q.x,-q.y)*3.+q.y*2.-.6); vec3 au=mix(vec3(.72,.36,.10),vec3(1.,.80,.28),yk); au=mix(au,vec3(1.,.97,.75),1.-smoothstep(.0,.012,abs(b+.018))); c=mix(c,vec3(.17,.08,.25),1.-smoothstep(-w,w,abs(b)-.070)); c=mix(c,au,k);
        gl_FragColor=vec4(c,1.); }` })); m.frustumCulled = false; m.renderOrder = -50; return m;
  }
  async function kur() {
    sahne.add(arka()); kaide = new THREE.Group(); sahne.add(kaide);
    const tas = MV.boya({ isl: .3, yum: .08, desen: 'float a=atan(p.x,p.z); c=mix(R(122.,84.,190.),R(92.,56.,160.),gr(vec2(a*9.,p.y*7.))); if(vNo.y>.7){ float r=length(p.xz); c=mix(R(255.,226.,150.),R(180.,122.,226.),ks(.30,r)); c=mix(c,R(255.,240.,190.),(1.-ks(.022,abs(r-.52)))); float s=abs(mod(a+.314,.628)-.314); c=mix(c,R(255.,214.,96.),(1.-ks(.035,s*r))*step(.33,r)*step(r,.50)); } else { float f=abs(fract(a*2.546)-.5); c=mix(c,R(70.,40.,130.),1.-ks(.05,f)); }' }), altin = MV.boya({ isl: .9, renk: '#ffc93c' });
    const ekle = (g, m, y, c) => { const o = MV.parca ? MV.parca(g, m, c) : new THREE.Mesh(g, m); o.position.y = y; kaide.add(o); return o; };
    ekle(new THREE.CylinderGeometry(.74, .80, .17, 40), tas, -.085, 3); ekle(new THREE.TorusGeometry(.755, .042, 10, 48).rotateX(Math.PI / 2), altin, -.025, 3); ekle(new THREE.CylinderGeometry(.92, 1.0, .16, 40), tas, -.26, 3); ekle(new THREE.TorusGeometry(.95, .045, 10, 48).rotateX(Math.PI / 2), altin, -.19, 3);
    const gl = new THREE.Mesh(new THREE.CircleGeometry(.42, 28).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: 'varying vec2 v; void main(){ v=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying vec2 v; void main(){ gl_FragColor=vec4(.17,.07,.30,.55*smoothstep(1.,.35,length(v))); }' })); gl.position.y = .012; kaide.add(gl);
    try {
      if (window.FEZA && FEZA.yukle) { await FEZA.yukle(); k = FEZA.kur(); } else { await KARAKTER.yukle('feza'); k = KARAKTER.olustur('feza', 'biz'); }
      sahne.add(k.grup); giydir(); gosteriKur();
    } catch (e) { MV.hata(e, 'canta.feza'); }
  }
  /* ---------- gösteri: yetenek resmine dokununca Feza burada yapar (yalnız ışık: yer mührü, savrulan kuşak, uçan yıldızlar) + takım tamamken süren hale ---------- */
  const G3 = { t: 9, sure: 1, m: null }, GOS = { hamle: { s: 1, d: 0, k: 1, y: 0 }, kasirga: { s: 2.1, d: 0, k: 2, y: 1 }, atlayis: { s: 1.5, d: 1, k: 0, y: 2, gec: .62 }, oklar: { s: 1.3, d: 0, k: 0, y: 3 }, cicek: { s: 1.8, d: 2, k: 0, y: 1 }, yildiz: { s: 2, d: 3, k: 0, y: 4 }, hilal: { s: 1.1, d: 0, k: 1, y: 3 }, bag: { s: 2, d: 3, k: 3, y: 1 }, muhur: { s: 2.1, d: 3, k: 3, y: 2 } };
  function gosteriKur() {
    const v = 'varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', M = (f, u) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: Object.assign({ uT: { value: 0 }, uP: { value: 0 }, uM: { value: 0 }, uA: { value: new THREE.Color() }, uB: { value: new THREE.Color() } }, u), vertexShader: v, fragmentShader: 'varying vec2 v; uniform float uT,uP,uM; uniform vec3 uA,uB;\n' + f });
    /* yer: 1 dalga · 2 çiçek · 3 mühür · 4 takım halesi */
    const yer = M('void main(){ vec2 q=v*2.-1.; float r=length(q), a=atan(q.x,q.y), g=0., b=0.; if(uM<1.5){ float R=.25+.75*sqrt(uP); g=smoothstep(.16,.0,abs(r-R))+smoothstep(.10,.0,abs(r-R*.66))*.6; b=smoothstep(.05,.0,abs(r-R)); } else if(uM<2.5){ float o=min(1.,uP*3.); float R=(.55+.35*abs(cos(a*3.+uT*.5)))*o; g=smoothstep(R,R-.10,r)*.75; b=smoothstep(.05,.02,abs(r-R))+smoothstep(.24,.16,r)*.9; } else if(uM<3.5){ float o=min(1.,uP*3.); float s=cos(floor(.5+(a+uT)/1.2566)*1.2566-(a+uT))*r; g=smoothstep(.96*o,.7*o,r)*.35+smoothstep(.05,.0,abs(r-.86*o)); b=smoothstep(.03,.01,abs(r-.86*o))+smoothstep(.035,.015,abs(s-.42*o))*step(r,.80*o)+smoothstep(.03,.01,abs(r-.62*o))*.6; } else { g=smoothstep(1.,.3,r)*(.45+.35*smoothstep(.3,.8,.5+.5*sin(a*10.+uT*1.4))); b=smoothstep(.03,.0,abs(r-.80))*.8; } float so=uM>3.5?1.:1.-smoothstep(.72,1.,uP); vec3 c=mix(mix(uA,uB,r),vec3(1.,.99,.88),clamp(b,0.,1.)*.75); gl_FragColor=vec4(c,clamp(g+b,0.,1.)*so); }');
    /* kuşak: 1 tek savuruş · 2 dönen kasırga · 3 sarmalayan kurdele · 4 takım ışığı */
    const ku = M('void main(){ float y=v.y,a=v.x,g=0.,b=0.; if(uM<1.5){ float h=fract(a-uP*1.15+.5); float k=smoothstep(.0,.55,h)*step(h,.6); float w=abs(y-.5)*2.; g=k*smoothstep(1.,.2,w); b=k*smoothstep(.35,.1,w)*step(.35,h); } else if(uM<2.5){ float h=fract(a*2.-uT*1.9+y*.35); g=smoothstep(.15,.95,h)*smoothstep(0.,.2,y)*smoothstep(1.,.7,y); b=smoothstep(.80,.97,h)*g; } else if(uM<3.5){ float w=abs(y-.5-.28*sin(a*12.566+uT*4.)); g=smoothstep(.17,.05,w)*.9+.12*smoothstep(1.,.0,y); b=smoothstep(.06,.02,w); } else { float h=.5+.5*sin(a*50.3+sin(uT*.8+a*25.1)*1.5); g=smoothstep(.45,1.,h)*pow(1.-y,1.6)*.55; } float so=uM>3.5?1.:smoothstep(0.,.08,uP)*(1.-smoothstep(.75,1.,uP)); vec3 c=mix(mix(uA,uB,y),vec3(1.,.99,.9),clamp(b,0.,1.)*.8); gl_FragColor=vec4(c,clamp(g+b*.5,0.,1.)*so); }');
    const ekle = (g, m, y, o) => { const a = new THREE.Mesh(g, m); a.position.y = y; a.renderOrder = o; a.visible = false; a.frustumCulled = false; sahne.add(a); return a; }, dz = new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2), sl = new THREE.CylinderGeometry(1, 1, 1, 40, 1, true);
    G3.yer = ekle(dz, yer, .03, 5); G3.ku = ekle(sl, ku, .8, 6); G3.hy = ekle(dz, yer.clone(), .02, 4); G3.hk = ekle(sl, ku.clone(), .8, 4); G3.hy.material.uniforms.uM.value = G3.hk.material.uniforms.uM.value = 4; G3.hy.scale.setScalar(1.05); G3.hk.scale.set(.98, 1.7, .98);
    const sh = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5, r = i % 2 ? .055 : .115; sh[i ? 'lineTo' : 'moveTo'](Math.sin(a) * r, Math.cos(a) * r); } const yg = new THREE.ExtrudeGeometry(sh, { depth: .03, bevelEnabled: true, bevelSize: .014, bevelThickness: .014, bevelSegments: 2 }); G3.ym = MV.boya({ isl: 1, renk: '#ffe066' }); G3.y = new THREE.InstancedMesh(yg, G3.ym, 14); if (MV.konturEkle) MV.konturEkle(G3.y, 2.4).frustumCulled = false; G3.y.frustumCulled = false; G3.y.visible = false; sahne.add(G3.y);
  }
  const M4 = new THREE.Matrix4(), Q4 = new THREE.Quaternion(), E4 = new THREE.Euler(), P4 = new THREE.Vector3(), S4 = new THREE.Vector3(), renkler = () => { const c = window.SINIF && SINIF.liste[ESYA.sinif()]; return c ? [c.renk, c.renk2] : ['#ffb52e', '#ff7a2a']; };
  function gosteri(kod) {
    if (!k || !G3.yer) return; const g = GOS[kod]; if (!g) return; G3.g = g; G3.t = -(g.gec || .12); G3.sure = g.s; const [a, b] = renkler(); for (const m of [G3.yer, G3.ku]) { m.material.uniforms.uA.value.set(a).convertLinearToSRGB(); m.material.uniforms.uB.value.set(b).convertLinearToSRGB(); } G3.yer.material.uniforms.uM.value = g.d; G3.ku.material.uniforms.uM.value = g.k; U.uR.value.set(a); patla = .8; donH = 0; tutuyor = false; geri(); oyna(kod); duy('mutlu'); pozT = g.s + .5; if (window.SES) ses({ savasci: 'vurAgir', buyucu: 'buyu', karma: 'vur' }[ESYA.sinif()] || 'vur');
  }
  function gosteriKare(dt) {
    if (!G3.yer) return; const tam = ESYA.takim().tam, t = U.uT.value; G3.hy.visible = G3.hk.visible = tam; if (tam) { const [a, b] = renkler(); for (const m of [G3.hy, G3.hk]) { const u = m.material.uniforms; u.uT.value = t; u.uA.value.set(a).convertLinearToSRGB(); u.uB.value.set(b).convertLinearToSRGB(); } }
    G3.t += dt; const g = G3.g, p = g ? G3.t / G3.sure : 2, on = p >= 0 && p < 1; G3.yer.visible = on && g.d > 0; G3.ku.visible = on && g.k > 0; G3.y.visible = on; if (!on) return; for (const m of [G3.yer, G3.ku]) { m.material.uniforms.uP.value = p; m.material.uniforms.uT.value = t; }
    G3.yer.scale.setScalar(g.d === 1 ? 1.7 : 1.45); if (g.k === 2) { G3.ku.scale.set(1.15, 1.1, 1.15); G3.ku.position.y = .75; } else if (g.k === 3) { G3.ku.scale.set(.85, .8, .85); G3.ku.position.y = .42; } else { G3.ku.scale.set(1.15 + p * .3, .36, 1.15 + p * .3); G3.ku.position.y = .8; }
    for (let i = 0; i < 14; i++) { const u = i / 14, a = u * 6.283; let x = 0, y = 0, z = 0, s = 1 - p * p; if (g.y === 0) { x = Math.sin(a) * (.5 + p); y = .7 + Math.cos(a * 3) * .4; z = Math.cos(a) * (.5 + p); } else if (g.y === 1) { const r = .75 + .25 * Math.sin(a * 2 + p * 5); x = Math.sin(a + p * 8) * r; z = Math.cos(a + p * 8) * r; y = .15 + ((u * 3 + p * 1.6) % 1) * 1.4; } else if (g.y === 2) { const q = Math.min(1, p * 1.6); x = Math.sin(a) * (.3 + q); z = Math.cos(a) * (.3 + q); y = .1 + 1.7 * q * (1 - q) * 2 * (.6 + .4 * Math.sin(i * 7)); } else if (g.y === 3) { const q = kis(p * 1.7 - u * .6, 0, 1), w = (i % 5 - 2) * .34; x = w * q; y = .95 + Math.sin(q * 3.1) * .25 + (i % 3) * .1; z = .35 + q * 1.6; s = q <= 0 || q >= 1 ? 0 : 1; } else { const q = kis(p * 1.8 - u * .8, 0, 1); x = Math.sin(i * 2.4) * (.35 + .5 * u); z = Math.cos(i * 2.4) * (.35 + .4 * u); y = 2.3 * (1 - q) + .05; s = q <= 0 || q >= 1 ? 0 : 1.2; } E4.set(0, p * 7 + i, p * 5 + i); M4.compose(P4.set(x, y, z), Q4.setFromEuler(E4), S4.set(s, s, s)); G3.y.setMatrixAt(i, M4); } G3.y.instanceMatrix.needsUpdate = true;
  }
  function giydir() {
    if (!k) return; const G = ESYA.giyim();
    try { if (window.GIYSI && GIYSI.giydir) GIYSI.giydir(k, G); else if (window.SILAH && k.tak && G.silah) k.tak('el', SILAH.olustur(G.silah)); } catch (e) { MV.hata(e, 'canta.giydir'); }
  }
  const duy = a => { if (k && k.duygu) try { k.duygu(a); } catch (e) { } };
  const oyna = (ad, o) => { if (k) try { k.oynat ? k.oynat(ad, o) : k.anim(ad, o); } catch (e) { MV.hata(e, 'canta.oynat'); } };

  /* ═════════ sayfa ═════════ */
  const D = {}, SINIF_IK = { savasci: 'mese', buyucu: 'cicek', karma: 'cepkilic' }; let acik = false, sec = null, L = [], olc = {}, kay = 0, kayH = 0, once = null, asilCiz = null, elT = 0, kiv = [], soguk = 0;
  function sayfa() {
    if (D.kok) return; const K = D.kok = el('', '', document.body); K.id = 'canta'; el('cn-cerceve', '', K);
    D.kose = [[0, 0], [1, 0], [0, 1], [1, 1]].map(a => { const d = el('cn-kose', S.kose, K); d.style[a[0] ? 'right' : 'left'] = '-3px'; d.style[a[1] ? 'bottom' : 'top'] = '-3px'; d.style.transform = `scale(${a[0] ? -1 : 1},${a[1] ? -1 : 1})`; return d; });
    D.yuva = {}; for (const y of YUVA) { D.yuva[y] = el('cn-yuva', '', K); D.yuva[y].dataset.y = y; }
    D.sinif = {}; for (const c of ESYA.siniflar) { const q = D.sinif[c] = el('cn-sinif', '<i class="cn-hal"></i><div class="cn-mad"></div>', K), r = window.SINIF && SINIF.liste[c] || { renk: '#ffb52e', renk2: '#ff7a2a' }; q.dataset.c = c; q.style.setProperty('--r1', r.renk); q.style.setProperty('--r2', r.renk2); q.lastChild.appendChild(ikon(SINIF_IK[c], 256)); }
    D.yet = [0, 1, 2].map(i => { const q = el('cn-yet', '', K); q.dataset.i = i; return q; });
    D.durum = el('cn-durum', `<div class="cn-iki"><div class="cn-si">${S.guc}</div><div class="cn-sayi">0</div></div><div class="cn-kalpler"></div>`, K); D.sayi = D.durum.querySelector('.cn-sayi'); D.kalp = D.durum.querySelector('.cn-kalpler');
    D.panel = el('cn-panel', '', K); D.pen = el('cn-pencere', '', D.panel); D.iz = el('cn-izgara', '', D.pen); el('cn-toka', S.toka, D.panel); D.cubuk = el('cn-cubuk', '', D.panel); D.kapat = el('cn-kapat', S.kapat, K);
    for (let i = 0; i < 16; i++) { const d = el('cn-kiv', S.pir, K); d.style.display = 'none'; kiv.push({ d, t: 9 }); }
    K.addEventListener('pointerdown', bas); K.addEventListener('pointermove', surt); K.addEventListener('pointerup', birak); K.addEventListener('pointercancel', birak);
  }
  function yerles() {
    if (!acik) return; const W = innerWidth, H = innerHeight, g = MV.guvenli || { ustPx: 36, altPx: 64 }, dik = W < H, kucuk = Math.min(W, H) < 560, ust = kucuk ? 36 : g.ustPx + 14, alt = g.altPx, kn = kucuk ? 22 : 40, O = olc = { W, H, dik };
    const zw = dik ? W - 2 * kn : W * (kucuk ? .56 : .53) - kn, zh = dik ? (H - ust - alt) * .6 : H - ust - alt, ara = kucuk ? 8 : 18; O.z = { x: kn, y: ust, w: zw, h: zh }; const orta = kn + zw / 2, st = D.kok.style;
    /* iPad: sınıflar üstte, yetenekler altta · telefon: ikisi de iki yanda sütun */
    const cs = O.cs = kucuk ? 58 : Math.round(Math.min(zh * .145, 104)), ys = O.ys = kucuk ? 62 : Math.round(Math.min(zh * .19, zw * .25, 136)); let sx = kn, sw = zw, sy = ust, sh = zh;
    ESYA.siniflar.forEach((c, i) => { const q = D.sinif[c].style; q.width = q.height = cs + 'px'; q.left = (kucuk ? kn - 4 : orta + (i - 1) * cs * 1.42 - cs / 2) + 'px'; q.top = (kucuk ? ust + zh / 2 - cs / 2 + (i - 1) * (cs + 16) : ust - 2) + 'px'; });
    D.yet.forEach((d, i) => { const q = d.style; q.setProperty('--y', ys + 'px'); q.width = q.height = ys + 'px'; q.left = (kucuk ? kn + zw - ys : orta + (i - 1) * ys * 1.2 - ys / 2) + 'px'; q.top = (kucuk ? ust + zh / 2 - ys / 2 + (i - 1) * (ys + 12) : ust + zh - ys) + 'px'; });
    if (kucuk) { sx = kn + cs + 8; sw = zw - cs - ys - 18; } else { sy = ust + cs + 16; sh = zh - cs - ys - 32; }
    const b = O.b = Math.round(Math.min((sh - 2 * ara) / 3, sw * .215, 142)); st.setProperty('--b', b + 'px'); st.setProperty('--db', (kucuk ? b * .72 : Math.max(76, b * .8)) + 'px'); st.setProperty('--kp', (kucuk ? 60 : 92) + 'px');
    YUVA.forEach((y, i) => { const s = D.yuva[y].style; s.left = Math.round(i < 3 ? sx : sx + sw - b) + 'px'; s.top = Math.round(sy + sh / 2 - b / 2 + ((i % 3) - 1) * Math.min((sh - b) / 2, b * 1.3)) + 'px'; });
    const dh = Math.round(kucuk ? b * .52 : Math.max(76, b * .8) * .62), dw = Math.min(sw - 2 * b - 8, kucuk ? 999 : 300), hw = (sw - 2 * b - 2 * ara) / 2 + (kucuk ? 4 : b * .12); O.fx = sx + sw / 2; O.dy = sy + sh - dh; Object.assign(D.durum.style, { width: Math.round(dw) + 'px', height: dh + 'px', left: Math.round(O.fx - dw / 2) + 'px', top: O.dy + 'px' });
    /* pencere ve Feza */
    const pt = sy + 4, pb = O.dy + (kucuk ? 6 : 10); O.pen = { hw, ust: pt, alt: pb }; U.uP.value.set(W, H, kucuk ? 74 : 124, 0); U.uA.value.set(O.fx, pt + hw, hw, Math.max(.05, (pb - pt - hw) / hw));
    const fh = Math.min((pb - pt) * (kucuk ? .70 : .62), hw * 2 * 1.08), vh = 1.7 * H / fh, uz = vh / 2 / Math.tan(kam.fov * Math.PI / 360), ayak = pb - fh * .15; kam.aspect = W / H; kam.position.set(0, .85 + uz * .13, uz); kam.lookAt(0, .85, 0); kam.setViewOffset(W, H, W / 2 - O.fx - hw * .09, H / 2 - (ayak - fh / 2), W, H); kam.updateProjectionMatrix();
    /* kareler */
    const px = dik ? kn : W * (kucuk ? .56 : .53) + (kucuk ? 12 : 20), py = dik ? ust + zh + (kucuk ? 20 : 44) : ust + (kucuk ? 14 : 24), pw = W - px - (dik ? kn : kn), kp = kucuk ? 60 : 92, ph = H - alt - py + (kucuk ? 22 : 10); Object.assign(D.panel.style, { left: px + 'px', top: py + 'px', width: pw + 'px', height: ph + 'px' }); D.panel.style.setProperty('--gx', dik ? '0' : '80px'); D.panel.style.setProperty('--gy', dik ? '80px' : '0');
    Object.assign(D.kapat.style, { left: (W - kp - (kucuk ? 6 : 18)) + 'px', top: Math.max(36, py - kp * .42) + 'px' });
    O.iw = pw - 48; O.ih = ph - 51; O.kucuk = kucuk; st.setProperty('--k', '120px'); olcKare(); diz();
    D.kose.forEach(d => { d.style.width = d.style.height = (kucuk ? 58 : 104) + 'px'; });
  }
  /* kareler sığabildiği kadar iri; sığmazsa parmakla kayar */
  function olcKare() {
    const O = olc, N = Math.max(L.length, 1), g = O.g = O.kucuk ? 9 : 16, ms = O.kucuk ? 68 : 94, mx = O.kucuk ? 110 : 186; let iyi = 0; const w = O.iw - 24, h = O.ih - 24;
    for (let n = 2; n <= 7; n++) { const r = Math.ceil(N / n), k = Math.min((w - g * (n - 1)) / n, (h - g * (r - 1)) / r, mx); if (k > iyi) { iyi = k; O.n = n; } }
    if (iyi < ms) { O.n = Math.max(2, Math.floor((w + g) / (ms + g))); iyi = Math.min(mx, (w - 12 - g * (O.n - 1)) / O.n); }
    O.k = Math.floor(iyi); const r = Math.ceil(N / O.n), top = r * O.k + (r - 1) * g; O.gx = Math.round((O.iw - (O.k * O.n + g * (O.n - 1))) / 2); O.gy = Math.max(12, Math.round((O.ih - top) / 2)); D.kok.style.setProperty('--k', O.k + 'px');
  }
  function diz() { const O = olc; L.forEach((o, i) => { o.d.style.left = O.gx + (i % O.n) * (O.k + O.g) + 'px'; o.d.style.top = O.gy + ((i / O.n) | 0) * (O.k + O.g) + 'px'; }); O.top = O.gy * 2 + Math.ceil(L.length / O.n) * (O.k + O.g) - O.g; O.max = Math.max(0, O.top - O.ih); kay = kis(kay, 0, O.max); D.cubuk.style.display = O.max > 4 ? 'block' : 'none'; kaydir(); }
  function kaydir() { const O = olc; D.iz.style.transform = `translate3d(0,${-kay}px,0)`; if (O.max > 4) { const b = O.ih * O.ih / O.top; D.cubuk.style.height = b + 'px'; D.cubuk.style.top = 26 + (O.ih - b) * kis(kay / O.max, 0, 1) + 'px'; } }
  function doldur(d, e, yuvada) {
    d.className = (yuvada ? 'cn-yuva' : 'cn-kare') + ' n' + e.nadir + (e.takim && !yuvada ? ' tkm' : '') + (e.yeni && !yuvada ? ' yeni' : '') + (e.daha ? ' daha' : ''); let h = '<div class="cn-ic"></div>';
    if (!yuvada && (e.yeni || e.daha)) h += `<div class="cn-pir"></div><i class="cn-yil">${S.pir}</i><i class="cn-yil i">${S.pir}</i>`; if (e.daha) h += `<b class="cn-ok">${S.ok}</b>`;
    h += `<span class="cn-guc">${ESYA.puan(e)}</span>`; const dz = Math.min(3, e.duzey | 0); if (dz > 0) h += `<span class="cn-duz">${S.yil.repeat(dz)}</span>`;
    d.innerHTML = h; d.firstChild.appendChild(ikon(e.kod, 256)); if (e.takili && !yuvada) { d.classList.add('ustte'); d.insertAdjacentHTML('beforeend', `<b class="cn-tik">${S.tik}</b>`); }
  }
  function golge(d, e) { d.className = 'cn-kare yok'; d.innerHTML = '<div class="cn-ic"></div>'; d.firstChild.appendChild(ikon(e.kod, 256)); }
  const yaz = o => { const s = o.d.style.cssText; if (o.var) doldur(o.d, o); else golge(o.d, o); o.d.style.cssText = s; o.d.style.animationDelay = ''; };
  const bilgi = kod => { const e = ESYA.liste[kod], c = ESYA.kayit(kod); return Object.assign({}, e, { var: !!c, takili: (ESYA.takili(e.yuva) || {}).kod === kod, duzey: c ? c.duzey : 0, yeni: !!(c && c.yeni), daha: !!c && ESYA.daha(e) > 0 }); };
  function yuvalar() {
    const D0 = {}; for (const e of ESYA.canta()) if (ESYA.daha(e) > 0) D0[e.yuva] = 1;
    for (const y of YUVA) { const e = ESYA.takili(y), d = D.yuva[y]; if (e) { const b = bilgi(e.kod); b.daha = false; doldur(d, b, true); } else { d.className = 'cn-yuva'; d.innerHTML = '<div class="cn-ic cn-golge"></div>'; d.firstChild.appendChild(yedekIkon(y, 0)); } if (D0[y]) d.insertAdjacentHTML('beforeend', `<b class="cn-ok">${S.ok}</b>`); if (sec === y) d.classList.add('sec'); }
    seritler();
  }
  function seritler() {
    const s = ESYA.sinif(), T = window.SINIF && SINIF.liste[s], tk = ESYA.takim(); D.kok.style.setProperty('--r1', T ? T.renk : '#ffb52e'); D.kok.style.setProperty('--r2', T ? T.renk2 : '#ff7a2a'); for (const c in D.sinif) D.sinif[c].classList.toggle('sec', c === s);
    D.yet.forEach((d, i) => { const kd = T && T.yetenek[i]; if (!kd) { d.style.visibility = 'hidden'; return; } d.style.visibility = ''; let a = true; try { a = SINIF.durum(i).acik; } catch (e) { } const key = kd + a; if (d._k !== key) { d._k = key; d.dataset.k = kd; d.innerHTML = '<div class="cn-yic"></div>'; let c = null; try { c = window.IKON && IKON.yetenek && IKON.yetenek(kd, 288); } catch (e) { MV.hata(e, 'canta.yetenek'); } d.firstChild.appendChild(c ? kopya(c) : yedekIkon('buyu', 3)); if (!a) { let q = null; try { q = IKON.ad('kilit', 128); } catch (e) { } if (q) { const b = el('cn-kilit', '', d); b.appendChild(kopya(q)); } } } d.classList.toggle('kapali', !a); d.classList.toggle('cift', i === 0 && tk.tam); });
    for (const y of ['baslik', 'zirh', 'pelerin']) { const e = ESYA.takili(y); D.yuva[y].classList.toggle('takim', !!(e && e.takim)); D.yuva[y].classList.toggle('tam', tk.tam); }
  }
  const kopya = c => { if (!(c instanceof HTMLCanvasElement)) return c; const y = document.createElement('canvas'); y.width = c.width; y.height = c.height; y.getContext('2d').drawImage(c, 0, 0); return y; };
  function kareler(can) {
    D.iz.innerHTML = ''; L = Object.keys(ESYA.liste).filter(a => { const e = ESYA.liste[a]; return e.yuva === sec && ESYA.uygun(e) && (e.nereden !== 'eski' || ESYA.var(a)); }).map(bilgi); olcKare();
    L.forEach((o, i) => { o.d = el('', '', D.iz); yaz(o); o.d.dataset.k = o.kod; if (can) { o.d.classList.add('gel'); o.d.style.animationDelay = i * .025 + 's'; } }); diz();
  }
  function tazele() { L.forEach((o, i) => { const b = bilgi(o.kod); if (b.daha !== o.daha || b.takili !== o.takili || b.yeni !== o.yeni || b.duzey !== o.duzey) { b.d = o.d; L[i] = b; yaz(b); } }); }
  let eskiG = 0, eskiK = 0, gosG = 0;
  function durumYaz(ilk) {
    const t = ESYA.toplam(); if (5 + t.kalp !== eskiK || ilk) { D.kalp.innerHTML = ''; for (let i = 0; i < Math.min(12, 5 + t.kalp); i++) { const d = el(!ilk && i >= eskiK ? 'yn' : '', S.kalp, D.kalp); if (d.className) ses('kalp'); } eskiK = 5 + t.kalp; }
    const gG = Math.round(t.guc); if (ilk) { gosG = gG; D.sayi.textContent = gG; } else if (gG !== eskiG) { D.sayi.classList.remove('art'); void D.sayi.offsetWidth; if (gG > eskiG) D.sayi.classList.add('art'); } eskiG = gG;
  }

  /* ═════════ takma anı ═════════ */
  const POZ = { silah: ['vur1', 'vur3'], baslik: ['sevin1'], zirh: ['sevin2', 'sevin1'], pelerin: ['sevin3'], tilsim: ['kaldir', 'sevin1'], buyu: ['buyu'] }; let pozN = 0;
  function tak(kod, x, y) {
    const e = ESYA.liste[kod]; if (!e || soguk > 0 || !ESYA.var(kod)) return; soguk = .16; const i = L.findIndex(o => o.kod === kod), kr = L[i], ik = ikon(kod, 256), ye = D.yuva[e.yuva].getBoundingClientRect(); if (x === undefined && kr) { const r = kr.d.getBoundingClientRect(); x = r.left + r.width / 2; y = r.top + r.height / 2; }
    const iyi = ESYA.daha(e) > 0, tam0 = ESYA.takim().tam; ESYA.tak(kod, { elle: true }); ESYA.goruldu(kod); tazele();
    /* uçan eşya: kareden Feza'ya */
    const h = el('cn-hayalet', '<div class="cn-ic"></div>', D.kok), O = olc, k2 = O.k / 2; h.firstChild.appendChild(ik); const hx = O.fx, hy = (O.pen.ust + O.pen.alt) / 2;
    const son = () => { h.remove(); yuvalar(); D.yuva[e.yuva].classList.add('tak'); setTimeout(() => D.yuva[e.yuva].classList.remove('tak'), 520); giydir(); patla = 1; U.uR.value.set(NR[e.nadir]); serp(hx, hy, 16, O.b * 1.5); serp(ye.left + ye.width / 2, ye.top + ye.height / 2, 0); donH = 0; tutuyor = false; geri(); const P = POZ[e.yuva] || ['sevin1']; let an = P[pozN++ % P.length]; try { const z = e.yuva === 'silah' && window.SILAH && SILAH.vurus[e.kod] && SILAH.vurus[e.kod].zincir; if (z && z.length) an = z[z.length - 1].anim || an; } catch (x) { } oyna(an); pozT = 1.7; duy('mutlu'); ses(e.nadir >= 3 ? 'esyaNadir' : 'tak'); durumYaz(); if (!tam0 && ESYA.takim().tam) takimAni(); else if (iyi && e.nadir >= 2) soz('yeniesya2'); };
    if (h.animate) { const a = h.animate([{ transform: `translate(${x - k2}px,${y - k2}px) scale(1)` }, { transform: `translate(${(x + hx) / 2 - k2}px,${Math.min(y, hy) - O.k * .9 - k2}px) scale(1.35)`, offset: .5 }, { transform: `translate(${hx - k2}px,${hy - k2}px) scale(.7)` }], { duration: 260, easing: 'ease-in' }); a.onfinish = son; a.oncancel = son; } else son();
    if (kr) { kr.d.classList.remove('gel'); void kr.d.offsetWidth; kr.d.classList.add('gel'); }
    if (navigator.vibrate && !MV.sessiz) try { navigator.vibrate(12); } catch (x) { }
  }
  /* üç parça tamam: yuvalar sırayla çakar, Feza pozunu verir, birinci yetenek parlar */
  function takimAni() { const [a] = renkler(); U.uR.value.set(a); patla = 1.6; ses('esyaNadir'); ['baslik', 'zirh', 'pelerin'].forEach((y, i) => setTimeout(() => { if (!acik) return; const r = D.yuva[y].getBoundingClientRect(); D.yuva[y].classList.remove('tak'); void D.yuva[y].offsetWidth; D.yuva[y].classList.add('tak'); serp(r.left + r.width / 2, r.top + r.height / 2, 5, 90); ses('kalp'); }, 160 + i * 190)); setTimeout(() => { if (!acik) return; oyna('poz_' + ESYA.sinif()); duy('mutlu'); pozT = 2.2; const r = D.yet[0].getBoundingClientRect(); D.yet[0].classList.remove('bas2'); void D.yet[0].offsetWidth; D.yet[0].classList.add('bas2'); serp(r.left + r.width / 2, r.top + r.height / 2, 8, 90); }, 800); }
  function sinifSec(c) {
    if (soguk > 0) return; const q = D.sinif[c]; q.classList.remove('bas2'); void q.offsetWidth; q.classList.add('bas2'); if (c !== ESYA.sinif()) { gorul(); if (window.SINIF && SINIF.sec) try { SINIF.sec(c); } catch (e) { MV.hata(e, 'canta.sinif'); } else KAYIT.oku().sinif = c; soguk = .3; sec = 'silah'; kay = 0; eskiT(); giydir(); yuvalar(); kareler(true); durumYaz(); }
    const [a] = renkler(), r = q.getBoundingClientRect(); U.uR.value.set(a); patla = 1.2; serp(r.left + r.width / 2, r.top + r.height / 2, 8, 90); serp(olc.fx, (olc.pen.ust + olc.pen.alt) / 2, 8, olc.b * 1.4); ses('tak'); G3.t = 9; geri(); oyna('poz_' + c); duy('mutlu'); pozT = 2; if (window.ANLATICI) ANLATICI.soyle('sec_' + c, { hemen: true });
  }
  const eskiT = () => ESYA.tazele && ESYA.tazele();
  function yetGoster(i) { const d = D.yet[i]; if (d.classList.contains('kapali')) { d.classList.remove('sars'); void d.offsetWidth; d.classList.add('sars'); return ses('sek', { guc: .5 }); } if (soguk > 0) return; soguk = .35; d.classList.remove('bas2'); void d.offsetWidth; d.classList.add('bas2'); gosteri(d.dataset.k); }
  function geri() { don = Math.atan2(Math.sin(don), Math.cos(don)); bosta = 9; }
  function serp(x, y, n, r) { let i = 0; for (const p of kiv) { if (i >= n) break; if (p.t < p.s) continue; const a = i / n * 6.283 + Math.random() * .4, v = (r || 100) * (1.1 + Math.random()); p.x = x; p.y = y; p.vx = Math.cos(a) * v * 1.7; p.vy = Math.sin(a) * v * 1.7 - 90; p.t = 0; p.s = .55 + Math.random() * .35; p.b = .7 + Math.random() * .9; p.d.style.display = 'block'; i++; } }

  /* ═════════ parmak ═════════ */
  let P = null; const icinde = (r, x, y, p) => x > r.left - p && x < r.right + p && y > r.top - p && y < r.bottom + p;
  function bas(ev) {
    ev.preventDefault(); if (P) return; const x = ev.clientX, y = ev.clientY, t = ev.target; P = { id: ev.pointerId, x, y, x0: x, y0: y, t: performance.now(), tur: '' }; try { D.kok.setPointerCapture(ev.pointerId); } catch (e) { } elT = -4; elGizle();
    if (t.closest('.cn-kapat') || icinde(D.kapat.getBoundingClientRect(), x, y, 4)) { P.tur = 'kapat'; D.kapat.classList.add('bas'); return; }
    const kr = t.closest('.cn-kare'); if (kr && kr.classList.contains('yok')) { P.tur = 'liste'; P.kay0 = kay; kayH = 0; kr.classList.remove('sars'); void kr.offsetWidth; kr.classList.add('sars'); ses('sek', { guc: .5 }); return; } if (kr) { P.tur = 'kare'; P.d = kr; P.kod = kr.dataset.k; P.kay0 = kay; kayH = 0; kr.classList.add('bas'); return; }
    const sn = t.closest('.cn-sinif'); if (sn) { P.tur = 'sinif'; P.c = sn.dataset.c; sinifSec(P.c); return; } const yt = t.closest('.cn-yet'); if (yt) { P.tur = 'yet'; yetGoster(+yt.dataset.i); return; }
    const yv = t.closest('.cn-yuva'); if (yv) { P.tur = 'yuva'; P.y = y; P.yv = yv.dataset.y; return; }
    if (t.closest('.cn-panel')) { P.tur = 'liste'; P.kay0 = kay; kayH = 0; return; }
    const z = olc.z; if (x > z.x && x < z.x + z.w && y > z.y && y < z.y + z.h) { P.tur = 'feza'; tutuyor = true; donH = 0; P.d0 = don; }
  }
  function surt(ev) {
    if (!P || ev.pointerId !== P.id) return; const x = ev.clientX, y = ev.clientY, dx = x - P.x0, dy = y - P.y0, hy = y - P.y, hx = x - P.x; P.x = x; P.y = y; const uz = Math.hypot(dx, dy);
    if (P.tur === 'kare' && uz > 12) { P.d.classList.remove('bas'); const dikey = Math.abs(dy) > Math.abs(dx) * 1.2, yukari = olc.dik && olc.max < 5; if (dikey && olc.max > 4 && performance.now() - P.t < 260 && !yukari) P.tur = 'liste'; else tut(); }
    if (P.tur === 'liste') { kay = P.kay0 - dy; if (kay < 0) kay *= .35; if (kay > olc.max) kay = olc.max + (kay - olc.max) * .35; kayH = -hy * 60; kaydir(); }
    if (P.tur === 'tasi') { P.h.style.transform = `translate(${x - olc.k * .5}px,${y - olc.k * .62}px) scale(1.2)`; const ic = hedefte(x, y); if (ic !== P.ic) { P.ic = ic; D.yuva[P.e.yuva].classList.toggle('birak', true); patla = ic ? .5 : patla; } }
    if (P.tur === 'feza') { don = P.d0 + dx / olc.b * 1.25; donH = hx * 60 / olc.b * 1.25; }
  }
  function tut() { P.tur = 'tasi'; P.e = ESYA.liste[P.kod]; P.d.classList.add('tut'); P.h = el('cn-hayalet', '<div class="cn-ic"></div>', D.kok); P.h.firstChild.appendChild(ikon(P.kod, 256)); D.yuva[P.e.yuva].classList.add('birak'); ses('esya'); duy('saskin'); }
  function hedefte(x, y) { const z = olc.z; return (x > z.x - 10 && x < z.x + z.w && y > z.y - 10 && y < z.y + z.h) || icinde(D.yuva[P.e.yuva].getBoundingClientRect(), x, y, 30); }
  function birak(ev) {
    if (!P || ev.pointerId !== P.id) return; const p = P; const iptal = ev.type === 'pointercancel', az = Math.hypot(p.x - p.x0, p.y - p.y0) < 14;
    if (p.tur === 'kapat') { D.kapat.classList.remove('bas'); P = null; if (!iptal) kapat(); return; }
    if (p.tur === 'kare') { p.d.classList.remove('bas'); if (!iptal) tak(p.kod); }
    if (p.tur === 'yuva' && !iptal && az) filtre(p.yv);
    if (p.tur === 'tasi') { p.h.remove(); p.d.classList.remove('tut'); D.yuva[p.e.yuva].classList.remove('birak'); duy('normal'); if (!iptal && hedefte(p.x, p.y)) tak(p.kod, p.x, p.y); else ses('sek'); }
    if (p.tur === 'feza') { tutuyor = false; bosta = 0; if (az && !iptal) { const S3 = ['sevin1', 'sevin2', 'sevin3']; oyna(S3[pozN++ % 3]); pozT = 1.7; donH = 0; geri(); ses('zipla'); serp(p.x, p.y, 6, 60); } }
    P = null;
  }
  function filtre(y) { gorul(); if (y === sec) return ses('tik'); sec = y; ses('esya'); kay = 0; yuvalar(); kareler(true); }
  function gorul() { for (const o of L) if (o.yeni) ESYA.goruldu(o.kod); }
  /* açılınca: en yeni eşyanın türü; yoksa daha iyisi olan; yoksa silah */
  function ilkTur() { let y = null; for (const e of ESYA.canta()) { const b = bilgi(e.kod); if (b.yeni && b.daha) return e.yuva; if (b.yeni || b.daha) y = y || e.yuva; } return y || 'silah'; }
  function elGizle() { if (D.el) { D.el.remove(); D.el = null; } }

  /* ═════════ kare ═════════ */
  function herKare(dt) {
    if (!acik) return; U.uT.value += dt; soguk -= dt; patla = Math.max(0, patla - dt * 1.25); { const q = Math.min(1, patla); U.uPat.value = q * q * (3 - 2 * q); }
    if (!tutuyor) { bosta += dt; don += donH * dt; donH *= Math.exp(-2.4 * dt); if (bosta > 3.2) { don = Math.atan2(Math.sin(don), Math.cos(don)); don *= Math.exp(-(bosta > 8 ? 9 : 2.5) * dt); } }
    if (pozT > 0) { pozT -= dt; if (pozT <= 0) duy('normal'); }
    if (k) { k.grup.rotation.y = don; try { k.guncelle(dt, 0, 0); } catch (e) { MV.hata(e, 'canta.k'); } }
    kaide.rotation.y = don; try { gosteriKare(dt); } catch (e) { MV.hata(e, 'canta.gosteri'); }
    if (!P || P.tur !== 'liste') { if (Math.abs(kayH) > 4) { kay += kayH * dt; kayH *= Math.exp(-4 * dt); } const h = kis(kay, 0, olc.max || 0); if (h !== kay) { kay = Math.abs(h - kay) < .5 ? h : MV.yak(kay, h, 14, dt); kayH *= .8; } if (kay !== herKare.k) { herKare.k = kay; kaydir(); } }
    if (gosG !== eskiG) { const f = eskiG - gosG; gosG = Math.abs(f) < .6 ? eskiG : gosG + f * (1 - Math.exp(-9 * dt)); D.sayi.textContent = Math.round(gosG); }
    for (const p of kiv) if (p.t < p.s) { p.t += dt; if (p.t >= p.s) { p.d.style.display = 'none'; continue; } p.vy += 320 * dt; p.vx *= .97; p.x += p.vx * dt; p.y += p.vy * dt; const q = p.t / p.s; p.d.style.transform = `translate(${p.x - 17}px,${p.y - 17}px) rotate(${p.t * 260}deg) scale(${p.b * (1 - q * q)})`; }
    /* gösteren el: daha iyi eşya dururken dokunulmazsa */
    if (!P) { elT += dt; if (elT > (D.elIlk || 0) && !D.el) { const o = L.find(o => o.daha) || !D.elIlk && L.find(o => o.yeni && !o.takili); if (o && +o.d.offsetTop < olc.ih + kay - olc.k * .6) { D.el = el('cn-el', S.el, o.d); D.el.style.left = '48%'; D.el.style.top = '52%'; D.elIlk = 2.6; } } }
  }
  function ciz() { const r = KAYIP.renderer; if (r && !MV.kayip) try { r.render(sahne, kam); } catch (e) { MV.hata(e, 'canta.ciz'); } }

  async function ac(yuva) {
    if (acik) return; acik = true; sayfa(); sec = typeof yuva === 'string' && Y[yuva] ? yuva : ilkTur(); kay = 0; don = 0; donH = 0; elT = 0; bosta = 0; D.kok.classList.add('acik'); document.documentElement.classList.add('canta-acik');
    once = KAYIP.durumu; asilCiz = KAYIP.ciz; KAYIP.ciz = ciz; KAYIP.git('canta'); ses('sandik'); yerles(); yuvalar(); kareler(true); durumYaz(true); ciz();
    if (!kuruldu) kuruldu = kur(); await kuruldu; if (!acik) return; giydir(); patla = .7; oyna('poz_' + ESYA.sinif()); pozT = 1.8; if (L.some(o => o.daha || o.yeni && !o.takili)) { const q = KAYIT.oku().ders; if ((q.sz_canta_ders || 0) < 2) { q.sz_canta_ders = (q.sz_canta_ders || 0) + 1; KAYIT.yaz(); soz('canta_ders'); } }
  }
  function kapat() {
    if (!acik) return; acik = false; P = null; elGizle(); gorul(); D.kok.classList.remove('acik'); document.documentElement.classList.remove('canta-acik'); for (const p of kiv) { p.t = 9; p.d.style.display = 'none'; } if (asilCiz) KAYIP.ciz = asilCiz; asilCiz = null; ses('kapi'); KAYIP.git(once && once !== 'canta' ? once : 'oyun'); OLAY.emit('cantaKapandi');
  }
  window.CANTA = { ac, kapat, get acik() { return acik; }, ikon, svg: ad => S[ad] || '', yedekIkon, NR, tak: kod => acik ? tak(kod) : ESYA.tak(kod), hazirla: () => kuruldu || (sayfa(), kuruldu = kur()), get k() { return k; } };
  if (![...document.querySelectorAll('link')].some(l => /canta\.css/.test(l.href))) { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = (window.MV_KOK || '') + (MV.surum ? 'canta.css?s=' + MV.surum : 'canta.css'); document.head.appendChild(l); }
  KAYIP.sistem('canta', { sira: 82, herKare, boyut: yerles }); addEventListener('keydown', e => { if (e.repeat) return; if (acik && (e.key === 'Escape' || e.key === 'i' || e.key === 'I')) { e.stopImmediatePropagation(); kapat(); } }, true);
})();
