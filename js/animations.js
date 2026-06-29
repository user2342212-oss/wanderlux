

'use strict';

// ============================================================
// SCROLL REVEAL ANIMATION ENGINE
// ============================================================

const ScrollReveal = {

  // Configuration
  config: {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px',
    duration: 600,
    delay: 0
  },

  // Initialize intersection observer
  init() {
    const elements = document.querySelectorAll('[class*="reveal-"]');
    
    const options = {
      threshold: this.config.threshold,
      rootMargin: this.config.rootMargin
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          // Get delay from inline style if exists
          const delay = parseFloat(
            window.getComputedStyle(entry.target).getPropertyValue('--delay') || 0
          );

          // Trigger animation
          setTimeout(() => {
            entry.target.style.animationPlayState = 'running';
          }, delay * 1000);

          observer.unobserve(entry.target);
        }
      });
    }, options);

    elements.forEach(el => {
      observer.observe(el);
    });
  }
};

// ============================================================
// PARALLAX EFFECT (Optional)
// ============================================================

const Parallax = {

  elements: [],

  init() {
    this.elements = document.querySelectorAll('[data-parallax]');
    if (this.elements.length === 0) return;

    window.addEventListener('scroll', () => this.update());
    this.update();
  },

  update() {
    this.elements.forEach(el => {
      const rect = el.getBoundingClientRect();
      const speed = el.getAttribute('data-parallax') || 0.5;
      const yPos = -(rect.top * speed);

      if (el.querySelector('img')) {
        el.querySelector('img').style.transform = `translateY(${yPos}px)`;
      } else {
        el.style.backgroundPosition = `center ${yPos}px`;
      }
    });
  }
};

// ============================================================
// LINK HOVER ANIMATION
// ============================================================

const LinkAnimation = {

  init() {
    const links = document.querySelectorAll('a:not(.nav-logo):not(.footer-logo):not(.btn-primary):not(.btn-ghost):not(.btn-outline):not(.btn-search):not(.btn-nav-cta):not(.btn-card)');

    links.forEach(link => {
      link.addEventListener('mouseenter', function() {
        this.style.color = 'var(--clr-gold-light)';
      });

      link.addEventListener('mouseleave', function() {
        this.style.color = 'var(--clr-gold)';
      });
    });
  }
};

// ============================================================
// TEXT ANIMATION - WORD BY WORD REVEAL
// ============================================================

const TextReveal = {

  revealWordsInElement(element) {
    if (!element) return;

    const text = element.textContent;
    const words = text.split(' ');

    element.innerHTML = words
      .map((word, index) => {
        return `<span style="display: inline-block; animation: fadeInUp 0.6s ease-out ${index * 0.05}s both;">${word}</span>`;
      })
      .join(' ');
  },

  initHeadings() {
    const headings = document.querySelectorAll('h1, h2');
    headings.forEach(heading => {
      if (heading.textContent.length < 50) {
        this.revealWordsInElement(heading);
      }
    });
  }
};

// ============================================================
// NUMBER COUNTER ANIMATION
// ============================================================

const Counter = {

  counters: [],
  hasStarted: false,

  init() {
    this.counters = document.querySelectorAll('[data-target]');
    if (this.counters.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !this.hasStarted) {
          this.hasStarted = true;
          this.startCounters();
          observer.disconnect();
        }
      });
    }, { threshold: 0.5 });

    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
      observer.observe(statsSection);
    }
  },

  startCounters() {
    this.counters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-target'), 10);
      const duration = 2000;
      const increment = target / (duration / 16);
      let current = 0;

      const updateCounter = () => {
        current += increment;
        if (current >= target) {
          counter.textContent = target.toLocaleString();
        } else {
          counter.textContent = Math.floor(current).toLocaleString();
          requestAnimationFrame(updateCounter);
        }
      };

      requestAnimationFrame(updateCounter);
    });
  }
};

// ============================================================
// STAGGER ANIMATION FOR MULTIPLE ELEMENTS
// ============================================================

const StaggerAnimation = {

  stagger(elements, baseDelay = 0.1) {
    elements.forEach((el, index) => {
      el.style.animationDelay = `${baseDelay * index}s`;
    });
  },

  initServiceCards() {
    const cards = document.querySelectorAll('.service-card');
    this.stagger(cards);
  },

  initDestinationCards() {
    const cards = document.querySelectorAll('.dest-card');
    this.stagger(cards);
  },

  initTestimonialCards() {
    const cards = document.querySelectorAll('.testimonial-card');
    this.stagger(cards);
  }
};

// ============================================================
// CURSOR ANIMATION (Optional)
// ============================================================

const CursorAnimation = {

  enabled: false,
  cursor: null,

  init() {
    // Only enable on desktop
    if (window.innerWidth < 1024) return;

    this.enabled = true;
    this.createCursor();
  },

  createCursor() {
    this.cursor = document.createElement('div');
    this.cursor.className = 'custom-cursor';
    this.cursor.style.cssText = `
      position: fixed;
      width: 20px;
      height: 20px;
      background: radial-gradient(circle, rgba(201,168,76,0.3) 0%, rgba(201,168,76,0) 70%);
      border-radius: 50%;
      pointer-events: none;
      z-index: 10000;
      display: none;
    `;
    document.body.appendChild(this.cursor);

    document.addEventListener('mousemove', (e) => {
      this.cursor.style.display = 'block';
      this.cursor.style.left = (e.clientX - 10) + 'px';
      this.cursor.style.top = (e.clientY - 10) + 'px';
    });

    document.addEventListener('mouseout', () => {
      this.cursor.style.display = 'none';
    });
  }
};

// ============================================================
// FADE IN ON LOAD ANIMATION
// ============================================================

const FadeInLoad = {

  init() {
    // Fade in hero content
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
      heroContent.style.opacity = '0';
      heroContent.style.transform = 'translateY(40px)';
      
      setTimeout(() => {
        heroContent.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
        heroContent.style.opacity = '1';
        heroContent.style.transform = 'translateY(0)';
      }, 200);
    }
  }
};

// ============================================================
// GLOW EFFECT ANIMATION
// ============================================================

const GlowEffect = {

  init() {
    const glowElements = document.querySelectorAll('[class*="glass-card"]');
    glowElements.forEach(el => {
      el.addEventListener('mouseenter', function() {
        this.style.boxShadow = '0 0 40px rgba(201, 168, 76, 0.3), 0 4px 24px rgba(0, 0, 0, 0.15)';
      });

      el.addEventListener('mouseleave', function() {
        this.style.boxShadow = '';
      });
    });
  }
};

// ============================================================
// SMOOTH SCROLL ENHANCEMENT
// ============================================================

const SmoothScroll = {

  init() {
    if (!('scrollBehavior' in document.documentElement.style)) {
      // Polyfill for browsers that don't support smooth scroll
      this.addPolyfill();
    }
  },

  addPolyfill() {
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href !== '#' && href !== '#main-content') {
          e.preventDefault();
          const target = document.querySelector(href);
          if (target) {
            this.smoothScroll(target, 800);
          }
        }
      });
    });
  },

  smoothScroll(target, duration) {
    const start = window.scrollY;
    const end = target.getBoundingClientRect().top + window.scrollY;
    const distance = end - start;
    let startTime = null;

    const animation = (currentTime) => {
      if (startTime === null) startTime = currentTime;
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Easing function
      const easeProgress = 0.5 - Math.cos(progress * Math.PI) / 2;

      window.scrollTo(0, start + distance * easeProgress);

      if (elapsed < duration) {
        requestAnimationFrame(animation);
      }
    };

    requestAnimationFrame(animation);
  }
};

// ============================================================
// INTERSECTION OBSERVER FOR IMAGE LOADING
// ============================================================

const LazyImage = {

  init() {
    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
            img.classList.add('loaded');
          }
          observer.unobserve(img);
        }
      });
    });

    document.querySelectorAll('img[data-src]').forEach(img => observer.observe(img));
  }
};

// ============================================================
// ACCESSIBILITY - REDUCED MOTION SUPPORT
// ============================================================

const AccessibilityCheck = {

  prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  },

  init() {
    if (this.prefersReducedMotion()) {
      document.documentElement.style.scrollBehavior = 'auto';
      
      // Disable animations
      const style = document.createElement('style');
      style.textContent = `
        *, *::before, *::after {
          animation-duration: 0.01ms !important;
          animation-iteration-count: 1 !important;
          transition-duration: 0.01ms !important;
        }
      `;
      document.head.appendChild(style);
    }
  }
};

// ============================================================
// MAIN INITIALIZATION
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  // Check for reduced motion preference first
  AccessibilityCheck.init();

  // Initialize all animation modules
  ScrollReveal.init();
  Parallax.init();
  LinkAnimation.init();
  Counter.init();
  TextReveal.initHeadings();
  StaggerAnimation.initServiceCards();
  StaggerAnimation.initDestinationCards();
  StaggerAnimation.initTestimonialCards();
  FadeInLoad.init();
  GlowEffect.init();
  SmoothScroll.init();
  LazyImage.init();

  console.log('WanderLux Animations Script Loaded ✓');
});

// ============================================================
// WINDOW RESIZE HANDLER
// ============================================================

window.addEventListener('resize', () => {
  if (!CursorAnimation.enabled && window.innerWidth >= 1024) {
    CursorAnimation.init();
  }
});
