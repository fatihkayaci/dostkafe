// Oyunlar sayfasının ilk ekranı: yağmurlu bir gece, dört resim aynı yerde. Birkaç saniyede bir şimşek çakar,
// ekran aydınlanır, karanlık çökünce karşımızda öbür resim vardır. Tıklayınca ya da dokununca şimşeği ziyaretçi çaktırır.
const SURE=6500;
export function geceKur(kok){
  const $=s=>kok.querySelector(s),G=[...kok.querySelectorAll('.gz')],A=[...kok.querySelectorAll('.adl p')],kara=$('.kara'),N=G.length,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  let bu=0,mesgul=false,gor=false,sayac=0,yak=null;
  const sim=i=>G[i].querySelector('.sim'),an=(e,k,o)=>e.animate(k,{fill:'both',...o});
  // görünen resme kamera yavaşça yaklaşır
  function goster(i){bu=i;G.forEach((e,n)=>e.classList.toggle('on',n===i));A.forEach((e,n)=>{e.classList.toggle('on',n===i);e.setAttribute('aria-hidden',n!==i)});yak?.cancel();if(!calm)yak=G[i].animate([{transform:'scale(1.02)'},{transform:'scale(1.13)'}],{duration:SURE+2500,easing:'cubic-bezier(.2,.5,.5,1)',fill:'both'})}
  const masa=kok.nextElementSibling,acik=()=>masa.getBoundingClientRect().top>innerHeight*.35; // masa resmin üstüne kayıp kapatınca şimşek durur
  const kur=()=>{clearTimeout(sayac);if(gor&&!calm&&!document.hidden)sayac=setTimeout(()=>acik()?gec():kur(),SURE)};
  async function gec(){
    if(mesgul)return;mesgul=true;clearTimeout(sayac);const o=(bu+1)%N;
    // öbür resim inmeden değiştirme
    await Promise.all([...G[o].querySelectorAll('img')].map(i=>{i.loading='eager';return i.decode().catch(()=>{})}));
    if(!calm)an(sim(bu),[{opacity:0},{opacity:.95,offset:.08},{opacity:.22,offset:.38},{opacity:.85,offset:.52},{opacity:.3,offset:1}],{duration:400});
    an(kara,[{opacity:0},{opacity:1}],{duration:calm?200:130,delay:calm?0:300,easing:'ease-in'}).onfinish=()=>{
      sim(bu).getAnimations().forEach(a=>a.cancel());goster(o);if(!calm)an(sim(o),[{opacity:.5},{opacity:0}],{duration:900,easing:'ease-out'});
      an(kara,[{opacity:1},{opacity:0}],{duration:620,delay:70,easing:'cubic-bezier(.3,0,.3,1)'});setTimeout(()=>{mesgul=false;kur()},700)}}
  $('.cak').onclick=gec;$('.aimin').onclick=()=>scrollTo({top:masa.getBoundingClientRect().top+scrollY,behavior:calm?'auto':'smooth'});
  new IntersectionObserver(([e])=>{gor=e.isIntersecting;kur()},{threshold:.1}).observe(kok);document.addEventListener('visibilitychange',kur);goster(0);
  // önce ilk resim insin, öbürleri ve masa sonra
  const ilk=G[0].querySelector('img');ilk.loading='eager';ilk.decode().catch(()=>{}).then(()=>document.querySelectorAll('#v-oyunlar img[loading]').forEach(e=>e.loading='eager'));
  // cam: okçunun camı kırılarak girildi, sayfa şimşekle açılır
  return{ac(cam){if(!mesgul)goster(0);kur();if(calm||mesgul)return;kara.getAnimations().forEach(a=>a.cancel());if(cam)an(sim(0),[{opacity:.8},{opacity:0}],{duration:1100,easing:'ease-out'});else an(kara,[{opacity:1},{opacity:0}],{duration:900,easing:'ease-out'})}}
}
