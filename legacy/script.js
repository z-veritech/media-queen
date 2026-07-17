// Navbar scroll effect
const navbar = document.getElementById('navbar');
const onScroll = () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
    document.body.classList.toggle('nav-open', isOpen);
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('nav-open');
    });
  });

  document.addEventListener('click', (e) => {
    if (!navToggle.contains(e.target) && !navLinks.contains(e.target)) {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('nav-open');
    }
  });
}

// Active nav link based on current page
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
const isRolePage = document.body.classList.contains('role-page');

document.querySelectorAll('.nav-links a').forEach(link => {
  const href = link.getAttribute('href') || '';
  const hrefPage = href.split('#')[0];
  const matchesPage = hrefPage === currentPage || (hrefPage === '' && currentPage === 'index.html');
  const matchesRoles = isRolePage && href.includes('#roles');

  if (matchesPage || matchesRoles) {
    link.classList.add('active');
  }
});

// Active role tab on sub-pages
document.querySelectorAll('.role-tab').forEach(tab => {
  const href = tab.getAttribute('href');
  if (href === currentPage) tab.classList.add('active');
});

// Animated counters
function animateCounter(el, target, duration = 1800) {
  const start = performance.now();
  const suffix = el.dataset.suffix || '+';
  const update = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target) + suffix;
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count, 10);
        if (!isNaN(target)) animateCounter(el, target);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => counterObserver.observe(el));
}

initCounters();

// Subtle hero parallax (desktop only)
const hero = document.getElementById('hero') || document.querySelector('.page-hero');
const isMobileViewport = () => window.matchMedia('(max-width: 768px)').matches;
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (hero && !prefersReducedMotion && !isMobileViewport()) {
  const heroContent = hero.querySelector('.hero-content');
  const orbs = hero.querySelectorAll('.hero-orb');

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const limit = hero.offsetHeight;
    if (scrolled > limit) return;
    const factor = scrolled / limit;
    if (heroContent) heroContent.style.transform = `translateY(${scrolled * 0.28}px)`;
    orbs.forEach((orb, i) => {
      orb.style.transform = `translateY(${scrolled * (0.12 + i * 0.06)}px)`;
    });
  }, { passive: true });

  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    if (heroContent) {
      heroContent.style.transform = `translate(${x * 12}px, ${y * 8}px)`;
    }
    const ring = hero.querySelector('.hero-ring');
    if (ring) ring.style.transform = `translate(calc(-50% + ${x * 20}px), calc(-50% + ${y * 14}px))`;
  });

  hero.addEventListener('mouseleave', () => {
    if (heroContent) heroContent.style.transform = '';
    const ring = hero.querySelector('.hero-ring');
    if (ring) ring.style.transform = 'translate(-50%, -50%)';
  });
}

// Enhance images for mobile rendering
document.querySelectorAll('img').forEach(img => {
  if (!img.hasAttribute('decoding')) img.setAttribute('decoding', 'async');
  if (!img.hasAttribute('loading') && !img.closest('.hero')) {
    img.setAttribute('loading', 'lazy');
  }
});

// Carousel
function getCarouselGap(carousel) {
  const val = getComputedStyle(carousel).getPropertyValue('--carousel-gap').trim();
  return parseFloat(val) || 24;
}

function getCarouselPerView(carousel) {
  const max = parseInt(carousel.dataset.perView, 10) || 3;
  const width = window.innerWidth;
  if (width < 768) return 1;
  if (width < 1024) return Math.min(max, 2);
  return max;
}

function initCarousel(carousel) {
  const viewport = carousel.querySelector('.carousel-viewport');
  const track = carousel.querySelector('.carousel-track');
  if (!viewport || !track) return;

  const slides = [...track.querySelectorAll('.carousel-slide')];
  if (!slides.length) return;

  let toolbar = carousel.querySelector('.carousel-toolbar');
  if (!toolbar) {
    toolbar = document.createElement('div');
    toolbar.className = 'carousel-toolbar';
    toolbar.innerHTML = `
      <div class="carousel-dots" role="tablist" aria-label="Slide navigation"></div>
      <div class="carousel-nav">
        <button type="button" class="carousel-btn carousel-prev" aria-label="Previous slide">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M15 6l-6 6 6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
        <button type="button" class="carousel-btn carousel-next" aria-label="Next slide">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
      </div>`;
    carousel.insertBefore(toolbar, viewport);
  }

  const dotsContainer = toolbar.querySelector('.carousel-dots');
  const prevBtn = toolbar.querySelector('.carousel-prev');
  const nextBtn = toolbar.querySelector('.carousel-next');

  let currentIndex = 0;
  let perView = getCarouselPerView(carousel);
  let maxIndex = 0;
  let slideWidth = 0;
  let gap = getCarouselGap(carousel);
  let touchStartX = 0;
  let touchStartY = 0;
  let touchDeltaX = 0;
  let isDragging = false;
  let isHorizontalSwipe = false;

  const label = carousel.getAttribute('aria-label') || 'Content carousel';
  viewport.setAttribute('role', 'region');
  viewport.setAttribute('aria-label', label);
  viewport.setAttribute('tabindex', '0');

  function updateLayout() {
    perView = getCarouselPerView(carousel);
    gap = getCarouselGap(carousel);
    maxIndex = Math.max(0, slides.length - perView);
    currentIndex = Math.min(currentIndex, maxIndex);

    const viewportWidth = viewport.offsetWidth;
    slideWidth = (viewportWidth - gap * (perView - 1)) / perView;

    slides.forEach(slide => {
      slide.style.width = `${slideWidth}px`;
    });

    carousel.classList.toggle('is-static', maxIndex === 0);
    updatePosition(false);
    renderDots();
    updateButtons();
  }

  function updatePosition(animate = true) {
    if (!animate) track.style.transition = 'none';
    track.style.transform = `translateX(-${currentIndex * (slideWidth + gap)}px)`;
    if (!animate) {
      track.offsetHeight;
      track.style.transition = '';
    }
  }

  function renderDots() {
    dotsContainer.innerHTML = '';
    for (let i = 0; i <= maxIndex; i++) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = `carousel-dot${i === currentIndex ? ' active' : ''}`;
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
      dot.setAttribute('aria-selected', i === currentIndex ? 'true' : 'false');
      dot.addEventListener('click', () => goTo(i));
      dotsContainer.appendChild(dot);
    }
  }

  function updateButtons() {
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex >= maxIndex;
    dotsContainer.querySelectorAll('.carousel-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === currentIndex);
      dot.setAttribute('aria-selected', i === currentIndex ? 'true' : 'false');
    });
  }

  function goTo(index) {
    currentIndex = Math.max(0, Math.min(index, maxIndex));
    updatePosition();
    updateButtons();
  }

  prevBtn.addEventListener('click', () => goTo(currentIndex - 1));
  nextBtn.addEventListener('click', () => goTo(currentIndex + 1));

  viewport.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(currentIndex - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); goTo(currentIndex + 1); }
  });

  viewport.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
    touchDeltaX = 0;
    isDragging = true;
    isHorizontalSwipe = false;
    carousel.classList.add('is-dragging');
  }, { passive: true });

  viewport.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    const deltaX = e.touches[0].clientX - touchStartX;
    const deltaY = e.touches[0].clientY - touchStartY;
    if (!isHorizontalSwipe && Math.abs(deltaX) > 10 && Math.abs(deltaX) > Math.abs(deltaY)) {
      isHorizontalSwipe = true;
    }
    if (isHorizontalSwipe) touchDeltaX = deltaX;
  }, { passive: true });

  viewport.addEventListener('touchend', () => {
    if (!isDragging) return;
    isDragging = false;
    carousel.classList.remove('is-dragging');
    if (isHorizontalSwipe && Math.abs(touchDeltaX) > 50) {
      goTo(currentIndex + (touchDeltaX < 0 ? 1 : -1));
    } else {
      updatePosition();
    }
    isHorizontalSwipe = false;
  });

  if (typeof ResizeObserver !== 'undefined') {
    const resizeObserver = new ResizeObserver(() => updateLayout());
    resizeObserver.observe(viewport);
  }

  carousel.querySelectorAll('img').forEach(img => {
    if (img.complete) return;
    img.addEventListener('load', updateLayout, { once: true });
    img.addEventListener('error', updateLayout, { once: true });
  });

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(updateLayout, 150);
  });

  window.addEventListener('orientationchange', () => {
    setTimeout(updateLayout, 200);
  });

  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(updateLayout, 100);
    });
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(updateLayout);
  }

  window.addEventListener('load', updateLayout, { once: true });
  requestAnimationFrame(updateLayout);
}

document.querySelectorAll('[data-carousel]').forEach(initCarousel);

// Scroll animations
const prefersReducedMotionScroll = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotionScroll) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.carousel, .about-grid, .contact-grid, .section-header, .tl-section-header, .page-intro, .roles-crossnav, .page-cta, .reveal-line').forEach((el, i) => {
    el.classList.add('fade-in');
    el.style.transitionDelay = `${(i % 8) * 0.07}s`;
    observer.observe(el);
  });

  document.querySelectorAll('.carousel-slide').forEach((el, i) => {
    el.classList.add('fade-in-scale');
    el.style.transitionDelay = `${(i % 5) * 0.1}s`;
    observer.observe(el);
  });
} else {
  document.querySelectorAll('.fade-in, .fade-in-scale, .reveal-line').forEach(el => el.classList.add('visible'));
}

// Smooth anchor scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Active section highlight in nav (index page)
if (currentPage === 'index.html' || currentPage === '') {
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navAnchors.forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`);
        });
      }
    });
  }, { threshold: 0.4, rootMargin: '-20% 0px -60% 0px' });

  sections.forEach(s => sectionObserver.observe(s));
}
