/* ============================================================
   DOCK ORADEA — script.js
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- NAVBAR: scroll behaviour ---- */
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- NAVBAR: mobile toggle ---- */
  const navToggle = document.getElementById('navToggle');
  const navLinks  = document.getElementById('navLinks');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.classList.toggle('open', isOpen);
      navToggle.setAttribute('aria-expanded', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });
    // Close on link click
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
    // Close on outside click
    document.addEventListener('click', e => {
      if (!navbar.contains(e.target)) {
        navLinks.classList.remove('open');
        navToggle.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
  }

  /* ---- SLIDESHOW ---- */
  const slideshow = document.getElementById('slideshow');
  if (slideshow) {
    const slides   = slideshow.querySelectorAll('.slide');
    const dotsEl   = document.getElementById('slideDots');
    const prevBtn  = document.getElementById('slidePrev');
    const nextBtn  = document.getElementById('slideNext');
    let current    = 0;
    let timer      = null;

    // Build dots
    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = 'dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `Slide ${i + 1}`);
      dot.addEventListener('click', () => goTo(i));
      dotsEl.appendChild(dot);
    });

    const dots = dotsEl.querySelectorAll('.dot');

    function goTo(index) {
      slides[current].classList.remove('active');
      dots[current].classList.remove('active');
      current = (index + slides.length) % slides.length;
      slides[current].classList.add('active');
      dots[current].classList.add('active');
      resetTimer();
    }

    function resetTimer() {
      clearInterval(timer);
      timer = setInterval(() => goTo(current + 1), 5000);
    }

    prevBtn.addEventListener('click', () => goTo(current - 1));
    nextBtn.addEventListener('click', () => goTo(current + 1));

    // Swipe support
    let touchStartX = 0;
    slideshow.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
    slideshow.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 40) goTo(dx < 0 ? current + 1 : current - 1);
    });

    resetTimer();
  }

  /* ---- MENU TABS ---- */
  const tabs   = document.querySelectorAll('.menu-tab');
  const panels = document.querySelectorAll('.menu-panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.menu;
      tabs.forEach(t  => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      const panel = document.getElementById('menu-' + target);
      if (panel) panel.classList.add('active');
      // scroll tabs into view on mobile
      tab.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    });
  });

  /* ---- COLLAPSIBLE CATEGORIES ---- */
  function initCategories() {
    const toggles = document.querySelectorAll('.category-toggle');
    toggles.forEach(toggle => {
      const category = toggle.closest('.menu-category');
      const items    = category.querySelector('.category-items');
      const note     = category.querySelector('.category-note');

      toggle.addEventListener('click', () => {
        const isOpen = category.classList.toggle('open');
        if (isOpen) {
          items.style.maxHeight = items.scrollHeight + 'px';
        } else {
          items.style.maxHeight = '0';
        }
      });
    });
  }
  initCategories();

  // Re-measure on window resize for open categories
  window.addEventListener('resize', () => {
    document.querySelectorAll('.menu-category.open .category-items').forEach(items => {
      items.style.maxHeight = 'none';
      const h = items.scrollHeight;
      items.style.maxHeight = h + 'px';
    });
  }, { passive: true });

  /* ---- SCROLL REVEAL ---- */
  const revealEls = document.querySelectorAll(
    '.story-text, .story-images, .philosophy-content, .slide-info, .events-text, .events-img, .testimonial-inner'
  );

  revealEls.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => observer.observe(el));

});
