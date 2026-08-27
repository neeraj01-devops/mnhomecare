/* ============================================
   MN HOME CARE PVT. LIMITED — Main JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ---------- Sticky Header ---------- */
  const header = document.querySelector('.header');
  function handleScroll() {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', handleScroll);
  handleScroll();

  /* ---------- Mobile Navigation ---------- */
  const mobileToggle = document.querySelector('.mobile-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  const body = document.body;

  if (mobileToggle && mobileNav) {
    mobileToggle.addEventListener('click', function () {
      this.classList.toggle('active');
      mobileNav.classList.toggle('active');
      body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
    });

    // Close on link click
    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileToggle.classList.remove('active');
        mobileNav.classList.remove('active');
        body.style.overflow = '';
      });
    });

    // Close on outside click
    document.addEventListener('click', function (e) {
      if (!mobileNav.contains(e.target) && !mobileToggle.contains(e.target) && mobileNav.classList.contains('active')) {
        mobileToggle.classList.remove('active');
        mobileNav.classList.remove('active');
        body.style.overflow = '';
      }
    });
  }

  /* ---------- Mobile Submenu Accordion ---------- */
  document.querySelectorAll('.mobile-submenu-trigger').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      this.classList.toggle('active');
      var submenu = this.nextElementSibling;
      if (submenu) {
        submenu.classList.toggle('active');
      }
    });
  });

  /* ---------- Scroll Reveal ---------- */
  var reveals = document.querySelectorAll('.reveal');
  function revealOnScroll() {
    var windowHeight = window.innerHeight;
    reveals.forEach(function (el) {
      var top = el.getBoundingClientRect().top;
      if (top < windowHeight - 80) {
        el.classList.add('visible');
      }
    });
  }
  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll();

  /* ---------- Back to Top ---------- */
  var backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 400) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    });
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Active Navigation State ---------- */
  var currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links > li > a').forEach(function (link) {
    var href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ---------- Form Validation ---------- */
  document.querySelectorAll('form[data-validate]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var isValid = true;

      // Clear previous errors
      form.querySelectorAll('.form-error').forEach(function (err) {
        err.style.display = 'none';
      });

      // Required fields
      form.querySelectorAll('[required]').forEach(function (field) {
        if (!field.value.trim()) {
          isValid = false;
          var errEl = field.parentElement.querySelector('.form-error');
          if (errEl) {
            errEl.textContent = 'This field is required';
            errEl.style.display = 'block';
          }
        }
      });

      // Email validation
      var emailField = form.querySelector('input[type="email"]');
      if (emailField && emailField.value.trim()) {
        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailField.value.trim())) {
          isValid = false;
          var errEl = emailField.parentElement.querySelector('.form-error');
          if (errEl) {
            errEl.textContent = 'Please enter a valid email address';
            errEl.style.display = 'block';
          }
        }
      }

      // Phone validation
      var phoneField = form.querySelector('input[type="tel"]');
      if (phoneField && phoneField.value.trim()) {
        var phoneRegex = /^[+]?[\d\s\-]{10,15}$/;
        if (!phoneRegex.test(phoneField.value.trim())) {
          isValid = false;
          var errEl = phoneField.parentElement.querySelector('.form-error');
          if (errEl) {
            errEl.textContent = 'Please enter a valid phone number';
            errEl.style.display = 'block';
          }
        }
      }

      if (isValid) {
        var successEl = form.querySelector('.form-success');
        if (successEl) {
          successEl.classList.add('active');
        }
        form.reset();
        // Scroll to success message
        if (successEl) {
          successEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
    });
  });

  /* ---------- Product / Service Filtering ---------- */
  var filterBtns = document.querySelectorAll('.filter-btn');
  var filterItems = document.querySelectorAll('.filter-item');
  if (filterBtns.length > 0) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        this.classList.add('active');
        var filter = this.getAttribute('data-filter');
        filterItems.forEach(function (item) {
          if (filter === 'all' || item.getAttribute('data-category') === filter) {
            item.style.display = '';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  }

  /* ---------- Smooth Scroll for Anchor Links ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

});