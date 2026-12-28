"""probe.py <ziel.png> <breite>x<hoehe>@<dpr> '<json farben>' 'k=...&h=...&l=...'"""
import sys, json, urllib.parse, http.server, threading, functools, os
from playwright.sync_api import sync_playwright
H=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a): pass
    def translate_path(s,p):
        p=p.split('?')[0]; return os.path.join(H,'tools/probe.html') if p=='/probe' else os.path.join(H,'web',p.lstrip('/'))
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),Q); threading.Thread(target=s.serve_forever,daemon=True).start()
with sync_playwright() as pw:
    b=pw.chromium.launch(args=['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist'])
    a=sys.argv[1:]
    for i in range(0,len(a),4):
        m,d=a[i+1].split('@'); w,h=map(int,m.split('x')); pg=b.new_page(viewport={'width':w,'height':h},device_scale_factor=float(d)); L=[]
        pg.on('console',lambda x:L.append(x.text[:1500])); pg.on('pageerror',lambda x:L.append('FEHLER '+str(x)[:1500]))
        pg.goto(f'http://127.0.0.1:{s.server_port}/probe?f={urllib.parse.quote(a[i+2])}&{a[i+3]}')
        try: pg.wait_for_function('window.da',timeout=40000)
        except Exception: print('nicht da')
        pg.wait_for_timeout(300); pg.screenshot(path=a[i]); print(a[i],*dict.fromkeys(L)); pg.close()
    b.close()
