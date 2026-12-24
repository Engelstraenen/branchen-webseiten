"""Holzlettern für „Und jetzt kurz in die Manufaktur.“ aus der Titelschrift der Seite, als Körper mit gebrochener Kante.
python3 quelle/halle/lettern.py http://127.0.0.1:4472   → site/assets/halle/lettern.bin (gzip: Länge, JSON, Ecken je 12 Byte, Dreiecke)"""
import sys, json, gzip, struct
from pathlib import Path
from playwright.sync_api import sync_playwright
W = Path(__file__).parents[2]; ZEILEN = ['Und jetzt kurz', 'in die', 'Manufaktur.']; STAERKE, TIEFE, FASE = 560, .13, .010
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
f = instantiateVariableFont(TTFont(W / 'site/assets/schriften/frank-ruhl-libre.woff2'), {'wght': STAERKE}); em = f['head'].unitsPerEm; gs = f.getGlyphSet(); cm = f.getBestCmap()
glyphen = {}
for z in sorted(set(''.join(ZEILEN)) - {' '}):
    p = DecomposingRecordingPen(gs); gs[cm[ord(z)]].draw(p); g = glyphen[z] = []; hier = start = None
    for a, pt in p.value:   # Strecken ohne Länge weglassen, daran scheitert die Fase
        if a == 'moveTo': start = pt[0]
        if a == 'lineTo' and pt[0] == hier: continue
        if a == 'lineTo' and pt[0] == start: continue
        g.append([a, [[x / em, y / em] for x, y in pt]]); hier = pt[-1] if pt else hier
JS = """async ({ glyphen, zeilen, staerke, tiefe, fase }) => {
  const T = await import('/planer/vendor/three-r188.min.js');
  const ff = new FontFace('L', "url('/assets/schriften/frank-ruhl-libre.woff2')", { weight: '300 900' }); document.fonts.add(await ff.load());
  const c = document.createElement('canvas').getContext('2d'); c.font = `${staerke} 1000px L`; c.fontKerning = 'normal';
  const reihen = zeilen.map((t) => ({ breite: c.measureText(t).width / 1000, zeichen: [...t].map((z, i) => ({ z, x: (c.measureText(t.slice(0, i + 1)).width - c.measureText(z).width) / 1000 })).filter((q) => q.z !== ' ') }));
  const aus = {};
  for (const [z, bef] of Object.entries(glyphen)) {
    const teile = []; let pfad;
    for (const [a, p] of bef) {
      if (a === 'moveTo') { teile.push(pfad = new T.Shape()); pfad.moveTo(...p[0]); }
      else if (a === 'lineTo') pfad.lineTo(...p[0]);
      else if (a === 'curveTo') pfad.bezierCurveTo(...p.flat());
      else if (a === 'qCurveTo') { for (let i = 0; i < p.length - 1; i++) { const q = p[i], n = i < p.length - 2 ? [(q[0] + p[i + 1][0]) / 2, (q[1] + p[i + 1][1]) / 2] : p[i + 1]; pfad.quadraticCurveTo(...q, ...n); } }
    }
    // Löcher: Teilpfade mit anderer Drehrichtung als der größte
    const fl = (s) => s.getPoints(8).reduce((f, q, i, l) => { const n = l[(i + 1) % l.length]; return f + q.x * n.y - n.x * q.y; }, 0) / 2, alle = teile.filter((s) => Math.abs(fl(s)) > 1e-5).sort((a, b) => Math.abs(fl(b)) - Math.abs(fl(a))), vz = Math.sign(fl(alle[0]));
    const formen = alle.filter((s) => Math.sign(fl(s)) === vz);
    for (const l of alle.filter((s) => Math.sign(fl(s)) !== vz)) formen[0].holes.push(l);
    const g = new T.ExtrudeGeometry(formen, { depth: tiefe - 2 * fase, bevelEnabled: true, bevelThickness: fase, bevelSize: fase, bevelOffset: -fase, bevelSegments: 1, curveSegments: 5 });
    g.translate(0, 0, -tiefe / 2 + fase);
    const p = (g.index ? g.toNonIndexed() : g).attributes.position.array, n = p.length / 9, N = [], F = [], ort = new Map();
    const A = new T.Vector3(), B = new T.Vector3(), C = new T.Vector3();
    for (let i = 0; i < n; i++) { A.fromArray(p, i * 9); B.fromArray(p, i * 9 + 3).sub(A); C.fromArray(p, i * 9 + 6).sub(A); const v = B.cross(C), fl = v.length(); N.push(v.normalize().clone()); F.push(fl); for (let k = 0; k < 3; k++) { const s = [0, 1, 2].map((q) => Math.round(p[i * 9 + k * 3 + q] * 1e4)).join(); (ort.get(s) ?? ort.set(s, []).get(s)).push(i); } }
    const ecken = [], idx = [], schon = new Map();
    for (let i = 0; i < n; i++) { if (F[i] < 1e-10) continue; for (let k = 0; k < 3; k++) {
      const q = [0, 1, 2].map((a) => p[i * 9 + k * 3 + a]), s = q.map((a) => Math.round(a * 1e4)).join(), m = new T.Vector3();
      for (const j of ort.get(s)) if (N[j].dot(N[i]) > 0.86) m.addScaledVector(N[j], F[j]); m.normalize();
      const e = [...q.map((a) => Math.round(a * 20000)), ...m.toArray().map((a) => Math.round(a * 127))], t = e.join();
      if (!schon.has(t)) { schon.set(t, ecken.length / 6); ecken.push(...e); } idx.push(schon.get(t));
    } }
    aus[z] = { ecken, idx };
  }
  return { reihen, aus };
}"""
with sync_playwright() as p:
    s = p.chromium.launch().new_page(); s.on('pageerror', lambda e: print('FEHLER', e)); s.goto(sys.argv[1] + '/impressum/')
    r = s.evaluate(JS, dict(glyphen=glyphen, zeilen=ZEILEN, staerke=STAERKE, tiefe=TIEFE, fase=FASE))
kopf, E, D, oe, od = {}, b'', b'', 0, 0
for z, g in r['aus'].items():
    e = [g['ecken'][i:i + 6] for i in range(0, len(g['ecken']), 6)]
    kopf[z] = [oe, len(e), od, len(g['idx'])]; oe += len(e); od += len(g['idx'])
    for x in e: E += struct.pack('<4h4b', *map(int, x[:3]), 0, *map(int, x[3:]), 0)   # -0.0 aus dem Browser
    D += struct.pack(f'<{len(g["idx"])}H', *g['idx'])
j = json.dumps(dict(reihen=r['reihen'], glyphen=kopf, tiefe=TIEFE), separators=(',', ':')).encode(); j += b' ' * (-len(j) % 4)
b = gzip.compress(struct.pack('<I', len(j)) + j + E + D, 9, mtime=0); (W / 'site/assets/halle/lettern.bin').write_bytes(b)
print([(q['breite'], len(q['zeichen'])) for q in r['reihen']], sum(kopf[z['z']][3] // 3 for q in r['reihen'] for z in q['zeichen']), 'Dreiecke', len(b) // 1024, 'KB', oe)
