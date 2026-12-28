import sys;sys.path.insert(0,'/root/w')
from bacak import *
import json,base64,io,os
from PIL import Image
P='/home/claude/dostkafe/public/assets/anasayfa/';os.makedirs('/root/w/y',exist_ok=True)
for i in range(143,226):
    F=cv2.imread(f'/root/w/k/{i:03d}.webp');O,ms=yap(i);cv2.imwrite(f'/root/w/y/{i:03d}.png',geri(i,F.astype('f4'),O,ms))
D=np.array(Image.open(P+'alt-gece2.webp').convert('RGB'))[...,::-1].astype('f4')
O,ms=yap(205,src=N,wk=1.);sz=(D.shape[1],D.shape[0]);o=cv2.warpPerspective(np.clip(O,0,255),Hg,sz,flags=cv2.INTER_AREA);m=cv2.warpPerspective(ms,Hg,sz)[...,None]
Y=np.clip(D*(1-m)+o*m+.5,0,255).astype('u1');cv2.imwrite('/root/w/y/gece.png',Y)
v=lambda a:np.clip((a/255.)**.8*255,0,255).astype('u1')
t=[]
for i in(150,158,161,165,169,174,184,200):
    x=int(np.interp(i,[150,170,200],[480,470,420]));t.append(cv2.putText(cv2.resize(v(cv2.imread(f'/root/w/y/{i:03d}.png')[330:720,x:x+300]),None,fx=1.5,fy=1.5,interpolation=3),str(i),(8,36),0,1,(255,255,255),2))
cv2.imwrite('/root/w/b/s.jpg',np.vstack([np.hstack(t[:4]),np.hstack(t[4:])]));cv2.imwrite('/root/w/b/gs.jpg',v(Y[330:1080,2050:2650]))
