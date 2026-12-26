/* KUKLA: kemikli, yüzlü, canlı yaratık (tek deri ağı + tek çizgi = 2 çizim). Anlatım ve örnekler: K/HAZIR_dekor.md. Sahibi: dekor. */
(function () {
  'use strict';
  const V = (x, y, z) => new THREE.Vector3(x, y, z), kis = MV.kis, yak = MV.yak, C = r => new THREE.Color(r), CANLI = new Set(), ONBELLEK = {};
  const YUZ = `
    if(id>11.5&&id<12.5){ int gi=int(vU.y+.5); vec3 gd=p-uG[gi]; float sd=uG[gi].x>.001?1.:uG[gi].x<-.001?-1.:0.; vec2 q=vec2(dot(gd,uGx[gi]),dot(gd,uGy[gi]))/uGr[gi];
      vec2 bk=uBak*vec2(.30,.24); bk.x-=sd*.07; float ir=uIr*(1.-.36*uSas), e=length((q-bk)*vec2(1.06,1.)), ie=e/ir; vec2 iq=(q-bk)/ir;
      c=mix(R(206,214,240),vec3(1.),smoothstep(-1.,.1,q.y+q.x*-.2)); duz=.80; isl=0.;
      vec3 ic=mix(uIris*.42,min(uIris*1.5+.10,1.),smoothstep(.55,-.85,iq.y)); ic=mix(ic,min(uIris*2.+.25,1.),smoothstep(.34,.0,length(iq-vec2(.12,-.62)))*.75); ic=mix(ic,uIris*.18,smoothstep(.80,.97,ie));
      c=mix(c,ic,1.-ks(1.,ie)); float gb=mix(.56,.40,uSas); 
            float be=length(iq*vec2(mix(1.,2.1,uDik),mix(1.,.80,uDik))); c=mix(c,vec3(.018,.008,.045),1.-ks(gb,be));
      float Kz=uKas<0.?-uKas:0., Uz=uKas>0.?uKas:0., ka=clamp(max(uKirp,uKap),0.,1.);
      float us=mix(1.18-uKap*1.05,-.32,clamp(uKirp,0.,1.))+(Kz*.62*(q.x*sd)-Kz*.42-Uz*.34*(q.x*sd))*(1.-uKirp)-.20*q.x*q.x, al=mix(-1.25+uGul*.22,-.36,clamp(uKirp,0.,1.))+.16*q.x*q.x;
      c*=mix(vec3(.60,.54,.74),vec3(1.),smoothstep(-.02,.42,us-q.y));                                              // üst kapağın gölgesi: göz çukurda durur
      c=mix(c,vec3(1.),(1.-ks(.31*ir,length(q-bk-vec2(-.30,.40)*ir)))); c=mix(c,vec3(1.),(1.-ks(.13*ir,length(q-bk-vec2(.34,-.34)*ir)))*.9); // ıslak parıltılar
      if(uSer>.01){ float ra=length(q), an=atan(q.y,q.x); float sp=abs(fract(ra*2.3-an/6.2832-uSt*.9)-.5); vec3 sc=mix(R(70,36,110),vec3(1.),ks(.17,sp)); c=mix(c,sc,step(.5,uSer)); }
      vec3 tk=uTen*mix(vec3(.80,.74,.84),vec3(1.06),smoothstep(-.4,1.,q.y)); float ka1=ks(0.,q.y-us), ka2=ks(0.,al-q.y); c=mix(c,tk,max(ka1,ka2)); duz=mix(duz,.25,max(ka1,ka2));
      float cz=min(abs(q.y-us),1.); c=mix(c,vec3(.035,.012,.06),(1.-ks(mix(.075,.10,ka),cz))*step(us,1.1)); c=mix(c,uTen*.42,(1.-ks(.04,abs(al-q.y)))*step(-1.1,al)*(1.-uKirp));
      if(uMut>.01){ float yy=q.y+.18-.62*(1.-q.x*q.x*1.35); vec3 m=mix(tk,vec3(.035,.012,.06),(1.-ks(.115,abs(yy)))*step(abs(q.x),.80)); c=mix(c,m,step(.5,uMut)); duz=mix(duz,.2,step(.5,uMut)); }
    } else {
      float ys=dot(normalize(vNo),uAz);
      if(uAr>0.&&ys>.05){ vec3 d=p-uA; if(length(d)<uAr*1.9){ vec2 q=vec2(dot(d,uAx),dot(d,uAy))/uAr; float dr=1.-.42*uSas, O=max(uAgz,uSas*.62); q.x/=dr; float x2=q.x*q.x, ic=step(abs(q.x),1.);
        float yb=uGul*(.46*x2-.20)-(1.-abs(uGul))*.05*cos(q.x*6.)*.6, yu=yb+O*(.16+.30*uSas)*(1.-x2), yl=yb-O*(.95-.25*uSas)*sqrt(max(1.-x2,0.));
        float ac=ks(0.,min(yu-q.y,q.y-yl))*ic*step(.04,O); vec3 m=mix(R(120,26,56),R(58,10,40),smoothstep(-.7,.1,q.y-yb)); float dl=length(vec2(q.x*.95,(q.y-yl-.02)*1.5)); m=mix(m,R(250,120,132),1.-ks(.52*min(1.,O*1.6),dl)); m=mix(m,R(255,164,168),(1.-ks(.20,length(vec2(q.x+.12,(q.y-yl-.16)*1.8))))*.8*step(.3,O));
        if(uDis>.5&&uDis<1.5) m=mix(m,vec3(1.,.985,.94),ks(0.,q.y-(yu-.20*(1.-x2*.7)))); 
        if(uDis>1.5){ float dx=abs(abs(q.x)-.46); m=mix(m,vec3(1.,.985,.94),ks(0.,q.y-(yu-.40+dx*2.6))*step(dx,.17)); }
        c=mix(c,m,ac); duz=max(duz,ac*.7); float kn=.062*(1.25-.6*x2); float ln=min(abs(q.y-yu),mix(9.,abs(q.y-yl),step(.04,O))); c=mix(c,vec3(.045,.012,.06),(1.-ks(kn,ln))*ic);
        if(uDis>1.5&&O<.2){ float dx=abs(abs(q.x)-.50), dy=yb-q.y; float t=ks(0.,.30-dx*2.2-dy)*step(0.,dy)*step(dx,.2); c=mix(c,vec3(1.,.985,.94),t*ic); c=mix(c,vec3(.045,.012,.06),(1.-ks(.035,abs(.30-dx*2.2-dy)))*step(0.,dy)*step(dx,.17)*ic); }
        vec2 kq=vec2(abs(q.x)-1.02,q.y-(uGul*.26)); c=mix(c,c*vec3(.62,.44,.52),(1.-smoothstep(.02,.17,length(kq)))*.8); } }
      if(uYr>0.&&ys>-.2){ vec3 d=vec3(abs(p.x)-uY.x,p.y-uY.y,p.z-uY.z); float e=length(d)/uYr; c=mix(c,uYc,(1.-smoothstep(.45,1.05,e))*.62); }
    }
    c=mix(c,uDonR,uDon*(.45+.35*smoothstep(.4,.7,gr(p.xy*5.+p.z*3.)))); isl=max(isl,uDon*.8);
    c=mix(c,uPar,uPk); duz=max(duz,uPk*.85);`;
  const YKAFA = { yuvarlak: { kap: 0, kas: 0 }, uykulu: { kap: .42, kas: .15 }, huysuz: { kap: .10, kas: -.62 }, saf: { kap: 0, kas: .45 }, kurnaz: { kap: .30, kas: -.30 } };
  const HAL = { // [kaş, ağız, gülüş, şaşkın, kapak eki, mutlu]
    dur: [0, 0, 0, 0, 0, 0], mutlu: [.4, .55, 1, 0, 0, 0], sevinc: [.5, .8, 1, 0, 0, 1], kizgin: [-1, .25, -.8, 0, .06, 0], hinzir: [-.6, .3, .9, 0, .14, 0], saskin: [1, .3, 0, 1, 0, 0], uzgun: [.95, 0, -1, 0, .12, 0], uykulu: [.2, .1, 0, 0, .5, 0], yorgun: [.7, .6, -.3, 0, .34, 0], bagir: [-.9, 1, -.2, 0, 0, 0], sersem: [.8, .5, -.4, 0, 0, 0] };
  const Q0 = new THREE.Quaternion(), qa = new THREE.Quaternion(), qb = new THREE.Quaternion(), va = V(), vb = V(), vc = V(), m1 = new THREE.Matrix4(), TEK = V(1, 1, 1);
  class Kemik extends THREE.Bone { // ek: nefes ve yay eklentisi; senin verdiğin dönüşe karışmaz
    constructor() { super(); this.ekQ = new THREE.Quaternion(); this.ekS = V(1, 1, 1); this.ekP = V(); this.iQ = new THREE.Quaternion(); this.iP = V(); this.sQ = new THREE.Quaternion(); this.sP = V(); this.sS = 1; this.hA = this.hP = 0; this.iv = false; }
    updateMatrix() { qa.copy(this.quaternion); qa.multiply(this.ekQ); if (this.iv) qa.multiply(this.iQ); va.copy(this.scale).multiply(this.ekS); vb.copy(this.position).add(this.ekP); if (this.iv) vb.add(this.iP); this.matrix.compose(vb, qa, va); this.matrixWorldNeedsUpdate = true; }
  }
  /* SIÇRAMA YUMUŞATICI (her ekran karesi, çizimden hemen önce): bir kemik tek karede birden başka duruşa geçerse (sersemleme, dirsek dönmesi, evre değişimi) aradaki fark ~0.07 sn'de erir. Süregelen hızlı harekete karışmaz; duruş kodları olduğu gibi kalır. */
  const BIR = new THREE.Quaternion(), aci = (a, b) => 2 * Math.acos(Math.min(1, Math.abs(a.dot(b))));
  function yumusat(kk, dt, R) {
    const K = kk.ag.skeleton.bones, e = Math.exp(-36 * dt), o = dt * 120, taze = kk.taze; kk.taze = false;
    for (let i = 0; i < K.length; i++) { const b = K[i], sc = Math.min(b.scale.x, b.scale.y, b.scale.z);
      if (taze || sc < .06 || b.sS < .06) { b.iv = false; b.iQ.identity(); b.iP.set(0, 0, 0); b.hA = b.hP = 0; }
      else { const a = aci(b.sQ, qa.copy(b.quaternion).multiply(b.ekQ)), u = vc.copy(b.position).add(b.ekP).sub(b.sP).length();
        if (b.iv) { b.iQ.slerp(BIR, 1 - e); b.iP.multiplyScalar(e); }
        if (a > .07 * o && a > 2.4 * b.hA) { qb.copy(qa).invert().multiply(b.sQ).multiply(b.iQ); b.iQ.copy(qb).slerp(BIR, 1 - e); b.iv = true; }
        if (u > .012 * R * o && u > 2.4 * b.hP && u < 1.5 * R) { b.iP.sub(vc).multiplyScalar(e); b.iv = true; }
        if (b.iv && aci(b.iQ, BIR) < .004 && b.iP.lengthSq() < 1e-7 * R * R) { b.iv = false; b.iQ.identity(); b.iP.set(0, 0, 0); } b.hA = a; b.hP = u; }
      b.sQ.copy(b.quaternion).multiply(b.ekQ); b.sP.copy(b.position).add(b.ekP); b.sS = sc; }
  }
  function ac(L) { // cift parçaları L / R diye ikiye ayır
    const cift = new Set(L.filter(p => p.cift).map(p => p.ad)), Y = [];
    L.forEach(p => { if (!p.cift) { Y.push(p); return; } ['L', 'R'].forEach((s, i) => { const y = Object.assign({}, p, { ad: p.ad + s, yan: i ? -1 : 1, mil: i ? [-p.mil[0], p.mil[1], p.mil[2]] : p.mil }); if (cift.has(p.ust)) y.ust = p.ust + s; if (i && p.yay && p.yay.uc) y.yay = Object.assign({}, p.yay, { uc: [-p.yay.uc[0], p.yay.uc[1], p.yay.uc[2]] }); Y.push(y); }); }); return Y;
  }
  function yuzHazir(y, L) {
    const G = [], v = y.goz ? (Array.isArray(y.goz[0]) ? [y.goz] : y.goz) : []; // [[x,y,z],r] ya da bunlardan dizi; x≠0 ise iki göz
    v.forEach(([k, r]) => (Math.abs(k[0]) > 1e-3 ? [1, -1] : [0]).forEach(s => { const yw = (y.acik ?? .20) * s, ey = -(y.egim ?? .30), z = V(Math.sin(yw) * Math.cos(ey), -Math.sin(ey), Math.cos(yw) * Math.cos(ey)), x = V(0, 1, 0).cross(z).normalize(), u = z.clone().cross(x); G.push({ k: [s ? s * Math.abs(k[0]) : 0, k[1], k[2]], r, x, u, z, s }); })); return G;
  }
  function geo(o, L, no) {
    const D = [], sah = [], ek = (it, ad, yan, mil, yerel) => { (Array.isArray(it) ? it : it.isBufferGeometry ? [{ g: it }] : [it]).forEach(e => { const y = Object.assign({}, e.isBufferGeometry ? { g: e } : e, { _b: ad }); if (yerel) y.konum = [0, 1, 2].map(i => (y.konum ? y.konum[i] : 0) + mil[i] * (i ? 1 : yan)); if (yan < 0) { const s = y.olcek ?? 1; y.M = new THREE.Matrix4().compose(V(...(y.konum || [0, 0, 0])), new THREE.Quaternion().setFromEuler(new THREE.Euler(...(y.donme || [0, 0, 0]))), Array.isArray(s) ? V(...s) : V(s, s, s)).premultiply(new THREE.Matrix4().makeScale(-1, 1, 1)); } D.push(y); }); };
    L.forEach(p => { if (p.g) ek(p.g.isBufferGeometry ? { g: p.g, renk: p.renk, tur: p.tur, cizgi: p.cizgi } : p.g, p.ad, p.yan || 1, p.mil || [0, 0, 0], p.yerel); });
    const y = o.yuz; if (y) { const G = y._g, bas = y.ust || (no.bas !== undefined ? 'bas' : L[0].ad);
      G.forEach((z, i) => { const M = new THREE.Matrix4().makeBasis(z.x, z.u, z.z).setPosition(...z.k), g = SEKIL.top(z.r * 1.04, { seg: MV.pc ? 16 : 12, z: y.cukur ?? .62 }); D.push({ g, M, tur: 'goz', uy: i, renk: '#fff', _b: 'goz' + i, cizgi: y.gozCizgi ?? 1.1 });
        if (y.kas !== false && y.kasRenk) { const w = z.r * (y.kasEn || 1), t = z.r * .20 * (y.kasKalin || 1), s = z.s || 1, u = [[-w * .95 * s, -.10 * w, 0], [-.30 * w * s, .14 * w, .02], [.40 * w * s, .15 * w, 0], [w * .95 * s, -.16 * w, -.05]]; D.push({ g: SEKIL.boru(u, t, t, { seg: 8, kes: 6, r: k => t * (.55 + .75 * Math.sin(Math.PI * Math.min(1, .15 + k * .8))), yassi: .75 }), M: new THREE.Matrix4().makeBasis(z.x, z.u, z.z).setPosition(V(...z.k).addScaledVector(z.u, z.r * (1.12 + (y.kasYuk || 0))).addScaledVector(z.z, z.r * .52)), renk: y.kasRenk, tur: 'duz', _b: 'kas' + i, cizgi: .6 }); } }); }
    return SEKIL.birlestir(D, { kemik: (a, e) => { const i = no[a ?? e._b] ?? no[e._b] ?? 0; return i; } });
  }
  const KUKLA = window.KUKLA = {
    CANLI, HAL,
    /* unut('sandik_') ya da unut(ad => …): bu adla başlayan kuklaların saklanan biçimini bırakır (diyar kapanınca); sonra kur() yeniden yapar */
    unut(f) { for (const k in ONBELLEK) if (typeof f === 'function' ? f(k) : k.startsWith(f)) { ONBELLEK[k].g.dispose(); ONBELLEK[k].cg.dispose(); delete ONBELLEK[k]; } },
    kur(o) {
      let b = o.ad && ONBELLEK[o.ad]; if (!b) {
        const L = ac(typeof o.parcalar === 'function' ? o.parcalar() : o.parcalar), no = {}, y = o.yuz; L.forEach((p, i) => { no[p.ad] = i; }); const S = L.map(p => ({ ad: p.ad, ust: p.ust, mil: V(...(p.mil || [0, 0, 0])), yay: p.yay }));
        if (y) { y._g = yuzHazir(y); const bas = y.ust || (no.bas !== undefined ? 'bas' : L[0].ad); y._g.forEach((z, i) => { ['goz', 'kas'].forEach(a => { no[a + i] = S.length; S.push({ ad: a + i, ust: bas, mil: V(...z.k).addScaledVector(z.u, a === 'kas' ? z.r * 1.12 : 0), eks: z }); }); }); }
        const g = geo(o, L, no), M = S.map(s => new THREE.Matrix4().makeTranslation(-s.mil.x, -s.mil.y, -s.mil.z)); g.boundingSphere.radius *= 1.6; b = { S, no, g, cg: SEKIL.cizgiGeo(g), M, yuz: y }; if (o.ad) ONBELLEK[o.ad] = b;
      }
      const { S, no } = b, y = b.yuz, G = y ? y._g : [], grup = new THREE.Group(), K = S.map(s => { const k = new Kemik(); k.name = s.ad; return k; }), p = {}; grup.name = o.ad || 'kukla';
      S.forEach((s, i) => { p[s.ad] = K[i]; const u = s.ust != null && no[s.ust] !== undefined ? no[s.ust] : -1; (u < 0 ? grup : K[u]).add(K[i]); K[i].position.copy(s.mil); if (u >= 0) K[i].position.sub(S[u].mil); K[i].userData.ilk = K[i].position.clone(); });
      const n4 = f => { const a = G.map(f); while (a.length < 4) a.push(a.length ? a[0].clone ? a[0].clone() : a[0] : f({ k: [0, 0, 0], r: 1, x: V(1, 0, 0), u: V(0, 1, 0), z: V(0, 0, 1) })); return { value: a }; }, T = y && y.ag, ey = -((y && y.agEgim) ?? .25), az = V(0, -Math.sin(ey), Math.cos(ey)), YT = YKAFA[(y && y.tur) || 'yuvarlak'] || YKAFA.yuvarlak, R0 = y && G[0] ? G[0].r : .2;
      const u = { uG: n4(z => V(...z.k)), uGx: n4(z => z.x.clone()), uGy: n4(z => z.u.clone()), uGr: n4(z => z.r), uBak: { value: new THREE.Vector2() }, uIris: { value: C((y && y.iris) || '#7a4a22') }, uIr: { value: (y && y.irisBoy) || .66 }, uTen: { value: C((y && y.ten) || '#c8a070') }, uDik: { value: y && y.dik ? 1 : 0 },
        uKirp: { value: 0 }, uKap: { value: YT.kap }, uKas: { value: YT.kas }, uSas: { value: 0 }, uAgz: { value: 0 }, uGul: { value: (y && y.gulus) ?? .3 }, uMut: { value: 0 }, uSer: { value: 0 }, uSt: { value: 0 }, uDis: { value: y ? y.dis === 'iki' ? 2 : y.dis ? 1 : 0 : 0 },
        uA: { value: T ? V(...T) : V() }, uAr: { value: T ? (y.agEn || R0 * 1.1) : 0 }, uAz: { value: az }, uAx: { value: V(1, 0, 0) }, uAy: { value: az.clone().cross(V(1, 0, 0)) }, uY: { value: y && y.yanak ? V(...y.yanak[0]) : V() }, uYr: { value: y && y.yanak ? y.yanak[1] : 0 }, uYc: { value: C((y && y.yanakRenk) || '#ff7f86') },
        uDon: { value: 0 }, uDonR: { value: C('#a9e6ff') }, uPar: { value: C('#fff') }, uPk: { value: 0 } };
      Object.assign(u, o.u || {}); const mat = SEKIL.malzeme({ yeni: true, u, isl: o.isl, yum: o.yum, bas: o.bas, desen: (o.desen || '') + YUZ }), cz = SEKIL.cizgi(o.kontur ?? 3, { yeni: true, geri: o.geri ?? .07 });
      const isk = new THREE.Skeleton(K, b.M.map(m => m.clone())), ag = new THREE.SkinnedMesh(b.g, mat), ck = new THREE.SkinnedMesh(b.cg, cz), bir = new THREE.Matrix4(); ck.name = 'kontur'; [ag, ck].forEach(m => { m.bind(isk, bir); m.boundingSphere = b.g.boundingSphere.clone(); grup.add(m); });
      const H = { bx: 0, by: 0, kirp: 0, kas: 0, agiz: 0, gul: u.uGul.value, sas: 0, kap: 0, mut: 0, ser: 0 }, gul0 = H.gul, YL = []; let don = false, kt = 1 + Math.random() * 3, kf = 0, t = Math.random() * 9, son = -1; const nef = o.nefes ?? 1, gov = p[o.nefesKemik || (p.govde ? 'govde' : S[0].ad)];
      const yuz = {
        bak(x, y) { H.bx = kis(x, -1, 1); H.by = kis(y, -1, 1); return yuz; }, kirp(k) { H.kirp = k; return yuz; }, kas(k) { H.kas = k; return yuz; }, agiz(k) { H.agiz = k; return yuz; }, gulus(k) { H.gul = k; return yuz; }, saskin(k) { H.sas = k; return yuz; }, kapak(k) { H.kap = k; return yuz; }, mutlu(k) { H.mut = +k; return yuz; }, sersem(k) { H.ser = +k; return yuz; }, don(b) { don = !!b; return yuz; },
        hal(ad) { const h = HAL[ad] || HAL.dur; if (h === HAL.dur) { H.kas = H.agiz = H.sas = H.kap = H.mut = H.ser = 0; H.gul = gul0; } else { H.kas = h[0]; H.agiz = h[1]; H.gul = h[2]; H.sas = h[3]; H.kap = h[4]; H.mut = h[5]; H.ser = ad === 'sersem' ? 1 : 0; } return yuz; }
      };
      let kasK = 0;
      const kk = { grup, p, yuz, ag, cizgi: ck, u, get don() { return don; },
        renk(hex, k) { if (hex) u.uPar.value.set(hex); u.uPk.value = k || 0; return kk; },
        saydam(k) { const s = k < .995; mat.opacity = k; cz.opacity = k; if (mat.transparent !== s) { mat.transparent = cz.transparent = s; mat.needsUpdate = cz.needsUpdate = true; } grup.visible = k > .01; return kk; },
        ekle(ad, n) { p[ad].add(n); return n; },
        yay(k, a) { return KUKLA.yay(typeof k === 'string' ? p[k] : k, a, YL); },
        sifirla() { kk.taze = true; S.forEach((s, i) => { K[i].position.copy(K[i].userData.ilk); K[i].quaternion.identity(); K[i].scale.set(1, 1, 1); }); YL.forEach(a => { a.ilk = true; }); yuz.hal('dur'); yuz.don(false).bak(0, 0).kirp(0); kk.renk(null, 0); if (mat.transparent) kk.saydam(1); return kk; },
        bosalt() { CANLI.delete(kk); grup.removeFromParent(); mat.dispose(); cz.dispose(); isk.dispose(); if (!o.ad) { b.g.dispose(); b.cg.dispose(); } },
        guncelle(dt) {
          son = KUKLA.kare; const h = don ? 0 : dt; t += h; u.uDon.value = yak(u.uDon.value, don ? 1 : 0, 9, dt); if (!dt) return;
          if (nef && gov && gov.ekS) { const s = Math.sin(t * 2.3) * .022 * nef; gov.ekS.set(1 - s * .55, 1 + s, 1 - s * .55); }
          if (y) { kt -= h; if (kt < 0) { kf = .001; kt = 1.6 + Math.random() * 3.2; if (Math.random() < .2) kt = .22; } if (kf) { kf += h / .17; if (kf >= 1) kf = 0; } const oto = kf ? Math.sin(Math.PI * kf) : 0;
            const Y = (a, h, z) => { u[a].value = yak(u[a].value, h, z, h || dt ? dt : 0); }; if (!don) { u.uBak.value.x = yak(u.uBak.value.x, H.ser ? Math.sin(t * 3.2) * .42 : H.bx, 14, dt); u.uBak.value.y = yak(u.uBak.value.y, H.ser ? .34 + Math.cos(t * 3.2) * .3 : H.by, 14, dt); /* sersem: sarmal göz YOK, gerçek göz tatlı tatlı döner */ Y('uKas', kis(YT.kas + H.kas, 0, 1) /* kaş hiç çatılmaz (ebeveyn) */, 16); Y('uAgz', H.agiz, 20); Y('uGul', H.gul, 14); Y('uSas', H.sas, 18); Y('uKap', kis(YT.kap * (1 - H.sas) + H.kap, 0, .9), 12); u.uKirp.value = Math.max(oto > .5 && !H.sas ? 1 : 0, H.kirp) /* yarı kapalı bakış yok */; u.uMut.value = H.mut; u.uSer.value = 0; u.uSt.value = t; }
            kasK = yak(kasK, u.uKirp.value, 28, dt); /* kaş göz kırparken kayarak iner */ const ks = u.uKas.value, ss = u.uSas.value; for (let i = 0; i < G.length; i++) { const z = G[i], k = p['kas' + i], g = p['goz' + i], a = 1 + .16 * ss; g.ekS.set(a, a, a); k.ekP.copy(z.u).multiplyScalar(z.r * (ks > 0 ? ks * .26 : ks * .24) + z.r * .22 * ss - z.r * .16 * kasK).addScaledVector(z.x, (z.s || 0) * z.r * (ks < 0 ? ks * .10 : 0)); k.ekQ.setFromAxisAngle(z.z, (z.s || 0) * (ks < 0 ? -ks * .48 : -ks * .30)); } }
          for (const a of YL) a.f(h);
        } };
      S.forEach(s => { if (s.yay) kk.yay(s.ad, s.yay); }); kk.guncelle(0); kk.taze = true; kk.R = b.g.boundingSphere.radius / 1.6; CANLI.add(kk); return kk;
    },
    /* gecikmeli yay: kulak, kuyruk, sarkık parça gövdenin arkasından gelir. a: {sert:90, sonum:9, guc:1, uc:[x,y,z] parçanın ucu (milden, birim), sallan:0 kendi kendine salınım (radyan), hiz:2} */
    yay(k, a = {}, L) {
      const yon = V(...(a.uc || [0, .5, 0])), boy = yon.length() || .5, d = yon.clone().normalize(), x = V(), v = V(), w = V(), iq = new THREE.Quaternion(), sert = a.sert ?? 90, son = a.sonum ?? 9, guc = a.guc ?? 1, f = { ilk: true, k, t: Math.random() * 6, itme: v };
      f.f = dt => { if (!k.parent) return; f.t += dt; k.parent.getWorldQuaternion(iq); w.copy(d).applyQuaternion(k.quaternion).multiplyScalar(boy).add(k.position).applyMatrix4(k.parent.matrixWorld); { const u2 = w.distanceToSquared(x); if (f.ilk || u2 > 36) { x.copy(w); v.set(0, 0, 0); f.ilk = false; } else if (u2 > 4) x.sub(w).setLength(2).add(w); /* çok geride kalınca sıfırlanıp atlamaz, ipi gerilmiş gibi peşinden gelir */ }
        if (dt > 0) { v.addScaledVector(vc.copy(w).sub(x), sert * dt); v.multiplyScalar(Math.exp(-son * dt)); x.addScaledVector(v, dt); }
        vc.copy(x).sub(w).multiplyScalar(guc / boy); if (vc.length() > .9) vc.setLength(.9); vc.applyQuaternion(iq.invert()); qb.copy(k.quaternion).invert(); vc.applyQuaternion(qb); if (a.sallan) { const s = Math.sin(f.t * (a.hiz || 2)) * a.sallan; Math.abs(d.x) > .7 ? vc.y += s : vc.x += s; } k.ekQ.setFromUnitVectors(d, vc.add(d).normalize()); };
      if (L) L.push(f); return f;
    },
    kare: 0,
    /* düz (kemiksiz) deneme: listede ad'ları ve üçgen sayısı */
    bilgi: kk => ({ ucgen: (kk.ag.geometry.index.count + kk.cizgi.geometry.index.count) / 3 | 0, kemik: Object.keys(kk.p) })
  };
  /* oyunda kendiliğinden canlanır (görünen her kukla); deneme sayfasında KUKLA.canlan(dt) çağır */
  KUKLA.canlan = dt => { CANLI.forEach(kk => { let n = kk.grup, g = true; while (n) { if (!n.visible) g = false; if (!n.parent) break; n = n.parent; } if (g && n.isScene) try { kk.guncelle(dt); } catch (e) { MV.hata(e, 'kukla ' + kk.grup.name); } }); };
  if (window.KAYIP && KAYIP.sistem) KAYIP.sistem('kukla', { sira: 36, guncelle(dt) { KUKLA.canlan(dt); },
    herKare(dt) { if (!(dt > 0)) return; CANLI.forEach(kk => { let n = kk.grup, g = true; while (n) { if (!n.visible) g = false; if (!n.parent) break; n = n.parent; } if (g && n.isScene) yumusat(kk, dt, kk.R); else kk.taze = true; }); } });
})();
