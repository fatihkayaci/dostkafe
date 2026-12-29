// Oyunlar sayfasındaki aim çalışma alanı: sarı duvarlı bir atış odası, duvarda "500+ OYUN".
// Üç çalışma: vur (30 saniyede kaç hedef), takip (nişanı hareketli hedefte tut), refleks (hedef çıkınca vur).
// Bilgisayarda fare kilitlenir ve oyundaki gibi bakılır (CS2 / Valorant hassasiyeti); kilit yoksa imleçle, telefonda dokunarak oynanır.
// Her şey tek tuvale çizilir, kütüphane yok. En iyi skor yalnız ziyaretçinin kendi tarayıcısında durur.
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),R=Math.random,TAU=Math.PI*2;
const D=10,RW=8,DER={cs2:.022,valorant:.07}; // oda: duvar uzaklığı, yarı genişliği; fare birimi başına derece
const oku=(k,d)=>{try{return JSON.parse(localStorage.getItem('nisan-'+k))??d}catch(e){return d}},sakla=(k,v)=>{try{localStorage.setItem('nisan-'+k,JSON.stringify(v))}catch(e){}};
export function nisanKur(kok,{paylas}){
  const $=s=>kok.querySelector(s),$$=s=>[...kok.querySelectorAll(s)],cv=$('canvas'),g=cv.getContext('2d',{alpha:false}),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,dokun=matchMedia('(pointer:coarse)').matches;
  let W=0,H=0,r=1,f=1,RH=5,PR=30,duvar=null,yaw=0,pit=0,kilit=false,fx=0,fy=0,basili=false,gor=false,son=0,sesli=oku('ses',true),ses=null;
  let hal='bekle',tur='vur',t0=0,sure=0,hedef=[],parca=[],iz=[],uc=[],S={},sayac=0,geri=0;
  // ---- izdüşüm ----
  // yukarı aşağı bakış görüntüyü kaydırır, böylece duvar dik kalır ve sütun sütun kusursuz çizilir
  const don=(x,y,z)=>{const c=Math.cos(yaw),s=Math.sin(yaw),Z=x*s+z*c;return[x*c-z*s,y+Z*Math.tan(pit),Z]},
    izd=(x,y,z)=>{const[a,b,c]=don(x,y,z);return[W/2+a*f/c,H*MER+b*f/c,c]};
  let MER=.47;
  function boy(){
    const b=cv.getBoundingClientRect();if(!b.width)return;W=b.width;H=b.height;r=Math.min(devicePixelRatio||1,dokun?1.75:1.5);cv.width=Math.round(W*r);cv.height=Math.round(H*r);
    const dik=W<H*.9;f=(dik?.44:.40)*W*D/RW;MER=dik?.45:.47;RH=(dik?.27:.35)*H*D/f;PR=dik?cl(W*.072,24,34):cl(W*.024,24,38);duvarCiz(dik)}
  function duvarCiz(dik){ // duvarın dokusu: ışık, büyük yazı, eski atışların izi
    const w=Math.round(Math.min(2200,2*RW*f/D*r)),h=Math.round(w*RH/RW),c=duvar=document.createElement('canvas'),x=c.getContext('2d');c.width=w;c.height=h;
    x.fillStyle='#f5bd18';x.fillRect(0,0,w,h);let q=x.createRadialGradient(w/2,h*.36,0,w/2,h*.4,Math.max(w,h)*.68);q.addColorStop(0,'rgba(255,226,120,.75)');q.addColorStop(.55,'rgba(245,189,24,0)');q.addColorStop(1,'rgba(120,72,0,.62)');x.fillStyle=q;x.fillRect(0,0,w,h);
    x.fillStyle='#171004';x.textAlign='center';x.textBaseline='alphabetic';const yz=(t,y,b)=>{let p=b;x.font=`900 ${p}px "Sofia Sans Extra Condensed","Arial Narrow",Impact,sans-serif`;const m=x.measureText(t).width;p*=Math.min(1,w*.9/m);x.font=`900 ${p}px "Sofia Sans Extra Condensed","Arial Narrow",Impact,sans-serif`;x.fillText(t,w/2,y)};
    if(dik){yz('500+',h*.52,h*.52);yz('OYUN',h*.90,h*.50)}else yz('500+ OYUN',h*.76,h*.86);
    // duvar boyası eskimiş: küçük sıyrıklar
    let s=11;const n=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<70;i++){x.fillStyle=`rgba(${n()<.5?'255,220,110':'90,55,0'},${.05+.12*n()})`;x.beginPath();x.ellipse(n()*w,n()*h,(1+4*n())*r,(1+1.6*n())*r,n()*3,0,TAU);x.fill()}
  }
  // çokgeni kameranın arkasında kalmayacak şekilde kırpıp boya
  function yuz(P,boya){const q=P.map(p=>don(...p)),o=[];q.forEach((a,i)=>{const b=q[(i+1)%q.length],A=a[2]>.15,B=b[2]>.15;if(A)o.push(a);if(A!==B){const t=(.15-a[2])/(b[2]-a[2]);o.push(a.map((v,k)=>v+(b[k]-v)*t))}});if(o.length<3)return;g.beginPath();o.forEach((v,i)=>{const x=W/2+v[0]*f/v[2],y=H*MER+v[1]*f/v[2];i?g.lineTo(x,y):g.moveTo(x,y)});g.closePath();g.fillStyle=boya;g.fill()}
  const gr=(a,b,...c)=>{const q=g.createLinearGradient(...a,...b);c.forEach((v,i)=>q.addColorStop(i/(c.length-1),v));return q};
  function oda(){
    g.fillStyle='#0a0805';g.fillRect(0,0,W,H);const a=izd(-RW,-RH,D),b=izd(RW,-RH,D),c=izd(RW,RH,D),d=izd(-RW,RH,D),Z=.4;
    yuz([[-RW,-RH,D],[RW,-RH,D],[RW,-RH,Z],[-RW,-RH,Z]],gr([0,Math.min(a[1],b[1])],[0,Math.min(a[1],b[1])-H*.32],'#8d650a','#2a1d05','#0a0805'));
    yuz([[-RW,-RH,D],[-RW,RH,D],[-RW,RH,Z],[-RW,-RH,Z]],gr([a[0],0],[a[0]-W*.13,0],'#b57f0c','#4b3307','#120c04'));
    yuz([[RW,-RH,D],[RW,RH,D],[RW,RH,Z],[RW,-RH,Z]],gr([b[0],0],[b[0]+W*.13,0],'#b57f0c','#4b3307','#120c04'));
    yuz([[-RW,RH,D],[RW,RH,D],[RW,RH,Z],[-RW,RH,Z]],gr([0,Math.max(c[1],d[1])],[0,Math.max(c[1],d[1])+H*.30],'#6e4c08','#1e1504','#0a0805'));
    // yerdeki atış yolları ve tavandaki lambalar
    g.lineCap='round';for(let i=-2;i<=2;i++){const p=izd(i*RW*.4,RH,D),q=don(i*RW*.4,RH,3.2);if(q[2]>.2){g.strokeStyle='rgba(245,189,24,.28)';g.lineWidth=1.5;g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(W/2+q[0]*f/q[2],H*MER+q[1]*f/q[2]);g.stroke()}}
    for(const x of[-.5,.5])yuz([[x*RW-.9,-RH,8.6],[x*RW+.9,-RH,8.6],[x*RW+.9,-RH,7.4],[x*RW-.9,-RH,7.4]],'#fff3cf');
    // duvar: düz bakışta tek parça, dönünce ekran sütunları halinde
    const dw=duvar.width,dh=duvar.height;g.setTransform(1,0,0,1,0,0);
    if(Math.abs(yaw)<.0015)g.drawImage(duvar,a[0]*r,a[1]*r,(b[0]-a[0])*r,(d[1]-a[1])*r);
    else{const e=Math.max(2,Math.round(2*r)),x0=Math.max(0,Math.floor(a[2]>.2?a[0]*r:0)),x1=Math.min(cv.width,Math.ceil(b[2]>.2?b[0]*r:cv.width)),c=Math.cos(yaw),q=Math.sin(yaw),X=p=>{const k=(p/r-W/2)/f,t=D/(c-k*q);return[(k*c+q)*t,t]};
      for(let p=x0;p<x1;p+=e){const w=Math.min(e,x1-p),[u]=X(p),[v]=X(p+w),z=X(p+w/2)[1],h=RH*f/z*r,y=(H*MER+Math.tan(pit)*f)*r,U=cl((u+RW)/(2*RW))*dw,V=cl((v+RW)/(2*RW))*dw;if(V-U>.01)g.drawImage(duvar,U,0,V-U,dh,p,y-h-.8*r,w,2*h+1.6*r)}}
    g.setTransform(r,0,0,r,0,0)}
  // ---- hedefler ----
  const yari=h=>PR*h.b*h.v*(D-1.2)/h.z,HZ=D-1.2,bos=()=>{for(let k=0;k<60;k++){const x=(R()*2-1)*RW*.74,y=(R()*1.7-.92)*RH*.74;if(hedef.every(h=>Math.hypot(h.x-x,h.y-y)*f/HZ>PR*3.1))return[x,y]}return[(R()*2-1)*RW*.6,(R()*2-1)*RH*.5]},
    ekle=(b=1)=>{const[x,y]=bos();hedef.push({x,y,z:HZ,b,v:0,t:performance.now(),s:R()*9})};
  function kure(h,n){const[x,y,z]=izd(h.x,h.y,h.z);if(z<.2)return;const R_=yari(h),[gx,gy]=izd(h.x+.35,h.y+.55,D);
    g.fillStyle='rgba(40,20,0,.30)';g.beginPath();g.ellipse(gx,gy,R_*1.02,R_*.98,0,0,TAU);g.fill();
    const q=g.createRadialGradient(x-R_*.34,y-R_*.42,R_*.06,x,y,R_);q.addColorStop(0,'#ffd9c8');q.addColorStop(.16,'#ff7a55');q.addColorStop(.6,h.on?'#f2380f':'#d3261c');q.addColorStop(1,h.on?'#a81d00':'#6d0f0a');g.fillStyle=q;g.beginPath();g.arc(x,y,R_,0,TAU);g.fill();
    g.strokeStyle='#fff6e2';g.lineWidth=Math.max(1.6,R_*.09);g.beginPath();g.arc(x,y,R_*.56,0,TAU);g.stroke();g.fillStyle='#fff6e2';g.beginPath();g.arc(x,y,R_*.16,0,TAU);g.fill();h.px=x;h.py=y;h.R=R_}
  function kir(h){const[x,y]=izd(h.x,h.y,h.z),R_=yari(h);for(let i=0;i<13;i++){const a=i/13*TAU+R()*.5,v=120+260*R();parca.push({x:x+Math.cos(a)*R_*.4,y:y+Math.sin(a)*R_*.4,vx:Math.cos(a)*v,vy:Math.sin(a)*v-90,a:R()*6,w:(R()-.5)*16,b:R_*(.22+.34*R()),t:0,c:R()<.28?'#fff6e2':R()<.5?'#ff6a43':'#c4211a'})}}
  const iziEkle=(x,y)=>{ // ıskalayan atış duvarda iz bırakır
const k=(x-W/2)/f,c=Math.cos(yaw),q=Math.sin(yaw),t=D/(c-k*q),X=(k*c+q)*t,Y=((y-H*MER)/f-Math.tan(pit))*t;if(Math.abs(X)<RW&&Math.abs(Y)<RH){iz.push({x:X,y:Y,t:performance.now()});if(iz.length>14)iz.shift()}};
  // ---- ses: kısa, kısık ----
  const cal=(f0,f1,s,tip='triangle',v=.11)=>{if(!sesli)return;try{ses??=new(self.AudioContext||self.webkitAudioContext)();const t=ses.currentTime,o=ses.createOscillator(),k=ses.createGain();o.type=tip;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+s);k.gain.setValueAtTime(v,t);k.gain.exponentialRampToValueAtTime(.0008,t+s);o.connect(k).connect(ses.destination);o.start(t);o.stop(t+s)}catch(e){}};
  // ---- oyun akışı ----
  const yaz=(s,v)=>{const e=$(s);if(e&&e.textContent!==v)e.textContent=v},durum=h=>{hal=h;kok.dataset.hal=h;document.body.classList.toggle('nisanda',h==='oyna'||h==='say')};
  const ADLAR={vur:'Vur',takip:'Takip',refleks:'Refleks'},NASIL={vur:'30 saniyede vurabildiğin kadar hedef vur.',takip:dokun?'Parmağını sürükle, nişanı 20 saniye hedefin üstünde tut.':'Nişanı 20 saniye hedefin üstünde tut, tıklama yok.',refleks:'Hedef çıkar çıkmaz vur. Sekiz tur.'};
  function sec(k){tur=k;$$('[data-tur]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tur===k));yaz('.nasil',NASIL[k]);const e=oku('en-'+k,null);yaz('.eniyi',e===null?'':'En iyin: '+birim(k,e));if(hal==='sonuc')bekle()}
  const birim=(k,v)=>k==='vur'?v+' hedef':k==='takip'?'%'+v:v+' ms';
  function bekle(){durum('bekle');hedef=[];yaw=pit=0;for(let i=0;i<3;i++)ekle();birak()}
  const birak=()=>{if(document.pointerLockElement===cv)document.exitPointerLock()};
  async function kilitle(){if(dokun||!cv.requestPointerLock)return;try{const p=cv.requestPointerLock({unadjustedMovement:true});await p}catch(e){try{await cv.requestPointerLock()}catch(x){kok.classList.add('kilitsiz')}}}
  function basla(){S={vur:0,atis:0,top:0,ic:0,ms:[],erken:0};hedef=[];parca=[];iz=[];yaw=pit=0;durum('say');geri=performance.now();sayac=4;kilitle();try{ses?.resume?.()}catch(e){}kok.scrollIntoView({block:'start',behavior:'instant'})}
  function ac(){durum('oyna');t0=performance.now();sure=tur==='vur'?30:tur==='takip'?20:1e9;S.son=t0;if(tur==='vur')for(let i=0;i<3;i++)ekle();else if(tur==='takip'){hedef=[{x:0,y:0,z:HZ,b:1.25,v:0,t:t0,s:R()*99}]}else sirada()}
  const sirada=()=>{hedef=[];S.cik=performance.now()+700+R()*1700};
  function bitir(){birak();hedef=[];const k=tur,ort=S.ms.length?Math.round(S.ms.reduce((a,b)=>a+b,0)/S.ms.length):0,isa=S.atis?Math.round(S.vur/S.atis*100):0,v=k==='vur'?S.vur:k==='takip'?Math.round(S.ic/Math.max(.1,S.top)*100):ort,e=oku('en-'+k,null),yeni=v>0&&(e===null||(k==='refleks'?v<e:v>e));if(yeni)sakla('en-'+k,v);
    const L=k==='vur'?[[20,'Isınma turuydu, sayılmaz.'],[35,'El alıştı. Bir tur daha.'],[50,'Takımda yerin hazır.'],[1e9,'Bu el boş durmasın, gel oturalım.']]:k==='takip'?[[35,'Hedef senden hızlıydı.'],[60,'Fena değil, titreme azaldı.'],[80,'Sprey kontrolü sende.'],[1e9,'Nişanı hedefe yapıştırmışsın.']]:[[230,'Bu refleksle ilk sen vurursun.'],[300,'Hızlısın. 250’nin altını dene.'],[400,'Ortalama bir el. Kahve iç, tekrar gel.'],[1e9,'Uyku sersemi misin? Bir daha.']];
    yaz('.puan b',k==='takip'?'%'+v:String(v));yaz('.puan small',k==='vur'?'hedef':k==='takip'?'hedefin üstünde':'ms ortalama');yaz('.soz_',L.find(q=>v<q[0])[1]);
    yaz('.ayr',k==='vur'?S.vur?`İsabet %${isa}, hedef başına ${ort} ms${yeni?'. Yeni rekorun!':''}`:'Hiç hedef vurulmadı':k==='takip'?`20 saniye${yeni?'. Yeni rekorun!':''}`:`En hızlın ${S.ms.length?Math.round(Math.min(...S.ms)):0} ms${S.erken?`, ${S.erken} erken atış`:''}${yeni?'. Yeni rekorun!':''}`);
    $('.meydan').href=paylas(`Dost’un aim alanında ${ADLAR[k]} çalışmasında ${birim(k,v)} yaptım. Geçebilir misin? ${location.origin.startsWith('http')&&!/claude/.test(location.host)?location.origin:'https://dostkafe.vercel.app'}/#oyunlar`);
    durum('sonuc');cal(520,780,.16);setTimeout(()=>cal(780,1040,.22),120);setTimeout(()=>$('.tekrar')?.focus({preventScroll:true}),60)}
  function ates(x,y){
    if(hal==='bekle'){const h=hedef.find(h=>Math.hypot(h.px-x,h.py-y)<h.R+8);if(h){kir(h);cal(900,520,.07);basla()}return}
    if(hal!=='oyna'||tur==='takip')return;const n=performance.now();S.atis++;
    const h=hedef.filter(h=>h.v>.25).sort((a,b)=>Math.hypot(a.px-x,a.py-y)-Math.hypot(b.px-x,b.py-y))[0];
    if(h&&Math.hypot(h.px-x,h.py-y)<=h.R+(dokun?9:2)){kir(h);cal(1150,560,.07);S.vur++;hedef.splice(hedef.indexOf(h),1);const m=n-(tur==='refleks'?h.t:S.son);S.ms.push(m);S.son=n;uc.push({x,y:y-h.R,t:n,m:Math.round(m)+' ms'});if(tur==='vur')ekle();else S.ms.length>=8?setTimeout(bitir,350):sirada()}
    else{iziEkle(x,y);cal(150,60,.08,'square',.05);if(tur==='refleks'&&!hedef.length){S.erken++;S.cik=n+900+R()*1400}}}
  function ciz(n){
    const dt=cl((n-son)/1000,.001,.05);son=n;const ek=x=>1-Math.exp(-dt*x);
    if(hal==='say'){const k=3-Math.floor((n-geri)/620);if(k!==sayac){sayac=k;if(k>0)cal(440,430,.09);else ac()}}
    if(!kilit){const bx=dokun?0:(fx/W-.5)*.07,by=dokun?0:(fy/H-.5)*-.05,q=calm||hal==='sonuc'?0:1;yaw+=(bx*q-yaw)*ek(6);pit+=(by*q-pit)*ek(6)}
    if(hal==='oyna'){const k=(n-t0)/1000;
      if(tur==='refleks'){if(!hedef.length&&S.ms.length<8&&n>=S.cik){ekle(.92);hedef[0].t=n;hedef[0].v=1;cal(1400,1380,.03,'sine',.04)}}
      else if(k>=sure)return bitir();
      if(tur==='takip'){const h=hedef[0],a=h.s+k;h.x=RW*.62*(.62*Math.sin(a*1.13)+.38*Math.sin(a*2.31+1.7));h.y=RH*.50*(.6*Math.sin(a*1.57+.6)+.4*Math.sin(a*2.9));const[X,Y]=izd(h.x,h.y,h.z),nx=kilit?W/2:fx,ny=kilit?H*MER:fy,ic=(!dokun||basili)&&Math.hypot(X-nx,Y-ny)<yari(h);h.on=ic;S.top+=dt;if(ic)S.ic+=dt;yaz('.hud .a','%'+Math.round(S.ic/Math.max(.1,S.top)*100))}
      else yaz('.hud .a',tur==='vur'?String(S.vur):`${Math.min(8,S.ms.length+1)} / 8`);
      yaz('.hud .b',tur==='refleks'?(S.ms.length?Math.round(S.ms.at(-1))+' ms':'bekle'):Math.max(0,Math.ceil(sure-k))+' sn')}
    oda();
    for(const q of iz){const[x,y,z]=izd(q.x,q.y,D);if(z<.2)continue;const o=cl(1-(n-q.t-2600)/900);g.globalAlpha=o;g.fillStyle='#2b1a00';g.beginPath();g.arc(x,y,4.4,0,TAU);g.fill();g.strokeStyle='rgba(43,26,0,.55)';g.lineWidth=1.2;g.beginPath();for(let i=0;i<5;i++){const a=q.t%7+i*1.26;g.moveTo(x+Math.cos(a)*4,y+Math.sin(a)*4);g.lineTo(x+Math.cos(a)*(9+i),y+Math.sin(a)*(9+i))}g.stroke();g.globalAlpha=1}
    hedef.forEach((h,i)=>{h.v=calm?1:h.v+(1-h.v)*ek(18);const y=h.y;if(hal==='bekle'&&!calm)h.y+=Math.sin(n/700+h.s)*.1;kure(h,n);h.y=y});
    parca=parca.filter(p=>(p.t+=dt)<.75);for(const p of parca){p.vy+=1150*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=p.w*dt;g.globalAlpha=cl((.75-p.t)/.3);g.fillStyle=p.c;g.save();g.translate(p.x,p.y);g.rotate(p.a);g.beginPath();g.moveTo(-p.b*.6,-p.b*.4);g.lineTo(p.b*.7,-p.b*.1);g.lineTo(-p.b*.1,p.b*.6);g.closePath();g.fill();g.restore()}g.globalAlpha=1;
    uc=uc.filter(u=>n-u.t<650);g.textAlign='center';g.font='900 26px "Sofia Sans Extra Condensed",sans-serif';for(const u of uc){const k=(n-u.t)/650;g.globalAlpha=1-k*k;g.lineWidth=5;g.strokeStyle='#120d00';g.strokeText(u.m,u.x,u.y-10-26*k);g.fillStyle='#fff6e2';g.fillText(u.m,u.x,u.y-10-26*k)}g.globalAlpha=1;
    // nişan
    if((hal==='oyna'||hal==='say')&&(!dokun||tur==='takip'&&basili)){const x=kilit?W/2:fx,y=kilit?H*MER:fy;for(const[c,w]of[['#120d00',5],['#7dff5c',2.4]]){g.strokeStyle=c;g.lineWidth=w;g.lineCap='butt';g.beginPath();for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){g.moveTo(x+a*5,y+b*5);g.lineTo(x+a*13,y+b*13)}g.stroke()}}
    if(hal==='say'&&sayac>0){const k=((n-geri)%620)/620;g.globalAlpha=1-k*.5;g.font=`900 ${Math.min(W*.42,H*.4)*(1.1-.2*k)}px "Sofia Sans Extra Condensed",sans-serif`;g.textBaseline='middle';g.lineWidth=14;g.strokeStyle='#120d00';g.lineJoin='round';g.strokeText(sayac,W/2,H*MER);g.fillStyle='#fff6e2';g.fillText(sayac,W/2,H*MER);g.textBaseline='alphabetic';g.globalAlpha=1}
  }
  let calisiyor=false;const dongu=n=>{if(!gor||!duvar){calisiyor=false;return}ciz(n);requestAnimationFrame(dongu)},uyan=()=>{if(!calisiyor&&gor&&duvar){calisiyor=true;son=performance.now();requestAnimationFrame(dongu)}};
  // ---- girişler ----
  const yer=e=>{const b=cv.getBoundingClientRect();fx=e.clientX-b.left;fy=e.clientY-b.top-(dokun&&tur==='takip'&&hal==='oyna'?64:0)};
  cv.addEventListener('pointerdown',e=>{if(e.button)return;if(!kilit)yer(e);basili=true;if(hal==='oyna'||hal==='say')e.preventDefault();ates(kilit?W/2:fx,kilit?H*MER:fy)});
  cv.addEventListener('pointermove',e=>{if(kilit){const k=(DER[oyun]*hass)*Math.PI/180,q=e.getCoalescedEvents?.()??[e];for(const c of q.length?q:[e]){yaw=cl(yaw+c.movementX*k,-.95,.95);pit=cl(pit-c.movementY*k,-.7,.7)}}else yer(e)});
  addEventListener('pointerup',()=>basili=false);addEventListener('pointercancel',()=>basili=false);cv.addEventListener('contextmenu',e=>{if(hal!=='bekle')e.preventDefault()});
  cv.addEventListener('touchmove',e=>{if(hal==='oyna'||hal==='say')e.preventDefault()},{passive:false});
  document.addEventListener('pointerlockchange',()=>{const v=document.pointerLockElement===cv;if(!v&&kilit&&(hal==='oyna'||hal==='say')){kilit=false;return bekle()}kilit=v;if(v)yaw=pit=0});
  document.addEventListener('pointerlockerror',()=>kok.classList.add('kilitsiz'));
  addEventListener('keydown',e=>{if(e.key==='Escape'&&(hal==='oyna'||hal==='say')&&!kilit)bekle()});
  let oyun=oku('oyun','cs2'),hass=oku('hass',1.2);const hs=$('#hass'),oy=$('#hoyun');hs.value=hass;oy.value=oyun;
  hs.addEventListener('input',()=>{const v=parseFloat(hs.value.replace(',','.'));if(v>0&&v<=20){hass=v;sakla('hass',v)}});
  // oyun değişince hassasiyet aynı el hareketine denk gelecek sayıya çevrilir
  oy.addEventListener('change',()=>{hass=+(hass*DER[oyun]/DER[oy.value]).toFixed(3);oyun=oy.value;hs.value=hass;sakla('oyun',oyun);sakla('hass',hass)});
  const sb=$('.ses'),sesY=()=>{sb.setAttribute('aria-pressed',sesli);sb.textContent=sesli?'Ses açık':'Ses kapalı'};sb.onclick=()=>{sesli=!sesli;sakla('ses',sesli);sesY()};sesY();
  $$('[data-tur]').forEach(b=>b.onclick=()=>sec(b.dataset.tur));$$('.basla,.tekrar').forEach(b=>b.onclick=e=>{const k=cv.getBoundingClientRect();if(e.clientX){fx=e.clientX-k.left;fy=e.clientY-k.top}else{fx=W/2;fy=H*MER}basla()});$('.cik').onclick=bekle;$('.vazgec').onclick=()=>{birak();bekle()};
  new ResizeObserver(boy).observe(cv);boy();sec('vur');bekle();document.fonts?.ready.then(()=>{boy();return document.fonts.load('900 80px "Sofia Sans Extra Condensed"')}).then(boy,()=>{});
  new IntersectionObserver(([e])=>{gor=e.isIntersecting;if(gor)uyan();else if(hal==='oyna'||hal==='say'){birak();bekle()}}).observe(cv);
  return{kapat(){if(hal!=='bekle'){birak();bekle()}},boy}
}
