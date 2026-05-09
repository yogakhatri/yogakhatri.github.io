(function () {
  'use strict';

  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var navbar = document.getElementById('navbar');
  var navToggle = document.getElementById('nav-toggle');
  var navLinks = document.getElementById('nav-links');
  var navLinkItems = document.querySelectorAll('.nav-link');
  var commandText = document.getElementById('cmd-text');
  var canvas = document.getElementById('particles-canvas');
  var currentYear = document.getElementById('year');

  /**
   * Updates the footer year without forcing a yearly HTML edit.
   */
  function setCurrentYear() {
    if (currentYear) {
      currentYear.textContent = String(new Date().getFullYear());
    }
  }

  /**
   * Applies the compact header state once the page leaves the top edge.
   */
  function updateHeaderState() {
    if (navbar) {
      navbar.classList.toggle('scrolled', window.scrollY > 8);
    }
  }

  /**
   * Opens or closes the mobile navigation while preserving ARIA state.
   * @param {boolean} shouldOpen Whether the mobile navigation should be open.
   */
  function setNavOpen(shouldOpen) {
    if (!navToggle || !navLinks) {
      return;
    }

    navLinks.classList.toggle('open', shouldOpen);
    document.body.classList.toggle('nav-open', shouldOpen);
    navToggle.setAttribute('aria-expanded', String(shouldOpen));
    navToggle.setAttribute('aria-label', shouldOpen ? 'Close navigation menu' : 'Open navigation menu');
  }

  /**
   * Wires the mobile navigation button, link close behavior, and escape key.
   */
  function initNavigation() {
    if (!navToggle || !navLinks) {
      return;
    }

    navToggle.addEventListener('click', function () {
      setNavOpen(!navLinks.classList.contains('open'));
    });

    navLinks.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        setNavOpen(false);
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        setNavOpen(false);
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 720) {
        setNavOpen(false);
      }
    }, { passive: true });
  }

  /**
   * Animates the terminal text only when motion is allowed.
   */
  function initTypewriter() {
    if (!commandText || prefersReducedMotion) {
      return;
    }

    var lines = [
      'whoami',
      'full-stack developer',
      'cat focus.txt',
      'responsive UI + reliable APIs + fast pages',
      'echo "let us build something useful"'
    ];
    var lineIndex = 0;
    var charIndex = 0;
    var deleting = false;

    /**
     * Advances the terminal text by one character.
     */
    function tick() {
      var currentLine = lines[lineIndex];

      if (deleting) {
        charIndex -= 1;
      } else {
        charIndex += 1;
      }

      commandText.textContent = currentLine.slice(0, charIndex);

      if (!deleting && charIndex === currentLine.length) {
        deleting = true;
        window.setTimeout(tick, 1300);
        return;
      }

      if (deleting && charIndex === 0) {
        deleting = false;
        lineIndex = (lineIndex + 1) % lines.length;
        window.setTimeout(tick, 320);
        return;
      }

      window.setTimeout(tick, deleting ? 34 : 62);
    }

    tick();
  }

  /**
   * Reveals content when it enters the viewport.
   */
  function initRevealObserver() {
    var revealItems = document.querySelectorAll('.reveal-item');

    if (!('IntersectionObserver' in window) || prefersReducedMotion) {
      revealItems.forEach(function (item) {
        item.classList.add('visible');
      });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.16 });

    revealItems.forEach(function (item) {
      observer.observe(item);
    });
  }

  /**
   * Counts stat values upward once the stats enter view.
   */
  function initCounters() {
    var statNumbers = document.querySelectorAll('.stat-number');

    /**
     * Runs a small requestAnimationFrame counter for a stat element.
     * @param {HTMLElement} element The stat number element.
     */
    function animateCounter(element) {
      var target = Number(element.dataset.target || element.textContent || 0);
      var startedAt = performance.now();
      var duration = 800;

      /**
       * Draws the next counter frame.
       * @param {number} now Current high-resolution timestamp.
       */
      function draw(now) {
        var progress = Math.min((now - startedAt) / duration, 1);
        element.textContent = String(Math.round(target * progress));

        if (progress < 1) {
          window.requestAnimationFrame(draw);
        }
      }

      window.requestAnimationFrame(draw);
    }

    if (!('IntersectionObserver' in window) || prefersReducedMotion) {
      return;
    }

    var counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });

    statNumbers.forEach(function (item) {
      counterObserver.observe(item);
    });
  }

  /**
   * Marks the active navigation link based on the section in view.
   */
  function initActiveSectionObserver() {
    var sections = document.querySelectorAll('main section[id]');

    if (!('IntersectionObserver' in window)) {
      return;
    }

    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) {
          return;
        }

        navLinkItems.forEach(function (link) {
          link.toggleAttribute('aria-current', link.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-42% 0px -52% 0px', threshold: 0.01 });

    sections.forEach(function (section) {
      sectionObserver.observe(section);
    });
  }

  /**
   * Smoothly scrolls internal links while keeping keyboard focus sensible.
   */
  function initSmoothAnchors() {
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener('click', function (event) {
        var hash = link.getAttribute('href');
        var target = hash && hash.length > 1 ? document.querySelector(hash) : null;

        if (!target) {
          return;
        }

        event.preventDefault();
        target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
      });
    });
  }

  /**
   * Updates the contact submit button after native validation passes.
   */
  function initContactForm() {
    var form = document.querySelector('.contact-form');
    var buttonText = form ? form.querySelector('.btn-text') : null;

    if (!form || !buttonText) {
      return;
    }

    form.addEventListener('submit', function () {
      buttonText.textContent = 'Sending...';
    });
  }

  /**
   * Builds a lightweight particle background for large screens only.
   */
  function initParticles() {
    if (!canvas || prefersReducedMotion || window.innerWidth < 721) {
      return;
    }

    var context = canvas.getContext('2d');
    var particles = [];
    var frameId = 0;
    var width = 0;
    var height = 0;
    var particleCount = 42;
    var maxDistance = 132;

    if (!context) {
      return;
    }

    /**
     * Creates a particle inside the current canvas bounds.
     * @returns {{x:number,y:number,vx:number,vy:number,r:number}} Particle state.
     */
    function createParticle() {
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 1.4 + 0.5
      };
    }

    /**
     * Sizes the canvas using device pixels for crisp rendering.
     */
    function resizeCanvas() {
      var ratio = Math.min(window.devicePixelRatio || 1, 2);
      var rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      particles = Array.from({ length: particleCount }, createParticle);
    }

    /**
     * Advances particle positions and wraps them inside the canvas.
     */
    function updateParticles() {
      particles.forEach(function (particle) {
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x < 0 || particle.x > width) {
          particle.vx *= -1;
        }

        if (particle.y < 0 || particle.y > height) {
          particle.vy *= -1;
        }
      });
    }

    /**
     * Draws particles and proximity connections.
     */
    function drawParticles() {
      context.clearRect(0, 0, width, height);

      for (var i = 0; i < particles.length; i += 1) {
        for (var j = i + 1; j < particles.length; j += 1) {
          var dx = particles[i].x - particles[j].x;
          var dy = particles[i].y - particles[j].y;
          var distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < maxDistance) {
            context.strokeStyle = 'rgba(103, 232, 249, ' + ((1 - distance / maxDistance) * 0.18) + ')';
            context.lineWidth = 0.8;
            context.beginPath();
            context.moveTo(particles[i].x, particles[i].y);
            context.lineTo(particles[j].x, particles[j].y);
            context.stroke();
          }
        }
      }

      context.fillStyle = 'rgba(134, 239, 172, 0.48)';
      particles.forEach(function (particle) {
        context.beginPath();
        context.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2);
        context.fill();
      });
    }

    /**
     * Runs the animation loop while the document is visible.
     */
    function animate() {
      updateParticles();
      drawParticles();
      frameId = window.requestAnimationFrame(animate);
    }

    resizeCanvas();
    animate();

    window.addEventListener('resize', resizeCanvas, { passive: true });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        window.cancelAnimationFrame(frameId);
      } else {
        animate();
      }
    });
  }

  setCurrentYear();
  updateHeaderState();
  initNavigation();
  initTypewriter();
  initRevealObserver();
  initCounters();
  initActiveSectionObserver();
  initSmoothAnchors();
  initContactForm();
  initParticles();
  window.addEventListener('scroll', updateHeaderState, { passive: true });
}());
