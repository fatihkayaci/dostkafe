# matlar + geometri -> katman.npz
import sys;sys.path.insert(0,'/root/w/sf2')
from mat import *
def temiz(a,xmin,dil=0):
    b=(a>.35).astype('u1');b[:,:xmin]=0;b=cv2.morphologyEx(b,cv2.MORPH_OPEN,np.ones((9,9)));n,l,st,_=cv2.connectedComponentsWithStats(b)
    m=(l==1+st[1:,4].argmax()).astype('u1');m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,cv2.getStructuringElement(2,(23,23)));return m
def hood(m):
    y=np.where(m.any(1))[0][0];x=np.where(m[y+10:y+70])[1];return x.mean(),float(y)
E_,EM,EH={}, {}, {}
for i in range(118,143):
    r=rO(i);a,c=mat(r);m=np.maximum(a,c if c.max()>.5 and (c>.5).sum()>.5*(a>.5).sum() else 0);xm=95 if i<128 else 60 if False else 95
    m=temiz(m,xm);E_[i]=r;EM[i]=m;EH[i]=hood(m)
G_,GM,GH={}, {}, {}
for j in range(164,193):
    r=rN(j);b=r.copy();h=int(395*2.5);b=b[:h-20];a,c=mat(b);m=np.zeros(r.shape[:2],'f4');m[:h-20]=np.maximum(a,c*.9);m=temiz(m,215)
    G_[j]=r;GM[j]=m;GH[j]=hood(m)
np.savez('katman.npz',E=np.stack([E_[i] for i in E_]),EM=np.stack([EM[i] for i in E_]),EH=np.array([EH[i] for i in E_]),G=np.stack([G_[j] for j in G_]),GM=np.stack([GM[j] for j in G_]),GH=np.array([GH[j] for j in G_]))
print(np.round([EH[i] for i in E_]).astype(int).tolist());print(np.round([GH[i] for i in G_]).astype(int).tolist())
v=lambda r,m:(r*m[...,None]+np.full_like(r,(60,160,60))*(1-m[...,None])).astype('u1')
cv2.imwrite('mat2.jpg',cv2.resize(np.vstack([np.hstack([v(E_[i],EM[i]) for i in(118,122,126,130,133,136,139,142)]),np.hstack([v(G_[j],GM[j]) for j in(164,168,172,176,180,184,188,192)])]),None,fx=.36,fy=.36,interpolation=cv2.INTER_AREA))
