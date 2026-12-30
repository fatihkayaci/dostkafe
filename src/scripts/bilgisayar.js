// Bilgisayarlar sayfası: kaydırdıkça ya da alttaki adlara basınca Gold ile VIP'in farkları sırayla gelir; fareyle gidilen taraf açılır. Altta kişi ve saat hesabı.
export function pcKur(yol){
  const s=yol.querySelector('#pcs'),B=[...s.querySelectorAll('.pcsec button')],U=[...s.querySelectorAll('.pcy ul')].map(u=>[...u.children]),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;let a=0;
  const ADIM=.5,git=()=>{if(!yol.offsetHeight)return;const k=Math.max(0,Math.min(B.length-1,Math.floor((-yol.getBoundingClientRect().top/innerHeight+.12)/ADIM)));if(k===a)return;a=k;s.dataset.a=k;for(const u of U)u.forEach((l,i)=>{l.classList.toggle('on',i===k);l.classList.toggle('once',i<k)});B.forEach((b,i)=>b.setAttribute('aria-pressed',i===k))};
  addEventListener('scroll',git,{passive:true});B.forEach((b,i)=>b.onclick=()=>scrollTo({top:yol.getBoundingClientRect().top+scrollY+innerHeight*ADIM*(i+.1),behavior:'instant'}));
  const taraf=t=>{s.classList.toggle('g',t==='g');s.classList.toggle('v',t==='v')};
  if(matchMedia('(hover:hover) and (pointer:fine)').matches){s.addEventListener('pointermove',e=>{const x=e.clientX/innerWidth,y=e.clientY/innerHeight;taraf(y>.88?'':x<.4?'g':x>.6?'v':s.classList.contains('g')&&x<.62?'g':s.classList.contains('v')&&x>.38?'v':'')},{passive:true});s.addEventListener('pointerleave',()=>taraf(''))}
  else s.querySelectorAll('.yn').forEach(y=>y.addEventListener('click',e=>{if(e.target.closest('a'))return;const t=y.classList.contains('gold')?'g':'v';taraf(s.classList.contains(t)?'':t)}));
  // ---- hesap ----
  const h=yol.parentNode.querySelector('.hesap'),$=q=>h.querySelector(q),d={masa:'Gold',kisi:2,saat:3},EN={kisi:()=>d.masa==='VIP'?6:18,saat:()=>15};let once=0;
  function yaz(){for(const k of['kisi','saat']){d[k]=Math.max(1,Math.min(EN[k](),d[k]));const e=$(`[data-k=${k}]`),[x,,y]=e.children;e.children[1].textContent=d[k];x.disabled=d[k]<=1;y.disabled=d[k]>=EN[k]()}
    h.querySelectorAll('[data-m]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===d.masa));const f=+h.dataset[d.masa.toLowerCase()],t=f*d.kisi*d.saat,b=$('.tut b');$('.tut').style.setProperty('--h',String(t).length);b.textContent=t;$('.kb').hidden=d.kisi<2;$('.kb span').textContent=f*d.saat;
    $('.ht .btn').href=h.dataset.wa+encodeURIComponent(`Merhaba, ${d.kisi} kişi ${d.saat} saat ${d.masa} masa ayırtmak istiyorum.`);if(once&&t!==once&&!calm)b.animate([{transform:`translateY(${t>once?70:-70}%)`,opacity:0},{transform:'none',opacity:1}],{duration:320,easing:'cubic-bezier(.16,.9,.25,1)'});once=t}
  h.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.m)d.masa=b.dataset.m;else{const e=b.parentNode;d[e.dataset.k]+=b===e.firstElementChild?-1:1}yaz()});yaz();
}
