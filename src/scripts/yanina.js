// Yemek sayfasının altı. 1: içecek ve atıştırmalıklar yukarıdan dökülüp yığılır; fareyle tutulup atılır, dokununca zıplar. 2 ve 3 deneme tasarımları.
import U from'../data/yanina.json';
export function yaninaKur(kok){
  if(!kok)return;const $=s=>kok.querySelector(s),$$=s=>[...kok.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches,dokun=matchMedia('(pointer:coarse)').matches,yig=$('.yig');
  let M=null,D=null,gor=false,cal=false,son=0,art=0,W=0,H=0;
  const ciz=()=>{for(const b of D.P)b.el.style.transform=`translate3d(${(b.g.position.x-b.cx).toFixed(1)}px,${(b.g.position.y-b.cy).toFixed(1)}px,0) rotate(${b.g.angle.toFixed(4)}rad)`};
  function kur(){
    const{Engine,Bodies,Body,Composite,Vertices}=M;yig.textContent='';W=yig.clientWidth;H=yig.clientHeight;const e=Engine.create({enableSleeping:true,gravity:{x:0,y:1.5}}),dar=W<H,k=Math.min(H*(dar?.27:.38),W*(dar?.5:.25))/585;
    const duvar=(x,y,w,h)=>Bodies.rectangle(x,y,w,h,{isStatic:true,friction:.7});Composite.add(e.world,[duvar(W/2,H+60,W*3,120),duvar(-60,-H,120,H*6),duvar(W+60,-H,120,H*6)]);
    const ic=Object.keys(U).filter(a=>U[a].g==='icecek'),at=Object.keys(U).filter(a=>U[a].g!=='icecek'),kar=v=>v.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]),L=dar?kar([...ic,...at,...at.slice(0,4)]):kar([...ic,...ic.slice(0,2),...at,...at]);
    D={e,P:L.map((a,i)=>{const u=U[a],s=k*(u.g==='icecek'?1:.72),c=Vertices.centre(u.c.map(([x,y])=>({x,y}))),g=Bodies.fromVertices(W*(.1+.8*((i*.618)%1)),-H*.18-i*H*(dar?.13:.085),[u.c.map(([x,y])=>({x:x*s,y:y*s}))],{friction:.45,frictionAir:.006,restitution:.24,density:.0016,sleepThreshold:45,angle:(Math.random()-.5)*2.4});
      Body.setAngularVelocity(g,(Math.random()-.5)*.12);const el=new Image;el.src=`/assets/anasayfa/u-${a}.webp`;el.alt='';el.draggable=false;el.style.width=u.w*s+'px';el.style.height=u.h*s+'px';el.style.transformOrigin=`${c.x*s}px ${c.y*s}px`;yig.append(el);return{g,el,cx:c.x*s,cy:c.y*s}})};
    Composite.add(e.world,D.P.map(b=>b.g));if(calm)for(let i=0;i<700;i++)Engine.update(e,1000/60);ciz()}
  const kare=n=>{if(!gor||!D||kok.dataset.t!=='1'){cal=false;return}art=Math.min(60,art+n-son);son=n;let x=0;while(art>=8.33&&x++<8){M.Engine.update(D.e,8.33);art-=8.33}ciz();requestAnimationFrame(kare)};
  const uyan=()=>{if(D&&gor&&!cal&&!calm){cal=true;son=performance.now();art=0;requestAnimationFrame(kare)}};
  const nerede=e=>{const r=yig.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}},bul=q=>M.Query.point(D.P.map(b=>b.g),q)[0];
  if(!dokun){let bag=null;yig.addEventListener('pointerdown',e=>{if(!D||calm)return;const q=nerede(e),g=bul(q);if(!g)return;e.preventDefault();yig.setPointerCapture(e.pointerId);yig.classList.add('tut');M.Sleeping.set(g,false);const c=Math.cos(-g.angle),s=Math.sin(-g.angle),x=q.x-g.position.x,y=q.y-g.position.y;bag=M.Constraint.create({pointA:q,bodyB:g,pointB:{x,y},length:.01,stiffness:.12,damping:.08});M.Composite.add(D.e.world,bag);uyan()});
    yig.addEventListener('pointermove',e=>{if(bag){const q=nerede(e);bag.pointA={x:Math.max(0,Math.min(W,q.x)),y:Math.min(H,q.y)};M.Sleeping.set(bag.bodyB,false)}});for(const t of['pointerup','pointercancel'])yig.addEventListener(t,()=>{if(bag){M.Composite.remove(D.e.world,bag);bag=null;yig.classList.remove('tut')}})}
  else yig.addEventListener('click',e=>{if(!D||calm)return;const q=nerede(e);for(const{g}of D.P){const x=g.position.x-q.x,y=g.position.y-q.y,u=Math.hypot(x,y);if(u<W*.38){M.Sleeping.set(g,false);const f=1-u/(W*.38);M.Body.setVelocity(g,{x:x/W*22*f,y:-(9+Math.random()*9)*f});M.Body.setAngularVelocity(g,(Math.random()-.5)*.25)}}uyan()});
  // kaydırınca yığın hafifçe sallanır
  let sy=scrollY,sz=0;addEventListener('scroll',()=>{const v=scrollY-sy;sy=scrollY;if(!gor)return;const n=performance.now();hiz=Math.max(hiz,Math.min(7,Math.abs(v)/9));if(!D||calm||n-sz<140||Math.abs(v)<14||kok.dataset.t!=='1')return;sz=n;for(const{g}of D.P)if(g.position.y>0&&Math.random()<.5){M.Sleeping.set(g,false);M.Body.setVelocity(g,{x:g.velocity.x+(Math.random()-.5)*1.6,y:g.velocity.y-Math.min(5,Math.abs(v)*.05)*Math.random()})}},{passive:true});
  // 3: şeritler akar, kaydırma hızlandırır
  let hiz=0;const A=calm?[]:$$('.akan').map((x,i)=>x.animate([{transform:'none'},{transform:'translateX(-25%)'}],{duration:i?24000:26000,iterations:1e9,direction:i?'reverse':'normal'}));if(A.length)(function h(){if(gor&&kok.dataset.t==='3'){hiz*=.95;A.forEach(a=>a.playbackRate=1+hiz)}setTimeout(h,50)})();
  const basla=async()=>{if(kok.dataset.t==='1'){if(!M){const m=await import('matter-js');M=m.default||m}if(!D||W!==yig.clientWidth||Math.abs(H-yig.clientHeight)>120)kur();uyan()}};
  new IntersectionObserver(([e])=>{gor=e.isIntersecting},{rootMargin:'0px'}).observe(kok);
  new IntersectionObserver(E=>{const e=E.at(-1);if(e.intersectionRatio>=.22||e.intersectionRect.height>innerHeight*.4){gor=true;kok.classList.add('yan');basla()}},{threshold:[.1,.22,.3,.5]}).observe(kok);
  let bz;addEventListener('resize',()=>{clearTimeout(bz);bz=setTimeout(()=>{if(D&&yig.clientWidth&&W!==yig.clientWidth){kur();uyan()}},250)});
  $$('.ysecim button').forEach((b,i)=>b.onclick=()=>{kok.dataset.t=i+1;$$('.yt').forEach((x,n)=>x.hidden=n!==i);$$('.ysecim button').forEach((x,n)=>x.setAttribute('aria-pressed',n===i));kok.classList.remove('yan');void kok.offsetWidth;requestAnimationFrame(()=>requestAnimationFrame(()=>kok.classList.add('yan')));if(!i){D=null}kok.scrollIntoView();basla()});
}
