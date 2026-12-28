import sys
from PIL import Image
z=sys.argv[1]; sp=int(sys.argv[2]); b=int(sys.argv[3]); l=[Image.open(p).convert('RGB') for p in sys.argv[4:]]; l=[i.resize((b,round(i.height*b/i.width))) for i in l]; h=l[0].height
W=Image.new('RGB',(b*sp,h*((len(l)+sp-1)//sp)))
for n,i in enumerate(l): W.paste(i,(b*(n%sp),h*(n//sp)))
W.save(z)
