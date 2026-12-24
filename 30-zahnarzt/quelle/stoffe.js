// Materialien: Zahn (außen gebackenes Licht + Klarlack, innen Schnittfläche), Stein, Tisch, Raum, Titan
import { Color, DoubleSide, MeshPhysicalMaterial, MeshStandardMaterial, ShaderMaterial } from 'three';
import { FORM } from './form.glsl.js';
import { MASS, HUB } from './ablauf.js';

/* Zerstreuungskreis in den Alphakanal: vorn negativ, hinten positiv */
const SCHARF = /* glsl */`uniform vec3 uFokus; // Schärfeebene, Blende, größter Kreis
float kreis(float tiefe){float c=(tiefe-uFokus.x)/max(tiefe,.05)*uFokus.y;return clamp(c,-1.,1.)*uFokus.z;}`;
const RAUSCH = /* glsl */`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float h31(vec3 p){p=fract(p*vec3(.1031,.11369,.13787));p+=dot(p,p.yzx+19.19);return fract((p.x+p.y)*p.z);}
float vn3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 o=vec2(0,1);
  return mix(mix(mix(h31(i),h31(i+o.yxx),f.x),mix(h31(i+o.xyx),h31(i+o.yyx),f.x),f.y),mix(mix(h31(i+o.xxy),h31(i+o.yxy),f.x),mix(h31(i+o.xyy),h31(i+o.yyy),f.x),f.y),f.z);}
vec3 h33(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
vec3 v33(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 o=vec2(0,1); // drei Rauschwerte in einem Zug, Mitte 0
  return mix(mix(mix(h33(i),h33(i+o.yxx),f.x),mix(h33(i+o.xyx),h33(i+o.yyx),f.x),f.y),mix(mix(h33(i+o.xxy),h33(i+o.yxy),f.x),mix(h33(i+o.xyy),h33(i+o.yyy),f.x),f.y),f.z)-.5;}
float fbm(vec2 p){return vn(p)*.55+vn(p*2.13+7.1)*.29+vn(p*4.31+3.7)*.16;}`;

/* Kaufläche als Makroaufnahme: Fissuren als runde Täler, feuchte Fältchen nur im Relief, Tiefe warm, Höcker kühl */
const MAKRO = /* glsl */`
float falten(vec2 q,vec4 c,float nr,float nah){ // feine Züge, die von der Höckerspitze ins Tal laufen und dabei abreißen
  vec2 v=q-c.xy;v+=(vec2(vn(q*11.),vn(q*11.+17.))-.5)*.10+(vec2(vn(q*37.),vn(q*37.+5.))-.5)*.012;float r=length(v);vec2 d=v/max(r,1e-4);
  float a=vn3(vec3(d*6.5+nr,r*7.)),b=vn3(vec3(d*17.+nr,r*26.)),e=vn3(vec3(d*39.+nr,r*64.)),k=vn3(vec3(d*70.,r*150.+nr)),j=vn3(vec3(q*250.,nr));
  float riss=smoothstep(.35,.75,vn(q*19.+nr));return a*.0070+b*.0036+(1.-abs(2.*e-1.))*.0024*nah*(.25+.75*riss)+(k*.0017+j*.0007)*nah;}
void makro(vec3 p,vec3 strahl,float px,float m,inout vec3 n,inout vec3 dn,inout vec3 c,inout float ao,out vec3 glanz){
  const float e=.004;vec2 q=p.xz,ex=vec2(e,0.),ey=vec2(0.,e);
  float s0=kauWeich(q,.13),h0=kau(q);
  vec2 gs=vec2(kauWeich(q+ex,.13)-s0,kauWeich(q+ey,.13)-s0)/e,gh=vec2(kau(q+ex)-h0,kau(q+ey)-h0)/e;
  float flach=smoothstep(.10,.55,n.y),tal=clamp((s0-h0)/.0325,0.,1.),innen0=smoothstep(.52,.36,pow(pow(abs(q.x),2.7)+pow(abs(q.y),2.7),.37037)),tief=smoothstep(1.60,1.40,p.y)*mix(.22,1.,innen0)*smoothstep(.12,.50,n.y);tal*=innen0;
  vec3 rund=normalize(n+(normalize(vec3(-gs.x,1.,-gs.y))-normalize(vec3(-gh.x,1.,-gh.y)))*flach*m);
  vec4 hk[4];hk[0]=vec4(-.275,.275,1.655,.185);hk[1]=vec4(.265,.285,1.615,.175);hk[2]=vec4(-.215,-.250,1.660,.215);hk[3]=vec4(.285,-.285,1.560,.180);
  vec4 cc=hk[0];float best=-9.,zwei=-9.,nr=0.;for(int i=0;i<4;i++){float w=hoecker(q,hk[i]);if(w<=best)zwei=max(zwei,w);else{zwei=best;best=w;cc=hk[i];nr=float(i)*7.3;}}
  float nah=smoothstep(.0026,.0010,px);const float e2=.0014;
  float f0=falten(q,cc,nr,nah);vec2 gf=vec2(falten(q+vec2(e2,0.),cc,nr,nah)-f0,falten(q+vec2(0.,e2),cc,nr,nah)-f0)/e2;
  float hang=smoothstep(.02,.16,length(q-cc.xy))*flach*innen0*(.22+.78*tief)*(1.-.40*tal)*(.25+.75*smoothstep(.0,.014,best-zwei));
  vec3 fn=normalize(rund-vec3(gf.x,0.,gf.y)*hang*m*RELIEF);
  // Licht im Schmelz: weich gestreut, im Tal mehrfach gefärbt, an den Höckerkanten bläulich durchscheinend
  vec3 fenster=normalize(vec3(-.72,.52,.44)),hinten=normalize(vec3(.22,.62,-.75)),blick=-strahl;
  vec3 wd=normalize(mix(rund,fn,.28));
  float l=.36+.47*clamp(dot(wd,fenster)*.65+.35,0.,1.)+.42*clamp(dot(wd,hinten)*.65+.35,0.,1.);
  vec3 ton=mix(vec3(.925,.943,.972),vec3(.965,.930,.880),smoothstep(.10,.75,tief));
  ton=mix(ton,vec3(.940,.745,.500),smoothstep(.30,1.,tief)*(.35+.65*tal));
  float rand=pow(1.-clamp(dot(rund,blick),0.,1.),2.2);ton=mix(ton,vec3(.88,.94,1.04),rand*.7*(1.-tief));
  c=mix(c,ton*l*GRUND*mix(vec3(1.),vec3(.80,.66,.50),tal*tief*.8),m);ao=mix(ao,1.,m*.8);
  // Feuchter Film: zwei Lichtflächen, scharf auf den Fältchen, breit darunter
  vec3 h1=normalize(fenster+blick),h2=normalize(hinten+blick);
  float a1=max(dot(fn,h1),0.),a2=max(dot(fn,h2),0.);
  float scharf=smoothstep(.989,.9992,a1)*.6+smoothstep(.986,.9988,a2)*(1.05-.45*tal),breit=pow(a1,40.)*.09+pow(a2,36.)*.13;
  glanz=(scharf*vec3(1.,.995,.985)+breit*vec3(.95,.98,1.03))*m*GRUND;
  n=rund;dn=mix(dn,fn-rund,m);
}`;

export function zahnStoff(gem, env, t) {
  const m = new MeshPhysicalMaterial({ color: 0xffffff, roughness: .34, metalness: 0, ior: 1.52, clearcoat: 1, clearcoatRoughness: .20, side: DoubleSide, envMap: env });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, gem, { uKamera: gem.uKamZahn, tFein: { value: t.fein }, tBreit: { value: t.breit }, tFeld: { value: t.feld } });
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
      attribute vec4 licht; centroid varying vec4 vLicht; centroid varying vec3 vOrt; centroid varying vec3 vNorm;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
      vLicht=licht; vOrt=position; vNorm=normal;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      centroid varying vec4 vLicht; centroid varying vec3 vOrt; centroid varying vec3 vNorm;
      uniform sampler2D tFein,tBreit,tFeld; uniform float uPx,uOben,uSchnitt,uHohl,uFuell,uBohr,uGewebe,uGutta,uAufbau,uNah,uLicht; uniform vec3 uKamera;
      ${SCHARF}${RAUSCH}${FORM}
#define GRUND 1.6
#define MASS ${MASS}
#define HUB ${HUB}
#define RELIEF 1.
${MAKRO}
      float hohlform(vec3 p){return kasten(p-vec3(0.,1.50,.10),vec3(.128,.185,.27)*uHohl,.06*uHohl);}
      float zugang(vec3 p){float w=1.+max(p.y-.85,0.)*.22;vec2 q=(p.xz-vec2(0.,.10))/vec2(.098,.165)/w;float l=pow(pow(abs(q.x),3.)+pow(abs(q.y),3.),.33333);return max((l-1.)*.095,uBohr-p.y);}
      // Leerraum: Bohrungen und Kanäle, soweit gerade nichts drinsteckt
      float leer(vec3 p,float P){
        float A=zugang(p),v=uHohl>.01?max(max(hohlform(p),uFuell-p.y),-A):9.;
        v=min(v,max(A,uAufbau-p.y));
        return min(v,max(P,max(max(uGewebe,uGutta),uAufbau>.705?uAufbau:-1.)-p.y));
      }
      float leer(vec3 p){return leer(p,pulpa(p));}
      vec4 feld(vec2 q){return textureLod(tFeld,(q-vec2(-.66,-.38))/vec2(1.32,2.12),0.);} // Abstände in der Schnittebene, einmal beim Start gerechnet
      struct Teil{vec3 farbe;vec3 n;float rau;float ao;float glanz;};
      vec2 karte(vec3 p){return vec2((p.x+.66)/1.32,(1.72-p.y-(p.z-uSchnitt))/2.10);} // gleiche Abbildung wie modell/innen.py
      float stufe=0.; // Auflösungsstufe aus dem Abstand: in Verzweigungen darf die Grafikkarte sie nicht selbst wählen
      float fein(vec2 k){return textureLod(tFein,k,stufe).r-.5;}
      vec2 breit(vec2 k){k.x=clamp(k.x,.002,.998)*.5;return vec2(textureLod(tBreit,k,max(stufe-1.,0.)).r,textureLod(tBreit,k+vec2(.5,0.),max(stufe-1.,0.)).r)-vec2(.5);}
      // Was liegt an diesem Punkt im Zahn? Übergänge sind auf Pixelbreite geglättet
      Teil innen(vec3 p,vec3 n,bool flach,vec3 strahl,float px){
        Teil t;t.ao=1.;t.rau=.4;t.glanz=1.;t.n=n;t.farbe=vec3(0.);stufe=clamp(log2(px*float(textureSize(tFein,0).x)/1.32)-.25,0.,8.);
        const float e=.003;vec2 g,gp,gk;float T,K,P;
        if(flach){vec4 a=feld(p.xy),b=feld(p.xy+vec2(e,0.)),c=feld(p.xy+vec2(0.,e));T=a.x;K=a.y;P=a.z;g=vec2(b.x-T,c.x-T)/e;gp=normalize(vec2(b.z-P,c.z-P)+1e-6);gk=normalize(vec2(b.y-K,c.y-K)+1e-6);}
        else{vec3 q=gradAussen(p);float gl=max(length(q),.3);T=aussen(p)/gl;g=q.xy/gl;K=kern(p);P=pulpa(p);gp=normalize(vec2(pulpa(p+vec3(e,0.,0.))-P,pulpa(p+vec3(0.,e,0.))-P)+1e-6);gk=normalize(vec2(kern(p+vec3(e,0.,0.))-K,kern(p+vec3(0.,e,0.))-K)+1e-6);}
        float A=zugang(p),F=uHohl>.01?hohlform(p):9.;vec2 k=karte(p),br=breit(k);float f=fein(k);
        const vec2 ex=vec2(.0009,0.),ey=vec2(0.,.0007);vec2 rf=vec2(fein(k-ex)-fein(k+ex),fein(k+ey)-fein(k-ey)); // Steigung des Feinreliefs
        // Dentin: wachsig, zur Pulpa hin dunkler, sehr feine Kanälchen, helle Grenzschicht
        float rand=max(min(-K,-T),0.),d=P/(P+rand+.001);
        t.farbe=mix(vec3(.640,.495,.325),vec3(.835,.745,.595),smoothstep(.0,.85,d));
        t.farbe=mix(t.farbe,vec3(.70,.565,.39),smoothstep(.45,-.25,p.y)*.50);
        t.farbe*=1.+f*.30+br.x*.52;t.farbe*=mix(vec3(1.02,.99,.94),vec3(1.0,1.0,1.02),clamp(.5+br.x*2.,0.,1.));
        t.farbe=mix(t.farbe,vec3(.86,.755,.585),smoothstep(.012,.002,P)*.55);
        t.farbe*=1.-.20*smoothstep(.020,.0,P);
        float zem=smoothstep(.02,-.05,p.y-zement(p))*smoothstep(.0155+px,.0155-px,-T);
        t.farbe=mix(t.farbe,vec3(.765,.68,.53)*(1.+f*.10),zem*.8);t.farbe*=1.-.08*smoothstep(.0025+px,.0,abs(-T-.0165))*smoothstep(.02,-.05,p.y-zement(p));
        t.rau=.40;t.glanz=.85;vec2 re=rf*.17;re-=gp*smoothstep(.006,.0,P)*.30;
        // Schmelz: glasiger, kühler, außen durchscheinend, Prismen und Wachstumsstreifen
        float s=smoothstep(-px,px,K);
        if(s>0.){
          float c=clamp(-T/max(K-T,.001),0.,1.);vec3 w=mix(vec3(.735,.765,.770),vec3(.905,.890,.850),smoothstep(0.,.80,c));
          w*=1.+f*.24+br.x*.36;w=mix(w,vec3(.79,.715,.60),max(br.y+.5,0.)*.24);w=mix(w,vec3(.955,.915,.83),smoothstep(.016,.002,K)*.55);
          w*=.80+.20*smoothstep(0.,.012,-T);t.farbe=mix(t.farbe,w,s);t.rau=mix(t.rau,.20,s);t.glanz=mix(t.glanz,1.35,s);
          re=mix(re,rf*.10,s);
        }
        { // Kante zwischen hartem Schmelz und weicherem Dentin fängt Licht
          float oben=smoothstep(-.04,.06,p.y-zement(p));
          re-=gk*smoothstep(.0055+px,.0,abs(K+.002))*.15*oben;t.farbe*=1.-.07*smoothstep(.004+px,.0,abs(K+.004))*oben;
        }
        re+=normalize(g+1e-5)*smoothstep(.006,.0,-T)*.45;{vec2 z=p.xy+.02*vn(p.xy*3.);re+=vec2(.35,1.)*(vn(vec2(dot(z,vec2(.94,.34))*7.,dot(z,vec2(-.34,.94))*430.))-.5)*.045*smoothstep(.0022,.0009,px);} // gebrochene Außenkante
        t.n=normalize(n+(n.y>.5?vec3(re.x,0.,-re.y):vec3(re,0.)));
        // Füllung aus Komposit: dicht, leicht körnig, in Schichten aufgebaut, haarfeiner Rand
        if(F<px&&p.y<uFuell&&A>=0.){
          float m=smoothstep(px,-px,F),kn=vn(p.xy*210.)*.6+vn(p.xy*92.)*.4;vec3 w=mix(vec3(.80,.755,.665),vec3(.865,.84,.775),smoothstep(1.34,1.50,p.y+.02*sin(p.x*13.)));
          w*=.965+.07*kn;float la=smoothstep(.0035,.0,abs(p.y-1.388-.022*sin(p.x*14.)-.25*p.x*p.x))+smoothstep(.0035,.0,abs(p.y-1.452+.018*sin(p.x*11.+1.)));w*=1.-.045*la;
          w*=1.-.24*smoothstep(.0065,.0005,-F);t.farbe=mix(t.farbe,w,m);t.rau=mix(t.rau,.27,m);t.glanz=mix(t.glanz,1.1,m);vec2 h=vec2(vn(p.xy*92.+vec2(.4,0.))-vn(p.xy*92.),vn(p.xy*92.+vec2(0.,.4))-vn(p.xy*92.))*.10;t.n=normalize(mix(t.n,n+vec3(h,0.),m));
        }
        bool auf=(A<0.&&p.y<uAufbau&&(P>0.||p.y>uGutta))||(P<0.&&p.y<uAufbau&&p.y>uGutta&&uAufbau>.705);
        if(auf){ // Aufbau
          float kn=vn(p.xy*180.);t.farbe=vec3(.845,.815,.745)*(.965+.07*kn);t.rau=.30;t.glanz=1.;float r=max(-A,-P);t.farbe*=.80+.20*smoothstep(0.,.007,r);t.n=normalize(n+vec3((kn-.5)*.06,(vn(p.xy*180.+9.)-.5)*.06,0.));
        }else if(P<px&&flach&&(p.y<uGewebe||p.y<uGutta)){
          bool mark=p.y<uGewebe;float m=smoothstep(px,-px,P),eng=smoothstep(.0,.86,p.y),h=mark?mix(.005,.030,eng):.007;
          vec3 q=p+strahl*(h/max(-strahl.z,.25));float Q=pulpa(q);vec2 k2=karte(vec3(q.xy,uSchnitt)),b2=breit(k2);float f2=fein(k2); // etwas tiefer liegendes Gewebe
          float wand=smoothstep(-.001,.004,Q),sch=.42+.58*smoothstep(.002,mix(.014,.050,eng),-pulpa(q+vec3(-.030,.022,0.)*mix(.25,1.,eng)));vec3 w;vec3 nn;vec2 gq=normalize(vec2(pulpa(q+vec3(e,0.,0.))-Q,pulpa(q+vec3(0.,e,0.))-Q)+1e-6);float rund=smoothstep(.0,mix(.012,.030,eng),-Q);
          vec2 r2=vec2(fein(k2-ex*2.)-fein(k2+ex*2.),fein(k2+ey*2.)-fein(k2-ey*2.));
          if(mark){
            w=mix(vec3(.655,.385,.335),vec3(.785,.545,.475),clamp(.5+b2.x*1.5+f2*.35,0.,1.));
            w=mix(w,vec3(.50,.135,.120),clamp(b2.y*2.,0.,1.)*.72);w=mix(w,vec3(.395,.205,.270),clamp(-b2.y*2.,0.,1.)*.60);
            nn=normalize(n+vec3(gq*(1.-rund)*.85+r2*.34,0.));w*=.66+.34*rund;
            t.rau=mix(t.rau,.24,m);t.glanz=mix(t.glanz,1.25,m);
          }else{
            float kn=vn(p.xy*vec2(120.,46.));sch=mix(1.,sch,.55);w=vec3(.86,.535,.415)*(.94+.11*kn);nn=normalize(n+vec3(gq*(1.-rund)*.8+(kn-.5)*.10,0.));w*=.70+.30*rund;t.rau=mix(t.rau,.44,m);
          }
          w*=sch;w=mix(w,vec3(.72,.55,.37)*(.60+.22*gq.x),wand);nn=normalize(mix(nn,vec3(-gq*.9,.45),wand));
          t.farbe=mix(t.farbe,w,m);t.n=normalize(mix(t.n,nn,m));
        }
        return t;
      }`)
      .replace('#include <clearcoat_normal_fragment_maps>', `#include <clearcoat_normal_fragment_maps>
      vec3 gebacken=vLicht.rgb*vLicht.rgb*uLicht; float ao=vLicht.a; float lack=1.; vec3 nahglanz=vec3(0.); float nahteil=0.; vec3 innenFarbe=vec3(0.); float innenTeil=0.;
      vec3 strahl=normalize(vOrt-uKamera); vec3 ort=vOrt; vec3 wn=normalize(vNorm); bool rein=false; float px=uPx*distance(vOrt,uKamera);
      if(ort.z>uSchnitt&&ort.y>uOben)discard; // der abgetragene Teil
      if(gl_FrontFacing){
        if(uHohl>.01&&ort.y>1.0){
          if(leer(ort)<-.002)rein=true;
          else{ float F=hohlform(ort),A=uBohr<1.7?zugang(ort):9.;float k=min(F,A);
            if(k<px){gebacken*=mix(vec3(1.),vec3(.985,.968,.935)*(.99+.02*vn(ort.xz*120.)),smoothstep(px,-px,k));gebacken*=1.-.13*smoothstep(.0035+px,.0,abs(k));} }
        }
        if(!rein){
          float hals=ort.y-zement(ort),wz=smoothstep(.030,-.022,hals+.012*(vn(ort.xz*22.)-.5)),nah=smoothstep(.0042,.0012,px);lack=1.-.72*wz;
          float dick=smoothstep(.02,.115,kern(ort)); // dünner Schmelz lässt das Dentin warm durchscheinen, dicker wirkt kühl und tief
          gebacken*=mix(mix(vec3(1.0,.965,.90),vec3(.975,.99,1.0),dick),vec3(.95,.865,.735)*(.90+.12*vn(vec2(ort.x*26.+ort.z*26.,ort.y*7.))+.08*vn3(ort*vec3(60.,24.,60.))),wz);
          gebacken*=.955+.085*vn3(ort*vec3(9.,3.5,9.));
          vec3 dn=v33(ort*5.)*.10;
          dn+=v33(ort*15.)*.022*nah;
          dn+=v33(ort*vec3(95.,38.,95.))*.055*nah*mix(.16,1.,wz);
          float oben=uNah*smoothstep(1.20,1.36,ort.y);
          nahteil=oben;lack*=1.-.88*oben;if(oben>.004)makro(ort,strahl,px,oben,wn,dn,gebacken,ao,nahglanz);
          wn=normalize(wn+dn);
          normal=normalize((viewMatrix*vec4(wn,0.)).xyz);
          #ifdef USE_CLEARCOAT
            clearcoatNormal=normal;
          #endif
        }
      }else{
        // Rückseite sichtbar = der Strahl trat durch die Schnittfläche ein: vorn (z) oder oben (y), was zuerst kommt
        float tz=(uSchnitt-uKamera.z)/strahl.z,ty=strahl.y<0.?(uOben-uKamera.y)/strahl.y:1e5;if(tz<0.)tz=1e5;
        bool deckel=ty<tz&&uKamera.y>uOben;float tt=deckel?ty:tz;if(tt>1e4||uOben>1.75)discard;
        ort=uKamera+strahl*tt;vec3 sn=deckel?vec3(0.,1.,0.):vec3(0.,0.,1.);
        if(leer(ort,deckel?pulpa(ort):feld(ort.xy).z)<-.0008)rein=true;
        else{Teil t=innen(ort,sn,!deckel,strahl,px);innenFarbe=t.farbe;wn=t.n;roughnessFactor=t.rau;innenTeil=1.;lack=.55*t.glanz;
          ao=(.80+.20*smoothstep(-.34,.15,ort.y))*(1.03-.13*smoothstep(-.45,.60,ort.x-.25*(ort.y-.8)));}
      }
      if(rein){ // im leeren Hohlraum bis zur Wand weiterlaufen
        vec3 q=ort;float weg=0.;
        for(int i=0;i<30;i++){float d=-leer(q);if(d<.0012)break;float w=max(d*.8,.003);q+=strahl*w;weg+=w;}
        if(q.z>uSchnitt+.002&&q.y>uOben)discard;
        const float e=.004;const vec2 k=vec2(1.,-1.);
        vec3 g=-normalize(k.xyy*leer(q+k.xyy*e)+k.yyx*leer(q+k.yyx*e)+k.yxy*leer(q+k.yxy*e)+k.xxx*leer(q+k.xxx*e)+1e-6);
        Teil t=innen(q+strahl*.004,vec3(0.,0.,1.),false,strahl,px);innenFarbe=t.farbe;wn=normalize(g+v33(q*70.)*.16);roughnessFactor=.50;innenTeil=1.;lack=.22;
        float oben=smoothstep(uBohr-.02,1.5,q.y),vor=uSchnitt-q.z;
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
      outgoingLight=totalDiffuse*ao*mix(vec3(1.),vec3(1.04,.99,.92),1.-ao)+gebacken+totalSpecular*verd*(1.-.7*nahteil)*mix(.85,1.,smoothstep(0.,.30,abs(dot(normal,normalize(vViewPosition)))));
      #ifdef USE_CLEARCOAT
        float rk=min(Fcc.x,.17)/max(Fcc.x,1e-3); // am Umriss nicht ganz zum Spiegel werden lassen, sonst zeichnet die graue Wand eine Linie um die Krone
        outgoingLight=outgoingLight*(1.-material.clearcoat*Fcc*rk)+(clearcoatSpecularDirect+clearcoatSpecularIndirect)*material.clearcoat*verd*mix(1.,rk,.35);
      #endif
      outgoingLight+=nahglanz;
      #include <opaque_fragment>
      gl_FragColor.a=kreis(-(viewMatrix*vec4((ort+vec3(0.,HUB,0.))*MASS,1.)).z);`);
  };
  return m;
}

const LEUCHT = `gl_FragColor.a=kreis(vViewPosition.z);`;
const eigene = (m, gem, kopf, form, ende, extra = {}) => { m.onBeforeCompile = (s) => {
  Object.assign(s.uniforms, gem, extra);
  s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${kopf[0]} varying vec3 vOrt; varying vec3 vNorm;`).replace('#include <begin_vertex>', `#include <begin_vertex>\n${kopf[1]} vOrt=position; vNorm=normal;`);
  s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\n${kopf[2]} uniform float uPx,uTeile; uniform vec3 uKamera; varying vec3 vOrt; varying vec3 vNorm; ${SCHARF}${RAUSCH}`)
    .replace('#include <clearcoat_normal_fragment_maps>', `#include <clearcoat_normal_fragment_maps>\nvec3 wn=normalize(vNorm);if(!gl_FrontFacing)wn=-wn;float px=uPx*distance(vOrt,uKamera);${form}\nnormal=normalize((viewMatrix*vec4(wn,0.)).xyz);`)
    .replace('#include <opaque_fragment>', `${ende}\n#include <opaque_fragment>\n${LEUCHT}`);
}; m.customProgramCacheKey = () => form + ende; return m; }; // sonst teilen sich Stahl, Blätter und Keramik ein Programm
const LICHT = ['attribute vec4 licht; varying vec4 vLicht; varying vec2 vU;', 'vLicht=licht; vU=uv;', 'varying vec4 vLicht; varying vec2 vU;'];

/* Titan: Aufbau gedreht (feine umlaufende Spuren), Gewinde sandgestrahlt und matt */
export const titanStoff = (gem, env) => eigene(new MeshStandardMaterial({ color: new Color(.63, .615, .60), roughness: .3, metalness: 1, envMap: env }), gem, ['attribute float tal; varying float vTal;', 'vTal=tal;', 'varying float vTal;'], `
  float gew=smoothstep(.665,.640,vOrt.y),nah=smoothstep(.0050,.0012,px),w=atan(vOrt.z+.975,vOrt.x+.61);
  float dreh=(vn(vec2(vOrt.y*620.,w*.6))-.5)*.30+(vn(vec2(vOrt.y*240.+3.,w*.4))-.5)*.14;
  vec3 korn=vec3(vn3(vOrt*330.),vn3(vOrt*330.+11.),vn3(vOrt*330.+23.))-.5;
  wn=normalize(wn+mix(vec3(0.,dreh*nah,0.),korn*.62*nah,gew));roughnessFactor=mix(.24+.10*vn(vec2(vOrt.y*90.,w*3.)),.52,gew);
  diffuseColor.rgb*=mix(1.,1.18+.20*vn3(vOrt*150.),gew);`, 'outgoingLight*=mix(.30,1.,smoothstep(-.06,.14,vOrt.y))*vTal;');

/* Edelstahl: poliert, am Griff gerändelt, Spiegelglas */
export const stahlStoff = (gem, env) => eigene(new MeshStandardMaterial({ color: new Color(.66, .665, .67), roughness: .15, metalness: 1, envMap: env, side: DoubleSide }), gem, LICHT, `
  float nah=smoothstep(.0075,.0020,px),g=(vU.y-.05)/.40;
  if(g>0.&&g<1.){float m=smoothstep(.145,.150,g)*smoothstep(.590,.585,g);vec2 r=vec2(vU.x*34.,g*150.);float a=sin((r.x+r.y)*3.14159),b=sin((r.x-r.y)*3.14159);wn=normalize(wn+vec3(a-b,a+b,b)*.16*m*nah);roughnessFactor+=.16*m;diffuseColor.rgb*=1.-.22*m*(1.-nah*abs(a*b));}
  else if(vU.y>.655&&vU.y<.93){float p=(vU.y-.66)/.26,m=smoothstep(.40,.41,p)*smoothstep(.66,.65,p);wn=normalize(wn+vec3(.3,0.,.3)*sin(p*420.)*m*nah);roughnessFactor+=.10*m;}
  if(vU.y>.95)roughnessFactor=.03;else wn=normalize(wn+v33(vOrt*vec3(40.,190.,40.))*.02*nah);`, '{float g=max(dot(outgoingLight,vec3(.2126,.7152,.0722)),1e-4);outgoingLight=mix(vec3(g),outgoingLight,.7)*clamp(pow(g/.50,1.15)*.80,.20,2.1);if(vU.y>.95){float q=vOrt.x*.55+vOrt.y+step(0.,vOrt.z)*.25;outgoingLight=vec3(.98,1.,1.01)*(.70+.45*smoothstep(-.1,1.15,q)+.42*smoothstep(.0,.14,fract(q*2.3+.18)-.42)*smoothstep(.44,.30,fract(q*2.3+.18)-.42));}}');

const GEB = 'outgoingLight=vLicht.rgb*vLicht.rgb*uTeile*ton+totalSpecular*';
/* Glasierte Keramik und Blätter: Licht gebacken, Glanz aus der Raumspiegelung */
export const keramikStoff = (gem, env) => eigene(new MeshStandardMaterial({ color: 0, roughness: .26, metalness: 0, envMap: env }), gem, LICHT, `
  wn=normalize(wn+v33(vOrt*vec3(5.,26.,5.))*.075);
  float ton=.965+.05*vn3(vOrt*7.);ton*=1.-.30*smoothstep(.80,.86,vn3(vOrt*46.))*vn3(vOrt*9.+3.);`, `${GEB}1.1;`);
export const blattStoff = (gem, env, breit) => eigene(new MeshStandardMaterial({ color: 0, roughness: breit ? .34 : .5, metalness: 0, envMap: env, side: DoubleSide }), gem, LICHT, `
  float nr=floor(vU.y*16.),l=fract(vU.y*16.),q=abs(vU.x-.5)*2.,h=h21(vec2(nr,3.7)),nah=smoothstep(.030,.006,px);
  float mitte=smoothstep(${breit ? '.10' : '.20'},.0,q),ad=${breit ? 'smoothstep(.16,.0,abs(fract(l*9.-q*1.5)-.5))*smoothstep(1.,.5,q)' : '0.'};
  vec3 ton=mix(vec3(.90,.94,.78),vec3(1.12,1.08,1.02),h)*(.93+.14*vn(vec2(vU.x*7.+nr,l*13.)));ton=mix(ton,vec3(${breit ? '2.1,1.75,1.7' : '1.35,1.28,1.2'}),(mitte*.75+ad*.22)*nah);
  ton*=1.-.18*smoothstep(.55,1.,l);if(nr>14.5)ton=vec3(${breit ? '1.9,1.35,1.2' : '1.2,.95,.8'});wn=normalize(wn+vec3(ad*.12,mitte*.2,0.)*nah);`, `${GEB}(gl_FrontFacing?.75:.3);`);

const VS = 'varying vec2 vUv; varying vec3 vOrt; varying float vTiefe; void main(){vUv=uv;vOrt=position;vec4 p=modelViewMatrix*vec4(position,1.);vTiefe=-p.z;gl_Position=projectionMatrix*p;}';
/* Flächen mit fertig gebackenem Licht: Wände, Tisch, Travertin */
export const bildStoff = (gem, tex, mass, schatten, pfropfen = false) => new ShaderMaterial({ side: DoubleSide,
  uniforms: { ...gem, tB: { value: tex }, uMass: { value: mass }, tSchatten: { value: schatten || null } }, vertexShader: VS, defines: { ...(schatten && { SCHATTEN: 1 }), ...(pfropfen && { PFROPFEN: pfropfen.map((q) => q.toFixed(4)).join() }) },
  fragmentShader: `uniform sampler2D tB,tSchatten; uniform float uAuf,uMass; varying vec2 vUv; varying vec3 vOrt; varying float vTiefe; ${SCHARF}
    void main(){vec3 c=texture2D(tB,vUv).rgb;c*=c;c*=uMass;
    #ifdef PFROPFEN
      vec2 pf=vOrt.xz-vec2(PFROPFEN);vec3 st=texture2D(tB,vUv+vec2(-.52,.06)/vec2(3.70,4.62)).rgb;c=mix(st*st*uMass,c,smoothstep(.27,.37,length(pf))); // Stein aus der Nachbarschaft, zum Rand hin der echte
    #endif
    #ifdef SCHATTEN
      c*=mix(1.,texture2D(tSchatten,vUv).r*2.,uAuf);
    #endif
    gl_FragColor=vec4(c,kreis(vTiefe));}`,
});

/* Abstände zu Zahnoberfläche, Dentinkörper und Pulpa in der Schnittebene als Bild */
export const FELD = `varying vec2 vUv; ${RAUSCH}${FORM} void main(){vec3 p=vec3(vec2(-.66,-.38)+vUv*vec2(1.32,2.12),.24);gl_FragColor=vec4(aussen(p)/max(length(gradAussen(p)),.3),kern(p),pulpa(p),1.);}`;
