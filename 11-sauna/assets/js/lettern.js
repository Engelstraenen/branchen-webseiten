/*
 * „Gebaut / werden sie / nebenan.“ als Holzlettern im Gang. Zwei Zeilen hängen an Traversen, die dritte steht auf dem Boden.
 * Alles hängt nur vom Stand u ab: Die oberen Zeilen schwingen von der Decke herab, die unteren Buchstaben richten sich auf.
 * Geht man weiter, heben sich die oberen Zeilen wieder und die untere geht auf wie eine zweiflügelige Tür.
 */
import * as T from '../vendor/three-halle-r188.min.js';
import { LETTERN as Z } from './hallenweg.js?v=7';

/* Querformat: drei Zeilen aus einer Schriftgröße. Hochformat: jede Zeile auf volle Breite gesetzt. */
const SATZ = {
  quer: { links: -3.1, breit: 5, stange: 3.7, traverse: [-3.4, 2.35], staebe: [-1.9, 0.2, 2.3], reihen: [{ zeile: 0, y: 2.55, z: Z + 0.02, ab_u: 3.36 }, { zeile: 1, y: 1.3, z: Z - 0.17, ab_u: 3.5 }, { zeile: 2, y: 0, z: Z, ab_u: 3.6 }] },
  hoch: { links: -1.725, breit: 2.25, stange: 3.6, traverse: [-1.86, 0.66], staebe: [-1.4, 0.2], block: true, reihen: [{ zeile: 0, y: 1.95, z: Z + 0.02, ab_u: 3.36 }, { zeile: 1, y: 1.05, z: Z - 0.2, ab_u: 3.48 }, { zeile: 2, y: 0, z: Z, ab_u: 3.6 }] },
};
const BIEGE = 4;                                        // „nebe|nan.“: Buchstaben im linken Türflügel
const ZU = (87 * Math.PI) / 180;
const klemme = (x) => Math.min(1, Math.max(0, x));
const weich = (x) => x * x * (3 - 2 * x);
/* Ausschwingen: kommt an, schwingt ein Mal leicht durch und steht. t 0…1 */
const pendel = (t) => (t >= 1 ? 0 : t < 0.62 ? 1 - weich(t / 0.62) * 1.0 : -0.075 * Math.sin(((t - 0.62) / 0.38) * Math.PI) * (1 - (t - 0.62) / 0.76));

export const ECKE = `precision highp float;
in vec4 position; in vec4 aN; in vec4 aHolz; uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform mat4 uLage[ANZAHL];
out vec3 vP; out vec3 vN; out vec3 vL; flat out vec3 vNL; flat out vec3 vArt;
void main() { mat4 m = uLage[int(aHolz.x + .5)]; vP = (m * vec4(position.xyz, 1.)).xyz; vN = mat3(m) * aN.xyz; vNL = aN.xyz; vL = vec3(position.x, position.y + aHolz.w, position.z); vArt = aHolz.xyz; gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(vP, 1.); }`;
export const STOFF = `
in vec3 vP; in vec3 vN; in vec3 vL; flat in vec3 vNL; flat in vec3 vArt; uniform sampler2D uHolz;
void main() {
  vec3 N = normalize(vN), V = normalize(uAuge - vP), R = reflect(-V, N), f;
  if (vArt.y > .5 && vArt.y < 1.5) f = vec3(.05, .048, .046);
  else {
    // verleimte Lamellen, quer über den ganzen Buchstaben; oben und unten sieht man in die Tiefe
    bool flach = abs(vNL.y) > .75; float h = flach ? vL.z + .4 : vL.y, l = h / .118 + vArt.x * .37, i = floor(l), q = l - i;
    vec2 k = vec2((vL.x + vL.z * .4) / 1.7, l / 32.); float zeile = mod(i * 3. + vArt.x * 5., 8.);
    f = textureGrad(uHolz, vec2(k.x + i * .37 + vArt.x * .21, (24. + zeile + mix(.03, .97, q)) / 32.), dFdx(k), dFdy(k)).rgb * (.9 + .32 * fract(i * .618 + vArt.x * .37));
    float w = fwidth(l) + .012; f *= 1. - .5 * smoothstep(w, 0., min(q, 1. - q));
    if (vArt.y > 1.5) f = mix(f, vec3(.386, .06, .027), .86) * 1.05;                     // der Punkt ist ziegelrot lackiert
  }
  vec3 l = vec3(.52, .48, .435) * (1. + .1 * N.z) + vec3(.5, .5, .5) * max(N.y, 0.) - vec3(.26, .24, .21) * max(-N.y, 0.) + vec3(.2, .13, .07) * max(N.x, 0.);
  l *= mix(.6, 1., smoothstep(-.02, .55, vP.y)) * mix(.86, 1.12, smoothstep(.4, 3.6, vP.y));
  l *= uTag; float nv = clamp(abs(dot(N, V)), 0., 1.), fr = .035 + .5 * pow(1. - nv, 5.); vec3 um = mix(vec3(.42, .39, .35), vec3(.95, .94, .92), smoothstep(-.4, .7, R.y)) * .55;
  schreibe(l * f * (1. - fr) + um * fr, vP.y);
}`;

export function lies(puffer) {
  const n = new Uint32Array(puffer, 0, 1)[0], kopf = JSON.parse(new TextDecoder().decode(new Uint8Array(puffer, 4, n)));
  const ecken = Object.values(kopf.glyphen).reduce((s, g) => Math.max(s, g[0] + g[1]), 0), sicht = new DataView(puffer, 4 + n);
  return { ...kopf, ort: (i, k) => sicht.getInt16(i * 12 + k * 2, true) / 20000, normale: (i, k) => sicht.getInt8(i * 12 + 8 + k), dreieck: (i) => sicht.getUint16(ecken * 12 + i * 2, true) };
}

export function baueLettern(daten, lage) {
  const { links: LINKS, breit: BREIT, stange: STANGE, traverse, staebe, block, reihen: REIHEN } = SATZ[lage], unterste = REIHEN.length - 1;
  daten.breite = Math.max(...daten.reihen.map((r) => r.breite));                       // die längste Zeile gibt im Querformat die Schriftgröße vor
  const po = [], no = [], ho = [], idx = [], teile = [];
  const quader = (nr, a, b) => {                        // Seile und Traversen
    for (let k = 0; k < 3; k++) for (const s of [0, 1]) {
      const ab = po.length / 3, u = (k + 1) % 3, v = (k + 2) % 3;
      for (const [x, y] of [[0, 0], [1, 0], [1, 1], [0, 1]]) { const p = []; p[k] = s ? b[k] : a[k]; p[u] = x ? b[u] : a[u]; p[v] = y ? b[v] : a[v]; po.push(...p); const m = [0, 0, 0]; m[k] = s ? 127 : -127; no.push(...m, 0); ho.push(nr, 1, 0, 0); }
      idx.push(...(s ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2]).map((q) => q + ab));
    }
  };
  const rand = (q, seite) => { const [ab, n] = daten.glyphen[q.z]; let x = seite * -9; for (let j = 0; j < n; j++) x = seite < 0 ? Math.min(x, daten.ort(ab + j, 0)) : Math.max(x, daten.ort(ab + j, 0)); return q.x + x; };
  REIHEN.forEach(({ zeile, ab: erst = 0, bis, y, z, ab_u }, reihe) => {
    const r = daten.reihen[zeile], zeichen = r.zeichen.slice(erst, bis), haengt = reihe < unterste, vorn = block ? rand(zeichen[0], -1) : 0;
    const em = BREIT / (block ? rand(zeichen.at(-1), 1) - vorn : daten.breite);
    zeichen.forEach((q, i) => {
      const [ab, n, iab, m] = daten.glyphen[q.z], nr = teile.length, eck = po.length / 3; let oben = 0, l = 9, re = -9;
      const dx = (q.x - vorn) * em, unten = haengt ? y - STANGE : 0, tief = haengt ? 0 : (daten.tiefe * em) / 2;   // Drehpunkt: Traverse bzw. hintere Unterkante
      for (let j = 0; j < n; j++) {
        const [a, b, c] = [0, 1, 2].map((k) => daten.ort(ab + j, k) * em); po.push(a + dx, b + unten, c + tief); no.push(daten.normale(ab + j, 0), daten.normale(ab + j, 1), daten.normale(ab + j, 2), 0);
        ho.push(nr, q.z === '.' ? 2 : 0, 0, -unten); oben = Math.max(oben, b);
      }
      for (let j = 0; j < n; j++) if (daten.ort(ab + j, 1) * em > oben - 0.05) { const a = daten.ort(ab + j, 0) * em; l = Math.min(l, a); re = Math.max(re, a); }
      for (let j = 0; j < m; j++) idx.push(daten.dreieck(iab + j) + eck);
      if (haengt) { const s = q.z === 'j' || q.z === 'i' || re - l < 0.14 ? [(l + re) / 2] : [l + 0.035, re - 0.035]; for (const x of s) quader(nr, [dx + x - 0.0035, unten + oben - 0.02, -0.0035], [dx + x + 0.0035, 0, 0.0035]); }
      teile.push({ reihe, i, ab_u, haengt, von: zeichen.length, y: haengt ? STANGE : 0, z, m: new T.Matrix4() });
    });
  });
  // Traversen: schwarzes Rohr, links in der Wand, an drei Stäben unter der Decke
  const fest = teile.length; teile.push({ m: new T.Matrix4() });
  for (const { z } of REIHEN.slice(0, unterste)) { quader(fest, [traverse[0], STANGE - 0.017, z - 0.017], [traverse[1], STANGE + 0.017, z + 0.017]); for (const x of staebe) quader(fest, [x - 0.006, STANGE, z - 0.006], [x + 0.006, 4.2, z + 0.006]); }

  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.BufferAttribute(new Float32Array(po), 3)); g.setAttribute('aN', new T.BufferAttribute(new Int8Array(no), 4, true));
  g.setAttribute('aHolz', new T.BufferAttribute(new Float32Array(ho), 4)); g.setIndex(new T.BufferAttribute(new Uint32Array(idx), 1));

  const dreh = new T.Matrix4();
  /* u → Lage aller Buchstaben. Rückgabe: wie fest die untere Zeile steht (für den Schatten am Boden) */
  function stelle(u) {
    const auf = weich(klemme((u - 4.06) / 0.27)); let steht = 0;
    for (const t of teile) {
      if (t.reihe === undefined) continue;
      const start = t.ab_u + (t.i / t.von) * 0.13, k = klemme((u - start) / 0.27);
      if (t.haengt) {
        const heben = weich(klemme((u - 4.05 - 0.02 * t.reihe) / 0.26)), a = ZU * Math.max(pendel(k), heben) + (heben ? 0 : Math.min(0, pendel(k)) * ZU);
        t.m.makeRotationX(a); t.m.setPosition(LINKS - (block ? 0 : 0.07 * t.reihe), t.y, t.z);
      } else {
        const a = (Math.PI / 2) * (pendel(k) > 0 ? pendel(k) : pendel(k) * 0.5); steht += (1 - Math.max(0, pendel(k))) / t.von;
        t.m.makeRotationX(-a); t.m.setPosition(LINKS, t.y, t.z);
        if (auf > 0) {                                  // Flügel: Drehpunkt ganz links bzw. ganz rechts
          const links = t.i < BIEGE, px = links ? LINKS : LINKS + BREIT, w = (links ? 1 : -1) * auf * 1.62;
          dreh.makeRotationY(w); dreh.setPosition(px - Math.cos(w) * px - Math.sin(w) * t.z, 0, t.z + Math.sin(w) * px - Math.cos(w) * t.z); t.m.premultiply(dreh);
        }
      }
    }
    return steht * (1 - auf);
  }
  return { geometrie: g, lagen: teile.map((t) => t.m), stelle, von: LINKS, bis: LINKS + BREIT };
}
