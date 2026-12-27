"""Screenshots aller Kapitel und Übergänge als Kontaktbögen. Aufruf: python3 src/shot.py <ordner> [flach] [nur=8,9,10] [geraet=d,m]
nur/geraet: schneller Teillauf ohne Kontaktbögen."""
import asyncio, sys
from playwright.async_api import async_playwright
from PIL import Image
o = sys.argv[1] + '/'; flach = 'flach' in sys.argv
A = dict(a.split('=') for a in sys.argv if '=' in a); NUR = [int(x) for x in A['nur'].split(',')] if 'nur' in A else None; GER = A.get('geraet', 'd,m,q').split(',')
Q = [0, .8, 1.6, 2.9, 3.25, 3.9, 4.75, 5.8, 6.7, 7.8, 9.1, 9.45, 10.2, 11.2, 12.2, 13.3, 14.8]
async def g(b, n, w, h, m):
    c = await b.new_context(viewport={'width': w, 'height': h}, has_touch=m, is_mobile=m); s = await c.new_page()
    if flach: await s.route('**/haus3d.js*', lambda r: r.abort())
    s.on('console', lambda x: print(n, x.type, x.text) if x.type in ('error', 'warning') else 0); s.on('pageerror', lambda x: print('FEHLER', n, x))
    await s.goto('http://localhost:4741/')
    if False:
        try: await s.wait_for_function("document.body.classList.contains('drei-d')", timeout=40000)
        except Exception: print('FEHLER 3D nicht fertig', n)
    await s.wait_for_timeout(900)
    for i, q in enumerate(Q):
        if NUR and i not in NUR: continue
        await s.evaluate(f'scrollTo(0,{q}*document.querySelector(".buehne").clientHeight)'); await s.wait_for_timeout(850); await s.screenshot(path=f'{o}{n}{i:02}.png')
    await s.evaluate("scrollTo(0,document.querySelector('#anfragen').offsetTop)"); await s.wait_for_timeout(300); await s.screenshot(path=f'{o}{n}17.png')
    print(n, 'Querscroll', await s.evaluate('document.documentElement.scrollWidth-innerWidth')); await c.close()
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-angle=metal'])
        await asyncio.gather(*[g(b, *a) for a in (('d', 1440, 810, False), ('m', 390, 844, True), ('q', 844, 390, True)) if a[0] in GER]); await b.close()
asyncio.run(main())
if NUR or 'geraet' in A: sys.exit()
for n, w, h, c in (('d', 640, 360, 3), ('m', 220, 476, 9), ('q', 640, 296, 3)):
    s = Image.new('RGB', (w * c, h * -(-18 // c)), 'white')
    for i in range(18): s.paste(Image.open(f'{o}{n}{i:02}.png').convert('RGB').resize((w, h)), (i % c * w, i // c * h))
    s.save(f'{o}bogen_{n}.jpg', quality=88)
