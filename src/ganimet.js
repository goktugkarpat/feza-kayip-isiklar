/* Ganimet: havaya fışkırır, seker, ışığıyla parlar, Feza'ya uçar; yeni eşyada ekranın altında "tak!" kartı: büyük eşya resmi + artan her özellik için simge, "5 → 6" ve yeşil ok (tek dokunuş; sayılar ESYA.fark'tan). Sahibi: esya.
   GANIMET.sac({x,z,kaynak:'dusman'|'seckin'|'sandik'|'dev'|'comlek', bolum, tur, altin, icerik:kod|'*toz'}) — sandikta tur:'tahta'|'gumus'|'altin'|'gizli'; icerik yalnız öneri
   GANIMET.koy(kod|'*toz',x,z) · GANIMET.para(x,z,n) · GANIMET.kalp(x,z) · GANIMET.kart(kod) · GANIMET.topla() (yerdekiler uçup gelir) · GANIMET.temizle() (yerde kalan eşya yine de çantaya girer) · GANIMET.sec(diyar) → sıradaki kod | '*toz' (yıldız tozu) | null
   Düşme planı (PLAN §4.2): her diyarın TEK eşyası a3 sandığından; kaçırılırsa a5 bitince ya da koruyucudan sonra kendiliğinden gelir. Öteki sandık ve gizli köşe: yıldız tozu (takılı eşya parlar).
   Kart: dokun = tak. Dokunulmazsa ve çocuk o yuvayı kendi seçip kilitlemediyse sonunda kendiliğinden takılır. En çok 48 para, 8 kalp, 6 eşya. */
(function () {
  'use strict';
  const kis = MV.kis, rk = e => { const D = window.DIYAR && e && DIYAR[e.bolum]; return D ? D.renk : '#ffe9b0'; }, NP = 48, NK = 8, NE = 6;
  const rnd = () => MV.rnd(), F = () => window.OYUNCU, yer = (x, z) => window.DUNYA && DUNYA.y ? DUNYA.y(x, z) || 0 : 0, ses = (ad, o) => { if (window.SES && SES.cal) try { SES.cal(ad, o); } catch (e) { } }, ef = (ad, a, b, c) => { if (window.EFEKT && EFEKT[ad]) try { return EFEKT[ad](a, b, c); } catch (e) { MV.hata(e, 'ganimet.' + ad); } return null; };
  const soz = a => { if (window.ANLATICI) try { (ANLATICI.dikkat || ANLATICI.soyle).call(ANLATICI, a); } catch (e) { } };
  const PA = [], KA = [], ES = [], V = { x: 0, y: 0, z: 0 }; let grup = null, agP, agK, sayD = 0, paraZ = 0, paraS = 0; const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E3 = new THREE.Euler(), PV = new THREE.Vector3(), SV = new THREE.Vector3();
  const yeni = () => ({ on: false, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, t: 0, gec: 0, sek: 0, yer: 0, cek: 0, faz: 0, kod: null, duzey: 0, m: null, sut: null });
  function kur() {
    if (grup) return; grup = new THREE.Group(); grup.name = 'ganimet'; SAHNE.sahne.add(grup);
    const p = new THREE.CylinderGeometry(.15, .15, .055, 14); p.rotateX(Math.PI / 2); agP = new THREE.InstancedMesh(p, MV.boya({ isl: 1, desen: 'float r=length(p.xy); c=mix(R(255.,214.,70.),R(255.,176.,40.),ks(.105,r)); c=mix(c,R(190.,104.,20.),1.-ks(.010,abs(r-.108))); float a=atan(p.x,p.y); float s=.052+.022*cos(a*5.); c=mix(c,R(255.,246.,180.),1.-ks(s,r)); if(abs(vNo.z)<.5) c=R(226.,136.,30.);' }), NP);
    const h = new THREE.Shape(); h.moveTo(0, -.17); h.bezierCurveTo(-.10, -.09, -.20, -.01, -.19, .08); h.bezierCurveTo(-.18, .19, -.05, .20, 0, .10); h.bezierCurveTo(.05, .20, .18, .19, .19, .08); h.bezierCurveTo(.20, -.01, .10, -.09, 0, -.17);
    const kg = new THREE.ExtrudeGeometry(h, { depth: .07, bevelEnabled: true, bevelSize: .035, bevelThickness: .045, bevelSegments: 3, curveSegments: 8 }); kg.translate(0, 0, -.035); agK = new THREE.InstancedMesh(kg, MV.boya({ isl: 1, desen: 'c=mix(R(255.,58.,112.),R(255.,140.,176.),smoothstep(-.12,.16,p.y));' }), NK);
    for (const [a, n, k] of [[agP, NP, 3], [agK, NK, 3.4]]) { a.frustumCulled = false; a.count = 0; a.instanceMatrix.setUsage(THREE.DynamicDrawUsage); if (MV.konturEkle) MV.konturEkle(a, k).frustumCulled = false; grup.add(a); }
    for (let i = 0; i < NP; i++) PA.push(yeni()); for (let i = 0; i < NK; i++) KA.push(yeni());
    const g = new THREE.PlaneGeometry(2.3, 2.3); for (let i = 0; i < NE; i++) { const e = yeni(); e.m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uI: { value: null }, uR: { value: new THREE.Color() }, uT: { value: 0 }, uG: { value: 0 }, uS: { value: 1 } }, vertexShader: 'varying vec2 v; void main(){ v=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: `varying vec2 v; uniform sampler2D uI; uniform vec3 uR; uniform float uT,uG,uS; void main(){ float r=length(v), a=atan(v.x,v.y); float is=smoothstep(.15,.75,.5+.5*sin(a*8.+uT*1.3))*.55+smoothstep(.4,.9,.5+.5*sin(a*5.-uT*.8))*.35; float g=(smoothstep(.95,.10,r)*.55+is*smoothstep(1.,.35,r)*.55)*uG; vec3 c=mix(uR,vec3(1.),smoothstep(.62,.0,r)*.55); vec2 q=v/.62; q.x/=max(.05,uS); vec2 u=q*.5+.5; vec4 t=vec4(0.); if(abs(q.x)<1.&&abs(q.y)<1.) t=texture2D(uI,u); t.rgb=pow(max(t.rgb,0.),vec3(1./2.2)); float al=t.a+g*(1.-t.a); vec3 k=(t.rgb*t.a+c*g*(1.-t.a))/max(al,.001); gl_FragColor=vec4(k,al); }` })); e.m.frustumCulled = false; e.m.renderOrder = 22; e.m.visible = false; grup.add(e.m); ES.push(e); }
  }
  const DOKU = {}; function tozDoku() { const c = document.createElement('canvas'); c.width = c.height = 192; const g = c.getContext('2d'); const y = (x, z, r, a, k) => { g.beginPath(); for (let i = 0; i < 10; i++) { const u = a + i * Math.PI / 5, q = i % 2 ? r * .52 : r; g.lineTo(x + Math.sin(u) * q, z - Math.cos(u) * q); } g.closePath(); const w = g.createLinearGradient(0, z - r, 0, z + r); w.addColorStop(0, '#fffbd0'); w.addColorStop(.5, k); w.addColorStop(1, '#ff9a2e'); g.lineJoin = 'round'; g.lineWidth = r * .22; g.strokeStyle = '#2b1540'; g.stroke(); g.fillStyle = w; g.fill(); }; y(96, 100, 74, 0, '#ffd23a'); y(158, 38, 26, .4, '#ffe880'); y(34, 44, 20, -.3, '#ffe880'); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
  function doku(kod) { if (DOKU[kod]) return DOKU[kod]; if (kod === TOZ) return DOKU[kod] = tozDoku(); let c = null; try { c = window.IKON && IKON.esya ? IKON.esya(kod, 192) : null; } catch (e) { MV.hata(e, 'ganimet.ikon'); } if (!(c instanceof HTMLCanvasElement)) c = tozDoku().image; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return DOKU[kod] = t; }
  /* bir parçayı (x,z)'den hedefe fırlat: yay yüksekliği boy */
  function firlat(o, x, z, hx, hz, boy, gec) { if (window.DUNYA && DUNYA.yakinBos) try { const b = DUNYA.yakinBos(hx, hz, .4); if (b) { hx = b.x; hz = b.z; } } catch (e) { } const g = 17, y0 = yer(x, z) + .45; o.yer = yer(hx, hz); o.vy = Math.sqrt(2 * g * boy); const s = o.vy / g + Math.sqrt(2 * Math.max(.05, y0 + boy - o.yer) / g); o.x = x; o.y = y0; o.z = z; o.vx = (hx - x) / s; o.vz = (hz - z) / s; o.t = 0; o.gec = gec || 0; o.sek = 0; o.cek = 0; o.on = true; o.faz = rnd() * 6; return o; }
  const bul = A => A.find(o => !o.on) || null;
  function para(x, z, n) { kur(); n = Math.min(24, n); for (let i = 0; i < n; i++) { const o = bul(PA); if (!o) { al('para', null, 1); continue; } const a = i / n * 6.283 + rnd() * .7, r = .6 + rnd() * (n > 8 ? 1.7 : .9); firlat(o, x, z, x + Math.sin(a) * r, z + Math.cos(a) * r, .8 + rnd() * .9, i * .025); } }
  function kalp(x, z) { kur(); const o = bul(KA); if (!o) return; const a = rnd() * 6.283; firlat(o, x, z, x + Math.sin(a) * .9, z + Math.cos(a) * .9, 1.2); }
  function koy(kod, x, z, s) {
    if (kod !== TOZ && !ESYA.liste[kod]) return MV.hata('bilinmeyen eşya: ' + kod, 'GANIMET.koy'); kur(); const o = bul(ES), n = kod === TOZ ? 4 : ESYA.liste[kod].nadir; if (!o) { gelen(kod); return; }
    const f = F(), i = ES.filter(e => e.on).length; let a = f ? Math.atan2(f.x - x, f.z - z) + (i ? (i % 2 ? 1 : -1) * (.6 + i * .25) : 0) : rnd() * 6.283; firlat(o, x, z, x + Math.sin(a) * 1.5, z + Math.cos(a) * 1.5, 1.6, (s && s.gec) || 0); o.kod = kod; const u = o.m.material.uniforms; u.uI.value = doku(kod); o.renk = kod === TOZ ? '#ffd23a' : rk(ESYA.liste[kod]); u.uR.value.set(o.renk).convertLinearToSRGB(); o.nadir = n; o.sut = null;
  }
  /* ---------- düşme planı: bkz. dosya başı. Aynı eşya bir daha düşmez ---------- */
  const TOZ = '*toz', ARA = 25; let sonT = -99;
  function defter(b) { const d = window.KAYIT && KAYIT.oku ? KAYIT.oku() : defter; if (!d.ganimet || d.ganimet.b !== b) d.ganimet = { b, n: 0, toz: 0 }; return d.ganimet; }
  const yerde = k => ES.some(o => o.on && o.kod === k);   // yerde bekleyen de sayılır: aynısı ikinci kez düşmesin
  const tozVar = b => (defter(b).toz || 0) < 3 && ESYA.toz() ? TOZ : null, sec = b => ESYA.havuz(b).find(k => !ESYA.var(k) && !yerde(k)) || tozVar(b);
  const say = (b, kod) => { const R = defter(b); if (kod === TOZ) R.toz = (R.toz || 0) + 1; else R.n++; sonT = ZAMAN.t; if (window.KAYIT && KAYIT.yaz) KAYIT.yaz(); };
  function sac(o) {
    if (!o) return; const b = o.bolum || ESYA.bolum(), T = ESYA.toplam(), f = F(), x = o.x, z = o.z, kaynak = o.kaynak || 'dusman', kp = window.ZORLUK && ZORLUK.kalp ? ZORLUK.kalp() : 1, az = f && f.can <= 2;
    if (kaynak === 'dusman') { sayD++; if (o.altin) para(x, z, 16); else if (rnd() < .55 || sayD === 1) para(x, z, 1 + (rnd() * 3 | 0)); if (rnd() < (az ? .30 : .10) * T.kalpDusme * kp) kalp(x, z); return; }
    if (kaynak === 'comlek') { if (rnd() < .6) para(x, z, 1 + (rnd() * 2 | 0)); if (rnd() < .18 * kp || az && rnd() < .3) kalp(x, z); return; }
    if (kaynak === 'dev') { para(x, z, 20); let g = 0; for (const k of ESYA.havuz(b)) if (!ESYA.var(k) && !yerde(k)) koy(k, x, z, { gec: .9 * g++ }); const d = window.KAYIT && KAYIT.oku && KAYIT.oku(); if (d) d.ganimet = null; return; }   // yalnız kaçırılmış eşya
    /* sandık ya da taçlı yaramaz */
    const t = o.tur, uz = ZAMAN.t - sonT >= ARA || ZAMAN.t < sonT; let kod = null;
    if (o.icerik === TOZ) kod = tozVar(b); else if (uz || t && t !== 'gizli' && kaynak !== 'seckin') kod = t === 'gizli' || kaynak === 'seckin' ? tozVar(b) : sec(b);
    para(x, z, (kaynak === 'seckin' ? 8 : t === 'altin' ? 14 : t === 'gumus' ? 9 : t === 'gizli' ? 10 : 5) + (kod ? 0 : 7)); if (kod) { koy(kod, x, z, { gec: .08 }); say(b, kod); } if (f && f.can < f.canMax && (rnd() < .5 || !kod)) kalp(x, z); nadirAn(kod);
  }
  const EN_AZ = { a5: 1 };   // sandığı açmadan geçen çocuk da eşyasını alır
  function odul(x, z, b) { const kod = sec(b); if (!kod) return; koy(kod, x, z, { gec: .08 }); say(b, kod); nadirAn(kod); }
  OLAY.on('alan', o => { const f = F(), b = ESYA.bolum(), k = o && EN_AZ[o.ad]; if (!k || o.evre !== 'bitti' || !f || !(f.can > 0)) return; const H = ESYA.havuz(b); let v = 0; for (const x of H) if (ESYA.var(x) || yerde(x)) v++; if (v < Math.min(k, H.length)) odul(f.x + Math.sin(f.yon || 0) * 1.6, f.z + Math.cos(f.yon || 0) * 1.6, b); });
  function nadirAn(kod) { if (kod && ESYA.liste[kod] && ESYA.liste[kod].nadir >= 3) { ses('esyaNadir'); } }
  /* ---------- toplama ---------- */
  function al(tur, o, n) {
    if (tur === 'para') { const k = Math.max(1, Math.round((n || 1) * (rnd() < ESYA.toplam().para - 1 ? 2 : 1))); if (window.KAYIT && KAYIT.oku) { const d = KAYIT.oku(); d.para = (d.para || 0) + k; KAYIT.yaz && KAYIT.yaz(); } paraZ = ZAMAN.t - paraS < .45 ? Math.min(paraZ + 1, 10) : 0; paraS = ZAMAN.t; ses('para', { hiz: 1 + paraZ * .045, guc: .7 }); OLAY.emit('ganimet', { para: k }); }
    else if (tur === 'kalp') { const f = F(); if (f && f.iyi) f.iyi(1); ses('kalp'); V.x = o.x; V.y = o.y; V.z = o.z; ef('kalp', V); }
  }
  function gelen(kod) {
    if (kod === TOZ) { const e = ESYA.buyut(), f = F(); if (!e) return al('para', null, 5); if (f) { V.x = f.x; V.y = f.y || 0; V.z = f.z; ef('isikSut', V, '#ffd23a', { sure: .9, boy: 3.6, en: .7 }); V.y += .8; ef('patla', V, { tur: 'yildiz', boy: 1.3 }); } OLAY.emit('ganimet', { toz: e }); sira.push(TOZ + e.kod + '|' + ESYA.toplam().goster.savunma); return; }
    const f = F(), r = ESYA.ver(kod), n = r.e.nadir; ses(n >= 3 ? 'esyaNadir' : 'esya'); if (f) { V.x = f.x; V.y = (f.y || 0) + .1; V.z = f.z; ef('halka', V, { boy: 1.3, renk: rk(r.e), yatik: true, sure: .4 }); V.y += .9; ef('kivilcim', V, { renk: rk(r.e), n: 9 }); }
    OLAY.emit('ganimet', { e: r.e, yeni: r.yeni }); if (r.yeni || r.daha) sira.push(kod); if (window.ARAYUZ && ARAYUZ.parlat) ARAYUZ.parlat('canta');
  }
  function yuru(o, dt, magR, bekle, sekN) {
    if (o.gec > 0) { o.gec -= dt; return 0; } o.t += dt; const f = F();
    if (o.cek) { if (!f) return 0; o.cek += dt; const dx = f.x - o.x, dy = (f.y || 0) + .85 - o.y, dz = f.z - o.z, d = Math.hypot(dx, dy, dz), h = 5 + o.cek * 34; if (d < .4 || o.cek > 1.6) { o.on = false; return 1; } const k = Math.min(1, h * dt / d); o.x += dx * k; o.y += dy * k + (o.cek < .2 ? 2.2 * dt : 0); o.z += dz * k; return 0; }
    if (o.sek <= sekN) { o.vy -= 17 * dt; o.x += o.vx * dt; o.y += o.vy * dt; o.z += o.vz * dt; if (o.y <= o.yer + .16 && o.vy < 0) { o.y = o.yer + .16; o.vy *= -.42; o.vx *= .35; o.vz *= .35; o.sek++; if (o.sek === 1 && o.m) { ses('sek', { guc: .4 }); V.x = o.x; V.y = o.yer + .05; V.z = o.z; ef('toz', V, { n: 5, boy: .22 }); } if (o.sek > sekN) { o.vx = o.vy = o.vz = 0; } } }
    if (f && o.t > .55 && f.durum !== 'dusuk') { const d = Math.hypot(f.x - o.x, f.z - o.z); if (d < magR || o.t > bekle && d < 26 || o.zorla) { o.cek = .001; o.zorla = 0; } } return 0;
  }
  function guncelle(dt) {
    if (!grup) return; let n = 0, i;
    for (i = 0; i < NP; i++) { const o = PA[i]; if (!o.on) continue; if (yuru(o, dt, 2.2, 3.2, 2)) { al('para', o); continue; } if (o.gec > 0) continue; E3.set(-.5, o.faz + o.t * (o.sek > 2 ? 2.6 : 11), 0); Q.setFromEuler(E3); const s = o.cek ? Math.max(.55, 1 - o.cek * .6) : 1; M.compose(PV.set(o.x, o.y + (o.sek > 2 && !o.cek ? .05 + .04 * Math.sin(o.t * 4 + o.faz) : 0), o.z), Q, SV.set(s, s, s)); agP.setMatrixAt(n++, M); } agP.count = n; agP.visible = n > 0; if (n) agP.instanceMatrix.needsUpdate = true;
    n = 0; for (i = 0; i < NK; i++) { const o = KA[i]; if (!o.on) continue; const f = F(), dolu = f && f.can >= f.canMax; if (yuru(o, dt, dolu ? 0 : 2, dolu ? 14 : 5, 2)) { al('kalp', o); continue; } E3.set(-.6, Math.sin(o.t * 2.4) * .5, 0); Q.setFromEuler(E3); const s = 1.25 + .14 * Math.max(0, Math.sin(o.t * 7)); M.compose(PV.set(o.x, o.y + .18 + .05 * Math.sin(o.t * 3), o.z), Q, SV.set(s, s, s)); agK.setMatrixAt(n++, M); } agK.count = n; agK.visible = n > 0; if (n) agK.instanceMatrix.needsUpdate = true;
    for (i = 0; i < NE; i++) { const o = ES[i]; if (!o.on) { if (o.m.visible) { o.m.visible = false; if (o.sut) { o.sut.bitir(); o.sut = null; } } continue; } const b = yuru(o, dt, 1.4, 7, 2); if (o.gec > 0) continue; const yatti = o.sek > 2; if (yatti && !o.sut && !o.cek) { V.x = o.x; V.y = o.yer; V.z = o.z; o.sut = ef('isikSut', V, o.renk, { boy: 1.6 + o.nadir * .22, en: .34 }) || { bitir() { } }; } if (o.cek && o.sut) { o.sut.bitir(); o.sut = null; }
      const u = o.m.material.uniforms; u.uT.value += dt; u.uG.value = kis(o.t * 1.6, 0, 1) * (.7 + .1 * o.nadir); const dn = o.sek ? 1 : Math.abs(Math.cos(o.t * 9)); u.uS.value = o.sek ? 1 : Math.max(.12, dn); o.m.visible = true; const bo = o.cek ? Math.max(.4, 1 - o.cek * 1.2) : Math.min(1, .35 + o.t * 2.2); o.m.scale.setScalar(bo * (1 + .05 * Math.sin(o.t * 3.4))); o.m.position.set(o.x, o.y + .55 + (yatti ? .09 * Math.sin(o.t * 2.6) : 0), o.z); o.m.quaternion.copy(SAHNE.kamera.quaternion); if (b) gelen(o.kod); }
  }

  /* ═════════ "tak!" kartı: oyunu durdurmaz ═════════ */
  const sira = []; let kart = null, K = null, ara = 0;
  const EK = `body #tak{width:auto;height:auto;margin:0;transform:translateX(-50%);--y:calc(var(--k)*.31)}
body #tak.acik{display:flex;align-items:center;gap:calc(var(--k)*.13);padding:calc(var(--k)*.09);max-width:94vw;border-radius:calc(var(--k)*.22);background:linear-gradient(#fffdf6,#ffefcb);box-shadow:0 0 0 2px #e6bd70,0 10px 26px #3a1d5a59;animation:ek-gel .42s cubic-bezier(.2,1.5,.4,1) both}
body #tak.acik.git{animation:ek-git .28s ease-in both}body #tak.acik.kac{animation:ek-git .3s ease-in both}
@keyframes ek-gel{from{transform:translate(-50%,120%) scale(.6)}to{transform:translate(-50%,0)}}@keyframes ek-git{from{transform:translate(-50%,0)}to{transform:translate(-50%,-30%) scale(1.12);opacity:0}}
body #tak .ek-res{position:relative;flex:none;width:var(--k);height:var(--k)}body #tak .cn-kare{animation:none}body #tak .cn-roz{display:none}
body #tak .ek-say{display:flex;flex-direction:column;justify-content:center;gap:calc(var(--k)*.035);padding-right:calc(var(--k)*.06)}
body #tak .ek-sat{display:flex;align-items:center;height:var(--y);gap:calc(var(--k)*.06);font:800 calc(var(--y)*.82)/1 ui-rounded,"SF Pro Rounded","Baloo 2",Nunito,system-ui,sans-serif;font-variant-numeric:tabular-nums;color:#4a2a63;animation:ek-sat .3s ease-out both}
body #tak .ek-sat svg{width:var(--y);height:var(--y);flex:none}body #tak .ek-sat i{font-style:normal;color:#a08bab;min-width:1.15em;text-align:right}body #tak .ek-sat svg.ek-ok{width:calc(var(--y)*.62);height:calc(var(--y)*.62)}
body #tak .ek-sat b{color:#1f9a3c;font-size:1.22em;min-width:1.15em;text-align:center;animation:ek-pat .42s .5s cubic-bezier(.2,1.8,.4,1) both}body #tak .ek-sat svg.ek-yuk{width:calc(var(--y)*.8);height:calc(var(--y)*.8);animation:ek-yuk .8s ease-in-out infinite}
@keyframes ek-sat{from{opacity:0;transform:translateX(-18px)}}@keyframes ek-pat{from{transform:scale(.2);opacity:0}}@keyframes ek-yuk{50%{transform:translateY(-14%)}}`,
    OK1 = '<svg class="ek-ok" viewBox="0 0 100 100"><path d="M10 50H82M54 20L86 50L54 80" fill="none" stroke="#b79fc4" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/></svg>', OK2 = '<svg class="ek-yuk" viewBox="0 0 100 100"><path d="M50 8L90 52H66V92H34V52H10Z" fill="#43c95c" stroke="#1b7a33" stroke-width="7" stroke-linejoin="round"/></svg>';
  const satirlar = R => R.length ? '<div class="ek-say">' + R.map((r, i) => `<div class="ek-sat" style="animation-delay:${.12 + i * .1}s" data-ad="${r.ad}">${ESYA.simge(r.ad)}<i>${r.eski}</i>${OK1}<b>${r.yeni}</b>${OK2}</div>`).join('') + '</div>' : '';
  function kartKur() { const st = document.createElement('style'); st.textContent = EK; document.head.appendChild(st); K = document.createElement('div'); K.id = 'tak'; document.body.appendChild(K); K.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); if (kart && !kart.bitti) giy(true); }); }
  function goster(kod) {
    if (!K) kartKur(); const toz = kod.startsWith(TOZ); let ts = 0; if (toz) { const p = kod.slice(TOZ.length).split('|'); kod = p[0]; ts = +p[1] || 0; } const e = ESYA.liste[kod], sv = CANTA.svg, kc = Math.min(innerWidth, innerHeight) < 560, k = kc ? 80 : 156; K.className = ''; K.style.setProperty('--k', k + 'px'); K.style.bottom = (MV.guvenli ? MV.guvenli.altPx : 64) + (kc ? 12 : 34) + 'px';
    const daha = !toz && ESYA.daha(e) > 0, dz = toz ? (ESYA.kayit(kod) || {}).duzey | 0 : 0; const R = toz ? ts ? [{ ad: 'savunma', eski: ts - 1, yeni: ts }] : [] : daha ? ESYA.fark(e.kod).filter(r => r.artis > 0) : [];
    K.innerHTML = '<div class="ek-res"><div class="cn-kare"></div>' + (!toz && ders('tak') < 3 ? `<div class="cn-el">${sv('el')}</div>` : '') + '</div>' + satirlar(R); CANTA.kareYap(K.querySelector('.cn-kare'), e, { daha, duzey: dz }); void K.offsetWidth; K.classList.add('acik'); yerles();
    kart = { kod, e, t: 0, daha, toz, bitti: false }; ses(toz || e.nadir >= 3 ? 'esyaNadir' : 'esya'); if (toz) { const f = F(); if (f && f.durum === 'serbest' && f.anim && !(f.hiz > .5)) f.anim('kaldir'); soz('toz1'); } else soz('yeniesya1');
  }
  /* kart ortada durur; sağ alttaki düğmelerin (iksir, yetenek, kılıç) üstüne binecekse yalnız gerektiği kadar sola kayar */
  function yerles() {
    const w = K.offsetWidth, h = K.offsetHeight, ust = innerHeight - parseFloat(K.style.bottom) - h; let x = innerWidth / 2, sag = innerWidth - 10;
    for (const d of document.querySelectorAll('.ar-d')) { const l = d.offsetLeft, u = d.offsetTop; if (d.offsetWidth && l > innerWidth * .4 && u + d.offsetHeight > ust - 8 && u < ust + h + 8) sag = Math.min(sag, l - 12); }   // offset: gizliyken küçülmüş iksir düğmesinin yeri de sayılır
    K.style.left = Math.round(Math.max(w / 2 + 10, Math.min(x, sag - w / 2))) + 'px';
  }
  const dersS = {}; function ders(a) { dersS[a] = (dersS[a] || 0) + 1; return dersS[a]; }
  function giy(elle) {
    const c = kart; c.bitti = true; c.t = 0; if (c.toz) { K.classList.add('git'); return; } ESYA.tak(c.kod, { elle }); ESYA.goruldu(c.kod); K.classList.remove('kac'); K.classList.add('git'); ses('tak'); const f = F(); if (!f) return; const r = rk(c.e);
    V.x = f.x; V.y = f.y || 0; V.z = f.z; ef('isikSut', V, r, { sure: .8, boy: 3.6, en: .7 }); V.y += .06; ef('halka', V, { boy: 2.4, renk: r, yatik: true, sure: .5 }); V.y += .5; ef('kivilcim', V, { renk: r, n: 16 });
    let bos = true; try { bos = !(window.SAVAS && SAVAS.yakin && SAVAS.yakin(f.x, f.z, 7, 'dusman').length); } catch (e) { } if (bos && f.durum === 'serbest' && f.anim && !(f.hiz > .5)) f.anim('sevin1'); if (c.e.no % 2) soz('yeniesya2');
  }
  function kartKare(dt) {
    if (!kart) { if (ara > 0) ara -= dt; else if (sira.length && !(window.DERS && DERS.mesgul) && /^(oyun|dev)$/.test(KAYIP.durumu)) goster(sira.shift()); return; }
    if (KAYIP.durumu === 'canta' || KAYIP.durumu === 'mola') { K.style.visibility = 'hidden'; if (!kart.bitti && KAYIP.durumu === 'canta') { kart = null; K.className = ''; } return; } K.style.visibility = ''; kart.t += dt;
    if (kart.bitti) { if (kart.t > .36) { kart = null; K.className = ''; ara = .25; } return; }
    if (kart.t > (sira.length ? 2.4 : 3.6)) { if (kart.daha && ESYA.daha(kart.e) > 0 && !ESYA.kilitli(kart.e.yuva)) giy(false); else { kart.bitti = true; kart.t = 0; K.classList.add('kac'); if (window.ARAYUZ && ARAYUZ.parlat) ARAYUZ.parlat('canta'); } }
  }
  /* bölüm başlayınca o bölümün eşya resimleri boş anlarda hazırlanır: düşerken takılma olmasın */
  let isinan = null; async function isit(b) { if (isinan === b || !window.IKON || !IKON.esya) return; isinan = b; for (const k of ESYA.havuz(b)) { await MV.nefes(0); if (isinan !== b) return; doku(k); } }
  OLAY.on('durum', d => { if ((d && d.durum || d) === 'oyun') isit(ESYA.bolum()); });
  /* bölüm bitti / haritaya dönüldü: bekleyen kartlar kaybolmasın, daha iyisi kendiliğinden takılsın */
  function kartKapat() { const L = sira.splice(0); if (kart) { if (!kart.bitti && !kart.toz) L.unshift(kart.kod); kart = null; K.className = ''; K.style.visibility = ''; } for (const k of L) { const e = ESYA.liste[k]; if (e && ESYA.daha(e) > 0 && !ESYA.kilitli(e.yuva)) ESYA.tak(k); } }
  OLAY.on('durum', d => { d = d && (d.d || d.durum) || d; if (!/^(oyun|dev|canta|mola)$/.test(d)) kartKapat(); });
  KAYIP.sistem('ganimet', { sira: 45, kur, guncelle, herKare: kartKare, sifirla() { temizle(); } });
  const al2 = k => { if (k === TOZ) ESYA.buyut(); else ESYA.ver(k); };
  function temizle() { for (const o of ES) if (o.on) { o.on = false; al2(o.kod); } for (const o of PA) if (o.on) { o.on = false; al('para', o); } for (const o of KA) o.on = false; kartKapat(); if (grup) guncelle(0); }
  /* uygulama kapanırken yerde kalan eşya kaybolmasın (sandığı açılmış sayılıyor) */
  function sakla() { let n = 0; for (const o of ES) if (o.on) { o.on = false; al2(o.kod); n++; } if (n && window.KAYIT) KAYIT.yaz(true); }
  addEventListener('pagehide', sakla); document.addEventListener('visibilitychange', () => { if (document.hidden) sakla(); });
  /* düşecek eşyanın ve yıldız tozuyla büyüyecek eşyanın boyası (kart resmi için) bölüm açılırken derlenir; resmi de perde altında çizilir */
  let OR = [], orB = ''; function ornek() {
    const b = ESYA.bolum(), L = ESYA.havuz(b).filter(k => !ESYA.var(k)).map(k => [k, 0]), t = ESYA.toz && ESYA.toz(); if (t) L.push([t.kod, ((ESYA.kayit(t.kod) || {}).duzey | 0) + 1]); const ad = b + L.join(); if (ad === orB) return OR.map(o => o.grup); orB = ad;
    OR = L.map(([k, d]) => { const e = ESYA.liste[k]; try { if (e.yuva === 'silah') return window.SILAH && SILAH.olustur(k, { yuz: true, duzey: d }); const m = ESYA.model(k); return window.GIYSI && GIYSI.liste[m] && GIYSI.olustur(m, { duzey: d }); } catch (x) { MV.hata(x, 'ganimet.örnek ' + k); } return null; }).filter(o => o && o.grup); return OR.map(o => o.grup);
  }
  async function hazirla() { const b = ESYA.bolum(); await isit(b); if (window.CANTA && CANTA.ikon) for (const k of ESYA.havuz(b)) if (!ESYA.var(k)) { await MV.nefes(0); CANTA.ikon(k, 320); } }
  /* kartın ışıltısı, halkası ve eli açılış perdesinin altında bir kez boyanır (ARAYUZ.isit) */
  async function kartIsit(kare) { if (kart || !window.CANTA || !CANTA.kareYap) return; const e = ESYA.liste[ESYA.havuz(ESYA.bolum())[0] || 'mesebas']; if (!e) return; if (!K) kartKur(); const sv = CANTA.svg; K.style.setProperty('--k', '156px'); K.innerHTML = `<div class="ek-res"><div class="cn-kare daha"></div><div class="cn-el">${sv('el')}</div></div>` + satirlar(['kalp', 'savunma', 'guc'].map(ad => ({ ad, eski: 5, yeni: 6 }))); CANTA.kareYap(K.querySelector('.cn-kare'), e, { daha: true, duzey: 1 }); K.className = 'acik'; await kare(6); K.classList.add('git'); await kare(5); K.className = ''; K.innerHTML = ''; }
  window.GANIMET = { isit: ornek, kartIsit, hazirla, dokular: () => Object.values(DOKU), sac, koy, para, kalp, kart: kod => { sira.push(kod); }, sec, temizle, topla() { for (const A of [PA, KA, ES]) for (const o of A) if (o.on) o.zorla = 1; }, get yerde() { let n = 0; for (const A of [PA, KA, ES]) for (const o of A) n += o.on; return n; } };
})();
