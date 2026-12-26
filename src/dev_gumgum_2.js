/* GÜMGÜM karşılaşması: "Yumruk saplanınca kolundan tırman". Sahibi: s_gumgum. Beden: dev_gumgum.js (GUMGUM).
   Çocuğun işi: parlayan ÇATLAK TAŞIN üstünde bekle, gölge büyüyünce kaç → yumruk çatlağa saplanır → bileğine değ, kılıç düğmesiyle halkadan halkaya zıpla → omuzdaki mor sis kristaline vur → kolu kaydırak olur.
   Evre 1 tek yumruk · evre 2 iki yumruk sırayla (aradan geç), tırmanırken kolunu kaşır (zıpla) · evre 3 iki kol birden saplanır, alkış; omuzdan burnuna, kristal taca.
   V.hal: null | 'sapli' (Feza'yı bekler) | 'hop' | 'kol' | 'vur' | 'kay'. Tırmanırken Feza'yı bu dosya taşır (OYUNCU.kilitle). */
(function () {
  'use strict';
  if (!window.DEV || !window.GUMGUM) return;
  const PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, hyp = Math.hypot, kis = MV.kis, yum = MV.yum, kar = MV.kar;
  const OLC = 1.12, BZ = -6.8, RY = 2.15, CAT = [[-3.7, .9], [0, 3], [3.7, .9]], CR = 1.55, VURUS = 18;   // VURUS: bir lokma için gereken kılıç vuruşu
  const v3 = (x, y, z) => new THREE.Vector3(x || 0, y || 0, z || 0), a1 = v3(), a2 = v3(), a3 = v3(), P = { x: 0, y: 0, z: 0 }, GO = { y: 0 }, BI = { tur: 'daire', x: 0, z: 0, r: 1, yon: 0, boy: 1, en: 1 }, HV = { L: v3(), R: v3() }, W = {}, TK = { guc: 0, yoldas: true, yon: 0, itme: 0, sersem: 0 };
  let d = null, V = null, h = null;
  /* emek: uğraşan (yürüyen ya da vuran) çocuk bir evrede uzun kalırsa yardım 0..1 usulca büyür; hiçbir şey yapmayana büyümez */
  const EMEK = { s: 0, b: 9, k: 0, e: 0 };
  function emekAdim(d, dt) {
    if (!/^(gez|uyari|saldiri|acik|zayif)$/.test(d.durum)) return; if (EMEK.e !== d.evre) { EMEK.s = EMEK.e && EMEK.s > 42 ? 14 : 0; EMEK.e = d.evre; }
    const g = window.GIRDI && GIRDI.yurume; EMEK.b = g && g.guc > .25 || OYUNCU.vurus ? 0 : EMEK.b + dt; if (EMEK.b < 2.5) EMEK.s += dt; if (window.ZORLUK && ZORLUK.yardim && !ZORLUK.yardim()) EMEK.s = 0; EMEK.k = kis((EMEK.s - 24) / 18, 0, 1);
  }
  const emekSil = () => { EMEK.s = EMEK.k = EMEK.e = 0; EMEK.b = 9; };
  const E = (ad, o) => { if (window.EFEKT && EFEKT[ad]) EFEKT[ad](P, o); }, koy = (x, y, z) => { P.x = x; P.y = y; P.z = z; }, koyV = v => koy(v.x, v.y, v.z), ses = (ad, guc, hiz) => SAVAS.ses(ad, { guc: guc || 1, hiz: hiz || 1, ara: .05 }), rnd = () => d.rnd();
  const yanSec = x => x >= d.alan.x ? 'L' : 'R', oteki = s => s === 'L' ? 'R' : 'L', kS = s => s === 'L' ? 1 : -1, yerde = () => d.y0;
  const uyK = () => (d.yardimDuzey > 0 ? 1.15 : 1) + .2 * EMEK.k, catR = () => CR * (d.yardimDuzey > 0 ? 1.3 : 1);
  /* el: dünya konumuna gönder (yayla gider) */
  function elKoy(s, x, y, z) { HV[s].set(x, d.y0 + y, z); h.hedef('el' + s, HV[s], true); }
  function elBirak() { h.hedef('elL', null); h.hedef('elR', null); }
  function poz(ad, sn, o) { h.poz(ad, sn, o); }
  /* yüzü hep ekranda kalsın: dövüşürken çömelir, başını öne eğer */
  const BV = v3(), GV = v3();
  function egik(dt) { const ac = /^(gez|uyari|saldiri|acik|zayif)$/.test(d.durum); if (!ac) { if (V.egik) { V.egik = 0; h.hedef('bas', null); h.hedef('govde', null); } return; } V.egik = 1; const T = V.T, sp = h.pozAd === 'sapli', k = kS(h.yan), cik = h.pozAd === 'saldiri1h' || h.pozAd === 'saldiri2h' ? .35 : 0; if (sp && V.hal && V.kasi) { BV.set(k > 0 ? -2.5 : 1.9, 5.15, 3.7); h.hedef('bas', BV); h.hedef('govde', null); return; } /* kolunu kaşırken başını yana çeker: eli yüzüne gelmesin */
    if (sp && V.hal) { h.hedef('bas', null); h.hedef('govde', null); return; }
    BV.set(sp ? -.6 * k : sin(T * .7) * .25, 4.95 + cik + sin(T * 1.3) * .07, 4.2 - cik); GV.set(sp ? .3 * k : 0, 2.05 + cik * .4, .45 - cik); h.hedef('bas', BV); h.hedef('govde', GV); }
  /* havadaki yumruk: başının yanında, ekranda görünür */
  function kaldir(s, dx) { a1.set((4.5 + (dx || 0)) * kS(s) + sin(V.T * 15) * .06, 6.3, 3.4).applyMatrix4(h.grup.matrixWorld); HV[s].copy(a1); h.hedef('el' + s, HV[s], true); }
  function yakinCat(x, z) { let en = 1e9, b = 0; for (let i = 0; i < 3; i++) { const u = hyp(d.alan.x + CAT[i][0] - x, d.alan.z + CAT[i][1] - z); if (u < en) { en = u; b = i; } } V.catU = en; return b; }
  function isKapat(iptal) { if (V.is1) { V.is1.bitir(iptal); V.is1 = null; } if (V.is2) { V.is2.bitir(iptal); V.is2 = null; } }

  /* ---------- görünüşler: çatlak taşlar, tırmanma halkaları, sis kristalleri ---------- */
  function catKur() {
    const g = new THREE.BufferGeometry(), p = [], u = [], n = [], ix = []; for (let i = 0; i < 3; i++) { [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(q => { p.push(CAT[i][0] + q[0] * 2.3, 0, CAT[i][1] + q[1] * 2.3); u.push(q[0] * 2.3, q[1] * 2.3); n.push(i); }); const b = i * 4; ix.push(b, b + 2, b + 1, b, b + 3, b + 2); }
    g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setAttribute('no', new THREE.Float32BufferAttribute(n, 1)); g.setIndex(ix);
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -20, uniforms: { t: { value: 0 }, r: { value: CR }, k: { value: v3(1, 1, 1) }, y: { value: v3() } },
      vertexShader: 'attribute float no; varying vec2 q; varying float vK,vY; varying float vN; uniform vec3 k,y; void main(){ q=uv; vN=no; vK=no<.5?k.x:no<1.5?k.y:k.z; vY=no<.5?y.x:no<1.5?y.y:y.z; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: `varying vec2 q; varying float vK,vY,vN; uniform float t,r;
        vec2 hs(vec2 p){ return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*4375.85); }
        void main(){ float l=length(q), ac=atan(q.y,q.x), R=r*(1.+.05*sin(ac*7.+vN*3.)+.035*sin(ac*13.)); float d=l-R; if(d>.42) discard;
          vec2 p=q*1.35+vN*9.; vec2 i=floor(p), f=fract(p); float a=9., b=9.; vec2 hc=vec2(0.); for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 g=vec2(float(x),float(y)), o=hs(i+g), w=g+o-f; float e=dot(w,w); if(e<a){ b=a; a=e; hc=i+g; } else if(e<b) b=e; }
          float cz=sqrt(b)-sqrt(a), ka=1.-smoothstep(.05,.11,cz), is=1.-smoothstep(.0,.34,cz); float s=hs(hc).x, nb=.72+.28*sin(t*2.6+vN*1.7);
          vec3 tas=mix(vec3(.50,.42,.66),vec3(.68,.58,.78),s); tas*=.93+.07*step(.12,cz); vec3 alt=vec3(1.,.66,.16);
          vec3 c=mix(tas,vec3(.27,.17,.36),ka*(1.-vK*.35)); c=mix(c,mix(alt,vec3(1.,.90,.55),ka),is*vK*nb*(.45+.55*ka)); 
          float kn=smoothstep(.0,-.10,d); c=mix(vec3(.30,.20,.42),c,smoothstep(-.02,-.12,d)); float hl=smoothstep(.10,.0,abs(d+.20))*vK*nb; c=mix(c,vec3(1.,.88,.46),hl*.8);
          float del=smoothstep(1.02,.72,l)*vY; c=mix(c,vec3(.22,.13,.34),del);
          float dis=(1.-smoothstep(.0,.42,d))*step(0.,d)*vK*nb*.42; float A=max(smoothstep(.03,-.02,d)*.96,dis); if(d>0.) c=alt; gl_FragColor=vec4(c,A);
          #include <colorspace_fragment>
        }` });
    const a = new THREE.Mesh(g, m); a.renderOrder = 2; a.frustumCulled = false; return a;
  }
  function halkaKur() { // altın basamak halkaları
    const m = new THREE.InstancedMesh(new THREE.TorusGeometry(.74, .10, 10, 34).rotateX(PI / 2), new THREE.MeshBasicMaterial({ color: '#ffd24a', transparent: true, opacity: .96, depthTest: true }), 4); m.frustumCulled = false; m.renderOrder = 7; m.count = 0; return m;
  }
  function kristalKur(boy) { // mor, pırıltılı sis kristali öbeği
    const g = new THREE.Group(), M = MV.boya({ isl: .75, renk: '#ffffff', u: { uP: { value: 0 }, uZ2: { value: 0 } }, desen: 'float ks1=fract(p.y*1.7+p.x*1.3-uZ2*.35); c=mix(vec3(.50,.26,.86),vec3(.90,.62,1.),smoothstep(.0,1.1,p.y)); c=mix(c,vec3(1.,.90,1.),smoothstep(.0,.06,ks1)*(1.-smoothstep(.10,.18,ks1))*.75); c=mix(c,vec3(1.,.86,.5),uP); duz=max(duz,.55+.45*uP);' });
    [[0, 0, 0, .50, 1.55, 0, 0], [.52, -.05, .12, .32, .95, .15, -.45], [-.50, -.05, .10, .30, .85, .15, .48], [.10, -.05, .44, .24, .62, .55, -.05]].forEach(a => { const k = new THREE.Mesh(SEKIL.kristal(a[3] * boy, a[4] * boy), M); k.position.set(a[0] * boy, a[1] * boy, a[2] * boy); k.rotation.set(a[5], 0, a[6]); try { MV.konturEkle(k, 3); } catch (e) { } g.add(k); });
    return { g, M, boy: 1, sars: 0, par: 0 };
  }
  /* şaşı bakış: iki gözün bebeği burnuna kayar */
  function sasiKur(m) { const U = { value: 0 }, es = m.onBeforeCompile, ak = m.customProgramCacheKey; m.onBeforeCompile = function (s, r) { es.call(m, s, r); if (s.fragmentShader.indexOf('bk.x-=sd*.07') < 0) return; s.uniforms.uSasi = U; s.fragmentShader = 'uniform float uSasi;\n' + s.fragmentShader.replace('bk.x-=sd*.07', 'bk.x-=sd*(.07+uSasi)'); }; m.customProgramCacheKey = () => 'gumSasi' + ak.call(m); m.needsUpdate = true; return U; }

  /* ---------- tırmanış ---------- */
  const basamak = () => d.evre === 3 ? 4 : 3;
  function yer(i, c) { // i. basamağın dünya konumu
    if (i <= 0) return h.nokta('kol0' + V.yan, c); if (i === 1) return h.nokta('kol2' + V.yan, c); if (i === 2) return h.nokta('omuz' + V.yan, c);
    c.set(0, .20, 2.02); h.parca.bas.updateWorldMatrix(true, false); return c.applyMatrix4(h.parca.bas.matrixWorld);   // burnunun üstü
  }
  function fezaKoy(x, y, z, yon) { const O = OYUNCU; O.x = x; O.y = y; O.z = z; O.vx = O.vz = 0; if (yon !== undefined) O.yon = yon; if (O.k) { O.k.grup.position.set(x, y, z); O.k.grup.rotation.y = O.yon; } }
  function saplandi(yan, x, z, cift) { // yumruk çatlağa girdi
    V.yan = yan; V.cift = cift; V.hal = 'sapli'; V.t = 0; V.sapSay++; V.bos = 0; V.sx = x; V.sz = z; V.cat = yakinCat(x, z); V.kir[V.cat] = 1; d.zayif(6 + (d.yardimDuzey > 1 ? 2 : 0) + 3 * EMEK.k); if (d._halka) { d._halka.bitir(true); d._halka = null; }
    ses('vurTas', 1, .55); ses('kirik', .7, .8); koy(x, yerde() + .3, z); E('patla', { tur: 'kaya', boy: 1.5, n: 14 }); E('altin', { boy: 1.2, n: 14 }); d.sarsinti(6);
    if (d.evre === 1 && V.sapSay <= 2) d.ders('zayif', { sn: 7, ok: () => V.hal === 'kol' && V.i > 0 }); else if (d.evre === 2 && V.sapSay2++ === 0) d.soyle('gumgum_zayif');
  }
  function bin() { V.hal = 'hop'; V.i = 0; hopla(0, .46, 1.25); OYUNCU.kilitle(true); V.binSay++; if (V.el) { V.el.bitir(); V.el = null; } }
  function hopla(i, sn, yay) { const O = OYUNCU; V.i = i; V.hal = 'hop'; V.t = 0; V.hs = sn || .5; V.hy = yay || 1.5; V.x0 = O.x; V.y0 = O.y; V.z0 = O.z; OYUNCU.anim('zipla', { cabuk: 1.2, gec: .04 }); ses('zipla', .8, 1 + i * .12); }
  function basiyor() { const T = GIRDI.tus, g = GIRDI.yurume; return T.kilic.yeni || T.y1.yeni || T.y2.yeni || T.y3.yeni || (T.kilic.basili || g && g.guc > .5) && V.t > .28; }
  function kay(sn) { if (V.hal === 'kay' || !V.hal || V.hal === 'sapli') return; V.hal = 'kay'; V.t = 0; V.ks = sn || 1.25; V.kasi = 0; V.x0 = OYUNCU.x; V.y0 = OYUNCU.y; V.z0 = OYUNCU.z; V.k0 = V.i >= 2 ? 1 : V.i === 1 ? .5 : .16; OYUNCU.anim('kay', { gec: .08, cabuk: .6 }); ses('ruzgar', .8, 1.5); ses('gulme', .7); if (window.ANLATICI && 0) return; }
  function inis() { V.hal = null; V.t = 0; if (d.durum === 'zayif') { d.t = 99; V.cek = 1; } const x = OYUNCU.x, z = OYUNCU.z; OYUNCU.kilitle(false); OYUNCU.koru(1.6); OYUNCU.vx = OYUNCU.vz = 0; koy(x, OYUNCU.y + .1, z); E('toz', { n: 9, boy: .5 }); ses('dusus', .5, 1.4); OYUNCU.anim('sevin1', { cabuk: 1.7 }); }
  function vurKristal() { // omuzda ya da burnunda: gerçek kılıç vuruşu
    const n = V.vs++ % 3, k = V.kr, O = OYUNCU; O.anim(n === 0 ? 'vur1' : n === 1 ? 'vur2' : 'vur3', { cabuk: 1.5, gec: .03 }); ses('savur', .8, 1 + n * .08); SAVAS.hilal({ x: O.x, y: O.y, z: O.z, h: 1, yon: O.yon, r: 1.9, ic: .42, aci: 2.6, ters: n % 2 ? -1 : 1, egim: n % 2 ? .12 : -.12, renk: '#ffd75a', sure: .27, guc: n === 2 ? 1 : .3, bagli: O }); V.vT = .12; V.agir = n === 2;
  }
  function kristalIsabet() {
    const k = V.kr; if (!k) return; k.dokunulmaz = false; BI.tur = 'daire'; BI.x = k.x; BI.z = k.z; BI.r = .3; W.kaynak = OYUNCU; W.takim = 'dost'; W.bicim = BI; W.guc = window.ESYA && ESYA.toplam && ESYA.toplam().guc || 10; W.itme = 0; W.agir = V.agir; W.zincir = V.vs % 3 + 1; W.bir = null; SAVAS.vur(W); k.dokunulmaz = true;
  }
  function tirman(dt) { // her adımda Feza'yı bedenin üstünde tutar
    const O = OYUNCU, son = basamak() - 1; V.t += dt; if (V.hal !== 'sapli' && d.durum === 'zayif') d.t = min(d.t, .4);
    if (V.hal === 'sapli') {
      if (d.durum !== 'zayif') { V.hal = null; V.cek = .01; return; } h.nokta('el' + V.yan, a1); let u = hyp(O.x - a1.x, O.z - a1.z); if (V.cift) { h.nokta('el' + oteki(V.yan), a2); const u2 = hyp(O.x - a2.x, O.z - a2.z); if (u2 < u) { u = u2; V.yan = h.yan = oteki(V.yan); } }
      if (V.t > .25 && /serbest|vurus|yetenek/.test(O.durum) && (u < 2.25 + 2.6 * EMEK.k && (GIRDI.yurume.guc > .3 || GIRDI.tus.kilic.basili) || u < 2.9 && GIRDI.tus.kilic.yeni)) bin(); return;
    }
    if (V.hal === 'hop') {
      const p = min(1, V.t / V.hs); yer(V.i, a1); const x = kar(V.x0, a1.x, p), y = kar(V.y0, a1.y, p) + 4 * V.hy * p * (1 - p), z = kar(V.z0, a1.z, p); fezaKoy(x, y, z, abs(a1.x - V.x0) + abs(a1.z - V.z0) > .4 ? Math.atan2(a1.x - V.x0, a1.z - V.z0) : O.yon);
      if (p >= 1) { V.hal = 'kol'; V.t = 0; h.sars(.35); koyV(a1); E('altin', { boy: .8, n: 9 }); E('halka', { boy: 1.3, yatik: true, renk: '#ffe27a' }); ses('kalp', .8, 1 + V.i * .18); O.anim('dur', { gec: .1 }); if (V.i === 1 && d.evre === 2 && !V.kasindi && EMEK.k < .5) { V.kasi = 2; V.kt = 0; V.kasindi = true; } if (V.i === son) { V.hal = 'vur'; V.vT = 0; V.vs = 0; V.gid = 0; V.vurSn = 5.6 + (d.yardimDuzey > 0 ? 1.6 : 0) + 2 * EMEK.k; V.kr = son === 3 ? V.krT : V.yan === 'L' ? V.krL : V.krR; if (d.evre === 3 && !V.sasiSoz) { V.sasiSoz = 1; ses('boing', .8); } } } return;
    }
    if (V.hal === 'kol') {
      yer(V.i, a1); let zy = 0; if (V.zip > 0) { V.zip -= dt; const q = 1 - max(0, V.zip) / .75; zy = 4 * 1.5 * q * (1 - q); } if (V.kasi) { kasin(dt, a1); if (V.hal !== 'kol') return; }
      yer(V.i + 1, a2); fezaKoy(a1.x, a1.y + zy, a1.z, Math.atan2(a2.x - a1.x, a2.z - a1.z)); if (V.kasi) { if (basiyor() && !(V.zip > 0)) { V.zip = .75; O.anim('zipla', { cabuk: 1, gec: .03 }); ses('zipla', .8, 1.2); } return; }
      if (basiyor() && V.t > .12 && !(V.zip > 0)) hopla(V.i + 1, V.i === 2 ? .6 : .5, V.i === 2 ? 1.9 : 1.6); else if (V.t > 9) kay(); return;
    }
    if (V.hal === 'vur') {
      yer(V.i, a1); const k = V.kr; O.yon = son === 3 ? PI : Math.atan2(k.x - a1.x, k.z - a1.z); fezaKoy(a1.x, a1.y, a1.z, O.yon); if (V.vT > 0 && (V.vT -= dt) <= 0) { kristalIsabet(); if (V.hal !== 'vur') return; } V.ara = (V.ara || 0) - dt; const T = GIRDI.tus; if (V.ara <= 0 && (T.kilic.yeni || T.kilic.basili || T.y1.yeni || T.y2.yeni || T.y3.yeni) && !(V.vT > 0)) { V.ara = .34; vurKristal(); }
      if (V.t > V.vurSn && !(V.vT > 0)) { ses('gulme', .9, .7); kay(); } return;
    }
    if (V.hal === 'kay') { // kolu kaydırak: vııı
      const p = min(1, V.t / V.ks), q = p * p * (1.6 - .6 * p); h.rampa(V.k0 * (1 - q), V.yan, a1); if (p < .3 && V.i > 2) { const e = yum(0, .3, p); a1.set(kar(V.x0, a1.x, e), kar(V.y0, a1.y, e) + sin(e * PI) * .8, kar(V.z0, a1.z, e)); } if (p > .82) { const e = (p - .82) / .18; h.nokta('el' + V.yan, a2); a1.x = kar(a1.x, a2.x + kS(V.yan) * -.4, e); a1.z = kar(a1.z, a2.z + 2.5, e); a1.y = kar(a1.y, SAVAS.yerY(a1.x, a1.z), e) + sin(e * PI) * .5; }
      const ya = Math.atan2(a1.x - O.x, a1.z - O.z); fezaKoy(a1.x, a1.y, a1.z, hyp(a1.x - O.x, a1.z - O.z) > .02 ? ya : O.yon); if (Math.floor(V.t * 22) !== Math.floor((V.t - dt) * 22)) { koy(a1.x, a1.y + .2, a1.z); E('kivilcim', { n: 3, boy: .5, renk: '#ffe27a' }); } if (p >= 1) inis();
    }
  }
  /* evre 2: öteki eliyle kolunu kaşır, el gelirken zıpla */
  function kasin(dt, f) {
    V.kt += dt; const s = oteki(V.yan), k = kS(s), S = 1.75, t = V.kt, yon = V.kasi === 2 ? 1 : -1;
    if (t < .95) elKoy(s, f.x + k * (yon > 0 ? 1.9 : 2.6 - .3 * sin(t * 9)) * yon, f.y - d.y0 + (yon > 0 ? 1.1 : 1.7) + sin(t * 10) * .12, f.z + (yon > 0 ? 2.0 : 1.1)); else elKoy(s, f.x + k * kar(2.6, -2.6, yum(.95, 1.4, t)) * yon, f.y - d.y0 + .55, f.z + .5);
    if (V.kUy !== V.kasi) { V.kUy = V.kasi; ses('uyari', .8, 1.1); if (window.ARAYUZ && ARAYUZ.parlat) ARAYUZ.parlat('kilic'); } if (Math.floor(t * 5) !== Math.floor((t - dt) * 5)) { koy(f.x, f.y + .1, f.z); E('halka', { boy: 1.2, yatik: true, renk: '#ffc06a' }); }
    if (t > 1.02 && t < 1.32 && !V.kdeg) { V.kdeg = true; const z = V.zip > 0 && V.zip < .69; ses('savur', .8, .7); if (!z) { V.kasi = 0; V.kasindi = false; h.hedef('el' + s, null); koy(f.x, f.y + .8, f.z); E('puf', { boy: .9, renk: '#d9b8ff' }); ses('boing', 1, 1.1); ses('gulme', .8, .8); d.tokezledi(); kay(1); return; } koy(f.x, f.y + 1.2, f.z); E('altin', { boy: .9, n: 8 }); ses('kalp', .9, 1.3); }
    if (t > S) { V.kt = 0; V.kdeg = false; if (--V.kasi <= 0) h.hedef('el' + s, null); }
  }

  /* ---------- saldırılar ---------- */
  function sinirla(o) { const a = d.alan; o.x = kis(o.x, a.x - 6.2, a.x + 6.2); o.z = kis(o.z, a.z - .8, a.z + 7.2); }
  function nisanAl(pay) { // gölge Feza'yı izler; çatlağa yakınsa çatlağın ortasına kayar
    if (d.kilitli) return; const i = yakinCat(d.nisan.x, d.nisan.z); sinirla(d.nisan); if (V.catU < catR() + (pay || .5)) { d.nisan.x = d.alan.x + CAT[i][0]; d.nisan.z = d.alan.z + CAT[i][1]; }
  }
  function golge(id, x, z, p, r) { if (!window.EFEKT || !EFEKT.golge) return; GO.y = 0; EFEKT.golge('gum' + id, x, z, r * (.35 + .75 * p), GO); }
  function gumle(x, z, r, sert) { koy(x, yerde() + .15, z); E('toz', { n: 16, boy: .9 }); E('halka', { boy: r * 1.9, yatik: true, renk: '#ffe0b0', sure: .7 }); E('patla', { tur: 'kaya', boy: 1, n: 8 }); ses('duste', 1, .7); ses('vurTas', 1, .6); d.sarsinti(sert || 5); }
  function daireVur(x, z, r) { BI.tur = 'daire'; BI.x = x; BI.z = z; BI.r = r; return d.vurKutu({ bicim: BI, itme: 1.6, agir: false }) > 0; }
  function indi(x, z, r) { // true: saplanır (yalnız gölge çatlağın tam ortasındaysa: yani Feza orada durup kaçtıysa)
    const vurdu = daireVur(x, z, r); gumle(x, z, r); const i = yakinCat(x, z); if (EMEK.k >= .5) V.baba = 1; let ok = V.catU < .7 + (d.yardimDuzey > 0 ? .4 : 0); if (V.baba && !ok) { V.baba = 0; ok = true; babaGel(x, z); } if (vurdu && d.yardimDuzey < 2 && EMEK.k < .5) ok = false; if (!ok) { V.bos++; d.tokezledi(); } return ok;
  }
  function babaGel(x, z) { const y = window.YOLDAS && YOLDAS.simdi; if (y) { koy(y.x, y.y + 1, y.z); E('halka', { boy: 2, renk: '#ffd98a' }); if (YOLDAS.emir) YOLDAS.emir('anim', { ad: 'yetenek', sure: 1.2, yon: Math.atan2(x - y.x, z - y.z) }); } ses('vurAgir', 1, .8); }
  const YUMRUK = { ad: 'yumruk', uyari: 1.75, kilit: .55, sure: .34, acik: 1.5, bekle: 0, agirlik: 3, don: 0,
    isaret: { tur: 'daire', r: RY, hedefte: true },
    basla: d => { nisanAl(); d.uyariSn *= uyK(); V.sy = d.evre === 1 && !V.sapSay ? yanSec(d.nisan.x) : yanSec(d.nisan.x); poz('saldiri1h', .7, { yan: V.sy }); ses('homur', .7, .7); if (d.evre === 1) d.ders('ders', { sn: 10, ok: () => V.sapSay > 0 }); },
    uyar: (d, p) => { nisanAl(); if (!d.kilitli) { const y = yanSec(d.nisan.x); if (y !== V.sy && p < .35) { h.hedef('el' + V.sy, null); V.sy = y; poz('saldiri1h', .5, { yan: y }); } } kaldir(V.sy); golge('1', d.nisan.x, d.nisan.z, p, RY); },
    yap: (d, p) => { const x = d.nisan.x, z = d.nisan.z; if (d.ilk) { poz('sapli', .16, { yan: V.sy }); h.yan = V.sy; elKoy(V.sy, x, .25, z); ses('ruzgar', .8, .8); V.indi = false; } golge('1', x, z, 1, RY); if (!V.indi && p >= .8) { V.indi = true; V.ok = indi(x, z, RY); } if (p >= 1 && V.ok) { V.ok = false; saplandi(V.sy, x, z, false); } },
    acikta: (d, p) => { if (p > .45 && !V.cekti) { V.cekti = true; elBirak(); poz('cek', .5, { yan: V.sy }); } }, bitir: d => { V.cekti = false; if (!V.hal && d.durum !== 'zayif') { elBirak(); poz('dur', .6); } } };
  /* iki yumruk sırayla: biri Feza'nın üstüne, öteki 5 adım yanına; arası boş */
  const IKILI = { ad: 'ikili', uyari: 1.9, kilit: .55, sure: 1.15, acik: 1.3, bekle: 0, agirlik: 3, don: 0,
    basla: d => { nisanAl(); d.uyariSn *= uyK(); poz('saldiri2h', .7); const o = d.uyariSn; V.is1 = ISARET.goster({ tur: 'daire', x: d.nisan.x, z: d.nisan.z, r: 2, anlam: 'kac', dolar: true, sure: o + .3 }); V.is2 = ISARET.goster({ tur: 'daire', x: d.nisan.x, z: d.nisan.z, r: 2, anlam: 'kac', dolar: true, sure: o + .85 }); ses('homur', .8, .6); },
    uyar: (d, p) => { nisanAl(); const y = d.nisan.x >= d.alan.x ? -1 : 1; if (!d.kilitli) { V.ax = d.nisan.x; V.az = d.nisan.z; V.bx = V.ax + y * 5.4; V.bz = V.az; const i = yakinCat(V.bx, V.bz); if (V.catU < 2.2) { V.bx = d.alan.x + CAT[i][0]; V.bz = d.alan.z + CAT[i][1]; } if (abs(V.bx - V.ax) < 5) V.bx = V.ax + y * 5.2; } if (V.is1) { V.is1.x = V.ax; V.is1.z = V.az; } if (V.is2) { V.is2.x = V.bx; V.is2.z = V.bz; } kaldir('L'); kaldir('R'); golge('1', V.ax, V.az, p, 2); golge('2', V.bx, V.bz, p * .8, 2); },
    yap: (d, p) => {
      const sA = V.ax > V.bx ? 'L' : 'R', sB = oteki(sA); if (d.ilk) { V.ilkY = sA; h.yan = sA; poz('saldiri1', .2, { yan: sA }); elKoy(sA, V.ax, .25, V.az); elKoy(sB, V.bx, 7, V.bz - 2); V.n1 = V.n2 = V.ok = false; ses('ruzgar', .8, .8); } golge('2', V.bx, V.bz, .8 + p * .2, 2); if (p < .3) golge('1', V.ax, V.az, 1, 2);
      if (!V.n1 && p >= .25) { V.n1 = true; if (indi(V.ax, V.az, 2)) { V.ok = true; V.okY = sA; V.okX = V.ax; V.okZ = V.az; } } if (!V.b0 && p >= .5) { V.b0 = true; elKoy(sB, V.bx, .25, V.bz); ses('ruzgar', .8, .9); } if (!V.n2 && p >= .74) { V.n2 = true; if (indi(V.bx, V.bz, 2) && !V.ok) { V.ok = true; V.okY = sB; V.okX = V.bx; V.okZ = V.bz; } }
      if (p >= 1) { V.b0 = false; if (V.ok) { V.ok = false; h.yan = V.okY; poz('sapli', .5, { yan: V.okY }); elKoy(V.okY, V.okX, .25, V.okZ); saplandi(V.okY, V.okX, V.okZ, false); } } },
    acikta: (d, p) => YUMRUK.acikta(d, p), bitir: d => { V.b0 = false; isKapat(); YUMRUK.bitir(d); } };
  /* evre 3: iki yumruk yan yana, tek büyük gölge */
  const CIFT = { ad: 'cift', uyari: 1.85, kilit: .55, sure: .36, acik: 1.4, bekle: 0, agirlik: 3, don: 0,
    isaret: { tur: 'daire', r: 2.75, hedefte: true },
    basla: d => { nisanAl(); d.uyariSn *= uyK(); poz('saldiri2h', .7); ses('homur', .9, .55); }, uyar: (d, p) => { nisanAl(1); d.nisan.x = kis(d.nisan.x, d.alan.x - 4, d.alan.x + 4); kaldir('L'); kaldir('R'); golge('1', d.nisan.x, d.nisan.z, p, 2.7); },
    yap: (d, p) => { const x = d.nisan.x, z = d.nisan.z; if (d.ilk) { h.yan = OYUNCU.x > x ? 'L' : 'R'; poz('sapli', .16, { yan: h.yan }); elKoy('L', x + 1.55, .25, z); elKoy('R', x - 1.55, .25, z); V.indi = false; ses('ruzgar', .9, .7); } if (!V.indi && p >= .8) { V.indi = true; V.ok = indi(x, z, 2.75); d.sarsinti(6); } if (p >= 1 && V.ok) { V.ok = false; saplandi(h.yan, x, z, true); } },
    acikta: (d, p) => YUMRUK.acikta(d, p), bitir: d => YUMRUK.bitir(d) };
  /* avucuyla önünü süpürür: arı kovar gibi. Güneye çekil */
  const SUPUR = { ad: 'supur', uyari: 1.7, sure: 1.05, acik: .8, bekle: 13, agirlik: 1.4, don: 0, enAz: 2, kosul: d => V.son !== 'supur' && V.sapSay > 0 && d.hedef.z < d.alan.z + 3.2,
    basla: d => { V.sk = OYUNCU.x > d.alan.x ? 'R' : 'L'; V.sk = oteki(V.sk); d.uyariSn *= uyK(); V.is1 = ISARET.goster({ tur: 'cizgi', x: d.alan.x + kS(V.sk) * 8, z: d.alan.z + .2, yon: -kS(V.sk) * PI / 2, boy: 16, en: 5.4, anlam: 'kac', dolar: true, sure: d.uyariSn + .1 }); poz('saldiri3h', .6, { yan: V.sk }); elKoy(V.sk, d.alan.x + kS(V.sk) * 7.6, 1.7, d.alan.z + .4); h.hal('mutlu'); },
    yap: (d, p) => { const x = d.alan.x + kS(V.sk) * kar(7.6, -7.2, yum(0, 1, p)); if (d.ilk) { ses('ruzgar', 1, .6); V.degdi = false; } elKoy(V.sk, x, .8, d.alan.z + .4); koy(x, yerde() + .2, d.alan.z + 1.6); if (Math.floor(p * 14) !== V.sp) { V.sp = Math.floor(p * 14); E('toz', { n: 5, boy: .7 }); } if (!V.degdi) { BI.tur = 'daire'; BI.x = x; BI.z = kis(OYUNCU.z, d.alan.z - 2.2, d.alan.z + 2.6); BI.r = 1.35; V.degdi = d.vurKutu({ bicim: BI, itme: 2.6 }) > 0; if (V.degdi) V.sk2 = 1; } },
    bitir: d => { isKapat(); h.hal(null); elBirak(); poz('dur', .6); V.son = 'supur'; } };
  /* evre 3: kocaman alkış, ortada hava dalgası */
  const ALKIS = { ad: 'alkis', uyari: 1.75, kilit: .6, sure: .5, acik: 1.3, bekle: 9, agirlik: 1.6, don: 0, enAz: 2, kosul: () => V.son !== 'alkis',
    basla: d => { d.uyariSn *= uyK(); poz('saldiri2h', .7); h.hal('sevinc'); V.ax = kis(d.hedef.x, d.alan.x - 4.5, d.alan.x + 4.5); V.is1 = ISARET.goster({ tur: 'cizgi', x: V.ax, z: d.alan.z - 2.6, yon: 0, boy: 11, en: 3.2, anlam: 'kac', dolar: true, sure: d.uyariSn + .2 }); },
    uyar: d => { if (!d.kilitli) V.ax = kis(d.hedef.x, d.alan.x - 4.5, d.alan.x + 4.5); if (V.is1) V.is1.x = V.ax; const g = 4.8 + .3 * sin(d.t * 8); elKoy('L', V.ax + g, 2.6, d.alan.z + .4); elKoy('R', V.ax - g, 2.6, d.alan.z + .4); },
    yap: (d, p) => { if (d.ilk) { elKoy('L', V.ax + .75, 2, d.alan.z + 1); elKoy('R', V.ax - .75, 2, d.alan.z + 1); V.indi = false; } if (!V.indi && p > .45) { V.indi = true; ses('alkis', 1); ses('vurAgir', 1, .8); koy(V.ax, yerde() + 1.6, d.alan.z + 1.4); E('patla', { boy: 1.6, renk: '#fff3c4', n: 14 }); E('halka', { boy: 4, renk: '#d8f4ff' }); d.sarsinti(5); BI.tur = 'cizgi'; BI.x = V.ax; BI.z = d.alan.z - 2.6; BI.yon = 0; BI.boy = 11; BI.en = 3.2; if (!d.vurKutu({ bicim: BI, itme: 2 })) { const u = OYUNCU.x - V.ax; if (abs(u) < 4 && OYUNCU.geri) OYUNCU.geri(u > 0 ? PI / 2 : -PI / 2, 5); } } },
    bitir: d => { h.hal(null); isKapat(); elBirak(); poz('dur', .6); V.son = 'alkis'; } };

  /* ZOR: yumruk inerken tavandan taşlar da düşer, kaçılacak yer daralır; boşa inen yumruktan sonra Feza'nın durduğu yere de düşer. Hepsinin yeri önceden işaretlidir */
  let TAS = null, tasI = 0, tasD = '';
  function tasAt(x, z, sn) { if (!TAS) TAS = [0, 1, 2, 3, 4, 5].map(() => { const a = new THREE.Mesh(new THREE.IcosahedronGeometry(.5, 1), MV.boya({ isl: .3, renk: '#a99ac4' })); try { MV.konturEkle(a, 3); } catch (e) { } return a; }); BI.x = x; BI.z = z; sinirla(BI); SAVAS.mermi({ x: BI.x + .6, y: d.y0 + 9, z: BI.z - 1, hedef: { x: BI.x, z: BI.z }, yay: .01, sure: sn, r: 1.15, guc: 1, kaynak: null, gorunus: TAS[tasI = (tasI + 1) % 6], izli: false, renk: '#d8ccf0', itme: 1, bitince(a, b) { koy(a, yerde() + .15, b); E('toz', { n: 6, boy: .6 }); E('patla', { tur: 'kaya', boy: .5, n: 5 }); ses('vurTas', .6, 1.2); } }); }
  function zorTas() {
    const du = d.durum + (d.s ? d.s.ad : ''); if (du === tasD) return; tasD = du; if (!ZORLUK.zorMu || V.hal) return; const n = d.evre;
    if (/^uyari(yumruk|ikili|cift)$/.test(du)) { const f = rnd() * 6.28, m = min(3, n + 1); for (let i = 0; i < m; i++) tasAt(OYUNCU.x + sin(f + i * 2.1) * 3.1, OYUNCU.z + cos(f + i * 2.1) * 3.1, d.uyariSn + .1 + i * .16); }
    else if (/^acik/.test(du)) { tasAt(OYUNCU.x, OYUNCU.z, 1.05); if (n > 1) tasAt(OYUNCU.x + OYUNCU.vx * .5, OYUNCU.z + OYUNCU.vz * .5, 1.5); }
  }

  /* ---------- kurulum ---------- */
  function kur(x) {
    d = x; V = d.veri; h = d.h = GUMGUM.olustur({}); d.kk = h.kk; h.grup.scale.setScalar(OLC); d.sahneGrup.add(h.grup); d.grup.add(new THREE.Object3D()); d.sisOto = false;
    V.catM = catKur(); V.hlk = halkaKur(); d.sahneGrup.add(V.catM, V.hlk); V.sasi = sasiKur(h.kk.ag.material);
    const K = (yan, kap, x, y, z, b) => { const k = Object.assign(kristalKur(b), { tur: 'sisKristali', takim: 'dusman', devMi: true, sabit: true, nisansiz: true, gecilir: true, dokunulmaz: true, mermiGecer: true, can: 1, canMax: 1, r: .6, boy: 1.2, x: 0, y: 0, z: 0, renkVur: '#d9a8ff', yan }); k.g.position.set(x, y, z); kap.add(k.g); k.parla = q => { k.par = q; }; k.vurul = o => { k.sars = 1; V.vurdu = 1; d.boy = 7; o.guc = d.canMax * .3367 / (VURUS * (d.yardimDuzey > 1 ? .7 : 1) * (1 - .4 * EMEK.k)) / 2 * (o.agir ? 1.35 : 1) ; const tb = (3 - d.evre) * d.canMax / 3; if (d.can - o.guc * 2 < tb + d.canMax * .03) o.guc = d.canMax; const s = d.vurul(o); koyV(k); E('sisCoz', { boy: 1.1 }); h.sars(.6); ses('buz', .8, 1 + V.vs * .05); return s !== false; }; return k; };
    V.krL = K('L', h.parca.omuzL, .55, 1.25, -.35, .95); V.krR = K('R', h.parca.omuzR, -.55, 1.25, -.35, .95); V.krT = K('T', h.parca.tac, 0, 1.35 - .1, 1.25, 1.05);
    /* eller: vurulunca tınlar; saplıyken tırmanışı başlatır */
    ['L', 'R'].forEach(s => { V['e' + s] = { tur: 'dev', takim: 'dusman', devMi: true, sabit: true, can: 1, canMax: 1, r: 1.35, boy: 1.7, x: 0, y: 0, z: 0, yan: s, dokunulmaz: true, gecilir: true, parla: q => { if (h.kk.renk) h.kk.renk('#ffffff', q * .5); }, vurul: o => { if (V.hal === 'sapli') { V.ezT = .2; return true; } TK.guc = d.canMax * .012; TK.yon = o.yon; d.vurul(TK); koy(OYUNCU.x * .4 + V['e' + s].x * .6, yerde() + 1.1, OYUNCU.z * .4 + V['e' + s].z * .6); E('tink', { boy: .7, renk: '#e3c4ff' }); E('sis', { boy: .5, n: 3 }); ses('sek', .6); o.guc = 0; return true; } }; });
  }
  function sahne() {
    emekSil(); const a = d.alan; V = d.veri; h = d.h; d.y0 = SAVAS.yerY(a.x, a.z); d.x = a.x; d.z = a.z + BZ + .3; d.r = 3.7; d.boy = 7; d.nisansiz = true; d.yon = 0; h.grup.position.set(a.x, d.y0, a.z + BZ); h.grup.rotation.set(0, 0, 0); V.catM.position.set(a.x, d.y0 + .045, a.z);
    Object.assign(V, { hal: null, t: 0, i: 0, yan: 'L', cift: false, sapSay: 0, sapSay2: 0, binSay: 0, bos: 0, kasi: 0, kt: 0, kasindi: false, kdeg: false, zip: 0, cek: 0, baba: 0, T: 0, kir: [0, 0, 0], kirY: [0, 0, 0], cer: 0, vs: 0, el: null, is1: null, is2: null, son: '', gel: 0, sasi: V.sasi, sasH: 0 });
    [V.krL, V.krR, V.krT, V.eL, V.eR].forEach(k => SAVAS.ekle(k)); h.hal(null); h.goz(null); h.bak(null); h.isikla(0); elBirak(); h.poz('uyku').simdi(); h.sis(1);
  }
  function kamera(dt) { // Gümgüm'ün yüzü üstte, Feza altta: ikisi hep ekranda
    if ((V.cer -= dt) > 0) return; V.cer = .1; const O = OYUNCU, a = d.alan, en = MV.en / MV.boy, dik = en < 1; if (V.hal && V.hal !== 'sapli') { const s = V.hal === 'vur' || V.hal === 'hop' && V.i >= 2; KAMERA.cerceve({ x: O.x * .7 + a.x * .3, z: O.z + (s ? .7 : V.hal === 'kay' ? 0 : -1.1), y: O.y * .85 + d.y0 * .15, boy: dik ? 14 : s ? 11.5 : 14.5, sure: .55 }); return; }
    if (/^(gelis|gecis|bitiris)$/.test(d.durum)) { KAMERA.cerceve({ x: a.x + (O.x - a.x) * .2, z: a.z - 4.4, y: d.y0 + .6, boy: dik ? 22 : 19.5, sure: .7 }); return; }   // gülerken ve uyanırken yüzü tam görünsün
    KAMERA.cerceve({ x: a.x + (O.x - a.x) * (dik ? .6 : .3), z: a.z - 1.3 + kis(O.z - a.z - 3, -2, 4) * .3, y: d.y0, boy: dik ? 19 : 16.8, sure: .9 });
  }
  function canlan(dt) {
    if (!h || d.durum === 'bekle') return; emekAdim(d, dt); V.T += dt; const u = V.catM.material.uniforms, T = V.T; u.t.value = T; u.r.value += (catR() - u.r.value) * min(1, dt * 4); const ist = /^(gez|uyari|saldiri|acik)$/.test(d.durum) ? 1 : .25; for (let i = 0; i < 3; i++) { const e = 'xyz'[i]; u.k.value[e] += (ist - u.k.value[e]) * min(1, dt * 5); const kr = V.kir[i] && (V.hal || d.durum === 'zayif') && i === V.cat ? 1 : 0; if (!kr) V.kir[i] = 0; u.y.value[e] += (kr - u.y.value[e]) * min(1, dt * 7); }
    if (d.durum !== 'bitti') { if (V.hal) tirman(dt); kamera(dt); zorTas(); }
    if (V.cek && d.durum !== 'bitiris') { V.cek = 0; elBirak(); h.hal(null); poz('cek', .5, { yan: V.yan }); ses('boing', .9, .8); }
    /* bakış ve yüz: Feza'yı merakla izler; tırmanırken gıdıklanır, burnundayken şaşı */
    const burun = V.hal === 'vur' && V.i === 3; V.sasi.value += ((burun ? .30 : 0) - V.sasi.value) * min(1, dt * 7); if (d.durum !== 'gelis' && d.durum !== 'bitiris' && d.durum !== 'bitti') { if (burun) { h.hal('saskin'); h.kk.yuz.bak(0, .1); } else if (V.hal === 'vur' || V.hal === 'hop' || V.hal === 'kol') h.hal(sin(T * 2.4) > .1 ? 'mutlu' : 'saskin'); else if (V.hal === 'kay') h.hal('mutlu'); else if (d.durum === 'zayif') h.hal(null); if (!burun) h.bak(OYUNCU.x, OYUNCU.y + .8, OYUNCU.z); else h.bak(null); }
    if (V.hal && /vur|kol/.test(V.hal) && Math.floor(T * 1.6) !== Math.floor((T - dt) * 1.6)) h.sars(.18);
    egik(dt); h.guncelle(dt); if (burun) h.kk.yuz.bak(0, .25);
    /* sis: her lokmada üçte bir, lokmanın içinde de azalır */
    const pay = d.pay(), n = d.evre, ic = kis((pay - (3 - n) / 3) * 3, 0, 1); if (d.durum !== 'bitiris' && d.durum !== 'bitti') h.sis(d.durum === 'gelis' ? 1 : max(0, (3 - n) / 3 + ic * .333) * .92);
    [V.krL, V.krR, V.krT].forEach((k, i) => { const ac = i === 2 ? n === 3 && pay > .005 : n < 3; k.boy += (((ac ? .62 + .38 * ic : 0)) - k.boy) * min(1, dt * 7); k.sars *= Math.exp(-7 * dt); const s = k.boy * (1 + .22 * k.sars * sin(T * 60)) * (1 + .03 * sin(T * 3)); k.g.visible = s > .03; k.g.scale.setScalar(max(.001, s)); k.g.rotation.z = k.sars * .14 * sin(T * 47); k.M.uniforms ? 0 : 0; const U = k.M.userData.u; if (U) { U.uZ2.value = T; U.uP.value = k.par * .8 + (V.kr === k && V.hal === 'vur' ? .12 + .12 * sin(T * 9) : 0); } k.g.updateWorldMatrix(true, false); a3.set(0, .6, 0).applyMatrix4(k.g.matrixWorld); k.x = a3.x; k.y = a3.y - .5; k.z = a3.z; });
    ['L', 'R'].forEach(s => { const e = V['e' + s]; h.nokta('el' + s, a3); e.x = a3.x; e.y = d.y0; e.z = a3.z; const alcak = a3.y - d.y0 < 2 && d.durum !== 'saldiri' && !(d.s && d.s.ad === 'supur'); e.gecilir = !alcak; e.dokunulmaz = !alcak || !!V.hal && V.hal !== 'sapli' || !/^(gez|uyari|acik|zayif)$/.test(d.durum); e.nisansiz = false; });
    if (V.hal && V.hal !== 'sapli') d.dokunulmaz = true; else if (/^(gez|uyari|saldiri|acik|zayif)$/.test(d.durum)) d.dokunulmaz = false;
    d.boy = V.hal && d.durum === 'zayif' ? -40 : 7;   // baş dönmesi yıldızları yüzünü ve tacını örtmesin
    halkalar(T); }
  const OB = new THREE.Object3D();
  function halkalar(T) { // sıradaki basamak büyük ve zıplayan altın halka
    let n = 0; const ac = V.hal === 'sapli' || V.hal === 'kol' || V.hal === 'hop'; if (ac) { const bas = V.hal === 'sapli' ? 0 : V.i + (V.hal === 'hop' ? 0 : 1); for (let i = bas; i < basamak(); i++) { yer(i, a1); const s = i === bas ? 1.12 + .16 * sin(T * 7) : .68; OB.position.set(a1.x, a1.y + .22 + (i === bas ? .16 + .16 * sin(T * 7) : 0), a1.z); OB.scale.setScalar(s); OB.rotation.set(.12, 0, 0); OB.updateMatrix(); V.hlk.setMatrixAt(n++, OB.matrix); } }
    V.hlk.count = n; V.hlk.visible = n > 0; if (n) V.hlk.instanceMatrix.needsUpdate = true;
    /* gösteren el: çatlağa git (ilk kez) ve tırmanırken düğmeyi anlat */
    const ist = V.hal === 'sapli' && V.binSay < 2 && V.t > .5 ? 1 : V.hal === 'kol' && !V.kasi && V.t > .7 ? 2 : d.evre === 1 && !V.sapSay && d.durum === 'gez' ? 3 : 0;
    if (!ist) { if (V.el) { V.el.bitir(); V.el = null; } V.elH = 0; } else { if (V.elH !== ist || !V.el) { if (V.el) V.el.bitir(); V.elH = ist; V.el = ISARET.el(0, 0, { tur: 'vur', boy: .7 }); } if (ist === 3) { const i = yakinCat(OYUNCU.x, OYUNCU.z); V.el.x = d.alan.x + CAT[i][0]; V.el.z = d.alan.z + CAT[i][1]; V.el.y = d.y0 + .2; } else { yer(ist === 1 ? 0 : V.i + 1, a1); V.el.x = a1.x; V.el.y = a1.y + .5; V.el.z = a1.z; } }
  }

  /* geliş: "kapı" sandığımız dağ göz açar, kalkarken başını tavana vurur, elini başına götürür */
  function gelis(d, p, dt) {
    const f = d.gelisSn > 2, s0 = V.gel; if (!s0) { V.gel = 1; h.poz('uyku').simdi(); h.goz(0); } if (s0 === 1 && p > (f ? .22 : .05)) { V.gel = 2; h.goz(null); h.hal('saskin'); ses('s_gumgum', 1); ses('homur', .7, .6); }
    if (s0 === 2 && p > (f ? .34 : .15)) { V.gel = 3; h.hal(null); h.poz('uyanis', f ? .9 : .4); h.pozT = f ? .5 : 1; koy(d.alan.x, yerde() + .2, d.alan.z + BZ + 3); E('toz', { n: 18, boy: 1.4 }); ses('kapi', .8, .7); }
    if (s0 === 3 && f && p > .58) { V.gel = 4; h.sars(1); h.nokta('tac', a1); koyV(a1); E('patla', { tur: 'kaya', boy: 1.6, n: 16 }); E('toz', { n: 14, boy: 1.2 }); ses('boing', 1, .7); ses('vurTas', 1, .8); d.sarsinti(6); h.poz('dinle', .5); h.hal('saskin'); }
    if (V.gel >= 4 && Math.floor(p * 30) !== V.gk) { V.gk = Math.floor(p * 30); koy(d.alan.x + (rnd() - .5) * 8, yerde() + 5, d.alan.z - 1 + rnd() * 4); E('kivilcim', { n: 3, boy: .5, renk: '#c9b7e8' }); }
    if (p >= 1) { h.hal(null); h.goz(null); h.poz('dur', .7); }
  }
  function gecis(d, p, dt) { // lokma gitti: gıdıklanır, güler; Feza kolundan kayar
    if (d.t <= dt * 1.5) { h.sars(1); V.gul = 0; if (V.hal && V.hal !== 'kay' && V.hal !== 'sapli') { V.vT = 0; kay(1.3); } ses('gulme', 1, .6); } if (p > .62 && !V.gul && !V.hal) { V.gul = 1; elBirak(); h.poz('sevin', .5); } if (p >= 1) { if (V.hal) inis(); elBirak(); h.poz('dur', .6); }
  }
  function bitiris(d, p, dt) {
    if (d.t <= dt * 1.5) { V.gul = 0; h.sars(1); h.hal('mutlu'); if (V.hal && V.hal !== 'kay' && V.hal !== 'sapli') { V.vT = 0; kay(1.15); } h.kk.yuz.bak(0, 0); } h.isikla(yum(.05, .6, p) * .7); if (p <= .6) h.sis(.3 * (1 - p / .6));
    if (p > .6 && !V.gul) { V.gul = 1; if (V.hal) inis(); elBirak(); h.hal(null); h.bak(null); h.poz('hatirla', .8); } if (p >= 1) { if (V.hal) inis(); h.sis(0); if (V.el) { V.el.bitir(); V.el = null; } KAMERA.cerceve(null); }
  }

  const once = L => ({ basla: d => { V.son = ''; V.kasindi = false; V.kir[0] = V.kir[1] = V.kir[2] = 0; d.araT = d.evre === 1 ? 1.3 : .9; }, saldirilar: L, gecis: { sure: 2.5, f: gecis } });
  DEV.tanim('gumgum', {
    ad: 'Gümgüm', can: 850, r: 3.7, boy: 7, muzik: 'dev_dagalti', serbest: true, disKat: 1, sozler: { gelis: 'gumgum_gel', ders: 'gumgum_ders', zayif: 'gumgum_zayif', evre2: 'gumgum_2', evre3: 'gumgum_3' },
    kur, sahne, canlan: (x, dt) => { if (x === d) canlan(dt); }, gez: () => { V.kasindi = V.kasindi && !!V.hal; },
    gelis: { sure: 5, f: gelis }, bitiris: { sure: 2, f: bitiris },
    evreler: [Object.assign(once([YUMRUK, SUPUR]), { bit: .6667 }), Object.assign(once([IKILI, SUPUR]), { bit: .3333 }), Object.assign(once([CIFT, ALKIS]), { bit: 0 })],
    /* bedene yerden vuruş: tınk, biraz sis */
    vuruldu: (d, o) => { if (V.vurdu) { V.vurdu = 0; return true; } if (V.hal === 'sapli') { o.guc = 0; return true; } o.guc = d.canMax * (d.durum === 'zayif' ? 0 : .006); o.yoldas = true; return true; },
    yardim: (d, n) => { if (n >= 3) V.baba = 1; }, bosalt: x => { if (x !== d) { if (x.h && x.h.grup) x.h.grup.removeFromParent(); return; } if (V) { isKapat(true); if (V.el) V.el.bitir(); [V.krL, V.krR, V.krT, V.eL, V.eR].forEach(k => k && SAVAS.cikar(k)); if (V.hal && V.hal !== 'sapli') OYUNCU.kilitle(false); if (window.EFEKT && EFEKT.golge) { EFEKT.golge('gum1', null); EFEKT.golge('gum2', null); } } if (d.durum !== 'bekle') KAMERA.cerceve(null); d = V = h = null; },
    bilgi: () => ({ emek: +EMEK.k.toFixed(2), tirman: V && V.hal, basamak: V && V.i, saplanma: V && V.sapSay, binis: V && V.binSay, bos: V && V.bos }),
    oto: d => {
      const O = OYUNCU, a = d.alan; if (V.hal === 'sapli') { h.nokta('el' + V.yan, a1); return { x: a1.x, z: a1.z + .8, yakin: .3, vur: true }; } if (V.hal) return { vur: true }; if (d.durum === 'gecis' || d.durum === 'gelis') return null;
      const s = d.s && d.s.ad; if (/uyari|saldiri/.test(d.durum)) { if (s === 'supur') return { x: O.x, z: a.z + 5, siper: true }; if (s === 'alkis') return d.kilitli || d.p > .3 ? { x: V.ax + (O.x > V.ax ? 3.4 : -3.4), z: O.z, siper: true } : null; if (d.kilitli || d.durum === 'saldiri') { if (s === 'ikili') return { x: (V.ax + V.bx) / 2, z: V.az, siper: true }; return null; } }
      const i = yakinCat(O.x, O.z); return { x: a.x + CAT[i][0], z: a.z + CAT[i][1], yakin: .5, siper: true };
    }
  });
})();
