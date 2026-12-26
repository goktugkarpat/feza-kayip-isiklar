/* Çanta: masal kitabının içi gibi ferah karakter ekranı. Solda üç iri yuva (başlık, zırh, kılıç), ortada kocaman canlı Feza, altında üç yetenek; sağda kitap sayfasında seçili yuvanın altı eşyası,
   kılıç seçiliyse on işaretli büyük kılıç. Yazı yok. Sahibi: esya. Sözleşme: K/PLAN.md §4.3.
   CANTA.ac(yuva?) · CANTA.kapat() · CANTA.acik · CANTA.tak(kod) · CANTA.ikon(kod, px) → <canvas>|<svg kabı> · CANTA.svg(ad) (r_kalp r_hiz … ne işe yarar resimleri, m_yaprak m_dalga … kılıç işaretleri)
   CANTA.kareYap(div, e, {takili,yeni,daha,duzey,yok}) eşya karesi (oyundaki "tak!" kartı da bunu kullanır)
   Dokun = giy · sürükleyip Feza'ya bırak = giy · yuvaya dokun = sayfası açılır · işarete dokun = o koruyucu selam verir · Feza'yı sürükle = döndür, dokun = sevinir.
   Her şey ince altın çerçevenin içinde durur, köşe süslerine değmez (CANTA.denet() ölçer). Dört özellik: Güç, Kalp, Savunma, Hız (toplam + giysiden gelen yeşil ek). Seçilen eşyanın farkı sayfanın başında: ESYA.fark.
   Açıkken oyun sahnesi çizilmez: KAYIP.ciz buranın sahnesini çizer; durum 'canta' (oyun adımı durur). */
(function () {
  'use strict';
  const kis = MV.kis, INK = '#2a2150', YUVA = ['baslik', 'zirh', 'silah'], TR = ' stroke="' + INK + '" stroke-linejoin="round" stroke-linecap="round" ';
  /* ═════════ küçük çizimler ═════════ */
  const kalpYol = 'M50 88C14 62 6 44 10 28C14 10 38 8 50 27C62 8 86 10 90 28C94 44 86 62 50 88Z', yilYol = 'M50 3C54 36 64 46 97 50C64 54 54 64 50 97C46 64 36 54 3 50C36 46 46 36 50 3Z', yil5 = 'M50 6L63 36L95 39L71 60L78 92L50 75L22 92L29 60L5 39L37 36Z';
  const grd = (id, a, b, c) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".5" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`;
  const sar = (ic, v) => `<svg viewBox="${v || '0 0 100 100'}" xmlns="http://www.w3.org/2000/svg">${ic}</svg>`;
  const kalpS = (ic, d) => `<g transform="${d || ''}"><path d="${kalpYol}" fill="#ff4f7c"${TR}stroke-width="8"/><path d="M24 36C25 25 33 22 39 26" stroke="#fff" stroke-width="8" stroke-linecap="round" fill="none"/>${ic || ''}</g>`;
  /* gizli bir kutudaki aynı adlı renk geçişi ötekini söndürmesin: her kullanımda ad tazelenir */
  let tekN = 0; const tek = s => s && (tekN++, s.replace(/\bcn(gc|is)\b/g, (m, a) => 'cn' + a + tekN));
  const S = {
    kalp: sar(kalpS()), pir: sar(`<path d="${yilYol}" fill="#fffbd6" stroke="#ffb52e" stroke-width="5"/>`), yil: sar(`<path d="${yil5}" fill="#ffd23a"${TR}stroke-width="10"/>`),
    guc: sar(`<defs>${grd('cngc', '#ffe6b0', '#dd9a55', '#a2602e')}</defs><g transform="rotate(40 50 50)"><path d="M50 -4L63 14V62H37V14Z" fill="url(#cngc)"${TR}stroke-width="6"/><path d="M50 10V56" stroke="#fff0b8" stroke-width="5" opacity=".9" stroke-linecap="round"/><rect x="20" y="60" width="60" height="13" rx="6" fill="#ffcf3f"${TR}stroke-width="6"/><rect x="43" y="73" width="14" height="24" rx="5" fill="#d8405a"${TR}stroke-width="6"/></g>`, '-6 -6 112 112'),
    kapat: sar(`<circle cx="50" cy="50" r="46" fill="#fff8e6" stroke="#e2ac4a" stroke-width="4"/><circle cx="50" cy="50" r="38" fill="#ff6a7c"/><path d="M50 12A38 38 0 0 1 88 50A50 50 0 0 0 12 50A38 38 0 0 1 50 12Z" fill="#fff" opacity=".18"/><path d="M36 36L64 64M64 36L36 64" stroke="#fffdf4" stroke-width="12" stroke-linecap="round"/>`),
    tik: sar(`<circle cx="50" cy="50" r="44" fill="#ffc93a" stroke="#fffaf0" stroke-width="7"/><path d="M29 52L45 67L72 35" fill="none" stroke="#fffdf4" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>`),
    kose: sar('<g fill="none" stroke="#f0c469" stroke-linecap="round"><path d="M6 94V34C6 18 18 6 34 6H94" stroke-width="2.4"/><path d="M16 94V40C16 26 26 16 40 16H94" stroke-width="1.1" opacity=".7"/><path d="M16 62C30 60 38 50 34 40C31 33 22 36 25 43M62 16C60 30 50 38 40 34C33 31 36 22 43 25" stroke-width="2"/></g><path d="M31 21C32 28 34 30 41 31C34 32 32 34 31 41C30 34 28 32 21 31C28 30 30 28 31 21Z" fill="#ffe7a6"/>'),
    el: sar(`<path d="M36 10C44 4 52 8 53 18L55 44C62 40 68 44 69 49C75 46 81 50 82 55C89 54 93 59 92 66L88 88C85 104 74 112 58 112C44 112 36 104 29 92L12 66C8 58 18 52 25 58L36 68L33 20C33 15 33 12 36 10Z" fill="#ffd9b8"${TR}stroke-width="6"/><path d="M41 15C44 12 47 14 47 19" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`, '0 0 100 118')
  };
  S.ok = S.pir;
  S.isin = (() => { let d = ''; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, w = i % 2 ? .07 : .12, r = i % 2 ? 40 : 50; d += `M50 50L${50 + r * Math.cos(a - w)} ${50 + r * Math.sin(a - w)}L${50 + r * Math.cos(a + w)} ${50 + r * Math.sin(a + w)}Z`; } return sar(`<defs><radialGradient id="cnis" gradientUnits="userSpaceOnUse" cx="50" cy="50" r="50"><stop offset=".3" stop-color="#fff6b0"/><stop offset=".6" stop-color="#ffd84a" stop-opacity=".9"/><stop offset="1" stop-color="#ffb02e" stop-opacity="0"/></radialGradient></defs><path d="${d}" fill="url(#cnis)"/>`); })();
  /* ne işe yarar: tek bakışta anlaşılan küçük resimler */
  Object.assign(S, {
    r_kalp: sar(kalpS('<path d="M50 38V64M37 51H63" stroke="#fff" stroke-width="11" stroke-linecap="round"/>')),
    r_guc: S.guc,
    r_kalkan: sar(`<path d="M50 6C64 16 78 18 90 18C92 56 78 82 50 95C22 82 8 56 10 18C22 18 36 16 50 6Z" fill="#6cc4ff"${TR}stroke-width="7"/><path d="M50 18C60 25 70 27 80 28C80 55 70 73 50 84Z" fill="#fff" opacity=".42"/>`),
    r_hiz: sar(`<path d="M34 20H62L64 50C78 54 92 60 92 74V82H34Z" fill="#ffb04a"${TR}stroke-width="7"/><path d="M34 72H92V84H34Z" fill="#fff4dc"${TR}stroke-width="6"/><path d="M34 34C22 30 12 32 5 26C8 40 18 48 34 50" fill="#fff"${TR}stroke-width="6"/><path d="M6 62H24M2 76H24" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`),
    r_ileri: sar(`<path d="M14 72C4 60 14 46 26 48C28 32 48 28 56 40C70 36 80 50 72 62C78 72 66 82 58 78H26C20 79 16 76 14 72Z" fill="#fff"${TR}stroke-width="6"/><path d="M50 58H84M70 42L88 58L70 74" fill="none"${TR}stroke-width="19"/><path d="M50 58H84M70 42L88 58L70 74" fill="none" stroke="#5fd070" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`),
    r_yetenek: sar(`<path d="M82 34A38 38 0 1 0 88 56" fill="none"${TR}stroke-width="19"/><path d="M82 34A38 38 0 1 0 88 56" fill="none" stroke="#6fe0d8" stroke-width="10" stroke-linecap="round"/><path d="M92 14L88 42L62 34Z" fill="#6fe0d8"${TR}stroke-width="6"/><path transform="translate(26 26) scale(.48)" d="${yilYol}" fill="#fff3a0"${TR}stroke-width="9"/>`),
    r_yagmur: sar(kalpS('', 'translate(2 2) scale(.52)') + kalpS('', 'translate(50 20) scale(.46)') + kalpS('', 'translate(20 54) scale(.42)'))
  });
  /* kılıçtaki on işaret: kalın, dolgun, oyma çizgi (tek renk: currentColor) */
  const cz = d => sar(`<g fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round">${d}</g>`);
  Object.assign(S, {
    m_yaprak: cz('<path d="M50 90V38M50 90C18 74 14 40 50 10C86 40 82 74 50 90M50 58L34 46M50 58L66 46"/>'), m_dalga: cz('<path d="M8 66C22 66 24 26 52 24C74 22 80 46 64 50C54 52 50 42 58 38M8 84C24 84 26 72 40 72C54 72 56 84 70 84C80 84 84 78 92 76"/>'),
    m_ruzgar: cz('<path d="M8 38H60C78 38 78 14 62 14C54 14 50 20 52 26M8 56H78C96 56 94 84 76 82C68 82 65 74 69 69M8 74H44C56 74 56 92 44 90"/>'), m_dag: cz('<path d="M6 84L40 20L60 56L68 42L94 84ZM29 42L40 50L50 40"/>'),
    m_kar: cz('<path d="M50 8V92M14 29L86 71M86 29L14 71M38 14L50 26L62 14M38 86L50 74L62 86M14 45L29 38L27 22M86 55L71 62L73 78M86 45L71 38L73 22M14 55L29 62L27 78"/>'), m_bulut: cz('<path d="M28 78C4 78 6 48 28 50C28 22 66 18 70 44C94 42 94 78 72 78Z"/>'),
    m_goz: cz('<path d="M6 52C28 18 72 18 94 52C72 84 28 84 6 52Z"/><circle cx="50" cy="51" r="13" fill="currentColor"/>'), m_alev: cz('<path d="M50 92C18 92 14 58 34 42C36 54 42 54 44 50C40 32 46 16 60 8C58 28 84 40 82 64C80 82 68 92 50 92ZM50 92C38 84 42 72 52 64C60 74 62 84 50 92"/>'),
    m_tuy: cz('<path d="M16 90L46 54M46 54C24 44 40 14 84 10C88 52 66 74 46 54ZM46 54L68 28"/>'), m_yildiz: cz(`<path d="${yil5}"/>`)
  });
  /* yuvanın kabartma biçimi: boşken de ne olduğu belli */
  const Y = {
    silah: '<g transform="rotate(42 50 50)"><path d="M50 0L62 16V62H38V16Z"/><rect x="22" y="62" width="56" height="11" rx="5"/><rect x="43" y="73" width="14" height="25" rx="5"/></g>',
    baslik: '<path d="M16 66C16 34 32 18 50 18C68 18 84 34 84 66V82C76 88 70 88 68 80L64 62H36L32 80C30 88 24 88 16 82Z"/><path d="M50 18V52M18 40C6 36 4 22 8 12C16 20 22 24 28 28M82 40C94 36 96 22 92 12C84 20 78 24 72 28"/>',
    zirh: '<path d="M28 14L42 22H58L72 14L94 34L82 52L76 48V86C60 94 40 94 24 86V48L18 52L6 34Z"/><path d="M50 24V88M26 62H74"/>'
  };
  function yedekIkon(yuva, renk) { const d = document.createElement('div'); d.className = 'cn-yedek'; d.innerHTML = sar(`<g fill="${typeof renk === 'string' ? renk : '#e7c98c'}"${TR}stroke-width="5">${Y[yuva] || Y.zirh}</g>`); return d; }
  const kopya = c => { if (!(c instanceof HTMLCanvasElement)) return c; const y = document.createElement('canvas'); y.width = c.width; y.height = c.height; y.getContext('2d').drawImage(c, 0, 0); return y; };
  const SAK = {}, DON = { baslik: [.16, -.5, 0], zirh: [.06, -.42, 0] };
  function ikon(kod, px) {
    const e = ESYA.liste[kod]; if (!e) return yedekIkon('zirh'); px = px || 288; const k = ESYA.kayit(kod), key = kod + '@' + px + (k ? k.duzey | 0 : 0); if (SAK[key]) return kopya(SAK[key]);
    try {
      if (e.yuva === 'silah') { if (window.IKON && IKON.esya && window.SILAH && (!SILAH.vurus || SILAH.vurus[kod])) { const c = IKON.esya(kod, px); if (c instanceof HTMLCanvasElement) return kopya(c); } }
      else if (window.IKON && IKON.ciz && window.GIYSI && GIYSI.olustur) { const m = ESYA.model(kod), s = GIYSI.liste[m] && GIYSI.olustur(m, { duzey: k ? k.duzey | 0 : 0 }), o = s && s.grup; if (o) { const c = IKON.ciz(o, px, { don: DON[e.yuva], doldur: .92 }); SAK[key] = c; return kopya(c); } }
    } catch (x) { MV.hata(x, 'canta.ikon ' + kod); }
    return yedekIkon(e.yuva, renk(e));
  }
  const renk = e => { const D = window.DIYAR && e && e.bolum && DIYAR[e.bolum]; return D ? D.renk : '#ecc98a'; };
  const el = (sinif, ic, ust) => { const d = document.createElement('div'); d.className = sinif; if (ic) d.innerHTML = ic; if (ust) ust.appendChild(d); return d; };
  const ses = (ad, o) => { if (window.SES && SES.cal) try { return SES.cal(ad, o); } catch (e) { } };
  const soz = a => { if (window.ANLATICI) try { (ANLATICI.dikkat || ANLATICI.soyle).call(ANLATICI, a); } catch (e) { } };

  /* ═════════ özellikler ve fark ═════════ */
  const OZ = ['guc', 'kalp', 'savunma', 'hiz'], AD = { guc: 'Güç', kalp: 'Kalp', savunma: 'Savunma', hiz: 'Hız' }, SIM = { guc: 'guc', kalp: 'kalp', savunma: 'r_kalkan', hiz: 'r_hiz', yetenek: 'r_yetenek', kalpbul: 'r_yagmur' };
  function ozellik() { const t = ESYA.toplam(), r = {}; for (const a of OZ) r[a] = { v: t.goster[a], ek: t.goster[a] - t.tabanGoster[a] }; return r; }
  /* eşyanın giysisize göre kattığı; karede en çok üçü: önce kendine özgü olan (rozetin ilki), sonra kalp ve savunma */
  const kazanc = e => e.yuva === 'silah' ? [] : ESYA.fark(e.kod, null).filter(q => q.artis > 0), ilkR = { kalkan: 'savunma', yagmur: 'kalpbul' };
  function ucu(e) { const z = kazanc(e), i = ilkR[e.rozet[0]] || e.rozet[0]; return z.filter(q => q.ad === i || q.ad === 'kalp' || q.ad === 'savunma').slice(0, 3); }
  const hap = q => `<u>${tek(S[SIM[q.ad]])}+${q.artis}</u>`;
  const farkBul = kod => ESYA.fark(kod).map(q => ({ ad: q.ad, eski: q.eski, yeni: q.yeni, yon: Math.sign(q.artis) }));
  const OK_ = '<svg class="ok" viewBox="0 0 20 20"><path d="M10 3L18 16H2Z" fill="currentColor" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/></svg>';
  const satir = q => `<div class="cn-sr ${q.yon > 0 ? 'cok' : q.yon < 0 ? 'az' : ''}"><i>${tek(S[SIM[q.ad]] || S.pir)}</i>` + (AD[q.ad] ? `<span>${AD[q.ad]}</span>` : '') + (q.ek !== undefined ? q.ek ? `<b>+${q.ek}</b>` : '<s>0</s>' : q.yeni !== undefined ? `<s>${q.eski}</s><q>→</q><b>${q.yeni}</b>` : '') + (q.yon ? OK_ : '') + '</div>';
  /* seçili eşyanın başlığı. f: farkBul() sonucu; yoksa eşyanın kattığı. im: işaret resmi */
  let farkK = null, sonF = null, bakis = false; function farkYaz(kod, f, im, r) {
    if (!D.fark) return; const e = ESYA.liste[kod]; if (!e) return; if (!bakis) sonF = [kod, f, im, r]; const T = ESYA.takili(e.yuva).kod === kod; let R = f && f.length ? f : f && !T ? [] : kazanc(e).map(a => ({ ad: a.ad, ek: a.artis, yon: 0 })); if (e.yuva === 'silah' && !f) R = [{ ad: 'guc', ek: Math.round(ESYA.toplam().guc), yon: 0 }]; if (!R.length) R = [{ ad: e.yuva === 'zirh' ? 'savunma' : 'kalp', ek: 0, yon: 0 }];
    farkK = kod; D.fark.className = 'cn-fark s' + R.length; D.fark.style.setProperty('--r', r || renk(e)); D.fark.innerHTML = `<div class="cn-kc${im ? ' im' : ''}">${im || ''}${T && !im ? `<b class="cn-tik">${S.tik}</b>` : ''}</div><div class="cn-srl">${R.map(satir).join('')}</div>`; if (!im) D.fark.firstChild.prepend(ikon(kod, 320)); farkSig();
  }
  /* uzun sayılar da sığsın: yazı gerekirse azıcık küçülür */
  function farkSig() { const l = D.fark.lastChild, y = D.fark.style; if (!l) return; y.removeProperty('--fs'); if (l.clientWidth && l.scrollWidth > l.clientWidth) y.setProperty('--fs', Math.floor(parseFloat(getComputedStyle(l.firstChild).fontSize) * l.clientWidth / l.scrollWidth * 9.8) / 10 + 'px'); }
  /* ═════════ sahne: kadife, şafak penceresi, ahşap kaide, canlı Feza ═════════ */
  const sahne = new THREE.Scene(), kam = new THREE.PerspectiveCamera(18, 1, .5, 60), U = { uP: { value: new THREE.Vector4() }, uA: { value: new THREE.Vector4() }, uT: { value: 0 }, uPat: { value: 0 }, uR: { value: new THREE.Color('#ffd84a') } };
  let ortu = null;   // pencerenin dışını en üstte yeniden boyar: savrulan kılıç kemerin arkasında kalır, dışarı hiç çıkmaz
  let k = null, kuruldu = null, don = 0, donH = 0, tutuyor = false, bosta = 0, patla = 0, arkaM = null, kaide = null, pozT = 0;
  function arka(dis) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: U, transparent: !!dis, defines: dis ? { DIS: 1 } : {}, depthTest: false, depthWrite: false, vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,1.,1.); }', fragmentShader: `
      varying vec2 v; uniform vec4 uP,uA; uniform float uT,uPat; uniform vec3 uR;
      float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); } float g(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      float bl(vec2 q,vec2 c,float s){ vec2 p=(q-c)/s; float d=min(length(p*vec2(1.,1.6))-.34,min(length((p-vec2(.30,.05))*vec2(1.,1.4))-.24,length((p+vec2(.32,-.06))*vec2(1.,1.5))-.22)); return 1.-smoothstep(-.03,.03,d); }
      void main(){ vec2 px=vec2(v.x,1.-v.y)*uP.xy; vec2 q=(px-uA.xy)/uA.z; float al=uA.w; float d=q.y<0.?length(q)-1.:max(abs(q.x)-1.,q.y-al); float w=1.3/uA.z;
        #ifdef DIS
        if(d<-w) discard;
        #endif
        /* kadife: gece mavisi, yumuşak ışık, seyrek yıldız tozu */
        vec2 n=v-vec2(.30,.55); vec3 kd=mix(vec3(.155,.205,.46),vec3(.055,.075,.215),smoothstep(.05,.85,length(n*vec2(1.,.8)))); kd*=.95+.08*g(px*.035)+.04*g(px*.5);
        vec2 z=px/uP.z,c=floor(z),f=fract(z)-.5; float s=h(c); vec2 o=f-(vec2(h(c+3.1),h(c+7.7))-.5)*.6; float r=length(o)*uP.z; float yl=smoothstep(2.2,.4,r)+exp(-r*.35)*.25; kd+=vec3(1.,.85,.5)*yl*step(.55,s)*(.35+.3*sin(uT*1.2+s*50.));
        kd+=vec3(.95,.62,.35)*exp(-max(d,0.)*3.2)*.22;
        /* pencere: şafak vakti, uzakta dağın tepesindeki kule */
        float y=q.y/al; vec3 ic=mix(vec3(.20,.25,.60),vec3(.62,.47,.78),smoothstep(-.75,.10,y)); ic=mix(ic,vec3(1.,.70,.60),smoothstep(-.10,.42,y)); ic=mix(ic,vec3(1.,.89,.60),smoothstep(.28,.62,y)); vec2 gn=q-vec2(0.,al*.52); float R=length(gn); ic+=vec3(1.,.82,.45)*exp(-R*R*2.6)*.55;
        float a=atan(gn.x,-gn.y); ic+=vec3(1.,.88,.6)*(smoothstep(.35,.95,.5+.5*sin(a*11.+uT*.12))*.12)*smoothstep(1.7,.25,R)*step(gn.y,.3);
        for(int i=0;i<2;i++){ float k=float(i); vec2 t=q*(6.+k*3.); vec2 e=floor(t); float b=h(e+k*9.); ic+=vec3(1.,.97,.85)*smoothstep(.10,.0,length(fract(t)-.5-(vec2(b,h(e+4.))-.5)*.6))*step(.62,b)*smoothstep(-.05,-.5,y)*(.5+.5*sin(uT*1.5+b*40.)); }
        ic=mix(ic,vec3(1.,.90,.88),bl(q,vec2(-.62+.05*sin(uT*.1),-.18),.55)*.55); ic=mix(ic,vec3(1.,.86,.82),bl(q,vec2(.66-.05*sin(uT*.08),-.42),.42)*.5);
        float D1=al*.50-.52*exp(-pow((q.x+.60)*3.6,2.))-.10*g(vec2(q.x*5.,1.)); float ku=max(abs(q.x+.60)-.030,al*.5-.70-q.y); D1=min(D1,ku<0.?q.y-.01:9.); ic=mix(ic,vec3(.66,.52,.80),smoothstep(D1-w,D1+w,q.y)*.75); ic+=vec3(1.,.85,.4)*exp(-length(q-vec2(-.60,al*.5-.72))*16.)*(.75+.2*sin(uT*2.));
        float D2=al*.60-.18*g(vec2(q.x*3.+4.,2.))-.07*sin(q.x*3.5+1.); ic=mix(ic,mix(vec3(.50,.62,.72),vec3(.98,.80,.62),smoothstep(.5,.0,abs(q.x))*.4),smoothstep(D2-w,D2+w,q.y)); float D3=al*.74-.12*g(vec2(q.x*4.+9.,5.)); ic=mix(ic,vec3(.34,.52,.60),smoothstep(D3-w,D3+w,q.y));
        ic+=mix(uR,vec3(1.),.35)*uPat*(.25+.8*smoothstep(.35,.7,.5+.5*sin(a*12.+uT*1.6)))*smoothstep(1.9,.0,R);
        for(int i=0;i<2;i++){ float k=float(i); vec2 t=vec2(q.x*(2.2+k),q.y*(2.2+k)+uT*(.09+.05*k)); vec2 e=floor(t); float b=h(e+k*7.+30.); vec2 m=fract(t)-.5-vec2(sin(uT*.7+b*6.)*.25,(b-.5)*.5); ic+=vec3(1.,.85,.45)*smoothstep(.07*b+.02,.0,length(m))*(.5+.5*sin(uT*2.+b*40.))*step(.45,b); }
        ic*=1.-.30*smoothstep(-.16,0.,d);
        vec3 c0=mix(ic,kd,smoothstep(-w,w,d)); float al1=1.-smoothstep(-w,w,abs(d-.012)-.012), al2=1.-smoothstep(-w,w,abs(d-.055)-.004); vec3 au=mix(vec3(.90,.62,.25),vec3(1.,.90,.62),.5+.5*sin(atan(q.x,-q.y)*2.-q.y*2.)); c0=mix(c0,au,max(al1,al2*.8)); gl_FragColor=vec4(c0,1.); }` })); m.frustumCulled = false; m.renderOrder = dis ? 90 : -50; return m;
  }
  async function kur() {
    sahne.add(arkaM = arka(), ortu = arka(true)); kaide = new THREE.Group(); sahne.add(kaide);
    const tahta = MV.boya({ isl: .25, yum: .08, desen: 'float a=atan(p.x,p.z), r=length(p.xz); if(vNo.y>.7){ float h=gr(vec2(r*26.+gr(p.xz*4.)*3.,1.)); c=mix(R(214.,152.,96.),R(238.,186.,122.),h); c=mix(c,R(150.,92.,58.),1.-ks(.012,abs(r-.62))); c=mix(c,R(255.,226.,140.),1.-ks(.012,abs(r-.56))); float s=abs(mod(a+.314,.628)-.314); c=mix(c,R(255.,220.,120.),(1.-ks(.028,s*r))*step(.40,r)*step(r,.52)); } else { c=mix(R(176.,112.,70.),R(204.,140.,88.),gr(vec2(a*12.,p.y*5.))); }' }), altin = MV.boya({ isl: .8, renk: '#f6c65a' });
    const ekle = (g, m, y, c) => { const o = MV.parca ? MV.parca(g, m, c) : new THREE.Mesh(g, m); o.position.y = y; kaide.add(o); return o; };
    ekle(new THREE.CylinderGeometry(.74, .80, .17, 48), tahta, -.085, 2.4); ekle(new THREE.TorusGeometry(.755, .020, 8, 56).rotateX(Math.PI / 2), altin, -.012, 0); ekle(new THREE.TorusGeometry(.80, .020, 8, 56).rotateX(Math.PI / 2), altin, -.155, 0);
    const gl = new THREE.Mesh(new THREE.CircleGeometry(.42, 28).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: 'varying vec2 v; void main(){ v=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying vec2 v; void main(){ gl_FragColor=vec4(.30,.14,.26,.50*smoothstep(1.,.35,length(v))); }' })); gl.position.y = .012; kaide.add(gl);
    try { if (window.FEZA && FEZA.yukle) { await FEZA.yukle(); k = FEZA.kur(); } else { await KARAKTER.yukle('feza'); k = KARAKTER.olustur('feza', 'biz'); } sahne.add(k.grup); kuc0 = k.grup.scale.x; giydir(); gosteriKur(); } catch (e) { MV.hata(e, 'canta.feza'); }
  }
  /* ---------- gösteri: yetenek resmine dokununca Feza burada yapar (yalnız ışık: yer mührü, savrulan kuşak, uçan yıldızlar) ---------- */
  const G3 = { t: 9, sure: 1, m: null }, GOS = { hamle: { s: 1, d: 0, k: 1, y: 0 }, kasirga: { s: 2.1, d: 0, k: 2, y: 1 }, atlayis: { s: 1.5, d: 1, k: 0, y: 2, gec: .62 } };
  function gosteriKur() {
    const v = 'varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', M = (f, u) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: Object.assign({ uT: { value: 0 }, uP: { value: 0 }, uM: { value: 0 }, uA: { value: new THREE.Color() }, uB: { value: new THREE.Color() } }, u), vertexShader: v, fragmentShader: 'varying vec2 v; uniform float uT,uP,uM; uniform vec3 uA,uB;\n' + f });
    /* yer: 1 dalga · 2 çiçek · 3 mühür · 4 takım halesi */
    const yer = M('void main(){ vec2 q=v*2.-1.; float r=length(q), a=atan(q.x,q.y), g=0., b=0.; if(uM<1.5){ float R=.25+.75*sqrt(uP); g=smoothstep(.16,.0,abs(r-R))+smoothstep(.10,.0,abs(r-R*.66))*.6; b=smoothstep(.05,.0,abs(r-R)); } else if(uM<2.5){ float o=min(1.,uP*3.); float R=(.55+.35*abs(cos(a*3.+uT*.5)))*o; g=smoothstep(R,R-.10,r)*.75; b=smoothstep(.05,.02,abs(r-R))+smoothstep(.24,.16,r)*.9; } else if(uM<3.5){ float o=min(1.,uP*3.); float s=cos(floor(.5+(a+uT)/1.2566)*1.2566-(a+uT))*r; g=smoothstep(.96*o,.7*o,r)*.35+smoothstep(.05,.0,abs(r-.86*o)); b=smoothstep(.03,.01,abs(r-.86*o))+smoothstep(.035,.015,abs(s-.42*o))*step(r,.80*o)+smoothstep(.03,.01,abs(r-.62*o))*.6; } else { g=smoothstep(1.,.3,r)*(.45+.35*smoothstep(.3,.8,.5+.5*sin(a*10.+uT*1.4))); b=smoothstep(.03,.0,abs(r-.80))*.8; } float so=uM>3.5?1.:1.-smoothstep(.72,1.,uP); vec3 c=mix(mix(uA,uB,r),vec3(1.,.99,.88),clamp(b,0.,1.)*.75); gl_FragColor=vec4(c,clamp(g+b,0.,1.)*so); }');
    /* kuşak: 1 tek savuruş · 2 dönen kasırga · 3 sarmalayan kurdele · 4 takım ışığı */
    const ku = M('void main(){ float y=v.y,a=v.x,g=0.,b=0.; if(uM<1.5){ float h=fract(a-uP*1.15+.5); float k=smoothstep(.0,.55,h)*step(h,.6); float w=abs(y-.5)*2.; g=k*smoothstep(1.,.2,w); b=k*smoothstep(.35,.1,w)*step(.35,h); } else if(uM<2.5){ float h=fract(a*2.-uT*1.9+y*.35); g=smoothstep(.15,.95,h)*smoothstep(0.,.2,y)*smoothstep(1.,.7,y); b=smoothstep(.80,.97,h)*g; } else if(uM<3.5){ float w=abs(y-.5-.28*sin(a*12.566+uT*4.)); g=smoothstep(.17,.05,w)*.9+.12*smoothstep(1.,.0,y); b=smoothstep(.06,.02,w); } else { float h=.5+.5*sin(a*50.3+sin(uT*.8+a*25.1)*1.5); g=smoothstep(.45,1.,h)*pow(1.-y,1.6)*.55; } float so=uM>3.5?1.:smoothstep(0.,.08,uP)*(1.-smoothstep(.75,1.,uP)); vec3 c=mix(mix(uA,uB,y),vec3(1.,.99,.9),clamp(b,0.,1.)*.8); gl_FragColor=vec4(c,clamp(g+b*.5,0.,1.)*so); }');
    const ekle = (g, m, y, o) => { const a = new THREE.Mesh(g, m); a.position.y = y; a.renderOrder = o; a.visible = false; a.frustumCulled = false; sahne.add(a); return a; }, dz = new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2), sl = new THREE.CylinderGeometry(1, 1, 1, 40, 1, true);
    G3.yer = ekle(dz, yer, .03, 5); G3.ku = ekle(sl, ku, .8, 6);
    const sh = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5, r = i % 2 ? .055 : .115; sh[i ? 'lineTo' : 'moveTo'](Math.sin(a) * r, Math.cos(a) * r); } const yg = new THREE.ExtrudeGeometry(sh, { depth: .03, bevelEnabled: true, bevelSize: .014, bevelThickness: .014, bevelSegments: 2 }); G3.ym = MV.boya({ isl: 1, renk: '#ffe066' }); G3.y = new THREE.InstancedMesh(yg, G3.ym, 14); if (MV.konturEkle) MV.konturEkle(G3.y, 2.4).frustumCulled = false; G3.y.frustumCulled = false; G3.y.visible = false; sahne.add(G3.y);
  }
  const M4 = new THREE.Matrix4(), Q4 = new THREE.Quaternion(), E4 = new THREE.Euler(), P4 = new THREE.Vector3(), S4 = new THREE.Vector3(), renkler = () => { const D = window.DIYAR, n = ESYA.takili('silah').no, d = D && n && D[D.sira[n - 1]]; return d ? [d.renk, d.renk2] : ['#ffb52e', '#ff7a2a']; };
  function gosteri(kod) {
    if (!k || !G3.yer) return; const g = GOS[kod]; if (!g) return; G3.g = g; G3.t = -(g.gec || .12); G3.sure = g.s; const [a, b] = renkler(); for (const m of [G3.yer, G3.ku]) { m.material.uniforms.uA.value.set(a).convertLinearToSRGB(); m.material.uniforms.uB.value.set(b).convertLinearToSRGB(); } G3.yer.material.uniforms.uM.value = g.d; G3.ku.material.uniforms.uM.value = g.k; U.uR.value.set(a); patla = .8; donH = 0; tutuyor = false; geri(); oyna(kod); duy('mutlu'); pozT = g.s + .5; if (window.SES) ses('vurAgir');
  }
  function gosteriKare(dt) {
    if (!G3.yer) return; const t = U.uT.value;
    G3.t += dt; const g = G3.g, p = g ? G3.t / G3.sure : 2, on = p >= 0 && p < 1; G3.yer.visible = on && g.d > 0; G3.ku.visible = on && g.k > 0; G3.y.visible = on; if (!on) return; for (const m of [G3.yer, G3.ku]) { m.material.uniforms.uP.value = p; m.material.uniforms.uT.value = t; }
    G3.yer.scale.setScalar(g.d === 1 ? 1.7 : 1.45); if (g.k === 2) { G3.ku.scale.set(1.15, 1.1, 1.15); G3.ku.position.y = .75; } else if (g.k === 3) { G3.ku.scale.set(.85, .8, .85); G3.ku.position.y = .42; } else { G3.ku.scale.set(1.15 + p * .3, .36, 1.15 + p * .3); G3.ku.position.y = .8; }
    for (let i = 0; i < 14; i++) { const u = i / 14, a = u * 6.283; let x = 0, y = 0, z = 0, s = 1 - p * p; if (g.y === 0) { x = Math.sin(a) * (.5 + p); y = .7 + Math.cos(a * 3) * .4; z = Math.cos(a) * (.5 + p); } else if (g.y === 1) { const r = .75 + .25 * Math.sin(a * 2 + p * 5); x = Math.sin(a + p * 8) * r; z = Math.cos(a + p * 8) * r; y = .15 + ((u * 3 + p * 1.6) % 1) * 1.4; } else if (g.y === 2) { const q = Math.min(1, p * 1.6); x = Math.sin(a) * (.3 + q); z = Math.cos(a) * (.3 + q); y = .1 + 1.7 * q * (1 - q) * 2 * (.6 + .4 * Math.sin(i * 7)); } else if (g.y === 3) { const q = kis(p * 1.7 - u * .6, 0, 1), w = (i % 5 - 2) * .34; x = w * q; y = .95 + Math.sin(q * 3.1) * .25 + (i % 3) * .1; z = .35 + q * 1.6; s = q <= 0 || q >= 1 ? 0 : 1; } else { const q = kis(p * 1.8 - u * .8, 0, 1); x = Math.sin(i * 2.4) * (.35 + .5 * u); z = Math.cos(i * 2.4) * (.35 + .4 * u); y = 2.3 * (1 - q) + .05; s = q <= 0 || q >= 1 ? 0 : 1.2; } if (z > 0) s *= kis((Math.abs(x) - .42) / .2, 0, 1);   /* yüzün önünden yıldız geçmez */ E4.set(0, p * 7 + i, p * 5 + i); M4.compose(P4.set(x, y, z), Q4.setFromEuler(E4), S4.set(s, s, s)); G3.y.setMatrixAt(i, M4); } G3.y.instanceMatrix.needsUpdate = true;
  }
  function giydir() {
    if (!k) return; const G = ESYA.giyim();
    try { if (window.GIYSI && GIYSI.giydir) GIYSI.giydir(k, G); else if (window.SILAH && k.tak && G.silah) k.tak('el', SILAH.olustur(G.silah)); } catch (e) { MV.hata(e, 'canta.giydir'); }
  }
  const duy = a => { if (k && k.duygu) try { k.duygu(a); } catch (e) { } };
  const oyna = (ad, o) => { if (k) try { k.oynat ? k.oynat(ad, o) : k.anim(ad, o); } catch (e) { MV.hata(e, 'canta.oynat'); } };

  /* ═════════ sayfa ═════════ */
  const D = {}, EN_COK = 6; let acik = false, sec = null, L = [], olc = {}, once = null, asilCiz = null, elT = 0, kiv = [], soguk = 0;
  function sayfa() {
    if (D.kok) return; const K = D.kok = el('', '', document.body); K.id = 'canta';
    el('cn-cer', '', K); for (const a of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const d = el('cn-kose', S.kose, K); d.style[a[0] ? 'right' : 'left'] = d.style[a[1] ? 'bottom' : 'top'] = 'var(--kb)'; d.style.transform = `scale(${a[0] ? -1 : 1},${a[1] ? -1 : 1})`; }
    D.yuva = {}; for (const y of YUVA) { D.yuva[y] = el('cn-yuva', '', K); D.yuva[y].dataset.y = y; }
    D.yet = [0, 1, 2].map(i => { const q = el('cn-yet', '', K); q.dataset.i = i; return q; });
    D.durum = el('cn-durum', '', K); D.st = {}; for (const a of OZ) { const q = el('cn-oz', `<i>${tek(S[SIM[a]])}</i><span>${AD[a]}</span><b>0</b><em></em>`, D.durum); D.st[a] = { d: q, b: q.children[2], e: q.children[3], v: -1, g: 0 }; }
    D.panel = el('cn-panel', '', K); D.fark = el('cn-fark', '', D.panel); D.iz = el('cn-izgara', '', D.panel); D.kapat = el('cn-kapat', S.kapat, K);
    for (let i = 0; i < 16; i++) { const d = el('cn-kiv', S.pir, K); d.style.display = 'none'; kiv.push({ d, t: 9, s: 0 }); }
    K.addEventListener('pointerdown', bas); K.addEventListener('pointermove', surt); K.addEventListener('pointerup', birak); K.addEventListener('pointercancel', birak);
  }
  const yer = (d, x, y, w, h) => { const s = d.style; s.left = Math.round(x) + 'px'; s.top = Math.round(y) + 'px'; s.width = Math.round(w) + 'px'; s.height = Math.round(h) + 'px'; };
  /* her şey altın çerçevenin içinde: köşe süsünün (--ks) kutusuna hiçbir kutu girmez; üst 36, alt 64 px boş */
  function yerles() {
    if (!acik) return; const W = innerWidth, H = innerHeight, g = MV.guvenli || { ustPx: 36, altPx: 64 }, dik = W < H, kucuk = Math.min(W, H) < 560, kb = kucuk ? 6 : 12, ks = kucuk ? 32 : 62, kn = kucuk ? 24 : 42, ust = Math.max(36, g.ustPx, kb + ks + (kucuk ? 4 : 8)), alt = H - Math.max(64, g.altPx, kb + ks + 6), O = olc = { W, H, dik, kucuk, kb, ks }, st = D.kok.style, kp = kucuk ? 46 : 68;
    st.setProperty('--kb', kb + 'px'); st.setProperty('--ks', ks + 'px'); st.setProperty('--kp', kp + 'px'); D.kok.classList.toggle('kucuk', kucuk); D.kok.classList.toggle('dik', dik);
    const zw = dik ? W - 2 * kn : W * (kucuk ? .52 : .55) - kn, zh = dik ? (alt - ust) * .52 : alt - ust, x0 = kn, y0 = ust; O.z = { x: x0, y: y0, w: zw, h: zh };
    /* yuvalar: en solda üst üste */
    const ys = O.ys = kucuk ? 50 : Math.round(Math.min(zh * .13, 100)), b = O.b = Math.round(Math.min((zh - (kucuk ? 40 : 60)) / 3, zw * .21, 146)), ay = kucuk ? 16 : 28; st.setProperty('--b', b + 'px');
    /* pencere; altında dört özellik, onun altında yetenekler (telefonda sağ yanda) */
    const ax = x0 + b + (kucuk ? 14 : 30), aw = zw - b - (kucuk ? 14 + ys + 10 : 30), sh = kucuk ? 23 : Math.round(kis(zh * .052, 38, 44)), dh = 2 * sh + (kucuk ? 4 : 8), pt = y0 + 2, pb = kucuk ? y0 + zh - dh - 9 : y0 + zh - ys - dh - 34, hw = Math.min(aw / 2 - 4, (pb - pt) * .56, 260), fx = O.fx = ax + aw / 2, yt0 = kucuk ? y0 + (zh - 3 * b - 2 * ay) / 2 : pt + Math.max(0, (pb - pt - 3 * b - 2 * ay) / 2);
    YUVA.forEach((y, i) => yer(D.yuva[y], x0 + 6, yt0 + i * (b + ay), b, b));
    D.yet.forEach((d, i) => { yer(d, kucuk ? x0 + zw - ys : fx + (i - 1) * ys * 1.25 - ys / 2, kucuk ? y0 + (pb - pt) / 2 - ys / 2 + (i - 1) * (ys + 12) : y0 + zh - ys, ys, ys); });
    const dw = Math.min(kucuk ? aw + ys + 10 : aw, 500); st.setProperty('--sh', sh + 'px'); yer(D.durum, kucuk ? ax : fx - dw / 2, pb + (kucuk ? 9 : 16), dw, dh);
    O.pen = { hw, ust: pt, alt: pb }; U.uP.value.set(W, H, kucuk ? 60 : 92, 0); U.uA.value.set(fx, pt + hw, hw, Math.max(.05, (pb - pt - hw) / hw));
    /* Feza, en büyük kılıcıyla da kemerin içinde; kaide tabanı pencerenin altından yukarıda */
    const fh = Math.min((pb - pt) * .58, hw * 1.14) * (kucuk || dik ? .94 : 1), vh = 1.7 * H / fh, uz = vh / 2 / Math.tan(kam.fov * Math.PI / 360), ayak = pb - fh * .225; kam.aspect = W / H; kam.position.set(0, .85 + uz * .13, uz); kam.lookAt(0, .85, 0); kam.setViewOffset(W, H, W / 2 - fx - hw * .09, H / 2 - (ayak - fh / 2), W, H); kam.updateProjectionMatrix();
    /* kitap sayfası: başında seçilen eşyanın farkı (sağında kapatma), altında kareler */
    const px = dik ? kn : x0 + zw + (kucuk ? 16 : 32), py = dik ? y0 + zh + 24 : ust, pw = W - px - kn, ph = alt - py, pay = O.pay = kucuk ? 12 : 24, hb = O.hb = kucuk ? 66 : Math.round(kis(ph * .17, 104, 138)); yer(D.panel, px, py, pw, ph); D.panel.style.setProperty('--gx', dik ? '0' : '60px'); D.panel.style.setProperty('--gy', dik ? '60px' : '0');
    yer(D.kapat, dik ? W - kn - kp : px + pw - kp - pay + 4, dik ? ust : py + pay - 4, kp, kp); yer(D.fark, pay, pay - 2, pw - 2 * pay - (dik ? 0 : kp + (kucuk ? 4 : 10)), hb - pay); st.setProperty('--hb', hb - pay + 'px'); yer(D.iz, 0, hb, pw, ph - hb); O.iw = pw; O.ih = ph - hb; O.px = px; O.py = py + hb; farkSig(); diz();
  }
  /* kareler sığabildiği kadar iri (en çok altı tane: hiç kaydırma yok) */
  function diz() {
    const O = olc; if (sec === 'silah') return kilicDiz(); const N = Math.max(L.length, 1), g = O.kucuk ? 12 : 24, pay = O.kucuk ? 16 : 36, w = O.iw - 2 * pay, h = O.ih - pay - (O.kucuk ? 10 : 18); let iyi = 0, n = 2; for (let a = 2; a <= 6; a++) { const r = Math.ceil(N / a), q = Math.min((w - g * (a - 1)) / a, (h - g * (r - 1)) / r, 196); if (q > iyi) { iyi = q; n = a; } }
    const q = O.k = Math.floor(iyi), r = Math.ceil(N / n), gx = (O.iw - q * n - g * (n - 1)) / 2, gy = Math.max(O.kucuk ? 8 : 14, (O.ih - q * r - g * (r - 1)) / 2 - (O.kucuk ? 3 : 10)); D.kok.style.setProperty('--k', q + 'px'); L.forEach((o, i) => { o.d.style.left = Math.round(gx + (i % n) * (q + g)) + 'px'; o.d.style.top = Math.round(gy + ((i / n) | 0) * (q + g)) + 'px'; });
  }
  /* ---------- eşya karesi ---------- */
  function kareYap(d, e, o) {
    o = o || {}; const D0 = window.DIYAR && e.bolum && DIYAR[e.bolum]; d.className = 'cn-kare' + (o.yok ? ' yok' : '') + (o.takili ? ' ustte' : '') + (o.yeni ? ' yeni' : '') + (o.daha ? ' daha' : ''); d.style.setProperty('--r', renk(e));
    let h = '<div class="cn-zem"></div><div class="cn-ic"></div>'; if (o.yok) h += D0 ? `<i class="cn-nere">${S['m_' + D0.isaret] || ''}</i>` : '';
    else { if (e.yuva !== 'silah') { const z = ucu(e); if (z.length) h += `<span class="cn-roz n${z.length}">` + z.map(hap).join('') + '</span>'; } if (o.duzey > 0) h += `<span class="cn-duz">${S.yil.repeat(Math.min(3, o.duzey))}</span>`; if (o.yeni) h += `<i class="cn-yil">${S.pir}</i><i class="cn-yil i">${S.pir}</i>`; if (o.takili) h += `<b class="cn-tik">${S.tik}</b>`; }
    d.innerHTML = h; d.querySelector('.cn-ic').appendChild(ikon(e.kod, 320)); return d;
  }
  const yaz = o => { const s = o.d.style.cssText; kareYap(o.d, o.e, o); o.d.style.cssText += ';' + s; o.d.style.animationDelay = ''; o.d.dataset.k = o.kod; };
  const bilgi = kod => { const e = ESYA.liste[kod], c = ESYA.kayit(kod), t = ESYA.takili(e.yuva).kod === kod; return { kod, e, yok: !c, takili: t, duzey: c ? c.duzey | 0 : 0, yeni: !!(c && c.yeni && !t), daha: false }; };
  function yuvalar() {
    const Y0 = {}; for (const e of ESYA.canta()) if (bilgi(e.kod).yeni) Y0[e.yuva] = 1;
    for (const y of YUVA) { const e = ESYA.takili(y), d = D.yuva[y], b = bilgi(e.kod); d.className = 'cn-yuva' + (sec === y ? ' sec' : ''); d.style.setProperty('--r', renk(e)); d.innerHTML = `<div class="cn-kab">${sar('<g fill="currentColor">' + Y[y] + '</g>')}</div><div class="cn-ic"></div>` + (b.duzey ? `<span class="cn-duz">${S.yil.repeat(b.duzey)}</span>` : '') + (Y0[y] ? '<b class="cn-nokta"></b>' : ''); d.querySelector('.cn-ic').appendChild(ikon(e.kod, 320)); }
    D.yet.forEach((d, i) => { const T = window.SINIF && SINIF.liste && SINIF.liste.savasci, kd = T && T.yetenek[i]; if (!kd) { d.style.visibility = 'hidden'; return; } d.style.visibility = ''; let a = true; try { a = SINIF.durum(i).acik; } catch (e) { } const key = kd + a; d.classList.toggle('kapali', !a); if (d._k === key) return; d._k = key; d.dataset.k = kd; d.innerHTML = '<div class="cn-yic"></div>'; let c = null; try { c = window.IKON && IKON.yetenek && IKON.yetenek(kd, 256); } catch (e) { MV.hata(e, 'canta.yetenek'); } d.firstChild.appendChild(c ? kopya(c) : yedekIkon('silah')); if (!a) { let q = null; try { q = IKON.ad('kilit', 128); } catch (e) { } if (q) el('cn-kilit', '', d).appendChild(kopya(q)); } });
  }
  function kareler(can) {
    D.iz.innerHTML = ''; L = []; if (sec === 'silah') return kilicSayfa(can); L = Object.keys(ESYA.liste).filter(a => ESYA.liste[a].yuva === sec).slice(0, EN_COK).map(bilgi);
    const ye = L.find(o => o.yeni); farkYaz(ye ? ye.kod : ESYA.takili(sec).kod, ye ? farkBul(ye.kod) : null);
    L.forEach((o, i) => { o.d = el('', '', D.iz); yaz(o); if (can) { o.d.classList.add('gel'); o.d.style.animationDelay = i * .04 + 's'; } }); diz();
  }
  function tazele() { L.forEach((o, i) => { const b = bilgi(o.kod); if (b.takili !== o.takili || b.yeni !== o.yeni || b.duzey !== o.duzey) { b.d = o.d; L[i] = b; yaz(b); } }); }

  /* ═════════ kılıç sayfası: tek kılıç, on işaret ═════════ */
  function kilicSayfa(can) {
    const n = ESYA.takili('silah').no, A = window.DIYAR ? DIYAR.sira : []; D.kl = el('cn-kilic' + (can ? ' gel' : ''), `<div class="cn-hale">${tek(S.isin)}</div><div class="cn-kres"></div>`, D.iz); D.kl.lastChild.appendChild(ikon('kilic' + n, 640));
    D.mad = A.map((a, i) => { const d = el('cn-mad' + (i < n ? ' var' : i === n ? ' sira' : ''), S['m_' + DIYAR[a].isaret] || S.yil, D.iz); d.style.setProperty('--r', DIYAR[a].renk); d.dataset.m = i; if (can) { d.classList.add('gel'); d.style.animationDelay = .08 + i * .035 + 's'; } return d; }); if (n) isaretFark(n - 1); else farkYaz('kilic0'); kilicDiz();
  }
  function kilicDiz() {
    const O = olc, yan = O.iw > O.ih * 1.25, pay = O.kucuk ? 16 : 36, N = 5, g = O.kucuk ? 8 : 16; if (!D.kl) return; let m, sx, sy;
    if (yan) { const kw = Math.min(O.ih - 2 * pay, O.iw * .42, 400); yer(D.kl, pay, (O.ih - kw) / 2, kw, kw); const x0 = kw + 2 * pay, ow = O.iw - x0 - pay, oh = O.ih - 2 * pay; let c = 2; m = 0; for (const a of [2, 4, 5]) { const r = Math.ceil(10 / a), q = Math.min((ow - g * (a - 1)) / a, (oh - g * (r - 1)) / r, 100); if (q > m) { m = q; c = a; } } const r = Math.ceil(10 / c), son = 10 - c * (r - 1); sx = i => { const n = i >= c * (r - 1) ? son : c; return x0 + (ow - m * n - g * (n - 1)) / 2 + (i % c) * (m + g); }; sy = i => (O.ih - m * r - g * (r - 1)) / 2 + ((i / c) | 0) * (m + g); }
    else { m = Math.min((O.iw - 2 * pay - g * (N - 1)) / N, O.kucuk ? 48 : 92); const mh = 2 * m + g, kw = Math.min(O.iw - 2 * pay, O.ih - mh - 2.2 * pay, 420), bos = (O.ih - kw - mh) / 3; yer(D.kl, (O.iw - kw) / 2, bos, kw, kw); sx = i => (O.iw - m * N - g * (N - 1)) / 2 + (i % N) * (m + g); sy = i => bos * 2 + kw + ((i / N) | 0) * (m + g); }
    D.kok.style.setProperty('--m', Math.floor(m) + 'px'); D.mad.forEach((d, i) => { d.style.left = Math.round(sx(i)) + 'px'; d.style.top = Math.round(sy(i)) + 'px'; });
  }
  /* işaretin güce kattığı: sondaki sayı bugünkü toplam güçle aynı */
  function isaretFark(i) { const s = ESYA.takili('silah'), kt = ESYA.toplam().guc / s.guc, a = DIYAR.sira[i], es = Math.round(ESYA.kilic(i).guc * kt), ye = Math.round(ESYA.kilic(i + 1).guc * kt); farkYaz('kilic' + s.no, [{ ad: 'guc', eski: es, yeni: ye, yon: 1 }], S['m_' + DIYAR[a].isaret], DIYAR[a].renk); D.mad.forEach((d, j) => d.classList.toggle('secili', j === i)); }
  let selam = null, selT = 0;
  function isaretBas(d) {
    const i = +d.dataset.m, a = DIYAR.sira[i], v = d.classList.contains('var'); d.classList.remove('gel', 'sars', 'bas2'); void d.offsetWidth; if (!v) { d.classList.add('sars'); return ses('sek', { guc: .5 }); }
    d.classList.add('bas2'); isaretFark(i); D.fark.classList.add('gel'); selamSil(); const dev = DIYAR[a].dev; let c = null; try { if (window.IKON && IKON.SIMGE && IKON.SIMGE['k_' + dev]) c = kopya(IKON.ad('k_' + dev, 256)); } catch (e) { }
    selam = el('cn-selam', c ? '' : S['m_' + DIYAR[a].isaret], D.kl); selam.style.setProperty('--r', DIYAR[a].renk); if (c) selam.appendChild(c); selT = 1.9; if (window.SES && SES.cal) { ses('esya'); ses('s_' + dev); } const r = d.getBoundingClientRect(); serp(r.left + r.width / 2, r.top + r.height / 2, 8, 70); U.uR.value.set(DIYAR[a].renk); patla = .8; oyna('sevin3'); duy('mutlu'); pozT = 1.6; geri(); donH = 0;
  }
  function selamSil() { if (selam) { selam.remove(); selam = null; } }

  function durumYaz(ilk) {
    const t = ozellik(); for (const a of OZ) { const q = D.st[a], v = t[a].v, ek = t[a].ek; q.e.textContent = ek > 0 ? '+' + ek : ''; q.d.classList.remove('art', 'eks'); if (ilk) { q.g = v; q.b.textContent = v; } else if (v !== q.v) { void q.d.offsetWidth; q.d.classList.add(v > q.v ? 'art' : 'eks'); if (a === 'kalp' && v > q.v) ses('kalp'); } q.v = v; }
  }

  /* ═════════ takma anı ═════════ */
  const POZ = { silah: ['vur3', 'sevin3'], baslik: ['sevin3', 'sevin2'], zirh: ['sevin2', 'sevin3'] }; let pozN = 0;
  function tak(kod, x, y) {
    const e = ESYA.liste[kod]; if (!e || e.yuva === 'silah' || soguk > 0 || !ESYA.var(kod)) return; soguk = .16; const kr = L.find(o => o.kod === kod), d0 = kr && kr.d, ye = D.yuva[e.yuva].getBoundingClientRect(); if (x === undefined && d0) { const r = d0.getBoundingClientRect(); x = r.left + r.width / 2; y = r.top + r.height / 2; }
    const fr = ESYA.takili(e.yuva).kod === kod ? null : farkBul(kod); ESYA.tak(kod, { elle: true }); ESYA.goruldu(kod); tazele(); farkYaz(kod, fr); D.fark.classList.add('gel'); const h = el('cn-hayalet', '<div class="cn-ic"></div>', D.kok), O = olc, k2 = O.k / 2; h.firstChild.appendChild(ikon(kod, 320)); const hx = O.fx, hy = (O.pen.ust + O.pen.alt) / 2;
    const son = () => { h.remove(); if (!acik) return; yuvalar(); const yv = D.yuva[e.yuva]; yv.classList.add('tak'); setTimeout(() => yv.classList.remove('tak'), 520); giydir(); patla = 1; U.uR.value.set(renk(e)); serp(hx, hy, 14, O.b); rozetGoster(e); donH = 0; tutuyor = false; geri(); const P = POZ[e.yuva]; oyna(P[pozN++ % P.length]); pozT = 1.7; duy('mutlu'); ses('tak'); durumYaz(); if (e.no && pozN % 3 === 1) soz('yeniesya2'); };
    if (h.animate && x !== undefined) { const a = h.animate([{ transform: `translate(${x - k2}px,${y - k2}px) scale(1)` }, { transform: `translate(${(x + hx) / 2 - k2}px,${Math.min(y, hy) - O.k * .5 - k2}px) scale(1.2)`, offset: .5 }, { transform: `translate(${hx - k2}px,${hy - k2}px) scale(.7)` }], { duration: 280, easing: 'ease-in' }); a.onfinish = son; a.oncancel = son; } else son();
    if (navigator.vibrate && !MV.sessiz) try { navigator.vibrate(12); } catch (x) { }
  }
  /* giyince ne kazandırdığı Feza'nın başının üstünde kocaman belirir */
  let rozD = null, rozT = 0; function rozetGoster(e) { if (rozD) rozD.remove(); rozD = null; if (!ucu(e).length) return; const O = olc; rozD = el('cn-rozb', ucu(e).map(hap).join(''), D.kok); rozD.style.left = O.fx + 'px'; rozD.style.top = O.pen.ust + (O.kucuk ? 8 : 26) + 'px'; rozT = 1.7; }
  function yetGoster(i) { const d = D.yet[i]; if (d.classList.contains('kapali')) { d.classList.remove('sars'); void d.offsetWidth; d.classList.add('sars'); return ses('sek', { guc: .5 }); } if (soguk > 0) return; soguk = .35; d.classList.remove('bas2'); void d.offsetWidth; d.classList.add('bas2'); gosteri(d.dataset.k); }
  function geri() { don = Math.atan2(Math.sin(don), Math.cos(don)); bosta = 9; }
  function serp(x, y, n, r) { let i = 0; for (const p of kiv) { if (i >= n) break; if (p.t < p.s) continue; const a = i / n * 6.283 + Math.random() * .4, v = (r || 100) * (1.1 + Math.random()); p.x = x; p.y = y; p.vx = Math.cos(a) * v * 1.7; p.vy = Math.sin(a) * v * 1.7 - 90; p.t = 0; p.s = .55 + Math.random() * .35; p.b = .6 + Math.random() * .7; p.d.style.display = 'block'; i++; } }

  /* ═════════ parmak ═════════ */
  let P = null; const icinde = (r, x, y, p) => x > r.left - p && x < r.right + p && y > r.top - p && y < r.bottom + p;
  function bas(ev) {
    ev.preventDefault(); if (P) return; const x = ev.clientX, y = ev.clientY, t = ev.target; P = { id: ev.pointerId, x, y, x0: x, y0: y, tur: '' }; try { D.kok.setPointerCapture(ev.pointerId); } catch (e) { } elT = -4; elGizle();
    if (t.closest('.cn-kapat') || icinde(D.kapat.getBoundingClientRect(), x, y, 6)) { P.tur = 'kapat'; D.kapat.classList.add('bas'); return; }
    const kr = t.closest('.cn-kare'); if (kr) { kr.classList.remove('gel', 'sars'); if (kr.classList.contains('yok')) { void kr.offsetWidth; kr.classList.add('sars'); return ses('sek', { guc: .5 }); } P.tur = 'kare'; P.d = kr; P.kod = kr.dataset.k; kr.classList.add('bas'); return; }
    const md = t.closest('.cn-mad'); if (md) return isaretBas(md); if (t.closest('.cn-kilic')) { oyna(POZ.silah[pozN++ % 2]); pozT = 1.2; donH = 0; geri(); return ses('vur'); }
    const yt = t.closest('.cn-yet'); if (yt) return yetGoster(+yt.dataset.i); const yv = t.closest('.cn-yuva'); if (yv) { P.tur = 'yuva'; P.yv = yv.dataset.y; return; } if (t.closest('.cn-panel')) return;
    const z = olc.pen; if (Math.abs(x - olc.fx) < z.hw && y > z.ust && y < z.alt) { P.tur = 'feza'; tutuyor = true; donH = 0; P.d0 = don; }
  }
  /* fareyle üstünde durunca giymeden fark görünür */
  let ustK = null; function ustunde(ev) { if (sec === 'silah') return; const kr = ev.target.closest && ev.target.closest('.cn-kare'), kod = kr && !kr.classList.contains('yok') ? kr.dataset.k : null; if (kod === ustK) return; ustK = kod; bakis = true; if (kod && kod !== farkK) farkYaz(kod, ESYA.takili(sec).kod === kod ? null : farkBul(kod)); else if (!kod && sonF && sonF[0] !== farkK) farkYaz(...sonF); bakis = false; }   // fare gidince önceki başlığa döner
  function surt(ev) {
    if (!P && ev.pointerType === 'mouse') return ustunde(ev);
    if (!P || ev.pointerId !== P.id) return; const x = ev.clientX, y = ev.clientY, dx = x - P.x0, hx = x - P.x; P.x = x; P.y = y;
    if (P.tur === 'kare' && Math.hypot(dx, y - P.y0) > 14) tut();
    if (P.tur === 'tasi') { P.h.style.transform = `translate(${x - olc.k * .5}px,${y - olc.k * .62}px) scale(1.1)`; const ic = hedefte(x, y); if (ic !== P.ic) { P.ic = ic; patla = ic ? .5 : patla; } }
    if (P.tur === 'feza') { don = P.d0 + dx / olc.b * 1.25; donH = hx * 60 / olc.b * 1.25; }
  }
  function tut() { P.tur = 'tasi'; if (!ESYA.takili(ESYA.liste[P.kod].yuva) || ESYA.takili(ESYA.liste[P.kod].yuva).kod !== P.kod) farkYaz(P.kod, farkBul(P.kod)); P.e = ESYA.liste[P.kod]; P.d.classList.remove('bas'); P.d.classList.add('tut'); P.h = el('cn-hayalet', '<div class="cn-ic"></div>', D.kok); P.h.firstChild.appendChild(ikon(P.kod, 320)); D.yuva[P.e.yuva].classList.add('birak'); ses('esya'); duy('saskin'); }
  function hedefte(x, y) { const z = olc.z; return x > z.x - 10 && x < z.x + z.w && y > z.y - 10 && y < z.y + z.h; }
  function birak(ev) {
    if (!P || ev.pointerId !== P.id) return; const p = P, iptal = ev.type === 'pointercancel', az = Math.hypot(p.x - p.x0, p.y - p.y0) < 16; P = null;
    if (p.tur === 'kapat') { D.kapat.classList.remove('bas'); if (!iptal) kapat(); return; }
    if (p.tur === 'kare') { p.d.classList.remove('bas'); if (!iptal) tak(p.kod); }
    if (p.tur === 'yuva' && !iptal && az) filtre(p.yv);
    if (p.tur === 'tasi') { p.h.remove(); p.d.classList.remove('tut'); D.yuva[p.e.yuva].classList.remove('birak'); duy('normal'); if (!iptal && hedefte(p.x, p.y)) tak(p.kod, p.x, p.y); else ses('sek'); }
    if (p.tur === 'feza') { tutuyor = false; bosta = 0; if (az && !iptal) { oyna(['sevin2', 'sevin3'][pozN++ % 2]); pozT = 1.7; donH = 0; geri(); ses('zipla'); serp(p.x, p.y, 6, 60); } }
  }
  function filtre(y) { gorul(); if (y === sec) { const d = D.yuva[y]; d.classList.remove('tak'); void d.offsetWidth; d.classList.add('tak'); rozetGoster(ESYA.takili(y)); return ses('tik'); } sec = y; selamSil(); ses('esya'); yuvalar(); kareler(true); }
  function gorul() { for (const o of L) if (o.yeni) ESYA.goruldu(o.kod); }
  /* açılınca: yeni eşyanın yuvası; yoksa kılıç */
  function ilkTur() { for (const e of ESYA.canta()) { const c = ESYA.kayit(e.kod); if (c && c.yeni) return e.yuva; } return 'silah'; }
  function elGizle() { if (D.el) { D.el.remove(); D.el = null; } }

  /* ═════════ kare ═════════ */
  let kuc = 1, kuc0 = 1;   // hareket ederken azıcık geri çekilir: kılıç ekrandan taşmaz
  function herKare(dt) {
    if (!acik) return; U.uT.value += dt; soguk -= dt; patla = Math.max(0, patla - dt * 1.25); { const q = Math.min(1, patla); U.uPat.value = q * q * (3 - 2 * q); }
    if (!tutuyor) { bosta += dt; don += donH * dt; donH *= Math.exp(-2.4 * dt); if (bosta > 3.2) { don = Math.atan2(Math.sin(don), Math.cos(don)); don *= Math.exp(-(bosta > 8 ? 9 : 2.5) * dt); } }
    if (pozT > 0) { pozT -= dt; if (pozT <= 0) duy('normal'); } if (rozD && (rozT -= dt) <= 0) { rozD.remove(); rozD = null; } if (selam && (selT -= dt) <= 0) selamSil();
    if (k) { k.grup.rotation.y = don; kuc = MV.yak(kuc, pozT > 0 ? .74 : 1, 9, dt); k.grup.scale.setScalar(kuc0 * kuc); try { k.guncelle(dt, 0, 0); } catch (e) { MV.hata(e, 'canta.k'); } }
    if (kaide) kaide.rotation.y = don; try { gosteriKare(dt); } catch (e) { MV.hata(e, 'canta.gosteri'); }
    for (let i = 0; i < 4; i++) { const q = D.st[OZ[i]]; if (q.g !== q.v) { const f = q.v - q.g; q.g = Math.abs(f) < .6 ? q.v : q.g + f * (1 - Math.exp(-7 * dt)); q.b.textContent = Math.round(q.g); } }
    for (const p of kiv) if (p.t < p.s) { p.t += dt; if (p.t >= p.s) { p.d.style.display = 'none'; continue; } p.vy += 320 * dt; p.vx *= .97; p.x += p.vx * dt; p.y += p.vy * dt; const q = p.t / p.s; p.d.style.transform = `translate(${p.x - 15}px,${p.y - 15}px) rotate(${p.t * 260}deg) scale(${p.b * (1 - q * q)})`; }
    /* gösteren el: yeni eşya dururken dokunulmazsa */
    if (!P) { elT += dt; if (elT > 1.2 && !D.el) { const o = L.find(o => o.yeni); if (o) D.el = el('cn-el', S.el, o.d); } }
  }
  function ciz() { const r = KAYIP.renderer; if (r && !MV.kayip) try { r.render(sahne, kam); } catch (e) { MV.hata(e, 'canta.ciz'); } }

  /* deneme: taşan her şeyi yazar. Kutular ⊂ altın çerçeve, köşe süsüne değmez; kareler ⊂ sayfa; yazı kutusuna sığar; Feza + kılıç + kaide pencerenin içinde (en yakın kenara px) */
  function denet() {
    const O = olc, c = O.kb + O.ks * .16, T = [], K = D.kok, kr = O.kb + O.ks, ad = e => (e.className.baseVal === undefined ? e.className : e.tagName) || e.tagName, r = e => e.getBoundingClientRect(), pn = r(D.panel), kes = (a, b) => a.left < b.right - 1 && a.right > b.left + 1 && a.top < b.bottom - 1 && a.bottom > b.top + 1;
    for (const e of K.querySelectorAll('*')) { if (e.closest('.cn-kose,.cn-cer,.cn-kiv,.cn-hale,.cn-el,.cn-hayalet') || (e.closest('svg') && e.tagName !== 'svg')) continue; const q = r(e); if (!q.width) continue; if (q.left < c || q.top < c || q.right > O.W - c || q.bottom > O.H - c) T.push('çerçeve:' + ad(e)); if ((q.left < kr || q.right > O.W - kr) && (q.top < kr || q.bottom > O.H - kr)) T.push('köşe:' + ad(e)); if (D.panel.contains(e) && e !== D.panel && e !== D.iz && (q.left < pn.left + 5 || q.right > pn.right - 5 || q.top < pn.top + 5 || q.bottom > pn.bottom - 5)) T.push('sayfa:' + ad(e)); }
    for (const e of K.querySelectorAll('.cn-oz,.cn-srl,.cn-sr,.cn-roz')) if (e.scrollWidth > e.clientWidth + 1 || [...e.children].some(c => r(c).left < r(e).left - 1 || r(c).right > r(e).right + 1)) T.push('yazı:' + ad(e) + ' ' + e.textContent); const F = [D.kapat, D.fark, D.durum, ...D.yet, ...YUVA.map(y => D.yuva[y]), ...D.iz.children].filter(e => !e.classList.contains('gel') || 1); F.forEach((a, i) => { for (let j = i + 1; j < F.length; j++) if (kes(r(a), r(F[j]))) T.push('üst üste:' + ad(a) + '/' + ad(F[j])); });
    const R = KAYIP.renderer, w = O.W >> 1, h = O.H >> 1, rt = new THREE.WebGLRenderTarget(w, h), px = new Uint8Array(w * h * 4), eA = R.getClearAlpha(), z = O.pen; arkaM.visible = ortu.visible = false; R.setClearAlpha(0); R.setRenderTarget(rt); R.clear(); R.render(sahne, kam); R.readRenderTargetPixels(rt, 0, 0, w, h, px); R.setRenderTarget(null); R.setClearAlpha(eA); arkaM.visible = ortu.visible = true; rt.dispose();
    let en = 1e9, nx = 0, ny = 0; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (px[(y * w + x) * 4 + 3] > 40) { const X = x * 2 - O.fx, Y = O.H - y * 2 - z.ust - z.hw, m = Y < 0 ? z.hw - Math.hypot(X, Y) : Math.min(z.hw - Math.abs(X), z.alt - z.ust - z.hw - Y); if (m < en) { en = m; nx = x * 2; ny = O.H - y * 2; } }
    return { tasan: [...new Set(T)], pay: Math.round(en), yer: [nx, ny] };
  }

  async function ac(yuva) {
    if (acik) return; acik = true; sayfa(); sec = typeof yuva === 'string' && Y[yuva] ? yuva : ilkTur(); don = donH = elT = bosta = 0; D.kok.classList.add('acik'); document.documentElement.classList.add('canta-acik');
    once = KAYIP.durumu; asilCiz = KAYIP.ciz; KAYIP.ciz = ciz; KAYIP.git('canta'); ses('sandik'); kareler(true); yerles(); yuvalar(); durumYaz(true); ciz();
    if (!kuruldu) kuruldu = kur(); await kuruldu; if (!acik) return; giydir(); patla = .6; oyna('poz_savasci'); pozT = 1.8; if (L.some(o => o.yeni) && window.KAYIT) { const d = KAYIT.oku(), q = d.ders || (d.ders = {}); if ((q.sz_canta_ders || 0) < 2) { q.sz_canta_ders = (q.sz_canta_ders || 0) + 1; KAYIT.yaz(); soz('canta_ders'); } }
  }
  function kapat() {
    if (!acik) return; acik = false; if (P && P.h) P.h.remove(); P = null; elGizle(); selamSil(); if (rozD) { rozD.remove(); rozD = null; } gorul(); D.kok.classList.remove('acik'); document.documentElement.classList.remove('canta-acik'); for (const p of kiv) { p.t = 9; p.s = 0; p.d.style.display = 'none'; } if (asilCiz) KAYIP.ciz = asilCiz; asilCiz = null; ses('kapi'); KAYIP.git(once && once !== 'canta' ? once : 'oyun'); OLAY.emit('cantaKapandi');
  }
  window.CANTA = { denet, ac, kapat, get acik() { return acik; }, ikon, kareYap, svg: ad => tek(S[ad]) || '', yedekIkon, tak: kod => acik ? tak(kod) : ESYA.tak(kod), hazirla: () => kuruldu || (sayfa(), kuruldu = kur()), get k() { return k; }, get olcu() { return olc; } };
  if (![...document.querySelectorAll('link')].some(l => /canta\.css/.test(l.href))) { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = (window.MV_KOK || '') + (MV.surum ? 'canta.css?s=' + MV.surum : 'canta.css'); document.head.appendChild(l); }
  KAYIP.sistem('canta', { sira: 82, herKare, boyut: yerles }); addEventListener('keydown', e => { if (e.repeat) return; if (acik && (e.key === 'Escape' || e.code === (window.AYAR ? AYAR.oku('tus.canta') : 'KeyI'))) { e.stopImmediatePropagation(); kapat(); } }, true);
})();
