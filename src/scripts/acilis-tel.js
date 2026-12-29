// Telefonda açılış: kaydırmayla kare kare çizilmez, hazır filmler oynar (telefon ne kadar yavaş olursa olsun akıcı kalsın diye).
// 0 = kapı (döner film), 1 = kapıdan masaya uçuş, 2 = masadan kasaya çıkış, 3 = kasanın ışıkları (döner film)
// İlk kaydırmada 1, biraz daha aşağıda 2 oynar; yukarı çıkınca önceki sahneye yumuşakça döner. Filmler: araclar/acilis (ren.py)
export function acilisTel({kutu,dongu,yazi,DOSYA,calm}){
  const ek=(t,o)=>{const e=document.createElement(t);Object.assign(e,o);e.className='tk';kutu.append(e);return e},film=()=>{const v=ek('video',{muted:true,playsInline:true,preload:'auto'});v.setAttribute('playsinline','');v.setAttribute('muted','');v.setAttribute('aria-hidden','true');v.tabIndex=-1;return v};
  // k: son kareler (film oynayamazsa onlar görünür), f: filmler
  const k=[null],f=[dongu];for(const n of[1,2]){k[n]=ek('img',{alt:''});f[n]=film()}f[3]=film();f[3].loop=true;
  const hazir=[false,false,false,false],ac=(e,v)=>e.style.opacity=v?1:0,oyna=v=>{const p=v.play();return p||Promise.resolve()};
  let s=0,hedef=0,oynuyor=0,gor=false,sira=0,bek=0;
  // yazılar: sahneye varınca belirir, yola çıkınca kaybolur
  const yaz=n=>yazi.forEach((e,i)=>{e.style.opacity=i===n?1:0;e.style.visibility=i===n?'visible':'hidden'});
  const vardi=n=>{s=n;oynuyor=0;yaz(n);if(n===2&&gor&&!calm&&hazir[3]){f[3].currentTime=0;oyna(f[3]).then(()=>{if(s===2)ac(f[3],1)},()=>{})}ilerle()};
  // film yoksa ya da tarayıcı izin vermezse sahne yumuşak geçişle değişir
  const duz=n=>{ac(k[n],1);sira++;const b=sira;yaz(-1);oynuyor=n;setTimeout(()=>{if(b===sira)vardi(n)},260)};
  function git(n){
    if(calm||!hazir[n]){if(!bek)bek=performance.now();if((calm||performance.now()-bek>900||hedef>n)&&k[n].complete&&k[n].naturalWidth)duz(n);return}
    bek=0;const v=f[n],b=++sira;oynuyor=n;yaz(-1);v.playbackRate=hedef>n?1.6:1;try{v.currentTime=0}catch(e){}
    const goster=()=>{if(b===sira)ac(v,1)};v.requestVideoFrameCallback?v.requestVideoFrameCallback(goster):v.addEventListener('timeupdate',goster,{once:true});
    const sure=(v.duration||2)*1000;v.onended=()=>{if(b===sira){goster();vardi(n)}};
    oyna(v).then(()=>{setTimeout(()=>{if(b===sira&&oynuyor===n)yaz(n)},sure*.72);setTimeout(()=>{if(b===sira&&oynuyor===n){v.pause();duz(n)}},sure+900)},()=>{if(b===sira)duz(n)})
  }
  function geri(){ // yukarı kaydırınca hedef sahnenin üstündeki her şey söner
    sira++;oynuyor=0;bek=0;for(let n=3;n>hedef;n--){const v=f[n],r=k[n];if(v){v.pause();ac(v,0)}if(r)ac(r,0)}
    // hedef sahnenin filmi yarıda kaldıysa son karesi görünsün
    if(hedef)ac(k[hedef],1);s=hedef;yaz(s)}
  function ilerle(){if(oynuyor?hedef<oynuyor:hedef<s)geri();else if(!oynuyor&&hedef>s)git(s+1)}
  // filmi bütün indirir; tarayıcı bu yolu kabul etmezse doğrudan adresinden açar. İkisi de olmazsa son kareyle geçilir
  const ac_=(v,u)=>new Promise(o=>{const b=x=>{v.removeEventListener('error',h);o(x)},h=()=>b(false);v.addEventListener('error',h);v.addEventListener('loadedmetadata',()=>b(true),{once:true});setTimeout(()=>b(!v.error),4000);v.src=u;v.load()});
  const indir=async n=>{const u=`${DOSYA}acilis-tel-${n}.mp4`;for(let i=0;i<2;i++)try{const y=await fetch(u);if(!y.ok)throw 0;const b=URL.createObjectURL(new Blob([await y.arrayBuffer()],{type:'video/mp4'}));hazir[n]=await ac_(f[n],b)||await ac_(f[n],u);return}catch(e){await new Promise(o=>setTimeout(o,700))}};
  yaz(0);
  return{
    // önce kapının resmi, sonra son kareler, uçuş filmi, döner filmler
    async yukle(){const ilk=kutu.querySelector('#ilk');if(ilk&&!ilk.complete)await Promise.race([new Promise(o=>{ilk.onload=ilk.onerror=o}),new Promise(o=>setTimeout(o,2500))]);
      await Promise.all([1,2].map(n=>{k[n].src=`${DOSYA}acilis-tel-${n}.webp`;return k[n].decode().catch(()=>{})}));if(calm)return;for(const n of[1,0,2,3])await indir(n)},
    // h: açılışta kaç ekran boyu kaydırıldı
    tik(h,g){
      if(g!==gor){gor=g;if(!g){dongu.pause();f[3].pause()}else if(s===2&&hazir[3]&&!calm)oyna(f[3]).catch(()=>{})}
      if(!g)return;hedef=h>(hedef>1?.68:.85)?2:h>(hedef>0?.03:.06)?1:0;ilerle();
      if(s===0&&!oynuyor&&!calm){if(hazir[0]&&dongu.paused&&performance.now()>(dongu.dene||0)){dongu.dene=performance.now()+1200;oyna(dongu).then(()=>ac(dongu,1),()=>{})}}else if(s>0&&!dongu.paused)dongu.pause()
    }}
}
