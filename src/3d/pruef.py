"""Screenshots: python3 pruef.py name:s:nacht:auf:tief:ziel … --g d,m,q --k chromium"""
import asyncio,http.server,threading,functools,argparse,time
from playwright.async_api import async_playwright
a=argparse.ArgumentParser();a.add_argument('p',nargs='*');a.add_argument('--g',default='d');a.add_argument('--o',default='/private/tmp/claude-501/s/443735418413/scratchpad/bilder/');a.add_argument('--k',default='chromium');a.add_argument('--js',default='');a.add_argument('--licht',default='');A=a.parse_args()
import os;os.makedirs(A.o,exist_ok=True);wurzel=os.path.abspath(os.path.join(os.path.dirname(__file__),'../..'))
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(type('Q',(http.server.SimpleHTTPRequestHandler,),{'log_message':lambda *a:0}),directory=wurzel));threading.Thread(target=s.serve_forever,daemon=True).start()
G={'d':(1440,810,1),'m':(390,844,2),'q':(844,390,2)}
async def main():
    async with async_playwright() as p:
        b=await getattr(p,A.k).launch(**({'args':['--use-angle=metal']} if A.k=='chromium' else {}))
        for g in A.g.split(','):
            w,h,r=G[g];o=dict(viewport={'width':w,'height':h},device_scale_factor=r)
            if A.k=='webkit' and g=='m':o={**p.devices['iPhone 15']};o['viewport']={'width':w,'height':h}
            c=await b.new_context(**o);s_=await c.new_page()
            gesehen=set();s_.on('console',lambda m:(gesehen.add(m.text),print(g,m.type,m.text[:1800])) if m.type in('error','warning') and m.text not in gesehen else 0);s_.on('pageerror',lambda e:print('FEHLER',e))
            t=time.time();await s_.goto(f'http://127.0.0.1:{s.server_port}/src/3d/test.html')
            try:await s_.wait_for_function('window.fertig&&window.zimmerDa',timeout=110000)
            except Exception as e:print('Zeit',e);await s_.screenshot(path=f'{A.o}{A.k[0]}{g}_fehler.png');continue
            print(g,'bereit ms',round(await s_.evaluate('zeitBereit')),'gesamt s',round(time.time()-t,1))
            if A.licht:await s_.evaluate(f'h.licht({A.licht})');await s_.wait_for_timeout(1300)
            for q in A.p:
                n,ss,na,au,ti,zi=(q.split(':')+['']*6)[:6]
                await s_.evaluate(f"()=>h._.zeichne({{s:{ss or 0},nacht:{na or 0},auf:{au or 0},tief:{ti or 0},ziel:'{zi or 512}'}})");await s_.wait_for_timeout(150)
                await s_.screenshot(path=f'{A.o}{A.k[0]}{g}_{n}.png')
            if A.js:print(g,await s_.evaluate(A.js))
            if os.environ.get('ORT'):
                await s_.evaluate(open('ortbild.js').read());await s_.screenshot(path=f'{A.o}{A.k[0]}{g}_ort0.png')
                await s_.evaluate("mal({s:1,auf:1,tief:0,nacht:0,ziel:'512',maus:[.4,-.3],zeit:1},window.raeume.filter(r=>r.etage>2&&r.etage<6).flatMap(r=>[[r.nr],[r.nr,'mitte']]))");await s_.screenshot(path=f'{A.o}{A.k[0]}{g}_ort1.png')
            await c.close()
        await b.close()
asyncio.run(main())
