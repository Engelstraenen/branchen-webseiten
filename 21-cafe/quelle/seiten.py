"""Baut die HTML-Seiten. Aufruf: python3 quelle/seiten.py  (Fotos ohne Datei werden weggelassen, nie als Platzhalter gezeigt)"""
import os
W=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));V='3'
def da(p):return os.path.exists(os.path.join(W,p))
def foto(i,alt,erst=False):
    b=f'assets/img/{i}'
    if not da(b+'.webp'):return f'<!-- Foto {i} fehlt noch -->'
    m=f'<source media="(max-width:860px) and (orientation:portrait)" srcset="{b}-m.webp?v={V}">' if da(b+'-m.webp') else ''
    return f'<picture>{m}<img src="{b}.webp?v={V}" alt="{alt}" '+('fetchpriority="high"' if erst else 'loading="lazy"')+'></picture>'
def zettel(i,name,preis,x=0,y=0,text=''):
    t=f'<em>{text}</em>' if text else ''
    return f'<button class="zettel" data-id="{i}" data-name="{name}" data-preis="{preis}" style="--x:{x}%;--y:{y}%"><b>{name}</b>{t}<span>{preis:.2f} €</span></button>'.replace(f'<span>{preis:.2f}',f'<span>{preis:.2f}'.replace('.',','))
LINKS=[('index.html#dein','Dein Kaffee','Milch und Größe wählen'),('index.html#kuchen','Kuchen der Woche','Drei in der Vitrine'),('karte.html','Die ganze Karte','Frühstück bis Kuchen'),('index.html#torte','Ganzer Kuchen','Zwei Tage vorher bestellen'),('kaffee.html','Unser Kaffee','18 Gramm, 25 Sekunden'),('index.html#platz','Dein Platz','Vier Tische am Fenster'),('index.html#stimmen','Bewertungen','Google und Tripadvisor')]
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
<section><h2>Offen</h2><dl><dt>Mo – Fr</dt><dd>8:00 – 18:00</dd><dt>Sa – So</dt><dd>9:00 – 17:00</dd></dl><p data-offen></p></section>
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
<label class="feld">Platz<select name="platz"><option value="">Egal, Hauptsache Fenster</option><option value="glas-links">Zweiertisch links am Glas</option><option value="glas-rechts">Zweiertisch rechts am Glas</option><option value="mitte">Runder Tisch in der Mitte, bis 4</option><option value="lang">Langer Tisch hinten, bis 6</option></select></label>
<fieldset class="feld"><legend>Personen</legend><div class="stuecke">{''.join(f'<label><input type="radio" name="p" value="{n}"{" checked" if n=="2" else ""}>{n}</label>' for n in ('1','2','3','4','5','6'))}</div></fieldset>
<div class="zwei"><label class="feld">Tag<input type="date" name="tag" required></label><label class="feld">Uhrzeit<select name="zeit" required></select></label></div>
<label class="feld">Name<input name="name" autocomplete="name" required maxlength="60"></label><label class="feld">Telefon<input type="tel" name="tel" autocomplete="tel" required maxlength="30" pattern="[0-9+ \\(\\)\\/\\-]{{6,}}" title="Bitte eine Telefonnummer eingeben"></label>
<button class="knopf knopf--breit" value="fertig">Tisch reservieren</button><p class="melde" role="status"></p></form></dialog>
<script type="module" src="assets/js/seite.js?v={V}"></script>
</body>
</html>
'''
    open(os.path.join(W,datei),'w').write(html)

milch=f'''<section class="milch" id="milch" aria-label="Von der Milch zum Herz"><div class="milch__blick">
<div class="ersatz">{foto('milch-3d','Cappuccino mit Herz in einer gesprenkelten Tasse')}</div><canvas aria-hidden="true"></canvas><div class="aufhellen"></div>
<div class="milch__satz" data-von=".12" data-bis=".40"><h2>Bei 62 Grad<br>ist Schluss.</h2><p>Danach verliert Milch ihre Süße.</p><strong><span data-grad>4</span> °C</strong></div>
<div class="milch__satz milch__satz--dunkel" data-von=".53" data-bis=".70"><h2>Erst hoch,</h2><p>damit die Milch unter die Crema taucht.</p></div>
<div class="milch__satz milch__satz--dunkel" data-von=".72" data-bis=".86"><h2>dann tief.</h2><p>Der Schaum bleibt oben liegen und wird zum Herz.</p></div>
<dl class="herkunft"><div><dt>Herkunft:</dt><dd>Brasilien</dd></div><div><dt>Sorte:</dt><dd>Catuaí</dd></div><div><dt>Bezug:</dt><dd>18 g</dd></div></dl>
</div></section>'''
def bild(i,id,alt,kopf,z):
    f=foto(i,alt)
    if f.startswith('<!--'):  # bis das Foto da ist: reine Schriftkarte
        return f'<section class="karte" id="{id}">{kopf.replace(" class=\"woche\"","").replace(" class=\"unsichtbar\"","")}<div class="zettel-reihe">{z}<a class="fein" href="karte.html#{id}">Die ganze Karte</a></div></section>'
    return f'<section class="bild auf-bild" id="{id}">{f}{kopf}<div class="zettel-reihe">{z}</div></section>'

INDEX=f'''<section class="bezug" id="bezug"><div class="buehne">{foto('hero-3d','Espresso läuft aus dem Siebträger in ein Glas',True)}<canvas aria-hidden="true"></canvas><div class="aufhellen"></div>
<div class="bezug__text"><h1>25 Sekunden.</h1><p>Ein Moment,<br>der bleibt.</p><p class="offen" data-offen></p><a class="fein" href="kaffee.html">Mehr über unseren Kaffee</a></div>
<div class="uhr" aria-hidden="true"><dl><div><dt>Zeit</dt><dd data-sek>0 s</dd></div><div><dt>In der Tasse</dt><dd data-gramm>0 g</dd></div></dl><div class="uhr__strich"><i></i></div></div></div></section>
{milch}
<section class="dein" id="dein"><h2>Dein Kaffee.<br>Genau nach deinem Geschmack.</h2>
<div><canvas data-tassen role="img" aria-label="Drei Tassen: schwarz, mit Milch, mit Haferdrink"></canvas>
<fieldset class="wahl"><legend class="unsichtbar">Milch</legend><label><input type="radio" name="milch" value="schwarz">Schwarz<span>0,00 €</span></label><label><input type="radio" name="milch" value="milch" checked>Mit Milch<span>+ 0,30 €</span></label><label><input type="radio" name="milch" value="hafer">Mit Haferdrink<span>+ 0,40 €</span></label></fieldset>
<label class="groesse"><span>Größe</span><input type="range" name="ml" min="120" max="350" step="10" value="230"><output>230 ml</output></label></div>
<div class="summe"><p>Dein Kaffee</p><strong aria-live="polite">3,40 €</strong><button class="knopf knopf--breit" data-kaffee>In den Warenkorb</button></div></section>
{bild('f5-kuchen','kuchen','Zitronentarte mit Baiser, Schokoladentarte und Apfel-Crumble in der Vitrine','<h2 class="woche">Kuchen<br>der Woche</h2>',zettel('zitrone','Zitronentarte',3.8,8,69,'Mürbeteig, saure Creme, abgeflämmtes Baiser')+zettel('schoko','Schokoladentarte',4.2,37,64,'70 Prozent Kakao, innen noch weich')+zettel('apfel','Apfel-Crumble',4.8,80,60,'Boskop, Zimt, Butterstreusel'))}
{bild('f6-snacks','mittag','Bagel, Ciabatta und Buddha Bowl auf Leinen','<h2 class="unsichtbar">Mittag</h2>',zettel('bagel','Bagel',7.2,5,71,'Räucherlachs, Frischkäse, Rucola')+zettel('ciabatta','Ciabatta',7.8,40,72,'Hähnchen, Tomate, Zitronenmayo')+zettel('bowl','Buddha Bowl',8.4,78,72,'Linsen, Rote Bete, Ei, Feldsalat'))}
<section class="torte{'' if da('assets/img/f7-torte.webp') else ' ohne-bild'}" id="torte"><div><span class="ober">Vorbestellung</span><h2>Kuchen</h2><p>Dein Beerenkuchen, zum Wunschtermin für dich bereit. Bestell ihn zwei Tage vorher.</p></div>
<div>{foto('f7-torte','Beerenkuchen auf einem Keramikfuß')}</div>
<form id="torte-form"><fieldset class="feld"><legend>Stücke</legend><div class="stuecke"><label><input type="radio" name="st" value="8">8</label><label><input type="radio" name="st" value="12" checked>12</label><label><input type="radio" name="st" value="16">16</label></div></fieldset>
<label class="feld">Abholung am<input type="date" name="tag" required></label><label class="feld">Uhrzeit<select name="zeit" required></select></label><label class="feld">Dein Name<input name="name" autocomplete="name" required maxlength="60"></label>
<div class="preis"><span>Preis</span><output>42,00 €</output></div><button class="knopf knopf--breit">Bestellung bestätigen</button><p class="melde" role="status"></p></form></section>
<section class="abend" id="platz" aria-label="Dein Platz am Fenster"><div class="abend__blick">
<div class="ersatz">{foto('fenster-3d','Blick von der Straße in das abendlich beleuchtete Café')}</div><canvas aria-hidden="true"></canvas>
<div class="abend__satz"><h2>Um fünf gehen<br>die Lampen an.</h2></div>
<div class="orte" role="group" aria-label="Tisch wählen"></div>
<div class="platz"><h2>Such dir deinen Platz.</h2><p class="platz__was" aria-live="polite">Tipp auf einen Tisch.</p><button class="knopf" data-platz>Tisch reservieren</button></div>
<div class="stimmen" id="stimmen"><h2>Was Gäste sagen</h2><article data-stimmen='["Fensterplatz bekommen, Kaffee heiß, Kuchen noch lauwarm. Ich war länger da als geplant.","Der Apfel-Crumble war um halb vier weg. Beim nächsten Mal rufe ich vorher an."]'><h3>Google</h3><small>Beispiel · noch keine echte Bewertung</small><blockquote></blockquote></article>
<article data-stimmen='["Breakfast by the window, great flat white, friendly staff.","Mittags die Bowl, danach ein Espresso. In vierzig Minuten satt und zurück im Büro."]'><h3>Tripadvisor</h3><small>Beispiel · noch keine echte Bewertung</small><blockquote></blockquote></article></div>
</div></section>'''
hero=f'<link rel="preload" as="image" href="assets/img/hero-3d-m.webp?v={V}" media="(max-width:860px) and (orientation:portrait)" fetchpriority="high">\n<link rel="preload" as="image" href="assets/img/hero-3d.webp?v={V}" media="(min-width:861px), (orientation:landscape)" fetchpriority="high">\n' if da('assets/img/hero-3d.webp') else ''
seite('index.html','FENSTERPLATZ · Café in Leipzig','Espresso, Kuchen der Woche und Mittag am Fenster. Kaffee abholen, Kuchen vorbestellen, Tisch reservieren.',INDEX,kopf=hero)

KAFFEE='''<article class="lese"><h1>18 Gramm rein, 36 Gramm raus.</h1>
<section><h2>Der Bezug</h2><div><p>Für einen doppelten Espresso mahlen wir 18 Gramm Bohnen. Sie werden im Sieb verteilt und gerade angedrückt, dann läuft Wasser mit rund 93 Grad und etwa 9 bar Druck hindurch.</p><p>Nach ungefähr 25 Sekunden wiegt der Espresso in der Tasse 36 Gramm. Läuft er schneller, mahlen wir feiner. Tropft er nur, mahlen wir gröber.</p></div></section>
<section><h2>Was in 25 Sekunden passiert</h2><div><svg class="verlauf" viewBox="0 0 640 300" role="img" aria-label="Richtwert: In den ersten Sekunden kommt fast nichts, nach 25 Sekunden sind 36 Gramm in der Tasse"><path d="M40 250H620" stroke="#2a2422" stroke-opacity=".35"/><path class="kurve" d="M40 250C100 250 130 249 165 240C290 208 420 120 580 48" pathLength="1" fill="none" stroke="#5d6b3a" stroke-width="4"/><circle cx="580" cy="48" r="7" fill="#5d6b3a"/><text x="40" y="282">0 s</text><text x="165" y="282" text-anchor="middle">erste Tropfen</text><text x="580" y="282" text-anchor="middle">25 s</text><text x="560" y="36" text-anchor="end">36 g</text></svg><p>Die Kurve ist ein Richtwert für einen doppelten Espresso, keine Messung.</p></div></section>
<section class="mahl"><h2>Dreh am Mahlgrad</h2><div><label class="groesse"><span>fein</span><input type="range" name="mahl" min="0" max="100" value="50" aria-label="Mahlgrad von fein bis grob"><output>grob</output></label>
<svg class="mahl__bild" viewBox="0 0 640 250" role="img" aria-label="Durchlaufzeit und Menge in der Tasse"><path d="M40 210H620" stroke="#2a2422" stroke-opacity=".35"/><path d="M40 47H620" stroke="#2a2422" stroke-opacity=".3" stroke-dasharray="3 7"/><rect x="314" y="20" width="110" height="190" fill="#5d6b3a" opacity=".16"/><path class="mahl__kurve" fill="none" stroke="#5d6b3a" stroke-width="4"/><circle class="mahl__ende" r="8" fill="#5d6b3a"/><text x="40" y="36">36 g</text><text x="369" y="240" text-anchor="middle">22 bis 28 s</text></svg>
<dl class="mahl__werte"><div><dt>Durchlauf</dt><dd data-mzeit>25 s</dd></div><div><dt>Geschmack</dt><dd data-mgeschmack>rund und süß</dd></div></dl><p data-mtext></p></div></section>
<section><h2>Die Bohne</h2><div><p>Catuaí ist eine Arabica-Sorte, die in Brasilien viel angebaut wird. Im Espresso schmeckt sie nach Nuss und Kakao und bringt wenig Säure mit.</p></div></section>
<section><h2>Die Milch</h2><div><p>Wir ziehen am Anfang kurz Luft in die kalte Milch und lassen sie dann im Kännchen kreisen, bis der Schaum glänzt. Bei 60 bis 65 Grad hören wir auf. Wird Milch heißer, verliert sie ihre Süße.</p><p>Haferdrink schäumen wir in der Barista-Variante auf. Die enthält mehr Fett und hält das Herz auf der Tasse.</p></div></section>
<p class="weiter"><a class="knopf" href="index.html#dein">Kaffee zusammenstellen</a><a class="fein" href="karte.html">Die ganze Karte</a></p></article>'''
seite('kaffee.html','Unser Kaffee · FENSTERPLATZ','Wie der Espresso im FENSTERPLATZ läuft: 18 Gramm, 25 Sekunden, 36 Gramm in der Tasse.',KAFFEE)
seite('impressum.html','Impressum · FENSTERPLATZ','Impressum der Demo-Seite FENSTERPLATZ.','''<article class="lese"><h1>Impressum</h1><section><h2>Demo-Seite</h2><div><p>FENSTERPLATZ ist ein erfundenes Café. Diese Seite zeigt, wie ein Webauftritt für ein Café aussehen kann. Bestellungen und Reservierungen werden nicht verschickt.</p><p>Beim echten Betrieb stehen hier Name, Anschrift, Kontakt, Vertretung und Umsatzsteuer-ID nach § 5 DDG.</p></div></section></article>''')
seite('datenschutz.html','Datenschutz · FENSTERPLATZ','Datenschutz der Demo-Seite FENSTERPLATZ.','''<article class="lese"><h1>Datenschutz</h1><section><h2>Formulare</h2><div><p>Was du in die Formulare einträgst, bleibt in deinem Browser und wird nicht übertragen. Beim Neuladen ist es weg.</p></div></section><section><h2>Warenkorb</h2><div><p>Der Warenkorb liegt nur in deinem Browser (localStorage). Leerst du ihn, wird der Eintrag gelöscht.</p></div></section><section><h2>Cookies und Dienste</h2><div><p>Die Seite setzt keine Cookies und misst keine Besuche. Schriften und Skripte liegen auf demselben Server wie die Seite.</p></div></section><section><h2>Hosting</h2><div><p>Die Demo liegt bei GitHub Pages. GitHub verarbeitet beim Aufruf technische Daten wie die IP-Adresse.</p></div></section></article>''')

KARTE=[('kaffee','Kaffee','Doppelter Espresso ist die Basis. Haferdrink kostet 40 Cent mehr.',[('espresso','Espresso','25 Sekunden, 36 Gramm',2.4,''),('macchiato','Espresso Macchiato','mit einem Löffel Schaum',2.7,'G'),('americano','Americano','Espresso auf heißem Wasser',3.1,''),('cappuccino','Cappuccino','mit Herz',3.6,'G'),('flatwhite','Flat White','kleine Tasse, doppelter Espresso',3.9,'G'),('latte','Latte','groß und mild',4.1,'G'),('filter','Filterkaffee','frisch gebrüht, 250 ml',3.2,'')]),
('kaltes','Tee und Kaltes','',[('tee','Tee im Kännchen','Assam, Sencha, Minze oder Rooibos',3.9,''),('kakao','Kakao','aus dunkler Schokolade, mit Sahne',4.2,'G'),('eiskaffee','Kaffee auf Eis','Espresso, kalte Milch, Eiswürfel',4.5,'G'),('rhabarber','Rhabarberschorle','0,3 l',3.6,''),('wasser','Mineralwasser','0,25 l, still oder mit Kohlensäure',2.6,'')]),
('fruehstueck','Frühstück','Bis 11:30 Uhr, am Wochenende bis 13 Uhr.',[('croissant','Buttercroissant','mit Marmelade',2.9,'A G'),('brot','Graubrot mit Ei','weich gekocht, Butter, Schnittlauch',5.6,'A C G'),('avocado','Avocadobrot','Zitrone, Chili, pochiertes Ei',8.2,'A C'),('granola','Joghurt mit Granola','Haselnuss, Hafer, Beeren',6.4,'A G H')]),
('mittag','Mittag','Von 11:30 bis 15 Uhr.',[('bagel','Bagel','Räucherlachs, Frischkäse, Rucola',7.2,'A D G K'),('ciabatta','Ciabatta','Hähnchen, Tomate, Zitronenmayo',7.8,'A C J'),('bowl','Buddha Bowl','Linsen, Rote Bete, Ei, Feldsalat',8.4,'C J'),('suppe','Tagessuppe','mit Graubrot, steht auf der Tafel',6.2,'A I')]),
('kuchen','Kuchen','Die ersten drei stehen diese Woche in der Vitrine.',[('zitrone','Zitronentarte','Mürbeteig, saure Creme, abgeflämmtes Baiser',3.8,'A C G'),('schoko','Schokoladentarte','70 Prozent Kakao, innen noch weich',4.2,'A C G'),('apfel','Apfel-Crumble','Boskop, Zimt, Butterstreusel',4.8,'A G'),('banane','Bananenbrot','vegan, mit Walnuss',3.4,'A H')])]
euro=lambda p:f'{p:.2f}'.replace('.',',')+' €'
def posten(i,n,t,p,al):
    a=f' <small>{al}</small>' if al else ''
    return f'<li><button class="zettel posten" data-id="{i}" data-name="{n}" data-preis="{p}"><b>{n}{a}</b><em>{t}</em><span>{euro(p)}</span></button></li>'
teile=''.join(f'<section id="{i}"><div><h2>{n}</h2>'+(f'<p>{t}</p>' if t else '')+'</div><ul>'+''.join(posten(*x) for x in l)+'</ul></section>' for i,n,t,l in KARTE)
seite('karte.html','Karte · FENSTERPLATZ','Kaffee, Frühstück, Mittag und Kuchen mit Preisen. Antippen und zur Abholung bestellen.',f'''<article class="lese speise"><h1>Die Karte</h1><p class="speise__tipp">Antippen legt es in den Korb. Du holst es ab und zahlst im Café.</p>
<nav class="speise__nav" aria-label="Karte">{''.join(f'<a href="#{i}">{n.split()[0]}</a>' for i,n,t,l in KARTE)}</nav>{teile}
<p class="speise__fuss">Allergene: A Gluten, C Ei, D Fisch, G Milch, H Nüsse, I Sellerie, J Senf, K Sesam. Preise mit Mehrwertsteuer.</p></article>''')
