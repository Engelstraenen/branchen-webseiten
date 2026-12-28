import sys; from playwright.sync_api import sync_playwright
with sync_playwright() as p:
  for g_,w,h in (('q',1440,900),('h',390,844)):
    b=p.chromium.launch(args=['--use-angle=metal','--enable-gpu']); g=b.new_page(viewport={'width':w,'height':h},device_scale_factor=1.4)
    g.goto('http://127.0.0.1:4397/index.html?schema='+sys.argv[1]); g.wait_for_timeout(2500)
    for k in sys.argv[2:]:
      e=g.locator('#'+k); e.scroll_into_view_if_needed(timeout=90000); g.wait_for_timeout(1500); e.screenshot(path=f'tmp/teil-{k}-{g_}.png',timeout=120000)
    print(g_,g.evaluate("document.documentElement.scrollWidth-innerWidth"),g.evaluate("[...document.querySelectorAll('.punkt')].map(e=>{const r=e.getBoundingClientRect();return [e.innerText,r.left|0,r.top|0,r.right|0,r.bottom|0].join(' ')}).join(' | ')")); b.close()
