# net resmin (still) her film karesindeki yerini bulur: genel eşleme + her afiş için ince ayar, zamanda yumuşatma
import cv2,numpy as np
S=cv2.imread('/home/claude/gpt/buyuk-afisli.png');k=1672*2.4/S.shape[1];s=cv2.resize(S,(1920,1080),interpolation=cv2.INTER_AREA);u=1920/1672;uy=1080/941
R=dict(tabela=[(885.4,120.4),(1450.8,123.8),(1450.8,208),(883.8,201.9)],sol=[(864.6,209.6),(1047,210),(1047.7,567.5),(875.4,568)],yaz=[(1228.8,211),(1313.5,211),(1323,568),(1230.8,567)],dost=[(1320,376.5),(1430.8,375.5),(1432.7,568),(1323.8,568)])
R={a:np.float32(v)*np.float32([u,uy]) for a,v in R.items()}
sf=cv2.SIFT_create(6000,contrastThreshold=.02);g=lambda q:cv2.cvtColor(q,6);m=np.zeros((1080,1920),'u1');m[110:680,970:1720]=255
ks,ds=sf.detectAndCompute(g(s),m);bf=cv2.BFMatcher();N=192;K={a:np.zeros((N,4,2),'f4') for a in R};HG=[]
for i in range(N):
    f=g(cv2.imread('/root/w/sf/f_%03d.png'%(i+1)));kf,df=sf.detectAndCompute(f,None)
    M=[a for a,b in bf.knnMatch(ds,df,k=2) if a.distance<.72*b.distance];A=np.float32([ks[q.queryIdx].pt for q in M]);B=np.float32([kf[q.trainIdx].pt for q in M]);H,I=cv2.findHomography(A,B,cv2.RANSAC,3);HG.append(H)
    for ad,q in R.items():
        c=cv2.perspectiveTransform(q[None],H)[0];x0,y0=np.maximum(c.min(0)-6,0).astype(int);x1,y1=np.minimum(c.max(0)+6,[1280,720]).astype(int)
        if ad=='sol' and 24<=i<=100:y1=min(y1,int(y0+(c[:,1].max()-y0)*.45))   # adam önünden geçerken yalnız üst yarı
        if x1-x0<40 or y1-y0<20:K[ad][i]=c;continue
        W=cv2.warpPerspective(g(s),H,(1280,720),flags=cv2.INTER_AREA);T=f[y0:y1,x0:x1].astype('f4');P=W[y0:y1,x0:x1].astype('f4');w=np.eye(2,3,dtype='f4')
        try:
            cc,w=cv2.findTransformECC(T,P,w,cv2.MOTION_AFFINE,(3,40,1e-5),None,5);d=cv2.invertAffineTransform(w);n=(c-[x0,y0])@d[:,:2].T+d[:,2]+[x0,y0]
            if np.abs(n-c).max()<14:c=n
        except cv2.error:pass
        K[ad][i]=c
    if i%32==0:print(i,len(M),int(I.sum()),flush=True)
from scipy.ndimage import gaussian_filter1d as G,median_filter as MF
for a in K:
    r=K[a];z=G(MF(r,(5,1,1),mode='nearest'),2,axis=0,mode='nearest');print(a,'titreme',np.abs(r-z).max().round(2),np.abs(r-z).mean().round(3));K[a]=z
np.savez('/root/w/sf/iz.npz',HG=np.array(HG),**K,**{'r_'+a:v for a,v in R.items()})
