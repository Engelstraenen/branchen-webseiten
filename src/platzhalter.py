"""Platzhalter aus dem bestätigten Storyboard, nur zum Entwickeln (gitignored, nie veröffentlichen)."""
from PIL import Image
i=Image.open('/Users/eugenkelberer/Library/CloudStorage/Dropbox-FAVELAClothing/CLAUDE/Projekte/BRANCHEN-WEBSEITEN/23-HOTEL/storyboards/hotel-1-drehtuer.png').convert('RGB');W,H=i.size
for n in range(8):
    c,z=n%3,n//3;x0,y0,x1,y1=c*W//3+5,z*H//3+5,(c+1)*W//3-6,(z+1)*H//3-6
    if n==6:y1-=78
    b=i.crop((x0,y0,x1,y1));b.resize((round(1080*b.width/b.height),1080),3).save(f'site/assets/img/d{n+1}.jpg',quality=90)
