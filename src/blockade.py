"""Längste Blockade beim Laden des 3D-Hauses. python3 src/blockade.py [webkit|chromium] [kalt]  (kalt = Shader-Zwischenspeicher umgehen)"""
import asyncio,sys
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        w=(sys.argv+['webkit'])[1]=='webkit';b=await (p.webkit.launch() if w else p.chromium.launch(args=['--use-angle=metal','--enable-gpu']));c=await b.new_context(**p.devices['iPhone 14' if w else 'Pixel 7']);g=await c.new_page();g.on('pageerror',lambda x:print('FEHLER',x));g.on('console',lambda x:print(x.type,x.text) if x.type!='log' else 0)
        await g.add_init_script("window.B=[];let a=performance.now();const t=()=>{const n=performance.now();if(n-a>60)B.push([Math.round(a),Math.round(n-a)]);a=n;setTimeout(t,4)};t();new MutationObserver(()=>{if(document.documentElement.classList.contains('raum')&&!window.F)window.F=Math.round(performance.now())}).observe(document,{attributes:true,subtree:true})")
        if 'kalt' in sys.argv:
            import pathlib,random;t=pathlib.Path('site/assets/js/haus.js').read_text().replace('43758.5453',f'{random.uniform(40000,49000):.4f}')
            await g.route('**/haus.js*',lambda r:r.fulfill(body=t,content_type='text/javascript'))
        await g.goto('http://localhost:4737/')
        try: await g.wait_for_function("window.F",timeout=60000)
        except Exception as e: print('kein 3D')
        await g.wait_for_timeout(1500);print('fertig nach ms',await g.evaluate('F'),'Blockaden [Start, Dauer]',await g.evaluate('B'),await g.evaluate("JSON.stringify(window.HAUS&&HAUS.info())"));await g.screenshot(path='/private/tmp/claude-501/s/443735418413/scratchpad/h3/w.png');await b.close()
asyncio.run(main())
