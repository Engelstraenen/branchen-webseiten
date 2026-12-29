import threading,functools,http.server,sys; from playwright.sync_api import sync_playwright; from PIL import Image
H=functools.partial(http.server.SimpleHTTPRequestHandler,directory='web'); H.log_message=lambda *a:None
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),H); threading.Thread(target=s.serve_forever,daemon=True).start()
with sync_playwright() as p:
  b=p.chromium.launch()
  for g_,w,h in (('q',1440,900),('h',390,844)):
    g=b.new_page(viewport={'width':w,'height':h}); F=[]; g.on('pageerror',lambda e:F.append(str(e))); g.on('response',lambda r:r.status>399 and F.append(r.url)); g.goto(f'http://127.0.0.1:{s.server_port}/minimal/index.html'); g.wait_for_timeout(800)
    H_=g.evaluate('document.documentElement.scrollHeight')
    for y in range(0,H_,h): g.evaluate(f'scrollTo({{top:{y},behavior:"instant"}})'); g.wait_for_timeout(120)
    g.evaluate('scrollTo({top:0,behavior:"instant"})'); g.wait_for_timeout(300); print(g_,round(H_/h,1),'quer',g.evaluate('document.documentElement.scrollWidth-innerWidth'),F); g.screenshot(path=f'tmp/mini-{g_}.png',full_page=True)
  b.close()
im=Image.open('tmp/mini-q.png'); H=im.height//2; B=Image.new('RGB',(2900,H+2),'#777'); B.paste(im.crop((0,0,1440,H)),(0,0)); B.paste(im.crop((0,H,1440,im.height)),(1450,0)); B.resize((1500,round((H+2)*1500/2900))).save('tmp/mini-qb.png')
im=Image.open('tmp/mini-h.png').convert('RGB'); n=5; H=-(-im.height//n); B=Image.new('RGB',(n*400,H),'#777'); [B.paste(im.crop((0,i*H,390,min(im.height,(i+1)*H))),(i*400,0)) for i in range(n)]; B.save('tmp/mini-hb.png')
