#!/usr/bin/env python3
"""Baut alle Seiten des Golfclub Hohe Weide aus Teilen (Kopf, Fuß, Inhalte)."""
import os, re
D = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.dirname(D)
V = open(os.path.join(D, 'VERSION')).read().strip() if os.path.exists(os.path.join(D, 'VERSION')) else '1'

LOGO = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 29V9M16 9c-3-4-7-5-11-4 3 2 6 4 11 4zm0 0c3-5 7-7 12-6-3 3-6 6-12 6zm0 6c-4-2-8-2-12 0 4 1 8 1 12 0zm0 0c4-3 9-3 13-1-4 2-9 2-13 1z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>'

NAV = [('index.html#start', 'Der Platz'), ('index.html#einsteigen', 'Golf lernen'), ('index.html#startzeiten', 'Startzeiten'),
       ('restaurant.html', 'Restaurant'), ('mitgliedschaft.html', 'Mitgliedschaft'), ('index.html#app', 'App'), ('index.html#bewertungen', 'Bewertungen')]

def head(title, desc, preload=None):
    pl = ''
    if preload:
        pl = (f'<link rel="preload" as="image" href="{preload}-m.webp" media="(max-width:900px)" fetchpriority="high">'
              f'<link rel="preload" as="image" href="{preload}{'-d' if preload.endswith('poster') else ''}.webp" media="(min-width:901px)" fetchpriority="high">')
    return f'''<!doctype html><html lang="de" data-v="{V}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{title}</title><meta name="description" content="{desc}">
<meta name="theme-color" content="#3f5b3a"><meta name="robots" content="noindex">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; img-src 'self' data: blob:; media-src 'self' blob:; style-src 'self' 'unsafe-inline'; script-src 'self'; connect-src 'self'; font-src 'self'; base-uri 'self'; form-action 'self'">
<meta name="referrer" content="strict-origin-when-cross-origin">
<link rel="preload" as="font" type="font/woff2" href="fonts/fraunces-latin.woff2" crossorigin>
{pl}<link rel="stylesheet" href="style.css?v={V}"><link rel="icon" href="app/icon.svg" type="image/svg+xml"><link rel="manifest" href="app/manifest.webmanifest">
</head>'''

def header(dark_top=True):
    items = ''.join(f'<li><a href="{h}">{t}</a></li>' for h, t in NAV)
    return f'''<body class="{'dark-top' if dark_top else ''}"><a class="skip" href="#main">Zum Inhalt springen</a>
<header class="hdr"><a class="logo" href="index.html" aria-label="Golfclub Hohe Weide, Startseite">{LOGO}<span>Hohe Weide<small>GOLFCLUB</small></span></a>
<ul class="nav" id="nav">{items}</ul><a class="btn" href="index.html#startzeiten">Startzeit buchen</a>
<button class="burger" aria-label="Menü" aria-expanded="false" aria-controls="nav"><span></span><span></span><span></span></button></header>'''

ICON = {
 'Instagram': '<path d="M12 7a5 5 0 100 10 5 5 0 000-10zm0 8.2A3.2 3.2 0 1112 8.8a3.2 3.2 0 010 6.4zM17.3 5.6a1.2 1.2 0 100 2.4 1.2 1.2 0 000-2.4zM12 2.5c-2.6 0-2.9 0-3.9.1C4.6 2.8 2.8 4.6 2.6 8.1c-.1 1-.1 1.3-.1 3.9s0 2.9.1 3.9c.2 3.5 2 5.3 5.5 5.5 1 .1 1.3.1 3.9.1s2.9 0 3.9-.1c3.5-.2 5.3-2 5.5-5.5.1-1 .1-1.3.1-3.9s0-2.9-.1-3.9c-.2-3.5-2-5.3-5.5-5.5-1-.1-1.3-.1-3.9-.1z"/>',
 'Facebook': '<path d="M13.5 21v-7.5H16l.4-3H13.5V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3z"/>',
 'YouTube': '<path d="M21.6 7.2a2.5 2.5 0 00-1.8-1.8C18.3 5 12 5 12 5s-6.3 0-7.8.4A2.5 2.5 0 002.4 7.2 26 26 0 002 12a26 26 0 00.4 4.8 2.5 2.5 0 001.8 1.8C5.7 19 12 19 12 19s6.3 0 7.8-.4a2.5 2.5 0 001.8-1.8A26 26 0 0022 12a26 26 0 00-.4-4.8zM10 15V9l5.2 3L10 15z"/>',
 'WhatsApp': '<path d="M12 2.5a9.5 9.5 0 00-8.2 14.3L2.5 21.5l4.8-1.3A9.5 9.5 0 1012 2.5zm5.5 13.3c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.8-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6c-.2.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.7-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3z"/>',
}

def footer():
    soc = ''.join(f'<a href="#" data-demo-social="{n}" aria-label="{n} (Demo-Betrieb, Kanal folgt)" title="{n} – Demo, Kanal folgt"><svg viewBox="0 0 24 24" aria-hidden="true">{p}</svg></a>' for n, p in ICON.items())
    return f'''<footer class="ftr"><div class="wrap">
<div class="cols">
 <div><a class="logo" href="index.html" style="color:#fff">{LOGO}<span>Hohe Weide<small>GOLFCLUB</small></span></a>
 <p style="margin-top:16px;max-width:22em;opacity:.8">18 Löcher, 6-Loch-Kurzplatz, Driving Range und eine Terrasse, die allen offensteht.</p></div>
 <div><h5>Kontakt</h5><ul><li>Am Heidesee 1<br>21224 Hohe Weide (fiktiv)</li><li><a href="tel:+490000000000">+49 0000 000000</a></li><li><a href="mailto:demo@example.com">demo@example.com</a></li><li>Rezeption 7–20 Uhr</li></ul></div>
 <div><h5>Club</h5><ul><li><a href="platz.html">Der Platz</a></li><li><a href="einsteigen.html">Golf lernen</a></li><li><a href="startzeiten.html">Startzeiten &amp; Preise</a></li><li><a href="restaurant.html">Restaurant &amp; Terrasse</a></li><li><a href="mitgliedschaft.html">Mitgliedschaft</a></li><li><a href="app/">Club-App</a></li></ul></div>
 <div><h5>Rechtliches</h5><ul><li><a href="impressum.html">Impressum</a></li><li><a href="datenschutz.html">Datenschutz</a></li><li><a href="barrierefreiheit.html">Barrierefreiheit</a></li><li><a href="#" data-consent-open>Cookie-Einstellungen</a></li></ul></div>
</div>
<div class="frev" aria-label="Bewertungsportale">
 <span>Google · Profil folgt (Demo)</span><span>Trustpilot · Profil folgt (Demo)</span><span>Tripadvisor · Profil folgt (Demo)</span>
 <a href="index.html#bewertungen">Alle Bewertungen ansehen</a>
</div>
<div class="social" aria-label="Social Media">{soc}</div>
<p class="demo">Demo-Webseite eines fiktiven Golfclubs. Alle Namen, Preise und Bewertungen sind Beispiele. © 2026</p>
</div></footer>
<div class="consent" role="dialog" aria-label="Einwilligung"><b>Ihre Privatsphäre</b><p>Diese Seite setzt keine Tracking-Cookies und lädt keine Inhalte von Dritten. Externe Bewertungs-Widgets (Google, Trustpilot, Tripadvisor) laden wir nur, wenn Sie zustimmen.</p><div class="row"><button class="btn" data-c="all">Externe Inhalte erlauben</button><button class="btn ghost" data-c="none">Nur notwendige</button></div></div>
<script src="site.js?v={V}" defer></script></body></html>'''

def flightnav():
    pts = [(60, 12), (34, 46), (70, 80), (40, 116), (76, 150), (42, 186), (74, 220), (38, 254), (64, 288)]
    d = 'M' + ' L'.join(f'{x} {y}' for x, y in pts)
    ctr = ''.join(f'<ellipse class="ctr" cx="55" cy="{150}" rx="{r}" ry="{r*2.9}" />' for r in (14, 24, 34, 44))
    a = ''.join(f'<a href="#{h}" data-i="{i}" aria-label="Station {i+1}"><circle class="hit" cx="{x}" cy="{y}" r="22"/><circle cx="{x}" cy="{y}" r="9"/><text x="{x}" y="{y}">{i+1}</text></a>'
                for i, ((x, y), h) in enumerate(zip(pts, ['start', 'loch1', 'einsteigen', 'familie', 'startzeiten', 'feierabend', 'terrasse', 'mitglied', 'app'])))
    mini = ''.join(f'<a href="#{h}" data-i="{i}" aria-label="Station {i+1}">{i+1}</a>' for i, h in enumerate(['start', 'loch1', 'einsteigen', 'familie', 'startzeiten', 'feierabend', 'terrasse', 'mitglied', 'app']))
    return f'''<nav class="flight" aria-label="Rundflug-Stationen"><svg viewBox="0 0 110 300">{ctr}<path class="route" d="{d}"/><path class="done" d="{d}"/>{a}</svg><div class="lbl">Station 1 · Rundflug</div><div class="alt">0 m</div><div class="mini">{mini}</div></nav>'''

def subhero(img, kicker, title, text, alt, back=''):
    return f'''<section class="subhero"><picture><source media="(max-width:900px)" srcset="assets/{img}-m.webp"><img src="assets/{img}.webp" alt="{alt}" fetchpriority="high" width="2560" height="1440"></picture><div class="shade"></div><div class="in"><a class="back" href="index.html{back}">← Zurück zum Rundflug</a><span class="kicker" style="color:#e9dfc6">{kicker}</span><h1 style="font-size:clamp(2.4rem,6vw,4.6rem)">{title}</h1><p>{text}</p></div></section>'''

def page(fn, title, desc, body, preload=None, dark=True):
    html = head(title, desc, preload) + header(dark) + body + footer()
    open(os.path.join(OUT, fn), 'w').write(html)
    print('ok', fn, len(html) // 1024, 'KB')

def part(n): return open(os.path.join(D, n)).read()

if __name__ == '__main__':
    page('index.html', 'Golfclub Hohe Weide – Der Rundflug', 'Fliegen Sie über 18 Löcher, lernen Sie Golf in vier Wochen und buchen Sie Ihre Startzeit online. Demo eines fiktiven Golfclubs.',
         flightnav() + part('index.body.html'), preload='assets/f1-poster')
    for fn in sorted(os.listdir(D)):
        m = re.match(r'(\w+)\.page\.html$', fn)
        if not m: continue
        src = part(fn); meta = dict(re.findall(r'<!--(\w+):(.*?)-->', src))
        body = subhero(meta['img'], meta['kicker'], meta['title'], meta['text'], meta['alt'], meta.get('back', '')) if 'img' in meta else ''
        body += '<main id="main">' + re.sub(r'<!--\w+:.*?-->', '', src) + '</main>'
        page(m.group(1) + '.html', meta['htitle'], meta['desc'], body, preload=('assets/' + meta['img']) if 'img' in meta else None, dark='img' in meta)
