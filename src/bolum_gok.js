/* 4. diyar: Rüzgâr Adaları. Yerleşim, esinti halkaları (adadan adaya uçuş), FIRILDAK (rüzgârla düşman uçurma), alanlar, dersler. Görünüş: dekor_gok.js. Sahibi: b_gok. */
(function () {
  'use strict';
  const PI = Math.PI, sin = Math.sin, cos = Math.cos, hyp = Math.hypot, kis = MV.kis;
  /* ---------- adalar: ob = esintiyle ayrılan öbek (köprüyle bağlı olanlar aynı öbek) ---------- */
  const A = {
    s: { x: 0, z: 0, rx: 6.0, rz: 5.0, y: 0, ob: 0 }, a1: { x: 13, z: -12, rx: 6.6, rz: 5.8, y: .6, ob: 1 }, a2: { x: -4, z: -25, rx: 7, rz: 6, y: 1.4, ob: 1 }, a3: { x: 15, z: -38, rx: 7, rz: 6.6, y: 2.2, ob: 2 }, g1: { x: 32, z: -33, rx: 4.4, rz: 4, y: 2.4, ob: 3 },
    a4: { x: -2, z: -51, rx: 8, rz: 6, y: 3, ob: 2 }, f: { x: -19, z: -61, rx: 4.6, rz: 4.2, y: 3.2, ob: 4 }, a5: { x: -2, z: -72, rx: 8, rz: 6, y: 3.8, ob: 4 }, a6: { x: 18, z: -83, rx: 7, rz: 6.2, y: 4.6, ob: 5 }, dev: { x: 2, z: -103, rx: 8.4, rz: 8, y: 5.4, ob: 6 } };
  const adaKenar = (a, yx, yz, ic) => { const l = 1 / hyp(yx / a.rx, yz / a.rz); return [a.x + yx * (l - ic), a.z + yz * (l - ic)]; }, yone = (a, b) => { const x = b.x - a.x, z = b.z - a.z, l = hyp(x, z); return [x / l, z / l]; };
  /* esinti çiftleri: [kimden, kime, bu alan bitince açılır] */
  const ES = [['s', 'a1', 'a0'], ['a2', 'a3', 'a2'], ['a3', 'g1', 'a3'], ['a4', 'f', 'a4'], ['a5', 'a6', 'a5'], ['a6', 'dev', 'a6']].map(([p, q, k]) => { const a = A[p], b = A[q], [x, z] = yone(a, b), i = adaKenar(a, x, z, 1.5), j = adaKenar(b, -x, -z, 1.5); return { p, q, k, a: i, b: j, ai: [i[0] - x * 2.1, i[1] - z * 2.1], bi: [j[0] + x * 2.1, j[1] + z * 2.1] }; });
  const orta = (...L) => L.map(k => Array.isArray(k) ? k : [A[k].x, A[k].z]);
  const kopruUc = (p, q) => { const [x, z] = yone(A[p], A[q]); return [adaKenar(A[p], x, z, .5), adaKenar(A[q], -x, -z, .5)]; }, KP = [kopruUc('a1', 'a2'), kopruUc('a3', 'a4'), kopruUc('f', 'a5')];
  const icte = (p, x, z, k) => { const a = A[p]; return [a.x + x * a.rx * (k || 1), a.z + z * a.rz * (k || 1)]; };
  /* her adanın ortasına kendi yüzü (yalnız yer boyası: çizim ve üçgen eklemez) */
  const YERYUZU = window.ZEMIN && (() => { const g = ZEMIN.g3, ada = (k, s) => `if(length((w-vec2(${A[k].x.toFixed(2)},${A[k].z.toFixed(2)}))/vec2(${(A[k].rx + .9).toFixed(2)},${(A[k].rz + .9).toFixed(2)}))<1.){ vec2 q=w-vec2(${A[k].x.toFixed(2)},${A[k].z.toFixed(2)}); float l=length(q), an=atan(q.y,q.x); ${s} }`; return [
    ada('s', `vec4 k=dCicek(w,.62,.42*smoothstep(.42,.56,gur),${g('#ffffff')},${g('#ffe9a0')},${g('#ffc4d4')}); c=mix(c,k.rgb,k.a*yo*ic);`),
    /* 1: sürülmüş altın tarla */
    ada('a1', `vec2 t=(q-vec2(3.3,2.5))/vec2(3.5,2.5); float m=smoothstep(1.05,.93,length(t)+b*.18)*yo*ic; float fr=fract((q.y+.16*sin(q.x*1.1)+b*.10)*1.75); vec3 k=mix(${g('#8a5a3c')},${g('#c08a50')},smoothstep(.10,.45,fr)*smoothstep(.95,.62,fr)); k=mix(k,${g('#f2c95c')},smoothstep(.55,.62,texture2D(uFir,vec2(q.x*.95,q.y*.34)).g+.16*smoothstep(.3,.5,fr)*smoothstep(.8,.6,fr))); c=mix(c,k,m*.88);
      vec4 k2=dCicek(w+3.,.60,.40*smoothstep(.46,.56,gur),${g('#ffd84e')},${g('#fff4c8')},${g('#f6e08a')}); c=mix(c,k2.rgb,k2.a*yo*ic*(1.-m));`),
    /* 2: davul meydanı: boyalı toprak halkalar, zikzak, güneş */
    ada('a2', `float r=l+b*.10, asin_=smoothstep(.60,.44,f2.b*.6+f1.r*.4); vec3 k=mix(${g('#a58aa0')},${g('#d9c4b8')},smoothstep(.4,.6,f1.g*.5+f2.g*.5)); float zk=abs(fract(an*3.8197)-.5)*2.; vec3 kr=${g('#ffeccb')},ma=${g('#3f7f9c')},ki=${g('#7d5c9c')};
      k=mix(k,ma,smoothstep(.04,-.04,abs(r-3.05)-.50)*asin_*.92); k=mix(k,kr,smoothstep(.05,-.05,abs(r-3.05)-.42*zk)*step(abs(r-3.05),.42)*asin_*.92); k=mix(k,kr,smoothstep(.03,-.03,min(abs(r-3.72),abs(r-2.36))-.06)*asin_); float gu=1.05+.55*abs(fract(an*1.90986)-.5)*2.; k=mix(k,ki,smoothstep(.05,-.05,r-gu)*asin_*.9); k=mix(k,${g('#f0dc9c')},smoothstep(.04,-.04,r-.92)*asin_); k=mix(k,kr,smoothstep(.03,-.03,abs(r-.62)-.05)*asin_); k=mix(k,k*vec3(.70,.62,.72),smoothstep(3.9,4.15,r)*.6); c=mix(c,k,smoothstep(4.22,4.05,r)*ic*.94);`),
    /* 3: çiçek tarlası */
    ada('a3', `float m=smoothstep(.36,.50,gur); vec4 k=dCicek(w,.50,.92*m,${g('#ff8fb8')},${g('#fff2f6')},${g('#d98cf0')}); vec4 k2=dCicek(w.yx+7.3,.36,.55*m,${g('#ff6f9c')},${g('#ffe08a')},${g('#ffffff')}); c=mix(c,c*vec3(.72,.92,.74),m*yo*ic*.6); c=mix(c,k2.rgb,k2.a*yo*ic); c=mix(c,k.rgb,k.a*yo*ic);`),
    ada('g1', `vec4 k=dYaprak(w,.70,.42,.11,${g('#fff6e6')},${g('#c9a4f0')},${g('#8fc8f0')}); c=mix(c,k.rgb,k.a*ic);`),
    /* 4: sığ gölet: gökyüzü yerde, üstünde nilüfer */
    ada('a4', `vec2 t=(q-vec2(-3.5,1.7))/vec2(2.9,1.9); float k=(1.-length(t)-b*.22)*yo; if(k>-.3) c=dGolet(w,k,c,uT); vec2 u=q-vec2(-3.5,1.7), i=floor(u/.95), f=u/.95-i-.5; float h1=dh(i+4.); if(h1<.55&&k>.16){ f+=(vec2(dh(i+1.),dh(i+2.))-.5)*.3; float R=.22+.10*dh(i+8.), a2=atan(f.y,f.x)+h1*11., lf=length(f); float ny=step(.30,abs(mod(a2,6.28318)-3.14159)); c=mix(c,c*.6,smoothstep(R+.06,R-.02,length(f-vec2(.03,.07)))); c=mix(c,mix(${g('#3f9468')},${g('#8fd07a')},smoothstep(0.,R,lf)*.7+.2*step(.5,fract(a2*1.6))),smoothstep(R,R-.03,lf)*ny); if(h1<.26){ float cd=lf-.13*(.7+.3*cos(a2*6.)); c=mix(c,mix(${g('#fff2b0')},${g('#ff9cc4')},smoothstep(.02,.07,lf)),smoothstep(.02,-.01,cd)); } }
      vec4 k3=dCicek(w+9.,.60,.45*smoothstep(.46,.58,gur),${g('#a8d8ff')},${g('#ffffff')},${g('#c0a8ff')}); c=mix(c,k3.rgb,k3.a*yo*ic*step(k,-.05));`),
    /* fener adası: yaprak halısı */
    ada('f', `float m=smoothstep(4.9,2.6,l+b*1.2); vec4 k=dYaprak(w,.46,.90*m,.17,${g('#d8b45c')},${g('#f2dc8c')},${g('#9c6a94')}), k2=dYaprak(w.yx+4.7,.38,.72*m,.17,${g('#ecd488')},${g('#b088a8')},${g('#a89454')}); c=mix(c,c*vec3(.98,.90,.74),m*.55*ic); c=mix(c,k2.rgb,k2.a*ic); c=mix(c,k.rgb,k.a*ic);`),
    /* 5: bulut iskelesi: iri düz taşlar */
    ada('a5', `vec3 t=dTas(w*vec2(.80,.95)+b*.10); float m=smoothstep(5.6,4.4,length(q*vec2(.86,1.1))+b*1.1); vec3 k=mix(${g('#b9a9d0')},${g('#f1e2dc')},t.y*.75+.2*f2.g); k=mix(k,${g('#a8cfe6')},step(.82,t.y)*.6); k*=.90+.20*f1.g; k*=1.+.14*smoothstep(.30,.10,t.x); float ar=smoothstep(.13,.06,t.x+b*.05); c=mix(c,mix(k,c*vec3(.62,.70,.66),ar),m*ic*.94);`),
    /* 6: kartal kapısı: yere dizilmiş tüy halkası */
    ada('a6', `float r=l+b*.05; for(int i=0;i<2;i++){ float n=i==0?22.:16., r0=i==0?3.0:2.15, L=i==0?1.7:1.35; float u=(an+(i==0?.0:.196))*n/6.28318, id=mod(floor(u),n), y=(fract(u)-.5)*6.28318/n*r, x=(r-r0)/L; if(x<0.||x>1.) continue; float en=.30*pow(sin(3.1416*pow(x,.72)),.6)*(i==0?1.12:1.), d=abs(y)-en; vec3 k=i==0?(mod(id,2.)<.5?${g('#fff0d0')}:${g('#dcc48c')}):${g('#8f7398')}; k=mix(k,i==0?${g('#7a4a3c')}:${g('#ffe2a0')},smoothstep(.70,.74,x)); k*=.88+.16*step(0.,y); k=mix(k,k*.66,smoothstep(.035,.015,abs(y))); k=mix(k,k*.80,step(.5,fract((x*L-abs(y)*.8)*4.5))*.5); float s0=smoothstep(.60,.42,f2.b*.5+f1.b*.5); c=mix(c,c*vec3(.60,.56,.66),smoothstep(.09,.0,d)*.55*ic); c=mix(c,k,smoothstep(.02,-.015,d)*(.36+.46*s0)*ic); }`)
  ].join('\n else '); })();
  const YOL = [[[-2.6, 1.7], [0, .2], ES[0].ai, ES[0].a], [ES[0].b, icte('a1', .05, .05), KP[0][0]], [KP[0][1], icte('a2', -.05, 0), ES[1].a], [ES[1].b, icte('a3', .1, .1), KP[1][0]], [KP[1][1], icte('a4', 0, .05), ES[3].a], [ES[3].b, icte('f', .05, .1), KP[2][0]], [KP[2][1], icte('a5', .05, .05), ES[4].a], [ES[4].b, icte('a6', .1, 0), ES[5].a], [ES[5].b, icte('dev', .05, .55)]];
  const DEG = [['a1', .30, -.74, 0, 1], ['a3', -.42, -.74, 1, .92], ['a4', .52, -.72, 2, 1], ['a5', -.52, -.72, 0, .95]].map(([a, x, z, c, b]) => [...icte(a, x, z), c, b]);
  const TOT = [['s', -.66, -.52, .8, .35], ['a6', -.90, -.30, 1, .35], ['a6', .50, -.76, 1, -.3], ['f', -.52, -.60, .85, .3]].map(([a, x, z, b, y]) => [...icte(a, x, z), b, y]);
  const FIR = [['a4', -.70, -.10, 1.0], ['a5', .72, -.20, -1.0], ['a6', .02, -.78, 0]].map(([a, x, z, y]) => ({ ada: a, x: icte(a, x, z)[0], z: icte(a, x, z)[1], yon: y }));
  const kp = (a, tur, L) => L.map(([x, z, o]) => [tur, ...icte(a, x, z), o || {}]);
  const KOY = [].concat(
    kp('s', 'g_agac', [[-.80, -.62, { no: 0, boy: 1.05, yon: 0 }], [.16, -.90, { no: 1, boy: .9, yon: 0 }]]), kp('s', 'g_puf', [[-.92, .20, { boy: .62, no: 0 }]]), kp('s', 'vazo', [[-.45, -.72, { boy: .8 }]]),
    kp('a1', 'g_sepet', [[-.12, -.80, { no: 0 }], [.76, -.36, { no: 1, boy: .9 }]]), kp('a1', 'g_agac', [[-.62, -.74, { no: 1, boy: 1, yon: 0 }], [.84, -.55, { no: 2, boy: .9, yon: 0 }]]),
    kp('a2', 'g_davul', [[-.62, -.60, { no: 0, boy: 1.25, yon: .4 }], [.42, -.80, { no: 1, boy: 1.1, yon: -.5 }], [-.86, .12, { no: 1, boy: .8, yon: 1 }]]), kp('a2', 'g_agac', [[-.24, -.90, { no: 0, boy: 1, yon: 0 }], [.80, -.50, { no: 1, boy: .95, yon: 0 }]]),
    kp('a3', 'g_agac', [[.10, -.90, { no: 0, boy: 1.1, yon: 0 }], [.56, -.74, { no: 0, boy: 1, yon: 0 }], [-.86, -.30, { no: 1, boy: .95, yon: 0 }]]), kp('a3', 'g_puf', [[.88, -.36, { boy: .8, no: 1 }]]), kp('a3', 'g_sepet', [[-.72, .22, { no: 0, boy: .85 }]]),
    kp('g1', 'g_yuva', [[-.34, -.52, { boy: 1.15, yon: 0 }]]), kp('g1', 'g_agac', [[.48, -.70, { no: 0, boy: 1, yon: 0 }]]), kp('g1', 'g_rozet', [[.12, .10, { boy: 1.5, yon: 0 }]]),
    kp('a4', 'g_puf', [[-.40, -.84, { boy: .9, no: 0 }], [.90, -.24, { boy: .8, no: 1 }]]), kp('a4', 'g_agac', [[.06, -.92, { no: 1, boy: 1, yon: 0 }]]), kp('a4', 'g_sepet', [[.84, .16, { no: 1, boy: .85 }]]), kp('a4', 'g_rozet', [[.08, .05, { boy: 2.1, yon: .3 }]]),
    kp('f', 'g_puf', [[.40, -.72, { boy: 1.05, no: 0 }], [-.84, -.10, { boy: .75, no: 1 }]]), kp('f', 'g_rozet', [[.0, .05, { boy: 1.7, yon: .8 }]]),
    kp('a5', 'g_davul', [[.24, -.82, { no: 0, boy: 1.1, yon: .2 }]]), kp('a5', 'g_agac', [[-.08, -.90, { no: 2, boy: 1, yon: 0 }], [.62, -.70, { no: 0, boy: 1.05, yon: 0 }]]), kp('a5', 'g_sepet', [[-.86, -.20, { no: 1 }]]),
    kp('a6', 'g_davul', [[-.24, -.82, { no: 1, boy: 1.2, yon: .3 }], [.82, -.26, { no: 0, boy: 1, yon: -1 }]]), kp('a6', 'g_agac', [[.74, -.56, { no: 1, boy: .95, yon: 0 }]]), kp('a6', 'g_rozet', [[.02, .02, { boy: 2.4, yon: .6 }]]),
    kp('dev', 'g_rozet', [[0, 0, { boy: 5.2, yon: 0 }]]), kp('dev', 'g_agac', [[-.62, -.74, { no: 0, boy: 1.1, yon: 0 }], [.60, -.76, { no: 1, boy: 1.1, yon: 0 }], [-.92, -.26, { no: 1, boy: .9, yon: 0 }]]), kp('dev', 'g_puf', [[.93, -.22, { boy: .9, no: 1 }]]),
    /* 1: değirmenin altın tarlası · 2: kamp kilimleri · 5: bulut iskelesinin tahtaları */
    [0, 1, 2].reduce((L, j) => L.concat(Array.from({ length: 7 }, (_, i) => ['g_basak', ...icte('a1', .50 + i * .068 - j * .02, .34 + j * .15), { boy: .95 + (i * 7 % 3) * .08, yon: 0 }])), []),
    kp('a2', 'g_kilim', [[-.40, -.24, { no: 0, boy: 1.5, yon: 0 }], [.44, .34, { no: 1, boy: 1.25, yon: 0 }]]), kp('g1', 'g_kilim', [[.62, .52, { no: 1, boy: .7, yon: 0 }]]),
    Array.from({ length: 13 }, (_, i) => ['tahta', A.a5.x - 7.2 + i * .37, A.a5.z + .5, { yon: PI / 2 + (i * 37 % 7 - 3) * .012, sx: 2.9 + (i * 13 % 5) * .07, y: A.a5.y + .03 }]),
    DEG.map(d => ['g_golge', d[0], d[1] + .15, { boy: 1.5 * d[3] }]), TOT.map(d => ['g_golge', d[0], d[1], { boy: .75 * d[2] }]), FIR.map(f => ['g_golge', f.x, f.z, { boy: .7 }]), ES.reduce((L, e) => L.concat([['g_golge', e.a[0], e.a[1], { boy: .01 }]]), []));
  const YKN = ES.reduce((L, e) => L.concat([e.a, e.b, e.ai, e.bi]), []).concat(KP.reduce((L, k) => L.concat(k), [])); { const Y = YKN; for (let i = KOY.length; i--;) { const k = KOY[i]; if (!/agac|puf|davul|sepet|yuva|basak/.test(k[0])) continue; const g = k[0] === 'g_agac' ? 2.5 : k[0] === 'g_basak' ? 1.1 : 1.7; if (Y.some(p => hyp(p[0] - k[1], p[1] - k[2] + (k[0] === 'g_agac' ? .8 : 0)) < g)) { if (KAYIP.bayrak.gokolc) console.error('cakisan', k[0], k[1].toFixed(1), k[2].toFixed(1)); KOY.splice(i, 1); } } }
  if (window.ZEMIN) ZEMIN.tur('g_golge', { n: 1, golge: 1, golgeR: 1, kur(y, p, r) { y.ekle(ZEMIN.top(0), { id: 5, renk: '#8a7a90', cizgi: 0, M: ZEMIN.mat(0, -.3, 0, 0, 0, 0, .02) }); } });   // yalnız yere düşen gölge
  const ACIK = [].concat([[A.a4.x - 3.5, A.a4.z + 1.7, 2.1]], ES.reduce((L, e) => L.concat([[e.a[0], e.a[1], 1.5], [e.b[0], e.b[1], 1.5]]), []), DEG.map(d => [d[0], d[1], 1.9 * d[3]]), TOT.map(d => [d[0], d[1], .95]), FIR.map(f => [f.x, f.z, 1]), [[A.dev.x, A.dev.z, 5.6], [A.s.x, A.s.z, 1.5], [A.a1.x + 4.6, A.a1.z + 2.8, 1.9], [A.a2.x - 2.8, A.a2.z - 1.45, 1.6], [A.a2.x + 3.1, A.a2.z + 2, 1.4], [A.a5.x - 6, A.a5.z + .5, 1.8], [A.a5.x - 4, A.a5.z + .5, 1.7]], KP.reduce((L, k) => L.concat([[k[0][0], k[0][1], 1.6], [k[1][0], k[1][1], 1.6]], [.12, .25, .38, .5, .62, .75, .88].map(t => [k[0][0] + (k[1][0] - k[0][0]) * t, k[0][1] + (k[1][1] - k[0][1]) * t, 2.0])), []));
  const ISIK = [['a1', .3, -.3, 4, '#ffe08a', .35], ['a2', -.5, -.35, 5, '#ff9a5a', .55], ['a2', .5, -.4, 4.5, '#ffb45a', .45], ['a3', .3, -.4, 5.5, '#ff9ac0', .5], ['a3', -.6, .1, 4.5, '#ffb0d0', .4], ['g1', -.2, -.2, 4.5, '#c79aff', .55], ['a4', -.4, -.1, 5, '#8ad4ff', .4], ['a4', .5, .2, 4.5, '#ffe49a', .4], ['f', -.4, -.5, 4, '#ffb04a', .8], ['f', .5, -.4, 3.6, '#ff8a8a', .6], ['a5', -.4, 0, 5, '#ffd98a', .4], ['a5', .5, -.3, 4.5, '#8ad4ff', .45], ['a6', 0, -.2, 6, '#ffc04a', .55], ['dev', 0, 0, 5.4, '#a4dcff', .42], ['dev', -.7, -.5, 4.5, '#ffb48a', .45], ['dev', .7, -.5, 4.5, '#ffb48a', .45]].map(([a, x, z, rr, renk, guc]) => ({ x: icte(a, x, z)[0], z: icte(a, x, z)[1], r: rr, renk, guc, hale: 0 }));

  /* ---------- öbekler arası yol: DUNYA.yol bölüm boyunca esinti halkasına yönlendirir ---------- */
  function obek(x, z) { let e = 1e9, o = 0; for (const k in A) { const a = A[k], u = hyp((x - a.x) / a.rx, (z - a.z) / a.rz) * 1; const d = (u - 1) * Math.min(a.rx, a.rz); if (d < e) { e = d; o = a.ob; } } for (const [[ax, az], [bx, bz]] of KP) { const vx = bx - ax, vz = bz - az, t = kis(((x - ax) * vx + (z - az) * vz) / (vx * vx + vz * vz), 0, 1), d = hyp(x - ax - vx * t, z - az - vz * t) - 1.1; if (d < e) { e = d; o = obekK[KP.findIndex(k => k[0][0] === ax)]; } } return o; }
  const obekK = [1, 2, 4], yp = { x: 0, z: 0 };
  function gecis(o, h) { // o öbeğinden h öbeğine ilk halka (küçük çizgide geniş arama)
    if (o === h) return null; const ILK = {}, Q = [o]; ILK[o] = null; for (let i = 0; i < Q.length; i++) for (const e of ES) for (const [p, q, n] of [[A[e.p].ob, A[e.q].ob, e.a], [A[e.q].ob, A[e.p].ob, e.b]]) if (p === Q[i] && !(q in ILK)) { ILK[q] = Q[i] === o ? n : ILK[p]; Q.push(q); } return ILK[h] || null;
  }

  /* ---------- fırıldağın rüzgârı: 5×8 u akan çizgiler ---------- */
  function ruzgarAgi() {
    const g = new THREE.PlaneGeometry(5, 8, 1, 10).rotateX(-PI / 2).translate(0, 0, 4.4), P = [], I = [], T = []; for (let k = 0; k < 3; k++) { const b = P.length / 3, p = g.attributes.position; for (let i = 0; i < p.count; i++) { P.push(p.getX(i), .18 + k * .55, p.getZ(i)); T.push(p.getX(i) / 2.5, (p.getZ(i) - .4) / 8, k); } for (const i of g.index.array) I.push(i + b); }
    const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); G.setAttribute('tu', new THREE.Float32BufferAttribute(T, 3)); G.setIndex(I);
    const m = ZEMIN.malz({ u: { g: { value: 0 } }, transparent: true, depthWrite: false, side: THREE.DoubleSide, vertexShader: 'attribute vec3 tu; uniform float uT; varying vec3 vT; void main(){ vT=tu; vec3 p=position; p.y+=sin(tu.y*9.-uT*7.+tu.z*2.)*.14; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }',
      fragmentShader: `uniform float uT,g; uniform sampler2D uFir; varying vec3 vT; void main(){ float x=vT.x+sin(vT.y*7.-uT*3.+vT.z)*.06; float s=0.; float l=floor((x*.5+.5)*7.+vT.z*.33), f=fract((x*.5+.5)*7.+vT.z*.33)-.5; float h=fract(sin(l*12.9+vT.z*7.)*437.5); float u=fract(vT.y*.8-uT*(.5+1.6*g)*(.7+.6*h)+h); s=smoothstep(.0,.55,u)*smoothstep(1.,.86,u)*smoothstep(.16*u+.02,.0,abs(f)); float a=s*smoothstep(0.,.10,vT.y)*smoothstep(1.,.75,vT.y)*smoothstep(1.,.85,abs(vT.x))*g; gl_FragColor=vec4(mix(vec3(.75,.93,1.),vec3(1.),u),a*.85); ${ZEMIN.SON} }` });
    const a = new THREE.Mesh(G, m); a.renderOrder = 5; return a;
  }
  function firildakKur(b, f) {
    const G = GOKSUS.devFirildak(f.x, f.z, f.yon), R = ruzgarAgi(); G.add(R); b.grup.add(G); DUNYA.engel({ x: f.x, z: f.z, r: .5 });
    const v = { tur: 'firildak', takim: 'nesne', x: f.x, z: f.z, y: G.position.y, r: .75, boy: 2.4, yon: f.yon, can: 1e6, canMax: 1e6, agir: 1, hiz: 1.2, es: 0, guc: 0, carpismaz: true, G, R, ada: f.ada, uc: [] };
    v.vurul = o => { if (o && o.yoldas || v.es > 0) return v.es <= 0; v.es = 3.2; v.hiz = 30; v.guc = 1; if (window.SES) SES.cal('ruzgar', { guc: 1 }); if (window.KAMERA) KAMERA.it(4, .16); b.firSay = (b.firSay || 0) + 1; return true; }; if (window.SAVAS) SAVAS.ekle(v); return v;
  }
  const P = { x: 0, y: 0, z: 0 };
  function serit(v, x, z) { const dx = x - v.x, dz = z - v.z, s = sin(v.yon), c = cos(v.yon), on = dx * s + dz * c, yan = dx * c - dz * s; return on > .1 && on < 8.6 && Math.abs(yan) < 2.8; }
  function firildakAdim(b, v, dt) {
    const L = window.DUSMAN && DUSMAN.canli || []; v.hiz += (1.4 - v.hiz) * (1 - Math.exp(-1.5 * dt)); v.G.pervane.rotation.z -= v.hiz * dt; if (v.es > 0) v.es -= dt; v.guc = Math.max(0, v.guc - dt * .8);
    const savas = b.evre === 'savas' && b.alan === v.ada; v.R.material.uniforms.g.value += ((v.guc > 0 ? 1.0 : savas ? .30 : .12) - v.R.material.uniforms.g.value) * (1 - Math.exp(-9 * dt));
    if (v.guc > .25) for (let i = 0; i < L.length; i++) { const d = L[i]; if (d.durum === 'yenildi' || d._uc || !serit(v, d.x, d.z)) continue; ucur(b, d, v); }
    if (v.guc > .25 && window.SAVAS && SAVAS.mermiler) for (const m of SAVAS.mermiler) if (m.takim === 'dusman' && m.yonDegistir && serit(v, m.x, m.z)) m.yonDegistir(v.yon, 12, 'dost');
  }
  /* düşman adadan uçar, bulutların üstünde döner, paraşütle sersem iner (5 sn) */
  function ucur(b, d, v) {
    let u = b.uclar.find(q => !q.d); if (!u) { u = { p: GOKSUS.parasut(), d: null }; b.grup.add(u.p); b.uclar.push(u); } if (d.seckin) { if (d.sersemlet) d.sersemlet(2.4); d.ix = sin(v.yon) * 9; d.iz = cos(v.yon) * 9; return; }
    u.d = d; d._uc = u; u.t = 0; u.x0 = d.x; u.z0 = d.z; u.y0 = d.grup.position.y; const a = A[v.ada], s = sin(v.yon), c = cos(v.yon); u.ux = d.x + s * 9; u.uz = d.z + c * 9 - 1.5; const y = DUNYA.yakinBos(a.x + (b.rnd() - .5) * a.rx, a.z + (b.rnd() - .4) * a.rz * .8, 1) || d; u.x1 = y.x; u.z1 = y.z; if (d.sersemlet) d.sersemlet(5.4); d.can = Math.max(1, d.can - 10); P.x = d.x; P.y = u.y0 + .5; P.z = d.z; if (window.EFEKT && EFEKT.buyu) EFEKT.buyu('ruzgar', P, { boy: .9 });
  }
  function ucAdim(b, dt) {
    for (const u of b.uclar) {
      const d = u.d; if (!d) { u.p.visible = false; continue; } u.t += dt; const t = u.t, D = 5; if (t >= D || d.durum === 'yenildi') { u.d = null; d._uc = null; u.p.visible = false; d.grup.rotation.z = 0; d.dokunulmaz = false; if (d.durum !== 'yenildi') { d.x = u.x1; d.z = u.z1; if (d.sersemlet) d.sersemlet(1.6); P.x = d.x; P.y = d.y; P.z = d.z; if (window.EFEKT) EFEKT.toz(P, { n: 8 }); if (window.SES) SES.cal('dusus', { guc: .4 }); } continue; }
      const q = Math.min(1, t / 1.1), i = kis((t - 1.5) / 3.5, 0, 1), y1 = DUNYA.y(u.x1, u.z1); let x, y, z; if (t < 1.5) { x = u.x0 + (u.ux - u.x0) * q; z = u.z0 + (u.uz - u.z0) * q; y = u.y0 + 4.2 * sin(q * PI * .62); } else { const e = i * i * (3 - 2 * i), y0 = u.y0 + 4.2 * sin(PI * .62); x = u.ux + (u.x1 - u.ux) * e + sin(t * 2.4) * .35 * (1 - i); z = u.uz + (u.z1 - u.uz) * e; y = y0 + (y1 - y0) * i; }
      d.dokunulmaz = true; d.x = t < 1.5 ? u.x0 : u.x1; d.z = t < 1.5 ? u.z0 : u.z1; d.vx = d.vz = d.ix = d.iz = 0; const g = d.grup; g.position.set(x, y, z); g.rotation.z = t < 1.5 ? t * 9 : sin(t * 2.4) * .22; u.p.visible = t > 1.3; const s = Math.min(1, (t - 1.3) * 4); u.p.position.set(x, y + (d.boy || 1.2) + 1.0, z); u.p.rotation.z = sin(t * 2.4) * .2; u.p.scale.setScalar(Math.max(.01, s)); if (window.EFEKT && EFEKT.golge) EFEKT.golge('d' + d.id, u.x1, u.z1, t > 1.5 ? .3 + .4 * i : .01);
    }
  }

  /* ---------- dersler: söz ve gösteren el AYNI anda ---------- */
  function ders(b, ad, soz, f) { if (b.ders[ad]) return; b.ders[ad] = 1; if (soz) { if (window.ANLATICI && ANLATICI.dikkat && !b.atla) ANLATICI.dikkat(soz); else b.soyle(soz); } const e = f && f(); if (e) b.eller.push(Object.assign({ t: 0, sn: 5 }, e)); }
  function dusmanaEl(b, tur, ad, soz) { if (window.DERS) return; const L = window.DUSMAN && DUSMAN.canli || []; for (const d of L) if (d.tur === tur && d.durum !== 'dogus') { ders(b, ad, soz, () => ({ el: window.ISARET && ISARET.el ? ISARET.el(d.x, d.z, { tur: 'vur', sure: 4.5 }) : null, izle: d, sn: 4.5 })); return; } }

  const yari = (a, x, z) => { const q = icte(a, x, z); return { x: q[0], z: q[1] }; };
  const tanim = {
    sira: 4, yoldas: 'kartal', dev: 'ucurtma', muzik: 'gok', hava: null,
    isit(b) { if (!b.uclar.length) { const p = GOKSUS.parasut(); p.visible = false; b.grup.add(p); b.uclar.push({ p, d: null }); } return [b.uclar[0].p]; },   // perde altında ısınır
    renk: { perde: '#3f8fcb', gok: '#8fc8ee', sis: '#e6d6e6', sisYakin: 30, sisUzak: 62, isik: '#fff4dc', golge: '#5a4a8c' },
    harita: { temaEk: { yerEk: YERYUZU }, tema: 'gok', tohum: 12, sinir: [-25, -112, 37, 6], alanlar: Object.keys(A).map(k => ({ ad: k, ton: { a1: '#a08650', a2: '#78948a', a3: '#a87c8c', a4: '#64909c', f: '#ac8858', a5: '#8c80a8', a6: '#b07e4c', g1: '#7690a8', dev: '#9c8c58' }[k] /* her adanın kendi havası */, tur: 'elips', x: A[k].x, z: A[k].z, rx: A[k].rx, rz: A[k].rz, y: A[k].y, dalga: k === 'dev' ? .25 : .42 })),
      yollar: YOL.map(n => ({ nok: n, en: 2.1, dalga: .2 })), kopru: KP.map(([a, b]) => { const [x, z] = [b[0] - a[0], b[1] - a[1]], l = hyp(x, z); return { nok: [[a[0] - x / l * .5, a[1] - z / l * .5], [b[0] + x / l * .5, b[1] + z / l * .5]], en: 2.0, kavis: -.25 }; }), koy: KOY, acik: ACIK, isiklar: ISIK },
    basla: { x: -2.8, z: 1.9, yon: 2.4 }, devAlani: { x: A.dev.x, z: A.dev.z, r: 7 },
    alanlar: [
      { ad: 'a0', x: .9, z: -.7, r: 4, dalga: [[['koyun', 1]]] },
      { ad: 'a1', x: A.a1.x, z: A.a1.z, r: 4.2, dalga: [[['ucurtmacik', 2]], [['koyun', 1], ['ucurtmacik', 2]], [['koyun', 2], ['ucurtmacik', 1]]] },
      { ad: 'a2', x: A.a2.x, z: A.a2.z, r: 4.6, dalga: [[['davulcu', 1], ['koyun', 1]], [['davulcu', 1], ['ucurtmacik', 2]], [['davulcu', 1], ['koyun', 2]]] },
      { ad: 'a3', x: A.a3.x, z: A.a3.z, r: 4.8, dalga: [[['koyun', 2], ['ucurtmacik', 1]], [['davulcu', 1], ['ucurtmacik', 2]], [['koyun', 2], ['davulcu', 1], ['ucurtmacik', 1]]] },
      { ad: 'a4', x: A.a4.x, z: A.a4.z, r: 5, dalga: [[['koyun', 3]], [['ucurtmacik', 3], ['davulcu', 1]], [['*davulcu', 1], ['koyun', 1], ['ucurtmacik', 1]]] },
      { ad: 'f', x: A.f.x, z: A.f.z, r: 3, dinlen: true, dalga: [] },
      { ad: 'a5', x: A.a5.x, z: A.a5.z, r: 5, dalga: [[['koyun', 2], ['ucurtmacik', 2]], [['davulcu', 1], ['koyun', 2], ['ucurtmacik', 1]], [['davulcu', 1], ['ucurtmacik', 3]]] },
      { ad: 'a6', x: A.a6.x, z: A.a6.z, r: 4.8, dalga: [[['ucurtmacik', 2], ['davulcu', 1]], [['koyun', 2], ['ucurtmacik', 1]], [['davulcu', 1]]], seckin: 'koyun' }, { ad: 'pusu', x: 15.6, z: -86, r: 2, dalga: [[['ucurtmacik', 1]]] }],
    sandiklar: [Object.assign(yari('a1', -.40, -.62), { tur: 'tahta', icerik: null }), Object.assign(yari('a3', .30, -.60), { tur: 'gumus', icerik: 'mizrak' }), Object.assign(yari('g1', .10, .02), { tur: 'gizli', icerik: 'kartalp' }), Object.assign(yari('a5', .40, -.60), { tur: 'gumus', icerik: 'simsek' }), Object.assign(yari('a6', .30, -.62), { tur: 'altin', icerik: null }), { x: 14.6, z: -83, tur: 'tahta' }],
    comlekler: [['s', .30, .62], ['s', .46, .50], ['a1', .20, .74], ['a1', .06, .80], ['a1', -.70, .40], ['a2', .14, .80], ['a2', -.64, .52], ['a2', -.50, .66], ['a3', .52, .60], ['a3', .66, .46], ['g1', -.62, .28], ['g1', .62, .22], ['a4', -.30, .74], ['a4', -.44, .66], ['a4', .24, .80], ['f', -.40, .62], ['a5', .20, .80], ['a5', .06, .74], ['a5', .60, .60], ['a6', -.56, .56], ['a6', .60, .52]].map(([a, x, z]) => icte(a, x, z)).filter(q => { const k = YKN.some(p => hyp(p[0] - q[0], p[1] - q[1]) < 1.35); if (k && KAYIP.bayrak.gokolc) console.error('cakisan comlek', q); return !k; }).concat([[-8.1, -69.9], [-8.6, -70.7], [-7.2, -70.4]]),
    fenerler: [icte('f', -.02, -.42)],

    async kur(b) { const T0 = performance.now();
      Object.assign(b, { ders: {}, eller: [], uclar: [], firil: [], firSay: 0, ucusSay: 0, kamT: 0, ucusT: 0 });
      const g = b.grup, C = GOKSUS.yeni(7), r = C.r; if (DUNYA.W && DUNYA.W.deniz) DUNYA.W.deniz.visible = false; b.deniz = GOKSUS.bulutDeniz(); g.add(b.deniz);
      DEG.forEach((d, i) => C.degirmen(d[0], d[1], { renk: d[2], boy: d[3], hiz: i & 1 ? .6 : -.7, yon: [-.12, .15, -.15, .12][i] })); await MV.nefes(0);
      TOT.forEach(t => C.totem(t[0], t[1], { boy: t[2], yon: t[3] })); await MV.nefes();
      const D = (a, x, z, h, o) => { const q = icte(a, x, z); return C.direk(q[0], q[1], h, o); }, BY = (a, x, z, h, renk, o) => { const q = icte(a, x, z); C.bayrak(q[0], q[1], h, renk, o); }, IP = (p, q, o) => C.flamaIp(p, q, o), BH = (a, x, z, n, R) => { const q = icte(a, x, z); C.firildakBahce(q[0], q[1], n, R); }, TU = (a, x, z, h, o) => { const q = icte(a, x, z); C.tulum(q[0], q[1], h, o); };
      /* başlangıç adası: direkler arası flamalar, fırıldak bahçesi */
      { const p = D('s', -.36, -.93, 2.9, { renk: 0 }), q = D('s', .44, -.86, 3.1, { renk: 1 }), t = D('s', -.96, -.12, 2.3, { renk: 2 }); IP(p, q, { sark: .75 }); IP(t, p, { sark: .7, renk: 2 }); C.kagitFener(K(p, q, .5)[0], K(p, q, .5)[1] - .75, p[2] * .5 + q[2] * .5, '#ff8a5c'); BH('s', .80, .34, 5, .8); BH('s', -.72, .66, 4, .7); }
      /* 1: değirmen ve yün */
      { const p = D('a1', -.36, -.92, 2.8, { renk: 1 }), q = D('a1', -.92, -.38, 2.4), M = [DEG[0][0], A.a1.y + 3.1, DEG[0][1] + .4]; IP(q, p, { sark: .8 }); IP(p, M, { sark: .6, renk: 2 }); BH('a1', -.94, -.02, 5, .7); BY('a1', .98, -.18, 2.6, 2, { boy: 1.5 }); BH('a1', -.40, .84, 3, .6); }
      await MV.nefes(0);
      /* 2: davulcu kampı */
      { const p = D('a2', -.94, -.30, 2.5), q = D('a2', -.44, -.88, 3.0, { renk: 1 }), s = D('a2', .14, -.96, 3.1), t = D('a2', .66, -.76, 2.7, { renk: 2 }); IP(p, q, { sark: .9 }); IP(q, s, { sark: .8, renk: 1 }); IP(s, t, { sark: .8, renk: 3 }); [[q, s], [s, t], [p, q]].forEach(([a, c], i) => { const m = K(a, c, .5); C.kagitFener(m[0], m[1] - .85, m[2], ['#ff8a5c', '#ffc84a', '#6cc8f0'][i]); }); BY('a2', .94, -.16, 2.7, 0, { kat: 2 }); BH('a2', -.90, .44, 4, .6); }
      /* 3: çiçekli bahçe */
      { const p = D('a3', .92, -.12, 2.4), q = D('a3', .80, -.62, 2.8, { renk: 1 }); IP(p, q, { sark: .7 }); BY('a3', -.12, -.96, 3.2, 1, { boy: 1.9 }); BH('a3', -.86, .18, 5, .8); TU('a3', .36, -.90, 2.9); BH('a3', .56, .78, 3, .6); }
      { const e = icte('g1', -.86, .1); C.bayrak(e[0], e[1], 2.4, 5, { boy: 1.4 }); BH('g1', .72, -.22, 5, .7); C.balon(A.g1.x + 5.4, 1.6, A.g1.z - 4.2, { boy: 1.15 }); }
      await MV.nefes(0);
      /* 4: fırıldak tepesi */
      TU('a4', -.72, -.66, 3.1); TU('a4', .90, .02, 2.6); BH('a4', -.16, -.84, 6, .9); { const p = D('a4', -.90, -.36, 2.6), q = D('a4', -.56, -.80, 2.9, { renk: 2 }), M = [DEG[2][0], A.a4.y + 3.1, DEG[2][1] + .4], s = D('a4', .20, -.97, 3); IP(p, q, { sark: .6 }); IP(s, M, { sark: .5, renk: 1 }); }
      /* fener adası: kâğıt fenerler */
      { const p = D('f', -.90, -.34, 2.6, { renk: 1 }), q = D('f', -.16, -.95, 3.0), s = D('f', .97, -.02, 2.7, { renk: 2 }), R = ['#ff8a5c', '#ffc84a', '#6cc8f0', '#f49ac0']; [[p, q], [q, s]].forEach(([a, c], j) => { IP(a, c, { sark: .5, n: 5, renk: j, w: .26, h: .3 }); for (let i = 0; i < 3; i++) { const t = (i + 1) / 4, m = K(a, c, t); C.kagitFener(m[0], m[1] - 2 * t * (1 - t), m[2], R[(i + j * 2) % 4], .95); } }); BH('f', .84, .24, 4, .6); }
      /* 5: bulut iskelesi */
      { const p = D('a5', .94, -.36, 2.6), q = D('a5', .50, -.90, 3.0, { renk: 1 }), M = [DEG[3][0], A.a5.y + 3.0, DEG[3][1] + .4], s = D('a5', -.16, -.98, 2.9); IP(q, p, { sark: .7 }); IP(M, s, { sark: .6, renk: 2 }); IP(s, q, { sark: .9, renk: 4 }); BY('a5', -.96, -.14, 2.7, 1, { kat: 2 }); BH('a5', -.90, .34, 5, .7); BH('a5', .80, .50, 3, .5); }
      /* 6: kartal kapısı */
      { const p = [TOT[1][0], A.a6.y + 3.0, TOT[1][1]], q = [TOT[2][0], A.a6.y + 3.0, TOT[2][1]]; IP(p, q, { sark: .9 }); BY('a6', -.97, .16, 2.8, 0, { kat: 2, boy: 1.5 }); BY('a6', .95, .06, 2.6, 2, { kat: 2, boy: 1.4 }); BH('a6', -.78, .52, 4, .6); }
      await MV.nefes(0);
      /* dev sahnesi: rüzgâr tepesi */
      { const N = [[-.99, .10], [-.80, -.56], [-.30, -.95], [.30, -.95], [.80, -.56], [.99, .10]].map(([x, z], i) => D('dev', x, z, 3 + (i % 5 && 1) * .5, { renk: i })); for (let i = 0; i < 5; i++) IP(N[i], N[i + 1], { sark: .9, renk: i, w: .46, h: .62 }); BH('dev', -.86, .46, 5, .7); BH('dev', .88, .42, 5, .7); const y = ES[5], [ux, uz] = yone(A.a6, A.dev), e = adaKenar(A.dev, -.55, .83, .8); C.totem(e[0] - .6, e[1] - .4, { boy: .7, yon: .5 });
        C.degirmen(A.dev.x - 12.5, A.dev.z - 10, { y: 0, renk: 1, boy: 1.3, kati: 0, hiz: .5 }); C.degirmen(A.dev.x + 13, A.dev.z - 9, { renk: 0, boy: 1.2, kati: 0, hiz: -.5 }); C.balon(A.dev.x - 13, 1.5, A.dev.z + 1, { boy: 1.3, renk: [GOKSUS.FL[2], '#fff1d6'] }); C.balon(A.dev.x + 13.5, 2.2, A.dev.z + 3, { boy: 1.1 }); }
      KP.forEach(k => C.kopruIp(k[0], k[1], 2.0, -.25)); await MV.nefes(0);
      /* adalar arasındaki gök: gemi, balon, uçurtma, uzak adalar, yüzen taşlar, bulutlar */
      C.gemi(3.4, -3.6, -9.8, { boy: 1.05, yon: .25, renk: 0 }); C.gemi(-14, -1.2, -72.5, { boy: 1.2, yon: -.2, renk: 2 }); C.gemi(27, -1.4, -50, { boy: 1.15, yon: .4, renk: 1 }); C.gemi(-16, -2.4, -39, { boy: 1.2, yon: -.3, renk: 3 });
      [[-12.5, -3.4, -8, 1.25, 0], [24.5, -2.6, -22, 1.2, 1], [-15, -1.6, -50, 1.1, 0], [12, -.6, -62, 1.25, 1], [29, .4, -88, 1.3, 0], [7, -3, 9.5, 1, 1]].forEach(q => C.balon(q[0], q[1], q[2], { boy: q[3], renk: q[4] ? [GOKSUS.FL[2], '#fff1d6', GOKSUS.FL[3], '#fff1d6'] : null }));
      [[6.8, 1.2, -5.8, 0, .9], [19.5, 2.2, -21.5, 1, 1], [4.8, 3.2, -31.6, 2, 1], [-11, 3, -34, 3, 1.1], [24.6, 4.0, -40, 0, 1], [8.2, 4.4, -45.5, 1, .9], [-12.4, 4.6, -55, 2, .9], [8.4, 5.2, -79, 3, 1], [11, 6.4, -92.5, 0, 1.1], [-9, 1.8, -13, 1, 1], [-14.6, 5.4, -84, 0, 1.1], [27, 5.8, -76, 2, 1]].forEach(q => C.ucurtma(q[0], q[1], q[2], { renk: q[3], boy: q[4], yat: .2 + r() * .3 })); await MV.nefes(0);
      const s = tanim.harita.sinir; let n = 0; for (let z = s[1] - 9; z < s[3] + 9; z += 7) for (let x = s[0] - 9; x < s[2] + 9; x += 8) { const px = x + r() * 5, pz = z + r() * 4, m = DUNYA.mesafe(px, pz); n++; if (m < -4.6 && r() < .5) C.uzakAda(px, -5.6 - r() * 2.4, pz, .8 + r() * .8, { ev: r() < .4 }); else if (m < -3.0 && m > -5.5 && r() < .6) C.tasParca(px, DUNYA_yakinY(px, pz) - .4 - r() * 1.6, pz, .7 + r() * .7); if (!(n % 24)) await MV.nefes(); }
      /* bulut etekleri: her adanın dibini saran öbekler */
      for (const k in A) { const a = A[k], L = Math.round((a.rx + a.rz) * 1.05); for (let i = 0; i < L; i++) { const q = i / L * 2 * PI + r() * .3, R = 2.4 + r() * 1.3, x = a.x + cos(q) * (a.rx + R), z = a.z + sin(q) * (a.rz + R); if (DUNYA.mesafe(x, z) > -1.8) continue; C.bulut(x, -4.1 - r() * .7 + (sin(q) > 0 ? .3 : 0), z, 1.0 + r() * .7); } await MV.nefes(); }
      for (let i = 0; i < (MV.pc ? 46 : 28); i++) { const x = s[0] - 8 + r() * (s[2] - s[0] + 16), z = s[1] - 8 + r() * (s[3] - s[1] + 16); if (DUNYA.mesafe(x, z) < -4) C.bulut(x, -6.5 - r() * 2.5, z, 1.3 + r() * 1.3, { gez: 1.6 }); }
      await MV.nefes(0); C.bitir(g); b.susUcgen = C.ucgen; b.kurSn = performance.now() - T0; await MV.nefes(0);
      /* esinti halkaları */
      b.es = []; ES.forEach(e => { b.es.push({ e, x: e.a[0], z: e.a[1], hx: e.bi[0], hz: e.bi[1], acik: 0, k: e.k, ileri: true }, { e, x: e.b[0], z: e.b[1], hx: e.ai[0], hz: e.ai[1], acik: 0, k: e.k, ileri: false }); }); b.es.forEach(e => { e.y = DUNYA.y(e.x, e.z); }); b.esAg = GOKSUS.esinti(b.es); g.add(b.esAg);
      if (window.SAVAS || true) FIR.forEach(f => b.firil.push(firildakKur(b, f)));
      /* yol bulma esintiyi bilir */
      if (!DUNYA._gokYol) { const eski = DUNYA._gokYol = DUNYA.yol; DUNYA.yol = function (x, z, tx, tz) { if (typeof x !== 'number') return eski.apply(DUNYA, arguments); const p = gecis(obek(x, z), obek(tx, tz)); if (!p) return eski.call(DUNYA, x, z, tx, tz); if (hyp(p[0] - x, p[1] - z) < .8) { yp.x = p[0]; yp.z = p[1]; return yp; } return eski.call(DUNYA, x, z, p[0], p[1]); }; }
    },
    basla_f(b) { b.soyle('gok_gir'); },
    alanBasla(b, ad) { b.alanT = 0; },
    alanBitti(b, ad) { if (ad === 'a3') { b.gizliT = 1.2; } },
    guncelle(b, dt) {
      const O = OYUNCU, al = b.alanlar; b.alanT = (b.alanT || 0) + dt;
      if (b.deniz) { b.deniz.position.x = KAMERA.merkez.x; b.deniz.position.z = KAMERA.merkez.z - 6; }
      /* halkalar */
      let yaz = false, yakin = null, yu = 1e9; for (const e of b.es) { const bitti = al.some(a => a.ad === e.k && a.bitti), h = bitti && b.evre !== 'savas' && b.evre !== 'dev' ? 1 : 0; if (Math.abs(h - e.acik) > .003) { e.acik += (h - e.acik) * (1 - Math.exp(-4 * dt)); yaz = true; } const u = hyp(O.x - e.x, O.z - e.z); if (u > 1.5) { e.kilit = false; e.dur = 0; } else if (e.acik < .6) e.kilit = true; else if (u < .95) e.dur = (e.dur || 0) + dt; if (u < yu) { yu = u; yakin = e; } } if (yaz) b.esAg.yaz();
      if (yakin && yu < .95 && yakin.acik > .6 && !yakin.kilit && (yakin.ileri || yakin.dur > .7) && O.durum === 'serbest' && !b.ucusT) { const e = yakin, l = hyp(e.hx - e.x, e.hz - e.z), sn = kis(l / 7.6, 1.1, 2.0); b.ucusT = sn; b.ucusSay++; O.yon = Math.atan2(e.hx - e.x, e.hz - e.z); O.tasi({ x: e.hx, z: e.hz, yay: 1.9, sn }); if (window.KAMERA) { KAMERA.cerceve({ x: e.hx, z: e.hz, y: DUNYA.y(e.hx, e.hz), boy: 9.8, sure: sn }); b.kamT = 1; b.kamDev = hyp(e.hx - A.dev.x, e.hz - A.dev.z) < 7; } if (window.SES) SES.cal('ruzgar', { guc: .9, hiz: 1.15 }); P.x = e.x; P.y = e.y + .4; P.z = e.z; if (window.EFEKT && EFEKT.buyu) EFEKT.buyu('ruzgar', P, { boy: 1.2 }); }
      if (b.kamT && (!b.ucusT || O.durum !== 'tasin' || b.kamDev && hyp(O.x - A.dev.x, O.z - A.dev.z) < 7)) { b.kamT = 0; KAMERA.cerceve(null); }
      if (b.ucusT) { b.ucusT = Math.max(0, b.ucusT - dt); P.x = O.x; P.y = O.y + .7; P.z = O.z; if (window.EFEKT && EFEKT.iz) EFEKT.iz('gokucus', P, { renk: '#ffffff', boy: .22, sure: .5 }); if (!b.ucusT && window.EFEKT && EFEKT.izBitir) EFEKT.izBitir('gokucus'); }
      for (const v of b.firil) firildakAdim(b, v, dt); ucAdim(b, dt);
      /* dersler */
      if (b.alanT > 1 && b.evre === 'savas') { if (b.alan === 'a0') dusmanaEl(b, 'koyun', 'koyun', 'koyun_ders'); if (b.alan === 'a1') dusmanaEl(b, 'ucurtmacik', 'ucurtmacik', 'ucurtmacik_ders'); if (b.alan === 'a2') dusmanaEl(b, 'davulcu', 'davulcu', 'davulcu_ders'); if (b.alan === 'a4' && b.alanT > 1.6) { const v = b.firil[0]; if (window.DERS) { if (!b.firSay) window.DERS.ver({ ad: 'firildak', soz: 'firildak_ders', yer: () => v, halka: 1.35, bekle: true, sn: 16, ok: () => b.firSay > 0 }); } else ders(b, 'firildak', 'firildak_ders', () => ({ el: window.ISARET && ISARET.el ? ISARET.el(v.x, v.z, { tur: 'vur', sure: 7 }) : null, sn: 7, ok: () => b.firSay > 0, isr: window.ISARET ? ISARET.goster({ tur: 'halka', x: v.x, z: v.z, r: 1.35, en: .2, anlam: 'git' }) : null })); } }
      if (b.evre === 'gez' && al[0].bitti && !b.ucusSay && b.alanT > .5) { const e = b.es[0]; if (!b.bekE) b.bekE = .5; else if ((b.bekE -= dt) < .05) if (window.DERS) window.DERS.ver({ ad: 'esinti', soz: 'esinti_ders', tur: 'yuru', halka: 1.6, hak: 4, sn: 40, yer: () => O, hedef: () => e, ok: () => b.ucusSay > 0, iptal: () => b.evre !== 'gez' }); else ders(b, 'esinti', 'esinti_ders', () => ({ el: window.ISARET && ISARET.el ? ISARET.el(e.e.ai[0], e.e.ai[1], { tur: 'yuru', hedef: { x: e.x, z: e.z }, sure: 12 }) : null, sn: 12, ok: () => b.ucusSay > 0, isr: window.ISARET ? ISARET.goster({ tur: 'halka', x: e.x, z: e.z, r: 1.6, en: .2, anlam: 'git' }) : null })); }
      if (b.gizliT > 0 && (b.gizliT -= dt) <= 0 && window.YOLDAS && YOLDAS.emir) { const e = b.es[4]; try { YOLDAS.emir('goster', { x: e.x, z: e.z }); } catch (q) { } }
      for (let i = b.eller.length; i--;) { const e = b.eller[i]; e.t += dt; if (e.izle && e.el) { e.el.x = e.izle.x; e.el.z = e.izle.z; } if (e.t > e.sn || e.ok && e.ok() || e.izle && e.izle.can <= 0) { if (e.el && e.el.bitir) e.el.bitir(); if (e.isr && e.isr.bitir) e.isr.bitir(); b.eller.splice(i, 1); } }
    },
    bosalt(b) { if (b.kamT && window.KAMERA) KAMERA.cerceve(null); if (DUNYA._gokYol) { DUNYA.yol = DUNYA._gokYol; DUNYA._gokYol = null; } (b.firil || []).forEach(v => window.SAVAS && SAVAS.cikar(v)); (b.eller || []).forEach(e => { if (e.el && e.el.bitir) e.el.bitir(); if (e.isr && e.isr.bitir) e.isr.bitir(); }); },
    bilgi(b) { return { ucus: b.ucusSay, firildak: b.firSay, sus: Math.round(b.susUcgen || 0), kurSn: Math.round(b.kurSn), dersler: Object.keys(b.ders || {}) }; }
  };
  function K(p, q, t) { return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t]; }
  function DUNYA_yakinY(x, z) { let e = 1e9, y = 0; for (const k in A) { const a = A[k], d = hyp(x - a.x, z - a.z) - a.rx; if (d < e) { e = d; y = a.y; } } return y; }
  BOLUM.tanim('gok', tanim);
})();
