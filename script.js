(() => {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------------------------------------------------------
  // 1. Live Countdown Timer (Target: 26 January 2027 IST)
  // ---------------------------------------------------------
  const countdownEl = document.getElementById('weddingCountdown');
  if (countdownEl) {
    const targetTime = new Date(countdownEl.dataset.target || '2027-01-26T00:00:00+05:30').getTime();
    const daysEl = countdownEl.querySelector('[data-unit="days"]');
    const hoursEl = countdownEl.querySelector('[data-unit="hours"]');
    const minutesEl = countdownEl.querySelector('[data-unit="minutes"]');
    const secondsEl = countdownEl.querySelector('[data-unit="seconds"]');
    let prev = { d: '', h: '', m: '', s: '' };

    const updateCountdown = () => {
      const diff = Math.max(0, targetTime - Date.now());
      const d = String(Math.floor(diff / 86400000)).padStart(2, '0');
      const h = String(Math.floor((diff % 86400000) / 3600000)).padStart(2, '0');
      const m = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0');
      const s = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0');

      if (daysEl && d !== prev.d) { daysEl.textContent = d; prev.d = d; }
      if (hoursEl && h !== prev.h) { hoursEl.textContent = h; prev.h = h; }
      if (minutesEl && m !== prev.m) { minutesEl.textContent = m; prev.m = m; }
      if (secondsEl && s !== prev.s) { secondsEl.textContent = s; prev.s = s; }
    };

    updateCountdown();
    window.setInterval(updateCountdown, 1000);
  }

  // ---------------------------------------------------------
  // 2. Staggered Scroll-Reveal Animations (IntersectionObserver)
  // ---------------------------------------------------------
  const revealNodes = document.querySelectorAll('.section-reveal');
  if ('IntersectionObserver' in window && !reducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
    );

    revealNodes.forEach((node) => {
      if (!node.classList.contains('is-visible')) {
        revealObserver.observe(node);
      }
    });
  } else {
    revealNodes.forEach((node) => node.classList.add('is-visible'));
  }

  // ---------------------------------------------------------
  // 3. Lightweight GPU Scroll Progress Bar
  // ---------------------------------------------------------
  const progressBar = document.getElementById('scrollProgressBar');
  let scrollRaf = 0;

  const updateScrollProgress = () => {
    scrollRaf = 0;
    if (!progressBar) return;
    const scrollTop = window.scrollY || window.pageYOffset || 0;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
    progressBar.style.transform = `scaleX(${progress.toFixed(4)})`;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!scrollRaf) {
        scrollRaf = window.requestAnimationFrame(updateScrollProgress);
      }
    },
    { passive: true }
  );
  updateScrollProgress();

  // ---------------------------------------------------------
  // 4. Zero-Blur Soft Golden Bokeh Orbs (60fps Mobile Safe)
  // ---------------------------------------------------------
  const bokehStage = document.getElementById('bokehStage');
  let bokehStarted = false;

  const startBokeh = () => {
    if (bokehStarted || !bokehStage || reducedMotion) return;
    bokehStarted = true;

    const count = window.innerWidth < 768 ? 10 : 14;
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < count; i += 1) {
      const orb = document.createElement('span');
      orb.className = 'bokeh-orb';

      const x = ((i + 0.5) / count) * 94 + (Math.random() * 4 - 2);
      const size = 12 + Math.random() * 18;
      const dur = 12 + Math.random() * 7;
      const delay = -(Math.random() * dur);
      const drift = (Math.random() * 44 - 22).toFixed(1) + 'px';
      const alpha = (0.3 + Math.random() * 0.25).toFixed(2);

      orb.style.setProperty('--x', `${x.toFixed(2)}%`);
      orb.style.setProperty('--size', `${size.toFixed(1)}px`);
      orb.style.setProperty('--dur', `${dur.toFixed(2)}s`);
      orb.style.setProperty('--delay', `${delay.toFixed(2)}s`);
      orb.style.setProperty('--drift', drift);
      orb.style.setProperty('--alpha', alpha);

      fragment.appendChild(orb);
    }

    bokehStage.appendChild(fragment);
  };

  // ---------------------------------------------------------
  // 5. Shehnai Audio & Floating Mute/Unmute Toggle
  // ---------------------------------------------------------
  const audio = document.getElementById('shehnaiAudio');
  const audioToggleBtn = document.getElementById('audioToggleBtn');
  let userWantsAudio = false;
  let audioUnavailable = false;
  let fadeInterval = 0;

  const syncAudioButton = (playing) => {
    if (!audioToggleBtn) return;
    audioToggleBtn.classList.toggle('is-playing', playing);
    audioToggleBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
  };

  const fadeInVolume = () => {
    if (!audio) return;
    window.clearInterval(fadeInterval);
    try {
      audio.volume = 0.08;
    } catch (_) {
      return;
    }
    fadeInterval = window.setInterval(() => {
      if (audio.paused) {
        window.clearInterval(fadeInterval);
        return;
      }
      try {
        const nextVol = Math.min(0.85, audio.volume + 0.08);
        audio.volume = nextVol;
        if (nextVol >= 0.85) window.clearInterval(fadeInterval);
      } catch (_) {
        window.clearInterval(fadeInterval);
      }
    }, 100);
  };

  const startAudio = async () => {
    if (!audio || audioUnavailable) return;
    try {
      audio.muted = false;
      await audio.play();
      userWantsAudio = true;
      syncAudioButton(true);
      fadeInVolume();
    } catch (_) {
      syncAudioButton(false);
    }
  };

  const stopAudio = (keepIntent = false) => {
    if (!audio) return;
    window.clearInterval(fadeInterval);
    audio.pause();
    if (!keepIntent) userWantsAudio = false;
    syncAudioButton(false);
  };

  if (audio) {
    audio.addEventListener('error', () => {
      audioUnavailable = true;
      if (audioToggleBtn) {
        audioToggleBtn.disabled = true;
        audioToggleBtn.classList.add('is-unavailable');
      }
    });
  }

  if (audioToggleBtn) {
    audioToggleBtn.addEventListener('click', () => {
      if (!audio || audioUnavailable) return;
      if (audio.paused) {
        startAudio();
      } else {
        stopAudio(false);
      }
    });
  }

  document.addEventListener('visibilitychange', () => {
    if (!audio || audioUnavailable) return;
    if (document.hidden) {
      if (!audio.paused) stopAudio(true);
    } else if (userWantsAudio && audio.paused) {
      startAudio();
    }
  });

  // ---------------------------------------------------------
  // 6. Smooth Velvet Curtain & Wax Seal Opener
  // ---------------------------------------------------------
  const openingScreen = document.getElementById('openingScreen');
  const openInvitationBtn = document.getElementById('openInvitationBtn');

  if (openingScreen && openInvitationBtn) {
    openInvitationBtn.addEventListener(
      'click',
      () => {
        document.body.classList.remove('is-curtain-locked');
        document.body.classList.add('is-hero-revealed');
        openingScreen.classList.add('is-opening');

        startAudio();
        updateScrollProgress();

        window.setTimeout(() => {
          openingScreen.setAttribute('hidden', '');
          startBokeh();
        }, 940);
      },
      { once: true }
    );
  } else {
    document.body.classList.remove('is-curtain-locked');
    document.body.classList.add('is-hero-revealed');
    startBokeh();
  }
})();
