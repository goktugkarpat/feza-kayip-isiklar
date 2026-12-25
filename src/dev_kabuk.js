/* Kaptan Kabuk: evini kır, puanlı donuyla kaçarken kovala. Üç ev: fıçı (her yerinden), gemi topu (altın fitil), koca gemi (çapa ipi + dalga).
   Biçimler: dev_kabuk_2.js. Sahibi: d_kabuk. Hâl (V.hal): 'ev' | 'ciplak' | 'gir' (yeni eve dalar) | 'sek' (kısa sahne) */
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
  if (!window.DEV) return;
  const PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, kis = MV.kis, yum = MV.yum, yak = MV.yak, P = { x: 0, y: 0, z: 0 };
  const ara = (p, a, b) => kis((p - a) / (b - a), 0, 1), kar = (a, b, t) => a + (b - a) * t, geri = t => { t = kis(t, 0, 1) - 1; return 1 + 2.7 * t * t * t + 1.7 * t * t; };
  const ses = (a, o) => SAVAS.ses(a, o), nok = (x, y, z) => { P.x = x; P.y = y; P.z = z; return P; }, ef = (ad, x, y, z, o) => { if (window.EFEKT && EFEKT[ad]) EFEKT[ad](nok(x, y, z), o); };
  const EVY = { fici: [0, 1.98, -1.12, -.62], top: [0, 1.60, -1.12, -.34], gemi: [0, 1.50, -.75, 0] }, FICI_CAN = 165, HIZ = 3.7;
  let V = null, tanim; const agirG = d => d.evre >= 2 && d.yardimDuzey < 2 ? 2 : 1;

  /* ---------- duruş: hedefe yumuşak giden sayılar ---------- */
  const DUR = { gx: 0, gy: 0, gz: 0, by: 0, icer: 0, bx: -.15, bz: 0, br: 0, ba: 0, kx: -.15, kz: 0, kr: 0, ka: 0, sx: 0, sy: 0, sz: 0, pop: 1, ay: 1, ox: 0 }, D0 = Object.assign({}, DUR), HED = Object.assign({}, DUR);
  const poz = o => Object.assign(HED, o);

  function evKur(d, ad) { // evi görünür yap, öbürlerini sakla
    V.ad = ad; ['fici', 'top', 'gemi'].forEach(a => { V.ev[a].grup.visible = a === ad; }); const k = V.ev[ad]; k.sifirla && k.sifirla(); V.tahta.length = 0; V.kalan = 12; V.evCan = V.evCanMax = FICI_CAN; V.evY = 0; V.evX = V.evZ = 0; V.evR = [0, 0, 0]; V.evB = 1; V.fitilN = 2; V.ipN = 5; V.kopuk = false; V.capa.visible = ad === 'gemi'; V.capaDus = 0;
  }
  const evGizle = () => { ['fici', 'top', 'gemi'].forEach(a => { V.ev[a].grup.visible = false; }); V.capa.visible = false; };
  function hal(h) { V.hal = h; V.t = 0; const d = DEV.simdi; if (d) d.boy = h === 'ciplak' ? 4.3 : 3.1; }
  function sek(d, ad, sure, f, son) { V.hal = 'sek'; V.t = 0; V.sek = { ad, sure, f, son }; if (d.durum === 'uyari' || d.durum === 'saldiri') d.acil(.05); }

  /* ---------- fıçı: her vuruş tahta uçurur ---------- */
  function tahtaUcur(d, n, yon) {
    const L = []; for (let j = 0; j < 12; j++) if (!V.tahta.some(t => t.j === j)) L.push(j); L.sort((a, b) => cos(a * PI / 6 - .6) < cos(b * PI / 6 - .6) ? 1 : -1);
    while (n-- > 0 && L.length) { const j = L.splice(Math.floor(MV.rnd() * min(4, L.length)), 1)[0], a = j * PI / 6; V.tahta.push({ j, t: 0, x: 0, y: 0, z: 0, vx: sin(a) * (3 + MV.rnd() * 2), vy: 5 + MV.rnd() * 3 + cos(a) * 1.5, vz: -1 + MV.rnd() * 3, w: (MV.rnd() - .5) * 16 }); V.kalan--; }
    ef('patla', d.x + sin(d.yon + PI) * .8, d.y + 2, d.z + cos(d.yon + PI) * .8, { tur: 'odun', boy: .9, n: 7 }); ses('kirik', { guc: .7, ara: .08 });
  }
  function ficiVur(d, o) {
    V.vurulan++; V.evCan -= o.guc * (d.durum === 'acik' ? 1.5 : 1); V.evSars = 1; const k = Math.ceil(12 * max(0, V.evCan) / V.evCanMax); if (k < V.kalan - 0) tahtaUcur(d, V.kalan - k, o.yon);
    if (V.evCan <= 0) pop(d);
  }
  /* POP: ev dağıldı, don göründü */
  function pop(d, sn) {
    V.yere = false;
    if (V.ad !== 'fici' && !V.matr && (ZORLUK.kademe >= 2 ? d.evre >= 2 : d.evre === 3 && V.kacSay === 1) && d.yardimDuzey < 2) { V.matr = true; evKur(d, 'fici'); V.evCan = V.evCanMax = FICI_CAN * .8; V.kalan = 12; hal('ev'); d.kapali = false; d.dokunulmaz = false; d.ezik = .9; d.siradaki('yankos'); d.bekle(.9); V.gulT = .9; ses('gulme', { guc: 1 }); ses('dev_evre', { guc: .7 }); ef('konfeti', d.x, d.y + 2.5, d.z, { n: 18 }); ef('halka', d.x, d.y + .2, d.z, { boy: 3.4, yatik: true, renk: '#ffe27a' }); return; } V.matr = false;
    if (V.ad === 'fici') { tahtaUcur(d, 12); V.cember = 1; } ses('dev_zayif', { guc: .6 }); ef('halka', d.x, d.y + 1.4, d.z, { boy: 3, renk: '#fff3c4' }); ef('toz', d.x, d.y + .3, d.z, { n: 12, boy: .7 });
    hal('ciplak'); V.kacT = 0; V.kacSay++; V.kacYon = Math.atan2(d.x - OYUNCU.x, d.z - OYUNCU.z); V.saskin = .7; V.atT = 1.5; d.zayif((sn || 7) - (d.evre - 1) * .9); d.ezik = -.5; if (V.ilkDon !== d.b) { V.ilkDon = d.b; d.soyle('kabuk_don', { oncelik: 2 }); } else ses('gulme', { guc: .7 });
  }
  /* sıradaki eve popo üstü dalar: ev kumdan yükselir, zıplar, oturur. p 0..1 */
  function girF(d, p, ad) {
    if (p < .02 || V.girAd !== ad) { V.girAd = ad; evKur(d, ad); V.girS = 0; ses('su', { guc: .6 }); }
    const y = geri(ara(p, .05, .42)); V.evY = -4.2 * (1 - y); V.evB = 1; if (p < .42 && MV.rnd() < .5) ef('toz', d.x + (MV.rnd() - .5) * 2.4, d.y + .1, d.z - .8, { n: 2, boy: .5 });
    const z = ara(p, .46, .80); poz({ pop: 1 - z, sx: p < .45 ? .2 : 0, sy: p < .42 ? PI * .85 * sin(min(1, p * 5) * PI / 2) : 0, bz: 0, br: p < .45 ? .3 : 0 }); V.zip = sin(PI * z) * 1.5; V.kkZ = (1 - z) * 1.5 * ara(p, 0, .2); V.yuz = p < .45 ? 'saskin' : 'sevinc';
    if (p > .8 && !V.girS) { V.girS = 1; d.ezik = .8; d.sarsinti(3); ses('vurAhsap', { guc: 1, hiz: .7 }); ef('toz', d.x, d.y + .2, d.z, { n: 10, boy: .6 }); }
    if (p >= 1) { V.zip = 0; V.kkZ = 0; V.evY = 0; V.girAd = null; }
  }

  /* ---------- vurulabilir küçük parça: fitil ve çapa ipi ---------- */
  function parca(ad) {
    const v = { ad, takim: 'dusman', x: 0, z: 0, y: 0, r: .75, boy: 2.4, can: 99, canMax: 99, sabit: true, cubuksuz: true, gecilir: true, devMi: true, agir: 1, ses: 'vurAhsap', renkVur: '#ffd23a', dokunulmaz: true, parla() { }, durum: 'acik',
      vurul(o) { const d = DEV.simdi; if (!d || o.yoldas || V.hal !== 'ev' || ZAMAN.t - (v.son || -9) < .22) return false; v.son = ZAMAN.t; v.can = 99; o.zayif = true; (ad === 'fitil' ? fitilVur : ipVur)(d, o); return true; } }; return v;
  }
  function fitilVur(d) {
    V.fitilN--; V.vurulan++; V.evSars = 1; const f = V.fitilV; ef('kivilcim', f.x, d.y + 2.6, f.z, { n: 14, boy: .8, renk: '#ffd23a' }); d.basardi(); if (V.fitilN > 0) { V.yanik = .35; V.saskin = .7; V.firil = 1; ses('homur', { guc: .7 }); if (d.durum !== 'saldiri') d.acil(.7); return; }
    /* cızz… top onu göğe fırlatır, ıslık çalarak düşer */
    V.yanik = 1; ses('ates', { guc: 1 }); d.kapali = true; d.dokunulmaz = true;
    sek(d, 'firlat', 3.1, (p, t) => {
      if (t < 1.05) { V.yuz = 'saskin'; poz({ sy: PI * .9, br: sin(t * 40) * .5, kr: -sin(t * 40) * .5, ay: 3 }); V.titre = t; ef('kivilcim', V.fitilV.x, d.y + 3 - t, V.fitilV.z, { n: 1, boy: .4, renk: '#ff9a3a' }); V.namlu = -.9 * yum(0, .8, t); return; }
      if (!V.sek.a) { V.sek.a = 1; V.titre = 0; d.sarsinti(6); KAMERA.yaklas && KAMERA.yaklas(1.08, .4); ses('vurAgir', { guc: 1, hiz: .6 }); ses('dev_evre', { guc: .8 }); ef('patla', d.x + sin(d.yon) * 1.2, d.y + 3, d.z + cos(d.yon) * 1.2, { boy: 1.8, renk: '#ffb03a', n: 14 }); ef('toz', d.x, d.y + 2.4, d.z, { n: 14, boy: .9 }); ses('ruzgar', { guc: .8, hiz: 1.5 }); V.geriTep = 1; V.yanik = 0; }
      const q = ara(t, 1.05, 2.85); V.zip = 11 * 4 * q * (1 - q) * .9; V.kkZ = 1.6 * q; V.kkDon = q * PI * 4; V.kkSav = sin(q * 20) * .3; poz({ pop: 1, bz: .8, kz: -.8, br: sin(t * 22), kr: sin(t * 22), ay: 3, icer: 0 }); V.yuz = 'bagir'; V.evSon = 1 - ara(t, 1.9, 2.6); V.evB = max(.01, V.evSon);
    }, () => { V.zip = 0; V.kkZ = 0; V.kkDon = 0; V.kkSav = 0; V.namlu = 0; d.x += sin(d.yon) * 1.6; d.z += cos(d.yon) * 1.6; d.icerde(d); d.kapali = false; d.dokunulmaz = false; evGizle(); d.sarsinti(5); ef('toz', d.x, d.y + .2, d.z, { n: 14, boy: .9 }); ef('halka', d.x, d.y + .1, d.z, { boy: 2.6, yatik: true, renk: '#ffe9c0' }); ses('dusus', { guc: 1 }); d.ezik = 1; pop(d); });
  }
  function ipVur(d) {
    V.ipN--; V.vurulan++; V.capaV += 7; V.evSars = 1; const c = V.ipV; ef('kivilcim', c.x, d.y + 1.6, c.z, { n: 10, boy: .7, renk: '#ffd23a' }); ef('patla', c.x, d.y + 1.8, c.z, { tur: 'yaprak', renk: '#ffc060', n: 6, boy: .6 }); d.basardi();
    if (V.ipN > 0) { if (V.ipN === 2) { V.gemX = V.gemX > 0 ? -2.6 : 1.4; V.kay = 1; d.acil(.05); d.bekle(1.5); ses('zipla', { guc: .8 }); } V.saskin = .4; ses('homur', { guc: .6, hiz: 1.1 }); return; }
    V.kopuk = true; V.capaDus = .001; ses('kirik', { guc: 1 }); ses('gulme', { guc: .5 }); if (d.durum === 'uyari' || d.durum === 'saldiri') { if (d.s && d.s.ad !== 'dalga') d.acil(.05); } if (!d.s || d.s.ad !== 'dalga') { d.siradaki('dalga'); d.bekle(.45); V.dalgaBek = 0; }
  }
  /* dalga gemiyi ters çevirir */
  function devril(d) {
    d.kapali = true; d.dokunulmaz = true; ses('dalga', { guc: 1 }); ses('kirik', { guc: 1, hiz: .8 });
    V.devir = { t: 0, dalga: V.dalga }; sek(d, 'devril', 1.9, (p, t) => { const q = ara(t, 0, 1.5); V.evR[0] = q * PI * 1.15; V.evR[2] = sin(q * PI) * .5; V.evY = 3.2 * sin(PI * min(1, q * 1.05)) - q * 1.2; V.evZ = -q * 1.5; V.evB = 1 - .99 * ara(t, 1.25, 1.85); V.zip = 2.4 * sin(PI * ara(t, .1, 1.2)); V.kkZ = 1.5 * ara(t, .1, 1.2); V.kkDon = q * PI * 2; V.yuz = 'bagir'; poz({ pop: 1, bz: .8, kz: -.8, br: sin(t * 25), kr: -sin(t * 25), ay: 3 }); if (MV.rnd() < .3) ef('toz', d.x + (MV.rnd() - .5) * 4, d.y + 1, d.z, { n: 3, boy: .6, renk: '#e8fbff' }); },
      () => { V.evR[0] = V.evR[2] = V.evZ = V.evY = 0; V.zip = V.kkDon = 0; V.kkZ = 0; d.z += 1.5; d.kapali = false; d.dokunulmaz = false; evGizle(); d.sarsinti(5); d.ezik = .9; pop(d, 8); });
  }

  /* ---------- saldırılar ---------- */
  const kiskac = (o = {}) => Object.assign({ ad: 'kiskac', menzil: [0, 4.4], uyari: .9, sure: .32, acik: .95, bekle: 1.1, agirlik: 1.3, isaret: { tur: 'yay', r: 3.5, aci: 1.75 },
    basla(d) { ses('homur', { guc: .7, hiz: 1.2 }); }, yap(d, p) { if (!d.vurdu && p > .3) { d.vurdu = true; d.vurKutu({ bicim: { tur: 'yay', x: d.x, z: d.z, yon: d.yon, r: 3.5, aci: 1.75 } }); ses('sek', { guc: 1, hiz: .7 }); d.sarsinti(3); ef('kivilcim', d.x + sin(d.yon) * 2.4, d.y + .8, d.z + cos(d.yon) * 2.4, { n: 8, boy: .7, renk: '#fff0c0' }); } } }, o);
  const yankos = { ad: 'yankos', enAz: 1, kosul: () => V.ad === 'fici', menzil: [0, 14], uyari: .95, sure: .85, acik: 1.35, bekle: 1.8, kilit: .7, isaret: { tur: 'cizgi', boy: 9, en: 2.5 }, basla(d) { ses('homur', { guc: 1 }); this.acik = V.kacSay && !V.ikili ? .3 : 1.25; V.ikili = V.kacSay && !V.ikili; if (V.ikili) d.siradaki('yankos'); },
    yap(d, p, dt) {
      if (d.ilk) { V.kosX = d.x; V.kosZ = d.z; V.toslad = false; ses('ruzgar', { guc: .7 }); } const h = 13 * dt; d.x += sin(d.yon) * h; d.z += cos(d.yon) * h; if (MV.rnd() < .6) ef('toz', d.x, d.y + .15, d.z, { n: 3, boy: .55 });
      if (!d.vurdu) d.vurdu = d.vurKutu({ bicim: { tur: 'daire', x: d.x, z: d.z, r: 1.45 }, itme: 2.4, guc: agirG(d) }) > 0; const u = Math.hypot(d.x - d.alan.x, d.z - d.alan.z);
      if (u > d.alan.r - d.r - .05 || Math.hypot(d.x - V.kosX, d.z - V.kosZ) > 9) { d.erken = true; if (u > d.alan.r - d.r - .1) { V.toslad = true; d.ezik = .9; d.sarsinti(5); ses('vurAhsap', { guc: 1, hiz: .6 }); ef('toz', d.x, d.y + .6, d.z, { n: 12, boy: .8 }); if (V.ad === 'fici') { V.evSars = 1; } } }
    } };
  const gulle = { ad: 'gulle', kosul: () => V.ad === 'top', menzil: [0, 15], uyari: 1.05, sure: 1.75, get acik() { return V.kacSay ? .8 : 1.4; }, bekle: 1, get sonra() { return V.kacSay ? 'kiskac' : null; }, don: 0, agirlik: 1.2, basla(d) { V.atis = 0; ses('zipla', { guc: .6 }); },
    yap(d, p) { const t = p * 1.75, nG = V.kacSay ? 6 : 4; if (V.atis < nG && t >= V.atis * 1.6 / nG) { const i = V.atis++, x = OYUNCU.x + (OYUNCU.vx || 0) * (i % 2 ? .55 : 0), z = OYUNCU.z + (OYUNCU.vz || 0) * (i % 2 ? .55 : 0); at(d, x, z, d.x + sin(d.yon) * .9, 3.0, d.z + cos(d.yon) * .9, 1.25, V.atis === (V.kacSay ? 6 : 4) ? 1.8 : 1.35, V.atis === (V.kacSay ? 6 : 4) ? agirG(d) : 1); V.geriTep = 1; d.x -= sin(d.yon) * .28; d.z -= cos(d.yon) * .28; d.sarsinti(3); } } };
  function at(d, hx, hz, x, y, z, sn, r, guc) {
    const G = V.gulle, g = G[V.gulleI = (V.gulleI + 1) % G.length]; const q = { x: hx, z: hz }; d.icerde(q, .4); ses('vurAgir', { guc: .8, hiz: .75 }); ses('ates', { guc: .5 }); ef('patla', x, d.y + y, z, { boy: .8, renk: '#ffb03a', n: 7 }); ef('toz', x, d.y + y, z, { n: 5, boy: .6 });
    SAVAS.mermi({ x, y: d.y + y, z, hedef: q, yay: 3, sure: sn * ZORLUK.uyari() + V.yardimSn, r, guc: guc || 1, kaynak: d, gorunus: g, izli: false, itme: 1.2, bitince(a, b) { ef('toz', a, SAVAS.yerY(a, b) + .15, b, { n: 9, boy: .7 }); ef('patla', a, SAVAS.yerY(a, b) + .3, b, { tur: 'kaya', renk: '#e8cd98', n: 6, boy: .7 }); if (KAMERA.it) KAMERA.it(3, .12); ses('vurAgir', { guc: .6, hiz: .8 }); } });
  }
  const yandan = { ad: 'yandan', kosul: () => V.ad === 'gemi', menzil: [0, 15], uyari: .95, sure: .95, acik: .5, bekle: 2.2, get sonra() { return V.kacSay ? 'yaslan' : null; }, don: 0, basla(d) { V.atis = 0; }, yap(d, p) { while (V.atis < 4 && p * .95 >= V.atis * .22) { const i = V.atis++, a = i * 2.1 + d.rnd() * 1.2, m = i ? 2.3 : 0; V.geriTep = .6; at(d, OYUNCU.x + sin(a) * m, OYUNCU.z + cos(a) * m, d.x + (i % 3 - 1) * 1.3, 2.7, d.z + 1.2, 1.3, 1.25); } } };
  const yaslan = { ad: 'yaslan', kosul: () => V.ad === 'gemi', menzil: [0, 6.4], uyari: 1.15, sure: .45, acik: 1.3, bekle: 3, don: 2, isaret: { tur: 'cizgi', boy: 6, en: 3.2 }, basla() { ses('kapi', { guc: .8, hiz: .7 }); }, yap(d, p) { if (!d.vurdu && p > .55) { d.vurdu = true; d.vurKutu({ bicim: { tur: 'cizgi', x: d.x, z: d.z, yon: d.yon, boy: 6, en: 3.2 }, itme: 2.2, guc: agirG(d) }); d.sarsinti(6); ses('vurAgir', { guc: 1, hiz: .6 }); for (let i = 1; i < 5; i++) ef('toz', d.x + sin(d.yon) * i * 1.3, d.y + .15, d.z + cos(d.yon) * i * 1.3, { n: 5, boy: .7 }); } } };
  const DS = 2.3, dalga = { ad: 'dalga', menzil: [0, 16], uyari: 2.4, sure: DS, acik: .7, bekle: 9.5, agirlik: 9, don: 0, ses: 'dalga', kosul: () => V.ad === 'gemi' && (V.kopuk || V.ilkDalga),
    basla(d) { const m = d.alan, s = OYUNCU.x > m.x ? -1 : 1; V.bosluk = kis(OYUNCU.x + s * (2.2 + d.rnd() * 1.6), m.x - 4.2, m.x + 4.2); V.dalgaVar = 1; V.dalgaZ = m.z - m.r - 4.5; V.dalgaVurdu = false; V.serit = window.ISARET ? ISARET.goster({ tur: 'yol', x: V.bosluk, z: m.z - m.r + .6, yon: 0, boy: m.r * 2 - 1.2, en: 2.9, anlam: 'git' }) : null; if (window.KAYIT && KAYIT.ders ? !V.dalgaSoz : !V.dalgaSoz) { V.dalgaSoz = true; d.soyle('kabuk_dalga', { oncelik: 2 }); } },
    uyar(d, p) { V.dalgaY = -1.9 * (1 - yum(0, .5, p)); V.dalgaZ = d.alan.z - d.alan.r - 4.6 + p * .9; },
    yap(d, p) { const m = d.alan, z = V.dalgaZ = kar(m.z - m.r - 3.7, m.z + m.r + 5, p); V.dalgaY = -2.4 * ara(p, .86, 1); if (d.ilk) ses('dalga', { guc: 1 }); if (!V.dalgaVurdu && abs(z + .4 - OYUNCU.z) < .75 && abs(OYUNCU.x - V.bosluk) > 1.5) { V.dalgaVurdu = true; OYUNCU.vurul({ guc: agirG(d), yon: 0, itme: 3, kaynak: d }); ef('patla', OYUNCU.x, OYUNCU.y + .6, OYUNCU.z, { tur: 'su', n: 12, boy: 1 }); } if (V.serit && z > OYUNCU.z + 1.6) { V.serit.bitir(); V.serit = null; } if (z > d.z - .8 && V.kopuk && V.hal === 'ev') { devril(d); } },
    bitir() { if (V.serit) { V.serit.bitir(); V.serit = null; } V.ilkDalga = false; V.dalgaBek = ZAMAN.t + 6; } };

  /* ---------- sahne ve kurulum ---------- */
  function bekle(d) { /* evre başı ortak */ d.kapali = V.ad !== 'fici'; V.saskin = 0; tanim.serbest = false; }
  function halkaVer(ad, x, z, r) { if (!window.ISARET) return; let h = V[ad]; if (r > 0) { if (!h) h = V[ad] = ISARET.goster({ tur: 'halka', x, z, r, anlam: 'deger' }); h.x = x; h.z = z; h.r = r; } else if (h) { h.bitir(true); V[ad] = null; } }
  const gez = {
    fici(d, dt) { d.don(d.hedef.yon, 2.4 * dt * 60 / 60); if (d.hedef.uzaklik > 3.4) d.git(d.hedef.x, d.hedef.z, 1.9); },
    top(d, dt) { const h = 1.05 * (V.yavas || 1) * dt, e = SAVAS.sar(d.hedef.yon - d.yon); d.yon += kis(e, -h, h); if (d.hedef.uzaklik > 5) d.git(d.hedef.x, d.hedef.z, .8); },
    gemi(d, dt) { const m = d.alan; d.yon += SAVAS.sar(-d.yon) * min(1, dt * 3); V.kay = max(0, (V.kay || 0) - dt); d.git(m.x + sin(d.evreT * .45) * .7 + (V.gemX || -.6), m.z - 1.7, V.kay > 0 ? 5.5 : 1.3); }
  };
  function guncelle(d, dt) {
    V.t += dt; V.saskin = max(0, V.saskin - dt); if (V.firil > 0) { V.firil -= dt * 1.5; if (V.hal === 'ev') d.yon += dt * 4.4; }
    if (V.hal === 'ciplak') {
      if (d.durum === 'zayif') { if (!V.yere) kac(d, dt); else { const u = d.hedef.uzaklik; if (u > 2) { d.x += sin(d.hedef.yon) * min(2.8, u - 2 + .4) * dt; d.z += cos(d.hedef.yon) * min(2.8, u - 2 + .4) * dt; } } /* sendeleyip Feza'nın önüne gelir */ } else if (d.durum === 'gez') { d.dokunulmaz = true; hal('gir'); }
    }
    if (V.hal === 'gir') { d.bekle(1); const p = min(1, V.t / 1.25); d.yon += SAVAS.sar(d.hedef.yon - d.yon) * min(1, dt * 5); girF(d, p, EVAD[d.evre - 1]); if (p >= 1) { d.dokunulmaz = false; hal('ev'); V.evCan = V.evCanMax = FICI_CAN * .85; V.fitilN = d.yardimDuzey ? 2 : 3; V.ipN = d.yardimDuzey ? 4 : 5; bekle(d); d.bekle(.9); V.ilkDalga = d.evre === 3; V.dalgaBek = ZAMAN.t + 3; } }
    if (V.hal === 'sek') { d.bekle(1); const s = V.sek, p = min(1, V.t / s.sure); s.f(p, V.t); if (p >= 1 && V.sek === s && V.hal === 'sek') { V.hal = 'ev'; s.son(); } }
    /* fitil / ip parçaları */
    const ev = V.hal === 'ev' && !/gecis|gelis/.test(d.durum); V.fitilV.dokunulmaz = !(ev && V.ad === 'top'); V.ipV.dokunulmaz = !(ev && V.ad === 'gemi' && !V.kopuk);
    const b = V.yardimR; if (ev && V.ad === 'top') { const f = V.fitilV; f.r = .85 + b; f.x = d.x - sin(d.yon) * 2.35; f.z = d.z - cos(d.yon) * 2.35; f.y = d.y; halkaVer('hF', f.x, f.z, 1.0 + b + .08 * sin(d.evreT * 6)); } else halkaVer('hF', 0, 0, 0);
    if (ev && V.ad === 'gemi' && !V.kopuk) { const f = V.ipV; f.r = .85 + b; { const lx = 2.65 + V.capaX * 1.1, c = cos(d.yon), s = sin(d.yon); f.x = d.x + lx * c + .55 * s; f.z = d.z - lx * s + .55 * c; } f.y = d.y; halkaVer('hI', f.x, f.z, 1.0 + b + .08 * sin(d.evreT * 6)); } else halkaVer('hI', 0, 0, 0);
    { const dn = OYUNCU.dusme - V.dus0; if (dn >= 2 && d.yardimDuzey < min(3, dn)) { d.yardimDuzey = min(3, dn); tanim.yardim(d, d.yardimDuzey); } } d.boy = V.hal === 'ciplak' ? 4.7 : 3.1;
    if (V.ad === 'gemi' && ev && d.durum === 'gez' && !V.ilkDalga && ZAMAN.t > V.dalgaBek && !V.kopuk) V.ilkDalga = true;
    if (ev && !V.dersT && d.evreT > .35 && d.durum === 'gez') { // her evrenin tek yeni kuralı: yavaş, sözlü, gösteren elle
      V.dersT = 1; const e = d.evre, v0 = V.vurulan, h = e === 1 ? { x: d.x, z: d.z + 1.5 } : e === 2 ? V.fitilV : V.ipV; if (d.ders(['kabuk_ders', 'kabuk_2', 'kabuk_3'][e - 1], { soz: ['kabuk_ders', 'kabuk_2', 'kabuk_3'][e - 1], ok: () => V.vurulan > v0, el: { x: h.x, z: h.z }, tur: 'vur', sn: 4.5 })) d.bekle(e === 1 ? 1.6 : 1.2);
    }
    if (V.ad === 'gemi' && ev && !V.kopuk && d.evreT > 5 && window.YOLDAS && YOLDAS.simdi && YOLDAS.emir && YOLDAS.simdi.ad === 'bilbo') { V.tut = true; if ((V.tutT = (V.tutT || 0) - dt) < 0) { V.tutT = .4; try { YOLDAS.emir('git', { x: V.ipV.x + 1.2, z: V.ipV.z + .4, yon: -PI / 2 }); } catch (e) { } } } else if (V.tut) { V.tut = false; try { YOLDAS.emir('izle'); } catch (e) { } }
  }
  /* donuyla yan yan kaçış: 1.6 sn koş, .6 sn dur bak */
  function kac(d, dt) {
    const m = d.alan, c = (V.kacT += dt) % 2.2, kos = c < 1.6 && d.t > .55, ox = d.x - OYUNCU.x, oz = d.z - OYUNCU.z, u = Math.hypot(ox, oz) || 1, mx = m.x - d.x, mz = m.z - d.z, mu = Math.hypot(mx, mz) || 1, ken = kis((mu - (m.r - 3.4)) / 1.8, 0, 1); V.kos = kos;
    let vx = ox / u, vz = oz / u; if (ken > 0) { const s = (V.kacS = V.kacS || 1), tx = mz / mu * s, tz = -mx / mu * s; if (tx * vx + tz * vz < -.35) V.kacS = -s; vx = kar(vx, tx + mx / mu * .75, ken); vz = kar(vz, tz + mz / mu * .75, ken); } else V.kacS = (vx * mz - vz * mx) > 0 ? 1 : -1;
    if (d.evre >= 2 && d.yardimDuzey < 2 && (V.atT -= dt) <= 0 && d.zayifSn - d.t > .8) { V.atT = d.evre === 3 ? 1.25 : 1.6; at(d, OYUNCU.x + OYUNCU.vx * .5, OYUNCU.z + OYUNCU.vz * .5, d.x, 2.6, d.z, 1.0, 1.25); d.ezik = -.4; }
    const w = Math.atan2(vx, vz); V.kacYon += SAVAS.sar(w - V.kacYon) * min(1, dt * 6); if (kos) { const h = V.kacHiz * (d.t < 1 ? .7 : 1); d.hvx = sin(V.kacYon) * h; d.hvz = cos(V.kacYon) * h; if ((V.adimT = (V.adimT || 0) - dt) < 0) { V.adimT = .16; ef('toz', d.x, d.y + .1, d.z, { n: 2, boy: .38 }); ses('adim', { guc: .4, hiz: 1.5 }); } }
    /* poposu hep çocuğa/kameraya dönük: önü kameradan kaçan yana bakar */
    const y1 = V.kacYon + PI / 2, y2 = V.kacYon - PI / 2, y = cos(y1) < cos(y2) ? y1 : y2; d.yon += SAVAS.sar(kar(0, SAVAS.sar(PI - y), .35) + y - d.yon) * min(1, dt * 8);
  }

  /* ---------- her kare duruş ---------- */
  function canlan(d, dt) {
    DEVORTAK.adim(d);
    const p = V.kk.p, z = (V.z += dt), du = d.durum, s = d.s && d.s.ad, ev = V.hal === 'ev'; if (!/gelis|gecis|bitiris|dostluk/.test(du) && ev) { Object.assign(HED, D0); V.yuz = 'dur'; }
    if (ev && !/gelis|gecis|bitiris|dostluk/.test(du)) {
      HED.pop = V.ad === 'fici' ? .55 : .01; HED.by = abs(sin(z * 2.1)) * .06; HED.bz = sin(z * 1.7) * .10; HED.kz = -sin(z * 1.7 + 1) * .10; HED.ba = max(0, sin(z * 3.1)) * .25; HED.ka = max(0, sin(z * 3.7 + 2)) * .3; HED.sz = sin(z * .9) * .10; if (V.ad === 'gemi') HED.ox = .85;
      V.yan = 0; V.namlu = 0; let ox = 0;
      if (du === 'uyari') { const q = d.p;
        if (s === 'kiskac') { poz({ gx: -.22 * q, gz: .20 * q, bx: -1.5 * yum(0, .5, q), br: .55 * yum(0, .5, q), ba: 1.0 * yum(.1, .6, q), kx: .2 }); ox = q > .6 ? sin(z * 50) * .03 : 0; V.yuz = 'hinzir'; }
        else if (s === 'yankos') { V.yan = PI / 2; poz({ gz: .22 * q, by: -.10 * q, bx: -.8, kx: -.8, ay: 2.6 * q, ba: .5 }); V.yuz = 'kizgin'; if (MV.rnd() < .35) ef('toz', d.x - sin(d.yon) * 1, d.y + .1, d.z - cos(d.yon), { n: 1, boy: .4 }); }
        else if (s === 'gulle') { poz({ icer: yum(.05, .45, q), ay: 0 }); V.namlu = -.75 * yum(.3, .8, q); ox = q > .7 ? sin(z * 60) * .04 : 0; V.yuz = 'hinzir'; }
        else if (s === 'yandan') { poz({ bx: -1.2, kx: -1.2, ba: .8, ka: .8 }); V.evR[0] = -.10 * q; ox = sin(z * 45) * .03 * q; V.yuz = 'hinzir'; }
        else if (s === 'yaslan') { poz({ gx: -.18 * q, by: -.05 }); V.evR[0] = -.38 * yum(0, .8, q); V.yuz = 'kizgin'; }
        else if (s === 'dalga') { V.yuz = V.kopuk ? 'saskin' : 'hinzir'; V.evR[2] = sin(z * 3) * .06; poz({ bx: -1.4 + sin(z * 7) * .25, kx: -1.4 - sin(z * 7) * .25, ba: .6, ka: .6 }); }
      } else if (du === 'saldiri') { const q = d.p;
        if (s === 'kiskac') { poz({ gx: .25, bx: .15, br: -.35, ba: -.05, gz: -.12 }); V.yuz = 'bagir'; }
        else if (s === 'yankos') { V.yan = PI / 2; poz({ gz: -.2, bx: -1.1, kx: -1.1, ay: 4, ba: .6 }); V.yuz = 'bagir'; }
        else if (s === 'gulle') { poz({ icer: 1, ay: 0 }); V.namlu = -.75; }
        else if (s === 'yaslan') { V.evR[0] = kar(-.38, .55, min(1, q * 1.9)); poz({ gx: .2 }); V.yuz = 'bagir'; } else if (s === 'yandan') { V.evR[0] = sin(z * 30) * .04; V.yuz = 'sevinc'; } else if (s === 'dalga') { const k = Math.exp(-Math.pow((V.dalgaZ - d.z) / 1.6, 2)); HED.by = k * .9; V.evR[2] = sin(z * 6) * .22 * k; V.evR[0] = -.2 * k; V.yuz = V.kopuk ? 'saskin' : 'hinzir'; }
      } else if (du === 'acik') { const q = d.p;
        if (s === 'yankos' && V.toslad || s === 'gulle') { V.yuz = 'sersem'; poz({ gz: sin(z * 6) * .16, gx: cos(z * 6) * .10, bx: .35, kx: .35, sz: sin(z * 7) * .4, sx: cos(z * 7) * .3, icer: s === 'gulle' ? 1 - yum(0, .15, q) : 0 }); if (V.yan === 0 && s === 'yankos') V.yan = PI / 2 * (1 - q); if (MV.rnd() < .10 && s === 'gulle') ef('toz', d.x, d.y + 2.4, d.z, { n: 1, boy: .5 }); }
        else if (s === 'yaslan') { V.evR[0] = kar(.55, 0, yum(.45, 1, q)); V.yuz = 'yorgun'; poz({ gx: .15, bx: .3, kx: .3 }); } else { V.yuz = 'yorgun'; poz({ bx: .28, kx: .2, gx: .10, by: -.05 }); V.evR[2] *= .9; V.evR[0] *= .9; }
      } else { V.evR[0] = yak(V.evR[0], 0, 6, dt); V.evR[2] = yak(V.evR[2], V.ad === 'gemi' ? sin(z * 1.4) * .045 : 0, 6, dt); }
      if (V.kopuk && du === 'gez') V.yuz = 'saskin'; if (V.saskin > 0) { V.yuz = 'saskin'; poz({ by: .15, bz: .4, kz: -.4 }); if (V.ad !== 'fici') poz({ sy: V.ad === 'top' ? 1.0 : -.9 }); } V.ozX = ox;
      HED.sy = HED.sy || kis(SAVAS.sar(d.hedef.yon - d.yon - V.yan) * .5, -.9, .9);
    } else if (V.hal === 'ciplak' && du === 'zayif') {
      const kos = V.kos, ilk = d.t < .7, say = SAVAS.sar(d.hedef.yon - d.yon); V.yan = 0; V.evR[0] = V.evR[2] = 0; Object.assign(HED, D0);
      /* göz sapları arkaya döner: kaçarken bile Feza'ya bakar; kıskaçlar popoyu örtmeye çalışır */
      poz({ sy: kis(say, -PI * .92, PI * .92), pop: 1.12, gx: kos ? .12 : .02, ay: kos ? 4.2 : .6, by: kos ? abs(sin(z * 17)) * .20 : 0, br: ilk ? -.2 : 2.35 + sin(z * 13) * .18, kr: ilk ? .2 : -2.35 + sin(z * 13) * .18, bx: ilk ? -1.7 : .12, kx: ilk ? -1.7 : .12, bz: 0, kz: 0, gz: kos ? sin(z * 17) * .10 : 0, ba: .1 }); V.zip = ilk ? sin(PI * d.t / .7) * .9 : 0; V.yuz = ilk ? 'saskin' : kos ? 'bagir' : 'saskin'; if (d.t > d.zayifSn - 1) V.yuz = 'hinzir'; V.ozX = 0;

    }
    /* uygula */
    const c = V.c; for (const a in c) c[a] = yak(c[a], HED[a], a === 'br' || a === 'bx' || a === 'gx' ? 17 : 12, dt); const pv = V.pv; V.yanC = yak(V.yanC || 0, V.yan || 0, 12, dt); V.titreK = V.titre ? sin(z * 70) * .06 * V.titre : 0;
    pv.rotation.y = V.yanC + (V.pvDon || 0); pv.position.set((V.ozX || 0) + V.titreK, 0, 0);
    const kg = V.kk.grup, ic = c.icer; kg.position.set(0, c.by + (V.zip || 0) + ic * .28, (V.kkZ || 0) + c.ox * .5 - ic * 1.15); kg.rotation.set(V.kkSav || 0, V.kkDon || 0, 0); kg.scale.setScalar((1 - .24 * ic) * (V.kkB || 1));
    p.govde.rotation.set(c.gx, 0, c.gz); p.kolB.rotation.set(c.bx, c.br, c.bz); p.kolK.rotation.set(c.kx, c.kr, c.kz); p.elB.rotation.y = c.br > 1 ? .5 : 0; p.elK.rotation.y = c.kr < -1 ? -.5 : 0; p.parB.rotation.y = -c.ba; p.parK.rotation.y = c.ka;
    p.sapL.rotation.set(c.sx, c.sy, c.sz); p.sapR.rotation.set(c.sx, c.sy, c.sz); { const k = ara(abs(c.sy), 1.1, 2.4); for (let y = 0; y < 2; y++) { const b = y ? p.sapR : p.sapL, il = b.userData.ilk; b.position.set(il.x * (1 + .35 * k), il.y + .30 * k, il.z - 1.0 * k); b.scale.y = 1 + .45 * k; (y ? p.gozR : p.gozL).scale.y = 1 / b.scale.y; } }
    const po = max(.01, c.pop); p.popo.scale.set(po, po, po); const hz = c.ay, yu = max(d.hizO, hz > 1 ? 1 : 0); V.ad2 = (V.ad2 || 0) + dt * (4 + 5 * hz) * (yu > .05 ? 1 : 0); const kol = c.ay < .3 ? max(.01, c.ay / .3) : 1;
    for (let i = 0; i < 3; i++) for (let y = 0; y < 2; y++) { const b = p['ayak' + i + (y ? 'R' : 'L')], f = V.ad2 + i * 2.1 + y * PI, g = yu * min(1, .4 + hz * .3); b.rotation.set(0, sin(f) * .30 * g, (y ? -1 : 1) * max(0, cos(f)) * .42 * g); b.scale.setScalar(kol); }
    p.biyikL.rotation.z = sin(z * 2.6) * .05; p.biyikR.rotation.z = -sin(z * 2.6) * .05; p.sapka.scale.setScalar(V.sapkaB === undefined ? 1 : max(.01, V.sapkaB)); { const k = ara(abs(c.sy), 1.1, 2.4), q = p.sapka.userData.ilk; p.sapka.position.set(q.x, q.y + (V.sapkaY || 0) - .12 * k, q.z + .62 * k); p.sapka.rotation.x = .30 * k; } p.isik.scale.setScalar(V.isikYok ? .01 : 1 + .25 * sin(z * 5));
    if (V.yuzS !== V.yuz) { V.yuzS = V.yuz; V.kk.yuz.hal(V.yuz || 'dur'); if (V.yuz === 'saskin') V.kk.yuz.agiz(.7); }
    /* ev */
    const a = V.ad, E = V.ev[a]; V.evSars = max(0, (V.evSars || 0) - dt * 5); V.geriTep = max(0, (V.geriTep || 0) - dt * 4); if (E && E.grup.visible) {
      const m = EVY[a], g = E.grup, sr = sin(z * 55) * .06 * V.evSars; g.position.set(m[0] + sr, m[1] + V.evY + c.by * (a === 'top' ? .15 : 1), m[2] + V.evZ - V.geriTep * .45); g.rotation.set(m[3] + V.evR[0] + (V.evDik || 0), V.evR[1], V.evR[2] + sr * .8 + c.gz * .5); g.scale.setScalar(max(.01, V.evB * (a === 'gemi' ? .84 : 1)) * (1 + V.evSars * .03));
      if (a === 'fici') { for (let i = 0; i < V.tahta.length; i++) { const t = V.tahta[i], b = E.p['t' + t.j]; t.t += dt; t.vy -= 17 * dt; t.x += t.vx * dt; t.y += t.vy * dt; t.z += t.vz * dt; b.position.copy(b.userData.ilk); b.position.x += t.x; b.position.y += t.y; b.position.z += t.z; b.rotation.set(t.w * t.t, t.w * .5 * t.t, 0); b.scale.setScalar(max(.01, 1 - ara(t.t, .45, .85))); }
        const k = 1 - V.kalan / 12; E.p.cember.rotation.z = k * .22; if (V.cember > 0 && V.hal === 'ciplak') { V.cember += dt * 4; E.p.cember.scale.setScalar(V.cember); E.p.kapak.position.y = E.p.kapak.userData.ilk.y + V.cember; if (V.cember > 2.4) { V.cember = 0; evGizle(); } } else E.p.cember.scale.setScalar(1); }
      if (a === 'top') { E.p.namlu.rotation.x = yak(E.p.namlu.rotation.x, V.namlu || 0, 9, dt); const dn = (d.hizO + (V.geriTep || 0) * 2) * dt * 4; E.p.tekerL.rotation.x += dn; E.p.tekerR.rotation.x += dn; const f = V.fitilN < 2 ? .75 : 1, k = V.yanik >= 1 ? max(.05, 1 - ara(V.t, 0, 1.05)) : f; E.p.fitil.scale.set(k, k, k); if (V.fitilN < 2 && V.hal === 'ev' && MV.rnd() < .3) ef('kivilcim', V.fitilV.x, d.y + 3, V.fitilV.z, { n: 1, boy: .35, renk: '#ff9a3a' }); }
    }
    /* çapa: sallanır, kopunca güm diye düşer */
    if (V.capa.visible) { const g = V.capa, m = EVY.gemi; if (V.capaDus) { V.capaDus += dt; g.position.y = max(2.55, g.position.y - V.capaDus * 14 * dt); g.scale.setScalar(max(.01, .62 * (1 - ara(V.capaDus, .9, 1.4)))); if (V.capaDus > 1.4) g.visible = false; } else { const guc = V.tut ? .12 : 1; V.capaV += (-V.capaA * 5.5 - V.capaV * .8) * dt; V.capaA += V.capaV * dt; const sal = sin(z * 1.6) * .28 * guc; V.capaX = yak(V.capaX, (sal + kis(V.capaA, -.5, .5)) * 1.6, 9, dt); g.position.set(2.55, m[1] + 2.15 + c.by + V.evY, m[2] + 1.15); g.rotation.z = kis(sal + V.capaA, -.7, .7); g.scale.setScalar(max(.01, .98 * V.evB)); } }
    /* dalga */
    if (V.dalgaVar) { const w = V.dalga, m = d.alan; if (!(d.s && d.s.ad === 'dalga') && !(V.hal === 'sek')) { V.dalgaY = (V.dalgaY || 0) - dt * 4; if (V.dalgaY < -2.4) V.dalgaVar = 0; } if (V.hal === 'sek' || du === 'zayif') { V.dalgaZ += dt * 8; if (V.dalgaZ > m.z + m.r + 5) V.dalgaVar = 0; } const y = SAVAS.yerY(m.x, m.z) + V.dalgaY + .05 * sin(z * 9); w.L.visible = w.R.visible = true; w.L.scale.y = w.R.scale.y = 1.3; w.R.position.set(V.bosluk + 1.5, y, V.dalgaZ); w.L.position.set(V.bosluk - 1.5, y, V.dalgaZ); if (MV.rnd() < .5) ef('toz', V.bosluk + (MV.rnd() < .5 ? -1 : 1) * (1.8 + MV.rnd() * 5), y + 1.9, V.dalgaZ + .7, { n: 2, boy: .4, renk: '#e8fbff' }); } else V.dalga.L.visible = V.dalga.R.visible = false;
  }

  /* ---------- tanım ---------- */
  const EVAD = ['fici', 'top', 'gemi'];
  const evreBasla = n => d => { Object.assign(HED, D0); V.zip = V.kkZ = V.kkDon = V.kkSav = V.kkY = 0; V.titre = 0; V.evDik = 0; V.kkB = 1; V.sapkaB = 1; V.sapkaY = 0; V.vurulan = 0; V.dersT = 0; V.yardimR = 0; V.yardimSn = 0; V.kacHiz = HIZ + (n - 1) * .22; V.yavas = 1; V.gemX = -.6; V.firil = 0; V.kacSay = 0; evKur(d, EVAD[n - 1]); hal('ev'); bekle(d); V.dalgaBek = ZAMAN.t + 8; V.ilkDalga = n === 3; V.ikili = false; V.dalgaSoz = false; V.yanik = 0; };
  const gecis = n => ({ sure: 3.4, f(d, p, dt) { // çıplak hoplaya hoplaya geri gider, bakınır, kumdan yeni evi çıkar
    if (V.gecN !== n) { V.gecN = n; hal('gecis'); evGizle(); V.cember = 0; V.gx = d.x; V.gz = d.z; V.yan = 0; V.evR = [0, 0, 0]; halkaVer('hF', 0, 0, 0); halkaVer('hI', 0, 0, 0); Object.assign(HED, D0); ses('gulme', { guc: .6 }); }
    const q = yum(0, .40, p), m = d.alan; d.x = kar(V.gx, m.x, q); d.z = kar(V.gz, m.z - (n === 3 ? 1.9 : 1.4), q); d.yon += SAVAS.sar((p < .4 ? PI * .75 : 0) - d.yon) * min(1, dt * 7);
    if (p < .4) { V.zip = abs(sin(p * 40)) * .5; V.yuz = 'bagir'; poz({ pop: 1.12, br: 2.35, kr: -2.35, bx: .1, kx: .1, sy: PI * .8, ay: 4 }); } else { const r = ara(p, .4, 1); poz({ ay: 1, bx: -.15, kx: -.15, kr: 0, br: 0 }); girF(d, r, EVAD[n - 1]); } if (p >= 1) V.gecN = 0; } });

  tanim = DEV.tanim('kabuk', {
    ad: 'Kaptan Kabuk', can: 800, r: 1.45, boy: 3.1, hiz: 2, muzik: 'dev_koy', sozler: { gelis: 'kabuk_gel', ders: 'kabuk_ders', yenildi: 'kabuk_dost' },
    async kur(d) {
      const K = window.KABUK; V = d.veri = { hal: 'ev', t: 0, z: 0, ev: {}, c: Object.assign({}, D0), tahta: [], kalan: 12, evR: [0, 0, 0], evY: 0, evX: 0, evZ: 0, evB: 1, capaA: 0, capaV: 0, capaX: 0, gulleI: 0, vurulan: 0, yardimR: 0, yardimSn: 0, kacHiz: HIZ, dalgaY: -3, dalgaZ: 0, saskin: 0, yuz: 'dur' };
      V.pv = new THREE.Group(); d.grup.add(V.pv); V.kk = d.kk = K.yengec(); V.pv.add(V.kk.grup);
      { const p = V.kk.p; ['L', 'R'].forEach((s, i) => { const u = p['goz' + s], w = new THREE.Vector3(...[i ? -.46 : .46, 2.42, .66]); ['goz' + i, 'kas' + i].forEach(a => { const b = p[a]; b.position.copy(b.userData.ilk).add(p.govde.userData.ilk).sub(w); u.add(b); b.userData.ilk.copy(b.position); }); }); } // göz bebekleri sapın ucunda: sap dönünce göz de döner
      await MV.nefes(); for (const a of EVAD) { V.ev[a] = K[a](); V.pv.add(V.ev[a].grup); await MV.nefes(); } V.capa = K.capa(); V.pv.add(V.capa); DEVORTAK.seyrek([V.pv]); evGizle();
      V.gulle = [0, 1, 2, 3, 4, 5].map(() => K.gulle()); V.fincan = K.fincan(); V.semsiye = K.semsiye(); V.dalga = { R: K.dalga(15), L: null }; const l = new THREE.Group(); V.dalga.L = l; const ic = K.dalga(15); ic.scale.x = -1; ic.traverse(o => { if (o.isMesh) { o.material = o.material.clone ? o.material : o.material; } }); l.add(ic); await MV.nefes();
      V.fitilV = parca('fitil'); V.ipV = parca('ip'); d.sekti = () => { V.evSars = 1; if (V.ad === 'top' && V.hal === 'ev') { const e = SAVAS.sar(d.yon - d.hedef.yon), y = e >= 0 ? 1 : -1; if (d.durum !== 'saldiri') d.yon += y * .34; V.saskin = .25; } }; // topa vurdukça fırıldak gibi döner: fitil yaklaşır
    },
    sahne(d) { d.sahneGrup.add(V.dalga.L, V.dalga.R, V.fincan, V.semsiye); V.fincan.visible = V.semsiye.visible = V.dalga.L.visible = V.dalga.R.visible = false; SAVAS.ekle(V.fitilV); SAVAS.ekle(V.ipV); tanim.serbest = false; V.isikYok = false; V.bitis = 0; V.matr = false; V.dus0 = OYUNCU.dusme; V.dalgaVar = 0; evKur(d, 'fici'); V.gelis = 0; V.gecN = 0; V.pvDon = 0; V.fincanli = false; V.kam = 0; V.kl = 0; },
    gelis: { sure: 5, f(d, p, dt) {
      /* kumda masum bir fıçı… gözler çıkar, bakınır, şapkasını takar, hop diye yürür */
      if (d.gelisSn < 2) { if (V.kam) { V.kam = 0; KAMERA.cerceve(null); } V.evDik = 0; V.sapkaB = 1; V.kkB = 1; V.zip = sin(PI * p) * 1.4; Object.assign(HED, D0); poz({ pop: .55, bx: -1.2, kx: -1.2 }); V.yuz = 'sevinc'; return; }
      const m = d.alan; d.yon = 0; d.z = m.z - 1.2; if (!V.gelis && KAMERA.cerceve && !V.kam) { V.kam = 1; KAMERA.cerceve({ x: m.x, z: d.z + .3, boy: 7.6, sure: .5 }); } if (p > .9 && V.kam) { V.kam = 0; KAMERA.cerceve(null); } const dik = 1 - geri(ara(p, .74, .86)); V.evDik = (-PI / 2 + .62) * dik; V.evY = -.68 * dik; V.evZ = 1.12 * dik; V.evSars = p < .12 && p > .06 ? .6 : V.evSars; if (p > .06 && p < .08) ses('vurAhsap', { guc: .4, ara: .5 });
      const g = geri(ara(p, .14, .27)), s = ara(p, .70, .86); Object.assign(HED, D0); V.zip = -2.5 * (1 - g) * (1 - s) + .18 * (1 - s) + sin(PI * s) * 1.3; V.c.ay = HED.ay = s > .3 ? 1 : .01; poz({ pop: .5 }); { const b = max(.3, ara(p, .74, .82)); V.kk.p.biyikL.scale.setScalar(b); V.kk.p.biyikR.scale.setScalar(b); } V.kk.p.kolB.scale.setScalar(max(.01, ara(p, .74, .82))); V.kk.p.kolK.scale.setScalar(max(.01, ara(p, .74, .82)));
      const bak = p < .33 ? 0 : p < .43 ? 1 : p < .53 ? -1 : 0; HED.sy = bak * .8; V.kk.yuz.bak(bak, 0); V.yuz = p < .56 ? 'saskin' : p < .86 ? 'hinzir' : 'kizgin'; if (p > .33 && p < .53 && abs(p % .1 - .035) < .004) ses('zipla', { guc: .3, hiz: 1.6, ara: .2 });
      const h = ara(p, .56, .66); V.sapkaB = h > 0 ? 1 : .01; V.sapkaY = (1 - h * h) * 3; if (h >= 1 && !V.gelis) { V.gelis = 1; d.ezik = .5; ses('tak', { guc: 1 }); } if (s >= 1 && V.gelis === 1) { V.gelis = 2; d.ezik = .8; d.sarsinti(5); ses('vurAgir', { guc: 1 }); ses('homur', { guc: 1 }); ef('toz', d.x, d.y + .2, d.z, { n: 14, boy: .8 }); }
      if (p > .88) { const q = ara(p, .88, .98); poz({ bx: -1.6 * sin(PI * q), kx: -1.6 * sin(PI * q), ba: abs(sin(q * PI * 3)), ka: abs(sin(q * PI * 3)), gx: -.15 }); if (abs(q % .33 - .16) < .05) ses('sek', { guc: .5, ara: .15 }); }
      if (p >= 1) { V.sapkaY = 0; V.evY = V.evZ = V.evDik = 0; V.zip = 0; V.kk.yuz.bak(0, 0); V.kk.p.kolB.scale.setScalar(1); V.kk.p.kolK.scale.setScalar(1); }
    } },
    evreler: [
      { bit: .667, basla: evreBasla(1), guncelle, gez: gez.fici, gecis: gecis(2), saldirilar: [kiskac(), yankos] },
      { bit: .333, basla: evreBasla(2), guncelle, gez: (d, dt) => gez[V.ad](d, dt), gecis: gecis(3), saldirilar: [gulle, kiskac({ don: 1.6, menzil: [0, 3.8], bekle: 2.6, agirlik: 1 }), yankos] },
      { bit: 0, basla: evreBasla(3), guncelle, gez: (d, dt) => gez[V.ad](d, dt), saldirilar: [dalga, yandan, yaslan, kiskac({ kosul: () => V.ad === 'fici' }), yankos] }
    ],
    /* kendi hatası: evi dağılır, bu kez kaçamaz */
    kendi(d) { if (V.hal !== 'ev' || !/^(gez|acik)$/.test(d.durum)) return false; V.matr = true; V.kacSay++; d.kapali = false; d.dokunulmaz = false; pop(d, 8); V.yere = true; return true; },
    canlan, vuruldu(d, o) {
      if (V.hal === 'ev') { if (V.ad === 'fici') { const g = o.yoldas ? o.guc * .3 : o.guc; ficiVur(d, { guc: g, yon: o.yon }); o.guc = .01; return true; } return false; } if (V.hal !== 'ciplak') return false; DEVORTAK.buyu(d, o); const ev = tanim.evreler, bit = ev[d.evre - 1].bit, ust = d.evre > 1 ? ev[d.evre - 2].bit : 1, taban = (V.kacSay < 2 ? bit + (ust - bit) * .45 : bit) * d.canMax; if (V.kacSay < 2 && d.can - o.guc * 2 < taban && !KAYIP.bayrak.bitir) { o.guc = max(.01, (d.can - taban) / 2); if (d.t > 3.5) d.zayifSn = min(d.zayifSn, d.t + .7); }
      if (V.saskin < .1) V.saskin = .3; ef('patla', d.x, d.y + 1.6, d.z, { tur: 'yildiz', n: 4, boy: .5 }); d.ezik = .7; return true;
    },
    yardim(d, n) { V.yardimSn = .2 * n; if (n >= 2) { V.kacHiz = 3; V.yardimR = .45; V.yavas = .6; } if (n >= 3 && V.hal === 'ev') { const f = () => { if (!V || V.hal !== 'ev') return; if (V.ad === 'fici') ficiVur(d, { guc: 60, yon: 0 }); else if (V.ad === 'top') { V.fitilN = min(V.fitilN, 1); } else V.ipN = min(V.ipN, 1); }; if (window.YOLDAS && YOLDAS.simdi && YOLDAS.emir) try { YOLDAS.emir('dev', { x: d.x, z: d.z, r: d.r, yap: f }); } catch (e) { f(); } else f(); } },
    /* deneme oyuncusu: fikri oynar */
    oto(d) {
      const o = OYUNCU; if (V.dalgaVar && d.s && d.s.ad === 'dalga' && V.dalgaZ < o.z + .6) return { x: V.bosluk, z: o.z, yakin: .4, vur: false }; if (V.hal === 'sek' || V.hal === 'gir') return { x: o.x, z: o.z, vur: false };
      const v = V.hal === 'ev' && V.ad === 'top' ? V.fitilV : V.hal === 'ev' && V.ad === 'gemi' && !V.kopuk ? V.ipV : null; if (!v) { if (V.hal === 'ev' && V.ad === 'gemi') return { x: V.dalgaVar ? V.bosluk : d.alan.x, z: d.alan.z + 2, vur: false }; const u = Math.hypot(d.x - o.x, d.z - o.z); return { x: d.x, z: d.z, yakin: d.r + 1.1, vur: u < d.r + 2 }; }
      const u = Math.hypot(v.x - o.x, v.z - o.z); let x = v.x, z = v.z; if (V.ad === 'top') { const a0 = Math.atan2(o.x - d.x, o.z - d.z), a1 = d.yon + PI, e = SAVAS.sar(a1 - a0); if (abs(e) > .6) { const a = a0 + kis(e, -.7, .7); x = d.x + sin(a) * 3.3; z = d.z + cos(a) * 3.3; } } else { z += .9; } return { x, z, yakin: .5, vur: u < 2.1 };
    },
    bitiris: { sure: 6.2, f(d, p, dt) {
      const m = d.alan, t = p * 6.2, ST = 3.3; if (!V.bitis) { V.bitis = 1; hal('bitis'); evGizle(); V.gx = d.x; V.gz = d.z; V.yan = 0; tanim.serbest = true; halkaVer('hF', 0, 0, 0); halkaVer('hI', 0, 0, 0); Object.assign(HED, D0); V.fincan.visible = true; V.dalgaVar = min(V.dalgaVar, 1); }
      const tx = m.x + 1, tz = m.z - .6;
      if (t < ST) { const q = yum(0, 1, t); d.x = kar(V.gx, tx, q); d.z = kar(V.gz, tz, q); d.yon += SAVAS.sar((t < 1 ? 0 : t < 2.2 ? PI * .82 : .15) - d.yon) * min(1, dt * 9); const f = V.fincan; // minicik fincana popo sığmaz
        f.scale.setScalar(.95 * geri(ara(t, .2, .6))); f.position.set(d.x - sin(d.yon) * 1.45, d.y, d.z - cos(d.yon) * 1.45); f.rotation.set(0, t, 0);
        if (t < 1) { V.yuz = 'uzgun'; V.zip = abs(sin(t * 12)) * .3; poz({ ay: 3, pop: 1.1, sy: 0, br: 2.3, kr: -2.3 }); } else if (t < 2.2) { const b = abs(sin((t - 1) * PI * 2.5)); V.zip = b * .8; V.yuz = 'kizgin'; poz({ pop: 1.12, sy: PI * .85, bx: -.9, kx: -.9, gx: -.12 }); if (b < .15 && !V.pk) { V.pk = 1; d.ezik = .6; ses('sek', { guc: .8, hiz: 1.4 }); f.scale.multiplyScalar(1.15); } if (b > .5) V.pk = 0; }
        else { const h = ara(t, 2.2, 2.7); V.zip = 0; f.position.set(d.x + sin(d.yon) * .1, d.y + kar(0, 3.62, geri(h)) + .02 * sin(t * 8), kar(d.z - 1.4, d.z - .1, h)); f.rotation.set(PI * h, 0, .16 * h); f.scale.setScalar(.95); V.sapkaB = 1 - ara(h, .3, .8); if (h >= 1 && V.bitis === 1) { V.bitis = 2; ses('tak', { guc: 1 }); d.ezik = .4; } V.yuz = h < 1 ? 'dur' : 'sevinc'; poz({ sy: 0, bx: h < 1 ? -1.6 : -.2, kx: h < 1 ? -1.6 : -.2, br: h < 1 ? .9 : .3, kr: h < 1 ? -.9 : -.3, gz: h >= 1 ? sin(t * 9) * .08 : 0 }); }
        if (t > 1.6) { const ox = tx - 1.9, oz = tz + 1.2; OYUNCU.kilitle && !V.kl && (V.kl = 1, OYUNCU.kilitle(true), OYUNCU.koy(ox, oz, Math.atan2(tx - ox, tz - oz))); }
        if (t > 3.0 && V.bitis === 2) { V.bitis = 3; OYUNCU.anim && OYUNCU.anim('vur3'); ses('savur', { guc: 1 }); } }
      else { if (V.bitis < 4) { V.bitis = 4; KAMERA.cerceve && KAMERA.cerceve({ x: m.x + 3, z: m.z - m.r * 1.12, boy: 14.5, sure: .5 }); V.sx = d.x; V.sz = d.z; ZAMAN.don(.12); ZAMAN.yavas(.35, .35); d.sarsinti(6); ses('vurAgir', { guc: 1 }); ses('vurAhsap', { guc: 1, hiz: .8 }); ef('patla', d.x - .6, d.y + 1.3, d.z + .5, { boy: 1.8, renk: '#ffe27a', n: 16 }); V.sek3 = 0; }
        /* denizde taş gibi üç kez seker */
        const q = ara(t, ST, 5.3), B = [0, .46, .68, .86, 1.001], n = q < .46 ? 0 : q < .68 ? 1 : q < .86 ? 2 : 3, k = (q - B[n]) / (B[n + 1] - B[n]), u = q * (m.r + 7.2), h = [3.4, 1.8, 1.1, .5][n]; V.yuz = 'sersem'; d.x = V.sx + u * .30; d.z = V.sz - u * .95; const deniz = SAVAS.yerY(m.x, m.z) - (u > m.r ? .5 : 0); V.pvDon = q * PI * 6; d.ucusY = deniz + h * 4 * k * (1 - k) - d.y; poz({ bz: .8, kz: -.8, ay: 3, pop: 1.1 });
        if (n > V.sek3) { V.sek3 = n; ses('su', { guc: 1, hiz: 1 + n * .15 }); ef('patla', d.x, deniz + .3, d.z, { tur: u > m.r ? 'su' : 'kaya', renk: u > m.r ? undefined : '#e8cd98', n: 14, boy: 1.2 }); ef('halka', d.x, deniz + .1, d.z, { boy: 2, yatik: true, renk: '#ffffff' }); }
        V.fincan.position.set(d.x, d.y + d.ucusY + 3.5, d.z); V.fincan.rotation.set(PI, V.pvDon, .2); if (q >= 1) { if (V.bitis === 4) { V.bitis = 5; ses('su', { guc: 1, hiz: .7 }); ef('patla', d.x, deniz + .3, d.z, { tur: 'su', n: 20, boy: 1.8 }); V.isikYok = true; V.isS = window.EFEKT && EFEKT.isikSut ? EFEKT.isikSut(nok(d.x, deniz, d.z), '#ffe27a', { sure: 5, boy: 4 }) : null; ses('esyaNadir', { guc: 1 }); } V.kkB = .01; V.fincan.visible = false; const y = ara(t, 5.3, 6.2); ef('kivilcim', d.x, deniz + .4 + y * 2.4, d.z, { n: 2, boy: .6, renk: '#ffe27a' }); }
      }
    } },
    dostluk: { sure: 5, f(d, p, dt) {
      const m = d.alan, t = p * 5; if (V.bitis < 6) { V.bitis = 6; KAMERA.cerceve && KAMERA.cerceve(null); V.kkB = 1; d.ucusY = 0; V.pvDon = 0; d.olcek = .66; d.x = m.x; d.z = m.z - m.r - 1; V.sapkaB = 1; Object.assign(HED, D0); V.kl = 0; OYUNCU.kilitle && OYUNCU.kilitle(false); ef('patla', d.x, d.y + .4, d.z, { tur: 'su', n: 14, boy: 1.2 }); ses('su', { guc: .8 }); }
      const hx = kis(OYUNCU.x + (OYUNCU.x > m.x ? -3.2 : 3.2), m.x - 4, m.x + 4), hz = kis(OYUNCU.z - .4, m.z - 4, m.z + 3), q = yum(0, 1.5, t); if (t < 1.5) { d.x = kar(m.x, hx, q); d.z = kar(m.z - m.r - 1, hz, q); V.hx = hx; V.hz = hz; V.zip = abs(sin(t * 11)) * .35; poz({ ay: 3 }); V.yuz = 'uzgun'; } else { d.x = V.hx; d.z = V.hz; V.zip = 0; poz({ ay: .5 }); }
      d.yon += SAVAS.sar((t < 1.5 ? .2 : .1) - d.yon) * min(1, dt * 7);
      const s = V.semsiye; if (t > 1.7) { s.visible = true; const a = geri(ara(t, 1.7, 2.4)); s.position.set(d.x + .1, d.y + .35 + (1 - min(1, a)) * 3, d.z - 1.25); const k = geri(ara(t, 1.95, 2.6)); s.scale.set(.86 * max(.15, k), .92, .86 * max(.15, k)); s.rotation.set(-.62, 0, .10); s.children[0].rotation.y = s.children[1].rotation.y = t * .5; if (V.bitis === 6 && t > 2.1) { V.bitis = 7; ses('tak', { guc: 1 }); ses('gulme', { guc: .7 }); d.ezik = .5; ef('konfeti', d.x, d.y + 3, d.z, { n: 30 }); ef('kalp', d.x, d.y + 2.4, d.z); } poz({ pop: .9, bx: -1.35, br: -1.0 + sin(t * 9) * .15, ba: .5 + .4 * sin(t * 9), kx: -1.2, kr: sin(t * 6) * .5, gz: sin(t * 4) * .08 }); V.yuz = 'sevinc'; V.zip = abs(sin(t * 6)) * .15; }
    } },
    bosalt(d) { SAVAS.cikar(V.fitilV); SAVAS.cikar(V.ipV); halkaVer('hF', 0, 0, 0); halkaVer('hI', 0, 0, 0); if (V.serit) V.serit.bitir(); V.serit = null; for (const a of EVAD) V.ev[a].bosalt(); if (V.isS && V.isS.bitir) V.isS.bitir(); },
    bilgi() { return { hal: V.hal, ev: V.ad, evCan: Math.round(V.evCan), fitil: V.fitilN, ip: V.ipN }; }
  });
})();
