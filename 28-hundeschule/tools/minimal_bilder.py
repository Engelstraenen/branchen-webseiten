"""Standbilder der ruhigen Fassung aus dem eigenen 3D-Modell. Aufruf: python3 tools/minimal_bilder.py http://localhost:4728/das-viertel/ (Server muss laufen)."""
import io, sys
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright
ZIEL = Path(__file__).resolve().parent.parent / 'minimal/bild'
ZIEL.mkdir(parents=True, exist_ok=True)
AUS = '.kopf,.haft,.fuss,.sprung{visibility:hidden!important}.tisch{position:fixed!important;inset:0;z-index:99}.tisch canvas{opacity:1!important}'
# Name, Stand der Fahrt, Ausschnitt (links, oben, rechts, unten in Anteilen)
BILDER = [('karte', 7, (0, .2, .8, 1)), ('haus', 9, (.36, 0, 1, 1))]
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'])
    s = b.new_page(viewport={'width': 1600, 'height': 1050}, device_scale_factor=1.6)
    s.set_default_timeout(120000)
    s.goto(sys.argv[1] + '?dichte=1.6')
    s.wait_for_function('window.viertel')
    s.add_style_tag(content=AUS)
    s.evaluate('() => { const b = window.viertel.b, alt = b.zeichne; b.zeichne = (t, o) => alt(t, { ...o, an: 0, wink: [0,0,0,0,0,0] }); }')
    s.wait_for_timeout(1200)
    for name, t, (l, o, r, u) in BILDER:
        s.evaluate('t => { const v = window.viertel; v.setze(t, 0); }', t)
        s.wait_for_timeout(500)
        im = Image.open(io.BytesIO(s.screenshot())).convert('RGB')
        w, h = im.size
        im = im.crop((int(l*w), int(o*h), int(r*w), int(u*h)))
        for zusatz, breite in (('', 1600), ('-m', 900)):
            k = im.resize((breite, round(im.height*breite/im.width)), Image.LANCZOS)
            k.save(ZIEL / f'{name}{zusatz}.webp', quality=80, method=6)
            print(name + zusatz, k.size, (ZIEL / f'{name}{zusatz}.webp').stat().st_size // 1024, 'KB')
    b.close()
