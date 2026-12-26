/* IŞIKTAN KANATLAR: Anka'nın armağanı; yedi renkli on dört iri tüy. Sahibi: masal_ucus. Oyunda, haritada ve sahnelerde aynı nesne.
   KANAT.tak(k, {acik:true}) → K    k: FEZA.kur() ya da KARAKTER; yeniden çağrılınca yalnız acik değişir (yumuşak açılır, kapanır). k.guncelle içinde kendisi canlanır: koşunca hızlı çırpar
   KANAT.cikar(k) · KANAT.kayit(k): KAYIT'ta kanat kazanılmışsa takar (yoksa null)
   KANAT.olustur() → K: { grup, guncelle(dt), hedefAc 0..1, ac(k) hemen, ciz(k) 0 ince ışık çizgisi … 1 dolu tüy, cirp 0..3 hız, parla(k), elle:true (çırpışı sen ver), u, bosalt() }
   Tek çizim, 784 üçgen; doku yok. Oyun ışığından etkilenmez, gece de parlar. */
(function () {
  'use strict';
  const sin = Math.sin, kis = MV.kis, yum = MV.yum, yak = MV.yak, U_ = v => ({ value: v }), ag_ = (g, m, s) => { const a = new THREE.Mesh(g, m); a.frustumCulled = false; a.renderOrder = s; return a; };
  function mal(u) { const m = new THREE.ShaderMaterial({ uniforms: u, vertexShader: KANAT_VS, fragmentShader: KANAT_FS, side: THREE.DoubleSide, depthWrite: false, transparent: true, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor }); m.toneMapped = false; return m; }
  /* ══════════ IŞIKTAN KANATLAR ══════════ boy 1.7'lik Feza'ya göre; kök sırtta (0,0,0), +z ön */
  const KANAT_VS = `precision highp float; attribute vec4 aT; attribute vec2 aB; uniform float uAc,uCiz,uFl,uZ,uBuy; varying vec2 vU; varying vec3 vR; varying float vCz;
    void main(){ float yan=aT.x,i=aT.y,kat=aT.z,u=aB.x,v=aB.y,n=i/6., g=clamp(uAc*1.5-n*.5*(1.-kat),0.,1.); g=g*g*(3.-2.*g);
      float acik=mix(1.30,-.36,pow(n,.95)), kap=-1.25-.12*i, bo=mix(2.25,1.02,pow(n,1.25))*(kat>.5?.56:1.), a=mix(kap,acik+(kat>.5?.05:0.),g); bo*=mix(.62,1.,g);
      float gec=u*u, fl=uFl*(.34+.30*gec); a+=(fl)*(1.-.35*n)*g; a-=u*u*(.42-.12*n)*mix(.4,1.,g);                 // uca doğru aşağı kıvrılır
      vec2 y=vec2(cos(a),sin(a)), dk=vec2(-y.y,y.x); float uu=min(u,uCiz); 
      vec2 p=vec2(.05,.02-.05*n)+y*bo*uu; float en=(.37-.08*n)*(kat>.5?.72:1.)*pow(max(sin(3.1416*pow(clamp(uu*.93+.05,0.,1.),.62)),0.),.8); en=mix(.035,en,uBuy)*mix(.7,1.,g); p+=dk*v*en; 
      float z=-.10-.34*sin(uu*1.9)*mix(1.,.55,g)-uFl*.42*gec-n*.03+(kat>.5?.05:0.)+sin(uZ*2.3+u*4.+n*5.)*.025*u;
      vU=vec2(uu,v); vCz=step(u,uCiz+.02); vR=vec3(n,kat,g); vec4 w=modelViewMatrix*vec4(p.x*yan,p.y,z,1.); gl_Position=projectionMatrix*w; }`;
  const KANAT_FS = `precision highp float;
  vec3 yedi(float k){ k=clamp(k,0.,1.)*6.; vec3 c=mix(vec3(1.,.36,.42),vec3(1.,.62,.22),clamp(k,0.,1.)); c=mix(c,vec3(1.,.88,.30),clamp(k-1.,0.,1.)); c=mix(c,vec3(.36,.92,.52),clamp(k-2.,0.,1.)); c=mix(c,vec3(.28,.80,1.),clamp(k-3.,0.,1.)); c=mix(c,vec3(.42,.50,1.),clamp(k-4.,0.,1.)); return mix(c,vec3(.82,.46,1.),clamp(k-5.,0.,1.)); }
  varying vec2 vU; varying vec3 vR; varying float vCz; uniform float uZ,uK,uBuy,uPar;
    void main(){ if(uK<.01||vCz<.5) discard; float u=vU.x,v=abs(vU.y),n=vR.x; vec3 r=vR.y>.5?mix(vec3(1.,.80,.40),yedi(n),.55):yedi(n); 
      float kil=.5+.5*sin((u*30.-v*9.)+n*9.), ak=fract(u*1.1-uZ*.55+n*.37), dal=smoothstep(.18,0.,abs(ak-.5)); float sap=smoothstep(.16,.0,v), ken=smoothstep(.62,.93,v)*(1.-smoothstep(.97,1.,v));
      vec3 c=mix(r*.98,vec3(1.,.95,.78),.55*exp(-u*4.2)); c=mix(c,c*vec3(.80,.78,.94),kil*.28*uBuy); c=mix(c,vec3(1.),sap*.75); c+=(vec3(1.)-c)*(ken*.60+dal*.26); 
      float a=mix(.95,.93-.26*u,uBuy)*(1.-smoothstep(.93,1.,u)*.4)*smoothstep(1.,.90,v); a=clamp(a+ken*.25+sap*.2,0.,1.); float yk=mix(.02,1.,smoothstep(.13,.46,u)); a*=yk; /* sırtın önünde saydam: Feza görünür */ float is=(.10+.35*dal+.3*sap+uPar*.5)*(1.-v*.6); gl_FragColor=vec4((c*a+r*is*.40*yk)*uK,a*uK); }`;
  let kanatG = null;
  function kanatGeo() {
    if (kanatG) return kanatG; const T = [], B = [], P = [], I = [], S = 14;
    for (const yan of [1, -1]) for (const kat of [0, 1]) for (let q = 0; q < 7; q++) { const i = kat ? q : 6 - q, b = B.length / 2; for (let s = 0; s <= S; s++) for (const v of [-1, 0, 1]) { T.push(yan, i, kat, 0); B.push(s / S, v); P.push(0, 0, 0); } for (let s = 0; s < S; s++) for (const c of [0, 1]) { const a = b + s * 3 + c; I.push(a, a + 1, a + 3, a + 1, a + 4, a + 3); } }
    kanatG = new THREE.BufferGeometry(); kanatG.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); kanatG.setAttribute('aT', new THREE.Float32BufferAttribute(T, 4)); kanatG.setAttribute('aB', new THREE.Float32BufferAttribute(B, 2)); kanatG.setIndex(I); return kanatG;
  }
  function kanatlar() {
    const u = { uAc: U_(1), uCiz: U_(1), uFl: U_(0), uZ: U_(0), uK: U_(1), uBuy: U_(1), uPar: U_(0) }, grup = new THREE.Group(), m = ag_(kanatGeo(), mal(u), 9); grup.name = 'isik_kanat'; grup.add(m); let t = 0, f = 0;
    const K = { grup, u, hedefAc: 1, cirp: 1, ac(k) { K.hedefAc = k; u.uAc.value = k; }, ciz(k) { u.uCiz.value = kis(k * 1.6, .02, 1); u.uBuy.value = yum(.45, 1, k); }, parla(k) { u.uPar.value = Math.max(u.uPar.value, k); }, guncelle(dt) { t += dt; u.uZ.value = t; f += dt * (1.6 + K.cirp * 3.2); u.uFl.value = sin(f) * (.10 + .24 * Math.min(1.4, K.cirp)); u.uAc.value = yak(u.uAc.value, K.hedefAc, 5, dt); u.uPar.value *= Math.exp(-2.5 * dt); }, bosalt() { grup.removeFromParent(); m.material.dispose(); } };
    return K;
  }
  const YER = [0, .30, -.13], v = new THREE.Vector3();
  function yerles(K, k, Y) { const b = k.kemik && k.kemik.gogus; void b; K.grup.position.set(YER[0], YER[1], YER[2]).applyQuaternion(Y.quaternion).add(Y.position); K.grup.quaternion.copy(Y.quaternion); }
  window.KANAT = {
    olustur: kanatlar, YER,
    tak(k, o) {
      const acik = !o || o.acik !== false; if (!k) return null; if (k._isikKanat) { k._isikKanat.hedefAc = acik ? 1 : 0; return k._isikKanat; }
      const K = kanatlar(), Y = k.yuva && (k.yuva.sirt || k.yuva.govde) || null; K.grup.scale.setScalar(.62); K.hedefAc = acik ? 1 : 0; K.u.uAc.value = 0; if (Y && Y.parent) { Y.parent.add(K.grup); yerles(K, k, Y); } else { k.grup.add(K.grup); K.grup.position.set(0, 1.0, -.15); K.grup.scale.setScalar(1); }
      K.yuva = Y; k._isikKanat = K; const eski = K.eski = k.guncelle; K.yeni = k.guncelle = function (dt, a, b) { eski.call(k, dt, a, b); if (K.yuva) yerles(K, k, K.yuva); if (!K.elle) K.cirp = Math.min(2, .35 + (k.oyunHizi || 0) * .3); K.guncelle(dt); }; return K;
    },
    cikar(k) { const K = k && k._isikKanat; if (!K) return; if (k.guncelle === K.yeni) k.guncelle = K.eski; K.bosalt(); k._isikKanat = null; },
    kayit(k) { try { if (window.KAYIT && KAYIT.oku().kanat) return KANAT.tak(k); } catch (e) { MV.hata(e, 'kanat'); } return null; }
  };
})();
