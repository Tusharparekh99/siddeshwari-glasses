/* ==========================================================================
   SIDDESHWARI GLASS & ALUMINIUM - MAIN APPLICATION CONTROLLER, ROUTER & PRESENTER BAR
   ========================================================================== */

(function (global) {
  const THEME_KEY = 'siddeshwari_theme';
  const state = ApexData.loadState();

  function getSavedTheme() {
    try {
      return localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light';
    } catch (e) {
      return 'light';
    }
  }

  function applyTheme(theme) {
    const mode = theme === 'dark' ? 'dark' : 'light';
    if (document.documentElement && document.documentElement.setAttribute) {
      document.documentElement.setAttribute('data-theme', mode);
    }
    try { localStorage.setItem(THEME_KEY, mode); } catch (e) {}
    return mode;
  }

  function toggleTheme() {
    const next = ui.theme === 'dark' ? 'light' : 'dark';
    ui.theme = applyTheme(next);
    const isDark = ui.theme === 'dark';
    document.querySelectorAll('.theme-3d-btn').forEach((btn) => {
      btn.classList.toggle('is-dark', isDark);
      btn.classList.toggle('is-light', !isDark);
      btn.setAttribute('aria-checked', isDark ? 'true' : 'false');
      btn.setAttribute('title', `Switch to ${isDark ? 'Light' : 'Dark'} Mode`);
    });
  }

  function getThemeButtonLabel() {
    return ui.theme === 'dark' ? 'Light' : 'Dark';
  }

  const ui = {
    route: 'home',
    params: {},
    theme: getSavedTheme(),
    adminSidebarOpen: false,
    animateAdminEnter: true,
    animatePublicEnter: true,
    catalogFilters: { search: '', mainCategory: '', subcategory: '', thickness: '', size: '', sort: 'recent' },
    selectedProductThickness: {},
    projectFilters: { search: '', mainCategory: '', subcategory: '', projectType: '' },
    projectGalleryIndex: {},
    contactSubject: '',
    glassCalcDraft: {
      productId: 'PRD-G02',
      thickness: '8mm',
      width: '0',
      height: '0',
      unit: 'Feet',
      quantity: '0',
      additionalCharges: '0',
      discount: '0',
      editingIndex: null,
      touched: {},
      submitted: false
    },
    glassCalcItems: [],
    aluCalcDraft: {
      productId: 'PRD-A01',
      sectionType: '1.5mm Wall (2-Track)',
      length: '0',
      unit: 'Feet',
      quantity: '0',
      additionalCharges: '0',
      discount: '0',
      editingIndex: null,
      touched: {},
      submitted: false
    },
    aluCalcItems: [],
    quotationDraft: {
      editingId: null,
      quotationNumber: 'QT-2026-004',
      customerId: 'CUST-0001',
      date: new Date().toISOString().slice(0, 10),
      validUntil: '',
      status: 'Draft',
      items: [
        {
          id: 'QI-DEMO-1',
          productId: 'PRD-G02',
          category: 'Glass Products',
          name: 'Toughened Glass 8mm',
          description: '8mm (6×4 ft × 2 pcs)',
          thickness: '8mm',
          width: 6,
          height: 4,
          length: 0,
          unit: 'Feet',
          quantity: 2,
          measureQty: 48,
          measureUnit: 'sq. ft.',
          autoPrice: 180,
          unitPrice: 180,
          isOverridden: false,
          total: 8640
        },
        {
          id: 'QI-DEMO-2',
          productId: 'PRD-A01',
          category: 'Aluminium Sections',
          name: 'Aluminium Sliding Section',
          description: '1.5mm Wall (2-Track) (12 ft × 3 bars)',
          thickness: '1.5mm Wall (2-Track)',
          width: 0,
          height: 0,
          length: 12,
          unit: 'Feet',
          quantity: 3,
          measureQty: 36,
          measureUnit: 'running ft.',
          autoPrice: 180,
          unitPrice: 180,
          isOverridden: false,
          total: 6480
        }
      ],
      labourCharges: state.settings.defaultLabourCharge,
      installationCharges: state.settings.defaultInstallationCharge,
      transportationCharges: state.settings.defaultTransportCharge,
      otherCharges: 0,
      discount: 500,
      gstPercent: state.settings.defaultGstPercent
    },
    quotCustomerSearch: '',
    customerFilters: { search: '', type: '', sort: 'recent', page: 1 },
    customerProfileTab: 'overview',
    customerFormDraft: null,
    productFormDraft: null,
    projectFormDraft: null,
    adminProductSearch: '',
    adminProductCat: '',
    adminProjectSearch: '',
    adminQuotFilters: { search: '', status: '', customerId: '', date: '' },
    adminInvFilters: { search: '', status: '', customerId: '' }
  };

  const historyStack = [];

  function navigate(route, params = {}, pushHistory = true) {
    if (pushHistory && ui.route && (ui.route !== route || JSON.stringify(ui.params) !== JSON.stringify(params))) {
      historyStack.push({ route: ui.route, params: Object.assign({}, ui.params) });
      if (historyStack.length > 30) historyStack.shift();
    }
    ui.route = route;
    ui.params = params;
    ui.animateAdminEnter = true;
    ui.animatePublicEnter = true;
    const hash = params.id ? `#${route}/${params.id}` : `#${route}`;
    if (window.location.hash !== hash) {
      try {
        history.replaceState(null, '', hash);
      } catch (e) {
        window.location.hash = hash;
      }
    }
    render();
    ui.animateAdminEnter = false;
    ui.animatePublicEnter = false;
    const shell = document.getElementById('app-viewport-shell');
    if (shell) shell.scrollTop = 0;
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function goBack(fallbackRoute) {
    if (historyStack.length > 0) {
      const prev = historyStack.pop();
      navigate(prev.route, prev.params || {}, false);
      return;
    }
    const defaultTarget = fallbackRoute || (ui.route.startsWith('admin-') ? 'admin-dashboard' : 'home');
    navigate(defaultTarget, {}, false);
  }

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function setupScrollTopButton() {
    const updateBtn = () => {
      const btn = document.getElementById('scroll-top-btn');
      if (!btn) return;
      btn.classList.toggle('visible', window.scrollY > 200);
    };
    window.addEventListener('scroll', updateBtn, { passive: true });
    updateBtn();
  }

  function resetDemoData() {
    ApexApp.state = ApexData.resetState();
    ApexUI.showToast('All demo products, projects, customers, and invoices restored to defaults.', 'success');
    render();
  }

  function render() {
    const active = document.activeElement;
    const focusKey = active && active.getAttribute ? active.getAttribute('data-focus-id') : null;
    const selStart = active && typeof active.selectionStart === 'number' ? active.selectionStart : null;
    const selEnd = active && typeof active.selectionEnd === 'number' ? active.selectionEnd : null;

    const root = document.getElementById('app-viewport-shell');
    if (!root) return;

    const isAdminRoute = ui.route.startsWith('admin-') || ['invoice-preview', 'glass-calculator', 'aluminium-calculator', 'quotation-generator'].includes(ui.route);
    document.body.classList.toggle('admin-mode', isAdminRoute);
    renderInternal(root);
    setupScrollReveals();

    if (focusKey) {
      const nextEl = root.querySelector(`[data-focus-id="${focusKey}"]`);
      if (nextEl) {
        nextEl.focus({ preventScroll: true });
        if (nextEl.type !== 'number' && selStart != null && typeof nextEl.setSelectionRange === 'function') {
          try { nextEl.setSelectionRange(selStart, selEnd); } catch (e) {}
        }
      }
    }
  }

  function renderInternal(root) {

    const r = ui.route;
    const p = ui.params || {};

    const isAdminRoute = r.startsWith('admin-') || ['invoice-preview', 'glass-calculator', 'aluminium-calculator', 'quotation-generator'].includes(r);
    if (isAdminRoute && r !== 'admin-login' && !ApexApp.state.settings.adminLoggedIn) {
      ui.pendingAdminRoute = { route: r, params: p };
      root.innerHTML = ApexAdmin.renderAdminLogin();
      return;
    }

    // Admin routes
    if (r === 'admin-login') {
      if (ApexApp.state.settings.adminLoggedIn) {
        root.innerHTML = ApexAdmin.renderAdminDashboard();
        return;
      }
      root.innerHTML = ApexAdmin.renderAdminLogin();
      return;
    }
    if (r === 'admin-dashboard') {
      root.innerHTML = ApexAdmin.renderAdminDashboard();
      return;
    }
    if (r === 'admin-products') {
      root.innerHTML = ApexAdmin.renderAdminProducts();
      return;
    }
    if (r === 'admin-product-form') {
      root.innerHTML = ApexAdmin.renderAdminProductForm();
      return;
    }
    if (r === 'admin-projects') {
      root.innerHTML = ApexAdmin.renderAdminProjects();
      return;
    }
    if (r === 'admin-project-form') {
      root.innerHTML = ApexAdmin.renderAdminProjectForm();
      return;
    }
    if (r === 'admin-categories') {
      root.innerHTML = ApexAdmin.renderAdminCategories();
      return;
    }
    if (r === 'admin-customers') {
      root.innerHTML = ApexAdmin.renderAdminCustomers();
      return;
    }
    if (r === 'admin-customer-new') {
      root.innerHTML = ApexAdmin.renderAdminCustomerNew();
      return;
    }
    if (r === 'admin-customer') {
      root.innerHTML = ApexAdmin.renderCustomerProfile(p.id || 'CUST-0001');
      return;
    }
    if (r === 'admin-quotations') {
      root.innerHTML = ApexAdmin.renderAdminQuotations();
      return;
    }
    if (r === 'admin-quotation-edit' || r === 'quotation-generator') {
      root.innerHTML = ApexAdmin.renderAdminShell('admin-quotation-edit', 'Combined Quotation Generator', ApexQuote.renderCombinedQuotationGenerator(true));
      return;
    }
    if (r === 'admin-glass-calculator' || r === 'glass-calculator') {
      root.innerHTML = ApexAdmin.renderAdminShell('admin-glass-calculator', 'Glass Price Calculator', ApexPublic.renderGlassCalculator(true));
      return;
    }
    if (r === 'admin-aluminium-calculator' || r === 'aluminium-calculator') {
      root.innerHTML = ApexAdmin.renderAdminShell('admin-aluminium-calculator', 'Aluminium Price Calculator', ApexPublic.renderAluminiumCalculator(true));
      return;
    }
    if (r === 'invoice-preview') {
      root.innerHTML = ApexAdmin.renderAdminShell('admin-invoices', 'Invoice Preview (A4)', ApexQuote.renderInvoicePreview(p.id || 'INV-2026-001'));
      return;
    }
    if (r === 'admin-invoices') {
      root.innerHTML = ApexAdmin.renderAdminInvoices();
      return;
    }
    if (r === 'admin-payments') {
      root.innerHTML = ApexAdmin.renderAdminPayments();
      return;
    }
    if (r === 'admin-pricing') {
      root.innerHTML = ApexAdmin.renderAdminPricing();
      return;
    }
    if (r === 'admin-settings') {
      root.innerHTML = ApexAdmin.renderAdminSettings();
      return;
    }
    if (r === 'admin-guide') {
      root.innerHTML = ApexAdmin.renderAdminGuide();
      return;
    }

    // Public Website Routes
    let pageHtml = '';
    switch (r) {
      case 'products': pageHtml = ApexPublic.renderProductsCatalogue(); break;
      case 'product-detail': pageHtml = ApexPublic.renderProductDetail(p.id); break;
      case 'projects': pageHtml = ApexPublic.renderProjectsGallery(); break;
      case 'project-detail': pageHtml = ApexPublic.renderProjectDetail(p.id); break;
      case 'about': pageHtml = ApexPublic.renderAbout(); break;
      case 'contact': pageHtml = ApexPublic.renderContact(); break;
      case 'home':
      default:
        pageHtml = ApexPublic.renderHome();
        break;
    }

    root.innerHTML = ApexPublic.renderPublicHeader(r) + `<main class="${ui.animatePublicEnter ? 'public-page-enter' : ''}">${pageHtml}</main>` + ApexPublic.renderPublicFooter();
  }

  function playOpeningAnimation() {
    const curtain = document.getElementById('opening-curtain');
    if (!curtain) return;
    curtain.classList.remove('hidden', 'opening');
    // Restart progress & glint animations cleanly
    const fill = curtain.querySelector('.curtain-progress-fill');
    if (fill) {
      fill.style.animation = 'none';
      void fill.offsetWidth;
      fill.style.animation = '';
    }
    setTimeout(() => {
      curtain.classList.add('opening');
      setTimeout(() => {
        curtain.classList.add('hidden');
      }, 950);
    }, 850);
  }

  function setupScrollReveals() {
    const els = document.querySelectorAll('[data-reveal]');
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('revealed'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
    els.forEach((el) => io.observe(el));
  }

  function setupClickRipples() {
    document.addEventListener('pointerdown', (e) => {
      const target = e.target.closest('.btn, .nav-link, .tab-btn, .bento-tile, .card-hover');
      if (!target || target.disabled) return;
      const rect = target.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const ripple = document.createElement('span');
      ripple.className = 'click-ripple';
      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
      target.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  }

  // Prevent leading zeros (e.g. typing 12 into default 0 gives "12", not "012")
  function setupNumberInputNormalization() {
    document.addEventListener('focusin', (e) => {
      const el = e.target;
      if (el && el.tagName === 'INPUT' && el.type === 'number' && el.value === '0' && !el.readOnly) {
        try { el.select(); } catch (err) {}
      }
    }, true);
    document.addEventListener('input', (e) => {
      const el = e.target;
      if (el && el.tagName === 'INPUT' && el.type === 'number' && /^0+\d/.test(el.value)) {
        el.value = el.value.replace(/^0+(?=\d)/, '');
      }
    }, true);
  }

  function initFromHash(isHashChange = false) {
    const raw = (window.location.hash || '').replace(/^#/, '');
    if (raw) {
      const [route, id] = raw.split('/');
      if (route) {
        ui.route = route;
        ui.params = id ? { id } : {};
      }
    }
    ui.animateAdminEnter = true;
    ui.animatePublicEnter = true;
    if (!isHashChange) {
      applyTheme(ui.theme);
      setupClickRipples();
      setupScrollTopButton();
      setupNumberInputNormalization();
    }
    render();
    ui.animateAdminEnter = false;
    ui.animatePublicEnter = false;
    if (!isHashChange) playOpeningAnimation();
  }

  global.ApexApp = {
    state,
    ui,
    navigate,
    goBack,
    scrollToTop,
    toggleTheme,
    getThemeButtonLabel,
    applyTheme,
    playOpeningAnimation,
    resetDemoData,
    render
  };

  window.addEventListener('DOMContentLoaded', () => initFromHash(false));
  window.addEventListener('hashchange', () => initFromHash(true));
})(window);
