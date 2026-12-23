# Standbilder aus der Szene rendern
from playwright.sync_api import sync_playwright
from PIL import Image
import io
Z='/Users/eugenkelberer/Library/Caches/branchen-webseiten/31-work/31-bestatter/assets/3d/'
with sync_playwright() as p:
    b=p.chromium.launch(channel='chromium',args=['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist'])
    for n,w,h,d in [('stand',1600,900,1.6),('stand-m',432,900,2.5)]:
        g=b.new_page(viewport=dict(width=w,height=h),device_scale_factor=d)
        g.goto('http://localhost:4731/_probe.html'); g.wait_for_function('window.ok',timeout=170000)
        g.evaluate('new Promise(r=>requestAnimationFrame(()=>{s.zeichne(0,0);r()}))')
        i=Image.open(io.BytesIO(g.screenshot(timeout=170000))).convert('RGB'); i.save(Z+n+'.webp',quality=80,method=6); print(n,i.size)
        g.goto('http://localhost:4731/_probe.html?innen'); g.wait_for_function('window.ok',timeout=170000)
        g.evaluate('new Promise(r=>requestAnimationFrame(()=>{s.zeichneInnen(1);r()}))')
        n=n.replace('stand','innen'); i=Image.open(io.BytesIO(g.screenshot(timeout=170000))).convert('RGB'); i.save(Z+n+'.webp',quality=78,method=6); print(n,i.size)
    import os, sys; sys.stdout.flush(); b.close(); os._exit(0)
