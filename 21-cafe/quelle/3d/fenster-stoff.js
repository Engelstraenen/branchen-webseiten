// Oberflächen und Straßenspiegelung für die Bühne „Fenster am Abend“, einmal auf der Grafikkarte gebacken.
import { WebGLArrayRenderTarget, WebGLRenderTarget, RepeatWrapping, ClampToEdgeWrapping, LinearMipmapLinearFilter, LinearFilter, OrthographicCamera } from 'three';
import { Vollbild } from './gemeinsam.js';

const RAUSCH = /* glsl */`
  vec2 h2(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yzx+33.33); return fract((q.xx+q.yz)*q.zy); }
  float vn(vec2 p,vec2 per,float s){ vec2 i=floor(p),f=fract(p); f=f*f*f*(f*(f*6.-15.)+10.);
    return mix(mix(h2(mod(i,per)+s).x,h2(mod(i+vec2(1,0),per)+s).x,f.x),mix(h2(mod(i+vec2(0,1),per)+s).x,h2(mod(i+vec2(1,1),per)+s).x,f.x),f.y); }
  float fb(vec2 u,vec2 per,float s){ float a=.5,r=0.; for(int i=0;i<6;i++){ r+=a*vn(u*per,per,s+float(i)*17.); per*=2.; a*=.5; } return r; }
`;

// Schichten: 0 glatt, 1 Holz, 2 Ziegel, 3 Putz, 4 Gehwegplatten, 5 Stein, 6 Dielen, 7 Fliesen
// R = Helligkeit (.5 = Grundfarbe), G = Rauheit (.5 = Grundwert), BA = Normale
export function stoffe(renderer, n) {
  const ziel = new WebGLArrayRenderTarget(n, n, 8, { wrapS: RepeatWrapping, wrapT: RepeatWrapping, minFilter: LinearMipmapLinearFilter, magFilter: LinearFilter, generateMipmaps: true, depthBuffer: false });
  ziel.texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const uS = { value: 0 }, v = new Vollbild(/* glsl */`
    varying vec2 vUv; uniform int uS; uniform float uN; ${RAUSCH}
    // liefert Helligkeit, Rauheit, Höhe
    vec3 maser(vec2 u,vec2 per,float s){ // u.x längs der Faser
      float w=fb(u,vec2(2.,3.)*per,s)-.5, q=u.y+w*.055/per.y+.007/per.y*sin(6.2832*(u.x*per.x*2.+w*2.));
      float ring=vn(vec2(u.x*per.x*2.,fract(q)*20.*per.y),vec2(per.x*2.,20.*per.y),s+3.)*.55+vn(vec2(u.x*per.x*3.,fract(q)*56.*per.y),vec2(per.x*3.,56.*per.y),s+5.)*.45;
      float fein=vn(vec2(u.x*6.*per.x,fract(q)*120.*per.y),vec2(6.*per.x,120.*per.y),s+9.);
      float pore=smoothstep(.78,.98,vn(vec2(u.x*26.*per.x,fract(q)*300.*per.y),vec2(26.*per.x,300.*per.y),s+21.));
      float t=.50+(ring-.5)*.42+(fein-.5)*.20-pore*.13+w*.18;
      return vec3(t,.50+(fein-.5)*.25+pore*.3,(fein*.35+ring*.2-pore*.8)*.35);
    }
    vec3 stoff(vec2 u){
      u=fract(u);
      if(uS==0){ float a=fb(u,vec2(5.),1.),b=fb(u,vec2(30.),7.); float st=fb(u,vec2(3.,70.),12.); return vec3(.5+(a-.5)*.14+(st-.5)*.12,.5+(a-.5)*.5+(st-.5)*.45,b*.05+st*.10); }
      if(uS==1) return maser(u,vec2(1.),3.);
      if(uS==2){ // Läuferverband 4 x 8
        float r=floor(u.y*8.); vec2 p=vec2(u.x*4.+.5*mod(r,2.),u.y*8.); vec2 id=mod(floor(p),vec2(4.,8.)),f=fract(p); vec2 h=h2(id+5.),h1=h2(id+31.);
        vec2 mm=vec2(f.x*.25,f.y*.083); mm+=(vec2(fb(u,vec2(18.,24.),2.),fb(u,vec2(18.,24.),52.))-.5)*.010;
        vec2 e=min(mm-vec2(.004),vec2(.246,.079)-mm); float d=min(e.x,e.y); if(e.x<.004&&e.y<.004) d-=.0015;
        float st=smoothstep(-.001,.0045,d), k=fb(u,vec2(40.),8.), g=fb(u,vec2(9.),4.);
        float ton=.50+(h.x-.5)*.34+(k-.5)*.34+(g-.5)*.22; ton=mix(ton,ton*.6,step(.88,h1.x));
        float fuge=.60+(k-.5)*.3; return vec3(mix(fuge,ton,st),mix(.62,.48+(k-.5)*.3,st),st*(1.0+(h.y-.5)*.45)+k*.40+g*.2);
      }
      if(uS==3){ float a=fb(u,vec2(3.,4.),11.),b=fb(u,vec2(14.),5.),c=fb(u,vec2(60.),9.); float s=abs(fb(u+vec2(a*.1,0.),vec2(5.,9.),19.)-.5); return vec3(.5+(a-.5)*.10+(b-.5)*.10+(c-.5)*.10,.5+(b-.5)*.3,a*.7+b*.55+c*.16+smoothstep(.0,.06,s)*.10); }
      if(uS==4){ float r=floor(u.y*3.); vec2 p=vec2(u.x*3.+.5*mod(r,2.),u.y*3.); vec2 id=mod(floor(p),vec2(3.)),f=fract(p),h=h2(id+77.);
        vec2 mm=vec2(f.x*.6,f.y*.4)+(vec2(fb(u,vec2(20.),2.),fb(u,vec2(20.),5.))-.5)*.004; vec2 e=min(mm,vec2(.6,.4)-mm); float d=min(e.x,e.y),st=smoothstep(.002,.008,d);
        float a=fb(u,vec2(4.),14.),k=fb(u,vec2(80.),3.),fl=smoothstep(.62,.74,fb(u,vec2(7.),33.));
        return vec3(mix(.20,.50+(h.x-.5)*.20+(a-.5)*.30+(k-.5)*.16-fl*.05,st),mix(.7,.50+(a-.5)*.9-fl*.12+(k-.5)*.3,st),st*.9+k*.22+h.y*.05); }
      if(uS==5){ float a=fb(u,vec2(5.),21.),k=fb(u,vec2(70.),6.),q=vn(u*160.,vec2(160.),8.); return vec3(.5+(a-.5)*.28+(k-.5)*.26+(q-.5)*.20,.5+(k-.5)*.4,k*.55+a*.3); }
      if(uS==6){ // acht Dielen je Kachel, Stöße versetzt
        float r=floor(u.y*8.),fy=fract(u.y*8.); vec2 h=h2(vec2(r,3.)); float x=fract(u.x+h.x); float hh=h2(vec2(r,step(.55,x)+9.)).x;
        vec3 m=maser(vec2(x,fract(u.y+hh*.37)),vec2(2.,1.6),40.); float dx=min(abs(x-.55),min(x,1.-x))*2.4,dy=min(fy,1.-fy)*.14; float st=smoothstep(.0008,.0030,min(dx,dy));
        return vec3(mix(.12,m.x+(hh-.5)*.20,st),m.y+(fb(u,vec2(6.),4.)-.5)*.5,m.z*.28+st*.7); }
      vec2 p=u*8.,id=mod(floor(p),8.),f=fract(p),h=h2(id+13.); vec2 e=min(f,1.-f)*.1; float d=min(e.x,e.y),st=smoothstep(.0012,.0034,d),a=fb(u,vec2(12.),6.);
      return vec3(mix(.42,.5+(h.x-.5)*.32+(a-.5)*.22,st),mix(1.,.5+(a-.5)*.4,st),st*.7+dot(f-.5,h2(id+3.)-.5)*.35+a*.30);
    }
    void main(){ float e=1./uN; vec3 m=stoff(vUv); float x=stoff(vUv+vec2(e,0.)).z-stoff(vUv-vec2(e,0.)).z, y=stoff(vUv+vec2(0.,e)).z-stoff(vUv-vec2(0.,e)).z;
      vec2 n=clamp(-vec2(x,y)*uN/512.*1.1,-1.,1.); gl_FragColor=vec4(clamp(m.xy,0.,1.),n*.5+.5); }`, { uS, uN: { value: n } });
  for (let s = 0; s < 8; s++) { uS.value = s; renderer.setRenderTarget(ziel, s); renderer.render(v.szene, KAMERA); }
  renderer.setRenderTarget(null); v.weg();
  return ziel;
}
const KAMERA = new OrthographicCamera(-1, 1, 1, -1, 0, 1);

// Gegenüber des Cafés: fern = Himmel und Häuserzeile (40 m), nah = Bäume, Laterne, Autos (11 m).
// fern: RGB Tagfarbe (linear), A = Leuchten am Abend. nah: RGB Tagfarbe, A = Deckung
export const FERN = [-105, 105, -3, 60], NAH = [-26, 26, 0, 13];
export function strasse(renderer, handy) {
  const mach = (b, h, code) => {
    const z = new WebGLRenderTarget(b, h, { wrapS: ClampToEdgeWrapping, wrapT: ClampToEdgeWrapping, minFilter: LinearMipmapLinearFilter, magFilter: LinearFilter, generateMipmaps: true, depthBuffer: false });
    const v = new Vollbild(`varying vec2 vUv; ${RAUSCH} vec3 li(float r,float g,float b){ return pow(vec3(r,g,b),vec3(2.2)); } ${code}`, {}); v.zeichne(renderer, z); renderer.setRenderTarget(null); v.weg(); return z;
  };
  const f = handy ? .5 : 1;
  const fern = mach(2048 * f, 768 * f, /* glsl */`
    void main(){
      float x=mix(${FERN[0]}.,${FERN[1]}.,vUv.x), y=mix(${FERN[2]}.,${FERN[3]}.,vUv.y);
      float w1=fb(vUv*vec2(1.,2.)+vec2(0.,.1),vec2(4.,5.),3.), w2=fb(vUv*vec2(1.,3.),vec2(7.,9.),8.);
      vec3 c=mix(li(.985,.86,.80),li(.86,.83,.87),smoothstep(8.,46.,y)); c=mix(c,li(1.,.95,.92),smoothstep(.42,.72,w1*.65+w2*.35)*.75);
      float glut=0.;
      float br=11., id=floor(x/br), fx=fract(x/br)*br; vec2 h=h2(vec2(id,4.)); float hoch=5.6+floor(h.x*3.)*1.2+h.y, dach=hoch+2.4*(1.-abs(fx/br-.5)*1.5);
      if(y<dach){
        vec3 w=mix(li(.62,.52,.48),li(.76,.68,.62),h.y); w=mix(w,li(.52,.50,.50),step(.7,h.x)); c=w*(.75+.25*fb(vUv,vec2(60.,30.),2.));
        if(y>hoch) c=li(.36,.27,.25);
        else { vec2 g=vec2(fx/br*5.,(y-.2)/3.1), q=fract(g), r=h2(floor(g)+id*7.); vec2 a=smoothstep(vec2(.24,.20),vec2(.27,.23),q)*smoothstep(vec2(.76,.80),vec2(.73,.77),q); float m=a.x*a.y;
          float eg=step(y,3.2); c=mix(c,mix(li(.32,.34,.38),li(.62,.58,.58),r.y*.6)*(.6+.6*q.y),m); }
      }
      if(y<.4) c=li(.46,.43,.42);
      // Lichter der Stadt, unscharf wie im Foto: runde Scheiben statt Fenster
      for(int i=0;i<34;i++){ vec2 h=h2(vec2(float(i),19.)), k=h2(vec2(float(i),47.)); vec2 o=vec2(mix(-95.,95.,(float(i)+h.x)/34.),.9+7.5*h.y*h.y); float r=mix(.55,1.05,k.x), d=length(vec2(x,y)-o); glut+=smoothstep(r,r*.72,d)*(.6+.4*smoothstep(0.,r,d))*mix(.08,.42,k.y*k.y); }
      gl_FragColor=vec4(c,glut);
    }`);
  const nah = mach(1024 * f, 256 * f, /* glsl */`
    float baum(vec2 p,vec2 o,float r,float s){ vec2 q=(p-o)/vec2(r*1.1,r); float d=length(q); float n=fb(p*.05+s,vec2(8.),s)*1.0+fb(p*.05,vec2(40.),s+3.)*.55; return smoothstep(.02,.16,1.-d+(n-.78)*1.3); }
    void main(){
      vec2 p=vec2(mix(${NAH[0]}.,${NAH[1]}.,vUv.x),mix(${NAH[2]}.,${NAH[3]}.,vUv.y)); float a=0.; vec3 c=vec3(0.);
      vec3 laub=mix(li(.24,.25,.16),li(.52,.46,.30),fb(vUv,vec2(60.,20.),6.));
      float b=max(max(baum(p,vec2(-13.5,6.6),3.6,2.),baum(p,vec2(-4.6,7.4),3.3,5.)),max(baum(p,vec2(6.8,6.9),3.5,9.),baum(p,vec2(17.,7.2),3.8,12.)));
      float st=0.; for(int i=0;i<4;i++){ float x=i==0?-13.5:i==1?-4.6:i==2?6.8:17.; st=max(st,smoothstep(.20,.12,abs(p.x-x-.12*sin(p.y*.9+x)))*step(p.y,7.)); }
      c=mix(li(.24,.20,.18),laub,b); a=max(b,st);
      // parkende Autos
      for(int i=0;i<3;i++){ float x=i==0?-9.6:i==1?1.4:11.8; vec2 q=p-vec2(x,0.); float k=smoothstep(.05,-.05,max(abs(q.x)-2.15+.25*smoothstep(.5,1.,q.y),abs(q.y-.62)-.36)); float d=smoothstep(.05,-.05,max(abs(q.x+.15)-1.25+(q.y-.9)*.9,abs(q.y-1.18)-.30)); float r=max(smoothstep(.34,.30,length(q-vec2(1.35,.32))),smoothstep(.34,.30,length(q-vec2(-1.35,.32))));
        vec3 l=i==0?li(.30,.32,.36):i==1?li(.55,.50,.48):li(.36,.22,.20); if(k>.5){c=l*(.5+.8*smoothstep(.3,1.,q.y));a=1.;} if(d>.5){c=q.y>1.40?l*1.3:li(.30,.32,.35);a=1.;} if(r>.5){c=vec3(.01);a=1.;} }
      gl_FragColor=vec4(c*a,a);
    }`);
  return { fern, nah };
}
