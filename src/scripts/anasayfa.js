import{dunyaKur}from'./dunya.js';
import{CAD,KN,ESIT,AD,INN,INES,INT,KOSE}from'./inis-veri.js';
import{SAD,SN,LOG}from'./sokak-veri.js';
import{CTAM,CT,IT,KT}from'./telefon-veri.js';
import{islakZemin}from'./su.js';
// Ana sayfanın bütün hareketi: açılış filmi, salon turu, maket, okçu, kapı ve sayfa içi sayfalar (#oyunlar, #fiyatlar...).
// ---- Değiştirmesi kolay bilgiler ----
// ücretler src/data/home.ts, telefon src/data/site.ts dosyasından gelir (index.astro #go düğmesine yazar)
const DOSYA='/assets/anasayfa/',VERI=document.querySelector('#go').dataset,PRICE={Gold:+VERI.gold,VIP:+VERI.vip};
const ZONES={
  on:{ad:'Ön salon',tip:'Gold',yazi:'Kapıdan girince sağda, 7 bilgisayar.',c:[80.85,27.96],z:2.7,dar:3.5},
  ps:{ad:'PlayStation',tip:null,yazi:'İki geniş koltuk, karşısında televizyon. Arkadaşlar için 4 tabure. Ücreti için bize yaz.',c:[60.6,26.21],z:3,dar:3.6},
  vip:{ad:'VIP',tip:'VIP',yazi:'Kendi odasında, perdeli 6 bilgisayar.',c:[43.37,62.58],z:3,dar:3.9},
  arka:{ad:'Arka salon',tip:'Gold',yazi:'En büyük bölüm, 11 bilgisayar. Kalabalık gelenlere uygun.',c:[19.2,54],z:1.38,dar:2.55}};
// masaların maket üzerindeki yeri, yüzde olarak [soldan, üstten]
const DESKS={"7":[72.32,19.7],"6":[76.92,18.17],"5":[81.52,16.65],"4":[86.12,15.13],"1":[80.15,34.8],"2":[84.75,33.28],"3":[89.35,31.76],"13":[9.24,32.6],"14":[10.98,41.86],"15":[12.72,51.12],"16":[14.46,60.38],"17":[16.2,69.64],"18":[17.94,78.9],"12":[20.37,28.21],"11":[21.76,35.65],"21":[26.24,59.48],"20":[27.77,67.64],"19":[29.28,75.68],"VIP5":[36.43,52.93],"VIP4":[38.17,62.16],"VIP3":[39.89,71.32],"VIP6":[46.79,49.51],"VIP1":[48.52,58.73],"VIP2":[50.24,67.89]};
const zoneOf=n=>n.startsWith('VIP')?'vip':+n<8?'on':'arka',ad=n=>n.startsWith('VIP')?n.replace('VIP','VIP '):'Masa '+n;
// Telefonda adres çubuğu gizlenip açılınca pencere boyu değişir. Sahneler hep çubuksuz boya göre kurulur (EH), böylece altta boşluk kalmaz ve kaydırma zıplamaz.
// CUB: çubuk açıkken altta gizlenen pay
const olcer=b=>{const e=document.createElement('i');e.style.cssText=`position:fixed;top:0;width:0;visibility:hidden;height:${b}`;document.body.append(e);return e},olcu=olcer('var(--eh)'),olcuk=olcer('100svh');
let EH=innerHeight,CUB=0;const ekran=()=>{EH=olcu.offsetHeight||innerHeight;CUB=Math.max(0,EH-(olcuk.offsetHeight||EH))};ekran();addEventListener('resize',ekran);
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sm=x=>x*x*(3-2*x);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,phone=innerWidth<700&&innerWidth<innerHeight;
const fade=(els,p)=>els.forEach(e=>{const o=cl(Math.min((p-e.a)/.03,(e.b-p)/.03));if(e.o===o)return;e.o=o;e.style.opacity=o;e.classList.toggle('on',o>.02)});
const caps=(root,q)=>[...root.querySelectorAll(q)].map(e=>{[e.a,e.b]=e.dataset.r.split(',').map(Number);return e});
const prog=el=>{const r=el.getBoundingClientRect();return cl(-r.top/(r.height-EH))};
const ease=(a,b,k)=>calm||Math.abs(b-a)>.5?b:Math.abs(b-a)<.0004?b:a+(b-a)*k;

// ---- Üst üste binen bölümler ----
// Sıra önemli. giris: '' alttan düz çıkar, 'sol'/'sag' eğik kenarla çıkar, 'perde' ortadan ikiye açılır, 'yan' sağdan kayar
const KAT=['#ana','#vip','#gold','#salon','#oyun','#mutfak','#kapi'].map($),GIRIS=['','perde','don','kucul','sonme','','karar'],SV=KAT.indexOf($('#salon')),VI=1,GO=2,OY=SV+1,YE=SV+2,KP=SV+3;
const IC=KAT.map(e=>e.querySelector('.stage,#perde,#gsah,#st,#osah,#msah,#ksah')||e),ust=KAT.map(()=>1e6),ort=KAT.map(()=>0);
const GOLGE=IC.map((e,i)=>{if(!i&&0)return;const g=document.createElement('div');g.className='golge';e.append(g);return g});
// siyah bölümlerin eğik kenarına ince sarı çizgi
const gimg=$('#gv'),gsoz=$('#gsoz');
const osiyah=$('#osiyah');

const gec={perde:0,yan:0,don:0,kucul:0},yaz=(e,k,v)=>{if(e['_'+k]!==v){e['_'+k]=v;k[0]==='-'?e.style.setProperty(k,v):e.style[k]=v}},gizle=(e,v)=>{if(e._gz!==v){e._gz=v;e.classList.toggle('gizli',v)}};
function yerlestir(){const h=EH;KAT.forEach((e,i)=>{if(i<KP&&e.offsetHeight)e.style.top=Math.min(0,h-e.offsetHeight)+'px'})}
addEventListener('resize',yerlestir);
// bölümün sayfadaki gerçek yeri (yapışık dururken offsetTop yanıltır)
const yer=el=>{let y=el.parentNode.offsetTop+(parseFloat(getComputedStyle(el).marginTop)||0);for(let e=el.previousElementSibling;e;e=e.previousElementSibling)if(e.tagName!=='STYLE')y+=e.offsetHeight+(parseFloat(getComputedStyle(e).marginTop)||0);return y};
function katTick(){
  const H=EH;KAT.forEach((e,i)=>ust[i]=e.getBoundingClientRect().top);
  const yumusa=(k,t)=>{const v=gec[k];gec[k]=calm||Math.abs(t-v)<.001||Math.abs(t-v)>.7?t:v+(t-v)*(1-Math.exp(-dt_/.085));return sm(gec[k])};
  const P=yumusa('perde',calm?+(ust[VI]<=0):cl(-ust[VI]/H));
  const Dn=yumusa('don',calm?+(ust[GO]<=0):cl(-ust[GO]/H)),Q=sm(cl((U.p-.004)/.13));
  const Ka=+(-ust[KP]>H*CAK); // şimşek çakar, aynı yağmurun içinde sokak görünür
  // maketten ekrana iniş: kare varsa kamera iner, henüz inmediyse sahne kararır
  const it=calm?+(ust[OY]<0):cl(-ust[OY]/(H*IYOL));I.p=calm||Math.abs(it-I.p)>.6||Math.abs(it-I.p)<.0004?it:I.p+(it-I.p)*(1-Math.exp(-dt_/.07));
  I.film=!calm&&(I.film&&I.p>0||I.im.some(Boolean));const So=calm?+(ust[OY]<0):I.film?cl(I.p/.05):sm(cl(-ust[OY]/(H*.42)));
  KAT.forEach((e,i)=>{
    const g=GIRIS[i+1],t=ust[i+1],c=i===KP?0:g==='perde'?P:g==='don'?Dn:g==='kucul'?Q:g==='sonme'?So:g==='karar'?Ka:cl(1-t/H);ort[i]=c>.999?1:c;
    gizle(e,ort[i]===1);yaz(GOLGE[i],'opacity',(i===GO||i===VI||i===SV||i===YE?0:c*(i?.62:.35)).toFixed(3));
  });
  const st=IC[VI],ac=P>=.999;yaz(st,'clipPath',ac?'none':`inset(0 ${((1-P)*50).toFixed(2)}%)`);yaz(st,'pointerEvents',ac?'auto':'none');gizle(st,P<=0);
  // VIP odasından Gold salona: kamera sağa döner. Sonra kamera salondan yükselir, bütün dükkan görünür
  yaz(IC[VI],'transform',Dn>0&&!calm?`translateX(${(-Dn*100).toFixed(2)}%)`:'');
  const go=IC[GO];gizle(go,Dn<=0);yaz(go,'pointerEvents',Dn>=.999&&Q<.02?'auto':'none');
  yaz(go,'transform',Dn>=.999?'':`translateX(${((1-Dn)*100).toFixed(2)}%)`);yaz(go,'opacity',(1-Q).toFixed(3));
  yaz(KAT[SV],'opacity',Dn>=.999?'1':'0'); // krokinin sarı zemini, kamera Gold salona dönmeden görünmesin
  // kameranın hareketi filmin içinde; harita uçuşu başlarken görüntü uçuşun ilk karesindeki yere kayar
  const Gy=cl((-ust[GO]/H-.75)/.6)*(1-Q);yaz(gimg,'transform',calm||!Q&&!Gy?'':`translate3d(${(3*Q).toFixed(3)}%,${(-7*Q).toFixed(3)}%,0) scale(${(1+.17*Q+.09*Gy).toFixed(4)})`);
  const gs=Math.min(cl((Dn-.72)/.22),cl(1-Q*3));yaz(gsoz,'opacity',gs.toFixed(3));yaz(gsoz,'visibility',gs>0?'visible':'hidden');
  gizle(IC[OY],So<=0);yaz(osiyah,'opacity',I.film&&So<1?0:So.toFixed(3));I.so=So;
  gizle(IC[KP],Ka<=0);if(Ka!==simsek.v){if(simsek.v!==undefined&&!calm&&Math.abs(-ust[KP]/H-CAK)<1.5){simsek.classList.remove('cak');void simsek.offsetWidth;simsek.classList.add('cak')}simsek.v=Ka}
}

// ---- Videolar: yaklaşınca iner, görününce oynar, üstü kapanınca durur ----
let son=0,dt_=.016;
const kaynak=(v,ad)=>{if(v.dataset.ad)return;v.dataset.ad=ad;v.addEventListener('error',async()=>{if(v.dataset.b)return;v.dataset.b=1;try{v.src=URL.createObjectURL(new Blob([await(await fetch(ad)).blob()],{type:'video/mp4'}))}catch(e){}});v.preload='auto';v.src=ad};
const vv=$('#vv'),vkat=$('#vip'),vcaps=caps(vkat,'.cap');let vp=0,vdene=0;
function vipTick(n){
  const H=EH;if(ust[VI]<H*2.5){yukle(2);kaynak(vv,DOSYA+'vip.mp4')};
  const gor=ust[VI]<H*.1&&ort[VI]<1;if(gor&&!calm){if(vv.paused&&n>vdene){vdene=n+1500;vv.play().catch(()=>{})}}else if(!vv.paused)vv.pause();
  if(!gor)return;const t=cl((-ust[VI]-H)/(vkat.offsetHeight-2*H));vp=Math.abs(t-vp)>.5||calm?t:vp+(t-vp)*(1-Math.exp(-dt_/.12));fade(vcaps,vp);
  const W=vkat.clientWidth;if(W<H){const w=H*.72*16/9;yaz(vv,'transform',`translate3d(${(-(w-W)*(.3+.55*sm(vp))).toFixed(1)}px,0,0)`)}else yaz(vv,'transform',calm?'':`translate3d(${(1.5-6*vp).toFixed(3)}%,${(-2.5*vp).toFixed(3)}%,0) scale(${(1.04+.13*vp).toFixed(4)})`)
}
// ---- Gold salondan bütün dükkana: kamera kaydırmayla birebir gider, durunca durur ----
// Kareler eşit hareket aralığıyla dizili, bu yüzden her kaydırma aynı miktarda yol aldırır
const gv=$('#gv');let gdene=0;
function goldTick(n){if(ust[GO]<EH*2.5)kaynak(gv,DOSYA+'gold.mp4');const gor=ust[GO]<EH*.1&&ort[GO]<1;if(gor&&!calm){if(gv.paused&&n>gdene){gdene=n+1500;gv.play().catch(()=>{})}}else if(!gv.paused)gv.pause()}
const ucv=$('#ucus'),ug=ucv.getContext('2d',{alpha:false}),YOL=1.9,U={p:0,q:0,b:[],im:[],bekle:new Set(),son:'',basla:false,W:0,H:0,ph:0};
const karesi=f=>{const v=f*1000;let i=1;while(i<KN-1&&ESIT[i]<v)i++;return i-1+cl((v-ESIT[i-1])/Math.max(.05,ESIT[i]-ESIT[i-1]))};
// Kareler dört dosyada: önce seyrek olanlar iner, sonra araları dolar. Çözme işi ufak parçalara bölünür, kaydırma takılmaz.
// Telefonun kendi dik kareleri var (-t1..-t4); ilk paket baştan iner (kisim=1), kalanı bölüme yaklaşınca
const PAK={},PARCA=phone?[['t1',i=>i%8===0],['t2',i=>i%8===4],['t3',i=>i%4===2],['t4',i=>i%2===1]]:[['a',i=>i%4===0],['b',i=>i%4===2],['c',i=>i%4===1],['d',i=>i%4===3]];
async function paket(ad,N,B,kisim=4){
  const q=PAK[ad]??={k:0,hedef:0,is:false};q.hedef=Math.max(q.hedef,kisim);if(q.is||q.k>=q.hedef)return;q.is=true;
  try{while(q.k<q.hedef){
    const[ek,f]=PARCA[q.k],y=await fetch(`${DOSYA}${ad}-${ek}.json`);if(!y.ok)throw 0;const L=await y.json(),I_=[...Array(N).keys()].filter(f);
    for(let k=0;k<L.length;k++){if(!L[k])continue;const t=atob(L[k]),u=new Uint8Array(t.length);for(let n=0;n<u.length;n++)u[n]=t.charCodeAt(n);B[I_[k]]=new Blob([u],{type:'image/webp'});if(k%2)await new Promise(ok=>setTimeout(ok,4))}
    q.k++}}catch(e){await new Promise(ok=>setTimeout(ok,3000))}
  q.is=false
}
// hızlı kaydırınca her kareyi değil, yetişebileceği seyreklikte kareleri açar
const seyrek=(o,x)=>{const h=Math.abs(x-(o.x_??x))*.016/dt_;o.x_=x;o.hz=Math.max(h,(o.hz||0)*.8);return o.hz>5?8:o.hz>2.4?4:o.hz>1.1?2:1};
// kareyi yerine çizer; telefonun kesik karesinde (T) yalnız kesilen parça, ekranda boşluk bırakmadan
const kareCiz=(g,im,T,i,X,Y,w,h,r,W)=>{const l=T?T.sol[i]:-1;if(l<0)return g.drawImage(im,X*r,Y*r,w*r,h*r);const e=T.en*w;g.drawImage(im,Math.min(0,Math.max(W-e,X+l*w))*r,Y*r,e*r,h*r)};
const enYakin=(L,c,N,ol)=>{for(const f of ol?[ol,()=>true]:[()=>true])for(let d=0;d<N;d++){if(L[c-d]&&f(c-d))return c-d;if(L[c+d]&&f(c+d))return c+d}return-1};
const birak=i=>{U.im[i]?.close?.();delete U.im[i]};
const ac=i=>{if(i<0||i>=KN||U.im[i]||!U.b[i]||U.bekle.has(i))return;U.bekle.add(i);
  const biter=m=>{U.bekle.delete(i);if(U.canli)U.im[i]=m;else m?.close?.()};
  (self.createImageBitmap?createImageBitmap(U.b[i]):new Promise((ok,no)=>{const m=new Image(),u=URL.createObjectURL(U.b[i]);m.onload=()=>{URL.revokeObjectURL(u);ok(m)};m.onerror=no;m.src=u})).then(biter,()=>U.bekle.delete(i))};
function ucusTick(){
  const H=EH,yakin=ust[SV]<H*1.5&&ort[SV]<1;if(ust[SV]<H*5)paket(CAD,KN,U.b);
  if(!yakin){U.p=ust[SV]<0?1:0;if(U.canli){U.canli=false;U.im.forEach((_,i)=>birak(i));U.im=[];U.son=''}return}
  // bir bölüm ya da masa seçiliyken ufak kaydırmalar seçimi bozmasın
  U.canli=true;const t=S.z&&free&&ust[SV]<-H*1.5?1:cl(-ust[SV]/(H*YOL)),eski=U.p;U.p=calm?+(t>0):Math.abs(t-U.p)>.6?t:U.p+(t-U.p)*(1-Math.exp(-dt_/.07));if(Math.abs(t-U.p)<.0004)U.p=t;
  const p=U.p,ay=phone?.62:innerWidth<H?.7:.8,BOL=phone?ESIT[CTAM]/1000:.945,t_=cl((p-ay)/(1-ay)),x=karesi(p<ay?p/ay*BOL:BOL+(phone?1-(1-t_)*(1-t_):t_)*(1-BOL)),c=Math.round(x),yon=p<eski?-1:1,on=phone?12:18,ar=phone?5:8,sy=seyrek(U,x);
  U.im.forEach((_,i)=>{const d=(i-c)*yon;if(i%16&&i!==KN-1&&(d>(on+6)*sy||d<(-ar-6)*sy))birak(i)});
  for(let d=0;d<=on&&U.bekle.size<5;d++){const g=Math.round(c/sy)*sy;ac(g+d*sy*yon);if(d<=ar)ac(g-d*sy*yon)}
  if(!U.bekle.size)for(let i=0;i<KN;i+=16)if(U.b[i]&&!U.im[i]){ac(i);break}
  if(!U.bekle.size)ac(KN-1);
  const bit=sm(cl((p-.985)/.015));yaz(pan,'opacity',Math.max(bit,.004).toFixed(3));yaz(pan,'visibility',p>.5?'visible':'hidden');yaz(ucv,'visibility',p>=1?'hidden':'visible');if(p>=1)return;
  const a=enYakin(U.im,c,KN,phone&&p>ay?i=>i>=CTAM:null);if(a<0)return;
  const[W,Hs,bw,cy]=yerles(),A=712/1200,w0=Math.max(phone?W/CT.en:W,Hs/A),u=phone?sm(cl((t_-.14)/.86)):1-Math.pow(1-t_,1.5),w=w0*Math.pow(bw/w0,u),k=Math.abs(bw/w0-1)<.01?u:(w-w0)/(bw-w0);
  const X=phone?cl(W/2-(CT.sol[Math.min(a,CTAM-1)]+CT.en/2)*w0,W-w0,0):(W-w0)*(W<Hs*.95?.6:.5),Y=(Hs-w0*A)/2,x1=X+(W/2-bw/2-X)*k,y1=Y+(cy-bw*A/2-Y)*k,r=Math.min(devicePixelRatio||1,1500/w0*1.15),cw=Math.round(W*r),ch=Math.round(Hs*r),key=[a,cw,ch,Math.round(w*4)].join();
  if(U.son===key)return;U.son=key;if(ucv.width!==cw||ucv.height!==ch){ucv.width=cw;ucv.height=ch}
  if(w<w0-.5||x1>0||y1>0){ug.fillStyle='#f5bd18';ug.fillRect(0,0,cw,ch)}kareCiz(ug,U.im[a],phone?CT:null,a,x1,y1,w,w*A,r,W);
  // telefonda küçülen karenin üst ve alt kenarı sarı zemine karışsın
  if(phone&&w<w0-.5)for(const[y,k_]of[[y1,1],[y1+w*A,-1]]){const e=w*A*.07*k_,g=ug.createLinearGradient(0,y*r,0,(y+e)*r);g.addColorStop(0,'#f5bd18');g.addColorStop(1,'rgba(245,189,24,0)');ug.fillStyle=g;ug.fillRect(0,(k_>0?y:y+e)*r-1,cw,Math.abs(e)*r+2)}
}
// ---- Maketten okçuya: kamera ön salondaki 6 numaralı masaya iner, ekranın içine girer. Ekrandaki okçu bütün sayfayı kaplar ----
const inc=$('#inis'),ig=inc.getContext('2d',{alpha:false}),IYOL=1.9,I={p:0,t:0,so:0,film:false,b:[],im:[],bekle:new Set(),son:'',basla:false,canli:false};
const inAc=i=>{if(i<0||i>=INN||I.im[i]||!I.b[i]||I.bekle.has(i))return;I.bekle.add(i);createImageBitmap(I.b[i]).then(m=>{I.bekle.delete(i);if(I.canli)I.im[i]=m;else m.close()},()=>I.bekle.delete(i))};
// dikdörtgeni (x,y,w,h) verilen dört köşeye oturtan css dönüşümü
function dortgen(x,y,w,h,q){
  const[x0,y0,x1,y1,x2,y2,x3,y3]=q,a1=x1-x2,a2=x3-x2,s1=x0-x1+x2-x3,b1=y1-y2,b2=y3-y2,s2=y0-y1+y2-y3,D=a1*b2-a2*b1,g=(s1*b2-a2*s2)/D,k=(a1*s2-s1*b1)/D;
  const A=(x1-x0+g*x1)/w,B=(x3-x0+k*x3)/h,C=(y1-y0+g*y1)/w,E=(y3-y0+k*y3)/h,G=g/w,K=k/h,p=x0-A*x-B*y,r=y0-C*x-E*y,z=1-G*x-K*y;
  return`matrix3d(${[A/z,C/z,0,G/z,B/z,E/z,0,K/z,0,0,1,0,p/z,r/z,0,1].map(v=>+v.toFixed(8)).join()})`;
}
function inisTick(){
  const H=EH;if(calm)return;if(ust[OY]<H*4)paket(AD,INN,I.b);
  if(ust[OY]>H*1.2||ort[OY]===1){if(I.canli){I.canli=false;I.im.forEach(m=>m?.close());I.im=[];I.son='';I.film=false}return}
  I.canli=true;const v=cl((I.p-.1)/.9)*1000;let j=1;while(j<INN-1&&INES[j]<v)j++;const x=j-1+cl((v-INES[j-1])/Math.max(.05,INES[j]-INES[j-1])),c=Math.round(x),on=phone?9:14,sy=seyrek(I,x);
  I.im.forEach((m,i)=>{if(m&&i%10&&i!==INN-1&&Math.abs(i-c)>(on+5)*sy){m.close();delete I.im[i]}});
  for(let d=0;d<=on&&I.bekle.size<5;d++){const g=Math.round(c/sy)*sy;inAc(g+d*sy);inAc(g-d*sy)}
  if(!I.bekle.size){inAc(INN-1);for(let i=0;i<INN;i+=10)if(I.b[i]&&!I.im[i]){inAc(i);break}}
  const i0=Math.floor(x),f=x-i0,t=I.t=INT[i0]+((INT[i0+1]??INT[i0])-INT[i0])*f,s=sm(cl((v/1000-.85)/.15)),son_=I.film?I.p<=0?0:I.so<1?I.so:innerWidth<=H?1-cl((s-.08)/.32):1-cl((s-.35)/.6):0;
  yaz(inc,'opacity',son_.toFixed(3));yaz(inc,'visibility',son_>0?'visible':'hidden');
  // karenin ekrandaki yeri: önce maketin durduğu yer, sonra bütün ekran. Dar ekranda kadraj 6 numaralı ekranı izler
  const[W,Hs,bw,cy]=yerles(),A=712/1200,w0=Math.max(phone?W/IT.en:W,Hs/A),u=sm(cl((I.p-.02)/.14)),w=bw*Math.pow(w0/bw,u),Q=KOSE[i0].map((n,k)=>n+((KOSE[i0+1]||KOSE[i0])[k]-n)*f),qx=(Q[0]+Q[2]+Q[4]+Q[6])/400,qy=(Q[1]+Q[3]+Q[5]+Q[7])/400;
  const X=(W/2-bw/2)*(1-u)+cl(W/2-qx*w0,W-w0,0)*u,Yy=(cy-bw*A/2)*(1-u)+cl(Hs/2-qy*w0*A,Hs-w0*A,0)*u;
  // okçunun gerçek görüntüsü ekranın dört köşesine oturur, sonunda bütün sayfa olur
  const dik=W<=Hs,ch=dik?Hs*.68:Hs,k=Math.max(W/1280,ch/720),bx=(W-1280*k)*(dik?.84:.78),by=dik?(ch-720*k)*.5:0,bh=720*k,bg=1280*k,hedef=[bx,by,bx+bg,by,bx+bg,by+bh,bx,by+bh];
  if(I.film){const q=Q.map((n,i)=>{const e=i%2?Yy+n/100*w*A:X+n/100*w;return e+(hedef[i]-e)*s});const ic=s<1;yaz(okcu,'left',ic?bx.toFixed(1)+'px':'');yaz(okcu,'width',ic?bg.toFixed(1)+'px':'');yaz(okcu,'height',ic?bh.toFixed(1)+'px':'');yaz(okcu,'transform',ic?dortgen(0,0,bg,bh,q.map((n,i)=>n-(i%2?0:bx))):'');I.ok=cl((v/1000-.78)/.07)}else{for(const k of['left','width','height','transform'])yaz(okcu,k,'');I.ok=null}
  if(son_<=0)return;
  const a=enYakin(I.im,c,INN,phone&&u<1?i=>IT.sol[i]<0:null);if(a<0)return;
  const r=Math.min(devicePixelRatio||1,1500/w0*1.15),cw=Math.round(W*r),chh=Math.round(Hs*r),key=[a,cw,chh,Math.round(w*4),Math.round(X*2)].join();
  if(I.son===key)return;I.son=key;if(inc.width!==cw||inc.height!==chh){inc.width=cw;inc.height=chh}
  if(w<w0-.5){ig.fillStyle='#f5bd18';ig.fillRect(0,0,cw,chh)}kareCiz(ig,I.im[a],phone?IT:null,a,X,Yy,w,w*A,r,W);
}
// maketin son yeri: film tam buraya oturur
function yerles(){
  const W=st.clientWidth,H0=st.clientHeight;if(W!==U.W||H0!==U.H||!S.z&&panel.offsetHeight!==U.ph){U.W=W;U.H=H0;U.ph=panel.offsetHeight}
  const A=1425/2400,tall=W<H0*.95,H=H0-84-U.ph-CUB,bw=tall?W:Math.min(W*.94,H0*.8/A);return[W,H0,bw*(tall?1:Math.min(1,H/(bw*A))),64+H/2];
}

// ---- Okçu: basınca oku atar, ok ekranın camını kırar, arkasından oyunlar sayfası çıkar ----
const osah=$('#osah'),okcu=$('#okcu'),oyaz=$('#oyaz'),okb=$('#okbekle'),oka=$('#okat'),cmk=$('#camkir'),okr=$('#okcu img'),OK={d:0,zaman:0,don:0};
function okBasa(){clearTimeout(OK.zaman);OK.d=0;oka.pause();oka.style.opacity=0;osah.classList.remove('atti')}
function oyunaGir(){OK.don=scrollY;history.pushState(null,'','#oyunlar');goster('oyunlar');scrollTo(0,0);oyBoy();boyOlc();okBasa()}
function okAt(){
  if(OK.d)return;OK.d=1;osah.classList.add('atti');
  if(calm)return oyunaGir();
  if(oka.readyState<2){kaynak(oka,DOSYA+'okcu-ucus.mp4');return camKir()}
  oka.currentTime=0;oka.style.opacity=1;oka.play().catch(camKir);OK.zaman=setTimeout(camKir,2200);
}
oka.onended=()=>camKir();$('#okbas').onclick=$('#okdug').onclick=okAt;
function camKir(){
  if(OK.d!==1)return;OK.d=2;clearTimeout(OK.zaman);
  const W=osah.clientWidth,H=osah.clientHeight,g=cmk.getContext('2d'),dik=W<=H,R=Math.random;cmk.width=W;cmk.height=H;cmk.hidden=false;
  // camın üstündeki görüntü: filmin durduğu son kare, görüntü hiç kopmadan çatlar
  const son_k=oka.readyState>1&&oka.currentTime>.3,rs=son_k?oka:okr;
  const b=document.createElement('canvas');b.width=W;b.height=H;const c=b.getContext('2d'),h=dik?H*.68:H,iw=1280,ih=720,k=Math.max(W/iw,h/ih),ox=(W-iw*k)*(dik?.84:.78);
  c.fillStyle='#000';c.fillRect(0,0,W,H);c.save();c.beginPath();c.rect(0,0,W,h);c.clip();try{c.drawImage(rs,ox,0,iw*k,ih*k)}catch(e){}c.restore();
  if(dik){const l=c.createLinearGradient(0,h*.66,0,h);l.addColorStop(0,'transparent');l.addColorStop(1,'#000');c.fillStyle=l;c.fillRect(0,h*.6,W,h*.41)}
  const X=cl(ox+(son_k?1053:1185)*k,W*.2,W*.93),Y=cl((son_k?360:408)*k,H*.2,H*.75),dg=Math.hypot(Math.max(X,W-X),Math.max(Y,H-Y))*1.06;
  // çatlaklar ışın ve halka şeklinde yayılır
  const n=dik?13:17,rr=[0,.035,.09,.19,.34,.56,1],ac=[...Array(n)].map((_,i)=>(i+(R()-.5)*.62)/n*Math.PI*2),P=rr.map((q,j)=>ac.map((a,i)=>{const d=q*dg*(j&&j<6?1+(R()-.5)*.42:1),e=a+(j>1?(R()-.5)*.13:0);return[X+Math.cos(e)*d,Y+Math.sin(e)*d]}));
  const par=[];for(let j=0;j<rr.length-1;j++)for(let i=0;i<n;i++){const t=(i+1)%n,A=P[j][i],B=P[j][t],C=P[j+1][t],E=P[j+1][i];if(!j)par.push([[X,Y],C,E]);else if(j>1&&R()<.6)R()<.5?par.push([A,B,C],[A,C,E]):par.push([A,B,E],[B,C,E]);else par.push([A,B,C,E])}
  // ekranın dışında kalan kısmı kes, her parça dolu görünsün
  const kes=q=>{for(const[e,v,y]of[[0,0,1],[0,W,-1],[1,0,1],[1,H,-1]]){const o=[];q.forEach((a,i)=>{const b=q[(i+1)%q.length],A=(a[e]-v)*y>=0,B=(b[e]-v)*y>=0;if(A)o.push(a);if(A!==B){const t=(v-a[e])/(b[e]-a[e]);o.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}});q=o;if(!q.length)break}return q};
  const L=par.map(kes).filter(q=>q.length>2).map(q=>{const mx=q.reduce((a,v)=>a+v[0],0)/q.length,my=q.reduce((a,v)=>a+v[1],0)/q.length,dx=mx-X,dy=my-Y,d=Math.hypot(dx,dy)||1,x0=Math.max(0,Math.min(...q.map(v=>v[0]))-1),y0=Math.max(0,Math.min(...q.map(v=>v[1]))-1),x1=Math.min(W,Math.max(...q.map(v=>v[0]))+1),y1=Math.min(H,Math.max(...q.map(v=>v[1]))+1),u=1-Math.min(1,d/dg);
    return{q,mx,my,x0,y0,w:x1-x0,h:y1-y0,d:d/dg,vx:dx/d*(120+520*u*u)*(.6+R()*.8),vy:dy/d*(90+380*u*u)*(.6+R()*.8)-90*R(),z:.15+R()*.9*(.4+u),w1:(R()-.5)*3.4,w2:(R()-.5)*7,w3:(R()-.5)*7,g:.75+R()*.5,p:R()}}).filter(o=>o.w>0&&o.h>0);
  const iz=o=>{g.beginPath();o.q.forEach((v,i)=>i?g.lineTo(v[0]-o.mx,v[1]-o.my):g.moveTo(v[0]-o.mx,v[1]-o.my));g.closePath()};
  const T0=performance.now(),DUR=430;let gec=false;
  (function kare(){
    const t=performance.now()-T0;
    if(t<DUR){ // cam çatlar, ekran sarsılır
      const y=cl(t/150),s=Math.max(0,1-t/260)*9;g.setTransform(1,0,0,1,(R()-.5)*s,(R()-.5)*s);g.drawImage(b,0,0);
      g.lineJoin='round';for(const o of L){if(o.d>y*1.15)continue;g.save();g.translate(o.mx,o.my);iz(o);g.fillStyle=o.p>.5?`rgba(215,235,255,${(.02+.10*(o.p-.5)).toFixed(3)})`:`rgba(0,8,20,${(.05+.18*o.p).toFixed(3)})`;g.fill();g.lineWidth=2.6;g.strokeStyle='rgba(0,8,18,.45)';g.stroke();g.lineWidth=1.4;g.strokeStyle=`rgba(232,244,255,${(.5+.5*o.p*(1-o.d)).toFixed(2)})`;g.stroke();g.restore()}
      const f=g.createRadialGradient(X,Y,0,X,Y,dg*.16);f.addColorStop(0,'rgba(240,249,255,.95)');f.addColorStop(.14,'rgba(200,228,255,.5)');f.addColorStop(1,'rgba(160,205,255,0)');g.fillStyle=f;g.fillRect(0,0,W,H);
      const a=1-cl(t/110);if(a>0){g.fillStyle=`rgba(205,232,255,${(a*.45).toFixed(3)})`;g.fillRect(-20,-20,W+40,H+40)}
      return requestAnimationFrame(kare);
    }
    if(!gec){gec=true;oyunaGir()}
    g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,H);let var_=0;
    for(const o of L){
      const s=(t-DUR)/1000-o.d*.16;if(s<=0){g.setTransform(1,0,0,1,o.mx,o.my)}
      else{const x=o.mx+o.vx*s,y=o.my+o.vy*s+1500*o.g*s*s,m=1+o.z*s*1.5,cx=Math.cos(o.w2*s),cy=Math.cos(o.w3*s),r=o.w1*s,C=Math.cos(r)*m,N=Math.sin(r)*m;
        if(y-Math.max(o.w,o.h)*m>H||s>2.2)continue;g.setTransform(C*cx,N*cx,-N*cy,C*cy,x,y)}
      var_++;g.save();iz(o);g.clip();g.drawImage(b,o.x0,o.y0,o.w,o.h,o.x0-o.mx,o.y0-o.my,o.w,o.h);
      const e=s>0?Math.abs(Math.sin(o.w2*s+o.p*3)):0;g.fillStyle=`rgba(210,234,255,${(.05+.34*e*e).toFixed(3)})`;g.fillRect(o.x0-o.mx,o.y0-o.my,o.w,o.h);g.restore();
      iz(o);g.lineWidth=1.3;g.strokeStyle='rgba(226,241,255,.62)';g.stroke();
    }
    if(var_&&t<4000)requestAnimationFrame(kare);else{cmk.hidden=true;cmk.width=cmk.height=1}
  })();
}
let okOyn=false;
function oyunTick(){
  const H=EH;if(ust[SV]<H&&sayfa==='ana'){kaynak(okb,DOSYA+'okcu-bekle.mp4');kaynak(oka,DOSYA+'okcu-ucus.mp4');$$('#v-oyunlar img[loading]').forEach(e=>e.loading='eager')}
  const gor=ust[OY]<0&&ort[OY]<1,h=-ust[OY]/H,film=I.film&&I.ok!==null,o=calm?+(h>.3):film?I.ok:sm(cl((h-IYOL+.5)/.4)),so=calm?o:cl((h-IYOL-.02)/.28);
  const oyn=gor&&o>0&&!calm;if(oyn!==okOyn){okOyn=oyn;oyn?okb.play().catch(()=>{okOyn=false}):okb.pause()}
  if(!gor){if(OK.d)okBasa();return}
  if(so<.02&&OK.d)okBasa();
  yaz(okcu,'opacity',o.toFixed(3));yaz(okcu,'visibility',o>0?'visible':'hidden');yaz(oyaz,'translate',calm?'':`0 ${((1-sm(so))*40).toFixed(1)}px`);if(!OK.d)yaz(oyaz,'opacity',so.toFixed(3));yaz(oyaz,'visibility',so>0?'visible':'hidden');
  yaz(osah,'pointerEvents',so>.5?'auto':'none');
}

// ---- Mutfak: tost havada katman katman açılır, alttaki düğmeler katmanları değiştirir ----
const msah=$('#msah'),mbas=$('#mbas'),malt=$('#malt'),tcv=$('#tost'),tg=tcv.getContext('2d'),MYOL=1.7,M={p:null,son:0,z:[],leke:null,im:{},hz:0,sec:null};
// alttan üste; kal: kapalıyken altındakinin üstüne ne kadar oturduğu (tost genişliğine oranla)
const TK=['alt','patates','yumurta','sucuk','kasar','ekmek'].map((k,i)=>({k,kal:[0,.058,.045,.04,.037,.058][i],et:$(`#met [data-k="${k}"]`),v:0,c:0,o:0,yon:i%2?1:-1}));
const msec=b=>{if(M.sec===b)return;const ilk=!M.sec;M.sec=b;$$('#malt button').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#myazi').textContent=b.dataset.yazi;$('#mdetay').dataset.ye=b.dataset.id;
  const K=JSON.parse(b.dataset.kat),var_=TK.filter(t=>t.k==='alt'?K.ekmek:K[t.k]);let c=0;const top=var_.reduce((s,t,i)=>s+(i?t.kal:0),0);
  TK.forEach(t=>{const i=var_.indexOf(t);t.hv=i>=0?1:0;if(i<0)return;c+=i?t.kal:0;t.hc=c-top/2;t.ho=i-(var_.length-1)/2;t.sira=var_.length-1-i;if(ilk||t.v<.02){t.c=t.hc;t.o=t.ho}if(ilk)t.v=1;if(t.et)t.et.lastChild.textContent=K[t.k]});M.n=var_.length};
$$('#malt button').forEach(b=>b.onclick=()=>msec(b));msec($('#malt button'));
function tostYukle(){if(M.hz)return;M.hz=1;TK.forEach(t=>{const i=new Image();i.onload=()=>{const g=document.createElement('canvas');g.width=280;g.height=120;const x=g.getContext('2d');x.shadowColor='#000';x.shadowBlur=18;x.shadowOffsetX=1000;x.drawImage(i,22-1000,30,236,236*i.height/i.width);M.im[t.k]={i,g}};i.src=`${DOSYA}tost-${t.k}.webp`});
  const c=M.leke=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),d=g.createRadialGradient(64,64,0,64,64,64);d.addColorStop(0,'rgba(255,240,218,.5)');d.addColorStop(.45,'rgba(255,238,214,.17)');d.addColorStop(1,'rgba(255,236,210,0)');g.fillStyle=d;g.fillRect(0,0,128,128)}
function mutfakTick(n){
  const H=EH,t=ust[YE];if(t<H*3)tostYukle();if(t>=H||ort[YE]===1){M.p=null;return}
  const hd=calm?.74:cl((H-t)/(H*(1+MYOL)));M.p=M.p===null||calm?hd:M.p+(hd-M.p)*(1-Math.exp(-dt_/.1));
  const p=M.p,W=msah.clientWidth,Hs=msah.clientHeight,dik=W<Hs*.95,a=cl((p-.415)/.259),k=cl((p-.8)/.12),ac=a*(1-k),A=sm(a),z=n/1000;
  // büyük yazı tostun arkasında; tost açılırken yukarı çekilir
  yaz(mbas,'opacity',cl(1-a*1.7).toFixed(3));yaz(mbas,'transform',`translate(-50%,${(-A*Hs*.22-(1-cl(p/.376))*-Hs*.1).toFixed(1)}px)`);
  const s=calm?1:sm(cl((p-.519)/.13));yaz(malt,'opacity',s.toFixed(3));yaz(malt,'transform',`translate(-50%,${((1-s)*40).toFixed(1)}px)`);yaz(malt,'pointerEvents',s>.5?'auto':'none');
  const r=Math.min(devicePixelRatio||1,1.5),cw=Math.round(W*r),ch=Math.round(Hs*r);if(tcv.width!==cw||tcv.height!==ch){tcv.width=cw;tcv.height=ch}
  tg.setTransform(r,0,0,r,0,0);tg.clearRect(0,0,W,Hs);
  const altY=Hs-malt.offsetTop+(dik?14:18),ust_=dik?80:Hs*.085,bos=Hs-altY-ust_;M.bir=(M.bir||0)+((M.n===1?1:0)-(M.bir||0))*(calm?1:1-Math.exp(-dt_/.13));
  const buyuk=dik?W*.94:Math.min(W*.62,Hs*1.08),kucuk=(dik?Math.min(W*.6,bos*.86):Math.min(W*.4,bos*.86))*(1+.45*M.bir*(dik?.1:1)),w=buyuk+(kucuk-buyuk)*A*(1-.35*k);
  const cx=W*(.5-(dik?.17*A*(1-k):0)),cy0=Hs*(dik?.5:.675),cy1=ust_+bos*.5,cy=cy0+(cy1-cy0)*A,ara=Math.min((bos-w*.23)/Math.max(1,M.n-1),w*(dik?.36:.27))*(.9+.1*cl((p-.62)/.18));
  const yum=calm?1:1-Math.exp(-dt_/.13);
  TK.forEach(q=>{q.v+=(q.hv-q.v)*yum;if(q.hv){q.c+=(q.hc-q.c)*yum;q.o+=(q.ho-q.o)*yum}});
  // közden kalkan kıvılcımlar ve buhar
  const dt=cl((n-M.son)/1000,0,.05);M.son=n;
  if(!calm){if(M.z.length<46&&Math.random()<dt*26)M.z.push({x:Math.random(),y:1.04,h:.1+.16*Math.random(),t:0,o:3+3*Math.random(),f:6.3*Math.random(),b:1+2.2*Math.random()});M.z=M.z.filter(q=>(q.t+=dt)<q.o);
    tg.globalCompositeOperation='lighter';for(const q of M.z){const u=q.t/q.o,X=(q.x+.02*Math.sin(q.f+q.t*1.7))*W,Y=(q.y-q.h*q.t)*Hs;tg.globalAlpha=Math.sin(Math.PI*u)*(.55+.45*Math.sin(q.f+q.t*9));tg.fillStyle=u<.5?'#ffb347':'#ff6a1f';tg.beginPath();tg.arc(X,Y,q.b,0,6.3);tg.fill()}
    if(M.leke)for(let i=0;i<9;i++){const u=(z*.17+i/9)%1,R=w*(.09+.15*u);tg.globalAlpha=Math.sin(Math.PI*u)*.15*(1-.6*ac);tg.drawImage(M.leke,cx+(((i*37)%9)/9-.45)*w*.8+Math.sin(z+i)*14*u-R,cy-w*(.12+.34*u)-R*1.3,R*2,R*2.6)}
    tg.globalCompositeOperation='source-over'}
  TK.forEach((q,i)=>{
    const m=M.im[q.k];if(!m||q.v<.01){if(q.et)yaz(q.et,'opacity','0');return}
    const gec_=(q.sira||0)/Math.max(1,M.n-1),e=sm(cl(ac*1.45-.45*gec_)),dis=1-q.v,b=950/w,iw=m.i.width/b,ih=m.i.height/b,
      x=cx+q.yon*dis*W*.62+(calm?0:Math.sin(z*.8+i*1.9)*w*.008*e),y=cy+(-q.c*w)*(1-e)+(-q.o*ara)*e+(calm?0:Math.sin(z*1.15+i*1.3)*w*.007*e)-dis*Hs*.08,d=q.yon*(.028*e*Math.sin(i*2.1+z*.35)+dis*.5);
    tg.save();tg.translate(x,y);tg.rotate(d);
    tg.globalAlpha=q.v*(.8-.45*e);tg.drawImage(m.g,-iw/2*1.19,-ih/2+w*(.018+.05*e)-iw*.127,iw*1.19,iw*1.19*120/280);
    tg.globalAlpha=cl(q.v*1.6-.3);tg.drawImage(m.i,-iw/2,-ih/2,iw,ih);tg.restore();
    if(!q.et)return;const yo=dik?1:(q.sira%2?-1:1),g=sm(cl((e-.55)/.4))*cl(q.v*2-1),kx=x+yo*iw*.5,uz=dik?14:Math.min(W*.05,70);
    if(g>0){tg.globalAlpha=g;tg.strokeStyle='#f5bd18';tg.lineWidth=2;tg.beginPath();tg.moveTo(kx+yo*(dik?0:8),y);tg.lineTo(kx+yo*(8+uz*g),y);tg.stroke()}
    yaz(q.et,'opacity',g.toFixed(3));yaz(q.et,'textAlign',yo>0?'left':'right');yaz(q.et,'transform',`translate(${(kx+yo*(20+uz)).toFixed(1)}px,${y.toFixed(1)}px) translate(${yo>0?'0':'-100%'},-50%)`);
  });tg.globalAlpha=1;
}
// yemeğe basınca Yemek sayfasında o yemeğin yanına iner; geri tuşu mutfağa döndürür
$$('[data-ye]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();OK.don=scrollY;history.pushState(null,'','#yemek');goster('yemek');boyOlc();const y=a.dataset.ye&&$('#y-'+a.dataset.ye);scrollTo(0,y?y.getBoundingClientRect().top+scrollY-Math.max(0,(EH-y.offsetHeight)/2):0)}));

// ---- Açılış filmi: sürekli döner, patlamanın ışığı yazıya da vurur ----
const perde=$('#perde'),ana=$('#ana'),vid=perde.querySelector('video'),isik=$('#isik'),yazi=$('#ad'),parla=$('#ad h1 span');
// filmin parlaklığı, saniyede 7,5 örnek
const ISIK=[0.21,0.20,0.21,0.22,0.23,0.25,0.29,0.29,0.29,0.29,0.29,0.29,0.30,0.31,0.31,0.31,0.31,0.32,0.31,0.31,0.32,0.31,0.32,0.31,0.31,0.31,0.31,0.32,0.31,0.31,0.30,0.30,0.31,0.30,0.30,0.30,0.29,0.31,0.29,0.29,0.24,0.24,0.24,0.25,0.27,0.27,0.28,0.29,0.29,0.29,0.28,0.27,0.27,0.25];
// Yükleme sırası: 1) ilk resim  2) açılışın katmanları ve film  3) aşağıdaki bölümlerin resimleri.
// HTML'de data-g="1" ve "2" olanlar sırası gelince iner. Dar ekranda filmin yalnız ortası olan küçük dosya kullanılır.
const ilk=$('#ilk'),ilkr=ilk,darmi=matchMedia('(max-aspect-ratio:58/100)'),yukle=g=>$$(`[data-g="${g}"]`).forEach(e=>{const y=e.dataset.src;if(y){delete e.dataset.src;e.tagName==='VIDEO'?e.poster=y:e.src=y}});
const filmKoy=()=>{vid.classList.remove('hazir');delete vid.dataset.ad;delete vid.dataset.b;kaynak(vid,DOSYA+(darmi.matches?phone?'kapi-film-tel.mp4':'kapi-film-dar.mp4':'kapi-film.mp4'))};
// açılışın resimleri inince içerideki dünya canlanır (dunya.js); kart kaybolursa aynı resimler hareketsiz kalır
let DN=null;function canlandir(){
  if(phone)return;
  const yeni=ad=>{const i=new Image();i.src=DOSYA+ad;return i},R=[...dny,yeni('adalar-akis.webp'),yeni('adalar-egri.webp')];
  Promise.all(R.map(i=>i.decode())).then(()=>{DN=dunyaKur(canli,R);if(DN)dny.forEach(e=>yaz(e,'opacity','0'))}).catch(()=>{});
  canli.addEventListener('webglcontextlost',()=>{DN=null});
}
let basladi=false;function filmBasla(){
  if(basladi)return;basladi=true;if(phone)var tel_=telYukle();const sira=async()=>{yukle(1);canlandir();if(phone)await tel_;if(calm)return yukle(2);const son_=async()=>{yukle(2);if(phone&&!son_.b){son_.b=1;while(sahneV<2.1)await new Promise(ok=>setTimeout(ok,400));await paket(CAD,KN,U.b,1);await paket(AD,INN,I.b,1);await paket(SAD,SN,KD.b,1)}};vid.addEventListener('canplaythrough',son_,{once:true});setTimeout(son_,6000);filmKoy();darmi.addEventListener('change',filmKoy)};
  ilk.complete?sira():(ilk.onload=ilk.onerror=sira);
}
vid.addEventListener('playing',()=>{vid.classList.add('hazir');setTimeout(()=>uzak.style.background='none',600)});
let dene=0;
// Kamera adalara doğru uçar. Adalar uzakta, taş kapı ve adam yakında: kapı daha hızlı büyüyüp yanlardan geçer.
// Film karesindeki ekranın ortası 1187.7,421.5, eni 134; masa resminde ortası 1140.5,308, eni 659
// Telefonda uçuşun tamamı hazır resimlerle: canlı çizim ve maske yok, tarayıcı yalnız resimleri büyütür. Bulutların akışı videonun içinde (araclar/acilis).
// dunya-tel: bütün manzara, masa-uzak0..3: ortadaki masanın yakını, gerçek masaya doğru adım adım bükülür, masa-yumusak: kenarı yumuşak masa
const EGIK=[];let masaY=null,telYukle=null;
// resim tamamen inip çözülmeden gösterilmez: hazir() 0'dan 1'e yumuşakça çıkar, o ana kadar altındaki katman kalır
const hazir=(e,n)=>e._t===undefined?0:cl((n-e._t)/260);
if(phone){
  const u=$('#uzak'),res=(x,y,w,h,cls='')=>{const i=document.createElement('img');i.alt='';i.className=cls;i.style.cssText=`left:${x}px;top:${y}px;width:${w}px;height:${h}px;opacity:0;visibility:hidden;will-change:opacity`;return i},yer_=(e,x,w)=>{e.style.left=x+'px';e.style.width=w+'px'},on=(e,lq)=>e.style.background=`url(data:image/webp;base64,${lq}) 0 0/100% 100% no-repeat`;
  $$('.dny').forEach(e=>e.remove());const A=res(700,0,980,941,'dny'),B=[0,1,2,3].map(()=>res(940,290,500,360));B[0].className='dny';u.append(A,...B);EGIK.push(...B.slice(1));
  masaY=res(430,0,1236,941);const m=$('#masa'),t=$('#tas'),us=$('#ust');m.before(masaY);
  // geniş resimlerin telefonda görünen dik parçaları; masa ile kasanın küçük bulanık ön resmi içinde
  yer_(m,700,860);yer_(us,700,860);t.style.width='830px';on(m,'UklGRvIBAABXRUJQVlA4IOYBAAAQCwCdASosADAAPu1qq06ppiQiKrVdUTAdiWwAnTL7RyAxuwnH/VRnAPOw0yvein3kYhZiksFJCPi+pWUCWTk7MF63WGbkZuyWOEMafwHGtpe3cyuyuGjZSSM5YvjW59QAAP7sWiR1d8BfceBRmBZV9lmIhJVKzONi9jm6i7ODM9Rw2+RjlMLrVnlQ763DfOe70AtE3QYApD5BU0usODH8G6B8ZJeXW0IAKD1GOQesHHCH16u++60LSZPdE9+OuTWCUJGaIq1AotkaWd4pa/SOMCtElQJqEHDBdPgQLaQXu38/TchfrvrAt8BNAv4e7kmwhE9AKWPlEmfiZOc8u8xVJpoaSvnoELS6chHB9gx/n/lfzgYk9JiOq1CtSJuHG7UzHZlEnIwqdF4WEp/Crkev7inxL0MoadqE5CGXGlizVwXMxIX3/krnCoYmoTCPwedshADzGKjr2u+CMqVFfb1GXB1Ya0dGnvI9t/yKXR9R5STMBTLDx0Af9KJ2lL4+Qp9sK/3JVxJbCAp7ya3h6sPitP2KABzwDQIAL7X5dOsHt/32aNIxLuNodgS+fVNDKB2AXM/TGgrV/qjgAo5ijoQS4X/imWCni2D8bhcIe9sBldu1MUIP3yCO+DmdsG6saz4zIN3wAAA=');on(us,'UklGRqABAABXRUJQVlA4IJQBAAAwCQCdASosADAAPu1urlAppqQipzgMkTAdiWwAuzOJxxWt5ZygQMGvx+w5rTPRqxNoJThm3prBNYGnl1vvNCVXcJcQjgi6S2ypsUzvjQx0mXEAAP79ADmYpAv+/nm5rcJ5aPEMfT4/wZdFNqPFJsxxJeU6laLGM/N+fwOXDpxrLfAPceYOmkpglUgNiPoS6I5cWd1UTdIWkZ8dOk+Psl1y4HtOJq4tX9wFhNNaxe66P0fMT1F6ZlM9O93NibFtdjPXWS37wkcBSnio/2F0SEhhBHo3sSDl4kILFDr9gEdFsZuZgRr43XMOZ82YvJ0mRcZAdQVH4cwGujD3zkR3ePDD+IjRc58O5TqbFjzt+DGBnyTPa86vSSxFSYQ27rvZ8YdzneTTEz4FgSAeIYGyT/ZBHWAbHok3g50XFQsQbLo6rWUt5IETM5S3EaOY3hOev6QJBOccGu9yDrgSJoV6I61eKmqd4JIzsjwTMHhrXfQjRfes8TUmKMiS0rZa2Ojpr7BR4oeR/uQSU/gpwlVB79/ckcAAAA==');[m,t,us].forEach(e=>delete e.dataset.g);
  const sira=[[A,'dunya-tel'],[m,'masa-tel'],[masaY,'masa-yumusak'],[t,'kapi-tas-tel'],...B.map((e,i)=>[e,'masa-uzak'+i]),[us,'ust-tel']];
  // önce en gerekliler, ikişer ikişer
  telYukle=async()=>{const al=async()=>{for(let q;q=sira.shift();){const[e,ad]=q;try{e.src=DOSYA+ad+'.webp';await e.decode()}catch(x){await new Promise(ok=>{if(e.complete)return ok();e.onload=e.onerror=ok})}if(e.naturalWidth)e._t=performance.now()}};await Promise.all([al(),al()])};
}
const dunya=$('#dunya'),uzak=$('#uzak'),tas=$('#tas'),dny=$$('.dny'),gokk=$('#gok'),canli=$('#canli'),masa=$('#masa'),pg=$('#perdegolge'),soz=$('#soz'),soz2=$('#soz2'),ustr=$('#ust'),renk=$('#renk'),yumus=t=>t*t*t*(t*(6*t-15)+10);
const ORAN=134/659,KAPI=.55;
function kameralar(W,H){
  const dik=W<H;let bas,m,ks;
  if(dik){const q=H*.66/941;bas=[q,W/2-1190*q,0]}else{const q=Math.max(W/1672,H/941);bas=[q,(W-1672*q)*.8,(H-941*q)*.35]}
  if(dik){const q=W/700;m=[q,W/2-1140*q,0];const z=W*.88/609;ks=[z,W/2-1121*z,H*.35+309*z]}else{const q=Math.max(W/1666,H/941);m=[q,W-1666*q,(H-941*q)*.4];ks=[q,W-1666*q,H*.5+318*q]}
  return[bas,m,ks];
}
// iki kamera arası: ölçek katlanarak değişir, bakılan nokta kaymaz
const ara=(A,B,t)=>{const s=A[0]*Math.pow(B[0]/A[0],t),u=Math.abs(B[0]/A[0]-1)<.02?t:(s-A[0])/(B[0]-A[0]);return[s,A[1]+(B[1]-A[1])*u,A[2]+(B[2]-A[2])*u]};
const kon=(x,y,a,b=a)=>`translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) scale(${a.toFixed(5)},${b.toFixed(5)})`;
let sahneV=0;const yol_={p:null,v:0};let kamW=0,kamH=0,KAM;
function sahne(g,n){
  const W=perde.clientWidth,H=perde.clientHeight;if(W!==kamW||H!==kamH){kamW=W;kamH=H;KAM=kameralar(W,H)}
  const hedef=cl(-ust[0]/(ana.offsetHeight-EH));
  if(yol_.p===null||Math.abs(hedef-yol_.p)>.5){yol_.p=hedef;yol_.v=0}else{const w=2/.2,e=Math.exp(-w*dt_),d=yol_.p-hedef,m=(yol_.v+w*d)*dt_;yol_.v=(yol_.v-w*m)*e;yol_.p=hedef+(d+m)*e}
  const v=yol_.p*3.95,dik=W<H,t=calm?+(v>.7):sm(cl((v-.04)/2.06));sahneV=v;
  const[b0,bx,by]=KAM[0],M=KAM[1],son=M[0]/ORAN,a=b0*Math.pow(son/b0,t),z=1-b0/a,u=z/(1-b0/son);
  // hedef ekranın görüntüdeki yeri
  const X=bx+1187.7*b0,Y=by+421.5*b0,px=X+(M[1]+1140.5*M[0]-X)*sm(u),py=Y+(M[2]+308*M[0]-Y)*sm(u),b=a*(1-.0755*t);
  const ic=t<1;yaz(uzak,'visibility',ic?'visible':'hidden');yaz(gokk,'visibility',ic?'visible':'hidden');yaz(canli,'visibility',ic&&DN?'visible':'hidden');
  if(ic){const ux=px-1187.7*a,uy=py-421.5*b,T_=kon(ux,uy,a,b),n_=phone?cl((v-.03)/.2):cl((v-.08)/.16);yaz(uzak,'transform',T_);yaz(gokk,'transform',T_);if(phone){
      dny.forEach(e=>{const o=n_*hazir(e,n);yaz(e,'opacity',o.toFixed(3));yaz(e,'visibility',o>0?'visible':'hidden')});const ort_=n_*hazir(dny[0],n)>=1?'hidden':'visible';yaz(vid,'visibility',ort_);yaz(ilkr,'visibility',ort_);
      const e_=3*sm(cl((a*ORAN/M[0]-.34)/.26));EGIK.forEach((e,i)=>{const o=cl(e_-i)*hazir(e,n);yaz(e,'opacity',o.toFixed(3));yaz(e,'visibility',o>0?'visible':'hidden')})
    }else if(DN){if(!DN.b)DN.b=n;DN.ciz(ux,uy,a,b,calm?0:n/1000,sm(cl((a*ORAN/M[0]-.36)/.24)),sm(n_),calm?1:sm(cl((n-DN.b)/700)))}else dny.forEach(e=>yaz(e,'opacity',n_.toFixed(3)))}
  // kapı önümüzden geçer; büyürken filmin yerini kendi resmi alır
  const kz=z/KAPI,kac=ic&&kz<.86;yaz(tas,'visibility',kac?'visible':'hidden');
  if(kac){const f=b0/(1-kz);yaz(tas,'transform',kon(px-(phone?412.7:1187.7)*f,py-421.5*f,f));yaz(tas,'opacity',((phone?hazir(tas,n):1)*Math.min(cl((v-.02)/.08),cl((.86-kz)/.1))).toFixed(3))}
  let K=[a*ORAN,px-1140.5*a*ORAN,py-308*a*ORAN];
  const cikis=calm?+(v>2.95):yumus(cl((v-2.6)/1.1));if(!ic)K=ara(KAM[1],KAM[2],cikis);
  // masada kamera hafifçe nefes alır
  const nf=calm||ic?0:cl((v-2.1)/.4)*(1-cl(cikis*3));if(nf){const q=1+.012*nf*(1+Math.sin(n/2600));K=[K[0]*q,K[1]-(q-1)*1140*K[0]+Math.sin(n/3100)*3*nf,K[2]-(q-1)*308*K[0]]}
  yaz(dunya,'transform',kon(K[1],K[2],K[0]));
  const y=K[0]/M[0],m=ic?phone?sm(cl((y-.84)/.15)):sm(cl((y-.6)/.1)):1,ac=sm(cl((y-.66)/.27)),son_=cl((y-.93)/.07);if(ic){const uo=(1-sm(cl(phone?(y-.86)/.13:(y-.78)/.15))*(phone?hazir(masa,n):1)).toFixed(3);yaz(uzak,'opacity',uo);yaz(gokk,'opacity',uo);yaz(canli,'opacity',uo)}
  const mo=phone&&ic?m*hazir(masa,n):m;yaz(masa,'visibility',mo>0?'visible':'hidden');yaz(masa,'opacity',mo.toFixed(3));if(masaY){const o=ic?sm(cl((y-.55)/.25))*hazir(masaY,n):0;yaz(masaY,'opacity',o.toFixed(3));yaz(masaY,'visibility',o>0?'visible':'hidden')}
  if(!phone&&masa._ac!==ic){masa._ac=ic;masa.classList.toggle('acil',ic)}
  yaz(dunya,'--alt',(ic?son_:1).toFixed(3));
  if(!phone&&ic&&m>0){yaz(masa,'--mx',(650+460*ac+700*son_).toFixed(0));yaz(masa,'--my',(430+400*ac+400*son_).toFixed(0))}
  yaz(ustr,'visibility',v>2.15?'visible':'hidden');yaz(renk,'visibility',v>2.45?'visible':'hidden');
  const ilk=cl(1-v/.42);yaz(pg,'opacity',dik?'1':Math.max(ilk,sm(cl((v-1.45)/.6))*.75).toFixed(3));
  yaz(yazi,'opacity',ilk.toFixed(3));gizle(yazi,ilk<=0);const sz=Math.min(cl((v-2.12)/.26),cl((2.87-v)/.22)),s2=Math.min(cl((v-3.4)/.25),1);yaz(soz2,'opacity',s2.toFixed(3));yaz(soz2,'visibility',s2>0?'visible':'hidden');yaz(soz2,'transform',`translateY(${((1-sm(s2))*28).toFixed(1)}px)`);yaz(soz,'opacity',sz.toFixed(3));yaz(soz,'visibility',sz>0?'visible':'hidden');yaz(soz,'transform',`translateY(${((1-sm(sz))*28).toFixed(1)}px)`);
  isik.style.opacity=(g*cl(1-v*1.6)).toFixed(3);parla.style.opacity=g.toFixed(3);
}
function perdeTick(n,acik){
  const gor=acik&&ort[0]<1,oyna=gor&&sahneV<(phone?.25:2);
  if(oyna&&!calm&&vid.dataset.ad){if(vid.paused&&n>dene){dene=n+1500;vid.play().catch(()=>{})}}else if(!vid.paused)vid.pause();
  if(!gor)return;const t=vid.currentTime*7.5,i=Math.floor(t),a=ISIK[i%ISIK.length],b=ISIK[(i+1)%ISIK.length];
  const g=vid.paused?phone&&sahneV>=.2&&sahneV<1?perdeTick.g||0:0:perdeTick.g=a+(b-a)*(t-i);sahne(g,n)
}
addEventListener('pointerdown',()=>dene=0);

// ---- Salon: önce kaydırarak tur, sonra makete dokunarak masa seçimi ----
const salon=$('#salon'),st=$('#st'),pan=$('#pan'),panel=$('.panel'),tx=caps(salon,'.tx'),S={z:null,d:null,h:2};
const T=[[0,50,50,1],[1,50,50,1]];
let mp=0,cam=null,free=null;
const add=(cls,x,y,txt,label,fn)=>{const b=document.createElement('button');b.className=cls+' off';b.style.left=x+'%';b.style.top=y+'%';b.setAttribute('aria-label',label);if(cls==='dk'){const s=document.createElement('span');s.textContent=txt;b.append(s)}else b.textContent=txt;b.onclick=fn;pan.append(b);return b};
const zb=Object.entries(ZONES).map(([k,z])=>add('zn',...z.c,z.ad,z.ad+' bölümüne gir',()=>open(k)));
const db=Object.entries(DESKS).map(([n,q])=>{const b=add('dk',...q,n,ad(n),()=>{S.d=n;$('#msg').textContent='';show()});b.dataset.d=n;return b});
function open(k){S.z=k;S.d=null;S.y=scrollY;$('#msg').textContent='';show()}
// bölümden çıkış: Kuş bakışı düğmesi, makette boş bir yere dokunmak, Esc ya da kaydırmak
const bol=$('#bol'),bb=[...bol.querySelectorAll('[data-bol]')];bb.forEach(b=>b.onclick=()=>open(b.dataset.bol));
$('#back').onclick=()=>open(null);
st.addEventListener('click',e=>{if(free&&S.z&&!e.target.closest('button,.panel'))open(null)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&free&&S.z)open(null)});
addEventListener('scroll',()=>{if(free&&S.z&&Math.abs(scrollY-S.y)>(S.d?160:70))open(null)},{passive:true});
function show(){
  const z=S.z&&ZONES[S.z];panel.classList.toggle('off',!free);
  bol.hidden=!(z&&free);st.classList.toggle('ice',!!(z&&free));bb.forEach(b=>b.setAttribute('aria-pressed',b.dataset.bol===S.z));zb.forEach(b=>b.classList.toggle('off',!free||!!z));db.forEach(b=>{b.classList.toggle('off',!free||zoneOf(b.dataset.d)!==S.z);b.setAttribute('aria-pressed',b.dataset.d===S.d)});
  $('#pick').hidden=!S.d;$('#pt').textContent=S.d?ad(S.d):z?z.ad:'Nereye oturuyorsun?';
  const d=$('#pd');d.textContent=S.d?`${z.ad}, `:z?z.yazi+' ':'Makette bir bölüme dokun, içine gir ve masanı seç.';
  if(z&&z.tip){const b=document.createElement('b');b.textContent=S.d&&z.tip==='VIP'?`saati ${PRICE.VIP} TL`:`${z.tip}, saati ${PRICE[z.tip]} TL.`;d.append(b);if(!S.d)d.append(' Bir masaya dokun.')}
  if(S.d){$('#hr').textContent=S.h+' saat';$('#tot').textContent=S.h*PRICE[z.tip]+' TL'}
}
function salonTick(){
  if(ust[SV]>EH||ort[SV]===1)return;
  const f=U.p>=.992;if(f!==free){free=f;if(!f){S.z=S.d=null;$('#msg').textContent=''}show()}
  const W=st.clientWidth,H0=st.clientHeight,tall=W<H0*.95,ph=panel.offsetHeight+20+(S.z?bol.offsetHeight+8:0),top=64,H=H0-top-ph-CUB,A=1425/2400;
  const bw=tall?W*1.0:Math.min(W*.94,H0*.8/A),k=free&&S.z&&ZONES[S.z];let t;
  if(k)t=[...k.c,tall?k.dar:k.z];else{let i=1;while(i<T.length-1&&mp>T[i][0])i++;const a=T[i-1],b=T[i],q=sm(cl((mp-a[0])/(b[0]-a[0])));t=[1,2,3].map(j=>a[j]+(b[j]-a[j])*q);if(tall)t[2]=1+(t[2]-1)*1.3}
  const fit=!k&&!tall?Math.min(1,H/(bw*A)):1,near=cl((t[2]-1)/.8);
  const goal=[t[0],t[1],t[2]*fit,0,top+H/2];
  if(!free)cam=null;
  cam=cam&&!calm?cam.map((v,i)=>Math.abs(goal[i]-v)<.0005?goal[i]:v+(goal[i]-v)*.075):goal;
  const[x,y,z,ox,cy]=cam;pan.style.width=bw*z+'px';pan.style.transform=`translate(${W/2+ox-bw*z*x/100}px,${cy-bw*A*z*y/100}px)`;
}
$('#less').onclick=()=>{S.h=cl(S.h-1,1,12);show()};$('#more').onclick=()=>{S.h=cl(S.h+1,1,12);show()};
$('#go').onclick=()=>{
  const m=`Merhaba, ${ad(S.d)} için ${S.h} saatlik yer ayırtmak istiyorum. Tutar: ${$('#tot').textContent}.`;
  window.open(`https://wa.me/${VERI.wa}?text=${encodeURIComponent(m)}`,'_blank','noopener');
  $('#msg').textContent='WhatsApp açıldı. Mesajı gönder, masan boşsa ayıralım.';
};
$$('[data-pick]').forEach(a=>a.onclick=e=>{e.preventDefault();e.stopPropagation();if(sayfa!=='ana'){history.pushState(null,'','#ana');goster('ana');yerlestir();boyOlc()}menu(false);mp=1;free=true;U.p=1;scrollTo(0,yer(salon)+(salon.offsetHeight-EH)*.95);open(a.dataset.pick||null)});

// ---- Sayfalar: #ana, #oyunlar, #hakkimizda, #fiyatlar, #iletisim ----
const SAYFA=['ana','oyunlar','yemek','hakkimizda','fiyatlar','iletisim'],px=$$('[data-px]');let sayfa='';
function menu(a){document.body.classList.toggle('acik',a);$('#menu').setAttribute('aria-expanded',a);$('#menu').textContent=a?'Kapat':'Menü'}
$('#menu').onclick=()=>menu(!document.body.classList.contains('acik'));
function goster(h){
  if(h==='ana')filmBasla();sayfa=h;SAYFA.forEach(k=>$('#v-'+k).hidden=k!==h);menu(false);
  $$('nav a:not(.cta)').forEach(a=>a.getAttribute('href')==='#'+h?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
}
// oyunlardan geri tuşuyla dönünce okçunun yanına döner, menüden gelince sayfanın başına
function yol(){const h=location.hash.slice(1),k=SAYFA.includes(h)?h:'ana';goster(k);yerlestir();scrollTo(0,k==='ana'?OK.don:0);if(k==='ana')OK.don=0;if(k==='oyunlar')oyBoy();boyOlc()}
// ---- Oyunlar sayfası: üstüne gelinen ya da dokunulan kare açılır ----
const oya=$$('#oyl article');function oyBoy(){oya.forEach(a=>a.style.setProperty('--l',a.querySelector('ul').offsetHeight+'px'))}
const oyAc=a=>{oya.forEach(e=>{const v=e===a;e.classList.toggle('ac',v);e.querySelector('button').setAttribute('aria-expanded',v)});setTimeout(oyBoy,20)};
oya.forEach(a=>{a.onpointerenter=e=>{if(e.pointerType==='mouse'&&innerWidth>innerHeight)oyAc(a)};a.querySelector('button').onclick=()=>oyAc(a);a.querySelector('button').onfocus=e=>{if(e.target.matches(':focus-visible'))oyAc(a)}});
addEventListener('resize',oyBoy);
// pencere boyu değişince aynı bölümde kal
// ---- Sokak: şimşekten sonra adam kaydırdıkça dükkana yürür, içeri girer; kamera tabelaya kalkar, tabela sayfanın altındaki tabela olur ----
const simsek=$('#simsek'),ksah=$('#ksah'),sokilk=$('#sokilk'),sok=$('#sok'),sg=sok.getContext('2d',{alpha:false}),kyag=$('#kyag'),kgol=$('#kgol'),kson=$('#kson'),altb=$('#alt'),altl=$('#alt .lg img'),altk=$('#alt .al'),su=islakZemin(altb,DOSYA+'gold-isik.webp',DOSYA+'logo-isik.svg',DOSYA+'yazi-yazilim.svg'),CAK=.12,SBIT=3.45,KD={v:null,son:'',b:[],im:[],bekle:new Set(),basla:false,canli:false,p:-1};
const sokIndir=()=>{if(!KD.basla){KD.basla=true;fetch(`${DOSYA}${SAD}-son.webp`).then(r=>r.ok&&r.blob()).then(b=>{if(b)KD.b[SN-1]=b},()=>{})}paket(SAD,SN,KD.b)};
const skAc=i=>{if(i<0||i>=SN||KD.im[i]||!KD.b[i]||KD.bekle.has(i))return;KD.bekle.add(i);createImageBitmap(KD.b[i]).then(m=>{KD.bekle.delete(i);if(KD.canli)KD.im[i]=m;else m.close()},()=>KD.bekle.delete(i))};
// dar ekranda kadrajın ortası: önce adam ile kapı, sonra kapı, en sonda tabeladaki logo
const lcx=(LOG[0][0]+LOG[1][0])/2,KDR=[[0,.565],[60,.55],[120,.52],[178,.49],[225,lcx]],kadraj=x=>{let i=1;while(i<KDR.length-1&&x>KDR[i][0])i++;const[a,A]=KDR[i-1],[b,B]=KDR[i];return A+(B-A)*sm(cl((x-a)/(b-a)))};
// son geçiş: kamera tabelaya yaklaşır, tabeladaki logo footer'daki logonun tam üstüne oturur
function logoyaCiz(im,sol,X,Y,w,y,p,r){
  const b=altl.getBoundingClientRect(),L=LOG.map(([u,v])=>[u*w,v*y]),e1=[L[1][0]-L[0][0],L[1][1]-L[0][1]],e2=[L[3][0]-L[0][0],L[3][1]-L[0][1]],det=e1[0]*e2[1]-e2[0]*e1[1],
    A=b.width*e2[1]/det,C=-b.width*e2[0]/det,B=-b.height*e1[1]/det,D=b.height*e1[0]/det,E=b.left-A*L[0][0]-C*L[0][1],F=b.top-B*L[0][0]-D*L[0][1],
    t=sm(cl(p/.6)),m=b.width/e1[0],k=(m**t-1)/(m-1),k_=(s,h)=>(s+(h-s)*k)*r;
  sg.setTransform(k_(1,A),k_(0,B),k_(0,C),k_(1,D),k_(X,E),k_(Y,F));sol<0?sg.drawImage(im,0,0,w,y):sg.drawImage(im,sol*w,0,KT.en*w,y);sg.setTransform(1,0,0,1,0,0)
}
function altBirak(){if(KD.p===-1)return;KD.p=-1;for(const k of['opacity','pointerEvents'])yaz(altb,k,'');yaz(altk,'opacity','');altb.classList.remove('film');su.dur=false;if(sayfa!=='ana')su.yazi=true;if(sayfa==='ana')document.body.classList.remove('altta')}
function kapiTick(){
  const H=EH,gor=ust[KP]<-H*CAK;if(ust[KP]<H*3.5&&!calm)sokIndir();
  kyag.classList.toggle('ac',gor&&ust[KP]>-H*(SBIT+1.2));ksah.classList.toggle('var',gor);
  if(ust[KP]>H*.6){KD.v=null;if(KD.canli){KD.canli=false;KD.im.forEach(m=>m?.close());KD.im=[];KD.son=''}altBirak();return}
  KD.canli=!calm;const h=-ust[KP]/H;KD.v=KD.v===null||calm||Math.abs(h-KD.v)>1?h:KD.v+(h-KD.v)*(1-Math.exp(-dt_/.1));
  const v=KD.v,W=ksah.clientWidth,Hs=ksah.clientHeight,f=calm?0:cl((v-CAK)/(SBIT-CAK)),x=f*(SN-1),c=Math.round(x),p=calm?0:cl(v-SBIT);
  if(!calm){
    if(f>.5)skAc(SN-1);
    const on=phone?10:16,sy=seyrek(KD,x);KD.im.forEach((m,i)=>{if(m&&i%16&&i!==SN-1&&Math.abs(i-c)>(on+5)*sy){m.close();delete KD.im[i]}});
    for(let d=0;d<=on&&KD.bekle.size<5;d++){const g=Math.round(c/sy)*sy;skAc(g+d*sy);skAc(g-d*sy)}
    if(!KD.bekle.size){skAc(SN-1);for(let i=0;i<SN;i+=16)if(KD.b[i]&&!KD.im[i]){skAc(i);break}}
  }
  // görüntünün yeri: geniş ekranda bütün sayfa, dar ekranda üst kısım
  const dik=W<Hs,ih=dik?Hs*.64:Hs,w=Math.max(phone?W/KT.en:W,ih*16/9),y=w*9/16,X=dik?cl(W/2-kadraj(x)*w,W-w,0):(W-w)/2,Y=-(y-ih)*(.2+.16*sm(cl((f-.55)/.45)));
  yaz(sokilk,'width',w.toFixed(1)+'px');yaz(sokilk,'transform',`translate(${X.toFixed(1)}px,${Y.toFixed(1)}px)`);
  const a=calm?-1:enYakin(KD.im,c,SN),kT=phone?KT:null;
  yaz(sok,'visibility',a<0?'hidden':'visible');
  // sayfanın altı yerinde belirir: tabeladaki logo büyüyüp footer'ın logosu olur, sonra yansıması ve linkler gelir
  if(!calm){KD.p=p;altb.classList.add('film');su.dur=p<.4;if(p>=.4)su.yak();if(p>.8)su.yazi=true;else if(p<.62)su.yazi=false;yaz(altb,'opacity',sm(cl((p-.56)/.22)).toFixed(3));yaz(altk,'opacity',sm(cl((p-.76)/.18)).toFixed(3));yaz(altb,'pointerEvents',p>.8?'auto':'none');document.body.classList.toggle('altta',p>.45)}
  if(a>=0){
    const r=Math.min(devicePixelRatio||1,Math.max(1,1280/w*1.25)),cw=Math.round(W*r),ch=Math.round(Hs*r),key=[a,cw,ch,Math.round(p*2000),Math.round(X*2),Math.round(Y*2)].join();
    if(KD.son!==key){KD.son=key;if(sok.width!==cw||sok.height!==ch){sok.width=cw;sok.height=ch}
      if(dik||p>0){sg.fillStyle='#000';sg.fillRect(0,0,cw,ch)}
      if(p>0)logoyaCiz(KD.im[a],kT?kT.sol[a]:-1,X,Y,w,y,p,r);else kareCiz(sg,KD.im[a],kT,a,X,Y,w,y,r,W);
      if(p>.3){sg.fillStyle=`rgba(0,0,0,${(.3*sm(cl((p-.3)/.35))).toFixed(3)})`;sg.fillRect(0,0,cw,ch)}
      if(dik){const e=ih*r,g=sg.createLinearGradient(0,e-ih*.24*r,0,e);g.addColorStop(0,'transparent');g.addColorStop(1,'#000');sg.fillStyle=g;sg.fillRect(0,e-ih*.24*r,cw,ch)}
    }
  }
  yaz(kyag,'opacity',(.55*(1-cl(p*1.6))).toFixed(3));
  const z=120,gir=cl((x-22)/16),n=calm?+(v>.3):Math.min(gir,dik?cl((.52-p)/.14):cl((z+9-x)/9)),g=calm?.9:Math.min(gir,.45+.55*cl((x-40)/60),cl((z+30-x)/20));
  yaz(kgol,'opacity',(dik?Math.max(n,calm?0:.35*(1-p)):g).toFixed(3));
  yaz(kson,'opacity',n.toFixed(3));yaz(kson,'visibility',n>0?'visible':'hidden');yaz(kson,'pointerEvents',n>.5?'auto':'none');yaz(kson,'transform',calm?'':`translateY(${((1-sm(cl((x-22)/40)))*36-(dik?sm(cl((p-.38)/.14)):sm(cl((x-z)/9)))*30).toFixed(1)}px)`);
}
let boyH=0;const boyOlc=()=>{boyH=sayfa==='ana'?$('#v-ana').offsetHeight:0};
addEventListener('resize',()=>{const h=$('#v-ana').offsetHeight;if(sayfa==='ana'&&boyH&&h&&Math.abs(h-boyH)>4&&scrollY>0)scrollTo(0,scrollY*h/boyH);boyOlc()});
addEventListener('hashchange',yol);
$$('a[href^="#"]:not([data-pick]):not([data-ye])').forEach(a=>a.addEventListener('click',()=>{OK.don=0;if(a.getAttribute('href').slice(1)===sayfa){menu(false);scrollTo({top:0,behavior:calm?'auto':'smooth'})}}));

function tick(n=0){
  dt_=cl((n-son)/1000,.001,.05);son=n;
  if(sayfa==='ana')katTick();perdeTick(n,sayfa==='ana');
  if(sayfa==='ana'){vipTick(n);goldTick(n);ucusTick();inisTick();salonTick();oyunTick();mutfakTick(n);kapiTick()}else{vv.pause();gv.pause();altBirak()}
  const sari=sayfa==='ana'?U.p>.43&&(ust[OY]>EH*-.12||I.film&&I.p<.36):sayfa==='fiyatlar'?$('.fust').getBoundingClientRect().bottom>40:sayfa==='hakkimizda'&&(r=>r.top<-60&&r.bottom>150)($('.plan').getBoundingClientRect());if(document.body._sari!==sari){document.body._sari=sari;document.body.classList.toggle('sarida',sari)}
  const H=EH;if(!calm)px.forEach(m=>{const r=m.parentNode.getBoundingClientRect();if(r.height&&r.top<H&&r.bottom>0)m.style.transform=`translateY(${cl((r.top+r.height/2-H/2)/H,-1,1)*-5}%)`});
  requestAnimationFrame(tick);
}
yol();yerlestir();show();tick();
// ---- Üst menü ve tabela: aşağı inerken menü yazıları çekilir, yukarı çıkınca gelir; en altta tabela yanar ----
{const alt=$('#alt');let son_=scrollY,yon=0;
addEventListener('scroll',()=>{const y=Math.max(0,scrollY),d=y-son_;son_=y;yon=Math.sign(d)===Math.sign(yon)?yon+d:d;
  if(y<80||yon<-24)document.body.classList.remove('asagi');else if(yon>24)document.body.classList.add('asagi')},{passive:true});
new IntersectionObserver(([e])=>alt.classList.toggle('yan',e.isIntersecting),{rootMargin:'0px 0px -22% 0px'}).observe(alt);
new IntersectionObserver(([e])=>{if(!altb.classList.contains('film'))document.body.classList.toggle('altta',e.isIntersecting)},{rootMargin:'0px 0px -45% 0px'}).observe(alt)}
