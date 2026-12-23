"""Weg eines Gastes: Fenster antippen, zwei Zimmer vergleichen, Tage wählen, anfragen. Chromium und WebKit parallel."""
import asyncio, sys
from playwright.async_api import async_playwright
URL = 'http://localhost:4741/'; o = sys.argv[1] if len(sys.argv) > 1 else None
async def lauf(p, n):
    b = await (p.chromium.launch(args=['--use-angle=metal']) if n == 'chromium' else p.webkit.launch())
    c = await b.new_context(**(p.devices['iPhone 14'] if n == 'webkit' else {'viewport': {'width': 1440, 'height': 810}})); s = await c.new_page(); s.on('pageerror', lambda x: print('FEHLER', n, x))
    await s.goto(URL); await s.wait_for_function("document.body.classList.contains('drei-d')", timeout=40000); await s.wait_for_timeout(1500)
    async def zu(id): await s.evaluate(f"FASSADE.springe('{id}')"); await s.wait_for_timeout(1500)
    async def tippe(x, y): await (s.touchscreen.tap(x, y) if n == 'webkit' else s.mouse.click(x, y))
    B, H = s.viewport_size['width'], s.viewport_size['height']
    async def suche(gut):  # erste Stelle im Bild, an der ein passendes Fenster liegt
        for y in range(12, 60, 3):
            for x in range(10, 92, 4):
                X, Y = B * x / 100, H * y / 100
                await tippe(X, Y); w = await s.evaluate('FASSADE.stand()')
                if gut(w): return w
    await zu('fenster'); w = await suche(lambda w: w['wahl'] != '512'); print(n, 'Fenster angetippt →', w and w['wahl'], '|', await s.inner_text('.rahmen b'))
    await zu('schnitt'); vor = (await s.evaluate('FASSADE.stand()'))['paar']; w = await suche(lambda w: w['paar'] != vor); print(n, 'Vergleich', vor, '→', w and w['paar'], '|', (await s.inner_text('.vergleich')).replace('\n', ' ').replace('\t', ' ')[:150])
    if o: await s.screenshot(path=f'{o}/t_{n}.png')
    await zu('abend'); t = s.locator('.tage li button'); await t.nth(4).click(); print(n, await s.inner_text('.hinweis')); await t.nth(6).click(); print(n, await s.inner_text('.hinweis'), '|', (await s.inner_text('.leiste')).replace('\n', ' '))
    frei = await s.evaluate("[...document.querySelector('#anfrage .nr').options].map(o=>o.value)")
    for z in frei:
        await s.select_option('#anfrage .nr', z)
        if 'frei' in await s.text_content('.l-zimmer span'): break
    await s.click('#anfrage button'); print(n, z, await s.inner_text('.meldung')); await s.fill('[name=name]', 'Test Gast'); await s.fill('[name=mail]', 'gast@example.org'); await s.click('#anfrage button'); print(n, await s.inner_text('.meldung')); await b.close()
async def main():
    async with async_playwright() as p: await asyncio.gather(lauf(p, 'chromium'), lauf(p, 'webkit'))
asyncio.run(main())
