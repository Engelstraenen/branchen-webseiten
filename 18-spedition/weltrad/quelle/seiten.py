#!/usr/bin/env python3
"""Baut die Weltrad-Seiten. Fachinhalte (Tabellen, Abläufe, Fragen, Bewerbung) kommen aus der Schwarm-Fassung: erst dort bauen."""
import pathlib, re
V = 2
ZIEL = pathlib.Path(__file__).resolve().parent.parent
QUELLE = ZIEL.parent / 'schwarm'
NAV = [('land.html', 'Land'), ('see.html', 'See'), ('luft.html', 'Luft'), ('lager.html', 'Lager'), ('karriere.html', 'Karriere')]
ICON = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Cg fill='none' stroke-width='6'%3E%3Cpath stroke='%23676c36' d='M16 4a12 12 0 0 1 10.4 18'/%3E%3Cpath stroke='%231d6f96' d='M26.400 22a12 12 0 0 1-20.800 0'/%3E%3Cpath stroke='%23e2a900' d='M5.600 22A12 12 0 0 1 16 4'/%3E%3C/g%3E%3C/svg%3E"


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
<meta name="theme-color" content="#d3dee2">
<link rel="icon" href="{ICON}">
<link rel="preload" href="assets/schrift/archivo.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/stil.css?v={V}">
<link rel="modulepreload" href="assets/weltrad.js?v={V}">
</head>
<body>
<a class="sprung" href="#inhalt">Zum Inhalt springen</a>
<header class="kopf"><a class="marke" href="{s or '#inhalt'}"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 4a12 12 0 0 1 10.400 18"/><path d="M26.400 22a12 12 0 0 1-20.800 0"/><path d="M5.600 22A12 12 0 0 1 16 4"/></svg>Lademeter</a>
<nav aria-label="Hauptmenü">{nav}<a href="{s}#stimmen">Stimmen</a></nav><a class="knopf" href="{s}#planer">Route planen</a><button class="kopf__knopf" type="button" aria-expanded="false" aria-controls="menue">Menü</button></header>
<nav class="menue" id="menue" aria-label="Menü" hidden>{nav}<a href="{s}#sendung">Sendung</a><a href="{s}#stimmen">Stimmen</a><a href="{s}#planer">Route planen</a></nav>
<main id="inhalt">
{inhalt}
</main>
<footer class="fuss"><div class="fuss__oben"><p class="fuss__satz">Land, See und Luft.<br>Ein Anruf.</p>
<div><h3>Disposition</h3><address>Lademeter Spedition<br>Hafenstraße 136, Dortmund<br><a href="tel:+4923100000">0231 / 000 00</a><br>Beispielnummer</address></div>
<div><h3>Bewertungen</h3><p>Google und Trustpilot: noch keine Bewertungen, weil dieser Betrieb erfunden ist.</p><a href="{s}#stimmen">Beispielstimmen lesen</a></div>
<div><h3>Kanäle</h3><p>LinkedIn, Instagram, YouTube: @lademeter<br>In der Demo nicht verlinkt.</p></div></div>
<div class="fuss__unten"><a href="impressum.html">Impressum</a><a href="datenschutz.html">Datenschutz</a><a href="minimal/">Ruhige Fassung</a><span>Fiktive Demo-Spedition</span></div></footer>
<script type="module" src="assets/weltrad.js?v={V}"></script>
</body>
</html>
''')


alt = (QUELLE / 'index.html').read_text()
def aus(a, b, t=alt):
    i = t.index(a); return t[i:t.index(b, i)]
BEW = aus('<form class="bewerbung"', '</form>') + '</form>'
STIMMEN = aus('<div class="stimmen">', '</section>')
SPUR = aus('<form><input id="nummer"', '<p class="klein">Drei')

def szene(i, h, p='', mehr='', art='', extra=''):
    k = 'h1' if i == 0 else 'h2'
    return f'<section class="szene {art}{" an szene--auftakt" if i == 0 else ""}"><div class="szene__text"><{k}>{h}</{k}>{f"<p>{p}</p>" if p else ""}{mehr}</div>{extra}</section>'
def link(d, t): return f'<a class="mehr" href="{d}">{t}</a>'

SCHLUSS = '<div class="bahnen">' + ''.join(f'<div><h3>{n}</h3><p><strong>{t}</strong>{p}</p></div>' for n, t, p in [('Land', '1–4 Tage', 'Europa, Tür zu Tür'), ('See', '14–40 Tage', 'am günstigsten je Palette'), ('Luft', '1–5 Tage', 'wenn es drängt')]) + '</div>'

rahmen('index.html', 'Lademeter Spedition · Wir bewegen die Welt', 'Spedition für Land, See und Luft. Routenplaner mit Laufzeit und Preisrahmen.', f'''
<div class="strecke"><div class="buehne"><picture class="vorab"><source media="(max-width: 767px) and (orientation: portrait)" srcset="assets/vorab-m.webp"><img src="assets/vorab.webp" width="1600" height="900" fetchpriority="high" alt=""></picture><canvas class="buehne__bild" aria-hidden="true"></canvas>
{szene(0, 'Wir bewegen die Welt.', 'Straße, Meer und Himmel liegen bei uns auf einer Strecke. Drehen Sie das Rad.', '<a class="knopf" href="#planer">Route planen</a>')}
{szene(1, 'Auf der Straße jeden Tag.', 'Eigene Züge und feste Partner in Europa. Eine Palette fährt genauso mit wie dreiunddreißig.', link('land.html', 'Landverkehr'))}
{szene(2, 'Dach ab, bitte.', 'Hochregal, Kühlzone, fünf Tore. Was morgens ankommt, geht am selben Tag wieder raus.', link('lager.html', 'Lager und Kontraktlogistik'))}
{szene(3, 'Hier endet die Straße.', 'Der Kran hebt den Container vom Lkw aufs Schiff. Ihre Papiere sind dann schon beim Zoll.')}
{szene(4, 'Über den Berg aus Wasser.', 'Volle Container und Sammelladung nach Asien, Amerika und an den Golf.', link('see.html', 'Seefracht'))}
{szene(5, 'Lage für Lage geplant.', 'Schweres nach unten, Eiliges nach oben. Im geöffneten Container stehen zwanzig Paletten, zwei nebeneinander.')}
{szene(6, 'Aus Wellen werden Wolken.', 'Reicht die Zeit für das Schiff nicht, nehmen wir einen Teil der Ladung aus dem Container und fliegen ihn.')}
{szene(7, 'Sieben Paletten im Hauptdeck.', 'Unter jedem Netz liegt eine Luftfrachtpalette. Gerechnet wird Gewicht oder Volumen, je nachdem, was höher ist.', link('luft.html', 'Luftfracht'))}
{szene(8, 'Ausgerollt: drei Wege zum Ziel.', '', '', 'szene--schluss', SCHLUSS)}
<nav class="raduhr" aria-label="Zu einer Bahn springen"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="47"/><g class="raduhr__nadel"><path d="M60 4v20"/></g></svg><a href="land.html" data-zu="1">Land</a><a href="see.html" data-zu="4">See</a><a href="luft.html" data-zu="7">Luft</a></nav>
</div></div>

<section class="teil" id="planer"><h2>Wann muss es da sein?</h2>
<form class="planer" novalidate><div class="planer__wahl">
<label class="feld">Von<select id="p-von" data-orte="Hamburg"></select></label><label class="feld">Nach<select id="p-nach" data-orte="Schanghai"></select></label>
<label class="feld">Europaletten <output id="p-pal-wert"></output><input id="p-pal" type="range" min="1" max="33" value="4"></label>
<label class="feld">Zeit bis zur Lieferung <output id="p-frist-wert"></output><input id="p-frist" type="range" min="15" max="100" value="94"></label></div>
<div class="planer__bahnen">{''.join(f'<div class="bahn" data-bahn="{n}"><h3>{n}</h3><div class="bahn__weg"><span class="bahn__balken"></span></div><p><strong class="bahn__preis"></strong><span class="bahn__tage"></span></p></div>' for n in ['Land', 'See', 'Luft'])}<div class="achse" aria-hidden="true"></div><p class="achse__name">Tage</p></div>
<p class="planer__rat" aria-live="polite"></p>
<div class="planer__ab"><label class="feld">E-Mail für das Angebot<input id="p-mail" type="email" autocomplete="email" required placeholder="name@firma.de"></label><button class="knopf">Angebot anfordern</button></div><p class="planer__danke" role="status"></p>
<p class="klein">Beispielrechnung dieser Demo aus Entfernung und Palettenzahl. Kein echter Tarif und kein Angebot.</p></form></section>

<section class="teil teil--blau" id="sendung"><div class="spur"><div><h2>Wo ist meine Ware?</h2>{SPUR}<p class="klein">Drei Beispielsendungen zum Ausprobieren.</p></div><div class="spur__aus" aria-live="polite"></div></div></section>

<section class="teil teil--paar" id="karriere"><div><h2>Wir suchen Leute, die gern unterwegs sind.</h2><p>Feste Zugmaschine, Touren stehen am Freitag, Weiterbildung in der Arbeitszeit. Fünf Fragen, kein Lebenslauf.</p>{link('karriere.html', 'Alle Stellen')}</div>{BEW}</section>

<section class="teil" id="stimmen"><h2>Was Kunden sagen würden.</h2>{STIMMEN}</section>''')

STAND = {'land': (1.05, 'Land', 0.62), 'see': (4.05, 'See', -0.42), 'luft': (7.05, 'Luft', -0.5), 'lager': (2.05, 'Lager', 0.5), 'karriere': (3.05, 'Karriere', 0.42)}
SAETZE = {'karriere': 'Fahren, disponieren, verladen. Der Kran am Kai wartet nicht, wir schon.'}
for name, (t, h, dreh) in STAND.items():
    s = (QUELLE / f'{name}.html').read_text()
    satz = SAETZE.get(name) or re.search(r'</h1><p>(.*?)</p>', s)[1]
    teile = re.findall(r'<section class="band[^"]*">(.*?)</section>', s, re.S)
    inhalt = ''.join(f'<section class="teil{" teil--platte" if i % 2 else ""}">{x}</section>' for i, x in enumerate(teile)).replace('index.html#rechner', 'index.html#planer').replace('Fracht anfragen</a>', 'Route planen</a>').replace('style="--w:', 'style="--w:')
    inhalt = re.sub(r' style="margin[^"]*"', '', inhalt)
    andere = ''.join(f'<a href="{d}">{n}</a>' for d, n in NAV if d != f'{name}.html')
    rahmen(f'{name}.html', f'{h} · Lademeter Spedition', satz, f'<section class="kopfbild"><canvas class="buehne__bild" data-stand="{t}" data-dreh="{dreh}"{' data-weit="1.4"' if name == 'see' else ''} role="img" aria-label="Miniaturwelt, Ausschnitt {h}"></canvas><div class="kopfbild__text"><h1>{h}</h1><p>{satz}</p>{link("index.html", "Zurück zum Rad")}</div><p class="kopfbild__hinweis">Ziehen dreht das Rad</p></section>{inhalt}<nav class="weiter" aria-label="Weitere Bereiche">{andere}</nav>')
for d, t in (('impressum.html', 'Impressum'), ('datenschutz.html', 'Datenschutz')):
    s = (QUELLE / d).read_text()
    rahmen(d, f'{t} · Lademeter Spedition', f'{t} der Demo-Seite.', aus('<section class="recht">', '</main>', s).replace('Sofia Sans', 'Archivo'))


# ---------- Minimal-Fassung: Standbilder statt 3D, gleiche Inhalte ----------
voll = (ZIEL / 'index.html').read_text()
unten = aus('<section class="teil" id="planer">', '</main>', voll).replace('href="karriere.html"', 'href="../karriere.html"')
def karte(i, h, p, punkte, alt, d): return f'<article class="blatt" id="{i}"><img src="bilder/{i}.webp" width="1920" height="1200" loading="lazy" alt="{alt}"><h2>{h}</h2><div><p>{p}</p><ul>{"".join(f"<li>{x}</li>" for x in punkte)}</ul>{link("../" + d, "Alle Einzelheiten")}</div></article>'
blaetter = (karte('land', 'Land', 'Eigene Züge und feste Partner in Europa. Eine Palette fährt genauso mit wie dreiunddreißig.', ['13,6 Lademeter je Sattelzug', 'Kühlgut bis −20 °C, Gefahrgut mit ADR-Fahrern', 'Ablieferbeleg am selben Tag'], 'Miniatur einer Landstraße mit gelben und weißen Lkw', 'land.html')
  + karte('see', 'See', 'Volle Container und Sammelladung nach Asien, Amerika und an den Golf.', ['Ab Hamburg, Bremerhaven, Rotterdam und Antwerpen', '20 Fuß, 40 Fuß, High Cube, Reefer', 'Zoll und Gewichtsmeldung übernehmen wir'], 'Miniatur eines Containerschiffs in bewegter See', 'see.html')
  + karte('luft', 'Luft', 'Für Ersatzteile, Muster und alles, was teurer wird, wenn es später kommt.', ['Tür zu Tür in zwei bis fünf Tagen', '1 m³ zählt wie 167 kg', 'Teilmenge fliegen, Rest per Schiff'], 'Miniatur eines aufgeschnittenen Frachtflugzeugs über Wolken', 'luft.html')
  + karte('lager', 'Lager', 'Hochregal, Kühlzone, fünf Tore. Was morgens ankommt, geht am selben Tag wieder raus.', ['Bestand in Ihrem System sichtbar', 'Kommissionierung mit Scan', 'Offene Kalkulation in der Kontraktlogistik'], 'Miniatur eines Lagers mit abgehobenem Dach', 'lager.html'))
mini = voll[:voll.index('<div class="strecke">')] + f"""<section class="auftakt"><picture><source media="(max-width: 767px) and (orientation: portrait)" srcset="bilder/start-m.webp"><img src="bilder/start.webp" width="2560" height="1440" fetchpriority="high" alt="Riesenrad mit Straße, Meer und Wolken als Miniaturwelt"></picture><div><h1>Wir bewegen die Welt.</h1><p>Spedition für Land, See und Luft. Ein Ansprechpartner für die ganze Strecke.</p><a class="knopf" href="#planer">Route planen</a></div></section>
<div class="blaetter">{blaetter}</div>
""" + unten + voll[voll.index('</main>'):]
for a, b in [('href="assets/stil.css', 'href="../assets/stil.css'), ('href="assets/schrift', 'href="../assets/schrift'), (f'<link rel="modulepreload" href="assets/weltrad.js?v={V}">', f'<link rel="preload" as="image" href="bilder/start.webp" media="(min-width: 768px), (orientation: landscape)"><link rel="preload" as="image" href="bilder/start-m.webp" media="(max-width: 767px) and (orientation: portrait)">\n<link rel="stylesheet" href="minimal.css?v={V}">'), ('src="assets/weltrad.js', 'src="../assets/seite.js'),
    ('href="land.html"', 'href="#land"'), ('href="see.html"', 'href="#see"'), ('href="luft.html"', 'href="#luft"'), ('href="lager.html"', 'href="#lager"'), ('href="karriere.html"', 'href="#karriere"'), ('href="impressum.html"', 'href="../impressum.html"'), ('href="datenschutz.html"', 'href="../datenschutz.html"'), ('<a href="minimal/">Ruhige Fassung</a>', '<a href="../">3D-Fassung</a>')]:
    assert a in mini, a
    mini = mini.replace(a, b)
(ZIEL / 'minimal').mkdir(exist_ok=True)
(ZIEL / 'minimal/index.html').write_text(mini)
