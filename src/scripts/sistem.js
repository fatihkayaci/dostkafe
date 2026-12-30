// Sistem sayfası: giriş (kasanın ışıkları yanar; aşağı kaydırdıkça patlar, yukarı çıkınca toplanır), Gold/VIP geçişi, parça detayı ve altta kişi-saat hesabı
const cl=(x,a,b)=>Math.min(b,Math.max(a,x)),bekle=ms=>new Promise(r=>setTimeout(r,ms));
export function sistemKur(sayfa){
  const s=sayfa.querySelector('#sis'),$=q=>s.querySelector(q),P=[...s.querySelectorAll('.spr')],CAM=[...s.querySelectorAll('.sac i')],kasa=$('.kasa'),flas=$('.flas'),cv=$('canvas'),dt=$('.dt'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  let sira=0,sec=null;
  const res=t=>[...s.querySelectorAll('img')].filter(i=>!i.closest(t==='gold'?'.v':'.g'));
  // görseller açılmadan patlatma; ama 3 saniyeden fazla da bekletme
  const yukle=t=>Promise.race([Promise.all(res(t).map(i=>{i.loading='eager';return i.decode().catch(()=>{})})),bekle(3000)]);
  // ---- kıvılcım: bir kez çizilir, sonra durur ----
  let kivNo=0;
  function kivilcim(vip,g=1){
    const no=++kivNo,W=cv.width=s.clientWidth,H=cv.height=s.clientHeight,x=cv.getContext('2d'),k=kasa.getBoundingClientRect(),b=s.getBoundingClientRect(),X=k.left-b.left+k.width/2,Y=k.top-b.top+k.height/2,o=Math.min(W,H*1.7),L=[];
    for(let i=0;i<110*g;i++){const a=Math.random()*6.283,h=(.35+Math.random()**2*1.9)*o;L.push({a,x:X,y:Y,vx:Math.cos(a)*h,vy:Math.sin(a)*h*.8,o:.35+Math.random()*.75,k:1+Math.random()*2.2})}
    const t0=performance.now();let son=t0;(function kare(n){if(no!==kivNo)return;const t=(n-t0)/1000,d=Math.min(.04,Math.max(0,(n-son)/1000));son=n;x.clearRect(0,0,W,H);if(t>1.7)return;const f=Math.exp(-3.2*d);
      x.globalCompositeOperation='lighter';x.lineCap='round';for(const p of L){if(t>p.o)continue;p.vx*=f;p.vy=p.vy*f+o*.5*d;const q=1-t/p.o;x.strokeStyle=vip?`rgba(${150+90*q|0},${200+40*q|0},255,${q})`:`rgba(255,${150+90*q|0},${50+130*q|0},${q})`;x.lineWidth=p.k*(.4+q);x.beginPath();x.moveTo(p.x,p.y);p.x+=p.vx*d;p.y+=p.vy*d;x.lineTo(p.x-p.vx*.018,p.y-p.vy*.018);x.stroke()}
      requestAnimationFrame(kare)})(t0)}
  // ---- patlama kaydırmayla ilerler: g kaydırmanın yeri (0-1), m Gold/VIP geçişinde kasaya toplayıp geri açan çarpan, e parçaların açıklığı ----
  const yol=s.parentNode,PAY=1.25,ESIK=.1,arka=$('.arka'),HEP=[...P.map(p=>p.firstElementChild),...CAM.map(c=>c.firstElementChild)],kp=[...s.querySelectorAll('.kp')],bs=[...s.querySelectorAll('.bs')];
  let U=[],g=0,m=1,e=-1,acikMi=false,donuyor=false,once_=0;
  // parçadan kasanın ortasına giden yol
  const olc=()=>{const k=kasa.offsetParent?[kasa.offsetLeft,kasa.offsetTop]:[0,0];U=[...P.map(p=>[k[0]-p.offsetLeft,k[1]-p.offsetTop]),...CAM.map(c=>[k[0]-c.offsetLeft-c.offsetWidth/2,k[1]-c.offsetTop-c.offsetHeight/2])]};
  const hedef=()=>calm?1:cl(-yol.getBoundingClientRect().top/(innerHeight*PAY),0,1);
  function ciz(){
    const y=cl((g-ESIK)/(1-ESIK),0,1)*m;if(y===e&&!(g<ESIK*1.4))return;const vip=s.dataset.t==='vip',eski=e;e=y;
    HEP.forEach((h,i)=>{const[x,b]=U[i],n=P.length,c=i>=n,q=cl((y-(c?(i%4)*.015:(i%n)*.022))/.84,0,1),k=1-(1-q)**2.5,r=(i%2?1:-1)*(c?120+i*17:42+i*9)*(1-k),d=c?.05:.14;h.style.transform=k>=1?'none':`translate(${(x*(1-k)).toFixed(1)}px,${(b*(1-k)).toFixed(1)}px) scale(${(d+(1-d)*k).toFixed(4)}) rotate(${r.toFixed(2)}deg)`;h.style.opacity=cl(q/.07,0,1);if(!c)P[i].style.visibility=q>0?'visible':'hidden'});
    const a=1-(1-cl(y/.75,0,1))**2.2,on=cl(g/ESIK,0,1)*(1-cl(y/.05,0,1));arka.style.opacity=(.1+.16*on+.9*cl(y/.16,0,1)).toFixed(3);arka.firstElementChild.style.transform=arka.lastElementChild.style.transform=`scale(${(.5+.06*on+.78*a).toFixed(4)})`;
    // kasa: kapalıyken biraz büyük, patlamadan hemen önce kaydırdıkça sarsılır
    const t=on*on*4.5;kasa.style.transform=`translate(${(Math.sin(g*900)*t).toFixed(1)}px,${(Math.cos(g*760)*t).toFixed(1)}px) scale(${(1+.07*(1-a)+.03*on).toFixed(4)})`;
    const ac=y>0;kp.forEach(i=>i.style.opacity=ac?0:1);bs.forEach(i=>i.style.opacity=ac?1:0);
    s.classList.toggle('ucuyor',y<.86);s.classList.toggle('kapali',y<.6);if(y<.6&&sec)kapat();
    if(ac&&eski<=0&&!calm)gum(vip)}
  // patlama anı: ışık, kıvılcım, sarsıntı
  const gum=vip=>{flas.animate([{opacity:1,transform:'scale(.5)'},{opacity:.95,transform:'scale(1)',offset:.12},{opacity:0,transform:'scale(1.5)'}],{duration:620,easing:'ease-out'});s.animate([[0,0],[-9,6],[8,-5],[-5,-4],[3,2],[0,0]].map(([x,y])=>({transform:`translate(${x}px,${y}px)`})),{duration:340});kivilcim(vip)};
  function kos(n){const f=1-Math.exp(-Math.min(.05,Math.max(.001,(n-once_)/1000))/.1),h=hedef();once_=n;g=Math.abs(h-g)<.0008?h:g+(h-g)*f;ciz();if(g===h){donuyor=false;return}requestAnimationFrame(kos)}
  const surdur=()=>{if(acikMi&&!donuyor){donuyor=true;once_=performance.now();requestAnimationFrame(kos)}};
  addEventListener('scroll',surdur,{passive:true});addEventListener('resize',()=>{if(acikMi){olc();e=-1;ciz();surdur()}});
  const kay_=(den,son,ms,eg)=>new Promise(r=>{const no=sira,b=performance.now();(function k(n){if(no!==sira)return r();const t=cl((n-b)/ms,0,1);m=den+(son-den)*eg(t);ciz();t<1?requestAnimationFrame(k):r()})(b)});
  // ---- derinlik: fare gezince yakındaki parçalar uzaktakilerden çok kayar ----
  if(!calm&&matchMedia('(hover:hover) and (pointer:fine)').matches){
    const K=[...s.querySelectorAll('.der,.sac i,.kasa .ks')].map(e=>[e,+(e.closest('[data-d]')?.dataset.d||0)]);let hx=0,hy=0,x=0,y=0,calis=false,son=0;
    const kare=n=>{const f=1-Math.exp(-Math.min(.05,(n-son)/1000)/.12);son=n;x+=(hx-x)*f;y+=(hy-y)*f;const bit=Math.abs(hx-x)+Math.abs(hy-y)<.002;for(const[e,d]of K)e.style.transform=`translate3d(${(-x*d*26).toFixed(2)}px,${(-y*d*17).toFixed(2)}px,0)`;if(bit)calis=false;else requestAnimationFrame(kare)},basla=()=>{if(!calis){calis=true;son=performance.now();requestAnimationFrame(kare)}};
    s.addEventListener('pointermove',e=>{hx=e.clientX/innerWidth*2-1;hy=e.clientY/innerHeight*2-1;basla()},{passive:true});s.addEventListener('pointerleave',()=>{hx=hy=0;basla()})}
  // ---- Gold / VIP ----
  function yazTur(t){s.dataset.t=t;s.querySelectorAll('.tur button,.kr button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===t))}
  async function tur(t){if(t===s.dataset.t)return;hesapla({masa:t==='vip'?'VIP':'Gold'});const no=++sira;m=1;
    if(sec||calm||e<=0){yukle(t);yazTur(t);if(sec)detay(sec,true);return}
    // parçalar kasaya toplanır, kasa değişir, yeniden patlar
    yukle(t);await kay_(1,0,360,x=>x*x*x);if(no!==sira)return;yazTur(t);await yukle(t);if(no!==sira)return;await kay_(0,1,1100,x=>1-(1-x)**2)}
  s.querySelectorAll('.tur button,.kr button').forEach(b=>b.addEventListener('click',()=>tur(b.dataset.t)));
  // ---- parça detayı ----
  const uzun=(p,k)=>p.querySelector(`.et b.${k}`).textContent;
  function detay(p,ayni){
    const t=s.dataset.t==='vip'?'v':'g';if(!ayni){if(sec){sec.classList.remove('sec');sec.style.transform=''}sec=p}
    dt.querySelector('small').textContent=p.dataset.ad;const h=dt.querySelector('h2');h.textContent=uzun(p,t);h.style.setProperty('--h',Math.max(5,h.textContent.length));dt.querySelector('p').textContent=p.dataset.ne;
    dt.querySelectorAll('.kr button').forEach((b,i)=>{b.lastElementChild.textContent=i?p.dataset.v:p.dataset.g;b.setAttribute('aria-pressed',b.dataset.t===s.dataset.t)});
    if(ayni)return;dt.hidden=false;dt.style.animation='none';dt.offsetWidth;dt.style.animation='';s.classList.add('acik_');p.classList.add('sec');yerles();dt.querySelector('.kpt').focus({preventScroll:true})}
  // seçilen parça büyüyüp yanına (telefonda üstüne) gelir
  function yerles(){if(!sec)return;const W=s.clientWidth,H=s.clientHeight,dik=W<H,w=sec.offsetWidth,h=sec.firstElementChild.offsetHeight,ust=dik?90:0,alt=dik?dt.offsetTop-10:H,k=Math.min((dik?W*.82:W*.42)/w,(alt-ust)*(dik?.9:.66)/h),X=dik?W/2:W*.275,Y=(ust+alt)/2;sec.style.transform=`translate(-50%,-50%) translate(${(X-sec.offsetLeft).toFixed(1)}px,${(Y-sec.offsetTop).toFixed(1)}px) scale(${k.toFixed(3)})`}
  function kapat(){if(!sec)return;sec.classList.remove('sec');sec.style.transform='';s.classList.remove('acik_');dt.hidden=true;const g=sec;sec=null;g.focus({preventScroll:true})}
  const kay=d=>detay(P[(P.indexOf(sec)+d+P.length)%P.length]);
  P.forEach(p=>p.addEventListener('click',e=>{e.stopPropagation();if(!s.classList.contains('kapali')&&p!==sec)detay(p)}));
  dt.addEventListener('click',e=>e.stopPropagation());dt.querySelector('.kpt').onclick=kapat;dt.querySelector('.onc').onclick=()=>kay(-1);dt.querySelector('.sn').onclick=()=>kay(1);s.addEventListener('click',e=>{if(sec&&!e.target.closest('.dt'))kapat()});
  addEventListener('keydown',e=>{if(!sec||sayfa.hidden)return;if(e.key==='Escape')kapat();else if(e.key==='ArrowRight')kay(1);else if(e.key==='ArrowLeft')kay(-1)});addEventListener('resize',yerles);
  // ---- hesap ----
  const h=sayfa.querySelector('.hesap'),H=q=>h.querySelector(q),d={masa:'Gold',kisi:2,saat:3},EN={kisi:()=>d.masa==='VIP'?6:18,saat:()=>15};let once=0;
  function hesapla(y){Object.assign(d,y);for(const k of['kisi','saat']){d[k]=cl(d[k],1,EN[k]());const e=H(`[data-k=${k}]`),[x,,y]=e.children;e.children[1].textContent=d[k];x.disabled=d[k]<=1;y.disabled=d[k]>=EN[k]()}
    h.querySelectorAll('[data-m]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===d.masa));const f=+h.dataset[d.masa.toLowerCase()],t=f*d.kisi*d.saat,b=H('.tut b');H('.tut').style.setProperty('--h',String(t).length);b.textContent=t;H('.kb').hidden=d.kisi<2;H('.kb span').textContent=f*d.saat;
    H('.ht .btn').href=h.dataset.wa+encodeURIComponent(`Merhaba, ${d.kisi} kişi ${d.saat} saat ${d.masa} masa ayırtmak istiyorum.`);if(once&&t!==once&&!calm)b.animate([{transform:`translateY(${t>once?70:-70}%)`,opacity:0},{transform:'none',opacity:1}],{duration:320,easing:'cubic-bezier(.16,.9,.25,1)'});once=t}
  h.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.m)hesapla({masa:b.dataset.m});else{const e=b.parentNode,k=e.dataset.k;hesapla({[k]:d[k]+(b===e.firstElementChild?-1:1)})}});hesapla({});
  return{async gir(){const no=++sira;kapat();m=1;acikMi=true;s.classList.add('bekle');await yukle(s.dataset.t);if(no!==sira)return;olc();g=hedef();e=-1;ciz();s.classList.remove('bekle');
      // ışıklar titreyerek yanar
      if(!calm&&g<ESIK)kasa.firstElementChild.parentNode.animate([[0,.04],[.14,.04],[.15,.5],[.2,.5],[.21,.08],[.34,.08],[.35,.9],[.4,.9],[.41,.3],[.5,.3],[.6,1],[1,1]].map(([o,v])=>({offset:o,filter:`brightness(${v})`})),{duration:1100});
      setTimeout(()=>{if(no===sira)res(s.dataset.t==='vip'?'gold':'vip').forEach(i=>i.loading='eager')},2500)},
    cik(){sira++;kivNo++;acikMi=false;kapat();s.classList.add('bekle')}}
}
