# Yemek sayfasının resimleri: ChatGPT'nin siyah zeminde netleştirdiği fotoğraflardan (yemek-<id>.webp) zemini ayırır, yemeğin boyuna kırpar, saydam kaydeder.
# İlk beşinin aslı Fatih'in çektiği gerçek fotoğraflar (git geçmişinde duruyor); icecek ve atistirmalik ChatGPT ile üretildi.
# pip install opencv-python-headless; python3 araclar/tost/tabak.py araclar/tost  →  public/assets/anasayfa/sofra-<id>.webp
import sys,cv2,numpy as np
from PIL import Image
K=sys.argv[1].rstrip('/')+'/';A='public/assets/anasayfa/'
for ad in(sys.argv[2:] or('lezzet','sade','yumurtali','patatesli','patates','icecek','atistirmalik')):
    im=np.array(Image.open(K+f'yemek-{ad}.webp').convert('RGB'));H,W=im.shape[:2];p=im.max(2)
    # zemin: kenardan başlayıp yalnız siyahın içinden yayılan alan; yemeğin içindeki koyu yerler kalır
    n,L,st,_=cv2.connectedComponentsWithStats((p<20).astype(np.uint8),connectivity=4);kenar=set(np.unique(np.r_[L[0],L[-1],L[:,0],L[:,-1]]))-{0}
    z=np.isin(L,list(kenar)).astype(np.uint8);n,L,st,_=cv2.connectedComponentsWithStats(1-z)
    for q in range(1,n):
        if st[q,4]<900:z[L==q]=1
    z=cv2.dilate(z,np.ones((3,3)));m=np.clip(cv2.GaussianBlur(1-z.astype(np.float32),(0,0),1.1),0,1)
    y,x=np.where(m>.05);u,a,l,r=y.min(),y.max()+1,x.min(),x.max()+1;s=Image.fromarray(np.dstack([im,(m*255).astype(np.uint8)]),'RGBA').crop((l,u,r,a))
    s.save(A+f'sofra-{ad}.webp',quality=88,method=6);print(ad,s.size)
