// Alle Shader des Hauses. Beleuchtung: Sonne mit Schattenkarte, Himmel mit Verdeckung aus der Höhenkarte der Fassade, abends Licht aus jedem einzelnen Fenster.
export const GEMEIN=`
uniform sampler2D uRausch,uHoehe,uLicht;uniform sampler2DShadow uSch;uniform mat4 uSchM;
uniform vec3 uSo,uSoF,uHiF,uBoF,uFroF,uAuge,uLampe,uStein,uAkzent;uniform float uN,uBel,uLin,uZeit,uSchP,uAuf;
#define PI 3.14159265
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float zsek(float a){return a<=3.||a>=15.?.5:a>=7.&&a<=11.?.9:0.;}
float hk(vec2 p,float l){return textureLod(uHoehe,(p-vec2(-44.,-3.5))/vec2(88.,44.),l).r;}
float verdeckung(vec3 p,vec3 n){
  if(p.z<-1.2)return 1.;
  vec2 q=p.xy+n.xy*.10;float z=p.z+n.z*.015,o=0.;
  o+=.55*clamp((hk(q,1.6)-z)/.16,0.,1.);
  o+=.62*clamp((hk(q+n.xy*.12,3.2)-z)/.42,0.,1.);
  vec2 d=vec2(.34,-.34);float m=(hk(q+d.xx,4.4)+hk(q+d.xy,4.4)+hk(q+d.yx,4.4)+hk(q+d.yy,4.4))*.25;
  o+=.6*clamp((m-z)/1.15,0.,1.);
  float v=exp(-1.35*o);if(abs(p.x)<6.6&&p.y<5.75&&p.z<4.9)v*=mix(.42,1.,smoothstep(1.,5.2,p.z)*smoothstep(5.6,2.,p.y));if(abs(p.x)>22.&&abs(p.x)<34.&&p.y<4.4&&p.z<4.)v*=mix(.5,1.,smoothstep(1.2,4.4,p.z));return v;}
float schatten(vec3 p,vec3 n){
  if(uSoF.r<.002)return 0.;
  vec3 q=(uSchM*vec4(p+n*.045,1.)).xyz;if(q.x<0.||q.x>1.||q.y<0.||q.y>1.||q.z>1.)return 1.;
  float s=0.,r=uSchP*1.35;q.z-=.0004;
  for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)s+=texture(uSch,vec3(q.xy+vec2(float(i),float(j))*r,q.z))*(i==0&&j==0?2.:i==0||j==0?1.25:.75);
  return s/10.;}
// Licht, das aus den Fenstern derselben Achse auf Laibung, Balkon und Gesims fällt
vec3 fensterschein(vec3 p,vec3 n){
  if(p.z<-1.2||p.z>7.)return vec3(0.);
  float a=clamp(floor(p.x/4.+9.5),1.,17.),e=(p.y-5.8)/4.1+1.,e0=clamp(floor(e),0.,5.);vec3 s=vec3(0.);
  for(int k=0;k<2;k++){float ek=k==0?e0:(fract(e)>.5?e0+1.:e0-1.);if(ek<0.||ek>5.)continue;
    vec3 L=texelFetch(uLicht,ivec2(int(a)-1,int(ek)),0).rgb;bool eg=ek<.5;
    vec3 c=vec3((a-9.)*4.,eg?2.3:5.8+(ek-1.)*4.1+1.55,zsek(a)-(eg?.85:.62)),d=c-p;d.y*=eg?.7:.8;float r2=dot(d,d)+.18;vec3 l=d/sqrt(r2);
    s+=L*(eg?1.9:.75)*max(dot(n,l)*.92+.08,0.)*max(-l.z,0.)/r2;
    // Hof auf der Wand rund um jedes erleuchtete Fenster
    vec2 h=vec2(p.x-c.x,p.y-(eg?2.6:c.y-.35));float zv=eg?.5:smoothstep(1.6,.2,p.z-zsek(a));s+=L*vec3(1.,.93,.84)*(eg?.12:.16)*exp(-h.x*h.x*.62-h.y*h.y*(eg?.16:.34))*(max(n.z,0.)*.8+.2+.35*max(-n.y,0.))*zv;}
  return s*uLampe;}
vec3 himmelslicht(vec3 n){return mix(uBoF,uHiF,n.y*.5+.5)+uFroF*max(n.z,0.);}
vec3 ausgabe(vec3 c){
  if(uLin>.5)return min(c,vec3(8.));
  c*=uBel;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));
  return c+(hash(gl_FragCoord.xy)-.5)/255.;}
`
export const HIMMEL=`
uniform sampler2D uBerg;
vec3 himmel(vec3 d){float h=max(d.y,0.);
  vec3 tag=mix(vec3(.92,.88,.80),vec3(.46,.69,.93),1.-exp(-h*5.5));tag=mix(tag,vec3(.20,.44,.80),1.-exp(-h*1.9));tag+=vec3(.55,.34,.14)*exp(-h*7.)*pow(max(dot(normalize(vec3(d.x,0.,d.z)),normalize(vec3(-.8,0.,-.6))),0.),2.)*.55;
  vec3 n=mix(vec3(.060,.092,.150),vec3(.017,.032,.074),1.-exp(-h*5.));
  vec2 w=d.xz/(abs(d.y)+.16);float c=texture2D(uRausch,w*vec2(.035,.075)+.13).r*.65+texture2D(uRausch,w*vec2(.11,.22)+.4).r*.35;c=smoothstep(.56,.86,c)*smoothstep(.015,.16,h);
  tag=mix(tag,vec3(1.0,.95,.89),c*.62);n=mix(n,vec3(.05,.065,.10),c*.45);
  return mix(tag*1.75,n,uN);}
// Berg als Kulisse 260 m hinter dem Haus
const vec4 BG=vec4(-170.,7.,340.,104.);
vec4 berg(vec2 p,float lod){vec2 u=(p-BG.xy)/BG.zw;if(u.y>.992)return vec4(0.);u.y=u.y<.04?min(.08-u.y,.6):u.y;u.x=u.x<0.?-u.x:u.x>1.?2.-u.x:u.x;
  vec4 t=texture2D(uBerg,u,lod);t.rg=mix(t.rg,texture2D(uBerg,u,lod+4.).rg,smoothstep(.22,.5,t.b));float so=t.r*t.r*1.25,hi=t.g*t.g*1.25,ferne=t.b;
  vec3 wald=mix(vec3(.038,.066,.030),vec3(.105,.125,.048),smoothstep(.06,.7,so+.3*hi));
  vec3 c=wald*(uSoF*so*1.7+uHiF*hi*1.35);
  vec3 dunst=mix(vec3(.82,.98,1.16),vec3(.042,.066,.112),uN);float f=1.-(1.-ferne*.92)*(1.-.42*exp(-max(p.y,0.)/34.));
  return vec4(mix(c,dunst,f*mix(.80,.72,uN)),t.a);}
vec3 hintergrund(vec3 auge,vec3 d,float lod){vec3 c=himmel(d);if(d.z<-.02){float t=(-260.-auge.z)/d.z;vec4 b=berg(auge.xy+d.xy*t,lod);c=mix(c,b.rgb,b.a);}return c;}
`
// ---------- gemeinsamer Punktteil: Heimatort (für Licht) und Ort in der Szene (für die Kamera) ----------
export const punkt=`
attribute vec4 ort;attribute float art;uniform vec3 uStreif[7];varying vec3 vH,vW,vN;varying float vA;
#ifdef FLUEGEL
uniform vec4 uFl;
#endif
#ifdef UV
attribute vec2 karte;varying vec2 vU;varying float vG;
#endif
#ifdef LAUB
attribute vec2 blatt;varying vec2 vB;uniform float uZeit;
#endif
#ifdef RAUM
attribute vec4 raum;varying vec4 vR;
#endif
void main(){vec3 p=position,n=normal;
#ifdef FLUEGEL
  if(abs(ort.x-uFl.x)<.5&&abs(ort.w-uFl.y)<.5&&uFl.z>.0001){float s=sign(p.x),w=uFl.z*(s>0.?1.:.94),c=cos(w),q=sin(w)*s;vec2 a=vec2(s*.684,-.408),d=vec2(p.x,p.z)-a;d=vec2(c*d.x-q*d.y,q*d.x+c*d.y);p.x=a.x+d.x;p.z=a.y+d.y;n.xz=vec2(c*n.x-q*n.z,q*n.x+c*n.z);}
#endif
#ifdef LAUB
  vB=blatt;float ws=sin(uZeit*.9+position.x*1.7+ort.x)+.6*sin(uZeit*1.7+position.z*2.3+position.y);p.xz+=ws*.012*clamp(position.y*.35,.2,2.);
#endif
#ifdef UV
  vU=karte;vG=ort.x;
#endif
#ifdef RAUM
  vR=raum;
#endif
  vH=p+ort.xyz;vW=vH+uStreif[int(ort.w+.5)];vN=n;vA=art;
  gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`
export const nurTiefe=`varying vec3 vH,vN;
#ifdef UV
varying vec2 vU;uniform sampler2D uGitter;
#endif
#ifdef LAUB
varying vec2 vB;uniform sampler2D uBlatt;
#endif
uniform float uHoeheAus;
void main(){
#ifdef UV
#ifdef LAUB
  if(texture2D(uBlatt,vU).a<.45)discard;
#else
  if(texture2D(uGitter,vU).a<.42)discard;
#endif
#endif
  gl_FragColor=vec4(vH.z,0.,0.,1.);}`
// ---------- Stein und alles Feste ----------
export const stein=GEMEIN+`
varying vec3 vH,vW,vN;varying float vA;
void main(){
  vec3 P=vH,N=normalize(vN),V=normalize(uAuge-vW);if(dot(N,V)<0.)N=-N;
  float px=length(fwidth(P))+1e-4;int A=int(vA+.5);
  if(A==4&&hash(gl_FragCoord.xy)>smoothstep(.8,2.1,distance(uAuge,vW)))discard;
  vec2 w=abs(N.z)>.6?P.xy:abs(N.x)>.6?vec2(P.z*.9+P.x*.37,P.y):P.xz;
  vec3 g=texture2D(uRausch,w*.071).rgb,m=texture2D(uRausch,w*.37+.31).rgb,f=texture2D(uRausch,w*1.9+.17).rgb;
  vec3 alb=uStein;float glanz=.0,rauh=1.,ao=verdeckung(P,N),leucht=0.,durch=0.;
  bool steinig=A<=2||A==16;
  if(steinig){
    if(A==2)alb=uStein*vec3(1.045,1.05,1.06);
    float ton=.66+.36*g.r+.18*(m.r-.5)+.10*(f.g-.5)*min(1.,.02/px);
    if(A==1){ // Quaderlagen mit Fugen
      float ch=.58,y=P.y/ch,ro=floor(y),x=w.x/1.24+.5*mod(ro,2.),bl=floor(x);vec2 d=vec2(min(fract(x),1.-fract(x))*1.24,min(fract(y),1.-fract(y))*ch);
      float k=min(1.,.03/px),fu=1.-smoothstep(.010,.018+px*.8,min(d.x,d.y)),fa=1.-smoothstep(.018,.05+px,d.y);
      ton*=.93+.13*hash(vec2(bl,ro));N=normalize(N+vec3(0.,(fract(y)<.5?-1.:1.)*fa*.45*k,0.));ton*=1.-.62*fu*k;}
    if(A==16)ton*=.93+.12*hash(vec2(floor((P.y-5.8)/.5125),floor(P.x)));
    // Regenläufer unter Vorsprüngen, Staub in Tiefen
    float vor=clamp((hk(P.xy+vec2(0.,.75),3.)-P.z)*1.6,0.,1.)+.55*clamp((hk(P.xy+vec2(0.,1.7),3.5)-P.z)*1.4,0.,1.);
    float lauf=smoothstep(.42,.86,texture2D(uRausch,vec2(w.x*.23,P.y*.035)).b*.7+m.b*.38);
    ton*=1.-.40*lauf*clamp(vor,0.,1.)-.12*clamp(vor,0.,1.)*g.r;
    alb*=ton;alb=mix(alb,alb*vec3(.90,.88,.86),(1.-ao)*.55);
    alb*=mix(vec3(1.03,1.,.96),vec3(.97,1.,1.03),m.g);
    vec3 dx=dFdx(P),dy=dFdy(P);float h=(f.g*.7+m.g*.5),bx=dFdx(h),by=dFdy(h);N=normalize(N-(dx/dot(dx,dx)*bx+dy/dot(dy,dy)*by)*.0045*min(1.,.02/px));
    if(P.y<-1.45&&P.z>18.){float na=smoothstep(-2.1,-2.75,P.y);alb*=mix(1.,.42,na);alb=mix(alb,vec3(.10,.12,.06)*(.6+m.r),na*.45);glanz=na*.3;}
  }else if(A==3){ // Mönch-Nonne-Ziegel
    float r=(P.y+P.z*.0)/.17,x=P.x/.24;if(abs(N.x)>.5)x=P.z/.24;float bo=abs(sin(x*PI)),k=min(1.,.12/px);alb=vec3(.40,.165,.098)*(.62+.55*hash(vec2(floor(x),floor(r))))*(.7+.6*g.r);alb*=mix(1.,(.55+.55*bo)*(.72+.4*fract(r)),k);N=normalize(N+vec3(cos(x*PI)*.4*k,0.,0.));
  }else if(A==4){alb=vec3(.022,.023,.024);glanz=.5;}
  else if(A==5){alb=vec3(.060,.040,.027)*(.75+.5*m.b);glanz=.35;}
  else if(A==6){vec2 q=w*vec2(1.,1.);alb=uAkzent*(.82+.35*(m.r-.5))*(.95+.1*sin(P.x*420.)*min(1.,.003/px));durch=.30;}
  else if(A==7){vec2 q=P.xz/vec2(1.2,.8);q.x+=.5*mod(floor(q.y),2.);vec2 d=min(fract(q),1.-fract(q))*vec2(1.2,.8);float k=min(1.,.03/px);alb=vec3(.60,.545,.47)*(.78+.22*hash(floor(q))+.2*(m.r-.5))*(1.-.4*k*(1.-smoothstep(.006,.014+px,min(d.x,d.y))));if(P.y<-.5)alb=vec3(.56,.50,.41)*(.8+.4*m.r)*(.85+.3*f.g);glanz=.08;}
  else if(A==8){alb=mix(vec3(.05,.105,.022),vec3(.13,.19,.05),m.r*.6+f.g*.5);}
  else if(A==9){alb=vec3(.20,.165,.12)*(.5+.9*texture2D(uRausch,vec2(w.x*1.6,w.y*.28)).b);}
  else if(A==17){alb=mix(vec3(.022,.040,.012),vec3(.020,.030,.012),uN)*(.4+1.1*f.r);ao*=mix(.6,1.,uN);}
  else if(A==11){alb=vec3(.42,.36,.30)*(.7+.5*m.r);}
  else if(A==12){alb=vec3(.86,.83,.77);durch=.1;}
  else if(A==14){alb=uStein*.42*ton_();}
  else if(A==15){alb=vec3(.27,.30,.31)*(.8+.4*g.r);glanz=.3;}
  if(A==13)leucht=1.;
  float ndl=dot(N,uSo),sh=schatten(P,N);
  vec3 E=uSoF*sh*max(ndl,0.);
  E+=himmelslicht(N)*ao;
  // Rückwurf der hellen Terrasse und Wand
  E+=uSoF*.10*ao*(.5-.5*N.y)*smoothstep(26.,0.,P.y);
  if(durch>0.)E+=uSoF*durch*sh*max(-ndl,.12);
  vec3 S=fensterschein(P,N);
  if(P.y<-.4&&N.y>.5&&P.z<18.9){float lx=abs(P.x)-5.5;lx-=9.5*clamp(floor(lx/9.5+.5),0.,6.);S+=uLampe*vec3(1.,.8,.6)*.55*exp(-(lx*lx+(P.z-16.6)*(P.z-16.6))*.16)*uN;}
  if(P.y>-.5&&P.y<6.2&&abs(P.x)<6.7&&P.z>.9&&P.z<5.4){vec3 d=vec3(clamp(floor(P.x/4.+.5),-1.,1.)*4.,3.72,2.7)-P;S+=uLampe*vec3(1.,.85,.68)*1.5*max(dot(N,normalize(d))*.9+.1,0.)/(.5+dot(d,d))*uN;}
  vec3 c=alb*(E+S);
  if(glanz>0.){vec3 H=normalize(uSo+V);float sp=pow(max(dot(N,H),0.),36.);float fr=.04+.6*pow(1.-max(dot(N,V),0.),5.);c+=glanz*(uSoF*sh*sp*.45+(uHiF*.35+uFroF*.6)*fr*ao);}
  if(leucht>0.)c=mix(vec3(.72,.68,.58)*(E*.8),vec3(1.,.62,.27)*7.,uN);
  gl_FragColor=vec4(ausgabe(c),1.);}`.replace('*ton_()','')
// ---------- Blick ins Zimmer: verfolgter Sehstrahl durch einen Raumquader ----------
export const innen=GEMEIN+`
uniform vec3 uStreif[7];uniform vec4 uFl;uniform float uEcht,uHalle;varying vec3 vH,vW;varying vec4 vR;
vec3 tonfarbe(float t){return t<.5?vec3(.050,.155,.098):t<1.5?vec3(.70,.60,.45):vec3(.42,.175,.165);}
void main(){
  vec3 P=vH,A=uAuge-(vW-vH),d=normalize(P-A);float e=floor((P.y-5.8)/4.1+1.0001);bool eg=P.y<5.;
  float ax=clamp(floor(P.x/4.+9.5),1.,17.);int zei=eg?0:P.y>26.?6:int(e);vec3 L=texelFetch(uLicht,ivec2(int(ax)-1,zei),0).rgb;
  float sd=vR.w,y0=eg?0.:P.y>26.?26.5:5.8+(e-1.)*4.1,hoch=eg?5.2:3.62;float zf=P.z;
  if(uEcht>0.&&uAuf<=0.&&!eg&&abs(P.x-uFl.x)<.9&&zei==int(uFl.y)&&hash(gl_FragCoord.xy)<uEcht*1.001)discard;
  if(uHalle>.5&&eg&&abs(P.x)<1.5)discard;
  vec3 lo=vec3(vR.x,y0,zf-(eg?9.:5.6)),hi=vec3(vR.y,y0+hoch,zf+.001);
  vec3 t3=((mix(lo,hi,step(0.,d)))-P)/d;float t=min(t3.x,min(t3.y,t3.z));vec3 Q=P+d*t;
  int seite=t==t3.z?0:t==t3.x?1:d.y>0.?2:3;vec3 n=seite==0?vec3(0.,0.,1.):seite==1?vec3(-sign(d.x),0.,0.):vec3(0.,-sign(d.y),0.);
  float nb=max(1.,floor((vR.y-vR.x)/4.6+.4)),wc=(vR.y-vR.x)/nb,lx=vR.x+(clamp(floor((Q.x-vR.x)/wc),0.,nb-1.)+.5)*wc,qy=Q.y-y0;
  vec3 wt=eg?vec3(.62,.50,.34):tonfarbe(vR.z),alb=wt;
  if(seite==2)alb=vec3(.80,.74,.64);
  if(seite==3)alb=eg?mix(vec3(.55,.50,.42),vec3(.10,.17,.13),step(.5,fract((floor(Q.x*.7+.5)+floor(Q.z*.7))*.5))*.7):mix(vec3(.23,.12,.06),vec3(.52,.42,.32),step(abs(Q.x-lx),wc*.33)*step(lo.z+1.2,Q.z));
  if(seite<2){alb=mix(alb,vec3(.74,.66,.53),step(qy,.95)*step(vR.z,1.5)*.85);alb=mix(alb,vec3(.78,.70,.56),step(hoch-.35,qy));float fe=abs(fract((seite==0?Q.x:Q.z)*.8)-.5);alb*=1.-.16*smoothstep(.40,.43,fe)*step(1.05,qy);}
  if(seite==0&&!eg){vec2 b=vec2(Q.x-lx,qy);float r=step(abs(b.x),.62)*step(abs(b.y-2.05),.46),ra=step(abs(b.x),.70)*step(abs(b.y-2.05),.54);alb=mix(alb,vec3(.50,.33,.12),ra);alb=mix(alb,mix(vec3(.10,.15,.13),vec3(.34,.42,.46),smoothstep(1.7,2.4,qy)),r);
    float kopf=step(abs(b.x),1.02)*step(qy,1.12+.16*cos(b.x*1.5));alb=mix(alb,sd<.6?vec3(.68,.58,.44):vec3(.30,.17,.09),kopf);alb=mix(alb,vec3(.86,.80,.70),step(abs(b.x),.92)*step(qy,.72));}
  // Kronleuchter und zwei Tischlampen je Raumteil
  vec3 K=vec3(lx,y0+(eg?3.4:2.72),zf-(eg?3.6:2.9)),dk=K-Q;float ek=1.55/(1.+dot(dk,dk)*.42)*(.35+.65*max(dot(n,normalize(dk)),0.));
  float el=0.;vec3 gl=vec3(0.);
  for(int s=0;s<2;s++){vec3 T=vec3(lx+(s==0?-1.45:1.45),y0+1.28,lo.z+.42),dt=T-Q;el+=.62/(.16+dot(dt,dt)*1.7);float tt=dot(T-P,d);vec3 nah=P+d*clamp(tt,0.,t)-T;float a=length(nah*vec3(1.,1.15,1.));gl+=vec3(1.,.70,.36)*(1.6*smoothstep(.24,.15,a)+.030/(a*a+.03));}
  {float tt=dot(K-P,d);vec3 nah=P+d*clamp(tt,0.,t)-K;float a=length(nah*vec3(1.,1.35,1.));float fu=.55+.45*sin(atan(nah.x,nah.y)*9.);gl+=vec3(1.,.76,.44)*(2.1*smoothstep(.40,.05,a)*fu+.05/(a*a+.05));}
  float tief=zf-Q.z;
  vec3 tagl=(uFroF*1.25+uHiF*.35)*(.30*exp(-tief*.36)+.05);
  vec3 warm=mix(vec3(1.,.72,.40)*.95,vec3(1.,.56,.20)*.46,uN);
  vec3 c=alb*(tagl+L*warm*(ek+el))+gl*L*warm*.8;
  if(eg)c=alb*(tagl+L*warm*(ek*1.9+el*.4))+gl*L*warm*.9;
  if(!eg){ // Vorhang: gerafft, dahinter leicht durchscheinend
    float tv=(-.13)/d.z;vec3 C=P+d*tv;float xc=(ax-9.)*4.,uu=(C.x-xc)/.75,v=C.y-y0;
    
    float of=mix(.50,.80,fract(sd*7.3)),rr=clamp((v-1.0)/1.75,0.,1.),raff=1.-pow(1.-rr,2.6);float kante=mix(of,.08+.22*fract(sd*3.7),raff);kante-=.10*smoothstep(1.,.1,v);
    float sch=.012+fwidth(uu);float da=smoothstep(kante-sch,kante+sch,abs(uu));float fa=abs(uu)*mix(30.,17.,raff)+raff*4.*abs(uu)+sd*9.;float fl=.5+.5*sin(fa+1.3*sin(fa*.37));
    float zu=step(.80,fract(sd*13.7));da=mix(da,1.,zu*.93);if(zu>.5)fl=.5+.5*sin(uu*34.+sin(uu*9.+sd*8.));
    vec3 st=vec3(.86,.79,.68)*(.50+.62*fl);
    vec3 cv=st*((uFroF*.8+uHiF*.28)*(.55+.2*fl)+L*warm*(.50+.42*fl)*mix(1.25,.75,abs(v-1.7)/1.7));
    c=mix(c,cv,da*.94);}
  // Kante der Laibung verschattet
  c*=.72+.28*smoothstep(0.,.35,(eg?5.:2.95)-(P.y-y0));
  gl_FragColor=vec4(ausgabe(c),1.);}`
// ---------- Glas: nur Spiegelung, additiv ----------
export const glas=GEMEIN+HIMMEL+`varying vec3 vH,vW,vN;
void main(){vec3 N=normalize(vN),V=normalize(uAuge-vW);if(dot(N,V)<0.)N=-N;vec2 w=texture2D(uRausch,vH.xy*.21).rg-.5;N=normalize(N+vec3(w*.020,0.));vec3 R=reflect(-V,N);float f=.075+.9*pow(1.-max(dot(N,V),0.),5.);
  vec3 h=himmel(normalize(vec3(R.x,abs(R.y)+.10,R.z)));float s=R.y*1.0+.02,k=.055+.05*sin(R.x*5.+1.)+.03*sin(R.x*13.);h=mix(mix(vec3(.13,.17,.16),vec3(.012,.02,.034),uN),h,smoothstep(k-.015,k+.02,s));
  vec3 H=normalize(uSo+V);float sp=pow(max(dot(N,H),0.),420.)*schatten(vH,vec3(0.,0.,1.));
  gl_FragColor=vec4(ausgabe(h*f*1.35+uSoF*sp*3.)*(uLin>.5?1.:.95),.0);}`
// ---------- Gitter ----------
export const gitter=GEMEIN+`uniform sampler2D uGitter;varying vec3 vH,vW,vN;varying vec2 vU;varying float vG;
void main(){vec4 t=texture2D(uGitter,vU);float a=t.a;a=clamp(a*1.12,0.,1.)*smoothstep(.8,2.1,distance(uAuge,vW));if(a<.015)discard;vec3 N=normalize(vN+vec3(t.r-.5,t.g-.5,0.)*1.6);vec3 V=normalize(uAuge-vW);if(dot(vN,V)<0.)N=-N;
  float sh=schatten(vH,normalize(vN));vec3 E=uSoF*sh*max(dot(N,uSo),0.)+himmelslicht(N)*.8+fensterschein(vH,-normalize(vN))*.25;vec3 H=normalize(uSo+V);
  vec3 c=vec3(.024,.026,.027)*E+uSoF*sh*pow(max(dot(N,H),0.),22.)*.07+(uHiF*.35+uFroF*.4)*.012;gl_FragColor=vec4(ausgabe(c)*a,a);}`
// ---------- Laub ----------
export const laub=GEMEIN+`uniform sampler2D uBlatt;varying vec3 vH,vW,vN;varying vec2 vU,vB;
void main(){vec4 t=texture2D(uBlatt,vU);float a=t.a;a=clamp((a-.45)/max(fwidth(a),.08)+.5,0.,1.);if(a<.04)discard;
  vec3 N=normalize(vN);float sh=schatten(vH,N),nl=dot(N,uSo);float tief=vB.x;vec3 alb=mix(vec3(.026,.050,.017),vec3(.082,.110,.034),vB.y*.7+t.r*.4);
  vec3 E=uSoF*sh*(max(nl*.8+.2,0.)*(.35+.65*tief))+uSoF*sh*vec3(.55,.75,.2)*max(-nl,0.)*.25+himmelslicht(N)*(.18+.82*tief)*mix(1.,.55,uN);
  vec3 S=fensterschein(vec3(vH.xy,min(vH.z,6.5)),vec3(0.,0.,-1.))*.35;
  gl_FragColor=vec4(ausgabe(alb*(E+S)*(.75+.5*t.r)),a);}`
// ---------- See ----------
export const seePunkt=`varying vec3 vW;void main(){vW=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`
export const see=GEMEIN+HIMMEL+`uniform sampler2D uSpiegel;varying vec3 vW;
vec3 bild(vec3 P,vec3 R,float l){ // was der gespiegelte Strahl trifft
  float tk=(19.-P.z)/R.z;float yk=P.y+R.y*tk;if(yk<-1.44){vec3 g=uStein*.55*(himmelslicht(vec3(0.,0.,1.))+uSoF*.45)*mix(.45,1.,smoothstep(-2.9,-2.,yk));return g;}
  float t=(2.-P.z)/R.z;vec2 q=P.xy+R.xy*t,u=(q-vec2(-46.,-3.5))/vec2(92.,46.);vec3 h=hintergrund(P,R,l*.6);
  if(u.x>0.&&u.x<1.&&u.y<1.&&u.y>0.){vec4 s=texture2D(uSpiegel,u,l);h=h*(1.-min(s.a,1.))+s.rgb;}return h;}
void main(){vec3 P=vW,V=P-uAuge;float D=length(V);V/=D;vec2 q=P.xz;float z=uZeit;
  vec2 a=texture2D(uRausch,q*vec2(.045,.10)+vec2(z*.006,z*.013)).rg-.5,b=texture2D(uRausch,q*vec2(.13,.31)+vec2(-z*.012,z*.021)+.37).rg-.5,c=texture2D(uRausch,q*vec2(.42,1.05)+vec2(z*.03,z*.05)+.7).rg-.5;
  float fern=smoothstep(150.,30.,D);vec2 s=a*.060+b*.105+c*.105*fern;s.x*=.30;
  vec3 N=normalize(vec3(s.x,1.,s.y));float co=max(dot(N,-V),.02),F=.02+.98*pow(1.-co,5.);F=min(F,.86);
  vec3 r=vec3(0.);float sum=0.;
  for(int i=0;i<5;i++){float k=float(i)/4.;vec3 n2=normalize(vec3(s.x*(1.+k*.5),1.,s.y*(1.+k)+(k-.18)*.045));vec3 R=reflect(V,n2);R.y=max(R.y,.012);float w=1.-.55*k;r+=bild(P,R,1.2+2.2*k)*w;sum+=w;}
  r/=sum;vec3 tief=mix(vec3(.022,.085,.105),vec3(.004,.009,.016),uN)*(uHiF+uSoF*.35)*mix(1.,3.,uN);
  r*=mix(vec3(.80,.88,.94),vec3(1.),uN);vec3 col=mix(tief,r,min(F*mix(1.18,1.,uN),.9));
  vec3 H=normalize(uSo-V);float gli=pow(max(dot(normalize(vec3(s.x*2.2,1.,s.y*2.2)),H),0.),260.);col+=uSoF*gli*.9;
  gl_FragColor=vec4(ausgabe(col),1.);}`
// ---------- Hintergrund ----------
export const wandPunkt=`varying vec2 vS;void main(){vS=position.xy;gl_Position=vec4(position.xy,.99999,1.);}`
export const wand=GEMEIN+HIMMEL+`uniform vec4 uBild;uniform float uAbst;varying vec2 vS;
void main(){vec3 d=normalize(vec3(uBild.xy+vS*uBild.zw-uAuge.xy,-uAbst));gl_FragColor=vec4(ausgabe(hintergrund(uAuge,d,0.)),1.);}`
// ---------- Schein: Lichthöfe um Laternen und Fenster, Dorflichter ----------
export const scheinPunkt=`attribute vec4 ort;attribute vec4 farbe;uniform vec3 uStreif[7];varying vec2 vU;varying vec4 vF;varying float vE;void main(){vU=position.xy;vF=farbe;vE=ort.w;vec3 p=ort.xyz+vec3(position.xy*farbe.a,0.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`
export const schein=GEMEIN+`varying vec2 vU;varying vec4 vF;varying float vE;void main(){float r=length(vU);if(r>1.)discard;float a=pow(1.-r,2.6);vec3 c=vF.rgb*a*uN*(1.-uAuf);gl_FragColor=vec4(uLin>.5?c:c*.8,0.);}`
// ---------- echter Vorhang am gewählten Fenster ----------
export const vorhangPunkt=`uniform vec4 uZiel;uniform float uZeit,uWind;varying vec3 vH,vW,vN;varying vec2 vU;
vec3 tuch(vec2 u,float s){float v=1.-u.y,raff=smoothstep(.15,.62,v)*(1.-.45*smoothstep(.66,1.,v));float of=smoothstep(.05,.57,uWind);float b=mix(mix(.60,.24,raff),mix(.30,.15,raff),of),x=.74-(1.-u.x)*b;
  float w=uWind*pow(v,1.3);x-=w*(.10+.07*sin(uZeit*1.1+s))*(1.-u.x)*1.2;float z=-.17+.030*sin(u.x*30.+v*2.)*(1.-.35*raff)-w*(.34+.16*sin(uZeit*1.35+u.x*2.4+v*3.4+s*2.))*(.35+1.-u.x);
  return vec3(s*x,.16+2.72*u.y,z-.28);}
void main(){float s=position.z;vec2 u=position.xy;vec3 p=tuch(u,s),a=tuch(u+vec2(.012,0.),s)-p,b=tuch(u+vec2(0.,.012),s)-p;vN=normalize(cross(a,b))*s;vU=u;vH=p+uZiel.xyz;vW=vH;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`
export const vorhang=GEMEIN+`uniform float uEcht;varying vec3 vH,vW,vN;varying vec2 vU;uniform vec4 uZiel;
void main(){if(hash(gl_FragCoord.xy)>=uEcht*1.001)discard;vec3 N=normalize(vN);if(N.z<0.)N=-N;float a=clamp(floor(vH.x/4.+9.5),1.,17.);vec3 L=texelFetch(uLicht,ivec2(int(a)-1,int(uZiel.w)),0).rgb;
  float we=.94+.06*texture2D(uRausch,vU*vec2(9.,2.)).g;vec3 alb=vec3(.88,.82,.71)*we;float fa=.35+.65*pow(abs(N.z),.7);
  vec3 c=alb*((uFroF+uHiF*.4)*.75*fa+uSoF*schatten(vH,vec3(0.,0.,1.))*max(dot(N,uSo),0.)*.8+L*mix(vec3(1.,.74,.43)*.8,vec3(1.,.60,.26)*.42,uN)*(.16+.62*fa*fa));
  gl_FragColor=vec4(ausgabe(c),uZiel.w>0.?.96:0.);}`
