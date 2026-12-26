/* Yelhan karşılaşması: "Hortumdan sıyrıl, durduğu anda yetiş". Beden: dev_yelhan.js. Sahibi: s_yelhan.
   Döngü (X.hal): kos (kenarda dört nala) → hazir (toynağıyla eşeler, yerde uzun çizgi) → hucum → kay → kokla (durur, altın halka: yanına varan yakalar) → zayıf an → [savur] → kos
   Evre 1: tek hortum, uzun duruş. Evre 2: koştuğu yerde YEL YOLU kalır (Feza ×1,7), 3 hortum, yele savruluşu. Evre 3: yakalayınca sırtına biner, yedi sis kümesini biçer.
   Hiçbir şey yapılmazsa: at hep koşar, koklar, hapşırıp gider; sisi hiç azalmaz. */
(function () {
  'use strict';
  if (!window.DEV || !window.YELHAN) return;
  const PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, hyp = Math.hypot, at2 = Math.atan2, kis = MV.kis, yak = MV.yak, yum = MV.yum, kar = MV.kar;
  const P = { x: 0, y: 0, z: 0 }, EO = {}, v1 = new THREE.Vector3(), v2 = new THREE.Vector3(), OLCEK = .66, GERI = -.9, KUME = 7, ARA = 2.1;
  const nk = (x, y, z) => { P.x = x; P.y = y; P.z = z; return P; }, ef = (ad, v, o) => { if (window.EFEKT && EFEKT[ad]) EFEKT[ad](v, o); }, ses = (ad, o) => SAVAS.ses(ad, o), O = () => window.OYUNCU, sar = a => SAVAS.sar(a);
  let X = null;
  if (window.HAREKET && HAREKET.savasPoz) try {
    const otur = { alx: .62, aly: -.42, alz: .30, arx: .62, ary: -.42, arz: .30, bas: 0 };
    HAREKET.savasPoz('yelhan_bin', { sure: .52, dongu: true, tam: true }, [[0, Object.assign({ ky: 0, gpit: .12, lx: .10, ly: -.18, lz: .62, rx: .52, ry: .52, rz: .30, gul: .9 }, otur)], [.26, { ky: .035, gpit: .20, ry: .62 }], [.52, { ky: 0, gpit: .12, ry: .52 }]]);
    HAREKET.savasPoz('yelhan_bic', { sure: .36, temas: .10, tam: true }, [[0, Object.assign({ gyaw: -.5, lx: .10, ly: -.18, lz: .62, rx: .75, ry: .75, rz: -.15, gul: 1, cene: .4 }, otur)], [.12, Object.assign({ gyaw: .45, rx: .15, ry: -.05, rz: .95 }, otur)], [.24, Object.assign({ gyaw: .6, rx: -.35, ry: -.25, rz: .7 }, otur)], [.36, Object.assign({ gyaw: 0, rx: .52, ry: .52, rz: .30 }, otur)]]);
  } catch (e) { KAYIP.hata('yelhan poz', e); }

  /* ---------- yel yolu: yerde akan ışıklı rüzgâr şeridi ---------- */
  function yolKur() {
    const g = new THREE.PlaneGeometry(1, 1, 1, 24).rotateX(-PI / 2).translate(0, 0, .5), u = { uZ: { value: 0 }, uG: { value: 0 }, uB: { value: new THREE.Vector2(3, 10) } };
    const m = new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, vertexShader: 'uniform vec2 uB; varying vec2 vQ; void main(){ vQ=vec2(position.x*uB.x,position.z*uB.y); gl_Position=projectionMatrix*modelViewMatrix*vec4(position.x*uB.x,position.y,position.z*uB.y,1.); }',
      fragmentShader: `uniform float uZ,uG; uniform vec2 uB; varying vec2 vQ; float h(float n){ return fract(sin(n*91.7)*4731.3); }
      void main(){ float k=abs(vQ.x)/(uB.x*.5), ke=1.-smoothstep(.72,1.,k), uc=smoothstep(0.,1.2,vQ.y)*(1.-smoothstep(uB.y-1.4,uB.y,vQ.y)); if(vQ.y>uB.y*uG*1.15) discard;
        float s=vQ.x*3.4+sin(vQ.y*.8-uZ*2.)*.35, b=floor(s), f=abs(fract(s)-.5)*2., y=fract(vQ.y*.16-uZ*(.95+.5*h(b))+h(b*3.1)); float ci=smoothstep(.55,.2,f)*smoothstep(0.,.55,y)*smoothstep(1.,.86,y);
        float ok=fract((vQ.y-abs(vQ.x)*-.9)/2.6-uZ*1.7), oy=smoothstep(.0,.06,ok)*smoothstep(.24,.15,ok)*smoothstep(.62,.5,k);
        vec3 c=mix(vec3(.36,.86,.84),vec3(1.,.98,.86),max(ci,oy)); float a=ke*uc*(.26+.5*ci+.55*oy)*min(1.,uG*1.4); gl_FragColor=vec4(c,a);
        #include <colorspace_fragment>
      }` });
    const M = new THREE.Mesh(g, m); M.frustumCulled = false; M.renderOrder = 2; M.visible = false; return M;
  }

  function isr(o) { isrBit(); if (window.ISARET) { o.y = X.y0; X.isr = ISARET.goster(o); } }
  function isrBit() { if (X.isr) { X.isr.bitir(); X.isr = null; } }
  function hal(ad) { X.hal = ad; X.ht = 0; X.ilk = true; }
  function ruzgar(x, y, z, n, boy) { EO.boy = boy; EO.n = n; EO.renk = '#ffb25a'; ef('yaprak', nk(x, y, z), EO); EO.renk = undefined; }

  /* at doğal döner: hedefe doğru sınırlı hızla kıvrılarak koşar */
  function sur(d, hx, hz, v, don, dt) { const f = sar(at2(hx - d.x, hz - d.z) - d.yon); d.yon = sar(d.yon + kis(f, -don * dt, don * dt)); X.v = yak(X.v, v, 5, dt); d.x += sin(d.yon) * X.v * dt; d.z += cos(d.yon) * X.v * dt; X.h.hiz = X.v; return hyp(hx - d.x, hz - d.z); }
  function basSec(d) { // koşuya başlanacak kenar: Feza'dan uzak, hep ekranın üst yarısı
    const o = O(), R = X.R, L = [[-.84, -.12], [.84, -.12], [-.68, -.62], [.68, -.62], [0, -.9]]; let en = -1, ep = -1; for (let i = 0; i < L.length; i++) { const x = X.cx + L[i][0] * R, z = X.cz + L[i][1] * R, uf = hyp(x - o.x, z - o.z), ud = hyp(x - d.x, z - d.z); let p = d.rnd() * 4 + min(uf, 9) - max(0, uf - 12.5) * 2 - max(0, o.z - z - 6.5) * 1.6 - (ud < 3.5 ? 5 : 0) - ud * .25; if (uf < 5) p -= 12; if (p > ep || en < 0) { ep = p; en = i; } }
    X.kx = X.cx + L[en][0] * R; X.kz = X.cz + L[en][1] * R;
  }
  function sonBul(d, a) { // çizginin sonu: Feza'yı geçer, alanın içinde kalır
    const o = O(), R = X.R * .78, uf = hyp(o.x - d.x, o.z - d.z); let u = max(8, uf + 2.2); while (u > uf + .6 && u > 5) { const x = d.x + sin(a) * u - X.cx, z = d.z + cos(a) * u - X.cz; if (hyp(x, z * 1.25) < R) break; u -= .4; } while (u < 17) { const x = d.x + sin(a) * (u + .4) - X.cx, z = d.z + cos(a) * (u + .4) - X.cz; if (hyp(x, z * 1.25) >= R) break; u += .4; } return u;
  }

  /* ---------- hortumlar ---------- */
  function hortumKur(d) { const m = YELHAN.hortum({ boy: 5.4, r: 1.75 }); m.guc(0); d.sahneGrup.add(m.grup); return { m, ac: 0, x: 0, z: 0, faz: d.rnd() * 6, dog: 0, bek: 0, is: null }; }
  function hortumDog(i) { const q = X.H[i], d = X.d; if (q.dog) return; q.dog = 1; q.t = 0; q.x = d.x + sin(d.yon) * 3; q.z = d.z + cos(d.yon) * 3; q.bek = 0; ses('ruzgar', { guc: .7 }); }
  function hortumAdim(d, dt) {
    const o = O(), sakin = d.durum === 'zayif' || /^(gelis|gecis|bitiris|dostluk|bitti|bekle)$/.test(d.durum), bin = X.hal === 'bin', say = bin ? 2 : d.durum === 'bitiris' || d.durum === 'gelis' ? 0 : d.evre === 1 ? 1 : (d.evre === 2 ? 3 : 2) - (d.yardimDuzey >= 2 ? 1 : 0);
    for (let i = 0; i < X.H.length; i++) {
      const q = X.H[i]; if (q.bek > 0) q.bek -= dt; const var_ = q.dog && i < say && q.bek <= 0, g = !var_ || bin && X.b.f !== 1 ? 0 : sakin ? .32 : 1; q.ac = yak(q.ac, g, g > q.ac ? 1.6 : 4, dt); q.m.guc(q.ac); q.t = (q.t || 0) + dt;
      if (bin) { if (X.b.f === 1) { const a = X.b.h0 + i * PI, s = i % 2 ? 1 : -1; q.x = yak(q.x, X.cx + sin(a) * (X.rx + s * 1.5), 2.5, dt); q.z = yak(q.z, X.bz + cos(a) * (X.rz + s * 1.5), 2.5, dt); } }
      else if (q.dog && !sakin) { // geniş kıvrımlarla gezer, Feza'ya usulca yaklaşır
        const t = X.t * .55 + q.faz, w = X.R * .62, hx = X.cx + sin(t + i * 2.1) * w * .8 + (o.x - X.cx) * .35, hz = X.cz + .8 + sin(t * 1.7 + i) * w * .6 + (o.z - X.cz) * .3, dx = hx - q.x, dz = hz - q.z, u = hyp(dx, dz) || 1, v = min(u * 1.5, d.evre === 1 ? 1.9 : 2.3); q.x += dx / u * v * dt; q.z += dz / u * v * dt;
        for (let j = 0; j < i; j++) { const w2 = X.H[j], ex = q.x - w2.x, ez = q.z - w2.z, e = hyp(ex, ez) || 1; if (e < 3.6) { q.x += ex / e * dt * 2; q.z += ez / e * dt * 2; } }
      }
      q.m.grup.position.set(q.x, X.y0, q.z); q.m.guncelle(dt); if (window.EFEKT && EFEKT.golge) EFEKT.golge('yelH' + i, q.x, q.z, .8 * q.ac);
      const teh = var_ && !sakin && !bin && q.ac > .45; if (teh && !q.is && window.ISARET) q.is = ISARET.goster({ tur: 'daire', x: q.x, z: q.z, r: 1.0, y: X.y0, anlam: 'kac', sure: 0 }); if (!teh && q.is) { q.is.bitir(); q.is = null; } if (q.is) { q.is.x = q.x; q.is.z = q.z; q.is.p = .35; }
      if (q.ac > .5 && Math.floor(q.t * 5) !== Math.floor((q.t - dt) * 5)) { EO.boy = .5; EO.n = 2; EO.renk = '#f2dca0'; ef('toz', nk(q.x, X.y0 + .1, q.z), EO); EO.renk = undefined; }
      if (teh && q.ac > .85 && hyp(q.x - o.x, q.z - o.z) < 1.15 && /^(serbest|vurus|saskin)$/.test(o.durum)) savrul(q);
      if (bin && X.b.f === 1 && q.ac > .8 && !(X.b.don > 0) && hyp(q.x - d.x, q.z - d.z) < 1.75) { X.b.don = 1; X.b.don0 = d.yon; q.bek = 2.6; X.b.takil++; ses('ruzgar', { guc: 1 }); ses('boing', { guc: .7 }); ses('gulme', { guc: .7 }); ruzgar(d.x, X.y0 + 2.5, d.z, 14, 1.8); }
    }
  }
  function savrul(q) { // havada bir tur, yumuşak iniş
    const o = O(), a = at2(X.cx - q.x, X.cz + 1 - q.z) + (X.d.rnd() - .5) * .8; if (!o.vurul({ guc: 1, itme: 0, yon: a, kaynak: X.d })) return; q.bek = 1.8; X.savSay++; ses('ruzgar', { guc: 1 }); ses('boing', { guc: .6, hiz: 1.2 }); ruzgar(o.x, X.y0 + 1.2, o.z, 12, 1.4); if (o.can > 0) o.tasi({ x: q.x + sin(a) * 3.2, z: q.z + cos(a) * 3.2, yay: 2.6, sn: 1.05 });
  }

  /* ---------- yel yolu ---------- */
  function yolAc(x, z, yon, boy) { const Y = X.yol; Y.x = x; Y.z = z; Y.yon = yon; Y.boy = boy; Y.ac = 1; Y.M.position.set(x, X.y0 + .07, z); Y.M.rotation.y = yon; Y.M.material.uniforms.uB.value.set(Y.en, boy); Y.M.material.uniforms.uG.value = 0; ses('ruzgar', { guc: .8 }); }
  function yolAdim(d, dt) {
    const Y = X.yol, u = Y.M.material.uniforms; u.uZ.value = (u.uZ.value + dt) % 600; u.uG.value = yak(u.uG.value, Y.ac, Y.ac ? 5 : 4, dt); Y.M.visible = u.uG.value > .02; Y.icinde = false; if (!Y.ac) return;
    const o = O(), s = sin(Y.yon), c = cos(Y.yon), dx = o.x - Y.x, dz = o.z - Y.z, i = dx * s + dz * c, y = abs(dx * c - dz * s); if (i < 0 || i > Y.boy || y > Y.en / 2 + .1 || !/^(serbest|vurus)$/.test(o.durum)) return;
    const g = GIRDI.yurume; if (!g || g.guc < .25 || o.vx * s + o.vz * c < .5) return; Y.icinde = true; const k = o.hizTaban * .75 * dt; o.x += s * k; o.z += c * k; X.yelT = (X.yelT || 0) + dt;
    if (Math.floor(X.t * 9) !== Math.floor((X.t - dt) * 9)) { EO.boy = .4; EO.n = 2; EO.renk = '#dffcf4'; ef('toz', nk(o.x - s * .5, X.y0 + .3, o.z - c * .5), EO); EO.renk = undefined; }
  }

  /* ---------- sırtta ---------- */
  function binBas(d) {
    const o = O(); isrBit(); X.yol.ac = 0; hal('bin'); X.b = { f: 0, t: 0, x0: o.x, y0: o.y, z0: o.z, n: 0, vT: 0, u: 0, don: 0, takil: 0, h0: 0, son: 0 }; o.kilitle(true); o.dokunulmaz = true; o.anim('yuvarlan', { cabuk: .8 }); X.h.poz('dinle'); X.h.bak(null); ses('zipla', { guc: 1 }); ses('kisne', { guc: .8 }); ses('s_yelhan', { guc: .8 }); if (window.YOLDAS && YOLDAS.emir) YOLDAS.emir('sevin');
    for (let i = 0; i < 3; i++) { X.H[i].dog = 1; X.H[i].bek = .6; } for (let i = 0; i < X.S.length; i++) X.S[i].ac = 0;
  }
  function kumeKoy(s, a) { s.a = sar(a); s.u = (X.b.n + s.no) % 2 ? 1.5 : -1.5; s.x = X.cx + sin(s.a) * (X.rx + s.u); s.z = X.bz + cos(s.a) * (X.rz + s.u); s.ac = 1; s.g = 0; }
  /* yeni küme hep öteki kümenin bir ARA ilerisinde: çocuk tek tek, sırayla biçer (biniş ~12 sn) */
  function sonrakiYer(s, a) { for (let i = 0; i < 3; i++) if (X.S[i] !== s && X.S[i].ac) return X.S[i].a + ARA; return a + ARA; }
  function sirt() { X.h.nokta('sagri', v2); X.h.nokta('sirt', v1); return v1.lerp(v2, .62); }
  function otur(dt, yonEk) { const o = O(), d = X.d; sirt(); o.x = v1.x; o.z = v1.z; o.y = v1.y - .16; o.yon = d.yon + (yonEk || 0); feza(); }
  function feza() { const o = O(); if (o.k) { o.k.grup.position.set(o.x, o.y, o.z); o.k.grup.rotation.y = o.yon; o.k.grup.visible = true; } }
  function binAdim(d, dt) {
    const b = X.b, o = O(), h = X.h; b.t += dt; if (KAMERA.cerceve) { const yat = MV.en > MV.boy; KAMERA.cerceve({ x: X.cx + (yat ? 1.3 : 0), z: X.bz - (yat ? .3 : 1.5), y: X.y0 + 1.2, boy: yat ? 17 : 24, sure: .8 }); }
    if (b.f === 0) { // sıçrayıp biner
      const k = min(1, b.t / .75), e = yum(0, 1, k); sirt(); o.x = kar(b.x0, v1.x, e); o.z = kar(b.z0, v1.z, e); o.y = kar(b.y0, v1.y - .16, e) + sin(PI * k) * 2.2; o.yon = at2(v1.x - b.x0, v1.z - b.z0); feza();
      if (k >= 1) { b.f = 1; b.t = 0; o.anim('yelhan_bin'); h.esinti = .22; h.poz('dortnal'); X.v = 3; b.h0 = at2((d.x - X.cx) / X.rx, (d.z - X.bz) / X.rz) + 1.6; ses('kisne', { guc: 1 }); if (window.ARAYUZ && ARAYUZ.parlat) ARAYUZ.parlat('kilic'); EO.boy = 1; EO.n = 10; ef('altin', nk(o.x, o.y + .8, o.z), EO); for (let i = 0; i < 2; i++) kumeKoy(X.S[i], b.h0 + i * ARA); }
      return;
    }
    if (b.f === 1) {
      const a = at2((d.x - X.cx) / X.rx, (d.z - X.bz) / X.rz), g = GIRDI.yurume, st = g && g.guc > .2 ? kis(g.x * sin(a) + g.z * cos(a), -1, 1) * 1.8 : 0; b.u = yak(b.u, st, 5, dt); b.son += dt; const ah = a + .62, sp = (b.son > 8 ? 6.2 : 8.6) * (b.don > 0 ? .35 : 1);
      if (b.don > 0) { b.don -= dt / .9; const y = X.yaw; X.yaw = b.don > 0 ? yum(0, 1, 1 - b.don) * 2 * PI : 0; } h.poz('dortnal'); sur(d, X.cx + sin(ah) * (X.rx + b.u), X.bz + cos(ah) * (X.rz + b.u), sp, 3.6, dt);
      otur(dt, X.yaw);
      /* kılıç: yakındaki kümeyi biçer */
      const T = GIRDI.tus.kilic; if (b.vT > 0) b.vT -= dt; if (T && (T.yeni || T.basili) && b.vT <= 0) { b.vT = .4; o.anim('yelhan_bic'); b.animT = .36; ses('savur', { guc: .9, hiz: 1 + b.n * .05 }); SAVAS.hilal({ x: o.x, y: o.y, z: o.z, h: .7, yon: o.yon, r: 3, ic: .45, aci: 3.4, renk: '#ffe27a', sure: .28, ters: b.n % 2 ? 1 : -1, bagli: o }); b.kes = .16; }
      if (b.animT > 0 && (b.animT -= dt) <= 0) o.anim('yelhan_bin');
      if (b.kes > 0) { b.kes -= dt; for (let i = 0; i < 3; i++) { const s = X.S[i]; if (s.ac && s.g > .5 && hyp(s.x - o.x, s.z - o.z) < 3.3) { kumeBic(d, s, a); break; } } }
      if (b.f !== 1) return;
      for (let i = 0; i < 3; i++) { const s = X.S[i]; if (s.ac && sar(s.a - a) < -.55 && sar(s.a - a) > -1.4) kumeKoy(s, sonrakiYer(s, a)); }
      return;
    }
    /* son: ortaya gelir, bize döner, şaha kalkar; sis yelesinden uçar */
    if (b.f === 2) { const u = sur(d, X.cx + .8, X.cz + 1.6, 7, 4.5, dt); X.yaw = 0; otur(dt); if (u < 1.6 || b.t > 2.2) { b.f = 3; b.t = 0; h.poz('saldiri2_hazir'); X.v = 0; ses('kisne', { guc: 1 }); ses('s_yelhan', { guc: 1 }); } return; }
    d.yon = sar(d.yon + sar(-1.15 - d.yon) * min(1, 7 * dt)); otur(dt); if (b.t > .75 && !b.bit) { b.bit = 1; h.nokta('yele', v1); EO.boy = 2.6; ef('sisCoz', nk(v1.x, v1.y, v1.z), EO); ses('dusDagil', { guc: 1 }); ses('sihir', { guc: .8 }); } if (b.t > 1.35) d.evreBitir();
  }
  function kumeBic(d, s, a) {
    const b = X.b; s.ac = 0; b.n++; b.son = 0; X.kume = b.n; d.can = max(.5, X.can3 * (1 - b.n / KUME)); EO.boy = 1.5; ef('sisCoz', nk(s.x, s.y, s.z), EO); EO.boy = 1; EO.n = 12; EO.renk = '#ffd23a'; ef('kivilcim', nk(s.x, s.y, s.z), EO); EO.renk = undefined; ses('dusDagil', { guc: .8 }); ses('kalp', { guc: .7, nota: b.n }); ses('vurYumusak', { guc: .8, hiz: 1 + b.n * .06 }); if (KAMERA.it) KAMERA.it(3, .12); d.sonVurT = ZAMAN.t;
    if (b.n >= KUME) { b.f = 2; b.t = 0; for (let i = 0; i < 3; i++) X.S[i].ac = 0; return; } let acik = 0; for (let i = 0; i < 3; i++) acik += X.S[i].ac; if (b.n + acik < KUME) kumeKoy(s, sonrakiYer(s, a)); else s.ac = 0;
  }
  function kumeCiz(dt) { for (let i = 0; i < 3; i++) { const s = X.S[i], g = X.hal === 'bin' && X.b.f === 1 && s.ac ? 1 : 0; s.g = yak(s.g, g, 6, dt); if (g && !s.is && window.ISARET) s.is = ISARET.goster({ tur: 'halka', x: s.x, z: s.z, r: 1.3, en: .24, y: X.y0, anlam: 'git', sure: 0 }); if (!g && s.is) { s.is.bitir(); s.is = null; } if (s.is) { s.is.x = s.x; s.is.z = s.z; } s.y = X.y0 + 3.0 + .25 * sin(X.t * 3 + i * 2); if (s.g < .04) continue; ef2('yelK' + i, s.x, s.y, s.z, 1.6 * s.g, s.g); if (Math.floor(X.t * 6 + i) !== Math.floor((X.t - dt) * 6 + i)) { EO.boy = .9; EO.n = 2; EO.renk = '#e9c8ff'; ef('kivilcim', nk(s.x, s.y, s.z), EO); EO.renk = undefined; } if (window.EFEKT && EFEKT.golge) EFEKT.golge('yelK' + i, s.x, s.z, .9 * s.g); } }
  function ef2(id, x, y, z, r, g) { if (window.EFEKT && EFEKT.sisSar) EFEKT.sisSar(id, nk(x, y, z), r, g); }

  /* ---------- yerdeki döngü ---------- */
  function yakaladi(d) { const o = O(); X.yakala++; isrBit(); d.basardi(); if (d.evre === 3) return binBas(d); X.yol.ac = 0; hal('zayif'); X.z0can = d.can; X.zVur = 0; X.zy = d.x < o.x ? -1 : 1; X.h.poz('sersem'); ses('nefes', { guc: .8 }); ses('kalp', { guc: .7 }); EO.boy = .5; EO.n = 4; ef('kalp', nk(d.x + X.zy * 1.6, X.y0 + 5, d.z - .6), EO); d.zayif(5.2 + (d.yardimDuzey ? .8 : 0), { kat: 2 }); if (X.zSoz++ < 2) d.soyle('yelhan_zayif', { oncelik: 1 }); }
  function kadraj(d) { if (KAMERA.cerceve) KAMERA.cerceve({ x: d.x + (MV.en > MV.boy ? 1.4 : 0), z: d.z - .6, y: X.y0 + 2.6, boy: 16, sure: .5 }); }   // şaha kalkınca yüzü ekranda kalsın
  function yonGoster(d) { const o = O(); return kis(sar(at2(o.x - d.x, o.z - d.z)), -1.15, 1.15); }   // dururken yüzü hep görünür
  function guncelle(d, dt) {
    const h = X.h, o = O(), ilk = X.ilk; X.ilk = false; d.dokunulmaz = X.hal === 'bin' || X.hal === 'hucum'; d.gecilir = X.hal !== 'zayif' && X.hal !== 'kokla'; if (d.durum === 'zayif') { X.ht = 0; /* başı Feza'nın YANINA iner: ikisinin de yüzü açıkta */ const y = X.zy || 1; d.yon = sar(d.yon + sar(-y * 1.05 - d.yon) * min(1, 4 * dt)); if (d.t < 1.1) { d.x = yak(d.x, o.x + y * .95, 4, dt); d.z = yak(d.z, o.z - 2.6, 4, dt); } h.poz('sersem'); X.v = 0; return; }
    if (X.hal === 'zayif') { h.poz('dur'); if (X.zVur) { const F = d.canMax * .33; d.can = min(d.can, max((d.evre === 1 ? .66 : .33) * d.canMax + 1, X.z0can - .26 * F)); } /* az vuran çocuk da her yakalayışta ilerler (en çok 4 yakalayış) */ if (d.evre >= 2 && hyp(o.x - d.x, o.z - d.z) < 5) hal('savur'); else hal('kos'); return; }
    X.ht += dt; const t = X.ht, ek = d.yardimDuzey >= 1 ? .2 : 0;
    if (X.hal === 'bin') return binAdim(d, dt);
    if (X.hal === 'dogur') { // yelesini savurur, içinden hortum çıkar
      if (ilk) { h.poz('saldiri3_hazir'); ses('ruzgar', { guc: .6 }); } d.yon = sar(d.yon + sar(yonGoster(d) - d.yon) * min(1, 5 * dt)); if (t > .7 && !X.cik) { X.cik = 1; h.poz('saldiri3'); for (let i = 0; i < (d.evre === 1 ? 1 : 3); i++) hortumDog(i); for (let i = 0; i < 3; i++) { X.H[i].x += (i - 1) * 2.4 * (d.evre > 1 ? 1 : 0); } ruzgar(d.x + sin(d.yon) * 2, X.y0 + 2.4, d.z + cos(d.yon) * 2, 12, 1.6); } if (t > 1.35) hal('kos'); return;
    }
    if (X.hal === 'savur') { // yele savruluşu: yarım daireye yakın yay, iter
      const sn = 1.2 * ZORLUK.uyari() + ek; if (ilk) { h.poz('saldiri3_hazir'); X.cik = 0; X.sy = at2(o.x - d.x, o.z - d.z); isr({ tur: 'yay', x: d.x, z: d.z, r: 5, aci: 2.09, yon: X.sy, anlam: 'kac', dolar: true, sure: 0 }); ses('uyari', { guc: .8 }); } d.yon = sar(d.yon + sar(X.sy - d.yon) * min(1, 6 * dt)); if (X.isr) X.isr.p = min(1, t / sn);
      if (t > sn && !X.cik) { X.cik = 1; isrBit(); h.poz('saldiri3'); ses('ruzgar', { guc: 1 }); ses('savur', { guc: 1, hiz: .6 }); for (let i = -1; i < 2; i++) ruzgar(d.x + sin(X.sy + i * .7) * 3, X.y0 + 1, d.z + cos(X.sy + i * .7) * 3, 8, 1.4); const u = hyp(o.x - d.x, o.z - d.z), a = at2(o.x - d.x, o.z - d.z); if (u < 5.2 && abs(sar(a - X.sy)) < 1.05) o.vurul({ guc: 1, itme: 2.6, yon: a, kaynak: d, agir: true }); } if (t > sn + .7) hal('kos'); return;
    }
    if (X.hal === 'kos') {
      if (ilk) { basSec(d); h.poz('dortnal'); h.bak(null); X.v = max(X.v, 5); X.yol.sonT = .5; if (abs(X.kx - d.x) > X.R && d.z > X.cz - X.R * .3) { X.ara = 1; } else X.ara = 0; } if (X.yol.ac && (X.yol.sonT -= dt) <= 0) X.yol.ac = 0;
      const u = X.ara ? sur(d, X.cx, X.cz - X.R * .72, 11.5, 4.2, dt) : sur(d, X.kx, X.kz, 11.5, 4.6, dt); if (X.ara && u < 3) X.ara = 0; else if (!X.ara && (u < 1.3 || t > 3.2 && u < 3.5 || t > 4.6)) hal('hazir'); return;
    }
    if (X.hal === 'hazir') { // toynağıyla eşeler; uzun çizgi yolunu gösterir
      const sn = [0, 1.45, 1.3, 1.2][d.evre] * ZORLUK.uyari() + ek; if (ilk) { h.poz('saldiri1_hazir'); X.v = 0; isr({ tur: 'cizgi', x: d.x, z: d.z, yon: d.yon, boy: 6, en: 2.3, anlam: 'kac', dolar: true, sure: 0 }); ses('uyari', { guc: .8, hiz: .9 }); ses('kisne', { guc: .7 }); }
      const p = min(1, t / sn); if (p < .6) { X.ay = at2(o.x - d.x, o.z - d.z); X.boy = sonBul(d, X.ay); } d.yon = sar(d.yon + kis(sar(X.ay - d.yon), -7 * dt, 7 * dt)); if (X.isr) { X.isr.yon = X.ay; X.isr.boy = X.boy + 1.2; X.isr.p = p; }
      if (Math.floor(t * 4) !== Math.floor((t - dt) * 4)) { EO.boy = .5; EO.n = 4; EO.renk = '#e8c878'; ef('toz', nk(d.x + sin(d.yon) * 1.6, X.y0 + .1, d.z + cos(d.yon) * 1.6), EO); EO.renk = undefined; } if (p >= 1) { d.yon = X.ay; hal('hucum'); } return;
    }
    if (X.hal === 'hucum') {
      if (ilk) { h.poz('saldiri1'); X.v = 9; X.g = 0; X.x0 = d.x; X.z0 = d.z; X.deg = 0; if (X.isr) isrBit(); ses('ruzgar', { guc: .9 }); if (d.evre >= 2) yolAc(d.x, d.z, X.ay, X.boy + .6); } X.v = yak(X.v, 16, 6, dt); h.hiz = X.v; X.g += X.v * dt; d.yon = X.ay; d.x = X.x0 + sin(X.ay) * X.g; d.z = X.z0 + cos(X.ay) * X.g;
      const dx = o.x - d.x, dz = o.z - d.z, i = dx * sin(X.ay) + dz * cos(X.ay), y = dx * cos(X.ay) - dz * sin(X.ay); if (!X.deg && abs(i) < 2.6 && abs(y) < 1.2) { X.deg = 1; if (o.vurul({ guc: 1, itme: 2, yon: X.ay + (y >= 0 ? 1 : -1) * 1.35, kaynak: d, agir: true })) ses('boing', { guc: .6 }); }
      if (X.g > X.boy - 4.2) hal('kay'); return;
    }
    if (X.hal === 'kay') { if (ilk) { h.poz('kay'); X.k0 = X.v; ses('duman', { guc: .7 }); } const k = min(1, t / .55); X.v = X.k0 * (1 - k); const s = X.ay; d.x += sin(s) * X.v * dt; d.z += cos(s) * X.v * dt; if (k > .35) d.yon = sar(d.yon + sar(yonGoster(d) - d.yon) * min(1, 6 * dt)); if (Math.floor(t * 14) !== Math.floor((t - dt) * 14)) { EO.boy = .7; EO.n = 4; EO.renk = '#e8c878'; ef('toz', nk(d.x + sin(s) * 1.6, X.y0 + .1, d.z + cos(s) * 1.6), EO); EO.renk = undefined; } if (t > .7) hal('kokla'); return; }
    if (X.hal === 'kokla') { // durdu: burnunu çiçeğe sokar. Altın halkaya giren onu yakalar
      const r = 3.3 + (d.yardimDuzey >= 2 ? .8 : 0); if (ilk) { X.ks = [0, 4.0, 3.2, 3.2][d.evre] + (d.yardimDuzey >= 1 ? .8 : 0); X.h.poz('dinle'); X.dur++; isr({ tur: 'halka', x: d.x, z: d.z, r: r, en: .34, anlam: 'git', sure: 0 }); X.cicek = 0; ses('nefes', { guc: .6 });
        if (!X.dersOk) { X.dersOk = d.ders('ders', { soz: 'yelhan_ders', sn: 7, el: { x: d.x, z: d.z + 2.6 }, ok: () => X.yakala > 0 }); }
        if (d.yardimDuzey >= 3 && X.karT <= 0) { X.karT = 15; X.ks += 4; ses('kartal', { guc: 1 }); if (window.YOLDAS && YOLDAS.emir) YOLDAS.emir('dev', { x: d.x, z: d.z, r: 1.6, yap() { X.h.poz('dinle'); ses('kartal', { guc: .7 }); } }); } }
      d.yon = sar(d.yon + sar(yonGoster(d) - d.yon) * min(1, 4 * dt)); if (X.isr) X.isr.r = r + .12 * sin(X.t * 6); if (t > .35) h.bak(o.x, o.y + 1, o.z); if (Math.floor(t * 1.4) !== Math.floor((t - dt) * 1.4)) { h.nokta('burun', v1); ruzgar(v1.x, v1.y - .3, v1.z, 3, .5); }
      if (o.hiz > 1.2 && hyp(o.x - d.x, o.z - d.z) < r && /^(serbest|vurus|saskin|yetenek)$/.test(o.durum) && t > .1) return yakaladi(d);
      if (t > X.ks) { h.bak(null); hal('hapsu'); d.tokezledi(); } return;
    }
    if (X.hal === 'hapsu') { if (ilk) { isrBit(); h.poz('saldiri2_hazir'); h.nokta('burun', v1); ses('hapsu', { guc: 1 }); EO.boy = 1.1; EO.renk = '#fff0a8'; ef('patla', nk(v1.x, v1.y, v1.z), EO); EO.renk = undefined; ruzgar(v1.x, v1.y, v1.z, 14, 1.6); X.hap++; } d.yon = sar(d.yon + sar((d.yon < 0 ? -1.15 : 1.15) - d.yon) * min(1, 9 * dt)); if (t > .75) hal('kos'); }
  }

  const evre = (bit, ek) => Object.assign({ bit, saldirilar: [], gez() { }, guncelle, basla(d) { isrBit(); if (KAMERA.cerceve) KAMERA.cerceve(null); X.yol.ac = 0; X.cik = 0; X.yaw = 0; X.can3 = d.can; d.dokunulmaz = false; hal('dogur'); X.h.bak(null); X.h.isikla(0); },
    gecis: { sure: 1.5, f(d, p, dt) { isrBit(); kadraj(d); X.yol.ac = 0; X.v = 0; X.h.poz(p < .72 ? 'saldiri2_hazir' : 'dur'); X.h.isikla(sin(PI * p) * .7); d.yon = sar(d.yon + sar((d.yon < 0 ? -1.1 : 1.1) - d.yon) * min(1, 6 * dt)); if (!X.gb) { X.gb = 1; X.h.nokta('yele', v1); EO.boy = 2.2; ef('sisCoz', nk(v1.x, v1.y, v1.z), EO); ses('kisne', { guc: 1 }); ses('dusDagil', { guc: 1 }); } if (p >= 1) X.gb = 0; } } }, ek);

  DEV.tanim('yelhan', {
    ad: 'Yelhan', can: 1950, r: 1.75, boy: 6.2, hiz: 12, serbest: true, muzik: 'dev_bozkir', sozler: { gelis: 'yelhan_gel', ders: 'yelhan_ders', zayif: 'yelhan_zayif', evre2: 'yelhan_2', evre3: 'yelhan_3' },
    async kur(d) {
      const h = d.h = YELHAN.olustur({}); if (h.hazir && h.hazir.then) await h.hazir; h.grup.scale.setScalar(OLCEK); h.grup.position.z = GERI; d.grup.add(h.grup); d.gecilir = true;
      X = d.X = { d, h, t: 0, y0: 0, cx: 0, cz: 0, bz: 0, R: 10, rx: 7, rz: 5, v: 0, yaw: 0, hal: 'bekle', ht: 0, ilk: false, isr: null, H: [], S: [], yol: { ac: 0, en: 2.9, x: 0, z: 0, yon: 0, boy: 1, sonT: 0, M: yolKur() }, b: null, yakala: 0, dur: 0, hap: 0, savSay: 0, kume: 0, zSoz: 0, karT: 0, can3: 1, parT: 0 };
      d.sahneGrup.add(X.yol.M); for (let i = 0; i < 3; i++) { X.H.push(hortumKur(d)); X.S.push({ no: i, a: 0, u: 0, x: 0, y: 0, z: 0, ac: 0, g: 0 }); }
      h.olay = (ad, x, y, z) => { if (X && ad === 'adim' && X.v > 4) { ses('nal', { guc: .5, ara: .05, x }); EO.boy = .42; EO.n = 2; EO.renk = '#ecd08a'; ef('toz', nk(x, X.y0 + .08, z), EO); EO.renk = undefined; } else if (ad === 'bas') d.sarsinti(4); };
    },
    sahne(d) { X = d.X; X.cx = d.alan.x; X.cz = d.alan.z; X.R = max(7.5, d.alan.r); X.y0 = SAVAS.yerY(X.cx, X.cz); X.rx = X.R * .74; X.rz = X.R * .5; X.bz = X.cz - X.R * .08; X.h.sis(1); X.h.goz(1); X.t = 0; d.serbestAlan = true; if (KAMERA.genis) KAMERA.genis(15.5, 1.2); if (d.evre === 1) { d.x = X.cx - X.R * 1.7; d.z = X.cz - X.R * .9; d.yon = PI / 2; X.v = 12; } else { d.x = X.cx; d.z = X.cz - 3; } X.gf = 0; },
    gelis: { sure: 5, f(d, p, dt) { // ufuktan gelir, bir tur atar, burnunu uzatır, ürker
      const o = O(), R = X.R, h = X.h; if (d.gelisSn < 2) { if (!X.gf) { X.gf = 9; d.x = X.cx; d.z = X.cz - 2.4; d.yon = 0; X.v = 0; h.poz('dinle'); } return; }
      const fx = X.cx, fz = max(X.cz - R * .3, o.z - 6.6); if (X.gf === 0) { h.poz('dortnal'); if (sur(d, X.cx + R * .75, X.cz - R * .55, 13, 3.4, dt) < 2.6) X.gf = 1; } else if (X.gf === 1) { if (sur(d, X.cx + R * .55, X.cz + R * .35, 13, 4.4, dt) < 2.6) X.gf = 2; } else if (X.gf === 2) { if (sur(d, X.cx - R * .62, X.cz + R * .1, 13, 4.6, dt) < 2.8) X.gf = 3; } else if (X.gf === 3) { if (sur(d, fx, fz - 2, 10, 5, dt) < 1.6 || p > .72) { X.gf = 4; h.poz('kay'); X.gt = 0; X.v = 5; } }
      else if (X.gf === 4) { X.gt += dt; if (KAMERA.cerceve) KAMERA.cerceve({ x: d.x + (MV.en > MV.boy ? 1 : 0), z: (d.z + o.z) / 2 - 1.2, y: X.y0 + 2, boy: 17, sure: .7 }); X.v = yak(X.v, 0, 6, dt); d.x = yak(d.x, fx, 3, dt); d.z = yak(d.z, fz, 3, dt); d.yon = sar(d.yon + sar(at2(o.x - d.x, o.z - d.z) - d.yon) * min(1, 6 * dt)); if (X.gt > .45) { h.poz('dinle'); h.bak(o.x, o.y + 1, o.z); } if (p > .9) { X.gf = 5; h.bak(null); h.nokta('burun', v1); ses('hapsu', { guc: .9 }); ruzgar(v1.x, v1.y, v1.z, 12, 1.2); h.poz('saldiri2_hazir'); } } } },
    evreler: [evre(.66), evre(.33), evre(0, { sayili: true })],
    vuruldu(d, o) {
      if (o.yoldas) return false; const z = d.durum === 'zayif'; if (z) { X.zVur++; /* bir yakalayış evrenin en çok üçte birini biraz geçer: her evrede üç kez yetişmek gerekir */ const k = X.z0can - .32 * .33 * d.canMax; if (d.can - o.guc * 2 < k) { o.guc = max(0, (d.can - k) / 2); d.zayifSn = min(d.zayifSn, d.t + .25); } } if (!z) { o.guc *= .3; ses('sek', { guc: .4, ara: .1 }); } X.h.nokta('yele', v1); EO.boy = z ? 1.1 : .5; ef('puf', nk(v1.x, v1.y, v1.z), EO); if (z) { ses('dusDagil', { guc: .5, ara: .1, hiz: 1 + (d.zayifSay % 3) * .1 }); X.parT = .12; } if (d.evre === 3 && d.can < .06 * d.canMax) return false;
    },
    canlan(d, dt) {
      if (!X || X.d !== d) return; const h = X.h; X.t += dt; if (X.karT > 0) X.karT -= dt; if (/^(gecis|bitiris|dostluk|bitti)$/.test(d.durum) && X.isr) isrBit(); d.grup.position.y = X.y0; d.grup.rotation.y = d.yon + X.yaw; const pay = kis(d.durum === 'bitiris' || d.durum === 'dostluk' || d.durum === 'bitti' ? 0 : X.b && X.hal === 'bin' && X.b.bit ? 0 : d.pay(), 0, 1); h.sis(pay); if (X.parT > 0) X.parT -= dt; if (d.durum !== 'gecis' && d.durum !== 'bitiris') h.isikla(X.parT > 0 ? .5 : 0);
      d.grup.updateMatrixWorld(true); h.guncelle(dt, X.t); if (d.durum !== 'gelis' && pay > .02 && X.hal !== 'bin') { h.nokta('yele', v1); ef2('yelYele', v1.x, v1.y, v1.z, .7 + .75 * pay, .5 + .5 * pay); }
      hortumAdim(d, dt); yolAdim(d, dt); kumeCiz(dt); d.boy = d.durum === 'zayif' ? 4.4 : 6.2;
    },
    yardim(d, n) { if (n >= 3) X.karT = 0; },
    bitiris: { sure: 2, f(d, p, dt) { // sis çözülür, Feza yumuşakça iner
      const o = O(), h = X.h; if (!X.son) { X.son = { t: 0, bindi: X.hal === 'bin' }; h.poz('hatirla'); h.esinti = 1; X.yaw = 0; X.v = 0; ses('kisne', { guc: 1 }); if (KAMERA.cerceve) KAMERA.cerceve(null); X.son.x = d.x + 2.7; X.son.z = d.z + 3.2; ruzgar(d.x, X.y0 + 4, d.z, 18, 3); } const s = X.son; s.t += dt; h.isikla(yum(0, .5, p)); d.yon = sar(d.yon + sar((p < .8 ? -.95 : -.3) - d.yon) * min(1, 4 * dt)); if (!s.bindi) return;
      if (s.t < .5) { otur(dt); s.y = o.y; s.x0 = o.x; s.z0 = o.z; return; } const k = min(1, (s.t - .5) / .8); if (s.in) return; if (!s.at) { s.at = 1; o.anim('yuvarlan', { cabuk: .7 }); ses('zipla', { guc: .8 }); } o.x = kar(s.x0, s.x, k); o.z = kar(s.z0, s.z, k); o.y = kar(s.y, SAVAS.yerY(s.x, s.z), k * k) + sin(PI * k) * 1.1; o.yon = 0; feza(); if (k >= 1) { s.in = 1; o.koy(s.x, s.z, at2(d.x - s.x, d.z - s.z)); o.kilitle(false); o.anim('sevin1'); EO.boy = .5; EO.n = 6; ef('toz', nk(o.x, X.y0 + .1, o.z), EO); } } },
    bosalt(d) { const x = d.X; if (!x) return; if (x.isr) x.isr.bitir(); x.S.forEach(q => q.is && q.is.bitir()); x.H.forEach((q, i) => { if (q.is) q.is.bitir(); q.m.bosalt(); if (window.EFEKT && EFEKT.golge) EFEKT.golge('yelH' + i, 0, 0, 0); }); x.yol.M.geometry.dispose(); x.yol.M.material.dispose(); if (x.hal === 'bin' && O()) { O().kilitle(false); } if (KAMERA.cerceve) KAMERA.cerceve(null); if (KAMERA.genis) KAMERA.genis(null); x.h.bosalt && x.h.bosalt(); d.X = null; if (X === x) X = null; },
    bilgi() { return X && { hal: X.hal, yakala: X.yakala, durus: X.dur, hapsu: X.hap, savrulma: X.savSay, kume: X.kume, yel: +(X.yelT || 0).toFixed(1), takil: X.b ? X.b.takil : 0 }; },
    /* oto oyuncu: çocuk gibi. Durunca yanına koşar, zayıf anda vurur, sırtta kümeye yaklaşınca kılıç */
    oto(d) {
      if (!X) return null; const o = O(), R = X.oR || (X.oR = {}); R.siper = false; R.vur = false; R.yakin = .4;
      if (X.hal === 'bin') { const b = X.b, a = at2((d.x - X.cx) / X.rx, (d.z - X.bz) / X.rz); let s = 0, en = 9; for (let i = 0; i < 3; i++) { const q = X.H[i], f = sar(at2((q.x - X.cx) / X.rx, (q.z - X.bz) / X.rz) - a); if (f > 0 && f < en) { en = f; s = i % 2 ? -1 : 1; } if (X.S[i].ac && hyp(X.S[i].x - o.x, X.S[i].z - o.z) < 5.5) R.vur = true; } R.x = o.x + sin(a) * s * 3; R.z = o.z + cos(a) * s * 3; R.siper = true; return R; }
      if (d.durum === 'zayif') { R.x = d.x; R.z = d.z; R.yakin = d.r + .9; R.vur = hyp(o.x - d.x, o.z - d.z) < d.r + 2.4; return R; }
      if (X.hal === 'kokla' || X.hal === 'kay') { R.x = d.x; R.z = d.z; R.yakin = 2; return R; } R.x = X.cx; R.z = X.cz + 1.5; R.yakin = 1.2; return R;
    }
  });
})();
