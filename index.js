/** ============================================
 *  YOGESH KHATRI PORTFOLIO — index.js
 *  Lightweight, no-dependency interactions
 *  ============================================ */

(function () {
  'use strict';

  /* ---- Navbar scroll effect ---- */
  const navbar = document.getElementById('navbar');
  let lastScroll = 0;

  window.addEventListener('scroll', function () {
    const currentScroll = window.scrollY;
    navbar.classList.toggle('scrolled', currentScroll > 20);
    lastScroll = currentScroll;
  }, { passive: true });

  /* ---- Mobile nav toggle ---- */
  const navToggle = document.getElementById('nav-toggle');
  const navLinks  = document.getElementById('nav-links');

  navToggle.addEventListener('click', function () {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen.toString());
  });

  // Close nav when a link is clicked
  navLinks.querySelectorAll('.nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Close nav on outside click
  document.addEventListener('click', function (e) {
    if (!navbar.contains(e.target) && navLinks.classList.contains('open')) {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });

  /* ---- Terminal typewriter effect ---- */
  const cmdEl  = document.getElementById('cmd-text');
  const lines  = [
    'whoami',
    'Full Stack Developer & Software Engineer',
    'cat skills.txt',
    'React · Node.js · MongoDB · React Native...',
    'echo "Let\'s build something together."',
  ];
  let   lineIdx  = 0;
  let   charIdx  = 0;
  let   deleting = false;
  let   pause    = false;

  function typeNext() {
    if (pause) return;

    const current = lines[lineIdx];

    if (!deleting) {
      cmdEl.textContent = current.slice(0, ++charIdx);
      if (charIdx === current.length) {
        deleting = true;
        pause = true;
        setTimeout(function () { pause = false; }, 1800);
      }
    } else {
      cmdEl.textContent = current.slice(0, --charIdx);
      if (charIdx === 0) {
        deleting = false;
        lineIdx  = (lineIdx + 1) % lines.length;
        pause    = true;
        setTimeout(function () { pause = false; }, 400);
      }
    }

    const speed = deleting ? 40 : (charIdx === 0 ? 400 : 80);
    setTimeout(typeNext, speed);
  }

  typeNext();

  /* ---- Particle canvas ---- */
  const canvas = document.getElementById('particles-canvas');
  const ctx    = canvas.getContext('2d');
  let   W, H, particles;
  const PARTICLE_COUNT = 60;
  const MAX_DIST       = 140;

  function resizeCanvas() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }

  function makeParticle() {
    return {
      x:  Math.random() * W,
      y:  Math.random() * H,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r:  Math.random() * 1.5 + 0.5,
    };
  }

  function initParticles() {
    resizeCanvas();
    particles = Array.from({ length: PARTICLE_COUNT }, makeParticle);
  }

  function drawParticles() {
    ctx.clearRect(0, 0, W, H);

    // Draw connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx   = particles[i].x - particles[j].x;
        const dy   = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < MAX_DIST) {
          const alpha = (1 - dist / MAX_DIST) * 0.18;
          ctx.strokeStyle = `rgba(0, 229, 255, ${alpha})`;
          ctx.lineWidth   = 0.8;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }

    // Draw dots
    ctx.fillStyle = 'rgba(0, 229, 255, 0.45)';
    particles.forEach(function (p) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  function updateParticles() {
    particles.forEach(function (p) {
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
    });
  }

  let rafId;
  function animateParticles() {
    updateParticles();
    drawParticles();
    rafId = requestAnimationFrame(animateParticles);
  }

  // Pause animation when tab is hidden (performance)
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      cancelAnimationFrame(rafId);
    } else {
      animateParticles();
    }
  });

  // Debounced resize
  let resizeTimer;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(initParticles, 150);
  }, { passive: true });

  // Only run particles on desktop/tablet (performance)
  if (window.matchMedia('(min-width: 641px)').matches) {
    initParticles();
    animateParticles();
  }

  /* ---- Scroll reveal (IntersectionObserver) ---- */
  const revealEls = document.querySelectorAll('.reveal-item');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    // Fallback: make all visible
    revealEls.forEach(function (el) { el.classList.add('visible'); });
  }

  /* ---- Counter animation (stats) ---- */
  const statNumbers = document.querySelectorAll('.stat-number');

  function animateCounter(el) {
    const target   = parseInt(el.dataset.target, 10);
    const duration = 1200;
    const step     = duration / target;
    let   current  = 0;

    const timer = setInterval(function () {
      current = Math.min(current + 1, target);
      el.textContent = current;
      if (current >= target) clearInterval(timer);
    }, step);
  }

  if ('IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    statNumbers.forEach(function (el) { counterObserver.observe(el); });
  }

  /* ---- Active nav link on scroll ---- */
  const sections  = document.querySelectorAll('section[id]');
  const navLinkEls = document.querySelectorAll('.nav-link');

  const sectionObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinkEls.forEach(function (link) {
            const href = link.getAttribute('href');
            link.style.color = (href === '#' + id)
              ? 'var(--accent)'
              : '';
          });
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px' }
  );

  sections.forEach(function (s) { sectionObserver.observe(s); });

  /* ---- Smooth scroll for all anchor links ---- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  /* ---- Contact form subtle feedback ---- */
  const form   = document.querySelector('.contact-form');
  const btnText = form && form.querySelector('.btn-text');

  if (form && btnText) {
    form.addEventListener('submit', function () {
      btnText.textContent = 'Sending...';
    });
  }

}());
