"""Aufruf: python3 quelle/standbilder.py [http://127.0.0.1:4460/das-viertel/]. Rechnet Startbild und Halt-Standbilder aus dem eigenen Modell."""
import io, sys
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright
URL = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:4460/das-viertel/'; ZIEL = Path(__file__).resolve().parents[1] / 'assets/viertel'
with sync_playwright() as p:
    br = p.chromium.launch(args=['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'])
    for suf, b, h, f, breit, klein in (('', 1600, 900, 1.6, 2560, 1600), ('-m', 390, 844, 3, 1170, 900)):
        s = br.new_page(viewport=dict(width=b, height=h), device_scale_factor=f); s.goto(f'{URL}?dichte={f}'); s.wait_for_function('window.viertel', timeout=120000)
        s.add_style_tag(content='.kopf,.haft,.fuss,.sprung{visibility:hidden!important}.tisch{position:fixed!important;inset:0;z-index:99}.tisch canvas{opacity:1!important}'); s.wait_for_timeout(1200)
        for i in range(9):
            t = i if i in (0, 7) else 9 if i == 8 else i + .2
            s.evaluate('t => { const v = window.viertel; v.setze(t, 0); }', t); s.wait_for_timeout(400); im = Image.open(io.BytesIO(s.screenshot(timeout=90000))).convert('RGB')
            w = breit if i == 0 else klein; im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS); n = ('standbild' if i == 0 else f'halt-{i}') + suf
            im.save(ZIEL / f'{n}.webp', quality=82 if i == 0 else 74, method=6); print(n, im.size, (ZIEL / f'{n}.webp').stat().st_size // 1024, 'KB')
        s.close()
    br.close()
