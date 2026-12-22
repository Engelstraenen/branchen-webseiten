import asyncio
from playwright.async_api import async_playwright
o='/private/tmp/claude-501/s/443735418413/scratchpad/u_'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        async def f(s,w,h):
            g=await b.new_page(viewport={'width':w,'height':h});await g.goto(f'http://localhost:4723/{s}.html');await g.wait_for_timeout(400);await g.screenshot(path=f'{o}{s}_{w}.png',full_page=True)
        await asyncio.gather(*[f(s,w,h) for s in('suiten','hoehle','tafel','anreise') for w,h in((1440,810),(390,844))]);await b.close()
asyncio.run(main())
