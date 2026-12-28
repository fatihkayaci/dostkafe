# sokak filmini siteye paketler: python3 sokpaket.py <ad> <kalite>
import cv2,numpy as np,json,io,base64,sys
from PIL import Image
AD,Q=sys.argv[1],int(sys.argv[2]);D='/root/w/sf/';O='/home/claude/dostkafe/public/assets/anasayfa/';K=[]
for i in range(226):
    b=io.BytesIO();Image.fromarray(cv2.resize(cv2.imread(D+'y_%03d.png'%i),(1280,720),interpolation=3)[...,::-1]).save(b,'WEBP',quality=Q,method=5);K.append(b.getvalue())
for q,m in(('a',0),('b',2),('c',1),('d',3)):open(f'{O}{AD}-{q}.json','w').write('[\n'+',\n'.join(json.dumps(base64.b64encode(K[i]).decode()) for i in range(226) if i%4==m)+'\n]')
Image.fromarray(cv2.imread(D+'y_000.png')[...,::-1]).save(O+AD+'-ilk.webp','WEBP',quality=80,method=6)
c=np.load(D+'iz.npz')['tabela'][191]/np.float32([1280,720]);H=cv2.getPerspectiveTransform(np.float32([(0,0),(2828,0),(2828,400),(0,400)]),c.astype('f4'))
l=cv2.perspectiveTransform(np.float32([[(868,66),(1998,66),(1998,316),(868,316)]]),H)[0]
r=lambda a:[[round(float(x),4) for x in p] for p in a]
open('/home/claude/dostkafe/src/scripts/sokak-veri.js','w').write("// Sokak filminin verileri (sokpaket.py üretir). TAB ve LOG: son karedeki tabelanın ve üstündeki logonun köşeleri, karenin oranı olarak\nexport const SAD='%s',SN=226,TAB=%s,LOG=%s;\n"%(AD,json.dumps(r(c)),json.dumps(r(l))))
print('KB',sum(map(len,K))//1024,r(c),r(l))
