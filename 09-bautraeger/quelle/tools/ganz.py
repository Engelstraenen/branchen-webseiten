"""Ganze Startseite durchrollen: ganz.py <schema> <q|h>  -> tmp/ganz/<s>-<g>-NN.png"""
import sys, pathlib; q=pathlib.Path('tools/rest_schuss.py').read_text().split("with sync_playwright")[0]; exec(q)
from PIL import Image
g_=sys.argv[2]; w,h=(1440,900) if g_=='q' else (390,844); pathlib.Path('tmp/ganz').mkdir(exist_ok=True,parents=True)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-angle=metal','--enable-gpu']); g=b.new_page(viewport={'width':w,'height':h}); g.on('pageerror',lambda e:print('FEHLER',e)); g.on('console',lambda m:m.type in('error','warning') and '404' not in m.text and print(m.text[:160]))
    g.goto(f'http://127.0.0.1:{s.server_port}/index.html?schema={sch}'); g.wait_for_timeout(4000)
    H=g.evaluate('document.documentElement.scrollHeight'); print('Bildschirme',H/h)
    ids=['start','projektentwicklung','tiefbau','wohnungsbau','gewerbebau','sanierung','schluesselfertig','betrieb','team','projekte','kontakt','stimmen']; T=[]
    for i,k in enumerate(ids):
        g.evaluate("k=>document.getElementById(k).scrollIntoView({behavior:'instant'})",k); g.wait_for_timeout(2600); f=f'tmp/ganz/{sch}-{g_}-{i:02d}.png'; g.screenshot(path=f); T.append(Image.open(f).convert('RGB'))
    n=4 if g_=='q' else 6; z=.4 if g_=='q' else .62; T=[t.resize((int(w*z),int(h*z))) for t in T]; B=Image.new('RGB',(n*(T[0].width+8),-(-len(T)//n)*(T[0].height+8)),'#777')
    for i,t in enumerate(T): B.paste(t,((i%n)*(t.width+8),(i//n)*(t.height+8)))
    B.save(f'tmp/ganz/blatt-{sch}-{g_}.png'); b.close()
