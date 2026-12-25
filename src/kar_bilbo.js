/* Bilbo: çikolata labrador; altın toka ve mücevherli tasma, kapitone zırh yeleği, omuz ve bilek zırhı. Model: ../model/bilbo.js (giysisiz, gecici/dostlar/sade.js).
   Yalnız TARİF: gövde/kol/bacak hareketini iskelet.js yapar; burada yüz, kulak zinciri, kuyruk ve giysi var. Ortak işler kar_piril.js'teki DOST'ta. Sahibi: dostlar. */
(function () {
  'use strict';
  function gozBoya() { // göz, kapaklar ve kapak çizgisi tek boyada: uB bakış, uK (üst kapak, alt kapak)
    return MV.boya({ isl: 0, yum: .13, u: { uB: { value: new THREE.Vector2(0, 0) }, uK: { value: new THREE.Vector2(-.1, 0) } }, desen: `
      vec2 q=vU*2.-1., e=(q-uB)*vec2(.81,1.); float x2=q.x*q.x, r=length(e-vec2(0.,-.03));
      vec3 ak=mix(R(255.,252.,246.),R(214.,208.,236.),ks(.52,q.y+.18*x2)*.75);
      vec3 ir=mix(R(122.,62.,24.),R(236.,158.,62.),smoothstep(.10,-.52,e.y)); ir=mix(ir,R(255.,206.,110.),(1.-ks(.20,length((e-vec2(.02,-.40))*vec2(.62,1.))))*.75);
      ir=mix(ir,R(43.,21.,64.),ks(.555,r)); ir=mix(R(26.,12.,34.),ir,ks(.385,r));
      c=mix(ir,ak,ks(.625,r)); duz=.80;
      float is=max(1.-ks(.185,length((e-vec2(-.17,.24))*vec2(1.,.9))),1.-ks(.080,length(e-vec2(.22,-.20)))); c=mix(c,vec3(1.),is); duz=max(duz,is);
      vec2 gz=vec2(clamp(uK.x,0.,1.)*(1.-step(.5,uK.y)),uK.y); /* üstten kırpma, alttan gülen kapanma: yarım göz bıkkın durmaz */
      float ka=mix(-.38,.46,smoothstep(.45,1.,gz.x)), kb=mix(-.30,.66,gz.y), yu=mix(1.45,-.40,gz.x)+ka*x2, yl=mix(-1.45,.26,gz.y)-kb*x2, su=step(.5,gz.y), ort=mix(yu,yl,su), tam=smoothstep(.62,.93,max(gz.x,gz.y)); yu=mix(yu,mix(1.45,ort,tam),su); yl=mix(mix(yl,ort,tam*step(.3,gz.x)),yl,su);
      float kp=max(max(ks(yu,q.y),1.-ks(yl,q.y)),step(.97,tam)), cz=mix(mix(9.,abs(q.y-yu)/sqrt(1.+4.*ka*ka*x2),step(.02,gz.x)),abs(q.y-yl)/sqrt(1.+4.*kb*kb*x2),step(.02,gz.y)*step(gz.x,.3));
      cz=1.-ks(mix(1.,smoothstep(1.,.35,abs(q.x)),tam)*.085*smoothstep(.14,.30,max(gz.x,gz.y))+.004,cz); c=mix(c,R(118.,68.,44.),kp); duz=mix(duz,mix(.5,.92,tam),kp); c=mix(c,R(43.,21.,64.),cz); duz=max(duz,cz);
      c=mix(c,R(43.,21.,64.),(1.-ks(.20,dot(normalize(vN),normalize(-vG))))*(1.-tam));` });
  }
  /* ağız içinde ve dudakta mürekkep kabuğu incelir: kırıntı çıkmaz (biçim uretim/bilbo/sekil.py agizY ile aynı) */
  function agizTemiz(g) {
    MV.yumusakN(g); const p = g.attributes.position, d = g.attributes.dn, FF = new Float32Array(p.count).fill(1); for (let i = 0; i < p.count; i++) { const x = Math.abs(p.getX(i)), y = p.getY(i), z = p.getZ(i); if (z < 0 || x > .17 || y < .52 || y > .72) continue; if (x < .05 && Math.abs(y - .588) < .0125 && z > .085 && z < .245) continue; const u = Math.abs(y - AY(x, z)), r = q => { q = Math.min(1, Math.max(0, q)); return q * q * (3 - 2 * q); }, f = 1 - .98 * (1 - r((u - .016) / .038)) * (1 - r((x - .125) / .035)) * r(z / .05); if (f < 1) { FF[i] = f; d.setXYZ(i, d.getX(i) * f, d.getY(i) * f, d.getZ(i) * f); } }
    const I = g.index.array, J = []; for (let i = 0; i < I.length; i += 3) if (Math.max(FF[I[i]], FF[I[i + 1]], FF[I[i + 2]]) > .45) J.push(I[i], I[i + 1], I[i + 2]);
    const k = new THREE.BufferGeometry(); for (const a in g.attributes) k.setAttribute(a, g.attributes[a]); k.morphAttributes = g.morphAttributes; k.morphTargetsRelative = g.morphTargetsRelative; k.setIndex(J); k.boundingSphere = g.boundingSphere; return k; // çizginin kendi üçgenleri
  }
  /* çikolata labrador: krem ve turuncu tüyler tek renk koyu çikolataya döner (pembe dil, ağız ve mürekkep kalır); burun çevresi bir ton açık */
  const TUY = `{ float l=dot(c,vec3(.30,.59,.11)), pe=max(smoothstep(.0,.06,c.b-c.g),smoothstep(.040,.012,l)); vec3 k=mix(R(62.,33.,26.),R(118.,68.,44.),smoothstep(.03,.17,l)); k=mix(k,R(150.,94.,62.),smoothstep(.18,.62,l)); k=mix(k,R(176.,120.,84.),smoothstep(.66,.95,l)*.7); c=mix(k,c,pe); }`;
  const AGIZ = `duz=1.-smoothstep(.02,.07,distance(c,R(106.,26.,60.))); if(vP.z>.08&&vP.y>.62){ vec3 k=vec3(abs(vP.x),vP.yz)-vec3(.0885,.772,.138); k=vec3(k.x*.978-k.z*.208,k.y,k.x*.208+k.z*.978); float l=length(k/vec3(.0735,.091,.066)), ht=(1.-smoothstep(1.10,1.34,l))*uKap; c=mix(c,R(112.,64.,42.),ht); duz=max(duz,ht*.92); }`; // ağız içi düz ve temiz kalır
  const AY = (x, z) => { const s = Math.min(1, Math.max(0, (x - .05) / .05)); return .612 - .013 * Math.exp(-(((x - .047) / .026) ** 2)) + 4.6 * Math.max(x - .045, 0) ** 2 + .30 * Math.max(x - .075, 0) + .013 * (q => q * q * (3 - 2 * q))(Math.min(1, Math.max(0, (x - .092) / .036))) + .25 * Math.max(.17 - z, 0) * s * s * (3 - 2 * s); };
  const PI = Math.PI, sin = Math.sin, abs = Math.abs, exp = Math.exp, max = Math.max, kis = MV.kis, kar = MV.kar, yum = MV.yum, YON = ['L', 'R'], q0 = new THREE.Quaternion(), Z = new THREE.Vector3(0, 0, 1);
  const kendi = k => k._dostU || (k._dostU = { uB: { value: new THREE.Vector2(0, 0) }, uK: { value: new THREE.Vector2(-.1, 0) }, uKap: { value: 0 } }); // giriş ekranındaki ve maçtaki Bilbo ayrı ayrı bakar
  async function hazirla(gl) {
    const kok = gl.scene, ag = [], goz = gozBoya(); kok.traverse(n => { if (n.isMesh) ag.push(n); });
    for (const n of ag) {
      const m = n.material.map; n.material.dispose(); n.frustumCulled = false; if (/goz/.test(n.name)) { n.material = goz; n.userData.kendiU = k => { const u = kendi(k); return { uB: u.uB, uK: u.uK }; }; continue; }
      m.anisotropy = 8; n.material = MV.boya({ map: m, isl: 0, yum: .13, u: { uKap: { value: 0 } }, desen: TUY + AGIZ }); n.userData.kendiU = k => ({ uKap: kendi(k).uKap }); DOST.konturAg(n, 2.5, .30, agizTemiz(n.geometry)); await MV.nefes();
    }
    { const d = ag.find(n => n.isSkinnedMesh), b = DOST.bicim, P = DOST.parca, zc = .008, yz = DOST.yuzey(d, ['govde', 'gogus', 'boyun', 'kunye'], .16, .52, zc), L = [], V = (x, y, z) => new THREE.Vector3(x, y, z), kes = (y, a, e) => { const r = yz(y, a) + e; return [sin(a) * r, y, zc + Math.cos(a) * r]; };
      const agr = (x, y) => { const t = yum(.24, .38, y); return [['govde', 1 - t + .001], ['gogus', t]]; };
      L.push(P(DOST.ortu((u, v) => { const a = (u - .5) * 2 * PI, y = .235 + (.455 - .235) * v; return kes(y + .02 * Math.cos(a) * (1 - v), a, .010 + .018 * (1 - v)); }, 28, 5, .012, true), '#2f63c9', agr, 0)); // yelek
      L.push(P(DOST.ortu((u, v) => { const a = (u - .5) * 1.5, y = .275 + .15 * v; return kes(y, a * (1 - .25 * Math.abs(v - .5)), .026); }, 8, 4, .014), '#d9a441', agr, 3)); // göğüs plakası
      { const q = kes(.352, 0, .046); L.push(P(b.yer(b.yildiz(.043, .012), q[0], q[1], q[2], -.1), '#fff0a8', agr, 3)); }
      const hk = (y, e, r, renk, ds, k) => { const L2 = []; for (let i = 0; i < 32; i++) { const q = kes(y, i / 32 * 2 * PI, e); L2.push(V(q[0], q[1], q[2])); } L.push(P(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(L2, true), 32, r, 5, true), renk, k, ds)); };
      hk(.475, .012, .024, '#c8323c', 1, 'gogus'); hk(.500, .010, .008, '#ffcf52', 3, 'gogus'); hk(.450, .018, .008, '#ffcf52', 3, 'gogus'); hk(.285, .034, .011, '#6b3a22', 1, 'govde'); // tasma + kemer
      for (const a of [-1.15, -.72, .72, 1.15, 1.9, -1.9, 2.6, -2.6]) { const q = kes(.475, a, .034); L.push(P(b.yer(b.kure(.013, 8, 6), q[0], q[1], q[2]), '#ffe08a', 'gogus', 3)); }
      { const q = kes(.445, 0, .046); L.push(P(b.yer(b.halka(.040, .010, 20), q[0], q[1], q[2], -.15), '#ffcf52', 'gogus', 3), P(b.yer(b.kure(.034, 14, 10), q[0], q[1], q[2], 0, 0, 0, [1, 1, .55]), '#3fe08a', 'gogus', 4)); }
      for (const s of [1, -1]) { const y = s > 0 ? 'L' : 'R', o = V(s * .140, .452, 0), dr = V(s * .118, -.093, .016), e1 = V(s * .250, .345, .016), w = V(s * .318, .245, .045);
        L.push(P(b.yer(b.kure(.066, 14, 6, 0, PI * .5), o.x + s * .016, o.y - .004, o.z, 0, 0, -s * .75, [1.05, .85, 1.12]), '#d9a441', 'kol_' + y, 3), P(b.yer(b.halka(.066, .009, 20), o.x + s * .016, o.y - .004, o.z, PI / 2, s * .75, 0, [1.05, 1.12, 1]), '#2f63c9', 'kol_' + y, 1), P(b.yer(b.kure(.016, 8, 6), o.x + s * .056, o.y + .040, o.z), '#ff6a5a', 'kol_' + y, 8));
        L.push(P(b.boru(e1, w, [[.30, .044], [.32, .053], [.40, .055], [.80, .052], [.90, .060], [.93, .050]], 14), '#6b3a22', 'kol_' + y + '_alt', 1), P(b.boru(e1, w, [[.52, .050], [.53, .060], [.66, .060], [.67, .050]], 14), '#ffcf52', 'kol_' + y + '_alt', 3)); }
      DOST.giydir(kok, d, L, [], 2.2); }
    return { kok };
  }
  const veri = k => k._dost && k._dost.deri ? k._dost : (k._dost = DOST.kemikler(k));

  function yuz(k, h, t) {
    const D = veri(k), B = D.B, P0 = D.P0; if (!D.deri) return; const { uB: { value: uB }, uK: { value: uK }, uKap } = kendi(k), dt = kis(t - (D.yt || 0), .001, .05); D.yt = t; const s = (a, v, f, z) => DOST.s(D, a, v, f, z, dt).x;
    const kirp = h.kirp > .45, guler = h.gul > .92 && h.sas < .3 && h.yanak > .55, us = kis(s('ust', kirp ? 1.02 : -.1, 13, .9), 0, 1), al = s('alt', guler ? .95 : .12 * kis(h.gul, 0, 1), 9, .9), f = 1 - exp(-20 * dt);
    uB.x += (kis(h.gzx * .28, -.34, .34) - uB.x) * f; uB.y += (kis(h.gzy * .24, -.30, .32) - uB.y) * f; uK.set(us * (1 - yum(.2, .5, al)), al > .5 ? yum(0, .85, al) : kis(al, 0, .3)); uKap.value = yum(.64, .78, max(uK.x, uK.y));
    const ks = kis(s('kas', h.kas, 6, .6), -.8, 1.25), kq = s('kasz', ks < -.2 ? ks * .5 : h.gul < -.3 ? .35 : 0, 6, .7), ky = ks * .015 - .010 * us - .004; for (let i = 0; i < 2; i++) { const a = 'kas_' + YON[i]; DOST.koy(D, a, 0, 0, (i ? -1 : 1) * kq * .5); B[a].position.y = P0[a].y + ky; B[a].position.z = P0[a].z - ks * .005; }
    /* ağız ve dil: koşarken dili sarkar */
    const cn = kis(s('cene', max(h.cene * .62, .16 * kis(h.gul * 2.2, 0, 1)), 6, .6), 0, .7), di = kis(s('dil', h.gul > .3 && cn > .1 ? .9 : .2, 5, .6), 0, 1.15) * yum(.04, .2, cn); DOST.koy(D, 'cene', cn - .055, 0, 0); B.dil1.position.z = P0.dil1.z - .022 + .052 * di; DOST.koy(D, 'dil1', -.35 * cn + .12 * di, 0, 0); DOST.koy(D, 'dil2', .75 * di + .10 * sin(t * 11) * di, 0, .10 * sin(t * 5) * di);
    const M = D.deri.morphTargetDictionary, O = D.deri.morphTargetInfluences; O[M.kirp] = kis(uK.x * .5 + uK.y * .8, 0, 1); O[M.gulus] = kis(s('gul', h.gul, 5, .8), 0, 1.1); O[M.saskin] = kis(s('sas', h.sas, 6, .7), 0, 1); O[M.yanak] = kis(s('yan', h.yanak, 5, .7), 0, 1.1);
  }
  function ek(k, h, dt, t) {
    const D = veri(k), B = D.B; if (!D.deri || !(dt > 0)) return; dt = Math.min(dt, .05); DOST.ivme(D, k, dt); const hz = kis(D.hiz / 5, 0, 1.2);
    /* kuyruk: neşeyle sallanır, dipten uca gecikir */
    const en = kis(.35 + .3 * hz + .8 * (h.kuyruk || 0) + .2 * kis(h.gul, -1, 1), .08, 1.3); D.sg = (D.sg || .4) + (en - (D.sg || .4)) * (1 - exp(-6 * dt)); D.sal += dt * (6 + 11 * D.sg); const kx = DOST.s(D, 'kyx', kis(-D.vy * .06 - D.ay * .010, -.4, .4) - .62 + .25 * hz, 2.4, .45, dt).x;
    for (let i = 1; i <= 3; i++) { DOST.koy(D, 'kuyruk' + i, kx * (i === 1 ? 1 : .5), 0, 0); B['kuyruk' + i].quaternion.premultiply(q0.setFromAxisAngle(Z, D.sg * (.42 + .10 * i) * sin(D.sal - i * .75) * (i === 1 ? 1 : .8))); }
    /* kulak zinciri: düşerken ve dönerken savrulur, koşarken adımla hoplar */
    const sv = kis(-D.vy * .13 - D.ay * .010, -.10, 1.1) + Math.min(.75, abs(D.dy) * .08) + .32 * (h.kulak || 0) + .10 * hz, kl = DOST.s(D, 'kuL', sv, 2.5, .30, dt), kr = DOST.s(D, 'kuR', sv, 2.5, .30, dt), ux = DOST.s(D, 'kux', kis(.35 * hz + D.az * .018, -.5, .7), 2.3, .30, dt), kx1 = kis(ux.x, -.7, .7), xv = kis(ux.v * .03, -.3, .3);
    for (let i = 0; i < 2; i++) { const n = YON[i], m = i ? -1 : 1, s = i ? kr : kl, a = kis(s.x, -.06, 1.7), v = kis(s.v * .035, -.45, .45); DOST.koy(D, 'kulak_' + n, kx1 * .5, 0, m * a * .72); DOST.koy(D, 'kulak2_' + n, (kx1 - xv) * .5, 0, m * max(-.06, a * .30 - v)); DOST.koy(D, 'kulak3_' + n, (kx1 - xv * 2) * .4, 0, m * max(-.10, a * .16 - v * 1.4)); }
  }
  KAR.tanim('bilbo', {
    boy: 1.55, model: 'bilbo', hazirla,
    kemik: { kok: 'kok', govde: 'govde', gogus: 'gogus', boyun: 'boyun', kafa: 'kafa', kolL: 'kol_L', kolAltL: 'kol_L_alt', elL: 'el_L', kolR: 'kol_R', kolAltR: 'kol_R_alt', elR: 'el_R', bacakL: 'bacak_L', bacakAltL: 'bacak_L_alt', ayakL: 'ayak_L', bacakR: 'bacak_R', bacakAltR: 'bacak_R_alt', ayakR: 'ayak_R' },
    yuz, ek, huy: { adim: .85, ziplama: .05, sallan: .14, kol: 1 }
  });
})();
