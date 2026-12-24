"""Schritt 1: Szene im Browser zusammensetzen, Rohdaten ablegen. python3 hole.py <url> <arbeitsordner>"""
import sys, json, base64
from pathlib import Path
from playwright.sync_api import sync_playwright
U, Z = sys.argv[1], Path(sys.argv[2]); Z.mkdir(parents=True, exist_ok=True); Q = Path(__file__).parent
with sync_playwright() as p:
    s = p.chromium.launch().new_page()
    s.on('console', lambda m: print('>', m.text)); s.on('pageerror', lambda e: print('FEHLER', e))
    s.route('**/__w__/*', lambda r: r.fulfill(content_type='text/javascript', body=(Q / r.request.url.split('/')[-1]).read_text()))
    s.goto(U + '/impressum/'); s.evaluate("import('/__w__/ausgabe.js').catch((e) => { window.__ergebnis = { fehler: e.stack }; })"); s.wait_for_function('window.__ergebnis', timeout=240000)
    o = s.evaluate('window.__ergebnis')
if 'fehler' in o: sys.exit(o['fehler'])
(Z / 'holz.png').write_bytes(base64.b64decode(o.pop('holz')))
for k, t in o['teile'].items():
    for f, d in t.items(): (Z / f'{k}.{f}').write_bytes(base64.b64decode(d))
    print(f'{k:22} {len(base64.b64decode(t["idx"]))//12:7} Dreiecke {len(base64.b64decode(t["pos"]))//12:7} Ecken')
o['teile'] = list(o['teile']); (Z / 'szene.json').write_text(json.dumps(o)); print(len(o['bauteile']), 'Bauteile', len(o['lichter']), 'Lichter')
