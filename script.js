(() => {
  const MEDIA_W = 1280;
  const MEDIA_H = 720;
  const AUTO_MS = 7000;

  // =========================================================================
  // Slide Data: Copy, Themes, Thumbnails & 1280x720 Depth Silhouettes
  // =========================================================================
  const SLIDES = [
    {
      theme: 'mascara',
      titleHtml: 'A Refined Formula<br />for Effortless Volume',
      desc: 'Infused with Vitamin E and Argan Oil for weightless length, dramatic curl, and all-day smudge-free elegance.',
      pillHref: '#product-mascara',
      pillTitle: 'Key Ingredients',
      pillSubtitle: 'Vitamin E, Argan Oil, Natural Fiber',
      thumbSrc: 'zabella-mascara-hero-1280x720.jpg',
      thumbClass: 'notes-card__media--mascara',
      lockClipId: 'mascara-lock-clip',
      // Three-part mascara cutout: right volume wand, center tube, left slim wand
      bottle: [
        [
          [760, 620], [728, 620], [742, 418], [771, 420], [783, 350], [796, 255],
          [801, 224], [796, 210], [794, 190], [798, 172], [800, 150], [803, 134],
          [812, 118], [816, 106], [822, 101], [833, 103], [839, 110], [841, 124],
          [842, 142], [839, 158], [835, 178], [833, 194], [825, 208], [818, 216],
          [816, 226], [812, 260], [796, 355], [785, 422], [818, 426], [792, 620]
        ],
        [
          [636, 620], [602, 620], [603, 480], [604, 340], [605, 280], [606, 224],
          [608, 218], [613, 182], [619, 140], [625, 104], [630, 77], [631, 72],
          [641, 69], [654, 69], [670, 71], [680, 74], [682, 78], [683, 140],
          [683, 218], [682, 224], [681, 248], [680, 280], [678, 360], [675, 480],
          [670, 620]
        ],
        [
          [523, 620], [492, 620], [470, 480], [497, 476], [481, 365], [471, 290],
          [463, 230], [461, 218], [455, 200], [449, 182], [445, 164], [444, 140],
          [444, 122], [448, 110], [452, 108], [460, 110], [465, 124], [471, 140],
          [475, 165], [478, 184], [477, 200], [474, 218], [476, 232], [485, 290],
          [495, 365], [509, 474], [544, 471], [554, 620]
        ]
      ],
      lockShapes: [
        [
          [734, 585], [742, 418], [771, 420], [783, 350], [796, 255], [801, 224],
          [796, 210], [794, 190], [798, 172], [800, 150], [803, 134], [812, 118],
          [816, 106], [822, 101], [833, 103], [839, 110], [841, 124], [842, 142],
          [839, 158], [835, 178], [833, 194], [825, 208], [818, 216], [816, 226],
          [812, 260], [796, 355], [785, 422], [818, 426], [798, 585]
        ],
        [
          [602, 595], [603, 480], [604, 340], [605, 280], [606, 224], [608, 218],
          [613, 182], [619, 140], [625, 104], [630, 77], [631, 72], [641, 69],
          [654, 69], [670, 71], [680, 74], [682, 78], [683, 140], [683, 218],
          [682, 224], [681, 248], [680, 280], [678, 360], [675, 480], [674, 574],
          [656, 575], [642, 595]
        ],
        [
          [490, 602], [470, 480], [497, 476], [481, 365], [471, 290], [463, 230],
          [461, 218], [455, 200], [449, 182], [445, 164], [444, 140], [444, 122],
          [448, 110], [452, 108], [460, 110], [465, 124], [471, 140], [475, 165],
          [478, 184], [477, 200], [474, 218], [476, 232], [485, 290], [495, 365],
          [509, 474], [544, 471], [552, 602]
        ]
      ],
      glass: [[607, 224], [682, 224], [680, 280], [605, 280]]
    },
    {
      theme: 'lens',
      titleHtml: 'Bridging Eyes &amp; You<br />in Soft Focus',
      desc: 'Breathable hydrogel comfort engineered for luminous depth, gentle UV defense, and effortless all-day radiance.',
      pillHref: '#product-lens',
      pillTitle: 'Comfort Tech',
      pillSubtitle: 'Hydro-Lock, UV Shield, Ultra-Soft',
      thumbSrc: 'zabella-lens-hero-1280x720.jpg',
      thumbClass: 'notes-card__media--lens',
      lockClipId: 'lens-lock-clip',
      // Zabella Lens box + left glass vials + right pastel chibi case
      bottle: [
        [
          [648, 508], [442, 501], [442, 232], [648, 230], [856, 228],
          [857, 404], [992, 405], [1018, 420], [1024, 480], [1016, 542],
          [985, 560], [808, 554], [790, 526], [790, 508]
        ],
        [
          [398, 562], [332, 564], [322, 540], [322, 420], [326, 392],
          [364, 388], [399, 392], [404, 386], [442, 385], [474, 392],
          [476, 422], [476, 542], [462, 554], [406, 552]
        ]
      ],
      lockShapes: [
        [
          [442, 501], [442, 232], [856, 228], [857, 404], [992, 405],
          [1018, 420], [1024, 480], [1016, 542], [985, 560], [808, 554],
          [790, 526], [790, 508]
        ],
        [
          [332, 564], [322, 540], [322, 420], [326, 392], [364, 388],
          [399, 392], [404, 386], [442, 385], [474, 392], [476, 422],
          [476, 542], [462, 554], [406, 552]
        ]
      ],
      glass: [[326, 434], [472, 434], [470, 548], [328, 554]]
    },
    {
      theme: 'sambal',
      titleHtml: 'Crispy, Fiery &amp;<br />Artisan Crafted',
      desc: 'Small-batch caramelized anchovies tossed with crisp golden garlic and aromatic dried chilies for irresistible crunch.',
      pillHref: '#product-sambal',
      pillTitle: 'Signature Recipe',
      pillSubtitle: 'Crispy Anchovies, Garlic, Dried Chili',
      thumbSrc: 'sambal-kering-bilis-hero-1280x720.jpg',
      thumbClass: 'notes-card__media--sambal',
      lockClipId: 'sambal-lock-clip',
      // Unified silhouette: brimming crispy sambal dome + clear jar + tilted brushed-gold lid
      bottle: [
        [
          [660, 635], [420, 635], [426, 445], [434, 360], [426, 299], [452, 267],
          [460, 235], [448, 203], [452, 187], [468, 171], [514, 155], [529, 139],
          [547, 123], [546, 105], [595, 98], [608, 86], [627, 90], [695, 96],
          [700, 108], [737, 123], [754, 139], [761, 155], [806, 171], [821, 187],
          [824, 203], [821, 224], [860, 228], [898, 235], [939, 250], [966, 267],
          [986, 283], [1003, 299], [1030, 331], [1051, 363], [1069, 395],
          [1082, 427], [1092, 459], [1099, 491], [1101, 523], [1090, 575],
          [1055, 620], [990, 635]
        ]
      ],
      lockShapes: [
        [
          [428, 520], [426, 445], [434, 360], [426, 299], [452, 267], [460, 235],
          [448, 203], [452, 187], [468, 171], [514, 155], [529, 139], [547, 123],
          [546, 105], [595, 98], [608, 86], [627, 90], [695, 96], [700, 108],
          [737, 123], [754, 139], [761, 155], [806, 171], [821, 187], [824, 203],
          [821, 224], [860, 228], [898, 235], [939, 250], [966, 267], [986, 283],
          [1003, 299], [1030, 331], [1051, 363], [1069, 395], [1082, 427],
          [1092, 459], [1099, 491], [1101, 523], [1090, 575], [1055, 620],
          [990, 635], [755, 620], [728, 540]
        ]
      ],
      glass: [[454, 184], [820, 184], [818, 238], [454, 238]]
    }
  ];

  // =========================================================================
  // DOM References
  // =========================================================================
  const hero = document.getElementById('hero');
  const stage = document.getElementById('stage');
  const mainLayer = document.getElementById('word-main');
  const glassLayer = document.getElementById('word-glass');

  const slideEls = Array.from(document.querySelectorAll('.slide'));
  const mediaWraps = Array.from(document.querySelectorAll('[data-media-wrap]'));
  const dotBtns = Array.from(document.querySelectorAll('[data-go-slide]'));
  const prevBtn = document.getElementById('slide-prev');
  const nextBtn = document.getElementById('slide-next');

  const copyBlock = document.getElementById('copy-block');
  const copyTitle = document.getElementById('copy-title');
  const copyDesc = document.getElementById('copy-desc');

  const notesCard = document.getElementById('notes-card');
  const notesThumbs = Array.from(document.querySelectorAll('[data-thumb]'));
  const notesTitle = document.getElementById('notes-title');
  const notesSubtitle = document.getElementById('notes-subtitle');

  let activeIndex = 0;
  let copyTimer = 0;
  let autoTimer = 0;
  let remainingMs = AUTO_MS;
  let cycleStartedAt = 0;
  let isPaused = false;

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  // =========================================================================
  // Populate normalized SVG clipPaths for stationary foreground locks
  // =========================================================================
  function initLockClips() {
    const svgNS = 'http://www.w3.org/2000/svg';
    SLIDES.forEach((slide) => {
      const clipEl = document.getElementById(slide.lockClipId);
      if (!clipEl) return;
      clipEl.textContent = '';
      slide.lockShapes.forEach((shape) => {
        const poly = document.createElementNS(svgNS, 'polygon');
        const pts = shape
          .map(([px, py]) => `${(px / MEDIA_W).toFixed(5)},${(py / MEDIA_H).toFixed(5)}`)
          .join(' ');
        poly.setAttribute('points', pts);
        clipEl.appendChild(poly);
      });
    });
  }

  // =========================================================================
  // Dynamic Wordmark Clip-Path (updates per active slide & viewport resize)
  // =========================================================================
  function updateMasks(index = activeIndex) {
    const slide = SLIDES[index];
    const wrap = mediaWraps[index];
    if (!slide || !wrap || !mainLayer || !glassLayer) return;

    const ox = wrap.offsetLeft;
    const oy = wrap.offsetTop;
    const ow = wrap.offsetWidth;
    const oh = wrap.offsetHeight;

    if (!ow || !oh) return;

    const toStageX = (px) => ox + (px / MEDIA_W) * ow;
    const toStageY = (py) => oy + (py / MEDIA_H) * oh;
    const toStage = ([px, py]) => `${toStageX(px).toFixed(2)}px ${toStageY(py).toFixed(2)}px`;

    const mainVertices = ['0 0', '100% 0', '100% 100%'];

    slide.bottle.forEach((shape) => {
      const anchorX = `${toStageX(shape[0][0]).toFixed(2)}px`;
      const pts = shape.map(toStage);
      mainVertices.push(`${anchorX} 100%`, ...pts, pts[0], `${anchorX} 100%`);
    });

    mainVertices.push('0 100%', '0 0');

    const mainClip = `polygon(evenodd, ${mainVertices.join(', ')})`;
    const glassClip = `polygon(${slide.glass.map(toStage).join(', ')})`;

    mainLayer.style.clipPath = mainClip;
    mainLayer.style.webkitClipPath = mainClip;

    glassLayer.style.clipPath = glassClip;
    glassLayer.style.webkitClipPath = glassClip;
  }

  let rafId = 0;
  function scheduleMaskUpdate() {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(() => {
      rafId = 0;
      updateMasks(activeIndex);
    });
  }

  // =========================================================================
  // Slide Switching: Theme, Copy, Pill Card, Indicators & Clip-Paths
  // =========================================================================
  function restartProgressBar(index) {
    dotBtns.forEach((btn, i) => {
      const isCurrent = i === index;
      btn.classList.toggle('is-active', isCurrent);
      btn.setAttribute('aria-selected', String(isCurrent));
      const fill = btn.querySelector('.slider-dot__fill');
      if (fill) {
        fill.style.animation = 'none';
        if (isCurrent) {
          // Force reflow so the linear progress bar restarts cleanly
          void fill.offsetWidth;
          fill.style.animation = '';
        }
      }
    });
  }

  function applySlideCopy(slide, index) {
    if (copyTitle) copyTitle.innerHTML = slide.titleHtml;
    if (copyDesc) copyDesc.textContent = slide.desc;

    if (notesCard) {
      notesCard.setAttribute('href', slide.pillHref);
      notesCard.setAttribute('aria-label', `${slide.pillTitle}: ${slide.pillSubtitle}`);
    }
    notesThumbs.forEach((img, i) => {
      img.classList.toggle('is-active', i === index);
    });
    if (notesTitle) notesTitle.textContent = slide.pillTitle;
    if (notesSubtitle) notesSubtitle.textContent = slide.pillSubtitle;
  }

  function goToSlide(nextIdx, { instant = false } = {}) {
    const normalized = ((nextIdx % SLIDES.length) + SLIDES.length) % SLIDES.length;
    if (normalized === activeIndex && !instant) return;

    activeIndex = normalized;
    const slide = SLIDES[activeIndex];

    // 1. Update theme attribute on hero & body
    if (hero) hero.dataset.theme = slide.theme;
    document.body.dataset.theme = slide.theme;

    // 2. Toggle active slide panel
    slideEls.forEach((el, i) => {
      const active = i === activeIndex;
      el.classList.toggle('is-active', active);
      el.setAttribute('aria-hidden', String(!active));
    });

    // 3. Immediately lock wordmark clip-path to the newly active slide's geometry
    updateMasks(activeIndex);

    // 4. Smoothly transition copy block and frosted pill card
    if (copyTimer) {
      clearTimeout(copyTimer);
      copyTimer = 0;
    }

    if (instant || reducedMotionQuery.matches) {
      applySlideCopy(slide, activeIndex);
      if (copyBlock) copyBlock.classList.remove('is-switching');
      if (notesCard) notesCard.classList.remove('is-switching');
    } else {
      if (copyBlock) copyBlock.classList.add('is-switching');
      if (notesCard) notesCard.classList.add('is-switching');
      copyTimer = window.setTimeout(() => {
        copyTimer = 0;
        applySlideCopy(slide, activeIndex);
        requestAnimationFrame(() => {
          if (copyBlock) copyBlock.classList.remove('is-switching');
          if (notesCard) notesCard.classList.remove('is-switching');
        });
      }, 220);
    }

    // 5. Reset boutique indicator progress & autoplay cycle
    restartProgressBar(activeIndex);
    remainingMs = AUTO_MS;
    if (!isPaused) {
      startAutoPlay();
    }
  }

  // =========================================================================
  // Auto-Play with Pause-on-Hover / Focus-Within
  // =========================================================================
  function clearAutoPlay() {
    if (autoTimer) {
      clearTimeout(autoTimer);
      autoTimer = 0;
    }
  }

  function startAutoPlay() {
    clearAutoPlay();
    if (reducedMotionQuery.matches || isPaused) return;
    cycleStartedAt = performance.now();
    autoTimer = window.setTimeout(() => {
      autoTimer = 0;
      remainingMs = AUTO_MS;
      goToSlide(activeIndex + 1);
    }, remainingMs);
  }

  function pauseAutoPlay() {
    if (isPaused) return;
    isPaused = true;
    if (hero) hero.classList.add('is-paused');
    if (autoTimer) {
      const elapsed = performance.now() - cycleStartedAt;
      remainingMs = Math.max(400, remainingMs - elapsed);
      clearAutoPlay();
    }
  }

  function resumeAutoPlay() {
    if (!isPaused) return;
    isPaused = false;
    if (hero) hero.classList.remove('is-paused');
    startAutoPlay();
  }

  if (hero) {
    hero.addEventListener('mouseenter', pauseAutoPlay);
    hero.addEventListener('mouseleave', resumeAutoPlay);
    hero.addEventListener('focusin', pauseAutoPlay);
    hero.addEventListener('focusout', (e) => {
      if (!hero.contains(e.relatedTarget)) {
        resumeAutoPlay();
      }
    });
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      pauseAutoPlay();
    } else {
      resumeAutoPlay();
    }
  });

  // =========================================================================
  // Controls: Arrows, Numbered Indicators, Keyboard & Touch Swipe
  // =========================================================================
  if (prevBtn) {
    prevBtn.addEventListener('click', () => goToSlide(activeIndex - 1));
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', () => goToSlide(activeIndex + 1));
  }

  dotBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = Number(btn.dataset.goSlide);
      if (!Number.isNaN(target)) goToSlide(target);
    });
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      goToSlide(activeIndex - 1);
    } else if (event.key === 'ArrowRight') {
      goToSlide(activeIndex + 1);
    }
  });

  // Touch swipe on mobile stage
  let touchStartX = 0;
  let touchStartY = 0;
  if (hero) {
    hero.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    }, { passive: true });

    hero.addEventListener('touchend', (e) => {
      if (!e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        goToSlide(dx < 0 ? activeIndex + 1 : activeIndex - 1);
      }
    }, { passive: true });
  }

  // =========================================================================
  // Init & Resize Observers
  // =========================================================================
  initLockClips();
  updateMasks(0);
  startAutoPlay();

  window.addEventListener('load', () => updateMasks(activeIndex));
  window.addEventListener('resize', scheduleMaskUpdate, { passive: true });

  if (typeof ResizeObserver !== 'undefined' && stage) {
    const ro = new ResizeObserver(scheduleMaskUpdate);
    ro.observe(stage);
    mediaWraps.forEach((w) => ro.observe(w));
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => updateMasks(activeIndex));
  }

  // =========================================================================
  // Scroll-Reveal Animations (IntersectionObserver)
  // =========================================================================
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  if (revealEls.length) {
    if (!reducedMotionQuery.matches && typeof IntersectionObserver !== 'undefined') {
      document.documentElement.classList.add('has-reveal');
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );
      revealEls.forEach((el) => revealObserver.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    }
  }

  // =========================================================================
  // Mobile Menu Toggle
  // =========================================================================
  const menuBtn = document.querySelector('.nav__btn--menu');
  const mobileMenu = document.getElementById('mobile-menu');

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      const isOpen = !mobileMenu.hidden;
      mobileMenu.hidden = isOpen;
      menuBtn.setAttribute('aria-expanded', String(!isOpen));
      menuBtn.setAttribute('aria-label', isOpen ? 'Open menu' : 'Close menu');
    });

    mobileMenu.addEventListener('click', (event) => {
      if (event.target.closest('a')) {
        mobileMenu.hidden = true;
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.setAttribute('aria-label', 'Open menu');
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 760 && !mobileMenu.hidden) {
        mobileMenu.hidden = true;
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.setAttribute('aria-label', 'Open menu');
      }
    }, { passive: true });
  }
})();
