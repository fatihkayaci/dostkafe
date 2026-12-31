# Kablonun içi: duvarı 1 ve 0'lardan tünel. public/assets/anasayfa/alt-rakam.webp (rakamlar) ve alt-nabiz.webp (ışığın açtığı yollar) yazar.
# python3 araclar/sistem/rakam.py <Sofia Sans Extra Condensed 800 .ttf>
# Desen log-kutupsaldır: 1/RT kat büyütülünce kendisiyle çakışır, iç içe dizilince ek yeri görünmez. RT sistem-alt.js ile aynı olmalı.
import sys,cv2
import numpy as np
from PIL import Image,ImageDraw,ImageFont
RT,SUT,SIRA=.4,44,5              # bir katın küçülmesi, çevredeki sütun, bir kattaki sıra
C='public/assets/anasayfa/alt-';R=np.random.default_rng(10)
P=np.log(1/RT);CW,CH=96,int(round(96*(P/SIRA)/(2*np.pi/SUT)))
W,H=SUT*CW,SIRA*CH;f=ImageFont.truetype(sys.argv[1],int(CH*.86))
rk=np.zeros((H,W),np.float32)
for s in range(SUT):
    im=Image.new('L',(CW,H*3));d=ImageDraw.Draw(im);kay=R.random()*CH
    par=[(R.choice(['0','1']),0 if R.random()<.08 else .68+.32*R.random()) for _ in range(SIRA)]
    for t in range(-1,SIRA*3+1):
        r,p=par[t%SIRA]
        if p:d.text((CW/2,t*CH+kay+CH/2),r,font=f,fill=int(255*p),anchor='mm')
    rk[:,s*CW:(s+1)*CW]=np.asarray(im,np.float32)[H:2*H]/255
def kutup(tex,N,sup=2):
    # doku (yukarı: tünelin dibi) -> N x N kare, ortası tünelin ucu
    h,w=tex.shape;n=N*sup;y,x=np.mgrid[:n,:n].astype(np.float32);x=(x-n/2+.5)/n;y=(y-n/2+.5)/n
    r=np.hypot(x,y);th=(np.arctan2(y,x)/(2*np.pi))%1;v=(np.log(np.maximum(r,1e-5)/.5)/P)%1
    dol=np.pad(tex,((4,4),(4,4)),mode='wrap');o=cv2.remap(dol,(th*w+3.5).astype(np.float32),(v*h+3.5).astype(np.float32),cv2.INTER_LINEAR)
    return cv2.resize(o,(N,N),interpolation=cv2.INTER_AREA),cv2.resize(r,(N,N),interpolation=cv2.INTER_AREA)
N=1800;a,r=kutup(rk,N)
hale=np.clip(cv2.GaussianBlur(a,(0,0),7)*.95,0,1)
pen=np.clip((r-.5*RT*.62)/(.5*RT*.38),0,1)*np.clip((.5-r)/.07,0,1)       # her kat yalnız kendi halkasını çizer
ic=np.clip(a,0,1);al=np.clip(ic+hale*(1-ic),0,1)*pen
ren=np.array([255,150,20],np.float32)*(1-ic[...,None])+np.array([255,214,96],np.float32)*ic[...,None]
Image.fromarray(np.dstack([ren,al*255]).clip(0,255).astype('uint8')).save(C+'rakam.webp',quality=78,method=6,alpha_quality=80)
# ışık yolları: karanlık örtü, içinde rastgele sütunlarda ince uzun açıklıklar; örtü küçüldükçe ışık salona doğru akar
nw=np.zeros((400,SUT*16),np.float32);yy=np.arange(400)/400
for s in range(SUT):
    if R.random()<.12:continue
    b=R.random();u=.3+.3*R.random();t=(yy-b)%1                              # baş merkeze bakar, kuyruk dışa uzar
    nw[:,s*16:(s+1)*16]=np.where(t<.035,t/.035,np.clip(1-(t-.035)/u,0,1)**1.3)[:,None]*(.6+.4*R.random())
a2,_=kutup(nw,1200,1);ort=(1-cv2.GaussianBlur(a2,(0,0),1.6))*255
Image.fromarray(np.dstack([np.full((1200,1200,3),(7,4,2),np.uint8),ort.clip(0,255).astype('uint8')])).save(C+'nabiz.webp',quality=60,method=6,alpha_quality=70)
