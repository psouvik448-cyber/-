(() => {
  'use strict';

  const bengaliDigits = (value) => String(value).replace(/[0-9]/g, digit => '০১২৩৪৫৬৭৮৯'[Number(digit)]);
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Toast helper for non-blocking interactive feedback
  const toastEl = document.getElementById('toastNotice');
  let toastTimer = 0;
  const showToast = (message) => {
    if (!toastEl || !message) return;
    window.clearTimeout(toastTimer);
    toastEl.textContent = message;
    toastEl.hidden = false;
    toastTimer = window.setTimeout(() => {
      toastEl.hidden = true;
    }, 2800);
  };
  window.showWeddingToast = showToast;

  // Reveal each story section once as it enters the viewport.
  const revealItems = document.querySelectorAll('.section-reveal');
  if ('IntersectionObserver' in window && !reducedMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -24px 0px' });
    revealItems.forEach(item => revealObserver.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('is-visible'));
  }

  // Countdown is set to midnight at the beginning of 11 December 2026, India time.
  const weddingDate = new Date('2026-12-11T00:00:00+05:30').getTime();
  const countdownFields = {
    days: document.getElementById('days'),
    hours: document.getElementById('hours'),
    minutes: document.getElementById('minutes'),
    seconds: document.getElementById('seconds')
  };
  const updateCountdown = () => {
    if (!countdownFields.days) return;
    let remaining = Math.max(0, weddingDate - Date.now());
    const days = Math.floor(remaining / 86400000);
    remaining %= 86400000;
    const hours = Math.floor(remaining / 3600000);
    remaining %= 3600000;
    const minutes = Math.floor(remaining / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);
    countdownFields.days.textContent = bengaliDigits(String(days).padStart(2, '0'));
    countdownFields.hours.textContent = bengaliDigits(String(hours).padStart(2, '0'));
    countdownFields.minutes.textContent = bengaliDigits(String(minutes).padStart(2, '0'));
    countdownFields.seconds.textContent = bengaliDigits(String(seconds).padStart(2, '0'));
  };
  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  // Audio controls with single-instance protection, smooth fade-in, and visibility pause/resume
  const openingScreen = document.getElementById('openingScreen');
  const openButton = document.getElementById('openInvitation');
  const music = document.getElementById('bgMusic');
  const musicToggle = document.getElementById('musicToggle');
  let musicBroken = false;
  let triedLocalFallback = false;
  let userWantsMusic = false;
  let fadeTimer = 0;

  if (musicToggle && music) {
    musicToggle.hidden = false;
    musicToggle.disabled = false;
    musicToggle.title = 'Play or pause wedding music';

    music.addEventListener('canplay', () => {
      musicBroken = false;
      musicToggle.disabled = false;
      musicToggle.classList.remove('music-unavailable');
    });

    music.addEventListener('error', () => {
      if (!triedLocalFallback) {
        triedLocalFallback = true;
        music.src = '../card/Judi%20Jodi(KoshalWorld.Com).mp3';
        music.load();
        return;
      }
      musicBroken = true;
      musicToggle.disabled = true;
      musicToggle.title = 'Wedding music could not be loaded';
      musicToggle.classList.add('music-unavailable');
    });
  }

  const fadeInAudio = () => {
    if (!music) return;
    window.clearInterval(fadeTimer);
    try {
      music.volume = 0.08;
    } catch (_) {
      return;
    }
    fadeTimer = window.setInterval(() => {
      if (music.paused) {
        window.clearInterval(fadeTimer);
        return;
      }
      try {
        const nextVol = Math.min(1, music.volume + 0.08);
        music.volume = nextVol;
        if (nextVol >= 1) window.clearInterval(fadeTimer);
      } catch (_) {
        window.clearInterval(fadeTimer);
      }
    }, 110);
  };

  const updateMusicButton = (playing) => {
    if (!musicToggle) return;
    musicToggle.classList.toggle('is-playing', playing);
    musicToggle.setAttribute('aria-pressed', playing ? 'true' : 'false');
  };

  const playMusic = async () => {
    if (!music || musicBroken) return;
    if (!music.paused) {
      updateMusicButton(true);
      return;
    }
    try {
      await music.play();
      userWantsMusic = true;
      updateMusicButton(true);
      fadeInAudio();
    } catch (_) {
      updateMusicButton(false);
    }
  };

  const pauseMusic = (keepIntent = false) => {
    if (!music) return;
    window.clearInterval(fadeTimer);
    music.pause();
    if (!keepIntent) userWantsMusic = false;
    updateMusicButton(false);
  };

  if (openButton && openingScreen) {
    document.body.classList.add('is-curtain-locked');
    openButton.addEventListener('click', () => {
      document.body.classList.remove('is-curtain-locked');
      openingScreen.classList.add('is-opening');
      window.setTimeout(() => openingScreen.setAttribute('hidden', ''), 1320);
      playMusic();
      if (typeof window.triggerFlowerShower === 'function') {
        window.triggerFlowerShower(window.innerWidth / 2, window.innerHeight * 0.45, 36);
      }
    });
  }

  if (musicToggle) {
    musicToggle.addEventListener('click', () => {
      if (musicBroken || !music) return;
      if (music.paused) {
        playMusic();
      } else {
        pauseMusic(false);
      }
    });
  }

  document.addEventListener('visibilitychange', () => {
    if (!music) return;
    if (document.hidden) {
      if (!music.paused) {
        pauseMusic(true);
      }
    } else if (userWantsMusic && music.paused && !musicBroken) {
      playMusic();
    }
  });

  // Scene navigation & active scene indicator
  const scenes = Array.from(document.querySelectorAll('[data-scene]'));
  const prevBtn = document.getElementById('prevSceneBtn');
  const nextBtn = document.getElementById('nextSceneBtn');
  const sceneIndicator = document.getElementById('sceneIndicator');
  let activeSceneIndex = 0;
  let finaleAutoShowered = false;

  const setSceneIndicator = (index) => {
    activeSceneIndex = Math.max(0, Math.min(scenes.length - 1, index));
    if (sceneIndicator) {
      sceneIndicator.textContent = `${bengaliDigits(activeSceneIndex + 1)} / ${bengaliDigits(scenes.length)}`;
    }
    if (prevBtn) prevBtn.disabled = activeSceneIndex === 0;
    if (nextBtn) nextBtn.disabled = activeSceneIndex === scenes.length - 1;
  };

  if (scenes.length > 0 && 'IntersectionObserver' in window) {
    const sceneViewObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        entry.target.classList.toggle('is-in-view', entry.isIntersecting);
      });
    }, { rootMargin: '120px 0px 120px 0px' });
    scenes.forEach(sec => sceneViewObserver.observe(sec));

    const sceneObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const idx = scenes.indexOf(entry.target);
          if (idx !== -1) setSceneIndicator(idx);
          if (entry.target.id === 'hosts' && !finaleAutoShowered) {
            finaleAutoShowered = true;
            if (typeof window.triggerFlowerShower === 'function') {
              window.triggerFlowerShower(window.innerWidth / 2, window.innerHeight * 0.35, 34);
            }
          }
        }
      });
    }, { threshold: 0.35 });
    scenes.forEach(sec => sceneObserver.observe(sec));
  } else {
    scenes.forEach(sec => sec.classList.add('is-in-view'));
  }
  setSceneIndicator(0);

  const goToScene = (idx) => {
    const clamped = Math.max(0, Math.min(scenes.length - 1, idx));
    const target = scenes[clamped];
    if (!target) return;
    target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    setSceneIndicator(clamped);
  };

  if (prevBtn) prevBtn.addEventListener('click', () => goToScene(activeSceneIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => goToScene(activeSceneIndex + 1));

  // Interactive flower shower in the Grand Finale
  const showerBtn = document.getElementById('flowerShowerBtn');
  if (showerBtn) {
    showerBtn.addEventListener('click', (event) => {
      const rect = event.currentTarget.getBoundingClientRect();
      const ox = rect.left + rect.width / 2;
      const oy = rect.top;
      if (typeof window.triggerFlowerShower === 'function') {
        window.triggerFlowerShower(ox, oy, 52);
      }
      showToast('শুভ বিবাহে পুষ্পবৃষ্টি বর্ষিত হলো 🌸');
    });
  }

  // Build Google Calendar links from the approved event dates and venue details.
  document.querySelectorAll('[data-calendar-date]').forEach(link => {
    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: link.dataset.calendarTitle || '',
      dates: link.dataset.calendarDate || '',
      details: link.dataset.calendarDetails || '',
      location: link.dataset.calendarLocation || ''
    });
    link.href = 'https://calendar.google.com/calendar/render?' + params.toString();
  });
})();
