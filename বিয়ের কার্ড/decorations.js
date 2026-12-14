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
   * Injects fine metallic-gold filigree and realistic botanical SVG motifs (no cartoon outlines).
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
            <stop offset="0%" stop-color="#FFF7D6"/>
            <stop offset="32%" stop-color="#E7C26B"/>
            <stop offset="68%" stop-color="#C69A45"/>
            <stop offset="100%" stop-color="#8A5E1A"/>
          </linearGradient>
          <linearGradient id="artGoldSoft" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#FFF4CA"/>
            <stop offset="55%" stop-color="#D7AD52"/>
            <stop offset="100%" stop-color="#9A6C22"/>
          </linearGradient>
          <radialGradient id="artRose" cx="38%" cy="35%" r="68%">
            <stop offset="0%" stop-color="#F26B7D"/>
            <stop offset="42%" stop-color="#B81935"/>
            <stop offset="85%" stop-color="#6E0A1D"/>
            <stop offset="100%" stop-color="#4A0512"/>
          </radialGradient>
          <linearGradient id="artLotus" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stop-color="#FFF5F8"/>
            <stop offset="45%" stop-color="#F6A6C1"/>
            <stop offset="100%" stop-color="#B52B56"/>
          </linearGradient>
          <radialGradient id="artMarigold" cx="42%" cy="38%" r="62%">
            <stop offset="0%" stop-color="#FFE680"/>
            <stop offset="50%" stop-color="#F59E0B"/>
            <stop offset="88%" stop-color="#B45309"/>
            <stop offset="100%" stop-color="#78350F"/>
          </radialGradient>
          <linearGradient id="artLeaf" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#5E9E56"/>
            <stop offset="55%" stop-color="#2D6232"/>
            <stop offset="100%" stop-color="#17381B"/>
          </linearGradient>
          <radialGradient id="artFlameOuter" cx="50%" cy="72%" r="55%">
            <stop offset="0%" stop-color="#FFFCE0"/>
            <stop offset="45%" stop-color="#FFC324"/>
            <stop offset="85%" stop-color="#EA580C"/>
            <stop offset="100%" stop-color="#EA580C" stop-opacity="0"/>
          </radialGradient>
          <radialGradient id="artFlameAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FFD166" stop-opacity="0.78"/>
            <stop offset="55%" stop-color="#F77F00" stop-opacity="0.22"/>
            <stop offset="100%" stop-color="#F77F00" stop-opacity="0"/>
          </radialGradient>
          <radialGradient id="artTerracotta" cx="35%" cy="30%" r="72%">
            <stop offset="0%" stop-color="#E89362"/>
            <stop offset="52%" stop-color="#B34A24"/>
            <stop offset="100%" stop-color="#5E1D0A"/>
          </radialGradient>
          <linearGradient id="artShankha" x1="15%" y1="10%" x2="88%" y2="90%">
            <stop offset="0%" stop-color="#FFFFFF"/>
            <stop offset="58%" stop-color="#F3E6CE"/>
            <stop offset="100%" stop-color="#C9AF82"/>
          </linearGradient>

          <!-- Realistic Soft-Shaded Rose -->
          <symbol id="motif-rose" viewBox="0 0 64 64">
            <g class="anim-bloom">
              <path d="M16 44 C8 40 6 28 16 24 C10 15 20 8 28 14 C32 6 44 8 44 18 C54 18 56 30 48 36 C54 44 44 54 34 48 C28 56 16 52 16 44 Z" fill="url(#artRose)"/>
              <path d="M22 36 C18 28 24 20 32 22 C40 20 44 28 40 36 C36 42 26 42 22 36 Z" fill="#C41E3A" opacity="0.88"/>
              <path d="M27 32 C26 27 30 24 34 26 C37 28 36 33 32 34 C29 35 28 33 27 32 Z" fill="#F48A9B" opacity="0.75"/>
              <circle cx="32" cy="30" r="2" fill="#FFF2CC" opacity="0.9"/>
            </g>
          </symbol>

          <!-- Realistic Soft-Shaded Sacred Lotus -->
          <symbol id="motif-lotus" viewBox="0 0 80 64">
            <g class="anim-bloom">
              <path d="M40 52 C24 52 10 42 8 26 C18 28 27 34 32 42 Z" fill="url(#artLotus)" opacity="0.9"/>
              <path d="M40 52 C56 52 70 42 72 26 C62 28 53 34 48 42 Z" fill="url(#artLotus)" opacity="0.9"/>
              <path d="M40 52 C26 48 18 32 22 16 C30 22 35 32 37 44 Z" fill="url(#artLotus)"/>
              <path d="M40 52 C54 48 62 32 58 16 C50 22 45 32 43 44 Z" fill="url(#artLotus)"/>
              <path d="M40 52 C31 40 31 20 40 8 C49 20 49 40 40 52 Z" fill="#FFF0F5"/>
              <ellipse cx="40" cy="53" rx="13" ry="3.5" fill="url(#artGold)"/>
            </g>
          </symbol>

          <!-- Realistic Layered Marigold -->
          <symbol id="motif-marigold" viewBox="0 0 64 64">
            <g class="anim-bloom-slow">
              <circle cx="32" cy="32" r="22" fill="url(#artMarigold)"/>
              <circle cx="32" cy="32" r="17" fill="none" stroke="#FFF3B0" stroke-width="2" stroke-dasharray="3 3" opacity="0.5"/>
              <circle cx="32" cy="32" r="13" fill="#F59E0B" opacity="0.9"/>
              <circle cx="32" cy="32" r="7" fill="#D97706"/>
              <circle cx="32" cy="32" r="3.2" fill="#FEF08A"/>
            </g>
          </symbol>

          <!-- Delicate Jasmine Blossom -->
          <symbol id="motif-jasmine" viewBox="0 0 48 48">
            <g class="anim-bloom">
              <path d="M24 7 C26 14 27 17 24 22 C21 17 22 14 24 7 Z" fill="#FFFDF8"/>
              <path d="M38 16 C32 20 29 22 25 22 C28 18 32 15 38 16 Z" fill="#FFFDF8"/>
              <path d="M34 36 C29 31 27 28 25 24 C29 26 33 30 34 36 Z" fill="#FFFDF8"/>
              <path d="M14 36 C15 30 19 26 23 24 C21 28 19 31 14 36 Z" fill="#FFFDF8"/>
              <path d="M10 16 C16 15 20 18 23 22 C19 22 16 20 10 16 Z" fill="#FFFDF8"/>
              <circle cx="24" cy="23" r="3" fill="#EAB308"/>
            </g>
          </symbol>

          <!-- Realistic Mango Leaf Pair -->
          <symbol id="motif-leaf-pair" viewBox="0 0 64 48">
            <g class="anim-leaf-sway">
              <path d="M8 38 C16 14 38 8 56 14 C46 30 28 40 8 38 Z" fill="url(#artLeaf)"/>
              <path d="M10 36 C25 27 40 20 52 15" fill="none" stroke="rgba(220,245,205,0.55)" stroke-width="1" stroke-linecap="round"/>
              <path d="M12 40 C22 28 38 28 52 38 C38 46 22 46 12 40 Z" fill="url(#artLeaf)" opacity="0.92"/>
            </g>
          </symbol>

          <!-- Realistic Brass Pradip / Diya with Warm Candlelight Flame -->
          <symbol id="motif-pradip" viewBox="0 0 90 90">
            <circle class="flame-aura" cx="45" cy="30" r="30" fill="url(#artFlameAura)"/>
            <g class="flame-group">
              <path class="flame-outer" d="M45 10 C55 24 58 36 45 46 C32 36 35 24 45 10 Z" fill="url(#artFlameOuter)"/>
              <path class="flame-inner" d="M45 21 C49 29 50 36 45 42 C40 36 41 29 45 21 Z" fill="#FFFDF2" opacity="0.95"/>
            </g>
            <path d="M14 48 C26 48 64 48 76 48 C70 62 58 68 45 68 C32 68 20 62 14 48 Z" fill="url(#artGold)"/>
            <path d="M22 48 C28 54 62 54 68 48" fill="none" stroke="rgba(255,248,220,0.65)" stroke-width="1.2"/>
            <path d="M35 68 L55 68 L60 76 L30 76 Z" fill="url(#artGoldSoft)"/>
          </symbol>

          <!-- Realistic Mangal Ghat / Kalash -->
          <symbol id="motif-kalash" viewBox="0 0 100 110">
            <g class="anim-leaf-sway">
              <path d="M50 42 C34 28 24 14 28 6 C40 12 48 24 50 42 Z" fill="url(#artLeaf)"/>
              <path d="M50 42 C66 28 76 14 72 6 C60 12 52 24 50 42 Z" fill="url(#artLeaf)"/>
              <path d="M50 42 C30 34 14 28 12 20 C26 20 38 28 50 42 Z" fill="url(#artLeaf)" opacity="0.92"/>
              <path d="M50 42 C70 34 86 28 88 20 C74 20 62 28 50 42 Z" fill="url(#artLeaf)" opacity="0.92"/>
            </g>
            <ellipse cx="50" cy="30" rx="13" ry="15" fill="#70421F"/>
            <path d="M38 42 H62 L58 50 H42 Z" fill="url(#artGold)"/>
            <path d="M40 50 C20 58 20 88 38 96 H62 C80 88 80 58 60 50 Z" fill="url(#artTerracotta)"/>
            <path d="M34 96 H66 L69 102 H31 Z" fill="url(#artGold)"/>
            <path d="M50 65 V81 M42 73 H58 M50 65 H56 M58 73 V79 M50 81 H44 M42 73 V67" fill="none" stroke="#FFF4CA" stroke-width="2" stroke-linecap="round"/>
          </symbol>

          <!-- Realistic Natural Shankha Conch Shell -->
          <symbol id="motif-shankha" viewBox="0 0 90 64">
            <g class="anim-bloom-slow">
              <path d="M14 34 C18 16 42 10 62 18 C72 22 80 28 84 34 C76 41 68 46 56 48 C36 52 20 46 14 34 Z" fill="url(#artShankha)"/>
              <path d="M14 34 C10 28 12 20 18 18 C22 24 22 42 16 47 C11 45 10 39 14 34 Z" fill="#FBF2E1"/>
              <path d="M32 16 C38 26 38 38 32 47 M46 15 C52 26 52 38 46 47 M60 19 C65 27 65 37 60 44 M71 24 C75 30 75 36 71 41" fill="none" stroke="rgba(198,154,69,0.65)" stroke-width="1.3" stroke-linecap="round"/>
              <ellipse cx="16" cy="33" rx="3" ry="7.2" fill="url(#artGold)"/>
            </g>
          </symbol>

          <!-- Crossed Shehnai Ceremonial Pair -->
          <symbol id="motif-shehnai" viewBox="0 0 110 70">
            <g>
              <path d="M20 52 L78 16 L84 26 L24 56 Z" fill="#6F1423"/>
              <path d="M76 14 L92 10 L86 28 Z" fill="url(#artGold)"/>
              <path d="M90 52 L32 16 L26 26 L86 56 Z" fill="#6F1423"/>
              <path d="M34 14 L18 10 L24 28 Z" fill="url(#artGold)"/>
              <circle cx="55" cy="36" r="6" fill="url(#artRose)"/>
              <circle cx="55" cy="36" r="2" fill="#FFF0C8"/>
            </g>
          </symbol>

          <!-- Fine Traditional Bengali Alpona Lotus Mandala -->
          <symbol id="motif-alpona" viewBox="0 0 220 220">
            <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
              <circle class="alpona-stroke alpona-slow" cx="110" cy="110" r="98" stroke-width="1.2" stroke-dasharray="4 4"/>
              <circle class="alpona-stroke" cx="110" cy="110" r="84" stroke-width="1.4"/>
              <circle class="alpona-stroke" cx="110" cy="110" r="56" stroke-width="1.1" stroke-dasharray="2 4"/>
              <g id="alpona-petal-unit">
                <path class="alpona-stroke" d="M110 26 C125 48 125 68 110 86 C95 68 95 48 110 26 Z" stroke-width="1.4"/>
                <path class="alpona-stroke" d="M110 12 C115 18 115 22 110 26 C105 22 105 18 110 12 Z" stroke-width="1"/>
                <circle cx="110" cy="19" r="1.8" fill="currentColor" stroke="none"/>
              </g>
              <use href="#alpona-petal-unit" transform="rotate(45 110 110)"/>
              <use href="#alpona-petal-unit" transform="rotate(90 110 110)"/>
              <use href="#alpona-petal-unit" transform="rotate(135 110 110)"/>
              <use href="#alpona-petal-unit" transform="rotate(180 110 110)"/>
              <use href="#alpona-petal-unit" transform="rotate(225 110 110)"/>
              <use href="#alpona-petal-unit" transform="rotate(270 110 110)"/>
              <use href="#alpona-petal-unit" transform="rotate(315 110 110)"/>
              <circle class="alpona-stroke" cx="110" cy="110" r="20" stroke-width="1.5"/>
              <circle cx="110" cy="110" r="5" fill="currentColor" stroke="none"/>
            </g>
          </symbol>

          <!-- Delicate Antique-Gold Zari Corner Filigree & Botanical Spray -->
          <symbol id="motif-corner-vine" viewBox="0 0 140 140">
            <path class="corner-line-draw" d="M8 132 V36 C8 18 18 8 36 8 H132" fill="none" stroke="url(#artGold)" stroke-width="1.8" stroke-linecap="round"/>
            <path class="corner-line-shimmer" d="M16 116 V42 C16 25 25 16 42 16 H116" fill="none" stroke="#FFF4CA" stroke-width="0.9" stroke-dasharray="4 5" stroke-linecap="round"/>
            <path d="M14 96 C42 92 48 64 46 46 C64 48 92 42 96 14" fill="none" stroke="url(#artGold)" stroke-width="1.1" stroke-linecap="round"/>
            <use href="#motif-leaf-pair" x="48" y="2" width="38" height="28"/>
            <use href="#motif-leaf-pair" x="2" y="50" width="38" height="28" transform="rotate(-70 21 64)"/>
            <use href="#motif-rose" x="8" y="8" width="40" height="40"/>
            <use href="#motif-jasmine" x="46" y="16" width="22" height="22"/>
            <use href="#motif-jasmine" x="16" y="46" width="22" height="22"/>
            <circle class="corner-gem" cx="104" cy="16" r="2.4" fill="#FFF4CA"/>
            <circle class="corner-gem" cx="16" cy="104" r="2.4" fill="#FFF4CA"/>
          </symbol>

          <!-- Hanging Real-Shaded Floral Garland Segment -->
          <symbol id="motif-garland-drop" viewBox="0 0 120 76">
            <g class="anim-garland-swing">
              <path d="M6 10 Q60 44 114 10" fill="none" stroke="#2D6232" stroke-width="3.2" stroke-linecap="round"/>
              <use href="#motif-marigold" x="14" y="6" width="26" height="26"/>
              <use href="#motif-jasmine" x="34" y="16" width="20" height="20"/>
              <use href="#motif-rose" x="46" y="18" width="28" height="28"/>
              <use href="#motif-jasmine" x="68" y="16" width="20" height="20"/>
              <use href="#motif-marigold" x="80" y="6" width="26" height="26"/>
              <line x1="60" y1="36" x2="60" y2="56" stroke="#E6BF65" stroke-width="1.8"/>
              <path d="M54 56 C54 51 66 51 66 56 L69 65 H51 Z" fill="url(#artGold)"/>
              <circle cx="60" cy="68" r="2.6" fill="#FFF4CA"/>
            </g>
          </symbol>
        </defs>
      </svg>
    `;
    document.body.prepend(holder);
  };

  /**
   * Creates a luxury gold-filigree & photorealistic botanical border overlay around a target container.
   */
  const createCornerLayer = (variant = 'gold', includeSideVines = true) => {
    const layer = document.createElement('div');
    layer.className = `animated-border-layer border-${variant}`;
    layer.setAttribute('aria-hidden', 'true');

    if (variant === 'ivory') {
      ['tl', 'tr'].forEach(pos => {
        const img = document.createElement('img');
        img.src = './assets/illustrations/floral-cluster-ivory.webp';
        img.alt = '';
        img.width = 420;
        img.height = 420;
        img.loading = 'lazy';
        img.decoding = 'async';
        img.className = `photo-floral-corner corner-${pos}`;
        layer.appendChild(img);
      });
      ['bl', 'br'].forEach(pos => {
        const svg = el('svg', {
          class: `border-corner corner-${pos}`,
          viewBox: '0 0 140 140'
        }, [el('use', { href: '#motif-corner-vine' })]);
        layer.appendChild(svg);
      });
    } else {
      ['tl', 'tr', 'bl', 'br'].forEach(pos => {
        const svg = el('svg', {
          class: `border-corner corner-${pos}`,
          viewBox: '0 0 140 140'
        }, [el('use', { href: '#motif-corner-vine' })]);
        layer.appendChild(svg);
      });
    }

    if (includeSideVines) {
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
            'stroke-width': '1.2'
          }),
          el('use', { href: '#motif-leaf-pair', x: '7', y: '52', width: '30', height: '22' }),
          el('use', { href: '#motif-marigold', x: '10', y: '98', width: '24', height: '24' }),
          el('use', { href: '#motif-leaf-pair', x: '7', y: '168', width: '30', height: '22' }),
          el('use', { href: '#motif-lotus', x: '6', y: '212', width: '32', height: '24' }),
          el('use', { href: '#motif-leaf-pair', x: '7', y: '286', width: '30', height: '22' }),
          el('use', { href: '#motif-jasmine', x: '12', y: '334', width: '20', height: '20' })
        ]);
        layer.appendChild(rail);
      });
    }

    return layer;
  };

  /**
   * Mounts scene-specific decorative borders and photorealistic floral garlands.
   */
  const mountAnimatedBorders = () => {
    mountSvgSpriteLibrary();

    // 1. Opening screen: photorealistic rose & marigold toran across top + 4 gold filigree corners
    const opening = document.getElementById('openingScreen');
    if (opening && !opening.querySelector('.animated-border-layer')) {
      opening.appendChild(createCornerLayer('royal', false));
      const toran = document.createElement('div');
      toran.className = 'opening-toran photo-toran';
      toran.setAttribute('aria-hidden', 'true');
      toran.innerHTML = `<img src="./assets/illustrations/floral-toran-realistic.webp" alt="" width="840" height="201" loading="eager" decoding="async">`;
      opening.appendChild(toran);
    }

    // 2. Hero section: royal filigree corners & vines (Hero already showcases the full photorealistic mandap arch!)
    const hero = document.getElementById('top');
    if (hero && !hero.querySelector('.animated-border-layer')) {
      hero.appendChild(createCornerLayer('royal'));
    }

    // 3. Ivory sections with real flower corner arrangements
    ['পরিচিতি', 'আমন্ত্রণ', 'অনুষ্ঠান'].forEach(secId => {
      const sec = document.getElementById(secId);
      if (sec && !sec.querySelector('.animated-border-layer')) {
        sec.appendChild(createCornerLayer('ivory'));
      }
    });

    // 4. Finale / Hosts
    const hosts = document.getElementById('hosts');
    if (hosts && !hosts.querySelector('.animated-border-layer')) {
      hosts.appendChild(createCornerLayer('royal'));
    }
  };

  /**
   * Smooth GPU-friendly Canvas Petal & Golden Bokeh System using soft realistic sprites.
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

    const PETAL_TYPES = ['rose', 'marigold', 'lotus', 'spark'];

    // Pre-render realistic soft-shaded flower petals (zero dark cartoon borders)
    const sprites = PETAL_TYPES.map(type => {
      const c = document.createElement('canvas');
      c.width = 36;
      c.height = 36;
      const sctx = c.getContext('2d');
      if (sctx) {
        sctx.translate(18, 18);
        if (type === 'spark') {
          const g = sctx.createRadialGradient(0, 0, 0, 0, 0, 12);
          g.addColorStop(0, 'rgba(255, 246, 204, 0.95)');
          g.addColorStop(0.45, 'rgba(243, 213, 141, 0.45)');
          g.addColorStop(1, 'rgba(243, 213, 141, 0)');
          sctx.fillStyle = g;
          sctx.beginPath();
          sctx.arc(0, 0, 12, 0, Math.PI * 2);
          sctx.fill();
        } else {
          const s = 13;
          const g = sctx.createRadialGradient(-2, -3, 1, 0, 0, s);
          if (type === 'rose') {
            g.addColorStop(0, '#E84A63');
            g.addColorStop(0.55, '#B0122E');
            g.addColorStop(1, '#680819');
          } else if (type === 'marigold') {
            g.addColorStop(0, '#FDE047');
            g.addColorStop(0.55, '#F59E0B');
            g.addColorStop(1, '#B45309');
          } else {
            g.addColorStop(0, '#FFF5F8');
            g.addColorStop(0.6, '#F497B6');
            g.addColorStop(1, '#BE3462');
          }
          sctx.fillStyle = g;
          sctx.beginPath();
          sctx.moveTo(0, -s);
          sctx.bezierCurveTo(s * 0.95, -s * 0.35, s * 0.85, s * 0.85, 0, s);
          sctx.bezierCurveTo(-s * 0.85, s * 0.85, -s * 0.95, -s * 0.35, 0, -s);
          sctx.fill();
        }
      }
      return { canvas: c, isSpark: type === 'spark' };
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
          scale: isSpark ? 0.4 + Math.random() * 0.3 : 0.45 + Math.random() * 0.45,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.07,
          swayPhase: Math.random() * Math.PI * 2,
          swaySpeed: 0.02 + Math.random() * 0.025,
          opacity: 0.9,
          gravity: isSpark ? 0.04 : 0.065,
          burst: true,
          spriteIdx: idx
        };
      }
      return {
        x: Math.random() * width,
        y: Math.random() * -height * 0.35 - 15,
        vx: (Math.random() - 0.5) * 0.3,
        vy: isSpark ? 0.42 + Math.random() * 0.42 : 0.72 + Math.random() * 0.8,
        scale: isSpark ? 0.36 + Math.random() * 0.25 : 0.42 + Math.random() * 0.38,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.024,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.015 + Math.random() * 0.018,
        opacity: isSpark ? 0.68 : 0.75,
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
      const drawSize = 36 * p.scale;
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
