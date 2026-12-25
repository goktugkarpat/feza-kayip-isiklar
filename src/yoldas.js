/* Yol arkadaşı: bölüm başına tek dost (Pırıl, Bilbo, Baba, Kartal, Hala). İzler, savaşır, özel işini yapar, gizli yeri gösterir, düşünce yardıma koşar. Sahibi: yoldas.
   YOLDAS.getir('bilbo',{x,z}) → {x,z,y,yon,k,durum,hazir:söz} · YOLDAS.gizle(b) · YOLDAS.bosalt() · YOLDAS.simdi · YOLDAS.bilgi()
   YOLDAS.emir(ad,veri): 'izle' | 'git'{x,z,yon,hiz,varinca} | 'dur'{yon} | 'anim'{ad:'sevin'|'goster'|'sasir'|…,sure,veri} | 'sevin' | 'goster'{x,z} | 'ozel' | 'dev'{x,z,r,yap()} (dostun devi açığa düşürdüğü gizli yardım) | 'koy'{x,z,yon} | 'savasma'{evet:true} (sahne ve devler için)
   YOLDAS.ilgi({x,z,r,bitti:()=>bool, gomulu:bool, ac()}) → {kaldir()}: gizli yer (gomulu: Bilbo kazıp çıkarır, ac() çağrılır); dost 8 u yakınına gelince gösterir. SAVAS'taki tur'u gizli/catlak olan nesneler kendiliğinden ilgi olur.
   Olaylar: 'yoldasOzel'{ad,evre:'basla'|'etki'|'bitti'} · 'yoldasGoster'{ad,x,z} · 'yoldasIsik'{x,z,r,sure} (Baba'nın feneri: gizliler ve yarasalar görünsün). Düşmanın canını %15'in altına indiremez: bitiren hep Feza'dır. Sandığa, çömleğe dokunmaz. */
(function () {
  'use strict';
  const PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, hyp = Math.hypot, exp = Math.exp, kis = MV.kis, kar = MV.kar, rnd = MV.rnd;
  const acf = a => Math.atan2(sin(a), cos(a)), P0 = { x: 0, y: 0, z: 0 }, P1 = { x: 0, y: 0, z: 0 };
  const ef = (ad, v, o) => { const E = window.EFEKT; if (E && E[ad]) try { E[ad](v, o); } catch (e) { MV.hata(e, 'yoldas efekt ' + ad); } };
  const ses = (ad, o) => { if (window.SES && SES.cal) try { SES.cal(ad, o); } catch (e) { MV.hata(e, 'yoldas ses'); } };
  const yerY = (x, z) => window.DUNYA && DUNYA.y ? DUNYA.y(x, z) || 0 : 0, bos = (x, z, r) => window.DUNYA && DUNYA.bos ? DUNYA.bos(x, z, r) : true;
  const nk = (x, y, z) => { P0.x = x; P0.y = y; P0.z = z; return P0; };
  const feza = () => YOLDAS.lider || window.OYUNCU, savas = () => window.SAVAS;
  const fezaGuc = () => { const F = feza(); if (F && F.guc) return F.guc; const t = window.ESYA && ESYA.toplam ? ESYA.toplam() : null; return t && t.guc || 10; };
  const canli = d => d && d.takim === 'dusman' && d.can > 0 && !d.dokunulmaz && d.durum !== 'yenildi' && d.durum !== 'dogus';
  /* dost bitirmez: kimsenin canını %15'in altına indiremez */
  function nazik(x, z, r, g) { const L = savas() && SAVAS.yakin(x, z, r, 'dusman'); if (L) for (let i = 0; i < L.length; i++) if (L[i].can > 0) g = min(g, max(0, L[i].can - .15 * L[i].canMax)); return g; }
  const devi = d => !!(window.DEV && DEV.simdi && (DEV.simdi === d || DEV.simdi.v === d || DEV.simdi.varlik === d)) || d.tur === 'dev';

  /* ---------- beş dost ----------
     saldiri: {menzil, sure, an (isabet sn), anim:[…ilk bulunan], vur(y,d)} · ozel: {sure, anlar:[sn…], anim, uygun(y), basla(y), et(y,i), kare(y,t,dt)} */
  const BIR = new Set(), B0 = { tur: 'daire', x: 0, z: 0, r: 1 }, W0 = { kaynak: null, takim: 'dost', bicim: B0, guc: 0, itme: .3, sersem: 0, yoldas: true, bir: BIR };
  const MER = { tur: 'yoldas', x: 0, z: 0 };                         // dalga merkezi: savurma yönü buradan dışa doğru
  /* sandığı, çömleği, gizli duvarı dost açmaz: onlar Feza'nın sevinci */
  function vurYap(y, x, z, r, pay, o) {
    if (!savas()) return 0; BIR.clear(); const N = SAVAS.yakin(x, z, r + 1, 'nesne'); for (let i = 0; i < N.length; i++) BIR.add(N[i]);
    B0.x = x; B0.z = z; B0.r = r; W0.kaynak = o.merkez ? (MER.x = x, MER.z = z, MER) : y; W0.itme = o.itme || 0; W0.sersem = o.sersem || 0; W0.guc = o.guc === 0 ? 0 : max(0, nazik(x, z, r + .1, fezaGuc() * .25 * pay)); return SAVAS.vur(W0);
  }
  const koni = (y, m, r, pay, o) => vurYap(y, y.x + sin(y.yon) * m, y.z + cos(y.yon) * m, r, pay, o), genis = (y, x, z, r, o) => vurYap(y, x, z, r, 1, o);
  const say = (x, z, r) => { if (!savas()) return 0; const L = SAVAS.yakin(x, z, r, 'dusman'); let n = 0; for (let i = 0; i < L.length; i++) if (canli(L[i])) n++; return n; };
  const mermiSay = (x, z, r) => { const M = savas() && SAVAS.mermiler; let n = 0; if (M) for (let i = 0; i < M.length; i++) if (!M[i].bitti && M[i].takim === 'dusman' && hyp(M[i].x - x, M[i].z - z) < r) n++; return n; };
  /* düşman mermisini söndürür; geri vurulabilen toplara dokunmaz (o Feza'nın işi) */
  function kubbe(y, x, z, r) { const M = savas() && SAVAS.mermiler; if (!M) return; for (let i = 0; i < M.length; i++) { const m = M[i]; if (m.bitti || m.takim !== 'dusman' || m.geriVurulur || hyp(m.x - x, m.z - z) > r) continue; ef('patla', nk(m.x, m.y, m.z), { tur: 'isik', renk: '#ffe58a', n: 6 }); ses('sek', { guc: .6 }); m.bitir(); } }
  function gizliParlat(y) { ilgiBul(y, y); for (let i = 0; i < ILGI.length; i++) { const q = ILGI[i]; if (hyp(q.x - y.x, q.z - y.z) < 9) { const h = yerY(q.x, q.z); ef('isikSut', nk(q.x, h, q.z), '#ffd24a'); ef('kivilcim', nk(q.x, h + .7, q.z), { n: 9 }); } } }
  /* parıltı halkası, dalga: hepsi zemine yatık */
  const dalga = (x, z, r, renk, kalin) => ef('halka', nk(x, yerY(x, z) + .1, z), { renk, boy: r, yatik: 1, kalin: kalin || .1 });
  const DOSTLAR = {
    piril: { renk: '#c79bff', r: .34, hiz: 5.6, uzak: 1.9, ses: 'piril_sevin',
      /* ışık üfler: kısa, geniş, üç yumuşak vuruş */
      saldiri: { menzil: 2.1, sure: 1.25, anlar: [.46, .64, .82], vur(y, i) { const b = buyukMu() ? 1.3 : 1; koni(y, 1.6 * b, 1.35 * b, .34, { itme: i === 2 ? .6 : .1, sersem: .25 }); if (!i) ses('ates', { x: y.x, guc: .5 }); if (i < 2) ef('kivilcim', nk(y.x + sin(y.yon) * 2 * b, y.y + .5, y.z + cos(y.yon) * 2 * b), { renk: RENK[(y.n.vurus + i * 2) % 6], n: 5 }); } },
      /* BÜYÜK PARILTI: Feza çevrilince dönerek yükselir, kolyesi patlar; ışık halkası herkesi iki metre geri iter, gizli yerler parlar */
      ozel: { sure: 1.6, anlar: [.8, .98], anim: 'yetenek', uygun: () => { const F = feza(); return say(F.x, F.z, 2.8) >= 3; }, yedek: () => { const F = feza(); return say(F.x, F.z, 3) >= 2; },
        kare(y, t) { if (t < .78 && y.tik(.05)) { const a = t * 15, m = 1.1 - t * .9; ef('kivilcim', nk(y.x + sin(a) * m, y.y + .2 + t * 1.6, y.z + cos(a) * m), { renk: RENK[(t * 22 | 0) % 6], n: 3 }); } },
        et(y, i) { const F = feza() || y; if (!i) { genis(y, F.x, F.z, buyukMu() ? 4 : 3.2, { itme: 2, sersem: 1.5, merkez: true }); ef('isima', nk(y.x, y.y + 1.3, y.z), { renk: '#fff2b8', boy: 2.2, sure: .5 }); ef('patla', nk(y.x, y.y + 1.3, y.z), { tur: 'isik', renk: '#ffe58a', n: 12 }); ses('buyu', { x: y.x }); gizliParlat(y); } dalga(F.x, F.z, 2.6 + i * 1.1, i ? '#c79bff' : '#ffe58a'); } } },
    bilbo: { renk: '#ffc46b', r: .36, hiz: 6.4, uzak: 1.9, ses: 'hav',
      /* paçadan çeker: atlar, yakalar, geri geri çeker; düşman 1,5 sn yerinden kıpırdayamaz */
      saldiri: { menzil: 1.4, sure: 1.7, atil: .7, anlar: [.4, .8, 1.2], vur(y, i) { const d = y.hedef; if (!i) { koni(y, .7, .8, 1, { itme: .1, sersem: 1.5 }); ses('vurYumusak', { x: y.x }); } else ses('homur', { x: y.x, guc: .4 }); if (d) ef('toz', nk(d.x, yerY(d.x, d.z) + .1, d.z), { n: 3 }); },
        kare(y, t, dt) { const d = y.hedef; if (!d || t < .45 || t > 1.55 || (d.agir || 0) > .7 || d.sabit) return; const c = .9 * dt * (.6 + .4 * sin(t * 26)), s = sin(y.yon), k = cos(y.yon); d.x -= s * c; d.z -= k * c; y.x -= s * c; y.z -= k * c; if (window.DUNYA && DUNYA.it) { DUNYA.it(d, d.r); DUNYA.it(y, y.r); } y.titre = .05 * sin(t * 40); } },
      /* SİLKELENME: zangır zangır silkelenir, su damlaları saçılır, hepsi ıslanıp şaşakalır; sonunda gururla havlar */
      ozel: { sure: 1.9, anlar: [.45, .8], anim: 'bekle', uygun: y => say(y.x, y.z, 2.9) >= 2,
        kare(y, t) { if (t < .95) { const g = min(1, t * 4) * min(1, (.95 - t) * 6); y.titre = .30 * g * sin(t * 46); if (y.tik(.05)) { const a = rnd() * 6.28, m = .8 + rnd() * .9; ef('kivilcim', nk(y.x + sin(a) * m, y.y + .4 + rnd() * .8, y.z + cos(a) * m), { renk: rnd() < .5 ? '#7fe0ff' : '#e2faff', n: 3, boy: .32 }); } } else if (!y.havT) { y.havT = 1; anim(y, 'havla'); ses('hav', { x: y.x }); } },
        et(y, i) { genis(y, y.x, y.z, 3, { itme: i ? .3 : 1, sersem: 2, guc: i ? 0 : undefined }); dalga(y.x, y.z, 2.2 + i * .9, i ? '#d8f6ff' : '#58c8f2', .11); ses('su', { x: y.x }); } },
      /* KOKU İZİ: savaş yokken yeri koklar, kazar, hazine çıkarıp gösterir */
      kazi: { ara: 36, gez: 1.7, sure: 3.3 } },
    baba: { renk: '#ffb648', r: .42, hiz: 5.4, uzak: 2.3, ses: 'gulme',
      saldiri: { menzil: 1.8, sure: 1.15, atil: .4, anlar: [.46], vur(y) { koni(y, 1.0, 1.45, 1, { itme: .9, sersem: .9 }); ses('vurAgir', { x: y.x, guc: .6 }); } },
      /* FENER IŞIĞI: Feza'nın önüne sıçrar, meşaleyi yere vurur; 5 u ışıkta gizliler görünür, düşmanlar 2 sn kamaşır; ışık kubbesi mermileri söndürür */
      ozel: { sure: 2.6, anlar: [.42, .62, 1.3], anim: 'yetenek', onune: 1.15, uygun: () => { const F = feza(); return say(F.x, F.z, 4) >= 2 || mermiSay(F.x, F.z, 3.5) > 0; },
        kare(y, t) { if (t > .42 && t < 2.1) kubbe(y, y.x, y.z, 2.3); },
        et(y, i) { if (!i) { genis(y, y.x, y.z, 5, { itme: 1.2, sersem: 2 }); gizliParlat(y); OLAY.emit('yoldasIsik', { x: y.x, z: y.z, r: 5, sure: 2 }); ef('isima', nk(y.x, y.y + 1.6, y.z), { renk: '#ffe2a0', boy: 3, sure: .6 }); ef('toz', nk(y.x, y.y + .1, y.z), { boy: 1.1, n: 9 }); if (window.KAMERA && KAMERA.it) KAMERA.it(5, .16); ses('vurAgir', { x: y.x }); } else genis(y, y.x, y.z, 2, { itme: 1, sersem: 0, guc: 0 }); dalga(y.x, y.z, [2.6, 4.6, 2.1][i], i === 1 ? '#fff0c0' : '#ffd24a', i ? .06 : .13); } } },
    kartal: { renk: '#8fdcff', r: .3, hiz: 7.4, uzak: 2.2, ucar: true, ses: 'kartal',
      /* PENÇE: dalar, küçük düşmanı havaya kaldırır, bırakır: iki saniye yıldız görür */
      saldiri: { anim: 'dal', menzil: 3.4, sure: 1.6, ara: 6, anlar: [.72, 1.42], dalis: true, vur(y, i) { const d = y.hedef; if (!d) return; if (!i) { vurYap(y, d.x, d.z, .5, 1.6, { itme: 0, sersem: 2.6 }); ses('ruzgar', { x: d.x, guc: .5 }); ef('kivilcim', nk(d.x, yerY(d.x, d.z) + .8, d.z), { renk: '#bfeaff' }); } else { ef('toz', nk(d.x, yerY(d.x, d.z) + .1, d.z), { n: 8 }); dalga(d.x, d.z, 1, '#eaf8ff'); ses('vurYumusak', { x: d.x }); } },
        kare(y, t) { const d = y.hedef; if (!d || t < .72 || t > 1.42 || (d.agir || 0) > .7 || devi(d)) return; const p = (t - .72) / .7, h = p < .7 ? 1.7 * MV.yum(0, .7, p) : 1.7 * (1 - Math.pow((p - .7) / .3, 2)), g = d.grup || d.kk && d.kk.grup; if (g) { g.position.y = yerY(d.x, d.z) + h; g.rotation.z = .25 * sin(t * 24) * (p < .7 ? 1 : 0); if (t + .02 > 1.42) g.rotation.z = 0; } } },
      /* KANAT FIRTINASI: Feza'nın yanından iki kocaman çırpış; önündekileri uzağa savurur */
      ozel: { sure: 1.75, anlar: [.55, 1.12], anim: 'ruzgar', uygun: y => { const F = feza(); return say(F.x, F.z, 4) >= 2; },
        et(y, i) { const s = sin(y.yon), c = cos(y.yon); genis(y, y.x + s * 2.2, y.z + c * 2.2, 2.5, { itme: 2.6, sersem: 1.2 + i * .6, guc: i ? 0 : undefined }); kubbe(y, y.x + s * 2, y.z + c * 2, 2.6); for (let j = 0; j < 3; j++) { const m = 1 + j * 1.3, x = y.x + s * m, z = y.z + c * m; ef('toz', nk(x, yerY(x, z) + .2, z), { renk: '#eaf8ff', boy: .6 + j * .3, yon: [s, -c * .7], n: 6 }); } dalga(y.x + s * 1.6, y.z + c * 1.6, 2 + i * .6, '#bfeaff', .09); ses('ruzgar', { x: y.x }); if (window.KAMERA && KAMERA.it) KAMERA.it(4, .14); } } },
    hala: { renk: '#8dffc4', r: .38, hiz: 5.4, uzak: 2.0, ses: 'gulme',
      saldiri: { menzil: 1.6, sure: .95, atil: .4, anlar: [.4], vur(y) { koni(y, .95, 1.05, 1, { itme: .6, sersem: .7 }); ses('vurAhsap', { x: y.x, hiz: 1.2 }); } },
      /* TENCERE KAPAĞI: fırlatır, üç düşmana "dın dın dın" seker, eline döner */
      ozel: { sure: 1.0, anlar: [.4], anim: 'saldir', uygun: y => say(y.x, y.z, 6) >= 2, et(y) { kapakAt(y); } },
      /* LİMONATA: kepçesini çevirir, ışığı döker, yere buz gibi bir şişe bırakır (bir kalp) */
      limon: { ara: 12, sure: 1.9, an: 1.12 } }
  };
  const buyukMu = () => !!(window.BOLUM && BOLUM.simdi && BOLUM.simdi.ad === 'kale');   // son bölümde Pırıl'ın alevi büyüktür
  const RENK = ['#ff8ab8', '#ffb45e', '#ffe76a', '#8df09a', '#7fd6ff', '#c79bff'];

  /* ---------- Hala'nın kapağı ve limonatası (kendi küçük biçimleri; bir kez kurulur) ---------- */
  const torna = (L, n) => new THREE.LatheGeometry(L.map(q => new THREE.Vector2(q[0], q[1])), n || 20), KP = { g: null, a: 0, L: [], i: 0, x: 0, y: 0, z: 0, h: null, t: 0 }, SISE = [];
  function parca(g, renk, isl) { const o = new THREE.Group(), m = new THREE.Mesh(g, MV.boya({ isl })); m.material.color.set(renk); o.add(m); const c = new THREE.Mesh(g, MV.kontur(2.6)); c.name = 'kontur'; o.add(c); return o; }
  function kapakKur() { const g = KP.g = new THREE.Group(); g.add(parca(torna([[.001, -.02], [.34, -.03], [.41, -.035], [.41, 0], [.36, .01], [.26, .075], [.12, .12], [.001, .13]]), '#ff8a5c', .8), parca(torna([[.028, .11], [.028, .14], [.06, .165], [.055, .20], [.001, .22]], 12), '#ffd24a', .9)); g.visible = false; SAHNE.ekle(g); }
  function kapakAt(y) {
    if (!KP.g) kapakKur(); y.elden(P1); KP.x = P1.x; KP.y = P1.y; KP.z = P1.z; KP.L.length = 0; KP.i = 0; KP.a = 1; KP.t = 0; KP.g.visible = true; ses('savur', { x: y.x });
    const L = savas() ? SAVAS.yakin(y.x, y.z, 7, 'dusman') : []; if (canli(y.hedef)) KP.L.push(y.hedef); for (let i = 0; i < L.length && KP.L.length < 3; i++) if (canli(L[i]) && KP.L.indexOf(L[i]) < 0 && !devi(L[i])) KP.L.push(L[i]);
  }
  function kapakAdim(y, dt) {
    if (!KP.a) return; KP.t += dt; let d = KP.L[KP.i]; while (d && !(d.can > 0)) d = KP.L[++KP.i]; const h = d || y, tx = h.x, ty = yerY(h.x, h.z) + (d ? min(1, (d.boy || 1) * .6) : 1.1), tz = h.z, dx = tx - KP.x, dy = ty - KP.y, dz = tz - KP.z, u = Math.hypot(dx, dy, dz) || 1, m = 13 * dt;
    if (u < m + .35 || KP.t > 4) { if (d && KP.t <= 4) { vurYap(y, d.x, d.z, .45, .8, { itme: .7, sersem: 1.1 }); ef('kivilcim', nk(KP.x, KP.y, KP.z), { renk: '#ffd24a', n: 8 }); ef('halka', nk(KP.x, KP.y, KP.z), { renk: '#ffe9a8', boy: .8 }); ses('sek', { x: d.x, hiz: 1 + KP.i * .18 }); KP.i++; } else { KP.a = 0; KP.g.visible = false; } }
    else { KP.x += dx / u * m; KP.y += dy / u * m; KP.z += dz / u * m; } KP.g.position.set(KP.x, KP.y, KP.z); KP.g.rotation.set(.35, KP.t * 22, 0); if (KP.a) izAsil(nk(KP.x, KP.y, KP.z), IZO);
  }
  const izAsil = (v, o) => { if (window.EFEKT) EFEKT.iz('yoldasKapak', v, o); }, IZO = { boy: .16, renk: '#ffd98a', sure: .25 };
  function siseKoy(x, z) {
    let s = SISE.find(q => !q.a) || (SISE.length < 2 ? null : SISE.reduce((a, b) => a.t > b.t ? a : b)); if (!s) { const g = new THREE.Group(), i = new THREE.Group(); g.add(i); i.add(parca(torna([[.001, 0], [.15, .005], [.185, .05], [.185, .27], [.15, .35], [.07, .41], [.065, .50], [.001, .50]]), '#ffe04a', .9), parca(torna([[.001, .50], [.075, .50], [.085, .58], [.001, .60]], 12), '#c98a4a', .2), parca(torna([[.19, .12], [.195, .13], [.195, .25], [.19, .26]]), '#ff8ab8', .2)); s = { g, i, a: 0, t: 0, x: 0, z: 0 }; SISE.push(s); }
    s.a = 1; s.t = 0; s.x = x; s.z = z; s.g.position.set(x, yerY(x, z), z); s.g.visible = true; SAHNE.ekle(s.g);
  }
  function siseAdim(dt) { const F = feza(); for (let i = 0; i < SISE.length; i++) { const s = SISE[i]; if (!s.a) continue; s.t += dt; const b = s.t < .5 ? 1 - Math.pow(1 - s.t / .5, 3) : 1; s.i.position.y = .12 + .06 * sin(s.t * 3) + (s.t < .5 ? 1.1 * sin(PI * s.t / .5) : 0); s.i.rotation.y = s.t * 1.6; s.i.scale.setScalar(1.25 * b); if (window.EFEKT && EFEKT.golge) EFEKT.golge('limon' + i, s.x, s.z, .28); if (s.t % 1.6 < dt) ef('kivilcim', nk(s.x, s.g.position.y + .5, s.z), { renk: '#ffe76a', n: 3 });
    if (F && F.can > 0 && F.can < F.canMax && s.t > .5 && hyp(F.x - s.x, F.z - s.z) < 1.15) { s.a = 0; s.g.visible = false; if (F.iyi) F.iyi(1); const v = nk(F.x, yerY(F.x, F.z) + .9, F.z); if (window.EFEKT && EFEKT.iyiles) ef('iyiles', v); else ef('kalp', v, { n: 5 }); ses('iksir', {}); } } }

  let Y = null, no = 0; const ILGI = [];
  function anim(y, ad, v) { const k = y.k; if (!k) return; if (ad === 'bekle' && y.T.ucar) ad = 'suzul'; if (ad === 'kos' && y.T.ucar) return; k.oynat(ad, v); y.dongu = ad; }

  function yeniDost(ad, o) {
    const T = DOSTLAR[ad], g = new THREE.Group(); g.name = 'yoldas';
    const y = { id: 'yoldas' + (++no), tur: 'yoldas', takim: 'dost', ad, T, k: null, grup: g, x: 0, y: 0, z: 0, yon: 0, r: T.r, boy: 1.5, can: 1, canMax: 1, agir: .6, carpismaz: true, dokunulmaz: false, kapali: null,
      durum: 'izle', t: 0, vx: 0, vz: 0, zip: 0, hx: 0, hz: 0, aci: 2.6, slotT: 0, sikis: 0, ara: null, araT: 0, gorT: 0, duruyor: true, hedef: null, vurT: 1, ozelT: 4, kaziT: 14, hedT: 0, durgun: 0, bekT: 4, itilT: 0, titre: 0, limT: 5, havT: 0, kilitT: 0, dongu: '', ilgi: null, taraT: 1, savasma: false, gizli: false, i: 0, j: null, tikT: 0, yonH: 0, kurtul: 0, zayif: 0, sevT: 0, varinca: null,
      n: { vurus: 0, ozel: 0, sicra: 0, goster: 0, takil: 0, yakin: 0, kazi: 0 },
      tik(sn) { if (this.t - this.tikT < sn) return false; this.tikT = this.t; return true; },
      elden(v) { if (this.k && this.k.elKonum && this.k.hazir) { this.k.elKonum('R', EL); v.x = EL.x; v.y = EL.y; v.z = EL.z; } else { v.x = this.x + sin(this.yon) * .4; v.y = this.y + .9; v.z = this.z + cos(this.yon) * .4; } return v; },
      vurul(o) { if (this.itilT > 0 || this.durum === 'ozel' || this.durum === 'sahne' || this.durum === 'sicra') return false; this.itilT = 3; const a = o && o.yon != null ? o.yon : this.yon + PI; this.vx += sin(a) * 4; this.vz += cos(a) * 4; if (!/vur|ozel/.test(this.durum)) { anim(this, this.T.ucar ? 'sevin' : 'sasir'); this.kilitT = .5; } ef('kivilcim', nk(this.x, this.y + 1, this.z), { renk: '#fff0a0', n: 4 }); return true; } };
    y.yonH = 0; const F = feza(); yerlestir(y, o && o.x != null ? o.x : F ? F.x - 1.6 : 0, o && o.z != null ? o.z : F ? F.z - 1.2 : 0, o && o.yon); return y;
  }
  const EL = new THREE.Vector3();
  function yerlestir(y, x, z, yon) { if (!y.T.ucar && window.DUNYA && DUNYA.yakinBos && !bos(x, z, y.r)) { const p = DUNYA.yakinBos(x, z, y.r); if (p) { x = p.x; z = p.z; } } y.x = x; y.z = z; y.y = yerY(x, z); if (yon != null) y.yon = y.yonH = yon; y.vx = y.vz = 0; y.ara = null; y.sikis = 0; }

  async function yukle(y) {
    try {
      let k; if (y.ad === 'kartal') { await MV.modelGetir('kartal'); k = KARTAL.yap({ yuk: 1.55 }); } else { k = DOST.kur(y.ad); await k.bekle; }
      if (Y !== y) { if (k.bosalt) k.bosalt(); else if (k.sil) k.sil(); else k.grup.removeFromParent(); return; }
      y.k = k; y.boy = k.boy || 1.3; k.grup.position.set(0, 0, 0); k.grup.rotation.y = 0; y.grup.add(k.grup); y.grup.position.set(y.x, y.y, y.z); y.grup.rotation.y = 0; if (window.SAHNE && !y.grup.parent) SAHNE.ekle(y.grup); anim(y, 'bekle');
    } catch (e) { MV.hata(e, 'yoldas ' + y.ad); }
  }

  /* ---------- yürüyüş ---------- */
  function yuru(y, tx, tz, hizMax, dt, dur) {
    let dx = tx - y.x, dz = tz - y.z, u = hyp(dx, dz); const U = y.T.ucar;
    if (!U && window.DUNYA && u > .8) { // düz gidemiyorsa ara nokta
      if ((y.gorT -= dt) <= 0) { y.gorT = .25; if (y.araT <= 0) y.ara = DUNYA.gorus && !DUNYA.gorus(y.x, y.z, tx, tz) && DUNYA.yol ? araAl(y, tx, tz) : null; }
      if (y.araT > 0) y.araT -= dt; if (y.ara) { const ax = y.ara.x - y.x, az = y.ara.z - y.z, au = hyp(ax, az); if (au < .35) { y.ara = null; y.gorT = 0; } else { dx = ax / au * u; dz = az / au * u; } }
    } else y.ara = null;
    const h = u < (dur || .12) ? 0 : min(hizMax, u * 3.4 + .4), ux = u > .001 ? dx / u : 0, uz = u > .001 ? dz / u : 0, e = 1 - exp(-(h > .1 ? 9 : 12) * dt);
    y.vx += (ux * h - y.vx) * e; y.vz += (uz * h - y.vz) * e; ilerlet(y, dt, h);
    if (h > .5) { y.yonH = Math.atan2(y.vx, y.vz); } return u;
  }
  function araAl(y, tx, tz) { const p = DUNYA.yol(y.x, y.z, tx, tz); if (!p) return null; AR.x = p.x; AR.z = p.z; return AR; }
  const AR = { x: 0, z: 0 };
  function ilerlet(y, dt, istek) {
    const ox = y.x, oz = y.z; y.x += y.vx * dt; y.z += y.vz * dt; if (!y.T.ucar && window.DUNYA && DUNYA.it) DUNYA.it(y, y.r);
    const F = feza(); if (F && y.durum !== 'yardim') { // Feza'ya yapışmaz: hep dost kenara kayar
      const dx = y.x - F.x, dz = y.z - F.z, d = hyp(dx, dz), en = (y.r + .38) * (y.T.ucar ? .8 : 1.2); if (d < en) { const a = d > .01 ? 1 / d : 0, k = (en - d) * (1 - exp(-14 * dt)); y.x += (a ? dx * a : 1) * k; y.z += dz * a * k; if (!y.T.ucar && window.DUNYA && DUNYA.it) DUNYA.it(y, y.r); y.n.yakin += dt; }
    }
    const g = hyp(y.x - ox, y.z - oz) / max(dt, 1e-4); if (istek > 1.2 && g < istek * .25) { y.sikis += dt; if (y.sikis > .35 && !y.ara && window.DUNYA && DUNYA.yol) { y.ara = araAl(y, y.hx, y.hz); y.araT = .8; } } else y.sikis = max(0, y.sikis - dt * 2);
  }
  /* yasak yer: Feza'nın baktığı 90° yay (pay ile) ve kamera ile Feza arasındaki çizgi */
  function yasak(F, x, z, pay, uzun) {
    const dx = x - F.x, dz = z - F.z, u = hyp(dx, dz); if (u < .05) return true; if (u < (uzun || 4.5) && abs(acf(Math.atan2(dx, dz) - (F.yon || 0))) < PI / 4 + (pay || 0)) return true;
    return dz > 0 && dz < 3.4 && abs(dx) < .95 + (pay || 0);
  }
  /* Feza dönünce dost yasak yerde kaldıysa hemen yana kayar (vuruş sürerken de) */
  function cekil(y, F, dt) {
    const v = y.cek = kar(y.cek || 0, yasak(F, y.x, y.z, .06) ? 1 : 0, 1 - exp(-10 * dt)); if (v < .02) return; const dx = y.x - F.x, dz = y.z - F.z, u = hyp(dx, dz) || .1, c = acf(Math.atan2(dx, dz) - (F.yon || 0)), hz = y.T.hiz * (y.durum === 'vur' ? .9 : 1.1) * v * dt; let mx, mz;
    if (abs(c) < PI / 4 + .08 && u < 4.6) { const q = c < 0 ? -1 : 1; mx = q * dz / u; mz = -q * dx / u; if (dz > 0 && abs(dx) < 1 && mx * dx < 0) { mx = -mx; mz = -mz; } } else { mx = dx < 0 ? -1 : 1; mz = -.3; } // kamera çizgisi: yana ve geriye
    y.x += mx * hz; y.z += mz * hz; if (!y.T.ucar && window.DUNYA && DUNYA.it) DUNYA.it(y, y.r);
  }
  /* sağ alttaki düğmelerin altı da durulacak yer değil */
  function dugmeAlti(x, z, boy) { if (!window.KAMERA || !KAMERA.ekran || !window.ARAYUZ || !ARAYUZ.altinda) return false; const e = KAMERA.ekran(x, yerY(x, z) + (boy || 1.2) * .5, z); return ARAYUZ.altinda(e.x, e.y); }
  /* giderken Feza'nın önünden geçmez: yol yasaktan geçiyorsa arkasından dolaşır */
  function dolas(y, F) {
    for (let k = .25; k < .8; k += .25) { const x = kar(y.x, y.hx, k), z = kar(y.z, y.hz, k); if (yasak(F, y.x, y.z, 0)) return; if (yasak(F, x, z, 0)) { const a = Math.atan2(y.x - F.x, y.z - F.z), b = Math.atan2(y.hx - F.x, y.hz - F.z), o = (F.yon || 0) + PI, q = o + kis(acf(b - o), -.7, .7), m = y.T.uzak; if (abs(acf(a - q)) < .5) return; y.hx = F.x + sin(q) * m; y.hz = F.z + cos(q) * m; return; } }
  }
  /* Feza'nın çevresinde duracak yer: arkası/yanı, düşmanla arasına girmez, önünü ve yüzünü kapatmaz */
  function yerSec(y, F, D) {
    let enI = 0, enP = 1e9; const fy = y.fYon, uc = y.T.ucar;
    for (let i = 0; i < 12; i++) {
      const a = i * PI / 6, sx = sin(a), sz = cos(a), x = F.x + sx * D, z = F.z + sz * D; let p = .22 * hyp(x - y.x, z - y.z) + .35 * abs(acf(a - y.aci)); if (yasak(F, x, z, .12)) p += 7; if (dugmeAlti(x, z, y.boy)) p += 6;
      const on = sx * sin(fy) + sz * cos(fy); p += on > .35 ? 1.8 * on : on < -.85 ? .3 : 0; if (sz > .3) p += sz * (.5 + .55 * y.boy); if (!uc) { if (!bos(x, z, y.r)) p += 9; else if (window.DUNYA && DUNYA.gorus && !DUNYA.gorus(F.x, F.z, x, z)) p += 4; }
      if (y.hedef) { const dx = y.hedef.x - F.x, dz = y.hedef.z - F.z, d = hyp(dx, dz) || 1, c = (sx * dx + sz * dz) / d; if (c > .5) p += 3 * c; }
      const dv = window.DEV && DEV.simdi; if (dv && dv.x != null && hyp(x - dv.x, z - dv.z) < (dv.r || 1.5) + 1.6) p += 5;
      if (p < enP) { enP = p; enI = i; }
    } y.aci = enI * PI / 6; return enP;
  }
  /* sıçrayıp gelme: çok uzakta ya da sıkışmış */
  function sicra(y, x, z) {
    const d = hyp(x - y.x, z - y.z); if (d > 9) { y.x = x + (y.x - x) / d * 9; y.z = z + (y.z - z) / d * 9; } else ef('toz', nk(y.x, y.y + .05, y.z), {});
    y.j = y.j || { x0: 0, z0: 0, y0: 0, x1: 0, z1: 0, y1: 0, s: 0, h: 0 }; const j = y.j; if (!y.T.ucar && !bos(x, z, y.r) && window.DUNYA && DUNYA.yakinBos) { const p = DUNYA.yakinBos(x, z, y.r); if (p) { x = p.x; z = p.z; } }
    j.x0 = y.x; j.z0 = y.z; j.y0 = y.y; j.x1 = x; j.z1 = z; j.y1 = yerY(x, z); const u = hyp(j.x1 - j.x0, j.z1 - j.z0); j.s = kis(.4 + u * .05, .45, .85); j.h = 1 + u * .18; gec(y, 'sicra'); y.yonH = Math.atan2(j.x1 - j.x0, j.z1 - j.z0); y.n.sicra++; if (!y.T.ucar) { anim(y, y.ad === 'piril' ? 'uc' : 'kos'); y.kosT = true; } ses('zipla', { x: y.x, guc: .5 });
  }
  function gec(y, d) { y.durum = d; y.t = 0; y.tikT = 0; y.i = 0; y.sikis = 0; }

  /* ---------- hedef seçimi ---------- */
  function hedefBul(y, F) {
    if (y.savasma || !savas()) return null; const L = SAVAS.yakin(F.x, F.z, 6.2, 'dusman'); let en = null, ep = 1e9; const g = fezaGuc() * .25;
    for (let i = 0; i < L.length; i++) { const d = L[i]; if (!canli(d) || (d.kapali === true)) continue; if (devi(d) && y.zayif <= 0) continue;
      let p = hyp(d.x - y.x, d.z - y.z) * .6 + hyp(d.x - F.x, d.z - F.z) * .3; if (d.can <= g) p += 6; if (d === y.hedef) p -= 1.5; if (F.hedef === d) p += 1.5; if (d.durum === 'uyari') p -= .6; if (p < ep) { ep = p; en = d; } }
    return en;
  }
  /* gizli yer: bölümün verdiği ilgi noktaları + SAVAS'taki gizli/çatlak nesneler */
  function ilgiBul(y, F) {
    let en = null, eu = 8; for (let i = ILGI.length - 1; i >= 0; i--) { const q = ILGI[i]; if (q.bitti && q.bitti()) { ILGI.splice(i, 1); continue; } if (q.son > ZAMAN.t) continue; const u = hyp(q.x - F.x, q.z - F.z); if (u < eu && u > 1.6) { eu = u; en = q; } }
    if (savas()) { const L = SAVAS.yakin(F.x, F.z, 8, 'nesne'); for (let i = 0; i < L.length; i++) { const v = L[i]; if (v._yoldas || !(v.can > 0) || !(v.gizli || /gizli|catlak/i.test(v.tur || ''))) continue; v._yoldas = true; ILGI.push({ x: v.x, z: v.z, r: v.r || .8, son: 0, bitti: () => !(v.can > 0) || v.acik === true }); } }
    return en;
  }

  /* ---------- her adım ---------- */
  function guncelle(dt) {
    const y = Y, F = feza(); if (!y || !(dt > 0)) return; y.t += dt; y.itilT -= dt; y.zayif -= dt; y.vurT -= dt; y.sevT -= dt; y.zip = y.durum === 'sicra' ? y.zip : MV.yak(y.zip, 0, 14, dt);
    if (!F) { ciz(y, dt); return; }
    /* Feza'nın gidişi (yumuşak) */
    if (y.fx === undefined) { y.fx = F.x; y.fz = F.z; y.fvx = y.fvz = 0; y.fYon = F.yon || 0; } const e = 1 - exp(-8 * dt); let vx = (F.x - y.fx) / dt, vz = (F.z - y.fz) / dt; if (hyp(F.x - y.fx, F.z - y.fz) > 1.5) { vx = vz = 0; if (!/sahne|dev/.test(y.durum) && hyp(F.x - y.x, F.z - y.z) > 4) { yerSec(y, F, y.T.uzak); yerlestir(y, F.x + sin(y.aci) * y.T.uzak, F.z + cos(y.aci) * y.T.uzak, F.yon); gec(y, 'izle'); } } // Feza ışınlandı (bölüm başı, kalkış): sessizce yanına
    y.fvx += (vx - y.fvx) * e; y.fvz += (vz - y.fvz) * e; y.fx = F.x; y.fz = F.z;
    const fh = hyp(y.fvx, y.fvz); y.fYon += acf((fh > .6 ? Math.atan2(y.fvx, y.fvz) : F.yon || 0) - y.fYon) * (1 - exp(-5 * dt)); y.durgun = fh < .4 ? y.durgun + dt : 0;
    const d = y.durum, uz = hyp(F.x - y.x, F.z - y.z);
    if ((y.hedT -= dt) <= 0) { y.hedT = .3; if (savas() && SAVAS.varliklar && SAVAS.varliklar.indexOf(y) < 0) SAVAS.ekle(y); y.hedef = hedefBul(y, F); } if (y.hedef && !canli(y.hedef)) y.hedef = null; if (y.hedef) y.ozelT -= dt; else { y.ozelT = max(min(y.ozelT, .8), y.ozelT - dt * .7); y.kaziT -= dt; }
    if (uz > 9 && d !== 'sicra' && d !== 'sahne' && !y.gizli) { yerSec(y, F, y.T.uzak); sicra(y, F.x + sin(y.aci) * y.T.uzak, F.z + cos(y.aci) * y.T.uzak); }
    else if (y.sikis > 1.4 && d !== 'sahne') { y.n.takil++; yerSec(y, F, y.T.uzak); sicra(y, F.x + sin(y.aci) * y.T.uzak, F.z + cos(y.aci) * y.T.uzak); }
    const f = DURUM[y.durum]; if (f) f(y, F, dt, uz, fh); if (/izle|git|vur|sevin|limon|ozel/.test(y.durum)) cekil(y, F, dt); ciz(y, dt); kapakAdim(y, dt); siseAdim(dt);
  }
  const DURUM = {
    izle(y, F, dt, uz, fh) {
      const T = y.T;
      if ((y.slotT -= dt) <= 0) { y.slotT = .22; yerSec(y, F, T.uzak);
        /* düğmelerin altında kaldı ve yürüyerek çıkamıyorsa Feza'nın öbür yanına sıçrar */
        y.dugT = dugmeAlti(y.x, y.z, y.boy) ? (y.dugT || 0) + .22 : 0; if (y.dugT > .8) { const sx = F.x + sin(y.aci) * T.uzak, sz = F.z + cos(y.aci) * T.uzak; y.dugT = -2; if (!dugmeAlti(sx, sz, y.boy)) { sicra(y, sx, sz); return; } } } const on = fh > 1 ? .35 : 0; y.hx = F.x + sin(y.aci) * T.uzak + y.fvx * on; y.hz = F.z + cos(y.aci) * T.uzak + y.fvz * on;
      const h = hyp(y.hx - y.x, y.hz - y.z); if (y.duruyor) { if (h > 1.15 || (fh > 1 && h > .6) || h > .2 && yasak(F, y.x, y.z, 0)) y.duruyor = false; } else if (h < .3 && fh < .5) y.duruyor = true;
      if (!T.ucar || y.hedef) dolas(y, F);
      /* Feza üstüne yürüyorsa kenara çekil */
      const rx = y.x - F.x, rz = y.z - F.z; if (fh > 1 && uz < 1.9 && !T.ucar) { const c = (rx * y.fvx + rz * y.fvz) / (uz * fh + .01); if (c > .6) { const s = rx * y.fvz - rz * y.fvx > 0 ? 1 : -1, q = (1.9 - uz) * 16 * dt; y.vx += s * y.fvz / fh * q; y.vz -= s * y.fvx / fh * q; } }
      const hm = max(T.hiz * .55, min(T.hiz * 1.25, fh * 1.05 + h * 1.3)); if (y.duruyor) { yuru(y, y.x, y.z, 0, dt); dinlen(y, F, dt); } else { y.durgunK = 0; yuru(y, y.hx, y.hz, hm, dt); }
      if (y.hedef) {
        if (y.ozelT <= 0 && uz < (T.ozel.yakin ? T.ozel.yakin + 1 : 6) && !y.savasma && (T.ozel.uygun(y) || y.ozelT < -4 && T.ozel.yedek && T.ozel.yedek())) return ozelBasla(y, F); if (y.vurT <= 0 && uz < 7) { gec(y, 'git'); return; }
      }
      if (T.limon && !y.savasma && F.can > 0 && F.can < F.canMax && (y.limT -= dt) <= 0 && uz < 4.5) { y.limT = T.limon.ara; gec(y, 'limon'); y.kosT = false; anim(y, 'yetenek'); return; }
      if (y.hedef) return; if (T.kazi && y.kaziT <= 0 && uz < 4 && fh < 3 && !y.savasma) { y.kaziT = T.kazi.ara; y.n.kazi++; gec(y, 'kazi'); }
      else if (!y.savasma && (y.taraT -= dt) <= 0) { y.taraT = 1; const q = ilgiBul(y, F); if (q) { y.ilgi = q; gosterBasla(y); } }
    },
    git(y, F, dt, uz) { // hedefin Feza'dan uzak/yan tarafına koş
      const d = y.hedef, S = y.T.saldiri; if (!d || y.t > 2.4 || uz > 7) { gec(y, 'izle'); y.vurT = .5; return; } const dx = d.x - F.x, dz = d.z - F.z, u = hyp(dx, dz), m = S.menzil * .85 + (d.r || .4);
      const du = hyp(d.x - y.x, d.z - y.z), b0 = Math.atan2(-dx, -dz); let ep = 1e9, ex = 0, ez = 0; // düşmanın çevresinde, Feza'nın görüş yayı dışında en yakın vuruş yeri
      for (let i = 0; i < 12; i++) { const a = b0 + i * PI / 6, x = d.x + sin(a) * m, z = d.z + cos(a) * m; if (yasak(F, x, z, 0, u + 2.5) || !y.T.ucar && !bos(x, z, y.r)) continue; const p = hyp(x - y.x, z - y.z) + .15 * hyp(x - F.x, z - F.z); if (p < ep) { ep = p; ex = x; ez = z; } }
      if (ep > 90) { gec(y, 'izle'); y.vurT = .35; return; } y.hx = ex; y.hz = ez; dolas(y, F);
      yuru(y, y.hx, y.hz, y.T.hiz * 1.05, dt); if (du < S.menzil + (d.r || .4) && !yasak(F, y.x, y.z, 0, u + 2.5)) { gec(y, 'vur'); y.yonH = Math.atan2(d.x - y.x, d.z - y.z); y.duruyor = false; anim(y, S.anim || 'saldir', { hedef: d }); y.n.vurus++; }
    },
    vur(y, F, dt) {
      const S = y.T.saldiri, d = y.hedef, A0 = S.anlar[0]; if (d && y.t < A0) y.yonH = Math.atan2(d.x - y.x, d.z - y.z); const a = S.atil && d && y.t < A0 && hyp(d.x - y.x, d.z - y.z) > (d.r || .4) + y.r + .15 ? S.atil / A0 : 0; y.vx = MV.yak(y.vx, sin(y.yonH) * a, 14, dt); y.vz = MV.yak(y.vz, cos(y.yonH) * a, 14, dt); ilerlet(y, dt, 0);
      if (S.kare) S.kare(y, y.t, dt); while (y.i < S.anlar.length && y.t >= S.anlar[y.i]) S.vur(y, y.i++); if (y.t >= S.sure) { y.vurT = S.ara ? S.ara - S.sure : max(.3, 1.6 - S.sure); gec(y, 'izle'); }
    },
    ozel(y, F, dt) {
      const O = y.T.ozel, d = y.hedef; if (y.i === 0) { const q = d || F; if (q) y.yonH = Math.atan2(q.x - y.x, q.z - y.z); } y.vx = MV.yak(y.vx, 0, 10, dt); y.vz = MV.yak(y.vz, 0, 10, dt); ilerlet(y, dt, 0);
      if (O.kare) O.kare(y, y.t, dt); while (y.i < O.anlar.length && y.t >= O.anlar[y.i]) { O.et(y, y.i++); if (y.i === 1) OLAY.emit('yoldasOzel', { ad: y.ad, evre: 'etki' }); }
      if (y.t >= O.sure) { y.vurT = 1; OLAY.emit('yoldasOzel', { ad: y.ad, evre: 'bitti' }); gec(y, 'izle'); }
    },
    limon(y, F, dt) { const M = y.T.limon; yuru(y, y.x, y.z, 0, dt); if (y.t < .8) y.yonH = Math.atan2(F.x - y.x, F.z - y.z); if (y.t < 1.1 && y.tik(.07)) { y.elden(P1); ef('kivilcim', P1, { renk: '#ffe76a', n: 2 }); } if (!y.i && y.t >= M.an) { y.i = 1; y.n.limon = (y.n.limon | 0) + 1; const x = y.x + sin(y.yon) * .9, z = y.z + cos(y.yon) * .9; siseKoy(x, z); dalga(x, z, 1.1, '#ffe76a'); ses('su', { x }); } if (y.t >= M.sure) gec(y, 'izle'); },
    /* dev açılsın: sıçrar, gösterişli işini yapar, tam o an yap() çağrılır */
    dev(y, F, dt) { const O = y.T.ozel; yuru(y, y.x, y.z, 0, dt); y.yonH = Math.atan2(y.dv.x - y.x, y.dv.z - y.z); if (!y.i) { y.i = 1; y.kosT = false; anim(y, y.T.ucar ? 'ruzgar' : y.ad === 'bilbo' ? 'havla' : 'yetenek'); } const an = y.ad === 'bilbo' ? .46 : O.anlar[0]; if (y.i === 1 && y.t >= an) { y.i = 2; dalga(y.x, y.z, 2.6, y.T.renk, .13); ef('isima', nk(y.x, y.y + 1, y.z), { renk: y.T.renk, boy: 2, sure: .5 }); ses(y.T.ses, { x: y.x }); if (y.dv.yap) y.dv.yap(y); } if (y.t > O.sure + .3) gec(y, 'izle'); },
    kazi(y, F, dt) { // koklayarak dolaş, kaz, çıkar, göster
      const Z = y.T.kazi; if (y.hedef || hyp(F.x - y.x, F.z - y.z) > 6.5) { gec(y, 'izle'); return; }
      if (y.t < Z.gez) { if (!y.i) { y.i = 1; y.kaA = y.yon; anim(y, 'kokla'); } y.kaA += 1.9 * sin(y.t * 5) * dt; y.hx = y.x + sin(y.kaA); y.hz = y.z + cos(y.kaA); if (!bos(y.hx, y.hz, y.r)) y.kaA += 4 * dt; yuru(y, y.hx, y.hz, 1.2, dt); return; }
      yuru(y, y.x, y.z, 0, dt); const x = y.x + sin(y.yon) * .75, z = y.z + cos(y.yon) * .75; if (y.i === 1) { y.i = 2; anim(y, 'yetenek'); } if (y.t < Z.gez + .75 && y.tik(.13)) { ef('toz', nk(x, y.y + .1, z), { renk: '#a8794c', n: 4, yon: [-sin(y.yon), .8] }); ses('adim', { x, guc: .5 }); }
      if (y.i === 2 && y.t >= Z.gez + .85) { y.i = 3; ef('patla', nk(x, y.y + .3, z), { tur: 'toz', renk: '#c08a52' }); ef('kivilcim', nk(x, y.y + .7, z), {}); if (window.GANIMET && GANIMET.sac) GANIMET.sac({ x, z, kaynak: 'comlek', bolum: window.BOLUM && BOLUM.simdi && BOLUM.simdi.ad }); ses('para', { x }); }
      if (y.t >= Z.sure) { anim(y, 'bekle'); gec(y, 'izle'); sevin(y, 1.2); }
    },
    goster(y, F, dt, uz) { // koş, yanında dur, bak ve seslen; Feza gelince sevin
      const q = y.ilgi; if (!q || (q.bitti && q.bitti()) || y.hedef || uz > 8.6 || y.t > 9) { ilgiBit(y, q); return; } const dx = F.x - q.x, dz = F.z - q.z, u = hyp(dx, dz) || 1, m = (q.r || .6) + y.r + .45, yn = (y.n.goster & 1) ? .7 : -.7, a = Math.atan2(dx, dz) + yn; y.hx = q.x + sin(a) * m; y.hz = q.z + cos(a) * m;
      const h = hyp(y.hx - y.x, y.hz - y.z); if (h > .4 && !y.i) yuru(y, y.hx, y.hz, y.T.hiz, dt); else {
        yuru(y, y.x, y.z, 0, dt); if (!y.i) { y.i = 1; y.gT = 0; } y.gT -= dt; const bana = (y.t % 2.4) > 1.4; y.yonH = Math.atan2((bana ? F.x : q.x) - y.x, (bana ? F.z : q.z) - y.z);
        if (y.gT <= 0) { y.gT = 2.4; NV.set(q.x, yerY(q.x, q.z), q.z); anim(y, y.ad === 'bilbo' && bana ? 'havla' : 'goster', { hedef: NV }); y.kosT = false; ef('kivilcim', nk(q.x, NV.y + .7, q.z), {}); ses(y.T.ses, { x: y.x }); if (window.ISARET && ISARET.goster) ISARET.goster({ tur: 'halka', x: q.x, z: q.z, r: (q.r || .6) + .35, anlam: 'deger', sure: 2.2 }); }
        if (q.gomulu && y.ad === 'bilbo') { if (y.kz == null) { y.kz = 0; anim(y, 'kokla'); } y.kz += dt; y.gT = 9; if (y.tik(.13)) ef('toz', nk(q.x, yerY(q.x, q.z) + .1, q.z), { renk: '#e0c08a', n: 5 }); if (y.kz > 1.5) { y.kz = null; ef('patla', nk(q.x, yerY(q.x, q.z) + .3, q.z), { tur: 'toz', renk: '#e0c08a' }); const i = ILGI.indexOf(q); if (i >= 0) ILGI.splice(i, 1); if (q.ac) q.ac(); ilgiBit(y, q); sevin(y, 1.4); return; } }
        if (hyp(dx, dz) < 1.9 && y.t > 1 && !q.gomulu) { ilgiBit(y, q); sevin(y, 1.1); }
      }
    },
    yardim(y, F, dt) { // Feza düştü: yanına koş, başında dur, ışıkla kaldır
      const a = Math.atan2(y.x - F.x, y.z - F.z), m = .95 + y.r; y.hx = F.x + sin(a) * m; y.hz = F.z + cos(a) * m; const u = hyp(y.x - F.x, y.z - F.z); if (u > m + .15) yuru(y, y.hx, y.hz, y.T.hiz * 1.3, dt); else { yuru(y, y.x, y.z, 0, dt); if (!y.i) { y.i = 1; anim(y, y.T.ucar ? 'ruzgar' : 'goster', { hedef: F }); y.kosT = false; } } y.yonH = a + PI;
      if (y.i && y.tik(.45)) ef('kalp', nk(F.x, yerY(F.x, F.z) + .9, F.z), { n: 1 }); if (F.durum !== 'dusuk' && y.t > .4 || y.t > 7) { gec(y, 'izle'); sevin(y, 1.4); }
    },
    sevin(y, F, dt) { yuru(y, y.x, y.z, 0, dt); if (y.T.ucar) y.yonH = Math.atan2(F.x - y.x, F.z - y.z) * .4; else y.yonH = 0; if (y.t > y.sevS || y.hedef) { anim(y, 'bekle'); gec(y, 'izle'); } },
    sicra(y, F, dt) {
      const j = y.j, p = min(1, y.t / j.s); y.x = kar(j.x0, j.x1, p); y.z = kar(j.z0, j.z1, p); y.y = kar(j.y0, j.y1, p); y.zip = y.T.ucar ? 0 : j.h * 4 * p * (1 - p); y.vx = (j.x1 - j.x0) / j.s; y.vz = (j.z1 - j.z0) / j.s; if (p >= 1) { y.zip = 0; y.vx *= .3; y.vz *= .3; if (!y.T.ucar) ef('toz', nk(y.x, y.y + .05, y.z), {}); y.ara = null; gec(y, 'izle'); if (y.dvB) { y.dvB = false; gec(y, 'dev'); return; } if (y.sonraOzel) { const q = y.T.ozel.onune; y.T.ozel.onune = 0; ozelBasla(y); y.T.ozel.onune = q; } }
    },
    sahne(y, F, dt) { const s = y.sah; if (!s) return; if (s.x != null) { y.hx = s.x; y.hz = s.z; const u = yuru(y, s.x, s.z, s.hiz || y.T.hiz * .7, dt); if (u < .2 || y.sikis > 1.4) { s.x = null; if (s.yon != null) y.yonH = s.yon; const c = y.varinca; y.varinca = null; if (c) c(y); } } else { yuru(y, y.x, y.z, 0, dt); if (s.yon != null) y.yonH = s.yon; if (s.sure && y.t > s.sure) gec(y, 'izle'); } }
  };
  const NV = new THREE.Vector3(), GO = { y: 0 };
  function ilgiBit(y, q) { if (q) q.son = ZAMAN.t + 40; y.ilgi = null; gec(y, 'izle'); }
  function gosterBasla(y) { gec(y, 'goster'); y.n.goster++; OLAY.emit('yoldasGoster', { ad: y.ad, x: y.ilgi.x, z: y.ilgi.z }); }
  function ozelBasla(y) {
    const F = feza(), O = y.T.ozel; if (F && y.hedef && O.onune) { // Baba: düşman tarafına, ama Feza'nın görüş yayının dışına
      const h = Math.atan2(y.hedef.x - F.x, y.hedef.z - F.z), c = acf(h - (F.yon || 0)), t0 = (F.yon || 0) + (abs(c) > 1.05 ? c : c < 0 ? -1.05 : 1.05), a = yasak(F, F.x + sin(t0) * O.onune, F.z + cos(t0) * O.onune, 0) ? (F.yon || 0) * 2 - t0 : t0, x = F.x + sin(a) * O.onune, z = F.z + cos(a) * O.onune; if (hyp(x - y.x, z - y.z) > .8 && bos(x, z, y.r)) { y.ozelT = 0; y.sonraOzel = true; sicra(y, x, z); return; } }
    y.sonraOzel = false; y.havT = 0; gec(y, 'ozel'); y.kosT = false; y.ozelT = 14; y.n.ozel++; anim(y, O.anim, y.hedef ? { hedef: y.hedef } : undefined); ef('isima', nk(y.x, y.y + .9, y.z), { renk: y.T.renk, sure: .5 }); OLAY.emit('yoldasOzel', { ad: y.ad, evre: 'basla' });
  }
  function sevin(y, sn) { if (!y || !/izle|sevin/.test(y.durum) || y.sevT > 0 || y.hedef) return; y.sevT = 5; gec(y, 'sevin'); y.sevS = y.T.ucar ? 2.3 : sn || 1.5; anim(y, 'sevin'); ses(y.T.ses, { x: y.x }); }
  /* dururken: Feza'ya bakar, yüzü çocuğa dönük; ara ara küçük bir şey yapar */
  function dinlen(y, F, dt) {
    y.durgunK = (y.durgunK || 0) + dt; const a = Math.atan2(F.x - y.x, F.z - y.z); if (y.hedef) y.yonH = Math.atan2(y.hedef.x - y.x, y.hedef.z - y.z); else if (y.durgunK > .25) y.yonH = kis(a, -1.15, 1.15);
    if (!y.hedef && y.durgun > 2.5 && (y.bekT -= dt) <= 0) { y.bekT = 4 + 3 * rnd(); if (y.T.ucar) anim(y, 'goster', { hedef: F }); else if (y.ad === 'bilbo') anim(y, 'havla'); }
  }
  function ciz(y, dt) {
    y.yon += acf(y.yonH - y.yon) * (1 - exp(-(y.durum === 'vur' ? 18 : 10) * dt)); if (y.durum !== 'sicra') y.y += (yerY(y.x, y.z) - y.y) * (1 - exp(-16 * dt)); const g = y.grup; g.position.set(y.x, y.y + y.zip, y.z); const k = y.k; g.visible = !y.gizli;
    if (window.EFEKT && EFEKT.golge && !y.T.ucar) { GO.y = y.zip; if (!y.gizli) EFEKT.golge('yoldas', y.x, y.z, y.r * 1.35, GO); } if (!k || y.gizli) return; k.grup.rotation.y = y.yon + y.titre * .6; k.grup.rotation.z = y.titre; y.titre = 0;
    const h = hyp(y.vx, y.vz), F = feza();
    if (!y.T.ucar && /izle|git|goster|yardim|sahne/.test(y.durum)) { y.kosuyor = h > (y.kosuyor ? .35 : .7); if (y.kilitT > 0) y.kilitT -= dt; else if (y.kosuyor !== y.kosT || y.kosuyor && y.dongu !== 'kos') { if (y.kosuyor || y.kosT) anim(y, y.kosuyor ? 'kos' : 'bekle'); y.kosT = y.kosuyor; } }
    if (k.bakis) { if (y.durum === 'goster' && y.ilgi) k.bakis(y.ilgi.x, yerY(y.ilgi.x, y.ilgi.z) + .4, y.ilgi.z); else if (y.hedef) k.bakis(y.hedef.x, yerY(y.hedef.x, y.hedef.z) + .6, y.hedef.z); else if (F && !y.kosuyor && y.durum !== 'sevin') k.bakis(F.x, yerY(F.x, F.z) + 1.3, F.z); else k.bakis(null); }
    if (k.duygu) k.duygu(y.durum === 'yardim' ? 'uzgun' : y.hedef ? 'odak' : 'mutlu'); k.guncelle(dt, y.vx, y.vz);
  }

  const YOLDAS = window.YOLDAS = {
    lider: null, DOSTLAR, get simdi() { return Y; },
    getir(ad, o) { if (!DOSTLAR[ad]) { YOLDAS.bosalt(); return null; } if (Y && Y.ad === ad) { YOLDAS.gizle(false); if (o && o.x != null) yerlestir(Y, o.x, o.z, o.yon); gec(Y, 'izle'); return Y; } YOLDAS.bosalt(); Y = yeniDost(ad, o); if (savas() && SAVAS.ekle) SAVAS.ekle(Y); Y.hazir = yukle(Y); return Y; },
    gizle(b) { if (Y) { Y.gizli = b !== false; Y.dokunulmaz = Y.gizli; Y.grup.visible = !Y.gizli; } },
    isit() { const m = Y && Y.k && window.DOST && DOST.etkiYap && DOST.etkiYap(Y.k), R = m ? [m] : []; if (Y && Y.ad === 'hala') { if (!KP.g) { kapakKur(); KP.g.visible = false; } if (!SISE.length) { siseKoy(0, 0); SISE[0].a = 0; SISE[0].g.visible = false; } R.push(KP.g, SISE[0].g); } return R; },   // MV.hiz.isin
    birak() { YOLDAS.bosalt(); },
    bosalt() { const y = Y; Y = null; ILGI.length = 0; KP.a = 0; if (KP.g) KP.g.visible = false; SISE.forEach(q => { q.a = 0; q.g.visible = false; }); if (!y) return; if (savas() && SAVAS.cikar) SAVAS.cikar(y); if (window.EFEKT && EFEKT.golge) EFEKT.golge('yoldas', null); y.grup.removeFromParent(); if (y.k && y.k.bosalt) y.k.bosalt(); else if (y.k && y.k.sil) y.k.sil(); },
    ilgi(q) { q.son = q.son || 0; ILGI.push(q); return { kaldir() { const i = ILGI.indexOf(q); if (i >= 0) ILGI.splice(i, 1); if (Y && Y.ilgi === q) ilgiBit(Y, null); } }; },
    emir(ad, v) {
      const y = Y; v = v || {}; if (!y) return; if (ad === 'izle') { y.sah = null; y.savasma = false; gec(y, 'izle'); } else if (ad === 'git') { y.sah = { x: v.x, z: v.z, yon: v.yon, hiz: v.hiz, sure: v.sure }; y.varinca = v.varinca || null; gec(y, 'sahne'); } else if (ad === 'dur') { y.sah = { yon: v.yon, sure: v.sure }; gec(y, 'sahne'); }
      else if (ad === 'anim') { y.sah = { yon: v.yon, sure: v.sure || 1.5 }; gec(y, 'sahne'); anim(y, v.ad, v.veri); y.kosT = false; } else if (ad === 'sevin') { y.sevT = 0; y.hedef = null; y.hedT = .5; gec(y, 'izle'); sevin(y, v.sure); }
      else if (ad === 'goster') { y.ilgi = { x: v.x, z: v.z, r: v.r || .6, bitti: v.bitti, son: 0 }; gosterBasla(y); } else if (ad === 'ozel') ozelBasla(y); else if (ad === 'dev') { y.dv = v; y.dvB = true; const a = Math.atan2((feza() || y).x - v.x, (feza() || y).z - v.z) + .7, m = (v.r || 1.7) + 1; sicra(y, v.x + sin(a) * m, v.z + cos(a) * m); } else if (ad === 'koy') { yerlestir(y, v.x, v.z, v.yon); gec(y, 'izle'); } else if (ad === 'savasma') { y.savasma = v.evet !== false; y.hedef = null; if (/^(git|vur)$/.test(y.durum)) gec(y, 'izle'); }
    },
    bilgi() { return Y ? Object.assign({ ad: Y.ad, durum: Y.durum, x: +Y.x.toFixed(2), z: +Y.z.toFixed(2), hedef: !!Y.hedef, hazir: !!Y.k }, Y.n) : null; }
  };
  KAYIP.sistem('yoldas', { sira: 28, guncelle });
  OLAY.on('oyuncuDustu', () => { if (Y && !/sahne|sicra/.test(Y.durum)) gec(Y, 'yardim'); });
  OLAY.on('alan', o => { if (Y && o && o.evre === 'bitti') { Y.sevT = 0; Y.hedef = null; sevin(Y, 1.8); } });
  OLAY.on('ganimet', o => { if (Y && o && o.e && o.e.nadir >= 2) sevin(Y, 1.3); });
  OLAY.on('dev', o => { if (!Y || !o) return; if (o.evre === 'zayif') Y.zayif = 4; if (o.evre === 'bitiris') { Y.hedef = null; Y.zayif = 0; } if (o.evre === 'dost') { Y.sevT = 0; Y.hedef = null; sevin(Y, 3); } });
})();
