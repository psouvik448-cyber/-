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
  // 2. Smooth Scroll-Reveal Animations (IntersectionObserver)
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
  // 3. GPU-Accelerated Golden & Rose Petal Rain
  // ---------------------------------------------------------
  const petalStage = document.getElementById('petalStage');
  let petalsStarted = false;

  const startPetalRain = () => {
    if (petalsStarted || !petalStage || reducedMotion) return;
    petalsStarted = true;

    const count = window.innerWidth < 768 ? 14 : 24;
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < count; i += 1) {
      const petal = document.createElement('span');
      const isGold = i % 3 === 0;
      petal.className = `petal ${isGold ? 'petal-gold' : 'petal-rose'}`;

      const x = ((i + 0.5) / count) * 96 + (Math.random() * 4 - 2);
      const size = 10 + Math.random() * 7;
      const dur = 8 + Math.random() * 6;
      const delay = -(Math.random() * dur);
      const drift = (Math.random() * 90 - 45).toFixed(1) + 'px';
      const spin = Math.round(240 + Math.random() * 240) + 'deg';
      const alpha = (0.62 + Math.random() * 0.25).toFixed(2);

      petal.style.setProperty('--x', `${x.toFixed(2)}%`);
      petal.style.setProperty('--size', `${size.toFixed(1)}px`);
      petal.style.setProperty('--dur', `${dur.toFixed(2)}s`);
      petal.style.setProperty('--delay', `${delay.toFixed(2)}s`);
      petal.style.setProperty('--drift', drift);
      petal.style.setProperty('--spin', spin);
      petal.style.setProperty('--alpha', alpha);

      fragment.appendChild(petal);
    }

    petalStage.appendChild(fragment);
  };

  // ---------------------------------------------------------
  // 4. Shehnai Audio & Floating Mute/Unmute Toggle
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
  // 5. Split-Curtain & Wax Seal Opening Experience
  // ---------------------------------------------------------
  const openingScreen = document.getElementById('openingScreen');
  const openInvitationBtn = document.getElementById('openInvitationBtn');

  if (openingScreen && openInvitationBtn) {
    openInvitationBtn.addEventListener('click', () => {
      document.body.classList.remove('is-curtain-locked');
      openingScreen.classList.add('is-opening');

      startAudio();
      startPetalRain();

      window.setTimeout(() => {
        openingScreen.setAttribute('hidden', '');
      }, 1250);
    }, { once: true });
  } else {
    document.body.classList.remove('is-curtain-locked');
    startPetalRain();
  }
})();
