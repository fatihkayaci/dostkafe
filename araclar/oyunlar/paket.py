# Dört oyun resmi ve Gold salonu: her birinin gece hâli ve şimşekle aydınlanmış hâli, bilgisayar (-b) ve telefon (-t) için.
# python3 araclar/oyunlar/paket.py <netlestir.py çıktısının klasörü>
import sys,numpy as np
from PIL import Image,ImageFilter
K=sys.argv[1]+'/';A='public/assets/anasayfa/'
# (ad, kaynak, telefonda görünecek yerin ortası, şimşeğin gücü)
for ad,k,mx,g in(('fps',K+'fps.png',.725,1.),('moba',K+'moba.png',.755,.9),('yaris',K+'yaris.png',.765,1.25),('spor',K+'spor.png',.66,1.15),('salon',A+'gold-yeni.webp',.66,.55)):
    a=Image.open(k).convert('RGB');W,H=a.size;e=H*.66;x=min(max(0,W*mx-e/2),W-e);t=a.crop((round(x),0,round(x+e),H))
    for q,n,en,ei in((a,'b',min(W,2200),1200),(t,'t',min(t.width,880),520)):
        q=q.resize((en,round(q.height*en/q.width)),3);q.save(A+f'gece-{ad}-{n}.webp',quality=80,method=6)
        if ad=='salon':continue   # içerisi: şimşek yok, ışıklar yanar
        s=q.resize((ei,round(q.height*ei/q.width)),3);v=np.asarray(s,np.float32)/255;h=np.asarray(s.filter(ImageFilter.GaussianBlur(ei/24)),np.float32)/255
        y=np.linspace(1,0,v.shape[0],dtype=np.float32)[:,None,None];ton=np.array([.80,.95,1.16],np.float32)
        v=1-(1-np.clip(v**.70*(1.25+.55*g)*ton,0,1))*(1-np.clip(h**.8*.35*g*ton,0,1))*(1-y**2*.30*g*ton*.8).clip(0,1);Image.fromarray((v.clip(0,1)*255).astype('uint8')).save(A+f'simsek-{ad}-{n}.webp',quality=62,method=6)
