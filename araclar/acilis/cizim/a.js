// Telefonda açılış uçuşu: taş kapıdan adalara, adalardan masaya, masadan kasaya. Hepsi TEK tuvale çizilir (maket gibi).
// Üst üste binen büyük katmanlar telefonun belleğini doldurup kastırıyordu; burada sayfada başka katman büyümez.
// Dururken arkada video döner; kaydırma başlayınca videonun o anki karesi alınır, tuval oradan devam eder.
// Resimler: araclar/acilis (dünya koordinatı 1672x941, masa koordinatı 1666x941)
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sm=x=>x*x*(3-2*x);
const ON={dunya:'UklGRnQCAABXRUJQVlA4IGgCAAAwDACdASpIACkAPt1WpE0opCMiLvks+RAbiWgAz9OIhK6z/JovutiTYddj/Ep4FGXX1ATl+grPQlxfvAuusX04mkMbryRZwhhSZgD+9t9PaPb8mky7hGCHINvReKZ2ugPubLFFmBC7STgAAP777t+NAoz3GyHgdX15/fMVyBc8c5pZS2FxHwk1gdD+xgV0afnwbGLMSPDJcPDHCQLrqgQRF/l2eKnWzb4pBUgss7Kq8oVeQ738QBso2sF5aBtERtz2yL1FPX9mOSJOZ/rdFr41Uny39pf4V41/Yi6vIxDcU5T5+rgVq7ALNHzcFzD+DfsdFE2cgltTJYAnKa0bad0tj41GCZkFmcpA4soSSB5X59UJSve3XrpKvAHq26X5UQyXmhjz8XGY6p5hyP5cVtU9o5UrBgV2nFfrQZ6zQc+uhwq1CxTAjYQ19V0es/CXr0ZoYlNkl1V/mX7tmUI88kClgQxYIOrqbduoTgnf6sLAQKvx7sj9B+cZVTnnVlHVf1uWMjAczzFKtr0R1QvT4kqCnz1/yzOX7oObFyDrKdYmEpkqnebHKZd2dBs4O62wjw2TLZXEZ2pakAHsukLhNQChqthbxrzWVNX7jNQigbDuGrmyhdi45sCw1Dc2KUDbiGHd0Xn3Suwx1DGn3kfb/jI1AfPab5UihiNl1k/vvs3+Nt3lbIt7qLbUnEf8CTv6X9YqufDan4/AlIJbQnxfBFFad5nRkoHzV3LnD886Cn0Rb4QWHegNvT5Wx2o0OZGyk1nBvORiIWLvpdoGxAx670bkoa+WUhBLTvP4VSrkH6QO+B8tfxDRlfAA',masa:'UklGRvIBAABXRUJQVlA4IOYBAAAQCwCdASosADAAPu1qq06ppiQiKrVdUTAdiWwAnTL7RyAxuwnH/VRnAPOw0yvein3kYhZiksFJCPi+pWUCWTk7MF63WGbkZuyWOEMafwHGtpe3cyuyuGjZSSM5YvjW59QAAP7sWiR1d8BfceBRmBZV9lmIhJVKzONi9jm6i7ODM9Rw2+RjlMLrVnlQ763DfOe70AtE3QYApD5BU0usODH8G6B8ZJeXW0IAKD1GOQesHHCH16u++60LSZPdE9+OuTWCUJGaIq1AotkaWd4pa/SOMCtElQJqEHDBdPgQLaQXu38/TchfrvrAt8BNAv4e7kmwhE9AKWPlEmfiZOc8u8xVJpoaSvnoELS6chHB9gx/n/lfzgYk9JiOq1CtSJuHG7UzHZlEnIwqdF4WEp/Crkev7inxL0MoadqE5CGXGlizVwXMxIX3/krnCoYmoTCPwedshADzGKjr2u+CMqVFfb1GXB1Ya0dGnvI9t/yKXR9R5STMBTLDx0Af9KJ2lL4+Qp9sK/3JVxJbCAp7ya3h6sPitP2KABzwDQIAL7X5dOsHt/32aNIxLuNodgS+fVNDKB2AXM/TGgrV/qjgAo5ijoQS4X/imWCni2D8bhcIe9sBldu1MUIP3yCO+DmdsG6saz4zIN3wAAA=',ust:'UklGRqABAABXRUJQVlA4IJQBAAAwCQCdASosADAAPu1urlAppqQipzgMkTAdiWwAuzOJxxWt5ZygQMGvx+w5rTPRqxNoJThm3prBNYGnl1vvNCVXcJcQjgi6S2ypsUzvjQx0mXEAAP79ADmYpAv+/nm5rcJ5aPEMfT4/wZdFNqPFJsxxJeU6laLGM/N+fwOXDpxrLfAPceYOmkpglUgNiPoS6I5cWd1UTdIWkZ8dOk+Psl1y4HtOJq4tX9wFhNNaxe66P0fMT1F6ZlM9O93NibFtdjPXWS37wkcBSnio/2F0SEhhBHo3sSDl4kILFDr9gEdFsZuZgRr43XMOZ82YvJ0mRcZAdQVH4cwGujD3zkR3ePDD+IjRc58O5TqbFjzt+DGBnyTPa86vSSxFSYQ27rvZ8YdzneTTEz4FgSAeIYGyT/ZBHWAbHok3g50XFQsQbLo6rWUt5IETM5S3EaOY3hOev6QJBOccGu9yDrgSJoV6I61eKmqd4JIzsjwTMHhrXfQjRfes8TUmKMiS0rZa2Ojpr7BR4oeR/uQSU/gpwlVB79/ckcAAAA=='}; // küçük bulanık ön resimler
export function acilisTel({perde,vid,ilk,DOSYA,ORAN,KAPI}){
  const c=document.createElement('canvas'),g=c.getContext('2d',{alpha:false});c.setAttribute('aria-hidden','true');c.style.cssText='position:absolute;left:0;top:0;width:100%;height:573.95px;visibility:hidden';perde.querySelector('#perdegolge').before(c);
  const R={},on={};for(const k in ON){const i=new Image();i.src='data:image/webp;base64,'+ON[k];i.decode?.().then(()=>on[k]=i,()=>{})}
  let say=0,anahtar='',kare=null,W=0,H=0,r=1;
  const al=async(k,ad,en)=>{const b=await(await fetch(DOSYA+ad+'.webp')).blob();let i;
    if(self.createImageBitmap)i=await createImageBitmap(b);else{i=new Image();i.src=URL.createObjectURL(b);await i.decode()}
    if(en&&i.width>en){const t=document.createElement('canvas');t.width=en;t.height=Math.round(en*i.height/i.width);t.getContext('2d').drawImage(i,0,0,t.width,t.height);i.close?.();i=t}
    R[k]={i,t:performance.now()};say++};
  // önce en gerekliler, ikişer ikişer iner; biri inmezse bir kez daha denenir
  const yukle=async()=>{const S=[['A','dunya-tel'],['M','masa-tel'],['Y','masa-yumusak'],['T','kapi-tas-tel'],['L','adalar-logo'],['B0','masa-uzak0'],['B1','masa-uzak1'],['B2','masa-uzak2'],['B3','masa-uzak3'],['U','ust-tel'],['N','renk']],
    is=async()=>{for(let q;q=S.shift();)try{await al(...q)}catch(e){try{await new Promise(o=>setTimeout(o,800));await al(...q)}catch(e){}}};await Promise.all([is(),is()])};
  const hz=(k,n)=>R[k]?cl(1e9):0;
  // k resmini (x,y,w,h) yerine o saydamlıkla çizer
  const koy=(k,x,y,w,h,o,n)=>{o*=hz(k,n);if(o>.003){g.globalAlpha=o;g.drawImage(R[k].i,x,y,w,h)}};
  return{yukle,gizle(){if(kare){kare=null;c.style.visibility='hidden';anahtar=''}return false},
    // s: sahne() içindeki kamera değerleri
    ciz(s){
      const{v,n,ic,a,b,px,py,b0,z,K,M}=s,w=perde.clientWidth,h=perde.clientHeight;
      if(!kare)kare={};if(self.KARE){kare=self.KARE;kare.ok=1}else if(0){kare=document.createElement('canvas');const src=vid.readyState>1&&vid.classList.contains('hazir')?vid:ilk.complete&&ilk.naturalWidth?ilk:null;if(src){kare.width=704;kare.height=798;const q=kare.getContext('2d');
        // dar film karenin yalnız ortası (775..1605); geniş film ise oradan kesilir
        const sw=src.videoWidth||src.naturalWidth,sh=src.videoHeight||src.naturalHeight,dar=sw/sh<1.2;q.drawImage(src,dar?0:sw*775/1672,0,dar?sw:sw*830/1672,sh,0,0,704,798);kare.ok=1}}
      if(w!==W||h!==H||!c.width){W=w;H=h;r=720/390;c.width=Math.round(w*r);c.height=Math.round(h*.68*r);anahtar=''}
      const renk=v>2.45?(t=>t<.18?0:t<.48?sm((t-.18)/.3):t<.68?1:1-sm((t-.68)/.32))((n/9000)%1):0,yeni=true,k=[v.toFixed(4),say,Math.round(renk*20)].join();
      if(k!==anahtar||yeni){anahtar=k;
        g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.fillStyle='#07060c';g.fillRect(0,0,c.width,c.height);
        const y=K[0]/M[0];
        if(ic){
          const uo=1-sm(cl((y-.86)/.13))*hz('M',n),n_=cl((v-.03)/.2),D=()=>g.setTransform(a*r,0,0,b*r,(px-1187.7*a)*r,(py-421.5*b)*r);D();
          if(uo>0){
            if(n_*hz('A',n)<1){g.globalAlpha=uo;if(kare.ok)g.drawImage(kare,775,0,830,941);else if(on.dunya)g.drawImage(on.dunya,0,0,1672,941)}
            koy('A',700,0,980,941,n_*uo,n);const e=3*sm(cl((a*ORAN/M[0]-.34)/.26));
            // bükülme adımları: altta kalan görünmüyorsa çizilmez
            for(let i=0;i<4;i++){const o=i?cl(e-i+1):n_,ust=i<3?cl(e-i)*hz('B'+(i+1),n):0;if(ust<1)koy('B'+i,940,290,500,360,o*uo,n)}
            koy('L',1010,170,340,150,uo,n)}
          // taş kapı önümüzden geçer
          const kz=z/KAPI;if(kz<.86){const f=b0/(1-kz);g.setTransform(f*r,0,0,f*r,(px-1187.7*f)*r,(py-421.5*f)*r);koy('T',775,0,830,941,Math.min(cl((v-.02)/.08),cl((.86-kz)/.1)),n)}
        }
        g.setTransform(K[0]*r,0,0,K[0]*r,K[1]*r,K[2]*r);
        const m=ic?sm(cl((y-.84)/.15)):1;
        if(ic&&m<1)koy('Y',430,0,1236,941,sm(cl((y-.55)/.25)),n);
        if(!ic&&hz('M',n)<1&&on.masa){g.globalAlpha=1;g.drawImage(on.masa,700,0,860,941)}
        koy('M',700,0,860,941,m,n);
        if(v>2.15){if(hz('U',n)<1&&on.ust){g.globalAlpha=1;g.drawImage(on.ust,700,-899,860,941)}koy('U',700,-899,860,941,1,n);if(renk)koy('N',840,-609,580,570,renk,n)}
        const alt=ic?cl((y-.93)/.07):1;if(alt>0){const q=g.createLinearGradient(0,944,0,780);q.addColorStop(0,'#07060c');q.addColorStop(.06,'#07060c');q.addColorStop(1,'rgba(7,6,12,0)');g.globalAlpha=alt;g.fillStyle=q;g.fillRect(700,780,860,164.5)}
      }
      if(c.style.visibility!=='visible')c.style.visibility='visible';return true}}
}
