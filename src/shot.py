"""Screenshots aller Stellungen als Kontaktbogen. Aufruf: python3 src/shot.py <ordner> [z,z,…] [d|m|q …]"""
import asyncio, sys
from playwright.async_api import async_playwright
from PIL import Image
o = sys.argv[1] + '/'; Z = [float(x) for x in sys.argv[2].split(',')] if len(sys.argv) > 2 else [0, .3, .6, .85, 1, 1.5, 2, 2.6, 3, 3.3, 3.5, 3.75, 4, 4.5, 5, 6, 7]
G = {'d': (1440, 810, 640, 360, 3), 'm': (390, 844, 234, 506, 8), 'q': (844, 390, 640, 296, 3)}
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-angle=metal'])
        for n in sys.argv[3:] or G:
            w, h, a, c, sp = G[n]; s = await (await b.new_context(viewport={'width': w, 'height': h}, has_touch=n != 'd', is_mobile=n != 'd')).new_page()
            s.on('console', lambda x: print(n, x.type, x.text) if x.type in ('error', 'warning') else 0); s.on('pageerror', lambda x: print('FEHLER', n, x))
            await s.goto('http://localhost:4739/'); await s.wait_for_timeout(1200); B = Image.new('RGB', (a * sp, c * -(-len(Z) // sp)), 'white')
            for i, z in enumerate(Z):
                await s.evaluate('z=>window.ROLLE(z)', z); await s.wait_for_timeout(1100); await s.screenshot(path=f'{o}{n}{i:02}.png'); B.paste(Image.open(f'{o}{n}{i:02}.png').convert('RGB').resize((a, c)), (i % sp * a, i // sp * c))
            B.save(f'{o}bogen_{n}.jpg', quality=88); print(n, 'Querscroll', await s.evaluate('document.documentElement.scrollWidth-innerWidth'))
        await b.close()
asyncio.run(main())
