/* MÜREKKEP DAMLASI (kitap diyarı, yakın, küçük): tepesinde tüy kalem taşıyan zıplayan damla. Sahibi: y_kitap.
   Zıpladığı yerde 4 sn mürekkep izi bırakır (basan yavaşlar, kalp gitmez). Şişer, sıçrar, "pat" diye yayılır (r 1.4), sonra yerde yamyassı kalır → vur!
   Her vuruşta renk değiştirir; sis dağılınca gökkuşağı olur. */
(function () {
  'use strict'; if (!window.DUSMAN || !window.KUKLA) return;
  const S = SEKIL, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, max = Math.max, min = Math.min, kis = MV.kis, yum = MV.yum, yak = MV.yak, P = { x: 0, y: 0, z: 0 };
  const RENK = ['#5a48f0', '#1f9dff', '#12c2a4', '#ff5c9c', '#ff9628', '#46c94e'].map(r => new THREE.Color(r)), HEX = ['#5a48f0', '#1f9dff', '#12c2a4', '#ff5c9c', '#ff9628', '#46c94e'];

  /* ---------- yerdeki izler: hepsi tek çizim ---------- */
  const N = 26, IZ = []; let ag = null, oA, oB, oC, sira = 0;
  for (let i = 0; i < N; i++) IZ.push({ x: 0, y: 0, z: 0, r: 0, t: 9, sure: 0, yavas: false, renk: RENK[0], no: i, d: null });
  function izKur() {
    if (!ag) {
      const g = new THREE.InstancedBufferGeometry(), k = new THREE.PlaneGeometry(2, 2); g.setAttribute('position', k.attributes.position); g.setIndex(k.index); const oz = n => { const a = new THREE.InstancedBufferAttribute(new Float32Array(N * n), n); a.setUsage(THREE.DynamicDrawUsage); return a; };
      g.setAttribute('iA', oA = oz(4)); g.setAttribute('iB', oB = oz(4)); g.setAttribute('iC', oC = oz(1)); g.instanceCount = 0;
      const m = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, premultipliedAlpha: true, depthWrite: false, vertexShader: `in vec4 iA,iB; in float iC; out vec2 q; flat out vec4 b; flat out float s;
        void main(){ q=position.xy*1.25; b=iB; s=iC; vec4 v=viewMatrix*vec4(iA.x+q.x*iA.w,iA.y+.03,iA.z-q.y*iA.w,1.); gl_Position=projectionMatrix*v; vec4 z=projectionMatrix*vec4(v.xy,v.z+.08,1.); gl_Position.z=z.z/z.w*gl_Position.w; }`,
        fragmentShader: `precision highp float; in vec2 q; flat in vec4 b; flat in float s; out vec4 cikis;
        void main(){ float a=atan(q.y,q.x),l=length(q),r=.74+.10*sin(a*3.+s*5.)+.07*sin(a*5.-s*3.)+.05*sin(a*8.+s*9.),d=l-r; for(int i=0;i<4;i++){ float f=float(i)*1.57+s*2.3; d=min(d,length(q-vec2(cos(f),sin(f))*(.98+.08*sin(s*7.+f)))-(.06+.045*sin(s*11.+f*3.))); }
          float u=fwidth(d)+1e-4,A=clamp(.5-d/u,0.,1.); if(A*b.a<.004) discard; vec3 c=b.rgb; c=mix(c*.72,c,smoothstep(-.02,-.20,d)); c=mix(c,min(c*1.25+.16,1.),smoothstep(-.18,-.34,d+.10*sin(a+2.4)));
          float p1=length((q-vec2(-.26,.30))*vec2(.8,1.7))-.13; c=mix(c,vec3(1.),clamp(.5-p1/u,0.,1.)*.85); c=mix(c,vec3(1.),clamp(.5-(length(q-vec2(-.02,.42))-.045)/u,0.,1.)*.8); A*=b.a*.86; cikis=vec4(c*A,A); }` });
      m.toneMapped = false; ag = new THREE.Mesh(g, m); ag.name = 'murekkep_iz'; ag.renderOrder = 5; ag.frustumCulled = false;
    }
    if (!ag.parent) SAHNE.sahne.add(ag); return ag;
  }
  function iz(d, x, z, r, sure, yavas) { const e = IZ[sira++ % N]; e.x = x; e.z = z; e.y = SAVAS.yerY(x, z); e.r = r; e.t = 0; e.sure = sure; e.yavas = yavas; e.renk = RENK[d.M.rn]; e.no = sira * .73 % 9; izKur(); }
  function izAdim(dt) {
    let bas = null; const O = window.OYUNCU; for (let i = 0; i < N; i++) { const e = IZ[i]; if (e.t >= e.sure) continue; e.t += dt; if (e.yavas && O && e.t > .15 && e.t < e.sure - .4 && O.durum !== 'sahne' && O.durum !== 'dusuk' && Math.hypot(O.x - e.x, O.z - e.z) < e.r * .85) bas = e; }
    if (bas) { const k = Math.exp(-13 * dt), h = Math.hypot(O.vx || 0, O.vz || 0); O.vx *= k; O.vz *= k; if (h > .8 && (izAdim.t = (izAdim.t || 0) - dt) <= 0) { izAdim.t = .26; P.x = O.x; P.y = O.y + .08; P.z = O.z; if (window.EFEKT) EFEKT.patla(P, { tur: 'su', boy: .32, n: 4, renk: bas.renk }); } }
  }
  function izYaz() {
    if (!ag) return; let n = 0; for (let i = 0; i < N; i++) { const e = IZ[i]; if (e.t >= e.sure) continue; const g = min(1, e.t / .16), s = e.r * (g < 1 ? .3 + .82 * g : 1.12 - .12 * min(1, (e.t - .16) / .12)) * (1 - .25 * yum(e.sure - .7, e.sure, e.t)), a = 1 - yum(e.sure - .8, e.sure, e.t); oA.setXYZW(n, e.x, e.y, e.z, s); const c = e.renk; oB.setXYZW(n, Math.pow(c.r, .4545), Math.pow(c.g, .4545), Math.pow(c.b, .4545), a); oC.setX(n, e.no); n++; }
    ag.geometry.instanceCount = n; ag.visible = n > 0; oA.needsUpdate = oB.needsUpdate = oC.needsUpdate = true;
  }
  if (window.KAYIP && KAYIP.sistem) KAYIP.sistem('murekkep_iz', { sira: 28, guncelle: izAdim, herKare: izYaz, sifirla() { for (const e of IZ) e.t = e.sure = 0; izYaz(); } });

  /* gövde beyaza yakın boyanır, rengi buradan alır: yeni renk alttan yukarı dolar; yenilince gökkuşağı */
  const DESEN = `if(id>.5&&id<1.5){ float yk=p.y+.05*sin(p.x*11.+uBt*6.)+.05*gr(p.xz*6.); vec3 m=mix(uR1,uR2,1.-smoothstep(uRk-.05,uRk+.05,yk)); float g=fract(p.y*.80+.06*sin(p.x*4.+uBt*4.)-uBt*.35); vec3 gk=clamp(abs(fract(g+vec3(0.,.667,.333))*6.-3.)-1.,0.,1.); gk=mix(gk*gk,vec3(1.),.10); m=mix(m,gk,uGok); c*=m*mix(.78,1.12,smoothstep(.0,.95,p.y)); isl=.95;
      float bs=smoothstep(.55,.0,p.y+(gr(vec2(p.x*3.+p.z*2.,p.y*2.-uBt))-.5)*.5); c=mix(c,c*vec3(.62,.44,.92)+vec3(.07,.01,.15),uBuyu*bs*.55);
      vec2 h=vec2(atan(p.x,p.z)*3.4,p.y*9.); float r=hs(floor(h)), tw=max(0.,sin(uBt*7.+r*40.)); c=mix(c,vec3(1.,.88,1.),uBuyu*step(.84,r)*tw*tw*(1.-smoothstep(.10,.22,length(fract(h)-.5)))); }`;
  const kur = () => KUKLA.kur({
    ad: 'dus_murekkep', kontur: 3, isl: .6, u: { uBuyu: { value: 1 }, uBt: { value: 0 }, uGok: { value: 0 }, uRk: { value: 2 }, uR1: { value: new THREE.Color() }, uR2: { value: new THREE.Color() } }, desen: DESEN,
    parcalar: () => [
      { ad: 'dip', mil: [0, 0, 0] }, { ad: 'kok', ust: 'dip', mil: [0, 0, 0] },
      { ad: 'govde', ust: 'kok', mil: [0, .10, 0], g: { tur: 'parlak', g: S.hamur([
        { top: [0, .42, 0], r: [.45, .40, .42], renk: '#ffffff' }, { top: [0, .74, -.02], r: [.27, .24, .25], renk: '#ffffff', k: .26 }, { top: [.19, .08, .10], r: [.15, .09, .18], cift: true, renk: '#e8e8f4', k: .08 }], { k: .2, n: 15, gecis: .5, golge: .6 }) } },
      { ad: 'uc', ust: 'dip', mil: [0, .84, -.03], yay: { uc: [.04, .34, -.06], sert: 75, sonum: 4, guc: 1.5, sallan: .06, hiz: 3 }, g: { tur: 'parlak', cizgi: .9, g: S.boru([[0, .78, -.03], [.01, .95, -.04], [.05, 1.08, -.05], [.13, 1.16, -.05]], .19, .05, { kes: 9, seg: 7, r: t => .20 * (1 - t) + .055 }), renk: '#ffffff' } },
      { ad: 'tuy', ust: 'uc', mil: [-.05, .98, -.08], yay: { uc: [-.2, .6, -.1], sert: 60, sonum: 4, guc: 1.1, sallan: .07, hiz: 2.4 }, g: [{ g: S.yaprak(.30, .74, .75, { kalin: .16, seg: 7, kes: 6, uc: .62 }), konum: [-.10, 1.02, -.10], donme: [-.55, .5, .42], renk: ['#ffd98a', '#fff6e0', '#ffffff'], tur: 'yaprak', cizgi: .9 }, { g: S.boru([[-.02, .88, -.06], [-.07, 1.0, -.09], [-.12, 1.10, -.11]], .028, .024, { kes: 5, seg: 3 }), renk: '#ffcf4a', tur: 'metal', cizgi: .6 }] },
      { ad: 'kol', cift: true, ust: 'govde', mil: [.38, .42, .08], yay: { uc: [.2, -.1, .05], sert: 80, sonum: 6, guc: 1.2 }, g: { tur: 'parlak', g: S.hamur([{ kap: [[.36, .42, .08], [.50, .33, .14]], r0: .075, r1: .075, renk: '#ffffff' }, { top: [.54, .30, .16], r: .10, renk: '#ffffff' }], { k: .06, n: 7 }) } }],
    yuz: { ust: 'govde', goz: [[.170, .66, .290], .170], egim: .58, acik: .20, tur: 'yuvarlak', iris: '#3a2f9a', irisBoy: .76, ten: '#8a7cff', ag: [0, .44, .405], agEn: .13, agEgim: .25, gulus: .8, yanak: [[.31, .47, .29], .11], yanakRenk: '#ff8fc0' }
  });
  function yay(M, a, h, sert, son, dt) { const v = a + 'V'; M[v] = ((M[v] || 0) + (h - M[a]) * sert * dt) * Math.exp(-son * dt); M[a] += M[v] * dt; return M[a]; }
  function boya(d, n) { const M = d.M, u = d.kk.u; u.uR1.value.copy(RENK[M.rn]); M.rn = n % RENK.length; u.uR2.value.copy(RENK[M.rn]); M.rk = -.1; d.renkVur = HEX[M.rn]; }
  DUSMAN.tanim('murekkep', {
    can: 50, hiz: 2.6, r: .5, boy: 1.15, agir: .1, sinif: 'yakin', mesafe: 2, renkPuf: '#d9b8ff', tacY: 1.05, dost: { hal: 'ziplar' },
    kur(d) { d.M = { rn: 0 }; d.kk = kur(); d.grup.add(d.kk.grup); }, isit: () => [izKur()], bosalt() { if (ag) { ag.removeFromParent(); ag.geometry.dispose(); ag.material.dispose(); ag = null; } for (const e of IZ) e.t = e.sure = 0; },
    basla(d) { d.kk.sifirla(); const u = d.kk.u; u.uBuyu.value = 1; u.uGok.value = 0; Object.assign(d.M, { rn: 0, rk: 2, y: 0, ez: 1, ezV: 0, f: d.rnd() * 6, bek: .1 + d.rnd() * .3, hav: 0, say: d.rnd() < .5 ? 0 : 1, yas: 0, ax: 0, rz: 0, pat: false, yy: 0 }); u.uR1.value.copy(RENK[0]); u.uR2.value.copy(RENK[0]); d.parca = 'su'; d.parcaRenk = undefined; d.renkVur = HEX[0]; izKur(); },
    vuruldu(d) { boya(d, d.M.rn + 1); },
    /* zıplaya zıplaya gezer; indiği yere (iki inişte bir) iz bırakır */
    gez(d, dt) {
      const M = d.M, H = d.hedef; if (M.hav > 0) {
        M.hav -= dt; d.git(M.hx, M.hz, M.hh); const p = 1 - max(0, M.hav) / .40; M.y = sin(PI * p) * (.42 + .05 * M.hh);
        if (M.hav <= 0) { M.y = 0; M.ezV = -7; d.vx *= .15; d.vz *= .15; M.bek = .20 + d.rnd() * .22; P.x = d.x; P.y = d.y + .05; P.z = d.z; if (++M.say % 2 === 0) iz(d, d.x, d.z, .62 * (d.seckin ? 1.35 : 1), 4, true); if (window.EFEKT) EFEKT.toz(P, { boy: .26, n: 4, renk: HEX[M.rn] }); }
      } else {
        d.don(H.yon, 9); if ((M.bek -= dt) > 0) return; const a = H.yon + PI + (d.rnd() - .5) * (H.uzaklik > 4 ? .7 : 2.2), m = 1.9 + d.rnd() * .9, x = H.x + sin(a) * m, z = H.z + cos(a) * m, u = Math.hypot(x - d.x, z - d.z); M.hx = x; M.hz = z; M.hh = kis(u / .36, 1.2, d.tanim.hiz * 2.1 * ZORLUK.hiz()); M.hav = .40; M.ezV = 6; SAVAS.ses('zipla', { guc: .22, hiz: 1.5, ara: .12 });
      }
    },
    saldirilar: [{
      ad: 'pat', menzil: [0, 3], uyari: 1, sure: .46, acik: 1.6, bekle: 2.2, kilit: .7, isaret: { tur: 'daire', r: 1.4, hedefte: true },
      basla(d) { d.M.hav = 0; d.M.pat = false; d.vurdu = false; if (window.SES && SES.cal) SES.cal('y_murekkep', { guc: .7, x: d.x, ara: .2 }); },
      uyar(d) { const n = d.nisan, ux = n.x - d.x, uz = n.z - d.z, u = Math.hypot(ux, uz); if (!d.kilitli && u > 2.8) { n.x = d.x + ux / u * 2.8; n.z = d.z + uz / u * 2.8; } },
      yap(d, p, dt) {
        const M = d.M, k = .80; if (d.ilk) { M.x0 = d.x; M.z0 = d.z; SAVAS.ses('zipla', { guc: .6, hiz: 1.1 }); }
        if (p < k) { const e = p / k; d.x = M.x0 + (d.nisan.x - M.x0) * e; d.z = M.z0 + (d.nisan.z - M.z0) * e; M.y = sin(PI * e) * 1.35; SAVAS.it(d, d.r); }
        else if (!M.pat) { M.pat = true; M.y = 0; const r = 1.4 * (d.seckin ? 1.2 : 1); P.x = d.x; P.y = d.y + .1; P.z = d.z; if (window.EFEKT) { EFEKT.patla(P, { tur: 'su', boy: 1.1, n: 16, renk: HEX[M.rn] }); EFEKT.halka(P, { boy: r, yatik: true, renk: HEX[M.rn], sure: .35 }); } SAVAS.ses('vurYumusak', { guc: .9, hiz: .6 }); iz(d, d.x, d.z, r, 2.1, false); d.vurdu = d.vurKutu({ bicim: { tur: 'daire', x: d.x, z: d.z, r }, itme: 1.4 }) > 0; }
      },
      acikta(d, p, dt) { if (p < .84) { const h = kis(Math.atan2(sin(d.yon), cos(d.yon)), -.6, .6), f = Math.atan2(sin(h - d.yon), cos(h - d.yon)); d.yon += f * min(1, dt * 9); } }, // yayılınca şaşkın gözleri bize bakar
      bitir(d) { d.M.y = 0; d.M.pat = false; d.M.bek = .25; }
    }],
    yenildi(d) { d.M.pat = false; d.M.hav = 0; P.x = d.x; P.y = d.y + .6; P.z = d.z; if (window.EFEKT) EFEKT.toz(P, { renk: '#c79bff', boy: .8, n: 9 }); },
    canlan(d, dt) {
      const M = d.M, k = d.kk, p = k.p, y = k.yuz, st = d.durum, q = d.p || 0, t = d.t || 0, u = k.u, yen = st === 'yenildi', ser = st === 'sersem' && d.sersemSn > .4, hz = kis(d.hizO || 0, 0, 1); let ez = 1, yas = 0, ax = 0, rz = 0, kol = .15, el = 0, bx = 0, by = 0, sert = 230, son = 9, ys = 13;
      u.uBt.value = (u.uBt.value + dt * .5) % 50; u.uBuyu.value = yak(u.uBuyu.value, yen ? 0 : 1, 6, dt); u.uGok.value = yak(u.uGok.value, yen ? 1 : 0, 7, dt); M.rk = min(2, M.rk + dt * 7); u.uRk.value = M.rk; M.f += dt * (4 + 6 * hz);
      u.uTen.value.copy(M.rk > .5 ? u.uR2.value : u.uR1.value); if (yen) u.uTen.value.setHSL((((.66 * .80 - u.uBt.value * .35 + .06 * sin(u.uBt.value * 4)) % 1) + 1) % 1, .85, .5); u.uTen.value.offsetHSL(0, 0, .07);
      if (st === 'uyari') { const g = yum(0, .3, q), e = yum(.8, .96, q); ez = 1 - .40 * g + .85 * e; rz = sin(t * (20 + 24 * q)) * .09 * g * (1 - e); kol = -.4 * g + 2.2 * e; by = .3; y.hal('saskin').agiz(.25).gulus(.8); M.sis = 1 + .20 * g * (1 - e); }
      else if (st === 'saldiri') { if (M.pat) { yas = 1; ys = 40; } else { ez = q < .4 ? 1.35 : 1.0; ax = q * .5; } kol = 2; y.hal('sevinc'); sert = 320; }
      else if (st === 'acik') { const e = yum(.84, 1, q); yas = 1 - e; ys = e > 0 ? 24 : 40; ez = 1 + .3 * sin(PI * e); y.hal('sersem').gulus(.5); kol = .4 + sin(t * 9) * .3; rz = sin(t * 6) * .05; }
      else if (ser) { rz = sin(t * 6) * .16; ez = .86 + .05 * sin(t * 11); y.hal('sersem'); }
      else if (yen) { ez = 1 + .09 * sin(t * 13); rz = sin(t * 7.5) * .10; el = d.puf ? 1 : 0; kol = d.puf ? .5 : 2; y.hal(d.puf ? 'sevinc' : 'saskin').gulus(1); }
      else if (st === 'dogus') { ez = 1 + .5 * sin(q * 10) * (1 - q); y.hal('saskin'); }
      else { if (!d.uyanik || d.altin) M.y = abs(sin(M.f * .9)) * .30 * hz; ez = 1 + .035 * sin(M.f) + (M.y > .06 ? .14 : 0); ax = M.y > .06 ? .14 : 0; kol = .15 + min(1.4, M.y * 3); y.hal('dur'); bx = sin(d.omur * 1.4) * .4; }
      if (st !== 'uyari') M.sis = 1; if (st === 'sersem' || yen) M.y = yak(M.y, 0, 14, dt);
      const g = min(dt, .034); yay(M, 'ez', ez, sert, son, g); M.ez = kis(M.ez, .45, 1.7); M.yas = yak(M.yas, yas, ys, dt); M.ax = yak(M.ax, ax, 14, dt); M.rz = yak(M.rz, rz, 22, dt); M.sw = yak(M.sw || 1, M.sis, 14, dt);
      const a = M.yas, tit = a * .05 * sin(t * 13), sy = M.ez * (1 - a * .72) * (1 + tit * 2), w = (1 / Math.sqrt(max(.3, M.ez)) * (1 - a) + a * (1.62 - tit)) * M.sw; p.kok.scale.set(w, sy, w); p.dip.position.y = M.y + a * .06; p.dip.rotation.set(M.ax - .32 + .04 * a, 0, M.rz); // yüzü hafif yukarı: ağzı da görünür
      /* yamyassıyken gözler kurbağa gözü gibi üstte durur, tepe ucu ve tüy ezilmez */
      for (let i = 0; i < 2; i++) { const z = p['goz' + i], i0 = z.userData.ilk; z.scale.set(1 + (1 / w - 1) * a, 1 + (1 / sy - 1) * a, 1 + (1 / w - 1) * a); z.position.set(i0.x, i0.y + a * (.33 / sy - .10 - i0.y), i0.z + a * (.20 / w - i0.z)); }
      const uy = p.uc.userData.ilk, uw = 1 + (w - 1) * .6 * (1 - a) - .12 * a; p.uc.scale.set(uw, kis(1 + (sy - 1) * .5 * (1 - a), .8, 1.25), uw); p.uc.position.set(uy.x * w, uy.y * sy - .02 * a, uy.z * w - .16 * a); p.uc.rotation.z = a * (.3 + .12 * sin(t * 8)); // uç ve tüy gövdeyle birlikte ezilmez, uzamaz
      p.kolL.rotation.z = kol + (2.1 + sin(t * 16) * .55 - kol) * el; p.kolR.rotation.z = -kol; const ks = 1 + (1 / sy * .6 - 1) * a * .5; p.kolL.scale.set(1, ks, 1); p.kolR.scale.set(1, ks, 1); y.bak(bx, by);
    }
  });
})();
