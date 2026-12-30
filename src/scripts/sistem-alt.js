// Sistem sayfasının altı: kaydırdıkça ışık kabloda ilerler ve hız sayıları artar; kişi sayısı kadar masa yanar; televizyon görününce açılır
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
export function sistemAltKur(sayfa){
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,$=q=>sayfa.querySelector(q);
  // ---- internet ----
  const yol=$('#agyol'),ag=$('#ag'),yan=$('.isikli'),kut=$('.agk'),n1=$('.sy1 span'),n2=$('.sy2 span'),pg=$('.pg_'),tun=$('.tun'),tud=$('.tud'),TK=[...tud.children],hy=$('#hesyol'),py=$('#psyol'),h=$('.hesap'),ps=$('#psk');let g=-1,Y=-1,don=false,once=0;
  // ışığın yolu, sahnenin yüzdesi olarak (resimdeki kablolar)
  const Y1=[[5.4,52.3],[13,60],[25,71],[40,76.5],[54,74.5],[67,66],[75,58]],Y2=[[5.4,52.3],[20,59.5],[35,66],[50,71.5],[64.5,77.5],[75,77],[83,69],[88,57]];
  const egri=(P,t)=>{const n=P.length-1,k=Math.min(n-1,Math.floor(t*n)),u=t*n-k,a=P[Math.max(0,k-1)],b=P[k],c=P[k+1],d=P[Math.min(n,k+2)],f=i=>.5*(2*b[i]+(c[i]-a[i])*u+(2*a[i]-5*b[i]+4*c[i]-d[i])*u*u+(3*b[i]-a[i]-3*c[i]+d[i])*u*u*u);return[f(0),f(1)]};
  let isn=[];
  function isinKur(){isn.forEach(a=>a.cancel());const W=kut.clientWidth,H=kut.clientHeight;isn=[...kut.querySelectorAll('.isn')].map((e,i)=>{const P=e.classList.contains('bz')?Y2:Y1,K=[];for(let j=0;j<=20;j++){const t=j/20,[x,y]=egri(P,t),[a,b]=egri(P,Math.min(1,t+.02)),[c,d]=egri(P,Math.max(0,t-.02));K.push({transform:`translate(${x*W/100}px,${y*H/100}px) rotate(${Math.atan2((b-d)*H,(a-c)*W)}rad) scale(${(.25+t*1.05).toFixed(2)})`,opacity:t<.06||t>.96?0:1})}
    const b=P===Y2,a=e.animate(K,{duration:b?1500:850,delay:b?-(i-5)*750:-i*170,iterations:Infinity});a.pause();return a})}
  let akis=false,gorunur=false;const akit=(c=0)=>{const a=gorunur&&g>.72&&c<.3&&!calm;if(a===akis)return;akis=a;kut.classList.toggle('akar',a);isn.forEach(x=>a?x.play():x.pause())};
  const sm=x=>x*x*(3-2*x),YOL=pg?1.9:1,G1=.9,D1=.15,C1=1.25,D2=.45,C2=.7;let tam=true;
  // Bölümler üst üste durur, her çıkışta alttaki yerinde bekler. Bütün hareket Y'den (yumuşatılmış kaydırma) hesaplanır
  function ciz(){const E=ag.offsetHeight;if(!E)return;const a=(Y-ust(yol))/E,gir=cl(a/G1),c=calm?0:cl((a-G1-YOL-D1)/C1);g=calm?1:cl((a-G1*.72)/(YOL+G1*.28));
    const p=pg?cl(g/.55):g,w=cl((p-.02)/.78),e=sm(w);yan.style.setProperty('--w',(e*122).toFixed(2));n1.textContent=Math.round(cl(e*1.08)*100)*10;n2.textContent=Math.round(cl(e*1.08)*20)*10;
    const k=pg?sm(cl((g-.6)/.3)):0;if(pg)ag.classList.toggle('png',k>.2);
    // internetten çıkış: fişe, ışığın içine dalar; ışık açılınca masalar yanar
    kut.style.transform=`scale(${((1.45-.35*sm(gir)-.1*e+.62*k)*(1+cl(c/.34)**2.4*9)).toFixed(4)})`;ag.classList.toggle('geldi',gir>.9||calm);ag.classList.toggle('cik_',c>.03);// kamera fişten kablonun içine girer (halka fişten açılır), tünelde ilerler, tünelin ucu açılır ve salona çıkılır
    const ac=sm(cl((c-.14)/.24)),cik=cl((c-.66)/.32);tc=c;tun.style.visibility=ac>0&&cik<1?'visible':'hidden';tun.style.setProperty('--ac',(ac*150).toFixed(2));tud.style.setProperty('--dl',(cik*cik*112).toFixed(2));if(ac<1&&kut.offsetWidth){tun.style.setProperty('--fx',(kut.offsetLeft+kut.offsetWidth*.74).toFixed(0)+'px');tun.style.setProperty('--fy',(kut.offsetTop+kut.offsetHeight*.545).toFixed(0)+'px')}
    ag.classList.toggle('icerde',ac>=1);ag.style.visibility=cik<1?'visible':'hidden';h.style.transform=cik>0&&cik<1?`scale(${(.24+.76*cik**1.5).toFixed(4)})`:'';h.classList.toggle('uzakta',cik>0&&cik<1);tunelCal();
    if(c>.74||calm)h.classList.add('yandi');else if(c<.5)h.classList.remove('yandi');
    // masalardan çıkış: masalar sırayla söner, televizyon açılır
    const b=(Y-ust(hy))/E,c2=calm||!tam?0:cl((b-C1-D2)/C2),z=Math.min(6,Math.max(0,Math.floor((c2-.06)/.07)+1))*(c2>0);
    if(z!==sonen){sonen=z;yak()}h.style.setProperty('--ck',(1-cl(c2*3.6)).toFixed(3));h.classList.toggle('cik_',c2>.03);const o2=1-sm(cl((c2-.3)/.3));h.style.opacity=o2.toFixed(3);h.style.visibility=o2>0?'visible':'hidden';
    if(tam&&!calm)ps.classList.toggle('acildi_',c2>.48);akit(c)}
  // sonsuz tünel: aynı halka iç içe dört kez; kaydırma ve zaman birlikte ilerletir. Yalnız tüneldeyken çalışır
  const RT=.4,AC=38;let tc=0,tdon=false,tz=0,tson=0;
  function tunelCiz(){const f=tc*4.6+tz,k=f-Math.floor(f);TK.forEach((e,i)=>{e.style.transform=`scale(${(RT**(i-1-k)).toFixed(4)}) rotate(${((i-k)*AC).toFixed(2)}deg)`;e.style.opacity=i===3?k.toFixed(3):1})}
  function tunelCal(){if(tdon||tun.style.visibility!=='visible')return;tdon=true;tson=performance.now();requestAnimationFrame(function kare(n){if(tun.style.visibility!=='visible'||!gorunur){tdon=false;return}tz+=Math.min(.05,Math.max(0,(n-tson)/1000))*.55;tson=n;tunelCiz();requestAnimationFrame(kare)})}
  const ust=e=>e.getBoundingClientRect().top+scrollY;let sonen=0;
  function kos(n){const t=scrollY,f=1-Math.exp(-Math.min(.05,Math.max(.001,(n-once)/1000))/.1);once=n;Y=Y<0||calm||Math.abs(t-Y)<.6||Math.abs(t-Y)>innerHeight*3?t:Y+(t-Y)*f;ciz();if(Y===t){don=false;return}requestAnimationFrame(kos)}
  const surdur=()=>{if(gorunur&&!don){don=true;once=performance.now();requestAnimationFrame(kos)}};
  // resimler sırası gelince değil önceden, tek tek çözülür; yoksa sahne açılırken takılır
  let hzr=false;async function hazirla(){if(hzr)return;hzr=true;const L=[...sayfa.querySelectorAll('#ag img,.hesap img,#psk img')];for(const i of L)i.loading='eager';for(const u of['masa-g','masa-v']){const i=new Image();i.src=`/assets/anasayfa/alt-${u}.webp`;L.push(i)}for(const i of L){await i.decode().catch(()=>{});await new Promise(r=>setTimeout(r,60))}}
  addEventListener('scroll',surdur,{passive:true});{const S=new Set(),io=new IntersectionObserver(l=>{l.forEach(e=>e.isIntersecting?S.add(e.target):S.delete(e.target));const v=S.size>0;if(v&&!gorunur){hazirla();tam=h.offsetHeight<=ag.offsetHeight+4;hy.classList.toggle('uzun',!tam);Y=-1}gorunur=v;surdur();akit()},{rootMargin:'30% 0px'});[yol,hy,py].forEach(e=>io.observe(e));addEventListener('resize',()=>{if(gorunur){tam=h.offsetHeight<=ag.offsetHeight+4;hy.classList.toggle('uzun',!tam);Y=-1;surdur()}})}new ResizeObserver(()=>{if(kut.clientWidth){isinKur();akis=false;akit()}}).observe(kut);
  // ---- hesap ----
  const H=q=>h.querySelector(q),d={masa:'Gold',kisi:2,saat:3,sinirsiz:true},EN={kisi:()=>d.masa==='VIP'?6:18,saat:()=>15},MS=[...h.querySelectorAll('.mst')].map(m=>[...m.querySelectorAll('i')]),msl=H('.msl');let son=0;
  function hesapla(y){Object.assign(d,y);for(const k of['kisi','saat']){d[k]=cl(d[k],1,EN[k]());const e=H(`[data-k=${k}]`),[x,,y]=e.children;e.children[1].textContent=d[k];const s=k==='saat'&&d.sinirsiz;x.disabled=!s&&d[k]<=1;y.disabled=!s&&d[k]>=EN[k]()}
    h.dataset.t=d.masa.toLowerCase();yak();msl.style.setProperty('--son',Math.min(6,d.kisi));
    h.querySelectorAll('[data-m]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===d.masa));h.dataset.sure=d.sinirsiz?'sinirsiz':'saatli';H('.snz').setAttribute('aria-pressed',d.sinirsiz);const f=+h.dataset[d.masa.toLowerCase()],t=f*d.kisi*(d.sinirsiz?1:d.saat),b=H('.tut b');H('.tut').style.setProperty('--h',String(t).length);b.textContent=t;
    H('.kbk').textContent=d.sinirsiz?'İstediğin kadar otur, kalkarken öde.':d.kisi>6?`Kişi başı ${f*d.saat} TL, ${d.kisi} masa`:d.kisi>1?`Kişi başı ${f*d.saat} TL`:`Saati ${f} TL`;
    H('.ht .btn').href=h.dataset.wa+encodeURIComponent(`Merhaba, ${d.kisi} kişi ${d.sinirsiz?'':d.saat+' saat '}${d.masa} masa ayırtmak istiyorum.`);if(son&&t!==son&&!calm)b.animate([{transform:`translateY(${t>son?70:-70}%)`,opacity:0},{transform:'none',opacity:1}],{duration:320,easing:'cubic-bezier(.16,.9,.25,1)'});son=t}
  function yak(){MS.forEach(L=>L.forEach((e,i)=>e.classList.toggle('ac',i<d.kisi&&i>=sonen)))}
  h.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.m)hesapla({masa:b.dataset.m});else if(b.classList.contains('snz'))hesapla({sinirsiz:!d.sinirsiz});else{const k=b.parentNode.dataset.k,ilk=k==='saat'&&d.sinirsiz;hesapla({[k]:ilk?d[k]:d[k]+(b===b.parentNode.firstElementChild?-1:1),...(k==='saat'&&{sinirsiz:false})})}});hesapla({});
  // telefonda PlayStation üst üste binmez, görününce açılır
  new IntersectionObserver(([e])=>{if(!tam||calm)ps.classList.toggle('acildi_',e.intersectionRatio>.3||ps.classList.contains('acildi_')&&e.isIntersecting)},{threshold:[0,.31]}).observe(ps);
  return{hesapla}
}
