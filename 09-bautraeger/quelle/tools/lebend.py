"""echter Lauf ohne Pruefmodus: durchscrollen, Bilder unterwegs, Menue, Anker, Kopfzeile unten, Konsole. lebend.py <chromium|webkit> [schema:BxH ...]"""
import sys,os,http.server,threading,functools
from playwright.sync_api import sync_playwright
N=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=N+'/web')); threading.Thread(target=srv.serve_forever,daemon=True).start()
art=sys.argv[1]
with sync_playwright() as pw:
    b=pw.chromium.launch(args=['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist']) if art=='chromium' else pw.webkit.launch()
    for a in sys.argv[2:] or ['3:1440x900','3:390x844']:
        s,m=a.split(':'); w,h=map(int,m.split('x')); c=b.new_context(viewport={'width':w,'height':h},device_scale_factor=1,has_touch=w<600); pg=c.new_page(); L=[]; pg.on('console',lambda x:L.append(x.type+': '+x.text[:300])); pg.on('pageerror',lambda x:L.append('FEHLER '+str(x)[:300])); pg.on('response',lambda r:L.append(f'{r.status} {r.url[-40:]}') if r.status>=400 else 0)
        pg.goto(f'http://127.0.0.1:{srv.server_port}/probe-szenen.html?schema={s}'); pg.wait_for_function("document.documentElement.classList.contains('da')||document.documentElement.classList.contains('ohne3d')",timeout=90000); pg.wait_for_timeout(2500)
        z=f'{N}/tmp/l{art[0]}{s}{"m" if w<600 else ""}-'; H=pg.evaluate("document.querySelector('.buehne').offsetHeight")
        for i in range(12):
            for _ in range(10): pg.evaluate(f'scrollBy({{top:{H/118},behavior:"instant"}})'); pg.wait_for_timeout(30)
            pg.screenshot(path=f'{z}{i:02d}.png')
        k="()=>{const k=document.querySelector('.kopf'),s=getComputedStyle(k);return k.className+' '+s.color+' '+s.backgroundColor}"
        pg.evaluate("scrollBy({top:900,behavior:'instant'})"); pg.wait_for_timeout(500); print(' darunter:',pg.evaluate(k)); pg.evaluate("scrollBy({top:-120,behavior:'instant'})"); pg.wait_for_timeout(500); pg.screenshot(path=z+'hoch.png'); print(' zurueck:',pg.evaluate(k))
        for id in ('sanierung','start','tiefbau'):
            pg.evaluate("i=>{document.documentElement.style.scrollBehavior='auto';location.hash=i}",id); pg.wait_for_timeout(2500); print(' Anker',id,pg.evaluate("()=>[...document.querySelectorAll('.szene')].filter(s=>s.querySelector('.bild').classList.contains('da')||s.id=='start'&&scrollY<5).map(s=>s.id+' '+Math.round(s.querySelector('.bild').getBoundingClientRect().top))"))
        pg.screenshot(path=z+'anker.png')
        if w<861: pg.click('.auf'); pg.wait_for_timeout(200); pg.screenshot(path=z+'menue.png'); print(' Menue',pg.evaluate("[...document.querySelectorAll('.menue a')].map(a=>Math.round(a.getBoundingClientRect().height))")); pg.keyboard.press('Escape'); print(' zu',pg.evaluate("document.querySelector('#menue').hidden"))
        print(art,a,pg.evaluate("document.documentElement.className+' quer '+(document.documentElement.scrollWidth-innerWidth)+' Buehne '+(document.querySelector('.buehne').offsetHeight/innerHeight).toFixed(2)"),L); c.close()
    b.close()
