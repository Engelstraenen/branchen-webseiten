"""Bilder je Sekunde während der ganzen Fahrt + Sprungprüfung. python3 src/bildrate.py [d|m|w]"""
import asyncio,sys
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        k=(sys.argv+['d'])[1];b=await (p.webkit.launch() if k=='w' else p.chromium.launch(args=['--use-angle=metal','--enable-gpu']))
        c=await b.new_context(**(dict(viewport={'width':1440,'height':810}) if k=='d' else p.devices['iPhone 14' if k=='w' else 'Pixel 7']));g=await c.new_page();g.on('pageerror',lambda x:print('FEHLER',x));await g.goto('http://localhost:4737/');await g.wait_for_function("document.documentElement.classList.contains('raum')",timeout=90000);await g.wait_for_timeout(800)
        r=await g.evaluate("""()=>new Promise(f=>{const s=document.querySelector('.schacht'),L=(s.offsetHeight-innerHeight),D=24000,t0=performance.now();let a=t0,z=[];const t=n=>{z.push(n-a);a=n;const k=(n-t0)/D;scrollTo({top:Math.min(1,k)*L,behavior:'instant'});k<1?requestAnimationFrame(t):f(z.slice(2))};requestAnimationFrame(t)})""")
        s=sorted(r);print(k,'Bilder/s im Mittel',round(1000*len(r)/sum(r),1),'· Median ms',round(s[len(s)//2],1),'· 95 % ms',round(s[int(len(s)*.95)],1),'· längstes ms',round(s[-1]),'· über 50 ms',sum(x>50 for x in r),'von',len(r),await g.evaluate('JSON.stringify(HAUS.info())'));await b.close()
asyncio.run(main())
