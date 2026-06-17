/* ============================================
   NEROSOFT SOLUTIONS — Interactive Scripts
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initAOS();
  initNavbar();
  initScrollProgress();
  initCursorGlow();
  initRippleButtons();
  initCounters();
  initHeroParticles();
  initGSAP();
  initSwipers();
  initTimeline();
  initVideos();
  initLightbox();
  initMasonryTilt();
  initPartnerTilt();
  initSmoothScroll();
  initNewsletter();
  initActiveNavLinks();
});

/* AOS */
function initAOS() {
  AOS.init({
    duration: 800,
    easing: 'ease-out-cubic',
    once: true,
    offset: 80,
    disable: window.innerWidth < 480 ? 'phone' : false
  });
}

/* Navbar */
function initNavbar() {
  const nav = document.getElementById('mainNav');
  if (!nav) return;

  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const collapse = document.getElementById('navMenu');
  if (collapse) {
    collapse.querySelectorAll('.nav-link, .btn-nav').forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth < 992 && collapse.classList.contains('show')) {
          const instance = bootstrap.Collapse.getInstance(collapse)
            || new bootstrap.Collapse(collapse, { toggle: false });
          instance.hide();
        }
      });
    });
  }
}

/* Scroll Progress */
function initScrollProgress() {
  const bar = document.getElementById('scrollProgress');
  if (!bar) return;

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = progress + '%';
  }, { passive: true });
}

/* Cursor Glow */
function initCursorGlow() {
  const glow = document.getElementById('cursorGlow');
  if (!glow || window.innerWidth < 768) return;

  let raf;
  document.addEventListener('mousemove', (e) => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      glow.style.left = e.clientX + 'px';
      glow.style.top = e.clientY + 'px';
    });
  }, { passive: true });
}

/* Ripple Effect */
function initRippleButtons() {
  document.querySelectorAll('.ripple-btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement('span');
      const size = Math.max(rect.width, rect.height);

      ripple.classList.add('ripple');
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';

      this.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove());
    });
  });
}

/* Animated Counters */
function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const animateCounter = (el) => {
    const target = parseInt(el.getAttribute('data-count'), 10);
    const duration = 2000;
    const start = performance.now();

    const update = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);

      if (progress < 1) requestAnimationFrame(update);
      else el.textContent = target;
    };

    requestAnimationFrame(update);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => observer.observe(counter));
}

/* Hero Particles */
function initHeroParticles() {
  const canvas = document.getElementById('heroParticles');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let particles = [];
  let animId;

  const resize = () => {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  };

  const createParticles = () => {
    particles = [];
    const count = Math.min(80, Math.floor(canvas.width / 15));
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.5 + 0.5,
        dx: (Math.random() - 0.5) * 0.3,
        dy: (Math.random() - 0.5) * 0.3,
        opacity: Math.random() * 0.5 + 0.1
      });
    }
  };

  const draw = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p, i) => {
      p.x += p.dx;
      p.y += p.dy;
      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(59, 158, 255, ${p.opacity})`;
      ctx.fill();

      particles.slice(i + 1).forEach(p2 => {
        const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
        if (dist < 100) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(59, 158, 255, ${0.06 * (1 - dist / 100)})`;
          ctx.stroke();
        }
      });
    });
    animId = requestAnimationFrame(draw);
  };

  resize();
  createParticles();
  draw();

  window.addEventListener('resize', () => {
    resize();
    createParticles();
  }, { passive: true });

  return () => cancelAnimationFrame(animId);
}

/* GSAP Animations */
function initGSAP() {
  if (typeof gsap === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);

  // Hero entrance
  const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  heroTl
    .from('.hero-eyebrow', { opacity: 0, y: 20, duration: 0.6 })
    .from('.hero-title-top', { opacity: 0, y: 20, duration: 0.5 }, '-=0.3')
    .from('.hero-title-gradient', { opacity: 0, y: 50, scale: 0.95, duration: 0.8 }, '-=0.2')
    .from('.hero-title-bottom', { opacity: 0, y: 30, duration: 0.6 }, '-=0.5')
    .from('.hero-caveat', { opacity: 0, x: -30, duration: 0.5 }, '-=0.4')
    .from('.hero-subtitle', { opacity: 0, y: 20, duration: 0.6 }, '-=0.3')
    .from('.hero-stats-row', { opacity: 0, y: 20, duration: 0.5 }, '-=0.3')
    .from('.hero-actions .btn', { opacity: 0, y: 20, duration: 0.5, stagger: 0.1 }, '-=0.3')
    .from('.hero-trust', { opacity: 0, duration: 0.5 }, '-=0.2')
    .from('.mockup-frame', { opacity: 0, scale: 0.85, rotateX: 10, duration: 1 }, '-=0.8')
    .from('.float-card', { opacity: 0, scale: 0.8, duration: 0.5, stagger: 0.15 }, '-=0.6');

  // Hero parallax on mouse
  const mockup = document.getElementById('dashboardMockup');
  if (mockup && window.innerWidth > 991) {
    document.querySelector('.hero')?.addEventListener('mousemove', (e) => {
      const rect = mockup.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
      const y = (e.clientY - rect.top - rect.height / 2) / rect.height;

      gsap.to(mockup, {
        rotateY: x * 8,
        rotateX: -y * 8,
        duration: 0.5,
        ease: 'power2.out',
        transformPerspective: 1000
      });
    });

    document.querySelector('.hero')?.addEventListener('mouseleave', () => {
      gsap.to(mockup, { rotateY: 0, rotateX: 0, duration: 0.5 });
    });
  }

  // Section fade transitions
  gsap.utils.toArray('.section-header').forEach(header => {
    gsap.from(header.children, {
      scrollTrigger: {
        trigger: header,
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      opacity: 0,
      y: 30,
      duration: 0.7,
      stagger: 0.1,
      ease: 'power2.out'
    });
  });

  // Service cards stagger
  gsap.utils.toArray('.service-card').forEach((card, i) => {
    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: 'top 90%',
        toggleActions: 'play none none none'
      },
      opacity: 0,
      y: 40,
      duration: 0.6,
      delay: (i % 3) * 0.1,
      ease: 'power2.out'
    });
  });

  // Video cards hover scale
  document.querySelectorAll('.video-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      gsap.to(card, { scale: 1.02, duration: 0.3, ease: 'power2.out' });
    });
    card.addEventListener('mouseleave', () => {
      gsap.to(card, { scale: 1, duration: 0.3, ease: 'power2.out' });
    });
  });

  // CTA section
  gsap.from('.cta-content > *', {
    scrollTrigger: {
      trigger: '.cta-section',
      start: 'top 80%',
      toggleActions: 'play none none none'
    },
    opacity: 0,
    y: 30,
    duration: 0.7,
    stagger: 0.15,
    ease: 'power2.out'
  });
}

/* Swiper Sliders */
function initSwipers() {
  if (typeof Swiper === 'undefined') return;

  new Swiper('.portfolio-swiper', {
    slidesPerView: 1,
    spaceBetween: 24,
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false
    },
    pagination: {
      el: '.portfolio-swiper .swiper-pagination',
      clickable: true
    },
    navigation: {
      nextEl: '.portfolio-swiper .swiper-button-next',
      prevEl: '.portfolio-swiper .swiper-button-prev'
    },
    breakpoints: {
      768: { slidesPerView: 2 },
      1200: { slidesPerView: 2.2 }
    }
  });

}

/* Timeline Progress */
function initTimeline() {
  const steps = document.querySelectorAll('.timeline-step');
  const progress = document.getElementById('timelineProgress');
  if (!steps.length) return;

  let currentStep = 0;

  const activateStep = (index) => {
    steps.forEach((step, i) => {
      step.classList.toggle('active', i <= index);
    });
    if (progress) {
      progress.style.width = (index / (steps.length - 1)) * 100 + '%';
    }
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const interval = setInterval(() => {
          if (currentStep < steps.length - 1) {
            currentStep++;
            activateStep(currentStep);
          } else {
            clearInterval(interval);
          }
        }, 800);

        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  const wrapper = document.querySelector('.timeline-wrapper');
  if (wrapper) observer.observe(wrapper);

  activateStep(0);
}

/* Video Lazy Load & Viewport Play */
function initVideos() {
  const videos = document.querySelectorAll('.lazy-video');
  if (!videos.length) return;

  const loadVideo = (video) => {
    const src = video.getAttribute('data-src');
    if (src && !video.src) {
      const source = document.createElement('source');
      source.src = src;
      source.type = 'video/mp4';
      video.appendChild(source);
      video.load();
    }
  };

  const videoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const video = entry.target;
      if (entry.isIntersecting) {
        loadVideo(video);
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, { threshold: 0.4 });

  videos.forEach(video => videoObserver.observe(video));
}

/* Lightbox */
function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const closeBtn = document.querySelector('.lightbox-close');
  if (!lightbox || !lightboxImg) return;

  document.querySelectorAll('.masonry-item').forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (img) {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightbox.classList.add('active');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  const close = () => {
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  closeBtn?.addEventListener('click', close);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });
}

/* Masonry Tilt Effect */
function initMasonryTilt() {
  if (window.innerWidth < 768) return;

  document.querySelectorAll('.masonry-item').forEach(item => {
    item.addEventListener('mousemove', (e) => {
      const rect = item.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      item.style.transform = `perspective(600px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
    });

    item.addEventListener('mouseleave', () => {
      item.style.transform = '';
    });
  });
}

/* Partner Logo Tilt */
function initPartnerTilt() {
  if (window.innerWidth < 768) return;

  document.querySelectorAll('[data-tilt]').forEach(node => {
    node.addEventListener('mousemove', (e) => {
      const rect = node.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      node.style.transform = `perspective(500px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)`;
    });

    node.addEventListener('mouseleave', () => {
      node.style.transform = '';
    });
  });
}

/* Smooth Scroll */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

/* Active Nav Links on Scroll */
function initActiveNavLinks() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.navbar .nav-link');

  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === '#' + id);
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(section => observer.observe(section));
}

/* Newsletter Form */
function initNewsletter() {
  const form = document.getElementById('newsletterForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('input[type="email"]');
    const btn = form.querySelector('button');

    if (input && input.value) {
      const originalText = btn.textContent;
      btn.textContent = 'Subscribed!';
      btn.disabled = true;
      input.value = '';

      setTimeout(() => {
        btn.textContent = originalText;
        btn.disabled = false;
      }, 3000);
    }
  });
}

/* Resize handler */
let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    AOS.refresh();
  }, 250);
}, { passive: true });
