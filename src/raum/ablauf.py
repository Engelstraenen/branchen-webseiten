"""Ablaufprobe auf der echten Seite: Terrassenwechsel in Bildern, Wellen vom Zeiger, Speicher, Bildrate, Kontextverlust.
ablauf.py <ordner> <BxH[xdpr]>   (Vorschauserver auf 4723 muss laufen)"""
import sys,pathlib,json,time
from playwright.sync_api import sync_playwright
Z=pathlib.Path(sys.argv[1]);Z.mkdir(parents=True,exist_ok=True);g=[float(x) for x in sys.argv[2].split('x')];N=f'{int(g[0])}x{int(g[1])}'
GEHE="p=>{const h=document.querySelector('#halle'),s=document.querySelector('#suite'),e=document.querySelector('#hoehle'),v=innerHeight,a=h.offsetTop,b=s.offsetTop,c=e.offsetTop;scrollTo(0,p<0?a+p*v:p<3?a+(b-a)*p/3:b+(c-b)*(p-3)/3)}"
RATE="""async([von,bis,ms])=>{const lang=[],geh=%s,t=[],s0=performance.now();let l=s0;await new Promise(f=>{const b=j=>{t.push(j-l);if(j-l>30)lang.push([+(von+(bis-von)*(j-s0)/ms).toFixed(2),Math.round(j-l)]);l=j;const q=(j-s0)/ms;if(q>=1)return f();geh(von+(bis-von)*q);requestAnimationFrame(b)};requestAnimationFrame(b)});t.shift();t.sort((a,b)=>a-b);return{lang,bilder:t.length,mittel:+(1000*t.length/t.reduce((a,b)=>a+b)).toFixed(1),median_ms:+t[t.length>>1].toFixed(1),p95_ms:+t[t.length*.95|0].toFixed(1)}}"""%GEHE
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist']);c=b.new_context(viewport=dict(width=int(g[0]),height=int(g[1])),device_scale_factor=g[2] if len(g)>2 else 1,has_touch=g[0]<900);pg=c.new_page();aus=[]
    pg.on('console',lambda m:aus.append(m.type+': '+m.text[:400]));pg.on('pageerror',lambda e:aus.append('FEHLER '+e.stack[:600]))
    netz=[];pg.on('response',lambda r:netz.append((r.url.split('/')[-1].split('?')[0],int(r.headers.get('content-length') or 0))) if '/raum/' in r.url or 'raum.js' in r.url else None)
    pg.add_init_script("let K;Object.defineProperty(window,'Raum3D',{configurable:true,get(){return K},set(v){K=v;const s=v.prototype.start;v.prototype.start=function(){window.R=this;return s.call(this)}}})")
    pg.goto('http://localhost:4723/index.html');pg.wait_for_timeout(1500);print('vor dem Quellkapitel geladen:',netz)
    pg.evaluate(GEHE,-.5);pg.wait_for_function('window.R&&R.jetzt',timeout=60000);pg.wait_for_timeout(1500);print('Raumdateien KB',round(sum(x[1] for x in netz)/1024),[(n,round(k/1024)) for n,k in netz])
    print('Fahrt 9 s',pg.evaluate(RATE,[-1,6,9000]),'Güte',pg.evaluate('R.guete'));print('Fahrt zurück',pg.evaluate(RATE,[6,-1,9000]));print('Speicher',pg.evaluate('JSON.stringify(R.r.info.memory)'))
    pg.evaluate(GEHE,3.4);pg.wait_for_timeout(1800)
    for ziel in('t8','t2','t5'):
        pg.evaluate("s=>document.querySelector(`button[value=${s}]`).click()",ziel);t=time.time()
        for k in range(7):
            pg.screenshot(path=str(Z/f'{N}_wechsel_{ziel}_{k}.jpg'),type='jpeg',quality=80,timeout=90000);pg.wait_for_timeout(max(0,int((k+1)*550-(time.time()-t)*1000)))
        pg.wait_for_timeout(1500);print(ziel,'Raum',pg.evaluate('R.jetzt.name'),'Höhe',pg.evaluate('R.hoehe'),pg.evaluate('JSON.stringify(R.r.info.memory)'),'Räume',pg.evaluate('Object.keys(R.raeume)'))
    x,y=(g[0]*.52,g[1]*.62) if g[0]>900 else (g[0]*.7,g[1]*.38)
    pg.mouse.move(x,y);pg.mouse.down();pg.mouse.up();pg.wait_for_timeout(260);pg.mouse.move(x+60,y+20,steps=6);pg.wait_for_timeout(120);pg.screenshot(path=str(Z/f'{N}_wellen.jpg'),type='jpeg',quality=88);print('Wellen leben',pg.evaluate('R.jetzt.we&&R.jetzt.we.leben'))
    pg.evaluate("()=>{const a=document.querySelector('#papier')||document.querySelector('footer');scrollTo(0,document.body.scrollHeight)}");pg.wait_for_timeout(1500);z=pg.evaluate("()=>{let n=0;const o=R.zeichne;R.zeichne=function(...a){n++;return o.apply(this,a)};return new Promise(f=>setTimeout(()=>{R.zeichne=o;f(n)},1000))}");print('Raumbilder außer Sicht in 1 s:',z)
    pg.evaluate(GEHE,3.4);pg.wait_for_timeout(1500);pg.evaluate("()=>{const c=document.querySelector('canvas');(c.getContext('webgl2')).getExtension('WEBGL_lose_context').loseContext()}");pg.wait_for_timeout(1200);pg.screenshot(path=str(Z/f'{N}_kontextverlust.jpg'),type='jpeg',quality=80);print('nach Kontextverlust',pg.evaluate("[document.documentElement.className,document.querySelector('.buehne img').currentSrc.split('/').pop()]"));print('Konsole',aus);b.close()
