"""Screenshots aller Stellungen, Kontaktbögen. Aufruf: python3 src/shot.py <ordner> [flach]"""
import asyncio, sys
from playwright.async_api import async_playwright
from PIL import Image
o = sys.argv[1] + '/'; flach = 'flach' in sys.argv
Q = [0, .8, 1.9, 2.9, 4.2, 5.2, 6.5, 7.5, 8.8, 9.8, 11.1, 12.7]
async def g(b, n, w, h, m):
    c = await b.new_context(viewport={'width': w, 'height': h}, has_touch=m, is_mobile=m); s = await c.new_page()
    if flach: await s.route('**/tuer3d.js*', lambda r: r.abort())
    s.on('console', lambda x: print(n, x.type, x.text) if x.type in ('error', 'warning') else 0); s.on('pageerror', lambda x: print('FEHLER', n, x))
    await s.goto('http://localhost:4739/'); await s.wait_for_timeout(1500)
    for i, q in enumerate(Q): await s.evaluate(f'scrollTo(0,{q}*document.querySelector(".buehne").clientHeight)'); await s.wait_for_timeout(1300); await s.screenshot(path=f'{o}{n}{i:02}.png')
    await s.evaluate("scrollTo(0,document.querySelector('#buchen').offsetTop)"); await s.wait_for_timeout(500); await s.screenshot(path=f'{o}{n}12.png')
    await s.evaluate("scrollTo(0,document.body.scrollHeight)"); await s.wait_for_timeout(500); await s.screenshot(path=f'{o}{n}13.png')
    print(n, 'Querscroll', await s.evaluate('document.documentElement.scrollWidth-innerWidth')); await c.close()
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-angle=metal'])
        for a in (('d', 1440, 810, False), ('m', 390, 844, True), ('q', 844, 390, True)): await g(b, *a)
        await b.close()
asyncio.run(main())
for n, w, h, c in (('d', 640, 360, 3), ('m', 260, 563, 7), ('q', 640, 296, 3)):
    s = Image.new('RGB', (w * c, h * -(-14 // c)), 'white')
    for i in range(14): s.paste(Image.open(f'{o}{n}{i:02}.png').convert('RGB').resize((w, h)), (i % c * w, i // c * h))
    s.save(f'{o}bogen_{n}.jpg', quality=88)
