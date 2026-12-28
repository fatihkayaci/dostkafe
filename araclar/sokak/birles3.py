import cv2,numpy as np,sys
from concurrent.futures import ThreadPoolExecutor
D='/root/w/sf/';W,H=1440,810;z=W/1280;Z=np.diag([z,z,1.]);S=cv2.imread('/home/claude/gpt/buyuk-afisli.png');I=np.load(D+'iz.npz');HG=I['HG'];SK=np.diag([1920/S.shape[1],1080/S.shape[0],1.])
Sp={k:S if k==1 else cv2.GaussianBlur(S,(0,0),k*.42) for k in(1,2,3)}
lin=lambda x:(x.astype('f4')/255)**2.2;kare=lambda i:cv2.imread(D+'f_%03d.png'%(i+1))
B=lambda q,s:cv2.resize(cv2.GaussianBlur(cv2.resize(q,(W//4,H//4),interpolation=cv2.INTER_AREA),(0,0),s/4),(W,H))
# kapının içi (still 1920 ölçeğinde)
KP=np.float32([(1056.5,214),(1211,214),(1212.5,571),(1059,571)])*np.float32([1920/1672,1080/941])
def poly(p,b):
    m=np.zeros((H,W),'u1');cv2.fillPoly(m,[(p*16).astype('i4')],255,cv2.LINE_AA,4);return cv2.GaussianBlur(m,(0,0),b).astype('f4')/255
def proj(HH):
    M=Z@HH@SK;o=1/max(.3,np.sqrt(abs(np.linalg.det(M[:2,:2]))));return cv2.warpPerspective(Sp[1 if o<1.5 else 2 if o<2.4 else 3],M,(W,H),flags=cv2.INTER_LINEAR if o>1.5 else cv2.INTER_CUBIC)
# adamın duruşu (film pikseli): tepe, boyun sol/sağ, omuz sol/sağ, etek sol/sağ
AN={20:((598,372),(585,400),(613,400),(565,415),(620,410),(545,480),(632,480)),28:((622,367),(608,395),(641,395),(597,405),(646,405),(574,480),(654,480)),36:((660,372),(646,400),(676,400),(630,408),(680,405),(605,480),(686,480)),44:((697,360),(681,393),(714,393),(655,405),(722,402),(630,500),(730,490)),
52:((712,361),(699,396),(736,396),(677,403),(747,400),(640,490),(757,480)),60:((720,333),(704,365),(741,365),(681,376),(752,365),(677,480),(762,470)),68:((738,337),(720,370),(757,370),(699,376),(767,370),(654,500),(772,480)),76:((733,302),(714,342),(756,342),(696,346),(777,345),(658,480),(785,460)),
84:((717,298),(699,340),(741,340),(686,343),(767,345),(658,480),(772,480)),92:((702,284),(680,318),(728,318),(664,322),(747,320),(653,470),(752,470)),100:((697,272),(675,312),(722,312),(661,319),(742,318),(625,478),(748,470)),108:((688,265),(665,308),(712,308),(638,318),(738,315),(619,470),(745,470)),116:((680,260),(655,300),(705,300),(630,312),(735,312),(612,480),(745,470))}
def adam(i):
    k=sorted(AN);b=next(q for q in k if q>=i);a=max(q for q in k if q<=i);u=0 if a==b else (i-a)/(b-a);p=(np.float32(AN[a])*(1-u)+np.float32(AN[b])*u)*z;t,nl,nr,sl,sr,el,er=p;m=np.zeros((H,W),'u1')
    c=((nl+nr)/2+t)/2;cv2.ellipse(m,(int(c[0]),int(c[1]+4)),(int((nr[0]-nl[0])*.62),int((nl[1]-t[1])*.72)),0,0,360,255,-1);cv2.fillPoly(m,[np.int32([nl,nr,sr,er,(er[0]+4,H),(el[0]-6,H),el,sl])],255)
    m=cv2.dilate(m,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(13,13)));return cv2.GaussianBlur(m,(0,0),2.6).astype('f4')/255
sys.path.insert(0,'/root/w/sf2')
import ic as IC
KB=np.float32([(1056.5,214),(1211,214),(1212.8,582),(1059.4,582)])*np.float32([1920/1672,1080/941])
NN=226
def _fi():
    v=np.ones(NN);k=np.arange(NN);u=np.clip((k-138)/16,0,1);u=u*u*(3-2*u);lo,hi=0,1
    for _ in range(50):
        m=(lo+hi)/2;v=1-u*(1-m);f=np.concatenate([[0],np.cumsum(v[1:])])
        if f[-1]>191:hi=m
        else:lo=m
    return np.minimum(f,191)
FI=_fi()
def HF(x):
    a=min(int(x),190);u=x-a;A=HG[a]/HG[a][2,2];B=HG[a+1]/HG[a+1][2,2];return A*(1-u)+B*u
def yap(k):
    x=float(FI[k]);t=min(int(round(x)),191);Hx=HF(x)
    f=cv2.resize(kare(t),(W,H),interpolation=cv2.INTER_LANCZOS4)
    if abs(x-t)>.01:f=cv2.warpPerspective(f,Z@Hx@np.linalg.inv(HG[t])@np.linalg.inv(Z),(W,H),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
    return isle(k,x,Hx,f)
def isle(k,x,Hx,f):
    i=k;n0=min(int(x),190);nu=x-n0
    f=cv2.addWeighted(f,1.35,cv2.GaussianBlur(f,(0,0),1.3),-.35,0);o=lin(f)
    if i>120:   # kapının içi: adam kasaya yürür, döner, konuşur
        M=Z@Hx@np.linalg.inv(IC.T);k=IC.K/(z*np.sqrt(np.linalg.det(Hx[:2,:2])));q=cv2.GaussianBlur(IC.ic(i),(0,0),max(.3,k*.36))
        q=lin(cv2.warpPerspective(q,M,(W,H),flags=cv2.INTER_CUBIC));m=(poly(cv2.perspectiveTransform(KB[None],Z@Hx)[0],1.2)*np.clip((i-120)/6,0,1))[...,None];o=o*(1-m)+q*m
    # tabela ve afişler: gerçek, net halleri; ışık filmden gelir
    for ad in('tabela','sol','yaz','dost'):
        r=I['r_'+ad];c=(I[ad][n0]*(1-nu)+I[ad][n0+1]*nu).astype('f4');HH=cv2.getPerspectiveTransform(r,c);p=proj(HH);cc=cv2.perspectiveTransform(c[None],Z)[0];m=poly(cc,1.2);L=lin(p)
        if ad=='dost':
            q=np.float32([(1396,480),(1440,480),(1440,575),(1396,575)])*np.float32([1920/1672,1080/941]);m=m*(1-poly(cv2.perspectiveTransform(q[None],Z@HH)[0],2))   # öndeki kova
        if ad=='sol' and 22<=i<=114:m=m*(1-adam(i))
        x,y,ww,hh=cv2.boundingRect(cc);y0,y1,x0_,x1=max(0,y-50),min(H,y+hh+50),max(0,x-50),min(W,x+ww+50)
        if y1-y0<8 or x1-x0_<8:continue
        s_=24;q=(B(o,s_)+.004)/(B(L,s_)+.004);q=np.clip(q,.4,2.2);m=m[...,None];o=o*(1-m)+L*q*m
    return (np.clip(o,0,1)**(1/2.2)*255+.5).astype('u1')
if __name__=='__main__':
    L=[int(q) for q in sys.argv[1].split(',')] if len(sys.argv)>1 else range(NN)
    with ThreadPoolExecutor(1) as e:
        for i,r in zip(L,e.map(yap,L)):cv2.imwrite(D+'y_%03d.png'%i,r,[cv2.IMWRITE_PNG_COMPRESSION,1])
