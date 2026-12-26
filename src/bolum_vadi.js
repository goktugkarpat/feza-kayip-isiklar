/* 8. diyar: EJDERHA VADİSİ. Yerleşim, boya, ışık, alanlar, altın ırmaklar, fışkıranlar, yavruyla top oyunu, uyanışta altın dalga. Sahibi: b_vadi. Süsler: src/dekor_vadi.js */
(function () {
  'use strict';
  var PI = Math.PI, sin = Math.sin, cos = Math.cos, hyp = Math.hypot;
  function E(ad, x, z, rx, rz, y, ton) { return { ad: ad, tur: 'elips', x: x, z: z, rx: rx, rz: rz, y: y, dalga: ad === 'dev' ? .1 : .4, ton: ton }; }
  var ALAN = [E('a0', 0, 0, 7, 6, 0, '#8c8478'), E('a1', -14, -20, 9, 8, .6, '#8e8272'), E('a2', 14, -37, 9, 8, 1, '#8e7c80'), E('a3', -14, -55, 9.2, 8, 1.6, '#80887c'), E('a4', 15, -73, 10, 8.5, 2.2, '#96846c'), E('g1', 39, -66, 5, 4.5, 2.6, '#8478a4'), E('fn', -4, -89, 6, 5, 2.8, '#947c74'), E('a5', -18, -108, 9.5, 8, 3.4, '#887a94'), E('dev', 8, -131, 9.2, 9, 4, '#8c80a0')];
  var DV = { x: 8, z: -131, r: 8.5 }, KOY = [], ISIK = [], YAV = [], CAG = [];
  function alan(ad) { for (var i = 0; i < ALAN.length; i++) if (ALAN[i].ad === ad) return ALAN[i]; }
  /* k(tür, alan, derece (0 kuzey, 90 doğu), kenardan dışarı u, seçenek) */
  function yer(ad, der, d) { var a = alan(ad), q = der * PI / 180, s = sin(q), c = cos(q), R = 1 / hyp(s / a.rx, c / a.rz) + d; return [a.x + s * R, a.z - c * R, q, c]; }
  function k(tur, ad, der, d, o) { var p = yer(ad, der, d); KOY.push([tur, p[0], p[1], Object.assign({ yon: -p[2] * .7 * (p[3] > -.2 ? 1 : 0) }, o)]); }
  function i(x, z, r, renk, guc, o) { ISIK.push(Object.assign({ x: x, z: z, r: r, renk: renk, guc: (guc || .8) * .6 }, o)); }
  function n(ad, der, d, boy, no, o) { k('v_yuva', ad, der, d, Object.assign({ no: no, boy: boy }, o)); }   // yuva; no 1'e canlı yavru oturur
  var SIC = '#ffc27a', PEM = '#ff9a90', ALTI = '#ffcf5a', MOR = '#b79aff';

  /* a0: vadinin kapısı. Geniş açıklık, ilk yuva, ırmak hemen önünde */
  k('v_agac', 'a0', -58, 2.2, { no: 0, boy: 1.0 }); n('a0', 40, 1.7, .95, 1); k('v_pulkaya', 'a0', 66, 1.6, { no: 0, boy: 1.0 }); k('v_fener', 'a0', -28, .3); k('v_fener', 'a0', 20, .3); k('v_yumurta', 'a0', 92, .1, { no: 0 }); k('v_oyuncak', 'a0', -86, -.2, { yon: .5 }); k('v_cali', 'a0', 118, .5, { no: 0 }); k('v_cali', 'a0', -118, .5, { no: 1 });
  /* a1: üst üste yuvalar yamacı, çağlayan */
  n('a1', -52, 2.0, 1.1, 1); n('a1', -36, 2.4, .95, 0); n('a1', 24, 1.8, 1.05, 1); k('v_kule', 'a1', 2, 5.4, { boy: .82 }); k('v_agac', 'a1', -78, 2.4, { no: 1, boy: 1.05 }); k('v_fener', 'a1', 58, .3); k('v_fener', 'a1', -20, .3); k('v_yumurta', 'a1', -64, .2, { no: 1 }); k('v_hazine', 'a1', 38, .4, { boy: .85 }); k('v_pulkaya', 'a1', -98, 1.1, { no: 0, boy: .9 }); k('v_cali', 'a1', 86, .4, { no: 0 });
  /* a2: ejderha oyuncakları, büyük ağaç */
  k('v_agac', 'a2', 52, 2.4, { no: 0, boy: 1.15 }); n('a2', 30, 2.0, 1.05, 1); n('a2', -30, 1.9, 1.0, 0); n('a2', 72, 2.2, .95, 1); k('v_oyuncak', 'a2', 12, .3, { yon: -.4, boy: 1.15 }); k('v_oyuncak', 'a2', 84, .1, { yon: -1.0, boy: .8 }); k('v_fener', 'a2', -48, .3); k('v_fener', 'a2', 40, .3); k('v_pulkaya', 'a2', 100, 1.2, { no: 0, boy: .95 }); k('v_yumurta', 'a2', -14, .2, { no: 0 }); k('v_cali', 'a2', -92, .5, { no: 1 });
  /* a3: imza: dev yuva */
  k('v_devyuva', 'a3', -10, 2.1, { yon: 0, boy: 1.0 }); n('a3', -58, 2.1, 1.05, 1); n('a3', 48, 2.0, 1.0, 1); k('v_agac', 'a3', -82, 2.4, { no: 0, boy: 1.05 }); k('v_fener', 'a3', -42, .3); k('v_fener', 'a3', 28, .3); k('v_pulkaya', 'a3', 64, 1.1, { no: 1, boy: .9 }); k('v_yumurta', 'a3', -68, .2, { no: 0 }); k('v_hazine', 'a3', 78, .2, { boy: .8 }); k('v_cali', 'a3', -106, .5, { no: 0 });
  /* a4: top oyunu alanı: ortası boş, kuzeyde kule ve yuvalar */
  k('v_kule', 'a4', -24, 2.6, { boy: .9 }); n('a4', -46, 2.0, 1.05, 1); n('a4', 6, 1.7, 1.0, 0); k('v_agac', 'a4', 36, 2.6, { no: 1, boy: 1.1 }); k('v_fener', 'a4', -34, .3); k('v_fener', 'a4', 48, .3); k('v_pulkaya', 'a4', -72, 1.3, { no: 0, boy: 1.05 }); k('v_oyuncak', 'a4', -58, .2, { yon: .7, boy: 1.0 }); k('v_yumurta', 'a4', 18, .2, { no: 1 }); k('v_cali', 'a4', 104, .5, { no: 1 }); k('v_cali', 'a4', -100, .5, { no: 0 });
  /* ırmağın öbür kıyısındaki yamaçta küçük yuvalar: her yerden minik başlar bakar */
  [['a1', -22, 6.2, .8, 1], ['a1', 14, 6.6, .75, 0], ['a1', 30, 7.4, .8, 1], ['a2', 22, 6.0, .8, 1], ['a2', -20, 6.4, .8, 1], ['a2', 38, 7.2, .7, 0], ['a3', -30, 6.8, .8, 1], ['a3', 20, 6.4, .8, 1], ['a3', 34, 7.4, .75, 0], ['a4', 22, 6.6, .8, 1], ['a4', -8, 6.8, .75, 0], ['a5', -12, 6.0, .8, 1], ['a5', 26, 7.2, .8, 1], ['a5', 4, 6.6, .75, 0], ['a0', 24, 6.4, .8, 1], ['a0', 48, 6.4, .75, 0]].forEach(function (q) { n(q[0], q[1], q[2], q[3], q[4]); });
  /* g1: gizli köşe: hazine ve sürpriz yavru */
  k('v_devyuva', 'g1', 6, 1.9, { yon: .4, boy: .8 }); k('v_hazine', 'g1', -48, .3, { boy: 1.05 }); k('v_hazine', 'g1', 62, .3, { boy: .9 }); k('v_fener', 'g1', -26, .3); k('v_fener', 'g1', 42, .3); k('v_agac', 'g1', 84, 2.2, { no: 1, boy: 1.0 }); k('v_yumurta', 'g1', 98, .1, { no: 0 });
  /* fn: dinlenme */
  k('v_agac', 'fn', 50, 2.0, { no: 0, boy: 1.05 }); n('fn', -30, 1.8, 1.0, 1); k('v_oyuncak', 'fn', 80, -.1, { yon: -.8, boy: .9 }); k('v_yumurta', 'fn', 24, .2, { no: 1 }); k('v_pulkaya', 'fn', -76, 1.2, { no: 1, boy: .85 }); k('v_fener', 'fn', -52, .3);
  /* a5: seçkin alanı */
  k('v_kule', 'a5', -34, 2.7, { boy: .95 }); n('a5', -54, 2.0, 1.1, 1); n('a5', 14, 1.9, 1.05, 0); n('a5', 34, 1.9, .95, 1); k('v_agac', 'a5', -80, 2.4, { no: 1, boy: 1.1 }); k('v_fener', 'a5', -18, .3); k('v_fener', 'a5', 46, .3); k('v_hazine', 'a5', -4, .4, { boy: .9 }); k('v_pulkaya', 'a5', 74, 1.2, { no: 0, boy: 1.0 }); k('v_yumurta', 'a5', -66, .2, { no: 1 }); k('v_cali', 'a5', 98, .4, { no: 0 });
  /* koruyucu alanı: kuzeyi (30×16) boş altın göl; süs yalnız iki yanda */
  k('v_fener', 'dev', -78, .9, { boy: 1.15 }); k('v_fener', 'dev', 78, .9, { boy: 1.15 }); k('v_pulkaya', 'dev', -96, 2.0, { no: 1, boy: 1.0 }); k('v_pulkaya', 'dev', 96, 2.0, { no: 1, boy: 1.0 }); k('v_hazine', 'dev', 112, .6, { boy: .85 }); k('v_yumurta', 'dev', -112, .5, { no: 0 }); KOY.push(['v_kule', -16.5, -141, { boy: .95, yon: .5 }], ['v_kule', 32, -142, { boy: 1, yon: -.5 }], ['v_agac', -14.6, -131, { no: 0, boy: 1.1 }], ['v_agac', 28.5, -132, { no: 1, boy: 1.1 }]);

  /* ırmak kolları: her biri bir alanın kuzeyinden doğar, yolu keser, sonraki alanın yanından akar */
  var IR = [
    { N: [[36, -11.4], [20, -10], [9, -9.8], [1, -9.6], [-3.5, -10.6], [-8, -7.6], [-15, -8.0], [-26, -8.6], [-44, -9]], y: -.55, c: [-6, -9.1] },
    { N: [[-46, -30], [-26, -30.6], [-16, -31.7], [-7, -33.3], [-2, -31.2], [1.8, -26], [7, -23.2], [17, -24.4], [30, -27], [46, -28]], y: .1, c: [0, -28.5] },
    { N: [[46, -46], [28, -46.8], [16, -48.4], [7, -50.6], [2, -48.6], [-1.8, -43.4], [-7, -40.8], [-17, -41.8], [-30, -44.5], [-46, -45]], y: .55, c: [0, -46] },
    { N: [[-46, -64], [-28, -65], [-16, -66.7], [-7, -68.8], [-1.6, -66.8], [2.4, -61.4], [8, -58.8], [17, -59.6], [30, -61], [46, -57]], y: 1.1, c: [.5, -64] },
    { N: [[46, -82], [30, -83], [20, -85], [11, -87.2], [6.8, -85.4], [2.0, -79.6], [-4, -77.4], [-14, -79], [-28, -82], [-46, -82]], y: 1.75, c: [4.4, -82.4] },
    { N: [[40, -103], [20, -101.4], [4, -102.6], [-5, -101.2], [-10, -97.2], [-15.4, -93], [-24, -92], [-36, -94], [-48, -95]], y: 2.35, c: [-10, -97.2] },
    { N: [[-48, -118], [-32, -119], [-20, -119.9], [-12, -123.6], [-7.4, -122.0], [-2.4, -116.2], [4, -113.2], [16, -114], [30, -116], [44, -117]], y: 2.9, c: [-4.8, -119] }];
  var SIRA = ['a0', 'a1', 'a2', 'a3', 'a4', 'fn', 'a5', 'dev'], YOL = [], KOP = [], DEL = [], ACIK = [], KEN = [];
  IR.forEach(function (r, m) {
    var a = alan(SIRA[m]), b = alan(SIRA[m + 1]), ux = b.x - a.x, uz = b.z - a.z, l = hyp(ux, uz); ux /= l; uz /= l; var nx = -uz, nz = ux, C = r.c, y = (a.y + b.y) / 2, e = (b.y - a.y) / l * 3, kv = m & 1 ? -1 : 1; r.ux = ux; r.uz = uz; r.nx = nx; r.nz = nz;
    /* hafif kıvrımlı yol: köprüyü dik geçer */
    YOL.push({ nok: [[a.x, a.z], [a.x + (C[0] - a.x) * .55 + nx * 1.1 * kv, a.z + (C[1] - a.z) * .55 + nz * 1.1 * kv], [C[0] - ux * 3, C[1] - uz * 3], [C[0] + ux * 3, C[1] + uz * 3], [C[0] + (b.x - C[0]) * .5 - nx * 1.1 * kv, C[1] + (b.z - C[1]) * .5 - nz * 1.1 * kv], [b.x, b.z]], en: 4.3 });
    DEL.push({ nok: r.N, en: 3.7, tur: 'su', y: r.y, dalga: .45 }); KOP.push({ nok: [[C[0] - ux * 2.9, C[1] - uz * 2.9, y - e], [C[0] + ux * 2.9, C[1] + uz * 2.9, y + e]], en: 3.1, kavis: .42 });
    [-1, 1].forEach(function (s) { KOY.push(['v_kaburga', C[0] + ux * 2.75 * s, C[1] + uz * 2.75 * s, { yon: Math.atan2(ux, uz), boy: .92 }]); }); ACIK.push([C[0], C[1], 3.4]);
    r.N.forEach(function (q, j) { if (j && j < r.N.length - 1) i(q[0], q[1], 5.6, '#ffb640', .8, { hale: 0 }); });
  });
  YOL.push({ nok: [[15, -73], [23, -71.6], [31, -68], [39, -66]], en: 2.9, iz: 0 });
  DEL.push({ x: 8, z: -149.6, rx: 19, rz: 9.2, tur: 'su', y: 3.55, dalga: .5 }, { x: 19.2, z: -34.2, rx: 1.7, rz: 1.1, tur: 'su' }, { x: -20.4, z: -23.2, rx: 1.8, rz: 1.1, tur: 'su' });
  [[-6, -146], [8, -148], [22, -146], [-2, -154], [18, -154]].forEach(function (q) { i(q[0], q[1], 8, '#ffbe50', .75, { hale: 0 }); });
  /* çağlayanlar: ırmağın doğduğu kayalık. [x, z, ırmak y, boy] */
  [[17, -12.9, -.55, .85], [-19.5, -34.2, .1, 1], [20.5, -50.8, .55, 1], [-21.5, -69, 1.1, 1.05], [23.5, -87.8, 1.75, 1.05], [5, -105.4, 2.35, .8], [-24.5, -122.8, 2.9, 1.05], [-4.5, -160, 3.55, 1.25], [8, -161.2, 3.55, 1.5], [20.5, -160, 3.55, 1.25]].forEach(function (q) { var s = q[3]; KOY.push(['v_caglayan', q[0], q[1], { yon: 0, boy: s, y: q[2] - .2 }]); CAG.push({ x: q[0], z: q[1] + .15 * s, y0: q[2] + .02, y1: q[2] + 3.35 * s, en: 2.5 * s, yon: 0 }); ACIK.push([q[0], q[1], 3.2 * s]); i(q[0], q[1] + 2, 5, '#ffd070', .8, { hale: 0 }); });
  /* ejderha kemerleri: vadiye giriş ve koruyucuya giden yol */
  [[YOL[0], 0, 'a0', 1.05], [YOL[6], 6, 'a5', 1.05]].forEach(function (q) { var r = IR[q[1]], a = alan(q[2]), t = 1 / hyp(r.ux / a.rx, r.uz / a.rz); if (q[1] === 0) KOY.push(['v_kemer', -3.7, -5.5, { yon: Math.atan2(-r.ux, -r.uz) * .8, boy: .95 }]); else KOY.push(['v_kemer', a.x + r.ux * (t + 1.6), a.z + r.uz * (t + 1.6), { yon: Math.atan2(-r.ux, -r.uz) * .8, boy: 1.0 }]); });

  /* ışık: her alana geniş sıcak havuz + kendi rengi */
  [['a0', '#ffe0a8', .5], ['a1', '#ffd69a', .5], ['a2', '#ffbfa8', .5], ['a3', '#d8f0c0', .42], ['a4', '#ffd890', .55], ['g1', '#d0b4ff', .6], ['fn', '#ffc890', .6], ['a5', '#f0b8e8', .45], ['dev', '#e8c4ff', .5]].forEach(function (q) { var a = alan(q[0]); ISIK.push({ x: a.x, z: a.z - 1, r: a.rx * 1.45, renk: q[1], guc: q[2], hale: 0 }); });
  KOY.forEach(function (e) { if (e[0] === 'v_fener') i(e[1], e[2] + .3, 4.2, SIC, .85, { h: 1.2 }); else if (e[0] === 'v_hazine') i(e[1], e[2] + .4, 3, ALTI, .7); else if (e[0] === 'v_devyuva') i(e[1], e[2] + 2, 5, PEM, .6, { hale: 0 }); else if (e[0] === 'v_yuva' && e[3].no) i(e[1], e[2] + 1, 3, PEM, .4, { hale: 0 }); });

  var DESENLER = window.ZEMIN && (function (g) { return {
    ust: `
      uniform vec4 uVadi;
      float vKanat(vec2 p,float t){ float fl=.74+.26*sin(t),x=abs(p.x)/fl; float on=.7+.9*sin(min(x,5.)*.60)-.13*x, ar=-.75+.20*x+.38*abs(sin(x*1.75)); float k=smoothstep(on+.22,on-.22,p.y)*smoothstep(ar-.22,ar+.22,p.y)*smoothstep(5.3,4.7,x);
        k=max(k,smoothstep(1.12,.88,length(p*vec2(1.35,.55)))); k=max(k,smoothstep(.62,.42,length((p-vec2(0.,2.55))*vec2(1.,.8)))); float q=clamp((p.y+5.2)/4.,0.,1.); k=max(k,smoothstep(.10,-.10,abs(p.x-.35*sin(p.y*.9+t*.5)*(1.-q))-.05-.34*q)*step(-5.2,p.y)*step(p.y,0.)); return k; }
      vec3 vPul(vec2 w){ vec2 q=w/.86; float r=floor(q.y*2.),d=1.; vec2 id=vec2(0.); for(int k=0;k<2;k++){ float rr=r-1.+float(k); vec2 c=vec2(floor(q.x-.5*mod(rr,2.))+.5+.5*mod(rr,2.),rr*.5); float l=length(q-c); if(l<.64){ d=l/.64; id=vec2(c.x,rr); break; } } return vec3(d,dh(id),0.); }
      float vPence(vec2 w,vec2 c,float a,float s){ vec2 p=(w-c)/s; if(dot(p,p)>9.) return 0.; p=mat2(cos(a),-sin(a),sin(a),cos(a))*p; float k=1.-length((p-vec2(0.,.35))*vec2(.9,1.15)); for(int j=-1;j<=1;j++){ float f=float(j); vec2 u=p-vec2(f*.95,-1.0+abs(f)*.32); u=mat2(cos(f*.38),-sin(f*.38),sin(f*.38),cos(f*.38))*u; k=max(k,1.-length(u*vec2(2.7,1.25))); k=max(k,.55-length((u-vec2(0.,-1.02))*vec2(4.4,2.2))); } return k; }`,
    ek: `{ float su=smoothstep(2.6,.4,sd+b*.8);
      vec2 qd=w-vec2(8.,-131.); float ld=length(qd);
      /* altın çayır: kenarlarda fırça fırça ot */
      { float m=smoothstep(.47,.56,f3.g*.55+f1.r*.45+smoothstep(-4.2,-.2,dd)*.10-.03)*yo*dz; vec3 k=mix(${g('#c39a4c')},${g('#e9cd78')},smoothstep(.36,.62,f2.b*.6+f1.g*.4)); k=mix(k,${g('#a9a85e')},smoothstep(.56,.66,f3.r*.6+f2.g*.4)*.6); c=mix(c,k,m*.82); }
      /* her alanın ortasında ejderha pulu döşeli meydan; kenarı dökülmüş */
      float pr=9.,PR=0.; vec3 pa=vec3(1.); { vec2 u=w-vec2(-14.,-20.); float l=length(u*vec2(1.,1.12)); if(l<8.){ pr=l; PR=4.7; pa=vec3(1.02,.96,.94); } l=length((w-vec2(14.,-37.))*vec2(1.,1.12)); if(l<8.){ pr=l; PR=4.6; pa=vec3(1.06,.90,.86); } l=length((w-vec2(-14.,-55.))*vec2(1.,1.12)); if(l<8.){ pr=l; PR=4.8; pa=vec3(.80,1.04,.92); } l=length((w-vec2(15.,-73.))*vec2(1.,1.12)); if(l<8.){ pr=l; PR=5.2; pa=vec3(1.10,1.0,.72); } l=length((w-vec2(-18.,-108.))*vec2(1.,1.12)); if(l<8.){ pr=l; PR=4.9; pa=vec3(.90,.88,1.22); } l=length(w*vec2(1.,1.12)); if(l<7.){ pr=l; PR=3.4; } l=length((w-vec2(-4.,-89.))*vec2(1.,1.12)); if(l<6.){ pr=l; PR=3.1; } }
      float dv=smoothstep(8.4,8.0,ld+b*.3), kap=PR>0.?smoothstep(.10,-.05,pr-PR+(f1.r-.5)*2.6+(f2.g-.5)*1.4):0.; kap=max(kap,dv);
      if(kap>.01){ vec3 t=vPul(w); vec3 k=mix(${g('#cf8a86')},${g('#f0c49c')},t.y); k=mix(k,${g('#ffe2ac')},step(.90,t.y)); k*=pa*(.90+.20*f2.g); k=mix(k*1.10,k*.90,smoothstep(.1,.85,t.x)); k=mix(k,k*vec3(.60,.48,.64),smoothstep(.84,.97,t.x)*.85); k=mix(k,c,smoothstep(.55,.66,f1.g*.5+f2.r*.5)*.55); c=mix(c,k,kap*.92);
        if(PR>0.){ float h=smoothstep(.20,.13,abs(pr-PR*.62)); c=mix(c,c*vec3(.7,.58,.7),smoothstep(.30,.14,abs(pr-PR*.62))*.5*kap); c=mix(c,mix(${g('#e8a238')},${g('#ffe39a')},smoothstep(.40,.62,f2.g)),h*.95*kap*smoothstep(.68,.56,f1.g)); } }
      /* sıcak toprakta çiçek ve yaprak serpintisi */
      { vec4 z=dCicek(w,.60,.30*smoothstep(.52,.62,gur),${g('#ff9a8a')},${g('#fff2d4')},${g('#ffd257')}); c=mix(c,z.rgb,z.a*yo*(1.-dv)*.95); }
      /* ırmak kıyısı: altın parıltı, ıslak kum */
      c=mix(c,c*vec3(1.16,1.0,.70)+vec3(.12,.075,.0),su*.75*yo+su*.3*(1.-yo)); { vec2 u=w/.55; vec2 id=floor(u); vec2 f=fract(u)-.5; float h=dh(id+4.); f+=(vec2(h,dh(id+9.))-.5)*.6; float pa=pow(.5+.5*sin(uT*2.2+h*60.),4.); c+=vec3(1.,.82,.36)*su*step(h,.40)*(smoothstep(.13,.04,length(f))*(.35+pa)); }
      /* dev pençe izleri */
      { float k=0.; k=max(k,vPence(w,vec2(3.9,2.3),.7,.95)); k=max(k,vPence(w,vec2(-19.8,-15.6),-1.0,1.25)); k=max(k,vPence(w,vec2(19.6,-33.2),.6,1.2)); k=max(k,vPence(w,vec2(8.2,-39.6),.75,1.15)); k=max(k,vPence(w,vec2(21.4,-77.4),-.9,1.4)); k=max(k,vPence(w,vec2(-24.,-106.),-.8,1.15)); k=max(k,vPence(w,vec2(-12.4,-107.2),-.95,1.2)); k+=b*.10; c=mix(c,c*1.14+vec3(.03,.02,0.),smoothstep(-.14,-.02,k)*step(.0001,k+.15)*(1.-smoothstep(0.,.06,k))*step(-.13,k)); c=mix(c,c*vec3(.74,.62,.76),smoothstep(.0,.10,k)*.75); }
      /* koruyucu alanı: altın halkalar ve alev ışınları */
      if(ld<9.){ float a=atan(qd.x,qd.y),r=ld+b*.10; float h1=smoothstep(.17,.11,abs(r-7.5)),h2=smoothstep(.11,.06,abs(r-6.95)),h3=smoothstep(.13,.08,abs(r-2.6)); float u=fract(a*12./6.28318)-.5; float y=clamp((r-3.)/3.4,0.,1.); float al=smoothstep(.03,-.03,abs(u+.10*sin(y*6.))-.30*pow(1.-y,.8)*smoothstep(0.,.12,y))*step(3.,r)*step(r,6.4); vec3 al2=mix(${g('#e8a238')},${g('#ffe39a')},smoothstep(.40,.62,f2.g)); c=mix(c,c*vec3(.66,.56,.72),smoothstep(.30,.18,min(abs(r-7.5),abs(r-2.6)))*.5); c=mix(c,al2,max(max(h1,h2),h3)*.85); c=mix(c,mix(c,al2,.55),al); c=mix(c,mix(c,al2,.5),smoothstep(1.5,1.42,r)*smoothstep(1.0,1.1,r)); }
      /* gökten geçen ejderhaların yumuşak gölgesi */
      { vec2 q=mat2(.86,.51,-.51,.86)*w; float s=floor(q.x/27.); q.x=fract(q.x/27.)*27.-13.5; float T=62.; q.y=mod(q.y-uT*7.4+s*23.,T)-T*.5; if(abs(q.y)<6.5){ float kk=vKanat(q*1.12,uT*3.1+s*2.); c*=mix(vec3(1.),vec3(.60,.52,.78),kk*.5); } }
      /* uyanış: altın dalga (uVadi: x, z, yarıçap, güç) */
      if(uVadi.w>.001){ float r=length(w-uVadi.xy)+b*1.2; c=mix(c,c*vec3(1.12,1.05,.78)+vec3(.05,.03,0.),smoothstep(uVadi.z,uVadi.z-3.,r)*uVadi.w); float bd=smoothstep(2.8,.3,abs(r-uVadi.z))*uVadi.w; c=mix(c,mix(vec3(1.5,.66,.02),vec3(1.9,1.25,.22),smoothstep(.35,1.,bd)),bd*.8); } }` }; })(ZEMIN.g3) || {};

  var HARITA = {
    tema: 'vadi', tohum: 23, sinir: [-31, -153, 46, 7], alanlar: ALAN, yollar: YOL, delik: DEL, kopru: KOP,
    boya: { ana: ['#e3a384', '#d28c78'], leke: '#cdb068', yol: ['#edc48c', '#f8dcaa'], kenar: '#ffd98a', yamac: ['#7f4066', '#d98474'] }, dis: { tur: 'orman', yuk: 3.1, y: -3, renk: '#8a2f3f', guney: .5 },
    temaEk: { yerUst: DESENLER.ust, yerEk: DESENLER.ek, ort: '#ffe8d2', golge: '#8a68ac', golge2: '#9470b4', sis: '#8a2f3f', sis2: '#e88a58', sisY: [-2.6, -6], parla: '#ffe0a0', murekkep: '#3a1636', isikRenk: '#ffc890', isikGuc: .85, haleGuc: .8, benek: .34, huzme: 0, huzmeRenk: '#ffdca0', huzmeGuc: .15, su: ['#ffdc62', '#ff9f1e', '#fffbe0'],
      p: { kaya1: '#7a3f5f', kaya2: '#e2937c', kayaUst: '#d6a85a', kayaUst2: '#f6dc92', ot: ['#b08a44', '#f2d878'], egrelti: ['#a87a44', '#ecc86c'], govde1: '#6a3a58', govde2: '#c4927c', yaprak: ['#c23f4e', '#ff9a58'], tac2: ['#cf6a34', '#ffd05c'], cicek: ['#ff8f7c', '#fff0d0', '#ffd257'], cicekIsi: .2, tas1: '#b0788a', tas2: '#ffdcb8', altin: '#e8a038', altin2: '#ffe7a0', yuva: ['#8a5a4a', '#f0cc94', '#b07c56'], pul: ['#a83c5c', '#ff8f6c'], yoltas1: '#eab07c', yoltas2: '#fff0c0', yosun: '#c8a050', yosun2: '#e8c86c', dokuntu: ['#ff9a5a', '#ffd066', '#d8566a', '#fff0d0'], mantar: [['#ff7a5a', '#ffe0a8', '#ffa878']], kristal: [['#ff8a5a', '#ffe0a0']], meyve: '#ffd257' } },
    acik: [[-14, -20, 4.3], [14, -37, 4.2], [-14, -55, 4.4], [15, -73, 4.8], [-18, -108, 4.5], [0, 0, 3], [DV.x, DV.z, 9.6], [8, -148, 17], [-4, -89, 1.6]].concat(ACIK), isiklar: ISIK, koy: KOY, huzme: [],
    leke: [{ tur: 'otlar', sik: .16, boy: [1, 1.7], yol: .3 }, { tur: 'yaprak', sik: .05, boy: [1.1, 1.7], oba: .5 }, { tur: 'cakil', sik: .03, boy: [.7, 1.1] }],
    toz: [{ tur: 'isik', renk: '#ffdc7a', renk2: '#ffb05a', sayi: 60, boy: .06, hiz: [.18, .22, 0] }, { tur: 'yaprak', renk: '#fff2dc', renk2: '#ff9a7a', sayi: 14, boy: .10, hiz: [.5, -.28, .15] }],
    serp: [
      { tur: 'v_tas', sik: 1.0, d: [-99, -.5], yolda: .15, boy: [.8, 1.25], ara: .56, kati: 0, renk: ['#ffffff', '#ffeedd', '#f4e2e8'], duz: .35 },
      { tur: ['v_agac', 'v_pulkaya', 'v_agac', 'v_yuva'], sik: .055, d: [2.4, 9], boy: [.85, 1.2], ara: 2.2, alcak: 'v_cali', duz: 0, renk: ['#ffffff', '#ffe8d4'], kati: 0 },
      { tur: ['v_kaya', 'v_cali', 'v_kaya'], sik: .30, d: [.3, 3.4], boy: [.6, 1.15], ara: .8, kati: 0, duz: 0, oba: .42, obaBoy: .22 },
      { tur: ['v_basak', 'v_cali', 'v_basak'], sik: .55, d: [-.2, 1.4], boy: [.65, 1.05], ara: .4, kati: 0, duz: 0, oba: .46, obaBoy: .25 }, { tur: 'v_ot', sik: .9, d: [-1.0, .8], boy: [.7, 1.15], yol: .1 }, { tur: 'v_ot', sik: .28, d: [-99, -1], boy: [.45, .8], yol: .35, oba: .5 },
      { tur: ['v_kaya', 'v_basak', 'v_kaya'], sik: 1.0, kiyi: [.1, .7], boy: [.22, .5], ara: .55, duz: 0, kati: 0 }, { tur: 'v_cicek', sik: .5, d: [-2.4, 0], boy: [.8, 1.25], yol: .3, oba: .55, renk: ['#ff8f7c', '#fff0d0', '#ffd257', '#d8b4ff'] }]
  };
  /* güneyde kalıp kuzeyindeki oynanan yeri kapatacak yüksek süs konmaz: alçağıyla değişir */
  var BOY = { v_agac: [4.6, 2.2], v_yuva: [2.1, 1.3], v_devyuva: [3.2, 2.6], v_kule: [8.1, 1.7], v_pulkaya: [2.3, 1.3], v_fener: [1.6, .4], v_yumurta: [.9, .7], v_oyuncak: [2, .8], v_hazine: [1, 1], v_caglayan: [4.8, 3.6], v_cali: [.9, .7] };
  function icer(x, z) { var j, m, a; for (j = 0; j < ALAN.length; j++) { a = ALAN[j]; if (hyp((x - a.x) / (a.rx - .3), (z - a.z) / (a.rz - .3)) < 1) return true; } for (j = 0; j < YOL.length; j++) for (m = 0; m + 1 < YOL[j].nok.length; m++) { var p = YOL[j].nok[m], q = YOL[j].nok[m + 1], vx = q[0] - p[0], vz = q[1] - p[1], t = Math.max(0, Math.min(1, ((x - p[0]) * vx + (z - p[1]) * vz) / (vx * vx + vz * vz))); if (hyp(x - p[0] - vx * t, z - p[1] - vz * t) < YOL[j].en / 2 - .2) return true; } return false; }
  function kapar(e) { var B = BOY[e[0]]; if (!B) return 0; var s = e[3] && e[3].boy || 1, H = (B[0] * s - .35) * .95, w = B[1] * s, d, m = 0; for (d = .3; d < H; d += .3) if (icer(e[1] - w, e[2] - d) || icer(e[1], e[2] - d) || icer(e[1] + w, e[2] - d)) m += .3; return m; }
  var ATLA = []; HARITA.koy = KOY.filter(function (e) { if (/kemer|kaburga|caglayan/.test(e[0]) || kapar(e) <= .75) return true; ATLA.push(e[0] + ' ' + e[1].toFixed(0) + ',' + e[2].toFixed(0)); return false; });
  ATLA.forEach(function (s) { var q = s.split(' ')[1].split(','); HARITA.koy.push(['v_cali', +q[0], +q[1], { boy: .8, kati: 0 }]); });
  HARITA.koy.forEach(function (e) { var s = e[3].boy || 1; if (e[0] === 'v_yuva' && e[3].no === 1) YAV.push([e[1], e[2] + .12 * s, s, .80, 0]); else if (e[0] === 'v_devyuva') YAV.push([e[1] + 1.3 * s, e[2] + 1.35 * s, s * 1.15, 1.0, 0]); });

  /* fışkıranlar: köprü başındakiler karşı kıyıya, alandakiler alanın öbür ucuna uçurur */
  function kiyi(m, s) { var r = IR[m]; return { x: r.c[0] - r.ux * 4.7 + r.nx * 1.25 * s, z: r.c[1] - r.uz * 4.7 + r.nz * 1.25 * s, hx: r.c[0] + r.ux * 4.9, hz: r.c[1] + r.uz * 4.9 }; }
  var FIS = [kiyi(1, 1), kiyi(3, 1), kiyi(5, -1), { x: -19.4, z: -57.4, hx: -9.4, hz: -52.4 }, { x: -9.2, z: -58.6, hx: -18.6, hz: -51.8 }, { x: 21.6, z: -70.4, hx: 9.6, hz: -75.6 }, { x: -23.2, z: -110, hx: -12.6, hz: -105.4 }];
  FIS.forEach(function (f) { HARITA.koy.push(['v_agiz', f.x, f.z, { yon: 0, boy: .95 }]); HARITA.acik.push([f.x, f.z, 1.4]); i(f.x, f.z, 2.8, ALTI, .7, { hale: 0 }); });

  /* ---------- oyun ---------- */
  var S = null, X = window.MV && MV.diyar && MV.diyar.vadi, P = { x: 0, y: 0, z: 0 };
  function dersVer(o) { if (KAYIP.bayrak && KAYIP.bayrak.atla) return; if (window.DERS && window.DERS.ver) return window.DERS.ver(o); if (window.ANLATICI && ANLATICI.soyle) { ANLATICI.soyle(o.soz, { oncelik: 1 }); return true; } }
  /* a4: yavru ejderha ışıklı top atar; Feza kılıçla geri vurursa yavru sevinir, altın köpük yaramazları şaşırtır */
  function topKur(b) {
    var t = S.top = { ad: 'yavru', tur: 'yavrutop', takim: 'dusman', x: 23.2, z: -77.6, y: 0, r: .7, boy: 1.5, can: 1e6, canMax: 1e6, agir: 1, sabit: true, cubuksuz: true, nisansiz: true, dokunulmaz: true, t: 2.5, oyun: 0, durum: 'gez' }; t.y = DUNYA.y(t.x, t.z);
    var yv = DUNYA.nesne('v_yuva', 1); yv.position.set(t.x, t.y - .15, t.z); yv.rotation.y = -.7; yv.scale.setScalar(1.05); b.grup.add(yv); DUNYA.engel({ x: t.x, z: t.z, r: 1.2 });
    var yy = t.yavru = [t.x, t.z, 1.35, .62, -.7, 1]; S.yavL.push(yy);
    t.vurul = function (o) { t.dokunulmaz = true; t.oyun++; if (t.h) t.h.sev = 2.2; P.x = t.x; P.y = t.y + 2.2; P.z = t.z; if (window.EFEKT) { EFEKT.patla(P, { renk: '#ffd257', boy: 1.3 }); EFEKT.halka(P, { renk: '#fff0a8', boy: 2.4, yatik: true, sure: .5 }); } if (window.SES) SES.cal('sihir', { x: t.x }); SAVAS.vur({ kaynak: t, takim: 'dost', bicim: { tur: 'daire', x: 15, z: -73, r: 9.5 }, guc: 10, itme: .6, sersem: 1.9, geriVurus: true }); return true; };
    t.at = function () { var a = Math.atan2(OYUNCU.x - t.x, OYUNCU.z - t.z); t.dokunulmaz = false; if (t.h) t.h.sev = .5; t.son = SAVAS.mermi({ kaynak: t, x: t.x + sin(a) * 1.2, z: t.z + cos(a) * 1.2, y: 1.3, yon: a, hiz: 5, r: .42, guc: .5, itme: .6, omur: 4, takim: 'dusman', geriVurulur: true, gecer: true, gorunus: 'isik', renk: '#ffd257', izli: true }); if (window.SES) SES.cal('hop', { x: t.x, guc: .7 }); };
    if (window.SAVAS) SAVAS.ekle(t);
  }
  function topAdim(b, dt) { var t = S.top; if (!t || !window.SAVAS || !SAVAS.mermi) return; var d = hyp(OYUNCU.x - t.x, OYUNCU.z - t.z), ac = b.alan === 'a4' && b.evre === 'savas' || b.evre === 'gez' && d < 9 && d > 2.5 && t.oyun < 2; if (!ac) { t.t = Math.max(t.t, 1.4); if (d > 14) t.dokunulmaz = true; return; } if ((t.t -= dt) <= 0 && d > 2.4) { t.t = 4.6; t.at(); if (!S.topD) { S.topD = 1; dersVer({ ad: 'top', soz: 'top_ders', tur: 'dugme', dugme: 'kilic', sn: 5, yer: function () { return OYUNCU; }, ok: function () { return t.oyun > 0; } }); } } }

  BOLUM.tanim('vadi', {
    sira: 8, yoldas: 'hala', dev: 'alaz', muzik: 'vadi', hava: null, renk: { perde: '#8a2f3f', gok: '#8a2f3f', sis: null, isik: '#ffe6cc', golge: '#5a3a70' },
    harita: HARITA, basla: { x: .4, z: 2.6, yon: PI }, devAlani: DV, devKapi: { x: 1.4, z: -125.2, yon: 2.3, en: 4.6 },
    yol: [{ x: 0, z: -28.5, r: 4, n: 1 }, { x: .5, z: -64, r: 4, n: 2 }, { x: -4.8, z: -119, r: 4, n: 3 }],
    alanlar: [
      { ad: 'a0', x: -.5, z: -1.6, r: 3.6, dalga: [[['yumurtacik', 1]]] },
      { ad: 'a1', x: -14, z: -20, r: 6.6, kapi: { x: -6.2, z: -24.7, yon: 2.1, en: 4.6 }, dalga: [[['yumurtacik', 2]], [['yumurtacik', 4]], [['yumurtacik', 5]]] },
      { ad: 'a2', x: 14, z: -37, r: 6.6, kapi: { x: 6.2, z: -42, yon: -2.1, en: 4.6 }, dalga: [[['semender', 2]], [['yumurtacik', 3], ['semender', 1]], [['yumurtacik', 3], ['semender', 2]]] },
      { ad: 'a3', x: -14, z: -55, r: 6.6, kapi: { x: -6.1, z: -59.9, yon: 2.1, en: 4.6 }, dalga: [[['yavruejder', 2]], [['semender', 2], ['yavruejder', 2]], [['yumurtacik', 3], ['yavruejder', 2], ['korcuk', 1]]] },
      { ad: 'a4', x: 15, z: -73, r: 7, kapi: { x: 9.4, z: -80.9, yon: -2.45, en: 4.6 }, dalga: [[['yumurtacik', 4], ['yavruejder', 1]], [['semender', 2], ['firinkap', 2], ['korcuk', 1]], [['yumurtacik', 2], ['semender', 1], ['yavruejder', 1], ['firinkap', 1], ['korcuk', 1]]] },
      { ad: 'fn', x: -4, z: -89, r: 4, dinlen: true },
      { ad: 'a5', x: -18, z: -108, r: 6.8, kapi: { x: -11.4, z: -113.8, yon: 2.3, en: 4.6 }, dalga: [[['semender', 2], ['yavruejder', 2], ['yumurtacik', 1]], [['yumurtacik', 3], ['korcuk', 2]], [['yumurtacik', 4], ['firinkap', 1]]], seckin: 'semender' }],
    sandiklar: [{ x: -11.2, z: -60.2, tur: 'altin' }, { x: 8.4, z: -68.2, tur: 'gumus' }, { x: 39, z: -67.4, tur: 'gizli' }, { x: -24.6, z: -104.6, tur: 'tahta' }],
    comlekler: [[-3.6, -.4], [-4.3, .4], [3.6, -2.4], [4.4, -1.8], [-20.8, -17.6], [-21.2, -18.6], [-9.4, -14.6], [20.6, -39.6], [21, -38.6], [10.2, -31.4], [-20.8, -52.2], [-20.2, -51.2], [-6.8, -52.4], [7.2, -75.6], [7, -74.6], [20.2, -66.6], [21.2, -67], [42.2, -64.6], [36.2, -63.6], [.4, -87.4], [.8, -88.4], [-24.8, -109.4], [-24.2, -110.6], [-11.4, -104.4], [1.6, -134.6], [2.2, -135.6], [14.4, -134.8], [13.8, -135.8]],
    fenerler: [[-4, -90.6]],
    kur: async function (b) {
      X = MV.diyar && MV.diyar.vadi; S = { b: b, yavL: YAV.slice(), topD: 0, dalga: -1, uV: { value: new THREE.Vector4(DV.x, DV.z, 0, 0) }, sur: 0 }; if (!X) return;
      if (DUNYA.grup) DUNYA.grup.traverse(function (o) { if (o.material && o.material.uniforms && o.material.uniforms.c_yol1) o.material.uniforms.uVadi = S.uV; });
      try { if (window.SAVAS && SAVAS.ekle) topKur(b); } catch (e) { KAYIP.hata('vadi top', e); }
      /* gizli köşenin sürprizi: hazinenin arkasından fırlayan minik yavru */
      S.gizli = [36.2, -67.2, 1.25, 0, .3, 1]; S.yavL.push(S.gizli); S.yav = X.yavrular(S.yavL, b.grup); if (S.top) S.top.h = S.yav[S.yavL.indexOf(S.top.yavru)]; S.sur_ = S.yav[S.yavL.length - 1]; S.sur_.gizli = true; await MV.nefes(0);
      X.cagla(CAG, b.grup); S.fis = X.fiskiran(FIS, b.grup);
      S.tul = X.tul([[-24, -114, 4, 1.6, .34], [-12, -118.6, 4.4, 1.7, .4], [-1, -122.8, 4, 1.6, .42], [-3.6, -128, 3.6, 2.2, .5], [-2.6, -136, 4, 2.4, .5], [19.6, -128, 3.6, 2.2, .5], [18.8, -136, 4, 2.4, .5], [3, -141.6, 5.5, 1.7, .5], [13, -141.8, 5.5, 1.7, .5], [8, -146.5, 8, 2.2, .42], [-6, -150, 7, 2.6, .46], [22, -150, 7, 2.6, .46], [-25, -100.6, 4, 1.4, .3]], b.grup);
    },
    guncelle: function (b, dt) {
      if (!S || !X) return; if (!MV.pc) for (var kn = 0; kn < b.alanlar.length; kn++) { var kq = b.alanlar[kn].kapi; if (kq && kq.grup) kq.grup.visible = hyp(kq.x - KAMERA.merkez.x, kq.z - KAMERA.merkez.z) < 24; }   // iPad: uzaktaki kapılar çizilmez
      if (S.yav) S.yav.guncelle(dt); if (S.fis) S.fis.guncelle(dt); topAdim(b, dt);
      if (S.sur_ && !S.sur && hyp(OYUNCU.x - 39, OYUNCU.z + 66) < 4) { S.sur = 1; S.sur_.gizli = false; S.sur_.sev = 3; P.x = S.sur_.x; P.y = S.sur_.y + .8; P.z = S.sur_.z; if (window.EFEKT) { EFEKT.patla(P, { renk: '#ffd257', boy: 1.2 }); EFEKT.halka(P, { renk: '#fff0a8', boy: 1.6, yatik: true, sure: .5 }); } if (window.SES) SES.cal('sihir', { x: P.x }); }
      if (S.dalga >= 0 && S.dalga < 1) { S.dalga = Math.min(1, S.dalga + dt / 2.5); S.uV.value.set(DV.x, DV.z, S.dalga * 34, 1); if (S.tul) S.tul.material.uniforms.uA.value = S.dalga; if (S.dalga >= 1 && S.tul) S.tul.visible = false; }
    },
    uyan: function () { if (S && S.dalga < 0) S.dalga = 0; },
    bosalt: function () { if (S && S.top && window.SAVAS && SAVAS.cikar) SAVAS.cikar(S.top); S = null; },
    bilgi: function () { return S ? { fis: S.fis && S.fis.uctu || 0, top: S.top ? S.top.oyun : 0, uyandi: S.dalga } : {}; }
  });
  OLAY.on('uyanis', function (v) { if (v && v.diyar === 'vadi' && v.evre !== 'bitti' && v.evre !== 'basla') BOLUM.tanimlar.vadi.uyan(); });
  BOLUM.tanimlar.vadi.atla = ATLA;
})();
