# kapının içi, kapı uzayında: temiz dükkan + adam (eski yürüyüş sağa kaydırılmış → yeni filmde kasaya dönüş)
import sys;sys.path.insert(0,'/root/w/sf2')
from ort import *
from scipy.ndimage import gaussian_filter1d as GF,median_filter as MF
Z=np.load('/root/w/sf2/katman.npz');E,EM,EH,G,GM,GH=[Z[k] for k in('E','EM','EH','G','GM','GH')];H_,W_=RH,RW
YB=930                       # yeni filmin alt sınırı
lin=lambda x:(x.astype('f4')/255)**2.2;gam=lambda x:np.clip(x,0,1)**(1/2.2)*255
sm=lambda t:np.clip(t,0,1)**2*(3-2*np.clip(t,0,1))
el=lambda n:cv2.getStructuringElement(2,(n,n))
hx=GF(EH[:,0],2,mode='nearest');hy=GF(EH[:,1],2,mode='nearest')
def em(i):
    m=EM[i-118].copy();u=m[:1090];gov=cv2.morphologyEx(u,cv2.MORPH_OPEN,el(75));ust=u.copy();ust[620:]=0;m[:1090]=np.maximum(gov,ust)
    cx=int(EH[i-118,0]);L=105 if i<135 else 165;m[1090:,:cx-L]=0;m[1090:,cx+L:]=0;m=cv2.erode(m,el(3));return cv2.GaussianBlur(m.astype('f4'),(0,0),1.8)
EMs={i:em(i) for i in range(118,143)}
# yağmur
med=cv2.imread('/root/w/sf2/med.png').astype('f4');RN=[]
for i in range(174,191):
    d=np.clip(rO(i).astype('f4')-med-5,0,60);d[940:]=0;d[:,:0]=0;q=d.copy();q[940:]=d[340:340+H_-940];RN.append(q*.8)
def yagmur(i):k=(i*7)%len(RN);return RN[k]
XH=398.;YH=455.
def yol(i):
    if i<=126:return 0.,0.
    k=min(i,142)-118;t=sm((i-125)/18.);tx=289+(XH-289)*t;return tx-hx[k],t*(YH-hy[k])
gx=[]
for j in range(29):
    r=np.where(GM[j][YB-40:YB-10].mean(0)>.5)[0];r=r[r<560];gx.append((r.min(),min(r.max(),555)))
gx=np.array(gx,'f4');gx=GF(MF(gx,(7,1),mode='nearest'),2,axis=0,mode='nearest')
dis=cv2.DISOpticalFlow_create(1);gr=lambda q:cv2.cvtColor(q,6);yy,xx=np.mgrid[0:H_,0:W_].astype('f4');FL={}
def Gj(j):
    j=float(j);a=min(int(j),191);u=float(j-a);A,B=G[a-164],G[a-163]
    if u<.02:c=A
    elif u>.98:c=B
    else:
        if a not in FL:FL[a]=(dis.calc(gr(A),gr(B),None),dis.calc(gr(B),gr(A),None))
        f,b=FL[a];w=lambda im,fl,s:cv2.remap(im,xx-fl[...,0]*s,yy-fl[...,1]*s,1,borderMode=cv2.BORDER_REPLICATE);c=cv2.addWeighted(w(A,f,u),1-u,w(B,b,1-u),u,0)
    M=np.maximum(GM[a-164],GM[a-163]);M=cv2.dilate(M,el(45)).astype('f4');M=cv2.GaussianBlur(M,(0,0),9);M*=np.clip((YB-yy)/26,0,1);return c,M,gx[a-164]*(1-u)+gx[a-163]*u
P_=[(142,166.5),(147,168),(158,175),(174,184),(188,191),(200,187),(213,191.5),(225,188)]
def jz(i):
    from scipy.interpolate import PchipInterpolator as Q
    return float(np.clip(Q([q[0] for q in P_],[q[1] for q in P_])(i),166.5,191.99))
st_=lin(st)
e_=np.where(EMs[142][YB+10]>.5)[0];e0,e1=float(e_.min()),float(e_.max())
def adamE(o,i,dx,dy,alt=None):
    k=min(i,142)-118;A=E[k];m=EMs[min(i,142)]
    if alt is not None:sx,off=alt[0],np.full((H_,1),alt[1],'f4')
    else:
        t=0. if i<=126 else sm((i-125)/18.);g=Gj(jz(143))[2];s2=(g[1]-g[0])/(e1-e0);sx=1+(s2-1)*t
        bas=dx+hx[k]*(1-sx);h=bas+((g[0]-e0*s2)-(XH-hx[-1]*s2))*t;u=np.clip((yy[:,:1]-460)/480,0,1);off=(bas*(1-u)+h*u).astype('f4')
    X=((xx-off)/np.float32(sx)).astype('f4');Y=(yy-np.float32(dy)).astype('f4')
    return lin(cv2.remap(A,X,Y,2,borderMode=cv2.BORDER_REPLICATE)),cv2.remap(m,X,Y,1)
# kasaya dönünce: yandan duran paltonun altı ve ayaklar (yeni filmin 79. karesi)
_y=np.load('/root/w/sf2/yan79.npz');YC,_m=_y['c'],_y['m'];_p=np.zeros(_m.shape,'u1')
cv2.fillPoly(_p,[(np.float32([(150,330),(291,330),(293,440),(298,470),(302,518),(345,536),(350,556),(200,558),(198,460),(164,456)])/.6).astype('i4')],1)
_m=cv2.GaussianBlur(cv2.erode((np.clip(_m*1.25,0,1)*_p).astype('f4'),el(3)),(0,0),1.6);YB0=YB-322
def yan(g):   # g: üstteki pelerinin bu yükseklikteki sol ve sağ kenarı
    L,Rr=287.,483.;s=float(np.clip((g[1]-g[0])/(Rr-L),.8,1.05));c=(g[0]+g[1])/2;T=np.float32([[s,0,c-(L+Rr)/2*s],[0,.985,1236-552/.6*.985]])
    return lin(cv2.warpAffine(YC,T,(W_,H_),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)),cv2.warpAffine(_m,T,(W_,H_))
TON=np.float32([0.190,0.875,2.135])
def kay(im,m,dx,dy):
    T=np.float32([[1,0,dx],[0,1,dy]]);return cv2.warpAffine(im,T,(W_,H_),borderMode=cv2.BORDER_REPLICATE),cv2.warpAffine(m,T,(W_,H_))
def bacak(o,A,m,g,i):   # önce sağ ayak sağa döner, sonra sol ayak; palto altı yavaşça geçer
    A2,m2=yan(g);A2=A2*np.minimum(1,.03/np.maximum(cv2.GaussianBlur(A2.max(2),(0,0),4),1e-4))[...,None];A2=A2.mean(2,keepdims=True)*TON
    ust=np.clip((yy-YB+34)/20,0,1);m2=m2*ust;c0=(g[0]+g[1])/2;t0=sm((i-150)/20.);hem=1075.
    pal=np.clip((hem+14-yy)/28,0,1)                       # palto kısmı
    n=o.copy();M_=np.zeros((H_,W_),'f4')
    e0_=c0-6;y0_=c0+30                                    # eski ve yeni bacakların ayrıldığı x
    for b0,eski,yeni,dxe in((163,np.clip((e0_-xx)/8+.5,0,1),np.clip((y0_-xx)/8+.5,0,1),14),(153,np.clip((xx-e0_)/8+.5,0,1),np.clip((xx-y0_)/8+.5,0,1),46)):
        t=float(sm((i-b0)/7.));kal=-16*np.sin(np.pi*t);al=(1-pal)
        for (C,mm,bol,dx,w) in((A,m,eski,dxe*t,min(1.,2*(1-t))),(A2,m2,yeni,-dxe*(1-t),min(1.,2*t))):
            if w<=0:continue
            C_,q=kay(C.astype('f4'),(mm*bol*al).astype('f4'),dx,kal);q=np.clip(q*w,0,1);n=n*(1-q[...,None])+C_*q[...,None];M_=np.maximum(M_,q)
    q1=m*pal*min(1.,2*(1-t0));q2=m2*pal*min(1.,2*t0)
    n=n*(1-q1[...,None])+A*q1[...,None];n=n*(1-q2[...,None])+A2*q2[...,None];return n,np.maximum(M_,np.maximum(q1,q2))
def golge(o,x,y,g,s):
    q=np.exp(-(((xx-x)/g)**2+((yy-y)/22)**2));return o*(1-.5*s*q)[...,None]
def ic(i):
    ya=yagmur(i);dx,dy=yol(i);x=hx[min(i,142)-118]+dx;o0=golge(st_,x+5,1238,95,1)
    o=lin(np.clip(gam(o0)+ya,0,255));r=None
    if i<=146:
        A,m=adamE(o,i,dx,dy);r=o*(1-m[...,None])+A*m[...,None]
    if i>=142:
        c,M,g=Gj(jz(i));s=(g[1]-g[0])/(e1-e0);A,m=adamE(o,142,0,YH-hy[-1],(s,g[0]-e0*s));A=A*np.minimum(1,.022/np.maximum(cv2.GaussianBlur(A.max(2),(0,0),4),1e-4))[...,None];m=m*np.clip((yy-YB+34)/20,0,1)
        n=bacak(o,A,m,g,i);m=n[1];n=n[0]
        n=n*(1-M[...,None])+lin(c)*M[...,None];a=min(int(jz(i)),191)-164;bm=np.maximum(GM[a],GM[a+1]).astype('f4');bm[:430]=0;bm=np.maximum(cv2.GaussianBlur(bm,(0,0),5)*M,m*(1-M));n=n*(1+.65*sm((i-142)/22.)*bm)[...,None];w=sm((i-141)/5.);r=n if r is None else r*(1-w)+n*w
    return gam(r).astype('u1')
if __name__=='__main__':
    t=[cv2.resize(cv2.putText(ic(i),str(i),(20,60),0,2,(255,255,255),3),None,fx=.28,fy=.28,interpolation=cv2.INTER_AREA) for i in(142,146,150,153,155,157,159,161,163,165,167,169,172,176,182,188,196,205,214,225)]
    cv2.imwrite('ic.jpg',np.vstack([np.hstack(t[:10]),np.hstack(t[10:])]))
