/* ═══════════════════════════════════════════════════
   CHARCHITA LUITEL — PORTFOLIO SCRIPT
   Handles: Navigation, Scroll Reveal, Hero Animations,
            Portfolio Filter, Skill Bars, Form Validation
═══════════════════════════════════════════════════ */

'use strict';

/* ─────────────────────────────────────
   1. NAVBAR: Sticky + Active link tracking
───────────────────────────────────── */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  // Sticky scroll effect
  function onScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Highlight active nav link
    let currentId = '';
    sections.forEach(section => {
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) {
        currentId = section.id;
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + currentId) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // Run once on load
})();


/* ─────────────────────────────────────
   2. MOBILE MENU
───────────────────────────────────── */
(function initMobileMenu() {
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileClose = document.getElementById('mobileClose');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  function openMenu() {
    mobileMenu.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', openMenu);
  mobileClose.addEventListener('click', closeMenu);

  // Close on link click
  mobileLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Close on mobile CTA click
  const mobileCta = mobileMenu.querySelector('.mobile-cta');
  if (mobileCta) mobileCta.addEventListener('click', closeMenu);
})();


/* ─────────────────────────────────────
   3. HERO: Rotating role badge
───────────────────────────────────── */
(function initRoleRotator() {
  const roles = [
    'Graphic Designer',
    'Video Editor',
    'Web Designer',
    'Front-End Developer',
    'Audio & AI Voice Creator'
  ];
  const roleEl = document.getElementById('rotatingRole');
  if (!roleEl) return;

  let current = 0;

  // Set initial state
  roleEl.classList.add('fade-in');

  function rotateRole() {
    // Fade out
    roleEl.classList.remove('fade-in');
    roleEl.classList.add('fade-out');

    setTimeout(() => {
      current = (current + 1) % roles.length;
      roleEl.textContent = roles[current];

      // Fade in
      roleEl.classList.remove('fade-out');
      roleEl.classList.add('fade-in');
    }, 350);
  }

  setInterval(rotateRole, 2400);
})();


/* ─────────────────────────────────────
   4. SCROLL REVEAL (IntersectionObserver)
───────────────────────────────────── */
(function initScrollReveal() {
  const revealEls = document.querySelectorAll(
    '.reveal-up, .reveal-left, .reveal-right'
  );

  if (!('IntersectionObserver' in window)) {
    // Fallback: show all immediately
    revealEls.forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    }
  );

  revealEls.forEach(el => observer.observe(el));
})();


/* ─────────────────────────────────────
   5. SKILL BARS ANIMATION
───────────────────────────────────── */
(function initSkillBars() {
  const skillFills = document.querySelectorAll('.skill-fill');
  if (skillFills.length === 0) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const fill = entry.target;
          const targetWidth = fill.getAttribute('data-width') + '%';

          // Small delay for stagger effect based on index
          const index = Array.from(skillFills).indexOf(fill);
          setTimeout(() => {
            fill.style.width = targetWidth;
          }, index * 80);

          observer.unobserve(fill);
        }
      });
    },
    { threshold: 0.3 }
  );

  skillFills.forEach(fill => observer.observe(fill));
})();


/* ─────────────────────────────────────
   6. PORTFOLIO FILTER
───────────────────────────────────── */
(function initPortfolioFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const grid = document.getElementById('portfolioGrid');

  if (!filterBtns.length || !projectCards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');

      // Update active button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Animate out all, then filter
      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        const match = filter === 'all' || category === filter;

        if (match) {
          card.style.display = '';
          // Small timeout to allow layout reflow before fade-in
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = '';
          }, 10);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          // After transition, hide
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });
})();


/* ─────────────────────────────────────
   7. CONTACT FORM VALIDATION & SUBMIT
───────────────────────────────────── */
(function initContactForm() {
  const form       = document.getElementById('contactForm');
  if (!form) return;

  const nameInput    = document.getElementById('name');
  const emailInput   = document.getElementById('email');
  const subjectInput = document.getElementById('subject');
  const messageInput = document.getElementById('message');
  const submitBtn    = document.getElementById('submitBtn');
  const btnText      = submitBtn.querySelector('.btn-text');
  const btnSending   = submitBtn.querySelector('.btn-sending');
  const successMsg   = document.getElementById('formSuccess');
  const errorMsg     = document.getElementById('formError');

  // Individual field validation
  function validateName() {
    const val = nameInput.value.trim();
    const errEl = document.getElementById('nameError');
    if (!val) {
      errEl.textContent = 'Please enter your name.';
      nameInput.classList.add('error');
      return false;
    }
    if (val.length < 2) {
      errEl.textContent = 'Name must be at least 2 characters.';
      nameInput.classList.add('error');
      return false;
    }
    errEl.textContent = '';
    nameInput.classList.remove('error');
    return true;
  }

  function validateEmail() {
    const val = emailInput.value.trim();
    const errEl = document.getElementById('emailError');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!val) {
      errEl.textContent = 'Please enter your email address.';
      emailInput.classList.add('error');
      return false;
    }
    if (!emailRegex.test(val)) {
      errEl.textContent = 'Please enter a valid email address.';
      emailInput.classList.add('error');
      return false;
    }
    errEl.textContent = '';
    emailInput.classList.remove('error');
    return true;
  }

  function validateSubject() {
    const val = subjectInput.value;
    const errEl = document.getElementById('subjectError');
    if (!val) {
      errEl.textContent = 'Please select a service type.';
      subjectInput.classList.add('error');
      return false;
    }
    errEl.textContent = '';
    subjectInput.classList.remove('error');
    return true;
  }

  function validateMessage() {
    const val = messageInput.value.trim();
    const errEl = document.getElementById('messageError');
    if (!val) {
      errEl.textContent = 'Please write a brief message about your project.';
      messageInput.classList.add('error');
      return false;
    }
    if (val.length < 20) {
      errEl.textContent = 'Message should be at least 20 characters.';
      messageInput.classList.add('error');
      return false;
    }
    errEl.textContent = '';
    messageInput.classList.remove('error');
    return true;
  }

  // Live validation on blur
  nameInput.addEventListener('blur', validateName);
  emailInput.addEventListener('blur', validateEmail);
  subjectInput.addEventListener('blur', validateSubject);
  messageInput.addEventListener('blur', validateMessage);

  // Clear error on input
  [nameInput, emailInput, subjectInput, messageInput].forEach(el => {
    el.addEventListener('input', () => {
      el.classList.remove('error');
    });
  });

  // Submit handler
  form.addEventListener('submit', async function(e) {
    e.preventDefault();

    // Hide previous feedback
    successMsg.style.display = 'none';
    errorMsg.style.display = 'none';

    // Validate all fields
    const isValid =
      validateName() &
      validateEmail() &
      validateSubject() &
      validateMessage();

    if (!isValid) {
      errorMsg.style.display = 'flex';
      return;
    }

    submitBtn.disabled = true;
    btnText.style.display = 'none';
    btnSending.style.display = 'inline';

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(form)).toString()
      });

      if (!response.ok) {
        throw new Error(`Netlify form submission failed with status ${response.status}`);
      }

      successMsg.style.display = 'flex';
      form.reset();
      successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

      setTimeout(() => {
        successMsg.style.display = 'none';
      }, 6000);
    } catch (error) {
      console.error('Contact form submission failed:', error);
      errorMsg.style.display = 'flex';
    } finally {
      submitBtn.disabled = false;
      btnText.style.display = 'inline';
      btnSending.style.display = 'none';
    }
  });
})();


/* ─────────────────────────────────────
   8. BACK TO TOP BUTTON
───────────────────────────────────── */
(function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();


/* ─────────────────────────────────────
   9. FOOTER YEAR
───────────────────────────────────── */
(function setFooterYear() {
  const el = document.getElementById('footerYear');
  if (el) el.textContent = new Date().getFullYear();
})();


/* ─────────────────────────────────────
   10. SMOOTH SCROLL for anchor links
───────────────────────────────────── */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href').slice(1);
      const target = document.getElementById(targetId);
      if (!target) return;

      e.preventDefault();
      const navHeight = document.getElementById('navbar')?.offsetHeight || 80;
      const top = target.getBoundingClientRect().top + window.scrollY - navHeight;

      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();


/* ─────────────────────────────────────
   11. SERVICE CARD: subtle tilt on hover
───────────────────────────────────── */
(function initCardTilt() {
  const cards = document.querySelectorAll('.service-card, .project-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const tiltX = ((y - cy) / cy) * 4;   // max 4deg
      const tiltY = ((x - cx) / cx) * -4;

      card.style.transform = `translateY(-8px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
      card.style.perspective = '800px';
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.perspective = '';
    });
  });
})();


/* ─────────────────────────────────────
   12. CURSOR GLOW (desktop only)
        Subtle rosy glow that follows cursor
───────────────────────────────────── */
(function initCursorGlow() {
  // Skip on touch devices
  if ('ontouchstart' in window) return;

  const glow = document.createElement('div');
  glow.style.cssText = `
    position: fixed;
    width: 320px;
    height: 320px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(248,215,227,0.18) 0%, transparent 70%);
    pointer-events: none;
    z-index: 0;
    transform: translate(-50%, -50%);
    transition: left 0.08s, top 0.08s;
    mix-blend-mode: multiply;
  `;
  document.body.appendChild(glow);

  document.addEventListener('mousemove', (e) => {
    glow.style.left = e.clientX + 'px';
    glow.style.top  = e.clientY + 'px';
  }, { passive: true });
})();


/* ─────────────────────────────────────
   13. NUMBERS COUNTER ANIMATION
        Animates the hero stats on reveal
───────────────────────────────────── */
(function initCounterAnimation() {
  const statNums = document.querySelectorAll('.stat-num');
  if (!statNums.length) return;

  const targets = {
    '3+':  { end: 3,  suffix: '+' },
    '60+': { end: 60, suffix: '+' },
    '4':   { end: 4,  suffix: '' }
  };

  function animateCounter(el, end, suffix, duration) {
    let start = 0;
    const step = duration / end;
    const timer = setInterval(() => {
      start += 1;
      el.textContent = start + suffix;
      if (start >= end) {
        el.textContent = end + suffix;
        clearInterval(timer);
      }
    }, step);
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const original = el.textContent.trim();
          const config = targets[original];
          if (config) {
            animateCounter(el, config.end, config.suffix, 800);
          }
          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.5 }
  );

  statNums.forEach(el => observer.observe(el));
})();


/* ─────────────────────────────────────
   PROJECT DETAILS POPUP
───────────────────────────────────── */
(function initProjectDetailsModal() {
  const modal = document.getElementById('projectModal');
  if (!modal) return;

  const detailButtons = document.querySelectorAll('.project-detail-btn');
  const closeBtn = document.getElementById('projectModalClose');
  const backdrop = document.getElementById('projectModalBackdrop');
  const contactBtn = document.getElementById('modalContactBtn');

  const titleEl = document.getElementById('modalProjectTitle');
  const typeEl = document.getElementById('modalProjectType');
  const toolsEl = document.getElementById('modalProjectTools');
  const goalEl = document.getElementById('modalProjectGoal');
  const resultEl = document.getElementById('modalProjectResult');

  function openModal(button) {
    titleEl.textContent = button.dataset.title || 'Project Details';
    typeEl.textContent = button.dataset.type || 'Creative Project';
    toolsEl.textContent = button.dataset.tools || 'Creative tools and planning';
    goalEl.textContent = button.dataset.goal || 'To create a polished and useful creative result.';
    resultEl.textContent = button.dataset.result || 'A clean, professional, and project-ready final output.';

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  detailButtons.forEach(button => {
    button.addEventListener('click', (event) => {
      event.preventDefault();
      openModal(button);
    });
  });

  closeBtn?.addEventListener('click', closeModal);
  backdrop?.addEventListener('click', closeModal);

  contactBtn?.addEventListener('click', () => {
    closeModal();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal.classList.contains('open')) {
      closeModal();
    }
  });
})();
