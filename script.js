/* ============================================================
   KSHITEEJA NAKAT — PORTFOLIO SCRIPT
   ============================================================ */

(function () {
  'use strict';

  // ===== TYPED TEXT ANIMATION =====
  const typedEl = document.getElementById('typed-text');
  const phrases = [
    'AI Engineer',
    'Agentic AI Developer',
    'RAG Systems Architect',
    'LLM Application Builder',
    'FastAPI + Azure Engineer',
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingTimer;

  function typeEffect() {
    if (!typedEl) return;

    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      typedEl.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typedEl.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
    }

    let delay = isDeleting ? 50 : 90;

    if (!isDeleting && charIndex === currentPhrase.length) {
      delay = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = 300;
    }

    typingTimer = setTimeout(typeEffect, delay);
  }

  typeEffect();

  // ===== NAVBAR SCROLL BEHAVIOUR =====
  const navbar = document.getElementById('navbar');

  function handleNavbarScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll();

  // ===== ACTIVE NAV LINK ON SCROLL =====
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function setActiveNavLink() {
    const scrollPos = window.scrollY + 120;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < bottom) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', setActiveNavLink, { passive: true });
  setActiveNavLink();

  // ===== HAMBURGER MENU =====
  const hamburger = document.getElementById('hamburger');
  const navLinksList = document.getElementById('nav-links');

  if (hamburger && navLinksList) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinksList.classList.toggle('open');
      document.body.style.overflow = hamburger.classList.contains('open') ? 'hidden' : '';
    });

    // Close menu on nav link click
    navLinksList.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinksList.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // ===== BACK TO TOP BUTTON =====
  const backToTop = document.getElementById('back-to-top');

  if (backToTop) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 500) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    }, { passive: true });

    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ===== SCROLL ANIMATIONS (AOS) =====
  function initAOS() {
    const aosElements = document.querySelectorAll('[data-aos]');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = entry.target.dataset.aosDelay
              ? parseInt(entry.target.dataset.aosDelay)
              : 0;

            setTimeout(() => {
              entry.target.classList.add('aos-animate');
            }, delay);

            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -60px 0px',
      }
    );

    aosElements.forEach((el) => observer.observe(el));
  }

  initAOS();

  // ===== SKILL BARS ANIMATION =====
  function animateSkillBars() {
    const skillFills = document.querySelectorAll('.skill-fill');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const fill = entry.target;
            const targetWidth = fill.dataset.width + '%';

            setTimeout(() => {
              fill.style.width = targetWidth;
            }, 200);

            observer.unobserve(fill);
          }
        });
      },
      { threshold: 0.3 }
    );

    skillFills.forEach((fill) => {
      fill.style.width = '0%';
      observer.observe(fill);
    });
  }

  animateSkillBars();

  // ===== CONTACT FORM =====
  const contactForm = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();

      // Basic validation
      if (!name || !email || !message) {
        shakeForm(contactForm);
        return;
      }

      if (!isValidEmail(email)) {
        shakeForm(contactForm);
        return;
      }

      const btn = contactForm.querySelector('.form-submit');
      const btnText = btn.querySelector('.btn-text');
      const btnLoading = btn.querySelector('.btn-loading');

      btn.disabled = true;
      btnText.style.display = 'none';
      btnLoading.style.display = 'flex';

      // Simulate async send (replace with actual EmailJS / Formspree integration)
      setTimeout(() => {
        btnText.style.display = 'flex';
        btnLoading.style.display = 'none';
        btn.disabled = false;
        contactForm.reset();

        if (formSuccess) {
          formSuccess.style.display = 'flex';
          setTimeout(() => {
            formSuccess.style.display = 'none';
          }, 5000);
        }
      }, 1800);
    });
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function shakeForm(form) {
    form.style.animation = 'none';
    form.offsetHeight; // reflow
    form.classList.add('shake');
    setTimeout(() => form.classList.remove('shake'), 600);
  }

  // ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // ===== PROFILE IMAGE FALLBACK =====
  const profileImg = document.getElementById('profile-img');
  const profilePlaceholder = document.getElementById('profile-placeholder');

  if (profileImg) {
    profileImg.addEventListener('error', () => {
      profileImg.style.display = 'none';
      if (profilePlaceholder) {
        profilePlaceholder.style.display = 'flex';
      }
    });

    profileImg.addEventListener('load', () => {
      profileImg.style.display = 'block';
      if (profilePlaceholder) {
        profilePlaceholder.style.display = 'none';
      }
    });

    // Check if already errored (cached broken)
    if (profileImg.complete && profileImg.naturalWidth === 0) {
      profileImg.style.display = 'none';
      if (profilePlaceholder) profilePlaceholder.style.display = 'flex';
    }
  }

  // ===== STAGGER GRID CARDS ANIMATION =====
  function staggerCards() {
    const grids = [
      '.projects-grid .project-card',
      '.blog-grid .blog-card',
      '.skills-grid .skills-category',
    ];

    grids.forEach((selector) => {
      const items = document.querySelectorAll(selector);
      items.forEach((item, index) => {
        item.style.transitionDelay = `${index * 80}ms`;
      });
    });
  }

  staggerCards();

  // ===== CURSOR GLOW EFFECT (SUBTLE) =====
  function initCursorGlow() {
    const glow = document.createElement('div');
    glow.id = 'cursor-glow';
    glow.style.cssText = `
      position: fixed;
      width: 300px;
      height: 300px;
      border-radius: 50%;
      pointer-events: none;
      z-index: 0;
      background: radial-gradient(circle, rgba(108,99,255,0.04) 0%, transparent 70%);
      transform: translate(-50%, -50%);
      transition: left 0.15s ease-out, top 0.15s ease-out;
    `;
    document.body.appendChild(glow);

    window.addEventListener('mousemove', (e) => {
      glow.style.left = e.clientX + 'px';
      glow.style.top = e.clientY + 'px';
    }, { passive: true });
  }

  if (window.matchMedia('(pointer: fine)').matches) {
    initCursorGlow();
  }

  // ===== GITHUB IMAGE LAZY LOAD FALLBACK =====
  const githubImages = document.querySelectorAll('.github-stats-img');
  githubImages.forEach((img) => {
    img.addEventListener('error', () => {
      img.style.display = 'none';
    });
  });

  // ===== NUMBER COUNT-UP ANIMATION =====
  function animateCountUp() {
    const statNumbers = document.querySelectorAll('.stat-number');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const rawText = el.textContent;
            const numMatch = rawText.match(/[\d.]+/);

            if (numMatch) {
              const target = parseFloat(numMatch[0]);
              const prefix = rawText.split(numMatch[0])[0];
              const suffix = rawText.split(numMatch[0])[1] || '';

              const isFloat = rawText.includes('.');
              const duration = 1200;
              const steps = 50;
              const increment = target / steps;
              let current = 0;
              let step = 0;

              const timer = setInterval(() => {
                current += increment;
                step++;

                if (step >= steps) {
                  current = target;
                  clearInterval(timer);
                }

                el.textContent = prefix + (isFloat ? current.toFixed(2) : Math.floor(current)) + suffix;
              }, duration / steps);
            }

            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.8 }
    );

    statNumbers.forEach((el) => observer.observe(el));
  }

  animateCountUp();

  // ===== SHAKE KEYFRAMES INJECTION =====
  const shakeStyle = document.createElement('style');
  shakeStyle.textContent = `
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      15% { transform: translateX(-6px); }
      30% { transform: translateX(6px); }
      45% { transform: translateX(-4px); }
      60% { transform: translateX(4px); }
      75% { transform: translateX(-2px); }
      90% { transform: translateX(2px); }
    }
    .shake { animation: shake 0.5s ease-in-out !important; }
  `;
  document.head.appendChild(shakeStyle);

  // ===== PRELOADER (minimal) =====
  window.addEventListener('load', () => {
    document.body.classList.add('loaded');
  });

})();
