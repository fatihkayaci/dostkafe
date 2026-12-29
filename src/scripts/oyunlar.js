// Oyunlar sayfasının başı: yağmurlu bir gecede dört tam ekran resim, sonunda Gold salonu.
// Kaydırdıkça kamera resme yavaşça yaklaşır; sıra değişince şimşek çakar, ekran aydınlanır, karanlık çökünce karşımızda öbür resim vardır.
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
export function geceKur(kok){
  const G=[...kok.querySelectorAll('.gz')],A=[...kok.querySelectorAll('.adl')],kara=kok.querySelector('.kara'),yag=kok.querySelector('.yagm'),aimin=kok.querySelector('.aimin'),N=G.length,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  let bu=0,hedef=0,mesgul=false,son=-9999,H=0,yol=1,bekleyen=0;
  const sim=i=>G[i].querySelector('.sim'),an=(e,k,o)=>e.animate(k,{fill:'both',...o}),goster=i=>{G.forEach((e,n)=>e.classList.toggle('on',n===i));A.forEach((e,n)=>{e.classList.toggle('on',n===i);e.inert=n!==i});yag.classList.toggle('dur',i===N-1);aimin.classList.toggle('git',i===N-1)};
  // şimşek: iki çakış, sonra karanlık. Hızlı kaydırınca (son çakıştan 1 saniye geçmeden) yalnız karararak geçer, göz yormaz
  function gec(){
    if(mesgul||bu===hedef)return;mesgul=true;const n=performance.now(),cak=!calm&&n-son>1000&&sim(bu),d=cak?300:0,sonraki=hedef;if(cak)son=n;
    if(cak)an(sim(bu),[{opacity:0},{opacity:1,offset:.08},{opacity:.22,offset:.38},{opacity:.9,offset:.52},{opacity:.35,offset:1}],{duration:400});
    an(kara,[{opacity:0},{opacity:1}],{duration:cak?130:170,delay:d,easing:'ease-in'}).onfinish=()=>{
      if(cak)sim(bu).getAnimations().forEach(a=>a.cancel());bu=sonraki;goster(bu);ciz();
      if(cak&&sim(bu))an(sim(bu),[{opacity:.55},{opacity:0}],{duration:900,easing:'ease-out'});
      an(kara,[{opacity:1},{opacity:0}],{duration:bu===N-1?900:620,delay:70,easing:'cubic-bezier(.3,0,.3,1)'});
      setTimeout(()=>{mesgul=false;gec()},cak?320:200)}}
  function ciz(){ // resim başına ilerleme: kaydırdıkça yüze doğru yaklaşır
    const t=cl(-kok.getBoundingClientRect().top/yol)*(N-1),u=cl(t-bu+.5);if(!calm)G[bu].style.transform=`scale(${(1.02+.13*u).toFixed(4)})`;return t}
  function kay(){bekleyen=0;if(!kok.clientWidth)return;hedef=Math.round(ciz());gec()}
  function boy(){H=kok.querySelector('.sah').clientHeight;yol=Math.max(1,kok.offsetHeight-H);kay()}
  addEventListener('scroll',()=>{bekleyen||=requestAnimationFrame(kay)},{passive:true});new ResizeObserver(boy).observe(kok);
  aimin.onclick=()=>scrollTo({top:kok.getBoundingClientRect().bottom+scrollY,behavior:calm?'auto':'smooth'});
  goster(0);boy();
  return{ac(cam){boy();bu=hedef;goster(bu);ciz();kara.getAnimations().forEach(a=>a.cancel());if(calm)return;
    if(cam)return void(sim(bu)&&an(sim(bu),[{opacity:.8},{opacity:0}],{duration:1100,easing:'ease-out'})); // okçunun camından girildi: şimşekle açılır
    an(kara,[{opacity:1},{opacity:0}],{duration:900,easing:'ease-out'})}}
}
