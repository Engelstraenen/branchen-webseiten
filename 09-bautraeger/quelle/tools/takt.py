"""misst Bildabstaende beim Durchscrollen (ohne Pruefmodus): takt.py 1440x900@2 [chromium|webkit]"""
import sys,os,http.server,threading,functools
from playwright.sync_api import sync_playwright
W=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../web')
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=W)); threading.Thread(target=srv.serve_forever,daemon=True).start()
m=sys.argv[1]; art=sys.argv[2] if len(sys.argv)>2 else 'chromium'; g,d=m.split('@'); w,h=map(int,g.split('x'))
with sync_playwright() as pw:
    b=pw.chromium.launch(args=['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist']) if art=='chromium' else pw.webkit.launch()
    for s in '123':
        pg=b.new_page(viewport={'width':w,'height':h},device_scale_factor=float(d)); L=[]; pg.on('console',lambda x:L.append(x.text[:300])); pg.on('pageerror',lambda x:L.append('FEHLER '+str(x)[:300])); pg.goto(f'http://127.0.0.1:{srv.server_port}/probe-szenen.html?schema={s}'); pg.wait_for_function("document.documentElement.classList.contains('da')||document.documentElement.classList.contains('ohne3d')",timeout=60000); pg.wait_for_timeout(3500)
        r=pg.evaluate('''()=>new Promise(f=>{document.documentElement.style.scrollBehavior='auto';const e=document.querySelector('.buehne').offsetHeight,t0=performance.now(),d=[];let a=t0;const l=t=>{d.push(t-a);a=t;const k=Math.min(1,(t-t0)/12000);scrollTo(0,e*k);k<1?requestAnimationFrame(l):f(d.slice(2))};requestAnimationFrame(l)})''')
        r.sort(); n=len(r); print(art,m,'Schema',s,'Bilder/s',round(1000*n/sum(r),1),'Median ms',round(r[n//2],1),'99% ms',round(r[int(n*.99)],1),'max',round(r[-1],1),'Puffer',pg.evaluate("document.querySelector('#kran').width"),*dict.fromkeys(L)); pg.close()
    b.close()
