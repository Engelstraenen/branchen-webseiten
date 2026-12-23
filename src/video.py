import asyncio,sys
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-angle=metal']);c=await b.new_context(viewport={'width':1280,'height':720},record_video_dir=sys.argv[1],record_video_size={'width':1280,'height':720});g=await c.new_page()
        await g.goto('http://localhost:4737/');await g.wait_for_timeout(1500)
        await g.evaluate("""()=>new Promise(f=>{const s=performance.now(),D=34000,E=document.querySelector('#buchen').offsetTop;const l=()=>{const t=Math.min(1,(performance.now()-s)/D);scrollTo({top:E*t,behavior:'instant'});dispatchEvent(new PointerEvent('pointermove',{clientX:innerWidth*(.5+.3*Math.sin(t*22)),clientY:innerHeight*.5}));t<1?requestAnimationFrame(l):f()};l()})""")
        await g.wait_for_timeout(1200);await c.close();await b.close()
asyncio.run(main())
