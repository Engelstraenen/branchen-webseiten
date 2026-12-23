"""Bildschirmfotos der Reise (kopflos, mit Grafikkarte). pruef.py <ziel> <breite>x<höhe> <stände, z. B. 0,1,2> [url]"""
import sys, time
from playwright.sync_api import sync_playwright
ziel, gr, st = sys.argv[1:4]; url = sys.argv[4] if len(sys.argv) > 4 else 'http://localhost:4483/'; b, h = map(int, gr.split('x')); handy = min(b, h) < 700
with sync_playwright() as p:
    br = p.chromium.launch(args=['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'])
    c = br.new_context(viewport={'width': b, 'height': h}, screen={'width': b, 'height': h}, device_scale_factor=2 if handy else 1, is_mobile=handy, has_touch=handy); s = c.new_page(); log = []
    s.on('console', lambda m: log.append(m.type + ': ' + m.text[:1500]) if m.type in ('error', 'warning') else None); s.on('pageerror', lambda e: log.append('FEHLER ' + str(e)[:600]))
    s.goto(url, timeout=90000)
    try: s.wait_for_selector('.fahrt.an', timeout=90000)
    except Exception: log.append('3D nicht gestartet')
    s.wait_for_timeout(900)
    for u in st.split(','):
        s.evaluate("u=>{const r=document.querySelector('.reise');scrollTo(0,(r.offsetHeight-innerHeight)*u/4)}", float(u)); s.wait_for_timeout(1500)
        s.screenshot(path=f'{ziel}/{gr}-{u}.png')
    print("\n".join(dict.fromkeys(log)) or "Konsole sauber"); br.close()
