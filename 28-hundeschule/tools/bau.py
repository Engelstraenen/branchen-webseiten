"""Baut index.html und das-viertel/index.html. Bilder erscheinen erst, wenn assets/img/<ID>.webp existiert (Handy: <ID>-m.webp)."""
from pathlib import Path
W = Path(__file__).resolve().parent.parent
V = '5'

def bild(id, alt, tief='', eilig=False):
    if not (W/f'assets/img/{id}.webp').exists(): return '<div class="bild"></div>'
    m = f'<source media="(max-width:900px) and (orientation:portrait)" srcset="{tief}assets/img/{id}-m.webp?v={V}">' if (W/f'assets/img/{id}-m.webp').exists() else ''
    lade = 'fetchpriority="high"' if eilig else 'loading="lazy"'
    return f'<div class="bild"><picture>{m}<img src="{tief}assets/img/{id}.webp?v={V}" alt="{alt}" width="2560" height="1440" {lade}></picture></div>'

def kopf(titel, text, tief=''):
    return f'''<!doctype html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{titel}</title><meta name="description" content="{text}"><meta name="theme-color" content="#dcdfdd">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Cpath d='M0 20h32' stroke='%239a5a2b' stroke-width='3'/%3E%3Ccircle cx='16' cy='20' r='7' fill='%239a5a2b'/%3E%3C/svg%3E">
<link rel="preload" href="{tief}assets/fonts/hanken-latin-800.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{tief}assets/css/leinenlos.css?v={V}"><script src="{tief}assets/js/leinenlos.js?v={V}" defer></script></head>'''

def leiste(h='', viertel='das-viertel/'):
    return f'''<a class="sprung" href="#inhalt">Zum Inhalt</a>
<header class="kopf"><a class="marke" href="{h or '#start'}">Leinenlos</a>
<nav aria-label="Hauptmenü"><a href="{h}#kurse">Kurse</a><a href="{viertel}">Das Viertel</a><a href="{h}#sicht">Einzeltraining</a><a href="{h}#team">Team</a><a href="{h}#stimmen">Stimmen</a></nav>
<a class="knopf" href="{h}#buchen">Kurs anfragen</a><button class="menue-auf" type="button" aria-expanded="false">Menü</button></header>'''

def fuss(h='', viertel='das-viertel/'):
    return f'''<footer class="fuss"><a class="marke" href="{h or '#start'}">Leinenlos</a>
<div class="wo"><h2>Hundeschule in Hannover-Linden</h2><p>Leinenlos ist ein erfundener Betrieb für eine Demo-Webseite.</p></div>
<div><h2>Seiten</h2><a href="{h}#kurse">Kurse</a><a href="{viertel}">Das Viertel</a><a href="{h}#buchen">Anfrage</a></div>
<div><h2>Bewertungen</h2><p>Google und ProvenExpert: noch keine, weil es den Betrieb nicht gibt.</p><a href="{h}#stimmen">Beispielstimmen lesen</a></div>
<div><h2>Kanäle</h2><p>Instagram, TikTok, YouTube und Facebook: @leinenlos.linden<br>In der Demo nicht verlinkt.</p></div>
<div class="recht"><a href="{h or './'}rechtliches/">Impressum und Datenschutz</a><a href="{h or './'}minimal/">Ruhige Fassung</a></div></footer></body></html>'''

def szene(id, bilder, seite, titel, text, extra='', dunkel=''):
    return f'<section class="szene" id="{id}">{bilder}<div class="wort {seite} {dunkel}"><h2>{titel}</h2><p>{text}</p>{extra}</div></section>'

PUNKTE = [('start','Start'),('welpen','Welpen'),('cafe','Café'),('bahnsteig','Bahnsteig'),('kurse','Kurse'),('fokus','Fokus'),('sicht','Sichtwechsel'),('team','Team')]
ORTE = [
 ('haustuer','LV2','Haustür','Frau und Hund treten aus einem Altbau','Der Spaziergang entscheidet sich in den ersten zehn Sekunden. Wer schon durch die Tür zieht, zieht bis zum Park.',
  [('Woche 1','Leine anlegen, ohne dass der Hund hochdreht'),('Woche 2','Tür auf, Tür zu: warten, bis du losgehst'),('Woche 3','Erste 50 Meter mit lockerer Leine')],'alltag','welpen','Raus, ohne dass er zieht.'),
 ('treppenhaus','LV3','Treppenhaus','Hund wartet im Treppenhaus, ein Nachbar grüßt','Eng, hallig, und plötzlich steht der Nachbar da. Dein Hund lernt, auf dem Absatz zu warten, statt den Weg freizubellen.',
  [('Woche 1','Absatz als festen Warteplatz aufbauen'),('Woche 2','Schritte und Stimmen von oben'),('Woche 3','Begegnung mit einer fremden Person')],'junghund','cafe','Warten, wenn jemand entgegenkommt.'),
 ('spielplatz','LV4','Spielplatz','Hund sitzt am Zaun eines Spielplatzes','Rennen, Quietschen, fliegende Bälle. Wir bleiben draußen am Zaun und üben Zuschauen, ohne mitzumachen.',
  [('20 Meter','Hinsehen und wieder wegsehen'),('10 Meter','Sitzen bleiben, wenn ein Ball rollt'),('Am Zaun','Fünf Minuten ruhig neben dir')],'junghund','fokus','Zuschauen, ohne mitzurennen.'),
 ('markt','LV6','Markt','Hund geht an lockerer Leine über den Wochenmarkt','Käse auf Nasenhöhe, Beine von allen Seiten. Der Markt kommt spät im Kurs, weil er alles auf einmal verlangt.',
  [('Rand','Zehn Minuten Abstand, nur beobachten'),('Gasse','Einmal durch, ohne stehen zu bleiben'),('Stand','Du zahlst, dein Hund wartet')],'alltag','bahnsteig','Käse auf Nasenhöhe und trotzdem bei dir.'),
 ('wiese','LV7','Wiese','Hund rennt über die Wiese auf die Trainerin zu','Ein Rückruf ist nur so gut wie die Ablenkung, bei der er geübt wurde. Darum hängt anfangs die Zehn-Meter-Leine dran.',
  [('Stufe 1','Kommen auf Pfiff, leere Wiese'),('Stufe 2','Kommen, wenn ein anderer Hund da ist'),('Stufe 3','Abbrechen mitten im Rennen')],'rueckruf','start','Umdrehen, auch wenn der Hase läuft.'),
 ('schulraum','LV8','Schulraum','Theorieabend mit sechs Erwachsenen und zwei Hunden','In Niedersachsen brauchst du als Ersthalter den Sachkundenachweis: die Theorie, bevor der Hund einzieht, die Praxis im ersten Jahr.',
  [('Abend 1','Verhalten lesen, Körpersprache'),('Abend 2','Recht, Haltung, Gesundheit'),('Praxis','Prüfung draußen, mit deinem Hund')],'sachkunde','kurse','Theorie vor dem Einzug, Praxis im ersten Jahr.'),
]

start = f'''<section class="szene da" id="start">{bild('LA1','Brauner Mischling läuft auf die Kamera zu',eilig=True)}<div class="wort links start dunkel"><h1>Leinenlos</h1><p class="unter">Hundetraining<br>auf Augenhöhe</p><p>Vierzig Zentimeter über dem Boden sieht Linden anders aus. Da fangen wir an.</p><a class="knopf" href="#kurse">Passenden Kurs finden</a></div></section>'''
seite = kopf('Leinenlos · Hundetraining auf Augenhöhe','Hundeschule in Hannover-Linden: Welpen, Junghunde, Alltag, Einzeltraining und Sachkunde.') + '<body>' + leiste() + f'''
<nav class="augenlinie" aria-label="Kapitel"><ol>{''.join(f'<li><a href="#{i}" aria-label="{n}"><span>{n}</span></a></li>' for i,n in PUNKTE)}</ol></nav>
<main id="inhalt">
<div class="strecke" style="--n:4"><div class="buehne">{start}
{szene('welpen',bild('LA2','Welpe schnuppert an einer offenen Hand'),'links','Kleine Schritte. Große Verbindung.','Bis zur 14. Woche speichert ein Welpe, was normal ist. In der Gruppe trifft er Gullydeckel, Regenschirme und fünf andere Welpen, dazwischen schläft er.')}
{szene('cafe',bild('LA3','Hund liegt ruhig unter einem Cafétisch'),'rechts','Entspannt. Überall.','Eine Stunde unter dem Tisch liegen ist Arbeit. Wir bauen sie in Fünf-Minuten-Schritten auf.')}
{szene('bahnsteig',bild('LA4','Hund sitzt am Bahnsteig, ein Zug fährt ein'),'links','Gemeinsam neue Wege.','Der Zug fährt ein, dein Hund bleibt sitzen. Dafür stehen wir erst dreißig Meter weg, dann zehn, dann am Blindenleitstreifen.')}
</div></div>
<section class="kurse" id="kurse"><h2>Welcher Kurs passt zu euch?</h2>
<div class="regler"><label for="alter">Alter deines Hundes <output for="alter"></output></label><input id="alter" type="range" min="2" max="24" value="6"><div class="skala" aria-hidden="true">{''.join(f'<span style="--w:{w}">{w}{"+" if w==24 else ""}</span>' for w in (2,6,12,18,24))}</div></div>
<ul class="karten" aria-live="polite"></ul>
<p class="hinweis">Bei Beißvorfällen oder plötzlich verändertem Verhalten beginnen wir immer einzeln. Oft steckt Schmerz dahinter, dann schicken wir euch zuerst in die Tierarztpraxis.</p></section>
<div class="strecke" style="--n:3"><div class="buehne">
{szene('fokus',bild('LA6','Hund sieht zu seinem Menschen hoch, ein Fahrrad fährt vorbei'),'rechts','Fokus bleibt.','Das Rad ist weg, bevor du etwas sagen kannst. Darum lernt dein Hund, von selbst zu dir zu schauen.')}
<section class="szene sicht" id="sicht"><div>{bild('LA7a','Hundebegegnung im Park aus Menschensicht')}<div class="wort links dunkel"><h2>Was du siehst.</h2><p>Zwei nette Hunde auf dem Weg.</p></div></div><div>{bild('LA7b','Dieselbe Begegnung über den Kopf des Hundes gesehen')}<div class="wort links"><h2>Was dein Hund sieht.</h2><p>Frontal, eng, kein Ausweg. Im Einzeltraining lernst du, das früher zu merken.</p><a class="knopf" href="#buchen" data-kurs="einzel">Einzeltraining anfragen</a></div></div></section>
{szene('team',bild('LA8','Trainerin liegt im Gras, Nase an Nase mit einem Schäferhund'),'rechts','Vertrauen entsteht auf Augenhöhe.','Werde Teil unseres Trainer-Teams. Du bringst Geduld und eigene Trainingserfahrung mit, die Vorbereitung auf die Erlaubnis nach § 11 Tierschutzgesetz machen wir zusammen.','<a class="knopf" href="#buchen" data-kurs="bewerbung">Kurz bewerben</a>','dunkel')}
</div></div>
<section class="alltag" id="alltag"><svg class="faden" aria-hidden="true"><path/><path/><path/></svg><header><h2>Sechs Orte, an denen ihr sowieso vorbeikommt.</h2><p>Wir treffen uns gleich dort. Einen Hundeplatz haben wir nicht.</p><a class="knopf" href="das-viertel/">Durch das Viertel gehen</a></header>
<div class="orte"><ol>{''.join(f'<li><a href="das-viertel/#{o[0]}"><h3>{o[2]}</h3><p>{o[8]}</p></a></li>' for o in ORTE)}</ol></div></section>
<section class="buchen" id="buchen"><header><h2>Sag uns, wo es hakt.</h2><p>Zwei, drei Sätze reichen. Wir schlagen dir einen Kurs vor oder sagen ehrlich, wenn etwas anderes besser passt.</p></header>
<form id="anfrage"><label class="breit">Worum geht es?<select name="thema"><option value="bewerbung">Bewerbung als Trainer:in</option></select></label>
<label>Dein Name<input name="name" autocomplete="name" required></label><label>E-Mail<input name="mail" type="email" autocomplete="email" required></label>
<label class="breit" data-hund>Hund: Name, Rasse, Alter<input name="hund"></label><label class="breit"><span data-text>Was klappt gerade nicht?</span><textarea name="text"></textarea></label>
<button class="knopf breit" type="submit">Anfrage senden</button><p class="meldung" role="status"></p></form></section>
<section class="stimmen" id="stimmen"><h2>So könnten Stimmen hier stehen.</h2><ul>
<li><p>Nach vier Wochen haben wir zum ersten Mal zu zweit im Café gesessen. Zu dritt, genau genommen.</p><small>Beispiel · noch keine echte Bewertung</small></li>
<li><p>Wir haben an unserer eigenen Haustür geübt, mit Straßenbahn und Lieferdienst.</p><small>Beispiel · noch keine echte Bewertung</small></li>
<li><p>Sie haben uns erst mal in die Tierarztpraxis geschickt. Es war die Hüfte, nicht die Erziehung.</p><small>Beispiel · noch keine echte Bewertung</small></li></ul></section></main>''' + fuss()
(W/'index.html').write_text(seite)

def foto(id, alt):
    """Foto eines Halts: geht aus dem Modell heraus auf. Ohne Datei kein Element."""
    if not (W/f'assets/img/{id}.webp').exists(): return ''
    m = f'<source media="(max-width:900px) and (orientation:portrait)" srcset="../assets/img/{id}-m.webp?v={V}">' if (W/f'assets/img/{id}-m.webp').exists() else ''
    return f'<figure class="foto-auf"><picture>{m}<img src="../assets/img/{id}.webp?v={V}" alt="{alt}" width="2560" height="1440" loading="lazy"></picture></figure>'

def ort(i, o):
    id,b,name,alt,text,plan,kurs,zurueck,_ = o
    li = ''.join(f'<li><b>{a}</b><span>{t}</span></li>' for a,t in plan)
    f = foto(b, alt)
    return f'''<section class="halt ort{' mit-foto' if f else ''}" id="{id}"><div class="haft">{f}<div class="blatt"><div class="innen"><p class="nr">{i} von 6</p><h2>{name}</h2><p>{text}</p><ol>{li}</ol><div class="tun"><a class="knopf" href="../?kurs={kurs}#buchen">Platz anfragen</a><a class="zurueck" href="../#{zurueck}">Zurück zur Stelle</a></div></div></div></div></section>'''
nadeln = ''.join(f'<li><button type="button" data-ort="{o[0]}" data-kurs="{o[6]}" data-name="{o[2]}" aria-label="Halt {i}: {o[2]}" aria-pressed="false"></button></li>' for i,o in enumerate(ORTE,1))
unter = kopf('Das Viertel · Leinenlos','Sechs Trainingsorte in einem Viertel: Haustür, Treppenhaus, Spielplatz, Markt, Wiese und Schulraum.','../').replace('</head>', f'''<link rel="preload" as="image" href="../assets/viertel/standbild.webp?v={V}" media="(min-aspect-ratio:21/20)" fetchpriority="high"><link rel="preload" as="image" href="../assets/viertel/standbild-m.webp?v={V}" media="(max-aspect-ratio:21/20)" fetchpriority="high">
<link rel="stylesheet" href="../assets/css/viertel.css?v={V}"><script type="module" src="../assets/js/viertel.js?v={V}"></script></head>''') + '<body class="viertel">' + leiste('../','./') + f'''
<main id="inhalt"><div class="fahrt">
<div class="tischlauf"><div class="tisch" data-basis="../assets/viertel/" data-v="{V}"><picture><source media="(max-aspect-ratio:21/20)" srcset="../assets/viertel/standbild-m.webp?v={V}"><img src="../assets/viertel/standbild.webp?v={V}" alt="Holzmodell eines Stadtviertels mit Kirchturm, ein cognacfarbener Wollfaden läuft durch die Straßen" width="2560" height="1440" fetchpriority="high"></picture><canvas aria-hidden="true"></canvas></div></div>
<section class="halt anfang" id="start"><div class="haft"><div class="blatt"><div class="innen"><h1>Das Viertel</h1><p>Folge dem Faden. Jeder Halt ist eine Situation, die ihr sowieso jeden Tag habt, vom Schloss der Haustür bis zum Theorieabend.</p></div></div></div></section>
{''.join(ort(i,o) for i,o in enumerate(ORTE,1))}
<section class="halt uebersicht" id="karte"><div class="haft"><div class="blatt"><h2 class="innen">Ein Viertel. <br>Sechs Trainingsorte. <br>Ein starkes Team.</h2><ol class="nadeln">{nadeln}</ol><div class="kurskarte" aria-live="polite"></div></div></div></section>
<section class="halt schluss" id="verstaerkung"><div class="haft"><div class="blatt"><div class="innen"><h2>Ein Haus fehlt noch.</h2><p>Wir suchen Verstärkung für den siebten Trainingsort. Welcher das wird, entscheidest du mit.</p><a class="knopf" href="../?kurs=bewerbung#buchen">Kurz bewerben</a></div></div></div></section>
</div></main>''' + fuss('../','./')
(W/'das-viertel/index.html').write_text(unter)

recht = kopf('Impressum und Datenschutz · Leinenlos','Rechtliche Hinweise zur Demo-Webseite Leinenlos.','../') + '<body>' + leiste('../','../das-viertel/') + '''
<main id="inhalt" class="recht-text"><h1>Impressum und Datenschutz</h1>
<h2>Impressum</h2><p>Die Hundeschule Leinenlos gibt es nicht. Diese Webseite zeigt, wie eine Hundeschule im Netz aussehen kann. Kurse, Preise, Termine und Stimmen sind Beispiele. Ein echter Betrieb trägt hier Name, Anschrift, Kontakt und die Behörde ein, die ihm die Erlaubnis nach § 11 Tierschutzgesetz erteilt hat.</p>
<h2>Datenschutz</h2><p>Die Seite setzt keine Cookies und bindet keine Dienste von Dritten ein. Schriften, Bilder und das 3D-Modell liegen auf demselben Server. Das Anfrageformular verschickt und speichert nichts.</p>
<p>Die Seite liegt bei GitHub Pages. GitHub verarbeitet beim Aufruf deine IP-Adresse, um die Seite auszuliefern.</p>
<p><a class="knopf" href="../">Zur Startseite</a></p></main>''' + fuss('../','../das-viertel/')
(W/'rechtliches').mkdir(exist_ok=True)
(W/'rechtliches/index.html').write_text(recht)
