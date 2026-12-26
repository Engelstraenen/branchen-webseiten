// Nachbearbeitung der Bühne „Milch“: Tiefenunschärfe, Kantenglättung, Tonwerte und der Dampf.
import { WebGLRenderTarget, HalfFloatType, DepthTexture, UnsignedIntType, NearestFilter, LinearFilter, Vector2, Vector3 } from 'three';
import { Vollbild } from './gemeinsam.js';

export function nachbearbeitung(renderer, tR, handy) {
  const uF = { value: new Vector2(4, 4) }, uNah = { value: 4 }, uFern = { value: 90 }, uFok = { value: 17 }, uBlende = { value: .1 };
  const ziel = (extra) => new WebGLRenderTarget(4, 4, { type: HalfFloatType, minFilter: LinearFilter, magFilter: LinearFilter, ...extra });
  const zA = ziel({ samples: 4, depthTexture: new DepthTexture(4, 4, UnsignedIntType) });
  zA.depthTexture.minFilter = zA.depthTexture.magFilter = NearestFilter;
  const zB = ziel({ depthBuffer: false }), zC = ziel({ depthBuffer: false });

  const D = {
    uZeit: { value: 0 }, uDecke: { value: 0 }, uFahne: { value: 0 }, uHauch: { value: 0 }, uFrei: { value: 0 },
    uQuelle: { value: new Vector3(.3, .5, 14) }, uMass: { value: .5 }, uRose: { value: new Vector3(241 / 255, 227 / 255, 223 / 255) }, uFluss: { value: 0 }, uFein: { value: 1 }
  };

  const unschaerfe = new Vollbild(/* glsl */`
    varying vec2 vUv; uniform sampler2D tA,tT; uniform vec2 uF; uniform float uNah,uFern,uFok,uBl,uTot,uNebel;
    float tiefe(vec2 u){ float z=textureLod(tT,u,0.).r; return uNah*uFern/(uFern-z*(uFern-uNah)); }
    float kreis(float d){ return min(max(abs(d-uFok)-uTot,0.)/d*uBl+uNebel*.012,uBl*.30); }
    void main(){
      float d=tiefe(vUv), c=kreis(d); vec4 s=vec4(min(textureLod(tA,vUv,0.).rgb,vec3(6.)),1.);
      float w=6.2831*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
      float gr=uBl*.30; vec2 px=vec2(uF.y/uF.x,1.);
      for(int i=0;i<PROBEN;i++){
        float r=sqrt((float(i)+.5)/float(PROBEN)); float a=w+float(i)*2.39996;
        vec2 u=vUv+vec2(cos(a),sin(a))*px*r*gr;
        float ds=tiefe(u), cs=kreis(ds); if(ds>d) cs=min(cs,c*1.5);
        float g=smoothstep(r*gr-1.5/uF.y,r*gr+1.5/uF.y,cs);
        s+=vec4(min(textureLod(tA,u,0.).rgb,vec3(1.7)),1.)*g;
      }
      gl_FragColor=vec4(s.rgb/s.a,max(c,(s.a-1.)/float(PROBEN)*gr)*uF.y/64.);
    }`, { tA: { value: zA.texture }, tT: { value: zA.depthTexture }, uF, uNah, uFern, uFok, uBl: uBlende, uTot: { value: .8 }, uNebel: D.uDecke }, { defines: { PROBEN: handy ? 18 : 24 } });
  const glatt = new Vollbild(`varying vec2 vUv; uniform sampler2D t; uniform vec2 uF; void main(){
    vec4 m=textureLod(t,vUv,0.); vec3 s=m.rgb; float g=1.; float cp=m.a*64.; float ma=smoothstep(0.,2.5,cp);
    if(ma>.01) for(int i=0;i<14;i++){ float r=sqrt((float(i)+.5)/14.),a=float(i)*2.39996; vec4 q=textureLod(t,vUv+vec2(cos(a),sin(a))*r*clamp(cp*.42,1.2,11.)/uF,0.); float w=ma*smoothstep(0.,2.5,q.a*64.); s+=q.rgb*w; g+=w; }
    gl_FragColor=vec4(s/g,1.); }`, { t: { value: zB.texture }, uF });

  const schluss = new Vollbild(/* glsl */`
    varying vec2 vUv; uniform sampler2D tC,tT,tRausch; uniform vec2 uF; uniform vec3 uQuelle,uRose; uniform float uZeit,uDecke,uFahne,uHauch,uFrei,uMass,uFluss,uFein,uNah,uFern;
    vec3 film(vec3 x){ x=clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); return mix(vec3(dot(x,vec3(.2126,.7152,.0722))),x,.93); }
    vec3 ton(vec3 c){ c=film(c); return mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c)); }
    vec3 hole(vec2 u){ return ton(textureLod(tC,u,0.).rgb); }
    float hl(vec3 c){ return dot(c,vec3(.299,.587,.114)); }
    float tiefe(vec2 u){ float z=textureLod(tT,u,0.).r; return uNah*uFern/(uFern-z*(uFern-uNah)); }
    // Dampfstruktur: mehrfach verbogenes Rauschen, das mit dem Auftrieb zieht. x = weiche Masse, y = feine Fäden
    vec2 dunst(vec2 q,float z){
      vec2 w0=texture2D(tRausch,q*.11+vec2(-z*.006,-z*.012)).rg-.5;
      vec2 w1=texture2D(tRausch,q*.24+w0*.42+vec2(-z*.012,-z*.024)).gr-.5;
      vec2 w2=texture2D(tRausch,q*.52+w1*.40+vec2(.3-z*.016,-z*.046)).rg-.5;
      vec2 v=q+w0*.50+w1*.36+w2*.10;
      float a=texture2D(tRausch,v*.25+vec2(.4-z*.010,-z*.028)).r;
      float b=texture2D(tRausch,v*vec2(.75,.62)+w2*.12+vec2(.1-z*.02,-z*.06)).g;
      float c=texture2D(tRausch,v*vec2(1.9,1.5)+w2*.35+vec2(.7-z*.03,-z*.10)).r;
      float f=smoothstep(0.,1.,1.-abs(2.*b-1.)*1.5); // Falten
      return vec2(a*.68+b*.25+c*.07,f*.6+c*.4);
    }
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
      float k=fract(52.9829189*fract(dot(gl_FragCoord.xy+fract(uZeit*7.3)*vec2(47.,17.),vec2(.06711056,.00583715))))-.5;
      vec2 s=vec2(vUv.x*uF.x/uF.y,vUv.y);
      if(uFahne+uDecke+uHauch>.001){
        vec2 q=(s-uQuelle.xy)/uMass;                 // 1 = Durchmesser der Öffnung
        vec2 sk=q*uFein; vec2 zug=vec2(-.55,-.85)*uFluss;
        vec2 n=dunst(sk+zug,uZeit);
        vec2 n2=dunst(sk*1.0+zug+vec2(.10,.13),uZeit);       // Dichte Richtung Licht: macht Falten plastisch
        float hell=smoothstep(-.05,1.05,.5+(n.x-n2.x)*1.9+(n.y-n2.y)*.16);
        float dt=tiefe(vUv), vor=smoothstep(uQuelle.z-1.6,uQuelle.z+.4,dt);
        vec3 da=f;
        if(uFahne>.001){
          // Fahne: steigt aus der Öffnung und zieht nach rechts weg
          float links=-.22+.16*max(q.y,0.)-.10*sin(q.y*3.1+n.x*5.);
          float inn=q.x-links;
          float huelle=smoothstep(-.10,.50,inn+(n.x-.5)*1.25+(n.y-.5)*.18);
          float unten=smoothstep(-.42,.10,q.y+.10*(n.x-.5)); float drin=1.-smoothstep(.30,.62,length(q*vec2(1.,2.3)));
          float raus=smoothstep(.30,.75,q.x);           // rechts neben dem Kännchen hängt Dampf in der Luft
          float dicht=huelle*max(unten,raus)*(.80+.35*smoothstep(.30,.70,n.x*.8+n.y*.2));
          dicht*=mix(1.,mix(.72,.18,uFrei),drin);
          float al=clamp(dicht*uFahne,0.,1.)*vor;
          float kante=smoothstep(.0,.5,al);
          vec3 fa=mix(vec3(.60,.575,.565),vec3(.86,.838,.832),clamp(hell*.62+.38*smoothstep(-.3,1.1,q.x)-.10*(1.-kante),0.,1.));
          al*=mix(.93,.80,drin);
          f=mix(f,fa,al);
        }
        if(uHauch>.001){ // zarter Dampf über der heißen Oberfläche
          float ha=exp(-pow((q.x+(n.x-.5)*.55)/.42,2.))*smoothstep(-.35,.15,q.y)*exp(-max(q.y,0.)*1.7);
          f=mix(f,vec3(.93,.90,.885),uHauch*ha*smoothstep(.36,.78,n.y*.6+n.x*.4)*vor);
        }
        if(uDecke>.001){ // Übergang: Dampf schließt oder öffnet das ganze Bild
          float bed=mix(n.x,n.y,.10), h=uDecke*1.75-.42;
          float ra=length(q*vec2(.55,.75));
          float al=smoothstep(-.30,.52,h-.30*ra*(1.-uDecke)+(bed-.5)*1.15);
          al=mix(al,1.,smoothstep(.72,.97,uDecke))*smoothstep(0.,.06,uDecke);
          vec3 fa=uRose*mix(mix(.86,1.035,hell),1.,smoothstep(.80,1.,uDecke));
          f=mix(f,min(fa,vec3(1.)),al);
        }
      }
      f+=k*.020*(1.-smoothstep(.75,.98,uDecke));
      if(uDecke>.9995) f=uRose;
      gl_FragColor=vec4(f,1.);
    }`, { tC: { value: zC.texture }, tT: { value: zA.depthTexture }, tRausch: tR, uF, uNah, uFern, ...D });

  return {
    zA, D, uF, uFok, uBlende, uNah, uFern,
    groesse(b, h) { [zA, zB, zC].forEach((z) => z.setSize(b, h)); uF.value.set(b, h); },
    zeichne() {
      if (D.uDecke.value < .9995) { unschaerfe.zeichne(renderer, zB); glatt.zeichne(renderer, zC); }
      schluss.zeichne(renderer, null);
    },
    weg() { [zA, zB, zC].forEach((z) => z.dispose()); [unschaerfe, glatt, schluss].forEach((v) => v.weg()); }
  };
}
