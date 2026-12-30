// Yemek sahnesinin sonu. Bilgisayarda yemeklerden sonra aynı yerde açılır (yemek.js: ac, kapa), telefonda listenin altındadır. Masaya tepsi kayarak gelir; içecekler iki yanına dik iner, atıştırmalıklar önüne düşüp yatar. Hepsi tek tuvalde: gölge, masadaki yansıma, ürün.
// Fareyle tutup kaldırılır, bırakınca düşer; telefonda dokununca masaya vurulmuş gibi hafifçe zıplarlar.
import U from'../data/yanina.json';
const CIZGI=.629; // masanın arka kenarı, masa resminin boyuna oranı
// atıştırmalıklar: [ürün, yer (tepsinin yarı eni cinsinden, ortadan), masadaki derinlik 0-1, açı (derece), yassılık: 1 dik fotoğraf, .5 masaya yatık, kalınlık]
const AT=[['cips',-1.72,.42,-12,.62,2],['kurabiye',-1.2,.2,20,.56,13],['cikolata',-.98,.86,-9,.56,13],['isirik',-1.62,1,-5,1,0],['kivrik',-.42,.62,6,.9,0],['biskuvi',-.2,.98,10,.52,8],['bitter',.42,.7,0,.86,0],['kremali',.98,.92,97,.92,0],['cips',1.36,.34,16,.6,2],['gofret',1.72,.95,-7,.95,0],['kurabiye',.86,.3,-30,.55,13]];
const ATD=[['cips',-.98,.4,-12,.62,2],['kurabiye',-.5,.2,20,.56,10],['cikolata',-.72,1,-9,.56,10],['kivrik',.06,.6,6,.9,0],['kremali',.24,1.05,97,.92,0],['isirik',.92,.95,-5,1,0],['kurabiye',.72,.3,-30,.55,10]];
export function yaninaKur(kok){
  const cv=kok.querySelector('canvas'),x=cv.getContext('2d'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,dokun=matchMedia('(pointer:coarse)').matches;
  let P=null,T=null,R={},gor=false,cal=false,son=0,W=0,H=0,o=1,F0=0,F1=0,bas=0,tut=null,yk=null,no=0;const dar_=matchMedia('(max-width:860px),(max-aspect-ratio:1/1)'),h2=kok.querySelector('h2'),yazi=kok.querySelector('p');
  const yukle=()=>Promise.all(Object.keys(U).map(k=>new Promise(r=>{const i=new Image;R[k]=i;i.src=`/assets/anasayfa/u-${k}.webp`;i.decode().then(r,r)})));
  const tuval=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.ceil(w));c.height=Math.max(1,Math.ceil(h));return c};
  // ürünü bir kez ekrandaki boyunda hazırlar: açısı, yatıklığı, kalınlığı ve alttaki kararma içinde
  const SAK=new Map,hazir=(...a)=>{const n=a.join()+o;if(!SAK.has(n))SAK.set(n,yap(...a));return SAK.get(n)};
  const yap=(k,s,aci,yas,kal,koyu)=>{const w=U[k].w*s*o,h=U[k].h*s*o,A=aci*Math.PI/180,c=Math.abs(Math.cos(A)),n=Math.abs(Math.sin(A)),en=w*c+h*n,boy=(w*n+h*c)*yas,K=kal*s*o*1.7,q=tuval(en+4,boy+K+4),y=q.getContext('2d');y.imageSmoothingQuality='high';
    const bas=d=>{y.setTransform(1,0,0,1,q.width/2,boy/2+2+d);y.scale(1,yas);y.rotate(A);y.drawImage(R[k],-w/2,-h/2,w,h);y.setTransform(1,0,0,1,0,0)};
    if(K){for(let d=K;d>0;d-=1)bas(d);y.globalCompositeOperation='source-atop';y.fillStyle='rgba(40,18,5,.62)';y.fillRect(0,0,q.width,q.height);y.globalCompositeOperation='source-over'}bas(0);
    y.globalCompositeOperation='source-atop';const g=y.createLinearGradient(0,0,0,q.height);g.addColorStop(0,`rgba(20,8,2,${koyu*.25})`);g.addColorStop(.55,`rgba(20,8,2,${koyu*.35})`);g.addColorStop(1,`rgba(14,5,1,${koyu})`);y.fillStyle=g;y.fillRect(0,0,q.width,q.height);return q};
  const leke=(r,D)=>{const c=tuval(r,r),y=c.getContext('2d'),g=y.createRadialGradient(r/2,r/2,0,r/2,r/2,r/2);for(const[a,b]of D)g.addColorStop(a,b);y.fillStyle=g;y.fillRect(0,0,r,r);return c};
  const golge=leke(128,[[0,'rgba(0,0,0,1)'],[.45,'rgba(0,0,0,.62)'],[1,'rgba(0,0,0,0)']]),buhar=leke(64,[[0,'rgba(255,240,222,.5)'],[.5,'rgba(255,236,214,.15)'],[1,'rgba(255,236,214,0)']]),BU=Array.from({length:9},(_,i)=>({t:i/9,x:Math.random(),f:Math.random()*6}));
  // sirala verilirse ürünleri çizmez, yalnız hazırlanacakların listesini doldurur
  function kur(sirala){
    W=kok.clientWidth;H=kok.clientHeight;o=Math.min(devicePixelRatio||1,2);if(!sirala&&(cv.width!==Math.round(W*o)||cv.height!==Math.round(H*o))){cv.width=Math.round(W*o);cv.height=Math.round(H*o)}const rb=Math.max(H,W/1.5),L=(H-rb)*.6+CIZGI*rb,dar=W<H;F0=L+(H-L)*(dar?.27:.36);F1=L+(H-L)*(dar?.7:.84);
    const kt=(dar?W*.51:Math.min(W*.34,H*.64))/U.tepsi.w,k=(dar?Math.min(H*.36,W*.62):Math.min(H*.385,W*.24))/585,ks=k*(dar?.66:.74);P=[];
    const ekle=(a,s,X,Y,aci,yas,kal,koyu,t,tur)=>{if(sirala)sirala.push([a,s,aci,yas,kal,koyu]);const r=sirala?{width:U[a].w*s*o,height:U[a].h*s*o}:hazir(a,s,aci,yas,kal,koyu),b={a,r,w:r.width/o,h:r.height/o,x:X,y:Y,t,tur,yk:H*(.8+Math.random()*.25),v:0,e:0,ev:0,don:tur===2?(Math.random()<.5?-1:1)*(1.6+Math.random()*2):0,ind:false};P.push(b);return b};
    T=ekle('tepsi',kt,W/2,F0,0,1,0,.3,0,0);T.yk=0;T.ind=true;T.gel=dar_.matches?1:0;
    // yakınlar kısa, uzaklar uzun: şişeler başlığın önüne geçmez
    const ara=dar?7:Math.max(12,W*.0095),yan=[W/2-T.w/2-ara,W/2+T.w/2+ara];let n=0;
    for(const[a,y]of dar?[['kola',0],['cay',1],['kirmizi',0],['mavi',1],['portakal',0],['limon',1]]:[['kirmizi',0],['cay',1],['soda',0],['mavi',1],['kola',0],['limon',1],['portakal',0]]){const w=U[a].w*k,X=yan[y]+(y?w/2:-w/2);if(X-w/2<6||X+w/2>W-6)continue;yan[y]+=(y?1:-1)*(w+ara);ekle(a,k,X,F0+(n%3-1)*H*.008,0,1,0,.36,520+n*170,1);n++}
    const yari=dar?W*.46:Math.min(T.w/2,W*.21);
    (dar?ATD:AT).forEach(([a,p,z,aci,yas,kal],i)=>ekle(a,ks*(.92+.16*z),W/2+p*yari,F0+(F1-F0)*(.34+.66*z),aci,yas,kal,.2,520+n*170+100+i*80,2));
    P.sort((a,b)=>a.y-b.y);bas=performance.now()}
  // düşme: yk masadan yükseklik, e yaylanma eğikliği (içecekler konunca hafifçe sallanır)
  const adim=(dt,t)=>{const g=H*3.4;for(const b of P){if(b.t>t||b===T)continue;
      if(tut?.b===b){const hx=tut.x,hy=Math.max(0,tut.y);b.x+=(hx-b.x)*Math.min(1,dt*16);b.yk+=(hy-b.yk)*Math.min(1,dt*16);b.v=0;b.e+=((hx-b.x)*.0016-b.e)*Math.min(1,dt*10);continue}
      if(b.yk>0||b.v){b.v-=g*dt;b.yk+=b.v*dt;if(b.yk<=0){b.yk=0;const c=-b.v;b.v=c>H*.35?c*(b.tur===1?.12:.24):0;if(b.tur===1)b.ev+=(Math.random()-.5)*Math.min(1,c/(H*2))*1.5;b.ind=true}}
      if(b.tur===1){b.ev+=(-b.e*190-b.ev*11)*dt;b.e+=b.ev*dt}else b.e*=1-Math.min(1,dt*8)}
    // yan yana içecekler birbirinin içine girmez
    const I=P.filter(b=>b.tur!==2&&b.t<=t).sort((a,b)=>a.x-b.x);for(let i=1;i<I.length;i++){const a=I[i-1],b=I[i];if(a.yk>a.h*.6||b.yk>b.h*.6)continue;const d=(a.w+b.w)/2*.99-(b.x-a.x);if(d>0){const A=a===T||tut?.b===a?0:1,B=b===T||tut?.b===b?0:1,s=A+B||1;a.x-=d*A/s;b.x+=d*B/s}}
    for(const b of P)b.x=Math.max(b.w/2,Math.min(W-b.w/2,b.x))};
  function ciz(dt,t){
    // tepsi yandan kayarak gelir (yemek.js'teki geçişle aynı süre ve yavaşlama)
    if(T.gel<1){const u=Math.max(0,Math.min(1,(t-90)/640));T.gel=1-(1-u)**4;if(u>=1)T.gel=1}
    x.setTransform(o,0,0,o,0,0);x.clearRect(0,0,W,H);const L=P.filter(b=>b.t<=t);
    for(const b of L){const u=Math.max(0,1-b.yk/(H*.32))*(b===T?T.gel**3:1),w=b.w,d=b.tur===2?b.h*.28:0;if(!u)continue;
      if(b.tur!==2){x.globalAlpha=.15*u*u;x.save();x.translate(b.x,b.y);x.scale(1,-1);x.drawImage(b.r,-w/2,-b.h-b.yk*2,w,b.h);x.restore()}
      const g=b.tur===2?Math.max(b.h*.72,w*.24):w*(b===T?.16:.34);x.globalAlpha=.6*u;x.drawImage(golge,b.x-w*(.56-.1),b.y-d-g*.5,w*(b.tur===1?1.7:1.3),g*1.15);x.globalAlpha=.9*u*u;x.drawImage(golge,b.x-w*.57,b.y-d*.55-g*.36,w*1.14,g*.72)}
    x.globalAlpha=1;for(const b of L){
      x.save();x.translate(b.x,b.y-b.yk);if(b.tur===2){const s=b.yk/(H*.8);if(s>.002){x.translate(0,-b.h/2);x.rotate(b.don*s);x.scale(1,1-.25*Math.sin(s*9)**2);x.translate(0,b.h/2)}}else if(b===T&&T.gel<1){x.translate((1-T.gel)*W*.3,-b.h/2);x.rotate((1-T.gel)*.157);x.translate(0,b.h/2);x.globalAlpha=Math.min(1,T.gel*1.6)}else if(b.e)x.rotate(b.e);x.drawImage(b.r,-b.w/2,-b.h,b.w,b.h);x.restore();
      if(b===T&&!calm){for(const z of BU){z.t+=dt*.13;if(z.t>1){z.t=0;z.x=Math.random()}const r=T.w*(.1+.2*z.t);x.globalAlpha=Math.sin(z.t*Math.PI)*.3;x.drawImage(buhar,T.x-T.w*.25+T.w*.5*z.x+Math.sin(z.t*5+z.f)*T.w*.05-r,T.y-T.h+T.h*(.35-.8*z.t)-r,r*2,r*2)}x.globalAlpha=1}}
  }
  const kare=n=>{if(!gor||!P){cal=false;return}const dt=Math.min(.05,(n-son)/1000),t=n-bas;son=n;for(let i=0;i<4;i++)adim(dt/4,t);ciz(dt,t);requestAnimationFrame(kare)};
  const uyan=()=>{if(P&&gor&&!cal&&!calm){cal=true;son=performance.now();requestAnimationFrame(kare)}},dur=()=>{for(const b of P){b.t=0;b.yk=b.v=b.e=0;b.ind=true}};
  const nerede=e=>{const r=cv.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}},bul=q=>{for(let i=P.length-1;i>=0;i--){const b=P[i];if(b.ind&&Math.abs(q.x-b.x)<b.w/2&&q.y<b.y-b.yk+4&&q.y>b.y-b.yk-b.h){if(b===T)return null;return b}}};
  if(!dokun){cv.addEventListener('pointerdown',e=>{if(!P||calm)return;const q=nerede(e),b=bul(q);if(!b)return;e.preventDefault();cv.setPointerCapture(e.pointerId);cv.classList.add('tut');tut={b,dx:b.x-q.x,dy:b.y-b.yk-q.y,x:b.x,y:b.yk}});
    cv.addEventListener('pointermove',e=>{if(!P)return;const q=nerede(e);if(tut){tut.x=q.x+tut.dx;tut.y=tut.b.y-q.y-tut.dy}else cv.classList.toggle('tutulur',!calm&&!!bul(q))});
    for(const t of['pointerup','pointercancel'])cv.addEventListener(t,()=>{tut=null;cv.classList.remove('tut')})}
  else cv.addEventListener('click',e=>{if(!P||calm)return;const q=nerede(e);for(const b of P){if(b===T||b.yk>2)continue;const u=1-Math.abs(b.x-q.x)/(W*.7);if(u>0){b.v=H*(b.tur===1?.32:.62)*u*(.8+Math.random()*.4);b.yk=.1;if(b.tur===1)b.ev+=(b.x<q.x?-1:1)*.7*u}}uyan()});
  // ilk açılış takılmasın diye önceden: resimler çözülür, ürünler teker teker boş anlarda hazırlanır, masa ekran kartına bir kez çizdirilir
  const hazirla=()=>yk||=(async()=>{const m=kok.querySelector('.ymasa');m.loading='eager';await Promise.all([yukle(),m.decode().catch(()=>{})]);if(P||!kok.clientWidth)return;const L=[],n=no;kur(L);P=null;for(const a of L){hazir(...a);await new Promise(r=>setTimeout(r,12))}
    if(n!==no||dar_.matches)return;kok.classList.add('hazir');kur();T.gel=1;for(const b of P)b.t=b.yk=0;ciz(0,1);P=null;await new Promise(r=>setTimeout(r,60));if(n===no)x.clearRect(0,0,cv.width,cv.height)})();
  const ac=async anim=>{const n=++no;await hazirla();if(n!==no||!kok.clientWidth)return;kur();if(calm){T.gel=1;dur();ciz(0,1);return}uyan();
    if(!dar_.matches){[...h2.children].forEach((s,i)=>s.animate([{clipPath:'inset(-30% -5% 100% -5%)',transform:'translateY(34%)'},{clipPath:'inset(-30% -5% -30% -5%)',transform:'none'}],{duration:520,easing:'cubic-bezier(.16,.9,.25,1)',delay:140+i*90,fill:'backwards'}));yazi.animate([{opacity:0},{opacity:1}],{duration:400,delay:700,fill:'backwards'})}};
  const kapa=()=>{const n=++no;tut=null;setTimeout(()=>{if(n===no){P=null;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,cv.width,cv.height)}},380)};
  new IntersectionObserver(([e])=>{gor=e.isIntersecting;uyan()}).observe(kok);
  new IntersectionObserver(E=>{const e=E.at(-1);if(!dar_.matches)return;if(e.isIntersecting)hazirla();if(e.intersectionRatio>=.4&&!P)ac()},{threshold:[0,.4,.6]}).observe(kok);
  let bz;addEventListener('resize',()=>{clearTimeout(bz);bz=setTimeout(()=>{SAK.clear();if(P&&kok.clientWidth&&(W!==kok.clientWidth||Math.abs(H-kok.clientHeight)>130)){kur();T.gel=1;dur();if(calm)ciz(0,1);else uyan()}},250)});
  return{ac,kapa,hazirla}
}
