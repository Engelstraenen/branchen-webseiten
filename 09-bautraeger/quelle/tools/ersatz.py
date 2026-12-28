"""stehendes Bild des Hakens je Schema fuer Geraete ohne WebGL, und Probe, dass es dann erscheint"""
import os,io,base64,http.server,threading,functools
from PIL import Image
from playwright.sync_api import sync_playwright
N=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=N+'/web')); threading.Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as pw:
    b=pw.chromium.launch(args=['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist'])
    for s in '123':
        pg=b.new_page(viewport={'width':1440,'height':900}); pg.goto(f'http://127.0.0.1:{srv.server_port}/probe-szenen.html?schema={s}&pruef'); pg.wait_for_function('window.H&&H.bereit',timeout=170000); d=pg.evaluate("()=>{H.s.wand.material.uniforms.k.value=0;const f=H.s.farben;H.s.farben=(...a)=>{f(...a);H.s.wand.material.uniforms.k.value=0};H.bild(0);return document.querySelector('#kran').toDataURL('image/png')}"); i=Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))); x=i.getchannel('A').point(lambda v:255 if v>20 else 0).getbbox(); i.crop((x[0]-6,0,x[2]+6,x[3]+6)).save(f'{N}/web/bild/haken-{s}.webp',quality=88); pg.close()
        pg=b.new_page(viewport={'width':1440,'height':900}); pg.add_init_script("HTMLCanvasElement.prototype.getContext=()=>null"); pg.goto(f'http://127.0.0.1:{srv.server_port}/probe-szenen.html?schema={s}'); pg.wait_for_timeout(1500); pg.screenshot(path=f'{N}/tmp/e{s}-0.png')
        for i,id in enumerate('projektentwicklung tiefbau wohnungsbau gewerbebau sanierung schluesselfertig'.split(),1):
            if s!='3' and i>2: break
            for w,h in ((1440,900),(390,844)):
                pg.set_viewport_size({'width':w,'height':h}); pg.evaluate("i=>{document.documentElement.style.scrollBehavior='auto';document.getElementById(i).scrollIntoView()}",id); pg.wait_for_timeout(700); pg.screenshot(path=f'{N}/tmp/e{s}-{i}-{w}.png')
        pg.close()
    b.close()
