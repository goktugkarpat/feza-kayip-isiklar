/* ADAKABUK (ada): sırtında batık krallığı taşıyan ada kadar deniz kaplumbağası. YALNIZ görünüş ve hareket; savaşı dev_ada_2.js'te. Sahibi: k_ada.
   ADA.olustur({sis:0..1}) → h. Ölçü: kabuk 12 u en, yüzgeçlerle ~17, en yüksek kule ~10 u. Yüzü +z'ye bakar, taban y=0 (su ya da kum düzeyi). İki çizim (deri + çizgi) + sis/ışıltı varken bir çizim daha.
   h.grup · h.guncelle(dt,t) her adımda (göz kırpma ve palmiye yayı KUKLA sisteminden kendiliğinden gelir) · h.pozAd
   h.poz(ad, sure?)  sure: oraya varma süresi (sn). Adın sonuna R konursa aynadaki eşi (yalnız sağ/sol pozlarda).
      dur · dalgin (gözü dalıp gider) · uyku · uyanis · dinle (başını yana eğer, şaşkın)
      saldiri1h / saldiri1   tek yüzgeci kaldırır / indirir: dalga  (…R: öteki yüzgeç, −x)
      saldiri2h / saldiri2   iki yüzgeç birden: koca dalga          · saldiri3h / saldiri3  çöker / hoplayıp iner: halka dalga
      yat (+x yanına yatar, kenarı yere değer, basamaklar iner) / yatR (−x yanına) : kabuğa tırmanma anı
      kalkan / kalkanR (yan dönüp kabuğunu siper eder: Ulu Ejderha'nın rüzgârı) · sarki (sallanıp çanlarını sırayla çalar; h.olay('can',i))
      sersem (zayıf an, gözleri döner) · hatirla · egil (Feza'nın önünde) · sevin
   h.hedef(ad,{x,y,z})  ad: bas, elL (+x), elR (−x), arL, arR (arka yüzgeçler), kuyruk, govde (kayma): grup içi konum; yayla gider. Sonraki poz bunu siler.
   h.goz(k|null) 0 kapalı..1 açık, null: poza bırak · h.bak(x,y,z) dünya noktasına bakar, bak(null): öne · h.sis(k) · h.isikla(k) (altın dalga baştan kuyruğa yürür, pencereler yanar)
   h.can(i,{sis:0..1, isik:0..1})  çanın üstündeki sis / parlaması · h.cal(i, guc=1, x=0, z=1) çanı sallar · h.CAN = 5
   h.nokta(ad) → dünya konumu (paylaşılan nesne): can0 can1 (ön), can2 can3 (yan; çiftler +x, tekler −x), can4 (kapının tepesi) · bas alin burun · elL elR · kuyruk · kenarL kenarR · tirmanL0..5, tirmanR0..5 (basamaklar, kenardan meydana) · meydan · kapi · kule
   h.yuzey(x,z) → o an kabuğun dünya yüksekliği (kabuk dışında null): Feza sırtta bununla yürür · h.olay = (ad,x,y,z)=>{} : 'vur' yüzgeç yere indi, 'in' gövde yere indi (dalgayı savaş dosyası çıkarır) · h.parca (kemikler) · h.bosalt() */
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
  const V = (x, y, z) => new THREE.Vector3(x, y, z), PI = Math.PI, kis = MV.kis, yum = MV.yum, sin = Math.sin, cos = Math.cos, NN = n => MV.pc ? n : Math.round(n * .86);
  const REN = { ten: '#4fc7a4', ten2: '#8fe6bf', ten3: '#2c9a92', karin: '#fff0c4', kabuk: '#d9813c', kabuk2: '#f0a850', kabuk3: '#b25a3a', yosun: '#6fb64a', yosun2: '#a5d65a', tas: '#fff0d2', tas2: '#e9cda4', tas3: '#d3ab8c', kub: '#1fb5c9', kub2: '#1a7fb8', kub3: '#7be8e0', altin: '#ffc93c', altin2: '#e2861c', mercan: '#ff6f8e', mercan2: '#ffa7a0', mor: '#b46be0', turuncu: '#ff9347', palm: '#3fae4e', palm2: '#93d94e', govdeP: '#a8703c' };
  const BAS0 = V(0, 4.0, 7.1), GOG0 = V(0, 1.75, 3.9), GOV0 = V(0, 1.1, 0), NB = 5, ZO = .93;
  const ON = [V(3.9, 1.25, 3.3), V(5.9, 1.2, 4.5), V(7.5, .85, 4.3), V(9.1, .6, 2.9)], AR = [V(3.2, 1.05, -3.5), V(4.4, 1.0, -4.6), V(5.2, .8, -5.5), V(5.7, .6, -6.7)];
  const PR = [[0, 4.75], [1.5, 4.66], [2.9, 4.28], [4.05, 3.5], [4.8, 2.6], [5.25, 1.9], [5.75, 1.5], [6.0, 1.22], [5.75, .95], [5.0, .8]], CAN = 5, CANYER = [[4.15, 2.55, -.5], [-4.15, 2.55, .5], [4.35, -1.75, -1.2], [-4.35, -1.75, 1.2], [0, 2.35, 0]], CANB = 1.75;
  const a1 = V(), a2 = V(), a3 = V(), a4 = V(), t1 = V(), t2 = V(), t3 = V(), q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), m1 = new THREE.Matrix4(), e1 = new THREE.Euler(), BIR = V(1, 1, 1);
  function kabukY(x, z) { const r = Math.hypot(x, z / ZO); if (r > 6) return 1.2; for (let i = 1; i < 8; i++) if (r <= PR[i][0]) { const a = PR[i - 1], b = PR[i], c = PR[Math.max(0, i - 2)], d = PR[i + 1], t = (r - a[0]) / (b[0] - a[0]), ma = i > 1 ? (b[1] - c[1]) / (b[0] - c[0]) : 0, mb = (d[1] - a[1]) / Math.max(.05, Math.abs(d[0] - a[0])), L = b[0] - a[0]; const k2 = t * t, k3 = k2 * t; return a[1] * (2 * k3 - 3 * k2 + 1) + ma * L * (k3 - 2 * k2 + t) + b[1] * (3 * k2 - 2 * k3) + mb * L * (k3 - k2); } return 1.2; }
  function bez(o, a, b, c, d, t) { const u = 1 - t; return o.set(0, 0, 0).addScaledVector(a, u * u * u).addScaledVector(b, 3 * u * u * t).addScaledVector(c, 3 * u * t * t).addScaledVector(d, t * t * t); }
  function bezT(o, a, b, c, d, t) { const u = 1 - t; return o.set(0, 0, 0).addScaledVector(a, -3 * u * u).addScaledVector(b, 3 * u * u - 6 * u * t).addScaledVector(c, 6 * u * t - 3 * t * t).addScaledVector(d, 3 * t * t).normalize(); }
  const c0 = V(), c1 = V(), c2 = V(), c3 = V();
  function boyunEgri(gog, bas, qb, qg) { const L = gog.distanceTo(bas); c0.copy(gog); c3.set(0, -.45, -.95).applyQuaternion(qb).add(bas); c1.copy(gog).add(a4.set(0, .10 * L, .36 * L)); c2.set(0, -.55, -.85).applyQuaternion(qb).multiplyScalar(.34 * L).add(c3); }
  /* yön + üst → dönüş (yüzgeç yassı kalır, kendi ekseninde savrulmaz) */
  function yonQ(o, dir, ust) { t2.copy(dir).cross(ust); if (t2.lengthSq() < 1e-5) t2.set(0, 0, 1); t2.normalize(); t3.copy(t2).cross(dir).normalize(); m1.makeBasis(dir, t3, t2); return o.setFromRotationMatrix(m1); }

  /* ---------- kabuk: levhalı kubbe. uv.y = levha kenarına uzaklık, uv.x = levhanın kendi sayısı ---------- */
  const LEV = []; [3.35, 1.45, -.55, -2.5].forEach((z, i) => LEV.push([0, z])); [2.75, .75, -1.3, -3.1].forEach((z, i) => { const x = [2.0, 2.65, 2.6, 1.75][i]; LEV.push([x, z], [-x, z]); }); [[4.1, 1.9], [4.45, -.2], [4.0, -2.2]].forEach(p => LEV.push(p, [-p[0], p[1]]));
  function kabukGeo() {
    const A = MV.pc ? 132 : 96, S = MV.pc ? 34 : 26, c = new THREE.SplineCurve(PR.map(p => new THREE.Vector2(p[0], p[1]))), P = [], U = [], I = [], C = [], k = new THREE.Color(), k2 = new THREE.Color(), ky = new THREE.Color(), NK = 24;
    for (let s = 0; s <= S; s++) for (let a = 0; a <= A; a++) {
      const q = a / A * 2 * PI, w = c.getPoint(s / S), r0 = Math.max(0, w.x), kn = yum(5.1, 5.6, r0), dis = 1 + kn * .035 * (Math.abs(cos(q * NK / 2)) - .5); let x = sin(q) * r0 * dis, z = cos(q) * r0 * dis * ZO, y = w.y, e, id;
      const ka = (q * NK / 2 / PI) % 1, kid = Math.floor(q * NK / 2 / PI) % NK; let b1 = 9, b2 = 9; for (let i = 0; i < LEV.length; i++) { const d = Math.hypot(x - LEV[i][0], z - LEV[i][1]); if (d < b1) { b2 = b1; b1 = d; id = i; } else if (d < b2) b2 = d; }
      const ic = (b2 - b1) * .75, sinir = 4.95 - r0; if (sinir > 0) e = Math.min(ic, sinir * 1.3); else { e = Math.min(-sinir * 1.3, Math.min(ka, 1 - ka) * 1.5); id = 40 + kid; }
      if (s > S * .84) e = Math.max(e, .2); const sis = .34 * yum(0, .5, e) - .17; const f = r0 / 6; y += sis * (1 - f * .6); x *= 1 + sis * .03 * f; z *= 1 + sis * .03 * f;
      P.push(x, y, z); U.push((id * 7.31) % 40, kis(e, 0, 3)); const h = Math.abs(sin(id * 12.7)) ; k.set(REN.kabuk).lerp(k2.set(h > .5 ? REN.kabuk2 : REN.kabuk3), Math.abs(h - .5) * 1.5); if (id >= 40) k.lerp(k2.set(REN.kabuk2), .45);
      const yo = yum(.45, .75, .5 + .5 * sin(x * 1.7 + sin(z * 1.3) * 1.4) * cos(z * 1.9 + x) - .10 + yum(3.6, 1.6, r0) * .55); k.lerp(ky.set(REN.yosun).lerp(k2.set(REN.yosun2), .5 + .5 * sin(x * 3 + z * 2)), yo * .92 * (id >= 40 ? .25 : 1)); if (s > S * .86) k.set('#e8b070'); C.push(k.r, k.g, k.b);
    }
    for (let s = 0; s < S; s++) for (let a = 0; a < A; a++) { const p = s * (A + 1) + a, q = p + A + 1; I.push(p, q, p + 1, p + 1, q, q + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
  }
  /* yüzgeç: omuzdan uca yassı, kıvrık kanat; dört kemik */
  function yuzgec(N, en, kal, ad, k) {
    const c = new THREE.CatmullRomCurve3(N), w = t => en * (t < .28 ? .62 + .38 * yum(0, .28, t) : Math.pow(Math.max(0, 1 - Math.pow((t - .28) / .735, 2.3)), .62)), g = SEKIL.supur(MV.pc ? 26 : 20, MV.pc ? 16 : 12, t => c.getPoint(t), w, t => kal * (1.15 - .82 * t) * Math.min(1, w(t) / en * 2.2 + .1), { x: V(0, 0, 1) });
    const p = g.attributes.position, n = p.count, SI = new Uint8Array(n * 4), SW = new Float32Array(n * 4), K = c.getPoints(40), d = [N[0].distanceTo(N[1]), 0, 0]; const L = K.reduce((a, q, i) => (a.push(i ? a[i - 1] + q.distanceTo(K[i - 1]) : 0), a), []), yer = [.0, L[Math.round(40 / 3)], L[Math.round(80 / 3)]];
    for (let i = 0; i < n; i++) { let e = 1e9, j = 0; for (let q = 0; q <= 40; q++) { const m = Math.hypot(p.getX(i) - K[q].x, p.getY(i) - K[q].y, p.getZ(i) - K[q].z); if (m < e) { e = m; j = q; } } const l = L[j], b = yum(yer[1] - .75, yer[1] + .75, l), f = yum(yer[2] - .8, yer[2] + .9, l), gv = 1 - yum(-.1, .8, l); SI.set([0, 1, 2, 3], i * 4); SW.set([(1 - b) * (1 - gv), b * (1 - f), b * f, (1 - b) * gv], i * 4); }
    g.setAttribute('skinIndex', new THREE.BufferAttribute(SI, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(SW, 4)); g.userData.kemik = [ad + '0' + k, ad + '1' + k, ad + '2' + k, 'govde']; return g;
  }
  const tenRenk = (x, y, z, a, b, c, r) => { r.set(b < -.15 ? REN.karin : REN.ten); if (b > -.35 && b < -.05) r.lerp(new THREE.Color(REN.karin), .4); };

  function parcalar() {
    const P = [], R = REN, H = (x, y, z) => [BAS0.x + x, BAS0.y + y, BAS0.z + z], g = []; const T = SEKIL.TUR; T.adaKabuk = 16; T.adaTen = 17; T.adaSu = 18; T.adaCan = 19;
    P.push({ ad: 'govde', mil: GOV0.toArray(), g });
    g.push({ g: kabukGeo(), tur: 'adaKabuk', cizgi: 1.1 }, { g: SEKIL.top(1, { seg: 20 }), konum: [0, 1.05, 0], olcek: [5.3, 1.0, 4.9], renk: R.karin, tur: 'sirt', cizgi: 0 });
    /* şehir */
    const Y = (x, z) => kabukY(x, z), alt = [R.tas3, R.tas2, R.tas, '#fff8e6'], altin = [R.altin2, R.altin, '#fff0a0'], sg = MV.pc ? 14 : 11;
    const pencere = (x, y, z, a, r, b, e) => g.push({ g: SEKIL.top(1, { seg: 8 }), konum: [x + sin(a) * r, y, z + cos(a) * r], donme: [0, a, 0], olcek: [b * .52, b, .07], tur: 'isik', renk: '#ffd86a', cizgi: 1.1 });
    const kubbe = (x, y, z, r, tur, renk) => { const K = renk || [R.kub2, R.kub, R.kub3]; g.push({ g: SEKIL.tombul(tur === 'yari' ? [[r * 1.02, 0], [r * 1.0, r * .35], [r * .74, r * .78], [r * .3, r * 1.02], [0, r * 1.06]] : [[r * .86, 0], [r * 1.16, r * .42], [r * 1.10, r * .92], [r * .62, r * 1.46], [r * .2, r * 1.86], [0, r * 2.2]], sg + 2), konum: [x, y, z], renk: K, tur: 'parlak' });
      const ty = y + r * (tur === 'yari' ? 1.02 : 2.0); g.push({ g: SEKIL.halka(r * 1.0, r * .10, { seg: sg + 2, kes: 5 }), konum: [x, y + .02, z], donme: [PI / 2, 0, 0], renk: R.altin, tur: 'metal', cizgi: .6 }, { g: SEKIL.top(r * .17, { seg: 8 }), konum: [x, ty + r * .12, z], renk: altin, tur: 'metal' }, { g: SEKIL.koni(r * .08, r * .75, { seg: 2, kes: 6 }), konum: [x, ty + r * .2, z], renk: altin, tur: 'metal' }); return ty; };
    const kule = (x, z, h, r, o = {}) => { const y = Y(x, z) - .35, H = h + .35; g.push({ g: SEKIL.tombul([[r * 1.3, 0], [r * 1.26, .55], [r * 1.02, .68], [r * .92, H - .62], [r * 1.22, H - .42], [r * 1.22, H - .12], [r * .95, H]], sg, { keskin: 1 }), konum: [x, y, z], renk: o.renk || alt, tur: 'tas' });
      if (h > 2.4) g.push({ g: SEKIL.halka(r * 1.0, r * .12, { seg: sg, kes: 5 }), konum: [x, y + H * .52, z], donme: [PI / 2, 0, 0], renk: R.kub, tur: 'parlak', cizgi: .5 }); const b = r * .36, sat = h > 2.4 ? 2 : 1; for (let s = 0; s < sat; s++) for (let i = -1; i <= 1; i++) pencere(x, y + H * (sat > 1 ? (s ? .74 : .33) : .55), z, i * .85, r * .955, b, 0); return kubbe(x, y + H, z, r, o.tur, o.kub); };
    const KT = kule(0, -1.0, 4.0, 1.0), pem = ['#c93f86', '#ff6fa8', '#ffb0cc'], mr = ['#6a48c0', '#9a74ea', '#cdb4ff'];
    kule(-1.75, -.35, 2.5, .60, { kub: pem }); kule(1.85, -.5, 3.0, .64, { kub: mr }); kule(-1.15, -2.75, 3.0, .56, { kub: mr }); kule(1.35, -2.75, 2.2, .58, { kub: pem });
    kule(-2.95, -1.55, 1.1, .78, { tur: 'yari' }); kule(3.0, -1.75, 1.0, .74, { tur: 'yari' }); kule(-2.65, .95, .75, .56, { tur: 'yari', kub: [R.altin2, R.altin, '#ffe58a'] }); kule(2.7, .95, .85, .56, { tur: 'yari' }); kule(-1.25, 1.35, .62, .42, { tur: 'yari' }); kule(1.35, 1.35, .7, .42, { tur: 'yari', kub: pem });
    /* meydan, kapı ve kırık sütunlar */
    g.push({ g: SEKIL.tombul([[1.55, 0], [1.6, .30], [1.45, .42], [0, .44]], 20, { keskin: 1 }), konum: [0, 4.35, 1.1], renk: [R.tas3, R.tas2, R.tas], tur: 'tas' });
    const sutun = (x, z, h, r) => { const y = Y(x, z) - .3; g.push({ g: SEKIL.tombul([[r * 1.35, 0], [r * 1.35, .42], [r, .5], [r * .86, h], [r * .5, h + .12], [0, h + .02]], 9, { keskin: 1 }), konum: [x, y, z], renk: [R.tas3, R.tas2, R.tas], tur: 'tas' }); }; sutun(-3.55, .15, 1.5, .24); sutun(3.5, -.35, 1.1, .24); sutun(2.2, -3.6, 1.7, .22); sutun(-2.4, -3.35, 1.2, .24);
    /* merdivenler: iki yanda kenardan meydana, önde ense yolundan kapıya */
    [1, -1].forEach(k => { for (let i = 0; i < 9; i++) { const x = 5.75 - i * .42, z = .55 + .25 * sin(i * .6); g.push({ g: SEKIL.kutu(.52, .34, 1.15 - i * .03, .09), konum: [x * k, Y(x, z) + .10, z], donme: [0, k * .06 * (i % 3 - 1), 0], renk: i % 2 ? R.tas : R.tas2, tur: 'tas', cizgi: .7 }); } });
    for (let i = 0; i < 6; i++) { const z = 4.75 - i * .40; g.push({ g: SEKIL.kutu(1.25 - i * .03, .32, .46, .08), konum: [0, Y(0, z) + .08, z], renk: i % 2 ? R.tas : R.tas2, tur: 'tas', cizgi: .7 }); }
    /* iki şelale */
    const sela = k => { const n = 26, P = [], U = [], I = [], a0 = .74, N = []; let L = 0, sx, sy; for (let i = 0; i <= n; i++) { const t = i / n, r = 2.1 + 4.05 * t, a = a0 + .10 * sin(t * 5), x = sin(a) * r * k, z = cos(a) * r * ZO, y = (t > .955 ? 1.0 - (t - .955) * 16 : Y(x, z)) + .13, w = .30 + .22 * t; if (i) L += Math.hypot(r - sx, y - sy); sx = r; sy = y; for (let j = 0; j < 5; j++) { const u = (j - 2) / 2, m = j === 0 || j === 4 ? -.12 : .05; P.push(x + cos(a) * u * w * k, y + m, z - sin(a) * u * w * ZO); U.push(u, L); } } for (let i = 0; i < n; i++) for (let j = 0; j < 4; j++) { const p = i * 5 + j, q = p + 5; k > 0 ? I.push(p, q, p + 1, p + 1, q, q + 1) : I.push(p, p + 1, q, p + 1, q + 1, q); } const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); G.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); G.setIndex(I); G.computeVertexNormals(); return G; };
    [1, -1].forEach(k => g.push({ g: sela(k), renk: '#5fd6f2', tur: 'adaSu', cizgi: 0 }));
    /* mercanlar */
    const dal = (x, z, b, renk, tohum) => { const y = Y(x, z) - .15, r = MV.rasgele(tohum * 31 + 7), dis = Math.atan2(x, z); for (let i = 0; i < 5; i++) { const a = dis + (i - 2) * .62, e = .35 + r() * .35, h = b * (.75 + r() * .5); g.push({ g: SEKIL.boru([[0, 0, 0], [sin(a) * e * .5 * b, h * .5, cos(a) * e * .5 * b], [sin(a + .3) * e * 1.1 * b, h, cos(a + .3) * e * 1.1 * b]], .17 * b, .12 * b, { seg: 5, kes: 6, uc: .2 }), konum: [x, y, z], renk, tur: 'parlak', cizgi: .8 }); } };
    dal(4.75, 1.5, .0001, R.mercan, 1); g.splice(-5);
    dal(1.95, 4.35, .95, [R.mercan, R.mercan2], 2); dal(-1.95, 4.35, .95, [R.mor, '#e0b2ff'], 3); dal(5.0, -.55, 1.0, [R.turuncu, '#ffd08a'], 4); dal(-5.0, -.55, 1.0, [R.mercan, R.mercan2], 5); dal(3.6, -3.4, 1.15, [R.mor, '#e0b2ff'], 6); dal(-3.6, -3.4, 1.15, [R.turuncu, '#ffd08a'], 7); dal(5.05, 1.75, .7, [R.mercan, R.mercan2], 8); dal(-5.05, 1.75, .7, [R.turuncu, '#ffd08a'], 9);
    [[3.35, 1.95, .34, R.mercan2], [-3.3, 2.0, .36, '#ffd08a'], [4.1, .0, .3, '#e0b2ff'], [-4.15, -.75, .34, R.mercan2]].forEach(m => g.push({ g: SEKIL.top(m[2], { seg: 10, y: .8 }), konum: [m[0], Y(m[0], m[1]) + .1, m[1]], renk: m[3], tur: 'kar' }));
    /* çan kapıları */
    CANYER.forEach(([x, z, a], i) => { const y = Y(x, z), M = new THREE.Matrix4().makeRotationY(a).setPosition(x, y, z), o = i === 4 ? 1.12 : 1, w = .82 * o, b = CANB * o; [1, -1].forEach(s => g.push({ g: SEKIL.tombul([[.26, -1.0], [.26, .18], [.17, .28], [.15, b - .1], [.23, b], [.2, b + .14], [0, b + .16]], 8, { keskin: 1 }), M: M.clone().multiply(new THREE.Matrix4().makeTranslation(s * w, 0, 0)), renk: [R.tas3, R.tas2, R.tas], tur: 'tas', cizgi: .8 }));
      g.push({ g: SEKIL.halka(w, .15, { seg: 12, kes: 7, yay: PI }), M: M.clone().multiply(new THREE.Matrix4().makeTranslation(0, b, 0)), renk: i % 2 ? R.kub : R.mercan, tur: 'parlak' }, { g: SEKIL.top(.2, { seg: 8 }), M: M.clone().multiply(new THREE.Matrix4().makeTranslation(0, b + w + .14, 0)), renk: altin, tur: 'metal' });
      const py = y + b + w - .12, s = i === 4 ? 1.2 : 1.12; P.push({ ad: 'can' + i, ust: 'govde', mil: [x, py, z], g: [{ g: SEKIL.tombul([[.0, .02], [.17, -.02], [.30, -.16], [.36, -.45], [.42, -.78], [.60, -1.02], [.62, -1.12], [.52, -1.12], [.0, -.95]], MV.pc ? 18 : 14), konum: [x, py, z], olcek: s, uy: i, tur: 'adaCan', renk: '#ffc93c' }, { g: SEKIL.halka(.42, .045, { seg: 14, kes: 5 }), konum: [x, py - .74 * s, z], donme: [PI / 2, 0, 0], olcek: s, uy: i, tur: 'adaCan', renk: '#ffe07a', cizgi: .5 }, { g: SEKIL.top(.17, { seg: 8 }), konum: [x, py - 1.2 * s, z], uy: i, tur: 'adaCan', renk: '#f0a030' }] }); });
    /* palmiyeler */
    [[1.05, 3.45, 1.55, .3], [-1.1, 3.5, 1.35, -.3], [-3.55, -2.45, 1.9, -.45], [3.6, -2.55, 1.7, .45], [-3.15, 1.75, 1.25, -.5]].forEach(([x, z, h, e], i) => { const y = Y(x, z) - .1, uc = [x + e, y + h, z + .1], G = [{ g: SEKIL.boru([[x, y, z], [x + e * .25, y + h * .5, z], uc], .15, .10, { seg: 6, kes: 7 }), renk: ['#8a5630', R.govdeP, '#c79458'], tur: 'sirt', cizgi: .8 }]; for (let j = 0; j < 7; j++) G.push({ g: SEKIL.yaprak(.50, 1.15, 1.9, { seg: 6, kes: 6 }), M: new THREE.Matrix4().makeTranslation(...uc).multiply(new THREE.Matrix4().makeRotationY(j / 7 * 2 * PI + i)).multiply(new THREE.Matrix4().makeRotationX(.55)), renk: [R.palm, R.palm2], tur: 'yaprak', cizgi: .7 }); [0, 2, 4].forEach(j => G.push({ g: SEKIL.top(.12, { seg: 7 }), konum: [uc[0] + sin(j) * .15, uc[1] - .1, uc[2] + cos(j) * .15], renk: '#8a5630', tur: 'parlak', cizgi: .6 })); P.push({ ad: 'palm' + i, ust: 'govde', mil: [x, y, z], yay: { sert: 55, sonum: 4, guc: .8, uc: [e, h, .1], sallan: .035, hiz: 1.5 }, g: G }); });
    /* flamalar */
    [[0, KT + 1.0, -1.0, '#ff5f8f'], [1.85, 0, -.5, '#ffd23c'], [-1.15, 0, -2.75, '#3fd6c4']].forEach(([x, y, z, r], i) => { if (!y) y = Y(x, z) + 3.0 + .6 * 2.2 + .45; P.push({ ad: 'flama' + i, ust: 'govde', mil: [x, y, z], yay: { sert: 40, sonum: 4, uc: [1.0, 0, 0], sallan: .28, hiz: 2.6 + i * .4 }, g: [{ g: SEKIL.yaprak(.52, 1.15, .35, { seg: 6, kes: 6, uc: .5, kalin: .12 }), konum: [x, y, z], donme: [0, 0, -PI / 2], renk: [r, r, '#fff2c8'], tur: 'kumas', cizgi: .8 }] }); });
    /* boyun */
    boyunEgri(GOG0, BAS0, q1.identity()); const nk = [], kr = [1.62, 1.42, 1.25, 1.16, 1.12], L1 = []; for (let i = 0; i < NB; i++) nk.push(bez(V(), c0, c1, c2, c3, i / (NB - 1))); for (let i = 0; i < NB; i++) P.push({ ad: 'boyun' + i, mil: nk[i].toArray() });
    for (let i = 0; i < NB - 1; i++) L1.push({ kap: [nk[i].toArray(), nk[i + 1].toArray()], r0: kr[i], r1: kr[i + 1], renk: R.ten, kemik: 'boyun' + i }); L1.push({ top: nk[NB - 1].toArray(), r: kr[NB - 1], renk: R.ten, kemik: 'boyun' + (NB - 1) }); for (let i = 0; i < NB; i++) L1.push({ boya: true, top: [0, nk[i].y - kr[i] * .8, nk[i].z + .5], r: kr[i] * .85, renk: R.karin, sert: .5 });
    P.find(p => p.ad === 'boyun1').g = [{ g: SEKIL.hamur(L1, { k: .5, n: NN(22), golge: .7 }), tur: 'adaTen' }];
    /* baş */
    const bas = SEKIL.hamur([
      { top: H(0, .15, -.05), r: [1.78, 1.50, 1.62], renk: R.ten }, { top: H(0, -.42, 1.0), r: [1.46, .94, 1.12], renk: R.ten2 }, { top: H(0, -.12, 1.75), r: [.85, .56, .52], renk: R.ten2 }, { top: H(1.12, -.42, .55), r: [.78, .70, .80], renk: R.ten2, cift: true }, { top: H(.92, .62, .50), r: [.74, .66, .70], renk: R.ten, cift: true },
      { boya: true, top: H(0, -1.05, 1.0), r: [1.6, .62, 1.7], renk: R.karin, sert: .55 }, { oy: true, top: H(.24, .36, 2.02), r: [.085, .07, .12], cift: true }, { boya: true, top: H(.24, .36, 2.02), r: [.11, .09, .16], renk: '#2a7a78', sert: .9, cift: true }], { k: .42, n: NN(36), golge: .75 });
    P.push({ ad: 'bas', mil: BAS0.toArray(), g: [{ g: bas, tur: 'adaTen' },
      { g: SEKIL.hamur([0, 1, 2, 3, 4].map(i => ({ kap: [[0, 0, 0], [sin(i * 1.2566) * .42, cos(i * 1.2566) * .42, 0]], r0: .17, r1: .07, renk: '#ff8a4a' })), { k: .12, n: NN(14) }), konum: H(-1.02, 1.42, .02), donme: [-1.15, -.45, .2], olcek: 1.25, tur: 'kar', cizgi: .8 }] });
    /* yosun perçem */
    P.push({ ad: 'sac', ust: 'bas', mil: H(0, 1.55, .1), yay: { sert: 60, sonum: 5, guc: .9, uc: [0, .5, .8], sallan: .05, hiz: 1.7 }, g: [[1.15, 0, 1.0], [-1.05, 0, 1.05], [1.8, 0, 1.3], [-1.75, 0, 1.3], [2.5, 0, 1.45], [-2.5, 0, 1.4], [3.1, 0, 1.5]].map(([a, x, b], i) => ({ g: SEKIL.yaprak(.44, b * .95, 1.15, { seg: 7, kes: 6, kalin: .22, uc: .6 }), M: new THREE.Matrix4().makeTranslation(...H(sin(a) * .16, 1.55, .05 + cos(a) * .16)).multiply(new THREE.Matrix4().makeRotationY(a)).multiply(new THREE.Matrix4().makeRotationX(.95)), renk: ['#2a7d5a', '#3f9f52', '#8fce4e'], tur: 'kumas', cizgi: .8 })).concat([{ g: SEKIL.top(.30, { seg: 10, y: .75 }), konum: H(0, 1.66, .06), renk: ['#ffb03a', '#fff0a0'], tur: 'kar', cizgi: .8 }], [0, 1, 2, 3, 4, 5].map(i => ({ g: SEKIL.top(.24, { seg: 8, y: .55 }), konum: H(sin(i * 1.047) * .36, 1.62, .06 + cos(i * 1.047) * .36), renk: ['#ff6f9a', '#ffb4cc'], tur: 'boya', cizgi: .8 }))) });
    /* yüzgeçler + kuyruk */
    [['on', ON, 1.25, .42], ['ar', AR, 1.0, .34]].forEach(([ad, N, en, kal]) => ['L', 'R'].forEach((s, i) => { const k = i ? -1 : 1, M = new THREE.Matrix4().makeScale(k, 1, 1); for (let j = 0; j < 3; j++) P.push({ ad: ad + j + s, mil: [N[j].x * k, N[j].y, N[j].z], g: j ? null : [{ g: yuzgec(N, en, kal, ad, s), M, renk: tenRenk, tur: 'adaTen' }] }); }));
    P.push({ ad: 'kuyruk', ust: 'govde', mil: [0, 1.1, -4.9], yay: { sert: 50, sonum: 4, uc: [0, .1, -1.6], sallan: .10, hiz: 1.6 }, g: [{ g: SEKIL.hamur([{ kap: [[0, 1.1, -4.5], [0, .95, -5.9]], r0: .7, r1: .38, renk: R.ten }, { kap: [[0, .95, -5.9], [0, 1.2, -6.7]], r0: .36, r1: .12, renk: R.ten2 }], { k: .3, n: NN(14) }), tur: 'adaTen' }] });
    P.forEach(p => { if (!p.g) delete p.g; }); return P;
  }

  class Yay3 { constructor(v) { this.p = v.clone(); this.h = v.clone(); this.v = V(); this.f = 1.2; this.s = .8; }
    adim(dt) { const w = this.f * 2 * PI, n = Math.max(1, Math.ceil(dt * w / .5)), d = dt / n; for (let i = 0; i < n; i++) { this.v.addScaledVector(a1.copy(this.h).sub(this.p), w * w * d).multiplyScalar(Math.exp(-2 * this.s * w * d)); this.p.addScaledVector(this.v, d); } } }

  const BAS_GLSL = `vec2 adaV(vec2 q){ vec2 n=floor(q), f=fract(q); float a=9.,b=9.; for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 g=vec2(float(i),float(j)), o=vec2(hs(n+g),hs(n+g+17.))*.75+.12; float d=length(g+o-f); if(d<a){ b=a; a=d; } else if(d<b) b=d; } return vec2(a,b-a); }`;
  const DESEN = `
    float yz=0.;
    if(id>15.5&&id<16.5){ float r0=length(vec2(p.x,p.z/.93)), b1=9., b2=9.; for(int i=0;i<18;i++){ float dd=distance(p.xz,uLev[i]); if(dd<b1){ b2=b1; b1=dd; } else if(dd<b2) b2=dd; } float si=4.95-r0, ka=fract(atan(p.x,p.z/.93)*3.8197+48.), e=si>0.?min((b2-b1)*.75,si*1.3):min(-si*1.3,min(ka,1.-ka)*1.5); if(p.y<1.12) e=max(e,.2); float hl=abs(fract(e*2.4+.15)-.5); c=mix(c,c*vec3(.80,.72,.78),(1.-ks(.09,hl))*.55*step(.22,e)); c=mix(c,min(c*1.22+.03,1.),smoothstep(.45,1.1,e)*.5); c=mix(c,c*vec3(.82,.76,.86),(1.-smoothstep(.36,.46,l1))*.4);
      float dk=1.-ks(.125,e); c=mix(c,mix(R(92,44,56),vec3(1.,.80,.30),uIsik),dk*.95); duz=max(duz,dk*uIsik); isl=.08; }
    else if(id>16.5&&id<17.5){ float m=smoothstep(.15,.55,normalize(vNo).y)*(1.-smoothstep(6.6,7.7,p.z)); vec2 vo=adaV(p.xz*1.25+p.y*.35); c=mix(c,c*vec3(.46,.72,.84),ks(.10,vo.y)*m*.80); c=mix(c,min(c*1.2+.05,1.),(1.-ks(.10,vo.y))*m*.7); c=mix(c,c*vec3(.86,.9,.92),(1.-smoothstep(.36,.46,l1))*.35); isl=.16; }
    else if(id>17.5&&id<18.5){ float s=gr(vec2(u.x*4.+3.,u.y*1.1-uZ*2.4)), s2=gr(vec2(u.x*9.,u.y*2.2-uZ*3.8)); c=mix(R(66,176,232),R(150,232,250),s); c=mix(c,vec3(1.),smoothstep(.56,.64,s2*.6+s*.4)); c=mix(c,vec3(1.),smoothstep(.72,.95,abs(u.x))*.85); duz=.6; isl=.2; }
    else if(id>18.5&&id<19.5){ vec2 ck2=uCan[int(vU.y+.5)]; float a=vN.y*.5+.5+(l1-.5)*.15; c=mix(c*vec3(.66,.50,.42),c,smoothstep(.20,.44,a)); c=mix(c,min(c*1.45+.12,1.),smoothstep(.60,.68,a)-smoothstep(.78,.84,a)); isl=.95; c=mix(c,mix(R(112,82,168),R(176,140,226),l1),ck2.x*.86); isl*=1.-ck2.x*.7; c=mix(c,vec3(1.,.93,.55),ck2.y*.7); duz=max(duz,ck2.y*.75); }
    else if(id>1.5&&id<2.5){ c=mix(c,R(108,88,170),uSis*.85); c=mix(c,vec3(1.,.93,.55),uIsik); }
    if(id<11.5||id>12.5){
      float yu=smoothstep(7.3,8.2,p.z)*step(abs(p.x),2.4);
      if(uSis>.005){ float q=gr(p.xz*.42+vec2(uZ*.16,-uZ*.10))*.6+gr(p.xy*.8+p.z*.5-uZ*.12)*.4, m=smoothstep(.86-uSis*.62,1.04-uSis*.56,q)*(1.-yu*.72); vec3 mo=mix(R(122,78,196),R(214,158,250),smoothstep(.35,.75,q)); c=mix(c,mo,m*.70);
        vec2 yq=p.xz*3.1+p.y*1.3, yi=floor(yq); float yh=hs(yi); float yr=length(fract(yq)-.5); c=mix(c,vec3(1.,.93,1.),(1.-ks(.13,yr))*step(.80,yh)*m*(.5+.5*sin(uZ*3.+yh*60.))); }
      if(uIsik>.005){ float w=uIsik*24.-(11.-p.z), a=smoothstep(0.,2.5,w), b=a*(1.-smoothstep(2.5,6.5,w)); c=mix(c,min(c*1.16+vec3(.07,.05,.0),1.),a*.7); c=mix(c,vec3(1.,.90,.45),b*.75); duz=max(duz,b*.6); }
    }`;

  /* sis öbekleri ve ışıltılar: tek çizim */
  function pus() {
    const n1 = 34, n2 = 90, n = n1 + n2, P = new Float32Array(n * 3), F = new Float32Array(n * 3), r = MV.rasgele(77); for (let i = 0; i < n; i++) { const a = r() * 2 * PI, R = i < n1 ? 2.6 + r() * 3.9 : r() * 7.2, x = sin(a) * R, z = cos(a) * R; P.set([x, (R < 6 ? kabukY(x, z) : .7) + (i < n1 ? .15 : .4 + r() * 4), z], i * 3); F.set([r() * 6.28, i < n1 ? 1 : 0, r()], i * 3); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('f', new THREE.BufferAttribute(F, 3)); g.boundingSphere = new THREE.Sphere(V(0, 3, 0), 12);
    const u = { uZ: { value: 0 }, uSis: { value: 0 }, uIsik: { value: 0 }, uB: { value: 1024 } }, m = new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false,
      vertexShader: 'attribute vec3 f; uniform float uZ,uSis,uIsik,uB; varying vec3 vF; varying float vA; void main(){ vF=f; vec3 q=position; float t=uZ*(.25+f.z*.3)+f.x; q.x+=sin(t)*.7; q.z+=cos(t*.8)*.5; q.y+=f.y>.5?sin(t*1.3)*.2:sin(t*1.7)*.5+uIsik*fract(uZ*.18+f.z)*3.; vA=f.y>.5?uSis*.40:max(uSis,uIsik)*pow(.5+.5*sin(uZ*(1.5+f.z*2.)+f.x*3.),2.); vec4 mv=modelViewMatrix*vec4(q,1.); gl_Position=projectionMatrix*mv; gl_PointSize=(f.y>.5?2.6+f.z*1.6:.30+f.z*.30)*(vA>.002?1.:0.)*projectionMatrix[1][1]*uB*.5/max(.1,-mv.z); }',
      fragmentShader: 'uniform float uIsik; varying vec3 vF; varying float vA; void main(){ vec2 q=gl_PointCoord*2.-1.; float r=length(q),a; vec3 c; if(vF.y>.5){ a=pow(max(0.,1.-r),1.4); c=mix(vec3(.36,.17,.68),vec3(.74,.46,.96),vF.z*.6+.4*(1.-r)); } else { a=max(0.,1.-r)*max(smoothstep(.16,0.,abs(q.x)),smoothstep(.16,0.,abs(q.y)))+smoothstep(.35,.0,r); c=mix(vec3(.95,.80,1.),vec3(1.,.86,.38),uIsik); } gl_FragColor=vec4(c,min(1.,a)*vA); if(gl_FragColor.a<.004) discard;\n#include <colorspace_fragment>\n}' });
    const o = new THREE.Points(g, m), b = new THREE.Vector2(); o.renderOrder = 6; o.name = 'adaPus'; o.onBeforeRender = r => { r.getDrawingBufferSize(b); u.uB.value = b.y; }; o.visible = false; return { o, u };
  }

  /* ---------- pozlar ---------- bas, don (eğim, dönüş, yan), el/ar yüzgeç hedefi, gov kayma, gd gövde dönüşü, hal, kap (kapak), kir (kapalı göz), f (yay hızı) */
  const D0 = { bas: [0, 4.0, 7.1], don: [-.30, 0, 0], elL: [7.5, .85, 4.3], elR: [-7.5, .85, 4.3], arL: [5.2, .8, -5.5], arR: [-5.2, .8, -5.5], gov: [0, 0, 0], gd: [0, 0, 0], hal: 'dur', kap: 0, kir: 0, f: 1.0, nef: 1 };
  const POZ = {
    dur: {}, dalgin: { bas: [.5, 4.3, 7.0], don: [-.16, .18, .08], kap: .26, canli(h, t) { h.kk.yuz.bak(sin(t * .5) * .7, .45 + .2 * sin(t * .33)); h.d.don.h.y = .28 * sin(t * .4); } },
    uyku: { bas: [0, 1.72, 7.7], don: [-.02, .12, .10], elL: [6.6, .55, 5.0], elR: [-6.6, .55, 5.0], gov: [0, -.45, 0], hal: 'uyku', kir: 1, f: .5, nef: 2.2 },
    uyanis: { bas: [0, 5.0, 6.8], don: [-.32, 0, 0], elL: [7.6, 1.5, 4.9], elR: [-7.6, 1.5, 4.9], gov: [0, .25, 0], gd: [-.05, 0, 0], hal: 'uyanis', f: .8, canli(h, t) { h.d.don.h.y = .20 * sin(t * 1.6) * Math.max(0, 1 - t * .3); } },
    dinle: { bas: [.7, 4.4, 7.3], don: [-.32, -.12, .26], hal: 'dinle', f: 1.2 },
    saldiri1h: { ayna: 1, bas: [-.9, 4.6, 6.8], don: [-.34, .34, -.08], elL: [6.9, 5.6, 2.0], elR: [-7.4, .7, 4.8], gd: [-.03, 0, .09], gov: [0, .15, 0], hal: 'dinle', f: 1.1 },
    saldiri1: { ayna: 1, bas: [.5, 3.5, 7.5], don: [-.36, .16, .05], elL: [6.5, .8, 7.0], elR: [-7.4, .8, 4.3], gd: [.05, 0, -.08], hal: 'mutlu', f: 2.4, vur: ['elL'] },
    saldiri2h: { bas: [0, 5.3, 6.4], don: [-.32, 0, 0], elL: [6.9, 5.7, 1.8], elR: [-6.9, 5.7, 1.8], gd: [-.15, 0, 0], gov: [0, .55, -.2], hal: 'uyanis', f: 1.0 },
    saldiri2: { bas: [0, 3.2, 7.8], don: [-.38, 0, 0], elL: [5.7, .8, 7.4], elR: [-5.7, .8, 7.4], gd: [.09, 0, 0], gov: [0, -.15, .3], hal: 'mutlu', f: 2.4, vur: ['elL', 'elR'] },
    saldiri3h: { bas: [0, 2.5, 6.9], don: [-.36, 0, 0], elL: [7.0, .5, 4.6], elR: [-7.0, .5, 4.6], gov: [0, -.55, 0], hal: 'merak', f: 1.2 },
    saldiri3: { bas: [0, 5.6, 7.0], don: [-.32, 0, 0], hal: 'uyanis', f: 2.0, canli(h, t) { const d = h.d, k = t < .55 ? sin(PI * t / .55) : 0; d.gov.h.y = 2.6 * k - (t > .55 && t < .9 ? .4 : 0); d.elL.h.set(7.6, 1 + 3.6 * k, 4.6); d.elR.h.set(-7.6, 1 + 3.6 * k, 4.6); d.bas.h.y = 4 + 2.4 * k; if (t > .62 && !h._in) { h._in = 1; YUZHAL.mutlu(h.kk.yuz); for (let i = 0; i < CAN; i++) h.cal(i, .5, i % 2 ? 1 : -1, .4); if (h.olay) h.olay('in', 0, 0, 0); } } },
    yat: { ayna: 1, bas: [-3.5, 3.0, 6.9], don: [-.34, .10, .20], elL: [3.7, .85, 7.9], elR: [-8.3, 3.4, -.4], arL: [7.6, .4, -1.5], arR: [-1.4, 2.6, -7.2], gov: [.2, .95, 0], gd: [.03, -.62, -.36], hal: 'yat', f: .9 },
    kalkan: { ayna: 1, bas: [-4.6, 3.6, 5.9], don: [-.32, .25, .10], elL: [2.6, .85, 8.2], elR: [-8.6, 1.2, .8], arL: [7.6, .8, -.6], arR: [-1.6, .8, -7.4], gov: [0, .5, 0], gd: [0, -.75, .16], hal: 'merak', f: .9 },
    sarki: { bas: [0, 4.6, 7.0], don: [-.34, 0, 0], hal: 'mutlu', f: 1.1, canli(h, t) { const s = sin(t * 2.6), n = Math.floor(t / .6); h.d.gd.h.z = s * .05; h.d.don.h.z = -s * .14; h.d.bas.h.x = s * .5; h.d.elL.h.y = 1.6 + s * .8; h.d.elR.h.y = 1.6 - s * .8; if (n !== h._n) { h._n = n; h.cal([0, 1, 2, 3, 4][n % 5], .8, 1, .3); if (h.olay) h.olay('can', n % 5, 0, 0); } } },
    sersem: { bas: [.4, 2.1, 7.9], don: [-.10, 0, .16], elL: [7.3, .75, 5.2], elR: [-7.3, .75, 5.2], gov: [0, -.35, 0], hal: 'sersem', f: .9, canli(h, t) { h.d.bas.h.x = .55 * sin(t * 2.1); h.d.don.h.z = .20 * cos(t * 2.1); } },
    hatirla: { bas: [0, 5.3, 6.9], don: [-.32, 0, 0], elL: [7.7, 1.4, 4.8], elR: [-7.7, 1.4, 4.8], gov: [0, .3, 0], gd: [-.05, 0, 0], hal: 'uyanis', f: .7, canli(h, t) { if (t > 1.1) YUZHAL.mutlu(h.kk.yuz); } },
    egil: { bas: [0, 1.9, 8.3], don: [.10, 0, 0], elL: [6.2, .75, 6.4], elR: [-6.2, .75, 6.4], gov: [0, -.25, .2], gd: [.09, 0, 0], hal: 'sevinc0', f: .6, nef: 1.4 },
    sevin: { bas: [0, 5.0, 7.0], don: [-.30, 0, 0], hal: 'sevinc', f: 2.2, canli(h, t) { const s = sin(t * 6.4), d = h.d, z = Math.abs(sin(t * 3.2)); d.gov.h.y = z * .55; d.gd.h.z = s * .05; d.don.h.z = s * .14; d.elL.h.set(6.9, 4.4 + s * 1.1, 4.6); d.elR.h.set(-6.9, 4.4 - s * 1.1, 4.6); d.bas.h.y = 4.7 + z * .5; } }
  };
  /* saskin(eksi) = gözbebeği büyür. Kapak yalnız uyku, dalgin, sersem'de iner */
  const YUZHAL = { dur: y => y.kas(.35).saskin(-.4), merak: y => y.kas(.5).saskin(-.45).agiz(.22).gulus(.85), mutlu: y => y.kas(.45).saskin(-.45).agiz(.55).gulus(1), uyanis: y => y.kas(.55).saskin(-.4).agiz(.38).gulus(.6), dinle: y => y.kas(.55).saskin(-.5).agiz(.20).gulus(.45), yat: y => y.kas(.4).saskin(-.45).agiz(.25).gulus(.9), sevinc0: y => y.kas(.4).gulus(1).mutlu(1), uyku: y => y.gulus(.8) };
  const AD3 = ['bas', 'don', 'elL', 'elR', 'arL', 'arR', 'gov', 'gd'], KEMIK4 = [['on', ON, 'el'], ['ar', AR, 'ar']];

  const TEN0 = new THREE.Color('#5fd0ab'), TENS = new THREE.Color('#b48ae0');
  window.ADA = {
    REN, POZLAR: Object.keys(POZ), CAN,
    olustur(o = {}) {
      const u = { uZ: { value: 0 }, uSis: { value: 0 }, uIsik: { value: 0 }, uLev: { value: LEV.map(l => new THREE.Vector2(l[0], l[1])) }, uCan: { value: [0, 1, 2, 3, 4].map(() => new THREE.Vector2()) } };
      const kk = KUKLA.kur({ ad: 'ada', parcalar, u, bas: BAS_GLSL, desen: DESEN, kontur: 5, isl: .3, nefes: .25, nefesKemik: 'govde',
        yuz: { ust: 'bas', goz: [[.93, 4.72, 8.22], .74], acik: .22, egim: .50, iris: '#b8702a', irisBoy: .77, ten: '#5fd0ab', kasRenk: '#4c9a3c', kasKalin: .85, kasEn: .72, cukur: .66, tur: 'saf', kasYuk: .10, gulus: .75, ag: [0, 3.88, 9.22], agEn: .86, agEgim: .42, yanak: [[1.45, 3.86, 8.45], .52], yanakRenk: '#ff9a8a' } });
      const p = kk.p, ps = pus(), nk = [], nt = [], NOK = {}, YG = [], sal = []; kk.grup.add(ps.o); boyunEgri(GOG0, BAS0, q1.identity()); for (let i = 0; i < NB; i++) nt.push(bezT(V(), c0, c1, c2, c3, i / (NB - 1)));
      const UST = V(0, 1, 0); KEMIK4.forEach(([ad, N, h]) => ['L', 'R'].forEach((s, i) => { const k = i ? -1 : 1, M = v => V(v.x * k, v.y, v.z), a = N.map(M), y = { k, h: h + s, b: [0, 1, 2].map(j => p[ad + j + s]), o: a[0], bq: [0, 1].map(j => yonQ(new THREE.Quaternion(), a4.copy(a[j + 1]).sub(a[j]).normalize(), UST).clone().invert()), bol: a[0].distanceTo(a[1]) / (a[0].distanceTo(a[1]) + a[1].distanceTo(a[2])), boy: a[0].distanceTo(a[1]) + a[1].distanceTo(a[2]), sap: V() }; y.sap.copy(a[1]).sub(a4.copy(a[0]).lerp(a[2], y.bol)); YG.push(y); }));
      for (let i = 0; i < CAN; i++) sal.push({ x: 0, z: 0, vx: 0, vz: 0, k: p['can' + i] });
      const d = {}; AD3.forEach(a => { d[a] = new Yay3(V(...D0[a])); }); const S = { sis: 0, isik: 0, sisH: 0, isikH: 0, goz: null, t: 0, tp: 0, poz: POZ.dur, vur: [], bakV: null, nef: 1 }, ust = V(), dv = V(), gp = V(), gq = new THREE.Quaternion(), bq = new THREE.Quaternion(), gvv = V(); let kirli = true;
      const h = { grup: kk.grup, kk, parca: p, d, CAN, pozAd: 'dur', olay: null,
        poz(ad, sure) {
          let P = POZ[ad], ay = false; if (!P && /R$/.test(ad) && POZ[ad.slice(0, -1)]) { P = POZ[ad.slice(0, -1)]; ay = !!P.ayna; } if (!P) return h; h.pozAd = ad; S.poz = P; S.tp = 0; h._in = 0; const f = sure ? kis(.62 / sure, .15, 5) : P.f || D0.f;
          AD3.forEach(a => { let k = a, v; if (ay) k = a.replace(/([LR])$/, x => x === 'L' ? 'R' : 'L'); v = P[k] || D0[k]; d[a].h.set(v[0], v[1], v[2]); if (ay) { if (a === 'don' || a === 'gd') { d[a].h.y *= -1; d[a].h.z *= -1; } else d[a].h.x *= -1; } d[a].f = f * (/^(el|ar)/.test(a) ? 1.15 : 1); });
          const y = kk.yuz; y.hal('dur'); const yh = YUZHAL[P.hal || 'dur']; yh ? yh(y) : y.hal(P.hal); if (P.kap) y.kapak(P.kap); S.nef = P.nef || 1; S.vur = (P.vur || []).map(a => ay ? a.replace(/([LR])$/, x => x === 'L' ? 'R' : 'L') : a); if (!S.bakV) y.bak(0, 0); return h;
        },
        hedef(ad, v) { const k = ad === 'govde' ? 'gov' : ad; if (ad === 'kuyruk') p.kuyruk.rotation.set(-(v.y || 0) * .3, (v.x || 0) * .3, 0); else if (d[k]) d[k].h.set(v.x, v.y, v.z); return h; },
        goz(k) { S.goz = k == null ? null : kis(k, 0, 1); return h; },
        bak(x, y, z) { if (x == null) { S.bakV = null; kk.yuz.bak(0, 0); } else (S.bakV = S.bakV || V()).set(x, y, z); return h; },
        sis(k) { S.sisH = kis(k, 0, 1); return h; }, isikla(k) { S.isikH = kis(k, 0, 1); return h; },
        can(i, a) { const c = u.uCan.value[i]; if (c) { if (a.sis != null) c.x = a.sis; if (a.isik != null) c.y = a.isik; } return h; },
        cal(i, guc = 1, x = 0, z = 1) { const s = sal[i]; if (s) { const l = Math.hypot(x, z) || 1; s.vx -= z / l * 6.5 * guc; s.vz += x / l * 6.5 * guc; } return h; },
        nokta(ad) {
          if (kirli) { kk.grup.updateWorldMatrix(true, true); kirli = false; } const v = NOK[ad] || (NOK[ad] = V()); let m;
          if ((m = /^can(\d)$/.exec(ad))) return v.set(0, -.72, 0).applyMatrix4(p[ad].matrixWorld); if (ad === 'bas' || ad === 'alin' || ad === 'burun') return v.set(0, ad === 'alin' ? 1.35 : ad === 'burun' ? -.1 : 0, ad === 'alin' ? .7 : ad === 'burun' ? 2.2 : 0).applyMatrix4(p.bas.matrixWorld);
          if (ad === 'elL' || ad === 'elR') return v.set(ad === 'elL' ? .5 : -.5, 0, -.3).applyMatrix4(p['on2' + ad[2]].matrixWorld); if (ad === 'kuyruk') return v.set(0, .1, -1.6).applyMatrix4(p.kuyruk.matrixWorld);
          let x = 0, z = 1.1, y = 4.8; if ((m = /^tirman([LR])(\d)$/.exec(ad))) { const i = Math.min(5, +m[2]); x = 5.75 - i * .67; z = .55 + .25 * sin(i * .96); y = kabukY(x, z) + .28; if (m[1] === 'R') x = -x; } else if (ad === 'kenarL' || ad === 'kenarR') { x = ad === 'kenarL' ? 6 : -6; z = .55; y = 1.3; } else if (ad === 'kapi') { z = 2.9; y = 4.4; } else if (ad === 'kule') { z = -1; y = 8.6; } else if (ad !== 'meydan') { x = 0; z = 0; y = 4.8; }
          return v.set(x, y, z).sub(GOV0).applyMatrix4(p.govde.matrixWorld);
        },
        yuzey(x, z) { if (kirli) { kk.grup.updateWorldMatrix(true, true); kirli = false; } m1.copy(p.govde.matrixWorld).invert(); let y = 4; for (let i = 0; i < 9; i++) { t1.set(x, y, z).applyMatrix4(m1).add(GOV0); const e = t1.y - kabukY(t1.x, t1.z); y -= e * .85; } t1.set(x, y, z).applyMatrix4(m1).add(GOV0); return Math.hypot(t1.x, t1.z / ZO) > 5.95 ? null : y; },
        simdi() { AD3.forEach(a => { d[a].p.copy(d[a].h); d[a].v.set(0, 0, 0); }); return h; },
        guncelle(dt, t) {
          S.t += dt; S.tp += dt; const T = S.t, y = kk.yuz; if (S.poz.canli) S.poz.canli(h, S.tp); gvv.copy(d.gov.v); const wz = d.gd.v.z, wx = d.gd.v.x; AD3.forEach(a => d[a].adim(dt));
          for (let i = S.vur.length - 1; i >= 0; i--) { const e = d[S.vur[i]]; if (e.p.y < 1.15) { S.vur.splice(i, 1); if (h.olay) { const q = h.nokta(S.vur[i] || 'elL'); h.olay('vur', e.p.x, e.p.y, e.p.z, q); } } }
          y.kirp(S.goz != null ? 1 - S.goz : S.poz.kir || 0);
          const n = sin(T * 1.25) * S.nef; gp.copy(GOV0).add(d.gov.p); gp.y += n * .10; const G = d.gd.p; e1.set(G.x + sin(T * .8) * .012, G.y, G.z + sin(T * .62) * .016, 'YXZ'); gq.setFromEuler(e1); p.govde.position.copy(gp); p.govde.quaternion.copy(gq);
          /* baş */
          const B = p.bas; B.position.copy(d.bas.p); B.position.y += sin(T * 1.25 - .5) * .13 * S.nef; B.position.x += sin(T * .55) * .12; const Q = d.don.p; e1.set(Q.x + sin(T * 1.25 - .9) * .025, Q.y, Q.z + sin(T * .7) * .03, 'YXZ'); bq.setFromEuler(e1); B.quaternion.copy(bq);
          if (S.bakV) { a2.copy(S.bakV); kk.grup.worldToLocal(a2).sub(B.position).applyQuaternion(q1.copy(bq).invert()).normalize(); y.bak(kis(a2.x * 1.5, -1, 1), kis((a2.y + .1) * 1.4, -1, 1)); }
          a3.copy(GOG0).sub(GOV0).applyQuaternion(gq).add(gp); boyunEgri(a3, B.position, bq); for (let i = 0; i < NB; i++) { const b = p['boyun' + i], k = i / (NB - 1); bez(b.position, c0, c1, c2, c3, k); bezT(t1, c0, c1, c2, c3, k); b.quaternion.setFromUnitVectors(nt[i], t1); }
          /* yüzgeçler */
          for (let i = 0; i < 4; i++) { const f = YG[i], hd = d[f.h].p, b = f.b; a1.copy(f.o).sub(GOV0).applyQuaternion(gq).add(gp); a2.copy(hd); a2.y += sin(T * 1.1 - i * .9) * .10; a2.z += cos(T * 1.1 - i * .9) * .12; const L = a1.distanceTo(a2), g = kis(1.15 - (L / f.boy - .8) * 1.2, .15, 1.6); dv.copy(a1).lerp(a2, f.bol).addScaledVector(f.sap, g); const yk = kis((a2.y - a1.y) / 4, 0, 1); dv.x += f.k * yk * .5;
            const fi = yk * 2.1; ust.set(0, cos(fi * .55), -sin(fi * .55)); /* kalkınca krem altı kameraya döner */ b[0].position.copy(a1); b[1].position.copy(dv); b[2].position.copy(a2); a3.copy(dv).sub(a1).normalize(); yonQ(q1, a3, ust); b[0].quaternion.copy(q1).multiply(f.bq[0]); ust.set(0, cos(fi), -sin(fi)); a3.copy(a2).sub(dv).normalize(); yonQ(q1, a3, ust); b[1].quaternion.copy(q1).multiply(f.bq[1]); b[2].quaternion.copy(b[1].quaternion); /* uç gecikir: kanat gibi savrulur */ e1.set(kis(-d[f.h].v.y * .035, -.5, .5), 0, f.k * kis(-d[f.h].v.y * .045, -.6, .6) + f.k * sin(T * 1.1 - i * .9 - .9) * .07); b[2].quaternion.multiply(q2.setFromEuler(e1)); }
          /* çanlar: sarkaç; gövde sallanınca onlar da sallanır */
          const ivx = dt > 0 ? (d.gov.v.y - gvv.y) * .10 : 0; for (let i = 0; i < CAN; i++) { const s = sal[i], ad = Math.max(1, Math.ceil(dt / .017)), e = dt / ad; s.vx += (d.gd.v.x - wx) * -1.2 + ivx * (i % 2 ? 1 : -1); s.vz += (d.gd.v.z - wz) * -1.4 + ivx * .5; for (let j = 0; j < ad; j++) { s.vx = (s.vx - s.x * 24 * e) * Math.exp(-.85 * e); s.vz = (s.vz - s.z * 24 * e) * Math.exp(-.85 * e); s.x += s.vx * e; s.z += s.vz * e; } if (Math.abs(s.x) > 1.05) { s.x = 1.05 * Math.sign(s.x); s.vx *= -.3; } if (Math.abs(s.z) > 1.05) { s.z = 1.05 * Math.sign(s.z); s.vz *= -.3; } q1.copy(gq).invert(); s.k.rotation.set(s.x - G.x * .8, 0, s.z - G.z * .8); }
          const ya = (a, b, k) => a + (b - a) * (1 - Math.exp(-k * dt)); S.sis = ya(S.sis, S.sisH, 2.2); S.isik = Math.abs(S.isikH - S.isik) < .002 ? S.isikH : S.isik + kis(S.isikH - S.isik, -dt * .7, dt * .55); u.uZ.value = ps.u.uZ.value = T % 600; u.uSis.value = ps.u.uSis.value = S.sis < .004 ? 0 : S.sis; u.uIsik.value = ps.u.uIsik.value = S.isik; kk.u.uTen.value.copy(TEN0).lerp(TENS, S.sis * .5); ps.o.visible = S.sis > .004 || S.isik > .004; kirli = true;
        },
        bosalt() { ps.o.geometry.dispose(); ps.o.material.dispose(); kk.bosalt(); }
      };
      /* göz kırpma ya tam açık ya tam kapalı: arada kalan kare bıkkın bakış gibi duruyordu */
      const kg = kk.guncelle; kk.guncelle = dt => { kg(dt); if (S.goz == null && !S.poz.kir) kk.u.uKirp.value = kk.u.uKirp.value > .55 ? 1 : 0; };
      if (o.sis) { S.sis = S.sisH = o.sis; } h.poz('dur').simdi().guncelle(0, 0); return h;
    }
  };
})();
