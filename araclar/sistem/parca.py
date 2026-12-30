# Sistem sayfasının parçaları: ChatGPT'den gelen zeminsiz ikili resimleri tek tek ayırır, public/assets/anasayfa/sis-*.webp yazar.
# python3 araclar/sistem/parca.py <png klasörü>   (01-white-pc … 06-monitor-keyboard-mouse, dost-gold-kasa)
import sys
from PIL import Image
import numpy as np
from scipy import ndimage as nd
K,C=sys.argv[1],'public/assets/anasayfa/sis-'
# dosya: [(ad, [parçanın resimdeki kutusundan bir nokta (yüzde)...], en çok boy, tuval)]
L={'dost-gold-kasa':[('kasa-g',[(.25,.5)],860,(730,860)),('bos-g',[(.75,.5)],860,(730,860))],
 '01-white-pc':[('kasa-v',[(.25,.5)],860,(730,860)),('bos-v',[(.75,.5)],860,(730,860))],
 '02-graphics-cards':[('kart-g',[(.5,.3)],900,None),('kart-v',[(.5,.75)],1000,None)],
 '03-processors':[('islemci-g',[(.25,.5)],620,None),('islemci-v',[(.75,.5)],700,None)],
 '04-cpu-coolers':[('sogutma-g',[(.25,.5)],760,None),('sogutma-v',[(.6,.4)],860,None)],
 '05-ram-headset':[('bellek',[(.25,.4),(.25,.7)],760,None),('kulaklik',[(.8,.7)],780,None)],
 '06-monitor-keyboard-mouse':[('ekran',[(.25,.4)],744,None),('klavye',[(.72,.55),(.87,.75)],731,None)]}
for f,P in L.items():
    im=Image.open(f'{K}/{f}.png').convert('RGBA');a=np.asarray(im);l,n=nd.label(nd.binary_dilation(a[...,3]>8,iterations=2));H,W=l.shape
    for ad,N,enb,tuval in P:
        m=np.isin(l,[l[int(y*H),int(x*W)] for x,y in N]);assert not np.isin(0,[l[int(y*H),int(x*W)] for x,y in N]),(ad,'nokta boşta')
        b=a.copy();b[...,3]=np.where(m,b[...,3],0);o=Image.fromarray(b);o=o.crop(o.getbbox())
        if tuval:t=Image.new('RGBA',tuval);t.paste(o,((tuval[0]-o.width)//2,tuval[1]-o.height-4));o=t
        elif max(o.size)>enb:o.thumbnail((enb,enb),Image.LANCZOS)
        o.save(f'{C}{ad}.webp',quality=86,method=6,alpha_quality=92);print(ad,o.size)
