/* KILIC: Feza'nın tek tahta kılıcı, 11 basamak: kilic0 (oyuncak tahta) … kilic10 (Şafak Kılıcı). Işın kılıcı DEĞİL: oymalı tahta; ışık yalnız oymaların içinden sızar. Sahibi: kilic.
   SILAH.olustur('kilic'+n, {yuz}) öbür silahlar gibi çalışır (tek ağ + çizgi + hale). KILIC.kod(n) · KILIC.simdi() takılacak kod (KAYIT.isaretSay)
   Dönen nesnede ek olarak: o.n · o.oy(u) son işaretin çizgisi 0..1 (1 = tamam) · o.yer(i, v) i'inci işaretin (0..n; n = sıradakinin boş yeri) ortası · o.isaretR işaretin yarıçapı · o.isit(k) oymaların ışığı 0..1,6 (1 = olağan)
   Her kılıçta sıradaki işaretin yeri boş durur: KILIC.isaretYeri(n, kılıç?) → {x,y,z,r} n'inci işaretin (1..10) o kılıçtaki yeri (kılıç verilmezse kazınacağı kılıç: kilic(n-1))
   Boş yere kazımak: SILAH.olustur('kilic'+(n-1), {yuz:true, yeni:true}) → yeni işaret çizgisiz gelir; SILAH.oy(k 0..1, kılıç?) ilerletir
   Hazır sahne: const s = KILIC.sahne(n) → {grup (yüzü +z, kabza 0,0,0, uç +y), boy, yer (Vector3: yeni işaretin ortası), ciz(u) 0..1, uc(v) kalemin değdiği yer (grup içinde), buyu(t) 0..1 eski kılıç yeni kılığa büyür, guncelle(dt), bosalt()}
   KILIC.yol[isaret] = {cizgi:[[[x,y],…],…] (-1..1), renk}: işaret şekilleri (ikon ve çizim de kullanabilir) */
(function () {
  'use strict';
  const PI = Math.PI, TAU = PI * 2, sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, pow = Math.pow, V = (x, y, z) => new THREE.Vector3(x, y, z), kis = MV.kis, yum = MV.yum;
  const { boru: B, torna: L, top: O, kristal: X, kabartma: A, yaprak: Y, kivrim, yildizN } = SILAH.Yap;

  /* ═════════ ON İŞARETİN ÇİZGİLERİ (-1..1, y yukarı; çizim sırasıyla) ═════════ */
  const egri = (N, n) => new THREE.SplineCurve(N.map(p => new THREE.Vector2(p[0], p[1]))).getPoints(n || N.length * 6).map(p => [p.x, p.y]);
  const yayC = (x, y, r, a0, a1, n = 18, r1 = r) => { const Q = []; for (let i = 0; i <= n; i++) { const t = i / n, a = a0 + (a1 - a0) * t, R = r + (r1 - r) * t; Q.push([x + cos(a) * R, y + sin(a) * R]); } return Q; };
  const YOL = (() => {
    const y = {}, ay = Q => Q.map(p => [-p[0], p[1]]);
    y.yaprak = [egri([[.10, -.98], [.02, -.78], [0, -.58]], 6), egri([[0, -.58], [.46, -.36], [.62, .06], [.40, .52], [0, .98]], 22), egri([[0, .98], [-.40, .52], [-.62, .06], [-.46, -.36], [0, -.58]], 22), [[0, -.58], [0, .58]], [[0, -.28], [.32, .0]], [[0, -.28], [-.32, .0]], [[0, .06], [.27, .32]], [[0, .06], [-.27, .32]]];
    y.dalga = [egri([[-.95, -.42], [-.62, -.22], [-.40, .22], [.02, .62], [.50, .52], [.70, .16], [.52, -.12], [.24, -.06], [.20, .18], [.38, .24]], 40), egri([[-.95, -.74], [-.55, -.52], [-.12, -.74], [.32, -.52], [.66, -.70], [.95, -.52]], 26)];
    y.ruzgar = [egri([[-.95, .12], [-.3, .16], [.42, .14], [.80, .38], [.66, .74], [.32, .72], [.30, .46], [.50, .44]], 34), egri([[-.72, .52], [-.30, .56], [-.04, .70], [-.10, .92], [-.32, .90]], 16), egri([[-.72, -.24], [.0, -.20], [.56, -.26], [.80, -.54], [.58, -.84], [.28, -.74], [.36, -.52]], 30)];
    y.dag = [[[-.96, -.62], [-.30, .56], [.02, -.02], [.36, .92], [.96, -.62]], [[-.96, -.62], [.96, -.62]], [[.12, .28], [.28, .14], [.38, .34], [.52, .14], [.66, .20]], [[-.46, .26], [-.30, .10], [-.12, .22]]];
    y.kar = []; for (let i = 0; i < 6; i++) { const a = PI / 2 - i * PI / 3, c = cos(a), s = sin(a), q = (r, b) => [c * r + cos(a + b) * .30, s * r + sin(a + b) * .30]; y.kar.push([[0, 0], [c * .98, s * .98]], [q(.50, .85), [c * .50, s * .50], q(.50, -.85)]); } y.kar.push(yayC(0, 0, .24, PI / 2, PI / 2 + TAU, 12));
    y.bulut = [[[.62, -.50], [-.62, -.50]], yayC(-.60, -.14, .36, -PI / 2, -PI * 1.62, 14), yayC(-.12, .26, .44, PI * .98, PI * .22, 16), yayC(.46, .08, .36, PI * .62, -PI * .16, 12), yayC(.66, -.22, .28, PI * .36, -PI * .5, 10), egri([[-.38, -.12], [-.10, .06], [.14, -.10], [.02, -.26], [-.10, -.14]], 16), [[-.42, -.70], [-.48, -.94]], [[0, -.70], [-.06, -.94]], [[.42, -.70], [.36, -.94]]];
    y.goz = [egri([[-.96, 0], [-.50, .42], [0, .56], [.50, .42], [.96, 0]], 22), egri([[.96, 0], [.50, -.42], [0, -.56], [-.50, -.42], [-.96, 0]], 22), yayC(0, 0, .33, PI / 2, PI / 2 + TAU, 22), yayC(0, 0, .09, 0, TAU, 8), [[0, .74], [0, .98]], [[.42, .66], [.54, .88]], [[-.42, .66], [-.54, .88]]];
    y.alev = [egri([[.02, -.96], [-.46, -.80], [-.64, -.34], [-.44, .10], [-.12, .44], [-.06, .98]], 26), egri([[-.06, .98], [.30, .66], [.34, .26], [.50, .42], [.66, -.08], [.52, -.70], [.02, -.96]], 28), egri([[.0, -.72], [-.28, -.50], [-.18, -.12], [.06, .16], [.16, -.16], [.30, -.46], [.0, -.72]], 24)];
    y.tuy = [egri([[-.52, -.98], [-.30, -.50], [.02, .10], [.38, .70]], 20), egri([[-.34, -.56], [-.56, -.10], [-.42, .44], [.02, .84], [.52, .98]], 22), egri([[.52, .98], [.72, .44], [.50, -.10], [.10, -.46], [-.34, -.56]], 22), [[-.16, -.24], [-.40, .04]], [[-.16, -.24], [.22, -.24]], [[.06, .16], [-.20, .46]], [[.06, .16], [.46, .12]], [[.24, .46], [.10, .70]], [[.24, .46], [.56, .44]]];
    const yl = []; for (let i = 0; i <= 10; i++) { const a = PI / 2 - i * PI / 5, r = i % 2 ? .34 : .80; yl.push([cos(a) * r, sin(a) * r]); } y.yildiz = [yl, yayC(0, 0, .15, PI / 2, PI / 2 + TAU, 12)]; for (let i = 0; i < 5; i++) { const a = -PI / 2 + i * TAU / 5; y.yildiz.push([[cos(a) * .58, sin(a) * .58], [cos(a) * .96, sin(a) * .96]]); }
    return y;
  })();
  /* işaretlerin sırası ve rengi ortak tablodan; tablo yoksa çizgilerin kendi sırası */
  const RNK = { yaprak: '#7dff7a', dalga: '#4fe6ff', ruzgar: '#fff04a', dag: '#b48cff', kar: '#c4f4ff', bulut: '#ffa6d6', goz: '#ffd98a', alev: '#ff3d4e', tuy: '#4dffc0', yildiz: '#ffffff' };
  const SIRA = window.DIYAR && DIYAR.sira ? DIYAR.sira.map(a => DIYAR[a].isaret) : Object.keys(YOL), RENK = SIRA.map(a => RNK[a] || '#ffe08a'), RC = RENK.map(r => new THREE.Color(r));
  const KILIC = window.KILIC = { yol: {}, sira: SIRA, renk: RENK, kod: n => 'kilic' + kis(n | 0, 0, 10), simdi: () => KILIC.kod(window.KAYIT && KAYIT.isaretSay ? KAYIT.isaretSay() : 0) };
  for (const a in YOL) KILIC.yol[a] = { cizgi: YOL[a], renk: RNK[a] };

  /* oyma dokusu: 4×4 hücre; R: çizgiye uzaklık, G: çizgi üstünde kaçıncı an (0..1). Bir kez, ilk kılıçta kurulur */
  const HU = 128, HK = 1.28; let doku = null; const DOKU = { value: null };
  function dokuKur() {
    if (doku) return doku; const D = new Uint8Array(HU * HU * 16 * 4); for (let i = 0; i < 16; i++) {
      const y = YOL[SIRA[i]], S = []; if (y) { let T = 0; for (const q of y) for (let j = 1; j < q.length; j++) { const a = q[j - 1], b = q[j], u = Math.hypot(b[0] - a[0], b[1] - a[1]); S.push(a[0], a[1], b[0] - a[0], b[1] - a[1], u * u || 1e-6, T, u); T += u; } for (let j = 0; j < S.length; j += 7) { S[j + 5] /= T; S[j + 6] /= T; } }
      const ox = i % 4 * HU, oy = (i >> 2) * HU; for (let v = 0; v < HU; v++) for (let u = 0; u < HU; u++) { const px = ((u + .5) / HU * 2 - 1) * HK, py = ((v + .5) / HU * 2 - 1) * HK; let en = 9, g = 0; for (let j = 0; j < S.length; j += 7) { const ax = px - S[j], ay = py - S[j + 1]; let t = (ax * S[j + 2] + ay * S[j + 3]) / S[j + 4]; t = t < 0 ? 0 : t > 1 ? 1 : t; const dx = ax - S[j + 2] * t, dy = ay - S[j + 3] * t, d = dx * dx + dy * dy; if (d < en) { en = d; g = S[j + 5] + S[j + 6] * t; } } const k = ((oy + v) * HU * 4 + ox + u) * 4; D[k] = 255 * max(0, 1 - Math.sqrt(en) / .32); D[k + 1] = 255 * g; D[k + 3] = 255; }
    }
    doku = new THREE.DataTexture(D, HU * 4, HU * 4); doku.magFilter = THREE.LinearFilter; doku.minFilter = THREE.LinearMipmapLinearFilter; doku.generateMipmaps = true; doku.anisotropy = 4; doku.userData = { ortak: true }; doku.needsUpdate = true; DOKU.value = doku; return doku;
  }

  /* ═════════ BOYA: silah boyasının üstüne "agiz" (oymalı kılıç tahtası) ═════════ */
  const ZU = { value: 0 }; SILAH.TUR.agiz = 13; SILAH.TUR.gokkusagi = 14;
  const BAS = `
  vec2 kOy(vec2 q,float i){ vec2 h=vec2(mod(i,4.),floor(i*.25+.001)); return texture2D(uOy,(h+clamp(q/${HK.toFixed(2)}*.5+.5,.01,.99))*.25).rg; }`;
  const DESEN = `
  float tu=floor(vU.x*.5+.001), u=vU.x-tu*2., v=vU.y; vec3 c0=c;
  if(tu==13.){
    float fs=p.z<0.?-1.:1.; vec2 q=vec2(p.x*fs,p.y);
    float w=gr(vec2(p.x*5.+3.,p.y*1.1+fs*4.)), dm=gr(vec2(p.x*60.+w*7.,p.y*2.8+fs*7.)), hl=abs(fract(p.x*13.+w*1.6+fs*.2)-.5);     // damar ve yıl halkaları
    vec3 ko=c*vec3(.60,.43,.40); c=mix(mix(ko,c,.42),c*1.07+.012,smoothstep(.20,.66,dm)); c=mix(ko,c,smoothstep(.01,.16,hl)*.45+.55);
    c=mix(c,c*vec3(1.10,1.02,.86)+vec3(.03,.012,0.),uCila*.6); isl=.05+.06*uCila; duz=.30;                                   // geniş düz yüz ışıkta bembeyaz kesilmesin
    float cu=ks(.80,u)-ks(.89,u), ic=1.-smoothstep(.60,.70,u);                                                      // kenar yivi
    vec3 al=mix(vec3(.95,.46,.06),vec3(1.,.86,.36),smoothstep(-.5,.7,normalize(vN).y+.35*sin(p.y*9.)));
    c=mix(c,mix(c*vec3(.36,.25,.26),al,uAltin),cu*max(.55*step(1.5,uN),uAltin)); if(uN>9.5){ float ak=cu*smoothstep(.75,1.,sin(p.y*7.-uT*2.4)); c=mix(c,vec3(1.,.97,.72),ak*.8); duz=max(duz,ak*.7); }
    c=mix(c,c*mix(vec3(1.),vec3(.56,.34,.30),uCila),ic*step(1.5,uN)); { float kn2=smoothstep(.70,.74,u)*smoothstep(.55,1.,uAltin); c=mix(c,al,kn2*.88*uAltin); isl=max(isl,kn2); }   // ortası koyu ballı tahta, çerçevesi altın
    if(uN>.5){
      float t=(q.y-uYer.x)/uYer.y, i0=floor(t), i=i0, en=9.; vec2 m=vec2(0.);
      for(int k=-1;k<=1;k++){ float j=i0+float(k); if(j<0.||j>=uN) continue; vec2 o=vec2((mod(j,2.)<.5?-1.:1.)*uYer.z,uYer.x+(j+.5)*uYer.y), d=(q-o)/uYer.w; float r=length(d); if(r<en){ en=r; i=j; m=d; } }
      if(en<1.75){
        vec2 a=kOy(m,i), b=kOy(m+vec2(.045,-.045),i); float de=(1.-a.r)*.32, son=step(uN-1.5,i), cz=son>.5?ks(-uCiz-.004,-a.g):1.; if(uCiz>=1.) cz=1.; if(son>.5&&uCiz<=0.) cz=0.;
        float dw=max(px/uYer.w*.8,.004), kal=max(.112,dw*.66), ick=max(.066,dw*.60), oi=(1.-smoothstep(ick-dw*.7,ick+dw*.7,de))*cz, oy=(1.-smoothstep(kal-dw*.7,kal+dw*.7,de))*cz, kn=(1.-smoothstep(kal+.02,kal+.10,de))*cz;
        float eg=(b.r-a.r)*3.2; vec3 ir=uIR[int(i)]; if(i>7.5&&i<8.5) ir=clamp(abs(fract(m.y*.42+.52+vec3(0.,.67,.33))*6.-3.)-1.,.12,1.); float nf=.80+.20*sin(uT*2.1+i*1.7), hs_=son*max(0.,uTaze);
        float yk=clamp(eg*1.3,-1.,1.);                                                                                    // oyuğun ışığa bakan ve bakmayan duvarı
        c=mix(c,min(c*1.5+.09,1.),max(-yk,0.)*kn*(1.-oy)*.85); c=mix(c,c*vec3(.30,.18,.20),max(kn*(1.-oy)*.45,0.)*step(0.,yk));
        vec3 dv=c0*vec3(.20,.11,.13)+ir*.10*uIsi; dv=mix(dv,c0*vec3(.62,.44,.36)+ir*.22*uIsi,max(yk,0.)); c=mix(c,dv,oy); duz=max(duz,oy*.9);
        vec3 is=mix(ir,vec3(1.,1.,.92),(1.-smoothstep(0.,ick*.9,de))*(.45+.4*hs_)); c=mix(c,is*min(1.,.55+.45*uIsi*nf),oi*min(1.,.45+uIsi*.55));
        c+=ir*a.r*a.r*((.17+.16*uCila)*nf*uIsi+.30*hs_)*cz*(1.-oi);                                                      // tahtaya vuran ışık
        if(son>.5&&uCiz>0.&&uCiz<1.){ float uc=1.-smoothstep(0.,.05,abs(a.g-uCiz)); float sc=uc*(1.-smoothstep(.02,.20,de)); c=mix(c,vec3(1.,.95,.70),sc); duz=max(duz,sc); }
      }
    }
  }
  else if(tu==1.){ float w=gr(vec2(p.x*7.+3.,p.y*1.7))*.9; float g=gr(vec2(p.x*30.+w*7.+p.z*9.,p.y*2.6)); c=mix(c*vec3(.70,.58,.56),c*1.06+.012,smoothstep(.18,.62,g)); isl=.25+.4*uCila; }
  else if(tu==2.){ float s=fract(v+u); float k=min(s,1.-s); c=mix(c*vec3(.40,.32,.42),c*(.92+.22*sin(s*3.14)),ks(.13,k)); isl=.35; }
  else if(tu==3.){ float n=.5+.5*sin(uT*2.3-p.y*5.+p.x*3.); c=mix(c,min(c*1.2+.14,1.),.2+.45*n+uPar*.4); duz=.62; isl=.7; }
  else if(tu==4.){ float n=.5+.5*sin(uT*2.2+p.y*4.); vec3 q=normalize(vN); float f=.5+.5*q.x*.6+.3*q.y; c=mix(c*vec3(.50,.40,.78),min(c*1.35+.10,1.),f); c+=c0*(.08+.12*n+.4*uPar); isl=1.; duz=.25; }
  else if(tu==5.){ float f=.5+.5*normalize(vN).y; c=mix(c*vec3(.74,.46,.34),min(c*1.12+.03,1.),smoothstep(.15,.8,f)); isl=1.; }
  else if(tu==6.){ float d=abs(u-.5); c=mix(c*vec3(.50,.62,.50),c,smoothstep(.0,.45,v)); isl=.3; }
  else if(tu==7.){ float d=abs(fract(u*2.)-.5); float s=fract(v*8.-d*3.); c=mix(c*vec3(.70,.62,.76),c,ks(.20,s)); isl=.3; duz=.25; }
  else if(tu==8.){ c*=.86+.22*sin(v*16.); isl=.2; }
  else if(tu==9.){ float z=abs(fract(u*6.)-.5)*2.; float a=abs(fract(v*3.)-.25-.5*z); float k=1.-ks(.085,a); float w=gr(vec2(u*24.,p.y*3.)); c=mix(c*vec3(.78,.68,.66),c*1.05,w); c=mix(c,c*vec3(.34,.24,.28),k); isl=.3+.4*uCila; }
  else if(tu==14.){ float h=v; vec3 g=clamp(abs(fract(h+vec3(.02,.68,.36))*6.-3.)-1.,0.,1.); c=mix(c,mix(g,vec3(1.),.28),.85); float d=abs(fract(u*2.)-.5); c=mix(c*vec3(.72,.66,.80),c,ks(.18,fract(v*7.-d*3.))); duz=.4; isl=.5; }
  if(uSus>0.&&tu!=3.){ float sp=fract(uT*.22)*4.6-1.3, bd=p.y+p.x*.6+p.z*.6-sp; float ban=smoothstep(-.09,0.,bd)-smoothstep(0.,.05,bd); c=mix(c,min(c*1.4+.30,1.),ban*.55*uSus); }
  c=mix(c,min(c*1.30+vec3(.16,.12,.05),1.),uPar*.55); duz=max(duz,uPar*.25);`;

  /* ═════════ OYMALI AĞIZ: çerçevesi kabarık, ortası içeride ═════════ */
  const KES = [[1, 0], [.985, .42], [.93, .80], [.86, 1], [.76, 1], [.69, .80], [.62, .66], [.30, .66], [0, .68]];   // [x/W, z/D] çeyrek kesit
  const DUZ = [[1, 0], [.97, .45], [.88, .78], [.76, .92], [.60, .97], [.40, 1], [.20, 1], [.1, 1], [0, 1]];
  function agiz({ y0, y1, w, d, n = 40, oyuk = true, c = () => 0 }) {
    const K = oyuk ? KES : DUZ, H = K.map(q => [q[0], q[1]]); for (let i = K.length - 2; i >= 0; i--) H.push([-K[i][0], K[i][1]]); for (let i = 1; i < K.length; i++) H.push([-K[i][0], -K[i][1]]); for (let i = K.length - 2; i > 0; i--) H.push([K[i][0], -K[i][1]]); H.push(H[0]); const k = H.length - 1, P = [], U = [], I = [];
    for (let i = 0; i <= n; i++) { const t = i / n, W = w(t), D = d(t), y = y0 + (y1 - y0) * t; for (const q of H) { P.push(c(t) + q[0] * W, y, q[1] * D); U.push(abs(q[0]), t); } }
    for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) { const a = i * (k + 1) + j, b = a + k + 1; I.push(a, b, a + 1, b, b + 1, a + 1); }
    const e = P.length / 3; P.push(c(0), y0, 0, c(1), y1, 0); U.push(0, 0, 0, 1); for (let j = 0; j < k; j++) { I.push(e, j, j + 1); const b = n * (k + 1); I.push(e + 1, b + j + 1, b + j); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); const N = g.attributes.normal; for (let i = 0; i <= n; i++) { const a = i * (k + 1), b = a + k, v = V(N.getX(a) + N.getX(b), N.getY(a) + N.getY(b), N.getZ(a) + N.getZ(b)).normalize(); N.setXYZ(a, v.x, v.y, v.z); N.setXYZ(b, v.x, v.y, v.z); } return g;
  }

  /* ═════════ ÖLÇÜLER ═════════ */
  const ALT = '#ffc42e', ALTI = ['#e8941c', '#ffe27a'], KURD = ['#ff6a5a', '#c81e34'];
  const olcu = n => { const y1 = n ? .90 + .055 * n : .82, W = .110 + .0056 * n, y0 = .10, a0 = .20 + .006 * n, a1 = y1 - .17 - .006 * n, yr = min(10, n + 1), h = min(.215, (a1 - a0) / yr), k = yum(2, 6, n), z = W * .27 * k, w = min(W * (.56 - .14 * k), h * (.47 + .23 * k)); return { y1, W, y0, a0: a0 + (a1 - a0 - h * yr) * .5, h, z, w }; };
  /* tahtanın rengi: çiğ açık ağaçtan ballı, cilalı, sonunda altın damarlı ağaca */
  const AGAC = n => { const a = [['#c99a62', '#edca94'], ['#bd8248', '#ecbd7c'], ['#b06f38', '#e6ac64'], ['#b8702c', '#f2b452'], ['#c87a24', '#ffd070']], t = n / 10 * 4, i = min(3, Math.floor(t)), f = t - i, m = (p, q) => '#' + new THREE.Color(p).lerp(new THREE.Color(q), f).getHexString(); return [m(a[i][0], a[i + 1][0]), m(a[i][1], a[i + 1][1])]; };
  const SAP = ['#a8875e', '#3f8f4a', '#1f8a9a', '#c8862a', '#6a4ab8', '#4a86c8', '#c86a9a', '#8a3a4a', '#b8302e', '#168a6a', '#2f4ac0'];

  function yap(n) { return function (y) {
    const o = olcu(n), R = AGAC(n), K2 = ['#8a5228', '#c4844a'], mr = n ? RENK[n - 1] : null;
    /* ağız */
    const kat = n / 10, dal_ = n === 2 ? .085 : n === 3 ? .035 : 0, w = t => { const a = (n === 1 ? .50 : .64) + .10 * kat, u = t < a ? 0 : (t - a) / (1 - a), bel = .80 - .06 * kat; return o.W * (t < .5 ? bel + (1 - bel) * yum(.05, .5, t) + (n > 3 ? .16 * (1 - yum(0, .10, t)) : 0) : 1) * pow(max(0, 1 - pow(u, (n === 1 ? 1.35 : 1.9) - .45 * kat)), n ? .74 + .10 * kat : .5) * (1 + dal_ * sin(t * 19) * yum(0, .1, t) * (1 - yum(.72, .95, t))) + .002; };
    y.ek(agiz({ y0: o.y0, y1: o.y1, w, d: t => (.052 + .0012 * n) * pow(max(0, 1 - pow(max(0, (t - .72) / .28), 2.2)), .5) + .004, oyuk: n > 1, c: n ? undefined : t => .012 * sin(t * 5), n: n ? 40 : 22 }), { tur: 'agiz', renk: R });
    /* kabza: sargı, topuz */
    const kb = .046 + .0006 * n, ky = -.20 - .004 * n; y.ek(L([[kb * .9, ky], [kb * 1.08, (ky + .08) / 2], [kb * .92, .08]], { n: 8, k: 12, v: n ? 5 : 4 }), { tur: 'sargi', renk: [SAP[n], '#' + new THREE.Color(SAP[n]).lerp(new THREE.Color('#fff'), .28).getHexString()] });
    const bilezik = (h, r, renk, e = .013) => y.ek(L([[r * .7, -e], [r, -e * .8], [r * 1.05, 0], [r, e * .8], [r * .7, e]], { keskin: true, k: 14 }), { tur: 'altin', renk, k: [0, h, 0] });
    if (n > 2) { bilezik(ky, kb * 1.45, ALT); bilezik(.066, kb * 1.45, ALT); } if (n > 4) bilezik((ky + .08) / 2, kb * 1.28, '#fff0c0', .009);
    const ty = ky - .045;
    if (n < 2) y.ek(O(.060, { ez: [1, .92, 1] }), { tur: 'tahta', renk: K2, k: [0, ty, 0] });
    else if (n < 4) { y.ek(L([[.03, .05], [.066, .012], [.05, -.02], [.02, -.04]], { k: 12, n: 8 }), { tur: 'oyma', renk: K2, k: [0, ty + .01, 0] }); y.ek(O(.042), { tur: 'isik', renk: ['#ffd8e8', '#ffffff'], k: [0, ty - .040, 0] }); }
    else if (n === 8 || n === 9) { // gülen ejderha başı topuz
      const k = [0, ty - .02, 0], D = (g, x, h, z, q) => { g.translate(x, h, z); g.rotateZ(PI); y.ek(g, Object.assign({ k, s: .86 }, q)); }, E = n === 8 ? ['#c02838', '#ff8a5a'] : ['#c8323e', '#ffb06a'];
      D(O(.080, { ez: [1, 1, .88] }), 0, 0, 0, { tur: 'duz', renk: E }); D(O(.054, { ez: [1.05, 1.15, .82] }), .030, .082, 0, { tur: 'duz', renk: E });
      for (const z of [-1, 1]) { D(O(.027, { ez: [1, 1.15, .8] }), .004, .050, z * .058, { tur: 'duz', renk: '#ffffff', ck: -.4 }); D(O(.0165, { ez: [1, 1.15, .7] }), .008, .058, z * .074, { tur: 'duz', renk: '#2a1540', ck: -1 }); D(O(.006), .003, .064, z * .087, { tur: 'duz', renk: '#ffffff', ck: -1 }); D(B([[-.03, .0, z * .05], [-.10, .01, z * .075], [-.15, .06, z * .08]], q => .022 * (1 - .75 * q) + .003, { n: 7, k: 6 }), 0, 0, 0, { tur: 'altin', renk: ALT }); }
    }
    else if (n < 8) { const r = n > 7 ? ['#e8323e', '#ffb08a'] : ['#8a5af0', '#e0c8ff']; y.ek(X(.056, .13, { k: 6 }), { tur: 'kristal', renk: n === 9 ? ['#1fb88a', '#c8ffe8'] : r, k: [0, ty + .035, 0], d: [PI, 0, 0] }); for (let i = 0; i < 4; i++) { const a = i * PI / 2 + PI / 4; y.ek(B([[.030, .04, 0], [.066, .0, 0], [.048, -.060, 0]].map(q => [q[0] * cos(a), q[1], q[0] * sin(a)]), t => .015 * (1.1 - .7 * t), { n: 7, k: 6 }), { tur: 'altin', renk: ALT, k: [0, ty + .01, 0], ck: -.4 }); } }
    else { y.ek(L([[.03, .06], [.066, .03], [.03, 0]], { k: 14, n: 8 }), { tur: 'altin', renk: ALTI, k: [0, ty, 0] }); y.ek(A(yildizN(.115, .50), .034, { pah: .026 }), { tur: 'isik', renk: ['#ffb42a', '#fff4b0'], k: [0, ty - .075, 0] }); }
    /* Feza'nın kırmızı kurdelesi hiç değişmez; basamaklar ona arkadaş ekler */
    y.kurdele([.035, ky + .015, .02], .24 + .008 * n, .030, KURD, { yan: .42 }); if (n > 2) y.kurdele([-.035, ky + .015, .02], .20 + .010 * n, .024, ['#ffe27a', '#f0a01c'], { yan: -.45 }); if (n > 5) y.kurdele([.0, ky + .01, -.03], .30, .022, n > 8 ? ['#8affd8', '#ff8ae0'] : ['#ffffff', '#ffb0d8'], { yan: .12 });

    /* siper (balçak) */
    const gl = n < 8 ? .175 + .013 * n : .185, gy = .10;
    if (n < 2) {
      y.ek(B([[-gl, gy + .012, 0], [-.05, gy - .006, 0], [.06, gy + .008, 0], [gl, gy - .004, 0]], t => .036 + .006 * sin(t * 11), { n: 14, k: 9 }), { tur: 'tahta', renk: K2 }); // iki çıta, iple bağlı
      for (const s of [1, -1]) y.ek(new THREE.TorusGeometry(.062, .013, 6, 18).scale(1, 1.05, 1.1), { tur: 'sargi', renk: ['#e8d0a0', '#fff0cc'], k: [0, gy, 0], d: [0, s * .78, PI / 2 * 0], v: 6 });
      for (const s of [1, -1]) y.iki(B([[-.075, -.055 * s, 0], [0, 0, .012], [.075, .055 * s, 0]], () => .013, { n: 8, k: 6 }), { tur: 'sargi', renk: ['#e8d0a0', '#fff0cc'], k: [0, gy, .046], ck: -.4, v: 5 });
    } else {
      const u = n < 8 ? .035 + .010 * n : -.030, kl = .044 + .0012 * n, S = [[.02, gy - .004, 0], [gl * .45, gy - .012, 0], [gl * .85, gy + u * .42, 0], [gl * 1.0, gy + u, 0]]; // uçları yukarı kalkan oymalı dal
      y.ayna(B(S, t => [kl * (1.12 - .42 * t), kl * (1.1 - .45 * t)], { n: 14, k: 10, v: 1.4 }), { tur: 'oyma', renk: n > 9 ? ['#c8781e', '#ffd070'] : K2 });
      const cz = gl - .046, cr = .050 + .001 * n; y.ayna(B(kivrim(cr, .008, 1.35, 16, 0, 1), t => .021 * (1.15 - .55 * t), { n: 22, k: 7, duzlem: true }), { tur: n > 3 ? 'altin' : 'tahta', renk: n > 3 ? ALTI : K2, k: [cz, gy + u + .008, 0], ck: -.3 }); // dalga gibi kıvrılan uç
    }
    /* koruyucuların kabzadaki izleri */
    if (n === 1 || n === 2) { const b = n === 1 ? .16 : .12; y.ayna(Y(b, b * .36, { n: 8, egri: .35, kal: .020 }), { tur: 'yaprak', renk: ['#2f9e54', '#a8ea5a'], k: [.045, gy + .02, .040], d: [0, 0, -.95] }); y.ayna(Y(b * .72, b * .26, { n: 7, egri: .3, kal: .016 }), { tur: 'yaprak', renk: ['#268a50', '#8fdc4c'], k: [.050, gy - .02, .042], d: [0, 0, -1.95] }); }
    if (n === 1 || n === 2) { const H = []; for (let i = 0; i <= 20; i++) { const a = i / 20 * TAU * 1.6, r = kb * 1.14; H.push([cos(a) * r, ky + .02 + (.07 - ky) * i / 20, sin(a) * r]); } y.ek(B(H, () => .010, { n: 40, k: 6 }), { tur: 'duz', renk: ['#2f8a48', '#8fdc4c'], ck: -.6 }); y.ek(Y(.075, .026, { n: 6, egri: .5, kal: .012 }), { tur: 'yaprak', renk: ['#2f9e54', '#a8ea5a'], k: [.03, -.05, .045], d: [0, 0, -1.1], ck: -.4 }); } // sarmaşık
    if (n === 3) for (const [a, b, h] of [[-.72, .27, .030], [-1.00, .245, .012], [-1.28, .205, -.008], [-1.58, .155, -.026]]) y.ayna(Y(b, .036, { n: 9, egri: .15, kal: .015, yan: -.12, sekil: t => t < .12 ? .3 + t * 2 : pow(sin(PI * pow(t, .85)), .5) * (1 - .1 * t) + .06 }), { tur: 'tuy', renk: ['#e8a83a', '#fff0b8'], k: [.055, gy + h, .012], d: [0, 0, a], ck: -.2 }); // rüzgâr kanadı
    if (n > 3 && n < 8) for (let i = 0; i < 4; i++) y.ayna(O(.017, { k: 9, n: 6, ez: [.8, 1.3, 1.1] }), { tur: n === 4 ? 'kristal' : 'altin', renk: n === 4 ? ['#8a5af0', '#e0c8ff'] : ALT, k: [w((.10 + i * .155) / 1) * .985, o.y0 + (.10 + i * .155) * (o.y1 - o.y0), 0], ck: -.5 }); // sırtına kakılmış taşlar
    if (n > 3 && n < 8) { // dağ kristalleri: siperin üstünde yan yana
      const c1 = n === 4 ? ['#7a4af0', '#dcc4ff'] : n === 5 ? ['#4aa8f0', '#ffffff'] : n === 6 ? ['#f08ac8', '#fff0fa'] : ['#f0862a', '#fff0b0'];
      for (const [x, a, b, r] of [[.165, -.66, .26, .036], [.120, -.34, .19, .030], [.185, -1.12, .19, .028]]) y.ayna(X(r, b + .006 * (n - 4), { k: 6 }), { tur: 'kristal', renk: c1, k: [x, gy + .015, -.004], d: [0, 0, a], ck: -.3 }); }
    if (n === 5) for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + PI / 6; y.iki(X(.019, .095, { k: 5 }), { tur: 'kristal', renk: ['#7ad0ff', '#ffffff'], k: [cos(a) * .048, gy + .01 + sin(a) * .048, .052], d: [0, 0, a - PI / 2], ck: -.5 }); } // kar tanesi
    if (n === 6 || n === 7) for (const [x, h, r] of [[.120, -.062, .050], [.195, -.040, .040], [.060, -.062, .036], [.245, .0, .028]]) y.ayna(O(r, { k: 12, n: 8, ez: [1, .92, .95] }), { tur: 'duz', renk: ['#ffb8dc', '#ffffff'], k: [x, gy + h, 0], ck: -.2 }); // bulut
    if (n === 7) for (let i = 0; i < 15; i++) { const a = i / 15 * TAU + PI / 2; y.iki(Y(i % 2 ? .078 : .100, .024, { n: 6, kal: .014, yan: i % 2 ? .2 : -.2 }), { tur: 'altin', renk: ['#e8781e', '#ffdc6a'], k: [cos(a) * .054, gy + .01 + sin(a) * .054, .046], d: [0, 0, a - PI / 2], ck: -.4 }); } // aslan yelesi
    if (n >= 8) { // ejderha kanatları
      const bk = n > 9 ? 1.14 : n > 8 ? 1.05 : 1, Z = [[0, -.02], [.035, .10], [.130, .205], [.345, .335], [.292, .215], [.350, .150], [.262, .118], [.300, .045], [.205, .046], [.200, -.03], [.110, .0], [.06, -.05]].map(q => [q[0] * bk, q[1] * bk]).reverse(), r = n === 8 ? ['#c01e34', '#ff8a4a'] : n === 9 ? ['#d8304a', '#ffb45a'] : ['#ff8a3a', '#fff8d8'];
      y.ayna(A(Z, .012, { pah: .007 }), { tur: 'yaprak', renk: r, k: [.085, gy + .03, -.006], ck: -.2 });
      for (const N of [[[0, -.02], [.035, .10], [.130, .205], [.240, .280], [.350, .340]], [[.125, .200], [.240, .190], [.350, .150]], [[.12, .19], [.215, .125], [.300, .045]], [[.115, .18], [.175, .08], [.200, -.03]]]) y.ayna(B(N.map(q => [q[0] * bk, q[1] * bk, 0]), t => .018 * (1.1 - .65 * t), { n: 11, k: 6 }), { tur: 'altin', renk: ALTI, k: [.085, gy + .03, 0], ck: -.4 });
    }
    if (n >= 9) for (const [a, b, h] of [[-1.28, .40, .015], [-1.62, .37, -.005], [-1.96, .31, -.025], [-2.30, .23, -.040]]) y.ayna(Y(b * (n > 9 ? 1.08 : 1), .042, { n: 10, egri: .2, kal: .012, yan: .10, sekil: t => t < .12 ? .2 + t * 2 : pow(sin(PI * pow(t, .85)), .5) * (1 - .1 * t) + .06 }), { tur: 'gokkusagi', renk: '#ffffff', k: [.045, gy + h, -.036], d: [0, 0, a], ck: -.2 }); // Anka tüyleri
    /* orta taş: son işaretin renginde */
    if (n >= 1 && n < 10) { const r = .030 + .0022 * n; if (n > 2) y.iki(new THREE.TorusGeometry(r * 1.22, .010 + .0006 * n, 7, 22), { tur: 'altin', renk: ALT, k: [0, gy + .01, .052], ck: -.4 }); y.iki(O(r, { k: 14, n: 9, ez: [1, 1, .62] }), { tur: n < 3 ? 'duz' : 'isik', renk: n < 3 ? ['#2f9e54', '#a8ea5a'] : [mr, '#' + RC[n - 1].clone().lerp(new THREE.Color('#fff'), .55).getHexString()], k: [0, gy + .01, .050], ck: -.3 });
      if (n === 7) y.iki(O(.016, { ez: [.62, 1.5, .5] }), { tur: 'duz', renk: '#5a2a10', k: [0, gy + .01, .076], ck: -1 }); }
    /* ağzın dibinden yükselen altın yaka */
    if (n > 3) { const h = .05 + .010 * n, q = o.W * .84; y.iki(A([[-q * .96, 0], [-q * .90, h * .45], [-q * .42, h * .42], [0, h], [q * .42, h * .42], [q * .90, h * .45], [q * .96, 0]], .009, { yumusak: true, pah: .006 }), { tur: 'altin', renk: ALTI, k: [0, .125, .052], ck: -.6 }); }
    if (n > 7) y.ayna(A([[0, 0], [.055, .035], [.075, .115], [.030, .075], [0, .085]], .020, { pah: .012 }), { tur: 'altin', renk: ALTI, k: [o.W * .84, .19, 0], ck: -.3 }); // ağzın omuz dişleri
    if (n === 10) { // Şafak: balçakta doğan güneş, uçta yıldız, çevrede dolanan kıvılcımlar
      for (let i = 0; i < 13; i++) { const a = PI * (-.16 + 1.32 * i / 12), uz = i % 2 ? .085 : .125; y.iki(A([[-.021, 0], [0, uz], [.021, 0]], .008, { pah: .005 }), { tur: 'isik', renk: ['#ff9a2a', '#fff2a0'], k: [cos(a) * .076, gy + .02 + sin(a) * .076, .050], d: [0, 0, a - PI / 2], ck: -.4 }); }
      y.iki(new THREE.TorusGeometry(.080, .014, 7, 28), { tur: 'altin', renk: ALT, k: [0, gy + .02, .058], ck: -.3 }); y.iki(O(.070, { k: 20, n: 12, ez: [1, 1, .55] }), { tur: 'isik', renk: ['#ffb02a', '#fff8c8'], k: [0, gy + .02, .056] });
      const i1 = y.kemik('tas', [0, .72, 0], { don: .9 }); for (let j = 0; j < 6; j++) { const a = j / 6 * TAU, h = (j % 3 - 1) * .34; y.ek(X(j % 2 ? .017 : .023, j % 2 ? .062 : .084, { k: 4, alt: .30, ust: .5 }), { tur: 'isik', renk: ['#ffd24a', '#fffbd8'], k: [cos(a) * .27, .72 + h, sin(a) * .27], d: [0, -a + PI / 2, 0], kemik: i1, ck: -.5 }); }
    }
    if (n > 2) y.hale = { renk: n > 9 ? '#ffcf5a' : mr, k: n > 9 ? [0, .30, -.09] : [0, gy + .01, -.08], r: n > 9 ? .62 : .16 + .018 * n };
  }; }

  /* ═════════ KAYIT ═════════ */
  const NADIR = [0, 0, 1, 1, 2, 2, 2, 3, 3, 4, 4], HL = ['#fff0c8', '#c8ff9a', '#8af0ff', '#ffe87a', '#d0b0ff', '#d8f8ff', '#ffc8e8', '#ffcf7a', '#ff9a6a', '#8affd8', '#ffe27a'];
  function malz(n) { return function (sec) { dokuKur(); const o = olcu(n), yeni = sec && sec.yeni && n < 10 ? 1 : 0, y = o, N = n + yeni;
    const m = MV.boya({ isl: .4, yum: .09, desen: DESEN, bas: BAS, u: { uT: ZU, uPar: { value: 0 }, uSus: { value: n > 5 ? (n - 4) / 6 : 0 }, uOy: DOKU, uN: { value: N }, uCila: { value: n / 10 }, uAltin: { value: n < 4 ? 0 : min(1, .55 + (n - 4) * .1) }, uYer: { value: new THREE.Vector4(y.a0, y.h, y.z, y.w) }, uIR: { value: RC }, uCiz: { value: yeni ? 0 : 1.01 }, uIsi: { value: 1 }, uTaze: { value: 0 } } }); m.vertexColors = true; m.needsUpdate = true; m.userData.yerler = y; m.userData.N = N; return m; }; }
  for (let n = 0; n <= 10; n++) SILAH.tanim('kilic' + n, { nadir: NADIR[n], renk: HL[n], iz: HL[n], isaret: n, kontur: 1.45, yap: yap(n), malzeme: malz(n), kur(o, sec) {
    const U = o.malzeme.userData.u, y = o.malzeme.userData.yerler, N = o.malzeme.userData.N; o.n = n; o.isaretler = N; let hed = 1; const g = o.guncelle;
    o.oy = u => { U.uCiz.value = u >= 1 ? 1.01 : max(0, u); }; o.isit = k => { hed = k; }; o.taze = k => { U.uTaze.value = k; };
    o.yer = (i, v) => (v || V()).set((i % 2 ? 1 : -1) * y.z, y.a0 + (i + .5) * y.h, .05); o.isaretR = y.w; if (sec && sec.yeni) SILAH.kazinan = o;
    o.guncelle = dt => { g(dt); if (dt > 0) U.uIsi.value += (hed + U.uPar.value * .5 - U.uIsi.value) * min(1, dt * 6); };
  } });
  SILAH.oy = (k, o) => { o = o || SILAH.kazinan; if (o && o.oy) o.oy(k); };
  KILIC.isaretYeri = (n, k) => { if (!k || !k.yer) { const m = kis(n | 0, 1, 10), y = olcu(m - 1); return { x: (m % 2 ? -1 : 1) * y.z, y: y.a0 + (m - .5) * y.h, z: .05, r: y.w }; } const v = k.yer(n - 1); return { x: v.x, y: v.y, z: v.z, r: k.isaretR }; };
  if (window.KAYIP && KAYIP.sistem) KAYIP.sistem('kilic', { sira: 36, herKare(dt) { ZU.value = (ZU.value + dt) % 1000; } });

  /* ═════════ UYANIŞ SAHNESİ: işaret kazınır, kılıç büyür ═════════ */
  KILIC.sahne = function (n) {
    n = kis(n | 0, 1, 10); const e = SILAH.olustur(KILIC.kod(n - 1), { yuz: true, yeni: true }), y = SILAH.olustur(KILIC.kod(n), { yuz: true }), grup = new THREE.Group(); grup.add(e.grup, y.grup); y.grup.visible = false; y.isit(1.25);
    const yer = e.yer(n - 1, V()), Q = YOL[SIRA[n - 1]], S = []; let T = 0, cu = 0, b = 0; for (const q of Q) for (let j = 1; j < q.length; j++) { const u = Math.hypot(q[j][0] - q[j - 1][0], q[j][1] - q[j - 1][1]); S.push([T, q[j - 1], q[j], u]); T += u; }
    return { grup, n, eski: e, yeni: y, yer, isaretBoy: e.isaretR, boy: y.boy, renk: RENK[n - 1],
      ciz(u) { cu = kis(u, 0, 1); e.oy(cu); e.taze(cu >= 1 ? .5 : cu * .3); },
      uc(v) { const t = cu * T; let s = S[S.length - 1]; for (const q of S) if (t <= q[0] + q[3]) { s = q; break; } const f = kis((t - s[0]) / s[3], 0, 1), w = e.isaretR; return v.set(yer.x + (s[1][0] + (s[2][0] - s[1][0]) * f) * w, yer.y + (s[1][1] + (s[2][1] - s[1][1]) * f) * w, .06); },
      /* 0..,45 eski kılıç ışıldayıp gerilir; ,45 kılık değişir; ,45..1 yenisi yaylanıp oturur */
      buyu(t) { b = kis(t, 0, 1); const o = b >= .45, r = e.boy / y.boy; e.grup.visible = !o; y.grup.visible = o; if (!o) { const k = b / .45; e.oy(1); e.parla(k * k); e.grup.scale.set(1 + .10 * k * k, 1 + .05 * k * k, 1 + .10 * k * k); } else { const k = (b - .45) / .55, q = k - 1, a = 1 + 2.4 * q * q * q + 1.4 * q * q; y.grup.scale.setScalar(r + (1 - r) * a); y.taze(1 - k); y.parla((1 - k) * .95); } },
      guncelle(dt) { e.guncelle(dt); y.guncelle(dt); }, bosalt() { e.bosalt(); y.bosalt(); if (grup.parent) grup.parent.remove(grup); } };
  };

  /* ═════════ VURUŞ: aynı üç vuruş; işaretler çoğaldıkça yay büyür, iz o diyarın süsünü savurur, dördüncüden sonra üçüncü vuruş öne ışık hilali yollar ═════════ */
  /* üçüncü vuruşun işi her işarette değişir (PLAN §4.1); hepsi havadadır, yerden bir şey çıkmaz */
  const { S1, S2, S3, dalga, isilti, halka, kiv, efk, susIz, nisan, ses, yerY } = SILAH.kalip, IZ = { yaprak: 'yaprak', dalga: 'damla', ruzgar: 'tuy', dag: 'kristal', kar: 'kar', bulut: 'damla', goz: 'yildiz', alev: 'alev', tuy: 'tuy', yildiz: 'yildiz' }, GOK = ['#ff6a7a', '#ffa03a', '#ffe04a', '#6ae07a', '#4ad8f0', '#5a9aff', '#c080ff'], E = () => window.EFEKT, PN = { x: 0, y: 0, z: 0 };
  const hilalYap = (a0, a1, b0) => () => SILAH.nesne((y, Yp) => { const N = [], M = []; for (let i = 0; i <= 12; i++) { const a = -1.15 + 2.3 * i / 12; N.push([sin(a), 0, cos(a) * .85 - .5]); M.push([sin(a) * .74, .02, cos(a) * .60 - .5]); } const k = t => sin(PI * (.04 + .92 * t)); y.ek(Yp.boru(N, t => [.11 * k(t) + .008, .05 * k(t) + .006], { n: 26, k: 8 }), { tur: 'isik', renk: [a0, a1] }); y.ek(Yp.boru(M, t => .035 * k(t) + .005, { n: 20, k: 6 }), { tur: 'isik', renk: b0, ck: -.5 }); }, 2);
  const HIL = { su: hilalYap('#2ab8f0', '#c8f8ff', '#ffffff'), safak: hilalYap('#ff9a3a', '#fff2a8', '#ffb8d8') }; for (const a in HIL) SILAH.ornek('kl_' + a, HIL[a]);
  /* uçan süs: 8'lik sıra, atış başına yeni nesne yok */
  const sirali = yp => { let L = null, i = 0; return () => { if (!L) { L = [yp()]; while (L.length < 8) L.push(L[0].clone()); } for (let j = 0; j < 8; j++) { const n = L[(i + j) % 8]; if (!n.parent) { i = (i + j + 1) % 8; return n; } } return L[i++ % 8]; }; };
  const sayfaYap = () => SILAH.nesne((y, Yp) => { for (const s of [1, -1]) y.ek(Yp.kabartma([[0, -.26], [.34, -.22], [.36, .24], [0, .28]], .016, { pah: .008 }).rotateX(PI / 2), { tur: 'duz', renk: ['#ffe9b0', '#fffdf0'], s: [s, 1, 1], d: [0, 0, s * .42] }); y.ek(Yp.kabartma(yildizN(.10, .5), .02).rotateX(PI / 2), { tur: 'isik', renk: '#ffc03a', k: [0, .06, 0] }); }, 1);
  const tuyYap = () => SILAH.nesne((y, Yp) => { y.ek(Yp.yaprak(.62, .12, { n: 8, kal: .035 }).rotateX(PI / 2).translate(0, 0, -.3), { tur: 'tuy', renk: ['#ffffff', '#ffffff'] }); }, 1);
  const sayfaM = sirali(sayfaYap), tuyM = GOK.map(r => { let a = null; return () => { if (!a || a.parent) { const n = tuyYap(); n.userData.m.color.set(r); if (a) return n; a = n; } return a; }; });
  SILAH.ornek('kl_sayfa', sayfaYap); SILAH.ornek('kl_tuy', tuyYap);
  const mermi = (o, yon, q) => window.SAVAS && SAVAS.mermi && SAVAS.mermi(Object.assign({ x: o.x + sin(yon) * .4, z: o.z + cos(yon) * .4, y: .95, yon, hiz: 12, r: .38, takim: 'dost', kaynak: o.oyuncu, itme: .4, omur: .5 }, q));
  const DB = { tur: 'daire', x: 0, z: 0, r: 2 }, DW = {}, alan = (o, r, kat) => { if (!window.SAVAS) return; DB.x = o.x + sin(o.yon) * 1.7; DB.z = o.z + cos(o.yon) * 1.7; DB.r = r; DW.kaynak = o.oyuncu; DW.takim = 'dost'; DW.bicim = DB; DW.guc = o.guc * kat; DW.itme = .4; DW.sersem = 0; DW.ozellik = null; DW.agir = false; DW.bir = new Set(); DW.zincir = 3; SAVAS.vur(DW); };
  const D = (r, ileri) => ({ tur: 'daire', r, ileri }), on = (o, u, h) => { PN.x = o.x + sin(o.yon) * u; PN.z = o.z + cos(o.yon) * u; PN.y = yerY(PN.x, PN.z) + h; return PN; }, it = (g, s) => { if (window.KAMERA && KAMERA.it) KAMERA.it(g, s); };
  const UC = [
    { efekt(o) { isilti(o, '#fff0c8', .6); } },
    { bicim: D(1.96, .9), efekt(o) { isilti(o, '#9bf07a', .8); if (E() && E().yaprak) E().yaprak(on(o, 1, 1), { boy: .8, n: 8 }); } },
    { efekt(o) { ses('su', { guc: .7 }); dalga(o, 'kl_su', HIL.su, { yon: nisan(o), h: .7, boy: 5, hiz: 10, en: 1.6, itme: .6, guc: .35, buyu: 1.25, canlan(n, t, k) { const b = min(1, t * 9) * (1 - pow(k, 6)); n.scale.set(1.25 * b, 2 * b, 1.7 * b); }, ara: .7, adim(x, z) { kiv(x, .7, z, .45, '#8af0ff', 3); } }); } },
    { ilerle: 5.4, bicim: D(1.8, 1.2), itme: 1.2, efekt(o) { ses('ruzgar', { guc: .7, hiz: 1.3 }); isilti(o, '#ffe87a', .9); kiv(o.x, .8, o.z, .6, '#fff4b0', 8); } },
    { bicim: D(2.6, 0), itme: 2.6, guc: 1.7, sersem: .8, efekt(o) { ses('vurAgir', { guc: .8, hiz: .7 }); halka(o.x, o.z, 2.6, '#c0a0ff', .42, .5); isilti(o, '#c0a0ff', 1); it(4, .14); } },
    { bicim: D(2.1, .8), ozellik: 'buz', sersem: 1.2, efekt(o) { ses('buz', { guc: .7, hiz: 1.15 }); isilti(o, '#c8f4ff', 1); kiv(o.x + sin(o.yon), .9, o.z + cos(o.yon), .7, '#d8f8ff', 10); } },
    { bicim: D(2.0, .9), itme: .8, efekt(o) { isilti(o, '#ffc0e0', 1); const q = { x: o.x, y: o.y, z: o.z, yon: o.yon, guc: o.guc, oyuncu: o.oyuncu }; SILAH.sonra(.26, () => { alan(q, 2.9, .4); halka(q.x + sin(q.yon) * 1.7, q.z + cos(q.yon) * 1.7, 2.9, '#ffd0ea', .36, .7); ses('vurAgir', { guc: .4, hiz: 1.3 }); }); } },
    { bicim: D(2.1, .9), efekt(o) { isilti(o, '#ffd07a', 1); ses('kagit', { guc: .7 }); const L = SILAH.yakin(o.x, o.z, 7.5); L.sort((a, b) => Math.hypot(a.x - o.x, a.z - o.z) - Math.hypot(b.x - o.x, b.z - o.z)); for (const i of [0, 1]) { const h = L[i] || L[0]; mermi(o, o.yon + (i ? .7 : -.7), { gorunus: sayfaM(), renk: '#ffd88a', guc: o.guc * .32, hiz: 9, omur: 1.1, hedef: h, gudum: h ? 8 : 0 }); } } },
    { bicim: D(3.0, .3), guc: 1.7, efekt(o) { const M = window.SAVAS && SAVAS.mermiler; if (M && SAVAS.geriVur) for (let i = 0; i < M.length; i++) { const m = M[i]; if (!m.bitti && m.takim === 'dusman' && Math.hypot(m.x - o.x, m.z - o.z) < 3.3) SAVAS.geriVur(m, o); } isilti(o, '#ff9a5a', 1.3); ses('ates', { guc: .7 }); halka(o.x, o.z, 3, '#ffb060', .36, .8); kiv(o.x + sin(o.yon) * 1.6, .9, o.z + cos(o.yon) * 1.6, .7, '#ffb04a', 10); } },
    { bicim: D(2.3, .9), efekt(o) { isilti(o, '#c8ffe8', 1.2); ses('buyu', { guc: .7, hiz: 1.4 }); const a = nisan(o); for (let i = 0; i < 7; i++) mermi(o, a + (i - 3) * .24, { gorunus: tuyM[i](), renk: GOK[i], guc: o.guc * .22, hiz: 13, omur: .42 }); } },
    { bicim: D(2.5, .9), guc: 1.8, efekt(o) { isilti(o, '#ffe08a', 1.6); ses('buyu', { guc: .9, hiz: 1.1 }); it(4, .16); dalga(o, 'kl_safak', HIL.safak, { yon: nisan(o), h: .9, boy: 7.5, hiz: 11, en: 9, itme: .7, guc: .45, buyu: 4.4, canlan(n, t, k) { const b = min(1, t * 7) * (1 - pow(k, 5)); n.scale.set(4.4 * b, 1.7 * b, 2.6 * b); }, ara: 1, adim(x, z, k) { for (let i = -1; i <= 1; i++) kiv(x + cos(o.yon) * i * 3, .9, z - sin(o.yon) * i * 3, .55, ['#ffb8d8', '#fff0a0', '#ffc05a'][i + 1], 3); } }); } }
  ];
  for (let n = 0; n <= 10; n++) { const r = 1.9 + .04 * n, is = n ? SIRA[n - 1] : null, rk = n ? RENK[n - 1] : '#fff0c8', ef = efk(rk, is === 'yaprak' ? 'yaprak' : null), hp = n === 10 ? RENK : n === 9 ? GOK : rk, Z = [S1({ r, d: 115 + 3 * n, efekt: ef }), S2({ r, d: 115 + 3 * n, efekt: ef }), S3(UC[n])];
    if (is) Z.forEach((z, i) => { z.basla = () => susIz(IZ[is] || 'yildiz', hp, i, z); }); SILAH.vurus['kilic' + n] = { zincir: Z }; }
})();
