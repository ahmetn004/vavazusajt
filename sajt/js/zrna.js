/* ---------- zrna kafe ispod podnožja: padaju i popune natpis VaVaZu ----------
   SLOVA je obris natpisa iz fonta Fraunces (700, najveća optička veličina, razmak -.055em).
   Zrna su 3D oblici nacrtani jednom u sličice, pa padanje ne opterećuje telefon. Crta se samo dok zrna padaju. */
const Zrna=(sekcija,platno,mirno)=>{
 const SLOVA='M458 -659Q458 -678 469 -689Q481 -700 504 -700L647 -700Q671 -700 682 -689Q693 -677 693 -659Q693 -644 686 -635Q679 -626 665 -618L648 -611Q635 -604 627 -593Q619 -581 609 -553L470 -122Q461 -98 457 -84Q452 -70 452 -57L452 -40Q452 -21 442 -10Q431 0 416 0L279 0Q264 0 254 -10Q244 -21 244 -41L244 -58Q244 -67 240 -79Q236 -90 232 -103L81 -563Q74 -584 67 -593Q60 -603 47 -610L31 -617Q8 -629 8 -659Q8 -678 19 -689Q30 -700 53 -700L287 -700Q311 -700 322 -689Q333 -678 333 -659Q333 -644 326 -634Q319 -625 305 -618L283 -610Q271 -605 267 -591Q264 -578 273 -553L413 -118L361 -63L524 -562Q530 -581 527 -593Q523 -604 508 -611L486 -618Q473 -624 466 -634Q458 -643 458 -659ZM853 -72L853 -86L839 -88L839 -342Q839 -366 827 -380Q816 -393 795 -393Q778 -393 767 -385Q757 -377 757 -364L757 -341Q757 -305 736 -287Q715 -268 677 -268Q640 -268 623 -285Q606 -301 606 -329Q606 -361 631 -390Q655 -418 704 -436Q753 -453 825 -453Q913 -453 954 -418Q996 -383 996 -322L996 -112Q996 -104 1000 -98Q1004 -92 1014 -92Q1019 -92 1023 -94Q1026 -95 1029 -98Q1032 -100 1035 -102Q1038 -103 1042 -103Q1051 -103 1055 -95Q1060 -87 1060 -76Q1060 -55 1048 -36Q1035 -16 1012 -3Q988 10 956 10Q911 10 882 -13Q853 -36 853 -72ZM590 -102Q590 -167 643 -204Q696 -241 788 -241Q810 -241 831 -238Q851 -235 865 -229L849 -179Q838 -185 827 -188Q817 -191 803 -191Q778 -191 762 -175Q747 -160 747 -133Q747 -107 761 -93Q776 -79 799 -79Q818 -79 832 -87Q847 -94 856 -107L867 -59Q847 -26 807 -8Q767 10 720 10Q660 10 625 -21Q590 -52 590 -102ZM1460 -659Q1460 -678 1471 -689Q1483 -700 1506 -700L1649 -700Q1673 -700 1684 -689Q1695 -677 1695 -659Q1695 -644 1688 -635Q1681 -626 1667 -618L1650 -611Q1637 -604 1629 -593Q1621 -581 1611 -553L1472 -122Q1463 -98 1459 -84Q1454 -70 1454 -57L1454 -40Q1454 -21 1444 -10Q1433 0 1418 0L1281 0Q1266 0 1256 -10Q1246 -21 1246 -41L1246 -58Q1246 -67 1242 -79Q1238 -90 1234 -103L1083 -563Q1076 -584 1069 -593Q1062 -603 1049 -610L1033 -617Q1010 -629 1010 -659Q1010 -678 1021 -689Q1032 -700 1055 -700L1289 -700Q1313 -700 1324 -689Q1335 -678 1335 -659Q1335 -644 1328 -634Q1321 -625 1307 -618L1285 -610Q1273 -605 1269 -591Q1266 -578 1275 -553L1415 -118L1363 -63L1526 -562Q1532 -581 1529 -593Q1525 -604 1510 -611L1488 -618Q1475 -624 1468 -634Q1460 -643 1460 -659ZM1855 -72L1855 -86L1841 -88L1841 -342Q1841 -366 1829 -380Q1818 -393 1797 -393Q1780 -393 1769 -385Q1759 -377 1759 -364L1759 -341Q1759 -305 1738 -287Q1717 -268 1679 -268Q1642 -268 1625 -285Q1608 -301 1608 -329Q1608 -361 1633 -390Q1657 -418 1706 -436Q1755 -453 1827 -453Q1915 -453 1956 -418Q1998 -383 1998 -322L1998 -112Q1998 -104 2002 -98Q2006 -92 2016 -92Q2021 -92 2025 -94Q2028 -95 2031 -98Q2034 -100 2037 -102Q2040 -103 2044 -103Q2053 -103 2057 -95Q2062 -87 2062 -76Q2062 -55 2050 -36Q2037 -16 2014 -3Q1990 10 1958 10Q1913 10 1884 -13Q1855 -36 1855 -72ZM1592 -102Q1592 -167 1645 -204Q1698 -241 1790 -241Q1812 -241 1833 -238Q1853 -235 1867 -229L1851 -179Q1840 -185 1829 -188Q1819 -191 1805 -191Q1780 -191 1764 -175Q1749 -160 1749 -133Q1749 -107 1763 -93Q1778 -79 1801 -79Q1820 -79 1834 -87Q1849 -94 1858 -107L1869 -59Q1849 -26 1809 -8Q1769 10 1722 10Q1662 10 1627 -21Q1592 -52 1592 -102ZM2554 -598L2207 -32L2076 -82L2386 -82Q2404 -82 2418 -86Q2432 -89 2443 -97Q2454 -106 2463 -120Q2472 -134 2480 -154L2501 -210Q2511 -230 2524 -236Q2537 -243 2555 -239Q2572 -237 2579 -221Q2587 -205 2581 -182L2547 -42Q2539 -11 2526 3Q2514 17 2488 17Q2474 17 2462 13Q2450 8 2435 4Q2421 0 2400 0L2061 0Q2040 0 2029 -12Q2018 -24 2018 -43Q2018 -55 2023 -70Q2029 -85 2039 -103L2388 -673L2419 -617L2216 -617Q2194 -617 2179 -612Q2164 -606 2153 -593Q2142 -581 2133 -559L2119 -524Q2110 -502 2096 -494Q2082 -487 2063 -491Q2045 -495 2038 -508Q2031 -520 2034 -539L2059 -659Q2065 -690 2078 -704Q2092 -718 2114 -718Q2130 -718 2143 -714Q2156 -709 2171 -705Q2186 -700 2207 -700L2530 -700Q2551 -700 2562 -688Q2573 -677 2573 -657Q2573 -646 2569 -631Q2565 -617 2554 -598ZM2877 -72L2877 -94L2873 -96L2873 -296Q2873 -314 2869 -321Q2865 -329 2856 -333L2844 -335Q2833 -341 2828 -348Q2823 -355 2823 -367Q2823 -379 2831 -388Q2838 -397 2857 -404L2938 -436Q2961 -445 2973 -449Q2986 -452 2997 -452Q3013 -452 3021 -442Q3029 -432 3029 -415L3029 -117Q3029 -95 3033 -86Q3037 -78 3043 -74L3053 -70Q3063 -63 3068 -55Q3073 -46 3073 -34Q3073 -18 3063 -9Q3054 0 3037 0L2950 0Q2915 0 2896 -20Q2877 -40 2877 -72ZM2597 -131L2597 -296Q2597 -314 2593 -321Q2590 -329 2581 -333L2569 -335Q2558 -341 2553 -348Q2548 -355 2548 -367Q2548 -379 2556 -388Q2563 -397 2582 -404L2663 -436Q2685 -445 2698 -449Q2711 -452 2722 -452Q2738 -452 2746 -442Q2754 -432 2754 -415L2754 -171Q2754 -138 2768 -120Q2782 -103 2805 -103Q2822 -103 2838 -111Q2855 -118 2872 -135L2887 -149L2917 -111L2897 -90Q2843 -33 2799 -10Q2756 13 2715 13Q2661 13 2629 -25Q2597 -63 2597 -131Z',LX=8,LY=-718,LW=3065,LH=735;
 const c=platno.getContext('2d');if(!c||!window.Path2D){sekcija.remove();return}
 const UG=12,KO=8,BOJE=[[.15,.052,.02],[.098,.032,.012],[.215,.082,.032]];
 let W=0,H=0,D=1,len=10,cel=0,zrna=[],listovi=null,raf=0,poc=0,stanje=0,posao=0;
 /* zrna koja su pala ostaju na donjem platnu, a ona u vazduhu se crtaju na gornjem */
 const dno=document.createElement('canvas');dno.setAttribute('aria-hidden','true');sekcija.prepend(dno);
 const platn=(w,h)=>{const p=document.createElement('canvas');p.width=w;p.height=h;return p};

 /* jedno zrno: elipsoid ravniji sa jedne strane, sa žljebom po sredini */
 const oblik=(x,y,z)=>{const rz=z>0?.4:.58;let f=(Math.sqrt(x*x+y*y/.5+z*z/(rz*rz))-1)*.5;
  if(z>0){const g=(y-.075*Math.sin(x*2.7))/.085;f+=.17*Math.exp(-g*g)*(1-x*x*.55)}return f};
 const sjaj=(()=>{const l=Math.hypot(-.42,-.62,.72);return[-.42/l,-.62/l,.72/l]})();
 const nacrtajZrno=(px,red,kol)=>{const th=kol/UG*Math.PI,fi=red/KO*Math.PI*2+.18,ct=Math.cos(th),st=Math.sin(th),cf=Math.cos(fi),sf=Math.sin(fi),cn=Math.cos(.2),sn=Math.sin(.2),r=len*D/2,m=cel/2;
  /* sa ekrana u zrno: prvo ugao, pa nagib, pa okret oko duže ose */
  const f=(X,Y,Z)=>{const x=X*ct+Y*st,y=-X*st+Y*ct,x2=x*cn+Z*sn,z2=-x*sn+Z*cn;return oblik(x2,y*cf+z2*sf,-y*sf+z2*cf)};
  for(let j=0;j<cel;j++)for(let i=0;i<cel;i++){const X=(i+.5-m)/r,Y=(j+.5-m)/r;if(X*X+Y*Y>1.25)continue;
   let z=1.05,naj=9,nz=0,d=0;for(let k=0;k<26&&z>-1.05;k++){d=f(X,Y,z);if(d<naj){naj=d;nz=z}if(d<.006)break;z-=Math.max(.012,d*.85)}
   const al=Math.max(0,Math.min(1,1-(naj-.006)*r*1.3));if(al<=0)continue;z=nz;
   const e=.02,a=f(X,Y,z);let nx=f(X+e,Y,z)-a,ny=f(X,Y+e,z)-a,nn=f(X,Y,z+e)-a;const l=Math.hypot(nx,ny,nn)||1;nx/=l;ny/=l;nn/=l;
   const dif=Math.max(0,nx*sjaj[0]+ny*sjaj[1]+nn*sjaj[2]),hx=sjaj[0],hy=sjaj[1],hz=sjaj[2]+1,hl=Math.hypot(hx,hy,hz),sp=Math.max(0,(nx*hx+ny*hy+nn*hz)/hl);
   /* žljeb je tamniji */
   const x=X*ct+Y*st,y=-X*st+Y*ct,x2=x*cn+z*sn,z2=-x*sn+z*cn,by=y*cf+z2*sf,bz=-y*sf+z2*cf,g=(by-.075*Math.sin(x2*2.7))/.075,zl=bz>0?1-.72*Math.exp(-g*g):1;
   const sv=(.26+1.25*dif+.14*Math.max(0,ny))*zl,s1=(.16*Math.pow(sp,16)+.05*Math.pow(1-Math.max(0,nn),3))*zl;
   for(let b=0;b<3;b++){const o=((j+red*cel)*cel*UG+i+kol*cel)*4,q=px[b].data;for(let k=0;k<3;k++)q[o+k]=255*Math.pow(Math.min(1,BOJE[b][k]*sv+s1*(k?k>1?.72:.86:1)),1/2.2);q[o+3]=al*255}}};

 /* mjesta za zrna: prvo rub slova, da natpis bude oštar, pa unutrašnjost */
 const raspored=()=>{const uski=W<861,sir=Math.min(W-2*Math.max(18,Math.min(72,W*.042)),H*.62*LW/LH),s=sir/LW,vis=LH*s,x0=(W-sir)/2,y0=(H-vis)*.56;
  len=Math.max(8.2,sir/62);
  const w=Math.ceil(sir)+4,h=Math.ceil(vis)+4,p=platn(w,h),k=p.getContext('2d',{willReadFrequently:true});k.setTransform(s,0,0,s,2-LX*s,2-LY*s);k.fill(new Path2D(SLOVA));
  const a=k.getImageData(0,0,w,h).data,d=new Float32Array(w*h);for(let i=0;i<d.length;i++)d[i]=a[i*4+3]>127?1e4:0;
  const S=Math.SQRT2;for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x;if(d[i])d[i]=Math.min(d[i],d[i-1]+1,d[i-w]+1,d[i-w-1]+S,d[i-w+1]+S)}
  for(let y=h-2;y>0;y--)for(let x=w-2;x>0;x--){const i=y*w+x;if(d[i])d[i]=Math.min(d[i],d[i+1]+1,d[i+w]+1,d[i+w+1]+S,d[i+w-1]+S)}
  const G=len*.6,gw=Math.ceil(w/G)+1,mr=new Map(),van=[];
  const probaj=(x,y,r,ug,dub)=>{const gx=x/G|0,gy=y/G|0;for(let q=gy-1;q<=gy+1;q++)for(let e=gx-1;e<=gx+1;e++)for(const o of mr.get(q*gw+e)||[])if((o.x-x)**2+(o.y-y)**2<r*r)return;
   const o={x,y,ug,dub},kl=gy*gw+gx;mr.has(kl)?mr.get(kl).push(o):mr.set(kl,[o]);van.push(o)};
  const mijesaj=n=>{for(let i=n.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[n[i],n[j]]=[n[j],n[i]]}return n};
  const rub=[],un=[],R=len*.34;for(let i=0;i<d.length;i++)if(d[i]){if(Math.abs(d[i]-R)<=.75)rub.push(i);else if(d[i]>R)un.push(i)}
  for(const i of mijesaj(rub)){const x=i%w,y=i/w|0;probaj(x,y,len*.56,Math.atan2(d[i+w]-d[i-w],d[i+1]-d[i-1])+Math.PI/2+(Math.random()-.5)*.35,d[i])}
  for(const i of mijesaj(un))probaj(i%w,i/w|0,len*.47,Math.random()*Math.PI,d[i]);
  /* niža zrna padaju prva, pa se slova pune odozdo */
  zrna=van.map(o=>{const v=o.y/h,X=x0+o.x-2,Y=y0+o.y-2,put=Y+len*2+Math.random()*60;return{x:X,y:Y,put,pod:Math.min(len*.62,o.dub),x1:X+(Math.random()-.5)*W*.09,t0:(1-v)*1150+Math.random()*430,T:760*Math.sqrt(put/H),skok:len*(.25+Math.random()*.6),
   kol:Math.round(o.ug/Math.PI*UG)+UG*4,red:Math.random()<.68?(Math.random()<.5?0:Math.random()<.5?1:7):3+(Math.random()*3|0),okr:(Math.random()<.5?-1:1)*(8+Math.random()*12|0),okk:(Math.random()-.5)*16|0,b:Math.random()*3|0}});
  zrna.sort((a,b)=>b.y-a.y);
  /* nekoliko zrna proleti pored natpisa */
  for(let i=0,n=uski?16:34;i<n;i++){const put=H+len*6;zrna.push({mimo:1,x:Math.random()*W,x1:Math.random()*W,y:H+len*3,put,t0:Math.random()*1500,T:820+Math.random()*250,skok:0,kol:UG*4,red:0,okr:14+Math.random()*10|0,okk:(Math.random()-.5)*20|0,b:i%3,v:1.15+Math.random()*.75})}
 };

 const sprem=()=>{const w=platno.clientWidth,h=platno.clientHeight;if(!w||!h)return;stani();W=w;H=h;D=Math.min(devicePixelRatio||1,W<861?3:2);platno.width=Math.round(W*D);platno.height=Math.round(H*D);raspored();
  cel=Math.ceil(len*D*1.36);dno.width=platno.width;dno.height=platno.height;listovi=null;stanje=1;
  /* sličice zrna se prave u komadima, da skrolanje ostane glatko */
  const px=BOJE.map(()=>new ImageData(cel*UG,cel*KO)),moj=++posao;let n=0;
  const korak=()=>{if(moj!==posao)return;const t=performance.now();while(n<UG*KO&&(mirno||performance.now()-t<7)){nacrtajZrno(px,n/UG|0,n%UG);n++}
   if(n<UG*KO)return void requestAnimationFrame(korak);
   listovi=px.map(q=>{const a=platn(q.width,q.height),b=platn(q.width,q.height),k=b.getContext('2d');a.getContext('2d').putImageData(q,0,0);k.shadowColor='rgba(35,14,5,.5)';k.shadowBlur=len*D*.13;k.shadowOffsetY=len*D*.07;k.drawImage(a,0,0);return b});
   stanje=2;if(mirno)gotovo();else if(vidljiv)kreni()};korak()};
 const crtaj=(k,z,x,y,kol,red)=>{const v=cel*(z.v||1);k.drawImage(listovi[z.b],((kol%UG+UG)%UG)*cel,((red%KO+KO)%KO)*cel,cel,cel,Math.round(x*D-v/2),Math.round(y*D-v/2),v,v)};
 /* palo zrno; ispod njega je tamna sjena koja popuni rupice, ali ne izlazi iz slova */
 const spusti=z=>{const k=dno.getContext('2d');crtaj(k,z,z.x,z.y,z.kol,z.red);k.globalCompositeOperation='destination-over';k.fillStyle='#2f170c';k.beginPath();k.arc(z.x*D,z.y*D,z.pod*D,0,7);k.fill();k.globalCompositeOperation='source-over'};
 const gotovo=()=>{for(const z of zrna)if(!z.mimo)spusti(z);stanje=4};
 const slika=()=>{const t=performance.now()-poc,let_=[];let ima=false;
  for(const z of zrna){if(z.sjeo)continue;const u=(t-z.t0)/z.T;if(u<0){ima=true;continue}
   if(u>=1){const q=z.skok?(t-z.t0-z.T)/170:1;if(q>=1){z.sjeo=1;if(!z.mimo)spusti(z);continue}
    ima=true;let_.push(z,z.x,z.y-z.skok*4*q*(1-q),z.kol,z.red+(q<.5?1:0));continue}
   ima=true;let_.push(z,z.x1+(z.x-z.x1)*u,z.y-z.put*(1-u*u),z.kol+Math.round(z.okk*(1-u)),z.red+1+Math.round(z.okr*(1-u)))}
  c.clearRect(0,0,platno.width,platno.height);for(let i=0;i<let_.length;i+=5)crtaj(c,let_[i],let_[i+1],let_[i+2],let_[i+3],let_[i+4]);
  if(ima)raf=requestAnimationFrame(slika);else{raf=0;stanje=4}};
 const stani=()=>{cancelAnimationFrame(raf);raf=0};
 const kreni=()=>{if(stanje!==2)return;stanje=3;poc=performance.now();raf=requestAnimationFrame(slika)};
 const isprazni=()=>{if(stanje<3||mirno)return;stani();for(const z of zrna)z.sjeo=0;dno.getContext('2d').clearRect(0,0,dno.width,dno.height);c.clearRect(0,0,platno.width,platno.height);stanje=2};

 let vidljiv=false;
 /* zrna se pripreme prije nego što posjetilac stigne, padaju kad je sekcija dopola na ekranu, a kad ode sa ekrana kreće se ispočetka */
 new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();sprem();new ResizeObserver(()=>{if(platno.clientWidth!==W||Math.abs(platno.clientHeight-H)>1)sprem()}).observe(platno)}},{rootMargin:'1400px 0px'}).observe(sekcija);
 new IntersectionObserver(e=>{const r=e[e.length-1];if(!r.isIntersecting){vidljiv=false;isprazni()}else if(r.intersectionRatio>=.5){vidljiv=true;kreni()}},{threshold:[0,.5]}).observe(sekcija);
};
