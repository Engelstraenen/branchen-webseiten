import asyncio
from playwright.async_api import async_playwright
out='/private/tmp/claude-501/s/443735418413/scratchpad/'
async def filmtest(p):
    for name,eng,o in (('chromium',p.chromium,{}),('webkit',p.webkit,p.devices['iPhone 14'])):
        b=await eng.launch(args=['--use-angle=metal'] if name=='chromium' else []);c=await b.new_context(**o);g=await c.new_page();g.on('pageerror',lambda x:print('FEHLER',name,x))
        await g.goto('http://localhost:4723/');await g.wait_for_timeout(1500)
        await g.evaluate("window.V=[];const o=document.createElement.bind(document);")
        t=await g.evaluate("document.querySelector('#quelle').offsetTop");h=await g.evaluate('innerHeight')
        await g.evaluate(f'scrollTo(0,{t})');await g.wait_for_timeout(2500)
        a=await g.screenshot();await g.evaluate(f'scrollTo(0,{t+h*1.4})');await g.wait_for_timeout(1500);d=await g.screenshot(path=out+f'film_{name}.png')
        print(name,'gl',await g.evaluate("document.documentElement.classList.contains('gl')"),'Bild geändert',a!=d);await b.close()
async def buchung(p):
    b=await p.chromium.launch(args=['--use-angle=metal']);g=await b.new_page(viewport={'width':1440,'height':810});g.on('pageerror',lambda x:print('FEHLER',x))
    await g.goto('http://localhost:4723/');await g.wait_for_timeout(1200)
    async def zu(id):
        await g.evaluate(f"document.querySelector('.menue a[href=\"#{id}\"]').click()");await g.wait_for_timeout(1500)
    await zu('suite');await g.click('button[value=t8]');await g.evaluate("u=>{const e=document.querySelector('#uhr');e.value=19;e.dispatchEvent(new Event('input'))}");await g.wait_for_timeout(1500);await g.screenshot(path=out+'abend.png')
    await zu('hoehle');await g.click('button[value="18:00"]');await zu('tafel');await g.click('.tisch button[value="5"]')
    await zu('bucht');await g.evaluate("()=>{const e=document.querySelector('#monat');e.value=9;e.dispatchEvent(new Event('input'))}");print('mit:',await g.inner_text('.mit'))
    await zu('buchen');await g.wait_for_timeout(800);k=g.locator('.kal button');await k.nth(9).click();await k.nth(13).click()
    print(await g.inner_text('#kal-titel'),'|',(await g.inner_text('.zettel dl')).replace('\n',' '))
    await g.click('.zettel .knopf');print(await g.inner_text('.meldung'));await g.fill('[name=vorname]','Test');await g.fill('[name=mail]','a@b.de');await g.click('.zettel .knopf');print(await g.inner_text('.meldung'))
    await g.screenshot(path=out+'buchung.png');await b.close()
async def main():
    async with async_playwright() as p: await asyncio.gather(filmtest(p),buchung(p))
asyncio.run(main())
