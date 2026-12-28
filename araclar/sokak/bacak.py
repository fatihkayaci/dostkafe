# adamın belinden aşağısını yeniden kurar: palto aynı kumaşla uzar, ayaklar sırayla ve doğal döner
import cv2,numpy as np,sys
from scipy.interpolate import PchipInterpolator as Q
from scipy.ndimage import distance_transform_edt as edt
C=np.load('/root/w/C.npy',mmap_mode='r');Z=np.load('/root/w/hiza.npz');HH=Z['H'];A=Z['A'];Hg=np.load('/root/w/Hgece.npy')
CW,CH=870,1200;YB=664;yy,xx=np.mgrid[0:CH,0:CW].astype('f4')
sm=lambda t:np.clip(t,0,1)**2*(3-2*np.clip(t,0,1));G=lambda a,s:cv2.GaussianBlur(a,(0,0),s)
N=cv2.imread('/root/w/N.png').astype('f4');c=lambda i:np.clip(C[i-120],0,255).astype('f4')
# ---- boş kapı içi
BG=c(155).copy();BG[600:]=np.load('/root/w/B0.npy')
f=c(122);w=np.median(f[600:936,505:556],axis=1);w=G(w[:,None],6)[:,0]
rng=np.random.default_rng(3);nz=G(rng.normal(0,1,(CH,CW)).astype('f4'),1.6)*2.2+cv2.resize(G(rng.normal(0,1,(4,CW)).astype('f4'),1.5),(CW,CH))*2
m=np.zeros((CH,CW),'f4');m[600:936,330:572]=1;m=G(m,3)[...,None];wl=np.zeros_like(BG);wl[600:936]=w[:,None];wl+=nz[...,None];BG=BG*(1-m)+np.clip(wl,0,255)*m
q=np.zeros((CH,CW),'u1');q[1015:1075,292:382]=255;b8=cv2.inpaint(np.clip(BG,0,255).astype('u1'),q,9,cv2.INPAINT_TELEA);qq=G(q.astype('f4')/255,3)[...,None];BG=BG*(1-qq)+b8*qq
# ---- ayak kalıpları (siluet)
def sil(im,x0,x1,y0,y1,thr=.66):
    r=(im.sum(2)+1)/(BG.sum(2)+1);s=np.zeros((CH,CW),'u1');s[y0:y1,x0:x1]=(G(r,1.5)[y0:y1,x0:x1]<thr);s=cv2.morphologyEx(s,cv2.MORPH_OPEN,np.ones((5,5)));n,l,st,_=cv2.connectedComponentsWithStats(s)
    s=(l==1+st[1:,4].argmax()).astype('u1');s=cv2.morphologyEx(s,cv2.MORPH_CLOSE,cv2.getStructuringElement(2,(25,25)))
    # üst ucu eteğe kadar uzat
    y=962;r=np.where(s[y:y+8].max(0))[0];s[840:y+4,r.min():r.max()+1]=1;return s
BL=sil(c(153),225,384,956,1150);BR=sil(c(153),440,532,956,1150,.8);SD=sil(N,385,486,950,1068,.45)
def yuvarla(s,n):
    k=cv2.getStructuringElement(2,(n,n));u=s.copy();u[:965]=0;p=np.vstack([s[965:966].repeat(60,0),s[965:]]);p=cv2.morphologyEx(p,cv2.MORPH_OPEN,k);r=s.copy();r[965:]=p[60:];return r
BR=yuvarla(BR,29);BL=yuvarla(BL,13);SD0=SD.copy();SD0[:,466:]=0;SD[1040:,470:]=0;cv2.ellipse(SD,(474,1046),(24,13),6,0,360,1,-1);SD[1060:]=0;SD=yuvarla(SD,15)
def bilgi(s):
    y,x=np.where(s);k=x[(y>962)&(y<980)];return (k.min()+k.max())/2.,float(y.max())
def yerel(s,ax,ay):   # bilek ortası -> (150,340) olan yerel çerçeve, işaretli uzaklık
    T=np.float32([[1,0,150-ax],[0,1,340-ay]]);l=cv2.warpAffine(s.astype('f4'),T,(330,380))>.5;l[:10]=l[10];return (edt(l)-edt(~l)).astype('f4')
iL,iR,iS=bilgi(BL),bilgi(BR),bilgi(SD);dL,dR,dS=yerel(BL,*iL),yerel(BR,*iR),yerel(SD,*iS)
def doku(im,ax,ay):
    T=np.float32([[1,0,150-ax],[0,1,340-ay]]);return cv2.warpAffine(np.clip(im,0,255).astype('f4'),T,(330,380),borderMode=cv2.BORDER_REPLICATE)
def doldur(d,s):   # siluetin dışını içteki renkle doldur
    m=(s>6).astype('f4')[...,None];a=G(d*m,9)/(G(m[...,0],9)[...,None]+1e-3);w=np.clip(s/4-1,0,1)[...,None];return d*w+a*(1-w)
tL,tR,tS=doldur(doku(c(153),*iL),dL),doldur(doku(c(153),*iR),dR),doldur(doku(N,*iS),yerel(SD0,*iS))
_x=(np.mgrid[0:380,0:330][1]-150).astype('f4');_y=np.mgrid[0:380,0:330][0].astype('f4');_k=1+.17*np.clip((292-_y)/40,0,1)   # paça biraz incelir
dS=cv2.remap(dS,(150+_x*_k).astype('f4'),_y,1,borderMode=cv2.BORDER_REPLICATE);tS=cv2.remap(tS,(150+_x*_k).astype('f4'),_y,1,borderMode=cv2.BORDER_REPLICATE)
print('sol',iL,'sag',iR,'yan',iS)
SONL,SONR=(414.,1056.),(481.,1075.)      # dönüş bitince ayakların yeri
def ayak(i,d0,t0,p0,p1,a,b):
    t=float(sm((i-a)/(b-a)));u=float(np.clip((i-a)/(b-a),0,1));s=d0*(1-t)+dS*t;kal=9*np.sin(np.pi*u)
    x=p0[0]+(p1[0]-p0[0])*t;y=p0[1]+(p1[1]-p0[1])*t-kal
    al=np.clip(s/2.2+.5,0,1);T=np.float32([[1,0,x-150],[0,1,y-340]]);return cv2.warpAffine(al,T,(CW,CH)),x,y+kal,t,kal,cv2.warpAffine(t0*(1-t)+tS*t,T,(CW,CH),borderMode=cv2.BORDER_REPLICATE)
K=np.array([(143,285,575),(147,277,579),(151,282,580),(155,298,583),(159,306,578),(163,314,574),(167,319,570),(172,329,558),(180,335,545),(190,336,549),(205,335,543),(225,338,535)],'f4')
LX,RX=Q(K[:,0],K[:,1]),Q(K[:,0],K[:,2])
def yap(i,src=None,wk=None):
    S=c(i) if src is None else src;j=min(max(i,143),225);L,R=float(LX(j)),float(RX(j))
    var=S.sum(2)>12
    # ışık farkı
    k=(yy>960)&(xx>90)&(xx<200)&var;gn=1. if k.sum()<500 else float(np.median(S[k].sum(1)/(BG[k].sum(1)+1)));O=S.copy()
    # eski bacakları sil
    e=(abs(S-BG*gn).sum(2)>26)&(yy>YB-4)&(xx>232)&(xx<694)&(yy<1125);e[:, :]=e&~((xx>588)&(yy<1012+(xx-588)*.35));e=cv2.dilate(e.astype('u1'),cv2.getStructuringElement(2,(17,17)));e[:YB+8]=0;e=np.clip(G(e.astype('f4'),2.5)*1.3,0,1)[...,None]
    O=O*(1-e)+BG*gn*e
    # yer gölgesi + ayaklar
    fl=ayak(i,dL,tL,iL,SONL,163,175);fr=ayak(i,dR,tR,iR,SONR,154,166);gol=np.zeros((CH,CW),'f4')
    for al,x,y,t,kal,tx in(fl,fr):
        gol=np.maximum(gol,(.62-.02*kal)*np.exp(-(((xx-x-14*t)/(44+16*t))**2+((yy-y+2)/9)**2)));gol=np.maximum(gol,.28*np.exp(-(((xx-x)/95)**2+((yy-y)/30)**2)))
    O*=(1-gol*(yy>938))[...,None]
    for al,x,y,t,kal,tx in(fl,fr):
        L_=tx.sum(2,keepdims=True)/3;kol=(tx*.6+L_*np.float32([.82,1.,1.18])*.4)*(.72 if t<.01 else .72+.33*t)
        kol=np.minimum(kol,34+kol*.25)*(1-.55*np.exp(-np.clip(yy-878,0,None)/26))[...,None]+nz[...,None]*.4
        a=al[...,None];O=O*(1-a)+np.clip(kol,0,255)*a
    # palto altı: hemen üstteki kumaşın aynası, uzatılmış
    hem=880+5*np.sin((xx-L)/(R-L)*5.2+1+i*.02)+3*np.sin(xx/11.)-16*((xx-(L+R)/2)/((R-L)/2))**2
    d=np.clip((yy-YB)/214,0,1);l=L-7*d;r=R+(6-2*sm((j-160)/15.))*d;u=(xx-l)/(r-l);sy=YB-3-(d**.85)*118;sx=L+5+u*(R-L-10)+4*np.sin(yy/37.+xx/60.)*d
    ku=cv2.remap(S,sx.astype('f4'),sy.astype('f4'),2,borderMode=cv2.BORDER_REPLICATE)
    lum=ku.sum(2)/3;al_=np.zeros((CH,CW),'f4');al_[YB:900]=1
    a=np.clip((xx-l)/3+.5,0,1)*np.clip((r-xx)/3+.5,0,1)*np.clip((hem-yy)/3+.5,0,1)*np.clip((yy-YB+10)/12,0,1)
    # parlaklık: ek yerindeki değerden eteğe doğru yavaşça koyulaşır
    dus=G(ku,16);ort=cv2.remap(G(S,14),(L+18+np.clip(u,0,1)*(R-L-36)).astype('f4'),np.full((CH,CW),YB-14,'f4'),1);ku=ku-dus+ort*(dus.sum(2)/(dus.sum(2)+1e-3))[...,None]
    ku*=(1-.42*d-.35*np.exp(-((hem-yy)/7)**2)*0)[...,None];ken=np.clip(np.minimum(xx-l,r-xx)/26,0,1);ku*=(.6+.4*ken)[...,None]
    ku+=(np.exp(-((hem-yy-5)/2.2)**2)*7*np.clip(np.sin(xx/19.)+.4,0,1))[...,None]*np.float32([.45,.75,1])
    O=O*(1-a[...,None])+np.clip(ku+nz[...,None]*.5,0,255)*a[...,None]
    if wk is None:wk=float(sm((i-142)/6.))
    ms=np.zeros((CH,CW),'f4');ms[YB-10:1140,225:650]=1;ms[1000:1140,640:694]=1;ms=G(ms,1.5)*wk;return O,ms
def geri(i,F,O,ms):
    M=HH[i-120]@np.linalg.inv(A);o=cv2.warpPerspective(np.clip(O,0,255),M,(F.shape[1],F.shape[0]),flags=cv2.INTER_AREA);m=cv2.warpPerspective(ms,M,(F.shape[1],F.shape[0]))[...,None];return np.clip(F*(1-m)+o*m+.5,0,255).astype('u1')
if __name__=='__main__':
    t=[]
    for i in(143,146,150,154,157,160,163,166,169,172,176,184,205,225):
        O,ms=yap(i);t.append(cv2.putText(np.clip((O[380:1150,200:640]/255)**.7*255,0,255).astype('u1').copy(),str(i),(8,40),0,1.2,(255,255,255),3))
    cv2.imwrite('/root/w/b/f.jpg',cv2.resize(np.vstack([np.hstack(t[:7]),np.hstack(t[7:])]),None,fx=.6,fy=.6,interpolation=3))
