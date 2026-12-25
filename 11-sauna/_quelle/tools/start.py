"""Hauptseite: der Ausstellungsgang (Storyboard SA3, Panel 1–9). Wird von bau.py aufgerufen."""

from pathlib import Path
import re
V = re.search(r"^V = '(\d+)'", (Path(__file__).parent / 'bau.py').read_text(), re.M)[1]
QUER, HOCH = 'max(100vw, 177.8vh)', 'max(100vw, 46.3vh)'   # vh statt svh: Chromes Vorausleser rechnet svh falsch und lud sonst zwei Größen
satz = lambda n, art: ', '.join(f'assets/halle/{n}-{art}-{b}.webp?v={V} {b}w' for b in ((1600, 2560) if art == 'quer' else (780, 1290)))

def halle(name, alt, erstes=False):
    """Standbild der 3D-Halle (gerendert von quelle/halle/standbilder.py), liegt deckungsgleich unter der Echtzeit-Szene."""
    laden = 'fetchpriority="high"' if erstes else 'loading="lazy" decoding="async"'
    return f'''<picture class="station__bild"><source media="(orientation: portrait)" srcset="{satz(name, 'hoch')}" sizes="{HOCH}"><img src="../assets/halle/{name}-quer-1600.webp?v={V}" srcset="{satz(name, 'quer')}" sizes="{QUER}" width="2560" height="1440" alt="{alt}" {laden}></picture>'''

def ort(name, alt):
    """Ansicht aus dem Planer (gerendert von quelle/halle/orte.py): Sauna im Raum, mit den Abständen, die der Planer misst."""
    return f'<picture><source media="(max-width: 860px) and (orientation: portrait)" srcset="../assets/orte/{name}-m.webp?v={V}"><img src="../assets/orte/{name}.webp?v={V}" width="1440" height="{1079 if name != "garten" else 1862}" alt="{alt}" loading="lazy" decoding="async"></picture>'

# Startbild vorab laden, damit es ohne Skript und vor allem anderen steht
VORAB = ''.join(f'<link rel="preload" as="image" media="(orientation: {o})" imagesrcset="{satz("eingang", a)}" imagesizes="{s}" fetchpriority="high">\n  ' for o, a, s in (('landscape', 'quer', QUER), ('portrait', 'hoch', HOCH)))

def inhalt(M, bild, abpreis, de):
    masse = lambda m: f'{m["b"]} × {m["t"]} × {m["h"]} cm'

    # Die GARTEN gibt es in zwei Größen, der Preis im Datensatz gilt ab der kleinen
    zeilen = {'garten': ('2 × 2 oder 3 × 2,5&nbsp;m, 2,40&nbsp;m&nbsp;hoch', 'Elektroofen 9 oder 15&nbsp;kW, 400&nbsp;Volt, oder&nbsp;Holzofen')}

    def karte(k, seite=''):
        m = M[k]
        gross, strom = zeilen.get(k, (masse(m), ('Anschluss ' if k == 'infrarot' else 'Ofen ') + m['anschluss']))
        ziel = 'In meinem Garten ansehen' if k == 'garten' else 'In meinem Zuhause ansehen'
        return f'''<div class="schild{seite}"><h2 class="strich">{m["name"]}</h2>
      <p>{gross}<br>{m["klima"][0].upper() + m["klima"][1:]}<br>{strom}</p>
      <p class="schild__preis">{abpreis(k)}<small>inkl. MwSt. und Lieferung</small></p><a class="schild__link" href="../planer/?modell={k}">{ziel}</a></div>'''

    links = ' schild--links'
    stationen = ''.join(f'''<div class="station station--{k}" id="{k}">{halle(k, alt)}
      {karte(k, s)}</div>
    ''' for k, alt, s in [
        ('kubus', 'KUBUS von vorn mit offener Glastür, Steinofen und Bänken auf zwei Höhen', ''),
        ('panorama', 'PANORAMA über Eck, zwei Wände aus Glas vom Boden bis zur Decke', ''),
        ('infrarot', 'INFRAROT von vorn, an der Rückwand glühen drei Strahler', links),
        ('bio', 'BIO von vorn, über den Steinen des Verdampfers steht Dampf', ''),
        ('eck', 'ECK mit der Tür in der abgeschrägten Front, leicht von oben gesehen', links),
        ('garten', 'GARTEN mit eigenem Dach, in der abgedunkelten Halle leuchtet sie von innen', ''),
    ])

    halte = ['Eingang', 'KUBUS', 'PANORAMA', 'INFRAROT', 'BIO', 'ECK', 'GARTEN', 'Manufaktur']   # Leiste unten; wo sie im Weg liegen, steht in start.js
    weg = ''.join(f'<button type="button" data-halt="{i}">{n}</button>' for i, n in enumerate(halte))

    schritte = [
        ('Beratung und Aufmaß', 'Wir kommen zu Ihnen und messen auch die Tür, durch die alles hindurch muss.'),
        ('Zeichnung', 'Mit jedem Maß. Gesägt wird erst, wenn Sie unterschrieben haben.'),
        ('Fertigung', 'Zuschnitt, Rahmen, Dämmung und Bänke, alles in der Halle hinter der Glaswand.'),
        ('Probeheizen', 'Einmal auf 90 Grad, danach muss die Tür noch sauber schließen.'),
        ('Lieferung und Einweisung', 'Wir bauen auf und zeigen Ihnen den ersten Aufguss. Den Strom schließt Ihr Elektriker an.'),
    ]
    liste = ''.join(f'<li><b>{t}</b><span>{x}</span></li>' for t, x in schritte)

    orte = ''.join(f'''<li class="ort ort--{o}"><a href="../planer/?ort={o}&amp;modell={k}">{ort(o, alt)}<b>{titel}</b></a><p>{text}</p></li>''' for o, k, titel, alt, text in [
        ('garten', 'garten', 'Im Garten', 'Planer: GARTEN auf dem Rasen mit Abstand zu Hecke, Beet und Terrasse', 'Draußen steht nur die GARTEN. Sie bekommt ein Fundament, der Kran setzt sie fertig darauf ab.'),
        ('wohnung', 'infrarot', 'In der Wohnung', 'Planer: INFRAROT im Badezimmer zwischen Dusche und Waschtisch', 'Die INFRAROT braucht 1,8 Quadratmeter und eine normale Steckdose.'),
        ('haus', 'eck', 'Im Haus', 'Planer: ECK in der freien Raumecke', 'Die ECK steht in der Raumecke und lässt den Weg vor der Tür frei. Den Anschluss mit 400 Volt legt Ihr Elektriker.'),
    ])

    stimmen = [
        'Hier steht später, wie der Aufbau lief und ob die Maße gepasst haben.',
        'Hier erzählt jemand, wie oft die Sauna nach einem Jahr noch läuft.',
        'Hier steht, wie viel Strom die Sauna im Monat braucht.',
    ]
    meinungen = ''.join(f'<li{"" if i == 0 else " aria-hidden=\"true\""}><p>{t}</p><span>Beispiel · noch keine echte Bewertung</span></li>' for i, t in enumerate(stimmen))

    return f'''
<section class="gang" id="gang" aria-label="Gang durch die Ausstellung">
  <div class="gang__buehne"><canvas class="gang__halle" aria-hidden="true"></canvas><div class="gang__bahn">
    <div class="station station--eingang" id="eingang">{halle('eingang', 'Helle Ausstellungshalle, rechts stehen sechs Saunen in einer Reihe, am Ende eine Glaswand', True)}
      <div class="station__text"><h1>Sechs Saunen.<br>Ein Gang.</h1>
        <p>Alle sechs stehen angeheizt in unserer Halle in Ratingen. Am Ende des Gangs sehen Sie durch eine Glaswand in die Werkstatt, in der wir sie bauen.</p>
        <div class="knoepfe"><a class="knopf" href="../termin/">Probesitzen</a><a class="knopf knopf--hell" href="../planer/">Bei mir zuhause ansehen</a></div></div></div>
    {stationen}    <div class="station station--schrift">{halle('schrift', 'Große Holzlettern im Gang vor der Glaswand: Gebaut werden sie nebenan.')}
      <h2 class="sr-only">Gebaut werden sie nebenan.</h2></div>
    <div class="station station--werkstatt" id="werkstatt">{halle('werkhalle', 'Werkhalle mit Werkbänken, Maschinen, Holzstapeln und einer halb fertigen Kabine')}
      <div class="schild schild--werk"><h2 class="strich">Hier bauen wir Ihre Sauna</h2><p>Zuschnitt, Rahmen, Dämmung und Bänke kommen aus dieser Halle. Sechs Wochen nach dem Aufmaß steht sie bei Ihnen.</p><a class="knopf knopf--gross" href="../manufaktur/">In die Manufaktur</a></div></div>
  </div>
  <nav class="weg" aria-label="Stationen im Gang"><div class="weg__linie"><i></i></div>{weg}<button type="button" class="weg__pfeil" data-schritt="-1" aria-label="Eine Station zurück"><svg viewBox="0 0 24 24"><path d="M14 6l-6 6 6 6"/></svg></button><p class="weg__jetzt"></p><button type="button" class="weg__pfeil" data-schritt="1" aria-label="Eine Station weiter"><svg viewBox="0 0 24 24"><path d="M10 6l6 6-6 6"/></svg></button></nav>
  </div>
</section>

<section class="entsteht"><div class="entsteht__raster breit">
  <div><h2 class="strich">So entsteht Ihre Sauna</h2><ol>{liste}</ol><a class="knopf" href="../manufaktur/">In die Manufaktur</a></div>
  <div class="entsteht__bild">{bild('H7', 'Zwei Monteure hängen eine Glastür in eine Sauna ein')}
    <svg class="stempel" viewBox="0 0 200 200" role="img" aria-label="Gebaut in Ratingen"><defs><path id="bogen" d="M100 100m-78 0a78 78 0 1 1 156 0a78 78 0 1 1-156 0"/></defs><circle cx="100" cy="100" r="96"/><circle cx="100" cy="100" r="60"/><g class="stempel__ring"><text><textPath href="#bogen" textLength="476">HOLMBERG SAUNAMANUFAKTUR · SECHS WOCHEN BAUZEIT · </textPath></text></g><text class="stempel__mitte" x="100" y="94">Gebaut in</text><text class="stempel__mitte" x="100" y="120">Ratingen</text></svg></div>
</div></section>

<section class="zuhause"><div class="breit">
  <div class="zuhause__kopf"><h2 class="strich">Und wo steht sie bei Ihnen?</h2><div><p>Der Planer stellt sie im richtigen Maßstab auf. Sie schieben, bis die Abstände passen, und sehen gleich, wo es eng wird.</p><a class="knopf" href="../planer/">Planer öffnen</a></div></div>
  <ul class="orte">{orte}</ul>
</div></section>

<section class="besuch"><div class="besuch__raster breit">
  <div><h2 class="strich">Besuchen Sie die Ausstellung</h2><p>Bringen Sie ein Handtuch mit und eine Stunde Zeit. Tippen Sie auf einen Tag, die Uhrzeit wählen Sie danach.</p><p class="klein">Mo bis Fr 10–18 Uhr, Sa 10–14 Uhr. Sonntags, an Feiertagen, Heiligabend und Silvester ist die Halle zu.</p></div>
  <div class="besuch__kalender">
    <div class="monat"><button id="zurueck" type="button" aria-label="Voriger Monat"><svg viewBox="0 0 24 24"><path d="M14 6l-6 6 6 6"/></svg></button><h3 id="monat" aria-live="polite"></h3><button id="vor" type="button" aria-label="Nächster Monat"><svg viewBox="0 0 24 24"><path d="M10 6l6 6-6 6"/></svg></button></div>
    <table class="tage"><thead><tr>{"".join(f'<th scope="col">{t}</th>' for t in ["Mo","Di","Mi","Do","Fr","Sa","So"])}</tr></thead><tbody id="tage"></tbody></table></div>
</div></section>

<section class="stimmen" id="bewertungen"><div class="breit">
  <h2 class="strich">Was Kunden sagen</h2>
  <ul id="stimmen">{meinungen}</ul>
  <div class="stimmen__fuss"><p class="klein">HOLMBERG ist ein erfundener Betrieb, darum gibt es keine echten Bewertungen. Im echten Betrieb stehen hier Note, Anzahl und Link zum Google-Profil.</p><button type="button" id="stimmen-halt" class="knopf knopf--hell" aria-pressed="false">Anhalten</button></div>
</div></section>'''
