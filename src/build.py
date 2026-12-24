"""Baut site/index.html aus src/inhalt.json. Bilder: site/assets/img/<id>.webp + <id>-m.webp, Filme: site/assets/film/<id>.mp4 + <id>-m.mp4."""
import json,html,pathlib,sys
w=pathlib.Path(__file__).parent.parent;I=json.loads((w/'src/inhalt.json').read_text());e=html.escape
V=sys.argv[1] if len(sys.argv)>1 else '1';img=w/'site/assets/img';film=w/'site/assets/film'
def pfad(b):
    q=next((f'assets/img/{b}.{x}' for x in('webp','jpg') if (img/f'{b}.{x}').exists()),'');m=f'assets/img/{b}-m.webp'
    return f'{q}?v={V}',f'{m if (w/"site"/m).exists() else q}?v={V}'
E=I['etagen'];Z=I['zimmer'];f=I['farben'];ko=I['kontakt'];hoch='(max-aspect-ratio:3/4)'
def bedien(id):
    if id=='restaurant': return '<div class="zeiten bedien" role="group" aria-label="Tisch reservieren">'+''.join(f'<button type="button" value="{t}" aria-pressed="false">{t}</button>' for t in I['tische'])+'</div>'
    if id=='zimmer': return '<div class="tafel bedien"><div class="wahl" role="group" aria-label="Blick wählen">'+''.join(f'<button type="button" value="{z["id"]}" aria-pressed="false">{z["blick"]}</button>' for z in Z[:3])+'</div><div aria-live="polite"><h3></h3><p class="masse"></p><p class="z-text"></p></div></div>'
    if id=='dach': return '<div class="sonne bedien"><p class="uhr" aria-hidden="true"></p><input type="range" id="stunde" min="7" max="22" step="0.5" value="18" aria-label="Uhrzeit auf dem Dach"><p class="sonne-text" aria-live="polite"></p><button type="button" class="knopf" id="pool">Diese Zeit vormerken</button></div>'
    return ''
r=Z[3];LEISTE=f'<div class="leiste bedien" aria-label="Royal Suite buchen"><p><b>{r["name"]}</b><span>{r["etage"]}. Etage</span></p><p><b>{r["qm"]} m²</b><span>Bett {r["bett"]}</span></p><p><b class="royal-preis"></b><span>pro Nacht</span></p><button class="knopf" type="button" id="royal-nehmen">Buchen</button></div>'
MEHR={'halle':('halle.html','Wann kommen Sie an?'),'restaurant':('restaurant.html','Speisekarte und Küche'),'bibliothek':('bibliothek.html','Ein Buch aussuchen'),'zimmer':('zimmer.html','Etagenplan ansehen'),'spa':('spa.html','Zeit im Spa planen'),'royal':('zimmer.html#royal','Mehr zur Suite'),'dach':('dach.html','Sonnenuntergang und Feste')}
def etage(i,k):
    q,m=pfad(k['img']);h='h1' if i==0 else 'h2';erst=i==0
    b=f'<source media="{hoch}" srcset="{m}"><img src="{q}" alt="" fetchpriority="high" draggable="false">' if erst else f'<source media="{hoch}" data-srcset="{m}"><img data-src="{q}" alt="" draggable="false">'
    tuer='<div class="tuer links"></div><div class="tuer rechts"></div>' if k['id']=='dach' else ''
    decke=f'<div class="decke" aria-hidden="true"><span>{k["nr"]}</span></div>' if 0<i else ''
    return f'<section class="etage" id="{k["id"]}" aria-label="{k["nav"]}" data-fx="{k["fx"]}"><div class="bild"><picture>{b}</picture></div>{tuer}<div class="wort"><div class="text"><{h}>{e(k["titel"])}</{h}>'+(f'<p>{e(k["text"])}</p>' if k['text'] else '')+(f'<a class="mehr" href="{MEHR[k["id"]][0]}">{MEHR[k["id"]][1]}</a>' if k['id'] in MEHR else '')+f'</div>{bedien(k["id"])}</div>{decke}</section>'
filme={k['img']:[f'assets/film/{k["img"]}.mp4?v={V}',f'assets/film/{k["img"]}{"-m" if (film/(k["img"]+"-m.mp4")).exists() else ""}.mp4?v={V}'] for k in E if (film/(k['img']+'.mp4')).exists()}
daten=json.dumps({'etagen':E,'zimmer':Z,'saison':I['saison'],'tische':I['tische'],'filme':filme},ensure_ascii=False).replace('</','<\\/')
q0,m0=pfad(E[0]['img'])
FUSS=f'<footer class="fuss"><div><a class="marke" href="index.html">{e(I["name"])}</a><p>{e(I["zusatz"])}</p></div><address><a href="mailto:{ko["mail"]}">{ko["mail"]}</a><br>{ko["ort"]}</address><p>Entwurf von PROJEKT EX.<br>Alle Preise und Räume sind erfunden.</p><p class="fassung"><a href="minimal/index.html">Dieselbe Seite in Ruhe lesen</a></p></footer>'
(w/'site/index.html').write_text(f'''<!doctype html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{e(I["titel"])}</title><meta name="description" content="{e(I["beschreibung"])}"><meta name="theme-color" content="{f["akzent"]}">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%23{f["akzent"][1:]}'/%3E%3Cpath d='M4 24a12 12 0 0 1 24 0z' fill='%23c9a25e'/%3E%3Cpath d='M16 24l5-9' stroke='%23{f["akzent"][1:]}' stroke-width='2.5'/%3E%3C/svg%3E">
<link rel="preload" as="image" href="{q0}" media="(min-aspect-ratio:3/4)"><link rel="preload" as="image" href="{m0}" media="{hoch}">
<link rel="preload" as="font" type="font/woff2" href="assets/fonts/librecaslondisplay-latin.woff2" crossorigin>
<link rel="stylesheet" href="assets/css/fonts.css?v={V}"><link rel="stylesheet" href="assets/css/style.css?v={V}"><style>:root{{--papier:{f["papier"]};--stein:{f["stein"]};--tinte:{f["tinte"]};--akzent:{f["akzent"]}}}</style></head>
<body><a class="sprung" href="#buchen">Direkt zur Buchung</a>
<header class="kopf"><a class="marke" href="#atrium">{e(I["name"])}</a><div><button class="menue-knopf" type="button">Menü</button><a class="knopf" href="#buchen">Buchen</a></div></header>
<main><div class="schacht" style="--n:{len(E)}"><div class="kabine">{"".join(etage(i,k) for i,k in enumerate(E))}
<div class="haus" aria-hidden="true"><canvas></canvas></div>
<div class="glas" aria-hidden="true"><i></i><i></i><b></b></div>
<div class="mit" aria-live="polite" aria-label="Ihre Auswahl"></div>
<nav class="anzeige" aria-label="Etage wählen"><div class="scheibe"></div><div class="schein"></div><div class="zeiger"></div>{"".join(f'<a href="#{k["id"]}" aria-label="Etage {k["nr"]}, {k["nav"]}">{k["nr"]}</a>' for k in E[1:7])}</nav>
{LEISTE}<a class="knopf unten" href="#buchen">Buchen</a></div></div>
<section class="papier" id="buchen" aria-labelledby="b-titel"><h2 id="b-titel">Wann dürfen wir den Aufzug schicken?</h2>
<div class="buchen"><div class="tableau"><div class="kal-kopf"><button type="button" id="kal-zurueck" aria-label="Vorheriger Monat">‹</button><span id="kal-titel" aria-live="polite"></span><button type="button" id="kal-vor" aria-label="Nächster Monat">›</button></div>
<div class="kal">{"".join(f"<b>{t}</b>" for t in("Mo","Di","Mi","Do","Fr","Sa","So"))}</div></div>
<form class="zettel" id="anfrage" novalidate><label class="feld">Zimmer<select id="zimmerwahl">{"".join(f'<option value="{z["id"]}">{z["name"]}, {z["qm"]} m²</option>' for z in Z)}</select></label>
<dl><div id="zeilen" style="display:contents"></div><div><dt>Gäste</dt><dd class="stepper"><button type="button" id="g-minus" aria-label="Ein Gast weniger">−</button><span id="gaeste">2</span><button type="button" id="g-plus" aria-label="Ein Gast mehr">+</button></dd></div><div class="summe"><dt id="naechte">Summe</dt><dd id="summe">0 €</dd></div></dl>
<label class="feld">Name<input name="vorname" autocomplete="name"></label><label class="feld">E-Mail<input name="mail" type="email" autocomplete="email"></label>
<button class="knopf" type="submit">Zimmer anfragen</button><p class="meldung" role="status"></p><p class="klein">Preise pro Zimmer mit Frühstück. Bis 18 Uhr am Vortag kostenfrei stornierbar.</p></form></div>
<div class="stimmen"><p>Beispiel, noch keine echte Bewertung</p><div class="stapel">{"".join(f"<blockquote>{e(b)}</blockquote>" for b in I["beispiele"])}</div></div></section></main>
{FUSS}
<dialog class="menue" aria-label="Menü"><div class="menue-kopf"><span class="marke">{e(I["name"])}</span><button class="menue-knopf menue-zu" type="button">Schließen</button></div><ol>{"".join(f'<li><a href="#{k["id"]}"><small>{k["nr"]}</small>{k["nav"]}</a></li>' for k in reversed(E[1:]))}</ol><a class="knopf" href="#buchen">Buchen</a></dialog>
<script type="application/json" id="inhalt">{daten}</script><script src="assets/js/fahrt.js?v={V}"></script><script src="assets/js/buchung.js?v={V}"></script></body></html>''')
print('ok',len((w/'site/index.html').read_text()))
