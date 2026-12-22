import asyncio,sys
from playwright.async_api import async_playwright
out='/private/tmp/claude-501/s/443735418413/scratchpad/'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-angle=metal','--enable-gpu'])
        async def geraet(n,w,h,m):
            c=await b.new_context(viewport={'width':w,'height':h},device_scale_factor=1,has_touch=bool(m),is_mobile=bool(m)); g=await c.new_page()
            g.on('console',lambda x:print(n,x.type,x.text) if x.type in('error','warning') else 0); g.on('pageerror',lambda x:print('FEHLER',x))
            await g.goto('http://localhost:4723/'); await g.wait_for_timeout(1500)
            tops=await g.evaluate("[...document.querySelectorAll('.kap,#buchen')].map(k=>k.offsetTop)")
            ps=[(f'{i}',t+h*.35 if i else 0) for i,t in enumerate(tops)]+[('x1',tops[1]-h*.5),('x4',tops[4]-h*.55),('x7',tops[7]-h*.4)]
            for name,y in ps:
                await g.evaluate(f'scrollTo(0,{y})'); await g.wait_for_timeout(1100)
                if not m and name in '1234567': await g.mouse.move(w*.45,h*.6); await g.mouse.move(w*.6,h*.8,steps=8); await g.mouse.down(); await g.mouse.up(); await g.wait_for_timeout(260)
                await g.screenshot(path=f'{out}s_{n}_{name}.png')
        await asyncio.gather(geraet('d',1440,810,0),geraet('m',390,844,1)); await b.close()
asyncio.run(main())
