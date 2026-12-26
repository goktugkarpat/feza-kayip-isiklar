/* Taş dev GÜMGÜM: içinde koca bir şehir taşıyan dağ. Yalnız BEDEN ve HAREKET (savaşı dev_gumgum_2.js'te). Sahibi: k_gumgum.
   h = GUMGUM.olustur({olay?:(ad,yan,{x,y,z})=>void})     sahneye h.grup eklenir; yüzü +z'ye (kameraya) bakar; L = +x (ekranda sağ), R = -x. ~10 birim boy.
     guncelle(dt,t)            her kare. (Göz kırpma ve nefesi KUKLA.canlan yapar; oyunda kendiliğinden.)
     poz(ad, sure?, {yan:'L'|'R', x, z}?)  sure: geçiş sn (yaklaşık). x,z: yumruğun ineceği yer, grup içi (varsayılan ±2.7, 8). Bilinmeyen ad 'dur' olur. h.pozAd, h.pozT okunur.
     hedef(ad,{x,y,z}|null, dunya?)  'bas','elL','elR','govde' (grup içi; dunya=true: dünya konumu). null: poza geri bırakır; yeni poz hepsini bırakır. Yayla gider.
     goz(k 0 kapalı..1 açık | null: poza bırak) · bak(x,y,z) dünyada bir yere bakar, bak(null) bırakır · hal(ad) yüz ('mutlu','saskin','uykulu','merak'…; null: poza bırak)
     sis(k) mor pırıltılı unutma sisi, evlerin ışığı söner · isikla(k) altın parlama, evler ışır · yol(k) kolun üstündeki yürüme taşları parlar (0..1; 'sapli' pozunda kendiliğinden)
     sars(k) isabet sarsıntısı (0..1) · nokta(ad, hedefVektor?) → dünya konumu: 'kol0' (yumruğun yanı) .. 'kol4' (omuz yanı), 'omuz', 'tac', 'bas', 'gobek', 'el', 'elL','elR'.
         kolN/omuz/el son saplanan kolu verir; 'kol0L', 'omuzR' gibi yan da yazılabilir. Noktalar taşın ÜSTÜNDE: Feza'nın ayağı oraya basar.
     rampa(k 0 yumruk..1 omuz, yan?, hedefVektor?) → kolun üstünde kesintisiz yürüme yolu (dünya).    parca: {bas,govde,tac,elL,elR,omuzL,omuzR,kk}
   POZLAR: dur · uyku · uyanis (2.6 sn: esner, gözünü ovar) · dinle (şaşkın, başını kaşır)
     saldiri1h → saldiri1 (tek yumruk; değince olay('yumruk')) → sapli (kol yürünür rampa, çekiştirir) → cek (kolunu kurtarır)
     saldiri2h → saldiri2 (iki yumruk birden, halka dalga; olay('cift')) · saldiri3h → saldiri3 (açık avuç yeri süpürür 1.1 sn; olay('supur') başında)
     sersem (oturur, başı önde: zayıf an) · hatirla (eli kalbinde, sis dağılır, ışıklar yanar 2.4 sn) · egil · sevin */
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
  const V = (x, y, z) => new THREE.Vector3(x || 0, y || 0, z || 0), PI = Math.PI, kis = MV.kis, sin = Math.sin, cos = Math.cos, C = r => new THREE.Color(r);
  const R = { tas: '#c4a78c', acik: '#e2c9a6', koyu: '#94786f', ic: '#6d5668', yosun: '#86b84e', yosun2: '#5c9448', kr: '#4fe0dc', kr2: '#b8fff2', isik: '#ffd070', isik2: '#ffb347', krem: '#fff0d2', altin: '#ffc648' };
  const CATI = ['#e8694a', '#3fa7b8', '#e79a35', '#8a6bd0', '#4b8fd6'];
  const GOV0 = V(0, 3.4, 0), BAS0 = V(0, 6.55, 3.0), OMZ = V(3.35, 5.35, .5), EL0 = V(3.7, .75, 4.6), NK = 5, T = [.90, .70, .50, .30, .11], UST = [1.0, .96, .90, .90, .98];
  /* oymalı taş levha: her yüzünde -1..1 uv, tepesi daralabilir */
  function plaka(e, b, d, y, o = {}) {
    const g = SEKIL.kutu(e, b, d, y ?? .22, { seg: 1, bom: o.bom ?? .25 }), p = g.attributes.position, u = g.attributes.uv, n = p.count / 6, B = [e / 2, b / 2, d / 2], A = [[2, 1], [2, 1], [0, 2], [0, 2], [0, 1], [0, 1]];
    for (let i = 0; i < p.count; i++) { const v = [p.getX(i), p.getY(i), p.getZ(i)], a = A[Math.floor(i / n)]; u.setXY(i, v[a[0]] / B[a[0]], v[a[1]] / B[a[1]]); const k = 1 - (o.dar || 0) * (v[1] / b + .5), kz = 1 - (o.darz || 0) * (v[2] / d + .5); p.setXYZ(i, v[0] * k * kz, v[1] * kz, v[2] * k); } return g;
  }
  const grupla = (L, k, ry = 0, s = 1) => L.map(e => { const a = e.konum || [0, 0, 0]; return Object.assign({}, e, { konum: [k[0] + (a[0] * cos(ry) + a[2] * sin(ry)) * s, k[1] + a[1] * s, k[2] + (-a[0] * sin(ry) + a[2] * cos(ry)) * s], donme: [0, ry, 0], olcek: s }); });
  function ev(k, s, ry, c, uzun) { // fenerli minik ev ya da kule
    const h = uzun || 1, L = [{ g: SEKIL.kutu(1, h, .9, .08), konum: [0, h / 2, 0], renk: ['#e6c79c', R.krem], tur: 'boya', cizgi: .6 }, { g: uzun ? SEKIL.koni(.86, 1.25, { kes: 8, seg: 3 }) : SEKIL.koni(.98, .85, { kes: 4, seg: 2 }), konum: [0, h - .04, 0], renk: [CATI[c % 5], C(CATI[c % 5]).lerp(C('#fff'), .22)], tur: 'boya', cizgi: .7 }, { g: SEKIL.kutu(.30, .44, .1, .04, { seg: 0 }), konum: [-.2, .42, .46], renk: R.isik, tur: 'isik', cizgi: .5 }, { g: SEKIL.kutu(.22, .26, .1, .03, { seg: 0 }), konum: [.24, .56, .46], renk: R.isik, tur: 'isik', cizgi: .5 }];
    if (uzun) L.push({ g: SEKIL.kutu(.26, .36, .1, .03, { seg: 0 }), konum: [0, h - .42, .46], renk: R.isik, tur: 'isik', cizgi: .5 }, { g: SEKIL.top(.13, { seg: 8 }), konum: [0, h + 1.2, 0], renk: R.altin, tur: 'metal', cizgi: .5 }); return grupla(L, k, ry, s);
  }
  const cam = (k, s) => grupla([{ g: SEKIL.koni(.5, .9, { kes: 7, seg: 3 }), konum: [0, .2, 0], renk: [R.yosun2, R.yosun], tur: 'boya', cizgi: .6 }, { g: SEKIL.koni(.36, .8, { kes: 7, seg: 3 }), konum: [0, .7, 0], renk: [R.yosun2, '#b3d860'], tur: 'boya', cizgi: .6 }], k, 0, s);
  const krist = (k, r, b, d, c) => ({ g: SEKIL.kristal(r, b), konum: k, donme: d, renk: c || [R.kr, R.kr2], tur: 'kristal', cizgi: .7 });
  const yos = (L, n) => ({ g: SEKIL.hamur(L.map(a => ({ top: a[0], r: a[1], renk: a[2] || R.yosun })), { k: .3, n: n || 14, golge: .6 }), tur: 'yaprak0', cizgi: .7 });
  const NN = n => MV.pc ? n : Math.round(n * .8);

  function parcalar() {
    const P = [], G = (x, y, z) => [x, y, z];
    /* gövde: kocaman yuvarlak dağ, önünde kemerli kapı, sırtında şehir */
    const L = [
      { g: SEKIL.hamur([{ top: [0, 4.9, -.2], r: [3.3, 1.75, 2.0], renk: R.tas }, { top: [0, 3.0, .35], r: [2.75, 1.9, 2.25], renk: R.tas }, { top: [0, 5.6, -1.4], r: [2.6, 1.7, 1.5], renk: R.koyu }], { k: .8, n: NN(26) }), tur: 'tas' },
      { g: plaka(2.0, 1.7, .7, .25, { dar: -.12 }), konum: [1.55, 4.75, 1.75], donme: [-.42, .34, -.06], renk: [R.tas, R.acik], tur: 'kabuk', cift: true },
      { g: plaka(1.15, 1.7, .6, .2), konum: [2.15, 2.75, 1.85], donme: [-.05, .72, .05], renk: [R.koyu, R.tas], tur: 'kabuk', cift: true },
      krist([1.15, 3.62, 2.15], .2, .75, [.9, 0, -.5]), krist([-1.15, 3.62, 2.15], .2, .75, [.9, 0, .5]), krist([2.75, 3.75, 1.2], .24, .8, [.8, 0, -1.0]), krist([-2.75, 3.75, 1.2], .24, .8, [.8, 0, 1.0]),
      /* kapı */
      { g: SEKIL.top(1, { seg: 16 }), konum: [0, 2.72, 2.42], olcek: [.82, 1.05, .34], renk: [R.isik2, R.isik, '#fff2c0'], tur: 'isik', cizgi: 0 },
      { g: SEKIL.halka(.92, .19, { seg: 16, kes: 7, yay: PI }), konum: [0, 2.8, 2.62], renk: R.acik, tur: 'tas' }, { g: SEKIL.kutu(.42, 1.35, .45, .1), konum: [.92, 2.2, 2.62], renk: [R.tas, R.acik], tur: 'tas', cift: true }, { g: SEKIL.kristal(.17, .5), konum: [0, 3.62, 2.72], donme: [.3, 0, 0], renk: [R.kr, R.kr2], tur: 'kristal', cizgi: .7 },
      { g: SEKIL.kutu(2.3, .26, .75, .09), konum: [0, 1.52, 2.7], renk: R.acik, tur: 'sade' }, { g: SEKIL.kutu(1.8, .26, .6, .09), konum: [0, 1.28, 2.95], renk: R.tas, tur: 'sade' },
      { g: SEKIL.kutu(.62, 1.15, .1, .06), konum: [.36, 2.42, 2.74], donme: [0, .75, 0], renk: ['#9a5a2e', '#c98246'], tur: 'tahta', cizgi: .6, cift: true },
      /* sırttaki dağ ve şehir */
      { g: SEKIL.tas(1.75, 3, { n: NN(14), yassi: .95 }), konum: [0, 6.7, -1.9], renk: R.tas, tur: 'tas' }, { g: SEKIL.tas(1.15, 5, { n: 10 }), konum: [1.75, 6.35, -1.6], renk: R.koyu, tur: 'tas' }, { g: SEKIL.tas(1.1, 8, { n: 10 }), konum: [-1.8, 6.3, -1.7], renk: R.koyu, tur: 'tas' },
      ...ev([0, 7.9, -1.9], .95, 0, 1, 2.3), ...ev([1.0, 7.35, -1.55], .72, .25, 0, 1.5), ...ev([-1.02, 7.4, -1.6], .72, -.25, 2, 1.7), ...ev([1.95, 7.05, -1.4], .66, .4, 3), ...ev([-1.95, 6.98, -1.45], .68, -.4, 4), ...ev([.55, 7.45, -.85], .5, .1, 2), ...ev([-.5, 7.45, -.85], .5, -.1, 0),
      ...ev([1.05, 6.55, -.35], .62, .2, 4), ...ev([-1.1, 6.55, -.4], .62, -.2, 3), ...ev([1.75, 6.35, .05], .5, .35, 2), ...ev([-1.8, 6.3, .0], .52, -.3, 1), ...ev([0, 6.7, -.55], .7, 0, 2, 1.25), ...cam([.55, 6.5, .0], .5), ...cam([-.6, 6.5, .0], .45), ...cam([2.55, 6.4, -1.5], .7), ...cam([-2.6, 6.3, -1.5], .75), krist([1.5, 7.2, -2.5], .34, 1.5, [-.3, 0, -.35]), krist([-1.45, 7.3, -2.5], .30, 1.7, [-.3, 0, .35])];
    P.push({ ad: 'govde', mil: GOV0.toArray(), g: L });
    P.push({ ad: 'kalca', mil: [0, 1.7, -.1], g: [{ g: SEKIL.top(1, { seg: 14 }), konum: [0, 1.75, 0], olcek: [2.1, .9, 1.7], renk: [R.isik2, R.isik], tur: 'isik', cizgi: 0 }, { g: SEKIL.hamur([{ top: [0, 1.25, -.1], r: [2.3, .85, 1.85], renk: R.koyu }], { k: .4, n: 14 }), tur: 'tas' }] });
    P.push({ ad: 'bacak', cift: true, mil: [1.45, 1.1, .3], yerel: true, g: [{ g: SEKIL.tas(1.05, 4, { n: 10, yassi: 1 }), renk: R.koyu, tur: 'tas' }] });
    P.push({ ad: 'ayak', cift: true, mil: [1.75, .45, 1.1], yerel: true, g: [{ g: plaka(1.9, .95, 2.3, .34, { dar: .16, bom: .4 }), renk: [R.koyu, R.tas], tur: 'kabuk' }, ...[-1, 0, 1].map(i => ({ g: SEKIL.top(.34, { seg: 10, y: .85 }), konum: [i * .56, -.12, 1.12 - Math.abs(i) * .07], renk: R.acik, tur: 'sade' }))] });
    /* omuzlar: yosunlu tepe, üstünde evler; ön-iç yanı Feza'nın basacağı düzlük */
    P.push({ ad: 'omuz', cift: true, ust: 'govde', mil: [3.5, 5.6, .25], yerel: true, g: [{ g: SEKIL.tas(1.75, 7, { n: NN(15), yassi: .74 }), renk: R.tas, tur: 'tas' }, yos([[[.45, .92, -.5], [1.15, .42, .95]], [[1.15, .55, .25], [.62, .45, .6], '#9ccb58'], [[-.5, .95, -.85], [.7, .35, .55]]], 14),
      { g: SEKIL.tombul([[0, -.16], [.74, -.16], [.8, 0], [.7, .13], [0, .15]], 12, { keskin: true }), konum: [-.35, 1.13, .55], renk: R.acik, tur: 'tas', cizgi: .8 },
      ...ev([.55, 1.18, -.65], .82, .2, 0), ...ev([1.3, .82, -.15], .62, .55, 1), ...ev([-.42, 1.15, -1.0], .7, -.1, 3, 1.5), ...cam([1.2, .85, -.95], .62), krist([1.62, .1, .55], .26, .95, [.35, 0, -.95]), krist([1.72, -.25, -.1], .2, .7, [0, 0, -1.3])] });
    P.push({ ad: 'fener', cift: true, ust: 'omuz', mil: [4.75, 5.35, 1.15], yerel: true, yay: { sert: 60, sonum: 2.2, uc: [0, -1, 0], sallan: .07, hiz: 1.7 }, g: [{ g: SEKIL.boru([[0, .1, 0], [0, -.55, 0]], .045, .045, { seg: 3, kes: 5 }), renk: '#7a5236', tur: 'boya', cizgi: .4 }, { g: SEKIL.top(.27, { seg: 10, y: 1.15 }), konum: [0, -.86, 0], renk: [R.isik2, '#fff0b0'], tur: 'isik', cizgi: 1 }, { g: SEKIL.koni(.33, .28, { kes: 8, seg: 2 }), konum: [0, -.66, 0], renk: R.altin, tur: 'metal', cizgi: .6 }] });
    /* kol: ışıkla birbirine tutunan beş oymalı taş (z: ele doğru, y: üst = yürüme yüzü) */
    const W = [[2.35, 1.85, 1.62], [2.15, 1.76, 1.55], [1.9, 1.62, 1.5], [1.85, 1.62, 1.5], [2.05, 1.8, 1.5]];
    for (let i = 0; i < NK; i++) P.push({ ad: 'kol' + i, cift: true, mil: [4, 5 - i * .5, 1 + i * .3], yerel: true, g: [{ g: plaka(W[i][0], W[i][1], W[i][2], .30, { bom: 0 }), renk: [R.koyu, R.tas, R.acik], tur: 'kabuk' }, { g: plaka(W[i][0] * .80, .2, W[i][2] * .84, .08, { bom: 0 }), konum: [0, W[i][1] / 2 + .04, 0], renk: '#f3dfba', tur: 'yol', cizgi: 0 },
      { g: SEKIL.top(1, { seg: 12 }), konum: [0, 0, W[i][2] / 2], olcek: [W[i][0] * .40, W[i][1] * .40, .52], renk: [R.isik2, R.isik], tur: 'isik', cizgi: 0 }, krist([W[i][0] * .46, -.05, W[i][2] * .3], .20, .62, [.5, 0, -1.15]), krist([W[i][0] * .46, .22, -W[i][2] * .22], .15, .46, [-.3, 0, -1.2])] });
    /* el: kocaman avuç, üç tombul parmak, başparmak */
    P.push({ ad: 'el', cift: true, mil: EL0.toArray(), yerel: true, g: [{ g: SEKIL.hamur([{ top: [0, 0, -.1], r: [1.4, .72, 1.15], renk: R.tas }, { top: [0, .12, -.7], r: [1.05, .7, .7], renk: R.koyu }], { k: .4, n: NN(16) }), tur: 'sade' }, { g: plaka(1.75, .42, 1.35, .18, { bom: .3 }), konum: [0, .58, -.05], renk: R.acik, tur: 'kabuk' }] });
    [-1, 0, 1].forEach((j, n) => { const x = EL0.x + j * .88, z = EL0.z + .85 - Math.abs(j) * .1; P.push({ ad: 'pa' + n, cift: true, ust: 'el', mil: [x, EL0.y, z], yerel: true, g: [{ g: SEKIL.kutu(.82, .84, .98, .32, { bom: .3 }), konum: [0, 0, .4], renk: [R.koyu, R.acik], tur: 'sade' }] }, { ad: 'pu' + n, cift: true, ust: 'pa' + n, mil: [x, EL0.y, z + .88], yerel: true, g: [{ g: SEKIL.kutu(.76, .74, .86, .32, { bom: .35 }), konum: [0, 0, .32], renk: [R.tas, R.acik], tur: 'sade' }] }); });
    P.push({ ad: 'bp', cift: true, ust: 'el', mil: [EL0.x - 1.15, EL0.y - .1, EL0.z - .25], yerel: true, g: [{ g: SEKIL.kutu(.78, .76, 1.25, .33, { bom: .35 }), konum: [-.25, 0, .5], donme: [0, -.45, 0], renk: [R.tas, R.acik], tur: 'sade' }] });
    /* baş: yuvarlak, saf yüzlü kaya; surdan taç, ortasında sis kristali */
    const H = (x, y, z) => [BAS0.x + x, BAS0.y + y, BAS0.z + z];
    P.push({ ad: 'boyun', mil: [0, 5.6, 1.6], g: [{ g: SEKIL.top(1.15, { seg: 14 }), konum: [0, 5.6, 1.6], renk: [R.isik2, R.isik], tur: 'isik', cizgi: 0 }] });
    P.push({ ad: 'bas', mil: BAS0.toArray(), g: [
      { g: SEKIL.hamur([{ top: H(0, .25, 0), r: [1.95, 1.5, 1.6], renk: R.acik }, { top: H(0, -.65, .35), r: [1.78, .95, 1.4], renk: R.acik }, { top: H(1.15, -.42, .95), r: [.62, .52, .55], renk: '#efcfa8', cift: true }, { boya: true, top: H(0, .6, -1.3), r: [2.4, 1.6, 1.3], renk: R.tas, sert: .1 }], { k: .5, n: NN(32), golge: .6 }), tur: 'boya' },
      { g: SEKIL.top(.40, { seg: 14, x: 1.2, y: .88 }), konum: H(0, -.14, 1.72), renk: ['#d99c78', '#f0bd94'], tur: 'boya' },
      { g: plaka(.5, 1.25, 1.0, .2), konum: H(1.98, .02, -.1), donme: [0, 0, -.1], renk: [R.koyu, R.tas], tur: 'kabuk', cift: true }, { g: SEKIL.kristal(.2, .6), konum: H(2.15, .1, -.1), donme: [0, 0, -1.2], renk: [R.kr, R.kr2], tur: 'kristal', cizgi: .7, cift: true },
      { g: SEKIL.hamur([[-1.25, -.95, .85, .42], [-.75, -1.35, 1.2, .46], [0, -1.55, 1.3, .52], [.75, -1.35, 1.2, .46], [1.25, -.95, .85, .42]].map((a, i) => ({ top: H(a[0], a[1], a[2]), r: a[3], renk: i % 2 ? R.yosun : '#9ccb58' })), { k: .22, n: NN(18), golge: .6 }), tur: 'yaprak0', cizgi: .8 },
      { g: SEKIL.tombul([[1.5, 0], [1.62, .12], [1.55, .52], [1.3, .56], [1.28, .2]], 18, { keskin: true }), konum: H(0, 1.12, -.22), renk: [R.tas, R.acik], tur: 'tas' },
      ...Array.from({ length: 9 }, (_, i) => { const a = i / 9 * 2 * PI; return { g: SEKIL.kutu(.52, .42, .34, .08), konum: H(sin(a) * 1.42, 1.82, -.22 + cos(a) * 1.42), donme: [0, a, 0], renk: R.acik, tur: 'tas', cizgi: .7 }; }),
      ...[-1, 0, 1].map(i => ({ g: SEKIL.kutu(.2, .24, .1, .04, { seg: 0 }), konum: H(sin(i * .7) * 1.6, 1.43, -.22 + cos(i * .7) * 1.6), donme: [0, i * .7, 0], renk: R.isik, tur: 'isik', cizgi: .6 }))] });
    P.push({ ad: 'tac', ust: 'bas', mil: H(0, 1.5, -.22), g: [[0, 0, .56, 2.15, 0, 0], [.55, .1, .33, 1.35, .1, -.42], [-.55, .1, .33, 1.25, .1, .42], [.1, .5, .28, 1.0, .5, 0]].map(a => ({ g: SEKIL.kristal(a[2], a[3]), konum: H(a[0], 1.35, -.22 + a[1]), donme: [a[4], 0, a[5]], renk: '#fff', tur: 'sirt', cizgi: .9 })) });
    P.forEach(p => { (Array.isArray(p.g) ? p.g : []).forEach(e => { if (e.tur === 'yaprak0') e.tur = 'tuy0'; }); });
    return P;
  }
  /* ek türler: 20 yosun, 21 yürüme taşı, 22 yosunsuz taş */
  const TURKUR = () => { SEKIL.TUR.tuy0 = 20; SEKIL.TUR.yol = 21; SEKIL.TUR.sade = 22; };
  const DESEN = `
    if(id>12.5&&id<13.5||id>20.5&&id<21.5){ c=w0; c=mix(c,c*vec3(.80,.77,.86),(1.-smoothstep(.36,.42,l1))*.6); c=mix(c,min(c*1.16+.02,1.),smoothstep(.58,.63,l1)*.6); isl=.08; float yl=step(20.5,id);
      vec2 a=abs(u); float m=max(a.x,a.y), o1=abs(m-.74), e1=abs(a.x+a.y-.46), e2=length(u)-.14; float oy=1.-ks(.045,o1); oy=max(oy,1.-ks(.045,e1)); oy=max(oy,1.-ks(0.,e2)); oy*=step(m,.9);
      vec3 yan=mix(R(255,196,92),R(120,255,236),.0); float is=clamp(uAlt+yl*uYol,0.,1.); c=mix(c,c*vec3(.52,.42,.52),oy*.8*(1.-is)); c=mix(c,mix(yan,vec3(1.,.95,.7),.35),oy*is); duz=max(duz,oy*is); if(yl>.5){ c=mix(c,c*.55,ks(.93,m)*(1.-is)); float pr=uYol*(.55+.45*sin(uZ*5.-p.y*3.)); c=mix(c,vec3(1.,.84,.42),pr*(.35+.65*ks(.90,m))); duz=max(duz,pr*.7); } }
    if(id>3.5&&id<4.5){ float yo=smoothstep(.62,.80,normalize(vNo).y+(l1-.5)*1.1); c=mix(c,R(134,184,78)*(.82+.3*l2),yo*.85); }
    if(id>21.5&&id<22.5){ c=w0*(.90+.2*smoothstep(.38,.62,l1)); c=mix(c,ko*1.3,smoothstep(.85,.89,l2)*.3); isl=.12; }
    if(id>19.5&&id<20.5){ c=mix(c*vec3(.80,.86,.78),c,smoothstep(.35,.5,l1)); c=mix(c,min(c*1.25+.03,1.),smoothstep(.62,.7,l2)*.7); isl=.0; }
    if(id>1.5&&id<2.5){ c*=mix(vec3(.62,.50,.72),vec3(1.05),uIsk)*(.95+.05*sin(uZ*3.+p.x*4.)); }
    if(id>5.5&&id<6.5) c=mix(c*vec3(.72,.70,.92),c,uIsk);
    if(id>14.5&&id<15.5){ float s=u.x*2.+u.y*1.1+dot(normalize(vN),vec3(.5,.3,.2)); c=mix(mix(R(70,214,220),R(176,116,250),smoothstep(0.,.35,uSis)),R(255,206,84),uAlt)*(.78+.45*u.y); c=mix(c,min(c*1.35+.18,1.),(smoothstep(.42,.45,fract(s))-smoothstep(.62,.65,fract(s)))*.8); c+=(.10+.08*sin(uZ*2.4))*c; duz=.45; isl=.6; }
    if(uSis>.01){ float q=gr(p.xy*.55+vec2(uZ*.16,-uZ*.10)+p.z*.4), q2=gr(p.zy*1.3-vec2(uZ*.22,uZ*.12)); float s=smoothstep(.34,.74,q*.65+q2*.35)*uSis; vec3 mor=mix(R(150,96,226),R(214,168,255),q2); c=mix(c,mor,s*.62);
      vec2 h=floor(p.xy*5.+p.z*2.); float pr=step(.965,hs(h))*max(0.,sin(uZ*3.+hs(h+7.)*40.)); vec2 hf=fract(p.xy*5.+p.z*2.)-.5; c=mix(c,vec3(1.,.93,1.),pr*(1.-smoothstep(.05,.32,length(hf)))*uSis); }
    if(uAlt>.01){ float fr=1.-max(dot(normalize(vN),normalize(-vG)),0.); float bn=fract(p.y*.12-uZ*.35); bn=smoothstep(.0,.12,bn)*(1.-smoothstep(.12,.34,bn)); c=mix(c,vec3(1.,.86,.46),clamp(smoothstep(.45,1.,fr)*.65+bn*.22,0.,1.)*uAlt); c=min(c*(1.+.10*uAlt),1.); }`;

  const a1 = V(), a2 = V(), a3 = V(), t1 = V(), u1 = V(), x1 = V(), q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), e1 = new THREE.Euler(), m1 = new THREE.Matrix4(), c0 = V(), c1 = V(), c2 = V(), c3 = V();
  const bez = (o, t) => { const u = 1 - t; return o.set(0, 0, 0).addScaledVector(c0, u * u * u).addScaledVector(c1, 3 * u * u * t).addScaledVector(c2, 3 * u * t * t).addScaledVector(c3, t * t * t); };
  const bezT = (o, t) => { const u = 1 - t; return o.set(0, 0, 0).addScaledVector(c0, -u * u).addScaledVector(c1, u * u - 2 * u * t).addScaledVector(c2, 2 * u * t - t * t).addScaledVector(c3, t * t).normalize(); };
  class Yay { constructor(x, y, z, f, s) { this.p = V(x, y, z); this.h = V(x, y, z); this.v = V(); this.f = this.f0 = f; this.s = s || .8; }
    adim(dt) { const w = this.f * 2 * PI, n = Math.max(1, Math.ceil(dt * w / .4)), d = dt / n; for (let i = 0; i < n; i++) { this.v.addScaledVector(a1.copy(this.h).sub(this.p), w * w * d).multiplyScalar(Math.exp(-2 * this.s * w * d)); this.p.addScaledVector(this.v, d); } } }
  const yum = (a, b, x) => { x = kis((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };

  /* bulut: sis topakları ve ışık taneleri (tek çizim) */
  function bulut() {
    const n = MV.pc ? 90 : 60, P = [], S = [], r = MV.rasgele(41); for (let i = 0; i < n; i++) { const a = r() * 6.283, h = r(); P.push(sin(a) * (2.4 + r() * 2.6), .6 + h * 8.4, cos(a) * (1.8 + r() * 2) + 1.2); S.push(r(), r(), i % 3 ? 0 : 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('s', new THREE.Float32BufferAttribute(S, 3)); const u = { uZ: { value: 0 }, uSis: { value: 0 }, uAlt: { value: 0 }, uBoy: { value: 1024 } };
    const m = new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, vertexShader: 'attribute vec3 s; uniform float uZ,uSis,uAlt,uBoy; varying vec3 vS; varying float vK; void main(){ vec3 p=position; float a=uZ*(.10+.10*s.x)+s.y*6.; p.x+=sin(a*2.)*.7; p.z+=cos(a*1.7)*.6; float y=fract(s.y+uZ*(.05+.05*s.x)); p.y=mix(p.y+sin(a*3.)*.4,y*10.,uAlt); vS=s; vK=mix(1.,sin(3.1416*y),uAlt); vec4 v=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; float b=s.z>.5?.34:mix(1.7+s.x*1.3,.30,uAlt); gl_PointSize=b*max(uSis,uAlt)*uBoy*.5*projectionMatrix[1][1]/-v.z; }',
      fragmentShader: 'uniform float uZ,uSis,uAlt; varying vec3 vS; varying float vK; void main(){ vec2 q=gl_PointCoord*2.-1.; float r=length(q); if(r>1.) discard; float yl=max(smoothstep(.16,.0,abs(q.x*q.y)*9.)*(1.-r),smoothstep(.4,.0,r)); float pus=(1.-r*r); pus*=pus*.30; float k=max(vS.z,uAlt); vec3 c=mix(vec3(.60,.38,.92),mix(vec3(1.,.90,1.),vec3(1.,.82,.36),uAlt),k); float a=mix(pus*uSis,yl*(.55+.45*sin(uZ*4.+vS.y*30.))*max(uSis,uAlt),k)*vK; gl_FragColor=vec4(c,a); }' });
    const b = new THREE.Points(g, m); b.frustumCulled = false; b.renderOrder = 4; b.visible = false; return { b, u };
  }

  /* ---------- pozlar: her karede hedefleri yazar. o: gov[x,y,z] (yer değişimi) gd[x,y,z] (dönüş) bas[x,y,z] bd[x,y,z] L/R {p:[x,y,z], d:[x,y,z], y: yumruk 0..1, b: dirsek kabarması} hal kap yol */
  const el = (o, s, x, y, z, dx, dy, dz, yu, b) => { const e = o[s], k = s === 'L' ? 1 : -1; e.p.set(x * k, y, z); e.d.set(dx || 0, (dy || 0) * k, (dz || 0) * k); e.y = yu || 0; e.b = b ?? .3; };
  const oteki = s => s === 'L' ? 'R' : 'L';
  const POZ = {
    dur(o, t) { const n = sin(t * 1.3); el(o, 'L', 3.8, .75, 4.7, 0, -.1, 0, .25); el(o, 'R', 3.8, .75, 4.7, 0, -.1, 0, .25); o.bas.set(sin(t * .7) * .15, 6.6 + n * .08, 3.05); o.bd.set(-.22, sin(t * .5) * .16, sin(t * .7) * .05); },
    uyku(o, t) { const n = sin(t * 1.0); o.f = .7; o.gov.set(0, -1.35 + n * .07, .1); o.gd.set(.14, 0, 0); el(o, 'L', 2.7, .72, 5.2, 0, .5, 0, .1, .45); el(o, 'R', 2.7, .72, 5.2, 0, .5, 0, .1, .45); o.bas.set(0, 3.45 + n * .10, 4.1); o.bd.set(-.16 + n * .02, 0, .16); o.hal = 'uykulu'; o.kap = 1; },
    uyanis(o, t) { const a = yum(0, .9, t), g = yum(.9, 1.5, t) * (1 - yum(2.1, 2.6, t)); POZ.dur(o, t); o.f = 1.1; o.gov.set(0, -1.35 * (1 - a), 0); o.bas.set(0, 3.45 + 3.2 * a, 4 - a); o.bd.set(-.18 - .2 * g, .1 * g, .12); o.hal = t < 2 ? 'uykulu' : 'saskin'; o.kap = t < .5 ? 1 : t < 2 ? .35 + .3 * sin(t * 5) : 0; if (g > .02) { el(o, 'R', 1.75, 7.1, 5.3 + .15 * sin(t * 9), -1.0, .9, 0, .8, .7); el(o, 'L', 5.6, 7.2, 1.8, -1.3, 0, 0, .7, .5); } },
    dinle(o, t) { POZ.dur(o, t); o.bas.set(-.3, 6.7, 3.2); o.bd.set(-.2, .12, .26 + sin(t * 1.5) * .03); el(o, 'L', 2.75, 7.5 + sin(t * 7) * .13, 3.0, -.9, .9, .4, .35, .7); o.gd.set(0, 0, -.04); o.hal = 'saskin'; },
    saldiri1h(o, t, h) { const s = h.yan, k = s === 'L' ? 1 : -1, z = sin(t * 14) * .05; POZ.dur(o, t); o.f = 1.5; el(o, s, 4.3 + z, 9.6, 1.6, -.9, 0, 0, 1, .4); el(o, oteki(s), 3.8, .75, 4.4, 0, 0, 0, .2); o.gov.set(-.25 * k, .1, -.45); o.gd.set(-.16, .22 * k, .10 * k); o.bas.set(-.3 * k, 6.9, 2.7); o.bd.set(-.12, .12 * k, 0); o.hal = 'merak'; },
    saldiri1(o, t, h) { POZ.sapli(o, 0, h); o.fe = 5.5; o.f = 2.6; o.hal = 'merak'; o.yol = 0; },
    sapli(o, t, h) { const s = h.yan, k = s === 'L' ? 1 : -1, c = Math.pow(Math.max(0, sin(t * 2.2)), 3) * (t > .3 ? 1 : 0); el(o, s, 0, .22, 0, .30, 0, 0, 1, .10); o[s].p.set(h.yer.x, .22 + c * .05, h.yer.z); o[s].sabit = 1; el(o, oteki(s), 4.1, .75, 3.6 + c * .3, 0, -.2, 0, .1); o.gov.set(.35 * k, -1.3, .75 - c * .35); o.gd.set(.10 - c * .07, -.10 * k, 0); o.bas.set(-.75 * k, 5.2 + c * .12, 3.9 - c * .3); o.bd.set(-.2, .42 * k, -.10 * k + c * .05 * sin(t * 18)); o.hal = 'merak'; o.yol = 1; o.f = 1.6; },
    cek(o, t, h) { const s = h.yan; POZ.dur(o, t); if (t < .5) el(o, s, 4.4, 4.2, 3.6, -.3, 0, 0, .7); o.hal = 'mutlu'; o.f = 1.6; },
    saldiri2h(o, t) { const z = sin(t * 15) * .05; el(o, 'L', 2.9 + z, 10.0, 2.0, -.9, 0, 0, 1, .4); el(o, 'R', 2.9 - z, 10.0, 2.0, -.9, 0, 0, 1, .4); o.gov.set(0, .15, -.6); o.gd.set(-.2, 0, 0); o.bas.set(0, 6.5, 2.9); o.bd.set(-.1, 0, 0); o.hal = 'merak'; o.f = 1.5; },
    saldiri2(o) { el(o, 'L', 2.3, .45, 7.2, .3, .05, 0, 1, .15); el(o, 'R', 2.3, .45, 7.2, .3, .05, 0, 1, .15); o.gov.set(0, -1.1, .7); o.gd.set(.14, 0, 0); o.bas.set(0, 5.5, 3.9); o.bd.set(-.24, 0, 0); o.hal = 'merak'; o.fe = 5.5; o.f = 2.4; },
    saldiri3h(o, t, h) { const s = h.yan, k = s === 'L' ? 1 : -1; POZ.dur(o, t); el(o, s, 7.3, 1.6, 4.6, 0, -.7, -.25 , 0, .3); o.gov.set(.3 * k, -.4, 0); o.gd.set(0, .30 * k, 0); o.bas.set(.5 * k, 6.1, 3.2); o.bd.set(-.2, .3 * k, 0); o.hal = 'mutlu'; },
    saldiri3(o, t, h) { const s = h.yan, k = s === 'L' ? 1 : -1, a = yum(0, 1.1, t), q = 1.0 - a * 2.0; POZ.dur(o, t); el(o, s, sin(q) * 7.4, .8, 1.0 + cos(q) * 6.3, 0, q * .7 - .5, -.2, 0, .2); o.gov.set(0, -.7, .4); o.gd.set(.06, (.3 - a * .6) * k, 0); o.bas.set(0, 5.8, 3.7); o.bd.set(-.2, q * .4 * k, 0); o.hal = 'mutlu'; o.fe = 4; },
    sersem(o, t) { const a = t * 1.9; o.gov.set(sin(a) * .2, -1.55, 0); o.gd.set(.16, 0, sin(a) * .05); el(o, 'L', 4.2, .72, 4.5, 0, -.35, 0, 0, .35); el(o, 'R', 4.2, .72, 4.5, 0, -.35, 0, 0, .35); o.bas.set(sin(a) * .45, 4.15 + cos(a * 2) * .08, 4.4); o.bd.set(-.16, sin(a + 1) * .12, cos(a) * .16); o.hal = 'sersem'; o.f = 1.3; },
    hatirla(o, t, h) { const a = yum(.1, 1.2, t), n = sin(t * 1.5); POZ.dur(o, t); el(o, 'R', 1.5, 3.9 + n * .05, 4.3, -.75, 1.0, .3, .1, .75); el(o, 'L', 5.4, 3.0 + a * 1.2, 4.2, -.4, -.4, -.5, 0, .4); o.gov.set(0, .1 * a, -.3 * a); o.gd.set(-.10 * a, 0, 0); o.bas.set(0, 6.9, 2.8); o.bd.set(-.38, 0, .05 * n); o.hal = t < .9 ? 'saskin' : 'mutlu'; h.hs = 1 - yum(.3, 2.0, t); h.ha = yum(.6, 2.4, t); },
    egil(o, t) { const n = sin(t * 1.2) * .04; o.f = .9; o.gov.set(0, -1.6, .2); o.gd.set(.26, 0, 0); el(o, 'R', 1.7, 2.1, 4.6, -.5, 1.0, .2, .3, .7); el(o, 'L', 3.7, .72, 5.6, 0, .1, 0, .9, .3); o.bas.set(0, 3.7 + n, 4.9); o.bd.set(-.24 + .16 * sin(Math.min(t, 1.8) / 1.8 * PI), 0, 0); o.hal = 'mutlu'; o.kap = t < 1.8 ? .55 : .12; },
    sevin(o, t) { const z = Math.abs(sin(t * 4.2)), y = sin(t * 4.2); o.f = 2.6; o.gov.set(y * .3, z * .45 - .2, 0); o.gd.set(-.08, 0, y * .07); el(o, 'L', 4.7 + y * .3, 9.0 + z * .6, 2.6, -1.1, -.3, y * .3, 0, .35); el(o, 'R', 4.7 - y * .3, 9.0 + z * .6, 2.6, -1.1, -.3, -y * .3, 0, .35); o.bas.set(y * .2, 6.8 + z * .45, 3.1); o.bd.set(-.3, 0, -y * .13); o.hal = 'sevinc'; }
  };

  const GUMGUM = window.GUMGUM = {
    pozlar: Object.keys(POZ), REN: R,
    olustur(op = {}) {
      TURKUR(); const u = { uZ: { value: 0 }, uSis: { value: 0 }, uAlt: { value: 0 }, uIsk: { value: 1 }, uYol: { value: 0 } };
      const kk = KUKLA.kur({ ad: 'gumgum', parcalar, u, kontur: 4, isl: .15, nefes: .7, nefesKemik: 'govde', desen: DESEN,
        yuz: { ust: 'bas', goz: [[.80, BAS0.y + .36, BAS0.z + 1.36], .56], acik: .20, egim: .34, iris: '#2f9c94', irisBoy: .74, ten: R.acik, kasRenk: R.yosun2, kasKalin: 1.5, kasEn: 1.05, kasYuk: .1, tur: 'saf', cukur: .6, ag: [0, BAS0.y - .72, BAS0.z + 1.68], agEn: .62, agEgim: .1, gulus: .55, yanak: [[1.25, BAS0.y - .38, BAS0.z + 1.35], .52], yanakRenk: '#ff9a78' } });
      const p = kk.p, S2 = ['L', 'R'], bl = bulut(); kk.grup.add(bl.b); kk.ag.frustumCulled = kk.cizgi.frustumCulled = false;
      const kol = s => ({ p: V(), d: V(), y: 0, b: .3, sabit: 0 }), o = { gov: V(), gd: V(), bas: V(), bd: V(), L: kol(), R: kol(), hal: 'dur', kap: 0, yol: 0, f: 1.4, fe: 0 };
      const Y = { gov: new Yay(0, 0, 0, 1.2), gd: new Yay(0, 0, 0, 1.2), bas: new Yay(BAS0.x, BAS0.y, BAS0.z, 1.4, .7), bd: new Yay(-.2, 0, 0, 1.6), pL: new Yay(3.8, .75, 4.7, 2.2), pR: new Yay(-3.8, .75, 4.7, 2.2), dL: new Yay(0, 0, 0, 2.4), dR: new Yay(0, 0, 0, 2.4), yL: new Yay(.2, .3, 0, 3), yR: new Yay(.2, .3, 0, 3), ez: new Yay(0, 0, 0, 3, .3) }, ez = {};
      const h = { grup: kk.grup, kk, pozAd: 'dur', pozT: 0, yan: 'L', yer: { x: 2.7, z: 8 }, hs: 0, ha: 0, parca: { bas: p.bas, govde: p.govde, tac: p.tac, elL: p.elL, elR: p.elR, omuzL: p.omuzL, omuzR: p.omuzR, kk } };
      let sure = 0, vurdu = false, gozK = null, halK = null, bakV = null, yolK = null, T0 = 0; const bv = V(), kolU = { L: [], R: [] }; S2.forEach(s => { for (let i = 0; i < NK; i++) kolU[s].push(V(0, 1, 0)); });
      const EV = { bas: 'bas', elL: 'pL', elR: 'pR', govde: 'gov' };
      h.poz = (ad, sn, a) => { if (!POZ[ad]) ad = 'dur'; h.pozAd = ad; h.pozT = 0; sure = sn || 0; vurdu = false; for (const k in ez) delete ez[k]; if (a && a.yan) h.yan = a.yan; if (/^saldiri1h?$/.test(ad) && a) { h.yer.x = a.x ?? (h.yan === 'L' ? 2.7 : -2.7); h.yer.z = a.z ?? 8; } else if (ad === 'saldiri1h') { h.yer.x = h.yan === 'L' ? 2.7 : -2.7; h.yer.z = 8; } return h; };
      h.hedef = (ad, v, dunya) => { const k = EV[ad]; if (!k) return h; if (!v) { delete ez[k]; return h; } const q = ez[k] = ez[k] || V(); q.set(v.x, v.y, v.z); if (dunya) kk.grup.worldToLocal(q); if (ad === 'govde') q.sub(GOV0); return h; };
      h.goz = k => { gozK = k; return h; }; h.hal = a => { halK = a; return h; }; h.bak = (x, y, z) => { bakV = x == null ? null : bv.set(x, y, z); return h; };
      h.sis = k => { h.hs = kis(k, 0, 1); return h; }; h.isikla = k => { h.ha = kis(k, 0, 1); return h; }; h.yol = k => { yolK = k; return h; }; h.sars = k => { Y.ez.v.x += (k ?? .5) * 2.2; return h; };
      const yanOf = ad => /[LR]$/.test(ad) ? ad.slice(-1) : h.yan;
      h.nokta = (ad, c) => {
        c = c || V(); kk.grup.updateWorldMatrix(true, false); const s = yanOf(ad), a = ad.replace(/[LR]$/, '');
        if (/^kol\d$/.test(a)) { const i = +a[3]; return c.copy(p['kol' + i + s].position).addScaledVector(kolU[s][i], UST[i]).applyMatrix4(kk.grup.matrixWorld); }
        const b = a === 'omuz' ? p['omuz' + s] : a === 'el' ? p['el' + s] : a === 'gobek' ? p.govde : p[a] || p.govde; b.updateWorldMatrix(true, false);
        c.set(a === 'omuz' ? (s === 'L' ? -.35 : .35) : 0, a === 'omuz' ? 1.28 : a === 'tac' ? 1.0 : a === 'el' ? .85 : a === 'gobek' ? -.7 : 0, a === 'omuz' ? .55 : a === 'gobek' ? 2.6 : 0); return c.applyMatrix4(b.matrixWorld);
      };
      const r1 = V(), AD = ['el', 'kol0', 'kol1', 'kol2', 'kol3', 'kol4', 'omuz']; h.rampa = (k, yan, c) => { c = c || V(); const s = yan || h.yan, x = kis(k, 0, 1) * 6, i = Math.min(5, Math.floor(x)); h.nokta(AD[i] + s, c); h.nokta(AD[i + 1] + s, r1); return c.lerp(r1, x - i); };

      h.guncelle = dt => {
        dt = Math.min(dt || 0, .05); T0 += dt; h.pozT += dt; const ad = h.pozAd, t = h.pozT;
        o.gov.set(0, 0, 0); o.gd.set(0, 0, 0); o.hal = 'dur'; o.kap = 0; o.yol = 0; o.f = 1.4; o.fe = 0; o.L.sabit = o.R.sabit = 0; POZ[ad](o, t, h);
        const f = sure ? kis(.62 / sure, .4, 6) : o.f, fe = sure ? Math.max(f, o.fe ? 2.5 : 0) : o.fe || f * 1.25;
        Y.gov.h.copy(ez.gov || o.gov); Y.gd.h.copy(o.gd); Y.bas.h.copy(ez.bas || o.bas); Y.bd.h.copy(o.bd); Y.gov.f = Y.gd.f = f * .9; Y.bas.f = f; Y.bd.f = f * 1.1;
        if (bakV) { a2.copy(bakV); kk.grup.worldToLocal(a2).sub(Y.bas.p); const yw = kis(Math.atan2(a2.x, Math.max(.5, a2.z)), -.7, .7); Y.bd.h.y = Y.bd.h.y * .3 + yw * .7; kk.yuz.bak(yw * 1.1, kis(a2.y / (Math.hypot(a2.x, a2.z) + .1) + .55, -.8, .5)); } else kk.yuz.bak(sin(T0 * .6) * .3, .1);
        S2.forEach(s => { const e = o[s], P = Y['p' + s], D = Y['d' + s], g = Y['y' + s]; P.h.copy(ez['p' + s] || e.p); D.h.copy(e.d); g.h.set(e.y, e.b, 0); P.f = fe; D.f = fe * 1.1; P.s = e.sabit ? 1 : .8; });
        for (const k in Y) Y[k].adim(dt);
        if (!vurdu && t > .06) { if (ad === 'saldiri1' && Y['p' + h.yan].p.y < .8) { vurdu = true; Y.ez.v.x += 1.3; if (op.olay) op.olay('yumruk', h.yan, h.nokta('el')); } else if (ad === 'saldiri2' && Y.pL.p.y < 1) { vurdu = true; Y.ez.v.x += 1.3; if (op.olay) op.olay('cift', '', h.nokta('elL').lerp(h.nokta('elR'), .5)); } else if (ad === 'saldiri3') { vurdu = true; if (op.olay) op.olay('supur', h.yan, h.nokta('el')); } }
        /* gövde */
        const nf = sin(T0 * 1.5), z = Y.ez.p.x, G = p.govde; G.position.copy(GOV0).add(Y.gov.p); G.position.y += nf * .05 - z * .35; e1.set(Y.gd.p.x + z * .05, Y.gd.p.y, Y.gd.p.z, 'YXZ'); G.quaternion.setFromEuler(e1);
        p.kalca.position.set(Y.gov.p.x * .5, Math.max(.62, 1.7 + Y.gov.p.y * .72), -.1 + Y.gov.p.z * .35); p.kalca.rotation.y = Y.gd.p.y * .4;
        S2.forEach((s, i) => { const k = i ? -1 : 1, a = p['ayak' + s], b = p['bacak' + s], yk = Math.max(0, Y.gov.p.y - .12); a.position.set(1.75 * k, .45 + yk, 1.1 + Math.max(0, -Y.gov.p.y) * .55); a.rotation.set(-Math.max(0, -Y.gov.p.y) * .10, .22 * k, 0); b.position.copy(p.kalca.position).lerp(a.position, .45); b.position.x += .5 * k; });
        /* baş, boyun */
        const B = p.bas; B.position.copy(Y.bas.p); B.position.y -= z * .5; e1.set(Y.bd.p.x + nf * .02 + z * .12, Y.bd.p.y, Y.bd.p.z, 'YXZ'); B.quaternion.setFromEuler(e1); a2.set(0, 2.0, 1.2).applyQuaternion(G.quaternion).add(G.position); p.boyun.position.copy(a2).lerp(B.position, .4); p.tac.rotation.z = sin(T0 * 1.1) * .02 - Y.bas.v.x * .01;
        /* kollar */
        S2.forEach((s, i) => {
          const k = i ? -1 : 1, W = Y['p' + s].p, e = p['el' + s], yu = Y['y' + s].p.x, kb = Y['y' + s].p.y; e.position.copy(W); const D = Y['d' + s].p; e1.set(D.x, D.y, D.z, 'YXZ'); e.quaternion.setFromEuler(e1);
          for (let j = 0; j < 3; j++) { p['pa' + j + s].rotation.x = yu * 1.45 + .10 + (1 - yu) * sin(T0 * 1.6 + j * .7) * .05; p['pu' + j + s].rotation.x = yu * 1.6 + .12; } p['bp' + s].rotation.set(yu * .5, yu * .9 * k, 0);
          c0.set(OMZ.x * k, OMZ.y - GOV0.y, OMZ.z).applyQuaternion(G.quaternion).add(G.position); c3.set(0, .22, -.95).applyQuaternion(e.quaternion).add(W); const L = c0.distanceTo(c3), ks = kis(1.5 - L * .09, .35, 1.1) * kb;
          t1.copy(c3).sub(c0).normalize(); u1.set(.55 * k, 1, -.35); u1.addScaledVector(t1, -u1.dot(t1)).normalize(); // dirsek yönü = kolun üstü
          c1.copy(c0).addScaledVector(t1, L * .32).addScaledVector(u1, L * ks); c2.copy(c0).addScaledVector(t1, L * .70).addScaledVector(u1, L * ks * .85);
          const oz = kis(L / 7.6, .62, 1.22), om = p['omuz' + s]; e1.set(0, 0, k * kis((W.y - 5) * .05, -.1, .22)); om.quaternion.setFromEuler(e1);
          for (let j = 0; j < NK; j++) { const b = p['kol' + j + s]; bez(b.position, T[j]); bezT(t1, T[j]); a3.copy(u1).addScaledVector(t1, -u1.dot(t1)).normalize(); x1.crossVectors(a3, t1); b.quaternion.setFromRotationMatrix(m1.makeBasis(x1, a3, t1)); b.scale.set(1, 1, oz); kolU[s][j].copy(a3); }
        });
        /* yüz, ışık, sis */
        const yz = kk.yuz, hl = halK || o.hal; if (hl === 'merak') yz.hal('dur').kas(.5).agiz(.30).gulus(.35).saskin(.22); else yz.hal(hl); if (gozK != null) yz.kirp(1 - gozK).mutlu(0); else { yz.kirp(o.kap > .95 ? 1 : 0); if (o.kap && o.kap <= .95) yz.kapak(o.kap); }
        const kq = 1 - Math.exp(-5 * dt); u.uZ.value = bl.u.uZ.value = T0 % 1000; u.uSis.value += (h.hs - u.uSis.value) * kq; u.uAlt.value += (h.ha - u.uAlt.value) * kq; u.uIsk.value = kis(1 - u.uSis.value * .85 + u.uAlt.value, 0, 1); u.uYol.value += ((yolK ?? o.yol * (.7 + .3 * sin(T0 * 4))) - u.uYol.value) * kq;
        bl.u.uSis.value = u.uSis.value; bl.u.uAlt.value = u.uAlt.value; bl.b.visible = u.uSis.value + u.uAlt.value > .02; bl.u.uBoy.value = MV.boy * (SAHNE.cizici ? SAHNE.cizici.getPixelRatio() : 1);
      };
      /* pozu anında yerleştir (sahne açılışı) */
      h.simdi = () => { for (let i = 0; i < 90; i++) h.guncelle(.05); return h; };
      h.guncelle(0); return h;
    }
  };
})();
