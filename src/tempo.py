"""Bildzeiten beim Durchscrollen (Handygröße, 4x gedrosselt, und Laptop)"""
import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-angle=metal'])
        for n, v, k in (('handy', {'width': 390, 'height': 844}, 4), ('laptop', {'width': 1440, 'height': 810}, 1)):
            c = await b.new_context(viewport=v, device_scale_factor=2); g = await c.new_page(); s = await c.new_cdp_session(g); await s.send('Emulation.setCPUThrottlingRate', {'rate': k}); await g.goto('http://localhost:4739/'); await g.wait_for_timeout(1500)
            print(n, await g.evaluate('''async()=>{const d=[];let l=performance.now(),y=0,E=document.querySelector('.weg').offsetHeight;return await new Promise(r=>{const f=t=>{d.push(t-l);l=t;y+=22;scrollTo(0,y);y<E?requestAnimationFrame(f):(d.sort((a,b)=>a-b),r({bilder:d.length,mitte:d[d.length>>1].toFixed(1),p95:d[d.length*.95|0].toFixed(1),max:d.at(-1).toFixed(1)}))};requestAnimationFrame(f)})}'''))
        await b.close()
asyncio.run(main())
