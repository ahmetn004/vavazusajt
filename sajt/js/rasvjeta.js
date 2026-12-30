/* ---------- rasvjeta: sala se osvjetljava u shaderu, svaka lampa posebno ----------
   sala.webp    = fotografija sa svim upaljenim svjetlima
   svjetla.webp = 10 sivih mapa (4x3): dokle dopire koja lampa, gdje su kristali i trake, sjaj
   Boja = dnevno svjetlo * ugasena sala + zbir (lampa * njena mapa * fotografija) + sjaj      */
const LAMPE=[ // ime, [pali se, gasi se] u satima, pravougaonik za dodir u udjelima slike
 {n:'Zidna lampa',s:[[15.1,22.4]],r:[0,.3,.1,.54]},
 {n:'Lijevi luster',s:[[15.8,22.7]],r:[.01,.08,.15,.33]},
 {n:'Prva traka',s:[[16.6,22.9]],r:[.22,.35,.375,.58]},
 {n:'Srednji luster',s:[[17.4,23.1]],r:[.29,.06,.42,.21]},
 {n:'Druga traka',s:[[7,9.1],[18.2,23.3]],r:[.39,.34,.6,.59]},
 {n:'Treća traka',s:[[7,10],[19.1,25]],r:[.66,.31,.98,.62]},
 {n:'Veliki luster',s:[[7,9.6],[20,23.5]],r:[.7,0,.92,.25]}];
const lin=(t,k)=>{let i=1;while(i<k.length-1&&t>k[i][0])i++;const a=k[i-1],b=k[i],u=Math.min(1,Math.max(0,(t-a[0])/(b[0]-a[0])));return a.slice(1).map((v,j)=>v+(b[j+1]-v)*u)};
const NEBO=[[8,.62,.72,.95],[10.5,1.6,1.6,1.62],[13,2.05,1.95,1.8],[15.5,1.5,1.25,.95],[17,.62,.42,.36],[18.5,.24,.2,.3],[20.5,.1,.105,.19],[24,.045,.05,.1]];
const KAMERA=[[8,1],[10,.92],[15,0],[16,.06],[20.6,1],[22.4,.62],[24,.95]];
const Rasvjeta=(sekcija,platno,slika)=>{
 const o={sat:8,rucno:LAMPE.map(()=>null),I:LAMPE.map(()=>0),cam:1,ok:false};
 const VS='attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
 const FS=`precision highp float;varying vec2 v;uniform sampler2D F,M;uniform vec2 off,vel;uniform float I[7];uniform vec3 nebo;uniform float t,sat,mir;
 float mapa(vec2 u,float i){vec2 c=vec2(mod(i,4.),floor(i/4.));u=clamp(u,vec2(.004,.005),vec2(.996,.995));return texture2D(M,(c+u)/vec2(4.,3.)).r;}
 float hash(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
 float sum(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);}
 float traka(vec2 u,float a,float b,float i){float x=clamp((u.x-a)/(b-a),0.,1.);return smoothstep(0.,.3,i*1.3-x);}
 void main(){
  vec2 u=off+v*vel;vec3 s=texture2D(F,u).rgb;float L=dot(s,vec3(.3,.59,.11));vec3 f=pow(s,vec3(2.2));
  float kr=mapa(u,7.),tr=mapa(u,8.);
  /* ugasena sala: kristali su sivi, trake bez toplog sjaja */
  vec3 g=mix(vec3(L),s,.6)*vec3(.95,1.,1.04)*.9;
  g=mix(g,vec3(.62*pow(L,1.25))*vec3(1.,.92,.84),tr);
  g=mix(g,vec3(min(L,.24+.12*L))*vec3(.94,1.,1.07),kr);
  g=pow(g,vec3(2.2));
  /* dnevno svjetlo: snop koji se tokom dana pomjera kroz salu */
  float d=u.x*.85+u.y*.5-(sat-8.)/9.*1.5+.1;float dan=smoothstep(7.5,10.,sat)*(1.-smoothstep(15.5,17.5,sat));
  vec3 c=g*nebo*(.8+.75*dan*exp(-d*d*7.)*vec3(1.1,1.,.82));
  /* kristali se pale jedan po jedan i trepere */
  float h=clamp((sum(u*vec2(150.,101.))-.15)*1.4,0.,1.);
  float tw=1.+mir*.3*smoothstep(.5,.95,L)*kr*sin(t*(1.5+4.*h)+h*40.);
  float kk=kr*smoothstep(.6,.92,L);float w=0.,x;
  x=I[0];w+=mapa(u,0.)*x;
  x=mix(I[1],smoothstep(h*.7,h*.7+.3,I[1]),kk)*mapa(u,1.);w+=x*tw;
  x=traka(u,.225,.37,I[2])*mapa(u,2.);w+=x;
  x=mix(I[3],smoothstep(h*.7,h*.7+.3,I[3]),kk)*mapa(u,3.);w+=x*tw;
  x=traka(u,.395,.62,I[4])*mapa(u,4.);w+=x;
  x=traka(u,.655,.97,I[5])*mapa(u,5.);w+=x;
  x=mix(I[6],smoothstep(h*.7,h*.7+.3,I[6]),kk)*mapa(u,6.);w+=x*tw;
  float W=1.12*(1.-exp(-1.7*w));
  c=mix(c,max(c,f*1.06),clamp(W,0.,1.))+f*max(0.,W-1.);
  c+=mapa(u,9.)*min(w,1.3)*vec3(1.,.72,.42)*.2;
  /* mekano ograniceni najsvjetliji dijelovi, pa sum protiv traka u tamnom */
  c=mix(c,.72+.28*(1.-exp(-(c-.72)/.28)),step(.72,c));
  c=pow(max(c,0.),vec3(1./2.2));c+=(hash(gl_FragCoord.xy*.37+fract(t))-.5)/200.;
  gl_FragColor=vec4(c,1.);}`;
 let gl,U={},slikeT,vidljivo=false,raf=0,zadnji=0,vrijeme=0,trz=1;
 const cilj=()=>LAMPE.map((l,i)=>o.rucno[i]??Math.max(0,...l.s.map(([a,b])=>Math.min(1,Math.max(0,(o.sat-a)/.45))*Math.min(1,Math.max(0,(b-o.sat)/.35)))));
 const init=()=>{
  gl=platno.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});if(!gl)return false;
  const pr=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS)&&!gl.isContextLost()){console.warn(gl.getShaderInfoLog(x));return false}gl.attachShader(pr,x)}
  gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return false;gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const p=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(p);gl.vertexAttribPointer(p,2,gl.FLOAT,false,0,0);
  for(const n of['F','M','off','vel','I','nebo','t','sat','mir'])U[n]=gl.getUniformLocation(pr,n);
  slikeT.forEach((im,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);for(const[k,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v)});
  gl.uniform1i(U.F,0);gl.uniform1i(U.M,1);return true};
 const kadar=()=>{const a=platno.clientWidth/platno.clientHeight,b=1936/1300,z=innerWidth>860?1.07:1;const w=Math.min(1,a/b)/z,h=Math.min(1,b/a)/z;return{x:(1-w)*o.cam,y:(1-h)*.22,w,h}};
 const crtaj=()=>{const k=kadar();gl.uniform2f(U.off,k.x,k.y);gl.uniform2f(U.vel,k.w,k.h);gl.uniform1fv(U.I,o.I);gl.uniform3fv(U.nebo,lin(o.sat,NEBO));gl.uniform1f(U.t,vrijeme%600);gl.uniform1f(U.sat,o.sat);gl.uniform1f(U.mir,trz);gl.drawArrays(gl.TRIANGLES,0,3)};
 const velicina=()=>{const w=platno.clientWidth,h=platno.clientHeight,r=Math.min(devicePixelRatio||1,1.5,Math.sqrt(1.9e6/(w*h)));const W=Math.round(w*r),H=Math.round(h*r);if(W&&(platno.width!==W||platno.height!==H)){platno.width=W;platno.height=H;gl.viewport(0,0,W,H)}};
 const petlja=n=>{raf=0;if(!vidljivo||!o.ok)return;const dt=Math.min(.05,(n-zadnji)/1000||.016);
  const c=cilj(),k=lin(o.sat,KAMERA)[0];let razlika=Math.abs(k-o.cam);
  c.forEach((v,i)=>{const d=v-o.I[i];razlika+=Math.abs(d);o.I[i]=trz?o.I[i]+d*(1-Math.exp(-dt*(d>0?5.5:4))):v});
  o.cam=trz?o.cam+(k-o.cam)*(1-Math.exp(-dt*6)):k;
  const mirno=razlika<.003,luster=trz&&(o.I[1]>.05||o.I[3]>.05||o.I[6]>.05);
  if(mirno&&luster&&n-zadnji<30){raf=requestAnimationFrame(petlja);return}   // u mirovanju ~30 slika u sekundi
  zadnji=n;vrijeme+=dt;crtaj();if(!mirno||luster)raf=requestAnimationFrame(petlja)};
 o.budi=()=>{if(o.ok&&vidljivo&&!raf){zadnji=performance.now()-16;raf=requestAnimationFrame(petlja)}};
 o.lampa=(cx,cy)=>{const q=platno.getBoundingClientRect(),k=kadar(),x=k.x+(cx-q.left)/q.width*k.w,y=k.y+(cy-q.top)/q.height*k.h;for(const i of[6,3,1,0,2,4,5]){const r=LAMPE[i].r;if(x>r[0]&&x<r[2]&&y>r[1]&&y<r[3])return i}return -1};
 o.prekini=i=>{o.rucno[i]=(o.rucno[i]??cilj()[i])>.5?0:1;o.budi()};
 const ucitaj=async u=>{try{const b=await(await fetch(u)).blob();return await createImageBitmap(b)}catch{const i=new Image();i.src=u;await i.decode();return i}};
 let krenuo=false;const start=async()=>{if(krenuo)return;krenuo=true;try{slikeT=await Promise.all(['img/sala.webp','img/svjetla.webp'].map(ucitaj));if(!init())return;o.ok=true;velicina();platno.classList.add('spremno');o.budi()}catch(e){console.warn('rasvjeta',e)}};
 o.mir=()=>{trz=0};
 platno.addEventListener('webglcontextlost',e=>{e.preventDefault();o.ok=false});
 platno.addEventListener('webglcontextrestored',()=>{o.ok=init();if(o.ok){velicina();gl.viewport(0,0,platno.width,platno.height);o.budi()}});
 new ResizeObserver(()=>{if(o.ok){velicina();o.budi()}}).observe(platno);
 const blizu=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){start();blizu.disconnect()}},{rootMargin:'150% 0px'});blizu.observe(sekcija);
 new IntersectionObserver(e=>{vidljivo=e[0].isIntersecting;o.budi()}).observe(sekcija);
 return o};
