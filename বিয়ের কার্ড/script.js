(() => {
  'use strict';
  const viewport = document.getElementById('bookViewport');
  const pages = [...document.querySelectorAll('.book-page')];
  const currentPage = document.getElementById('currentPage');
  const prev = document.getElementById('prevPage');
  const next = document.getElementById('nextPage');
  const bengali = n => String(n).replace(/[0-9]/g, d => '০১২৩৪৫৬৭৮৯'[Number(d)]);
  const clamp = (n,min,max) => Math.max(min,Math.min(max,n));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let activeIndex = 0, rafPending = false;

  function updatePageEffects() {
    rafPending = false;
    const h = viewport.clientHeight || window.innerHeight;
    pages.forEach((page, index) => {
      const top = page.getBoundingClientRect().top - viewport.getBoundingClientRect().top;
      const progress = clamp(-top / h, 0, 1);
      const entering = clamp(1 - top / h, 0, 1);
      let angle = 0, opacity = 1, fold = 0;
      if (top > 0 && index > activeIndex) {
        angle = -(1 - entering) * 54;
        opacity = .72 + entering * .28;
        fold = (1 - entering) * .6;
      } else if (top < 0) {
        angle = -progress * 58;
        opacity = 1 - progress * .18;
        fold = progress * .8;
      }
      const sideTilt = Math.sin(Math.min(1,Math.abs(angle)/58)*Math.PI) * (top < 0 ? 2.2 : -2.2);
      page.style.transform = reducedMotion ? 'none' : 'rotateX(' + angle.toFixed(2) + 'deg) rotateY(' + sideTilt.toFixed(2) + 'deg) translateZ(' + (index === activeIndex ? 0 : -Math.abs(angle) * .08).toFixed(1) + 'px)';
      page.style.opacity = opacity.toFixed(3);
      page.style.setProperty('--fold', fold.toFixed(3));
      page.style.zIndex = String(100 - Math.abs(index - activeIndex));
    });
  }
  function setActive(index) {
    activeIndex = clamp(index,0,pages.length-1);
    currentPage.textContent = bengali(activeIndex+1);
    prev.disabled = activeIndex === 0;
    next.disabled = activeIndex === pages.length-1;
    updatePageEffects();
  }
  function goTo(index) {
    const target = clamp(index,0,pages.length-1);
    pages[target].scrollIntoView({behavior:reducedMotion?'auto':'smooth',block:'start'});
    setActive(target);
  }
  viewport.addEventListener('scroll', () => {
    if (!rafPending) {
      rafPending = true;
      requestAnimationFrame(() => {
        const viewTop = viewport.getBoundingClientRect().top;
        let idx = 0, nearest = Infinity;
        pages.forEach((page,i) => {
          const distance = Math.abs(page.getBoundingClientRect().top - viewTop);
          if (distance < nearest) { nearest = distance; idx = i; }
        });
        if (idx !== activeIndex) setActive(idx);
        else updatePageEffects();
      });
    }
  }, {passive:true});
  window.addEventListener('resize', updatePageEffects, {passive:true});
  prev.addEventListener('click',() => goTo(activeIndex-1));
  next.addEventListener('click',() => goTo(activeIndex+1));
  document.getElementById('openInvitation').addEventListener('click',() => {
    goTo(1);
    startMusic();
  });

  // Bengali countdown to midnight at the beginning of 11 December 2026 (India time).
  const weddingTime = new Date('2026-12-11T00:00:00+05:30').getTime();
  const fields = ['days','hours','minutes','seconds'].map(id => document.getElementById(id));
  function updateCountdown() {
    let left = Math.max(0,weddingTime-Date.now());
    const values = [Math.floor(left/86400000)];
    left %= 86400000; values.push(Math.floor(left/3600000));
    left %= 3600000; values.push(Math.floor(left/60000));
    left %= 60000; values.push(Math.floor(left/1000));
    fields.forEach((el,i) => { if(el) el.textContent = bengali(values[i]).padStart(2,'০'); });
  }
  updateCountdown(); window.setInterval(updateCountdown,1000);

  // Background audio: retain the existing relative path and fade in after a visitor gesture.
  const music = document.getElementById('bgMusic');
  const musicToggle = document.getElementById('musicToggle');
  let manuallyMuted = false, resumeAfterVisibility = false, fadeTimer = null;
  music.volume = 0;
  function updateMusicButton(playing) {
    musicToggle.classList.toggle('is-playing',playing);
    musicToggle.setAttribute('aria-pressed',String(playing));
    musicToggle.title = playing ? 'মিউজিক বন্ধ করুন' : 'মিউজিক চালু করুন';
  }
  async function startMusic() {
    if (manuallyMuted || !music) return;
    try {
      if (music.paused) await music.play();
      if (fadeTimer) clearInterval(fadeTimer);
      music.volume = 0;
      let v = 0;
      fadeTimer = window.setInterval(() => {
        v = Math.min(1,v + .06);
        music.volume = v;
        if (v >= 1) { clearInterval(fadeTimer); fadeTimer = null; }
      },90);
      updateMusicButton(true);
    } catch (_) { updateMusicButton(false); }
  }
  function stopMusic(byUser) {
    if (byUser) manuallyMuted = true;
    if (fadeTimer) { clearInterval(fadeTimer); fadeTimer = null; }
    music.pause(); updateMusicButton(false);
  }
  musicToggle.addEventListener('click',() => {
    if (music.paused) { manuallyMuted = false; startMusic(); }
    else stopMusic(true);
  });
  document.addEventListener('visibilitychange',() => {
    if (document.hidden) {
      resumeAfterVisibility = !music.paused && !manuallyMuted;
      if (fadeTimer) { clearInterval(fadeTimer); fadeTimer = null; }
      music.pause(); updateMusicButton(false);
    } else if (resumeAfterVisibility && !manuallyMuted) {
      resumeAfterVisibility = false; startMusic();
    }
  });

  // Calendar links use all-day dates; end date is exclusive as required by Google Calendar.
  document.querySelectorAll('[data-calendar-date]').forEach(link => {
    const params = new URLSearchParams({
      action:'TEMPLATE', text:link.dataset.calendarTitle || '',
      dates:link.dataset.calendarDate || '',
      details:link.dataset.calendarDetails || '',
      location:link.dataset.calendarLocation || ''
    });
    link.href = 'https://calendar.google.com/calendar/render?' + params.toString();
    link.target = '_blank'; link.rel = 'noopener noreferrer';
  });

  const toast = document.getElementById('toast');
  let toastTimer;
  function showToast(message) {
    toast.textContent = message; toast.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'),2600);
  }
  const petalColors = ['#e6a02f','#d94b48','#f0c35e','#c83d52','#e88b35'];
  function createPetal(i, ambient) {
    const petal = document.createElement('span');
    petal.className = 'petal';
    petal.style.setProperty('--x',(4+Math.random()*92)+'vw');
    petal.style.setProperty('--size',(ambient ? 6 : 7)+Math.random()*(ambient ? 6 : 8)+'px');
    petal.style.setProperty('--duration',(ambient ? 8 : 2.4)+Math.random()*(ambient ? 5 : 1.8)+'s');
    petal.style.setProperty('--drift',((Math.random()-.5)*(ambient ? 70 : 150))+'px');
    petal.style.setProperty('--spin',((Math.random()-.5)*900)+'deg');
    petal.style.setProperty('--petal-color',petalColors[i%petalColors.length]);
    if (ambient) petal.style.opacity = '.48';
    document.body.appendChild(petal);
    window.setTimeout(() => petal.remove(),ambient ? 14000 : 4600);
  }
  // A few delicate petals drift down on entry; the total remains lightweight.
  for (let i=0;i<5;i++) {
    window.setTimeout(() => createPetal(i,true),i*850);
  }
  function petalBurst() {
    document.querySelectorAll('.petal').forEach(p => p.remove());
    for (let i=0;i<12;i++) {
      createPetal(i,false);
    }
    showToast('আপনাদের আশীর্বাদ ও ভালোবাসার জন্য ধন্যবাদ!');
  }
  document.getElementById('blessingButton').addEventListener('click',petalBurst);

  document.getElementById('shareInvitation').addEventListener('click',async () => {
    const cleanUrl = window.location.origin + window.location.pathname;
    const shareText = 'শঙ্কু ও শর্মিষ্ঠার শুভ বিবাহের নিমন্ত্রণপত্র 💐\n' + cleanUrl;
    const whatsapp = 'https://wa.me/?text=' + encodeURIComponent(shareText);
    try {
      if (navigator.share) await navigator.share({title:'শুভ বিবাহ | শঙ্কু ও শর্মিষ্ঠা',text:shareText,url:cleanUrl});
      else window.open(whatsapp,'_blank','noopener,noreferrer');
    } catch (_) {
      // If the native share sheet is dismissed, keep the explicit WhatsApp action available.
    }
  });

  setActive(0);
})();