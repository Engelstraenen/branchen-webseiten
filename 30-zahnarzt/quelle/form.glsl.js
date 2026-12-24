// Dieselbe Zahnform wie modell/zahn.py, dazu Dentin, Pulpa, Füllung und Zugang. Werte < 0 liegen innen.
export const FORM = /* glsl */`
float smax(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return max(a,b)+h*h*k*.25;}
float smin(float a,float b,float k){return -smax(-a,-b,k);}
float hoecker(vec2 q,vec4 c){
  vec2 v=q-c.xy;float d=sqrt(dot(v,v)+c.w*c.w);vec2 u=v/d;vec2 m=-normalize(c.xy);
  float co=dot(u,m),si=u.x*m.y-u.y*m.x;float c3=4.*co*co*co-3.*co*dot(u,u);
  return c.z+c.w-d*(1.-.11*c3+.04*si);
}
float kau(vec2 q){
  float h=hoecker(q,vec4(-.275,.275,1.655,.185));
  h=smax(h,hoecker(q,vec4(.265,.285,1.615,.175)),.030);
  h=smax(h,hoecker(q,vec4(-.215,-.250,1.660,.215)),.030);
  h=smax(h,hoecker(q,vec4(.285,-.285,1.560,.180)),.030);
  vec2 a=vec2(-.205,-.255),b=vec2(.255,.290);float t=clamp(dot(q-a,b-a)/dot(b-a,b-a),0.,1.);float dl=length(q-a-t*(b-a));
  float l=1.655-.03*t-.1944*pow(max(sin(3.14159265*t),0.),.8)-1.05*(sqrt(dl*dl+.0036)-.06);
  h=smax(h,l,.05);
  h=smax(h,1.475-(sqrt((q.x+.47)*(q.x+.47)+.0049)-.07)-.28*q.y*q.y,.06);
  return smax(h,1.475-(sqrt((q.x-.47)*(q.x-.47)+.0049)-.07)-.28*q.y*q.y,.06);
}
// Kaufläche mit wählbar weichen Übergängen: großes k rundet die Fissuren zu Tälern aus
float kauWeich(vec2 q,float k){
  float h=smax(smax(hoecker(q,vec4(-.275,.275,1.655,.185)),hoecker(q,vec4(.265,.285,1.615,.175)),k),smax(hoecker(q,vec4(-.215,-.250,1.660,.215)),hoecker(q,vec4(.285,-.285,1.560,.180)),k),k);
  vec2 a=vec2(-.205,-.255),b=vec2(.255,.290);float t=clamp(dot(q-a,b-a)/dot(b-a,b-a),0.,1.);float dl=length(q-a-t*(b-a));
  h=smax(h,1.655-.03*t-.1944*pow(max(sin(3.14159265*t),0.),.8)-1.05*(sqrt(dl*dl+.0036)-.06),max(k,.05));
  h=smax(h,1.475-(sqrt((q.x+.47)*(q.x+.47)+.0049)-.07)-.28*q.y*q.y,max(k,.06));
  return smax(h,1.475-(sqrt((q.x-.47)*(q.x-.47)+.0049)-.07)-.28*q.y*q.y,max(k,.06));
}
// Achse und Halbmesser der drei Wurzeln: 0 vorn, 1 hinten (beide zur Wange), 2 zum Gaumen
vec3 achse(float t,int i){
  if(i==0)return vec3(-(.19+t*(.10+t*(.42-.37*t))),.24,.236-t*(.080+.098*t));
  if(i==1)return vec3(.195+t*(.09+t*(.36-.31*t)),.24,.222-t*(.075+.093*t));
  return vec3(.02+.03*t,-.17-t*(.40-.09*t),.262-t*(.085+.112*t));
}
float wurzel(vec3 p,int i,float y0){
  vec3 a=achse(clamp((.85-p.y)/1.19,0.,1.),i);float u=min(p.y-y0,0.);
  float d=sqrt((p.x-a.x)*(p.x-a.x)+u*u*1.12+(p.z-a.y)*(p.z-a.y))-a.z;
  return smax(d,p.y-.92,.12);
}
float aussen(vec3 p){
  float w=.385+.185*smoothstep(.70,1.19,p.y)-.080*smoothstep(1.22,1.72,p.y);
  float kerbe=.040*exp(-(p.x*p.x)/.007225)*smoothstep(.95,1.45,p.y);
  float s=(pow(pow(abs(p.x)/w,2.7)+pow(abs(p.z)/(w*1.03-kerbe),2.7),.37037)-1.)*w;
  float k=smax(s,(p.y-kau(p.xz))/1.30,.10);k=smax(k,.74-p.y,.16);
  float f=smin(smin(wurzel(p,0,-.285),wurzel(p,1,-.289),.11),wurzel(p,2,-.279),.11);
  return smin(k,f,.17);
}
vec3 gradAussen(vec3 p){const float e=.004;const vec2 k=vec2(1.,-1.);
  return (k.xyy*aussen(p+k.xyy*e)+k.yyx*aussen(p+k.yyx*e)+k.yxy*aussen(p+k.yxy*e)+k.xxx*aussen(p+k.xxx*e))/(4.*e);}
float zement(vec3 p){return .80+.16*(p.x*p.x-p.z*p.z);}
// Dentinkörper unter dem Schmelz: gleiche Form, um die Schmelzdicke kleiner, Höcker weicher (Gegenstück: kern() in modell/innen.py)
float kh(vec2 q,vec4 c){vec2 v=q-c.xy;float r=c.w+.06;return c.z-.19+r-sqrt(dot(v,v)+r*r);}
float kern(vec3 p){
  float dick=.108*(1.-exp(-max(p.y-zement(p),0.)*4.2)),w=.385+.185*smoothstep(.70,1.19,p.y)-.080*smoothstep(1.22,1.72,p.y)-dick;
  float h=smax(smax(smax(kh(p.xz,vec4(-.275,.275,1.655,.185)),kh(p.xz,vec4(.265,.285,1.615,.175)),.12),kh(p.xz,vec4(-.215,-.250,1.660,.215)),.12),kh(p.xz,vec4(.285,-.285,1.560,.180)),.12);
  float q=pow(pow(abs(p.x)/w,2.7)+pow(abs(p.z)/(w*1.03),2.7),.37037),k=smax(smax((q-1.)*w,(p.y-h)/1.25,.12),.74-p.y,.16);
  return smin(k,smin(smin(wurzel(p,0,-.285),wurzel(p,1,-.289),.11),wurzel(p,2,-.279),.11),.17);
}
float kapsel(vec3 p,vec3 a,vec3 b,float ra,float rb){vec3 v=b-a;float t=clamp(dot(p-a,v)/dot(v,v),0.,1.);return length(p-a-v*t)-mix(ra,rb,t);}
float kanal(vec3 p,int i,float y0){
  float t=clamp((.85-p.y)/1.19,0.,1.);vec3 a=achse(t,i);a.x*=mix(.66,1.,smoothstep(0.,.42,t));float u=min(p.y-y0,0.);
  float d=sqrt((p.x-a.x)*(p.x-a.x)+u*u+(p.z-a.y)*(p.z-a.y))-mix(.056,.0165,smoothstep(0.,.95,t));return smax(d,p.y-.86,.05);
}
float pulpa(vec3 p){
  vec3 q=(p-vec3(-.004,.868,.08))/vec3(.198,.112,.21);float l=pow(pow(abs(q.x),2.6)+pow(abs(q.y),2.6)+pow(abs(q.z),2.6),.38462);float k=(l-1.)*.112;
  k=smin(k,kapsel(p,vec3(-.125,.92,.20),vec3(-.188,1.085,.235),.060,.022),.10);
  k=smin(k,kapsel(p,vec3(.122,.92,.20),vec3(.178,1.055,.235),.058,.022),.10);
  k=smin(k,kapsel(p,vec3(-.10,.90,-.02),vec3(-.15,1.06,-.13),.055,.020),.09);
  return smin(smin(k,min(kanal(p,0,-.288),kanal(p,1,-.290)),.09),kanal(p,2,-.280),.07);
}
float kasten(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
`;
