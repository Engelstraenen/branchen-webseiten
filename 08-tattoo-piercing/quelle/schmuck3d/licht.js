// Eigene Studioumgebung fuer die Spiegelungen: Softbox von oben, schmale Streifen, gruener Samt von unten. Keine fremde HDR.
import { Scene, Mesh, PlaneGeometry, SphereGeometry, ShaderMaterial, BackSide, DoubleSide, Color, Vector3, PMREMGenerator } from 'three';

const flaeche = (b, h, ort, farbe, kraft, weich, ziel = [0, 0, 0]) => {
  const m = new Mesh(new PlaneGeometry(b, h), new ShaderMaterial({
    side: DoubleSide, transparent: true, depthWrite: false, toneMapped: false,
    uniforms: { f: { value: new Color(...farbe).multiplyScalar(kraft) }, w: { value: weich }, a: { value: b / h } },
    vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: 'varying vec2 v; uniform vec3 f; uniform float w, a; void main(){ vec2 d = min(v, 1. - v); float k = smoothstep(0., w, d.x * max(a, 1.)) * smoothstep(0., w, d.y * max(1. / a, 1.)); gl_FragColor = vec4(f * (.72 + .28 * v.y), k); }' }));
  m.position.set(...ort); m.up.set(0, 0, 1); m.lookAt(new Vector3(...ziel)); return m;
};

export function umgebung(renderer) {
  const s = new Scene();
  s.add(new Mesh(new SphereGeometry(20, 32, 24), new ShaderMaterial({ side: BackSide, toneMapped: false, depthWrite: false,
    vertexShader: 'varying vec3 v; void main(){ v = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `varying vec3 v; void main(){
      float o = v.z; vec3 g = mix(vec3(.012, .026, .021), vec3(.004, .007, .0065), smoothstep(-.8, .3, o));
      g += vec3(.055, .085, .062) * pow(max(dot(v, normalize(vec3(-.35, .25, -.9))), 0.), 9.);
      g += vec3(.30, .15, .065) * pow(max(dot(v, normalize(vec3(.75, .35, .55))), 0.), 5.) * .55;   // Kupferschein um die Lampe
      gl_FragColor = vec4(g, 1.); }` })));
  // Blickrichtung der Kamera ist etwa (.53, .35, -.78): rechts = (.57, -.82, 0), zur Kamera = (-.53, -.35, .78)
  s.add(flaeche(5.2, 3.4, [4.2, 3.2, 8.2], [1, .80, .56], 13, .35));            // Hauptlicht oben rechts hinten
  s.add(flaeche(1.0, 9.0, [-8.5, 5.2, 3.6], [1, .88, .74], 9, .3));             // schmaler Streifen links
  s.add(flaeche(.55, 8.0, [4.8, -8.2, 2.6], [1, .70, .42], 10, .3));            // Kupferkante rechts
  s.add(flaeche(6.5, 2.2, [-6.4, -4.6, 6.4], [.94, .95, 1], 3.2, .9));          // schwache Aufhellung hinter der Kamera
  s.add(flaeche(3.0, .5, [6.5, 5.5, -2.2], [1, .62, .34], 3.2, .25));           // Bodenkante warm
  const g = new PMREMGenerator(renderer), t = g.fromScene(s, 0, .1, 60).texture;
  g.dispose(); s.traverse(o => { o.geometry && o.geometry.dispose(); o.material && o.material.dispose(); }); return t;
}
