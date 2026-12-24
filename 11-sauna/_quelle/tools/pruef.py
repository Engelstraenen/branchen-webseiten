"""Prüft Manufaktur, Ausstellung, Termin und Planer (Laptop + Handy) und vergleicht Preise mit dem Planer.
Aufruf: python3 tools/pruef.py <url> <ordner>"""
import asyncio
import sys

from playwright.async_api import async_playwright

BASIS, ORDNER = sys.argv[1], sys.argv[2]
GROESSEN = [(1440, 900, 'l'), (390, 844, 'h')]


async def ansicht(browser, w, h, n):
    pg = await browser.new_page(viewport={'width': w, 'height': h})
    fehler = []
    pg.on('console', lambda m: fehler.append(m.text) if m.type == 'error' else None)
    pg.on('pageerror', lambda e: fehler.append(str(e)))
    for s in ['manufaktur', 'ausstellung', 'termin', 'planer']:
        await pg.goto(f'{BASIS}/{s}/')
        await pg.wait_for_timeout(500)
        if s == 'manufaktur':
            oben, hoehe = await pg.evaluate("()=>{const e=document.querySelector('#werk');return [e.offsetTop,e.offsetHeight]}")
            await pg.evaluate(f'scrollTo(0,{oben + (hoehe - h) * .9})')
            await pg.wait_for_timeout(300)
            await pg.screenshot(path=f'{ORDNER}/planke-{n}.png')
            await pg.evaluate('scrollTo(0,0)')
        if s == 'termin':
            await pg.click('#vor')
            await pg.locator('.tage button:not(:disabled)').nth(3).click()
            await pg.locator('.zeiten button').nth(2).click()
            await pg.fill('[name=name]', 'Test')
            await pg.fill('[name=kontakt]', 'test')
        await pg.screenshot(path=f'{ORDNER}/{s}-{n}.png', full_page=True)
        if s == 'termin':
            await pg.click('.formular .knopf')
            print(n, await pg.inner_text('#fertig-text'))
    print(n, 'Fehler', fehler)


async def preise(browser):
    pg = await browser.new_page()
    await pg.goto(f'{BASIS}/ausstellung/')
    print(await pg.evaluate("""async()=>{const {MODELLE}=await import('../planer/js/daten.js?v=1');const d=JSON.parse(document.getElementById('modelldaten').textContent);
      return Object.entries(MODELLE).map(([k,m])=>[k,d[k].preis,m.groessen.map(g=>g.preis+' '+g.b+'x'+g.t+'x'+g.h).join('|'),d[k].masse].join(' ; ')).join('\\n')}"""))


async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(channel='chromium', args=['--use-angle=metal', '--enable-gpu'])
        await asyncio.gather(*(ansicht(browser, *g) for g in GROESSEN), preise(browser))
        await browser.close()


asyncio.run(main())
