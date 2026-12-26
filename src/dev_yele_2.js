/* Bilge Yele karşılaşması: "Üç heykelden hangisi gerçek?" (PLAN §3.7). Beden dev_yele.js, iskelet dev.js. Sahibi: s_yele.
   Üç aslan: G.L[0..2]; 0 hep gerçek (d.h), 1-2 kopya. Yerleri G.yer[aslan]=kürsü no (evre 1-2) ya da dokuma yolu (evre 3).
   Akış (G.hal): gizle (eğilip yer değiştirirler) → [karis: üç kap oyunu] → ara (ipucu yinelenir; vurunca doğru mu?) → bul (zayıf an) → ruzgar (2. evreden sonra sayfa üfler) → tas (yine heykel olur) → …
   d.x,d.z aranırken ortada durur: ne kamera ne mini harita gerçeği ele verir. */
(function () {
  'use strict';
  const ZR = () => !!(window.ZORLUK && ZORLUK.zorMu);   // zor (yetişkin) kipi: sayılar anında okunur, oyun ortasında değişebilir
  const PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, hyp = Math.hypot, kis = MV.kis, yum = MV.yum, KAR = (a, b, k) => a + (b - a) * k;
  const S = .7, KB = 1.06 * S, KY = 2.05, NK = 16, GECE = new THREE.Color('#7c86dc'), P = { x: 0, y: 0, z: 0 }, v3 = new THREE.Vector3();
  let G = null;
  const ses = (a, o) => SAVAS.ses(a, o), ef = (ad, x, y, z, o) => { if (window.EFEKT && EFEKT[ad]) { P.x = x; P.y = G.Y + y; P.z = z; EFEKT[ad](P, o); } };
  const bilbo = (ad, v) => { if (window.YOLDAS && YOLDAS.simdi) try { YOLDAS.emir(ad, v); } catch (e) { KAYIP.hata('yele.yoldas', e); } };
  const an = (k, ne, f) => { if (ne && !G.an[k]) { G.an[k] = 1; f(); } };
  function hal(a) { G.hal = a; G.t = 0; G.an = {}; }
  const cr = r => (x, y, z, a, b, c, k) => k.set(r);

  /* ---------- uçan kitap: iki yarım kapak, menteşesi ortada; kapanınca düşen kitap olur ---------- */
  function kitapGeo() { const K = SEKIL.kutu; return SEKIL.birlestir([{ g: K(.62, .07, .86, .03), konum: [.31, 0, 0], renk: '#fff', tur: 'kumas' }, { g: K(.1, .09, .5, .02), konum: [.5, -.02, 0], renk: '#ffcf70', tur: 'metal', cizgi: 0 }]); }
  const sayfaGeo = () => SEKIL.birlestir([{ g: SEKIL.kutu(.54, .11, .74, .02), konum: [.28, .08, 0], renk: '#fff4dc' }, ...[-.22, -.08, .06, .2].map((z, i) => ({ g: SEKIL.kutu(.36 - i % 2 * .1, .02, .04, .005), konum: [.28, .14, z], renk: '#c9a27a', cizgi: 0 }))]);
  function kitaplar() {
    const geo = kitapGeo(), R = ['#3fa89a', '#d8604a', '#5a7ad0', '#e0a040', '#a874d0'], n = NK * 2, a = new THREE.InstancedMesh(geo, SEKIL.malzeme({}), n), k = new THREE.InstancedMesh(SEKIL.cizgiGeo(geo), SEKIL.cizgi(3), n), sg = sayfaGeo(), sf = new THREE.InstancedMesh(sg, SEKIL.malzeme({}), n), g = new THREE.Group(), M = new THREE.Matrix4(), T = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3(), p = new THREE.Vector3(); g.add(a, k, sf); sf.frustumCulled = a.frustumCulled = k.frustumCulled = false;
    const L = []; for (let i = 0; i < NK; i++) { L.push({ i, on: 0, x: 0, y: 0, z: 0, yon: 0, eg: 0, ac: 0, ol: 1 }); const c = new THREE.Color(R[i % 5]); a.setColorAt(i * 2, c); a.setColorAt(i * 2 + 1, c); }
    return { g, L, al() { return L.find(b => !b.on) || null; }, yaz() { let say = 0; for (const b of L) { if (b.on) say++; T.compose(p.set(b.x, b.y, b.z), q.setFromEuler(e.set(b.eg, b.yon, 0, 'YXZ')), s.setScalar(b.on ? b.ol : 0)); for (let j = 0; j < 2; j++) { M.makeRotationFromEuler(e.set(0, j ? PI : 0, b.ac * (j ? 1 : 1), 'YXZ')).premultiply(T); a.setMatrixAt(b.i * 2 + j, M); k.setMatrixAt(b.i * 2 + j, M); sf.setMatrixAt(b.i * 2 + j, M); } } g.visible = say > 0; sf.instanceMatrix.needsUpdate = a.instanceMatrix.needsUpdate = k.instanceMatrix.needsUpdate = true; }, bosalt() { a.dispose(); k.dispose(); sf.dispose(); geo.dispose(); sg.dispose(); } };
  }
  /* ay ışığı ve gerçeğin gölgesi (yalnız 3. evre) */
  function yerIsik(renk, frag) { const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { a: { value: 0 }, r: { value: new THREE.Color(renk) } }, vertexShader: 'varying vec2 q; void main(){ q=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'uniform float a; uniform vec3 r; varying vec2 q; void main(){ float k; ' + frag + ' if(k<.004) discard; gl_FragColor=vec4(r,k*a);\n#include <colorspace_fragment>\n}' })); m.rotation.x = -PI / 2; m.visible = false; m.renderOrder = 3; return m; }

  /* ---------- kurma ---------- */
  function yeniG(d) {
    G = d.G = { d, L: [], Y: 0, hal: 'bekle', t: 0, an: {}, T: 0, yer: [1, 0, 2], x: [0, 0, 0], z: [0, 0, 0], cuk: 0, ine: 0, gece: 0, vs: 0, yanT: 0, ipT: 0, ipSay: 0, bulSay: 0, uy: 0, yarT: 0, rv: null, dus: [], suru: [], sal: [0, 0, 0], dokT: 0, dok: [0, 1, 2], ort: null };
    for (let i = 0; i < 3; i++) { const h = YELE.olustur({ heykel: true, kaide: true }), k = h.parca.kaide; k.removeFromParent(); k.scale.setScalar(S); h.grup.scale.setScalar(S); d.sahneGrup.add(h.grup, k);
      const v = { tur: 'heykel', takim: 'dusman', devMi: true, cubuksuz: true, x: 0, z: 0, r: 2.0, boy: 5, can: 1e6, canMax: 1e6, sabit: true, agir: 1, dokunulmaz: true, ses: 'vurTas', durum: 'gez', renkVur: '#fff0c8', kk: h.parca.kukla, vurul(o) { if (o.yoldas || o.kaynak !== OYUNCU || G.hal !== 'ara') return false; G.vs |= 1 << i; return true; } };
      G.L.push({ i, h, k, v, ez: 0, ezV: 0, yaw: 0 }); }
    d.sisOto = false; d.gecilir = true; /* aranırken d boş yerde durur: görünmez duvar olmasın, aslanların kendisi zaten çarpılır */ d.h = G.L[0].h; d.kk = null; d.parla = k => { const q = d.h.parca.kukla; if (q && q.renk) q.renk('#ffffff', k * .7); };
    G.kit = kitaplar(); G.ay = yerIsik('#a9b8ff', 'k=pow(max(0.,1.-length(q)),1.3);');
    G.gol = yerIsik('#120c3a', 'vec2 p=vec2(abs(q.x),q.y); float yl=.44+.035*sin(atan(q.x,q.y+.18)*13.); float d=length(q-vec2(0.,-.18))-yl; d=min(d,length(p-vec2(.27,-.60))-.13); d=min(d,length((q-vec2(0.,.42))*vec2(1.,.75))-.40); d=min(d,abs(length(q-vec2(.50,.42))-.26)-.05+step(q.x,.5)*.4); k=smoothstep(.05,-.05,d);'); // yele, iki kulak, gövde, kıvrık kuyruk
    G.ort2 = new THREE.Mesh(new THREE.PlaneGeometry(90, 90), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, blending: THREE.MultiplyBlending, premultipliedAlpha: true, color: '#ffffff', fog: false })); G.ort2.rotation.x = -PI / 2; G.ort2.renderOrder = 2; G.ort2.visible = false; d.sahneGrup.add(G.kit.g, G.ort2, G.ay, G.gol); G.kit.yaz(); const bos = new THREE.Object3D(); d.grup.add(bos);
  }
  const genis = () => MV.en / MV.boy, tel = () => genis() > 1.75; // tel: yatay telefon; düğmeler sağda çok yer tutar, aslanlar sola kayar
  function kursu(n, o) { const a = genis() < 1; o.x = G.X + (a ? 0 : tel() ? -2.9 : -.7) + (n - 1) * (a ? 4.35 : tel() ? 4.45 : 4.75); o.z = G.Z + (a ? (n === 1 ? -5.3 : -2.4) : (n === 1 ? -4.0 : -3.4)); return o; }
  const K0 = { x: 0, z: 0 }, K1 = { x: 0, z: 0 };
  function dokuma(n, o) { const a = G.dokT * .40 + n * PI * 2 / 3, e = genis() < 1 ? 3.6 : tel() ? 4.3 : 5.0; o.x = G.X - (e > 4 ? tel() ? 2.5 : .8 : 0) + e * sin(a); o.z = G.Z - 2.9 + 2.5 * cos(a); o.yaw = kis(Math.atan2(cos(a) * e, -sin(a) * 2.5), -1.0, 1.0); return o; }
  /* bakış: üç aslanın yüzü de her zaman mini haritanın, düğmelerin ve sis çubuğunun dışında; Feza yürürken yalnız hafifçe kayar */
  const CER = { x: 0, y: 0, z: 0, boy: 17, sure: .9 };
  function kamera(d) { const a = genis(), dik = a < 1, u = OYUNCU, bul = d.durum === 'zayif' || d.durum === 'bitiris'; CER.x = G.X + (dik ? 0 : tel() ? 2.8 : .95) + kis(u.x - G.X, -7, 7) * (dik ? .16 : .08) + (bul && !tel() ? (gx() - G.X) * (dik ? .3 : .08) : 0); CER.z = G.Z + (dik ? -2.7 : tel() ? -1.8 : -1.5) + kis((u.z - G.Z - 1) * .32, -1, 1.7); CER.y = G.Y; CER.boy = dik ? 18.5 : 17.4; CER.sure = .9; KAMERA.cerceve(CER); }
  const gx = () => G.x[0], gz = () => G.z[0];
  function orta(d) { const a = genis() < 1; d.x = G.X + (a ? 0 : tel() ? 7 : 1); d.z = G.Z - (a ? 8 : 3.6); } // aslanlar mini haritanın, dik ekranda sis çubuğunun altında kalmasın: bakış biraz sağa / geriye kayar
  function dizil() { for (let i = 0; i < 3; i++) { kursu(G.yer[i], K0); G.x[i] = K0.x; G.z[i] = K0.z; } }
  function karistirYer(farkli) { const e = G.yer[0], R = G.d.rnd; let n = 0; do { for (let i = 2; i > 0; i--) { const j = Math.floor(R() * (i + 1)), q = G.yer[i]; G.yer[i] = G.yer[j]; G.yer[j] = q; } } while (farkli && G.yer[0] === e && n++ < 12); G.dok = G.yer.slice(); }
  function tasla(l, sn) { l.h.heykel(true, sn || .5); l.h.hedef('elR', null); l.yaw = 0; }

  /* ---------- ipucu: göz kırpar → kuyruğu oynar → mırlar ---------- */
  function ipucu(d) {
    const h = d.h, g = d.yardimDuzey; G.ipSay++; G.ipZ = G.t;
    if (d.evre === 1 || g >= 2) { h.belirti('goz', .95); h.nokta('gozluk', v3); ef('kivilcim', v3.x, v3.y - G.Y + .1, v3.z + .6, { n: 9, boy: 1.1, renk: '#ffd23a' }); ef('halka', v3.x, v3.y - G.Y, v3.z + .6, { boy: 1.7, renk: '#ffe27a', sure: .7, kalin: .09 }); ses('tik', { guc: .9, hiz: 1.3 }); }
    if (d.evre === 2 || g >= 2) { h.belirti('kuyruk', 1.5); h.nokta('kuyruk', v3); ef('kivilcim', v3.x, v3.y - G.Y, v3.z + .3, { n: 6, boy: .6, renk: '#8ff0d0' }); ses('hop', { guc: .35, hiz: 1.5 }); }
    if (d.evre === 3) { h.belirti('burun', 1); G.mir = 1.5; ses('murr', { guc: 1 }); }
  }
  function mirAdim(dt) { if (!(G.mir > 0)) return; G.mir -= dt; if ((G.mirV = (G.mirV || 0) - dt) < 0) { G.mirV = .38; ef('halka', gx(), .25, gz() + 1.2, { boy: 3.0, yatik: true, renk: '#ffe08a', sure: .8, kalin: .08 }); d3(); } }
  function d3() { const r = G.d.rnd; ef('kivilcim', gx() + (r() - .5) * 4, .4 + r(), gz() + 2.0, { n: 3, boy: .4, renk: '#fff0b0' }); }

  /* ---------- doğru / yanlış ---------- */
  function buldu(d) {
    const l = G.L[0]; G.bulSay++; G.eb++; G.yanlis = 0; hal('bul'); G.can0 = d.can; d.x = gx(); d.z = gz() + (d.evre === 3 ? .4 : 0); d.vx = d.vz = 0; d.yon = 0; suruSil(); yagmurSil();
    l.h.heykel(false, .45); l.ezV = 7; if (d.evre === 3) { l.h.poz('sevin'); l.h.hal('sevinc'); } else l.h.poz('sersem'); l.h.isikla(.5);
    for (let k = 0; k < 4; k++) ef('kazi', gx() + (k - 1.5) * .9, 1.4 + k % 2 * 1.6, gz() + 1.9, { n: 6, boy: 1.0, renk: '#e8e2f0' }); ef('halka', gx(), 2.6, gz() + 1.6, { boy: 3.2, renk: '#ffe08a' }); ses('kirik', { guc: .9 }); ses('s_yele', { guc: .9 }); KAMERA.it && KAMERA.it(5, .16);
    d.zayif(5.5); SAVAS.ses('seviye', { guc: .4 }); if (!G.zayifSoz) { G.zayifSoz = 1; d.soyle('yele_zayif', { oncelik: 1 }); } if (G.el) { G.el.bitir && G.el.bitir(); G.el = null; } if (G.bilboda) { G.bilboda = 0; bilbo('sevin'); }
  }
  function yanlis(d, i) { // kitap yağmuru: gülünç, can götürmez, iter (zorda beş kitap ve değen can götürür)
    const l = G.L[i]; G.yanT = 1.5; G.yanlis = (G.yanlis || 0) + 1; l.ezV = -8; l.sal = 1; l.h.belirti('gozluk', 1.2); ses('boing', { guc: .9 }); ses('gulme', { guc: .5, hiz: 1.2 }); ef('tink', G.x[i], 2.4, G.z[i] + 2, { boy: 1 }); d.tokezledi(); G.ipT = min(G.ipT, 1.5);
    const u = OYUNCU, a = d.rnd() * 6, zr = ZR(); for (let k = 0; k < (zr ? 5 : 3); k++) { const r = k ? 1.7 + (k > 2 ? .9 : 0) : 0, x = u.x + sin(a + k * 2.4) * r, z = u.z + cos(a + k * 2.4) * r, sn = zr ? .72 + k * .16 : .95 + k * .22; G.dus.push({ x, z, r: 1.1, t: 0, sn, b: G.kit.al(), i: ISARET.goster({ tur: 'daire', x, z, r: 1.1, anlam: 'kac', sure: sn, dolar: true }) }); const b = G.dus[G.dus.length - 1].b; if (b) { b.on = 1; b.ol = 1.5; b.ac = 1.35; b.yon = a + k; b.eg = 0; b.x = x; b.z = z; b.y = G.Y + 12; } }
  }
  function yagmurSil() { G.dus.forEach(q => { if (q.b) q.b.on = 0; if (q.i) q.i.bitir(); }); G.dus.length = 0; }
  function yagmur(dt) {
    for (let k = G.dus.length - 1; k >= 0; k--) { const q = G.dus[k], b = q.b; q.t += dt; const p = q.t / q.sn;
      if (p < 1) { if (b) { b.y = G.Y + .3 + 11 * (1 - p * p); b.yon += dt * 5; } }
      else { if (!q.v) { q.v = 1; if (q.i) q.i.bitir(); q.i = null; ses('tak', { guc: .8 }); ef('toz', q.x, .1, q.z, { n: 7, boy: .5, renk: '#fff2d4' }); ef('yaprak', q.x, .5, q.z, { n: 5, boy: .9, renk: '#fff2d4' }); const u = OYUNCU, dx = u.x - q.x, dz = u.z - q.z, m = hyp(dx, dz); if (m < q.r + .2 && u.durum !== 'dusuk' && u.durum !== 'tasin' && u.durum !== 'sahne') { const a = m > .1 ? Math.atan2(dx, dz) : 0; if (ZR()) u.vurul({ guc: 1, itme: 0, yon: a, kaynak: G.d }); if (u.durum !== 'dusuk') u.tasi({ x: kis(u.x + sin(a) * 1.6, G.X - 6.5, G.X + 6.5), z: kis(u.z + abs(cos(a)) * 1.6 + .4, G.Z - 2, G.Z + 6), yay: .9, sn: .45 }); } }
        const w = q.t - q.sn; if (b) { b.y = G.Y + .25 + abs(sin(w * 9)) * .5 * max(0, 1 - w * 2); b.ol = 1.5 * (1 - yum(.6, .85, w)); b.ac = 1.35 - 1.25 * yum(0, .3, w); } if (w > .85) { if (b) b.on = 0; G.dus.splice(k, 1); } } }
  }

  /* ---------- kitap sürüsü ---------- */
  function suruBasla(d, n) { G.sr = []; for (let j = 0; j < n; j++) { const u = OYUNCU, a = j ? G.sr[0].a + PI / 2 : [-1, 1][Math.floor(d.rnd() * 2)] * (PI / 2 - .5 * d.rnd()), x = u.x - sin(a) * 6, z = u.z - cos(a) * 6; G.sr.push({ a, x, z, i: ISARET.goster({ tur: 'cizgi', x, z, yon: a, boy: 12, en: 1.6, anlam: 'kac', sure: d.uyariSn, dolar: true }) }); }
    for (let k = 0; k < n * 6; k++) { const b = G.kit.al(); if (!b) break; const s = G.sr[k % n]; b.on = 1; b.ol = 0; b.s = s; b.g = Math.floor(k / n) * .75; b.e = ((k * 7) % 5 - 2) * .26; b.h = 1.0 + ((k * 3) % 4) * .28; b.f = k * 1.7; b.yon = s.a; b.eg = 0; G.suru.push(b); } suruYaz(0, 0); }
  function suruYaz(p, on) { for (const b of G.suru) { const s = b.s, u = -1.2 - b.g + on * 17.5; b.ol = min(1, p * 3) * .95; const uu = on ? u : -1.2 - b.g * .6; b.x = s.x + sin(s.a) * uu + cos(s.a) * b.e; b.z = s.z + cos(s.a) * uu - sin(s.a) * b.e; b.y = G.Y + b.h + (on ? 0 : 1.2 * (1 - p)) + .15 * sin(G.T * 6 + b.f); b.ac = .25 + .65 * sin(G.T * (on ? 26 : 15) + b.f); b.eg = on ? .15 : -.25; } }
  function suruSil() { G.suru.forEach(b => { b.on = 0; }); G.suru.length = 0; if (G.sr) G.sr.forEach(s => { if (s.i) s.i.bitir(); s.i = null; }); G.sr = null; }
  const KITAP = n => ({ ad: 'kitap', menzil: [0, 40], uyari: 1.15, sure: .75, acik: .1, bekle: 2.4, don: 0, ses: 'kagit', kosul: () => G.hal === 'ara', basla(d) { d.uyariSn += G.uy; suruBasla(d, Math.min(2, n + (ZR() ? 1 : 0))); }, uyar(d, p) { suruYaz(p, 0); }, yap(d, p) {
    if (d.ilk && G.sr) { G.sr.forEach(s => { if (s.i) s.i.bitir(); s.i = null; }); ses('fuu', { guc: .8 }); } suruYaz(1, p); if (!G.sr) return; if (!d.vurdu) for (const s of G.sr) { const u = kis(p * 17.5 - 1, .1, 12); if (d.vurKutu({ bicim: { tur: 'cizgi', x: s.x + sin(s.a) * max(0, u - 2.5), z: s.z + cos(s.a) * max(0, u - 2.5), yon: s.a, boy: min(2.5, u), en: 1.5 }, guc: 1, itme: 1.2, agir: false }) > 0) { d.vurdu = true; break; } } }, bitir() { suruSil(); } });
  /* ---------- pati: gerçeğin önüne sokulana taş patisiyle pat; nereden geldiği de ipucudur ---------- */
  const PATI = { ad: 'pati', menzil: [0, 40], agirlik: 3, uyari: 1.15, sure: .35, acik: .7, bekle: 4, don: 0, kosul: () => G.hal === 'ara' && G.t > 3 && hyp(OYUNCU.x - gx(), OYUNCU.z - gz()) < 5.2,
    isaret: Object.assign(d => { const a = kis(Math.atan2(OYUNCU.x - gx(), OYUNCU.z - gz()), -.9, .9), m = kis(hyp(OYUNCU.x - gx(), OYUNCU.z - gz()), 2.9, 3.9); G.px = gx() + sin(a) * m; G.pz = gz() + cos(a) * m; return { tur: 'daire', x: G.px, z: G.pz, r: 2.0 }; }, { sabit: true }),
    basla(d) { d.uyariSn += G.uy; d.h.poz('saldiri1_hazir', .7); d.h.hedef('elR', null); d.h.belirti('burun', 1); }, yap(d, p) { const l = G.L[0]; if (d.ilk) { d.h.poz('saldiri1_vur', .2); d.h.hedef('elR', v3.set((G.px - gx()) / S, .5 - KB * (1 - G.ine) / S, (G.pz - gz()) / S)); } if (!d.vurdu && p > .45) { d.vurdu = true; d.vurKutu({ bicim: { tur: 'daire', x: G.px, z: G.pz, r: 2.0 }, guc: 1, itme: 1.8 }); ses('vurAgir', { guc: 1 }); KAMERA.it && KAMERA.it(5, .16); ef('toz', G.px, .1, G.pz, { n: 12, boy: .7 }); ef('halka', G.px, .2, G.pz, { boy: 2.3, yatik: true, renk: '#fff2d4' }); l.ezV = 3; } }, bitir(d) { if (G.hal === 'ara') tasla(G.L[0], .1); } };
  /* ---------- sayfa rüzgârı: toparlanınca harf ve sayfa üfler ---------- */
  const RUZGAR = { ad: 'ruzgar', uyari: 1.2, sure: .7, acik: .35, bekle: 0, don: 2.2, kilit: .55, kosul: () => false, isaret: { tur: 'yay', r: 6.6, aci: 1.25 }, basla(d) { d.uyariSn += G.uy; d.h.poz('saldiri3_hazir'); }, uyar(d) { d.yon = kis(d.yon, -1.1, 1.1); }, yap(d, p, dt) {
    if (d.ilk) { d.h.poz('saldiri3_vur'); ses('fuu', { guc: 1, hiz: .8 }); } const a = d.yon + (d.rnd() - .5) * 1.1, m = 1.8 + p * 4.6; ef('yaprak', d.x + sin(a) * m, .9, d.z + cos(a) * m, { n: 3, boy: .9, renk: '#fff2d4' }); if (!d.vurdu && p > .1) d.vurdu = d.vurKutu({ bicim: { tur: 'yay', x: d.x, z: d.z, yon: d.yon, r: 1.8 + min(1, p * 1.5) * 4.8, aci: 1.2 }, guc: 1, itme: 2.4 }) > 0; } };

  /* ---------- evre döngüsü ---------- */
  function evreBasla(d) { G.uy = 0; G.yarT = 0; G.eb = 0; d.dokunulmaz = true; orta(d); d.yon = 0; const l = G.L; l.forEach(q => tasla(q, .3)); if (d.evre < 3) hal(d.evre === 1 ? 'gizle' : 'karis'); else hal('gizle'); G.vs = 0; }
  const DEGIS = [[0, 2], [0, 1], [1, 2]];
  function guncelle(d, dt) {
    G.t += dt; const T = G.t, e = d.evre; if (G.yanT > 0) G.yanT -= dt; if (G.hal !== 'ara') { d.araT = max(d.araT, .9); G.vs = 0; } d.dokunulmaz = !(d.durum === 'zayif' || G.hal === 'ruzgar');
    if (G.hal === 'gizle') { // üçü birden pat diye çömelir, başka yerde kalkar
      G.cuk = yum(0, .28, T) * (1 - yum(.55, .85, T)); an('puf', T > .2, () => { ses('puf', { guc: .8 }); for (let i = 0; i < 3; i++) ef('puf', G.x[i], 1.2, G.z[i] + 1.4, { renk: '#d9c2ff', boy: 1.7 }); }); an('yer', T > .4, () => { karistirYer(e === 1); orta(d); if (e < 3) dizil(); }); an('kalk', T > .6, () => { ses('hop', { guc: .6, hiz: .8 }); G.L.forEach(q => { q.ezV = 4; }); });
      if (T > .95) { G.cuk = 0; araBasla(d); }
    } else if (G.hal === 'karis') { // üç kap oyunu
      an('goster', T > .15, () => { d.h.belirti('kuyruk', 1.3); d.h.belirti('goz', 1); d.h.nokta('kuyruk', v3); ef('kivilcim', v3.x, v3.y - G.Y, v3.z + .3, { n: 10, boy: .8, renk: '#8ff0d0' }); ef('halka', gx(), 2.6, gz() + 1.6, { boy: 3, renk: '#8ff0d0' }); orta(d); });
      const n = G.karN = G.karN || (3 + (G.eb ? 1 : 0) + (ZR() ? 2 : 0)), sn = (ZR() ? .78 : 1.1) + (d.yardimDuzey ? .25 : 0) - min(ZR() ? .16 : .24, G.eb * .12), t = T - 1.5, k = Math.floor(t / sn);
      if (t >= 0 && k < n) { if (G.karK !== k) { G.karK = k; let c, z = 0; do { c = DEGIS[Math.floor(d.rnd() * 3)]; } while (c === G.sonC && z++ < 9); if (k === 0 && G.yer[0] !== c[0] && G.yer[0] !== c[1]) c = DEGIS.find(q => q.includes(G.yer[0])); G.sonC = c; G.ka = G.yer.indexOf(c[0]); G.kb = G.yer.indexOf(c[1]); G.kc = c; ses('tasgul', { guc: .55, hiz: 1.2 }); G.L[G.ka].ezV = G.L[G.kb].ezV = -3; }
        const p = yum(0, .9, (t - k * sn) / sn), A = kursu(G.kc[0], K0), B = kursu(G.kc[1], K1), y = sin(PI * p), oa = abs(G.kc[0] - G.kc[1]) > 1 ? 1.35 : 1; G.x[G.ka] = KAR(A.x, B.x, p); G.z[G.ka] = KAR(A.z, B.z, p) + 2.3 * y * oa; G.x[G.kb] = KAR(B.x, A.x, p); G.z[G.kb] = KAR(B.z, A.z, p) - 1.9 * y * oa; if ((G.tozT = (G.tozT || 0) - dt) < 0) { G.tozT = .12; ef('toz', G.x[G.ka], .1, G.z[G.ka] + 1.9, { n: 2, boy: .4 }); }
        if (t + dt >= (k + 1) * sn) { const q = G.yer[G.ka]; G.yer[G.ka] = G.yer[G.kb]; G.yer[G.kb] = q; dizil(); ses('tak', { guc: .7 }); G.L[G.ka].ezV = G.L[G.kb].ezV = 3; } }
      else if (t >= 0) { G.karN = 0; G.karK = -1; dizil(); araBasla(d); }
    } else if (G.hal === 'ara') {
      if ((G.ipT -= dt) <= 0) { ipucu(d); G.ipT = d.yardimDuzey >= 2 ? 2 : ZR() ? 4 : 2.8; }
      an('ders', e === 1 && G.bulSay === 0 && G.ipSay >= 1 && T > 1.7, () => { d.ders('ders', { ok: () => G.bulSay > 0, sn: 7 }); }); an('el', e === 1 && G.bulSay === 0 && G.ipSay >= 2 && window.ISARET && ISARET.el && T > 5.5, () => { G.el = ISARET.el(gx() + .9, gz() + 2.9, { tur: 'vur', y: G.Y + 1.4 }); });
      if (G.vs) { const s = G.vs; G.vs = 0; if (s & 1) buldu(d); else if (G.yanT <= 0) yanlis(d, s & 2 ? 1 : 2); }
      if (G.hal === 'ara' && d.yardimDuzey >= 3) { G.yarT -= dt; if (G.yarT <= 0) { G.yarT = 15; G.bilT = 6; d.soyle && ses('feza_ay', { guc: 0 }); } if (G.bilT > 0) { G.bilT -= dt; if ((G.bilV = (G.bilV || 0) - dt) < 0) { G.bilV = 1.2; G.bilboda = 1; bilbo('git', { x: gx() + 1.5, z: gz() + 3.0, yon: PI, hiz: 5 }); } } else if (G.bilboda) { G.bilboda = 0; bilbo('izle'); } }
    } else if (G.hal === 'bul') {
      const pay = d.canMax / 3; if (d.durum === 'zayif') { if (G.can0 - d.can > pay * (e === 1 ? .46 : .27) && d.t < d.zayifSn - .3) d.t = d.zayifSn - .3; }
      else if (d.durum === 'gez') { G.L[0].h.isikla(0); if (e > 1) { hal('ruzgar'); d.x = gx(); d.z = gz(); d.saldir('ruzgar', true); } else tasOl(d); }
    } else if (G.hal === 'ruzgar') { G.L[0].yaw = d.yon; if (d.durum === 'gez' && T > .3) tasOl(d); }
    else if (G.hal === 'tas') { if (T > .8) hal(e === 2 ? 'karis' : 'gizle'); }
    mirAdim(dt);
  }
  function tasOl(d) { hal('tas'); tasla(G.L[0], .55); d.yon = 0; ses('tasgul', { guc: .4, hiz: 1.6 }); }
  function araBasla(d) { hal('ara'); G.vs = 0; G.ipSay = 0; G.ipT = d.evre === 1 ? .6 : d.evre === 2 ? 1.6 : 1.0; d.araT = ZR() ? .7 : d.evre === 1 && !G.bulSay ? 4.2 : 1.7; G.oto = null; }

  /* ---------- her adım: yerler, taş kürsüler, gece ---------- */
  function canlan(d, dt) {
    if (!G || G.d !== d) return; G.T += dt; { const h = d.durum === 'bitiris' ? .33 * (1 - d.p) : d.durum === 'gecis' ? 1 - d.evre / 3 : 1 - (d.evre - 1) / 3; d.sisK += (h - d.sisK) * min(1, dt * 2.5); } const bit = d.durum === 'bitiris', hedIne = d.evre === 3 && d.durum !== 'gelis' ? 1 : 0; G.ine += kis(hedIne - G.ine, -dt * 1.2, dt * 1.2); const gh = d.evre === 3 && !bit && d.durum !== 'gelis' ? (G.hal === 'bul' ? .3 : 1) : 0; G.gece += kis(gh - G.gece, -dt * 1.1, dt * .9);
    const e3 = d.evre === 3 && !bit; if (e3 && G.hal === 'ara') G.dokT += dt * (ZR() ? 1.5 : G.bulSay > 5 ? 1.15 : 1);
    G.L.forEach((l, i) => {
      const h = l.h, g = h.grup; l.ezV += (-l.ez * 210 - l.ezV * 11) * dt; l.ez += l.ezV * dt; if (l.sal > 0) l.sal = max(0, l.sal - dt * 1.4);
      if (e3) { const o = dokuma(G.dok[i], K0), k = min(1, dt * (G.hal === 'gizle' && G.cuk > .8 ? 60 : 5)); if (/^(bul|ruzgar)$/.test(G.hal)) { const q = min(1, dt * 3.5), a = genis() < 1; if (i) { G.x[i] += (G.X + (i === 1 ? -1 : 1) * (a ? 4.2 : 6) - .7 - G.x[i]) * q; G.z[i] += (G.Z - 5.6 - G.z[i]) * q; l.yaw *= 1 - q; } else { G.x[0] += (G.X - (tel() ? 3 : .5) - G.x[0]) * q; G.z[0] += (G.Z + (tel() ? 2.4 : a ? .6 : -.8) - G.z[0]) * q; d.x = G.x[0]; d.z = G.z[0] + .4; } } else { G.x[i] += (o.x - G.x[i]) * k; G.z[i] += (o.z - G.z[i]) * k; } if (h.tas > .9 && G.hal === 'ara') { l.yaw += (o.yaw - l.yaw) * min(1, dt * 4); if (h.pozAd !== 'yuru') { h.poz('yuru'); h.hedef('_', null); } h.yuruHiz = .62; h.bak(G.X, G.Y + 3, G.Z + 12); } else if (i && h.pozAd === 'yuru' && G.hal !== 'ara') { h.poz('heykel'); h.hedef('_', null); } }
      const yat = i === 0 ? G.yat || 0 : 0; if (i === 0) { const hy = d.evre === 3 && G.hal === 'bul' && d.durum === 'zayif' ? 1 : 0; G.yat = yat + kis(hy - yat, -dt * 3, dt * 3.2); }
      if (i === 0 && bit) { /* bitiris.f yürütür */ } else { const c = G.cuk, ez = kis(l.ez, -.5, .5) * .35, y2 = MV.yum(0, 1, yat); g.position.set(G.x[i] + (l.sal ? sin(G.T * 38) * .1 * l.sal : 0), G.Y + KB * (1 - G.ine) + y2 * .75 + sin(PI * y2) * .9, G.z[i] + y2 * .9); g.rotation.set(-.92 * y2, l.yaw, l.sal ? sin(G.T * 19) * .05 * l.sal : 0); const s = S * (l.ol === undefined ? 1 : l.ol); g.scale.set(s * (1 - ez * .5 + c * .16), s * (1 + ez) * (1 - .9 * c), s * (1 - ez * .5 + c * .16)); }
      l.k.position.set(G.x[i], G.Y + KB - G.ine * (KB + .25), G.z[i]); l.k.visible = G.ine < .99; l.v.x = G.x[i]; l.v.z = G.z[i] + .2; l.v.y = G.Y; l.v.dokunulmaz = G.hal !== 'ara'; h.sis(.6 * d.sisK); h.guncelle(dt);
    });
    yagmur(dt); G.kit.yaz(); d.r = 2.0; kamera(d);
    /* kürsünün içinden, aslanın üstünden geçilmez; arkalarına dolanılmaz */
    const u = OYUNCU; if (d.durum !== 'gelis' && !bit && u.durum !== 'tasin') { const r = KY + .36; for (let i = 0; i < 3; i++) { const dx = u.x - G.x[i], dz = u.z - G.z[i]; if (G.ine < .5) { if (abs(dx) < r && abs(dz) < r) { if (dz > -.5 && r - dz < r - abs(dx) + 1.2) u.z = G.z[i] + r; else u.x = G.x[i] + (dx < 0 ? -r : r); } } else { const m = hyp(dx, dz) || 1; if (m < 1.9) { u.x = G.x[i] + dx / m * 1.9; u.z = G.z[i] + dz / m * 1.9; } } } const z0 = G.Z - (d.evre === 3 ? 5.5 : 2.2); if (u.z < z0) u.z = z0; }
  }
  KAYIP.sistem('yeleGece', { sira: 27, guncelle(dt) { // dev.js'ten sonra: gölgeyi yalnız gerçeğe ver, geceyi boya
    const d = G && G.d; if (!d || !window.DEV || DEV.simdi !== d) return; const n = G.gece; if (G.ort) MV.ortam.value.copy(G.ort).lerp(GECE, n * .62);
    if (d.durum !== 'bitti' && window.EFEKT && EFEKT.golge) { EFEKT.golge('dev', null); if (n < .5) for (let i = 0; i < 3; i++) if (G.ine > .5) EFEKT.golge('yl' + i, G.x[i], G.z[i], 1.9 * (1 - n)); }
    G.ay.visible = G.gol.visible = G.ort2.visible = n > .02; G.ort2.position.set(G.X, G.Y + .04, G.Z); G.ort2.material.color.setRGB(1 - .74 * n, 1 - .68 * n, 1 - .34 * n); if (n > .02) { G.ay.position.set(G.X, G.Y + .05, G.Z - 1.5); G.ay.scale.set(10.5, 9, 1); G.ay.material.uniforms.a.value = .34 * n; const m = G.mir > 0 ? .06 * sin(G.T * 40) : 0; G.gol.position.set(G.x[0], G.Y + .07, G.z[0] + 2.1); G.gol.scale.set(2.5 * (1 + m), 3.2 * (1 + m), 1); G.gol.material.uniforms.a.value = .72 * n * (1 - G.cuk); }
  } });

  DEV.tanim('yele', {
    ad: 'Bilge Yele', can: 1600, r: 2.0, boy: 5.4, muzik: 'dev_kitap', serbest: true, sozler: { gelis: 'yele_gel', ders: 'yele_ders', evre2: 'yele_2', evre3: 'yele_3' },
    kur(d) { yeniG(d); }, isit(d) { return [d.sahneGrup]; },
    sahne(d) { G = d.G; G.X = d.alan.x; G.Z = d.alan.z; G.Y = SAVAS.yerY(G.X, G.Z); G.ort = MV.ortam ? MV.ortam.value.clone() : null; G.bulSay = 0; G.gece = G.ine = G.cuk = 0; G.yat = 0; G.hal = 'gelis'; G.an = {}; G.L.forEach(l => { SAVAS.ekle(l.v); l.v.devMi = true; l.ol = 1; }); karistirYer(); dizil(); if (KAMERA.genis) KAMERA.genis(genis() < 1 ? 18 : 17, 1); },
    gelis: { sure: 4.4, f(d, p, dt) { orta(d); d.ucusY = 0; const T = p * 4.4;
      G.L.forEach((l, i) => { const t0 = .1 + G.yer[i] * .35; l.ol = yum(t0, t0 + .3, T) || .001; an('c' + i, T > t0, () => { l.ezV = 5; ses('tasgul', { guc: .5, hiz: 1 + i * .1 }); ef('puf', G.x[i], 1.2, G.z[i] + 1.4, { renk: '#d9c2ff', boy: 1.6 }); }); });
      an('kokla', T > 1.0, () => bilbo('git', { x: gx() + .6, z: gz() + 2.7, yon: PI, hiz: 6 })); an('burun', T > 2.1, () => { d.h.belirti('burun', 1.0); d.h.belirti('yele', 1); });
      an('hapsu', T > 3.0, () => { ses('hapsu', { guc: 1 }); G.L[0].ezV = 9; d.h.belirti('gozluk', 1); d.h.belirti('goz', .7); d.h.nokta('burun', v3); ef('yaprak', v3.x, v3.y - G.Y, v3.z + .8, { n: 14, boy: 2.2, renk: '#fff2d4' }); ef('patla', v3.x, v3.y - G.Y, v3.z + .8, { boy: 1.2, renk: '#fff2d4', n: 12 }); KAMERA.it && KAMERA.it(4, .15); bilbo('anim', { ad: 'sasir', sure: 1.1 }); }); an('don', T > 4.1, () => bilbo('izle')); } },
    evreler: [
      { bit: .66, saldirilar: [KITAP(1), PATI], basla: evreBasla, guncelle, gez() { }, gecis: { sure: 1.9, f: gecis } },
      { bit: .33, saldirilar: [KITAP(1), PATI, RUZGAR], basla: evreBasla, guncelle, gez() { }, gecis: { sure: 2.2, f: gecis } },
      { bit: 0, saldirilar: [KITAP(2), RUZGAR], basla: evreBasla, guncelle, gez() { } }],
    canlan,
    vuruldu(d, o) { if (d.durum === 'zayif') { G.L[0].ezV = o.agir ? 6 : 3.5; if (d.evre === 3) { ses('gulme', { guc: .5, hiz: .8, ara: .5 }); ef('kalp', gx(), 3, gz() + 1.5, { n: 1 }); } d.h.nokta('yele', v3); ef('sis', v3.x + (d.rnd() - .5) * 2, v3.y - G.Y - .6, v3.z + .6, { n: 2, boy: .8, sure: .9 }); } },
    yardim(d, n) { G.uy = .2; if (n >= 3) G.yarT = 0; },
    bitiris: { sure: 1.95, f(d, p, dt) {
      const l = G.L[0], g = l.h.grup; an('bb', !G.an.bb, () => { yagmurSil(); suruSil(); G.hal = 'son'; G.y0 = G.yat || 0; g.removeFromParent(); d.x = gx(); d.z = gz(); d.yon = 0; d.grup.add(g); l.h.isikla(.8); G.cuk = 0; l.h.heykel(false, .2).poz('sevin'); ses('s_yele', { guc: 1 }); for (let i = 1; i < 3; i++) { ef('puf', G.x[i], 2, G.z[i] + 1, { renk: '#ffe9b8', boy: 2.2 }); ef('yaprak', G.x[i], 2.6, G.z[i] + 1, { n: 14, boy: 2.4, renk: '#fff2d4' }); } bilbo('izle'); });
      for (let i = 1; i < 3; i++) { G.L[i].ol = 1 - yum(.02, .2, p); G.L[i].h.grup.visible = p < .22; } const y = max(G.y0, 0) * (1 - yum(.5, .85, p)); g.rotation.set(-.92 * y, 0, 0); g.position.set(0, y * .75 + (p > .5 ? sin(PI * yum(.5, .85, p)) * .8 : 0), y * .9); g.scale.setScalar(S);
      an('kalp', p > .3, () => { ef('kalp', gx(), 4, gz() + 1.5, { n: 7, boy: .5 }); }); an('otur', p > .82, () => { ses('tak', { guc: .5 }); ef('toz', gx(), .1, gz() + 1.5, { n: 12, boy: .8 }); l.h.poz('dur'); l.h.hal('gulec'); l.h.isikla(.25); });
      if (p >= 1) { d.sisK = 0; l.h.sis(0); g.position.set(0, 0, 0); g.rotation.set(0, 0, 0); G.gece = 0; if (G.ort) MV.ortam.value.copy(G.ort); G.ay.visible = G.gol.visible = G.ort2.visible = false; G.kit.yaz(); G.L.forEach(q => SAVAS.cikar(q.v)); } } },
    bosalt(d) { const g = d.G; if (!g) return; KAMERA.cerceve(null); if (g.ort && DEV.simdi === d) MV.ortam.value.copy(g.ort); if (g.el && g.el.bitir) g.el.bitir(); g.dus.forEach(q => { if (q.i) q.i.bitir(); }); if (g.sr) g.sr.forEach(s => { if (s.i) s.i.bitir(); }); g.L.forEach(l => { SAVAS.cikar(l.v); l.h.bosalt(); }); g.kit.bosalt(); if (G === g) G = null; d.G = null; d.h = null; },
    bilgi() { return G ? { hal: G.hal, bul: G.bulSay, gercek: G.yer[0], ipucu: G.ipSay } : null; },
    /* deneme oyuncusu: ipucunu bekler, çocuk gibi bazen yanılır */
    oto(d) {
      if (!G) return null; if (d.durum === 'zayif') return { x: gx() + (OYUNCU.x > gx() ? .3 : -.3), z: gz() + (d.evre === 3 ? 2.6 : KY + .75), yakin: .7, vur: hyp(OYUNCU.x - gx(), OYUNCU.z - gz()) < 4 };
      if (G.hal !== 'ara') return { x: G.X, z: G.Z + (G.hal === 'ruzgar' ? 3.9 : 2.2), yakin: .8 }; const cocuk = !window.OTO || OTO.tip === 'cocuk'; if (G.yanT > 0 && G.yanlis) { G.oto = { i: 0 }; return { x: G.X, z: G.Z + 3, yakin: .6 }; }
      if (G.ipSay < 1 || G.t < (cocuk ? 1.7 : .9)) return { x: G.X, z: G.Z + 2.2, yakin: .8 }; if (!G.oto) G.oto = { i: d.rnd() < (cocuk ? .72 : .97) ? 0 : 1 + Math.floor(d.rnd() * 2) };
      const i = G.oto.i, x = G.x[i], z = G.z[i] + (d.evre === 3 ? 2.4 : KY + .75); return { x, z, yakin: .6, vur: hyp(OYUNCU.x - G.x[i], OYUNCU.z - G.z[i]) < 3.7 && abs(OYUNCU.x - G.x[i]) < 2.2 };
    }
  });
  /* lokma arası: gözünü ovuşturan aslan bir an sevinir, sonra yine taş kesilir */
  function gecis(d, p) { an('gb', G.hal !== 'gecis', () => { suruSil(); yagmurSil(); hal('gecis'); G.an.gb = 1; d.h.heykel(false, .2).poz('hatirla'); d.h.isikla(.6); ses('s_yele', { guc: .8 }); ef('sisCoz', gx(), 3.4, gz() + 1.5, { boy: 2.6 }); d.x = gx(); d.z = gz(); d.yon = 0; }); an('gt', p > .72, () => { d.h.isikla(0); tasla(G.L[0], .45); ses('tasgul', { guc: .5, hiz: 1.4 }); }); }
})();
