// Bildnachbearbeitung: Kontaktschatten (AO), Glühen, Miniatur-Unschärfe nach Tiefe, Tonwerte.
import { Color, DepthTexture, HalfFloatType, LinearFilter, Matrix4, ShaderMaterial, UnsignedIntType, Vector2, Vector4, WebGLRenderTarget, RGBAFormat, NearestFilter } from 'three';
import { FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
const V = 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }';
// Ort aus der Tiefe, auf die Bildpunktmitte gerastet (sonst Streifen bei halber Auflösung), geschlossen gerechnet: über die Umkehrmatrix reicht die Genauigkeit in der Ferne nicht (Streifen)
const TIEFE = 'uniform sampler2D tT; uniform vec4 uP; uniform vec2 uNF,uGr; vec3 ort(vec2 u){ u=(floor(u*uGr+.01)+.5)/uGr; float d=texture2D(tT,u).r; float z=uNF.x*uNF.y/(uNF.y-d*(uNF.y-uNF.x)); vec2 n=u*2.-1.; return vec3((n.x+uP.z)*z/uP.x,(n.y+uP.w)*z/uP.y,-z); }';

const KREIS = 'uniform float uFokus,uTief; float kreis(vec2 u){ float d=texture2D(tT,u).r; float z=d>.9999?400.:-ort(u).z; float k=clamp((abs(z-uFokus)-uTief)/(uTief*2.1),0.,1.); vec2 e=abs(u-.5)*2.; float r=smoothstep(.62,1.12,length(e*vec2(.86,.92))); return clamp(k*.85+r*.6,0.,1.); }';

const NEUTRAL = 'vec3 neutral(vec3 c){ float s=.8-.04, d=.15; float x=min(c.r,min(c.g,c.b)); float o=x<.08?x-6.25*x*x:.04; c-=o; float p=max(c.r,max(c.g,c.b)); if(p<s) return c; float q=1.-s; float n=1.-q*q/(p+q-s); c*=n/p; float g=1.-1./(d*(p-n)+1.); return mix(c,vec3(n),g); }';

export class Nachbild {
  constructor(gl, klein, fein, leicht = false) {
    this.gl = gl; this.klein = klein; this.leicht = leicht; const o = { type: HalfFloatType, format: RGBAFormat, minFilter: LinearFilter, magFilter: LinearFilter };
    this.bild = new WebGLRenderTarget(4, 4, { ...o, samples: klein && !leicht ? 2 : 4 }); if (!leicht) { this.bild.depthTexture = new DepthTexture(4, 4, UnsignedIntType); this.bild.depthTexture.minFilter = this.bild.depthTexture.magFilter = NearestFilter; }
    this.ao1 = new WebGLRenderTarget(4, 4, { ...o, depthBuffer: false }); this.ao2 = this.ao1.clone(); this.misch = new WebGLRenderTarget(4, 4, { ...o, depthBuffer: false });
    this.gluehen = new UnrealBloomPass(new Vector2(4, 4), 0.5, 0.55, 1.0); this.gluehen.renderToScreen = false;
    const T = { value: this.bild.depthTexture }, P = { value: new Vector4() }, NF = { value: new Vector2() }, GR = { value: new Vector2(4, 4) }, KR = { uFokus: { value: 100 }, uTief: { value: 30 }, uMax: { value: 6 } };
    this.mAO = new ShaderMaterial({ vertexShader: V, depthTest: false, depthWrite: false, uniforms: { tT: T, uP: P, uNF: NF, uGr: GR, uPx: { value: new Vector2() }, uProj: { value: 1 }, uSeite: { value: 1 }, uKam: { value: new Matrix4() }, uDunst: { value: new Vector2(90, 150) } }, fragmentShader: `varying vec2 vUv; uniform vec2 uPx,uDunst; uniform mat4 uKam; uniform float uProj,uSeite; ${TIEFE}
      void main(){ float d=texture2D(tT,vUv).r; if(d>.9999){ gl_FragColor=vec4(1.); return; } vec3 p=ort(vUv);
        vec3 r=ort(vUv+vec2(uPx.x,0.))-p, l=p-ort(vUv-vec2(uPx.x,0.)), o=ort(vUv+vec2(0.,uPx.y))-p, u=p-ort(vUv-vec2(0.,uPx.y));
        vec3 dx=abs(r.z)<abs(l.z)?r:l, dy=abs(o.z)<abs(u.z)?o:u; vec3 n=normalize(cross(dx,dy));
        float w=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832; float s=0., s2=0.; const int N=${klein ? 9 : 16};
        for(int i=0;i<N;i++){ float f=(float(i)+.5)/float(N), a=w+f*6.2832*5.; float gross=mod(float(i),2.); float R=mix(.9,3.4,gross); vec2 q=vec2(cos(a),sin(a)*uSeite)*f*R*uProj/-p.z; vec3 v=ort(vUv+q)-p; float vv=dot(v,v); float k=max(0.,dot(v,n)-.02-abs(p.z)*.00035)/(vv+.02)*max(0.,1.-vv/(R*R*1.6)); s+=k*mix(.55,1.35,gross); }
        vec2 wo=((uKam*vec4(p,1.)).xz-vec2(14.,4.))*vec2(1.,.94); gl_FragColor=vec4(mix(clamp(1.-s*1.7/float(N),0.,1.),1.,smoothstep(uDunst.x,uDunst.y,length(wo)))); }` });
    this.mAOw = new ShaderMaterial({ vertexShader: V, depthTest: false, depthWrite: false, uniforms: { tA: { value: null }, tT: T, uP: P, uNF: NF, uGr: GR, uD: { value: new Vector2() }, ...KR }, fragmentShader: `varying vec2 vUv; uniform sampler2D tA; uniform vec2 uD; ${TIEFE} ${KREIS}
      void main(){ float z=ort(vUv).z, s=0., g=0.; for(int i=-4;i<=4;i++){ vec2 u=vUv+uD*float(i); float w=exp(-float(i*i)*.09)*max(0.,1.-abs(ort(u).z-z)*.9); s+=texture2D(tA,u).r*w; g+=w; } gl_FragColor=vec4(g>0.?s/g:texture2D(tA,vUv).r,kreis(vUv),0.,1.); }` });
    this.mMisch = new ShaderMaterial({ vertexShader: V, depthTest: false, depthWrite: false, uniforms: { tB: { value: this.bild.texture }, tA: { value: this.ao1.texture }, uAO: { value: 1 }, uTon: { value: new Color('#59506a') } }, fragmentShader: 'varying vec2 vUv; uniform sampler2D tB,tA; uniform float uAO; uniform vec3 uTon; void main(){ vec3 c=texture2D(tB,vUv).rgb; float a=mix(1.,texture2D(tA,vUv).r,uAO); gl_FragColor=vec4(min(c,vec3(40.))*mix(uTon*a,vec3(1.),a),1.); }' });
    this.mEnde = new ShaderMaterial({ vertexShader: V, depthTest: false, depthWrite: false, uniforms: { tB: { value: this.misch.texture }, tA: { value: this.ao1.texture }, uMax: KR.uMax, uPx: { value: new Vector2() }, uBel: { value: 1 }, uNacht: { value: 0 }, uZeit: { value: 0 } }, fragmentShader: `varying vec2 vUv; uniform sampler2D tB,tA; uniform vec2 uPx; uniform float uMax,uBel,uNacht,uZeit; ${NEUTRAL}
      void main(){ float r=texture2D(tA,vUv).g*uMax; vec3 c=texture2D(tB,vUv).rgb; float g=1.; if(r>.4){ const int N=${klein ? 18 : fein ? 44 : 24}; for(int i=1;i<N;i++){ float f=sqrt(float(i)/float(N)), a=float(i)*2.39996; vec2 u=vUv+vec2(cos(a),sin(a))*f*r*uPx; float ru=texture2D(tA,u).g*uMax; float w=smoothstep(f*r-1.5,f*r,ru+.5); w=max(w,.03); c+=min(texture2D(tB,u).rgb,vec3(6.))*w; g+=w; } } c/=g;
        c*=uBel; vec2 e=vUv-.5; c*=1.-dot(e,e)*mix(.10,.85,uNacht); c=neutral(c); float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,mix(1.06,1.08,uNacht)); c=mix(c,c*c*(3.-2.*c),mix(.12,.10,uNacht));
        float k=fract(sin(dot(gl_FragCoord.xy+uZeit,vec2(12.9898,78.233)))*43758.5453)-.5; gl_FragColor=linearToOutputTexel(vec4(clamp(c,0.,1.),1.)); gl_FragColor.rgb+=k/255.*2.2; }` });
    // Leichte Stufe fürs Handy: nur Tonwerte und nachts etwas Glühen, keine Tiefe, kein Kontaktschatten, keine Unschärfe
    this.mKopie = new ShaderMaterial({ vertexShader: V, depthTest: false, depthWrite: false, uniforms: { tB: { value: this.bild.texture } }, fragmentShader: 'varying vec2 vUv; uniform sampler2D tB; void main(){ gl_FragColor=vec4(min(texture2D(tB,vUv).rgb,vec3(40.)),1.); }' });
    this.mLeicht = new ShaderMaterial({ vertexShader: V, depthTest: false, depthWrite: false, uniforms: { tB: { value: null }, uBel: { value: 1 }, uNacht: { value: 0 } }, fragmentShader: `varying vec2 vUv; uniform sampler2D tB; uniform float uBel,uNacht; ${NEUTRAL}
      void main(){ vec3 c=texture2D(tB,vUv).rgb*uBel; vec2 e=vUv-.5; c*=1.-dot(e,e)*mix(.10,.85,uNacht); c=neutral(c); float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,1.07); c=mix(c,c*c*(3.-2.*c),.12); gl_FragColor=linearToOutputTexel(vec4(clamp(c,0.,1.),1.)); }` });
    this.q = new FullScreenQuad(this.mAO); this.P = P; this.NF = NF; this.GR = GR; this.gr = [4, 4];
  }
  groesse(b, h) {
    if (this.leicht) { this.gr = [b, h]; this.bild.setSize(b, h); this.misch.setSize(b, h); this.gluehen.setSize(b / 3, h / 3); return; }
    this.gr = [b, h]; this.GR.value.set(b, h); this.bild.setSize(b, h); this.misch.setSize(b, h); const f = 0.5; this.ao1.setSize(Math.ceil(b * f), Math.ceil(h * f)); this.ao2.setSize(Math.ceil(b * f), Math.ceil(h * f)); this.gluehen.setSize(b / 2, h / 2);
    this.mAO.uniforms.uPx.value.set(1 / b, 1 / h); this.mEnde.uniforms.uPx.value.set(1 / b, 1 / h);
  }
  zeichnen(szene, kamera, L, zeit) {
    const gl = this.gl, q = this.q, [b, h] = this.gr, lauf = (m, ziel) => { q.material = m; gl.setRenderTarget(ziel); q.render(gl); };
    gl.setRenderTarget(this.bild); gl.clear(); gl.render(szene, kamera);
    if (this.leicht) {
      const u = this.mLeicht.uniforms, glueht = L.bloom > 0.2; u.uBel.value = L.belichtung; u.uNacht.value = L.nacht; u.tB.value = (glueht ? this.misch : this.bild).texture;
      if (glueht) { lauf(this.mKopie, this.misch); this.gluehen.strength = L.bloom; this.gluehen.threshold = L.schwelle; this.gluehen.render(gl, null, this.misch, 0, false); } lauf(this.mLeicht, null); return;
    }
    const p = kamera.projectionMatrix.elements; this.P.value.set(p[0], p[5], p[8], p[9]); this.NF.value.set(kamera.near, kamera.far); this.mAO.uniforms.uProj.value = p[0] * 0.5; this.mAO.uniforms.uSeite.value = p[5] / p[0]; this.mAO.uniforms.uKam.value.copy(kamera.matrixWorld); this.mAO.uniforms.uDunst.value.set(szene.fog.near, szene.fog.far); lauf(this.mAO, this.ao1);
    const u = this.mAOw.uniforms; u.uFokus.value = L.fokus; u.uTief.value = L.tief; u.tA.value = this.ao1.texture; u.uD.value.set(2 / b, 0); lauf(this.mAOw, this.ao2); u.tA.value = this.ao2.texture; u.uD.value.set(0, 2 / h); lauf(this.mAOw, this.ao1);
    this.mMisch.uniforms.uAO.value = L.ao; lauf(this.mMisch, this.misch);
    if (L.bloom > 0.01) { this.gluehen.strength = L.bloom; this.gluehen.threshold = L.schwelle; this.gluehen.render(gl, null, this.misch, 0, false); }
    const e = this.mEnde.uniforms;  e.uMax.value = L.unschaerfe * h / 1080; e.uBel.value = L.belichtung; e.uNacht.value = L.nacht; e.uZeit.value = zeit % 7; lauf(this.mEnde, null);
  }
}
