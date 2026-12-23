/* Sonne und Himmel nach der Uhr. Richtung Meer = +x der Suite; die Halle dreht alles um 90 Grad (Meer = -z). */
import { Vector3, Color } from 'three';
const G = Math.PI / 180, misch = (a, b, t) => a + (b - a) * t;
/* gleiche Rechnung wie in blender/bau.py */
export function sonnenstand(h, meer = 0) {
  const w = (h - 13) * 15, hoch = 46 * G, el = Math.asin(Math.max(-.3, Math.min(1, Math.sin(hoch) * Math.cos(w * G) + .02))), a = (50 + w) * G - meer;
  return new Vector3(Math.cos(el) * Math.cos(a), Math.sin(el), Math.cos(el) * Math.sin(a));
}
/* Stützwerte: Uhr, Sonne (Farbe x Stärke), Zenit, Horizont, Dunst nahe der Sonne, Lampen, Belichtung */
const T = [
  [6.0, [0, 0, 0], [0.072, 0.123, 0.29], [0.525, 0.516, 0.648], [0.34, 0.2, 0.14], 1, 4.02],
  [7.0, [2.1, 1.05, 0.5], [0.189, 0.319, 0.667], [1.085, 0.963, 0.94], [1.0, 0.55, 0.28], 0.55, 2.12],
  [8.5, [5.0, 3.7, 2.5], [0.29, 0.522, 1.044], [1.365, 1.376, 1.393], [0.7, 0.48, 0.28], 0, 1.08],
  [11.0, [7.3, 6.55, 5.5], [0.155, 0.46, 1.21], [1.38, 1.82, 2.28], [0.25, 0.22, 0.16], 0, 0.77],
  [13.0, [7.7, 7.1, 6.2], [0.125, 0.43, 1.22], [1.34, 1.86, 2.42], [0.18, 0.17, 0.14], 0, 0.736],
  [16.0, [7.0, 6.1, 4.9], [0.17, 0.47, 1.16], [1.46, 1.84, 2.22], [0.30, 0.25, 0.18], 0, 0.782],
  [16.8, [6.5, 5.45, 4.2], [0.18, 0.47, 1.12], [1.50, 1.80, 2.10], [0.32, 0.25, 0.17], 0, 0.83],
  [17.6, [4.9, 3.25, 1.85], [0.275, 0.478, 0.928], [1.505, 1.342, 1.199], [0.85, 0.5, 0.26], 0.05, 1.1],
  [18.6, [2.4, 1.1, 0.46], [0.217, 0.319, 0.638], [1.295, 0.929, 0.778], [1.05, 0.48, 0.2], 0.45, 1.84],
  [19.2, [0.0, 0.0, 0.0], [0.123, 0.181, 0.406], [0.805, 0.585, 0.616], [0.62, 0.26, 0.14], 0.9, 3.1],
  [20.0, [0, 0, 0], [0.043, 0.072, 0.181], [0.263, 0.249, 0.34], [0.16, 0.08, 0.06], 1, 5.29],];
export function tageslicht(h) {
  h = Math.max(6, Math.min(20, h)); let i = 0; while (i < T.length - 2 && h > T[i + 1][0]) i++;
  const a = T[i], b = T[i + 1], t = Math.min(1, Math.max(0, (h - a[0]) / (b[0] - a[0]))), f = k => new Color().fromArray(a[k].map((x, j) => misch(x, b[k][j], t)));
  return { sonne: f(1), zenit: f(2), horizont: f(3), dunst: f(4), lampe: misch(a[5], b[5], t), belichtung: Math.exp(misch(Math.log(a[6]), Math.log(b[6]), t)) };
}
/* Gewichte der fünf Rückstrahl-Lichtbilder (8, 10.5, 13, 15.5, 18 Uhr) */
export const STUNDEN = [8, 10.5, 13, 15.5, 18];
export function stundengewicht(h) { const g = [0, 0, 0, 0, 0]; if (h <= 8) g[0] = 1; else if (h >= 18) g[4] = 1; else { const x = (h - 8) / 2.5, i = Math.min(3, x | 0); g[i] = 1 - (x - i); g[i + 1] = x - i; } return g; }

export const GLSL = /* glsl */`
uniform vec3 uSonne,uSonneF,uZenit,uHorizont,uDunst;uniform float uBelicht,uAus,uZeit,uKontrast;uniform vec3 uWeiss;
#define KLIPP(y) if(uAus<.5&&(y)<.004)discard;
vec3 himmel(vec3 d,float rau){
 float y=max(d.y,0.),s=max(dot(normalize(vec3(d.x,d.y*.7,d.z)),normalize(vec3(uSonne.x,max(uSonne.y,0.)*.7,uSonne.z))),0.);
 float h=1.-exp(-y*mix(4.6,2.6,rau));
 vec3 c=mix(uHorizont,uZenit,h);
 c+=uDunst*(pow(s,mix(7.,3.,rau))*.55*exp(-y*3.2)+pow(s,90.)*.8*(1.-rau));
 c=mix(c,mix(uHorizont,uDunst,.06)*1.03,exp(-y*26.)*.55);
 return c;}
vec3 dunstfarbe(vec3 d){return himmel(normalize(vec3(d.x,.012,d.z)),0.);}
// Filmkurve (AgX-Näherung nach B. Wrensch), dazu etwas Zeichnung und Farbe
vec3 agx(vec3 c){const mat3 M=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);
 c=M*max(c,0.);c=clamp((log2(max(c,1e-9))+12.47393)/16.5,0.,1.);vec3 x2=c*c,x4=x2*x2;
 return 15.5*x4*x2-40.14*x4*c+31.96*x4-6.868*x2*c+.4298*x2+.1191*c-.00232;}
vec3 agxAus(vec3 c){const mat3 M=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);return M*c;}
vec4 ausgabe(vec3 c,float a){if(uAus<.5)return vec4(min(c,vec3(9.)),a);
 c=agx(c*uWeiss*uBelicht);float l=dot(c,vec3(.2126,.7152,.0722));c=pow(max(c,0.),vec3(uKontrast));l=pow(max(l,0.),uKontrast);c=l+(c-l)*1.36;c=agxAus(c);
 // AgX liefert bereits Anzeigewerte (Gamma 2,2)
 c+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.;
 return vec4(clamp(c,0.,1.),a);}
`;

/* Tiefe geteilt: Raum in der vorderen Hälfte (genau), Küste und Meer bis 90 km in der hinteren */
export const TIEFE = /* glsl */`vec4 nah(vec4 c){c.z=(c.z-c.w)*.5;return c;}vec4 fern(vec4 c){const float n=2.,f=90000.;c.z=((c.w*(f+n)-2.*f*n)/(f-n)+c.w)*.5;return c;}
`;
