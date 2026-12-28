# her kareyi 155. karenin kapı uzayına (3x) oturtur
import cv2,numpy as np
R=lambda i:cv2.imread(f'/root/w/k/{i:03d}.webp')
X0,Y0,S=480,330,3;CW,CH=290*S,400*S
A=np.float64([[S,0,-X0*S],[0,S,-Y0*S],[0,0,1]])       # 155 -> tuval
sf=cv2.SIFT_create(6000,contrastThreshold=.01);bf=cv2.BFMatcher()
def feat(im,m):return sf.detectAndCompute(cv2.cvtColor(im,6),m)
def kapimask(H):   # tuvaldeki kapi dortgeni -> kare
    m=np.zeros((720,1280),'u1');q=np.float64([[(495,250),(705,250),(705,712),(495,712)]]);p=cv2.perspectiveTransform(q,H)[0];cv2.fillPoly(m,[p.astype('i4')],255);return m
H={155:np.eye(3)};
for yon in(range(156,226),range(154,119,-1)):
    pr=155
    for i in yon:
        P,I=R(pr),R(i);mp=kapimask(H[pr]);k1,d1=feat(P,mp);k2,d2=feat(I,cv2.dilate(mp,np.ones((41,41))))
        g=[a for a,b in bf.knnMatch(d1,d2,k=2) if a.distance<.75*b.distance]
        s=np.float32([k1[a.queryIdx].pt for a in g]);d=np.float32([k2[a.trainIdx].pt for a in g])
        h,q=cv2.findHomography(s,d,cv2.RANSAC,1.2);H[i]=h@H[pr];H[i]/=H[i][2,2]
        if i%15==0:print(i,len(g),int(q.sum()))
        pr=i
# birikmis kaymayi temizle: dogrudan 155 ile
R0=R(155);k0,d0=feat(R0,kapimask(np.eye(3)))
for i in H:
    if i==155:continue
    W=cv2.warpPerspective(R(i),np.linalg.inv(H[i]),(1280,720),flags=cv2.INTER_CUBIC);k2,d2=feat(W,kapimask(np.eye(3)))
    g=[a for a,b in bf.knnMatch(d0,d2,k=2) if a.distance<.8*b.distance and np.hypot(*(np.array(k0[a.queryIdx].pt)-k2[a.trainIdx].pt))<5]
    if len(g)<15:print('az',i,len(g));continue
    s=np.float32([k0[a.queryIdx].pt for a in g]);d=np.float32([k2[a.trainIdx].pt for a in g]);h,q=cv2.findHomography(s,d,cv2.RANSAC,1.)
    if h is not None and q.sum()>12:H[i]=H[i]@h;H[i]/=H[i][2,2]
np.savez('hiza.npz',H=np.stack([H[i] for i in range(120,226)]),A=A)
C=np.stack([cv2.warpPerspective(R(i),A@np.linalg.inv(H[i]),(CW,CH),flags=cv2.INTER_CUBIC) for i in range(120,226)]);np.save('C.npy',C)
t=[cv2.resize(C[i-120],None,fx=.3,fy=.3,interpolation=3) for i in(142,150,155,163,175,190,225)]
cv2.imwrite('b/c.jpg',np.clip(np.hstack(t)*1.4,0,255))
