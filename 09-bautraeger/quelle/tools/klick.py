"""Klicktest: Dialog, Auswahl, Formular, Rechner, Menue; Chromium + WebKit-iPhone"""
from playwright.sync_api import sync_playwright
U='http://127.0.0.1:4397/'
with sync_playwright() as p:
  for name,ctx in (('chromium',{'viewport':{'width':1440,'height':900}}),('webkit',p.devices['iPhone 15'])):
    b=getattr(p,name).launch(**({'args':['--use-angle=metal','--enable-gpu']} if name=='chromium' else {})); g=b.new_context(**ctx).new_page(); F=[]; g.on('pageerror',lambda e:F.append(str(e))); g.on('response',lambda r:r.status>399 and F.append(r.url))
    for s in '123':
      g.goto(U+'index.html?schema='+s); g.wait_for_timeout(2500)
      g.locator('#bw-auf').click(timeout=90000); d=g.locator('#bewerbung'); w=d.locator('.weiter'); w.click(); leer=d.locator('.meldung').inner_text()
      for i in range(3): d.locator('fieldset:visible label').nth(1).click(); w.click(); g.wait_for_timeout(200)
      w.click(); leer2=d.locator('.meldung').inner_text(); d.locator('[name=name]').fill('Test'); d.locator('[name=tel]').fill('0'); w.click(); ende=d.locator('.ende').is_visible(); w.click(); g.wait_for_timeout(200)
      print(name,s,'|',leer,'|',leer2,'| Ende',ende,'| zu',not d.is_visible())
      a=g.locator('#anfrage'); a.locator('button').last.click(); print('  Anfrage leer:',a.locator('.meldung').inner_text(),end=' ')
      for k in a.locator('input[required]').all(): k.fill('Test')
      a.locator('button').last.click(); print('| Ende',g.locator('.kontakt .ende').is_visible())
      print('  Links',g.evaluate("[...document.querySelectorAll('a.mehr')].map(a=>a.getAttribute('href')).join(' ')"))
    for u in ('projektentwicklung','tiefbau','wohnungsbau','gewerbebau','sanierung','schluesselfertig'):
      g.goto(U+u+'.html'); g.wait_for_timeout(700); a=g.locator('.ergebnis').inner_text().replace('\n',' '); g.evaluate("()=>{const r=document.querySelector('.rechner input[type=range]'); r.value=r.max; r.dispatchEvent(new Event('input',{bubbles:true}))}"); z=g.locator('.ergebnis').inner_text().replace('\n',' '); print(' ',u,a,'->',z)
    print(name,'Fehler',F); b.close()
