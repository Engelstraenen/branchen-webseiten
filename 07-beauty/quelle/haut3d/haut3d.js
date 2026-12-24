/* Blick in die Haut: alles ist eine reine Funktion des Scrollstands tau (0 = Foto, ENDE = wieder Foto). */
import {
  DoubleSide, DynamicDrawUsage, Float32BufferAttribute, InstancedBufferAttribute, InstancedBufferGeometry, LinearFilter, LinearMipmapLinearFilter,
  Mesh, NoToneMapping, OrthographicCamera, PerspectiveCamera, PlaneGeometry, RepeatWrapping, Scene, ShaderMaterial, Vector3, Vector4, WebGLRenderer, WebGLRenderTarget,
} from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { BASIS, FORM, SCHNITT, HAUT_OBEN, RAUSCH } from './glsl.js';
import { kopfGeometrie } from './kopf.js';
import { ABSTAND, SITZUNGEN, haare, lage } from './zyklus.js';

const klemme = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t;
const weich = (a, b, x) => { x = klemme((x - a) / (b - a)); return x * x * (3 - 2 * x); };

/* Weiche Kurve durch Stützpunkte, ohne Überschwingen (monotone Kubik). keys: [tau, wert…] */
function kurve(keys) {
  const n = keys.length, k = keys[0].length - 1, m = keys.map(() => new Float64Array(k));
  for (let c = 0; c < k; c++) for (let i = 1; i < n - 1; i++) {
    const h0 = keys[i][0] - keys[i - 1][0], h1 = keys[i + 1][0] - keys[i][0], a = (keys[i][c + 1] - keys[i - 1][c + 1]) / h0, b = (keys[i + 1][c + 1] - keys[i][c + 1]) / h1;
    m[i][c] = a * b <= 0 ? 0 : 3 * (h0 + h1) / ((2 * h1 + h0) / a + (h1 + 2 * h0) / b);
  }
  return (t) => {
    if (t <= keys[0][0]) return keys[0].slice(1); if (t >= keys[n - 1][0]) return keys[n - 1].slice(1);
    let i = 0; while (keys[i + 1][0] < t) i++; const h = keys[i + 1][0] - keys[i][0], u = (t - keys[i][0]) / h, u2 = u * u, u3 = u2 * u;
    return Array.from({ length: k }, (_, c) => (2 * u3 - 3 * u2 + 1) * keys[i][c + 1] + (u3 - 2 * u2 + u) * h * m[i][c] + (3 * u2 - 2 * u3) * keys[i + 1][c + 1] + (u3 - u2) * h * m[i + 1][c]);
  };
}

export function start(leinwand, marken, form, Z) {
  const D = haare(form), H = D.liste, breit = form === 'quer', VORN = D.x[0].length, held = H[D.held];
  const gl = new WebGLRenderer({ canvas: leinwand, antialias: true, powerPreference: 'high-performance' });
  gl.toneMapping = NoToneMapping; gl.setClearColor('#e8e6ee', 1);
  const szene = new Scene(), kam = new PerspectiveCamera(); kam.matrixAutoUpdate = true;

  // Rauschtextur einmal auf der Grafikkarte rechnen
  const G = 1024, ziel = new WebGLRenderTarget(G, G, { wrapS: RepeatWrapping, wrapT: RepeatWrapping, minFilter: LinearMipmapLinearFilter, magFilter: LinearFilter, generateMipmaps: true, depthBuffer: false, anisotropy: Math.min(8, gl.capabilities.getMaxAnisotropy()) });
  { const s = new Scene(), m = new ShaderMaterial({ vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }', fragmentShader: RAUSCH, depthTest: false }), p = new Mesh(new PlaneGeometry(2, 2), m); p.frustumCulled = false; s.add(p); gl.setRenderTarget(ziel); gl.render(s, new OrthographicCamera()); gl.setRenderTarget(null); m.dispose(); }

  const U = {
    uTex: { value: ziel.texture }, uBlock: { value: new Vector3(D.b, D.h, D.t) }, uPuls: { value: 0 }, uGel: { value: new Vector4(0, -D.t / 2, 1.5 * D.kopf, 0.52 * D.kopf) }, uKopfY: { value: 0 }, uWeit: { value: 0 }, uRand: { value: 40 },
    uA: { value: Array.from({ length: VORN }, () => new Vector4()) }, uB: { value: Array.from({ length: VORN }, () => new Vector4()) }, uC: { value: Array.from({ length: VORN }, () => new Vector4()) }, uGrund: { value: null },
  };
  const defines = { VORN }, AUS = '\n#include <colorspace_fragment>\n';
  const WELT = 'varying vec3 vP; varying vec3 vN; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }';
  const stoff = (o) => new ShaderMaterial({ uniforms: U, defines, ...o });
  const dazu = (geo, mat, ordnung) => { const m = new Mesh(geo, mat); m.frustumCulled = false; m.renderOrder = ordnung; szene.add(m); return m; };

  // Boden mit weichem Schatten
  const boden = dazu(new PlaneGeometry(60, 60).rotateX(-Math.PI / 2), stoff({ vertexShader: WELT, fragmentShader: `${BASIS} varying vec3 vP; varying vec3 vN;
    float saum(float x,float h,float w){ return smoothstep(-w,w,x+h)*smoothstep(-w,w,h-x); }
    void main(){ vec2 p=vP.xz-vec2(0.,-uBlock.z*.5), h=uBlock.xz*.5; vec2 q=p-vec2(.22,-.16);
      float weit=saum(q.x,h.x,1.5)*saum(q.y,h.y,1.5), eng=saum(p.x,h.x,.16)*saum(p.y,h.y,.16);
      float k=.40*weit+.50*eng*(.6+.4*weit); vec3 c=mix(s(232.,230.,238.),s(112.,88.,124.),k);
      c+=s(231.,176.,158.)*.05*weit; gl_FragColor=vec4(c,1.);${AUS} }` }), 0); boden.position.y = -D.h - 0.002;

  // Laserkopf
  const kopf = dazu(kopfGeometrie(), stoff({ side: DoubleSide, vertexShader: `attribute float aArt; varying float vArt; varying vec3 vP,vN,vO; void main(){ vArt=aArt; vO=position; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: `${BASIS} uniform float uKopfY; varying float vArt; varying vec3 vP,vN,vO;
    void main(){ vec3 v=normalize(cameraPosition-vP), n=normalize(vN); if(dot(n,v)<0.) n=-n; vec3 r=reflect(-v,n); vec3 c; float f=pow(1.-max(dot(n,v),0.),5.);
      if(vArt<.5){ c=s(236.,235.,240.)*(.50+.52*licht(n,.6)); c+=studio(r)*(.05+.5*f)+ggx(n,LICHT,v,.2)*.05; c*=mix(.80,1.,smoothstep(1.3,1.62,vO.y)); c+=s(214.,157.,128.)*.10*smoothstep(3.,1.3,vO.y); }
      else if(vArt<1.5){ // gebürstetes Chrom: Studio von oben, Haut als warmer Widerschein von unten
        float lauf=vO.x*.42+r.x*.9; vec3 e=mix(s(150.,146.,158.),s(247.,247.,250.),smoothstep(-.75,-.15,lauf)*smoothstep(1.35,.35,lauf)); e*=1.-.42*smoothstep(.09,.0,abs(lauf+.62))-.30*smoothstep(.12,.0,abs(lauf-1.02));
        e=mix(e,studio(r),smoothstep(-.1,.5,r.y)); float warm=smoothstep(.95,.0,vO.y)*smoothstep(.15,-.35,r.y); e=mix(e,s(214.,160.,134.)*(.75+.35*smoothstep(-.8,.6,lauf)),warm*.62);
        c=e*vec3(.95,.94,.97)+pow(1.-max(dot(n,v),0.),4.)*.25; }
      else if(vArt<2.5) c=s(38.,30.,42.)*(.6+.8*f);
      else c=mix(s(96.,70.,104.),s(255.,226.,200.),uPuls*.85);
      gl_FragColor=vec4(min(c,1.),1.);${AUS} }` }), 1); kopf.scale.setScalar(D.kopf);

  // Hautblock: Schnittfläche vorn, Haut oben, Seiten
  const kiste = new RoundedBoxGeometry(D.b, D.h, D.t, 4, 0.05); kiste.translate(0, -D.h / 2, -D.t / 2);
  dazu(kiste, stoff({ depthWrite: false, vertexShader: WELT, fragmentShader: `${BASIS}${FORM}${SCHNITT}${HAUT_OBEN} varying vec3 vP,vN;
    void main(){ vec3 v=normalize(cameraPosition-vP), n=normalize(vN); float px=max(fwidth(vP.x),fwidth(vP.y))*.75;
      float oben=smoothstep(.45,.85,n.y), seite=step(max(abs(n.z),abs(n.y)),abs(n.x)); vec3 nl; float nass; vec3 c;
      vec2 p=seite>.5?vec2(vP.z+7.3,vP.y):vP.xy; c=gewebe(p,nl,nass);
      if(seite<.5) c=kanaele(p,c,nl,nass,px);
      vec3 nw=seite>.5?normalize(vec3(sign(n.x)*nl.z,nl.y,nl.x)):normalize(vec3(nl.x+n.x,nl.y+n.y*.7,nl.z)); 
      c=beleuchte(c,nw,nass,vec3(seite>.5?uBlock.x*.5-.2:vP.x,vP.y,0.),v)*(seite>.5?mix(vec3(.80,.77,.84),vec3(1.),.35):vec3(1.));
      if(oben>.0) c=mix(c,hautOben(vP.xz,v,normalize(n)),oben);
      gl_FragColor=vec4(min(c,1.),1.);${AUS} }` }), 2);

  // Haare: ein Rohr, dessen Form ganz im Shader entsteht
  const RINGE = breit ? 56 : 48, ECKEN = 20, pos = [], idx = [];
  for (let i = 0; i <= RINGE; i++) for (let j = 0; j <= ECKEN; j++) pos.push(i < 2 ? i * 0.0005 : (i - 1) / (RINGE - 1), j / ECKEN * Math.PI * 2, 0);
  for (let i = 0; i < RINGE; i++) for (let j = 0; j < ECKEN; j++) { const a = i * (ECKEN + 1) + j, b = a + ECKEN + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); }
  const rohr = (liste) => {
    const g = new InstancedBufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.instanceCount = liste.length;
    for (const n of ['iA', 'iB', 'iC']) { const a = new InstancedBufferAttribute(new Float32Array(liste.length * 4), 4); a.setUsage(DynamicDrawUsage); g.setAttribute(n, a); }
    liste.forEach((h, i) => g.attributes.iA.setXYZW(i, h.x, h.z, h.neigung, h.bogen)); g.userData.liste = liste; return g;
  };
  // iB: Tiefe, Zwiebel, Hub, Dicke · iC: Hitze bis, Hitze, matt, Kanal
  const ROHR = `attribute vec4 iA,iB,iC; varying vec3 vP,vN; varying vec4 vB,vC; varying float vT; uniform float uStoppel;
    ${FORM}
    void main(){ float L=iB.x,g=iB.y; float a=position.x; a=a<.30?a:.30+.70*(1.-pow((1.-a)/.70,1.7)); float t=a<.30?mix(-uStoppel,L-.5,a/.30):L-.5+(a-.30)/.70*(L>0.?.5:.5);
      #ifdef HUELLE
        t=a<.3?mix(.02,L-.55,a/.3):L-.55+(a-.3)/.7*.605; float e=.004, r=kanalR(t-L,g), r2=kanalR(t+e-L,g); r*=mix(.0,1.,iC.w); r2*=mix(.0,1.,iC.w);
      #else
        float e=.004, r=haarR(t-L,g)*iB.w, r2=haarR(t+e-L,g)*iB.w; if(a<.0002) r=0.;
      #endif
      float d=t; 
      #ifndef HUELLE
        d=t-iB.z;
      #endif
      float dp=max(d,0.); vec3 m=vec3(iA.x+iA.z*d+iA.w*dp*dp,-d,iA.y); vec3 ta=normalize(vec3(iA.z+2.*iA.w*dp,-1.,0.)), b=normalize(vec3(-ta.y,ta.x,0.)), z=vec3(0.,0.,1.);
      float c=cos(position.y),s=sin(position.y); vec3 rad=b*c+z*s; vN=normalize(rad-ta*clamp((r2-r)/e,-3.,3.)); if(a<.0002) vN=-ta;
      vP=m+rad*r; vB=iB; vC=iC; vT=t; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`;
  const TIEFE = `uniform vec4 uA[VORN],uB[VORN];
    float imKanal(vec2 p){ float m=1.; float d=-p.y; for(int i=0;i<VORN;i++){ vec4 a=uA[i]; float xc=a.x+a.y*d+a.z*d*d; if(abs(p.x-xc)>.3) continue; m=min(m,abs(p.x-xc)-kanalR(d-a.w,uB[i].x)*uB[i].z); } return m; }
    // Wie viel vom Haar durch das Gewebe zu sehen ist
    float sicht(vec3 p,vec3 v){ if(p.y>0.) return 1.; vec3 ro=cameraPosition, rd=-v; vec3 lo=vec3(-uBlock.x*.5,-uBlock.y,-uBlock.z), hi=vec3(uBlock.x*.5,0.,0.); vec3 a=(lo-ro)/rd,b=(hi-ro)/rd,m=min(a,b); float t=max(max(m.x,m.y),m.z); float w=max(0.,length(p-ro)-max(t,0.));
      if(t==m.y) return exp(-w*16.); vec3 e=ro+rd*t; float o=exp(-w*(t==m.x?1.5:.95)); if(t==m.z) o*=smoothstep(-.004,.02,imKanal(e.xy))*smoothstep(-.02,-.10,e.y); return o; }`;
  const HAARFARBE = `vec3 haar(vec3 n,vec3 v,float w,float g){ vec3 c=mix(s(58.,34.,44.),s(38.,21.,33.),g); float ende=(1.-g)*smoothstep(-.20,-.07,w); c=mix(c,s(224.,192.,184.),ende); c=mix(c,s(150.,128.,136.),vC.z*g*smoothstep(-.5,-.2,w)*.8);
      float ho=vC.y*smoothstep(vC.x+.10,vC.x-.10,vT); c=mix(c,s(238.,118.,86.),ho*.86);
      float schuppe=texture2D(uTex,vec2(atan(n.z,n.x)*.35,vT*3.)).g; vec3 o=c*(.42+.72*licht(n,.35))*(.88+.24*schuppe);
      float f=.05+.5*pow(1.-max(dot(n,v),0.),4.); return o+studio(reflect(-v,n))*f*.42+ggx(n,LICHT,v,.34)*.085; }`;
  U.uStoppel = { value: 0.05 };
  const vorn = rohr(H.filter((h) => !h.reihe)), hinten = rohr(H.filter((h) => h.reihe).sort((a, b) => a.z - b.z));
  dazu(vorn, stoff({ vertexShader: ROHR, fragmentShader: `${BASIS}${FORM} varying vec3 vP,vN; varying vec4 vB,vC; varying float vT; ${HAARFARBE}
    void main(){ if(vB.w<.02) discard; float w=vT-vB.x,g=vB.y; if(vP.z>mix(.036,-.004,smoothstep(-.50,-.27,w))+(g<.02?1.:0.)) discard; vec3 v=normalize(cameraPosition-vP), n=normalize(vN); float d=-vP.y; if(d>.004&&v.y>0.&&vP.z+v.z*d/v.y<-.012) discard; vec3 c=haar(n,v,w,g); c*=mix(1.,.80+.20*smoothstep(-.03,.03,vP.z),step(0.,d)); gl_FragColor=vec4(min(c,1.),1.);${AUS} }` }), 3);
  dazu(hinten, stoff({ transparent: true, vertexShader: ROHR, fragmentShader: `${BASIS}${FORM}${TIEFE} varying vec3 vP,vN; varying vec4 vB,vC; varying float vT; ${HAARFARBE}
    void main(){ if(vB.w<.02) discard; vec3 v=normalize(cameraPosition-vP); float a=sicht(vP,v); if(a<.01) discard; vec3 c=haar(normalize(vN),v,vT-vB.x,vB.y); c=mix(c,c*.55+s(150.,78.,86.)*.5,(1.-a)*.85); gl_FragColor=vec4(min(c,1.),a);${AUS} }` }), 5);
  dazu(hinten, stoff({ transparent: true, depthWrite: false, defines: { VORN, HUELLE: 1 }, vertexShader: ROHR, fragmentShader: `${BASIS}${FORM}${TIEFE} varying vec3 vP,vN; varying vec4 vB,vC; varying float vT;
    void main(){ if(vC.w<.03) discard; vec3 v=normalize(cameraPosition-vP),n=normalize(vN); float f=1.-max(dot(n,v),0.); float a=sicht(vP,v)*(.13+.62*pow(f,1.7))*smoothstep(.0,.3,vC.w); if(a<.01) discard;
      vec3 c=mix(s(238.,196.,192.),s(172.,108.,128.),pow(f,2.2)); c=mix(c,s(250.,164.,130.),vC.y*vB.y*.5*smoothstep(vB.x-.2,vB.x+.2,vC.x)); gl_FragColor=vec4(c,a);${AUS} }` }), 6);

  // Poren auf der Haut
  const pore = new InstancedBufferGeometry().copy(new PlaneGeometry(0.34, 0.34).rotateX(-Math.PI / 2)); pore.instanceCount = H.length;
  pore.setAttribute('iO', new InstancedBufferAttribute(new Float32Array(H.length * 3), 3)); H.forEach((h, i) => pore.attributes.iO.setXYZ(i, h.x, h.z, 1));
  dazu(pore, stoff({ transparent: true, depthWrite: false, vertexShader: 'attribute vec3 iO; varying vec2 vQ; varying float vK; varying vec3 vP; void main(){ vQ=position.xz/.17; vK=iO.z; vP=vec3(position.x+iO.x,.003,position.z+iO.y); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }',
    fragmentShader: `${BASIS} varying vec2 vQ; varying float vK; varying vec3 vP; void main(){ if(vP.z>-.02) discard; float r=length(vQ*vec2(1.,1.15)); float a=(.55*smoothstep(.36,.14,r)+.16*smoothstep(1.,.2,r))*vK; gl_FragColor=vec4(s(134.,74.,70.),a);${AUS} }` }), 7);
  // Haut rundherum, durch die die Kamera eintaucht
  const flaeche = dazu(new PlaneGeometry(44, 30, 1, 1).rotateX(-Math.PI / 2), stoff({ transparent: true, vertexShader: WELT, fragmentShader: `${BASIS}${HAUT_OBEN} uniform float uWeit,uRand; varying vec3 vP,vN;
    void main(){ if(abs(vP.x)<uBlock.x*.5-.045&&vP.z<-.045&&vP.z>-uBlock.z+.045) discard; vec3 v=normalize(cameraPosition-vP); float fern=length(vP.xz-vec2(0.,-.8)); float weg=length(max(abs(vP.xz+vec2(0.,uBlock.z*.5))-uBlock.xz*.5,0.)); float a=uWeit*smoothstep(uRand,uRand*.72-.05,weg)*smoothstep(13.,5.5,fern)*smoothstep(.35,1.1,length(cameraPosition-vP)); gl_FragColor=vec4(min(hautOben(vP.xz,v,vec3(0.,1.,0.)),1.),a);${AUS} }` }), 8); flaeche.position.y = -0.001;

  /* Kamerafahrt: Blickpunkt x y z, Drehung, Höhe (Grad), gezeigte Breite und Höhe (log) */
  const hx = held.x, wx = hx + held.neigung * held.tief + held.bogen * held.tief ** 2, hy = -held.tief + 0.12, dx = H[D.held + 1].x + 0.13, l = Math.log;
  const T = Z.tau, B = breit
    ? [[0, 0, 0.35, -0.3, -3, 15, l(6.6), l(4)], [T.auf, 0, 0.35, -0.3, -3, 15, l(6.6), l(4)], [T.tief, hx + 0.08, -0.1, 0, -5, 3, l(2.7), l(1.6)], [T.tief + 0.32, hx + 0.12, -0.72, 0, -9, 0, l(1.75), l(1.1)], [T.wurzel, wx, hy + 0.05, 0, -15, 2, l(1.02), l(0.72)], [T.wurzel + 0.62, wx + 0.02, hy + 0.03, 0, -9, 3, l(0.94), l(0.66)],
      [T.phasen, dx, -0.86, 0, -5, 5, l(2.65), l(2.1)], [T.phasen + 0.72, dx + 0.02, -0.86, 0, 2, 6, l(2.6), l(2.06)], [T.puls, 0.02, -0.62, -0.6, 13, 15, l(5.7), l(3.5)], [T.runden, 0.02, -0.62, -0.6, 16, 16, l(5.6), l(3.4)], [T.runden + 1, 0, -0.66, -0.7, 21, 19, l(5.5), l(3.3)], [T.schluss, 0, -0.66, -0.7, 27, 25, l(5.5), l(3.2)], [T.schluss + 0.5, 0, -0.5, -0.8, 27, 30, l(5.2), l(3)], [T.raus + 0.42, 0, 0.35, -0.3, -3, 15, l(6.6), l(4)], [T.ende, 0, 0.35, -0.3, -3, 15, l(6.6), l(4)]]
    : [[0, 0, 0.35, -0.3, -3, 15, l(4.2), l(3.2)], [T.auf, 0, 0.35, -0.3, -3, 15, l(4.2), l(3.2)], [T.tief, hx + 0.06, -0.1, 0, -5, 3, l(1.5), l(1.4)], [T.tief + 0.32, hx + 0.1, -0.72, 0, -9, 0, l(1.1), l(1.1)], [T.wurzel, wx, hy + 0.02, 0, -15, 2, l(0.72), l(0.78)], [T.wurzel + 0.62, wx + 0.02, hy + 0.02, 0, -9, 3, l(0.66), l(0.72)],
      [T.phasen, dx, -0.86, 0, -5, 5, l(1.98), l(2.05)], [T.phasen + 0.72, dx + 0.01, -0.86, 0, 2, 6, l(1.94), l(2)], [T.puls, 0.02, -0.72, -0.5, 13, 14, l(3.02), l(2.9)], [T.runden, 0.02, -0.72, -0.5, 16, 15, l(3.02), l(2.9)], [T.runden + 1, 0, -0.74, -0.6, 21, 18, l(3.05), l(2.85)], [T.schluss, 0, -0.74, -0.6, 27, 24, l(3.05), l(2.8)], [T.schluss + 0.5, 0, -0.6, -0.7, 27, 29, l(3), l(2.7)], [T.raus + 0.42, 0, 0.35, -0.3, -3, 15, l(4.2), l(3.2)], [T.ende, 0, 0.35, -0.3, -3, 15, l(4.2), l(3.2)]];
  leinwand.addEventListener('webglcontextlost', () => leinwand.closest('.haut3d')?.classList.remove('haut3d--an'));
  leinwand.addEventListener('webglcontextrestored', () => leinwand.closest('.haut3d')?.classList.add('haut3d--an'));
  const fahrt = kurve(B), kopfhoehe = 0.035;
  let M; const v = new Vector3();
  const bild = (x, y, z) => { v.set(x, y, z).applyMatrix4(kam.matrixWorldInverse); return [M.cx + M.F * v.x / -v.z, M.cy - M.F * v.y / -v.z]; };

  function kamera(tau, foto) {
    const [x, y, z, az, el, lw, lh] = fahrt(tau), k = M.kasten, F0 = 2.05 * Math.max(k.h, k.b * 0.62), weit = F0 * Math.max(Math.exp(lw) / k.b, Math.exp(lh) / k.h), a = az * Math.PI / 180, e = el * Math.PI / 180;
    kam.position.set(x + weit * Math.sin(a) * Math.cos(e), y + weit * Math.sin(e), z + weit * Math.cos(a) * Math.cos(e)); kam.lookAt(x, y, z); kam.updateMatrixWorld();
    M.F = F0; M.cx = k.x + k.b / 2; M.cy = k.y + k.h / 2;
    if (foto && foto.halt > 0) { // deckungsgleich mit dem Laserkopf im Foto
      const s = D.kopf, X = kopf.position.x, Y = kopf.position.y, Zz = kopf.position.z, li = bild(X - 2.09 * s, Y + s, Zz), re = bild(X + 2.09 * s, Y + s, Zz), un = bild(X, Y, Zz + 0.55 * s);
      const f = Math.pow(foto.breite / Math.hypot(re[0] - li[0], re[1] - li[1]), foto.halt), qx = mix(un[0], foto.x, foto.halt), qy = mix(un[1], foto.y, foto.halt);
      M.F *= f; M.cx = f * (M.cx - un[0]) + qx; M.cy = f * (M.cy - un[1]) + qy;
    }
    const n = Math.max(0.02, weit * 0.08), w = 90; kam.projectionMatrix.set(2 * M.F / M.b, 0, 1 - 2 * M.cx / M.b, 0, 0, 2 * M.F / M.h, 2 * M.cy / M.h - 1, 0, 0, 0, -(w + n) / (w - n), -2 * w * n / (w - n), 0, 0, -1, 0); kam.projectionMatrixInverse.copy(kam.projectionMatrix).invert();
  }

  const o = {};
  /* tau → Tage, Impuls */
  function ablauf(tau) {
    if (tau < T.runden) { const p = klemme((tau - T.impuls) / (T.runden - T.impuls)); return { tage: 0, puls: { nr: p > 0 ? 0 : -1, p }, nr: 0, p }; }
    const u = Math.min(SITZUNGEN - 1e-6, (tau - T.runden) / (T.schluss - T.runden) * SITZUNGEN), nr = Math.floor(u), f = u - nr;
    if (!nr) return { tage: Math.max(0.01, f * ABSTAND), puls: { nr: -1, p: 0 }, nr, p: 1 };
    return f < 0.3 ? { tage: nr * ABSTAND, puls: { nr, p: f / 0.3 }, nr, p: f / 0.3 } : { tage: Math.max(nr * ABSTAND + 0.01, (nr + (f - 0.3) / 0.7) * ABSTAND), puls: { nr: -1, p: 0 }, nr, p: 1 };
  }
  function fuelle(geo, A) {
    const { iB, iC } = geo.attributes;
    geo.userData.liste.forEach((h, i) => { lage(h, A.tage, A.puls, o); iB.setXYZW(i, o.L, o.zwiebel, o.heb, o.dicke); iC.setXYZW(i, o.hitzeBis, o.hitze, o.matt, o.kanal); h.kanal = o.kanal; h.L = o.L + 0.06 + (1 - o.zwiebel) * 0.11 + o.strang * 0.27;
      if (geo === vorn) { U.uA.value[i].set(h.x, h.neigung, h.bogen, o.L); U.uB.value[i].set(o.zwiebel, o.strang, o.kanal, o.dicke); U.uC.value[i].set(o.hitzeBis, o.hitze, o.matt, o.heb); } });
    iB.needsUpdate = iC.needsUpdate = true;
  }
  return {
    uebrig: D.uebrig,
    groesse(b, h, kasten) { M = { b, h, kasten, F: 1, cx: 0, cy: 0 }; gl.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75)); gl.setSize(b, h, false); },
    zeichne(tau, foto) {
      const A = ablauf(tau), P = A.puls.nr >= 0 ? A.puls.p : 0, an = weich(0, 0.25, P) * (1 - weich(0.72, 1, P));
      const poren = tau < T.wurzel ? weich(T.tief - 0.12, T.tief + 0.1, tau) : 1 - weich(T.raus - 0.05, T.raus + 0.2, tau); fuelle(vorn, A); fuelle(hinten, A); H.forEach((h, i) => pore.attributes.iO.setZ(i, mix(0.12, 1, h.kanal) * poren)); pore.attributes.iO.needsUpdate = true;
      // Kopf: sitzt auf, gleitet im Impuls, hebt zwischen den Terminen ab
      const hoch = tau < T.wurzel ? 0 : tau < T.runden ? 1 - weich(T.puls - 0.12, T.impuls, tau) : tau > T.schluss ? 1 - weich(T.raus, T.raus + 0.4, tau) : 0, ab = tau >= T.runden && tau < T.schluss + 0.3 ? (A.puls.nr >= 0 ? Math.max(1 - weich(0, 0.2, P), weich(0.82, 1, P)) : 1) : 0;
      const start = tau >= T.runden && tau < T.runden + 0.1 ? weich(T.runden, T.runden + 0.1, tau) : 1, zwischen = tau >= T.runden && tau <= T.schluss ? 0.42 * ab * start : 0, schluss = tau > T.schluss ? hoch * 2.6 + 0.42 * (1 - weich(T.schluss, T.schluss + 0.35, tau)) * (hoch < 1 ? 0 : 1) : hoch * 2.4;
      const Y = (tau > T.schluss ? mix(0.42, 2.9, weich(T.schluss, T.schluss + 0.4, tau)) * hoch : schluss) + zwischen; U.uKopfY.value = Y;
      const gleit = tau >= T.impuls && tau < T.schluss ? mix(-0.28, 0.28, weich(0, 1, A.p)) * D.kopf * (A.nr % 2 ? -1 : 1) * (tau < T.runden ? weich(T.impuls, T.impuls + 0.1, tau) : 1) : 0;
      kopf.position.set(gleit, kopfhoehe + Y, -D.t / 2); kopf.visible = Y < 2.85; { const da = tau > T.raus - 0.1 ? 0 : 1 - weich(0.7, 2.2, Y); U.uGel.value.set(gleit, -D.t / 2, mix(-0.4, 1.5 * D.kopf, da), mix(-0.4, 0.52 * D.kopf, da)); } U.uPuls.value = an;
      const nackt = tau < T.wurzel ? weich(T.tief - 0.12, T.tief + 0.1, tau) : 1 - weich(T.raus - 0.05, T.raus + 0.2, tau); U.uStoppel.value = mix(-0.03, mix(0.12, 0.045, Math.exp(-Y * 6)), nackt); U.uWeit.value = tau < T.wurzel ? 1 - weich(T.tief - 0.02, T.tief + 0.2, tau) : tau > T.raus - 0.1 ? 1 : 0; { const w = klemme((tau - T.raus + 0.1) / 0.36); U.uRand.value = tau < T.wurzel ? 60 : 16 * w * w * w; } flaeche.visible = U.uWeit.value > 0.001;
      kamera(tau, foto); gl.render(szene, kam);
      // Beschriftung unter den drei Beispielhaaren
      let vor = null;
      marken.forEach((m, i) => { const h = vorn.userData.liste[D.held + i], d = h.L, b = m.offsetWidth; let [mx, my] = bild(h.x + h.neigung * d + h.bogen * d * d, -d, 0), tiefer = 0; m.style.visibility = mx > M.b - 24 ? 'hidden' : ''; mx = Math.min(mx, M.b - b / 2 - 8);
        if (vor && mx - vor.x < (b + vor.b) / 2 + 6 && Math.abs(my - vor.y) < 36) tiefer = vor.y + 36 - my; vor = { x: mx, y: my + tiefer, b };
        m.style.setProperty('--l', `${(10 + tiefer).toFixed(1)}px`); m.style.transform = `translate(${mx.toFixed(1)}px,${(my + tiefer).toFixed(1)}px) translate(-50%,0)`; });
      return A;
    },
    frei() { gl.dispose(); ziel.dispose(); },
  };
}
