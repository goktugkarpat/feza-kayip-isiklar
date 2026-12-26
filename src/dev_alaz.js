/* Kızıl ejderha ALAZ (Ejderha Vadisi): yalnız BEDEN ve HAREKET (window.ALAZ). Savaşı dev_alaz_2.js'te. Sahibi: k_alaz.
   ALAZ.olustur() → h. Bakışı +z (Feza'ya, ekranın altına). Kanat açıklığı ~16 u, boyu ~7,5 u. Yer = y 0.
   h.grup                    sahneye koy, taşı, döndür
   h.guncelle(dt, t?)        her kare (oyunda yüzü KUKLA sistemi canlandırır; başka bir şey çağırma)
   h.poz(ad, sure?)          poza yayla geçer; sure: varış sn (yoksa pozun kendi hızı). h.pozAdi, h.pozT (pozun kaçıncı saniyesi). Yeni poz hedef() ayarlarını siler
   h.hedef(ad, {x,y,z}|null) bas | elL | elR | ayL | ayR | kuyruk : grup yerelinde hedef (yayla gider); null: poza geri. L = ejderhanın solu = +x = ekranın sağı
   h.hedefDunya(ad, v)       aynısı, dünya konumuyla
   h.goz(k|null)             kapak: 0 kapalı … 1 açık; null: poz karar verir
   h.bak(x,y,z) / h.bak(null) dünya noktasına baş ve göz çevirir
   h.sis(k) h.isikla(k)      0..1, yumuşak geçer. Sis kendiliğinden kapalı başlar
   h.vuruldu(guc=1, yon=0)   kısa sarsılma (yon: -1..1 yandan)
   h.nokta(ad, hedefVec?)    dünya konumu: agiz (ışık topu çıkışı) bas alin gogus boyun sirt (Feza'nın oturduğu yer) kuyruk (karşılayan yelpaze) elL elR kanatL kanatR rampa (sırta çıkarken basılan ilk yer: sol ön pati)
   h.parca                   {bas, govde, sirt, kuyruk, agiz, alin}: THREE.Object3D. h.parca.sirt.add(feza.grup) → uçuşta birlikte yatar, kalkar (ölçek 1, yüzü +z)
   h.kk                      KUKLA (yüz: h.kk.yuz)
   POZLAR  uyku · uyanis (esner, kanat gerer 2,6 sn) · dinle (dinlenme; şaşkın, başı yana eğik) · gurur (dik, soylu duruş)
     ışık topu : saldiri1h (göğsü şişer, boğazı parlar ~.9 sn) → saldiri1 (üfler; top 0,12. sn'de nokta('agiz')'dan çıksın, .7 sn)
     kanat     : saldiri2h (iki kanat yukarı gerilir) → saldiri2 (öne çırpar; rüzgâr 0,15. sn)
     kuyruk    : saldiri3h (kuyruk yana toplanır) → saldiri3 (önden soldan sağa süpürür, .6 sn)
     geri vuruş: karsila (kuyruk yelpazesi önde raket gibi bekler; hedef('kuyruk') ile topa götür) → karsilaVur (topu geri çeler; değme 0,14. sn)
     sersem (baş önde, alçakta: vurulacak zayıf an) · hatirla (doğrulur, kanatlar tam açık; isikla(1) ile) · egil (Feza'ya saygı) · sirt (yere yatar, "Bin sırtıma!", kanadı rampa) · sevin
     havada    : kalkis (çömelip sıçrar 1,2 sn, sonra ucus gibi) · ucus (kanat çırpar) · suzul (kanatlar gergin, yavaş yatışlar) · inis. Uçuş yüksekliği h.ucusY (4,2) · h.yatis -1..1 (dönüşe yatma) · h.burun -1..1 (yukarı/aşağı) */
/* Altı devin ortağı (tek bölümlük pakette tek dev yüklenir, bu yüzden her dev dosyasının başında aynısı durur; ilk yüklenen geçerli).
   adim(d): takılana gizli yardım. 40 sn ilerleme yoksa (ya da dövüş çok uzadıysa) dev kendi hatasıyla açılır: tanim.kendi(d); o sırada ilk isabet büyük pay götürür. Vurmayana işlemez, iyi oynayanda hiç açılmaz.
      seyrek(kökler): Feza bu parçaların arkasında kalınca önündeki yer noktalı seyrelir (SEKIL.feza) · el(d): düğmelerde en çok bir gösteren el; zayıf anda kılıç, öteki zamanda iksir */
(function () {   // kendi kapanışı: başka koruyucu önce yüklenmiş olsa da ALAZ kurulur
  'use strict';
  const V = (x, y, z) => new THREE.Vector3(x || 0, y || 0, z || 0), PI = Math.PI, kis = MV.kis, sin = Math.sin, cos = Math.cos, yum = (a, b, x) => { x = kis((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
  const R = { al: '#d92a3a', koyu: '#98143f', acik: '#f4573f', karin: '#ffe2a0', karin2: '#f9b75a', altin: '#ffcf4a', altin2: '#d97a1c', altin3: '#fff0ae', yele: '#ff8a34' };
  const NB = 7, NK = 9, PAR = 4;
  const GOG = V(0, 3.35, .85), KAL = V(0, 2.75, -2.1), BK = V(0, 4.05, 1.35), BAS0 = V(0, 6.55, 3.35), KK = V(0, 2.6, -3.15), KUY0 = V(5.0, 2.1, .3), KYON = V(-.15, .95, .28).normalize();
  const OM = V(1.15, 3.0, 1.35), EL = V(1.7, .34, 2.5), KA = V(1.15, 2.5, -2.0), AY = V(2.05, .32, -1.35), SIRT = V(0, 4.62, -.55);
  const a1 = V(), a2 = V(), a3 = V(), a4 = V(), a5 = V(), t1 = V(), t2 = V(), q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), e1 = new THREE.Euler(), X = V(1, 0, 0), YU = V(0, 1, 0), M1 = new THREE.Matrix4();
  const C = {}; const renk = r => C[r] || (C[r] = new THREE.Color(r));
  /* ---------- eğriler ---------- */
  const c0 = V(), c1 = V(), c2 = V(), c3 = V();
  function bez(o, t) { const u = 1 - t; return o.set(0, 0, 0).addScaledVector(c0, u * u * u).addScaledVector(c1, 3 * u * u * t).addScaledVector(c2, 3 * u * t * t).addScaledVector(c3, t * t * t); }
  function bezT(o, t) { const u = 1 - t; return o.set(0, 0, 0).addScaledVector(c0, -3 * u * u).addScaledVector(c1, 3 * u * u - 6 * u * t).addScaledVector(c2, 6 * u * t - 3 * t * t).addScaledVector(c3, 3 * t * t).normalize(); }
  function boyunEgri(kok, bas, qb) { const L = kok.distanceTo(bas); c0.copy(kok); c3.set(0, -.12, -.55).applyQuaternion(qb).add(bas); const dk = kis((bas.y - kok.y) / 2.5, .06, 1); c1.set(0, .50 * L * dk, (.30 + .12 * (1 - dk)) * L).add(kok); c2.set(0, -.10, -1).applyQuaternion(qb).multiplyScalar(.46 * L).add(c3); }
  function kuyrukEgri(kok, uc, yon) { const L = kok.distanceTo(uc), s = uc.x < 0 ? -1 : 1; c0.copy(kok); c3.copy(uc); c1.set(s * .10 * L, -.20 * L, -.62 * L).add(kok); c2.copy(uc).addScaledVector(yon, -.34 * L); c2.x += s * .16 * L; c2.z -= .22 * L; c2.y = Math.max(.35, c2.y); c1.y = Math.max(.4, c1.y); }
  const NN = n => MV.pc ? n : Math.round(n * .8);
  /* eğri boyunca kemikli boru; r(t), boya(t, sirt -1..1, c) */
  function hortum(n, kes, r, ad, kn, sirtYon, boya) {
    const L = c3.distanceTo(c0), P0 = [], g = SEKIL.supur(n, kes, t => { const v = bez(V(), t); P0.push(t); return v; }, r, r, { x: X }), m = g.attributes.position.count, col = new Float32Array(m * 3), SI = new Uint8Array(m * 4), SW = new Float32Array(m * 4), c = new THREE.Color(); void L;
    for (let i = 0; i < m; i++) { const ha = i < (n + 1) * (kes + 1), t = ha ? Math.floor(i / (kes + 1)) / n : i === m - 1 ? 1 : 0, j = ha ? i % (kes + 1) : 0, s = sin(j / kes * 2 * PI) * sirtYon; boya(t, s, c); col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; const f = t * (kn - 1), k = Math.min(kn - 2, Math.floor(f)), w = f - k; SI[i * 4] = k; SI[i * 4 + 1] = k + 1; SW[i * 4] = 1 - w; SW[i * 4 + 1] = w; }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setAttribute('skinIndex', new THREE.BufferAttribute(SI, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(SW, 4)); g.userData.kemik = Array.from({ length: kn }, (_, i) => ad + i); return g;
  }
  /* yüzeye oturan parça: y ekseni yon'a, z ekseni -dikme'ye (yaprak ucu gövdeye kıvrılır) */
  function otur(k, yon, dik, s) { const y = yon.clone().normalize(), z = dik.clone().negate(); z.addScaledVector(y, -z.dot(y)).normalize(); const x = y.clone().cross(z); return new THREE.Matrix4().makeBasis(x, y, z).scale(V(s, s, s)).setPosition(k); }

  /* ---------- kanat düzlemi: a dışa (x), w yukarı-geri ---------- */
  const UW = V(0, .75, -.66).normalize(), NW = X.clone().cross(UW).normalize(), OMZ = V(.85, 4.15, -.35), D = (a, w, n) => OMZ.clone().addScaledVector(X, a).addScaledVector(UW, w).addScaledVector(NW, n || 0);
  const DIR = D(1.35, 1.15, .1), BIL = D(2.35, 3.05, .15), UC = [D(6.9, 4.7), D(7.5, 2.05), D(6.15, -.05), D(3.75, -1.0)], DIP = V(.75, 3.5, -2.1), ACI = [16, -12, -42, -72].map(a => a * PI / 180);
  function parmak(i, t, o) { const u = UC[i], yay = sin(PI * t); return o.copy(BIL).lerp(u, t).addScaledVector(NW, .30 * yay).addScaledVector(UW, (.34 - i * .05) * yay); }
  const PO = UC.map((_, i) => parmak(i, .5, V())), PE = UC.map((u, i) => NW.clone().cross(u.clone().sub(PO[i])).normalize());
  function kolEgri(w, o) { return w < .42 ? o.copy(BIL).lerp(DIR, w / .42) : w < .74 ? o.copy(DIR).lerp(OMZ, (w - .42) / .32) : o.copy(OMZ).lerp(DIP, (w - .74) / .26); }
  let zarG = null; /* iki kanadın zarı: uv.x = parmak arası (0..4), uv.y = bilekten kenara */
  function zarGeo(no) {
    if (zarG) return zarG; const N1 = MV.pc ? 10 : 7, N2 = MV.pc ? 12 : 9, P = [], U = [], I = [], SI = [], SW = [], v = V(), w0 = V();
    [['L', 1], ['R', -1]].forEach(([s, k]) => { for (let q = 0; q < PAR; q++) { const b = P.length / 3; for (let i = 0; i <= N1; i++) for (let j = 0; j <= N2; j++) {
      const u = i / N1, w = .01 + j / N2 * .99, cuk = q === 3 ? .16 : .20, m = 1 - cuk * 4 * u * (1 - u) * w * w; parmak(q, w * m, v); if (q < 3) parmak(q + 1, w * m, w0); else kolEgri(w, w0); v.lerp(w0, u).addScaledVector(NW, -.34 * sin(PI * u) * w * (1 - .4 * w));
      P.push(v.x * k, v.y, v.z); U.push(q + u, w); const e = yum(.25, .75, w * m), A = {}, ek = (a, x) => { if (x > .001) A[no[a]] = (A[no[a]] || 0) + x; }; ek('p' + q + s, (1 - u) * (1 - e)); ek('q' + q + s, (1 - u) * e);
      if (q < 3) { ek('p' + (q + 1) + s, u * (1 - e)); ek('q' + (q + 1) + s, u * e); } else { const g = yum(.74, 1, w), o = 1 - yum(.32, .52, w); ek('onkol' + s, u * o); ek('kanat' + s, u * (1 - o) * (1 - g)); ek('govde', u * (1 - o) * g); }
      const L = Object.entries(A).sort((a, b) => b[1] - a[1]).slice(0, 4), T = L.reduce((a, b) => a + b[1], 0); for (let z = 0; z < 4; z++) { SI.push(L[z] ? +L[z][0] : 0); SW.push(L[z] ? L[z][1] / T : 0); } }
      for (let i = 0; i < N1; i++) for (let j = 0; j < N2; j++) { const a = b + i * (N2 + 1) + j, c = a + N2 + 1; k > 0 ? I.push(a, a + 1, c, c, a + 1, c + 1) : I.push(a, c, a + 1, c, c + 1, a + 1); } } });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(SI, 4)); g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(SW, 4)); g.setIndex(I); g.computeVertexNormals(); return zarG = g;
  }

  /* ---------- beden parçaları ---------- */
  function parcalar() {
    const P = [], B = {}, ek = (ad, ust, mil, x) => { const p = Object.assign({ ad, mil: Array.isArray(mil) ? mil : mil.toArray(), g: [] }, x || {}); if (ust) p.ust = ust; P.push(p); B[ad] = p; return p; }, H = (x, y, z) => [BAS0.x + x, BAS0.y + y, BAS0.z + z];
    const pul = (en, boy, kiv) => SEKIL.yaprak(en, boy, kiv, { seg: 5, kes: MV.pc ? 8 : 6, kalin: .20, uc: .62 }), PR = [R.altin2, R.altin, R.altin3];
    ek('kok', null, [0, 0, 0]); ek('govde', 'kok', GOG); ek('kalca', 'kok', KAL);
    /* gövde: derin göğüs, ince bel, güçlü but */
    B.govde.g.push({ g: SEKIL.hamur([
      { top: [0, 3.35, .85], r: [1.36, 1.42, 1.32], renk: R.al, kemik: 'govde' }, { top: [0, 3.95, 1.05], r: [.98, .95, .95], renk: R.al, kemik: 'govde' }, { top: [.92, 3.35, 1.05], r: [.66, .95, .82], renk: R.acik, kemik: 'govde', cift: true, tekKemik: true },
      { top: [0, 3.0, -.75], r: [1.12, 1.12, 1.25], renk: R.al, kemik: 'govde' }, { top: [0, 2.75, -2.1], r: [1.22, 1.14, 1.2], renk: R.al, kemik: 'kalca' }, { top: [.98, 2.45, -2.05], r: [.66, 1.0, 1.0], renk: R.acik, kemik: 'kalca', cift: true, tekKemik: true },
      { boya: true, top: [0, 4.9, -1.2], r: [1.0, 1.2, 3.4], renk: R.koyu, sert: .05 }], { k: .55, n: NN(40), gecis: .7 }), tur: 'pul' });
    /* göğüs ve karın: üst üste binen ışıklı kalkanlar */
    const kalkan = (k, yon, dik, en, boy, ad) => { const m = otur(k, yon, dik, 1); B[ad].g.push({ g: SEKIL.top(1, { seg: MV.pc ? 14 : 11 }), M: m.multiply(new THREE.Matrix4().makeScale(en, boy, .20)), renk: (x, y, z, a, b, c, r) => r.copy(renk(R.karin2)).lerp(renk(R.karin), yum(-.9, .5, y)), tur: 'parlak', cizgi: .55 }); };
    for (let i = 0; i < 6; i++) { const a = -.15 - i * .33, n = V(0, sin(a), cos(a)); kalkan(V(0, 3.45 + sin(a) * 1.42, .92 + cos(a) * 1.30), V(0, cos(a), -sin(a)), n, .96 - Math.abs(i - 1.5) * .07, .42, 'govde'); }
    /* boyun */
    q1.identity(); boyunEgri(BK, BAS0, q1); const nb = [], tb = []; for (let i = 0; i < NB; i++) { nb.push(bez(V(), i / (NB - 1))); tb.push(bezT(V(), i / (NB - 1))); ek('boyun' + i, 'kok', nb[i]); }
    const rb = t => .98 - .50 * yum(0, .75, t) + .06 * yum(.8, 1, t);
    B.boyun0.g.push({ g: hortum(MV.pc ? 26 : 18, MV.pc ? 16 : 12, rb, 'boyun', NB, 1, (t, s, c) => c.copy(renk(R.al)).lerp(renk(R.koyu), yum(.35, .95, s) * .75).lerp(renk(R.acik), yum(.1, -.6, s) * .6)), tur: 'pul' });
    for (let i = 0; i < 11; i++) { const t = .03 + i * .078, k = bez(V(), t), T = bezT(V(), t), n = V(0, -T.z, T.y); if (n.z < 0) n.negate(); k.addScaledVector(n, rb(t) * .93); kalkan(k, T, n, rb(t) * .74, .30, 'boyun' + Math.round(t * (NB - 1))); }
    /* ense yelesi: alev gibi yumuşak yelken pullar */
    const alev = (k, yon, dik, b, en, ad) => B[ad].g.push({ g: SEKIL.koni(en, 1, { egri: .9, yassi: .34, karin: .55, uc: .16, seg: 6, kes: 7 }), M: otur(k, yon, dik, b), renk: [R.altin2, R.yele, R.altin, R.altin3], tur: 'parlak', cizgi: .7 });
    for (let i = 0; i < 9; i++) { const t = .10 + i * .098, k = bez(V(), t), T = bezT(V(), t), n = V(0, T.z, -T.y); if (n.z > 0) n.negate(); k.addScaledVector(n, rb(t) * .86); alev(k, n.clone().multiplyScalar(.75).addScaledVector(T, -.55), T, .62 + .38 * sin(PI * t), .24, 'boyun' + Math.round(t * (NB - 1))); }
    /* boyun dibinde kraliyet yakası: iki kat altın pul */
    for (let kat = 0; kat < 6; kat++) { const t = .46 - kat * .088, k = bez(V(), t), T = bezT(V(), t), x = X.clone(), z = x.clone().cross(T).normalize(), n = 8 + (kat % 2), by = .52 + kat * .075, ac = .85 + kat * .10; for (let i = 0; i < n; i++) { const a = PI * .5 + (i + .5 - n / 2) / n * PI * ac * 1.12, d = x.clone().multiplyScalar(cos(a)).addScaledVector(z, -sin(a) * (z.z < 0 ? -1 : 1)); const q = k.clone().addScaledVector(d, rb(t) * .97); B['boyun' + Math.round(t * (NB - 1))].g.push({ g: pul(by, by + .12, .30), M: otur(q, T.clone().negate().addScaledVector(d, .38 + kat * .13), d, 1), renk: [[R.koyu, R.acik, R.yele], [R.koyu, R.acik, R.altin], [R.acik, R.yele, R.altin], [R.altin2, R.altin, R.altin3], PR, PR][kat], tur: 'metal', cizgi: .6 }); } }
    /* omuz ve but zırhı: arkaya yatan altın pul sıraları */
    const ortu = (m, r, ad, L) => L.forEach(([fi, th, s]) => [1, -1].forEach(k => { const n = V(cos(fi) * cos(th) * k, sin(fi), cos(fi) * sin(th)), q = V(m[0] * k + n.x * r[0], m[1] + n.y * r[1], m[2] + n.z * r[2]), y = V(n.x * .2, -.45, -1); y.addScaledVector(n, -y.dot(n) + .22); B[ad].g.push({ g: pul(.58 * s, .64 * s, .45), M: otur(q, y, n, 1), renk: PR, tur: 'metal', cizgi: .55 }); }));
    const dizi = (r0, n0, s) => { const L = []; for (let i = 0; i < r0; i++) for (let j = 0; j < n0; j++) L.push([1.02 - j * .36 + (i % 2) * .16, .62 - i * .42, s * (1 - i * .07)]); return L; };
    ortu([.92, 3.35, 1.05], [.68, .97, .84], 'govde', dizi(3, 3, 1)); ortu([.98, 2.5, -2.05], [.68, .98, 1.0], 'kalca', dizi(3, 3, .95));
    /* sırt dikenleri (Feza'nın yeri boş) ve eyer çukuru */
    [[4.20, -1.75, .60], [3.98, -2.35, .66], [3.62, -2.95, .62]].forEach(([y, z, b]) => alev(V(0, y - .22, z), V(0, .8, -.6), V(0, .6, .8), b, .25, z < -1.7 ? 'kalca' : 'govde'));
    B.govde.g.push({ g: SEKIL.top(1, { seg: 14 }), konum: [0, 4.14, -.58], olcek: [.62, .24, .66], renk: [R.altin2, '#ffb84a', R.altin], tur: 'kumas', cizgi: .7 });
    [0, 1, 2, 3, 4].forEach(i => { const a = -PI * .5 + (i - 2) * .55; B.govde.g.push({ g: pul(.44, .46, .5), M: otur(V(cos(a) * .52, 4.16, -.60 + sin(a) * .56), V(cos(a), -.25, sin(a)), YU, 1), renk: PR, tur: 'metal', cizgi: .5 }); });
    /* ---------- baş ---------- */
    ek('bas', 'kok', BAS0);
    B.bas.g.push({ g: SEKIL.hamur([
      { top: H(0, .10, -.10), r: [.90, .76, .92], renk: R.al }, { top: H(.50, .42, .42), r: [.48, .40, .48], renk: R.al, cift: true }, { top: H(.58, -.18, .35), r: [.44, .38, .60], renk: R.acik, cift: true },
      { kap: [H(0, -.06, .75), H(0, -.10, 1.72)], r0: .60, r1: .38, renk: R.acik }, { top: H(0, -.05, 1.86), r: [.42, .30, .36], renk: R.acik }, { top: H(.25, .14, 1.80), r: [.15, .13, .24], renk: R.acik, cift: true }, { kap: [H(0, .42, .5), H(0, .20, 1.6)], r0: .20, r1: .12, renk: R.altin },
      { boya: true, top: H(.31, .20, 1.99), r: [.055, .10, .085], don: [0, 0, -.7], renk: '#7e1638', sert: .95, cift: true },
      { boya: true, top: H(0, .95, -.7), r: [.62, .7, 1.1], renk: R.koyu, sert: .1 }], { k: .30, n: NN(46), golge: .8 }), tur: 'pul' });
    B.bas.g.push({ g: SEKIL.top(1, { seg: 12 }), konum: H(0, -.34, 1.0), olcek: [.40, .12, .72], renk: '#7a1840', tur: 'duz', cizgi: 0 });
    /* boynuzlar: iki çift, geriye süzülen, ucu yuvarlak */
    B.bas.g.push({ g: SEKIL.boru([H(.44, .56, -.26), H(.74, 1.16, -.58), H(1.12, 1.62, -1.12), H(1.42, 1.98, -1.80), H(1.50, 2.44, -2.42)], .26, .10, { seg: 16, kes: 9, uc: .05 }), renk: (x, y, z, a, b, c, r) => { const t = kis((BAS0.z - .2 - z) / 2.2, 0, 1), s = sin(t * 46) * .5 + .5; r.copy(renk(R.altin2)).lerp(renk(R.altin), yum(0, .5, t)).lerp(renk(R.altin3), yum(.5, 1, t)); r.multiplyScalar(1 - .30 * s * (1 - t)); }, tur: 'parlak', cift: true });
    B.bas.g.push({ g: SEKIL.boru([H(.74, .28, -.38), H(1.08, .44, -.82), H(1.42, .44, -1.26), H(1.66, .62, -1.58)], .16, .075, { seg: 10, kes: 7, uc: .08 }), renk: (x, y, z, a, b, c, r) => r.copy(renk(R.altin2)).lerp(renk(R.altin3), kis((BAS0.z - .3 - z) / 1.4, 0, 1)), tur: 'parlak', cift: true });
    /* taç: alın taşı ve taç pulları */
    B.bas.g.push({ g: SEKIL.top(.21, { seg: 12, z: .7, y: 1.35 }), konum: H(0, .72, .62), donme: [-.75, 0, 0], renk: ['#ff6a14', '#ffb02a', '#ffe27a'], tur: 'parlak', cizgi: 1 });
    [[0, .86, .30, .50, 0], [.24, .80, .36, .44, .32], [-.24, .80, .36, .44, -.32], [0, .90, -.10, .56, 0], [.30, .82, -.02, .50, .30], [-.30, .82, -.02, .50, -.30]].forEach(([x, y, z, b, d]) => B.bas.g.push({ g: pul(.40, b, .3), M: otur(V(...H(x, y - .06, z)), V(d, .42, -1), V(d * .6, 1, .1), 1), renk: PR, tur: 'metal', cizgi: .55 }));
    /* kirpikler */
    [0, 1].forEach(i => B.bas.g.push({ g: SEKIL.boru([H(.90 + i * .02, .60 - i * .15, .78), H(1.07 + i * .05, .70 - i * .13, .76), H(1.18 + i * .07, .86 - i * .12, .68)], .045, .014, { seg: 5, kes: 5 }), renk: '#4a1038', tur: 'boya', cizgi: 0, cift: true }));
    /* çene, dil, sakal */
    ek('cene', 'bas', H(0, -.26, .25)); B.cene.g.push({ g: SEKIL.hamur([{ kap: [H(0, -.40, .45), H(0, -.40, 1.60)], r0: .36, r1: .27, renk: R.karin }, { top: H(0, -.38, 1.68), r: [.37, .19, .30], renk: R.karin }, { boya: true, top: H(0, -.12, 1.05), r: [.30, .12, .80], renk: '#8c1c48', sert: .9 }], { k: .32, n: NN(26), golge: .4 }), tur: 'boya' },
      { g: SEKIL.top(1, { seg: 12 }), konum: H(0, -.17, 1.20), olcek: [.27, .09, .55], renk: ['#ff6f8c', '#ff9fae'], tur: 'parlak', cizgi: .4 });
    [].forEach(([x, b, d]) => B.cene.g.push({ g: SEKIL.koni(.13, b, { egri: .7, karin: .3, uc: .2, seg: 5, kes: 6 }), M: otur(V(...H(x, -.62, 1.52 - Math.abs(x))), V(d, -1, .28), V(0, 0, -1), 1), renk: [R.altin2, R.altin, R.altin3], tur: 'parlak', cizgi: .6 }));
    /* bıyıklar: uzun, altın, yayla salınır */
    [['L', 1], ['R', -1]].forEach(([s, k]) => { ek('biyik' + s, 'bas', H(.44 * k, .06, 1.50), { yay: { sert: 34, sonum: 4.2, uc: [1.5 * k, -.2, -.3], sallan: .16, hiz: 1.5 } }); const L = [H(.40 * k, .04, 1.52), H(.80 * k, .30, 1.50), H(1.24 * k, .34, 1.16), H(1.66 * k, .10, .78), H(2.02 * k, .06, .34), H(2.30 * k, .30, .02)]; B['biyik' + s].g.push({ g: SEKIL.boru(L, .068, .022, { seg: 16, kes: 6 }), renk: (x, y, z, a, b, c, r) => r.copy(renk(R.altin2)).lerp(renk(R.altin3), kis(Math.abs(x) / 2 - .1, 0, 1)), tur: 'parlak', cizgi: .7 });
      /* yanak yelpazesi */
      ek('kulak' + s, 'bas', H(.80 * k, .02, -.22), { yay: { sert: 60, sonum: 6, uc: [.9 * k, .1, -.5], sallan: .06, hiz: 2.1 } }); [[.35, .95], [-.05, 1.05], [-.45, .85]].forEach(([y, b]) => B['kulak' + s].g.push({ g: SEKIL.koni(.21, b, { egri: .5, yassi: .3, karin: .6, uc: .16, seg: 6, kes: 7 }), M: otur(V(...H(.76 * k, .0 + y * .25, -.20)), V(.85 * k, y, -.75), V(.5 * k, .3, .8), 1), renk: [R.koyu, R.acik, R.yele, R.altin], tur: 'boya', cizgi: .7 })); });
    /* ---------- bacaklar ---------- */
    const bacak = (ad, kok, uc, diz, r, b) => { const E = (x, y, z) => [uc.x + x, uc.y + y, uc.z + z]; const g = SEKIL.hamur([{ top: kok.toArray(), r: r[0], renk: R.acik, kemik: ad + 'u', cift: true }, { kap: [kok.toArray(), diz.toArray()], r0: r[0] * .92, r1: r[1], renk: R.al, kemik: ad + 'u', cift: true }, { kap: [diz.toArray(), E(0, .16, -.12)], r0: r[1], r1: r[2], renk: R.al, kemik: ad + 'a', cift: true },
      { top: E(0, -.02, .10), r: [.46 * b, .28 * b, .46 * b], renk: R.acik, kemik: ad, cift: true }, ...[-1, 0, 1].map(i => ({ top: E(i * .30 * b, -.10, .48 * b - Math.abs(i) * .08), r: [.18 * b, .19 * b, .26 * b], renk: R.acik, kemik: ad, cift: true }))], { k: .20, n: NN(34) });
      ['L', 'R'].forEach((s, i) => { const k = i ? -1 : 1, m = v => [v.x * k, v.y, v.z]; ek(ad + 'u' + s, 'kok', m(kok)); ek(ad + 'a' + s, 'kok', m(diz)); ek(ad + s, 'kok', m(uc)); if (!i) B[ad + 'uL'].g.push({ g, tur: 'pul' }); [-1, 0, 1].forEach(j => B[ad + s].g.push({ g: SEKIL.koni(.095 * b, .26, { egri: .8, karin: .3, uc: .35, seg: 5, kes: 6 }), konum: [uc.x * k + j * .30 * b, uc.y - .06, uc.z + .66 * b - Math.abs(j) * .08], donme: [1.35, 0, 0], renk: [R.altin2, R.altin3], tur: 'parlak', cizgi: .6 }));
        for (let j = 0; j < 3; j++) { const q = V(...m(diz)).lerp(V(uc.x * k, uc.y + .16, uc.z - .12), .12 + j * .26), n = V(k * .35, .1, 1).normalize(); q.addScaledVector(n, r[1] * (.98 - j * .10)); B[ad + 'a' + s].g.push({ g: pul(.46 - j * .05, .50, .35), M: otur(q, V(0, -1, .12), n, 1), renk: PR, tur: 'metal', cizgi: .5 }); } }); };
    bacak('el', OM, EL, DIZ.el, [.62, .43, .30], 1); bacak('ay', KA, AY, DIZ.ay, [.72, .46, .30], 1.08);
    /* ---------- kuyruk ---------- */
    kuyrukEgri(KK, KUY0, KYON); const nk = [], tk = []; for (let i = 0; i < NK; i++) { nk.push(bez(V(), i / (NK - 1))); tk.push(bezT(V(), i / (NK - 1))); ek('ku' + i, 'kok', nk[i]); }
    const rk = t => .16 + .80 * Math.pow(1 - t, 1.35); B.ku0.g.push({ g: hortum(MV.pc ? 34 : 24, MV.pc ? 12 : 9, rk, 'ku', NK, -1, (t, s, c) => c.copy(renk(R.al)).lerp(renk(R.koyu), yum(.4, 1, s) * .6).lerp(renk(R.karin2), yum(-.45, -.75, s))), tur: 'pul' });
    for (let i = 0; i < 10; i++) { const t = .10 + i * .085, k = bez(V(), t), T = bezT(V(), t), n = YU.clone().addScaledVector(T, -T.y); if (n.lengthSq() < .1) n.set(0, 0, -1); n.normalize(); k.addScaledVector(n, rk(t) * .85); alev(k, n.clone().multiplyScalar(.7).addScaledVector(T, .7), T.clone().negate(), .62 - i * .035, .22, 'ku' + Math.round(t * (NK - 1))); }
    /* kuyruk ucu: güneş yelpazesi (topu geri çeler); yerelde yukarı = yon, yüzü öne */
    ek('raket', 'kok', KUY0); for (let kat = 0; kat < 2; kat++) for (let i = -3; i <= 3; i++) { if (kat && Math.abs(i) > 2) continue; const a = i * (kat ? .40 : .44), b = (kat ? 1.0 : 1.55) * (1 - Math.abs(i) * .07), y = V(-.10, .56, -.82).normalize(), f = V(0, 0, 1).addScaledVector(y, -y.z).normalize(), x = y.clone().cross(f), d = y.clone().multiplyScalar(cos(a)).addScaledVector(x, sin(a)); B.raket.g.push({ g: SEKIL.koni(kat ? .22 : .27, b, { egri: .25, yassi: .28, karin: .75, uc: .2, seg: 7, kes: 7 }), M: otur(KUY0.clone().addScaledVector(f, kat * .12 - Math.abs(i) * .02).addScaledVector(d, .02), d, f.clone().negate(), 1), renk: kat ? [R.altin, R.altin3, '#fffbe0'] : [R.koyu, R.acik, R.yele, R.altin], tur: kat ? 'isik' : 'parlak', cizgi: .7 }); }
    /* ---------- kanat kemikleri ---------- */
    [['L', 1], ['R', -1]].forEach(([s, k]) => { const M = new THREE.Matrix4().makeScale(k, 1, 1), m = v => [v.x * k, v.y, v.z]; ek('kanat' + s, 'govde', m(OMZ)); ek('onkol' + s, 'kanat' + s, m(DIR));
      B['kanat' + s].g.push({ g: SEKIL.boru([OMZ.clone().add(V(-.25, -.25, .1)), OMZ.clone().lerp(DIR, .5).addScaledVector(UW, -.05), DIR], .40, .25, { seg: 7, kes: 9 }), M, renk: [R.al, R.acik], tur: 'pul' });
      B['onkol' + s].g.push({ g: SEKIL.boru([DIR, DIR.clone().lerp(BIL, .5).addScaledVector(X, -.08), BIL], .27, .21, { seg: 7, kes: 8 }), M, renk: [R.acik, R.al], tur: 'pul' }, { g: SEKIL.top(.30, { seg: 10 }), konum: m(BIL), renk: R.altin, tur: 'metal' }, { g: SEKIL.koni(.17, .66, { egri: .7, karin: .3, uc: .3, seg: 6, kes: 7 }), M: M.clone().multiply(otur(BIL.clone().addScaledVector(UW, .12), UW.clone().addScaledVector(X, -.25), NW, 1)), renk: [R.altin2, R.altin3], tur: 'parlak' });
      [.12, .42, .72].forEach((t, i) => B['onkol' + s].g.push({ g: pul(.50, .58, .3), M: M.clone().multiply(otur(DIR.clone().lerp(BIL, t).addScaledVector(NW, .22), UW.clone().multiplyScalar(-1).addScaledVector(X, -.4), NW, 1)), renk: PR, tur: 'metal', cizgi: .5 })); [.2, .6].forEach(t => B['kanat' + s].g.push({ g: pul(.56, .66, .3), M: M.clone().multiply(otur(OMZ.clone().lerp(DIR, t + .2).addScaledVector(NW, .30), UW.clone().multiplyScalar(-1).addScaledVector(X, -.7), NW, 1)), renk: PR, tur: 'metal', cizgi: .5 }));
      for (let i = 0; i < PAR; i++) { ek('p' + i + s, 'onkol' + s, m(BIL)); ek('q' + i + s, 'p' + i + s, m(PO[i])); const L = a => a.map(t => parmak(i, t, V())), r = .155 - i * .012; B['p' + i + s].g.push({ g: SEKIL.boru(L([0, .18, .36, .55]), r, r * .72, { seg: 7, kes: 7, uc: .004 }), M, renk: [R.al, R.acik], tur: 'boya', cizgi: .7 }); B['q' + i + s].g.push({ g: SEKIL.boru(L([.44, .62, .82, 1.02]), r * .78, .05, { seg: 7, kes: 7, uc: .004 }), M, renk: (x, y, z, a, b, c, o) => o.copy(renk(R.acik)).lerp(renk(R.altin), kis(a4.set(x, y, z).distanceTo(PO[i]) / 2.6, 0, 1)), tur: 'boya', cizgi: .7 }); } });
    P.forEach(p => { if (!p.g.length) delete p.g; }); return P;
  }
  const DIZ = { el: V(1.92, 1.62, 1.05), ay: V(2.05, 1.75, -1.15) };

  /* ---------- yaylar ---------- */
  class Y3 { constructor(v, f, s) { this.p = v.clone(); this.h = v.clone(); this.v = V(); this.f = f; this.s = s; } adim(dt, k) { const w = this.f * k * 2 * PI, n = Math.max(1, Math.ceil(dt * w / .5)), d = dt / n, q = Math.exp(-2 * this.s * w * d); for (let i = 0; i < n; i++) { this.v.addScaledVector(a5.copy(this.h).sub(this.p), w * w * d).multiplyScalar(q); this.p.addScaledVector(this.v, d); } } }
  class Y1 { constructor(x, f, s) { this.p = this.h = x; this.v = 0; this.f = f; this.s = s; } adim(dt, k) { const w = this.f * k * 2 * PI, n = Math.max(1, Math.ceil(dt * w / .5)), d = dt / n, q = Math.exp(-2 * this.s * w * d); for (let i = 0; i < n; i++) { this.v = (this.v + (this.h - this.p) * w * w * d) * q; this.p += this.v * d; } } }

  /* ---------- pozlar: her karede T doldurulur (yaylar izler). T alanları: SIF ---------- */
  const SIF = () => ({ kok: V(), kp: 0, kr: 0, ky: 0, gov: V(), gp: 0, kal: V(), bas: BAS0.clone(), bx: -.44, by: 0, bz: 0, elL: EL.clone(), elR: V(-EL.x, EL.y, EL.z), ayL: AY.clone(), ayR: V(-AY.x, AY.y, AY.z), kuy: KUY0.clone(), yon: KYON.clone(), acL: .86, acR: .86, egL: 0, egR: 0, fl: 0, cene: 0, isi: 0, goz: 1, hiz: 1, nef: 1, hal: 'dur', has: 0 });
  const T0 = SIF();
  function sifirla(T) { ['kok', 'gov', 'kal', 'bas', 'elL', 'elR', 'ayL', 'ayR', 'kuy', 'yon'].forEach(a => T[a].copy(T0[a])); T.kp = T.kr = T.ky = T.gp = T.by = T.bz = T.egL = T.egR = T.fl = T.cene = T.isi = T.has = 0; T.bx = T0.bx; T.acL = T.acR = T0.acL; T.goz = T.hiz = T.nef = 1; T.hal = 'dur'; }
  const kanat = (T, a, e) => { T.acL = T.acR = a; T.egL = T.egR = e || 0; };
  const cirp = (T, t, f, g) => { const s = t * f * 2 * PI; T.fl = (sin(s) + .22 * sin(2 * s + .6)) * g; return sin(s); };
  function havada(T, h, t) { T.has = 1; T.kok.set(0, h.ucusY, 0); T.kr = -h.yatis * .55; T.kp = .10 - h.burun * .38; T.ky = 0; T.kal.set(0, .55, -.35); T.gov.set(0, .05, 0); T.bas.set(h.yatis * .7, 5.0 + h.burun * .5, 4.5); T.bx = -.42; T.by = h.yatis * .25; T.elL.set(1.05, 1.75, 1.65); T.elR.set(-1.05, 1.75, 1.65); T.ayL.set(1.15, 1.75, -3.6); T.ayR.set(-1.15, 1.75, -3.6); T.kuy.set(sin(t * 1.3) * .9 - h.yatis * 1.6, 2.9 + sin(t * 1.7) * .3, -9.4); T.yon.set(sin(t * 1.3 - .8) * .3, .85, -.55); T.hal = 'mutlu'; T.nef = .5; }
  const POZ = {
    dinle(T, t) { T.bz = .16 * yum(0, .5, t); T.bas.x += .25; T.bas.y += sin(t * 1.1) * .06; T.kuy.y += sin(t * 1.5) * .25; T.kuy.x += sin(t * .9) * .3; },
    gurur(T, t) { T.gov.y = .15; T.bas.y += .45; T.bas.z -= .3; T.bx = -.38; kanat(T, 1, 0); T.kuy.y += .5 + sin(t * 1.4) * .2; T.hal = 'gul'; },
    uyku(T, t) { const n = sin(t * 1.1); T.hiz = .55; T.gov.set(0, -2.0 + n * .05, .1); T.kal.set(0, -1.65, 0); T.bas.set(-1.5, 1.02 + n * .05, 4.0); T.bx = -.46; T.by = .10; T.bz = .10; T.elL.set(1.7, .34, 3.0); T.elR.set(-2.1, .34, 2.6); T.ayL.set(2.3, .32, -1.0); T.ayR.set(-2.3, .32, -1.0); T.kuy.set(3.3, .75, 3.1); T.yon.set(-.85, .35, .35); kanat(T, .22, -.62); T.goz = 0; T.hal = 'gul'; T.nef = 1.5; },
    uyanis(T, t) { const a = yum(.1, 1.2, t), g = yum(.7, 1.3, t) * (1 - yum(2.0, 2.6, t)); T.hiz = .8; T.gov.set(0, -2.0 * (1 - a), 0); T.kal.set(0, -1.65 * (1 - yum(.5, 1.5, t)), 0); T.bas.set(-1.2 * (1 - a), 1.1 + (BAS0.y - 1.1) * a + g * .5, 4.0 - .6 * a - g * .8); T.bx = -.32 - g * .35; T.cene = g * .75; T.goz = g > .3 ? .05 : .15 + .85 * yum(1.9, 2.5, t); kanat(T, .15 + .71 * a + g * .14, g * .25); T.kuy.y += g * .8; T.elL.z += g * .5; T.elR.z += g * .5; },
    saldiri1h(T, t) { const a = yum(0, .8, t); T.gov.set(0, .15 * a, -.35 * a); T.gp = -.10 * a; T.bas.set(sin(t * 22) * .03 * a, BAS0.y + .55 * a, BAS0.z - 1.15 * a); T.bx = -.38; T.isi = a; T.cene = .12 * a; kanat(T, .95, .18 * a); T.hal = 'sisik'; T.kuy.y += .6 * a; },
    saldiri1(T, t) { const a = 1 - yum(.45, .8, t); T.hiz = 1.7; T.gov.set(0, -.25 * a, .35 * a); T.gp = .10 * a; T.bas.set(0, BAS0.y - 1.35 * a, BAS0.z + 1.25 * a); T.bx = -.44 - .22 * a; T.cene = .85 * a; T.isi = 1 - yum(.05, .5, t); kanat(T, .92, -.16 * a); T.hal = 'ufle'; },
    saldiri2h(T, t) { const a = yum(0, .7, t); T.gov.set(0, .55 * a, -.2 * a); T.gp = -.16 * a; T.bas.set(0, BAS0.y + .5 * a, BAS0.z - .5 * a); T.bx = -.36; kanat(T, 1, .62 * a + sin(t * 18) * .02 * a); T.elL.set(1.7, .34 + 1.1 * a, 2.7); T.elR.set(-1.7, .34 + 1.1 * a, 2.7); T.hal = 'saskin2'; },
    saldiri2(T, t) { const a = 1 - yum(.5, 1.0, t); T.hiz = 1.8; T.gov.set(0, -.3 * a, .3 * a); T.gp = .1 * a; T.bas.set(0, BAS0.y - .9 * a, BAS0.z + .9 * a); kanat(T, 1, -.62 * a + sin(t * 15) * .06 * a); T.hal = 'ufle'; },
    saldiri3h(T, t) { const a = yum(0, .6, t); T.kuy.set(6.2, 2.6 + sin(t * 9) * .15 * a, -1.2); T.yon.set(.45, .85, 0); T.bas.set(1.1 * a, BAS0.y, BAS0.z - .2); T.by = .35 * a; T.gov.x = -.2 * a; T.hal = 'gul'; T.kr = .05 * a; },
    saldiri3(T, t) { const a = yum(0, .5, t), q = .85 - a * 2.7, d = yum(.75, 1.2, t); T.hiz = 2; T.kuy.set(sin(q) * 6.2, 1.0, .2 + cos(q) * 4.6).lerp(T0.kuy, d); T.yon.set(-cos(q) * .8, .55, sin(q) * .8).lerp(T0.yon, d); T.bas.set(-.9 * a, BAS0.y + .3, BAS0.z - .5); T.by = .3 - .7 * a * (1 - d); T.hal = 'gul'; T.gov.y = .3 * (1 - d); },
    karsila(T, t) { T.kuy.set(3.0 + sin(t * 2.4) * .35, 2.0 + sin(t * 3.1) * .18, 4.3); T.yon.set(-.10 + sin(t * 2.4) * .1, 1, -.12); T.bas.set(-1.0, BAS0.y + .1, BAS0.z - .2); T.bx = -.42; T.by = .22; T.hal = 'gul'; T.gov.y = -.1; T.gov.x = -.15; },
    karsilaVur(T, t) { const g = yum(0, .10, t) * (1 - yum(.32, .6, t)); T.hiz = 2.1; T.kuy.set(3.0 - g * 1.9, 2.0 + g * .2, 4.1 + g * 1.7); T.yon.set(-.10 - g * .7, 1, -.35 + g * .9); T.bas.set(-1.0 + g * .3, BAS0.y + .1 - g * .3, BAS0.z + g * .3); T.by = .25; T.hal = 'mutlu'; T.gov.x = -.15 + g * .3; },
    sersem(T, t) { const c = cos(t * 2.1), s = sin(t * 2.1); T.gov.set(s * .12, -1.15, .1); T.kal.set(0, -.5, 0); T.gp = .10; T.bas.set(s * .55, 1.95 + sin(t * 4.2) * .10, 5.0 + c * .12); T.bx = -.42; T.bz = s * .17; kanat(T, .62, -.38 + s * .05); T.elL.set(2.15, .34, 2.6); T.elR.set(-2.15, .34, 2.6); T.kuy.set(4.6, .55, .8 + s * .3); T.yon.set(.3, .25, .9); T.cene = .16; T.hal = 'sersem'; },
    hatirla(T, t) { const a = yum(0, 1.2, t); T.hiz = .8; T.gov.set(0, .55 * a, -.15 * a); T.gp = -.18 * a; T.bas.set(0, BAS0.y + 1.0 * a + sin(t * 1.4) * .08, BAS0.z - .75 * a); T.bx = -.40 - .15 * sin(PI * yum(.2, 2.2, t)); kanat(T, 1, .30 * a + sin(t * 1.6) * .05); T.kuy.y += 1.1 * a; T.elL.set(1.7, .34, 2.6); T.hal = 'mutlu'; },
    egil(T, t) { const a = yum(0, 1.1, t); T.hiz = .7; T.gov.set(0, -1.75 * a, .45 * a); T.kal.set(0, -.25 * a, 0); T.gp = .20 * a; T.bas.set(0, BAS0.y - 5.25 * a, BAS0.z + 1.15 * a); T.bx = -.46; kanat(T, .80, -.10 * a); T.egL = T.egR = -.22 * a; T.elL.set(1.95, .34, 3.3); T.elR.set(-1.75, .34, 1.7); T.goz = t > 1.1 && t < 2.3 ? 0 : 1; T.hal = 'gul'; T.kuy.y += .5; },
    sirt(T, t) { const a = yum(0, 1, t); T.hiz = .8; T.gov.set(0, -2.0 * a, 0); T.kal.set(0, -1.6 * a, 0); T.bas.set(-1.9 * a, BAS0.y - 3.6 * a + sin(t * 1.5) * .06, BAS0.z - .3 * a); T.bx = -.44; T.by = .30 * a; T.bz = -.10 + sin(t * 2.2) * .05; T.elL.set(2.35, .30, 2.5); T.elR.set(-2.0, .34, 2.6); T.ayL.set(2.35, .32, -1.0); T.ayR.set(-2.35, .32, -1.0); T.acR = .75; T.egR = .10; T.acL = .95; T.egL = -.62 * a; T.kuy.set(-4.4, 1.8 + sin(t * 3) * .3, .2); T.yon.set(.15 + sin(t * 3 - .6) * .25, .95, .28); T.hal = 'mutlu'; },
    sevin(T, t) { const s = Math.abs(sin(t * 4.4)), k = sin(t * 4.4); T.gov.set(k * .15, .35 * s, 0); T.kal.set(-k * .12, .28 * Math.abs(sin(t * 4.4 + .5)), 0); T.bas.set(k * .55, BAS0.y + .2 + s * .3, BAS0.z); T.bz = -k * .20; T.elL.y = .34 + Math.max(0, k) * .9; T.elR.y = .34 + Math.max(0, -k) * .9; kanat(T, .92, 0); T.fl = sin(t * 8.8) * .26; T.kuy.set(5.0 + sin(t * 7) * .7, 2.7, .2); T.yon.set(sin(t * 7 - .7) * .5, .9, .2); T.cene = .22 + .10 * s; T.hal = 'sevinc'; },
    kalkis(T, t, h) { if (t > 1.2) return POZ.ucus(T, t - 1.2, h); const c = yum(0, .4, t) * (1 - yum(.5, .75, t)), y = yum(.5, 1.25, t); T.hiz = 1.4; havada(T, h, t); T.kok.y *= y; T.gov.lerp(a1.set(0, -1.1 * c, 0), 1 - y); T.kal.lerp(a1.set(0, -1.0 * c, 0), 1 - y); ['bas', 'elL', 'elR', 'ayL', 'ayR', 'kuy', 'yon'].forEach(a => T[a].lerp(T0[a], 1 - y)); T.bas.y -= c * 1.3; T.kp *= y; T.has = y; kanat(T, 1, .75 * yum(0, .45, t) - 1.35 * yum(.48, .72, t) + .6 * yum(.85, 1.2, t)); },
    ucus(T, t, h) { havada(T, h, t); kanat(T, 1, .06); const s = cirp(T, t, .72, .50); T.kok.y += -cos(t * .72 * 2 * PI) * .22; T.bas.y -= s * .12; T.hiz = 1.5; T.acL = T.acR = .97 + .03 * s; },
    suzul(T, t, h) { havada(T, h, t); kanat(T, 1, .10 + sin(t * 1.2) * .035); T.kok.y += sin(t * .9) * .25; T.kok.x = sin(t * .5) * .3; T.kr += sin(t * .5) * .10; T.kp += sin(t * .9 + 1) * .04; T.goz = 1; },
    inis(T, t, h) { const a = yum(0, 1.3, t); T.hiz = 1.1; havada(T, h, t); T.kok.y *= 1 - a; T.kp = -.22 * sin(PI * a); T.has = 1 - a; ['gov', 'kal', 'bas', 'elL', 'elR', 'ayL', 'ayR', 'kuy', 'yon'].forEach(x => T[x].lerp(T0[x], a)); kanat(T, 1 - .14 * yum(1.3, 1.8, t), .25 * sin(PI * a)); T.fl = sin(t * 9) * .34 * (1 - a); if (a > .9) T.hal = 'gul'; }
  };
  /* [kaş (hiç eksi olmaz), ağız, şaşkın, mutlu göz, sersem göz] */
  const YUZ = { dur: [.80, 0, 0, 0, 0], gul: [.85, 0, 0, 0, 0], mutlu: [.95, 0, 0, 0, 0], sevinc: [1, 0, 0, 1, 0], sisik: [.95, 0, .35, 0, 0], ufle: [.95, 0, 0, 0, 0], saskin2: [1, 0, .55, 0, 0], sersem: [1, 0, 0, 0, 1] };

  const DESEN = `
    { vec3 b=p-vec3(${BAS0.toArray().map(x => x.toFixed(3)).join(',')});
      if(id>7.5&&id<8.5){ isl*=.55;
        bool bs=b.z>-.6&&b.y>-1.&&length(b)<2.6; float yo=bs?0.:1.;                                                      // pulların altın kenarı: başta ince, gövdede kat kat
        vec3 q3=normalize(vNo); vec2 q=vec2(atan(q3.x,q3.z)*2.6,p.y*5.5); q.x+=.5*mod(floor(q.y),2.); vec2 f=vec2(fract(q.x)-.5,fract(q.y)); float e=length(vec2(f.x,(f.y-.55)*.95)); c=mix(c,vec3(1.,.56,.12),(ks(.36,e)-ks(.44,e))*step(f.y,.55)*(.30+.25*yo)*smoothstep(-.6,.5,q3.y+.3));
        c=mix(c,vec3(1.,.40,.10),smoothstep(1.5,.2,p.y)*.40*yo);
        if(bs&&b.z>.30){ float s=clamp((2.15-b.z)/1.60,0.,1.), ym=-.215+.20*s*s+.20*s*s*s*s*s*s+.34*b.x*b.x*(1.-s), dy=b.y-ym; c=mix(c,vec3(1.,.80,.40),(1.-ks(0.,dy))*step(b.z,2.4)); float ln=(1.-ks(.036,abs(dy)))*step(.55,b.z); c=mix(c,vec3(.10,.01,.06),ln); duz=max(duz,ln);
          float ga=length(vec2((b.z-.56),(b.y-.17))*vec2(1.,1.1)); c=mix(c,vec3(.10,.01,.06),(1.-ks(.055,ga))*step(.3,abs(b.x))); c=mix(c,vec3(1.,.36,.26),(1.-smoothstep(.10,.34,length(vec2(b.z-.34,b.y+.06))))*.55*step(.4,abs(b.x))); } }
      if(uIsi>.01&&id<11.5){ float bi=1.-smoothstep(.15,1.35,distance(p,uBog)); c=mix(c,mix(vec3(1.,.45,.08),vec3(1.,.96,.62),smoothstep(.2,.8,bi)),smoothstep(0.,.5,bi)*uIsi); duz=max(duz,bi*uIsi); }
      if(id<11.5||id>12.5){
        if(uIsk>.01){ float da=smoothstep(.55,1.,sin(p.z*1.1+p.y*.7-uZ*3.2)); vec3 al=mix(vec3(1.,.50,.08),vec3(1.,.82,.30),da); c=mix(c,max(c*1.1,al),uIsk*(.26+.55*da)); duz=max(duz,uIsk*(.2+.4*da)); }
        if(uSis>.01){ float n1=gr(p.xy*.8+vec2(uZ*.12,p.z*.7-uZ*.09))*.6+gr(p.zy*1.7+vec2(-uZ*.16,p.x))*.4, m=smoothstep(.95-uSis*.72,1.15-uSis*.62,n1+.12); vec3 mo=mix(vec3(.30,.16,.62),vec3(.66,.42,.98),n1); c=mix(c,mix(vec3(dot(c,vec3(.33))),c,.55)*vec3(.90,.74,1.12),uSis*.45); c=mix(c,mo,m*.60*uSis);
          vec2 pq=floor(vec2(p.x+p.z*.7,p.y+p.z*.4)*5.), pf=fract(vec2(p.x+p.z*.7,p.y+p.z*.4)*5.)-.5; float yl=step(.86,hs(pq))*pow(max(0.,sin(uZ*2.+hs(pq+3.)*40.)),4.); c=mix(c,vec3(1.,.92,1.),yl*(1.-smoothstep(.02,.22,abs(pf.x)+abs(pf.y)))*uSis); } } }`;
  const ZDESEN = `
    float pa=vU.x, w=vU.y, f=fract(pa), k=min(f,1.-f); 
    c=mix(vec3(.66,.035,.10),vec3(.96,.16,.07),smoothstep(.0,.42,w)); c=mix(c,vec3(1.,.42,.07),smoothstep(.35,.78,w)); c=mix(c,vec3(1.,.74,.24),smoothstep(.70,1.,w));
    float is=gr(vec2(pa*2.3+3.,w*3.-uZ*.10)); c=mix(c,vec3(1.,.80,.36),smoothstep(.45,.85,is)*.38*smoothstep(.1,.6,w));                       // arkadan süzülen güneş
    float d1=abs(fract(w*5.5-k*2.6)-.5); float da=(1.-ks(.045,d1))*smoothstep(.02,.10,k)*smoothstep(.12,.3,w); c=mix(c,c*vec3(.78,.42,.46),da*.55);                    // ince damarlar
    c=mix(c,c*vec3(.60,.30,.42),(1.-smoothstep(.0,.13,k*(.4+w)))*.65); float ge=smoothstep(3.25,3.8,pa); c=mix(c,vec3(1.,.93,.62),ks(.955,w)*.9*(1.-ge)); c=mix(c,vec3(.86,.10,.10),ge*.7);
    c=mix(c,max(c,mix(vec3(1.,.50,.08),vec3(1.,.84,.34),smoothstep(.5,1.,sin(w*7.-uZ*3.2)))),uIsk*.6);
    if(uSis>.01){ float n1=gr(vec2(pa*2.+uZ*.1,w*4.-uZ*.13)); c=mix(c,mix(vec3(.34,.18,.66),vec3(.70,.46,1.),n1),uSis*(.35+.45*smoothstep(.35,.7,n1))); }
    vec3 na=normalize(vN); duz=.62; isl=.25; diffuseColor.a=opacity*mix(.90,.74,smoothstep(.2,.9,w)); diffuseColor.a=mix(diffuseColor.a,.96,max(ks(.955,w),da*.4));`;
  /* sisin ve ışığın uçuşan zerreleri: tek çizim */
  const ZN = 46; function zerreler(u) {
    const P = new Float32Array(ZN * 3), S = new Float32Array(ZN * 2), r = MV.rasgele(77); for (let i = 0; i < ZN; i++) { const a = r() * 2 * PI, q = 1.6 + r() * 2.6; P[i * 3] = cos(a) * q; P[i * 3 + 1] = .6 + r() * 6.6; P[i * 3 + 2] = sin(a) * q + .8; S[i * 2] = r(); S[i * 2 + 1] = r(); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('ra', new THREE.BufferAttribute(S, 2));
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uZ: u.uZ, uSis: u.uSis, uIsk: u.uIsk, uB: { value: 600 } }, vertexShader: 'uniform float uZ,uSis,uIsk,uB; attribute vec2 ra; varying vec2 vR; varying float vA; void main(){ vR=ra; vec3 p=position; float t=uZ*(.25+ra.x*.3)+ra.y*6.28; p.xz=mat2(cos(t*.5),sin(t*.5),-sin(t*.5),cos(t*.5))*p.xz; p.y+=sin(t*1.7)*.4+uIsk*mod(uZ*(.6+ra.x)+ra.y*4.,4.)*.6; vA=max(uSis,uIsk)*(.55+.45*sin(uZ*3.+ra.y*40.)); vec4 q=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*q; gl_PointSize=(ra.x>.62?mix(.9,.35,uIsk):.24)*uB/-q.z; }', fragmentShader: 'uniform float uIsk; varying vec2 vR; varying float vA; void main(){ vec2 q=gl_PointCoord-.5; float d=length(q)*2., a; vec3 c; if(vR.x>.62&&uIsk<.5){ a=smoothstep(1.,.1,d)*.34; c=vec3(.52,.32,.92); } else { a=max(smoothstep(.5,.0,d),(1.-smoothstep(.0,.16,min(abs(q.x),abs(q.y))*2.))*smoothstep(1.,.2,d)); c=mix(vec3(.93,.80,1.),vec3(1.,.86,.42),uIsk); } gl_FragColor=vec4(c,a*vA); }' });
    const o = new THREE.Points(g, m); o.frustumCulled = false; o.renderOrder = 6; o.onBeforeRender = (r, s, k) => { m.uniforms.uB.value = r.domElement.height * k.projectionMatrix.elements[5] * .5; }; return o;
  }

  window.ALAZ = {
    BAS0, POZLAR: Object.keys(POZ),
    olustur() {
      const u = { uIsi: { value: 0 }, uBog: { value: V() }, uSis: { value: 0 }, uIsk: { value: 0 }, uZ: { value: 0 } };
      const kk = KUKLA.kur({ ad: 'alaz', parcalar, u, kontur: 4, isl: .3, nefes: .9, nefesKemik: 'govde', desen: DESEN, yuz: { ust: 'bas', goz: [[.50, BAS0.y + .36, BAS0.z + .74], .40], acik: .28, egim: .42, iris: '#ff9410', irisBoy: .84, gulus: .7, ten: '#e8403c', kasRenk: '#ffcf4a', kasKalin: 1.05, kasEn: .72, kasYuk: .10, tur: 'yuvarlak', cukur: .66 } });
      const p = kk.p, no = {}; kk.ag.skeleton.bones.forEach((b, i) => { no[b.name] = i; }); kk.ag.frustumCulled = kk.cizgi.frustumCulled = false;
      const zm = MV.boya({ saydam: true, cift: true, yum: .12, isl: .25, u: { uZ: u.uZ, uSis: u.uSis, uIsk: u.uIsk }, desen: ZDESEN }), zar = new THREE.SkinnedMesh(zarGeo(no), zm); zar.bind(kk.ag.skeleton, new THREE.Matrix4()); zar.frustumCulled = false; zar.renderOrder = 2; zar.name = 'zar'; kk.grup.add(zar); const zer = zerreler(u); zer.visible = false; kk.grup.add(zer);
      const isaret = (k, v, mil) => { const o = new THREE.Object3D(); o.position.copy(v).sub(mil); p[k].add(o); return o; }, parca = { bas: p.bas, govde: p.govde, kuyruk: p.raket, sirt: isaret('govde', SIRT.clone().setY(4.36), GOG), agiz: isaret('bas', BAS0.clone().add(V(0, -.18, 2.25)), BAS0), alin: isaret('bas', BAS0.clone().add(V(0, .75, .7)), BAS0), gogus: isaret('govde', V(0, 3.5, 2.3), GOG), kanatL: isaret('q1L', UC[1], PO[1]), kanatR: isaret('q1R', V(-UC[1].x, UC[1].y, UC[1].z), V(-PO[1].x, PO[1].y, PO[1].z)), kuyrukOrta: isaret('raket', KUY0.clone().addScaledVector(KYON, .85), KUY0) };
      const nt = [], kt = []; q1.identity(); boyunEgri(BK, BAS0, q1); for (let i = 0; i < NB; i++) nt.push(bezT(V(), i / (NB - 1))); kuyrukEgri(KK, KUY0, KYON); for (let i = 0; i < NK; i++) kt.push(bezT(V(), i / (NK - 1)));
      const BC = []; [['el', OM, EL], ['ay', KA, AY]].forEach(([ad, k0, uc]) => [['L', 1], ['R', -1]].forEach(([s, k]) => { const m = v => V(v.x * k, v.y, v.z), a = m(k0), d = m(DIZ[ad]), b = m(uc); BC.push({ ad, s, k, kok: a, ust: ad === 'el' ? 'gov' : 'kal', l0: a.distanceTo(d), l1: d.distanceTo(b), t0: d.clone().sub(a).normalize(), t1: b.clone().sub(d).normalize(), kut: d.clone().sub(a.clone().lerp(b, .5)).normalize() }); }));
      const T = SIF(), Y = { kok: new Y3(T.kok, 1.1, .8), gov: new Y3(T.gov, 1.7, .7), kal: new Y3(T.kal, 1.6, .75), bas: new Y3(T.bas, 1.5, .68), elL: new Y3(T.elL, 2.4, .8), elR: new Y3(T.elR, 2.4, .8), ayL: new Y3(T.ayL, 2.2, .85), ayR: new Y3(T.ayR, 2.2, .85), kuy: new Y3(T.kuy, 1.7, .55), yon: new Y3(T.yon, 1.9, .6) }, Z = {}; ['kp', 'kr', 'ky', 'gp', 'bx', 'by', 'bz', 'acL', 'acR', 'egL', 'egR', 'fl', 'cene', 'isi', 'has'].forEach(a => { Z[a] = new Y1(T[a], { kp: 1.2, kr: 1, bx: 2, by: 1.9, bz: 1.7, acL: 1.5, acR: 1.5, egL: 1.7, egR: 1.7, fl: 5, cene: 4, isi: 2.5 }[a] || 1.6, { cene: .5, egL: .55, egR: .55 }[a] || .75); });
      const YA = Object.keys(Y), ZA = Object.keys(Z), ust = {}, vur = { x: new Y1(0, 2.6, .16), y: new Y1(0, 3, .2) }, flG = new Float32Array(3), qk = new THREE.Quaternion(), qb = new THREE.Quaternion(), kokP = V(), gP = V(), kP = V(), oc = V(), bakN = V(), PIV = V(0, 3, 0); let bakVar = false, gozK = null, kasH = .8, kasP = .8, t = 0, sisH = 0, iskH = 0, sureK = 0;
      const h = {
        grup: kk.grup, kk, parca, pozAdi: 'dinle', pozT: 0, ucusY: 4.2, yatis: 0, burun: 0,
        poz(ad, sure) { if (!POZ[ad]) { ad = 'dinle'; } h.pozAdi = ad; h.pozT = 0; sureK = sure > 0 ? kis(.75 / sure, .3, 4) : 0; for (const a in ust) delete ust[a]; return h; },
        hedef(ad, v) { ad = ad === 'kuyruk' ? 'kuy' : ad; if (!Y[ad]) return h; if (v) (ust[ad] = ust[ad] || V()).set(v.x, v.y, v.z).sub(kokP).applyQuaternion(q1.copy(qk).invert()); else delete ust[ad]; return h; },
        hedefDunya(ad, v) { kk.grup.updateWorldMatrix(true, false); return h.hedef(ad, kk.grup.worldToLocal(a3.set(v.x, v.y, v.z))); },
        goz(k) { gozK = k == null ? null : kis(k, 0, 1); return h; },
        bak(x, y, z) { bakVar = x != null && x !== false; if (bakVar) x.isVector3 ? bakN.copy(x) : bakN.set(x, y, z); return h; },
        sis(k) { sisH = kis(k, 0, 1); return h; }, isikla(k) { iskH = kis(k, 0, 1); return h; },
        vuruldu(g, yon) { g = g == null ? 1 : g; vur.x.v += (yon || (Math.random() - .5)) * 6 * g; vur.y.v -= 5 * g; return h; },
        nokta(ad, v) { v = v || V(); const o = { agiz: parca.agiz, alin: parca.alin, gogus: parca.gogus, sirt: parca.sirt, kuyruk: parca.kuyrukOrta, kanatL: parca.kanatL, kanatR: parca.kanatR, boyun: p.boyun3, rampa: p.elL }[ad] || p[ad] || p.govde; o.updateWorldMatrix(true, false); return v.setFromMatrixPosition(o.matrixWorld); },
        simdi() { hesapla(0); YA.forEach(a => { Y[a].p.copy(Y[a].h); Y[a].v.set(0, 0, 0); }); ZA.forEach(a => { Z[a].p = Z[a].h; Z[a].v = 0; }); u.uSis.value = sisH; u.uIsk.value = iskH; ciz(0); return h; },
        guncelle(dt) { if (!(dt > 0)) { ciz(0); return; } dt = Math.min(dt, .1); t += dt; h.pozT += dt; hesapla(dt); const k = T.hiz * (sureK || 1); YA.forEach(a => Y[a].adim(dt, k)); ZA.forEach(a => Z[a].adim(dt, a === 'fl' ? 1 : k)); vur.x.adim(dt, 1); vur.y.adim(dt, 1); const f = 1 - Math.exp(-2.6 * dt); u.uSis.value += (sisH - u.uSis.value) * f; u.uIsk.value += (iskH - u.uIsk.value) * f; ciz(dt); },
        bosalt() { zm.dispose(); zer.geometry.dispose(); zer.material.dispose(); kk.bosalt(); }
      };
      function hesapla() {
        sifirla(T); POZ[h.pozAdi](T, h.pozT, h); for (const a in ust) T[a].copy(ust[a]);
        if (bakVar) { const g = kk.grup; g.updateWorldMatrix(true, false); a1.copy(bakN); g.worldToLocal(a1).sub(a2.copy(Y.bas.p).applyQuaternion(qk).add(kokP)).applyQuaternion(q1.copy(qk).invert()); const y = Math.atan2(a1.x, Math.max(.5, a1.z)), x = -Math.atan2(a1.y, Math.max(.5, Math.hypot(a1.x, a1.z))); T.by += kis(y - T.by, -.75, .75) * .7; T.bx += kis(x - T.bx, 0, .45) * .35; kk.yuz.bak(kis((y - Z.by.p) * 1.4, -1, 1), kis(-(x - Z.bx.p) * .8, -.8, .6)); } else kk.yuz.bak(sin(t * .5) * .18, -.10);
        const Q = YUZ[T.hal] || YUZ.dur; kasH = Q[0]; kk.yuz.kas(0).agiz(0).saskin(Q[2]).mutlu(Q[3]).sersem(Q[4]); const g = gozK != null ? gozK : T.goz; g < .12 ? kk.yuz.kirp(1).kapak(.9) : kk.yuz.kirp(0).kapak((1 - g) * .8 );
        YA.forEach(a => Y[a].h.copy(T[a])); ZA.forEach(a => { Z[a].h = T[a]; });
      }
      function ciz(dt) {
        u.uZ.value = t; const n = sin(t * 1.55) * T.nef, hv = Z.has.p, vx = vur.x.p, vy = vur.y.p; let i;
        /* kök */ e1.set(Z.kp.p, Z.ky.p, Z.kr.p, 'YXZ'); qk.setFromEuler(e1); kokP.copy(PIV).applyQuaternion(qk).negate().add(PIV).add(Y.kok.p); p.kok.quaternion.copy(qk); p.kok.position.copy(kokP);
        const B = Y.bas.p; gP.copy(Y.gov.p); gP.y += n * .05 + vy * .12; gP.x += (B.x) * .06 + vx * .12; kP.copy(Y.kal.p); kP.y += sin(t * 1.55 - .7) * .03 * T.nef;
        p.govde.position.copy(GOG).add(gP); p.govde.rotation.set(Z.gp.p + kis((gP.y - kP.y) * -.16, -.35, .35), B.x * .05, -B.x * .03 + vx * .06); p.kalca.position.copy(KAL).add(kP); p.kalca.rotation.set(kis((gP.y - kP.y) * -.16, -.35, .35), 0, 0);
        const sis = 1 + Z.isi.p * .07; p.govde.scale.set(sis, sis, sis);
        /* baş ve boyun */ const pb = p.bas; pb.position.copy(B).add(a1.set(sin(t * .7) * .07 + vx * .35, n * .08 + vy * .3, 0)); e1.set(Z.bx.p + sin(t * 1.55 - .5) * .02, Z.by.p, Z.bz.p + sin(t * .9) * .02 + vx * .18, 'YXZ'); qb.setFromEuler(e1); pb.quaternion.copy(qb);
        a2.copy(BK).sub(GOG).applyQuaternion(p.govde.quaternion).add(p.govde.position); boyunEgri(a2, pb.position, qb); for (i = 0; i < NB; i++) { const b = p['boyun' + i], q = i / (NB - 1); bez(b.position, q); bezT(t1, q); b.quaternion.setFromUnitVectors(nt[i], t1); b.scale.setScalar(1 + .10 * Math.max(0, sin(t * 6 - i * .9)) * Z.isi.p); }
        p.cene.rotation.x = Math.max(0, Z.cene.p) * .72;
        /* kaşlar hep içten yukarı kalkık (iyi yürekli); kapağı eğmesin diye burada döner */ kasP += (kasH - kasP) * Math.min(1, dt * 9); for (i = 0; i < 2; i++) { const b = p['kas' + i]; b.quaternion.setFromAxisAngle(a1.set(0, .41, .91), (i ? 1 : -1) * .34 * kasP); b.position.copy(b.userData.ilk); b.position.y += .10 * kasP; }
        /* bacaklar: iki kemikli çözüm, gerekirse hafif uzar */
        for (i = 0; i < 4; i++) { const c = BC[i], el = Y[c.ad + c.s].p, kg = c.ust === 'gov' ? p.govde : p.kalca, K0 = c.ust === 'gov' ? GOG : KAL; a1.copy(c.kok).sub(K0).applyQuaternion(kg.quaternion).add(kg.position); t1.copy(el).sub(a1); const L = Math.max(.3, t1.length()), top = c.l0 + c.l1, s = Math.max(1, L / (top * .985)), l0 = c.l0 * s, l1 = c.l1 * s, x = kis((l0 * l0 - l1 * l1 + L * L) / (2 * L), -l0, l0), y = Math.sqrt(Math.max(0, l0 * l0 - x * x)); t1.multiplyScalar(1 / L); a3.copy(c.kut); a3.x += c.k * .25; a3.addScaledVector(t1, -a3.dot(t1)).normalize(); a2.copy(a1).addScaledVector(t1, x).addScaledVector(a3, y);
          const bu = p[c.ad + 'u' + c.s], ba = p[c.ad + 'a' + c.s], be = p[c.ad + c.s]; bu.position.copy(a1); bu.quaternion.setFromUnitVectors(c.t0, t2.copy(a2).sub(a1).normalize()); ba.position.copy(a2); ba.quaternion.setFromUnitVectors(c.t1, t2.copy(el).sub(a2).normalize()); be.position.copy(el); be.rotation.set(hv * (c.ad === 'ay' ? 1.5 : .9) + kis((el.y - .4) * .35, 0, .6) * (1 - hv), 0, 0); }
        /* kuyruk */ a1.copy(KK).sub(KAL).applyQuaternion(p.kalca.quaternion).add(p.kalca.position); t2.copy(Y.yon.p).normalize(); const R0 = Y.kuy.p; kuyrukEgri(a1, R0, t2); for (i = 0; i < NK; i++) { const b = p['ku' + i], q = i / (NK - 1); bez(b.position, q); bezT(t1, q); b.quaternion.setFromUnitVectors(kt[i], t1); const s = sin(t * 1.5 - i * .6) * .10 * q; b.position.x += s; if (hv > .3) b.position.y += sin(t * 2.2 - i * .6) * .16 * q * hv; } p.raket.position.copy(p['ku' + (NK - 1)].position); p.raket.quaternion.setFromUnitVectors(KYON, t2);
        /* kanatlar: omuz → dirsek → parmaklar → uçlar sırayla geriden gelir */
        const fv = Z.fl.v; flG[0] += (Z.fl.p - flG[0]) * Math.min(1, dt * 11); flG[1] += (flG[0] - flG[1]) * Math.min(1, dt * 9); void fv;
        for (i = 0; i < 2; i++) { const s = i ? 'R' : 'L', k = i ? -1 : 1, ac = kis(Z['ac' + s].p, 0, 1.08), kt2 = 1 - ac, eg = Z['eg' + s].p + n * .025 * (1 - hv) + vy * .15, a = p['kanat' + s], o = p['onkol' + s], lg = Z['eg' + s].v * .05;
          e1.set(1.05 * kt2 - .62 * hv, k * (.80 * kt2), k * (eg + Z.fl.p), 'ZYX'); a.quaternion.setFromEuler(e1); q2.setFromAxisAngle(a5.set(0, k * NW.y, k * NW.z), .42 * kt2 - .12 * hv); a.quaternion.multiply(q2);
          o.quaternion.setFromAxisAngle(a5, -.12 * kt2); e1.set(0, 0, k * ((flG[0] - Z.fl.p * .35) * .42 + .05), 'XYZ'); q2.setFromEuler(e1); o.quaternion.multiply(q2);
          for (let j = 0; j < PAR; j++) { p['p' + j + s].quaternion.setFromAxisAngle(a5.set(0, k * NW.y, k * NW.z), (-1.50 + j * .05 - ACI[j]) * kt2 * .92 + (j - 1.5) * .03 * sin(t * 1.3) * ac); const e = PE[j]; a4.set(e.x, k * e.y, k * e.z); if (k < 0) a4.set(e.x, -e.y, -e.z); p['q' + j + s].quaternion.setFromAxisAngle(a4, k * kis((Z.fl.v * .035 + lg) + .10 + sin(t * 1.7 - j * .8) * .035, -.55, .55)); } }
        u.uIsi.value = kis(Z.isi.p, 0, 1); u.uBog.value.copy(BK).lerp(BAS0, kis(h.pozT * 1.1, .1, .85)); zer.visible = u.uSis.value > .02 || u.uIsk.value > .02;
      }
      h.simdi(); return h;
    }
  };
})();
