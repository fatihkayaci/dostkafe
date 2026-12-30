// Yemek sayfası: ilk ekranda tost duruyor; aşağı kaydırınca bıçak ekranı çapraz keser, iki yarı ayrılır, arada kaşar uzayıp kopar (--k: 0'dan 1'e),
// arkasından yemekler çıkar. Bilgisayarda yemekler tek sahnedir, kaydırdıkça ya da alttaki adlara basınca değişir; telefonda alt alta gelir.
const cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,yum=t=>t*t*(3-2*t);
export function yemekKur(yol,masa){
  const $=s=>yol.querySelector(s),$$=s=>[...yol.querySelectorAll(s)],menu=$('#tabak'),kes=$('#kesim'),Y=[...kes.children],cv=$('#peynir'),bic=$('#bicak'),L=$$('#tabak li'),B=$$('.ysec button'),bh=$('.buhar'),bg=bh.getContext('2d');
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,dokun=matchMedia('(pointer:coarse)').matches,darMi=matchMedia('(max-width:860px),(max-aspect-ratio:1/1)');
  let W=0,H=0,o=1,S=1,p=-1,ps=0,is=0,secili=0;
  // ---- kesik: ekranı iki noktadan geçen çizgiyle ikiye böler ----
  let C={};
  const cizgi=(a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],u=Math.hypot(dx,dy);let n=[-dy/u,dx/u];if(n[0]+n[1]*.35<0)n=[-n[0],-n[1]];return{a,b,u,n,t:[dx/u,dy/u]}};
  const yarim=(c,yon)=>{const K=[[-60,-60],[W+60,-60],[W+60,H+60],[-60,H+60]],f=q=>((q[0]-c.a[0])*c.n[0]+(q[1]-c.a[1])*c.n[1])*yon,o=[];K.forEach((q,i)=>{const r=K[(i+1)%4],A=f(q),D=f(r);if(A>=0)o.push(q);if(A>0!==D>0){const t=A/(A-D);o.push([q[0]+(r[0]-q[0])*t,q[1]+(r[1]-q[1])*t])}});return`polygon(${o.map(q=>q.map(v=>v.toFixed(1)+'px').join(' ')).join(',')})`};
  // ---- kaşar: önce küçük bir dokuya kalınlık haritası çizilir (alan), sonra bu ışık alan eriyik yüzeye çevrilir; ikisi de ekran kartında (2B tuvalden okumak kare başına 50 ms tutuyordu) ----
  const alan={width:1,height:1},gl=cv.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false});let U=null;
  if(gl){const sh=(t,k)=>{const x=gl.createShader(t);gl.shaderSource(x,k);gl.compileShader(x);return x},pr=gl.createProgram(),pk=gl.createProgram();
    // parça: iki ucu ayrı kalınlıkta yuvarlak ip; üst üste gelenlerin en kalını kalır (gl.MAX)
    gl.attachShader(pk,sh(gl.VERTEX_SHADER,'attribute vec3 m,n;attribute vec2 k;uniform vec2 b;varying vec2 q;varying vec3 M,Z;void main(){vec2 d=n.xy-m.xy;float l=length(d);d=l>.01?d/l:vec2(1,0);float r=max(m.z,n.z)*1.12+2.;q=(k.x<0.?m.xy:n.xy)+d*k.x*r+vec2(-d.y,d.x)*k.y*r;M=m;Z=n;gl_Position=vec4(q/b*2.-1.,0,1);}'));
    gl.attachShader(pk,sh(gl.FRAGMENT_SHADER,'precision highp float;varying vec2 q;varying vec3 M,Z;uniform float e;void main(){vec2 d=Z.xy-M.xy;float t=clamp(dot(q-M.xy,d)/max(dot(d,d),.001),0.,1.),r=max(mix(M.z,Z.z,t),.45/e),c=length(q-M.xy-d*t),h=(1.-.57*pow(min(c/r,1.2),1.6))*clamp((r*1.12-c)*e+.5,0.,1.)*mix(.68,1.,clamp(r*e/1.3,0.,1.));gl_FragColor=vec4(h);}'));
    gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 a;varying vec2 u;void main(){u=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0,1);}'));
    gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,`precision highp float;varying vec2 u;uniform sampler2D A;uniform vec2 p;uniform float al;
float R(vec2 q){return fract(sin(dot(q,vec2(41.3,289.1)))*4375.5);}float N(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(R(i),R(i+vec2(1,0)),f.x),mix(R(i+vec2(0,1)),R(i+1.),f.x),f.y);}
float s(vec2 q){return texture2D(A,q).r;}
float h(vec2 q){float t=s(q)*.2;for(int i=0;i<8;i++){float a=float(i)*.7854;vec2 d=vec2(cos(a),sin(a))*p;t+=s(q+d*1.2)*.06+s(q+d*2.6)*.04;}return t;}
void main(){float k=h(u);if(k<.03)discard;vec2 e=p*1.5;float x=h(u+vec2(e.x,0))-h(u-vec2(e.x,0)),y=h(u+vec2(0,e.y))-h(u-vec2(0,e.y));
vec2 z=u/p;float b=N(z*.09)*.6+N(z*.24)*.3;x+=(N(z*.11+7.)-.5)*.018;y+=(N(z*.11+31.)-.5)*.018;
vec3 n=normalize(vec3(-x*2.6,-y*2.6,.55)),l=normalize(vec3(-.45,-.75,.62));float d=dot(n,l)*.5+.5,sp=pow(max(dot(reflect(-l,n),vec3(0,0,1)),0.),26.)*.75+pow(max(dot(reflect(-l,n),vec3(0,0,1)),0.),5.)*.12;
vec3 c=mix(vec3(.58,.33,.12),vec3(.92,.76,.44),smoothstep(.22,.62,d));c=mix(c,vec3(1.,.93,.74),smoothstep(.56,.95,d));c*=.90+.18*b;
float ince=1.-smoothstep(.10,.42,k);c=mix(c,vec3(.97,.82,.56)*(.5+.55*d),ince*.6);c+=sp*vec3(1.,.95,.82);
float a=smoothstep(.055,.13,k)*mix(1.,.74,ince)*al;gl_FragColor=vec4(c*a,a);}`));
    gl.linkProgram(pr);gl.linkProgram(pk);if([pr,pk].every(x=>gl.getProgramParameter(x,gl.LINK_STATUS))){
      const u=(x,n)=>gl.getUniformLocation(x,n),y=(x,n)=>gl.getAttribLocation(x,n),tam=gl.createBuffer(),doku=gl.createTexture();gl.bindBuffer(gl.ARRAY_BUFFER,tam);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
      gl.bindTexture(gl.TEXTURE_2D,doku);for(const[n,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,n,v);
      U={pr,pk,tam,doku,ip:gl.createBuffer(),fb:gl.createFramebuffer(),p:u(pr,'p'),al:u(pr,'al'),b:u(pk,'b'),e:u(pk,'e'),a:y(pr,'a'),m:y(pk,'m'),n:y(pk,'n'),k:y(pk,'k')}}}
  const KOSE=[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]];
  const R=(()=>{let s=11;return()=>(s=(s*16807)%2147483647)/2147483647})();
  // ipler öbek öbek çıkar: aynı öbektekiler bir uçta birleşir, öbür uçta yelpaze gibi açılır
  const IP=[];for(const[m,n,g]of[[.17,3,.05],[.29,5,.09],[.43,6,.11],[.56,4,.08],[.68,5,.10],[.81,3,.06]]){const yon=R()<.5;for(let i=0;i<n;i++){const y=(n<2?0:i/(n-1)-.5)*g,dar=y*(.12+R()*.2),ac=y*(1.1+R()*.9)+(R()-.5)*.03;IP.push({a:m+(yon?dar:ac),b:m+(yon?ac:dar)+(R()-.5)*.05,w:.28+Math.pow(R(),2.2)*1.35,kop:.2+R()*.6,ko:.25+R()*.5,sark:.03+R()*.13,dal:(R()-.5)*.05})}}
  // kesiğin ağzından taşan ince kaşar dudağı ve sarkan birkaç damla
  const DUD=[0,1].map(y=>Array.from({length:90},(_,i)=>{const t=i/89,z=t*(y?37:43)+y*9,n=Math.sin(z)*.5+Math.sin(z*2.3+1.7)*.32+Math.sin(z*4.9+.6)*.18,v=IP.reduce((a,s)=>Math.max(a,1-Math.abs((y?s.b:s.a)-t)*16),0);return{t:.08+.84*t,w:Math.sin(Math.PI*cl(t*1.06-.03))**.5*(.75+n*.5+v*.35)}})),DAM=[0,1].flatMap(y=>Array.from({length:5},(_,i)=>({y,t:.16+.15*i+(R()-.5)*.09,l:.5+R()*1.1,w:.3+R()*.35})));
  // d: yarıların çizgiden uzaklığı (px), dn: yarıların dönüşü (derece), q: ne kadar ayrıldıkları (0-1), sol: söndürme. Tuval yarıların altındadır; kökler onların arkasında başlar
  function peynir(c,d,dn,q,sol=1){
    if(!U)return;const b=Math.min(W,H)*.017,P=[],kat=cl(q*7),A_=dn*Math.PI/180;
    const yer=(t,yon,e=0)=>{const x=c.a[0]+c.t[0]*c.u*t+c.n[0]*yon*e-W/2,y=c.a[1]+c.t[1]*c.u*t+c.n[1]*yon*e-H/2,s=Math.sin(A_*yon),k=Math.cos(A_*yon);return[W/2+x*k-y*s+c.n[0]*yon*d,H/2+x*s+y*k+c.n[1]*yon*d]};
    DUD.forEach((K,y)=>{let o_=null;for(const k of K){const n=[...yer(k.t,y?1:-1,b*.9),b*k.w*(.7+.75*kat)];if(o_)P.push([o_,n]);o_=n}});
    for(const s of DAM){const[x,z]=yer(s.t,s.y?1:-1,b*.6),u=b*7*s.l*yum(cl(q*1.7-.25)),r=b*s.w;let o_=[x,z,r*2.4];for(let j=1;j<=7;j++){const v=j/7,n=[x,z+u*v,r*(.5+1.9*Math.exp(-v*4.5)+(v>.8?.35*(v-.8)*5:0))];P.push([o_,n]);o_=n}}
    for(const s of IP){
      const A=yer(s.a,-1,b*2.6),D=yer(s.b,1,b*2.6),X=D[0]-A[0],Y_=D[1]-A[1],uz=Math.hypot(X,Y_),ac=cl((uz-b*5.2)/(b*10)),w=b*s.w*(.45+.55*ac),ince=w*Math.max(.09,.8/(1+q*7)),kok=v=>w*1.8*Math.exp(-v*uz/(b*(2.4+4*ac*s.w))),nk=v=>{const e=4*v*(1-v),dl=Math.sin(v*6.283)*s.dal*uz;return[A[0]+X*v+c.t[0]*dl,A[1]+Y_*v+c.t[1]*dl+e*uz*s.sark]};
      if(q<s.kop){let o_=null;for(let j=0;j<=26;j++){const v=j/26,n=[...nk(v),ince+kok(Math.min(v,1-v))];if(o_)P.push([o_,n]);o_=n}}
      else{const t=(q-s.kop)*6,gr=Math.exp(-t*1.5);for(const y of[0,1]){const L_=Math.max(.05,(y?1-s.ko:s.ko)*gr);let o_=null;for(let j=0;j<=12;j++){const v=L_*j/12,n0=nk(y?1-v:v),dus=v*uz*Math.min(1,t*.8)*.7,r=ince*(1-.25*j/12)+kok(v)+(j===12?ince*.7+w*.1:0),n=[n0[0],n0[1]+dus,r];if(o_)P.push([o_,n]);o_=n}}}
    }
    const V=new Float32Array(P.length*48);let i=0;for(const[m,n]of P)for(const k of KOSE){V[i++]=m[0];V[i++]=m[1];V[i++]=m[2];V[i++]=n[0];V[i++]=n[1];V[i++]=n[2];V[i++]=k[0];V[i++]=k[1]}
    const nit=(y,n,d,o)=>{gl.enableVertexAttribArray(y);gl.vertexAttribPointer(y,n,gl.FLOAT,false,d,o)};
    gl.bindTexture(gl.TEXTURE_2D,null);gl.bindFramebuffer(gl.FRAMEBUFFER,U.fb);gl.viewport(0,0,alan.width,alan.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.useProgram(U.pk);gl.uniform2f(U.b,W,H);gl.uniform1f(U.e,alan.width/W);
    gl.bindBuffer(gl.ARRAY_BUFFER,U.ip);gl.bufferData(gl.ARRAY_BUFFER,V,gl.DYNAMIC_DRAW);nit(U.m,3,32,0);nit(U.n,3,32,12);nit(U.k,2,32,24);gl.enable(gl.BLEND);gl.blendEquation(gl.MAX);gl.drawArrays(gl.TRIANGLES,0,P.length*6);gl.disable(gl.BLEND);for(const y of[U.m,U.n,U.k])gl.disableVertexAttribArray(y);
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.bindTexture(gl.TEXTURE_2D,U.doku);gl.viewport(0,0,cv.width,cv.height);gl.clear(gl.COLOR_BUFFER_BIT);gl.useProgram(U.pr);gl.bindBuffer(gl.ARRAY_BUFFER,U.tam);nit(U.a,2,0,0);gl.uniform2f(U.p,1/alan.width,1/alan.height);gl.uniform1f(U.al,sol);gl.drawArrays(gl.TRIANGLES,0,3);
  }
  const sil=()=>{if(gl){gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT)}};
  // ---- kaydırınca açılış kesiği ----
  const koy=v=>{
    if(v===p)return;const once=p;p=v;yol.style.setProperty('--k',v.toFixed(4));if((v===1)!==(once===1)||once<0){yol.classList.toggle('kesildi',v===1);uyan()}yol.classList.toggle('kesiliyor',v>0&&v<1);
    const a=cl(v/.13),q=cl((v-.13)/.87),d=Math.pow(q,1.55)*C.d;
    Y.forEach((e,i)=>{const y=i?1:-1;e.style.transform=v?`translate3d(${(C.c.n[0]*y*d).toFixed(1)}px,${(C.c.n[1]*y*d).toFixed(1)}px,0) rotate(${(y*q*q*C.dn).toFixed(2)}deg)`:''});
    if(cv._dolu)sil();cv._dolu=false;if(v<=0||v>=1){bic.style.opacity=0;return}cv._dolu=q>0;
    if(q>0)peynir(C.c,d,q*q*C.dn,cl(d/(C.d*.52)),cl((1-q)*6));
    bic.style.transform=`translate(${C.c.a[0]}px,${C.c.a[1]}px) rotate(${C.aci}rad) scaleX(${a})`;bic.style.opacity=cl(1-q*9); // bıçağın izi
  };
  const hedef=()=>{const v=-yol.getBoundingClientRect().top/S;return v<.004?0:v>.996?1:v};
  const adim=()=>{const h=hedef();ps+=(h-ps)*.2;if(Math.abs(h-ps)<.0015){ps=h;is=0}else is=requestAnimationFrame(adim);koy(ps)};
  const git=hemen=>{if(!yol.offsetHeight)return;if(hemen||calm||dokun){cancelAnimationFrame(is);is=0;ps=hedef();koy(ps)}else is||=requestAnimationFrame(adim);sirada()};
  // bilgisayarda: kesikten sonra sahne yerinde kalır, her .38 ekranlık kaydırmada sıradaki yemek gelir
  const ustu=()=>yol.getBoundingClientRect().top+scrollY+S,sirada=()=>{if(darMi.matches)return;const k=Math.floor((scrollY-ustu())/(H*.38));if(k>=L.length-2)masa.hazirla();masaya(k>=L.length);sec(cl(k,0,L.length-1))},yeri=k=>ustu()+H*.38*(k+.4);
  function boy(){
    if(!yol.offsetHeight)return;W=kes.clientWidth;H=kes.clientHeight;o=Math.min(devicePixelRatio||1,1.5);cv.width=W*o;cv.height=H*o;alan.width=Math.round(W*(dokun?.8:.6));alan.height=Math.round(H*(dokun?.8:.6));if(U){gl.bindTexture(gl.TEXTURE_2D,U.doku);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,alan.width,alan.height,0,gl.RGBA,gl.UNSIGNED_BYTE,null);gl.bindFramebuffer(gl.FRAMEBUFFER,U.fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,U.doku,0);gl.bindFramebuffer(gl.FRAMEBUFFER,null)}
    {const y=darMi.matches?yol.querySelector('#yanina').offsetHeight:0;yol.style.paddingBottom=y?y+'px':'';yol.style.height=y?menu.offsetHeight+H*.7+y+'px':''} // telefonda liste ne kadar uzunsa o kadar, artı kesik payı
    S=H*(darMi.matches?.7:.75);const dik=W<H;C={c:dik?cizgi([-20,H*.63],[W+20,H*.37]):cizgi([W*.5,H+20],[W*.86,-20]),d:dik?H*.72:W*.82,dn:dik?5:9};C.aci=Math.atan2(C.c.t[1],C.c.t[0]);bic.style.width=C.c.u+'px';
    Y[0].style.clipPath=yarim(C.c,-1);Y[1].style.clipPath=yarim(C.c,1);
    // ad, sahnenin enini doldurur
    L.forEach(e=>{const h=e.firstElementChild;if(darMi.matches){h.style.fontSize='';return}h.style.fontSize='100px';h.style.fontSize=Math.min(W*.9/h.scrollWidth*100,H*.36)+'px'});
    const w=menu.clientWidth,h=Math.min(menu.clientHeight,H*1.1);bh.width=w/2;bh.height=h/2;p=-1;git(true)}
  addEventListener('scroll',()=>git(),{passive:true});addEventListener('resize',boy);new ResizeObserver(boy).observe(menu);document.fonts?.ready.then(boy);
  menu.addEventListener('focusin',()=>{if(hedef()<.99&&!darMi.matches)scrollTo(0,yol.getBoundingClientRect().top+scrollY+S)});
  // ---- yemek seçimi: eskisi yana çekilir, yenisi öbür yandan gelir ----
  let HR=[];const mt='translate(-50%,-50%) ',cik='cubic-bezier(.5,0,.9,.5)',gir='cubic-bezier(.16,.9,.25,1)',an=(x,K,sure,egri,bek=0)=>{const a=x.animate(K,{duration:sure,easing:egri,delay:bek,fill:'both'});HR.push(a);return a};
  // son yemekten sonra: yemek yana çekilir, aynı yerde masa açılır; geri kaydırınca yemek öbür yandan döner
  let acik=false;function masaya(a){
    if(a===acik)return;acik=a;yol.classList.toggle('masada',a);HR.forEach(x=>x.cancel());HR=[];L.forEach(x=>x.classList.remove('git'));const[h,r,n]=L[L.length-1].children;
    if(a){sec(L.length-1,true);masa.ac(p>.97);if(calm)return;an(r,[{transform:mt,opacity:1},{transform:mt+'translateX(-26vw) rotate(-7deg)',opacity:0}],240,cik);for(const x of[h,n])an(x,[{opacity:1},{opacity:0}],130,'linear')}
    else{masa.kapa();if(calm)return;an(r,[{transform:mt+'translateX(-30vw) rotate(-9deg) scale(.94)',opacity:0},{opacity:1,offset:.35},{transform:mt,opacity:1}],620,gir,60);for(const x of[h,n])an(x,[{opacity:0},{opacity:1}],300,'ease-out',160)}}
  function sec(k,anlik){
    if(k===secili&&!anlik)return;const e=L[secili],y=L[k],yon=k>secili?1:-1;HR.forEach(a=>a.cancel());HR=[];L.forEach(x=>x.classList.remove('git'));
    if(!anlik&&!calm&&!darMi.matches&&p>.97){
      const m=mt,[h1,r1,n1]=e.children,[h2,r2,n2]=y.children;
      e.classList.add('git');an(r1,[{transform:m,opacity:1},{transform:m+`translateX(${-yon*26}vw) rotate(${-yon*7}deg)`,opacity:0}],240,cik).onfinish=()=>e.classList.remove('git');for(const x of[h1,n1])an(x,[{opacity:1},{opacity:0}],130,'linear');
      an(r2,[{transform:m+`translateX(${yon*30}vw) rotate(${yon*9}deg) scale(.94)`,opacity:0},{opacity:1,offset:.35},{transform:m,opacity:1}],620,gir,120);an(h2,[{clipPath:'inset(-60% 0 100% 0)',transform:m+'translateY(34%)'},{clipPath:'inset(-60% 0 -60% 0)',transform:m}],480,gir,110);an(n2,[{opacity:0},{opacity:1}],300,'ease-out',300);
    }
    secili=k;L.forEach((x,i)=>x.classList.toggle('on',i===k));B.forEach((x,i)=>x.setAttribute('aria-pressed',i===k));
  }
  B.forEach((b,i)=>b.onclick=()=>scrollTo(0,yeri(i)));
  // ---- buhar ve közler: yemeğin üstünden yükselir, yalnız sahne görünürken çizilir ----
  const pf=document.createElement('canvas');pf.width=pf.height=64;{const x=pf.getContext('2d'),r=x.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,240,222,.5)');r.addColorStop(.5,'rgba(255,236,214,.16)');r.addColorStop(1,'rgba(255,236,214,0)');x.fillStyle=r;x.fillRect(0,0,64,64)}
  let gor=false,cal=false;const Z=Array.from({length:dokun?16:26},()=>({t:Math.random(),x:Math.random(),h:.09+Math.random()*.09,f:Math.random()*6})),KO=Array.from({length:34},()=>({t:Math.random(),x:Math.random(),h:.05+Math.random()*.12,f:Math.random()*6,r:.5+Math.random()*1.1}));
  let son=0;const ciz=n=>{if(!gor||p<=0||calm){cal=false;return}const dt=Math.min(.05,(n-son)/1000);son=n;const w=bh.width,h=bh.height;bg.clearRect(0,0,w,h);
    for(const z of Z){z.t+=z.h*dt;if(z.t>1){z.t=0;z.x=Math.random()}const y=h*(.72-.72*z.t),x=w*(.36+.4*z.x)+Math.sin(z.t*5+z.f)*w*.035,r=h*(.09+.26*z.t);bg.globalAlpha=Math.sin(z.t*Math.PI)*.2;bg.drawImage(pf,x-r,y-r,r*2,r*2)}
    for(const k of KO){k.t+=k.h*dt;if(k.t>1){k.t=0;k.x=Math.random()}bg.globalAlpha=Math.sin(k.t*Math.PI)*(.55+.45*Math.sin(n/90+k.f));bg.fillStyle='#ffab4a';bg.beginPath();bg.arc(w*(k.x+Math.sin(k.t*4+k.f)*.03),h*(1.02-1.05*k.t),k.r,0,6.3);bg.fill()}
    bg.globalAlpha=1;requestAnimationFrame(ciz)};
  const uyan=()=>{if(!cal&&gor&&p>0&&!calm){cal=true;son=performance.now();requestAnimationFrame(ciz)}};
  new IntersectionObserver(([e])=>{gor=e.isIntersecting;uyan()}).observe(bh);addEventListener('scroll',uyan,{passive:true});
  // ana sayfadan bir yemeğe basılınca: o yemek seçili gelir, dönen sayı kaydırılacak yerdir
  return{boy,yer(id){boy();const k=L.findIndex(e=>e.id==='y-'+id);if(k<0)return 0;sec(k,true);return darMi.matches?ustu()+L[k].offsetTop-70:yeri(k)}}
}
