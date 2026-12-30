# Sistem girişinin katmanları: ChatGPT'den gelen zeminsiz resimleri (01-background … 10-glass-screws) parçalara ayırır, public/assets/anasayfa/pat-*.webp yazar.
# python3 araclar/sistem/parca.py <png klasörü>. -g Gold (turuncu ışık), -v VIP (mavi ışık). Ortak parçaların mavisi buradaki mavi() ile yapılır.
import sys
from PIL import Image,ImageFilter
import numpy as np
from scipy import ndimage as nd
K,C=sys.argv[1],'public/assets/anasayfa/pat-'
def ac(f):
    a=np.asarray(Image.open(f'{K}/{f}.png').convert('RGBA'));l,_=nd.label(nd.binary_dilation(a[...,3]>8,iterations=2));return a,l
def al(a,l,N):
    H,W=l.shape;L=[l[y,x] for x,y in N];assert all(L),N;b=a.copy();b[...,3]=np.where(np.isin(l,L),b[...,3],0);o=Image.fromarray(b);return o.crop(o.getbbox())
def mavi(im,sinir=38):
    a=np.asarray(im.convert('RGBA')).astype(float)/255;r,g,b=a[...,0],a[...,1],a[...,2];M=a[...,:3].max(-1);m=a[...,:3].min(-1);d=M-m+1e-6
    h=np.where(M==r,(60*(g-b)/d)%360,np.where(M==g,60*(b-r)/d+120,60*(r-g)/d+240));s=d/(M+1e-6);w=np.clip((sinir+8-np.where(h>340,h-360,h))/8,0,1)*np.clip((s-.15)/.2,0,1)*(np.where(h>340,h-360,h)<sinir+8)
    # turuncu -> buz mavisi: parlaklık aynı, kızılın yerini mavi alır
    t=np.stack([m*.9+.08*M,m+(M-m)*.62,np.minimum(1,M*1.05)],-1);o=a.copy();o[...,:3]=a[...,:3]*(1-w[...,None])+t*w[...,None];return Image.fromarray((o*255).clip(0,255).astype('uint8'))
def yaz(im,ad,en=0,q=86):
    if en and im.width>en:im=im.resize((en,round(im.height*en/im.width)),Image.LANCZOS)
    im.save(f'{C}{ad}.webp',quality=q,method=6);print(ad,im.size)
z=Image.open(f'{K}/01-background.png').convert('RGB');yaz(z,'zemin-g',q=80);r,g,b=(np.asarray(z).astype(float)[...,i] for i in range(3));yaz(Image.fromarray(np.stack([b,r*.32+g*.68,np.maximum(r,b)],-1).clip(0,255).astype('uint8')),'zemin-v',q=80)
for f,t,don in(('02-black-cases','g',0),('03-white-cases','v',-6)):
    a,l=ac(f)
    for ad,x in(('kasa',400),('bos',1130)):
        o=al(a,l,[(x,500)]);o=o.rotate(don,Image.BICUBIC,expand=True) if don else o;o=o.crop(o.getbbox());T=Image.new('RGBA',(840,900));k=min(836/o.width,896/o.height,1);o=o.resize((round(o.width*k),round(o.height*k)),Image.LANCZOS);T.paste(o,((840-o.width)//2,(900-o.height)//2));yaz(T,f'{ad}-{t}')
for f,t in(('04-dual-gpu','g'),('05-triple-gpu','v')):a,l=ac(f);yaz(al(a,l,[(768,520)]),f'kart-{t}',1300)
a,l=ac('06-coolers');yaz(al(a,l,[(350,450)]),'sogutma-g');yaz(al(a,l,[(1000,350)]),'sogutma-v')
a,l=ac('07-cpus');yaz(al(a,l,[(400,520)]),'islemci-g',560);yaz(al(a,l,[(1130,520)]),'islemci-v',560)
a,l=ac('08-ram-headset');b=al(a,l,[(420,290),(420,670)]);k=al(a,l,[(1250,700)])
c,m=ac('09-peripherals');e=al(c,m,[(430,400)]);kl=al(c,m,[(1170,380)]);mo=al(c,m,[(1030,800)]);T=Image.new('RGBA',(1010,700));T.paste(mo,(0,298));T.alpha_composite(kl,(1010-kl.width,0))
for ad,im in(('bellek',b),('kulaklik',k),('ekran',e),('klavye',T)):yaz(im,ad+'-g');yaz(mavi(im,33),ad+'-v')
# cam kırıkları ve vidalar: ışık rengi nötr, 1-7 uzakta, 8-12 merceğin dibinde ve bulanık
a,l=ac('10-glass-screws');S=[(250,180),(750,170),(1340,170),(300,460),(1340,460),(1020,690),(470,890),(700,900),(160,900),(735,450),(300,690),(1100,900)]
for n,p in enumerate(S,1):
    yy,xx=np.nonzero(l);i=np.argmin((yy-p[1])**2+(xx-p[0])**2);o=al(a,l,[(xx[i],yy[i])]);q=np.asarray(o).astype(float);gri=q[...,:3].mean(-1,keepdims=True);q[...,:3]=gri+(q[...,:3]-gri)*.35;vida=p in((470,890),(700,900),(160,900),(1100,900));q[...,3]=np.minimum(255,q[...,3]*1.25)*(1 if vida else np.clip((gri[...,0]-95)/125,.12,1));q[...,:3]=q[...,:3] if vida else np.minimum(255,q[...,:3]*1.15);o=Image.fromarray(q.clip(0,255).astype('uint8'))
    if n>=8:
        o=o.resize((420,round(o.height*420/o.width)),Image.LANCZOS);T=Image.new('RGBA',(o.width+80,o.height+80));T.paste(o,(40,40));o=T.filter(ImageFilter.GaussianBlur(9))
    yaz(o,f'cam-{n}',q=80)
