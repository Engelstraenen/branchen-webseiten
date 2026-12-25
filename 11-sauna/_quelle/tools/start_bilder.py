"""Hauptseite an festen Scrollpunkten fotografieren. python3 tools/start_bilder.py <url> <ordner> <breite> <höhe>"""
import sys
from PIL import Image
from playwright.sync_api import sync_playwright
B, O, w, h = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
with sync_playwright() as p:
    g = p.chromium.launch().new_page(viewport=dict(width=w, height=h)); f = []
    g.on('console', lambda m: f.append(m.text) if m.type == 'error' else None); g.on('pageerror', lambda e: f.append(str(e)))
    g.goto(B + '/'); g.wait_for_timeout(500); b = []
    weg = g.evaluate("document.getElementById('gang').offsetHeight - innerHeight") / h; halte = [weg * i / 24 for i in range(25)]   # der ganze Gang
    for i, s in enumerate(halte): 
        g.evaluate(f'scrollTo(0,{s*h})'); g.wait_for_timeout(400); g.screenshot(path=f'{O}/s{w}-{i}.png'); b.append(Image.open(f'{O}/s{w}-{i}.png').convert('RGB'))
    sp = 5 if w > h else 9; k = 660 / w if w > h else 250 / w; W, H = int(w*k), int(h*k)
    c = Image.new('RGB', (sp*(W+6), -(-len(b)//sp)*(H+6)), 'red')
    for i, x in enumerate(b): c.paste(x.resize((W, H)), (i % sp*(W+6), i//sp*(H+6)))
    c.save(f'{O}/gang-{w}.png')
    for x in ['zuhause', 'entsteht', 'besuch', 'stimmen']: pass
    y = g.evaluate("document.querySelector('.entsteht').offsetTop"); g.evaluate(f'scrollTo(0,{y})'); g.wait_for_timeout(300)
    g.screenshot(path=f'{O}/rest-{w}.png', full_page=True, clip=dict(x=0, y=y, width=w, height=g.evaluate('document.documentElement.scrollHeight') - y))
    print(w, 'Fehler:', f)
