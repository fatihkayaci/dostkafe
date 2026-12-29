# Panoramalara ışık halesi ekler ve siteye koyar. Kaynaklar tek klasörde durur:
# python3 araclar/aim/paket.py <klasör>   (son.png taban.png y1.png y2.png kure.png ve yakın duvar: dt.png dy1.png dy2.png)
import sys,numpy as np
from PIL import Image,ImageFilter
A='public/assets/anasayfa/';K=sys.argv[1]+'/';ac=lambda p:Image.open(K+p).convert('RGB');sayi=lambda a:np.asarray(a,np.float32)/255
gor=lambda x:Image.fromarray((np.clip(x,0,1)*255+.5).astype('uint8'));kat=lambda x,h:1-(1-x)*(1-h)
def hale(p,k,t):
    W=p.shape[1];g=gor(p);return np.clip(sum(sayi(g.filter(ImageFilter.GaussianBlur(r*W/3000)))*a for r,a in k)*np.array(t,np.float32),0,1)
def yaz(x,ad,en,q):
    o=gor(x);o=o if o.width==en else o.resize((en,round(o.height*en/o.width)),3);o.save(A+ad+'.webp',quality=q,method=6)
def boya(x,m):   # harfler AgX'te soluyor, marka sarısına boyanır
    r=np.empty_like(x);r[...]=(1.,.77,.17);return x*(1-m[...,None])+r*m[...,None],r*m[...,None]
maske=lambda x:np.clip((x.min(2)-.22)/.16,0,1)
a=ac('son.png');b=ac('taban.png');W,H=a.size;k=(int(W*(.5-10.6/180)),int(H*(.5-15.6/114)),int(W*(.5+10.6/180)),int(H*(.5+.6/114)));a.paste(b.crop(k),k[:2])
x=sayi(a);hs=hale(np.clip(x-.62,0,1)/.38*x,[(10,.42),(40,.55),(130,.75)],(1,.78,.46));yaz(kat(x,hs),'aim-oda',3000,82);yaz(kat(x,hs),'aim-oda-dar',1700,80)
BOL=(-5.5,18.5)                                   # yakın duvarın alt ve üst açısı
def kes(h,yari,boyut):
    H,W=h.shape[:2];return sayi(gor(h).crop((round(W*(.5-yari/180)),round(H*(.5-BOL[1]/114)),round(W*(.5+yari/180)),round(H*(.5-BOL[0]/114)))).resize(boyut,3))
for y,d,ad,yari in(('y1.png','dy1.png','aim-tabela',29),('y2.png','dy2.png','aim-tabela-dar',14)):
    t=ac(y);x=sayi(t);H,W=x.shape[:2];m=np.zeros((H,W),np.float32);s=slice(int(H*.33),int(H*.52)),slice(int(W*.3),int(W*.7));m[s]=maske(x[s]);x,p=boya(x,m);h=hale(p,[(7,.30),(34,.42),(120,.70)],(1,.70,.22));yaz(kat(x,h),ad,W,82)
    u=ac(d);en=u.width;t=ac('dt.png');o=(t.width-en)//2;t=t.crop((o,0,o+en,t.height));u=u.resize(t.size)
    ust=kat(sayi(t),kes(hs,yari,t.size));alt=kat(boya(sayi(u),maske(sayi(u)))[0],kes(h,yari,t.size));yaz(np.concatenate([ust,alt]),ad.replace('tabela','duvar'),en,84)
Image.open(K+'kure.png').resize((256,256),3).save(A+'aim-hedef.webp',quality=90,method=6)
