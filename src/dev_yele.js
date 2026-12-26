/* Bilge Yele: Kayıp Kütüphane'nin mermer ve altın aslanı (window.YELE). Yalnız görünüş ve hareket; savaşı dev_yele_2.js'te. Sahibi: k_yele.
   YELE.olustur({heykel:false, olcek:1, kaide:false}) → h   (yüzü +z'ye bakar, taban y=0, oturunca ~8 birim). İkinci ve üçüncü kopya geometriyi paylaşır, ucuzdur.
   h.grup              sahneye ekle, yerini/dönüşünü sen ver
   h.guncelle(dt,t)    her kare. Yüzü KUKLA sistemi kendi günceller (deneme sayfasında KUKLA.canlan(dt) çağır)
   h.poz(ad, sure?)    sure: geçişin yaklaşık süresi (sn; boşsa pozun kendi hızı). h.pozAd, h.pozT okunur. h.simdi() yayları hedefe oturtur
      dur · heykel · uyku · uyanis (3.4 sn, sonra dur) · dinle (şaşkın) · muzip (gözlüğünün üstünden bakar) · dusun (pati çenede)
      saldiri1_hazir / saldiri1_vur : pati kaldırır, yere pat · saldiri2_hazir / saldiri2_vur : kitap kanatlar kalkar, öne süpürür (sayfa rüzgârı)
      saldiri3_hazir / saldiri3_vur : derin nefes, harf üfler · 'saldiri1' '2' '3' tek başına: hazırlık .9 sn + vuruş (h.vurdu vuruş anında true olur)
      sicra_hazir · sicra · kon (kaideden kaideye) · ayakta · yuru · sersem (zayıf an) · hatirla · egil · sevin
   h.hedef(ad,{x,y,z}|null)  grubun İÇ koordinatında hedef; null bırakır. ad: bas elL elR ayakL ayakR kuyruk govde
   h.heykel(true|false, sure=1.2)  taşa döner / canlanır: renk aşağıdan yukarı altın bir çizgiyle akar. h.tas 0 canlı..1 taş. Taşken hiç kıpırdamaz, üç kopya birebir aynıdır
   h.belirti(ad, sure?)  gerçeğini ele veren kıpırtı, taşken de çalışır: 'goz' (kırpma) 'kuyruk' (uç sallanır) 'burun' (kıpırdar) 'kulak' 'gozluk' (kayar, geri iter) 'yele' (bir sayfa kıvrılır). Kıpırdayan yer bir an renklenir. o.renk için h.belirtiRenk=0 kapatır
   h.goz(k) 0 kapalı..1 açık · h.hal(ad) yüz (KUKLA.HAL; kızgın olanlar çevrilir) · h.bak(x,y,z) DÜNYA noktasına bakar (h.bak() bırakır)
   h.sis(k) mor pırıltılı sis · h.isikla(k) altın parlama · h.nokta(ad, v?) DÜNYA konumu: bas alin burun gozluk gogus sirt kuyruk elL elR ayakL ayakR kanatL kanatR yele
   h.parca { kukla, kemik, harfler, kaide } · h.bosalt()
   Çizim: kopya başına 2 (beden+çizgi) + 1 (harfler; taşken yok) + kaide 2 */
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
  const V = (x, y, z) => new THREE.Vector3(x || 0, y || 0, z || 0), PI = Math.PI, sin = Math.sin, cos = Math.cos, kis = MV.kis, yum = (a, b, x) => { x = kis((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
  const R = { ten: '#f2c06a', acik: '#ffe9bd', beyaz: '#fff6e2', koyu: '#d98f3c', altin: '#ffcb45', altin2: '#d98a1e', burun: '#c65b6e', s0: '#f0ab4c', s1: '#ffdf9e', s2: '#fff6e0', kap: '#3257b8', kap2: '#25408f' };
  SEKIL.TUR.sayfa = 20;
  const BAS0 = V(0, 5.45, 1.0), GOV0 = V(0, 1.6, -1.6), GOG0 = V(0, 2.5, -.6), KU0 = V(.3, 1.0, -2.9), KUC = V(3.7, 2.7, -.9), NK = 6;
  const UZ = { el: { o: V(1.15, 3.0, .35), d: V(1.5, 1.75, .85), e: V(1.2, .45, 2.2), pol: V(.3, 0, -.4) }, ayak: { o: V(1.3, 1.9, -1.4), d: V(1.95, 1.7, -.2), e: V(2.15, .42, .95), pol: V(.35, .45, .45) } };
  const UZL = [['el', 'omuz', 'dirsek'], ['ayak', 'but', 'diz']];
  const NN = n => MV.pc ? n : Math.round(n * .74);
  const a1 = V(), a2 = V(), a3 = V(), t1 = V(), c1 = V(), c2 = V(), q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), e1 = new THREE.Euler(), YK = V(0, 1, 0);
  function bez(o, a, b, c, d, t) { const u = 1 - t; return o.set(0, 0, 0).addScaledVector(a, u * u * u).addScaledVector(b, 3 * u * u * t).addScaledVector(c, 3 * u * t * t).addScaledVector(d, t * t * t); }
  function bezT(o, a, b, c, d, t) { const u = 1 - t; return o.set(0, 0, 0).addScaledVector(a, -3 * u * u).addScaledVector(b, 3 * u * u - 6 * u * t).addScaledVector(c, 6 * u * t - 3 * t * t).addScaledVector(d, 3 * t * t).normalize(); }
  function kuyEgri(k, u) { c1.set(k.x + 1.2, .75 + (k.y - 1) * .4, k.z - .9); c2.set(u.x + .35, u.y - 1.7, u.z - .5); }
  /* kitap sayfası: kökten +y'ye uzar, ucu +z'ye doğru rulo gibi kıvrılır; uv: x -1..1 enine, y 0..1 boyuna */
  function sayfa(en, boy, rulo, o = {}) {
    const N = o.n || 8, W = o.w || 2, P = [], U = [], I = [], kal = o.kalin || .05, eg = o.egri || 0, yer = [], bs = o.bas ?? .35, dz = Math.max(1, Math.round(N * .3)), TT = i => i <= dz ? bs * i / dz : bs + (1 - bs) * (i - dz) / (N - dz); let y = 0, z = 0;
    for (let i = 0; i <= N; i++) { const t = TT(i), q = eg * t + rulo * Math.pow(Math.max(0, (t - bs) / (1 - bs)), 1.25); if (i) { const dt = t - TT(i - 1), qo = (q + yer[i - 1][2]) / 2; y += cos(qo) * boy * dt; z += sin(qo) * boy * dt; } yer.push([y, z, q]); }
    for (let k = 0; k < 2; k++) for (let i = 0; i <= N; i++) for (let j = 0; j <= W; j++) { const t = TT(i), u = j / W * 2 - 1, g = en * .5 * (1 - (o.sivri || 0) * yum(.78, 1, t)) * ((o.dar ?? .62) + (1 - (o.dar ?? .62)) * yum(0, .7, t)), s = (k ? -1 : 1) * kal * .5, [yy, zz, q] = yer[i], ic = (o.cukur ?? .12) * en * u * u; P.push(u * g, yy - sin(q) * (s + ic), zz + cos(q) * (s + ic)); U.push(u, t); }
    const S = (N + 1) * (W + 1), ek = (a, b, c, d) => I.push(a, b, c, c, b, d); for (let i = 0; i < N; i++) { for (let j = 0; j < W; j++) { const a = i * (W + 1) + j, b = a + W + 1; ek(a, a + 1, b, b + 1); ek(S + a, S + b, S + a + 1, S + b + 1); } const a = i * (W + 1), b = a + W + 1; ek(a, b, S + a, S + b); ek(a + W, S + a + W, b + W, S + b + W); }
    const e = N * (W + 1); for (let j = 0; j < W; j++) ek(e + j, e + j + 1, S + e + j, S + e + j + 1);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return g;
  }
  /* yele halkaları: [adet, yarıçap, z, boy, en, rulo, yatış, renk, başlangıç] */
  const HALKA = [[13, .95, -.60, 2.9, 1.40, -2.0, .34, R.s0, .5, .50], [13, 1.05, -.15, 2.15, 1.05, 2.9, .22, R.s1, 0, .52], [11, 1.10, .22, 1.40, .84, 3.3, .02, R.s2, .5, .46]], YEL = [];
  HALKA.forEach((h, k) => { for (let i = 0; i < h[0]; i++) { const a = (i + h[8]) / h[0] * 2 * PI, sx = sin(a), cy = cos(a), alt = yum(-.2, -1, cy), d = V(sx * cos(h[6]), cy * cos(h[6]), -sin(h[6])).normalize(), x = V(0, 0, 1).cross(d).negate().normalize(), z = x.clone().cross(d); if (z.z < 0) { x.negate(); z.negate(); } YEL.push({ k, a, d, x, z, m: V(sx * h[1] * 1.08, cy * h[1] - .05, h[2]), boy: h[3] * (1 + .09 * sin(i * 2.4 + k) + alt * (k ? .25 : -.1)), en: h[4], bas: h[9], don: .10, rulo: h[5] * (1 + .10 * cos(i * 1.7)), renk: h[7] }); } });
  /* kanat yelpazesi: [açı, boy, en, kapak mı] */
  const KAN = [[1.42, 3.9, 1.7, 1], [1.12, 3.95, 1.55, 0], [.80, 3.8, 1.5, 0], [.46, 3.45, 1.45, 0], [.12, 3.0, 1.4, 0], [-.22, 2.6, 1.5, 1]], KM = V(.95, 3.7, -1.15);

  function parcalar() {
    const P = [], H = (x, y, z) => [BAS0.x + x, BAS0.y + y, BAS0.z + z];
    const govde = SEKIL.hamur([{ top: [0, 1.65, -1.75], r: [1.65, 1.5, 1.5], renk: R.ten, kemik: 'govde' }, { top: [0, 2.25, -.95], r: [1.4, 1.45, 1.3], renk: R.ten, kemik: 'govde' }, { top: [0, 3.05, -.15], r: [1.45, 1.4, 1.25], renk: R.ten, kemik: 'gogus' }, { top: [0, 4.25, .3], r: [1.0, 1.0, 1.0], renk: R.ten, kemik: 'boyun' }, { boya: true, top: [0, 2.9, 1.1], r: [1.0, 1.6, .8], renk: R.acik, sert: .2 }], { k: .7, n: NN(22) });
    P.push({ ad: 'govde', mil: GOV0.toArray(), g: [{ g: govde, tur: 'boya' }] }, { ad: 'gogus', ust: 'govde', mil: GOG0.toArray(), g: [{ g: SEKIL.boru([[1.25, 3.55, .55], [.75, 3.05, 1.12], [0, 2.75, 1.32], [-.75, 3.05, 1.12], [-1.25, 3.55, .55]], .11, .11, { seg: 12, kes: 6 }), renk: R.altin, tur: 'metal' }, { g: SEKIL.kutu(.72, .86, .24, .06), konum: [0, 2.4, 1.42], donme: [-.12, 0, 0], renk: [R.kap2, R.kap], tur: 'parlak' }, { g: SEKIL.kristal(.16, .3, { kenar: 5 }), konum: [0, 2.3, 1.5], renk: R.altin, tur: 'metal', cizgi: .6 }] }, { ad: 'boyun', mil: [0, 4.0, .2] });
    /* uzuvlar */
    UZL.forEach(([e, o, d]) => { const U = UZ[e], on = e === 'el', A = (x, y, z) => [U.e.x + x, U.e.y + y, U.e.z + z], u = U.o.toArray(), v = U.d.toArray();
      const g = SEKIL.hamur([on ? { top: u, r: [.72, .85, .78], renk: R.ten, kemik: o, cift: true } : { top: [1.5, 1.75, -1.0], r: [.85, 1.25, 1.3], renk: R.ten, kemik: o, cift: true }, { kap: [u, v], r0: on ? .62 : .7, r1: on ? .52 : .6, renk: R.ten, kemik: o, cift: true }, { kap: [v, A(0, .15, -.2)], r0: on ? .52 : .56, r1: .46, renk: R.ten, kemik: d, cift: true },
        { top: A(0, 0, .05), r: [.68, .42, .68], renk: R.acik, kemik: e, cift: true }, ...[-1, 0, 1].map(i => ({ top: A(i * .40, -.06, .62 - Math.abs(i) * .10), r: [.27, .29, .32], renk: R.beyaz, kemik: e, cift: true }))], { k: .22, n: NN(on ? 34 : 35) });
      ['L', 'R'].forEach((s, i) => { const k = i ? -1 : 1, M = w => [w.x * k, w.y, w.z]; P.push({ ad: o + s, mil: M(U.o), g: i ? null : [{ g, tur: 'boya' }] }, { ad: d + s, mil: M(U.d) }, { ad: e + s, mil: M(U.e), g: [{ g: SEKIL.halka(.50, .12, { seg: 14, kes: 6 }), konum: [U.e.x * k, U.e.y + .48, U.e.z - .30], donme: [PI / 2 + (on ? -.35 : -.5), 0, 0], renk: R.altin, tur: 'metal' }] }); }); });
    /* baş */
    const bas = SEKIL.hamur([{ top: H(0, .05, 0), r: [1.42, 1.28, 1.2], renk: R.ten, kemik: 'bas' }, { top: H(.78, -.38, .48), r: [.62, .58, .58], renk: R.ten, kemik: 'bas', cift: true, tekKemik: true }, { top: H(0, -.02, .98), r: [.38, .42, .56], renk: R.acik, kemik: 'bas' },
      { top: H(.34, -.46, 1.20), r: [.50, .42, .46], renk: R.beyaz, kemik: 'bas', cift: true, tekKemik: true }, { top: H(0, -.86, 1.0), r: [.46, .34, .42], renk: R.beyaz, kemik: 'bas' }, { top: H(.98, 1.02, .52), r: [.46, .48, .24], renk: R.ten, kemik: 'kulak', cift: true, k: .15 },
      { boya: true, top: H(.98, 1.05, .78), r: [.26, .30, .22], renk: '#f08a78', sert: .5, cift: true, tekKemik: true }, { boya: true, top: H(0, 1.0, .9), r: [.30, .55, .6], renk: R.acik, sert: .2 }], { k: .26, n: NN(35) });
    P.push({ ad: 'bas', mil: BAS0.toArray(), g: [{ g: bas, tur: 'boya' },
      ...[0, 1].map(i => ({ g: SEKIL.boru([H(.62, -.42 - i * .16, 1.46), H(1.15, -.36 - i * .24, 1.42), H(1.62, -.16 - i * .36, 1.22)], .035, .012, { seg: 5, kes: 5 }), renk: R.altin2, tur: 'duz', cizgi: 0, cift: true })),
      ...[-1, 0, 1].map(i => ({ g: sayfa(.42, i ? .72 : 1.0, 3.2, { n: 7 }), konum: H(i * .26, -1.02, 1.02), donme: [PI - .25, 0, i * -.35], renk: i ? R.s2 : '#ffffff', tur: 'sayfa', cizgi: .6 }))] });
    ['L', 'R'].forEach((s, i) => P.push({ ad: 'kulak' + s, ust: 'bas', mil: H(.92 * (i ? -1 : 1), .68, .45) }));
    P.push({ ad: 'burun', ust: 'bas', mil: H(0, -.16, 1.5), g: [{ g: SEKIL.hamur([{ top: H(.13, -.10, 1.60), r: [.20, .15, .16], renk: R.burun, cift: true }, { top: H(0, -.20, 1.60), r: [.14, .14, .14], renk: R.burun }], { k: .16, n: MV.pc ? 9 : 12 }), tur: 'parlak', cizgi: .7 }] });
    const gz = V(.60, .20, 1.44), gy = [-.12, .16, 0]; P.push({ ad: 'gozluk', ust: 'bas', mil: H(0, .1, 1.5), g: [{ g: SEKIL.halka(.55, .062, { seg: 22, kes: 6 }), konum: H(gz.x, gz.y, gz.z), donme: gy, renk: R.altin, tur: 'metal', cift: true, cizgi: .7 }, { g: SEKIL.boru([H(.10, .24, 1.55), H(0, .34, 1.62), H(-.10, .24, 1.55)], .055, .055, { seg: 6, kes: 6 }), renk: R.altin, tur: 'metal', cizgi: .7 }, { g: SEKIL.boru([H(1.12, .26, 1.34), H(1.42, .34, .9), H(1.42, .42, .2)], .05, .05, { seg: 6, kes: 6 }), renk: R.altin, tur: 'metal', cift: true, cizgi: .7 }] });
    YEL.forEach((y, i) => { const m = y.m.clone().add(BAS0); P.push({ ad: 'y' + i, ust: 'bas', mil: m.toArray(), g: [{ g: sayfa(y.en, y.boy, y.rulo, { n: MV.pc ? 13 : 8, egri: y.k ? -.12 : .22, bas: y.bas, dar: .55, cukur: .05, sivri: .22, w: MV.pc ? 2 : 1 }), M: new THREE.Matrix4().makeBasis(y.x, y.d, y.z).setPosition(m).multiply(new THREE.Matrix4().makeRotationZ(y.don)), renk: y.renk, tur: 'sayfa', cizgi: .8 }] }); });
    /* kitap kanatlar */
    ['L', 'R'].forEach((s, i) => { const k = i ? -1 : 1, A = new THREE.Matrix4().makeScale(k, 1, 1); P.push({ ad: 'kanat' + s, ust: 'gogus', mil: [KM.x * k, KM.y, KM.z], g: [{ g: SEKIL.boru([[KM.x - .1, KM.y - .75, KM.z - .1], [KM.x + .12, KM.y, KM.z], [KM.x - .05, KM.y + .85, KM.z - .1]], .24, .24, { seg: 7, kes: 8 }), M: A, renk: [R.altin2, R.altin], tur: 'metal' }] });
      KAN.forEach(([ac, boy, en, kapak], j) => { const M = A.clone().multiply(new THREE.Matrix4().makeTranslation(KM.x, KM.y, KM.z - .30 + (kapak ? -.12 : j * .09))).multiply(new THREE.Matrix4().makeRotationZ(ac - PI / 2)).multiply(new THREE.Matrix4().makeTranslation(0, .15, 0));
        const g = [{ g: sayfa(en, boy, kapak ? .25 : .9, { n: MV.pc ? 9 : 6, dar: .5, cukur: .06, egri: -.25, kalin: kapak ? .16 : .07 }), M, renk: kapak ? R.kap : j % 2 ? R.s2 : '#ffe2a6', tur: kapak ? 'kumas' : 'sayfa' }]; if (kapak) g.push({ g: SEKIL.kristal(.20, .42, { kenar: 4 }), M: M.clone().multiply(new THREE.Matrix4().makeTranslation(0, boy * .93, -boy * .05)), renk: R.altin, tur: 'metal' });
        P.push({ ad: 'k' + s + j, ust: 'kanat' + s, mil: [KM.x * k, KM.y, KM.z], g }); }); });
    /* kuyruk: ucunda altın tüy kalem */
    const kk = [], ku = []; kuyEgri(KU0, KUC); for (let i = 0; i < NK; i++) kk.push(bez(V(), KU0, c1, c2, KUC, i / (NK - 1))); for (let i = 0; i < NK; i++) { P.push({ ad: 'ku' + i, mil: kk[i].toArray() }); if (i < NK - 1) ku.push({ kap: [kk[i].toArray(), kk[i + 1].toArray()], r0: .36 - i * .035, r1: .36 - (i + 1) * .035, renk: R.ten, kemik: 'ku' + i }); }
    P.find(p => p.ad === 'ku0').g = [{ g: SEKIL.hamur(ku, { k: .2, n: NN(24) }), tur: 'boya' }];
    const K = (x, y, z) => [KUC.x + x, KUC.y + y, KUC.z + z]; P.push({ ad: 'uc', mil: KUC.toArray(), g: [{ g: SEKIL.halka(.22, .10, { seg: 12, kes: 6 }), konum: K(0, .02, 0), donme: [PI / 2, 0, 0], renk: R.altin, tur: 'metal' }, ...[[0, 1.75, .62, '#fff6e0'], [.55, 1.35, .50, R.altin], [-.55, 1.35, .50, R.altin], [1.0, .95, .42, R.koyu], [-1.0, .95, .42, R.koyu]].map(([e, b, w, r], n) => ({ g: SEKIL.yaprak(w, b, .55, { seg: 7, kes: 6, kalin: .22, uc: .85 }), konum: K(0, .08, n ? -.03 * n : .05), donme: [-.10, 0, -e], renk: r, tur: 'yaprak' }))] });
    P.forEach(p => { if (!p.g) delete p.g; }); return P;
  }

  /* ---------- boya: sayfa satırları, mermer damarı, taşlaşma, sis, altın ışık ---------- */
  const DESEN = `
    float yid=id, ykg=0.; vec3 yaz=vec3(0.);
    if(id>19.5&&id<20.5){ float kn=abs(u.x), sat=u.y*9., sn=floor(sat), sf=abs(fract(sat)-.5+.10*sin(u.x*17.+sn*2.3)); float kel=step(.32,hs(vec2(floor(u.x*4.5+sn*.37),sn+3.)));
      float ln=(1.-ks(.13,sf))*step(kn,.74)*kel*step(.10,u.y)*step(u.y,.90); c=mix(c*.78,c,smoothstep(.0,.5,u.y)); c=mix(c,mix(c*vec3(.86,.66,.42),vec3(1.,.70,.16),uHarf),ln*.85); yaz=vec3(1.,.72,.2)*ln*uHarf;
      float kg=max(ks(.88,kn),ks(.955,u.y)); c=mix(c,vec3(1.,.60,.10),kg); ykg=kg; isl=.12; duz=.25; }
    if(id<.5){ float dm=abs(gr(p.xy*.75+gr(p.zy*1.5+4.)*2.2)-.5); c=mix(c,vec3(1.,.55,.10),(1.-smoothstep(.004,.022,dm))*.55); }`;
  const SON = `
    { float hk=smoothstep(-.6,.6,(uHey*10.6-1.)-(p.y+(gr(p.xz*1.3+p.y)-.5)*1.4)); if(uHey<.001) hk=0.; if(uHey>.999) hk=1.; float kenar=4.*hk*(1.-hk);
      if(yid>11.5&&yid<12.5) hk*=1.-uBel.x; if(p.x>2.6&&p.y>1.6&&p.z<.2&&(yid<.5||yid>6.5&&yid<7.5||yid>4.5&&yid<5.5)) hk*=1.-uBel.y*smoothstep(1.7,2.5,p.y); if(distance(p,vec3(0.,5.22,2.62))<.42) hk*=1.-uBel.z;
      float lu=dot(sqrt(max(c,0.)),vec3(.30,.55,.15)), da=abs(gr(p.xy*.62+gr(p.zy*1.3+9.)*2.6)-.5), db=abs(gr(p.zy*1.4+gr(p.xy*2.1)*1.7+3.)-.5);
      vec3 ms=R(236,232,240)*(.38+.66*lu); ms=mix(ms,ms*vec3(.60,.60,.72),(1.-smoothstep(.0,.05,da))*.55+(1.-smoothstep(.0,.022,db))*.30);
      if(ykg>.01) ms=mix(ms,R(222,180,96),ykg*.8); if(yid>4.5&&yid<5.5) ms=mix(ms,R(214,178,104)*(.45+.6*lu),.75);
      c=mix(c,ms,hk); isl=mix(isl,.30,hk); duz=mix(duz,min(duz,.25),hk); yaz*=1.-hk; c=mix(c,vec3(1.,.74,.22),kenar*.85); duz=max(duz,kenar);
      if(uSis>.001){ float sg=gr(p.xy*.7+vec2(uZa*.25,-uZa*.18)+gr(p.zy*.9+uZa*.1)*1.4), sm=smoothstep(1.05-uSis*.95,1.35-uSis*.75,sg+.25); vec2 gh=floor(p.xy*5.+p.z*2.); float pr=step(.93,hs(gh))*max(0.,sin(uZa*3.+hs(gh+7.)*40.))*(1.-smoothstep(.10,.30,length(fract(p.xy*5.+p.z*2.)-.5)));
        c=mix(c,mix(R(150,104,226),R(214,170,255),sg)*(.55+.6*lu),sm*.68); c=mix(c,vec3(1.,.86,1.),pr*uSis); duz=max(duz,pr*uSis); }
      if(uIsi>.001){ float ri=pow(1.-kis1(normalize(vN).z),2.); c=mix(c,min(c*1.10+vec3(.045,.022,.0),1.),uIsi); c=mix(c,vec3(1.,.80,.34),ri*uIsi*.70); duz=max(duz,ri*uIsi*.8); }
      c=min(c+yaz*.5,1.); }`;
  function boyaEk(m) { const es = m.onBeforeCompile, ak = m.customProgramCacheKey; m.onBeforeCompile = function (s, r) { es.call(m, s, r); s.fragmentShader = s.fragmentShader.replace(/c=mix\(c,uDonR,uDon[\s\S]*?isl=max\(isl,uDon\*\.8\);/, SON); }; m.customProgramCacheKey = () => 'yele1' + ak.call(m); }

  /* ---------- harf ışıkları ve sis: tek çizim, konumlar ekran kartında ---------- */
  let HG = null;
  function harfGeo() {
    if (HG) return HG; const n = MV.pc ? 84 : 60, sisN = 16, r = MV.rasgele ? MV.rasgele(77) : Math.random, A = new Float32Array((n + sisN) * 4), T = new Float32Array(n + sisN), P = new Float32Array((n + sisN) * 3);
    for (let i = 0; i < n + sisN; i++) { A[i * 4] = r(); A[i * 4 + 1] = r(); A[i * 4 + 2] = r(); A[i * 4 + 3] = r(); T[i] = i < sisN ? -1 : i % 5; }
    HG = new THREE.BufferGeometry(); HG.setAttribute('position', new THREE.BufferAttribute(P, 3)); HG.setAttribute('aS', new THREE.BufferAttribute(A, 4)); HG.setAttribute('aT', new THREE.BufferAttribute(T, 1)); HG.boundingSphere = new THREE.Sphere(V(0, 4, 0), 9); return HG;
  }
  function harfler() {
    const u = { uT: { value: 0 }, uB: { value: V() }, uH: { value: 1024 }, uG: { value: 1 }, uSis: { value: 0 }, uIsi: { value: 0 }, uSac: { value: 0 } };
    const m = new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
      vertexShader: `attribute vec4 aS; attribute float aT; uniform float uT,uH,uG,uSis,uIsi,uSac; uniform vec3 uB; varying float vT,vA,vD;
        void main(){ float f=fract(uT*(.05+.05*aS.w)+aS.x), a=aS.y*6.2832+uT*(.18+.22*aS.z)*(aS.w>.5?1.:-1.); vec3 q; vT=aT; vD=aS.z*6.28+sin(uT*1.4+aS.x*30.)*.5; float s;
          if(aT<-.5){ a=aS.y*6.2832+uT*.12; float r=2.2+1.9*aS.z; q=vec3(cos(a)*r,.6+aS.x*6.2+.3*sin(uT*.6+aS.w*9.),sin(a)*r*.8-.2); s=2.6+1.8*aS.w; vA=uSis*(.30+.14*sin(uT*.8+aS.w*20.)); }
          else { float r=(1.9+1.25*aS.z+f*.7)*(1.+uSac*.9*aS.w); q=uB+vec3(cos(a)*r,sin(a)*r*.95+f*1.3,.35-.9*aS.w+uSac*2.*aS.x); s=.30+.24*aS.w+.10*uIsi; vA=smoothstep(0.,.15,f)*(1.-smoothstep(.65,1.,f))*(.65+.35*sin(uT*3.+aS.y*50.))*uG*step(aS.x*.999,.55+.45*max(uIsi,uSac)); }
          vec4 v=modelViewMatrix*vec4(q,1.); gl_Position=projectionMatrix*v; gl_PointSize=vA<.004?0.:s*length(modelMatrix[1].xyz)*projectionMatrix[1][1]*uH*.5/max(.1,-v.z)*1.5; }`,
      fragmentShader: `uniform float uSis; varying float vT,vA,vD;
        void main(){ vec2 q=(gl_PointCoord-.5)*2.; q.y=-q.y; if(vT<-.5){ float d=1.-smoothstep(.0,1.,length(q)); float a=d*d*vA; gl_FragColor=vec4(vec3(.70,.55,.95)*a,a); }
          else { float cs=cos(vD),sn=sin(vD); q=mat2(cs,-sn,sn,cs)*q*1.5; float l=length(q), d; 
            if(vT<.5) d=min(abs(l-.55)+step(.35,q.x)*step(abs(q.y),.32)*.5,length(q)-.10);            // açık halka ve nokta
            else if(vT<1.5) d=max(abs(q.x-.34*sin(q.y*4.2)),abs(q.y)-.72);                            // dalga
            else if(vT<2.5) d=max(l-.62,.50-length(q-vec2(.30,.14)));                                // hilal
            else if(vT<3.5) d=(pow(abs(q.x),.55)+pow(abs(q.y),.55)-.82)*.5;                           // yıldız
            else d=min(abs(length(q-vec2(0.,.12))-.42)+step(q.y,.02)*.6,min(length(q-vec2(-.22,-.42)),length(q-vec2(.22,-.42)))-.08); // kemer, iki nokta
            float k=1.-smoothstep(.05,.14,d), h=max(0.,1.-l*.68); h*=h; vec3 al=mix(vec3(1.,.80,.30),vec3(.86,.58,1.),uSis*.8); gl_FragColor=vec4((mix(al,vec3(1.,.93,.62),.35)*k+al*h*.16)*vA,max(k*.95,h*.18)*vA); }
        }` }); // renkler doğrudan ekran renginde (önceden çarpılmış saydamlık)
    const p = new THREE.Points(harfGeo(), m), b = new THREE.Vector2(); p.renderOrder = 6; p.name = 'harfler'; p.onBeforeRender = r => { r.getDrawingBufferSize(b); u.uH.value = b.y; }; return { p, u };
  }

  /* ---------- kanallar ve yaylar ---------- */
  const KA = 'gx gy gz gp gw gr cp cw bx by bz bp bw br eLx eLy eLz eRx eRy eRz aLx aLy aLz aRx aRy aRz kx ky kz kan kal one yel gzl gze kul nef'.split(' '), KI = {}, N = KA.length; KA.forEach((a, i) => { KI[a] = i; });
  const FR = KA.map(a => /^e/.test(a) ? 3 : /^a/.test(a) ? 3 : /^b/.test(a) ? 2.1 : /^k[xyz]$/.test(a) ? 1.9 : /^ka|one/.test(a) ? 1.8 : /^gz[le]/.test(a) ? 4 : /^kul/.test(a) ? 4 : 2.0), SO = KA.map(a => /^kul|yel/.test(a) ? .35 : /^gz[le]/.test(a) ? .5 : .68);
  const TEMEL = { bp: -.40, kan: .5, kal: .1, nef: 1 };
  /* o: kanal hedefleri (her kare TEMEL'den başlar), t: pozun yaşı, T: genel zaman, h: sap */
  const uyu = o => { o.gy = -.55; o.gp = .30; o.cp = .12; o.by = -2.75; o.bz = 1.15; o.bp = -.30; o.br = .16; o.bw = .10; o.eLz = o.eRz = .75; o.eLx = .25; o.eRx = -.25; o.kan = 0; o.kal = -.25; o.kx = -1.0; o.ky = -1.9; o.kz = 1.6; o.gzl = .5; o.kul = -.5; o.nef = 1.7; };
  const POZ = {
    heykel: { hal: 'dur', f(o) { o.nef = 0; o.kan = .22; } },
    dur: { hal: 'dur', f(o, t, T) { o.bw = .14 * sin(T * .5); o.br = .05 * sin(T * .7); o.kx = .35 * sin(T * 1.1); o.ky = .25 * sin(T * 1.7); o.kan = .5 + .05 * sin(T * 1.2); } },
    uyanis: { sure: 3.4, son: 'dur', f(o, t, T, h) {
      if (t < .7) { uyu(o); o.br = .16 - .3 * sin(t * 9) * t; h.kirp0 = 1 - .4 * yum(.3, .6, t); h.hal('uykulu'); } else if (t < 1.7) { o.gp = -.10; o.by = .25; o.bp = -.85; o.kan = 1; o.kal = .7; o.eLz = o.eRz = .5; o.kul = -.4; h.kirp0 = 1; h.hal('esne'); } else if (t < 2.7) { h.kirp0 = 0; h.hal('uykulu'); pati(o, 1); o.br = -.10; o.gzl = t < 2.15 ? .55 : 0; } else { h.kirp0 = 0; h.hal('mutlu0'); } } },
    dinle: { hal: 'saskin', f(o, t, T) { o.br = .34 * cos(Math.floor(t / 1.6) * PI); o.by = .3; o.bp = -.45; o.kul = .6; o.cp = -.06; o.ky = .5; o.kx = .2 * sin(T * 3); } },
    muzip: { hal: 'gulec', f(o, t, T) { o.bp = -.28; o.by = -.25; o.bz = .35; o.br = .22 + .04 * sin(T * 2); o.gzl = .55; o.kul = .3 * Math.max(0, sin(T * 2.4)); o.kx = .5 * sin(T * 3); o.ky = .3; } },
    dusun: { hal: 'dur', f(o, t, T) { pati(o, .8); o.br = -.16; o.bw = .12 * sin(T * .8); o.ky = .4 * sin(T * 2); } },
    saldiri1_hazir: { hal: 'cosku', hiz: 1.2, f(o, t, T) { o.eRy = 5.5; o.eRx = -1.9; o.eRz = 1.5 + .12 * sin(T * 9); o.bx = .35; o.gr = -.12; o.gx = .25; o.cp = -.12; o.br = -.18; o.kan = .8; o.kal = .35; o.kul = .3; o.ky = .8; } },
    saldiri1_vur: { hal: 'cosku', hiz: 2.6, f(o, t) { const s = Math.exp(-t * 5); o.eRy = -.05; o.eRz = 3.3; o.eRx = -.35; o.gp = .16; o.gr = .06; o.by = -.25 - .4 * s; o.bz = .25; o.bx = .25; o.bp = -.46; o.kan = .7; o.yel = .6 * s; o.kul = -.6 * s; } },
    saldiri2_hazir: { hal: 'cosku', hiz: 1.1, f(o, t, T) { o.kan = 1.1; o.kal = .95 + .05 * sin(T * 10); o.one = -.25; o.gp = -.10; o.gy = .15; o.by = .3; o.bp = -.55; o.eLy = o.eRy = .35; o.eLz = o.eRz = -.2; o.ky = .6; } },
    saldiri2_vur: { hal: 'ufle', hiz: 2.1, f(o, t) { const s = Math.exp(-t * 3); o.kan = 1; o.kal = .55; o.one = .85; o.gp = .16; o.by = -.5; o.bz = .55; o.bp = -.40; o.eLz = o.eRz = .35; o.yel = .5 * s; } },
    saldiri3_hazir: { hal: 'saskin', hiz: 1, f(o, t, T) { o.gp = -.12; o.cp = -.16; o.by = .35; o.bz = -.55; o.bp = -.75; o.nef = 1 + 2 * yum(0, .8, t); o.yel = -.45; o.kan = .35; o.kul = .3; o.bx = .04 * sin(T * 22) * yum(.4, .9, t); } },
    saldiri3_vur: { hal: 'ufle', hiz: 2.2, sac: 1, f(o, t, T) { o.gp = .18; o.cp = .10; o.by = -.7; o.bz = 1.0; o.bp = -.34; o.yel = .75 + .25 * sin(T * 14); o.kan = .95; o.kal = .3; o.kul = -.7; o.bx = .05 * sin(T * 18); } },
    sicra_hazir: { hal: 'gulec', hiz: 1.4, f(o, t, T) { o.gy = -.45; o.gx = .14 * sin(T * 11); o.gp = .24; o.by = -1.1; o.bz = .5; o.bp = -.46; o.kan = .15; o.kul = .4; o.ky = .9; o.kx = .5 * sin(T * 6); } },
    sicra: { hal: 'sevinc0', hiz: 2.2, f(o) { ayak(o); o.gp = .55; o.eLz = o.eRz = 1.5; o.eLy = o.eRy = 1.9; o.aLz = o.aRz = -3.4; o.aLy = o.aRy = .9; o.by = .6; o.bz = .3; o.kan = 1; o.kal = .6; o.ky = .8; o.kz = -1.8; o.kx = -1.6; } },
    kon: { hal: 'gulec', hiz: 2.0, sure: .9, son: 'dur', f(o, t) { const s = Math.exp(-t * 5); o.gy = -.7 * s; o.gp = .22 * s; o.by = -1.0 * s; o.yel = .7 * s; o.kul = -.6 * s; o.kan = 1 - .4 * yum(0, .8, t); o.kal = .5 * s; } },
    ayakta: { hal: 'dur', f(o, t, T) { ayak(o); o.kx = -1.2 + .5 * sin(T * 1.4); o.kz = -1.2; o.ky = .5; } },
    yuru: { hal: 'gulec', f(o, t, T, h) { ayak(o); const w = h.yuruHiz * t * 2 * PI, a = .85, ad = (p, x) => { o[x + 'z'] += a * cos(p); o[x + 'y'] += Math.max(0, -sin(p)) * .75; }; ad(w, 'eL'); ad(w + PI, 'eR'); ad(w + PI * 1.5, 'aL'); ad(w + PI * .5, 'aR'); o.gr = .05 * sin(w); o.gw = .05 * cos(w); o.gy += .08 * sin(w * 2); o.br = -.05 * sin(w); o.kx = -1.2 + .6 * sin(w); o.kz = -1.2; o.ky = .5; } },
    sersem: { hal: 'sersem', f(o, t, T) { o.gy = -.35; o.gr = .08 * sin(T * 2.2); o.gp = .12; o.bx = .55 * cos(T * 2.2); o.by = -1.35 + .12 * sin(T * 4.4); o.bz = .85 + .2 * sin(T * 2.2); o.br = .28 * sin(T * 2.2); o.bp = -.40; o.eLx = .55; o.eRx = -.55; o.eLz = o.eRz = .45; o.kan = .15; o.kal = -.5; o.gzl = .35; o.gze = .30; o.kul = -.8; o.ky = -1.6; o.kx = -.3; } },
    hatirla: { hal: 'sevinc0', hiz: .8, f(o, t, T) { const k = yum(0, 1.2, t); o.cp = -.16 * k; o.by = .55 * k; o.bz = .1; o.bp = -.62; o.kan = .5 + .5 * k; o.kal = .1 + .55 * k + .04 * sin(T * 3); o.yel = .28 * k + .08 * sin(T * 5); o.ky = .7; o.kul = .4; o.nef = 1.6; } },
    egil: { hal: 'mutlu', hiz: .75, f(o, t, T) { o.gp = .26; o.gy = -.1; o.cp = .20; o.by = -2.35; o.bz = 1.05; o.bp = -.24; o.eLz = .95; o.eRz = -.1; o.eRy = .75; o.eRx = 1.05; o.kan = .95; o.kal = -.35; o.one = .35; o.ky = .3 * sin(T * 1.6); o.kul = -.4; } },
    sevin: { hal: 'sevinc', hiz: 1.5, f(o, t, T) { const w = t * 7.5, z = Math.abs(sin(w * .5)); o.gy = .75 * z; o.eLy = Math.max(0, sin(w * .5)) * 2.6; o.eRy = Math.max(0, -sin(w * .5)) * 2.6; o.aLy = o.aRy = .55 * z; o.gr = .10 * sin(w * .5); o.br = -.20 * sin(w * .5); o.by = .2; o.kan = .8 + .2 * sin(w); o.kal = .45 + .35 * sin(w); o.kx = .9 * sin(w); o.ky = .5; o.yel = .25 * z; o.kul = .3 * sin(w); } }
  };
  POZ.uyku = { hal: 'uyur', kirp: 1, hiz: .8, f(o, t, T) { uyu(o); o.by += .10 * sin(T * 1.15); o.kx += .15 * sin(T * .9); } };
  function pati(o, k) { o.eRy = 3.35 * k; o.eRx = 1.0 * k; o.eRz = .75 * k; o.gr = -.05; }
  function ayak(o) { o.gy = 1.15; o.gz = -.2; o.gp = .56; o.cp = -.14; o.by = 1.05; o.bz = -.45; o.aLz = o.aRz = -2.3; o.aLx = -.55; o.aRx = .55; o.eLz = o.eRz = -.15; }
  /* yüzler: [kaş, ağız, gülüş, şaşkın, kapak, mutlu]; kaş hiç eksiye inmez */
  const HAL = { dur: [.22, 0, .75, 0, 0, 0], gulec: [.45, .18, 1, 0, 0, 0], cosku: [.75, .55, 1, 0, 0, 0], sevinc0: [.7, .5, 1, 0, 0, 0], mutlu0: [.4, .12, 1, 0, 0, 0], mutlu: [.4, .1, 1, 0, 0, 1], sevinc: [.6, .8, 1, 0, 0, 1], saskin: [1, .28, .2, 1, 0, 0], ufle: [.8, .95, 0, .45, 0, 0], uykulu: [.35, .06, .4, 0, .5, 0], uyur: [.3, 0, .8, 0, 0, 0], esne: [.9, 1, .1, 0, 0, 0], sersem: [.85, .4, .3, 0, 0, 0] };

  const BEL = { goz: .55, kuyruk: 1.3, burun: 1.0, kulak: .7, gozluk: 1.4, yele: 1.1 };
  const yelp = (t, a, b) => yum(0, a, t) * (1 - yum(b, 1, t));

  let KG = null;
  function kaide() { if (!KG) { const L = []; [[5.9, .34, 5.9, '#d8d2e2', 'tas'], [5.3, .30, 5.3, R.altin, 'metal'], [5.6, .42, 5.6, '#efeaf2', 'tas']].reduce((y, [e, b, d, r, tur]) => { L.push({ g: SEKIL.kutu(e, b, d, .1), konum: [0, y + b / 2, 0], renk: r, tur }); return y + b; }, -1.06); KG = SEKIL.birlestir(L); } return SEKIL.ag(KG, { kalin: 3 }); }

  window.YELE = { REN: R, POZLAR: POZ, BAS0,
    olustur(o = {}) {
      const u = { uHey: { value: o.heykel ? 1 : 0 }, uBel: { value: V() }, uSis: { value: 0 }, uIsi: { value: 0 }, uHarf: { value: .5 }, uZa: { value: 0 } };
      const kk = KUKLA.kur({ ad: 'yele', parcalar, u, kontur: 4.2, isl: .22, nefes: 0, bas: 'float kis1(float x){ return clamp(x,0.,1.); }', desen: DESEN,
        yuz: { ust: 'bas', goz: [[.57, BAS0.y + .20, BAS0.z + 1.0], .45], acik: .16, egim: .16, iris: '#1fa58c', irisBoy: .74, ten: '#eeb45c', kasRenk: '#fff3d8', kasKalin: 1.55, kasEn: 1.05, kasYuk: .32, tur: 'yuvarlak', cukur: .66, gulus: .75, ag: [0, BAS0.y - .66, BAS0.z + 1.55], agEn: .50, agEgim: .02, yanak: [[.98, BAS0.y - .32, BAS0.z + .95], .34], yanakRenk: '#ff9a72' } });
      boyaEk(kk.ag.material); const p = kk.p, H = harfler(), grup = new THREE.Group(); grup.name = 'yele'; grup.add(kk.grup, H.p); if (o.olcek) grup.scale.setScalar(o.olcek);
      const kd = o.kaide ? kaide() : null; if (kd) grup.add(kd);
      const X = new Float32Array(N), v = new Float32Array(N), D = {}, ov = {}, nk0 = []; kuyEgri(KU0, KUC); for (let i = 0; i < NK; i++) nk0.push(bezT(V(), KU0, c1, c2, KUC, i / (NK - 1)));
      const uz = []; UZL.forEach(([e, om, di], j) => ['L', 'R'].forEach((s, i) => { const k = i ? -1 : 1, m = w => V(w.x * k, w.y, w.z), U = UZ[e]; uz.push({ on: !j, k, kan: 'ea'[j] + s, ad: e + s, O: m(U.o), D: m(U.d), E: m(U.e), pol: m(U.pol), t0: m(U.d).sub(m(U.o)).normalize(), t1: m(U.e).sub(m(U.d)).normalize(), L0: U.e.distanceTo(U.o), o: p[om + s], d: p[di + s], e: p[e + s] }); }));
      const govQ = new THREE.Quaternion(), gogQ = new THREE.Quaternion(), govP = V(), gogP = V(), basP = V(), son = V(), hz = V(), ivme = V(), bakN = V(); let bakVar = false, bw = 0, bp = 0, T = 0, heyH = o.heykel ? 1 : 0, heyS = 1.2, hizK = 1, donuk = false, sacH = 0, elle = null, halAd = '', ilk = true, dal = 0;
      const B = {}; for (const a in BEL) B[a] = { t: -1, s: 1 };
      const h = { grup, pozAd: 'dur', pozT: 0, vurdu: false, tas: heyH, yuruHiz: .9, kirp0: 0, belirtiRenk: 1, parca: { kukla: kk, kemik: p, harfler: H.p, kaide: kd },
        poz(ad, sure) { if (!POZ[ad] && !POZ[ad + '_hazir']) ad = 'dur'; h.zincir = POZ[ad] ? null : ad; const a = h.zincir ? ad + '_hazir' : ad; h.pozAd = a; h.pozT = 0; h.vurdu = /_vur$/.test(a); h.kirp0 = POZ[a].kirp || 0; hizK = sure ? kis(.75 / sure, .3, 4) : POZ[a].hiz || 1; h.hal(POZ[a].hal || 'dur'); return h; },
        hal(ad) { if (ad === halAd) return h; halAd = ad; const f = HAL[ad] || HAL.dur, y = kk.yuz; y.kas(f[0]).agiz(f[1]).gulus(f[2]).saskin(f[3]).kapak(f[4]).mutlu(f[5]).sersem(ad === 'sersem' ? 1 : 0); return h; },
        hedef(ad, k) { if (k) (ov[ad] || (ov[ad] = V())).set(k.x, k.y, k.z); else delete ov[ad]; donuk = false; return h; },
        goz(k) { elle = k == null || k >= 1 ? null : 1 - kis(k, 0, 1); return h; },
        bak(x, y, z) { bakVar = x !== undefined; if (bakVar) x.isVector3 ? bakN.copy(x) : bakN.set(x, y, z); return h; },
        sis(k) { u.uSis.value = H.u.uSis.value = kis(k, 0, 1); return h; }, isikla(k) { u.uIsi.value = H.u.uIsi.value = kis(k, 0, 1); return h; },
        heykel(b, sure) { heyH = b ? 1 : 0; heyS = Math.max(.05, sure ?? 1.2); donuk = false; if (b) { for (const a in ov) delete ov[a]; bakVar = false; elle = null; h.poz('heykel'); } else if (h.pozAd === 'heykel') h.poz('dur'); return h; },
        belirti(ad, sure) { const b = B[ad]; if (b) { b.t = 0; b.s = sure || BEL[ad]; donuk = false; } return h; },
        simdi() { hedefler(); for (let i = 0; i < N; i++) { X[i] = D[KA[i]]; v[i] = 0; } ilk = true; yerles(0); return h; },
        nokta(ad, c = V()) { grup.updateWorldMatrix(true, true); const s = { alin: ['bas', 0, 1.0, .95], burun: ['burun', 0, 0, .3], gozluk: ['gozluk', 0, 0, .1], gogus: ['gogus', 0, .4, 1.4], sirt: ['govde', 0, 1.6, .2], kuyruk: ['uc', 0, .6, 0], yele: ['bas', 0, 2.4, -.3], kanatL: ['kanatL', 1.6, 1.5, 0], kanatR: ['kanatR', -1.6, 1.5, 0] }[ad] || [p[ad] ? ad : 'bas', 0, 0, 0]; return p[s[0]].localToWorld(c.set(s[1], s[2], s[3])); },
        bosalt() { kk.bosalt(); H.p.material.dispose(); grup.removeFromParent(); },
        guncelle(dt) {
          dt = Math.min(dt, .1); const u0 = u.uHey.value; let bel = false; for (const a in B) { const b = B[a]; if (b.t >= 0) { bel = true; b.t += dt / b.s; if (b.t >= 1) b.t = -1; } }
          if (u0 !== heyH) { const k = dt / heyS; u.uHey.value = heyH > u0 ? Math.min(1, u0 + k) : Math.max(0, u0 - k); } h.tas = u.uHey.value; const tas = h.tas > .999 && heyH === 1; H.p.visible = !tas || u.uSis.value > .01;
          T += dt; u.uZa.value = H.u.uT.value = T % 1000; if (donuk && !bel) return; h.pozT += dt; dal += dt; const P = POZ[h.pozAd];
          if (h.zincir && h.pozT > .9) { const z = h.zincir; h.poz(z + '_vur'); h.zincir = null; } else if (P.son && h.pozT > P.sure) h.poz(P.son);
          hedefler(); let top = 0; const n = Math.max(1, Math.ceil(dt * 60)), d = dt / n; for (let i = 0; i < N; i++) { const w = FR[i] * hizK * 2 * PI, hd = D[KA[i]], so = Math.exp(-2 * SO[i] * w * d); for (let k = 0; k < n; k++) { v[i] = (v[i] + (hd - X[i]) * w * w * d) * so; X[i] += v[i] * d; } top += Math.abs(v[i]) + Math.abs(hd - X[i]); }
          if (tas && !bel && top < .02) { for (let i = 0; i < N; i++) { X[i] = D[KA[i]]; v[i] = 0; } donuk = true; }
          H.u.uSac.value += ((P.sac || 0) - H.u.uSac.value) * Math.min(1, dt * (P.sac ? 9 : 2)); H.u.uG.value = 1 - h.tas; u.uHarf.value = (.35 + .20 * sin(T * 1.8) + .5 * u.uIsi.value) * (1 - h.tas); yerles(dt); yuz(dt, tas);
        } };
      function hedefler() { for (let i = 0; i < N; i++) D[KA[i]] = 0; Object.assign(D, TEMEL); POZ[h.pozAd].f(D, h.pozT, T, h);
        if (ov.govde) { D.gx = ov.govde.x - GOV0.x; D.gy = ov.govde.y - GOV0.y; D.gz = ov.govde.z - GOV0.z; } if (ov.kuyruk) { D.kx = ov.kuyruk.x - KUC.x; D.ky = ov.kuyruk.y - KUC.y; D.kz = ov.kuyruk.z - KUC.z; }
        for (const z of uz) { const w = ov[z.ad]; if (w) { D[z.kan + 'x'] = w.x - z.E.x; D[z.kan + 'y'] = w.y - z.E.y; D[z.kan + 'z'] = w.z - z.E.z; } } }
      const K = a => X[KI[a]], be = a => { const b = B[a]; return b.t < 0 ? 0 : b.t; };
      function yerles(dt) {
        const can = 1 - h.tas, ne = K('nef') * can, nf = sin(T * 1.75) * .022 * ne;
        govP.set(GOV0.x + K('gx'), GOV0.y + K('gy'), GOV0.z + K('gz')); govQ.setFromEuler(e1.set(K('gp'), K('gw'), K('gr'), 'YXZ')); p.govde.position.copy(govP); p.govde.quaternion.copy(govQ);
        q1.setFromEuler(e1.set(K('cp') - nf * .6, K('cw'), 0, 'YXZ')); p.gogus.quaternion.copy(q1); p.gogus.scale.set(1 + nf, 1 + nf * .8, 1 + nf * 1.4); gogP.copy(GOG0).sub(GOV0).applyQuaternion(govQ).add(govP); gogQ.copy(govQ).multiply(q1);
        /* baş */
        basP.copy(BAS0).sub(GOG0).applyQuaternion(gogQ).add(gogP); basP.x += K('bx'); basP.y += K('by') + nf * 2.2; basP.z += K('bz'); if (ov.bas) { const k = 1 - Math.exp(-dt * 7); h._bk = h._bk || basP.clone(); h._bk.lerp(ov.bas, k); basP.copy(h._bk); } else if (h._bk) { h._bk.lerp(basP, 1 - Math.exp(-dt * 7)); if (h._bk.distanceToSquared(basP) < .001) h._bk = null; else basP.copy(h._bk); }
        let hw = 0, hp = 0; if (bakVar) { grup.updateWorldMatrix(true, false); a1.copy(bakN); grup.worldToLocal(a1).sub(basP); hw = kis(Math.atan2(a1.x, a1.z), -.95, .95); hp = kis(-Math.atan2(a1.y, Math.hypot(a1.x, a1.z)) , -.7, .5) * .35; } const yk = 1 - Math.exp(-dt * 5); bw += (hw * .75 - bw) * yk; bp += (hp - bp) * yk;
        if (!h.tas || dt) { const ex = kis(hw - bw, -1, 1); kk.yuz.bak(bakVar ? ex * 1.6 : POZ[h.pozAd] === POZ.muzip ? 0 : .35 * sin(T * .6), bakVar ? -hp * .8 : 0); }
        if (!ov.bas) basP.y = Math.max(basP.y, 2.75); const alcak = kis((4.7 - basP.y) * .62, 0, 1.15); p.bas.position.copy(basP); p.bas.quaternion.setFromEuler(e1.set(K('bp') + bp + nf, K('bw') + bw, K('br'), 'YXZ'));
        /* başın ivmesi: yele, kulak ve gözlük arkadan gelir (yalnız iç hareket; grup taşınınca bozulmaz) */
        if (ilk) { son.copy(basP); hz.set(0, 0, 0); ivme.set(0, 0, 0); ilk = false; } if (dt > 0) { a1.copy(basP).sub(son).divideScalar(dt); son.copy(basP); a1.clampLength(0, 14); hz.lerp(a1, 1 - Math.exp(-dt * 12)); ivme.lerp(hz, 1 - Math.exp(-dt * 5)); }
        p.boyun.position.copy(a1.set(0, 4.0, .2).sub(GOG0).applyQuaternion(gogQ).add(gogP)).lerp(a2.set(0, -.75, -.45).applyQuaternion(p.bas.quaternion).add(basP), .55); p.boyun.quaternion.copy(gogQ).slerp(p.bas.quaternion, .5);
        const yel = K('yel'), by = be('yele'), hv = 1 - h.tas;
        for (let i = 0; i < YEL.length; i++) { const y = YEL[i], b = p['y' + i]; let a = -yel * .55 + (sin(T * 1.7 - y.a * 2 + y.k * .8) * .055 + sin(T * 2.9 + i * 1.9) * .025) * hv + kis((ivme.x * y.d.x + ivme.y * y.d.y) * .05 + ivme.z * .035, -.45, .45); if (y.d.y < 0) a += alcak * Math.min(1, -y.d.y * 1.5); if (by && i === 26) a += .9 * sin(by * PI * 3) * (1 - by); b.quaternion.setFromAxisAngle(y.x, a); const s = 1 + yel * .16; b.scale.set(1, s, s); }
        const kb = be('kulak'), kf = kb ? sin(kb * PI * 4) * (1 - kb) * .5 : 0, kl = K('kul') - kis(ivme.y * .06, -.4, .4); p.kulakL.rotation.set(-kl * .3, 0, kl * .45 + kf); p.kulakR.rotation.set(-kl * .3, 0, -kl * .45);
        const bb = be('burun'), bz = bb ? sin(bb * PI * 6) * yelp(bb, .15, .7) : 0; p.burun.position.copy(p.burun.userData.ilk); p.burun.position.x += bz * .10; p.burun.position.y += Math.abs(bz) * .09; p.burun.scale.setScalar(1 + Math.abs(bz) * .28);
        const gb = be('gozluk'), gl = K('gzl') + (gb ? .55 * yum(0, .35, gb) * (1 - yum(.62, .74, gb)) : 0); p.gozluk.position.copy(p.gozluk.userData.ilk); p.gozluk.position.y -= gl * .55 + kis(ivme.y * .012, -.1, .1); p.gozluk.position.z += gl * .16; p.gozluk.rotation.set(gl * .22, 0, K('gze') + (gb ? .10 * sin(gb * 20) * (1 - gb) : 0));
        /* uzuvlar */
        for (const z of uz) { const O0 = z.on ? GOG0 : GOV0, Pp = z.on ? gogP : govP, Qp = z.on ? gogQ : govQ, om = a1.copy(z.O).sub(O0).applyQuaternion(Qp).add(Pp), el = a2.set(z.E.x + K(z.kan + 'x'), z.E.y + K(z.kan + 'y'), z.E.z + K(z.kan + 'z')); if (el.y < .42 && !ov[z.ad]) el.y = .42;
          const L = om.distanceTo(el), sp = kis(1 + (z.L0 - L) * .55, .15, 2.4); const dv = a3.copy(om).lerp(el, .5).addScaledVector(z.pol, sp); z.o.position.copy(om); z.d.position.copy(dv); z.o.quaternion.setFromUnitVectors(z.t0, t1.copy(dv).sub(om).normalize()); z.d.quaternion.setFromUnitVectors(z.t1, t1.copy(el).sub(dv).normalize()); z.e.position.copy(el); const kal = kis((el.y - .5) * .28, 0, .9); z.e.rotation.set(-kal * (z.on ? 1 : -.8), 0, 0); }
        /* kanatlar */
        const kn = kis(K('kan'), -.1, 1.1), ka = K('kal') + kis(-ivme.y * .04, -.3, .3), on = K('one'); for (let i = 0; i < 2; i++) { const k = i ? -1 : 1, s = i ? 'R' : 'L'; p['kanat' + s].scale.setScalar(1 + .38 * kis(ka, 0, 1.2)); p['kanat' + s].rotation.set(-.42 + on * .35, k * (.75 - kn * .62 - on * .85), k * (-.55 + kn * .22 + ka * (ka > 0 ? .06 : .55)), 'YXZ'); for (let j = 0; j < 6; j++) { const f = 1.30 - KAN[j][0]; p['k' + s + j].rotation.set(sin(T * 2.1 - j * .7) * .035 * hv, 0, k * f * (1 - kn) * .86); } }
        /* kuyruk */
        const tb = be('kuyruk'), ts = tb ? sin(tb * PI * 5) * yelp(tb, .12, .55) : 0; a1.copy(KU0).sub(GOV0).applyQuaternion(govQ).add(govP); a2.set(KUC.x + K('kx') + ts * .5, Math.max(.7, KUC.y + K('ky')), KUC.z + K('kz')); if (a2.x > -1 && dt >= 0) kuyEgri(a1, a2);
        for (let i = 0; i < NK; i++) { const b = p['ku' + i], t = i / (NK - 1); bez(b.position, a1, c1, c2, a2, t); bezT(t1, a1, c1, c2, a2, t); b.quaternion.setFromUnitVectors(nk0[i], t1); } p.uc.position.copy(p['ku' + (NK - 1)].position); p.uc.quaternion.copy(p['ku' + (NK - 1)].quaternion).multiply(q2.setFromAxisAngle(a3.set(0, 0, 1), ts * .75 + sin(T * 1.9) * .10 * hv));
        H.u.uB.value.copy(basP);
      }
      function yuz(dt, tas) {
        const g = be('goz'), gk = g ? yelp(g, .28, .5) : 0, r = h.belirtiRenk; u.uBel.value.set(g ? r * yelp(g, .2, .7) : 0, be('kuyruk') ? r * yelp(be('kuyruk'), .12, .75) : 0, be('burun') ? r * yelp(be('burun'), .12, .75) : 0);
        const ks = Math.max(h.kirp0, elle || 0, gk); if (tas || heyH) { if (!kk.yuz._don) { kk.yuz.don(true); kk.yuz._don = 1; } const U = kk.u, a = Math.min(1, dt * 8); U.uKirp.value = tas ? gk : U.uKirp.value * (1 - a); U.uKas.value += (.22 - U.uKas.value) * a; U.uGul.value += (.75 - U.uGul.value) * a; ['uAgz', 'uSas', 'uKap'].forEach(s => { U[s].value *= 1 - a; }); U.uBak.value.multiplyScalar(1 - a); U.uMut.value = U.uSer.value = 0; }
        else { if (kk.yuz._don) { kk.yuz.don(false); kk.yuz._don = 0; } kk.yuz.kirp(ks); }
      }
      h.poz(o.heykel ? 'heykel' : o.poz || 'dur'); if (o.heykel) { kk.yuz.don(true); kk.yuz._don = 1; const U = kk.u; U.uKas.value = .22; U.uGul.value = .75; H.p.visible = false; } h.simdi(); return h;
    } };
})();
