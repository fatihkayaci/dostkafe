# Dört oyun resminin şimşekle aydınlanmış hâli: cam-<ad>.webp ve küçüğü cam-<ad>-k.webp (kırık cam, components/KirikCam.astro)
# python3 araclar/oyunlar/paket.py <netlestir.py çıktısının klasörü>
import sys,numpy as np
from PIL import Image,ImageFilter
K=sys.argv[1]+'/';A='public/assets/anasayfa/'
# (ad, kaynak, şimşeğin gücü)
for ad,k,g in(('fps',K+'fps.png',1.),('moba',K+'moba.png',.9),('yaris',K+'yaris.png',1.25),('spor',K+'spor.png',1.15)):
    q=Image.open(k).convert('RGB');en=min(q.width,1800);q=q.resize((en,round(q.height*en/q.width)),3)
    v=np.asarray(q,np.float32)/255;h=np.asarray(q.filter(ImageFilter.GaussianBlur(en/24)),np.float32)/255
    y=np.linspace(1,0,v.shape[0],dtype=np.float32)[:,None,None];ton=np.array([.80,.95,1.16],np.float32)
    v=1-(1-np.clip(v**.70*(1.25+.55*g)*ton,0,1))*(1-np.clip(h**.8*.35*g*ton,0,1))*(1-y**2*.30*g*ton*.8).clip(0,1);o=Image.fromarray((v.clip(0,1)*255).astype('uint8'))
    o.save(A+f'cam-{ad}.webp',quality=72,method=6);o.resize((1000,round(o.height*1000/en)),3).save(A+f'cam-{ad}-k.webp',quality=70,method=6)
