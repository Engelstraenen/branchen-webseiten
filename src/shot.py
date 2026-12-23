import asyncio
from playwright.async_api import async_playwright
from PIL import Image
o='/private/tmp/claude-501/s/443735418413/scratchpad/a_'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-angle=metal'])
        async def g(n,w,h,m):
            c=await b.new_context(viewport={'width':w,'height':h},has_touch=bool(m),is_mobile=bool(m));s=await c.new_page()
            s.on('console',lambda x:print(n,x.type,x.text) if x.type in('error','warning') else 0);s.on('pageerror',lambda x:print('FEHLER',n,x))
            await s.goto('http://localhost:4737/')
            try: await s.wait_for_function("document.documentElement.classList.contains('raum')||!document.documentElement.classList.contains('mit-3d')",timeout=60000)
            except Exception: print('FEHLER 3D nicht fertig',n)
            await s.wait_for_timeout(1200)
            L=await s.evaluate("(document.querySelector('.schacht').offsetHeight-innerHeight)/(7+ +document.querySelector('.schacht').dataset.halt)");q=[0,.78,1.3,1.78,2.3,3.3,4.3,5.3,6.3,6.78,7.12,7.5]
            for i,x in enumerate(q): await s.evaluate(f'scrollTo(0,{x*L})');await s.wait_for_timeout(1100);await s.screenshot(path=f'{o}{n}{i}.png')
            await s.evaluate("scrollTo(0,document.querySelector('#buchen').offsetTop)");await s.wait_for_timeout(700);await s.screenshot(path=f'{o}{n}12.png')
        await g('d',1440,810,0);await g('m',390,844,1);await b.close()
asyncio.run(main())
for n,w,h,c in(('d',640,360,3),('m',260,563,7)):
    s=Image.new('RGB',(w*c,h*-(-13//c)),'white')
    for i in range(13): s.paste(Image.open(f'{o}{n}{i}.png').convert('RGB').resize((w,h)),(i%c*w,i//c*h))
    s.save(f'{o}bogen_{n}.jpg',quality=88)
