# Sistem sayfasının alt sahneleri: ChatGPT resimlerinden public/assets/anasayfa/alt-*.webp yazar.
# python3 araclar/sistem/alt.py <klasör>   içinde kablo.png kablosuz.png masa-g.png masa-v.png ps.png tunel.png (1536x1024)
import sys
from PIL import Image,ImageFilter
import numpy as np
K,C=sys.argv[1],'public/assets/anasayfa/alt-'
ac=lambda f:Image.open(f'{K}/{f}.png').convert('RGB')
def yaz(im,ad,q=84):im.save(f'{C}{ad}.webp',quality=q,method=6);print(ad,im.size)
yaz(ac('kablo'),'kablo');yaz(ac('kablosuz'),'kablosuz',78);yaz(ac('ps'),'ps')
# kablonun içi: ortası boş halka; iç içe dizilince sonsuz tünel olur (sistem-alt.js tunel)
t=ac('tunel');W,H=t.size;y,x=np.mgrid[:H,:W];d=np.hypot(x-W/2+.5,y-H/2+.5)/H;al=np.clip((d-.028)/.02,0,1)*np.clip((.5-d)/.17,0,1)**.8;yaz(Image.fromarray(np.dstack([np.asarray(t),(al*255).astype('uint8')])),'tunel',80)
for t in 'gv':
    im=ac(f'masa-{t}');yaz(im,f'masa-{t}')
    # sönük hali: ışıklar kapalı, yalnız biçimler seçilir
    a=np.asarray(im).astype(float);p=a.max(-1,keepdims=True);b=a*.2*np.clip(1.25-p/255,.3,1);yaz(Image.fromarray(b.clip(0,255).astype('uint8')).filter(ImageFilter.GaussianBlur(.6)),f'masa-{t}0',60)
