// Sistem sayfasının altı: kaydırdıkça ışık kabloda ilerler ve hız sayıları artar; kişi sayısı kadar masa yanar; televizyon görününce açılır
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
export function sistemAltKur(sayfa){
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,$=q=>sayfa.querySelector(q);
  // ---- internet ----
  const yol=$('#agyol'),ag=$('#ag'),yan=$('.isikli'),kut=$('.agk'),n1=$('.sy1 span'),n2=$('.sy2 span'),pg=$('.pg_');let g=-1,don=false,once=0;
  // ışığın yolu, sahnenin yüzdesi olarak (resimdeki kablolar)
  const Y1=[[5.4,52.3],[13,60],[25,71],[40,76.5],[54,74.5],[67,66],[75,58]],Y2=[[5.4,52.3],[20,59.5],[35,66],[50,71.5],[64.5,77.5],[75,77],[83,69],[88,57]];
  const egri=(P,t)=>{const n=P.length-1,k=Math.min(n-1,Math.floor(t*n)),u=t*n-k,a=P[Math.max(0,k-1)],b=P[k],c=P[k+1],d=P[Math.min(n,k+2)],f=i=>.5*(2*b[i]+(c[i]-a[i])*u+(2*a[i]-5*b[i]+4*c[i]-d[i])*u*u+(3*b[i]-a[i]-3*c[i]+d[i])*u*u*u);return[f(0),f(1)]};
  let isn=[];
  function isinKur(){isn.forEach(a=>a.cancel());const W=kut.clientWidth,H=kut.clientHeight;isn=[...kut.querySelectorAll('.isn')].map((e,i)=>{const P=e.classList.contains('bz')?Y2:Y1,K=[];for(let j=0;j<=20;j++){const t=j/20,[x,y]=egri(P,t),[a,b]=egri(P,Math.min(1,t+.02)),[c,d]=egri(P,Math.max(0,t-.02));K.push({transform:`translate(${x*W/100}px,${y*H/100}px) rotate(${Math.atan2((b-d)*H,(a-c)*W)}rad) scale(${(.25+t*1.05).toFixed(2)})`,opacity:t<.06||t>.96?0:1})}
    const b=P===Y2,a=e.animate(K,{duration:b?1500:850,delay:b?-(i-5)*750:-i*170,iterations:Infinity});a.pause();return a})}
  let akis=false,gorunur=false;const akit=()=>{const a=gorunur&&g>.72&&!calm;if(a===akis)return;akis=a;kut.classList.toggle('akar',a);isn.forEach(x=>a?x.play():x.pause())};
  function ciz(){const p=pg?cl(g/.55):g,w=cl((p-.04)/.74),e=w*w*(3-2*w);yan.style.setProperty('--w',(e*122).toFixed(2));n1.textContent=Math.round(cl(e*1.08)*100)*10;n2.textContent=Math.round(cl(e*1.08)*20)*10;
    const z=pg?cl((g-.6)/.3):0,k=z*z*(3-2*z);kut.style.transform=`scale(${(1.1-.1*e+.62*k).toFixed(4)})`;if(pg)ag.classList.toggle('png',z>.35);akit()}
  function kos(n){const h=calm?1:cl(-yol.getBoundingClientRect().top/(yol.offsetHeight-innerHeight)),f=1-Math.exp(-Math.min(.05,Math.max(.001,(n-once)/1000))/.1);once=n;g=g<0||Math.abs(h-g)<.0008?h:g+(h-g)*f;ciz();if(g===h){don=false;return}requestAnimationFrame(kos)}
  const surdur=()=>{if(gorunur&&!don){don=true;once=performance.now();requestAnimationFrame(kos)}};
  addEventListener('scroll',surdur,{passive:true});new IntersectionObserver(([e])=>{gorunur=e.isIntersecting;surdur();akit()},{rootMargin:'30% 0px'}).observe(yol);new ResizeObserver(()=>{if(kut.clientWidth){isinKur();akis=false;akit()}}).observe(kut);
  // ---- hesap ----
  const h=$('.hesap'),H=q=>h.querySelector(q),d={masa:'Gold',kisi:2,saat:3,sinirsiz:true},EN={kisi:()=>d.masa==='VIP'?6:18,saat:()=>15},MS=[...h.querySelectorAll('.mst')].map(m=>[...m.querySelectorAll('i')]),msl=H('.msl');let son=0;
  function hesapla(y){Object.assign(d,y);for(const k of['kisi','saat']){d[k]=cl(d[k],1,EN[k]());const e=H(`[data-k=${k}]`),[x,,y]=e.children;e.children[1].textContent=d[k];const s=k==='saat'&&d.sinirsiz;x.disabled=!s&&d[k]<=1;y.disabled=!s&&d[k]>=EN[k]()}
    h.dataset.t=d.masa.toLowerCase();MS.forEach(L=>L.forEach((e,i)=>e.classList.toggle('ac',i<d.kisi)));msl.style.setProperty('--son',Math.min(6,d.kisi));
    h.querySelectorAll('[data-m]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===d.masa));h.dataset.sure=d.sinirsiz?'sinirsiz':'saatli';H('.snz').setAttribute('aria-pressed',d.sinirsiz);const f=+h.dataset[d.masa.toLowerCase()],t=f*d.kisi*(d.sinirsiz?1:d.saat),b=H('.tut b');H('.tut').style.setProperty('--h',String(t).length);b.textContent=t;
    H('.kbk').textContent=d.sinirsiz?'İstediğin kadar otur, kalkarken öde.':d.kisi>6?`Kişi başı ${f*d.saat} TL, ${d.kisi} masa`:d.kisi>1?`Kişi başı ${f*d.saat} TL`:`Saati ${f} TL`;
    H('.ht .btn').href=h.dataset.wa+encodeURIComponent(`Merhaba, ${d.kisi} kişi ${d.sinirsiz?'':d.saat+' saat '}${d.masa} masa ayırtmak istiyorum.`);if(son&&t!==son&&!calm)b.animate([{transform:`translateY(${t>son?70:-70}%)`,opacity:0},{transform:'none',opacity:1}],{duration:320,easing:'cubic-bezier(.16,.9,.25,1)'});son=t}
  h.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.m)hesapla({masa:b.dataset.m});else if(b.classList.contains('snz'))hesapla({sinirsiz:!d.sinirsiz});else{const k=b.parentNode.dataset.k,ilk=k==='saat'&&d.sinirsiz;hesapla({[k]:ilk?d[k]:d[k]+(b===b.parentNode.firstElementChild?-1:1),...(k==='saat'&&{sinirsiz:false})})}});hesapla({});
  // masalar ve televizyon görününce yanar
  new IntersectionObserver(([e])=>{if(e.isIntersecting)h.classList.add('yandi')},{threshold:.35}).observe(h);
  const ps=$('#psk');new IntersectionObserver(([e])=>{ps.classList.toggle('acildi_',e.intersectionRatio>.4||ps.classList.contains('acildi_')&&e.isIntersecting)},{threshold:[0,.41]}).observe(ps);
  return{hesapla}
}
