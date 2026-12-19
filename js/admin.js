/* ==========================================================================
   SIDDESHWARI GLASS & ALUMINIUM - ADMIN DASHBOARD & CRM MODULES (SCREENS 14-32)
   ========================================================================== */

(function (global) {
  const {
    esc, getEffectivePrice, showToast, openModal, closeModal, openLightbox,
    openPdfDownloadDemo, openWhatsAppShareDemo, statusBadge, logoSVG
  } = global.ApexUI;
  const { IMG, computeDocumentTotals, getInvoicePaymentSummary, getCustomerStats, formatINR, saveState } = global.ApexData;

  function renderAdminShell(activeRoute, pageTitle, contentHtml) {
    const s = ApexApp.state.settings;
    const navItems = [
      { id: 'admin-dashboard', label: 'Dashboard' },
      { id: 'admin-glass-calculator', label: 'Glass Calculator' },
      { id: 'admin-aluminium-calculator', label: 'Aluminium Calculator' },
      { id: 'admin-quotation-edit', label: 'Quotation Generator' },
      { id: 'admin-quotations', label: 'Quotations' },
      { id: 'admin-invoices', label: 'Invoices' },
      { id: 'admin-payments', label: 'Payments' },
      { id: 'admin-customers', label: 'Customer Management' },
      { id: 'admin-products', label: 'Product Management' },
      { id: 'admin-projects', label: 'Project Portfolio' },
      { id: 'admin-pricing', label: 'Pricing Management' },
      { id: 'admin-categories', label: 'Category Management' },
      { id: 'admin-settings', label: 'Settings' },
      { id: 'admin-guide', label: 'Step-by-Step Guide' }
    ];

    return `
      <div class="admin-shell">
        <div class="admin-sidebar-backdrop no-print ${ApexApp.ui.adminSidebarOpen ? 'open' : ''}" onclick="ApexApp.ui.adminSidebarOpen = false; ApexApp.render();"></div>
        <aside class="admin-sidebar no-print ${ApexApp.ui.adminSidebarOpen ? 'open' : ''}" id="admin-sidebar">
          <div class="admin-sidebar-brand">
            <div class="flex-gap" style="cursor:pointer" onclick="ApexApp.navigate('home')">
              ${logoSVG(true)}
              <div>
                <div style="font-weight:800;color:#fff;font-size:0.98rem">${esc(s.companyName)}</div>
                <div class="text-xs" style="color:#93C5FD">Admin &amp; CRM Portal</div>
              </div>
            </div>
          </div>
          <nav class="admin-nav-list">
            ${navItems.map((item) => {
              const isActive = activeRoute === item.id ||
                (item.id === 'admin-customers' && (activeRoute === 'admin-customer' || activeRoute === 'admin-customer-new')) ||
                (item.id === 'admin-products' && activeRoute === 'admin-product-form') ||
                (item.id === 'admin-projects' && activeRoute === 'admin-project-form');
              return `
              <button class="admin-nav-item ${isActive ? 'active' : ''}"
                onclick="ApexApp.ui.adminSidebarOpen = false; ApexApp.navigate('${item.id}')">
                <span>${item.label}</span>
              </button>
            `;
            }).join('')}
            <div style="border-top:1px solid rgba(255,255,255,0.1);margin:10px 0"></div>
            <button class="admin-nav-item" onclick="ApexApp.navigate('home')">
              <span>&larr; View Public Website</span>
            </button>
            <button class="admin-nav-item" onclick="ApexAdmin.logoutAdmin()">
              <span>Logout</span>
            </button>
          </nav>
        </aside>

        <div class="admin-main">
          <header class="admin-topbar no-print">
            <div class="flex-gap">
              <button class="btn btn-outline btn-sm admin-mobile-toggle" onclick="ApexApp.ui.adminSidebarOpen = !ApexApp.ui.adminSidebarOpen; ApexApp.render();">Menu</button>
              <button class="btn btn-outline btn-sm" onclick="ApexApp.goBack('${activeRoute === 'admin-dashboard' ? 'home' : 'admin-dashboard'}')">&larr; Back</button>
              <div>
                <div class="admin-topbar-title" style="font-weight:800;font-size:1.1rem;color:var(--navy-900)">${esc(pageTitle)}</div>
                <div class="text-xs text-muted">Role: <strong>Business Owner (Admin)</strong></div>
              </div>
            </div>
            <div class="flex-gap">
              ${ApexUI.themeToggleBtn()}
              <button class="btn btn-outline btn-sm" onclick="ApexApp.navigate('home')">Public Site</button>
              <button class="btn btn-outline btn-sm" onclick="ApexApp.navigate('admin-customer-new')">+ New Customer</button>
              <button class="btn btn-primary btn-sm" onclick="ApexQuote.resetQuotationDraft(); ApexApp.navigate('admin-quotation-edit')">+ New Quotation</button>
            </div>
          </header>

          <main class="admin-content ${ApexApp.ui.animateAdminEnter ? 'admin-page-enter' : ''}">
            ${contentHtml}
          </main>
        </div>
      </div>
    `;
  }

  // =========================================================================
  // SCREEN 14: ADMIN LOGIN
  // =========================================================================
  function renderAdminLogin() {
    const s = ApexApp.state.settings;
    return `
      <section class="section" style="min-height:100vh;display:flex;align-items:center;justify-content:center;background:var(--navy-900)">
        <div class="card" style="width:100%;max-width:460px">
          <div class="card-body" style="padding:32px">
            <div class="flex-between mb-16">
              <div class="flex-gap">
                ${logoSVG(false)}
                <div>
                  <div style="font-weight:800;font-size:1.15rem">${esc(s.companyName)}</div>
                  <div class="text-xs text-muted">Authorized Admin Portal</div>
                </div>
              </div>
              ${ApexUI.themeToggleBtn()}
            </div>
            <h1 style="font-size:1.35rem;font-weight:700;margin-bottom:6px">Admin Sign In</h1>
            <p class="text-sm text-muted mb-20">Only the authorized Admin can sign in using their registered Mobile Number or Email and Password.</p>

            <div id="login-error-box" class="demo-banner mb-16" style="display:none;background:var(--danger-bg);border-color:var(--danger-border);border-left-color:var(--danger);color:var(--danger)"></div>

            <form onsubmit="ApexAdmin.loginAdmin(event)">
              <div class="form-group mb-12">
                <label class="form-label">Admin Mobile No or Email <span class="req">*</span></label>
                <input class="form-control" id="login-identifier" required autocomplete="username" placeholder="Enter registered Mobile No or Email">
              </div>
              <div class="form-group mb-16">
                <label class="form-label">Password <span class="req">*</span></label>
                <div class="flex-gap">
                  <input type="password" class="form-control" id="login-password" style="flex:1" required autocomplete="current-password" placeholder="Enter Admin password">
                  <button type="button" class="btn btn-outline btn-sm" id="toggle-pwd-btn" onclick="ApexAdmin.toggleLoginPassword()">Show</button>
                </div>
              </div>
              <button type="submit" class="btn btn-primary btn-lg" style="width:100%">Sign In to Admin Portal</button>
            </form>

            <button class="btn btn-outline btn-sm mt-16" style="width:100%" onclick="ApexApp.navigate('home')">&larr; Back to Public Website</button>
          </div>
        </div>
      </section>
    `;
  }

  function toggleLoginPassword() {
    const inp = document.getElementById('login-password');
    const btn = document.getElementById('toggle-pwd-btn');
    if (!inp) return;
    const isPwd = inp.type === 'password';
    inp.type = isPwd ? 'text' : 'password';
    if (btn) btn.textContent = isPwd ? 'Hide' : 'Show';
  }

  function loginAdmin(e) {
    e.preventDefault();
    const identifier = (document.getElementById('login-identifier').value || '').trim();
    const password = document.getElementById('login-password').value || '';
    const creds = ApexApp.state.settings.adminCredentials || { mobile: '9537272718', email: 'tusharparekh222@gmail.com', password: 'Tushar@4262' };

    const cleanInputMobile = identifier.replace(/\D/g, '').slice(-10);
    const cleanAdminMobile = String(creds.mobile || '').replace(/\D/g, '').slice(-10);
    const isEmailMatch = identifier.toLowerCase() === String(creds.email || '').toLowerCase();
    const isMobileMatch = cleanInputMobile.length === 10 && cleanInputMobile === cleanAdminMobile;
    const isPasswordMatch = password === creds.password;

    if ((!isEmailMatch && !isMobileMatch) || !isPasswordMatch) {
      const errBox = document.getElementById('login-error-box');
      if (errBox) {
        errBox.style.display = 'flex';
        errBox.textContent = 'Access denied: Invalid Admin Mobile No / Email or Password. Only authorized Admin can log in.';
      }
      showToast('Invalid Admin credentials.', 'error');
      return;
    }

    ApexApp.state.settings.currentRole = 'owner';
    ApexApp.state.settings.adminLoggedIn = true;
    saveState(ApexApp.state);
    showToast('Welcome Admin! Signed in successfully.', 'success');

    const pending = ApexApp.ui.pendingAdminRoute;
    ApexApp.ui.pendingAdminRoute = null;
    if (pending && pending.route && pending.route !== 'admin-login') {
      ApexApp.navigate(pending.route, pending.params || {});
    } else {
      ApexApp.navigate('admin-dashboard');
    }
  }

  function logoutAdmin() {
    ApexApp.state.settings.adminLoggedIn = false;
    ApexApp.ui.pendingAdminRoute = null;
    saveState(ApexApp.state);
    showToast('Logged out of Admin Portal.', 'info');
    ApexApp.navigate('admin-login');
  }

  // =========================================================================
  // SCREEN 15: ADMIN DASHBOARD OVERVIEW
  // =========================================================================
  function renderAdminDashboard() {
    const state = ApexApp.state;
    const totalOutstanding = state.invoices.reduce((sum, inv) => sum + getInvoicePaymentSummary(state, inv).balance, 0);
    const completedProjects = state.projects.filter((p) => p.status === 'Completed').length;
    const pendingProjects = state.projects.filter((p) => p.status !== 'Completed').length;

    // Quotation status breakdown
    const qCounts = ['Draft', 'Sent', 'Accepted', 'Converted to Invoice', 'Rejected'].map((st) => ({
      label: st,
      count: state.quotations.filter((q) => q.status === st).length
    }));

    // Customer type breakdown
    const cTypes = ['Residential Customer', 'Commercial Customer', 'Contractor', 'Dealer', 'Builder'].map((t) => ({
      label: t,
      count: state.customers.filter((c) => c.type === t).length
    }));

    // Monthly Sales SVG chart (illustrative demo series + real invoice sum)
    const months = [
      { m: 'Jul', v: 42000 },
      { m: 'Aug', v: 68000 },
      { m: 'Sep', v: 54000 },
      { m: 'Oct', v: 81000 },
      { m: 'Nov', v: 74000 },
      { m: 'Dec', v: state.invoices.reduce((s, i) => s + computeDocumentTotals(i).grandTotal, 0) }
    ];
    const maxV = Math.max(...months.map((x) => x.v), 10000);

    const html = `
      <div class="grid-4 mb-24">
        <div class="stat-card" style="cursor:pointer" onclick="ApexApp.navigate('admin-products')"><span class="stat-label">Total Products</span><span class="stat-value tabular-nums">${state.products.length}</span></div>
        <div class="stat-card" style="cursor:pointer" onclick="ApexApp.navigate('admin-quotations')"><span class="stat-label">Total Quotations</span><span class="stat-value tabular-nums">${state.quotations.length}</span></div>
        <div class="stat-card" style="cursor:pointer" onclick="ApexApp.navigate('admin-invoices')"><span class="stat-label">Total Invoices</span><span class="stat-value tabular-nums">${state.invoices.length}</span></div>
        <div class="stat-card" style="cursor:pointer" onclick="ApexApp.navigate('admin-customers')"><span class="stat-label">Registered Customers</span><span class="stat-value tabular-nums">${state.customers.length}</span></div>
        <div class="stat-card" style="cursor:pointer" onclick="ApexApp.navigate('admin-projects')"><span class="stat-label">Completed Projects</span><span class="stat-value tabular-nums" style="color:var(--success)">${completedProjects}</span></div>
        <div class="stat-card" style="cursor:pointer" onclick="ApexApp.navigate('admin-projects')"><span class="stat-label">Pending Projects</span><span class="stat-value tabular-nums" style="color:var(--warning)">${pendingProjects}</span></div>
        <div class="stat-card" style="grid-column:span 2;cursor:pointer" onclick="ApexApp.navigate('admin-payments')"><span class="stat-label">Total Outstanding Payments</span><span class="stat-value tabular-nums" style="color:var(--danger)">${formatINR(totalOutstanding)}</span></div>
      </div>

      <div class="grid-2 mb-24">
        <div class="card">
          <div class="card-header"><span class="card-title">Sales Overview (Illustrative Monthly Billing)</span><span class="badge badge-silver">INR</span></div>
          <div class="card-body">
            <svg viewBox="0 0 460 195" style="width:100%;height:auto">
              <line class="chart-grid-line" x1="16" y1="148" x2="444" y2="148" stroke="#CBD5E1" stroke-width="1"/>
              <line class="chart-grid-line" x1="16" y1="106" x2="444" y2="106" stroke="#E2E8F0" stroke-width="1" stroke-dasharray="3 3"/>
              <line class="chart-grid-line" x1="16" y1="64" x2="444" y2="64" stroke="#E2E8F0" stroke-width="1" stroke-dasharray="3 3"/>
              ${months.map((item, idx) => {
                const barH = Math.max(12, Math.round((item.v / maxV) * 120));
                const x = 24 + idx * 72;
                const y = 148 - barH;
                const barDelay = (idx * 0.09).toFixed(2);
                const valDelay = (0.45 + idx * 0.09).toFixed(2);
                return `
                  <rect class="chart-bar-rect ${idx === months.length - 1 ? 'chart-bar-curr' : 'chart-bar-prev'}" style="animation-delay:${barDelay}s" x="${x}" y="${y}" width="40" height="${barH}" rx="5" fill="${idx === months.length - 1 ? '#1D5B9B' : '#0F2744'}"></rect>
                  <text class="chart-axis-label" x="${x + 20}" y="168" text-anchor="middle" font-size="11" fill="#6B7787">${item.m}</text>
                  <text class="chart-bar-val" style="animation-delay:${valDelay}s" x="${x + 20}" y="${y - 7}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1E242B">₹${Math.round(item.v / 1000)}k</text>
                `;
              }).join('')}
            </svg>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><span class="card-title">Quotation &amp; Customer Statistics</span></div>
          <div class="card-body">
            <div class="text-xs fw-700 text-muted mb-8">QUOTATION PIPELINE</div>
            ${qCounts.map((q) => `
              <div class="flex-between text-sm mb-8">
                <span>${esc(q.label)}</span>
                <span class="badge badge-navy tabular-nums">${q.count}</span>
              </div>
            `).join('')}
            <div class="text-xs fw-700 text-muted mt-16 mb-8">CUSTOMER DISTRIBUTION</div>
            <div class="flex-gap">
              ${cTypes.map((c) => `<span class="badge badge-silver">${esc(c.label)}: ${c.count}</span>`).join('')}
            </div>
          </div>
        </div>
      </div>

      <div class="grid-2 mb-24">
        <div class="card">
          <div class="card-header">
            <span class="card-title">Recent Quotations</span>
            <button class="btn btn-outline btn-sm" onclick="ApexApp.navigate('admin-quotations')">View All</button>
          </div>
          <div class="table-wrap" style="border:none;border-radius:0">
            <table class="data-table">
              <thead><tr><th>Quote #</th><th>Customer</th><th>Amount</th><th>Status</th></tr></thead>
              <tbody>
                ${state.quotations.slice(0, 5).map((q) => {
                  const c = state.customers.find((cu) => cu.id === q.customerId);
                  return `<tr style="cursor:pointer" onclick="ApexQuote.loadQuotationIntoDraft('${esc(q.id)}')">
                    <td><strong>${esc(q.quotationNumber)}</strong><div class="text-xs text-muted">${esc(q.date)}</div></td>
                    <td>${esc(c ? c.name : q.customerId)}</td>
                    <td class="tabular-nums fw-600">${formatINR(computeDocumentTotals(q).grandTotal)}</td>
                    <td>${statusBadge(q.status)}</td>
                  </tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <span class="card-title">Recent Invoices &amp; Payments</span>
            <button class="btn btn-outline btn-sm" onclick="ApexApp.navigate('admin-invoices')">View All</button>
          </div>
          <div class="table-wrap" style="border:none;border-radius:0">
            <table class="data-table">
              <thead><tr><th>Invoice #</th><th>Customer</th><th>Total</th><th>Status</th></tr></thead>
              <tbody>
                ${state.invoices.slice(0, 5).map((inv) => {
                  const c = state.customers.find((cu) => cu.id === inv.customerId);
                  const ps = getInvoicePaymentSummary(state, inv);
                  return `<tr style="cursor:pointer" onclick="ApexApp.navigate('invoice-preview', { id: '${esc(inv.id)}' })">
                    <td><strong>${esc(inv.invoiceNumber)}</strong><div class="text-xs text-muted">${esc(inv.date)}</div></td>
                    <td>${esc(c ? c.name : inv.customerId)}</td>
                    <td class="tabular-nums fw-600">${formatINR(ps.grandTotal)}</td>
                    <td>${statusBadge(ps.status)}</td>
                  </tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="grid-3">
        <div class="card">
          <div class="card-header"><span class="card-title">Recently Registered Customers</span></div>
          <div class="card-body">
            ${state.customers.slice(0, 4).map((c) => `
              <div class="flex-between mb-12" style="padding-bottom:8px;border-bottom:1px solid var(--silver-200);cursor:pointer" onclick="ApexApp.navigate('admin-customer', { id: '${esc(c.id)}' })">
                <div><div class="fw-600 text-sm">${esc(c.name)}</div><div class="text-xs text-muted">${esc(c.id)} • ${esc(c.city)}</div></div>
                <span class="badge badge-silver">${esc(c.type)}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="card">
          <div class="card-header"><span class="card-title">Recently Completed Projects</span></div>
          <div class="card-body">
            ${state.projects.filter((p) => p.status === 'Completed').slice(0, 4).map((p) => `
              <div class="flex-between mb-12" style="padding-bottom:8px;border-bottom:1px solid var(--silver-200)">
                <div><div class="fw-600 text-sm">${esc(p.name)}</div><div class="text-xs text-muted">${esc(p.mainCategory)} • ${esc(p.completionDate)}</div></div>
                ${statusBadge(p.published ? 'Published' : 'Unpublished')}
              </div>
            `).join('')}
          </div>
        </div>

        <div class="card">
          <div class="card-header"><span class="card-title">Recent Payments</span></div>
          <div class="card-body">
            ${state.payments.slice(0, 4).map((pay) => {
              const c = state.customers.find((cu) => cu.id === pay.customerId);
              return `
                <div class="flex-between mb-12" style="padding-bottom:8px;border-bottom:1px solid var(--silver-200)">
                  <div><div class="fw-600 text-sm">${esc(c ? c.name : pay.customerId)}</div><div class="text-xs text-muted">${esc(pay.method)} • ${esc(pay.date)}</div></div>
                  <strong class="tabular-nums text-sm" style="color:var(--success)">${formatINR(pay.amount)}</strong>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;

    return renderAdminShell('admin-dashboard', 'Dashboard Overview', html);
  }

  // =========================================================================
  // SCREENS 16 & 17: PRODUCT MANAGEMENT & ADD/EDIT FORM
  // =========================================================================
  function renderAdminProducts() {
    const state = ApexApp.state;
    const search = (ApexApp.ui.adminProductSearch || '').toLowerCase();
    const cat = ApexApp.ui.adminProductCat || '';
    const list = state.products.filter((p) => {
      if (cat && p.mainCategory !== cat) return false;
      if (search && !`${p.name} ${p.code} ${p.subcategory}`.toLowerCase().includes(search)) return false;
      return true;
    });

    const html = `
      <div class="flex-between mb-16">
        <div class="flex-gap">
          <input data-focus-id="adm-prd-search" class="form-control" style="width:240px" placeholder="Search product or code..." value="${esc(ApexApp.ui.adminProductSearch || '')}"
            oninput="ApexApp.ui.adminProductSearch = this.value; ApexApp.render();">
          <select class="form-control" style="width:200px" onchange="ApexApp.ui.adminProductCat = this.value; ApexApp.render();">
            <option value="">All Categories</option>
            ${Object.keys(state.productCategories).map((c) => `<option value="${esc(c)}" ${cat === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}
          </select>
          <button class="btn btn-outline btn-sm" onclick="ApexAdmin.resetAdminProductFilters()">Reset</button>
        </div>
        <button class="btn btn-primary" onclick="ApexAdmin.openProductForm(null)">+ Add New Product</button>
      </div>

      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th>Thicknesses / Sizes</th>
              <th>Base Rate</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            ${list.map((p) => `
              <tr>
                <td>
                  <div class="flex-gap">
                    <img src="${esc(p.image)}" alt="${esc(p.name)}" style="width:46px;height:46px;object-fit:cover;border-radius:4px;border:1px solid var(--silver-200)">
                    <div>
                      <strong>${esc(p.name)}</strong>
                      <div class="text-xs text-muted">${esc(p.code)}</div>
                    </div>
                  </div>
                </td>
                <td><div>${esc(p.mainCategory)}</div><div class="text-xs text-muted">${esc(p.subcategory)}</div></td>
                <td class="text-xs">${(p.thicknesses || []).map((t) => `${esc(t.label)} (${formatINR(getEffectivePrice(t))})`).join('<br>')}</td>
                <td class="tabular-nums fw-700">${formatINR(p.price)} / ${esc(p.unit)}</td>
                <td>
                  <button class="btn btn-sm ${p.status === 'Active' ? 'badge-success' : 'badge-silver'}" onclick="ApexAdmin.toggleProductStatus('${esc(p.id)}')">
                    ${esc(p.status)}
                  </button>
                </td>
                <td>
                  <div class="flex-gap">
                    <button class="btn btn-outline btn-sm" onclick="ApexAdmin.openProductForm('${esc(p.id)}')">Edit</button>
                    <button class="btn btn-danger btn-sm" onclick="ApexAdmin.deleteProduct('${esc(p.id)}')">Delete</button>
                  </div>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
    return renderAdminShell('admin-products', 'Product Management (Catalogue)', html);
  }

  function openProductForm(productId) {
    if (productId) {
      const p = ApexApp.state.products.find((item) => item.id === productId);
      ApexApp.ui.productFormDraft = JSON.parse(JSON.stringify(p));
    } else {
      ApexApp.ui.productFormDraft = {
        id: null,
        code: `PRD-${Math.floor(100 + Math.random() * 899)}`,
        name: '',
        mainCategory: 'Glass Products',
        subcategory: ApexApp.state.productCategories['Glass Products'][0],
        description: '',
        image: IMG.glassProducts,
        thicknessesText: '5mm:80, 8mm:150, 10mm:195',
        sizesText: '6ft x 4ft, 8ft x 4ft, Custom Cut',
        unit: 'sq. ft.',
        price: 80,
        featured: true,
        status: 'Active'
      };
    }
    ApexApp.navigate('admin-product-form');
  }

  function renderAdminProductForm() {
    const state = ApexApp.state;
    const d = ApexApp.ui.productFormDraft || {};
    const mainCats = Object.keys(state.productCategories);
    const subCats = state.productCategories[d.mainCategory] || [];
    const thickText = d.thicknessesText != null
      ? d.thicknessesText
      : (d.thicknesses || []).map((t) => `${t.label}:${t.price}`).join(', ');
    const sizesText = d.sizesText != null ? d.sizesText : (d.sizes || []).join(', ');

    const html = `
      <div class="card">
        <div class="card-header">
          <span class="card-title">${d.id ? 'Edit Product: ' + esc(d.name) : 'Add New Product'}</span>
          <span class="badge badge-navy">Product images are stored separately from Project Portfolio</span>
        </div>
        <div class="card-body">
          <form onsubmit="ApexAdmin.saveProductForm(event)">
            <div class="form-grid">
              <div class="form-group">
                <label class="form-label">Product Name <span class="req">*</span></label>
                <input class="form-control" id="pf-name" required value="${esc(d.name || '')}" placeholder="E.g. Extra Clear Toughened Glass 10mm">
              </div>
              <div class="form-group">
                <label class="form-label">Product Code <span class="req">*</span></label>
                <input class="form-control" id="pf-code" required value="${esc(d.code || '')}">
              </div>
              <div class="form-group">
                <label class="form-label">Main Category</label>
                <select class="form-control" id="pf-maincat" onchange="ApexAdmin.onProductMainCatChange(this.value)">
                  ${mainCats.map((c) => `<option value="${esc(c)}" ${d.mainCategory === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">Subcategory</label>
                <select class="form-control" id="pf-subcat">
                  ${subCats.map((sc) => `<option value="${esc(sc)}" ${d.subcategory === sc ? 'selected' : ''}>${esc(sc)}</option>`).join('')}
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">Measurement Unit</label>
                <input class="form-control" id="pf-unit" readonly value="${d.mainCategory === 'Glass Products' ? 'sq. ft.' : 'running ft.'}">
                <span class="field-hint">Glass is priced per sq. ft.; Aluminium per running ft.</span>
              </div>
              <div class="form-group">
                <label class="form-label">Default Price (₹ per ${d.mainCategory === 'Glass Products' ? 'sq. ft.' : 'running ft.'})</label>
                <input type="number" min="1" class="form-control" id="pf-price" required value="${esc(d.price || 100)}">
              </div>
              <div class="form-group full">
                <label class="form-label">Available Thicknesses &amp; Rates (format: <code>label:price, label:price</code>)</label>
                <input class="form-control" id="pf-thicknesses" required value="${esc(thickText)}">
              </div>
              <div class="form-group full">
                <label class="form-label">Available Sizes (comma separated)</label>
                <input class="form-control" id="pf-sizes" value="${esc(sizesText)}">
              </div>
              <div class="form-group full">
                <label class="form-label">Product Description <span class="req">*</span></label>
                <textarea class="form-control" id="pf-desc" rows="3" required>${esc(d.description || '')}</textarea>
              </div>
              <div class="form-group">
                <label class="form-label">Upload Product Image (or pick sample)</label>
                <input type="file" accept="image/*" class="form-control" onchange="ApexAdmin.handleProductImageUpload(this)">
                <div class="flex-gap mt-8">
                  <button type="button" class="btn btn-outline btn-sm" onclick="ApexAdmin.setProductPresetImg('${IMG.glassProducts}')">Glass Sample</button>
                  <button type="button" class="btn btn-outline btn-sm" onclick="ApexAdmin.setProductPresetImg('${IMG.aluSections}')">Aluminium Sample</button>
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">Image Preview &amp; Status</label>
                <div class="flex-gap">
                  <img src="${esc(d.image || IMG.glassProducts)}" id="pf-preview-img" style="width:90px;height:66px;object-fit:cover;border-radius:6px;border:1px solid var(--silver-300)">
                  <select class="form-control" id="pf-status" style="width:auto">
                    <option value="Active" ${d.status === 'Active' ? 'selected' : ''}>Active (Public)</option>
                    <option value="Inactive" ${d.status === 'Inactive' ? 'selected' : ''}>Inactive (Hidden)</option>
                  </select>
                </div>
              </div>
            </div>
            <div class="flex-gap mt-24">
              <button type="submit" class="btn btn-primary btn-lg">Save Product to Catalogue</button>
              <button type="button" class="btn btn-outline" onclick="ApexApp.navigate('admin-products')">Cancel</button>
            </div>
          </form>
        </div>
      </div>
    `;
    return renderAdminShell('admin-products', d.id ? 'Edit Product' : 'Add New Product', html);
  }

  function onProductMainCatChange(val) {
    const d = ApexApp.ui.productFormDraft;
    d.mainCategory = val;
    d.subcategory = (ApexApp.state.productCategories[val] || [])[0] || '';
    d.unit = val === 'Glass Products' ? 'sq. ft.' : 'running ft.';
    ApexApp.render();
  }

  function handleProductImageUpload(input) {
    const file = input.files && input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      ApexApp.ui.productFormDraft.image = ev.target.result;
      const imgEl = document.getElementById('pf-preview-img');
      if (imgEl) imgEl.src = ev.target.result;
      showToast('Product image loaded.', 'success');
    };
    reader.readAsDataURL(file);
  }

  function setProductPresetImg(src) {
    ApexApp.ui.productFormDraft.image = src;
    const imgEl = document.getElementById('pf-preview-img');
    if (imgEl) imgEl.src = src;
  }

  function saveProductForm(e) {
    e.preventDefault();
    const d = ApexApp.ui.productFormDraft;
    const mainCategory = document.getElementById('pf-maincat').value;
    const thicknesses = document.getElementById('pf-thicknesses').value.split(',')
      .map((part) => part.trim()).filter(Boolean)
      .map((pair) => {
        const [label, pr] = pair.split(':').map((x) => x.trim());
        return { label: label || 'Standard', price: Number(pr || document.getElementById('pf-price').value || 100), overridePrice: null };
      });
    const sizes = document.getElementById('pf-sizes').value.split(',').map((s) => s.trim()).filter(Boolean);

    const record = {
      id: d.id || 'PRD-' + Date.now().toString().slice(-4),
      code: document.getElementById('pf-code').value.trim(),
      name: document.getElementById('pf-name').value.trim(),
      mainCategory,
      subcategory: document.getElementById('pf-subcat').value,
      description: document.getElementById('pf-desc').value.trim(),
      image: d.image || IMG.glassProducts,
      thicknesses: thicknesses.length ? thicknesses : [{ label: 'Standard', price: Number(document.getElementById('pf-price').value), overridePrice: null }],
      defaultThickness: thicknesses[0] ? thicknesses[0].label : 'Standard',
      sizes,
      unit: mainCategory === 'Glass Products' ? 'sq. ft.' : 'running ft.',
      price: Number(document.getElementById('pf-price').value),
      featured: true,
      status: document.getElementById('pf-status').value,
      createdAt: d.createdAt || new Date().toISOString().slice(0, 10),
      specs: d.specs || { 'Grade': 'Architectural Standard', 'Origin': 'India' }
    };

    const idx = ApexApp.state.products.findIndex((p) => p.id === record.id);
    if (idx >= 0) ApexApp.state.products[idx] = record;
    else ApexApp.state.products.unshift(record);

    saveState(ApexApp.state);
    showToast(`Product "${record.name}" saved and synced with Public Catalogue!`, 'success');
    ApexApp.navigate('admin-products');
  }

  function toggleProductStatus(id) {
    const p = ApexApp.state.products.find((pr) => pr.id === id);
    if (!p) return;
    p.status = p.status === 'Active' ? 'Inactive' : 'Active';
    saveState(ApexApp.state);
    showToast(`${p.name} marked ${p.status}.`, 'info');
    ApexApp.render();
  }

  function deleteProduct(id) {
    ApexApp.state.products = ApexApp.state.products.filter((p) => p.id !== id);
    saveState(ApexApp.state);
    showToast('Product deleted.', 'info');
    ApexApp.render();
  }

  // =========================================================================
  // SCREENS 18 & 19: PROJECT PORTFOLIO MANAGEMENT & MULTI-IMAGE UPLOAD
  // =========================================================================
  function renderAdminProjects() {
    const state = ApexApp.state;
    const search = (ApexApp.ui.adminProjectSearch || '').toLowerCase();
    const projects = state.projects
      .slice()
      .sort((a, b) => a.displayOrder - b.displayOrder)
      .filter((p) => !search || `${p.name} ${p.mainCategory} ${p.subcategory} ${p.location}`.toLowerCase().includes(search));

    const html = `
      <div class="flex-between mb-16">
        <div class="flex-gap">
          <input data-focus-id="adm-prj-search" class="form-control" style="width:260px" placeholder="Search portfolio projects..." value="${esc(ApexApp.ui.adminProjectSearch || '')}"
            oninput="ApexApp.ui.adminProjectSearch = this.value; ApexApp.render();">
          <button class="btn btn-outline btn-sm" onclick="ApexAdmin.resetAdminProjectFilters()">Reset</button>
          <button class="btn btn-outline" onclick="ApexApp.navigate('admin-categories')">Manage Project Categories</button>
        </div>
        <button class="btn btn-primary" onclick="ApexAdmin.openProjectForm(null)">+ Add New Project</button>
      </div>

      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Order</th>
              <th>Project</th>
              <th>Category</th>
              <th>Images</th>
              <th>Featured</th>
              <th>Publish Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            ${projects.map((p, idx) => {
              const img = (p.images && p.images[p.primaryImageIndex || 0]) || IMG.projOffice;
              return `
                <tr>
                  <td>
                    <div class="flex-gap">
                      <span class="tabular-nums fw-700">#${p.displayOrder}</span>
                      <button class="btn btn-outline btn-sm" ${idx === 0 ? 'disabled' : ''} onclick="ApexAdmin.moveProjectOrder('${esc(p.id)}', -1)">&uarr;</button>
                      <button class="btn btn-outline btn-sm" ${idx === projects.length - 1 ? 'disabled' : ''} onclick="ApexAdmin.moveProjectOrder('${esc(p.id)}', 1)">&darr;</button>
                    </div>
                  </td>
                  <td>
                    <div class="flex-gap">
                      <img src="${esc(img)}" style="width:56px;height:42px;object-fit:cover;border-radius:4px">
                      <div><strong>${esc(p.name)}</strong><div class="text-xs text-muted">${esc(p.projectType)} • ${esc(p.location || 'No location')}</div></div>
                    </div>
                  </td>
                  <td><div>${esc(p.mainCategory)}</div><div class="text-xs text-muted">${esc(p.subcategory)}</div></td>
                  <td><span class="badge badge-silver">${(p.images || []).length} photos</span></td>
                  <td>
                    <button class="btn btn-sm ${p.featured ? 'badge-navy' : 'badge-silver'}" onclick="ApexAdmin.toggleProjectFeatured('${esc(p.id)}')">
                      ${p.featured ? 'Featured' : 'Standard'}
                    </button>
                  </td>
                  <td>
                    <button class="btn btn-sm ${p.published ? 'badge-success' : 'badge-warning'}" onclick="ApexAdmin.toggleProjectPublished('${esc(p.id)}')">
                      ${p.published ? 'Published' : 'Unpublished'}
                    </button>
                  </td>
                  <td>
                    <div class="flex-gap">
                      <button class="btn btn-outline btn-sm" onclick="ApexAdmin.openProjectForm('${esc(p.id)}')">Edit</button>
                      <button class="btn btn-danger btn-sm" onclick="ApexAdmin.deleteProject('${esc(p.id)}')">Delete</button>
                    </div>
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    `;
    return renderAdminShell('admin-projects', 'Project Portfolio Management', html);
  }

  function openProjectForm(projectId, preselectedCustomerId = '') {
    if (projectId) {
      const p = ApexApp.state.projects.find((item) => item.id === projectId);
      ApexApp.ui.projectFormDraft = JSON.parse(JSON.stringify(p));
    } else {
      const firstCat = Object.keys(ApexApp.state.projectCategories)[0] || 'Glass Work';
      const firstSub = (ApexApp.state.projectCategories[firstCat] || [])[0] || '';
      ApexApp.ui.projectFormDraft = {
        id: null,
        code: `PRJ-2026-${String(ApexApp.state.projects.length + 1).padStart(2, '0')}`,
        name: '',
        mainCategory: firstCat,
        subcategory: firstSub,
        projectType: 'Commercial',
        description: '',
        location: '',
        completionDate: new Date().toISOString().slice(0, 10),
        images: [IMG.projOffice],
        primaryImageIndex: 0,
        featured: true,
        published: true,
        displayOrder: ApexApp.state.projects.length + 1,
        status: 'Completed',
        customerId: preselectedCustomerId || ''
      };
    }
    ApexApp.navigate('admin-project-form');
  }

  function renderAdminProjectForm() {
    const state = ApexApp.state;
    const d = ApexApp.ui.projectFormDraft || {};
    const mainCats = Object.keys(state.projectCategories);
    const subCats = state.projectCategories[d.mainCategory] || [];

    const html = `
      <div class="mb-16 flex-gap" style="justify-content:flex-end">
        <button class="btn btn-outline btn-sm" onclick="ApexApp.navigate('admin-categories')">+ Create New Category / Subcategory</button>
      </div>

      <div class="card">
        <div class="card-header">
          <span class="card-title">${d.id ? 'Edit Project: ' + esc(d.name) : 'Add New Project'}</span>
          <span class="badge badge-navy">Separate from Product Catalogue Images</span>
        </div>
        <div class="card-body">
          <form onsubmit="ApexAdmin.saveProjectForm(event)">
            <div class="form-grid">
              <div class="form-group">
                <label class="form-label">Project Name <span class="req">*</span></label>
                <input class="form-control" id="prj-name" required value="${esc(d.name || '')}" placeholder="E.g. Executive Toughened Glass Cabin">
              </div>
              <div class="form-group">
                <label class="form-label">Project Code <span class="req">*</span></label>
                <input class="form-control" id="prj-code" required value="${esc(d.code || '')}">
              </div>
              <div class="form-group">
                <label class="form-label">Main Category</label>
                <select class="form-control" id="prj-maincat" onchange="ApexAdmin.onProjectMainCatChange(this.value)">
                  ${mainCats.map((c) => `<option value="${esc(c)}" ${d.mainCategory === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">Subcategory</label>
                <select class="form-control" id="prj-subcat">
                  ${subCats.map((sc) => `<option value="${esc(sc)}" ${d.subcategory === sc ? 'selected' : ''}>${esc(sc)}</option>`).join('')}
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">Project Type</label>
                <select class="form-control" id="prj-type">
                  ${['Commercial', 'Residential', 'Industrial'].map((t) => `<option value="${t}" ${d.projectType === t ? 'selected' : ''}>${t}</option>`).join('')}
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">Project Status</label>
                <select class="form-control" id="prj-status">
                  ${['Completed', 'In Progress', 'Pending'].map((st) => `<option value="${st}" ${d.status === st ? 'selected' : ''}>${st}</option>`).join('')}
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">Project Location (Publicly Optional)</label>
                <input class="form-control" id="prj-loc" value="${esc(d.location || '')}" placeholder="E.g. Prahlad Nagar, Ahmedabad">
              </div>
              <div class="form-group">
                <label class="form-label">Completion Date</label>
                <input type="date" class="form-control" id="prj-date" value="${esc(d.completionDate || '')}">
              </div>
              <div class="form-group">
                <label class="form-label">Private CRM Customer Link (Never shown publicly)</label>
                <select class="form-control" id="prj-cust">
                  <option value="">-- No Customer Linked --</option>
                  ${state.customers.map((c) => `<option value="${esc(c.id)}" ${d.customerId === c.id ? 'selected' : ''}>${esc(c.id)} — ${esc(c.name)}</option>`).join('')}
                </select>
              </div>
              <div class="form-group" style="justify-content:center">
                <div class="flex-gap mt-12">
                  <label class="flex-gap" style="cursor:pointer"><input type="checkbox" id="prj-featured" ${d.featured ? 'checked' : ''}> <strong>Featured Project</strong></label>
                  <label class="flex-gap" style="cursor:pointer"><input type="checkbox" id="prj-published" ${d.published ? 'checked' : ''}> <strong>Publish on Public Website</strong></label>
                </div>
              </div>
              <div class="form-group full">
                <label class="form-label">Project Description <span class="req">*</span></label>
                <textarea class="form-control" id="prj-desc" rows="3" required placeholder="Describe glass thickness, aluminium system, and architectural details...">${esc(d.description || '')}</textarea>
              </div>

              <!-- MULTIPLE IMAGE UPLOAD INTERFACE -->
              <div class="form-group full">
                <label class="form-label">Project Images (Drag &amp; Drop, Multi-Select, Primary Selection)</label>
                <div class="dropzone" id="prj-dropzone"
                  onclick="document.getElementById('prj-file-input').click()"
                  ondragover="event.preventDefault(); this.classList.add('dragover')"
                  ondragleave="this.classList.remove('dragover')"
                  ondrop="ApexAdmin.handleProjectDrop(event)">
                  <div class="fw-700">Drag &amp; Drop Project Photos Here or Click to Browse</div>
                  <div class="text-xs text-muted mt-8">Supports multiple JPG/PNG selection • Instant client-side preview</div>
                  <input type="file" id="prj-file-input" multiple accept="image/*" style="display:none" onchange="ApexAdmin.handleProjectFiles(this.files)">
                </div>

                <div class="flex-gap mt-12">
                  <span class="text-xs text-muted">Quick Add Architectural Demo Photos:</span>
                  <button type="button" class="btn btn-outline btn-sm" onclick="ApexAdmin.addProjectSampleImg('${IMG.projOffice}')">+ Office Partition</button>
                  <button type="button" class="btn btn-outline btn-sm" onclick="ApexAdmin.addProjectSampleImg('${IMG.projSliding}')">+ Villa Sliders</button>
                  <button type="button" class="btn btn-outline btn-sm" onclick="ApexAdmin.addProjectSampleImg('${IMG.projShower}')">+ Shower Glass</button>
                </div>

                <div id="prj-upload-progress" style="display:none;margin-top:10px">
                  <div class="text-xs fw-600 mb-8">Uploading &amp; processing previews... 100%</div>
                  <div style="height:6px;background:var(--silver-200);border-radius:4px;overflow:hidden">
                    <div style="width:100%;height:100%;background:var(--blue-600)"></div>
                  </div>
                </div>

                <div class="upload-thumb-grid">
                  ${(d.images || []).map((img, idx) => `
                    <div class="upload-thumb-item">
                      <img src="${esc(img)}" alt="Project photo ${idx + 1}">
                      <div style="padding:6px;display:flex;justify-content:space-between;align-items:center;gap:4px">
                        <button type="button" class="btn btn-sm ${idx === (d.primaryImageIndex || 0) ? 'btn-primary' : 'btn-outline'}"
                          style="padding:2px 6px;font-size:11px"
                          onclick="ApexApp.ui.projectFormDraft.primaryImageIndex = ${idx}; ApexApp.render();">
                          ${idx === (d.primaryImageIndex || 0) ? 'Primary' : 'Set Primary'}
                        </button>
                        <button type="button" class="btn btn-danger btn-sm" style="padding:2px 6px;font-size:11px"
                          onclick="ApexAdmin.removeProjectDraftImg(${idx})">&times;</button>
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>

            <div class="flex-gap mt-24">
              <button type="submit" class="btn btn-primary btn-lg">Save Project</button>
              <button type="button" class="btn btn-outline" onclick="ApexApp.navigate('admin-projects')">Cancel</button>
            </div>
          </form>
        </div>
      </div>
    `;
    return renderAdminShell('admin-projects', d.id ? 'Edit Project' : 'Add New Project', html);
  }

  function onProjectMainCatChange(val) {
    const d = ApexApp.ui.projectFormDraft;
    d.mainCategory = val;
    d.subcategory = (ApexApp.state.projectCategories[val] || [])[0] || '';
    ApexApp.render();
  }

  function handleProjectDrop(e) {
    e.preventDefault();
    e.currentTarget.classList.remove('dragover');
    handleProjectFiles(e.dataTransfer.files);
  }

  function handleProjectFiles(files) {
    if (!files || !files.length) return;
    const prog = document.getElementById('prj-upload-progress');
    if (prog) prog.style.display = 'block';
    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        ApexApp.ui.projectFormDraft.images.push(ev.target.result);
        ApexApp.render();
      };
      reader.readAsDataURL(file);
    });
    showToast(`${files.length} image(s) added to project gallery.`, 'success');
  }

  function addProjectSampleImg(src) {
    ApexApp.ui.projectFormDraft.images.push(src);
    showToast('Sample architectural photo added.', 'info');
    ApexApp.render();
  }

  function removeProjectDraftImg(idx) {
    const d = ApexApp.ui.projectFormDraft;
    d.images.splice(idx, 1);
    if (d.primaryImageIndex >= d.images.length) d.primaryImageIndex = 0;
    ApexApp.render();
  }

  function saveProjectForm(e) {
    e.preventDefault();
    const d = ApexApp.ui.projectFormDraft;
    const record = {
      id: d.id || 'PRJ-' + Date.now().toString().slice(-4),
      code: document.getElementById('prj-code').value.trim(),
      name: document.getElementById('prj-name').value.trim(),
      mainCategory: document.getElementById('prj-maincat').value,
      subcategory: document.getElementById('prj-subcat').value,
      projectType: document.getElementById('prj-type').value,
      description: document.getElementById('prj-desc').value.trim(),
      location: document.getElementById('prj-loc').value.trim(),
      completionDate: document.getElementById('prj-date').value,
      images: d.images && d.images.length ? d.images : [IMG.projOffice],
      primaryImageIndex: d.primaryImageIndex || 0,
      featured: document.getElementById('prj-featured').checked,
      published: document.getElementById('prj-published').checked,
      displayOrder: d.displayOrder || (ApexApp.state.projects.length + 1),
      status: document.getElementById('prj-status').value,
      customerId: document.getElementById('prj-cust').value
    };

    const idx = ApexApp.state.projects.findIndex((p) => p.id === record.id);
    if (idx >= 0) ApexApp.state.projects[idx] = record;
    else ApexApp.state.projects.unshift(record);

    saveState(ApexApp.state);
    showToast(`Project "${record.name}" saved! ${record.published ? 'Now visible on Public Portfolio.' : 'Saved as Unpublished Draft.'}`, 'success');
    ApexApp.navigate('admin-projects');
  }

  function toggleProjectFeatured(id) {
    const p = ApexApp.state.projects.find((item) => item.id === id);
    if (!p) return;
    p.featured = !p.featured;
    saveState(ApexApp.state);
    ApexApp.render();
  }

  function toggleProjectPublished(id) {
    const p = ApexApp.state.projects.find((item) => item.id === id);
    if (!p) return;
    p.published = !p.published;
    saveState(ApexApp.state);
    showToast(`${p.name} is now ${p.published ? 'Published' : 'Unpublished'}.`, 'info');
    ApexApp.render();
  }

  function moveProjectOrder(id, delta) {
    const list = ApexApp.state.projects.slice().sort((a, b) => a.displayOrder - b.displayOrder);
    const idx = list.findIndex((p) => p.id === id);
    const target = idx + delta;
    if (idx < 0 || target < 0 || target >= list.length) return;
    const tmp = list[idx].displayOrder;
    list[idx].displayOrder = list[target].displayOrder;
    list[target].displayOrder = tmp;
    saveState(ApexApp.state);
    ApexApp.render();
  }

  function deleteProject(id) {
    ApexApp.state.projects = ApexApp.state.projects.filter((p) => p.id !== id);
    saveState(ApexApp.state);
    showToast('Project deleted.', 'info');
    ApexApp.render();
  }

  // =========================================================================
  // SCREEN 20: CATEGORY & SUBCATEGORY MANAGEMENT
  // =========================================================================
  function renderAdminCategories() {
    const state = ApexApp.state;
    const prjCats = Object.entries(state.projectCategories);
    const prdCats = Object.entries(state.productCategories);

    const html = `
      <div class="demo-banner mb-24">
        <span><strong>Dynamic Category Engine:</strong> Categories and subcategories created here immediately appear in Product Forms, Project Forms, and Public Website Filters without modifying application code.</span>
      </div>

      <div class="grid-2 mb-24">
        <div class="card">
          <div class="card-header"><span class="card-title">Add Project Main Category</span></div>
          <div class="card-body">
            <form class="flex-gap" onsubmit="ApexAdmin.addProjectMainCategory(event)">
              <input class="form-control" id="new-prj-maincat" required placeholder="E.g. Architectural Facade Work" style="flex:1">
              <button type="submit" class="btn btn-primary">Create Category</button>
            </form>
          </div>
        </div>
        <div class="card">
          <div class="card-header"><span class="card-title">Add Project Subcategory</span></div>
          <div class="card-body">
            <form class="flex-gap" onsubmit="ApexAdmin.addProjectSubcategory(event)">
              <select class="form-control" id="sub-target-maincat" style="width:180px">
                ${Object.keys(state.projectCategories).map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join('')}
              </select>
              <input class="form-control" id="new-prj-subcat" required placeholder="E.g. Toughened Glass Canopy" style="flex:1">
              <button type="submit" class="btn btn-accent">Add Subcategory</button>
            </form>
          </div>
        </div>
      </div>

      <div class="card mb-24">
        <div class="card-header"><span class="card-title">Project Portfolio Categories &amp; Subcategories</span></div>
        <div class="card-body">
          ${prjCats.map(([main, subs]) => `
            <div class="mb-16" style="padding-bottom:14px;border-bottom:1px solid var(--silver-200)">
              <div class="flex-between mb-8">
                <strong style="font-size:1rem">${esc(main)}</strong>
                <span class="badge badge-navy">${subs.length} subcategories</span>
              </div>
              <div class="flex-gap">
                ${subs.map((sc) => `
                  <span class="badge badge-silver">
                    ${esc(sc)}
                    <button style="background:none;border:none;cursor:pointer;margin-left:4px;color:var(--danger)" title="Remove"
                      onclick="ApexAdmin.removeProjectSubcategory('${esc(main)}', '${esc(sc)}')">&times;</button>
                  </span>
                `).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="card">
        <div class="card-header"><span class="card-title">Product Catalogue Subcategories</span></div>
        <div class="card-body">
          <form class="flex-gap mb-16" onsubmit="ApexAdmin.addProductSubcategory(event)">
            <select class="form-control" id="prd-sub-main" style="width:200px">
              ${Object.keys(state.productCategories).map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join('')}
            </select>
            <input class="form-control" id="new-prd-subcat" required placeholder="New Product Subcategory..." style="max-width:280px">
            <button type="submit" class="btn btn-primary btn-sm">Add Product Subcategory</button>
          </form>
          ${prdCats.map(([main, subs]) => `
            <div class="mb-12">
              <strong class="text-sm">${esc(main)}:</strong>
              <div class="flex-gap mt-8">
                ${subs.map((sc) => `<span class="badge badge-silver">${esc(sc)}</span>`).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
    return renderAdminShell('admin-categories', 'Category & Subcategory Management', html);
  }

  function addProjectMainCategory(e) {
    e.preventDefault();
    const val = document.getElementById('new-prj-maincat').value.trim();
    if (!val) return;
    if (!ApexApp.state.projectCategories[val]) {
      ApexApp.state.projectCategories[val] = [];
      saveState(ApexApp.state);
      showToast(`Created Project Category "${val}".`, 'success');
    }
    ApexApp.render();
  }

  function addProjectSubcategory(e) {
    e.preventDefault();
    const main = document.getElementById('sub-target-maincat').value;
    const sub = document.getElementById('new-prj-subcat').value.trim();
    if (!main || !sub) return;
    if (!ApexApp.state.projectCategories[main].includes(sub)) {
      ApexApp.state.projectCategories[main].push(sub);
      saveState(ApexApp.state);
      showToast(`Added "${sub}" under ${main}.`, 'success');
    }
    ApexApp.render();
  }

  function removeProjectSubcategory(main, sub) {
    ApexApp.state.projectCategories[main] = (ApexApp.state.projectCategories[main] || []).filter((s) => s !== sub);
    saveState(ApexApp.state);
    ApexApp.render();
  }

  function addProductSubcategory(e) {
    e.preventDefault();
    const main = document.getElementById('prd-sub-main').value;
    const sub = document.getElementById('new-prd-subcat').value.trim();
    if (main && sub && !ApexApp.state.productCategories[main].includes(sub)) {
      ApexApp.state.productCategories[main].push(sub);
      saveState(ApexApp.state);
      showToast(`Added product subcategory "${sub}".`, 'success');
    }
    ApexApp.render();
  }

  // =========================================================================
  // SCREENS 21-26: CUSTOMER MANAGEMENT, REGISTRATION & COMPLETE HISTORY
  // =========================================================================
  function renderAdminCustomers() {
    const state = ApexApp.state;
    const f = ApexApp.ui.customerFilters;
    const search = (f.search || '').toLowerCase();

    let list = state.customers.filter((c) => {
      if (f.type && c.type !== f.type) return false;
      if (search && !`${c.id} ${c.name} ${c.mobile} ${c.city}`.toLowerCase().includes(search)) return false;
      return true;
    });

    if (f.sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));
    else if (f.sort === 'value') list.sort((a, b) => getCustomerStats(state, b.id).totalBusinessValue - getCustomerStats(state, a.id).totalBusinessValue);
    else list.sort((a, b) => String(b.registrationDate).localeCompare(String(a.registrationDate)));

    const pageSize = 8;
    const page = f.page || 1;
    const totalPages = Math.max(1, Math.ceil(list.length / pageSize));
    const paged = list.slice((page - 1) * pageSize, page * pageSize);

    const html = `
      <div class="flex-between mb-16">
        <div class="flex-gap">
          <input data-focus-id="adm-cust-search" class="form-control" style="width:240px" placeholder="Search Name, Mobile, or CUST ID..." value="${esc(f.search)}"
            oninput="ApexApp.ui.customerFilters.search = this.value; ApexApp.ui.customerFilters.page = 1; ApexApp.render();">
          <select class="form-control" style="width:190px" onchange="ApexApp.ui.customerFilters.type = this.value; ApexApp.ui.customerFilters.page = 1; ApexApp.render();">
            <option value="">All Customer Types</option>
            ${['Residential Customer', 'Commercial Customer', 'Contractor', 'Dealer', 'Builder', 'Other'].map((t) => `
              <option value="${t}" ${f.type === t ? 'selected' : ''}>${t}</option>
            `).join('')}
          </select>
          <select class="form-control" style="width:170px" onchange="ApexApp.ui.customerFilters.sort = this.value; ApexApp.render();">
            <option value="recent" ${f.sort === 'recent' ? 'selected' : ''}>Newest First</option>
            <option value="name" ${f.sort === 'name' ? 'selected' : ''}>Name A–Z</option>
            <option value="value" ${f.sort === 'value' ? 'selected' : ''}>Highest Business Value</option>
          </select>
          <button class="btn btn-outline btn-sm" onclick="ApexAdmin.resetAdminCustomerFilters()">Reset</button>
        </div>
        <button class="btn btn-primary" onclick="ApexAdmin.openCustomerRegForm(null)">+ Add New Customer</button>
      </div>

      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Customer ID</th>
              <th>Customer Name</th>
              <th>Mobile</th>
              <th>Type</th>
              <th>Quotations</th>
              <th>Invoices</th>
              <th>Business Value</th>
              <th>Reg. Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            ${paged.map((c) => {
              const st = getCustomerStats(state, c.id);
              return `
                <tr>
                  <td><strong style="color:var(--navy-800)">${esc(c.id)}</strong></td>
                  <td>
                    <a style="font-weight:700;cursor:pointer;color:var(--blue-600)" onclick="ApexApp.navigate('admin-customer', { id: '${esc(c.id)}' })">${esc(c.name)}</a>
                    <div class="text-xs text-muted">${esc(c.city)}</div>
                  </td>
                  <td class="tabular-nums">${esc(c.mobile)}</td>
                  <td><span class="badge badge-silver">${esc(c.type)}</span></td>
                  <td class="tabular-nums">${st.totalQuotations}</td>
                  <td class="tabular-nums">${st.totalInvoices}</td>
                  <td class="tabular-nums fw-700">${formatINR(st.totalBusinessValue)}</td>
                  <td class="text-xs text-muted">${esc(c.registrationDate)}</td>
                  <td>
                    <div class="flex-gap">
                      <button class="btn btn-primary btn-sm" onclick="ApexApp.navigate('admin-customer', { id: '${esc(c.id)}' })">Profile &amp; History</button>
                      <button class="btn btn-outline btn-sm" onclick="ApexAdmin.openCustomerRegForm('${esc(c.id)}')">Edit</button>
                      <button class="btn btn-accent btn-sm" onclick="ApexAdmin.createQuotationForCustomer('${esc(c.id)}')">+ Quote</button>
                    </div>
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>

      <div class="flex-between mt-16">
        <span class="text-xs text-muted">Showing ${paged.length} of ${list.length} customer(s)</span>
        <div class="flex-gap">
          <button class="btn btn-outline btn-sm" ${page <= 1 ? 'disabled' : ''} onclick="ApexApp.ui.customerFilters.page--; ApexApp.render();">Prev</button>
          <span class="text-xs fw-600">Page ${page} / ${totalPages}</span>
          <button class="btn btn-outline btn-sm" ${page >= totalPages ? 'disabled' : ''} onclick="ApexApp.ui.customerFilters.page++; ApexApp.render();">Next</button>
        </div>
      </div>
    `;
    return renderAdminShell('admin-customers', 'All Customers (CRM)', html);
  }

  function openCustomerRegForm(customerId) {
    if (customerId) {
      const c = ApexApp.state.customers.find((cu) => cu.id === customerId);
      ApexApp.ui.customerFormDraft = JSON.parse(JSON.stringify(c));
    } else {
      const nextNum = ApexApp.state.customers.length + 1;
      ApexApp.ui.customerFormDraft = {
        editing: false,
        id: `CUST-${String(nextNum).padStart(4, '0')}`,
        name: '',
        mobile: '',
        whatsapp: '',
        email: '',
        address: '',
        city: 'Ahmedabad',
        state: 'Gujarat',
        pincode: '',
        type: 'Residential Customer',
        registrationDate: new Date().toISOString().slice(0, 10),
        initialNote: ''
      };
    }
    ApexApp.navigate('admin-customer-new');
  }

  function renderAdminCustomerNew() {
    const d = ApexApp.ui.customerFormDraft || {
      id: `CUST-${String(ApexApp.state.customers.length + 1).padStart(4, '0')}`,
      registrationDate: new Date().toISOString().slice(0, 10),
      type: 'Residential Customer',
      city: 'Ahmedabad',
      state: 'Gujarat'
    };
    const isEdit = Boolean(d.status);

    const html = `
      <div class="card">
        <div class="card-header">
          <span class="card-title">${isEdit ? 'Edit Customer: ' + esc(d.name) : 'Register New Customer'}</span>
          <span class="badge badge-navy">Duplicate Mobile Check Enabled</span>
        </div>
        <div class="card-body">
          <form onsubmit="ApexAdmin.saveCustomerForm(event)">
            <div class="form-grid">
              <div class="form-group">
                <label class="form-label">Customer ID (Auto-Generated)</label>
                <input class="form-control" id="cf-id" readonly value="${esc(d.id)}">
              </div>
              <div class="form-group">
                <label class="form-label">Customer Type <span class="req">*</span></label>
                <select class="form-control" id="cf-type">
                  ${['Residential Customer', 'Commercial Customer', 'Contractor', 'Dealer', 'Builder', 'Other'].map((t) => `
                    <option value="${t}" ${d.type === t ? 'selected' : ''}>${t}</option>
                  `).join('')}
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">Customer Name <span class="req">*</span></label>
                <input class="form-control" id="cf-name" required value="${esc(d.name || '')}" placeholder="Full Name or Firm Name">
              </div>
              <div class="form-group">
                <label class="form-label">Mobile Number <span class="req">*</span></label>
                <input class="form-control" id="cf-mobile" required value="${esc(d.mobile || '')}" placeholder="10-digit mobile number"
                  oninput="ApexAdmin.checkDuplicateMobile(this.value, '${esc(isEdit ? d.id : '')}')">
                <div id="cf-dup-warning" class="field-error" style="display:none"></div>
              </div>
              <div class="form-group">
                <label class="form-label">WhatsApp Number (Optional)</label>
                <input class="form-control" id="cf-wa" value="${esc(d.whatsapp || '')}" placeholder="Leave blank if same as Mobile">
              </div>
              <div class="form-group">
                <label class="form-label">Email Address (Optional)</label>
                <input type="email" class="form-control" id="cf-email" value="${esc(d.email || '')}">
              </div>
              <div class="form-group full">
                <label class="form-label">Full Address <span class="req">*</span></label>
                <input class="form-control" id="cf-address" required value="${esc(d.address || '')}">
              </div>
              <div class="form-group">
                <label class="form-label">City <span class="req">*</span></label>
                <input class="form-control" id="cf-city" required value="${esc(d.city || 'Ahmedabad')}">
              </div>
              <div class="form-group">
                <label class="form-label">State</label>
                <input class="form-control" id="cf-state" value="${esc(d.state || 'Gujarat')}">
              </div>
              <div class="form-group">
                <label class="form-label">PIN Code</label>
                <input class="form-control" id="cf-pin" value="${esc(d.pincode || '')}">
              </div>
              <div class="form-group">
                <label class="form-label">Registration Date</label>
                <input type="date" class="form-control" id="cf-date" value="${esc(d.registrationDate)}">
              </div>
              ${!isEdit ? `
                <div class="form-group full">
                  <label class="form-label">Additional Notes</label>
                  <textarea class="form-control" id="cf-note" rows="2" placeholder="Initial requirements, site location notes..."></textarea>
                </div>
              ` : ''}
            </div>
            <div class="flex-gap mt-24">
              <button type="submit" class="btn btn-primary btn-lg">${isEdit ? 'Save Customer Changes' : 'Register Customer'}</button>
              <button type="button" class="btn btn-outline" onclick="ApexApp.navigate('admin-customers')">Cancel</button>
            </div>
          </form>
        </div>
      </div>
    `;
    return renderAdminShell('admin-customers', isEdit ? 'Edit Customer' : 'Customer Registration', html);
  }

  function checkDuplicateMobile(mobile, currentId) {
    const clean = mobile.replace(/\D/g, '');
    const warn = document.getElementById('cf-dup-warning');
    if (!warn || clean.length < 7) {
      if (warn) warn.style.display = 'none';
      return null;
    }
    const dup = ApexApp.state.customers.find((c) => c.id !== currentId && c.mobile.replace(/\D/g, '') === clean);
    if (dup) {
      warn.style.display = 'block';
      warn.innerHTML = `Duplicate Warning: This mobile belongs to <strong>${esc(dup.name)} (${esc(dup.id)})</strong>.`;
      return dup;
    }
    warn.style.display = 'none';
    return null;
  }

  function saveCustomerForm(e) {
    e.preventDefault();
    const id = document.getElementById('cf-id').value;
    const mobile = document.getElementById('cf-mobile').value.trim();
    const existingIdx = ApexApp.state.customers.findIndex((c) => c.id === id);
    const dup = checkDuplicateMobile(mobile, existingIdx >= 0 ? id : '');
    if (dup) {
      showToast(`Duplicate blocked! Mobile belongs to ${dup.name} (${dup.id}).`, 'error');
      return;
    }

    const noteText = document.getElementById('cf-note') ? document.getElementById('cf-note').value.trim() : '';
    const oldNotes = existingIdx >= 0 ? (ApexApp.state.customers[existingIdx].notes || []) : [];
    if (noteText) {
      oldNotes.unshift({ id: 'N-' + Date.now(), date: new Date().toISOString().slice(0, 10), author: 'Owner', text: noteText });
    }

    const record = {
      id,
      name: document.getElementById('cf-name').value.trim(),
      mobile,
      whatsapp: document.getElementById('cf-wa').value.trim() || mobile,
      email: document.getElementById('cf-email').value.trim(),
      address: document.getElementById('cf-address').value.trim(),
      city: document.getElementById('cf-city').value.trim(),
      state: document.getElementById('cf-state').value.trim(),
      pincode: document.getElementById('cf-pin').value.trim(),
      type: document.getElementById('cf-type').value,
      registrationDate: document.getElementById('cf-date').value,
      status: 'Active',
      notes: oldNotes
    };

    if (existingIdx >= 0) ApexApp.state.customers[existingIdx] = record;
    else ApexApp.state.customers.unshift(record);

    saveState(ApexApp.state);
    showToast(`Customer ${record.name} (${record.id}) saved!`, 'success');
    ApexApp.navigate('admin-customer', { id: record.id });
  }

  function createQuotationForCustomer(customerId) {
    ApexQuote.resetQuotationDraft();
    ApexApp.ui.quotationDraft.customerId = customerId;
    ApexApp.navigate('admin-quotation-edit');
  }

  // INDIVIDUAL CUSTOMER PROFILE & 6 TABS (SCREENS 23-26)
  function renderCustomerProfile(customerId) {
    const state = ApexApp.state;
    const c = state.customers.find((cu) => cu.id === customerId) || state.customers[0];
    if (!c) return renderAdminShell('admin-customers', 'Customer Not Found', '<div class="card"><div class="card-body">No customer found.</div></div>');

    const stats = getCustomerStats(state, c.id);
    const quotes = state.quotations.filter((q) => q.customerId === c.id);
    const invoices = state.invoices.filter((i) => i.customerId === c.id);
    const projects = state.projects.filter((p) => p.customerId === c.id);
    const payments = state.payments.filter((p) => p.customerId === c.id);
    const tab = ApexApp.ui.customerProfileTab || 'overview';

    // Unified chronological timeline for Overview tab
    const timeline = [
      ...quotes.map((q) => ({ date: q.date, kind: 'Quotation', ref: q.quotationNumber, detail: `${q.items.length} item(s) • ${formatINR(computeDocumentTotals(q).grandTotal)}`, status: q.status })),
      ...invoices.map((i) => {
        const ps = getInvoicePaymentSummary(state, i);
        return { date: i.date, kind: 'Invoice', ref: i.invoiceNumber, detail: `${formatINR(ps.grandTotal)} • Balance ${formatINR(ps.balance)}`, status: ps.status };
      }),
      ...payments.map((p) => ({ date: p.date, kind: 'Payment', ref: p.method, detail: `${formatINR(p.amount)} against ${p.invoiceId}`, status: 'Paid' })),
      ...projects.map((p) => ({ date: p.completionDate || '—', kind: 'Project', ref: p.name, detail: `${p.mainCategory} / ${p.subcategory}`, status: p.status }))
    ].sort((a, b) => String(b.date).localeCompare(String(a.date)));

    let tabBody = '';
    if (tab === 'overview') {
      tabBody = `
        <div class="card">
          <div class="card-header"><span class="card-title">Complete Chronological Customer History</span></div>
          <div class="table-wrap" style="border:none;border-radius:0">
            <table class="data-table">
              <thead><tr><th>Date</th><th>Activity</th><th>Reference</th><th>Details</th><th>Status</th></tr></thead>
              <tbody>
                ${timeline.length ? timeline.map((ev) => `
                  <tr>
                    <td class="text-xs text-muted">${esc(ev.date)}</td>
                    <td><span class="badge badge-navy">${esc(ev.kind)}</span></td>
                    <td><strong>${esc(ev.ref)}</strong></td>
                    <td>${esc(ev.detail)}</td>
                    <td>${statusBadge(ev.status)}</td>
                  </tr>
                `).join('') : '<tr><td colspan="5" class="text-muted">No history recorded yet for this customer.</td></tr>'}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else if (tab === 'quotations') {
      tabBody = `
        <div class="card">
          <div class="card-header">
            <span class="card-title">Quotation History (${quotes.length})</span>
            <button class="btn btn-primary btn-sm" onclick="ApexAdmin.createQuotationForCustomer('${esc(c.id)}')">+ Create New Quotation</button>
          </div>
          <div class="table-wrap" style="border:none;border-radius:0">
            <table class="data-table">
              <thead><tr><th>Quotation #</th><th>Date</th><th>Products</th><th>Amount</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                ${quotes.map((q) => `
                  <tr>
                    <td><strong>${esc(q.quotationNumber)}</strong></td>
                    <td class="text-xs">${esc(q.date)}</td>
                    <td class="text-xs">${q.items.map((it) => `${esc(it.name)} (${it.measureQty} ${esc(it.measureUnit)})`).join('<br>')}</td>
                    <td class="tabular-nums fw-700">${formatINR(computeDocumentTotals(q).grandTotal)}</td>
                    <td>${statusBadge(q.status)}</td>
                    <td>
                      <div class="flex-gap">
                        <button class="btn btn-outline btn-sm" onclick="ApexQuote.loadQuotationIntoDraft('${esc(q.id)}')">View / Edit</button>
                        <button class="btn btn-whatsapp btn-sm" onclick="ApexUI.openWhatsAppShareDemo({customerName:'${esc(c.name)}',customerPhone:'${esc(c.whatsapp || c.mobile)}',docType:'Quotation',docNumber:'${esc(q.quotationNumber)}',totalAmount:${computeDocumentTotals(q).grandTotal},summaryText:'${q.items.length} items'})">WhatsApp</button>
                        ${!q.invoiceId ? `<button class="btn btn-accent btn-sm" onclick="ApexQuote.convertQuotationIdToInvoice('${esc(q.id)}')">Convert to Invoice</button>` : ''}
                      </div>
                    </td>
                  </tr>
                `).join('') || '<tr><td colspan="6" class="text-muted">No quotations yet.</td></tr>'}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else if (tab === 'invoices') {
      tabBody = `
        <div class="card">
          <div class="card-header"><span class="card-title">Invoice History (${invoices.length})</span></div>
          <div class="table-wrap" style="border:none;border-radius:0">
            <table class="data-table">
              <thead><tr><th>Invoice #</th><th>Date</th><th>Final Amount</th><th>Paid</th><th>Balance</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                ${invoices.map((inv) => {
                  const ps = getInvoicePaymentSummary(state, inv);
                  return `
                    <tr>
                      <td><strong>${esc(inv.invoiceNumber)}</strong></td>
                      <td class="text-xs">${esc(inv.date)}</td>
                      <td class="tabular-nums fw-700">${formatINR(ps.grandTotal)}</td>
                      <td class="tabular-nums" style="color:var(--success)">${formatINR(ps.paidAmount)}</td>
                      <td class="tabular-nums" style="color:${ps.balance > 0 ? 'var(--danger)' : 'var(--text-muted)'}">${formatINR(ps.balance)}</td>
                      <td>${statusBadge(ps.status)}</td>
                      <td>
                        <div class="flex-gap">
                          <button class="btn btn-primary btn-sm" onclick="ApexApp.navigate('invoice-preview', { id: '${esc(inv.id)}' })">View / Print PDF</button>
                          <button class="btn btn-whatsapp btn-sm" onclick="ApexQuote.shareInvoiceWhatsApp('${esc(inv.id)}')">WhatsApp</button>
                          ${ps.balance > 0 ? `<button class="btn btn-accent btn-sm" onclick="ApexAdmin.openRecordPaymentModal('${esc(c.id)}', '${esc(inv.id)}')">Record Payment</button>` : ''}
                        </div>
                      </td>
                    </tr>
                  `;
                }).join('') || '<tr><td colspan="7" class="text-muted">No invoices yet.</td></tr>'}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else if (tab === 'projects') {
      tabBody = `
        <div class="card">
          <div class="card-header">
            <span class="card-title">Previous Work / Project History (${projects.length})</span>
            <button class="btn btn-primary btn-sm" onclick="ApexAdmin.openProjectForm(null, '${esc(c.id)}')">+ Add Project &amp; Upload Images</button>
          </div>
          <div class="card-body">
            ${projects.length ? `
              <div class="grid-2">
                ${projects.map((p) => `
                  <div class="card">
                    <div class="card-body">
                      <div class="flex-between mb-8">
                        <strong>${esc(p.name)}</strong>
                        ${statusBadge(p.status)}
                      </div>
                      <div class="text-xs text-muted mb-8">${esc(p.mainCategory)} • ${esc(p.subcategory)} • ${esc(p.completionDate)}</div>
                      <p class="text-sm text-secondary mb-12">${esc(p.description)}</p>
                      <div class="flex-gap mb-12">
                        ${(p.images || []).slice(0, 3).map((im, idx) => `
                          <img src="${esc(im)}" style="width:74px;height:54px;object-fit:cover;border-radius:4px;cursor:pointer"
                            onclick="ApexUI.openLightbox(${esc(JSON.stringify(p.images))}, ${idx}, '${esc(p.name)}')">
                        `).join('')}
                      </div>
                      <div class="flex-between">
                        <select class="form-control" style="width:150px;padding:4px 8px;font-size:12px"
                          onchange="ApexAdmin.updateCustomerProjectStatus('${esc(p.id)}', this.value)">
                          ${['Pending', 'In Progress', 'Completed'].map((st) => `<option value="${st}" ${p.status === st ? 'selected' : ''}>${st}</option>`).join('')}
                        </select>
                        <button class="btn btn-outline btn-sm" onclick="ApexAdmin.openProjectForm('${esc(p.id)}')">Edit / Photos</button>
                      </div>
                    </div>
                  </div>
                `).join('')}
              </div>
            ` : '<p class="text-muted">No project records linked to this customer yet.</p>'}
          </div>
        </div>
      `;
    } else if (tab === 'payments') {
      tabBody = `
        <div class="card">
          <div class="card-header">
            <span class="card-title">Payment History (${payments.length})</span>
            <button class="btn btn-primary btn-sm" onclick="ApexAdmin.openRecordPaymentModal('${esc(c.id)}', '')">+ Record New Payment</button>
          </div>
          <div class="table-wrap" style="border:none;border-radius:0">
            <table class="data-table">
              <thead><tr><th>Date</th><th>Invoice #</th><th>Method</th><th>Reference</th><th>Amount</th><th>Status</th></tr></thead>
              <tbody>
                ${payments.map((pay) => `
                  <tr>
                    <td>${esc(pay.date)}</td>
                    <td><strong>${esc(pay.invoiceId)}</strong></td>
                    <td>${esc(pay.method)}</td>
                    <td class="text-xs text-muted">${esc(pay.reference || '—')}</td>
                    <td class="tabular-nums fw-700" style="color:var(--success)">${formatINR(pay.amount)}</td>
                    <td>${statusBadge('Paid')}</td>
                  </tr>
                `).join('') || '<tr><td colspan="6" class="text-muted">No payments recorded yet.</td></tr>'}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else if (tab === 'notes') {
      tabBody = `
        <div class="card">
          <div class="card-header"><span class="card-title">Customer Notes &amp; Follow-up Reminders</span></div>
          <div class="card-body">
            <form class="flex-gap mb-16" onsubmit="ApexAdmin.addCustomerNote(event, '${esc(c.id)}')">
              <input class="form-control" id="cust-new-note" required placeholder="Add requirement, site measurement note, or follow-up reminder..." style="flex:1">
              <button type="submit" class="btn btn-primary">Add Note</button>
            </form>
            ${(c.notes || []).length ? (c.notes || []).map((n) => `
              <div class="card mb-12"><div class="card-body" style="padding:12px 16px">
                <div class="flex-between text-xs text-muted mb-8"><span><strong>${esc(n.author)}</strong></span><span>${esc(n.date)}</span></div>
                <div class="text-sm">${esc(n.text)}</div>
              </div></div>
            `).join('') : '<p class="text-muted">No notes added yet.</p>'}
          </div>
        </div>
      `;
    }

    const html = `
      <div class="mb-16 flex-gap" style="justify-content:flex-end">
        <button class="btn btn-outline btn-sm" onclick="ApexAdmin.openCustomerRegForm('${esc(c.id)}')">Edit Profile</button>
        <button class="btn btn-primary btn-sm" onclick="ApexAdmin.createQuotationForCustomer('${esc(c.id)}')">+ Create Quotation (Reuse Details)</button>
      </div>

      <div class="card mb-24">
        <div class="card-body">
          <div class="flex-between mb-16">
            <div>
              <div class="flex-gap">
                <h2 style="font-size:1.35rem;font-weight:800">${esc(c.name)}</h2>
                <span class="badge badge-navy">${esc(c.id)}</span>
                <span class="badge badge-silver">${esc(c.type)}</span>
              </div>
              <div class="text-sm text-secondary mt-8">
                Mobile: <strong>${esc(c.mobile)}</strong> | WhatsApp: <strong>${esc(c.whatsapp || c.mobile)}</strong> | Email: ${esc(c.email || '—')}
              </div>
              <div class="text-xs text-muted mt-8">
                ${esc(c.address)}, ${esc(c.city)}, ${esc(c.state)} ${esc(c.pincode)} • Registered: ${esc(c.registrationDate)}
              </div>
            </div>
          </div>

          <div class="grid-4" style="gap:12px">
            <div class="stat-card"><span class="stat-label">Quotations</span><span class="stat-value tabular-nums">${stats.totalQuotations}</span></div>
            <div class="stat-card"><span class="stat-label">Invoices</span><span class="stat-value tabular-nums">${stats.totalInvoices}</span></div>
            <div class="stat-card"><span class="stat-label">Projects (Done / Pending)</span><span class="stat-value tabular-nums">${stats.completedProjects} / ${stats.pendingProjects}</span></div>
            <div class="stat-card"><span class="stat-label">Business / Outstanding</span><span class="stat-value tabular-nums">${formatINR(stats.totalBusinessValue)} <span class="text-xs" style="color:var(--danger)">(${formatINR(stats.outstandingBalance)} due)</span></span></div>
          </div>
        </div>
      </div>

      <div class="tabs-bar">
        ${[
          ['overview', '1. Overview (Full History)'],
          ['quotations', '2. Quotations'],
          ['invoices', '3. Invoices'],
          ['projects', '4. Projects'],
          ['payments', '5. Payments'],
          ['notes', '6. Notes']
        ].map(([id, label]) => `
          <button class="tab-btn ${tab === id ? 'active' : ''}" onclick="ApexApp.ui.customerProfileTab='${id}'; ApexApp.render();">${label}</button>
        `).join('')}
      </div>

      ${tabBody}
    `;

    return renderAdminShell('admin-customers', `Customer Profile — ${c.name}`, html);
  }

  function updateCustomerProjectStatus(projectId, status) {
    const p = ApexApp.state.projects.find((pr) => pr.id === projectId);
    if (!p) return;
    p.status = status;
    saveState(ApexApp.state);
    showToast(`Project status updated to ${status}.`, 'success');
    ApexApp.render();
  }

  function addCustomerNote(e, customerId) {
    e.preventDefault();
    const input = document.getElementById('cust-new-note');
    const text = input.value.trim();
    if (!text) return;
    const c = ApexApp.state.customers.find((cu) => cu.id === customerId);
    if (!c) return;
    c.notes = c.notes || [];
    c.notes.unshift({ id: 'N-' + Date.now(), date: new Date().toISOString().slice(0, 10), author: ApexApp.state.settings.currentRole === 'owner' ? 'Owner' : 'Staff', text });
    saveState(ApexApp.state);
    input.value = '';
    showToast('Customer note saved.', 'success');
    ApexApp.render();
  }

  // =========================================================================
  // SCREENS 27 & 28: QUOTATION MANAGEMENT
  // =========================================================================
  function renderAdminQuotations() {
    const state = ApexApp.state;
    const f = ApexApp.ui.adminQuotFilters;
    const list = state.quotations.filter((q) => {
      const cust = state.customers.find((c) => c.id === q.customerId);
      if (f.status && q.status !== f.status) return false;
      if (f.customerId && q.customerId !== f.customerId) return false;
      if (f.date && q.date !== f.date) return false;
      if (f.search) {
        const hay = `${q.quotationNumber} ${cust ? cust.name : ''} ${cust ? cust.mobile : ''}`.toLowerCase();
        if (!hay.includes(f.search.toLowerCase())) return false;
      }
      return true;
    });

    const html = `
      <div class="flex-between mb-16">
        <div class="flex-gap">
          <input data-focus-id="adm-qt-search" class="form-control" style="width:210px" placeholder="Search Quote # or Customer..." value="${esc(f.search)}"
            oninput="ApexApp.ui.adminQuotFilters.search = this.value; ApexApp.render();">
          <select class="form-control" style="width:170px" onchange="ApexApp.ui.adminQuotFilters.status = this.value; ApexApp.render();">
            <option value="">All Statuses</option>
            ${['Draft', 'Sent', 'Accepted', 'Rejected', 'Expired', 'Converted to Invoice'].map((s) => `<option value="${s}" ${f.status === s ? 'selected' : ''}>${s}</option>`).join('')}
          </select>
          <select class="form-control" style="width:190px" onchange="ApexApp.ui.adminQuotFilters.customerId = this.value; ApexApp.render();">
            <option value="">All Customers</option>
            ${state.customers.map((c) => `<option value="${esc(c.id)}" ${f.customerId === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}
          </select>
          <input type="date" class="form-control" style="width:155px" value="${esc(f.date)}" onchange="ApexApp.ui.adminQuotFilters.date = this.value; ApexApp.render();">
          <button class="btn btn-outline btn-sm" onclick="ApexAdmin.resetAdminQuotFilters()">Reset</button>
        </div>
        <button class="btn btn-primary" onclick="ApexQuote.resetQuotationDraft(); ApexApp.navigate('admin-quotation-edit')">+ Create Quotation</button>
      </div>

      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Quotation #</th>
              <th>Date / Valid Until</th>
              <th>Customer</th>
              <th>Items</th>
              <th>Grand Total</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            ${list.map((q) => {
              const cust = state.customers.find((c) => c.id === q.customerId);
              const totals = computeDocumentTotals(q);
              return `
                <tr>
                  <td><strong>${esc(q.quotationNumber)}</strong></td>
                  <td class="text-xs">${esc(q.date)}<div class="text-muted">Valid: ${esc(q.validUntil)}</div></td>
                  <td>
                    <a style="font-weight:600;color:var(--blue-600);cursor:pointer" onclick="ApexApp.navigate('admin-customer', { id: '${esc(q.customerId)}' })">
                      ${esc(cust ? cust.name : q.customerId)}
                    </a>
                  </td>
                  <td class="tabular-nums">${q.items.length} item(s)</td>
                  <td class="tabular-nums fw-700">${formatINR(totals.grandTotal)}</td>
                  <td>${statusBadge(q.status)}</td>
                  <td>
                    <div class="flex-gap">
                      <button class="btn btn-outline btn-sm" onclick="ApexQuote.loadQuotationIntoDraft('${esc(q.id)}')">Edit</button>
                      <button class="btn btn-outline btn-sm" onclick="ApexUI.openPdfDownloadDemo({docType:'Quotation',docNumber:'${esc(q.quotationNumber)}'})">PDF</button>
                      <button class="btn btn-whatsapp btn-sm" onclick="ApexUI.openWhatsAppShareDemo({customerName:'${esc(cust ? cust.name : '')}',customerPhone:'${esc(cust ? cust.mobile : '')}',docType:'Quotation',docNumber:'${esc(q.quotationNumber)}',totalAmount:${totals.grandTotal},summaryText:'${q.items.length} items'})">WhatsApp</button>
                      ${!q.invoiceId ? `<button class="btn btn-accent btn-sm" onclick="ApexQuote.convertQuotationIdToInvoice('${esc(q.id)}')">Convert to Invoice</button>`
                        : `<button class="btn btn-primary btn-sm" onclick="ApexApp.navigate('invoice-preview', { id: '${esc(q.invoiceId)}' })">View Invoice</button>`}
                      ${q.status === 'Draft' ? `<button class="btn btn-danger btn-sm" onclick="ApexAdmin.deleteDraftQuotation('${esc(q.id)}')">Delete</button>` : ''}
                    </div>
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    `;
    return renderAdminShell('admin-quotations', 'Quotation Management', html);
  }

  function deleteDraftQuotation(id) {
    ApexApp.state.quotations = ApexApp.state.quotations.filter((q) => q.id !== id);
    saveState(ApexApp.state);
    showToast('Draft quotation deleted.', 'info');
    ApexApp.render();
  }

  // =========================================================================
  // SCREEN 29: INVOICE MANAGEMENT
  // =========================================================================
  function renderAdminInvoices() {
    const state = ApexApp.state;
    const f = ApexApp.ui.adminInvFilters;
    const list = state.invoices.filter((inv) => {
      const cust = state.customers.find((c) => c.id === inv.customerId);
      const ps = getInvoicePaymentSummary(state, inv);
      if (f.status && ps.status !== f.status) return false;
      if (f.customerId && inv.customerId !== f.customerId) return false;
      if (f.search && !`${inv.invoiceNumber} ${cust ? cust.name : ''}`.toLowerCase().includes(f.search.toLowerCase())) return false;
      return true;
    });

    const html = `
      <div class="flex-between mb-16">
        <div class="flex-gap">
          <input data-focus-id="adm-inv-search" class="form-control" style="width:220px" placeholder="Search Invoice # or Customer..." value="${esc(f.search)}"
            oninput="ApexApp.ui.adminInvFilters.search = this.value; ApexApp.render();">
          <select class="form-control" style="width:170px" onchange="ApexApp.ui.adminInvFilters.status = this.value; ApexApp.render();">
            <option value="">All Payment Statuses</option>
            <option value="Paid" ${f.status === 'Paid' ? 'selected' : ''}>Paid</option>
            <option value="Partially Paid" ${f.status === 'Partially Paid' ? 'selected' : ''}>Partially Paid</option>
            <option value="Unpaid" ${f.status === 'Unpaid' ? 'selected' : ''}>Unpaid</option>
          </select>
          <select class="form-control" style="width:190px" onchange="ApexApp.ui.adminInvFilters.customerId = this.value; ApexApp.render();">
            <option value="">All Customers</option>
            ${state.customers.map((c) => `<option value="${esc(c.id)}" ${f.customerId === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}
          </select>
          <button class="btn btn-outline btn-sm" onclick="ApexAdmin.resetAdminInvFilters()">Reset</button>
        </div>
      </div>

      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Invoice #</th>
              <th>Date / Quote Ref</th>
              <th>Customer</th>
              <th>Total Amount</th>
              <th>Paid</th>
              <th>Balance</th>
              <th>Payment Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            ${list.map((inv) => {
              const cust = state.customers.find((c) => c.id === inv.customerId);
              const ps = getInvoicePaymentSummary(state, inv);
              return `
                <tr>
                  <td><strong>${esc(inv.invoiceNumber)}</strong></td>
                  <td class="text-xs">${esc(inv.date)}<div class="text-muted">${esc(inv.quotationId || 'Direct')}</div></td>
                  <td><a style="font-weight:600;color:var(--blue-600);cursor:pointer" onclick="ApexApp.navigate('admin-customer', { id: '${esc(inv.customerId)}' })">${esc(cust ? cust.name : inv.customerId)}</a></td>
                  <td class="tabular-nums fw-700">${formatINR(ps.grandTotal)}</td>
                  <td class="tabular-nums" style="color:var(--success)">${formatINR(ps.paidAmount)}</td>
                  <td class="tabular-nums fw-600" style="color:${ps.balance > 0 ? 'var(--danger)' : 'var(--text-muted)'}">${formatINR(ps.balance)}</td>
                  <td>${statusBadge(ps.status)}</td>
                  <td>
                    <div class="flex-gap">
                      <button class="btn btn-primary btn-sm" onclick="ApexApp.navigate('invoice-preview', { id: '${esc(inv.id)}' })">Preview / Print</button>
                      <button class="btn btn-whatsapp btn-sm" onclick="ApexQuote.shareInvoiceWhatsApp('${esc(inv.id)}')">WhatsApp</button>
                      <button class="btn btn-outline btn-sm" onclick="ApexQuote.openEditInvoiceModal('${esc(inv.id)}')">Edit</button>
                      ${ps.balance > 0 ? `<button class="btn btn-accent btn-sm" onclick="ApexAdmin.openRecordPaymentModal('${esc(inv.customerId)}', '${esc(inv.id)}')">Record Pay</button>` : ''}
                    </div>
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    `;
    return renderAdminShell('admin-invoices', 'Invoice Management', html);
  }

  // =========================================================================
  // SCREEN 30: PAYMENT MANAGEMENT
  // =========================================================================
  function renderAdminPayments() {
    const state = ApexApp.state;
    const outstandingInvoices = state.invoices
      .map((inv) => ({ inv, ps: getInvoicePaymentSummary(state, inv), cust: state.customers.find((c) => c.id === inv.customerId) }))
      .filter((x) => x.ps.balance > 0);

    const html = `
      <div class="grid-2 mb-24">
        <div class="card">
          <div class="card-header"><span class="card-title">Record New Payment</span></div>
          <div class="card-body">
            <form onsubmit="ApexAdmin.submitInlinePayment(event)">
              <div class="form-grid">
                <div class="form-group">
                  <label class="form-label">Select Customer <span class="req">*</span></label>
                  <select class="form-control" id="pay-cust" required onchange="ApexAdmin.refreshPayInvoices()">
                    <option value="">-- Choose Customer --</option>
                    ${state.customers.map((c) => `<option value="${esc(c.id)}">${esc(c.id)} — ${esc(c.name)}</option>`).join('')}
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label">Select Invoice <span class="req">*</span></label>
                  <select class="form-control" id="pay-inv" required onchange="ApexAdmin.onPayInvoiceSelect()">
                    <option value="">-- Select Customer First --</option>
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label">Payment Amount (₹) <span class="req">*</span></label>
                  <input type="number" step="any" min="1" class="form-control" id="pay-amt" required placeholder="Enter received amount">
                </div>
                <div class="form-group">
                  <label class="form-label">Payment Method</label>
                  <select class="form-control" id="pay-method">
                    <option>UPI</option>
                    <option>Cash</option>
                    <option>Bank Transfer</option>
                    <option>Cheque</option>
                    <option>Other</option>
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label">Payment Date</label>
                  <input type="date" class="form-control" id="pay-date" value="${new Date().toISOString().slice(0, 10)}">
                </div>
                <div class="form-group">
                  <label class="form-label">Transaction Reference</label>
                  <input class="form-control" id="pay-ref" placeholder="UPI Ref / Cheque No / NEFT">
                </div>
              </div>
              <button type="submit" class="btn btn-primary mt-16">Record Payment &amp; Update Balance</button>
            </form>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><span class="card-title">Outstanding Balances (${outstandingInvoices.length})</span></div>
          <div class="card-body">
            ${outstandingInvoices.length ? outstandingInvoices.map(({ inv, ps, cust }) => `
              <div class="flex-between mb-12" style="padding-bottom:10px;border-bottom:1px solid var(--silver-200)">
                <div>
                  <strong>${esc(inv.invoiceNumber)}</strong> — ${esc(cust ? cust.name : inv.customerId)}
                  <div class="text-xs text-muted">Total: ${formatINR(ps.grandTotal)} | Paid: ${formatINR(ps.paidAmount)}</div>
                </div>
                <div class="flex-gap">
                  <strong class="tabular-nums" style="color:var(--danger)">${formatINR(ps.balance)} due</strong>
                  <button class="btn btn-accent btn-sm" onclick="ApexAdmin.openRecordPaymentModal('${esc(inv.customerId)}', '${esc(inv.id)}')">Pay</button>
                </div>
              </div>
            `).join('') : '<div class="badge badge-success">All invoices are settled in full!</div>'}
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header"><span class="card-title">Complete Payment Ledger</span></div>
        <div class="table-wrap" style="border:none;border-radius:0">
          <table class="data-table">
            <thead><tr><th>Payment ID</th><th>Date</th><th>Customer</th><th>Invoice #</th><th>Method</th><th>Reference</th><th>Amount</th></tr></thead>
            <tbody>
              ${state.payments.map((p) => {
                const c = state.customers.find((cu) => cu.id === p.customerId);
                return `
                  <tr>
                    <td><strong>${esc(p.id)}</strong></td>
                    <td>${esc(p.date)}</td>
                    <td>${esc(c ? c.name : p.customerId)}</td>
                    <td>${esc(p.invoiceId)}</td>
                    <td><span class="badge badge-silver">${esc(p.method)}</span></td>
                    <td class="text-xs text-muted">${esc(p.reference || '—')}</td>
                    <td class="tabular-nums fw-700" style="color:var(--success)">${formatINR(p.amount)}</td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
    return renderAdminShell('admin-payments', 'Payment Management', html);
  }

  function refreshPayInvoices() {
    const custId = document.getElementById('pay-cust').value;
    const invSelect = document.getElementById('pay-inv');
    const custInvs = ApexApp.state.invoices.filter((i) => i.customerId === custId);
    if (!custInvs.length) {
      invSelect.innerHTML = '<option value="">No invoices for this customer</option>';
      return;
    }
    invSelect.innerHTML = custInvs.map((inv) => {
      const ps = getInvoicePaymentSummary(ApexApp.state, inv);
      return `<option value="${esc(inv.id)}" data-bal="${ps.balance}">${esc(inv.invoiceNumber)} (Balance: ${formatINR(ps.balance)})</option>`;
    }).join('');
    onPayInvoiceSelect();
  }

  function onPayInvoiceSelect() {
    const invSelect = document.getElementById('pay-inv');
    const opt = invSelect.options[invSelect.selectedIndex];
    if (opt && opt.dataset.bal) {
      document.getElementById('pay-amt').value = opt.dataset.bal;
    }
  }

  function submitInlinePayment(e) {
    e.preventDefault();
    recordPayment({
      customerId: document.getElementById('pay-cust').value,
      invoiceId: document.getElementById('pay-inv').value,
      amount: Number(document.getElementById('pay-amt').value),
      method: document.getElementById('pay-method').value,
      date: document.getElementById('pay-date').value,
      reference: document.getElementById('pay-ref').value.trim()
    });
  }

  function openRecordPaymentModal(customerId, invoiceId) {
    const invs = ApexApp.state.invoices.filter((i) => i.customerId === customerId);
    const chosen = invs.find((i) => i.id === invoiceId) || invs[0];
    const bal = chosen ? getInvoicePaymentSummary(ApexApp.state, chosen).balance : 0;

    openModal({
      title: 'Record Invoice Payment',
      bodyHtml: `
        <div class="form-grid">
          <div class="form-group">
            <label class="form-label">Invoice</label>
            <select class="form-control" id="mp-inv">
              ${invs.map((i) => {
                const ps = getInvoicePaymentSummary(ApexApp.state, i);
                return `<option value="${esc(i.id)}" ${chosen && i.id === chosen.id ? 'selected' : ''}>${esc(i.invoiceNumber)} (Due: ${formatINR(ps.balance)})</option>`;
              }).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Amount (₹)</label>
            <input type="number" step="any" min="1" class="form-control" id="mp-amt" value="${bal}">
          </div>
          <div class="form-group">
            <label class="form-label">Method</label>
            <select class="form-control" id="mp-method">
              <option>UPI</option><option>Cash</option><option>Bank Transfer</option><option>Cheque</option><option>Other</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Date</label>
            <input type="date" class="form-control" id="mp-date" value="${new Date().toISOString().slice(0, 10)}">
          </div>
          <div class="form-group full">
            <label class="form-label">Transaction Reference</label>
            <input class="form-control" id="mp-ref" placeholder="UPI Ref / Cheque No">
          </div>
        </div>
      `,
      footerHtml: `
        <button class="btn btn-outline" onclick="ApexUI.closeModal()">Cancel</button>
        <button class="btn btn-primary" onclick="ApexAdmin.saveModalPayment('${esc(customerId)}')">Save Payment</button>
      `
    });
  }

  function saveModalPayment(customerId) {
    const ok = recordPayment({
      customerId,
      invoiceId: document.getElementById('mp-inv').value,
      amount: Number(document.getElementById('mp-amt').value),
      method: document.getElementById('mp-method').value,
      date: document.getElementById('mp-date').value,
      reference: document.getElementById('mp-ref').value.trim()
    });
    if (ok) closeModal();
  }

  function recordPayment({ customerId, invoiceId, amount, method, date, reference }) {
    if (!customerId || !invoiceId || !amount || amount <= 0) {
      showToast('Enter a valid invoice and positive payment amount.', 'error');
      return false;
    }
    ApexApp.state.payments.unshift({
      id: 'PAY-' + (1001 + ApexApp.state.payments.length),
      customerId,
      invoiceId,
      amount,
      method,
      date,
      reference
    });
    saveState(ApexApp.state);
    showToast(`Recorded ${formatINR(amount)} via ${method}. Invoice & Customer balance updated!`, 'success');
    ApexApp.render();
    return true;
  }

  // =========================================================================
  // SCREEN 31: PRICING MANAGEMENT
  // =========================================================================
  function renderAdminPricing() {
    const state = ApexApp.state;
    const s = state.settings;
    const canOverride = s.currentRole === 'owner';
    const glassProducts = state.products.filter((p) => p.mainCategory === 'Glass Products');
    const aluProducts = state.products.filter((p) => p.mainCategory === 'Aluminium Sections');

    const renderRateRows = (list) => list.flatMap((p) =>
      (p.thicknesses || []).map((t, tIdx) => {
        const isOverridden = t.overridePrice != null && t.overridePrice !== '';
        const eff = getEffectivePrice(t);
        return `
          <tr>
            <td><strong>${esc(p.name)}</strong></td>
            <td>${esc(t.label)}</td>
            <td class="tabular-nums">
              <input type="number" min="1" class="form-control" style="width:110px;padding:5px 8px" value="${t.price}"
                onchange="ApexAdmin.updateBasePrice('${esc(p.id)}', ${tIdx}, this.value)">
            </td>
            <td class="tabular-nums">
              <input type="number" min="1" class="form-control" style="width:110px;padding:5px 8px"
                placeholder="Auto" value="${isOverridden ? t.overridePrice : ''}" ${!canOverride ? 'disabled' : ''}
                onchange="ApexAdmin.updateOverridePrice('${esc(p.id)}', ${tIdx}, this.value)">
            </td>
            <td class="tabular-nums fw-700">${formatINR(eff)} / ${esc(p.unit)}</td>
            <td>
              ${isOverridden ? '<span class="badge badge-warning">Manual Override</span>' : '<span class="badge badge-navy">Auto Catalog Rate</span>'}
            </td>
          </tr>
        `;
      })
    ).join('');

    const html = `
      <div class="demo-banner mb-24">
        <span><strong>Pricing Governance:</strong> ${canOverride
          ? 'Logged in as <strong>Business Owner</strong> — Manual price overrides are enabled and immediately reflected in calculators.'
          : 'Logged in as <strong>Staff</strong> — Manual overrides are locked. Switch role to Owner in Settings to enable overrides.'}</span>
      </div>

      <div class="card mb-24">
        <div class="card-header"><span class="card-title">Glass Pricing (Per Square Foot)</span></div>
        <div class="table-wrap" style="border:none;border-radius:0">
          <table class="data-table">
            <thead><tr><th>Glass Product</th><th>Thickness</th><th>Base Rate (₹)</th><th>Manual Override (₹)</th><th>Effective Price</th><th>Price Source</th></tr></thead>
            <tbody>${renderRateRows(glassProducts)}</tbody>
          </table>
        </div>
      </div>

      <div class="card mb-24">
        <div class="card-header"><span class="card-title">Aluminium Pricing (Per Running Foot)</span></div>
        <div class="table-wrap" style="border:none;border-radius:0">
          <table class="data-table">
            <thead><tr><th>Aluminium Section</th><th>Section Type</th><th>Base Rate (₹)</th><th>Manual Override (₹)</th><th>Effective Price</th><th>Price Source</th></tr></thead>
            <tbody>${renderRateRows(aluProducts)}</tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <div class="card-header"><span class="card-title">Default Additional Charges &amp; GST Settings</span></div>
        <div class="card-body">
          <form onsubmit="ApexAdmin.savePricingDefaults(event)">
            <div class="form-grid">
              <div class="form-group">
                <label class="form-label">Default Labour Charge (₹)</label>
                <input type="number" min="0" class="form-control" id="pr-labour" value="${s.defaultLabourCharge}">
              </div>
              <div class="form-group">
                <label class="form-label">Default Installation Charge (₹)</label>
                <input type="number" min="0" class="form-control" id="pr-install" value="${s.defaultInstallationCharge}">
              </div>
              <div class="form-group">
                <label class="form-label">Default Transportation Charge (₹)</label>
                <input type="number" min="0" class="form-control" id="pr-trans" value="${s.defaultTransportCharge}">
              </div>
              <div class="form-group">
                <label class="form-label">Default GST (%)</label>
                <input type="number" min="0" max="28" class="form-control" id="pr-gst" value="${s.defaultGstPercent}">
              </div>
            </div>
            <button type="submit" class="btn btn-primary mt-16">Save Default Pricing Settings</button>
          </form>
        </div>
      </div>
    `;
    return renderAdminShell('admin-pricing', 'Pricing Management', html);
  }

  function updateBasePrice(productId, tIdx, val) {
    const p = ApexApp.state.products.find((pr) => pr.id === productId);
    if (!p || !p.thicknesses[tIdx]) return;
    p.thicknesses[tIdx].price = Math.max(1, Number(val || 1));
    if (p.thicknesses[tIdx].label === p.defaultThickness) p.price = p.thicknesses[tIdx].price;
    saveState(ApexApp.state);
    showToast(`Updated base rate for ${p.name} (${p.thicknesses[tIdx].label}).`, 'success');
    ApexApp.render();
  }

  function updateOverridePrice(productId, tIdx, val) {
    const p = ApexApp.state.products.find((pr) => pr.id === productId);
    if (!p || !p.thicknesses[tIdx]) return;
    p.thicknesses[tIdx].overridePrice = val === '' ? null : Math.max(1, Number(val));
    saveState(ApexApp.state);
    showToast(val === '' ? 'Cleared manual override.' : `Applied manual override for ${p.name}.`, 'info');
    ApexApp.render();
  }

  function savePricingDefaults(e) {
    e.preventDefault();
    const s = ApexApp.state.settings;
    s.defaultLabourCharge = Number(document.getElementById('pr-labour').value || 0);
    s.defaultInstallationCharge = Number(document.getElementById('pr-install').value || 0);
    s.defaultTransportCharge = Number(document.getElementById('pr-trans').value || 0);
    s.defaultGstPercent = Number(document.getElementById('pr-gst').value || 0);
    saveState(ApexApp.state);
    showToast('Default quotation charges & GST settings saved.', 'success');
  }

  // =========================================================================
  // SCREEN 32: ADMIN SETTINGS
  // =========================================================================
  function renderAdminSettings() {
    const s = ApexApp.state.settings;
    const html = `
      <div class="grid-2">
        <div class="card">
          <div class="card-header"><span class="card-title">Company &amp; Invoice Profile</span></div>
          <div class="card-body">
            <form onsubmit="ApexAdmin.saveCompanySettings(event)">
              <div class="form-grid">
                <div class="form-group full">
                  <label class="form-label">Company Name</label>
                  <input class="form-control" id="st-name" value="${esc(s.companyName)}">
                </div>
                <div class="form-group">
                  <label class="form-label">Phone Number</label>
                  <input class="form-control" id="st-phone" value="${esc(s.phone)}">
                </div>
                <div class="form-group">
                  <label class="form-label">WhatsApp Number (with country code)</label>
                  <input class="form-control" id="st-wa" value="${esc(s.whatsapp)}">
                </div>
                <div class="form-group">
                  <label class="form-label">Email Address</label>
                  <input class="form-control" id="st-email" value="${esc(s.email)}">
                </div>
                <div class="form-group">
                  <label class="form-label">GSTIN</label>
                  <input class="form-control" id="st-gstin" value="${esc(s.gstin)}">
                </div>
                <div class="form-group full">
                  <label class="form-label">Business Address</label>
                  <input class="form-control" id="st-addr" value="${esc(s.address)}">
                </div>
                <div class="form-group full">
                  <label class="form-label">UPI ID</label>
                  <input class="form-control" id="st-upi" value="${esc(s.upiId)}">
                </div>
              </div>
              <button type="submit" class="btn btn-primary mt-16">Save Company Settings</button>
            </form>
          </div>
        </div>

        <div>
          <div class="card mb-24">
            <div class="card-header"><span class="card-title">Admin Login Credentials</span></div>
            <div class="card-body">
              <p class="text-sm text-secondary mb-12">Only Admin can sign in to the Admin Portal using this Mobile Number or Email and Password.</p>
              <form onsubmit="ApexAdmin.saveAdminCredentials(event)">
                <div class="form-grid">
                  <div class="form-group">
                    <label class="form-label">Admin Mobile No <span class="req">*</span></label>
                    <input class="form-control" id="adm-cred-mobile" required value="${esc((s.adminCredentials && s.adminCredentials.mobile) || '9537272718')}">
                  </div>
                  <div class="form-group">
                    <label class="form-label">Admin Email <span class="req">*</span></label>
                    <input type="email" class="form-control" id="adm-cred-email" required value="${esc((s.adminCredentials && s.adminCredentials.email) || 'tusharparekh222@gmail.com')}">
                  </div>
                  <div class="form-group full">
                    <label class="form-label">Admin Password <span class="req">*</span></label>
                    <input type="password" class="form-control" id="adm-cred-pass" required value="${esc((s.adminCredentials && s.adminCredentials.password) || 'Tushar@4262')}">
                  </div>
                </div>
                <button type="submit" class="btn btn-primary mt-12">Update Admin Login Credentials</button>
              </form>
            </div>
          </div>

          <div class="card">
            <div class="card-header"><span class="card-title">Prototype Data Controls</span></div>
            <div class="card-body">
              <p class="text-sm text-secondary mb-16">Restore all sample products, projects, customers, quotations, invoices, and payments to their initial presentation defaults.</p>
              <button class="btn btn-danger" onclick="ApexApp.resetDemoData()">Reset All Prototype Demo Data</button>
            </div>
          </div>
        </div>
      </div>
    `;
    return renderAdminShell('admin-settings', 'Admin Settings', html);
  }

  function saveCompanySettings(e) {
    e.preventDefault();
    const s = ApexApp.state.settings;
    s.companyName = document.getElementById('st-name').value.trim();
    s.phone = document.getElementById('st-phone').value.trim();
    s.whatsapp = document.getElementById('st-wa').value.trim();
    s.email = document.getElementById('st-email').value.trim();
    s.gstin = document.getElementById('st-gstin').value.trim();
    s.address = document.getElementById('st-addr').value.trim();
    s.upiId = document.getElementById('st-upi').value.trim();
    saveState(ApexApp.state);
    showToast('Company & invoice settings saved.', 'success');
    ApexApp.render();
  }

  function saveAdminCredentials(e) {
    e.preventDefault();
    const mobile = document.getElementById('adm-cred-mobile').value.trim();
    const email = document.getElementById('adm-cred-email').value.trim();
    const password = document.getElementById('adm-cred-pass').value;
    if (!mobile || !email || !password) {
      showToast('All Admin credential fields are required.', 'error');
      return;
    }
    ApexApp.state.settings.adminCredentials = { mobile, email, password };
    saveState(ApexApp.state);
    showToast('Admin login credentials updated!', 'success');
    ApexApp.render();
  }

  function switchRole(role) {
    ApexApp.state.settings.currentRole = role;
    saveState(ApexApp.state);
    showToast(`Active role switched to ${role === 'owner' ? 'Business Owner' : 'Sales Staff'}.`, 'info');
    ApexApp.render();
  }

  function resetAdminProductFilters() {
    ApexApp.ui.adminProductSearch = '';
    ApexApp.ui.adminProductCat = '';
    ApexApp.render();
  }

  function resetAdminProjectFilters() {
    ApexApp.ui.adminProjectSearch = '';
    ApexApp.render();
  }

  function resetAdminCustomerFilters() {
    ApexApp.ui.customerFilters = { search: '', type: '', sort: 'recent', page: 1 };
    ApexApp.render();
  }

  function resetAdminQuotFilters() {
    ApexApp.ui.adminQuotFilters = { search: '', status: '', customerId: '', date: '' };
    ApexApp.render();
  }

  function resetAdminInvFilters() {
    ApexApp.ui.adminInvFilters = { search: '', status: '', customerId: '' };
    ApexApp.render();
  }

  function renderAdminGuide() {
    const html = `
      <div class="demo-banner mb-24">
        <span><strong>Complete System Guide:</strong> Always kept in sync with the latest features of both the <strong>Public Website</strong> and the <strong>Admin &amp; CRM Portal</strong>. Click any quick button to jump directly to that screen.</span>
      </div>

      <div class="card mb-24">
        <div class="card-header"><span class="card-title">Visual End-to-End Quotation to Payment Flowchart</span></div>
        <div class="card-body">
          <img src="assets/images/workflow-guide.jpg" alt="6-Step Quotation to Payment Workflow Flowchart" style="width:100%;height:auto;border-radius:8px;border:1px solid var(--silver-200);background:#fff">
        </div>
      </div>

      <div class="card mb-24">
        <div class="card-header"><span class="card-title">Part 1: How the Public Website Works</span><button class="btn btn-outline btn-sm" onclick="ApexApp.navigate('home')">Open Public Site</button></div>
        <div class="card-body">
          <div class="workflow-guide-grid">
            <div class="workflow-step-card">
              <div><div class="badge badge-navy mb-8">Home &amp; Navigation</div><div class="fw-700 text-sm mb-8">Opening Animation, Sticky Header &amp; Dark Mode</div>
                <p class="text-xs text-secondary">Glass-curtain intro plays on load. Sticky frosted header stays pinned at top with <strong>Home</strong>, <strong>Products</strong>, <strong>Our Previous Work</strong>, <strong>About Us</strong>, <strong>Contact Us</strong>, <strong>Light/Dark Mode</strong> toggle, <strong>Admin Portal</strong>, and <strong>WhatsApp</strong>.</p>
              </div>
              <button class="btn btn-outline btn-sm" onclick="ApexApp.navigate('home')">View Home</button>
            </div>
            <div class="workflow-step-card">
              <div><div class="badge badge-navy mb-8">Product Catalogue</div><div class="fw-700 text-sm mb-8">Browse, Filter &amp; Enquire</div>
                <p class="text-xs text-secondary">Visitors search and filter Glass Products &amp; Aluminium Sections by category, subcategory, thickness, size, and sort order with a <strong>Reset Filters</strong> button. Prices are labelled illustrative. Clicking <strong>Enquire Now</strong> opens Contact Us pre-filled.</p>
              </div>
              <button class="btn btn-outline btn-sm" onclick="ApexApp.navigate('products')">View Products</button>
            </div>
            <div class="workflow-step-card">
              <div><div class="badge badge-navy mb-8">Project Portfolio</div><div class="fw-700 text-sm mb-8">Published Work &amp; Lightbox Gallery</div>
                <p class="text-xs text-secondary">Only <strong>Published</strong> projects appear publicly (never unpublished drafts or private customer details). Multi-image galleries open full-screen in a lightbox viewer. Includes dynamic category filtering and Reset Filters.</p>
              </div>
              <button class="btn btn-outline btn-sm" onclick="ApexApp.navigate('projects')">View Portfolio</button>
            </div>
            <div class="workflow-step-card">
              <div><div class="badge badge-silver mb-8">About &amp; Contact</div><div class="fw-700 text-sm mb-8">Company Info &amp; Enquiries</div>
                <p class="text-xs text-secondary">About Us showcases workshop imagery, mission, and vision. Contact Us collects validated customer enquiries and offers direct WhatsApp chat.</p>
              </div>
              <button class="btn btn-outline btn-sm" onclick="ApexApp.navigate('contact')">View Contact</button>
            </div>
            <div class="workflow-step-card">
              <div><div class="badge badge-silver mb-8">Navigation UX</div><div class="fw-700 text-sm mb-8">Back Button, Scroll-to-Top &amp; Toasts</div>
                <p class="text-xs text-secondary">Every sub-page includes a <strong>&larr; Back</strong> button returning to the previous page. A floating <strong>&uarr;</strong> scroll-to-top button appears on scroll. Action toasts slide in smoothly from the <strong>top-right</strong>.</p>
              </div>
            </div>
            <div class="workflow-step-card">
              <div><div class="badge badge-success mb-8">Privacy &amp; Security</div><div class="fw-700 text-sm mb-8">Calculators &amp; Quotations Are Admin-Only</div>
                <p class="text-xs text-secondary">Glass Calculator, Aluminium Calculator, and Quotation Generator are hidden from the public website and protected inside the <strong>Admin &amp; CRM Portal</strong>.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="card mb-24">
        <div class="card-header"><span class="card-title">Part 2: How Every Admin &amp; CRM Module Works</span></div>
        <div class="card-body">
          <div class="workflow-guide-grid">
            <div class="workflow-step-card">
              <div><div class="badge badge-navy mb-8">Access</div><div class="fw-700 text-sm mb-8">Admin Login &amp; Sticky Topbar</div>
                <p class="text-xs text-secondary">Only the authorized Admin can sign in using the registered <strong>Mobile No or Email and Password</strong> (updatable in Settings). The topbar with <strong>&larr; Back</strong>, <strong>Light/Dark Mode</strong>, <strong>Public Site</strong>, <strong>+ New Customer</strong>, and <strong>+ New Quotation</strong> stays sticky while scrolling.</p>
              </div>
              <button class="btn btn-outline btn-sm" onclick="ApexApp.navigate('admin-settings')">Settings</button>
            </div>
            <div class="workflow-step-card">
              <div><div class="badge badge-navy mb-8">Step 1</div><div class="fw-700 text-sm mb-8">Glass &amp; Aluminium Calculators</div>
                <p class="text-xs text-secondary">Width, Height, Length, and Quantity start at <strong>0</strong> by default. Enter dimensions (Feet, Inches, or mm); rates auto-fetch from <strong>Pricing Management</strong>. Click <strong>+ Add Another Item</strong> or <strong>Generate Quotation</strong> to transfer items to the Quotation Generator.</p>
              </div>
              <div class="flex-gap">
                <button class="btn btn-outline btn-sm" onclick="ApexApp.navigate('admin-glass-calculator')">Glass Calc</button>
                <button class="btn btn-outline btn-sm" onclick="ApexApp.navigate('admin-aluminium-calculator')">Alu Calc</button>
              </div>
            </div>
            <div class="workflow-step-card">
              <div><div class="badge badge-navy mb-8">Step 2</div><div class="fw-700 text-sm mb-8">Combined Quotation Generator</div>
                <p class="text-xs text-secondary">Search/select an existing customer (with Reset button) or register a new customer inline (duplicate mobile check included). Combine Glass, Aluminium &amp; Custom items, set Labour/Installation/Transport/Discount/GST, then click <strong>Save Quotation</strong>.</p>
              </div>
              <button class="btn btn-outline btn-sm" onclick="ApexApp.navigate('admin-quotation-edit')">Quotation Generator</button>
            </div>
            <div class="workflow-step-card">
              <div><div class="badge badge-navy mb-8">Step 3</div><div class="fw-700 text-sm mb-8">Quotation Management</div>
                <p class="text-xs text-secondary">Shows <strong>all saved quotations</strong> (Draft, Sent, Accepted, Rejected, Expired, Converted to Invoice). Filter by text, status, customer, or date (with Reset). Edit, download PDF, share via WhatsApp, delete drafts, or click <strong>Convert to Invoice</strong>.</p>
              </div>
              <button class="btn btn-outline btn-sm" onclick="ApexApp.navigate('admin-quotations')">Quotations</button>
            </div>
            <div class="workflow-step-card">
              <div><div class="badge badge-success mb-8">Step 4</div><div class="fw-700 text-sm mb-8">Invoices (Clean A4 PDF &amp; WhatsApp)</div>
                <p class="text-xs text-secondary">Displays all Tax Invoices with Paid/Balance status and Reset filters. Open <strong>Preview / Print</strong> for the crisp white A4 layout (works even in Dark Mode, no signature footer clutter), Download PDF, Print, or Share on WhatsApp. <em>Copy Shareable Link has been removed as requested.</em></p>
              </div>
              <button class="btn btn-outline btn-sm" onclick="ApexApp.navigate('admin-invoices')">Invoices</button>
            </div>
            <div class="workflow-step-card">
              <div><div class="badge badge-success mb-8">Step 5</div><div class="fw-700 text-sm mb-8">Payment Management</div>
                <p class="text-xs text-secondary">Record Cash, UPI, Bank Transfer, Cheque, or Other payments against any customer invoice. Automatically updates the invoice status (<em>Unpaid &rarr; Partially Paid &rarr; Paid</em>) and the customer's Outstanding Balance.</p>
              </div>
              <button class="btn btn-outline btn-sm" onclick="ApexApp.navigate('admin-payments')">Payments</button>
            </div>
            <div class="workflow-step-card">
              <div><div class="badge badge-navy mb-8">CRM</div><div class="fw-700 text-sm mb-8">Customer Management &amp; 6 History Tabs</div>
                <p class="text-xs text-secondary">Register customers with auto-generated <code>CUST-XXXX</code> IDs and duplicate mobile protection. Each Customer Profile holds 6 tabs: <strong>Overview</strong> (full chronological history), <strong>Quotations</strong>, <strong>Invoices</strong>, <strong>Projects</strong>, <strong>Payments</strong>, and <strong>Notes</strong>.</p>
              </div>
              <button class="btn btn-outline btn-sm" onclick="ApexApp.navigate('admin-customers')">Customers</button>
            </div>
            <div class="workflow-step-card">
              <div><div class="badge badge-silver mb-8">Catalogue &amp; Rates</div><div class="fw-700 text-sm mb-8">Products, Portfolio, Pricing &amp; Categories</div>
                <p class="text-xs text-secondary">Manage Glass &amp; Aluminium products separately from Project Portfolio photos. Change any per-sq.ft. or per-running-ft. rate in <strong>Pricing Management</strong> (base rate or manual override), and dynamically add new categories/subcategories anytime.</p>
              </div>
              <div class="flex-gap">
                <button class="btn btn-outline btn-sm" onclick="ApexApp.navigate('admin-products')">Products</button>
                <button class="btn btn-outline btn-sm" onclick="ApexApp.navigate('admin-pricing')">Pricing</button>
              </div>
            </div>
            <div class="workflow-step-card">
              <div><div class="badge badge-silver mb-8">Dashboard</div><div class="fw-700 text-sm mb-8">KPI Shortcuts &amp; Animated Sales Chart</div>
                <p class="text-xs text-secondary">Every stat card on Dashboard Overview is clickable and jumps straight to its module. The monthly sales bar chart animates upward to its actual value and adapts cleanly to both Light &amp; Dark Mode.</p>
              </div>
              <button class="btn btn-outline btn-sm" onclick="ApexApp.navigate('admin-dashboard')">Dashboard</button>
            </div>
          </div>
        </div>
      </div>
    `;
    return renderAdminShell('admin-guide', 'Step-by-Step Guide', html);
  }

  function openWorkflowGuideModal() {
    openModal({
      title: 'Step-by-Step Admin & Quotation Workflow Guide',
      wide: true,
      bodyHtml: `
        <div class="mb-16" style="border:1px solid var(--silver-200);border-radius:8px;overflow:hidden;background:#fff">
          <img src="assets/images/workflow-guide.jpg" alt="6-Step Quotation to Payment Workflow Flowchart" style="width:100%;height:auto;display:block">
        </div>
        <div class="grid-2" style="gap:12px">
          <div class="demo-banner">
            <div><strong>1. Glass / Alu Calculator:</strong> Calculate dimensions &rarr; click <em>Generate Quotation</em>. This pushes items into the Quotation Generator (not saved yet until you pick a customer and click Save).</div>
          </div>
          <div class="demo-banner">
            <div><strong>2. Quotation Generator &rarr; Quotation Management:</strong> Pick/register Customer, add charges &amp; GST, click <em>Save Quotation</em>. All saved quotes (Draft, Sent, Accepted, Converted) show in <strong>Quotation Management</strong> &amp; the Customer's Profile.</div>
          </div>
          <div class="demo-banner">
            <div><strong>3. Convert to Invoice:</strong> Click <em>Convert to Invoice</em> from Quotation Generator or Quotation Management to generate an A4 Tax Invoice (PDF / Print / WhatsApp).</div>
          </div>
          <div class="demo-banner">
            <div><strong>4. Payments &amp; Pricing:</strong> Record payments in <strong>Payment Management</strong> (updates Invoice &amp; Customer balances). Edit product rates anytime in <strong>Pricing Management</strong>.</div>
          </div>
        </div>
      `,
      footerHtml: `<button class="btn btn-primary" onclick="ApexUI.closeModal()">Got It</button>`
    });
  }

  global.ApexAdmin = {
    resetAdminProductFilters,
    resetAdminProjectFilters,
    resetAdminCustomerFilters,
    resetAdminQuotFilters,
    resetAdminInvFilters,
    openWorkflowGuideModal,
    renderAdminShell,
    renderAdminLogin,
    toggleLoginPassword,
    loginAdmin,
    logoutAdmin,
    saveAdminCredentials,
    renderAdminDashboard,
    renderAdminGuide,
    renderAdminProducts,
    openProductForm,
    renderAdminProductForm,
    onProductMainCatChange,
    handleProductImageUpload,
    setProductPresetImg,
    saveProductForm,
    toggleProductStatus,
    deleteProduct,
    renderAdminProjects,
    openProjectForm,
    renderAdminProjectForm,
    onProjectMainCatChange,
    handleProjectDrop,
    handleProjectFiles,
    addProjectSampleImg,
    removeProjectDraftImg,
    saveProjectForm,
    toggleProjectFeatured,
    toggleProjectPublished,
    moveProjectOrder,
    deleteProject,
    renderAdminCategories,
    addProjectMainCategory,
    addProjectSubcategory,
    removeProjectSubcategory,
    addProductSubcategory,
    renderAdminCustomers,
    openCustomerRegForm,
    renderAdminCustomerNew,
    checkDuplicateMobile,
    saveCustomerForm,
    createQuotationForCustomer,
    renderCustomerProfile,
    updateCustomerProjectStatus,
    addCustomerNote,
    renderAdminQuotations,
    deleteDraftQuotation,
    renderAdminInvoices,
    renderAdminPayments,
    refreshPayInvoices,
    onPayInvoiceSelect,
    submitInlinePayment,
    openRecordPaymentModal,
    saveModalPayment,
    renderAdminPricing,
    updateBasePrice,
    updateOverridePrice,
    savePricingDefaults,
    renderAdminSettings,
    saveCompanySettings,
    switchRole
  };
})(window);
