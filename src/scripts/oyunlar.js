// Oyunlar sayfasının ilk ekranı: kırık cam (components/KirikCam.astro). Fareyle üstüne gelinen parça öne çıkıp aydınlanır,
// öbürleri kararır, tıklanınca bir yere gitmez; fare gezdikçe parçalar farklı derinlikte kayar.
// Aşağı kaydırınca cam dağılır (--p, 0'dan 1'e), arkasında duran Dost masası ve aim ortaya çıkar.
// ortulu verilmezse (telefon, tablet) aim yoktur: cam dağılmaz, altında doğrudan sayfanın sonu gelir.
export function geceKur(kok,{ortulu}={}){
  const cam=kok.querySelector('.cam4'),L=[...cam.querySelectorAll('li')],K=[...cam.querySelectorAll('.kirik i')],masa=kok.nextElementSibling,yol=kok.parentElement,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const ac=e=>{if(e&&p>0)return;L.forEach(x=>x.classList.toggle('on',x===e));cam.classList.toggle('sec',!!e)};
  L.forEach(e=>e.addEventListener('pointerenter',v=>v.pointerType==='mouse'&&ortulu&&ac(e)));
  cam.addEventListener('pointerleave',v=>v.pointerType==='mouse'&&ac(null));
  kok.querySelector('.aimin').onclick=()=>masaya(calm?'auto':'smooth');
  // ---- camın dağılması ----
  let S=1,p=-1,ps=0,pis=0;
  const boy=()=>{if(!yol.offsetHeight)return;S=Math.max(1,yol.offsetHeight-masa.offsetHeight);git(true)},hedefP=()=>{const v=-yol.getBoundingClientRect().top/S;return v<.004?0:v>.996?1:v};
  const masaya=b=>scrollTo({top:yol.getBoundingClientRect().top+scrollY+S,behavior:b}); // masanın camdan kurtulup yerine oturduğu yer
  const koy=v=>{if(v===p)return;const once=p;p=v;yol.style.setProperty('--p',v.toFixed(4));if((v>0)!==(once>0)||once<0){yol.classList.toggle('yolda',v>0);ortulu(v===0);if(v>0)ac(null)}if((v===1)!==(once===1))yol.classList.toggle('acildi',v===1)};
  // fare tekerleğinin basamaklarını yumuşatır; dokunmatikte parmağı birebir izler
  const adim=()=>{const h=hedefP();ps+=(h-ps)*.2;if(Math.abs(h-ps)<.0015){ps=h;pis=0}else pis=requestAnimationFrame(adim);koy(ps)};
  const git=hemen=>{if(!yol.offsetHeight)return;if(hemen||calm||matchMedia('(pointer:coarse)').matches){cancelAnimationFrame(pis);pis=0;ps=hedefP();koy(ps)}else pis||=requestAnimationFrame(adim)};
  if(ortulu)addEventListener('scroll',()=>git(),{passive:true});if(ortulu)addEventListener('resize',boy);
  if(ortulu)masa.addEventListener('focusin',()=>{if(hedefP()<.99)masaya('auto')}); // klavyeyle gelince cam aradan çekilir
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
  return{cam:cam_,boy,masaya}
}
