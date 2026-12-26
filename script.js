(() => {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const toBengaliDigits = (val) => String(val).replace(/[0-9]/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)]);
  const formatTime = (sec) => {
    if (!Number.isFinite(sec) || sec < 0) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  };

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
  // 5. Multi-Track Shehnai Audio Player, Skip & Playlist Controls
  // ---------------------------------------------------------
  const audio = document.getElementById('shehnaiAudio');
  const audioToggleBtn = document.getElementById('audioToggleBtn');
  const playerPlayBtn = document.getElementById('playerPlayBtn');
  const prevTrackBtn = document.getElementById('prevTrackBtn');
  const nextTrackBtn = document.getElementById('nextTrackBtn');
  const rewind10Btn = document.getElementById('rewind10Btn');
  const forward10Btn = document.getElementById('forward10Btn');
  const loopModeBtn = document.getElementById('loopModeBtn');
  const seekBar = document.getElementById('musicSeekBar');
  const currentTimeEl = document.getElementById('musicCurrentTime');
  const durationEl = document.getElementById('musicDuration');
  const statusPillEl = document.getElementById('playerStatusPill');
  const trackTitleEl = document.getElementById('playerTrackTitle');
  const trackMetaEl = document.getElementById('playerTrackMeta');
  const trackButtons = Array.from(document.querySelectorAll('#trackPlaylist .track-row'));

  let currentTrackIndex = 0;
  let userWantsAudio = false;
  let singleLoop = false;
  let isSeeking = false;

  const syncPlayUI = (playing) => {
    if (audioToggleBtn) {
      audioToggleBtn.classList.toggle('is-playing', playing);
      audioToggleBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
    }
    if (playerPlayBtn) {
      playerPlayBtn.classList.toggle('is-playing', playing);
      playerPlayBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
    }
    if (statusPillEl) {
      statusPillEl.textContent = playing ? 'এখন চলছে' : 'বিরতি';
    }
  };

  const syncTrackUI = (index) => {
    const btn = trackButtons[index];
    if (!btn) return;
    trackButtons.forEach((el, i) => el.classList.toggle('is-active', i === index));
    if (trackTitleEl) trackTitleEl.textContent = btn.dataset.title || '';
    if (trackMetaEl) {
      const sub = btn.dataset.sub || '';
      trackMetaEl.textContent = `${sub} · ${toBengaliDigits(index + 1)} / ${toBengaliDigits(trackButtons.length)}`;
    }
  };

  const startAudio = async () => {
    if (!audio) return;
    try {
      audio.muted = false;
      audio.volume = 0.85;
      await audio.play();
      userWantsAudio = true;
      syncPlayUI(true);
    } catch (_) {
      syncPlayUI(false);
    }
  };

  const stopAudio = (keepIntent = false) => {
    if (!audio) return;
    audio.pause();
    if (!keepIntent) userWantsAudio = false;
    syncPlayUI(false);
  };

  const selectTrack = (index, autoplay = true) => {
    if (!audio || trackButtons.length === 0) return;
    const total = trackButtons.length;
    currentTrackIndex = ((index % total) + total) % total;
    const btn = trackButtons[currentTrackIndex];
    const nextSrc = btn.dataset.src;
    syncTrackUI(currentTrackIndex);

    if (seekBar) seekBar.value = '0';
    if (currentTimeEl) currentTimeEl.textContent = '0:00';
    if (durationEl) durationEl.textContent = '--:--';

    if (nextSrc) {
      audio.src = nextSrc;
      audio.load();
    }
    if (autoplay) {
      startAudio();
    } else {
      syncPlayUI(false);
    }
  };

  const togglePlay = () => {
    if (!audio) return;
    if (audio.paused) startAudio();
    else stopAudio(false);
  };

  const skipSeconds = (delta) => {
    if (!audio || !Number.isFinite(audio.duration)) return;
    audio.currentTime = Math.max(0, Math.min(audio.duration, audio.currentTime + delta));
  };

  if (audio) {
    audio.addEventListener('loadedmetadata', () => {
      if (durationEl && Number.isFinite(audio.duration)) {
        durationEl.textContent = formatTime(audio.duration);
      }
    });

    audio.addEventListener('timeupdate', () => {
      if (isSeeking || !Number.isFinite(audio.duration) || audio.duration <= 0) return;
      if (seekBar) seekBar.value = String((audio.currentTime / audio.duration) * 100);
      if (currentTimeEl) currentTimeEl.textContent = formatTime(audio.currentTime);
    });

    audio.addEventListener('ended', () => {
      if (singleLoop) {
        audio.currentTime = 0;
        startAudio();
      } else {
        selectTrack(currentTrackIndex + 1, true);
      }
    });

    audio.addEventListener('error', () => {
      syncPlayUI(false);
    });
  }

  if (seekBar && audio) {
    seekBar.addEventListener('input', () => {
      isSeeking = true;
      if (Number.isFinite(audio.duration) && currentTimeEl) {
        const previewSec = (Number(seekBar.value) / 100) * audio.duration;
        currentTimeEl.textContent = formatTime(previewSec);
      }
    });
    seekBar.addEventListener('change', () => {
      if (Number.isFinite(audio.duration)) {
        audio.currentTime = (Number(seekBar.value) / 100) * audio.duration;
      }
      isSeeking = false;
    });
  }

  if (audioToggleBtn) audioToggleBtn.addEventListener('click', togglePlay);
  if (playerPlayBtn) playerPlayBtn.addEventListener('click', togglePlay);
  if (prevTrackBtn) prevTrackBtn.addEventListener('click', () => selectTrack(currentTrackIndex - 1, true));
  if (nextTrackBtn) nextTrackBtn.addEventListener('click', () => selectTrack(currentTrackIndex + 1, true));
  if (rewind10Btn) rewind10Btn.addEventListener('click', () => skipSeconds(-10));
  if (forward10Btn) forward10Btn.addEventListener('click', () => skipSeconds(10));

  if (loopModeBtn) {
    loopModeBtn.addEventListener('click', () => {
      singleLoop = !singleLoop;
      loopModeBtn.classList.toggle('is-single', singleLoop);
      loopModeBtn.setAttribute('aria-pressed', singleLoop ? 'true' : 'false');
      loopModeBtn.textContent = singleLoop ? 'একই সুর লুপ চালু' : 'অটো-নেক্সট চালু';
    });
  }

  trackButtons.forEach((btn, idx) => {
    btn.addEventListener('click', () => selectTrack(idx, true));
  });

  document.addEventListener('visibilitychange', () => {
    if (!audio) return;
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
