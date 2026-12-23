// Beschläge: Profilzylinder, Schlüssel, Knauf, Schutzbeschlag, Fensterschloss, elektronischer Knauf
import { CylinderGeometry, ExtrudeGeometry, Group, LatheGeometry, Mesh, MeshStandardMaterial, Path, Shape, Vector2 } from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { leinwand, textur } from './papier.js';

export const nickel = new MeshStandardMaterial({ color: '#c9c7c0', metalness: 1, roughness: 0.3 });
export const chrom = new MeshStandardMaterial({ color: '#dcdedd', metalness: 1, roughness: 0.18 });
export const stahl = new MeshStandardMaterial({ color: '#a7aaa9', metalness: 1, roughness: 0.42 });
export const schwarz = new MeshStandardMaterial({ color: '#26232a', metalness: 0.2, roughness: 0.5 });
export const messing = new MeshStandardMaterial({ color: '#c2a46a', metalness: 1, roughness: 0.32 });
const netz = (g, m) => { const o = new Mesh(g, m); o.castShadow = o.receiveShadow = true; return o; };

export function profil(r = 0.17, b = 0.1, tief = 0.33) { // Europrofil: Kreis mit Steg
  const s = new Shape(), w = Math.asin(b / r); s.absarc(0, 0, r, -Math.PI / 2 + w, 1.5 * Math.PI - w, false);
  s.lineTo(-b, -tief + b); s.absarc(0, -tief + b, b, Math.PI, 2 * Math.PI, false); s.closePath(); return s;
}
const stange = (form, l, fase = 0.008, seg = 24) => { const g = new ExtrudeGeometry(form, { depth: l - 2 * fase, bevelSize: fase, bevelThickness: fase, bevelSegments: 3, curveSegments: seg }); g.translate(0, 0, fase); return g; };

export function kern(stoff = chrom) { // drehbarer Kern mit Schlüsselkanal
  const g = new Group(), k = netz(new CylinderGeometry(0.118, 0.118, 0.02, 40), stoff); k.rotation.x = Math.PI / 2; g.add(k);
  const s = new Shape(); s.moveTo(-0.014, -0.085); s.lineTo(0.014, -0.085); s.lineTo(0.014, -0.02); s.lineTo(0.026, 0); s.lineTo(0.008, 0.07); s.lineTo(-0.014, 0.07); s.closePath();
  const n = new Mesh(new ExtrudeGeometry(s, { depth: 0.002, bevelEnabled: false }), schwarz); n.position.z = 0.0105; g.add(n); return g;
}
export function zylinder(l = 0.72, knauf = false) { // Achse = z, Mitte = 0
  const g = new Group(), h = (l - 0.12) / 2, f = profil();
  for (const s of [-1, 1]) { const k = netz(stange(f, h), nickel); k.position.z = s > 0 ? 0.06 : -0.06 - h; g.add(k); }
  const steg = new Shape(); steg.moveTo(-0.1, -0.2); steg.lineTo(0.1, -0.2); steg.lineTo(0.1, -0.23); steg.absarc(0, -0.23, 0.1, 0, -Math.PI, true); steg.closePath();
  const v = netz(stange(steg, 0.13, 0.002), nickel); v.position.z = -0.065; g.add(v);
  const nase = new Shape(); nase.absarc(0, 0, 0.155, 0, Math.PI * 2); const bart = netz(stange(nase, 0.1, 0.006), schwarz); bart.position.z = -0.05; g.add(bart);
  const zahn = netz(new RoundedBoxGeometry(0.09, 0.2, 0.09, 2, 0.015), schwarz); zahn.position.set(0.12, 0.13, 0); zahn.rotation.z = -0.75; g.add(zahn);
  const a = kern(); a.position.z = l / 2; g.add(a);
  if (knauf) { const k = drehknauf(); k.rotation.x = -Math.PI / 2; k.position.z = -l / 2; g.add(k); } else { const b = kern(); b.rotation.y = Math.PI; b.position.z = -l / 2; g.add(b); }
  return g;
}
export function drehknauf() {
  const p = [[0, 0], [0.07, 0], [0.07, 0.05], [0.15, 0.08], [0.165, 0.1], [0.165, 0.23], [0.15, 0.25], [0, 0.255]].map(([x, y]) => new Vector2(x, y));
  return netz(new LatheGeometry(p, 48), chrom);
}
export const ZAEHNE = [0.028, 0.052, 0.018, 0.044, 0.034, 0.02];
export function schluessel(stoff = nickel) { // Bart nach +x, Dicke in z
  const s = new Shape(); s.absarc(-0.14, 0, 0.15, 0.42, 2 * Math.PI - 0.42, false); s.lineTo(0.03, -0.055); s.lineTo(0.56, -0.055); s.lineTo(0.6, -0.02);
  let x = 0.56; for (let i = 5; i >= 0; i--) { const m = 0.12 + i * 0.075, t = 0.055 - ZAEHNE[i]; s.lineTo(m + 0.03, 0.05); s.lineTo(m + 0.01, t); s.lineTo(m - 0.01, t); s.lineTo(m - 0.03, 0.05); x = m; }
  s.lineTo(0.03, 0.055); s.closePath();
  const l = new Path(); l.absarc(-0.21, 0, 0.035, 0, Math.PI * 2, true); s.holes.push(l);
  return netz(new ExtrudeGeometry(s, { depth: 0.022, bevelSize: 0.004, bevelThickness: 0.004, bevelSegments: 2, curveSegments: 32 }), stoff);
}
export function griff() {
  const g = new Group(), p = netz(new RoundedBoxGeometry(0.26, 0.05, 1.1, 4, 0.022), stahl); p.position.y = 0.025; g.add(p);
  const n = netz(new CylinderGeometry(0.05, 0.06, 0.16, 32), chrom); n.position.set(0, 0.12, -0.3); g.add(n);
  const h = netz(new RoundedBoxGeometry(0.085, 0.07, 0.62, 5, 0.032), chrom); h.position.set(0, 0.2, -0.03); g.add(h);
  const loch = new Mesh(new ExtrudeGeometry(profil(0.05, 0.029, 0.1), { depth: 0.002, bevelEnabled: false }), schwarz); loch.rotation.x = -Math.PI / 2; loch.position.set(0, 0.0505, 0.34); g.add(loch);
  return g;
}
export function fensterschloss() {
  const weiss = new MeshStandardMaterial({ color: '#ecece8', roughness: 0.42 }), g = new Group();
  const a = netz(new RoundedBoxGeometry(0.26, 0.17, 0.5, 4, 0.03), weiss); a.position.y = 0.085; g.add(a);
  const k = netz(new CylinderGeometry(0.085, 0.085, 0.1, 36), weiss); k.position.set(0, 0.21, 0.08); g.add(k);
  const c = kern(); c.scale.setScalar(0.55); c.rotation.x = -Math.PI / 2; c.position.set(0, 0.262, 0.08); g.add(c);
  const b = netz(new RoundedBoxGeometry(0.2, 0.12, 0.26, 4, 0.02), weiss); b.position.set(0.27, 0.06, 0); g.add(b);
  const r = netz(new CylinderGeometry(0.035, 0.035, 0.22, 20), chrom); r.rotation.z = Math.PI / 2; r.position.set(0.17, 0.09, 0); g.add(r); return g;
}
export function tastenknauf() { // elektronischer Zylinder mit Codefeld
  const g = new Group(), k = netz(new RoundedBoxGeometry(0.42, 0.17, 0.82, 6, 0.075), stahl); k.position.y = 0.085; g.add(k);
  const [c, x] = leinwand(256, 420); x.fillStyle = '#221f26'; x.fillRect(0, 0, 256, 420); x.fillStyle = '#eceae6'; x.font = '500 44px "Fira Sans"'; x.textAlign = 'center'; x.textBaseline = 'middle';
  '123456789*0#'.split('').forEach((z, i) => x.fillText(z, 64 + (i % 3) * 64, 70 + Math.floor(i / 3) * 78));
  const f = new Shape(), w = 0.15, h = 0.25, r = 0.04; f.moveTo(-w + r, -h); f.lineTo(w - r, -h); f.quadraticCurveTo(w, -h, w, -h + r); f.lineTo(w, h - r); f.quadraticCurveTo(w, h, w - r, h); f.lineTo(-w + r, h); f.quadraticCurveTo(-w, h, -w, h - r); f.lineTo(-w, -h + r); f.quadraticCurveTo(-w, -h, -w + r, -h);
  const geo = new ExtrudeGeometry(f, { depth: 0.004, bevelEnabled: false }), uv = geo.attributes.uv, p = geo.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getX(i) / (2 * w) + 0.5, p.getY(i) / (2 * h) + 0.5);
  const t = new Mesh(geo, new MeshStandardMaterial({ map: textur(c), roughness: 0.25 })); t.rotation.x = -Math.PI / 2; t.position.set(0, 0.168, -0.07); g.add(t);
  const d = netz(new CylinderGeometry(0.055, 0.055, 0.02, 32), chrom); d.position.set(0, 0.17, 0.28); g.add(d); return g;
}
