// ===========================
// PRELOADER
// ===========================
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  if (preloader) {
    setTimeout(() => {
      preloader.classList.add('hide');
    }, 1800);
  }
});

// ===========================
// CUSTOM CURSOR
// ===========================
const cursor = document.querySelector('.custom-cursor');
const follower = document.querySelector('.cursor-follower');

if (cursor && follower && window.matchMedia('(pointer: fine)').matches) {
  document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    setTimeout(() => {
      follower.style.left = e.clientX + 'px';
      follower.style.top = e.clientY + 'px';
    }, 80);
  });

  document.querySelectorAll('a, button, .portfolio-item, .service-card, .team-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform = 'scale(2)';
      follower.style.transform = 'scale(1.4)';
      follower.style.borderColor = 'var(--accent)';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform = 'scale(1)';
      follower.style.transform = 'scale(1)';
      follower.style.borderColor = 'var(--primary)';
    });
  });
}

// ===========================
// NAVBAR SCROLL
// ===========================
const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
  if (!navbar) return;
  if (window.scrollY > 80) {
    navbar.classList.add('scrolled');
    if (backToTop) backToTop.classList.add('show');
  } else {
    navbar.classList.remove('scrolled');
    if (backToTop) backToTop.classList.remove('show');
  }

  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) current = section.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) link.classList.add('active');
  });
});

if (backToTop) {
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// ===========================
// MOBILE NAV
// ===========================
const hamburger = document.querySelector('.hamburger');
const mobileNav = document.querySelector('.mobile-nav');
const overlay = document.querySelector('.overlay');

function closeMenu() {
  if (hamburger) hamburger.classList.remove('active');
  if (mobileNav) mobileNav.classList.remove('open');
  if (overlay) overlay.classList.remove('show');
  document.body.style.overflow = '';
}

if (hamburger) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    if (mobileNav) mobileNav.classList.toggle('open');
    if (overlay) overlay.classList.toggle('show');
    document.body.style.overflow = mobileNav && mobileNav.classList.contains('open') ? 'hidden' : '';
  });
}

if (overlay) overlay.addEventListener('click', closeMenu);
document.querySelectorAll('.mobile-nav a').forEach(link => link.addEventListener('click', closeMenu));

// ===========================
// SCROLL REVEAL
// ===========================
const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = entry.target.dataset.delay || 0;
      setTimeout(() => entry.target.classList.add('visible'), parseInt(delay));
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => revealObserver.observe(el));

// ===========================
// COUNTER ANIMATION
// ===========================
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current).toLocaleString();
  }, 16);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('[data-target]').forEach(el => counterObserver.observe(el));

// ===========================
// PROGRESS BARS
// ===========================
const progressSection = document.querySelector('.progress-list');
if (progressSection) {
  const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.progress-fill').forEach(bar => {
          bar.style.width = bar.dataset.width;
        });
        progressObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  progressObserver.observe(progressSection);
}

// ===========================
// PORTFOLIO FILTER
// ===========================
const filterBtns = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    portfolioItems.forEach(item => {
      if (filter === 'all' || item.dataset.category === filter) {
        item.style.display = 'block';
        item.style.animation = 'fadeInUp 0.5s ease both';
      } else {
        item.style.display = 'none';
      }
    });
  });
});

// ===========================
// TESTIMONIALS SLIDER
// ===========================
const track = document.querySelector('.testimonials-track');
const cards = document.querySelectorAll('.testimonial-card');
let currentSlide = 0;
const totalSlides = cards.length;

function getSlidesToShow() {
  if (window.innerWidth <= 768) return 1;
  if (window.innerWidth <= 1024) return 2;
  return 3;
}

function updateSlider() {
  if (!track || cards.length === 0) return;
  const slidesToShow = getSlidesToShow();
  const gap = 24;
  const containerWidth = track.parentElement.offsetWidth;
  const cardWidth = (containerWidth - (gap * (slidesToShow - 1))) / slidesToShow;

  cards.forEach(card => {
    card.style.width = cardWidth + 'px';
    card.style.minWidth = cardWidth + 'px';
    card.style.maxWidth = cardWidth + 'px';
  });

  const maxSlide = totalSlides - slidesToShow;
  if (currentSlide > maxSlide) currentSlide = maxSlide;
  if (currentSlide < 0) currentSlide = 0;

  const offset = currentSlide * (cardWidth + gap);
  track.style.transform = 'translateX(-' + offset + 'px)';
}

const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');

if (prevBtn) {
  prevBtn.addEventListener('click', () => {
    const slidesToShow = getSlidesToShow();
    const maxSlide = totalSlides - slidesToShow;
    currentSlide = currentSlide > 0 ? currentSlide - 1 : maxSlide;
    updateSlider();
  });
}

if (nextBtn) {
  nextBtn.addEventListener('click', () => {
    const slidesToShow = getSlidesToShow();
    const maxSlide = totalSlides - slidesToShow;
    currentSlide = currentSlide < maxSlide ? currentSlide + 1 : 0;
    updateSlider();
  });
}

let autoSlide = setInterval(() => {
  const slidesToShow = getSlidesToShow();
  const maxSlide = totalSlides - slidesToShow;
  currentSlide = currentSlide < maxSlide ? currentSlide + 1 : 0;
  updateSlider();
}, 5000);

if (track) {
  track.addEventListener('mouseenter', () => clearInterval(autoSlide));
  track.addEventListener('mouseleave', () => {
    autoSlide = setInterval(() => {
      const slidesToShow = getSlidesToShow();
      const maxSlide = totalSlides - slidesToShow;
      currentSlide = currentSlide < maxSlide ? currentSlide + 1 : 0;
      updateSlider();
    }, 5000);
  });
}

window.addEventListener('resize', () => {
  currentSlide = 0;
  updateSlider();
});

// ===========================
// FAQ ACCORDION
// ===========================
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const isActive = item.classList.contains('active');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
    if (!isActive) item.classList.add('active');
  });
});

// ===========================
// PARTICLES
// ===========================
function createParticles() {
  const hero = document.getElementById('hero');
  if (!hero) return;
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:absolute;inset:0;pointer-events:none;z-index:0;';
  hero.insertBefore(canvas, hero.firstChild);
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = hero.clientWidth;
    canvas.height = hero.clientHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const particles = Array.from({ length: 55 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2.5 + 0.5,
    dx: (Math.random() - 0.5) * 0.6,
    dy: (Math.random() - 0.5) * 0.6,
    alpha: Math.random() * 0.5 + 0.1,
  }));

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.x += p.dx;
      p.y += p.dy;
      if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(196, 77, 255, ' + p.alpha + ')';
      ctx.fill();
    });
    requestAnimationFrame(animate);
  }
  animate();
}
createParticles();

// ===========================
// SMOOTH SCROLL
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// ===========================
// TYPED TEXT
// ===========================
function typeEffect(el, words, speed, pause) {
  if (!el) return;
  speed = speed || 100;
  pause = pause || 2000;
  let wi = 0, ci = 0, deleting = false;
  function type() {
    const word = words[wi];
    el.textContent = deleting ? word.slice(0, ci--) : word.slice(0, ci++);
    if (!deleting && ci > word.length) {
      setTimeout(function() { deleting = true; type(); }, pause);
      return;
    }
    if (deleting && ci < 0) {
      deleting = false;
      wi = (wi + 1) % words.length;
      setTimeout(type, 400);
      return;
    }
    setTimeout(type, deleting ? speed / 2 : speed);
  }
  type();
}

typeEffect(
  document.querySelector('.typed-text'),
  ['Digital Agency', 'Creative Studio', 'Design Partner', 'Growth Partner'],
  90,
  2200
);

// ===========================
// SLIDER INIT ON LOAD
// ===========================
window.addEventListener('load', function() {
  setTimeout(updateSlider, 300);
});