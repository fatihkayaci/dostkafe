import cv2,numpy as np
S=cv2.imread('/home/claude/gpt/buyuk-afisli.png');s=cv2.resize(S,(1920,1080),interpolation=cv2.INTER_AREA)
sf=cv2.SIFT_create(6000,contrastThreshold=.02);g=lambda q:cv2.cvtColor(q,6);m=np.zeros((1080,1920),'u1');m[110:680,970:1720]=255
# kapı içi hariç
m[230:680,1212:1395]=0
ks,ds=sf.detectAndCompute(g(s),m);bf=cv2.BFMatcher();HG=[]
for j in range(140,193):
    kf,df=sf.detectAndCompute(g(cv2.imread('g_%03d.png'%j)),None)
    M=[a for a,b in bf.knnMatch(ds,df,k=2) if a.distance<.72*b.distance];A=np.float32([ks[q.queryIdx].pt for q in M]);B=np.float32([kf[q.trainIdx].pt for q in M]);H,I=cv2.findHomography(A,B,cv2.RANSAC,2.5);HG.append(H/H[2,2])
    if j%10==0:print(j,len(M),int(I.sum()),np.sqrt(np.linalg.det(H[:2,:2])).round(3))
np.savez('iz2.npz',HG=np.array(HG),j0=140)
O=np.load('/root/w/sf/iz.npz')['HG']
for i in(120,130,136,140,150,160,191):print('eski',i,np.sqrt(np.linalg.det(O[i][:2,:2])).round(3))
def rect(p,H):
    T=np.array([[2.4,0,-1190*2.4],[0,2.4,-225*2.4],[0,0,1]]);return cv2.warpPerspective(cv2.imread(p),T@np.linalg.inv(H),(530,1200),flags=cv2.INTER_CUBIC)
def lab(im,t):cv2.putText(im,t,(10,40),0,1.1,(255,255,255),2);return im
r1=np.hstack([lab(rect('/root/w/sf/f_%03d.png'%(i+1),O[i]),'e%d'%i) for i in(122,126,130,134,138,142,146)])
r2=np.hstack([lab(rect('g_%03d.png'%j,HG[j-140]),'y%d'%j) for j in(156,160,164,168,176,184,192)])
cv2.imwrite('kars.jpg',cv2.resize(np.vstack([r1,r2]),None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA))
