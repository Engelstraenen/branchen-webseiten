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
  [6.0, [0, 0, 0], [.050, .085, .20], [.30, .30, .40], [.34, .20, .14], 1, 1.75],
  [7.0, [2.1, 1.05, .50], [.13, .22, .46], [.62, .56, .58], [1.0, .55, .28], .55, .92],
  [8.5, [5.0, 3.7, 2.5], [.20, .36, .72], [.78, .80, .86], [.70, .48, .28], 0, .47],
  [11., [7.3, 6.45, 5.3], [.19, .40, .86], [.80, .95, 1.12], [.25, .22, .16], 0, .335],
  [13., [7.7, 6.95, 5.9], [.17, .39, .87], [.78, .97, 1.18], [.18, .17, .14], 0, .32],
  [16., [7.0, 5.95, 4.55], [.19, .39, .80], [.84, .93, 1.04], [.38, .30, .20], 0, .34],
  [17.6, [4.9, 3.25, 1.85], [.19, .33, .64], [.86, .78, .74], [.85, .50, .26], .05, .48],
  [18.6, [2.4, 1.10, .46], [.15, .22, .44], [.74, .54, .48], [1.05, .48, .20], .45, .80],
  [19.2, [.0, .0, .0], [.085, .125, .28], [.46, .34, .38], [.62, .26, .14], .9, 1.35],
  [20., [0, 0, 0], [.030, .050, .125], [.15, .145, .21], [.16, .08, .06], 1, 2.3]];
export function tageslicht(h) {
  h = Math.max(6, Math.min(20, h)); let i = 0; while (i < T.length - 2 && h > T[i + 1][0]) i++;
  const a = T[i], b = T[i + 1], t = Math.min(1, Math.max(0, (h - a[0]) / (b[0] - a[0]))), f = k => new Color().fromArray(a[k].map((x, j) => misch(x, b[k][j], t)));
  return { sonne: f(1), zenit: f(2), horizont: f(3), dunst: f(4), lampe: misch(a[5], b[5], t), belichtung: Math.exp(misch(Math.log(a[6]), Math.log(b[6]), t)) };
}
/* Gewichte der fünf Rückstrahl-Lichtbilder (8, 10.5, 13, 15.5, 18 Uhr) */
export const STUNDEN = [8, 10.5, 13, 15.5, 18];
export function stundengewicht(h) { const g = [0, 0, 0, 0, 0]; if (h <= 8) g[0] = 1; else if (h >= 18) g[4] = 1; else { const x = (h - 8) / 2.5, i = Math.min(3, x | 0); g[i] = 1 - (x - i); g[i + 1] = x - i; } return g; }

export const GLSL = /* glsl */`
uniform vec3 uSonne,uSonneF,uZenit,uHorizont,uDunst;uniform float uBelicht,uAus,uZeit;
vec3 himmel(vec3 d,float rau){
 float y=max(d.y,0.),s=max(dot(normalize(vec3(d.x,d.y*.7,d.z)),normalize(vec3(uSonne.x,max(uSonne.y,0.)*.7,uSonne.z))),0.);
 float h=1.-exp(-y*mix(4.6,2.6,rau));
 vec3 c=mix(uHorizont,uZenit,h);
 c+=uDunst*(pow(s,mix(7.,3.,rau))*.55*exp(-y*3.2)+pow(s,90.)*.8*(1.-rau));
 c=mix(c,mix(uHorizont,uDunst,.10)*.97,exp(-y*26.)*.55);
 return c;}
vec3 dunstfarbe(vec3 d){return himmel(normalize(vec3(d.x,.012,d.z)),0.);}
// Filmkurve (AgX-Näherung nach B. Wrensch), dazu etwas Zeichnung und Farbe
vec3 agx(vec3 c){const mat3 M=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);
 c=M*max(c,0.);c=clamp((log2(max(c,1e-9))+12.47393)/16.5,0.,1.);vec3 x2=c*c,x4=x2*x2;
 return 15.5*x4*x2-40.14*x4*c+31.96*x4-6.868*x2*c+.4298*x2+.1191*c-.00232;}
vec3 agxAus(vec3 c){const mat3 M=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);return M*c;}
vec4 ausgabe(vec3 c,float a){if(uAus<.5)return vec4(c,a);
 c=agx(c*uBelicht);float l=dot(c,vec3(.2126,.7152,.0722));c=pow(max(c,0.),vec3(1.16));c=l+(c-l)*1.22;c=agxAus(c);
 // AgX liefert bereits Anzeigewerte (Gamma 2,2)
 c+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.;
 return vec4(clamp(c,0.,1.),a);}
`;
