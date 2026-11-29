"""Bangun portfolio.html (1 file, semua gambar tertanam). Jalankan: python3 build.py"""
import re,base64,mimetypes,os
d=os.path.dirname(os.path.abspath(__file__))
rd=lambda f:open(os.path.join(d,f),encoding='utf8').read()
def uri(m):
    p=m.group(1);t=mimetypes.guess_type(p)[0] or 'image/webp'
    return '"data:%s;base64,%s"'%(t,base64.b64encode(open(os.path.join(d,p),'rb').read()).decode())
data=re.sub(r'"(images/[^"]+)"',uri,rd('data.js'))
h=re.sub(r'src="(images/[^"]+)"',lambda m:'src='+uri(m),rd('index.html'))
css=re.sub(r'url\((images/[^)]+)\)',lambda m:'url("'+uri(re.match(r'"(.*)"','"'+m.group(1)+'"'))[1:-1]+'")',rd('style.css'))
h=h.replace('<link rel="stylesheet" href="style.css">','<style>\n'+css+'\n</style>')
h=h.replace('<script src="data.js"></script>','<script>\n'+data+'\n</script>').replace('<script src="script.js"></script>','<script>\n'+rd('script.js')+'\n</script>')
out=os.path.join(d,'..','portfolio-lanyard.html') if True else ''
open(os.path.abspath(out),'w',encoding='utf8').write(h)
print('ok',os.path.getsize(os.path.abspath(out))//1024,'KB')
