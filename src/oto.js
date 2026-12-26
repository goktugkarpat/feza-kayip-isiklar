/* Oto oyuncu: &oto=cocuk | iyi | rastgele | dur. GIRDI.sanal* yolundan oynar, hiçbir şeyi hileyle yapmaz. Sahibi: motor. cocuk (denge): her 5-11 sn'de 1.2-2.7 sn durup bakınır, 550 ms geç karar verir, uyarıların %35'inden kaçar, basışların %30'u boşa gider. */
(function () {
  'use strict';
  window.OTO = { tip: null, engel: [] }; OLAY.on('durum', function (d) { if (d === 'harita') OTO.engel.length = 0; });
  if (!MV.oto) return; var TIP = KAYIP.bayrak.oto === true ? 'iyi' : String(KAYIP.bayrak.oto), A = { cocuk: { gec: .55, kac: .35, bos: .3, dur: 1, ara: 5, araR: 6, sn: 1.2, snR: 1.5, yet: 12, iksir: .34 }, iyi: { gec: .2, kac: .85, bos: 0, dur: 0, yet: 5, iksir: .5 }, rastgele: { gec: .5, kac: 0, bos: .5, dur: 1, yet: 7, iksir: 0 }, dur: null }[TIP]; if (A === undefined) A = { gec: .3, kac: .7, bos: 0, dur: 0, yet: 6, iksir: .5 };
  var rnd = MV.rasgele((parseInt(KAYIP.bayrak.tohum) || 7) * 977 + 5), t = 0, kar = 0, mx = 0, mz = 0, mg = 0, vur = false, vt = 0, durT = 0, sonraDur = 9, yetT = 3, kacT = 0, ekT = 0, bekleme = 0, bakilan = new WeakMap(), sx = 0, sz = 0, sik = 0, sonDurum = '', siperBil = true, yanT = 0, yan = 1, rx = 0, rz = 0, takil = 0;
  function uz(a, b, c, d) { return Math.hypot(a - c, b - d); }
  function yuru(x, z, g) { mx = x; mz = z; mg = g; }
  function noktaya(x, z, dur) { var u = uz(x, z, OYUNCU.x, OYUNCU.z); if (u < (dur || .3)) return yuru(0, 0, 0), true; var p = DUNYA.yol ? DUNYA.yol(OYUNCU.x, OYUNCU.z, x, z) : null, X = p && isFinite(p.x) ? p.x : x, Z = p && isFinite(p.z) ? p.z : z; if (uz(X, Z, OYUNCU.x, OYUNCU.z) < .12) { X = x; Z = z; } yuru(X - OYUNCU.x, Z - OYUNCU.z, 1); return false; }
  function tehlike() { // uyaran düşman/dev: bir kez karar ver (kaçar mı), sonra yana ya da uzağa git
    if (window.ISARET && ISARET.tehlike) { var h = ISARET.tehlike(OYUNCU.x, OYUNCU.z); if (h) { var k0 = h.i || h; if (typeof k0 === 'object') { if (!bakilan.has(k0) || bakilan.get(k0).s !== h.no) bakilan.set(k0, { s: h.no, k: rnd() < A.kac }); if (!bakilan.get(k0).k) return null; } return h; } return null; }
    var L = DUSMAN.canli || []; for (var i = -1; i < L.length; i++) { var d = i < 0 ? DEV.simdi : L[i]; if (!d) continue; if (d.durum !== 'uyari') { bakilan.delete(d); continue; } var u = uz(d.x, d.z, OYUNCU.x, OYUNCU.z); if (u > (i < 0 ? 8 : 4)) continue; if (!bakilan.has(d)) bakilan.set(d, { k: rnd() < A.kac, y: rnd() < .5 ? 1 : -1 }); var q = bakilan.get(d); if (!q.k) continue; var ax = (OYUNCU.x - d.x) / (u || 1), az = (OYUNCU.z - d.z) / (u || 1); return { x: ax * .5 - az * q.y, z: az * .5 + ax * q.y }; } return null;
  }
  function karar() {
    vur = false; var O = OYUNCU, b = BOLUM.simdi; if (TIP === 'rastgele') { if (rnd() < .5) { var a = rnd() * 6.28; rx = Math.sin(a); rz = Math.cos(a); } var hr = BOLUM.hedef(); if (hr && rnd() < .35) noktaya(hr.x, hr.z, .5); else yuru(rx, rz, .5 + .5 * rnd()); vur = rnd() < .55; return; }
    var dev = b.evre === 'dev' && DEV.simdi, L = DUSMAN.canli || [], en = 1e9, h = null; for (var i = 0; i < L.length; i++) { var u = uz(L[i].x, L[i].z, O.x, O.z); if (u < en) { en = u; h = L[i]; } }
    if (dev) { var T = DEV.tanimi && DEV.tanimi(dev.ad), o = null; if (T && T.oto) try { o = T.oto(dev); } catch (e) { KAYIP.hata('oto ' + dev.ad, e); } var siper = o && o.siper; if (dev.durum !== sonDurum) { sonDurum = dev.durum; siperBil = TIP !== 'cocuk' || rnd() < .65; } if (siper && siperBil) { noktaya(o.x, o.z, o.yakin || .35); vur = !!o.vur; return; }   // siper:true → yana kaçma, oraya git ve bekle (cocuk %65 bilir)
      var th = tehlike(); if (th) return yuru(th.x, th.z, 1); if (o) { if (o.x != null) noktaya(o.x, o.z, o.yakin || .35); else yuru(0, 0, 0); vur = !!o.vur; if (o.yetenek != null) GIRDI.sanalTus('y' + (o.yetenek + 1), true); return; } var ud = uz(dev.x, dev.z, O.x, O.z); if (!h || ud - (dev.r || 1.5) < en) { h = dev; en = ud; } }
    else { var t2 = tehlike(); if (t2) return yuru(t2.x, t2.z, 1); }
    if (b.tanim.oto) { var q = null; try { q = b.tanim.oto(b); } catch (e) { KAYIP.hata('oto ' + b.ad, e); } if (q) { noktaya(q.x, q.z, .4); vur = !!q.vur; return; } }
    if (h && (dev || b.evre === 'savas' || en < 6)) { var er = (OYUNCU.uzakMi ? 4.2 : 1.25) + (h.r || .5); if (en > er) noktaya(h.x, h.z, .3); else yuru(h.x - O.x, h.z - O.z, en > er * .75 ? .3 : 0); vur = en < er + .5; return; }
    var g = BOLUM.hedef(); if (g && kapanan(g)) return; if (g) noktaya(g.x, g.z, .4); else yuru(0, 0, 0); if (rnd() < A.bos * .3) vur = true;
  }
  /* yolu tutan sis düğümü gibi vurulacak engel: DEKOR/bölüm OTO.engel.push({x,z,r,acik}) ile bildirir; yakındaysa yanına gidip vurur */
  function kapanan(g) { var L = OTO.engel; for (var i = 0; i < L.length; i++) { var e = L[i]; if (e.acik) continue; var u = uz(e.x, e.z, OYUNCU.x, OYUNCU.z); if (u > 6) continue; var er = (e.r || .8) + 1.3; if (u > er) noktaya(e.x, e.z, .3); else yuru(e.x - OYUNCU.x, e.z - OYUNCU.z, .3); vur = u < er + .4; return true; } return false; }
  function yetenekBas() { // hazır olan, işe yarayacak en büyük yetenek
    if (!window.SINIF) return; var dv = DEV.simdi, L = DUSMAN.canli || [], n = 0, r = 4.5; for (var i = 0; i < L.length; i++) if (uz(L[i].x, L[i].z, OYUNCU.x, OYUNCU.z) < r) n++; if (dv && uz(dv.x, dv.z, OYUNCU.x, OYUNCU.z) < r + 2) n += 3; if (!n) return;
    for (i = 2; i >= 0; i--) { var d = SINIF.durum(i); if (d.acik && d.hazir && n > (i ? 1 : 0)) { GIRDI.sanalTus('y' + (i + 1), true); return; } }
  }
  function guncelle(dt) {
    if (KAYIP.durumu === 'giris' || KAYIP.durumu === 'harita') { if ((ekT += dt) > 1.2 && !OYUN.yuklenen) { ekT = -4; KAYIP.durumu === 'giris' ? OYUN.oyna() : OYUN.sonraki(); } return; } ekT = 0;
    var b = window.BOLUM && BOLUM.simdi; if (!A || !b || !b.hazir || !/^(oyun|dev)$/.test(KAYIP.durumu)) return; t += dt; GIRDI.sanalTus('y1', false); GIRDI.sanalTus('y2', false); GIRDI.sanalTus('y3', false); GIRDI.sanalTus('iksir', false);
    if (durT > 0) { durT -= dt; GIRDI.sanalYuru(0, 0, 0); GIRDI.sanalTus('kilic', false); return; } if (A.dur && (sonraDur -= dt) <= 0) { sonraDur = (A.ara || 9) + (A.araR || 9) * rnd(); durT = (A.sn || 1) + (A.snR || 1) * rnd(); }
    if ((kar -= dt) <= 0) { kar = A.gec * (.7 + .6 * rnd()); try { karar(); } catch (e) { KAYIP.hata('oto', e); } }
    /* takıldıysa yana çekil */
    sik += dt; if (sik > 1) { if (mg > .5 && uz(sx, sz, OYUNCU.x, OYUNCU.z) < .5 && OYUNCU.durum === 'serbest') { yanT = .7; yan = rnd() < .5 ? 1 : -1; if (++takil >= 3) { takil = 0; yanT = 0; var al = b.alanlar, ei = 0, eu = 1e9; for (var ai = 0; ai < al.length; ai++) { var au = uz(al[ai].x, al[ai].z, OYUNCU.x, OYUNCU.z); if (au < eu) { eu = au; ei = ai; } } if (eu > 1) { mx = al[ei].x - OYUNCU.x; mz = al[ei].z - OYUNCU.z; mg = 1; kar = 1.3; } } } else takil = 0; sx = OYUNCU.x; sz = OYUNCU.z; sik = 0; } if (yanT > 0) { yanT -= dt; GIRDI.sanalYuru(-mz * yan + mx * .3, mx * yan + mz * .3, 1); } else GIRDI.sanalYuru(mx, mz, mg);
    vt += dt; var p = TIP === 'cocuk' ? .42 : .26; if (vt > p) vt = 0; GIRDI.sanalTus('kilic', vur && vt < p * .6 && !(vt === 0 && rnd() < A.bos));
    if ((yetT -= dt) <= 0 && (b.evre === 'savas' || b.evre === 'dev')) { yetT = A.yet * (.18 + .16 * rnd()); yetenekBas(); } if (OYUNCU.can <= OYUNCU.canMax * A.iksir && OYUNCU.iksir > 0 && rnd() < dt * 2) GIRDI.sanalTus('iksir', true);
  }
  window.OTO.tip = TIP; KAYIP.sistem('oto', { sira: 9, guncelle: guncelle });
})();
