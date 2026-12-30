// Telefonda footer'ın ıslak zemini hazır filmdir (canlı çizim telefonda hem kumlu görünüyor hem yoruyordu).
// 1 = suda DOST, dalgalanıp YAZILIM'a döner; 2 = YAZILIM'ın dönen hali. Filmler: araclar/acilis/su (ren.py)
// su.js ile aynı kolu döndürür: kol.yazi true olunca dönüşüm oynar, false olunca DOST'a döner
export function suTel(f,DOSYA){
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,kutu=document.createElement('div');kutu.className='sutel';kutu.setAttribute('aria-hidden','true');f.querySelector('canvas').replaceWith(kutu);
  const ek=(t,o)=>{const e=Object.assign(document.createElement(t),o);kutu.append(e);return e},film=dongu=>{const v=ek('video',{muted:true,playsInline:true,preload:'auto',loop:dongu,tabIndex:-1});v.setAttribute('playsinline','');v.setAttribute('muted','');return v};
  const k0=ek('img',{alt:''}),k1=ek('img',{alt:''}),v1=film(false),v2=film(true),ac=(e,v)=>e.style.opacity=v?1:0,oyna=v=>v.play()||Promise.resolve();
  let yazi=false,hazir=false,gor=false,basla=false,sira=0,zaman=0;
  const son=()=>{const b=sira;ac(k1,1);if(!hazir||calm)return;v2.currentTime=0;oyna(v2).then(()=>{if(b===sira)ac(v2,1)},()=>{})};
  function donus(){const b=++sira;if(!hazir||calm)return son();
    v1.currentTime=0;v1.onended=()=>{if(b===sira)son()};
    oyna(v1).then(()=>{if(b===sira)ac(v1,1);setTimeout(()=>{if(b===sira&&!v1.ended&&v1.currentTime<.2)son()},1500)},()=>{if(b===sira)son()})}
  function geri(){sira++;v1.pause();v2.pause();for(const e of[k1,v1,v2])ac(e,0)}
  async function yukle(){if(basla)return;basla=true;k0.src=DOSYA+'su-tel-0.webp';k1.src=DOSYA+'su-tel-1.webp';if(calm)return;
    try{await Promise.all([[v1,1],[v2,2]].map(async([v,n])=>{const y=await fetch(`${DOSYA}su-tel-${n}.mp4`);if(!y.ok)throw 0;v.src=URL.createObjectURL(new Blob([await y.arrayBuffer()],{type:'video/mp4'}));v.onerror=()=>{v.onerror=null;v.src=`${DOSYA}su-tel-${n}.mp4`;v.load()};v.load()}));hazir=true}catch(e){}}
  // sondur: ışıklar kısılır; titre: logo ve ışıklar titreyerek yanar (gecis.js kullanır)
  const lg=f.querySelector('.lg img'),AN={duration:800},dur_=()=>{for(const e of[lg,kutu])e.getAnimations().forEach(a=>a.cancel())},titret=(e,d)=>e.animate([[0,0],[.16,.8],[.17,.2],[.27,.2],[.28,.95],[.47,.95],[.48,.4],[.58,.4],[.85,1],[1,1]].map(([o,v])=>({offset:o,opacity:d+(1-d)*v})),AN);
  const kol={dur:false,yak(){dur_();lg.style.opacity=kutu.style.opacity=1},titre(){lg.style.opacity=kutu.style.opacity=1;titret(lg,.6);titret(kutu,.3)},oturdu(){kutu.style.opacity=.3},sondur(){dur_();kutu.style.opacity=0},get yazi(){return yazi},set yazi(d){d=!!d;if(d===yazi)return;yazi=d;clearTimeout(zaman);d?donus():geri()}};
  new IntersectionObserver(([e])=>{if(e.isIntersecting)yukle()},{rootMargin:'250% 0px'}).observe(f);
  // öbür sayfalarda görünür görünmez önce DOST, bir an sonra YAZILIM; görünmüyorken film durur
  new IntersectionObserver(l=>{const e=l.at(-1),g=e.intersectionRatio>.3;if(g===gor)return;gor=g;clearTimeout(zaman);
    if(g){if(yazi&&hazir&&!calm&&v2.style.opacity==1)oyna(v2).catch(()=>{});else if(!f.classList.contains('film'))zaman=setTimeout(()=>{if(!f.classList.contains('film'))kol.yazi=true},900)}else v2.pause()},{threshold:[0,.31]}).observe(f);
  return kol
}
