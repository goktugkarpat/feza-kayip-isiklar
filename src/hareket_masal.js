/* Masal hareketleri (Feza; öteki insanlar da oynayabilir). Sahibi: uyanis. HAREKET.ekle ile iki adla kayıtlıdır: 'uzat' ve 'sv_uzat' (k.anim('uzat') ya da k.oynat('uzat')).
   uzat 1 sn → bekler: kılıcı iki avucunun üstünde yatırıp uzatır, yukarı bakar · egilfeza 1.5 sn → bekler: tek dizinin üstüne çöker, kılıç önünde dik, başını eğer
   avuc 1 sn → bekler: iki avucunu birleştirip açar, içine bakar (v.bak: 0..1 yukarı bakış) · bin 1.3 sn → bekler: çömelir, sıçrar, ata biner gibi oturur (yolu sahne taşır), sonra 'tutun'a geç
   tutun döngü: sırtta oturur, öne tutunur (v.yat -1..1 dönüşte yatma, v.tek 1: bir eli havada) · uc döngü: havada süzülür (v.uzat 1: bir elini ileri uzatır, v.hiz 0..1)
   uyu döngü: sırtüstü, elleri karnında uyur · uyan 3.2 sn → bekler: doğrulur, gözünü ovar, gerinir, oturur (v.gerin:0 gerinmez) */
(function () {
  'use strict';
  const H = window.HAREKET; if (!H || H.liste.uzat) return;
  const PI = Math.PI, TAU = PI * 2, sin = Math.sin, cos = Math.cos, abs = Math.abs, kar = (a, b, t) => a + (b - a) * t, yum = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
  const sol = (h, x, y, z) => { h.lx = x; h.ly = y; h.lz = z; }, sag = (h, x, y, z) => { h.rx = x; h.ry = y; h.rz = z; }, uc = (h, x, y, z) => { h.wx = x; h.wy = y; h.wz = z; };
  const bas = (h, k) => { const d = h.ky * k.boy / (k.bacakM || k.boy * .25); h.aly -= d; h.ary -= d; };                                  // çömelirken ayaklar yerde kalsın
  const otur = (h, k, a) => { h.ky += (.12 - (k.kalcaY / k.boy || .3) - h.ky) * a; };                                                       // kalça yere iner
  const kat = (d, a, b) => [kar(d[0], a, b), 0];
  function ekle(ad, o, f) { const t = Object.assign({ hile: false, tam: true, gec: .2 }, o, { f }); H.ekle(ad, t); H.ekle('sv_' + ad, t); }

  ekle('uzat', { sure: 1, tut: true }, (h, p, t, v, k) => {
    const a = yum(0, .55, t), b = yum(.45, 1, t), n = sin(k.zaman * 2.3); h.ky = -.03 * sin(PI * yum(0, .8, t)) - .010 + .004 * n; bas(h, k); h.alx = .13; h.arx = -.13; h.alz = .10 * b; h.arz = -.08 * b;
    sag(h, kar(.42, .34, a), kar(-.5, .02, a) + .10 * b + .012 * n, kar(.35, .60, a) + .22 * b); sol(h, kar(.40, .30, a), kar(-.62, .02, a) + .10 * b + .012 * n, kar(.30, .60, a) + .22 * b); uc(h, kar(0, -1, a), kar(1, .05, a), kar(.3, .05, a));
    h.gpit = .07 * b; h.bpit = -.30 * b; h.gul = .5 + .4 * b; h.kas = .4 * b; h.yanak = .5; h.cene = .12 * b; h.sert = 1;
  });
  ekle('egilfeza', { sure: 1.5, tut: true, gec: .24 }, (h, p, t, v, k) => {
    const a = yum(0, .75, t), b = yum(.65, 1.4, t), n = sin(k.zaman * 1.9); h.ky = -.118 * a + .003 * n; bas(h, k); h.alx = .12; h.arx = -.12; h.alz = .50 * a; h.arz = -.46 * a; h.arp = .95 * a; h.kz = .02 * a;
    sag(h, kar(.42, .06, a), kar(-.5, -.16, a), kar(.35, .60, a)); sol(h, kar(.40, .02, a), kar(-.62, -.06, a), kar(.30, .62, a)); uc(h, 0, 1, kar(.3, .06, a)); h.gpit = .10 * a + .20 * b; h.bpit = .06 * a + .36 * b; h.kirp = .92 * b * (1 - .0 * n); h.gul = .4 + .5 * b; h.yanak = .5; h.sert = 1;
  });
  ekle('avuc', { sure: 1, tut: true }, (h, p, t, v, k) => {
    const a = yum(0, .5, t), b = yum(.4, 1, t), n = sin(k.zaman * 2.2), y = v.bak || 0; h.ky = -.012 + .005 * n; h.alx = .11; h.arx = -.11; sag(h, kar(.3, .06, a) + .10 * b, kar(-.7, -.12, a) + .04 * b + .012 * n, kar(.25, .62, a)); sol(h, kar(.3, .06, a) + .10 * b, kar(-.7, -.12, a) + .04 * b + .012 * n, kar(.25, .62, a)); h.lb = h.rb = -1.2 * b;
    h.gpit = .10 * a; h.bpit = kar(.30, -.28, y) * a; h.gul = .5 + .5 * b; h.kas = .7 * b; h.cene = .16 * b; h.yanak = .7 * b; h.sert = 1;
  });
  const binek = (h, k, t, y, tek) => { const n = sin(t * TAU / 1.6); h.ky = -.05 + .010 * n; h.alx = .62; h.arx = -.62; h.aly = -.62; h.ary = -.62; h.alz = h.arz = .42; h.alp = h.arp = .25; h.gpit = .20 + .02 * n; h.bpit = -.24 - .02 * n; h.rol = .22 * y; h.brol = -.14 * y; sol(h, .16, -.40 + .02 * n, .66); if (tek > .01) sag(h, kar(.16, .55, tek), kar(-.40, .86, tek) + .05 * n, kar(.66, .22, tek)); else sag(h, .16, -.40 + .02 * n, .66); uc(h, kar(.2, .3, tek), kar(.55, 1, tek), kar(-.6, .1, tek)); h.gul = .85; h.kas = .5; h.cene = .22; h.yanak = .6; h.sert = 1; };
  ekle('bin', { sure: 1.3, tut: true, gec: .14, uzay: true }, (h, p, t, v, k) => {
    const c = yum(0, .28, t) * (1 - yum(.30, .46, t)), s = yum(.34, .62, t), i = yum(.80, 1.12, t); binek(h, k, t, 0, 0); const q = 1 - i; h.ky = kar(-.09 * c + .10 * sin(PI * yum(.32, 1.05, t)), h.ky, i); h.alx = kar(.13, h.alx, Math.max(s * .7, i)); h.arx = kar(-.13, h.arx, Math.max(s * .9, i)); h.aly = kar(-1 + .24 * c, h.aly, s); h.ary = kar(-1 + .24 * c, h.ary, s); h.alz = kar(0, h.alz, s); h.arz = kar(0, h.arz, s);
    h.gpit = kar(.45 * c, h.gpit, i); h.bpit = kar(-.2 * c - .1, h.bpit, i); const e = sin(PI * yum(.28, 1.0, t)); h.ly += 1.15 * e * q; h.ry += 1.15 * e * q; h.lx += .25 * e; h.rx += .25 * e; h.ez = -.10 * c + .10 * e * q - .08 * sin(PI * yum(.95, 1.3, t));
  });
  ekle('tutun', { sure: 1.6, dongu: true, gec: .25, uzay: true }, (h, p, t, v, k) => binek(h, k, t, v.yat || 0, v.tek || 0));
  ekle('uc', { sure: 2.4, dongu: true, gec: .4, uzay: true }, (h, p, t, v) => {
    const s = sin(p * TAU), u = v.uzat || 0, z = v.hiz === undefined ? .5 : v.hiz; h.ky = .03 * s; h.pit = .10 + .75 * z; h.bpit = -.16 - .62 * z; sol(h, kar(.72, .20, u), kar(-.18, .55, u) + .04 * s, kar(-.10, .55, u)); sag(h, .72, -.20 - .04 * s, -.12); uc(h, .5, .1, -.85); h.alx = .15; h.arx = -.13; h.aly = -.95; h.ary = -.84; h.alz = -.20 + .06 * s; h.arz = -.10 - .06 * s; h.alp = .75; h.arp = .85; h.gul = .8; h.kas = .5; h.cene = .15; h.yanak = .5; h.sert = 1;
  });
  const yatar = (h, k, a) => { otur(h, k, a); h.pit = -PI / 2 * a; h.gpit = .05 * a; h.bpit = .16 * a; h.aly = -1; h.ary = -1; h.alx = .11; h.arx = -.11; h.alz = h.arz = .03; h.alp = h.arp = .15 * a; };
  ekle('uyu', { sure: 4.2, dongu: true, gec: .5, uzay: true }, (h, p, t, v, k) => { const n = sin(p * TAU); yatar(h, k, 1); h.ez = .012 * n; h.byaw = .22; h.brol = .06; sol(h, .02, -.52 + .01 * n, .46 + .03 * n); sag(h, .02, -.46 + .01 * n, .42 + .03 * n); uc(h, 0, 1, .2); h.kirp = 1; h.gul = .35; h.kas = .1; h.cene = .05 + .05 * n; h.yanak = .5; h.sert = 1; });
  ekle('uyan', { sure: 3.2, tut: true, gec: .4, uzay: true }, (h, p, t, v, k) => {
    const a = yum(.35, 1.15, t), o = sin(PI * yum(.95, 1.85, t)), g = v.gerin === 0 ? 0 : sin(PI * yum(1.75, 2.9, t)), n = sin(k.zaman * 2); yatar(h, k, 1); h.pit = -PI / 2 * (1 - a) - .06 * a; h.gpit = .10 * a - .16 * g; h.bpit = kar(.16, .02, a) + .10 * o - .22 * g; h.byaw = .22 * (1 - a); h.brol = .05 * n * a;
    /* otururken bacaklar ileri uzanır: gövde dikilir, bacak kalçaya göre öne döner */ h.aly = -1 + a * .93; h.ary = -1 + a * .93; h.alz = .03 + a * .95; h.arz = .03 + a * .95; h.alp = h.arp = -.9 * a; h.alx = .14; h.arx = -.14;
    sol(h, kar(.02, .30, a) + .10 * g, kar(-.52, -.62, a) + 1.55 * g, kar(.46, .30, a) - .25 * g); sag(h, kar(.02, .30, a) - .16 * o + .10 * g, kar(-.46, -.62, a) + 1.0 * o + 1.55 * g + .05 * sin(t * 18) * o, kar(.42, .30, a) + .18 * o - .25 * g); uc(h, 0, 1, .2); h.kirp = Math.max(1 - yum(.9, 1.6, t) * .75, .9 * o, .8 * g); if (t > 2.7) h.kirp = kar(h.kirp, 0, yum(2.7, 3, t)); h.gul = .35 + .5 * yum(2.4, 3.1, t); h.cene = .55 * g; h.kas = .6 * yum(2.4, 3.1, t); h.yanak = .5; h.sert = 1;
  });
})();
