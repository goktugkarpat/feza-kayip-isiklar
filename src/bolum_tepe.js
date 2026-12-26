/* 10. diyar: DÜNYANIN TEPESİ. Yerleşim, boya, ışık, alanlar, yıldız basamak ve nefes rüzgârı. Sahibi: b_tepe. Nesneler: src/dekor_tepe.js
   Koruyucu (s_ulu): devAlani {x:0,z:-95,r:8.5} + yol z -95→-146 (eni 12, y 7→12, dümdüz ve boş) + teras (0,-154,r9,y12); terasın kuzeyi (z<-164) boş gök: beden oraya. Kule: tanim.kuleKoy(x,z,olcek) taşır. */
(function () {
  'use strict';
  /* zor kip: alana fazladan dalga; okunurken bakılır, ayar oyun ortasında değişebilir */
  function zorDalga(a, ek) { var n = a.dalga, z = n.concat(ek); Object.defineProperty(a, 'dalga', { get: function () { return window.ZORLUK && ZORLUK.zorMu ? z : n; }, enumerable: true, configurable: true }); return a; }
  var PI = Math.PI, sin = Math.sin, cos = Math.cos, T = function () { return window.DEKOR && DEKOR.tepe; };
  var ALAN = [];
  function el(ad, x, z, rx, rz, y, o) { ALAN.push(Object.assign({ ad: ad, tur: 'elips', x: x, z: z, rx: rx, rz: rz, y: y, dalga: .22 }, o)); }
  el('a0', 0, 0, 7, 6, 0, { ton: '#8c8894' }); el('a1', 0, -21, 9, 8, 1.5, { ton: '#8088a0' }); el('a2', -20, -40, 9, 8, 3, { ton: '#9082a0' }); el('a3', 5, -57, 10, 8.5, 4.5, { ton: '#8488a4' }); el('g1', 28, -50, 5, 4.5, 4.5, { ton: '#a486a0' }); el('fn', 0, -76, 6, 5, 6, { ton: '#a08e88' });
  el('dev', 0, -95, 8.7, 8.7, 7, { dalga: .08 }); el('teras', 0, -154, 9.2, 9.2, 12, { dalga: .08 });
  /* dokuz koruyucunun heykelleri: her biri kendi küçük çıkıntısında */
  var HEY = [[0, -4.4, -9.6, .12], [1, 4.4, -9.6, -.12], [2, -17.3, -29.5, .2], [3, -9.2, -36.6, -.3], [4, -5.3, -44.6, 0], [5, -14.2, -49.4, .25], [6, -2.5, -68.9, .15], [7, 6.5, -67.9, -.2], [8, -6.0, -80.4, .3]];
  HEY.forEach(function (h, i) { el('h' + i, h[1], h[2], 1.95, 1.8, [.75, .75, 2.6, 2.9, 3.7, 3.4, 5.3, 5.2, 6.2][i], { dalga: i === 6 ? .3 : .06 }); });
  el('gz', -20.5, -50.4, 3.5, 2.7, 3.2, { dalga: .08 }); el('tl', 13.8, -64.6, 2.3, 2.1, 4.7, { dalga: .06 }); el('ay', 6.0, -80.2, 2.4, 2.1, 6.2, { dalga: .06 }); el('pn', -8.6, -55.4, 3.0, 2.4, 4.3, { dalga: .1 });
  function alan(ad) { for (var i = 0; i < ALAN.length; i++) if (ALAN[i].ad === ad) return ALAN[i]; }
  var KOY = [], ISIK = [], ALTIN = '#ffd98a', MAVI = '#9ab8ff', PEMBE = '#ffa8d0', MOR = '#c49aff';
  function k(tur, ad, der, d, o) { var a = alan(ad), q = der * PI / 180, s = sin(q), c = cos(q), R = 1 / Math.hypot(s / a.rx, c / a.rz) + d; KOY.push([tur, a.x + s * R, a.z - c * R, Object.assign({ yon: -q * .6 * (c > -.2 ? 1 : 0) }, o)]); }
  function i(x, z, r, renk, guc, o) { ISIK.push(Object.assign({ x: x, z: z, r: r, renk: renk, guc: guc }, o)); }
  function fener(ad, der, no) { var a = alan(ad), q = der * PI / 180, s = sin(q), c = cos(q), R = 1 / Math.hypot(s / a.rx, c / a.rz) - .25, x = a.x + s * R, z = a.z - c * R; KOY.push(['t_fener', x, z, { no: no || 0, yon: 0 }]); i(x, z + .3, 4.2, ALTIN, .62); }
  HEY.forEach(function (h) { KOY.push(['t_heykel', h[1], h[2], { no: h[0], yon: h[3], boy: 1 }]); i(h[1], h[2] + 1.2, 3.2, h[0] & 1 ? MAVI : ALTIN, .42, { hale: 0 }); });
  /* yıldızlı mermer basamaklar: yalnız eğimli yerde */
  function merdiven(x0, z0, x1, z1, y0, y1) { var l = Math.hypot(x1 - x0, z1 - z0), n = Math.round(l / .98), a = Math.atan2(x0 - x1, z0 - z1); for (var j = 0; j <= n; j++) KOY.push(['t_merdiven', x0 + (x1 - x0) * j / n, z0 + (z1 - z0) * j / n, { no: j % 2, yon: a, kati: 0 }]); }
  merdiven(0, -6.6, 0, -12.6); merdiven(-11.2, -46.7, -5.2, -50.2); merdiven(0, -81.2, 0, -86.2);
  /* a0: ilk basamak */
  fener('a0', -36); fener('a0', 36); fener('a0', -112, 1); fener('a0', 112, 1); k('t_sutun', 'a0', -72, -.1, { no: 1 }); k('t_pulkaya', 'a0', 74, .2, { no: 0, boy: .9 }); k('t_sutun', 'a0', 88, .1, { no: 2, boy: .8 });
  /* a1: yıldız avlusu */
  k('t_sutun', 'a1', -30, 0, { no: 1, boy: 1.2 }); k('t_sutun', 'a1', -14, .1, { no: 0, boy: 1.2 }); k('t_sutun', 'a1', 14, .1, { no: 1, boy: 1.2 }); k('t_sutun', 'a1', 30, 0, { no: 2, boy: 1.2 }); fener('a1', 0); fener('a1', 58); fener('a1', -84); k('t_pulkaya', 'a1', 78, .25, { no: 1, boy: 1.2 }); k('t_pulkaya', 'a1', 90, .3, { no: 2, boy: .7 }); k('kristal', 'a1', 46, .2, { no: 0, boy: .95 }); fener('a1', 118, 1);
  /* a2: kırık gözlemevi */
  KOY.push(['t_gozlem', -20.5, -50.2, { yon: 0, boy: 1 }]); i(-20.5, -49, 6, ALTIN, .75); fener('a2', -32); fener('a2', 27); fener('a2', -78); k('t_pulkaya', 'a2', -56, .2, { no: 2, boy: 1.25 }); k('t_pulkaya', 'a2', -66, .35, { no: 0, boy: .75 }); k('kristal', 'a2', -92, .2, { no: 1, boy: .9 }); k('t_sutun', 'a2', -112, .1, { no: 2 }); fener('a2', -140, 1);
  /* a3: dev teleskop */
  KOY.push(['t_teleskop', 13.8, -64.8, { yon: 0, boy: 1.1 }]); i(13, -63, 5, MAVI, .7); fener('a3', -24); fener('a3', 26); fener('a3', 128, 1); k('kristal', 'a3', -44, .15, { no: 0, boy: 1.05 }); k('t_pulkaya', 'a3', -56, .2, { no: 1, boy: 1 }); k('t_sutun', 'a3', 36, .1, { no: 1, boy: 1.2 }); k('t_pulkaya', 'a3', 68, .3, { no: 0, boy: 1.2 }); fener('a3', -118, 1);
  /* g1: gizli yıldız bahçesi */
  k('t_sutun', 'g1', -28, .1, { no: 0, boy: 1.2 }); k('t_sutun', 'g1', 28, .1, { no: 1, boy: 1.2 }); k('kristal', 'g1', 62, .1, { no: 1, boy: 1.2 }); k('kristal', 'g1', -58, .1, { no: 0, boy: .9 }); i(28, -50.6, 5.5, PEMBE, .8); [0, 40, 80, 120, 160, 200, 240, 280, 320].forEach(function (d, n) { k('t_cicek', 'g1', d, -1.1 - (n & 1) * .5, { no: n % 3, boy: 1.35 }); });
  /* fn: ay çeşmesi ve kule kapısı */
  KOY.push(['t_aycesme', 6.0, -80.2, { yon: -.2, boy: 1 }]); i(5.6, -79, 5, '#a8dcff', .85); fener('fn', -78); fener('fn', 74); i(0, -76, 6, ALTIN, .25, { hale: 0 }); KOY.push(['t_kulekapi', 0, -81.7, { yon: 0, boy: 1, kati: 0 }]); i(0, -83, 5, ALTIN, .35, { hale: 0 });
  /* koruyucu alanı, rüzgâr yolu, teras: ortası boş, kenarda alçak ışık dizisi */
  [-62, 62, -88, 88, -118, 118].forEach(function (d, n) { fener('dev', d, n > 3 ? 1 : 0); }); k('t_pulkaya', 'dev', -75, .3, { no: 0, boy: 1.1 }); k('t_pulkaya', 'dev', 75, .3, { no: 1, boy: 1.1 }); k('kristal', 'dev', -46, .3, { no: 1, boy: 1.1 }); k('kristal', 'dev', 46, .3, { no: 0, boy: 1.1 });
  for (var z = -108, n = 0; z > -145; z -= 6, n++) [-1, 1].forEach(function (s) { if ((n + (s > 0)) & 1) { KOY.push(['t_fener', s * 6.0, z, { no: 1, yon: 0 }]); i(s * 5.8, z + .3, 4, ALTIN, .58); } else KOY.push([n % 3 ? 't_sutun' : 't_pulkaya', s * 6.3, z, { no: n % 3, boy: .9 }]); });
  [-90, -60, -35, 35, 60, 90, -125, 125].forEach(function (d, m) { fener('teras', d, m > 5 ? 1 : 0); }); i(0, -154, 9, '#fff0c0', .5, { hale: 0 });
  [['a0', ALTIN], ['a1', MAVI], ['a2', MOR], ['a3', MAVI], ['dev', ALTIN]].forEach(function (q) { var a = alan(q[0]); i(a.x, a.z, a.rx * 1.05, q[1], .34, { hale: 0 }); });
  /* uyuyan beden: yan taraftaki "dağlar" */
  var KIV = [{ x0: -13, z0: 7, x: -11.6, z: -9, x1: -16, z1: -23, ust: 2.7, r: 3.2, faz: 0 }, { x0: 14, z0: 6, x: 11.7, z: -10, x1: 17, z1: -25, ust: 2.9, r: 3.2, faz: .6, koy: 1 }, { x0: -16.6, z0: -24.4, x: -10, z: -30.5, x1: -2.5, z1: -38, ust: .5, r: 2.5, faz: 1, dip: -5 }, { x0: -4, z0: -40, x: 5, z: -36.4, x1: 17, z1: -33, ust: 3.7, r: 3.3, faz: 1.5 },
    { x0: 28, z0: -38, x: 19.5, z: -43, x1: 14, z1: -40, ust: 3.4, r: 2.9, faz: 2 }, { x0: -32, z0: -53, x: -29, z: -57, x1: -14, z1: -62, ust: 5.4, r: 3.5, faz: 2.4 }, { x0: -17, z0: -58, x: -11.8, z: -67.5, x1: -15, z1: -83, ust: 7.9, r: 3.3, faz: 2.8, koy: 1 }, { x0: 20, z0: -65, x: 12.6, z: -74, x1: 16, z1: -89, ust: 8.2, r: 3.2, faz: 3.3 },
    { x0: -17, z0: -84, x: -14, z: -97, x1: -17, z1: -111, ust: 8.8, r: 3.6, faz: 3.8 }, { x0: 18, z0: -86, x: 14, z: -100, x1: 16.5, z1: -115, ust: 9, r: 3.6, faz: 4.3, koy: 1 }, { x0: -16, z0: -109, x: -11.6, z: -122, x1: -16, z1: -137, ust: 10.8, r: 3.7, faz: 4.8 }, { x0: 16, z0: -113, x: 11.8, z: -128, x1: 17, z1: -144, ust: 11.4, r: 3.7, faz: 5.3 },
    { x0: -17, z0: -136, x: -14.4, z: -151, x1: -19, z1: -168, ust: 13.4, r: 3.9, faz: 5.8, koy: 1 }, { x0: 18, z0: -142, x: 14.6, z: -156, x1: 19, z1: -172, ust: 13.4, r: 3.9, faz: 6.3 }];
  /* mor pırıltılı sis tülleri: kuzeye doğru çoğalır */
  var TUL = []; [[-8, 1.2, -6, 3.2, .32], [8.5, 1.2, -14, 3.4, .32], [-9, 2, -25, 3.6, .38], [6, 2.2, -31, 4, .4], [-12, 2.8, -33, 3.6, .42], [-28, 3.6, -45, 4, .44], [-13, 4, -52, 4, .5], [-2, 4.4, -47, 3.4, .42], [16, 5, -52, 4, .46], [8, 5.6, -68, 4, .55], [-7, 6.4, -72, 3.8, .55], [7.5, 6.9, -84, 3.6, .55], [-8, 7.2, -86, 3.8, .6], [-9, 7.6, -100, 4, .6], [9, 7.6, -104, 4, .6]].forEach(function (q) { TUL.push(q); });
  for (z = -110, n = 0; z > -166; z -= 5, n++) TUL.push([(n & 1 ? 1 : -1) * (6.4 + n % 3), 8.2 + (-110 - z) * .1, z, 4.4, .62]);

  /* yıldız basamak boşlukları (yıldıza vurunca açılır) */
  var BAS = [{ x: -10, z: -30.5, yon: Math.atan2(-.725, -.689), boy: 4.8, en: 3 }, { x: 19.0, z: -53.3, yon: Math.atan2(.96, .29), boy: 5.2, en: 2.8 }];
  var DEL = BAS.map(function (b) { var s = sin(b.yon), c = cos(b.yon); return { nok: [[b.x + c * 4, b.z - s * 4], [b.x - c * 4, b.z + s * 4]], en: b.boy - .5, tur: 'bosluk', dalga: .1, duz: true }; });
  var KOP = BAS.map(function (b) { var s = sin(b.yon) * (b.boy / 2 + .5), c = cos(b.yon) * (b.boy / 2 + .5); return { nok: [[b.x - s, b.z - c], [b.x + s, b.z + c]], en: b.en, kavis: .12, tahta: 0 }; });
  /* rüzgârın estiği yol ve siper taşları */
  var SIPER = [{ x: 1.4, z: -62.2 }, { x: 1.0, z: -70.6 }];

  var g3 = window.ZEMIN && ZEMIN.g3, yerUst = !g3 ? '' : 'float tYil(vec2 p,float r,float k){ float a=atan(p.x,-p.y), m=1.256637; a=abs(mod(a+m*.5,m)-m*.5); vec2 q=length(p)*vec2(cos(a),sin(a)), B=r*k*vec2(cos(m*.5),sin(m*.5)), e=B-vec2(r,0.); return ((q.x-r)*e.y-q.y*e.x)/length(e); }\n' +
    'float tIsin(vec2 q,float n,float r0,float r1){ float a=atan(q.y,q.x)*n/6.283185; a=abs(fract(a)-.5)*2.; float l=length(q); return max(abs(l-(r0+r1)*.5)-(r1-r0)*.5,(a-.75*(r1-l)/(r1-r0))*l*3.1416/n); }\n' +
    'void tMad(vec2 q,float R,float tur,inout vec3 c,vec3 f2,float t){ float l=length(q); if(l>R*1.12) return; vec3 al=mix(' + g3('#c98a3c') + ',' + g3('#ffe6a2') + ',smoothstep(.35,.65,f2.g)); float as=smoothstep(.26,.36,f2.r*.5+f2.b*.5); vec3 gec=mix(' + g3('#4a4fb4') + ',' + g3('#6c66cc') + ',f2.g), lil=mix(' + g3('#c79af0') + ',' + g3('#f0c4f4') + ',f2.g), gul=mix(' + g3('#ffb0c8') + ',' + g3('#ffd8d0') + ',f2.g), sar=mix(' + g3('#f0b24a') + ',' + g3('#ffe9a4') + ',f2.g);\n' +
    ' float bant=smoothstep(.05,-.05,abs(l-R*.90)-R*.08), g=smoothstep(.05,.02,abs(l-R*1.0)-.055)+smoothstep(.04,.015,abs(l-R*.80)-.03); c=mix(c,gec,bant*.70); float ic=smoothstep(.04,-.04,l-R*.78), d;\n' +
    ' if(tur<.5){ d=tIsin(q,12.,R*.36,R*.70); c=mix(c,sar,smoothstep(.03,-.03,d)*.62*as); d=l-R*.30; c=mix(c,sar,smoothstep(.03,-.03,d)*.85*as); g+=smoothstep(.035,.012,abs(d)-.03); }\n' +
    ' else if(tur<1.5){ c=mix(c,gec,ic*.42); d=max(l-R*.52,-(length(q-vec2(R*.24,-R*.10))-R*.43)); c=mix(c,sar,smoothstep(.03,-.03,d)*.88*as); d=tYil(q-vec2(R*.26,-R*.10),R*.20,.55); c=mix(c,gul,smoothstep(.03,-.03,d)*.9*as); }\n' +
    ' else if(tur<2.5){ for(int k=0;k<3;k++){ float o=R*(.30+.19*float(k)), a=t*(.16-.04*float(k))+float(k)*2.2; g+=smoothstep(.035,.012,abs(l-o)-.018)*.8; vec2 e=q-o*vec2(cos(a),sin(a)); float r=R*(.07+.018*float(k)); c=mix(c,k==0?gul:k==1?lil:gec*1.3,smoothstep(.03,-.03,length(e)-r)); g+=smoothstep(.03,.01,abs(length(e)-r)-.022); } c=mix(c,sar,smoothstep(.03,-.03,l-R*.15)*.9); }\n' +
    ' else if(tur<3.5){ d=tIsin(q,8.,0.,R*.52); vec2 q2=mat2(.9239,-.3827,.3827,.9239)*q; d=max(-tIsin(q2,4.,-R*.05,R*.74)*-1.,-9.); c=mix(c,lil,smoothstep(.03,-.03,tIsin(q2,8.,R*.05,R*.56))*.75*as); c=mix(c,sar,smoothstep(.03,-.03,tIsin(q,8.,-R*.0,R*.76))*step(l,R*.76)*.72*as); c=mix(c,gul,smoothstep(.03,-.03,l-R*.17)); g+=smoothstep(.03,.01,abs(l-R*.17)-.025); }\n' +
    ' else { c=mix(c,gec,ic*.30); c=mix(c,lil,smoothstep(.03,-.03,tIsin(q,20.,R*.52,R*.76))*.55*as); d=tYil(q,R*.50,.62)-R*.05; c=mix(c,sar,smoothstep(.04,-.04,d)*.80*as); g+=smoothstep(.04,.015,abs(d)-.04); d=tYil(q,R*.28,.62)-R*.03; c=mix(c,gul,smoothstep(.04,-.04,d)*.75*as); }\n' +
    ' float a=atan(q.y,q.x)*12./6.283185; float id=floor(a+.5); float w=(a-id)*.5236*l; vec2 s=vec2(w,l-R*.90); float yy=mod(id,2.); g+=yy>.5?smoothstep(.02,-.02,tYil(s,.24,.55)):smoothstep(.02,-.02,length(s)-.075); float pr=.5+.5*sin(t*1.1-id*.5236*2.); c=mix(c,al,clamp(g,0.,1.)*as*.95); c+=' + g3('#ffe9a8') + '*smoothstep(.55,.0,length(s))*.22*pr*bant; }\n';
  var MAD = [['a0', 3.1, 0], ['a1', 4.5, 1], ['a2', 4.5, 2], ['a3', 4.9, 3], ['fn', 2.7, 0], ['g1', 2.6, 1], ['dev', 6.4, 3], ['teras', 6.8, 4]];
  var yerEk = !g3 ? '' : 'vec3 t=dTas(w*.46+b*.05); { float e=dd+b*.10; c=mix(c,c*1.16+vec3(.03,.02,.01),smoothstep(-.62,-.50,e)*(1.-dz*0.)); vec3 al=mix(' + g3('#c98a3c') + ',' + g3('#ffe6a2') + ',smoothstep(.35,.65,f2.g)); c=mix(c,al,smoothstep(.06,.03,abs(e+.62))*.85*smoothstep(.26,.36,f2.r*.5+f2.b*.5)*yo); } float ek=smoothstep(.10,.03,t.x); c*=.94+.12*t.y; c=mix(c,c*1.14+.01,smoothstep(.20,.12,t.x)*(1.-ek)*.55*yo); c=mix(c,c*vec3(.70,.69,.88),ek*.62*mix(.35,1.,yo));\n' +
    '{ float tw=.45+.55*sin(uT*(.8+t.y*2.)+t.y*50.); vec2 i=floor(w/.62),f=fract(w/.62)-.5; float h=dh(i+4.); vec2 p=f-(vec2(dh(i+1.),dh(i+2.))-.5)*.6; float R=.05+.05*h; float yk=1.-yo; float v=step(h,mix(.10,.62,yk)); c+=mix(' + g3('#a8b8ff') + ',' + g3('#ffe2a0') + ',step(.5,fract(h*31.)))*v*(smoothstep(R,R*.3,length(p))*.55+smoothstep(.16,.0,abs(p.x)+abs(p.y)*7.)*.35+smoothstep(.16,.0,abs(p.y)+abs(p.x)*7.)*.35)*(.4+.6*sin(uT*1.4+h*70.)); }\n' +
    MAD.map(function (m) { var a = alan(m[0]); return 'if(abs(w.x-(' + a.x.toFixed(1) + '))<' + (m[1] * 1.15).toFixed(2) + '&&abs(w.y-(' + a.z.toFixed(1) + '))<' + (m[1] * 1.15).toFixed(2) + ') tMad(w-vec2(' + a.x.toFixed(1) + ',' + a.z.toFixed(1) + '),' + m[1].toFixed(2) + ',' + m[2].toFixed(1) + ',c,f2,uT);'; }).join('\n') +
    /* rüzgâr yolu: taşa işlenmiş samanyolu ırmağı */
    '\nif(w.y<-103.&&w.y>-147.5&&abs(w.x)<6.4){ float gi=smoothstep(-103.,-105.,w.y)*smoothstep(-147.5,-145.5,w.y), m=w.x-sin(w.y*.21)*1.15, e=abs(m); vec3 k1=texture2D(uFir,vec2(m*.050,w.y*.016)+uT*vec2(.0,.004)).rgb, k2=texture2D(uFir,vec2(m*.11,w.y*.030)-uT*vec2(.0,.003)).rgb; float n=k1.r*.65+k2.r*.35+.13*(1.-e/2.7)-.02; vec3 r=mix(' + g3('#3d3fa4') + ',' + g3('#6a55cc') + ',smoothstep(.36,.52,n)); r=mix(r,' + g3('#c58ae4') + ',smoothstep(.50,.64,n)*.85); r=mix(r,' + g3('#ffc4d8') + ',smoothstep(.62,.74,n)*.8); r*=.94+.10*t.y; r=mix(r,r*.72,ek*.6); float ir=smoothstep(2.75,2.65,e)*gi; c=mix(c,r,ir*.92);\n' +
    ' vec2 i=floor(w/.8),f=fract(w/.8)-.5; float h=dh(i+14.); vec2 p=f-(vec2(dh(i+11.),dh(i+12.))-.5)*.5; float pr=.45+.55*sin(uT*1.6+h*60.); c+=' + g3('#fff0c4') + '*step(h,.42)*ir*pr*(smoothstep(.13,.02,length(p))+smoothstep(.3,.0,abs(p.x)+abs(p.y)*8.)*.7+smoothstep(.3,.0,abs(p.y)+abs(p.x)*8.)*.7);\n' +
    ' vec3 al=mix(' + g3('#c98a3c') + ',' + g3('#ffe6a2') + ',smoothstep(.35,.65,f2.g)); float g=smoothstep(.05,.02,abs(e-2.78)-.06)+smoothstep(.04,.015,abs(abs(w.x)-5.0)-.035); float u=fract(w.y/2.4)*2.4-1.2; g+=smoothstep(.02,-.02,tYil(vec2(abs(w.x)-4.3,u),.26,.55)); c=mix(c,al,clamp(g,0.,1.)*gi*.92*smoothstep(.26,.36,f2.r*.5+f2.b*.5)); }';

  var HARITA = {
    tema: 'tepe', tohum: 23, sinir: [-31, -165, 34, 7], alanlar: ALAN,
    yollar: [{ nok: [[0, 1], [0, -10], [0, -21]], en: 4.4 }, { nok: [[0, -21], [-20, -40]], en: 4.2, duz: true }, { nok: [[-20, -40], [-12, -46], [-4.5, -50.4], [5, -57]], en: 4.4 }, { nok: [[5, -57], [12.5, -55.2], [19, -53.3], [28, -50]], en: 3.2, iz: 0 }, { nok: [[5, -57], [3, -64], [1.6, -70], [0, -76]], en: 4.6 }, { nok: [[0, -76], [0, -84], [0, -95]], en: 4.6 }, { nok: [[0, -95, 7], [0, -101, 7], [0, -146, 12], [0, -154, 12]], en: 12, iz: 0, dalga: .1 }],
    delik: DEL, kopru: KOP,
    boya: { ana: ['#a9aae0', '#9091d2'], leke: '#c0a8e4', yol: ['#e6d9e4', '#fff0dc'], kenar: '#ffe2a0', yamac: ['#292b80', '#6c50b4'], kare: 0 }, dis: { tur: 'gece', y: -3, renk: '#4a46b4', renk2: '#ffb8d4', dudak: .9 },
    temaEk: { yerUst: yerUst, yerEk: yerEk, sisY: [.2, -4.6], ort: '#ece6fa', golge: '#6a68c0', golge2: '#6c68c4', sis: '#4a46b4', sis2: '#ffb8d4', parla: '#cfe0ff', murekkep: '#241a5c', isikRenk: ALTIN, isikGuc: .62, haleGuc: .55, benek: .22, huzme: 0, huzmeRenk: '#c8d4ff', huzmeGuc: .055,
      p: { kaya1: '#474da0', kaya2: '#a0a8ea', kayaUst: null, ot: ['#4f6cb8', '#b8ccff'], tas1: '#7079c4', tas2: '#e2e6ff', altin: '#e2a040', altin2: '#ffe9a6', kristal: [['#5a8cf0', '#d8f6ff'], ['#9a6cf0', '#ffd8ff']], yoltas1: '#a8b0ea', yoltas2: '#f4f4ff', yosun: '#8f98dc', yosun2: '#a9a4e6', dokuntu: ['#ffe2a0', '#ffc0dc', '#c8d8ff', '#fff'], govde1: '#54458c', govde2: '#a48ad0', cicek: ['#ffe9a0', '#ffc0e0', '#c8dcff'], meyve: null, z: 0 } },
    acik: [[0, -95, 9], [0, -154, 9]].concat(HEY.map(function (h) { return [h[1], h[2], 1.7]; })).concat([[-20.5, -50.4, 3], [13.8, -64.8, 1.8], [6, -80.2, 2.2], [-8.6, -55.4, 2.8]]).concat(SIPER.map(function (s) { return [s.x, s.z, 1.6]; })), isiklar: ISIK, koy: KOY,
    leke: [{ tur: 'catlak', sik: .022, boy: [1.2, 2.2], yol: .3 }, { tur: 'yaprak', sik: .03, boy: [.8, 1.3], oba: .55 }],
    toz: [{ tur: 'isik', renk: '#fff0b8', renk2: '#c8b0ff', sayi: 60, boy: .06, hiz: [.06, .12, .03] }],
    serp: [{ tur: ['t_cicek', 'ot', 't_cicek'], sik: .55, d: [-1.0, .15], boy: [.9, 1.4], yol: .4, oba: .5, ara: .5, kati: 0, duz: .5 }, { tur: ['t_pulkaya', 'kristal', 't_sutun', 'kaya'], sik: .10, d: [-.35, .35], boy: [.55, .9], ara: 1.4, yol: 1.0, alcak: 't_cicek', kati: 0, duz: 0 }, { tur: 'kaya', sik: .35, d: [-.05, .7], boy: [.3, .6], ara: .8, kati: 0, duz: 0 }, { tur: 'ot', sik: .7, d: [-1.0, .3], boy: [.7, 1.1], yol: .2, oba: .42 }, { tur: 't_bulut', sik: .06, d: [1.1, 2.6], boy: [.9, 1.5], ara: 1.6, kati: 0, duz: 0, yon: 0, yDer: .4, serbest: 1 }],
    huzme: []
  };
  [['a0', 0], ['a1', -24], ['a1', 24], ['a2', -30], ['a2', 20], ['a3', -20], ['a3', 30], ['fn', 0], ['g1', 0]].forEach(function (q, n) { var a = alan(q[0]), g = q[1] * PI / 180; HARITA.huzme.push([a.x + sin(g) * (a.rx + 1), a.z - cos(g) * (a.rz + 1.5), 1.3 + n % 3 * .4, 8]); });

  /* ---------- oyun ---------- */
  var S = null, SOZ = { yildizcik: 'yildizcik_ders', ruyacik: 'ruyacik_ders' };
  function kule() { if (S && S.kule) return S.kule; var o = DUNYA.nesne('t_kule'); S.b.grup.add(o); return S.kule = o; }
  var UY = null;
  BOLUM.tanim('tepe', {
    sira: 10, yoldas: 'piril', dev: 'ulu', muzik: 'tepe', hava: null, renk: { perde: '#1c1f5a', gok: '#4a46b4', sis: null, isik: '#f0f0ff', golge: '#4a3f98' }, harita: HARITA, basla: { x: 0, z: 1.8, yon: PI },
    devAlani: { x: 0, z: -95, r: 8.5, yol: [[0, -95], [0, -146]], teras: { x: 0, z: -154, r: 9 } }, devKapi: { x: 0, z: -85.6, yon: PI, en: 4.2, tur: 'dev' },
    yol: [{ x: -5.2, z: -36.4, r: 6.6, n: 1 }, { x: 2.2, z: -45, r: 8.4, n: 2 }, { x: 8.2, z: -72.6, r: 7.6, n: 3 }] /* çizim yolun yanındaki boşlukta canlanır, Feza'yı örtmez */,
    alanlar: [
      zorDalga({ ad: 'a1', x: 0, z: -21, r: 7, kapi: { x: -6.7, z: -27.3, yon: -2.33, en: 4 }, dalga: [[['yildizcik', 1], ['kozalak', 1]], [['kozalak', 4], ['yildizcik', 1]], [['yildizcik', 3], ['kozalak', 3]]] }, [[['kozalak', 3], ['paten', 2]]]),
      zorDalga({ ad: 'a2', x: -20, z: -40, r: 7, kapi: { x: -12.4, z: -45.6, yon: 2.2, en: 4.2 }, dalga: [[['ruyacik', 1], ['paten', 2]], [['simsekcik', 2], ['paten', 3]], [['ruyacik', 2], ['simsekcik', 2], ['paten', 2]]] }, [[['yildizcik', 3], ['ruyacik', 1], ['paten', 1]]]),
      zorDalga({ ad: 'a3', x: 5, z: -57, r: 7.4, kapi: { x: 2.9, z: -65.6, yon: PI + .15, en: 4.4 }, dalga: [[['yildizcik', 2], ['kozalak', 3]], [['ruyacik', 2], ['simsekcik', 2], ['kitapcik', 2]], [['yildizcik', 2], ['paten', 2], ['ruyacik', 2]], [['kitapcik', 2], ['simsekcik', 1], ['kozalak', 2]]], seckin: 'ruyacik' }, [[['yildizcik', 2], ['simsekcik', 2], ['ruyacik', 1]]]),
      { ad: 'fn', x: 0, z: -76, r: 4.2, dinlen: true }],
    sandiklar: [{ x: 9.8, z: -62.2, tur: 'altin', icerik: 'safakz' }, { x: 28, z: -51.8, tur: 'gizli', icerik: '*toz' }, { x: -26.2, z: -43.2, tur: 'gumus', icerik: '*toz' }],
    comlekler: [[-3.2, -1.4], [-4.0, -.6], [3.4, -1.9], [-7.2, -22.4], [-7.4, -21.3], [6.6, -24.6], [6.9, -17.2], [-26.4, -37.4], [-27, -38.3], [-14, -37.6], [9.8, -51], [8.8, -50.4], [-1.4, -61.2], [-2.2, -60.3], [30.8, -49], [25.4, -48.6], [-4.4, -76.6], [4.6, -75.2], [-6.4, -92.6], [-6.8, -93.6], [6.4, -97.6], [6.9, -96.6]],
    fenerler: [[-2.9, -77.6]],
    kur: async function (b) {
      S = { b: b, bas: [], ruz: null, gor: {}, kule: null, siper: [] }; var t = T(); if (!t) return;
      t.kur(b.grup, { kivrim: KIV, pence: { x: -8.9, y: 4.25, z: -55.7, yon: .5, boy: 1.12, faz: 2.6 }, heykel: HEY.map(function (h) { return { no: h[0], x: h[1], z: h[2], yon: h[3] }; }), tul: TUL }); await MV.nefes(0);
      BAS.forEach(function (q) { S.bas.push(t.basamak(Object.assign({ grup: b.grup }, q))); }); S.pence = DUNYA.engel({ x: -8.7, z: -55.2, r: 2.35 }); S.goz = DUNYA.engel({ x: -20.5, z: -50.9, r: 2.7 });
      SIPER.forEach(function (s) { var o = DUNYA.nesne('t_siper'); o.position.set(s.x, DUNYA.y(s.x, s.z), s.z); b.grup.add(o); S.siper.push(DUNYA.engel({ x: s.x, z: s.z - .1, en: 2.2, der: .6 }, { alcak: true })); }); await MV.nefes(0);
      S.ruz = t.ruzgar({ grup: b.grup, x0: -3.2, x1: 6.4, z0: -73.5, z1: -58, guc: 3.4, ara: 7, ilk: 1.2, sn: 1.9, siper: SIPER, kosul: function () { return b.evre === 'gez' && b.alanlar[2].bitti && !b.alanlar[3].bitti && OYUNCU.z < -58 && OYUNCU.z > -73.5; } });
      var k = kule(); k.position.set(0, -2, -206); k.scale.setScalar(8.6);
      if (window.OLAY && OLAY.on && !UY) { UY = 1; OLAY.on('uyanis', function (v) { if (S && T() && v && (v.evre === 'goz' || v.evre === 'isaret')) T().safak(OYUNCU.x || 0, OYUNCU.z || -154); }); }
    },
    kuleKoy: function (x, z, s, y) { if (!S) return null; var k = kule(); k.position.set(x, y == null ? -2 : y, z); k.scale.setScalar(s || 8.6); return k; },
    guncelle: function (b, dt) {
      if (!S || !T()) return; T().guncelle(dt); if (S.kule) S.kule.visible = b.evre === 'dev' || b.evre === 'bitti';
      if (b.evre === 'savas' && window.DERS && (S.bek = (S.bek || 0) - dt) <= 0) { S.bek = .4; var L = DUSMAN.canli || []; for (var i = 0; i < L.length; i++) { var d = L[i]; if (SOZ[d.tur] && !S.gor[d.tur] && !d.seckin && d.durum !== 'dogus') { (function (d) { if (DERS.ver({ ad: d.tur, soz: SOZ[d.tur], yer: function () { return d; }, halka: 1, bekle: true, sn: 6, ok: function () { return !(d.can > 0); } })) S.gor[d.tur] = 1; })(d); break; } } }
      if (b.evre === 'gez' && window.DERS && S.ruz && S.ruz.hal === 'uyari' && !S.gor.ruz) { var s = SIPER[OYUNCU.z < -65 ? 1 : 0]; if (DERS.ver({ ad: 'ruzgar_tepe', soz: 'ulu_ders', yer: function () { return s; }, halka: 1.2, sn: 5, ok: function () { return S && S.ruz && S.ruz.siper; } })) S.gor.ruz = 1; }
    },
    alanBasla: function () { }, alanBitti: function () { }, bosalt: function () { if (T()) T().bosalt(); S = null; },
    bilgi: function () { return S ? { basamak: S.bas.map(function (q) { return q.acik; }), ruzgar: S.ruz && S.ruz.hal } : {}; }
  });
})();
