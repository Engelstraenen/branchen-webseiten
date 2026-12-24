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

mini = lambda k, alt='': f'<img src="../assets/halle/mini-{k}.webp?v={V}" width="720" height="540" alt="{alt}" loading="lazy">'

# Startbild vorab laden, damit es ohne Skript und vor allem anderen steht
VORAB = ''.join(f'<link rel="preload" as="image" media="(orientation: {o})" imagesrcset="{satz("eingang", a)}" imagesizes="{s}" fetchpriority="high">\n  ' for o, a, s in (('landscape', 'quer', QUER), ('portrait', 'hoch', HOCH)))

def inhalt(M, bild, abpreis, de):
    masse = lambda m: f'{m["b"]} × {m["t"]} × {m["h"]} cm'

    def karte(k, knopf):
        m = M[k]
        return f'''<div class="schild"><h2 class="strich">{m["name"]}</h2>
      <p>{masse(m)}<br>{m["klima"][0].upper() + m["klima"][1:]}<br>Ofen {m["anschluss"]}</p>
      <p class="schild__preis">{abpreis(k)}<small>inkl. MwSt. und Lieferung</small></p>{knopf}</div>'''

    halte = ['Eingang', 'KUBUS', 'PANORAMA', 'Manufaktur']   # Leiste unten; wo sie im Weg liegen, steht in start.js
    weg = ''.join(f'<button type="button" data-halt="{i}">{n}</button>' for i, n in enumerate(halte))

    schritte = [
        ('Beratung und Aufmaß', 'Wir kommen zu Ihnen und messen auch die Tür, durch die alles hindurch muss.'),
        ('Zeichnung', 'Mit jedem Maß. Gesägt wird erst, wenn Sie unterschrieben haben.'),
        ('Fertigung', 'Zuschnitt, Rahmen, Dämmung und Bänke, alles in der Halle hinter der Glaswand.'),
        ('Probeheizen', 'Einmal auf 90 Grad, danach muss die Tür noch sauber schließen.'),
        ('Lieferung und Einweisung', 'Wir bauen auf und zeigen Ihnen den ersten Aufguss. Den Strom schließt Ihr Elektriker an.'),
    ]
    liste = ''.join(f'<li><b>{t}</b><span>{x}</span></li>' for t, x in schritte)

    karten = ''.join(f'''<li><a href="../planer/?modell={k}">{mini(k, m["name"] + " in der Ausstellung")}<b>{m["name"]}</b><span>{masse(m)}</span><i>{abpreis(k)}</i></a></li>''' for k, m in M.items())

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
    <div class="station station--kubus" id="kubus">{halle('kubus', 'KUBUS von vorn mit offener Glastür, Bänke auf zwei Höhen und Steinofen')}
      {karte('kubus', '<a class="schild__link" href="../planer/?modell=kubus">In meinem Zuhause ansehen</a>')}</div>
    <div class="station station--panorama" id="panorama">{halle('panorama', 'PANORAMA über Eck mit Glas auf zwei Seiten, dahinter weitere Saunen')}
      {karte('panorama', '<a class="schild__link" href="../planer/?modell=panorama">In meinem Zuhause ansehen</a>')}</div>
    <div class="station station--schrift">{halle('schrift', 'Große Holzlettern im Gang vor der Glaswand: Und jetzt kurz in die Manufaktur.')}
      <h2 class="sr-only">Und jetzt kurz in die Manufaktur.</h2></div>
    <div class="station station--werkstatt" id="werkstatt">{halle('werkhalle', 'Werkhalle mit Werkbänken, Maschinen, Holzstapeln und einer halb fertigen Kabine')}
      <div class="schild schild--werk"><h2 class="strich">Hier bauen wir Ihre Sauna</h2><p>Zuschnitt, Rahmen, Dämmung und Bänke kommen aus dieser Halle. Sechs Wochen nach dem Aufmaß steht sie bei Ihnen.</p><a class="knopf knopf--gross" href="../manufaktur/">In die Manufaktur</a></div></div>
  </div>
  <nav class="weg" aria-label="Stationen im Gang"><div class="weg__linie"><i></i></div>{weg}<p class="weg__jetzt" aria-hidden="true"></p></nav>
  </div>
</section>

<section class="entsteht"><div class="entsteht__raster breit">
  <div><h2 class="strich">So entsteht Ihre Sauna</h2><ol>{liste}</ol><a class="knopf" href="../manufaktur/">In die Manufaktur</a></div>
  <div class="entsteht__bild">{bild('H7', 'Zwei Monteure hängen eine Glastür in eine Sauna ein')}
    <svg class="stempel" viewBox="0 0 200 200" role="img" aria-label="Gebaut in Ratingen"><defs><path id="bogen" d="M100 100m-78 0a78 78 0 1 1 156 0a78 78 0 1 1-156 0"/></defs><circle cx="100" cy="100" r="96"/><circle cx="100" cy="100" r="60"/><g class="stempel__ring"><text><textPath href="#bogen" textLength="476">HOLMBERG SAUNAMANUFAKTUR · SECHS WOCHEN BAUZEIT · </textPath></text></g><text class="stempel__mitte" x="100" y="94">Gebaut in</text><text class="stempel__mitte" x="100" y="120">Ratingen</text></svg></div>
</div></section>

<section class="zuhause"><div class="zuhause__raster breit">
  <div><h2 class="strich">Ihre Sauna für zuhause</h2><p>Blättern Sie durch die sechs Modelle und tippen Sie eins an. Es steht dann in 3D in einem Garten, einer Wohnung oder einem Haus, und Sie schieben es dorthin, wo bei Ihnen Platz ist.</p><a class="knopf" href="../planer/">Planer öffnen</a></div>
  <div class="geraet"><p class="marke">HOLMBERG<span>Saunamanufaktur</span></p><ul class="karten" id="karten" tabindex="0" aria-label="Sechs Modelle zum Blättern">{karten}</ul>
    <div class="geraet__fuss"><button type="button" id="karte-vor" aria-label="Voriges Modell"><svg viewBox="0 0 48 24"><path d="M46 12H3m8-8-8 8 8 8"/></svg></button><span id="karte-nr" role="status">1 / 6</span><button type="button" id="karte-weiter" aria-label="Nächstes Modell"><svg viewBox="0 0 48 24"><path d="M2 12h43m-8-8 8 8-8 8"/></svg></button></div></div>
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
