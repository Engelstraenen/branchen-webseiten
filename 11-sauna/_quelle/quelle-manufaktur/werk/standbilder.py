"""Schritt 4: Standbilder aus derselben Szene. python3 standbilder.py http://127.0.0.1:4482 [name,name]   → site/assets/werk/<name>-<quer|hoch>-<breite>.webp
Zum Ansehen: python3 standbilder.py <url> --schau <ordner> <quer|hoch|BxH> q1,q2,…"""
import base64, io, sys, time
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright
Z = Path(__file__).parents[2] / 'site/assets/werk'
HALTE = {'einstieg': 0, 'zuschnitt': 2.56, 'wand': 8.9, 'woche-1': 11.0, 'woche-2': 12.45, 'woche-3': 13.75, 'woche-4': 15.95, 'woche-5': 17.5, 'woche-6': 19.5, 'zukauf': 20.6, 'schluss': 24.3}   # wie HALT in werkregie.js
SEITE = '<!doctype html><style>body{margin:0}canvas{width:100vw;height:100vh;display:block}</style><canvas id=c></canvas>'
def werk(b, w, h, d, sparsam=False):
    s = b.new_page(viewport=dict(width=w, height=h)); s.on('pageerror', lambda e: print('FEHLER', e)); s.on('console', lambda m: m.type in ('error', 'warning') and print(m.type, m.text[:600])); s.set_default_timeout(300000)
    s.route('**/__werk', lambda r: r.fulfill(content_type='text/html', body=SEITE)); s.goto(sys.argv[1] + '/__werk')
    s.evaluate("([d, sp]) => Promise.all([import('/assets/js/werk3d.js?v=7'), import('/assets/js/werkregie.js?v=7')]).then(async ([m, r]) => { window.w = await m.ladeWerk(document.getElementById('c'), { dichte: d, sparsam: sp }); window.bei = r.regisseur(w); return 1 })", [d, sparsam]); return s
def foto(s, q, format):
    r = s.evaluate("([q, f]) => { w.stelle(bei(q, f)); w.zeichne(); return document.getElementById('c').toDataURL('image/png') }", [q, format]); return Image.open(io.BytesIO(base64.b64decode(r.split(',')[1]))).convert('RGB')
if __name__ == '__main__':
    with sync_playwright() as p:
        b = p.chromium.launch(args=['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'])
        if '--schau' in sys.argv:
            _, _, _, ordner, art, qs = sys.argv; Path(ordner).mkdir(parents=True, exist_ok=True); w, h = {'quer': (1440, 810), 'hoch': (390, 844)}.get(art) or map(int, art.split('x'))
            s = werk(b, w, h, 1 if w > h else 1.4); print(s.evaluate('w.zahlen'))
            for q in qs.split(','): foto(s, float(q), 'quer' if w > h else 'hoch').save(f'{ordner}/{art}-{float(q):05.2f}.png')
            print(s.evaluate('w.zahlen'))
        else:
            nur = sys.argv[2].split(',') if len(sys.argv) > 2 else HALTE
            for art, (w, h, d, breiten) in dict(quer=(1280, 720, 3, (1600, 2560)), hoch=(390, 844, 4, (780, 1290))).items():
                s = werk(b, w, h, d)
                for n in nur:
                    i = foto(s, HALTE[n], art)
                    for x in breiten: i.resize((x, round(x * h / w)), Image.LANCZOS).save(Z / f'{n}-{art}-{x}.webp', quality=78, method=6)
                s.close()
            print(sum(f.stat().st_size for f in Z.glob('*-quer-*.webp')) // 1024, 'KB quer', sum(f.stat().st_size for f in Z.glob('*-hoch-*.webp')) // 1024, 'KB hoch')
        b.close()
