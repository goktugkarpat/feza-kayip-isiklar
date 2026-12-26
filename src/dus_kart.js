/* Kart Asker: iskambil gövdeli, tüy sorguçlu, uygun adım (Kayıp Kütüphane, yakın, küçük, 5'li sıra). Sıra hâlinde mızrak dürter; uçtaki vurulunca domino gibi devrilirler. Sahibi: dusman3. */
(function () {
  'use strict';
  const sn = Math.sin, cs = Math.cos, PI = Math.PI, kis = MV.kis, S = SEKIL, P = { x: 0, y: 0, z: 0 };
  const don = (k, x, y, z, a) => { const r = k.rotation; r.x += (x - r.x) * a; r.y += (y - r.y) * a; r.z += (z - r.z) * a; };
  const ALTIN = ['#d98a2a', '#ffd766'], TAKIM = ['#e8364f', '#3f7fe8', '#8a4fd8', '#2fa86a']; let SIRA = 0;
  function parcalar() {
    const uc = S.birlestir([{ g: S.koni(.165, .26, { yassi: .5, seg: 3, kes: 8, uc: .15 }), konum: [0, 1.60, .30] }, ...[1, -1].map(s => ({ g: S.top(.115, { seg: 8, z: .62 }), konum: [s * .088, 1.575, .30] }))]);
    return [
      { ad: 'kok', mil: [0, 0, 0] },
      { ad: 'govde', ust: 'kok', mil: [0, .26, 0], g: [{ g: S.kutu(.92, 1.10, .13, .10, { bom: .5, seg: 2 }), konum: [0, .82, 0], renk: '#fff6e2', tur: 'duz' }] },
      { ad: 'mig', ust: 'govde', mil: [0, 1.32, 0], g: [
        { g: S.tombul([[.0, 0], [.24, 0], [.27, .03], [.24, .09], [.20, .16], [.11, .22], [0, .24]], 14), konum: [0, 1.36, -.05], renk: ['#7d8cc0', '#e6eeff'], tur: 'metal' }, { g: S.halka(.255, .038, { seg: 14, kes: 5 }), konum: [0, 1.385, -.05], donme: [PI / 2, 0, 0], renk: ALTIN, tur: 'metal' }] },
      { ad: 'tuy', ust: 'mig', mil: [0, 1.58, 0], yay: { uc: [0, .3, -.15], sert: 60, sonum: 6, sallan: .06 }, g: [0, 1, 2].map(i => ({ g: S.yaprak(.24 - i * .02, .50 - i * .07, 1.3, { kalin: .5, seg: 5, uc: .6 }), konum: [0, 1.57 - i * .03, .03 - i * .10], donme: [-.10 - i * .55, PI, 0], renk: ['#8a008a', '#8a008a'], tur: 'yaprak' })) },
      { ad: 'kol', cift: true, ust: 'govde', mil: [.44, .92, .02], g: [{ g: S.boru([[.43, .92, .02], [.56, .78, .10], [.52, .70, .26]], .062, .055, { kes: 7, seg: 5 }), renk: '#8a008a', tur: 'kumas' }, { g: S.top(.095, { seg: 8 }), konum: [.52, .70, .30], renk: ['#dfe4f4', '#ffffff'] }, { g: S.halka(.062, .026, { seg: 8, kes: 4 }), konum: [.525, .70, .21], renk: ALTIN, tur: 'metal', cizgi: .5 }] },
      { ad: 'mizrak', ust: 'kolR', mil: [-.52, .70, .30], g: [{ g: S.boru([[-.52, .10, .30], [-.52, .80, .30], [-.52, 1.46, .30]], .036, .036, { kes: 6, seg: 3 }), renk: ['#8a4a2a', '#d99a5a'], tur: 'tahta' }, { g: uc, konum: [-.52, 0, 0], olcek: 1, renk: ['#f0a83a', '#ffe48a'], tur: 'metal' }, { g: S.halka(.05, .025, { seg: 8, kes: 4 }), konum: [-.52, 1.42, .30], donme: [PI / 2, 0, 0], renk: '#8a008a', cizgi: .5 }] },
      { ad: 'ayak', cift: true, ust: 'kok', mil: [.19, .30, 0], g: [{ g: S.boru([[.19, .34, 0], [.20, .14, .01]], .075, .085, { kes: 7, seg: 3 }), renk: '#8a008a' }, { g: S.hamur([{ top: [.20, .075, .08], r: [.115, .08, .17] }, { kap: [[.20, .15, .01], [.20, .08, .01]], r: .10 }], { k: .06, n: 6 }), renk: ['#2a2450', '#5a5490'], tur: 'parlak' }] }];
  }
  /* kartın ön yüzü: altın kenar, ortada büyük simge, köşelerde minik simge. macenta parçalar askerin takım rengine boyanır */
  const BAS = `float simge(vec2 q,float r,float t){ q/=r; if(t<.5){ q.x=abs(q.x); q.y=-q.y+.10; float d=min(length(q-vec2(.42,-.30))-.50,max(max(q.x*.80+q.y*.60-.62,-q.y-.35),-1.)); return d*r; }
      if(t<1.5){ float a=atan(q.x,q.y), k=6.28318/5.; a=mod(a+k*.5,k)-k*.5; vec2 e=length(q)*vec2(abs(sin(a)),cos(a)); return (e.y*.62+e.x*.95-.60)*r*.9; }
      if(t<2.5) return max(length(q)-.88,.72-length(q-vec2(.42,.26)))*r; q.x=abs(q.x); float d=min(length(q-vec2(0.,.42))-.42,length(q-vec2(.44,-.12))-.42); return min(d,max(q.x-.13-.12*max(-q.y-.3,0.),abs(q.y+.45)-.42))*r; }`;
  const DESEN = `if(c.r>.10&&c.g<c.r*.16&&abs(c.r-c.b)<c.r*.24) { float m=c.r*4.; c=uTk*(.72+.5*m*smoothstep(-.4,1.,vNo.y+.6)); }
    if(id>10.5&&id<11.5&&p.y<1.42){ duz=.30; isl=.35; vec2 q=p.xy-vec2(0.,.82); vec2 b=abs(q)-vec2(.46,.55)+.12; float d=length(max(b,0.))+min(max(b.x,b.y),0.)-.12; float gb=1.-ks(-.055,d); c=mix(R(226,150,46),R(255,248,230),gb); c=mix(c,R(255,214,104),step(.5,1.-gb)*smoothstep(-.2,.6,vN.y)); c=mix(c,uTk,(1.-ks(.010,abs(d+.085)))*.8);
      if(vNo.z>0.){ float s=simge(q-vec2(0.,-.335),.145,uSi); s=min(s,simge(vec2(q.x+.33,q.y-.42),.055,uSi)); s=min(s,simge(vec2(.33-q.x,-.42-q.y),.055,uSi)); c=mix(c,mix(uTk*.8,uTk*1.15,smoothstep(-.6,.0,q.y)),1.-ks(0.,s)); }
      else { float w=abs(fract((q.x+q.y)*4.)-.5)+abs(fract((q.x-q.y)*4.)-.5); c=mix(c,mix(uTk*.75,uTk*1.2,ks(.5,w)),step(d,-.10)); } }`;
  const L = () => DUSMAN.canli, K = []; let sonKare = -1, yonS = 0, mx = 0, mz = 0, yw = 1;
  function dizil() { // sırayı kare başına bir kez kur
    if (sonKare === ZAMAN.t) return; const ilk = ZAMAN.t - sonKare > 1; sonKare = ZAMAN.t; K.length = 0; const C = L(); let ax = 0, az = 0; for (let i = 0; i < C.length; i++) if (C[i].tur === 'kart' && C[i].uyanik && C[i].durum !== 'dogus') { K.push(C[i]); ax += C[i].x; az += C[i].z; } if (!K.length) return; ax /= K.length; az /= K.length;
    const hx = OYUNCU.x, hz = OYUNCU.z, y = Math.atan2(ax - hx, az - hz); if (ilk) yonS = y; yonS = SAVAS.sar(yonS + kis(SAVAS.sar(y - yonS), -1, 1) * ZAMAN.dt * .8 + sn(ZAMAN.t * .35) * .10 * ZAMAN.dt); const m = 3.0 + .35 * sn(ZAMAN.t * .9); mx = hx + sn(yonS) * m; mz = hz + cs(yonS) * m;
    const ux = cs(yonS), uz = -sn(yonS); K.sort((a, b) => (a.x - b.x) * ux + (a.z - b.z) * uz); K.forEach((d, i) => { d.no3 = i; }); yw = ux;
  }
  function devir(d, sn3, yon) { d.dus3 = Math.max(d.dus3, .001); d.dusS3 = sn3; d.dusY3 = yon; }
  /* unutma sisi: ayaktan yükselen mor pus + yanıp sönen küçük yıldızlar; yenilince (kendini hatırlayınca) dağılır */
  const SIS = 'float bs=smoothstep(0.94,.0,p.y+gr(vec2(p.x*3.+p.z*2.,p.y*2.-uBt))*.36)*uBuyu; c=mix(c,mix(c*vec3(.70,.56,1.)+vec3(.08,.02,.16),vec3(.36,.20,.74),.45),bs*.75); { vec2 sg=vec2(p.x+p.z*.7,p.y-uBt*.10)*8., sh=floor(sg), sf=fract(sg)-.5; float sr=hs(sh), st=max(0.,sin(uBt*7.+sr*40.)), sy=(1.-ks(0.,abs(sf.x)*abs(sf.y)*16.+length(sf)*.8-.44*st))*step(.66,sr)*uBuyu*smoothstep(1.72,0.52,p.y); c=mix(c,vec3(.95,.84,1.),sy); duz=max(duz,sy); }', SP = { x: 0, y: 0, z: 0 };
  const sisU = u => Object.assign(u || {}, { uBuyu: { value: 1 }, uBt: { value: 0 } });
  function sis(d, dt) { const u = d.kk.u, yen = d.durum === 'yenildi'; u.uBt.value = (u.uBt.value + dt * .5) % 50; u.uBuyu.value += ((yen ? 0 : 1) - u.uBuyu.value) * (1 - Math.exp(-6 * dt)); if (!yen && window.EFEKT && EFEKT.kivilcim && (d.sisT = (d.sisT || .6) - dt) < 0) { d.sisT = .9 + d.rnd() * .9; const a = d.rnd() * 6.28, r = d.r * d.olcek; SP.x = d.x + Math.sin(a) * r; SP.z = d.z + Math.cos(a) * r; SP.y = (d.y || 0) + d.boy * d.olcek * (.3 + d.rnd() * .6); EFEKT.kivilcim(SP, { n: 1, boy: .2, renk: '#c79bff' }); } }
  DUSMAN.tanim('kart', {
    can: 100, hiz: 2.7, r: .46, boy: 1.6, agir: .05, sinif: 'yakin', mesafe: 2.4, renkPuf: '#c39bff', parca: 'kart', tacY: 1.05,
    kur(d) { d.u3 = sisU({ uTk: { value: new THREE.Color() }, uSi: { value: 0 } }); d.kk = KUKLA.kur({ ad: 'kart', kontur: 3, isl: .3, u: d.u3, bas: BAS, desen: DESEN + SIS, parcalar,
      yuz: { ust: 'govde', goz: [[.165, 1.045, .045], .160], egim: .22, acik: .06, cukur: .55, ag: [0, .800, .095], agEn: .135, agEgim: 0, tur: 'saf', iris: '#3f62c8', ten: '#ffe6c4', kas: false, kasRenk: '#7a4a78', kasEn: .74, kasYuk: .22, kasKalin: .85, yanak: [[.31, .87, .08], .095], gulus: .7 } }); d.grup.add(d.kk.grup); },
    basla(d) { d.kk.sifirla(); const i = SIRA++ % 4; d.u3.uSi.value = i; d.u3.uTk.value.set(TAKIM[i]); d.f3 = 0; d.dus3 = 0; d.dusS3 = 0; d.gec3 = 0; d.no3 = 0; d.dusY3 = 0; },
    gez(d, dt) { dizil(); const n = K.length, i = d.no3 - (n - 1) / 2, x = mx + cs(yonS) * i * 1.08, z = mz - sn(yonS) * i * 1.08, u = Math.hypot(x - d.x, z - d.z); d.git(x, z, u > 2.5 ? 3.6 : 2.7); d.don(u > 1.6 ? Math.atan2(d.hvx, d.hvz) : yonS + PI, 9); },
    canlan(d, dt) {
      sis(d, dt); const k = d.kk, p = k.p, y = k.yuz, a = 1 - Math.exp(-18 * dt), h = d.hizO || 0, dr = d.durum, q = d.p, f = ZAMAN.t * 9; // uygun adım: hepsi aynı saatte
      if (d.gec3 > 0 && (d.gec3 -= dt) <= 0) { d.sersemlet(2); devir(d, 2, d.dusY3); d.ezik = .3; P.x = d.x; P.y = d.y + .1; P.z = d.z; if (window.EFEKT) EFEKT.toz(P, { n: 5, boy: .3 }); SAVAS.ses('vurAhsap', { guc: .6, hiz: 1 + d.no3 * .09 }); }
      let gx = 0, gz = 0, gy = 0, ay = 0, kl = 0, kr = 0, mz3 = 0, mr = 0, by = 0, yt = 0, klz = 0;
      if (d.dusS3 > 0) { d.dusS3 -= dt; if (d.dusS3 > .28) yt = 1; if (dr === 'yenildi') d.dusS3 = 0; }
      d.dus3 += ((yt ? 1 : 0) - d.dus3) * Math.min(1, dt * (yt ? 13 : 9)); const Y = d.dus3;
      if (dr === 'uyari') { gx = -.16 * q; mr = 1.42 * kis(q * 2.4, 0, 1); mz3 = -.42 * q; kr = .25 * q; by = -.35 * q; gz = .025 * sn(d.t * 40) * q; y.hal('saskin'); }
      else if (dr === 'saldiri') { const v = q < .3 ? q / .3 : 1 - (q - .3) / .7 * .6; mr = 1.5; mz3 = .85 * v; gx = .13 * v; by = .30 * v; ay = .55 * v; y.hal('mutlu').kas(.7).agiz(.95); }
      else if (dr === 'acik') { mr = 1.5 + .25 * q; gx = .02 + .04 * sn(d.t * 11); kr = .3; mz3 = .15; kl = .4; y.hal('yorgun'); y.agiz(.35 + .2 * sn(d.t * 10)); }
      else if (dr === 'sersem') { y.hal(d.dusS3 > 0 || d.sersemSn > .4 ? 'sersem' : 'saskin'); gz = Y > .5 ? 0 : .15 * sn(d.t * 9); kl = -1.1 * Y + .5 * sn(d.t * 14) * Y; kr = kl * .6; ay = .5 * sn(d.t * 12) * Y; }
      else if (dr === 'yenildi') { y.hal(d.puf ? 'sevinc' : 'saskin'); kl = d.puf ? -.5 : -1; klz = d.puf ? 1.5 + .55 * sn(d.t * 15) : 0; gz = d.puf ? .08 * sn(d.t * 7.5) : 0; }
      else { const w = Math.max(h, .35), s = sn(f); ay = .75 * s * w; gy = Math.abs(cs(f)) * .07 * w; gz = .07 * s * w; kl = -.6 * s * w; y.hal('dur').kas(.45); y.bak(0, .12); }
      don(p.kok, -1.42 * Y, 0, .10 * sn(ZAMAN.t * 9) * Y, 1); p.kok.position.y = .13 * Y; if (Y > .02) p.kok.position.z = .55 * Y; else p.kok.position.z = 0; // sırtüstü serilir
      don(p.govde, gx - .10, by, gz, a); p.govde.position.y = .26 + gy; don(p.kolL, kl, 0, klz, a); don(p.kolR, kr, 0, 0, a); don(p.mizrak, mr, 0, 0, a); const m = p.mizrak.position, mi = p.mizrak.userData.ilk; m.z += (mi.z + mz3 - m.z) * Math.min(1, dt * 26); don(p.ayakL, ay, 0, 0, a); don(p.ayakR, -ay, 0, 0, a);
    },
    saldirilar: [{ ad: 'durt', menzil: [0, 3.7], uyari: .9, sure: .42, acik: 1.35, bekle: 2.2, isaret: { tur: 'cizgi', boy: 3, en: .8 }, kosul: d => !(d.gec3 > 0),
      basla(d) { if (d.bas3) return; dizil(); d.bir3 = K.length > 1; if (d.bir3) d.yon = yonS + PI; const M = DUSMAN.MOTOR; for (let i = 0; i < K.length; i++) { const e = K[i]; if (e !== d && e.durum === 'gez' && !(e.gec3 > 0) && Math.abs(e.no3 - d.no3) <= 2 && Math.hypot(e.x - d.x, e.z - d.z) < 2.9) { e.bas3 = true; e.bir3 = true; e.yon = d.yon; M.basla(e, d.s); e.bas3 = false; } } }, // sıra birlikte dürter
      don: 0, uyar(d, p, dt) { if (!d.bir3 && p < .7) d.don(d.hedef.yon, 4); }, yap(d, p, dt) { if (p < .3) d.ileri(2.4, dt); if (!d.vurdu && p < .6) d.vurdu = d.vurKutu({ bicim: { tur: 'cizgi', x: d.x, z: d.z, yon: d.yon, boy: 3.0 * (d.olcek > 1 ? 1.2 : 1), en: .7 }, itme: .8 }) > 0; } },
    { ad: 'kalkan', menzil: [0, 1.5], uyari: .75, sure: .36, acik: 1.3, bekle: 2.6, isaret: { tur: 'daire', r: 1.35 }, // dibine gireni gövdesiyle iter
      yap(d, p, dt) { if (p < .5) d.ileri(2.2, dt); if (!d.vurdu) d.vurdu = d.vurKutu({ bicim: { tur: 'daire', x: d.x, z: d.z, r: 1.3 }, itme: 1.5 }) > 0; } }],
    vuruldu(d, o) {
      if (d.durum === 'sersem' || d.seckin || d.gec3 > 0) return; dizil(); const i = K.indexOf(d), n = K.length; if (i < 0 || n < 3 || i > 0 && i < n - 1) return; // uçtaki: domino
      const s = i === 0 ? 1 : -1; let son = d; for (let j = i + s, t = 1; j >= 0 && j < n; j += s, t++) { const e = K[j]; if (Math.hypot(e.x - son.x, e.z - son.z) > 1.9 || e.durum === 'sersem') break; e.gec3 = .14 * t; e.dusY3 = o.yon; son = e; }
      if (son !== d) { o.sersem = 2; devir(d, 2, o.yon); }
    },
    dost: { hal: 'el' }, el() { }
  });
})();
