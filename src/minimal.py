"""Minimal-Fassung: site/minimal/. Gleicher Inhalt, gleiche Buchung, ohne Scroll-Film und 3D. Bilder m-<id>.webp aus src/raum/stills.py."""
import html,json
e=html.escape
def schreibe(w,I,V,kopf,fuss,unter):
    z=w/'site/minimal'; z.mkdir(exist_ok=True); img=w/'site/assets/img'; K={k['id']:k for k in I['kapitel']}; euro=lambda n:f'{n:,}'.replace(',','.')+' €'
    def bild(n,klasse,alt,b=1920,h=1080,erst=False):
        hoch=(img/f'm-{n}-m.webp').exists(); q=f'<source media="(max-aspect-ratio:3/4)" srcset="../assets/img/m-{n}-m.webp?v={V}">' if hoch else ''
        return f'<picture class="{klasse}">{q}<img src="../assets/img/m-{n}.webp?v={V}" alt="{e(alt)}" width="{b}" height="{h}" '+('fetchpriority="high"' if erst else 'loading="lazy" decoding="async"')+'></picture>'
    def mehr(k): return f'<p class="mehr"><a href="{k["mehr"][0]}.html">{e(k["mehr"][1])}</a></p>' if k.get('mehr') else ''
    OHNE=(' Tippen Sie aufs Wasser.',' Wo möchten Sie sitzen?',' Halten Sie die Hand hinein.') # gehört zur bewegten Fassung
    def ort(id,text=''): k={**K[id]}; k['text']=k['text'] if not any(o in k['text'] for o in OHNE) else [k['text'].replace(o,'') for o in OHNE if o in k['text']][0]; return f'<div class="wort"><p class="hoehe">{k["nav"]}, {k["hoehe"]} m über dem Meer</p><h2>{e(k["titel"])}</h2><p>{e(k["text"])}{text}</p>'
    suiten=''.join(f'''<article class="haus-karte" id="{s["id"]}">{bild(s["id"],"haus-bild",f'{s["name"]}, {s["terrasse"]}')}<div class="haus-text"><h3>{e(s["name"])}</h3><p>{e(s["text"])}</p>
<dl><div><dt>Lage</dt><dd>{s["terrasse"]}, {s["hoehe"]} m</dd></div><div><dt>Größe</dt><dd>{s["qm"]} m² und {s["aussen"]} m² Terrasse</dd></div><div><dt>Gäste</dt><dd>{s["gaeste"]}</dd></div><div><dt>Bett</dt><dd>{s["bett"]}</dd></div><div><dt>Dabei</dt><dd>{e(s["dabei"])}</dd></div></dl>
<p class="ab">ab <b>{euro(round(s["preis"]*min(I["saison"])/10)*10)}</b> pro Nacht</p><button class="knopf" type="button" data-suite="{s["id"]}">{s["terrasse"]} wählen</button></div></article>''' for s in I['suiten'])
    monate='Jan Feb Mär Apr Mai Jun Jul Aug Sep Okt Nov Dez'.split()
    meer=''.join(f'<li style="--g:{t/max(I["meer"])*100:.0f}"><b>{t:.0f}°</b><i></i><span>{m}</span></li>' for t,m in zip(I['meer'],monate))
    daten=json.dumps({x:I[x] for x in('suiten','saison')},ensure_ascii=False).replace('</','<\\/')
    css=f'<link rel="stylesheet" href="../assets/css/fonts.css?v={V}"><link rel="stylesheet" href="../assets/css/style.css?v={V}"><link rel="stylesheet" href="../assets/css/minimal.css?v={V}">'
    vor=f'<link rel="preload" as="image" href="../assets/img/m-klippe.webp?v={V}" media="(min-aspect-ratio:3/4)"><link rel="preload" as="image" href="../assets/img/m-klippe-m.webp?v={V}" media="(max-aspect-ratio:3/4)">'
    kopfzeile=lambda p='':f'<header class="kopf"><a class="marke" href="{p or "#oben"}">{e(I["name"])}</a><nav class="kopf-knoepfe" aria-label="Hauptmenü"><a class="weg" href="{p}#suiten">Suiten</a><a class="weg" href="{p}#hoehle">Höhle</a><a class="weg" href="{p}#tafel">Tafel</a><a class="weg" href="{p}#bucht">Bucht</a><button class="menue-knopf" type="button" aria-haspopup="dialog">Menü</button><a class="knopf" href="{p}#buchen">Buchen</a></nav></header><dialog class="menue" aria-label="Menü"><div class="menue-kopf"><span class="marke">{e(I["name"])}</span><button class="menue-knopf menue-zu" type="button">Schließen</button></div><ol>'+"".join(f'<li><a href="{p}#{i}">{t}</a></li>' for i,t in(("quelle","Quelle"),("halle","Halle"),("suiten","Suiten"),("hoehle","Höhle"),("tafel","Tafel"),("becken","Becken"),("bucht","Bucht"),("buchen","Buchen")))+'</ol></dialog>'
    fuss=fuss.replace('<p>Entwurf von PROJEKT EX.','<p><a href="../index.html">Bewegte Fassung ansehen</a><br>Entwurf von PROJEKT EX.')
    k=K['klippe']
    (z/'index.html').write_text(f'''{kopf(I["titel"],I["beschreibung"],vor+css)}<body class="ruhig"><a class="sprung" href="#buchen">Direkt zur Buchung</a>{kopfzeile()}
<main><section class="start" id="oben">{bild("klippe","start-bild","Das Resort in acht Terrassen am Fels über dem Meer",erst=True)}<div class="start-text"><h1>{e(k["titel"])}</h1><p>{e(k["text"])}</p></div></section>
<section class="ort ort-links" id="quelle">{bild("quelle","ort-bild","Die Quelle läuft aus einem Bogen im Fels in eine Steinrinne")}{ort("quelle")}</div></section>
<section class="ort ort-rechts" id="halle">{bild("halle","ort-bild","Eingangshalle mit Wasserrinne und Blick aufs Meer")}{ort("halle")}</div></section>
<section class="haeuser" id="suiten"><div class="haeuser-kopf"><h2>{e(K["suite"]["titel"])}</h2>{mehr(K["suite"])}</div>{suiten}</section>
<section class="voll" id="hoehle">{bild("hoehle","voll-bild","Rundes Becken in der Felshöhle, Wasser fällt durch die Decke")}{ort("hoehle")}<div class="stunden" role="group" aria-label="Stunde in der Höhle">{"".join(f'<button type="button" value="{t}" aria-pressed="false">{t}</button>' for t in I["spa"])}</div>{mehr(K["hoehle"])}</div></section>
<section class="ort ort-links" id="tafel">{bild("tafel","ort-bild","Lange Steintafel mit Wasserrinne in der Mitte")}{ort("tafel")}{mehr(K["tafel"])}</div></section>
<section class="ort ort-rechts" id="becken">{bild("becken","ort-bild","Großes Becken zwischen Felsterrassen über dem Meer")}{ort("becken")}</div></section>
<section class="voll voll-bucht" id="bucht">{bild("bucht","voll-bild","Türkise Bucht mit Badeplattform und Wasserfall")}{ort("bucht")}{mehr(K["bucht"])}</div></section>
<section class="waerme" aria-labelledby="w-titel"><h2 id="w-titel">So warm ist das Meer</h2><div><ol>{meer}</ol><p class="klein">Monatsmittel vor Capri in Grad Celsius, <a href="https://seatemperature.info/capri-water-temperature.html" rel="noopener">seatemperature.info</a></p></div></section>
{unter["buchung"]}</main>{fuss}<script type="application/json" id="inhalt">{daten}</script><script src="../assets/js/minimal.js?v={V}"></script><script src="../assets/js/buchung.js?v={V}"></script></body></html>''')
    for u in unter['seiten']:
        (z/f'{u["datei"]}.html').write_text(f'''{kopf(u["titel"]+" "+I["name"],u["besch"],css)}<body class="unter auf-papier ruhig">{kopfzeile("index.html")}<main><div class="auftakt"><h1>{e(u["titel"])}</h1><p>{e(u["text"])}</p></div>{u["inhalt"]}<p class="weiter"><a class="knopf" href="index.html#buchen">Aufenthalt anfragen</a></p></main>{fuss}<script src="../assets/js/minimal.js?v={V}"></script></body></html>''')
