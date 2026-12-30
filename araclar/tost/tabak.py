# Yemek sayfasının resimleri: beyaz duvar önündeki gerçek fotoğraflardan yemeği ayırır, zeminsiz (saydam) kaydeder.
# pip install opencv-python-headless; python3 araclar/tost/tabak.py araclar/tost  →  public/assets/anasayfa/tabak-<id>.webp
import sys,cv2,numpy as np
from PIL import Image
K=sys.argv[1].rstrip('/')+'/';A='public/assets/anasayfa/'
# kenar yumuşatma payı (sol, üst, sağ, alt) ve renk düzeltme (kırmızı, yeşil, mavi)
AYAR={'lezzet':((.10,.10,.10,.16),(1.05,.98,.90)),'sade':((.08,.12,.20,.14),(1.02,.97,.92)),'yumurtali':((.10,.02,.10,.10),(1.0,1.02,.96)),'patatesli':((.08,.10,.10,.14),(1.10,1.02,.92)),'patates':((.12,.02,.10,.12),(1.10,.97,.92))}
def ayir(im):
    H,W=im.shape[:2];lab=cv2.cvtColor(im,cv2.COLOR_BGR2LAB).astype(int);hsv=cv2.cvtColor(im,cv2.COLOR_BGR2HSV).astype(int);s,v=hsv[...,1],hsv[...,2];b=lab[...,2]-128
    arka=((s<58)&(v>120))|((s<70)&(v<95)&(b<14)) # duvar ve tepsi
    m=np.full((H,W),cv2.GC_PR_FGD,np.uint8);m[arka]=cv2.GC_PR_BGD
    n,L,st,_=cv2.connectedComponentsWithStats(cv2.morphologyEx(arka.astype(np.uint8),cv2.MORPH_OPEN,np.ones((5,5))),connectivity=4)
    for q in set(np.unique(np.r_[L[0],L[:,0],L[:,-1],L[-1]]))-{0}:
        if st[q,4]>1500:m[L==q]=cv2.GC_BGD
    m[(s>120)&(v>80)&(b>18)]=cv2.GC_FGD
    cv2.grabCut(im,m,None,np.zeros((1,65)),np.zeros((1,65)),6,cv2.GC_INIT_WITH_MASK)
    f=((m==1)|(m==3)).astype(np.uint8)
    for t in(cv2.MORPH_CLOSE,cv2.MORPH_OPEN):f=cv2.morphologyEx(f,t,np.ones((7,7)))
    n,L,st,_=cv2.connectedComponentsWithStats(f);o=np.zeros_like(f)
    for q in range(1,n):
        if st[q,4]>4000:o[L==q]=1
    return cv2.erode(o,np.ones((5,5)))
for ad,((l,u,r,a),renk) in AYAR.items():
    im=cv2.imread(K+f'yemek-{ad}.webp');o=ayir(im);H,W=o.shape;x=np.linspace(0,1,W,dtype=np.float32)[None];y=np.linspace(0,1,H,dtype=np.float32)[:,None];yum=lambda t:(lambda t:t*t*(3-2*t))(np.clip(t,0,1))
    m=cv2.GaussianBlur(o.astype(np.float32),(0,0),1.5)*yum(x/l)*yum((1-x)/r)*yum(y/u)*yum((1-y)/a)
    m*=yum((1-(np.abs(x*2-1)**3.4+np.abs(y*2-1)**3.4)**(1/3.4))/.16) # köşeler yuvarlak söner, fotoğrafın dikdörtgeni belli olmaz
    g=im[...,::-1].astype(np.float32)/255*np.array(renk,np.float32);g=np.clip(g,0,1);g=g+(g*g*(3-2*g)-g)*.55 # biraz karşıtlık
    Image.fromarray(np.dstack([np.clip(g,0,1)*255,m*255]).astype(np.uint8),'RGBA').save(A+f'tabak-{ad}.webp',quality=84,method=6)
