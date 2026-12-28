import cv2,numpy as np
from PIL import Image
I=cv2.imread('butun.png');P='/home/claude/dostkafe/public/assets/anasayfa/tost-'
for n,(y0,y1) in dict(ekmek=(77,284),kasar=(349,544),sucuk=(697,891),yumurta=(945,1131),patates=(1282,1487),alt=(1529,1697)).items():
    y0-=12;y1+=12;c=I[y0:y1].astype('f4');g=cv2.GaussianBlur(c.max(2),(0,0),.8)
    m=(g<30).astype('u1');mm=np.pad(m,1,constant_values=1);_,lab=cv2.connectedComponents(mm,connectivity=4);bg=(lab==lab[0,0])[1:-1,1:-1]
    if n=='patates':
        k,l,st,_=cv2.connectedComponentsWithStats(((g<16)&~bg).astype('u1'))
        for i in range(1,k):
            if st[i,4]>60:bg|=l==i
    k,l,st,_=cv2.connectedComponentsWithStats((~bg).astype('u1'));s=(l==1+st[1:,4].argmax()).astype('f4')
    a=np.clip((cv2.GaussianBlur(cv2.erode(s,np.ones((2,2))),(0,0),1.)-.32)/.5,0,1)
    ic=cv2.erode(s.astype('u1'),np.ones((5,5))).astype('f4')[...,None];bl=cv2.GaussianBlur(c*ic,(0,0),4)/(cv2.GaussianBlur(ic[...,0],(0,0),4)[...,None]+1e-3);w=np.clip(cv2.GaussianBlur(ic[...,0],(0,0),1.5),0,1)[...,None];c=c*w+np.maximum(c,bl*.8)*(1-w)
    xs=np.where(a.max(0)>.1)[0];x0,x1=max(0,xs.min()-4),xs.max()+5;ys=np.where(a.max(1)>.1)[0];q0,q1=max(0,ys.min()-4),ys.max()+5
    o=np.dstack([np.clip(c[q0:q1,x0:x1],0,255),a[q0:q1,x0:x1]*255]).astype('u1');Image.fromarray(o[...,[2,1,0,3]]).save(P+n+'.webp','WEBP',quality=84,method=6);print(n,o.shape,(x0+x1)/2)
def ist(L):
    t=np.zeros((640,1040,3),'f4')+np.float32([14,22,48]);y=500
    for n,st in L:
        q=np.asarray(Image.open(P+n+'.webp')).astype('f4');y-=st;h,w=q.shape[:2];yy=int(y-h/2);xx=520-w//2;a=q[...,3:]/255
        sh=cv2.GaussianBlur(q[...,3],(0,0),16)[...,None]/255*.55;M=np.float32([[1,0,0],[0,1,0]]);t[yy+14:yy+14+h,xx:xx+w]*=1-sh;t[yy:yy+h,xx:xx+w]=t[yy:yy+h,xx:xx+w]*(1-a)+q[...,2::-1]*a
    return t
A=[ist([('alt',0),('patates',50),('yumurta',42),('sucuk',36),('kasar',40),('ekmek',34)]),ist([('alt',0),('sucuk',40),('kasar',40),('ekmek',34)]),ist([('alt',0),('sucuk',40),('yumurta',36),('kasar',36),('ekmek',34)]),ist([('alt',0),('patates',50),('kasar',46),('ekmek',34)])]
cv2.imwrite('/root/w/b/kapali.jpg',np.vstack([np.hstack(A[:2]),np.hstack(A[2:])]).astype('u1'))
