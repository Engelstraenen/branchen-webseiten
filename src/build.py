"""Baut site/index.html aus src/inhalt.json. Name, Texte, Preise, Farben: nur dort ändern.
Bilder: site/assets/img/<id>.webp (quer) und <id>-m.webp (hochkant). Fehlt hochkant, nimmt die Seite quer."""
import json,html,pathlib,sys
w=pathlib.Path(__file__).parent.parent; I=json.loads((w/'src/inhalt.json').read_text()); e=html.escape
V=sys.argv[1] if len(sys.argv)>1 else '1'; img=w/'site/assets/img'
def pfad(b):
    q=next((f'assets/img/{b}.{x}' for x in('webp','jpg') if (img/f'{b}.{x}').exists()),''); m=f'assets/img/{b}-m.webp'
    return [f'{q}?v={V}',f'{m if (w/"site"/m).exists() else q}?v={V}']
I['bilder']={k['img']:pfad(k['img']) for k in I['kapitel']}
film=w/'site/assets/film'
I['filme']={k['img']:[f'assets/film/{k["img"]}.mp4?v={V}',f'assets/film/{k["img"]}{"-m" if (film/(k["img"]+"-m.mp4")).exists() else ""}.mp4?v={V}'] for k in I['kapitel'] if (film/(k['img']+'.mp4')).exists()}
S=I['suiten'];K=I['kapitel'];q0,m0=I['bilder'][K[0]['img']]
def bedien(id):
    if id=='suite': return f'''<div class="tafelbild bedien"><div class="wahl" role="group" aria-label="Terrasse wählen">{"".join(f'<button type="button" value="{s["id"]}" aria-pressed="false">{s["terrasse"]}</button>' for s in S)}</div>
<div aria-live="polite"><h3></h3><p class="masse"></p><p class="suite-text"></p><p class="suite-preis"><b></b></p></div>
<label class="regler" for="uhr">Licht in der Suite <output id="uhr-aus">13:00 Uhr</output></label><input type="range" id="uhr" min="6" max="20" value="13"></div>'''
    if id=='hoehle': return '<div class="stunden bedien" role="group" aria-label="Stunde in der Höhle">'+''.join(f'<button type="button" value="{t}" aria-pressed="false">{t}</button>' for t in I['spa'])+'</div>'
    if id=='tafel':
        r=lambda a:'<ol>'+''.join(f'<li><button type="button" value="{n}" aria-pressed="false" aria-label="Platz {n} für zwei">{n}</button></li>' for n in range(a,a+8))+'</ol>'
        return f'<div class="tisch bedien" role="group" aria-label="Platz an der Tafel, je zwei Personen">{r(1)}<div class="rinne" aria-hidden="true"></div>{r(9)}</div>'
    if id=='bucht':
        hi=max(I['meer']);lo=0
        return f'''<div class="meer bedien"><p class="grad" aria-hidden="true"></p><div class="saeulen" aria-hidden="true">{"".join(f'<i style="--g:{(t-lo)/(hi-lo)*100:.0f}"></i>' for t in I["meer"])}</div>
<input type="range" id="monat" min="1" max="12" value="6" aria-label="Monat"><p class="regler"><output id="monat-aus"></output>So warm ist das Meer im</p>
<p class="quelle">Monatsmittel vor Capri, <a href="https://seatemperature.info/capri-water-temperature.html" rel="noopener">seatemperature.info</a></p></div>'''
    return ''
def kap(i,k):
    h='h1' if i==0 else 'h2'; b=bedien(k['id']); t=f'<{h}>{e(k["titel"])}</{h}>'+(f'<p class="vorspann">{e(k["text"])}</p>' if k['text'] else '')
    if k.get('mehr'): t+=f'<p class="mehr"><a href="{k["mehr"][0]}.html">{k["mehr"][1]}</a></p>'
    return f'<section class="kap" id="{k["id"]}" aria-label="{k["nav"]}"><div class="kap-innen{" zweispaltig" if k["id"]=="suite" else ""}"><div>{t}</div>{b}</div></section>'
f=I['farben'];ko=I['kontakt']
daten=json.dumps({x:I[x] for x in('suiten','kapitel','bilder','filme','meer','saison')},ensure_ascii=False).replace('</','<\\/')
ZEICHEN={'Instagram':'<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M16.9 7.1h.01"/>','Facebook':'<path d="M13.5 21v-8h3l.5-3.5h-3.500V7.500c0-1.200.6-2 2-2H17V2.600h-2.500c-3 0-4.500 1.800-4.500 4.600v2.300H7V13h3v8z"/>','TikTok':'<path d="M13.500 3v12.300a3.700 3.700 0 1 1-3.700-3.700M13.500 3c.3 2.900 2.200 4.700 5 5"/>','YouTube':'<rect x="2.500" y="5.500" width="19" height="13" rx="4"/><path d="M10.200 9.200v5.600l4.800-2.800z"/>','WhatsApp':'<path d="M3.500 20.500l1.300-4.300a8.500 8.500 0 1 1 3.200 3.100zM8.800 8.200c-.6 3.600 3.300 7.400 6.900 7l.6-1.700-2.200-1.200-1 .9c-1-.5-1.900-1.400-2.300-2.400l.9-1-1-2.100z"/>'}
def eintrag(url,innen): return f'<li><a href="{e(url)}" rel="noopener">{innen}</a></li>' if url else f'<li><span>{innen}</span></li>'
social=''.join(eintrag(s['url'],f'<svg viewBox="0 0 24 24" aria-hidden="true">{ZEICHEN[s["netz"]]}</svg>{e(s["netz"])}<small>{e(s["konto"])}</small>') for s in I['social'])
portale=''.join(eintrag(p['url'],f'{e(p["name"])}<small>'+(f'{e(p["note"])} aus {e(p["anzahl"])} Bewertungen, Stand {e(p["stand"])}' if p['note'] else 'noch keine Note')+'</small>') for p in I['portale'])
hinweis=lambda l,t:'' if all(x['url'] for x in l) else f'<p class="klein">{t}</p>'
FUSS=f'''<footer class="fuss"><div class="fuss-innen"><div><a class="marke" href="index.html">{e(I["name"])}</a><p>{e(I["zusatz"])}</p></div><ul>{"".join(f'<li><a href="{x[0]}.html">{x[1]}</a></li>' for x in(("suiten","Suiten"),("hoehle","Höhle"),("tafel","Tafel"),("anreise","Anreise")))}</ul><address>{ko["mail"]}<br>{ko["ort"]}</address><p>Entwurf von PROJEKT EX.<br>Alle Preise und Räume sind erfunden.</p></div>
<div class="fuss-innen fuss-netz"><section aria-labelledby="f-noten"><h2 id="f-noten">Bewertungen</h2><ul>{portale}</ul>{hinweis(I["portale"],"Beispiel. Hier stehen später die echten Noten des Hauses mit Anzahl, Datum und Link.")}</section><section aria-labelledby="f-netz"><h2 id="f-netz">Folgen</h2><ul>{social}</ul>{hinweis(I["social"],"Beispiel. Hier verlinken wir später die Kanäle des Hauses.")}</section></div></footer>'''
BUCHUNG=f'''<section class="papier" id="buchen" aria-labelledby="b-titel"><div class="papier-innen"><h2 id="b-titel">Wann kommen Sie an?</h2>
<div class="buchen"><div><div class="kal-kopf"><button type="button" id="kal-zurueck" aria-label="Vorheriger Monat">‹</button><span id="kal-titel" aria-live="polite"></span><button type="button" id="kal-vor" aria-label="Nächster Monat">›</button></div>
<div class="kal">{"".join(f"<b>{t}</b>" for t in("Mo","Di","Mi","Do","Fr","Sa","So"))}</div><p class="klein">Preis pro Nacht für zwei Personen in Euro, Frühstück inbegriffen.</p></div>
<form class="zettel" id="anfrage" novalidate><dl><div id="zeilen" style="display:contents"></div><div><dt>Gäste</dt><dd class="stepper"><button type="button" id="g-minus" aria-label="Ein Gast weniger">−</button><span id="gaeste">2</span><button type="button" id="g-plus" aria-label="Ein Gast mehr">+</button></dd></div><div class="summe"><dt id="naechte">Summe</dt><dd id="summe">0 €</dd></div></dl>
<label class="feld">Name<input name="vorname" autocomplete="name"></label><label class="feld">E-Mail<input name="mail" type="email" autocomplete="email"></label>
<button class="knopf" type="submit">Aufenthalt anfragen</button><p class="meldung" role="status"></p><p class="klein">Bis 14 Tage vor Anreise kostenfrei stornierbar. Sie buchen direkt beim Haus.</p></form></div>
<div class="stimmen"><p>Beispiel, noch keine echte Bewertung</p><div class="stapel">{"".join(f"<blockquote>{e(b)}</blockquote>" for b in I["beispiele"])}</div></div></div></section>'''
FUSS0=FUSS;FUSS=FUSS.replace('<p>Entwurf von PROJEKT EX.','<p><a href="minimal/index.html">Ruhige Fassung ansehen</a><br>Entwurf von PROJEKT EX.')
(w/'site/index.html').write_text(f'''<!doctype html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{e(I["titel"])}</title><meta name="description" content="{e(I["beschreibung"])}"><meta name="theme-color" content="{f["papier"]}">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%23{f["akzent"][1:]}'/%3E%3Cpath d='M10 4c0 8 12 8 12 14S12 24 12 32' fill='none' stroke='%23fff' stroke-width='4'/%3E%3C/svg%3E">
<link rel="preload" as="image" href="{q0}" media="(min-aspect-ratio:3/4)"><link rel="preload" as="image" href="{m0}" media="(max-aspect-ratio:3/4)">
<link rel="preload" as="font" type="font/woff2" href="assets/fonts/newsreader-latin.woff2" crossorigin>
<link rel="stylesheet" href="assets/css/fonts.css?v={V}"><link rel="stylesheet" href="assets/css/style.css?v={V}">
<style>:root{{--papier:{f["papier"]};--stein:{f["stein"]};--tinte:{f["tinte"]};--akzent:{f["akzent"]}}}</style></head>
<body><a class="sprung" href="#buchen">Direkt zur Buchung</a>
<div class="buehne" aria-hidden="true"><picture><source media="(max-aspect-ratio:3/4)" srcset="{m0}"><img src="{q0}" alt="" fetchpriority="high"></picture><canvas></canvas></div>
<header class="kopf"><a class="marke" href="#klippe">{e(I["name"])}</a><div class="kopf-knoepfe"><button class="menue-knopf" type="button">Menü</button><a class="knopf" href="#buchen">Buchen</a></div></header>
<div class="mit" aria-live="polite" aria-label="Ihre Auswahl"></div>
<nav class="lauf" aria-label="Weg des Wassers"><svg aria-hidden="true"><path/><path class="fluss"/></svg>{"".join(f'<a href="#{k["id"]}"><span>{k["nav"]}, {k["hoehe"]} m</span></a>' for k in K)}</nav>
<main>{"".join(kap(i,k) for i,k in enumerate(K))}
{BUCHUNG}</main>
{FUSS}
<dialog class="menue" aria-label="Menü"><div class="menue-kopf"><span class="marke">{e(I["name"])}</span><button class="menue-knopf menue-zu" type="button">Schließen</button></div><ol>{"".join(f'<li><a href="#{k["id"]}">{k["nav"]}<small>{k["hoehe"]} m</small></a></li>' for k in K)}<li><a href="#buchen">Buchen</a></li></ol></dialog>
<script type="application/json" id="inhalt">{daten}</script>
<script src="assets/js/wasser.js?v={V}"></script><script src="assets/js/reise.js?v={V}"></script><script src="assets/js/buchung.js?v={V}"></script></body></html>''')
import unterseiten,minimal
SEITEN=list(unterseiten.seiten(I))
for u in SEITEN:
    foto=f'u-{u["datei"]}'; da=(img/f'{foto}.webp').exists()
    bild=f'<picture class="kopfbild"><source media="(max-aspect-ratio:3/4)" srcset="{pfad(foto)[1]}"><img src="{pfad(foto)[0]}" alt="" fetchpriority="high"></picture>' if da else ''
    (w/f'site/{u["datei"]}.html').write_text(f'''<!doctype html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>{e(u["titel"])} {e(I["name"])}</title><meta name="description" content="{e(u["besch"])}"><meta name="theme-color" content="{f["papier"]}">
<link rel="stylesheet" href="assets/css/fonts.css?v={V}"><link rel="stylesheet" href="assets/css/style.css?v={V}"><style>:root{{--papier:{f["papier"]};--stein:{f["stein"]};--tinte:{f["tinte"]};--akzent:{f["akzent"]}}}</style></head>
<body class="unter auf-papier{" mit-bild" if da else ""}"><header class="kopf"><a class="marke" href="index.html">{e(I["name"])}</a><div class="kopf-knoepfe"><a class="menue-knopf" href="index.html#{u["zu"]}">Zurück</a><a class="knopf" href="index.html#buchen">Buchen</a></div></header>
<main><div class="auftakt">{bild}<h1>{e(u["titel"])}</h1><p>{e(u["text"])}</p></div>{u["inhalt"]}<p class="weiter"><a class="knopf" href="index.html#{u["zu"]}">Weiter mit dem Wasser</a></p></main>{FUSS}</body></html>''')
def kopf(titel,besch,extra): return f'''<!doctype html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>{e(titel)}</title><meta name="description" content="{e(besch)}"><meta name="theme-color" content="{f["papier"]}">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%23{f["akzent"][1:]}'/%3E%3C/svg%3E"><link rel="preload" as="font" type="font/woff2" href="../assets/fonts/newsreader-latin.woff2" crossorigin>{extra}<style>:root{{--papier:{f["papier"]};--stein:{f["stein"]};--tinte:{f["tinte"]};--akzent:{f["akzent"]}}}</style></head>'''
minimal.schreibe(w,I,V,kopf,FUSS0,dict(buchung=BUCHUNG,seiten=SEITEN))
print('ok',len((w/'site/index.html').read_text()))
