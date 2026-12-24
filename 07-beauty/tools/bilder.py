"""Web-Bilder aus den 4K-Startbildern. Aufruf: bilder.py <ordner mit p1..p6.png>"""
import sys, cv2, numpy as np
from PIL import Image
src, out = sys.argv[1], 'assets/img/'
def web(im, name, w, q=80):
    im = im.resize((w, round(im.height*w/im.width)), Image.LANCZOS); im.save(f'{out}{name}.webp', quality=q, method=6)
g = Image.open(f'{src}/p1.png').convert('RGB')
web(g,'gesicht',2880,80); web(g,'gesicht-s',1600,80)
web(g.crop((1250,0,3450,2016)),'gesicht-m',1300,80); web(g.crop((1250,0,3450,2016)),'gesicht-ml',2200,74); web(g,'gesicht-l',3584,74)
mitte = {2:.56,3:.72,4:.70,5:.62,6:.58}; namen={2:'brauen',3:'augen',4:'lippen',5:'haut',6:'koerper'}
for n,u in mitte.items():
    im = Image.open(f'{src}/p{n}.png').convert('RGB')
    web(im,namen[n],3584 if n==6 else 2560,74 if n==6 else 78); b=2076 if n==3 else 1600; x=int(min(max(u*3584-b/2,0),3584-b)); web(im.crop((x,0,x+b,2016)),namen[n]+'-m',1600 if n==6 else round(b/1.6),78)  # Körper größer: die Seite fährt in das Foto hinein
# Brauen entfernen: Stirnhaut 150 px darueber per Poisson-Klon ueber die Braue legen
a = cv2.cvtColor(np.array(g), cv2.COLOR_RGB2BGR); nackt = a.copy()
brauen = [[(1782,655),(1800,560),(1880,490),(1960,455),(2080,470),(2200,495),(2255,560),(2260,618),(2200,612),(2080,592),(1960,560),(1890,570),(1850,655)],
          [(2445,625),(2440,520),(2485,455),(2640,455),(2780,435),(2860,475),(2925,555),(2935,612),(2880,585),(2820,530),(2740,520),(2620,560),(2530,600)]]
for p in brauen:
    m = np.zeros(a.shape[:2],np.uint8); cv2.fillPoly(m,[np.array(p)],255); m=cv2.dilate(m,np.ones((13,13)))
    x,y,w,h = cv2.boundingRect(m); s = a[y-h-6:y-6, x:x+w]
    nackt = cv2.seamlessClone(s, nackt, m[y:y+h,x:x+w], (x+w//2,y+h//2), cv2.NORMAL_CLONE)
box = (1740,380,2980,680)
def aus(arr,name):
    c = Image.fromarray(cv2.cvtColor(arr,cv2.COLOR_BGR2RGB)).crop(box); web(c,name,1240,86)
aus(nackt,'brauen-ohne'); aus(cv2.addWeighted(nackt,.72,a,.28,0),'brauen-vorher')
