/* Yol arkadaşı: diyar başına tek dost (sıra DIYAR tablosunda). İzler, yaramazı oyalar, o diyara özel işini yapar, gizli yeri gösterir, düşünce yardıma koşar. Sahibi: yoldas.
   YOLDAS.getir('bilbo',{x,z}) → {x,z,y,yon,k,durum,hazir:söz} · YOLDAS.gizle(b) · YOLDAS.bosalt() · YOLDAS.simdi · YOLDAS.bilgi() · YOLDAS.diyar='buz' (yalnız deneme; yoksa BOLUM.simdi.ad)
   YOLDAS.emir(ad,veri): 'izle' | 'git'{x,z,yon,hiz,varinca} | 'dur'{yon} | 'anim'{ad:'sevin'|'goster'|'sasir'|…,sure,veri} | 'sevin' | 'goster'{x,z} | 'uyar'{x,z,sure} (koşup orada seslenir: "buraya gel"; dalga gelirken yüksek taş) | 'ozel' | 'dev'{x,z,r,yap()} (dostun koruyucuyu açığa düşürdüğü gizli yardım) | 'koy'{x,z,yon} | 'savasma'{evet:true} (sahneler için)
   YOLDAS.ilgi({x,z,r,bitti:()=>bool, gomulu:bool, ac()}) → {kaldir()}: gizli yer (gomulu: Bilbo koklayıp kazar, ac() çağrılır; batik'te gömülü sandık, kitap'ta doğru kitap). SAVAS'taki tur'u gizli/catlak olan nesneler kendiliğinden ilgi olur.
   YOLDAS.gorev({x,z,r,yap(y),bitti:()=>bool,anim,sure,an}) → {kaldir()}: dostun bir kez yapacağı iş. SAVAS nesneleri kendiliğinden görev olur: orman/tepe tur'u 'dugum' → Pırıl ısıtır (v.yumusat(y) varsa o, yoksa bir vuruşluk çözülür, hiç bitirmez) · kitap 'sayfa' → Bilbo tutar (v.tut(sn)) · buz 'donuk|buzlu' → Hala eritir (v.erit(y)).
   YOLDAS.hoppa({x,z,r:1.3,hx,hz,yay,kosul:()=>bool,varinca()}) → {kaldir()}: Feza halkaya girince Baba omzuna alıp (hx,hz)'ye atar (Baba yoksa ışıkla uçar).
   Yaramaz isteğe bağlı: d.yoldasEtki('isi'|'su'|'sayfa'|'ruzgar', y) (o türün özel tepkisi).
   Olaylar: 'yoldasOzel'{ad,evre:'basla'|'etki'|'bitti'} · 'yoldasGoster'{ad,x,z} · 'yoldasIsik'{x,z,r,sure} (Baba'nın feneri: gizliler görünsün) · 'yoldasNefes'{x,z,yon,r,sure} (Pırıl siste yol açtı) · 'yoldasHoppa'{x,z}. Yaramazın canını %15'in altına indiremez: bitiren hep Feza'dır. Sandığa, çömleğe dokunmaz. */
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
      /* PENÇE: dalar, küçük yaramazı havaya kaldırır, bırakır: iki saniye yıldız görür */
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
  const diyar = () => YOLDAS.diyar || window.BOLUM && BOLUM.simdi && BOLUM.simdi.ad || '', buyukMu = () => diyar() === 'tepe';   // son diyarda Pırıl'ın nefesi büyüktür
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
    let s = SISE.find(q => !q.a && !q.corba) || (SISE.filter(q => !q.corba).length < 2 ? null : SISE.filter(q => !q.corba).reduce((a, b) => a.t > b.t ? a : b)); if (!s) { const g = new THREE.Group(), i = new THREE.Group(); g.add(i); i.add(parca(torna([[.001, 0], [.15, .005], [.185, .05], [.185, .27], [.15, .35], [.07, .41], [.065, .50], [.001, .50]]), '#ffe04a', .9), parca(torna([[.001, .50], [.075, .50], [.085, .58], [.001, .60]], 12), '#c98a4a', .2), parca(torna([[.19, .12], [.195, .13], [.195, .25], [.19, .26]]), '#ff8ab8', .2)); s = { g, i, a: 0, t: 0, x: 0, z: 0 }; SISE.push(s); }
    s.a = 1; s.t = 0; s.x = x; s.z = z; s.g.position.set(x, yerY(x, z), z); s.g.visible = true; SAHNE.ekle(s.g);
  }
  function siseAdim(dt) { const F = feza(); for (let i = 0; i < SISE.length; i++) { const s = SISE[i]; if (!s.a) continue; if (s.corba && s.t % .35 < dt) ef('toz', nk(s.x + .12 * sin(s.t * 9), s.g.position.y + .75, s.z), { renk: '#fff6ea', n: 1, boy: .16, yon: [0, 1] }); s.t += dt; const b = s.t < .5 ? 1 - Math.pow(1 - s.t / .5, 3) : 1; s.i.position.y = .12 + .06 * sin(s.t * 3) + (s.t < .5 ? 1.1 * sin(PI * s.t / .5) : 0); s.i.rotation.y = s.t * 1.6; s.i.scale.setScalar(1.25 * b); if (window.EFEKT && EFEKT.golge) EFEKT.golge('limon' + i, s.x, s.z, .28); if (s.t % 1.6 < dt) ef('kivilcim', nk(s.x, s.g.position.y + .5, s.z), { renk: '#ffe76a', n: 3 });
    if (F && F.can > 0 && F.can < F.canMax && s.t > .5 && hyp(F.x - s.x, F.z - s.z) < 1.15) { s.a = 0; s.g.visible = false; if (F.iyi) F.iyi(1); const v = nk(F.x, yerY(F.x, F.z) + .9, F.z); if (window.EFEKT && EFEKT.iyiles) ef('iyiles', v); else ef('kalp', v, { n: 5 }); ses('iksir', {}); } } }

  let Y = null, no = 0; const ILGI = [];

  /* ==================== ON DİYARDA ÖZEL İŞLER ====================
     IS[diyar]: {ozel: dostun kendi özelinin yerine geçer, nesne+gorev: SAVAS'taki o nesneye yapılan iş, adim(y,F,dt,uz): her adım} */
  const YEDI = ['#ff7a8a', '#ffb35a', '#ffe66a', '#7de88a', '#6ad0ff', '#8a9aff', '#e08aff'], GOREV = [], HOP = [], ZIP = [];
  const oz = y => { const D = IS[diyar()]; return D && D.dost === y.ad && D.ozel || y.T.ozel; };
  const etkile = (x, z, r, ad, y) => { const L = savas() ? SAVAS.yakin(x, z, r, 'dusman') : []; for (let i = 0; i < L.length; i++) if (canli(L[i]) && L[i].yoldasEtki) try { L[i].yoldasEtki(ad, y); } catch (e) { MV.hata(e, 'yoldasEtki'); } };
  /* yaramazları zıplat: hafifçe havalanıp yumuşak inerler (görünüş; yerleri değişmez) */
  function zipla(x, z, r, h, sn) { const L = savas() ? SAVAS.yakin(x, z, r, 'dusman') : []; for (let i = 0; i < L.length; i++) { const v = L[i]; if (!canli(v) || (v.agir || 0) > .7 || devi(v) || ZIP.some(q => q.d === v)) continue; ZIP.push({ d: v, t: -.05 * v._u, sn, h }); } }
  function zipAdim(dt) { for (let i = ZIP.length - 1; i >= 0; i--) { const q = ZIP[i], g = q.d.grup; q.t += dt; const p = q.t / q.sn; if (p >= 1 || !(q.d.can > 0) || q.d.durum === 'yenildi') { if (g) g.rotation.z = 0; ZIP.splice(i, 1); if (p >= 1) ef('toz', nk(q.d.x, yerY(q.d.x, q.d.z) + .1, q.d.z), { n: 4 }); } else if (p > 0 && g) { g.position.y = yerY(q.d.x, q.d.z) + q.h * 4 * p * (1 - p); g.rotation.z = .22 * sin(p * 12) * (1 - p); } } }
  const cevre = (x, z, r, n, f) => { for (let i = 0; i < n; i++) { const a = i / n * 2 * PI; f(x + sin(a) * r, z + cos(a) * r, i, a); } };

  const IS = {
    /* 1 · Pırıl: sis düğümünü ılık nefesiyle gevşetir, alan bitince sıradaki yolu parlatır (yolIsik) */
    orman: { dost: 'piril', nesne: /dugum/i, gorev: { m: 1.35, anim: 'saldir', sure: 1.45, an: .82, kare: nefesKare, et: isit } },
    /* 2 · Bilbo: sudan yeni çıkmış gibi kocaman silkelenir; paçadan çeker; gömülü sandığı kazar (YOLDAS.ilgi gomulu) */
    batik: { dost: 'bilbo', ozel: Object.assign({}, DOSTLAR.bilbo.ozel, { et(y, i) { DOSTLAR.bilbo.ozel.et(y, i); if (!i) etkile(y.x, y.z, 3, 'su', y); cevre(y.x, y.z, 1.5 + i * .9, 7, (x, z) => ef('patla', nk(x, yerY(x, z) + .3, z), { renk: i ? '#d8f6ff' : '#7fe0ff', n: 4, boy: .4 })); } }) },
    /* 3 · Kartal: Feza'nın çevresinde iki tur atar, rüzgâr halkası yaramazları havalandırır */
    bozkir: { dost: 'kartal', ozel: { sure: 1.7, anlar: [.75, 1.25], anim: 'suzul', serbest: true, uygun: () => { const F = feza(); return say(F.x, F.z, 3.4) >= 2; },
      kare(y, t) { const F = feza(); if (!y.i && t < .05) y.a0 = Math.atan2(y.x - F.x, y.z - F.z); const g = min(1, t * 4), a = y.a0 + t * 7.4, R = 2.3, k = g * g * (3 - 2 * g); y.x = kar(y.x, F.x + sin(a) * R, k); y.z = kar(y.z, F.z + cos(a) * R, k); y.vx = cos(a) * 7; y.vz = -sin(a) * 7; y.yon = y.yonH = a + PI / 2; y.titre = .22; const v = nk(y.x, yerY(y.x, y.z) + .35, y.z); if (window.EFEKT) EFEKT.iz('yoldasRuzgar', v, IZR); if (y.tik(.06)) ef('kivilcim', v, { renk: rnd() < .5 ? '#ffe9a0' : '#fff8dc', n: 2 }); },
      et(y, i) { const F = feza(); if (!i) { genis(y, F.x, F.z, 3.4, { itme: .5, sersem: 2.2, merkez: true }); zipla(F.x, F.z, 3.4, 1.7, .95); etkile(F.x, F.z, 3.4, 'ruzgar', y); } dalga(F.x, F.z, 2.4 + i, i ? '#fff3c4' : '#ffd976', .1); ses('ruzgar', { x: y.x }); } } },
    /* 4 · Baba: meşalenin sapını yere vurur; yer hoplar, yaramazlar zıplar, ışık gizlileri gösterir */
    dagalti: { dost: 'baba', ozel: Object.assign({}, DOSTLAR.baba.ozel, { et(y, i) { DOSTLAR.baba.ozel.et(y, i); if (!i) { zipla(y.x, y.z, 4.6, 1.25, .75); cevre(y.x, y.z, 2.1, 6, (x, z, j) => ef('kivilcim', nk(x, yerY(x, z) + .3, z), { renk: j & 1 ? '#7df0f6' : '#ff9ee0', n: 4 })); } } }) },
    /* 5 · Hala: kepçesindeki sıcak ışığı döker; buğu yükselir, buzdaki yaramaz çözülüp şaşırır. Limonata yerine sıcak çorba */
    buz: { dost: 'hala', nesne: /donuk|buzlu/i, gorev: { m: 1.2, anim: 'yetenek', sure: 1.7, an: 1.1, kare(y, q, t) { if (t < 1.1 && y.tik(.08)) { y.elden(P1); ef('kivilcim', P1, { renk: '#ffb45e', n: 2 }); } }, et(y, q) { bugu(q.x, q.z, .7); const v = q.v; if (v && v.erit) v.erit(y); } },
      ozel: { sure: 1.8, anlar: [1.08, 1.3], anim: 'yetenek', onune: 1.25, uygun: () => { const F = feza(); return say(F.x, F.z, 3.4) >= 2; },
        kare(y, t) { if (t < 1.05 && y.tik(.06)) { y.elden(P1); ef('kivilcim', P1, { renk: rnd() < .5 ? '#ffb45e' : '#ffe58a', n: 3 }); } },
        et(y, i) { if (!i) { genis(y, y.x, y.z, 3.5, { itme: .3, sersem: 2.4 }); etkile(y.x, y.z, 3.5, 'isi', y); ef('isima', nk(y.x, y.y + .8, y.z), { renk: '#ffc27a', boy: 3, sure: .7 }); ses('buyu', { x: y.x }); ses('su', { x: y.x, guc: .5 }); const L = savas() ? SAVAS.yakin(y.x, y.z, 3.5, 'dusman') : []; for (let j = 0; j < L.length && j < 6; j++) bugu(L[j].x, L[j].z, .45); } dalga(y.x, y.z, 2.3 + i * 1.2, i ? '#ffe9b8' : '#ff9d4a', .13 - i * .05); } } },
    /* 6 · Kartal: kanat fırtınası; Feza boşluğun kenarına savrulunca omzundan tutup içeri taşır */
    bulut: { dost: 'kartal', ozel: Object.assign({}, DOSTLAR.kartal.ozel, { et(y, i) { DOSTLAR.kartal.ozel.et(y, i); etkile(y.x + sin(y.yon) * 2.2, y.z + cos(y.yon) * 2.2, 2.6, 'ruzgar', y); const s = sin(y.yon), c = cos(y.yon); for (let j = -1; j < 2; j++) { const x = y.x + s * 3 + c * j * 1.3, z = y.z + c * 3 - s * j * 1.3; ef('toz', nk(x, yerY(x, z) + .5, z), { renk: '#ffeef5', boy: .8, n: 5 }); } } }), adim: kenarBak },
    /* 7 · Bilbo: dev pati! Uçan sayfaları yere bastırır; dev sayfayı tutar; doğru kitabı koklayıp bulur (YOLDAS.ilgi gomulu) */
    kitap: { dost: 'bilbo', nesne: /sayfa/i, gorev: { m: 1.1, anim: 'saldir', sure: 2.4, an: .42, et(y, q) { patiKoy(q.x, q.z, .8); ses('vurYumusak', { x: q.x }); const v = q.v; if (v && v.tut) v.tut(4); } },
      ozel: { sure: 1.5, anlar: [.42], anim: 'saldir', uygun: y => say(y.x, y.z, 3.4) >= 2, et(y) { const x = y.x + sin(y.yon) * 1.5, z = y.z + cos(y.yon) * 1.5; patiKoy(x, z, 2); genis(y, x, z, 2.9, { itme: .1, sersem: 2.4 }); etkile(x, z, 2.9, 'sayfa', y); cevre(x, z, 2.1, 7, (a, b, j) => ef('kivilcim', nk(a, yerY(a, b) + .5, b), { renk: j & 1 ? '#fff2d4' : '#ffcf80', n: 3 })); dalga(x, z, 2.7, '#ffcf80', .09); ses('vurAgir', { x, guc: .5 }); ses('hav', { x: y.x }); if (window.KAMERA && KAMERA.it) KAMERA.it(4, .14); } } },
    /* 8 · Hala: yavru ejderhaya mama verir, yavru peşine takılır; yaramazın ışık topunu kepçesiyle geri yollar */
    vadi: { dost: 'hala', adim: vadiAdim },
    /* 9 · Baba: yedi renkli ağır vuruş; hoppa halkasında Feza'yı omzuna alıp uzak adaya atar */
    kaf: { dost: 'baba', ozel: Object.assign({}, DOSTLAR.baba.ozel, { sure: 2.2, anlar: [.42, .5, .58, .66, .74, .82, .9], et(y, i) { if (!i) { genis(y, y.x, y.z, 4.2, { itme: 2.8, sersem: 2 }); zipla(y.x, y.z, 4.2, .9, .6); gizliParlat(y); OLAY.emit('yoldasIsik', { x: y.x, z: y.z, r: 5, sure: 2 }); ef('isima', nk(y.x, y.y + 1.6, y.z), { renk: '#fff4d8', boy: 3, sure: .6 }); if (window.KAMERA && KAMERA.it) KAMERA.it(6, .18); ses('vurAgir', { x: y.x }); } dalga(y.x, y.z, 4.4 - i * .42, YEDI[i], .05); } }) },
    /* 10 · Pırıl: büyük ışık nefesi; siste yol açar, yaramazları iter, kıvılcımın izini gösterir */
    tepe: { dost: 'piril', nesne: /dugum/i, gorev: { m: 1.35, anim: 'saldir', sure: 1.45, an: .82, kare: nefesKare, et: isit },
      ozel: { sure: 1.35, anlar: [.46, .64, .82], anim: 'saldir', uygun: y => { const F = feza(); return say(F.x, F.z, 4.2) >= 2; },
        kare(y, t) { if (t > .42 && t < 1.05) { const s = sin(y.yon), c = cos(y.yon); if (y.tik(.035)) { const m = 1 + ((t - .42) * 9) % 4.2, e = (rnd() - .5) * m * .75; ef('kivilcim', nk(y.x + s * m + c * e, y.y + .5, y.z + c * m - s * e), { renk: rnd() < .4 ? '#fff0c0' : rnd() < .5 ? '#ffe08a' : '#b9a8ff', n: 3 }); } kubbe(y, y.x + s * 2.6, y.z + c * 2.6, 2.4); } },
        et(y, i) { const s = sin(y.yon), c = cos(y.yon), m = 1.5 + i * 1.25, r = 1.35 + i * .4, x = y.x + s * m, z = y.z + c * m; genis(y, x, z, r, { itme: 1.5, sersem: 2, guc: i ? 0 : undefined }); dalga(x, z, r, i === 1 ? '#c9a8ff' : '#ffe08a', .09); ef('isima', nk(x, yerY(x, z) + .6, z), { renk: '#fff0c0', boy: 1.6, sure: .5 }); if (!i) { ses('buyu', { x: y.x }); OLAY.emit('yoldasNefes', { x: y.x, z: y.z, yon: y.yon, r: 6, sure: 3.5 }); gizliParlat(y); } } } }
  };
  const IZR = { boy: .3, renk: '#fff3c4', sure: .5 };
  function bugu(x, z, b) { const h = yerY(x, z); for (let i = 0; i < 3; i++) ef('toz', nk(x + (rnd() - .5) * .5, h + .3 + i * .35, z), { renk: '#fff4e6', boy: b * (.7 + i * .25), n: 3, yon: [0, 1] }); }

  /* ---------- görev: dostun nesneye yaptığı tek iş ---------- */
  function nefesKare(y, q, t) { if (t < .4 || t > 1.1 || !y.tik(.05)) return; const k = rnd(), h = yerY(q.x, q.z); ef('kivilcim', nk(kar(y.x, q.x, k), kar(y.y + .55, h + .6, k), kar(y.z, q.z, k)), { renk: rnd() < .5 ? '#ffd98a' : '#ffb27a', n: 3 }); }
  function isit(y, q) { const v = q.v, h = yerY(q.x, q.z); ef('isima', nk(q.x, h + .7, q.z), { renk: '#ffd98a', boy: 1.8, sure: .8 }); ef('patla', nk(q.x, h + .7, q.z), { tur: 'isik', renk: '#e0b0ff', n: 7 }); dalga(q.x, q.z, 1.3, '#ffd98a', .08); ses('buyu', { x: q.x, guc: .5 }); if (!v) return; if (v.yumusat) v.yumusat(y); else { v.gevsek = true; if (v.canMax > 0) v.can = max(min(v.can, v.canMax * .34), v.can - v.canMax * .34); } }
  function gorevBul(y, F) {
    for (let i = GOREV.length - 1; i >= 0; i--) { const q = GOREV[i]; if (q.oldu || q.bitti && q.bitti()) { GOREV.splice(i, 1); continue; } if (hyp(q.x - F.x, q.z - F.z) < 6) return q; }
    const D = IS[diyar()]; if (!D || D.dost !== y.ad || !D.nesne || !savas()) return null; const L = SAVAS.yakin(F.x, F.z, 5.5, 'nesne');
    for (let i = 0; i < L.length; i++) { const v = L[i]; if (v._yoldasIs || !(v.can > 0) || v.dokunulmaz || !D.nesne.test(v.tur || '') && !D.nesne.test(v.ad || '')) continue; v._yoldasIs = true; return { x: v.x, z: v.z, r: v.r || .6, v, tanim: D.gorev }; } return null;
  }
  function gorevAdim(y, F, dt, uz) {
    const q = y.gv; if (!q || uz > 8.5 || !y.gvB && (y.t > 4 || q.v && !(q.v.can > 0))) { if (q && q.v && !y.gvB) q.v._yoldasIs = false; y.gv = null; gec(y, 'izle'); return; } const G = q.tanim || q, m = (q.r || .6) + y.r + (G.m || .8);
    if (!y.gvB) { const a = Math.atan2(y.x - q.x, y.z - q.z); y.hx = q.x + sin(a) * m; y.hz = q.z + cos(a) * m; if (hyp(y.hx - y.x, y.hz - y.z) > .35 && y.sikis < 1) { dolas(y, F); yuru(y, y.hx, y.hz, y.T.hiz * 1.1, dt); return; } y.gvB = 1; y.t = 0; y.tikT = 0; y.gvO = false; y.kosT = false; NV.set(q.x, yerY(q.x, q.z), q.z); anim(y, G.anim || 'goster', { hedef: NV }); }
    yuru(y, y.x, y.z, 0, dt); y.yonH = Math.atan2(q.x - y.x, q.z - y.z); if (G.kare) G.kare(y, q, y.t); if (!y.gvO && y.t >= (G.an || .5)) { y.gvO = q.oldu = true; y.n.gorev = (y.n.gorev | 0) + 1; if (G.et) G.et(y, q); if (q.yap) q.yap(y); } if (y.t >= (G.sure || 1.3)) { y.gv = null; gec(y, 'izle'); }
  }
  /* Kartal gizli yerin tepesinde geniş halkalar çizer, altına altın ışık düşer */
  function donerGoster(y, F, q, dt, u) {
    const a = y.t * 2.5 + (y.n.goster & 1) * PI, R = 1.35, x = q.x + sin(a) * R, z = q.z + cos(a) * R; yuru(y, x, z, y.T.hiz * 1.25, dt); if (hyp(y.x - q.x, y.z - q.z) < 2.4) { y.yonH = a + PI / 2; y.titre = .16; if (y.tik(.9)) { const h = yerY(q.x, q.z); ef('isikSut', nk(q.x, h, q.z), '#ffd24a', { sure: 1 }); ef('kivilcim', nk(q.x, h + .6, q.z), { n: 6 }); if (!y.i) { y.i = 1; ses(y.T.ses, { x: y.x }); if (window.ISARET && ISARET.goster) ISARET.goster({ tur: 'halka', x: q.x, z: q.z, r: (q.r || .6) + .35, anlam: 'deger', sure: 3 }); } } }
    if (u < 1.9 && y.t > 1) { ilgiBit(y, q); sevin(y, 1.1); }
  }

  /* ---------- Pırıl'ın yol ışığı: alan bitince altın kıvılcım sıradaki yere doğru koşar, yer parlar ---------- */
  const YI = { a: 0, x: 0, z: 0, yol: 0, t: 0 }, IZY = { boy: .3, renk: '#ffe58a', sure: .9 };
  function yolIsik(y) { const d = diyar(); if (d !== 'orman' && d !== 'tepe') return; YI.a = 1; YI.x = y.x; YI.z = y.z; YI.yol = 0; YI.t = -.8; }
  function yolAdim(dt) {
    if (!YI.a || (YI.t += dt) < 0) return; const h = YOLDAS.yolHedef || window.BOLUM && BOLUM.hedef && BOLUM.hedef(); if (!h || YI.yol > 15) { YI.a = 0; return; } const p = window.DUNYA && DUNYA.yol && DUNYA.yol(YI.x, YI.z, h.x, h.z) || h, dx = p.x - YI.x, dz = p.z - YI.z, u = hyp(dx, dz), m = 5.6 * dt; if (u < .3 || hyp(h.x - YI.x, h.z - YI.z) < 1.5) { YI.a = 0; return; }
    const o = YI.yol; YI.x += dx / u * min(m, u); YI.z += dz / u * min(m, u); YI.yol += m; const y0 = yerY(YI.x, YI.z); if (window.EFEKT) EFEKT.iz('yoldasYol', nk(YI.x, y0 + .5 + .15 * sin(YI.yol * 2), YI.z), IZY); if ((o / 1.1 | 0) !== (YI.yol / 1.1 | 0)) { ef('isima', nk(YI.x, y0 + .15, YI.z), { renk: '#ffe08a', boy: 1.15, sure: 2.8, guc: 1.2 }); ef('kivilcim', nk(YI.x, y0 + .45, YI.z), { renk: RENK[(YI.yol | 0) % 6], n: 5, boy: .5 }); ef('halka', nk(YI.x, y0 + .08, YI.z), { renk: '#ffe9a8', boy: .55, yatik: 1, kalin: .08, sure: .9 }); }
  }

  /* ---------- Bilbo'nun dev patisi: yerde solan altın iz ---------- */
  const PT = { g: null, t: 9 };
  function patiKur() {
    if (PT.g) return; const P = [], R = [], daire = (x, z, rx, rz, h, c) => { for (let i = 0; i < 20; i++) { const a = i / 20 * 2 * PI, b = (i + 1) / 20 * 2 * PI; P.push(x, h, z, x + sin(a) * rx, h, z + cos(a) * rz, x + sin(b) * rx, h, z + cos(b) * rz); for (let k = 0; k < 3; k++) R.push(c.r, c.g, c.b); } }, C1 = new THREE.Color('#8a4a2a'), C2 = new THREE.Color('#ffe6ae'), L = [[0, -.28, .52, .42], [-.62, .22, .2, .27], [-.24, .56, .21, .29], [.24, .56, .21, .29], [.62, .22, .2, .27]];
    L.forEach(q => daire(q[0], q[1], q[2] + .055, q[3] + .055, 0, C1)); L.forEach(q => daire(q[0], q[1], q[2], q[3], .012, C2)); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(R, 3));
    PT.g = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false })); PT.g.renderOrder = 2; PT.g.visible = false; SAHNE.ekle(PT.g);
  }
  function patiKoy(x, z, r) { patiKur(); PT.t = 0; PT.r = r; PT.g.position.set(x, yerY(x, z) + .07, z); PT.g.rotation.y = Y ? Y.yon : 0; PT.g.visible = true; SAHNE.ekle(PT.g); patiAdim(0); }
  function patiAdim(dt) { if (!PT.g || PT.t > 2.6) return; PT.t += dt; const b = min(1, PT.t / .16), s = PT.r * (b < 1 ? 1.5 - .5 * b : 1); PT.g.scale.set(s, 1, s); PT.g.material.opacity = min(1, b * 1.2) * .66 * (1 - MV.yum(1.7, 2.6, PT.t)); if (PT.t > 2.6) PT.g.visible = false; }

  /* ---------- Hala'nın sıcak çorbası ---------- */
  function corbaKoy(x, z) {
    let s = SISE.find(q => q.corba); if (!s) { const g = new THREE.Group(), i = new THREE.Group(); g.add(i); i.add(parca(torna([[.001, 0], [.17, 0], [.18, .05], [.30, .16], [.36, .30], [.37, .34], [.32, .34], [.30, .27], [.001, .27]], 24), '#e8604a', .7), parca(torna([[.001, .29], [.30, .29], [.305, .275]], 24), '#ffc04a', .5), parca(torna([[.352, .24], [.372, .25], [.38, .30], [.366, .305]], 24), '#fff0d0', .5)); [[.10, .08, '#ff7a3a'], [-.12, .03, '#7fc85a'], [.0, -.13, '#ff7a3a']].forEach(q => { const o = parca(new THREE.SphereGeometry(.055, 10, 8), q[2], .3); o.position.set(q[0], .30, q[1]); i.add(o); }); s = { g, i, a: 0, t: 0, x: 0, z: 0, corba: true }; SISE.push(s); }
    s.a = 1; s.t = 0; s.x = x; s.z = z; s.g.position.set(x, yerY(x, z), z); s.g.visible = true; SAHNE.ekle(s.g);
  }

  /* ---------- Bulut Kaleleri: Kartal Feza'yı kenardan alır ---------- */
  function kenarBak(y, F, dt, uz) {
    y.tutT = (y.tutT || 0) - dt; if (y.tutT > 0 || !/izle|git|vur|goster/.test(y.durum) || F.durum !== 'serbest' && F.durum !== 'saskin' || y.savasma || !F.tasi || window.DEV && DEV.simdi) { y.basT = 0; return; }
    const gx = GIRDI.yurume && GIRDI.yurume.guc > .5 ? GIRDI.yurume.x : 0, gz = gx || GIRDI.yurume && GIRDI.yurume.guc > .5 ? GIRDI.yurume.z : 0, ex = y.fvx - (F.vx || 0), ez = y.fvz - (F.vz || 0), sv = hyp(ex, ez) > 1.6, a = sv ? Math.atan2(ex, ez) : gx || gz ? Math.atan2(gx, gz) : null; if (a === null) { y.basT = 0; return; }
    const kenar = m => !bos(F.x + sin(a) * m, F.z + cos(a) * m, .1); if (!(kenar(.75) && kenar(1.6) && kenar(2.4))) { y.basT = 0; return; } y.basT = (y.basT || 0) + dt; if (!sv && y.basT < .9) return;
    let tx = F.x - sin(a) * 2.6, tz = F.z - cos(a) * 2.6; if (!bos(tx, tz, .5)) { const p = window.DUNYA && DUNYA.yakinBos && DUNYA.yakinBos(tx, tz, .5); if (!p) return; tx = p.x; tz = p.z; } y.tx = tx; y.tz = tz; y.tutT = 16; y.x0 = y.x; y.z0 = y.z; gec(y, 'tut'); anim(y, 'kaldir'); ses(y.T.ses, { x: y.x }); y.n.tut = (y.n.tut | 0) + 1;
  }
  function tutAdim(y, F) {
    const t = y.t, k = MV.yum(0, .28, t); y.x = kar(y.x0, F.x, k); y.z = kar(y.z0, F.z, k); y.yonH = Math.atan2(y.tx - y.x0, y.tz - y.z0); y.vx = y.vz = 0; y.zip = (F.y || 0) - yerY(y.x, y.z) + .25;
    if (!y.i && t >= .26) { y.i = 1; F.tasi({ x: y.tx, z: y.tz, yay: 1.25, sn: .95, anim: 'sevin1' }); ef('halka', nk(F.x, yerY(F.x, F.z) + .1, F.z), { renk: '#ffd6e8', boy: 1.4, yatik: 1 }); } if (y.i && y.tik(.08)) ef('kivilcim', nk(F.x, F.y + 1.7, F.z), { renk: '#fff0c0', n: 2 }); if (t > 1.25) { anim(y, 'suzul'); gec(y, 'izle'); }
  }

  /* ---------- Kaf Dağı: hoppa! ---------- */
  function hoppaBak(y, F, dt) {
    for (let i = 0; i < HOP.length; i++) { const q = HOP[i], u = hyp(q.x - F.x, q.z - F.z); if (u > 9) continue; if (y.ad === 'baba' && u < 5 && y.durum === 'izle' && !y.hedef && u > q.r && (!q.kosul || q.kosul()) && (y.hopT = (y.hopT || 0) - dt) <= 0) { y.hopT = 6; YOLDAS.emir('git', { x: q.x + .9, z: q.z - .5, yon: .3, sure: 6, varinca: b => anim(b, 'goster', { hedef: F }) }); }
      if (u > q.r || F.durum !== 'serbest' || !F.tasi || (q.bek || 0) > ZAMAN.t || q.kosul && !q.kosul()) continue; q.bek = ZAMAN.t + 3; y.hp = q; y.x0 = y.x; y.z0 = y.z; y.hopF = Math.atan2(q.hx - F.x, q.hz - F.z); if (y.ad !== 'baba') { at(y, F, q); return; } gec(y, 'hoppa'); F.kilitle(true); return; }
  }
  function at(y, F, q) { const u = hyp(q.hx - F.x, q.hz - F.z); F.tasi({ x: q.hx, z: q.hz, yay: q.yay || 1.4 + u * .09, sn: kis(.55 + u * .035, .8, 1.5), anim: 'yuvarlan', bitince: () => { dalga(q.hx, q.hz, 1.8, '#fff0c0'); if (q.varinca) q.varinca(); } }); cevre(F.x, F.z, .7, 7, (x, z, i) => ef('kivilcim', nk(x, F.y + .6, z), { renk: YEDI[i], n: 3 })); ses('zipla', {}); y.n.hoppa = (y.n.hoppa | 0) + 1; OLAY.emit('yoldasHoppa', { x: q.hx, z: q.hz }); }
  function hoppaAdim(y, F, dt) {
    const t = y.t, q = y.hp; y.vx = y.vz = 0; y.yonH = y.hopF; if (F.durum === 'dusuk') { F.kilitle(false); gec(y, 'izle'); return; }
    if (t < 1.05) { const k = MV.yum(0, .3, t), bx = F.x - sin(y.hopF) * .32, bz = F.z - cos(y.hopF) * .32; y.x = kar(y.x0, bx, k); y.z = kar(y.z0, bz, k); if (!y.i && t > .25) { y.i = 1; y.kosT = false; anim(y, 'sevin'); ses(y.T.ses, { x: y.x }); } // omzuna alır, bir kez yaylanır
      const h = 1.9 * MV.yum(.25, .55, t) - .42 * sin(PI * kis((t - .62) / .36, 0, 1)); y.zip = -.12 * sin(PI * kis((t - .62) / .36, 0, 1)); F.y = yerY(F.x, F.z) + h; F.yon = y.hopF; if (F.k && F.k.grup) { F.k.grup.position.y = F.y; F.k.grup.rotation.y = F.yon; } }
    else if (y.i === 1) { y.i = 2; F.kilitle(false); at(y, F, q); y.zip = 0; dalga(y.x, y.z, 1.5, '#ffd24a'); }
    if (t > 1.45) { const a = y.hopF + 2.2; let x = q.hx + sin(a) * 1.6, z = q.hz + cos(a) * 1.6; if (window.DUNYA && DUNYA.yakinBos && !bos(x, z, y.r)) { const p = DUNYA.yakinBos(x, z, y.r); if (p) { x = p.x; z = p.z; } } y.j = y.j || {}; const j = y.j, u = hyp(x - y.x, z - y.z); j.x0 = y.x; j.z0 = y.z; j.y0 = y.y; j.x1 = x; j.z1 = z; j.y1 = yerY(x, z); j.s = kis(.5 + u * .035, .7, 1.4); j.h = 1.4 + u * .08; gec(y, 'sicra'); y.yonH = y.hopF; anim(y, 'kos'); y.kosT = true; }
  }

  /* ---------- Ejderha Vadisi: mama ve peşine takılan yavru ---------- */
  const YV = { g: null, kk: null, a: 0, x: 0, z: 0, yon: 0, t: 0, f: 0, h: 0, bek: 5, hap: 5, sev: 0 };
  function yavruKur() {
    if (YV.g || !window.KUKLA || !window.SEKIL) return; const S = SEKIL, T = '#7fdcc6', A = '#fff0c4', K = '#4fae9e', M = ['#ff9a8a', '#ffd0a0'];
    YV.kk = KUKLA.kur({ kontur: 3, parcalar: [
      { ad: 'govde', mil: [0, .16, 0], g: [{ tur: 'parlak', g: S.hamur([{ top: [0, .32, 0], r: [.25, .25, .24], renk: T, kemik: 'govde' }, { top: [0, .80, .06], r: [.36, .32, .32], renk: T, kemik: 'bas' }, { top: [0, .70, .29], r: [.22, .15, .17], renk: A, kemik: 'bas', k: .14 }, { kap: [[0, .22, -.18], [0, .16, -.52]], r0: .14, r1: .05, renk: T, kemik: 'kuy' }, { boya: [0, .30, .2], r: [.17, .22, .15], renk: A, sert: .8 }, { top: [.13, .08, .08], r: [.10, .08, .13], cift: true, tekKemik: true, renk: K, kemik: 'govde' }], { k: .12, n: 19, gecis: .3 }) }] },
      { ad: 'bas', ust: 'govde', mil: [0, .55, .02], g: [{ g: S.koni(.06, .20, { egri: -.5, kes: 7, seg: 4 }), konum: [.16, 1.05, -.02], donme: [-.3, 0, -.35], cift: true, renk: ['#ffcf7a', '#fff6d8'] }, { g: S.yaprak(.2, .3, .5, { kalin: .2, seg: 4 }), konum: [.31, .86, -.04], donme: [-.4, .3, -1.2], cift: true, renk: M, tur: 'yaprak' }] },
      { ad: 'kuy', ust: 'govde', mil: [0, .22, -.18], yay: { uc: [0, -.05, -.35], sert: 50, sonum: 5, sallan: .2, hiz: 5 }, g: { g: S.yaprak(.18, .24, .3, { kalin: .5, seg: 4 }), konum: [0, .17, -.5], donme: [-1.2, 0, 0], renk: M, tur: 'yaprak' } },
      { ad: 'kanat', cift: true, ust: 'govde', mil: [.14, .46, -.16], g: { g: S.yaprak(.26, .44, .5, { kalin: .16, seg: 4 }), donme: [-.3, .4, -.9], konum: [.14, .46, -.16], renk: M, tur: 'yaprak' } }],
      yuz: { ust: 'bas', goz: [[.15, .87, .31], .125], ag: [0, .68, .465], agEn: .11, iris: '#7a4fd0', ten: T, kas: false, yanak: [[.26, .73, .28], .09], yanakRenk: '#ff9ab0', gulus: .9 } });
    YV.g = new THREE.Group(); YV.g.add(YV.kk.grup); YV.g.scale.setScalar(.78); YV.g.visible = false; SAHNE.ekle(YV.g);
  }
  function vadiAdim(y, F, dt, uz) {
    /* top geri: yalnız yaramazın topu (Alaz'ınki Feza'nın işi); hasarı yine bitirmez */
    y.geriT = (y.geriT || 0) - dt; if (y.geriT <= 0 && /izle|git|vur/.test(y.durum) && !(window.DEV && DEV.simdi) && !y.savasma && savas() && SAVAS.geriVur) { const M = SAVAS.mermiler; for (let i = 0; i < M.length; i++) { const m = M[i]; if (m.bitti || m.takim !== 'dusman' || !m.geriVurulur || hyp(m.x - y.x, m.z - y.z) > 2.1 || (m.kaynak && devi(m.kaynak))) continue; y.geriT = 7; gec(y, 'vur'); y.i = 9; y.yonH = Math.atan2(m.x - y.x, m.z - y.z); anim(y, 'saldir'); const k = m.kaynak; SAVAS.geriVur(m, { guc: 0, bicim: { yon: y.yonH } }); m.guc = max(0, min(fezaGuc() * .4, k && k.can > 0 ? k.can - .15 * k.canMax : 0)); m.yoldas = true; m.kaynak = y; m.agir = false; y.n.geri = (y.n.geri | 0) + 1; ef('halka', nk(m.x, m.y, m.z), { renk: '#ffe27a', boy: 1 }); break; } }
    const v = YV; if (!v.a) { if (y.durum === 'izle' && !y.hedef && !y.savasma && uz < 4.5 && (v.bek -= dt) <= 0) { yavruKur(); if (!v.g) { v.bek = 1e9; return; } const a = Math.atan2(y.x - F.x, y.z - F.z), sg = cos(a) < 0 ? (sin(a) < 0 ? -1 : 1) : 0, b = sg ? sg * 1.45 : a, x = y.x + sin(b) * 1.05, z = y.z + cos(b) * 1.05; v.mx = x; v.mz = z; v.kap = 0; gec(y, 'limon'); y.i = 1; y.limT = max(y.limT, 6); y.kosT = false; anim(y, 'yetenek'); v.a = 1; v.t = 0; let bx = x + 4, bz = z - 2.5; const p = window.DUNYA && DUNYA.yakinBos && DUNYA.yakinBos(bx, bz, .3); if (p) { bx = p.x; bz = p.z; } v.x = bx; v.z = bz; v.g.visible = false; } return; }
    v.t += dt; let tx = v.x, tz = v.z, hz = 0; const k = v.kk;
    if (v.a === 1) { if (!v.kap && v.t > 1.1) { v.kap = 1; mamaKoy(v.mx, v.mz); dalga(v.mx, v.mz, 1, '#ffd24a'); v.g.visible = true; SAHNE.ekle(v.g); ef('toz', nk(v.x, yerY(v.x, v.z) + .3, v.z), { renk: '#eafff6', boy: .5, n: 6 }); ses('zipla', { x: v.x, hiz: 1.5 }); } if (v.kap) { tx = v.mx + .1; tz = v.mz - .55; hz = 4.6; if (hyp(tx - v.x, tz - v.z) < .2) { v.a = 2; v.t = 0; } else if (v.t > 5) { v.a = 2; v.t = 0; } } }
    else if (v.a === 2) { v.yonH = Math.atan2(v.mx - v.x, v.mz - v.z); if (v.t % .4 < dt) { ef('kivilcim', nk(v.mx, yerY(v.mx, v.mz) + .4, v.mz), { renk: '#ffd98a', n: 3 }); ses('adim', { x: v.x, guc: .3, hiz: 1.6 }); } if (v.t > 1.9) { v.a = 3; v.sev = 1.4; if (MM.g) MM.g.visible = false; ef('kalp', nk(v.x, yerY(v.x, v.z) + 1, v.z), { n: 4 }); ses('gulme', { x: v.x, hiz: 1.6, guc: .4 }); } }
    else { const a = y.yon + PI - .6; tx = y.x + sin(a) * 1.05; tz = y.z + cos(a) * 1.05; if (yasak(F, tx, tz, .1)) { tx = y.x + (y.x - F.x) * .5; tz = y.z + (y.z - F.z) * .5; } const u = hyp(tx - v.x, tz - v.z); hz = u > .55 || v.h > .4 && u > .2 ? min(7.5, 1.5 + u * 2.4) : 0; if (u > 7) { v.x = tx; v.z = tz; ef('toz', nk(tx, yerY(tx, tz) + .3, tz), { renk: '#eafff6', boy: .5, n: 6 }); }
      /* minik hapşu: en yakın yaramaz bir an şaşırır (hiç acıtmaz) */
      if ((v.hap -= dt) <= 0) { const d = y.hedef; if (canli(d) && !devi(d) && hyp(d.x - v.x, d.z - v.z) < 4) { v.hap = 7; v.hs = .4; v.yonH = Math.atan2(d.x - v.x, d.z - v.z); ef('patla', nk(v.x + sin(v.yonH) * .5, yerY(v.x, v.z) + .6, v.z + cos(v.yonH) * .5), { tur: 'isik', renk: '#ffd98a', n: 6, boy: .5 }); ef('kivilcim', nk(d.x, yerY(d.x, d.z) + .7, d.z), { renk: '#ffd98a', n: 6 }); if (d.sersemlet) d.sersemlet(.9); ses('hapsu', { x: v.x, hiz: 1.4 }); } else v.hap = 1; } if (y.durum === 'sevin') v.sev = max(v.sev, .3); }
    const dx = tx - v.x, dz = tz - v.z, u = hyp(dx, dz); v.h += (hz - v.h) * (1 - exp(-10 * dt)); if (hz && u > .01) { const m = min(u, v.h * dt); v.x += dx / u * m; v.z += dz / u * m; if (window.DUNYA && DUNYA.it) DUNYA.it(v, .25); v.yonH = Math.atan2(dx, dz); } else if (v.a === 3 && !v.hs) v.yonH = Math.atan2(F.x - v.x, F.z - v.z);
    v.hs = max(0, (v.hs || 0) - dt); v.sev -= dt; v.yon += acf((v.yonH || 0) - v.yon) * (1 - exp(-10 * dt)); v.f += dt * (3 + v.h * 3.2); const kos = min(1, v.h / 2), hop = v.sev > 0 ? abs(sin(v.f * 2.6)) * .45 : abs(sin(v.f)) * .22 * kos; v.g.position.set(v.x, yerY(v.x, v.z) + hop, v.z); v.g.rotation.y = v.yon;
    const p = k.p, kn = v.sev > 0 || kos > .3 ? .8 * sin(v.f * 3) : .12 * sin(v.f); p.kanatL.rotation.z = kn; p.kanatR.rotation.z = -kn; p.bas.rotation.x = v.a === 2 ? .45 + .25 * sin(v.t * 15) : v.hs > 0 ? .3 : -.12; p.bas.rotation.z = kos < .2 && v.a === 3 ? .14 * sin(v.f * .5) : 0; if (k.yuz.hal) k.yuz.hal(v.sev > 0 || v.a === 2 ? 'sevinc' : v.hs > 0 ? 'saskin' : 'mutlu'); if (window.EFEKT && EFEKT.golge) EFEKT.golge('yoldasYavru', v.g.visible ? v.x : null, v.z, .3);
  }
  const MM = { g: null };
  function mamaKoy(x, z) { if (!MM.g) { MM.g = new THREE.Group(); MM.g.add(parca(torna([[.001, 0], [.26, 0], [.33, .06], [.33, .17], [.27, .19], [.25, .13], [.001, .13]], 22), '#5a9ad8', .7)); [[0, 0, .1], [.12, .05, .08], [-.11, .06, .085], [.02, -.13, .08], [.04, .13, .075]].forEach(q => { const o = parca(new THREE.SphereGeometry(q[2], 10, 8), '#ffb35a', .3); o.position.set(q[0], .17, q[1]); MM.g.add(o); }); } MM.g.position.set(x, yerY(x, z), z); MM.g.visible = true; SAHNE.ekle(MM.g); }
  function diyarBosalt() { if (YV.g) YV.g.visible = false; YV.a = 0; YV.bek = 5; YV.hap = 5; YV.h = 0; if (MM.g) MM.g.visible = false; if (PT.g) PT.g.visible = false; PT.t = 9; if (window.EFEKT && EFEKT.golge) EFEKT.golge('yoldasYavru', null); }
  function diyarAdim(y, F, dt, uz) { const D = IS[diyar()]; if (D && D.dost === y.ad && D.adim) D.adim(y, F, dt, uz); if (HOP.length && !/hoppa|sicra|ozel|dev/.test(y.durum)) hoppaBak(y, F, dt); }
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
    if (savas()) { const L = SAVAS.yakin(F.x, F.z, 8, 'nesne'); for (let i = 0; i < L.length; i++) { const v = L[i]; if (v._yoldas || !(v.can > 0) || !(v.gizli || /gizli|catlak/i.test(v.tur || ''))) continue; v._yoldas = true; ILGI.push({ x: v.x, z: v.z, r: v.r || .8, son: 0, gomulu: y.ad === 'bilbo' && v.tur === 'sandik' && diyar() === 'batik', bitti: () => !(v.can > 0) || v.acik === true }); } }
    return en;
  }

  /* ---------- her adım ---------- */
  function guncelle(dt) {
    yolAdim(dt); patiAdim(dt); zipAdim(dt);
    const y = Y, F = feza(); if (!y || !(dt > 0)) return; y.t += dt; y.itilT -= dt; y.zayif -= dt; y.vurT -= dt; y.sevT -= dt; y.zip = y.durum === 'sicra' ? y.zip : MV.yak(y.zip, 0, 14, dt);
    if (!F) { ciz(y, dt); return; }
    /* Feza'nın gidişi (yumuşak) */
    if (y.fx === undefined) { y.fx = F.x; y.fz = F.z; y.fvx = y.fvz = 0; y.fYon = F.yon || 0; } const e = 1 - exp(-8 * dt); let vx = (F.x - y.fx) / dt, vz = (F.z - y.fz) / dt; if (hyp(F.x - y.fx, F.z - y.fz) > 1.5) { vx = vz = 0; if (!/sahne|dev|hoppa|tut/.test(y.durum) && hyp(F.x - y.x, F.z - y.z) > 4) { yerSec(y, F, y.T.uzak); yerlestir(y, F.x + sin(y.aci) * y.T.uzak, F.z + cos(y.aci) * y.T.uzak, F.yon); gec(y, 'izle'); } } // Feza ışınlandı (bölüm başı, kalkış): sessizce yanına
    y.fvx += (vx - y.fvx) * e; y.fvz += (vz - y.fvz) * e; y.fx = F.x; y.fz = F.z;
    const fh = hyp(y.fvx, y.fvz); y.fYon += acf((fh > .6 ? Math.atan2(y.fvx, y.fvz) : F.yon || 0) - y.fYon) * (1 - exp(-5 * dt)); y.durgun = fh < .4 ? y.durgun + dt : 0;
    const d = y.durum, uz = hyp(F.x - y.x, F.z - y.z);
    if ((y.hedT -= dt) <= 0) { y.hedT = .3; if (savas() && SAVAS.varliklar && SAVAS.varliklar.indexOf(y) < 0) SAVAS.ekle(y); y.hedef = hedefBul(y, F); } if (y.hedef && !canli(y.hedef)) y.hedef = null; if (y.hedef) y.ozelT -= dt * (F.can > 0 && F.can <= F.canMax * .34 ? 2 : 1); else { y.ozelT = max(min(y.ozelT, .8), y.ozelT - dt * .7); y.kaziT -= dt; }
    if (uz > 9 && !/sicra|sahne|hoppa|tut/.test(d) && !y.gizli) { yerSec(y, F, y.T.uzak); sicra(y, F.x + sin(y.aci) * y.T.uzak, F.z + cos(y.aci) * y.T.uzak); }
    else if (y.sikis > 1.4 && d !== 'sahne') { y.n.takil++; yerSec(y, F, y.T.uzak); sicra(y, F.x + sin(y.aci) * y.T.uzak, F.z + cos(y.aci) * y.T.uzak); }
    const f = DURUM[y.durum]; if (f) f(y, F, dt, uz, fh); if (/izle|git|vur|sevin|limon|ozel/.test(y.durum) && !(y.durum === 'ozel' && oz(y).serbest)) cekil(y, F, dt); if (!y.gizli) diyarAdim(y, F, dt, uz); ciz(y, dt); kapakAdim(y, dt); siseAdim(dt);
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
        if (y.ozelT <= 0 && uz < (6) && !y.savasma && (oz(y).uygun(y) || y.ozelT < -4 && oz(y).yedek && oz(y).yedek())) return ozelBasla(y, F); if (y.vurT <= 0 && uz < 7) { gec(y, 'git'); return; }
      }
      if (T.limon && !y.savasma && F.can > 0 && F.can < F.canMax && (y.limT -= dt) <= 0 && uz < 4.5) { y.limT = T.limon.ara; gec(y, 'limon'); y.kosT = false; anim(y, 'yetenek'); return; }
      if (!y.savasma && (y.isT = (y.isT || 0) - dt) <= 0) { y.isT = .4; const q = gorevBul(y, F); if (q) { y.gv = q; y.gvB = 0; gec(y, 'gorev'); return; } }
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
      const O = oz(y), d = y.hedef; if (y.i === 0) { const q = d || F; if (q) y.yonH = Math.atan2(q.x - y.x, q.z - y.z); } y.vx = MV.yak(y.vx, 0, 10, dt); y.vz = MV.yak(y.vz, 0, 10, dt); ilerlet(y, dt, 0);
      if (O.kare) O.kare(y, y.t, dt); while (y.i < O.anlar.length && y.t >= O.anlar[y.i]) { O.et(y, y.i++); if (y.i === 1) OLAY.emit('yoldasOzel', { ad: y.ad, evre: 'etki' }); }
      if (y.t >= O.sure) { y.vurT = 1; OLAY.emit('yoldasOzel', { ad: y.ad, evre: 'bitti' }); gec(y, 'izle'); }
    },
    limon(y, F, dt) { const M = y.T.limon; yuru(y, y.x, y.z, 0, dt); if (y.t < .8) y.yonH = Math.atan2(F.x - y.x, F.z - y.z); if (y.t < 1.1 && y.tik(.07)) { y.elden(P1); ef('kivilcim', P1, { renk: '#ffe76a', n: 2 }); } if (!y.i && y.t >= M.an) { y.i = 1; y.n.limon = (y.n.limon | 0) + 1; const x = y.x + sin(y.yon) * .9, z = y.z + cos(y.yon) * .9; diyar() === 'buz' ? corbaKoy(x, z) : siseKoy(x, z); dalga(x, z, 1.1, diyar() === 'buz' ? '#ffb45e' : '#ffe76a'); ses('su', { x }); } if (y.t >= M.sure) gec(y, 'izle'); },
    /* dev açılsın: sıçrar, gösterişli işini yapar, tam o an yap() çağrılır */
    dev(y, F, dt) { const O = oz(y); yuru(y, y.x, y.z, 0, dt); y.yonH = Math.atan2(y.dv.x - y.x, y.dv.z - y.z); if (!y.i) { y.i = 1; y.kosT = false; anim(y, y.T.ucar ? 'ruzgar' : y.ad === 'bilbo' ? 'havla' : 'yetenek'); } const an = y.ad === 'bilbo' ? .46 : O.anlar[0]; if (y.i === 1 && y.t >= an) { y.i = 2; dalga(y.x, y.z, 2.6, y.T.renk, .13); ef('isima', nk(y.x, y.y + 1, y.z), { renk: y.T.renk, boy: 2, sure: .5 }); ses(y.T.ses, { x: y.x }); if (y.dv.yap) y.dv.yap(y); } if (y.t > O.sure + .3) gec(y, 'izle'); },
    kazi(y, F, dt) { // koklayarak dolaş, kaz, çıkar, göster
      const Z = y.T.kazi; if (y.hedef || hyp(F.x - y.x, F.z - y.z) > 6.5) { gec(y, 'izle'); return; }
      if (y.t < Z.gez) { if (!y.i) { y.i = 1; y.kaA = y.yon; anim(y, 'kokla'); } y.kaA += 1.9 * sin(y.t * 5) * dt; y.hx = y.x + sin(y.kaA); y.hz = y.z + cos(y.kaA); if (!bos(y.hx, y.hz, y.r)) y.kaA += 4 * dt; yuru(y, y.hx, y.hz, 1.2, dt); return; }
      yuru(y, y.x, y.z, 0, dt); const x = y.x + sin(y.yon) * .75, z = y.z + cos(y.yon) * .75; if (y.i === 1) { y.i = 2; anim(y, 'yetenek'); } if (y.t < Z.gez + .75 && y.tik(.13)) { ef('toz', nk(x, y.y + .1, z), { renk: '#a8794c', n: 4, yon: [-sin(y.yon), .8] }); ses('adim', { x, guc: .5 }); }
      if (y.i === 2 && y.t >= Z.gez + .85) { y.i = 3; ef('patla', nk(x, y.y + .3, z), { tur: 'toz', renk: '#c08a52' }); ef('kivilcim', nk(x, y.y + .7, z), {}); if (window.GANIMET && GANIMET.sac) GANIMET.sac({ x, z, kaynak: 'comlek', bolum: window.BOLUM && BOLUM.simdi && BOLUM.simdi.ad }); ses('para', { x }); }
      if (y.t >= Z.sure) { anim(y, 'bekle'); gec(y, 'izle'); sevin(y, 1.2); }
    },
    goster(y, F, dt, uz) { // koş, yanında dur, bak ve seslen; Feza gelince sevin
      const q = y.ilgi; if (!q || (q.bitti && q.bitti()) || y.hedef || uz > 8.6 || y.t > 9) { ilgiBit(y, q); return; } const dx = F.x - q.x, dz = F.z - q.z, u = hyp(dx, dz) || 1, m = (q.r || .6) + y.r + .45, yn = (y.n.goster & 1) ? .7 : -.7, a = Math.atan2(dx, dz) + yn; y.hx = q.x + sin(a) * m; y.hz = q.z + cos(a) * m; if (y.T.ucar) { donerGoster(y, F, q, dt, u); return; }
      const h = hyp(y.hx - y.x, y.hz - y.z); if (h > .4 && !y.i) yuru(y, y.hx, y.hz, y.T.hiz, dt); else {
        yuru(y, y.x, y.z, 0, dt); if (!y.i) { y.i = 1; y.gT = 0; } y.gT -= dt; const bana = (y.t % 2.4) > 1.4; y.yonH = Math.atan2((bana ? F.x : q.x) - y.x, (bana ? F.z : q.z) - y.z);
        if (y.gT <= 0) { y.gT = 2.4; NV.set(q.x, yerY(q.x, q.z), q.z); anim(y, y.ad === 'bilbo' && bana ? 'havla' : 'goster', { hedef: NV }); y.kosT = false; ef('kivilcim', nk(q.x, NV.y + .7, q.z), {}); ses(y.T.ses, { x: y.x }); if (window.ISARET && ISARET.goster) ISARET.goster({ tur: 'halka', x: q.x, z: q.z, r: (q.r || .6) + .35, anlam: 'deger', sure: 2.2 }); }
        if (q.gomulu && y.ad === 'bilbo') { if (y.kz == null) { y.kz = 0; anim(y, 'kokla'); } y.kz += dt; y.gT = 9; if (y.tik(.13)) ef('toz', nk(q.x, yerY(q.x, q.z) + .1, q.z), { renk: '#e0c08a', n: 5 }); if (y.kz > 1.5) { y.kz = null; ef('patla', nk(q.x, yerY(q.x, q.z) + .3, q.z), { tur: 'toz', renk: '#e0c08a' }); const i = ILGI.indexOf(q); if (i >= 0) ILGI.splice(i, 1); if (q.ac) q.ac(); ilgiBit(y, q); sevin(y, 1.4); return; } }
        if (hyp(dx, dz) < 1.9 && y.t > 1 && !q.gomulu) { ilgiBit(y, q); sevin(y, 1.1); }
      }
    },
    gorev: gorevAdim, hoppa: hoppaAdim, tut: tutAdim,
    yardim(y, F, dt) { // Feza düştü: yanına koş, başında dur, ışıkla kaldır
      const a = Math.atan2(y.x - F.x, y.z - F.z), m = .95 + y.r; y.hx = F.x + sin(a) * m; y.hz = F.z + cos(a) * m; const u = hyp(y.x - F.x, y.z - F.z); if (u > m + .15) yuru(y, y.hx, y.hz, y.T.hiz * 1.3, dt); else { yuru(y, y.x, y.z, 0, dt); if (!y.i) { y.i = 1; anim(y, y.T.ucar ? 'ruzgar' : 'goster', { hedef: F }); y.kosT = false; } } y.yonH = a + PI;
      if (y.i && y.tik(.45)) ef('kalp', nk(F.x, yerY(F.x, F.z) + .9, F.z), { n: 1 }); if (F.durum !== 'dusuk' && y.t > .4 || y.t > 7) { gec(y, 'izle'); sevin(y, 1.4); }
    },
    sevin(y, F, dt) { yuru(y, y.x, y.z, 0, dt); if (y.T.ucar) y.yonH = Math.atan2(F.x - y.x, F.z - y.z) * .4; else y.yonH = 0; if (y.t > y.sevS || y.hedef) { anim(y, 'bekle'); gec(y, 'izle'); } },
    sicra(y, F, dt) {
      const j = y.j, p = min(1, y.t / j.s); y.x = kar(j.x0, j.x1, p); y.z = kar(j.z0, j.z1, p); y.y = kar(j.y0, j.y1, p); y.zip = y.T.ucar ? 0 : j.h * 4 * p * (1 - p); y.vx = (j.x1 - j.x0) / j.s; y.vz = (j.z1 - j.z0) / j.s; if (p >= 1) { y.zip = 0; y.vx *= .3; y.vz *= .3; if (!y.T.ucar) ef('toz', nk(y.x, y.y + .05, y.z), {}); y.ara = null; gec(y, 'izle'); if (y.dvB) { y.dvB = false; gec(y, 'dev'); return; } if (y.sonraOzel) { ozelBasla(y, null, true); } }
    },
    sahne(y, F, dt) { const s = y.sah; if (!s) return; if (s.x != null) { y.hx = s.x; y.hz = s.z; const u = yuru(y, s.x, s.z, s.hiz || y.T.hiz * .7, dt); if (u < .2 || y.sikis > 1.4) { s.x = null; if (s.yon != null) y.yonH = s.yon; const c = y.varinca; y.varinca = null; if (c) c(y); } } else { yuru(y, y.x, y.z, 0, dt); if (s.yon != null) y.yonH = s.yon; if (s.sure && y.t > s.sure) gec(y, 'izle'); } }
  };
  const NV = new THREE.Vector3(), GO = { y: 0 };
  function ilgiBit(y, q) { if (q) q.son = ZAMAN.t + 40; y.ilgi = null; gec(y, 'izle'); }
  function gosterBasla(y) { gec(y, 'goster'); y.n.goster++; OLAY.emit('yoldasGoster', { ad: y.ad, x: y.ilgi.x, z: y.ilgi.z }); }
  function ozelBasla(y, _, yerinde) {
    const F = feza(), O = oz(y); if (F && y.hedef && O.onune && !yerinde) { // Baba: düşman tarafına, ama Feza'nın görüş yayının dışına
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
    isit() { const m = Y && Y.k && window.DOST && DOST.etkiYap && DOST.etkiYap(Y.k), R = m ? [m] : []; if (Y && Y.ad === 'hala') { if (!KP.g) { kapakKur(); KP.g.visible = false; } if (!SISE.length) { siseKoy(0, 0); SISE[0].a = 0; SISE[0].g.visible = false; } R.push(KP.g, SISE[0].g); if (diyar() === 'buz') { corbaKoy(0, 0); const c = SISE.find(q => q.corba); c.a = 0; c.g.visible = false; R.push(c.g); } if (diyar() === 'vadi') { yavruKur(); R.push(YV.g); mamaKoy(0, 0); MM.g.removeFromParent(); R.push(MM.g); } } if (Y && Y.ad === 'bilbo') { patiKur(); R.push(PT.g); } return R; },   // MV.hiz.isin
    birak() { YOLDAS.bosalt(); },
    bosalt() { const y = Y; Y = null; ILGI.length = GOREV.length = HOP.length = ZIP.length = 0; YI.a = 0; diyarBosalt(); if (y && y.durum === 'hoppa' && feza() && feza().kilitle) feza().kilitle(false); KP.a = 0; if (KP.g) KP.g.visible = false; SISE.forEach(q => { q.a = 0; q.g.visible = false; }); if (!y) return; if (savas() && SAVAS.cikar) SAVAS.cikar(y); if (window.EFEKT && EFEKT.golge) EFEKT.golge('yoldas', null); y.grup.removeFromParent(); if (y.k && y.k.bosalt) y.k.bosalt(); else if (y.k && y.k.sil) y.k.sil(); },
    ilgi(q) { q.son = q.son || 0; ILGI.push(q); return { kaldir() { const i = ILGI.indexOf(q); if (i >= 0) ILGI.splice(i, 1); if (Y && Y.ilgi === q) ilgiBit(Y, null); } }; },
    gorev(q) { GOREV.push(q); return { kaldir() { const i = GOREV.indexOf(q); if (i >= 0) GOREV.splice(i, 1); } }; },
    hoppa(q) { q.r = q.r || 1.3; HOP.push(q); return { kaldir() { const i = HOP.indexOf(q); if (i >= 0) HOP.splice(i, 1); } }; },
    emir(ad, v) {
      const y = Y; v = v || {}; if (!y) return; if (ad === 'izle') { y.sah = null; y.savasma = false; gec(y, 'izle'); } else if (ad === 'git') { y.sah = { x: v.x, z: v.z, yon: v.yon, hiz: v.hiz, sure: v.sure }; y.varinca = v.varinca || null; gec(y, 'sahne'); } else if (ad === 'dur') { y.sah = { yon: v.yon, sure: v.sure }; gec(y, 'sahne'); }
      else if (ad === 'anim') { y.sah = { yon: v.yon, sure: v.sure || 1.5 }; gec(y, 'sahne'); anim(y, v.ad, v.veri); y.kosT = false; } else if (ad === 'sevin') { y.sevT = 0; y.hedef = null; y.hedT = .5; gec(y, 'izle'); sevin(y, v.sure); }
      else if (ad === 'goster') { y.ilgi = { x: v.x, z: v.z, r: v.r || .6, bitti: v.bitti, son: 0 }; gosterBasla(y); } else if (ad === 'uyar') { y.sah = { x: v.x, z: v.z, hiz: y.T.hiz * 1.25, yon: null }; y.varinca = () => { y.sah = { yon: Math.atan2((feza() || y).x - y.x, (feza() || y).z - y.z), sure: y.t + (v.sure || 2.2) }; anim(y, y.ad === 'bilbo' ? 'havla' : 'goster', { hedef: feza() }); y.kosT = false; ses(y.T.ses, { x: y.x }); dalga(y.x, y.z, 1.3, '#ffe58a', .08); }; gec(y, 'sahne'); } else if (ad === 'ozel') ozelBasla(y); else if (ad === 'dev') { y.dv = v; y.dvB = true; const a = Math.atan2((feza() || y).x - v.x, (feza() || y).z - v.z) + .7, m = (v.r || 1.7) + 1; sicra(y, v.x + sin(a) * m, v.z + cos(a) * m); } else if (ad === 'koy') { yerlestir(y, v.x, v.z, v.yon); gec(y, 'izle'); } else if (ad === 'savasma') { y.savasma = v.evet !== false; y.hedef = null; if (/^(git|vur)$/.test(y.durum)) gec(y, 'izle'); }
    },
    bilgi() { return Y ? Object.assign({ ad: Y.ad, diyar: diyar(), durum: Y.durum, x: +Y.x.toFixed(2), z: +Y.z.toFixed(2), hedef: !!Y.hedef, hazir: !!Y.k }, Y.n) : null; }
  };
  KAYIP.sistem('yoldas', { sira: 28, guncelle });
  OLAY.on('oyuncuDustu', () => { if (Y && !/sahne|sicra/.test(Y.durum)) gec(Y, 'yardim'); });
  OLAY.on('alan', o => { if (Y && o && o.evre === 'bitti') { Y.sevT = 0; Y.hedef = null; sevin(Y, 1.8); if (Y.ad === 'piril') yolIsik(Y); } });
  OLAY.on('ganimet', o => { if (Y && o && o.e && o.e.nadir >= 2) sevin(Y, 1.3); });
  OLAY.on('dev', o => { if (!Y || !o) return; if (o.evre === 'zayif') Y.zayif = 4; if (o.evre === 'bitiris') { Y.hedef = null; Y.zayif = 0; } if (o.evre === 'son') { Y.hedef = null; Y.savasma = true; if (/^(git|vur|ozel)$/.test(Y.durum)) gec(Y, 'izle'); } });
  OLAY.on('uyanis', o => { if (!Y || !o) return; if (o.evre === 'egil') { Y.sevT = 0; Y.hedef = null; gec(Y, 'izle'); sevin(Y, 3); } if (o.evre === 'bitti') Y.savasma = false; });
})();
