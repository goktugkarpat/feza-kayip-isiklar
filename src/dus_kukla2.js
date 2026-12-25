/* Taklitçi: aynadan çıkmış tahta Feza kuklası (Şapkalı Kale, yakın, orta). Feza savurunca yarım saniye sonra o da savurur; boşa savurursa iplerine dolanır. Sahibi: dusman3. */
(function () {
  'use strict';
  const sn = Math.sin, cs = Math.cos, PI = Math.PI, kis = MV.kis, S = SEKIL, P = { x: 0, y: 0, z: 0 };
  const don = (k, x, y, z, a) => { const r = k.rotation; r.x += (x - r.x) * a; r.y += (y - r.y) * a; r.z += (z - r.z) * a; };
  const TAHTA = ['#d08a4e', '#f2bd80'], PIRINC = ['#b9702a', '#ffd06a'], MAVI = ['#2350a8', '#4a8ef0'], KIRMIZI = ['#c22f3f', '#ff6a5a'];
  function parcalar() {
    const ip = (a, b) => ({ g: S.boru([a, b], .011, .011, { kes: 4, seg: 2 }), renk: '#fff2d0', tur: 'duz', cizgi: 0 }), eklem = (x, y, z, r) => ({ g: S.top(r, { seg: 6 }), konum: [x, y, z], renk: PIRINC, tur: 'metal', cizgi: 0 });
    const sac = [[0, 0], [.9, .5], [-.9, .5], [1.8, .2], [-1.8, .2]].map(([a, e]) => ({ g: S.yaprak(.34, .40, .9, { kalin: .5, seg: 4, uc: .55 }), M: new THREE.Matrix4().compose(new THREE.Vector3(sn(a) * .12, 1.60, cs(a) * .12 - .02), new THREE.Quaternion().setFromEuler(new THREE.Euler(1.25, a, 0, 'YXZ')), new THREE.Vector3(1, 1, 1)), renk: ['#5a3020', '#8a5030'], tur: 'tahta', cizgi: .8 }));
    return [
      { ad: 'govde', mil: [0, .44, 0], g: [{ g: S.tombul([[0, .40], [.27, .41], [.29, .50], [.22, .70], [0, .86]], 10), renk: MAVI, tur: 'tahta' }, { g: S.halka(.235, .042, { seg: 10, kes: 4 }), konum: [0, .60, 0], donme: [PI / 2, 0, 0], renk: ['#6a3a20', '#a86a3a'], tur: 'tahta' }, { g: S.top(.065, { seg: 6 }), konum: [0, .60, .235], renk: PIRINC, tur: 'metal', cizgi: 0 }, { g: S.halka(.17, .085, { seg: 10, kes: 5 }), konum: [0, .875, .01], donme: [PI / 2, 0, 0], renk: KIRMIZI, tur: 'kumas' }, { g: S.yaprak(.20, .34, .3, { kalin: .3, seg: 4 }), konum: [.12, .86, .15], donme: [PI - .35, 0, -.35], renk: KIRMIZI, tur: 'kumas' }] },
      { ad: 'bas', ust: 'govde', mil: [0, .92, 0], g: [{ tur: 'tahta', g: S.hamur([{ top: [0, 1.28, .02], r: [.385, .36, .35], renk: '#f2bd80' }, { top: [.385, 1.24, 0], r: [.07, .10, .08], cift: true, renk: '#e0a060', k: .06 }, { boya: [.25, 1.14, .28], r: .095, cift: true, renk: '#ff7a6a', sert: 1 }], { k: .1, n: 11, gecis: .3 }) },
        { g: S.tombul([[.33, 0], [.415, .03], [.36, .20], [.18, .33], [0, .36]], 12), konum: [0, 1.36, -.045], donme: [-.10, 0, 0], renk: ['#4a2818', '#9a5a34'], tur: 'tahta' }, ...sac.slice(0, 3), { g: S.top(.055, { seg: 7 }), konum: [0, 1.20, .385], renk: ['#d08a4e', '#ffd09a'], tur: 'parlak' },
        ...[1, -1].map(s => ({ g: S.kutu(.016, .13, .02, .006), konum: [s * .115, 1.045, .325], donme: [.45, 0, 0], renk: '#5a2c1c', tur: 'duz', cizgi: 0 }))] },
      { ad: 'kol', cift: true, ust: 'govde', mil: [.25, .80, 0], g: [eklem(.26, .80, 0, .085), { g: S.boru([[.30, .76, .02], [.40, .62, .06]], .068, .06, { kes: 7, seg: 3 }), renk: MAVI, tur: 'tahta' }] },
      { ad: 'on', cift: true, ust: 'kol', mil: [.42, .58, .07], g: [eklem(.42, .58, .07, .062), { g: S.boru([[.43, .56, .10], [.44, .52, .26]], .055, .052, { kes: 7, seg: 3 }), renk: TAHTA, tur: 'tahta' }, { g: S.top(.09, { seg: 7 }), konum: [.44, .52, .32], renk: TAHTA, tur: 'tahta' }] },
      { ad: 'kilic', ust: 'onR', mil: [-.44, .52, .32], g: [{ g: S.boru([[-.44, .52, .22], [-.44, .53, .46]], .038, .038, { kes: 6, seg: 2 }), renk: '#7a3f22', tur: 'tahta' }, { g: S.kutu(.30, .07, .07, .03), konum: [-.44, .53, .46], renk: PIRINC, tur: 'metal' }, { g: S.boru([[-.44, .53, .46], [-.44, .55, .90], [-.44, .53, 1.40]], .1, .1, { r: t => .105 * (1 - .28 * t) , yassi: .42, seg: 5, kes: 6, uc: .16, x: [1, 0, 0] }), renk: ['#d99a52', '#ffe0a0'], tur: 'tahta' }] },
      { ad: 'bacak', cift: true, mil: [.13, .42, 0], g: [eklem(.13, .42, 0, .08), { g: S.boru([[.13, .38, 0], [.14, .15, .01]], .075, .07, { kes: 7, seg: 3 }), renk: TAHTA, tur: 'tahta' }, { g: S.hamur([{ top: [.14, .075, .06], r: [.105, .08, .16] }], { n: 6 }), renk: KIRMIZI, tur: 'tahta' }] },
      { ad: 'hac', ust: 'govde', mil: [0, 1.68, 0], g: [{ g: S.tombul([[0, -.48], [.05, -.47], [.06, -.42], [.06, .42], [.05, .47], [0, .48]], 6, { keskin: 1 }), donme: [0, 0, PI / 2], konum: [0, 2.34, 0], renk: ['#8a4a8e', '#d8a0e8'], tur: 'tahta' }, { g: S.tombul([[0, -.30], [.05, -.29], [.06, -.24], [.06, .24], [.05, .29], [0, .30]], 6, { keskin: 1 }), donme: [PI / 2, 0, 0], konum: [0, 2.36, .02], renk: ['#8a4a8e', '#d8a0e8'], tur: 'tahta' }, { g: S.top(.075, { seg: 8 }), konum: [0, 2.43, .02], renk: PIRINC, tur: 'parlak' }, ip([0, 2.32, .02], [0, 1.70, 0]), ip([.42, 2.32, 0], [.40, 1.45, 0]), ip([-.42, 2.32, 0], [-.40, 1.45, 0])] },
      { ad: 'ipL', ust: 'hac', mil: [.42, 2.32, 0], g: ip([.42, 1.47, 0], [.44, .60, .30]) }, { ad: 'ipR', ust: 'hac', mil: [-.42, 2.32, 0], g: ip([-.42, 1.47, 0], [-.44, .60, .30]) },
      { ad: 'dola', ust: 'govde', mil: [0, .80, 0], g: [[.62, .30, .25], [.78, .29, -.3], [.98, .24, .2]].map(([y, r, e]) => ({ g: S.halka(r + .05, .020, { seg: 14, kes: 4 }), konum: [0, y, .02], donme: [PI / 2 + e, e * .5, 0], renk: '#fff2d0', tur: 'duz', cizgi: 0 })) }];
  }
  let sonD = '', sonN = null, savurT = -9; // Feza'nın son savuruşu (bütün kuklalar ortak bakar)
  function izle() { const d = OYUNCU.durum, n = OYUNCU.vurus || OYUNCU.vurusNo || null; if (d === 'vurus' && (sonD !== 'vurus' || n !== sonN)) savurT = ZAMAN.t; sonD = d; sonN = n; }
  const savur = { uyari: .5, sure: .34, isaret: { tur: 'yay', r: 2.0, aci: 2.4 },
    yap(d, p, dt) { const o = d.olcek > 1 ? 1.2 : 1; if (d.ilk) { SAVAS.ses('savur', { guc: .7, hiz: .85 }); if (SAVAS.hilal) SAVAS.hilal({ x: d.x, y: d.y, z: d.z, yon: d.yon, r: 2.0 * o, aci: 2.4, renk: '#e0a8ff', h: .7, sure: .28 }); } if (p < .5) d.ileri(3.2, dt); if (!d.vurdu && p < .75) d.vurdu = d.vurKutu({ bicim: { tur: 'yay', x: d.x, z: d.z, yon: d.yon, r: 2.0 * o, aci: 2.4 }, itme: .9 }) > 0; if (p >= 1) d.dol3 = !d.vurdu; },
    acikta(d) { if (!d.dol3 && d.acikSn > .6) d.acikSn = .6; } };
  DUSMAN.tanim('kukla2', {
    can: 175, hiz: 2.9, r: .48, boy: 1.7, agir: .15, sinif: 'yakin', mesafe: 1.7, renkPuf: '#e8c0ff', parca: 'odun', parcaRenk: '#e0a060', ses: 'vurAhsap', tacY: 1.0,
    kur(d) { d.kk = KUKLA.kur({ ad: 'kukla2', kontur: 3, isl: .35, nefes: .4, parcalar, yuz: { ust: 'bas', goz: [[.155, 1.265, .275], .122], egim: .28, acik: .16, cukur: .5, ag: [0, 1.075, .345], agEn: .125, agEgim: .1, tur: 'kurnaz', iris: '#7a3ad0', ten: '#ffd09a', kasRenk: '#4a2414', kasKalin: 1.2, dis: true, gulus: .9 } }); d.grup.add(d.kk.grup); },
    basla(d) { d.kk.sifirla(); d.f3 = d.rnd() * 6; d.dol3 = false; d.dk3 = 0; d.sv3 = savurT; },
    canlan(d, dt) {
      izle(); const k = d.kk, p = k.p, y = k.yuz, a = 1 - Math.exp(-18 * dt), h = d.hizO || 0, dr = d.durum, q = d.p; d.f3 += dt * (3 + 8 * h); const f = d.f3, s = sn(f);
      let gx = 0, gy = 0, gz = .04 * s, yk = 0, bx = -.24, by = 0, bz = .06 * sn(f * .5), bl = 0, br = 0, kLx = 0, kLz = 0, kRx = 0, kRy = 0, kRz = 0, oR = 0, oL = 0, hy = 0, hz = .10 * sn(f * .8), hx = 0, dl = 0, ser = a;
      if (h > .1) { bl = .95 * s * h; br = -bl; kLx = -.9 * s * h; kRx = .5 * s * h; yk = Math.abs(cs(f)) * .16 * h; gz = .12 * s * h; hz = -.22 * s * h; bz = -.14 * s * h; } // iplerinden sallana sallana
      else { kLx = -.5 - .15 * s; oL = -.4; }
      if (dr === 'uyari') { const v = 1 - Math.pow(1 - q, 2); gy = -.75 * v; kRx = -1.9 * v; kRz = -.5 * v; oR = -.5 * v; kLx = .7 * v; gx = -.10 * v; by = .6 * v; br = .4 * v; bl = -.3 * v; yk = .08 * v; hz = .25 * v; y.hal('hinzir'); }
      else if (dr === 'saldiri') { const v = kis(q / .5, 0, 1), e = v * (2 - v); gy = -.8 + 1.9 * e; kRx = -1.5 + .2 * e; kRz = -.5 + .4 * e; by = -gy * .5; bl = .6 * e; br = -.5 * e; gx = .06; hz = -.3; ser = Math.min(1, dt * 42); y.hal('bagir'); }
      else if (dr === 'acik' && d.dol3) { dl = q < .92 ? 1 : 0; if (q < .35) d.dk3 += dt * 16 * (1 - q * 1.8); else { d.dk3 = SAVAS.sar(d.dk3); d.dk3 -= d.dk3 * Math.min(1, dt * 8); } hy = -.62; hz = .5 + .06 * sn(d.t * 7); hx = -.3; kLx = -.9 + .25 * sn(d.t * 15); kRx = -.9 - .25 * sn(d.t * 15); kLz = .9; kRz = -.9; bl = .5 * sn(d.t * 12) + .25; br = -.5 * sn(d.t * 12) - .25; gz = .20 * sn(d.t * 7); bx = -.05; bz = .3 * sn(d.t * 6); y.hal('sersem'); } // döne döne kendi iplerine sarılır
      else if (dr === 'acik') { y.hal('sevinc'); kRx = -2.2; yk = .1 * Math.abs(sn(d.t * 14)); }
      else if (dr === 'sersem') { gz = .2 * sn(d.t * 8); bz = .3 * sn(d.t * 8 + 1); kLx = kRx = .3 * sn(d.t * 13); hz = .3 * sn(d.t * 5); y.hal(d.sersemSn > .4 ? 'sersem' : 'saskin'); }
      else if (dr === 'yenildi') { y.hal(d.puf ? 'sevinc' : 'saskin'); kLx = -2.4 + .4 * sn(d.t * 22); kRx = -2.0; hy = .5 * Math.min(1, d.t * 2); }
      else { y.hal('dur'); y.agiz(.12); const w = SAVAS.sar(d.hedef.yon - d.yon); by = kis(w, -.6, .6) * .7; y.bak(kis(w, -1, 1) * .7, .12); }
      if (!(dr === 'acik' && d.dol3)) { d.dk3 = SAVAS.sar(d.dk3); d.dk3 -= d.dk3 * Math.min(1, dt * 9); }
      const G = p.govde, r = G.rotation; r.order = 'YXZ'; d.gy3 = (d.gy3 || 0) + (gy - (d.gy3 || 0)) * ser; r.x += (gx - r.x) * ser; r.z += (gz - r.z) * ser; r.y = d.gy3 + d.dk3; G.position.y = .44 + yk; don(p.bas, bx, by, bz, a); don(p.kolL, kLx, 0, kLz, ser); don(p.kolR, kRx, kRy, kRz, ser); don(p.onL, oL, 0, 0, a); don(p.onR, oR, 0, 0, ser); p.bacakL.position.y = p.bacakR.position.y = .42 + yk; don(p.bacakL, bl, 0, 0, a); don(p.bacakR, br, 0, 0, a);
      const H = p.hac, i = H.userData.ilk; H.position.y += (i.y + hy + .03 * s - H.position.y) * a; don(H, hx, 0, hz, a); don(p.ipL, kLx * .28, 0, 0, a); don(p.ipR, kRx * .28, 0, 0, a); const v = Math.max(.001, p.dola.scale.x + (dl - p.dola.scale.x) * Math.min(1, dt * 12)); p.dola.scale.setScalar(v); // ip halkaları yalnız dolanınca görünür
      const iz = dr === 'yenildi' || dl ? .001 : 1; p.ipL.scale.setScalar(iz); p.ipR.scale.setScalar(kRx < -1 ? .001 : iz);
    },
    saldirilar: [Object.assign({ ad: 'taklit', menzil: [0, 3.6], acik: 1.6, bekle: .35, agirlik: 6, kosul: d => savurT > d.sv3 && ZAMAN.t - savurT < .6, basla(d) { d.sv3 = savurT; d.dol3 = false; } }, savur),
      Object.assign({ ad: 'kendi', menzil: [0, 2.3], acik: 1.6, bekle: 4.2, basla(d) { d.dol3 = false; } }, savur, { uyari: .85 })],
    vuruldu(d) { d.sv3 = Math.max(d.sv3, savurT - .01); },
    dost: { hal: 'el' }
  });
})();
