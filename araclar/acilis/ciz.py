from playwright.sync_api import sync_playwright as P
import base64,os
os.makedirs('/root/w/uc/d',exist_ok=True)
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader']);s=b.new_page(viewport={'width':1300,'height':1300});e=[];s.on('console',lambda m:print(m.text[:300]));s.on('pageerror',lambda x:print(x))
    s.goto('http://localhost:4390/i.html');s.wait_for_function('window.hazir')
    y=lambda ad,*a:open('/root/w/uc/d/'+ad,'wb').write(base64.b64decode(s.evaluate('a=>al(...a)',list(a))))
    y('A.png',700,0,980,941,1.25,0,0,1,1)
    for i in range(4):y(f'B{i}.png',940,290,500,360,2.2,0,i/3,1,1)
    for i in range(172+24):y(f'w_{i:03d}.png',775,0,830,941,704/830,3+i/24,0,0,0)
    b.close()
