import cv2,numpy as np
from PIL import Image
C=np.load('C.npy',mmap_mode='r')
D=np.array(Image.open('/home/claude/dostkafe/public/assets/anasayfa/alt-gece2.webp').convert('RGB'))[...,::-1]
N=cv2.warpPerspective(D,np.linalg.inv(np.load('Hgece.npy')),(870,1200),flags=cv2.INTER_CUBIC);cv2.imwrite('N.png',N)
Y=600;F=np.clip(np.stack([C[i][Y:] for i in range(0,106,4)]+[N[Y:]]),0,255).astype('u1')
s=F.astype('i2').sum(3);n=(s>12).sum(0);o=np.argsort(s,axis=0)
def pct(p):
    k=np.clip((len(F)-1-((1-p)*n)).astype(int),0,len(F)-1);r=np.zeros(F.shape[1:],'f4')
    for d in(-1,0,1):
        a=np.take_along_axis(o,np.clip(k+d,0,len(F)-1)[None],0);r+=np.take_along_axis(F,a[...,None],0)[0]/3.
    return r
B=pct(.85);np.save('B0.npy',B)
v=lambda a:np.clip(a[...].astype('f4')*1.3,0,255)[:,:720]
g=lambda i:np.clip(C[i-120][Y:],0,255)
cv2.imwrite('b/bg.jpg',np.vstack([np.hstack([v(B),v(N[Y:])]),np.hstack([v(g(122)),v(g(130))])]).astype('u1'))
