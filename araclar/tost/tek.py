# Siyah zeminde yan yana duran tek tek ürünleri ayırır (tek-icecek.webp, tek-atistirmalik.webp) → public/assets/anasayfa/u-<ad>.webp
# Ekrana ürünün ölçüsünü ve dış çizgisini de yazar (src/data/yanina.json: eni, boyu, dışbükey çevresi; yığılma hesabı için)
import sys,json,cv2,numpy as np
from PIL import Image
K=sys.argv[1].rstrip('/')+'/';A='public/assets/anasayfa/';CIK={}
AD={'icecek':['kola','portakal','kirmizi','limon','mavi','soda','cay'],'atistirmalik':['cips','kivrik','cikolata','bitter','gofret','isirik','kremali','kurabiye','biskuvi']}
# koyu alt kenarı siyaha karışan iki ürün: dışbükey çevresiyle tamamlanır (şişenin yalnız gövdesi)
def tamamla(m,ad):
    if ad not in('soda','kremali'):return m
    N=np.argwhere(m)[:,::-1].astype(np.int32);y0,y1=N[:,1].min(),N[:,1].max()
    if ad=='soda':N=N[N[:,1]>y0+(y1-y0)*.55]
    cv2.fillConvexPoly(m,cv2.convexHull(N),1);return m
for g,adlar in AD.items():
    im=np.array(Image.open(K+f'tek-{g}.webp').convert('RGB'));p=im.max(2)
    n,L,st,_=cv2.connectedComponentsWithStats((p<18).astype(np.uint8),connectivity=4);k=set(np.unique(np.r_[L[0],L[-1],L[:,0],L[:,-1]]))-{0}
    dolu=cv2.morphologyEx(1-np.isin(L,list(k)).astype(np.uint8),cv2.MORPH_OPEN,np.ones((3,3)));n,L,st,c=cv2.connectedComponentsWithStats(cv2.dilate(dolu,np.ones((9,9))))
    B=[q for q in range(1,n) if st[q,4]>4000];assert len(B)==len(adlar),(g,len(B))
    B.sort(key=(lambda q:c[q][0]) if g=='icecek' else (lambda q:(int(c[q][1]//(im.shape[0]/3)),c[q][0])))
    for q,ad in zip(B,adlar):
        m=((L==q)&(dolu>0)).astype(np.uint8);m=tamamla(m,ad);m=cv2.erode(m,np.ones((3,3)));a=np.clip(cv2.GaussianBlur(m.astype(np.float32),(0,0),1),0,1);y,x=np.where(a>.05);u,d,l,r=y.min(),y.max()+1,x.min(),x.max()+1
        Image.fromarray(np.dstack([im,(a*255).astype(np.uint8)]),'RGBA').crop((l,u,r,d)).save(A+f'u-{ad}.webp',quality=88,method=6)
        h=cv2.convexHull(np.argwhere(m[u:d,l:r])[:,::-1].astype(np.int32));h=cv2.approxPolyDP(h,2.5,True)[:,0]
        CIK[ad]={'g':g,'w':int(r-l),'h':int(d-u),'c':h.tolist()}
json.dump(CIK,open('src/data/yanina.json','w'),separators=(',',':'));print({k:(v['w'],v['h'],len(v['c'])) for k,v in CIK.items()})
