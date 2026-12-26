/* 1. diyar: FISILDAYAN ORMAN. Dev ağaçların arasında, sis denizinin üstünde yürünen orman sekileri. Yerleşim, boya, ışık, dalgalar, sis düğümleri, pofmantarlar, sis tülleri. Sahibi: b_orman. Nesneler: dekor_orman.js */
(function () {
  'use strict';
  var PI = Math.PI, sin = Math.sin, cos = Math.cos;
  /* ---------- yer ---------- */
  function A(ad, x, z, rx, rz, y, ton, dalga) { return { ad: ad, tur: 'elips', x: x, z: z, rx: rx, rz: rz, y: y, dalga: dalga || .35, ton: ton }; }
  var ALAN = [A('a0', 0, 0, 7, 6, 0, '#90885c'), A('a1', 0, -20, 9, 7.5, 0, '#8c8a5e'), A('a2', 19, -36, 9, 8, .8, '#9a8860'), A('a3', -3, -52, 9.5, 8, 1.2, '#6f9484'), A('g1', -26, -48, 5, 4.5, 1.2, '#8c84a8'), A('a4', 19, -70, 9.5, 8, 1.8, '#7a86a0'),
    A('fn', 1, -83, 6, 5, 2.2, '#a08c5c'), A('a5', -16, -97, 9, 8, 2.6, '#84905e'), A('dev', 6, -121, 9, 9, 2.6, '#8c8a80', .12), A('beden', 6, -138.4, 14.5, 7.4, 2.4, '#8880a0', .5)];
  var DV = { x: 6, z: -121, r: 8.5 }, KOY = [], ISIK = [], SIC = '#ffc46a', PEM = '#ff9ab8', YES = '#8ff0b8', GUN = '#ffe9a8', MOR = '#c8a0ff';
  var YOL = {
    a0a1: { nok: [[0, 1], [.9, -6], [-.6, -12], [0, -20]], en: 4.4 }, a1a2: { nok: [[0, -20], [6, -25.6], [11.4, -31], [19, -36]], en: 4.4 }, a2a3: { nok: [[19, -36], [12, -42.4], [5, -47], [-3, -52]], en: 4.4 }, a3g1: { nok: [[-3, -52], [-12, -51.4], [-19, -49], [-26, -48]], en: 3, iz: 0 },
    a3a4: { nok: [[-3, -52], [4.6, -59], [11, -64.4], [19, -70]], en: 4.4 }, a4fn: { nok: [[19, -70], [12.6, -76.4], [7.4, -80.6], [1, -83]], en: 4.2 }, fna5: { nok: [[1, -83], [-4.4, -87.6], [-9.6, -91.4], [-16, -97]], en: 4.2 }, a5dev: { nok: [[-16, -97], [-10, -104], [-2.6, -110.4], [6, -121]], en: 4.6 }
  };
  function alan(ad) { for (var i = 0; i < ALAN.length; i++) if (ALAN[i].ad === ad) return ALAN[i]; }
  var eg = {}; function egri(ad) { return eg[ad] || (eg[ad] = new THREE.CatmullRomCurve3(YOL[ad].nok.map(function (p) { return new THREE.Vector3(p[0], 0, p[1]); }))); }
  function yolda(ad, t) { var p = egri(ad).getPoint(t), d = egri(ad).getTangent(t); return { x: +p.x.toFixed(2), z: +p.z.toFixed(2), yon: Math.atan2(d.x, d.z) }; }
  /* yolun, verilen alandan çıktığı yer */
  function cikis(ad, a, pay) { a = alan(a); for (var t = 0; t < 1; t += .01) { var p = yolda(ad, t); if (Math.hypot((p.x - a.x) / (a.rx + pay), (p.z - a.z) / (a.rz + pay)) > 1) return p; } return yolda(ad, .5); }
  /* k(tür, alan, saat yönünde derece (0 = kuzey, 90 = doğu), kenardan dışarı u, seçenek) */
  function k(tur, ad, der, d, o) { var a = alan(ad), q = der * PI / 180, s = sin(q), c = cos(q), R = 1 / Math.hypot(s / a.rx, c / a.rz) + d; KOY.push([tur, a.x + s * R, a.z - c * R, Object.assign({ yon: -q * .7 * (c > -.2 ? 1 : -1) }, o)]); }
  function ay(x, z) { var e = 1e9, y = 0; ALAN.forEach(function (a) { var q = (Math.hypot((x - a.x) / a.rx, (z - a.z) / a.rz) - 1) * a.rz; if (q < e) { e = q; y = a.y; } }); return y; } // en yakın alanın yüksekliği
  function i(x, z, r, renk, guc, o) { ISIK.push(Object.assign({ x: x, z: z, r: r, renk: renk, guc: (guc || .8) * (renk === GUN ? .5 : .6) }, o)); }

  /* a0: ilk açıklık. Küçük ev, sofra, dev ağaç */
  k('o_dev', 'a0', -46, 2.9, { no: 1, yon: .35 }); k('o_ev', 'a0', 50, 1.5, { no: 0, yon: -.5, boy: .82 }); k('o_sofra', 'a0', -92, .1, { yon: .3 }); k('o_fenerdal', 'a0', 88, .5, { no: 0, yon: .15 }); k('o_cancicek', 'a0', 22, .3, { no: 0 }); k('o_cancicek', 'a0', 116, .2, { no: 1 });
  i(4.6, -3.4, 4.4, SIC, .75); i(-3.4, -3, 4.2, GUN, .7); i(0, .4, 5, GUN, .5);
  /* a1: imza: kapılı, merdivenli dev ağaç */
  k('o_dev', 'a1', -24, 2.6, { no: 0, yon: .18 }); k('o_irimantar', 'a1', 30, 1.0, { no: 0, boy: 1.2 }); k('o_irimantar', 'a1', 40, 1.2, { no: 2, boy: .8 }); k('o_yuzkutuk', 'a1', 62, .8, { no: 0, yon: -.6 }); k('o_fenerdal', 'a1', -62, .4, { no: 0, yon: .3 }); k('o_cancicek', 'a1', 8, .3, { no: 0 }); k('o_cancicek', 'a1', -84, .2, { no: 1 }); k('o_kutuk', 'a1', -108, .6, { yon: 1.9 });
  i(-3.2, -26, 4.6, SIC, .9); i(4.6, -26, 3.6, PEM, .55); i(0, -19.6, 7, GUN, .6);
  /* a2: imza: görkemli kök kemeri (yolun üstünde), fenerler */
  k('o_dev', 'a2', 44, 2.8, { no: 2, yon: -.3 }); k('o_fenerip', 'a2', -8, 1.1, { yon: .06, boy: 1.1 }); k('o_irimantar', 'a2', 78, .9, { no: 1, boy: 1.15 }); k('o_cancicek', 'a2', 18, .3, { no: 1 }); k('o_cancicek', 'a2', 26, .5, { no: 0 }); k('o_kivrik', 'a2', 96, .5, { no: 1 }); k('o_kutuk', 'a2', 122, .5, { yon: -.9, boy: .9 });
  (function () { var p = yolda('a1a2', .56); KOY.push(['o_kok', p.x, p.z, { yon: p.yon - PI, boy: 1.05 }]); i(p.x, p.z, 4.2, SIC, .8); })();
  i(17.6, -42.6, 4.4, SIC, .75); i(23.4, -40.6, 3.6, YES, .5); i(19, -35.6, 7, GUN, .6);
  /* a3: imza: dere, dal köprü, şelale */
  k('o_dev', 'a3', -34, 2.9, { no: 1, yon: .3 }); k('o_ev', 'a3', 12, 1.6, { no: 1, yon: -.1, boy: .95 }); k('o_yuzkutuk', 'a3', -62, .7, { no: 1, yon: .6 }); k('o_fenerdal', 'a3', 36, .4, { no: 1, yon: -.2 }); k('o_cancicek', 'a3', -12, .3, { no: 1 }); k('o_cancicek', 'a3', -20, .5, { no: 0 }); k('o_irimantar', 'a3', -116, .7, { no: 2, boy: .8 });
  KOY.push(['o_korkuluk', 1.35, -47.55, { yon: -.55, boy: .82, kati: 0 }], ['o_korkuluk', 3.25, -50.35, { yon: -.55, boy: .82, kati: 0 }]);
  i(-1.4, -57.6, 4, SIC, .7); i(-8, -56, 4, GUN, .6); i(2.4, -48.8, 3.6, YES, .6); i(-4.6, -52, 7, GUN, .55);
  /* g1: gizli köşe */
  k('o_yavru', 'g1', -30, .4, { no: 2, yon: .4 }); k('o_isikmantar', 'g1', 14, .1, { no: 1, boy: 1.3 }); k('o_isikmantar', 'g1', 40, .0, { no: 0, boy: 1.2 }); k('o_isikmantar', 'g1', -62, .1, { no: 0, boy: 1.2 }); k('o_irimantar', 'g1', -4, 1.0, { no: 0, boy: 1.1 }); k('o_cancicek', 'g1', -88, .1, { no: 1 }); i(-26, -50, 5, MOR, .85); i(-26, -48, 4, YES, .5);
  /* a4: imza: ışıklı mantar halkası */
  (function () { var a = alan('a4'), n = 18, j; for (j = 0; j < n; j++) { var q = j / n * 2 * PI, x = a.x + sin(q) * (a.rx - .9), z = a.z - cos(q) * (a.rz - .9); KOY.push(['o_isikmantar', x, z, { no: j & 1, boy: .8 + (j % 3) * .15, kati: 0, yol: 1 }]); } })();
  k('o_dev', 'a4', 38, 2.8, { no: 1, yon: -.3 }); k('o_irimantar', 'a4', -6, 1.2, { no: 0, boy: 1.5 }); k('o_irimantar', 'a4', 8, 1.2, { no: 1, boy: 1.05 }); k('o_irimantar', 'a4', 72, .9, { no: 2, boy: 1.1 }); k('o_ev', 'a4', -34, 1.7, { no: 1, yon: .4, boy: .9 }); k('o_cancicek', 'a4', 20, .5, { no: 0 }); k('o_fenerdal', 'a4', -78, .5, { no: 1, yon: .2 });
  i(19, -70, 5.4, '#7ff0d0', .5); i(12.4, -75.6, 3.6, SIC, .7); i(19.4, -76.4, 4, PEM, .6); i(25.4, -72, 4, YES, .5);
  /* fn: dinlenme feneri */
  k('o_dev', 'fn', 20, 2.7, { no: 0, yon: -.12 }); k('o_sofra', 'fn', -86, .2, { yon: .5 }); k('o_yavru', 'fn', 62, .3, { no: 1, yon: -.5, boy: .85 }); k('o_cancicek', 'fn', -20, .3, { no: 0 }); k('o_cancicek', 'fn', -34, .4, { no: 1 }); i(1, -83.6, 5.4, SIC, .85); i(3, -87, 3.4, SIC, .6);
  /* a5: imza: uyuyan ağaç yavruları */
  k('o_yavru', 'a5', -8, .8, { no: 0, yon: .1, boy: 1.15 }); k('o_yavru', 'a5', 9, .7, { no: 1, yon: -.1, boy: .95 }); k('o_yavru', 'a5', -22, .8, { no: 2, yon: .3, boy: .85 }); k('o_dev', 'a5', -48, 2.9, { no: 2, yon: .45 }); k('o_fenerip', 'a5', 2, 2.0, { yon: 0, boy: 1.15 }); k('o_yuzkutuk', 'a5', 56, .8, { no: 1, yon: -.5 }); k('o_irimantar', 'a5', -78, .8, { no: 1, boy: 1.1 }); k('o_cancicek', 'a5', 24, .3, { no: 1 }); k('o_cancicek', 'a5', 32, .4, { no: 0 }); k('o_kutuk', 'a5', -112, .5, { yon: 1.9 });
  i(-16, -103.4, 5, SIC, .8); i(-10.4, -101.4, 3.6, PEM, .5); i(-16, -96.8, 7, GUN, .55);
  /* koruyucu alanı: yanlarda dev ağaçlar, kuzeyde boş beden yeri (su ve çiçekli alçak seki) */
  KOY.push(['o_dev', -9.6, -124.6, { no: 2, yon: .7, boy: 1.0 }], ['o_dev', 21.6, -124.6, { no: 1, yon: -.7, boy: 1.0 }]); k('o_isikmantar', 'dev', -62, .1, { no: 0, boy: 1.3 }); k('o_isikmantar', 'dev', 62, .1, { no: 1, boy: 1.3 }); k('o_cancicek', 'dev', -72, .4, { no: 1 }); k('o_cancicek', 'dev', 72, .4, { no: 0 });
  i(DV.x, DV.z, 9, GUN, .7); i(DV.x - 7, DV.z - 4, 4.4, MOR, .6); i(DV.x + 7, DV.z - 4, 4.4, MOR, .6); i(DV.x, DV.z - 14, 9, MOR, .5, { hale: 0 }); i(DV.x, DV.z + 7, 4, SIC, .6);
  /* yol boyları */
  (function () {
    [['a0a1', .5, -1, 'o_fenerdal', 1], ['a2a3', .42, 1, 'o_irimantar', 0], ['a3a4', .46, -1, 'o_fenerdal', 0], ['a3a4', .56, 1, 'o_kivrik', 1], ['a4fn', .5, -1, 'o_irimantar', 2], ['fna5', .5, 1, 'o_cancicek', 0], ['a5dev', .5, -1, 'o_yuzkutuk', 1], ['a5dev', .42, 1, 'o_cancicek', 1]].forEach(function (q) { var p = yolda(q[0], q[1]), d = YOL[q[0]].en / 2 + .75; KOY.push([q[3], p.x + cos(p.yon) * d * q[2], p.z - sin(p.yon) * d * q[2], { no: q[4], boy: .85 }]); });
    [['a0a1', .5], ['a3a4', .5], ['a4fn', .5], ['fna5', .5], ['a5dev', .42], ['a5dev', .68], ['a2a3', .4]].forEach(function (q, n) { var p = yolda(q[0], q[1]); i(p.x, p.z, 4.2, n > 3 && n < 6 ? MOR : GUN, .75); });
  })();

  var HARITA = {
    tema: 'orman', tohum: 23, sinir: [-33, -147, 31, 7], alanlar: ALAN,
    yollar: Object.keys(YOL).map(function (a) { return YOL[a]; }),
    delik: [{ nok: [[7.3, -53.2], [4.6, -51.8], [1.9, -49], [-1.2, -45.8], [-2.6, -43.6]], en: 2.1, tur: 'su' }, { nok: [[-5, -128.6], [0, -130.9], [6, -131.6], [12, -130.9], [17, -128.6]], en: 2.6, tur: 'su' }],
    kopru: [{ nok: [[4.35, -47.55], [.2, -50.25]], en: 3.1, kavis: .34 }],
    boya: { ana: ['#80b070', '#639a66'], leke: '#a2c47a', yol: ['#dcc08c', '#ecd6a4'], kenar: '#f0e6ac', yamac: ['#7d6286', '#c9a0a8'] },
    dis: { tur: 'bosluk', y: -8.5, dudak: 1.9, renk: '#3f8f7c', renk2: '#93d8a4' },
    temaEk: { sisY: [-.5, -7.6], ort: '#e6ead4', golge: '#4a6f94', golge2: '#6a7eb4', sis: '#3f8f7c', sis2: '#93d8a4', parla: '#fff2c0', murekkep: '#2b1a48', isikRenk: '#ffc46a', isikGuc: .85, benek: .34, huzme: 0, huzmeRenk: '#ffe9a8', huzmeGuc: .19, su: ['#7fe4d4', '#3a93b0', '#f4fff4'],
      yerEk: window.ZEMIN && (function (g) { return '' +
        /* geniş ışık havuzu ve çiçek halıları */
        'vec3 f4=texture2D(uFir,mat2(.7,.7,-.7,.7)*w*.0125+.21).rgb; float gz=f4.r*.62+f4.g*.38+b*.05; c=mix(c,c*vec3(.60,.76,.98),smoothstep(.485,.445,gz)*.62); c=mix(c,c*vec3(1.22,1.13,.80)+vec3(.02,.015,0.),smoothstep(.515,.56,gz)*.62);' +
        /* kenarlarda alan alan dökülmüş taç yaprakları */
        'float hx=smoothstep(.50,.60,gur+f4.g*.12-.06)*smoothstep(-4.6,-1.,dd+b)*yo; vec3 h1a=' + g('#ffc0d8') + ',h1b=' + g('#ff8fb4') + ',h1c=' + g('#fff0f0') + '; if(w.y<-27.&&w.y>-45.&&w.x>8.){ h1a=' + g('#ffd25a') + ';h1b=' + g('#ff9a4a') + ';h1c=' + g('#fff0a0') + '; } else if(w.y<-60.&&w.y>-79.){ h1a=' + g('#8fe8e0') + ';h1b=' + g('#a8a0ff') + ';h1c=' + g('#e8fff8') + '; } else if(w.y<-88.){ h1a=' + g('#c8a0ff') + ';h1b=' + g('#ff9ad0') + ';h1c=' + g('#f4e4ff') + '; } vec4 zy=dYaprak(w,.40,.66*hx,.17,h1a,h1b,h1c); c=mix(c,mix(c,h1a,.35),hx*.35); c=mix(c,zy.rgb,zy.a*yo);' +
        'vec4 z=dCicek(w,.52,.50*smoothstep(.52,.62,gur)*smoothstep(-3.6,-.6,dd),' + g('#ffffff') + ',' + g('#ffd0e4') + ',' + g('#ffe28a') + '); c=mix(c,z.rgb,z.a*yo);' +
        /* dere kıyısı çakılı */
        'float ky=smoothstep(1.9,.9,sd+b*1.1)*smoothstep(.35,.7,sd+b*.3); if(ky>.01){ vec3 t=dTas(w*1.9+b*.2); vec3 q0=mix(' + g('#6f8494') + ',' + g('#d6dccb') + ',t.y); q0*=.88+.22*f2.g; q0=mix(q0,' + g('#34525a') + ',smoothstep(.15,.05,t.x)); c=mix(c,q0,ky*step(.22,t.y+ky*.6)*.92); }' +
        /* a4: mantar halkasının içinde peri ışıltısı */
        'vec2 q=w-vec2(19.,-70.); float l=length(q/vec2(9.5,8.))*8.; if(l<8.){ c=mix(c,mix(c*vec3(.72,.84,1.02),c,.35),smoothstep(7.4,6.2,l)); float r=l+b*.25; c=mix(c,' + g('#8ff0d0') + ',smoothstep(.55,.0,abs(r-7.05))*.55); c=mix(c,' + g('#c8fff0') + ',smoothstep(.14,.0,abs(l+b*.1-3.1))*.5*step(.22,fract(atan(q.y,q.x)*3.8197))); vec2 i=floor(w/.8), f=fract(w/.8)-.5; float h1=dh(i+6.); f+=(vec2(h1,dh(i+2.))-.5)*.6; float pa=.55+.45*sin(uT*1.3+h1*40.); c+=' + g('#8ff0e0') + '*step(h1,.34)*pa*yo*(smoothstep(.06,.03,length(f))+.30*smoothstep(.24,.0,length(f))); }' +
        /* koruyucu alanı: yere kök gibi dolanan ışıklı spiral ve yaprak nişanı */
        'q=w-vec2(6.,-121.); l=length(q); if(l<9.4){ float an=atan(q.y,q.x); c=mix(c,c*vec3(1.05,1.02,.90),smoothstep(8.6,3.,l)); float sp=abs(fract(an*.95493/2.+log(max(l,.3))*1.05+b*.03)-.5); float ku=smoothstep(8.4,7.4,l)*smoothstep(1.7,2.6,l); c=mix(c,' + g('#a87f58') + ',smoothstep(.12,.02,sp)*ku*.30); c=mix(c,' + g('#f2e0a8') + ',smoothstep(.03,.0,sp)*ku*.38); c=mix(c,' + g('#f4e2a4') + ',(smoothstep(.13,.05,abs(l-1.75+b*.08))+smoothstep(.22,.05,abs(l-8.05+b*.3))*.6)*.6); vec2 y0=vec2(q.x,q.y)*.9; float yp=abs(y0.x)-.62*(1.-y0.y*y0.y/1.7)*(1.+.35*y0.y); float yy=smoothstep(.05,-.03,yp)*step(abs(y0.y),1.3); c=mix(c,' + g('#8fd07a') + ',yy*.8); c=mix(c,' + g('#f8f0b8') + ',yy*smoothstep(.05,.02,abs(y0.x))*.8); }'; })(ZEMIN.g3),
      p: { kaya1: '#6a5a78', kaya2: '#b7a6b4', kayaUst: '#5f9468', kayaUst2: '#b4d880', ot: ['#4d8a50', '#c0de72'], egrelti: ['#3f8a5c', '#a8dc78'], govde1: '#7a5468', govde2: '#c99a70', yaprak: ['#4fa06a', '#c6e27a'], cicek: ['#ff9ac0', '#fff0c8', '#ffc85a'], mantar: [['#ff6d9a', '#ffe0b8', '#ffb0c4'], ['#ff9a3e', '#ffeab0', '#ffd074'], ['#ea5a78', '#ffd8b0', '#ffa08a']], mantarSap: '#e2c8b4', mantarSap2: '#fff4e2', tas1: '#77809a', tas2: '#c8d2c8', altin: '#e8a840', yoltas1: '#b8a090', yoltas2: '#f0dfc0', yosun: '#5f9a50', yosun2: '#b4d86a', dokuntu: ['#c89c58', '#f0d88c', '#a8749c', '#c8d060'], meyve: '#ff5a7a' } },
    acik: [[DV.x, DV.z, 8.4], [1, -83, 1.8]], isiklar: ISIK, koy: [],
    leke: [{ tur: 'yosun', sik: .03, boy: [1.8, 2.8], yol: .3 }, { tur: 'yonca', sik: .09, boy: [.9, 1.5], yol: .3, oba: .52 }, { tur: 'yaprak', sik: .05, boy: [1.1, 1.8], oba: .5 }, { tur: 'otlar', sik: .16, boy: [.9, 1.5], yol: .3 }],
    toz: [{ tur: 'isik', renk: '#ffe9a0', renk2: '#d8ffb8', sayi: 70, boy: .062, hiz: [.12, .05, .05] }],
    serp: [
      { tur: 'yoltasi', sik: 1.1, d: [-99, -.5], yolda: .12, boy: [.62, 1.0], ara: .48, kati: 0, renk: ['#ffffff', '#fff0dc', '#f0ece4'], duz: .4 },
      { tur: ['o_cali', 'kaya', 'o_cali'], sik: .34, d: [.35, 1.7], boy: [.55, 1.0], ara: .85, oba: .47, obaNo: 4, obaBoy: .22, kati: 0, duz: 0 },
      { tur: ['egrelti', 'mantar', 'otuzun', 'o_kivrik'], sik: .42, d: [-.1, 1.5], boy: [.65, 1.05], ara: .5, oba: .45, obaNo: 4, obaBoy: .22, kati: 0, duz: 0 },
      { tur: 'ot', sik: .85, d: [-.9, 1.4], boy: [.7, 1.1], yol: .1 }, { tur: 'ot', sik: .22, d: [-99, -1], boy: [.4, .7], yol: .35, oba: .52 },
      { tur: ['kaya', 'otuzun', 'kaya'], sik: 1.1, kiyi: [.15, .7], boy: [.22, .45], ara: .45, duz: 0 },
      { tur: 'cicek', sik: .6, d: [-1.6, 1.5], boy: [.7, 1.05], yol: .3, oba: .54, renk: ['#ff9ac0', '#fff0c8', '#ffd05a', '#c8b0ff'] }, { tur: 'nilufer', sik: .3, su: [.6, 3], boy: [.8, 1.2], duz: 0 }]
  };
  /* ---------- yürünen yere uzaklık (eksi: içeride) ---------- */
  function yurUz(x, z) { var j, m, e = 99, a; for (j = 0; j < ALAN.length; j++) { a = ALAN[j]; var q = Math.hypot((x - a.x) / a.rx, (z - a.z) / a.rz); e = Math.min(e, (q - 1) * Math.min(a.rx, a.rz)); } for (a in YOL) { for (m = 0; m <= 16; m++) { var p = egri(a).getPoint(m / 16); e = Math.min(e, Math.hypot(x - p.x, z - p.z) - YOL[a].en / 2); } } return e; }
  /* güneyde kalıp oynanan yeri kapatacak yüksek süs konmaz (en çok ~1 u örter) */
  var BOY = { o_dev: [9, 1.5], o_ev: [3.8, 1.8], o_irimantar: [2.7, 1.0], o_fenerip: [4, 3], o_fenerdal: [3, 1.0], o_kivrik: [2, .5], o_cancicek: [1.7, .6], o_yuzkutuk: [2.4, .9], o_yavru: [2.3, .8], o_kutuk: [1.5, 1.6] }, ATLA = [];
  function kapar(e) { var bo = BOY[e[0]]; if (!bo) return 0; var s = e[3] && e[3].boy || 1, H = bo[0] * s * .78, w = bo[1] * s, d, n = 0; for (d = .3; d < H; d += .3) if (yurUz(e[1] - w, e[2] - d) < -.4 || yurUz(e[1], e[2] - d) < -.4 || yurUz(e[1] + w, e[2] - d) < -.4) n += .3; return n; }
  KOY.forEach(function (e) { var o = e[3]; if (e[0] === 'o_dev' || e[0] === 'o_kok') o.y = ay(e[1], e[2]) - (e[0] === 'o_dev' ? .05 : .3);
    if (o.yol) { for (var a in YOL) for (var m = 0; m <= 24; m++) { var p = egri(a).getPoint(m / 24); if (Math.hypot(e[1] - p.x, e[2] - p.z) < 2.5) return; } }
    if (kapar(e) > 1.1) { ATLA.push(e[0] + ' ' + e[1].toFixed(0) + ',' + e[2].toFixed(0)); if (e[0] === 'o_dev') return; e = ['mantar', e[1], e[2], { boy: 1, kati: 0 }]; }
    HARITA.koy.push(e); if (e[0] === 'o_dev') HARITA.acik.push([e[1], e[2], 2.6]); if (e[0] === 'o_kok') [-1, 1].forEach(function (s) { HARITA.acik.push([e[1] + cos(o.yon) * 3.9 * s, e[2] - sin(o.yon) * 3.9 * s, 1]); }); });
  for (var bx = -9; bx <= 21; bx += 3) for (var bz = -145; bz <= -130; bz += 3) HARITA.acik.push([bx, bz, 2.2]);
  /* güneye bakan kaya kenarlarından sarkan çiçekli sarmaşıklar */
  (function () { var n = 0; for (var x = -31; x < 29; x += 2.7) for (var z = 9, o = 1; z > -128; z -= .4) { var u = yurUz(x, z); if (o > 1.75 && u <= 1.75 && yurUz(x, z + 1.6) > 2.6) { n++; if (n % 5 !== 2) HARITA.koy.push(['o_sarkan', x + (n % 3) * .3, z + .1, { no: n & 1, y: ay(x, z) - .08, boy: .9 + (n % 4) * .1, yon: (yurUz(x + .5, z) - yurUz(x - .5, z)) * .8, golge: 0, kati: 0 }]); } o = u; } })();
  /* aşağıda, sis denizinin içinde dev ağaç tepeleri ve dallara kurulmuş köyler */
  (function () { var h = 0; function r() { h = (h * 9301 + 49297) % 233280; return h / 233280; } h = 77; var L = []; for (var z = 14; z > -152; z -= 5.2) for (var x = -40; x < 38; x += 6.4) { var X = x + r() * 4, Z = z + r() * 3.4, u = yurUz(X, Z), s = .85 + r() * .5, y = -3.5 - r() * 2.2, q = r(), n = r(), yo = r(); if (u < 1.9 + 2.9 * s || u > 13) continue; if (Z < -128 && Math.abs(X - 6) < 17) continue; if (L.some(function (p) { return Math.hypot(p[0] - X, p[1] - Z) < 5.4; })) continue; L.push([X, Z]);
      var koylu = q < (MV.pc ? .30 : .16); HARITA.koy.push([koylu ? 'o_tepekoy' : 'o_tepe', X, Z, { no: koylu ? 0 : n < .55 ? 0 : 1, y: koylu ? Math.max(y, -4.4) : y, boy: s, yon: koylu ? (yo - .5) * .7 : yo * 6.28, golge: 0, kati: 0, renk: koylu ? null : ['#ffffff', '#ffeec0', '#d8f4e0', '#ffdcc8'][Math.floor(yo * 4)] }]); } })();
  /* altın huzmeler: kuzey kenarların arkasından eğik iner */
  HARITA.huzme = []; [['a0', -10], ['a0', 38], ['a1', -40], ['a1', 14], ['a2', -26], ['a2', 24], ['a3', -14], ['a3', 40], ['g1', 0], ['a4', -20], ['a4', 24], ['fn', -20], ['a5', -28], ['a5', 22], ['dev', -58], ['dev', 58]].forEach(function (q, n) { var a = alan(q[0]), g = q[1] * PI / 180; HARITA.huzme.push([a.x + sin(g) * (a.rx + .8), a.z - cos(g) * (a.rz + .8), 1.5 + (n % 3) * .45, 9]); });

  /* ---------- oyun ---------- */
  var S = null, C = function (h) { return new THREE.Color(h); }, _a = C('#fff'), _b = C('#fff');
  var DENIZ = [[C('#3f8f7c'), C('#93d8a4')], [C('#8a62c4'), C('#e8bcf6')], [C('#ecbc5c'), C('#fff4c4')]];
  function dersVar(a) { if (KAYIP.bayrak && KAYIP.bayrak.atla) return false; try { return !((KAYIT.oku().ders || {})[a] >= 2); } catch (e) { return true; } }
  var DERSI = { kozalak: 'kozalak_ders', fenercik: 'fenercik_ders', mantik: 'mantik_ders', yaprakcin: 'yaprakcin_ders' };
  function canlilar() { return window.DUSMAN && DUSMAN.canli || []; }
  function dersBitir() { if (!S || !S.ders) return; if (S.ders.el) S.ders.el.bitir(); S.ders = null; }
  /* ders: söz ve gösteren el aynı anda; el hedefi izler, iş bitince ya da süre dolunca gider */
  function ders(anahtar, d, sn) { if (!dersVar(anahtar)) return true; if (window.ANLATICI && ANLATICI.soyle(anahtar, { oncelik: 2 }) === false) return false; dersBitir(); try { KAYIT.ders(anahtar); } catch (e) { } S.ders = { el: window.ISARET && ISARET.el ? ISARET.el(d.x, d.z, { tur: 'vur', hedef: { x: d.x, z: d.z } }) : null, d: d, t: sn || 5 }; return true; }
  function altin() { if (S && !S.altinH) { S.altinH = 1; S.dalga = 0; } }
  OLAY.on('uyanis', function (v) { if (S && v && v.diyar === 'orman' && v.evre !== 'basla') altin(); });
  function kp(yol, a, pay, en) { var p = cikis(yol, a, pay); return { x: p.x, z: p.z, yon: p.yon, en: en || 4.2 }; }
  var y1 = yolda('a1a2', .5), y2 = yolda('a3a4', .5), y3 = yolda('a5dev', .5), d1 = yolda('a2a3', .5), d2 = yolda('a3a4', .66), d3 = yolda('fna5', .52);
  var DK = window.DIYAR && DIYAR.orman || {};

  BOLUM.tanim('orman', {
    sira: 1, yoldas: 'piril', dev: 'mese', muzik: 'orman', hava: 'yaprak', renk: { perde: DK.perde || '#1f5a4a', gok: '#3f8f7c', sis: null, isik: '#fff0c0', golge: '#3a2a6c' },
    harita: HARITA, basla: { x: 0, z: 2.4, yon: PI }, devAlani: DV, devKapi: (function () { for (var t = 0; t < 1; t += .01) { var p = yolda('a5dev', t); if (Math.hypot(p.x - DV.x, p.z - DV.z) < 10.6) break; } p.en = 4.4; p.tur = 'dev'; return p; })(),
    yol: [{ x: y1.x, z: y1.z, r: 2.6, n: 1 }, { x: y2.x, z: y2.z, r: 2.6, n: 2 }, { x: y3.x, z: y3.z, r: 2.6, n: 3 }],
    alanlar: [
      { ad: 'a1', x: 0, z: -20, r: 6.6, kapi: kp('a1a2', 'a1', .5), dalga: [[['kozalak', 1]], [['kozalak', 3]], [['kozalak', 3], ['fenercik', 1]], [['kozalak', 5]]] },
      { ad: 'a2', x: 19, z: -36, r: 6.6, kapi: kp('a2a3', 'a2', .5), dalga: [[['fenercik', 2]], [['kozalak', 3], ['fenercik', 1]], [['kozalak', 2], ['fenercik', 3]], [['kozalak', 4], ['fenercik', 2]]] },
      { ad: 'a3', x: -5, z: -52.6, r: 5.6, kapi: kp('a3a4', 'a3', .5), dalga: [[['mantik', 2]], [['fenercik', 2], ['mantik', 2]], [['kozalak', 2], ['mantik', 2], ['yaprakcin', 1]], [['mantik', 4], ['fenercik', 1]]] },
      { ad: 'a4', x: 19, z: -70, r: 6.8, kapi: kp('a4fn', 'a4', .5, 4), dalga: [[['kozalak', 3], ['mantik', 2]], [['fenercik', 2], ['yaprakcin', 2], ['mantik', 1]], [['kozalak', 4], ['yaprakcin', 2]], [['kozalak', 2], ['fenercik', 1], ['mantik', 2], ['yaprakcin', 1]]] },
      { ad: 'fn', x: 1, z: -83, r: 4, dinlen: true },
      { ad: 'a5', x: -16, z: -97, r: 6.6, dalga: [[['fenercik', 2], ['mantik', 3]], [['kozalak', 4], ['yaprakcin', 2]], [['mantik', 1], ['kozalak', 2]]], seckin: 'kozalak' }],
    sandiklar: [{ x: -9.4, z: -55.4, tur: 'tahta' }, { x: -26.4, z: -49.2, tur: 'gizli', icerik: '*toz' }, { x: -21.8, z: -99.4, tur: 'gumus', icerik: '*toz' }],
    comlekler: [[-2.6, -2.2], [-3.3, -1.4], [3.4, -2.6], [-6.2, -21.6], [-6.8, -20.6], [6.0, -16.4], [24.8, -37.6], [25.4, -36.6], [13.2, -39.0], [-9.6, -49.0], [-8.8, -48.2], [3.4, -55.8], [13.2, -68.6], [13.4, -67.4], [25.4, -68.2], [-3.4, -84.8], [-2.8, -80.4], [-10.4, -98.8], [-10.6, -95.2], [-21.8, -94.4], [-1.0, -118.6], [-.6, -117.6], [13.0, -118.6], [12.6, -117.6]],
    fenerler: [[1, -84]],
    kur: async function (b) {
      var R = ZEMIN.T.o_kok && ZEMIN.T.o_kok.arac; S = { b: b, pof: [], dug: [], ders: null, gor: {}, bek: 0, altin: 0, altinH: 0, mor: 0, pofD: 0, dugD: 0, R: R };
      if (window.POFMANTAR) [[15.6, -72.6], [22.6, -72.2], [19.6, -66.6]].forEach(function (q) { S.pof.push(POFMANTAR.koy({ x: q[0], z: q[1], grup: b.grup })); }); await MV.nefes(0);
      if (R) {
        [[d1, 2.9], [d2, 2.9], [d3, 2.8]].forEach(function (q) { S.dug.push(R.dugum({ x: q[0].x, z: q[0].z, yon: q[0].yon, en: q[1], boy: 1.45, grup: b.grup })); }); S.dug.push(R.dugum({ x: -19.6, z: -95.6, boy: 1.1, grup: b.grup })); await MV.nefes(0);
        b.grup.add(R.selale([[-2.75, .9, -42.55, .3, 2.5, 8], [8.5, .9, -53.7, PI / 2 + .1, 2.4, 8], [-6.4, 2.12, -128, -PI / 2 + .3, 3, 9], [18.4, 2.12, -128, PI / 2 - .3, 3, 9]]));
        /* mor tüller: a3'ten sonra seyrek, koruyucuya doğru sıklaşır; yürünen yolun yanında ve aşağısında */
        var L = [], r = MV.rasgele(9), n, z; for (n = 0; n < 420 && L.length < (MV.pc ? 70 : 46); n++) { z = -44 - 100 * Math.pow(r(), .62); var x = -30 + r() * 60, u = yurUz(x, z); if (u < .9 || u > 7) continue; if (L.some(function (q) { return Math.hypot(q[0] - x, q[2] - z) < 2.6; })) continue; L.push([x, ay(x, z) + .5 - r() * 1.7, z, 2.4 + r() * 1.8, (r() - .5) * .7, .7 + .6 * Math.min(1, (-z - 44) / 60)]); }
        [[-3, -132.6], [2, -134.2], [8, -133.6], [14, -132.8], [-6, -136], [18, -136.4], [5, -138.5], [11, -139]].forEach(function (q, j) { L.push([q[0], 3.0, q[1], 3.8, (j % 3 - 1) * .2, .8]); }); b.grup.add(S.tul = R.tul(L));
      }
      if (window.DEKOR && DEKOR.catlakDuvar) { var c = cikis('a3g1', 'a3', 1.6); S.duvar = DEKOR.catlakDuvar({ x: c.x, z: c.z, yon: c.yon, en: 3.6 }); } await MV.nefes(0);
      /* gizli köşenin sürpriz dostu: yaklaşınca uyanıp zıplayan ağaç yavrusu */
      var y = S.yavru = DUNYA.nesne('o_yavru', 1); y.position.set(-28.6, DUNYA.y(-28.6, -48.4), -48.4); y.rotation.y = .5; b.grup.add(y); S.yavruY = y.position.y;
    },
    guncelle: function (b, dt) {
      if (!S) return; var O = OYUNCU, i, u;
      /* sis denizinin rengi: ormanda yeşil-altın, koruyucuya yaklaştıkça mor; uyanışta altın dalga */
      var W = window.DUNYA && DUNYA.W; if (W && W.deniz) { u = MV.kis((-O.z - 97) / 13, 0, 1) * .9; S.mor += (u - S.mor) * Math.min(1, dt * 1.2); if (S.altinH) S.altin = Math.min(1, S.altin + dt / 2.5); var m = W.deniz.material.uniforms, e = S.altin * S.altin * (3 - 2 * S.altin); _a.copy(DENIZ[0][0]).lerp(DENIZ[1][0], S.mor).lerp(DENIZ[2][0], e); _b.copy(DENIZ[0][1]).lerp(DENIZ[1][1], S.mor).lerp(DENIZ[2][1], e); m.b_a.value.copy(_a); m.b_b.value.copy(_b); ZEMIN.U.uSis.value.copy(_a).lerp(_b, .25); if (SAHNE.sahne.background && SAHNE.sahne.background.isColor) SAHNE.sahne.background.copy(_a); }
      if (S.tul) { S.tul.material.uniforms.uAltin.value = Math.min(1, S.altin * 1.4); S.tul.material.uniforms.uSol.value = S.altin * .45; }
      if (S.altinH && S.dalga < 4) { u = S.dalga; S.dalga += dt * 1.6; if (Math.floor(u) !== Math.floor(S.dalga) || !u) if (window.EFEKT) EFEKT.halka({ x: DV.x, y: 2.9, z: DV.z - 6 }, { renk: '#ffe08a', boy: 7 + Math.floor(S.dalga) * 5, yatik: true, sure: 1.1 }); }
      if (S.yavru) { u = Math.hypot(O.x + 28.6, O.z + 48.4); var t = ZAMAN.t, z = u < 5 ? Math.abs(sin(t * 5.2)) : 0; S.zip = (S.zip || 0) + (z - (S.zip || 0)) * Math.min(1, dt * 14); S.yavru.position.y = S.yavruY + S.zip * .42; S.yavru.scale.set(1 + .05 * sin(t * 1.8) - S.zip * .06, 1 - .04 * sin(t * 1.8) + S.zip * .1, 1); if (u < 5) S.yavru.rotation.y = Math.atan2(O.x + 28.6, O.z + 48.4); }
      /* dersler */
      if (S.ders) { var q = S.ders; q.t -= dt; if (q.t <= 0 || q.d.can <= 0 || q.d.hal && q.d.hal !== 'hazir' && q.d.hal !== 'bagli') dersBitir(); else if (q.el) { q.el.x = q.d.x; q.el.z = q.d.z; if (q.el.hedef) { q.el.hedef.x = q.d.x; q.el.hedef.z = q.d.z; } } return; }
      if ((S.bek -= dt) > 0) return; S.bek = .3;
      if (b.evre === 'savas') { var L = canlilar(); for (i = 0; i < L.length; i++) { var d = L[i]; if (DERSI[d.tur] && !S.gor[d.tur] && !d.seckin && d.durum !== 'dogus') { if (ders(DERSI[d.tur], d, 5)) S.gor[d.tur] = 1; else S.bek = .5; return; } }
        if (b.alan === 'a4' && !S.pofD && L.length) for (i = 0; i < S.pof.length; i++) if (S.pof[i].hal === 'hazir' && Math.hypot(S.pof[i].x - O.x, S.pof[i].z - O.z) < 5) { if (ders('pofmantar_ders', S.pof[i], 6)) S.pofD = 1; return; } }
      if (!S.dugD) for (i = 0; i < S.dug.length; i++) if (S.dug[i].hal === 'bagli' && Math.hypot(S.dug[i].x - O.x, S.dug[i].z - O.z) < 4.6) { if (ders('dugum_ders', S.dug[i], 7)) S.dugD = 1; return; }
    },
    alanBitti: function () { dersBitir(); },
    bosalt: function () { dersBitir(); if (window.POFMANTAR) POFMANTAR.temizle(); if (S && S.R) S.R.dugumTemizle(); S = null; },
    bilgi: function () { return S ? { pof: S.pof.map(function (p) { return p.hal; }), dugum: S.dug.map(function (p) { return p.hal; }), altin: +S.altin.toFixed(2) } : {}; }
  });
  BOLUM.tanimlar.orman.atlanan = ATLA; BOLUM.tanimlar.orman.uyandir = altin;
})();
