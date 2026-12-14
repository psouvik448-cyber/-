(() => {
  'use strict';

  /**
   * Builds a living 2D Indian Wedding Character Stage combining the custom
   * cel-shaded cartoon portrait with layered SVG mandap stage animations.
   */
  const buildCharacterStage = (cfg) => `
    <div class="living-stage stage-${cfg.theme}" tabindex="0" role="button" aria-label="${cfg.ariaLabel}">
      <!-- Layer 1: Rotating Alpona Halo & Twinkling Mandap Fairy Lights -->
      <svg class="stage-alpona" viewBox="0 0 220 220" aria-hidden="true">
        <use href="#motif-alpona"/>
      </svg>

      <svg class="stage-arch-lights" viewBox="0 0 320 340" aria-hidden="true" preserveAspectRatio="none">
        <defs>
          <radialGradient id="bokehGold" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FFFBE6" stop-opacity="0.95"/>
            <stop offset="45%" stop-color="#FDE68A" stop-opacity="0.5"/>
            <stop offset="100%" stop-color="#FDE68A" stop-opacity="0"/>
          </radialGradient>
          <radialGradient id="bokehRose" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FFF0F5" stop-opacity="0.9"/>
            <stop offset="45%" stop-color="#FDA4AF" stop-opacity="0.45"/>
            <stop offset="100%" stop-color="#FDA4AF" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <path d="M16 332 V76 C16 30 56 14 160 14 C264 14 304 30 304 76 V332" fill="none" stroke="#C69A45" stroke-width="1.6" opacity="0.68"/>
        <path d="M24 332 V82 C24 38 62 22 160 22 C258 22 296 38 296 82 V332" fill="none" stroke="#C69A45" stroke-width="0.8" stroke-dasharray="3 5" opacity="0.5"/>
        <g class="stage-lights-odd">
          <circle cx="48" cy="48" r="10" fill="url(#bokehGold)"/>
          <circle cx="112" cy="22" r="11" fill="url(#bokehGold)"/>
          <circle cx="208" cy="22" r="11" fill="url(#bokehGold)"/>
          <circle cx="272" cy="48" r="10" fill="url(#bokehGold)"/>
        </g>
        <g class="stage-lights-even">
          <circle cx="78" cy="30" r="9" fill="url(#bokehRose)"/>
          <circle cx="160" cy="18" r="12" fill="url(#bokehGold)"/>
          <circle cx="242" cy="30" r="9" fill="url(#bokehRose)"/>
        </g>
      </svg>

      <!-- Layer 2: Swinging Marigold & Jasmine Toran Garlands -->
      <div class="stage-toran" aria-hidden="true">
        <svg viewBox="0 0 120 76"><use href="#motif-garland-drop"/></svg>
        <svg viewBox="0 0 120 76"><use href="#motif-garland-drop"/></svg>
      </div>

      <!-- Layer 3: Living Animated 2D Cartoon Character -->
      <div class="stage-character-rig ${cfg.rigClass}">
        <img src="${cfg.imgSrc}" alt="${cfg.imgAlt}" width="${cfg.width}" height="${cfg.height}" loading="lazy" decoding="async">
        <span class="crown-sparkle sparkle-a" aria-hidden="true">✦</span>
        <span class="crown-sparkle sparkle-b" aria-hidden="true">✧</span>
      </div>

      <!-- Layer 4: Foreground Animated Wedding Props (Pradips, Lotus/Kalash & Music Notes) -->
      <div class="stage-foreground-props" aria-hidden="true">
        <svg class="stage-prop-left" viewBox="0 0 90 90"><use href="#motif-pradip"/></svg>
        <svg class="stage-prop-accent" viewBox="0 0 ${cfg.accentBox}">${cfg.accentUse}</svg>
        <svg class="stage-prop-right" viewBox="0 0 90 90"><use href="#motif-pradip"/></svg>
      </div>

      <span class="stage-tap-hint" aria-hidden="true">${cfg.hintText}</span>
    </div>
  `;

  const mountAnimatedCharacters = () => {
    const configs = [
      {
        id: 'groomCharacterStage',
        theme: 'ivory',
        rigClass: 'rig-groom-motion',
        imgSrc: './assets/illustrations/groom-realistic.webp',
        imgAlt: 'বরের সাজে শঙ্কু মণ্ডল',
        width: 640,
        height: 640,
        ariaLabel: 'বরের সাজে শঙ্কু মণ্ডল — ট্যাপ করলে আশীর্বাদ ও পুষ্পবৃষ্টি হবে',
        accentBox: '100 110',
        accentUse: '<use href="#motif-kalash"/>',
        hintText: 'ট্যাপ করুন ✦',
        toast: 'বরের সাজে শঙ্কু মণ্ডল — শুভ অভ্যর্থনা ✨'
      },
      {
        id: 'brideCharacterStage',
        theme: 'ivory',
        rigClass: 'rig-bride-motion',
        imgSrc: './assets/illustrations/bride-realistic.webp',
        imgAlt: 'কনের সাজে শর্মিষ্ঠা ঘোষ',
        width: 640,
        height: 640,
        ariaLabel: 'কনের সাজে শর্মিষ্ঠা ঘোষ — ট্যাপ করলে শুভ দৃষ্টি পুষ্পবৃষ্টি হবে',
        accentBox: '80 64',
        accentUse: '<use href="#motif-lotus"/>',
        hintText: 'শুভ দৃষ্টি ✦',
        toast: 'কনের সাজে শর্মিষ্ঠা ঘোষ — শুভ দৃষ্টি 🌸'
      },
      {
        id: 'finaleCoupleStage',
        theme: 'royal',
        rigClass: 'rig-couple-motion',
        imgSrc: './assets/illustrations/couple-finale-realistic.webp',
        imgAlt: 'মালাবদল ও শুভ পরিণয়',
        width: 920,
        height: 690,
        ariaLabel: 'শুভ মালাবদল ও পরিণয় দৃশ্য — ট্যাপ করলে পুষ্পবৃষ্টি হবে',
        accentBox: '90 64',
        accentUse: '<use href="#motif-shankha"/>',
        hintText: 'শুভ পরিণয় ✦',
        toast: 'শুভ মালাবদল ও নবদম্পতির জন্য আশীর্বাদ 💛'
      }
    ];

    configs.forEach((cfg) => {
      const container = document.getElementById(cfg.id);
      if (!container) return;
      container.innerHTML = buildCharacterStage(cfg);

      const stage = container.querySelector('.living-stage');
      if (!stage) return;

      const react = () => {
        stage.classList.remove('is-reacting');
        window.requestAnimationFrame(() => {
          stage.classList.add('is-reacting');
        });
        window.setTimeout(() => stage.classList.remove('is-reacting'), 950);

        const rect = stage.getBoundingClientRect();
        if (typeof window.triggerFlowerShower === 'function') {
          window.triggerFlowerShower(rect.left + rect.width / 2, rect.top + rect.height * 0.36, 32);
        }
        if (typeof window.showWeddingToast === 'function') {
          window.showWeddingToast(cfg.toast);
        }
      };

      stage.addEventListener('click', react);
      stage.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          react();
        }
      });
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountAnimatedCharacters);
  } else {
    mountAnimatedCharacters();
  }
})();
