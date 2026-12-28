"""Schriften (SIL OFL) festsetzen und als woff2-Teilmenge ablegen"""
import os
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools import subset
Q=os.path.expanduser('~/Library/CloudStorage/Dropbox-FAVELAClothing/CLAUDE/Projekte/BRANCHEN-WEBSEITEN/24-DISKOTHEK-RUSH-HOUR/logo-neu/fonts/'); Z=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../web/schrift/')
U=list(range(32,127))+[0xa0,0xc4,0xd6,0xdc,0xe4,0xf6,0xfc,0xdf,0x2013,0x2014,0x201e,0x201c,0x2026,0x2019,0xb7,0xb2,0xb3,0xd7,0x20ac,0xa7,0xab,0xbb,0x2190,0x2192]
for n,d,a in (('archivo-breit','Archivo.ttf',dict(wdth=125,wght=900)),('archivo-text','Archivo.ttf',dict(wdth=112,wght=560)),('bricolage-gross','BricolageGrotesque.ttf',dict(opsz=96,wdth=100,wght=800)),('bricolage-text','BricolageGrotesque.ttf',dict(opsz=20,wdth=100,wght=560)),('unbounded-gross','Unbounded.ttf',dict(wght=900)),('unbounded-text','Unbounded.ttf',dict(wght=450))):
    f=TTFont(Q+d); print(n,[(x.axisTag,x.minValue,x.maxValue) for x in f['fvar'].axes], [r.toUnicode()[:90] for r in f['name'].names if r.nameID in (13,)][:1]); f=instancer.instantiateVariableFont(f,a)
    o=subset.Options(); o.flavor='woff2'; o.layout_features=['kern','liga','calt','ccmp','mark','mkmk','locl']; s=subset.Subsetter(o); s.populate(unicodes=U); s.subset(f); f.flavor='woff2'; f.save(Z+n+'.woff2'); print(os.path.getsize(Z+n+'.woff2')//1024,'KB')
