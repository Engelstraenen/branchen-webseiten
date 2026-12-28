"""Standbilder der sechs Lasten mit durchsichtigem Grund, dazu haken-frei (Seile oben buendig): bild/last-<id>.webp (laengste Seite 1800) und -m (900). lastbild.py [id,id]"""
import os,io,sys,base64,http.server,threading,functools
from PIL import Image
from playwright.sync_api import sync_playwright
N=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'); Image.MAX_IMAGE_PIXELS=None
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=N+'/web')); threading.Thread(target=srv.serve_forever,daemon=True).start()
ID='projektentwicklung tiefbau wohnungsbau gewerbebau sanierung schluesselfertig'.split(); nur=sys.argv[1].split(',') if len(sys.argv)>1 else ID
with sync_playwright() as pw:
    b=pw.chromium.launch(args=['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist']); pg=b.new_page(viewport={'width':1440,'height':900}); pg.goto(f'http://127.0.0.1:{srv.server_port}/probe-szenen.html?schema=3&pruef'); pg.wait_for_function('window.H&&H.bereit',timeout=170000)
    if 'haken-frei' in nur:
        d=pg.evaluate('''()=>{const s=H.s,w={...H.F.w[0],schatten:'#000000',k:.26},[gi,ni]=[.05,-.03],h=2.5,f=13,d=h/2/Math.tan(f*Math.PI/360),p=.02;s.gross(2400,3000,1);s.zeig('hakenA');Object.assign(s.st,{x:0,y:0,a:0,b:0,a2:0,b2:0,dreh:0});const C=s.cam;C.clearViewOffset();C.fov=f;C.aspect=.8;C.position.set(Math.sin(gi)*Math.cos(ni)*d,p+Math.sin(ni)*d,Math.cos(gi)*Math.cos(ni)*d);C.lookAt(0,p,0);C.near=d-4;C.far=d+6;C.updateProjectionMatrix();s.farben(w,w,-1);s.zeichne();return document.querySelector('#kran').toDataURL('image/png')}''')
        im=Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).convert('RGBA'); x=im.getchannel('A').point(lambda v:255 if v>5 else 0).getbbox(); im=im.crop((x[0],0,x[2],x[3]))
        for g,z in ((1800,''),(900,'-m')):
            k=g/im.height; j=im.convert('RGBa').resize((round(im.width*k),g),Image.LANCZOS).convert('RGBA'); f=f'{N}/web/bild/haken-frei{z}.webp'; j.save(f,quality=88,method=6,alpha_quality=92); print('haken-frei'+z,j.size,os.path.getsize(f)//1024,'KB')
    for id in [i for i in nur if i!='haken-frei']:
        i=ID.index(id)+1
        d=pg.evaluate('''i=>{const s=H.s,L=H.LAST[i],w={...H.F.w[i],schatten:'#000000',k:.34},[gi,ni]=L.blick,G=7.2,B=3240,f=13,d=G/2/Math.tan(f*Math.PI/360),p=-2.35;s.gross(B,B,1);s.zeig(L.haken,L.last);s.S.kette.color.set(w.kette);s.S.gestell.color.set(w.kette);Object.assign(s.st,{x:0,y:0,a:0,b:0,a2:0,b2:0,dreh:0});const C=s.cam;C.clearViewOffset();C.fov=f;C.aspect=1;C.position.set(Math.sin(gi)*Math.cos(ni)*d,p+Math.sin(ni)*d,Math.cos(gi)*Math.cos(ni)*d);C.lookAt(0,p,0);C.near=d-7;C.far=d+9;C.updateProjectionMatrix();s.U.uRaum.value=.1;s.U.uSpiegel.value=.3;Object.assign(s.W,{lichtY:L.p*.87,halb:4.6,mitte:L.p*.8,abst:.85,weich:.20});s.farben(w,w,-1);s.zeichne();return document.querySelector('#kran').toDataURL('image/png')}''',i)
        im=Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).convert('RGBA'); a=im.getchannel('A'); x=a.point(lambda v:255 if v>7 else 0).getbbox(); hart=a.point(lambda v:255 if v>200 else 0).getbbox()
        # oben kurz ueber dem Hakenschaft abschneiden: y=+.16 m, 450 px je m
        o=round(1620-(2.35+.16)*450); im=im.crop((max(0,min(x[0],hart[0]-10)),o,min(im.width,x[2]),min(im.height,max(x[3],hart[3]+8))))
        for g,z in ((1800,''),(900,'-m')):
            k=g/max(im.size); j=im.convert('RGBa').resize((round(im.width*k),round(im.height*k)),Image.LANCZOS).convert('RGBA'); f=f'{N}/web/bild/last-{id}{z}.webp'; j.save(f,quality=86,method=6,alpha_quality=92); print(id+z,j.size,os.path.getsize(f)//1024,'KB')
    b.close()
