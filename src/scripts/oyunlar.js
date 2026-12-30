// Oyunlar sayfasının ilk ekranı: kırık cam (components/KirikCam.astro). Üstüne gelinen (telefonda dokunulan) parça öne çıkıp aydınlanır,
// öbürleri kararır; fare gezdikçe parçalar farklı derinlikte kayar.
export function geceKur(kok){
  const cam=kok.querySelector('.cam4'),L=[...cam.querySelectorAll('li')],K=[...cam.querySelectorAll('.kirik i')],masa=kok.nextElementSibling,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const ac=e=>{L.forEach(x=>x.classList.toggle('on',x===e));cam.classList.toggle('sec',!!e)};
  L.forEach(e=>{e.addEventListener('pointerenter',v=>v.pointerType==='mouse'&&ac(e));e.addEventListener('click',()=>ac(e));e.addEventListener('focus',()=>e.matches(':focus-visible')&&ac(e))});
  cam.addEventListener('pointerleave',v=>v.pointerType==='mouse'&&ac(null));
  kok.querySelector('.aimin').onclick=()=>scrollTo({top:masa.getBoundingClientRect().top+scrollY,behavior:calm?'auto':'smooth'});
  // fareyi yumuşak izler, yerine varınca durur
  let hx=0,hy=0,x=0,y=0,is=0;
  const kay=()=>{x+=(hx-x)*.09;y+=(hy-y)*.09;const son=Math.abs(hx-x)+Math.abs(hy-y)<.002;if(son){x=hx;y=hy}cam.style.setProperty('--mx',x.toFixed(4));cam.style.setProperty('--my',y.toFixed(4));is=son?0:requestAnimationFrame(kay)};
  if(!calm)kok.addEventListener('pointermove',v=>{if(v.pointerType!=='mouse')return;hx=v.clientX/innerWidth-.5;hy=v.clientY/innerHeight-.5;is||=requestAnimationFrame(kay)});
  let sira=0;
  // Cam kırılır: parçalar okun vurduğu yerden fırlayıp yerine oturur. Resimler çözülene kadar en çok 0,7 saniye bekler
  const cam_=()=>{
    ac(null);if(calm)return;const s=++sira,W=cam.clientWidth,H=cam.clientHeight,X=W*.49,Y=H*.493,yay='cubic-bezier(.12,.85,.25,1)';cam.classList.add('bekle');
    Promise.race([Promise.all(L.map(e=>e.querySelector('img').decode().catch(()=>{}))),new Promise(r=>setTimeout(r,700))]).then(()=>{
      if(s!==sira)return;cam.classList.remove('bekle');
      L.forEach((e,i)=>e.animate([{translate:`${X-W/2}px ${Y-H/2}px`,scale:.35,rotate:`${i%3?-22:22}deg`,opacity:0},{opacity:1,offset:.3},{translate:'0 0',scale:1,rotate:'0deg',opacity:1}],{duration:900,delay:i*55,easing:yay,fill:'backwards'}));
      K.forEach((e,i)=>{if(!e.offsetWidth)return;const dx=X-e.offsetLeft,dy=Y-e.offsetTop;e.animate([{translate:`${dx}px ${dy}px`,scale:.3,rotate:`${i*67%400-200}deg`,opacity:0},{opacity:1,offset:.2},{translate:'0 0',scale:1,rotate:'0deg',opacity:1}],{duration:1100,delay:80+Math.hypot(dx,dy)*.25,easing:yay,fill:'backwards'})});
    });
  };
  return{cam:cam_}
}
