import cv2,numpy as np,os
from PIL import Image
O='/home/claude/dostkafe/public/assets/anasayfa/'
def rgba(p):a=cv2.imread(p,-1).astype('f4');return a[...,:3],a[...,3:]/255 # düz renk + alfa
os.makedirs('m',exist_ok=True)
for i in range(172):
    v=cv2.imread(f'f/v_{i+1:03d}.png').astype('f4');c,a=rgba(f'd/w_{i:03d}.png')
    if i<24: # döngü dikişsiz: baştaki kareler, sondan devam edenle karışır
        c2,a2=rgba(f'd/w_{172+i:03d}.png');k=i/24;P=c2*a2*(1-k)+c*a*k;a=a2*(1-k)+a*k
    else:P=c*a
    if i in(0,80):print(v.shape,c.shape)
    cv2.imwrite(f'm/{i:03d}.png',np.clip(P+v*(1-a),0,255).round())
A=Image.open('d/A.png').convert('RGB');print(A.size);A.save(O+'dunya-tel.webp','WEBP',quality=78,method=6)
h,w=792,1100;y,x=np.mgrid[0:h,0:w];e=np.minimum(np.minimum(x,w-1-x)/60,np.minimum(y,h-1-y)/60).clip(0,1);e=e*e*(3-2*e)
for i in range(4):
    b=np.array(Image.open(f'd/B{i}.png').convert('RGB'));print(b.shape);Image.fromarray(np.dstack([b,(e*255).astype('u1')])).save(O+f'masa-uzak{i}.webp','WEBP',quality=80,method=6)
m=np.array(Image.open(O+'masa-2003.webp').convert('RGB').resize((1250,706),Image.LANCZOS));y,x=np.mgrid[0:706,0:1250]/.75;r=np.hypot((x-1130)/680,(y-400)/540);a=(1-((r-.62)/.38).clip(0,1));a=a*a*(3-2*a)
Image.fromarray(np.dstack([m,(a*255).astype('u1')])).save(O+'masa-yumusak.webp','WEBP',quality=80,method=6)
