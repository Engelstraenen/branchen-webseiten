// Materialien. Alle teilen denselben Zusatz: gebackenes Umgebungslicht, Fensterlicht (Sonne nur durch die Scheiben) und Dunst mit Abstand zum Motiv.
import { Color, LinearMipmapLinearFilter, MeshPhysicalMaterial, MeshStandardMaterial, RepeatWrapping, ShaderChunk, SRGBColorSpace, TextureLoader, Vector2, Vector3 } from 'three';
import { FENSTER, RAUM, SONNE } from './raum.js';

export const UV_MASS = 2048; // UV-Einheiten je Meter in geraete.bin
export const GEMEINSAM = {
  uSonneR: { value: new Vector3(...SONNE).normalize() },
  uDunst: { value: new Color('#dddbd5') },
  uDunstWeg: { value: new Vector2(6, 16) }, // Abstand, ab dem der Dunst beginnt und voll ist
  uDunstMax: { value: 0.8 },
};
export const zahl = (x) => (Number.isInteger(x) ? `${x}.` : `${x}`);

const FENSTERLICHT = /* glsl */`
uniform vec3 uSonneR;
float rand(float x, float halb, float s){ return smoothstep(-halb - s, -halb + s, x) - smoothstep(halb - s, halb + s, x); }
float fensterlicht(vec3 w){
  float t = max((${zahl(RAUM.rechts)} - w.x) / uSonneR.x, 0.);
  vec3 p = w + uSonneR * t;
  float s = .012 + t * .0135;
  float k = (p.z - (${zahl(FENSTER.start)})) / ${zahl(FENSTER.takt)}, i = clamp(floor(k + .5), 0., ${zahl(FENSTER.zahl - 1)}), dz = (k - i) * ${zahl(FENSTER.takt)};
  float h = ${zahl(FENSTER.oben)} - ${zahl(FENSTER.unten)}, dy = p.y - ${zahl((FENSTER.oben + FENSTER.unten) / 2)};
  float m = rand(dz, ${zahl(FENSTER.breit / 2)}, s) * rand(dy, h * .5, s);
  // Sprossen: 4 cm breit, werden mit dem Abstand weich
  float az = ${zahl(FENSTER.breit)} / ${zahl(FENSTER.sprossenZ)}, ay = h / ${zahl(FENSTER.sprossenY)};
  float sz = abs(fract(dz / az + .5 + ${zahl(FENSTER.sprossenZ)} * .5) - .5) * az, sy = abs(fract(dy / ay + .5 + ${zahl(FENSTER.sprossenY)} * .5) - .5) * ay;
  float tief = min(1., .022 / s) * .92;
  m *= 1. - tief * (1. - smoothstep(.02 - s * .5, .02 + s, sz));
  m *= 1. - tief * (1. - smoothstep(.02 - s * .5, .02 + s, sy));
  return m;
}`;

/* licht: true = Netz trägt aLicht; boden: eigener Text für Decke/Boden */
export function zusatz(stoff, { licht = true, ecken = '', farbe = '', vorn = '', uniforms = {} } = {}) {
  stoff.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, GEMEINSAM, uniforms);
    s.vertexShader = s.vertexShader
      .replace('#include <common>', `#include <common>\n${licht ? 'attribute float aLicht; varying float vLicht;' : ''} varying vec3 vWelt;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n${licht ? 'vLicht = aLicht;' : ''}`)
      .replace('#include <project_vertex>', `#include <project_vertex>
        vec4 weltP = vec4(transformed, 1.);
        #ifdef USE_INSTANCING
          weltP = instanceMatrix * weltP;
        #endif
        vWelt = (modelMatrix * weltP).xyz;`);
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>\n${licht ? 'varying float vLicht;' : ''} varying vec3 vWelt; uniform vec3 uDunst; uniform vec2 uDunstWeg; uniform float uDunstMax; ${FENSTERLICHT} ${ecken}`)
      .replace('#include <color_fragment>', `#include <color_fragment>\n${farbe}`)
      .replace('#include <lights_fragment_begin>', LICHT)
      .replace('#include <aomap_fragment>', `
        ${vorn || (licht ? 'float ao = clamp(vLicht, 0., 1.);' : 'float ao = 1.;')}
        reflectedLight.indirectDiffuse *= ao * mix(vec3(1.04, 1., .95), vec3(1.), ao);
        reflectedLight.indirectSpecular *= clamp(pow(saturate(dot(geometryNormal, geometryViewDir)) + ao, exp2(-16. * material.roughness - 1.)) - 1. + ao, 0., 1.);
        #ifdef USE_CLEARCOAT
          clearcoatSpecularIndirect *= ao;
        #endif`)
      .replace('#include <fog_fragment>', `
        gl_FragColor.rgb = mix(gl_FragColor.rgb, uDunst, smoothstep(uDunstWeg.x, uDunstWeg.y, distance(vWelt, cameraPosition)) * uDunstMax);`);
  };
  stoff.customProgramCacheKey = () => `${stoff.type}|${licht}|${farbe}|${vorn}|${ecken}`;
  return stoff;
}
/* wie lights_fragment_begin, die Sonne wird zusätzlich mit dem Fensterlicht malgenommen */
const LICHT = ShaderChunk.lights_fragment_begin.replace(/(getDirectionalLightInfo\( directionalLight, directLight \);)/, '$1\n directLight.color *= fensterlicht(vWelt);');
if (!LICHT.includes('fensterlicht')) throw new Error('Lichtbaustein passt nicht zur three-Version');

export async function stoffe(pfad, klein, scharf) {
  const lader = new TextureLoader();
  const hol = async (name, farbig, takt) => {
    const t = await lader.loadAsync(`${pfad}/${name}`);
    t.wrapS = t.wrapT = RepeatWrapping; t.anisotropy = scharf; t.minFilter = LinearMipmapLinearFilter;
    if (farbig) t.colorSpace = SRGBColorSpace;
    if (takt) t.repeat.set(1 / UV_MASS / takt[0], 1 / UV_MASS / takt[1]);
    return t;
  };
  const [holz, schicht, vinyl, boden, bodenN, licht] = await Promise.all([
    hol('holz.webp', true, [1, 1]), hol('schicht.webp', true, [0.3, 0.022]), hol('vinyl-n.webp', false, [0.085, 0.085]),
    hol(klein ? 'boden-m.webp' : 'boden.webp', true), hol('boden-n.webp', false), hol('boden-licht.png', false),
  ]);
  const std = (o) => zusatz(new MeshStandardMaterial(o));
  const polster = (farbe) => zusatz(new MeshPhysicalMaterial({ color: farbe, roughness: 0.52, metalness: 0, normalMap: vinyl, normalScale: new Vector2(0.34, 0.34), sheen: 0.35, sheenRoughness: 0.55, sheenColor: new Color('#8d8f94') }));
  return {
    texturen: { boden, bodenN, licht },
    netz: {
      polster: polster('#303134'), platz: polster('#303134'),
      naht: std({ color: '#1c1c1e', roughness: 0.6 }),
      holz: std({ map: holz, roughness: 0.5, metalness: 0 }),
      schicht: std({ map: schicht, roughness: 0.62 }),
      alu: std({ color: '#b9bbbd', roughness: 0.36, metalness: 1 }),
      stahl: std({ color: '#cfcfce', roughness: 0.2, metalness: 1 }),
      schwarz: std({ color: '#1d1d1f', roughness: 0.44, metalness: 0.1 }),
      gummi: std({ color: '#19191a', roughness: 0.82 }),
      schaum: std({ color: '#232325', roughness: 0.9 }),
      gurt: std({ color: '#26262a', roughness: 0.86 }),
      futter: std({ color: '#d9cfbf', roughness: 1 }),
    },
  };
}
