# telefonun uçuş katmanları (küçük): bir.py'den sonra çalışır
import numpy as np,io,base64
from PIL import Image
O='/home/claude/dostkafe/public/assets/anasayfa/'
k=lambda a,ad,q:(a.save(O+ad,'WEBP',quality=q,method=6),print(ad,a.size,__import__('os').path.getsize(O+ad)//1024,'KB'))
k(Image.open('d/A.png').convert('RGB').resize((1058,1016),Image.LANCZOS),'dunya-tel.webp',70)
h,w=590,820;y,x=np.mgrid[0:h,0:w];e=np.minimum(np.minimum(x,w-1-x)/45,np.minimum(y,h-1-y)/45).clip(0,1);e=((e*e*(3-2*e))*255).astype('u1')
for i in range(4):k(Image.fromarray(np.dstack([np.array(Image.open(f'd/B{i}.png').convert('RGB').resize((w,h),Image.LANCZOS)),e])),f'masa-uzak{i}.webp',68)
m=Image.open(O+'masa-2003.webp').convert('RGB')
k(m.crop((700,0,1560,941)),'masa-tel.webp',76)
c=m.crop((430,0,1666,941)).resize((930,708),Image.LANCZOS);s=941/708;y,x=np.mgrid[0:708,0:930]*s;x=x+430;r=np.hypot((x-1130)/680,(y-400)/540);a=1-((r-.62)/.38).clip(0,1);a=a*a*(3-2*a)
k(Image.fromarray(np.dstack([np.array(c),(a*255).astype('u1')])),'masa-yumusak.webp',68)
t=Image.open(O+'kapi-tas.webp').convert('RGBA');f=1920/1672;k(t.crop((round(775*f),0,round(1605*f),1080)).resize((830,941),Image.LANCZOS),'kapi-tas-tel.webp',70)
u=Image.open(O+'ust.webp').convert('RGB');print('ust',u.size);z=u.width/1666;k(u.crop((round(700*z),0,round(1560*z),u.height)),'ust-tel.webp',76)
for ad,im in(('masa',m.crop((700,0,1560,941))),('ust',u.crop((round(700*z),0,round(1560*z),u.height)))):
    b=io.BytesIO();im.resize((44,48),Image.LANCZOS).save(b,'WEBP',quality=40,method=6);open(f'lq_{ad}.txt','w').write(base64.b64encode(b.getvalue()).decode());print(ad,len(b.getvalue()))
