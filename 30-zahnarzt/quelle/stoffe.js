// Materialien: Zahn (außen gebackenes Licht + Klarlack, innen Schnittfläche), Stein, Tisch, Raum, Titan
import { Color, DoubleSide, BackSide, MeshPhysicalMaterial, ShaderMaterial } from 'three';
import { FORM } from './form.glsl.js';

/* Zerstreuungskreis in den Alphakanal: vorn negativ, hinten positiv */
const SCHARF = /* glsl */`uniform vec3 uFokus; // Schärfeebene, Blende, größter Kreis
float kreis(float tiefe){float c=(tiefe-uFokus.x)/max(tiefe,.05)*uFokus.y;return clamp(c,-1.,1.)*uFokus.z;}`;
const RAUSCH = /* glsl */`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float h31(vec3 p){p=fract(p*vec3(.1031,.11369,.13787));p+=dot(p,p.yzx+19.19);return fract((p.x+p.y)*p.z);}
float vn3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 o=vec2(0,1);
  return mix(mix(mix(h31(i),h31(i+o.yxx),f.x),mix(h31(i+o.xyx),h31(i+o.yyx),f.x),f.y),mix(mix(h31(i+o.xxy),h31(i+o.yxy),f.x),mix(h31(i+o.xyy),h31(i+o.yyy),f.x),f.y),f.z);}
float fbm(vec2 p){return vn(p)*.55+vn(p*2.13+7.1)*.29+vn(p*4.31+3.7)*.16;}
// Fasern: Rauschen entlang einer Richtung gezogen
float faser(vec2 p,vec2 d,float f,float l){float s=0.,g=0.;for(int i=-3;i<=3;i++){float w=1.-abs(float(i))*.22;s+=vn((p+d*float(i)*l)*f)*w;g+=w;}return s/g;}`;

export function zahnStoff(gem, env) {
  const m = new MeshPhysicalMaterial({ color: 0xffffff, roughness: .34, metalness: 0, ior: 1.52, clearcoat: 1, clearcoatRoughness: .075, side: DoubleSide, envMap: env });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, gem);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
      attribute vec4 licht; varying vec4 vLicht; varying vec3 vOrt; varying vec3 vNorm;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
      vLicht=licht; vOrt=(modelMatrix*vec4(position,1.)).xyz; vNorm=normal;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec4 vLicht; varying vec3 vOrt; varying vec3 vNorm;
      uniform float uSchnitt,uHohl,uFuell,uBohr,uGewebe,uGutta,uAufbau,uNah,uLicht; uniform vec3 uKamera;
      ${SCHARF}${RAUSCH}${FORM}
      float hohlform(vec3 p){return kasten(p-vec3(0.,1.50,.10),vec3(.128,.185,.27)*uHohl,.06*uHohl);}
      float zugang(vec3 p){float w=1.+max(p.y-.85,0.)*.22;vec2 q=(p.xz-vec2(0.,.10))/vec2(.098,.165)/w;float l=pow(pow(abs(q.x),3.)+pow(abs(q.y),3.),.33333);return max((l-1.)*.095,uBohr-p.y);}
      // Leerraum: Bohrungen und Kanäle, soweit gerade nichts drinsteckt
      float leer(vec3 p){
        float A=zugang(p),v=uHohl>.01?max(max(hohlform(p),uFuell-p.y),-A):9.;
        v=min(v,max(A,uAufbau-p.y));
        return min(v,max(pulpa(p),max(max(uGewebe,uGutta),uAufbau>.705?uAufbau:-1.)-p.y));
      }
      struct Teil{vec3 farbe;vec3 n;float rau;float ao;float glanz;};
      // Was liegt an diesem Punkt im Zahn?
      Teil innen(vec3 p,vec3 n,bool flach){
        Teil t;t.n=n;t.ao=1.;t.rau=.42;t.glanz=1.;
        vec3 g=gradAussen(p);float gl=max(length(g),.3);float T=aussen(p)/gl;g/=gl;
        float P=pulpa(p),s=schmelz(p),A=zugang(p),F=uHohl>.01?hohlform(p):9.;
        vec2 gz=normalize(g.xy+1e-4);
        if(A<0.&&p.y<uAufbau&&(P>0.||p.y>uGutta)||(P<0.&&p.y<uAufbau&&p.y>uGutta&&uAufbau>.705)){ // Aufbau
          t.farbe=vec3(.80,.755,.665)*(.965+.07*vn(p.xy*70.));t.rau=.30;
          float r=max(-A,-P);t.farbe*=.86+.14*smoothstep(0.,.006,r);
        }else if(F<0.&&p.y<uFuell&&A>=0.){ // Füllung
          t.farbe=vec3(.835,.80,.725)*(.975+.05*vn(p.xy*60.));t.rau=.26;t.farbe*=.80+.20*smoothstep(0.,.006,-F);
          float la=smoothstep(.004,.0,abs(p.y-1.385-.02*sin(p.x*14.)))+smoothstep(.004,.0,abs(p.y-1.455-.015*sin(p.x*11.+1.)));t.farbe*=1.-.05*la; // Schichten
        }else if(P<0.&&flach&&(p.y<uGewebe||p.y<uGutta)){
          float e=.002;vec2 gp=vec2(pulpa(p+vec3(e,0.,0.))-P,pulpa(p+vec3(0.,e,0.))-P)/e;float tief=-P;
          vec2 q=normalize(gp+1e-4);float rund=smoothstep(.0,.022,tief);
          if(p.y<uGewebe){ // Zahnmark, gedeckt rot
            int i=p.x<0.?0:1;float tt=clamp(1.-p.y/.85,0.,1.);vec3 ax=achse(tt,i);ax.x*=mix(.66,1.,smoothstep(0.,.42,tt));
            float br=mix(.056,.0165,smoothstep(0.,.95,tt)),c=(p.x-ax.x)/br,kam=smoothstep(.74,.92,p.y);
            // Gefäße laufen im Kanal nach unten und fächern in der Kammer auf
            float well=.28*sin(p.y*24.+float(i)*2.)+.12*sin(p.y*61.);
            float a1=smoothstep(.30,.10,abs(c+.42+well)),a2=smoothstep(.24,.08,abs(c-.30+well*.8));
            float netz=smoothstep(.055,.015,abs(vn(p.xy*vec2(26.,13.)+3.)-.5))*.55+smoothstep(.05,.01,abs(vn(p.xy*vec2(15.,24.)+11.)-.5))*.35;
            float w=fbm(p.xy*38.);t.farbe=mix(vec3(.58,.265,.215),vec3(.70,.385,.315),w);
            t.farbe=mix(t.farbe,vec3(.36,.075,.070),max(a1*(1.-kam),netz*kam)*.72);t.farbe=mix(t.farbe,vec3(.335,.105,.125),a2*(1.-kam)*.6);
            t.farbe*=.68+.32*rund;t.rau=.34;t.n=normalize(n+vec3(q*(1.-rund)*.8,0.)+vec3((w-.5)*.35,(vn(p.xy*52.)-.5)*.35,0.));
          }else{ // Guttapercha
            t.farbe=vec3(.86,.45,.305)*(.94+.12*vn(p.xy*vec2(95.,34.)));t.farbe*=.76+.24*rund;t.rau=.46;t.n=normalize(n+vec3(q*(1.-rund)*.9,0.));
          }
        }else if(-T<s&&s>.004){ // Schmelz
          float k=clamp(-T/s,0.,1.);float f=faser(p.xy,gz,150.,.0056),b=faser(p.xy+9.,gz,34.,.030);
          t.farbe=mix(vec3(.90,.915,.925),vec3(.975,.965,.935),smoothstep(0.,.5,k));t.farbe*=.945+.065*f+.05*b;t.farbe*=.80+.20*smoothstep(0.,.010,-T);
          t.farbe=mix(t.farbe,vec3(.93,.90,.83),smoothstep(.80,1.,k)*.7);t.rau=.20;t.glanz=1.4;
          t.n=normalize(n+vec3(vec2(-gz.y,gz.x)*(f-.5)*.07,0.));
        }else{ // Dentin
          float e=.004;vec2 gp=normalize(vec2(pulpa(p+vec3(e,0.,0.))-P,pulpa(p+vec3(0.,e,0.))-P)+1e-5);
          float d=max(-T-s,0.),k=P/(P+d+.001);vec2 r=normalize(mix(gp,gz,smoothstep(.1,.9,k)));
          float f=faser(p.xy,r,185.,.0046),b=faser(p.xy+5.,r,48.,.017),w=fbm(p.xy*5.);
          t.farbe=mix(vec3(.735,.575,.375),vec3(.845,.735,.555),smoothstep(.0,.85,k));t.farbe*=.86+.20*f+.12*(b-.5)+.09*(w-.5);
          t.farbe=mix(t.farbe,vec3(.62,.45,.29),smoothstep(.014,.0,P)*.6);   // Rand zur Pulpa
          t.farbe=mix(t.farbe,vec3(.90,.83,.70),smoothstep(.012,.0,d)*.55);  // Grenze zum Schmelz
          t.rau=.50;t.n=normalize(n+vec3(vec2(-r.y,r.x)*(f-.5)*.16,0.));
        }
        return t;
      }`)
      .replace('#include <clearcoat_normal_fragment_maps>', `#include <clearcoat_normal_fragment_maps>
      vec3 gebacken=vLicht.rgb*vLicht.rgb*uLicht; float ao=vLicht.a; float lack=1.; vec3 innenFarbe=vec3(0.); float innenTeil=0.;
      vec3 strahl=normalize(vOrt-uKamera); vec3 ort=vOrt; vec3 wn=normalize(vNorm); bool rein=false; float tief=0.;
      if(gl_FrontFacing){
        if(ort.z>uSchnitt)discard;
        if(uHohl>.01&&ort.y>1.0){
          if(leer(ort)<-.002)rein=true;
          else{ float F=hohlform(ort),A=uBohr<1.7?zugang(ort):9.;float k=min(F,A);
            if(k<0.){gebacken*=mix(vec3(1.),vec3(.965,.945,.895),smoothstep(0.,.01,-k));gebacken*=.88+.12*smoothstep(0.,.0055,-k);} }
        }
        if(!rein){
          // Wurzel ohne Schmelz: einen Hauch wärmer und matter
          float wz=smoothstep(.035,-.03,ort.y-zement(ort));gebacken*=mix(vec3(1.),vec3(.985,.945,.875),wz);lack=1.-.55*wz;
          if(uNah>.01&&ort.y>1.15){ // Schmelzrelief für die Nahaufnahme: feine, unregelmäßige Falten laufen hangabwärts in die Fissur
            vec2 hang=wn.xz/max(length(wn.xz),.06),q=ort.xz+.020*(vec2(vn(ort.xz*17.),vn(ort.xz*17.+31.))-.5);vec2 quer=vec2(-hang.y,hang.x);
            float steil=smoothstep(.10,.45,length(wn.xz)),e=.0016;
            #define FALTE(o) (faser(o,hang,46.,.010)*.60+faser(o+3.7,hang,104.,.0045)*.28+fbm((o)*58.)*.22)
            float h0=FALTE(q);float hq=(FALTE(q+quer*e)-h0)/e,hl=(FALTE(q+hang*e)-h0)/e;
            float fleck=.35+.65*smoothstep(.30,.70,vn(ort.xz*9.+5.));
            vec2 re=(quer*hq+hang*hl)*uNah*fleck*mix(.0034,.0098,steil);
            float r0=rille(q);re-=vec2(rille(q+vec2(.003,0.))-r0,rille(q+vec2(0.,.003))-r0)/.003*.0062*uNah;
            wn=normalize(wn-vec3(re.x,0.,re.y));gebacken*=mix(vec3(1.),vec3(.80,.66,.50),r0*r0*.62*uNah);ao*=1.-.55*r0*uNah;
            float grube=1.-smoothstep(.0,.30,ort.y-1.36);gebacken*=mix(vec3(1.),vec3(1.07,.945,.79),grube*grube*uNah*.8);
            gebacken*=mix(vec3(1.),vec3(1.12,1.15,1.21),(1.-grube)*uNah);
          }
          normal=normalize((viewMatrix*vec4(wn,0.)).xyz);
          #ifdef USE_CLEARCOAT
            clearcoatNormal=normal;
          #endif
        }
      }else{
        // Rückseite sichtbar = der Strahl trat durch die Schnittebene ein
        float tz=(uSchnitt-uKamera.z)/strahl.z;ort=uKamera+strahl*tz;
        if(uSchnitt>.63||tz<0.)discard;
        if(leer(ort)<-.0008)rein=true;
        else{Teil t=innen(ort,vec3(0.,0.,1.),true);innenFarbe=t.farbe;wn=t.n;roughnessFactor=t.rau;innenTeil=1.;lack=.55*t.glanz;
          ao=(.78+.22*smoothstep(.0,.45,ort.y))*(1.03-.13*smoothstep(-.45,.60,ort.x-.25*(ort.y-.8)));}
      }
      if(rein){ // im leeren Hohlraum bis zur Wand weiterlaufen
        vec3 q=ort;float weg=0.;bool tr=false;
        for(int i=0;i<30;i++){float d=-leer(q);if(d<.0012){tr=true;break;}float w=max(d*.8,.003);q+=strahl*w;weg+=w;}
        if(q.z>uSchnitt+.002)discard;
        const float e=.004;const vec2 k=vec2(1.,-1.);
        vec3 g=-normalize(k.xyy*leer(q+k.xyy*e)+k.yyx*leer(q+k.yyx*e)+k.yxy*leer(q+k.yxy*e)+k.xxx*leer(q+k.xxx*e)+1e-6);
        Teil t=innen(q+strahl*.004,vec3(0.,0.,1.),false);innenFarbe=t.farbe;wn=g;roughnessFactor=.55;innenTeil=1.;lack=.15;
        float oben=smoothstep(uBohr-.02,1.5,q.y);float vor=uSchnitt-q.z;
        ao=mix(.92,.30,smoothstep(0.,.17,vor))*mix(.80,1.1,oben);ort=q;
      }
      if(innenTeil>.5){normal=normalize((viewMatrix*vec4(wn,0.)).xyz);gebacken=vec3(0.);
        #ifdef USE_CLEARCOAT
          clearcoatNormal=normalize((viewMatrix*vec4(mix(wn,vec3(0.,0.,1.),rein?0.:.6),0.)).xyz);
        #endif
      }
      diffuseColor.rgb=innenFarbe;`)
      .replace('#include <lights_physical_fragment>', `#include <lights_physical_fragment>
      material.clearcoat*=lack;`)
      .replace('#include <opaque_fragment>', `
      float verd=clamp(ao*ao*1.15,0.,1.);
      outgoingLight=totalDiffuse*ao*mix(vec3(1.),vec3(1.04,.99,.92),1.-ao)+gebacken+totalSpecular*verd;
      #ifdef USE_CLEARCOAT
        outgoingLight=outgoingLight*(1.-material.clearcoat*Fcc)+(clearcoatSpecularDirect+clearcoatSpecularIndirect)*material.clearcoat*verd*(1.+.9*uNah);
      #endif
      #include <opaque_fragment>
      gl_FragColor.a=kreis(-(viewMatrix*vec4(ort,1.)).z);`);
  };
  return m;
}

export function titanStoff(gem, env) {
  const m = new MeshPhysicalMaterial({ color: new Color(.64, .625, .61), roughness: .27, metalness: 1, envMap: env });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, gem);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float tal; varying float vTal; varying vec3 vOrt; varying vec3 vNorm;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvTal=tal; vOrt=position; vNorm=normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying float vTal; varying vec3 vOrt; varying vec3 vNorm; ${SCHARF}${RAUSCH}`)
      .replace('#include <clearcoat_normal_fragment_maps>', `#include <clearcoat_normal_fragment_maps>
        float fern=smoothstep(.02,.22,abs(kreis(vViewPosition.z))/uFokus.z);float dreh=(vn(vec2(vOrt.y*900.,2.))-.5)*(1.-fern);vec3 wn=normalize(vNorm+vec3(0.,dreh*.10,0.));normal=normalize((viewMatrix*vec4(wn,0.)).xyz);
        roughnessFactor*=1.+.5*fern;roughnessFactor*=.85+.4*vn(vec2(vOrt.y*300.,atan(vOrt.z+.975,vOrt.x+.61)*6.));`)
      .replace('#include <opaque_fragment>', `
        float bo=smoothstep(-.10,.16,vOrt.y);outgoingLight*=mix(.16,1.,bo)*vTal;
        // heller Zahn spiegelt sich seitlich im Metall
        outgoingLight+=vec3(.62,.60,.57)*.34*pow(max(dot(vNorm,normalize(vec3(.53,.05,.85))),0.),3.)*bo*vTal;
        #include <opaque_fragment>
        gl_FragColor.a=kreis(vViewPosition.z);`);
  };
  return m;
}

const VS = 'varying vec2 vUv; varying vec3 vOrt; varying float vTiefe; void main(){vUv=uv;vOrt=position;vec4 p=modelViewMatrix*vec4(position,1.);vTiefe=-p.z;gl_Position=projectionMatrix*p;}';
export const steinStoff = (gem, t) => new ShaderMaterial({
  uniforms: { ...gem, tStein: { value: t.platte }, tSchatten: { value: t.schatten } }, vertexShader: VS,
  fragmentShader: `uniform sampler2D tStein,tSchatten; uniform float uAuf,uStein; varying vec2 vUv; varying vec3 vOrt; varying float vTiefe; ${SCHARF}
    void main(){vec3 c=texture2D(tStein,vUv).rgb;c*=c;c*=uStein;c*=mix(1.,texture2D(tSchatten,vUv).r*2.,uAuf);gl_FragColor=vec4(c,kreis(vTiefe));}`,
});
const RAUM = /* glsl */`uniform sampler2D tRaum; uniform float uRaum;
  vec3 raum(vec3 d){float lo=atan(d.x,-d.z),la=asin(clamp(d.y,-1.,1.));vec2 uv=vec2(lo/3.14159265+.5,(.872665-la)/1.570796);vec3 c=texture2D(tRaum,clamp(uv,.002,.998)).rgb;return c*c*uRaum;}`;
export const raumStoff = (gem, t) => new ShaderMaterial({
  uniforms: { ...gem, tRaum: { value: t.raum } }, side: BackSide, depthWrite: false, vertexShader: VS,
  fragmentShader: `${RAUM} varying vec3 vOrt; varying float vTiefe; ${SCHARF} void main(){gl_FragColor=vec4(raum(normalize(vOrt)),kreis(vTiefe));}`,
});
export const tischStoff = (gem, t) => new ShaderMaterial({
  uniforms: { ...gem, tTisch: { value: t.tisch }, tRaum: { value: t.raum } }, vertexShader: VS,
  fragmentShader: `uniform sampler2D tTisch; uniform float uStein; varying vec2 vUv; varying vec3 vOrt; varying float vTiefe; ${RAUM} ${SCHARF}
    void main(){vec3 c=texture2D(tTisch,vUv).rgb;c*=c;c*=uStein;c=mix(c,raum(normalize(vOrt-vec3(0.,.8,0.))),smoothstep(3.4,5.0,length(vOrt.xz)));gl_FragColor=vec4(c,kreis(vTiefe));}`,
});
