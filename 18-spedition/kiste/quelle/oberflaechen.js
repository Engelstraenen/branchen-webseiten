// Alle Oberflächen entstehen beim Start auf der Grafikkarte, keine Bilddateien.
import { BackSide, HalfFloatType, LinearFilter, LinearMipmapLinearFilter, Mesh, OrthographicCamera, PlaneGeometry, PMREMGenerator, RepeatWrapping, RGBAFormat, Scene, ShaderMaterial, SphereGeometry, UnsignedByteType, Vector3, WebGL3DRenderTarget, WebGLRenderTarget } from 'three';

const KACHEL = /* glsl */`
precision highp float; varying vec2 v; const float TAU=6.2831853;
float h1(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec2 h2(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yzx+33.33); return fract((q.xx+q.yz)*q.zy); }
float wertA(vec2 p,vec2 n){ vec2 i=floor(p),f=fract(p); f=f*f*f*(f*(f*6.-15.)+10.); return mix(mix(h1(mod(i,n)),h1(mod(i+vec2(1,0),n)),f.x),mix(h1(mod(i+vec2(0,1),n)),h1(mod(i+vec2(1,1),n)),f.x),f.y); }
float wert(vec2 p,float n){ return wertA(p,vec2(n)); }
float berg(vec2 u,float n){ float s=0.,a=.5; for(int i=0;i<6;i++){ s+=a*wert(u*n+float(i)*7.,n); n*=2.; a*=.5; } return s; }
float bergA(vec2 u,vec2 n){ float s=0.,a=.5; for(int i=0;i<4;i++){ s+=a*wertA(u*n+float(i)*7.,n); n*=2.; a*=.5; } return s; }
vec3 zelle(vec2 u,float n){ vec2 p=u*n,i=floor(p),f=p-i; float a=9.,b=9.,k=0.; for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y),z=mod(i+g,n),o=h2(z+n); float d=length(g+o-f); if(d<a){ b=a; a=d; k=h1(z+3.3); } else if(d<b) b=d; } return vec3(a,b,k); }
`;
const REZEPT = {
  // R Gras und Moos, G Kies und Erde, B Fels mit Schichten und Klüften, A große Flecken
  boden: `void main(){ vec2 u=v; float g=berg(u,9.), hf=berg(u+.3,64.); vec3 z=zelle(u+.012*vec2(wert(u*40.,40.),wert(u*40.+9.,40.)),52.); float halm=.5*hf+.28*(1.-z.x)+.34*g;
    vec3 k=zelle(u,38.),k2=zelle(u+.37,90.); float kies=max(smoothstep(.62,.12,k.x)*(.55+.45*k.z),smoothstep(.6,.1,k2.x)*(.35+.4*k2.z))*.85+.15*hf;
    vec2 w=u+.09*(vec2(berg(u+.1,6.),berg(u+.6,6.))-.5)+.02*(vec2(berg(u+.4,30.),berg(u+.8,30.))-.5); vec3 r=zelle(w*vec2(1.,2.),6.),r2=zelle(w*vec2(1.,3.)+.21,15.); float schicht=wert(vec2(.5,w.y*26.),26.)*.6+wert(vec2(.5,w.y*61.+3.),61.)*.4, kl=abs(berg(u+.15,7.)-.5)*2., kl2=abs(berg(u+.45,17.)-.5)*2.; float fels=.26*schicht+.34*berg(u+.5,26.)+.26*r.z+.2*r2.z; fels*=mix(.78,1.,smoothstep(.0,.10,r.y-r.x))*mix(.45,1.,smoothstep(.0,.10,kl))*mix(.6,1.,smoothstep(.0,.14,kl2));
    gl_FragColor=vec4(halm,kies,fels,berg(u+.77,4.)); }`,
  // R Sichtbeton mit Poren, G Wasserflecken, B Höhe fürs Relief, A Splitt im Asphalt
  beton: `void main(){ vec2 u=v; float f=berg(u,14.),fein=berg(u+.2,96.); vec3 p=zelle(u,46.),q=zelle(u+.5,120.); float pore=smoothstep(.2,.1,p.x)*step(.72,p.z)+.6*smoothstep(.22,.1,q.x)*step(.8,q.z);
    vec3 s=zelle(u,170.); float splitt=mix(.5,s.z,smoothstep(.62,.3,s.x))*.75+.25*fein; float riss=smoothstep(.02,.0,abs(berg(u+.33,6.)-.5))*smoothstep(.5,.62,berg(u+.9,5.));
    gl_FragColor=vec4(clamp(.28+.5*f+.36*(fein-.25)-pore*.35-riss*.18,0.,1.),berg(u+.6,3.),clamp(.6+.3*(fein-.5)-pore*.5-riss*.3,0.,1.),splitt); }`,
  // R Schaumnetz, G feine Blasen, B grobe Verteilung, A langgezogene Schlieren (entlang v)
  schaum: `void main(){ vec2 u=v; vec2 w=u+.05*(vec2(berg(u,6.),berg(u+.5,6.))-.5)+.015*(vec2(berg(u,24.),berg(u+.5,24.))-.5); vec3 a=zelle(w,11.),b=zelle(w+.3,27.),c=zelle(w+.6,64.);
    float netz=max(smoothstep(.2,.0,a.y-a.x),.8*smoothstep(.2,.0,b.y-b.x)); netz=max(netz,.55*smoothstep(.24,.0,c.y-c.x)); gl_FragColor=vec4(netz*(.45+.8*berg(u+.2,12.)),1.-c.x,berg(u+.4,5.),.6*wertA(vec2(u.x*70.,u.y*3.),vec2(70.,3.))+.4*wertA(vec2(u.x*190.,u.y*5.),vec2(190.,5.))); }`,
  // Fichtenholz, Faser entlang u: R Spätholz-Linien, G Fasern (Höhe), B Äste, A Flecken
  holz: `void main(){ vec2 u=v; vec3 k=zelle(u*vec2(1.,1.),5.); float ast=step(.80,k.z), d=k.x; float bieg=ast*exp(-d*d*20.); float w=wertA(u*vec2(3.,4.),vec2(3.,4.))*3.2+wertA(u*vec2(7.,9.)+3.,vec2(7.,9.))*1.1; float y=u.y*17.+w+bieg*2.4;
    float l=.5+.5*sin(TAU*y); l=pow(l,2.4)*(.45+.55*wertA(vec2(u.x*4.,floor(y)*1.),vec2(4.,997.))); float faser=.5*wertA(u*vec2(14.,420.),vec2(14.,420.))+.3*wertA(u*vec2(40.,210.)+5.,vec2(40.,210.))+.2*wert(u*300.,300.);
    float kern=ast*smoothstep(.15,.10,d)*(.75+.25*sin(d*140.)), hof=ast*smoothstep(.24,.12,d); l=mix(l,.8,hof*.6); gl_FragColor=vec4(clamp(l*.8+.2*faser,0.,1.),faser-.35*l,kern,berg(u+.3,4.)); }`,
  // R gebürstet und zerkratzt entlang u, G Schlieren und Fingerspuren, B Beulen, A senkrechte Läufer (entlang v)
  blech: `void main(){ vec2 u=v; float b=.6*wertA(u*vec2(5.,300.),vec2(5.,300.))+.4*wertA(u*vec2(11.,640.)+3.,vec2(11.,640.)); vec2 w=u+.02*vec2(berg(u,5.),berg(u+.4,5.)); float kr=0.; for(int i=0;i<4;i++){ float f=float(i); vec2 q=u*mat2(1.,(f-1.5)*1.,0.,1.); float r=wertA(vec2(q.x*4.+f,q.y*90.),vec2(4.,90.)); kr+=smoothstep(.93,.99,r)*smoothstep(.55,.8,berg(u+f*.2,6.)); }
    float laeufer=pow(wertA(vec2(u.x*46.,u.y*2.),vec2(46.,2.)),2.2)*.7+.4*pow(wertA(vec2(u.x*130.,u.y*4.)+4.,vec2(130.,4.)),3.); gl_FragColor=vec4(clamp(b+kr*.4,0.,1.),berg(w,7.),berg(u+.13,4.),clamp(laeufer,0.,1.)); }`,
  // RG Gefälle, B Höhe: viele Wellen mit spitzen Kämmen
  wasser: `float see(vec2 u){ float h=0.,a=1.,s=0.; vec2 d=vec2(0.); for(int i=0;i<34;i++){ float f=float(i), k=floor(2.+f*1.05+f*f*.022); float w=h1(vec2(f,3.7))*2.4-1.2+(mod(f,2.)<.5?0.:.55); vec2 r=floor(vec2(sin(w),cos(w))*k+.5); float t=dot(u+d*.012,r)*TAU+h1(vec2(f,9.1))*TAU; float e=exp(sin(t)-1.); h+=a*e; d-=normalize(r+1e-4)*a*e*cos(t); s+=a; a*=.905; } return h/s; }
    void main(){ float e=1./512.,h=see(v); gl_FragColor=vec4((see(v+vec2(e,0.))-h)/e,(see(v+vec2(0.,e))-h)/e,h,1.); }`,
};
export const VOLL = 'varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }';
// Malt ein bildfüllendes Dreieckspaar mit dem Material ins Ziel
export function maler(gl) {
  const s = new Scene(), k = new OrthographicCamera(-1, 1, 1, -1, 0, 1), m = new Mesh(new PlaneGeometry(2, 2)); m.frustumCulled = false; s.add(m);
  return (mat, ziel, ebene = 0) => { m.material = mat; gl.setRenderTarget(ziel, ebene); gl.render(s, k); };
}

/* Alle sechs Kacheln stecken in EINEM Programm (uArt wählt), denn jedes weitere Programm kostet Safari beim Start eine eigene Metal-Übersetzung.
   Erst nur anlegen; malen() füllt die Kacheln, sobald die Programme in T.stoffe übersetzt sind (auch noch einmal, wenn das Handy der Seite die Grafik weggenommen hat). */
export function oberflaechen(gl, klein) {
  const male = maler(gl), T = {}, namen = Object.keys(REZEPT), kacheln = [], uArt = { value: 0 }, uTiefe = { value: 0 };
  const rezepte = namen.map((k) => REZEPT[k].replace('void main()', `void mal_${k}()`)).join('\n');
  const m = new ShaderMaterial({ vertexShader: VOLL, uniforms: { uArt }, depthTest: false, depthWrite: false, fragmentShader: `${KACHEL} uniform int uArt; ${rezepte}\nvoid main(){ ${namen.map((k, i) => `if(uArt==${i}) mal_${k}();`).join(' else ')} }` });
  for (const name of namen) {
    const halb = name === 'wasser', g = halb ? 512 : klein ? 768 : 1024, o = new WebGLRenderTarget(g, g, { type: halb ? HalfFloatType : UnsignedByteType, format: RGBAFormat, wrapS: RepeatWrapping, wrapT: RepeatWrapping, minFilter: LinearMipmapLinearFilter, magFilter: LinearFilter, generateMipmaps: true, depthBuffer: false, anisotropy: klein ? 4 : 8 });
    T[name] = o.texture; kacheln.push(o);
  }
  // Wolkenkorn als Raumtextur, Schicht für Schicht gemalt: R große Köpfe, G mittlere, B kleine, A weiche Verteilung
  const n = klein ? 48 : 64, korn = new WebGL3DRenderTarget(n, n, n, { type: UnsignedByteType, format: RGBAFormat, depthBuffer: false, minFilter: LinearFilter, magFilter: LinearFilter, wrapS: RepeatWrapping, wrapT: RepeatWrapping, generateMipmaps: false }); korn.texture.wrapR = RepeatWrapping; T.korn = korn.texture;
  const wm = new ShaderMaterial({ vertexShader: VOLL, uniforms: { uTiefe }, depthTest: false, depthWrite: false, fragmentShader: `precision highp float; varying vec2 v; uniform float uTiefe; vec3 h3(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.xxy+p.yxx)*p.zyx); }
    float kopf(vec3 u,float n){ vec3 p=u*n,i=floor(p),f=p-i; float m=0.; for(int z=-1;z<=1;z++) for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec3 g=vec3(x,y,z),o=h3(mod(i+g,n)+n*1.7); vec3 d=g+o-f; float r=.58+.36*fract(o.x*7.+o.y*3.); m=max(m,sqrt(max(0.,1.-dot(d,d)/(r*r)))*(.7+.3*fract(o.z*9.))); } return m; }
    float w3(vec3 p,float n){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); float r=0.; for(int k=0;k<8;k++){ vec3 g=vec3(k&1,(k>>1)&1,(k>>2)&1); vec3 q=mix(1.-f,f,g); r+=q.x*q.y*q.z*h3(mod(i+g,n)+5.).x; } return r; }
    void main(){ vec3 u=(vec3(floor(gl_FragCoord.xy),uTiefe)+.5)/${n}.; gl_FragColor=vec4(kopf(u,4.),kopf(u+.3,8.),kopf(u+.7,14.),(w3(u*4.,4.)*.5+w3(u*9.,9.)*.3+w3(u*19.,19.)*.2)); }` });
  T.stoffe = [m, wm];
  T.malen = () => { const sch = gl.shadowMap.enabled; gl.shadowMap.enabled = false; kacheln.forEach((o, i) => { uArt.value = i; male(m, o); }); for (let z = 0; z < n; z++) { uTiefe.value = z; male(wm, korn, z); } gl.setRenderTarget(null); gl.shadowMap.enabled = sch; };
  return T;
}

// Morgenhimmel als Lichtquelle: heller Dunst ringsum, breite warme Sonne bei Azimut +x, dunkler Boden
// Rückgabe: textur (sofort gültig, aber leer), stoffe zum Vorabübersetzen, malen() füllt sie und gibt die fertige Textur
export function umgebung(gl, weich = true) {
  const s = new Scene(), m = new ShaderMaterial({ side: BackSide, depthWrite: false, uniforms: { uS: { value: new Vector3(1, 0.42, 0).normalize() } }, vertexShader: 'varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: `varying vec3 d; uniform vec3 uS;
    void main(){ vec3 n=normalize(d); vec3 c=mix(vec3(1.02,.90,.80),vec3(.62,.66,.70),smoothstep(.02,.75,n.y)); float s=max(dot(n,uS),0.); c+=vec3(1.,.72,.44)*(.55*pow(s,3.)+2.6*pow(s,18.)); 
      float w=smoothstep(.02,-.16,n.y); vec3 b=mix(vec3(.46,.42,.38),vec3(.22,.21,.20),smoothstep(-.1,-.8,n.y)); c=mix(c,b,w); gl_FragColor=vec4(c,1.); }` });
  s.add(new Mesh(new SphereGeometry(10, 48, 32), m)); const p = new PMREMGenerator(gl), breite = weich ? 0.01 : 0; let textur = null; const stoffe = [m];
  // Der Erzeuger legt seine drei Stoffe erst beim Malen an. Einmal ohne Zeichner durchlaufen lassen, dann liegen sie zum Übersetzen bereit (three 0.188)
  try { const z = p._cubeMapGenerator; p._setSize(256); p._getSourceTarget(true); const leer = p._allocateTarget(); p._cubeMapGenerator = { render() {}, dispose() {} }; if (weich) p._blur(leer, breite); p._applyPMREM(leer); p._cubeMapGenerator = z; textur = leer.texture; stoffe.push(...[p._blurMaterial, p._ggxMaterial, p._integrationMaterial].filter(Boolean)); } catch { textur = null; }
  return { textur, stoffe, malen() { return p.fromScene(s, breite, 0.1, 100).texture; } };
}
