"""Bilder der Szene ohne Seite: pruef.py <ziel-ordner> <BxH[xdpr]> p[:stunde[:suite]] …"""
import sys,functools,threading,http.server,pathlib
from playwright.sync_api import sync_playwright
W=pathlib.Path(__file__).parents[2];Z=pathlib.Path(sys.argv[1]);Z.mkdir(parents=True,exist_ok=True);g=[float(x) for x in sys.argv[2].split('x')]
class S(http.server.SimpleHTTPRequestHandler):
    def log_message(*a):pass
    extensions_map={**http.server.SimpleHTTPRequestHandler.extensions_map,'.webp':'image/webp'}
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(S,directory=str(W)));threading.Thread(target=s.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist'])
    JS=[a[3:] for a in sys.argv[3:] if a.startswith('js=')];J=[a.split(':') for a in sys.argv[3:] if not a.startswith('js=')];su={j[2] if len(j)>2 else 't5' for j in J}
    for x in su:
        pg=b.new_page(viewport=dict(width=int(g[0]),height=int(g[1])),device_scale_factor=g[2] if len(g)>2 else 1);pg.on('console',lambda m:print('KONSOLE',m.type,m.text[:1500]));pg.on('pageerror',lambda e:print('FEHLER',e))
        pg.goto(f'http://127.0.0.1:{s.server_port}/src/raum/pruef.html?suite={x}');pg.wait_for_function('window.fertig',timeout=180000);print(x,'Start ms',pg.evaluate('window.startzeit'))
        for a in JS:print(pg.evaluate(a))
        for j in J:
            if (j[2] if len(j)>2 else 't5')!=x:continue
            h=j[1] if len(j)>1 and j[1] else 'null';r=pg.evaluate(f'R.uhr=null;male({j[0]},{h},2)');n=f'{int(g[0])}_p{j[0]}_h{h}_{x}.jpg';pg.screenshot(path=str(Z/n),type='jpeg',quality=90,timeout=90000);print(n,r)
        pg.close()
    b.close()
