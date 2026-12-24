// Brühgruppe mit eingespanntem Siebträger, Auslaufring, Griff, Gehäuse und Abtropfgitter.
import {
  Group, Mesh, MeshStandardMaterial, MeshPhysicalMaterial, CylinderGeometry, CapsuleGeometry, InstancedMesh, Matrix4, Color,
  Shape, ExtrudeGeometry, PlaneGeometry, DoubleSide
} from 'three';
import { drehteil } from './gemeinsam.js';

function gerundeterKasten(b, h, t, r) {
  const s = new Shape(), x = b / 2 - r, y = h / 2 - r;
  s.absarc(x, y, r, 0, Math.PI / 2); s.absarc(-x, y, r, Math.PI / 2, Math.PI);
  s.absarc(-x, -y, r, Math.PI, Math.PI * 1.5); s.absarc(x, -y, r, Math.PI * 1.5, Math.PI * 2);
  const f = .35;
  const g = new ExtrudeGeometry(s, { depth: t - 2 * f, bevelEnabled: true, bevelSize: f, bevelThickness: f, bevelSegments: 6, curveSegments: 10, bevelOffset: -f });
  g.translate(0, 0, -t / 2 + f);
  return g;
}

export function baueMaschine(handy, rausch) {
  const seg = handy ? 88 : 160;
  // Chrom mit feinsten Wischspuren: die Rauheit schwankt leicht
  const chrom = (rauh, farbe = 0xf2efec) => {
    const m = new MeshStandardMaterial({ color: farbe, metalness: 1, roughness: rauh });
    m.onBeforeCompile = (s) => {
      s.uniforms.tRausch = { value: rausch };
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vO;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvO=position;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vO; uniform sampler2D tRausch;')
        .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
          vec2 wz=vec2(atan(vO.x,vO.z)*1.4,vO.y*.5);
          float wi=texture2D(tRausch,wz*vec2(.35,.9)).r;
          roughnessFactor=clamp(roughnessFactor+.10*smoothstep(.52,.80,wi)+.05*texture2D(tRausch,wz*2.3).a*wi,.0,1.);`);
    };
    return m;
  };
  const teile = {};
  const wurzel = new Group();

  // Auslaufring mit Hals
  teile.auslauf = new Group();
  const ring = new Mesh(drehteil([
    [.70, 7.9], [.70, 6.94, .06], [.80, 6.80, .07], [.93, 6.80, .09], [.985, 7.02, .10], [.965, 7.70, .06], [1.055, 7.78, .07], [1.055, 7.93, .07], [.93, 8.00, .05], [.86, 8.02]
  ], seg), chrom(.035));
  ring.material.side = DoubleSide;
  teile.auslauf.add(ring);
  // Siebträgerschale mit Hals und Bajonettring
  teile.schale = new Group();
  const schale = new Mesh(drehteil([
    [.80, 7.95], [.80, 8.10, .06], [1.02, 8.40, .25], [2.70, 8.58, .55], [3.02, 9.05, .30], [3.10, 9.86, .06], [3.34, 9.92, .10], [3.38, 10.42, .10], [3.12, 10.48]
  ], seg, 12), chrom(.05));
  schale.material.side = DoubleSide;
  teile.schale.add(schale);
  // Gruppe
  teile.gruppe = new Group();
  const fuge = new Mesh(new CylinderGeometry(3.22, 3.12, .34, seg, 1, true), new MeshStandardMaterial({ color: 0x15120f, roughness: .7, metalness: .1 }));
  fuge.position.y = 10.56;
  const gruppe = new Mesh(drehteil([
    [3.10, 10.72], [3.92, 10.66, .16], [4.02, 11.05, .12], [4.02, 12.10, .20], [3.70, 12.28, .12], [3.62, 13.4]
  ], seg, 10), chrom(.06));
  const boden = new Mesh(new CylinderGeometry(3.93, 3.93, .02, seg), new MeshStandardMaterial({ color: 0x2b2624, roughness: .5, metalness: .6 }));
  boden.position.y = 10.70;
  teile.gruppe.add(fuge, gruppe, boden);
  // Zwei Bajonettnasen am Siebträger
  const nasen = new Group();
  for (const w of [-.55, Math.PI - .55]) {
    const n = new Mesh(gerundeterKasten(1.25, .42, .75, .16), chrom(.08));
    n.position.set(Math.sin(w) * 3.42, 10.18, Math.cos(w) * 3.42); n.rotation.y = w; nasen.add(n);
  }
  // Griff: Hülse aus Chrom, dunkler Griff, nach rechts vorn aus dem Bild
  const griff = new Group();
  const huelse = new Mesh(drehteil([[.02, 0], [.98, 0, .1], [.90, .5, .2], [.72, 1.7, .4], [.80, 2.6, .08], [.93, 2.66, .06], [.93, 2.92, .06], [.70, 2.98]], seg >> 1), chrom(.06));
  const holz = new Mesh(drehteil([[.70, 2.95], [.90, 3.0, .06], [1.02, 4.6, .8], [1.22, 9.2, 1.6], [1.05, 12.4, .7], [.02, 12.7]], seg >> 1),
    new MeshPhysicalMaterial({ color: 0x1c1815, roughness: .55, clearcoat: .25, clearcoatRoughness: .25 }));
  griff.add(huelse, holz);
  griff.position.set(0, 9.55, 0);
  const halter = new Group(); // Drehung um die Hochachse, dann Griff nach außen kippen
  griff.rotation.z = -Math.PI / 2 - .10; griff.position.x = 2.72;
  halter.add(griff); halter.rotation.y = -.62;
  teile.griff = halter;
  halter.position.y = 0;
  teile.schale.add(nasen, halter);
  // Gehäuse über der Gruppe
  const lack = new MeshPhysicalMaterial({ color: new Color(0x34302e), roughness: .55, metalness: .0, clearcoat: .2, clearcoatRoughness: .45 });
  const kopf = new Mesh(gerundeterKasten(26, 12, 13, 1.1), lack);
  kopf.position.set(3.5, 18.2, -1.2);
  teile.gehaeuse = kopf;
  // Abtropfgitter: gerundete Stäbe
  const stab = new CapsuleGeometry(.20, 26, 6, 14); stab.rotateX(Math.PI / 2);
  const zahl = 48, gitter = new InstancedMesh(stab, chrom(.22, 0xb9b2ac), zahl), M = new Matrix4();
  for (let i = 0; i < zahl; i++) { M.makeTranslation((i - zahl / 2 + .5) * .82, -.20, 0); gitter.setMatrixAt(i, M); }
  const wanne = new Mesh(new PlaneGeometry(60, 40), new MeshStandardMaterial({ color: 0x1d1a18, roughness: .8, metalness: .2 }));
  wanne.rotation.x = -Math.PI / 2; wanne.position.set(0, -1.6, -4);
  // Schatten des Glases und bernsteinfarbener Lichtfleck
  const schatten = (m) => {
    const vor = m.onBeforeCompile;
    m.onBeforeCompile = (s, r) => {
      vor?.call(m, s, r);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;')
        .replace('#include <project_vertex>', `#include <project_vertex>
          vec4 wo=vec4(transformed,1.);
          #ifdef USE_INSTANCING
          wo=instanceMatrix*wo;
          #endif
          vW=(modelMatrix*wo).xyz;`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;')
        .replace('#include <opaque_fragment>', `
          float sr=length(vW.xz-vec2(.25,-.1)); float ko=smoothstep(3.2,4.9,sr);
          outgoingLight*=mix(.30,1.,ko);
          outgoingLight*=mix(.55,1.,smoothstep(3.0,10.,length(vW.xz-vec2(2.4,-1.2))));
          float gg=length((vW.xz-vec2(3.6,-1.6))/vec2(2.6,1.5));
          outgoingLight+=vec3(.20,.075,.018)*exp(-gg*gg*2.2)*.8;
          #include <opaque_fragment>`);
    };
    m.customProgramCacheKey = () => 'schatten' + m.roughness;
    return m;
  };
  schatten(gitter.material); schatten(wanne.material);
  teile.tisch = new Group(); teile.tisch.add(gitter, wanne); teile.gitter = gitter;

  wurzel.add(teile.tisch, teile.auslauf, teile.schale, teile.gruppe, teile.gehaeuse);
  return { wurzel, teile };
}
