"""Zonen (Bildkoordinaten im 3584x2016-Startbild), Behandlungen, Preise. Alle Preise sind Demo-Preise."""
import math
ROH = {
 'brauen':[(1770,640),(1800,540),(1890,455),(2060,440),(2240,480),(2350,505),(2460,480),(2640,430),(2800,415),(2910,480),(2960,600),(2880,610),(2790,545),(2620,590),(2470,650),(2350,615),(2240,655),(2090,620),(1950,585),(1870,610)],
 'augen':[(1845,725),(1910,655),(2010,620),(2110,635),(2190,690),(2245,755),(2160,790),(2050,810),(1940,790)],
 'lippen':[(2065,1335),(2180,1310),(2290,1275),(2360,1290),(2430,1275),(2540,1300),(2670,1330),(2590,1430),(2480,1510),(2360,1530),(2240,1505),(2140,1430)],
 'haut':[(1800,900),(1930,850),(2080,860),(2170,940),(2165,1070),(2110,1170),(2040,1260),(1960,1320),(1880,1300),(1825,1160),(1795,1020)],
 'koerper':[(1900,1560),(2030,1680),(2190,1790),(2350,1825),(2510,1795),(2680,1690),(2815,1550),(2820,1720),(2950,1850),(3060,1960),(2700,1985),(2350,1995),(2000,1985),(1640,1960),(1760,1860),(1890,1740)],
}
def glatt(p,n=96):
    k,o=len(p),[]
    for i in range(n):
        t=i*k/n; j=int(t); f=t-j; a,b,c,d=(p[(j+q)%k] for q in(-1,0,1,2))
        o.append([round(.5*(2*b[m]+(c[m]-a[m])*f+(2*a[m]-5*b[m]+4*c[m]-d[m])*f*f+(3*b[m]-a[m]-3*c[m]+d[m])*f**3)) for m in(0,1)])
    return o
ZONEN={k:glatt(v) for k,v in ROH.items()}
NAMEN={'brauen':'Augenbrauen','augen':'Augen','lippen':'Lippen','haut':'Haut','koerper':'Körper'}
SEITE={'brauen':'augenbrauen.html','augen':'augen.html','lippen':'lippen.html','haut':'haut.html','koerper':'koerper.html'}
# id: zone, name, preis, minuten, haelt-text, wochen(mittel), auffrischung-text, auffrischungspreis, plan, test, vorlauf(tage vor einem Anlass), warum
B={
 'microblading':('brauen','Microblading',450,120,'12–18 Monate',65,'250 €',[('Nachbehandlung','nach 6–8 Wochen, inklusive'),('Auffrischung','alle 12–18 Monate')],'Farbtest 48 Stunden vorher',70,'Heilung, Nachbehandlung nach 6 Wochen und zwei Wochen Ruhe danach.'),
 'powder':('brauen','Powder Brows',480,150,'18–24 Monate',91,'270 €',[('Nachbehandlung','nach 6–8 Wochen, inklusive'),('Auffrischung','alle 18–24 Monate')],'Farbtest 48 Stunden vorher',70,'Heilung, Nachbehandlung nach 6 Wochen und zwei Wochen Ruhe danach.'),
 'lamination':('brauen','Brow Lamination mit Färben',59,45,'4–6 Wochen',5,'59 €',[('Wiederholen','frühestens nach 6 Wochen')],'Farbtest 48 Stunden vorher',3,'24 Stunden trocken halten, danach sitzt die Form.'),
 'lifting':('augen','Wimpernlifting',69,60,'6–8 Wochen',7,'69 €',[('Wiederholen','nach 6–8 Wochen')],'Verträglichkeitstest 48 Stunden vorher',3,'24 Stunden kein Wasser, kein Dampf, keine Mascara.'),
 'extensions':('augen','Wimpernverlängerung 1:1',119,120,'3 Wochen',3,'65 €',[('Auffüllen','alle 2–3 Wochen')],'Kleberprobe 48 Stunden vorher',2,'Frisch gesetzt sehen Extensions am vollsten aus.'),
 'eyeliner':('augen','Eyeliner Permanent Make-up',320,120,'2–3 Jahre',130,'180 €',[('Nachbehandlung','nach 6–8 Wochen, inklusive'),('Auffrischung','nach 2–3 Jahren')],'Farbtest 48 Stunden vorher',63,'Lidrand abheilen lassen, dann Nachbehandlung.'),
 'lipblush':('lippen','Lip Blush',480,150,'18–24 Monate',91,'260 €',[('Nachbehandlung','nach 8 Wochen, inklusive'),('Auffrischung','alle 18–24 Monate')],'Farbtest 48 Stunden vorher',77,'Lippen brauchen am längsten: Der Endton steht nach etwa 8 Wochen.'),
 'hydra':('haut','Hydrafacial',129,60,'4 Wochen',4,'129 €',[('Wiederholen','alle 4–6 Wochen')],'Hautanalyse vor der ersten Behandlung',4,'Nach ein bis zwei Tagen ist jede Rötung weg.'),
 'peeling':('haut','Chemisches Peeling',89,45,'4 Wochen',4,'89 €',[('Kur','4 Termine im Abstand von 2 Wochen')],'Hautanalyse vor der ersten Behandlung',21,'Die Haut schuppt bis zu sieben Tage. Danach Sonnenschutz 50.'),
 'needling':('haut','Microneedling',159,75,'5 Wochen',5,'159 €',[('Kur','3–4 Termine im Abstand von 4–6 Wochen')],'Hautanalyse vor der ersten Behandlung',28,'Kollagen baut sich über Wochen auf, nicht über Nacht.'),
 'laser':('koerper','Diodenlaser Oberschenkel',99,30,'nach 6–8 Sitzungen',52,'99 €',[('Sitzungen','6–8 im Abstand von 6–8 Wochen'),('Pflege','1–2 Sitzungen pro Jahr')],'Probeimpuls und Hauttyp-Bestimmung vorab',330,'Der Laser trifft nur Haare in der Wachstumsphase. Das braucht mehrere Runden.'),
 'waxing':('koerper','Waxing Unterschenkel',29,30,'3–4 Wochen',3.5,'29 €',[('Wiederholen','ab 5 mm Haarlänge')],'Kein Test nötig',2,'Einen Tag Pause für gereizte Haarwurzeln.'),
}
FELD=('zone','name','preis','min','haelt','wochen','wieder','plan','test','vorlauf','warum')
BEH={k:dict(zip(FELD,v)) for k,v in B.items()}
# Zonen, deren Film fertig in assets/film/<zone>-{d,m}{.av1,.hevc,}.mp4 liegt
FILME=['augen']
