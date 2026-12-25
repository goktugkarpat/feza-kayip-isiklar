/* 1. diyar: FISILTI ORMANI. Yerleşim, boya, dekor, ışık, alanlar, pofmantarlar, ilk karşılaşma dersleri. Sahibi: b_orman. Nesneler: src/dekor_orman.js */
(function () {
  'use strict';
  var PI = Math.PI, sin = Math.sin, cos = Math.cos;
  /* ---------- yer ---------- */
  var ALAN = [
    { ad: 'a0', tur: 'elips', x: 0, z: 0, rx: 5.6, rz: 4.6, y: 0, dalga: .35 }, { ad: 'a1', tur: 'elips', x: 0, z: -14, rx: 7.2, rz: 6, y: 0, dalga: .35 }, { ad: 'a2', tur: 'elips', x: 13, z: -27, rx: 7.2, rz: 6, y: .8, dalga: .35 }, { ad: 'a3', tur: 'elips', x: -3, z: -41, rx: 8, rz: 6, y: .8, dalga: .35 },
    { ad: 'g1', tur: 'elips', x: -19, z: -37, rx: 4, rz: 3.8, y: .8, dalga: .3 }, { ad: 'a4', tur: 'elips', x: 14, z: -53, rx: 8.2, rz: 7, y: 1.6, dalga: .35 }, { ad: 'fn', tur: 'elips', x: 28, z: -61, rx: 4.4, rz: 4, y: 1.6, dalga: .3 }, { ad: 'a5', tur: 'elips', x: 12, z: -72, rx: 8.2, rz: 6.4, y: 2.2, dalga: .35 },
    { ad: 'a6', tur: 'elips', x: -7, z: -83, rx: 7.6, rz: 6.4, y: 2.2, dalga: .3 }, { ad: 'g2', tur: 'elips', x: -22, z: -87, rx: 3.4, rz: 3.2, y: 2.2, dalga: .3 }, { ad: 'dev', tur: 'elips', x: 10, z: -103, rx: 8.4, rz: 8, y: 2.2, dalga: .12 }
  ];
  var DV = { x: 10, z: -103, r: 7 };
  function halka(a0, a1, R, n) { var L = []; for (var i = 0; i <= n; i++) { var a = (a0 + (a1 - a0) * i / n) * PI / 180; L.push([DV.x + sin(a) * R, DV.z + cos(a) * R]); } return L; } // açı 0 = güney
  var KOY = [], ISIK = [];
  function alan(ad) { for (var i = 0; i < ALAN.length; i++) if (ALAN[i].ad === ad) return ALAN[i]; }
  /* k(tür, alan, saat yönünde derece (0 = kuzey, 90 = doğu), kenardan dışarı u, seçenek) */
  function k(tur, ad, der, d, o) { var a = alan(ad), q = der * PI / 180, s = sin(q), c = cos(q), R = 1 / Math.hypot(s / a.rx, c / a.rz) + d; KOY.push([tur, a.x + s * R, a.z - c * R, Object.assign({ yon: -q * .75 * (c > -.2 ? 1 : -1) }, o)]); }
  function i(x, z, r, renk, guc, tur, o) { ISIK.push(Object.assign({ x: x, z: z, r: r, renk: renk, guc: (guc || .8) * (renk === GUN ? .5 : .62) }, tur ? { tur: tur } : null, o)); }
  var SIC = '#ffc46a', PEM = '#ff9ab8', YES = '#8ff0b8', GUN = '#ffe9a8';

  /* a0: açıklık. Evler, fenerler: "burası büyülü" */
  k('o_ev', 'a0', -52, 1.6, { no: 0, yon: .55, boy: .76 }); k('o_devagac', 'a0', 52, 2.6, { no: 0, yon: -.5, boy: .95 }); k('o_kemer', 'a0', 0, -1.7, { yon: 0, boy: .92 }); k('o_sofra', 'a0', -98, .1, { yon: .3, boy: .9 }); k('o_fenerdal', 'a0', 84, .55, { no: 0, yon: .15 }); k('o_cancicek', 'a0', 112, .1, { no: 0 }); k('o_kivrik', 'a0', -78, 1.5, { no: 1 }); k('o_yaprakyigin', 'a0', 128, .1); k('o_irimantar', 'a0', -122, 1.6, { no: 1, boy: .8 });
  i(-3.6, -2.2, 4.2, SIC, .75); i(5.2, -.6, 4, SIC, .7); i(0, -.4, 5, GUN, .35);
  /* a1: mantarcıkların meydanı */
  k('o_devagac', 'a1', -58, 2.4, { no: 1, yon: .5, boy: 1.05 }); k('o_irimantar', 'a1', -24, 1.0, { no: 0, boy: 1.15 }); k('o_irimantar', 'a1', 62, 1.3, { no: 1, boy: 1.3 }); k('o_heykel', 'a1', 14, 1.5, { yon: -.15, boy: 1.0 }); k('o_kutuk', 'a1', -88, .8, { yon: 1.25 }); k('o_fenerdal', 'a1', -40, .5, { no: 0, yon: .2 }); k('o_kovuk', 'a1', 104, .7, { no: 0, yon: -.7 }); k('o_cancicek', 'a1', -8, .3, { no: 1 }); k('o_cancicek', 'a1', 84, .2, { no: 0 }); k('o_sarmasik', 'a1', -112, .5, { no: 0, yon: .4 }); k('o_yuva', 'a1', 78, .6); k('o_kivrik', 'a1', -2, .8, { no: 0 });
  i(-5.2, -18.4, 4.6, SIC, .75); i(4.8, -19.6, 3.6, YES, .5); i(.5, -14, 6, GUN, .35); i(1.5, -20.6, 3.6, PEM, .55);
  /* a2: dereli açıklık; fener ipi */
  k('o_fenerip', 'a2', 6, .9, { yon: 0, boy: 1.0 }); k('o_devagac', 'a2', 62, 2.6, { no: 0, yon: -.6, boy: 1.0 }); k('o_ev', 'a2', 32, 2.6, { no: 1, yon: -.5, boy: .95 }); k('o_fisiltitas', 'a2', -18, 1.0, { no: 0, yon: .3 }); k('o_irimantar', 'a2', 92, 1.0, { no: 2, boy: 1.1 }); k('o_kutuk', 'a2', 118, .7, { yon: -.9, boy: .9 }); k('o_cancicek', 'a2', 24, .3, { no: 0 }); k('o_kivrik', 'a2', 78, .5, { no: 1 }); k('o_yaprakyigin', 'a2', -96, .2); k('o_kovuk', 'a2', -112, .9, { no: 1, yon: .8 });
  i(11, -33, 4, SIC, .7); i(15.5, -33, 4, SIC, .7); i(19.6, -27, 3.6, PEM, .55); i(13, -27, 6, GUN, .35); i(8.4, -32.2, 3, YES, .5);
  /* dere kıyısı: değirmen */
  KOY.push(['o_degirmen', 10.6, -38.6, { yon: -.35, boy: 1.0, kati: 1 }], ['o_saz', 2.2, -31.4, { no: 0 }], ['o_saz', 7.6, -36.4, { no: 1, boy: .9 }], ['o_saz', -2.6, -27.4, { no: 1 }], ['o_fenerdal', 2.0, -32.8, { no: 1, yon: 0, boy: .85 }], ['o_kivrik', -4, -30.6, { no: 1, boy: 1.2 }], ['o_irimantar', -7.5, -29, { no: 1, boy: 1.2 }]); i(9.8, -36.8, 3.6, SIC, .7); i(2.2, -32.2, 3, SIC, .6);
  /* a3: gömülü ejderha başı; solda çatlak kütük duvarı ve gizli köşe */
  k('o_ejderbas', 'a3', 14, 1.3, { yon: -.15, boy: 1.05 }); k('o_devagac', 'a3', -44, 2.3, { no: 1, yon: .4, boy: 1.05 }); k('o_fisiltitas', 'a3', -16, .8, { no: 1, yon: .2 }); k('o_fisiltitas', 'a3', 38, .8, { no: 0, yon: -.3 }); k('o_irimantar', 'a3', 94, 1.4, { no: 0, boy: 1.3 }); k('o_fenerdal', 'a3', -64, .4, { no: 0, yon: .3 }); k('o_cancicek', 'a3', -30, .3, { no: 1 }); k('o_cancicek', 'a3', 50, .2, { no: 0 }); k('o_sarmasik', 'a3', -136, .4, { no: 1 }); k('o_kivrik', 'a3', -2, .6, { no: 0 }); k('o_yuva', 'a3', -118, .7);
  i(-1, -46.4, 4.4, YES, .65); i(-9.4, -44, 3.8, SIC, .7); i(-3, -41, 6, GUN, .35); i(3.6, -45, 3, PEM, .5);
  /* g1: gizli köşe (ışıldayan çiçek çemberi) */
  k('o_heykel', 'g1', 0, 1.1, { yon: 0, boy: .85 }); k('o_cancicek', 'g1', -55, .1, { no: 0 }); k('o_cancicek', 'g1', 55, .1, { no: 1 }); k('o_irimantar', 'g1', -88, .9, { no: 2 }); k('o_devagac', 'g1', -36, 3, { no: 0, boy: .95 }); k('o_kivrik', 'g1', 100, .7, { no: 1 }); i(-19, -38.4, 4.6, '#c89aff', .9); i(-19, -36, 3.4, YES, .5);
  /* a4: pofmantar tarlası */
  k('o_irimantar', 'a4', -10, 1.2, { no: 0, boy: 1.35 }); k('o_irimantar', 'a4', 14, 1.6, { no: 1, boy: 1.15 }); k('o_ev', 'a4', -44, 2.0, { no: 0, yon: .5, boy: 1.0 }); k('o_devagac', 'a4', 42, 2.4, { no: 1, yon: -.4 }); k('o_fenerdal', 'a4', -26, .4, { no: 1, yon: .1 }); k('o_kutuk', 'a4', -98, .8, { yon: 1.4 }); k('o_kovuk', 'a4', -70, .8, { no: 0, yon: .9 }); k('o_cancicek', 'a4', 26, .2, { no: 0 }); k('o_yaprakyigin', 'a4', 132, .2); k('o_sarmasik', 'a4', 70, .4, { no: 1 }); k('o_kivrik', 'a4', 2, .4, { no: 1 });
  i(11, -59.4, 4, SIC, .7); i(16.6, -60.4, 4, PEM, .6); i(14, -53, 6.5, GUN, .35); i(7.4, -57.6, 3.6, SIC, .6);
  /* fn: dinlenme feneri */
  k('o_devagac', 'fn', 60, 2.0, { no: 0, yon: -.5, boy: 1.05 }); k('o_heykel', 'fn', 8, 1.5, { yon: -.1, boy: .8 }); k('o_sofra', 'fn', 98, .3, { boy: .95 }); k('o_yuva', 'fn', 30, .4); k('o_cancicek', 'fn', -24, .2, { no: 1 }); k('o_fenerdal', 'fn', 122, .4, { no: 1 }); i(28, -61, 5, SIC, .8); i(31, -63, 3, PEM, .5);
  /* a5: kök kemerleri, taş çember */
  k('o_fisiltitas', 'a5', -22, .7, { no: 0 }); k('o_fisiltitas', 'a5', 0, .8, { no: 1 }); k('o_fisiltitas', 'a5', 22, .7, { no: 0 }); k('o_ejderbas', 'a5', 46, 1.6, { yon: -.6, boy: .95 }); k('o_devagac', 'a5', 74, 2.6, { no: 1, yon: -.8 }); k('o_devagac', 'a5', -6, 4.2, { no: 0, boy: 1.15 }); k('o_irimantar', 'a5', -40, 1.2, { no: 2, boy: 1.25 }); k('o_kutuk', 'a5', 100, .7, { yon: -1.2 }); k('o_fenerdal', 'a5', 34, .4, { no: 0 }); k('o_cancicek', 'a5', -12, .2, { no: 1 }); k('o_cancicek', 'a5', 12, .2, { no: 0 }); k('o_sarmasik', 'a5', -120, .4); k('o_kivrik', 'a5', -56, .5, { no: 1 });
  i(12, -78, 4.6, YES, .7); i(17, -77, 3.6, SIC, .7); i(12, -72, 6.5, GUN, .35);
  /* a6: seçkinin tahtı */
  k('o_ev', 'a6', -34, 2.0, { no: 1, yon: .4, boy: 1.1 }); k('o_irimantar', 'a6', -8, 1.2, { no: 0, boy: 1.5 }); k('o_heykel', 'a6', 8, 1.6, { yon: -.15, boy: 1 }); k('o_fenerdal', 'a6', -56, .4, { no: 0 }); k('o_fenerdal', 'a6', 23, .5, { no: 1 }); k('o_cancicek', 'a6', 4, .2, { no: 0 }); k('o_kovuk', 'a6', -112, .8, { no: 1, yon: 1 }); k('o_yaprakyigin', 'a6', 112, .3); k('o_kivrik', 'a6', -20, .5, { no: 1 });
  i(-10.5, -88.4, 4, SIC, .75); i(-4, -89, 4, YES, .55); i(-7, -83, 6.5, GUN, .35);
  k('o_heykel', 'g2', 10, 1.0, { boy: .8 }); k('o_cancicek', 'g2', -50, .1, { no: 1 }); k('o_irimantar', 'g2', -80, .8, { no: 1 }); i(-22, -88, 4, '#c89aff', .85);
  /* dev: gölet sahnesi. Arkada yüksek siluetler, önde alçak kıyı */
  [[-34, 13.4, 1.25, 0], [36, 13.6, 1.2, 1], [2, 15.2, 1.35, 1]].forEach(function (q) { var a = q[0] * PI / 180; KOY.push(['o_devagac', DV.x + sin(a) * q[1], DV.z - cos(a) * q[1], { no: q[3], yon: -a * .7, boy: q[2] }]); });
  [[-16, 12.9], [18, 12.9]].forEach(function (q) { var a = q[0] * PI / 180; KOY.push(['o_heykel', DV.x + sin(a) * q[1], DV.z - cos(a) * q[1], { yon: -a, boy: 1.05 }]); });
  [[-62, 13, 0], [60, 13, 2], [84, 13.2, 1], [-88, 13, 1]].forEach(function (q) { var a = q[0] * PI / 180; KOY.push(['o_irimantar', DV.x + sin(a) * q[1], DV.z - cos(a) * q[1], { no: q[2], boy: 1.35 }]); });
  [-50, -28, -6, 10, 30, 52, 74, -76, 100, -104].forEach(function (d, n) { var a = d * PI / 180; KOY.push([n % 3 === 2 ? 'o_kivrik' : 'o_saz', DV.x + sin(a) * 12.1, DV.z - cos(a) * 12.1, { no: n % 2 }]); });
  KOY.push(['o_fenerip', DV.x, DV.z - 12.2, { yon: 0, boy: 1.2 }]); i(DV.x - 4, DV.z - 10, 5, SIC, .7); i(DV.x + 4, DV.z - 10, 5, SIC, .7); i(DV.x, DV.z, 8.5, GUN, .45); i(DV.x - 10, DV.z, 4, PEM, .5); i(DV.x + 10, DV.z, 4, YES, .5);
  /* yol boyları */
  KOY.push(['o_kemer', 24.2, -56.4, { yon: -.95, boy: .85 }], ['o_kovuk', 9.6, -18.2, { no: 0, yon: -.3 }], ['o_cancicek', 4.2, -22.8, { no: 1 }], ['o_irimantar', 4.8, -48.6, { no: 1, boy: 1.0 }], ['o_kivrik', 8.6, -45.2, { no: 0 }], ['o_irimantar', 26.8, -69.6, { no: 0, boy: 1 }], ['o_fenerdal', .9, -76.0, { no: 0, boy: .95 }], ['o_cancicek', 2.4, -80.2, { no: 0 }], ['o_sarmasik', -3.1, -7.0, { no: 0 }], ['o_yaprakyigin', 2.6, -7.2, {}]); i(1, -77, 3.4, SIC, .65); i(24, -57, 3.4, SIC, .6); i(1.6, -90, 3.8, SIC, .75);

  /* her alanın kendi ışık rengi (geniş, yumuşak, hâlesiz) */
  [['a0', '#ffe2a0', .42], ['a1', '#ffd98a', .42], ['a2', '#ffc49a', .46], ['a3', '#8fe8d0', .42], ['g1', '#c8a8ff', .5], ['a4', '#ffa8c4', .48], ['fn', '#ffd08a', .5], ['a5', '#ffbe78', .5], ['a6', '#c4b0ff', .46], ['g2', '#a8c8ff', .5], ['dev', '#b4f0b8', .4]].forEach(function (q) { var a = alan(q[0]); ISIK.push({ x: a.x, z: a.z - 1.5, r: a.rx * 1.5, renk: q[1], guc: q[2], hale: 0 }); });
  var HARITA = {
    tema: 'orman', tohum: 11, sinir: [-27, -114, 34, 6], alanlar: ALAN.map(function (a) { return Object.assign({}, a, { ton: { a2: '#988e58', a3: '#6c9098', a4: '#a08664', fn: '#a48c58', a5: '#789884', a6: '#7c88a4', dev: '#74989c' }[a.ad] }); }),
    yollar: [{ nok: [[0, 1], [.4, -5], [-.4, -9], [0, -14]], en: 3.3 }, { nok: [[0, -14], [4.6, -19.4], [8.4, -22.4], [13, -27]], en: 3.2 }, { nok: [[13, -27], [7.4, -32.4], [2.4, -36.4], [-3, -41]], en: 3.2 }, { nok: [[-3, -41], [5.2, -45.4], [9, -48.6], [14, -53]], en: 3.2 },
      { nok: [[-3, -41], [-11, -39.6], [-15.5, -38], [-19, -37]], en: 2.4, iz: 0 }, { nok: [[14, -53], [21, -56], [24.6, -58], [28, -61]], en: 3.1 }, { nok: [[28, -61], [24.4, -66.2], [19, -70], [12, -72]], en: 3.1 }, { nok: [[12, -72], [4, -76.6], [0, -79.6], [-7, -83]], en: 3.2 }, { nok: [[-7, -83], [-14.5, -85.4], [-18, -86.4], [-22, -87]], en: 1.9, iz: 0 }, { nok: [[-7, -83], [-1.4, -88.6], [3.4, -93.4], [10, -103]], en: 3.4 }],
    delik: [{ nok: [[-20, -21], [-11, -24.5], [-3, -28.5], [3.6, -32.2], [6.6, -36.6], [12, -41], [20, -42.4], [32, -40]], en: 2.3, tur: 'su' }, { nok: [[-15.4, -76], [-16.4, -82], [-16.2, -88], [-15, -95]], en: 2.0, tur: 'su' }, { nok: halka(-10, 306, 10.4, 26), en: 3.2, tur: 'su', dalga: .3 }, { x: -4.6, z: -11.2, rx: 1.5, rz: 1.0, tur: 'su' }],
    kopru: [{ nok: [[7.0, -32.8], [2.7, -36.2]], en: 2.6, kavis: .3 }, { nok: [[-14.4, -85.4], [-18.1, -86.4]], en: 1.5, kavis: 0, tahta: 0 }],
    boya: { ana: ['#78a06a', '#5f8c62'], leke: '#94b673', yol: ['#d0ae7c', '#e2c794'], kenar: '#ece2a4', yamac: ['#4a3650', '#83596a'] }, dis: { tur: 'orman', yuk: 1.7, y: -3, renk: '#1f4a45' },
    temaEk: { yerEk: window.ZEMIN && (g => `{ /* dere kıyısı: su yuvarlamış çakıllar */
      float ky=smoothstep(2.3,1.1,sd+b*1.1)*smoothstep(.35,.7,sd+b*.3)*yo; if(ky>.01){ vec3 t=dTas(w*1.9+b*.2); vec3 k=mix(${g('#6f8494')},${g('#d6dccb')},t.y); k*=.88+.22*f2.g; k=mix(k,${g('#34525a')},smoothstep(.15,.05,t.x)); c=mix(c,k,ky*step(.22,t.y+ky*.6)*.92); }
      vec2 q=w-vec2(-3.,-41.); if(length(q/vec2(8.6,6.6))<1.){ vec2 t=(q-vec2(-3.4,2.2))/vec2(2.7,1.7); float k=(1.-length(t)-b*.30)*yo; vec2 t2=(q-vec2(4.4,-1.6))/vec2(1.7,1.1); k=max(k,(1.-length(t2)-b*.30)*yo); vec4 z=dCicek(w,.56,.62*smoothstep(.45,.56,gur),${g('#9fd8ff')},${g('#ffffff')},${g('#ffd0e4')}); c=mix(c,z.rgb,z.a*yo*ic*step(k,-.12)); if(k>-.3){ c=dGolet(w,k*.75,c,uT); } }
      q=w-vec2(-7.,-83.); float l=length(q*vec2(.88,1.)); if(l<7.4){ /* alacakaranlık: peri halkası, mor taç yaprakları, yerde ışık zerreleri */
        vec4 z=dYaprak(w,.52,.62*smoothstep(.40,.56,gur),.15,${g('#b48af0')},${g('#f0a8e0')},${g('#7fb0f8')}); c=mix(c,mix(c*vec3(.66,.74,1.06),c,.45),ic); c=mix(c,z.rgb,z.a*yo*ic);
        float r=l+b*.22; c=mix(c,${g('#7fe0c8')},smoothstep(.34,.0,abs(r-3.5))*.42*yo); float u=atan(q.y,q.x)*30./6.28318, id=floor(u); vec2 p=vec2((fract(u)-.5)*.733,l-3.5-(dh(vec2(id,3.))-.5)*.5); float R=.10+.09*dh(vec2(id,8.)); c=mix(c,c*.55,smoothstep(R+.06,R-.03,length(p-vec2(0.,.07)))*yo*.7); vec3 mk=mix(${g('#fff2ff')},${g('#c79cff')},smoothstep(R*.2,R,length(p))); c=mix(c,mk*1.25,smoothstep(R,R-.03,length(p))*yo);
        vec2 i=floor(w/.8), f=fract(w/.8)-.5; float h1=dh(i+6.); f+=(vec2(h1,dh(i+2.))-.5)*.6; float pa=.55+.45*sin(uT*1.3+h1*40.); c+=${g('#8ff0e0')}*step(h1,.42)*ic*pa*(smoothstep(.06,.03,length(f))+.30*smoothstep(.24,.0,length(f))); } }`)(ZEMIN.g3), ort: '#dbe0ce', golge: '#48708c', golge2: '#6f86b0', sis: '#1f4a45', sis2: '#4f8f78', parla: '#fff2c0', murekkep: '#2b1540', isikRenk: '#ffc46a', isikGuc: .85, benek: .46, huzme: 0, huzmeRenk: '#fff0b4', huzmeGuc: .17, su: ['#6fdcd0', '#2f7fa0', '#f4fff4'],
      p: { kaya1: '#6a5a78', kaya2: '#b7a6b4', kayaUst: '#5f9450', kayaUst2: '#b4d070', ot: ['#4d8a50', '#b8d96a'], egrelti: ['#3f8a5c', '#a8dc78'], govde1: '#5c3a4c', govde2: '#b8845e', yaprak: ['#3f8258', '#b6d766'], cicek: ['#ff9ac0', '#fff0c8', '#ffc85a'], mantar: [['#ff6d9a', '#ffe0b8', '#ffb0c4'], ['#ff8f2e', '#ffeab0', '#ffc764'], ['#ea4a68', '#ffd8b0', '#ff9a7a']], mantarSap: '#e2c8b4', mantarSap2: '#fff4e2', tas1: '#77809a', tas2: '#c8d2c8', altin: '#e8a840', yoltas1: '#b0988c', yoltas2: '#ecd9ba', yosun: '#568f4c', yosun2: '#a6cc62', dokuntu: ['#b89458', '#e4cc84', '#94688c', '#c8bc60'], meyve: '#ff5a7a' } },
    acik: [[DV.x, DV.z, 7.6], [28, -61, 1.6]], isiklar: ISIK, koy: KOY,
    leke: [{ tur: 'yosun', sik: .035, boy: [1.8, 2.8], yol: .3 }, { tur: 'yonca', sik: .11, boy: [.9, 1.5], yol: .3, oba: .5 }, { tur: 'yaprak', sik: .07, boy: [1.1, 1.8], oba: .48 }, { tur: 'otlar', sik: .20, boy: [.9, 1.5], yol: .3 }, { tur: 'cakil', sik: .02, boy: [.7, 1] }],
    toz: [{ tur: 'isik', renk: '#fff3b0', renk2: '#c8ffc0', sayi: 46, boy: .06, hiz: [.1, .07, .04] }],
    serp: [
      { tur: 'yoltasi', sik: 1.3, d: [-99, -.5], yolda: .12, boy: [.6, .98], ara: .46, kati: 0, renk: ['#ffffff', '#fff0dc', '#f0ece4'], duz: .4 },
      { tur: ['agac', 'agac', 'devmantar', 'agac'], sik: .20, d: [1.9, 7], boy: [.95, 1.45], ara: 1.2, alcak: 'o_cali', duz: 0, renk: ['#ffffff', '#ffe9c4', '#e0f4d8', '#ffd8c4'] },
      { tur: ['kaya', 'o_cali', 'o_cali', 'o_cali'], sik: .7, d: [.15, 1.4], boy: [.55, 1.05], ara: .55, kati: 0, duz: 0 }, { tur: ['o_cali', 'egrelti', 'o_cali', 'o_kivrik'], sik: .42, d: [1.2, 6], boy: [.8, 1.3], ara: .65, kati: 0, duz: 0 },
      { tur: ['mantar', 'egrelti', 'otuzun', 'mantar'], sik: .75, d: [-.4, .7], boy: [.7, 1.25], kati: 0, duz: 0, ara: .32 }, { tur: 'ot', sik: 1.2, d: [-1.1, .5], boy: [.7, 1.1], yol: .1 }, { tur: 'ot', sik: .4, d: [-99, -1], boy: [.4, .75], yol: .35, oba: .48 },
      { tur: ['kaya', 'otuzun', 'mantar', 'otuzun'], sik: 1.7, kiyi: [.15, .75], boy: [.24, .55], ara: .4, duz: 0 }, { tur: 'cicek', sik: .5, d: [-2.6, -.2], boy: [.6, .95], yol: .3, oba: .58, renk: ['#ff9ac0', '#fff0c8', '#ffd05a', '#c8b0ff'] }, { tur: 'nilufer', sik: .32, su: [.7, 3], boy: [.9, 1.5], duz: 0 }]
  };
  /* güneyde kalıp kuzeyindeki oynanan yeri kapatacak yüksek süs konmaz: dev ağaç kırık kütüğe döner, ötekiler atlanır */
  var BOY = { o_devagac: [7.4, 2.4], o_kemer: [4.1, 1.2], o_ev: [3.8, 1.9], o_degirmen: [4.2, 1.6], o_irimantar: [2.7, 1.0], o_heykel: [3.7, 1.0], o_fenerip: [4, 3.2], o_ejderbas: [3, 1.3], o_fenerdal: [3, 1.2], o_kivrik: [2, .5], o_cancicek: [1.7, .6], o_kovuk: [1.8, .7], o_saz: [1.7, .3], o_fisiltitas: [2.4, .5], o_kutuk: [1.5, 1.6], o_devkutuk: [2.1, 1.2], o_yuva: [1.3, .4] };
  function icer(x, z) { var j, m, a, N = HARITA.yollar; for (j = 0; j < ALAN.length; j++) { a = ALAN[j]; if (Math.hypot((x - a.x) / (a.rx - .3), (z - a.z) / (a.rz - .3)) < 1) return true; } for (j = 0; j < N.length; j++) for (m = 0; m + 1 < N[j].nok.length; m++) { var p = N[j].nok[m], q = N[j].nok[m + 1], vx = q[0] - p[0], vz = q[1] - p[1], t = Math.max(0, Math.min(1, ((x - p[0]) * vx + (z - p[1]) * vz) / (vx * vx + vz * vz))); if (Math.hypot(x - p[0] - vx * t, z - p[1] - vz * t) < N[j].en / 2 - .3) return true; } return false; }
  function kapar(e) { var B = BOY[e[0]]; if (!B) return 0; var s = e[3] && e[3].boy || 1, H = (B[0] * s - .35) * 1.04, w = B[1] * s, d, n = 0; for (d = .3; d < H; d += .3) if (icer(e[1] - w, e[2] - d) || icer(e[1], e[2] - d) || icer(e[1] + w, e[2] - d)) n += .3; return n; }
  /* en çok .6 u örtebilir (düşman da görünür kalsın); fazlası alçağıyla değişir */
  var ATLA = []; HARITA.koy = []; KOY.forEach(function (e) {
    if (e[0] === 'o_kemer' || kapar(e) <= .7) return HARITA.koy.push(e); ATLA.push(e[0] + ' ' + e[1].toFixed(0) + ',' + e[2].toFixed(0)); var o = e[3] || {};
    if (e[0] === 'o_devagac') { e[0] = 'o_devkutuk'; o.yon = (o.yon || 0) * .5; if (kapar(e) <= 1.2) return HARITA.koy.push(e); }
    var y = [/mantar|kovuk|ev|agac|devkutuk/.test(e[0]) ? 'mantar' : /cancicek|dal|heykel|yuva/.test(e[0]) ? 'cicek' : 'egrelti', e[1], e[2], { boy: .9, kati: 0, renk: null }]; HARITA.koy.push(y); });
  /* dövüş alanlarının alt kıyısı: çalı yok, alçak çiçek ve ot kuşağı */
  ['a1', 'a2', 'a3', 'a4', 'a5', 'a6', 'dev'].forEach(function (ad, m) { var a = alan(ad); for (var d = 108, n = m; d <= 252; d += 11, n++) { var q = d * PI / 180, si = sin(q), c = cos(q), R = 1 / Math.hypot(si / a.rx, c / a.rz) + .9, x = a.x + si * R, z = a.z - c * R; if (icer(x, z)) continue; HARITA.acik.push([x, z, 1.05]);
    [0, 1, 2].forEach(function (w) { var u = R - .75 + w * .75, v = q + (w - 1) * .05 + (n % 2) * .04; HARITA.koy.push([['cicek', 'ot', 'egrelti', 'ot', 'mantar', 'ot'][(n * 2 + w * 5) % 6], a.x + sin(v) * u, a.z - cos(v) * u, { boy: .62 + (n * 7 + w * 3) % 5 * .07, kati: 0 }]); }); } });
  /* ışık huzmeleri: yalnız kuzey kenarların arkasından */
  HARITA.huzme = []; [['a0', -30], ['a0', 40], ['a1', -36], ['a1', 26], ['a2', -20], ['a2', 40], ['a3', -40], ['a3', 28], ['g1', 0], ['a4', -30], ['a4', 24], ['fn', 20], ['a5', -30], ['a5', 30], ['a6', -20], ['a6', 26], ['g2', 0], ['dev', -40], ['dev', 0], ['dev', 40]].forEach(function (q, n) { var a = alan(q[0]), g = q[1] * PI / 180; HARITA.huzme.push([a.x + sin(g) * (a.rx + 1.6), a.z - cos(g) * (a.rz + (q[0] === 'dev' ? 4 : 1.6)), 1.3 + (n % 3) * .35, 7.5]); });
  /* ---------- oyun ---------- */
  var S = null; // bölümün hareketli parçaları
  function dersVar(a) { if (KAYIP.bayrak && KAYIP.bayrak.atla) return false; try { return !((KAYIT.oku().ders || {})[a] >= 2); } catch (e) { return true; } }
  var DERS = { mantik: 'mantik_ders', topkirpi: 'topkirpi_ders', yaprakcin: 'yaprakcin_ders' };
  function canlilar() { return window.DUSMAN && DUSMAN.canli || []; }
  function dersBitir() { if (!S || !S.ders) return; if (S.ders.el) S.ders.el.bitir(); S.ders = null; }
  /* ders: söz ve gösteren el AYNI ANDA; el düşmanı izler, ilk vuruşta ya da süre bitince gider */
  function ders(b, anahtar, d, sn) { if (window.ANLATICI && ANLATICI.soyle(anahtar, { oncelik: 2 }) === false) return false; dersBitir(); try { KAYIT.ders(anahtar); } catch (e) { } var el = window.ISARET && ISARET.el ? ISARET.el(d.x, d.z, { tur: 'vur', hedef: { x: d.x, z: d.z } }) : null; S.ders = { el: el, d: d, t: sn || 5 }; return true; }

  BOLUM.tanim('orman', {
    sira: 1, yoldas: 'piril', dev: 'virak', muzik: 'orman', hava: 'yaprak', renk: { perde: '#1f6b4a', gok: '#1f4a45', sis: null, isik: '#fff0c0', golge: '#3a2a6c' },
    harita: HARITA, basla: { x: 0, z: 1.2, yon: PI }, devAlani: DV, devKapi: { x: .6, z: -90.6, yon: .75 + PI, en: 3.6 },
    alanlar: [
      { ad: 'a1', x: 0, z: -14, r: 5.6, kapi: { x: 6.2, z: -20.8, yon: 2.2, en: 3.4 }, dalga: [[['mantik', 1]], [['mantik', 3]], [['mantik', 4]]], soz: 'orman_a1' },
      { ad: 'a2', x: 13, z: -27, r: 5.4, kapi: { x: 8.0, z: -31.9, yon: -2.3, en: 3.4 }, dalga: [[['topkirpi', 1]], [['mantik', 3], ['topkirpi', 1]], [['topkirpi', 2], ['mantik', 2]]] },
      { ad: 'a3', x: -3, z: -41, r: 5.6, kapi: { x: 5.4, z: -45.5, yon: 2.1, en: 3.4 }, dalga: [[['yaprakcin', 1]], [['mantik', 3], ['yaprakcin', 1]], [['yaprakcin', 2], ['topkirpi', 2]], [['mantik', 2], ['topkirpi', 1], ['yaprakcin', 1]]] },
      { ad: 'a4', x: 14, z: -53, r: 6, kapi: { x: 21.9, z: -56.4, yon: 1.95, en: 3.4 }, dalga: [[['mantik', 4]], [['topkirpi', 2], ['mantik', 2]], [['*topkirpi', 1], ['yaprakcin', 2]]] },
      { ad: 'fn', x: 28, z: -61, r: 3.4, dinlen: true },
      { ad: 'a5', x: 12, z: -72, r: 5.8, kapi: { x: 4.1, z: -76.5, yon: -2.1, en: 3.4 }, dalga: [[['mantik', 2], ['topkirpi', 1], ['yaprakcin', 1]], [['topkirpi', 2], ['yaprakcin', 2]], [['mantik', 3], ['topkirpi', 2], ['yaprakcin', 1]]] },
      { ad: 'a6', x: -7, z: -83, r: 5.6, dalga: [[['yaprakcin', 2], ['mantik', 2]], [['topkirpi', 2], ['mantik', 2]], [['yaprakcin', 2]]], seckin: 'mantik' }, { ad: 'pusu', x: -2.1, z: -87.3, r: 2, dalga: [[['topkirpi', 1]]] }],
    sandiklar: [{ x: 3.6, z: -12.6, tur: 'tahta', icerik: 'mese' }, { x: -7.4, z: -43.2, tur: 'tahta', icerik: null }, { x: -19, z: -37.6, tur: 'gizli', icerik: 'bumerang' }, { x: 17.6, z: -74.4, tur: 'gumus', icerik: null }, { x: -22, z: -87.4, tur: 'gumus', icerik: null }, { x: -6.4, z: -86.8, tur: 'tahta' }],
    comlekler: [[-2.6, -1.6], [-3.3, -.9], [2.9, -2.1], [-5.0, -15.6], [-5.4, -14.7], [9.2, -23.6], [18.2, -25.6], [18.6, -26.5], [3.2, -39.2], [-7.6, -38.6], [8.0, -51.2], [8.6, -50.4], [19.6, -50.6], [30.6, -59.4], [31.0, -60.3], [6.2, -69.4], [6.9, -68.7], [-12.2, -80.4], [-11.4, -79.7], [-1.6, -80.4], [4.6, -100], [15.6, -106], [25, -66.4], [24.2, -67.3], [23.4, -67.9], [4.9, -97.9], [4.1, -98.5]],
    fenerler: [[28, -62]],
    kur: async function (b) {
      S = { b: b, pof: [], cark: null, devrik: null, dus: -1, ders: null, gor: {}, pofD: 0 };
      if (window.POFMANTAR) [[11.2, -54.6], [16.8, -52.2], [13.8, -49.4], [9.2, -73.6], [15.0, -70.2]].forEach(function (q) { S.pof.push(POFMANTAR.koy({ x: q[0], z: q[1], grup: b.grup })); }); await MV.nefes(0);
      var c = S.cark = DUNYA.nesne('o_cark'), g = new THREE.Group(); g.position.set(8.75, 1.05, -38.0); g.rotation.y = -1.92 + PI / 2 + .9; g.add(c); b.grup.add(g);
      /* devrilince köprü olan ağaç: seçkin yenilince düşer, ada açılır */
      var dv = S.devrik = DUNYA.nesne('o_devrik'); dv.position.set(-13.2, DUNYA.y(-13.2, -85.1), -85.1); S.devY = dv.position.y; dv.rotation.set(0, -1.84, 0); dv.rotation.order = 'YXZ'; b.grup.add(dv); S.engel = DUNYA.engel({ x: -14.2, z: -85.3, r: 1.1 });
      if (window.DEKOR && DEKOR.catlakDuvar) S.duvar = DEKOR.catlakDuvar({ x: -12.6, z: -39.2, yon: PI / 2 - .3, en: 3.2 }); await MV.nefes(0);
    },
    guncelle: function (b, dt) {
      if (!S) return; if (S.cark) S.cark.rotation.z -= dt * .55;
      if (S.dus >= 0 && S.dus < 1) { var o = S.dus; S.dus = Math.min(1, S.dus + dt / .95); var a = S.dus * S.dus * S.dus, y; S.devrik.rotation.x = a * PI / 2 * .985; S.devrik.position.y = S.devY - .62 * a; if (S.dus === 1 && o < 1) { S.engel.kaldir(); y = DUNYA.y(-16.4, -86); [-14.6, -16.4, -18.4].forEach(function (x, n) { if (window.EFEKT) EFEKT.patla({ x: x, y: y + .2, z: -85.5 - n * .5 }, { tur: 'toz' }); }); if (window.KAMERA) KAMERA.it(6, .18); if (window.SES) SES.cal('vurAgir'); } }
      /* yeni bir tür ilk kez görününce dersi */
      if (S.ders) { var q = S.ders; q.t -= dt; if (q.t <= 0 || q.d.can <= 0 || q.d.hal && q.d.hal !== 'hazir' && q.d.tur === 'pofmantar') dersBitir(); else if (q.el) { q.el.x = q.d.x; q.el.z = q.d.z; if (q.el.hedef) { q.el.hedef.x = q.d.x; q.el.hedef.z = q.d.z; } } }
      else if (window.DERS) { if (b.evre === 'savas' && b.alan === 'a4' && !S.pofD && (S.pofBek = (S.pofBek || 0) + dt) > 1.2 && canlilar().length) { var P = null, en = 7; S.pof.slice(0, 3).forEach(function (p) { var u = Math.hypot(p.x - OYUNCU.x, p.z - OYUNCU.z); if (p.hal === 'hazir' && u < en) { en = u; P = p; } }); if (P && window.DERS.ver({ ad: 'pofmantar', soz: 'pofmantar_ders', yer: function () { return P; }, halka: 1.1, bekle: true, sn: 14, ok: function () { return P.hal !== 'hazir'; } })) S.pofD = 1; } }
      else if ((S.bek = (S.bek || 0) - dt) <= 0 && b.evre === 'savas') { var L = canlilar(); for (var i = 0; i < L.length; i++) { var d = L[i]; if (DERS[d.tur] && !S.gor[d.tur] && !d.seckin && d.durum !== 'dogus' && !(d.t < .7 && d.durum === 'dogus')) { if (!dersVar(DERS[d.tur]) || ders(b, DERS[d.tur], d, 5)) S.gor[d.tur] = 1; else S.bek = .5; break; } }
        if (b.alan === 'a4' && !S.pofD && !S.ders && L.length) { S.pofBek = (S.pofBek || 0) + dt; if (S.pofBek > 1.2) { var P = S.pof[0], en = 1e9; S.pof.slice(0, 3).forEach(function (p) { var u = Math.hypot(p.x - OYUNCU.x, p.z - OYUNCU.z); if (u < en) { en = u; P = p; } }); if (!P || !dersVar('pofmantar_ders') || ders(b, 'pofmantar_ders', P, 6)) S.pofD = 1; else S.bek = .5; } } }
    },
    alanBasla: function (b, ad) { }, alanBitti: function (b, ad) { dersBitir(); if (ad === 'a6' && S && S.dus < 0) S.dus = 0; },
    bosalt: function () { dersBitir(); if (window.POFMANTAR) POFMANTAR.temizle(); S = null; }, bilgi: function () { return S ? { pof: S.pof.map(function (p) { return p.hal; }), kopru: S.dus >= 1 } : {}; }
  });
  window.ORMAN = { HARITA: HARITA, atla: ATLA };
})();
