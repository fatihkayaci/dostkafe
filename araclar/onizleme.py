# Sitenin sohbette gezilen önizlemesi (https://claude.ai/artifact/YVtkHpVU9qk1HMNrJuXuda): bütün sayfalar tek klasörde, yollar göreli.
# npm run build && python3 araclar/onizleme.py <çıktı klasörü> [ilk açılacak sayfa, ör. oyunlar]
import re,shutil,sys,pathlib
D=pathlib.Path(__file__).resolve().parent.parent/'dist';O=pathlib.Path(sys.argv[1]);ILK=sys.argv[2] if len(sys.argv)>2 else ''
shutil.rmtree(O,ignore_errors=True);O.mkdir(parents=True)
S={}
for f in D.rglob('*.html'):
    y=f.relative_to(D).as_posix();u='/'+re.sub(r'/?index\.html$|\.html$','',y)
    if u in('/hakkimizda','/iletisim'):continue # ana sayfaya yönlenen boş sayfalar
    S[u]='index.html' if u=='/' else u[1:].replace('/','-')+'.html'
def link(m):
    u,h=(m[2].split('#')+[''])[:2];u=u.rstrip('/') or '/'
    return f'{m[1]}="{S[u]}{"#"+h if h else ""}"' if u in S else m[0]
def duz(t):return re.sub(r'/(?:_astro|assets(?:/[a-z0-9_-]+)*)/(?=[A-Za-z0-9_.${-]|["\'`])','',t)
metin=''
for u,ad in S.items():
    h=duz((D/(u[1:]+'/index.html' if u!='/' and (D/u[1:]/'index.html').exists() else 'index.html' if u=='/' else u[1:]+'.html')).read_text())
    h=re.sub(r'<link rel="(?:icon|canonical|apple-touch-icon|manifest|sitemap)"[^>]*>|<meta (?:property="og:|name="twitter:)[^>]*>|<script type="application/ld\+json">.*?</script>','',h,flags=re.S)
    h=re.sub(r'(href)="(/[^"]*)"',link,h)
    if u=='/':
        h=re.sub(r'<title>.*?</title>','<title>Dost internet kafe, film açılışı</title><meta name="claude:search" content="Dost internet kafe sitesinin önizlemesi. Kaydırdıkça ilerleyen film: kapı açılışı, VIP oda, Gold salon, 3D salon maketi, tost, yağmurlu gecede dükkan. Oyunlar sayfasında kırılan cam ve oynanan aim çalışma alanı var; Yazılım, Kafe, Projeler ve Blog sayfaları da içinde.">',h,count=1)
        if ILK:h=h.replace('<script type="module"',f'<script>if(!location.hash)history.replaceState(null,"","#{ILK}")</script><script type="module"',1)
    (O/ad).write_text(h);metin+=h
for f in (D/'_astro').iterdir():
    if f.suffix in('.css','.js'):t=duz(f.read_text());(O/f.name).write_text(t);metin+=t
    else:shutil.copy(f,O/f.name)
HEP=r'(cikis5-|inis3-|sokak5-|kapi-film|acilis-tel|su-tel|tost-|aim-|u-)'
for f in sorted((D/'assets').rglob('*'),key=lambda f:(f.parent.name!='anasayfa',str(f))):
    if f.is_file() and (f.name in metin or re.match(HEP,f.name)):
        if (O/f.name).exists():continue # aynı adlısı anasayfa/ içinde, öbürü kullanılmıyor
        shutil.copy(f,O/f.name)
print(len(list(O.iterdir())),'dosya',sum(f.stat().st_size for f in O.iterdir())>>20,'MB')
