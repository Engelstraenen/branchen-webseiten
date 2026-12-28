import sys, pathlib; q=pathlib.Path('tools/rest_schuss.py').read_text().split("with sync_playwright")[0]; exec(q)
import io; from PIL import Image, ImageDraw
def ers(r):
    n=r.request.url.split('/')[-1].split('?')[0]
    if (pathlib.Path('web/bild')/n).exists(): return r.continue_()
    im=Image.new('RGBA',(900,900) if '-m' in n else (1800,1400),(0,0,0,0)); ImageDraw.Draw(im).rectangle([im.width*.15,im.height*.35,im.width*.85,im.height*.9],fill='#999'); o=io.BytesIO(); im.save(o,'webp'); r.fulfill(body=o.getvalue(),content_type='image/webp')
A=['projektentwicklung','tiefbau','wohnungsbau','gewerbebau','sanierung','schluesselfertig','impressum']
with sync_playwright() as p:
    b=p.chromium.launch()
    for n,w,h in (('q',1440,900),('h',390,844)):
        T=[]
        for a in A:
            g=b.new_page(viewport={'width':w,'height':h}); g.on('pageerror',lambda e:print(a,n,'FEHLER',e)); g.route('**/bild/*',ers); g.goto(f'http://127.0.0.1:{s.server_port}/{a}.html?schema={sch}'); g.wait_for_timeout(500)
            print(a,n,round(g.evaluate('document.documentElement.scrollHeight/innerHeight'),1),'quer',g.evaluate('document.documentElement.scrollWidth-innerWidth')); g.screenshot(path=f'tmp/rest/u-{a}-{n}.png',full_page=True); T.append(Image.open(f'tmp/rest/u-{a}-{n}.png').convert('RGB')); g.close()
        z=.42 if n=='q' else .6; T=[t.resize((int(t.width*z),int(t.height*z))) for t in T]
        for k in (0,3): 
            U=T[k:k+3] if n=='q' else (T if k==0 else []); 
            if U: B=Image.new('RGB',(sum(t.width+10 for t in U),max(t.height for t in U)),'#888'); x=0; [ (B.paste(t,(sum(v.width+10 for v in U[:i]),0))) for i,t in enumerate(U)]; B.save(f'tmp/rest/blatt-{n}{k}.png')
    b.close()
