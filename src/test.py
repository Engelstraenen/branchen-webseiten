"""Bedienung: anschieben, Raumleiste, Wahl, Buchung. Läuft in Chromium und als iPhone in WebKit gleichzeitig."""
import asyncio
from playwright.async_api import async_playwright
U = 'http://localhost:4739/'
async def gast(p, n, eng, opt):
    b = await eng.launch(**({'args': ['--use-angle=metal']} if n == 'chromium' else {})); c = await b.new_context(**opt); g = await c.new_page(); g.set_default_timeout(6000)
    g.on('pageerror', lambda x: print('FEHLER', n, x)); await g.goto(U); await g.wait_for_timeout(900)
    W = lambda: g.evaluate('document.body.dataset.welt'); vp = g.viewport_size; w, h = vp['width'], vp['height']
    async def schiebe(weit):
        x = w * (.85 if weit < 0 else .15); await g.mouse.move(x, h * .4); await g.mouse.down()
        for i in range(1, 9): await g.mouse.move(x + weit * w * i / 8, h * .4); await g.wait_for_timeout(16)
        await g.mouse.up(); await g.wait_for_timeout(2600); return await W()
    print(n, 'anschieben →', await schiebe(-.6), '→', await schiebe(-.55), '→ zurück', await schiebe(.55))
    async def zu(i): await g.evaluate('i=>document.querySelector(`.menue a[href="#${i}"]`).click()', i); await g.wait_for_function("i=>document.body.dataset.welt===i", arg=i, timeout=9000); await g.wait_for_timeout(1800)
    await zu('restaurant'); await g.click('.tische button:nth-of-type(2)'); await zu('ballsaal'); await zu('suite'); await g.click('.l-zimmer'); await g.wait_for_timeout(300); await g.click('.l-zimmer'); await g.wait_for_timeout(900); await g.screenshot(path=f'/private/tmp/claude-501/s/443735418413/scratchpad/s/suite-{n}.png')
    print(n, 'Leiste:', (await g.inner_text('.leiste')).replace('\n', ' | '), '· Merkzettel:', (await g.inner_text('.mit')).replace('\n', ' | ')); await g.click('.leiste .knopf'); await g.wait_for_timeout(700)
    k = g.locator('.monat').first.locator('button:not(:disabled)'); m = await k.count(); await k.nth(m - 4).click(); await k.nth(m - 2).click(); print(n, (await g.inner_text('.zettel dl')).replace('\n', ' '), '|', await g.input_value('#zimmerwahl'))
    await g.click('.zettel .knopf'); a = await g.inner_text('.meldung'); await g.fill('[name=name]', 'Test'); await g.fill('[name=mail]', 'a@b'); await g.click('.zettel .knopf'); print(n, a, '|', await g.inner_text('.meldung')); await b.close()
async def main():
    async with async_playwright() as p: await asyncio.gather(gast(p, 'chromium', p.chromium, {'viewport': {'width': 1440, 'height': 810}}), gast(p, 'webkit', p.webkit, p.devices['iPhone 14']))
asyncio.run(main())
