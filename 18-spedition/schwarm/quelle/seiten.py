#!/usr/bin/env python3
"""Baut alle Seiten der Schwarm-Fassung. Aufruf: python3 quelle/seiten.py"""
import pathlib
V = 2
ZIEL = pathlib.Path(__file__).resolve().parent.parent
NAV = [('land.html', 'Land'), ('see.html', 'See'), ('luft.html', 'Luft'), ('lager.html', 'Lager'), ('karriere.html', 'Karriere')]

MIN = '<a href="minimal/">Ruhige Fassung</a>'

def rahmen(datei, titel, beschreibung, inhalt):
    nav = ''.join(f'<a href="{d}"{" aria-current=page" if d == datei else ""}>{n}</a>' for d, n in NAV)
    start = '' if datei == 'index.html' else 'index.html'
    html = f'''<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{titel}</title>
<meta name="description" content="{beschreibung}">
<meta name="theme-color" content="#f0efec">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Cpath fill='%23e0452b' d='M0 8h32v16H0z'/%3E%3Cpath stroke='%23a92c18' stroke-width='2' d='M5 8v16M11 8v16M16 8v16M21 8v16M27 8v16'/%3E%3C/svg%3E">
<link rel="preload" href="assets/schrift/sofia-eng.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/stil.css?v={V}">
<link rel="modulepreload" href="assets/schwarm.js?v={V}">
</head>
<body>
<a class="sprung" href="#inhalt">Zum Inhalt springen</a>
<header class="kopf">
  <a class="marke" href="{start or '#inhalt'}">Lademeter</a>
  <nav aria-label="Hauptmenü">{nav}<a href="{start}#stimmen">Stimmen</a></nav>
  <a class="knopf" href="{start}#rechner">Fracht anfragen</a>
  <button class="kopf__knopf" type="button" aria-expanded="false" aria-controls="menue">Menü</button>
</header>
<nav class="menue" id="menue" aria-label="Menü" hidden>{nav}<a href="{start}#sendung">Sendung</a><a href="{start}#stimmen">Stimmen</a><a href="{start}#rechner">Fracht anfragen</a></nav>
<main id="inhalt">
{inhalt}
</main>
<footer class="fuss">
  <span class="blech" aria-hidden="true"></span>
  <div class="fuss__oben">
    <p class="gross">Alles<br>kommt an.</p>
    <div><h3>Disposition</h3><address>Lademeter Spedition<br>Hafenstraße 136, Dortmund<br><a href="tel:+4923100000">0231 / 000 00</a><br>Beispielnummer</address></div>
    <div><h3>Bewertungen</h3><p>Google und Trustpilot: noch keine Bewertungen, weil dieser Betrieb erfunden ist.</p><a href="{start}#stimmen">Beispielstimmen lesen</a></div>
    <div><h3>Kanäle</h3><p>LinkedIn, Instagram, YouTube: @lademeter<br>In der Demo nicht verlinkt.</p></div>
  </div>
  <div class="fuss__unten"><a href="impressum.html">Impressum</a><a href="datenschutz.html">Datenschutz</a>{MIN}<a href="{start}#rechner">Fracht anfragen</a><span>Fiktive Demo-Spedition</span></div>
</footer>
<script type="module" src="assets/schwarm.js?v={V}"></script>
</body>
</html>
'''
    (ZIEL / datei).write_text(html)

def orte(i, wert, name):
    return f'<label class="feld" for="{i}">{name}<select id="{i}" data-orte="{wert}"></select></label>'

SAEULEN = [(1972, '2.400'), (1981, '3.430'), (1988, '4.500'), (1996, '6.000'), (1997, '8.000'), (2006, '12.500'), (2011, '14.100'), (2013, '18.000'), (2019, '24.000')]
STIMMEN = [
    ('Drei Paletten nach Lyon, freitags angefragt, montags im Regal. Den Preisrahmen hatte ich schon, bevor ich telefoniert habe.', 'Einkauf, Maschinenbau'),
    ('Früher habe ich zweimal am Tag angerufen, wo der Container steckt. Jetzt schaue ich nach und lasse es.', 'Logistikleitung, Möbelimport'),
    ('Ein Ersatzteil musste nach New York. Die Disposition hat uns Luftfracht empfohlen und beim Rest zur See geraten.', 'Service, Medizintechnik'),
]

rahmen('index.html', 'Lademeter Spedition · Land, See und Luft', 'Spedition für Teil- und Komplettladungen, Seefracht und Luftfracht. Preisrahmen sofort, Sendungsstand jederzeit.', f'''
<div class="strecke">
 <div class="buehne">
  <canvas class="buehne__bild" aria-hidden="true"></canvas>
  <section class="szene szene--auftakt an"><div class="szene__text oben"><h1>Alles <span>kommt an.</span></h1><p>Lkw, Schiff, Flugzeug. Eine Disposition für die ganze Strecke.</p><a class="knopf" href="#rechner">Fracht anfragen</a></div></section>
  <section class="szene"><div class="szene__text oben"><h2>Heute geladen, morgen in Lyon.</h2><p>Eigene Sattelzüge, 13,6 Lademeter, 33 Europaletten. Teilladungen fahren mit, sobald Platz ist.</p><a class="mehr" href="land.html">Landverkehr ansehen</a></div></section>
  <section class="szene"><div class="szene__text oben"><h2>Vier Arten zu laden.</h2></div>
   <div class="lage"><p><strong>Teilladung</strong><span>Sie zahlen nur die Lademeter, die Ihre Ware belegt.</span></p></div>
   <div class="lage"><p><strong>Komplettladung</strong><span>33 Paletten, ein Ziel, kein Umschlag.</span></p></div>
   <div class="lage"><p><strong>Kühlgut</strong><span>Tiefkühl bis −20 °C, Temperatur wird aufgezeichnet.</span></p></div>
   <div class="lage"><p><strong>Gefahrgut</strong><span>ADR-Fahrer, Tankcontainer, geprüfte Papiere.</span></p></div></section>
  <section class="szene"><div class="szene__text oben rechts"><h2>Am Kai geht es weiter.</h2><p>Der Fahrer stellt ab, der Kran hebt an. Ihr Ansprechpartner bleibt derselbe.</p></div></section>
  <section class="szene"><div class="szene__text oben"><h2>Dann übernimmt das Meer.</h2><p>Voller Container oder ein paar Kubikmeter in der Sammelladung, mit Zoll auf beiden Seiten.</p><a class="mehr" href="see.html">Seefracht ansehen</a></div></section>
  <section class="szene szene--dunkel"><div class="szene__text oben"><h2>Zehnmal so viel an Deck.</h2><p>Das größte Containerschiff seiner Zeit, in Standardcontainern (TEU).</p><p class="quelle">Quelle: Notteboom, Pallis, Rodrigue: Port Economics, Management and Policy, 2026</p></div>
   {''.join(f'<p class="saeule">{t}<small>{j}</small></p>' for j, t in SAEULEN)}</section>
  <section class="szene"><div class="szene__text oben rechts"><h2>Zu eilig fürs Schiff?</h2><p>Dann teilen wir die Sendung: was drängt, fliegt. Der Rest fährt günstig hinterher.</p></div></section>
  <section class="szene"><div class="szene__text unten"><h2>In zwei Tagen über den Atlantik.</h2><p>Abgerechnet wird nach Gewicht oder Volumen. Wir packen so, dass Sie keine Luft bezahlen.</p><a class="mehr" href="luft.html">Luftfracht ansehen</a></div></section>
  <section class="szene">
   <form class="fracht-kurz"><h2>Fracht anfragen</h2><label>Von<select id="k-von" data-orte="Dortmund"></select></label><label>Nach<select id="k-nach" data-orte="Lyon"></select></label><label>Paletten<input id="k-paletten" type="number" min="1" max="33" value="6" inputmode="numeric"></label><button class="knopf">Preisrahmen zeigen</button></form>
   <a class="platz-frei" href="#karriere"><strong>Fahrer gesucht</strong><span>Platz nehmen</span></a>
   <div class="szene__text oben nur-schmal"><h2>Jetzt fehlt nur Ihre Fracht.</h2><a class="knopf" href="#rechner">Fracht anfragen</a> <a class="mehr" href="#karriere">Fahrer gesucht</a></div></section>
  <div class="weg" aria-hidden="true"><span class="weg__stueck" data-ab="1" data-bis="4">Land</span><span class="weg__stueck" data-ab="4" data-bis="7">See</span><span class="weg__stueck" data-ab="7" data-bis="8">Luft</span></div>
 </div>
</div>

<section class="band band--papier" id="rechner">
 <h2>Was kostet das?</h2>
 <form class="rechner" novalidate>
  <div class="felder">
   {orte('von', 'Dortmund', 'Von')}{orte('nach', 'Lyon', 'Nach')}
   <label class="feld" for="paletten">Europaletten <output id="paletten-wert"></output><input id="paletten" type="range" min="1" max="33" value="6"></label>
   <label class="feld" for="gewicht">Gewicht <output id="gewicht-wert"></output><input id="gewicht" type="range" min="50" max="26000" step="50" value="2100"></label>
   <div class="ladeplan"><p><span>Ihr Platz auf dem Auflieger</span><span class="ladeplan__mass"></span></p><div class="ladeplan__flaeche"></div></div>
  </div>
  <div>
   <div class="ergebnis" aria-live="polite"></div>
   <div class="rechner__ab"><label class="feld" for="mail">E-Mail für das Angebot<input id="mail" type="email" autocomplete="email" required placeholder="name@firma.de"></label><button class="knopf">Angebot anfordern</button><p class="rechner__danke" role="status"></p>
   <p class="klein">Beispielrechnung dieser Demo aus Entfernung, Lademetern und Gewicht. Kein echter Tarif und kein Angebot.</p></div>
  </div>
 </form>
</section>

<section class="band band--rot" id="sendung"><div class="zwei spur">
 <div><h2>Wo ist meine Ware?</h2><form><input id="nummer" aria-label="Sendungsnummer" value="LM-4711" autocomplete="off"><button class="knopf">Suchen</button></form>
 <div class="spur__proben"><button type="button" data-nr="LM-4711">LM-4711 See</button><button type="button" data-nr="LM-2033">LM-2033 Land</button><button type="button" data-nr="LM-0815">LM-0815 Luft</button></div><p class="klein">Drei Beispielsendungen zum Ausprobieren.</p></div>
 <div class="spur__aus" aria-live="polite"></div>
</div></section>

<section class="band" id="karriere"><div class="zwei">
 <div><h2>Der Sitz ist frei.</h2><p style="margin-top:20px">Fünf Fragen, kein Lebenslauf, kein Anschreiben.</p>
 <ul class="fakten"><li>Feste Zugmaschine statt Wechsel jede Woche</li><li>Touren, die freitags bekannt sind</li><li>Weiterbildung nach Schlüsselzahl 95 in der Arbeitszeit</li></ul><a class="mehr" href="karriere.html">Mehr zur Arbeit bei uns</a></div>
 BEWERBUNG
</div></section>

<section class="band band--papier" id="stimmen"><h2>Was Kunden sagen würden.</h2>
 <div class="stimmen">{''.join(f'<blockquote class="stimme">{t}<footer>Beispiel, noch keine echte Bewertung. Gedacht für: {w}</footer></blockquote>' for t, w in STIMMEN)}</div>
 <div class="schalter"><button type="button" data-stimme="-1">Zurück</button><button type="button" data-stimme="1">Weiter</button></div>
</section>'''.replace('BEWERBUNG', '@@'))

def frage(titel, name, werte, letzte=False):
    wahl = ''.join(f'<label class="wahl"><input type="radio" name="{name}" value="{w}">{w}</label>' for w in werte)
    return f'<fieldset><legend>{titel}</legend>{wahl}</fieldset>'
BEW = ('<form class="bewerbung" aria-label="Kurzbewerbung"><p class="bewerbung__zeile"><span class="bewerbung__stand"></span><span class="bewerbung__uhr">0 s</span></p>'
    + frage('Welchen Führerschein haben Sie?', 'klasse', ['CE', 'C', 'Noch keinen, ich will ihn machen'])
    + frage('Schlüsselzahl 95 eingetragen?', 'sz95', ['Ja', 'Nein', 'Läuft bald ab'])
    + frage('Wie möchten Sie fahren?', 'tour', ['Nahverkehr, abends daheim', 'Fernverkehr, Wochenende daheim', 'Beides ist in Ordnung'])
    + frage('Wann können Sie anfangen?', 'start', ['Sofort', 'In ein bis drei Monaten', 'Ich will erst reden'])
    + '<fieldset><legend>Wohin rufen wir zurück?</legend><label class="feld">Name<input name="name" autocomplete="name" required></label><label class="feld">Telefon<input name="telefon" type="tel" autocomplete="tel" required></label><button class="knopf">Abschicken</button></fieldset>'
    + '<button class="textknopf" type="button" data-zurueck>Eine Frage zurück</button></form>')
p = ZIEL / 'index.html'; p.write_text(p.read_text().replace('@@', BEW))

def unterseite(datei, modell, h1, satz, inhalt, titel, zurueck):
    andere = ''.join(f'<a href="{d}">{n}</a>' for d, n in NAV if d != datei)
    rahmen(datei, f'{titel} · Lademeter Spedition', satz, f'''
<section class="modell"><canvas class="buehne__bild" data-modell="{modell}" role="img" aria-label="Drehbares 3D-Modell aus Containern: {titel}"></canvas>
 <div class="modell__text"><h1>{h1}</h1><p>{satz}</p><a class="mehr" href="index.html{zurueck}">Zurück zur Reise</a></div><p class="modell__hinweis">Ziehen zum Drehen</p></section>
{inhalt}
<nav class="weiter" aria-label="Weitere Bereiche">{andere}</nav>''')

masse = lambda l: '<dl class="masse">' + ''.join(f'<div><dt>{a}</dt><dd>{b}</dd><p>{c}</p></div>' for a, b, c in l) + '</dl>'
ablauf = lambda l: '<ol class="ablauf">' + ''.join(f'<li><h3>{a}</h3><p>{b}</p></li>' for a, b in l) + '</ol>'
fragen = lambda l: '<div class="fragen">' + ''.join(f'<details><summary>{a}</summary><p>{b}</p></details>' for a, b in l) + '</div>'
def tafel(kopf, zeilen):
    return '<table class="tafel"><thead><tr>' + ''.join(f'<th scope="col">{k}</th>' for k in kopf) + '</tr></thead><tbody>' + ''.join('<tr><th scope="row">' + z[0] + '</th>' + ''.join(f'<td data-l="{kopf[i+1]}">{x}</td>' for i, x in enumerate(z[1:])) + '</tr>' for z in zeilen) + '</tbody></table>'

unterseite('land.html', 'land', 'Land', 'Teil- und Komplettladungen in Deutschland und Europa, mit eigenen Zügen und festen Partnern.', f'''
<section class="band band--papier"><h2>Was auf den Zug passt.</h2>{masse([('Ladelänge', '13,6 m', 'Standard-Sattelauflieger, innen 2,45 m breit'), ('Stellplätze', '33', 'Europaletten, längs in elf Dreierreihen'), ('Nutzlast', '≈ 24 t', 'Je nach Zugmaschine und Aufbau')])}
{tafel(['Fahrzeug', 'Wofür', 'Worauf wir achten'], [('Planenauflieger', 'Paletten, Maschinen, lange Teile', 'Zurrpunkte, Kantenschutz, Seitenbeladung'), ('Kühlauflieger', 'Lebensmittel, Pharma', 'Vorgekühlt vor der Beladung, Temperaturschrieb zur Rechnung'), ('Tankcontainer', 'Flüssige Chemie', 'ADR-Schein, Reinigungsnachweis, Beförderungspapier'), ('Tieflader', 'Überhöhe und Übergewicht', 'Genehmigung und Strecke vorab geprüft')])}</section>
<section class="band"><h2>Vom Anruf bis zur Rampe.</h2>{ablauf([('Anfragen', 'Orte, Paletten, Gewicht. Der Preisrahmen steht sofort da, das feste Angebot kommt aus der Disposition.'), ('Einplanen', 'Eine Teilladung bekommt den Platz auf einem Zug, der ohnehin in Ihre Richtung fährt.'), ('Laden', 'Der Fahrer sichert die Ware und fotografiert den Zustand. Schäden fallen damit an der Rampe auf und nicht erst beim Empfänger.'), ('Zustellen', 'Zeitfenster am Vortag, Ablieferbeleg am selben Tag.')])}</section>
<section class="band band--papier"><h2>Lkw, Schiff, Bahn: der Ausstoß.</h2><p style="margin-top:18px">Treibhausgase in Gramm je Tonne und Kilometer, Güterverkehr in Deutschland 2024.</p>
<div class="balken"><div>Lkw<i style="--w:100">118 g</i></div><div>Binnenschiff<i style="--w:27.1">32 g</i></div><div>Güterbahn<i style="--w:11.9">14 g</i></div></div><p class="klein" style="margin-top:20px">Quelle: Umweltbundesamt, TREMOD 6.71B (10/2025), einschließlich Energiebereitstellung</p></section>
<section class="band"><h2>Oft gefragt.</h2>{fragen([('Was ist ein Lademeter?', 'Ein Meter Ladelänge über die volle Breite des Aufliegers. Eine Europalette belegt 0,4 Lademeter, weil drei nebeneinander passen und jede 1,2 m lang ist.'), ('Wie lange darf ein Fahrer fahren?', 'Neun Stunden am Tag, zweimal pro Woche zehn. Nach viereinhalb Stunden sind 45 Minuten Pause Pflicht. Unsere Laufzeiten rechnen das ein.'), ('Ist meine Ware versichert?', 'Im innerdeutschen Verkehr haftet der Frachtführer nach HGB mit 8,33 Sonderziehungsrechten je Kilogramm, sofern nichts anderes vereinbart ist. Für teure Ware lohnt eine Transportversicherung.')])}</section>''', 'Landverkehr', '')

unterseite('see.html', 'see', 'See', 'Volle Container und Sammelladung ab Hamburg, Bremerhaven, Rotterdam und Antwerpen.', f'''
<section class="band band--papier"><h2>Welcher Container?</h2>{tafel(['Größe', 'Innenlänge', 'Volumen', 'Gut für'], [('20 Fuß', '5,90 m', '33 m³', 'Schweres: Fliesen, Metall, Maschinen'), ('40 Fuß', '12,03 m', '67 m³', 'Möbel, Kartonware'), ('40 Fuß High Cube', '12,03 m', '76 m³', 'Leichtes mit viel Volumen'), ('Reefer 40 Fuß', '11,58 m', '67 m³', 'Obst, Fleisch, Pharma')])}<p class="klein" style="margin-top:16px">Übliche Richtwerte, je nach Reederei leicht abweichend.</p></section>
<section class="band"><h2>Fünf Wochen in fünf Schritten.</h2>{ablauf([('Vorlauf', 'Der leere Container kommt zu Ihnen an die Rampe. Zwei Stunden Ladezeit sind üblich.'), ('Wiegen', 'Seit 2016 darf kein Container ohne bestätigtes Bruttogewicht (VGM) aufs Schiff. Wir melden es für Sie.'), ('Verzollen', 'Ausfuhranmeldung, Handelsrechnung, Packliste. Fehlt ein Papier, sagen wir es vor dem Ladeschluss.'), ('Auf See', 'Sie sehen Schiff, Position und erwartete Ankunft.'), ('Nachlauf', 'Der Partner im Zielhafen übernimmt Einfuhrzoll und Zustellung.')])}</section>
<section class="band band--papier"><h2>Oft gefragt.</h2>{fragen([('Ab wann lohnt sich ein eigener Container?', 'Als Faustregel ab etwa 13 bis 15 Kubikmetern. Darunter ist Sammelladung meist günstiger, dafür kommt Zeit für das Packen und Trennen dazu.'), ('Was heißt FOB und CIF?', 'FOB: Der Verkäufer zahlt, bis die Ware an Bord ist. CIF: Er zahlt auch Seefracht und Versicherung bis zum Zielhafen. Das Risiko geht bei beiden im Verladehafen über.'), ('Warum schwankt die Laufzeit?', 'Häfen, Wetter und die Route. Führt der Weg ums Kap statt durch den Suezkanal, dauert es rund zehn Tage länger.')])}</section>''', 'Seefracht', '')

unterseite('luft.html', 'luft', 'Luft', 'Für Ersatzteile, Muster und alles, was teurer wird, wenn es später kommt.', f'''
<section class="band band--papier"><h2>Gewicht oder Volumen.</h2><p style="margin-top:18px;max-width:40em">Airlines rechnen einen Kubikmeter wie 167 Kilogramm. Ist die Ware leichter, zahlen Sie das Volumen. Deshalb entscheidet die Verpackung mit über den Preis.</p>{masse([('Rechenwert', '167 kg', 'je Kubikmeter'), ('Luftfrachtpalette', '318 × 244 cm', 'PMC, die häufigste große Palette'), ('Übliche Laufzeit', '2–5 Tage', 'Tür zu Tür, je nach Ziel')])}</section>
<section class="band"><h2>Der schnelle Weg.</h2>{ablauf([('Abholen', 'Am selben Tag, wenn die Papiere bis mittags da sind.'), ('Kontrollieren', 'Jede Sendung wird geröntgt oder kommt von einem bekannten Versender. Wir klären vorher, was für Sie gilt.'), ('Fliegen', 'Direktflug, wenn es drängt. Mit Umstieg, wenn es günstiger sein soll.'), ('Zustellen', 'Der Zoll läuft schon, während die Maschine in der Luft ist.')])}</section>
<section class="band band--papier"><h2>Oft gefragt.</h2>{fragen([('Darf ich Lithiumakkus fliegen?', 'Ja, mit Einschränkungen. Ladezustand, Verpackung und Kennzeichnung sind vorgeschrieben, lose Akkus dürfen nur in Frachtmaschinen.'), ('Wie groß darf ein Stück sein?', 'In Passagiermaschinen bis etwa 1,60 m Höhe. Durch die Bugklappe eines Frachters passen auch Turbinen und lange Rohre.'), ('Kann ich See und Luft mischen?', 'Ja. Oft fliegt die erste Teilmenge, damit die Produktion läuft, und der Rest kommt per Schiff.')])}</section>''', 'Luftfracht', '')

unterseite('lager.html', 'lager', 'Lager', 'Kontraktlogistik: Wir lagern, packen und versenden, Sie sehen den Bestand.', f'''
<section class="band band--papier"><h2>Was wir im Lager tun.</h2>{ablauf([('Annehmen', 'Avis, Zählung, Sichtprüfung. Abweichungen gehen mit Foto an Ihren Einkauf.'), ('Einlagern', 'Palettenregal, Fachboden oder Blocklager, nach Umschlag sortiert: Was oft geht, liegt vorn.'), ('Kommissionieren', 'Scan bei jedem Griff. Die Buchung sehen Sie sofort in Ihrem System.'), ('Veredeln', 'Etiketten, Sets, Displays, Retourenprüfung.'), ('Versenden', 'Der Zug steht am eigenen Tor, der Weg zwischen Regal und Rampe bleibt kurz.')])}</section>
<section class="band"><h2>Fester Vertrag, klare Preise.</h2>{tafel(['Baustein', 'Abgerechnet nach', 'Typische Laufzeit'], [('Lagerplatz', 'Palettenstellplatz und Monat', 'Ab drei Monaten'), ('Ein- und Auslagern', 'Bewegung', 'Laufend'), ('Kommissionierung', 'Pick', 'Laufend'), ('Kontraktlogistik', 'Offene Kalkulation', 'Drei bis fünf Jahre')])}<p style="margin-top:30px"><a class="knopf" href="index.html#rechner">Fracht anfragen</a></p></section>
<section class="band band--papier"><h2>Oft gefragt.</h2>{fragen([('Wie kommen meine Bestände ins System?', 'Per Schnittstelle (EDI oder API) oder am Anfang als Tabelle. Vor dem Start gibt es eine gemeinsame Inventur.'), ('Was passiert in der Hochsaison?', 'Sie nennen uns die Spitzen früh, wir reservieren Fläche und Schichten. Bezahlt wird, was gebucht ist.')])}</section>''', 'Lager und Kontraktlogistik', '')

unterseite('karriere.html', 'karriere', 'Platz nehmen', 'Fahren, disponieren, verladen. Der Stuhl links ist nicht zur Deko frei.'.replace('links', 'hier'), f'''
<section class="band band--papier"><div class="zwei"><div><h2>60 Sekunden.</h2><p style="margin-top:18px">Fünf Fragen, dann ruft jemand zurück, der selbst disponiert.</p></div>{BEW}</div></section>
<section class="band"><h2>Wen wir suchen.</h2>{tafel(['Stelle', 'Was Sie tun', 'Was Sie mitbringen'], [('Berufskraftfahrer', 'Nah- oder Fernverkehr mit fester Zugmaschine', 'CE und Schlüsselzahl 95'), ('Disponent', 'Touren planen, Kunden anrufen, bevor sie fragen', 'Speditionskaufleute oder Quereinstieg aus dem Lager'), ('Fachkraft für Lagerlogistik', 'Annahme, Kommissionierung, Verladung', 'Staplerschein, sonst machen Sie ihn hier'), ('Ausbildung', 'Berufskraftfahrer oder Spedition und Logistik, jeweils drei Jahre', 'Lust auf Technik oder auf Menschen am Telefon')])}</section>
<section class="band band--papier"><h2>Eine Woche im Nahverkehr.</h2>{ablauf([('Montag', 'Tour steht seit Freitag. Abfahrt um sechs, zurück am Nachmittag.'), ('Mittwoch', 'Sechs Stopps, davon zwei mit Hebebühne.'), ('Freitag', 'Fahrzeug waschen, Mängel melden, Tour für die nächste Woche mitnehmen.')])}</section>''', 'Karriere', '#karriere')

rahmen('impressum.html', 'Impressum · Lademeter Spedition', 'Impressum der Demo-Seite.', '<section class="recht"><h1>Impressum</h1><p>Die Lademeter Spedition gibt es nicht. Diese Seite ist eine Gestaltungsdemo. Adresse, Telefonnummer, Sendungen, Preise und Kundenstimmen sind erfunden.</p><h2>Technik</h2><p>3D-Darstellung mit Three.js (MIT-Lizenz). Schrift: Sofia Sans (SIL Open Font License).</p></section>')
rahmen('datenschutz.html', 'Datenschutz · Lademeter Spedition', 'Datenschutzhinweise der Demo-Seite.', '<section class="recht"><h1>Datenschutz</h1><p>Diese Demo setzt keine Cookies und lädt nichts von fremden Servern. Schriften und Skripte liegen auf demselben Server.</p><h2>Formulare</h2><p>Eingaben bleiben in Ihrem Browser und werden nicht gesendet.</p><h2>Hosting</h2><p>Die Seite liegt bei GitHub Pages. GitHub verarbeitet beim Aufruf technisch notwendige Daten wie die IP-Adresse.</p></section>')


# ---------- Minimal-Fassung: gleiche Inhalte, Standbilder, kein 3D ----------
index = (ZIEL / 'index.html').read_text()
schnitt = lambda a, b: index[index.index(a):index.index(b)]
unten = schnitt('<section class="band band--papier" id="rechner">', '</main>').replace('href="karriere.html"', 'href="../karriere.html"')
unten = unten.replace('<section class="band" id="karriere"><div class="zwei">\n <div>', '<section class="band" id="karriere"><div class="zwei">\n <div><img class="sitz" src="bilder/sitz.webp" width="1600" height="1600" loading="lazy" alt="Offener Container mit leerem Fahrersitz">')
def art(i, bild, alt, h, text, punkte, seite):
    return f'<article class="art" id="{i}"><img src="bilder/{bild}.webp" width="1920" height="1280" loading="lazy" alt="{alt}"><div><h2>{h}</h2><p>{text}</p><ul class="fakten">{"".join(f"<li>{p}</li>" for p in punkte)}</ul><a class="mehr" href="../{seite}.html">Alle Einzelheiten</a></div></article>'
arten = (art('land', 'land', 'Sattelzug aus roten Containern', 'Land', 'Eigene Sattelzüge für Deutschland und Europa. Teilladungen fahren mit, sobald Platz ist.', ['13,6 Lademeter, 33 Europaletten', 'Tiefkühl bis −20 °C mit Temperaturschrieb', 'Gefahrgut mit ADR-Fahrern'], 'land')
  + art('see', 'see', 'Containerschiff von vorn auf ruhigem Wasser', 'See', 'Voller Container oder ein paar Kubikmeter in der Sammelladung, mit Zoll auf beiden Seiten.', ['Ab Hamburg, Bremerhaven, Rotterdam, Antwerpen', '20 Fuß, 40 Fuß, High Cube, Reefer', 'Gewichtsmeldung (VGM) durch uns'], 'see')
  + art('luft', 'luft', 'Frachtflugzeug aus roten Containern', 'Luft', 'Für Ersatzteile, Muster und alles, was teurer wird, wenn es später kommt.', ['Tür zu Tür in zwei bis fünf Tagen', '1 m³ zählt wie 167 kg', 'Kombination mit Seefracht möglich'], 'luft')
  + art('lager', 'lager', 'Hochregal mit Paletten', 'Lager', 'Wir lagern, packen und versenden, Sie sehen den Bestand.', ['Palettenregal, Fachboden, Blocklager', 'Scan bei jedem Griff', 'Offene Kalkulation in der Kontraktlogistik'], 'lager'))
minimal = index[:index.index('<div class="strecke">')] + f"""<section class="auftakt"><picture><source media="(max-width: 767px) and (orientation: portrait)" srcset="bilder/start-m.webp"><img src="bilder/start.webp" width="2560" height="1440" fetchpriority="high" alt="Eine Welle aus roten Containern"></picture>
<div><h1>Alles <span>kommt an.</span></h1><p>Lkw, Schiff, Flugzeug. Eine Disposition für die ganze Strecke.</p><a class="knopf" href="#rechner">Fracht anfragen</a></div></section>
<div class="arten">{arten}</div>
""" + unten + index[index.index('</main>'):]
for a, b in [('href="assets/stil.css', 'href="../assets/stil.css'), ('href="assets/schrift', 'href="../assets/schrift'), ('<link rel="modulepreload" href="assets/schwarm.js?v=%d">' % V, '<link rel="preload" as="image" href="bilder/start.webp" media="(min-width: 768px), (orientation: landscape)"><link rel="preload" as="image" href="bilder/start-m.webp" media="(max-width: 767px) and (orientation: portrait)">\n<link rel="stylesheet" href="minimal.css?v=%d">' % V),
    ('src="assets/schwarm.js', 'src="../assets/teile.js'), ('href="land.html"', 'href="#land"'), ('href="see.html"', 'href="#see"'), ('href="luft.html"', 'href="#luft"'), ('href="lager.html"', 'href="#lager"'), ('href="karriere.html"', 'href="#karriere"'),
    ('href="impressum.html"', 'href="../impressum.html"'), ('href="datenschutz.html"', 'href="../datenschutz.html"'), ('<a href="minimal/">Ruhige Fassung</a>', '<a href="../">3D-Fassung</a>')]:
    assert a in minimal, a
    minimal = minimal.replace(a, b)
(ZIEL / 'minimal').mkdir(exist_ok=True)
(ZIEL / 'minimal/index.html').write_text(minimal)
