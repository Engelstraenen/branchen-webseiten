"""Schritt 1: Saunen im Browser zusammensetzen und als Rohdaten ablegen. python3 hole.py <url> <arbeitsordner> [lauf …]"""
import sys, json, base64, shutil
from pathlib import Path
from playwright.sync_api import sync_playwright
U, Z = sys.argv[1], Path(sys.argv[2]); Q = Path(__file__).parent
with sync_playwright() as p:
    s = p.chromium.launch().new_page(); s.set_default_timeout(300000)
    s.on('console', lambda m: print('>', m.text)); s.on('pageerror', lambda e: print('FEHLER', e))
    s.route('**/__q__/*', lambda r: r.fulfill(content_type='text/javascript', body=(Q / r.request.url.split('/')[-1]).read_text()))
    s.goto(U + '/impressum/'); s.evaluate("import('/__q__/exportiere.js').then(() => 1)")
    for n in sys.argv[3:] or s.evaluate('window.__namen'):
        o = s.evaluate('(n) => window.__lauf(n)', n); D = Z / n; shutil.rmtree(D, ignore_errors=True); D.mkdir(parents=True); z = []
        for k, t in o['teile'].items():
            for f, d in t.items(): (D / f'{k}.{f}').write_bytes(base64.b64decode(d))
            z.append(f'{k} {len(base64.b64decode(t["idx"])) // 12}/{len(base64.b64decode(t["pos"])) // 12}/{len(base64.b64decode(t["kanten"])) // 28}')
        o['teile'] = list(o['teile']); (D / 'szene.json').write_text(json.dumps(o)); print(n, '| Dreiecke/Ecken/Striche:', ', '.join(z), flush=True)
