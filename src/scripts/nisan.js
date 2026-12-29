// Oyunlar sayfası tek sahnedir. Açılışta atış salonunun içindeyiz, duvardaki tabela "500+ OYUN" yanar. Kaydırınca kamera geri çekilir,
// salonun Dost masasındaki ekran olduğu görülür. Aim orada oynanır: Başla'ya basınca kamera yine ekranın içine girer, bitince masaya döner.
// Oda: Blender'da çizilmiş panorama (araclar/aim/oda.py), WebGL ile tek dokudan gösterilir. Hedefler ve yazılar üstteki ikinci tuvalde.
// Üç çalışma: vur (30 saniyede kaç hedef), takip (nişanı hareketli hedefte tut), refleks (hedef çıkınca vur).
// Bilgisayarda fare kilitlenir ve oyundaki gibi bakılır (CS2 / Valorant hassasiyeti); kilit yoksa imleçle, telefonda dokunarak oynanır.
// En iyi skor yalnız ziyaretçinin kendi tarayıcısında durur.
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),R=Math.random,TAU=Math.PI*2,YAZI='"Sofia Sans Extra Condensed","Arial Narrow",Impact,sans-serif';
const KUTU=[9,4.5,6,12.7]; // salonun içi: yarı genişlik, göz üstü tavan, arkamız, karşı duvar (kamera yürüyünce panorama bu kutuya giydirilir)
const DUV=12.6,HZ=8.2,ZEMIN=1.7,LAT=57*Math.PI/180,DER={cs2:.022,valorant:.07}; // metre: arka duvar, hedefler, göz yüksekliği · fare birimi başına derece
const FOTO={w:1666,h:941,x:811.5,y:130,en:658.5,boy:357.5,sol:600};               // masa fotoğrafı ve içindeki ekranın yeri
const oku=(k,d)=>{try{return JSON.parse(localStorage.getItem('nisan-'+k))??d}catch(e){return d}},sakla=(k,v)=>{try{localStorage.setItem('nisan-'+k,JSON.stringify(v))}catch(e){}};
export function nisanKur(kok,{paylas,DOSYA}){
  const $=s=>kok.querySelector(s),$$=s=>[...kok.querySelectorAll(s)],kam=$('.kam'),ekr=$('.ekr'),cg=$('.oda'),cv=$('.oyn'),g=cv.getContext('2d'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,dokun=matchMedia('(pointer:coarse)').matches;
  let W=0,H=0,r=1,f=1,PR=30,k=1,ZX=3,ZU_=2,ZD_=1,MER=.52,yaw=0,pit=0,kilit=false,fx=0,fy=0,basili=false,gor=false,son=0,sesli=oku('ses',true),ses=null,par=0,ic=false,ger=1,B=1,A=1,P=[0,0,0],P0=[0,.9,3.6],M0=.65,Mc=.52,tab=0,yan0=0,dik=false,sonS=-1,hareket=0;const sahne=kok.parentNode;
  let hal='bekle',tur='vur',t0=0,sure=0,hedef=[],parca=[],iz=[],uc=[],dalga=[],S={},sayac=0,geri=0;
  // ---- oda: panoramadan bakılan yön ----
  const gl=cg.getContext('webgl2',{alpha:false,antialias:false})||cg.getContext('webgl',{alpha:false,antialias:false});let U=null,odaVar=false;
  if(gl){const pr=gl.createProgram();for(const[t,q]of[[gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'],[gl.FRAGMENT_SHADER,`precision highp float;uniform sampler2D S,Y,D;uniform vec2 Z;uniform vec2 B;uniform vec4 y,P;uniform vec3 m;
void main(){vec2 p=vec2(gl_FragCoord.x-.5*B.x,B.y-gl_FragCoord.y-m.y*B.y)/m.x;vec3 d=vec3(p.x,p.y*y.z-y.w,p.y*y.w+y.z);d=vec3(d.x*y.x+d.z*y.y,d.y,-d.x*y.y+d.z*y.x);
 vec3 t=max((vec3(-${KUTU[0]}.,-${KUTU[1]},-${KUTU[2]}.)-P.xyz)/d,(vec3(${KUTU[0]}.,1.7,${KUTU[3]})-P.xyz)/d);d=P.xyz+d*min(t.x,min(t.y,t.z));
 vec2 u=vec2(atan(d.x,d.z)/3.14159265+.5,.5+atan(d.y,length(d.xz))/${(2*LAT).toFixed(5)});u=clamp(u,.001,.999);vec3 c=texture2D(S,u).rgb,q=texture2D(Y,u).rgb;
 vec2 e=vec2((u.x-.5)/Z.x+.5,(u.y-${(.5-18.5/114).toFixed(5)})/${(24/114).toFixed(5)}),w=smoothstep(vec2(0.),vec2(.03),e)*smoothstep(vec2(0.),vec2(.03),1.-e);float n=w.x*w.y*Z.y;if(n>0.){e.y=clamp(e.y,.002,.998)*.5;c=mix(c,texture2D(D,e).rgb,n);q=mix(q,texture2D(D,e+vec2(0.,.5)).rgb,n);}
 c*=m.z;q*=P.w;c=1.-(1.-min(c,1.))*(1.-min(q,1.));vec2 v=gl_FragCoord.xy/B-.5;c*=1.-dot(v,v)*.55;gl_FragColor=vec4(c,1.);}`]]){const o=gl.createShader(t);gl.shaderSource(o,q);gl.compileShader(o);gl.attachShader(pr,o)}
    gl.linkProgram(pr);gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const a=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
    U=n=>gl.getUniformLocation(pr,n);const U1=U;U={B:U('B'),y:U('y'),m:U('m'),P:U('P'),Z:U('Z')};gl.uniform1i(U1('Y'),1);gl.uniform1i(U1('D'),2);
}
  // iki doku: salonun kendisi ve yalnız tabelanın ışığı (yanıp sönebilsin diye ayrı)
  const iki=self.WebGL2RenderingContext&&gl instanceof WebGL2RenderingContext;let tabVar='',duv=0; // duv: karşı duvarın yüksek çözünürlüklü dokusu indi
  function doku(yer,ad,ok,mip=iki){const im=new Image();im.onload=()=>{gl.activeTexture(gl.TEXTURE0+yer);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);if(mip)gl.generateMipmap(gl.TEXTURE_2D);
    for(const[n,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,n,v);ok()};im.src=DOSYA+ad+'.webp'}
  if(gl)doku(0,dokun?'aim-oda-dar':'aim-oda',()=>{odaVar=true;ekr.classList.add('var')});
  const tabela=()=>{const ad=dik?'aim-tabela-dar':'aim-tabela';if(!gl||tabVar===ad)return;tabVar=ad;yan0=0;duv=0;doku(2,ad.replace('tabela','duvar'),()=>{if(tabVar===ad)duv=1},false);doku(1,ad,()=>{if(tabVar===ad)yan0=performance.now()+250})};
  // tabela önce titrer, sonra yanar
  const titre=t=>t<0?0:calm||t>1100?1:t<70?.7:t<230?.04:t<330?.85:t<560?.12:t<640?.6:t<760?.25:.6+.4*(t-760)/340;
  const kup=new Image();kup.src=DOSYA+'aim-hedef.webp';
  const isi=document.createElement('canvas');{isi.width=isi.height=128;const x=isi.getContext('2d'),q=x.createRadialGradient(64,64,4,64,64,64);q.addColorStop(0,'rgba(255,150,50,.85)');q.addColorStop(.35,'rgba(255,84,20,.34)');q.addColorStop(1,'rgba(255,50,0,0)');x.fillStyle=q;x.fillRect(0,0,128,128)}
  const odaCiz=()=>{if(!odaVar)return;gl.uniform2f(U.B,cg.width,cg.height);gl.uniform4f(U.y,Math.cos(yaw),Math.sin(yaw),Math.cos(pit),Math.sin(pit));gl.uniform4f(U.P,P[0],P[1],P[2],tab);gl.uniform2f(U.Z,dik?28/180:58/180,duv&&(ic||B<.7)?1:0);gl.uniform3f(U.m,f*r,Mc,(.88+.12*A)*(1+par*.35));gl.drawArrays(gl.TRIANGLES,0,3)};
  // ---- izdüşüm ----
  const izd=(x,y,z)=>{x-=P[0];y-=P[1];z-=P[2];const c=Math.cos(yaw),s=Math.sin(yaw),C=Math.cos(pit),Q=Math.sin(pit),X=x*c-z*s,Z=x*s+z*c,A=Z*C-y*Q;return[W/2+X*f/A,H*Mc+(y*C+Z*Q)*f/A,A]};
  // ---- masa ve kamera ----
  let K0='',K1='',kirp='',KX=[0,0],ZM=[1,0,0];
  function boy(){
    if(!kok.clientWidth)return;W=kok.clientWidth;H=kok.clientHeight;dik=W<H*.9;const F=FOTO;tabela();
    const s=dik?W/(F.w-F.sol):Math.max(W/F.w,Math.min(H/F.h,W*.65/(F.w-F.sol))),x0=W-F.w*s,y0=dik?66:(H-F.h*s)*(F.h*s<H?.5:.3),mx=x0+F.x*s,my=y0+F.y*s,mw=F.en*s,mh=F.boy*s;
    kok.style.setProperty('--fx',x0+'px');kok.style.setProperty('--fy',y0+'px');kok.style.setProperty('--fw',F.w*s+'px');kok.style.setProperty('--fh',F.h*s+'px');
    k=Math.max(mw/W,mh/H);const tx=mx+mw/2-W*k/2,ty=my+mh/2-H*k/2;ekr.style.transform=`translate(${tx}px,${ty}px) scale(${k})`;
    const kx=(W-mw/k)/2,ky=(H-mh/k)/2;kirp=`inset(${Math.max(0,ky)}px ${Math.max(0,kx)}px)`;KX=[Math.max(0,ky),Math.max(0,kx)];{const K=1/k;ZM=[K,-tx/k/(1-K),-ty/k/(1-K)]}K0='none';K1=`matrix(${1/k},0,0,${1/k},${-tx/k},${-ty/k})`;
    f=Math.max(W*.62,H*.60);MER=dik?.50:.55;PR=dik?cl(W*.080,26,38):cl(W*.026,26,42);ZX=W*(dik?.38:.36)/f*HZ;ZU_=(H*MER-H*.17)/f*HZ;ZD_=Math.min((H*.84-H*MER)/f*HZ,ZEMIN-.35);
    {const u=dik?5.1*f/(W*.74):Math.max(12.2*f/(W*.72),4.99*f/(H*.5));P0=[0,.9,DUV-u];M0=dik?.375+2.4*f/u/H:(108+4.85*f/u)/H} /* tabela menünün altında, çerçevesi ekrana sığar */kam.style.transform=ic?K1:K0;ekr.style.clipPath=ic?'none':kirp;sonS=-1;netlik();yuru()}
  // kaydırma: ilk yarıda salonun içinde geri yürür, sonra ekrandan çıkıp masaya döner
  const yum=x=>x*x*(3-2*x);
  function yuru(){
    if(ic){A=B=1;P=[0,0,0];Mc=MER;return}
    const b=sahne.getBoundingClientRect(),y=cl(-b.top/Math.max(1,b.height-H));if(y===sonS)return;sonS=y;hareket=performance.now();
    A=yum(cl(y/.56));const eski=B;B=yum(cl((y-.38)/.62));P=P0.map(v=>v*(1-A));Mc=M0+(MER-M0)*A;
    const s=Math.exp(Math.log(ZM[0])*(1-B)),n=cl(B/.34);kam.style.transform=B>=1?'none':`translate(${ZM[1]*(1-s)}px,${ZM[2]*(1-s)}px) scale(${s})`;ekr.style.clipPath=n?`inset(${KX[0]*n}px ${KX[1]*n}px)`:'none';
    kok.classList.toggle('acilista',B<.86);kok.classList.toggle('basta',y<.16);if((eski<1)!==(B<1))netlik()}
  // ekran küçükken az nokta çizilir, içine girince tam çözünürlük
  function netlik(){const d=devicePixelRatio||1;r=ic||B<1?Math.min(d,ic&&dokun?1.6:dokun?1.35:1.5):Math.min(d,k*d*1.15);for(const c of[cg,cv]){const w=Math.round(W*r),h=Math.round(H*r);if(c.width!==w||c.height!==h){c.width=w;c.height=h}}if(gl)gl.viewport(0,0,cg.width,cg.height)}
  function kamera(gir){if(ic===gir)return;ic=gir;netlik();kok.classList.toggle('icinde',gir);const o={duration:calm?1:780,easing:'cubic-bezier(.6,0,.16,1)'},t=q=>q==='none'?'matrix(1,0,0,1,0,0)':q;
    kam.animate([{transform:t(gir?K0:K1)},{transform:t(gir?K1:K0)}],o);kam.style.transform=gir?K1:K0;const b='inset(0px 0px)';ekr.animate([{clipPath:gir?kirp:b},{clipPath:gir?b:kirp}],o);ekr.style.clipPath=gir?'none':kirp}
  // ---- hedefler ----
  const yari=h=>PR*h.b*h.v*(ic?1:yum(cl((B-.80)/.18))),bos=()=>{const o=ic?0:Math.max(0,parseFloat(kirp.slice(6))||0),ZU=ic?ZU_:Math.min(ZU_,(H*MER-o-PR*1.6)/f*HZ),ZD=ic?ZD_:Math.min(ZD_,(H-o-PR*1.6-H*MER)/f*HZ);for(let n=0;n<60;n++){const x=(R()*2-1)*ZX,y=ZD-R()*(ZU+ZD);if(hedef.every(h=>Math.hypot(h.x-x,h.y-y)*f/HZ>PR*3.2))return[x,y]}return[(R()*2-1)*ZX*.8,-R()*ZU*.5]},
    ekle=(b=1)=>{const[x,y]=bos();hedef.push({x,y,z:HZ,b,v:0,t:performance.now(),s:R()*9})};
  const yansi=h=>{const[x,y,z]=izd(h.x,2*ZEMIN-h.y,h.z);if(z<.2)return;const q=yari(h);g.globalAlpha=.42*h.v;g.drawImage(isi,x-q*1.5,y-q*3.4,q*3,q*6.8)};
  function kure(h,n){const[x,y,z]=izd(h.x,h.y,h.z);if(z<.2||yari(h)<1)return;const q=yari(h)*(1+(h.on?.05*Math.sin(n/60):0));h.px=x;h.py=y;h.R=q;g.globalCompositeOperation='lighter';g.globalAlpha=h.on?1:.72;g.drawImage(isi,x-q*2.7,y-q*2.7,q*5.4,q*5.4);g.globalCompositeOperation='source-over';g.globalAlpha=1;
    if(kup.naturalWidth)g.drawImage(kup,x-q*1.1,y-q*1.1,q*2.2,q*2.2);else{g.fillStyle='#e0301a';g.beginPath();g.arc(x,y,q,0,TAU);g.fill()}
    if(h.on){g.strokeStyle='#fff6e2';g.lineWidth=2.5;g.beginPath();g.arc(x,y,q*1.22,0,TAU);g.stroke()}}
  function kir(h){const[x,y]=izd(h.x,h.y,h.z),q=yari(h);dalga.push({x,y,q,t:0});par=Math.min(1,par+.55);for(let i=0;i<20;i++){const a=i/20*TAU+R()*.4,v=140+420*R(),kor=i%3===0;parca.push({x:x+Math.cos(a)*q*.4,y:y+Math.sin(a)*q*.4,vx:Math.cos(a)*v,vy:Math.sin(a)*v-110,a:R()*6,w:(R()-.5)*18,b:q*(kor?.10:.16+.26*R()),t:0,kor,c:R()<.5?'#ff5a26':'#a81509'})}}
  function iska(x,y){ // boşa giden atış arka duvarda köz bırakır
    const X=(x-W/2)/f,Y=(y-H*MER)/f,C=Math.cos(pit),Q=Math.sin(pit),b=Y*C-Q,Z=Y*Q+C,c=Math.cos(yaw),s=Math.sin(yaw),dx=X*c+Z*s,dz=-X*s+Z*c,t=dz>.1?DUV/dz:0,w=[dx*t,b*t];if(t&&Math.abs(w[0])<9&&w[1]<1.6&&w[1]>-4.6){iz.push({x:w[0],y:w[1],t:performance.now()});if(iz.length>16)iz.shift()}for(let i=0;i<5;i++)parca.push({x,y,vx:(R()-.5)*240,vy:-R()*190,a:0,w:0,b:2.2,t:.25,kor:true})}
  // ---- ses: kısa, kısık ----
  const cal=(f0,f1,s,tip='triangle',v=.11)=>{if(!sesli)return;try{ses??=new(self.AudioContext||self.webkitAudioContext)();const t=ses.currentTime,o=ses.createOscillator(),k=ses.createGain();o.type=tip;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+s);k.gain.setValueAtTime(v,t);k.gain.exponentialRampToValueAtTime(.0008,t+s);o.connect(k).connect(ses.destination);o.start(t);o.stop(t+s)}catch(e){}};
  // ---- oyun akışı ----
  const yaz=(s,v)=>{const e=$(s);if(e&&e.textContent!==v)e.textContent=v},durum=h=>{hal=h;kok.dataset.hal=h;const o=h==='oyna'||h==='say';document.body.classList.toggle('nisanda',o);kamera(o)};
  const ADLAR={vur:'Vur',takip:'Takip',refleks:'Refleks'};
  function sec(k){tur=k;$$('[data-tur]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tur===k));$$('[data-tur]').forEach(b=>{const e=oku('en-'+b.dataset.tur,null);b.querySelector('i').textContent=e===null?'':'En iyin '+birim(b.dataset.tur,e)});if(hal==='sonuc'&&!S.yaz)bekle()}
  const birim=(k,v)=>k==='vur'?v+' hedef':k==='takip'?'%'+v:v+' ms';
  function bekle(){durum('bekle');hedef=[];parca=[];iz=[];yaw=pit=0;for(let i=0;i<3;i++)ekle();birak()}
  const birak=()=>{if(document.pointerLockElement===cv)document.exitPointerLock()};
  async function kilitle(){if(dokun||!cv.requestPointerLock)return;try{const p=cv.requestPointerLock({unadjustedMovement:true});await p}catch(e){try{await cv.requestPointerLock()}catch(x){kok.classList.add('kilitsiz')}}}
  function basla(){S={vur:0,atis:0,top:0,ic:0,ms:[],erken:0};hedef=[];parca=[];iz=[];yaw=pit=0;scrollTo({top:sahne.getBoundingClientRect().bottom+scrollY-H,behavior:calm?'auto':'smooth'});durum('say');geri=performance.now()+420;sayac=4;kilitle();try{ses?.resume?.()}catch(e){}}
  function ac(){durum('oyna');t0=performance.now();sure=tur==='vur'?30:tur==='takip'?20:1e9;S.son=t0;if(tur==='vur')for(let i=0;i<3;i++)ekle();else if(tur==='takip'){hedef=[{x:0,y:-1,z:HZ,b:1.3,v:0,t:t0,s:R()*99}]}else sirada()}
  const sirada=()=>{hedef=[];S.cik=performance.now()+700+R()*1700};
  function bitir(){birak();hedef=[];const k=tur,ort=S.ms.length?Math.round(S.ms.reduce((a,b)=>a+b,0)/S.ms.length):0,isa=S.atis?Math.round(S.vur/S.atis*100):0,v=k==='vur'?S.vur:k==='takip'?Math.round(S.ic/Math.max(.1,S.top)*100):ort,e=oku('en-'+k,null),yeni=v>0&&(e===null||(k==='refleks'?v<e:v>e));if(yeni)sakla('en-'+k,v);
    const L=k==='vur'?[[20,'Isınma turuydu, sayılmaz.'],[35,'El alıştı. Bir tur daha.'],[50,'Takımda yerin hazır.'],[1e9,'Bu el boş durmasın, gel oturalım.']]:k==='takip'?[[35,'Hedef senden hızlıydı.'],[60,'Fena değil, titreme azaldı.'],[80,'Sprey kontrolü sende.'],[1e9,'Nişanı hedefe yapıştırmışsın.']]:[[230,'Bu refleksle ilk sen vurursun.'],[300,'Hızlısın. 250’nin altını dene.'],[400,'Ortalama bir el. Kahve iç, tekrar gel.'],[1e9,'Uyku sersemi misin? Bir daha.']];
    S.yaz=[k==='takip'?'%'+v:String(v),k==='vur'?'hedef':k==='takip'?'hedefin üstünde':'milisaniye'];yaz('.puan',S.yaz.join(' '));yaz('.soz_',L.find(q=>v<q[0])[1]);
    yaz('.ayr',k==='vur'?S.vur?`İsabet %${isa}, hedef başına ${ort} ms${yeni?'. Yeni rekorun!':''}`:'Hiç hedef vurulmadı':k==='takip'?`20 saniye${yeni?'. Yeni rekorun!':''}`:`En hızlın ${S.ms.length?Math.round(Math.min(...S.ms)):0} ms${S.erken?`, ${S.erken} erken atış`:''}${yeni?'. Yeni rekorun!':''}`);
    $('.meydan').href=paylas(`Dost’un aim alanında ${ADLAR[k]} çalışmasında ${birim(k,v)} yaptım. Geçebilir misin? ${location.origin.startsWith('http')&&!/claude/.test(location.host)?location.origin:'https://dostkafe.vercel.app'}/#oyunlar`);
    sec(k);durum('sonuc');cal(520,780,.16);setTimeout(()=>cal(780,1040,.22),120);setTimeout(()=>$('.tekrar')?.focus({preventScroll:true}),820)}
  function ates(x,y){
    if(hal!=='oyna'||tur==='takip')return;const n=performance.now();S.atis++;
    const h=hedef.filter(h=>h.v>.25).sort((a,b)=>Math.hypot(a.px-x,a.py-y)-Math.hypot(b.px-x,b.py-y))[0];
    if(h&&Math.hypot(h.px-x,h.py-y)<=h.R+(dokun?9:2)){kir(h);cal(1150,560,.07);S.vur++;hedef.splice(hedef.indexOf(h),1);const m=n-(tur==='refleks'?h.t:S.son);S.ms.push(m);S.son=n;uc.push({x,y:y-h.R,t:n,m:Math.round(m)+' ms'});if(tur==='vur')ekle();else S.ms.length>=8?setTimeout(bitir,350):sirada()}
    else{iska(x,y);cal(150,60,.08,'square',.05);if(tur==='refleks'&&!hedef.length){S.erken++;S.cik=n+900+R()*1400}}}
  function ciz(n){
    const dt=cl((n-son)/1000,.001,.05);son=n;const ek=x=>1-Math.exp(-dt*x);par*=Math.exp(-dt*7);yuru();{const h=hal==='oyna'||hal==='say'?.10:hal==='sonuc'?.10:1-.92*yum(cl((B-.62)/.3));tab=yan0?(h<1?tab+(h-tab)*ek(6):Math.min(tab+dt*3+(n-yan0<1200?1:0),titre(n-yan0))):0}
    if(hal==='say'){const q=3-Math.floor((n-geri)/560);if(q<4&&q!==sayac){sayac=q;if(q>0)cal(440,430,.09);else ac()}}
    if(!kilit){const oy=hal==='oyna'||hal==='say',bx=calm?0:oy?(dokun?0:(fx/W-.5)*.09):Math.sin(n/4200)*(.012+.148*B*B),by=calm?0:oy?(dokun?0:(fy/H-.5)*-.05):(.02+Math.sin(n/5300)*.03)*B;yaw+=(bx-yaw)*ek(5);pit+=(by-pit)*ek(5)}
    if(hal==='oyna'){const q=(n-t0)/1000;
      if(tur==='refleks'){if(!hedef.length&&S.ms.length<8&&n>=S.cik){ekle(.95);hedef[0].t=n;hedef[0].v=1;cal(1400,1380,.03,'sine',.04)}}
      else if(q>=sure)return bitir();
      if(tur==='takip'){const h=hedef[0],a=h.s+q;h.x=ZX*.86*(.62*Math.sin(a*1.13)+.38*Math.sin(a*2.31+1.7));h.y=(ZD_-ZU_)/2+(ZU_+ZD_)*.42*(.6*Math.sin(a*1.57+.6)+.4*Math.sin(a*2.9));const[X,Y]=izd(h.x,h.y,h.z),nx=kilit?W/2:fx,ny=kilit?H*MER:fy,i=(!dokun||basili)&&Math.hypot(X-nx,Y-ny)<yari(h);h.on=i;S.top+=dt;if(i)S.ic+=dt;yaz('.hud .a','%'+Math.round(S.ic/Math.max(.1,S.top)*100))}
      else yaz('.hud .a',tur==='vur'?String(S.vur):`${Math.min(8,S.ms.length+1)} / 8`);
      yaz('.hud .b',tur==='refleks'?(S.ms.length?Math.round(S.ms.at(-1))+' ms':'bekle'):Math.max(0,Math.ceil(sure-q))+' sn')}
    odaCiz();g.setTransform(r,0,0,r,0,0);g.clearRect(0,0,W,H);
    for(const q of iz){const[x,y,z]=izd(q.x,q.y,DUV);if(z<.2)continue;const y0=(n-q.t)/2600,o=cl(1-y0);if(!o)continue;g.globalCompositeOperation='lighter';g.globalAlpha=o*.9;g.drawImage(isi,x-17,y-17,34,34);g.globalCompositeOperation='source-over';g.globalAlpha=o;g.fillStyle='#ffe2ae';g.beginPath();g.arc(x,y,2.6,0,TAU);g.fill()}
    g.globalCompositeOperation='lighter';hedef.forEach(yansi);g.globalCompositeOperation='source-over';g.globalAlpha=1;
    hedef.forEach(h=>{h.v=calm?1:h.v+(1-h.v)*ek(18);const y=h.y;if(hal==='bekle'&&!calm)h.y+=Math.sin(n/800+h.s)*.12;kure(h,n);h.y=y});
    dalga=dalga.filter(q=>(q.t+=dt)<.38);g.globalCompositeOperation='lighter';for(const q of dalga){const u=q.t/.38,e=q.q*(1.4+4.2*u);g.globalAlpha=1-u;g.drawImage(isi,q.x-e,q.y-e,e*2,e*2);g.strokeStyle='#ffb45a';g.lineWidth=3*(1-u)+.5;g.beginPath();g.arc(q.x,q.y,q.q*(.9+1.9*u),0,TAU);g.stroke()}g.globalCompositeOperation='source-over';
    parca=parca.filter(p=>(p.t+=dt)<.8);for(const p of parca){p.vy+=1150*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=p.w*dt;g.globalAlpha=cl((.8-p.t)/.35);if(p.kor){g.strokeStyle='#ffc06a';g.lineWidth=p.b*.55;g.lineCap='round';g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x-p.vx*.022,p.y-p.vy*.022);g.stroke();continue}g.fillStyle=p.c;g.save();g.translate(p.x,p.y);g.rotate(p.a);g.beginPath();g.moveTo(-p.b*.6,-p.b*.4);g.lineTo(p.b*.7,-p.b*.1);g.lineTo(-p.b*.1,p.b*.6);g.closePath();g.fill();g.restore()}g.globalAlpha=1;
    uc=uc.filter(u=>n-u.t<650);g.textAlign='center';g.font='900 28px '+YAZI;g.fillStyle='#fff6e2';for(const u of uc){const q=(n-u.t)/650;g.globalAlpha=1-q*q;g.fillText(u.m,u.x,u.y-12-28*q)}g.globalAlpha=1;
    // nişan
    if((hal==='oyna'||hal==='say')&&(!dokun||tur==='takip'&&basili)){const x=kilit?W/2:fx,y=kilit?H*MER:fy;for(const[c,w]of[['#0a0805',5],['#7dff5c',2.4]]){g.strokeStyle=c;g.lineWidth=w;g.lineCap='butt';g.beginPath();for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){g.moveTo(x+a*5,y+b*5);g.lineTo(x+a*13,y+b*13)}g.stroke()}}
    g.textBaseline='middle';
    if(hal==='say'&&sayac>0&&sayac<4){const q=((n-geri)%560)/560;g.globalAlpha=1-q*.6;g.font=`900 ${Math.min(W*.5,H*.5)*(1.12-.2*q)}px ${YAZI}`;g.fillStyle='#fff6e2';g.fillText(sayac,W/2,H*.5)}
    if(hal==='sonuc'&&S.yaz){g.globalAlpha=.74;g.fillStyle='#060504';g.fillRect(0,0,W,H);g.globalAlpha=1;const w=W-2*Math.max(0,parseFloat(kirp.split(' ')[1])||0),b=Math.min(w*.44,H*.72);g.fillStyle='#f5bd18';g.font=`900 ${b}px ${YAZI}`;g.fillText(S.yaz[0],W/2,H*.47);g.fillStyle='#fff6e2';g.font=`900 ${b*.26}px ${YAZI}`;g.fillText(S.yaz[1],W/2,H*.47+b*.52)}
    g.textBaseline='alphabetic';g.globalAlpha=1}
  let calisiyor=false,tek=0;const dongu=n=>{if(!gor||!W){calisiyor=false;return}if(ic||n-hareket<250||n-yan0<1300||!(tek^=1))ciz(n);requestAnimationFrame(dongu)},uyan=()=>{if(!calisiyor&&gor&&W){calisiyor=true;son=performance.now();requestAnimationFrame(dongu)}};
  // ---- girişler ----
  const yer=e=>{const b=kok.getBoundingClientRect();fx=e.clientX-b.left;fy=e.clientY-b.top-(dokun&&tur==='takip'&&hal==='oyna'?64:0)};
  cv.addEventListener('pointerdown',e=>{if(e.button)return;if(!kilit)yer(e);basili=true;if(hal==='oyna'||hal==='say')e.preventDefault();ates(kilit?W/2:fx,kilit?H*MER:fy)});
  cv.addEventListener('pointermove',e=>{if(kilit){const u=(DER[oyun]*hass)*Math.PI/180,q=e.getCoalescedEvents?.()??[e];for(const c of q.length?q:[e]){yaw=cl(yaw+c.movementX*u,-.62,.62);pit=cl(pit-c.movementY*u,-.42,.42)}}else yer(e)});
  addEventListener('pointerup',()=>basili=false);addEventListener('pointercancel',()=>basili=false);cv.addEventListener('contextmenu',e=>{if(hal!=='bekle')e.preventDefault()});
  cv.addEventListener('touchmove',e=>{if(hal==='oyna'||hal==='say')e.preventDefault()},{passive:false});
  document.addEventListener('pointerlockchange',()=>{const v=document.pointerLockElement===cv;if(!v&&kilit&&(hal==='oyna'||hal==='say')){kilit=false;return bekle()}kilit=v;if(v)yaw=pit=0});
  document.addEventListener('pointerlockerror',()=>kok.classList.add('kilitsiz'));
  addEventListener('keydown',e=>{if(e.key==='Escape'&&(hal==='oyna'||hal==='say')&&!kilit)bekle()});
  let oyun=oku('oyun','cs2'),hass=oku('hass',1.2);const hs=$('#hass'),oy=$('#hoyun');hs.value=hass;oy.value=oyun;
  hs.addEventListener('input',()=>{const v=parseFloat(hs.value.replace(',','.'));if(v>0&&v<=20){hass=v;sakla('hass',v)}});
  // oyun değişince hassasiyet aynı el hareketine denk gelecek sayıya çevrilir
  oy.addEventListener('change',()=>{hass=+(hass*DER[oyun]/DER[oy.value]).toFixed(3);oyun=oy.value;hs.value=hass;sakla('oyun',oyun);sakla('hass',hass)});
  function basBtn(e){fx=W/2;fy=H*MER;basla()}
  const sb=$('.ses'),sesY=()=>{sb.setAttribute('aria-pressed',sesli);sb.textContent=sesli?'Ses açık':'Ses kapalı'};sb.onclick=()=>{sesli=!sesli;sakla('ses',sesli);sesY()};sesY();
  $$('[data-tur]').forEach(b=>b.onclick=()=>{if(hal==='sonuc')bekle();sec(b.dataset.tur)});$('.cik').onclick=bekle;$('.ekrd').onclick=e=>basBtn(e);addEventListener('wheel',e=>{if(hal==='oyna'||hal==='say')e.preventDefault()},{passive:false});$$('.basla,.tekrar').forEach(b=>b.onclick=basBtn);$('.vazgec').onclick=()=>{birak();bekle()};
  new ResizeObserver(boy).observe(kok);boy();sec('vur');bekle();document.fonts?.load('900 80px "Sofia Sans Extra Condensed"').catch(()=>{});
  new IntersectionObserver(([e])=>{gor=e.isIntersecting;if(gor)uyan();else if(hal==='oyna'||hal==='say'){birak();bekle()}}).observe(kok);
  return{kapat(){if(hal!=='bekle'){birak();bekle()}},boy}
}
