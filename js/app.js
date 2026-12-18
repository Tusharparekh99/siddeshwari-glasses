/* ==========================================================================
   APEX GLASS & ALUMINIUM - MAIN APPLICATION CONTROLLER, ROUTER & PRESENTER BAR
   ========================================================================== */

(function (global) {
  const SCREENS = [
    { group: 'Public Website (Screens 1–10)', items: [
      { label: '1. Desktop Home Page', route: 'home', viewport: 'desktop' },
      { label: '2. Mobile Home Page (390px)', route: 'home', viewport: 'mobile' },
      { label: '3. Product Catalogue', route: 'products' },
      { label: '4. Product Details Page', route: 'product-detail', params: { id: 'PRD-G02' } },
      { label: '5. Our Previous Work / Gallery', route: 'projects' },
      { label: '6. Project Category Filters', route: 'projects', presetFilter: 'Glass Work' },
      { label: '7. Individual Project Details', route: 'project-detail', params: { id: 'PRJ-001' } },
      { label: '8. About Us', route: 'about' },
      { label: '9. Contact Us', route: 'contact' }
    ]},
    { group: 'Admin & CRM Portal (Screens 11–32)', items: [
      { label: '11. Admin Login', route: 'admin-login' },
      { label: '12. Admin Dashboard Overview', route: 'admin-dashboard' },
      { label: '13. Glass Price Calculator (Admin)', route: 'admin-glass-calculator' },
      { label: '14. Aluminium Price Calculator (Admin)', route: 'admin-aluminium-calculator' },
      { label: '15. Combined Quotation Generator', route: 'admin-quotation-edit' },
      { label: '16. Invoice Preview (A4)', route: 'invoice-preview', params: { id: 'INV-2026-001' } },
      { label: '17. Product Management', route: 'admin-products' },
      { label: '18. Add/Edit Product Form', route: 'admin-product-form' },
      { label: '19. Project Portfolio Management', route: 'admin-projects' },
      { label: '20. Add New Project (Multi-Image)', route: 'admin-project-form' },
      { label: '21. Category & Subcategory Mgmt', route: 'admin-categories' },
      { label: '22. Customer Registration Form', route: 'admin-customer-new' },
      { label: '23. All Customers Listing', route: 'admin-customers' },
      { label: '24. Individual Customer Profile', route: 'admin-customer', params: { id: 'CUST-0001' }, tab: 'overview' },
      { label: '25. Customer Complete History', route: 'admin-customer', params: { id: 'CUST-0001' }, tab: 'overview' },
      { label: '26. Customer Quote & Invoice History', route: 'admin-customer', params: { id: 'CUST-0001' }, tab: 'quotations' },
      { label: '27. Customer Project & Payment History', route: 'admin-customer', params: { id: 'CUST-0001' }, tab: 'projects' },
      { label: '28. Quotation Management', route: 'admin-quotations' },
      { label: '29. Invoice Management', route: 'admin-invoices' },
      { label: '30. Payment Management', route: 'admin-payments' },
      { label: '31. Pricing Management', route: 'admin-pricing' },
      { label: '32. Admin Settings', route: 'admin-settings' }
    ]}
  ];

  const state = ApexData.loadState();

  const ui = {
    route: 'home',
    params: {},
    viewport: 'desktop', // 'desktop' | 'tablet' | 'mobile'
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
      width: '6',
      height: '4',
      unit: 'Feet',
      quantity: '4',
      additionalCharges: '0',
      discount: '0',
      editingIndex: null
    },
    glassCalcItems: [],
    aluCalcDraft: {
      productId: 'PRD-A01',
      sectionType: '1.5mm Wall (2-Track)',
      length: '12',
      unit: 'Feet',
      quantity: '4',
      additionalCharges: '0',
      discount: '0',
      editingIndex: null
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

  function renderProtoBar() {
    const isAdmin = ui.route.startsWith('admin-') || ['invoice-preview', 'glass-calculator', 'aluminium-calculator', 'quotation-generator'].includes(ui.route);
    return `
      <div class="proto-bar no-print">
        <div class="proto-bar-left">
          <span class="proto-badge">Interactive UI/UX Prototype</span>
          <label for="proto-screen-jump" style="color:#9AA5B4">Jump to Screen:</label>
          <select id="proto-screen-jump" class="proto-select" onchange="ApexApp.jumpToScreen(this.value)">
            <option value="">-- Select Any of 32 Screens --</option>
            ${SCREENS.map((grp, gIdx) => `
              <optgroup label="${ApexUI.esc(grp.group)}">
                ${grp.items.map((it, iIdx) => `
                  <option value="${gIdx}:${iIdx}" ${it.route === ui.route ? 'selected' : ''}>${ApexUI.esc(it.label)}</option>
                `).join('')}
              </optgroup>
            `).join('')}
          </select>
        </div>

        <div class="proto-bar-right">
          <div class="proto-viewport-group" title="Simulate Responsive Layouts">
            <button class="proto-btn ${ui.viewport === 'desktop' ? 'active' : ''}" onclick="ApexApp.setViewport('desktop')">Desktop</button>
            <button class="proto-btn ${ui.viewport === 'tablet' ? 'active' : ''}" onclick="ApexApp.setViewport('tablet')">Tablet</button>
            <button class="proto-btn ${ui.viewport === 'mobile' ? 'active' : ''}" onclick="ApexApp.setViewport('mobile')">Mobile</button>
          </div>
          <button class="proto-btn ${!isAdmin ? 'active' : ''}" onclick="ApexApp.navigate('home')">Public Site</button>
          <button class="proto-btn ${isAdmin ? 'active' : ''}" onclick="ApexApp.navigate('admin-dashboard')">Admin Dashboard</button>
          <button class="proto-btn" onclick="ApexApp.playOpeningAnimation()" title="Replay Glass Curtain Opening Animation">Replay Intro</button>
          <button class="proto-btn" onclick="ApexApp.resetDemoData()" title="Reset demo records">Reset Demo</button>
        </div>
      </div>
    `;
  }

  function jumpToScreen(val) {
    if (!val) return;
    const [gIdx, iIdx] = val.split(':').map(Number);
    const item = SCREENS[gIdx] && SCREENS[gIdx].items[iIdx];
    if (!item) return;

    if (item.viewport) setViewport(item.viewport, false);
    if (item.presetFilter) ui.projectFilters.mainCategory = item.presetFilter;
    if (item.tab) ui.customerProfileTab = item.tab;
    if (item.route === 'admin-product-form' && !ui.productFormDraft) {
      ApexAdmin.openProductForm(null);
      return;
    }
    if (item.route === 'admin-project-form' && !ui.projectFormDraft) {
      ApexAdmin.openProjectForm(null);
      return;
    }
    if (item.route === 'admin-customer-new' && !ui.customerFormDraft) {
      ApexAdmin.openCustomerRegForm(null);
      return;
    }
    navigate(item.route, item.params || {});
  }

  function setViewport(mode, rerender = true) {
    ui.viewport = mode;
    document.body.classList.remove('preview-desktop', 'preview-tablet', 'preview-mobile');
    document.body.classList.add(`preview-${mode}`);
    if (rerender) render();
  }

  function navigate(route, params = {}) {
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

    const barEl = document.getElementById('proto-bar-root');
    if (barEl) barEl.innerHTML = renderProtoBar();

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
        if (selStart != null && typeof nextEl.setSelectionRange === 'function') {
          try { nextEl.setSelectionRange(selStart, selEnd); } catch (e) {}
        }
      }
    }
  }

  function renderInternal(root) {

    const r = ui.route;
    const p = ui.params || {};

    // Admin routes
    if (r === 'admin-login') {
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
    if (!isHashChange) setupClickRipples();
    render();
    ui.animateAdminEnter = false;
    ui.animatePublicEnter = false;
    if (!isHashChange) playOpeningAnimation();
  }

  global.ApexApp = {
    state,
    ui,
    navigate,
    setViewport,
    jumpToScreen,
    playOpeningAnimation,
    resetDemoData,
    render
  };

  window.addEventListener('DOMContentLoaded', () => initFromHash(false));
  window.addEventListener('hashchange', () => initFromHash(true));
})(window);
