"""Baut die HTML-Seiten. Aufruf: python3 quelle/seiten.py  (Fotos ohne Datei werden weggelassen, nie als Platzhalter gezeigt)"""
import os
W=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));V='1'
def da(p):return os.path.exists(os.path.join(W,p))
def foto(i,alt,erst=False):
    b=f'assets/img/{i}'
    if not da(b+'.webp'):return f'<!-- Foto {i} fehlt noch -->'
    m=f'<source media="(max-width:860px) and (orientation:portrait)" srcset="{b}-m.webp?v={V}">' if da(b+'-m.webp') else ''
    return f'<picture>{m}<img src="{b}.webp?v={V}" alt="{alt}" '+('fetchpriority="high"' if erst else 'loading="lazy"')+'></picture>'
def zettel(i,name,preis,x=0,y=0):
    return f'<button class="zettel" data-id="{i}" data-name="{name}" data-preis="{preis}" style="--x:{x}%;--y:{y}%"><b>{name}</b><span>{preis:.2f} €</span></button>'.replace(f'<span>{preis:.2f}',f'<span>{preis:.2f}'.replace('.',','))
LINKS=[('index.html#dein','Dein Kaffee','Milch und Größe wählen'),('index.html#kuchen','Kuchen der Woche','Drei in der Vitrine'),('index.html#mittag','Mittag','Bagel, Ciabatta, Bowl'),('index.html#torte','Ganzer Kuchen','Zwei Tage vorher bestellen'),('kaffee.html','Unser Kaffee','18 Gramm, 25 Sekunden'),('index.html#stimmen','Bewertungen','Google und Tripadvisor')]
def seite(datei,titel,text,inhalt,hell=False,kopf='',skript=True):
    menue=''.join(f'<li><a href="{h.replace("index.html","") if datei=="index.html" else h}">{t}<span>{s}</span></a></li>' for h,t,s in LINKS)
    html=f'''<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{titel}</title>
<meta name="description" content="{text}">
<meta name="theme-color" content="#f1e3df">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%235d6b3a'/%3E%3Cpath d='M11 25V7h12v2.4H13.8v5.4h7.6v2.4h-7.6V25z' fill='%23f1e3df'/%3E%3C/svg%3E">
<link rel="preload" href="assets/fonts/libre-caslon-display-latin.woff2" as="font" type="font/woff2" crossorigin>
{kopf}<link rel="stylesheet" href="assets/css/schrift.css?v={V}">
<link rel="stylesheet" href="assets/css/seite.css?v={V}">
</head>
<body>
<a class="sprung" href="#inhalt">Zum Inhalt</a>
<header class="kopf"><a class="marke" href="index.html">FENSTERPLATZ</a>
<div class="kopf__tun"><button class="korb-knopf" data-auf="korb" hidden>Korb (<span data-anzahl>0</span>)</button><button class="tisch" data-auf="tisch">Tisch reservieren</button>
<button class="burger" aria-expanded="false" aria-controls="menue" aria-label="Menü"><i></i><i></i></button></div></header>
<nav class="menue" id="menue" aria-label="Hauptmenü" inert><ul>{menue}</ul></nav>
<main id="inhalt">
{inhalt}
</main>
<footer class="fuss">
<section><h2>Offen</h2><dl><dt>Mo – Fr</dt><dd>8:00 – 18:00</dd><dt>Sa – So</dt><dd>9:00 – 17:00</dd></dl></section>
<section><h2>Bewertungen</h2><p>Dieses Café ist erfunden,<br>darum steht hier keine Note.</p><a href="{'' if datei=='index.html' else 'index.html'}#stimmen">Beispiele lesen</a></section>
<section><h2>Kanäle</h2><p>Instagram und Facebook werden<br>beim echten Betrieb verlinkt.</p></section>
<div class="fuss__recht"><a href="impressum.html">Impressum</a><a href="datenschutz.html">Datenschutz</a><span>Demo-Seite, kein echter Betrieb</span></div>
</footer>
<button class="leiste" data-auf="tisch">Tisch reservieren</button>
<dialog id="korb" aria-labelledby="korb-t"><form class="dialog" method="dialog"><header><h2 id="korb-t">Abholung</h2><button class="zu" value="zu" formnovalidate>Schließen</button></header>
<ul class="bon"></ul><p class="leer">Noch nichts im Korb.</p><div class="mit-ware"><div class="preis"><span>Zusammen</span><output data-gesamt>0,00 €</output></div>
<label class="feld">Abholen<select name="zeit" required></select></label><label class="feld">Dein Name<input name="name" autocomplete="given-name" required maxlength="60"></label>
<button class="knopf knopf--breit" value="fertig">Abholung bestellen</button></div><p class="melde" role="status"></p></form></dialog>
<dialog id="tisch" aria-labelledby="tisch-t"><form class="dialog" method="dialog"><header><h2 id="tisch-t">Tisch</h2><button class="zu" value="zu" formnovalidate>Schließen</button></header>
<fieldset class="feld"><legend>Personen</legend><div class="stuecke">{''.join(f'<label><input type="radio" name="p" value="{n}"{" checked" if n=="2" else ""}>{n}</label>' for n in ('1','2','3','4','5','6'))}</div></fieldset>
<div class="zwei"><label class="feld">Tag<input type="date" name="tag" required></label><label class="feld">Uhrzeit<select name="zeit" required></select></label></div>
<label class="feld">Name<input name="name" autocomplete="name" required maxlength="60"></label><label class="feld">Telefon<input type="tel" name="tel" autocomplete="tel" required maxlength="30" pattern="[0-9+ \\(\\)\\/\\-]{{6,}}" title="Bitte eine Telefonnummer eingeben"></label>
<button class="knopf knopf--breit" value="fertig">Tisch reservieren</button><p class="melde" role="status"></p></form></dialog>
<script type="module" src="assets/js/seite.js?v={V}"></script>
</body>
</html>
'''
    open(os.path.join(W,datei),'w').write(html)

milch='' if not da('assets/img/f3-cappuccino.webp') else f'''<section class="milch" aria-label="Vom Dampf zur Tasse"><div class="milch__blick">
<div class="lage" data-lage="tasse">{foto('f3-cappuccino','Cappuccino mit Herz in einer gesprenkelten Tasse')}</div>
<div class="lage" data-lage="dampf">{foto('f2-dampf','Milch wird im Edelstahlkännchen mit der Dampflanze geschäumt')}</div>
<div class="schleier"></div>
<h2 class="milch__satz">Bei 60 Grad ist Schluss.</h2>
<dl class="herkunft"><div><dt>Herkunft:</dt><dd>Brasilien</dd></div><div><dt>Sorte:</dt><dd>Catuaí</dd></div><div><dt>Bezug:</dt><dd>18 g</dd></div></dl>
</div></section>'''
def bild(i,id,alt,kopf,z):
    f=foto(i,alt)
    if f.startswith('<!--'):  # bis das Foto da ist: reine Schriftkarte
        return f'<section class="karte" id="{id}">{kopf.replace(" class=\"woche\"","").replace(" class=\"unsichtbar\"","")}<div class="zettel-reihe">{z}</div></section>'
    return f'<section class="bild auf-bild" id="{id}">{f}{kopf}<div class="zettel-reihe">{z}</div></section>'

INDEX=f'''<section class="bezug" id="bezug"><div class="buehne">{foto('hero-3d','Espresso läuft aus dem Siebträger in ein Glas',True)}<canvas aria-hidden="true"></canvas><div class="aufhellen"></div>
<div class="bezug__text"><h1>25 Sekunden.</h1><p>Ein Moment,<br>der bleibt.</p><a class="fein" href="kaffee.html">Mehr über unseren Kaffee</a></div>
<div class="uhr" aria-hidden="true"><dl><div><dt>Zeit</dt><dd data-sek>0 s</dd></div><div><dt>In der Tasse</dt><dd data-gramm>0 g</dd></div></dl><div class="uhr__strich"><i></i></div></div></div></section>
{milch}
<section class="dein" id="dein"><h2>Dein Kaffee.<br>Genau nach deinem Geschmack.</h2>
<div><canvas data-tassen role="img" aria-label="Drei Tassen: schwarz, mit Milch, mit Haferdrink"></canvas>
<fieldset class="wahl"><legend class="unsichtbar">Milch</legend><label><input type="radio" name="milch" value="schwarz">Schwarz<span>0,00 €</span></label><label><input type="radio" name="milch" value="milch" checked>Mit Milch<span>+ 0,30 €</span></label><label><input type="radio" name="milch" value="hafer">Mit Haferdrink<span>+ 0,40 €</span></label></fieldset>
<label class="groesse"><span>Größe</span><input type="range" name="ml" min="120" max="350" step="10" value="230"><output>230 ml</output></label></div>
<div class="summe"><p>Dein Kaffee</p><strong aria-live="polite">3,40 €</strong><button class="knopf knopf--breit" data-kaffee>In den Warenkorb</button></div></section>
{bild('f5-kuchen','kuchen','Zitronentarte mit Baiser, Schokoladentarte und Apfel-Crumble in der Vitrine','<h2 class="woche">Kuchen<br>der Woche</h2>',zettel('zitrone','Zitronentarte',3.8,8,69)+zettel('schoko','Schokoladentarte',4.2,37,64)+zettel('apfel','Apfel-Crumble',4.8,80,60))}
{bild('f6-snacks','mittag','Bagel, Ciabatta und Buddha Bowl auf Leinen','<h2 class="unsichtbar">Mittag</h2>',zettel('bagel','Bagel',7.2,5,71)+zettel('ciabatta','Ciabatta',7.8,40,72)+zettel('bowl','Buddha Bowl',8.4,78,72))}
<section class="torte{'' if da('assets/img/f7-torte.webp') else ' ohne-bild'}" id="torte"><div><span class="ober">Vorbestellung</span><h2>Kuchen</h2><p>Dein Beerenkuchen, zum Wunschtermin für dich bereit. Bestell ihn zwei Tage vorher.</p></div>
<div>{foto('f7-torte','Beerenkuchen auf einem Keramikfuß')}</div>
<form id="torte-form"><fieldset class="feld"><legend>Stücke</legend><div class="stuecke"><label><input type="radio" name="st" value="8">8</label><label><input type="radio" name="st" value="12" checked>12</label><label><input type="radio" name="st" value="16">16</label></div></fieldset>
<label class="feld">Abholung am<input type="date" name="tag" required></label><label class="feld">Uhrzeit<select name="zeit" required></select></label><label class="feld">Dein Name<input name="name" autocomplete="name" required maxlength="60"></label>
<div class="preis"><span>Preis</span><output>42,00 €</output></div><button class="knopf knopf--breit">Bestellung bestätigen</button><p class="melde" role="status"></p></form></section>
<section class="fenster{'' if da('assets/img/f9-fenster.webp') else ' ohne-bild'}" id="stimmen">{foto('f9-fenster','Blick von der Straße durch das Fenster ins Café')}
<div class="stimmen"><h2>Was Gäste sagen</h2><article data-stimmen='["Fensterplatz bekommen, Kaffee heiß, Kuchen noch lauwarm. Ich war länger da als geplant.","Der Apfel-Crumble war um halb vier weg. Beim nächsten Mal rufe ich vorher an."]'><h3>Google</h3><small>Beispiel · noch keine echte Bewertung</small><blockquote></blockquote></article>
<article data-stimmen='["Breakfast by the window, great flat white, friendly staff.","Mittags die Bowl, danach ein Espresso. In vierzig Minuten satt und zurück im Büro."]'><h3>Tripadvisor</h3><small>Beispiel · noch keine echte Bewertung</small><blockquote></blockquote></article></div></section>'''
hero=f'<link rel="preload" as="image" href="assets/img/hero-3d-m.webp?v={V}" media="(max-width:860px) and (orientation:portrait)" fetchpriority="high">\n<link rel="preload" as="image" href="assets/img/hero-3d.webp?v={V}" media="(min-width:861px), (orientation:landscape)" fetchpriority="high">\n' if da('assets/img/hero-3d.webp') else ''
seite('index.html','FENSTERPLATZ · Café in Leipzig','Espresso, Kuchen der Woche und Mittag am Fenster. Kaffee abholen, Kuchen vorbestellen, Tisch reservieren.',INDEX,kopf=hero)

KAFFEE='''<article class="lese"><h1>18 Gramm rein, 36 Gramm raus.</h1>
<section><h2>Der Bezug</h2><div><p>Für einen doppelten Espresso mahlen wir 18 Gramm Bohnen. Sie werden im Sieb verteilt und gerade angedrückt, dann läuft Wasser mit rund 93 Grad und etwa 9 bar Druck hindurch.</p><p>Nach ungefähr 25 Sekunden wiegt der Espresso in der Tasse 36 Gramm. Läuft er schneller, mahlen wir feiner. Tropft er nur, mahlen wir gröber.</p></div></section>
<section><h2>Was in 25 Sekunden passiert</h2><div><svg class="verlauf" viewBox="0 0 640 300" role="img" aria-label="Richtwert: In den ersten Sekunden kommt fast nichts, nach 25 Sekunden sind 36 Gramm in der Tasse"><path d="M40 250H620" stroke="#2a2422" stroke-opacity=".35"/><path class="kurve" d="M40 250C100 250 130 249 165 240C290 208 420 120 580 48" pathLength="1" fill="none" stroke="#5d6b3a" stroke-width="4"/><circle cx="580" cy="48" r="7" fill="#5d6b3a"/><text x="40" y="282">0 s</text><text x="165" y="282" text-anchor="middle">erste Tropfen</text><text x="580" y="282" text-anchor="middle">25 s</text><text x="560" y="36" text-anchor="end">36 g</text></svg><p>Die Kurve ist ein Richtwert für einen doppelten Espresso, keine Messung.</p></div></section>
<section><h2>Die Bohne</h2><div><p>Catuaí ist eine Arabica-Sorte, die in Brasilien viel angebaut wird. Im Espresso schmeckt sie nach Nuss und Kakao und bringt wenig Säure mit.</p></div></section>
<section><h2>Die Milch</h2><div><p>Wir ziehen am Anfang kurz Luft in die kalte Milch und lassen sie dann im Kännchen kreisen, bis der Schaum glänzt. Bei 60 bis 65 Grad hören wir auf. Wird Milch heißer, verliert sie ihre Süße.</p><p>Haferdrink schäumen wir in der Barista-Variante auf. Die enthält mehr Fett und hält das Herz auf der Tasse.</p></div></section>
<p><a class="knopf" href="index.html#dein">Kaffee zusammenstellen</a></p></article>'''
seite('kaffee.html','Unser Kaffee · FENSTERPLATZ','Wie der Espresso im FENSTERPLATZ läuft: 18 Gramm, 25 Sekunden, 36 Gramm in der Tasse.',KAFFEE)
seite('impressum.html','Impressum · FENSTERPLATZ','Impressum der Demo-Seite FENSTERPLATZ.','''<article class="lese"><h1>Impressum</h1><section><h2>Demo-Seite</h2><div><p>FENSTERPLATZ ist ein erfundenes Café. Diese Seite zeigt, wie ein Webauftritt für ein Café aussehen kann. Bestellungen und Reservierungen werden nicht verschickt.</p><p>Beim echten Betrieb stehen hier Name, Anschrift, Kontakt, Vertretung und Umsatzsteuer-ID nach § 5 DDG.</p></div></section></article>''')
seite('datenschutz.html','Datenschutz · FENSTERPLATZ','Datenschutz der Demo-Seite FENSTERPLATZ.','''<article class="lese"><h1>Datenschutz</h1><section><h2>Formulare</h2><div><p>Was du in die Formulare einträgst, bleibt in deinem Browser und wird nicht übertragen. Beim Neuladen ist es weg.</p></div></section><section><h2>Warenkorb</h2><div><p>Der Warenkorb liegt nur in deinem Browser (localStorage). Leerst du ihn, wird der Eintrag gelöscht.</p></div></section><section><h2>Cookies und Dienste</h2><div><p>Die Seite setzt keine Cookies und misst keine Besuche. Schriften und Skripte liegen auf demselben Server wie die Seite.</p></div></section><section><h2>Hosting</h2><div><p>Die Demo liegt bei GitHub Pages. GitHub verarbeitet beim Aufruf technische Daten wie die IP-Adresse.</p></div></section></article>''')
