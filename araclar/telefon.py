# Telefon için dik kare paketleri: python3 araclar/telefon.py
# Bilgisayarın geniş karelerinden (cikis5, inis3, sokak5) telefonda görünen dik parçayı keser; -t1..-t4.json ve src/scripts/telefon-veri.js yazar.
# t1 her 8 kareden biri (önceden iner, hiç boş ekran kalmaz), t2 ve t3 araları, t4 kalanlar
import json,re,base64,io,pathlib
from PIL import Image
K=pathlib.Path(__file__).resolve().parent.parent;D=K/'public/assets/anasayfa'
PARCA=[lambda i:i%8==0,lambda i:i%8==4,lambda i:i%4==2,lambda i:i%2==1]
def oku(ad,n):
    B=[None]*n
    for q,m in(('a',0),('b',2),('c',1),('d',3)):
        for k,x in enumerate(json.loads((D/f'{ad}-{q}.json').read_text())):B[m+k*4]=base64.b64decode(x)
    return B
yum=lambda t:t*t*(3-2*t)
def yol(P,i):
    for(a,A),(b,B)in zip(P,P[1:]):
        if i<=b:return A+(B-A)*yum((i-a)/(b-a))
    return P[-1][1]
v=(K/'src/scripts/inis-veri.js').read_text();KOSE=json.loads(re.search(r'KOSE=(\[\[.*?\]\])',v)[1])
def paket(ad,n,en,orta,tam,kalite,atla=()):
    B=oku(ad,n);sol=[];C=[]
    for i in range(n):
        a=Image.open(io.BytesIO(B[i])).convert('RGB');W,H=a.size;s=-1
        if i in atla:C.append(None);sol.append(-1);continue
        if tam(i):a=a.resize((1000,round(1000*H/W)),Image.LANCZOS)
        else:s=round(max(0,min(1-en,orta(i)-en/2))*W);a=a.crop((s,0,s+round(en*W),H));s=round(s/W,4)
        o=io.BytesIO();a.save(o,'WEBP',quality=kalite,method=6);C.append(o.getvalue());sol.append(s)
    for t,f in enumerate(PARCA,1):(D/f'{ad}-t{t}.json').write_text(json.dumps([base64.b64encode(C[i]).decode()if C[i]else''for i in range(n)if f(i)],separators=(',',':')))
    print(ad,sum(len(c or'')for c in C)//1024,'KB',[(D/f'{ad}-t{t}.json').stat().st_size//1024 for t in(1,2,3,4)]);return{'en':en,'sol':sol}
CTAM=122
V={'CT':paket('cikis5',144,.38,lambda i:yol([(0,.572),(40,.56),(72,.5),(100,.53),(CTAM,.62)],i),lambda i:i>=CTAM,66),
   'IT':paket('inis3',104,.38,lambda i:sum(KOSE[i][::2])/400,lambda i:i<10,66),
   'KT':paket('sokak5',226,.52,lambda i:yol([(0,.565),(60,.55),(120,.52),(178,.49),(225,.48255)],i),lambda i:False,48,(225,))}
(K/'src/scripts/telefon-veri.js').write_text('// Telefonun dik kareleri (araclar/telefon.py üretir). en: kesilen parçanın genişliği, sol: her karede parçanın sol kenarı (-1: kare bütün)\nexport const CTAM=%d,'%CTAM+','.join(f'{k}={json.dumps(q,separators=(",",":"))}'for k,q in V.items())+';\n')
