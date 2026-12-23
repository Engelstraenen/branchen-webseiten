"""Unterseiten: Grundrisse und Diagramme entstehen hier als SVG. Fotos erscheinen, sobald site/assets/img/<id>.webp existiert."""
import html
e=html.escape
def plan(s):
    "Grundriss in Metern, 1 m = 20 Einheiten. r: Räume (x,y,b,h,Name), bett, wasser, glas"
    P={'t2':dict(b=13,h=9,r=[(0,0,8,5.5,'Zimmer'),(0,5.5,4,2.5,'Bad'),(4,5.5,4,2.5,'Eingang'),(8,0,5,8,'Terrasse')],bett=[(1,1.4,1.8,2)],wasser=[],glas=[(8,.4,8,5.1)]),
       't5':dict(b=20,h=10.5,r=[(0,0,9,7,'Schlafen und Wohnen'),(0,7,5,3,'Bad'),(5,7,4,3,'Ankleide'),(9,0,10.5,10,'Terrasse')],bett=[(1,2,2,2)],wasser=[(13.5,-.0,3,10)],glas=[(9,.3,9,6.7)]),
       't8':dict(b=25,h=13,r=[(0,0,7,6,'Schlafen 1'),(0,6,7,2.5,'Bad 1'),(0,8.5,7,4,'Schlafen 2'),(7,0,9,8.5,'Wohnen'),(7,8.5,5,4,'Küche'),(12,8.5,4,4,'Bad 2'),(16,0,8.5,12.5,'Terrasse')],bett=[(1,1.6,2,2),(1,8.9,2,2)],wasser=[(22,0,1.4,12.5)],glas=[(16,.3,16,8.2)])}[s['id']]
    m=20;o=f'<svg class="plan" viewBox="-6 -6 {P["b"]*m+12:.0f} {P["h"]*m+30:.0f}" role="img" aria-label="Grundriss {e(s["name"])}, {s["qm"]} Quadratmeter">'
    for x,y,b,h in P['wasser']: o+=f'<rect class="w" x="{x*m}" y="{y*m}" width="{b*m}" height="{h*m}"/>'
    for x,y,b,h,n in P['r']:
        o+=f'<rect class="{"t" if n=="Terrasse" else "r"}" x="{x*m}" y="{y*m}" width="{b*m}" height="{h*m}"/><text x="{x*m+8}" y="{(y+h)*m-9}">{n}</text>'
    for x,y,b,h in P['bett']: o+=f'<rect class="b" x="{x*m}" y="{y*m}" width="{b*m}" height="{h*m}"/><path class="b" d="M{(x+.55)*m} {y*m}v{h*m}"/>'
    for a,b,c,d in P['glas']: o+=f'<path class="g" d="M{a*m} {b*m}L{c*m} {d*m}"/>'
    y=P['h']*m+10;return o+f'<path class="l" d="M0 {y-4}v8M0 {y}H{5*m}M{5*m} {y-4}v8"/><text x="{5*m+8}" y="{y+5}">5 m</text></svg>'
def grade():
    "Badetemperaturen der Höhle"
    t=[('Kalte Rinne',14,'30 Sekunden'),('Rundes Becken',34,'bis 20 Minuten'),('Warme Nische',38,'bis 20 Minuten'),('Dampfgang',45,'bis 10 Minuten')]
    return '<ol class="grade">'+''.join(f'<li style="--g:{g/45*100:.0f}"><b>{g} °C</b><i></i><span>{n}<small>{d}</small></span></li>' for n,g,d in t)+'</ol>'
def liste(z): return '<dl class="liste">'+''.join(f'<div><dt>{e(a)}</dt><dd>{e(b)}</dd></div>' for a,b in z)+'</dl>'
MON=['Jan','Feb','Mär','Apr','Mai','Jun','Jul','Aug','Sep','Okt','Nov','Dez']
def seiten(I):
    S=I['suiten'];euro=lambda n:f'{n:,}'.replace(',','.')+' €'
    tief=lambda s:round(s['preis']*min(I['saison'])/10)*10
    hoch=lambda s:round(s['preis']*max(I['saison'])/10)*10
    suiten=''.join(f'<section class="haus" id="{s["id"]}"><div><p class="oben">{s["terrasse"]}, {s["hoehe"]} m über dem Meer</p><h2>{e(s["name"])}</h2><p>{e(s["text"])}</p>{liste([("Fläche",f"{s["qm"]} m² innen, dazu {s["aussen"]} m² Terrasse"),("Bett",s["bett"]),("Gäste",s["gaeste"]),("Im Zimmer",s["dabei"]),("Pro Nacht",f"{euro(tief(s))} im Winter, {euro(hoch(s))} im Hochsommer")])}</div>{plan(s)}</section>' for s in S)
    meer='<div class="tabelle"><table><caption>Wassertemperatur im Monatsmittel, gemessen vor Capri</caption><tbody>'+''.join(f'<tr><th scope="row">{m}</th><td><i style="--g:{t/max(I["meer"])*100:.0f}"></i></td><td>{str(t).replace(".",",")} °C</td></tr>' for m,t in zip(MON,I['meer']))+'</tbody></table><p class="klein"><a href="https://seatemperature.info/capri-water-temperature.html" rel="noopener">Quelle: seatemperature.info</a></p></div>'
    return [
     dict(datei='suiten',zu='suite',titel='Drei Terrassen, drei Grundrisse.',text='Alle Zimmer liegen zum Meer. Je höher, desto weiter der Blick, je tiefer, desto kürzer der Weg ins Wasser.',inhalt=suiten,besch='Grundrisse, Größen und Preise der drei Suiten.'),
     dict(datei='hoehle',zu='hoehle',titel='Eine Stunde in der Höhle.',text='Höchstens acht Gäste baden gleichzeitig. Handtücher liegen bereit, Ihr Telefon bleibt in der Schale am Eingang.',besch='Ablauf, Temperaturen und Regeln im Höhlenbad.',
       inhalt=f'<section class="spalten"><div><h2>Vier Temperaturen</h2></div>{grade()}</section><section class="spalten"><div><h2>So läuft es ab</h2></div>{liste([("0 Minuten","Dusche, dann der Dampfgang. Fünf Minuten reichen beim ersten Mal."),("10 Minuten","Einmal durch die kalte Rinne, 14 Grad. Hände und Füße zuerst."),("15 Minuten","Ins runde Becken unter den Wasserfall. Es ist 1,30 Meter tief."),("35 Minuten","Liegen in der warmen Nische, dazu Wasser aus der Quelle."),("55 Minuten","Umziehen. Bademäntel hängen am Ausgang.")])}</section><section class="spalten"><div><h2>Gut zu wissen</h2></div>{liste([("Kinder","ab 12 Jahren, in Begleitung"),("Badekleidung","ja, in der ganzen Höhle"),("Vorsicht","Bei Herzproblemen oder in der Schwangerschaft bitte vorher ärztlich klären."),("Kosten","Eine Stunde pro Gast und Tag gehört zum Zimmer.")])}</section>'),
     dict(datei='tafel',zu='tafel',titel='Was heute auf den Tisch kommt.',text='Mittags grillen wir, was die Boote gebracht haben. Abends kocht die Küche mit Gemüse aus dem Garten auf Terrasse 4. Alle essen an derselben Tafel, Ihren Platz suchen Sie sich aus.',besch='Mittag und Abend an der dreißig Meter langen Tafel.',
       inhalt=f'<section class="spalten"><div><h2>Mittag</h2><p>12:30 bis 15:00 Uhr</p></div>{liste([("Vom Grill","Dorade im Ganzen, Zitrone, Olivenöl"),("Kalt","Bohnen, rote Zwiebel, Minze"),("Dazu","Fladenbrot aus dem Steinofen"),("Danach","Pfirsich in Weißwein")])}</section><section class="spalten"><div><h2>Abend</h2><p>19:30 bis 22:30 Uhr</p></div>{liste([("Zuerst","Zucchiniblüten, Ricotta, Honig"),("Pasta","Linguine mit Venusmuscheln"),("Hauptgang","Lamm aus dem Holzofen, wilder Fenchel"),("Ohne Fleisch","Aubergine aus der Glut, Mandeln, Kapern"),("Danach","Zitroneneis in der Schale")])}</section><section class="spalten"><div><h2>Am Tisch</h2></div>{liste([("Plätze","16 Plätze für je zwei Gäste, acht auf jeder Seite der Rinne. Gruppen setzen wir nebeneinander."),("Allergien","Sagen Sie uns vorher Bescheid, die Küche kocht dann extra für Sie."),("Regen","Dann decken wir in der Halle, an derselben Rinne.")])}</section>'),
     dict(datei='anreise',zu='bucht',titel='Ankommen über das Meer.',text='Das letzte Stück fahren die meisten Gäste mit unserem Boot. Wer lieber über Land kommt, wird am Bahnhof abgeholt.',besch='Boot, Bahn und Auto, dazu die Meerestemperatur im Jahr.',
       inhalt=f'<section class="spalten"><div><h2>Drei Wege</h2></div>{liste([("Boot","35 Minuten ab Hafen, viermal am Tag, für Gäste kostenlos"),("Bahn","50 Minuten ab Hauptbahnhof, Abholung am Bahnsteig"),("Auto","75 Minuten ab Flughafen. Das Auto bleibt oben, die Garage gehört zum Zimmer.")])}</section><section class="spalten"><div><h2>In der Bucht</h2></div>{liste([("Steg","Ein Steinsteg führt zur Badeplattform, dort hängt an jeder Seite eine Leiter"),("Tiefe","2 Meter am Steg, 4 Meter an der Plattform"),("Wege","212 Stufen ab der Tafel oder zwei Minuten mit dem Aufzug im Fels"),("Ohne Stufen","Halle, Tafel, Höhle und Terrasse 5 sind mit dem Rollstuhl erreichbar.")])}</section><section class="spalten"><div><h2>Wann baden?</h2></div>{meer}</section>')]
