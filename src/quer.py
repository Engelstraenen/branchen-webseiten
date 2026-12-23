import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-angle=metal']);c=await b.new_context(viewport={'width':844,'height':390},has_touch=True,is_mobile=True);g=await c.new_page();await g.goto('http://localhost:4737/#restaurant');await g.wait_for_timeout(1800);await g.screenshot(path='/private/tmp/claude-501/s/443735418413/scratchpad/q1.png')
        await g.tap('.anzeige a:nth-of-type(4)');await g.wait_for_timeout(3000);print(await g.evaluate('document.body.dataset.etage'));await b.close()
asyncio.run(main())
