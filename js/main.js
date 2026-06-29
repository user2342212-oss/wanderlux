

'use strict';

// ============================================================
// 1. LOADING SCREEN
// ============================================================

window.addEventListener('load', () => {
  const loadingScreen = document.getElementById('loading-screen');
  if (loadingScreen) {
    loadingScreen.style.opacity = '0';
    loadingScreen.style.pointerEvents = 'none';
    loadingScreen.style.transition = 'opacity 0.6s ease-out';
  }
});

// ============================================================
// 2. NAVIGATION — STICKY NAVBAR
// ============================================================

const navbar = document.getElementById('navbar');
let lastScrollTop = 0;
let isNavbarHidden = false;

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset || document.documentElement.scrollTop;

  if (currentScroll > 100) {
    navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
    navbar.style.background = 'rgba(13, 27, 42, 0.95)';
    navbar.style.backdropFilter = 'blur(10px)';
  } else {
    navbar.style.boxShadow = 'none';
    navbar.style.background = 'transparent';
    navbar.style.backdropFilter = 'none';
  }

  lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
});

// ============================================================
// 3. HAMBURGER MENU
// ============================================================

const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    mobileMenu.setAttribute('aria-hidden', !mobileMenu.classList.contains('active'));
    document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
  });

  // Close menu when a link is clicked
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileMenu.classList.remove('active');
      mobileMenu.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    });
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!mobileMenu.contains(e.target) && !hamburger.contains(e.target) && mobileMenu.classList.contains('active')) {
      hamburger.classList.remove('active');
      mobileMenu.classList.remove('active');
      mobileMenu.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
  });
}

// ============================================================
// 4. BACK TO TOP BUTTON
// ============================================================

const backToTopBtn = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
  if (window.pageYOffset > 300) {
    backToTopBtn.classList.add('show');
  } else {
    backToTopBtn.classList.remove('show');
  }
});

if (backToTopBtn) {
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// ============================================================
// 5. IMAGE SLIDER
// ============================================================

const heroSlider = document.getElementById('hero-slider');
const sliderDots = document.getElementById('slider-dots');
const sliderPrev = document.getElementById('slider-prev');
const sliderNext = document.getElementById('slider-next');

let currentSlide = 0;
const slides = document.querySelectorAll('.hero-slide');
const totalSlides = slides.length;
let slideInterval;

// Initialize slider dots
function initSliderDots() {
  sliderDots.innerHTML = '';
  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement('button');
    dot.setAttribute('role', 'tab');
    dot.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
    dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
    dot.className = i === 0 ? 'active' : '';
    dot.addEventListener('click', () => goToSlide(i));
    sliderDots.appendChild(dot);
  }
}

function showSlide(n) {
  slides.forEach(slide => slide.classList.remove('active'));
  const dots = document.querySelectorAll('#slider-dots button');
  dots.forEach(dot => {
    dot.classList.remove('active');
    dot.setAttribute('aria-selected', 'false');
  });

  slides[n].classList.add('active');
  dots[n].classList.add('active');
  dots[n].setAttribute('aria-selected', 'true');
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % totalSlides;
  showSlide(currentSlide);
  resetSlideInterval();
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
  showSlide(currentSlide);
  resetSlideInterval();
}

function goToSlide(n) {
  currentSlide = n;
  showSlide(currentSlide);
  resetSlideInterval();
}

function startSlideInterval() {
  slideInterval = setInterval(nextSlide, 6000);
}

function resetSlideInterval() {
  clearInterval(slideInterval);
  startSlideInterval();
}

if (sliderPrev && sliderNext) {
  sliderPrev.addEventListener('click', prevSlide);
  sliderNext.addEventListener('click', nextSlide);
  
  // Pause on hover
  if (heroSlider) {
    heroSlider.addEventListener('mouseenter', () => clearInterval(slideInterval));
    heroSlider.addEventListener('mouseleave', startSlideInterval);
  }
}

if (sliderDots) {
  initSliderDots();
  startSlideInterval();
}

// ============================================================
// 6. SCROLL REVEAL ANIMATION
// ============================================================

const revealElements = document.querySelectorAll('[class*="reveal-"]');

const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Trigger animation
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translate(0, 0)';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

revealElements.forEach(el => {
  observer.observe(el);
});

// ============================================================
// 7. COUNTER ANIMATION
// ============================================================

function animateCounter(element, target, duration = 2000) {
  const startValue = 0;
  const increment = target / (duration / 16);
  let currentValue = startValue;

  const counter = setInterval(() => {
    currentValue += increment;
    if (currentValue >= target) {
      element.textContent = target.toLocaleString();
      clearInterval(counter);
    } else {
      element.textContent = Math.floor(currentValue).toLocaleString();
    }
  }, 16);
}

const statNumbers = document.querySelectorAll('.stat-number');
let countersStarted = false;

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !countersStarted) {
      countersStarted = true;
      statNumbers.forEach(el => {
        const target = parseInt(el.getAttribute('data-target'), 10);
        animateCounter(el, target);
      });
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.stats-section');
if (statsSection) {
  counterObserver.observe(statsSection);
}

// ============================================================
// 8. SMOOTH SCROLL (Fallback for older browsers)
// ============================================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#' && href !== '#main-content') {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    }
  });
});

// ============================================================
// 9. NEWSLETTER FORM
// ============================================================

const newsletterForm = document.getElementById('newsletter-form');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const emailInput = document.getElementById('newsletter-email');
    const errorMsg = document.getElementById('newsletter-error');
    const email = emailInput.value.trim();

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      errorMsg.textContent = 'Please enter a valid email address.';
      errorMsg.style.display = 'block';
      return;
    }

    // Success message
    errorMsg.textContent = '✓ Check your email! You\'re in.';
    errorMsg.style.color = 'var(--clr-success)';
    errorMsg.style.display = 'block';
    emailInput.value = '';

    // Reset after 3 seconds
    setTimeout(() => {
      errorMsg.style.display = 'none';
      errorMsg.style.color = 'var(--clr-error)';
    }, 3000);
  });
}

// ============================================================
// 10. ACTIVE NAV LINK ON PAGE LOAD
// ============================================================

function setActiveNavLink() {
  const navLinks = document.querySelectorAll('.nav-link');
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    } else {
      link.classList.remove('active');
      link.removeAttribute('aria-current');
    }
  });
}

setActiveNavLink();

// ============================================================
// 11. SEARCH FUNCTIONALITY (Hero Search)
// ============================================================

const searchForm = document.querySelector('[role="search"]');
if (searchForm) {
  const searchBtn = searchForm.querySelector('.btn-search');
  if (searchBtn) {
    searchBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const destination = document.getElementById('search-destination').value;
      const date = document.getElementById('search-date').value;
      const guests = document.getElementById('search-guests').value;

      if (destination) {
        // Navigate to services page
        window.location.href = 'services.html';
      } else {
        alert('Please select a destination to continue.');
      }
    });
  }
}

// ============================================================
// 12. KEYBOARD ACCESSIBILITY
// ============================================================

// Escape key closes mobile menu
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && mobileMenu && mobileMenu.classList.contains('active')) {
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('active');
    mobileMenu.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
});

// ============================================================
// 13. PERFORMANCE OPTIMIZATION
// ============================================================

// Lazy load images
if ('IntersectionObserver' in window) {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) {
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
        }
        observer.unobserve(img);
      }
    });
  });

  document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

// ============================================================
// 14. INITIALIZATION
// ============================================================

console.log('WanderLux Main Script Loaded ✓');
