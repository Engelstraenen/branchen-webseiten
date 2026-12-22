import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        async def f(s,ziel):
            g=await b.new_page();await g.goto(f'http://localhost:4723/{s}.html');await g.click('.menue-knopf');await g.wait_for_timeout(1500);k=await g.evaluate("document.body.dataset.kap")
            await g.goto(f'http://localhost:4723/{s}.html');await g.click('.kopf .knopf');await g.wait_for_timeout(1500);print(s,'→',k,k==ziel,'| Buchung',await g.evaluate("Math.round(document.querySelector('#buchen').getBoundingClientRect().top)"))
        await asyncio.gather(*[f(*x) for x in(('suiten','suite'),('hoehle','hoehle'),('tafel','tafel'),('anreise','bucht'))]);await b.close()
asyncio.run(main())
