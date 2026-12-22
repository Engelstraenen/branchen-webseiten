import asyncio,math,glob,os
from playwright.async_api import async_playwright
S='/private/tmp/claude-501/s/443735418413/scratchpad/'
async def pruefe(p,name,eng,o):
    b=await eng.launch(args=['--use-angle=metal'] if name=='chromium' else []);c=await b.new_context(**o);g=await c.new_page()
    await g.goto('http://localhost:4723/');await g.wait_for_timeout(1500);t,n,h=await g.evaluate("[quelle.offsetTop,halle.offsetTop,innerHeight]");w=[]
    for a in(0,.25,.5,.75):
        await g.evaluate(f'scrollTo(0,{t+(n-t)*a})');await g.wait_for_timeout(1600);w.append(await g.evaluate("document.querySelector('.buehne').dataset.film"))
    print(name,w);await b.close()
async def video(p,n,w,h,o):
    b=await p.chromium.launch(args=['--use-angle=metal']);c=await b.new_context(viewport={'width':w,'height':h},record_video_dir=S+'v_'+n,record_video_size={'width':w,'height':h},**o);g=await c.new_page()
    await g.goto('http://localhost:4723/');await g.wait_for_timeout(1500)
    await g.evaluate("""()=>new Promise(f=>{const s=performance.now(),D=30000,E=document.querySelector('#buchen').offsetTop+innerHeight*.1;
      const l=()=>{const t=Math.min(1,(performance.now()-s)/D);scrollTo({top:E*t,behavior:'instant'});const a=t*70;
      dispatchEvent(new PointerEvent('pointermove',{clientX:innerWidth*(.55+.22*Math.sin(a)),clientY:innerHeight*(.72+.16*Math.sin(a*1.7))}));t<1?requestAnimationFrame(l):f()};l()})""")
    await g.wait_for_timeout(1200);await c.close();await b.close()
async def main():
    async with async_playwright() as p:
        await asyncio.gather(pruefe(p,'chromium',p.chromium,{}),pruefe(p,'webkit',p.webkit,p.devices['iPhone 14']))
        await video(p,'d',1440,810,{})
asyncio.run(main())
