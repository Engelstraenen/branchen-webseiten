"""Standbilder rechnen: standbild.py <name> [entwurf]. Kamera je Bild unten; Ausgabe web/bild/<ziel>.webp + -m (+ json mit Punkten)"""
import os,io,sys,json,base64,http.server,threading,functools,subprocess
from PIL import Image
from playwright.sync_api import sync_playwright
N=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')); Image.MAX_IMAGE_PIXELS=None
HAUS=dict(gier=-.46,nick=.13,fov=9,haus=1,schatten=.50,saum=.55)
B={'hof':dict(ziel='bauhof',b=2800,h=1800,gier=.46,nick=.50,fov=13,hoehe=4.6,mitte=[.05,.36,.1],kraft=.70,wandkraft=.30,w=2400,m=1100,tafel='HAKENHÖHE',json=1,schatten=.42),
   'helme':dict(ziel='helme',b=2700,h=560,gier=0,nick=.035,fov=11,tafel='H',tafelh=1024,schatten=.0,wandkraft=.35,hoehe=6.66*560/2700,mitte=[0,0,.2],w=2400,m=None),
   'helmeHandy':dict(ziel='helme-m',b=1300,h=900,gier=0,nick=.035,fov=11,tafel='H',tafelh=1024,schatten=.0,wandkraft=.35,hoehe=3.82*900/1300,mitte=[0,-.6,.2],w=1200,m=None)}
for k in 'steigerhang moertelgasse lotpunkt kranbahn ziegelwiese'.split(): B['haus-'+k]={**HAUS,'ziel':'projekt-'+k,'b':2000,'h':2000,'lang':1600,'m':900}
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=N)); threading.Thread(target=srv.serve_forever,daemon=True).start()
subprocess.run([N+'/../node_modules/.bin/esbuild',N+'/src/standbild.js','--bundle','--format=esm','--target=es2022','--log-level=warning','--define:VERSION="1"',f'--outfile={N}/tmp/js/standbild.js'],check=True)
open(N+'/tmp/stand.html','w').write('<!doctype html><meta charset=utf-8><link rel=stylesheet href=/web/css/seite.css><canvas></canvas><script type=module src=js/standbild.js></script>')
B['hofHoch']={**B['hof'],'modell':'hof','ziel':'bauhof-hoch','b':1500,'h':1900,'gier':1.12,'nick':.72,'hoehe':8.7,'mitte':[.35,0,-.2],'w':1200,'m':None}
name=sys.argv[1]; ent=len(sys.argv)>2; o=dict(B[name]); ss=1 if ent else 2; mod=o.pop('modell',name); P=json.load(open(f'{N}/tmp/modell/{mod}.json'))
with sync_playwright() as pw:
    b=pw.chromium.launch(args=['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist']); pg=b.new_page(viewport={'width':900,'height':600}); f=[]; pg.on('console',lambda m:f.append(m.text) if m.type in('error','warning') else None); pg.on('pageerror',lambda e:f.append(str(e))); pg.goto(f'http://127.0.0.1:{srv.server_port}/tmp/stand.html'); pg.wait_for_function('window.da',timeout=100000)
    k={x:o[x] for x in o if x not in('ziel','mitte','w','m','json','haus','lang')}; k.update(b=o['b']*ss,h=o['h']*ss); 
    if 'mitte' in o: k['ziel']=o['mitte']
    if o.get('haus'): m=P.pop('_mass'); k['hoehe']=m['hoehe']; k['ziel']=m['ziel']; k['tafel']=m.get('tafel') or 'H'
    p=pg.evaluate('([n,k,p])=>bild(n,k,p)',[mod,k,P]); d=pg.evaluate("document.querySelector('canvas').toDataURL('image/png')"); b.close()
im=Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).convert('RGBA'); a=im.getchannel('A'); x=list(a.point(lambda v:255 if v>5 else 0).getbbox()); print('Kasten',x,im.size,f[:4]); r=4*ss; x=[max(0,x[0]-r),max(0,x[1]-r),min(im.width,x[2]+r),min(im.height,x[3]+r)]; W,H=im.size; im=im.crop(x)
if ent: g=Image.new('RGBA',im.size,sys.argv[2]); g.alpha_composite(im); g.convert('RGB').save(f'{N}/tmp/{o["ziel"]}.png'); print(g.size); sys.exit()
for g,z in ((o.get('w') or o['lang'],''),(o['m'],'-m')):
    if not g: continue
    s=g/(max(im.size) if 'lang' in o else im.width); j=im.convert('RGBa').resize((round(im.width*s),round(im.height*s)),Image.LANCZOS).convert('RGBA'); q=f'{N}/web/bild/{o["ziel"]}{z}.webp'; j.save(q,quality=86,method=6,alpha_quality=92); print(q,j.size,os.path.getsize(q)//1024,'KB')
if o.get('json'): json.dump({k:{'x':round((v[0]*W-x[0])/im.width,4),'y':round((v[1]*H-x[1])/im.height,4)} for k,v in p.items()},open(f'{N}/web/bild/{o["ziel"]}.json','w'))
