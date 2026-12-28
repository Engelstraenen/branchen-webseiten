"""freigestellte Bilder auf Farbe legen: unterlegt.py <ziel> <hoehe> <farbe=datei> …"""
import sys
from PIL import Image
h=int(sys.argv[2]); T=[]
for a in sys.argv[3:]:
    f,p=a.split('='); i=Image.open(p).convert('RGBA'); i=i.resize((round(i.width*h/i.height),h)); g=Image.new('RGBA',(i.width+80,h+60),f); g.alpha_composite(i,(40,20)); T.append(g)
b=Image.new('RGB',(sum(t.width for t in T),h+60)); x=0
for t in T: b.paste(t.convert('RGB'),(x,0)); x+=t.width
b.save(sys.argv[1])
