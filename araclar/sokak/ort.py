import cv2,numpy as np
O=np.load('/root/w/sf/iz.npz')['HG'];N=np.load('/root/w/sf2/iz2.npz')['HG']
K=3.0;X0,Y0=1190,225;RW,RH=int(222*K),int(500*K)   # kapı uzayı
T=np.array([[K,0,-X0*K],[0,K,-Y0*K],[0,0,1.]])
S=cv2.imread('/home/claude/gpt/buyuk-afisli.png');SK=np.diag([1920/S.shape[1],1080/S.shape[0],1.])
def rO(i,mask=False):
    f=cv2.imread('/root/w/sf/f_%03d.png'%(i+1));M=T@np.linalg.inv(O[i]);r=cv2.warpPerspective(f,M,(RW,RH),flags=cv2.INTER_CUBIC);
    return (r,cv2.warpPerspective(np.full((720,1280),255,'u1'),M,(RW,RH))) if mask else r
def rN(j,mask=False):
    f=cv2.imread('/root/w/sf2/g_%03d.png'%j);M=T@np.linalg.inv(N[j-140]);r=cv2.warpPerspective(f,M,(RW,RH),flags=cv2.INTER_CUBIC)
    return (r,cv2.warpPerspective(np.full((720,1280),255,'u1'),M,(RW,RH))) if mask else r
st=cv2.warpPerspective(S,T@SK,(RW,RH),flags=cv2.INTER_CUBIC)
