/* Yaramazlar: tanım, havuz, davranış (gez → uyarı → saldırı → açık), sırayla saldırma, sersemleme; sisi çözülünce güler, el sallar, zıplayıp gider. Sahibi: savas.
   DUSMAN.tanim(ad,{can,hiz,r,boy,agir,sinif:'yakin'|'uzak'|'ucan'|'destek',mesafe,puan,kur(d),canlan(d,dt),saldirilar:[…],vuruldu(d,o),yenildi(d),kapali(d,o),dost}) · örnek dus_mantik.js
   can: "ilk kılıç" ölçüsü, HER DİYARDA AYNI (küçük 30 = 3 vuruş, orta 55); diyarın gücüyle ZORLUK.can() kendiliğinden büyütür. PLAN §2'deki yaramazların boyu aşağıdaki KUCUK/ORTA listesinden okunur; ayar için tanımda dayan (kat).
   cagir(tur,x,z,{seckin,altin,uyanik,yon, olcek:1 (boy), can:1 (canın katı)}) → d · dağılan/içinden küçüğü çıkan yaramaz: yenildi(d) içinde cagir(…,{olcek:.6,can:.3,uyanik:true})
   El sallama: kk.p içinde kolR/kanatR/yuzgecR/onR varsa kendiliğinden kalkıp sallanır; başka biçimde tanımda el(d, k 0..1 kalkış, s -1..1 sallanış) yaz. */
(function () {
  'use strict';
  var PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, kis = MV.kis, sar = SAVAS.sar, T = {}, L = [], SIR = [], HAV = {}, P = { x: 0, y: 0, z: 0 }, tohum = 11, uyanT = 0,
    /* küçük 30, orta 55 (ilk kılıç ölçüsü, PLAN §7); burada adı geçenin dosyasındaki can sayısına bakılmaz, ince ayar: tanımda dayan:1.2 */
    KUCUK = 'kozalak fenercik mantik yaprakcin baloncu balonbalik cekir davulcu cincin yarasacik paten kostebek simsekcik ucurtmacik kitapcik kart murekkep yumurtacik yavruejder korcuk tuycuk papagan yildizcik'.split(' '),
    ORTA = 'salyan kiskac samancik tasbebek takir2 kardan ufuruk koyun supurge semender firinkap aynakus ruyacik'.split(' ');
  function canOku(t) { return (KUCUK.indexOf(t.tur) >= 0 ? 30 : ORTA.indexOf(t.tur) >= 0 ? 55 : min(t.can || 30, 75)) * (t.dayan || 1); }
  function E(ad, o) { if (window.EFEKT && EFEKT[ad]) EFEKT[ad](P, o); }
  function dene(t, ad, a, b, c) { var f = t[ad]; if (f) try { return f.call(t, a, b, c); } catch (e) { KAYIP.hata((t.tur || t.ad || '?') + '.' + ad, e); } }

  /* ---------- saldırı motoru: düşman ve dev ortak ---------- */
  var MOTOR = {
    olc: function (d) { var h = d.hedefV && d.hedefV.can !== 0 ? d.hedefV : OYUNCU, H = d.hedef; H.v = h; H.x = h.x; H.z = h.z; H.uzaklik = Math.hypot(h.x - d.x, h.z - d.z); H.yon = Math.atan2(h.x - d.x, h.z - d.z); },
    don: function (d, yon, hiz, dt) { var f = sar(yon - d.yon), m = (hiz || 6) * (dt || ZAMAN.dt); d.yon = sar(d.yon + kis(f, -m, m)); return abs(f) < .08; },
    isaretKur: function (d, s, sure) {
      var i = s.isaret; if (!i || !window.ISARET) return null; if (typeof i === 'function') i = i(d); if (!i) return null; var o = Object.assign({ x: d.x, z: d.z, yon: d.yon, anlam: 'kac', sure: sure, dolar: true }, i); if (i.hedefte) { o.x = d.hedef.x; o.z = d.hedef.z; } var bk = d.seckin ? 1.2 : d.kucuk || 1; if (bk !== 1 && !i.hedefte) { if (o.boy) o.boy *= bk; if (o.r) o.r *= bk; }
      return ISARET.goster(o);
    },
    isaretYaz: function (d, s) { var i = d._isr, t = s.isaret; if (!i || !t) return; if (t.hedefte) { i.x = d.nisan.x; i.z = d.nisan.z; } else if (!t.sabit) { i.x = d.x; i.z = d.z; i.yon = d.yon + (t.yonEk || 0); } },
    isaretBitir: function (d) { if (d._isr) { if (d._isr.bitir) d._isr.bitir(); d._isr = null; } },
    sec: function (d, liste, uzak) { var top = 0, i, s, bek = d._bek; for (i = 0; i < liste.length; i++) { s = liste[i]; s._u = 0; if (bek[s.ad] > ZAMAN.t || s.enAz && (d.sira || 0) < s.enAz) continue; if (s.menzil && (uzak < s.menzil[0] || uzak > s.menzil[1])) continue; if (s.kosul && !s.kosul(d)) continue; s._u = (s.agirlik || 1) * (s === d.sonS ? .35 : 1); top += s._u; } if (!top) return null; var r = d.rnd() * top; for (i = 0; i < liste.length; i++) if (liste[i]._u && (r -= liste[i]._u) <= 0) return liste[i]; return null; },
    basla: function (d, s) { d.s = d.saldiri = s; d.durum = 'uyari'; d.t = 0; d.p = 0; d.nisan.x = d.hedef.x; d.nisan.z = d.hedef.z; var us = s.uyari === undefined ? .9 : s.uyari; d.uyariSn = us * ZORLUK.uyari(); if (us >= .5) d.uyariSn = max(d.uyariSn, ZORLUK.enAz()); d.kilitli = false; d.vurdu = false; dene(s, 'basla', d); d._isr = MOTOR.isaretKur(d, s, d.uyariSn); SAVAS.ses(s.ses || 'uyari', { guc: d.devMi ? .8 : .45, hiz: d.devMi ? .8 : 1.1, ara: .1 }); },
    /* uyari/saldiri/acik adımı; bitince true */
    adim: function (d, dt) {
      var s = d.s; d.t += dt;
      if (d.durum === 'uyari') {
        d.p = min(1, d.t / d.uyariSn); var kp = ZORLUK.kilit(s.kilit === undefined ? .72 : s.kilit); if (d.p < kp) { if (s.don !== 0) MOTOR.don(d, d.hedef.yon, s.don || 5, dt); d.nisan.x = d.hedef.x; d.nisan.z = d.hedef.z; } else d.kilitli = true; dene(s, 'uyar', d, d.p, dt); MOTOR.isaretYaz(d, s);
        if (d.p >= 1) { MOTOR.isaretBitir(d); d.durum = 'saldiri'; d.t = 0; d.p = 0; d.ilk = true; }
      } else if (d.durum === 'saldiri') { d.p = min(1, d.t / (s.sure || .4)); dene(s, 'yap', d, d.p, dt); d.ilk = false; if (d.durum === 'saldiri' && (d.p >= 1 || d.erken)) { d.erken = false; MOTOR.acik(d, s.acik === undefined ? 1 : s.acik); } }
      else if (d.durum === 'acik') { d.p = min(1, d.t / d.acikSn); dene(s, 'acikta', d, d.p, dt); if (d.t >= d.acikSn) { MOTOR.bitir(d); return true; } }
      return false;
    },
    acik: function (d, sn) { d.durum = 'acik'; d.t = 0; d.p = 0; d.acikSn = max(.01, sn * ZORLUK.acik(d.devMi)); SAVAS.jetonBirak(d); },
    bitir: function (d) { var s = d.s; MOTOR.isaretBitir(d); if (s) { d._bek[s.ad] = ZAMAN.t + (s.bekle === undefined ? 2 : s.bekle) * ZORLUK.bekle(); d.sonS = s; dene(s, 'bitir', d); } d.s = d.saldiri = null; SAVAS.jetonBirak(d); }
  };

  /* ---------- düşman nesnesi ---------- */
  function yap(t) {
    var g = new THREE.Group(), d = { tur: t.tur, tanim: t, takim: 'dusman', grup: g, kk: null, x: 0, y: 0, z: 0, hedef: { x: 0, z: 0, uzaklik: 9, yon: 0, v: null }, nisan: { x: 0, z: 0 }, evi: { x: 0, z: 0 }, _bek: {}, nefes: 0 };
    d.rnd = MV.rasgele(tohum += 7); d.don = function (yon, hiz) { return MOTOR.don(d, yon, hiz); };
    d.git = function (x, z, hiz) { // hedefe yürü; engel varsa yoldan dolaş. true: vardı
      var dx = x - d.x, dz = z - d.z, u = Math.hypot(dx, dz); if (u < .12) return true; if (t.sinif !== 'ucan' && window.DUNYA && DUNYA.gorus && DUNYA.yol && u > 1) { if ((d._yolT -= ZAMAN.dt) < 0) { d._yolT = .3 + d.rnd() * .2; d._yolV = !DUNYA.gorus(d.x, d.z, x, z); if (d._yolV) { var y = DUNYA.yol(d.x, d.z, x, z); if (y) { d._yx = y.x; d._yz = y.z; } else d._yolV = false; } } if (d._yolV) { dx = d._yx - d.x; dz = d._yz - d.z; u = Math.hypot(dx, dz) || 1; } }
      var h = hiz === undefined ? t.hiz * ZORLUK.hiz() : hiz, k = min(1, u / .5); d.hvx = dx / u * h * k; d.hvz = dz / u * h * k; return false;
    };
    d.kos = d.git; d.vurul = function (o) { return vuruldu(d, o); }; if (t.kapali) d.kapali = function (o) { return !!t.kapali(d, o); }; d.sersemlet = function (sn) { sersemlet(d, sn); }; d.vurKutu = function (o) { return SAVAS.vur(Object.assign({ kaynak: d, takim: 'dusman', guc: 1, itme: 1.2 }, o)); };
    try { if (t.kur) t.kur(d); } catch (e) { KAYIP.hata(t.tur + '.kur', e); } if (!g.children.length) kutu(d, t.boy, t.renk || '#b06bff', t.r); g.traverse(function (a) { a.frustumCulled = a.frustumCulled; }); return d;
  }
  /* yedek görünüş: yuvarlak, gözlü jöle (görünüşü olmayan her düşman) */
  function kutu(d, boy, renk, r) {
    var g = new THREE.SphereGeometry(1, 22, 16), y = new THREE.MeshBasicMaterial({ color: '#ffffff' }), kr = new THREE.MeshBasicMaterial({ color: '#2b1540' }), m = MV.boya({ isl: .5, u: { uK: { value: new THREE.Color(renk) }, uB: { value: 0 } }, desen: 'c=mix(uK*.72,uK,smoothstep(-.7,.5,p.y)); c=mix(c,vec3(1.),uB); duz=max(duz,uB);' }), a = new THREE.Mesh(g, m), ic = new THREE.Group(), G = new THREE.SphereGeometry(1, 12, 10);
    a.scale.set(r * 1.1, boy / 2, r * 1.1); a.position.y = boy / 2; try { MV.konturEkle(a, 3); } catch (e) { } ic.add(a); [-1, 1].forEach(function (s) { var b = new THREE.Mesh(G, y), c = new THREE.Mesh(G, kr); b.scale.setScalar(r * .28); b.position.set(s * r * .38, boy * .62, r * .86); c.scale.setScalar(r * .15); c.position.set(s * r * .36, boy * .61, r * 1.08); ic.add(b, c); });
    d.grup.add(ic); d.kutu = ic; d.kk = { renk: function (h, k) { m.userData.u.uB.value = k; }, grup: ic, yedek: true };
  }
  function cagir(tur, x, z, o) {
    o = o || {}; var t = T[tur]; if (!t) { if (!cagir[tur]) { cagir[tur] = 1; if (window.MV) MV.eksik.push('dusman:' + tur); } t = T[tur] = hazirla(tur, { yedek: true, can: 30, boy: 1.2, r: .5, hiz: 2.4, renk: ['#b06bff', '#4ab8ff', '#7ed957', '#ff8a4a'][Object.keys(T).length % 4], saldirilar: [YEDEK_S] }); }
    var H = HAV[t.tur], d = H && H.length ? H.pop() : yap(t), n = d.seckin = !!o.seckin; d.altin = !!o.altin; d.olcek = (n ? 1.45 : 1) * (o.olcek || 1); d.kucuk = o.olcek || 1; d.yanik = d.buzlu = d.havaT = 0; d.r = (t.r || .5) * (n ? 1.3 : 1) * d.kucuk; d.boy = t.boy || 1.1; d.agir = t.agir || 0; d.ceyrek = 3; d.ikinci = false; d.altinT = 6; tac(d, n); d.parla = d.altin ? function (k) { d.kk && d.kk.renk && d.kk.renk(k > .4 ? '#ffffff' : '#ffc21e', max(k, .5)); } : null; d.canMax = d.can = max(1, Math.round(canOku(t) * (o.can || 1) * (n ? 3.3 : 1) * ZORLUK.can())); d._cg = 1;
    if (window.DUNYA && DUNYA.yakinBos) { var y = DUNYA.yakinBos(x, z, d.r); if (y) { x = y.x; z = y.z; } } d.x = d.evi.x = x; d.z = d.evi.z = z; d.y = SAVAS.yerY(x, z); d.hvx = d.hvz = d.vx = d.vz = d.ix = d.iz = 0; d.yon = o.yon === undefined ? Math.atan2(OYUNCU.x - x, OYUNCU.z - z) : o.yon; d.durum = 'dogus'; d.t = 0; d.p = 0; d.omur = 0; d.ezik = 0; d.ezikV = 0; d.savruk = 0; d.titre = 0; d.hizO = 0; d.dokunulmaz = true; d.uyanik = !!o.uyanik; d.s = d.saldiri = null; d.sonS = null; d.sersemSn = 0; d.alt = 0; d._yolT = 0; d._yolV = false; d.slot = Math.atan2(x - OYUNCU.x, z - OYUNCU.z); d.slotY = d.rnd() < .5 ? -1 : 1; d.dalT = 1 + d.rnd() * 2; d.hedefV = null; d.vurusTop = 0; d.saldirSay = 0; d.kosT = .3 + d.rnd() * .7; d.ucusY = 0; for (var b in d._bek) d._bek[b] = 0;
    SAHNE.sahne.add(d.grup); d.grup.visible = true; if (d.kk && d.kk.renk) d.kk.renk('#ffffff', 0); if (d.kk && d.kk.yuz && d.kk.yuz.don) d.kk.yuz.don(true); MOTOR.olc(d); L.push(d); SAVAS.ekle(d); d.dokunulmaz = true; dene(t, 'basla', d); yaz(d, 0); P.x = x; P.y = d.y + .4; P.z = z; if (window.EFEKT) { if (EFEKT.puf) E('puf', { renk: '#c7a6ff', boy: .55 * d.boy * d.olcek }); else E('toz', { n: 8, boy: .4 }); } SAVAS.ses('puf', { guc: .35, ara: .1 }); return d;
  }
  /* seçkinin altın tacı */
  var tacG = null, tacM = null;
  var tacS = null, tacYer = {}, isn = null, isV = null;
  /* tacın oturacağı yer: bedenin tepesi yukarıdan aşağı bir ışınla bir kez ölçülür (türe göre saklanır) */
  function tepe(d) {
    var k = d.tur, g = d.grup, en = -9; if (tacYer[k] !== undefined) return tacYer[k]; if (!isn) { isn = new THREE.Raycaster(); isV = new THREE.Vector3(); }
    var A = []; g.updateWorldMatrix(true, true); g.traverse(function (m) { if (m.isMesh && m.visible && !m.isInstancedMesh && m.name !== 'kontur' && m.material && !m.material.transparent) A.push(m); }); var ol = g.matrixWorld.getMaxScaleOnAxis() || 1;
    [0, .07, -.07].forEach(function (z) { isV.set(0, d.boy * 3, z); g.localToWorld(isV); isn.ray.origin.copy(isV); isn.ray.direction.set(0, -1, 0); isn.near = 0; isn.far = d.boy * 4 * ol; var h = isn.intersectObjects(A, false)[0]; if (h) { g.worldToLocal(isV.copy(h.point)); en = max(en, isV.y); } });
    var y0 = d.boy * (d.tanim.tacY || .97); return tacYer[k] = en > d.boy * .5 && en < d.boy * 1.7 ? en - .02 : y0;
  }
  function tac(d, var_) {
    if (!var_) { if (d._tac) d._tac.visible = false; return; } if (d._tac) { d._tac.visible = true; return; }
    if (!tacG) { var p = [], n = [], ix = [], N = 10; for (var i = 0; i <= N; i++) { var a = i / N * 2 * PI, u = i % 2 ? .34 : .16, r2 = i % 2 ? .3 : .25; p.push(sin(a) * .24, 0, cos(a) * .24, sin(a) * r2, u, cos(a) * r2); if (i < N) { var k = i * 2; ix.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); } } tacG = new THREE.BufferGeometry(); tacG.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); tacG.setIndex(ix); tacG.computeVertexNormals(); tacM = MV.boya({ isl: .8, cift: true, renk: '#ffc62e' }); }
    var yk = d.boy * (d.tanim.tacY || .97), S = window.SEKIL; try { yk = tepe(d); } catch (e) { KAYIP.hata('taç yeri', e); } if (S && S.birlestir && S.ag) try {   // küçük, yuvarlak hatlı altın taç: beş boncuklu uç + diyar renginde taş; şapkayı ve yüzü örtmez
      if (!tacS) { var K = [], j, q, al = ['#e08a16', '#ffe27a']; K.push({ g: new THREE.TorusGeometry(.2, .05, 8, 22).rotateX(PI / 2), konum: [0, .03, 0], renk: al, tur: 'metal' }); for (j = 0; j < 5; j++) { q = j / 5 * 2 * PI; K.push({ g: S.koni(.085, .22, { egri: 0 }), konum: [sin(q) * .195, .03, cos(q) * .195], donme: [cos(q) * .16, 0, -sin(q) * .16], renk: al, tur: 'metal' }, { g: S.top(.045, { seg: 9 }), konum: [sin(q) * .235, .27, cos(q) * .235], renk: ['#fff0b0', '#fffbe8'], tur: 'isik', cizgi: .7 }); } K.push({ g: S.top(.055, { seg: 10 }), konum: [0, .045, .245], renk: ['#8a4ae0', '#d9b0ff'], tur: 'parlak', cizgi: .7 }); tacS = S.birlestir(K); }
      var tg = d._tac = S.ag(tacS, { kalin: 2.5 }); tg.position.y = yk + .02; tg.rotation.set(.16, 0, .14); tg.scale.setScalar(Math.max(.62, d.boy * .66)); d.grup.add(tg); return; } catch (e) { KAYIP.hata('taç', e); }
    var m = d._tac = new THREE.Mesh(tacG, tacM); m.position.y = d.boy * (d.tanim.tacY || .97); m.rotation.z = .12; m.scale.setScalar(Math.max(.8, d.boy * .8)); try { if (MV.konturEkle) MV.konturEkle(m, 2.5); } catch (e) { } d.grup.add(m);
  }
  var YEDEK_S = { ad: 'zipla', menzil: [0, 3.4], uyari: .75, sure: .38, acik: 1.1, bekle: 2.1, isaret: { tur: 'cizgi', boy: 2.8, en: 1.1 }, yap: function (d, p, dt) { d.atil(p, dt, 3); d.ucusY = sin(PI * p) * .6; if (!d.vurdu && p > .15) d.vurdu = d.vurKutu({ bicim: { tur: 'daire', x: d.x, z: d.z, r: d.r + .15 }, guc: 1 }) > 0; } };
  function hazirla(ad, t) { t.tur = ad; t.saldirilar = t.saldirilar || []; T[ad] = t; HAV[ad] = HAV[ad] || []; return t; }
  function sersemlet(d, sn) { if (d.durum === 'yenildi' || d.durum === 'dogus') return; if (d.durum === 'uyari' || d.durum === 'saldiri' || d.durum === 'acik') MOTOR.bitir(d); d.durum = 'sersem'; d.t = 0; d.sersemSn = max(sn * (d.seckin ? .6 : 1), .05); d.ucusY = 0; }
  function uyandir(d) { if (d.uyanik) return; d.uyanik = true; d.zip = .3; d.kosT = .25 + d.rnd() * .45; for (var i = 0; i < L.length; i++) { var e = L[i]; if (!e.uyanik && Math.hypot(e.x - d.x, e.z - d.z) < 5) { e.uyanik = true; e.zip = .3 + d.rnd() * .1; } } if (ZAMAN.t > uyanT) { uyanT = ZAMAN.t + 1.5; SAVAS.ses('homur', { guc: .5, hiz: 1.3 }); } }

  function vuruldu(d, o) {
    var t = d.tanim; if (d.durum === 'yenildi') return false; o.zayif = d.durum === 'acik' || d.durum === 'sersem'; var sr = o.sersem || 0; if (t.vuruldu) { var r; try { r = t.vuruldu(d, o); } catch (e) { KAYIP.hata(t.tur + '.vuruldu', e); } if (r === false) return false; }
    uyandir(d); var g = o.guc * (o.zayif ? 1.5 : 1); d.can = o.yoldas ? max(min(d.can, d.canMax * .15), d.can - g) : d.can - g; d.vurusTop++;   // bitiren hep Feza
    if (d.can < .5) d.can = 0; if (d.can <= 0) { yenil(d, o); return true; }
    /* sıradan vuruş ne yürüyüşü ne saldırıyı bozar, üstüne ezilme+parlama biner; 3. vuruş ve sersemleten her şey saldırıyı keser, en çok .15 sn sendeletir; seçkin yalnız sersemletmeyle */
    var uzun = o.ozellik === 'buz' || o.yoldas || o.sersem > sr, kir = !d.seckin && (o.sersem > 0 || o.agir); if (d.seckin && d.can <= d.canMax * .25 * d.ceyrek) { while (d.ceyrek > 0 && d.can <= d.canMax * .25 * d.ceyrek) d.ceyrek--; sersemlet(d, 1.5); return true; } if (d.durum === 'saldiri' && !kir) return true; if (kir && (d.durum !== 'sersem' || uzun && o.sersem > .15)) sersemlet(d, uzun ? max(o.sersem, .15) : .15); return true;   // sıradan vuruş HİÇ durdurmaz (akış: Diablo gibi); donma yalnız buz, uzun sersemlik yalnız buz, yoldaş ve düşmanın kendi numarası
  }
  function yenil(d, o) {
    var t = d.tanim; MOTOR.bitir(d); d.durum = 'yenildi'; d.t = 0; d.dokunulmaz = true; SAVAS.cikar(d); d.ucusYon = o.yon; d.dy = o.agir ? 6.8 : 4.8; d.puf = false; var h = (o.agir ? 7.5 : 4.5) * (1 - (t.agir || 0) * .6); d.ix = sin(o.yon) * h; d.iz = cos(o.yon) * h; var i = L.indexOf(d); if (i >= 0) L.splice(i, 1); GID.push(d); d.ucusY = max(d.ucusY || 0, .02);
    dene(t, 'yenildi', d); if (d.kk && d.kk.yuz && d.kk.yuz.saskin) d.kk.yuz.saskin(1); OLAY.emit('dusmanYenildi', { d: d });
  }
  var GID = [];
  /* ---------- sis çözülünce: savrulur → mor sis tozu dağılır → yüzü güler → 1,2 sn el sallar → zıplayıp gider (toplam ~2,4 sn; dövüşü hiç durdurmaz, kimseye değmez) ---------- */
  var SALLA = 1.65, GIT = .55, KOL = ['kol', 'kanat', 'yuzgec', 'on', 'el'];
  function sisTozu(d) {
    P.x = d.x; P.y = d.y + .55 * d.boy * d.olcek; P.z = d.z; var b = d.boy * d.olcek;
    if (window.EFEKT && EFEKT.sisCoz) { P.y -= .1 * b; return E('sisCoz', { boy: b * .62 }); } if (window.EFEKT && EFEKT.puf) E('puf', { renk: '#b58cff', boy: b * .85 }); else E('toz', { n: 9, boy: .5 * d.olcek, renk: '#b58cff' });
    E('kivilcim', { boy: .5 * d.olcek, renk: '#d9b8ff', n: 7 }); E('kivilcim', { boy: .6 * d.olcek, renk: '#ffe27a', n: 5 });
  }
  function elSalla(d, k, s) {
    var t = d.tanim, p = d.kk && d.kk.p, i, a, b; if (t.el) return dene(t, 'el', d, k, s); if (!p) { if (d.kutu) d.kutu.rotation.z = .2 * s * k; return; }
    for (i = 0; i < KOL.length; i++) if ((a = p[KOL[i] + 'R'])) { b = p[KOL[i] + 'L']; a.rotation.set(a.rotation.x * (1 - k), a.rotation.y * (1 - k), a.rotation.z * (1 - k) - (1.6 + .6 * s) * k); a.scale.setScalar(1 + .55 * k); if (b) b.rotation.z = b.rotation.z * (1 - k) + .35 * k; d.grup.rotation.z = -.1 * s * k; return; }   // kol yana-yukarı: başın, şapkanın arkasında kalmaz
    d.grup.rotation.z = .24 * s * k;   // kolu olmayan bütün gövdesiyle selam verir
  }
  function gidenAdim(d, dt) {
    var hz0 = Math.hypot(d.ix, d.iz), y = d.kk && d.kk.yuz; if (hz0 > 9) { d.ix *= 9 / hz0; d.iz *= 9 / hz0; } d.t += dt; d.x += d.ix * dt; d.z += d.iz * dt; SAVAS.it(d, d.r); d.y = SAVAS.yerY(d.x, d.z);
    if (!d.puf) {
      d.dy -= 24 * dt; d.ucusY += d.dy * dt; d.grup.rotation.set(0, 0, 0);
      if (d.t > .26 || d.ucusY <= 0) {
        d.puf = true; d.t = 0; d.ucusY = 0; d.ix = d.iz = 0; if (d.kk && d.kk.renk) d.kk.renk('#ffffff', 0); if (d._tac) d._tac.visible = false; sisTozu(d); SAVAS.ses('puf', { guc: .8, hiz: d.seckin ? .8 : 1.1 }); SAVAS.ses('hatirla', { guc: .45, hiz: .95 + d.rnd() * .2, ara: .15 });
        if (window.GANIMET) GANIMET.sac({ x: d.x, z: d.z, kaynak: d.seckin ? 'seckin' : 'dusman', bolum: window.BOLUM && BOLUM.simdi && BOLUM.simdi.ad, tur: d.tur, altin: d.altin });
        d.kacYon = Math.atan2(d.x - OYUNCU.x, d.z - OYUNCU.z);
      }
      yaz(d, dt); d.grup.rotation.x = -d.t * 5; return true;
    }
    var n = d.t, c = d.olcek, g = n - SALLA, s = .8 * (n < .14 ? MV.kar(.45, 1.16, n / .14) : n < .24 ? MV.kar(1.16, 1, (n - .14) / .1) : g > GIT - .2 ? max(0, 1 - (g - GIT + .2) / .2) : 1), k = 0, sal = 0;
    if (n < SALLA) { // yüzü kameraya yakın dursun ki gülüşü görünsün; Feza çok dibindeyse bir adım açılır
      var f = kis(sar(Math.atan2(OYUNCU.x - d.x, OYUNCU.z - d.z)), -.55, .55); MOTOR.don(d, f, 14, dt); d.hizO = 0; d.ucusY = n < .3 ? sin(PI * n / .3) * .4 : 0; k = kis((n - .35) / .16, 0, 1) * kis((SALLA + .1 - n) / .14, 0, 1); sal = sin((n - .35) * 15);
      var ux = d.x - OYUNCU.x, uz = d.z - OYUNCU.z, uu = Math.hypot(ux, uz) || 1; if (uu < 1.5) { d.x += ux / uu * 2.2 * dt; d.z += uz / uu * 2.2 * dt; }
    } else { MOTOR.don(d, d.kacYon, 14, dt); d.ix = sin(d.kacYon) * 4.2; d.iz = cos(d.kacYon) * 4.2; d.hizO = 1; d.ucusY = abs(sin(g * PI / .26)) * .42; }
    d.olcek = s * c; d.ezik = 0; d.grup.rotation.x = 0; yaz(d, dt); d.olcek = c; d.grup.rotation.x = d.grup.rotation.z = 0; if (y) { if (y.hal) y.hal('sevinc'); else if (y.agiz) y.agiz(.6); if (y.sersem) y.sersem(0); } elSalla(d, k, sal);
    if (n >= SALLA + GIT) { P.x = d.x; P.y = d.y + .4; P.z = d.z; E('kivilcim', { boy: .35, n: 5, renk: '#ffe9a8' }); koy(d); return false; } return true;
  }
  function koy(d) { SAHNE.sahne.remove(d.grup); d.grup.rotation.set(0, 0, 0); if (d.kk && d.kk.renk) d.kk.renk('#ffffff', 0); if (window.EFEKT && EFEKT.golge) EFEKT.golge('d' + d.id, d.x, d.z, 0); HAV[d.tur].push(d); }

  function yaz(d, dt) {
    var g = d.grup, e, h = 0; /* yaylı ezilme: vurulunca basılır, esneyip geri gelir */
    d.ezikV = (d.ezikV || 0) + (-d.ezik * 420 - (d.ezikV || 0) * 17) * dt; d.ezik += d.ezikV * dt; if (abs(d.ezik) < .003 && abs(d.ezikV) < .05) d.ezik = d.ezikV = 0; e = d._ezg = (d._ezg || 0) + (kis(d.ezik, -.8, 1) * .40 - (d._ezg || 0)) * (1 - Math.exp(-150 * dt)); /* vuruş hissi zayıflamasın: tepe aynı kalır */
    var dog = d.durum === 'dogus' ? min(1, d.t / .42) : 1, s = d.olcek * (dog < 1 ? 1 + 2.2 * Math.pow(dog - 1, 3) + 1.2 * Math.pow(dog - 1, 2) : 1), k = d.durum === 'uyari' ? .06 * d.p : 0;
    g.position.set(d.x + h, d.y + (d.ucusY || 0) + (d.zip > 0 ? sin(PI * d.zip / .3) * .4 : 0), d.z); g.rotation.y = d.yon; if (d.durum !== 'yenildi') { g.rotation.x = d.durum === 'sersem' || d.ezik > .02 ? -.50 * kis((d._ezg || 0) / .34, 0, 1) * cos(sar((d.ezikYon || 0) - d.yon + PI)) : 0; g.rotation.z = d.durum === 'sersem' && d.sersemSn > .4 ? sin(d.t * 9) * .13 : 0; } g.scale.set(s * (1 + e + k), s * max(.3, 1 - e - k), s * (1 + e + k));
    if (d.kutu) { var ic = d.kutu; d.nefes += dt * (d.hizO > .1 ? 11 : 4); ic.position.y = abs(sin(d.nefes)) * .14 * d.hizO; ic.scale.y = 1 + sin(d.nefes * 2) * (.02 + .05 * d.hizO); ic.rotation.x = d.durum === 'uyari' ? -.3 * d.p : d.durum === 'saldiri' ? .3 : d.durum === 'acik' ? .22 + .05 * sin(d.t * 12) : 0; }
    if (dt > 0) dene(d.tanim, 'canlan', d, dt); if (window.EFEKT && EFEKT.golge) EFEKT.golge('d' + d.id, d.x, d.z, d.r * d.olcek * 1.05);
  }

  /* birlikte saldırı: biri başlayınca Feza'nın öbür yanındakiler hemen ardından gelir (kaç kişi: ZORLUK.takim) */
  var takT = 0;
  function birlikte(d) {
    var n = ZORLUK.takim() - 1; if (n < 1 || ZAMAN.t < takT || window.DEV && DEV.simdi) return; var bul = 0;
    for (var k = 1; k <= n; k++) { var en = -1, h = null; for (var i = 0; i < L.length; i++) { var e = L[i], f; if (e === d || e.durum !== 'gez' || !e.uyanik || e.altin || e._takT > ZAMAN.t || e.hedef.uzaklik > 7) continue; f = abs(sar(e.hedef.yon - d.hedef.yon)); if (f > en) { en = f; h = e; } } if (!h) break; h._takT = ZAMAN.t + .8; h.kosT = .16 + .2 * k; for (var b in h._bek) h._bek[b] = 0; bul++; }
    if (bul) takT = ZAMAN.t + ZORLUK.takimAra();
  }
  /* gezinme: jetonu olmayan da boş durmaz. Halkada kendi dilimi, yana süzülme, arada dalış aldatmacası */
  function gez(d, dt) {
    var t = d.tanim, H = d.hedef; if (!d.uyanik) { if (H.uzaklik < 6.5 && OYUNCU.durum !== 'sahne') uyandir(d); else { if ((d.dalT -= dt) < 0) { d.dalT = 1.4 + d.rnd() * 1.8; var a = d.rnd() * 2 * PI; d.gx = d.evi.x + sin(a) * 1.5; d.gz = d.evi.z + cos(a) * 1.5; } if (d.gx !== undefined && !d.git(d.gx, d.gz, t.hiz * .4)) MOTOR.don(d, Math.atan2(d.hvx, d.hvz), 4, dt); return; } }
    if (d.altin) { // kaçar; 6 sn'de yakalanmazsa parlayıp gider
      if ((d.altinT -= dt) < 0) { P.x = d.x; P.y = d.y + .5; P.z = d.z; E('kivilcim', { boy: .8, n: 10 }); L.splice(L.indexOf(d), 1); SAVAS.cikar(d); koy(d); return; }
      var ka = H.yon + PI + sin(ZAMAN.t * 2.2 + d.id) * .8, kx = d.x + sin(ka) * 2, kz = d.z + cos(ka) * 2; if (window.DUNYA && DUNYA.mesafe && DUNYA.mesafe(kx, kz) < .4) { ka = Math.atan2(d.evi.x - d.x, d.evi.z - d.z) + d.slotY; kx = d.x + sin(ka) * 2; kz = d.z + cos(ka) * 2; } d.git(kx, kz, H.uzaklik < 5 ? 4.1 : 2); MOTOR.don(d, Math.atan2(d.hvx, d.hvz), 12, dt); if (d.rnd() < dt * 9) { P.x = d.x; P.y = d.y + .6; P.z = d.z; E('kivilcim', { n: 1, boy: .25 }); } return;
    }
    if ((d.kosT -= dt) <= 0) { d.kosT = .18 + d.rnd() * .14; var ho = d.hedefV; if (d.saldirSay % 5 === 4 && window.YOLDAS && YOLDAS.simdi && !YOLDAS.simdi.gizli && YOLDAS.simdi.x !== undefined) d.hedefV = YOLDAS.simdi; else d.hedefV = null; if (ho !== d.hedefV) MOTOR.olc(d); var s = OYUNCU.durum === 'dusuk' || OYUNCU.durum === 'sahne' ? null : MOTOR.sec(d, t.saldirilar, H.uzaklik); if (s && (!KAMERA.gorunur || KAMERA.gorunur(d.x, d.z, -.3)) && (!window.DUNYA || !DUNYA.gorus || DUNYA.gorus(d.x, d.z, H.x, H.z)) && (s.jetonsuz || SAVAS.jeton(d, s.jeton || t.sinif))) { d.saldirSay++; MOTOR.basla(d, s); birlikte(d); return; } }
    if (t.gez) { dene(t, 'gez', d, dt); return; }
    d.slot = sar(d.slot + d.slotY * dt * (t.sinif === 'yakin' ? .75 : .4)); if ((d.dalT -= dt) < 0) { d.dalT = 1.1 + d.rnd() * 1.9; if (d.rnd() < .35) d.slotY *= -1; d.dal = d.rnd() < .5 ? -.8 : .5; if (d.rnd() < .4) d.zip = .3; }
    for (var i = 0; i < L.length; i++) { var e = L[i]; if (e === d || !e.uyanik) continue; var f = sar(d.slot - e.slot); if (abs(f) < .8) d.slotY = f >= 0 ? 1 : -1; if (abs(f) < .7) d.slot = sar(d.slot + (f >= 0 ? 1 : -1) * dt * 1.6 * (1 - abs(f) / .7)); }
    var m = (t.mesafe || 1.6) + (t.sinif === 'yakin' || !t.sinif ? 1 : 0) + (d.dal || 0) + (d.seckin ? .4 : 0), x = H.x + sin(d.slot) * m, z = H.z + cos(d.slot) * m, uz = Math.hypot(x - d.x, z - d.z); if (window.DUNYA && DUNYA.mesafe && DUNYA.mesafe(x, z) < d.r) d.slot = sar(d.slot + d.slotY * dt * 4); d.git(x, z, t.hiz * ZORLUK.hiz() * (uz > 3 ? 1.12 : uz > 1.2 ? .95 : .75)); MOTOR.don(d, H.uzaklik < 6 ? H.yon : Math.atan2(d.hvx, d.hvz), 7, dt);
  }

  var D = window.DUSMAN = {
    canli: L, liste: T, MOTOR: MOTOR, kutu: kutu,
    tanim: function (ad, t) { return hazirla(ad, t); }, tanimi: function (ad) { return T[ad]; },
    cagir: cagir, hazir: async function (tur, n) { if (!T[tur]) return; for (var i = 0; i < (n || 1); i++) { HAV[tur].push(yap(T[tur])); if (MV.nefes) await MV.nefes(); } },
    temizle: function () { takT = 0; L.slice().concat(GID).forEach(function (d) { MOTOR.isaretBitir(d); SAVAS.cikar(d); koy(d); }); L.length = GID.length = 0; },
    /* perde altında: bölümün her türünden dalgadaki kadarı havuza kurulur → ısıtılacak gruplar */
    isit: function (t) {
      var N = {}, R = []; (t.alanlar || []).forEach(function (a) { (a.dalga || []).forEach(function (w) { var n = {}; w.forEach(function (q) { n[q[0]] = (n[q[0]] || 0) + (q[1] || 1); }); for (var k in n) N[k] = max(N[k] || 0, n[k]); }); if (a.seckin) N[a.seckin] = max(N[a.seckin] || 0, 1); }); (t.isitDusman || []).forEach(function (k) { N[k] = max(N[k] || 0, 2); });
      for (var k in N) if (T[k]) { while (HAV[k].length < min(Math.ceil(N[k] * ZORLUK.cogalt()) + 2, 9)) HAV[k].push(yap(T[k])); HAV[k].forEach(function (d) { R.push(d.grup); }); if (T[k].isit) dene({ isit: function () { R.push.apply(R, T[k].isit(HAV[k][0])); } }, 'isit'); } (t.alanlar || []).forEach(function (a) { var h = a.seckin && HAV[a.seckin], q = h && h[h.length - 1]; if (q && !q._tac) { q.boy = T[a.seckin].boy || 1.1; tac(q, true); q._tac.visible = false; } }); var d0 = R.length && HAV[Object.keys(N).filter(function (k) { return T[k]; })[0]][0]; if (d0 && !d0._tac) { d0.boy = d0.boy || 1; tac(d0, true); d0._tac.visible = false; } return R;
    },
    bosalt: function () { D.temizle(); for (var a in HAV) { HAV[a].forEach(function (d) { if (d.kk && d.kk.bosalt) d.kk.bosalt(); if (d.tanim.bosalt) dene(d.tanim, 'bosalt', d); }); HAV[a].length = 0; } }
  };
  function ileriKur(d) {
    /* atıl: kilitlenen noktaya sıçrayarak dal (en çok boy u). yap(d,p,dt) içinde her kare: d.atil(p, dt, 3) */
    d.atil = function (p, dt, boy) { if (d.ilk) { d._at = kis(Math.hypot(d.nisan.x - d.x, d.nisan.z - d.z) - d.r * .4, .9, boy || 3); d._ap = 0; } var e = 1 - (1 - p) * (1 - p), u = (e - d._ap) * d._at; d._ap = e; d.x += sin(d.yon) * u; d.z += cos(d.yon) * u; }; d.ileri = function (hiz, dt) { d.x += sin(d.yon) * hiz * dt; d.z += cos(d.yon) * hiz * dt; }; }
  var yap0 = yap; yap = function (t) { var d = yap0(t); if (!d.ileri) ileriKur(d); return d; };

  KAYIP.sistem('dusman', { sira: 25, guncelle: function (dt) {
    for (var i = GID.length - 1; i >= 0; i--) if (!gidenAdim(GID[i], dt)) GID.splice(i, 1);
    /* kopya üzerinden yürü: bir düşmanın adımı (ör. kalkan ışığı) ötekileri L'den çıkarabilir */
    SIR.length = 0; for (i = 0; i < L.length; i++) SIR.push(L[i]);
    for (i = 0; i < SIR.length; i++) {
      var d = SIR[i], t = d.tanim; if (L.indexOf(d) < 0) continue; MOTOR.olc(d); d.omur += dt; d.hvx = d.hvz = 0; if (d.titre > 0) d.titre -= dt; if (d.zip > 0) d.zip -= dt;
      if (d.durum === 'dogus') { d.t += dt; d.p = min(1, d.t / .6); if (d.t > .25) d.dokunulmaz = false; if (d.t >= .6) { d.durum = 'gez'; d.t = 0; } }
      else if (d.durum === 'gez') { d.t += dt; d.ucusY = d.ucusY > .01 ? d.ucusY * Math.exp(-12 * dt) : 0; gez(d, dt); }
      else if (d.durum === 'sersem') { d.t += dt; d.p = d.t / d.sersemSn; if (d.sersemSn > .4 && EFEKT.sersem) { P.x = d.x; P.z = d.z; P.y = d.y + d.boy * d.olcek + .2; EFEKT.sersem('d' + d.id, P, .4 * d.olcek); } else if (d.sersemSn > .4 && Math.floor(d.t * 5) !== Math.floor((d.t - dt) * 5)) { P.x = d.x + sin(d.t * 6) * .35; P.z = d.z + cos(d.t * 6) * .35; P.y = d.y + d.boy * d.olcek + .15; E('kivilcim', { n: 1, boy: .22, renk: '#ffe27a' }); } if (d.t >= d.sersemSn) { d.durum = 'gez'; d.t = 0; } }
      else if (MOTOR.adim(d, dt)) { if (d.durum !== 'yenildi') { d.durum = 'gez'; d.t = 0; if (d.seckin && !d.ikinci) { d.ikinci = true; d.kosT = .1; } else d.ikinci = false; } } else if (d.durum === 'acik' && d.acikSn > .5 && window.EFEKT && EFEKT.sersem) { P.x = d.x; P.z = d.z; P.y = d.y + (d.ucusY || 0) + d.boy * d.olcek + .2; EFEKT.sersem('d' + d.id, P, .4 * d.olcek); }
      var iv = 1 - Math.exp(-9 * dt); d.vx += (d.hvx - d.vx) * iv; d.vz += (d.hvz - d.vz) * iv; var yv = d.buzlu > 0 ? .45 * dt : dt; d.x += d.vx * yv; d.z += d.vz * yv; d.hizO = min(1, Math.hypot(d.vx, d.vz) / (t.hiz || 2.4));
      for (var j = 0; j < i; j++) { var e = SIR[j]; if (e.durum === 'yenildi' || !e.grup.parent) continue; var dx = d.x - e.x, dz = d.z - e.z, r = max(1.1, (d.r + e.r) * 1.02), u2 = dx * dx + dz * dz; if (u2 < r * r) { if (u2 < 1e-6) { dx = .01; u2 = 1e-4; } var u = Math.sqrt(u2), b = (r - u) * .5 * min(1, dt * 14); d.x += dx / u * b; d.z += dz / u * b; e.x -= dx / u * b; e.z -= dz / u * b; } }
      SAVAS.it(d, d.r); var yy = SAVAS.yerY(d.x, d.z); d.y += (yy - d.y) * min(1, dt * 14); yaz(d, dt);
    }
  }, sifirla: function () { D.temizle(); } });
})();
