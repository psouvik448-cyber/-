(() => {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const el = (tag, attrs = {}, children = []) => {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      node.setAttribute(k, v);
    }
    for (const child of children) {
      node.appendChild(child);
    }
    return node;
  };

  /**
   * Injects the shared SVG vector motif library once into the DOM.
   */
  const mountSvgSpriteLibrary = () => {
    if (document.getElementById('wedding-svg-library')) return;
    const holder = document.createElement('div');
    holder.id = 'wedding-svg-library';
    holder.setAttribute('aria-hidden', 'true');
    holder.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;pointer-events:none';
    holder.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="artGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#FFF5CC"/>
            <stop offset="35%" stop-color="#E6BF65"/>
            <stop offset="70%" stop-color="#C69A45"/>
            <stop offset="100%" stop-color="#8B5E1A"/>
          </linearGradient>
          <linearGradient id="artGoldSoft" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#FFF4CA"/>
            <stop offset="55%" stop-color="#D7AD52"/>
            <stop offset="100%" stop-color="#9A6C22"/>
          </linearGradient>
          <linearGradient id="artRose" x1="15%" y1="10%" x2="85%" y2="95%">
            <stop offset="0%" stop-color="#FF7D8E"/>
            <stop offset="45%" stop-color="#C81E3A"/>
            <stop offset="100%" stop-color="#6F0C1D"/>
          </linearGradient>
          <linearGradient id="artLotus" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stop-color="#FFF0F5"/>
            <stop offset="50%" stop-color="#F79BB8"/>
            <stop offset="100%" stop-color="#B82954"/>
          </linearGradient>
          <radialGradient id="artMarigold" cx="45%" cy="40%" r="60%">
            <stop offset="0%" stop-color="#FFE169"/>
            <stop offset="55%" stop-color="#F59E0B"/>
            <stop offset="100%" stop-color="#B45309"/>
          </radialGradient>
          <linearGradient id="artLeaf" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#5BA157"/>
            <stop offset="60%" stop-color="#2E6B34"/>
            <stop offset="100%" stop-color="#1B4320"/>
          </linearGradient>
          <radialGradient id="artFlameOuter" cx="50%" cy="68%" r="55%">
            <stop offset="0%" stop-color="#FFF8B8"/>
            <stop offset="45%" stop-color="#FFB703"/>
            <stop offset="100%" stop-color="#E85D04"/>
          </radialGradient>
          <radialGradient id="artFlameAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FFD166" stop-opacity="0.72"/>
            <stop offset="60%" stop-color="#F77F00" stop-opacity="0.22"/>
            <stop offset="100%" stop-color="#F77F00" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="artTerracotta" x1="15%" y1="10%" x2="85%" y2="95%">
            <stop offset="0%" stop-color="#E58958"/>
            <stop offset="55%" stop-color="#B84B24"/>
            <stop offset="100%" stop-color="#6F230D"/>
          </linearGradient>
          <linearGradient id="artShankha" x1="10%" y1="10%" x2="90%" y2="90%">
            <stop offset="0%" stop-color="#FFFFFF"/>
            <stop offset="65%" stop-color="#F5E9D3"/>
            <stop offset="100%" stop-color="#D7BE94"/>
          </linearGradient>

          <!-- Cartoon Rose -->
          <symbol id="motif-rose" viewBox="0 0 64 64">
            <g class="anim-bloom">
              <path d="M16 44 C8 40 6 28 16 24 C10 15 20 8 28 14 C32 6 44 8 44 18 C54 18 56 30 48 36 C54 44 44 54 34 48 C28 56 16 52 16 44 Z" fill="url(#artRose)" stroke="#450A14" stroke-width="2" stroke-linejoin="round"/>
              <path d="M22 36 C18 28 24 20 32 22 C40 20 44 28 40 36 C36 42 26 42 22 36 Z" fill="#D92D4B" stroke="#450A14" stroke-width="1.6"/>
              <path d="M27 32 C26 27 30 24 34 26 C37 28 36 33 32 34 C29 35 28 33 27 32 Z" fill="#FF8FA0" stroke="#450A14" stroke-width="1.4"/>
              <circle cx="32" cy="30" r="2.2" fill="#FFF0C8"/>
            </g>
          </symbol>

          <!-- Cartoon Lotus (Padma) -->
          <symbol id="motif-lotus" viewBox="0 0 80 64">
            <g class="anim-bloom">
              <path d="M40 52 C24 52 10 42 8 26 C18 28 27 34 32 42 Z" fill="url(#artLotus)" stroke="#450A14" stroke-width="1.8" stroke-linejoin="round"/>
              <path d="M40 52 C56 52 70 42 72 26 C62 28 53 34 48 42 Z" fill="url(#artLotus)" stroke="#450A14" stroke-width="1.8" stroke-linejoin="round"/>
              <path d="M40 52 C26 48 18 32 22 16 C30 22 35 32 37 44 Z" fill="url(#artLotus)" stroke="#450A14" stroke-width="1.8" stroke-linejoin="round"/>
              <path d="M40 52 C54 48 62 32 58 16 C50 22 45 32 43 44 Z" fill="url(#artLotus)" stroke="#450A14" stroke-width="1.8" stroke-linejoin="round"/>
              <path d="M40 52 C31 40 31 20 40 8 C49 20 49 40 40 52 Z" fill="#FFE6EE" stroke="#450A14" stroke-width="1.8" stroke-linejoin="round"/>
              <ellipse cx="40" cy="53" rx="14" ry="4" fill="url(#artGold)" stroke="#450A14" stroke-width="1.5"/>
            </g>
          </symbol>

          <!-- Cartoon Marigold (Genda) -->
          <symbol id="motif-marigold" viewBox="0 0 64 64">
            <g class="anim-bloom-slow">
              <circle cx="32" cy="32" r="22" fill="url(#artMarigold)" stroke="#450A14" stroke-width="2" stroke-dasharray="6 3"/>
              <circle cx="32" cy="32" r="16" fill="#FBBF24" stroke="#78350F" stroke-width="1.6" stroke-dasharray="4 2"/>
              <circle cx="32" cy="32" r="9" fill="#F59E0B" stroke="#78350F" stroke-width="1.5"/>
              <circle cx="32" cy="32" r="4" fill="#FFF3B0"/>
            </g>
          </symbol>

          <!-- Cartoon Jasmine Cluster -->
          <symbol id="motif-jasmine" viewBox="0 0 48 48">
            <g class="anim-bloom">
              <path d="M24 7 C26 14 27 17 24 22 C21 17 22 14 24 7 Z" fill="#FFFDF7" stroke="#8C5E22" stroke-width="1.1"/>
              <path d="M38 16 C32 20 29 22 25 22 C28 18 32 15 38 16 Z" fill="#FFFDF7" stroke="#8C5E22" stroke-width="1.1"/>
              <path d="M34 36 C29 31 27 28 25 24 C29 26 33 30 34 36 Z" fill="#FFFDF7" stroke="#8C5E22" stroke-width="1.1"/>
              <path d="M14 36 C15 30 19 26 23 24 C21 28 19 31 14 36 Z" fill="#FFFDF7" stroke="#8C5E22" stroke-width="1.1"/>
              <path d="M10 16 C16 15 20 18 23 22 C19 22 16 20 10 16 Z" fill="#FFFDF7" stroke="#8C5E22" stroke-width="1.1"/>
              <circle cx="24" cy="23" r="3.4" fill="#F4C44E" stroke="#8C5E22" stroke-width="1"/>
            </g>
          </symbol>

          <!-- Swaying Mango Leaf Pair -->
          <symbol id="motif-leaf-pair" viewBox="0 0 64 48">
            <g class="anim-leaf-sway">
              <path d="M8 38 C16 14 38 8 56 14 C46 30 28 40 8 38 Z" fill="url(#artLeaf)" stroke="#24090E" stroke-width="1.7" stroke-linejoin="round"/>
              <path d="M10 36 C25 27 40 20 52 15" fill="none" stroke="#B7E4A6" stroke-width="1.2" stroke-linecap="round"/>
              <path d="M12 40 C22 28 38 28 52 38 C38 46 22 46 12 40 Z" fill="url(#artLeaf)" stroke="#24090E" stroke-width="1.6" stroke-linejoin="round"/>
            </g>
          </symbol>

          <!-- Brass Pradip / Diya with Animated Flame -->
          <symbol id="motif-pradip" viewBox="0 0 90 90">
            <circle class="flame-aura" cx="45" cy="32" r="28" fill="url(#artFlameAura)"/>
            <g class="flame-group">
              <path class="flame-outer" d="M45 12 C54 24 57 35 45 45 C33 35 36 24 45 12 Z" fill="url(#artFlameOuter)" stroke="#7C2D12" stroke-width="1.5" stroke-linejoin="round"/>
              <path class="flame-inner" d="M45 22 C49 29 50 36 45 42 C40 36 41 29 45 22 Z" fill="#FFFBEB"/>
            </g>
            <path d="M14 48 C26 48 64 48 76 48 C70 62 58 68 45 68 C32 68 20 62 14 48 Z" fill="url(#artGold)" stroke="#450A14" stroke-width="2" stroke-linejoin="round"/>
            <path d="M22 48 C28 54 62 54 68 48" fill="none" stroke="#FFF4CA" stroke-width="1.4" opacity="0.75"/>
            <path d="M35 68 L55 68 L60 76 L30 76 Z" fill="url(#artGoldSoft)" stroke="#450A14" stroke-width="2" stroke-linejoin="round"/>
          </symbol>

          <!-- Mangal Ghat / Kalash -->
          <symbol id="motif-kalash" viewBox="0 0 100 110">
            <g class="anim-leaf-sway">
              <path d="M50 42 C34 28 24 14 28 6 C40 12 48 24 50 42 Z" fill="url(#artLeaf)" stroke="#24090E" stroke-width="1.6"/>
              <path d="M50 42 C66 28 76 14 72 6 C60 12 52 24 50 42 Z" fill="url(#artLeaf)" stroke="#24090E" stroke-width="1.6"/>
              <path d="M50 42 C30 34 14 28 12 20 C26 20 38 28 50 42 Z" fill="url(#artLeaf)" stroke="#24090E" stroke-width="1.6"/>
              <path d="M50 42 C70 34 86 28 88 20 C74 20 62 28 50 42 Z" fill="url(#artLeaf)" stroke="#24090E" stroke-width="1.6"/>
            </g>
            <ellipse cx="50" cy="30" rx="13" ry="15" fill="#7C4A22" stroke="#361909" stroke-width="1.8"/>
            <path d="M38 42 H62 L58 50 H42 Z" fill="url(#artGold)" stroke="#450A14" stroke-width="1.8"/>
            <path d="M40 50 C20 58 20 88 38 96 H62 C80 88 80 58 60 50 Z" fill="url(#artTerracotta)" stroke="#450A14" stroke-width="2"/>
            <path d="M34 96 H66 L69 102 H31 Z" fill="url(#artGold)" stroke="#450A14" stroke-width="1.8"/>
            <!-- Auspicious Sindoor Swastik on Ghat -->
            <path d="M50 65 V81 M42 73 H58 M50 65 H56 M58 73 V79 M50 81 H44 M42 73 V67" fill="none" stroke="#FFF4CA" stroke-width="2.2" stroke-linecap="round"/>
          </symbol>

          <!-- Shankha Conch Shell -->
          <symbol id="motif-shankha" viewBox="0 0 90 64">
            <g class="anim-bloom-slow">
              <path d="M14 34 C18 16 42 10 62 18 C72 22 80 28 84 34 C76 41 68 46 56 48 C36 52 20 46 14 34 Z" fill="url(#artShankha)" stroke="#450A14" stroke-width="1.9" stroke-linejoin="round"/>
              <path d="M14 34 C10 28 12 20 18 18 C22 24 22 42 16 47 C11 45 10 39 14 34 Z" fill="#FFF5E1" stroke="#450A14" stroke-width="1.7"/>
              <path d="M32 16 C38 26 38 38 32 47 M46 15 C52 26 52 38 46 47 M60 19 C65 27 65 37 60 44 M71 24 C75 30 75 36 71 41" fill="none" stroke="#C69A45" stroke-width="1.6" stroke-linecap="round"/>
              <ellipse cx="16" cy="33" rx="3.2" ry="7.5" fill="url(#artGold)" stroke="#450A14" stroke-width="1.4"/>
            </g>
          </symbol>

          <!-- Crossed Shehnai Pair -->
          <symbol id="motif-shehnai" viewBox="0 0 110 70">
            <g>
              <path d="M20 52 L78 16 L84 26 L24 56 Z" fill="#6F1423" stroke="#450A14" stroke-width="1.8"/>
              <path d="M76 14 L92 10 L86 28 Z" fill="url(#artGold)" stroke="#450A14" stroke-width="1.8" stroke-linejoin="round"/>
              <path d="M90 52 L32 16 L26 26 L86 56 Z" fill="#6F1423" stroke="#450A14" stroke-width="1.8"/>
              <path d="M34 14 L18 10 L24 28 Z" fill="url(#artGold)" stroke="#450A14" stroke-width="1.8" stroke-linejoin="round"/>
              <circle cx="55" cy="36" r="7" fill="url(#artRose)" stroke="#450A14" stroke-width="1.6"/>
              <circle cx="55" cy="36" r="2.5" fill="#FFF0C8"/>
            </g>
          </symbol>

          <!-- Self-drawing Bengali Alpona Lotus Mandala -->
          <symbol id="motif-alpona" viewBox="0 0 220 220">
            <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
              <circle class="alpona-stroke alpona-slow" cx="110" cy="110" r="98" stroke-width="1.5" stroke-dasharray="6 4"/>
              <circle class="alpona-stroke" cx="110" cy="110" r="84" stroke-width="2"/>
              <circle class="alpona-stroke" cx="110" cy="110" r="56" stroke-width="1.4" stroke-dasharray="3 4"/>
              <g id="alpona-petal-unit">
                <path class="alpona-stroke" d="M110 26 C125 48 125 68 110 86 C95 68 95 48 110 26 Z" stroke-width="1.8"/>
                <path class="alpona-stroke" d="M110 12 C115 18 115 22 110 26 C105 22 105 18 110 12 Z" stroke-width="1.3"/>
                <circle cx="110" cy="19" r="2" fill="currentColor" stroke="none"/>
              </g>
              <use href="#alpona-petal-unit" transform="rotate(45 110 110)"/>
              <use href="#alpona-petal-unit" transform="rotate(90 110 110)"/>
              <use href="#alpona-petal-unit" transform="rotate(135 110 110)"/>
              <use href="#alpona-petal-unit" transform="rotate(180 110 110)"/>
              <use href="#alpona-petal-unit" transform="rotate(225 110 110)"/>
              <use href="#alpona-petal-unit" transform="rotate(270 110 110)"/>
              <use href="#alpona-petal-unit" transform="rotate(315 110 110)"/>
              <circle class="alpona-stroke" cx="110" cy="110" r="20" stroke-width="2"/>
              <circle cx="110" cy="110" r="6" fill="currentColor" stroke="none"/>
            </g>
          </symbol>

          <!-- Ornamental Animated Floral Corner Bracket -->
          <symbol id="motif-corner-vine" viewBox="0 0 140 140">
            <!-- Flowing gold filigree lines -->
            <path class="corner-line-draw" d="M8 132 V36 C8 18 18 8 36 8 H132" fill="none" stroke="url(#artGold)" stroke-width="2.6" stroke-linecap="round"/>
            <path class="corner-line-shimmer" d="M18 116 V42 C18 26 26 18 42 18 H116" fill="none" stroke="#FFF4CA" stroke-width="1.3" stroke-dasharray="6 5" stroke-linecap="round"/>
            <path d="M14 96 C42 92 48 64 46 46 C64 48 92 42 96 14" fill="none" stroke="url(#artGold)" stroke-width="1.6" stroke-linecap="round"/>
            <!-- Swaying leaf sprays -->
            <use href="#motif-leaf-pair" x="48" y="2" width="38" height="28"/>
            <use href="#motif-leaf-pair" x="2" y="50" width="38" height="28" transform="rotate(-70 21 64)"/>
            <!-- Blooming Corner Rose & Jasmine Buds -->
            <use href="#motif-rose" x="6" y="6" width="44" height="44"/>
            <use href="#motif-jasmine" x="46" y="16" width="24" height="24"/>
            <use href="#motif-jasmine" x="16" y="46" width="24" height="24"/>
            <circle class="corner-gem" cx="104" cy="18" r="3" fill="#FFF0C8"/>
            <circle class="corner-gem" cx="18" cy="104" r="3" fill="#FFF0C8"/>
          </symbol>

          <!-- Hanging Garland Toran Segment -->
          <symbol id="motif-garland-drop" viewBox="0 0 120 76">
            <g class="anim-garland-swing">
              <path d="M6 10 Q60 44 114 10" fill="none" stroke="#366E3A" stroke-width="4" stroke-linecap="round"/>
              <use href="#motif-marigold" x="14" y="6" width="26" height="26"/>
              <use href="#motif-jasmine" x="34" y="16" width="20" height="20"/>
              <use href="#motif-rose" x="46" y="18" width="28" height="28"/>
              <use href="#motif-jasmine" x="68" y="16" width="20" height="20"/>
              <use href="#motif-marigold" x="80" y="6" width="26" height="26"/>
              <!-- Center Hanging Tassel & Brass Bell -->
              <line x1="60" y1="36" x2="60" y2="56" stroke="#E6BF65" stroke-width="2.2"/>
              <path d="M54 56 C54 51 66 51 66 56 L69 65 H51 Z" fill="url(#artGold)" stroke="#450A14" stroke-width="1.4"/>
              <circle cx="60" cy="68" r="3" fill="#FFF0C8" stroke="#450A14" stroke-width="1"/>
            </g>
          </symbol>
        </defs>
      </svg>
    `;
    document.body.prepend(holder);
  };

  /**
   * Creates an animated SVG border overlay around a target container.
   */
  const createCornerLayer = (variant = 'gold', includeSideVines = true) => {
    const layer = document.createElement('div');
    layer.className = `animated-border-layer border-${variant}`;
    layer.setAttribute('aria-hidden', 'true');

    const positions = ['tl', 'tr', 'bl', 'br'];
    positions.forEach(pos => {
      const svg = el('svg', {
        class: `border-corner corner-${pos}`,
        viewBox: '0 0 140 140'
      }, [
        el('use', { href: '#motif-corner-vine' })
      ]);
      layer.appendChild(svg);
    });

    if (includeSideVines) {
      // Side blooming floral vine rails (preserved aspect ratio, zero distortion)
      ['left', 'right'].forEach(side => {
        const rail = el('svg', {
          class: `border-vine-rail rail-${side}`,
          viewBox: '0 0 44 400',
          preserveAspectRatio: 'xMidYMid slice'
        }, [
          el('path', {
            class: 'vine-stem',
            d: 'M22 0 C14 50 30 100 22 150 C14 200 30 250 22 300 C14 350 30 380 22 400',
            fill: 'none',
            stroke: '#C69A45',
            'stroke-width': '1.6'
          }),
          el('use', { href: '#motif-leaf-pair', x: '6', y: '52', width: '32', height: '24' }),
          el('use', { href: '#motif-marigold', x: '9', y: '98', width: '26', height: '26' }),
          el('use', { href: '#motif-leaf-pair', x: '6', y: '168', width: '32', height: '24' }),
          el('use', { href: '#motif-lotus', x: '5', y: '212', width: '34', height: '26' }),
          el('use', { href: '#motif-leaf-pair', x: '6', y: '286', width: '32', height: '24' }),
          el('use', { href: '#motif-jasmine', x: '11', y: '334', width: '22', height: '22' })
        ]);
        layer.appendChild(rail);
      });
    }

    return layer;
  };

  /**
   * Mounts scene-specific decorative borders and ceremonial motifs.
   */
  const mountAnimatedBorders = () => {
    mountSvgSpriteLibrary();

    // 1. Opening screen: hanging floral garlands + 4 clean corner filigree brackets
    const opening = document.getElementById('openingScreen');
    if (opening && !opening.querySelector('.animated-border-layer')) {
      opening.appendChild(createCornerLayer('royal', false));
      const toran = document.createElement('div');
      toran.className = 'opening-toran';
      toran.setAttribute('aria-hidden', 'true');
      toran.innerHTML = `
        <svg viewBox="0 0 120 76"><use href="#motif-garland-drop"/></svg>
        <svg viewBox="0 0 120 76"><use href="#motif-garland-drop"/></svg>
        <svg viewBox="0 0 120 76"><use href="#motif-garland-drop"/></svg>
        <svg viewBox="0 0 120 76"><use href="#motif-garland-drop"/></svg>
      `;
      opening.appendChild(toran);
    }

    // 2. Hero section: top garland toran, animated corners & vines, twin pradips
    const hero = document.getElementById('top');
    if (hero && !hero.querySelector('.animated-border-layer')) {
      hero.appendChild(createCornerLayer('royal'));
      const heroToran = document.createElement('div');
      heroToran.className = 'hero-toran';
      heroToran.setAttribute('aria-hidden', 'true');
      heroToran.innerHTML = `
        <svg viewBox="0 0 120 76"><use href="#motif-garland-drop"/></svg>
        <svg viewBox="0 0 120 76"><use href="#motif-garland-drop"/></svg>
        <svg viewBox="0 0 120 76"><use href="#motif-garland-drop"/></svg>
      `;
      hero.prepend(heroToran);
    }

    // 3. Section 01 (Groom & Bride)
    const intro = document.getElementById('পরিচিতি');
    if (intro && !intro.querySelector('.animated-border-layer')) {
      intro.appendChild(createCornerLayer('ivory'));
    }

    // 4. Section 02 (Letter)
    const letter = document.getElementById('আমন্ত্রণ');
    if (letter && !letter.querySelector('.animated-border-layer')) {
      letter.appendChild(createCornerLayer('ivory'));
    }

    // 5. Section 03 (Events)
    const events = document.getElementById('অনুষ্ঠান');
    if (events && !events.querySelector('.animated-border-layer')) {
      events.appendChild(createCornerLayer('ivory'));
    }

    // 6. Finale / Hosts
    const hosts = document.getElementById('hosts');
    if (hosts && !hosts.querySelector('.animated-border-layer')) {
      hosts.appendChild(createCornerLayer('royal'));
    }
  };

  /**
   * Smooth GPU-friendly Canvas Petal & Golden Particle System using cached sprites.
   */
  const initPetalAndParticleEngine = () => {
    const canvas = document.getElementById('petalCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const PETAL_COLORS = [
      { fill: '#D93856', stroke: '#7A1124', type: 'rose' },
      { fill: '#F59E0B', stroke: '#92400E', type: 'marigold' },
      { fill: '#FBCFE8', stroke: '#9D174D', type: 'lotus' },
      { fill: '#FFF4CA', stroke: '#C69A45', type: 'spark' }
    ];

    // Pre-render each cartoon petal onto a 32x32 offscreen canvas once for 60 FPS mobile blitting
    const sprites = PETAL_COLORS.map(cfg => {
      const c = document.createElement('canvas');
      c.width = 32;
      c.height = 32;
      const sctx = c.getContext('2d');
      if (sctx) {
        sctx.translate(16, 16);
        if (cfg.type === 'spark') {
          sctx.fillStyle = cfg.fill;
          sctx.beginPath();
          sctx.arc(0, 0, 6, 0, Math.PI * 2);
          sctx.fill();
        } else {
          const s = 12;
          sctx.fillStyle = cfg.fill;
          sctx.strokeStyle = cfg.stroke;
          sctx.lineWidth = 1.6;
          sctx.beginPath();
          sctx.moveTo(0, -s);
          sctx.bezierCurveTo(s * 0.95, -s * 0.4, s * 0.85, s * 0.85, 0, s);
          sctx.bezierCurveTo(-s * 0.85, s * 0.85, -s * 0.95, -s * 0.4, 0, -s);
          sctx.fill();
          sctx.stroke();
        }
      }
      return { canvas: c, isSpark: cfg.type === 'spark' };
    });

    const makeParticle = (burst = false, bx = 0, by = 0) => {
      const idx = Math.floor(Math.random() * sprites.length);
      const isSpark = sprites[idx].isSpark;
      if (burst) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 2.2 + Math.random() * 5.0;
        return {
          x: bx,
          y: by,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 2.6,
          scale: isSpark ? 0.35 + Math.random() * 0.25 : 0.48 + Math.random() * 0.45,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.075,
          swayPhase: Math.random() * Math.PI * 2,
          swaySpeed: 0.02 + Math.random() * 0.025,
          opacity: 0.92,
          gravity: isSpark ? 0.045 : 0.065,
          burst: true,
          spriteIdx: idx
        };
      }
      return {
        x: Math.random() * width,
        y: Math.random() * -height * 0.35 - 15,
        vx: (Math.random() - 0.5) * 0.3,
        vy: isSpark ? 0.45 + Math.random() * 0.45 : 0.72 + Math.random() * 0.82,
        scale: isSpark ? 0.3 + Math.random() * 0.22 : 0.45 + Math.random() * 0.4,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.025,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.015 + Math.random() * 0.018,
        opacity: isSpark ? 0.65 : 0.74,
        gravity: 0,
        burst: false,
        spriteIdx: idx
      };
    };

    const baseCount = width < 640 ? 12 : 20;
    const particles = [];
    for (let i = 0; i < baseCount; i += 1) {
      const p = makeParticle(false);
      p.y = Math.random() * height;
      particles.push(p);
    }

    const drawPetal = (p) => {
      const sp = sprites[p.spriteIdx].canvas;
      const drawSize = 32 * p.scale;
      ctx.globalAlpha = Math.max(0, p.opacity);
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.drawImage(sp, -drawSize * 0.5, -drawSize * 0.5, drawSize, drawSize);
      ctx.restore();
    };

    window.triggerFlowerShower = (originX = width / 2, originY = height * 0.42, count = 36) => {
      if (reducedMotion) return;
      const cap = Math.min(count, 48);
      for (let i = 0; i < cap; i += 1) {
        if (particles.length < 90) {
          particles.push(makeParticle(true, originX, originY));
        }
      }
    };

    if (reducedMotion) {
      particles.slice(0, 8).forEach(drawPetal);
      return;
    }

    let rafId = 0;
    const tick = () => {
      if (document.hidden) {
        rafId = window.requestAnimationFrame(tick);
        return;
      }
      ctx.clearRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.swayPhase += p.swaySpeed;
        if (p.burst) {
          p.vy += p.gravity;
          p.vx *= 0.992;
          p.x += p.vx + Math.sin(p.swayPhase) * 0.42;
          p.y += p.vy;
          p.opacity -= 0.005;
          if (p.opacity <= 0.02 || p.y > height + 30) {
            particles.splice(i, 1);
            continue;
          }
        } else {
          p.x += p.vx + Math.sin(p.swayPhase) * 0.5;
          p.y += p.vy;
          if (p.y > height + 24) {
            p.y = -18;
            p.x = Math.random() * width;
          }
          if (p.x > width + 24) p.x = -18;
          if (p.x < -24) p.x = width + 18;
        }
        p.rot += p.vRot;
        drawPetal(p);
      }
      ctx.globalAlpha = 1;

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener('beforeunload', () => window.cancelAnimationFrame(rafId));
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      mountAnimatedBorders();
      initPetalAndParticleEngine();
    });
  } else {
    mountAnimatedBorders();
    initPetalAndParticleEngine();
  }
})();
