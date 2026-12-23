"""Screenshots: python3 pruef.py name:an:dreh:zeit … --g d,m,q --o ordner"""
import asyncio,sys,http.server,threading,functools,argparse
from playwright.async_api import async_playwright
a=argparse.ArgumentParser();a.add_argument('p',nargs='+');a.add_argument('--g',default='d');a.add_argument('--o',default='/private/tmp/claude-501/s/443735418413/scratchpad/');a.add_argument('--k',default='chromium');A=a.parse_args()
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(type('Q',(http.server.SimpleHTTPRequestHandler,),{'log_message':lambda *a:0}),directory='../..'));threading.Thread(target=s.serve_forever,daemon=True).start()
G={'d':(1440,810,1),'m':(390,844,2),'q':(844,390,2)}
async def main():
    async with async_playwright() as p:
        b=await getattr(p,A.k).launch(**({'args':['--use-angle=metal']} if A.k=='chromium' else {}))
        for g in A.g.split(','):
            w,h,r=G[g];c=await b.new_context(viewport={'width':w,'height':h},device_scale_factor=r);s_=await c.new_page()
            s_.on('console',lambda m:print(g,m.type,m.text[:1500]) if m.type in('error','warning') else 0);s_.on('pageerror',lambda e:print('FEHLER',e))
            await s_.goto(f'http://127.0.0.1:{s.server_port}/src/3d/test.html#hand');await s_.wait_for_function('window.fertig',timeout=60000)
            for q in A.p:
                n,an,d,t=(q.split(':')+['0','0','0'])[:4]
                await s_.evaluate(f'()=>{{Object.assign(z,{{an:{an},dreh:{d},zeit:{t or 0}}});T.setze(z)}}');await s_.wait_for_timeout(500);await s_.evaluate('T._.zeichne(z)');await s_.wait_for_timeout(120)
                await s_.screenshot(path=f'{A.o}{g}_{n}.png')
            await c.close()
        await b.close()
asyncio.run(main())
