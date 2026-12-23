"""Bildschirmfotos an festen Stellungen. python3 src/foto.py <breite> <höhe> <kürzel> q1 q2 …  (q = Etage + Anteil; WEBKIT=1 Safari-Motor, RUHIG=1 Bewegung reduziert, ZUSATZ=?flach ohne 3D)"""
import asyncio,os,sys
from playwright.async_api import async_playwright
O='/private/tmp/claude-501/s/443735418413/scratchpad/h3/n_';w,h,k=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];Q=[float(x) for x in sys.argv[4:]]
async def main():
    async with async_playwright() as p:
        b=await (p.webkit.launch() if os.getenv('WEBKIT') else p.chromium.launch(args=['--use-angle=metal','--enable-gpu']));m=min(w,h)<500;c=await b.new_context(viewport={'width':w,'height':h},has_touch=m,is_mobile=m,device_scale_factor=2 if m else 1,reduced_motion='reduce' if os.getenv('RUHIG') else 'no-preference');g=await c.new_page()
        g.on('console',lambda x:print(x.type,x.text[:1500]));g.on('pageerror',lambda x:print('FEHLER',x));await g.goto('http://localhost:4737/'+os.getenv('ZUSATZ',''),timeout=90000)
        try: await g.wait_for_function("document.documentElement.classList.contains('raum')",timeout=90000)
        except Exception as e: print('KEIN 3D',await g.evaluate("document.documentElement.className"))
        await g.wait_for_timeout(1200);L=await g.evaluate("(document.querySelector('.schacht').offsetHeight-document.querySelector('.kabine').clientHeight)/(7+ +document.querySelector('.schacht').dataset.halt)")
        for i,x in enumerate(Q): await g.evaluate(f"scrollTo({{top:{x*L},behavior:'instant'}})");await g.wait_for_timeout(1500);await g.screenshot(path=f'{O}{k}{i}.png')
        print(await g.evaluate('window.HAUS&&JSON.stringify(HAUS.info())'));await b.close()
asyncio.run(main())
