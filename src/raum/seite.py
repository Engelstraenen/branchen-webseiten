"""Bilder der echten Seite: seite.py <ordner> <BxH[xdpr]> p[:stunde[:suite]] …  p wie in fahrt.js. Optionen: ruhig, ohnegl, js=…"""
import sys,pathlib
from playwright.sync_api import sync_playwright
Z=pathlib.Path(sys.argv[1]);Z.mkdir(parents=True,exist_ok=True);g=[float(x) for x in sys.argv[2].split('x')];R=sys.argv[3:];ruhig='ruhig' in R;ohne='ohnegl' in R;js=[a[3:] for a in R if a.startswith('js=')];J=[a.split(':') for a in R if a not in('ruhig','ohnegl') and not a.startswith('js=')]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--disable-gpu','--disable-software-rasterizer','--disable-3d-apis'] if ohne else ['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist'])
    c=b.new_context(viewport=dict(width=int(g[0]),height=int(g[1])),device_scale_factor=g[2] if len(g)>2 else 1,has_touch=g[0]<900,reduced_motion='reduce' if ruhig else 'no-preference');pg=c.new_page();pg.on('console',lambda m:print('KONSOLE',m.type,m.text[:900]));pg.on('pageerror',lambda e:print('FEHLER',e.stack[:900]))
    pg.goto('http://localhost:4723/index.html');pg.wait_for_timeout(1200);print('gl',pg.evaluate("document.documentElement.className"))
    POS="p=>{const h=document.querySelector('#halle'),s=document.querySelector('#suite'),e=document.querySelector('#hoehle'),v=innerHeight;const a=h.offsetTop,b=s.offsetTop,c=e.offsetTop;const y=p<0?a+p*v:p<3?a+(b-a)*p/3:b+(c-b)*(p-3)/3;scrollTo(0,y);return y}"
    pg.evaluate(POS,-.9);pg.wait_for_timeout(500)
    if not ohne:
        try:pg.wait_for_function("document.querySelector('script[src*=\"raum.js\"]')",timeout=20000)
        except Exception:print('raum.js nicht geladen')
        pg.wait_for_timeout(5000)
    for a in js:print(pg.evaluate(a))
    for j in J:
        h=j[1] if len(j)>1 and j[1] else '';s=j[2] if len(j)>2 else ''
        if s:pg.evaluate("s=>document.querySelector(`button[value=${s}]`).click()",s)
        if h:pg.evaluate("u=>{const e=document.querySelector('#uhr');e.value=u;e.dispatchEvent(new Event('input'))}",h)
        pg.evaluate(POS,float(j[0]));pg.wait_for_timeout(5200 if s else 2200);n=f"s{int(g[0])}x{int(g[1])}_p{j[0]}{'_h'+h if h else ''}{'_'+s if s else ''}{'_ruhig' if ruhig else ''}{'_ohnegl' if ohne else ''}.jpg";pg.screenshot(path=str(Z/n),type='jpeg',quality=88,timeout=90000);print(n)
    b.close()
