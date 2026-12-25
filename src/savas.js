/* Savaş: varlıklar, vuruş biçimleri, vuruş hissi (donma, savrulma, parlama, saçılma, ses), mermiler, saldırı sırası (jeton). Sahibi: savas. Kullanım: K/HAZIR_savas.md */
(function () {
  'use strict';
  var PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, kis = MV.kis;
  var V = [], Y = [], no = 1, P = { x: 0, y: 0, z: 0 }, O = {}, EO = {}, sonDon = -9, cosku = 0, seri = 0, seriT = 0;
  function sar(a) { a = (a + PI) % (2 * PI); return (a < 0 ? a + 2 * PI : a) - PI; }
  function yerY(x, z) { return window.DUNYA && DUNYA.y ? DUNYA.y(x, z) || 0 : 0; }
  function it(o, r) { return window.DUNYA && DUNYA.it ? DUNYA.it(o, r) : false; }
  function ses(ad, o) { if (window.SES) SES.cal(ad, o); }
  function icinde(b, v, pay) {
    var dx = v.x - b.x, dz = v.z - b.z, r = v.r + (pay || 0), d = Math.sqrt(dx * dx + dz * dz);
    if (b.tur === 'daire') return d < b.r + r;
    if (b.tur === 'halka') return d < b.r + r && d > (b.ic || 0) - r;
    if (b.tur === 'cizgi') { var s = sin(b.yon), c = cos(b.yon), i = dx * s + dz * c, y = abs(dx * c - dz * s); return i > -r && i < b.boy + r && y < b.en / 2 + r; }
    if (d > b.r + r) return false; if (d < r + .25) return true;
    return abs(sar(Math.atan2(dx, dz) - b.yon)) < b.aci / 2 + Math.asin(min(1, r / d));
  }
  function karsi(takim, t) { return takim === 'dusman' ? t === 'dost' : t !== 'dost'; }

  /* ---------- parlama + titreme (vurulan) ---------- */
  var PAR = [];
  function parlat(v, k) { v._par = k; if (PAR.indexOf(v) < 0) PAR.push(v); }
  function parYaz(v, k) { if (v.buzlu > 0 && k < .5 && v.kk && v.kk.renk) return v.kk.renk('#7fd4ff', .5); if (v.parla) v.parla(k); else if (v.kk && v.kk.renk) v.kk.renk('#ffffff', k); }

  /* ---------- hilal (kılıcın bıraktığı ışık): 3 ağlık havuz ---------- */
  var HIL = [], hilI = 0;
  function hilKur() {
    var n = 28, g = new THREE.BufferGeometry(), p = [], u = [], ix = [];
    for (var i = 0; i <= n; i++) for (var j = 0; j < 2; j++) { p.push(i / n, j, 0); u.push(i / n, j); if (i < n && !j) { var a = i * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } }
    g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setIndex(ix);
    for (i = 0; i < 4; i++) {
      var m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { r: { value: 2 }, ic: { value: .5 }, aci: { value: 2 }, p: { value: 0 }, ters: { value: 1 }, egim: { value: 0 }, renk: { value: new THREE.Color() }, guc: { value: 1 } },
        vertexShader: 'uniform float r,ic,aci,ters,egim; varying vec2 vU; void main(){ vU=uv; float a=(uv.x-.5)*aci*ters, k=mix(ic,1.,uv.y)*r; vec3 q=vec3(sin(a)*k, sin(a)*k*egim+ (1.-uv.y)*.12, cos(a)*k); gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.); }',
        fragmentShader: `uniform float p,guc; uniform vec3 renk; varying vec2 vU;
          void main(){ float bas=clamp(p*2.6,0.,1.)*1.06, kuy=max(0.,p*1.7-.7); float x=vU.x; if(x>bas) discard; float t=clamp((x-kuy)/max(bas-kuy,.001),0.,1.); if(x<kuy) discard;
            float ka=pow(t,.55)*smoothstep(0.,.06,1.-x+.06*(1.-step(.99,bas))); float ic=1.-ka*(.62+.3*guc); float y=vU.y; if(y<ic) discard; float k=(y-ic)/max(1.-ic,.001);
            vec3 c=mix(renk*vec3(1.,.72,.55),renk,smoothstep(.0,.35,k)); c=mix(c,vec3(1.),smoothstep(.5,.62,k)*smoothstep(.96,.9,k)); float mu=smoothstep(.9,.93,k); c=mix(c,vec3(.10,.03,.16),mu);
            float a=(1.-smoothstep(.6,1.,p))*smoothstep(0.,.35,t)*(.35+.65*smoothstep(0.,.4,k)); gl_FragColor=vec4(c,a); #include <colorspace_fragment>
          }`.replace('; #include', ';\n#include') });
      var a = new THREE.Mesh(g, m); a.frustumCulled = false; a.visible = false; a.renderOrder = 6; a.t = 9; SAHNE.sahne.add(a); HIL.push(a);
    }
  }

  /* ---------- küçük can çubukları: tek çizim ---------- */
  var CUB = null, cubV = [], m4 = new THREE.Matrix4(), NC = 16;
  function cubKur() {
    var g = new THREE.PlaneGeometry(1, 1), pay = new THREE.InstancedBufferAttribute(new Float32Array(NC * 2), 2); pay.setUsage(THREE.DynamicDrawUsage); g.setAttribute('pay', pay);
    CUB = new THREE.InstancedMesh(g, new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false,
      vertexShader: 'attribute vec2 pay; varying vec2 vU,vP; void main(){ vU=uv; vP=pay; vec4 m=modelViewMatrix*vec4(instanceMatrix[3].xyz,1.); m.xy+=position.xy*vec2(1.05,.2); gl_Position=projectionMatrix*m; }',
      fragmentShader: `varying vec2 vU,vP; void main(){ vec2 q=(vU-.5)*vec2(1.05,.2); float d=length(vec2(max(abs(q.x)-.425,0.),q.y))-.085; if(d>0.) discard; float ic=smoothstep(-.03,-.022,d); float x=(q.x+.49)/.98;
        vec3 c=x<vP.x?mix(vec3(1.,.36,.5),vec3(1.,.66,.68),step(.018,q.y)):x<vP.y?vec3(1.,.95,.7):vec3(.25,.14,.36); gl_FragColor=vec4(mix(c,vec3(.17,.08,.25),ic),1.);
        #include <colorspace_fragment>
      }` }), NC);
    CUB.frustumCulled = false; CUB.renderOrder = 20; CUB.count = 0; SAHNE.sahne.add(CUB);
  }
  function cubYaz(dt) {
    if (!CUB) return; var n = 0, a = CUB.geometry.attributes.pay;
    for (var i = 0; i < V.length && n < NC; i++) { var v = V[i]; if (v.takim !== 'dusman' || v.devMi || v.cubuksuz || !v.canMax) continue; if (v._cg === undefined) v._cg = 1; var p = max(0, v.can / v.canMax); v._cg = v._cg > p ? max(p, v._cg - dt * 1.1) : p; if (p >= 1 || p <= 0) continue;
      m4.makeTranslation(v.x, v.y + v.boy * (v.seckin ? 1.45 : 1) + .38, v.z); CUB.setMatrixAt(n, m4); a.setXY(n, p, v._cg); n++; }
    CUB.count = n; CUB.visible = n > 0; if (n) { CUB.instanceMatrix.needsUpdate = true; a.needsUpdate = true; }
  }

  /* ---------- mermiler ---------- */
  var M = [], havuz = {}, GOR = {
    ates: ['#ff8a2a', .3], yaprak: ['#7ed957', .24, 1.7, .35], hindistan: ['#a0673c', .3], buz: ['#9fe4ff', .28, 1, 1, 'k'], tas: ['#a897b8', .32, 1, 1, 'k'], simsek: ['#ffe14a', .24, 1.6, .6], su: ['#4ab8ff', .28], top: ['#ff6fa8', .3], kart: ['#fff4e0', .3, 1.2, .16, 'b'], mantar: ['#ff6a6a', .28], kabuk: ['#ffb08a', .3, 1, .7], balon: ['#ff9ad0', .34], kor: ['#ff5a2a', .24], tuy: ['#ffffff', .22, 1.9, .3], buyu: ['#b06bff', .28], isik: ['#fff0a0', .24]
  };
  function gorunusAl(ad) {
    var L = havuz[ad] || (havuz[ad] = []); if (L.length) return L.pop(); var t = GOR[ad] || GOR.top, g = t[4] === 'k' ? new THREE.DodecahedronGeometry(t[1], 0) : t[4] === 'b' ? new THREE.BoxGeometry(t[1] * 2, t[1] * 2, t[1] * 2) : new THREE.SphereGeometry(t[1], 14, 10); g.scale(1, t[3] || 1, t[2] || 1);
    var a = new THREE.Mesh(g, MV.boya({ isl: .6 })); a.material.color.set(t[0]); try { MV.konturEkle ? MV.konturEkle(a, 3) : 0; } catch (e) { } a._ad = ad; return a;
  }
  function merCik(m) { if (m.bitti) return; m.bitti = true; var g = m.g; SAHNE.sahne.remove(g); if (g._ad) havuz[g._ad].push(g); if (window.EFEKT && EFEKT.izBitir) EFEKT.izBitir(m.iz); if (ISR(m)) { m.isr.bitir(); m.isr = null; } }
  function ISR(m) { return m.isr && m.isr.bitir; }
  function merYonu(m, yon, hiz, takim) { m.yon = yon; if (hiz) m.hiz = hiz; if (takim) m.takim = takim; m.t = 0; m.yay = 0; m.hedef = null; m.vx = sin(yon) * m.hiz; m.vz = cos(yon) * m.hiz; if (ISR(m)) { m.isr.bitir(); m.isr = null; } }
  function merCarp(m, v) {
    if (m.bitti) return; var x = m.x, z = m.z; P.x = x; P.y = m.y; P.z = z;
    if (window.EFEKT && m.sessiz !== true) EFEKT.patla(P, op(m.yay0 ? .7 : .45, m.renk, 6)); if (v || m.yay0) ses(m.sesi || 'carp', { guc: .5, ara: .06 }); var f = m.bitince; merCik(m); if (f) try { f(x, z, v || null); } catch (e) { KAYIP.hata('mermi.bitince', e); }
  }
  function op(boy, renk, n) { EO.boy = boy; EO.renk = renk; EO.n = n; EO.tur = undefined; EO.yon = undefined; EO.yatik = false; EO.sure = undefined; EO.hiz = undefined; return EO; }
  function merAdim(dt) {
    for (var i = M.length - 1; i >= 0; i--) {
      var m = M[i]; if (m.bitti) { M.splice(i, 1); continue; } m.t += dt;
      if (m.yay) { var k = min(1, m.t / m.ucus); m.x = m.x0 + (m.hx - m.x0) * k; m.z = m.z0 + (m.hz - m.z0) * k; m.y = m.y0 + (m.hy + .15 - m.y0) * k + 4 * m.yay * k * (1 - k); if (k >= 1) { alanVur(m); merCarp(m); M.splice(i, 1); continue; } }
      else {
        if (m.donus && m.t > m.omur * .5 && !m.geri) { m.geri = true; if (m.bir) m.bir.clear(); }
        if (m.geri && m.kaynak) { var a = Math.atan2(m.kaynak.x - m.x, m.kaynak.z - m.z); m.vx = sin(a) * m.hiz; m.vz = cos(a) * m.hiz; if (Math.hypot(m.kaynak.x - m.x, m.kaynak.z - m.z) < .6) { merCik(m); M.splice(i, 1); if (m.bitince) m.bitince(m.x, m.z, null); continue; } }
        else if (m.gudum && m.gudumH) { var h = m.gudumH, e = sar(Math.atan2(h.x - m.x, h.z - m.z) - m.yon); m.yon += kis(e, -m.gudum * dt, m.gudum * dt); m.vx = sin(m.yon) * m.hiz; m.vz = cos(m.yon) * m.hiz; }
        m.x += m.vx * dt; m.z += m.vz * dt; var yy = yerY(m.x, m.z); if (!m.sabitY) m.y += (max(.55, m.y0 - m.yer0) + yy - m.y) * min(1, dt * 8);
        if (m.t > m.omur && !m.donus || m.t > 9) { merCarp(m); M.splice(i, 1); continue; }
        if (!m.gecer && window.DUNYA && DUNYA.gorus && !m.donus && m.t > .08 && !DUNYA.gorus(m.x - m.vx * dt * 2, m.z - m.vz * dt * 2, m.x, m.z)) { merCarp(m); M.splice(i, 1); continue; }
        if (merDeg(m)) { M.splice(i, 1); continue; }
      }
      var g = m.g; g.position.set(m.x, m.y, m.z); g.rotation.y = m.yay ? m.t * 6 : Math.atan2(m.vx, m.vz); g.rotation.x = m.donmez ? 0 : m.t * (m.yay ? 5 : 9); if (m.geriVurulur) g.scale.setScalar(1 + .14 * sin(m.t * 16));
      if (window.EFEKT && EFEKT.iz && m.izli) { P.x = m.x; P.y = m.y; P.z = m.z; EO.boy = m.r * .55; EO.renk = m.renk; EO.sure = .22; EO.tur = undefined; EO.piril = 0; EFEKT.iz(m.iz, P, EO); }
    }
  }
  function alanVur(m) { B1.tur = 'daire'; B1.x = m.x; B1.z = m.z; B1.r = m.r; W.kaynak = m.kaynak; W.takim = m.takim; W.bicim = B1; W.guc = m.guc; W.itme = m.itme; W.sersem = m.sersem; W.ozellik = m.ozellik; W.agir = m.agir; W.bir = null; W.yoldas = m.yoldas; W.buyu = m.buyu; W.geriVurus = false; S.vur(W); }
  var B1 = { tur: 'daire' }, W = {};
  function merDeg(m) {
    for (var i = 0; i < V.length; i++) {
      var v = V[i]; if (v.can <= 0 || v.dokunulmaz || !karsi(m.takim, v.takim) || v === m.kaynak && !m.seken || v.mermiGecer) continue; var dx = v.x - m.x, dz = v.z - m.z, r = v.r + m.r * .8; if (dx * dx + dz * dz > r * r) continue; if (m.y > v.y + v.boy + .5) continue;
      if (m.bir) { if (m.bir.has(v)) continue; m.bir.add(v); }
      vurBir(v, { kaynak: m.kaynak, guc: m.guc, itme: m.itme, sersem: m.sersem, ozellik: m.ozellik, agir: m.agir, yoldas: m.yoldas, buyu: m.buyu, geriVurus: !!m.sekti }, m.vx || m.vz ? Math.atan2(m.vx, m.vz) : m.yon, m.takim); if (m.delip || m.donus) continue; merCarp(m, v); return true;
    } return false;
  }

  /* ---------- tek hedefe vuruş: BÜTÜN his burada ---------- */
  function vurBir(v, w, yon, takim) {
    var o = O; o.guc = w.guc === undefined ? 1 : w.guc; o.yoldas = !!w.yoldas; o.yon = yon; o.itme = w.itme === undefined ? .5 : min(w.itme, 3.2); o.sersem = w.sersem || 0; o.ozellik = w.ozellik || null; o.agir = !!w.agir; o.kaynak = w.kaynak || null; o.zincir = w.zincir || 1; o.geriVurus = !!w.geriVurus; o.buyu = !!w.buyu; o.sekme = !!w.sekme; o.zayif = false;
    var benim = w.kaynak && w.kaynak === window.OYUNCU; var yk = v.devMi ? .85 : .3; P.x = v.x - sin(yon) * v.r * yk; P.z = v.z - cos(yon) * v.r * yk; P.y = v.y + min(v.boy * .6, 1.6);
    if (takim === 'dusman') { return v.vurul(o) !== false; }
    var el = benim_(w) && w.buyu && !w.sekme && window.SINIF ? SINIF.element() : null; if (el === 'ruzgar') o.itme = min(3.2, o.itme + 1.3); else if (el === 'ejder') o.ozellik = 'ates';
    if (v.kapali && (v.kapali === true || v.kapali(o))) {
      if (window.EFEKT) { EO.yon = undefined; if (EFEKT.tink) EFEKT.tink(P, op(.65, '#ffe58a')); else EFEKT.kivilcim(P, op(.4, '#cfe9ff', 5)); } ses('sek', { guc: .8, ara: .08, x: undefined }); if (benim) { S.don(.035); if (OYUNCU.geri) OYUNCU.geri(yon + PI, 4); } if (v.sekti) v.sekti(o); parlat(v, .35); return false;
    }
    if (cosku > 0 && benim) o.guc *= 1.15; var once = v.can; if (v.vurul(o) === false) return false; var bitti = v.can <= 0 && once > 0, agir = o.agir || bitti, zayif = o.zayif;
    /* savrulma */
    var ag = v.seckin ? 0 : 1 - (v.agir || 0), h = o.itme * 7.5 * ag * (bitti ? 1.5 : 1);   // itme: kaç u savrulsun (sönme 7.5/sn)
    v.ix = sin(yon) * h; v.iz = cos(yon) * h; v.ezik = bitti ? 1 : agir ? .85 : .55; v.ezikYon = yon; if (h > 8) v.savruk = .35;
    if (o.ozellik === 'ates' && !bitti && v.takim === 'dusman' && !v.devMi) { v.yanik = 3; v.yanikG = o.guc * .4 / 6; v.yanikV = .5; } if (o.ozellik === 'buz') v.buzlu = max(o.sersem, .5); if (el && !bitti) elementIsi(el, v, o); else if (el === 'simsek') elementIsi(el, v, o);
    parlat(v, 1); v.titre = agir ? .1 : .06;
    var E = window.EFEKT, renk = zayif ? '#ffd23a' : v.renkVur || '#ffe58a';
    if (E) {
      if (E.vurus) { EO.renk = renk; EO.agir = agir; EO.yon = yon; EO.boy = v.devMi ? (agir ? 1.05 : .7) : agir ? .82 : .56; EO.n = undefined; EO.tur = undefined; EO.parca = v.parca; EO.parcaRenk = v.parcaRenk; E.vurus(P, EO); EO.parca = undefined; }
      else if (agir) { E.patla(P, op(.62, renk, 9)); if (o.agir) E.halka(P, op(1.1, '#ffffff', 1)); } else E.patla(P, op(.42, renk, 6));
      if (zayif && benim) E.kivilcim(P, op(.5, '#ffd23a', 7));
    }
    ses(v.ses || (v.takim === 'nesne' ? 'vurAhsap' : 'vurYumusak'), { guc: benim ? .95 : .5, hiz: 1 + (o.zincir - 1) * .07 + (zayif ? min(seri, 8) * .035 : 0) + (MV.rnd() - .5) * .08, ara: .03 }); if (agir && benim) ses('vurAgir', { guc: .9, ara: .05 });
    if (benim) {
      seri = ZAMAN.t - seriT < 1.4 ? seri + 1 : 1; seriT = ZAMAN.t; S.don(bitti ? .09 : o.agir ? .08 : .045); if (KAMERA.it) KAMERA.it(o.agir || bitti ? 4 : 2, o.agir ? .18 : .1);
      if (o.agir && KAMERA.yaklas) KAMERA.yaklas(1.025, .16); if (bitti && v.devMi !== true && S.sonuncu()) ZAMAN.yavas(.3, .38);
    }
    EV.v = v; EV.o = o; OLAY.emit('vurus', EV); return true;
  }
  var EV = {}, YO = { guc: 1, yon: 0, itme: 0, sersem: 0, ozellik: null, agir: false, kaynak: null, zincir: 1, yoldas: false, geriVurus: false, yanik: true };

  /* takılı büyü taşının yeteneklere eklediği iş (rüzgâr ve ejder vurBir'in başında) */
  var SEK = [], SW = { kaynak: null, guc: 0, itme: .3, sersem: .3, ozellik: null, agir: false, buyu: true, sekme: true }; function benim_(w) { return w.kaynak && w.kaynak === window.OYUNCU; }
  function elementIsi(el, v, o) {
    if (el === 'buz') v.buzlu = max(v.buzlu || 0, v.devMi ? .8 : 2.6);
    else if (el === 'kopuk') { if (v.takim === 'dusman' && !v.devMi && !(v.havaT > 0) && v.sersemlet) { v.havaT = v.havaS = v.seckin ? .7 : 1.2; v.sersemlet(v.seckin ? 1.2 : 1.25); if (window.EFEKT) { P.x = v.x; P.y = v.y + .5; P.z = v.z; EFEKT.halka(P, op(1.2, '#bfeaff', 1)); } } }
    else if (el === 'simsek' && !(v.sekT > ZAMAN.t) && SEK.length < 6) { v.sekT = ZAMAN.t + .5; var L = S.yakin(v.x, v.z, 3.6, 'dusman'); for (var i = 0; i < L.length; i++) if (L[i] !== v && !L[i].dokunulmaz && !(L[i].sekT > ZAMAN.t)) { L[i].sekT = ZAMAN.t + .5; SEK.push({ v: L[i], x: v.x, y: v.y + v.boy * .6, z: v.z, guc: o.guc * .4, t: .07 }); break; } }
  }
  function sekAdim(dt) {
    for (var i = SEK.length - 1; i >= 0; i--) { var s = SEK[i]; if ((s.t -= dt) > 0) continue; SEK.splice(i, 1); var v = s.v; if (v.can <= 0 || v.dokunulmaz) continue; var dx = v.x - s.x, dz = v.z - s.z, dy = v.y + v.boy * .6 - s.y;
      if (window.EFEKT) for (var j = 1; j < 6; j++) { P.x = s.x + dx * j / 6 + (MV.rnd() - .5) * .3; P.y = s.y + dy * j / 6 + (MV.rnd() - .5) * .3; P.z = s.z + dz * j / 6; EFEKT.kivilcim(P, op(.32, '#fff07a', 2)); } SW.kaynak = window.OYUNCU; SW.guc = s.guc; ses('simsek', { guc: .35, hiz: 1.4, ara: .08 }); vurBir(v, SW, Math.atan2(dx, dz), 'dost'); }
  }

  /* ---------- jeton ---------- */
  var J = { yakin: [], uzak: [] }, sonJ = -9;
  var S = window.SAVAS = {
    varliklar: V, sar: sar, yerY: yerY, it: it, icinde: icinde, ses: ses, GORUNUS: GOR,
    ekle: function (v) { if (V.indexOf(v) >= 0) return v; v.id = v.id || no++; v.y = v.y || 0; v.r = v.r || .5; v.boy = v.boy || 1; v.takim = v.takim || 'dusman'; if (v.can === undefined) v.can = 1; v.canMax = v.canMax || v.can; v.ix = v.iz = 0; v._cg = 1; v.ezik = 0; V.push(v); return v; },
    cikar: function (v) { var i = V.indexOf(v); if (i >= 0) V.splice(i, 1); S.jetonBirak(v); if (v._par) { v._par = 0; parYaz(v, 0); } },
    yakin: function (x, z, r, takim) { Y.length = 0; for (var i = 0; i < V.length; i++) { var v = V[i], d = Math.hypot(v.x - x, v.z - z) - v.r; if (v.can > 0 && (!takim || v.takim === takim) && d < r) { v._u = d; Y.push(v); } } return Y.sort(function (a, b) { return a._u - b._u; }); },
    /* nişan yardımı: yön ve yakınlık birlikte; düşman nesneden önce gelir, zayıf düşen önceliklidir */
    hedef: function (x, z, yon, menzil, aci) {
      var en = null, ep = 1e9; for (var i = 0; i < V.length; i++) { var v = V[i]; if (v.takim === 'dost' || v.can <= 0 || v.dokunulmaz || v.nisansiz) continue; var dx = v.x - x, dz = v.z - z, d = Math.hypot(dx, dz) - v.r; if (d > menzil) continue; var a = abs(sar(Math.atan2(dx, dz) - yon)); if (a > aci / 2 && d > .7) continue;
        var p = max(0, d) + a * 1.15 + (v.takim === 'nesne' ? 1.6 : 0) - (v.durum === 'acik' || v.durum === 'sersem' || v.durum === 'zayif' ? .5 : 0) + (v.kapali && (v.kapali === true || v.kapaliMi) ? .8 : 0); if (p < ep) { ep = p; en = v; } } return en;
    },
    vur: function (w) {
      var b = w.bicim, n = 0; for (var i = V.length - 1; i >= 0; i--) { var v = V[i]; if (!v || v.can <= 0 || v.dokunulmaz || v === w.kaynak || !karsi(w.takim, v.takim)) continue; if (w.bir && w.bir.has(v)) continue; if (!icinde(b, v, w.takim === 'dusman' ? -.12 : .08)) continue; if (w.bir) w.bir.add(v);
        var dx = v.x - (w.kaynak && w.takim !== 'dusman' ? w.kaynak.x : b.x), dz = v.z - (w.kaynak && w.takim !== 'dusman' ? w.kaynak.z : b.z), yon = b.tur === 'cizgi' && w.takim === 'dusman' ? b.yon : dx * dx + dz * dz > .01 ? Math.atan2(dx, dz) : b.yon || 0; if (vurBir(v, w, yon, w.takim)) n++; }
      if (w.takim !== 'dusman' && !w.yoldas) for (i = 0; i < M.length; i++) { var m = M[i]; if (m.bitti || m.takim !== 'dusman' || !m.geriVurulur) continue; MR.x = m.x; MR.z = m.z; MR.r = m.r + .35; if (!icinde(b, MR)) continue; n++; S.geriVur(m, w); }
      return n;
    },
    geriVur: function (m, w) {
      var h = m.kaynak && m.kaynak.can > 0 ? m.kaynak : S.hedef(m.x, m.z, w.bicim.yon || 0, 12, 1.6), yon = h ? Math.atan2(h.x - m.x, h.z - m.z) : (w.bicim.yon || 0), hh = max(m.hiz, 9) * 1.35; merYonu(m, yon, hh, 'dost'); m.sekti = true; m.geriVurulur = false; m.kaynak = window.OYUNCU || null; m.guc = m.geriGuc || (w.guc || 10) * 1.6; m.itme = 1.3; m.sersem = 1.2; m.agir = true; m.omur = 3; m.y0 = max(m.y, .9); m.izli = true; m.g.scale.setScalar(1.15);
      P.x = m.x; P.y = m.y; P.z = m.z; if (window.EFEKT) { EFEKT.patla(P, op(.7, '#ffe27a', 10)); EFEKT.halka(P, op(1.1, '#ffffff', 1)); } ses('vurAhsap', { guc: 1, hiz: 1.25 }); ses('vurAgir', { guc: .7 }); S.don(.08); if (KAMERA.it) KAMERA.it(4, .14); if (m.geriVuruldu) m.geriVuruldu(m); OLAY.emit('geriVurus', m);
    },
    isit: function () { var R = []; for (var k in GOR) { if (!(havuz[k] && havuz[k].length)) havuz[k] = [gorunusAl(k)]; R.push(havuz[k][0]); } return R; },
    mermi: function (o) {
      var m = Object.assign({ hiz: 6, r: .28, takim: 'dusman', guc: 1, omur: 2.6, itme: .9, izli: true }, o), g = m.gorunus && m.gorunus.isObject3D ? m.gorunus : gorunusAl(m.gorunus || 'top'); m.g = g; m.renk = o.renk || (GOR[g._ad] || GOR.top)[0]; m.y0 = m.y === undefined ? 1 : m.y; m.y = m.y0; m.x0 = m.x; m.z0 = m.z; m.yer0 = yerY(m.x, m.z); m.t = 0; m.bitti = false; m.iz = 'm' + (no++); m.vx = m.vz = 0;
      if (m.donus || m.delip) m.bir = new Set(); if (m.hedef) { m.hx = m.hedef.x; m.hz = m.hedef.z; m.yon = Math.atan2(m.hx - m.x, m.hz - m.z); if (m.gudum) m.gudumH = m.hedef; }
      if (m.yay) { if (!m.hedef) { m.hx = m.x + sin(m.yon) * 5; m.hz = m.z + cos(m.yon) * 5; } m.hy = yerY(m.hx, m.hz); m.ucus = m.sure || max(.45, Math.hypot(m.hx - m.x, m.hz - m.z) / m.hiz); m.yay0 = m.yay; if (m.takim === 'dusman' && window.ISARET && m.isaret !== false) m.isr = ISARET.goster({ tur: 'daire', x: m.hx, z: m.hz, r: m.r, anlam: 'kac', sure: m.ucus, dolar: true }); }
      else { m.vx = sin(m.yon) * m.hiz; m.vz = cos(m.yon) * m.hiz; }
      g.scale.setScalar(1); g.position.set(m.x, m.y, m.z); g.visible = true; SAHNE.sahne.add(g); M.push(m); m.yonDegistir = function (yon, hiz, takim) { merYonu(m, yon, hiz, takim); }; m.bitir = function () { merCik(m); }; return m;
    },
    mermiler: M,
    jeton: function (d, tur) { tur = tur === 'uzak' || tur === 'ucan' ? 'uzak' : 'yakin'; var L = J[tur]; if (L.indexOf(d) >= 0) return true; if (L.length >= (window.ZORLUK ? ZORLUK.jeton(tur) : 2) || ZAMAN.t - sonJ < (window.ZORLUK ? ZORLUK.ara() : .5) || window.DEV && DEV.simdi && J.yakin.length + J.uzak.length > 0) return false; L.push(d); sonJ = ZAMAN.t; return true; },
    jetonBirak: function (d) { for (var t in J) { var i = J[t].indexOf(d); if (i >= 0) J[t].splice(i, 1); } },
    don: function (sn) { var t = ZAMAN.gercekT; if (t - sonDon < .11 && sn < .07) return; sonDon = t; ZAMAN.don(sn); },
    cosku: function (sn) { if (sn === undefined) return cosku; cosku = max(cosku, sn); }, get seri() { return ZAMAN.t - seriT < 1.4 ? seri : 0; },
    sonuncu: function () { for (var i = 0; i < V.length; i++) if (V[i].takim === 'dusman' && V[i].can > 0) return false; return true; },
    /* kılıç hilali: yon ortası, aci toplam, ters ±1 süpürme yönü */
    hilal: function (o) { if (!HIL.length) hilKur(); var a = HIL[hilI = (hilI + 1) % HIL.length], u = a.material.uniforms; a.t = 0; a.sure = o.sure || .24; a.visible = true; a.bagli = o.bagli || null; a.position.set(o.x, (o.y || 0) + (o.h || .8), o.z); a.rotation.y = o.yon; u.r.value = o.r; u.ic.value = o.ic === undefined ? .4 : o.ic; u.aci.value = o.aci; u.ters.value = o.ters || 1; u.egim.value = o.egim || 0; u.renk.value.set(o.renk || '#ffd75a'); u.guc.value = o.guc || 0; u.p.value = 0; return a; },
    parlat: parlat,
    temizle: function () { for (var i = V.length - 1; i >= 0; i--) if (V[i] !== window.OYUNCU) V.splice(i, 1); while (M.length) merCik(M.pop()); J.yakin.length = J.uzak.length = 0; PAR.length = SEK.length = 0; cosku = 0; HIL.forEach(function (h) { h.visible = false; }); }
  };
  var MR = { x: 0, z: 0, r: 0 };

  KAYIP.sistem('savas', { sira: 30, kur: function () { hilKur(); cubKur(); }, guncelle: function (dt) {
    if (cosku > 0) cosku -= dt; merAdim(dt); if (SEK.length) sekAdim(dt);
    for (var i = V.length - 1; i >= 0; i--) { var v = V[i]; if (!v) continue;
      if (v.havaT > 0) { v.havaT -= dt; if (v.durum === 'sersem' && v.can > 0) { v.ucusY = v.havaT > 0 ? 1.25 * Math.pow(sin(PI * min(1, max(0, v.havaT) / v.havaS)), .6) : 0; } else v.havaT = 0; }
      if (v.buzlu > 0 && (v.buzlu -= dt) <= 0) parYaz(v, 0);
      if (v.yanik > 0) { v.yanik -= dt; if ((v.yanikV -= dt) <= 0) { v.yanikV = .5; P.x = v.x; P.z = v.z; P.y = v.y + v.boy * .7; if (window.EFEKT) EFEKT.kivilcim(P, op(.35, '#ff8a2a', 3)); YO.guc = v.yanikG; YO.yon = v.yon || 0; if (v.can > 0 && !v.dokunulmaz) { v.vurul(YO); if (v.can <= 0) continue; } } }
      if (v.ix || v.iz) { // savrulma: hızlı başlar, yumuşak durur
        if (!v.sabit) { v.x += v.ix * dt; v.z += v.iz * dt; if (v !== window.OYUNCU && it(v, v.r) && abs(v.ix) + abs(v.iz) > 6) { v.ezik = max(v.ezik, .6); if (v.duvaraCarpti) v.duvaraCarpti(); v.ix *= -.35; v.iz *= -.35; } } var s = Math.exp(-7.5 * dt); v.ix *= s; v.iz *= s; if (abs(v.ix) + abs(v.iz) < .15) v.ix = v.iz = 0; }
      if (v.savruk > 0 && v.takim === 'dusman') { v.savruk -= dt; for (var j = 0; j < V.length; j++) { var w = V[j]; if (w === v || w.takim !== 'dusman' || w.can <= 0 || w.devMi || w.savruk > 0) continue; var dx = w.x - v.x, dz = w.z - v.z, r = w.r + v.r; if (dx * dx + dz * dz < r * r) { var a = Math.atan2(dx, dz); w.ix = sin(a) * 4.5 * (1 - (w.agir || 0)); w.iz = cos(a) * 4.5 * (1 - (w.agir || 0)); w.ezik = .5; w.savruk = .01; if (w.sersemlet) w.sersemlet(.5); ses('vurYumusak', { guc: .5, hiz: .85, ara: .05 }); } } } }
  }, herKare: function (dt) {
    for (var i = PAR.length - 1; i >= 0; i--) { var v = PAR[i]; parYaz(v, (v._par > .55 ? .92 : v._par * 1.3) * (v.devMi ? .5 : 1)); if (v._par <= 0) { PAR.splice(i, 1); continue; } v._par = max(0, v._par - dt * 7.5); }
    for (i = 0; i < HIL.length; i++) { var h = HIL[i]; if (!h.visible) continue; if (ZAMAN.olcek === 0 && h.t > h.sure * .3) continue; h.t += dt; if (h.bagli) { h.position.x = h.bagli.x; h.position.z = h.bagli.z; } h.material.uniforms.p.value = min(1, h.t / h.sure); if (h.t >= h.sure) h.visible = false; }
    cubYaz(dt);
  }, sifirla: function () { S.temizle(); } });
})();
