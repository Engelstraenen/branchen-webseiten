"""Manufaktur: Aus einer Planke wird vor den Augen der Besucher eine Sauna. Wird von bau.py aufgerufen.
Reihenfolge und Dauer der Abschnitte stehen in site/assets/js/werkregie.js (AKTE), die Namen müssen zusammenpassen."""

from pathlib import Path
import re
HIER = Path(__file__).parent; S = HIER.parent / 'site'
V = re.search(r"^V = '(\d+)'", (HIER / 'bau.py').read_text(), re.M)[1]
QUER, HOCH = 'max(100vw, 177.8vh)', 'max(100vw, 46.3vh)'
satz = lambda n, art: ', '.join(f'../assets/werk/{n}-{art}-{b}.webp?v={V} {b}w' for b in ((1600, 2560) if art == 'quer' else (780, 1290)))

def werkbild(name, alt, erstes=False):
    """Standbild aus derselben Szene (quelle-manufaktur/werk/standbilder.py). Steht vor dem Laden, ohne WebGL und bei reduzierter Bewegung."""
    if not (S / f'assets/werk/{name}-quer-1600.webp').exists(): return ''
    laden = 'fetchpriority="high"' if erstes else 'loading="lazy" decoding="async"'
    return f'''<picture class="akt__bild"><source media="(orientation: portrait)" srcset="{satz(name, 'hoch')}" sizes="{HOCH}"><img src="../assets/werk/{name}-quer-1600.webp?v={V}" srcset="{satz(name, 'quer')}" sizes="{QUER}" width="2560" height="1440" alt="{alt}" {laden}></picture>'''

def vorab():
    bilder = ''.join(f'<link rel="preload" as="image" media="(orientation: {o})" imagesrcset="{satz("einstieg", a)}" imagesizes="{s}" fetchpriority="high">\n  ' for o, a, s in (('landscape', 'quer', QUER), ('portrait', 'hoch', HOCH)))
    # Vor dem ersten Zeichnen entscheiden, ob die Seite als Scroll-Bühne oder als ruhige Bildfolge aufgebaut wird
    return bilder + "<script>if(window.WebGL2RenderingContext&&window.DecompressionStream&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&!(navigator.connection&&navigator.connection.saveData))document.documentElement.classList.add('buehne-an')</script>\n  "

SCHICHTEN = [
    ('Fichte außen', '19 mm', 'Nordische Fichte, langsam gewachsen und darum eng gemasert. Nut und Feder greifen ineinander, so kann das Holz arbeiten, ohne dass Fugen aufgehen.'),
    ('Ständerwerk mit Holz&shy;weich&shy;faser', '60 mm', 'Die Pfosten tragen Decke und Glas. Dazwischen klemmen Matten aus Holzfasern, sie halten die Wärme in der Kabine.'),
    ('Dampfsperre', 'Alufolie', 'Liegt auf der warmen Seite vor der Dämmung, jede Naht ist verklebt. Ohne sie zieht feuchte Luft in die Wand und die Dämmung wird nass.'),
    ('Luftspalt', '15 mm', 'Dünne Latten halten die Innenbretter auf Abstand zur Folie. Nach dem letzten Aufguss trocknet das Holz so auch von hinten.'),
    ('Fichte innen', '15 mm', 'Fast astfrei, denn Äste und Harz werden heiß. Geschliffen, aber nicht lackiert, weil Lack bei 90 Grad ausdünstet.'),
]
WOCHEN = [
    ('Aufmaß und Zeichnung', 'Grundriss der KUBUS als rote Linien auf dem Hallenboden, darüber die Kanten der Kabine', 'Wir messen bei Ihnen. Danach bekommen Sie eine Zeichnung mit jedem Maß, auch von der Tür, durch die alles hindurch muss.', 'Gesägt wird erst, wenn Sie unterschrieben haben.'),
    ('Zuschnitt', 'Bretter, Pfosten, Latten und Bankhölzer liegen sortiert auf dem Hallenboden', 'Das Holz lag schon zwei Wochen in der Halle, damit es sich ans Klima gewöhnt. Dann sägt und fräst die CNC-Maschine Pfosten, Bretter und Bänke.', 'Bretter mit Harzgallen sortieren wir von Hand aus.'),
    ('Rahmen und Dämmung', 'Drei Wandelemente liegen auf Böcken, im rechten steckt die Dämmung noch sichtbar zwischen den Ständern', 'Die Wände entstehen liegend: Rahmen verschrauben, Dämmung einklemmen, Folie kleben. Danach werden sie aufgerichtet.', 'Die Kabel liegen in Leerrohren und lassen sich später tauschen.'),
    ('Bänke und Innenausbau', 'Offene Kabine mit Bänken aus Espe auf zwei Höhen', 'Die Bänke sind aus Espe, weil Fichte Harz und Äste hat. Verschraubt wird von unten, denn eine heiße Schraube spürt man sofort.', 'Jede Latte wird von Hand geschliffen, die Kanten sind rund.'),
    ('Glas und Probeheizen', 'Fertige Kabine mit Glasfront und heißem Ofen in der Werkhalle', 'Wir stellen die Sauna in der Halle komplett auf, setzen das Glas ein und heizen sie einmal auf 90 Grad.', 'Zwei Stunden später prüfen wir, ob die Tür noch schließt. Sie dürfen gern dabei sein.'),
    ('Lieferung', 'Die Kabine liegt zerlegt und verzurrt auf vier Paletten, die Glasfront lehnt an einem Transportgestell', 'Innensaunen kommen zerlegt durchs Treppenhaus, wir bauen sie bei Ihnen auf. Die GARTEN hebt der Kran am Stück aufs Fundament.', 'Den Ofen schließt Ihr Elektriker an, bei 400 Volt ist das Vorschrift.'),
]
ZUKAUF = [
    ('ofen', 'Öfen und Steuerung', 'Kaufen wir fertig geprüft ein. An einem Gerät, das mit 9 Kilowatt neben Ihnen heizt, basteln wir nicht.'),
    ('glas', 'Glas', '8 Millimeter Einscheiben-Sicherheitsglas vom Glaser, auf unser Maß geschnitten und gebohrt. Nach dem Härten lässt es sich nicht mehr ändern, darum messen wir zweimal.'),
    ('fundament', 'Fundament', 'Braucht nur die GARTEN. Ihr Gartenbauer legt es nach unserem Plan, Streifen oder Platte, und wir messen vorher nach.'),
]
BRETTER = [('196', 'Wandbrett'), ('196', 'Wandbrett'), ('62', 'Türblende'), ('44', 'Leiste'), ('10', 'Rest')]

GRADE = '<p class="grade" aria-hidden="true"><b>90</b> Grad<i></i></p>'

def akt(name, inhalt, bild='', klasse=''):
    return f'\n  <article class="akt{" akt--" + klasse if klasse else ""}" id="{name}" data-akt="{name}">{bild}<div class="akt__text">{inhalt}</div></article>'

def inhalt(M):
    h = akt('einstieg', '''<h1>Eine Planke.<br>Eine Geschichte.</h1><p>Unsere Fichte wächst in Finnland. Die Winter sind lang, die Jahresringe eng, das Holz wird fest. In Ratingen machen wir daraus eine Sauna.</p>''',
            werkbild('einstieg', 'Eine lange Fichtenplanke liegt auf der Rollenbahn der Kappsäge, dahinter die helle Werkhalle', True), 'einstieg')
    h += akt('zuschnitt', '<h2 class="strich">Was aus 5,10 Metern wird</h2><p>Zwei Wandbretter, eine Türblende, eine Leiste. Wir legen die Schnitte so, dass am Ende eine Handbreit übrig bleibt. Damit heizen wir die Werkstatt.</p>'
             + '<ul class="nur-ruhig teile">' + ''.join(f'<li><b>{n}</b> {cm} cm</li>' for cm, n in BRETTER) + '</ul>', werkbild('zuschnitt', 'Die Säge hat die Planke in fünf Stücke geteilt'))
    h += akt('wand', '<h2 class="strich">Elf Zentimeter Wand</h2><p>Die beiden Bretter von eben sitzen unten in der Wand. Dahinter liegen vier weitere Schichten, jede mit einer eigenen Aufgabe.</p>', werkbild('wand', 'Fünf Schichten einer Saunawand mit Abstand hintereinander, von der Außenschalung bis zur Innenschalung'))
    for i, (n, mm, t) in enumerate(SCHICHTEN):
        h += akt(f'schicht-{i + 1}', f'<p class="akt__mass">{mm}</p><h3>{n}</h3><p>{t}</p>', klasse='schicht')
    h += akt('alle', f'<h3>Und wieder zu</h3><p>So steckt das Wandstück vorn links in der KUBUS. Außen sind es 20 Grad, innen 90.</p><p><a class="akt__link" href="../ausstellung/#kubus">KUBUS ansehen</a></p>', klasse='schicht')
    for i, (n, alt, t, k) in enumerate(WOCHEN):
        kopf = '<h2 class="nur-ruhig strich">Sechs Wochen vom Aufmaß bis zum ersten Aufguss</h2>' if i == 0 else ''
        h += akt(f'woche-{i + 1}', f'{kopf}{GRADE if i == 4 else ""}<p class="akt__woche">Woche {i + 1}</p><h3>{n}</h3><p>{t}</p><p class="klein">{k}</p>', werkbild(f'woche-{i + 1}', alt), 'woche')
    h += akt('zukauf', '<h2 class="strich">Was wir nicht selbst bauen</h2><p>Ofen, Glas und Fundament kommen von anderen Betrieben.</p>', werkbild('zukauf', 'Neben der Kabine stehen Ofen, Glasscheiben und das Fundament für die GARTEN'))
    for k, n, t in ZUKAUF: h += akt(f'zukauf-{k}', f'<h3>{n}</h3><p>{t}</p>', klasse='schicht')
    h += akt('schluss', '<h2 class="strich">Schauen Sie sich die Werkstatt an</h2><p>Sie liegt direkt hinter der Ausstellung, dazwischen ist nur eine Glaswand.</p><div class="knoepfe"><a class="knopf" href="../termin/?modell=werkstatt">Termin in Ratingen</a><a class="knopf knopf--hell" href="../ausstellung/">Alle sechs Saunen</a></div>',
             werkbild('schluss', 'Die geheizte KUBUS steht mit warmem Licht in der Werkhalle'), 'schluss')
    wochen = ''.join(f'<button type="button" data-zu="woche-{i}" aria-label="Woche {i}: {w[0]}"><span>Woche </span>{i}</button>' for i, w in enumerate(WOCHEN, 1))
    schnitt = ''.join(f'<p class="zettel zettel--mass" data-stueck="{i}"><b>{cm}<i> cm</i></b><span>{n}</span></p>' for i, (cm, n) in enumerate(BRETTER))
    lagen = ''.join(f'<p class="zettel zettel--lage" data-lage="{i}">{n}</p>' for i, (n, _, _) in enumerate(SCHICHTEN))
    masse = ''.join(f'<p class="zettel zettel--plan" data-mass="{i}">{t} cm</p>' for i, t in enumerate((200, 200, 210)))
    kauf = ''.join(f'<p class="zettel zettel--lage" data-kauf="{k}">{n}</p>' for k, n in (('ofen', 'Ofen'), ('glas', 'Glas'), ('fundament', 'Fundament (nur GARTEN)')))
    return f'''
<a class="sprung" href="#schluss">3D-Ablauf überspringen</a>
<section class="werk" id="werk" aria-label="Von der Planke zur fertigen Sauna">
  <span class="werk__marke" id="wandaufbau"></span>
  <div class="werk__buehne"><canvas class="werk__halle" aria-hidden="true"></canvas>
  <div class="werk__zettel" aria-hidden="true"><svg></svg>{schnitt}{lagen}{masse}{kauf}</div>{h}
  <nav class="takt" aria-label="Sechs Wochen">{wochen}<i></i></nav>
  </div>
</section>
'''
