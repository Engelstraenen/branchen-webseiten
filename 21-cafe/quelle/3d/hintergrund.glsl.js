// Unscharfer Gastraum hinter der Maschine wie in Panel 1: gerechnete weiche Flächen, kühl-warmes Dunkelgrau.
export const HINTERGRUND = /* glsl */`
vec3 lin(vec3 c){ return pow(c,vec3(2.2)); }
float feld(float x,float a,float b,float w){ return smoothstep(a-w,a+w,x)*(1.-smoothstep(b-w,b+w,x)); }
uniform float uDreh;
vec3 gastraum(vec3 d){
  float az=atan(d.x,-d.z)+uDreh, el=asin(clamp(d.y,-1.,1.));
  // links kühl, rechts wärmer und heller
  vec3 c=mix(lin(vec3(.268,.277,.280)),lin(vec3(.455,.432,.420)),smoothstep(-.42,.10,az));
  c=mix(c,lin(vec3(.262,.288,.304)),.65*smoothstep(-.02,-.22,el)*smoothstep(-.12,-.42,az));
  // dunkler Maschinenkörper, schräg angeschnitten
  float kante=-.300+.42*max(-el-.02,0.);
  c=mix(c,lin(vec3(.172,.156,.150)),.84*feld(az,kante,-.085-.10*smoothstep(-.02,-.16,el),.066)*smoothstep(-.185,-.03,el));
  c=mix(c,lin(vec3(.170,.155,.150)),.70*smoothstep(.10,.17,el)*smoothstep(-.33,-.20,az));
  // Fensterschein auf der Rückwand
  c+=vec3(.120,.106,.100)*feld(az,-.105,-.030,.034)*feld(el,-.115,.055,.045);
  c+=vec3(.060,.055,.052)*feld(az,.085,.30,.05)*feld(el,-.20,.10,.06);
  c+=vec3(.030,.028,.027)*feld(az,-.150,-.115,.018)*smoothstep(-.02,-.12,el);
  return c;
}`;
