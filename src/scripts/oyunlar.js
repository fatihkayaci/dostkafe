// Oyunlar sayfasının ilk ekranı: dört tür yan yana. Üstüne gelinen (telefonda dokunulan) genişler ve şimşek vurmuş gibi aydınlanır.
export function geceKur(kok){
  const L=[...kok.querySelectorAll('li')],masa=kok.nextElementSibling,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const cak=(e,g=1)=>calm||e.querySelector('.sim').animate([{opacity:0},{opacity:g,offset:.07},{opacity:.3*g,offset:.24},{opacity:.85*g,offset:.34},{opacity:0}],{duration:1000,easing:'ease-out'});
  const ac=e=>{if(e.classList.contains('on'))return;L.forEach(x=>x.classList.toggle('on',x===e));cak(e)};
  L.forEach(e=>{e.addEventListener('pointerenter',v=>v.pointerType==='mouse'&&ac(e));e.addEventListener('click',()=>ac(e));e.addEventListener('focus',()=>e.matches(':focus-visible')&&ac(e))});
  kok.querySelector('ul').addEventListener('pointerleave',()=>L.forEach(x=>x.classList.remove('on')));
  kok.querySelector('.aimin').onclick=()=>scrollTo({top:masa.getBoundingClientRect().top+scrollY,behavior:calm?'auto':'smooth'});
  return{cam(){L.forEach((e,i)=>setTimeout(cak,i*70,e,.8))}} // okçunun camı kırılarak girildi: dördü birden çakar
}
