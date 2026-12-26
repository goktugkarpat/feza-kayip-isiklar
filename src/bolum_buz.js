/* 5. diyar: BUZ GEÇİDİ. Tepeden aşağı inen karlı geçit: yerleşim, boya, dekor, ışık, alanlar, kızak yolları, buz sütunları. Sahibi: b_buz. Nesneler: src/dekor_buz.js */
(function () {
  'use strict';
  var PI = Math.PI, sin = Math.sin, cos = Math.cos, IP = !!(window.MV && !MV.pc);
  /* ---------- yer ---------- */
  var ALAN = [
    { ad: 'a0', x: 0, z: 0, rx: 7, rz: 6, y: 6, ton: '#8c827c' }, { ad: 'a1', x: -18, z: -19, rx: 9, rz: 8, y: 4.8, ton: '#76848a' }, { ad: 'a2', x: 8, z: -35, rx: 9.5, rz: 8, y: 3.8, ton: '#827e8e' }, { ad: 'a3', x: 32, z: -51, rx: 9, rz: 8, y: 3, ton: '#74888a' },
    { ad: 'g1', x: 52, z: -40, rx: 5, rz: 4.5, y: 3, ton: '#8c7c90' }, { ad: 'a4', x: 6, z: -68, rx: 10, rz: 8.5, y: 2, ton: '#847e90' }, { ad: 'fn', x: -17, z: -79, rx: 6, rz: 5, y: 1.6, ton: '#90847a' }, { ad: 'a5', x: -4, z: -99, rx: 10, rz: 8.5, y: .8, ton: '#788294' },
    { ad: 'dev', x: 20, z: -122, rx: 10.4, rz: 9.8, y: 0, dalga: .12, ton: '#7a8092' }, { ad: 'beden', x: 20, z: -140.5, rx: 17.5, rz: 9.8, y: -.25, dalga: .5, ton: '#787e94' }
  ]; ALAN.forEach(function (a) { a.tur = 'elips'; if (a.dalga == null) a.dalga = .32; });
  var DV = { x: 20, z: -122, r: 8.5 }, KOY = [], ISIK = [];
  function alan(ad) { for (var i = 0; i < ALAN.length; i++) if (ALAN[i].ad === ad) return ALAN[i]; }
  var YOL = {
    y0: { nok: [[0, -1], [-4.6, -7.6], [-12, -13], [-18, -19]], en: 4.4 }, y1: { nok: [[-18, -19], [-9.4, -26.4], [-1.2, -29.4], [8, -35]], en: 4.6 }, y2: { nok: [[8, -35], [17.6, -40.6], [24, -45.6], [32, -51]], en: 4.4 }, y3: { nok: [[32, -51], [23.4, -58.4], [15.4, -61.6], [6, -68]], en: 4.6 }, yg: { nok: [[32, -51], [40.2, -47.6], [46, -43.4], [52, -40]], en: 3.2, iz: 0 },
    y4: { nok: [[6, -68], [-3.6, -71.4], [-10, -76], [-17, -79]], en: 4.4 }, y5: { nok: [[-17, -79], [-19.4, -87], [-13.6, -93.6], [-4, -99]], en: 4.6 }, y6: { nok: [[-4, -99], [5.4, -104.6], [11.6, -112], [20, -122]], en: 4.8 }
  };
  /* yol boyunca nokta: alanın kenarından d kadar sonra */
  var EGRI = {}; function egri(k) { if (!EGRI[k]) { var N = YOL[k].nok, L = [], n = 60, C = new THREE.CatmullRomCurve3(N.map(function (q) { return new THREE.Vector3(q[0], 0, q[1]); })); for (var i = 0; i <= n; i++) { var p = C.getPoint(i / n); L.push([p.x, p.z]); } EGRI[k] = L; } return EGRI[k]; }
  function disari(k, ad, d, ters) { var L = egri(k).slice(), a = alan(ad), t = 0, p = null; if (ters) L.reverse(); for (var i = 1; i < L.length; i++) { var q = L[i]; if (Math.hypot((q[0] - a.x) / a.rx, (q[1] - a.z) / a.rz) < 1) continue; if (p) t += Math.hypot(q[0] - p[0], q[1] - p[1]); p = q; if (t >= d) return { x: q[0], z: q[1], yon: Math.atan2(q[0] - L[i - 1][0], q[1] - L[i - 1][1]), i: ters ? L.length - 1 - i : i }; } return { x: a.x, z: a.z, yon: 0, i: 0 }; }
  function kapi(k, ad, o) { var p = disari(k, ad, .5); return Object.assign({ x: +p.x.toFixed(2), z: +p.z.toFixed(2), yon: p.yon, en: 4.2 }, o); }
  function kizak(k, a, b) { var i = disari(k, a, 1.5).i, j = disari(k, b, -9, 1).i, L = egri(k), N = [], n = 9; j = Math.min(60, j + 3); for (var m = 0; m <= n; m++) N.push(L[Math.round(i + (j - i) * m / n)]); return { ad: k, nok: N, en: 2.5 }; }

  /* k(tür, alan, saat yönünde derece (0 = kuzey, 90 = doğu), kenardan dışarı u, seçenek) */
  function k(tur, ad, der, d, o) { var a = alan(ad), q = der * PI / 180, s = sin(q), c = cos(q), R = 1 / Math.hypot(s / a.rx, c / a.rz) + d; KOY.push([tur, a.x + s * R, a.z - c * R, Object.assign({ yon: -q * .7 * (c > -.2 ? 1 : -1), y: d > .9 ? a.y - .08 : undefined }, o)]); }
  function i(x, z, r, renk, guc, o) { ISIK.push(Object.assign({ x: x, z: z, r: r, renk: renk, guc: guc || .6 }, o)); }
  function w(ad, dx, dz, r, renk, guc) { var a = alan(ad); i(a.x + dx, a.z + dz, r, renk, guc, { hale: 0 }); }
  var SIC = '#ffb45e', YES = '#7dffc8', MOR = '#b48aff', PEM = '#ff9ae0', MAV = '#8fdcff';

  /* a0: sıcak kamp. Kubbe ev, kızak, fener */
  k('u_ev', 'a0', 34, 1.9, { no: 0, yon: -.35 }); k('u_kizak', 'a0', 62, -.6, { yon: -.7 }); k('u_cam', 'a0', 4, 2.0, { no: 0, boy: 1.05 }); k('u_cam', 'a0', 64, 2.2, { no: 1, boy: .9 }); k('u_fener', 'a0', 12, .5, { yon: 0 }); k('u_cam', 'a0', -72, 2.0, { no: 1, boy: 1 }); k('u_dikit', 'a0', 80, 1.2, { no: 0 }); k('u_cicek', 'a0', 100, .1, { no: 1 }); k('u_kaya', 'a0', -98, 1.2, { no: 1 });
  w('a0', 2.6, -3.4, 5.2, SIC, .55); w('a0', 3, .8, 4, MAV, .3);
  /* a1: donmuş dev şelalenin dibi */
  k('u_selale', 'a1', 4, 1.9, { no: 0, yon: 0, boy: 1.22 }); k('u_cam', 'a1', -46, 1.7, { no: 0, boy: 1.15 }); k('u_cam', 'a1', -62, 2.2, { no: 1, boy: 1 }); k('u_dikit', 'a1', 44, 1.0, { no: 1, boy: 1.25 }); k('u_kaya', 'a1', 58, 1.6, { no: 0, boy: 1.2 }); k('u_cicek', 'a1', -30, .1, { no: 0, boy: 1.2 }); k('u_cicek', 'a1', 32, .1, { no: 1, boy: 1.1 }); k('u_fener', 'a1', -84, .5, { yon: 0 }); k('u_dikit', 'a1', -104, 1.0, { no: 0 });
  w('a1', 0, -6.6, 5.4, MAV, .55); w('a1', -5, 1, 5, YES, .3); w('a1', 4.6, 2, 5, MOR, .3);
  /* a2: devin ayak izi; iki yanda gülen mamut kabartması */
  k('u_mamut', 'a2', -26, 2.0, { yon: .32, boy: 1.02 }); k('u_mamut', 'a2', 30, 2.0, { yon: -.34, boy: 1.02 }); k('u_cam', 'a2', 3, 2.0, { no: 1, boy: 1.1 }); k('u_fener', 'a2', 2, .3, { yon: 0 }); k('u_dikit', 'a2', 62, 1.0, { no: 0, boy: 1.1 }); k('u_cicek', 'a2', 52, .1, { no: 0 }); k('u_cicek', 'a2', -52, .1, { no: 1 }); k('u_kaya', 'a2', 80, 1.4, { no: 1 }); k('u_cam', 'a2', -74, 1.9, { no: 0, boy: .95 });
  w('a2', 0, 0, 5, MAV, .5); w('a2', -6, 2, 4.6, MOR, .35); w('a2', 6, 1.6, 4.6, PEM, .3);
  /* a3: donmuş gölcük, buz sütunları */
  k('u_selale', 'a3', -20, 1.9, { no: 1, yon: .15, boy: 1.0 }); k('u_balon', 'a3', 26, 1.2, { no: 0, yon: 0, boy: 1.15 }); k('u_balon', 'a3', 42, 1.8, { no: 1, yon: 0, boy: .9 }); k('u_cam', 'a3', 12, 2.2, { no: 0, boy: 1.05 }); k('u_dikit', 'a3', -58, 1.1, { no: 1, boy: 1.2 }); k('u_cicek', 'a3', -44, .1, { no: 0 }); k('u_cam', 'a3', 92, 1.9, { no: 1 }); k('u_fener', 'a3', 98, .4, { yon: PI }); k('u_kaya', 'a3', -84, 1.4, { no: 0 });
  w('a3', 0, .5, 5.4, YES, .42); w('a3', -5, -3, 4.4, MAV, .4); w('a3', 5.4, 3, 4.4, MOR, .32);
  /* g1: buzda donmuş uçurtma */
  k('u_ucurtma', 'g1', 0, .9, { yon: 0, boy: 1.05 }); k('u_cicek', 'g1', -48, .0, { no: 1, boy: 1.2 }); k('u_cicek', 'g1', 44, .0, { no: 0, boy: 1.2 }); k('u_dikit', 'g1', 66, .8, { no: 1 }); k('u_cam', 'g1', -32, 2.0, { no: 1, boy: .9 }); k('u_dikit', 'g1', 92, .9, { no: 0, boy: .8 }); w('g1', 0, -1, 4.6, PEM, .55); w('g1', 0, 2, 3.6, YES, .35);
  /* a4: kuzey ışığı aynası */
  k('u_selale', 'a4', -30, 2.0, { no: 1, yon: .22, boy: 1.0 }); k('u_selale', 'a4', 14, 2.1, { no: 0, yon: -.1, boy: 1.15 }); k('u_balon', 'a4', -7, .9, { no: 2, yon: 0 }); k('u_cam', 'a4', 72, 1.8, { no: 0, boy: 1.0 }); k('u_cam', 'a4', -62, 1.8, { no: 1, boy: 1.0 }); k('u_cicek', 'a4', 36, .1, { no: 1, boy: 1.2 }); k('u_cicek', 'a4', -50, .1, { no: 0, boy: 1.1 }); k('u_dikit', 'a4', 88, 1.0, { no: 1 }); k('u_kaya', 'a4', 98, 1.5, { no: 1 });
  w('a4', 0, 0, 6.4, MOR, .4); w('a4', -5.4, 2, 4.4, YES, .36); w('a4', 5.4, -1.6, 4.4, PEM, .36);
  /* fn: küçük kubbe köyü, dinlenme */
  k('u_ev', 'fn', -52, 2.2, { no: 1, yon: .5, boy: .9 }); k('u_ev', 'fn', 34, 2.4, { no: 0, yon: -.4, boy: .78 }); k('u_kizak', 'fn', -80, -.5, { yon: .9 }); k('u_cam', 'fn', 8, 2.6, { no: 0, boy: 1.0 }); k('u_cam', 'fn', -86, 2.0, { no: 1, boy: .95 }); k('u_cicek', 'fn', 58, .1, { no: 0 }); w('fn', 0, 0, 5.8, SIC, .55);
  /* a5: mamut kapısı; dev sütunların önü */
  k('u_mamut', 'a5', 3, 2.0, { yon: 0, boy: 1.28 }); k('u_selale', 'a5', -34, 2.0, { no: 0, yon: .3, boy: 1.0 }); k('u_dikit', 'a5', 24, 1.0, { no: 1, boy: 1.45 }); k('u_dikit', 'a5', -14, .7, { no: 0, boy: 1.3 }); k('u_balon', 'a5', 38, 1.4, { no: 1, yon: 0, boy: 1.05 }); k('u_cam', 'a5', 56, 2.0, { no: 0, boy: 1.1 }); k('u_cam', 'a5', -64, 1.9, { no: 1, boy: 1.05 }); k('u_cicek', 'a5', 32, .0, { no: 1 }); k('u_fener', 'a5', -84, .4, { yon: 0 }); k('u_kaya', 'a5', 74, 1.4, { no: 0 });
  w('a5', 0, 0, 6.4, MAV, .4); w('a5', -5, 2.4, 4.6, MOR, .4); w('a5', 5, -3, 4.6, YES, .3);
  /* dev: buz pisti. Yanlarda görkem, kuzeyi boş (beden yeri), güneyi alçak */
  [[-74, 3.6, 'u_balon', { no: 0, boy: 1.2 }], [74, 3.6, 'u_balon', { no: 2, boy: 1.2 }], [-92, 2.2, 'u_cam', { no: 0 }], [92, 2.2, 'u_cam', { no: 0 }], [-104, 1.4, 'u_dikit', { no: 1, boy: 1.2 }], [104, 1.4, 'u_dikit', { no: 1, boy: 1.2 }], [-60, 1.5, 'u_dikit', { no: 0, boy: .7 }], [60, 1.5, 'u_dikit', { no: 0, boy: .7 }]].forEach(function (q) { k(q[2], 'dev', q[0], q[1], Object.assign({ yon: 0 }, q[3])); });
  [[-84, 2.2, 'u_selale', { no: 0, yon: .7, boy: 1.05 }], [84, 2.2, 'u_selale', { no: 1, yon: -.7, boy: 1.05 }], [-52, 1.8, 'u_cam', { no: 0, boy: 1.2 }], [52, 1.8, 'u_cam', { no: 0, boy: 1.2 }], [-34, 2, 'u_selale', { no: 1, yon: .2, boy: 1.1 }], [34, 2, 'u_selale', { no: 0, yon: -.2, boy: 1.1 }], [0, 2.4, 'u_kaya', { no: 1, boy: 1.5 }]].forEach(function (q) { k(q[2], 'beden', q[0], q[1], q[3]); });
  w('dev', 0, 0, 8.6, MAV, .42); w('dev', -7, 0, 5, YES, .4); w('dev', 7, 0, 5, MOR, .42); w('beden', 0, 0, 10, MOR, .4); w('beden', -10, 0, 6, PEM, .35); w('beden', 10, 0, 6, YES, .35);
  /* yol boyları: kemerler, fenerler */
  (function () { [['y0', 'a0', 4.6, 'u_kemer'], ['y2', 'a2', 4.4, 'u_kemer'], ['y4', 'a4', 4.4, 'u_kemer'], ['y6', 'a5', 4.4, 'u_kemer']].forEach(function (q) { var p = disari(q[0], q[1], q[2]); KOY.push([q[3], p.x, p.z, { yon: p.yon > PI / 2 || p.yon < -PI / 2 ? p.yon + PI : p.yon, kati: 0 }]); });
    [['y1', 'a1', 6, 1], ['y3', 'a3', 6, 1], ['y5', 'fn', 5.5, 1], ['y6', 'a5', 8, 1]].forEach(function (q) { var p = disari(q[0], q[1], q[2]), e = YOL[q[0]].en / 2 + .5, a = p.yon + PI / 2, x = p.x + sin(a) * e, z = p.z + cos(a) * e; if (cos(a) > 0) { x = p.x - sin(a) * e; z = p.z - cos(a) * e; } KOY.push(['u_fener', x, z, { yon: 0, kati: 0 }]); }); })();

  var GR = window.ZEMIN && ZEMIN.g3, YEREK = GR && `{
      /* karın kendi yüzü: rüzgâr kıvrımları, mavi gölge çanakları, pırıltı */
      float kv=sin((w.x*.55+w.y*1.05)*1.35+(f3.r-.5)*9.+b*1.6); c=mix(c,c*vec3(.86,.91,1.),smoothstep(.55,.98,kv)*.55*yo); c=mix(c,vec3(1.),smoothstep(-.70,-.98,kv)*.35*yo);
      c=mix(c,c*vec3(.70,.79,.98),smoothstep(-.25,.9,dd+b*.7)*.75);
      c=mix(c,${GR('#ffffff')},smoothstep(.26,.0,abs(dd+.16+b*.45))*.55);
      vec2 pi=floor(w/.42),pf=fract(w/.42)-.5; float ph=dh(pi+1.9); pf+=(vec2(ph,dh(pi+6.1))-.5)*.7; c+=step(ph,.16)*smoothstep(.075,.02,length(pf))*pow(.5+.5*sin(uT*1.7+ph*190.),4.)*.5;
      /* kızak izleri: yol boyunca iki ince çizgi */
      float iz=smoothstep(.075,.03,abs(yd+.62+b*.10))+smoothstep(.06,.02,abs(yd+.98+b*.10))*.7; c=mix(c,${GR('#8fa9de')},min(iz,1.)*smoothstep(-3.6,-2.7,dd)*.6*dz);
      /* yerde kayan kuzey ışığı */
      c=mix(c,c*(vec3(.80)+dKuzey(w,uT)*.62),.62*dz);
      vec2 q=w-vec2(8.,-35.); if(dot(q,q)<16.) c=dIz(q-vec2(0.,.3),1.02,c,b);
      q=w-vec2(-18.,-19.); if(dot(q,q)<40.){ float l=length(q*vec2(.92,1.05)),u=atan(q.y,q.x); float s=abs(fract((u*3./6.2832)+l*.24+b*.05)-.5); c=mix(c,${GR('#9dbdf0')},smoothstep(.10,.03,s)*smoothstep(.6,1.6,l)*smoothstep(5.6,3.6,l)*.75); c=mix(c,vec3(1.),smoothstep(.17,.11,s)*smoothstep(.07,.12,s)*smoothstep(.6,1.6,l)*smoothstep(5.6,3.6,l)*.8); }
      q=w-vec2(32.,-51.); if(length(q/vec2(8.,6.5))<1.){ vec2 t=(q-vec2(.4,.8))/vec2(5.0,3.5); float k=(1.-length(t)-b*.16); vec2 t2=(q-vec2(-4.6,-1.9))/vec2(2.2,1.5); k=max(k,1.-length(t2)-b*.2); c=dBuzz(w,k*.8,c,uT); }
      q=w-vec2(6.,-68.); if(length(q/vec2(9.,7.6))<1.){ vec2 t=(q-vec2(0.,.4))/vec2(7.2,5.6); c=dBuzz(w,(1.-length(t)-b*.14)*1.2,c,uT); }
      q=w-vec2(-4.,-99.); if(dot(q,q)<60.){ float l=length(q*vec2(.90,1.06))+b*.14; float r=abs(fract(l*.78)-.5); float m=smoothstep(6.4,5.2,l)*smoothstep(1.7,2.2,l); c=mix(c,${GR('#a3bdec')},smoothstep(.16,.05,r)*m*.6); c=mix(c,vec3(1.),smoothstep(.36,.46,r)*m*.6); vec2 p=q-vec2(-.0,.2); c=dBuzz(w,(1.75-length(p*vec2(.9,1.06))-b*.3)*.6,c,uT); }
      q=w-vec2(20.,-122.); { float l=length(q); if(l<10.){ c=dBuzz(w,(8.9-l-b*.35)*.5,c,uT); float u=atan(q.x,q.y); float s=abs(mod(u+.5236,1.0472)-.5236); vec2 p=vec2(cos(s),sin(s))*l; float d=max(p.y,p.x-6.9); for(int n=0;n<3;n++){ float x0=2.3+float(n)*1.55,L=1.7-float(n)*.30; vec2 t=p-vec2(x0,0.); float h=clamp(dot(t,vec2(.5,.866)),0.,L); d=min(d,length(t-vec2(.5,.866)*h)); } d=min(d,abs(l-1.15)); d=min(d,abs(l-7.75)); d+=b*.03; c=mix(c,${GR('#3f86d0')},smoothstep(.30,.15,d)*.40); c=mix(c,${GR('#f4fdff')},smoothstep(.15,.09,d)*.92); } }
      q=(w-vec2(20.,-140.)); if(length(q/vec2(17.,9.))<1.) c=dBuzz(w,(1.-length(q/vec2(15.6,8.2))-b*.10)*1.6,c,uT);
      c=mix(c,mix(c,mix(vec3(.86,.40,.10),vec3(1.42,1.06,.40),smoothstep(.15,.95,dot(c,vec3(.25,.55,.2)))),.80*smoothstep(0.,.6,uUya)),smoothstep(uUya*46.-3.,uUya*46.-9.,length(w-vec2(20.,-126.)))*step(.001,uUya)); c+=vec3(1.,.72,.25)*.55*step(.001,uUya)*smoothstep(3.4,.0,abs(length(w-vec2(20.,-126.))-uUya*46.));
    }`;
  var HARITA = {
    tema: 'buz', tohum: 5, sinir: [-30, -150, 60, 8], alanlar: ALAN, yollar: Object.keys(YOL).map(function (q) { return YOL[q]; }),
    boya: { ana: ['#eaf3fd', '#cfe0f6'], leke: '#dbe8fa', yol: ['#c2d2f2', '#aec2ec'], kenar: '#a8e4f8', yamac: ['#3f5a9a', '#7fa4dc'] }, dis: { tur: 'bosluk', y: -7, dudak: 2.7, renk: '#28589a', renk2: '#4f86c8' },
    temaEk: { yerUst: 'uniform float uUya;' + (window.DEKOR && DEKOR.buzYer || ''), yerEk: DEKOR.buzYer ? YEREK : null, sisY: [-2.2, -8.2], ort: '#e6edfa', golge: '#7f97dc', golge2: '#8fa8ee', sis: '#28589a', sis2: '#4f86c8', parla: '#e4faff', murekkep: '#1f2456', isikRenk: SIC, isikGuc: .42, haleGuc: .8, benek: .34, huzme: 0,
      p: { kaya1: '#4a62a8', kaya2: '#93aee2', kayaUst: '#c8dbf8', kayaUst2: '#f6fbff', ot: ['#6f9cd4', '#d4f0ff'], egrelti: ['#5c8cc8', '#bfe6fa'], govde1: '#5c3f5c', govde2: '#a8788a', yaprak: ['#2c6a8c', '#58a8ac'], cicek: ['#a8f0ff', '#ffc4f0', '#ffffff'], tas1: '#6c86c4', tas2: '#c8dcf8', yoltas1: '#9fbae8', yoltas2: '#e4f2ff', yosun: '#dfeafc', yosun2: '#ffffff', dokuntu: ['#e8f8ff', '#a8d4f8'], kar: '#f6faff', karGolge: '#a9c2ee' } },
    acik: [[DV.x, DV.z, 8.2], [-17, -80.4, 1.6]], isiklar: ISIK, koy: KOY,
    leke: [],
    toz: [{ tur: 'isik', renk: '#c4fff0', renk2: '#ffc4fc', sayi: 40, boy: .055, hiz: [.10, .06, .03] }],
    serp: [
      { tur: ['u_cam', 'u_cam', 'u_kaya', 'u_dikit'], sik: .16, d: [1.0, 2.5], boy: [.8, 1.12], ara: 1.35, alcak: 'u_yigin', duz: 0, kati: 0 },
      { tur: ['u_yigin', 'u_yigin', 'u_yigin', 'u_dikit'], sik: .62, d: [.12, 1.1], boy: [.55, .95], ara: .62, kati: 0, duz: 0 }, { tur: 'u_yigin', sik: .30, d: [1.1, 2.6], boy: [.9, 1.4], ara: .8, kati: 0, duz: 0 },
      { tur: 'u_cicek', sik: .22, d: [-1.0, .3], boy: [.65, .95], kati: 0, duz: 0, ara: .5, yol: .5, oba: .52 }, { tur: 'ot', sik: .5, d: [-1.6, .3], boy: [.45, .75], yol: .4, oba: .54 }]
  };
  /* ---------- görüş: güneyde kalıp oynanan yeri örtecek yüksek nesne konmaz ---------- */
  var BOY = { u_selale: [5.0, 3.2], u_kemer: [0, 0], u_ev: [2.3, 1.8], u_cam: [3.4, 1.1], u_mamut: [3.7, 2.4], u_ucurtma: [3.2, 1.3], u_balon: [2.0, .9], u_dikit: [1.7, .5], u_fener: [2.4, .6], u_kaya: [1.3, .9], u_cicek: [.7, .4], u_kizak: [.6, .6], u_sutun: [2.6, .5] };
  function mes(x, z) { var j, m, a, en = 99, N = HARITA.yollar; for (j = 0; j < ALAN.length; j++) { a = ALAN[j]; en = Math.min(en, (Math.hypot((x - a.x) / a.rx, (z - a.z) / a.rz) - 1) * Math.min(a.rx, a.rz)); } for (j = 0; j < N.length; j++) for (m = 0; m + 1 < N[j].nok.length; m++) { var p = N[j].nok[m], q = N[j].nok[m + 1], vx = q[0] - p[0], vz = q[1] - p[1], t = Math.max(0, Math.min(1, ((x - p[0]) * vx + (z - p[1]) * vz) / (vx * vx + vz * vz))); en = Math.min(en, Math.hypot(x - p[0] - vx * t, z - p[1] - vz * t) - N[j].en / 2); } return en; }
  function kapar(e) { var B = BOY[e[0]]; if (!B) return 0; var s = e[3] && e[3].boy || 1, H = (B[0] * s - .4) * .74, W = B[1] * s * .8, d, n = 0; for (d = .3; d < H; d += .3) if (mes(e[1] - W, e[2] - d) < -.3 || mes(e[1], e[2] - d) < -.3 || mes(e[1] + W, e[2] - d) < -.3) n += .3; return n; }
  var ATLA = []; HARITA.koy = []; KOY.forEach(function (e) {
    if (e[0] === 'u_kemer') return HARITA.koy.push(e); var B = BOY[e[0]], gen = B ? B[1] * (e[3] && e[3].boy || 1) : .5, dus = /cicek|kizak|dikit|fener/.test(e[0]) ? -9 : gen * .55;
    if (kapar(e) <= .7 && (dus < 0 || mes(e[1], e[2]) > dus)) return HARITA.koy.push(e); ATLA.push(e[0] + ' ' + e[1].toFixed(0) + ',' + e[2].toFixed(0) + ' ' + kapar(e).toFixed(1) + ' ' + mes(e[1], e[2]).toFixed(1));
    if (e[0] === 'u_selale') { var o = e[3]; for (var b = .9; b > .5; b -= .1) { o.boy = b; if (kapar(e) <= .7 && mes(e[1], e[2]) > 3.2 * b * .55) return HARITA.koy.push(e); } } if (mes(e[1], e[2]) > .5) HARITA.koy.push(['u_yigin', e[1], e[2], { boy: 1, kati: 0 }]); });
  /* uçurum kenarından sarkan donmuş perdeler: alanların güneyi */
  ALAN.forEach(function (a, m) { if (a.ad === 'beden') return; [-34, 0, 34].forEach(function (der, n) { var q = (180 + der) * PI / 180, s = sin(q), c = cos(q), R = 1 / Math.hypot(s / a.rx, c / a.rz) + 2.5, x = a.x + s * R, z = a.z - c * R; if (mes(x, z) < 2.0 || mes(x, z + 3) < 1.5) return; HARITA.koy.push(['u_asma', x, z, { no: (m + n) % 2, yon: -(der * PI / 180) * .8, y: a.y - 5.25, boy: 1 }]); }); });
  /* aşağıdan yükselen doruklar: tepesi en yakın yolun altında */
  [[17, -13, 1.05, 1], [28, -27, 1.15, 0], [-36, -34, 1.2, 0], [-13, -44, 1.15, 0], [-22, -60, 1.1, 1], [27, -79, 1.2, 0], [44, -66, 1.15, 0], [38, -98, 1.15, 0], [-32, -96, 1.1, 1], [13, -86, .9, 1], [60, -56, 1, 1], [-31, -8, 1.1, 1], [44, -28, 1, 1], [-14, -119, 1.1, 0], [45, -122, 1.1, 1], [14, -18, .8, 0], [-2, -49, .85, 1], [-13, 10, 1, 0], [15, 9, 1, 1], [-32, -72, 1, 0]].forEach(function (q) { var u = mes(q[0], q[1]); if (u < 5.2) { ATLA.push('zirve ' + q[0] + ',' + q[1] + ' ' + u.toFixed(1)); return; } var en = 1e9, y = 0; ALAN.forEach(function (a) { var d = Math.hypot(a.x - q[0], a.z - q[1]) - a.rx; if (d < en) { en = d; y = a.y; } }); HARITA.koy.push(['u_zirve', q[0], q[1], { no: q[3], boy: q[2], y: y - .9 - 8.5 * q[2], yon: 0 }]); });
  /* koruyucu alanının kuzey kıyısı: alçak kar ve buz bordürü (geçilmez, görünür) */
  var BORDUR = []; for (var bd = -66; bd <= 66; bd += 7.4) { var bq = bd * PI / 180; BORDUR.push([DV.x + sin(bq) * 9.75, DV.z - cos(bq) * 9.45, bq]); }
  BORDUR.forEach(function (q, n) { HARITA.koy.push([n % 3 === 1 ? 'u_dikit' : 'u_yigin', q[0], q[1], { boy: n % 3 === 1 ? .42 : .74, no: n % 2, yon: -q[2], kati: 0 }]); });

  /* ---------- oyun ---------- */
  var S = null, KIZAK = [kizak('y1', 'a1', 'a2'), kizak('y3', 'a3', 'a4'), kizak('y5', 'fn', 'a5')];
  function orta(kod, n, r) { var L = egri(kod), p = L[30]; return { x: p[0], z: p[1], r: r || 3, n: n }; }
  function dersVer(o) { try { return window.DERS && DERS.ver && DERS.ver(o); } catch (e) { return false; } }
  BOLUM.tanim('buz', {
    sira: 5, yoldas: 'hala', dev: 'karhan', muzik: 'buz', hava: 'kar', renk: { perde: '#2a5a94', gok: '#28589a', sis: null, isik: '#e4ecff', golge: '#4a4a9c' },
    harita: HARITA, basla: { x: 0, z: 1.6, yon: PI }, devAlani: DV, devKapi: kapi('y6', 'a5', { en: 4.6 }), yol: [orta('y1', 1), orta('y3', 2), orta('y6', 3)],
    alanlar: [
      { ad: 'a1', x: -18, z: -19, r: 6.4, kapi: kapi('y1', 'a1'), dalga: [[['paten', 2]], [['paten', 4]], [['paten', 5]]] },
      { ad: 'a2', x: 8, z: -35, r: 6.6, kapi: kapi('y2', 'a2'), dalga: [[['kardan', 2]], [['paten', 3], ['kardan', 1]], [['paten', 3], ['kardan', 2]]] },
      { ad: 'a3', x: 32, z: -51, r: 6.4, kapi: kapi('y3', 'a3'), dalga: [[['kostebek', 2]], [['kardan', 2], ['kostebek', 2]], [['paten', 3], ['kostebek', 2]]] },
      { ad: 'a4', x: 6, z: -68, r: 7, kapi: kapi('y4', 'a4'), dalga: [[['paten', 4], ['kostebek', 1]], [['kardan', 3], ['kostebek', 2]], [['paten', 3], ['kardan', 1], ['kostebek', 2]]] },
      { ad: 'fn', x: -17, z: -79, r: 4, dinlen: true },
      { ad: 'a5', x: -4, z: -99, r: 7, dalga: [[['kardan', 2], ['kostebek', 3]], [['paten', 4], ['kostebek', 1]]], seckin: 'kardan' }],
    sandiklar: [{ x: 37.6, z: -55.4, tur: 'tahta' }, { x: 52, z: -40.8, tur: 'gizli', icerik: null }, { x: 2.6, z: -95.2, tur: 'gumus', icerik: null }],
    comlekler: [[-2.9, -2.6], [-3.6, -1.9], [3.6, -2.4], [-24.4, -17.2], [-24.8, -18.2], [-11.8, -16.6], [1.4, -31.2], [14.8, -32.4], [15.2, -33.4], [26.0, -47.6], [38.6, -49.4], [48.8, -41.8], [54.8, -38.4], [-1.6, -65.6], [13.6, -65.4], [14, -66.4], [-20.8, -76.8], [-12.0, -98.0], [-11.4, -97.0], [4, -101], [13.4, -118.4], [13.0, -119.4], [27, -118.6], [27.4, -119.6]],
    fenerler: [[-17, -80.4]],
    kur: async function (b) {
      S = { b: b, uya: 0, uyaT: -1, sut: [], kd: 0, sd: 0 }; var yer = DUNYA.grup && DUNYA.grup.getObjectByName('yer'), m = yer && yer.children[0] && yer.children[0].material; if (m && m.uniforms) m.uniforms.uUya = S.uUya = { value: 0 }; if (DUNYA.W && DUNYA.W.deniz) DUNYA.W.deniz.visible = false;
      if (DEKOR.buzGol) S.gol = DEKOR.buzGol({ grup: b.grup, y: -9.2 }); await MV.nefes(0); if (DEKOR.kizakYolu) S.kizak = DEKOR.kizakYolu({ grup: b.grup, yollar: KIZAK }); await MV.nefes(0);
      if (DEKOR.buzSutun) [[27.6, -53.6], [35.4, -47.4], [1.2, -70.4], [11.2, -64.6], [-9.4, -101.6], [2.6, -103.0]].forEach(function (q) { S.sut.push(DEKOR.buzSutun({ x: q[0], z: q[1], grup: b.grup })); });
      if (DEKOR.sisTulu) { var L = [[-1.5, -75, 3, .35], [-13, -65, 3.6, .4], [15.5, -72, 3.2, .4], [-14.5, -96, 3.8, .55], [6.2, -95, 3.6, .5], [-6, -108, 4, .5], [8, -106.5, 3.4, .55], [13, -110, 3.4, .6], [8.6, -118, 4, .75], [31, -117, 4, .75], [9.4, -127, 4.4, .8], [31, -127.6, 4.4, .8], [20, -133, 6.5, .75], [6, -139, 5.6, .8], [34, -139, 5.6, .8], [14, -146, 6, .8], [27, -146, 6, .8]]; S.sis = DEKOR.sisTulu({ grup: b.grup, yer: L }); }
      BORDUR.forEach(function (q) { DUNYA.engel({ x: q[0], z: q[1], r: .72 }); });
      if (DEKOR.catlakDuvar) { var p = disari('yg', 'a3', 1.6); S.duvar = DEKOR.catlakDuvar({ x: p.x, z: p.z, yon: p.yon + PI, en: 3.4 }); } await MV.nefes(0);
    },
    guncelle: function (b, dt) {
      if (!S) return; var K = SAHNE.kamera, u = ZEMIN.U.uKam.value; if (S.gol) S.gol.izle(K.position.x, u.z || K.position.z); if (S.kizak) S.kizak.guncelle(dt);
      if (S.uyaT >= 0 && S.uya < 1) { S.uya = Math.min(1, S.uya + dt / 2.5); if (S.uUya) S.uUya.value = S.uya; if (S.sis) { S.sis.malz.uniforms.uAl.value = Math.min(1, S.uya * 2); S.sis.malz.uniforms.uSon.value = 1 - .65 * S.uya; } if (S.gol) S.gol.malz.uniforms.uAl.value = S.uya; }
      if (!S.sd && b.evre === 'savas' && b.alan === 'a3' && window.DERS && (S.sb = (S.sb || 0) + dt) > 1.5) { var P = null, en = 7; S.sut.forEach(function (p) { var d = Math.hypot(p.x - OYUNCU.x, p.z - OYUNCU.z); if (p.hal === 'hazir' && d < en) { en = d; P = p; } }); if (P && dersVer({ ad: 'buzsutun', soz: 'buzsutun_ders', yer: function () { return P; }, halka: 1.1, bekle: true, sn: 12, ok: function () { return P.hal !== 'hazir'; } })) S.sd = 1; }
    },
    bosalt: function () { if (S && S.kizak) S.kizak.bitir(); (window.DEKOR && DEKOR.buzSutunlar || []).slice().forEach(function (p) { p.bitir(); }); S = null; },
    bilgi: function () { return S ? { kizak: !!(S.kizak && S.kizak.binik), sutun: S.sut.map(function (p) { return p.hal; }), uyanis: +S.uya.toFixed(2) } : {}; }, atla: ATLA
  });
  OLAY.on('uyanis', function (v) { if (S && v && (v.evre === 'goz' || v.evre === 'isaret') && S.uyaT < 0) S.uyaT = 0; });
  OLAY.on('dev', function (v) { if (S && v && v.evre === 'son' && !window.UYANIS) S.uyaT = 0; });
})();
