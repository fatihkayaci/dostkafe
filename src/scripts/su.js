// Yansıma sudaki yazıya dönüşür: üstte DOST, suda YAZILIM (kol.yazi true olunca). Sudaki yazı okunsun diye düz durur.
// Islak zemin: üstteki sahneyi (salon ışıkları + yanan logo) canlı yansıtır. index.astro'daki #alt için; ana sayfada ışığı filmin sonu yakar (yak), öbür sayfalarda görününce titreyerek yanar
const VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const FS=`precision highp float;uniform sampler2D S;uniform vec2 R;uniform float H,t,px,K;uniform vec4 D[14];
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n(p);p=p*2.03+17.;a*=.5;}return s;}
void main(){vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);
 if(p.y<H){gl_FragColor=vec4(texture2D(S,vec2(p.x/R.x,min(p.y/H,.997)*.5)).rgb,1.);return;}
 float L=R.y-H,d=(p.y-H)/L,z=1./(d+.16);vec2 w=vec2((p.x-.5*R.x)/L*z,z*2.4);
 float su=smoothstep(.30,.62,fbm(w*vec2(.5,.7)+3.7));                       // 1: su birikintisi, 0: ıslak asfalt
 vec2 e=vec2(.05,0.),q=w*vec2(1.1,2.1)+vec2(t*.10,-t*.24);float a0=fbm(q);vec2 N=vec2(fbm(q+e.xy)-a0,fbm(q+e.yx)-a0)*7.;
 float hal=0.;for(int i=0;i<14;i++){float y=t-D[i].z;if(y<0.||y>2.4)continue;vec2 c=(w-D[i].xy)*vec2(1.,.8);float r=length(c)+1e-4,o=r-y*.62*D[i].w;float g=sin(o*46.)*exp(-o*o*90.)*(1.-y/2.4)/(1.+y*1.2);N+=c/r*g*1.5;hal+=abs(g);}
 // dönüşüm ortadan dışa doğru yayılan bir dalgayla olur
 float dm=K*1.9-abs(p.x/R.x-.5)*1.3-.45*fbm(w*vec2(2.2,3.))-.1,kk=smoothstep(0.,.22,dm),cal=kk*(1.-smoothstep(.22,.75,dm))+4.*kk*(1.-kk);N*=(1.+2.2*cal)*mix(1.,.72,kk);
 float m=(.35+1.5*d)*px;vec2 b=vec2(p.x+N.x*15.*m,H-(p.y-H)*1.02+N.y*22.*m);
 float puru=mix(1.,.38,su)*mix(1.,.42,kk),boy=(7.+150.*d)*puru*px,en=(1.5+11.*d)*puru*px,j=h(floor(p/px)+.5);vec3 c=vec3(0.);float T=0.;
 for(int i=0;i<18;i++){float k=(float(i)+j)/18.*2.-1.,g=exp(-k*k*2.6),s=fract(float(i)*.618+j)*2.-1.;vec2 u=b+vec2(s*en,k*boy);float v=u.y/H;
  c+=texture2D(S,vec2(clamp(u.x/R.x,.001,.999),clamp(v,.004,.996)*.5+(fract(j*7.3+float(i)*.381)<kk?.5:0.))).rgb*g*smoothstep(-.3,.08,v);T+=g;}
 c/=T;float tane=n(w*vec2(120.,84.)),iri=n(w*vec2(26.,20.));
 vec3 ilik=vec3(1.,.93,.8);c=c*mix(vec3(1.),ilik,.75);float par=max(c.r,max(c.g,c.b));c*=mix(.74,.95,kk);
 c*=mix(.62+.42*tane*iri,1.,su)*mix(1.04,.26,smoothstep(.12+.14*kk,.74+.1*kk,d));
 c+=c*pow(tane,12.)*(1.-su)*.6;c+=vec3(.75,.66,.5)*hal*.1*(.35+su);c+=vec3(.010,.012,.018)*(1.+tane);
 c*=smoothstep(0.,.012,d)*.35+.65;gl_FragColor=vec4(c,1.);}`;
export function islakZemin(f,arkaSrc,logoSrc,yaziSrc){
  const kol={dur:false,yazi:false,yak(){}},calm=matchMedia('(prefers-reduced-motion:reduce)').matches,cv=f.querySelector('canvas'),lg=f.querySelector('.lg img'),al=f.querySelector('.al'),gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'high-performance'});if(!gl)return kol;
  const pr=gl.createProgram();for(const[k,s]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const o=gl.createShader(k);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)){console.error(gl.getShaderInfoLog(o));return kol}gl.attachShader(pr,o)}
  gl.linkProgram(pr);gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const at=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(at);gl.vertexAttribPointer(at,2,gl.FLOAT,false,0,0);
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());for(const[k,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v);
  const U=k=>gl.getUniformLocation(pr,k),u={R:U('R'),H:U('H'),t:U('t'),px:U('px'),K:U('K'),D:U('D')},D=new Float32Array(56).fill(-9),s=document.createElement('canvas'),x=s.getContext('2d');
  let W,Hh,Y,q=1,gor=false,yan=calm?0:-1,k=0,son=0,ort=0,olc=1,K=0;
  const arka=new Image(),logo=new Image(),yazi=new Image(),bul=document.createElement('canvas');
  // sahne: bulanık salon ışıkları, önünde yanan logo (p: logonun ışığı 0–1)
  const sahne=p=>{const w=s.width=Math.round(W*q),h=Math.max(1,Math.round(Y*q)),b=f.getBoundingClientRect(),r=lg.getBoundingClientRect();
    s.height=h*2;x.fillStyle='#000';x.fillRect(0,0,w,h);const o=Math.max(w/bul.width,h*1.12/bul.height),bw=bul.width*o,bh=bul.height*o;x.globalAlpha=.25+.75*p;x.drawImage(bul,(w-bw)*.5,(h-bh)*.32,bw,bh);x.globalAlpha=1;
    let g=x.createLinearGradient(0,h*.55,0,h);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.6)');x.fillStyle=g;x.fillRect(0,0,w,h);
    // alt yarı: suda görünecek sahne. Aynı ışıklar, logonun yerinde YAZILIM; su ters çevirdiği için baş aşağı çizilir
    x.drawImage(s,0,0,w,h,0,h,w,h);
    const a=[(r.left-b.left)*q,(r.top-b.top)*q,r.width*q,r.height*q];x.globalAlpha=p;for(const[c,z]of[['rgba(255,178,60,.42)',64],['rgba(255,214,140,.35)',12]]){x.shadowColor=c;x.shadowBlur=z*q*W/1440;x.drawImage(logo,...a)}x.shadowBlur=0;
    {const yer=(al?al.getBoundingClientRect().top-r.bottom:r.height)*q,yh=Math.min(yer*.8,a[3]*1.25,a[2]*yazi.height/yazi.width*1.35);x.save();x.translate(a[0],h*2-Math.max(4*q,Math.min(14*q,(yer-yh)*.42)));x.scale(1,-1);x.shadowColor='rgba(255,170,30,.5)';x.shadowBlur=40*q*W/1440;x.drawImage(yazi,0,0,a[2],yh);x.restore()}
    x.globalAlpha=1;gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,s)};
  const boy=()=>{const b=f.getBoundingClientRect(),r=lg.getBoundingClientRect();W=b.width;Hh=cv.clientHeight;Y=r.bottom-b.top;q=Math.min(devicePixelRatio||1,1.25,1700/W)*olc;cv.width=Math.round(W*q);cv.height=Math.round(Hh*q);gl.viewport(0,0,cv.width,cv.height);sahne(yan<0?0:1)};
  const isik=m=>m<130?.8*m/130:m<220?.2:m<380?.95:m<470?.4:Math.min(1,.4+(m-470)/220);
  const damla=(X,y,t,g=1)=>{const d=Math.max(.02,(y-Y)/(Hh-Y)),z=1/(d+.16);D.set([(X-W/2)/(Hh-Y)*z,z*2.4,t,g],k++%14*4)};
  const ciz=t=>{gl.uniform2f(u.R,cv.width,cv.height);gl.uniform1f(u.H,Y*q);gl.uniform1f(u.t,t);gl.uniform1f(u.px,q*Math.max(.7,Math.min(1.2,W/1440)));gl.uniform1f(u.K,K);gl.uniform4fv(u.D,D);gl.drawArrays(gl.TRIANGLES,0,3)};
  let T0=0,bitti=false;kol.yak=()=>{if(!bitti){yan=0;bitti=true;lg.style.opacity=1;if(W)sahne(1)}};const don=n=>{if(!gor)return;requestAnimationFrame(don);if(kol.dur||n-son<15){if(kol.dur)son=n;return}const dt=n-son;son=n;const t=(n-T0)/1000;
    // yavaş cihazda çözünürlüğü bir kez düşür
    if(dt<200){ort+=(dt-ort)*.05;if(ort>34&&t>3&&olc===1){olc=.7;ort=16;boy()}}
    if(yan>=0&&!bitti){const m=n-yan;sahne(isik(m));lg.style.opacity=isik(m);if(m>800){bitti=true;setTimeout(()=>kol.yazi=true,900)}}
    K+=((kol.yazi?1:0)-K>0?1:-1)*Math.min(Math.abs((kol.yazi?1:0)-K),dt/(kol.yazi?1700:700));
    if(Math.random()<dt/210)damla(Math.random()*W,Y+(Hh-Y)*(.06+.94*Math.random()),t,.7+.5*Math.random());ciz(t)};
  Promise.all([arka,logo,yazi].map((i,n)=>new Promise(o=>{i.onload=o;i.src=[arkaSrc,logoSrc,yaziSrc][n]}))).then(()=>{
    // salonu küçültüp büyüterek bulanıklaştır, ışıkları öne çıkar
    bul.width=800;bul.height=450;const c=bul.getContext('2d'),m=document.createElement('canvas');m.width=800;m.height=450;const y=m.getContext('2d');y.drawImage(arka,0,0,800,450);
    c.filter='blur(5px) brightness(.95) saturate(1.45)';c.drawImage(m,-8,-8,816,466);c.globalCompositeOperation='lighter';c.filter='blur(12px) brightness(1.15) contrast(1.8) saturate(1.7)';c.globalAlpha=.85;c.drawImage(m,-20,-20,840,490);
    // sol tarafta da ışık olsun: aynı salonun ayna hali
    c.save();c.scale(-1,1);c.globalAlpha=.75;c.drawImage(m,-660,-10,840,490);c.restore();
    f.classList.add('canli');boy();new ResizeObserver(()=>{boy();ciz(son&&T0?(son-T0)/1000:4)}).observe(f);if(calm){bitti=true;K=1;lg.style.opacity=1;return ciz(4)}
    if(!bitti)lg.style.opacity=0;let sx=0,sy=0;f.addEventListener('pointermove',e=>{const b=f.getBoundingClientRect(),X=e.clientX-b.left,y=e.clientY-b.top;if(y>Y&&Math.hypot(X-sx,y-sy)>46){sx=X;sy=y;damla(X,y,(performance.now()-T0)/1000,.9)}});
    new IntersectionObserver(l=>{const e=l.at(-1);if(e.intersectionRatio>.3&&yan<0&&!kol.dur)yan=performance.now();const o=gor;gor=e.isIntersecting;if(gor&&!o){T0=T0||performance.now();son=performance.now();requestAnimationFrame(don)}},{threshold:[0,.31]}).observe(f)});
  return kol
}
