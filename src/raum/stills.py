"""Standbilder aus den 3D-Räumen: Rückfall der Technik-Fassung (p1–p8), Titelbilder der Unterseiten (u-*), Bilder der Minimal-Fassung (m-*).
stills.py [name …]  Jede Zeile: Ziel, Raum, t bzw. p, Stunde, Kamera quer, Kamera hochkant (None = Bahn). Kamera = [x,y,z,Drehung,Neigung,Blickwinkel,Fluchtpunkt x,y]"""
import sys,json,base64,io,pathlib,subprocess,threading,functools,http.server
from PIL import Image,ImageFilter
from playwright.sync_api import sync_playwright
H=pathlib.Path(__file__).parent;W=H.parents[1];Z=W/'site/assets/img'
B=json.loads((H/'stills.json').read_text());nur=sys.argv[1:]
subprocess.run(['npx','esbuild','js/start.js','--bundle','--format=iife','--target=es2021',f'--outfile={H/"aus/probe-stills.js"}'],cwd=H,check=True,capture_output=True)
class S(http.server.SimpleHTTPRequestHandler):
    def log_message(*a):pass
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(S,directory=str(W)));threading.Thread(target=s.serve_forever,daemon=True).start();U=f'http://127.0.0.1:{s.server_port}'
CODE="""async([raum,t,stunde,blick,b,h,W,Hh])=>{const cv=document.createElement('canvas');cv.width=W;cv.height=Hh;const gl=cv.getContext('webgl2',{antialias:false,alpha:false}),r=new Raum3D(gl,cv,{basis:'/site/assets/raum/',version:'?'+Date.now(),klein:false,ruhig:false});r.festeGuete=true;r.groesse(b,h,W/b);await r.start();const haus=['halle','t2','t5','t8'].includes(raum);if(haus&&raum!=='halle')r.suite=raum;await r.hole(raum);r.blick=blick;
for(let i=0;i<8;i++){const w={dt:.016,zeit:9+i*.016,zeiger:null,stunde};haus?r.zeichne({...w,p:t}):r.zeichne({...w,kapitel:raum,t});gl.finish();}
const n=r.bild.width,m=r.bild.height,p=new Uint8Array(n*m*4);r.r.readRenderTargetPixels(r.bild,0,0,n,m,p);const c=document.createElement('canvas');c.width=n;c.height=m;const x=c.getContext('2d'),d=x.createImageData(n,m);for(let y=0;y<m;y++)d.data.set(p.subarray((m-1-y)*n*4,(m-y)*n*4),y*n*4);for(let i=3;i<d.data.length;i+=4)d.data[i]=255;x.putImageData(d,0,0);const o=c.toDataURL('image/png');gl.getExtension('WEBGL_lose_context')?.loseContext();return o}"""
with sync_playwright() as p:
    br=p.chromium.launch(args=['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist'])
    for n,(raum,t,st,kq,kh,hoch) in B.items():
        if nur and n not in nur:continue
        for end,b,h,q in [('',1600,900,2.4)]+([('-m',430,932,3.6)] if hoch else []):
            g=br.new_page();g.on('console',lambda m:print(n,m.text[:300]) if m.type=='error' else None);g.goto(U+'/src/raum/leer.html');g.add_script_tag(url=U+'/src/raum/aus/probe-stills.js')
            i=Image.open(io.BytesIO(base64.b64decode(g.evaluate(CODE,[raum,t,st,kh if end else kq,b,h,round(b*q),round(h*q)]).split(',')[1]))).convert('RGB');g.close();i=i.resize((2560,1440) if not end else (1080,2341),Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.2,45,2));i.save(Z/f'{n}{end}.webp',quality=80,method=6);print(n+end,i.size,(Z/f'{n}{end}.webp').stat().st_size//1000,'KB')
    br.close()
