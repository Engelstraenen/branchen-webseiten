/* Wasser im Haus: Rinne der Halle und Becken der Suite. Boden, Stufen und Wände unter Wasser werden im Shader
   entlang des gebrochenen Strahls getroffen (kein zweiter Durchgang). Wellen von Finger und Maus laufen auf einem eigenen Gitter. */
import * as THREE from 'three';
import { GLSL, TIEFE } from './himmel.js';
import { SCHATTEN } from './formen.js';
export const WY = -.05;
export class Wellen {
  constructor(x0, x1, z0, z1, zelle, dicht) {
    Object.assign(this, { x0, z0, zelle }); this.n = Math.max(8, Math.round((x1 - x0) / zelle)); this.m = Math.round((z1 - z0) / zelle); this.a = new Float32Array(this.n * this.m); this.b = new Float32Array(this.n * this.m); this.dicht = dicht;
    this.bild = new Uint8Array(this.n * this.m * 2).fill(128); this.tex = new THREE.DataTexture(this.bild, this.n, this.m, THREE.RGFormat, THREE.UnsignedByteType); this.tex.minFilter = this.tex.magFilter = THREE.LinearFilter; this.tex.unpackAlignment = 1; this.tex.needsUpdate = true;
    this.lage = new THREE.Vector4(x0, z0, 1 / (this.n * zelle), 1 / (this.m * zelle)); this.leben = 0;
  }
  tropfen(x, z, kraft, r = .16) {
    const { n, m, a, zelle } = this, cx = (x - this.x0) / zelle, cz = (z - this.z0) / zelle, w = r / zelle, R = Math.ceil(w * 2.2); if (cx < -R || cz < -R || cx > n + R || cz > m + R) return;
    for (let j = Math.max(1, cz - R | 0); j < Math.min(m - 1, cz + R); j++) for (let i = Math.max(1, cx - R | 0); i < Math.min(n - 1, cx + R); i++) { const d = ((i - cx) ** 2 + (j - cz) ** 2) / (w * w); if (d < 5) a[j * n + i] -= kraft * Math.exp(-d); }
    this.leben = 260;
  }
  schritt() {
    if (this.leben <= 0) return; this.leben--; const { n, m } = this; let { a, b } = this;
    for (let j = 0; j < m; j++) for (let i = 0, k = j * n; i < n; i++, k++) { const l = i ? a[k - 1] : a[k], r = i < n - 1 ? a[k + 1] : a[k], o = j ? a[k - n] : a[k], u = j < m - 1 ? a[k + n] : a[k]; b[k] = ((l + r + o + u) * .5 - b[k]) * .982; }
    [this.a, this.b] = [b, a]; const h = this.a, t = this.bild;
    for (let j = 0, k = 0; j < m; j++) for (let i = 0; i < n; i++, k++) { t[k * 2] = Math.max(0, Math.min(255, 128 + (i && i < n - 1 ? h[k + 1] - h[k - 1] : 0) * 110)); t[k * 2 + 1] = Math.max(0, Math.min(255, 128 + (j && j < m - 1 ? h[k + n] - h[k - n] : 0) * 110)); }
    if (!this.leben) { t.fill(128); this.a.fill(0); this.b.fill(0); } this.tex.needsUpdate = true;
  }
}
/* art 3: freies Becken eines Kapitels. Form kommt vom Stein ringsum, Boden liegt uTief unter der Fläche, uRing = x, z, Stärke, Radius des Wasserfalls, hoehe = Lage der Fläche */
export function wasserflaeche(gemein, eigen, rechtecke, art, hoehe = WY) {
  const p = [], ix = []; for (const [x0, x1, z0, z1] of rechtecke) { const k = p.length / 3; p.push(x0, hoehe, z0, x0, hoehe, z1, x1, hoehe, z1, x1, hoehe, z0); ix.push(k, k + 1, k + 2, k, k + 2, k + 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix);
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, side: THREE.DoubleSide, defines: { ART: art }, uniforms: { ...gemein, ...eigen }, vertexShader: TIEFE + 'out vec3 vW;void main(){vW=position;gl_Position=nah(projectionMatrix*viewMatrix*vec4(position,1.));}',
    fragmentShader: `precision highp float;precision highp sampler2DArray;in vec3 vW;out vec4 aus;
uniform sampler2DArray uTex,uKau;uniform sampler2D uSpiegel,uWelle,uWellen;uniform vec4 uWL;uniform vec2 uAufl,uFliess;uniform vec3 uHimF,uLampe;uniform float uMip,uSpiegelAn,uHell,uFall,uUnruhe;uniform vec3 uStreu;
${GLSL}
#define WEITE 1
${SCHATTEN}
vec2 w2(vec2 p){return texture(uWelle,p).xy-.5;}
// Lichtnetz aus kaustik.py: 24 Bilder, 4 s, Kachel 2,4 m; zweite, gedrehte Lage bricht die Wiederholung
float netzbild(vec2 p,float t){float b=fract(t/4.)*24.,i=floor(b);return mix(texture(uKau,vec3(p,i)).r,texture(uKau,vec3(p,mod(i+1.,24.))).r,b-i)*5.;}
float kaustik(vec2 p,float t){float g=smoothstep(.35,.65,texture(uWelle,p*.09).b);return mix(netzbild(p/2.4,t),netzbild(mat2(.8,.6,-.6,.8)*p/2.7+.37,t+1.7),g);}
#if ART==0
const vec3 SIG=vec3(.95,.30,.17);
#elif ART==3
uniform vec3 uSig;uniform vec4 uRing;uniform float uTief,uSchatt;
#define SIG uSig
#else
const vec3 SIG=vec3(1.15,.19,.075);
#endif
// Boden und Wände unter Wasser: nächster Treffer entlang d ab o
void treffer(vec3 o,vec3 d,out float t,out vec3 n){t=1e5;n=vec3(0.,1.,0.);float k;vec3 q;
#if ART==0
 k=(-.6-o.y)/d.y;if(k>0.){t=k;}k=((d.x>0.?1.:-1.)-o.x)/d.x;if(k<t){t=k;n=vec3(-sign(d.x),0.,0.);}
#elif ART==1
 k=(-1.4-o.y)/d.y;t=k;
 for(int i=0;i<3;i++){float x=-1.05+.35*float(i),y=-.24-.22*float(i);k=(y-o.y)/d.y;q=o+d*k;if(k>0.&&k<t&&q.x>=x&&q.x<=x+.35&&q.z>-9.&&q.z<-2.5){t=k;n=vec3(0.,1.,0.);}
  float xr=x+.35,yu=i<2?y-.22:-1.4;k=(xr-o.x)/d.x;q=o+d*k;if(k>0.&&k<t&&q.y<=y&&q.y>=yu&&q.z>-9.&&q.z<-2.5){t=k;n=vec3(1.,0.,0.);}}
 k=(3.05-o.x)/d.x;if(k>0.&&k<t){t=k;n=vec3(-1.,0.,0.);}k=(-0.-o.x)/d.x;q=o+d*k;if(k>0.&&k<t&&q.z<-9.){t=k;n=vec3(1.,0.,0.);}k=(-1.05-o.x)/d.x;if(k>0.&&k<t){t=k;n=vec3(1.,0.,0.);}
 k=(-12.5-o.z)/d.z;if(k>0.&&k<t){t=k;n=vec3(0.,0.,1.);}k=(-9.-o.z)/d.z;q=o+d*k;if(k>0.&&k<t&&q.x<0.){t=k;n=vec3(0.,0.,1.);}k=(-2.5-o.z)/d.z;if(k>0.&&k<t){t=k;n=vec3(0.,0.,-1.);}
#elif ART==3
 t=(WY_-uTief-o.y)/d.y;
#else
 k=(-.42-o.y)/d.y;t=k;k=((d.x>0.?uWand.y:uWand.x)-o.x)/d.x;if(k<t){t=k;n=vec3(-sign(d.x),0.,0.);}
#endif
}
void main(){vec3 A=cameraPosition-vW;float weit=length(A);vec3 V=A/weit;vec2 p=vW.xz;float f1=exp(-weit*.035),f2=exp(-weit*.11);
 vec2 ng=(textureLod(uWelle,p*.31+uFliess*uZeit*.07,3.2).xy-.5)*.55+(textureLod(uWelle,vec2(-p.y,p.x)*.23+uFliess.yx*uZeit*.035+.3,3.2).xy-.5)*.42;vec2 n=(w2(p*.31+uFliess*uZeit*.07)*.55+w2(vec2(-p.y,p.x)*.23+uFliess.yx*uZeit*.035+.3)*.42)*uUnruhe+(w2(p*.83+uFliess*uZeit*.16)*.42*f1+w2(vec2(p.y,-p.x)*1.9+uZeit*vec2(.05,.09))*.26*f2)*uUnruhe;
 vec2 f=texture(uWellen,(p-uWL.xy)*uWL.zw).xy*2.-1.;f*=step(.010,abs(f));n+=f*.62;ng+=f*.5;
 float schaum=0.;
#if ART==3
 if(uRing.z>0.){vec2 q=p-uRing.xy;float R0=uRing.w,r=length(q)/R0;n+=q/max(length(q),.05)*(sin(r*7.-uZeit*7.)*.22+sin(r*12.-uZeit*10.+q.x*4.)*.10)*exp(-r*.55)*smoothstep(.3,1.,r)*uRing.z;float s1=texture(uWelle,p*(.7/R0)+vec2(.10,-.16)*uZeit).b,s2=texture(uWelle,p.yx*(1.7/R0)-uZeit*.23).b;schaum=min(1.,smoothstep(1.45,.35,r+(s1-.5)*1.5+(s2-.5)*1.1)+.85*smoothstep(3.2,.9,r+(s1-.5)*1.8)*smoothstep(.50,.66,s2*.55+s1*.5))*min(1.,uRing.z);}
#endif
#if ART==1
 {vec2 q=p-vec2(.66,-12.36);float r=length(q*vec2(1.,mix(1.,.55,step(0.,q.y))));n+=q/max(r,.05)*(sin(r*19.-uZeit*8.)*.20+sin(r*31.-uZeit*11.+q.x*5.)*.10)*exp(-r*.85)*smoothstep(.12,.45,r)*uFall;float s1=texture(uWelle,p*1.35+vec2(.10,-.16)*uZeit).b,s2=texture(uWelle,p.yx*3.1-uZeit*.23).b;schaum=(smoothstep(.85,.25,r+(s1-.5)*.9)+.85*smoothstep(1.95,.45,r+(s1-.5)*1.3)*smoothstep(.50,.66,s2*.55+s1*.5))*uFall;schaum=min(schaum,1.);}
#endif
 vec3 N=normalize(vec3(-n.x,1.,-n.y));if(dot(N,V)<.02)N=normalize(N+V*.1);
 float F=.02+.98*pow(1.-max(dot(N,V),0.),5.);
 // Spiegelung: Raum und Himmel aus dem Spiegelbild, je weiter weg desto weicher
 vec2 st=gl_FragCoord.xy/uAufl;vec2 ns=ng*1.05+n*.10;vec4 vn=viewMatrix*vec4(-ns.x,0.,-ns.y,0.);vec2 ver=vec2(vn.x,-abs(vn.z)*.9+N.x*.0)*.30/(1.+weit*.07);
 vec3 r=reflect(-V,N);r.y=abs(r.y);vec3 sp=uSpiegelAn>.5?textureLod(uSpiegel,clamp(st+ver,.002,.998),uMip+2.1+min(1.4,weit*.12)).rgb:himmel(r,.1);
 
#if ART==0
 sp=mix(vec3(dot(sp,vec3(.3,.5,.2)))*vec3(.92,1.,1.06),sp,.55);
#else
 sp=mix(vec3(dot(sp,vec3(.3,.5,.2)))*vec3(.90,1.,1.08),sp,.45);
#endif
 vec3 R=refract(-V,normalize(vec3(-ng.x*.55,1.,-ng.y*.55)),.7502);float t;vec3 bn;vec3 o=vec3(vW.x,vW.y,vW.z);treffer(o,R,t,bn);t=clamp(t,0.,12.);vec3 H=o+R*t;float tief=WY_-H.y;
 vec3 sw=-refract(-uSonne,vec3(0.,1.,0.),.7502);vec3 e=H+sw*(tief/max(sw.y,.2));vec3 Rg=refract(-V,normalize(vec3(-ng.x*.30,1.,-ng.y*.30)),.7502);float tg;vec3 bg;treffer(o,Rg,tg,bg);vec3 Hg=o+Rg*clamp(tg,0.,12.);e=mix(e,Hg+sw*((WY_-Hg.y)/max(sw.y,.2)),.8);vec2 sa=vec2(.24,.09)*min(1.,tief+.25);float sh=(sonnenschatten(vec3(e.x+sa.x,WY_,e.z+sa.y),vec3(0.,1.,0.))+sonnenschatten(vec3(e.x-sa.y,WY_,e.z+sa.x),vec3(0.,1.,0.))+sonnenschatten(vec3(e.x-sa.x*.7,WY_,e.z-sa.x*.8),vec3(0.,1.,0.)))/3.;
 vec2 uv=abs(bn.y)>.5?H.xz:(abs(bn.x)>.5?H.zy:H.xy);vec2 pl=vec2(.6,1.2);vec2 fu=abs(fract(uv/pl)-.5)*pl;float fg=smoothstep(.006,.002,min(pl.x*.5-fu.x,pl.y*.5-fu.y))*exp(-weit*.12);
 vec3 a=texture(uTex,vec3(uv*.6+floor(uv.x/pl.x)*.37,0.)).rgb;a=a*a*vec3(.37,.42,.51);a*=1.-fg*.35;
#if ART==0
 a*=vec3(.105,.155,.205);
#endif
 float ks=kaustik(e.xz+n*.04*tief,uZeit*.8);float kk=mix(1.,ks,smoothstep(.02,.35,tief)*exp(-weit*.02));
#if ART==3
 {float w=smoothstep(10.,32.,weit);float gr=kaustik(e.xz*.27+n*.05,uZeit*.55);kk=mix(kk,.55+.62*gr,w*.8*smoothstep(.02,.35,tief));}
#endif
 float nl=abs(bn.y)>.5?max(sw.y,0.):max(dot(bn,sw),0.);float ein=1.-(.02+.98*pow(1.-max(uSonne.y,0.),5.));
 vec3 licht=uSonneF*sh*nl*ein*kk*exp(-SIG*tief/max(sw.y,.3))*smoothstep(0.,.08,uSonne.y)+uHimF*uHell*(abs(bn.y)>.5?.80:.5)*exp(-SIG*tief*1.25)+uLampe*vec3(.9,.75,.5)*uHell*.25;
 float shO=sonnenschatten(vec3(vW.x,WY_,vW.z),vec3(0.,1.,0.));
 vec3 truh=(uHimF*uHell*.55+uSonneF*(.25+.75*shO)*max(uSonne.y,0.)*.42)*uStreu;
 vec3 T=exp(-SIG*t);vec3 L=a*licht*T+truh*(1.-exp(-t*.55));
 // Sonnenfunkeln
 vec3 hv=normalize(uSonne+V);float nh=max(dot(N,hv),0.);float gl=pow(nh,700.)*8.*f1+pow(nh,140.)*.5;
 L=L*(1.-F)+sp*F+uSonneF*shO*gl*.55*smoothstep(0.,.05,uSonne.y);
 L=mix(L,(uHimF*uHell*.8+uSonneF*shO*max(uSonne.y,0.)*.8)*.98,schaum*.92);
 aus=ausgabe(L,1.);}`.replaceAll('WY_', '(' + hoehe.toFixed(3) + ')').replace('uniform float uMip', (art === 2 ? 'uniform vec2 uWand;' : '') + 'uniform float uMip') })); m.frustumCulled = false; return m;
}
/* Fallendes Wasser am Beckenende: dünner Schleier, der zu Strähnen aufreißt */
/* o: dreh (Grad um y, Mitte des Falls), bogen (Meter nach vorn), eng (Zusammenziehen 0–1), dichte 0–1 */
export function wasserfall(gemein, eigen, x0, x1, yo, yu, z, o = {}) {
  const g = new THREE.PlaneGeometry(1, 1, 16, o.pfad ? 72 : 26), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const u = a.getX(i) + .5, v = .5 - a.getY(i), t = Math.sqrt(v); a.setXYZ(i, x0 + (x1 - x0) * (.5 + (u - .5) * (1 - (o.eng ?? .22) * v)), yo + (yu - yo) * v, z + (o.bogen ?? .16) * t + .02 * Math.sin(u * 9) * v); } if (o.pfad) { // folgt dem Fels: [y, z, Mitte x, Breite] von oben nach unten
    const Q = o.pfad; for (let i = 0; i < a.count; i++) { const zeile = Math.floor(i / 17), s = zeile / 72 * (Q.length - 1), k = Math.min(Q.length - 2, Math.floor(s)), f = s - k, w = j => Q[k][j] + (Q[k + 1][j] - Q[k][j]) * f, u = (i % 17) / 16 - .5; a.setXYZ(i, w(2) + u * w(3), w(0), w(1) + .16 * Math.sin(u * 7 + zeile * .21) - .5 * u * u); } }
  const gross = Math.max(1, Math.abs(yo - yu) / 3.2), breit = Math.max(1, (x1 - x0) / .64); if (o.dreh) { const w = o.dreh * Math.PI / 180, mx = (x0 + x1) / 2, c = Math.cos(w), s = Math.sin(w); for (let i = 0; i < a.count; i++) { const x = a.getX(i) - mx, y = a.getZ(i) - z; a.setXYZ(i, mx + x * c + y * s, a.getY(i), z - x * s + y * c); } }
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: { ...gemein, ...eigen }, vertexShader: TIEFE + 'out vec2 vU;out vec3 vW;void main(){vU=uv;vW=position;gl_Position=nah(projectionMatrix*viewMatrix*vec4(position,1.));}',
    defines: { GROSS: gross.toFixed(3), BREIT: breit.toFixed(3), DICHT: (o.dichte ?? 1).toFixed(3) }, fragmentShader: `precision highp float;in vec2 vU;in vec3 vW;out vec4 aus;uniform sampler2D uWelle;uniform vec3 uHimF;
${GLSL}
#define WEITE 1
${SCHATTEN}
void main(){float v=1.-vU.y;float f=uZeit*.62/sqrt(GROSS);float s=sqrt(v+.02)*sqrt(GROSS);vec2 vR=vU,q=vec2((vU.x-.5)*BREIT+.5,vU.y);float a=texture(uWelle,vec2(q.x*.55,s*.30-f)).b,b=texture(uWelle,vec2(q.x*1.5+.4,s*.42-f*1.25)).b;float d=a*.55+b*.45;
 float rand=smoothstep(0.,.14,vR.x+(a-.5)*.35*v)*smoothstep(1.,.86,vR.x-(b-.5)*.35*v);float c=texture(uWelle,vec2(q.x*3.4+.1,s*.55-f*1.5)).b;d=d*.72+c*.28;float dicht=mix(.80,smoothstep(.24,.52,d),smoothstep(.0,.6,v))*rand;
 float sh=sonnenschatten(vW,vec3(0.,0.,1.));vec3 L=(uHimF*.95+uSonneF*sh*.80)*(.46+.90*smoothstep(.34,.66,d))+uSonneF*sh*pow(d,8.)*1.6;float al=dicht*(.80+.18*v)*DICHT;vec4 o=ausgabe(L,1.);aus=vec4(o.rgb*al,al);}` })); m.frustumCulled = false; return m;
}

/* Gischt am Fuß: drei gekreuzte, weiche Wolken aus demselben Rauschen, steigen und zerfallen */
export function gischt(gemein, x, z, b, h, y0 = WY) {
  const p = [], u = [], ix = []; [[1, 0, .10], [.82, .57, 0], [.82, -.57, 0]].forEach(([c, s, dz], k) => { for (const [i, j] of [[-1, 0], [1, 0], [1, 1], [-1, 1]]) { p.push(x + i * c * b / 2, y0 + j * h, z + dz + i * s * b / 2); u.push(i, j, k); } ix.push(k * 4, k * 4 + 1, k * 4 + 2, k * 4, k * 4 + 2, k * 4 + 3); });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('u', new THREE.Float32BufferAttribute(u, 3)); g.setIndex(ix);
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: gemein, vertexShader: TIEFE + 'in vec3 u;out vec3 vU,vW;void main(){vU=u;vW=position;gl_Position=nah(projectionMatrix*viewMatrix*vec4(position,1.));}',
    fragmentShader: `precision highp float;in vec3 vU,vW;out vec4 aus;uniform sampler2D uWelle;uniform vec3 uHimF;
${GLSL}
#define WEITE 1
${SCHATTEN}
void main(){float a=texture(uWelle,vec2(vU.x*.30+vU.z*.37,vU.y*.42-uZeit*.34)).b,b=texture(uWelle,vec2(vU.x*.75-vU.z*.21,vU.y*.8-uZeit*.62)).b,r=length(vec2(vU.x,vU.y*.92));
 float al=smoothstep(1.,.15,r+(a-.5)*1.1)*smoothstep(.30,.66,a*.55+b*.45)*(1.-vU.y*.55)*.62;float sh=sonnenschatten(vW,vec3(0.,0.,1.));vec4 o=ausgabe(uHimF*.95+uSonneF*sh*.85,1.);aus=vec4(o.rgb*al,al);}` })); m.frustumCulled = false; return m;
}
