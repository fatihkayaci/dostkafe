// Kapının içindeki dünya: bulutlar kayar, şelaleler akar, çayın dumanı tüter. Resimleri WebGL ile canlı çizer, film indirmez.
// Dokular: geniş manzara, adalar, masanın yakını, hareket haritası (kırmızı bulut, yeşil su, mavi şelale sisi), masa eğrisi.
// WebGL yoksa dunyaKur null döner, sayfa aynı resimleri hareketsiz gösterir.
const VS='#version 300 es\nin vec2 k;void main(){gl_Position=vec4(k,0.,1.);}';
const FS=`#version 300 es
precision highp float;
uniform sampler2D A,O,C,H,D,N;uniform vec4 kam;uniform vec2 boy;uniform float t,egri,ac,gor,sade;out vec4 r;
vec2 yA(vec2 p){return (p-vec2(437.7,-.5))/vec2(1500.,844.18);}
float kutu(vec2 u){vec2 q=step(vec2(0.),u)*step(u,vec2(1.));return q.x*q.y;}
vec4 al(sampler2D s,vec2 u,float b){return textureLod(s,u,max(0.,log2(float(textureSize(s,0).x)/b/kam.z)-.35));}
float sis(vec2 p,vec2 v,float b){return texture(N,(p+v*t)/b).r*.62+texture(N,(p+v*t*1.7)/b*2.3+.37).r*.38;}
void main(){
  vec2 e=vec2(gl_FragCoord.x,boy.y-gl_FragCoord.y),p=(e-kam.xy)/kam.zw;
  // görünmeyecek noktayı hiç hesaplama: kapı kapalıyken halkanın dışı
  float d=length((p-vec2(1190.,447.))/vec2(283.,280.)),ic=1.-smoothstep(.88,.96,d);
  ic*=1.-smoothstep(642.,664.,p.y)*smoothstep(1108.,1132.,p.x)*(1.-smoothstep(1262.,1286.,p.x));ic*=1.-smoothstep(712.,722.,p.y);
  float o=mix(ic,1.,ac)*gor;if(o<.002){r=vec4(0.);return;}
  vec2 g=(p-vec2(940.,290.))/vec2(500.,360.);if(egri>0.&&kutu(g)>.5)p+=(texture(D,g).rg-128./255.)*64.*egri;
  // sade: hareket kısılır, 1 olunca yalnız resimler çizilir (telefonda uçuş sırasında, çok daha hafif)
  float cn=1.-sade;
  if(sade>=1.){
    vec3 a=al(A,yA(p),1500.).rgb;vec2 uo=(p-vec2(884.,212.))/vec2(612.,526.),uc=(p-vec2(1003.,338.))/vec2(372.09,207.9);
    if(kutu(uo)>.5){vec4 q=al(O,uo,612.);a=a*(1.-q.a)+q.rgb;}if(kutu(uc)>.5){vec4 q=al(C,uc,372.);a=a*(1.-q.a)+q.rgb;}
    r=vec4(a*o,o);return;}
  vec3 h=texture(H,yA(p)).rgb;float F=h.b;h.b=smoothstep(17.,11.,abs(p.x-1156.))*smoothstep(556.,568.,p.y)*smoothstep(617.,609.,p.y);
  // iki faz birbirinin içinde erir, akış hiç başa sarmaz
  float n=sin(p.x*.011+p.y*.017)*.5+sin(p.y*.031-p.x*.007)*.35,f1=fract(t/8.5+n*.35),f2=fract(f1+.5),k1=1.-abs(2.*f1-1.);
  float yan=p.x<1190.?1.:-1.;yan=mix(yan,(1190.-p.x)/120.,step(abs(p.x-1190.),120.));
  vec2 hiz=vec2(24.*mix(.55,1.15,smoothstep(280.,700.,p.y)),5.*sin(p.x*.013+1.))*h.r*cn;hiz.x*=mix(1.,.75,step(p.y,290.));
  float s1=fract(t*1.7+sin(p.x*1.3)*.12),s2=fract(s1+.5),ks=1.-abs(2.*s1-1.);
  float d1=fract(t*.42),d2=fract(d1+.5),kd=1.-abs(2.*d1-1.);
  vec2 su1=vec2(0.,-13.*(s1-.5))*h.g*cn,su2=vec2(0.,-13.*(s2-.5))*h.g*cn;
  float sal=sin(p.y*.13+t*1.6)*2.2*h.b;
  vec2 du1=vec2(sal,15.*(d1-.5)*h.b)*cn,du2=vec2(sal,15.*(d2-.5)*h.b)*cn;
  vec3 a=mix(al(A,yA(p+hiz*(f2-.5)+su2),1500.).rgb,al(A,yA(p+hiz*(f1-.5)+su1),1500.).rgb,k1*(1.-step(.02,h.g))+ks*step(.02,h.g));
  // süzülen sis: eşyaların arkasından geçer, rengini bulunduğu yerin bulutundan alır
  vec3 rs=textureLod(A,yA(p),5.6).rgb;float yk=smoothstep(296.,400.,p.y);
  float s_1=smoothstep(.47,.72,sis(p*vec2(1.,1.9),vec2(-9.,1.),620.)),s_2=smoothstep(.48,.74,sis(p*vec2(1.,1.7)+90.,vec2(-17.,-1.5),380.));
  a=mix(a,rs*1.1+vec3(.05,.03,.02),s_1*yk*.5*cn);a=mix(a,rs*1.24+vec3(.07,.04,.02),s_2*yk*.42*cn);
  vec2 uo=(p-vec2(884.,212.))/vec2(612.,526.);
  if(kutu(uo)>.5){vec2 bo=vec2(612.,526.);vec4 q;
    if(h.g>.02)q=mix(al(O,uo+su2/bo,612.),al(O,uo+su1/bo,612.),ks);else if(h.b>.02)q=mix(al(O,uo+du2/bo,612.),al(O,uo+du1/bo,612.),kd);else q=al(O,uo,612.);
    a=a*(1.-q.a)+q.rgb;}
  vec2 uc=(p-vec2(1003.,338.))/vec2(372.09,207.9);
  if(kutu(uc)>.5){vec2 bc=vec2(372.09,207.9);vec4 q=h.g>.02?mix(al(C,uc+su2/bc,372.),al(C,uc+su1/bc,372.),ks):al(C,uc,372.);a=a*(1.-q.a)+q.rgb;}
  // şelalelerin ucu: önde yükselip dağılan sis
  if(F>.01){float q=sis(p,vec2(-6.,9.),150.)*.6+sis(p+40.,vec2(7.,13.),85.)*.4,o=clamp(F*1.5*smoothstep(.2,.62,q+F*.28),0.,1.);a=mix(a,rs*1.13+vec3(.07,.05,.035)+(q-.5)*.22,o*.97*cn);}
  // kapı kapalıyken yalnız halkanın içi; öndeki adamın çevresi filmde kalır
  r=vec4(a*o,o);
}`;
export function dunyaKur(tuval,resimler){
  const gl=tuval.getContext('webgl2',{alpha:true,antialias:false,premultipliedAlpha:true,powerPreference:'high-performance'});if(!gl)return null;
  const bol=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o},p=gl.createProgram();
  gl.attachShader(p,bol(gl.VERTEX_SHADER,VS));gl.attachShader(p,bol(gl.FRAGMENT_SHADER,FS));gl.linkProgram(p);
  if(!gl.getProgramParameter(p,gl.LINK_STATUS)){console.warn('dunya',gl.getProgramInfoLog(p));return null}
  gl.useProgram(p);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  const k=gl.getAttribLocation(p,'k');gl.enableVertexAttribArray(k);gl.vertexAttribPointer(k,2,gl.FLOAT,false,0,0);
  const U={};['kam','boy','t','egri','ac','gor','sade'].forEach(a=>U[a]=gl.getUniformLocation(p,a));
  resimler.forEach((im,i)=>{
    const ham=i>2;gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!ham);gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,ham?gl.NONE:gl.BROWSER_DEFAULT_WEBGL);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);if(!ham)gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,ham?gl.LINEAR:gl.LINEAR_MIPMAP_LINEAR);
    gl.uniform1i(gl.getUniformLocation(p,'AOCHD'[i]),i);
  });
  // sis dokusu: kenarı kenarına uyan bulut gürültüsü
  const B=256,v=new Float32Array(B*B),px=new Uint8Array(B*B*4);let gen=1,enk=9,enb=-9;
  for(let f=4;f<=128;f*=2,gen*=.52){const z=Float32Array.from({length:f*f},(_,i)=>{const q=Math.sin(i*127.1+f*311.7)*43758.5453;return q-Math.floor(q)}),u=q=>q*q*(3-2*q);
    for(let y=0;y<B;y++)for(let x=0;x<B;x++){const X=x*f/B,Y=y*f/B,i=X|0,j=Y|0,a=u(X-i),b=u(Y-j),g=(m,n)=>z[(n%f)*f+m%f];v[y*B+x]+=gen*((g(i,j)*(1-a)+g(i+1,j)*a)*(1-b)+(g(i,j+1)*(1-a)+g(i+1,j+1)*a)*b)}}
  v.forEach(q=>{enk=Math.min(enk,q);enb=Math.max(enb,q)});v.forEach((q,i)=>{px[i*4]=px[i*4+1]=px[i*4+2]=(q-enk)/(enb-enk)*255;px[i*4+3]=255});
  gl.activeTexture(gl.TEXTURE5);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,B,B,0,gl.RGBA,gl.UNSIGNED_BYTE,px);gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.uniform1i(gl.getUniformLocation(p,'N'),5);
  let W=0,H=0,o=1,az=1,son=0,yav=0,say=0;
  return{ciz(x,y,a,b,t,egri,ac,gor,sade=0){
    // cihaz yetişemiyorsa çizim çözünürlüğü kademe kademe düşer
    const s=performance.now(),g=s-son;son=s;if(g<120){say++;if(g>27)yav++;if(say>=150){if(yav>100&&az>.5){az*=.8;W=0}say=yav=0}}
    const w=tuval.clientWidth,h=tuval.clientHeight;if(w!==W||h!==H){W=w;H=h;o=Math.min(devicePixelRatio||1,w<700?1.25:1.5,Math.sqrt(2.6e6/(w*h||1)))*az;tuval.width=Math.round(w*o);tuval.height=Math.round(h*o);gl.viewport(0,0,tuval.width,tuval.height);
      // dik ekranda alt üçte bir yazının arkasında, tamamen karanlık: orayı çizme
      if(w<h){gl.enable(gl.SCISSOR_TEST);gl.scissor(0,Math.floor(tuval.height*.33),tuval.width,tuval.height)}else gl.disable(gl.SCISSOR_TEST)}
    gl.uniform4f(U.kam,x*o,y*o,a*o,b*o);gl.uniform2f(U.boy,tuval.width,tuval.height);gl.uniform1f(U.t,t);gl.uniform1f(U.egri,egri);gl.uniform1f(U.ac,ac);gl.uniform1f(U.gor,gor);gl.uniform1f(U.sade,sade);
    gl.drawArrays(gl.TRIANGLES,0,3);
  }};
}
