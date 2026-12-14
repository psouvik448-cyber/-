(() => {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /**
   * Injects lightweight inline SVG royal Indian & Bengali motifs.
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
            <stop offset="0%" stop-color="#FFFDF7"/>
            <stop offset="32%" stop-color="#F7E7CE"/>
            <stop offset="68%" stop-color="#D4AF37"/>
            <stop offset="100%" stop-color="#8C6218"/>
          </linearGradient>
          <linearGradient id="artGoldSoft" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#F7E7CE"/>
            <stop offset="55%" stop-color="#D4AF37"/>
            <stop offset="100%" stop-color="#8C6218"/>
          </linearGradient>
          <radialGradient id="artRose" cx="38%" cy="35%" r="68%">
            <stop offset="0%" stop-color="#F43F5E"/>
            <stop offset="45%" stop-color="#9F1239"/>
            <stop offset="100%" stop-color="#4A0404"/>
          </radialGradient>
          <linearGradient id="artLotus" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stop-color="#FFFDF7"/>
            <stop offset="45%" stop-color="#F9A8D4"/>
            <stop offset="100%" stop-color="#9D174D"/>
          </linearGradient>
          <radialGradient id="artMarigold" cx="42%" cy="38%" r="62%">
            <stop offset="0%" stop-color="#FEF08A"/>
            <stop offset="50%" stop-color="#F59E0B"/>
            <stop offset="100%" stop-color="#B45309"/>
          </radialGradient>
          <linearGradient id="artLeaf" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#4ADE80"/>
            <stop offset="55%" stop-color="#166534"/>
            <stop offset="100%" stop-color="#052E16"/>
          </linearGradient>
          <radialGradient id="artFlameOuter" cx="50%" cy="72%" r="55%">
            <stop offset="0%" stop-color="#FFFDF7"/>
            <stop offset="45%" stop-color="#FACC15"/>
            <stop offset="85%" stop-color="#EA580C"/>
            <stop offset="100%" stop-color="#EA580C" stop-opacity="0"/>
          </radialGradient>
          <radialGradient id="artFlameAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FDE047" stop-opacity="0.72"/>
            <stop offset="60%" stop-color="#F97316" stop-opacity="0.2"/>
            <stop offset="100%" stop-color="#F97316" stop-opacity="0"/>
          </radialGradient>
          <radialGradient id="artTerracotta" cx="35%" cy="30%" r="72%">
            <stop offset="0%" stop-color="#EA8C55"/>
            <stop offset="55%" stop-color="#9A3412"/>
            <stop offset="100%" stop-color="#4A0404"/>
          </radialGradient>
          <linearGradient id="artShankha" x1="15%" y1="10%" x2="88%" y2="90%">
            <stop offset="0%" stop-color="#FFFDF7"/>
            <stop offset="58%" stop-color="#F7E7CE"/>
            <stop offset="100%" stop-color="#C9AF82"/>
          </linearGradient>

          <symbol id="motif-rose" viewBox="0 0 64 64">
            <path d="M16 44 C8 40 6 28 16 24 C10 15 20 8 28 14 C32 6 44 8 44 18 C54 18 56 30 48 36 C54 44 44 54 34 48 C28 56 16 52 16 44 Z" fill="url(#artRose)"/>
            <path d="M22 36 C18 28 24 20 32 22 C40 20 44 28 40 36 C36 42 26 42 22 36 Z" fill="#BE123C" opacity="0.88"/>
            <circle cx="32" cy="30" r="2.2" fill="#FFFDF7" opacity="0.9"/>
          </symbol>

          <symbol id="motif-lotus" viewBox="0 0 80 64">
            <path d="M40 52 C24 52 10 42 8 26 C18 28 27 34 32 42 Z" fill="url(#artLotus)" opacity="0.9"/>
            <path d="M40 52 C56 52 70 42 72 26 C62 28 53 34 48 42 Z" fill="url(#artLotus)" opacity="0.9"/>
            <path d="M40 52 C26 48 18 32 22 16 C30 22 35 32 37 44 Z" fill="url(#artLotus)"/>
            <path d="M40 52 C54 48 62 32 58 16 C50 22 45 32 43 44 Z" fill="url(#artLotus)"/>
            <path d="M40 52 C31 40 31 20 40 8 C49 20 49 40 40 52 Z" fill="#FFFDF7"/>
            <ellipse cx="40" cy="53" rx="13" ry="3.5" fill="url(#artGold)"/>
          </symbol>

          <symbol id="motif-marigold" viewBox="0 0 64 64">
            <circle cx="32" cy="32" r="22" fill="url(#artMarigold)"/>
            <circle cx="32" cy="32" r="16" fill="none" stroke="#FFFDF7" stroke-width="2" stroke-dasharray="3 3" opacity="0.5"/>
            <circle cx="32" cy="32" r="10" fill="#D97706"/>
            <circle cx="32" cy="32" r="3.5" fill="#FEF08A"/>
          </symbol>

          <symbol id="motif-jasmine" viewBox="0 0 48 48">
            <path d="M24 7 C26 14 27 17 24 22 C21 17 22 14 24 7 Z" fill="#FFFDF7"/>
            <path d="M38 16 C32 20 29 22 25 22 C28 18 32 15 38 16 Z" fill="#FFFDF7"/>
            <path d="M34 36 C29 31 27 28 25 24 C29 26 33 30 34 36 Z" fill="#FFFDF7"/>
            <path d="M14 36 C15 30 19 26 23 24 C21 28 19 31 14 36 Z" fill="#FFFDF7"/>
            <path d="M10 16 C16 15 20 18 23 22 C19 22 16 20 10 16 Z" fill="#FFFDF7"/>
            <circle cx="24" cy="23" r="3" fill="#D4AF37"/>
          </symbol>

          <symbol id="motif-leaf-pair" viewBox="0 0 64 48">
            <path d="M8 38 C16 14 38 8 56 14 C46 30 28 40 8 38 Z" fill="url(#artLeaf)"/>
            <path d="M12 40 C22 28 38 28 52 38 C38 46 22 46 12 40 Z" fill="url(#artLeaf)" opacity="0.92"/>
          </symbol>

          <symbol id="motif-pradip" viewBox="0 0 90 90">
            <circle cx="45" cy="30" r="30" fill="url(#artFlameAura)"/>
            <path d="M45 10 C55 24 58 36 45 46 C32 36 35 24 45 10 Z" fill="url(#artFlameOuter)"/>
            <path d="M45 21 C49 29 50 36 45 42 C40 36 41 29 45 21 Z" fill="#FFFDF7" opacity="0.95"/>
            <path d="M14 48 C26 48 64 48 76 48 C70 62 58 68 45 68 C32 68 20 62 14 48 Z" fill="url(#artGold)"/>
            <path d="M35 68 L55 68 L60 76 L30 76 Z" fill="url(#artGoldSoft)"/>
          </symbol>

          <symbol id="motif-kalash" viewBox="0 0 100 110">
            <path d="M50 42 C34 28 24 14 28 6 C40 12 48 24 50 42 Z" fill="url(#artLeaf)"/>
            <path d="M50 42 C66 28 76 14 72 6 C60 12 52 24 50 42 Z" fill="url(#artLeaf)"/>
            <path d="M50 42 C30 34 14 28 12 20 C26 20 38 28 50 42 Z" fill="url(#artLeaf)" opacity="0.92"/>
            <path d="M50 42 C70 34 86 28 88 20 C74 20 62 28 50 42 Z" fill="url(#artLeaf)" opacity="0.92"/>
            <ellipse cx="50" cy="30" rx="13" ry="15" fill="#70421F"/>
            <path d="M38 42 H62 L58 50 H42 Z" fill="url(#artGold)"/>
            <path d="M40 50 C20 58 20 88 38 96 H62 C80 88 80 58 60 50 Z" fill="url(#artTerracotta)"/>
            <path d="M34 96 H66 L69 102 H31 Z" fill="url(#artGold)"/>
            <path d="M50 65 V81 M42 73 H58 M50 65 H56 M58 73 V79 M50 81 H44 M42 73 V67" fill="none" stroke="#FFFDF7" stroke-width="2" stroke-linecap="round"/>
          </symbol>

          <symbol id="motif-shankha" viewBox="0 0 90 64">
            <path d="M14 34 C18 16 42 10 62 18 C72 22 80 28 84 34 C76 41 68 46 56 48 C36 52 20 46 14 34 Z" fill="url(#artShankha)"/>
            <path d="M32 16 C38 26 38 38 32 47 M46 15 C52 26 52 38 46 47 M60 19 C65 27 65 37 60 44" fill="none" stroke="rgba(212,175,55,0.65)" stroke-width="1.3" stroke-linecap="round"/>
            <ellipse cx="16" cy="33" rx="3" ry="7.2" fill="url(#artGold)"/>
          </symbol>

          <symbol id="motif-shehnai" viewBox="0 0 110 70">
            <path d="M20 52 L78 16 L84 26 L24 56 Z" fill="#6B0F1A"/>
            <path d="M76 14 L92 10 L86 28 Z" fill="url(#artGold)"/>
            <path d="M90 52 L32 16 L26 26 L86 56 Z" fill="#6B0F1A"/>
            <path d="M34 14 L18 10 L24 28 Z" fill="url(#artGold)"/>
            <circle cx="55" cy="36" r="6" fill="url(#artRose)"/>
            <circle cx="55" cy="36" r="2" fill="#FFFDF7"/>
          </symbol>

          <symbol id="motif-alpona" viewBox="0 0 220 220">
            <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="110" cy="110" r="98" stroke-width="1.2" stroke-dasharray="4 4"/>
              <circle cx="110" cy="110" r="84" stroke-width="1.4"/>
              <circle cx="110" cy="110" r="56" stroke-width="1.1" stroke-dasharray="2 4"/>
              <g id="alpona-petal-unit">
                <path d="M110 26 C125 48 125 68 110 86 C95 68 95 48 110 26 Z" stroke-width="1.4"/>
                <circle cx="110" cy="19" r="1.8" fill="currentColor" stroke="none"/>
              </g>
              <use href="#alpona-petal-unit" transform="rotate(45 110 110)"/>
              <use href="#alpona-petal-unit" transform="rotate(90 110 110)"/>
              <use href="#alpona-petal-unit" transform="rotate(135 110 110)"/>
              <use href="#alpona-petal-unit" transform="rotate(180 110 110)"/>
              <use href="#alpona-petal-unit" transform="rotate(225 110 110)"/>
              <use href="#alpona-petal-unit" transform="rotate(270 110 110)"/>
              <use href="#alpona-petal-unit" transform="rotate(315 110 110)"/>
              <circle cx="110" cy="110" r="20" stroke-width="1.5"/>
              <circle cx="110" cy="110" r="5" fill="currentColor" stroke="none"/>
            </g>
          </symbol>

          <symbol id="motif-corner-vine" viewBox="0 0 140 140">
            <path d="M8 132 V36 C8 18 18 8 36 8 H132" fill="none" stroke="url(#artGold)" stroke-width="1.8" stroke-linecap="round"/>
            <path d="M16 116 V42 C16 25 25 16 42 16 H116" fill="none" stroke="#F7E7CE" stroke-width="0.9" stroke-dasharray="4 5" stroke-linecap="round"/>
            <use href="#motif-leaf-pair" x="48" y="2" width="38" height="28"/>
            <use href="#motif-leaf-pair" x="2" y="50" width="38" height="28" transform="rotate(-70 21 64)"/>
            <use href="#motif-rose" x="8" y="8" width="40" height="40"/>
            <use href="#motif-jasmine" x="46" y="16" width="22" height="22"/>
            <use href="#motif-jasmine" x="16" y="46" width="22" height="22"/>
          </symbol>

          <symbol id="motif-garland-drop" viewBox="0 0 120 76">
            <path d="M6 10 Q60 44 114 10" fill="none" stroke="#166534" stroke-width="3.2" stroke-linecap="round"/>
            <use href="#motif-marigold" x="14" y="6" width="26" height="26"/>
            <use href="#motif-jasmine" x="34" y="16" width="20" height="20"/>
            <use href="#motif-rose" x="46" y="18" width="28" height="28"/>
            <use href="#motif-jasmine" x="68" y="16" width="20" height="20"/>
            <use href="#motif-marigold" x="80" y="6" width="26" height="26"/>
            <line x1="60" y1="36" x2="60" y2="56" stroke="#D4AF37" stroke-width="1.8"/>
            <circle cx="60" cy="64" r="3.2" fill="#F7E7CE"/>
          </symbol>
        </defs>
      </svg>
    `;
    document.body.prepend(holder);
  };

  /**
   * Pure GPU-accelerated CSS petal rain (capped at 15 mobile / 30 desktop).
   */
  const initCssPetalEngine = () => {
    const stage = document.getElementById('petalStage');
    if (!stage) return;

    const isMobile = window.innerWidth < 768;
    const maxPetals = isMobile ? 15 : 30;
    const types = ['petal--rose', 'petal--marigold', 'petal--gold'];

    if (!reducedMotion) {
      const fragment = document.createDocumentFragment();
      for (let i = 0; i < maxPetals; i += 1) {
        const petal = document.createElement('span');
        const type = types[i % types.length];
        petal.className = `petal ${type}`;
        petal.style.setProperty('--x', `${(Math.random() * 96 + 2).toFixed(1)}%`);
        petal.style.setProperty('--size', `${(10 + Math.random() * 8).toFixed(1)}px`);
        petal.style.setProperty('--dur', `${(7.5 + Math.random() * 5.5).toFixed(2)}s`);
        petal.style.setProperty('--delay', `${(-Math.random() * 10).toFixed(2)}s`);
        petal.style.setProperty('--drift', `${((Math.random() - 0.5) * 110).toFixed(0)}px`);
        petal.style.setProperty('--rot', `${(180 + Math.random() * 240).toFixed(0)}deg`);
        fragment.appendChild(petal);
      }
      stage.appendChild(fragment);
    }

    window.triggerFlowerShower = (ox = window.innerWidth / 2, oy = window.innerHeight * 0.45, count = 20) => {
      if (reducedMotion) return;
      const burstCap = Math.min(count, isMobile ? 15 : 30);
      const burstFrag = document.createDocumentFragment();
      for (let i = 0; i < burstCap; i += 1) {
        const p = document.createElement('span');
        const type = i % 2 === 0 ? 'petal--rose' : 'petal--marigold';
        p.className = `petal-burst ${type}`;
        p.style.left = `${ox}px`;
        p.style.top = `${oy}px`;
        const angle = (Math.PI * 2 * i) / burstCap + (Math.random() - 0.5) * 0.4;
        const dist = 70 + Math.random() * 150;
        p.style.setProperty('--bx', `${(Math.cos(angle) * dist).toFixed(0)}px`);
        p.style.setProperty('--by', `${(Math.sin(angle) * dist + 40).toFixed(0)}px`);
        p.style.setProperty('--brot', `${(160 + Math.random() * 220).toFixed(0)}deg`);
        p.style.setProperty('--dur', `${(1.2 + Math.random() * 0.8).toFixed(2)}s`);
        p.addEventListener('animationend', () => p.remove(), { once: true });
        burstFrag.appendChild(p);
      }
      stage.appendChild(burstFrag);
    };
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      mountSvgSpriteLibrary();
      initCssPetalEngine();
    });
  } else {
    mountSvgSpriteLibrary();
    initCssPetalEngine();
  }
})();
