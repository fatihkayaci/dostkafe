// Ana sayfa dışındaki sayfalar: menü, aşağı inince çekilen yazılar, ıslak zemin (altta her sayfada, üstte Yazılım sayfasında)
import{islakZemin}from'./su.js';
import{suTel}from'./su-tel.js';
import{altGecis}from'./gecis.js';
import{initContactForms}from'./contact-form.ts';
const $=s=>document.querySelector(s),D='/assets/anasayfa/',B=document.body.classList,tel=innerWidth<700&&innerWidth<innerHeight,alt=$('#alt'),m=$('#menu');
const menu=a=>{B.toggle('acik',a);m.setAttribute('aria-expanded',a);m.textContent=a?'Kapat':'Menü'};
m.onclick=()=>menu(!B.contains('acik'));addEventListener('keydown',e=>e.key==='Escape'&&menu(false));document.querySelectorAll('header nav a').forEach(a=>a.addEventListener('click',()=>menu(false)));
const su=tel?suTel(alt,D):islakZemin(alt,D+'gold-isik.webp',D+'logo-isik.svg',D+'yazi-yazilim.svg');su.yazi=!tel;
const altg=altGecis(alt,su);let once=0;(function tik(n=0){altg.tik(Math.min(.05,Math.max(.001,(n-once)/1000)));once=n;requestAnimationFrame(tik)})();
// Yazılım sayfası footer'ın tersidir: üstte YAZILIM yanar, suda DOST durur. Telefonda aynısının hazır resmi var
const ters=$('#ters');if(ters&&!tel){const t=islakZemin(ters,D+'gold-isik.webp',D+'yazi-yazilim.svg',D+'logo-isik.svg');t.yazi=true}
let son=scrollY,yon=0;addEventListener('scroll',()=>{const y=Math.max(0,scrollY),d=y-son;son=y;yon=Math.sign(d)===Math.sign(yon)?yon+d:d;if(y<80||yon<-24)B.remove('asagi');else if(yon>24)B.add('asagi');sari()},{passive:true});
// sarı bölümün üstünden geçerken menü siyaha döner
const S=[...document.querySelectorAll('main .sari')],sari=()=>B.toggle('sarida',S.some(e=>{const b=e.getBoundingClientRect();return b.top<40&&b.bottom>40}));sari();
new IntersectionObserver(([e])=>alt.classList.toggle('yan',e.isIntersecting),{rootMargin:'0px 0px -22% 0px'}).observe(alt);
new IntersectionObserver(([e])=>{if(!alt.classList.contains('film'))B.toggle('altta',e.isIntersecting)},{rootMargin:'0px 0px -45% 0px'}).observe(alt);
initContactForms();
