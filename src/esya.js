/* Eşya: üç yuva (kılıç, başlık, zırh; pelerin zırhla gelir), takma, yıldız tozu (düzey), toplam güç; giysinin GÖRÜNEN küçük izi. Sahibi: esya. Sözleşme: K/PLAN.md §0.4, §4.
   Kılıç tektir ve büyür: kilic0…kilic10, kaçıncı olduğu KAYIT.isaretSay(). Her diyarın TEK giysisi var (a3 sandığı); safakz sonda gelir.
   ESYA.liste {kod:{kod, yuva:'silah'|'baslik'|'zirh', no:0..10, bolum:diyar|null, guc?, kalp?, rozet:[ne işe yarar resimleri: CANTA.svg('r_'+x)], ozel, pelerin?, model: GIYSI'de bu ad yoksa yedek ad, son?}}
   ESYA.var(kod) · .takili(yuva) → e · .giyim() → {silah,baslik,zirh,duzey:{yuva:n}} (GIYSI.giydir için) · .tak(kod,{elle}) · .ver(kod) → {e, yeni, daha, artti} · .canta() → bulunanlar [e] · .kayit(kod) → {duzey 0..3, yeni}
   .puan(e) · .daha(e) → -1|0|1 (takılıya göre) · .kilitli(yuva) çocuk eskisini kendi seçti · .goruldu(kod) · .yeniVar() · .havuz(diyar) → [kod] · .toz() büyüyecek takılı eşya e|null · .buyut(kod?) → e|null · .kilic(n) → o basamağın e'si · .bolum() şimdiki diyar · .model(kod) GIYSI'deki adı
   ESYA.toplam() (paylaşılan nesne, saklama): {guc (seviye dahil), kalp: 5'e EK (en çok 6), hiz ×, vurusHizi ×, para ×, kalpDusme ×, buyuGuc ×, buyuBekle ×, itme × (Feza'nın yediği itme), iksir +n, ileri u (3. vuruş), gizli, element:null, cift:false}
   Olay: 'esya'{e,yeni} · 'takildi'{yuva,e} · 'buyudu'{e,duzey}. Bayrak: &esya=kod,kod · &acikhepsi. */
(function () {
  'use strict';
  const L = {}, YUVA = ['silah', 'baslik', 'zirh'], kis = MV.kis, SIRA = window.DIYAR && DIYAR.sira || ['orman'], ILK = { baslik: 'tahtabas', zirh: 'tahtaz' }, GUC = [10, 12.5, 15.5, 19, 23.5, 29, 35.5, 43.5, 53.5, 66, 80];
  const nad = n => n < 1 ? 0 : n < 3 ? 1 : n < 6 ? 2 : n < 9 ? 3 : 4;   // yalnız ses ve şenlik derecesi; çocuk görmez
  for (let n = 0; n < 11; n++) L['kilic' + n] = { kod: 'kilic' + n, yuva: 'silah', no: n, bolum: n ? SIRA[n - 1] || null : null, nadir: nad(n), guc: GUC[n], rozet: ['guc'], ozel: {} };
  const G = (kod, yuva, bolum, model, kalp, rozet, ozel, ek) => { const no = bolum ? SIRA.indexOf(bolum) + 1 : 0; if (bolum && !no) return; L[kod] = Object.assign({ kod, yuva, no, bolum, nadir: nad(no), kalp, rozet: rozet ? rozet.split(' ') : [], ozel: ozel || {}, model }, ek); if (yuva === 'zirh') L[kod].pelerin = kod + '_p'; };
  G('tahtabas', 'baslik', null, 'b_ilk', 0, ''); G('tahtaz', 'zirh', null, 'z_ilk', 0, '');
  G('mesebas', 'baslik', 'orman', 'b_orman', 1, 'kalp', null, { iz: 'yaprak' });
  G('sedefz', 'zirh', 'batik', 'z_batik', 1, 'kalp kalkan', { itme: .5 });
  G('ruzgarbas', 'baslik', 'bozkir', 'b_bozkir', 0, 'hiz', { hiz: .08 }, { iz: 'tuy' });
  G('kristalz', 'zirh', 'dagalti', 'z_dagalti', 1, 'kalp kalkan', { itme: .05 });
  G('kuzeybas', 'baslik', 'buz', 'b_buz', 0, 'yetenek', { bekle: .85 }, { iz: 'kar' });
  G('bulutz', 'zirh', 'bulut', 'z_bulut', 1, 'kalp ileri', { ileri: .5 });
  G('aslanbas', 'baslik', 'kitap', 'b_kitap', 0, 'guc', { guc: .08 });
  G('ejderz', 'zirh', 'vadi', 'z_vadi', 2, 'kalp kalp');
  G('ankabas', 'baslik', 'kaf', 'b_kaf', 1, 'kalp yagmur', { kalpDusme: 1.6 }, { iz: 'gokkusagi' });
  G('safakz', 'zirh', 'tepe', 'z_tepe', 1, 'kalp guc', { guc: .08 }, { son: true, iz: 'yildiz' });
  let yedek = null, T = null;
  const say_ = () => { let n = 0; try { n = window.KAYIT && KAYIT.isaretSay ? KAYIT.isaretSay() : 0; } catch (e) { } return kis(n | 0, 0, 10); };
  function kayit() {
    let d = null; try { d = window.KAYIT && KAYIT.oku && KAYIT.oku(); } catch (e) { MV.hata(e, 'ESYA kayıt'); } if (!d) d = yedek || (yedek = {}); if (!d.takili) d.takili = {}; if (!d.canta) d.canta = {}; if (!d.kilit) d.kilit = {}; const C = d.canta, t = d.takili;
    for (const y in ILK) { if (!C[ILK[y]]) C[ILK[y]] = { duzey: 0 }; const e = L[t[y]]; if (!e || e.yuva !== y || !C[e.kod]) t[y] = ILK[y]; }
    const k = 'kilic' + say_(); if (t.silah !== k) { t.silah = k; T = null; haber = 1; } return d;
  }
  let haber = 0;
  const yaz = () => { T = null; try { window.KAYIT && KAYIT.yaz && KAYIT.yaz(); } catch (e) { MV.hata(e, 'ESYA yaz'); } };
  function bolum() { const b = window.BOLUM && BOLUM.simdi, a = b && (b.ad || b); if (SIRA.includes(a)) return a; let d = null; try { d = window.KAYIT && KAYIT.oku(); } catch (e) { } if (d && d.bolum) for (const x of SIRA) if (!d.bolum[x] || !d.bolum[x].bitti) return x; return d && d.bolum ? SIRA[SIRA.length - 1] : SIRA[0]; }
  const ham = kod => { const d = window.KAYIT && KAYIT.oku ? KAYIT.oku() : yedek; return d && d.canta && d.canta[kod] || null; }, duz = kod => { const c = ham(kod); return c ? kis(c.duzey | 0, 0, 3) : 0; };
  const al_ = e => typeof e === 'string' ? L[e] : e;
  const E = window.ESYA = {
    liste: L, yuvalar: YUVA, bolum, kilic: n => L['kilic' + kis(n | 0, 0, 10)], var: kod => L[kod] && L[kod].yuva === 'silah' ? L[kod].no <= say_() : !!kayit().canta[kod], kayit: kod => { const e = L[kod]; return e && e.yuva === 'silah' ? e.no <= say_() ? { duzey: 0 } : null : kayit().canta[kod] || null; },
    /* tek kahraman var: eskiden sınıf soran dosyalar için */
    sinif: () => 'savasci', uygun: e => !!e, yakisir: e => !!e, takim: () => ({ n: 0, tam: false, kod: 'savasci' }),
    canta: () => { const C = kayit().canta; return [E.takili('silah')].concat(Object.keys(L).filter(k => L[k].yuva !== 'silah' && C[k]).map(k => L[k])); }, takili: y => L[kayit().takili[y]] || null,
    /* GIYSI yeni adı tanımıyorsa yedek adı verilir */
    model(kod) { const e = L[kod], M = window.GIYSI && GIYSI.liste; return e && e.model && M && !M[kod] && M[e.model] ? e.model : kod; },
    giyim() { const t = kayit().takili; return { silah: t.silah, baslik: E.model(t.baslik), zirh: E.model(t.zirh), duzey: { silah: 0, baslik: duz(t.baslik), zirh: duz(t.zirh), pelerin: duz(t.zirh) } }; },
    puan(e) { e = al_(e); if (!e) return 0; e = L[e.kod]; return e.yuva === 'silah' ? Math.round(e.guc) : 1 + e.no * 5 + duz(e.kod) * 2; },
    daha(e) { e = al_(e); if (!e) return -1; const t = E.takili(e.yuva); return !t ? 1 : t.kod === e.kod ? 0 : Math.sign(E.puan(e) - E.puan(t)); },
    kilitli: y => !!kayit().kilit[y], goruldu(kod) { const c = kayit().canta[kod]; if (c && c.yeni) { delete c.yeni; yaz(); } }, yeniVar() { const C = kayit().canta; for (const k in C) if (L[k] && C[k].yeni) return true; return false; },
    tak(kod, o) {
      const e = L[kod], d = kayit(); if (!e || e.yuva === 'silah' || !d.canta[kod]) return false; d.takili[e.yuva] = kod;
      if (o && o.elle) { let en = 0; for (const x of E.canta()) if (x.yuva === e.yuva) en = Math.max(en, E.puan(x)); if (E.puan(e) < en) d.kilit[e.yuva] = 1; else delete d.kilit[e.yuva]; }
      yaz(); OLAY.emit('takildi', { yuva: e.yuva, e }); return true;
    },
    /* aynı eşya ikinci kez gelirse çöp olmaz: yıldız tozu gibi büyütür */
    ver(kod) {
      const e = L[kod]; if (!e) { MV.hata('bilinmeyen eşya: ' + kod, 'ESYA.ver'); return { e: null, yeni: false, daha: false, artti: false }; } if (e.yuva === 'silah') return { e, yeni: false, daha: false, artti: false };
      const d = kayit(), c = d.canta[kod]; let artti = false; if (!c) d.canta[kod] = { duzey: 0, yeni: 1 }; else artti = !!E.buyut(kod); yaz(); const r = { e, yeni: !c, daha: E.daha(e) > 0, artti }; OLAY.emit('esya', r); return r;
    },
    toz() { let iyi = null; for (const y of ['zirh', 'baslik']) { const e = E.takili(y); if (e && duz(e.kod) < 3 && (!iyi || duz(e.kod) < duz(iyi.kod))) iyi = e; } return iyi; },
    buyut(kod) { const e = kod ? L[kod] : E.toz(), c = e && kayit().canta[e.kod]; if (!c || c.duzey >= 3) return null; c.duzey = (c.duzey | 0) + 1; yaz(); if (window.IKON && IKON.unut) IKON.unut(e.kod); OLAY.emit('buyudu', { e, duzey: c.duzey }); if (E.takili(e.yuva).kod === e.kod) OLAY.emit('takildi', { yuva: e.yuva, e, toz: true }); return e; },
    toplam() {
      const d = kayit(), sv = Math.max(1, d.seviye || 1); if (T && T._sv === sv) return T; const t = T || (T = {}), s = E.takili('silah'), b = E.takili('baslik'), z = E.takili('zirh'), o = b.ozel, q = z.ozel;
      const c = (a, v) => (o[a] === undefined ? v : o[a]) * (q[a] === undefined ? v : q[a]), ek = a => (o[a] || 0) + (q[a] || 0);
      t.guc = Math.round(s.guc * (1 + ek('guc') + .03 * (duz(b.kod) + duz(z.kod))) * (1 + .01 * (sv - 1)) * 10) / 10; t.kalp = Math.min(6, Math.floor(sv / 5) + (z.kalp || 0) + (b.kalp || 0)); t.hiz = 1 + ek('hiz'); t.itme = c('itme', 1); t.kalpDusme = c('kalpDusme', 1); t.buyuBekle = c('bekle', 1); t.ileri = ek('ileri');
      t.vurusHizi = t.para = t.sans = t.buyuGuc = 1; t.iksir = t.gizli = 0; t.element = null; t.cift = false; t._sv = sv; return t;
    },
    havuz: b => Object.keys(L).filter(k => L[k].bolum === b && L[k].yuva !== 'silah' && !L[k].son), tazele() { T = null; }
  };
  OLAY.on('isaret', o => { kayit(); T = null; if (o && o.diyar === SIRA[9]) sonZirh(); }); OLAY.on('bolumBitti', o => { if (o && o.ad === SIRA[9]) sonZirh(); });
  function sonZirh() { if (L.safakz && !E.var('safakz')) { E.ver('safakz'); E.tak('safakz'); } }   // Şafak Şövalyesi'nin zırhı: sonda kendiliğinden
  /* deneme bayrakları */
  const B = KAYIP.bayrak; if (B.acikhepsi) { const d = kayit(); for (const k in L) if (L[k].yuva !== 'silah' && !d.canta[k]) d.canta[k] = { duzey: 0 }; }
  if (typeof B.esya === 'string') for (const k of B.esya.split(',')) if (L[k] && L[k].yuva !== 'silah') { if (!E.var(k)) E.ver(k); kayit().takili[L[k].yuva] = k; delete kayit().canta[k].yeni; T = null; }

  /* ═════════ giysinin görünen izi: koşarken arkasında yaprak, tüy, kar, yıldız; üçüncü vuruşta bir demet. Yalnız süs: gücü toplam() verir ═════════ */
  const P = { x: 0, y: 0, z: 0 }, YED = ['#ff8a9a', '#ffc06a', '#fff08a', '#8af0a0', '#8ad0ff', '#c8a0ff'], RENK = { tuy: '#fffaf0', kar: '#dff6ff', yildiz: '#ffe8a0' }, O1 = { n: 1, boy: .5, renk: '' }; let izT = 0, sonV = 0, r = 0;
  const F = () => window.OYUNCU, ef = (ad, o) => { if (window.EFEKT && EFEKT[ad]) try { EFEKT[ad](P, o); } catch (e) { MV.hata(e, 'eşya ' + ad); } };
  function iz(e, x, y, z, n) { P.x = x; P.y = y; P.z = z; O1.n = n; O1.renk = e.iz === 'gokkusagi' ? YED[r++ % 6] : RENK[e.iz]; ef(e.iz === 'yildiz' || e.iz === 'kar' ? 'kivilcim' : 'yaprak', O1); }
  OLAY.on('vurus', q => { const f = F(); if (!q || !q.v || !q.o || q.o.kaynak !== f || q.o.zincir !== 3 || ZAMAN.t - sonV < .4) return; sonV = ZAMAN.t; const b = E.takili('baslik'), z = E.takili('zirh'); if (b.iz) iz(b, q.v.x, (q.v.y || 0) + .8, q.v.z, 5); if (z.iz) iz(z, q.v.x, (q.v.y || 0) + .8, q.v.z, 5); });
  E.isit = () => [];
  KAYIP.sistem('esya', { sira: 32, guncelle(dt) {
    if (haber) { haber = 0; yaz(); OLAY.emit('takildi', { yuva: 'silah', e: E.takili('silah') }); } const f = F(); if (!f || !(f.hiz > 3) || (izT -= dt) > 0 || !/^(oyun|dev)$/.test(KAYIP.durumu)) return; izT = .2;
    const b = E.takili('baslik'), z = E.takili('zirh'); if (b.iz) iz(b, f.x, (f.y || 0) + 1.1, f.z, 1); if (z.iz) iz(z, f.x, (f.y || 0) + .5, f.z, 1);
  } });
})();
