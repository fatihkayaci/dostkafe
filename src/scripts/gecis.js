// Sayfanın altına geçiş (ana sayfa hariç bütün sayfalar; ana sayfada bunu sokaktaki tabela yapar).
// Sayfanın son ekranı yerinde durur, köşedeki DOST logosu büyüyüp footer'daki yerine oturur, arkada ışıklar belirir, logo titreyerek yanar, en son yansıma ve linkler gelir.
// Yerinde durma işi tarayıcının (sticky, anasayfa.css body.gec). Uzunluk bir ekran, sayfa eskisinden uzun değil.
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sm=x=>x*x*(3-2*x),IN=.5,D='/assets/anasayfa/';
export function altGecis(alt,su){
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return{tik(){}};
  const sar=alt.parentNode,lg=alt.querySelector('.lg img'),al=alt.querySelector('.al'),kose=document.querySelector('header .logo img'),B=document.body,G=B.classList;
  const uc=document.createElement('div');uc.id='uclogo';uc.setAttribute('aria-hidden','true');uc.innerHTML=`<img src="${D}logo.svg" alt=""><img src="${D}logo-koyu.svg" alt="">`;sar.append(uc);
  // main'in boyu: sticky, sayfanın dibi ekranın dibine gelince tutsun diye
  const ro=new ResizeObserver(l=>l.forEach(e=>{if(e.target.offsetHeight){B.style.setProperty('--boy',e.target.offsetHeight+'px');olc()}}));document.querySelectorAll('main').forEach(m=>ro.observe(m));
  let acik=false,v=-1,yandi=false,s=null,h=null,zaman=0;
  // iki logonun yeri: köşedeki (translate/opacity geçişlerinden etkilenmesin diye offset ile) ve footer yerine oturunca
  function olc(){let x=0,y=0;for(let e=kose;e;e=e.offsetParent){x+=e.offsetLeft;y+=e.offsetTop}s={x,y,w:kose.offsetWidth};const a=alt.getBoundingClientRect(),b=lg.getBoundingClientRect();h={x:b.left-a.left,y:b.top-a.top,w:b.width};uc.style.width=h.w+'px'}
  addEventListener('resize',()=>{if(acik){olc();v=-1}});
  alt.addEventListener('focusin',()=>{if(acik&&v<.72)scrollTo(0,document.documentElement.scrollHeight)});
  const sondur=()=>{yandi=false;clearTimeout(zaman);su.sondur();su.yazi=false},yak=()=>{yandi=true;su.titre();zaman=setTimeout(()=>{su.yazi=true},1500)};
  function birak(){acik=false;v=-1;clearTimeout(zaman);G.remove('gec','ucar','altta');alt.classList.remove('film');su.elle=su.dur=false;for(const e of[alt,al,uc])e.style.opacity='';alt.style.pointerEvents='';su.yak()}
  return{tik(dt=1/60,ac=true){
    if(!ac){if(acik)birak();return}
    if(!acik){acik=true;G.add('gec');su.elle=true;sondur();olc()}
    if(!alt.classList.contains('film'))alt.classList.add('film');
    const boy=sar.offsetHeight-alt.offsetHeight,g=cl(-sar.getBoundingClientRect().top/boy),p=v<0||Math.abs(g-v)>.6?g:Math.abs(g-v)<.0006?g:v+(g-v)*(1-Math.exp(-dt/.09));
    if(p===v)return;v=p;
    const t=sm(cl((p-.03)/(IN-.03))),o=sm(cl((p-.08)/.42)),k=(s.w/h.w)+(1-s.w/h.w)*t,indi=p>=IN;
    G.toggle('ucar',p>.012);G.toggle('altta',p>.1);
    uc.style.opacity=p>.012&&!indi?1-.4*sm(cl((p-.3)/(IN-.3))):0;uc.style.transform=`translate(${(s.x+(h.x-s.x)*t).toFixed(2)}px,${(s.y+(h.y-s.y)*t).toFixed(2)}px) scale(${k.toFixed(5)})`;
    // sarı bölümde logo siyahtır, ışıklar söndükçe beyaza döner
    uc.lastChild.style.opacity=G.contains('sarida')?1-sm(cl((p-.06)/.2)):0;
    su.dur=p<.07;alt.style.opacity=o.toFixed(3);al.style.opacity=sm(cl((p-.64)/.2)).toFixed(3);alt.style.pointerEvents=p>.72?'auto':'none';
    if(!indi){if(yandi)sondur();lg.style.opacity=0}else if(!yandi){lg.style.opacity=.6;su.oturdu?.()}
    if(p>.55&&!yandi)yak()
  }}
}
