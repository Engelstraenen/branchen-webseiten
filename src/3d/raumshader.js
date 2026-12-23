// Zimmer: vorgerechnetes Licht (Lampen, Tageslicht) mal gezeichnete Stoffe
export const raumPunkt=`attribute vec4 platz,wesen,licht;varying vec3 vL,vN,vW;varying vec2 vB;varying float vA;varying vec4 vX;
void main(){vL=position;vec3 p=vec3(platz.x+platz.w*position.x,platz.y+position.y,platz.z+position.z);vN=vec3(normal.x*platz.w,normal.yz);vB=licht.xy/255.;vA=licht.z;vX=wesen;vW=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`
export const raumFlaeche=`varying vec3 vL,vN,vW;varying vec2 vB;varying float vA;varying vec4 vX;
float linie(float x,float b,float px){return 1.-smoothstep(b,b+px,abs(x));}
// Damast: ineinandergreifende Rauten mit Palmette
float damast(vec2 p,float px){p*=vec2(2.9,1.75);px*=2.6;vec2 a=p-floor(p+.5),b=p-floor(p)-.5;vec2 q=abs(a.x)+abs(a.y)<abs(b.x)+abs(b.y)?a:b;float s=abs(q.x)+abs(q.y);q.x=abs(q.x);float w=atan(q.x,q.y+.05),l=length(q*vec2(1.2,1.));
  float e=.018+px,bl=.185+.075*cos(w*5.)+.055*cos(w*2.),f=smoothstep(-e,e,bl-l)-.75*smoothstep(-e,e,.085+.03*cos(w*4.)-l);float ra=smoothstep(.435-e,.435+e,s)*(1.-smoothstep(.465-e,.465+e,s));float k=smoothstep(.055+e,.055-e,length(q-vec2(.0,.40)))+smoothstep(.045+e,.045-e,length(q-vec2(.36,.0)));return clamp(f+ra*.7+k,0.,1.)*clamp(1.4-px*3.,0.,1.);}
void main(){vec3 N=normalize(vN),V=normalize(uAuge-vW);if(dot(N,V)<0.)N=-N;vec3 P=vL;int A=int(vA+.5);float ton=vX.x,sd=vX.y,px=length(fwidth(P))+1e-4;
  vec2 w=abs(N.z)>.6?P.xy:abs(N.x)>.6?P.zy:P.xz;vec3 g=texture2D(uRausch,w*.21+sd).rgb,m=texture2D(uRausch,w*1.1+.3).rgb;
  vec3 L=texelFetch(uLicht,ivec2(int(vX.w)-1,int(vX.z)),0).rgb;L=L*.9+vec3(.10,.105,.12);
  vec3 creme=vec3(.70,.60,.46),alb=vec3(.7);float glanz=.03,rauh=24.,leucht=0.;vec3 gluh=vec3(0.);
  bool gr=ton<.5,ha=ton>2.5,ro=ton>1.5&&!ha;
  if(A==0){float d=damast(w,px*1.6);alb=gr?mix(vec3(.026,.078,.050),vec3(.042,.112,.071),d):ro?mix(mix(vec3(.37,.190,.180),vec3(.47,.275,.250),d),mix(vec3(.235,.092,.098),vec3(.34,.168,.162),d),uN):mix(vec3(.66,.56,.42),vec3(.73,.64,.50),d*.8);alb*=.92+.16*g.r;glanz=gr||ro?.05*d:.02;}
  else if(A==1){alb=gr?vec3(.030,.082,.055):creme*1.04;if(gr&&P.y>${(3.65-.42).toFixed(2)})alb=creme*1.05;alb*=.95+.1*g.r;glanz=.05;}
  else if(A==13)alb=vec3(.76,.68,.55)*(.96+.08*g.r);
  else if(A==2){ // Fischgrät
    vec2 q=mat2(.7071,-.7071,.7071,.7071)*P.xz/.115;vec2 c=floor(q);float z=mod(c.x-c.y,10.),l;vec2 f=fract(q);float quer=step(5.,mod(c.x+c.y*1.,10.));
    float id=quer>.5?hash(vec2(c.y,floor((q.x+c.y)/5.))):hash(vec2(c.x+71.,floor((q.y-c.x)/5.)));float e=quer>.5?min(f.y,1.-f.y):min(f.x,1.-f.x);
    float ma=texture2D(uRausch,(quer>.5?q.xy*vec2(.03,.35):q.yx*vec2(.03,.35))+id).b;alb=vec3(.25,.125,.058)*(.62+.6*id)*(.72+.6*ma);alb*=1.-.5*(1.-smoothstep(.02,.07+px*6.,e))*min(1.,.02/px);glanz=.16;rauh=60.;}
  else if(A==3){vec2 q=abs(fract(P.xz*2.6)-.5);float r=linie(length(q)-.33,.022,.02+px*4.)+linie(q.x-q.y,.014,.02+px*4.)*.6+smoothstep(.13+px*3.,.10,q.x+q.y);vec3 gb=gr?vec3(.40,.38,.26):ro?vec3(.50,.36,.29):vec3(.50,.44,.35);alb=mix(gb,gb*vec3(.66,.60,.55),clamp(r,0.,1.)*.75);if(ha){float x=abs(P.x);alb=P.z<-8.&&x<1.2?mix(vec3(.030,.105,.070),vec3(.45,.31,.12),linie(x-.93,.022,.02+px*2.)+.0):mix(vec3(.040,.115,.080),vec3(.42,.36,.24),clamp(linie(length(P.xz-vec2(0.,-4.9))-1.75,.05,.02+px)+damast(P.xz*1.2,px)*.35,0.,1.));}alb*=.86+.25*m.g;glanz=0.;}
  else if(A==4){float ma=texture2D(uRausch,abs(N.y)>.6?P.xz*vec2(.6,3.2):w*vec2(2.6,.5)).b;alb=mix(vec3(.060,.026,.014),vec3(.155,.070,.034),ma);glanz=.14;rauh=70.;}
  else if(A==5){alb=vec3(.62,.40,.15);glanz=.75;rauh=26.;}
  else if(A==6){alb=vec3(.84,.79,.70)*(.93+.12*m.g);glanz=0.;}
  else if(A==7){alb=ha?vec3(.040,.115,.080):gr?vec3(.60,.50,.35):ro?(sd<.5?vec3(.62,.50,.38):vec3(.34,.155,.150)):(sd<.5?vec3(.055,.135,.10):vec3(.50,.39,.27));alb*=.86+.25*m.g;glanz=.02;}
  else if(A==8){leucht=1.;float h=fract(P.y*0.);gluh=vec3(1.,.64,.29)*(.60+.12*g.r)*(.62+.5*pow(abs(dot(N,V)),1.4));alb=vec3(.20,.15,.09);}
  else if(A==9){leucht=1.;float fu=hash(floor(P.xy*37.)+floor(P.z*31.));gluh=vec3(1.,.74,.42)*(.10+.9*pow(fu,5.)*pow(abs(dot(N,V)),3.));alb=vec3(.40,.38,.34);glanz=.5;}
  else if(A==10){ // Seelandschaft in Öl
    vec2 q=w*vec2(1.,1.);float k=floor(sd*7.)+(abs(N.x)>.6?2.:0.)+(ha?1.5*sign(P.x)+floor(P.z/3.):0.);float hz=(ha?(P.z<-11.?3.05:2.55):2.10)+.10*sin(k*2.1);float be=hz+.10+.16*sin(w.x*3.1+k)+.07*sin(w.x*8.3+k*3.);vec3 hi=mix(vec3(.62,.52,.36),vec3(.24,.32,.36),smoothstep(hz,hz+.6,w.y+.14*m.r));vec3 bg=mix(vec3(.10,.14,.13),vec3(.18,.22,.20),m.r);vec3 wa=mix(vec3(.30,.30,.25),vec3(.07,.12,.13),smoothstep(hz,hz-.5,w.y+.1*(m.g-.5)));alb=w.y>hz?mix(bg,hi,smoothstep(-.02,.03,w.y-be)):wa;alb*=.75+.5*m.g;glanz=.10;}
  else if(A==11){float a=texture2D(uRausch,w*.33+g.rg*.35).r;float ad=pow(1.-abs(a*2.-1.),7.);alb=mix(vec3(.74,.69,.60),gr?vec3(.12,.20,.16):ro?vec3(.46,.30,.27):vec3(.45,.38,.30),ad*.55);if(N.y>.6&&P.y<.05){vec2 q=ha?P.xz/.75+vec2(.5,0.):P.xz/.45;if(ha)glanz=.5;float s=step(.5,fract((floor(q.x)+floor(q.y))*.5));alb=mix(alb,vec3(.075,.13,.10)*(.7+.8*a),s*.92);}glanz=.22;rauh=90.;}
  else if(A==12){ // Spiegel: Gegenseite mit Fenstern, dahinter der Himmel
    vec3 R=reflect(-V,N);float t=max(-P.z,.5)/max(R.z,.15);vec2 h=P.xy+R.xy*t;float fx=abs(fract(h.x/4.+.02)-.5)*4.;float fe=smoothstep(.80,.76,fx)*smoothstep(3.05,3.0,h.y)*smoothstep(.0,.05,h.y);float sp=max(linie(fx,.03,.02),linie(h.y-2.15,.04,.02));
    vec3 hi=mix(mix(vec3(.62,.66,.68),vec3(.36,.50,.68),smoothstep(.6,2.8,h.y)),mix(vec3(.060,.075,.105),vec3(.018,.032,.066),smoothstep(.6,2.8,h.y)),uN);vec3 wa=(gr?vec3(.035,.085,.055):ro?vec3(.30,.16,.14):creme*.8)*vec3(1.,.70,.42)*L*(.18+.14*smoothstep(0.,2.6,h.y));
    float vo=smoothstep(.85,.95,fx)*smoothstep(1.45,1.35,fx);wa=mix(wa,vec3(.42,.32,.20)*L*(.15+.04*sin(h.x*40.)),vo);gluh=mix(wa,hi*.75,fe*(1.-sp));gluh/=max(L,vec3(.02));alb=vec3(0.);leucht=1.;glanz=.35;rauh=200.;}
  else if(A==15){alb=vec3(.82,.79,.73);glanz=.35;rauh=90.;}
  else if(A==17){alb=(ha?vec3(.035,.105,.072):gr?vec3(.60,.52,.38):ro?mix(vec3(.44,.24,.225),vec3(.30,.115,.120),uN):vec3(.58,.48,.35))*(.90+.15*m.g);glanz=.03;}
  else if(A==18){ // Rosen und Laub: nächster Blütenkern, Blätter als Ringe
    float gr_=ha?.085:.045;vec3 z=P/gr_,zi=floor(z);float be=9.,bi=0.;vec3 bk=vec3(0.);for(int i=0;i<27;i++){vec3 o=vec3(mod(float(i),3.),mod(floor(float(i)/3.),3.),floor(float(i)/9.))-1.;vec3 c=zi+o;float h1=hash(c.xy+c.z*7.1),h2=hash(c.yz+c.x*3.7),h3=hash(c.zx+c.y*5.3);vec3 k=c+vec3(h1,h2,h3);float d=distance(z,k);if(d<be){be=d;bi=h1;bk=z-k;}}
    float ringe=.5+.5*sin(be*16.+atan(bk.y,bk.x)*2.);alb=bi<.34?mix(vec3(.035,.085,.030),vec3(.075,.15,.05),ringe):mix(bi<.72?vec3(.74,.67,.57):vec3(.60,.27,.26),vec3(.40,.17,.16),(1.-ringe)*.35);alb*=1.15-.75*be*be;}
  // Licht
  float la=vB.x*vB.x*3.,ta=vB.y*vB.y;vec3 warm=mix(vec3(1.,.66,.36)*1.02,vec3(1.,.655,.355)*.80,uN);
  float offen=mix(.42,1.,uAuf)*(ha?.35:1.);vec3 tag=(uFroF*1.5+uHiF*.75)*ta*offen*mix(vec3(1.),vec3(.62,.48,.40),uN);
  if(ha&&(A<2||A==5||A==11)&&P.y>1.){vec2 q=P.z<-11.9?vec2(abs(P.x)-2.75,P.y-3.32):vec2(min(abs(P.z+4.85),abs(P.z+7.85)),P.y-2.5);float an=P.z<-11.9||abs(P.x)>5.9?1.:0.;la+=an*(2.1*exp(-dot(q*vec2(1.25,.8),q*vec2(1.25,.8))*7.)+.45*exp(-dot(q,q)*1.1));}
  float hell=mix(la/(1.+la*.30),1.55*la*la/((la+.95)*(1.+la*.22)),uN*.9);vec3 E=L*warm*hell*mix(vec3(1.),vec3(1.05,.95,.84),smoothstep(1.2,.1,la))+tag;
  if(uAuf>.001&&uSoF.r>.01&&!ha){float t=-P.z/uSo.z;vec3 h=P+uSo*t*vec3(1.,1.,1.);float so=smoothstep(0.,.14,h.y)*smoothstep(3.70,3.5,h.y)*max(dot(N,uSo),0.);so*=smoothstep(.0,.35,ta);E+=uSoF*so*.62*uAuf;}
  if(A==16){vec3 c=mix(uStein*.50*(.85+.3*g.r)*(uFroF*2.+uHiF+uSoF*.35*max(N.z,0.)),vec3(.0165,.0200,.0262)*(.8+.4*g.r)*(.55+.45*max(N.z,0.)),uN);gl_FragColor=vec4(ausgabe(c),1.);return;}
  vec3 c=alb*E;
  float fr=pow(1.-max(dot(N,V),0.),5.);vec3 H1=normalize(normalize(vec3(vW.x*0.,2.6-P.y,-2.6-P.z))+V);c+=glanz*(L*warm*(.55*pow(max(dot(N,H1),0.),rauh)+.35*fr)*min(la+.2,1.6)+tag*(.25+fr)*.6);if(A==5)c+=vec3(.62,.40,.15)*L*warm*.10*pow(max(N.y*.5+.5,0.),2.);
  if(leucht>.5)c+=gluh*L*mix(1.,.80,uN);
  gl_FragColor=vec4(ausgabe(c),1.);}`
