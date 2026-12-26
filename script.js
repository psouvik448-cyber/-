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

    const updateCountdown = () => {
      const diff = Math.max(0, targetTime - Date.now());
      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const minutes = Math.floor((diff % 3600000) / 60000);
      const seconds = Math.floor((diff % 60000) / 1000);

      if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
      if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
      if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
      if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');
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
      { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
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
  // 3. Scroll Progress Ornament & Subtle Studio Parallax
  // ---------------------------------------------------------
  const progressBar = document.getElementById('scrollProgressBar');
  const parallaxTop = document.getElementById('parallaxMandalaTop');
  const parallaxBottom = document.getElementById('parallaxMandalaBottom');
  const heroParallaxArch = document.getElementById('heroParallaxArch');
  let scrollRaf = 0;

  const updateScrollEffects = () => {
    scrollRaf = 0;
    const scrollTop = window.scrollY || window.pageYOffset || 0;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

    if (progressBar) {
      progressBar.style.transform = `scaleX(${progress.toFixed(4)})`;
    }

    if (!reducedMotion) {
      if (parallaxTop) {
        parallaxTop.style.transform = `translate3d(0, ${(scrollTop * 0.05).toFixed(1)}px, 0)`;
      }
      if (parallaxBottom) {
        parallaxBottom.style.transform = `translate3d(0, ${(-scrollTop * 0.045).toFixed(1)}px, 0)`;
      }
      if (heroParallaxArch && scrollTop < 900) {
        heroParallaxArch.style.transform = `translate3d(0, ${(scrollTop * 0.065).toFixed(1)}px, 0)`;
      }
    }
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!scrollRaf) {
        scrollRaf = window.requestAnimationFrame(updateScrollEffects);
      }
    },
    { passive: true }
  );
  updateScrollEffects();

  // ---------------------------------------------------------
  // 4. Out-of-Focus Warm Golden Bokeh & Silk Light Blurs
  // ---------------------------------------------------------
  const bokehStage = document.getElementById('bokehStage');
  let atmosphereStarted = false;

  const startAmbientLight = () => {
    if (atmosphereStarted || !bokehStage || reducedMotion) return;
    atmosphereStarted = true;

    const isMobile = window.innerWidth < 768;
    const bokehCount = isMobile ? 10 : 18;
    const silkCount = isMobile ? 5 : 9;
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < bokehCount; i += 1) {
      const orb = document.createElement('span');
      orb.className = 'bokeh-orb';

      const x = ((i + 0.5) / bokehCount) * 94 + (Math.random() * 4 - 2);
      const size = 8 + Math.random() * 18;
      const blur = 1.5 + Math.random() * 3.5;
      const dur = 12 + Math.random() * 8;
      const delay = -(Math.random() * dur);
      const drift = (Math.random() * 52 - 26).toFixed(1) + 'px';
      const alpha = (0.18 + Math.random() * 0.24).toFixed(2);

      orb.style.setProperty('--x', `${x.toFixed(2)}%`);
      orb.style.setProperty('--size', `${size.toFixed(1)}px`);
      orb.style.setProperty('--blur', `${blur.toFixed(1)}px`);
      orb.style.setProperty('--dur', `${dur.toFixed(2)}s`);
      orb.style.setProperty('--delay', `${delay.toFixed(2)}s`);
      orb.style.setProperty('--drift', drift);
      orb.style.setProperty('--alpha', alpha);

      fragment.appendChild(orb);
    }

    for (let j = 0; j < silkCount; j += 1) {
      const wisp = document.createElement('span');
      wisp.className = 'silk-blur';

      const x = ((j + 0.5) / silkCount) * 92 + (Math.random() * 5 - 2.5);
      const size = 14 + Math.random() * 16;
      const blur = 2.5 + Math.random() * 3.5;
      const dur = 14 + Math.random() * 8;
      const delay = -(Math.random() * dur);
      const drift = (Math.random() * 70 - 35).toFixed(1) + 'px';
      const alpha = (0.12 + Math.random() * 0.14).toFixed(2);

      wisp.style.setProperty('--x', `${x.toFixed(2)}%`);
      wisp.style.setProperty('--size', `${size.toFixed(1)}px`);
      wisp.style.setProperty('--blur', `${blur.toFixed(1)}px`);
      wisp.style.setProperty('--dur', `${dur.toFixed(2)}s`);
      wisp.style.setProperty('--delay', `${delay.toFixed(2)}s`);
      wisp.style.setProperty('--drift', drift);
      wisp.style.setProperty('--alpha', alpha);

      fragment.appendChild(wisp);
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
  // 6. Velvet Curtain & 3D Wax Seal Opener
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
        startAmbientLight();
        updateScrollEffects();

        window.setTimeout(() => {
          openingScreen.setAttribute('hidden', '');
        }, 1250);
      },
      { once: true }
    );
  } else {
    document.body.classList.remove('is-curtain-locked');
    document.body.classList.add('is-hero-revealed');
    startAmbientLight();
  }
})();
