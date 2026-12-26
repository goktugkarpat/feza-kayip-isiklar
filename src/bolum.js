/* Bölüm akışı: BOLUM.tanim/ac/kapat/simdi. Alan → dalgalar → kapı → altın iz → dev kapısı → dev → tören. Sahibi: akis.
   BOLUM.tanim(ad,{sira,yoldas,dev,muzik,hava,renk,harita,basla,devAlani,devKapi,alanlar,sandiklar,comlekler,fenerler,async kur,guncelle,alanBasla,alanBitti,bosalt,bilgi,oto, yol:[{x,z,r,n}]})
     yol: Feza oraya girince (savaşta değilken) bir kez altın çizim + söz: MASAL.ciz(ad+'_c'+n) ve ad+'_yol'+n · alanlar[i].grup: aynı değerdekiler istenen sırayla gezilir
   BOLUM.ac(ad,{alan,dev,evre}) → söz (diyarın dosyaları gerekirse iner) · .kapat() her şeyi bırakır · .simdi · .hedef() · .bilgi() */
(function () {
  'use strict';
  var T = {}, boyaN = 0, b = null, B = KAYIP.bayrak, kis = MV.kis;
  function dene(yer, f) { try { return f(); } catch (e) { KAYIP.hata(yer, e); } }
  async function deneS(yer, f, sn) { try { return await Promise.race([f(), new Promise(function (t) { setTimeout(function () { t('gec!'); }, (sn || 20) * 1000); })]).then(function (s) { if (s === 'gec!') { KAYIP.hata(yer, 'hazırlık çok uzun sürdü, beklenmiyor'); return null; } return s; }); } catch (e) { KAYIP.hata(yer, e); return null; } }
  function uz(x, z, x2, z2) { return Math.hypot(x - x2, z - z2); }
  function olay(ad, v) { OLAY.emit(ad, v); }

  /* ---------- altın iz ve ayak ucundaki ok: tek çizim ---------- */
  var IZ = { n: 18, X: new Float32Array(18), Z: new Float32Array(18), A: new Float32Array(18), say: 0, t: 0, sure: 0, ok: 0, okA: 0, okVar: false };
  var izM = null, ob = new THREE.Object3D();
  function izKur() {
    if (izM) return; var s = new THREE.Shape(); s.moveTo(0, .34); s.quadraticCurveTo(.1, .3, .34, -.02); s.quadraticCurveTo(.4, -.16, .24, -.2); s.quadraticCurveTo(.1, -.1, 0, -.06); s.quadraticCurveTo(-.1, -.1, -.24, -.2); s.quadraticCurveTo(-.4, -.16, -.34, -.02); s.quadraticCurveTo(-.1, .3, 0, .34);
    var g = new THREE.ShapeGeometry(s, 8); g.rotateX(-Math.PI / 2); g.rotateY(Math.PI);   // ucu +z
    var m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -40, vertexShader: 'varying vec2 p; void main(){ p=position.xz; gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.); }', fragmentShader: 'varying vec2 p; void main(){ vec3 c=mix(vec3(1.,.60,.035),vec3(1.,.90,.38),smoothstep(-.2,.3,p.y)); gl_FragColor=vec4(c,.96);\n#include <colorspace_fragment>\n}' });
    izM = new THREE.InstancedMesh(g, m, IZ.n + 1); izM.frustumCulled = false; izM.renderOrder = 6; izM.count = 0; izM.name = 'altin-iz'; SAHNE.ekle(izM);
  }
  function sonrakiNokta(x, z, tx, tz) { var p = window.DUNYA && DUNYA.yol ? dene('DUNYA.yol', function () { return DUNYA.yol(x, z, tx, tz); }) : null; return p && isFinite(p.x) ? p : { x: tx, z: tz }; }
  function izAkit(tx, tz, sn) { var x = OYUNCU.x, z = OYUNCU.z; IZ.say = 0; for (var i = 0; i < IZ.n; i++) { var p = sonrakiNokta(x, z, tx, tz), u = uz(x, z, p.x, p.z); if (u < .3) break; var k = Math.min(1, .95 / u), a = Math.atan2(p.x - x, p.z - z); x += (p.x - x) * k; z += (p.z - z) * k; if (DUNYA.mesafe && DUNYA.mesafe(x, z) < -.1) break; IZ.X[i] = x; IZ.Z[i] = z; IZ.A[i] = a; IZ.say = i + 1; } IZ.t = 0; IZ.sure = sn || 3; }
  function izCiz(dt) {
    if (!izM) return; var n = 0, i, s, y; IZ.t += dt;
    var ilk = 0, en = 1e9; if (IZ.t < IZ.sure) for (i = 0; i < IZ.say; i++) { s = uz(IZ.X[i], IZ.Z[i], OYUNCU.x, OYUNCU.z); if (s < en) { en = s; ilk = i; } } if (en < 1.6) ilk++;   // Feza'nın geçtiği oklar söner
    if (IZ.t < IZ.sure) for (i = ilk; i < IZ.say; i++) { s = MV.yum(0, .25, IZ.t - i * .07) * MV.yum(0, .5, IZ.sure - IZ.t) * (1 + .22 * Math.sin(IZ.t * 7 - i * .7)); if (s < .02) continue; ob.position.set(IZ.X[i], DUNYA.y(IZ.X[i], IZ.Z[i]) + .07, IZ.Z[i]); ob.rotation.set(0, IZ.A[i], 0); ob.scale.setScalar(s * 1.05); ob.updateMatrix(); izM.setMatrixAt(n++, ob.matrix); }
    IZ.ok += ((IZ.okVar ? 1 : 0) - IZ.ok) * (1 - Math.exp(-6 * dt)); if (IZ.ok > .03) { y = 1.25 + .16 * Math.sin(ZAMAN.t * 6); ob.position.set(OYUNCU.x + Math.sin(IZ.okA) * y, DUNYA.y(OYUNCU.x, OYUNCU.z) + .09, OYUNCU.z + Math.cos(IZ.okA) * y); ob.rotation.set(0, IZ.okA, 0); ob.scale.setScalar(1.7 * IZ.ok); ob.updateMatrix(); izM.setMatrixAt(n++, ob.matrix); }
    izM.count = n; izM.visible = n > 0; izM.instanceMatrix.needsUpdate = true;
  }

  /* ---------- bölüm nesnesi ---------- */
  function yeniB(ad, t, o) {
    var kb = KAYIT.bolum(ad), kad = kis(B.kademe || (kb.bitti ? kb.kademe : 1), 1, 3), al = (t.alanlar || []).map(function (a) { return { ad: a.ad, a: a, x: a.x, z: a.z, r: a.r || 5, bitti: false, girdi: false, kapi: null }; });
    return { ad: ad, tanim: t, grup: new THREE.Group(), t: 0, kademe: kad, alan: null, evre: 'yukleniyor', hazir: false, rnd: MV.rasgele((parseInt(B.tohum) || (MV.sessiz ? 7 : Date.now())) + ad.length * 131), alanlar: al, dalgaNo: 0, dalgaD: [], dalgaBek: 0, yol: (t.yol || []).slice(), devSon: null, dusme: 0, vurulma: 0, yenilen: 0, sandiklar: [], esyalar: [], devKapi: null, devGirdi: false, enIyi: 1e9, aylak: 0, bitis: 0,
      cagir: function (tur, x, z, op) {
        var p = DUNYA.yakinBos ? DUNYA.yakinBos(x, z, .6) || { x: x, z: z } : { x: x, z: z }, d = dene('DUSMAN.cagir ' + tur, function () { return DUSMAN.cagir(tur, p.x, p.z, op || {}); }); if (d && b) { d.alan = b.alan; b.dalgaD.push(d); } return d || null; },
      soyle: function (k, op) { if (k && window.ANLATICI && ANLATICI.soyle) dene('soyle', function () { ANLATICI.soyle(k, op); }); }, olay: olay, izAkit: izAkit };
  }
  function bul(ad) { for (var i = 0; i < b.alanlar.length; i++) if (b.alanlar[i].ad === ad) return b.alanlar[i]; return null; }
  function siradaki() { // sıradaki alan; aynı gruptakilerin en yakını (istenen sırayla gezilir)
    var L = b.alanlar, i, a = null, en = 1e9, u; for (i = 0; i < L.length; i++) if (!L[i].bitti) { a = L[i]; break; } if (!a || a.a.grup == null) return a;
    var g = a.a.grup; for (i = 0; i < L.length; i++) if (!L[i].bitti && L[i].a.grup === g && (u = uz(L[i].x, L[i].z, OYUNCU.x, OYUNCU.z)) < en) { en = u; a = L[i]; } return a;
  }
  function canliSay() { var n = 0, L = DUSMAN.canli || [], D = b.dalgaD; for (var i = 0; i < D.length; i++) if (L.indexOf(D[i]) >= 0) n++; return n; }

  /* güvenlik ağı: alandan uzağa kaçıp kalan yaramaz 4 sn sonra pufla geri gelir (diyar kilitlenmesin) */
  function alanaTopla(a, dt) {
    var L = DUSMAN.canli || [], i, d, p; for (i = 0; i < L.length; i++) { d = L[i]; if (d.altin || d.durum === 'yenildi') continue; if (!(uz(d.x, d.z, a.x, a.z) > a.r + 7)) { d.uzakT = 0; continue; } if ((d.uzakT = (d.uzakT || 0) + dt) < 4 || d.durum !== 'gez' && d.uzakT < 8) continue;
      d.uzakT = 0; p = b.rnd() * 6.28; p = { x: a.x + Math.sin(p) * a.r * .6, z: a.z + Math.cos(p) * a.r * .6 }; var q = DUNYA.yakinBos ? DUNYA.yakinBos(p.x, p.z, d.r + .1) || p : p; d.x = q.x; d.z = q.z; if (d.evi) { d.evi.x = q.x; d.evi.z = q.z; } d.gx = undefined; d.uyanik = true; d.ix = d.iz = 0; if (window.EFEKT && EFEKT.puf) EFEKT.puf({ x: q.x, y: DUNYA.y(q.x, q.z) + .4, z: q.z }, { renk: '#c7a6ff', boy: .7 }); }
  }
  function dalgaDogur() {
    var a = bul(b.alan), D = a.a.dalga || [], w = D[b.dalgaNo], son = b.dalgaNo === D.length - 1; b.dalgaNo++; var L = []; if (w) w.forEach(function (q) { for (var i = 0; i < (q[1] || 1); i++) L.push(q[0]); });
    if (window.ZORLUK && L.length) { var n0 = L.length, h0 = kis(Math.round(n0 * (ZORLUK.cogalt ? ZORLUK.cogalt() || 1 : 1)) + (n0 > 1 && ZORLUK.kisi ? ZORLUK.kisi() || 0 : 0), 1, 8); while (L.length > h0) L.pop(); while (L.length < h0) L.push(L[L.length % n0]); }   // gizli zorluk
    if (son && a.a.seckin) L.push('*' + a.a.seckin); var a0 = b.rnd() * 6.28;
    L.forEach(function (tur, i) {                                                          // alanın içinde, Feza'dan 3-5.5 u uzakta, halka gibi
      var x = a.x, z = a.z, en = -1; for (var k = 0; k < 10; k++) { var ac = a0 + i / L.length * 6.28 + (b.rnd() - .5) * .8, r = (.35 + .5 * b.rnd()) * a.r, px = a.x + Math.sin(ac + k) * r, pz = a.z + Math.cos(ac + k) * r, u = uz(px, pz, OYUNCU.x, OYUNCU.z), p = (u < 3 ? u - 6 : u > 5.5 ? 8 - u : 10) + (DUNYA.mesafe && DUNYA.mesafe(px, pz) < .8 ? -20 : 0); if (p > en || k === 0) { en = p; x = px; z = pz; } if (p >= 10) break; }
      var s = tur[0] === '*'; b.cagir(s ? tur.slice(1) : tur, x, z, { seckin: s, altin: !s && b.rnd() < .04 });
    });
  }
  function alanGir(a) {
    b.alan = a.ad; a.girdi = true; b.aylak = 0; IZ.okVar = false; IZ.sure = 0; olay('alan', { ad: a.ad, evre: 'gir' }); if (a.a.soz && !B.atla) b.soyle(a.a.soz); if (b.tanim.alanBasla) dene('alanBasla', function () { b.tanim.alanBasla(b, a.ad); });
    if (a.a.dinlen || !(a.a.dalga && a.a.dalga.length) && !a.a.seckin) return alanBit(a);
    b.evre = 'savas'; if (a.kapi) dene('kapi', function () { a.kapi.kapa(); }); b.dalgaNo = 0; b.dalgaD.length = 0; b.dalgaBek = .15; if (!a.a.dalga || !a.a.dalga.length) a.a.dalga = [[]]; if (window.MUZIK && MUZIK.yogun) MUZIK.yogun(.6);
  }
  function alanBit(a) {
    a.bitti = true; if (KAYIT.araYaz) KAYIT.araYaz(b.ad, { alan: a.ad }); b.evre = 'gez'; b.alan = null; b.enIyi = 1e9; b.aylak = 0; if (a.kapi) dene('kapi', function () { a.kapi.ac(); }); if (window.MUZIK && MUZIK.yogun) MUZIK.yogun(0); olay('alan', { ad: a.ad, evre: 'bitti' }); if (b.tanim.alanBitti) dene('alanBitti', function () { b.tanim.alanBitti(b, a.ad); });
    if (!siradaki() && b.devKapi) dene('devKapi', function () { b.devKapi.ac(); }); b.izBek = .7;
  }
  function devBasla(evre) {
    var d = b.tanim.devAlani; if (b.devGirdi || !d) return; b.devGirdi = true; b.evre = 'dev'; b.alan = 'dev'; IZ.okVar = false; IZ.sure = 0; if (b.devKapi) dene('devKapi', function () { b.devKapi.kapa(); });
    var B0 = b; KAYIP.git('dev'); if (window.MUZIK && MUZIK.yogun) MUZIK.yogun(1);
    dene('DEV.baslat', function () { DEV.baslat(b.tanim.dev, { evre: evre || B.evre || 1, x: d.x, z: d.z, r: d.r || 7, b: b, bitir: function () { if (b === B0) devBitti(); } }); }); b.devK = DEV.simdi || { x: d.x, z: d.z }; KAMERA.dev(b.devK);
  }
  function devBitti() { if (!b || b.evre === 'bitti') return; b.evre = 'bitti'; if (window.GANIMET && GANIMET.topla) dene('topla', function () { GANIMET.topla(); }); KAMERA.dev(null); if (window.MUZIK && MUZIK.yogun) MUZIK.yogun(0); b.bitis = .01; b.yildiz = b.dusme <= 1 ? 3 : b.dusme <= 3 ? 2 : 1; }   // uyanış hemen, kesmeden başlar
  OLAY.on('dev', function (v) { if (b && v && v.evre === 'bitiris') b.dostT = 0; if (b && v && v.evre === 'son') { b.devSon = v.d || DEV.simdi || null; devBitti(); } });
  OLAY.on('esya', function (r) { if (b && r && r.e && (r.yeni || r.artti) && b.esyalar.indexOf(r.e.kod) < 0) b.esyalar.push(r.e.kod); });   // törende gösterilir
  OLAY.on('oyuncuDustu', function () { if (b) b.dusme++; }); OLAY.on('oyuncuVuruldu', function () { if (b) b.vurulma++; }); OLAY.on('dusmanYenildi', function () { if (b) { b.yenilen++; b.aylak = 0; } }); OLAY.on('vurus', function () { if (b) b.aylak = 0; });

  /* hedef: savaşta en yakın düşman, gezerken sıradaki alan / dev alanı (oto oyuncu da bunu okur) */
  var hdf = { x: 0, z: 0, tur: '' };
  function hedef() {
    if (!b) return null; var i, L, en = 1e9, d, u; if (b.evre === 'savas') { L = DUSMAN.canli || []; hdf.tur = ''; for (i = 0; i < L.length; i++) { d = L[i]; u = uz(d.x, d.z, OYUNCU.x, OYUNCU.z); if (u < en) { en = u; hdf.x = d.x; hdf.z = d.z; hdf.tur = 'dusman'; } } return hdf.tur ? hdf : null; }
    if (b.evre === 'gez') { var a = siradaki(); if (a) { hdf.x = a.x; hdf.z = a.z; hdf.tur = 'alan'; return hdf; } if (b.tanim.devAlani) { hdf.x = b.tanim.devAlani.x; hdf.z = b.tanim.devAlani.z; hdf.tur = 'dev'; return hdf; } } return null;
  }
  /* yol noktaları: altın çizim + söz, bir kez. Oyunu durdurmaz. */
  function yolBakis() {
    for (var i = 0; i < b.yol.length; i++) { var y = b.yol[i]; if (uz(OYUNCU.x, OYUNCU.z, y.x, y.z) > (y.r || 3.5)) continue; b.yol.splice(i, 1); var n = y.n || 1; if (KAYIT.araYaz) KAYIT.araYaz(b.ad, { yol: n });
      if (window.MASAL && MASAL.ciz) dene('MASAL.ciz', function () { MASAL.ciz(b.ad + '_c' + n, { x: y.cx == null ? y.x : y.cx, z: y.cz == null ? y.z - 2 : y.cz, y: y.y, boy: y.boy }); }); if (!B.atla || !MV.sessiz) b.soyle(b.ad + '_yol' + n); olay('yol', { diyar: b.ad, n: n }); return; }
  }
  function guncelle(dt) {
    if (!b || !b.hazir) return; b.t += dt; var i, a, u, h; if (KAYIP.durumu === 'sahne' && b.evre !== 'bitti') { if (b.tanim.guncelle) dene(b.ad + '.guncelle', function () { b.tanim.guncelle(b, dt); }); return; }   // hikâye sahnesi üstte: diyar canlı durur, akış bekler
    if (b.tanim.guncelle) dene(b.ad + '.guncelle', function () { b.tanim.guncelle(b, dt); });   // eslint-disable-line
    if (!b) return;
    if (b.evre === 'gez') {
      if (b.yol.length) yolBakis();
      for (i = 0; i < b.alanlar.length; i++) { a = b.alanlar[i]; if (!a.bitti && uz(OYUNCU.x, OYUNCU.z, a.x, a.z) < a.r) { alanGir(a); break; } }
      var da = b.tanim.devAlani; if (b.evre === 'gez' && da && !siradaki() && uz(OYUNCU.x, OYUNCU.z, da.x, da.z) < (da.r || 7) - .8) devBasla();
      if (b.izBek > 0 && (b.izBek -= dt) <= 0 && (h = hedef())) izAkit(h.x, h.z, 3);
    } else if (b.evre === 'savas') {
      if (b.dalgaBek > 0) { if ((b.dalgaBek -= dt) <= 0) dalgaDogur(); }
      else { a = bul(b.alan); alanaTopla(a, dt); u = canliSay(); var kalan = (a.a.dalga || []).length - b.dalgaNo; if (kalan > 0 && u <= (b.dalgaD.length <= 1 ? 0 : 1)) { b.dalgaBek = .7; } else if (kalan <= 0 && u === 0) alanBit(a); }
    } else if (b.evre === 'dev') {
      var dA = b.tanim.devAlani; if (dA && !(DEV.simdi && DEV.simdi.serbestAlan) && OYUNCU.durum === 'serbest' && OYUNCU.tasi && uz(OYUNCU.x, OYUNCU.z, dA.x, dA.z) > (dA.r || 7) + 3) { if ((b.disT = (b.disT || 0) + dt) > 1.5) { b.disT = 0; var ku = uz(OYUNCU.x, OYUNCU.z, dA.x, dA.z), kr = (dA.r || 7) - 1.6; OYUNCU.tasi({ x: dA.x + (OYUNCU.x - dA.x) / ku * kr, z: dA.z + (OYUNCU.z - dA.z) / ku * kr, yay: 3, sn: .9 }); } } else b.disT = 0;   // dev savaşında alanın dışında kalan Feza geri sıçrar
      if (DEV.simdi && b.devK !== DEV.simdi) KAMERA.dev(b.devK = DEV.simdi); if (b.dostT != null && (b.dostT += dt) > 9) { b.devSon = DEV.simdi || null; devBitti(); } }
    else if (b.evre === 'bitti' && b.bitis > 0 && (b.bitis -= dt) <= 0) { var S = { ad: b.ad, yildiz: b.yildiz, sure: b.t, dusme: b.dusme, vurulma: b.vurulma, yenilen: b.yenilen, esyalar: b.esyalar.slice(), dev: b.tanim.dev, d: b.devSon || DEV.simdi || null }; BOLUM.sonuclar.push(S); olay('bolumBitti', S); }
    if (!b) return;
    /* 8 sn ilerlemeyen çocuğa ayak ucunda altın ok */
    h = b.evre === 'gez' || b.evre === 'savas' ? hedef() : null; if (h) { u = uz(h.x, h.z, OYUNCU.x, OYUNCU.z); if (u < b.enIyi - 1.2 || b.evre === 'savas' && u < 4) { b.enIyi = Math.min(u, b.enIyi); b.aylak = 0; } b.aylak += dt; IZ.okVar = b.aylak > 8 || IZ.okVar && b.aylak > .8; if (IZ.okVar) { h = sonrakiNokta(OYUNCU.x, OYUNCU.z, h.x, h.z); var A = Math.atan2(h.x - OYUNCU.x, h.z - OYUNCU.z), f = Math.atan2(Math.sin(A - IZ.okA), Math.cos(A - IZ.okA)); IZ.okA += f * (1 - Math.exp(-8 * dt)); } } else IZ.okVar = false;
  }

  /* çömlek yolun ortasında kalıp geçidi (altın iz, dost, düşman) kapatmasın: yol kenarına kaydır */
  function yoldanCek(o, t) {
    if (!DUNYA.mesafe) return o; var L = t.harita && t.harita.alanlar || [], i, h = .25; for (i = 0; i < L.length; i++) if (L[i].rx && Math.hypot((o.x - L[i].x) / L[i].rx, (o.z - L[i].z) / L[i].rz) < .95) return o;
    for (i = 0; i < 14 && DUNYA.mesafe(o.x, o.z) > .5; i++) { var gx = DUNYA.mesafe(o.x + h, o.z) - DUNYA.mesafe(o.x - h, o.z), gz = DUNYA.mesafe(o.x, o.z + h) - DUNYA.mesafe(o.x, o.z - h), l = Math.hypot(gx, gz); if (l < 1e-3) { gx = 1; l = 1; } o.x -= gx / l * .15; o.z -= gz / l * .15; } return o;
  }
  /* alanlar arasında kapalı kalan yol var mı (bilgi().kapaliYol; bölümün kendi mekaniği sonradan açıyorsa sorun değil) */
  function yolBak() { var R = [], p = b.tanim.basla || { x: 0, z: 0 }, q = b.alanlar.concat(b.tanim.devAlani && !b.devKapi ? [Object.assign({ ad: 'dev' }, b.tanim.devAlani)] : []); if (DUNYA.gorus && DUNYA.yol) q.forEach(function (a) { var n = DUNYA.yol(p.x, p.z, a.x, a.z); if (n && n.x === a.x && n.z === a.z && !DUNYA.gorus(p.x, p.z, a.x, a.z)) R.push((p.ad || 'basla') + '>' + a.ad); p = a; }); return R; }
  /* ---------- açma / kapama ---------- */
  function renkler(r) {
    r = r || {}; SAHNE.sahne.background = new THREE.Color(r.gok || r.perde || '#1a1440'); SAHNE.sahne.fog = r.sis ? new THREE.Fog(r.sis, r.sisYakin || 16, r.sisUzak || 34) : null; if (MV.ortam) MV.ortam.value.set('#ffffff').lerp(new THREE.Color(r.isik || '#ffffff'), .5);
  }
  var acN = 0; async function ac(ad, o) { var n = ++acN; try { return await ac0(ad, o); } finally { if (n === acN) MV.kapali = false; } }
  async function ac0(ad, o) {
    o = o || {}; kapat(); MV.kapali = true; if (MV.paket) await MV.paket(ad); var t = T[ad] || yedekTanim(ad), c, i; izKur(); b = yeniB(ad, t, o); var bu = b; MV.kapali = true; SAHNE.ekle(b.grup); renkler(t.renk);
    if (window.DEKOR && DEKOR.tema) dene('DEKOR.tema', function () { DEKOR.tema(ad); });
    try { await DUNYA.kur(t.harita); var dy = DUNYA.y(0, 0); if (!isFinite(dy)) throw new Error('DUNYA.y sayı değil'); DUNYA.yakinBos && DUNYA.yakinBos(0, 0, .5); } catch (e) { KAYIP.hata('DUNYA.kur (kaba zemine geçildi)', e); if (!DUNYA.yedek) { yedekDunya(); await DUNYA.kur(t.harita); } } await MV.nefes(0); if (b !== bu) return null;
    if (t.kur) await deneS(ad + '.kur', function () { return Promise.resolve(t.kur(bu)); }, 30); if (b !== bu) return null; if (MV.derle && MV.hazir && DUNYA.grup) await dene('derle', function () { return MV.derle(DUNYA.grup); });   // ekran kartı dünyayı arkada hazırlarken kurulum sürer (bölüm yerin boyasına ek yaptıktan sonra)
    if (window.DEKOR) {
      var kb = KAYIT.bolum(ad); (t.sandiklar || []).forEach(function (s, n) { if (!DEKOR.sandik) return; var q = Object.assign({}, s); if (kb.sandik.indexOf(n) >= 0) q.icerik = null; q.acildi = function () { if (kb.sandik.indexOf(n) < 0) { kb.sandik.push(n); KAYIT.yaz(); } }; b.sandiklar.push(dene('sandik', function () { return DEKOR.sandik(q); })); });
      if (DEKOR.comlek) (t.comlekler || []).forEach(function (s) { dene('comlek', function () { DEKOR.comlek(yoldanCek(Array.isArray(s) ? { x: s[0], z: s[1] } : Object.assign({}, s), t)); }); }); if (DEKOR.fener) (t.fenerler || []).forEach(function (s) { dene('fener', function () { DEKOR.fener(Array.isArray(s) ? { x: s[0], z: s[1] } : s); }); });
      if (DEKOR.kapi) { b.alanlar.forEach(function (a) { if (a.a.kapi) { a.kapi = dene('kapi', function () { return DEKOR.kapi(a.a.kapi); }); if (a.kapi) a.kapi.ac(); } }); if (t.devKapi) { b.devKapi = dene('devKapi', function () { return DEKOR.kapi(t.devKapi); }); if (b.devKapi) b.devKapi.kapa(); } }
    }
    await MV.nefes(0); if (OYUNCU.hazirla) await deneS('OYUNCU.hazirla', function () { return Promise.resolve(OYUNCU.hazirla(bu)); }, 30);
    if (window.YOLDAS && YOLDAS.getir && t.yoldas) b.yoldas = await deneS('YOLDAS.getir', function () { var y = YOLDAS.getir(t.yoldas); return y && y.hazir && y.hazir.then ? y.hazir.then(function () { return y; }) : Promise.resolve(y); }, 30);
    if (DEV.hazirla && t.dev) await deneS('DEV.hazirla', function () { return Promise.resolve(DEV.hazirla(t.dev, bu)); }, 30); if (b !== bu) return null;
    /* başlangıç yeri */
    var bas = t.basla || { x: 0, z: 0, yon: 0 }, X = bas.x, Z = bas.z, yon = bas.yon || 0, da = t.devAlani; if (o.dev && da) { b.alanlar.forEach(function (a) { a.bitti = true; }); if (b.devKapi) b.devKapi.ac(); X = da.x; Z = da.z + (da.r || 7) - 1.6; yon = Math.PI; }
    else if (o.alan && bul(o.alan)) { for (i = 0; i < b.alanlar.length && b.alanlar[i].ad !== o.alan; i++) b.alanlar[i].bitti = true; c = bul(o.alan); X = c.x; Z = c.z; }
    else if (o.bas || o.dev) { if (KAYIT.araSil && !o.dev) KAYIT.araSil(); }
    else if (c = KAYIT.araOku && KAYIT.araOku(ad)) {                                                 // yarım kalan diyar: biten alanlar bitmiş, kapıları açık; Feza en son bitirdiği alanda uyanır
      var sn0 = null; b.alanlar.forEach(function (a) { if (c.alan.indexOf(a.ad) < 0) return; a.bitti = a.girdi = true; if (a.kapi) dene('kapi', function () { a.kapi.ac(); }); if (t.alanBitti) dene('alanBitti', function () { t.alanBitti(bu, a.ad); }); }); c.alan.forEach(function (k) { var q = bul(k); if (q && (q.a.dalga && q.a.dalga.length || !sn0)) sn0 = q; });   /* gizli köşede (kapalı duvarın ardında) uyanmasın */
       b.yol = b.yol.filter(function (y) { return c.yol.indexOf(y.n || 1) < 0; });
      if (sn0) { X = sn0.x; Z = sn0.z; } if (!siradaki() && b.devKapi) b.devKapi.ac(); b.surdu = true;
    }
    c = DUNYA.yakinBos ? DUNYA.yakinBos(X, Z, .5) : null; if (c) { X = c.x; Z = c.z; } OYUNCU.koy(X, Z, yon); b.kapaliYol = dene('yolBak', yolBak) || [];
    KAMERA.izle(OYUNCU, { ileri: 1.2 }); KAMERA.kur({ boy: 11.8, hedef: { x: X, z: Z }, sinir: t.harita && t.harita.sinir || null });
    if (window.EFEKT && EFEKT.hava) dene('hava', function () { EFEKT.hava(t.hava || null); });
    var isK = MV.hiz && MV.hiz.isinTopla ? await deneS('bölüm ısıtması', function () { return MV.hiz.isinTopla(bu, !o.dev); }, 20) : null; if (b !== bu) return null;
    if (MV.isitParca && MV.hazir) await deneS('ısıtma', function () { return MV.isitParca(SAHNE.sahne, null, true); }, 15); if (MV.hiz && MV.hiz.isin) await deneS('bölüm ısıtması', function () { return MV.hiz.isin(bu, isK); }, 20); if (b !== bu) return null;   // ilk açılışta MV.isit zaten ısıtır
    if (window.MUZIK && MUZIK.calis) dene('muzik', function () { MUZIK.calis(t.muzik || ad); MUZIK.yogun && MUZIK.yogun(0); }); MV.kapali = false; b.evre = 'gez'; b.hazir = true; if (!o.dev && !o.alan) b.izBek = 1.2; if (t.basla_f) dene('basla_f', function () { t.basla_f(b); }); if (o.dev) devBasla(o.evre); return b;
  }
  function kapat() {
    if (!b) return; var x = b; b = null; IZ.okVar = false; IZ.sure = IZ.ok = 0; if (izM) izM.count = 0; KAMERA.dev(null); KAMERA.izle(null);
    dene('DEV.kapat', function () { DEV.kapat && DEV.kapat(); DEV.bosalt && DEV.bosalt(); }); dene('DUSMAN.bosalt', function () { DUSMAN.bosalt ? DUSMAN.bosalt() : DUSMAN.temizle && DUSMAN.temizle(); }); dene('SILAH.bosalt', function () { window.SILAH && SILAH.bosalt && SILAH.bosalt(); }); dene('SAVAS.temizle', function () { window.SAVAS && SAVAS.temizle && SAVAS.temizle(); }); dene('GANIMET.temizle', function () { window.GANIMET && GANIMET.temizle && GANIMET.temizle(); }); dene('ISARET.temizle', function () { window.ISARET && ISARET.temizle && ISARET.temizle(); });
    dene('YOLDAS', function () { window.YOLDAS && YOLDAS.birak && YOLDAS.birak(); }); dene('OYUNCU.birak', function () { OYUNCU.birak && OYUNCU.birak(); }); var PR = []; x.grup.traverse(function (o) { PR.push(o); }); if (x.tanim.bosalt) dene(x.ad + '.bosalt', function () { x.tanim.bosalt(x); }); dene('DEKOR.bosalt', function () { window.DEKOR && DEKOR.bosalt && DEKOR.bosalt(); }); dene('DUNYA.bosalt', function () { DUNYA.bosalt && DUNYA.bosalt(); });
    SAHNE.cikar(x.grup); BOLUM.birak(x.grup); if (MV.hiz && MV.hiz.birakHep) MV.hiz.birakHep(PR.filter(function (o) { return !o.parent && o !== x.grup; })); if (MV.boyalar && MV.hazir) MV.boyalar.length = Math.min(MV.boyalar.length, boyaN || (boyaN = MV.boyalar.length)); SAHNE.sahne.fog = null; if (MV.ortam) MV.ortam.value.set('#ffffff');
  }
  /* bir ağacın geometri ve boyalarını ekran kartından bırak (userData.ortak = true olan kalır) */
  function birak(g) { MV.birak(g); }

  window.BOLUM = {
    tanim: function (ad, t) { T[ad] = t; t.ad = ad; var q = DIYAR[ad]; if (q && q.dev) { t.dev = q.dev; t.yoldas = t.yoldas || q.yoldas; } }, tanimlar: T, sonuclar: [], ac: ac, kapat: kapat, birak: birak, hedef: hedef, get simdi() { return b; },
    bilgi: function () {
      if (!b) return { bolum: null }; var O = OYUNCU, o = { bolum: b.ad, alan: b.alan, evre: b.evre, x: +(+O.x).toFixed(2), z: +(+O.z).toFixed(2), can: O.can, canMax: O.canMax, dusme: b.dusme, vurulma: b.vurulma, yenilen: b.yenilen, dusman: (DUSMAN.canli || []).length, kalanAlan: b.alanlar.filter(function (a) { return !a.bitti; }).length, sure: +b.t.toFixed(1), kademe: b.kademe, kapaliYol: b.kapaliYol, yedek: Y.filter(function (k) { return window[k].yedek; }) };
      o.dev = DEV.bilgi ? dene('DEV.bilgi', function () { return DEV.bilgi(); }) || null : null; if (b.tanim.bilgi) Object.assign(o, dene('bilgi', function () { return b.tanim.bilgi(b); })); return o;
    }
  };
  KAYIP.sistem('bolum', { sira: 40, guncelle: guncelle, herKare: function (dt) { if (b && b.hazir) izCiz(KAYIP.durumu === 'mola' || KAYIP.durumu === 'canta' ? 0 : dt); } });

  /* ================= KABA YEDEKLER: gerçek dosya (dunya, oyuncu, dusman, dev) gelince hiç çalışmaz ================= */
  var Y = ['DUNYA', 'OYUNCU', 'DUSMAN', 'DEV'];
  function yedekTanim(ad) {
    var q = window.DIYAR && DIYAR[ad] || { renk: '#66bb88', perde: '#224466', dus: ['mantik'], dev: 'mese', yoldas: 'piril' }, x = function (r, h, k) { return '#' + new THREE.Color(r).lerp(new THREE.Color(h), k).getHexString(); }, R = [x(q.renk, '#8a7a6a', .35), q.perde], D = [q.dus[0], q.dus[1] || q.dus[0], q.dus[2] || q.dus[0]];
    return { ad: ad, yedek: true, dev: q.dev, yoldas: q.yoldas, muzik: ad, renk: { gok: R[1], perde: R[1] }, yol: [{ x: 2, z: -7, r: 2.5, n: 1 }, { x: -1, z: -20, r: 2.5, n: 2 }, { x: 1, z: -35, r: 2.5, n: 3 }],
      harita: { tohum: 3, sinir: [-10, -52, 14, 9], alanlar: [{ ad: 'a0', tur: 'elips', x: 0, z: 0, rx: 6, rz: 5, y: 0 }, { ad: 'a1', tur: 'elips', x: 3, z: -13, rx: 6.5, rz: 5.5, y: 0 }, { ad: 'a2', tur: 'elips', x: -2, z: -27, rx: 6.5, rz: 5.5, y: 0 }, { ad: 'dev', tur: 'elips', x: 2, z: -43, rx: 8, rz: 7.5, y: 0 }], yollar: [{ nok: [[0, 0], [2, -7], [3, -13]], en: 3.4, y: 0 }, { nok: [[3, -13], [-1, -20], [-2, -27]], en: 3.4, y: 0 }, { nok: [[-2, -27], [1, -35], [2, -43]], en: 3.4, y: 0 }], boya: { ana: [R[0], R[0]], yol: ['#c9ad84', '#d8c09a'], kenar: '#efe6c8', yamac: ['#6b4a58', '#4a3350'], leke: '#ffffff' }, dis: { renk: R[1], tur: 'bosluk', y: -3 } },
      basla: { x: 0, z: 1, yon: Math.PI }, devAlani: { x: 2, z: -43, r: 7.4 }, alanlar: [{ ad: 'a1', x: 3, z: -13, r: 4.5, dalga: [[[D[0], 3]], [[D[0], 2], [D[1], 1]]] }, { ad: 'a2', x: -2, z: -27, r: 4.5, dalga: [[[D[1], 2], [D[2], 1]]], seckin: D[0] }] };
  }
  BOLUM.ornekTanim = yedekTanim;
  function yedekDunya() {
    var h = null, g = null, E = [], pp = { x: 0, z: 0 };
    function parcaU(p, a, b2) { var vx = b2[0] - a[0], vz = b2[1] - a[1], t = kis(((p.x - a[0]) * vx + (p.z - a[1]) * vz) / (vx * vx + vz * vz || 1), 0, 1); return uz(p.x, p.z, a[0] + vx * t, a[1] + vz * t); }
    var q = { x: 0, z: 0 }; function mes(x, z) { if (!h) return 9; var m = -99, i, j, a; q.x = x; q.z = z; for (i = 0; i < (h.alanlar || []).length; i++) { a = h.alanlar[i]; var rx = a.rx || 5, rz = a.rz || 5, X = a.x, Z = a.z; if (a.nok) { X = Z = 0; a.nok.forEach(function (n) { X += n[0] / a.nok.length; Z += n[1] / a.nok.length; }); rx = rz = 5; } m = Math.max(m, (1 - Math.hypot((x - X) / rx, (z - Z) / rz)) * Math.min(rx, rz)); } for (i = 0; i < (h.yollar || []).length; i++) { a = h.yollar[i]; for (j = 0; j + 1 < a.nok.length; j++) m = Math.max(m, a.en / 2 - parcaU(q, a.nok[j], a.nok[j + 1])); } return m; }
    window.DUNYA = { yedek: true, kur: function (t) {
      h = t || { alanlar: [{ x: 0, z: 0, rx: 9, rz: 9 }], yollar: [] }; g = new THREE.Group(); var bo = h.boya || {}, C = function (r, y, o) { return MV.boya({ renk: r, isl: 0, yum: .1, desen: o || 'c*=.93+.14*gr(p.xz*.35);' }); }, ana = C(new THREE.Color((bo.ana || ['#6a6'])[0])), yol = C(new THREE.Color((bo.yol || ['#ca8'])[0])), ya = C(new THREE.Color((bo.yamac || ['#645'])[0]));
      (h.alanlar || []).forEach(function (a, i) { if (!a.rx) return; var s = new THREE.Mesh(new THREE.CylinderGeometry(1, .9, 2.5, 56), [ya, ana, ya]); s.scale.set(a.rx + .3, 1, a.rz + .3); s.position.set(a.x, -1.25 - i * .002, a.z); g.add(s); });
      (h.yollar || []).forEach(function (r) { for (var j = 0; j + 1 < r.nok.length; j++) { var a = r.nok[j], c = r.nok[j + 1], u = uz(a[0], a[1], c[0], c[1]), s = new THREE.Mesh(new THREE.BoxGeometry(r.en, 2.4, u + r.en * .4), yol); s.position.set((a[0] + c[0]) / 2, -1.21, (a[1] + c[1]) / 2); s.rotation.y = Math.atan2(c[0] - a[0], c[1] - a[1]); g.add(s); } }); SAHNE.ekle(g); return Promise.resolve(); },
      y: function () { return 0; }, mesafe: mes, alan: function (x, z) { var L = h && h.alanlar || []; for (var i = 0; i < L.length; i++) if (Math.hypot((x - L[i].x) / (L[i].rx || 5), (z - L[i].z) / (L[i].rz || 5)) < 1) return L[i].ad; return null; }, gorus: function () { return true; }, bos: function (x, z, r) { return mes(x, z) > r; },
      yakinBos: function (x, z, r) { pp.x = x; pp.z = z; for (var k = 0; k < 90; k++) { var a = k * 2.4, u = k * .09; if (mes(x + Math.sin(a) * u, z + Math.cos(a) * u) > r) { pp.x = x + Math.sin(a) * u; pp.z = z + Math.cos(a) * u; break; } } return pp; },
      it: function (o, r) { var c = false, i, e; for (i = 0; i < E.length; i++) { e = E[i]; if (e.kapali || !e.r) continue; var u = uz(o.x, o.z, e.x, e.z); if (u < e.r + r && u > 1e-4) { o.x = e.x + (o.x - e.x) / u * (e.r + r); o.z = e.z + (o.z - e.z) / u * (e.r + r); c = true; } } for (i = 0; i < 4; i++) { var m = mes(o.x, o.z); if (m >= r) break; var gx = mes(o.x + .05, o.z) - mes(o.x - .05, o.z), gz = mes(o.x, o.z + .05) - mes(o.x, o.z - .05), l = Math.hypot(gx, gz) || 1; o.x += gx / l * (r - m); o.z += gz / l * (r - m); c = true; } return c; },
      engel: function (e) { var k = Object.assign({}, e); E.push(k); return { kaldir: function () { var i = E.indexOf(k); if (i >= 0) E.splice(i, 1); }, ac: function (a) { k.kapali = !!a; } }; },
      yol: function (x, z, tx, tz) { // yol noktaları üzerinden kaba arama
        var N = [], i; if (h) { (h.yollar || []).forEach(function (r) { r.nok.forEach(function (n) { N.push(n); }); }); } pp.x = tx; pp.z = tz; function duz(a, c, d, e2) { for (var k = 1; k < 8; k++) if (mes(a + (d - a) * k / 8, c + (e2 - c) * k / 8) < .35) return false; return true; } if (duz(x, z, tx, tz)) return pp;
        var en = 1e9, s = N.map(function (n) { return uz(n[0], n[1], tx, tz); }), kay = [], D2 = N.map(function (n, k) { return duz(n[0], n[1], tx, tz) ? s[k] : 1e6; }); for (var t = 0; t < N.length; t++) for (i = 0; i < N.length; i++) for (var j = 0; j < N.length; j++) { var y = D2[j] + uz(N[i][0], N[i][1], N[j][0], N[j][1]); if (y < D2[i] && duz(N[i][0], N[i][1], N[j][0], N[j][1])) D2[i] = y; }
        for (i = 0; i < N.length; i++) { var w = D2[i] + uz(x, z, N[i][0], N[i][1]); if (uz(x, z, N[i][0], N[i][1]) > .6 && w < en && duz(x, z, N[i][0], N[i][1])) { en = w; pp.x = N[i][0]; pp.z = N[i][1]; } } return pp; },
      gecici: function () { return { bitir: function () { } }; }, bosalt: function () { if (g) { SAHNE.cikar(g); birak(g); } g = null; h = null; E.length = 0; } };
  }
  if (!window.DUNYA) yedekDunya();
  function top3(r, renk) { var g = new THREE.Group(), m = MV.parca(new THREE.SphereGeometry(r, 20, 14), MV.boya({ renk: new THREE.Color(renk), yum: .1 }), 5); m.position.y = r; g.add(m); var a = MV.boya({ renk: 0xffffff, isl: .8 }), c = MV.boya({ renk: 0x2b1540, isl: 1 }); [-1, 1].forEach(function (s) { var e = new THREE.Mesh(new THREE.SphereGeometry(r * .3, 14, 10), a), f = new THREE.Mesh(new THREE.SphereGeometry(r * .17, 12, 8), c); e.position.set(s * r * .36, r * 1.3, r * .75); f.position.set(s * r * .36, r * 1.3, r * .95); g.add(e, f); }); return g; }
  if (!window.OYUNCU) (function () {
    var O = window.OYUNCU = { yedek: true, x: 0, y: 0, z: 0, yon: 0, hiz: 0, r: .38, can: 5, canMax: 5, iksir: 2, durum: 'serbest', k: null, silah: null, vurT: 0,
      hazirla: async function () { if (!O.k) try { await KARAKTER.yukle('feza'); O.k = KARAKTER.olustur('feza', 'biz'); } catch (e) { O.k = null; } if (!O.k) { var g = top3(.6, '#ff8a3a'); O.k = { grup: g, guncelle: function () { } }; } O.k.olcu = 1.7 / (O.k.boy || 1.7); O.k.grup.scale.setScalar(O.k.olcu); SAHNE.ekle(O.k.grup); },
      koy: function (x, z, yon) { O.x = x; O.z = z; O.yon = yon || 0; O.can = O.canMax; O.durum = 'serbest'; }, birak: function () { if (O.k) SAHNE.cikar(O.k.grup); },
      vurul: function (o) { if (O.dok > 0) return; O.dok = 1; O.can -= o && o.guc || 1; OLAY.emit('oyuncuVuruldu', o); if (O.can <= 0) { OLAY.emit('oyuncuDustu'); O.durum = 'dusuk'; O.kalk = 2; } }, iyi: function (n) { O.can = Math.min(O.canMax, O.can + n); }, kilitle: function (k) { O.kilit = k; }, tasi: function () { }, anim: function () { } };
    KAYIP.sistem('oyuncu', { sira: 20, guncelle: function (dt) {
      if (!b || !b.hazir || !O.k) return; O.dok = Math.max(0, (O.dok || 0) - dt); if (O.durum === 'dusuk') { if ((O.kalk -= dt) <= 0) { O.durum = 'serbest'; O.can = O.canMax; O.dok = 2; OLAY.emit('oyuncuKalkti'); } }
      var Y2 = GIRDI.yurume, g = O.durum === 'dusuk' || O.kilit ? 0 : Y2.guc, h = 4.6 * g; O.hiz = MV.yak(O.hiz, h, 12, dt); if (g) { var f = Math.atan2(Y2.x, Y2.z) - O.yon; f = Math.atan2(Math.sin(f), Math.cos(f)); O.yon += f * (1 - Math.exp(-14 * dt)); O.x += Y2.x * h * dt; O.z += Y2.z * h * dt; } DUNYA.it(O, O.r); O.y = DUNYA.y(O.x, O.z);
      O.vurT -= dt; if (GIRDI.tus.kilic.basili && O.vurT <= 0 && O.durum === 'serbest') { O.vurT = .4; O.don = .3; var L = DUSMAN.canli || []; for (var i = L.length; i--;) if (uz(L[i].x, L[i].z, O.x, O.z) < 2 + (L[i].r || .5) && L[i].vurul) L[i].vurul({ guc: 10, yon: O.yon }); if (DEV.simdi && DEV.simdi.vurul && uz(DEV.simdi.x, DEV.simdi.z, O.x, O.z) < 2 + DEV.simdi.r) DEV.simdi.vurul({ guc: 10 }); }
      O.k.grup.position.set(O.x, O.y, O.z); O.k.grup.rotation.y = O.yon + (O.vurT > .1 ? Math.sin((.4 - O.vurT) / .3 * 6.28) : 0); O.k.guncelle(dt, Y2.x * O.hiz, Y2.z * O.hiz);
    } });
  })();
  if (!window.DUSMAN) (function () {
    var L = []; window.DUSMAN = { yedek: true, canli: L, tanim: function () { }, temizle: function () { L.forEach(function (d) { SAHNE.cikar(d.grup); }); L.length = 0; },
      cagir: function (tur, x, z, o) { var r = o && o.seckin ? .8 : .5, d = { id: Math.random(), tur: tur, takim: 'dusman', x: x, y: 0, z: z, r: r, boy: r * 2, can: o && o.seckin ? 60 : 30, durum: 'gez', yon: 0, t: 0, grup: top3(r, '#' + ('00000' + (tur.split('').reduce(function (a, c) { return a * 31 + c.charCodeAt(0) & 0xffffff; }, 7) | 0x606060).toString(16)).slice(-6)) }; d.vurul = function (v) { d.can -= v.guc; d.don = .25; d.x += Math.sin(v.yon) * .5; d.z += Math.cos(v.yon) * .5; OLAY.emit('vurus', { v: d, o: v }); if (d.can <= 0) { L.splice(L.indexOf(d), 1); SAHNE.cikar(d.grup); if (window.SAVAS && SAVAS.cikar) SAVAS.cikar(d); OLAY.emit('dusmanYenildi', { d: d }); if (window.EFEKT && EFEKT.puf) EFEKT.puf(d); } }; L.push(d); SAHNE.ekle(d.grup); if (window.SAVAS && SAVAS.ekle) { d.canMax = d.can; d.agir = .2; d.kapali = function () { return false; }; SAVAS.ekle(d); } return d; } };
    KAYIP.sistem('dusman', { sira: 25, guncelle: function (dt) { for (var i = 0; i < L.length; i++) { var d = L[i], dx = OYUNCU.x - d.x, dz = OYUNCU.z - d.z, u = Math.hypot(dx, dz) || 1; d.t += dt; d.yon = Math.atan2(dx, dz); d.don = Math.max(0, (d.don || 0) - dt); if (u > 1.3 && !d.don) { d.x += dx / u * 1.6 * dt; d.z += dz / u * 1.6 * dt; } else if (d.t > 2.4) { d.t = 0; OYUNCU.vurul({ guc: 1 }); } for (var j = 0; j < i; j++) { var e = L[j], a = d.x - e.x, c = d.z - e.z, w = Math.hypot(a, c) || 1; if (w < 1) { d.x += a / w * (1 - w) * .5; d.z += c / w * (1 - w) * .5; } } DUNYA.it(d, d.r); d.grup.position.set(d.x, Math.abs(Math.sin(d.t * 6)) * .25, d.z); d.grup.rotation.y = d.yon; d.grup.scale.setScalar(d.don ? 1.2 : 1); } } });
  })();
  if (!window.DEV) (function () {
    var d = null; window.DEV = { yedek: true, get simdi() { return d; }, tanim: function () { }, kapat: function () { if (d) { SAHNE.cikar(d.grup); if (window.SAVAS && SAVAS.cikar) SAVAS.cikar(d); } d = null; }, bilgi: function () { return d ? { ad: d.ad, evre: d.evre, pay: d.can / 200, sure: d.t } : null; },
      baslat: function (ad, o) { d = { ad: ad, x: o.x, z: o.z - 1, r: 1.7, can: 200, evre: o.evre || 1, t: 0, grup: top3(1.8, '#b05ad0'), b: o }; d.vurul = function (v) { d.can -= v.guc; d.don = .2; OLAY.emit('vurus', { v: d, o: v }); if (d.can <= 0 && !d.son) { d.son = 1.5; OLAY.emit('dev', { ad: ad, evre: 'dost' }); } }; SAHNE.ekle(d.grup); if (window.SAVAS && SAVAS.ekle) { d.id = 'dev'; d.tur = ad; d.takim = 'dusman'; d.y = 0; d.boy = 3.6; d.canMax = 200; d.agir = 1; d.yon = 0; d.devMi = true; d.kapali = function () { return false; }; SAVAS.ekle(d); } OLAY.emit('dev', { ad: ad, evre: 'gelis' }); } };
    KAYIP.sistem('dev', { sira: 25, guncelle: function (dt) { if (!d) return; d.t += dt; d.don = Math.max(0, (d.don || 0) - dt); var k = 1 + .05 * Math.sin(d.t * 5) + (d.don ? .1 : 0); d.grup.position.set(d.x, 0, d.z); d.grup.rotation.y = Math.atan2(OYUNCU.x - d.x, OYUNCU.z - d.z); d.grup.scale.setScalar(k); if (d.son && (d.son -= dt) <= 0) { d.son = 0; OLAY.emit('dev', { ad: d.ad, evre: 'son' }); } } });
  })();
})();
