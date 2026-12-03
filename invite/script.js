(()=>{'use strict';
const $=id=>document.getElementById(id),world=$('scrollWorld'),stage=$('cinemaStage'),scenes=[...document.querySelectorAll('.scene')],canvas=$('goldCanvas'),ctx=canvas.getContext('2d',{alpha:true}),progressFill=$('progressFill'),sceneCounter=$('sceneCounter');
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;const bn=n=>String(n).replace(/[0-9]/g,d=>'০১২৩৪৫৬৭৮৯'[+d]);const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
let target=0,current=0,raf=0,lastDraw=0,activeScene=-1,particles=[],w=0,h=0,dpr=1,hidden=document.hidden;
const particleCount=65;
function resize(){w=innerWidth;h=innerHeight;dpr=Math.min(devicePixelRatio||1,1.5);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);canvas.style.width=w+'px';canvas.style.height=h+'px';ctx.setTransform(dpr,0,0,dpr,0,0);particles=Array.from({length:particleCount},(_,i)=>({x:Math.random()*w,y:Math.random()*h,r:.45+Math.random()*1.8,a:.18+Math.random()*.65,s:.12+Math.random()*.42,p:i/particleCount,phase:Math.random()*6.28}));drawCanvas(current,true)}
function readScroll(){const max=Math.max(1,world.offsetHeight-innerHeight);target=clamp(scrollY/max,0,1);if(!raf&&!hidden)raf=requestAnimationFrame(tick)}
function setScene(index,progress){if(index!==activeScene){activeScene=index;scenes.forEach((s,i)=>{s.classList.toggle('is-active',i===index);s.classList.remove('is-revealed')});sceneCounter.innerHTML=bn(String(index+1).padStart(2,'0'))+' <i>/ ০৫</i>';}
scenes.forEach((s,i)=>{const delta=Math.abs(progress-i);const opacity=clamp(1-delta*1.65,0,1);const y=(i-progress)*38;const scale=1-Math.min(.025,delta*.025);s.style.opacity=opacity.toFixed(3);s.style.transform='translate3d(0,'+y.toFixed(2)+'px,0) scale('+scale.toFixed(3)+')';if(i===index&&opacity>.72)s.classList.add('is-revealed');});progressFill.style.transform='scaleX('+(progress/4).toFixed(4)+')';}
function tick(now){raf=0;if(hidden)return;const diff=target-current;current+=diff*(reduced?1:.105);if(Math.abs(diff)<.0007)current=target;const p=current*4,index=Math.min(4,Math.floor(p+.00001));setScene(index,p);if(now-lastDraw>24){drawCanvas(current,false);lastDraw=now;}if(current!==target)raf=requestAnimationFrame(tick);}
function drawCanvas(progress,staticFrame){ctx.clearRect(0,0,w,h);const scene=Math.min(4,Math.floor(progress*4+.00001)),local=progress*4-scene;const t=performance.now()*.00018;
const cx=w*.5,cy=h*.48;
ctx.save();ctx.globalCompositeOperation='lighter';
for(let i=0;i<particles.length;i++){const p=particles[i];let x=p.x,y=p.y,r=p.r,alpha=p.a;
if(scene===0){const angle=p.p*Math.PI*2+t*.22;const radius=(.08+.29*((i%9)/9))*Math.min(w,h);x=cx+Math.cos(angle)*radius;y=cy+Math.sin(angle)*radius*.65+Math.sin(t+p.phase)*8;r+=.35;}
else if(scene===1){const angle=p.p*Math.PI*2;x=cx+Math.cos(angle)*(w*.34)+Math.sin(t+p.phase)*12;y=cy+Math.sin(angle)*(h*.27);alpha*=.75;}
else if(scene===2){x=(p.x+Math.sin(t*1.7+p.phase)*17+w)%w;y=(p.y-t*12*p.s+h)%h;alpha*=.65;}
else if(scene===3){const angle=p.p*Math.PI*2+t*.08;const radius=(.12+.31*((i%11)/11))*Math.min(w,h);x=cx+Math.cos(angle)*radius;y=cy+Math.sin(angle)*radius*.75;r=.8+Math.abs(Math.sin(t+p.phase))*1.2;}
else{x=(p.x+Math.sin(t+p.phase)*11+w)%w;y=(p.y-t*8*p.s+h)%h;alpha*=.42;}
const pulse=.65+.35*Math.sin(t*2+p.phase);ctx.globalAlpha=alpha*pulse;ctx.fillStyle='#e8c577';ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
if(scene===1&&i%4===0){const next=particles[(i+1)%particles.length];let nx=cx+Math.cos(next.p*Math.PI*2)*(w*.34),ny=cy+Math.sin(next.p*Math.PI*2)*(h*.27);ctx.globalAlpha=.12;ctx.strokeStyle='#d8b56d';ctx.lineWidth=.65;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(nx,ny);ctx.stroke();}
}
if(scene===0){for(let k=0;k<3;k++){ctx.globalAlpha=.12-k*.025;ctx.strokeStyle='#d8b76d';ctx.lineWidth=1;ctx.beginPath();ctx.arc(cx,cy,Math.min(w,h)*(.13+k*.055)+Math.sin(t+k)*3,0,Math.PI*2);ctx.stroke();}}
if(scene===3){for(let k=0;k<3;k++){ctx.globalAlpha=.18-k*.04;ctx.strokeStyle='#d9b66d';ctx.lineWidth=1;ctx.beginPath();ctx.arc(cx,cy,Math.min(w,h)*(.15+k*.12)+Math.sin(t*2+k)*4,0,Math.PI*2);ctx.stroke();}}
ctx.restore();if(!staticFrame&&Math.abs(target-current)>.001)return;}
window.addEventListener('scroll',readScroll,{passive:true});window.addEventListener('resize',()=>{resize();readScroll()},{passive:true});resize();readScroll();
document.addEventListener('visibilitychange',()=>{hidden=document.hidden;document.body.classList.toggle('is-hidden',hidden);if(hidden){if(raf)cancelAnimationFrame(raf);raf=0;}else{readScroll();drawCanvas(current,true);}});

// Curtain reveal and audio are both initiated directly from the opening tap.
const curtain=$('curtain'),open=$('openInvitation'),audio=$('bgMusic'),musicButton=$('musicToggle');let manuallyMuted=false,wasPlaying=false,fadeRaf=0;
audio.volume=0;function musicState(on){musicButton.classList.toggle('is-playing',on);musicButton.setAttribute('aria-pressed',String(on));}
function fadeAudio(){if(fadeRaf)cancelAnimationFrame(fadeRaf);audio.volume=0;const start=performance.now();const frame=now=>{const k=Math.min(1,(now-start)/1500);audio.volume=k;if(k<1)fadeRaf=requestAnimationFrame(frame);else fadeRaf=0;};fadeRaf=requestAnimationFrame(frame);}
async function playMusic(){if(manuallyMuted)return;try{if(audio.paused)await audio.play();fadeAudio();musicState(true);}catch(_){musicState(false);}}
function stopMusic(manual){if(manual)manuallyMuted=true;if(fadeRaf){cancelAnimationFrame(fadeRaf);fadeRaf=0;}audio.pause();musicState(false);}
open.addEventListener('click',()=>{playMusic();curtain.classList.add('is-opening');let done=0;const finish=()=>{if(++done===2)curtain.classList.add('is-closed');};curtain.querySelectorAll('.curtain-panel').forEach(el=>el.addEventListener('transitionend',e=>{if(e.propertyName==='transform')finish();},{once:true}));if(reduced){curtain.classList.add('is-closed');}else{window.setTimeout(()=>curtain.classList.add('is-closed'),1400);}});
musicButton.addEventListener('click',()=>{if(audio.paused){manuallyMuted=false;playMusic();}else stopMusic(true);});
document.addEventListener('visibilitychange',()=>{if(document.hidden){wasPlaying=!audio.paused&&!manuallyMuted;stopMusic(false);}else if(wasPlaying&&!manuallyMuted){wasPlaying=false;playMusic();}});

// Bengali countdown to midnight, India Standard Time.
const deadline=new Date('2026-12-11T00:00:00+05:30').getTime(),timerIds=['days','hours','minutes','seconds'].map($);
function countdown(){let ms=Math.max(0,deadline-Date.now());const v=[Math.floor(ms/86400000)];ms%=86400000;v.push(Math.floor(ms/3600000));ms%=3600000;v.push(Math.floor(ms/60000));ms%=60000;v.push(Math.floor(ms/1000));timerIds.forEach((el,i)=>el.textContent=bn(v[i]).padStart(2,'০'));}countdown();setInterval(countdown,1000);

// Google Calendar date range is all-day, with an exclusive end date.
document.querySelectorAll('.calendar-link').forEach(a=>{const q=new URLSearchParams({action:'TEMPLATE',text:a.dataset.title,dates:a.dataset.date,details:a.dataset.details,location:a.dataset.location});a.href='https://calendar.google.com/calendar/render?'+q.toString();a.target='_blank';a.rel='noopener noreferrer';});

// Controlled, small celebration burst; canvas scene remains independent.
const toast=$('toast');let toastTimer;const colors=['#e7bd68','#d78c69','#f0d88c','#c96a62'];$('blessingButton').addEventListener('click',()=>{document.querySelectorAll('.petal').forEach(x=>x.remove());for(let i=0;i<18;i++){const p=document.createElement('i');p.className='petal';p.style.setProperty('--x',Math.random()*100+'vw');p.style.setProperty('--size',7+Math.random()*9+'px');p.style.setProperty('--duration',2.2+Math.random()*1.5+'s');p.style.setProperty('--drift',(Math.random()-.5)*130+'px');p.style.setProperty('--spin',(Math.random()-.5)*700+'deg');p.style.setProperty('--petal',colors[i%colors.length]);document.body.appendChild(p);setTimeout(()=>p.remove(),3900);}toast.textContent='আপনাদের আশীর্বাদ ও ভালোবাসার জন্য ধন্যবাদ!';toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2700);});
$('shareInvitation').addEventListener('click',()=>{const clean=location.origin+location.pathname;location.href='https://wa.me/?text='+encodeURIComponent('শঙ্কু ও শর্মিষ্ঠার শুভ বিবাহের নিমন্ত্রণপত্র 💐\n'+clean);});
$('backToStart').addEventListener('click',()=>{window.scrollTo({top:0,behavior:reduced?'auto':'smooth'});});
})();