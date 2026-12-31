{
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];

/* ---------- ponuda (cijene sa va-va-zu-menu.vercel.app) ---------- */
$('#grupe').innerHTML=GRUPE.map(g=>`<article id="p-${g.img}"><img src="img/${g.img}-m.webp" alt="${g.alt}" width="1000" height="1000" loading="lazy" decoding="async"><h2 data-r>${g.t}</h2><ul>${g.s.map(([n,c,o])=>`<li data-f><b><i>${n}</i>${o?`<small>${o}</small>`:''}</b><span>${c} din</span></li>`).join('')}</ul>${g.btn?'<a class="btn" href="/menu/" data-f>Pogledaj cijeli meni</a>':''}</article>`).join('');

/* ---------- jezik: bosanski je u HTML-u, ostali su u prevod.js ---------- */
let jezik='bs';try{const s=localStorage.getItem('vavazu-jezik');if(JEZICI.some(j=>j.id===s))jezik=s}catch{}
const izabran=()=>JEZICI.find(j=>j.id===jezik),imaPrevod=x=>JEZICI.some(j=>j.r&&x in j.r);
const t=x=>{const {r,din}=izabran();return r?r[x]??(din?x.replace(/^(\d+) din$/,'$1 '+din):x):x};
const zastava=j=>`<svg viewBox="0 0 24 24" aria-hidden="true">${j.z}</svg>`;
$('#jez').innerHTML='<button type="button" aria-expanded="false" aria-controls="jezici"></button><div id="jezici" role="group">'+JEZICI.map(j=>`<button type="button" lang="${j.lang||j.id}" data-j="${j.id}">${zastava(j)}${j.ime}</button>`).join('')+'</div>';
const cvorovi=[],atributi=[];
const NASLOVI='h1,[data-r],#q';   // ove dijeli animacija na riječi, pa se prevode posebno
const popisi=()=>{const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:n=>!n.data.trim()||n.parentElement.closest('script,style,#load,#pred,#stat,#satT,#jez,'+NASLOVI)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});let n;while(n=w.nextNode()){const x=n.data.trim().replace(/\s+/g,' ');if(imaPrevod(x)||/^\d+ din$/.test(x))cvorovi.push([n,x])}
 $$('[alt],[aria-label]').forEach(e=>['alt','aria-label'].forEach(a=>{const x=e.getAttribute(a);if(x&&imaPrevod(x))atributi.push([e,a,x])}));
 $$(NASLOVI).forEach(e=>e.bs=e.textContent.trim())};
const prevedi=()=>{document.documentElement.lang=izabran().lang||jezik;cvorovi.forEach(([n,x])=>n.data=t(x));atributi.forEach(([e,a,x])=>e.setAttribute(a,t(x)));
 const j=izabran(),b=$('#jez>button');b.innerHTML=zastava(j)+'<b>'+j.id.toUpperCase()+'</b><svg class="str" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';b.setAttribute('aria-label',t('Jezik')+': '+j.ime);$('#jezici').setAttribute('aria-label',t('Jezik'));$$('#jezici button').forEach(e=>e.setAttribute('aria-pressed',e.dataset.j===jezik))};
popisi();prevedi();$$(NASLOVI).forEach(e=>e.textContent=t(e.bs));

/* ---------- vrijeme u Sjenici ---------- */
const sada=()=>{const p=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Belgrade',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()),v=k=>+p.find(x=>x.type===k).value;return v('hour')+v('minute')/60};
const status=()=>{const o=sada()>=8;$('#stat').textContent=t(o?'Sada otvoreno':'Sada zatvoreno');$('#stat').classList.toggle('on',o)};
status();setInterval(status,60000);

/* ---------- klizač kroz dan ---------- */

const sat=$('#sat');
const tacno=h=>{const m=Math.min(1435,Math.round(h*12)*5);return String(m/60|0).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
const svj=Rasvjeta($('#dan'),$('#platno'));let pice='';
const setDan=()=>{const h=+sat.value,d=DAN.filter(x=>x[0]<=h).pop(),o=$('#pred');$('#satT').textContent=tacno(h);
 if(d[1]!==pice){const prvi=!pice;pice=d[1];const upisi=()=>{$('strong',o).textContent=t(pice);$('span',o).textContent=t(DAN.find(x=>x[1]===pice)[2]);o.classList.remove('m')};if(prvi)upisi();else{o.classList.add('m');clearTimeout(o.t);o.t=setTimeout(upisi,170)}}
 $('#dan').style.setProperty('--n',Math.min(1,Math.max(0,(h-15.5)/4)).toFixed(3));sat.setAttribute('aria-valuetext',tacno(h)+', '+t(d[1]));svj.sat=h;svj.budi()};
let dirao=false;
sat.addEventListener('input',()=>{dirao=true;svj.rucno.fill(null);setDan()});
{const m=$('#mjesto');m.addEventListener('click',e=>{const i=svj.lampa(e.clientX,e.clientY);if(i>=0){dirao=true;svj.prekini(i)}});
 m.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')m.classList.toggle('lampa',svj.lampa(e.clientX,e.clientY)>=0)})}
setDan();
/* promjena jezika bez ponovnog učitavanja; ponoviNaslove se zamijeni kad animacije krenu */
let ponoviNaslove=()=>$$(NASLOVI).forEach(e=>e.textContent=t(e.bs));
const promijeni=j=>{if(j===jezik)return;jezik=j;try{localStorage.setItem('vavazu-jezik',jezik)}catch{}
 prevedi();status();pice='';setDan();ponoviNaslove()};
const jezici=o=>$('#jez>button').setAttribute('aria-expanded',o);
{const k=$('#jez'),b=$('#jez>button'),otvoren=()=>b.getAttribute('aria-expanded')==='true';
 b.onclick=()=>jezici(!otvoren());
 $('#jezici').onclick=e=>{const x=e.target.closest('button');if(!x)return;jezici(false);b.focus({preventScroll:true});promijeni(x.dataset.j)};
 document.addEventListener('pointerdown',e=>{if(!k.contains(e.target))jezici(false)});
 k.addEventListener('focusout',e=>{if(e.relatedTarget&&!k.contains(e.relatedTarget))jezici(false)});
 document.addEventListener('keydown',e=>{if(!otvoren())return;
  if(e.key==='Escape'){e.stopPropagation();jezici(false);b.focus({preventScroll:true})}
  else if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();const s=$$('#jezici button'),i=s.indexOf(document.activeElement),d=e.key==='ArrowDown'?1:-1;s[i<0?(d>0?0:s.length-1):(i+d+s.length)%s.length].focus()}})}

/* ---------- mapa: Google satelitski snimak se traži tek kad posjetilac dođe blizu ---------- */
{const m=$('#mapa'),p=new IntersectionObserver(e=>{if(!e.some(x=>x.isIntersecting))return;p.disconnect();const f=document.createElement('iframe');f.src='https://www.google.com/maps?ll=43.2722817,20.0036879&z=19&t=k&hl='+(jezik==='sr'?'bs':jezik)+/* za srpski Google daje ćirilicu */'&output=embed';f.title='Google Maps';f.tabIndex=-1;f.setAttribute('aria-hidden','true');m.append(f)},{rootMargin:'300px 0px'});p.observe(m)}

/* ---------- telefon: navigacija ---------- */
{const b=$('#mbtn'),m=$('#mm'),n=$('#nav'),z=o=>{b.setAttribute('aria-expanded',o);m.classList.toggle('on',o);n.classList.toggle('otv',o);document.documentElement.style.overflow=o?'hidden':'';if(!o&&m.contains(document.activeElement))b.focus()};
b.onclick=()=>z(b.getAttribute('aria-expanded')!=='true');m.addEventListener('click',e=>{if(e.target.closest('a'))z(false)});addEventListener('keydown',e=>{if(e.key==='Escape'&&m.classList.contains('on'))z(false)});}

/* ---------- animacije ---------- */
const load=$('#load'),mirno=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* prvi put kad se sekcija otvori, dan sam prođe od jutra do večeri */
Solja($('#solja'),$('#soljaP'),mirno);
if(mirno){svj.mir();sat.value=20.8;setDan()}
else{const p=new IntersectionObserver(e=>{if(!e[0].isIntersecting)return;p.disconnect();const t0=performance.now()+350,T=5200;const k=n=>{if(dirao)return;const u=Math.min(1,Math.max(0,(n-t0)/T)),q=u<.5?2*u*u:1-(-2*u+2)**2/2;sat.value=8+12.8*q;setDan();if(u<1)requestAnimationFrame(k)};requestAnimationFrame(k)},{threshold:.55});p.observe($('#dan'))}
if(!window.gsap||!window.ScrollTrigger||mirno){load.remove();$$('#pice .stage img').slice(1).forEach(i=>i.remove());if(innerWidth>860)$('#istorijat').style.overflowX='auto'}
else{
document.documentElement.classList.add('anim');
gsap.registerPlugin(ScrollTrigger);ScrollTrigger.config({ignoreMobileResize:true});
const split=el=>{const t=el.textContent.trim();el.setAttribute('aria-label',t);if(!/^H/.test(el.tagName))el.setAttribute('role','text');el.innerHTML=t.split(/\s+/).map(w=>`<span class="w" aria-hidden="true"><i>${w}</i></span>`).join(' ');return $$('.w>i',el)};
const h1=split($('h1'));gsap.set(h1,{yPercent:120});gsap.set('#vrh .in>div',{autoAlpha:0,y:30});gsap.set('#nav',{autoAlpha:0});

/* preloader: Va, Va, Zu se pojavljuju sa učitavanjem, pa se između njih otvara slika */
const slova=$$('#load b'),gap=$('#gap'),pic=$('#load img'),L=$('#L'),R=$('#R');
gsap.set(slova,{yPercent:115});
document.documentElement.style.overflow='hidden';
const hero=()=>{document.documentElement.style.overflow='';gsap.timeline().to(h1,{yPercent:0,duration:1.1,stagger:.07,ease:'power4.out'}).to('#vrh .in>div',{autoAlpha:1,y:0,duration:.8,ease:'power3.out'},.45).to('#nav',{autoAlpha:1,duration:.6},.5)};
const intro=()=>{
 const c={l:0,r:0,t:0,b:0,rad:0},W=innerWidth,H=innerHeight;let s;
 const put=()=>{pic.style.clipPath=`inset(${c.t}px ${c.r}px ${c.b}px ${c.l}px round ${c.rad}px)`};
 const mjera=()=>{const q=gap.getBoundingClientRect();Object.assign(c,{l:q.left,r:W-q.right,t:q.top,b:H-q.bottom,rad:Math.min(18,q.width/2)});put()};
 const tl=gsap.timeline({onComplete(){load.remove();ScrollTrigger.refresh()}});
 tl.set(pic,{visibility:'visible'}).to('#pct',{autoAlpha:0,duration:.3},0)
  .to(gap,{width:Math.min(W*.2,300),duration:.95,ease:'power3.inOut',onUpdate:mjera},.05)
  .fromTo(pic,{scale:1},{scale:1,duration:.01})
  .add(()=>{mjera();s={...c}})
  .to({p:0},{p:1,duration:1.35,ease:'expo.inOut',onUpdate(){const p=this.targets()[0].p,k=1-p;for(const a of['l','r','t','b','rad'])c[a]=s[a]*k;put();
    gsap.set(L,{x:-s.l*p});gsap.set(R,{x:s.r*p})}},'+=.12')
  .add(hero,'-=.3');
 load.addEventListener('click',()=>tl.timeScale(4));
};
const slike=[innerWidth>860?'hero':'luster'];const pp={v:0};
const proc=(v,d)=>gsap.to(pp,{v,duration:d,overwrite:true,ease:'power2.out',onUpdate:()=>$('#pct').textContent=`${t('Pristavljamo kafu,')} ${Math.round(pp.v)}%`});proc(80,2.5);const step=()=>proc(100,.5);
const ucitano=slike.map(n=>new Promise(r=>{const i=new Image();i.onload=i.onerror=()=>{step();r()};i.src=`img/${n}.webp`}));
const slovaIn=new Promise(r=>(document.fonts?.ready||Promise.resolve()).then(()=>gsap.to(slova,{yPercent:0,duration:.85,stagger:.24,ease:'power4.out',onComplete:r})));
Promise.race([Promise.all([slovaIn,...ucitano]),new Promise(r=>setTimeout(r,6000))]).then(()=>setTimeout(intro,150));

/* hero: slika ostaje dok sadržaj odlazi, i lagano prati miša */
gsap.to('#vrh .pic',{yPercent:22,scale:1.08,ease:'none',scrollTrigger:{trigger:'#vrh',start:'top top',end:'bottom top',scrub:true}});
if(matchMedia('(hover:hover)').matches){gsap.set('#vrh .pic img',{scale:1});const x=gsap.quickTo('#vrh .pic img','x',{duration:1.2,ease:'power3'}),y=gsap.quickTo('#vrh .pic img','y',{duration:1.2,ease:'power3'});let on=0;
 $('#vrh').addEventListener('pointermove',e=>{if($('#load'))return;if(!on){on=1;gsap.to('#vrh .pic img',{scale:1.05,duration:1.2})}x((.5-e.clientX/innerWidth)*36);y((.5-e.clientY/innerHeight)*24)})}

/* ime: slogovi izrastaju u imena */
{const t=gsap.timeline({scrollTrigger:{trigger:'#ime',start:'top top',end:'bottom bottom',scrub:.5}});
$$('#ime .n>div').forEach((d,i)=>t.from($$('s',d),{yPercent:115,duration:.6,stagger:.12,ease:'power2.out'},i*.8));
t.from('#ime .t>*',{autoAlpha:0,y:40,duration:.6,stagger:.25},.3).to({},{duration:.5})}

/* istorijat i ponuda; pin mora biti napravljen prije sekcija ispod njega */
const mm=gsap.matchMedia();
/* fotografija: okvir se otvara i ispravlja, a slika se u njemu smiruje */
const okvir=(p,i,st)=>gsap.timeline({defaults:{ease:'none'},scrollTrigger:st}).fromTo(p,{clipPath:'inset(22% 16% 22% 16% round 60px)',rotation:i%2?5:-5},{clipPath:'inset(0% 0% 0% 0% round 20px)',rotation:0},0).fromTo($('img',p),{scale:1.35},{scale:1},0);
mm.add('(min-width:861px)',()=>{const im=$$('#pice .stage img'),ar=$$('#pice article');
/* istorijat: vodoravna traka */
 const tr=$('#traka'),d=()=>tr.scrollWidth-innerWidth;
 const h=gsap.to(tr,{x:()=>-d(),ease:'none',scrollTrigger:{trigger:'#istorijat',start:'top top',end:()=>'+='+d(),pin:true,scrub:.5,invalidateOnRefresh:true}});
 $$('#traka .g').forEach(g=>gsap.from(g,{xPercent:26,ease:'none',scrollTrigger:{containerAnimation:h,trigger:g.closest('#traka>div'),start:'left right',end:'left 10%',scrub:true}}));
 $$('#traka picture').forEach((p,i)=>{okvir(p,i,{containerAnimation:h,trigger:p,start:'left 98%',end:'left 48%',scrub:true});
  gsap.fromTo(p,{y:36},{y:-36,ease:'none',scrollTrigger:{containerAnimation:h,trigger:p,start:'left right',end:'right left',scrub:true}})});
/* ponuda */
 im.slice(1).forEach((m,i)=>gsap.fromTo(m,{clipPath:'inset(100% 0 0 0)'},{clipPath:'inset(0% 0 0 0)',ease:'none',scrollTrigger:{trigger:ar[i+1],start:'top 85%',end:'top 15%',scrub:true}}));
 im.forEach((m,i)=>gsap.fromTo(m,{scale:1.14},{scale:1,ease:'none',scrollTrigger:{trigger:ar[i],start:'top bottom',end:'bottom top',scrub:true}}));
});
mm.add('(max-width:860px)',()=>{$$('#traka picture').forEach((p,i)=>okvir(p,i,{trigger:p,start:'top 98%',end:'top 50%',scrub:.4}));$$('#traka .g').forEach(g=>gsap.from(g,{xPercent:18,ease:'none',scrollTrigger:{trigger:g,start:'top bottom',end:'top 45%',scrub:true}}))});

/* sto: slika se otvara i polako klizi */
gsap.fromTo('#dolazak .s',{clipPath:'inset(18% 0 18% 40%)'},{clipPath:'inset(0% 0 0% 0%)',ease:'none',scrollTrigger:{trigger:'#dolazak',start:'top 85%',end:'top 15%',scrub:true}});
gsap.fromTo('#dolazak .s img',{yPercent:-6},{yPercent:6,ease:'none',scrollTrigger:{trigger:'#dolazak',start:'top bottom',end:'bottom top',scrub:true}});

/* mapa: ravna ploča se pri skrolanju nagne u prostor, a oznaka ostaje uspravna */
gsap.fromTo('.mapa',{'--rx':'32deg','--rz':'-4deg'},{'--rx':'52deg','--rz':'-16deg',ease:'none',scrollTrigger:{trigger:'.mapa',start:'top 95%',end:'center 72%',scrub:.5}});

/* neon se pali */
gsap.timeline({scrollTrigger:{trigger:'#neon',start:'top 45%',toggleActions:'play none none reset'}}).set('#neon img',{filter:'brightness(.16) saturate(.4)'}).to('#neon img',{keyframes:[{filter:'brightness(.9) saturate(1)',duration:.05,delay:.35},{filter:'brightness(.2) saturate(.5)',duration:.07},{filter:'brightness(1) saturate(1)',duration:.05,delay:.18},{filter:'brightness(.35) saturate(.6)',duration:.06},{filter:'brightness(1.25) saturate(1.1)',duration:.08,delay:.12},{filter:'brightness(1) saturate(1)',duration:.7}]});

/* citat: riječ po riječ */
let mq;const citat=()=>{mq?.revert();mq=gsap.matchMedia();const q=$('#q'),tekst=t(q.bs);q.setAttribute('role','text');q.setAttribute('aria-label',tekst);q.innerHTML=tekst.split(' ').map(w=>`<span class="z" aria-hidden="true">${w}</span>`).join(' ');
mq.add('(min-width:861px)',()=>{gsap.from('#q .z',{opacity:.14,stagger:.1,ease:'none',scrollTrigger:{trigger:q,start:'top 78%',end:'bottom 45%',scrub:true}})});
/* telefon: natpis u krupnom planu -> cijeli lokal -> citat */
mq.add('(max-width:860px)',()=>{const f=$('#citat .fix'),k=$('#citat .kadar'),NX=.818,NY=.787;
 const m=()=>{const W=k.clientWidth,H=k.clientHeight,w=f.offsetWidth,h=f.offsetHeight,s=1.02*Math.max(2,H*.48/(h*(1-NY)),W*.5/(w*(1-NX)));return{x:W*.5-(W-w*(1-NX)),y:H*.52-(H-h*(1-NY)),s}};
 gsap.set(f,{transformOrigin:NX*100+'% '+NY*100+'%'});
 const tl=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:'#citat',start:'top top',end:'bottom bottom',scrub:.5,invalidateOnRefresh:true}});
 tl.fromTo(f,{x:()=>m().x,y:()=>m().y,scale:()=>m().s},{x:0,y:0,scale:1,duration:1,ease:'power2.inOut'},.05)
  .fromTo('#citat .tama',{opacity:1},{opacity:0,duration:.62,ease:'power1.in'},.12)
  .fromTo('#q .z',{opacity:0,y:22},{opacity:1,y:0,duration:.16,stagger:.055,ease:'power2.out'},.72)
  .fromTo('#citat footer',{opacity:0},{opacity:1,duration:.18},'-=.05').to({},{duration:.25})})};
citat();

/* račun izlazi iz kase */
/* broj stipendija: stupci rastu jedan za drugim */
gsap.from('.rast i',{scaleY:0,duration:.9,stagger:.14,ease:'power3.out',scrollTrigger:{trigger:'.rast',start:'top 82%'}});
gsap.from('.rast b',{autoAlpha:0,y:18,duration:.6,stagger:.14,ease:'power3.out',scrollTrigger:{trigger:'.rast',start:'top 82%'}});
/* tabla: kreda ispisuje redove, pa nacrta šoljicu sa diplomskom kapom */
{const t=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:'.tabla',start:'top 72%'}}),
 pisi=(e,d,p)=>t.fromTo(e,{clipPath:'inset(-10% 100% -10% 0%)'},{clipPath:'inset(-10% 0% -10% 0%)',duration:d},p),
 crtaj=(e,d,p)=>t.fromTo(e,{strokeDashoffset:1.05,autoAlpha:0},{strokeDashoffset:0,autoAlpha:1,duration:d},p);
 pisi('.ploha h3',.8);crtaj('.crta path',.35);
 $$('.ploha li').forEach(l=>{crtaj($('path',l),.22,'>.06');pisi($('span',l),.45,'>-.04')});
 pisi('.dno b',.6,'>.1');$$('.crtez path').forEach(e=>crtaj(e,.3,'>-.02'));t.timeScale(3)}

/* naslovi i tekst */
const naslov=e=>{if(e.tw){e.tw.scrollTrigger?.kill();e.tw.kill();e.textContent=t(e.bs)}
 e.tw=gsap.from(split(e),{yPercent:120,duration:1,stagger:.07,ease:'power4.out',scrollTrigger:{trigger:e,start:'top 86%',toggleActions:'play none none reverse'}})};
$$('[data-r]').forEach(naslov);
ponoviNaslove=()=>{$('h1').textContent=t($('h1').bs);split($('h1'));$$('[data-r]').forEach(naslov);citat();ScrollTrigger.sort();ScrollTrigger.refresh()};
gsap.set('[data-f]',{autoAlpha:0,y:34});
ScrollTrigger.batch('[data-f]',{start:'top 92%',onEnter:b=>gsap.to(b,{autoAlpha:1,y:0,duration:.8,stagger:.07,ease:'power3.out',overwrite:true})});

/* kraj */
gsap.from('#kraj .big span',{yPercent:85,stagger:.12,ease:'none',scrollTrigger:{trigger:'#kraj',start:'top bottom',end:'bottom bottom',scrub:true}});

/* navigacija mijenja boju i sklanja se pri skrolanju nadolje */
const nav=$('#nav');
$$('[data-nav=dark]').forEach(s=>ScrollTrigger.create({trigger:s.id==='istorijat'?(s.closest('.pin-spacer')||s):s,start:'top 40px',end:'bottom 40px',toggleClass:{targets:nav,className:'dark'}}));
ScrollTrigger.create({start:0,end:'max',onUpdate:s=>{if(nav.classList.toggle('up',s.direction>0&&s.scroll()>300))jezici(false)}});
nav.addEventListener('focusin',()=>nav.classList.remove('up'));
document.fonts?.ready.then(()=>ScrollTrigger.refresh());
}
}
