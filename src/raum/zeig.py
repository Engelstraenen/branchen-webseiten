import sys
from PIL import Image
a=Image.open('site/assets/raum/t1024.webp').convert('RGB');n=Image.open('site/assets/raum/n1024.webp').convert('RGB')
o=Image.new('RGB',(1800,1200))
for i in range(6): o.paste((n if len(sys.argv)>1 else a).crop((0,i*1024,1024,i*1024+1024)).resize((600,600)),((i%3)*600,(i//3)*600))
o.save('/private/tmp/claude-501/s/471258415476/scratchpad/tex.jpg')
