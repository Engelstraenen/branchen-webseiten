"""Ein Kapitel allein ansehen, ohne die ganze Seite: probe.py <raum> <ausgabe.jpg> [t …] [--groesse 1280x720] [--spiel n]
Startet einen eigenen kleinen Server, baut raum.js frisch in aus/probe-<raum>.js (stört niemand anderen) und legt alle t nebeneinander in ein Bild."""
import sys,json,base64,io,pathlib,subprocess,threading,functools,http.server
from PIL import Image
from playwright.sync_api import sync_playwright
H=pathlib.Path(__file__).parent;W=H.parents[1];a=sys.argv[1:];g='1280x720'
if '--groesse' in a:i=a.index('--groesse');g=a[i+1];del a[i:i+2]
name,ziel=a[0],a[1];T=[float(x) for x in a[2:]] or [0,.5,1];b,h=map(int,g.split('x'))
js=H/f'aus/probe-{name}.js';q=subprocess.run(['npx','esbuild','js/start.js','--bundle','--format=iife','--target=es2021',f'--outfile={js}'],cwd=H,capture_output=True,text=True)
if q.returncode:print(q.stderr[-1500:]);sys.exit(1)
class S(http.server.SimpleHTTPRequestHandler):
    def log_message(*a):pass
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(S,directory=str(W)));threading.Thread(target=s.serve_forever,daemon=True).start();U=f'http://127.0.0.1:{s.server_port}'
CODE="""async([name,b,h,T,mobil])=>{const cv=document.createElement('canvas');cv.width=b;cv.height=h;const gl=cv.getContext('webgl2',{antialias:false,alpha:false});
const r=new Raum3D(gl,cv,{basis:'/site/assets/raum/',version:'?'+Date.now(),klein:mobil,ruhig:false,pruefen:true});r.festeGuete=true;r.groesse(b,h,1);await r.start();await r.hole(name==='suite'?'t5':name);const B=[];let ms=0;
for(const t of T){for(let i=0;i<6;i++){const v=performance.now();const w={dt:.016,zeit:7+i*.016+t*3,zeiger:null,stunde:null};name==='halle'||name==='suite'?r.zeichne({...w,p:t}):r.zeichne({...w,kapitel:name,t});gl.finish();ms=performance.now()-v;}
const n=r.bild.width,m=r.bild.height,p=new Uint8Array(n*m*4);r.r.readRenderTargetPixels(r.bild,0,0,n,m,p);const c=document.createElement('canvas');c.width=n;c.height=m;const x=c.getContext('2d'),d=x.createImageData(n,m);for(let y=0;y<m;y++)d.data.set(p.subarray((m-1-y)*n*4,(m-y)*n*4),y*n*4);for(let i=3;i<d.data.length;i+=4)d.data[i]=255;x.putImageData(d,0,0);B.push(c.toDataURL('image/jpeg',.9));}
return{B,ms,dreiecke:r.r.info.render.triangles}}"""
with sync_playwright() as p:
    br=p.chromium.launch(args=['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist']);pg=br.new_page(viewport=dict(width=400,height=300));pg.on('console',lambda m:print('KONSOLE',m.text[:1200]) if m.type in('error','warning') and 'ReadPixels' not in m.text else None);pg.on('pageerror',lambda e:print('FEHLER',str(e)[:900]))
    pg.goto(U+'/src/raum/leer.html');pg.add_script_tag(url=f'{U}/src/raum/aus/probe-{name}.js');o=pg.evaluate(CODE,[name,b,h,T,b<h]);br.close()
L=[Image.open(io.BytesIO(base64.b64decode(x.split(',')[1]))) for x in o['B']];w=sum(i.width for i in L) if b<h else L[0].width;hh=L[0].height if b<h else sum(i.height for i in L);Z=Image.new('RGB',(w,hh));x=y=0
for i in L:Z.paste(i,(x,y));x,y=(x+i.width,y) if b<h else (x,y+i.height)
pathlib.Path(ziel).parent.mkdir(parents=True,exist_ok=True);Z.save(ziel,quality=90);print(ziel,Z.size,'ms je Bild',round(o['ms'],1),'Dreiecke',o['dreiecke'])
