// Innenansicht als Schema: vier Hallen unten, drei oben auf einer Galerie. Lage der Räume ist nicht bestätigt.
import { AdditiveBlending, CanvasTexture, Color, ConeGeometry, CylinderGeometry, DoubleSide, Group, IcosahedronGeometry, Mesh, MeshBasicMaterial, PlaneGeometry, ShaderMaterial, SphereGeometry, SRGBColorSpace } from 'three';
import { Sammler, stoff, klotz, versetzt, zufall, rund, mix, leinen } from './werk.js';
import { HALLE, BODEN } from './haus.js';
import { Leute } from './figuren.js';

const Y0 = BODEN + 0.12, OG = 7.0;
export const RAEUME = [
  { id: 'latino', name: 'Latino', x: [-33.2, -19.4], z: [-5.6, 16.6], y: Y0, f: '#d4876c', leute: 40 },
  { id: 'velvet', name: 'Velvet', x: [-19, -5.2], z: [-5.6, 17.2], y: Y0, f: '#1a9e95', leute: 44 },
  { id: 'arena', name: 'Arena', x: [-4.8, 20.6], z: [-5.6, 17.2], y: Y0, f: '#3fb6c9', leute: 96 },
  { id: 'tutti', name: 'Tutti Frutti', x: [21, 34], z: [-13, 16], y: Y0, f: '#f2a33a', leute: 40 },
  { id: 'golden', name: 'Golden Club', x: [-32.6, -13.4], z: [-17.2, -6.4], y: OG, f: '#c9a44c', leute: 24, oben: true },
  { id: 'velvetog', name: 'Velvet OG', x: [-13, 1.6], z: [-17.2, -6.4], y: OG, f: '#4fb3a4', leute: 20, oben: true },
  { id: 'arenaog', name: 'Arena OG', x: [2, 20.6], z: [-17.2, -6.4], y: OG, f: '#8fd0da', leute: 24, oben: true },
];
export const kegelStoff = (farbe, takt) => new ShaderMaterial({
  transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide, uniforms: { uF: { value: new Color(farbe) }, uK: { value: 0 }, uTakt: takt, uV: { value: Math.random() * 6 } },
  vertexShader: 'varying float vH; varying vec3 vN, vB; void main(){ vH=uv.y; vec4 p=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vB=normalize(-p.xyz); gl_Position=projectionMatrix*p; }',
  fragmentShader: 'uniform vec3 uF; uniform float uK,uTakt,uV; varying float vH; varying vec3 vN, vB; void main(){ float r=pow(min(1.,abs(dot(normalize(vN),normalize(vB)))),1.6); float a=r*pow(clamp(vH,0.,1.),1.7)*uK*(.8+.2*sin(uTakt*3.1416+uV)); gl_FragColor=vec4(uF*a,a); }',
});

export function innen(uhr, klein) {
  const g = new Group(), S = new Sammler(), r = zufall(33), kegel = [], schein = [], drehen = [];
  stoff('innenWand', '#f3f1ec', '#8a8680', { roughness: 0.8 }); stoff('innenBoden', '#cfcac1', '#5d5a55', { roughness: 0.8 }); stoff('polster', '#26262b', '#1d1d21', { roughness: 0.8 }); stoff('theke', '#f7f5f0', '#b9b6b0', { roughness: 0.35 });
  stoff('gold', '#d9b45a', '#c9a44c', { roughness: 0.28, metalness: 0.7 }); stoff('kugel', '#fff8ea', '#fff3dc', { gluehen: '#fff0d2', gluehModell: 0.3, gluehNacht: 2.2 }); stoff('facette', '#ffffff', '#eaf4f8', { gluehen: '#d9f2fa', gluehModell: 0.1, gluehNacht: 1.1, flatShading: true, roughness: 0.5 });
  stoff('palme', '#6f8f5c', '#3f5a34', { roughness: 0.9 }); stoff('orange', '#f2a33a', '#f2a33a', { roughness: 0.45, gluehen: '#f2a33a', gluehModell: 0.25, gluehNacht: 0.6 });
  const umriss = versetzt(HALLE, 0.56);
  S.roh('innenBoden', klotz(umriss, 0.1, { y: BODEN, kante: 0 }));
  const personen = []; const tanz = (x0, x1, z0, z1, y, n, min = 0.92, art = 1) => { let v = 0; const hier = []; while (hier.length < n && v++ < n * 40) { const x = mix(x0, x1, r()), z = mix(z0, z1, r()); if (hier.every((p) => Math.hypot(p[0] - x, p[1] - z) > min)) hier.push([x, z, y, art, 0]); } personen.push(...hier); return hier; };

  for (const R of RAEUME) {
    const [x0, x1] = R.x, [z0, z1] = R.z, b = x1 - x0, t = z1 - z0, mx = (x0 + x1) / 2, mz = (z0 + z1) / 2, y = R.y, F = new Color(R.f);
    // Boden mit Lichtstimmung des Raums
    const k = document.createElement('canvas'); k.width = 512; k.height = Math.round(512 * t / b); const c = k.getContext('2d'); const hell = F.clone().lerp(new Color('#ffffff'), 0.42), tief = F.clone().multiplyScalar(0.62);
    c.fillStyle = '#' + tief.getHexString(); c.fillRect(0, 0, k.width, k.height); const gr = c.createRadialGradient(k.width / 2, k.height / 2, 10, k.width / 2, k.height / 2, k.width * 0.62); gr.addColorStop(0, '#' + hell.getHexString()); gr.addColorStop(0.55, '#' + F.getHexString()); gr.addColorStop(1, '#' + tief.getHexString()); c.fillStyle = gr; c.fillRect(0, 0, k.width, k.height);
    const cell = 512 / b * 1.25; c.strokeStyle = 'rgba(255,255,255,.18)'; c.lineWidth = 1.5; for (let i = 0; i < k.width; i += cell) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i, k.height); c.stroke(); } for (let i = 0; i < k.height; i += cell) { c.beginPath(); c.moveTo(0, i); c.lineTo(k.width, i); c.stroke(); }
    const tx = new CanvasTexture(k); tx.colorSpace = SRGBColorSpace; const m = stoff('boden_' + R.id, '#ffffff', '#ffffff', { map: tx, emissiveMap: tx, gluehen: '#ffffff', gluehModell: 0.16, gluehNacht: 0.62, roughness: 0.42 });
    if (R.id === 'tutti') { const p = [[21, -13], [30, -13.0], [33.9, -13], [34.3, 12.8], [30.6, 16.4], [21, 16.4]]; const f = klotz(p, 0.06, { y: y - 0.06, kante: 0 }); const a = f.attributes.position, u = f.attributes.uv; for (let i = 0; i < a.count; i++) u.setXY(i, (a.getX(i) - x0) / b, 1 - (a.getZ(i) - z0) / t); S.roh('boden_tutti', f); }
    else S.dazu('boden_' + R.id, new PlaneGeometry(b, t).rotateX(-Math.PI / 2), mx, y + 0.005, mz);
    if (R.oben) { S.kasten('innenWand', b + 0.4, 0.42, t + 0.4, mx, y - 0.44, mz, 0, 0.05); for (const dx of [-b / 2 + 0.6, 0, b / 2 - 0.6]) S.zyl('innenWand', 0.2, OG - BODEN - 0.4, mx + dx, BODEN, z1 - 0.5, 14);
      S.kasten('innenWand', b, 2.0, 0.22, mx, y, z0 + 0.1, 0, 0.04); S.kasten('glas', b - 0.3, 0.06, 0.08, mx, y + 1.02, z1 - 0.12, 0, 0.02); for (let i = 0; i <= Math.round(b / 1.6); i++) S.zyl('stahl', 0.03, 1.02, x0 + 0.15 + i * (b - 0.3) / Math.round(b / 1.6), y, z1 - 0.12, 8); S.kasten('innenWand', 0.22, 2.0, t, x0, y, mz, 0, 0.04); if (R.id === 'arenaog') S.kasten('innenWand', 0.22, 2.0, t, x1, y, mz, 0, 0.04); }
    else { const ende = R.id === 'tutti' ? 13.2 : z1; S.kasten('innenWand', 0.26, 2.5, ende - z0, x1 + 0.2, BODEN, (z0 + ende) / 2, 0, 0.04); if (R.id !== 'tutti') S.kasten('innenWand', b, 2.5, 0.2, mx, BODEN, z0 - 0.15, 0, 0.04); }
    // DJ-Pult mit LED-Wand
    const djz = z0 + 1.7, bw = Math.min(5.4, b * 0.34), led = leinen(256, 96, (q, w, h) => { q.fillStyle = '#111'; q.fillRect(0, 0, w, h); for (let i = 0; i < 26; i++) { const v = 14 + Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.61)) * 70; q.fillStyle = i % 5 === 0 ? '#ffffff' : R.f; q.fillRect(8 + i * 9.4, (h - v) / 2, 5.6, v); } });
    stoff('led_' + R.id, '#ffffff', '#ffffff', { map: led, emissiveMap: led, gluehen: '#ffffff', gluehModell: 0.04, gluehNacht: 1.8 });
    S.kasten('schwarz', bw + 0.3, 2.3, 0.16, mx, y + 0.2, z0 + 0.35, 0, 0.04); S.dazu('led_' + R.id, new PlaneGeometry(bw, 2.0), mx, y + 1.36, z0 + 0.45);
    S.kasten('innenWand', bw + 0.8, 0.28, 2.1, mx, y, djz - 0.35, 0, 0.05); S.kasten('schwarz', 2.7, 0.95, 0.75, mx, y + 0.28, djz + 0.1, 0, 0.07); S.kasten('stahl', 2.5, 0.07, 0.6, mx, y + 1.23, djz + 0.1, 0, 0.02);
    for (const s of [-1, 1]) S.kasten('schwarz', 0.9, 1.7, 0.8, mx + s * (bw / 2 + 0.9), y, djz - 0.5, 0, 0.06);
    personen.push([mx, djz - 0.62, y + 0.28, 0.8, 1]);
    // Theke an einer Seite, Lounges an der anderen
    const tl = Math.min(R.oben ? 4.6 : 9, t * 0.5), tzx = x0 + 1.5; S.kasten('theke', 0.85, 1.1, tl, tzx, y, mz + 0.8, 0, 0.12); S.kasten('schwarz', 0.98, 0.07, tl + 0.12, tzx, y + 1.1, mz + 0.8, 0, 0.03); S.kasten('polster', 0.4, 1.9, tl, x0 + 0.42, y, mz + 0.8, 0, 0.04);
    for (let i = 0; i < Math.floor(tl / 0.42); i++) S.zyl(['kugel', 'gold', 'rotLack', 'glas'][i % 4], 0.055, 0.34, x0 + 0.52, y + 1.9, mz + 0.8 - tl / 2 + 0.3 + i * 0.42, 8);
    for (let i = 0; i < Math.floor(tl / 1.25); i++) { const z = mz + 0.8 - tl / 2 + 0.7 + i * 1.25; if (r() < 0.8) personen.push([tzx + 0.98, z, y, 0, -Math.PI / 2, 1.0]); }
    personen.push([x0 + 0.92 + 0.02, mz - 0.4, y, 0, Math.PI / 2, 0.6]);
    const sofas = R.oben ? 2 : Math.floor(t / 5.2); for (let i = 0; i < sofas; i++) { const z = R.oben ? z0 + 3.4 + i * 4.2 : z0 + 4.2 + i * (t - 6.6) / Math.max(1, sofas - 1), x = x1 - 1.5; if (R.id === 'tutti' && z > 12) continue;
      S.kasten('polster', 0.6, 0.85, 2.8, x + 0.85, y, z, 0, 0.14); S.kasten('polster', 1.7, 0.42, 0.62, x + 0.2, y, z - 1.2, 0, 0.12); S.kasten('polster', 1.7, 0.42, 0.62, x + 0.2, y, z + 1.2, 0, 0.12); S.kasten('polster', 0.7, 0.42, 2.2, x + 0.5, y, z, 0, 0.1); S.zyl('theke', 0.36, 0.5, x - 0.25, y, z, 20); S.zyl('kugel', 0.07, 0.22, x - 0.25, y + 0.5, z, 10); personen.push([x - 1.05, z + 0.5, y, 0, Math.PI / 2 + 0.3, 0.8], [x - 1.05, z - 0.5, y, 0, Math.PI / 2 - 0.4, 0.4]); }
    // Tanzfläche
    tanz(x0 + 3.7, x1 - 3.6, R.oben ? z0 + 4 : z0 + 4.4, z1 - 1.2, y, klein ? Math.round(R.leute * 0.6) : R.leute);
    // Traverse und Lichtkegel
    const ty = y + (R.oben ? 3.5 : 4.6), nk = R.id === 'arena' ? 6 : 3;
    if (!R.oben) for (const zz of [mz - 2.4, mz + 4.2]) { S.kasten('stahl', b - 5, 0.09, 0.09, mx, ty, zz, 0, 0); S.kasten('stahl', b - 5, 0.09, 0.09, mx, ty + 0.34, zz, 0, 0); for (let i = 0; i < (b - 5) / 0.8; i++) S.strebe('stahl', [x0 + 2.5 + i * 0.8, ty, zz], [x0 + 2.9 + i * 0.8, ty + 0.34, zz], 0.05, 0.05); for (const s of [-1, 1]) S.zyl('stahl', 0.07, ty - y, mx + s * (b / 2 - 2.5), y, zz, 8); }
    for (let i = 0; i < nk; i++) { const h = ty - y, km = kegelStoff(R.f, uhr.takt), ke = new Mesh(new ConeGeometry(R.oben ? 1.0 : 1.5, h, 28, 1, true), km); const kx = mix(x0 + 4.4, x1 - 4.4, nk === 6 ? (i % 3) / 2 : i / 2), kz = R.oben ? mz + 0.5 : mz + (nk === 6 ? (i < 3 ? -2.4 : 4.2) : i % 2 ? 4.2 : -2.4); ke.geometry.translate(0, -h / 2, 0); ke.position.set(kx, ty, kz); ke.renderOrder = 5; g.add(ke); kegel.push(km); drehen.push([ke, i * 1.7 + x0]); if (!R.oben) S.kasten('schwarz', 0.3, 0.34, 0.3, kx, ty - 0.3, kz, 0, 0.06); }
    // Eigenheiten der Räume
    if (R.id === 'arena') { for (let i = 0; i < 5; i++) { const l = new IcosahedronGeometry(1.05, 0); l.scale(1, 0.62, 1); S.dazu('facette', l, x0 + 5 + i * 4.1, y + 5.9 + (i % 2) * 0.5, mz + (i % 2 ? 2.6 : -0.6), i); S.zyl('stahl', 0.02, 0.6, x0 + 5 + i * 4.1, y + 6.5 + (i % 2) * 0.5, mz + (i % 2 ? 2.6 : -0.6), 6); } }
    if (R.id === 'velvet') for (let i = 0; i < 7; i++) S.dazu('kugel', new SphereGeometry(0.36, 18, 12), mix(x0 + 3.4, x1 - 3.4, r()), y + 4.9 + r() * 0.8, mix(z0 + 5, z1 - 3, i / 6));
    if (R.id === 'golden') { for (const zz of [z0 + 3, z1 - 1.4]) for (const s of [-1, 1]) S.zyl('gold', 0.26, 2.5, mx + s * 5.6, y, zz, 20); }
    if (R.id === 'latino') for (const [px, pz] of [[x1 - 1.3, z1 - 1.4], [x0 + 1.5, z1 - 2]]) { S.zyl('sandstein', 0.36, 0.6, px, y, pz, 16); S.zyl('sandstein', 0.07, 2.3, px, y + 0.5, pz, 8); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283; S.strebe('palme', [px, y + 2.8, pz], [px + Math.cos(a) * 1.15, y + 2.55 + (i % 2) * 0.35, pz + Math.sin(a) * 1.15], 0.05, 0.3); } }
    if (R.id === 'tutti') { for (let i = 0; i < 9; i++) S.dazu(i % 3 === 1 ? 'rotLack' : i % 3 === 2 ? 'kugel' : 'orange', new SphereGeometry(0.42 + (i % 2) * 0.16, 20, 14), mix(x0 + 3.5, x1 - 3.5, r()), y + 4.7 + r() * 1.1, mix(z0 + 6, z1 - 4, i / 8)); }
  }
  S.netze(g);

  const leute = new Leute(personen.length, uhr, { schatten: false, grob: true, raumlicht: true }); const pr = zufall(9);
  personen.forEach(([x, z, y, art, dreh, arm], i) => { const gr = leute.kleiden(i) * 1.1; leute.setzen(i, x, y, z, art === 1 ? pr() * 6.283 : dreh, gr); leute.pose(i, art, arm ?? 0, 0); leute.beleuchten(i, RAEUME.find((R) => x >= R.x[0] - 0.5 && x <= R.x[1] + 0.5 && z >= R.z[0] - 0.5 && z <= R.z[1] + 0.5)?.f || '#ffffff'); }); leute.netz.count = personen.length; leute.fertig(); g.add(leute.netz);
  return { gruppe: g, leute, kegel, bewegen(t) { for (const [k, v] of drehen) { k.rotation.x = Math.sin(t * 0.7 + v) * 0.22; k.rotation.z = Math.cos(t * 0.55 + v * 1.3) * 0.26; } } };
}
