// Selbst gebaute Lichtumgebung (kein fremdes HDR): Gastraum mit großem Sprossenfenster.
import { Scene, Mesh, SphereGeometry, ShaderMaterial, BackSide, PlaneGeometry, MeshBasicMaterial, DoubleSide, BoxGeometry } from 'three';
import { HINTERGRUND } from './hintergrund.glsl.js';

const flaeche = (szene, b, h, x, y, z, farbe, staerke, blick = [0, 0, 0]) => {
  const m = new MeshBasicMaterial({ side: DoubleSide }); m.color.set(farbe).multiplyScalar(staerke);
  const n = new Mesh(new PlaneGeometry(b, h), m);
  n.position.set(x, y, z); n.lookAt(...blick); szene.add(n); return n;
};

export function gastraumUmgebung() {
  const s = new Scene();
  s.add(new Mesh(new SphereGeometry(60, 48, 32), new ShaderMaterial({
    side: BackSide, depthWrite: false, uniforms: { uDreh: { value: 0 } },
    vertexShader: 'varying vec3 vD; void main(){ vD=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec3 vD; ${HINTERGRUND}
      void main(){ vec3 d=normalize(vD); 
        vec3 raum=mix(lin(vec3(.20,.175,.16)),lin(vec3(.50,.47,.445)),smoothstep(-.10,.75,d.y));
        raum=mix(raum,lin(vec3(.27,.215,.175)),smoothstep(-.10,-.45,d.y));
        raum*=1.-.55*feld(d.y,-.16,.02,.05);
        gl_FragColor=vec4(mix(raum,gastraum(d),smoothstep(.15,-.25,d.z)),1.); }`
  })));
  // Sprossenfenster links vorn: vier Scheiben, unten etwas dunkler (Straße)
  for (let i = 0; i < 3; i++) {
    const w = -1.02 + i * .36, x = Math.sin(w) * 22, z = Math.cos(w) * 22;
    flaeche(s, 6.9, 9.6, x, 10.6, z, 0xfff6ee, 4.6, [0, 10.6, 0]);
    flaeche(s, 6.9, 5.4, x, 2.2, z, 0xe9e6e4, 2.3, [0, 2.2, 0]);
  }
  // Schmales Streiflicht rechts, weiche Decke, Gegenlicht hinten rechts
  flaeche(s, 1.5, 17, 20, 7, 5, 0xffe9d6, 4.2);
  flaeche(s, 4.5, 7, 15, 7, 15, 0xffdcc0, .9);
  flaeche(s, 20, 9, -2, 21, 4, 0xfff1e6, 1.25);
  flaeche(s, 2.2, 12, 11, 9, -19, 0xfff0e4, 1.6);
  // Dunkle Möbel als Kontrast in den Spiegelungen
  const dunkel = new MeshBasicMaterial({ color: 0x191512 });
  const t = new Mesh(new BoxGeometry(50, 1.2, 9), dunkel); t.position.set(0, -4.2, 17); s.add(t);
  const p = new Mesh(new BoxGeometry(3.2, 30, 1), dunkel); p.position.set(5, 4, 20); s.add(p);
  return s;
}
