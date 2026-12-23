"""Standbilder der fünf Kapitel aus der laufenden 3D-Szene (Startbild und Ersatz ohne WebGL). Die Seite muss laufen.
Aufruf: python3 standbilder.py [url]   Ergebnis: ../assets/3d/k1..k5.webp (2920x1000) und k1-m..k5-m.webp (900x1800)"""
import base64, io, os, sys
from PIL import Image
from playwright.sync_api import sync_playwright
url = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:4483/'; O = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../assets/3d')
with sync_playwright() as p:
    br = p.chromium.launch(args=['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist']); s = br.new_page(viewport={'width': 1400, 'height': 900}); s.goto(url); s.wait_for_selector('.fahrt.an', timeout=120000)
    for name, b, h, kern in (('', 2920, 1000, 1), ('-m', 900, 1800, 2.6)):
        for k in range(5):
            d = s.evaluate('''([b,h,kern,k])=>{const c=document.querySelector('.fahrt'),f=c.fahrt,H=h/kern;const r=Array(5).fill({x:b/2,y:h/2,h:H,w:H*1.6});f.groesse(b,h,r,1,2);f.male(k,true);return c.toDataURL('image/png')}''', [b, h, kern, k])
            i = Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).convert('RGB').resize((b, h), Image.LANCZOS); z = f'{O}/k{k + 1}{name}.webp'; i.save(z, quality=86, method=6); print(os.path.basename(z), i.size, os.path.getsize(z) // 1024, 'KB')
    br.close()
