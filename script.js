/* ========================================
   EAGLE FITNESS - JAVASCRIPT
   Handles: Navbar, mobile menu, scroll animations
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {

  // --- ELEMENTS ---
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navOverlay = document.getElementById('navOverlay');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  // ========================================
  // NAVBAR SCROLL EFFECT
  // ========================================
  const handleNavbarScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });

  // ========================================
  // MOBILE MENU: Open / Close / Lock Scroll
  // ========================================
  const openMenu = () => {
    navToggle.classList.add('active');
    navMenu.classList.add('active');
    navOverlay.classList.add('active');
    navToggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('no-scroll');
  };

  const closeMenu = () => {
    navToggle.classList.remove('active');
    navMenu.classList.remove('active');
    navOverlay.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('no-scroll');
  };

  // Toggle on hamburger click
  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.contains('active');
    isOpen ? closeMenu() : openMenu();
  });

  // Close menu when a nav link is tapped
  navLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Close menu when overlay (background dimmer) is tapped
  navOverlay.addEventListener('click', closeMenu);

  // Close menu on Escape key press
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
      closeMenu();
    }
  });

  // Close mobile menu if window is resized past mobile breakpoint
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && navMenu.classList.contains('active')) {
      closeMenu();
    }
  }, { passive: true });

  // ========================================
  // ACTIVE NAV LINK ON SCROLL
  // ========================================
  const updateActiveLink = () => {
    const scrollY = window.scrollY + 120;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };

  window.addEventListener('scroll', updateActiveLink, { passive: true });

  // ========================================
  // PRICING TOGGLE (Monthly / Yearly)
  // ========================================
  const pricingToggle = document.getElementById('pricingToggle');
  const monthlyLabels = document.querySelectorAll('.toggle-label.monthly');
  const yearlyLabels = document.querySelectorAll('.toggle-label.yearly');
  const monthlyPrices = document.querySelectorAll('.monthly-price');
  const yearlyPrices = document.querySelectorAll('.yearly-price');
  const durations = document.querySelectorAll('.duration');

  if (pricingToggle) {
    pricingToggle.addEventListener('click', () => {
      pricingToggle.classList.toggle('active');
      const isYearly = pricingToggle.classList.contains('active');

      monthlyLabels.forEach(label => label.classList.toggle('active', !isYearly));
      yearlyLabels.forEach(label => label.classList.toggle('active', isYearly));

      monthlyPrices.forEach(price => price.style.display = isYearly ? 'none' : 'inline');
      yearlyPrices.forEach(price => price.style.display = isYearly ? 'inline' : 'none');
      durations.forEach(dur => dur.textContent = isYearly ? '/yr' : '/mo');
    });
  }

  // ========================================
  // SCROLL FADE-IN ANIMATION
  // ========================================
  const fadeElements = document.querySelectorAll(
    '.gallery-item, .review-card, .pricing-card, .training-card, .offer-card, .equipment-card, .contact-card'
  );

  // Add fade-in class
  fadeElements.forEach((el, index) => {
    el.classList.add('fade-in');
    // Stagger animation slightly
    el.style.transitionDelay = `${(index % 4) * 0.08}s`;
  });

  // Intersection Observer
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  fadeElements.forEach(el => observer.observe(el));

  // ========================================
  // INITIAL STATE
  // ========================================
  handleNavbarScroll();
  updateActiveLink();

});
