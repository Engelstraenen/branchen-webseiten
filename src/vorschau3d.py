"""Baut die 3D-Vorschau (nur Halle + Suite, ohne Platzhalterfotos) nach <ziel>. Aufruf: vorschau3d.py <ziel> <version>"""
import json,pathlib,shutil,subprocess,sys
w=pathlib.Path(__file__).parent.parent; ziel=pathlib.Path(sys.argv[1]).resolve(); V=sys.argv[2]; bilder=w/'src/raum/standbild'
def tausch(p,paare):
    t=p.read_text()
    for a,b in paare:
        assert a in t,(p.name,a); t=t.replace(a,b)
    p.write_text(t)
shutil.copytree(w,ziel,ignore=shutil.ignore_patterns('.git','raum/node_modules','node_modules','img','film','blender','aus'),dirs_exist_ok=True)
img=ziel/'site/assets/img'; img.mkdir(parents=True,exist_ok=True)
for b in bilder.glob('*.webp'): shutil.copy(b,img)
j=ziel/'src/inhalt.json'; I=json.loads(j.read_text()); I['kapitel']=[k for k in I['kapitel'] if k['id'] in('halle','suite')]; I['titel']='SORGIVA. 3D-Vorschau Halle und Suite'; j.write_text(json.dumps(I,ensure_ascii=False))
tausch(ziel/'src/build.py',[('href="#klippe"','href="#halle"'),('("suiten","Suiten"),("hoehle","Höhle"),("tafel","Tafel"),("anreise","Anreise")','("suiten","Suiten"),')])
subprocess.run([sys.executable,'src/build.py',V],cwd=ziel,check=True)
for n in('hoehle','tafel','anreise'): (ziel/f'site/{n}.html').unlink()
(ziel/'site/assets/css/style.css').open('a').write('\n#halle h1{font-size:clamp(38px,5.2vw,92px);max-width:13ch}\n')
(ziel/'site/.nojekyll').touch()
