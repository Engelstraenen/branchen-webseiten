"""Schritt 3: Standbilder der Halle, aus derselben Szene wie auf der Seite (deckungsgleich).
python3 quelle/halle/standbilder.py http://127.0.0.1:4472 [name,name]   → site/assets/halle/<name>-<quer|hoch>-<breite>.webp, mini-<modell>.webp"""
import base64, io, sys, time
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright
Z = Path(__file__).parents[2] / 'site/assets/halle'; NUR = sys.argv[2].split(',') if len(sys.argv) > 2 else None
HALTE = {'eingang': 0, 'kubus': 1, 'panorama': 3, 'schrift': 4, 'werkhalle': 5}
# Modell: u (für die Tür), Abstand vor der Front, Versatz den Gang entlang, Blick, Weite
MINI = {'kubus': (1, 3.35, 1.35, 66, .7, -.17), 'panorama': (2, 3.5, 1.95, 60, .68, -.13), 'infrarot': (1, 3.3, 1.3, 66, .66, -.12), 'bio': (2, 3.5, 1.5, 65, .68, -.06), 'eck': (2, 3.5, 1.75, 63, .64, -.05), 'garten': (2, 4.0, 1.9, 63, .7, -.03)}
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'])
    def halle(w, h, d):
        s = b.new_page(viewport=dict(width=w, height=h)); s.on('pageerror', lambda e: print('FEHLER', e)); s.set_default_timeout(180000)
        s.route('**/__halle', lambda r: r.fulfill(content_type='text/html', body='<!doctype html><style>body{margin:0}canvas{width:100vw;height:100vh;display:block}</style><canvas id=c></canvas>'))
        s.goto(sys.argv[1] + '/__halle')
        s.evaluate("([d, z]) => import('/assets/js/halle3d.js?v=' + z).then(m => m.baueHalle(document.getElementById('c'), { dichte: d })).then(h => { window.h = h; return 1 })", [d, int(time.time())]); return s
    def foto(s, z):
        r = s.evaluate("(z) => { Object.assign(h.zustand, { kamera: null }, z); h.zeichne(); return document.getElementById('c').toDataURL('image/png') }", z)
        return Image.open(io.BytesIO(base64.b64decode(r.split(',')[1]))).convert('RGB')
    for art, (w, h, d, breiten) in dict(quer=(1280, 720, 3, (1600, 2560)), hoch=(390, 844, 4, (780, 1290))).items():
        s = halle(w, h, d)
        for n, z in HALTE.items():
            if NUR and n not in NUR: continue
            for _ in range(5):                       # Ist der Rechner überlastet, verliert der Browser die Grafikkarte: Bild bleibt schwarz
                i = foto(s, dict(u=z))
                if sum(i.resize((8, 8)).convert('L').tobytes()) > 64 * 40: break
                s.close(); time.sleep(20); s = halle(w, h, d)
            else: sys.exit(f'{n}-{art} bleibt schwarz')
            for x in breiten: i.resize((x, round(x * h / w)), Image.LANCZOS).save(Z / f'{n}-{art}-{x}.webp', quality=80, method=6)
        s.close()
    if not NUR or 'mini' in NUR:
        s = halle(720, 540, 3); pl = s.evaluate("fetch('/assets/halle/halle.json?' + Date.now()).then(r => r.json()).then(m => m.plaetze)")
        for n, (u, ab, dz, blick, weite, sx) in MINI.items(): foto(s, dict(u=u, kamera=[2.2 - ab, 1.35, pl[n] + dz, blick, weite, sx, .1])).resize((720, 540), Image.LANCZOS).save(Z / f'mini-{n}.webp', quality=80, method=6)
    b.close()
print(sum(f.stat().st_size for f in Z.glob('*.webp')) // 1024, 'KB')
