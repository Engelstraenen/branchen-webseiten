"""Drei Ansichten aus dem Planer für die Hauptseite (Garten, Wohnung, Haus), ohne Bedienung, mit den gemessenen Abständen.
python3 quelle/halle/orte.py http://127.0.0.1:4472   → site/assets/orte/<ort>.webp (Laptop) und <ort>-m.webp (Handy)"""
import io, sys
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright
Z = Path(__file__).parents[2] / 'site/assets/orte'; Z.mkdir(exist_ok=True)
ORTE = {'garten': 'garten', 'wohnung': 'infrarot', 'haus': 'eck'}
NUR_BILD = 'body *{visibility:hidden!important}.buehne__raum,.buehne__masse,.buehne__masse *{visibility:visible!important}'
# Fenster des Planers und Ausschnitt darin: x, y, Breite, Höhe. Die Maßschildchen sind im Planer 14 px groß, auf der Seite dann etwa gleich
QUER = {'garten': (1200, 800, 512, 74, 560, 724), 'wohnung': (1000, 760, 390, 76, 590, 442), 'haus': (1000, 760, 390, 76, 590, 442)}
HOCH = {'garten': (390, 844, 0, 240, 390, 330), 'wohnung': (390, 844, 0, 240, 390, 330), 'haus': (390, 844, 0, 240, 390, 330)}
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'])
    for art, plan, breite in (('', QUER, 1440), ('-m', HOCH, 1170)):
        for o, m in ORTE.items():
            w, h, x, y, cw, ch = plan[o]
            s = b.new_page(viewport=dict(width=w, height=h), device_scale_factor=3); s.goto(f'{sys.argv[1]}/planer/?ort={o}&modell={m}'); s.wait_for_timeout(2500); s.add_style_tag(content=NUR_BILD); s.wait_for_timeout(300)
            i = Image.open(io.BytesIO(s.screenshot(clip=dict(x=x, y=y, width=cw, height=ch)))).convert('RGB'); i.resize((breite, round(breite * ch / cw)), Image.LANCZOS).save(Z / f'{o}{art}.webp', quality=82, method=6); s.close()
    b.close()
print({f.name: f.stat().st_size // 1024 for f in Z.glob('*.webp')}, 'KB')
