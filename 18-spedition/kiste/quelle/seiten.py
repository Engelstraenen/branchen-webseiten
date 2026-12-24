#!/usr/bin/env python3
"""Baut die Seiten der Fassung „Eine Kiste“. Fachinhalte (Tabellen, Abläufe, Fragen, Bewerbung) kommen aus der Schwarm-Fassung."""
import pathlib, re
V = 1
ZIEL = pathlib.Path(__file__).resolve().parent.parent
QUELLE = ZIEL.parent / 'schwarm'
NAV = [('land.html', 'Land'), ('see.html', 'See'), ('luft.html', 'Luft'), ('lager.html', 'Lager'), ('karriere.html', 'Karriere')]
ICON = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 26 26'%3E%3Cpath fill='%23b98f63' d='M0 0h26v26H0z'/%3E%3Cpath fill='%230f5e6b' d='M4 4h7.500v18H4zM14.500 4H22v18h-7.500z'/%3E%3C/svg%3E"
MARKE = '<svg viewBox="0 0 26 26" aria-hidden="true"><path fill="#b98f63" d="M0 0h26v26H0z"/><path fill="#0f5e6b" d="M4 4h7.500v18H4zM14.500 4H22v18h-7.500z"/></svg>'


def rahmen(datei, titel, text, inhalt):
    nav = ''.join(f'<a href="{d}"{" aria-current=page" if d == datei else ""}>{n}</a>' for d, n in NAV)
    s = '' if datei == 'index.html' else 'index.html'
    (ZIEL / datei).write_text(f'''<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{titel}</title>
<meta name="description" content="{text}">
<meta name="theme-color" content="#eadfd8">
<link rel="icon" href="{ICON}">
<link rel="preload" href="assets/schrift/hanken.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/stil.css?v={V}">
<link rel="modulepreload" href="assets/kiste.js?v={V}">
</head>
<body>
<a class="sprung" href="#inhalt">Zum Inhalt springen</a>
<header class="kopf"><a class="marke" href="{s or '#inhalt'}">{MARKE}Lademeter</a>
<nav aria-label="Hauptmenü">{nav}<a href="{s}#stimmen">Stimmen</a></nav><a class="knopf" href="{s}#kiste">Fracht anfragen</a><button class="kopf__knopf" type="button" aria-expanded="false" aria-controls="menue">Menü</button></header>
<nav class="menue" id="menue" aria-label="Menü" hidden>{nav}<a href="{s}#sendung">Sendung</a><a href="{s}#stimmen">Stimmen</a><a href="{s}#kiste">Fracht anfragen</a></nav>
<main id="inhalt">
{inhalt}
</main>
<footer class="fuss"><div class="fuss__oben"><p class="fuss__satz">Eine Kiste.<br>Ein Ansprechpartner.</p>
<div><h3>Disposition</h3><address>Lademeter Spedition<br>Hafenstraße 136, Dortmund<br><a href="tel:+4923100000">0231 / 000 00</a><br>Beispielnummer</address></div>
<div><h3>Bewertungen</h3><p>Google und Trustpilot: noch keine Bewertungen, weil dieser Betrieb erfunden ist.</p><a href="{s}#stimmen">Beispielstimmen lesen</a></div>
<div><h3>Kanäle</h3><p>LinkedIn, Instagram, YouTube: @lademeter<br>In der Demo nicht verlinkt.</p></div></div>
<div class="fuss__unten"><a href="impressum.html">Impressum</a><a href="datenschutz.html">Datenschutz</a><a href="minimal/">Ruhige Fassung</a><span>Fiktive Demo-Spedition</span></div></footer>
<script type="module" src="assets/kiste.js?v={V}"></script>
</body>
</html>
''')


alt = (QUELLE / 'index.html').read_text()
def aus(a, b, t=alt):
    i = t.index(a); return t[i:t.index(b, i)]
BEW = aus('<form class="bewerbung"', '</form>') + '</form>'
STIMMEN = aus('<div class="stimmen">', '</section>')
SPUR = aus('<form><input id="nummer"', '<p class="klein">Drei')

def link(d, t): return f'<a class="mehr" href="{d}">{t}</a>'
def szene(h, p, mehr='', art='', extra='', kopf=''):
    return f'<section class="szene {art}"{f" data-kopf={kopf}" if kopf else ""}><div class="szene__text"><h2>{h}</h2><p>{p}</p>{mehr}</div>{extra}</section>'
def ort(i, wert, name): return f'<label class="feld">{name}<select id="{i}" data-orte="{wert}"></select></label>'
def regler(i, name, a, b, schritt, wert): return f'<label class="feld">{name} <output id="m-{i}-wert"></output><input id="m-{i}" type="range" min="{a}" max="{b}" step="{schritt}" value="{wert}"></label>'

rahmen('index.html', 'Lademeter Spedition · Land. See. Luft.', 'Spedition für Land, See und Luft. Maße eingeben, sehen, wo die Kiste hineinpasst, Preisrahmen bekommen.', f'''
<div class="strecke"><div class="buehne"><picture class="vorab"><source media="(max-width: 767px) and (orientation: portrait)" srcset="assets/vorab-m.webp"><img src="assets/vorab.webp" width="1600" height="900" fetchpriority="high" alt=""></picture><canvas class="buehne__bild" aria-hidden="true"></canvas>
<section class="szene szene--auftakt an"><div class="szene__text"><h1><span>Land.</span> <span>See.</span> <span>Luft.</span></h1><p>Folgen Sie dieser Kiste um die halbe Welt.</p></div><p class="runter">Scrollen</p></section>
{szene('Tür auf, Kiste rein.', 'Der Auflieger ist innen 2,45 Meter breit und 13,6 Meter lang. Ihre Kiste zahlt nur den Platz, den sie belegt.', '', 'szene--weiss szene--schmal', kopf='hell')}
{szene('Morgens über die Alpen.', 'Nach viereinhalb Stunden Fahrt ist Pause, nach neun ist Schluss. Unsere Laufzeiten rechnen das ein.', link('land.html', 'Landverkehr'), 'szene--rechts', kopf='links')}
{szene('Am Haken.', 'Im Hafen wechselt die Kiste das Fahrzeug. Zollpapiere und Gewichtsmeldung sind vorher raus.', '', 'szene--weiss szene--schmal', kopf='hell')}
{szene('Jetzt fährt sie zur See.', 'Als voller Container oder als ein paar Kubikmeter in der Sammelladung.', link('see.html', 'Seefracht'))}
{szene('Wo steckt sie gerade?', 'Sie sehen es, ohne anzurufen. Muss das Schiff ums Kap, melden wir uns vorher.', '', '', '<ol class="route"><li>Hamburg</li><li>Suezkanal</li><li>Singapur</li></ol>')}
{szene('Eilt es, fliegt sie.', 'Tage statt Wochen. Oft reicht es, einen Teil zu fliegen und den Rest aufs Schiff zu geben.', link('luft.html', 'Luftfracht'))}
{szene('Bug auf.', 'Durch die Nase des Frachters passen lange Teile, die an der Seitentür nicht um die Ecke kommen.', '', 'szene--schmal')}
<section class="szene szene--ziel" data-kopf="links"><form class="zettel"><h2>Fracht anfragen</h2><p>Preisrahmen sofort, Angebot am selben Tag.</p><div class="zettel__orte">{ort('z-von', 'Hamburg', 'Von')}{ort('z-nach', 'Singapur', 'Nach')}</div><label class="feld">Frachtart<select id="z-art"><option>Kiste</option><option>Maschine</option><option>Ersatzteil</option><option>Anlagenteil</option></select></label><button class="knopf">Preisrahmen zeigen</button></form></section>
<nav class="weg" aria-label="Zu einem Abschnitt der Reise springen"><a href="land.html" data-zu="1"><span>Land</span></a><a href="see.html" data-zu="4"><span>See</span></a><a href="luft.html" data-zu="6"><span>Luft</span></a><div class="weg__bahn" aria-hidden="true"><i class="weg__kiste"></i></div></nav>
</div></div>

<section class="teil" id="kiste"><h2>Wie groß ist Ihre Kiste?</h2>
<form class="mass" novalidate>
<div class="koerper" aria-hidden="true"><div class="quader"><i class="boden"></i><i class="seite"></i><i class="oben"></i><i class="vorn"></i></div><p class="koerper__daten"></p></div>
<div class="mass__regler">{regler('l', 'Länge', 40, 600, 10, 120)}{regler('b', 'Breite', 40, 300, 10, 80)}{regler('h', 'Höhe', 20, 300, 10, 100)}{regler('kg', 'Gewicht', 20, 12000, 10, 350)}
<div class="mass__orte">{ort('m-von', 'Hamburg', 'Von')}{ort('m-nach', 'Singapur', 'Nach')}</div>
<div class="proben">{''.join(f'<button type="button" data-kiste="{n}">{n}</button>' for n in ['Kiste', 'Maschine', 'Ersatzteil', 'Anlagenteil'])}</div></div>
<div class="mass__aus"><div><h3>Hier passt sie hinein</h3><ul class="passt"></ul></div><div><h3>Das kostet der Weg</h3><div class="strecken" aria-live="polite"></div></div>
<div class="mass__ab"><label class="feld">E-Mail für das Angebot<input id="m-mail" type="email" autocomplete="email" required placeholder="name@firma.de"></label><button class="knopf">Angebot anfordern</button><p class="mass__danke" role="status"></p><p class="klein">Beispielrechnung dieser Demo, kein echter Tarif. Lademaße sind übliche Werte, vor der Buchung prüft sie die Disposition.</p></div></div>
</form></section>

<section class="teil teil--teal" id="sendung"><div class="spur"><div class="spur__kopf"><h2>Wo ist meine Kiste?</h2><div>{SPUR}</div></div><div class="spur__aus" aria-live="polite"></div><p class="klein">Drei Beispielsendungen zum Ausprobieren.</p></div></section>

<section class="teil teil--paar" id="karriere"><div><h2>Kisten bewegen sich nicht von selbst.</h2><p>Wir suchen Fahrerinnen und Fahrer, Disponenten und Leute fürs Lager. Fünf Fragen, kein Lebenslauf. Am nächsten Werktag rufen wir an.</p>{link('karriere.html', 'Alle Stellen')}</div>{BEW}</section>

<section class="teil teil--platte" id="stimmen"><h2>Was Kunden sagen würden.</h2>{STIMMEN}</section>''')

STAND = {'land': (2.05, 'Land', ' kopfbild--rechts" data-kopf="links'), 'see': (4.05, 'See', ''), 'luft': (6.05, 'Luft', ''), 'lager': (8.05, 'Lager', ' kopfbild--weiss" data-kopf="hell'), 'karriere': (3.05, 'Karriere', ' kopfbild--unten kopfbild--weiss" data-kopf="hell')}
SAETZE = {'karriere': 'Fahren, disponieren, verladen. Ohne Sie bleibt die Kiste stehen.'}
for name, (t, h, art) in STAND.items():
    s = (QUELLE / f'{name}.html').read_text()
    satz = SAETZE.get(name) or re.search(r'</h1><p>(.*?)</p>', s)[1]
    teile = re.findall(r'<section class="band[^"]*">(.*?)</section>', s, re.S)
    inhalt = ''.join(f'<section class="teil{" teil--platte" if i % 2 else ""}">{x}</section>' for i, x in enumerate(teile)).replace('index.html#rechner', 'index.html#kiste')
    inhalt = re.sub(r' style="margin[^"]*"', '', inhalt)
    andere = ''.join(f'<a href="{d}">{n}</a>' for d, n in NAV if d != f'{name}.html')
    rahmen(f'{name}.html', f'{h} · Lademeter Spedition', satz, f'<section class="kopfbild{art}"><picture class="vorab"><source media="(max-width: 767px) and (orientation: portrait)" srcset="assets/kopf/{name}-m.webp"><img src="assets/kopf/{name}.webp" width="1600" height="900" fetchpriority="high" alt=""></picture><canvas class="buehne__bild" data-stand="{t}" role="img" aria-label="Die Frachtkiste unterwegs, Ausschnitt {h}"></canvas><div class="kopfbild__text"><h1>{h}</h1><p>{satz}</p>{link("index.html", "Zurück zur Reise")}</div></section>{inhalt}<nav class="weiter" aria-label="Weitere Bereiche">{andere}</nav>')
for d, t in (('impressum.html', 'Impressum'), ('datenschutz.html', 'Datenschutz')):
    s = (QUELLE / d).read_text()
    rahmen(d, f'{t} · Lademeter Spedition', f'{t} der Demo-Seite.', aus('<section class="recht">', '</main>', s).replace('Sofia Sans', 'Hanken Grotesk'))


# ---------- Minimal-Fassung: Standbilder aus der 3D-Bühne, gleiche Inhalte ----------
voll = (ZIEL / 'index.html').read_text()
unten = aus('<section class="teil" id="kiste">', '</main>', voll).replace('href="karriere.html"', 'href="../karriere.html"')
def blatt(i, h, p, punkte, alt, d):
    return f'<article class="blatt" id="{i}"><img src="bilder/{i}.webp" width="1600" height="1200" loading="lazy" alt="{alt}"><div><h2>{h}</h2><p>{p}</p><ul>{"".join(f"<li>{x}</li>" for x in punkte)}</ul>{link("../" + d, "Alle Einzelheiten")}</div></article>'
blaetter = (blatt('land', 'Land', 'Ihre Kiste zahlt nur den Platz, den sie auf dem Auflieger belegt.', ['13,6 Lademeter je Sattelzug', 'Kühlgut bis −20 °C, Gefahrgut mit ADR-Fahrern', 'Ablieferbeleg am selben Tag'], 'Weißer Sattelzug auf einem Viadukt über dem Nebel', 'land.html')
  + blatt('see', 'See', 'Als voller Container oder als ein paar Kubikmeter in der Sammelladung.', ['Ab Hamburg, Bremerhaven, Rotterdam und Antwerpen', '20 Fuß, 40 Fuß, High Cube, Reefer', 'Zoll und Gewichtsmeldung übernehmen wir'], 'Containerschiff von vorn auf See', 'see.html')
  + blatt('luft', 'Luft', 'Oft reicht es, einen Teil zu fliegen und den Rest aufs Schiff zu geben.', ['Tür zu Tür in zwei bis fünf Tagen', '1 m³ zählt wie 167 kg', 'Lange Teile durch die Bugklappe'], 'Frachtkiste auf der Rollenbahn vor der offenen Bugklappe eines Frachtflugzeugs', 'luft.html')
  + blatt('lager', 'Lager', 'Kontraktlogistik: Wir lagern, packen und versenden, Sie sehen den Bestand.', ['Bestand in Ihrem System sichtbar', 'Kommissionierung mit Scan', 'Offene Kalkulation in der Kontraktlogistik'], 'Frachtkiste auf dem Hof vor einer Halle', 'lager.html'))
mini = voll[:voll.index('<div class="strecke">')] + f"""<section class="auftakt"><picture><source media="(max-width: 767px) and (orientation: portrait)" srcset="bilder/start-m.webp"><img src="bilder/start.webp" width="2560" height="1440" fetchpriority="high" alt="Frachtkiste auf nassem Vorfeld, dahinter Lkw, Containerschiff und Frachtflugzeug"></picture><div><h1><span>Land.</span> <span>See.</span> <span>Luft.</span></h1><p>Spedition mit einem Ansprechpartner für die ganze Strecke.</p></div><a class="knopf" href="#kiste">Fracht anfragen</a></section>
{blaetter}
""" + unten + voll[voll.index('</main>'):]
for a, b in [('href="assets/stil.css', 'href="../assets/stil.css'), ('href="assets/schrift', 'href="../assets/schrift'), (f'<link rel="modulepreload" href="assets/kiste.js?v={V}">', f'<link rel="preload" as="image" href="bilder/start.webp" media="(min-width: 768px), (orientation: landscape)"><link rel="preload" as="image" href="bilder/start-m.webp" media="(max-width: 767px) and (orientation: portrait)">\n<link rel="stylesheet" href="minimal.css?v={V}">'), ('src="assets/kiste.js', 'src="../assets/seite.js'),
    ('href="land.html"', 'href="#land"'), ('href="see.html"', 'href="#see"'), ('href="luft.html"', 'href="#luft"'), ('href="lager.html"', 'href="#lager"'), ('href="karriere.html"', 'href="#karriere"'), ('href="impressum.html"', 'href="../impressum.html"'), ('href="datenschutz.html"', 'href="../datenschutz.html"'), ('<a href="minimal/">Ruhige Fassung</a>', '<a href="../">3D-Fassung</a>')]:
    assert a in mini, a
    mini = mini.replace(a, b)
(ZIEL / 'minimal').mkdir(exist_ok=True)
(ZIEL / 'minimal/index.html').write_text(mini)
