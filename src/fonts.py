import re,urllib.request as u
UA={'User-Agent':'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/130 Safari/537.36'}
c=u.urlopen(u.Request('https://fonts.googleapis.com/css2?family=Libre+Caslon+Display&family=Instrument+Sans:wght@400..600&display=swap',headers=UA)).read().decode();css=''
for sub,b in re.findall(r'/\* ([\w-]+) \*/\s*(@font-face \{.*?\})',c,re.S):
    if sub in('latin','latin-ext'):
        f=re.search(r"family: '(.*?)'",b).group(1).replace(' ','').lower()+'-'+sub+'.woff2'
        open('site/assets/fonts/'+f,'wb').write(u.urlopen(re.search(r'url\((.*?)\)',b).group(1)).read());css+=re.sub(r'url\(.*?\)',f'url(../fonts/{f})',b)+'\n'
open('site/assets/css/fonts.css','w').write(css)
