"""misst Wortbreiten, Querscroll und Ueberschneidung mit dem Rand"""
import sys,os,http.server,threading,functools
from playwright.sync_api import sync_playwright
W=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../web')
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=W)); threading.Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as pw:
    b=pw.chromium.launch()
    for g in sys.argv[1:]:
        w,h=map(int,g.split('x'))
        for s in '123':
            pg=b.new_page(viewport={'width':w,'height':h}); pg.route('**/seite.js*',lambda r:r.abort()); pg.goto(f'http://127.0.0.1:{srv.server_port}/?schema={s}'); pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(250)
            print(g,s,pg.evaluate('''()=>{const R=e=>{const r=document.createRange();r.selectNodeContents(e);const q=[...r.getClientRects()];return[Math.min(...q.map(a=>a.left)),Math.max(...q.map(a=>a.right)),Math.min(...q.map(a=>a.top)),Math.max(...q.map(a=>a.bottom))].map(Math.round)},o={quer:document.documentElement.scrollWidth-innerWidth};for(const n of['.marke','.punkte','h1','.start p','.tief h2','.tief p','.wohn h2','.wohn p']){const e=document.querySelector(n),t=e.closest('.bild')?.getBoundingClientRect().top||0;if(e.offsetParent===null&&n=='.punkte')continue;const r=R(e);o[n]=[r[0],r[1],r[2]-Math.round(t),r[3]-Math.round(t)].join(' ')}return JSON.stringify(o)}''')); pg.close()
    b.close()
