/* Yelhan: rüzgâr yeleli altın at (bozkır koruyucusu). Yalnız GÖRÜNÜŞ ve HAREKET; savaşı dev_yelhan_2.js'te. Sahibi: k_yelhan.
   YELHAN.olustur(o) → h     Yüzü +z'ye bakar; sırtı ~7, kulakları ~11 birim. Oyun h.grup'u gezdirir ve döndürür (rotation.y).
     h.grup · h.guncelle(dt,t) her karede bir kez (KUKLA.canlan'ı oyun kendisi çağırır)
     h.poz(ad, sure?)  poza yayla geçer; sure verilirse o kadar sonra 'dur'a döner. h.pozAd, h.pozT (o pozda geçen sn)
        uyku       yere kıvrılmış uyur            uyanis    esner, doğrulur (2.4 sn'de ayakta)
        dur        ayakta, canlı bekler           dinle     başını eğip kulak oynatır, şaşkın
        yuru       ağır yürüyüş (h.hiz 3)         dortnal   ağırlıklı dörtnal (h.hiz birim/sn, ~13); ayaklar o hızda yere basılı kalır
        saldiri1_hazir  toynağıyla yeri eşeler, başını indirir      saldiri1  = dortnal, baş ileri (hortumların arasından koşu)
        saldiri2_hazir  şaha kalkar, ön ayaklar havada koşar        saldiri2  ön toynaklar yere iner (.22 sn'de basar → olay 'bas')
        saldiri3_hazir  başını yana toplar, yelesi döner            saldiri3  boynunu savurur, hortum yollar (.20 sn → olay 'savur')
        kay        kayarak durur: arka ayaklar altta, ön ayaklar gergin (~.9 sn; oyun h.grup'u yavaşlatır)
        sersem     ZAYIF AN: nefes nefese, başı alçak, kulaklar düşük, yelesi iner
        hatirla    başını göğe kaldırır, bir an şaha kalkar          egil      ön dizini kırıp Feza'nın önünde eğilir
        sevin      yerinde oynak adımlar, baş sallar                 bin       sırtına binilsin diye alçalır
        takma adlar: sersemle, zayif → sersem; kos → dortnal; saha → saldiri2_hazir; hortum → saldiri3
     h.hedef(ad,{x,y,z}|null)  grup içi konuma yayla uzanır: bas, onL, onR, arkaL, arkaR (null: poz yönetir) · kuyruk, yele: esinti yönü eklenir
     h.goz(k) 0 kapalı..1 açık · h.bak(x,y,z) dünya noktasına bakar (h.bak(null) bırakır) · h.sis(k) 0..1 mor pırıltı · h.isikla(k) 0..1 altın parlama
     h.nokta(ad, v?) → dünya konumu: bas, burun, boyun, gogus, sirt, sagri, yele, kuyruk, onL, onR, arkaL, arkaR
     h.olay = (ad, x, y, z) => {}  toynak yere basınca 'adim' (sesi, tozu), 'bas', 'savur' · h.hiz · h.esinti (0..2 yele gücü) · h.parca:{kk, yele, sis} · h.bosalt()
   YELHAN.hortum({boy:7, r:2.2}) → { grup, guncelle(dt), guc(k 0..1 doğar/söner) }  (1 çizim; savaş dosyası isterse kullanır) */
/* Altı devin ortağı (tek bölümlük pakette tek dev yüklenir, bu yüzden her dev dosyasının başında aynısı durur; ilk yüklenen geçerli).
   adim(d): takılana gizli yardım. 40 sn ilerleme yoksa (ya da dövüş çok uzadıysa) dev kendi hatasıyla açılır: tanim.kendi(d); o sırada ilk isabet büyük pay götürür. Vurmayana işlemez, iyi oynayanda hiç açılmaz.
      seyrek(kökler): Feza bu parçaların arkasında kalınca önündeki yer noktalı seyrelir (SEKIL.feza) · el(d): düğmelerde en çok bir gösteren el; zayıf anda kılıç, öteki zamanda iksir */
window.DEVORTAK = window.DEVORTAK || (function () {
  'use strict';
  const YENI = new WeakMap(), VAR = 'varying vec3 vOnde;\n', ANA = /void main\s*\(\s*(void)?\s*\)\s*\{/; let say = 0;
  const TEST = 'if(uFeza.w>.5&&vOnde.z>uFeza.z+.7){ vec2 oq=(vOnde.xy/vOnde.z-uFeza.xy/uFeza.z)*uFeza.z; float ok=1.-smoothstep(.8,1.5,length(oq*vec2(1.,.8))); ivec2 oi=ivec2(gl_FragCoord.xy)&3; float ob=float((oi.x*2+oi.y*7+((oi.x&oi.y)*5))&7)/8.; if(ok*.78>ob+.03) discard; }';
  function sar(m) {
    const es = m.onBeforeCompile, ak = m.customProgramCacheKey; m.onBeforeCompile = function (s, c) { es.call(m, s, c); if (s.vertexShader.indexOf('#include <project_vertex>') < 0 || !ANA.test(s.fragmentShader)) return; s.uniforms.uFeza = SEKIL.feza; s.vertexShader = VAR + s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\nvOnde=mvPosition.xyz;'); s.fragmentShader = (/uniform vec4 uFeza;/.test(s.fragmentShader) ? '' : 'uniform vec4 uFeza;\n') + VAR + s.fragmentShader.replace(ANA, a => a + TEST); };
    m.customProgramCacheKey = () => 'devOnde' + ak.call(m); m.needsUpdate = true; YENI.set(m, m); return m;
  }
  /* kuklanın boyası kendinindir; ötekiler ortak olabilir: kopyası alınır (yer ve dekor seyrelmesin) */
  function malz(m, kendi) { let y = YENI.get(m); if (y) return y; if (m.isShaderMaterial) return m; if (kendi) return sar(m); const ud = m.userData; m.userData = {}; y = m.clone(); m.userData = y.userData = ud; y.onBeforeCompile = m.onBeforeCompile; y.customProgramCacheKey = m.customProgramCacheKey; YENI.set(m, y); return sar(y); }
  const K = { d: null };
  function indir(d, p) { const L = d.tanim.evreler, taban = (L[d.evre - 1].bit || 0) * d.canMax; d.can = Math.max(taban, d.can - p * d.canMax); if (d.evre < L.length) { if (d.can <= taban + .5) d.evreBitir(); } else d.can = Math.max(.5, d.can); }
  function yardim(d) {
    const t = d.toplamSure || 0, u = OYUNCU, y = 1 - d.pay(); if (K.d !== d || t < K.son) Object.assign(K, { d, y: 0, t, z: t, vt: -99, v: null, ac: 0, ic: 0, vur: 0, can: d.can }); K.son = t;
    if (!/^(gez|uyari|saldiri|acik|zayif)$/.test(d.durum)) { K.t = K.z = t; K.can = d.can; K.ac = K.ic = 0; return; }
    if (y > K.y + .05) { K.y = y; K.t = t; } const vr = u.vurus || u.yetenekte; if (vr && vr !== K.v) { K.v = vr; K.vt = t; }
    const geri = t > 60 && y < (t - 45) / (190 * (1 + .25 * (ZORLUK.kademe - 1)));
    if (d.durum === 'zayif') { if (!K.ic) { K.ic = 1; K.vur = 0; K.can = d.can; } K.z = t; if (d.can < K.can - .0001 && !K.vur && (geri || K.ac) && t - K.vt < 2) { K.vur = 1; indir(d, t > 140 ? .34 : .17); } K.can = d.can; return; }
    if (K.ic) K.ic = K.ac = 0;
    if ((t - K.t > 40 && t - K.z > 12 || geri && t - K.z > 16) && t - K.vt < 6 && d.tanim.kendi && d.tanim.kendi(d)) { K.ac = 1; K.z = t; }
  }
  return {
    /* yetenek isabeti (o.buyu): zayıf anda tek isabet devin en çok %6'sı, öteki zamanda can eksiltmez */
    buyu(d, o) { if (o.buyu) o.guc = d.durum === 'zayif' ? Math.min(o.guc, d.canMax * .06 / (d.zayifKat || 1)) : .001; },
    adim(d) { this.el(d); yardim(d); },
    seyrek(L) { L.forEach(g => g && g.traverse(o => { if (o.isMesh && o.material) o.material = Array.isArray(o.material) ? o.material.map(m => malz(m, o.isSkinnedMesh)) : malz(o.material, o.isSkinnedMesh); })); },
    el(d) {
      if (++say % 4 || !window.ARAYUZ || !ARAYUZ.kok) return; const L = ARAYUZ.kok.querySelectorAll('.ar-el,.dr-el'); if (!L.length) return; const zayif = d.durum === 'zayif', yerde = window.ISARET && ISARET.eller.length > 0; let bir = null, i;
      if (!yerde) { for (i = 0; i < L.length && !bir; i++) if (L[i].parentNode.classList.contains(zayif ? 'ar-kilic' : 'ar-iksir')) bir = L[i]; for (i = 0; i < L.length && !bir; i++) if (!zayif || !L[i].parentNode.classList.contains('ar-iksir')) bir = L[i]; }
      for (i = 0; i < L.length; i++) L[i].style.visibility = L[i] === bir ? '' : 'hidden';
    }
  };
})();
(function () {
  'use strict';
  const V = (x, y, z) => new THREE.Vector3(x, y, z), PI = Math.PI, kis = MV.kis, yum = MV.yum, sin = Math.sin, cos = Math.cos;
  const REN = { al: '#f2b548', acik: '#ffe2a0', koyu: '#d98a2b', corap: '#fff3d8', burun: '#f3bfa0', altin: '#ffc62e', altin2: '#e08a12', altinA: '#fff0a0', bordo: '#a62a4c', bordo2: '#7a1d44', turkuaz: '#27c3c4', toynak: '#c9791f' };
  /* dinlenme duruşu */
  const C0 = V(0, 5.3, 0), ON0 = V(0, 5.4, .6), AR0 = V(0, 5.5, -.9), HIP = V(0, 4.4, -2.6), GOG0 = V(0, 6.25, 2.15), BAS0 = V(0, 9.35, 3.75), BRX = .34, NB = 5;
  const BA = ['onL', 'onR', 'arkaL', 'arkaR'], BAC = [
    [V(1.02, 4.35, 1.95), V(1.04, 2.5, 2.1), V(1.04, .98, 1.86), V(1.06, 0, 2.12)], null,
    [V(1.08, 4.45, -2.25), V(1.06, 2.65, -3.35), V(1.06, 1.0, -3.0), V(1.08, 0, -2.72)], null];
  const ay = v => V(-v.x, v.y, v.z); BAC[1] = BAC[0].map(ay); BAC[3] = BAC[2].map(ay);
  const a1 = V(), a2 = V(), a3 = V(), a4 = V(), t1 = V(), t2 = V(), q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), e1 = new THREE.Euler(), X1 = V(1, 0, 0);
  function bez(o, a, b, c, d, t) { const u = 1 - t; return o.set(0, 0, 0).addScaledVector(a, u * u * u).addScaledVector(b, 3 * u * u * t).addScaledVector(c, 3 * u * t * t).addScaledVector(d, t * t * t); }
  function bezT(o, a, b, c, d, t) { const u = 1 - t; return o.set(0, 0, 0).addScaledVector(a, -3 * u * u).addScaledVector(b, 3 * u * u - 6 * u * t).addScaledVector(c, 6 * u * t - 3 * t * t).addScaledVector(d, 3 * t * t).normalize(); }
  const c0 = V(), c1 = V(), c2 = V(), c3 = V();
  /* boyun: göğüsten öne yukarı çıkar, kuğu gibi kıvrılıp başın arkasından girer */
  function boyunEgri(gog, bas, qg, qb) { const L = gog.distanceTo(bas); c0.copy(gog); c3.set(0, -.12, -.30).applyQuaternion(qb).add(bas); c1.set(0, .34 * L, .06 * L).applyQuaternion(qg).add(gog); c2.set(0, .16, -.34).applyQuaternion(qb).multiplyScalar(L).add(c3); }

  /* ---------- gövdeye tam oturan zırh ve örtü: ışınla yüzeyi bulur ---------- */
  const eli = (c, r) => (x, y, z) => { x -= c[0]; y -= c[1]; z -= c[2]; const a = x / r[0], b = y / r[1], e = z / r[2], k = Math.sqrt(a * a + b * b + e * e); return k < 1e-4 ? -1 : k * (k - 1) / Math.hypot(a / r[0], b / r[1], e / r[2]); };
  const kaps = (a, b, r0, r1) => { const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], uu = u[0] * u[0] + u[1] * u[1] + u[2] * u[2]; return (x, y, z) => { x -= a[0]; y -= a[1]; z -= a[2]; const t = kis((x * u[0] + y * u[1] + z * u[2]) / uu, 0, 1); return Math.hypot(x - u[0] * t, y - u[1] * t, z - u[2] * t) - r0 - (r1 - r0) * t; }; };
  function sdf(L, k) { const F = []; L.forEach(p => { if (p.boya || p.oy) return; (p.cift ? [1, -1] : [1]).forEach(s => { const m = v => [v[0] * s, v[1], v[2]]; F.push({ k: p.k || k, f: p.kap ? kaps(m(p.kap[0]), m(p.kap[1]), p.r0, p.r1) : eli(m(p.top), Array.isArray(p.r) ? p.r : [p.r, p.r, p.r]) }); }); }); return (x, y, z) => { let d = 1e3; for (const e of F) d = SEKIL.kolay(d, e.f(x, y, z), e.k); return d; }; }
  function isin(f, o, d, uzak, pay) { let t = uzak; for (let i = 0; i < 60; i++) { const e = f(o.x + d.x * t, o.y + d.y * t, o.z + d.z * t); if (e < pay + .002 || t < .1) break; t -= (e - pay) * .8; } return V(o.x + d.x * t, o.y + d.y * t, o.z + d.z * t); }
  /* yama: yer(u,v,pay) → nokta (u,v 0..1); kenarı içeri kıvrık, hafif kalın levha */
  function yama(yer, nu, nv, kalin, uvb) {
    const P = [], U = [], I = [], nn = nu + 3, mm = nv + 3; for (let i = 0; i < nn; i++) for (let j = 0; j < mm; j++) { const ic = i === 0 || j === 0 || i === nn - 1 || j === mm - 1, u = kis((i - 1) / nu, 0, 1), v = kis((j - 1) / nv, 0, 1), p = yer(u, v, ic ? -.10 : kalin); P.push(p.x, p.y, p.z); U.push((u - .5) * uvb[0], v * uvb[1]); }
    for (let i = 0; i < nn - 1; i++) for (let j = 0; j < mm - 1; j++) { const a = i * mm + j, b = a + mm; I.push(a, b, a + 1, b, b + 1, a + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals();
    const m = Math.floor(nn / 2) * mm + Math.floor(mm / 2), q = yer(.5, .5, kalin + .5), n = g.attributes.normal; if ((q.x - P[m * 3]) * n.getX(m) + (q.y - P[m * 3 + 1]) * n.getY(m) + (q.z - P[m * 3 + 2]) * n.getZ(m) < 0) { for (let i = 0; i < I.length; i += 3) { const t = I[i]; I[i] = I[i + 1]; I[i + 1] = t; } g.setIndex(I); g.computeVertexNormals(); } return g;
  }
  const NN = n => MV.pc ? n : Math.round(n * .9), N2 = n => MV.pc ? n : Math.round(n * .7);
  /* koçboynuzu: iki yana açılan sarmal (düzlemde) */
  function sarmal(cx, cy, b, yan, n = 13) { const L = []; for (let i = 0; i <= n; i++) { const t = i / n, a = -PI * .5 + t * PI * 2.15, r = b * (1 - t * .72); L.push([cx + yan * (b * .95 + cos(a + PI * .5 + PI) * r * 1.0), cy + sin(a + PI * .5) * r + b * .25 * (1 - t)]); } return L; }

  function parcalar() {
    const R = REN, P = [], nk = [], ta = []; e1.set(BRX, 0, 0); q2.setFromEuler(e1); q1.identity(); boyunEgri(GOG0, BAS0, q1, q2); for (let i = 0; i < NB; i++) { nk.push(bez(V(), c0, c1, c2, c3, i / (NB - 1))); ta.push(bezT(V(), c0, c1, c2, c3, i / (NB - 1))); }
    const T = [
      { kap: [[0, 5.45, -1.7], [0, 5.3, -.2]], r0: 1.42, r1: 1.5, renk: R.al, kemik: 'arka' }, { kap: [[0, 5.3, -.2], [0, 5.35, 1.5]], r0: 1.5, r1: 1.45, renk: R.al, kemik: 'on' },
      { top: [0, 5.35, 2.05], r: [1.42, 1.62, 1.35], renk: R.al, kemik: 'on' }, { top: [0, 5.75, -2.35], r: [1.42, 1.4, 1.5], renk: R.al, kemik: 'arka' },
      { top: [.95, 4.95, 1.85], r: [.72, 1.35, .95], renk: R.al, kemik: 'on', cift: true, tekKemik: true }, { top: [.95, 5.05, -2.45], r: [.80, 1.45, 1.22], renk: R.al, kemik: 'arka', cift: true, tekKemik: true }];
    const kr = [1.18, 1.0, .86, .76, .70], B = T.slice(); for (let i = 0; i < NB - 1; i++) B.push({ kap: [nk[i].toArray(), nk[i + 1].toArray()], r0: kr[i], r1: kr[i + 1], renk: R.al, kemik: 'boyun' + i, k: .5 });
    [['on', 0], ['ar', 2]].forEach(([ad, i]) => { const b = BAC[i].map(v => v.toArray()), on = i === 0; B.push(
      { kap: [b[0], b[1]], r0: on ? .66 : .78, r1: .44, renk: R.al, kemik: ad + 'U', cift: true, k: .4 }, { top: b[1], r: on ? [.46, .50, .46] : [.44, .54, .52], renk: R.al, kemik: ad + 'D', cift: true, k: .2 },
      { kap: [b[1], b[2]], r0: .40, r1: .34, renk: R.corap, kemik: ad + 'D', cift: true, k: .2 }, { top: b[2], r: .44, renk: R.corap, kemik: ad + 'B', cift: true, k: .2 }, { kap: [b[2], [b[3][0], .45, b[3][2] - .02]], r0: .36, r1: .44, renk: R.corap, kemik: ad + 'B', cift: true, k: .2 }); });
    B.push({ boya: true, top: [0, 3.7, 0], r: [1.2, .75, 3.0], renk: R.acik, sert: 0 }, { boya: true, top: [0, 6.0, 3.6], r: [.8, 1.8, .9], renk: R.acik, sert: 0 });
    P.push({ ad: 'on', mil: ON0.toArray() }, { ad: 'arka', mil: AR0.toArray() }); nk.forEach((n, i) => P.push({ ad: 'boyun' + i, mil: n.toArray() }));
    P[1].g = [{ g: SEKIL.hamur(B, { k: .6, n: NN(74), golge: .8 }), tur: 'boya' }];
    /* ---------- göğüs zırhı: bordo astar, altın levha, turkuaz göz, koçboynuzu işleme ---------- */
    const f = sdf(B.slice(0, 7), .6), gm = V(0, 5.2, 1.1), zd = (u, v, pay) => { const a = (u - .5) * 2, alt = -.92 + .95 * Math.pow(Math.abs(a), 1.7) + .05 * Math.abs(sin(a * PI * 2.5)), ust = .20 + .46 * Math.pow(Math.abs(a), .9), e = ust + (alt - ust) * v, y = a * 1.62; return isin(f, gm, V(sin(y) * cos(e), sin(e), cos(y) * cos(e)), 4.5, pay); };
    const za = (u, v, p) => zd(.5 + (u - .5) * 1.06, -.05 + v * 1.12, p), egri = (L, pay) => L.map(([u, v]) => zd(u, v, pay)), bo = (L, r, renk, c = .5, seg) => ({ g: SEKIL.boru(L, r, r, { seg: seg || N2(L.length * 2), kes: MV.pc ? 7 : 5 }), renk, tur: 'metal', cizgi: c });
    const kenar = v => { const L = []; for (let i = 0; i <= 22; i++) L.push([i / 22, v]); return L; };
    P[0].g = [{ g: yama(za, N2(40), N2(12), .06, [10, 3]), renk: R.bordo, tur: 'kumas' }, { g: yama(zd, N2(40), N2(14), .15, [10, 3]), renk: (x, y, z, a, b, c, r) => r.set(R.altin2).lerp(new THREE.Color(R.altin), yum(3.7, 6.2, y)), tur: 'metal' },
      bo(egri(kenar(.02), .17), .085, R.altinA, .6), bo(egri(kenar(.98), .19), .09, R.altinA, .6, N2(60)), bo(egri(kenar(.13), .17), .045, R.bordo2, 0)];
    const ek = (m, L) => L.forEach(x => m.push(x)), G = P[0].g; [[.5, .50, .20, 1], [.27, .50, .15, .72], [.73, .50, .15, .72]].forEach(([u, v, b, o]) => {
      [1, -1].forEach(y => ek(G, [bo(egri(sarmal(0, 0, b, y).map(([x, yy]) => [u + x * .40, v + yy * .95]), .19), .062 * o + .012, R.turkuaz, .5), ]));
      const m = zd(u, v - .02, .20), d = m.clone().sub(gm).normalize(); G.push({ g: SEKIL.top(1, { seg: N2(16) }), M: new THREE.Matrix4().compose(m, new THREE.Quaternion().setFromUnitVectors(V(0, 0, 1), d), V(.27 * o, .33 * o, .16)), renk: o === 1 ? '#ff5a6e' : '#ff7a54', tur: 'parlak', cizgi: .7 }, { g: SEKIL.halka(1, .2, { seg: N2(18), kes: 6 }), M: new THREE.Matrix4().compose(m, new THREE.Quaternion().setFromUnitVectors(V(0, 0, 1), d), V(.32 * o, .38 * o, .25)), renk: R.altinA, tur: 'metal', cizgi: .5 }); });
    for (let i = 0; i < 9; i++) { const u = .10 + i * .10, m = zd(u, 1.0, .20); G.push({ g: SEKIL.tombul([[0, -.42], [.12, -.34], [.15, -.18], [.05, 0], [0, .02]], N2(9)), konum: m.toArray(), renk: i % 2 ? R.turkuaz : R.altinA, tur: 'parlak', cizgi: .5 }); }
    /* ---------- sırt örtüsü ve eyer: bozkır kilimi (deseni boyada) ---------- */
    const od = (u, v, pay) => { const a = (u - .5) * 3.5, z = -1.75 + v * 2.35, cx = V(0, 5.35, z); return isin(f, cx, V(sin(a), cos(a), 0), 3.4, pay); }, oe = L => L.map(([u, v]) => od(u, v, .17)), ke = []; for (let i = 0; i <= 14; i++) ke.push([0, i / 14]);
    const ortu = yama(od, N2(34), N2(18), .13, [3.5, 1]); G.push({ g: ortu, renk: R.bordo, tur: 'kumas' }, bo(oe(kenar(0)), .075, R.altin), bo(oe(kenar(1)), .075, R.altin), bo(oe(ke), .085, R.altin), bo(oe(ke.map(p => [1, p[1]])), .085, R.altin));
    [0, 1].forEach(k => { for (let i = 0; i < 6; i++) { const m = od(k, .08 + i * .168, .16); G.push({ g: SEKIL.tombul([[0, -.55], [.13, -.5], [.10, -.2], [.12, -.1], [.05, 0], [0, .02]], N2(8)), konum: m.toArray(), renk: i % 2 ? R.turkuaz : R.altin, tur: 'parlak', cizgi: .5 }); } });
    G.push({ g: SEKIL.hamur([{ top: [0, 6.88, -.45], r: [.78, .20, 1.0], renk: '#8a3a2a' }, { top: [0, 7.12, .42], r: [.46, .42, .2], renk: '#8a3a2a' }, { top: [0, 7.10, -1.28], r: [.72, .46, .2], renk: '#8a3a2a' }], { k: .35, n: N2(16) }), tur: 'parlak' }, bo([[-.62, 7.2, -1.36], [-.35, 7.52, -1.42], [0, 7.6, -1.44], [.35, 7.52, -1.42], [.62, 7.2, -1.36]], .08, R.altin), { g: SEKIL.top(.17, { seg: 10 }), konum: [0, 7.55, .5], renk: R.altin, tur: 'metal', cizgi: .7 });
    P.forEach(p => 0); // örtü iki kemiğe yayılır: ön/arka bükülürken yırtılmasın
    G.forEach(e => { if (e.g.attributes.skinIndex) return; const M = e.M || new THREE.Matrix4().compose(V(...(e.konum || [0, 0, 0])), new THREE.Quaternion(), V(1, 1, 1)), p = e.g.attributes.position, n = p.count, si = new Uint8Array(n * 4), sw = new Float32Array(n * 4), v = V(); for (let i = 0; i < n; i++) { v.fromBufferAttribute(p, i).applyMatrix4(M); const w = yum(-1.3, .3, v.z); si[i * 4 + 1] = 1; sw[i * 4] = w; sw[i * 4 + 1] = 1 - w; } e.g.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4)); e.g.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4)); e.g.userData.kemik = ['on', 'arka']; });
    /* boyun halkası */
    { const n = nk[1].clone().lerp(nk[2], .25), q = new THREE.Quaternion().setFromUnitVectors(V(0, 0, 1), ta[1]); P[3].g = [{ g: SEKIL.halka(1.06, .13, { seg: N2(30), kes: 7 }), M: new THREE.Matrix4().compose(n, q, V(1, 1.02, 1)), renk: R.altin, tur: 'metal' }, { g: SEKIL.halka(1.10, .06, { seg: N2(30), kes: 5 }), M: new THREE.Matrix4().compose(n.clone().addScaledVector(ta[1], -.17), q, V(1, 1.02, 1)), renk: R.turkuaz, tur: 'parlak', cizgi: .5 }];
      const on = V(1, 0, 0).cross(ta[1]).normalize(), m = n.clone().addScaledVector(on, 1.12); P[3].g.push({ g: SEKIL.top(.26, { seg: 12 }), konum: m.toArray(), olcek: [1, 1.2, .7], renk: '#ff5a6e', tur: 'parlak', cizgi: .7 }); }
    /* ---------- toynaklar ---------- */
    [['on', 0], ['ar', 2]].forEach(([ad, i]) => { const b = BAC[i]; P.push({ ad: ad + 'U', cift: true, mil: b[0].toArray() }, { ad: ad + 'D', cift: true, mil: b[1].toArray() }, { ad: ad + 'B', cift: true, mil: b[2].toArray(), g: [
      { g: SEKIL.tombul([[0, 0], [.60, 0], [.61, .10], [.50, .52], [.40, .60], [0, .62]], N2(16), { keskin: true }), konum: [b[3].x, 0, b[3].z], olcek: [1, 1, 1.08], renk: [R.toynak, R.altin], tur: 'parlak' },
      { g: SEKIL.halka(.46, .085, { seg: N2(18), kes: 6 }), konum: [b[3].x, .60, b[3].z], donme: [PI / 2, 0, 0], renk: R.altinA, tur: 'metal', cizgi: .6 }] }); });
    /* ---------- baş ---------- */
    const H = (x, y, z) => [BAS0.x + x, BAS0.y + y, BAS0.z + z], BL = [
      { top: H(0, .10, .10), r: [.86, .84, .90], renk: R.al, kemik: 'bas' }, { top: H(.40, -.34, .22), r: [.46, .62, .64], renk: R.al, kemik: 'bas', cift: true, tekKemik: true },
      { kap: [H(0, .06, .6), H(0, -.26, 1.75)], r0: .66, r1: .50, renk: R.al, kemik: 'bas' }, { top: H(0, -.34, 2.05), r: [.62, .50, .52], renk: R.burun, kemik: 'bas' }, { top: H(.32, -.14, 2.24), r: [.27, .27, .30], renk: R.burun, kemik: 'bas', cift: true, tekKemik: true },
      { top: H(.48, .10, .62), r: [.40, .46, .40], renk: R.al, kemik: 'bas', cift: true, tekKemik: true }];
    const bl2 = BL.concat([{ oy: true, top: H(.38, -.08, 2.50), r: [.12, .13, .13], cift: true, tekKemik: true }, { boya: true, top: H(.38, -.08, 2.48), r: [.15, .16, .2], renk: '#a5564e', sert: .8, cift: true, tekKemik: true }, { boya: true, top: H(0, .5, 1.3), r: [.26, .5, 1.6], renk: R.corap, sert: .5 }]);
    const fb = sdf(BL, .3), bd = (u, v, pay) => { const z = -.05 + v * 1.55, en = (.38 - .06 * v) * (1 - .55 * Math.pow(v, 5)), a = (u - .5) * 2 * en; return isin(fb, V(BAS0.x, BAS0.y - .15 - z * .1, BAS0.z + z), V(sin(a), cos(a), .10).normalize(), 2.2, pay); }, bke = []; for (let i = 0; i <= 10; i++) bke.push([0, i / 10]); for (let i = 1; i <= 10; i++) bke.push([i / 10, 1]); for (let i = 9; i >= 0; i--) bke.push([1, i / 10]);
    const gm2 = bd(.5, .30, .12);
    P.push({ ad: 'bas', mil: BAS0.toArray(), g: [{ g: SEKIL.hamur(bl2, { k: .3, n: NN(34) }), tur: 'boya' },
      { g: yama(bd, N2(12), N2(14), .09, [1, 1]), renk: [R.altin2, R.altin], tur: 'metal' }, bo(bke.map(([u, v]) => bd(u, v, .10)), .055, R.altinA, .5, N2(40)),
      { g: SEKIL.top(1, { seg: N2(14) }), konum: gm2.toArray(), donme: [-1.35, 0, 0], olcek: [.19, .27, .13], renk: '#ff5a6e', tur: 'parlak', cizgi: .6 }, { g: SEKIL.halka(1, .22, { seg: 16, kes: 6 }), konum: gm2.toArray(), donme: [-1.35, 0, 0], olcek: [.22, .30, .2], renk: R.altinA, tur: 'metal', cizgi: .4 },
      ...[1, -1].map(y => bo(sarmal(0, 0, .23, y).map(([x, yy]) => bd(.5 + x * 1.25, .66 - yy * .75, .11)), .042, R.turkuaz, .4)),
      { g: SEKIL.halka(.80, .06, { seg: N2(26), kes: 6 }), konum: H(0, -.12, 1.42), donme: [.28, 0, 0], olcek: [.79, .80, 1], renk: R.bordo, tur: 'boya', cizgi: .5 },
      ...[0, 1, 2].map(i => ({ g: SEKIL.boru([H(.92 + i * .07, .62 - i * .09, 1.02 - i * .10), H(1.06 + i * .09, .76 - i * .08, 1.06 - i * .12), H(1.15 + i * .12, .95 - i * .09, 1.0 - i * .14)], .05, .016, { seg: 5, kes: 5 }), renk: '#4a2320', tur: 'boya', cizgi: 0, cift: true }))] });
    P.push({ ad: 'cene', ust: 'bas', mil: H(0, -.45, .55), g: [{ g: SEKIL.hamur([{ kap: [H(0, -.62, .8), H(0, -.74, 1.85)], r0: .36, r1: .34, renk: R.al, kemik: 'cene' }, { top: H(0, -.72, 1.98), r: [.44, .26, .40], renk: R.burun, kemik: 'cene' }, { boya: true, top: H(0, -.46, 1.9), r: [.36, .16, .52], renk: '#c04a5c', sert: .8 }], { k: .25, n: NN(15) }), tur: 'boya' }] });
    P.push({ ad: 'kulak', cift: true, ust: 'bas', mil: H(.46, .78, -.12), yay: { sert: 80, sonum: 7, uc: [.1, .9, 0], sallan: .03, hiz: 1.7 }, g: [{ g: SEKIL.koni(.40, 1.75, { karin: .55, yassi: .62, egri: .35, kes: 10, seg: 8 }), konum: H(.46, .70, -.14), donme: [.02, .35, -.30], renk: [R.al, R.al, R.koyu], tur: 'boya' }, { g: SEKIL.koni(.26, 1.35, { karin: .6, yassi: .5, egri: .35, seg: 7 }), konum: H(.50, .82, .02), donme: [.02, .35, -.30], renk: ['#ffb9a0', '#ffd9b8'], tur: 'boya', cizgi: 0 }] });
    P.forEach(p => { if (!p.g) delete p.g; }); return P;
  }

  /* ---------- yaylar ---------- */
  class Yay3 { constructor(v, f, s) { this.p = v.clone(); this.h = v.clone(); this.v = V(); this.f = f; this.s = s; }
    adim(dt) { const w = this.f * 2 * PI, n = Math.max(1, Math.ceil(dt * w / .5)), d = dt / n; for (let i = 0; i < n; i++) { this.v.addScaledVector(a1.copy(this.h).sub(this.p), w * w * d).multiplyScalar(Math.exp(-2 * this.s * w * d)); this.p.addScaledVector(this.v, d); } } }
  class Yay1 { constructor(x, f, s) { this.p = this.h = x; this.v = 0; this.f = f; this.s = s; } adim(dt) { const w = this.f * 2 * PI, n = Math.max(1, Math.ceil(dt * w / .5)), d = dt / n; for (let i = 0; i < n; i++) { this.v = (this.v + (this.h - this.p) * w * w * d) * Math.exp(-2 * this.s * w * d); this.p += this.v * d; } } }

  /* ---------- yele, perçem ve kuyruk: rüzgâr ve ışık şeritleri (noktalar dokuda, 2 çizim) ---------- */
  const NP = 12;
  function seritler(p, mil) {
    const S = [], r = MV.rasgele(41), ekle = (kem, yer, yon, boy, en, ton, gr) => S.push({ kem, yer: V(...yer).sub(mil[kem]), yon: V(...yon).normalize(), boy, en, ton, gr, f: r() * 6.28 });
    e1.set(BRX, 0, 0); q2.setFromEuler(e1); q1.identity(); boyunEgri(GOG0, BAS0, q1, q2); const ny = MV.pc ? 46 : 32;
    for (let i = 0; i < ny; i++) { const t = i / (ny - 1) * .98, y = (i % 3 - 1), b = bez(V(), c0, c1, c2, c3, t), g = bezT(V(), c0, c1, c2, c3, t), ar = V(1, 0, 0).cross(g).negate().normalize(), rr = [1.18, 1.0, .86, .76, .70], k = t * 4, kr = rr[Math.floor(k)] + (rr[Math.min(4, Math.ceil(k))] - rr[Math.floor(k)]) * (k % 1), u = b.clone().addScaledVector(ar, kr * .84); u.x += y * .24; ekle('boyun' + Math.min(NB - 1, Math.round(t * (NB - 1))), u.toArray(), [y * .85 + (r() - .5) * .3, ar.y * .9 + .45, ar.z * .9], (4.3 + r() * 1.9 - Math.abs(t - .5) * 1.4) * (1 - .38 * yum(.65, 1, t)), .20 + r() * .13, r(), 0); }
    for (let i = 0; i < 9; i++) { const y = (i - 4) / 4; ekle('bas', [BAS0.x + y * .28, BAS0.y + .80, BAS0.z - .12 + (i % 2) * .12], [y * .9 + .1, .75, i % 2 ? .5 : -.4], (i % 2 ? 1.25 : 1.9) + r() * .5, .15 + r() * .08, r(), i % 2 ? 1 : 0); }
    const nk = MV.pc ? 30 : 22; for (let i = 0; i < nk; i++) { const a = i / nk * 2 * PI, q = i % 2 ? .24 : .10; ekle('arka', [cos(a) * q, 6.25 + sin(a) * q, -3.72], [cos(a) * .35, .5 + sin(a) * .25, -.8], 5.8 + r() * 2.4, .26 + r() * .16, r(), 2); }
    const N = S.length, D = new Float32Array(N * NP * 4), X = new Float32Array(N * NP * 3), Xo = new Float32Array(N * NP * 3), dk = new THREE.DataTexture(D, NP, N, THREE.RGBAFormat, THREE.FloatType);
    const sg = MV.pc ? 26 : 18, AS = [], AT = [], AR = [], I = []; S.forEach((s, i) => { for (let j = 0; j <= sg; j++) for (let k = -1; k <= 1; k++) { AS.push(i, s.en, s.ton, s.gr); AT.push(j / sg, k, s.f); } const b = i * (sg + 1) * 3; for (let j = 0; j < sg; j++) for (let k = 0; k < 2; k++) { const a = b + j * 3 + k; I.push(a, a + 1, a + 3, a + 1, a + 4, a + 3); } });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(AT, 3)); g.setAttribute('aS', new THREE.Float32BufferAttribute(AS, 4)); g.setIndex(I); g.boundingSphere = new THREE.Sphere(V(), 1e4);
    const u = { uD: { value: dk }, uZ: { value: 0 }, uK: { value: 1 }, uIsi: { value: 0 }, uSis: { value: 0 }, uOrtam: MV.ortam };
    const VS = hale => `uniform highp sampler2D uD; uniform float uK; attribute vec4 aS; varying vec3 vT; varying vec4 vS; varying float vC;
      vec3 al(int i){ return texelFetch(uD,ivec2(clamp(i,0,${NP - 1}),int(aS.x+.5)),0).xyz; }
      vec3 eg(float t){ float x=t*${NP - 1}.; int i=int(floor(min(x,${NP - 2}.999))); float f=x-float(i); vec3 a=al(i-1),b=al(i),c=al(i+1),d=al(i+2); return .5*((2.*b)+(-a+c)*f+(2.*a-5.*b+4.*c-d)*f*f+(-a+3.*b-3.*c+d)*f*f*f); }
      void main(){ float t=position.x; vec3 q=eg(t), tg=normalize(eg(min(t+.03,1.))-eg(max(t-.03,0.))+1e-5), v=normalize(cameraPosition-q), sd=normalize(cross(tg,v)+1e-5);
        float w=aS.y*uK*(.30+.95*sin(3.1416*pow(min(t*.9+.05,1.),.8)))*(1.-pow(t,5.)); ${hale ? 'w=w*1.9+.10*uK; q-=v*.25*uK;' : 'q+=v*(1.-abs(position.y))*w*.35;'}
        vT=vec3(t,position.y,position.z); vS=aS; vC=w; gl_Position=projectionMatrix*viewMatrix*vec4(q+sd*position.y*w,1.); }`;
    const FS = hale => MV.GLSL + `uniform float uZ,uIsi,uSis; uniform vec3 uOrtam; varying vec3 vT; varying vec4 vS; varying float vC;
      void main(){ float t=vT.x, y=vT.y, ak=uZ*(vS.w>1.5?1.5:1.15); vec3 kok=mix(R(255.,214.,120.),R(255.,236.,190.),vS.z), uc=mix(R(40.,184.,214.),R(120.,228.,220.),fract(vS.z*3.7)); uc=mix(uc,R(255.,204.,84.),step(.70,fract(vS.z*7.3)));
        vec3 c=mix(kok,R(255.,246.,222.),smoothstep(.04,.30,t)); c=mix(c,uc,smoothstep(.26,.78,t)); c=mix(c,mix(R(255.,206.,84.),R(255.,250.,210.),t),uIsi*.7); c=mix(c,R(190.,150.,240.),uSis*.55);
        ${hale ? `float a=exp(-y*y*3.5)*(1.-smoothstep(.55,1.,t))*smoothstep(0.,.12,t)*(.07+.10*uIsi); gl_FragColor=vec4(c,a);` : `
        float ip=gr(vec2(y*3.2+vT.z*5.,t*5.-ak*1.6)), kes=smoothstep(.62,1.,t); if(ip<kes*.95-.12+abs(y)*kes*.4) discard;
        float cz=abs(fract(y*1.6+vT.z+sin(t*7.-ak*2.+vT.z)*.18)-.5); c*=mix(vec3(.80,.72,.86),vec3(1.),smoothstep(-.9,.15,y+.35*sin(t*5.+vT.z))); c=mix(c,vec3(1.),(1.-ks(.10,cz))*.5*smoothstep(.05,.25,t));
        float is=smoothstep(.80,1.,sin(t*9.-ak*4.+vT.z)); c=mix(c,vec3(1.,.99,.92),is*.55);
        c=mix(c,mix(R(186.,120.,84.),R(40.,110.,160.),smoothstep(.2,.7,t)),ks(.88,abs(y))*(1.-smoothstep(.75,.95,t))*.85);
        gl_FragColor=vec4(c*uOrtam,1.);`}
        #include <colorspace_fragment>
        ${hale ? 'gl_FragColor=vec4(gl_FragColor.rgb*gl_FragColor.a,gl_FragColor.a*.3);' : ''}
      }`;
    const m1 = new THREE.ShaderMaterial({ uniforms: u, vertexShader: VS(0), fragmentShader: FS(0), side: THREE.DoubleSide }), m2 = new THREE.ShaderMaterial({ uniforms: u, vertexShader: VS(1), fragmentShader: FS(1), side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor });
    const G = new THREE.Group(), A = new THREE.Mesh(g, m1), Hh = new THREE.Mesh(g, m2); A.frustumCulled = Hh.frustumCulled = false; Hh.renderOrder = 3; G.add(A, Hh);
    let ilk = true, z = 0, bi = 0; const kok = V(), d = V(), wq = new THREE.Quaternion(), hi = new THREE.Matrix4(), hv = V(), il = V(), y2 = V(), cg = V();
    function fizik(dt, ruz, dus, olc) { z += dt; const hm = p.bas.matrixWorld; hi.copy(hm).invert(); il.set(0, 0, 1).applyQuaternion(wq); y2.set(il.z, 0, -il.x);
      for (let i = 0; i < N; i++) { const s = S[i], b = p[s.kem], o = i * NP * 3, L = s.boy * olc / (NP - 1); kok.copy(s.yer).applyMatrix4(b.matrixWorld); d.copy(s.yon).transformDirection(b.matrixWorld); if (s.gr === 1) d.y += .1;
        const R3 = ruz * (s.gr === 1 ? .45 : s.gr === 2 ? .8 : 1), wv = 1 + ruz * .5;
        for (let j = 0; j < NP; j++) { const k = o + j * 3; if (j < 2 || ilk) { X[k] = kok.x + d.x * L * j; X[k + 1] = kok.y + d.y * L * j; X[k + 2] = kok.z + d.z * L * j; if (ilk) { Xo[k] = X[k]; Xo[k + 1] = X[k + 1]; Xo[k + 2] = X[k + 2]; } continue; }
          const t = j / (NP - 1), fz = z * 3.0 * wv - t * 5.2 + s.f, sv = sin(fz) * (.35 + t) * (5 + 6 * R3), yv = cos(fz * .83 + s.f) * (.3 + t) * (4 + 5 * R3), ivy = (s.gr === 1 ? 4 : 1) + R3 * (s.gr === 2 ? 5 : 9) * (1 - t * .55) - dus * 30 - (s.gr === 2 ? 12 : 7) - Math.max(0, .9 - R3) * 16, geri = -(6 + 22 * R3 + Math.max(0, R3 - .9) * 24) * (s.gr === 1 ? .7 : 1) * (1 - dus * .3), yan = (s.yon.x) * (6 + 5 * R3) * (1 - t * .5);
          const ax = il.x * geri + y2.x * (sv + yan) + cg.x, ayy = ivy + yv, az = il.z * geri + y2.z * (sv + yan) + cg.z, sn = .90;
          const x0 = X[k], y0 = X[k + 1], z0 = X[k + 2]; X[k] += (x0 - Xo[k]) * sn + ax * dt * dt; X[k + 1] += (y0 - Xo[k + 1]) * sn + ayy * dt * dt; X[k + 2] += (z0 - Xo[k + 2]) * sn + az * dt * dt; Xo[k] = x0; Xo[k + 1] = y0; Xo[k + 2] = z0;
          { const e = .13 * (1 - t * .6), bx = 2 * X[k - 3] - X[k - 6], by = 2 * X[k - 2] - X[k - 5], bz = 2 * X[k - 1] - X[k - 4]; X[k] += (bx - X[k]) * e; X[k + 1] += (by - X[k + 1]) * e; X[k + 2] += (bz - X[k + 2]) * e; Xo[k] += (bx - X[k]) * e * .5; Xo[k + 1] += (by - X[k + 1]) * e * .5; Xo[k + 2] += (bz - X[k + 2]) * e * .5; }
          if (j < 4) { const q = (4 - j) * .05; X[k] += (kok.x + d.x * L * j - X[k]) * q; X[k + 1] += (kok.y + d.y * L * j - X[k + 1]) * q; X[k + 2] += (kok.z + d.z * L * j - X[k + 2]) * q; }
          let dx = X[k] - X[k - 3], dy = X[k + 1] - X[k - 2], dz = X[k + 2] - X[k - 1]; const l = L / (Math.sqrt(dx * dx + dy * dy + dz * dz) || 1); X[k] = X[k - 3] + dx * l; X[k + 1] = X[k - 2] + dy * l; X[k + 2] = X[k - 1] + dz * l; if (s.gr === 0 && j > 1) { hv.set(X[k], X[k + 1], X[k + 2]).applyMatrix4(hi); if (hv.z > -.2 && hv.z < 3.4 && hv.y > -1.6 && Math.abs(hv.x) < 1.45) { /* yüzün önü hep açık: teller iki yana ayrılır */
              const sg2 = Math.abs(s.yon.x) > .16 ? Math.sign(s.yon.x) : i & 1 ? 1 : -1, w = yum(-.2, .4, hv.z) * .30; hv.x += (sg2 * 1.5 - hv.x) * w; hv.z -= .10 * w; hv.applyMatrix4(hm); X[k] = hv.x; X[k + 1] = hv.y; X[k + 2] = hv.z; } }
          const yt = y00 + .15 * olc; if (X[k + 1] < yt) X[k + 1] = yt; } }
      ilk = false; }
    let y00 = 0; const son = V(1e9, 0, 0), w0 = V();
    return { G, u, cg, sifirla() { ilk = true; }, guncelle(dt, ruz, dus, grup) { grup.getWorldQuaternion(wq); grup.getWorldScale(w0); const olc = w0.y; w0.setFromMatrixPosition(grup.matrixWorld); y00 = w0.y; if (w0.distanceToSquared(son) > 36) ilk = true; son.copy(w0); u.uK.value = olc; if (ilk) { fizik(1 / 60, ruz, dus, olc); bi = .8; } bi = Math.min(bi + dt, dt > .2 ? 1 : .8); let n = 0; while (bi >= 1 / 60 && n < 50) { fizik(1 / 60, ruz, dus, olc); bi -= 1 / 60; n++; } u.uZ.value = z % 600;
        for (let i = 0, j = 0; i < X.length; i += 3, j += 4) { const n = (j >> 2) % NP, a = n > 0 && n < NP - 1 ? .27 : 0, b = 1 - 2 * a; /* kıvrımlar köşesiz */ for (let k = 0; k < 3; k++) D[j + k] = X[i + k] * b + (a ? (X[i + k - 3] + X[i + k + 3]) * a : 0); D[j + 3] = 1; } dk.needsUpdate = true; }, bosalt() { g.dispose(); dk.dispose(); m1.dispose(); m2.dispose(); } };
  }

  /* ---------- unutma sisi ve altın pırıltı (tek çizim) ---------- */
  function tozlar() {
    const n = MV.pc ? 64 : 44, g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); const A = new Float32Array(n * 4), r = MV.rasgele(9); for (let i = 0; i < n; i++) { A[i * 4] = r(); A[i * 4 + 1] = r(); A[i * 4 + 2] = r(); A[i * 4 + 3] = i < n * .4 ? 0 : 1; } g.setAttribute('aR', new THREE.InstancedBufferAttribute(A, 4)); g.instanceCount = n;
    const u = { uZ: { value: 0 }, uSis: { value: 0 }, uIsi: { value: 0 }, uB: { value: V(0, 5, 0) } };
    const m = new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, vertexShader: `attribute vec4 aR; uniform float uZ,uSis,uIsi; uniform vec3 uB; varying vec2 vQ; varying vec4 vR; varying float vL;
      void main(){ vR=aR; vQ=position.xy; float h=aR.x*6.2832+uZ*(.25+.2*aR.y)*(aR.w>.5?1.6:1.), l=fract(aR.z+uZ*(aR.w>.5?.22:.07)); vL=l; float rr=(2.0+1.7*aR.y); vec3 q=uB+vec3(sin(h)*rr,aR.w>.5?(l-.55)*7.:(l-.45)*4.5,cos(h)*rr*1.45+.4);
        float b=aR.w>.5?(.10+.16*aR.y)*(.6+.4*sin(uZ*6.+aR.x*40.))*step(.01,max(uSis,uIsi)):(1.5+1.1*aR.y)*step(.01,uSis); vec4 e=modelViewMatrix*vec4(q,1.); e.xy+=position.xy*b*length(modelMatrix[1].xyz); gl_Position=projectionMatrix*e; }`,
      fragmentShader: MV.GLSL + `uniform float uZ,uSis,uIsi; varying vec2 vQ; varying vec4 vR; varying float vL; void main(){ float d=length(vQ), ko=smoothstep(0.,.2,vL)*(1.-smoothstep(.75,1.,vL)); if(d>1.) discard;
        if(vR.w<.5){ float a=(1.-smoothstep(.1,1.,d+(gr(vQ*2.+vR.xy*9.+uZ*.25)-.5)*.7))*ko*uSis*.40; vec3 c=mix(R(132.,92.,210.),R(206.,164.,248.),smoothstep(-.6,.8,vQ.y)); a*=1.5; gl_FragColor=vec4(c,a); }
        else { float s=max(0.,1.-d), y=max(1.-abs(vQ.x*vQ.y)*14.-d,0.); vec3 c=mix(R(236.,196.,255.),R(255.,226.,120.),step(uSis,uIsi)); float a=(s*s*.8+y)*ko*max(uSis,uIsi); gl_FragColor=vec4(c,a); }
        #include <colorspace_fragment>
        gl_FragColor=vec4(gl_FragColor.rgb*gl_FragColor.a,gl_FragColor.a*(vR.w<.5?1.:.2));
      }` });
    const M = new THREE.Mesh(g, m); M.frustumCulled = false; M.renderOrder = 4; M.visible = false; return { M, u, bosalt() { g.dispose(); m.dispose(); } };
  }

  /* ---------- pozlar: her kare hedefleri yazar; yaylar ağırlığı verir. s: y,z,px,yaw,roll gövde · kalk şaha kalkma açısı (arka ayaklar üstünde) · fl bel · h* baş kayması (göğse göre) · r* baş dönüşü · cene, kul (0 dik..1 yatık), kulA (ayrık) ---------- */
  const SIF = { y: 0, z: 0, px: 0, yaw: 0, roll: 0, kalk: 0, fl: 0, hx: 0, hy: 0, hz: 0, rx: 0, ry: 0, rz: 0, cene: 0, kul: 0, kulA: 0, nef: 1, nh: 1.7, ruz: .5, dus: 0, gf: 1.5, bf: 1.6, af: 3.2, kap: 0, hal: 'dur' };
  const pence = (t, a, b) => yum(a, b, t);
  const POZ = {
    dur: { g(s, t) { s.roll = sin(t * .7) * .018; s.hx = sin(t * .55) * .18; s.ry = sin(t * .55) * .14; s.hy = sin(t * 1.1) * .06; s.kulA = Math.max(0, sin(t * .9)) * .5; s.hal = 'dur'; }, a(h, i, t) { h.yer(i, 0, 0, 0, 0); if (i === 0) { const k = Math.max(0, sin(t * .5 - 1.2) - .93) * 14; h.yer(0, 0, .5 * k * Math.abs(sin(t * 5)), .25 * k, .3 * k); } } },
    uyku: { g(s, t) { s.gf = .9; s.bf = .8; s.y = -3.15; s.roll = .08; s.hx = 1.5; s.hy = -3.55 + sin(t * 1.1) * .08; s.hz = 1.0; s.rx = .10; s.ry = -.35; s.rz = -.16; s.kul = .75; s.ruz = .12; s.dus = .3; s.nh = 1.1; s.nef = 1.9; s.kap = 1; s.af = 2; }, a(h, i) { h.kat(i); } },
    uyanis: { g(s, t) { const k = pence(t, .7, 2.0); s.gf = 1.1; s.bf = 1.2; s.y = -3.15 * (1 - k); s.px = -.22 * sin(PI * kis((t - .7) / 1.3, 0, 1)); s.hy = -2.4 + 2.4 * pence(t, .1, .9) + .5 * sin(PI * kis(t / 2.6, 0, 1)); s.hx = 1.0 * (1 - k); s.rx = -.25 * sin(PI * kis(t / 2, 0, 1)); s.rz = sin(kis(t - 1.8, 0, .9) * 21) * .22 * (1 - pence(t, 2.2, 2.7)); s.cene = .8 * sin(PI * kis((t - .2) / 1.1, 0, 1)); s.ruz = .2 + k * .5; s.kap = .75 * (1 - pence(t, .4, 1.7)); s.hal = 'saskin'; if (t < 1.8) s.hal = 'uykulu'; }, a(h, i, t) { const k = i < 2 ? pence(t, .5, .95) : pence(t, 1.2, 1.7); if (k < .5) h.kat(i); else h.yer(i, 0, 0, i < 2 ? .5 * (1 - pence(t, 1.3, 2.2)) : 0, 0); } },
    dinle: { g(s, t) { const y = sin(t * .9) > 0 ? 1 : -1; s.hx = .7 * y; s.hy = -1.1; s.hz = .9; s.rz = .42 * y; s.ry = -.18 * y; s.rx = -.10; s.kulA = .5 + .5 * sin(t * 5); s.hal = 'saskin'; s.bf = 1.3; }, a(h, i) { h.yer(i, 0, 0, i === 0 ? .4 : 0, 0); } },
    yuru: { g(s, t, h) { h.yuruGov(s); }, a(h, i) { h.yuruAyak(i); } },
    dortnal: { g(s, t, h) { h.dortGov(s, 0); }, a(h, i) { h.dortAyak(i); } },
    saldiri1_hazir: { g(s, t) { s.y = -.35; s.z = -.35; s.px = .10; s.hy = -1.9 + sin(t * 5.2) * .16; s.hz = 1.1; s.rx = -.28 + sin(t * 5.2 + 1) * .05; s.kul = .25; s.ruz = .9; s.hal = 'dur'; s.cene = Math.max(0, sin(t * 5.2)) * .12; s.nh = 5; }, a(h, i, t) { if (i !== 0) { h.yer(i, i === 1 ? -.15 : 0, 0, i > 1 ? .3 : .5, 0); return; } const u = (t * 1.35) % 1, k = u < .45 ? u / .45 : 1 - (u - .45) / .55; h.yer(0, 0, u < .45 ? .95 * sin(PI * u / .45) : .02, u < .45 ? -.8 + 2.2 * k : -.8 + 2.2 * k, u < .45 ? .8 * (1 - k) : .25); } },
    saldiri1: { g(s, t, h) { h.dortGov(s, 1); }, a(h, i) { h.dortAyak(i); } },
    saldiri2_hazir: { g(s, t) { s.gf = 1.15; s.kalk = .92 + sin(t * 2.4) * .05; s.fl = .10; s.hy = -.2; s.hz = -.15; s.rx = .62 - .25 * pence(t, .1, .6); s.cene = .45 * pence(t, .2, .5) * (.6 + .4 * sin(t * 9)); s.kul = .1; s.ruz = 1.0; s.hal = 'saskin'; s.ry = sin(t * 2.1) * .10; }, a(h, i, t) { if (i > 1) { h.yer(i, i === 2 ? .25 : -.25, 0, .55 + (i === 2 ? .25 : 0), 0); return; } const q = t * 7 + (i ? PI : 0); h.govden(i, 0, 1.55 + sin(q) * .55, 1.35 + cos(q) * .55, 1.15 + sin(q + 1) * .4); } },
    saldiri2: { g(s, t) { const k = pence(t, 0, .2); s.gf = 3.0; s.bf = 2.2; s.y = -.75 * k * (1 - pence(t, .4, 1.0)); s.px = .14 * k * (1 - pence(t, .4, 1.0)); s.hy = -1.5 * (1 - pence(t, .5, 1.2)); s.hz = .6 * (1 - pence(t, .5, 1.2)); s.rx = -.22; s.kul = .3; s.ruz = 1.2; s.af2 = 6; }, a(h, i, t) { h.yer(i, i < 2 ? (i ? -.25 : .25) : 0, 0, i < 2 ? .5 : .2, 0); if (!h.bir && t > .22) { h.bir = 1; h.cagir('bas', 'onL'); } } },
    saldiri3_hazir: { g(s, t) { s.gf = 1.4; s.yaw = .22; s.roll = -.07; s.hx = -1.5 + sin(t * 7) * .22; s.hy = -.55 + cos(t * 7) * .22; s.hz = -.1; s.ry = -.75; s.rz = .25; s.kul = .2; s.ruz = 1.35; s.hal = 'dur'; s.cene = .1; s.burgu = 1; }, a(h, i) { h.yer(i, i % 2 ? -.35 : .35, 0, i === 1 ? -.3 : i === 0 ? .5 : 0, 0); } },
    saldiri3: { g(s, t) { const k = pence(t, 0, .28), b = 1 - pence(t, .65, 1.3); s.gf = 2.4; s.bf = 2.6; s.yaw = (.22 - .55 * k) * b; s.roll = .10 * k * b; s.hx = (-1.5 + 3.5 * k) * b; s.hy = (-.55 - .5 * sin(PI * k) + .1 * k) * b; s.hz = .9 * sin(PI * k * .8) * b; s.ry = (-.75 + 1.4 * k) * b; s.rz = (.25 - .5 * k) * b; s.ruz = 1.5; s.cene = .35 * k * b; s.burgu = b; }, a(h, i, t) { h.yer(i, i % 2 ? -.35 : .35, 0, i === 0 ? .1 : i === 1 ? .4 : 0, 0); if (!h.bir && t > .2) { h.bir = 1; h.cagir('savur', 'bas'); } } },
    kay: { g(s, t) { const k = 1 - pence(t, .75, 1.25); s.gf = 1.9; s.y = -1.0 * k; s.z = -.5 * k; s.px = -.30 * k; s.fl = .30 * k; s.hy = .1 * k; s.hz = -.45 * k; s.rx = .30 * k; s.cene = .4 * k; s.kul = .4; s.ruz = .9; s.hal = 'saskin'; s.roll = sin(t * 26) * .012 * k; }, a(h, i, t) { const k = 1 - pence(t, .8, 1.2), tt = sin(t * 34 + i * 2) * .05 * k; if (i < 2) h.yer(i, (i ? -.35 : .35) * k, .02, (i ? .9 : 1.35) * k + tt, -.42 * k); else h.yer(i, (i === 2 ? .4 : -.4) * k, .02, (i === 2 ? 2.0 : 1.5) * k + tt, -.30 * k); } },
    sersem: { g(s, t) { const n = sin(t * 6.4); s.gf = 1.3; s.bf = 1.4; s.y = -.62 + n * .09; s.px = .10; s.roll = sin(t * 1.3) * .04; s.hx = sin(t * 1.3) * .35; s.hy = -4.15 + n * .22; s.hz = 1.55; s.rx = -.55 + n * .05; s.rz = sin(t * 1.3 + .6) * .10; s.cene = .55 + n * .25; s.kul = .85; s.nh = 6.4; s.nef = 3.2; s.ruz = .08; s.dus = .55; s.hal = 'yorgun'; }, a(h, i) { h.yer(i, i % 2 ? -.42 : .42, 0, i < 2 ? .5 : -.15, 0); } },
    hatirla: { g(s, t) { const k = pence(t, 1.0, 1.5) * (1 - pence(t, 2.3, 2.8)); s.gf = 1.2; s.kalk = .8 * k; s.hy = -1.2 + 1.75 * pence(t, .1, .9); s.hz = -.2; s.rx = -.42 + .75 * k; s.rz = sin(t * 9) * .10 * pence(t, 2.6, 2.9) * (1 - pence(t, 3.6, 4)); s.cene = .5 * k; s.ruz = .5 + .8 * pence(t, .2, 1); s.hal = t < .9 ? 'saskin' : 'mutlu'; s.kap = .5 * (1 - pence(t, .1, .8)); }, a(h, i, t) { const k = pence(t, 1.0, 1.4) * (1 - pence(t, 2.2, 2.5)); if (i > 1 || k < .3) h.yer(i, 0, 0, i > 1 ? .4 * k : 0, 0); else { const q = t * 6 + (i ? PI : 0); h.govden(i, 0, 1.5 + sin(q) * .5, 1.3 + cos(q) * .5, 1.1); } } },
    egil: { g(s, t) { s.gf = .9; s.bf = .9; s.kalk = -.27; s.y = -.35; s.hy = -4.0; s.hz = .75; s.rx = .35 - .85 * yum(1.7, 2.6, t); s.kul = .15; s.ruz = .35; s.kap = .85 * (pence(t, .5, 1) - pence(t, 1.9, 2.5)); s.hal = 'mutlu'; s.nh = 1.5; }, a(h, i) { if (i === 0) h.yer(0, .15, .02, 1.9, -.15); else if (i === 1) h.yer(1, -.05, .30, -1.35, 1.35); else h.yer(i, i === 2 ? .15 : -.15, 0, .1, 0); } },
    sevin: { g(s, t) { const q = t * 2 * PI * 1.25; s.gf = 3; s.y = Math.abs(sin(q)) * .42 - .15; s.roll = sin(q) * .05; s.yaw = sin(q * .5) * .10; s.hy = -.15 + sin(q * 2) * .28; s.hx = sin(q * .5) * .5; s.rx = -.05 + sin(q * 2 + .8) * .16; s.rz = sin(q * .5) * .22; s.cene = .25 + .2 * sin(q); s.ruz = .9; s.hal = 'mutlu'; s.bf = 2.4; }, a(h, i, t) { const q = t * 2 * PI * 1.25 + (i === 0 || i === 3 ? 0 : PI), k = Math.max(0, sin(q)); h.yer(i, 0, k * (i < 2 ? 1.5 : .8), i < 2 ? k * .7 : k * .2, k * .9); h.af = 7; } },
    bin: { g(s, t) { s.gf = 1; s.bf = 1; s.y = -2.5; s.hx = 1.7; s.hy = -2.1; s.hz = -.4; s.ry = .55; s.rx = .05; s.rz = .1; s.hal = 'mutlu'; s.ruz = .35; }, a(h, i) { h.kat(i); } }
  };
  const TAKMA = { sersemle: 'sersem', zayif: 'sersem', kos: 'dortnal', saha: 'saldiri2_hazir', hortum: 'saldiri3', uyan: 'uyanis', selam: 'egil', saldiri1_vurus: 'saldiri1', saldiri2_vurus: 'saldiri2', saldiri3_vurus: 'saldiri3', saldiri1Hazir: 'saldiri1_hazir', saldiri2Hazir: 'saldiri2_hazir', saldiri3Hazir: 'saldiri3_hazir' };

  function olustur(o = {}) {
    const u = { uIsi: { value: 0 }, uSis: { value: 0 }, uZa: { value: 0 } };
    const kk = KUKLA.kur({ ad: 'yelhan', parcalar, u, kontur: 4.2, isl: .35, nefes: 0, geri: .05,
      desen: `if(id<.5){ float ip=gr(vec2(p.x*2.+p.z*1.2,p.y*1.1-p.z*.5)); c=mix(c,min(c*1.22+.03,1.),smoothstep(.52,.72,ip)*.55); isl=.55; }
        if(id>8.5&&id<9.5&&p.y>4.&&p.z<1.2&&p.z>-2.2){ vec2 k=vec2(abs(u.x)*4.,u.y*6.); float ke=min(min(u.y,1.-u.y)*2.35,(1.75-abs(u.x))*1.5); vec3 al=R(255.,206.,84.), tz=R(44.,196.,196.), kr=R(255.,240.,210.);
          float ba=abs(fract(k.x)-.5)+abs(fract(k.y)-.5); if(ke>.42){ c=mix(c,al,ks(.40,1.-ba)*0.+(1.-ks(.36,ba))); c=mix(c,R(150.,34.,74.),1.-ks(.26,ba)); c=mix(c,tz,1.-ks(.14,ba)); } else { float yo=u.y<.2||u.y>.8?u.x*5.:u.y*11.; float zz=abs(fract(yo)-.5)*.34+.12; c=mix(R(36.,120.,150.),kr,ks(0.,ke-zz)); c=mix(c,al,(1.-ks(.035,abs(ke-.40)))+(1.-ks(.03,abs(ke-.07)))); } isl=.05; }
        if(uIsi>.01){ float d1=gr(vec2(p.x*1.5+p.z,p.y*1.2-uZa*1.4)); c=mix(c,min(c*1.35+vec3(.20,.13,.02),1.),uIsi*(.45+.55*smoothstep(.4,.7,d1))); duz=max(duz,uIsi*.4); }
        if(uSis>.01&&(id<11.5||id>12.5)){ float s1=gr(p.xy*.55+vec2(uZa*.12,p.z*.5))*.6+gr(p.zy*1.1-uZa*.16)*.4; vec3 mr=mix(R(142.,104.,214.),R(222.,184.,255.),smoothstep(.3,.75,s1)); c=mix(c,mr,uSis*(.24+.40*smoothstep(.35,.62,s1))); vec2 yh=floor(p.xy*4.+p.z*2.); c=mix(c,vec3(1.,.94,1.),step(.965,hs(yh))*(.5+.5*sin(uZa*3.+hs(yh+3.)*40.))*uSis*(1.-smoothstep(.1,.32,length(fract(p.xy*4.+p.z*2.)-.5)))); isl*=1.-uSis*.6; }`,
      yuz: { ust: 'bas', goz: [[.63, 9.60, 4.62], .50], acik: .50, egim: .50, iris: '#8a4a1e', irisBoy: .86, ten: '#f6c768', tur: 'yuvarlak', cukur: .78, gulus: .6, ag: [0, 8.86, 6.22], agEn: .40, agEgim: -.15, yanak: [[.62, 9.0, 4.9], .42], yanakRenk: '#ff9a6e' } });
    const p = kk.p, mil = {}; Object.keys(p).forEach(a => { if (p[a].userData.ilk && p[a].parent === kk.grup) mil[a] = p[a].userData.ilk.clone(); });
    const ye = seritler(p, mil), tz = tozlar(); kk.grup.add(ye.G, tz.M);
    const nt = [], ndb = []; e1.set(BRX, 0, 0); q2.setFromEuler(e1); q1.identity(); boyunEgri(GOG0, BAS0, q1, q2); for (let i = 0; i < NB; i++) nt.push(bezT(V(), c0, c1, c2, c3, i / (NB - 1)));
    const bk = BAC.map((b, i) => ({ l0: b[0].distanceTo(b[1]), l1: b[1].distanceTo(b[2]), d0: b[1].clone().sub(b[0]).normalize(), d1: b[2].clone().sub(b[1]).normalize(), fe: b[2].clone().sub(b[3]), on: i < 2, ad: (i < 2 ? 'on' : 'ar'), y: i % 2 ? 'R' : 'L', kok: b[0].clone().sub(i < 2 ? ON0 : AR0) }));
    const sy = {}; ['y', 'z', 'px', 'yaw', 'roll', 'kalk', 'fl'].forEach(a => { sy[a] = new Yay1(0, 1.5, .62); }); ['rx', 'ry', 'rz'].forEach(a => { sy[a] = new Yay1(0, 1.9, .6); }); const cene = new Yay1(0, 4.5, .55), kulL = new Yay1(0, 3.2, .5), kulR = new Yay1(0, 3.2, .5);
    const bas = new Yay3(BAS0, 1.6, .62), aya = BAC.map(b => new Yay3(b[3], 3.2, .8)), ap = BAC.map(() => new Yay1(0, 4, .8)), s = Object.assign({}, SIF), dis = {}, govP = V(), govQ = new THREE.Quaternion(), onQ = new THREE.Quaternion(), arQ = new THREE.Quaternion(), onP = V(), arP = V(), basQ = new THREE.Quaternion(), HC = C0.clone().sub(HIP), GO = GOG0.clone().sub(ON0), BO = BAS0.clone().sub(ON0), bakN = V(), v1 = V(), v2 = V(), v3 = V();
    const tn0 = kk.u.uTen.value.clone(), tn1 = new THREE.Color('#c09af0'); let t = 0, nf = 0, fz = 0, ruz = .5, dus = 0, gozK = 1, bakV = false, isiH = 0, isi = 0, sisH = 0, sis = 0, donus = null, halS = ''; const yerde = [1, 1, 1, 1];
    const h = { grup: kk.grup, pozAd: 'dur', pozT: 0, hiz: 13, esinti: 1, af: 0, bir: 0, olay: null, parca: { kk, yele: ye, sis: tz },
      poz(ad, sure) { ad = TAKMA[ad] || ad; if (!POZ[ad]) ad = /hazir/.test(ad) ? 'saldiri1_hazir' : 'dur'; if (h.pozAd !== ad) { if (/^(dortnal|saldiri1|yuru)$/.test(ad)) { if (!/^(dortnal|saldiri1|yuru)$/.test(h.pozAd)) fz = .9; h.hiz = ad === 'yuru' ? 3 : Math.max(h.hiz, 8); } h.pozAd = ad; h.pozT = 0; h.bir = 0; } donus = sure || null; return h; },
      hedef(ad, v) { if (!v) delete dis[ad]; else (dis[ad] || (dis[ad] = V())).set(v.x, v.y, v.z); return h; },
      goz(k) { gozK = k == null ? 1 : kis(k, 0, 1); return h; }, sis(k) { sisH = kis(k, 0, 1); return h; }, isikla(k) { isiH = kis(k, 0, 1); return h; },
      bak(x, y, z) { bakV = x != null; if (bakV) x.isVector3 ? bakN.copy(x) : bakN.set(x, y, z); return h; },
      nokta(ad, v) { v = v || V(); const n = NOK[ad] || NOK.gogus, b = p[n[0]]; return v.copy(n[1]).sub(mil[n[0]]).applyMatrix4(b.matrixWorld); },
      cagir(ad, yer) { if (h.olay) { h.nokta(yer, v3); h.olay(ad, v3.x, v3.y, v3.z); } },
      /* ayak hedefleri */
      yer(i, dx, y, dz, eg) { aya[i].h.copy(BAC[i][3]); aya[i].h.x += dx; aya[i].h.y = y; aya[i].h.z += dz; ap[i].h = eg; },
      govden(i, dx, dy, dz, eg) { const b = bk[i]; v1.copy(BAC[i][3]).sub(b.on ? ON0 : AR0); v1.x += dx; v1.y += dy; v1.z += dz; aya[i].h.copy(v1.applyQuaternion(b.on ? onQ : arQ).add(b.on ? onP : arP)); ap[i].h = eg - sy.kalk.p; },
      kat(i) { const y = i % 2 ? -1 : 1; if (i < 2) { aya[i].h.set(y * 1.35, .42, i ? 1.55 : 2.0); ap[i].h = 1.45; } else { aya[i].h.set(y * 1.75, .30, -1.5); ap[i].h = .25; } },
      yuruGov(s) { const q = fz * 2 * PI; s.y = -.12 + sin(q * 2) * .09; s.roll = sin(q) * .035; s.yaw = sin(q) * .03; s.hy = -.35 + sin(q * 2 + .9) * .22; s.hz = .25 + sin(q * 2) * .12; s.rx = -.12 + sin(q * 2 + 1.4) * .05; s.ruz = .55; s.gf = 3; s.bf = 2.4; },
      yuruAyak(i) { adimla(i, [.5, 0, .25, .75][i] , .64, .75, .55, 0); },
      dortGov(s, sal) { const q = fz * 2 * PI, k = kis(h.hiz / 13, .5, 1.2); s.gf = 5; s.bf = 3; s.y = (-.18 + .46 * cos(q - 5.3)) * k; s.px = -.155 * cos(q - .9) * k; s.fl = .17 * cos(q - 5.6) * k; s.z = .12 * sin(q); s.hy = -1.15 - sal * .6 + .34 * cos(q - 2.6) * k; s.hz = .85 + sal * .5 + .40 * cos(q - 3.4) * k; s.rx = -.26 - sal * .06 + .11 * cos(q - 3.0) * k; s.kul = .35; s.cene = .10 + .14 * Math.max(0, cos(q - 1)); s.ruz = 1.25; s.nh = 6; s.hal = 'dur'; },
      dortAyak(i) { adimla(i, [.40, .53, .02, .15][i], .27, 1.9, 1.45, 1); },
      guncelle(dt, zt) {
        if (!(dt > 0)) dt = 0; t += dt; h.pozT += dt; if (donus && h.pozT > donus) { donus = null; h.poz('dur'); } const P = POZ[h.pozAd]; Object.assign(s, SIF); s.af2 = 0; s.burgu = 0; h.af = 0;
        const yr = h.pozAd === 'yuru', D = yr ? .64 : .27; fz += dt * (yr ? .42 + h.hiz * .10 : .72 + h.hiz * .052); P.g(s, h.pozT, h);
        for (const a in sy) { const y = sy[a]; y.f = a[0] === 'r' && a !== 'roll' ? s.bf : s.gf; y.h = s[a]; } nf += dt * s.nh; const ne = sin(nf) * s.nef;
        for (const a in sy) sy[a].adim(dt);
        /* gövde: şaha kalkınca sağrıdan döner */
        e1.set(sy.px.p - sy.kalk.p, sy.yaw.p, sy.roll.p, 'YXZ'); govQ.setFromEuler(e1); v1.copy(HC).applyAxisAngle(X1, -sy.kalk.p); govP.copy(HIP).add(v1); govP.y += sy.y.p + ne * .018 - Math.max(0, sy.kalk.p) * .55; govP.z += sy.z.p + Math.max(0, sy.kalk.p) * .5;
        q1.setFromAxisAngle(X1, sy.fl.p * .5); onQ.copy(govQ).multiply(q1); q1.setFromAxisAngle(X1, -sy.fl.p * 1.1); arQ.copy(govQ).multiply(q1);
        onP.copy(ON0).sub(C0).applyQuaternion(govQ).add(govP); arP.copy(AR0).sub(C0).applyQuaternion(govQ).add(govP); p.on.position.copy(onP); p.on.quaternion.copy(onQ); p.arka.position.copy(arP); p.arka.quaternion.copy(arQ); const sis2 = 1 + ne * .013; p.on.scale.set(sis2, 1 + ne * .006, 1); p.arka.scale.set(sis2, 1 + ne * .006, 1);
        /* baş */
        if (dis.bas) bas.h.copy(dis.bas); else { v1.copy(BO); v1.x += s.hx; v1.y += s.hy + ne * .02; v1.z += s.hz; bas.h.copy(v1.applyQuaternion(onQ).add(onP)); } bas.f = s.bf + 1; bas.adim(dt); if (bas.p.y < 1.25) bas.p.y = 1.25;
        let by = sy.ry.p, bx = sy.rx.p; if (bakV) { v1.copy(bakN); kk.grup.worldToLocal(v1).sub(bas.p); const ya = Math.atan2(v1.x, v1.z), di = Math.atan2(-v1.y, Math.hypot(v1.x, v1.z)); kk.yuz.bak(kis((ya - by) * 1.3, -1, 1), kis(-(di - bx - .5) * 1.0, -1, 1)); by += kis(ya - by, -.5, .5) * .6; } else kk.yuz.bak(sin(t * .55) * .25, -.15);
        e1.set(BRX + bx, by, sy.rz.p, 'YXZ'); basQ.setFromEuler(e1); p.bas.position.copy(bas.p); p.bas.quaternion.copy(basQ);
        v1.copy(GO).applyQuaternion(onQ).add(onP); boyunEgri(v1, bas.p, onQ, basQ); for (let i = 0; i < NB; i++) { const b = p['boyun' + i], q = i / (NB - 1); bez(b.position, c0, c1, c2, c3, q); bezT(t1, c0, c1, c2, c3, q); q1.setFromAxisAngle(t2.set(0, 1, 0), by * q * .8); t1.applyQuaternion(q2.copy(q1).invert()); b.quaternion.setFromUnitVectors(nt[i], t1).premultiply(q1); }
        cene.h = s.cene; cene.adim(dt); p.cene.rotation.x = Math.max(0, cene.p) * .55; kulL.h = s.kul - s.kulA * .4; kulR.h = s.kul + s.kulA * .5; kulL.adim(dt); kulR.adim(dt); p.kulakL.rotation.set(-kulL.p * .9, 0, -kulL.p * .55); p.kulakR.rotation.set(-kulR.p * .9, 0, kulR.p * .55);
        if (halS !== s.hal) kk.yuz.hal(halS = s.hal); const kp = Math.max(1 - gozK, s.kap); kk.yuz.kirp(0).kapak(kp > .85 ? 0 : Math.min(.62, kp * .8)).kas(kp > .05 || s.hal === 'yorgun' ? 1 : .6).agiz(0).gulus(.7).saskin(s.hal === 'saskin' ? .3 : 0).mutlu(kp > .85 ? 1 : 0); /* kapalı göz gülümseyen yay: karşıdan çatık görünmesin */ /* kapak hep içten yukarı: üstten bakınca bile yumuşak */
        /* bacaklar: toynak hedefi → bilek → diz (iki kemikli) */
        for (let i = 0; i < 4; i++) { const b = bk[i], f = aya[i]; P.a(h, i, h.pozT); if (dis[BA[i]]) f.h.copy(dis[BA[i]]); f.f = h.af || s.af2 || s.af; f.adim(dt); ap[i].f = f.f * 1.1; ap[i].adim(dt); if (f.p.y < 0) f.p.y = 0;
          const bas0 = f.p.y < .12; if (bas0 && !yerde[i] && dt > 0) h.cagir('adim', BA[i]); yerde[i] = bas0;
          const U = p[b.ad + 'U' + b.y], Dd = p[b.ad + 'D' + b.y], B = p[b.ad + 'B' + b.y]; U.position.copy(b.kok).applyQuaternion(b.on ? onQ : arQ).add(b.on ? onP : arP);
          e1.set(ap[i].p, 0, 0); q1.setFromEuler(e1); v1.copy(b.fe).applyQuaternion(q1).add(f.p); v2.copy(v1).sub(U.position); let L = v2.length(); const mx = (b.l0 + b.l1) * .995, mn = 1.0; if (L > mx) { v1.copy(U.position).addScaledVector(v2, mx / L); L = mx; } else if (L < mn) { v1.copy(U.position).addScaledVector(v2, mn / L); L = mn; }
          v2.copy(v1).sub(U.position).normalize(); const ca = kis((b.l0 * b.l0 + L * L - b.l1 * b.l1) / (2 * b.l0 * L), -1, 1), sa = Math.sqrt(1 - ca * ca); v3.set(0, 0, b.on ? 1 : -1).applyQuaternion(b.on ? onQ : arQ); v3.addScaledVector(v2, -v3.dot(v2)).normalize();
          Dd.position.copy(U.position).addScaledVector(v2, b.l0 * ca).addScaledVector(v3, b.l0 * sa); t1.copy(Dd.position).sub(U.position).normalize(); U.quaternion.setFromUnitVectors(b.d0, t1); t1.copy(v1).sub(Dd.position).normalize(); Dd.quaternion.setFromUnitVectors(b.d1, t1); B.position.copy(v1); B.quaternion.copy(q1); }
        /* ışık, sis, şeritler */
        isi = MV.yak(isi, isiH, 2.5, dt); sis = MV.yak(sis, sisH, 2, dt); u.uIsi.value = isi; u.uSis.value = sis; kk.u.uTen.value.copy(tn0).lerp(tn1, sis * .6); u.uZa.value = t % 500; ye.u.uIsi.value = isi; ye.u.uSis.value = sis; tz.u.uSis.value = sis; tz.u.uIsi.value = isi; tz.u.uZ.value = t % 500; tz.u.uB.value.copy(govP); tz.M.visible = sis > .02 || isi > .02;
        ruz = MV.yak(ruz, s.ruz * h.esinti + isi * .2, 3, dt); dus = MV.yak(dus, s.dus, 3, dt); ye.cg.set(0, 0, 0); if (s.burgu) ye.cg.set(sin(t * 9) * 30, 0, cos(t * 9) * 30).multiplyScalar(s.burgu); if (dis.yele) ye.cg.add(dis.yele); if (dis.kuyruk) ye.cg.add(dis.kuyruk); kk.grup.updateMatrixWorld(true); ye.guncelle(dt, ruz, dus, kk.grup);
      },
      bosalt() { ye.bosalt(); tz.bosalt(); kk.bosalt(); } };
    /* bir ayağın adımı: basılıyken h.hiz ile geri kayar (yerde sabit görünür), sonra katlanıp öne uzanır */
    function adimla(i, of, D, yk, eg, dort) { const fr = dort ? .72 + h.hiz * .052 : .42 + h.hiz * .10, R = Math.min(2.5, h.hiz * D / fr / 2), q = ((fz - of) % 1 + 1) % 1, on = i < 2, or = dort ? (on ? .55 : .75) : .1; h.af = 9; if (q < D) { const w = q / D; h.yer(i, 0, 0, or + R * (1 - 2 * w), w > .7 ? (w - .7) * 1.6 : 0); } else { const w = (q - D) / (1 - D), z = -R + 2 * R * yum(.05, .92, w), y = yk * (on ? 1 : .72) * Math.pow(sin(PI * Math.pow(w, .85)), 1.1); h.yer(i, 0, y, or + z + (dort ? .55 * sin(PI * w) * (on ? 1 : .3) : 0), eg * sin(PI * Math.min(1, w * 1.12)) * (1 - w * .55) + (w < .15 ? .4 * (1 - w / .15) : 0)); } }
    const NOK = { bas: ['bas', V(0, 9.5, 4.2)], burun: ['bas', V(0, 9.0, 6.2)], boyun: ['boyun2', mil.boyun2.clone()], gogus: ['on', V(0, 5.2, 3.5)], sirt: ['on', V(0, 7.25, -.4)], sagri: ['arka', V(0, 7.1, -2.4)], yele: ['boyun3', mil.boyun3.clone().add(V(0, .7, -.9))], kuyruk: ['arka', V(0, 6.2, -4.2)], onL: ['onBL', BAC[0][3]], onR: ['onBR', BAC[1][3]], arkaL: ['arBL', BAC[2][3]], arkaR: ['arBR', BAC[3][3]] };
    if (o.poz) h.poz(o.poz); h.guncelle(0, 0); return h;
  }

  /* ---------- hortum: altın ve turkuaz rüzgâr kurdeleleri ---------- */
  function hortum(o = {}) {
    const H = o.boy || 7, R = o.r || 2.2, g = new THREE.CylinderGeometry(1, 1, 1, MV.pc ? 40 : 28, MV.pc ? 26 : 18, true).translate(0, .5, 0), u = { uZ: { value: Math.random() * 9 }, uG: { value: 0 }, uB: { value: new THREE.Vector2(R, H) }, uOrtam: MV.ortam };
    const m = new THREE.ShaderMaterial({ uniforms: u, side: THREE.DoubleSide, vertexShader: `uniform float uZ,uG; uniform vec2 uB; varying vec2 vQ; varying float vN; void main(){ float y=position.y, r=uB.x*(.16+.84*pow(y,1.35))*uG*(1.+.07*sin(y*17.-uZ*7.)); vec3 q=vec3(position.x*r+sin(uZ*2.1+y*3.4)*.22*uB.x*y,y*uB.y*uG,position.z*r+cos(uZ*1.7+y*3.)*.22*uB.x*y); vQ=vec2(uv.x,y); vec3 n=normalize(normalMatrix*vec3(position.x,-.4,position.z)); vN=dot(n,vec3(-.48,.70,.53)); gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.); }`,
      fragmentShader: MV.GLSL + `uniform float uZ; uniform vec3 uOrtam; varying vec2 vQ; varying float vN; void main(){ float s=vQ.x*3.+vQ.y*3.1-uZ*1.15, f=fract(s), k=floor(s), e=abs(f-.5)*2.; float en=.52+.16*sin(vQ.y*9.+uZ*2.)-.25*smoothstep(.8,1.,vQ.y); float ip=gr(vec2(vQ.x*14.-uZ*6.,vQ.y*16.)); if(e>en+(ip-.5)*.28||vQ.y>.97) discard;
        vec3 c=mix(R(255.,200.,84.),R(255.,236.,178.),smoothstep(.1,.7,vQ.y)); c=mix(c,R(112.,220.,226.),smoothstep(.45,1.,vQ.y)*(.55+.45*step(.5,mod(k,3.)))); c*=mix(vec3(.90,.80,.84),vec3(1.),smoothstep(-.4,.4,gl_FrontFacing?vN:-vN-.35)); c=mix(c,vec3(1.),smoothstep(.62,.7,ip)*.6); c=mix(c,R(176.,112.,70.),ks(en-.09,e)*.6); gl_FragColor=vec4(c*uOrtam,1.);
        #include <colorspace_fragment>
      }` });
    const G = new THREE.Group(), a = new THREE.Mesh(g, m); a.frustumCulled = false; G.add(a); let hd = 1; return { grup: G, u, guc(k) { hd = kis(k, 0, 1); }, guncelle(dt) { u.uZ.value += dt; u.uG.value = MV.yak(u.uG.value, hd, 5, dt); G.visible = u.uG.value > .02; }, bosalt() { g.dispose(); m.dispose(); G.removeFromParent(); } };
  }
  window.YELHAN = { REN, olustur, hortum, pozlar: Object.keys(POZ) };
})();
