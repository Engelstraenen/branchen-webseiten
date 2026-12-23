"""Rendert strasse.html und legt site/assets/img/3d-strasse.webp ab (leicht weichgezeichnet wie außerhalb der Schärfe)."""
import asyncio,io,subprocess,os,http.server,threading,functools
from playwright.async_api import async_playwright
from PIL import Image,ImageFilter
subprocess.run('node_modules/.bin/esbuild strasse.js --bundle --format=esm --outfile=strasse.bau.js --log-level=warning',shell=True,check=True)
s=http.server.ThreadingHTTPServer(('127.0.0.1',4741),functools.partial(type('Q',(http.server.SimpleHTTPRequestHandler,),{'log_message':lambda *a:0}),directory='.'));threading.Thread(target=s.serve_forever,daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-angle=metal']);g=await b.new_page(viewport={'width':1200,'height':800})
        g.on('console',lambda m:print(m.text) if m.type in('error','warning') else 0);g.on('pageerror',lambda e:print('FEHLER',e))
        await g.goto('http://127.0.0.1:4741/strasse.html');await g.wait_for_function('window.fertig',timeout=60000)
        d=await g.evaluate("document.querySelector('canvas').toDataURL('image/png')");await b.close();return d
import base64;d=asyncio.run(main());i=Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).convert('RGB');os.remove('strasse.bau.js')
i=i.filter(ImageFilter.GaussianBlur(.9)).resize((3584,1792),3);i.save('../../site/assets/img/3d-strasse.webp',quality=60,method=6);print(i.size,os.path.getsize('../../site/assets/img/3d-strasse.webp'))
