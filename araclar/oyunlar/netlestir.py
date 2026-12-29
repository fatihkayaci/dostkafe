# Oyun resimlerini tam ekrana büyütür: python3 araclar/oyunlar/netlestir.py realesr-general-x4v3.pth (pip install torch spandrel). Çıktı: /tmp yerine çalışılan klasöre .png
import torch,sys,numpy as np,time
from spandrel import ModelLoader
from PIL import Image
torch.set_num_threads(2);import os;A=os.path.dirname(os.path.abspath(__file__))+'/'
m=ModelLoader().load_from_file(sys.argv[1]).eval();print(m.scale)
for ad,p in [(k,f'oyun-{k}.webp') for k in('fps','moba','yaris','spor')]:
    t=time.time();x=torch.from_numpy(np.asarray(Image.open(A+p).convert('RGB'),np.float32)/255).permute(2,0,1)[None];_,_,H,W=x.shape;s=m.scale;o=torch.zeros(1,3,H*s,W*s);T=256;P=16
    with torch.no_grad():
        for y in range(0,H,T):
            for k in range(0,W,T):
                y0,x0=max(0,y-P),max(0,k-P);y1,x1=min(H,y+T+P),min(W,k+T+P);r=m(x[...,y0:y1,x0:x1]);yy,xx=min(H,y+T),min(W,k+T);o[...,y*s:yy*s,k*s:xx*s]=r[...,(y-y0)*s:(yy-y0)*s,(k-x0)*s:(xx-x0)*s]
    a=Image.fromarray((o[0].permute(1,2,0).clamp(0,1).numpy()*255+.5).astype('uint8'));a=a.resize((2400,round(a.height*2400/a.width)),3);a.save(f'{ad}.png');print(ad,a.size,round(time.time()-t),flush=True)
