"""bogen.py <ziel> <spalten> <breite je Bild> bild bild ..."""
import sys
from PIL import Image
z,n,b=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); B=[Image.open(f).convert('RGB') for f in sys.argv[4:]]; B=[i.resize((b,round(i.height*b/i.width)),Image.LANCZOS) for i in B]; h=max(i.height for i in B); r=-(-len(B)//n); a=Image.new('RGB',(n*b+(n-1)*8,r*h+(r-1)*8),'#888')
for k,i in enumerate(B): a.paste(i,(k%n*(b+8),k//n*(h+8)))
a.save(z)
