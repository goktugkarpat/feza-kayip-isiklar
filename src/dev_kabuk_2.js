/* Kaptan Kabuk'un biçimleri: yengeç, üç ev (fıçı, top, gemi), dalga, fincan, şemsiye. Sahibi: d_kabuk. Mantık: dev_kabuk.js */
(function () {
  'use strict';
  const PI = Math.PI, S = window.SEKIL; if (!S) return;
  const V = (x, y, z) => new THREE.Vector3(x, y, z), kis = MV.kis;
  const MERCAN = '#ff6a55', MKOYU = '#e2434e', KREM = '#ffd9b0', SO = [1.14, 1.3, 1.14], LACI = '#3b3f9e', ALTIN = '#ffc93d', AHSAP = '#b87343', AHSAP2 = '#d99355';
  /* serbest ızgara yüzeyi: f(u,v) → [x,y,z]; uv = [u*ku, v*kv] */
  function yuzey(nu, nv, f, ku = 1, kv = 1) {
    const P = [], U = [], I = []; for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { P.push(...f(i / nu, j / nv)); U.push(j / nv * kv, i / nu * ku); }
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = i * (nv + 1) + j, b = a + nv + 1; I.push(a, a + 1, b, b, a + 1, b + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return g;
  }
  const KABUK = window.KABUK = { yuzey };

  /* ---------- yengeç ---------- */
  function kiskac(b, yan) { // b: boy katı; dirsekten ileri, yatay açılan iki çene (üstten makas gibi görünür). Yerel: dirsek 0,0,0; yan: dış taraf
    const s = yan; return { avuc: S.hamur([{ top: [0, .04 * b, .36 * b], r: [.47 * b, .36 * b, .46 * b], renk: MERCAN }, { kap: [[.24 * b * s, 0, .62 * b], [.42 * b * s, .02 * b, .98 * b]], r0: .25 * b, r1: .19 * b, renk: MERCAN }, { kap: [[.42 * b * s, .02 * b, .98 * b], [.20 * b * s, 0, 1.42 * b]], r0: .19 * b, r1: .055 * b, renk: KREM }, { boya: [-.05 * b * s, .34 * b, .32 * b], r: [.20 * b, .14 * b, .24 * b], renk: '#ff9a78', sert: .3 }], { k: .16 * b, n: 26, gecis: .3 }),
      parmak: S.hamur([{ kap: [[0, 0, 0], [-.16 * b * s, .02 * b, .34 * b]], r0: .20 * b, r1: .17 * b, renk: MKOYU }, { kap: [[-.16 * b * s, .02 * b, .34 * b], [.05 * b * s, .02 * b, .80 * b]], r0: .17 * b, r1: .05 * b, renk: KREM }], { k: .12 * b, n: 18, gecis: .3 }) };
  }
  KABUK.yengec = () => KUKLA.kur({
    ad: 'kabuk', kontur: 3.4, nefesKemik: 'govde', isl: .45,
    parcalar: () => {
      const B = kiskac(1.45, 1), K = kiskac(.95, -1), ayak = i => { const z = .42 - i * .46, u = 1.62 - i * .10; return S.boru([[.82, .92, z], [1.22, 1.06, z * 1.25], [u, .52, z * 1.55], [u + .12, .02, z * 1.75]], .19, .075, { seg: 12, r: t => .19 - .11 * t + .03 * Math.sin(t * PI * 2.4) }); };
      return [
        { ad: 'kok', ust: null, mil: [0, 0, 0] },
        { ad: 'govde', ust: 'kok', mil: [0, .75, 0], g: [
          { g: S.hamur([{ top: [0, 1.20, 0], r: [1.24, .88, .98], renk: MERCAN }, { top: [.62, 1.42, .30], r: [.52, .46, .52], renk: MERCAN, cift: true }, { top: [0, .86, .34], r: [.86, .52, .74], renk: KREM }, { top: [0, .98, .66], r: [.62, .36, .50], renk: KREM }, { boya: [0, .62, .62], r: [.86, .50, .72], renk: KREM, sert: .3 }, { boya: [.95, 1.75, -.15], r: .17, renk: '#ff9a78', cift: true }, { boya: [.72, 1.95, -.38], r: .10, renk: '#ff9a78', cift: true }], { k: .34, n: 30 }), tur: 'parlak' },
          { g: S.top(.20, { x: 1.2, y: .95 }), renk: ['#e8394a', '#ff7a6a'], tur: 'parlak', konum: [0, 1.60, 1.02] }
        ] },
        { ad: 'biyik', ust: 'govde', mil: [.08, 1.38, 1.02], cift: true, yay: { uc: [.9, .1, 0], sert: 130, sonum: 7, guc: .8 }, g: { g: S.boru([[.03, 1.36, 1.06], [.34, 1.24, 1.20], [.82, 1.22, 1.10], [1.22, 1.46, .92], [1.12, 1.78, .92], [.92, 1.66, .98]], .2, .05, { seg: 20, kes: 9, r: t => .05 + .17 * Math.pow(Math.sin(PI * Math.min(1, .16 + t * .84)), 1.1) }), renk: ['#e8c890', '#fff6de'], tur: 'boya' } },
        { ad: 'isik', ust: 'govde', mil: [0, 1.0, 1.0], g: { g: S.top(.12), renk: ['#fff0a0', '#ffffff'], tur: 'isik', cizgi: 0 } },
        { ad: 'sap', ust: 'govde', mil: [.40, 1.66, .56], cift: true, yay: { uc: [0, .8, 0], sert: 170, sonum: 8, guc: .7 }, g: { g: S.boru([[.36, 1.50, .50], [.42, 1.90, .58], [.46, 2.22, .62]], .21, .19, { seg: 6 }), renk: [MKOYU, '#ff8a6a'], tur: 'parlak' } },
        { ad: 'goz', ust: 'sap', mil: [.46, 2.42, .66], cift: true, g: { g: S.top(.44, { y: 1, z: .9 }), renk: [MERCAN, '#ff8a6a'], tur: 'parlak', konum: [.47, 2.42, .36] } },
        { ad: 'sapka', ust: 'govde', mil: [0, 2.00, -.10], yay: { uc: [0, .7, 0], sert: 120, sonum: 8, guc: .7 }, g: [
          { olcek: SO, g: S.tombul([[0, 0], [.60, .02], [.60, .24], [.48, .44], [0, .54]], 28), renk: [LACI, '#5a63d6'], tur: 'kumas', konum: [0.000, 2.098, -0.251] },
          { olcek: SO, konum: [0, 1.9 - 1.9 * 1.3 + .12, 0], g: yuzey(6, 20, (u, v) => { const a = (v - .5) * 2, y = u * (.92 - .52 * a * a + .16 * Math.pow(Math.abs(a), 6)), q = a * 1.18; return [Math.sin(q) * 1.14, 2.0 + y, -.22 + Math.cos(q) * .74 - .12 - u * .12 * Math.cos(a * 2.2)]; }), renk: ['#2c2f86', '#5058cc'], tur: 'duz', M: null },
          { olcek: SO, konum: [0, 1.9 - 1.9 * 1.3 + .12, 0], g: yuzey(6, 20, (u, v) => { const a = (.5 - v) * 2, y = u * (.92 - .52 * a * a + .16 * Math.pow(Math.abs(a), 6)), q = a * 1.18; return [Math.sin(q) * 1.10, 2.0 + y, -.24 + Math.cos(q) * .70 - .12 - u * .12 * Math.cos(a * 2.2)]; }), renk: ['#23266e', '#3a3fa0'], tur: 'duz' },
          { olcek: SO, konum: [0, 1.9 - 1.9 * 1.3 + .12, 0], g: S.boru(Array.from({ length: 13 }, (_, i) => { const a = (i / 12 - .5) * 2, q = a * 1.18; return [Math.sin(q) * 1.14, 2.0 + .92 - .52 * a * a + .16 * Math.pow(Math.abs(a), 6), -.34 + Math.cos(q) * .74 - .12 * Math.cos(a * 2.2)]; }), .07, .07, { seg: 26, kes: 7 }), renk: ALTIN, tur: 'metal' },
          { olcek: SO, konum: [0, 1.9 - 1.9 * 1.3 + .12, 0], g: S.boru(Array.from({ length: 13 }, (_, i) => { const a = (i / 12 - .5) * 2, q = a * 1.18; return [Math.sin(q) * 1.16, 2.02, -.32 + Math.cos(q) * .74]; }), .06, .06, { seg: 24, kes: 6 }), renk: ALTIN, tur: 'metal' },
          { olcek: SO, g: S.top(.20, { z: .4 }), renk: ['#ffe9a0', '#ffffff'], tur: 'parlak', konum: [0.000, 2.735, 0.410] }, { olcek: SO, g: S.halka(.20, .045), renk: ALTIN, tur: 'metal', konum: [0.000, 2.735, 0.433] }
        ] },
        { ad: 'popo', ust: 'govde', mil: [0, 1.15, -.70], yay: { uc: [0, .1, -.9], sert: 95, sonum: 5, guc: .9 }, g: [
          { g: S.hamur([{ top: [0, 1.22, -.86], r: [.74, .66, .55], renk: '#ff9fb0' }, { top: [0, 1.42, -1.10], r: [.62, .42, .45], renk: '#ffb3c0' }], { k: .3, n: 14 }), tur: 'parlak' },
          { g: S.hamur([{ top: [.40, 1.10, -1.36], r: [.56, .60, .62], renk: '#ffffff', cift: true, k: .10 }, { kap: [[.44, .82, -1.20], [.52, .56, -1.10]], r0: .34, r1: .36, renk: '#ffffff', cift: true, k: .12 }], { k: .12, n: 24, golge: .7 }), tur: 'kumas' },
          { g: S.halka(.70, .085, { seg: 26 }), renk: '#e8394a', tur: 'kumas', konum: [0, 1.38, -1.08], donme: [.62, 0, 0], olcek: [1.06, .92, 1] }
        ] },
        ...[0, 1, 2].map(i => ({ ad: 'ayak' + i, ust: 'kok', mil: [.80, .92, .42 - i * .46], cift: true, g: { g: ayak(i), renk: [MKOYU, MERCAN], tur: 'parlak' } })),
        { ad: 'kolB', ust: 'govde', mil: [.98, 1.10, .50], g: { g: S.boru([[.90, 1.10, .45], [1.36, .98, .72], [1.62, 1.02, 1.02]], .22, .26, { seg: 8 }), renk: [MKOYU, MERCAN], tur: 'parlak' } },
        { ad: 'elB', ust: 'kolB', mil: [1.62, 1.04, 1.02], yerel: true, g: { g: B.avuc, tur: 'parlak' } },
        { ad: 'parB', ust: 'elB', mil: [1.62 - .30 * 1.45, 1.06, 1.02 + .60 * 1.45], yerel: true, g: { g: B.parmak, tur: 'parlak' } },
        { ad: 'kolK', ust: 'govde', mil: [-.98, 1.10, .50], g: { g: S.boru([[-.90, 1.10, .45], [-1.34, 1.0, .74], [-1.50, 1.04, 1.02]], .20, .19, { seg: 8 }), renk: [MKOYU, MERCAN], tur: 'parlak' } },
        { ad: 'elK', ust: 'kolK', mil: [-1.50, 1.04, 1.02], yerel: true, g: { g: K.avuc, tur: 'parlak' } },
        { ad: 'parK', ust: 'elK', mil: [-1.50 + .30 * .95, 1.06, 1.02 + .60 * .95], yerel: true, g: { g: K.parmak, tur: 'parlak' } }
      ];
    },
    /* beyaz don, iri kırmızı puanlar */
    desen: `if(id>8.5&&id<9.5&&p.z<-.72&&p.y<1.62&&c.r>.55&&c.g>.5){ vec3 k=normalize(vec3(p.x-sign(p.x)*.42,p.y-.96,p.z+1.22)), w=vec3(0.,.42,-.907), e=vec3(0.,.907,.42); float an=acos(clamp(dot(k,w),-1.,1.)); vec2 q=normalize(vec2(k.x,dot(k,e))+1e-4)*an*1.45; q.y+=.25; q.x+=.5*mod(floor(q.y),2.); vec2 f=fract(q)-.5; c=mix(c,R(236,44,66),1.-ks(.27,length(f))); }`,
    yuz: { ust: 'govde', goz: [[.47, 2.50, .52], .43], acik: .08, egim: .62, ten: '#ff8a6a', iris: '#2f8f8a', irisBoy: .64, tur: 'yuvarlak', kasRenk: '#e8c890', kasKalin: 1.35, kasEn: .95, kasYuk: .16, ag: [0, 1.06, 1.10], agEn: .40, agEgim: .55, gulus: .5, yanak: [[.86, 1.30, .76], .26], yanakRenk: '#ff4a5e', dis: true, }
  });

  /* ---------- ev 1: fıçı (tahtalar tek tek uçar) — eksen z, ağız +z, orta 0 ---------- */
  const TN = 12, R = t => 1.12 + .34 * Math.sin(PI * t);
  KABUK.fici = () => KUKLA.kur({
    ad: 'kabuk_fici', kontur: 3.2, nefes: 0, parcalar: () => {
      const L = [{ ad: 'kok', ust: null, mil: [0, 0, 0] }], bo = 2.5, w = 2 * PI / TN;
      for (let j = 0; j < TN; j++) {
        const a = j * w, g = S.kutu(1, bo, .15, .05, { seg: 6 }), p = g.attributes.position, n = g.attributes.normal;
        for (let i = 0; i < p.count; i++) { const t = kis(p.getY(i) / bo + .5, 0, 1), r = R(t) + p.getZ(i), q = a + p.getX(i) * w * .985, nx = n.getX(i), nz = n.getZ(i); p.setXYZ(i, Math.sin(q) * r, Math.cos(q) * r, (t - .5) * bo + (j * 7 % 3 - 1) * .035); n.setXYZ(i, Math.cos(q) * nx + Math.sin(q) * nz, -Math.sin(q) * nx + Math.cos(q) * nz, n.getY(i)); }
        const id = g.index.array; for (let i = 0; i < id.length; i += 3) { const e = id[i]; id[i] = id[i + 1]; id[i + 1] = e; } // eksen değişince yüz yönü
        g.computeVertexNormals(); L.push({ ad: 't' + j, ust: 'kok', mil: [Math.sin(a) * 1.3, Math.cos(a) * 1.3, -.9], g: { g, renk: j % 3 === 0 ? AHSAP2 : j % 3 === 1 ? AHSAP : '#a8633a', tur: 'tahta' } });
      }
      L.push({ ad: 'cember', ust: 'kok', mil: [0, 0, 0], g: [-.92, -.36, .42, .96].map(z => ({ g: S.halka(R(z / bo + .5) + .085, .075, { seg: 30, kes: 7 }), renk: Math.abs(z) > .8 ? '#7f86b8' : '#969dcc', tur: 'metal', konum: [0, 0, z], olcek: [1, 1, 1.7] })) });
      L.push({ ad: 'kapak', ust: 'kok', mil: [0, 0, -1.1], g: [{ g: S.tombul([[0, -.07], [1.10, -.07], [1.14, 0], [1.10, .07], [0, .07]], 24, { keskin: true }), renk: '#8f5432', tur: 'tahta', konum: [0, 0, -1.08], donme: [PI / 2, 0, 0] }, { g: S.halka(.34, .07), renk: ALTIN, tur: 'metal', konum: [0, 0, -1.18] }] });
      return L;
    }
  });

  /* ---------- ev 2: gemi topu — ağız +z ---------- */
  KABUK.top = () => KUKLA.kur({
    ad: 'kabuk_top', kontur: 3.4, nefes: 0, isl: .8, parcalar: () => [
      { ad: 'kok', ust: null, mil: [0, 0, 0] },
      { ad: 'namlu', ust: 'kok', mil: [0, 0, -.6], g: [
        { g: S.tombul([[0, -1.72], [.70, -1.66], [1.10, -1.30], [1.24, -.70], [1.20, .1], [1.24, .72], [1.46, .94], [1.50, 1.14], [1.36, 1.28], [1.16, 1.22], [1.06, .8], [.98, -.6], [0, -.9]], 28), renk: ['#34356f', '#4e54a6', '#5d66c0', '#6f78d6'], tur: 'metal', donme: [PI / 2, 0, 0] },
        ...[[-1.12, 1.18], [-.30, 1.26], [.60, 1.26]].map(([z, r]) => ({ g: S.halka(r, .10, { seg: 30, kes: 8 }), renk: ALTIN, tur: 'metal', konum: [0, 0, z], olcek: [1, 1, 1.4] })),
        { g: S.top(.30), renk: ['#d99a1e', ALTIN], tur: 'metal', konum: [0, 0, -1.92] }, { g: S.halka(.34, .08), renk: ALTIN, tur: 'metal', konum: [0, 0, -1.68] },
        { g: S.top(.34, { z: .35 }), renk: '#fff2c4', tur: 'parlak', konum: [0, 1.24, .15], donme: [-PI / 2, 0, 0] }, { g: S.halka(.34, .07), renk: ALTIN, tur: 'metal', konum: [0, 1.24, .15], donme: [-PI / 2, 0, 0] },
        { g: S.kutu(.52, .22, .52, .08), renk: '#c98a18', tur: 'metal', konum: [0, 1.12, -1.18], donme: [-.25, 0, 0] }
      ] },
      { ad: 'fitil', ust: 'namlu', mil: [0, 1.18, -1.22], yay: { uc: [0, .7, -.5], sert: 70, sonum: 5, guc: .8, sallan: .10, hiz: 3 }, g: [{ g: S.boru([[0, 1.10, -1.20], [.10, 1.60, -1.22], [-.14, 1.98, -1.46], [.10, 2.12, -1.86], [.02, 2.50, -2.00]], .12, .10, { seg: 18, kes: 8, r: t => .15 + .03 * Math.sin(t * 40) }), renk: ['#ffb52e', '#ffe27a'], tur: 'kumas' }, { g: S.top(.22), renk: ['#ff8a2a', '#fff2a0'], tur: 'isik', konum: [.02, 2.56, -2.02] }] },
      ...['L', 'R'].map((s, i) => { const x = i ? -1.42 : 1.42; return { ad: 'teker' + s, ust: 'kok', mil: [x, -.80, -.35], g: [{ g: S.halka(.60, .13, { seg: 22, kes: 8 }), renk: '#d8483e', tur: 'tahta', konum: [x, -.80, -.35], donme: [0, PI / 2, 0] }, { g: S.top(.20), renk: ALTIN, tur: 'metal', konum: [x * 1.04, -.80, -.35] }, ...[0, 1, 2].map(k => ({ g: S.kutu(.13, 1.14, .13, .05), renk: '#b03a38', tur: 'tahta', konum: [x, -.80, -.35], donme: [k * PI / 3, 0, 0] }))] }; })
    ]
  });

  /* ---------- ev 3: koca gemi — uzunluk x, önü +z; taban y=0 ---------- */
  const GX = 2.9, ust = t => 1.75 + .62 * Math.pow(Math.abs(t), 2.4) + (t < -.55 ? .28 : 0) * 0, en = t => 1.02 * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(t), 3.2)), .62) + .05;
  KABUK.gemi = () => KUKLA.kur({
    ad: 'kabuk_gemi', kontur: 3.4, nefes: 0,
    desen: `if(id>8.5&&id<9.5&&p.y>2.25){ vec2 q=vec2((p.x+1.9)/.76,(p.y-2.3)/.72), h=floor(q+vec2(gr(p.xy*2.)*.16,0.)); float n=mod(h.x+h.y*2.,6.); vec3 y=n<.5?R(255,96,112):n<1.5?R(255,168,82):n<2.5?R(255,222,92):n<3.5?R(112,212,130):n<4.5?R(78,178,240):R(166,118,232); vec2 f=abs(fract(q)-.5); y=mix(y,vec3(1.,.96,.88),step(.5,hs(h+3.))*step(.62,hs(h+9.))); c=y*(c*.35+.65); float e=max(f.x,f.y); c=mix(c,c*.72,step(.455,e)); c=mix(c,vec3(1.,.97,.9),step(.40,e)*step(e,.425)*step(.5,fract((f.x<f.y?q.x:q.y)*7.))); }`, parcalar: () => {
      const govde = yuzey(30, 16, (u, v) => { const t = u * 2 - 1, a = (v - .5) * PI, w = en(t), y1 = ust(t), y0 = .55 * Math.pow(Math.abs(t), 3.2); return [t * GX, y1 - (y1 - y0) * Math.pow(Math.max(0, Math.cos(a)), .62), -Math.sin(a) * w]; }, GX * 2, 3);
      const guverte = yuzey(20, 4, (u, v) => { const t = (u * 2 - 1) * .97; return [t * GX, ust(t) - .16, (v - .5) * 2 * en(t) * .96]; }, GX * 2, 2);
      const kenar = s => S.boru(Array.from({ length: 15 }, (_, i) => { const t = i / 7 - 1; return [t * GX, ust(t) + .02, s * en(t)]; }), .10, .10, { seg: 34, kes: 7 }), serit = S.boru(Array.from({ length: 15 }, (_, i) => { const t = (i / 7 - 1) * .985; return [t * GX, ust(t) - .52, en(t) * .97 + .03]; }), .07, .07, { seg: 34, kes: 6 });
      const yelken = yuzey(12, 16, (u, v) => { const x = (v - .5) * 2, w = 1.62 + .22 * (1 - u); return [x * w, 2.35 + u * 2.15 + .12 * Math.cos(x * 1.4) * (1 - u) * -1, .34 + .52 * Math.sin(PI * u) * (1 - x * x * .55)]; }, 2, 2), yArka = yuzey(12, 16, (u, v) => { const x = (.5 - v) * 2, w = 1.62 + .22 * (1 - u); return [x * w, 2.35 + u * 2.15 - .12 * Math.cos(x * 1.4) * (1 - u), .30 + .52 * Math.sin(PI * u) * (1 - x * x * .55)]; }, 2, 2);
      return [
        { ad: 'kok', ust: null, mil: [0, 0, 0] },
        { ad: 'tekne', ust: 'kok', mil: [0, .4, 0], g: [
          { g: govde, renk: ['#7a4030', '#a85f3c', '#c97f4a', '#e0a05c'], tur: 'tahta' }, { g: guverte, renk: '#e0b070', tur: 'tahta', cizgi: 0 }, { g: kenar(1), renk: '#e8443e', tur: 'boya' }, { g: kenar(-1), renk: '#e8443e', tur: 'boya' }, { g: serit, renk: ALTIN, tur: 'metal' },
          ...[-1.35, 0, 1.35].map(x => ({ g: S.halka(.23, .065, { seg: 18 }), renk: ALTIN, tur: 'metal', konum: [x, 1.30, en(x / GX) * .97 + .05], donme: [-.18, 0, 0] })), ...[-1.35, 0, 1.35].map(x => ({ g: S.boru([[x, 1.30, .7], [x, 1.34, en(x / GX) + .38]], .17, .19, { seg: 4, uc: .02 }), renk: ['#34356f', '#5058a8'], tur: 'metal' })),
          { g: S.top(.26, { y: 1.15 }), renk: ['#ffcf4a', '#fff6c0'], tur: 'isik', konum: [-2.62, 2.75, 0] }, { g: S.koni(.30, .26), renk: LACI, tur: 'metal', konum: [-2.62, 2.94, 0] }, { g: S.boru([[-2.62, 2.1, 0], [-2.62, 2.55, 0]], .07), renk: '#6a3a2c' },
          { g: S.boru([[2.5, 2.2, 0], [3.1, 2.6, 0], [3.75, 2.8, 0]], .13, .06), renk: ['#8f5432', AHSAP2], tur: 'tahta' }
        ] },
        { ad: 'direk', ust: 'tekne', mil: [0, 1.1, 0], yay: { uc: [0, 3, 0], sert: 60, sonum: 5, guc: .6 }, g: [
          { g: S.boru([[0, .9, 0], [0, 3, 0], [0, 5.3, 0]], .15, .09, { seg: 6 }), renk: ['#7a4030', AHSAP2], tur: 'tahta' }, { g: S.boru([[-1.75, 4.45, .28], [1.75, 4.45, .28]], .09), renk: AHSAP, tur: 'tahta' }, { g: S.boru([[-1.95, 2.32, .28], [1.95, 2.32, .28]], .09), renk: AHSAP, tur: 'tahta' },
          { g: S.tombul([[.30, 0], [.46, .06], [.52, .40], [.44, .40], [.38, .10], [0, .08]], 14, { keskin: true }), renk: ['#a8633a', AHSAP2], tur: 'tahta', konum: [0, 4.62, 0] },
          { g: yelken, renk: '#ffffff', tur: 'kumas' }, { g: yArka, renk: '#ffffff', tur: 'kumas' }
        ] },
        { ad: 'bayrak', ust: 'direk', mil: [0, 5.2, 0], yay: { uc: [1, 0, 0], sert: 30, sonum: 3, guc: 1, sallan: .22, hiz: 4 }, g: [{ g: yuzey(4, 8, (u, v) => [v * 1.0, 4.95 + u * .5 * (1 - v * .45) + .06 * Math.sin(v * 5), .10 * Math.sin(v * 6)]), renk: '#ff5a6e', tur: 'duz' }, { g: yuzey(4, 8, (u, v) => [(1 - v) * 1.0, 4.95 + u * .5 * (1 - (1 - v) * .45) + .06 * Math.sin((1 - v) * 5), .10 * Math.sin((1 - v) * 6) - .01]), renk: '#ff5a6e', tur: 'duz' }] }
      ];
    }
  });
  /* çapa ipi: kök üstte (0,0,0), aşağı sarkar; boy 2.2 + çapa */
  KABUK.capa = () => { const G = S.ag([
    { g: S.boru([[0, 0, 0], [.05, -.6, 0], [-.04, -1.2, 0], [0, -1.75, 0]], .11, .11, { seg: 22, kes: 8, r: t => .105 + .022 * Math.sin(t * 46) }), renk: ['#f0a838', '#ffdf80'], tur: 'kumas' },
    { g: S.halka(.19, .07), renk: ALTIN, tur: 'metal', konum: [0, -1.88, 0] }, { g: S.boru([[0, -2.0, 0], [0, -3.0, 0]], .12, .15), renk: ['#4e5596', '#8890cc'], tur: 'metal' }, { g: S.boru([[-.42, -2.24, 0], [.42, -2.24, 0]], .10), renk: '#8890cc', tur: 'metal' },
    { g: S.boru([[-.72, -2.52, 0], [-.52, -2.92, 0], [0, -3.12, 0], [.52, -2.92, 0], [.72, -2.52, 0]], .14, .14, { seg: 16, r: t => .08 + .10 * Math.sin(PI * t) }), renk: ['#5a62a8', '#9aa2dc'], tur: 'metal' }, { g: S.koni(.20, .34), renk: '#9aa2dc', tur: 'metal', konum: [.74, -2.62, 0], donme: [0, 0, -.25] }, { g: S.koni(.20, .34), renk: '#9aa2dc', tur: 'metal', konum: [-.74, -2.62, 0], donme: [0, 0, .25] }], { kalin: 3.2 }); return G; };

  /* dalga duvarı: yarım; ucu x=0, +x'e uzanır; öne (+z) kıvrılır */
  KABUK.dalga = (boy = 15) => {
    const pr = [[0, -1.5], [.5, -1.15], [1.05, -.75], [1.5, -.30], [1.78, .15], [1.76, .55], [1.52, .80], [1.34, .66], [1.36, .40], [1.1, .16], [.7, .20], [.3, .48], [0, .95]], cur = new THREE.SplineCurve(pr.map(p => new THREE.Vector2(p[0], p[1]))), a = new THREE.Color(), kat = u => { const x = u * boy; return Math.sqrt(kis(x / 1.5, .02, 1)) * (.94 + .06 * Math.sin(x * 1.7)); };
    const g = yuzey(MV.pc ? 90 : 64, 30, (u, v) => { const q = cur.getPoint(v), k = kat(u); return [u * boy, q.x * k, q.y * (.55 + .45 * k)]; }, 6, 2), L = [{ g, renk: (x, y, z, nx, ny, nz, c) => { const t = y / 1.8; c.set('#148fb4').lerp(a.set('#4fe0dc'), kis(t * 1.25, 0, 1)); const s = .5 + .5 * Math.sin(x * 2.3 + y * 5.5 + Math.sin(x * 1.1) * 2); if (z > .1) c.lerp(a.set('#a8fff0'), s > .72 ? .55 : 0); if (t > .86 || y < .12) c.set('#ffffff'); }, tur: 'parlak' }];
    for (let i = 0; i < 19; i++) { const x = .35 + i * (boy / 19), k = kat(x / boy); L.push({ g: S.top(.20 + .10 * (i * 7 % 5) / 5, { seg: 12 }), renk: ['#d4f4ff', '#ffffff'], konum: [x, 1.70 * k + .05 * (i % 3), .34 + .12 * (i % 2)], cizgi: .8 }); if (i % 2) L.push({ g: S.top(.20, { seg: 8, y: .6 }), renk: ['#d4f4ff', '#ffffff'], konum: [x, .08, .92], cizgi: .6 }); }
    return S.ag(L, { kalin: 3, isl: .7 });
  };
  KABUK.fincan = () => S.ag([{ g: S.tombul([[0, 0], [.42, .02], [.72, .30], [.84, .78], [.78, .80], [.62, .34], [0, .16]], 20), renk: ['#ffd0dc', '#ffffff'], tur: 'parlak' }, { g: S.halka(.82, .05, { seg: 24 }), renk: ALTIN, tur: 'metal', konum: [0, .79, 0], donme: [PI / 2, 0, 0] }, { g: S.halka(.25, .08), renk: '#ffe4ec', tur: 'parlak', konum: [.92, .46, 0] }, ...[0, 1, 2, 3, 4].map(i => ({ g: S.top(.11, { seg: 8 }), renk: '#ff6a8a', tur: 'parlak', konum: [Math.sin(i * 1.257) * .74, .48, Math.cos(i * 1.257) * .74] }))], { kalin: 3 });
  KABUK.semsiye = () => { const RG = ['#ff5a6e', '#fff4e0', '#ffc93d', '#fff4e0', '#4ac6d8', '#fff4e0', '#8fd45a', '#fff4e0'], n = 8, L = [{ g: S.boru([[0, 0, 0], [0, 3.5, 0]], .09), renk: '#fff0d0', tur: 'parlak' }, { g: S.top(.17), renk: ALTIN, tur: 'metal', konum: [0, 3.62, 0] }];
    for (let j = 0; j < n; j++) [0, 1].forEach(ic => L.push({ g: yuzey(8, 6, (u, v) => { const a = (j + (ic ? v : 1 - v)) / n * 2 * PI, q = u * 1.12, e = 1 + .07 * u * Math.cos((v - .5) * PI) - .05 * u; return [Math.sin(a) * Math.sin(q) * 2.3 * e, 3.5 - (1 - Math.cos(q)) * 1.7 - (ic ? .05 : 0), Math.cos(a) * Math.sin(q) * 2.3 * e]; }), renk: RG[j], tur: 'kumas', cizgi: ic ? 0 : 1 }));
    return S.ag(L, { kalin: 3.2 }); };
  KABUK.gulle = () => S.ag([{ g: S.top(.42), renk: ['#2c2d5e', '#5c64b0'], tur: 'metal' }, { g: S.top(.12, { z: .4 }), renk: '#ffffff', tur: 'duz', konum: [-.13, .20, .33], cizgi: 0 }], { kalin: 3 });
})();
