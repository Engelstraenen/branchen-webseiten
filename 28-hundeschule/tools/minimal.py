"""Baut die ruhige Fassung nach minimal/index.html (und vorher die große Seite). Texte, Kurse und Orte kommen aus bau.py und leinenlos.js."""
import json, re
from bau import W, V, ORTE, kopf, leiste, fuss

js = (W/'assets/js/leinenlos.js').read_text()
block = re.search(r'const KURSE = \[(.*?)\n\];', js, re.S).group(1)
block = re.sub(r"(\w+): (?=['\d])", r'"\1": ', block).replace("'", '"').rstrip().rstrip(',')
KURSE = json.loads(f'[{block}]')

def foto(id, alt, klasse=''):
    if not (W/f'assets/img/{id}.webp').exists(): return ''
    m = f'<source media="(max-width:900px) and (orientation:portrait)" srcset="../assets/img/{id}-m.webp?v={V}">' if (W/f'assets/img/{id}-m.webp').exists() else ''
    return f'<figure class="{klasse}"><picture>{m}<img src="../assets/img/{id}.webp?v={V}" alt="{alt}" width="2560" height="1440" loading="lazy"></picture></figure>'

def alter(k):
    if k['id'] == 'sachkunde': return 'vor dem Einzug'
    if k['bis'] > 24: return f"ab {k['von']} Monaten"
    return f"{k['von']} bis {k['bis']} Monate"

def groesse(name):
    from PIL import Image
    b, h = Image.open(W/f'minimal/bild/{name}.webp').size
    return f'width="{b}" height="{h}"'

def modell(name, alt, breiten):
    return f'<img src="bild/{name}.webp?v={V}" srcset="bild/{name}-m.webp?v={V} 900w, bild/{name}.webp?v={V} 1600w" sizes="{breiten}" alt="{alt}" {groesse(name)} loading="lazy">'

echt = (W/'assets/img/LA1.webp').exists()
gross, klein = ('../assets/img/LA1.webp','../assets/img/LA1-m.webp') if echt else ('../assets/viertel/standbild.webp','../assets/viertel/standbild-m.webp')
alt = 'Brauner Mischling läuft auf die Kamera zu' if echt else 'Holzmodell eines Stadtviertels, ein cognacfarbener Wollfaden führt zur ersten Haustür'
HOCH = '(max-aspect-ratio:21/20)'

SCHRITTE = [
 ('welpen','LA2','Welpe schnuppert an einer offenen Hand','Kleine Schritte. Große Verbindung.','Bis zur 14. Woche speichert ein Welpe, was normal ist. In der Gruppe trifft er Gullydeckel, Regenschirme und fünf andere Welpen, dazwischen schläft er.'),
 ('cafe','LA3','Hund liegt ruhig unter einem Cafétisch','Entspannt. Überall.','Eine Stunde unter dem Tisch liegen ist Arbeit. Wir bauen sie in Fünf-Minuten-Schritten auf.'),
 ('bahnsteig','LA4','Hund sitzt am Bahnsteig, ein Zug fährt ein','Gemeinsam neue Wege.','Der Zug fährt ein, dein Hund bleibt sitzen. Dafür stehen wir erst dreißig Meter weg, dann zehn, dann am Blindenleitstreifen.'),
 ('fokus','LA6','Hund sieht zu seinem Menschen hoch, ein Fahrrad fährt vorbei','Fokus bleibt.','Das Rad ist weg, bevor du etwas sagen kannst. Darum lernt dein Hund, von selbst zu dir zu schauen.'),
]
schritte = ''.join(f'<li id="{i}">{foto(b,a)}<h3>{t}</h3><p>{x}</p></li>' for i,b,a,t,x in SCHRITTE)
kurse = ''.join(f'''<li><h3>{k["name"]}</h3><p>{k["text"]}</p><dl><div><dt>Alter</dt><dd>{alter(k)}</dd></div><div><dt>Start</dt><dd>{k["start"]}</dd></div><div><dt>Umfang</dt><dd>{k["umfang"]}</dd></div></dl><b class="preis">{k["preis"]} €</b><a class="knopf" href="#buchen" data-kurs="{k["id"]}" aria-label="{k["name"]} anfragen">Anfragen</a></li>''' for k in KURSE)
orte = ''.join(f'''<li id="{o[0]}"><details><summary><span class="zahl">{i}</span><span><h3>{o[2]}</h3><span class="kurz">{o[8]}</span></span></summary><div class="mehr">{foto(o[1],o[3])}<p>{o[4]}</p><dl>{''.join(f'<div><dt>{a}</dt><dd>{t}</dd></div>' for a,t in o[5])}</dl><a class="knopf" href="#buchen" data-kurs="{o[6]}">Platz anfragen</a></div></details></li>''' for i,o in enumerate(ORTE,1))
SAETZE = ['Nach vier Wochen haben wir zum ersten Mal zu zweit im Café gesessen. Zu dritt, genau genommen.','Wir haben an unserer eigenen Haustür geübt, mit Straßenbahn und Lieferdienst.','Sie haben uns erst mal in die Tierarztpraxis geschickt. Es war die Hüfte, nicht die Erziehung.']

seite = kopf('Leinenlos · Hundeschule in Hannover-Linden','Kurse, Preise und Termine der Hundeschule Leinenlos in Hannover-Linden.','../').replace('</head>', f'''<link rel="preload" as="image" href="{gross}?v={V}" media="not all and {HOCH}" fetchpriority="high"><link rel="preload" as="image" href="{klein}?v={V}" media="{HOCH}" fetchpriority="high">
<link rel="stylesheet" href="minimal.css?v={V}"></head>''') + '<body class="ruhig">' + leiste('','#orte').replace('Das Viertel','Orte') + f'''
<main id="inhalt">
<section class="auftakt" id="start"><picture><source media="{HOCH}" srcset="{klein}?v={V}"><img src="{gross}?v={V}" alt="{alt}" width="2560" height="1440" fetchpriority="high"></picture>
<div><h1>Leinenlos</h1><p class="unter">Hundetraining<br>auf Augenhöhe</p><p>Vierzig Zentimeter über dem Boden sieht Linden anders aus. Da fangen wir an.</p><a class="knopf" href="#kurse">Kurse und Preise</a></div></section>
<section class="schritte" id="alltag"><h2>Was dein Hund bei uns übt</h2><ol>{schritte}</ol></section>
<section class="preise" id="kurse"><header><h2>Kurse und Preise</h2><p>Alle Gruppen haben höchstens sechs Hunde.</p></header><ul>{kurse}</ul>
<p class="hinweis">Bei Beißvorfällen oder plötzlich verändertem Verhalten beginnen wir immer einzeln. Oft steckt Schmerz dahinter, dann schicken wir euch zuerst in die Tierarztpraxis.</p></section>
<section class="blick" id="sicht"><div>{foto('LA7a','Hundebegegnung im Park aus Menschensicht')}<h2>Was du siehst.</h2><p>Zwei nette Hunde auf dem Weg.</p></div><div>{foto('LA7b','Dieselbe Begegnung über den Kopf des Hundes gesehen')}<h2>Was dein Hund sieht.</h2><p>Frontal, eng, kein Ausweg. Im Einzeltraining lernst du, das früher zu merken.</p><a class="knopf" href="#buchen" data-kurs="einzel">Einzeltraining anfragen</a></div></section>
<section class="plan" id="orte"><div class="karte-links"><h2>Sechs Orte, an denen ihr sowieso vorbeikommt.</h2>{modell('karte','Holzmodell des Viertels von oben mit sechs nummerierten Orten','(max-width:900px) 100vw, 50vw')}</div><ol>{orte}</ol></section>
<section class="verstaerkung" id="team">{modell('haus','Holzhaus mit der Aufschrift: Verstärkung gesucht.','(max-width:900px) 100vw, 55vw')}<div><h2>Vertrauen entsteht auf Augenhöhe.</h2><p>Werde Teil unseres Trainer-Teams. Du bringst Geduld und eigene Trainingserfahrung mit, die Vorbereitung auf die Erlaubnis nach § 11 Tierschutzgesetz machen wir zusammen.</p><a class="knopf" href="#buchen" data-kurs="bewerbung">Kurz bewerben</a></div></section>
<section class="buchen" id="buchen"><header><h2>Sag uns, wo es hakt.</h2><p>Zwei, drei Sätze reichen. Wir schlagen dir einen Kurs vor oder sagen ehrlich, wenn etwas anderes besser passt.</p></header>
<form id="anfrage"><label class="breit">Worum geht es?<select name="thema"><option value="bewerbung">Bewerbung als Trainer:in</option></select></label>
<label>Dein Name<input name="name" autocomplete="name" required></label><label>E-Mail<input name="mail" type="email" autocomplete="email" required></label>
<label class="breit" data-hund>Hund: Name, Rasse, Alter<input name="hund"></label><label class="breit"><span data-text>Was klappt gerade nicht?</span><textarea name="text"></textarea></label>
<button class="knopf breit" type="submit">Anfrage senden</button><p class="meldung" role="status"></p></form></section>
<section class="stimmen" id="stimmen"><h2>So könnten Stimmen hier stehen.</h2><ul>{''.join(f'<li><p>{s}</p><small>Beispiel · noch keine echte Bewertung</small></li>' for s in SAETZE)}</ul></section></main>''' + fuss('','#orte').replace('Das Viertel','Orte').replace('./rechtliches/','../rechtliches/').replace('href="./minimal/">Ruhige Fassung','href="../">Große Fassung mit 3D')
(W/'minimal').mkdir(exist_ok=True)
(W/'minimal/index.html').write_text(seite)
