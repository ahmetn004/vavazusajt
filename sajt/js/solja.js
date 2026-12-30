/* ---------- 3D šolja: puni se kafom kad se sekcija pojavi, povlačenjem se okreće ----------
   Model se pravi ovdje, bez biblioteka: profil šolje i tacne se okrene oko ose, a ručka je cijev po krivoj.
   Crta se samo dok je sekcija na ekranu. img/znak.webp je bijeli znak na šolji. */
const Solja=(sekcija,platno,mirno)=>{
 /* ---- geometrija: 7 brojeva po tački (položaj, normala, dio) ---- */
 const glatko=(k,n)=>{const o=[],f=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);
  for(let i=0;i<k.length-1;i++){const a=k[Math.max(0,i-1)],b=k[i],c=k[i+1],d=k[Math.min(k.length-1,i+2)];for(let j=0;j<n;j++)o.push(b.map((_,x)=>f(a[x],b[x],c[x],d[x],j/n)))}o.push(k[k.length-1]);return o};
 const mreza=(red,kol,tacka)=>{const v=[],ix=[];for(let i=0;i<=red;i++)for(let j=0;j<=kol;j++)v.push(...tacka(i,j/kol*Math.PI*2));
  for(let i=0;i<red;i++)for(let j=0;j<kol;j++){const a=i*(kol+1)+j,b=a+kol+1;ix.push(a,b,a+1,a+1,b,b+1)}return{v,ix}};
 const okreni=(p,kol,dio)=>mreza(p.length-1,kol,(i,u)=>{const a=p[Math.max(0,i-1)],b=p[Math.min(p.length-1,i+1)],dr=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dr,dy)||1,r=Math.max(0,p[i][0]);
  return[r*Math.sin(u),p[i][1],r*Math.cos(u),dy/l*Math.sin(u),-dr/l,dy/l*Math.cos(u),dio]});
 const VAN=glatko([[0,.02],[.5,.02],[.56,.03],[.585,.09],[.68,.27],[.835,.58],[.94,.98],[.985,1.34],[1,1.56]],8),
  UN=glatko([[1,1.56],[.985,1.605],[.955,1.605],[.935,1.54],[.918,1.34],[.875,.98],[.77,.6],[.6,.33],[.35,.2],[0,.17]],8);
 const sirina=y=>{for(let i=UN.length-1;i>0;i--)if(UN[i-1][1]>=y&&UN[i][1]<=y){const t=(y-UN[i][1])/((UN[i-1][1]-UN[i][1])||1);return UN[i][0]+(UN[i-1][0]-UN[i][0])*t}return .9};
 const RUC=glatko([[.92,1.25],[1.1,1.35],[1.34,1.36],[1.52,1.2],[1.52,.94],[1.37,.7],[1.12,.55],[.77,.5]],9);
 const rucka=mreza(RUC.length-1,20,(i,u)=>{const a=RUC[Math.max(0,i-1)],b=RUC[Math.min(RUC.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=-(b[1]-a[1])/l,ny=(b[0]-a[0])/l,c=Math.cos(u),s=Math.sin(u),k=1/Math.hypot(c/.078,s/.115);
  return[RUC[i][0]+nx*c*.078,RUC[i][1]+ny*c*.078,s*.115,nx*c/.078*k,ny*c/.078*k,s/.115*k,2]});
 const TACNA=glatko([[0,-.07],[.8,-.07],[1.2,-.02],[1.6,.13],[1.7,.185],[1.69,.21],[1.62,.2],[1.25,.07],[.95,.015],[.78,.0],[.66,-.015],[0,-.015]],7);
 const DIJ=[okreni(VAN,96,0),okreni(UN,96,1),rucka,okreni(TACNA,96,3)],KAFA=okreni([[1,0],[.66,0],[.33,0],[0,0]],72,4),MLAZ=okreni([[1,0],[1,.5],[1,1]],16,5);
 const kvad=(d,t)=>({v:t.flatMap(p=>[...p,0,1,0,d]),ix:[0,1,2,0,2,3]});
 const SJENA=kvad(6,[[-3,-.08,-3],[3,-.08,-3],[3,-.08,3],[-3,-.08,3]]),PARA=kvad(7,[[-.95,1.35,0],[.95,1.35,0],[.95,3.7,0],[-.95,3.7,0]]);

 const VS=`attribute vec3 a,n;attribute float d;uniform mat4 V;uniform vec3 S,O;uniform vec2 R;varying vec3 q,w,m;varying float k;
 vec3 o(vec3 p){return vec3(p.x*R.x+p.z*R.y,p.y,p.z*R.x-p.x*R.y);}
 void main(){q=a*S+O;k=d;bool sv=d>5.5;w=sv?q:o(q);m=sv?n:o(n);gl_Position=V*vec4(w,1.);}`;
 const FS=`precision highp float;varying vec3 q,w,m;varying float k;uniform vec3 C;uniform float nivo,sir,t,tok,srce,para;uniform sampler2D Z;
 float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
 float s(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
 float fb(vec2 p){return s(p)*.55+s(p*2.1+3.)*.28+s(p*4.3+7.)*.17;}
 float srcolik(vec2 p){p.x=abs(p.x);if(p.x+p.y>1.)return length(p-vec2(.25,.75))-.35355;vec2 a=p-vec2(0.,1.),b=p-.5*max(p.x+p.y,0.);return sqrt(min(dot(a,a),dot(b,b)))*sign(p.x-p.y);}
 float kut(vec3 d,vec3 L,vec2 v){vec3 U=normalize(cross(vec3(0.,1.,0.),L)),W=cross(L,U);float z=dot(d,L);if(z<=0.)return 0.;vec2 c=abs(vec2(dot(d,U),dot(d,W))/z);return smoothstep(v.x+.07,v.x-.07,c.x)*smoothstep(v.y+.07,v.y-.07,c.y);}
 /* prostorija koja se ogleda u glazuri: veliki prozor lijevo, topla traka desno */
 vec3 soba(vec3 d){return mix(vec3(.03,.014,.009),vec3(.2,.115,.075),smoothstep(-.4,1.,d.y))+vec3(1.,.93,.84)*8.*kut(d,normalize(vec3(-.75,.62,.62)),vec2(.3,.5))+vec3(1.,.62,.33)*4.5*kut(d,normalize(vec3(1.,.4,.1)),vec2(.16,.7));}
 void main(){
  vec3 N=normalize(m),E=normalize(C-w);float r=length(q.xz);
  if(k>6.5){float y=(q.y-1.35)/2.35;vec2 u=vec2(q.x*1.5,q.y*1.15-t*.32);float x=q.x+(fb(vec2(q.y*1.1-t*.25,1.7))-.5)*1.1*y;
   float g=smoothstep(.42,.86,fb(u+fb(u*1.3+t*.05)*1.3));float al=para*.62*g*exp(-x*x*(7.-4.*y))*smoothstep(0.,.16,y)*smoothstep(1.,.35,y);gl_FragColor=vec4(vec3(1.,.95,.88)*al,al);return;}
  if(k>5.5){float d=length((w.xz-vec2(.3,-.12))*vec2(1.,1.1));gl_FragColor=vec4(0.,0.,0.,.62*(1.-smoothstep(.9,2.35,d)));return;}
  vec3 c;float F;vec3 L=normalize(vec3(-.6,.75,.6));
  if(k>4.5){ /* mlaz */
   F=.04+.96*pow(1.-max(dot(N,E),0.),5.);c=vec3(.07,.022,.007)*(.5+max(dot(N,L),0.))+soba(reflect(-E,N))*(F+.05);float al=smoothstep(2.95,2.,w.y);gl_FragColor=vec4(pow(1.-exp(-c*1.5),vec3(1./2.2))*al,al);return;}
  if(k>3.5){ /* površina kafe */
   vec2 u=q.xz;float rr=r/sir;float v=sin(r*26.-t*9.)*exp(-r*3.2)*tok;N=normalize(vec3(u.x*v*.7,1.,u.y*v*.7));
   vec2 z=u*2.6+vec2(fb(u*2.2+t*.05*tok),fb(u*2.2+9.))*1.5;float pj=fb(z*1.5+fb(z*2.)*1.2);float kr=smoothstep(.2,.75,pj)*.55+.45;
   vec3 tamna=vec3(.055,.018,.006),krema=vec3(.3,.125,.034);c=mix(tamna,krema,kr*mix(.45,1.,smoothstep(.25,1.3,nivo)));
   c=mix(c,vec3(.42,.2,.065),.6*smoothstep(.84,.97,rr));
   /* srce od mlijeka */
   vec2 g=vec2(w.x,-w.z*.88)/mix(.6,.98,srce)+vec2(0.,.56);g+=(vec2(fb(u*2.),fb(u*2.+5.))-.5)*.05;float sd=srcolik(g);
   c=mix(c,c*.6,smoothstep(.16,.0,sd)*srce*.7);vec3 mlijeko=vec3(.8,.66,.47)*(.86+.2*fb(u*6.));c=mix(c,mlijeko,smoothstep(.02,-.02,sd)*srce);c=mix(c,mlijeko,smoothstep(.024,.0,abs(sd-.1))*srce*.75);
   float sj=mix(.5,1.,smoothstep(1.62,.95,length(w.xz-vec2(-.9,.55)*.0)+(1.5-nivo)*.35));
   F=.03+.97*pow(1.-max(dot(N,E),0.),5.);c=c*(.55+.75*max(dot(N,L),0.))*sj*mix(.6,1.,smoothstep(.2,1.35,nivo))+soba(reflect(-E,N))*F*.8;
  }else{
   vec3 crv=vec3(.5,.006,.008),bij=vec3(.83,.78,.7);float ao=1.;c=crv;
   if(k<.5){c=mix(crv,bij,smoothstep(1.515,1.525,q.y));ao=mix(.38,1.,smoothstep(0.,.42,q.y));
    vec2 z=vec2(atan(q.x,q.z)/.74+.5,(q.y-.46)/.78);if(z.x>0.&&z.x<1.&&z.y>0.&&z.y<1.)c=mix(c,bij,texture2D(Z,vec2(z.x,1.-z.y),-.8).r);}
   else if(k<1.5){c=bij;ao=mix(.3,1.,smoothstep(.1,1.62,q.y));float b=smoothstep(nivo+.16,nivo,q.y);c=mix(c,vec3(.5,.26,.12),b*.55);}
   else if(k>2.5){float d=length(w.xz-vec2(.16,-.08));ao=mix(.2,1.,smoothstep(.5,1.35,d))*.88;}
   float D=max(dot(N,L),0.)*1.15+max(dot(N,normalize(vec3(.9,.3,.35))),0.)*.22+.1+.08*N.y;
   F=.045+.955*pow(1.-max(dot(N,E),0.),5.);c=c*D*ao+soba(reflect(-E,N))*F*mix(.45,1.,ao);
  }
  gl_FragColor=vec4(pow(1.-exp(-c*1.55),vec3(1./2.2)),1.);}`;

 let gl,U={},dij=[],ok=false,vidljivo=false,raf=0,zad=0,t=0,p=mirno?1:0,krenulo=mirno,rot=0,brz=0,vuce=null;
 const sm=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
 const init=znak=>{
  gl=platno.getContext('webgl',{alpha:true,antialias:true,powerPreference:'low-power'});if(!gl)return false;
  const pr=gl.createProgram();for(const[a,b]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const x=gl.createShader(a);gl.shaderSource(x,b);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS)&&!gl.isContextLost()){console.warn(gl.getShaderInfoLog(x));return false}gl.attachShader(pr,x)}
  ['a','n','d'].forEach((x,i)=>gl.bindAttribLocation(pr,i,x));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return false;gl.useProgram(pr);
  for(const n of['V','S','O','R','C','nivo','sir','t','tok','srce','para','Z'])U[n]=gl.getUniformLocation(pr,n);
  dij=[...DIJ,KAFA,MLAZ,SJENA,PARA].map(g=>{const v=gl.createBuffer(),i=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,v);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(g.v),gl.STATIC_DRAW);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,i);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(g.ix),gl.STATIC_DRAW);return{v,i,n:g.ix.length}});
  for(let i=0;i<3;i++)gl.enableVertexAttribArray(i);
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,znak);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
  gl.uniform1i(U.Z,0);gl.enable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);return true};
 const kamera=nagib=>{const as=platno.width/platno.height,D=9.6/Math.min(1,as*.98),f=1/Math.tan(.227),c=Math.cos(nagib),s=Math.sin(nagib),T=.93,z1=D-5,z2=D+8;
  // pogled oko x ose, pa perspektiva
  const e=[0,T+D*s,D*c];const X=[1,0,0],Y=[0,c,-s],Z=[0,s,c],d=v=>-(v[0]*e[0]+v[1]*e[1]+v[2]*e[2]);const a=-(z2+z1)/(z2-z1),b=-2*z2*z1/(z2-z1);
  gl.uniformMatrix4fv(U.V,false,[f/as*X[0],f*Y[0],a*Z[0],-Z[0],f/as*X[1],f*Y[1],a*Z[1],-Z[1],f/as*X[2],f*Y[2],a*Z[2],-Z[2],f/as*d(X),f*d(Y),a*d(Z)+b,-d(Z)]);gl.uniform3f(U.C,...e)};
 const crtaj=()=>{const puni=sm(.09,.86,p)*.35+Math.min(1,Math.max(0,(p-.09)/.77))*.65,nivo=.2+1.24*Math.pow(puni,.72),sir=sirina(nivo)+.004,ug=rot-.95+1.1*sm(0,1,p);
  gl.viewport(0,0,platno.width,platno.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  kamera(.74-.24*sm(.35,1,p));gl.uniform2f(U.R,Math.cos(ug),Math.sin(ug));
  gl.uniform1f(U.nivo,p>.09?nivo:0);gl.uniform1f(U.sir,sir);gl.uniform1f(U.t,t%600);gl.uniform1f(U.tok,sm(.07,.12,p)*(1-sm(.86,1,p)));gl.uniform1f(U.srce,sm(.9,1,p));gl.uniform1f(U.para,sm(.8,1,p));
  const x=(i,S=[1,1,1],O=[0,0,0])=>{const g=dij[i];gl.uniform3fv(U.S,S);gl.uniform3fv(U.O,O);gl.bindBuffer(gl.ARRAY_BUFFER,g.v);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,g.i);gl.vertexAttribPointer(0,3,gl.FLOAT,false,28,0);gl.vertexAttribPointer(1,3,gl.FLOAT,false,28,12);gl.vertexAttribPointer(2,1,gl.FLOAT,false,28,24);gl.drawElements(gl.TRIANGLES,g.n,gl.UNSIGNED_SHORT,0)};
  gl.depthMask(false);x(6);gl.depthMask(true);x(3);x(0);x(2);x(1);if(p>.09)x(4,[sir,1,sir],[0,nivo,0]);
  const vrh=3.8-(3.8-nivo)*sm(.86,.93,p),dno=p<.09?3.8-(3.8-.2)*Math.pow(Math.max(0,p-.02)/.07,2):nivo,deb=.036*(1+.12*Math.sin(t*7));
  if(p>.02&&vrh-dno>.02)x(5,[deb,vrh-dno,deb],[0,dno,0]);
  if(p>.8){gl.depthMask(false);x(7);gl.depthMask(true)}};
 const velicina=()=>{const w=platno.clientWidth,h=platno.clientHeight,r=Math.min(devicePixelRatio||1,2,Math.sqrt(1.5e6/(w*h||1))),W=Math.round(w*r),H=Math.round(h*r);if(W&&(platno.width!==W||platno.height!==H)){platno.width=W;platno.height=H}};
 const petlja=n=>{raf=0;if(!ok||!vidljivo)return;const miran=p>=1&&!vuce&&Math.abs(brz)<.02;
  if(miran&&n-zad<31){raf=requestAnimationFrame(petlja);return}   // kad se napuni, para ide na ~30 slika u sekundi
  const dt=Math.min(.05,(n-zad)/1000);zad=n;if(!mirno)t+=dt;if(krenulo&&p<1)p=Math.min(1,p+dt/5.2);
  if(!vuce){rot+=brz*dt;brz*=Math.exp(-dt*3.2)}crtaj();if(!mirno||!miran)raf=requestAnimationFrame(petlja)};
 const budi=()=>{if(ok&&vidljivo&&!raf){zad=performance.now()-33;raf=requestAnimationFrame(petlja)}};
 const start=async()=>{const i=new Image();i.src='img/znak.webp';try{await i.decode();ok=init(i)}catch(e){console.warn('solja',e)}if(!ok){sekcija.classList.add('bez');return}velicina();platno.classList.add('spremno');budi();
  platno.addEventListener('webglcontextlost',e=>{e.preventDefault();ok=false});platno.addEventListener('webglcontextrestored',()=>{ok=init(i);budi()});new ResizeObserver(()=>{velicina();budi()}).observe(platno)};
 platno.addEventListener('pointerdown',e=>{if(vuce)return;vuce={id:e.pointerId,x:e.clientX,p:0,v:e.timeStamp};brz=0;platno.setPointerCapture(e.pointerId);budi()});
 platno.addEventListener('pointermove',e=>{if(!vuce||e.pointerId!==vuce.id)return;const d=(e.clientX-vuce.x)*.011;rot+=d;brz=brz*.6+.4*d/Math.max(.004,(e.timeStamp-vuce.v)/1000);vuce.p+=Math.abs(e.clientX-vuce.x);vuce.x=e.clientX;vuce.v=e.timeStamp;budi()});
 const pusti=e=>{if(!vuce||e.pointerId!==vuce.id)return;if(e.type==='pointerup'&&vuce.p<6&&p>=1&&!mirno){p=0;rot=0}if(e.timeStamp-vuce.v>90)brz=0;brz=Math.max(-9,Math.min(9,brz));vuce=null;budi()};
 platno.addEventListener('pointerup',pusti);platno.addEventListener('pointercancel',pusti);
 const blizu=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){blizu.disconnect();start()}},{rootMargin:'80% 0px'});blizu.observe(sekcija);
 new IntersectionObserver(e=>{const x=e[e.length-1];vidljivo=x.isIntersecting;if(x.intersectionRatio>.45)krenulo=true;budi()},{threshold:[0,.46]}).observe(platno)};
