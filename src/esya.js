/* Eşya listesi, takma, sınıfa göre silah, takım, yıldız tozu (düzey), toplam güç; her giysinin ve tılsımın GÖRÜNEN işi. Sahibi: esya. Kurallar: K/SINIF.md §3-4.
   ESYA.liste {kod:{kod, yuva:'silah'|'baslik'|'zirh'|'pelerin'|'tilsim'|'buyu', nadir:0..4, guc?, kalp?, ozel, bolum, sinif?:'savasci'|'buyucu'|'karma', takim?:bool, nereden?:'basla'|'orta'|'dev'|'eski'}}
   ESYA.sinif() · .uygun(e) bu sınıf kullanır mı · .var(kod) · .takili(yuva) → e|null · .giyim() → {silah:kod,…, duzey:{yuva:n}} (GIYSI.giydir için) · .tak(kod,{elle}) · .ver(kod) → {e, yeni, daha, artti} · .canta() → bu sınıfın kullanabildikleri [e] · .kayit(kod) → {duzey 0..3, yeni}
   .puan(e) · .daha(e) → -1|0|1 (takılıya göre) · .kilitli(yuva) · .goruldu(kod) · .havuz(bolum) → bu sınıf için [kod] · .takim() → {n:0..3, tam, kod} · .toz() → büyüyecek takılı eşya e|null · .buyut(kod?) yıldız tozu: takılı eşya bir düzey büyür → e|null
   ESYA.toplam() (paylaşılan nesne, saklama): {guc (mutlak; seviye dahil), kalp: 5'e EK, hiz ×, vurusHizi ×, para ×, kalpDusme ×, buyuGuc ×, buyuBekle ×, itme ×, iksir +n, ileri u, tilsim, element: takılı taş|null, cift: takım tamam → yetenek 1 iki kez}
   Sınıf değişince takılıları burası saklar (KAYIT.takim[sinif]), yenisini denetler ve daha iyisi varsa takar (elle kilitlenen yuva hariç). Bir sınıfın bulduğu silahın öteki sınıflardaki eşi de çantaya girer: sınıf değiştirmek zayıflatmaz.
   Olay: 'esya'{e,yeni} · 'takildi'{yuva,e} · 'buyudu'{e,duzey} · 'takimTamam'{sinif}. Bayrak: &esya=kod,kod · &acikhepsi. */
(function () {
  'use strict';
  const L = {}, YUVA = ['silah', 'baslik', 'zirh', 'pelerin', 'tilsim', 'buyu'], GIR = { orman: 10, koy: 14.5, ocak: 21, gok: 31, kor: 37.5, kale: 54 }, BOL = Object.keys(GIR), kis = MV.kis, SN = ['savasci', 'buyucu', 'karma'], ILK = { savasci: ['dal', 'sv_ilkb', 'sv_ilk'], buyucu: ['filiz', 'bu_ilkb', 'bu_ilk'], karma: ['cepkilic', 'ka_ilkb', 'ka_ilk'] };
  const S = (yuva, s, sinif) => s.trim().split('\n').forEach(r => { const [kod, nadir, bolum, sayi, ek, nereden] = r.trim().split('|').map(x => x.trim()); const e = L[kod] = { kod, yuva, nadir: +nadir, bolum, ozel: {} }; if (sinif) e.sinif = sinif; if (yuva === 'silah') e.guc = +sayi; else if (+sayi) e.kalp = +sayi; if (ek) ek.split(' ').forEach(x => { const [a, b] = x.split(':'); e.ozel[a] = +b; }); if (nereden) e.nereden = nereden; });
  /* her basamak bir öncekinin ≥×1,2'si. 'orta': bölümün ilk eşyası · 'dev': devden · tek silahlı bölümde dev silahı yıldız tozuyla büyütür (yine ×1,2) */
  S('silah', `dal|0|orman|10||basla
    mese|1|orman|12||orta
    mantar|2|orman|14.5||dev
    sedef|2|koy|17.5||orta
    capa|3|koy|21||dev
    kristal|2|ocak|25.5||orta
    takirceki|3|ocak|31||dev
    davul|3|gok|37.5||dev
    korkilic|2|kor|45||orta
    topuz|3|kor|54||dev
    seker|2|kale|65||orta
    ejderkanat|4|kale|78||dev`, 'savasci');
  S('silah', `filiz|0|orman|10||basla
    cicek|1|orman|14.5||dev
    inciasa|2|koy|21||dev
    fenerasa|2|ocak|26||dev
    firtina|2|gok|31.2||orta
    yildizasa|3|gok|37.5||dev
    kozasa|3|kor|54||dev
    ayasa|4|kale|65||orta`, 'buyucu');
  S('silah', `cepkilic|0|orman|10||basla
    bumerang|1|orman|14.5||dev
    balik|2|koy|21||dev
    buzkilic|2|ocak|31||dev
    mizrak|3|gok|37.5||dev
    safak|3|kor|54||dev
    gokkusagi|4|kale|65||orta`, 'karma');
  S('baslik', `yaprak|0|orman|0
    mantarsapka|1|orman|1
    korsan|2|koy|0
    deniz|2|koy|1
    baret|1|ocak|0|gizli:1
    kristaltac|2|ocak|0
    kanatli|2|gok|0|hiz:.08
    boynuz|2|kor|0
    sihirbaz|2|kale|0
    kral|4|kale|1`);
  S('zirh', `keten|0|orman|0||eski
    yapraktan|1|orman|1
    denizci|1|koy|1
    kabukz|2|koy|1
    tasplaka|2|ocak|1|itme:-.5
    tuylu|2|gok|1
    ejderpul|2|kor|2
    yildizli|4|kale|2`);
  S('pelerin', `mendil|0|orman|0||basla
    yapp|1|orman|0
    yelken|1|koy|0
    yarasa|2|ocak|0
    kartalp|2|gok|0|ileri:.5
    alevp|2|kor|0
    geceyildiz|2|kale|0
    ejderkanatp|4|kale|0`);
  for (const [k, s] of [['sv', 'savasci'], ['bu', 'buyucu'], ['ka', 'karma']]) { S('baslik', k + '_ilkb|0|orman|0||basla\n' + k + '_baslik|3|kor|1', s); S('zirh', k + '_ilk|0|orman|0||basla\n' + k + '_zirh|3|ocak|1', s); S('pelerin', k + '_pelerin|3|gok|0', s); for (const y of ['_baslik', '_zirh', '_pelerin']) L[k + y].takim = true; }
  S('tilsim', `cingirak|1|orman|0
    yonca|1|orman|0
    inci|2|koy|0
    mercanh|2|koy|0|iksir:1
    pusula|1|ocak|0|gizli:1
    yayli|2|ocak|0
    simsekt|2|gok|0
    dis|2|kor|0
    buzt|2|kor|0
    ikiz|4|kale|0`);
  S('buyu', `ruzgar|1|orman|0
    kopuk|2|koy|0
    buz|2|ocak|0
    simsek|2|gok|0
    ejder|2|kor|0`);
  let yedek = null, T = null;
  const sinif = () => { let s = null; try { s = window.SINIF && SINIF.simdi && SINIF.simdi(); } catch (e) { } if (!s) { try { s = KAYIP.bayrak.sinif || window.KAYIT && KAYIT.oku().sinif; } catch (e) { } } return ILK[s] ? s : 'savasci'; };
  const uygun = e => !e.sinif || e.sinif === sinif();
  function kayit() {
    let d = null; try { d = window.KAYIT && KAYIT.oku && KAYIT.oku(); } catch (e) { MV.hata(e, 'ESYA kayıt'); } if (!d) d = yedek || (yedek = {}); if (!d.takili) d.takili = {}; if (!d.canta) d.canta = {}; if (!d.kilit) d.kilit = {}; if (!d.takim) d.takim = {}; const C = d.canta, s = sinif();
    if (d.takimS !== s) {
      T = null; const eski = d.takimS; if (!d.kilitS) d.kilitS = {}; if (!eski) for (const k in C) if (L[k] && L[k].yuva === 'silah') es(d, k); if (eski) d.kilitS[eski] = d.kilit; d.kilit = d.kilitS[s] || {}; if (eski) d.takim[eski] = Object.assign({}, d.takili); Object.assign(d.takili, d.takim[s] || {});
      d.takimS = s; for (const k of ILK[s].concat('mendil')) if (!C[k]) C[k] = { duzey: 0 }; duzelt(d); for (const y of YUVA) if (y !== 'tilsim' && y !== 'buyu' && !d.kilit[y]) enIyi(d, y); if (eski) haber = 1;
    } else if (!C.mendil || !C[ILK[s][0]] || !d.takili.silah) { for (const k of ILK[s].concat('mendil')) if (!C[k]) C[k] = { duzey: 0 }; duzelt(d); }
    return d;
  }
  let haber = 0;
  function duzelt(d) { for (const y of YUVA) { const k = d.takili[y]; if (k && (!L[k] || L[k].yuva !== y || !d.canta[k] || !uygun(L[k]))) delete d.takili[y]; } const i = ILK[d.takimS]; if (!d.takili.silah) d.takili.silah = i[0]; if (!d.takili.baslik) d.takili.baslik = i[1]; if (!d.takili.zirh) d.takili.zirh = i[2]; if (!d.takili.pelerin) d.takili.pelerin = 'mendil'; }
  /* sınıfa dönünce o sınıfın en iyisi elde olsun (takım tamamsa bozulmaz) */
  function enIyi(d, y) { const pt = e => E.puan(e) + (e.takim ? 100 : 0); let iyi = L[d.takili[y]]; for (const k in d.canta) { const e = L[k]; if (e && e.yuva === y && uygun(e) && pt(e) > (iyi ? pt(iyi) : 0)) iyi = e; } if (iyi) d.takili[y] = iyi.kod; }
  /* öteki sınıflardaki eş: aynı bölümün aynı sıradaki silahı / aynı yuvanın takım parçası */
  function es(d, kod) { const e = L[kod]; if (!e || !e.sinif || e.nereden === 'basla') return; const sira = x => x.nereden === 'dev' ? 1 : 0; for (const s of SN) if (s !== e.sinif) { const A = Object.values(L).filter(x => x.sinif === s && x.yuva === e.yuva && x.bolum === e.bolum && x.nereden !== 'basla' && !!x.takim === !!e.takim); const q = A.find(x => sira(x) === sira(e)) || A[0]; if (q && !d.canta[q.kod]) d.canta[q.kod] = { duzey: 0, yeni: 1 }; } }
  const yaz = () => { T = null; try { window.KAYIT && KAYIT.yaz && KAYIT.yaz(); } catch (e) { MV.hata(e, 'ESYA yaz'); } };
  function bolum() { const b = window.BOLUM && BOLUM.simdi; let a = b && (b.ad || b); if (GIR[a]) return a; let d = null; try { d = window.KAYIT && KAYIT.oku(); } catch (e) { } a = 'orman'; if (d && d.bolum) for (const x of BOL) if (d.bolum[x] && d.bolum[x].bitti) a = BOL[Math.min(5, BOL.indexOf(x) + 1)]; return a; }
  const ham = kod => { const d = window.KAYIT && KAYIT.oku ? KAYIT.oku() : yedek; return d && d.canta && d.canta[kod] || null; }, duz = kod => { const c = ham(kod); return c ? kis(c.duzey | 0, 0, 3) : 0; };
  const SIRA = {}; for (const s of SN) Object.values(L).filter(e => e.yuva === 'silah' && e.sinif === s).sort((p, q) => p.guc - q.guc).forEach((e, i) => { SIRA[e.kod] = i; });
  /* eskimeyen sevgi: eski silahın tabanı bölüme giriş gücünün ×.55…×.85'i, sırasına göre artar (sayılar hep yükselir ama sevdiği silah oynanır kalır). c.g: alındığı an eldekinden en az ×1,2 */
  const taban = e => { const g = GIR[bolum()]; let m = 0; for (const k in SIRA) if (L[k].sinif === e.sinif && L[k].guc <= g) m = Math.max(m, SIRA[k]); return g * (.55 + .3 * (m ? Math.min(1, SIRA[e.kod] / m) : 1)); };
  const guc = e => { const c = ham(e.kod); return Math.max(e.guc, c && c.g || 0, taban(e)) * [1, 1.2, 1.28, 1.36][duz(e.kod)]; };
  const E = window.ESYA = {
    liste: L, yuvalar: YUVA, siniflar: SN, sinif, uygun, var: kod => !!kayit().canta[kod], kayit: kod => kayit().canta[kod] || null, bolum,
    canta: () => Object.keys(kayit().canta).map(k => L[k]).filter(e => e && uygun(e)), takili: y => L[kayit().takili[y]] || null, giyim() { const d = kayit().takili, o = { duzey: {} }; for (const y of YUVA) if (y !== 'buyu') { o[y] = d[y] || null; o.duzey[y] = d[y] ? duz(d[y]) : 0; } return o; },
    puan(e) { if (typeof e === 'string') e = L[e]; if (!e) return 0; const o = L[e.kod]; if (o.yuva === 'silah') return Math.round(guc(o)); return (o.nereden === 'basla' || o.nereden === 'eski' ? 1 : 4 + BOL.indexOf(o.bolum) * 5 + o.nadir * 2 + (o.kalp || 0) * 2 + (o.takim ? 3 : 0)) + duz(o.kod) * 2; },
    daha(e) { if (typeof e === 'string') e = L[e]; if (!uygun(e)) return -1; const t = E.takili(e.yuva); if (!t) return 1; if (t.kod === e.kod) return 0; if (t.takim && !e.takim) return -1; if (e.takim && !t.takim) return 1; return Math.sign(E.puan(e) - E.puan(t)); },
    kilitli: y => !!kayit().kilit[y], goruldu(kod) { const c = kayit().canta[kod]; if (c && c.yeni) { delete c.yeni; yaz(); } }, yeniVar: () => E.canta().some(e => ham(e.kod).yeni),
    takim() { const d = kayit().takili; let n = 0; for (const y of ['baslik', 'zirh', 'pelerin']) if (d[y] && L[d[y]].takim) n++; return { n, tam: n === 3, kod: sinif() }; },
    tak(kod, o) {
      const e = L[kod], d = kayit(); if (!e || !d.canta[kod] || !uygun(e)) return false; const tm = E.takim().tam; d.takili[e.yuva] = kod;
      if (o && o.elle) { let en = 0; for (const x of E.canta()) if (x.yuva === e.yuva) en = Math.max(en, E.puan(x)); if (E.puan(e) < en && !e.takim) d.kilit[e.yuva] = 1; else delete d.kilit[e.yuva]; }
      yaz(); OLAY.emit('takildi', { yuva: e.yuva, e }); if (!tm && E.takim().tam) OLAY.emit('takimTamam', { sinif: sinif() }); return true;
    },
    /* aynı eşya ikinci kez gelirse çöp olmaz: yıldız tozu gibi büyütür */
    ver(kod) {
      const e = L[kod]; if (!e) { MV.hata('bilinmeyen eşya: ' + kod, 'ESYA.ver'); return { e: null, yeni: false, daha: false, artti: false }; } const d = kayit(), c = d.canta[kod]; let artti = false;
      if (!c) { const c2 = d.canta[kod] = { duzey: 0, yeni: 1 }; if (e.yuva === 'silah' && uygun(e)) { const t = E.takili('silah'); if (t && BOL.indexOf(e.bolum) >= BOL.indexOf(t.bolum)) { const g = guc(t) * 1.2; if (g > e.guc) c2.g = Math.round(Math.min(g, e.guc * 1.35) * 10) / 10; } } es(d, kod); } else artti = !!E.buyut(kod); yaz(); const r = { e, yeni: !c, daha: E.daha(e) > 0, artti }; OLAY.emit('esya', r); return r;
    },
    toz() { let iyi = null; for (const y of ['silah', 'zirh', 'baslik', 'pelerin', 'tilsim']) { const e = E.takili(y); if (e && duz(e.kod) < 3 && (!iyi || duz(e.kod) < duz(iyi.kod))) iyi = e; } return iyi; },
    buyut(kod) { const e = kod ? L[kod] : E.toz(), c = e && kayit().canta[e.kod]; if (!c || c.duzey >= 3) return null; c.duzey = (c.duzey | 0) + 1; yaz(); OLAY.emit('buyudu', { e, duzey: c.duzey }); if ((E.takili(e.yuva) || {}).kod === e.kod) OLAY.emit('takildi', { yuva: e.yuva, e, toz: true }); return e; },
    toplam() {
      const d = kayit(), sv = Math.max(1, d.seviye || 1), b = bolum(); if (T && T._sv === sv && T._b === b) return T; const t = T || (T = {}); Object.assign(t, { guc: 10, kalp: Math.floor(sv / 4), hiz: 1, vurusHizi: 1, para: 1, sans: 1, kalpDusme: 1, buyuGuc: 1, buyuBekle: 1, itme: 1, iksir: 0, ileri: 0, gizli: 0, tilsim: d.takili.tilsim || null, element: d.takili.buyu || null, cift: E.takim().tam, _sv: sv, _b: b });
      for (const y of YUVA) { const e = E.takili(y); if (!e) continue; if (y === 'silah') t.guc = guc(e); if (e.kalp) t.kalp += e.kalp; const o = e.ozel; if (y === 'pelerin') t.hiz += .02 + BOL.indexOf(e.bolum) * .01; if (y !== 'silah' && y !== 'buyu') t.guc *= 1 + .02 * duz(e.kod); if (o.hiz) t.hiz += o.hiz; for (const a of ['itme', 'iksir', 'ileri', 'gizli']) if (o[a]) t[a] += o[a]; }
      t._h = t.hiz; t.kalp = Math.min(4, t.kalp); t.guc = Math.round(t.guc * (1 + .01 * (sv - 1)) * 10) / 10; return t;
    },
    havuz: b => Object.keys(L).filter(k => L[k].bolum === b && L[k].nereden !== 'basla' && L[k].nereden !== 'eski' && uygun(L[k])), tazele() { T = null; }
  };
  /* deneme bayrakları */
  const B = KAYIP.bayrak; if (B.acikhepsi) { const d = kayit(); for (const k in L) if (!d.canta[k]) d.canta[k] = { duzey: 0 }; } if (typeof B.esya === 'string') for (let k of B.esya.split(',')) if (L[k]) { if (!uygun(L[k])) { const s = sinif(), q = Object.values(L).filter(x => x.sinif === s && x.yuva === L[k].yuva && x.bolum === L[k].bolum && !!x.takim === !!L[k].takim); if (!q.length) continue; k = q[0].kod; } if (!E.var(k)) E.ver(k); kayit().takili[L[k].yuva] = k; delete kayit().canta[k].yeni; T = null; }

  /* ═════════ her eşyanın görünen işi ═════════ */
  let gizT = 3, icte = false, izT = 0, durT = 0, hizT = 0, sonV = 0, kalkan = true, kalT = 0, a = 0, ikT = 0; const say = {}, sur = {}, tosl = new Map();
  const P = { x: 0, y: 0, z: 0 }, O = { kaynak: 'esya', takim: 'dost', bicim: null, guc: 0, itme: 0, sersem: 0, ozellik: null }, D = { tur: 'daire', x: 0, z: 0, r: 1 }, CZ = { tur: 'cizgi', x: 0, z: 0, yon: 0, boy: 4, en: 1.6 }, BIZ = [{}, {}], BO = { boy: .42 };
  const F = () => window.OYUNCU, ef = (ad, v, o, o2) => { if (window.EFEKT && EFEKT[ad]) try { return EFEKT[ad](v, o, o2); } catch (e) { MV.hata(e, 'eşya ' + ad); } }, ses = (ad, o) => { if (window.SES && SES.cal) try { SES.cal(ad, o); } catch (e) { } }, nk = (o, y) => { P.x = o.x; P.y = (o.y || 0) + y; P.z = o.z; return P; };
  function vurB(bicim, kat, itme, ozellik, sersem) { if (!window.SAVAS || !SAVAS.vur || icte) return 0; icte = true; let n = 0; O.bicim = bicim; O.guc = ZAMAN.t - sonV > 6 ? .01 : E.toplam().guc * kat;   /* çocuk 6 sn'dir vurmuyorsa eşya düşmanı onun yerine yenmez */ O.itme = itme || 0; O.ozellik = ozellik || null; O.sersem = sersem || 0; O.bir = null; try { n = SAVAS.vur(O); } catch (e) { MV.hata(e, 'eşya vuruş'); } icte = false; return n; }
  const vur = (o, r, kat, itme, oz, ser) => { D.x = o.x; D.z = o.z; D.r = r; return vurB(D, kat, itme, oz, ser); };
  const halka = (o, r, renk) => ef('halka', nk(o, .08), { boy: r, renk, yatik: true, sure: .4, kalin: Math.min(.06, .085 / r) }), iyi = () => { const f = F(); if (f && f.iyi && f.can < f.canMax) { f.iyi(1); return true; } };
  function yakinlar(r, n) { const f = F(), A = window.SAVAS && SAVAS.yakin ? SAVAS.yakin(f.x, f.z, r, 'dusman').slice() : []; A.sort((p, q) => Math.hypot(p.x - f.x, p.z - f.z) - Math.hypot(q.x - f.x, q.z - f.z)); return A.slice(0, n); }
  /* gökten düşen minik yıldız, mantar: az sayıda, havuzlu */
  let mantar = null, manT = 9; function mantarKur() { mantar = new THREE.Group(); const p = (g, r, y) => { const m = MV.parca(g, MV.boya({ isl: .6, desen: r }), 3); m.position.y = y; mantar.add(m); }; p(new THREE.CylinderGeometry(.16, .22, .4, 14), 'c=R(255.,238.,208.);', .2); p(new THREE.SphereGeometry(.52, 22, 12, 0, 6.2832, 0, 1.6), 'c=R(240.,62.,72.); float a=atan(p.x,p.z)*.955; vec2 q=vec2(fract(a*1.+step(.28,p.y)*.5)-.5,p.y-(p.y<.28?.15:.40)); c=mix(c,vec3(1.,.97,.9),1.-ks(.105,length(q*vec2(.62,1.))));', .32); mantar.visible = false; SAHNE.sahne.add(mantar); }
  /* {n: kaç isabette bir | sn: kaç saniyede bir (yakında düşman varken) | oldu: kaç düşmanda bir | yet: yetenekte | ac: vurulunca} */
  const IS = {
    yaprak: { n: 4, f(v) { ef('yaprak', nk(v, .8), { n: 9 }); vur(v, 1.5, .3, .4); } },
    mantarsapka: { sn: 7, f(v, f) { if (!mantar) mantarKur(); mantar.position.set(v.x, v.y || 0, v.z); manT = 0; ses('zipla', { guc: .7 }); halka(v, 1.5, '#ff6a74'); vur(v, 1.4, .35, 1.8, null, .7); } },
    korsan: { oldu: 2, f(v) { if (window.GANIMET) GANIMET.para(v.x, v.z, 4); } },
    deniz: { n: 6, f(v, f) { halka(f, 2.6, '#58d8f0'); ef('patla', nk(v, .5), { tur: 'su', boy: .9 }); vur(f, 2.6, .35, 1.6); } },
    baret: { sn: 8, f(v, f) { ef('isikSut', nk(f, 0), '#ffe48a', { sure: .5, boy: 3, en: 1 }); halka(f, 3, '#ffe48a'); vur(f, 3, .1, 0, null, .9); } },
    kristaltac: { yet: 1, f(v, f) { halka(f, 2.8, '#8ae8ff'); ef('patla', nk(f, .4), { tur: 'elmas', boy: 1.5 }); vur(f, 2.8, .6, .8); } },
    kanatli: { iz: 'tuy', oldu: 3, f() { hizT = 2.5; } },
    boynuz: { tos: 1 },
    sihirbaz: { yet: 1, f(v, f) { for (const d of yakinlar(8, 3)) { ef('isikSut', nk(d, 0), '#c88aff', { sure: .35, boy: 4, en: .4 }); ef('patla', nk(d, .6), { tur: 'yildiz', boy: .9, renk: '#d8a0ff' }); vur(d, .6, .6, .4); } } },
    kral: { oldu: 6, f(v, f) { halka(f, 3.6, '#ffd23a'); ef('isikSut', nk(f, 0), '#ffd23a', { sure: .6, boy: 4, en: .8 }); vur(f, 3.6, .8, 1.6, null, .6); if (window.GANIMET) GANIMET.para(v.x, v.z, 6); iyi(); } },
    yapraktan: { dur: 1 },
    denizci: { oldu: 7, f(v) { if (window.GANIMET) GANIMET.kalp(v.x, v.z); ef('patla', nk(v, .6), { tur: 'su', boy: .7 }); } },
    kabukz: { kalkan: 14, renk: '#ffb8d8' },
    tasplaka: { ac: 1, f(v, f) { halka(f, 2.4, '#c8b8a8'); ef('patla', nk(f, .3), { tur: 'kaya', boy: 1.5 }); vur(f, 2.4, .6, 2, null, .6); } },
    tuylu: { oldu: 2, iz: 'tuy', f() { hizT = 2; } },
    ejderpul: { ac: 1, n: 8, f(v, f) { halka(f, 2.6, '#ff7a2a'); ef('buyu', 'ates', nk(f, .4), { boy: 1.5 }); vur(f, 2.6, .5, 1, 'ates'); } },
    yildizli: { ac: 1, kalkan: 18, renk: '#ffe25a', f(v, f) { halka(f, 3, '#ffe25a'); ef('patla', nk(f, .5), { tur: 'yildiz', boy: 1.8 }); vur(f, 3, .9, 2.2, null, .7); } },
    yapp: { iz: 'yaprak' },
    yelken: { uc: 1, f(v, f) { CZ.x = f.x; CZ.z = f.z; CZ.yon = f.yon; CZ.boy = 4.2; CZ.en = 2; ef('buyu', 'ruzgar', nk(v, .6), { boy: 1.1 }); vurB(CZ, .25, 1.8); } },
    yarasa: { sn: 8, f(v, f) { halka(f, 1.4, '#b48aff'); halka(f, 2.6, '#8a5ae0'); halka(f, 3.6, '#6a3ac0'); vur(f, 3.6, .1, .3, null, 1); } },
    kartalp: { uc: 1, iz: 'tuy', f(v) { ef('patla', nk(v, .6), { tur: 'toz', boy: .8, renk: '#fff4e0' }); vur(v, 1.4, .4, .8); } },
    alevp: { iz: 'alev' },
    geceyildiz: { n: 6, f(v) { ef('isikSut', nk(v, 0), '#8aa8ff', { sure: .4, boy: 5, en: .35 }); ef('patla', nk(v, .5), { tur: 'yildiz', boy: 1.1, renk: '#a8c0ff' }); vur(v, 1.2, .7, .5); } },
    ejderkanatp: { uc: 1, f(v, f) { halka(f, 3.4, '#ffb03a'); ef('buyu', 'ates', nk(v, .5), { boy: 1.3 }); vur(f, 3.4, .5, 1.4, 'ates'); } },
    /* takım parçaları: tek başına da işe yarar */
    sv_zirh: { kalkan: 16, renk: '#ffb03a' }, sv_pelerin: { iz: 'alev' }, sv_baslik: { uc: 1, f(v) { ef('buyu', 'ates', nk(v, .5), { boy: 1.2 }); vur(v, 1.7, .5, .8, 'ates'); } },
    bu_zirh: { kalkan: 16, renk: '#d08aff' }, bu_pelerin: { iz: 'yildiz' }, bu_baslik: { n: 6, f(v) { for (const d of yakinlar(8, 2)) { ef('isikSut', nk(d, 0), '#e08aff', { sure: .35, boy: 5, en: .35 }); vur(d, .8, .5, .4); } } },
    ka_zirh: { kalkan: 16, renk: '#5ae8d8' }, ka_pelerin: { iz: 'tuy' }, ka_baslik: { uc: 1, f(v, f) { ef('buyu', 'ruzgar', nk(f, .5), { boy: 1.4 }); halka(f, 2.6, '#5ae8d8'); vur(f, 2.6, .45, 1.2); hizT = 1.5; } },
    /* tılsımlar */
    inci: { surekli: 25, f(v, f) { iyi(); } }, yonca: { oldu: 8, f(v, f) { ef('yaprak', nk(f, 1), { n: 8, renk: '#6fdc6a' }); if (!iyi() && window.GANIMET) GANIMET.para(v.x, v.z, 6); } },
    yayli: { ac: 1, f(v, f) { halka(f, 2.6, '#ff8a5a'); vur(f, 2.6, .4, 2.4, null, .5); } },
    simsekt: { n: 8, f(v) { ef('buyu', 'simsek', nk(v, .8), { boy: 1.3 }); vur(v, 1.4, 1.2, .4, 'simsek', .4); } },
    dis: { n: 6, f(v) { ef('kivilcim', nk(v, .7), { renk: '#ffffff', n: 8 }); ef('patla', nk(v, .7), { tur: 'ates', boy: .7 }); vur(v, .6, 1, .8); ses('vurAgir', { guc: .5 }); } },
    buzt: { uc: 1, f(v) { ef('buyu', 'buz', nk(v, .6), { boy: .8 }); if (v.sersemlet && !v.devMi) v.sersemlet(.8); else vur(v, .6, .1, 0, 'buz'); } }
  };
  const giyili = f => { const d = kayit().takili; for (const y of ['baslik', 'zirh', 'pelerin', 'tilsim']) { const i = IS[d[y]]; if (i) f(i, d[y]); } };
  const calis = (i, v) => { const f = F(); if (f && i.f) try { i.f(v || f, f); } catch (e) { MV.hata(e, 'eşya işi'); } };
  OLAY.on('vurus', q => { if (icte || !q || !q.v || !q.o || q.v.takim !== 'dusman' || q.o.kaynak !== F()) return; const y = ZAMAN.t - sonV > .12; if (y) sonV = ZAMAN.t; giyili((i, k) => { if (i.uc && y && (q.o.zincir === 3 || q.o.agir)) calis(i, q.v); if (i.n) { say[k] = (say[k] || 0) + 1; if (say[k] >= i.n) { say[k] = 0; calis(i, q.v); } } }); });
  OLAY.on('dusmanYenildi', q => { const v = q && (q.d || q); if (v) giyili((i, k) => { if (i.oldu) { say[k] = (say[k] || 0) + 1; if (say[k] >= i.oldu) { say[k] = 0; calis(i, v); } } }); });
  OLAY.on('oyuncuVuruldu', () => giyili(i => { if (i.ac) calis(i); })); OLAY.on('yetenek', () => giyili(i => { if (i.yet) calis(i); })); OLAY.on('sinif', () => { kayit(); });
  /* sedef zırh, takım zırhları: ilk vuruşu kabuk karşılar, sonra yeniden dolar */
  function sar() { const f = F(); if (!f || f._esyaSar || !f.vurul) return; f._esyaSar = 1; const as = f.vurul; f.vurul = function (o) { if (kalkan) { let c = null; giyili(i => { if (i.kalkan) c = i; }); if (c && /serbest|vurus/.test(f.durum) && f.can > 0 && !f.dokunulmaz && !(o && o.kaynak && o.kaynak.durum === 'yenildi')) { if (f.koru) f.koru(.9); kalkan = false; kalT = c.kalkan; halka(f, 1.9, c.renk); ef('patla', nk(f, .8), { tur: 'elmas', boy: 1.1, renk: c.renk }); ses('sek', { guc: 1 }); return false; } } return as.apply(f, arguments); }; }
  window.ESYA.isit = () => { if (!mantar) mantarKur(); mantar.visible = false; return [mantar]; };   // perde altında ısınır (MV.hiz.isin)
  KAYIP.sistem('esya', { sira: 32, guncelle(dt) {
    const f = F(); if (haber) { haber = 0; yaz(); OLAY.emit('takildi', { yuva: 'silah', e: E.takili('silah') }); } if (mantar) { manT += dt; mantar.visible = manT < 1.5; if (mantar.visible) { const s = MV.yum(0, .14, manT) * (1 - MV.yum(1.2, 1.5, manT)), h = manT < .5 ? 1 + .35 * Math.sin(manT * 24) * Math.exp(-6 * manT) : 1; mantar.scale.set(s / Math.sqrt(h), s * h, s / Math.sqrt(h)); } }
    if (!f || !window.SAVAS || !SAVAS.yakin || !/^(oyun|dev)$/.test(KAYIP.durumu)) return; sar(); const hz = f.hiz || 0;
    if (!kalkan && (kalT -= dt) <= 0) { kalkan = true; giyili(i => { if (i.kalkan) { halka(f, 1.2, i.renk); ef('kivilcim', nk(f, .8), { renk: i.renk, n: 6 }); } }); }
    if (hizT > 0) hizT -= dt; const t = E.toplam(); t.hiz = t._h + (hizT > 0 ? .15 : 0); izT -= dt; durT = hz < .4 ? durT + dt : 0;
    let y1 = null; giyili((i, k) => {
      if (i.sn) { sur[k] = (sur[k] === undefined ? 3 : sur[k]) - dt; if (sur[k] <= 0) { y1 = yakinlar(3, 1)[0]; if (y1) { sur[k] = i.sn; calis(i, y1); } else sur[k] = .4; } } if (i.surekli) { sur[k] = (sur[k] === undefined ? i.surekli : sur[k]) - dt; if (sur[k] <= 0) { sur[k] = i.surekli; calis(i); } }
      if (i.dur && durT > 2.5) { durT = -7; if (iyi()) ef('yaprak', nk(f, .9), { n: 10 }); }
      if (i.tos && hz > 3.6) for (const v of yakinlar(.75, 2)) if (!(tosl.get(v) > ZAMAN.t)) { if (tosl.size > 40) tosl.clear(); tosl.set(v, ZAMAN.t + 1.4); ef('patla', nk(v, .7), { tur: 'yildiz', boy: .7 }); ses('vurAgir', { guc: .6 }); vur(v, .5, .6, 2.2, null, .5); }
      if (i.iz && izT <= 0 && hz > 3) { izT = .13; if (i.iz === 'yaprak') ef('yaprak', nk(f, .3), { n: 1 }); else if (i.iz === 'tuy') ef('yaprak', nk(f, .45), { n: 1, renk: k[0] === 'k' && k[2] === '_' ? '#7af0e0' : '#fffaf0' }); else if (i.iz === 'yildiz') ef('kivilcim', nk(f, .25), { n: 2, boy: .45, renk: '#e8b0ff' }); else { izT = .3; vur(f, .8, .12, 0, 'ates'); } }
      if (i.iz === 'alev' && hz > 3) ef('buyuIz', 'alevIz', nk(f, .3), 'ates', BO);
    });
    /* pusula: gizli köşeye altın iz · fenerli baret: gizli yer uzaktan parıldar */
    if (t.gizli && (gizT -= dt) <= 0) { gizT = 1; const b = window.BOLUM && BOLUM.simdi; if (b && b.evre === 'gez') { let en = 20, h = null; for (const v of SAVAS.varliklar) if (v.gizli && v.takim === 'nesne' && v.can > 0) { const u = Math.hypot(v.x - f.x, v.z - f.z); if (u < en) { en = u; h = v; } } if (h) { ef('kivilcim', nk(h, .8), { n: 5, boy: .8, renk: '#ffd23a' }); if (t.tilsim === 'pusula' && en > 2.5 && b.izAkit) { b.izAkit(h.x, h.z, 3); gizT = 9; } } } }
    if (t.tilsim === 'ikiz') { a += dt * 3.2; ikT += dt; const v = ikT > .6; for (let i = 0; i < 2; i++) { const b = BIZ[i]; b.x = f.x + Math.sin(a + i * Math.PI) * 1.5; b.z = f.z + Math.cos(a + i * Math.PI) * 1.5; b.y = (f.y || 0) + .8 + Math.sin(a * 1.7 + i) * .15; ef('buyuIz', 'ikiz' + i, b, 'isik'); if (v) vur(b, .7, .2); } if (v) ikT = 0; }
  }, sifirla() { gizT = 3; hizT = 0; kalkan = true; for (const k in say) say[k] = 0; for (const k in sur) delete sur[k]; } });
  E.is = IS;
})();
