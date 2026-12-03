(() => {
'use strict';
const $=id=>document.getElementById(id);
const viewport=$('bookViewport'),pages=[...document.querySelectorAll('.book-page')];
const current=$('currentPage'),prev=$('prevPage'),next=$('nextPage');
const bengali=n=>String(n).replace(/[0-9]/g,d=>'০১২৩৪৫৬৭৮৯'[Number(d)]);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let active=0,scrollFrame=0,settleTimer=0;
function paintPage(index){
 active=clamp(index,0,pages.length-1);
 current.textContent=bengali(active+1);prev.disabled=active===0;next.disabled=active===pages.length-1;
 pages.forEach((page,i)=>{page.style.zIndex=String(20-Math.abs(i-active));});
}
function goTo(index){
 const target=clamp(index,0,pages.length-1);
 pages[target].scrollIntoView({behavior:reduced?'auto':'smooth',block:'start'});
 paintPage(target);
}
function onScroll(){
 if(scrollFrame)return;
 scrollFrame=requestAnimationFrame(()=>{
  scrollFrame=0;
  const h=viewport.clientHeight||innerHeight;
  const position=viewport.scrollTop/h;
  const index=clamp(Math.round(position),0,pages.length-1);
  if(index!==active)paintPage(index);
  if(!reduced){
   const base=clamp(Math.floor(position),0,pages.length-1);
   const progress=clamp(position-base,0,1);
   pages.forEach((page,i)=>{
    if(i<base){
     page.style.transform='translate3d(0,0,0) rotateX(-52deg) scale(.985)';
     page.style.transformOrigin='top center';page.style.opacity='.94';page.style.setProperty('--fold','.22');
    }else if(i===base){
     page.style.transform='translate3d(0,0,0) rotateX('+(-progress*52).toFixed(2)+'deg) scale('+(1-progress*.015).toFixed(3)+')';
     page.style.transformOrigin='top center';page.style.opacity=String(1-progress*.1);page.style.setProperty('--fold',(progress*.65).toFixed(2));
    }else if(i===base+1){
     page.style.transform='translate3d(0,0,0) rotateX('+((1-progress)*48).toFixed(2)+'deg) scale('+(1-(1-progress)*.012).toFixed(3)+')';
     page.style.transformOrigin='bottom center';page.style.opacity=String(.94+progress*.06);page.style.setProperty('--fold',((1-progress)*.35).toFixed(2));
    }else{
     page.style.transform='none';page.style.opacity='1';page.style.setProperty('--fold','0');
    }
   });
  }
 });
}
viewport.addEventListener('scroll',onScroll,{passive:true});
prev.addEventListener('click',()=>goTo(active-1));next.addEventListener('click',()=>goTo(active+1));
paintPage(0);

// Royal curtain: music begins on the same user gesture; overlay is removed after both panels finish.
const curtain=$('curtain'),open=$('openInvitation');
let curtainOpened=false;
open.addEventListener('click',()=>{
 if(curtainOpened)return;curtainOpened=true;
 startMusic();
 curtain.classList.add('is-opening');
 goTo(0);
 let ended=0;
 const finish=()=>{ended++;if(ended>=2){curtain.classList.add('is-closed');curtain.setAttribute('aria-hidden','true');}};
 curtain.querySelectorAll('.curtain-panel').forEach(panel=>{
  panel.addEventListener('transitionend',e=>{if(e.propertyName==='transform')finish();},{once:true});
 });
 if(reduced){curtain.classList.add('is-closed');}
});

// Bengali countdown to midnight at the start of 11 December 2026, India time.
const weddingTime=new Date('2026-12-11T00:00:00+05:30').getTime();
const fields=['days','hours','minutes','seconds'].map($);
function updateCountdown(){
 let left=Math.max(0,weddingTime-Date.now());
 const vals=[Math.floor(left/86400000)];left%=86400000;vals.push(Math.floor(left/3600000));
 left%=3600000;vals.push(Math.floor(left/60000));left%=60000;vals.push(Math.floor(left/1000));
 fields.forEach((el,i)=>{if(el)el.textContent=bengali(vals[i]).padStart(2,'০');});
}
updateCountdown();setInterval(updateCountdown,1000);

// Existing music path retained; gesture-started playback fades to full volume over 1.5 seconds.
const music=$('bgMusic'),musicButton=$('musicToggle');
let manuallyMuted=false,wasPlayingBeforeHide=false,fadeFrame=0;
music.volume=0;
function buttonState(playing){musicButton.classList.toggle('is-playing',playing);musicButton.setAttribute('aria-pressed',String(playing));}
function fadeIn(){
 if(fadeFrame)cancelAnimationFrame(fadeFrame);
 music.volume=0;const started=performance.now();
 const step=now=>{const p=Math.min(1,(now-started)/1500);music.volume=p;if(p<1)fadeFrame=requestAnimationFrame(step);else fadeFrame=0;};
 fadeFrame=requestAnimationFrame(step);
}
async function startMusic(){
 if(manuallyMuted)return;
 try{if(music.paused)await music.play();fadeIn();buttonState(true);}catch(_){buttonState(false);}
}
function pauseMusic(userAction=false){
 if(userAction)manuallyMuted=true;
 if(fadeFrame){cancelAnimationFrame(fadeFrame);fadeFrame=0;}
 music.pause();buttonState(false);
}
musicButton.addEventListener('click',()=>{if(music.paused){manuallyMuted=false;startMusic();}else pauseMusic(true);});
document.addEventListener('visibilitychange',()=>{
 document.body.classList.toggle('is-hidden',document.hidden);
 if(document.hidden){wasPlayingBeforeHide=!music.paused&&!manuallyMuted;pauseMusic(false);}
 else if(wasPlayingBeforeHide&&!manuallyMuted){wasPlayingBeforeHide=false;startMusic();}
});

// Working Google Calendar all-day links; end date is exclusive.
document.querySelectorAll('[data-calendar-date]').forEach(link=>{
 const p=new URLSearchParams({action:'TEMPLATE',text:link.dataset.calendarTitle||'',dates:link.dataset.calendarDate||'',details:link.dataset.calendarDetails||'',location:link.dataset.calendarLocation||''});
 link.href='https://calendar.google.com/calendar/render?'+p.toString();link.target='_blank';link.rel='noopener noreferrer';
});

// Lightweight petal burst (12 short-lived CSS elements only) and toast.
const toast=$('toast');let toastTimer=0;
function showToast(msg){toast.textContent=msg;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2600);}
const colors=['#e6a02f','#d94b48','#f0c35e','#c83d52','#e88b35'];
function petal(i){
 const el=document.createElement('span');el.className='petal';
 el.style.setProperty('--x',(8+Math.random()*84)+'vw');el.style.setProperty('--size',(7+Math.random()*8)+'px');
 el.style.setProperty('--duration',(2.5+Math.random()*1.4)+'s');el.style.setProperty('--drift',((Math.random()-.5)*130)+'px');
 el.style.setProperty('--spin',((Math.random()-.5)*720)+'deg');el.style.setProperty('--petal-color',colors[i%colors.length]);
 document.body.appendChild(el);setTimeout(()=>el.remove(),4100);
}
$('blessingButton').addEventListener('click',()=>{document.querySelectorAll('.petal').forEach(p=>p.remove());for(let i=0;i<12;i++)petal(i);showToast('আপনাদের আশীর্বাদ ও ভালোবাসার জন্য ধন্যবাদ!');});

// WhatsApp share always uses the canonical clean path (no query parameters).
$('shareInvitation').addEventListener('click',()=>{
 const cleanUrl=location.origin+location.pathname;
 const message='শঙ্কু ও শর্মিষ্ঠার শুভ বিবাহের নিমন্ত্রণপত্র 💐\n'+cleanUrl;
 location.href='https://wa.me/?text='+encodeURIComponent(message);
});
})();