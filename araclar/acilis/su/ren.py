from playwright.sync_api import sync_playwright as P
import base64,sys,os
os.makedirs('/root/w/su/k',exist_ok=True);a,z=int(sys.argv[1]),int(sys.argv[2])
sm=lambda x:x*x*(3-2*x);cl=lambda x:max(0,min(1,x))
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader']);s=b.new_page(viewport={'width':1200,'height':1200});s.on('pageerror',lambda x:print('HATA',x))
    s.goto('http://localhost:4392/s.html?w=1800');s.wait_for_function('window.hazir',timeout=60000)
    for i in range(a,z):
        f=f'/root/w/su/k/{i:03d}.jpg'
        if os.path.exists(f):continue
        t=-2.4+i/30;K=cl((t+1.75)/1.75);open(f,'wb').write(base64.b64decode(s.evaluate('a=>ciz(...a)',[t,K])))
    b.close()
