from playwright.sync_api import sync_playwright as P
import base64,os,sys
D='/root/w/uc/k/';os.makedirs(D,exist_ok=True)
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader']);s=b.new_page(viewport={'width':500,'height':900});s.on('pageerror',lambda x:print('HATA',x))
    s.goto('http://localhost:4391/r.html');s.wait_for_function('window.hazir',timeout=60000)
    y=lambda ad,v,k,n:open(D+ad,'wb').write(base64.b64decode(s.evaluate('a=>ciz(...a)',[v,k,n])))
    if 'dene' in sys.argv:
        for i,v in enumerate((0,.5,1.1,1.6,2.1,3.0,3.7)):y(f't{i}.jpg',v,0,4500 if v>3.5 else 0)
    else:
        for i in range(172):y(f'a{i:03d}.jpg',0,i,0)
        for i in range(115):y(f'b{i:03d}.jpg',.012+(2.1-.012)*i/114,int(i*24/60),0)
        for i in range(79):y(f'c{i:03d}.jpg',2.55+(3.72-2.55)*i/78,0,0)
        for i in range(216):y(f'd{i:03d}.jpg',3.8,0,i/24*1000)
    b.close()
