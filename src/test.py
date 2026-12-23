import asyncio
from playwright.async_api import async_playwright
U='http://localhost:4737/'
M=['--use-angle=metal','--enable-gpu']                      # mit Grafikkarte = 3D-Haus, ohne = flache Fassung
async def raum(g,n):
    try: await g.wait_for_function("document.documentElement.classList.contains('raum')||!document.documentElement.classList.contains('mit-3d')",timeout=60000)
    except Exception: print('FEHLER 3D nicht fertig',n)
    print(n,'3D' if await g.evaluate("document.documentElement.classList.contains('raum')") else 'flach')
async def film(p,n,eng,o,a=[]):
    b=await eng.launch(args=a);c=await b.new_context(**o);g=await c.new_page();g.on('pageerror',lambda x:print('FEHLER',n,x));await g.goto(U);await raum(g,n);await g.wait_for_timeout(700);w=[];H=float(await g.evaluate("document.querySelector('.schacht').dataset.halt"))
    L=await g.evaluate("(document.querySelector('.schacht').offsetHeight-document.querySelector('.kabine').clientHeight)/(7+ +document.querySelector('.schacht').dataset.halt)")
    await g.evaluate(f'scrollTo(0,{3*L})');await g.wait_for_timeout(2500)
    for a in(.02,.2,.4,.54): await g.evaluate(f'scrollTo(0,{(3+a*H/.56)*L})');await g.wait_for_timeout(1300);w.append(await g.evaluate("document.querySelector('.kabine').dataset.film"))
    print('Film',n,w);await b.close()
async def gast(p,a=[]):
    b=await p.chromium.launch(args=a);g=await b.new_page(viewport={'width':1440,'height':810});g.set_default_timeout(6000);g.on('pageerror',lambda x:print('FEHLER',x));await g.goto(U);await raum(g,'gast');await g.wait_for_timeout(700)
    E=lambda:g.evaluate('document.body.dataset.etage')
    async def zu(id): await g.evaluate(f"document.querySelector('.menue a[href=\"#{id}\"]').click()");await g.wait_for_function("i=>document.body.dataset.etage===i&&+getComputedStyle(document.querySelector('#'+i+' .wort')).opacity>.95",arg=id,timeout=9000)
    await zu('halle');await g.click('.anzeige a:nth-of-type(4)');await g.wait_for_timeout(2600);print('Ziffer 6 →',await E())
    r=await g.evaluate("[...document.querySelectorAll('.anzeige a')].map(a=>{const r=a.getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]})")
    await g.mouse.move(*r[3]);await g.mouse.down();await g.mouse.move(*r[2],steps=8);await g.mouse.move(*r[1],steps=8);await g.wait_for_timeout(300);await g.mouse.up();await g.wait_for_timeout(1800);print('Gedreht auf 1 →',await E())
    await g.click('.zeiten button:nth-child(2)');await zu('zimmer');await g.click('button[value=fluss]');await zu('dach');await g.wait_for_timeout(800);await g.evaluate("()=>{const e=document.querySelector('#stunde');e.value=20;e.dispatchEvent(new Event('input'))}");await g.click('#pool');await g.wait_for_timeout(400);await g.screenshot(path='/private/tmp/claude-501/s/443735418413/scratchpad/a_nacht.png')
    print('Merkzettel:',(await g.inner_text('.mit')).replace('\n',' | '));await zu('royal');await g.click('#royal-nehmen');await g.wait_for_timeout(600)
    await g.click('#kal-vor');k=g.locator('.kal button');await k.nth(9).click();await k.nth(12).click();print((await g.inner_text('.zettel dl')).replace('\n',' '),'|',await g.input_value('#zimmerwahl'))
    await g.click('.zettel .knopf');print(await g.inner_text('.meldung'));await g.fill('[name=vorname]','Test');await g.fill('[name=mail]','a@b.de');await g.click('.zettel .knopf');print(await g.inner_text('.meldung'));await b.close()
async def main():
    async with async_playwright() as p: await film(p,'chromium',p.chromium,{},M);await film(p,'webkit',p.webkit,p.devices['iPhone 14']);await gast(p,M);await gast(p)
asyncio.run(main())
