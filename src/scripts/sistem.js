// Sistem sayfası: giriş (kasanın ışıkları yanar, patlar, parçalar havada kalır), Gold/VIP geçişi, parça detayı ve altta kişi-saat hesabı
const cl=(x,a,b)=>Math.min(b,Math.max(a,x)),bekle=ms=>new Promise(r=>setTimeout(r,ms));
export function sistemKur(sayfa){
  const s=sayfa.querySelector('#sis'),$=q=>s.querySelector(q),P=[...s.querySelectorAll('.spr')],CAM=[...s.querySelectorAll('.sac i')],kasa=$('.kasa'),flas=$('.flas'),cv=$('canvas'),dt=$('.dt'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  let sira=0,hazir=null,sec=null,geri=null;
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
  // parçanın kasaya olan uzaklığı
  const uzak=(L=P)=>{const k=kasa.getBoundingClientRect(),kx=k.left+k.width/2,ky=k.top+k.height/2;return L.map(p=>{const r=p.getBoundingClientRect();return[kx-r.left-r.width/2,ky-r.top-(p.firstElementChild.offsetHeight||r.height)/2]})};
  const an=(e,k,o)=>e.animate(k,{fill:'backwards',...o});
  function dagil(vip,sure){
    s.classList.remove('bekle');s.classList.add('ucuyor');const U=uzak();
    P.forEach((p,i)=>{const[x,y]=U[i],r=(i%2?1:-1)*(35+i*9);an(p.firstElementChild,[{transform:`translate(${x}px,${y}px) scale(.16) rotate(${r}deg)`,opacity:0,easing:'cubic-bezier(.08,.75,.2,1)'},{opacity:1,offset:.05},{transform:`translate(${-x*.13}px,${-y*.13}px) scale(1.1) rotate(${-r*.12}deg)`,offset:.36,easing:'cubic-bezier(.45,0,.2,1)'},{transform:'none',opacity:1}],{duration:sure})});
    const V=uzak(CAM);CAM.forEach((c,i)=>{const[x,y]=V[i],r=(i%2?1:-1)*(90+i*23);an(c.firstElementChild,[{transform:`translate(${x}px,${y}px) scale(.05) rotate(${r}deg)`,opacity:0,easing:'cubic-bezier(.06,.8,.2,1)'},{opacity:1,offset:.06},{transform:'none',opacity:1}],{duration:sure*(.8+i%4*.12)})});
    an($('.arka'),[{transform:'scale(.35)',opacity:0},{opacity:1,offset:.18},{transform:'none',opacity:1}],{duration:sure*.85,easing:'cubic-bezier(.1,.8,.2,1)'});
    an(flas,[{opacity:1,transform:'scale(.5)'},{opacity:.95,transform:'scale(1)',offset:.12},{opacity:0,transform:'scale(1.5)'}],{duration:620,easing:'ease-out'});
    an(kasa,[{transform:'scale(1.16)'},{transform:'scale(.95)',offset:.3},{transform:'none'}],{duration:760,easing:'cubic-bezier(.2,.8,.2,1)'});
    const S=[[0,0],[-9,6],[8,-5],[-5,-4],[3,2],[0,0]].map(([x,y])=>({transform:`translate(${x}px,${y}px)`}));an(s,S,{duration:340});kivilcim(vip)}
  async function patlat(ilk){
    const no=++sira,vip=s.dataset.t==='vip';if(calm){s.classList.remove('bekle');return}
    s.classList.add('bekle');s.classList.remove('ucuyor');await(hazir=yukle(s.dataset.t));if(no!==sira)return;
    // ışıklar titreyerek yanar, kasa sarsılır
    const f=ilk?1150:0;if(f){kasa.animate([[0,.04],[.14,.04],[.15,.5],[.2,.5],[.21,.08],[.34,.08],[.35,.9],[.4,.9],[.41,.3],[.5,.3],[.6,1],[.88,1],[1,2.1]].map(([o,v])=>({offset:o,filter:`brightness(${v})`})),{duration:f,fill:'backwards'});
      const T=[];for(let i=0;i<=16;i++)T.push({transform:`translate(${(i%2?1:-1)*i*.32}px,${(i%3-1)*i*.22}px) scale(${1-.05*i/16})`});kasa.animate(T,{duration:480,delay:f-480});await bekle(f);if(no!==sira)return}
    dagil(vip,ilk?1500:1150);await bekle(ilk?620:480);if(no===sira)s.classList.remove('ucuyor');if(no===sira&&ilk)setTimeout(()=>res(vip?'gold':'vip').forEach(i=>i.loading='eager'),1500)}
  // ---- derinlik: fare gezince yakındaki parçalar uzaktakilerden çok kayar ----
  if(!calm&&matchMedia('(hover:hover) and (pointer:fine)').matches){
    const K=[...s.querySelectorAll('.der,.sac i,.kasa .ks,.arka')].map(e=>[e,+(e.closest('[data-d]')?.dataset.d||0)]);let hx=0,hy=0,x=0,y=0,calis=false,son=0;
    const kare=n=>{const f=1-Math.exp(-Math.min(.05,(n-son)/1000)/.12);son=n;x+=(hx-x)*f;y+=(hy-y)*f;const bit=Math.abs(hx-x)+Math.abs(hy-y)<.002;for(const[e,d]of K)e.style.transform=`translate3d(${(-x*d*26).toFixed(2)}px,${(-y*d*17).toFixed(2)}px,0)`;if(bit)calis=false;else requestAnimationFrame(kare)},basla=()=>{if(!calis){calis=true;son=performance.now();requestAnimationFrame(kare)}};
    s.addEventListener('pointermove',e=>{hx=e.clientX/innerWidth*2-1;hy=e.clientY/innerHeight*2-1;basla()},{passive:true});s.addEventListener('pointerleave',()=>{hx=hy=0;basla()})}
  // ---- Gold / VIP ----
  function yazTur(t){s.dataset.t=t;s.querySelectorAll('.tur button,.kr button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===t))}
  async function tur(t){if(t===s.dataset.t)return;hesapla({masa:t==='vip'?'VIP':'Gold'});
    if(sec||calm||s.classList.contains('bekle')){yazTur(t);if(sec)detay(sec,true);return}
    const no=++sira;yukle(t);s.classList.add('ucuyor');const U=uzak();P.forEach((p,i)=>p.firstElementChild.animate([{transform:'none',opacity:1},{opacity:1,offset:.8},{transform:`translate(${U[i][0]}px,${U[i][1]}px) scale(.16) rotate(${i%2?50:-50}deg)`,opacity:0}],{duration:330,easing:'cubic-bezier(.6,0,.9,.4)',fill:'forwards'}));
    kasa.animate([{transform:'none'},{transform:'scale(.93)'}],{duration:330,fill:'forwards'});await bekle(330);if(no!==sira)return;
    yazTur(t);await yukle(t);if(no!==sira)return;P.forEach(p=>p.firstElementChild.getAnimations().forEach(a=>a.cancel()));kasa.getAnimations().forEach(a=>a.cancel());patlat(false)}
  s.querySelectorAll('.tur button,.kr button').forEach(b=>b.addEventListener('click',()=>tur(b.dataset.t)));
  // ---- parça detayı ----
  const uzun=(p,k)=>p.querySelector(`.et b.${k}`).textContent;
  function detay(p,ayni){
    const t=s.dataset.t==='vip'?'v':'g';if(!ayni){if(sec){sec.classList.remove('sec');sec.style.transform=''}else geri=p;sec=p}
    dt.querySelector('small').textContent=p.dataset.ad;const h=dt.querySelector('h2');h.textContent=uzun(p,t);h.style.setProperty('--h',Math.max(5,h.textContent.length));dt.querySelector('p').textContent=p.dataset.ne;
    dt.querySelectorAll('.kr button').forEach((b,i)=>{b.lastElementChild.textContent=i?p.dataset.v:p.dataset.g;b.setAttribute('aria-pressed',b.dataset.t===s.dataset.t)});
    if(ayni)return;dt.hidden=false;dt.style.animation='none';dt.offsetWidth;dt.style.animation='';s.classList.add('acik_');p.classList.add('sec');yerles();dt.querySelector('.kpt').focus({preventScroll:true})}
  // seçilen parça büyüyüp yanına (telefonda üstüne) gelir
  function yerles(){if(!sec)return;const W=s.clientWidth,H=s.clientHeight,dik=W<H,w=sec.offsetWidth,h=sec.firstElementChild.offsetHeight,ust=dik?90:0,alt=dik?dt.offsetTop-10:H,k=Math.min((dik?W*.82:W*.42)/w,(alt-ust)*(dik?.9:.66)/h),X=dik?W/2:W*.275,Y=(ust+alt)/2;sec.style.transform=`translate(-50%,-50%) translate(${(X-sec.offsetLeft).toFixed(1)}px,${(Y-sec.offsetTop).toFixed(1)}px) scale(${k.toFixed(3)})`}
  function kapat(){if(!sec)return;sec.classList.remove('sec');sec.style.transform='';s.classList.remove('acik_');dt.hidden=true;const g=sec;sec=null;g.focus({preventScroll:true})}
  const kay=d=>detay(P[(P.indexOf(sec)+d+P.length)%P.length]);
  P.forEach(p=>p.addEventListener('click',e=>{e.stopPropagation();if(!s.classList.contains('bekle')&&p!==sec)detay(p)}));
  dt.addEventListener('click',e=>e.stopPropagation());dt.querySelector('.kpt').onclick=kapat;dt.querySelector('.onc').onclick=()=>kay(-1);dt.querySelector('.sn').onclick=()=>kay(1);s.addEventListener('click',e=>{if(sec&&!e.target.closest('.dt'))kapat()});
  addEventListener('keydown',e=>{if(!sec||sayfa.hidden)return;if(e.key==='Escape')kapat();else if(e.key==='ArrowRight')kay(1);else if(e.key==='ArrowLeft')kay(-1)});addEventListener('resize',yerles);
  // ---- hesap ----
  const h=sayfa.querySelector('.hesap'),H=q=>h.querySelector(q),d={masa:'Gold',kisi:2,saat:3},EN={kisi:()=>d.masa==='VIP'?6:18,saat:()=>15};let once=0;
  function hesapla(y){Object.assign(d,y);for(const k of['kisi','saat']){d[k]=cl(d[k],1,EN[k]());const e=H(`[data-k=${k}]`),[x,,y]=e.children;e.children[1].textContent=d[k];x.disabled=d[k]<=1;y.disabled=d[k]>=EN[k]()}
    h.querySelectorAll('[data-m]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===d.masa));const f=+h.dataset[d.masa.toLowerCase()],t=f*d.kisi*d.saat,b=H('.tut b');H('.tut').style.setProperty('--h',String(t).length);b.textContent=t;H('.kb').hidden=d.kisi<2;H('.kb span').textContent=f*d.saat;
    H('.ht .btn').href=h.dataset.wa+encodeURIComponent(`Merhaba, ${d.kisi} kişi ${d.saat} saat ${d.masa} masa ayırtmak istiyorum.`);if(once&&t!==once&&!calm)b.animate([{transform:`translateY(${t>once?70:-70}%)`,opacity:0},{transform:'none',opacity:1}],{duration:320,easing:'cubic-bezier(.16,.9,.25,1)'});once=t}
  h.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.m)hesapla({masa:b.dataset.m});else{const e=b.parentNode,k=e.dataset.k;hesapla({[k]:d[k]+(b===e.firstElementChild?-1:1)})}});hesapla({});
  return{gir(){kapat();patlat(true)},cik(){sira++;kivNo++;kapat();s.classList.add('bekle')}}
}
