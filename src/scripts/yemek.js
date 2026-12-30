// Yemek sayfası: geniş ekranda soldaki ad seçilir, sağdaki tabak değişir. Dar ekranda hepsi alt alta açıktır, seçim yoktur.
export function yemekKur(kok){
  const L=[...kok.querySelectorAll('li')],sec=e=>L.forEach(x=>{x.classList.toggle('on',x===e);x.querySelector('button').setAttribute('aria-pressed',x===e)});
  L.forEach(e=>{const b=e.querySelector('button');b.addEventListener('pointerenter',v=>v.pointerType==='mouse'&&sec(e));b.onclick=()=>sec(e);b.addEventListener('focus',()=>b.matches(':focus-visible')&&sec(e))});sec(L[0]);
  return id=>{const e=kok.querySelector('#y-'+id);if(!e)return 0;sec(e);return getComputedStyle(e).position==='relative'?e.getBoundingClientRect().top+scrollY-70:0} // ana sayfadan gelince kaydırılacak yer
}
