"""Standbilder p3/p4 aus der 3D-Szene, für Vorschau und Rückfall ohne WebGL. Braucht den Server auf 4723."""
import asyncio,io,pathlib
from PIL import Image
from playwright.async_api import async_playwright
Z=pathlib.Path(__file__).parent/'standbild'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-angle=metal','--enable-gpu'])
        async def f(w,h,s,end,mob):
            c=await b.new_context(viewport={'width':w,'height':h},device_scale_factor=s,is_mobile=mob,has_touch=mob); g=await c.new_page()
            await g.goto('http://localhost:4723/index.html'); 
            for n,id,anteil in(('p3','halle',0),('p4','suite',.25)):
                await g.evaluate("([i,a])=>{const k=document.getElementById(i);scrollTo(0,k.offsetTop+innerHeight*a+1)}",[id,anteil])
                await g.wait_for_function("document.documentElement.classList.contains('raum')",timeout=40000); await g.wait_for_timeout(5000)
                await g.add_style_tag(content='*,*::before{transition:none!important}body>*:not(.buehne){opacity:0!important}')
                await g.wait_for_timeout(1200); Image.open(io.BytesIO(await g.screenshot())).convert('RGB').save(Z/f'{n}{end}.webp',quality=84,method=6)
            await c.close()
        await f(1600,900,1.5,'',False); await f(430,932,2.5,'-m',True); await b.close()
asyncio.run(main())
