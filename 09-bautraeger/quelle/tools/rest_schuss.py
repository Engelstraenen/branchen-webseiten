"""Abschnitte unter den Szenen fotografieren: python3 rest_schuss.py <schema> ; eigener Server auf freiem Port"""
import sys, threading, functools, http.server
from playwright.sync_api import sync_playwright
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory='web')); threading.Thread(target=s.serve_forever,daemon=True).start()
sch=sys.argv[1]
with sync_playwright() as p:
    b=p.chromium.launch()
    for n,w,h in (('q',1440,900),('h',390,844)):
        g=b.new_page(viewport={'width':w,'height':h}); g.on('console',lambda m:m.type=='error' and print(n,m.text[:140])); g.on('pageerror',lambda e:print(n,'FEHLER',e))
        def ers(r):
            import io, pathlib; from PIL import Image
            n=r.request.url.split('/')[-1].split('?')[0]
            if (pathlib.Path('web/bild')/n).exists(): return r.continue_()
            alt=pathlib.Path('../haken/web/bild')/n.replace('projekt-','')
            if alt.exists(): return r.fulfill(body=alt.read_bytes(),content_type='image/webp')
            m='-m.' in n; W,H=((900,800) if m else (2400,1150)) if 'hof' in n else ((900,360) if m else (2400,620)); o=io.BytesIO(); Image.new('RGB',(W,H),'#9aa').save(o,'webp'); r.fulfill(body=o.getvalue(),content_type='image/webp')
        g.route('**/bild/*',ers)
        g.route('**/js/seite.js*',lambda r:r.abort())
        g.goto(f'http://127.0.0.1:{s.server_port}/index.html?schema={sch}'); g.add_style_tag(content='.szene,#kran,.kopf{display:none!important}'); g.evaluate('document.querySelectorAll("img").forEach(i=>i.loading="eager")'); g.wait_for_timeout(1200)
        print(n,'Bildschirme',round(g.evaluate('document.documentElement.scrollHeight/innerHeight'),2),'quer',g.evaluate('document.documentElement.scrollWidth-innerWidth'))
        print({k:round(v,2) for k,v in g.evaluate('Object.fromEntries([...document.querySelectorAll("main>section:not(.szene),footer")].map(e=>[e.id||"fuss",e.offsetHeight/innerHeight]))').items()})
        g.screenshot(path=f'tmp/rest/{sch}-{n}.png',full_page=True)
    b.close()
