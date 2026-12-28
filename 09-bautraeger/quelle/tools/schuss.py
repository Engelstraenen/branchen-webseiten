"""schuss.py <schema,schema> <breite>x<hoehe>@<dpr> <stand,stand> <zielmuster mit {s} {p}> [Seite]"""
import sys, os, http.server, threading, functools
from playwright.sync_api import sync_playwright
W=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../web')
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=W)); threading.Thread(target=srv.serve_forever,daemon=True).start()
ss,m,ps,ziel=sys.argv[1:5]; SEITE=sys.argv[5] if len(sys.argv)>5 else 'probe-szenen.html'; g,d=m.split('@'); w,h=map(int,g.split('x'))
with sync_playwright() as pw:
    b=pw.chromium.launch(args=['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist'])
    for s in ss.split(','):
        pg=b.new_page(viewport={'width':w,'height':h},device_scale_factor=float(d),has_touch=w<600); L=[]
        pg.on('console',lambda x:L.append(x.text[:900])); pg.on('pageerror',lambda x:L.append('FEHLER '+str(x)[:900])); pg.goto(f'http://127.0.0.1:{srv.server_port}/{SEITE}?schema={s}&pruef&fest')
        try: pg.wait_for_function('window.H&&H.bereit',timeout=60000)
        except Exception: print('nicht bereit')
        for p in ps.split(','):
            f=float(p); pg.evaluate('''p=>{document.documentElement.style.scrollBehavior='auto';const b=document.querySelector('.buehne'),h=document.querySelector('.bild').offsetHeight,N=document.querySelectorAll('.szene').length;scrollTo(0,scrollY+b.getBoundingClientRect().top+p*(b.offsetHeight-h)/(N-1+.1875))}''',f); pg.wait_for_timeout(150); pg.evaluate('()=>H.bild(H.stand())'); pg.wait_for_timeout(120)
            z=ziel.format(s=s,p=p); pg.screenshot(path=z); print(z)
        print(s,*dict.fromkeys(L)); pg.close()
    b.close()
