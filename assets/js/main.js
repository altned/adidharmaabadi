/* ==========================================================================
   PT. ADI DHARMA ABADI — Interactive UI Logic (main.js)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  // 1. Dynamic Year
  document.querySelectorAll('.js-year').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // 2. Sticky Header Elevation
  const header = document.querySelector('.site-header');
  if (header) {
    const syncHeader = function () {
      header.classList.toggle('scrolled', window.scrollY > 12);
    };
    syncHeader();
    window.addEventListener('scroll', syncHeader, { passive: true });
  }

  // 3. Mobile Menu Drawer
  const navToggle = document.getElementById('mobile-menu-toggle');
  const navMenu = document.getElementById('primary-nav-links');
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      const isOpen = navMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navMenu.classList.contains('open')) {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // 4. Reveal on Scroll
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealItems.length) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    revealItems.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealItems.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  // 5. Generic Accessible Tabs (SOP Viewer & Digital Showcase)
  document.querySelectorAll('[data-tabs]').forEach(function (tabRoot) {
    const buttons = tabRoot.querySelectorAll('[data-tab-target]');
    const panels = tabRoot.querySelectorAll('[data-tab-panel]');

    function activateTab(targetId) {
      buttons.forEach(function (btn) {
        const active = btn.getAttribute('data-tab-target') === targetId;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-selected', String(active));
      });
      panels.forEach(function (panel) {
        const active = panel.getAttribute('data-tab-panel') === targetId;
        panel.classList.toggle('active', active);
      });
    }

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        activateTab(btn.getAttribute('data-tab-target'));
      });
    });

    // Support URL hash activation (e.g. layanan.html#sop-cleaning)
    const hash = window.location.hash.replace('#', '');
    if (hash) {
      const matchingBtn = tabRoot.querySelector('[data-tab-target="' + hash + '"]');
      if (matchingBtn) {
        activateTab(hash);
      }
    }
  });

  // 6. Portfolio & Gallery Filter + Live Search
  document.querySelectorAll('[data-filter-root]').forEach(function (root) {
    const filterButtons = root.querySelectorAll('[data-filter]');
    const items = root.querySelectorAll('[data-category]');
    const searchInput = root.querySelector('[data-search-input]');
    const emptyState = root.querySelector('[data-empty-state]');
    let currentCategory = 'all';
    let currentQuery = '';

    function applyFilter() {
      let visibleCount = 0;
      items.forEach(function (item) {
        const cat = item.getAttribute('data-category') || '';
        const text = (item.textContent || '').toLowerCase();
        const matchCat = currentCategory === 'all' || cat === currentCategory;
        const matchSearch = !currentQuery || text.indexOf(currentQuery) !== -1;
        const show = matchCat && matchSearch;
        item.style.display = show ? '' : 'none';
        if (show) visibleCount++;
      });
      if (emptyState) {
        emptyState.style.display = visibleCount === 0 ? 'block' : 'none';
      }
    }

    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        currentCategory = btn.getAttribute('data-filter') || 'all';
        filterButtons.forEach(function (b) {
          b.classList.toggle('active', b === btn);
        });
        applyFilter();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', function (e) {
        currentQuery = (e.target.value || '').trim().toLowerCase();
        applyFilter();
      });
    }
  });

  // 7. Lightbox Modal for Certificates, App Screens, Team & Client Photos
  let lightbox = document.getElementById('global-lightbox');
  if (!lightbox) {
    lightbox = document.createElement('div');
    lightbox.id = 'global-lightbox';
    lightbox.className = 'lightbox-backdrop';
    lightbox.setAttribute('role', 'dialog');
    lightbox.setAttribute('aria-modal', 'true');
    lightbox.setAttribute('aria-label', 'Pratinjau Gambar');
    lightbox.innerHTML =
      '<button type="button" class="lightbox-close" aria-label="Tutup pratinjau">&times;</button>' +
      '<div class="lightbox-dialog">' +
      '  <img src="" alt="" id="global-lightbox-img">' +
      '  <p class="lightbox-caption" id="global-lightbox-caption"></p>' +
      '</div>';
    document.body.appendChild(lightbox);
  }

  const lbImg = document.getElementById('global-lightbox-img');
  const lbCaption = document.getElementById('global-lightbox-caption');
  const lbClose = lightbox.querySelector('.lightbox-close');

  function openLightbox(src, caption) {
    if (!src) return;
    lbImg.src = src;
    lbImg.alt = caption || 'Dokumentasi PT. Adi Dharma Abadi';
    lbCaption.textContent = caption || '';
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-lightbox-src]').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      const src = trigger.getAttribute('data-lightbox-src');
      const caption = trigger.getAttribute('data-lightbox-caption') || '';
      openLightbox(src, caption);
    });
    trigger.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(
          trigger.getAttribute('data-lightbox-src'),
          trigger.getAttribute('data-lightbox-caption') || ''
        );
      }
    });
  });

  lbClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
      closeLightbox();
    }
  });
});
