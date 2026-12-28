"""Kapitel Bucht (Panel 8) auf Meereshöhe: Blick nach -z, Klippe mit Wasserfall links (-x), Badeplattform rechts unten.
Helfer (klotz, prisma, schirm, klippe, yacht …) kommen aus becken.py."""
import os, importlib.util as _u
from bausatz import *
_s=_u.spec_from_file_location('raum_becken_helfer',os.path.join(os.path.dirname(os.path.abspath(__file__)),'becken.py'));h=_u.module_from_spec(_s);_s.loader.exec_module(h)
klotz,prisma,mauer,schirm,liege,busch,strauch,baumchen,yacht,haus,klippe,rund=(getattr(h,n) for n in('klotz','prisma','mauer','schirm','liege','busch','strauch','baumchen','yacht','haus','klippe','rund'))
PX,PZ,PW=23.,-25.,14.     # Badeplattform: Mitte und Drehung

def leiter(L,w):
    "Badeleiter an der Kante z = +6 der Plattform (örtlich), zwei Handläufe, Stufen bis unter Wasser"
    T=[]
    for x in(-.27,.27):T.append(rohr([(x,1.0,5.55),(x,1.78,5.62),(x,1.86,5.85),(x,1.70,6.10),(x,.7,6.14),(x,-.9,6.14)],.028,'metall',5,.3,False))
    for y in(.62,.30,-.02):T.append(klotz(-.27,.27,y-.03,y+.02,6.06,6.24,'metall',gew=.3))
    L.extend(drehen(n,w) for n in T)
def plattform(L):
    T=[];r=lambda a:[(-a,-a),(a,-a),(a,a),(-a,a)];T+=prisma(r(6.0),-1.2,.84,'naturstein',[r(1.75)]);T+=prisma(r(6.14),.80,1.0,'terrasse',[r(2.05)],unten=True)
    for a,b,c,d in((-2.3,2.3,-2.3,-1.95),(-2.3,2.3,1.95,2.3),(-2.3,-1.95,-1.95,1.95),(1.95,2.3,-1.95,1.95)):T.append(klotz(a,b,.9,1.06,c,d,'kante'))
    for q,w in((r(6.14),0),):
        for i in range(4):T.append(drehen(klotz(-6.16,6.16,.86,1.03,5.78,6.17,'kante'),i*90))
    for i in range(4):leiter(T,i*90+0)
    for x,z,w,a,b in((-4.0,-3.4,0,1,-1),(3.9,-3.9,22,1,-1),(3.6,3.7,11,1,-1)):
        T+=schirm(x,1.0,z,1.75,2.4,w);T+=liege(x+.75,1.0,z+.5,180+w*.4)+liege(x-.75,1.0,z+.5,180-w*.4)
    T+=liege(-4.1,1.0,3.4,150)+liege(-2.7,1.0,4.0,150)
    L.extend(schieben(drehen(n,PW),PX,0,PZ) for n in T)
def bau():
    L,B=[],[];S=lambda *a,**k:L.extend(schirm(*a,**k));G=lambda *a,**k:L.extend(liege(*a,**k))
    plattform(L)
    # schmaler Steinsteg zu den Felsen, auf drei Pfeilern
    a,b=np.array([11.6,-19.6]),np.array([17.0,-22.8]);d=b-a;w=-math.degrees(math.atan2(d[1],d[0]));c=(a+b)/2;l=np.linalg.norm(d)
    L+=[klotz(c[0]-l/2-.4,c[0]+l/2+.5,.62,.98,c[1]-.85,c[1]+.85,'terrasse',w,unten=True)]+[klotz(p[0]-.35,p[0]+.35,-1.2,.62,p[1]-.7,p[1]+.7,'naturstein',w) for p in(a+d*t for t in(.25,.55,.85))]
    # Liegeterrassen unten am Wasser vor dem Steg
    L+=prisma([(1,-27),(9.5,-27),(12.4,-23.2),(12.9,-17.6),(10.6,-12),(1,-12)],-1.5,1.0,'terrasse',seite='naturstein');L+=prisma([(0,-24.5),(6.4,-24.5),(7.6,-19.5),(7.2,-10),(0,-10)],-1.5,3.2,'terrasse',seite='naturstein')
    mauer(rund([(6.2,-24.3),(7.4,-19.5),(7.0,-10.2)],1),3.2,L);mauer(rund([(9.3,-26.8),(12.2,-23.2),(12.4,-21.6)],1),1.0,L,.6);mauer(rund([(12.6,-18.4),(12.5,-17.4),(10.4,-12.2)],1),1.0,L,.6)
    for i in range(6):L.append(klotz(7.2+i*.34,7.2+i*.34+.36,.9,3.2-.36*(i+1),-17.2,-15.6,'kante'))
    for i,(x,z) in enumerate(((4.9,-22.4),(5.3,-18.8),(5.0,-15.0),(4.6,-11.6))):S(x,3.2,z,1.5,w=i*14);G(x-.8,3.2,z+.6,95);G(x-.8,3.2,z-.5,95)
    for i,(x,z) in enumerate(((8.7,-24.6),(9.9,-21.4),(10.2,-14.4))):S(x,1.0,z,1.5,w=i*14);G(x+.5,1.0,z+.8,75);G(x+.5,1.0,z-.6,75)
    # hohe Gartenterrasse links im Vordergrund: Mauer bis zum Fels, Brüstung, Grün
    g1=[(-15,-29.5),(-3.6,-29.5),(.6,-25.5),(1.6,-14),(1.9,1),(-15,1)];L+=prisma(g1,1,13.6,'terrasse',seite='naturstein');mauer(rund([(-6,-29.3),(-3.7,-29.3),(.4,-25.4),(1.4,-14),(1.7,.8)],1),13.6,L)
    L+=prisma([(-15,-30),(-7.0,-30),(-5.4,-20),(-5.0,1),(-15,1)],13.6,16.4,'terrasse',seite='naturstein');mauer([(-7.2,-29.8),(-5.6,-20),(-5.2,.8)],16.4,L)
    for i,(x,z) in enumerate(((-2.6,-26.0),(-1.6,-21.6),(-1.2,-9.4))):S(x,13.6,z,1.5,w=i*16);G(x+.8,13.6,z+.5,78);G(x+.8,13.6,z-.6,78)
    for i in range(6):strauch(-3.6+.3*(i%2),13.6,-18.4+i*1.5,1.0,B,L,i)
    for i in range(7):strauch(-8.4-.8*(i%2),16.4,-27+i*2.6,1.35,B,L,20+i)
    # Bauten auf der Landzunge hinter dem Wasserfall
    haus(L,4.4,13.0,7.0,20.5,-58,-44.5,vorn=((7.0,1.7,2.9,8.2),(10.2,1.7,2.9,8.2)),meer=((-48.5,1.7,2.9,8.2),(-52.5,1.7,2.9,8.2)),zurueck=True)
    L+=prisma([(4,-59),(19.8,-59),(19.8,-46.6),(18.2,-45.2),(4,-45.2)],1,13.2,'terrasse',seite='naturstein');mauer(rund([(13,-45.4),(18.1,-45.4),(19.6,-46.8),(19.6,-58)],1),13.2,L)
    L+=prisma([(12,-60),(24.6,-60),(24.4,-48.6),(22,-46),(12,-44.0)],0,7.4,'terrasse',seite='naturstein');mauer(rund([(12.4,-44.3),(21.9,-46.2),(24.2,-48.8),(24.4,-59)],1),7.4,L)
    L+=prisma([(4.0,-46),(19.5,-46),(18.5,-41.8),(9,-40.6),(4.0,-41.4)],-1.5,2.2,'terrasse',seite='naturstein');mauer(rund([(9.2,-40.9),(18.3,-42.0),(19.2,-45.6)],1),2.2,L,.8)
    L+=prisma([(8.2,-42),(14.2,-42),(13.6,-37.8),(10.0,-37.2),(8.4,-38.6)],-1.5,.95,'terrasse',seite='naturstein')
    for i,(x,y,z) in enumerate(((16.4,13.2,-48.6),(16.8,13.2,-53.0),(8.6,20.5,-48),(21.6,7.4,-50.6),(21.8,7.4,-55),(11.4,.95,-39.6),(13.2,2.2,-43.4),(16.6,2.2,-43.8))):S(x,y,z,1.6,w=i*13);G(x+.9,y,z+.5,30);G(x-.7,y,z+.6,30)
    for i,(x,y,z,q) in enumerate(((14.4,13.2,-47,1.1),(18.6,13.2,-56,1.2),(20.4,7.4,-47.6,1.0),(26.6,3.6,-53,1.5),(27.2,1.8,-49,1.1),(2.6,10.6,-27.6,1.3),(9.4,2.2,-43.8,.9),(3.0,3.2,-26.4,1.2),(8.6,.9,-29.6,1.2),(12.0,.3,-26.8,1.0),(11.6,.8,-10.4,1.2))):strauch(x,y,z,q,B,L,60+i)
    baumchen(17.6,7.4,-46.6,3.0,1.2,B,L,3);baumchen(5.6,20.5,-55,3.,1.4,B,L,5)
    # Bogentüren in den hohen Mauern: dunkle Nische mit Steinrahmen
    for x,y,z,b,hh in((7.2,2.2,-45.2,1.7,2.8),(10.4,2.2,-45.2,1.7,2.8),(16.2,2.2,-45.95,1.5,2.6),(6.6,7.6,-45.2,1.2,2.1),(9.4,7.6,-45.2,1.2,2.1)):
        L+=prisma(h.bogen(x,b+.5,hh+.25,y),z,z+.16,'kante',[h.bogen(x,b,hh,y+.01)],'z')+prisma(h.bogen(x,b,hh,y+.01),z,z+.03,'bast',achse='z',gew=.3)
    # Klippe mit dem Wasserfall
    L.append(klippe([(-22,.2,-4,36,-46,-41.0),(-22,-1.4,-4,33.6,-41.5,-33.5),(-22,-.6,-4,36,-34,-27),(-26,-6,-4,42,-50,-22),(-20,5.0,-4,22,-60,-43.5),(-6,3.6,-4,6,-34,-27.5),(-6,2.6,-4,4,-45,-40)],aufl=.42,ziel=7600,m='fels',rau=.6,bank=.36,zelle=2.5,rund=1.0,weich=1.4,seed=12,gew=.3,weg=lambda P:(P[:,0]<-17)|(P[:,1]<-1.2)|(P[:,2]<-55)))
    # Felsfuß: Landzunge, Terrassen, Findlinge
    L.append(klippe([(19,28,-4,3.4,-62,-47.5),(23,31,-4,1.6,-60,-50),(17,25.5,-4,1.0,-50,-43.6),(3.4,9,-4,.8,-44,-38.5),(13.4,16.4,-4,.8,-42,-37.6)],aufl=.36,ziel=2600,rau=.6,bank=.35,zelle=2.4,rund=.7,weich=.8,seed=14,gew=.3,weg=lambda P:(P[:,1]<-.9)|(P[:,2]<-61)))
    L.append(klippe([(-2,3.2,-4,9.5,-31,-9),(-2,2.8,-4,6,-10,3),(2,10.6,-4,.6,-31,-26),(11,15,-4,.3,-26.5,-22.6),(11.8,14.6,-4,.5,-17.6,-10),(6,13,-4,1.2,-12.6,-5),(1,8,-4,3.4,-10.6,1)],aufl=.36,ziel=3600,rau=.55,bank=.35,zelle=2.3,rund=.7,weich=.8,seed=15,gew=.3,weg=lambda P:(P[:,1]<-.9)|(P[:,0]<-1)))
    # drei Motoryachten
    L+=yacht(48,0,-74,13.5,-12)+yacht(39.5,0,-97,13.5,-6)+yacht(33,0,-128,13.5,4)
    h.merke('bucht');return dict(L=L,glas=[],blatt=np.zeros((0,10)),wasser=[],flaechen=[],lampen=[(8,9.5,-50,.1,3,.5)])
