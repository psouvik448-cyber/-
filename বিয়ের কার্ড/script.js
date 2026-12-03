(() => {
  'use strict';

  const bengaliDigits = (value) => String(value).replace(/[0-9]/g, digit => '০১২৩৪৫৬৭৮৯'[Number(digit)]);
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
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

  const openingScreen = document.getElementById('openingScreen');
  const openButton = document.getElementById('openInvitation');
  const music = document.getElementById('bgMusic');
  const musicToggle = document.getElementById('musicToggle');
  let musicAvailable = false;

  // Load the exact uploaded Jodi Jodi MP3 from the repository's raw asset URL.
  musicToggle.hidden = false;
  musicToggle.disabled = false;
  musicToggle.title = 'Play or pause wedding music';
  music.addEventListener('canplay', () => { musicAvailable = true; });
  music.addEventListener('error', () => {
    musicAvailable = false;
    musicToggle.disabled = true;
    musicToggle.title = 'Wedding music could not be loaded';
    musicToggle.classList.add('music-unavailable');
  });
  music.load();

  const playMusic = async () => {
    if (!musicAvailable) return;
    try {
      await music.play();
      musicToggle.classList.add('is-playing');
      musicToggle.setAttribute('aria-pressed', 'true');
    } catch (_) {
      musicToggle.classList.remove('is-playing');
      musicToggle.setAttribute('aria-pressed', 'false');
    }
  };
  const pauseMusic = () => {
    music.pause();
    musicToggle.classList.remove('is-playing');
    musicToggle.setAttribute('aria-pressed', 'false');
  };

  openButton.addEventListener('click', () => {
    openingScreen.classList.add('is-opening');
    window.setTimeout(() => openingScreen.setAttribute('hidden', ''), 1500);
    if (musicAvailable) playMusic();
  });

  musicToggle.addEventListener('click', () => {
    if (!musicAvailable) return;
    if (music.paused) playMusic();
    else pauseMusic();
  });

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