(() => {
  'use strict';

  const bengaliDigits = (value) => String(value).replace(/[0-9]/g, d => '০১২৩৪৫৬৭৮৯'[Number(d)]);
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canHoverTilt = window.matchMedia('(hover: hover) and (pointer: fine)').matches && !reducedMotion;

  // Non-blocking toast feedback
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

  // Reveal sections with 3D perspective & pause off-screen CSS animations
  const revealItems = document.querySelectorAll('.section-reveal');
  if ('IntersectionObserver' in window && !reducedMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });
    revealItems.forEach(item => revealObserver.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('is-visible'));
  }

  // Live Real-Time Countdowns for both Event Cards
  const countdownBlocks = Array.from(document.querySelectorAll('.event-countdown[data-target-date]'));
  const updateCountdowns = () => {
    const now = Date.now();
    countdownBlocks.forEach(block => {
      const target = new Date(block.dataset.targetDate).getTime();
      let remaining = Math.max(0, target - now);
      const days = Math.floor(remaining / 86400000);
      remaining %= 86400000;
      const hours = Math.floor(remaining / 3600000);
      remaining %= 3600000;
      const minutes = Math.floor(remaining / 60000);
      const seconds = Math.floor((remaining % 60000) / 1000);

      const dEl = block.querySelector('[data-cd="days"]');
      const hEl = block.querySelector('[data-cd="hours"]');
      const mEl = block.querySelector('[data-cd="minutes"]');
      const sEl = block.querySelector('[data-cd="seconds"]');
      if (dEl) dEl.textContent = bengaliDigits(String(days).padStart(2, '0'));
      if (hEl) hEl.textContent = bengaliDigits(String(hours).padStart(2, '0'));
      if (mEl) mEl.textContent = bengaliDigits(String(minutes).padStart(2, '0'));
      if (sEl) sEl.textContent = bengaliDigits(String(seconds).padStart(2, '0'));
    });
  };
  updateCountdowns();
  window.setInterval(updateCountdowns, 1000);

  // Split-Curtain Opener & Smooth Audio Playback
  const openingScreen = document.getElementById('openingScreen');
  const openButton = document.getElementById('openInvitation');
  const music = document.getElementById('bgMusic');
  const musicToggle = document.getElementById('musicToggle');
  let musicBroken = false;
  let fallbackAttempted = false;
  let userWantsMusic = false;
  let fadeTimer = 0;

  if (musicToggle && music) {
    musicToggle.hidden = false;
    music.addEventListener('canplay', () => {
      musicBroken = false;
      musicToggle.disabled = false;
      musicToggle.classList.remove('music-unavailable');
    });

    music.addEventListener('error', () => {
      if (!fallbackAttempted) {
        fallbackAttempted = true;
        music.src = '../card/Judi%20Jodi(KoshalWorld.Com).mp3';
        music.load();
        return;
      }
      musicBroken = true;
      musicToggle.disabled = true;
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
        const nextVol = Math.min(0.85, music.volume + 0.08);
        music.volume = nextVol;
        if (nextVol >= 0.85) window.clearInterval(fadeTimer);
      } catch (_) {
        window.clearInterval(fadeTimer);
      }
    }, 100);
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
      window.setTimeout(() => openingScreen.setAttribute('hidden', ''), 1250);
      playMusic();
      if (typeof window.triggerFlowerShower === 'function') {
        window.triggerFlowerShower(window.innerWidth / 2, window.innerHeight * 0.45, 24);
      }
    });
  }

  if (musicToggle) {
    musicToggle.addEventListener('click', () => {
      if (musicBroken || !music) return;
      if (music.paused) playMusic();
      else pauseMusic(false);
    });
  }

  document.addEventListener('visibilitychange', () => {
    if (!music) return;
    if (document.hidden) {
      if (!music.paused) pauseMusic(true);
    } else if (userWantsMusic && music.paused && !musicBroken) {
      playMusic();
    }
  });

  // 6-Page Scene Navigation & Off-Screen Animation Pausing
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
    const pauseObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        entry.target.classList.toggle('is-offscreen', !entry.isIntersecting);
      });
    }, { rootMargin: '140px 0px 140px 0px' });
    scenes.forEach(sec => pauseObserver.observe(sec));

    const sceneObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const idx = scenes.indexOf(entry.target);
          if (idx !== -1) setSceneIndicator(idx);
          if (entry.target.id === 'hosts' && !finaleAutoShowered) {
            finaleAutoShowered = true;
            if (typeof window.triggerFlowerShower === 'function') {
              window.triggerFlowerShower(window.innerWidth / 2, window.innerHeight * 0.35, 20);
            }
          }
        }
      });
    }, { threshold: 0.3 });
    scenes.forEach(sec => sceneObserver.observe(sec));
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

  // Subtle 3D Mouse-Tilt Parallax on Desktop Cards
  if (canHoverTilt) {
    document.querySelectorAll('[data-tilt]').forEach(card => {
      let raf = 0;
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        window.cancelAnimationFrame(raf);
        raf = window.requestAnimationFrame(() => {
          card.style.transform = `perspective(900px) rotateX(${(-y * 4).toFixed(2)}deg) rotateY(${(x * 4).toFixed(2)}deg)`;
        });
      });
      card.addEventListener('mouseleave', () => {
        window.cancelAnimationFrame(raf);
        card.style.transform = '';
      });
    });
  }

  // Interactive Flower Shower in Finale
  const showerBtn = document.getElementById('flowerShowerBtn');
  if (showerBtn) {
    showerBtn.addEventListener('click', (event) => {
      const rect = event.currentTarget.getBoundingClientRect();
      if (typeof window.triggerFlowerShower === 'function') {
        window.triggerFlowerShower(rect.left + rect.width / 2, rect.top, 28);
      }
      showToast('শুভ বিবাহে পুষ্পবৃষ্টি বর্ষিত হলো 🌸');
    });
  }

  // Google Calendar links (ONLY inside the 2 main event cards)
  document.querySelectorAll('.calendar-button[data-calendar-date]').forEach(link => {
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
