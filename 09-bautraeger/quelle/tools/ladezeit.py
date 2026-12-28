"""wann ist welche Last da? ladezeit.py <chromium|webkit> <BxH>"""
import sys,os,http.server,threading,functools
from playwright.sync_api import sync_playwright
N=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=N+'/web')); threading.Thread(target=srv.serve_forever,daemon=True).start()
w,h=map(int,sys.argv[2].split('x'))
with sync_playwright() as pw:
    b=pw.chromium.launch(args=['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist']) if sys.argv[1]=='chromium' else pw.webkit.launch()
    pg=b.new_page(viewport={'width':w,'height':h},device_scale_factor=1); L=[]; pg.on('console',lambda x:L.append(x.text[:300]) if '404' not in x.text else 0); pg.on('pageerror',lambda x:L.append(str(x)))
    pg.goto(f'http://127.0.0.1:{srv.server_port}/probe-szenen.html?mass'); pg.wait_for_function("document.documentElement.classList.contains('da')",timeout=90000); print('Haken da nach',pg.evaluate("Math.round(performance.now())"))
    for i in range(1,7):
        pg.evaluate("i=>{document.documentElement.style.scrollBehavior='auto';const b=document.querySelector('.buehne');scrollTo(0,i*(b.offsetHeight-document.querySelector('.bild').offsetHeight)/6.1875);window.t0=performance.now()}",i)
        try: pg.wait_for_function("window.LAGE&&LAGE()",timeout=60000)
        except Exception: print('nicht da')
        print(i,'da nach',pg.evaluate("Math.round(performance.now()-t0)"),'ms, Bilder/s',pg.evaluate("()=>new Promise(f=>{let n=0,a=performance.now();const l=t=>{n++;t-a>1000?f(Math.round(n*1000/(t-a))):requestAnimationFrame(l)};requestAnimationFrame(l)})"))
    print(L); b.close()
