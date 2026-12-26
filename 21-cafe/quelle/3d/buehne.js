// FENSTERPLATZ, Bühne 1: 25 Sekunden Bezug, danach füllt Dampf das Bild.
import {
  Scene, PerspectiveCamera, WebGLRenderTarget, HalfFloatType, DepthTexture, UnsignedIntType, Vector2, Vector3, Matrix4,
  Mesh, CylinderGeometry, ShaderMaterial, PMREMGenerator, PlaneGeometry, LinearFilter, NearestFilter, Color, FrontSide
} from 'three';
import { zeichner, Vollbild, rauschBild, takt, klemm, weich, misch } from './gemeinsam.js';
import { HINTERGRUND } from './hintergrund.glsl.js';
import { KAFFEEGLAS, GLAS } from './kaffeeglas.glsl.js';
import { baueMaschine } from './maschine.js';
import { gastraumUmgebung } from './umgebung.js';

// Kamerastände. h = Bildhöhe in cm auf der Glasachse, ym = Höhe der Bildmitte, fx = Lage der Achse im Bild (0 links, 1 rechts)
const QUER = [
  { p: 0, h: 7.2, ym: 6.60, fx: .800, a: .30, ky: 5.45, d: 17 },
  { p: .35, h: 8.4, ym: 5.50, fx: .800, a: .00, ky: 5.22, d: 17.5 },
  { p: .75, h: 7.7, ym: 5.05, fx: .790, a: -.32, ky: 6.30, d: 16.5 },
  { p: 1, h: 7.2, ym: 5.10, fx: .780, a: -.42, ky: 6.95, d: 16.5 }
];
const HOCH = [
  { p: 0, h: 19.4, ym: 8.9, fx: .50, a: .30, ky: 7.0, d: 33 },
  { p: .35, h: 19.0, ym: 8.7, fx: .50, a: .00, ky: 7.4, d: 32 },
  { p: .75, h: 18.4, ym: 8.3, fx: .50, a: -.34, ky: 8.6, d: 31 },
  { p: 1, h: 18.0, ym: 8.3, fx: .50, a: -.44, ky: 9.0, d: 31 }
];
function stand(liste, p) {
  let i = 0; while (i < liste.length - 2 && p > liste[i + 1].p) i++;
  const A = liste[Math.max(0, i - 1)], B = liste[i], C = liste[i + 1], D = liste[Math.min(liste.length - 1, i + 2)];
  const L = C.p - B.p, t = klemm((p - B.p) / L), o = {};
  for (const k of ['h', 'ym', 'fx', 'a', 'ky', 'd']) {
    // Hermite mit stetiger Geschwindigkeit
    const m0 = B === A ? (C[k] - B[k]) / L : (C[k] - A[k]) / (C.p - A.p), m1 = D === C ? (C[k] - B[k]) / L : (D[k] - B[k]) / (D.p - B.p);
    const t2 = t * t, t3 = t2 * t;
    o[k] = (2 * t3 - 3 * t2 + 1) * B[k] + (t3 - 2 * t2 + t) * L * m0 + (-2 * t3 + 3 * t2) * C[k] + (t3 - t2) * L * m1;
  }
  return o;
}

export async function startBuehne(canvas, { handy = false, ruhig = false, voll = false, melde = null } = {}) {
  const renderer = zeichner(canvas, false);
  const rausch = rauschBild(renderer);
  const tR = { value: rausch.texture };

  const szene = new Scene();
  const kamera = new PerspectiveCamera(26, 1, 4, 80);
  const { wurzel, teile } = baueMaschine(handy, rausch.texture);
  szene.add(wurzel);

  // Umgebung und örtliche Spiegelungen: jedes Chromteil sieht seine Nachbarn
  const pm = new PMREMGenerator(renderer);
  const raum = gastraumUmgebung();
  const g = handy ? 256 : 512;
  const umRaum = pm.fromScene(raum, 0, .1, 100, { size: g, position: new Vector3(0, 6, 0) });
  szene.environment = umRaum.texture;
  const spiegel = [umRaum];
  const fange = (name, y, aus) => {
    raum.add(wurzel);
    raum.environment = umRaum.texture;
    aus.forEach((n) => { teile[n].visible = false; }); teile.gitter.visible = false;
    const r = pm.fromScene(raum, 0, .05, 100, { size: 256, position: new Vector3(0, y, 0) });
    aus.forEach((n) => { teile[n].visible = true; }); teile.gitter.visible = true;
    spiegel.push(r);
    const setze = (o) => o.traverse((m) => { if (m.isMesh && m.material.metalness > .9) { m.material.envMap = r.texture; m.material.needsUpdate = true; } });
    setze(teile[name]);
    return r;
  };
  fange('gruppe', 11.4, ['gruppe', 'schale']);
  fange('schale', 9.0, ['schale', 'auslauf']);
  fange('auslauf', 7.4, ['auslauf']);
  szene.add(wurzel);
  pm.dispose();

  // Hintergrund als Vollbild in der Szene
  const uDreh = { value: 0 }, uIVP = { value: new Matrix4() }, uKam = { value: new Vector3() };
  const wand = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({
    depthTest: false, depthWrite: false, uniforms: { uIVP, uKam, uDreh },
    vertexShader: 'varying vec2 vU; void main(){ vU=position.xy; gl_Position=vec4(position.xy,1.,1.); }',
    fragmentShader: `varying vec2 vU; uniform mat4 uIVP; uniform vec3 uKam; ${HINTERGRUND}
      void main(){ vec4 w=uIVP*vec4(vU,1.,1.); gl_FragColor=vec4(gastraum(normalize(w.xyz/w.w-uKam)),1.); }`
  }));
  wand.frustumCulled = false; wand.renderOrder = -10; szene.add(wand);

  const uF = { value: new Vector2(1, 1) }, uZeit = { value: 0 }, uNah = { value: 4 }, uFern = { value: 80 };
  const ziel = (extra) => new WebGLRenderTarget(4, 4, { type: HalfFloatType, minFilter: LinearFilter, magFilter: LinearFilter, ...extra });
  const zA = ziel({ samples: 4, depthTexture: new DepthTexture(4, 4, UnsignedIntType) });
  zA.depthTexture.minFilter = zA.depthTexture.magFilter = NearestFilter;
  const zB = ziel({ depthBuffer: false }), zD = ziel({ depthBuffer: false }), zC = ziel({ depthBuffer: false });

  // Tiefenunschärfe: Schärfe liegt auf Strahl und Glas
  const uFok = { value: 17 }, uBlende = { value: .02 };
  const unschaerfe = new Vollbild(/* glsl */`
    varying vec2 vUv; uniform sampler2D tA,tT; uniform vec2 uF; uniform float uNah,uFern,uFok,uBl;
    float tiefe(vec2 u){ float z=textureLod(tT,u,0.).r; return uNah*uFern/(uFern-z*(uFern-uNah)); }
    float kreis(float d){ float a=abs(d-uFok); return d>uFern*.96?uBl*.42:min(max(a-1.4,0.)/d*uBl,uBl*.42); }
    void main(){
      float d=tiefe(vUv), c=kreis(d); vec4 s=vec4(textureLod(tA,vUv,0.).rgb,1.);
      float w=6.2831*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
      float gr=uBl*.42; vec2 px=vec2(uF.y/uF.x,1.);
      for(int i=0;i<PROBEN;i++){
        float r=sqrt((float(i)+.5)/float(PROBEN)); float a=w+float(i)*2.39996;
        vec2 u=vUv+vec2(cos(a),sin(a))*px*r*gr;
        float ds=tiefe(u), cs=kreis(ds); if(ds>d) cs=min(cs,c*1.5);
        float g=smoothstep(r*gr-1.5/uF.y,r*gr+1.5/uF.y,cs);
        s+=vec4(min(textureLod(tA,u,0.).rgb,vec3(2.6)),1.)*g;
      }
      gl_FragColor=vec4(s.rgb/s.a,max(c,(s.a-1.)/float(PROBEN)*gr)*uF.y/64.);
    }`, { tA: { value: zA.texture }, tT: { value: zA.depthTexture }, uF, uNah, uFern, uFok, uBl: uBlende }, { defines: { PROBEN: handy ? 18 : 22 } });
  // zweiter Durchgang nimmt das Restrauschen der Unschärfe heraus
  const glatt = new Vollbild(`varying vec2 vUv; uniform sampler2D t; uniform vec2 uF; void main(){
    vec4 m=textureLod(t,vUv,0.); vec3 s=m.rgb; float g=1.; float cp=m.a*64.; float ma=smoothstep(0.,2.5,cp);
    if(ma>.01) for(int i=0;i<14;i++){ float r=sqrt((float(i)+.5)/14.),a=float(i)*2.39996; vec4 q=textureLod(t,vUv+vec2(cos(a),sin(a))*r*clamp(cp*.42,1.2,11.)/uF,0.); float w=ma*smoothstep(0.,2.5,q.a*64.); s+=q.rgb*w; g+=w; }
    gl_FragColor=vec4(s/g,1.); }`, { t: { value: zB.texture }, uF });
  const kopie = new Vollbild('varying vec2 vUv; uniform sampler2D t; void main(){ gl_FragColor=textureLod(t,vUv,0.); }', { t: { value: zD.texture } });

  // Glas mit Inhalt
  const U = {
    tBild: { value: zD.texture }, tTiefe: { value: zA.depthTexture }, tRausch: tR, tUm: { value: umRaum.texture },
    uVP: { value: new Matrix4() }, uKam, uDreh, uFlaeche: uF, uNah, uFern, uZeit, uPix: { value: .001 },
    uPegel: { value: 0 }, uCrema: { value: 0 }, uStrom: { value: 0 }, uEnde: { value: 0 }, uHell: { value: 0 },
    uTropfY: { value: 0 }, uTropfR: { value: 0 }, uHals: { value: 0 }, uZug: { value: 0 }, uHaenger: { value: 0 }, uBeschlag: { value: 0 }, uTisch: { value: 0 }
  };
  const huelle = new CylinderGeometry(4.58, 4.58, 7.04, 40, 1); huelle.translate(0, 3.51, 0);
  const kaffee = new Mesh(huelle, new ShaderMaterial({
    uniforms: U, side: FrontSide, depthTest: false, depthWrite: false,
    defines: { SCHRITTE_S: handy ? 26 : 32, SCHRITTE_G: handy ? 46 : 58, GRENZEN: handy ? 7 : 8, KANTE: handy ? '.11' : '.05' },
    vertexShader: 'varying vec3 vOrt; void main(){ vOrt=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }',
    fragmentShader: KAFFEEGLAS
  }));
  kaffee.frustumCulled = false;
  const szGlas = new Scene(); szGlas.add(kaffee);

  // Abschluss: Kantenglättung, Tonwerte, Korn, Dampf
  const uDampf = { value: 0 }, uSchleier = { value: 0 }, uKaffee = { value: new Vector2(.8, .3) };
  const rose = new Color(0xf1e3df);
  const schluss = new Vollbild(/* glsl */`
    varying vec2 vUv; uniform sampler2D tC,tRausch; uniform vec2 uF,uKa; uniform float uZeit,uD,uSl; uniform vec3 uRose;
    vec3 film(vec3 x){ x*=1.0; x=clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); return mix(vec3(dot(x,vec3(.2126,.7152,.0722))),x,.90); }
    vec3 ton(vec3 c){ c=film(c); return mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c)); }
    vec3 hole(vec2 u){ return ton(textureLod(tC,u,0.).rgb); }
    float hl(vec3 c){ return dot(c,vec3(.299,.587,.114)); }
    void main(){
      vec2 e=1./uF; vec3 m=hole(vUv);
      float lm=hl(m),a=hl(hole(vUv+e*vec2(-1,-1))),b=hl(hole(vUv+e*vec2(1,-1))),c=hl(hole(vUv+e*vec2(-1,1))),d=hl(hole(vUv+e*vec2(1,1)));
      float lo=min(lm,min(min(a,b),min(c,d))),hi=max(lm,max(max(a,b),max(c,d)));
      vec3 f=m;
      if(hi-lo>max(.035,hi*.09)){
        vec2 r=vec2(-((a+b)-(c+d)),(a+c)-(b+d)); float q=1./(min(abs(r.x),abs(r.y))+max((a+b+c+d)*.03125,.0078));
        r=clamp(r*q,-6.,6.)*e;
        vec3 A=.5*(hole(vUv+r*(1./3.-.5))+hole(vUv+r*(2./3.-.5))), B=A*.5+.25*(hole(vUv-r*.5)+hole(vUv+r*.5));
        float lb=hl(B); f=(lb<lo||lb>hi)?A:B;
      }
      // Dampf
      vec2 s=vec2((vUv.x-.5)*uF.x/uF.y,vUv.y);
      float z=uZeit, st=uD*1.25;
      vec2 w0=texture2D(tRausch,s*.10+vec2(.13,-z*.0045-st*.10)).rg-.5;
      vec2 w1=texture2D(tRausch,s*vec2(.21,.15)+w0*.30+vec2(z*.002,-z*.011-st*.22)).rg-.5;
      vec2 q=s+w0*.55+w1*.42;
      float n1=texture2D(tRausch,q*vec2(.24,.15)+vec2(.4,-z*.016-st*.30)).r;
      float n2=texture2D(tRausch,q*vec2(.62,.36)+w1*.35+vec2(.7,-z*.034-st*.55)).g;
      float n3=texture2D(tRausch,q*vec2(1.25,.75)+w1*.5+vec2(.2,-z*.05-st*.8)).r;
      float n=n1*.66+n2*.26+n3*.08;
      if(uD<.9995){
        float breit=mix(.55,2.4,uD);
        float saeule=exp(-pow((s.x-uKa.x-w0.x*.5)/breit,2.));
        float front=uD*3.1-s.y*1.05-(1.-saeule)*.75*(1.-uD);
        float di=smoothstep(-.10,1.15,front-.14+(n-.5)*1.45)*smoothstep(0.,.05,uD);
        // feiner Dampf über dem Glas während des Bezugs
        float hy=s.y-uKa.y, fa=exp(-pow((s.x-uKa.x-w0.x*.22-w1.x*.10*(1.+hy*3.))/(.10+.20*max(hy,0.)),2.))*smoothstep(-.02,.16,hy)*exp(-max(hy,0.)*2.6);
        di=max(di,uSl*fa*smoothstep(.40,.80,n2*.6+n3*.4)*.42);
        di=mix(di,1.,smoothstep(.70,.985,uD));
        float schat=mix(.80+.26*smoothstep(.25,.75,n2*.6+n3*.4)+.16*(n1-.5),1.,smoothstep(.45,.97,uD));
        f=mix(f,min(uRose*schat,vec3(1.)),di);
        float k=fract(52.9829189*fract(dot(gl_FragCoord.xy+fract(z*7.3)*vec2(47.,17.),vec2(.06711056,.00583715))))-.5;
        f+=k*(.022-.018*di)*(1.-smoothstep(.9,.99,uD));
      } else f=uRose;
      gl_FragColor=vec4(f,1.);
    }`, { tC: { value: zC.texture }, tRausch: tR, uF, uKa: uKaffee, uZeit, uD: uDampf, uSl: uSchleier, uRose: { value: new Vector3() } });
  { // Rosé als fertiger sRGB-Wert, ohne Tonwertkurve
    const c = rose.getHex(); schluss.material.uniforms.uRose.value.set((c >> 16) / 255, ((c >> 8) & 255) / 255, (c & 255) / 255);
  }

  const ANLAUF = .28;
  let p = 0, dichte = 1, fertig = false, start = 0, gemeldet = -1;
  const VP = new Matrix4();
  function groesse() {
    const b = Math.max(2, canvas.clientWidth || canvas.width), h = Math.max(2, canvas.clientHeight || canvas.height);
    // Obergrenze in Bildpunkten: große Retina-Flächen brauchen keine 5 Millionen
    const pr = Math.min(window.devicePixelRatio || 1, 1.75, voll ? 9 : Math.sqrt((handy ? 1.1e6 : 1.8e6) / (b * h))) * dichte;
    renderer.setPixelRatio(pr); renderer.setSize(b, h, false);
    const B = Math.floor(b * pr), H = Math.floor(h * pr);
    [zA, zB, zC, zD].forEach((z) => z.setSize(B, H));
    uF.value.set(B, H);
    kamera.aspect = b / h; fertig = false;
  }

  function stelleKamera() {
    const hoch = kamera.aspect < .85;
    const q = ruhig ? .35 : p;
    const s = stand(hoch ? HOCH : QUER, q);
    if (!hoch && kamera.aspect < 1.35) { s.h *= misch(1.5, 1, klemm((kamera.aspect - .85) / .5)); s.fx = misch(.6, s.fx, klemm((kamera.aspect - .85) / .5)); }
    if (hoch) { const breit = s.h * kamera.aspect; if (breit < 9.0) { s.ym += (s.h * 9.0 / breit - s.h) * .5 * .9; s.h *= 9.0 / breit; } }
    kamera.position.set(Math.sin(s.a) * s.d, s.ky, Math.cos(s.a) * s.d);
    // waagerechter Blick, Ausschnitt per Objektivverschiebung: Senkrechte bleiben senkrecht
    kamera.lookAt(0, s.ky, 0);
    const oben = s.h / 2 / s.d * kamera.near, re = oben * kamera.aspect;
    const vx = (1 - 2 * s.fx) * re, vy = (s.ym - s.ky) / s.d * kamera.near;
    kamera.projectionMatrix.makePerspective(vx - re, vx + re, vy + oben, vy - oben, kamera.near, kamera.far);
    kamera.projectionMatrixInverse.copy(kamera.projectionMatrix).invert();
    kamera.updateMatrixWorld();
    VP.multiplyMatrices(kamera.projectionMatrix, kamera.matrixWorldInverse);
    U.uVP.value.copy(VP); uIVP.value.copy(VP).invert(); uKam.value.copy(kamera.position);
    U.uPix.value = s.h / s.d / uF.value.y;
    teile.tisch.visible = hoch; U.uTisch.value = hoch ? 1 : 0;
    uDreh.value = s.a * .90; // der ferne Raum wandert langsamer als die Kamera
    uFok.value = s.d; uBlende.value = hoch ? .10 : .20;
    uKaffee.value.set((s.fx - .5) * kamera.aspect, (GLAS.hoehe - .8 - s.ym) / s.h + .5);
  }

  // Ein Tropfen von 4,6 mm: wächst, wird schwer, schnürt sich ein, reißt ab, fällt. Zeitlupe, etwa 1:6.
  const TROPFEN = .23;
  function stelleTropfen(t, strom) {
    const haengt = misch(.35, 1, weich(0, 1.7, t)), senk = Math.pow(klemm((t - .9) / 1.3), 2), ab = 2.2;
    const yAb = GLAS.auslauf - .78;
    U.uTropfR.value = 0; U.uHals.value = 0; U.uZug.value = 0;
    if (t < ab) {
      U.uTropfR.value = misch(.17, TROPFEN, weich(0, 1.5, t));
      U.uTropfY.value = misch(GLAS.auslauf - .02 - .16 * weich(0, 1.5, t), yAb, senk);
      U.uHals.value = misch(.13, .016, weich(1.3, ab, t)); U.uZug.value = senk;
    } else {
      const f = t - ab, y = yAb - .25 * f - 4.6 * f * f;
      if (y > U.uPegel.value - .3) { U.uTropfR.value = TROPFEN; U.uTropfY.value = y; U.uZug.value = 1 - weich(0, .28, f); }
    }
    U.uHaenger.value = (t < ab ? haengt : misch(.45, 1, weich(ab, ab + .9, t))) * (1 - strom);
  }

  function stelleBezug(zeit) {
    const lauf = ruhig ? 99 : zeit - start;          // Anlauf nach dem Laden: ein Tropfen, dann schließt sich der Strahl
    const vor = lauf < 2.6 ? .07 * klemm(lauf / 2.6) : misch(.07, ANLAUF, weich(2.2, 7.4, lauf));
    const q = vor + (1 - vor) * Math.min(p, .75) / .75; // 0..1 = 0..25 Sekunden
    if (q !== gemeldet) { gemeldet = q; melde?.(q); }
    const an = weich(.10, .20, q);                   // Strahl schließt sich
    const strom = weich(.075, .13, q) * (1 - .30 * weich(.80, 1, q));
    const unten = misch(GLAS.auslauf + .12, .9, Math.pow(klemm((q - .085) / .12), 1.7));
    const menge = Math.pow(klemm((q - .10) / .90), .96);
    const crema = .05 * weich(.085, .2, q) + .62 * weich(.10, .60, q) + .10 * weich(.6, 1, q);
    U.uStrom.value = strom; U.uEnde.value = unten;
    U.uCrema.value = crema;
    U.uPegel.value = GLAS.boden + crema * weich(.0, .16, q) + 1.0 * menge;
    U.uHell.value = weich(.50, 1, q);
    U.uBeschlag.value = weich(.12, .55, q);
    stelleTropfen(lauf, strom);
    uSchleier.value = weich(.08, .4, q);
    uDampf.value = weich(0, 1, (p - .745) / .25) * .25 + klemm((p - .745) / .25) * .75;
    if (p >= .9985) uDampf.value = 1;
    return an;
  }

  function zeichne(zeit) {
    const zu = p >= .9985;
    if (zu && fertig) return;
    uZeit.value = zeit; tauschZeit = zeit;
    stelleKamera(); stelleBezug(zeit);
    if (!zu) {
      renderer.setRenderTarget(zA); renderer.render(szene, kamera);
      unschaerfe.zeichne(renderer, zB); glatt.zeichne(renderer, zD);
      renderer.autoClear = false;
      kopie.zeichne(renderer, zC);
      renderer.setRenderTarget(zC); renderer.render(szGlas, kamera);
      renderer.autoClear = true;
    }
    schluss.zeichne(renderer, null);
    fertig = zu;
  }
  let tauschZeit = 0;

  groesse();
  // Shader vorab übersetzen, damit der erste Scroll nicht ruckelt
  stelleKamera();
  await renderer.compileAsync(szene, kamera);
  await renderer.compileAsync(szGlas, kamera);
  zeichne(0);
  const t = takt(canvas, zeichne, (s) => { dichte = s; groesse(); });

  return {
    los() { start = tauschZeit; },
    setze(x) { const neu = klemm(+x || 0); if (neu !== p) { p = neu; if (p < .9985) fertig = false; } },
    groesse() { groesse(); if (!t.laeuft()) zeichne(tauschZeit); },
    pause(b) { t.pause(b); },
    weg() {
      t.weg();
      szene.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); [].concat(o.material).forEach((m) => m.dispose()); o.dispose?.(); } });
      raum.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } });
      spiegel.forEach((s) => s.dispose()); [zA, zB, zC, zD, rausch].forEach((z) => z.dispose());
      kaffee.geometry.dispose(); kaffee.material.dispose(); [unschaerfe, glatt, kopie, schluss].forEach((v) => v.weg());
      renderer.dispose();
    },
    // nur für Aufnahmen und Messungen
    _bild(x, zeit = 9) { start = 0; p = klemm(x); fertig = false; zeichne(zeit); },
    _renderer: renderer
  };
}
