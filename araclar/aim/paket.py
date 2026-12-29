# Panoramaya ışık halesi ekler ve siteye koyar: python3 araclar/aim/paket.py <oda.png> <hedef.png>
import sys,numpy as np
from PIL import Image,ImageFilter
a=Image.open(sys.argv[1]).convert('RGB');W=a.width;x=np.asarray(a,np.float32)/255;p=np.clip(x-.62,0,1)/.38*x
def b(r):return np.asarray(Image.fromarray((p*255).clip(0,255).astype('uint8')).filter(ImageFilter.GaussianBlur(r*W/3000)),np.float32)/255
h=b(10)*.42+b(40)*.55+b(130)*.75;h*=np.array([1,.78,.46],np.float32);y=1-(1-x)*(1-np.clip(h,0,1));y=np.clip(y,0,1);o=Image.fromarray((y*255+.5).astype('uint8'))
A='public/assets/anasayfa/';o.save(A+'aim-oda.webp',quality=82,method=6);o.resize((1700,round(o.height*1700/W)),3).save(A+'aim-oda-dar.webp',quality=80,method=6);Image.open(sys.argv[2]).resize((256,256),3).save(A+'aim-hedef.webp',quality=90,method=6)
